package com.noname.sgs;

import android.content.Context;
import android.content.SharedPreferences;
import android.util.Log;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.zip.GZIPInputStream;

/**
 * 按 SHA-256 清单做增量云更新。
 * 只下载“服务器哈希与本地内置/覆盖层不同”或“本地缺失”的文件；写入 files/web 覆盖层，
 * 不修改 APK 内置资源，失败不会破坏旧文件。
 */
public class UpdateManager {
    public interface Listener {
        void onUpdate(String text, int progress, boolean updating, String resVersion, String resStatus);
    }

    private static final String TAG = "NonameUpdate";
    private static final String MANIFEST_URL = MainActivity.BASE + "/apk/manifest.json.gz";
    private static final String PREFS = "noname_apk";
    private static final String KEY_VERSION = "res_version";
    private static final String KEY_LAST = "last_check";
    private static final String KEY_DELETED = "deleted_targets";
    private static final String KEY_SCHEMA = "code_schema";
    private static final String CODE_SCHEMA = "adaptive-unified-1";

    private final Context ctx;
    private final Listener listener;
    private final File webDir;
    private final File tmpDir;
    private final File pluginDir;
    private final File pluginTmpDir;
    private final ResourcePackManager packManager;
    private final ExecutorService pool = Executors.newSingleThreadExecutor();
    private final SharedPreferences sp;
    private volatile boolean updating = false;
    private volatile int progress = 0;
    private volatile String resStatus = "内置资源 · 已就绪";
    private volatile String updateStatus = "待检查";
    private volatile Set<String> deleted = new HashSet<>();
    private volatile boolean bootChanged = false;
    private volatile boolean launcherChanged = false;
    private volatile boolean pluginsChanged = false;
    private volatile boolean packChanged = false;
    private Map<String, String> bundled = new HashMap<>();

    public UpdateManager(Context ctx, Listener listener) {
        this.ctx = ctx.getApplicationContext();
        this.listener = listener;
        this.webDir = new File(this.ctx.getFilesDir(), "web");
        this.tmpDir = new File(this.ctx.getFilesDir(), "web_tmp");
        this.pluginDir = new File(this.ctx.getFilesDir(), "plugins");
        this.pluginTmpDir = new File(this.ctx.getFilesDir(), "plugins_tmp");
        this.packManager = new ResourcePackManager(this.ctx);
        this.sp = this.ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        /* 单文件兼容版第一次启动：旧覆盖层里的整目录 web/new 会优先于新 APK 内置代码，
           这里按 schema 一次性清空覆盖层/资源包，避免旧 JS 把新入口带回老语法。 */
        if (!CODE_SCHEMA.equals(sp.getString(KEY_SCHEMA, ""))) {
            deleteRecursive(webDir);
            deleteRecursive(tmpDir);
            if (packManager != null) packManager.clear();
            sp.edit().remove(KEY_VERSION).remove(KEY_DELETED).putString(KEY_SCHEMA, CODE_SCHEMA).apply();
        }
        this.resStatus = "内置资源 · " + (sp.getString(KEY_VERSION, "").isEmpty() ? "初始版" : sp.getString(KEY_VERSION, ""));
        loadBundledManifest();
        loadDeletedTargets();
    }

    public boolean isUpdating() { return updating; }
    public int progress() { return progress; }
    public String resVersion() {
        String v = sp.getString(KEY_VERSION, "");
        return v.isEmpty() ? "内置" : v;
    }
    public String resStatus() { return resStatus; }
    public String updateStatus() { return updateStatus; }

    public boolean consumeBootChanged() {
        boolean v = bootChanged;
        bootChanged = false;
        return v;
    }

    public boolean consumeLauncherChanged() {
        boolean v = launcherChanged;
        launcherChanged = false;
        return v;
    }

    public boolean consumePluginsChanged() {
        boolean v = pluginsChanged;
        pluginsChanged = false;
        return v;
    }

    public boolean consumePackChanged() {
        boolean v = packChanged;
        packChanged = false;
        return v;
    }

    public ResourcePackManager packManager() { return packManager; }

    /** 云端已删除的文件：即使它还躺在 APK assets 里，也必须返回 404。 */
    public boolean isDeleted(String root, String rel) {
        if (deleted.isEmpty() || rel == null) return false;
        String p = rel.startsWith("/") ? rel.substring(1) : rel;
        String key = (root == null || root.isEmpty()) ? p : root + "/" + p;
        return deleted.contains(key) || deleted.contains("shared/" + p);
    }

    private void loadBundledManifest() {
        try (InputStream in = ctx.getAssets().open("web/bundled.json")) {
            String s = readAll(in);
            JSONObject o = new JSONObject(s);
            JSONObject files = o.optJSONObject("files");
            if (files != null) {
                java.util.Iterator<String> it = files.keys();
                while (it.hasNext()) {
                    String k = it.next();
                    bundled.put(k, files.optString(k, ""));
                }
            }
        } catch (Exception e) {
            Log.w(TAG, "no bundled manifest: " + e.getMessage());
        }
    }

    public void check(boolean manual) {
        if (updating) return;
        updating = true;
        progress = 0;
        updateStatus = "正在连接更新服务器…";
        notify(null, 0, true, null, null);
        pool.execute(() -> {
            try {
                doCheck(manual);
            } catch (Exception e) {
                Log.w(TAG, "update failed", e);
                updateStatus = "更新失败：" + shortMsg(e);
                resStatus = "内置资源可用";
                updating = false;
                notify(updateStatus, 0, false, null, resStatus);
            }
        });
    }

    private void loadDeletedTargets() {
        try {
            JSONArray arr = new JSONArray(sp.getString(KEY_DELETED, "[]"));
            Set<String> next = new HashSet<>();
            for (int i = 0; i < arr.length(); i++) {
                String t = clean(arr.optString(i, ""));
                if (!t.isEmpty()) next.add(t);
            }
            deleted = next;
        } catch (Exception e) {
            deleted = new HashSet<>();
        }
    }

    private void applyDeleted(JSONArray arr) {
        Set<String> next = new HashSet<>();
        for (int i = 0; i < arr.length(); i++) {
            String t = clean(arr.optString(i, ""));
            if (!t.isEmpty()) next.add(t);
        }
        deleted = next;
        for (String t : next) {
            File f = new File(webDir, t);
            if (f.isFile()) f.delete();
        }
        JSONArray saved = new JSONArray();
        for (String t : next) saved.put(t);
        sp.edit().putString(KEY_DELETED, saved.toString()).apply();
    }

    private void pruneOverlay(Set<String> keep) {
        if (webDir == null || !webDir.isDirectory()) return;
        pruneDir(webDir, "", keep);
        // 清掉因删除文件留下的空目录
        pruneEmptyDirs(webDir);
    }

    private void pruneDir(File dir, String prefix, Set<String> keep) {
        File[] children = dir.listFiles();
        if (children == null) return;
        for (File c : children) {
            String rel = prefix.isEmpty() ? c.getName() : prefix + "/" + c.getName();
            if (c.isDirectory()) {
                pruneDir(c, rel, keep);
            } else if (!rel.equals("bundled.json") && !keep.contains(rel)) {
                c.delete();
            }
        }
    }

    private void pruneEmptyDirs(File dir) {
        File[] children = dir.listFiles();
        if (children == null) return;
        for (File c : children) {
            if (c.isDirectory()) {
                pruneEmptyDirs(c);
                File[] left = c.listFiles();
                if (left != null && left.length == 0) c.delete();
            }
        }
    }

    private void doCheck(boolean manual) throws Exception {
        JSONObject manifest = fetchManifest();
        String version = manifest.optString("version", "");
        JSONArray files = manifest.optJSONArray("files");
        if (files == null) throw new IOException("清单没有 files");
        bootChanged = false;
        launcherChanged = false;
        packChanged = false;
        JSONArray deletedArr = manifest.optJSONArray("deleted");
        if (deletedArr != null) applyDeleted(deletedArr);

        // 可选资源包：整包一次下载、原子切换；没有 pack 字段时退回按文件增量。
        JSONObject pack = manifest.optJSONObject("pack");
        if (pack != null) {
            String packId = clean(pack.optString("id", ""));
            String packUrl = pack.optString("url", "");
            String packSha = pack.optString("sha256", "").toLowerCase(Locale.US);
            long packSize = pack.optLong("size", 0);
            if (!packId.isEmpty() && !packUrl.isEmpty() && packSha.length() == 64
                    && !packId.equals(packManager.activeId())) {
                updateStatus = "正在下载资源包…";
                notify(updateStatus, 0, true, null, null);
                File ptmp = new File(tmpDir, "pack-" + packSha + ".zip");
                downloadTo(packUrl, packSha, packSize, ptmp);
                if (packManager.install(ptmp, packId, packSha)) {
                    packChanged = true;
                    bootChanged = true;
                    launcherChanged = true;
                }
                //noinspection ResultOfMethodCallIgnored
                ptmp.delete();
            }
        }

        List<Item> todo = new ArrayList<>();
        Set<String> seen = new HashSet<>();
        for (int i = 0; i < files.length(); i++) {
            JSONObject f = files.optJSONObject(i);
            if (f == null) continue;
            String target = clean(f.optString("target", ""));
            String url = f.optString("url", "");
            String sha = f.optString("sha256", "").toLowerCase(Locale.US);
            long size = f.optLong("size", 0);
            if (target.isEmpty() || url.isEmpty() || sha.length() != 64) continue;
            if (!seen.add(target)) continue;
            File out = new File(webDir, target);
            if (out.isFile() && sha.equals(sha256(out))) continue;
            String localBundled = bundled.get(target);
            // 内置清单由打包时对实际 assets 生成，命中即视为 APK 内已有，避免每次启动打开两万多个 asset。
            // 若覆盖层里还留着旧文件，而云端已回退到内置哈希，必须删掉覆盖层，否则旧文件永远优先。
            if (localBundled != null && localBundled.equalsIgnoreCase(sha)) {
                if (out.isFile()) out.delete();
                continue;
            }
            todo.add(new Item(target, url, sha, size));
        }

        // 可选插件包：下载到 files/plugins，加载器只认内置证书 pin。
        JSONArray plugins = manifest.optJSONArray("plugins");
        if (plugins != null) {
            for (int i = 0; i < plugins.length(); i++) {
                JSONObject f = plugins.optJSONObject(i);
                if (f == null) continue;
                String name = cleanPluginName(f.optString("name", ""));
                String url = f.optString("url", "");
                String sha = f.optString("sha256", "").toLowerCase(Locale.US);
                long size = f.optLong("size", 0);
                if (name.isEmpty() || url.isEmpty() || sha.length() != 64) continue;
                File out = new File(pluginDir, name);
                if (out.isFile() && sha.equals(sha256(out))) continue;
                todo.add(new Item("plugins/" + name, url, sha, size));
            }
        }

        pruneOverlay(seen);
        if (todo.isEmpty()) {
            if (!version.isEmpty()) sp.edit().putString(KEY_VERSION, version).apply();
            resStatus = "内置资源 · 已是最新";
            updateStatus = "已是最新" + (version.isEmpty() ? "" : "（" + version + "）");
            progress = 100;
            updating = false;
            notify(updateStatus, 100, false, null, resStatus);
            sp.edit().putString(KEY_LAST, String.valueOf(System.currentTimeMillis())).apply();
            return;
        }

        updateStatus = "发现 " + todo.size() + " 个文件需要更新";
        notify(updateStatus, 0, true, null, null);
        int done = 0;
        int ok = 0;
        int failed = 0;
        long bytes = 0;
        for (Item it : todo) {
            if (it.size > 0) bytes += it.size;
            try {
                download(it);
                ok++;
                if ("update.html".equals(it.target)) bootChanged = true;
                else if ("launcher.html".equals(it.target)) launcherChanged = true;
                if (it.target.startsWith("plugins/")) pluginsChanged = true;
            } catch (Exception e) {
                failed++;
                Log.w(TAG, "skip " + it.target + ": " + e.getMessage());
            }
            done++;
            progress = (int) (done * 100L / todo.size());
            updateStatus = "更新中 " + done + "/" + todo.size() + "  " + human(bytes)
                    + (failed > 0 ? "  失败 " + failed : "");
            notify(updateStatus, progress, true, null, null);
        }
        pruneOverlay(seen);
        if (!version.isEmpty() && failed == 0) {
            sp.edit().putString(KEY_VERSION, version).apply();
        }
        resStatus = "内置 + 已更新 " + ok + " 个文件" + (failed > 0 ? "，失败 " + failed : "");
        updateStatus = failed == 0 ? "更新完成（" + ok + " 个文件）" : "部分完成（成功 " + ok + "，失败 " + failed + "）";
        progress = 100;
        updating = false;
        notify(updateStatus, 100, false, null, resStatus);
        sp.edit().putString(KEY_LAST, String.valueOf(System.currentTimeMillis())).apply();
    }

    private JSONObject fetchManifest() throws Exception {
        String cacheBust = MANIFEST_URL + (MANIFEST_URL.contains("?") ? "&" : "?") + "_=" + System.currentTimeMillis();
        HttpURLConnection c = (HttpURLConnection) new URL(cacheBust).openConnection();
        c.setConnectTimeout(12000);
        c.setReadTimeout(30000);
        c.setRequestProperty("User-Agent", "NonameAPK/1.0");
        c.setRequestProperty("Accept-Encoding", "gzip");
        c.setRequestProperty("Cache-Control", "no-cache");
        c.setRequestProperty("Pragma", "no-cache");
        int code = c.getResponseCode();
        if (code != 200) {
            c.disconnect();
            throw new IOException("HTTP " + code);
        }
        InputStream raw = new BufferedInputStream(c.getInputStream());
        InputStream in = raw;
        String enc = c.getContentEncoding();
        // 服务器返回 .gz 文件时可能不带 Content-Encoding；按魔数判断
        raw.mark(2);
        int b0 = raw.read();
        int b1 = raw.read();
        raw.reset();
        if (b0 == 0x1f && b1 == 0x8b) {
            in = new GZIPInputStream(raw);
        }
        String body = readAll(in);
        c.disconnect();
        return new JSONObject(body);
    }

    private void download(Item it) throws Exception {
        boolean plugin = it.target.startsWith("plugins/");
        String rel = plugin ? it.target.substring("plugins/".length()) : it.target;
        File base = plugin ? pluginDir : webDir;
        File tmpBase = plugin ? pluginTmpDir : tmpDir;
        File out = new File(base, rel);
        File tmp = new File(tmpBase, it.sha + ".part");
        File parent = out.getParentFile();
        if (parent != null && !parent.exists() && !parent.mkdirs()) throw new IOException("无法创建目录");
        if (!tmpBase.exists() && !tmpBase.mkdirs()) throw new IOException("无法创建临时目录");
        downloadTo(it.url, it.sha, it.size, tmp);
        if (out.exists() && !out.delete()) throw new IOException("无法替换旧文件");
        if (!tmp.renameTo(out)) {
            // 跨目录/文件系统时回退复制
            copy(tmp, out);
            tmp.delete();
        }
    }

    /** 下载到指定临时文件，校验 SHA-256；不负责最终落位。 */
    private void downloadTo(String path, String sha, long size, File tmp) throws Exception {
        File parent = tmp.getParentFile();
        if (parent != null && !parent.exists() && !parent.mkdirs()) throw new IOException("无法创建临时目录");
        String full = (path.startsWith("http://") || path.startsWith("https://")) ? path : (MainActivity.BASE + path);
        HttpURLConnection c = (HttpURLConnection) new URL(full).openConnection();
        c.setConnectTimeout(15000);
        c.setReadTimeout(60000);
        c.setRequestProperty("User-Agent", "NonameAPK/1.0");
        c.setRequestProperty("Accept-Encoding", "identity");
        int code = c.getResponseCode();
        if (code != 200) {
            c.disconnect();
            throw new IOException("下载失败 HTTP " + code + " " + path);
        }
        MessageDigest md = MessageDigest.getInstance("SHA-256");
        try (InputStream in = new BufferedInputStream(c.getInputStream());
             OutputStream os = new FileOutputStream(tmp)) {
            byte[] buf = new byte[64 * 1024];
            int n;
            while ((n = in.read(buf)) > 0) {
                os.write(buf, 0, n);
                md.update(buf, 0, n);
            }
            os.flush();
            ((FileOutputStream) os).getFD().sync();
        } finally {
            c.disconnect();
        }
        String got = hex(md.digest());
        if (!got.equalsIgnoreCase(sha)) {
            //noinspection ResultOfMethodCallIgnored
            tmp.delete();
            throw new IOException("哈希不匹配 " + path);
        }
    }

    public void clearOverlay() {
        deleteRecursive(webDir);
        deleteRecursive(tmpDir);
        if (packManager != null) packManager.clear();
        sp.edit().remove(KEY_VERSION).apply();
        resStatus = "内置资源 · 已恢复初始";
        updateStatus = "待检查";
        progress = 0;
        notify(updateStatus, 0, false, null, resStatus);
    }

    private boolean assetExists(String path) {
        try (InputStream in = ctx.getAssets().open(path)) {
            return in != null;
        } catch (Exception e) {
            return false;
        }
    }

    private String clean(String p) {
        if (p == null) return "";
        String s = p.replace('\\', '/').trim();
        while (s.startsWith("/")) s = s.substring(1);
        if (s.contains("..") || s.contains("\u0000")) return "";
        return s;
    }

    private String cleanPluginName(String p) {
        String s = clean(p);
        if (s.isEmpty() || s.contains("/") || s.contains("\\")) return "";
        if (!s.toLowerCase(Locale.US).endsWith(".apk")) return "";
        if (!s.matches("[A-Za-z0-9._-]+")) return "";
        return s;
    }

    private String sha256(File f) {
        try (InputStream in = new FileInputStream(f)) {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] buf = new byte[64 * 1024];
            int n;
            while ((n = in.read(buf)) > 0) md.update(buf, 0, n);
            return hex(md.digest());
        } catch (Exception e) {
            return "";
        }
    }

    private static String hex(byte[] b) {
        StringBuilder sb = new StringBuilder(b.length * 2);
        for (byte x : b) sb.append(String.format(Locale.US, "%02x", x & 0xff));
        return sb.toString();
    }

    private static String readAll(InputStream in) throws IOException {
        ByteArrayOutputStream os = new ByteArrayOutputStream();
        byte[] b = new byte[32 * 1024];
        int n;
        while ((n = in.read(b)) > 0) os.write(b, 0, n);
        return os.toString("UTF-8");
    }

    private static void copy(File src, File dst) throws IOException {
        try (InputStream in = new FileInputStream(src); OutputStream out = new FileOutputStream(dst)) {
            byte[] b = new byte[64 * 1024];
            int n;
            while ((n = in.read(b)) > 0) out.write(b, 0, n);
        }
    }

    private static void deleteRecursive(File f) {
        if (f == null || !f.exists()) return;
        if (f.isDirectory()) {
            File[] cs = f.listFiles();
            if (cs != null) for (File c : cs) deleteRecursive(c);
        }
        // noinspection ResultOfMethodCallIgnored
        f.delete();
    }

    private static String human(long bytes) {
        if (bytes < 1024) return bytes + "B";
        if (bytes < 1024 * 1024) return String.format(Locale.US, "%.1fKB", bytes / 1024.0);
        return String.format(Locale.US, "%.1fMB", bytes / 1024.0 / 1024.0);
    }

    private static String shortMsg(Exception e) {
        String s = e.getMessage();
        return s == null ? e.getClass().getSimpleName() : s;
    }

    private void notify(String text, int p, boolean up, String rv, String rs) {
        if (listener != null) listener.onUpdate(text, p, up, rv, rs);
    }

    private static class Item {
        final String target;
        final String url;
        final String sha;
        final long size;

        Item(String target, String url, String sha, long size) {
            this.target = target;
            this.url = url;
            this.sha = sha;
            this.size = size;
        }
    }
}
