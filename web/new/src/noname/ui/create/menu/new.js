import { ui, game, get, lib, _status } from "../../../../../noname.js";
import { createApp, ref, reactive } from "../../../../../node_modules/.pnpm/vue@3.5.28/node_modules/vue/dist/vue.esm-browser.js";
import { startMenutabName, startMenuData } from "./startMenu.js";
/**
* 使字符串有html的代码提示
*/
const html = (strings, ...values) => String.raw({ raw: strings }, ...values);

/**
* @type { import("vue").Component }
*/
export const defaultTemplate = {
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
			tabDataMap: new Map([
			[startMenutabName, startMenuData],
			["选项", startMenuData],
			["武将", startMenuData],
			["卡牌", startMenuData],
			["扩展", startMenuData],
			["其它", startMenuData]]
			)
		};
	},
	methods: {
		/**
		* @param { { target: HTMLElement } } param0
		*/
		toggleTabName({ target }) {var _target$parentElement, _data$initLeftPaneDat;
			if (!target) {
				return console.warn(`target不存在`);
			}
			if (target.classList.contains("active")) {
				return;
			}
			Array.from(((_target$parentElement = target.parentElement) === null || _target$parentElement === void 0 ? void 0 : _target$parentElement.children) || []).forEach((node) => {var _node$classList;
				(_node$classList = node.classList) === null || _node$classList === void 0 || _node$classList.remove("active");
			});
			target.classList.add("active");
			this.tabName = target.innerText;
			/**
			* @type { menuData }
			*/
			const data = this.tabDataMap.get(target.innerText);
			const leftPaneData = data === null || data === void 0 || (_data$initLeftPaneDat = data.initLeftPaneData) === null || _data$initLeftPaneDat === void 0 ? void 0 : _data$initLeftPaneDat.call(data, this.connectMenu);
			this.leftPaneData = Array.isArray(leftPaneData) ? leftPaneData : [];
			// 高亮默认元素
			this.$nextTick(() => {
				const ele = (data === null || data === void 0 ? void 0 : data.getDefaultActive(this.connectMenu, Array.from(this.$refs.leftPane.children))) || this.$refs.leftPane.firstElementChild;
				this.toggleLeftPaneName({ target: ele });
			});
		},
		/**
		* @param { { target: HTMLElement } } param0
		*/
		toggleLeftPaneName({ target }) {var _target$parentElement2, _this$rightPaneData$e;
			if (!target) {
				return console.warn(`target不存在`);
			}
			if (target.classList.contains("active")) {
				return;
			}
			Array.from(((_target$parentElement2 = target.parentElement) === null || _target$parentElement2 === void 0 ? void 0 : _target$parentElement2.children) || []).forEach((node) => {var _node$classList2;
				(_node$classList2 = node.classList) === null || _node$classList2 === void 0 || _node$classList2.remove("active");
			});
			target.classList.add("active");
			/**
			* @type { menuData }
			*/
			const data = this.tabDataMap.get(this.tabName);
			const rightPaneAppData = data.rightPaneApps.get(target);
			if ((_this$rightPaneData$e = this.rightPaneData.element) !== null && _this$rightPaneData$e !== void 0 && _this$rightPaneData$e.parentElement) {
				this.rightPaneData.element.remove();
			}
			// 缓存
			if (rightPaneAppData) {
				const parentElement = rightPaneAppData.element;
				this.$refs.rightPane.appendChild(parentElement);
				this.rightPaneData.element = parentElement;
				this.rightPaneData.app = rightPaneAppData.app;
			} else {var _data$initConfigs;
				const rightPaneTemplate = (data === null || data === void 0 ? void 0 : data.rightPaneTemplate) || { template: html`<div>还未编写</div>` };
				data === null || data === void 0 || (_data$initConfigs = data.initConfigs) === null || _data$initConfigs === void 0 || _data$initConfigs.call(data, this.connectMenu, target, this.$refs.startButton);
				/** @type { string } */
				// @ts-expect-error ignore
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

/**
* @param { boolean } connectMenu
*/
export function menu(connectMenu, template = defaultTemplate, props = { connectMenu }) {
	// const menuContainer = ui.create.div(".menu-container.hidden", ui.window);
	const menuContainer = ui.create.div(".new-menu-container", ui.window);
	const app = createApp(template, props);
	app.mount(menuContainer);
}