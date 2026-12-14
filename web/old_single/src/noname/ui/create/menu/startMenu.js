import { ui, game, get, lib, _status } from "noname";
import { createApp, ref, reactive, onMounted, toRaw, isReactive, watch } from "vue";
import { NonameConfig } from "./nonameConfig.js";
const html = (strings, ...values) => String.raw({ raw: strings }, ...values);
const startMenutabName = "\u5F00\u59CB";
const startMenuData = {
  leftPaneData: [],
  rightPaneApps: /* @__PURE__ */ new Map(),
  configDatas: /* @__PURE__ */ new Map(),
  // @ts-expect-error ignore
  initLeftPaneData(connectMenu) {
    const modeorder = lib.config.modeorder || [];
    for (const i in lib.mode) {
      modeorder.add(i);
    }
    const leftPaneNames = modeorder.filter((mode) => {
      if (connectMenu) {
        if (!lib.mode[mode].connect) {
          return;
        }
        if (!lib.config["connect_" + mode + "_banned"]) {
          lib.config["connect_" + mode + "_banned"] = [];
        }
        if (!lib.config["connect_" + mode + "_bannedcards"]) {
          lib.config["connect_" + mode + "_bannedcards"] = [];
        }
      }
      if (lib.config.all.mode.includes(mode)) {
        return true;
      }
    });
    return leftPaneNames.map((mode) => {
      var _a;
      return {
        name: ((_a = lib.mode[mode]) == null ? void 0 : _a.name) || mode,
        attrs: {
          mode
        }
      };
    });
  },
  getDefaultActive(connectMenu, nodes) {
    for (let index = 0; index < nodes.length; index++) {
      const node = nodes[index];
      const mode = node.getAttribute("mode");
      if (connectMenu) {
        if (mode == lib.config.connect_mode) {
          return node;
        }
      } else {
        if (mode == lib.config.mode) {
          return node;
        }
      }
    }
  },
  initConfigs(connectMenu, node, startButton) {
    const mode = node.getAttribute("mode");
    const info = lib.mode[mode];
    const infoconfig = connectMenu ? info.connect : info.config;
    if (infoconfig) {
      const config = lib.config.mode_config[mode] || {};
      if (connectMenu) {
        if (!infoconfig.connect_choose_timeout) {
          infoconfig.connect_choose_timeout = {
            name: "\u51FA\u724C\u65F6\u9650",
            init: "30",
            item: {
              10: "10\u79D2",
              15: "15\u79D2",
              30: "30\u79D2",
              60: "60\u79D2",
              90: "90\u79D2"
            },
            connect: true,
            frequent: true
          };
        }
        if (!infoconfig.connect_observe) {
          infoconfig.connect_observe = {
            name: "\u5141\u8BB8\u65C1\u89C2",
            init: true,
            connect: true
          };
        }
        if (!infoconfig.connect_observe_handcard) {
          infoconfig.connect_observe_handcard = {
            name: "\u5141\u8BB8\u89C2\u770B\u624B\u724C",
            init: false,
            connect: true
          };
        }
        if (!infoconfig.connect_mount_combine) {
          infoconfig.connect_mount_combine = {
            name: "\u5408\u5E76\u5750\u9A91\u680F",
            init: false,
            connect: true
          };
        }
      }
      for (const key in infoconfig) {
        if (key === "update") {
          continue;
        }
        const value = infoconfig[key];
        value._name = key;
        value.mode = mode;
        if (key in config) {
          value.init = config[key];
        } else {
          game.saveConfig(key, value.init, mode);
        }
        if (!value.onclick) {
          value.onclick = function(result) {
            game.saveConfig(value._name, result, mode);
            if (typeof value.onsave == "function") {
              value.onsave.call(this, result);
            }
            if (!_status.connectMode || game.online) {
              if (typeof value.restart == "function") {
                if (value.restart()) {
                  startButton.classList.add("glowing");
                }
              } else if (value.restart) {
                startButton.classList.add("glowing");
              }
            }
          };
        }
      }
    }
    const configData = this.configDatas.get(mode) || reactive({});
    for (const [key, value] of Object.entries(infoconfig)) {
      configData[key] = value;
    }
    if (!isReactive(lib.mode[mode])) {
      lib.mode[mode] = reactive(lib.mode[mode]);
      watch(
        () => lib.mode[mode],
        () => {
          console.log(`lib.mode[${mode}]\u521D\u59CB\u5316\u6216\u66F4\u65B0`);
          for (const [key, value] of Object.entries(infoconfig)) {
            configData[key] = value;
          }
        },
        { deep: true }
      );
    }
    if (!this.configDatas.get(mode)) {
      this.configDatas.set(mode, configData);
    }
  },
  rightPaneTemplate: {
    template: html` <div ref="root">
			<noname-config v-for="config in configsWithOutUpdate" :config="config" />
		</div>`,
    props: {
      configs: Object
    },
    data() {
      return {
        configsWithOutUpdate: {}
      };
    },
    components: {
      "noname-config": NonameConfig
    },
    methods: {},
    beforeMount() {
      const configs = this.configs;
      watch(
        () => configs,
        (newVal) => {
          console.log("config\u521D\u59CB\u5316\u6216\u66F4\u65B0");
          for (const [key, value] of Object.entries(toRaw(newVal))) {
            if (key === "update") {
              continue;
            }
            this.configsWithOutUpdate[key] = value;
          }
        },
        { deep: true, immediate: true }
      );
    }
  }
};
const connectDisplayMap = {
  connect_player_number: null,
  connect_versus_mode: null
};
const updateConnectDisplayMap = function() {
  if (_status.waitingForPlayer) {
    if (connectDisplayMap.connect_player_number) {
      connectDisplayMap.connect_player_number.style.display = "none";
    }
    if (connectDisplayMap.connect_versus_mode) {
      connectDisplayMap.connect_versus_mode.style.display = "none";
    }
  }
};
export {
  startMenuData,
  startMenutabName
};
