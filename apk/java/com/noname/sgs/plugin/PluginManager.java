package com.noname.sgs.plugin;

import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.util.Log;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;

import com.noname.sgs.MainActivity;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.File;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

import dalvik.system.DexClassLoader;

/**
 * 插件 APK 热加载器。
 *
 * 安全边界：
 * - 只扫描应用私有目录 files/plugins，网页/外部存储不能直接写入；
 * - 每个 APK 必须先通过插件证书 SHA-256 pin 校验；
 * - 加载失败只记录日志，绝不让宿主崩溃；
 * - 插件不能修改 Manifest、权限、versionCode；这些仍然只能靠完整 APK。
 */
public class PluginManager {
    private static final String TAG = "NonamePlugin";
    /** v5 内置的插件签名证书 pin；只含公钥摘要，APK 内没有私钥。 */
    public static final String PLUGIN_CERT_SHA256 =
            "8ae5b012f9f8a26a5f2a1b54991d556fef0496852ab7121ee45cb8665a810373";
    private static final String DEFAULT_ENTRY = "com.noname.sgs.plugin.PluginEntry";
    private static final String META_ENTRY = "noname.plugin.class";

    private final MainActivity activity;
    private final WebView web;
    private final File pluginDir;
    private final File codeCacheDir;
    private final List<Loaded> loaded = new ArrayList<>();
    private final Set<String> jsNames = new HashSet<>();
    private boolean reloading = false;

    public PluginManager(MainActivity activity, WebView web) {
        this.activity = activity;
        this.web = web;
        this.pluginDir = new File(activity.getFilesDir(), "plugins");
        this.codeCacheDir = new File(activity.getCodeCacheDir(), "noname-plugins");
        if (!this.pluginDir.exists()) this.pluginDir.mkdirs();
        if (!this.codeCacheDir.exists()) this.codeCacheDir.mkdirs();
    }

    public File pluginDir() { return pluginDir; }

    public synchronized int count() { return loaded.size(); }

    public synchronized List<String> ids() {
        List<String> out = new ArrayList<>();
        for (Loaded l : loaded) out.add(l.id);
        return out;
    }

    public synchronized String summaryJson() {
        JSONArray arr = new JSONArray();
        for (Loaded l : loaded) {
            JSONObject o = new JSONObject();
            try {
                o.put("id", l.id);
                o.put("version", l.version);
                o.put("file", l.file.getName());
            } catch (Exception ignored) {}
            arr.put(o);
        }
        return arr.toString();
    }

    public synchronized void reload() {
        if (reloading) return;
        reloading = true;
        try {
            unloadAll();
            File[] files = pluginDir.listFiles((dir, name) -> name != null
                    && name.toLowerCase(Locale.US).endsWith(".apk")
                    && !name.startsWith("."));
            if (files == null || files.length == 0) {
                notifyChanged();
                return;
            }
            Arrays.sort(files, Comparator.comparing(File::getName));
            for (File f : files) {
                try {
                    loadOne(f);
                } catch (Throwable t) {
                    Log.w(TAG, "skip plugin " + f.getName() + ": " + t.getMessage());
                }
            }
        } finally {
            reloading = false;
            notifyChanged();
        }
    }

    private void loadOne(File apk) throws Exception {
        if (!apk.isFile() || apk.length() < 1024) throw new Exception("empty apk");
        PackageManager pm = activity.getPackageManager();
        PackageInfo pi = pm.getPackageArchiveInfo(apk.getAbsolutePath(),
                PackageManager.GET_SIGNATURES | PackageManager.GET_META_DATA);
        if (pi == null) throw new Exception("invalid apk");
        Signature[] signatures = pi.signatures;
        if (signatures == null || signatures.length == 0) throw new Exception("unsigned apk");
        String cert = sha256(signatures[0].toByteArray());
        if (!PLUGIN_CERT_SHA256.equalsIgnoreCase(cert)) {
            throw new Exception("certificate mismatch: " + cert);
        }

        String entry = DEFAULT_ENTRY;
        try {
            if (pi.applicationInfo != null && pi.applicationInfo.metaData != null) {
                String v = pi.applicationInfo.metaData.getString(META_ENTRY);
                if (v != null && v.length() > 0) entry = v;
            }
        } catch (Throwable ignored) {}

        File outDir = new File(codeCacheDir, apk.getName().replaceAll("[^A-Za-z0-9._-]", "_"));
        if (!outDir.exists()) outDir.mkdirs();
        DexClassLoader loader = new DexClassLoader(apk.getAbsolutePath(), outDir.getAbsolutePath(),
                null, activity.getClassLoader());
        Class<?> cls = Class.forName(entry, true, loader);
        Object obj = cls.getDeclaredConstructor().newInstance();
        if (!(obj instanceof IPlugin)) throw new Exception("entry does not implement IPlugin");
        IPlugin plugin = (IPlugin) obj;
        String id = plugin.id();
        if (id == null || id.length() == 0) throw new Exception("empty plugin id");
        synchronized (this) {
            for (Loaded l : loaded) {
                if (l.id.equals(id)) throw new Exception("duplicate plugin id " + id);
            }
        }
        File dataDir = new File(new File(activity.getFilesDir(), "plugin-data"), safe(id));
        PluginContext ctx = new PluginContext(activity, web, this, id, apk, dataDir);
        plugin.onLoad(ctx);
        Loaded l = new Loaded(id, plugin.version(), apk, plugin, loader);
        synchronized (this) { loaded.add(l); }
        Log.i(TAG, "loaded " + id + " " + l.version + " from " + apk.getName());
    }

    public synchronized void unloadAll() {
        for (int i = loaded.size() - 1; i >= 0; i--) {
            Loaded l = loaded.get(i);
            try { l.plugin.onUnload(); } catch (Throwable ignored) {}
        }
        loaded.clear();
        for (String name : jsNames) {
            try { web.removeJavascriptInterface(name); } catch (Throwable ignored) {}
        }
        jsNames.clear();
    }

    public synchronized void registerJsName(String pluginId, String name) {
        if (name != null && name.length() > 0) jsNames.add(name);
    }

    /** 插件资源拦截；按加载顺序询问，第一个非空响应生效。 */
    public WebResourceResponse intercept(String url, Map<String, String> headers) {
        List<Loaded> snapshot;
        synchronized (this) { snapshot = new ArrayList<>(loaded); }
        for (Loaded l : snapshot) {
            try {
                WebResourceResponse r = l.plugin.intercept(url, headers);
                if (r != null) return r;
            } catch (Throwable t) {
                Log.w(TAG, "intercept " + l.id + " failed: " + t.getMessage());
            }
        }
        return null;
    }

    private void notifyChanged() {
        try {
            String json = summaryJson();
            activity.onPluginsChanged(json);
        } catch (Throwable ignored) {}
    }

    private static String safe(String s) {
        return s.replaceAll("[^A-Za-z0-9._-]", "_");
    }

    private static String sha256(byte[] data) throws Exception {
        MessageDigest md = MessageDigest.getInstance("SHA-256");
        byte[] d = md.digest(data == null ? new byte[0] : data);
        StringBuilder sb = new StringBuilder(d.length * 2);
        for (byte b : d) sb.append(String.format(Locale.US, "%02x", b & 0xff));
        return sb.toString();
    }

    private static class Loaded {
        final String id;
        final String version;
        final File file;
        final IPlugin plugin;
        final DexClassLoader loader;

        Loaded(String id, String version, File file, IPlugin plugin, DexClassLoader loader) {
            this.id = id == null ? "" : id;
            this.version = version == null ? "" : version;
            this.file = file;
            this.plugin = plugin;
            this.loader = loader;
        }
    }
}
