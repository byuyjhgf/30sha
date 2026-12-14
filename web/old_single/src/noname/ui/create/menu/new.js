import { ui, game, get, lib, _status } from "noname";
import { createApp, ref, reactive } from "vue";
import { startMenutabName, startMenuData } from "./startMenu.js";
const html = (strings, ...values) => String.raw({ raw: strings }, ...values);
const defaultTemplate = {
  template: html`
		<div class="new-menu">
			<!-- tab -->
			<div class="new-menu-tab" ref="menuTabs">
				<div v-for="[tabName] in tabDataMap" @click="toggleTabName">{{ tabName }}</div>
			</div>
			<!-- content -->
			<div class="new-menu-content">
				<div>
					<div class="left pane" ref="leftPane">
						<div v-for="data in leftPaneData" :mode="data.attrs.mode" @click="toggleLeftPaneName" class="new-menubutton large">{{ data.name }}</div>
					</div>
					<div class="right pane" ref="rightPane"></div>
					<div class="menubutton round highlight" ref="startButton">启</div>
				</div>
			</div>
		</div>
	`,
  props: {
    connectMenu: Boolean
  },
  data() {
    return {
      tabName: null,
      rightPaneData: {
        element: null,
        app: null
      },
      leftPaneData: [],
      /**
       * @type { Map<string, menuData> }
       */
      tabDataMap: /* @__PURE__ */ new Map([
        [startMenutabName, startMenuData],
        ["\u9009\u9879", startMenuData],
        ["\u6B66\u5C06", startMenuData],
        ["\u5361\u724C", startMenuData],
        ["\u6269\u5C55", startMenuData],
        ["\u5176\u5B83", startMenuData]
      ])
    };
  },
  methods: {
    /**
     * @param { { target: HTMLElement } } param0
     */
    toggleTabName({ target }) {
      var _a, _b;
      if (!target) {
        return console.warn(`target\u4E0D\u5B58\u5728`);
      }
      if (target.classList.contains("active")) {
        return;
      }
      Array.from(((_a = target.parentElement) == null ? void 0 : _a.children) || []).forEach((node) => {
        var _a2;
        (_a2 = node.classList) == null ? void 0 : _a2.remove("active");
      });
      target.classList.add("active");
      this.tabName = target.innerText;
      const data = this.tabDataMap.get(target.innerText);
      const leftPaneData = (_b = data == null ? void 0 : data.initLeftPaneData) == null ? void 0 : _b.call(data, this.connectMenu);
      this.leftPaneData = Array.isArray(leftPaneData) ? leftPaneData : [];
      this.$nextTick(() => {
        const ele = (data == null ? void 0 : data.getDefaultActive(this.connectMenu, Array.from(this.$refs.leftPane.children))) || this.$refs.leftPane.firstElementChild;
        this.toggleLeftPaneName({ target: ele });
      });
    },
    /**
     * @param { { target: HTMLElement } } param0
     */
    toggleLeftPaneName({ target }) {
      var _a, _b, _c;
      if (!target) {
        return console.warn(`target\u4E0D\u5B58\u5728`);
      }
      if (target.classList.contains("active")) {
        return;
      }
      Array.from(((_a = target.parentElement) == null ? void 0 : _a.children) || []).forEach((node) => {
        var _a2;
        (_a2 = node.classList) == null ? void 0 : _a2.remove("active");
      });
      target.classList.add("active");
      const data = this.tabDataMap.get(this.tabName);
      const rightPaneAppData = data.rightPaneApps.get(target);
      if ((_b = this.rightPaneData.element) == null ? void 0 : _b.parentElement) {
        this.rightPaneData.element.remove();
      }
      if (rightPaneAppData) {
        const parentElement = rightPaneAppData.element;
        this.$refs.rightPane.appendChild(parentElement);
        this.rightPaneData.element = parentElement;
        this.rightPaneData.app = rightPaneAppData.app;
      } else {
        const rightPaneTemplate = (data == null ? void 0 : data.rightPaneTemplate) || { template: html`<div>还未编写</div>` };
        (_c = data == null ? void 0 : data.initConfigs) == null ? void 0 : _c.call(data, this.connectMenu, target, this.$refs.startButton);
        const mode = target.getAttribute("mode");
        const configs = data.configDatas.get(mode) || reactive({});
        if (!data.configDatas.get(mode)) {
          data.configDatas.set(mode, configs);
        }
        const app = createApp(rightPaneTemplate, { configs });
        app.mount(this.$refs.rightPane);
        this.rightPaneData.element = this.$refs.rightPane.firstElementChild;
        this.rightPaneData.app = app;
        data.rightPaneApps.set(target, { element: this.$refs.rightPane.firstElementChild, app });
      }
    }
  },
  mounted() {
    this.toggleTabName({ target: this.$refs.menuTabs.firstElementChild });
  }
};
function menu(connectMenu, template = defaultTemplate, props = { connectMenu }) {
  const menuContainer = ui.create.div(".new-menu-container", ui.window);
  const app = createApp(template, props);
  app.mount(menuContainer);
}
export {
  defaultTemplate,
  menu
};
