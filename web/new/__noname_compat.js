/* 30杀 / 无名杀 旧 Android 兼容层（单文件分流）
 * 这个文件必须先于所有 module 脚本执行。
 * - APK：MainActivity 注入 __NONAME_APK_TAG__（new/old），两个入口手动打标签。
 * - 网页：按 UA 自动打标签；新版报错时写 sessionStorage 并自动转旧版。
 * - 新设备：检测为 new 后只补缺失 API，不执行旧版分支。
 * - 旧设备：检测为 old 后补 API，并让页面/业务代码走兼容分支。
 */
(function () {
  "use strict";
  var w = window;
  var forced = false;
  try {
    forced = sessionStorage.getItem("__NONAME_FORCE_LEGACY__") === "1";
  } catch (e0) {}
  var qs = "";
  try { qs = String(location.search || ""); } catch (e1) {}
  if (qs.indexOf("legacy=1") >= 0) forced = true;

  var apkTag = "";
  try { apkTag = String(w.__NONAME_APK_TAG__ || ""); } catch (e2) {}
  if (!apkTag) {
    var mtag = /[?&]__noname_tag=(new|old)(?:&|$)/.exec(qs);
    if (mtag) apkTag = mtag[1];
  }
  if (apkTag === "new" || apkTag === "old") {
    try { w.__NONAME_APK__ = true; w.__NONAME_APK_TAG__ = apkTag; } catch (e2b) {}
  }
  var legacy;
  if (forced) {
    legacy = true;
  } else if (apkTag === "old") {
    legacy = true;
  } else if (apkTag === "new") {
    legacy = false;
  } else {
    var ua = String(navigator.userAgent || "");
    var m = /Chrome\/(\d+)/.exec(ua);
    var major = m ? parseInt(m[1], 10) : 0;
    legacy = /Android/i.test(ua) && (!major || major < 80);
  }
  w.__NONAME_LEGACY__ = !!legacy;
  w.__NONAME_COMPAT__ = true;

  function def(obj, name, value) {
    try {
      if (!obj[name]) Object.defineProperty(obj, name, { value: value, configurable: true, writable: true });
    } catch (e) {}
  }

  /* ---- 早期脚本就会用到的 API（core-js 在页面后段才加载） ---- */
  if (!Promise.allSettled) {
    def(Promise, "allSettled", function (list) {
      return Promise.all((list || []).map(function (p) {
        return Promise.resolve(p).then(function (value) { return { status: "fulfilled", value: value }; },
          function (reason) { return { status: "rejected", reason: reason }; });
      }));
    });
  }
  if (!Promise.any) {
    def(Promise, "any", function (list) {
      return new Promise(function (resolve, reject) {
        var arr = list || [], left = arr.length, errors = [];
        if (!left) return reject(new Error("All promises were rejected"));
        arr.forEach(function (p, i) {
          Promise.resolve(p).then(resolve, function (e) { errors[i] = e; if (--left === 0) reject(new Error("All promises were rejected")); });
        });
      });
    });
  }
  if (!Array.prototype.flat) {
    def(Array.prototype, "flat", function (depth) {
      var d = depth === undefined ? 1 : Number(depth);
      return this.reduce(function (a, v) { return a.concat(d > 0 && Array.isArray(v) ? v.flat(d - 1) : v); }, []);
    });
  }
  if (!Array.prototype.flatMap) {
    def(Array.prototype, "flatMap", function (fn, thisArg) { return this.map(fn, thisArg).flat(1); });
  }
  if (!Array.prototype.at) {
    def(Array.prototype, "at", function (n) { n = Math.trunc(n) || 0; return n < 0 ? this[this.length + n] : this[n]; });
  }
  if (!Array.prototype.findLast) {
    def(Array.prototype, "findLast", function (fn, thisArg) { for (var i = this.length - 1; i >= 0; i--) if (fn.call(thisArg, this[i], i, this)) return this[i]; });
  }
  if (!Array.prototype.toSorted) {
    def(Array.prototype, "toSorted", function (cmp) { return this.slice().sort(cmp); });
  }
  if (!Array.prototype.toReversed) {
    def(Array.prototype, "toReversed", function () { return this.slice().reverse(); });
  }
  if (!Array.prototype.with) {
    def(Array.prototype, "with", function (i, v) { var a = this.slice(); a[i < 0 ? a.length + i : i] = v; return a; });
  }
  if (!Object.fromEntries) {
    def(Object, "fromEntries", function (it) {
      var o = {};
      if (!it) return o;
      if (typeof it.forEach === "function") it.forEach(function (e) { o[e[0]] = e[1]; });
      else for (var i = 0; i < it.length; i++) o[it[i][0]] = it[i][1];
      return o;
    });
  }
  if (!Object.hasOwn) def(Object, "hasOwn", function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); });
  if (!Object.groupBy) {
    def(Object, "groupBy", function (it, fn) {
      var o = Object.create(null);
      var arr = Array.from(it || []);
      arr.forEach(function (v, i) { var k = fn(v, i); (o[k] || (o[k] = [])).push(v); });
      return o;
    });
  }
  if (!Map.groupBy) {
    def(Map, "groupBy", function (it, fn) {
      var m = new Map();
      Array.from(it || []).forEach(function (v, i) { var k = fn(v, i); if (!m.has(k)) m.set(k, []); m.get(k).push(v); });
      return m;
    });
  }
  if (!String.prototype.replaceAll) {
    def(String.prototype, "replaceAll", function (find, rep) {
      if (find instanceof RegExp) return this.replace(find, rep);
      return this.split(String(find)).join(String(rep));
    });
  }
  if (!String.prototype.matchAll) {
    def(String.prototype, "matchAll", function (re) {
      var s = String(this), r = new RegExp(re.source, re.flags.indexOf("g") < 0 ? re.flags + "g" : re.flags);
      var out = [], m;
      while ((m = r.exec(s))) { m.input = s; out.push(m); if (m[0] === "") r.lastIndex++; }
      return out[Symbol.iterator] ? out[Symbol.iterator]() : out;
    });
  }
  if (!String.prototype.trimStart) def(String.prototype, "trimStart", function () { return this.replace(/^\s+/, ""); });
  if (!String.prototype.trimEnd) def(String.prototype, "trimEnd", function () { return this.replace(/\s+$/, ""); });
  if (!w.globalThis) { try { w.globalThis = w; } catch (e3) {} }
  if (!w.queueMicrotask) {
    def(w, "queueMicrotask", function (fn) { Promise.resolve().then(fn); });
  }
  if (!w.structuredClone) {
    def(w, "structuredClone", function (v) {
      try { return JSON.parse(JSON.stringify(v)); } catch (e4) { return v; }
    });
  }
  if (!w.WeakRef) {
    def(w, "WeakRef", function (o) { this.deref = function () { return o; }; });
  }
  if (!w.FinalizationRegistry) {
    def(w, "FinalizationRegistry", function () { this.register = function () {}; this.unregister = function () {}; });
  }

  /* ---- 新版报错自动转旧版：只对“语法/兼容性”错误触发一次 ---- */
  if (!legacy) {
    var switched = false;
    function fallback(reason) {
      if (switched) return;
      var msg = String((reason && (reason.message || reason.reason && reason.reason.message)) || reason || "");
      if (!/SyntaxError|Unexpected token|is not a function|Cannot read|not defined|not a constructor|optional/i.test(msg)) return;
      switched = true;
      try { sessionStorage.setItem("__NONAME_FORCE_LEGACY__", "1"); } catch (e5) {}
      /* APK：优先切到旧版入口；网页：带 legacy=1 重载同一页 */
      try {
        if (w.Android && typeof w.Android.openMode === "function") {
          w.Android.openMode("old");
          return;
        }
      } catch (e6) {}
      try {
        var u = new URL(location.href);
        u.searchParams.set("legacy", "1");
        location.replace(u.toString());
      } catch (e7) { try { location.reload(); } catch (e8) {} }
    }
    w.addEventListener("error", function (ev) { fallback(ev && (ev.error || ev.message)); }, true);
    w.addEventListener("unhandledrejection", function (ev) { fallback(ev && ev.reason); });
  }
})();
