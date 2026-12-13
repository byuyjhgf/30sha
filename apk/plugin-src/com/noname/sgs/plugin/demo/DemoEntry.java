package com.noname.sgs.plugin.demo;

import android.webkit.WebResourceResponse;

import com.noname.sgs.plugin.IPlugin;
import com.noname.sgs.plugin.PluginContext;

import java.util.Map;

/**
 * v5 插件示例：证明 Java 逻辑可以在不打新 APK 的情况下热加载。
 * 它只做三件事：注册一个 JS 桥、向页面注入一个标记、显示一次加载提示。
 * 真正的业务插件可以在这个骨架上扩展，不需要修改宿主。
 */
public class DemoEntry implements IPlugin {
    private PluginContext ctx;

    @Override
    public String id() { return "com.noname.sgs.plugin.demo"; }

    @Override
    public String version() { return "1.0.0"; }

    @Override
    public void onLoad(PluginContext context) {
        this.ctx = context;
        context.addJavascriptInterface(new DemoBridge(), "NonameDemo");
        context.evaluateJavascript(
                "(function(){try{window.__NONAME_DEMO__={version:'" + version() + "',loaded:true};" +
                "document.documentElement.setAttribute('data-noname-demo','1');}catch(e){}})();");
    }

    @Override
    public void onUnload() {
        ctx = null;
    }

    @Override
    public WebResourceResponse intercept(String url, Map<String, String> headers) {
        return null;
    }

    public static class DemoBridge {
        @android.webkit.JavascriptInterface
        public String ping() {
            return "pong from plugin 1.0.0";
        }

        @android.webkit.JavascriptInterface
        public String info() {
            return "{\"plugin\":\"com.noname.sgs.plugin.demo\",\"version\":\"1.0.0\"}";
        }
    }
}
