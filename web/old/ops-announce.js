
/* 30杀 v21 旧版公告热修：仅 APK 内启用；浏览器访问 legacy2 不改变原行为。 */
(function () {
  "use strict";
  function inApk() {
    try {
      return !!(window.Android && typeof window.Android.openMode === "function") ||
        /NonameAPK\//i.test(navigator.userAgent || "");
    } catch (e) { return false; }
  }
  if (!inApk()) return;

  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else { fn(); }
  }

  function show(data) {
    try {
      if (!data || !String(data.text || "").trim()) return;
      if (document.querySelector(".noname-announcement-screen")) return;

      var title = String(data.title || "30杀公告");
      var text = String(data.text || "");
      var screen = document.createElement("div");
      screen.className = "noname-announcement-screen";
      screen.setAttribute("role", "dialog");
      screen.setAttribute("aria-modal", "true");
      screen.setAttribute("aria-label", title);

      var card = document.createElement("div");
      card.className = "announce-card";
      var eyebrow = document.createElement("div");
      eyebrow.className = "announce-eyebrow";
      eyebrow.textContent = "NOTICE";
      var titleNode = document.createElement("div");
      titleNode.className = "announce-title";
      titleNode.textContent = title;
      var body = document.createElement("div");
      body.className = "announce-body";
      body.textContent = text;
      var actions = document.createElement("div");
      actions.className = "announce-actions";

      var edit = document.createElement("button");
      edit.type = "button";
      edit.className = "announce-edit";
      edit.textContent = "修改公告";
      edit.addEventListener("click", function () {
        try {
          if (typeof window.__opsOpenAnnouncementAdmin === "function") {
            window.__opsOpenAnnouncementAdmin({
              title: title,
              text: text,
              onSaved: function (saved) {
                saved = saved || {};
                if (saved.title) { title = String(saved.title); titleNode.textContent = title; }
                if (saved.text) { text = String(saved.text); body.textContent = text; body.scrollTop = 0; }
              }
            });
          } else {
            alert("管理员模块尚未加载完成，请稍后再试");
          }
        } catch (e) {
          alert("管理员入口打开失败：" + (e && e.message ? e.message : e));
        }
      });

      var enter = document.createElement("button");
      enter.type = "button";
      enter.className = "announce-enter";
      enter.textContent = "进入游戏";
      function close() { if (screen.parentNode) screen.parentNode.removeChild(screen); }
      enter.addEventListener("click", close);
      screen.addEventListener("click", function (e) { if (e.target === screen) close(); });

      actions.appendChild(edit);
      actions.appendChild(enter);
      card.appendChild(eyebrow);
      card.appendChild(titleNode);
      card.appendChild(body);
      card.appendChild(actions);
      screen.appendChild(card);
      document.documentElement.appendChild(screen);
      requestAnimationFrame(function () { body.scrollTop = 0; });
    } catch (e) {
      try { console.error("ops announcement failed", e); } catch (e2) {}
    }
  }

  function loadJson(urls, i) {
    i = i || 0;
    if (i >= urls.length) return;
    fetch(urls[i] + "?t=" + Date.now(), { cache: "no-store", credentials: "same-origin" })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(show)
      .catch(function () { loadJson(urls, i + 1); });
  }

  ready(function () {
    loadJson(["announcement.json", "/legacy2/announcement.json", "/announcement.json"]);
  });
})();
