/*!
 * 30杀 / 无名杀 legacy 旧 Android WebView 兼容层
 * 版本: 20261215-legacy1
 *
 * 作用：在不支持部分 ES2020+ 内置 API 与 Web Animations API 的旧内核
 *       （约 Chrome 66-83）上补齐运行时方法。必须先于 es-module-shims
 *       和 noname/entry.js 以普通脚本加载。
 *
 * 约束：本文件自身只使用 ES5 语法；所有补丁均做特性检测，新内核不覆盖原生实现。
 * 注意：语法层面的可选链(?. )/空值合并(?? )无法用本文件 polyfill，
 *       需在业务文件中降级；无参 catch{} 需要 Chrome 66+。
 */
(function (w) {
  "use strict";
  if (w.__LEGACY_COMPAT__) return;
  w.__LEGACY_COMPAT__ = "20261215-legacy1";

  function def(obj, name, value) {
    if (!obj) return;
    try {
      if (typeof obj[name] !== "function") {
        Object.defineProperty(obj, name, {
          configurable: true,
          writable: true,
          enumerable: false,
          value: value
        });
      }
    } catch (e) {
      try {
        if (typeof obj[name] !== "function") obj[name] = value;
      } catch (e2) {}
    }
  }

  /* ---------------- Promise ---------------- */

  if (typeof Promise !== "undefined") {
    def(Promise, "allSettled", function (list) {
      return Promise.all((list || []).map(function (p) {
        return Promise.resolve(p).then(
          function (value) { return { status: "fulfilled", value: value }; },
          function (reason) { return { status: "rejected", reason: reason }; }
        );
      }));
    });

    def(Promise, "any", function (list) {
      return new Promise(function (resolve, reject) {
        var arr = list || [];
        var left = arr.length;
        if (!left) {
          reject(new Error("All promises were rejected"));
          return;
        }
        var errors = [];
        var done = false;
        arr.forEach(function (p, i) {
          Promise.resolve(p).then(function (v) {
            if (!done) { done = true; resolve(v); }
          }, function (e) {
            errors[i] = e;
            if (--left === 0 && !done) {
              done = true;
              reject(new Error("All promises were rejected"));
            }
          });
        });
      });
    });

    // Chrome 119+；旧内核缺失时 game/PauseManager/init 等模块会直接报错
    def(Promise, "withResolvers", function () {
      var resolve, reject;
      var promise = new Promise(function (res, rej) {
        resolve = res;
        reject = rej;
      });
      return { promise: promise, resolve: resolve, reject: reject };
    });
  }

  /* ---------------- Array / String ---------------- */

  function atImpl(n) {
    n = Math.trunc(n) || 0;
    if (n < 0) n = this.length + n;
    return this[n];
  }

  if (typeof Array !== "undefined") {
    def(Array.prototype, "flat", function (depth) {
      var d = depth === undefined ? 1 : Number(depth);
      return this.reduce(function (acc, v) {
        if (Array.isArray(v) && d > 0) {
          return acc.concat(v.flat(d - 1));
        }
        return acc.concat(v);
      }, []);
    });

    def(Array.prototype, "flatMap", function (fn, thisArg) {
      return this.map(fn, thisArg).flat(1);
    });

    def(Array.prototype, "at", atImpl);

    def(Array.prototype, "findLast", function (fn, thisArg) {
      for (var i = this.length - 1; i >= 0; i--) {
        if (fn.call(thisArg, this[i], i, this)) return this[i];
      }
      return undefined;
    });

    def(Array.prototype, "findLastIndex", function (fn, thisArg) {
      for (var j = this.length - 1; j >= 0; j--) {
        if (fn.call(thisArg, this[j], j, this)) return j;
      }
      return -1;
    });

    def(Array.prototype, "toSorted", function (cmp) {
      return this.slice().sort(cmp);
    });

    def(Array.prototype, "toReversed", function () {
      return this.slice().reverse();
    });
  }

  if (typeof String !== "undefined") {
    def(String.prototype, "at", atImpl);

    def(String.prototype, "replaceAll", function (find, rep) {
      if (find instanceof RegExp) {
        // 原生 replaceAll 要求带 global 标志；这里不改变传入正则，直接交给 replace
        return this.replace(find, rep);
      }
      return this.split(String(find)).join(String(rep));
    });

    def(String.prototype, "matchAll", function (re) {
      var s = String(this);
      var flags = re.flags || "";
      if (flags.indexOf("g") < 0) flags += "g";
      var r = new RegExp(re.source, flags);
      var out = [];
      var m;
      while ((m = r.exec(s))) {
        m.input = s;
        out.push(m);
        if (m[0] === "") r.lastIndex++;
      }
      if (typeof Symbol !== "undefined" && Symbol.iterator && out[Symbol.iterator]) {
        return out[Symbol.iterator]();
      }
      return out;
    });

    def(String.prototype, "trimStart", function () {
      return this.replace(/^\s+/, "");
    });

    def(String.prototype, "trimEnd", function () {
      return this.replace(/\s+$/, "");
    });
  }

  /* ---------------- Object / Map ---------------- */

  if (typeof Object !== "undefined") {
    def(Object, "fromEntries", function (it) {
      var o = {};
      if (!it) return o;
      if (typeof it.forEach === "function") {
        it.forEach(function (e) { o[e[0]] = e[1]; });
      } else {
        for (var i = 0; i < it.length; i++) o[it[i][0]] = it[i][1];
      }
      return o;
    });

    def(Object, "hasOwn", function (o, k) {
      return Object.prototype.hasOwnProperty.call(o, k);
    });

    def(Object, "groupBy", function (it, fn) {
      var o = Object.create(null);
      var arr = Array.from(it || []);
      arr.forEach(function (v, i) {
        var k = fn(v, i);
        if (!o[k]) o[k] = [];
        o[k].push(v);
      });
      return o;
    });
  }

  if (typeof Map !== "undefined") {
    def(Map, "groupBy", function (it, fn) {
      var m = new Map();
      Array.from(it || []).forEach(function (v, i) {
        var k = fn(v, i);
        if (!m.has(k)) m.set(k, []);
        m.get(k).push(v);
      });
      return m;
    });
  }

  /* ---------------- 全局方法 ---------------- */

  if (!w.globalThis) {
    try { w.globalThis = w; } catch (e) {}
  }

  if (!w.queueMicrotask && typeof Promise !== "undefined") {
    w.queueMicrotask = function (fn) {
      Promise.resolve().then(fn);
    };
  }

  // 游戏内存档/录像均为可 JSON 序列化数据；JSON 方案可剥离 Vue 响应式代理。
  // 与 new/__noname_compat.js 的既有兜底保持一致。
  if (!w.structuredClone) {
    w.structuredClone = function (v) {
      try {
        return JSON.parse(JSON.stringify(v));
      } catch (e) {
        return v;
      }
    };
  }

  // 仅用于弱引用缓存场景；旧内核退化为强引用，不影响正确性。
  if (!w.WeakRef) {
    w.WeakRef = function (o) {
      this.deref = function () { return o; };
    };
  }
  if (!w.FinalizationRegistry) {
    w.FinalizationRegistry = function () {
      this.register = function () {};
      this.unregister = function () {};
    };
  }

  /* ---------------- DOM / Web Animations ---------------- */

  // ---- Web Animations：persist / commitStyles（Chrome 84+）----
  // 旧 WebView 可能不暴露全局 Animation 构造器（Chrome 75 前），
  // 但 element.animate() 返回的实例仍可能缺这两个方法，因此三条路径兜底：
  // 动画实例原型 -> 包装 Element.prototype.animate -> 实例方法。
  function animPersistNoop() {}

  function animCommitStylesFallback() {
    // 仅飞牌/位移动画被打断重定向时调用，关键属性只有 transform。
    // 把当前计算变换固化到动画目标，再由调用方 cancel，避免跳变。
    // 目标通常是临时克隆元素；任何异常都不应中断游戏流程。
    try {
      var effect = this.effect;
      var target = effect && effect.target;
      if (target && target.nodeType === 1 && w.getComputedStyle) {
        var transform = w.getComputedStyle(target).transform;
        if (transform && transform !== "none") {
          target.style.transform = transform;
        }
      }
    } catch (e) {}
  }

  var animProto = null;
  try {
    if (w.Animation && w.Animation.prototype) animProto = w.Animation.prototype;
  } catch (e) {}

  // 全局构造器不存在时，用一个瞬时动画反查实例原型。
  if (!animProto) {
    try {
      if (w.document && w.document.createElement &&
          w.Element && w.Element.prototype &&
          typeof w.Element.prototype.animate === "function") {
        var probeEl = w.document.createElement("div");
        var probeAnim = w.Element.prototype.animate.call(
          probeEl, [{ opacity: 1 }, { opacity: 0 }], { duration: 1 }
        );
        if (probeAnim) {
          animProto = Object.getPrototypeOf(probeAnim);
          if (typeof probeAnim.cancel === "function") {
            try { probeAnim.cancel(); } catch (e) {}
          }
        }
      }
    } catch (e) {}
  }

  if (animProto) {
    def(animProto, "persist", animPersistNoop);
    def(animProto, "commitStyles", animCommitStylesFallback);
  }

  // 包装原生 animate，确保即使原型不可写/不共享，每个新实例也有兜底方法。
  try {
    if (w.Element && w.Element.prototype &&
        typeof w.Element.prototype.animate === "function" &&
        !w.Element.prototype.animate.__legacyWrapped) {
      var rawAnimate = w.Element.prototype.animate;
      var wrappedAnimate = function () {
        var anim = rawAnimate.apply(this, arguments);
        if (anim) {
          if (typeof anim.persist !== "function") {
            try { anim.persist = animPersistNoop; } catch (e) {}
          }
          if (typeof anim.commitStyles !== "function") {
            try { anim.commitStyles = animCommitStylesFallback; } catch (e) {}
          }
        }
        return anim;
      };
      try { wrappedAnimate.__legacyWrapped = true; } catch (e) {}
      w.Element.prototype.animate = wrappedAnimate;
    }
  } catch (e) {}

  // Element/Node.replaceChildren(): Chrome 86+；旧端用于清空容器。
  var replaceChildrenHost = (typeof w.Node !== "undefined" && w.Node.prototype) ||
    (typeof w.Element !== "undefined" && w.Element.prototype);
  if (replaceChildrenHost && !replaceChildrenHost.replaceChildren) {
    replaceChildrenHost.replaceChildren = function () {
      while (this.firstChild) this.removeChild(this.firstChild);
      for (var i = 0; i < arguments.length; i++) {
        var child = arguments[i];
        this.appendChild(
          typeof child === "string" ? this.ownerDocument.createTextNode(child) : child
        );
      }
    };
  }
})(typeof window !== "undefined" ? window : this);
