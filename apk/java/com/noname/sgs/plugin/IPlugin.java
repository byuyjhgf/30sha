package com.noname.sgs.plugin;

import android.webkit.WebResourceResponse;

import java.util.Map;

/**
 * 稳定壳插件接口。插件 APK 必须使用宿主内置的插件证书签名，否则不会被加载。
 * 该接口一旦随 v5 发布就视为二进制契约：以后只能新增可选方法，不能改已有方法签名。
 */
public interface IPlugin {
    /** 插件唯一 ID，例如 com.example.feature。 */
    String id();

    /** 插件版本，用于调试和展示。 */
    String version();

    /** 在 UI 线程调用；插件可以在这里注册 JS 桥、注入脚本、初始化数据。 */
    void onLoad(PluginContext context) throws Exception;

    /** 热重载/退出时调用；插件应释放线程、定时器、JS 桥等资源。 */
    void onUnload();

    /**
     * 可选的资源拦截。返回 null 表示不处理；返回响应则优先于宿主资源和云更新。
     * 插件只应对自己负责的 URL 返回响应，避免影响游戏本体。
     */
    WebResourceResponse intercept(String url, Map<String, String> headers);
}
