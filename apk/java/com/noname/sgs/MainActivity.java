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

import org.json.JSONArray;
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
import java.security.SecureRandom;
import java.util.Arrays;
import javax.crypto.Cipher;
import javax.crypto.Mac;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import java.util.HashMap;
import java.util.LinkedHashSet;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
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
    // 网页代码文件在 APK 内以 NMF1 + IV + AES-256-GCM 密文保存，读取时在内存解密。
    // 这只是提高静态提取门槛，密钥仍在 APK 内，不能当作强 DRM。
    private static final byte[] ENC_KEY = new byte[]{
            (byte)0x7e,(byte)0x30,(byte)0xd1,(byte)0x50,(byte)0xdf,(byte)0xb5,(byte)0x90,(byte)0x87,
            (byte)0xc4,(byte)0x18,(byte)0x17,(byte)0x22,(byte)0xfe,(byte)0x69,(byte)0x52,(byte)0x77,
            (byte)0x54,(byte)0x04,(byte)0x0a,(byte)0x87,(byte)0x77,(byte)0x27,(byte)0x33,(byte)0x62,
            (byte)0x69,(byte)0x28,(byte)0xda,(byte)0xce,(byte)0xd9,(byte)0x87,(byte)0xb7,(byte)0x85
    };
    private static final byte[] ENC_MAGIC = new byte[]{'N','M','F','1'};
    // APK 官方客户端令牌密钥：与服务器 /data/apk-client.secret 一致。
    // 仅用于联机大厅轻校验；密钥在 APK 内，能被逆向提取，不是强 DRM。
    private static final String APK_CLIENT_SECRET_HEX = "6e29065a531f18ab77121d32216d86507a3640fe42653f8b55bda57e6cf05be6";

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
            /* v19：完整性校验是本地动作，离线也必须执行；云端清单拉取失败
               会在 UpdateManager 内部降级为“完整性通过，云端暂不可达”。 */
            if (!SHELL_ONLY && updater != null && !updater.isUpdating()) updater.checkIntegrity(false);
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
        s.setUserAgentString(s.getUserAgentString() + " NonameAPK/21");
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
        public String clientToken() {
            /* v18 不再向页面暴露 APK 令牌，联机大厅不靠它做校验。 */
            return "";
        }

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
            /* 自动启动走缓存；用户点“重新校验”走 recheck() 强制全量。 */
            ui.post(() -> updater.checkIntegrity(false));
        }

        @JavascriptInterface
        public void recheck() {
            ui.post(() -> updater.checkIntegrity(true));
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
        } else if ("old_single".equals(mode) || "online_old_single".equals(mode) || "single_old_single".equals(mode)) {
            tag = "old_single";
        } else {
            return;
        }
        boolean hasNet = networkAvailable();
        currentMode = (hasNet ? "online_" : "single_") + tag;
        offlineMode = !hasNet;
        pageIsLauncher = false;
        bootPage = false;
        applyGameOrientation();
        boolean old = "old".equals(tag);
        boolean oldSingle = "old_single".equals(tag);
        String asset = oldSingle ? "old_single/index.html" : (old ? "old/index.html" : "new/index.html");
        String base = BASE + (oldSingle ? "/single-legacy/" : (old ? "/legacy2/" : "/single2/"));
        String html = readWebPage(asset);
        if (html == null || html.isEmpty()) {
            currentMode = "";
            pageIsLauncher = true;
            offlineMode = false;
            setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
            toast("资源未安装：APK 内置 web/" + (oldSingle ? "old_single" : (old ? "old" : "new")) + " 缺失");
            pushState();
            return;
        }
        /* v18：纯原版 6070 内置资源。联机大厅不再做 APK 令牌/房间校验，
           这里只保留 WebSocket 地址补全，不再注入 APK 身份或禁用扩展。 */
        String tagScript = "<script>(function(){try{var N=window.WebSocket;if(!N||N.__NONAME_WRAPPED__)return;" +
                "function W(url,protocols){try{var s=String(url);" +
                "try{var uo=new URL(s);if(/^www\\.rhfjmqsvd\\.nyat\\.app$/i.test(uo.hostname)){if(!uo.port)uo.port='62464';if(!uo.pathname||uo.pathname==='/')uo.pathname='/ws';s=uo.href;}}catch(e0){}" +
                "return protocols===undefined?new N(s):new N(s,protocols);}catch(e){return protocols===undefined?new N(url):new N(url,protocols);}}" +
                "W.prototype=N.prototype;['CONNECTING','OPEN','CLOSING','CLOSED'].forEach(function(k){try{W[k]=N[k];}catch(e){}});" +
                "W.__NONAME_WRAPPED__=true;window.WebSocket=W;}catch(e){}})();</script>";
        int headAt = html.toLowerCase(java.util.Locale.ROOT).indexOf("<head>");
        if (headAt >= 0) {
            html = html.substring(0, headAt + 6) + tagScript + html.substring(headAt + 6);
        }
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

    /* 游戏首页：新 WebView 进 6070 new；旧 Android WebView 直接进 old_single，
       不再先加载 new 再白屏。V20 同时内置 old/old_single，保证离线也能启动。 */
    private void loadLauncher() {
        pageIsLauncher = false;
        bootPage = false;
        openMode(isLegacyWebView() ? "old_single" : "new");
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
        ui.post(() -> updater.checkIntegrity(true));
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

    /** 稳定设备标识：用于官方 APK 的无账号访客身份，避免同一设备每次连接都换人。 */
    private String buildApkDeviceId() {
        try {
            String id = Settings.Secure.getString(getContentResolver(), Settings.Secure.ANDROID_ID);
            if (id != null && id.length() >= 8) return id;
        } catch (Exception ignored) {}
        try {
            android.content.SharedPreferences sp = getSharedPreferences("noname_apk_device", MODE_PRIVATE);
            String id = sp.getString("id", "");
            if (id == null || id.isEmpty()) {
                id = UUID.randomUUID().toString().replace("-", "");
                sp.edit().putString("id", id).apply();
            }
            return id;
        } catch (Exception e) {
            return "unknown";
        }
    }

    /** APK 官方客户端短令牌：ts.nonce.HMAC-SHA256(secret, ts.nonce)，有效期 5 分钟。 */
    private static String buildApkClientToken() {
        try {
            long ts = System.currentTimeMillis() / 1000L;
            byte[] rnd = new byte[4];
            new SecureRandom().nextBytes(rnd);
            StringBuilder nonce = new StringBuilder();
            for (byte b : rnd) nonce.append(String.format("%02x", b & 0xff));
            String payload = ts + "." + nonce;
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(hexToBytes(APK_CLIENT_SECRET_HEX), "HmacSHA256"));
            return payload + "." + toHex(mac.doFinal(payload.getBytes("UTF-8")));
        } catch (Exception e) {
            return "";
        }
    }

    private static byte[] hexToBytes(String hex) {
        int n = hex.length() / 2;
        byte[] out = new byte[n];
        for (int i = 0; i < n; i++) {
            out[i] = (byte) Integer.parseInt(hex.substring(i * 2, i * 2 + 2), 16);
        }
        return out;
    }

    private static String toHex(byte[] data) {
        StringBuilder sb = new StringBuilder(data.length * 2);
        for (byte b : data) sb.append(String.format("%02x", b & 0xff));
        return sb.toString();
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
        // APK 手动新旧分流：legacy2 走 web/old，single-legacy 走 web/old_single，其余走 web/new。
        if (path != null) {
            if (path.startsWith("/legacy2")) return "old";
            if (path.startsWith("/single-legacy")) return "old_single";
        }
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
        if ("old".equals(root)) return "/legacy2/";
        if ("old_single".equals(root)) return "/single-legacy/";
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

        // 6070 的 BrowserAdapter 通过 /checkFile、/getFileList、/readFile 访问文件系统。
        // APK 没有 Node 后端，这里直接把请求映射到 assets/覆盖层，避免 browserReady()
        // 初始化失败后 game.checkFile 未安装、新版 loadConfig 启动即崩。
        if (path.equals("/checkFile") || path.equals("/getFileList") || path.equals("/readFile")) {
            return handleFsApi(path, u, headers);
        }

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
            if (offlineMode) {
                /* V20：离线时管理员入口也要能打开；脚本本身随 APK 内置，
                   登录/保存仍需要联网，未联网只会提示接口不可达。 */
                if (path.equals("/__online-admin.js")) {
                    String adminJs = readAssetText("web/__online-admin.js");
                    if (adminJs != null && !adminJs.isEmpty()) return textResponse("application/javascript", adminJs);
                }
                return textResponse("application/javascript", "/* Noname APK offline: online bridge skipped */\n");
            }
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

    /**
     * 给 6070 的 BrowserAdapter 提供只读文件系统接口。
     * 路径相对当前 new/old 根，先查可写覆盖层，再查 APK assets。
     */
    private WebResourceResponse handleFsApi(String path, Uri u, Map<String, String> headers) {
        String root = rootFromReferer(headers);
        JSONObject out = new JSONObject();
        try {
            if (path.equals("/checkFile")) {
                String name = cleanFsPath(u.getQueryParameter("fileName"));
                String type = name == null ? null : fsType(root, name);
                out.put("success", true);
                out.put("data", type == null ? JSONObject.NULL : type);
                return jsonResponse(out, 200);
            }

            if (path.equals("/getFileList")) {
                String dir = cleanFsPath(u.getQueryParameter("dir"));
                JSONArray folders = new JSONArray();
                JSONArray files = new JSONArray();
                if (dir != null) collectFsEntries(root, dir, folders, files);
                JSONObject data = new JSONObject();
                data.put("folders", folders);
                data.put("files", files);
                out.put("success", true);
                out.put("data", data);
                return jsonResponse(out, 200);
            }

            String name = cleanFsPath(u.getQueryParameter("fileName"));
            byte[] data = name == null ? null : readFsFile(root, name);
            if (data == null) {
                out.put("success", false);
                out.put("errorMsg", "file not found");
                return jsonResponse(out, 404);
            }
            out.put("success", true);
            out.put("data", Base64.encodeToString(data, Base64.NO_WRAP));
            return jsonResponse(out, 200);
        } catch (Exception e) {
            try {
                out.put("success", false);
                out.put("errorMsg", e.getMessage() == null ? e.toString() : e.getMessage());
            } catch (Exception ignored) {}
            return jsonResponse(out, 500);
        }
    }

    private String cleanFsPath(String value) {
        if (value == null) return null;
        String s = value.replace('\\', '/');
        while (s.startsWith("/")) s = s.substring(1);
        while (s.endsWith("/")) s = s.substring(0, s.length() - 1);
        if (s.contains("..")) return null;
        return s;
    }

    private File overlayFsFile(String root, String rel) {
        String p = rel == null || rel.isEmpty() ? root : root + "/" + rel;
        return new File(new File(getFilesDir(), "web"), p);
    }

    private String fsType(String root, String rel) {
        File f = overlayFsFile(root, rel);
        if (f.isFile()) return "file";
        if (f.isDirectory()) return "directory";
        String asset = "web/" + root + (rel == null || rel.isEmpty() ? "" : "/" + rel);
        if (assetFileExists(asset)) return "file";
        if (assetDirExists(asset)) return "directory";
        return null;
    }

    private void collectFsEntries(String root, String rel, JSONArray folders, JSONArray files) throws Exception {
        Set<String> dirs = new LinkedHashSet<>();
        Set<String> names = new LinkedHashSet<>();
        File od = overlayFsFile(root, rel);
        File[] children = od.isDirectory() ? od.listFiles() : null;
        if (children != null) {
            for (File c : children) names.add(c.getName());
        }
        String asset = "web/" + root + (rel == null || rel.isEmpty() ? "" : "/" + rel);
        String[] assets = assetDirExists(asset) ? getAssets().list(asset) : null;
        if (assets != null) {
            for (String name : assets) names.add(name);
        }
        for (String name : names) {
            String childRel = rel == null || rel.isEmpty() ? name : rel + "/" + name;
            String type = fsType(root, childRel);
            if ("directory".equals(type)) dirs.add(name);
            else if ("file".equals(type)) files.put(name);
        }
        for (String d : dirs) folders.put(d);
    }

    private byte[] readFsFile(String root, String rel) {
        try {
            File f = overlayFsFile(root, rel);
            if (f.isFile()) {
                try (InputStream in = new FileInputStream(f)) {
                    return decryptIfNeeded(readAllBytes(in));
                }
            }
            String asset = "web/" + root + "/" + rel;
            InputStream in = openAsset(asset);
            if (in == null) return null;
            try (InputStream input = in) {
                return decryptIfNeeded(readAllBytes(input));
            }
        } catch (Exception e) {
            return null;
        }
    }

    private boolean assetFileExists(String asset) {
        try (InputStream in = getAssets().open(asset)) {
            return in != null;
        } catch (Exception e) {
            return false;
        }
    }

    private boolean assetDirExists(String asset) {
        try {
            String[] list = getAssets().list(asset);
            return list != null;
        } catch (Exception e) {
            return false;
        }
    }

    private WebResourceResponse jsonResponse(JSONObject out, int status) {
        byte[] body = out.toString().getBytes(java.nio.charset.StandardCharsets.UTF_8);
        return new WebResourceResponse("application/json", "UTF-8", status,
                status == 200 ? "OK" : "Error", commonHeaders(), new ByteArrayInputStream(body));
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
            byte[] data = decryptIfNeeded(readAllBytes(in));
            return new String(data, java.nio.charset.StandardCharsets.UTF_8);
        } catch (Exception e) {
            return null;
        }
    }

    private String readFileText(File f) {
        if (f == null || !f.isFile()) return null;
        try (InputStream in = new FileInputStream(f)) {
            byte[] data = decryptIfNeeded(readAllBytes(in));
            return new String(data, java.nio.charset.StandardCharsets.UTF_8);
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
        if (isEncryptedName(name)) {
            try (InputStream in = new FileInputStream(f)) {
                return bytesResponse(decryptIfNeeded(readAllBytes(in)), name);
            }
        }
        return streamResponse(new FileInputStream(f), name);
    }

    private WebResourceResponse streamResponse(InputStream in, String name) {
        if (isEncryptedName(name)) {
            try {
                return bytesResponse(decryptIfNeeded(readAllBytes(in)), name);
            } catch (IOException ignored) {
                return new WebResourceResponse("text/plain", "UTF-8", 500, "Read Error",
                        commonHeaders(), new ByteArrayInputStream(new byte[0]));
            } finally {
                try { in.close(); } catch (IOException ignored) {}
            }
        }
        String mime = mimeOf(name);
        Map<String, String> h = commonHeaders();
        return new WebResourceResponse(mime, isText(mime) ? "UTF-8" : null, 200, "OK", h, in);
    }

    private WebResourceResponse bytesResponse(byte[] data, String name) {
        String mime = mimeOf(name);
        return new WebResourceResponse(mime, isText(mime) ? "UTF-8" : null, 200, "OK",
                commonHeaders(), new ByteArrayInputStream(data));
    }

    private boolean isEncryptedName(String name) {
        if (name == null) return false;
        String n = name.toLowerCase(Locale.US);
        int q = n.indexOf('?');
        if (q >= 0) n = n.substring(0, q);
        return n.endsWith(".js") || n.endsWith(".mjs") || n.endsWith(".cjs")
                || n.endsWith(".html") || n.endsWith(".htm") || n.endsWith(".css")
                || n.endsWith(".json") || n.endsWith(".map") || n.endsWith(".ts")
                || n.endsWith(".vue");
    }

    private byte[] readAllBytes(InputStream in) throws IOException {
        java.io.ByteArrayOutputStream os = new java.io.ByteArrayOutputStream();
        byte[] b = new byte[32 * 1024];
        int n;
        while ((n = in.read(b)) > 0) os.write(b, 0, n);
        return os.toByteArray();
    }

    /** NMF1 + 12B IV + AES-GCM；没有魔数时按明文返回，兼容旧覆盖层/旧资源。 */
    private byte[] decryptIfNeeded(byte[] data) {
        if (data == null || data.length < 4 + 12 + 16) return data;
        for (int i = 0; i < 4; i++) {
            if (data[i] != ENC_MAGIC[i]) return data;
        }
        try {
            byte[] iv = Arrays.copyOfRange(data, 4, 16);
            byte[] body = Arrays.copyOfRange(data, 16, data.length);
            Cipher c = Cipher.getInstance("AES/GCM/NoPadding");
            c.init(Cipher.DECRYPT_MODE, new SecretKeySpec(ENC_KEY, "AES"),
                    new GCMParameterSpec(128, iv));
            return c.doFinal(body);
        } catch (Exception e) {
            return data;
        }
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
