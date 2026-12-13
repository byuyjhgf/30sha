package com.noname.sgs.plugin;

import android.app.Activity;
import android.content.Context;
import android.webkit.WebView;
import android.widget.Toast;

import com.noname.sgs.MainActivity;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;

/**
 * 宿主暴露给插件的稳定能力集合。
 *
 * 设计原则：
 * - 只暴露“页面 + 存储 + 壳控制”这类跨版本稳定的能力；
 * - 不把 Activity 的内部字段或可变实现暴露给插件；
 * - 新增方法只能追加，不能改变已有方法，保证旧插件在新宿主上仍可加载。
 */
public final class PluginContext {
    private final MainActivity activity;
    private final WebView web;
    private final PluginManager manager;
    private final String pluginId;
    private final File pluginFile;
    private final File dataDir;

    PluginContext(MainActivity activity, WebView web, PluginManager manager,
                  String pluginId, File pluginFile, File dataDir) {
        this.activity = activity;
        this.web = web;
        this.manager = manager;
        this.pluginId = pluginId == null ? "" : pluginId;
        this.pluginFile = pluginFile;
        this.dataDir = dataDir;
        if (this.dataDir != null && !this.dataDir.exists()) this.dataDir.mkdirs();
    }

    public Context context() { return activity; }

    public Activity activity() { return activity; }

    public WebView webView() { return web; }

    public String pluginId() { return pluginId; }

    public File pluginFile() { return pluginFile; }

    /** 插件私有目录：files/plugin-data/&lt;id&gt;，可跨启动保存配置。 */
    public File dataDir() { return dataDir; }

    public String hostVersion() { return activity.versionName(); }

    public String hostBase() { return MainActivity.BASE; }

    /** 注册一个 JS 桥；name 会暴露为 window.name。卸载时自动移除。 */
    public void addJavascriptInterface(Object object, String name) {
        if (object == null || name == null || name.length() == 0) return;
        manager.registerJsName(pluginId, name);
        activity.runOnUiThread(() -> {
            try { web.addJavascriptInterface(object, name); } catch (Throwable ignored) {}
        });
    }

    /** 在页面执行 JS；会自动切到 UI 线程。 */
    public void evaluateJavascript(String js) {
        if (js == null) return;
        activity.runOnUiThread(() -> {
            try { web.evaluateJavascript(js, null); } catch (Throwable ignored) {}
        });
    }

    public void toast(String text) {
        if (text == null || text.length() == 0) return;
        activity.runOnUiThread(() -> Toast.makeText(activity, text, Toast.LENGTH_SHORT).show());
    }

    /** mode: landscape / portrait / auto，与页面 Bridge 的约定一致。 */
    public void setOrientation(String mode) {
        activity.setOrientationPublic(mode);
    }

    /** 重新加载当前页面；插件更新页面脚本后调用。 */
    public void reloadPage() {
        activity.reloadPagePublic();
    }

    /** 触发一次云更新检查。 */
    public void checkUpdate() {
        activity.checkUpdatePublic();
    }

    /** 重新扫描并热加载所有插件（包括刚下载的新插件）。 */
    public void reloadPlugins() {
        activity.reloadPluginsPublic();
    }

    /** 读取宿主 APK assets 内的文件；插件可复用游戏图标、公共脚本等。 */
    public InputStream openHostAsset(String path) throws IOException {
        return activity.getAssets().open(path);
    }

    /** 插件私有文件；父目录自动创建。 */
    public File dataFile(String name) throws IOException {
        if (name == null || name.length() == 0 || name.contains("..")) throw new IOException("bad file name");
        File f = new File(dataDir, name);
        File p = f.getParentFile();
        if (p != null && !p.exists() && !p.mkdirs()) throw new IOException("mkdir failed");
        return f;
    }

    public void writeData(String name, byte[] bytes) throws IOException {
        File f = dataFile(name);
        try (FileOutputStream out = new FileOutputStream(f)) {
            out.write(bytes == null ? new byte[0] : bytes);
            out.flush();
            out.getFD().sync();
        }
    }

    /** 宿主/插件状态，JSON 字符串，方便插件在页面展示。 */
    public String hostInfo() {
        return activity.infoJson().toString();
    }
}
