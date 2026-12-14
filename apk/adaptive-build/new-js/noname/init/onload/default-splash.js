import "../../../noname.js";
import { createApp } from "vue";
import "./OnloadSplash.vue.js";
import { lib } from "../../library/index.js";
import _sfc_main from "./OnloadSplash.vue2.js";
import { ui } from "../../ui/index.js";
import { game } from "../../game/index.js";
import { openAnnouncementAdmin } from "./announcement-admin.js";
class DefaultSplash {
  id = "style1";
  name = "样式一";
  path = "image/splash/style1/";
  resolve;
  app;
  clicked;
  async init(node, resolve) {
    this.resolve = resolve;
    if (lib.config.touchscreen) {
      node.classList.add("touch");
      lib.setScroll(node);
    }
    if (lib.config.player_border !== "wide") {
      node.classList.add("slim");
    }
    node.dataset.radius_size = lib.config.radius_size;
    node.dataset.splash_style = lib.config.splash_style;
    this.app = createApp(_sfc_main, {
      handle: this.handle.bind(this),
      click: this.click.bind(this)
    });
    this.app.mount(node);
    this.loadAnnouncement(node);
    if (lib.config.mousewheel) {
      node.addEventListener("wheel", ui.click.mousewheel);
    }
  }

  async loadAnnouncement(node) {
    try {
      const res = await fetch(`${lib.assetURL || ""}announcement.json`, { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      const text = String(data && data.text || "").trim();
      if (!text || !node.isConnected) return;
      let announcementTitle = String(data.title || "公告");
      let announcementText = text;

      const screen = document.createElement("div");
      screen.className = "noname-announcement-screen";
      screen.setAttribute("role", "dialog");
      screen.setAttribute("aria-modal", "true");
      screen.setAttribute("aria-label", "30杀公告");

      const card = document.createElement("div");
      card.className = "announce-card";

      const eyebrow = document.createElement("div");
      eyebrow.className = "announce-eyebrow";
      eyebrow.textContent = "NOTICE";

      const title = document.createElement("div");
      title.className = "announce-title";
      title.textContent = announcementTitle;

      const body = document.createElement("div");
      body.className = "announce-body";
      body.textContent = announcementText;

      const actions = document.createElement("div");
      actions.className = "announce-actions";
      const editButton = document.createElement("button");
      editButton.type = "button";
      editButton.className = "announce-edit";
      editButton.textContent = "修改公告";
      editButton.addEventListener("click", () => {
        openAnnouncementAdmin({
          title: announcementTitle,
          text: announcementText,
          onSaved: (saved) => {
            announcementTitle = String(saved && saved.title || announcementTitle || "公告");
            const nextText = String(saved && saved.text || "");
            if (nextText) announcementText = nextText;
            title.textContent = announcementTitle;
            body.textContent = announcementText;
            body.scrollTop = 0;
          },
        });
      });
      actions.appendChild(editButton);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "announce-enter";
      button.textContent = "进入游戏";
      actions.appendChild(button);

      card.appendChild(eyebrow);
      card.appendChild(title);
      card.appendChild(body);
      card.appendChild(actions);
      screen.appendChild(card);
      document.documentElement.appendChild(screen);
      this.announcementNode = screen;
      requestAnimationFrame(() => {
        body.scrollTop = 0;
      });

      const close = () => {
        if (this.announcementNode) {
          this.announcementNode.remove();
          this.announcementNode = null;
        }
      };
      button.addEventListener("click", close);
      screen.addEventListener("click", (e) => {
        if (e.target === screen) close();
      });
    } catch (e) {}
  }

  async dispose(node) {
    if (this.announcementNode) {
      this.announcementNode.remove();
      this.announcementNode = null;
    }
    node.delete(1e3);
    await new Promise((resolve) => this.clicked.listenTransition(resolve, 500));
    return true;
  }
  preview(node) {
    node.className = "button character";
    node.style.width = "200px";
    node.style.height = `${node.offsetWidth * 1080 / 2400}px`;
    node.style.display = "flex";
    node.style.flexDirection = "column";
    node.style.alignItems = "center";
    node.style.backgroundSize = "100% 100%";
    node.setBackgroundImage(`image/splash/${this.id}.jpg`);
  }
  handle(mode) {
    return lib.path.join(this.path, `${mode}.jpg`);
  }
  click(mode, node) {
    node.classList.add("clicked");
    if (game.layout !== "mobile" && lib.layoutfixed.indexOf(mode) !== -1) {
      game.layout = "mobile";
      ui.css.layout.href = `${lib.assetURL}layout/${game.layout}/layout.css`;
    } else if (game.layout === "mobile" && lib.config.layout !== "mobile" && lib.layoutfixed.indexOf(mode) === -1) {
      game.layout = lib.config.layout;
      if (game.layout === "default") {
        ui.css.layout.href = "";
      } else {
        ui.css.layout.href = `${lib.assetURL}layout/${game.layout}/layout.css`;
      }
    }
    this.clicked = node;
    this.resolve(mode);
  }
}
export {
  DefaultSplash
};
