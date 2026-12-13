package com.noname.sgs;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.content.pm.PackageInfo;
import android.content.res.Configuration;
import android.graphics.Color;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.util.Base64;
import android.view.View;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.CookieManager;
import android.webkit.JavascriptInterface;
import android.webkit.MimeTypeMap;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import com.noname.sgs.plugin.PluginManager;

import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.io.BufferedOutputStream;
import java.net.URLDecoder;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * 无名杀 APK 壳：
 * - 四入口：新版联机 / 旧版联机 / 新版单机 / 旧版单机
 * - 页面仍从生产域名加载，静态资源由 shouldInterceptRequest 优先从 APK assets / 可写覆盖层返回
 * - 单机入口强制离线资源模式，断网也能启动
 * - 云更新由 UpdateManager 按 SHA-256 清单补齐
 */
public class MainActivity extends Activity implements UpdateManager.Listener {
    public static final String HOST = "www.rhfjmqsvd.nyat.app:62464";
    public static final String BASE = "https://" + HOST;
    private static final String LAUNCHER = "file:///android_asset/launcher.html";
    // v8 壳层测试包：只带两张稳定壳页面，不触发云更新、不下载游戏资源。
    private static final boolean SHELL_ONLY = false;
    // 第二轮：新版/旧版按钮直接打开线上网页，验证网页版自动分流与新/旧版在线链路。
    private static final boolean ONLINE_LINK_TEST = false;

    private WebView web;
    private FrameLayout root;
    private Handler ui = new Handler(Looper.getMainLooper());
    private UpdateManager updater;
    private ResourcePackManager packManager;
    private PluginManager plugins;
    private String currentMode = "";
    private boolean offlineMode = false;
    private boolean pageIsLauncher = true;
    private boolean bootPage = true;
    private View customView;
    private WebChromeClient.CustomViewCallback customViewCallback;
    private final ExecutorService apkPool = Executors.newSingleThreadExecutor();
    private volatile boolean apkDownloading = false;
    private volatile File pendingApkInstall = null;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
        root = new FrameLayout(this);
        root.setBackgroundColor(0xFF0B0D12);
        web = new WebView(this);
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        setContentView(root);

        configureWeb();
        updater = new UpdateManager(this, this);
        packManager = updater.packManager();
        plugins = new PluginManager(this, web);
        loadBoot();
        setImmersive();
        ui.postDelayed(() -> {
            if (plugins != null) plugins.reload();
        }, 260);
        ui.postDelayed(() -> {
            if (!SHELL_ONLY && networkAvailable() && updater != null && !updater.isUpdating()) updater.check(false);
        }, 1200);
    }

    private void setImmersive() {
        try {
            getWindow().getDecorView().setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                            | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
        } catch (Exception ignored) {}
    }

    /** 游戏页固定横屏；首页/更新页保持竖屏。 */
    private void applyGameOrientation() {
        try {
            setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE);
        } catch (Exception ignored) {}
    }

    @SuppressWarnings("deprecation")
    private void configureWeb() {
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(true);
        s.setAllowFileAccessFromFileURLs(true);
        s.setAllowUniversalAccessFromFileURLs(true);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setJavaScriptCanOpenWindowsAutomatically(true);
        s.setSupportMultipleWindows(false);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setUserAgentString(s.getUserAgentString() + " NonameAPK/7");
        s.setTextZoom(100);
        try {
            web.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        } catch (Exception ignored) {}
        try {
            CookieManager.getInstance().setAcceptCookie(true);
            CookieManager.getInstance().setAcceptThirdPartyCookies(web, true);
        } catch (Exception ignored) {}

        web.addJavascriptInterface(new Bridge(), "Android");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                try {
                    return intercept(request.getUrl().toString(), request.getRequestHeaders());
                } catch (Throwable t) {
                    return null;
                }
            }

            @SuppressWarnings("deprecation")
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, String url) {
                try {
                    return intercept(url, null);
                } catch (Throwable t) {
                    return null;
                }
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                /* launcher 改为 loadDataWithBaseURL(生产域名) 后，URL 不再是 file://；
                   用 currentMode 判断，才能同时保留同源管理员登录和返回首页逻辑。 */
                pageIsLauncher = currentMode == null || currentMode.isEmpty();
                if (!pageIsLauncher) {
                    applyGameOrientation();
                    injectOfflineFlag();
                } else {
                    setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
                }
                pushState();
            }

            @Override
            public void onReceivedError(WebView view, int errorCode, String description, String failingUrl) {
                // 主文档失败时不让 WebView 停在系统错误页：单机回退到本地入口，联机提示网络
                if (failingUrl != null && failingUrl.startsWith("https://" + HOST)) {
                    toast("加载失败：" + description);
                    if (offlineMode || !networkAvailable()) {
                        goHome();
                    }
                }
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onProgressChanged(WebView view, int newProgress) {
                if (newProgress >= 100) pushState();
            }

            @Override
            public boolean onConsoleMessage(ConsoleMessage cm) {
                return true;
            }

            @Override
            public void onShowCustomView(View view, CustomViewCallback callback) {
                if (customView != null) {
                    callback.onCustomViewHidden();
                    return;
                }
                customView = view;
                customViewCallback = callback;
                root.addView(view, new FrameLayout.LayoutParams(-1, -1));
                setImmersive();
            }

            @Override
            public void onHideCustomView() {
                if (customView == null) return;
                root.removeView(customView);
                customView = null;
                if (customViewCallback != null) {
                    customViewCallback.onCustomViewHidden();
                    customViewCallback = null;
                }
                setImmersive();
            }
        });
    }

    private void injectOfflineFlag() {
        String js = "try{window.__NONAME_APK__=true;window.__NONAME_APK_OFFLINE__=" + (offlineMode ? "true" : "false") + ";"
                + "window.__OFFLINE=" + (offlineMode ? "true" : "false") + ";"
                + "window.__OPS_APK__=true;}catch(e){}";
        web.evaluateJavascript(js, null);
    }

    private final class Bridge {
        @JavascriptInterface
        public void openMode(String mode) {
            ui.post(() -> MainActivity.this.openMode(mode));
        }

        @JavascriptInterface
        public String getState() {
            return stateJson().toString();
        }

        @JavascriptInterface
        public void checkUpdate() {
            if (SHELL_ONLY) {
                ui.post(() -> {
                    toast("稳定壳测试版未内置资源，暂不检查更新");
                    pushState();
                });
                return;
            }
            ui.post(() -> updater.check(true));
        }

        @JavascriptInterface
        public void clearCache() {
            ui.post(() -> {
                try {
                    updater.clearOverlay();
                    web.clearCache(true);
                    toast("已清理可写缓存，内置资源不受影响");
                    pushState();
                } catch (Exception e) {
                    toast("清理失败：" + e.getMessage());
                }
            });
        }

        @JavascriptInterface
        public void enterLauncher() {
            ui.post(MainActivity.this::loadLauncher);
        }

        @JavascriptInterface
        public void goHome() {
            ui.post(MainActivity.this::goHome);
        }

        /** 给云更新页面预留的通用壳能力；以后新增页面功能不用再改 APK。 */
        @JavascriptInterface
        public String getInfo() {
            return infoJson().toString();
        }

        @JavascriptInterface
        public String getPlugins() {
            return plugins == null ? "[]" : plugins.summaryJson();
        }

        @JavascriptInterface
        public void reloadPlugins() {
            ui.post(() -> {
                if (plugins != null) plugins.reload();
                pushState();
            });
        }

        @JavascriptInterface
        public String getPack() {
            return packManager == null ? "" : packManager.activeId();
        }

        @JavascriptInterface
        public void setOrientation(String mode) {
            ui.post(() -> {
                if (mode == null) return;
                switch (mode) {
                    case "landscape":
                        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE);
                        break;
                    case "portrait":
                        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_PORTRAIT);
                        break;
                    case "auto":
                        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_FULL_SENSOR);
                        break;
                    default:
                        break;
                }
            });
        }

        @JavascriptInterface
        public void setFullscreen(boolean on) {
            ui.post(() -> {
                if (on) {
                    setImmersive();
                } else {
                    getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_VISIBLE);
                }
            });
        }

        @JavascriptInterface
        public void setKeepScreenOn(boolean on) {
            ui.post(() -> {
                if (on) {
                    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                } else {
                    getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                }
            });
        }

        @JavascriptInterface
        public void toastMessage(String text) {
            if (text == null || text.length() == 0) return;
            ui.post(() -> toast(text));
        }

        @JavascriptInterface
        public void exitApp() {
            ui.post(MainActivity.this::finish);
        }

        /**
         * 壳层替换包的兜底安装入口。网页云更新解决不了 Java/Manifest 改动时，
         * 页面可调用本方法下载完整 APK，校验 SHA-256 后交给系统安装器。
         */
        @JavascriptInterface
        public void installApk(String url, String sha256) {
            ui.post(() -> startApkDownload(url, sha256));
        }
    }

    private void openMode(String mode) {
        if (mode == null) return;
        String tag;
        if ("new".equals(mode) || "online_new".equals(mode) || "single_new".equals(mode)) {
            tag = "new";
        } else if ("old".equals(mode) || "online_old".equals(mode) || "single_old".equals(mode)) {
            tag = "old";
        } else {
            return;
        }
        boolean hasNet = networkAvailable();
        currentMode = (hasNet ? "online_" : "single_") + tag;
        offlineMode = !hasNet;
        pageIsLauncher = false;
        bootPage = false;
        applyGameOrientation();
        String asset = "new/index.html";
        String base = BASE + "/single2/";
        String html = readWebPage(asset);
        if (html == null || html.isEmpty()) {
            currentMode = "";
            pageIsLauncher = true;
            offlineMode = false;
            setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
            toast("资源未安装：APK 内置 web/new 缺失");
            pushState();
            return;
        }
        String tagScript = "<script>window.__NONAME_APK_TAG__=\"" + tag + "\";window.__NONAME_APK__=true;</script>";
        html = html.replaceFirst("(?i)<head>", "<head>" + tagScript);
        web.loadDataWithBaseURL(base, html, "text/html", "UTF-8", null);
        ui.postDelayed(() -> {
            if (!pageIsLauncher) applyGameOrientation();
        }, 350);
        pushState();
    }

    private void goHome() {
        currentMode = "";
        offlineMode = false;
        pageIsLauncher = true;
        bootPage = false;
        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
        loadLauncher();
        pushState();
    }

    /* 云更新引导页：只加载这一个内联 HTML，不初始化任何游戏页面或资源。
       更新完成前用户不能进入模式页，避免旧资源先占住缓存。 */
    private void loadBoot() {
        pageIsLauncher = true;
        bootPage = true;
        currentMode = "";
        offlineMode = false;
        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
        String html = readWebText("update.html");
        if (html == null || html.isEmpty()) html = readAssetText("update.html");
        if (html == null || html.isEmpty()) {
            loadLauncher();
            return;
        }
        web.loadDataWithBaseURL(BASE + "/", html, "text/html", "UTF-8", null);
    }

    /* 游戏首页（不是启动页）：更新完成后再加载，启动页不碰这里。 */
    private void loadLauncher() {
        pageIsLauncher = true;
        bootPage = false;
        currentMode = "";
        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
        String html = readWebText("launcher.html");
        if (html == null || html.isEmpty()) html = readAssetText("launcher.html");
        if (html != null) {
            web.loadDataWithBaseURL(BASE + "/", html, "text/html", "UTF-8", null);
        } else {
            web.loadUrl(LAUNCHER);
        }
    }

    /* ---------------- 插件 API 的稳定入口（供 PluginContext 调用） ---------------- */

    public void setOrientationPublic(String mode) {
        ui.post(() -> {
            if (mode == null) return;
            switch (mode) {
                case "landscape":
                    setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE);
                    break;
                case "portrait":
                    setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
                    break;
                case "auto":
                    setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_FULL_SENSOR);
                    break;
                default:
                    break;
            }
        });
    }

    public void reloadPagePublic() {
        ui.post(() -> {
            if (pageIsLauncher) loadLauncher();
            else if (web != null) web.reload();
        });
    }

    public void checkUpdatePublic() {
        if (SHELL_ONLY) {
            toast("稳定壳测试版未内置资源，暂不检查更新");
            return;
        }
        ui.post(() -> updater.check(true));
    }

    public void reloadPluginsPublic() {
        ui.post(() -> {
            if (plugins != null) plugins.reload();
            pushState();
        });
    }

    /** 插件管理器加载完成后回调，把一个轻量状态推给页面。 */
    public void onPluginsChanged(String json) {
        ui.post(() -> {
            if (web == null) return;
            String safe = json == null ? "[]" : json;
            web.evaluateJavascript("window.onNativePlugins && window.onNativePlugins(" + JSONObject.quote(safe) + ");", null);
            pushState();
        });
    }

    private boolean isLegacyWebView() {
        try {
            String ua = web.getSettings().getUserAgentString();
            java.util.regex.Matcher m = java.util.regex.Pattern.compile("Chrome/(\\d+)").matcher(ua);
            if (m.find()) {
                return Integer.parseInt(m.group(1)) < 80;
            }
            return Build.VERSION.SDK_INT < 26;
        } catch (Exception e) {
            return false;
        }
    }

    private boolean networkAvailable() {
        try {
            ConnectivityManager cm = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
            if (cm == null) return false;
            Network n = cm.getActiveNetwork();
            if (n == null) return false;
            NetworkCapabilities c = cm.getNetworkCapabilities(n);
            return c != null && c.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET);
        } catch (Exception e) {
            return false;
        }
    }

    private String rootForPath(String path) {
        // 单文件兼容版：所有版本前缀都落到同一份 web/new，旧核心目录不再参与。
        return "new";
    }

    private String rootFromReferer(Map<String, String> headers) {
        String ref = headers == null ? null : headers.get("Referer");
        if (ref == null) ref = headers == null ? null : headers.get("referer");
        if (ref != null) {
            try {
                String p = new java.net.URI(ref).getPath();
                if (p != null) {
                    if (p.startsWith("/legacy2")) return "old";
                    if (p.startsWith("/single-legacy")) return "old_single";
                    if (p.startsWith("/online2") || p.startsWith("/single2")) return "new";
                }
            } catch (Exception ignored) {}
        }
        return "new";
    }

    private String prefixForRoot(String root) {
        return "/single2/";
    }

    private String stripVersionPrefix(String path, String root) {
        String[] ps = new String[]{"/online2/", "/single2/", "/online/", "/single/", "/legacy2/", "/single-legacy/"};
        for (String p : ps) {
            if (path.startsWith(p)) return path.substring(p.length());
        }
        if (path.equals("/online2") || path.equals("/single2") || path.equals("/online") || path.equals("/single") || path.equals("/legacy2") || path.equals("/single-legacy")) return "index.html";
        return path.startsWith("/") ? path.substring(1) : path;
    }

    private WebResourceResponse intercept(String url, Map<String, String> headers) throws IOException {
        if (url == null) return null;
        android.net.Uri u = android.net.Uri.parse(url);
        String host = u.getHost();
        if (host == null || !host.equalsIgnoreCase("www.rhfjmqsvd.nyat.app")) return null;
        String path = u.getPath();
        if (path == null) path = "/";
        try {
            path = android.net.Uri.decode(path);
        } catch (Exception ignored) {}

        // 在线链接测试：主文档和所有子资源都走线上网页，避免旧覆盖层干扰。
        if (ONLINE_LINK_TEST) return null;

        // 单机模式只走本地，不因为缺文件而偷偷联网
        // v8：网页层只跑本地 JS/CSS/图片；联机数据走 WebSocket，不再回源拉网页脚本。
        boolean allowNetwork = false;

        if (path.equals("/preload.js")) {
            String root = rootFromReferer(headers);
            String js = "export { default } from \"" + prefixForRoot(root) + "noname/init/browser.js\";\n";
            return textResponse("application/javascript", js);
        }
        if (path.equals("/jit-test.ts")) {
            return textResponse("application/javascript", "export const text = \"ok\";\n");
        }
        if (path.equals("/service-worker.js")) {
            return textResponse("application/javascript", "/* Noname APK: service worker disabled */\n");
        }
        // 账号/管理员是服务端 HTTP 接口，不是网页脚本；页面 JS 仍只跑本地。
        if (path.startsWith("/__account/") || path.startsWith("/__admin/") || path.startsWith("/__launcher/")) {
            return null;
        }
        if (path.equals("/__online-admin.js") || path.equals("/__online-account.js") || path.equals("/__online-room.js")) {
            if (offlineMode) return textResponse("application/javascript", "/* Noname APK offline: online bridge skipped */\n");
            return null;
        }

        String root;
        String rel;
        if (path.startsWith("/online2/") || path.equals("/online2") || path.startsWith("/online/")
                || path.startsWith("/single2/") || path.equals("/single2") || path.startsWith("/single/")
                || path.startsWith("/legacy2/") || path.equals("/legacy2")
                || path.startsWith("/single-legacy/") || path.equals("/single-legacy")) {
            root = rootForPath(path);
            rel = stripVersionPrefix(path, root);
        } else {
            root = rootFromReferer(headers);
            rel = path.startsWith("/") ? path.substring(1) : path;
        }
        if (rel.length() == 0) rel = "index.html";
        if (rel.contains("..")) return null;
        // AAPT2 会跳过以点开头的目录（.pnpm），内置资源改用 _pnpm，运行时按原 URL 映射
        String assetRel = rel.replace("/.pnpm/", "/_pnpm/");

        // 云端已删除的文件：覆盖层和 APK 内置资源都必须被墓碑挡住，否则删不掉旧资源。
        if (updater != null && updater.isDeleted(root, assetRel)) {
            return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found",
                    commonHeaders(), new ByteArrayInputStream(new byte[0]));
        }

        // 1) 可写覆盖层（云更新增量）
        File f = new File(new File(getFilesDir(), "web"), root + "/" + assetRel);
        if (f.isFile()) return fileResponse(f, rel);

        // 2) 版本化资源包（整包云更新）
        if (packManager != null) {
            File pf = packManager.resolve(root + "/" + assetRel);
            if (pf != null && pf.isFile()) return fileResponse(pf, rel);
        }

        // 3) 插件资源拦截（只对插件自己负责的 URL 生效）
        if (plugins != null) {
            WebResourceResponse pr = plugins.intercept(url, headers);
            if (pr != null) return pr;
        }

        // 4) APK 内置版本目录
        InputStream in = openAsset("web/" + root + "/" + assetRel);
        if (in != null) return streamResponse(in, rel);

        // 5) 共享媒体 / 共享扩展
        File sf = new File(new File(getFilesDir(), "web"), "shared/" + assetRel);
        if (sf.isFile()) return fileResponse(sf, rel);
        InputStream sin = openAsset("web/shared/" + assetRel);
        if (sin != null) return streamResponse(sin, rel);

        // 6) 缺失：联机允许回源，单机直接 404，避免误以为在线可用
        if (allowNetwork) return null;
        return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found",
                commonHeaders(), new ByteArrayInputStream(new byte[0]));
    }

    /** 资源优先级：可写覆盖层 > 激活资源包 > APK 内置。 */
    private String readWebText(String name) {
        try {
            File f = new File(new File(getFilesDir(), "web"), name);
            if (f.isFile()) {
                String s = readFileText(f);
                if (s != null && !s.isEmpty()) return s;
            }
        } catch (Exception ignored) {}
        try {
            if (packManager != null) {
                File f = packManager.resolve(name);
                if (f != null) {
                    String s = readFileText(f);
                    if (s != null && !s.isEmpty()) return s;
                }
            }
        } catch (Exception ignored) {}
        return readAssetText(name);
    }

    /** 游戏页面：覆盖层/资源包按 web 相对路径找，最后回退 assets/web。 */
    private String readWebPage(String rel) {
        String s = readWebText(rel);
        if (s != null && !s.isEmpty()) return s;
        return readAssetText("web/" + rel);
    }

    private String readAssetText(String path) {
        try (InputStream in = getAssets().open(path)) {
            java.io.ByteArrayOutputStream os = new java.io.ByteArrayOutputStream();
            byte[] b = new byte[32 * 1024];
            int n;
            while ((n = in.read(b)) > 0) os.write(b, 0, n);
            return os.toString("UTF-8");
        } catch (Exception e) {
            return null;
        }
    }

    private String readFileText(File f) {
        if (f == null || !f.isFile()) return null;
        try (InputStream in = new FileInputStream(f)) {
            java.io.ByteArrayOutputStream os = new java.io.ByteArrayOutputStream();
            byte[] b = new byte[32 * 1024];
            int n;
            while ((n = in.read(b)) > 0) os.write(b, 0, n);
            return os.toString("UTF-8");
        } catch (Exception e) {
            return null;
        }
    }

    private InputStream openAsset(String path) {
        try {
            return getAssets().open(path);
        } catch (Exception e) {
            return null;
        }
    }

    private Map<String, String> commonHeaders() {
        Map<String, String> h = new HashMap<>();
        h.put("Access-Control-Allow-Origin", "*");
        h.put("Access-Control-Allow-Headers", "*");
        h.put("Cross-Origin-Resource-Policy", "cross-origin");
        h.put("Cache-Control", "no-cache");
        return h;
    }

    private WebResourceResponse textResponse(String mime, String text) {
        byte[] b = text.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        return new WebResourceResponse(mime, "UTF-8", 200, "OK", commonHeaders(), new ByteArrayInputStream(b));
    }

    private WebResourceResponse fileResponse(File f, String name) throws IOException {
        InputStream in = new FileInputStream(f);
        return streamResponse(in, name);
    }

    private WebResourceResponse streamResponse(InputStream in, String name) {
        String mime = mimeOf(name);
        Map<String, String> h = commonHeaders();
        return new WebResourceResponse(mime, isText(mime) ? "UTF-8" : null, 200, "OK", h, in);
    }

    private boolean isText(String mime) {
        return mime.startsWith("text/") || mime.contains("javascript") || mime.contains("json")
                || mime.contains("xml") || mime.contains("svg");
    }

    private String mimeOf(String name) {
        String lower = name.toLowerCase(Locale.US);
        if (lower.endsWith(".js") || lower.endsWith(".mjs") || lower.endsWith(".cjs")) return "application/javascript";
        if (lower.endsWith(".css")) return "text/css";
        if (lower.endsWith(".html") || lower.endsWith(".htm")) return "text/html";
        if (lower.endsWith(".json") || lower.endsWith(".map")) return "application/json";
        if (lower.endsWith(".ts")) return "application/javascript";
        if (lower.endsWith(".wasm")) return "application/wasm";
        if (lower.endsWith(".svg")) return "image/svg+xml";
        if (lower.endsWith(".png")) return "image/png";
        if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
        if (lower.endsWith(".gif")) return "image/gif";
        if (lower.endsWith(".webp")) return "image/webp";
        if (lower.endsWith(".bmp")) return "image/bmp";
        if (lower.endsWith(".ico")) return "image/x-icon";
        if (lower.endsWith(".mp3")) return "audio/mpeg";
        if (lower.endsWith(".ogg") || lower.endsWith(".oga")) return "audio/ogg";
        if (lower.endsWith(".m4a")) return "audio/mp4";
        if (lower.endsWith(".wav")) return "audio/wav";
        if (lower.endsWith(".mp4")) return "video/mp4";
        if (lower.endsWith(".webm")) return "video/webm";
        if (lower.endsWith(".woff")) return "font/woff";
        if (lower.endsWith(".woff2")) return "font/woff2";
        if (lower.endsWith(".ttf")) return "font/ttf";
        if (lower.endsWith(".otf")) return "font/otf";
        if (lower.endsWith(".eot")) return "application/vnd.ms-fontobject";
        String guess = MimeTypeMap.getSingleton().getMimeTypeFromExtension(
                MimeTypeMap.getFileExtensionFromUrl(name));
        return guess == null ? "application/octet-stream" : guess;
    }

    private JSONObject stateJson() {
        JSONObject o = new JSONObject();
        try {
            o.put("offline", !networkAvailable());
            o.put("updating", updater != null && updater.isUpdating());
            o.put("progress", updater == null ? 0 : updater.progress());
            o.put("version", versionName());
            if (SHELL_ONLY) {
                o.put("shell", true);
                o.put("resVersion", "未安装");
                o.put("resStatus", "稳定壳 · 在线链接测试");
                o.put("updateStatus", "在线测试，不下载本地资源");
            } else {
                o.put("shell", false);
                o.put("resVersion", updater == null ? "内置" : updater.resVersion());
                o.put("resStatus", updater == null ? "内置资源 · 已就绪" : updater.resStatus());
                o.put("updateStatus", updater == null ? "待检查" : updater.updateStatus());
            }
            o.put("plugins", plugins == null ? 0 : plugins.count());
            o.put("pluginIds", plugins == null ? "[]" : plugins.summaryJson());
            o.put("pack", packManager == null ? "" : packManager.activeId());
        } catch (Exception ignored) {}
        return o;
    }

    public JSONObject infoJson() {
        JSONObject o = new JSONObject();
        try {
            PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
            o.put("versionCode", pi.versionCode);
            o.put("versionName", pi.versionName == null ? "最终版" : pi.versionName);
            o.put("sdk", Build.VERSION.SDK_INT);
            o.put("mode", currentMode == null ? "" : currentMode);
            o.put("launcher", pageIsLauncher);
            o.put("boot", bootPage);
            o.put("orientation", getResources().getConfiguration().orientation);
            o.put("width", getResources().getDisplayMetrics().widthPixels);
            o.put("height", getResources().getDisplayMetrics().heightPixels);
            o.put("density", getResources().getDisplayMetrics().density);
            o.put("apkDownloading", apkDownloading);
            o.put("plugins", plugins == null ? 0 : plugins.count());
            o.put("pluginIds", plugins == null ? "[]" : plugins.summaryJson());
            o.put("pack", packManager == null ? "" : packManager.activeId());
        } catch (Exception ignored) {}
        return o;
    }

    public String versionName() {
        try {
            PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
            return pi.versionName == null ? "最终版" : pi.versionName;
        } catch (Exception e) {
            return "最终版";
        }
    }

    private void pushState() {
        if (web == null || pageIsLauncher == false) return;
        String json = stateJson().toString();
        web.evaluateJavascript("window.onNativeStatus && window.onNativeStatus(" + JSONObject.quote(json) + ");", null);
    }

    private void pushUpdate(String text, int progress, boolean updating) {
        if (web == null || pageIsLauncher == false) return;
        JSONObject o = new JSONObject();
        try {
            o.put("text", text);
            o.put("progress", progress);
            o.put("updating", updating);
        } catch (Exception ignored) {}
        web.evaluateJavascript("window.onNativeUpdate && window.onNativeUpdate(" + JSONObject.quote(o.toString()) + ");", null);
        pushState();
    }

    @Override
    public void onUpdate(String text, int progress, boolean updating, String resVersion, String resStatus) {
        ui.post(() -> {
            pushUpdate(text, progress, updating);
            if (updating || updater == null) return;

            boolean pluginsChanged = updater.consumePluginsChanged();
            boolean packChanged = updater.consumePackChanged();
            if (pluginsChanged && plugins != null) plugins.reload();

            if (packChanged) {
                // 资源包是整包切换，当前页面必须重新载入；随后清掉单文件标志，避免二次重载。
                if (bootPage) loadBoot();
                else if (pageIsLauncher) loadLauncher();
                else if (web != null) web.reload();
                updater.consumeBootChanged();
                updater.consumeLauncherChanged();
                return;
            }

            if (pageIsLauncher) {
                // 更新页/首页本身被云更新替换后，当前 WebView 还停在旧 HTML；
                // 自动重新载入一次，避免“提示没有文件可更新，但界面还是旧的”。
                if (bootPage && updater.consumeBootChanged()) {
                    loadBoot();
                } else if (!bootPage && updater.consumeLauncherChanged()) {
                    loadLauncher();
                }
            }
        });
    }

    private void startApkDownload(String url, String sha256) {
        if (apkDownloading) {
            toast("安装包正在下载，请稍候");
            return;
        }
        if (url == null || url.length() == 0) {
            toast("安装地址为空");
            return;
        }
        String full = url.startsWith("http://") || url.startsWith("https://")
                ? url : (url.startsWith("/") ? BASE + url : BASE + "/" + url);
        Uri parsed = Uri.parse(full);
        if (!"https".equalsIgnoreCase(parsed.getScheme()) || parsed.getHost() == null) {
            toast("安装地址必须是 HTTPS");
            return;
        }
        final String want = sha256 == null ? "" : sha256.trim().toLowerCase(Locale.US);
        if (want.length() != 64) {
            toast("安装包 SHA-256 无效");
            return;
        }
        apkDownloading = true;
        pushApkUpdate("正在下载安装包…", 0, true, false, null);
        apkPool.execute(() -> {
            File dir = new File(getExternalFilesDir(null) == null ? getCacheDir() : getExternalFilesDir(null), "updates");
            File tmp = new File(dir, "update.apk.part");
            File out = new File(dir, "update.apk");
            HttpURLConnection c = null;
            try {
                if (!dir.exists() && !dir.mkdirs()) throw new IOException("无法创建安装包目录");
                if (tmp.exists() && !tmp.delete()) throw new IOException("无法清理旧临时文件");
                c = (HttpURLConnection) new URL(full).openConnection();
                c.setConnectTimeout(15000);
                c.setReadTimeout(120000);
                c.setInstanceFollowRedirects(true);
                c.setRequestProperty("User-Agent", "NonameAPK/7");
                c.setRequestProperty("Accept-Encoding", "identity");
                int code = c.getResponseCode();
                if (code != 200) throw new IOException("下载失败 HTTP " + code);
                long total = c.getContentLengthLong();
                MessageDigest md = MessageDigest.getInstance("SHA-256");
                long read = 0;
                long lastNotify = 0;
                try (InputStream in = c.getInputStream();
                     OutputStream os = new BufferedOutputStream(new FileOutputStream(tmp))) {
                    byte[] buf = new byte[128 * 1024];
                    int n;
                    while ((n = in.read(buf)) > 0) {
                        os.write(buf, 0, n);
                        md.update(buf, 0, n);
                        read += n;
                        long now = System.currentTimeMillis();
                        if (now - lastNotify > 700) {
                            lastNotify = now;
                            int p = total > 0 ? (int) Math.min(99, read * 100L / total) : -1;
                            pushApkUpdate(p < 0 ? "正在下载安装包…" : "正在下载安装包 " + p + "%", p, true, false, null);
                        }
                    }
                } finally {
                    c.disconnect();
                }
                String got = hex(md.digest());
                if (!got.equalsIgnoreCase(want)) throw new IOException("安装包哈希不匹配");
                if (out.exists() && !out.delete()) throw new IOException("无法替换旧安装包");
                if (!tmp.renameTo(out)) {
                    copyFile(tmp, out);
                    //noinspection ResultOfMethodCallIgnored
                    tmp.delete();
                }
                pendingApkInstall = out;
                pushApkUpdate("安装包校验通过，准备安装", 100, false, true, null);
                ui.post(this::installPendingApk);
            } catch (Exception e) {
                //noinspection ResultOfMethodCallIgnored
                tmp.delete();
                pushApkUpdate("安装包下载失败：" + shortMsg(e), 0, false, false, shortMsg(e));
            } finally {
                apkDownloading = false;
                if (c != null) c.disconnect();
            }
        });
    }

    private boolean canRequestPackageInstalls() {
        if (Build.VERSION.SDK_INT < 26) return true;
        try {
            Object pm = getPackageManager();
            Object v = pm.getClass().getMethod("canRequestPackageInstalls").invoke(pm);
            return v instanceof Boolean && (Boolean) v;
        } catch (Exception e) {
            return true;
        }
    }

    private void installPendingApk() {
        File f = pendingApkInstall;
        if (f == null || !f.isFile()) {
            toast("安装包不存在");
            return;
        }
        if (!canRequestPackageInstalls()) {
            toast("请先允许本应用安装未知应用");
            try {
                Intent settings = new Intent("android.settings.MANAGE_UNKNOWN_APP_SOURCES",
                        Uri.parse("package:" + getPackageName()));
                startActivity(settings);
            } catch (Exception e) {
                toast("无法打开安装权限设置");
            }
            return;
        }
        pendingApkInstall = null;
        try {
            Intent i = new Intent(Intent.ACTION_VIEW);
            i.setDataAndType(ApkProvider.uriFor(f), "application/vnd.android.package-archive");
            i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(i);
            toast("请按系统提示完成安装");
        } catch (Exception e) {
            toast("无法启动系统安装器：" + shortMsg(e));
        }
    }

    private void pushApkUpdate(String text, int progress, boolean updating, boolean done, String error) {
        if (web == null) return;
        JSONObject o = new JSONObject();
        try {
            o.put("text", text == null ? "" : text);
            o.put("progress", progress);
            o.put("updating", updating);
            o.put("done", done);
            o.put("error", error == null ? "" : error);
        } catch (Exception ignored) {}
        String js = "window.onNativeApkUpdate && window.onNativeApkUpdate(" + JSONObject.quote(o.toString()) + ");";
        ui.post(() -> {
            try { web.evaluateJavascript(js, null); } catch (Exception ignored) {}
        });
    }

    private static String hex(byte[] b) {
        StringBuilder sb = new StringBuilder(b.length * 2);
        for (byte x : b) sb.append(String.format(Locale.US, "%02x", x & 0xff));
        return sb.toString();
    }

    private static void copyFile(File src, File dst) throws IOException {
        try (InputStream in = new FileInputStream(src);
             OutputStream out = new BufferedOutputStream(new FileOutputStream(dst))) {
            byte[] b = new byte[128 * 1024];
            int n;
            while ((n = in.read(b)) > 0) out.write(b, 0, n);
        }
    }

    private static String shortMsg(Exception e) {
        String s = e.getMessage();
        return s == null || s.length() == 0 ? e.getClass().getSimpleName() : s;
    }

    private void toast(String s) {
        Toast.makeText(this, s, Toast.LENGTH_SHORT).show();
    }

    @Override
    public void onBackPressed() {
        if (!pageIsLauncher) {
            if (web != null && web.canGoBack()) {
                web.goBack();
            } else {
                goHome();
            }
            return;
        }
        super.onBackPressed();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
        setImmersive();
        if (!pageIsLauncher) applyGameOrientation();
        if (pendingApkInstall != null && canRequestPackageInstalls()) {
            ui.postDelayed(this::installPendingApk, 300);
        }
        pushState();
    }

    @Override
    public void onConfigurationChanged(Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        // 系统恢复/分屏切换后重新锁定：游戏横屏，首页竖屏。
        if (pageIsLauncher) setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
        else applyGameOrientation();
    }

    @Override
    protected void onPause() {
        if (web != null) web.onPause();
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        try {
            if (web != null) {
                web.loadUrl("about:blank");
                web.destroy();
            }
        } catch (Exception ignored) {}
        super.onDestroy();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            setImmersive();
            if (!pageIsLauncher) applyGameOrientation();
        }
    }
}
