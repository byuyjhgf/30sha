package com.noname.sgs;

import android.content.Context;
import android.util.Log;

import org.json.JSONObject;

import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.security.MessageDigest;
import java.util.Locale;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;

/**
 * 版本化资源包。包结构：
 *   pack.zip
 *     web/update.html
 *     web/launcher.html
 *     web/new/...
 *     web/old/...
 *
 * 激活是原子的：先完整解压到临时目录，校验通过后写 active.json，最后才切换内存指针。
 * 失败不会影响旧资源包，也不会影响 APK 内置资源。
 */
public class ResourcePackManager {
    private static final String TAG = "NonamePack";
    private final File root;
    private final File activeFile;
    private volatile File activeWeb;
    private volatile String activeId = "";

    public ResourcePackManager(Context ctx) {
        this.root = new File(ctx.getFilesDir(), "packs");
        this.activeFile = new File(root, "active.json");
        if (!root.exists()) root.mkdirs();
        loadActive();
    }

    public String activeId() { return activeId; }

    public File activeWeb() { return activeWeb; }

    private void loadActive() {
        try {
            if (!activeFile.isFile()) return;
            JSONObject o = new JSONObject(readText(activeFile));
            String id = cleanId(o.optString("id", ""));
            if (id.isEmpty()) return;
            File web = new File(new File(root, id), "web");
            if (web.isDirectory()) {
                activeId = id;
                activeWeb = web;
            }
        } catch (Exception e) {
            Log.w(TAG, "active.json invalid: " + e.getMessage());
        }
    }

    /** 返回资源包内的文件；不存在返回 null。 */
    public File resolve(String rel) {
        if (rel == null || rel.contains("..")) return null;
        File web = activeWeb;
        if (web == null) return null;
        String p = rel.startsWith("/") ? rel.substring(1) : rel;
        File f = new File(web, p);
        return f.isFile() ? f : null;
    }

    /**
     * 安装 zip；调用方应在线程池执行。成功返回 true，并切换 active。
     */
    public synchronized boolean install(File zip, String id, String sha256) {
        String safeId = cleanId(id);
        if (safeId.isEmpty() || zip == null || !zip.isFile()) return false;
        File tmp = new File(root, "tmp-" + safeId + "-" + System.currentTimeMillis());
        try {
            if (!sha256.isEmpty() && !sha256.equalsIgnoreCase(sha256(zip))) {
                Log.w(TAG, "pack sha mismatch");
                return false;
            }
            deleteRecursive(tmp);
            if (!tmp.mkdirs()) return false;
            unzip(zip, tmp);
            File web = new File(tmp, "web");
            if (!web.isDirectory()) {
                Log.w(TAG, "pack missing web/");
                deleteRecursive(tmp);
                return false;
            }
            File dest = new File(root, safeId);
            File oldWeb = activeWeb;
            String oldId = activeId;
            if (dest.exists()) deleteRecursive(dest);
            if (!tmp.renameTo(dest)) {
                copyDir(tmp, dest);
                deleteRecursive(tmp);
            }
            File newWeb = new File(dest, "web");
            if (!newWeb.isDirectory()) return false;
            File tmpJson = new File(root, "active.json.tmp");
            JSONObject o = new JSONObject();
            o.put("id", safeId);
            o.put("activated", System.currentTimeMillis());
            writeText(tmpJson, o.toString());
            if (activeFile.exists() && !activeFile.delete()) return false;
            if (!tmpJson.renameTo(activeFile)) {
                copyFile(tmpJson, activeFile);
                tmpJson.delete();
            }
            activeId = safeId;
            activeWeb = newWeb;
            // 只保留当前包，避免旧包长期占空间。
            if (!oldId.isEmpty() && !oldId.equals(safeId)) {
                File oldDir = new File(root, oldId);
                if (oldDir.isDirectory()) deleteRecursive(oldDir);
            }
            Log.i(TAG, "pack active " + safeId + " (old=" + oldId + ", oldWeb=" + oldWeb + ")");
            return true;
        } catch (Exception e) {
            Log.w(TAG, "install pack failed: " + e.getMessage());
            deleteRecursive(tmp);
            return false;
        }
    }

    public synchronized void clear() {
        activeWeb = null;
        activeId = "";
        deleteRecursive(root);
        root.mkdirs();
    }

    private static void unzip(File zip, File dest) throws IOException {
        try (ZipInputStream zin = new ZipInputStream(new BufferedInputStream(new FileInputStream(zip)))) {
            ZipEntry e;
            byte[] buf = new byte[64 * 1024];
            while ((e = zin.getNextEntry()) != null) {
                String name = e.getName().replace('\\', '/');
                if (name.contains("..") || name.startsWith("/")) continue;
                File out = new File(dest, name);
                if (e.isDirectory()) {
                    out.mkdirs();
                    continue;
                }
                File parent = out.getParentFile();
                if (parent != null && !parent.exists()) parent.mkdirs();
                try (OutputStream os = new BufferedOutputStream(new FileOutputStream(out))) {
                    int n;
                    while ((n = zin.read(buf)) > 0) os.write(buf, 0, n);
                }
                zin.closeEntry();
            }
        }
    }

    private static String cleanId(String id) {
        if (id == null) return "";
        String s = id.trim();
        if (s.length() == 0 || s.length() > 80) return "";
        if (!s.matches("[A-Za-z0-9._-]+")) return "";
        return s;
    }

    private static String sha256(File f) throws Exception {
        MessageDigest md = MessageDigest.getInstance("SHA-256");
        try (InputStream in = new FileInputStream(f)) {
            byte[] b = new byte[128 * 1024];
            int n;
            while ((n = in.read(b)) > 0) md.update(b, 0, n);
        }
        byte[] d = md.digest();
        StringBuilder sb = new StringBuilder(d.length * 2);
        for (byte x : d) sb.append(String.format(Locale.US, "%02x", x & 0xff));
        return sb.toString();
    }

    private static String readText(File f) throws IOException {
        try (InputStream in = new FileInputStream(f)) {
            java.io.ByteArrayOutputStream os = new java.io.ByteArrayOutputStream();
            byte[] b = new byte[16 * 1024];
            int n;
            while ((n = in.read(b)) > 0) os.write(b, 0, n);
            return os.toString("UTF-8");
        }
    }

    private static void writeText(File f, String s) throws IOException {
        try (FileOutputStream out = new FileOutputStream(f)) {
            out.write(s.getBytes("UTF-8"));
            out.flush();
            out.getFD().sync();
        }
    }

    private static void copyDir(File src, File dst) throws IOException {
        if (!dst.exists()) dst.mkdirs();
        File[] cs = src.listFiles();
        if (cs == null) return;
        for (File c : cs) {
            File to = new File(dst, c.getName());
            if (c.isDirectory()) copyDir(c, to);
            else copyFile(c, to);
        }
    }

    private static void copyFile(File src, File dst) throws IOException {
        try (InputStream in = new FileInputStream(src);
             OutputStream out = new BufferedOutputStream(new FileOutputStream(dst))) {
            byte[] b = new byte[128 * 1024];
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
        //noinspection ResultOfMethodCallIgnored
        f.delete();
    }
}
