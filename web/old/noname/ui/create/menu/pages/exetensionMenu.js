import { menuxpages, createConfig } from "../index.js";
import "../../../../../noname.js";
import { delay } from "../../../../util/index.js";
import "../../../../util/sandbox.js";
import "../../../../library/element/index.js";
import { ui } from "../../../index.js";
import { lib } from "../../../../library/index.js";
import { game } from "../../../../game/index.js";
import { get } from "../../../../get/index.js";
import { security } from "../../../../util/sandbox/security.js";
import { Character } from "../../../../library/element/character.js";
import { _status } from "../../../../status/index.js";
const extensionMenu = function(connectMenu) {
  if (connectMenu) {
    return;
  }
  const cacheMenuxpages = menuxpages;
  var start = cacheMenuxpages.shift();
  var rightPane = start.lastChild;
  var clickMode = function() {
    if (this.mode == "get") {
      this.update();
    }
    var active2 = this.parentNode.querySelector(".active");
    if (active2 === this) {
      return;
    }
    active2.classList.remove("active");
    active2.link.remove();
    active2 = this;
    this.classList.add("active");
    if (this.link) {
      rightPane.appendChild(this.link);
    } else {
      this._initLink();
      rightPane.appendChild(this.link);
    }
    updateNodes();
  };
  ui.click.extensionTab = function(name) {
    ui.click.menuTab("\u6269\u5C55");
    for (var i = 0; i < start.firstChild.childElementCount; i++) {
      if (start.firstChild.childNodes[i].innerHTML == name) {
        clickMode.call(start.firstChild.childNodes[i]);
        break;
      }
    }
  };
  var updateNodes = function() {
    for (var i = 0; i < start.firstChild.childNodes.length; i++) {
      var node = start.firstChild.childNodes[i];
      if (node.mode == "get") {
        continue;
      }
      if (node.mode == "create") {
        continue;
      }
      if (node.mode && node.mode.startsWith("extension_")) {
        if (lib.config[node.mode + "_enable"]) {
          node.classList.remove("off");
          if (node.link) {
            node.link.firstChild.classList.add("on");
          }
        } else {
          node.classList.add("off");
          if (node.link) {
            node.link.firstChild.classList.remove("on");
          }
        }
      } else {
        if (lib.config.plays.includes(node.mode)) {
          node.classList.remove("off");
          if (node.link) {
            node.link.firstChild.classList.add("on");
          }
        } else {
          node.classList.add("off");
          if (node.link) {
            node.link.firstChild.classList.remove("on");
          }
        }
      }
    }
  };
  var togglePack = function(bool) {
    var name = this._link.config._name;
    if (name.startsWith("extension_")) {
      if (bool) {
        game.saveConfig(name, true);
      } else {
        game.saveConfig(name, false);
      }
    } else {
      name = name.slice(0, name.indexOf("_enable_playpackconfig"));
      if (bool) {
        lib.config.plays.add(name);
      } else {
        lib.config.plays.remove(name);
      }
      game.saveConfig("plays", lib.config.plays);
    }
    if (this.onswitch) {
      this.onswitch(bool);
    }
    updateNodes();
  };
  var createModeConfig = function(mode, position) {
    var page = ui.create.div("");
    page.style.paddingBottom = "10px";
    let node = ui.create.div(".menubutton.large", mode.startsWith("extension_") ? lib.translate[mode] || mode.slice(10) : lib.translate[`${mode}_play_config`], position, clickMode);
    if (node.innerHTML.length >= 5) {
      node.classList.add("smallfont");
    }
    node.mode = mode;
    node.link = page;
    for (var i in lib.extensionMenu[mode]) {
      if (i == "game") {
        continue;
      }
      var cfg = get.copy(lib.extensionMenu[mode][i]);
      var j;
      if (mode.startsWith("extension_")) {
        j = mode + "_" + i;
      } else {
        j = mode + "_" + i + "_playpackconfig";
      }
      cfg._name = j;
      if (j in lib.config) {
        cfg.init = lib.config[j];
      } else {
        game.saveConfig(j, cfg.init);
      }
      if (i == "enable") {
        cfg.onclick = togglePack;
      } else if (!lib.extensionMenu[mode][i].onclick) {
        cfg.onclick = function(result) {
          var cfg2 = this._link.config;
          game.saveConfig(cfg2._name, result);
        };
      }
      var cfgnode = createConfig(cfg);
      if (cfg.onswitch) {
        cfgnode.onswitch = cfg.onswitch;
      }
      page.appendChild(cfgnode);
    }
    return node;
  };
  let extensionsInMenu = Object.keys(lib.extensionMenu);
  if (lib.config.extensionSort && Array.isArray(lib.config.extensionSort)) {
    extensionsInMenu.sort((a, b) => {
      return lib.config.extensionSort.indexOf(a) - lib.config.extensionSort.indexOf(b);
    });
  }
  for (let i of extensionsInMenu) {
    if (lib.config.all.stockextension.includes(i) && !lib.config.all.plays.includes(i)) {
      continue;
    }
    if (lib.config.hiddenPlayPack.includes(i)) {
      continue;
    }
    createModeConfig(i, start.firstChild);
  }
  (function() {
    if (!lib.device && !lib.db) {
      return;
    }
    if (lib.config.show_extensionmaker == false) {
      return;
    }
    var page = ui.create.div("#create-extension");
    var node = ui.create.div(".menubutton.large", "\u5236\u4F5C\u6269\u5C55", start.firstChild, clickMode);
    node.mode = "create";
    game.editExtension = function(name) {
      node._initLink();
      game.editExtension(name);
    };
    node._initLink = function() {
      node.link = page;
      var pageboard = ui.create.div(page);
      var inputExtLine = ui.create.div(pageboard);
      inputExtLine.style.transition = "all 0s";
      inputExtLine.style.padding = "10px";
      inputExtLine.style.height = "22px";
      inputExtLine.style.lineHeight = "22px";
      inputExtLine.style.whiteSpace = "nowrap";
      inputExtLine.style.overflow = "visible";
      var inputExtSpan = document.createElement("span");
      inputExtSpan.innerHTML = "\u6269\u5C55\u540D\uFF1A";
      inputExtLine.appendChild(inputExtSpan);
      var inputExtName = document.createElement("input");
      inputExtName.type = "text";
      inputExtName.value = "\u65E0\u540D\u6269\u5C55";
      inputExtName.style.width = "80px";
      inputExtName.style.textAlign = "center";
      inputExtLine.appendChild(inputExtName);
      var buttonConfirmOnclick = function() {
        buttonConfirm.style.display = "none";
        inputExtSpan.style.display = "none";
        inputExtName.style.display = "none";
        authorExtLine.style.display = "none";
        introExtLine.style.display = "none";
        forumExtLine.style.display = "none";
        diskExtLine.style.display = "none";
        versionExtLine.style.display = "none";
        okExtLine.style.display = "none";
        inputExtLine.style.padding = "10px";
        buttonRename.style.display = "";
        buttonSave.style.display = "";
        buttonReset.style.display = "";
        buttonExport.style.display = "";
        inputExtSpan.innerHTML = "\u6269\u5C55\u540D\u79F0\uFF1A";
        inputExtName.style.width = "100px";
        inputExtName.style.textAlign = "";
        dashboard.style.display = "";
      };
      var createExtLine = function(str, str2) {
        var infoExtLine = ui.create.div(pageboard);
        infoExtLine.style.display = "none";
        infoExtLine.style.padding = "0 10px 10px 10px";
        infoExtLine.style.height = "22px";
        infoExtLine.style.lineHeight = "22px";
        infoExtLine.style.whiteSpace = "nowrap";
        infoExtLine.style.overflow = "visible";
        if (typeof str == "boolean") {
          var inputConfirm = document.createElement("button");
          inputConfirm.innerHTML = "\u786E\u5B9A";
          inputConfirm.onclick = buttonConfirmOnclick;
          infoExtLine.appendChild(inputConfirm);
          return infoExtLine;
        }
        var infoExtSpan = document.createElement("span");
        infoExtSpan.innerHTML = str + "\uFF1A";
        infoExtLine.appendChild(infoExtSpan);
        var infoExtName = document.createElement("input");
        infoExtName.type = "text";
        infoExtName.style.width = "100px";
        infoExtName.value = str2 || "";
        infoExtLine.appendChild(infoExtName);
        return infoExtLine;
      };
      var authorExtLine = createExtLine("\u6269\u5C55\u4F5C\u8005", get.connectNickname());
      var introExtLine = createExtLine("\u6269\u5C55\u63CF\u8FF0");
      var versionExtLine = createExtLine("\u6269\u5C55\u7248\u672C", "1.0");
      var diskExtLine = createExtLine("\u7F51\u76D8\u5730\u5740");
      var forumExtLine = createExtLine("\u8BA8\u8BBA\u5730\u5740");
      var okExtLine = createExtLine(true);
      game.editExtension = function(name) {
        page.currentExtension = name || "\u65E0\u540D\u6269\u5C55";
        inputExtName.value = page.currentExtension;
        if (name && lib.extensionPack[name]) {
          authorExtLine.querySelector("input").value = lib.extensionPack[name].author || "";
          introExtLine.querySelector("input").value = lib.extensionPack[name].intro || "";
          diskExtLine.querySelector("input").value = lib.extensionPack[name].diskURL || "";
          forumExtLine.querySelector("input").value = lib.extensionPack[name].forumURL || "";
          versionExtLine.querySelector("input").value = lib.extensionPack[name].version || "";
        } else {
          authorExtLine.querySelector("input").value = get.connectNickname() || "";
          introExtLine.querySelector("input").value = "";
          diskExtLine.querySelector("input").value = "";
          forumExtLine.querySelector("input").value = "";
          versionExtLine.querySelector("input").value = "1.0";
        }
        if (name) {
          inputExtName.disabled = true;
          buttonConfirm.style.display = "none";
          inputExtSpan.style.display = "none";
          inputExtName.style.display = "none";
          buttonRename.style.display = "";
          buttonSave.style.display = "";
          buttonReset.style.display = "";
          buttonExport.style.display = "";
        } else {
          inputExtName.disabled = false;
          buttonConfirm.style.display = "";
          inputExtSpan.innerHTML = "\u6269\u5C55\u540D\uFF1A";
          inputExtName.style.width = "80px";
          inputExtName.style.textAlign = "center";
          inputExtSpan.style.display = "";
          inputExtName.style.display = "";
          buttonRename.style.display = "none";
          buttonSave.style.display = "none";
          buttonReset.style.display = "none";
          buttonExport.style.display = "none";
        }
        dashboard.style.display = "";
        exportExtLine.style.display = "none";
        shareExtLine.style.display = "none";
        authorExtLine.style.display = "none";
        introExtLine.style.display = "none";
        forumExtLine.style.display = "none";
        diskExtLine.style.display = "none";
        versionExtLine.style.display = "none";
        okExtLine.style.display = "none";
        inputExtLine.style.padding = "10px";
        dash1.reset(name);
        dash2.reset(name);
        dash3.reset(name);
        dash4.reset(name);
        dash1.link.classList.remove("active");
        dash2.link.classList.remove("active");
        dash3.link.classList.remove("active");
        dash4.link.classList.remove("active");
        var active2 = node.parentNode.querySelector(".active");
        if (active2 === node) {
          return;
        }
        active2.classList.remove("active");
        active2.link.remove();
        node.classList.add("active");
        rightPane.appendChild(node.link);
      };
      var processExtension = function(exportext) {
        if (page.currentExtension) {
          if (page.currentExtension != inputExtName.value && !exportext) {
            game.removeExtension(page.currentExtension);
          }
        }
        inputExtName.disabled = true;
        const waitingImage = Promise.allSettled([...dash1.imagePromises || [], ...dash2.imagePromises || []]);
        const waitDelay = delay(500);
        Promise.allSettled([waitingImage, waitDelay]).then(() => {
          var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
          var ext = {};
          for (var i in dash4.content) {
            try {
              if (["arenaReady", "content", "prepare", "precontent"].includes(i)) {
                ext[i] = security.exec2(`return (${dash4.content[i]});`).return;
                if (typeof ext[i] != "function") {
                  throw new Error("err");
                } else {
                  ext[i] = ext[i].toString();
                }
              } else {
                ext[i] = security.exec2(dash4.content[i])[i];
                if (ext[i] == null || typeof ext[i] != "object") {
                  throw new Error("err");
                } else {
                  ext[i] = JSON.stringify(ext[i]);
                }
              }
            } catch (e) {
              console.log(e);
              delete ext[i];
            }
          }
          page.currentExtension = inputExtName.value || "\u65E0\u540D\u6269\u5C55";
          var str = '{name:"' + page.currentExtension + '",editable:true,connect:false';
          for (var i in ext) {
            str += "," + i + ":" + ext[i];
          }
          dash2.content.pack.list = [];
          for (var i = 0; i < dash2.pile.childNodes.length; i++) {
            dash2.content.pack.list.push(dash2.pile.childNodes[i].link);
          }
          str += ",package:" + get.stringify({
            //替换die audio，加上扩展名
            //TODO: 创建扩展这部分更是重量级
            character: ((pack) => {
              var _a2;
              const { character } = pack;
              for (const [key, info] of Object.entries(character)) {
                if (Array.isArray(info)) {
                  const tag = (_a2 = info[4]) == null ? void 0 : _a2.find((tag2) => /^die:.+$/.test(tag2));
                  if (tag) {
                    info[4].remove(tag);
                    const audio = `die:${typeof game.readFile == "function" ? "ext:" : "db:extension-"}${page.currentExtension}/audio/die/${tag.slice(tag.lastIndexOf("/") + 1)}`;
                    info[4].push(audio);
                  }
                } else if (Array.isArray(info.dieAudios)) {
                  const { dieAudios } = info;
                  const tag = dieAudios.find((tag2) => /^ext:.+$/.test(tag2));
                  if (tag) {
                    dieAudios.remove(tag);
                    const audio = `${typeof game.readFile == "function" ? "ext:" : "db:extension-"}${page.currentExtension}/audio/die/${tag.slice(tag.lastIndexOf("/") + 1)}`;
                    dieAudios.push(audio);
                  }
                }
              }
              return pack;
            })(dash1.content.pack),
            card: dash2.content.pack,
            skill: dash3.content.pack,
            intro: (_a = introExtLine.querySelector("input").value) != null ? _a : "",
            author: (_b = authorExtLine.querySelector("input").value) != null ? _b : "",
            diskURL: (_c = diskExtLine.querySelector("input").value) != null ? _c : "",
            forumURL: (_d = forumExtLine.querySelector("input").value) != null ? _d : "",
            version: (_e = versionExtLine.querySelector("input").value) != null ? _e : ""
          });
          var files = { character: [], card: [], skill: [], audio: [] };
          for (const i2 in dash1.content.image) {
            files.character.push(i2);
          }
          for (const i2 in dash1.content.audio) {
            files.audio.push("audio/die/" + i2);
          }
          for (const i2 in dash2.content.image) {
            files.card.push(i2);
          }
          for (const i2 in dash3.content.audio) {
            files.skill.push(i2);
          }
          str += ",files:" + JSON.stringify(files) + "}";
          const extension = {
            "extension.js": `import { lib, game, ui, get, ai, _status } from "noname";
export const type = "extension";
export default function(){
	return ${str} 
};`,
            "info.json": JSON.stringify({
              name: page.currentExtension,
              intro: (_f = introExtLine.querySelector("input").value) != null ? _f : "",
              author: (_g = authorExtLine.querySelector("input").value) != null ? _g : "",
              diskURL: (_h = diskExtLine.querySelector("input").value) != null ? _h : "",
              forumURL: (_i = forumExtLine.querySelector("input").value) != null ? _i : "",
              version: (_j = versionExtLine.querySelector("input").value) != null ? _j : ""
            }),
            "README.md": ""
          };
          for (const id in dash1.content.image) {
            extension[id] = dash1.content.image[id];
          }
          for (const id in dash1.content.audio) {
            extension["audio/die/" + id] = dash1.content.audio[id];
          }
          for (const id in dash2.content.image) {
            extension[id] = dash2.content.image[id];
          }
          if (exportext) {
            game.importExtension(
              extension,
              null,
              page.currentExtension
              /* {
              	intro: introExtLine.querySelector("input").value || "",
              	author: authorExtLine.querySelector("input").value || "",
              	netdisk: diskExtLine.querySelector("input").value || "",
              	forum: forumExtLine.querySelector("input").value || "",
              	version: versionExtLine.querySelector("input").value || "",
              } */
            );
          } else {
            game.importExtension(extension, function() {
              exportExtLine.style.display = "";
            });
          }
        });
      };
      var buttonConfirm = document.createElement("button");
      buttonConfirm.innerHTML = "\u786E\u5B9A";
      buttonConfirm.style.marginLeft = "5px";
      buttonConfirm.onclick = buttonConfirmOnclick;
      inputExtLine.appendChild(buttonConfirm);
      var buttonRename = document.createElement("button");
      buttonRename.innerHTML = "\u9009\u9879";
      buttonRename.style.marginLeft = "2px";
      buttonRename.style.marginRight = "2px";
      buttonRename.style.display = "none";
      buttonRename.onclick = function() {
        inputExtSpan.style.display = "";
        inputExtName.style.display = "";
        authorExtLine.style.display = "";
        introExtLine.style.display = "";
        forumExtLine.style.display = "";
        diskExtLine.style.display = "";
        versionExtLine.style.display = "";
        okExtLine.style.display = "block";
        inputExtLine.style.padding = "20px 10px 10px 10px";
        inputExtName.disabled = false;
        buttonRename.style.display = "none";
        buttonSave.style.display = "none";
        buttonReset.style.display = "none";
        buttonExport.style.display = "none";
        inputExtSpan.innerHTML = "\u6269\u5C55\u540D\u79F0\uFF1A";
        inputExtName.style.width = "100px";
        inputExtName.style.textAlign = "";
        dashboard.style.display = "none";
      };
      inputExtLine.appendChild(buttonRename);
      var buttonReset = document.createElement("button");
      buttonReset.innerHTML = "\u91CD\u7F6E";
      buttonReset.style.marginLeft = "2px";
      buttonReset.style.marginRight = "2px";
      buttonReset.style.display = "none";
      buttonReset.onclick = function() {
        if (confirm("\u5F53\u524D\u6269\u5C55\u5C06\u88AB\u6E05\u9664\uFF0C\u662F\u5426\u786E\u5B9A\uFF1F")) {
          game.editExtension();
        }
      };
      inputExtLine.appendChild(buttonReset);
      var buttonSave = document.createElement("button");
      buttonSave.innerHTML = "\u4FDD\u5B58";
      buttonSave.style.marginLeft = "2px";
      buttonSave.style.marginRight = "2px";
      buttonSave.style.display = "none";
      buttonSave.onclick = function() {
        dash1.link.classList.remove("active");
        dash2.link.classList.remove("active");
        dash3.link.classList.remove("active");
        dash4.link.classList.remove("active");
        processExtension();
      };
      inputExtLine.appendChild(buttonSave);
      var buttonExport = document.createElement("button");
      buttonExport.innerHTML = "\u5BFC\u51FA";
      buttonExport.style.marginLeft = "2px";
      buttonExport.style.marginRight = "2px";
      buttonExport.style.display = "none";
      buttonExport.onclick = function() {
        function oldExport() {
          processExtension(true);
          if (lib.config.show_extensionshare) {
            shareExtLine.style.display = "";
          }
        }
        if (typeof game.readFile == "function" && window.noname_shijianInterfaces && typeof window.noname_shijianInterfaces.shareExtensionWithPassWordAsync == "function" && confirm("\u662F\u5426\u4F7F\u7528\u8BD7\u7B3A\u7248\u81EA\u5E26\u7684\u5BFC\u51FA\u529F\u80FD\u6765\u5BFC\u51FA\u6269\u5C55\uFF1F")) {
          const extName = inputExtName.value;
          if (!extName) {
            alert("\u672A\u68C0\u6D4B\u5230\u6269\u5C55\u540D\uFF0C\u5C06\u4F7F\u7528\u65E0\u540D\u6740\u81EA\u5E26\u7684\u5BFC\u51FA\u529F\u80FD");
            oldExport();
            return;
          }
          game.readFile(
            `extension/${extName}/extension.js`,
            () => {
              const pwd = prompt("\u8BF7\u8F93\u5165\u538B\u7F29\u5305\u5BC6\u7801\uFF0C\u4E0D\u8BBE\u5BC6\u7801\u76F4\u63A5\u70B9\u786E\u5B9A");
              let result;
              if (pwd === "" || pwd === null) {
                window.noname_shijianInterfaces.shareExtensionAsync(extName);
              } else {
                window.noname_shijianInterfaces.shareExtensionWithPassWordAsync(extName, pwd);
              }
            },
            () => {
              alert("\u672A\u68C0\u6D4B\u5230\u6269\u5C55\u6587\u4EF6\uFF0C\u5C06\u4F7F\u7528\u65E0\u540D\u6740\u81EA\u5E26\u7684\u5BFC\u51FA\u529F\u80FD");
              oldExport();
            }
          );
        } else {
          oldExport();
        }
      };
      inputExtLine.appendChild(buttonExport);
      var exportExtLine = ui.create.div(pageboard);
      exportExtLine.style.display = "none";
      exportExtLine.style.width = "calc(100% - 40px)";
      exportExtLine.style.textAlign = "left";
      exportExtLine.style.marginBottom = "5px";
      if (lib.device == "ios") {
        exportExtLine.innerHTML = '\u5DF2\u4FDD\u5B58\u3002\u9000\u51FA\u6E38\u620F\u5E76\u91CD\u65B0\u6253\u5F00\u540E\u751F\u6548<span class="closenode">\xD7</span>';
        exportExtLine.querySelectorAll("span")[0].onclick = function() {
          exportExtLine.style.display = "none";
        };
      } else {
        exportExtLine.innerHTML = '\u91CD\u542F\u540E\u751F\u6548\u3002<span class="hrefnode">\u7ACB\u5373\u91CD\u542F</span><span class="closenode">\xD7</span>';
        exportExtLine.querySelectorAll("span")[0].onclick = game.reload;
        exportExtLine.querySelectorAll("span")[1].onclick = function() {
          exportExtLine.style.display = "none";
        };
      }
      var shareExtLine = ui.create.div(pageboard);
      shareExtLine.style.display = "none";
      shareExtLine.style.width = "calc(100% - 40px)";
      shareExtLine.style.textAlign = "left";
      shareExtLine.style.marginBottom = "5px";
      shareExtLine.innerHTML = '\u5DF2\u5BFC\u51FA\u6269\u5C55\u3002<span class="hrefnode">\u5206\u4EAB\u6269\u5C55</span><span class="closenode">\xD7</span>';
      shareExtLine.querySelectorAll("span")[0].onclick = function() {
        game.open("https://tieba.baidu.com/f?ie=utf-8&kw=%E6%97%A0%E5%90%8D%E6%9D%80");
      };
      shareExtLine.querySelectorAll("span")[1].onclick = function() {
        shareExtLine.style.display = "none";
      };
      var dashboard = ui.create.div(pageboard);
      var clickDash = function() {
        ui.create.templayer();
        pageboard.hide();
        this.link.show();
        if (this.link.init) {
          this.link.init();
        }
      };
      var createDash = function(str1, str2, node2) {
        var dash = ui.create.div(".menubutton.large.dashboard");
        dashboard.appendChild(dash);
        page.appendChild(node2);
        dash.link = node2;
        node2.link = dash;
        dash.listen(clickDash);
        lib.setScroll(node2);
        ui.create.div("", str1, dash);
        ui.create.div("", str2, dash);
      };
      var dash1 = (function() {
        var _a, _b;
        var page2 = ui.create.div(".hidden.menu-buttons");
        var currentButton = null;
        page2.init = function() {
          if (!page2.querySelector(".button.character")) {
            toggle.classList.add("on");
            newCharacter.style.display = "";
          }
        };
        var updateButton = function() {
          var name = page2.querySelector("input.new_name").value;
          if (!name) {
            editnode.classList.add("disabled");
            return;
          }
          name = name.split("|");
          name = name[0];
          if (currentButton) {
            if (currentButton.link != name) {
              if (lib.character[name] || page2.content.pack.character[name]) {
                editnode.classList.add("disabled");
                return;
              }
            }
          } else {
            if (lib.character[name] || page2.content.pack.character[name]) {
              editnode.classList.add("disabled");
              return;
            }
          }
          if (!fakeme.image) {
            if (!page2.content.image[name + ".jpg"]) {
              editnode.classList.add("disabled");
              return;
            }
          }
          editnode.classList.remove("disabled");
        };
        var clickButton = async function() {
          var _a2;
          if (currentButton == this) {
            resetEditor();
            return;
          }
          resetEditor();
          currentButton = this;
          toggle.classList.add("on");
          newCharacter.style.display = "";
          fakeme.classList.add("inited");
          fakeme.style.backgroundImage = this.style.backgroundImage;
          if (page2.content.pack.translate[this.link] != this.link) {
            newCharacter.querySelector(".new_name").value = this.link + "|" + page2.content.pack.translate[this.link];
          } else {
            newCharacter.querySelector(".new_name").value = this.link;
          }
          var info = page2.content.pack.character[this.link];
          newCharacter.querySelector(".new_hp").value = get.character(this.link, 2);
          sexes.value = get.character(this.link, 0);
          groups.value = get.character(this.link, 1);
          if (Array.isArray(info[4])) {
            for (var i2 = 0; i2 < options.childNodes.length - 1; i2++) {
              const option = options.childNodes[i2].lastChild;
              if (info[4].includes(option == null ? void 0 : option.name)) {
                option.checked = true;
              } else if (option) {
                option.checked = false;
              }
            }
            for (var i2 = 0; i2 < info[4].length; i2++) {
              if (info[4][i2].startsWith("des:")) {
                newCharacter.querySelector(".new_des").value = info[4][i2].slice(4);
              }
              if (info[4][i2].startsWith("die:")) {
                var dieaudionode = newCharacter.querySelector(".die_audio");
                dieaudionode.file = {
                  name: info[4][i2].slice(info[4][i2].lastIndexOf("/") + 1)
                };
                await new Promise((resolve) => {
                  if (typeof game.readFile == "function") {
                    game.readFile(
                      info[4][i2].slice(4).replace("ext:", "extension/"),
                      (arraybuffer) => {
                        dieaudionode.arrayBuffer = arraybuffer;
                        resolve();
                      },
                      () => {
                        console.warn(`\u672A\u627E\u5230${info[4][i2].slice(4).replace("ext:", "extension/")}\u9635\u4EA1\u914D\u97F3`);
                        resolve();
                      }
                    );
                  } else {
                    game.getDB("image", info[4][i2].slice(7)).then(
                      (octetStream) => {
                        dieaudionode.arrayBuffer = octetStream;
                        resolve();
                      },
                      () => {
                        console.warn(`\u672A\u627E\u5230${info[4][i2].slice(4)}\u9635\u4EA1\u914D\u97F3`);
                        resolve();
                      }
                    );
                  }
                });
              }
            }
          } else {
            const optionMap = /* @__PURE__ */ new Map([
              ["zhu", "isZhugong"],
              ["boss", "isBoss"],
              ["forbidai", "isAiForbidden"],
              ["hiddenSkill", "hasHiddenSkill"]
            ]);
            for (var i2 = 0; i2 < options.childNodes.length - 1; i2++) {
              const option = options.childNodes[i2].lastChild;
              if (optionMap.has(option == null ? void 0 : option.name) && info[optionMap.get(option.name)]) {
                option.checked = true;
              } else if (option) {
                option.checked = false;
              }
            }
            const description = (_a2 = info.trashBin) == null ? void 0 : _a2.find((item) => item.startsWith("des:"));
            if (description) {
              newCharacter.querySelector(".new_des").value = description.slice(4);
            }
            const dieAudios = info.dieAudios || [];
            for (var i2 = 0; i2 < dieAudios.length; i2++) {
              var dieaudionode = newCharacter.querySelector(".die_audio");
              dieaudionode.file = {
                name: dieAudios[i2].slice(dieAudios[i2].lastIndexOf("/") + 1)
              };
              await new Promise((resolve) => {
                if (typeof game.readFile == "function") {
                  game.readFile(
                    dieAudios[i2].replace("ext:", "extension/"),
                    (arraybuffer) => {
                      dieaudionode.arrayBuffer = arraybuffer;
                      resolve();
                    },
                    () => {
                      console.warn(`\u672A\u627E\u5230${dieAudios[i2].replace("ext:", "extension/")}\u9635\u4EA1\u914D\u97F3`);
                      resolve();
                    }
                  );
                } else {
                  game.getDB("image", dieAudios[i2].slice(3)).then(
                    (octetStream) => {
                      dieaudionode.arrayBuffer = octetStream;
                      resolve();
                    },
                    () => {
                      console.warn(`\u672A\u627E\u5230${dieAudios[i2]}\u9635\u4EA1\u914D\u97F3`);
                      resolve();
                    }
                  );
                }
              });
            }
          }
          var skills2 = get.character(this.link, 3);
          for (var i2 = 0; i2 < skills2.length; i2++) {
            var node2 = document.createElement("button");
            node2.skill = skills2[i2];
            node2.onclick = deletenode;
            node2.innerHTML = lib.translate[skills2[i2]];
            skillList.firstChild.appendChild(node2);
          }
          toggle.innerHTML = "\u7F16\u8F91\u6B66\u5C06 <div>&gt;</div>";
          editnode.innerHTML = "\u7F16\u8F91\u6B66\u5C06";
          editnode.classList.remove("disabled");
          delnode.innerHTML = "\u5220\u9664";
          delnode.button = this;
        };
        var createButton = function(name, image) {
          var button = ui.create.div(".button.character");
          button.link = name;
          button.image = image;
          button.setBackground(name, "character");
          button.style.backgroundSize = "cover";
          button.listen(clickButton);
          button.classList.add("noclick");
          button.nodename = ui.create.div(button, ".name", get.verticalStr(page2.content.pack.translate[name]));
          button.nodename.style.top = "8px";
          page2.insertBefore(button, page2.childNodes[1]);
        };
        page2.reset = function(name) {
          resetEditor();
          if (page2.imagePromises == null) {
            page2.imagePromises = [];
          } else {
            page2.imagePromises.length = 0;
          }
          var buttons = page2.querySelectorAll(".button.character");
          var list3 = [];
          for (var i2 = 0; i2 < buttons.length; i2++) {
            list3.push(buttons[i2]);
          }
          for (var i2 = 0; i2 < list3.length; i2++) {
            list3[i2].remove();
          }
          if (lib.extensionPack[name]) {
            page2.content.pack = lib.extensionPack[name].character || {
              character: {},
              translate: {}
            };
            page2.content.image = {};
            for (const id in page2.content.pack.character) {
              const file = id + ".jpg";
              const url = lib.assetURL + "extension/" + name + "/" + file;
              createButton(id, url);
              page2.imagePromises.push(
                game.promises.readFile(url).then((result) => {
                  page2.content.image[file] = result;
                }).catch((e) => console.error(e))
              );
            }
          } else {
            page2.content = {
              pack: {
                character: {},
                translate: {}
              },
              image: {},
              audio: {}
            };
            toggle.classList.add("on");
            newCharacter.style.display = "";
          }
        };
        ui.create.div(".config.more", '<div style="transform:none;margin-right:3px">\u2190</div>\u8FD4\u56DE', page2, function() {
          ui.create.templayer();
          page2.hide();
          pageboard.show();
        });
        page2.content = {
          pack: {
            character: {},
            translate: {}
          },
          image: {},
          audio: {}
        };
        var newCharacter;
        var toggle = ui.create.div(".config.more.on", "\u521B\u5EFA\u6B66\u5C06 <div>&gt;</div>", page2, function() {
          this.classList.toggle("on");
          if (this.classList.contains("on")) {
            newCharacter.style.display = "";
          } else {
            newCharacter.style.display = "none";
          }
        });
        var resetEditor = function() {
          currentButton = null;
          toggle.classList.remove("on");
          newCharacter.style.display = "none";
          fakeme.classList.remove("inited");
          delete fakeme.image;
          delete fakeme.image64;
          fakeme.style.backgroundImage = "";
          var inputs = newCharacter.querySelectorAll("input");
          for (var i2 = 0; i2 < inputs.length; i2++) {
            inputs[i2].value = "";
          }
          inputs = newCharacter.querySelectorAll("textarea");
          for (var i2 = 0; i2 < inputs.length; i2++) {
            inputs[i2].value = "";
          }
          skillList.firstChild.innerHTML = "";
          toggle.innerHTML = "\u521B\u5EFA\u6B66\u5C06 <div>&gt;</div>";
          editnode.innerHTML = "\u521B\u5EFA\u6B66\u5C06";
          editnode.classList.add("disabled");
          delnode.innerHTML = "\u53D6\u6D88";
          delete delnode.button;
        };
        newCharacter = ui.create.div(".new_character", page2);
        var fakeme = ui.create.div(".avatar", newCharacter);
        var input = document.createElement("input");
        input.type = "file";
        input.accept = "image/*";
        input.className = "fileinput";
        input.onchange = function() {
          var fileToLoad = input.files[0];
          if (fileToLoad) {
            var fileReader = new FileReader();
            fileReader.onload = function(fileLoadedEvent) {
              var data = fileLoadedEvent.target.result;
              fakeme.style.backgroundImage = "url(" + data + ")";
              fakeme.image64 = data;
              fakeme.classList.add("inited");
              var fileReader2 = new FileReader();
              fileReader2.onload = function(fileLoadedEvent2) {
                fakeme.image = fileLoadedEvent2.target.result;
                updateButton();
              };
              fileReader2.readAsArrayBuffer(fileToLoad, "UTF-8");
            };
            fileReader.readAsDataURL(fileToLoad, "UTF-8");
          }
        };
        fakeme.appendChild(input);
        ui.create.div(".select_avatar", "\u9009\u62E9\u5934\u50CF", fakeme);
        ui.create.div(".indent", '\u59D3\u540D\uFF1A<input class="new_name" type="text">', newCharacter).style.paddingTop = "8px";
        ui.create.div(".indent", '\u4ECB\u7ECD\uFF1A<input class="new_des" type="text">', newCharacter).style.paddingTop = "8px";
        ui.create.div(".indent", '\u4F53\u529B\uFF1A<input class="new_hp" type="text" placeholder="\u4F53/\u9650/\u7532">', newCharacter).style.paddingTop = "8px";
        newCharacter.querySelector("input.new_name").onblur = updateButton;
        var sexes = ui.create.selectlist(
          [
            ["male", "\u7537"],
            ["female", "\u5973"],
            ["double", "\u53CC\u6027"],
            ["none", "\u65E0"]
          ],
          null,
          ui.create.div(".indent", "\u6027\u522B\uFF1A", newCharacter)
        );
        var grouplist = lib.group.map((group, i2) => [lib.group[i2], get.translation(lib.group[i2])]);
        var groups = ui.create.selectlist(grouplist, null, ui.create.div(".indent", "\u52BF\u529B\uFF1A", newCharacter));
        var dieaudio = ui.create.div(".die_audio", newCharacter, { textAlign: "left" });
        var dieaudiolabel = ui.create.node("label", "\u9635\u4EA1\u914D\u97F3:", dieaudio);
        var dieaudioUpload = dieaudio.appendChild(document.createElement("input"));
        dieaudioUpload.type = "file";
        dieaudioUpload.accept = "audio/*";
        dieaudioUpload.style.width = "calc(100% - 100px)";
        dieaudioUpload.onchange = function() {
          var fileToLoad = dieaudioUpload.files[0];
          if (fileToLoad) {
            console.log(fileToLoad);
            var fileReader = new FileReader();
            fileReader.onload = function(fileLoadedEvent) {
              var data = fileLoadedEvent.target.result;
              var blob = new Blob([data]);
              dieaudio.file = fileToLoad;
              dieaudio.arrayBuffer = data;
              dieaudio.blob = blob;
              var new_name = newCharacter.querySelector("input.new_name");
              dieaudioUpload.style.display = "none";
              dieaudiopreview.style.display = dieaudiocancel.style.display = "";
              dieaudiotag.src = window.URL.createObjectURL(blob);
            };
            fileReader.readAsArrayBuffer(fileToLoad);
          }
        };
        var dieaudiotag = ui.create.node("audio", dieaudio);
        var dieaudiopreview = ui.create.node("button", dieaudio, () => {
          if (dieaudiotag.error) {
            alert("\u60A8\u4F7F\u7528\u7684\u5BA2\u6237\u7AEF\u4E0D\u652F\u6301\u9884\u89C8\u6B64\u97F3\u9891\uFF01");
          } else {
            dieaudiotag.play();
          }
        });
        dieaudiopreview.innerHTML = "\u64AD\u653E";
        dieaudiopreview.style.display = "none";
        var dieaudiocancel = ui.create.node("button", dieaudio, () => {
          dieaudiopreview.style.display = "none";
          dieaudiocancel.style.display = "none";
          if (dieaudio.blob) {
            window.URL.revokeObjectURL(dieaudio.blob);
            dieaudiotag.src = null;
            delete dieaudio.file;
            delete dieaudio.arrayBuffer;
            delete dieaudio.blob;
          }
          dieaudioUpload.value = "";
          dieaudioUpload.style.display = "";
        });
        dieaudiocancel.innerHTML = "\u53D6\u6D88";
        dieaudiocancel.style.display = "none";
        var options = ui.create.div(".add_skill.options", '<span>\u4E3B\u516C<input type="checkbox" name="zhu"></span><span>BOSS<input type="checkbox" name="boss"></span><span>\u4EC5\u70B9\u5C06\u53EF\u7528<input type="checkbox" name="forbidai"></span><br><span>\u9690\u533F\u6280<input type="checkbox" name="hiddenSkill"></span><br>', newCharacter);
        var addSkill = ui.create.div(".add_skill", "\u6DFB\u52A0\u6280\u80FD<br>", newCharacter);
        var list = [];
        for (var i in lib.character) {
          if (lib.character[i][3].length) {
            list.push([i, lib.translate[i]]);
          }
        }
        if (!list.length) {
          if (!lib.character["noname_sunce"]) {
            lib.character["noname_sunce"] = new Character({
              sex: "male",
              group: "wu",
              hp: 4,
              skills: ["jiang"],
              isUnseen: true
            });
          }
          if (!lib.translate["noname_sunce"]) {
            lib.translate["noname_sunce"] = "\u5B59\u7B56";
          }
          list.push(["noname_sunce", lib.translate["noname_sunce"]]);
        }
        list.sort(function(a, b) {
          a = a[0];
          b = b[0];
          var aa = a, bb = b;
          if (aa.includes("_")) {
            aa = aa.slice(aa.lastIndexOf("_") + 1);
          }
          if (bb.includes("_")) {
            bb = bb.slice(bb.lastIndexOf("_") + 1);
          }
          if (aa != bb) {
            return aa > bb ? 1 : -1;
          }
          return a > b ? 1 : -1;
        });
        var list2 = [];
        var skills = lib.character[list[0][0]].skills.slice();
        for (const skill of skills) {
          if ((_a = lib.skill[skill]) == null ? void 0 : _a.derivation) {
            const derivation = (_b = lib.skill[skill]) == null ? void 0 : _b.derivation;
            skills[Array.isArray(derivation) ? "addArray" : "add"](derivation);
          }
        }
        for (var i = 0; i < skills.length; i++) {
          if (lib.skill[skills[i]] && !lib.skill[skills[i]].sub && lib.translate[skills[i]]) {
            list2.push([skills[i], lib.translate[skills[i]]]);
          }
        }
        list.unshift(["current_extension", "\u6B64\u6269\u5C55"]);
        var selectname = ui.create.selectlist(list, list[1], addSkill);
        page2.selectname = selectname;
        selectname.onchange = function() {
          var _a2, _b2;
          skillopt.innerHTML = "";
          if (this.value == "current_extension") {
            for (var i2 in dash3.content.pack.skill) {
              var option = document.createElement("option");
              option.value = i2;
              option.innerHTML = dash3.content.pack.translate[i2];
              skillopt.appendChild(option);
            }
          } else {
            var skills2 = lib.character[this.value].skills.slice();
            for (const skill of skills2) {
              if ((_a2 = lib.skill[skill]) == null ? void 0 : _a2.derivation) {
                const derivation = (_b2 = lib.skill[skill]) == null ? void 0 : _b2.derivation;
                skills2[Array.isArray(derivation) ? "addArray" : "add"](derivation);
              }
            }
            for (var i2 = 0; i2 < skills2.length; i2++) {
              if (lib.skill[skills2[i2]] && !lib.skill[skills2[i2]].sub && lib.translate[skills2[i2]]) {
                var option = document.createElement("option");
                option.value = skills2[i2];
                option.innerHTML = lib.translate[skills2[i2]];
                skillopt.appendChild(option);
              }
            }
          }
        };
        selectname.style.maxWidth = "85px";
        var skillopt = ui.create.selectlist(list2, list2[0], addSkill);
        skillopt.style.maxWidth = "60px";
        page2.skillopt = skillopt;
        var addSkillButton = document.createElement("button");
        addSkillButton.innerHTML = "\u6DFB\u52A0";
        addSkill.appendChild(addSkillButton);
        page2.addSkillButton = addSkillButton;
        var deletenode = function() {
          this.remove();
        };
        addSkillButton.onclick = function() {
          for (var i2 = 0; i2 < skillList.firstChild.childNodes.length; i2++) {
            if (skillList.firstChild.childNodes[i2].skill == skillopt.value) {
              return alert(selectname.value == "current_extension" ? "\u6B64\u6269\u5C55\u8FD8\u672A\u6DFB\u52A0\u6280\u80FD" : "\u6B64\u6B66\u5C06\u6CA1\u6709\u6280\u80FD\u53EF\u6DFB\u52A0");
            }
          }
          if (!skillopt.value || skillopt.childElementCount == 0) {
            return;
          }
          var node2 = document.createElement("button");
          node2.skill = skillopt.value;
          node2.onclick = deletenode;
          for (var i2 = 0; i2 < skillopt.childElementCount; i2++) {
            if (skillopt.childNodes[i2].value == skillopt.value) {
              node2.innerHTML = skillopt.childNodes[i2].innerHTML;
              break;
            }
          }
          skillList.firstChild.appendChild(node2);
        };
        var createSkillButton = document.createElement("button");
        createSkillButton.innerHTML = "\u521B\u5EFA";
        createSkillButton.style.marginLeft = "3px";
        addSkill.appendChild(createSkillButton);
        createSkillButton.onclick = function() {
          ui.create.templayer();
          page2.hide();
          dash3.show();
          dash3.fromchar = "add";
          dash3.toggle.classList.add("on");
          dash3.newSkill.style.display = "";
        };
        page2.updateSkill = function() {
          for (var i2 = 0; i2 < skillList.firstChild.childNodes.length; i2++) {
            var node2 = skillList.firstChild.childNodes[i2];
            var skill = skillList.firstChild.childNodes[i2].skill;
            if (dash3.content.pack.skill[skill]) {
              node2.innerHTML = dash3.content.pack.translate[skill];
            } else if (lib.skill[skill]) {
              node2.innerHTML = lib.translate[skill];
            } else {
              node2.remove();
              i2--;
            }
          }
        };
        var skillList = ui.create.div(".skill_list", newCharacter);
        ui.create.div(skillList);
        var editnode = ui.create.div(".menubutton.large.disabled", "\u521B\u5EFA\u6B66\u5C06", ui.create.div(skillList), function() {
          var _a2;
          let name = page2.querySelector("input.new_name").value;
          if (!name) {
            alert("\u8BF7\u586B\u5199\u6B66\u5C06\u540D\n\u63D0\u793A\uFF1A\u6B66\u5C06\u540D\u683C\u5F0F\u4E3Aid+|+\u4E2D\u6587\u540D\uFF0C\u5176\u4E2Did\u5FC5\u987B\u60DF\u4E00");
            return;
          }
          name = name.split("|");
          let translate = name[1] || name[0];
          name = name[0];
          if (currentButton) {
            if (currentButton.link != name) {
              if (lib.character[name] || page2.content.pack.character[name]) {
                alert("\u6B66\u5C06\u540D\u4E0E\u73B0\u6709\u6B66\u5C06\u91CD\u590D\uFF0C\u8BF7\u66F4\u6539\n\u63D0\u793A\uFF1A\u6B66\u5C06\u540D\u683C\u5F0F\u4E3Aid+|+\u4E2D\u6587\u540D\uFF0C\u5176\u4E2Did\u5FC5\u987B\u60DF\u4E00");
                return;
              }
              page2.content.image[name + ".jpg"] = page2.content.image[currentButton.link + ".jpg"];
              delete page2.content.image[currentButton.link + ".jpg"];
              delete page2.content.pack.character[currentButton.link];
              delete page2.content.pack.translate[currentButton.link];
              currentButton.link = name;
            }
          } else {
            if (lib.character[name] || page2.content.pack.character[name]) {
              alert("\u6B66\u5C06\u540D\u4E0E\u73B0\u6709\u6B66\u5C06\u91CD\u590D\uFF0C\u8BF7\u66F4\u6539\n\u63D0\u793A\uFF1A\u6B66\u5C06\u540D\u683C\u5F0F\u4E3Aid+|+\u4E2D\u6587\u540D\uFF0C\u5176\u4E2Did\u5FC5\u987B\u60DF\u4E00");
              return;
            }
          }
          if (fakeme.image) {
            page2.content.image[name + ".jpg"] = fakeme.image;
          } else {
            if (!page2.content.image[name + ".jpg"]) {
              alert("\u8BF7\u9009\u62E9\u6B66\u5C06\u5934\u50CF");
              return;
            }
          }
          let hp = page2.querySelector("input.new_hp").value;
          if (["Infinity", "\u221E", "\u65E0\u9650"].includes(hp)) {
            hp = Infinity;
          } else if (hp.indexOf("/") == -1) {
            hp = parseInt(hp) || 1;
          }
          const skills2 = Array.from(skillList.firstChild.childNodes).map((item) => item.skill);
          const oldCharacter = page2.content.pack.character[name] || {};
          const bool = !Array.isArray(oldCharacter);
          const newCharacter2 = {
            sex: sexes.value,
            group: groups.value,
            hp: get.infoHp(hp),
            maxHp: get.infoMaxHp(hp),
            hujia: get.infoHujia(hp),
            skills: skills2
          };
          const tags = Array.from(options.childNodes).slice(0, -1).reduce((list3, node2) => {
            const child = node2.lastChild;
            if (child == null ? void 0 : child.checked) {
              list3.push(child.name);
            }
            return list3;
          }, []);
          const des = page2.querySelector("input.new_des").value;
          if (des) {
            tags.add(`des:${des}`);
            if (bool) {
              (_a2 = oldCharacter.trashBin) != null ? _a2 : oldCharacter.trashBin = [];
              oldCharacter.trashBin = oldCharacter.trashBin.filter((tag) => !tag.startsWith("des:"));
              oldCharacter.trashBin.add(`des:${des}`);
            }
          } else if (bool && Array.isArray(oldCharacter.trashBin)) {
            oldCharacter.trashBin = oldCharacter.trashBin.filter((tag) => !tag.startsWith("des:"));
            if (!oldCharacter.trashBin.length) {
              delete oldCharacter.trashBin;
            }
          }
          if (tags.includes("zhu")) {
            newCharacter2.isZhugong = true;
          } else if (bool && "isZhugong" in oldCharacter) {
            delete oldCharacter.isZhugong;
          }
          if (tags.includes("boss")) {
            tags.add("bossallowed");
            newCharacter2.isBoss = true;
            newCharacter2.isBossAllowed = true;
          } else if (bool) {
            if ("isBoss" in oldCharacter) {
              delete oldCharacter.isBoss;
            }
            if ("isBossAllowed" in oldCharacter) {
              delete oldCharacter.isBossAllowed;
            }
          }
          if (tags.includes("forbidai")) {
            newCharacter2.isAiForbidden = true;
          } else if (bool && "isAiForbidden" in oldCharacter) {
            delete oldCharacter.isAiForbidden;
          }
          if (tags.includes("hiddenSkill")) {
            newCharacter2.hasHiddenSkill = true;
          } else if (bool && "hasHiddenSkill" in oldCharacter) {
            delete oldCharacter.hasHiddenSkill;
          }
          if (dieaudio.file && dieaudio.arrayBuffer) {
            var audioname = name + dieaudio.file.name.slice(dieaudio.file.name.indexOf("."));
            const dieAudio = `${typeof game.readFile == "function" ? "ext" : "db"}:audio/die/${audioname}`;
            tags.add(`die:${dieAudio}`);
            newCharacter2.dieAudios = [];
            newCharacter2.dieAudios.add(dieAudio);
            page2.content.audio[audioname] = dieaudio.arrayBuffer;
          } else if (bool && Array.isArray(oldCharacter.dieAudios)) {
            delete oldCharacter.dieAudios;
          }
          page2.content.pack.translate[name] = translate;
          if (!page2.content.pack.character[name]) {
            page2.content.pack.character[name] = newCharacter2;
          } else if (Array.isArray(page2.content.pack.character[name])) {
            page2.content.pack.character[name] = [sexes.value, groups.value, hp, skills2, tags];
          } else {
            Object.assign(page2.content.pack.character[name], newCharacter2);
          }
          if (this.innerHTML == "\u521B\u5EFA\u6B66\u5C06") {
            createButton(name, fakeme.image64);
          } else if (currentButton) {
            if (fakeme.image64) {
              currentButton.image = fakeme.image64;
              currentButton.style.backgroundImage = "url(" + fakeme.image64 + ")";
            }
            currentButton.nodename.innerHTML = get.verticalStr(translate);
          }
          resetEditor();
          dash1.link.classList.add("active");
        });
        var delnode = ui.create.div(".menubutton.large", "\u53D6\u6D88", editnode.parentNode, function() {
          if (this.innerHTML == "\u5220\u9664") {
            this.button.remove();
            var name = this.button.link;
            delete dash1.content.pack.character[name];
            delete dash1.content.pack.translate[name];
            delete dash1.content.image[name];
            delete dash1.content.audio[name];
            dash1.link.classList.add("active");
          }
          resetEditor();
        });
        delnode.style.marginLeft = "13px";
        return page2;
      })();
      var dash2 = (function() {
        var page2 = ui.create.div(".hidden.menu-buttons");
        var currentButton = null;
        page2.init = function() {
          if (!page2.querySelector(".button.card")) {
            toggle.classList.add("on");
            newCard.style.display = "";
          }
        };
        var updateButton = function() {
          var name = page2.querySelector("input.new_name").value;
          if (!name) {
            editnode.classList.add("disabled");
            return;
          }
          name = name.split("|");
          name = name[0];
          if (currentButton) {
            if (currentButton.link != name) {
              if (lib.card[name] || page2.content.pack.card[name]) {
                editnode.classList.add("disabled");
                return;
              }
            }
          } else {
            if (lib.card[name] || page2.content.pack.card[name]) {
              editnode.classList.add("disabled");
              return;
            }
          }
          if (!fakeme.image && !fakeme.classList.contains("inited")) {
            editnode.classList.add("disabled");
            return;
          }
          editnode.classList.remove("disabled");
        };
        var clickButton = function() {
          if (currentButton == this) {
            resetEditor();
            return;
          }
          resetEditor();
          currentButton = this;
          toggle.classList.add("on");
          newCard.style.display = "";
          fakeme.classList.add("inited");
          delete fakeme.image;
          delete fakeme.image64;
          if (this.classList.contains("fullskin")) {
            fakeme.imagenode.style.backgroundImage = this.imagenode.style.backgroundImage;
            fakeme.classList.add("fullskin");
          } else {
            fakeme.style.backgroundImage = this.style.backgroundImage;
            fakeme.classList.remove("fullskin");
          }
          if (page2.content.pack.translate[this.link] != this.link) {
            newCard.querySelector(".new_name").value = this.link + "|" + page2.content.pack.translate[this.link];
          } else {
            newCard.querySelector(".new_name").value = this.link;
          }
          newCard.querySelector(".new_description").value = page2.content.pack.translate[this.link + "_info"];
          var info = page2.content.pack.card[this.link];
          code = "card=" + get.stringify(info);
          toggle.innerHTML = "\u7F16\u8F91\u5361\u724C <div>&gt;</div>";
          editnode.innerHTML = "\u7F16\u8F91\u5361\u724C";
          editnode.classList.remove("disabled");
          delnode.innerHTML = "\u5220\u9664";
          delnode.button = this;
        };
        var createButton = function(name, image, fullskin) {
          var button2 = ui.create.div(".button.card");
          button2.link = name;
          button2.image = image;
          button2.imagenode = ui.create.div(".image", button2);
          if (image) {
            if (fullskin) {
              button2.imagenode.style.backgroundImage = "url(" + image + ")";
              button2.style.backgroundImage = "";
              button2.style.backgroundSize = "";
              button2.classList.add("fullskin");
            } else {
              button2.style.color = "white";
              button2.style.textShadow = "black 0 0 2px";
              button2.imagenode.style.backgroundImage = "";
              button2.style.backgroundImage = "url(" + image + ")";
              button2.style.backgroundSize = "cover";
            }
          }
          button2.listen(clickButton);
          button2.classList.add("noclick");
          button2.nodename = ui.create.div(button2, ".name", get.verticalStr(page2.content.pack.translate[name]));
          page2.insertBefore(button2, page2.childNodes[1]);
        };
        page2.reset = function(name) {
          resetEditor();
          if (page2.imagePromises == null) {
            page2.imagePromises = [];
          } else {
            page2.imagePromises.length = 0;
          }
          var buttons = page2.querySelectorAll(".button.card");
          var list2 = [];
          for (var i2 = 0; i2 < buttons.length; i2++) {
            list2.push(buttons[i2]);
          }
          for (var i2 = 0; i2 < list2.length; i2++) {
            list2[i2].remove();
          }
          if (lib.extensionPack[name]) {
            page2.content.pack = lib.extensionPack[name].card || {
              card: {},
              translate: {}
            };
            page2.content.image = {};
            if (Array.isArray(page2.content.pack.list)) {
              for (var i2 = 0; i2 < page2.content.pack.list.length; i2++) {
                var card = page2.content.pack.list[i2];
                var node2 = document.createElement("button");
                node2.innerHTML = page2.content.pack.translate[card[2]] + " " + lib.translate[card[0]] + card[1];
                node2.name = card[2];
                node2.link = card;
                pile.appendChild(node2);
                node2.onclick = function() {
                  this.remove();
                };
              }
            }
            for (const id in page2.content.pack.card) {
              const fullskin = page2.content.pack.card[id].fullskin ? true : false;
              const file = id + (fullskin ? ".png" : ".jpg");
              const url = lib.assetURL + "extension/" + name + "/" + file;
              createButton(id, url, fullskin);
              page2.imagePromises.push(
                game.promises.readFile(url).then((result) => {
                  page2.content.image[file] = result;
                }).catch((e) => console.error(e))
              );
            }
          } else {
            page2.content = {
              pack: {
                card: {},
                translate: {}
              },
              image: {}
            };
            toggle.classList.add("on");
            newCard.style.display = "";
          }
          updatePile();
        };
        ui.create.div(".config.more.margin-bottom", '<div style="transform:none;margin-right:3px">\u2190</div>\u8FD4\u56DE', page2, function() {
          ui.create.templayer();
          page2.hide();
          pageboard.show();
        });
        page2.content = {
          pack: {
            card: {},
            translate: {},
            list: []
          },
          image: {}
        };
        var newCard;
        var toggle = ui.create.div(".config.more.on", "\u521B\u5EFA\u5361\u724C <div>&gt;</div>", page2, function() {
          this.classList.toggle("on");
          if (this.classList.contains("on")) {
            newCard.style.display = "";
          } else {
            newCard.style.display = "none";
          }
        });
        var resetEditor = function() {
          currentButton = null;
          toggle.classList.remove("on");
          newCard.style.display = "none";
          fakeme.classList.remove("inited");
          fakeme.classList.add("fullskin");
          delete fakeme.image;
          delete fakeme.image64;
          fakeme.style.backgroundImage = "";
          fakeme.imagenode.style.backgroundImage = "";
          var inputs = newCard.querySelectorAll("input");
          for (var i2 = 0; i2 < inputs.length; i2++) {
            inputs[i2].value = "";
          }
          toggle.innerHTML = "\u521B\u5EFA\u5361\u724C <div>&gt;</div>";
          editnode.innerHTML = "\u521B\u5EFA\u5361\u724C";
          editnode.classList.add("disabled");
          delnode.innerHTML = "\u53D6\u6D88";
          delete delnode.button;
          code = 'card={\n    \n}\n\n/*\n\u793A\u4F8B\uFF1A\ncard={\n    type:"basic",\n    enable:true,\n    filterTarget:true,\n    content:function(){\n        target.draw()\n    },\n    ai:{\n        order:1,\n        result:{\n            target:1\n        }\n    }\n}\n\u6B64\u4F8B\u7684\u6548\u679C\u4E3A\u76EE\u6807\u6478\u4E00\u5F20\u724C\n\u5BFC\u51FA\u65F6\u672C\u6BB5\u4EE3\u7801\u4E2D\u7684\u6362\u884C\u3001\u7F29\u8FDB\u4EE5\u53CA\u6CE8\u91CA\u5C06\u88AB\u6E05\u9664\n*/';
        };
        newCard = ui.create.div(".new_character", page2);
        newCard.style.height = "173px";
        var fakeme = ui.create.div(".card.fullskin", newCard);
        var input = document.createElement("input");
        input.type = "file";
        input.accept = "image/*";
        input.className = "fileinput";
        input.onchange = function() {
          var fileToLoad = input.files[0];
          if (fileToLoad) {
            var fileReader = new FileReader();
            var fullimage = fileToLoad.name.includes(".jpg");
            fileReader.onload = function(fileLoadedEvent) {
              var data = fileLoadedEvent.target.result;
              if (fullimage) {
                fakeme.imagenode.style.backgroundImage = "";
                fakeme.style.backgroundImage = "url(" + data + ")";
                fakeme.classList.remove("fullskin");
              } else {
                fakeme.style.backgroundImage = "";
                fakeme.imagenode.style.backgroundImage = "url(" + data + ")";
                fakeme.classList.add("fullskin");
              }
              fakeme.image64 = data;
              fakeme.classList.add("inited");
              var fileReader2 = new FileReader();
              fileReader2.onload = function(fileLoadedEvent2) {
                fakeme.image = fileLoadedEvent2.target.result;
                updateButton();
              };
              fileReader2.readAsArrayBuffer(fileToLoad, "UTF-8");
            };
            fileReader.readAsDataURL(fileToLoad, "UTF-8");
          }
        };
        fakeme.appendChild(input);
        fakeme.imagenode = ui.create.div(".image", fakeme);
        ui.create.div(".name", "\u9009\u62E9\u80CC\u666F", fakeme);
        ui.create.div(".indent", '\u540D\u79F0\uFF1A<input class="new_name" type="text">', newCard).style.paddingTop = "8px";
        ui.create.div(".indent", '\u63CF\u8FF0\uFF1A<input class="new_description" type="text">', newCard).style.paddingTop = "6px";
        newCard.querySelector("input.new_name").onblur = updateButton;
        var codeButton = document.createElement("button");
        newCard.appendChild(codeButton);
        codeButton.innerHTML = "\u7F16\u8F91\u4EE3\u7801";
        codeButton.style.left = "123px";
        codeButton.style.top = "66px";
        codeButton.style.position = "absolute";
        var citeButton = document.createElement("button");
        newCard.appendChild(citeButton);
        citeButton.innerHTML = "\u5F15\u7528\u4EE3\u7801";
        citeButton.style.left = "123px";
        citeButton.style.top = "90px";
        citeButton.style.position = "absolute";
        citeButton.onclick = function() {
          codeButton.style.display = "none";
          citeButton.style.display = "none";
          selectname.style.display = "";
          confirmcontainer.style.display = "";
        };
        var list = [];
        for (var i in lib.card) {
          if (lib.translate[i]) {
            list.push([i, lib.translate[i]]);
          }
        }
        list.sort(function(a, b) {
          a = a[0];
          b = b[0];
          var aa = a, bb = b;
          if (aa.includes("_")) {
            aa = aa.slice(aa.lastIndexOf("_") + 1);
          }
          if (bb.includes("_")) {
            bb = bb.slice(bb.lastIndexOf("_") + 1);
          }
          if (aa != bb) {
            return aa > bb ? 1 : -1;
          }
          return a > b ? 1 : -1;
        });
        var selectname = ui.create.selectlist(list, list[0], newCard);
        selectname.style.left = "123px";
        selectname.style.top = "66px";
        selectname.style.position = "absolute";
        selectname.style.display = "none";
        var confirmcontainer = ui.create.div(newCard);
        confirmcontainer.style.left = "123px";
        confirmcontainer.style.top = "90px";
        confirmcontainer.style.position = "absolute";
        confirmcontainer.style.display = "none";
        var citeconfirm = document.createElement("button");
        citeconfirm.innerHTML = "\u5F15\u7528";
        confirmcontainer.appendChild(citeconfirm);
        citeconfirm.onclick = function() {
          codeButton.style.display = "";
          citeButton.style.display = "";
          selectname.style.display = "none";
          confirmcontainer.style.display = "none";
          code = "card=" + get.stringify(lib.card[selectname.value]);
          codeButton.onclick.call(codeButton);
          if (lib.translate[selectname.value + "_info"]) {
            newCard.querySelector("input.new_description").value = lib.translate[selectname.value + "_info"];
          }
        };
        let code = "";
        var citecancel = document.createElement("button");
        citecancel.innerHTML = "\u53D6\u6D88";
        citecancel.style.marginLeft = "3px";
        confirmcontainer.appendChild(citecancel);
        citecancel.onclick = function() {
          codeButton.style.display = "";
          citeButton.style.display = "";
          selectname.style.display = "none";
          confirmcontainer.style.display = "none";
        };
        codeButton.onclick = function() {
          ui.create.editor({
            language: "javascript",
            value: code,
            saveInput: (result) => {
              var { card } = security.exec2(result);
              if (card == null || typeof card != "object") {
                throw new Error("\u4EE3\u7801\u683C\u5F0F\u6709\u9519\u8BEF\uFF0C\u8BF7\u5BF9\u6BD4\u793A\u4F8B\u4EE3\u7801\u4ED4\u7EC6\u68C0\u67E5");
              }
              dash2.link.classList.add("active");
              code = result;
            }
          });
        };
        code = 'card={\n    \n}\n\n/*\n\u793A\u4F8B\uFF1A\ncard={\n    type:"basic",\n    enable:true,\n    filterTarget:true,\n    content:function(){\n        target.draw()\n    },\n    ai:{\n        order:1,\n        result:{\n            target:1\n        }\n    }\n}\n\u6B64\u4F8B\u7684\u6548\u679C\u4E3A\u76EE\u6807\u6478\u4E00\u5F20\u724C\n\u5BFC\u51FA\u65F6\u672C\u6BB5\u4EE3\u7801\u4E2D\u7684\u6362\u884C\u3001\u7F29\u8FDB\u4EE5\u53CA\u6CE8\u91CA\u5C06\u88AB\u6E05\u9664\n*/';
        var editnode = ui.create.div(".menubutton.large.new_card.disabled", "\u521B\u5EFA\u5361\u724C", newCard, function() {
          var name = page2.querySelector("input.new_name").value;
          if (!name) {
            alert("\u8BF7\u586B\u5199\u5361\u724C\u540D\n\u63D0\u793A\uFF1A\u5361\u724C\u540D\u683C\u5F0F\u4E3Aid+|+\u4E2D\u6587\u540D\uFF0C\u5176\u4E2Did\u5FC5\u987B\u60DF\u4E00");
            return;
          }
          name = name.split("|");
          var translate = name[1] || name[0];
          var info = page2.querySelector("input.new_description").value;
          name = name[0];
          if (currentButton) {
            if (currentButton.link != name) {
              if (lib.card[name] || page2.content.pack.card[name]) {
                alert("\u5361\u724C\u540D\u4E0E\u73B0\u6709\u5361\u724C\u91CD\u590D\uFF0C\u8BF7\u66F4\u6539\n\u63D0\u793A\uFF1A\u5361\u724C\u540D\u683C\u5F0F\u4E3Aid+|+\u4E2D\u6587\u540D\uFF0C\u5176\u4E2Did\u5FC5\u987B\u60DF\u4E00");
                return;
              }
              var extname;
              if (currentButton.classList.contains("fullskin")) {
                extname = ".png";
              } else {
                extname = ".jpg";
              }
              page2.content.image[name + extname] = page2.content.image[currentButton.link + extname];
              delete page2.content.image[currentButton.link + extname];
              delete page2.content.pack.card[currentButton.link];
              delete page2.content.pack.translate[currentButton.link];
              delete page2.content.pack.translate[currentButton.link + "_info"];
              currentButton.link = name;
            }
          } else {
            if (lib.card[name] || page2.content.pack.card[name]) {
              alert("\u5361\u724C\u540D\u4E0E\u73B0\u6709\u5361\u724C\u91CD\u590D\uFF0C\u8BF7\u66F4\u6539\n\u63D0\u793A\uFF1A\u5361\u724C\u540D\u683C\u5F0F\u4E3Aid+|+\u4E2D\u6587\u540D\uFF0C\u5176\u4E2Did\u5FC5\u987B\u60DF\u4E00");
              return;
            }
          }
          if (fakeme.image) {
            if (fakeme.classList.contains("fullskin")) {
              page2.content.image[name + ".png"] = fakeme.image;
              delete page2.content.image[name + ".jpg"];
            } else {
              page2.content.image[name + ".jpg"] = fakeme.image;
              delete page2.content.image[name + ".png"];
            }
          } else if (!fakeme.classList.contains("inited")) {
            alert("\u8BF7\u9009\u62E9\u4E00\u4E2A\u5361\u724C\u80CC\u666F");
            return;
          }
          page2.content.pack.translate[name] = translate;
          page2.content.pack.translate[name + "_info"] = info;
          try {
            var { card } = security.exec2(code);
            if (card == null || typeof card != "object") {
              throw new Error("err");
            }
            page2.content.pack.card[name] = card;
          } catch (e) {
            page2.content.pack.card[name] = {};
          }
          if (fakeme.classList.contains("inited")) {
            if (fakeme.classList.contains("fullskin")) {
              page2.content.pack.card[name].fullskin = true;
              delete page2.content.pack.card[name].fullimage;
            } else {
              page2.content.pack.card[name].fullimage = true;
              delete page2.content.pack.card[name].fullskin;
            }
          }
          if (this.innerHTML == "\u521B\u5EFA\u5361\u724C") {
            createButton(name, fakeme.image64, fakeme.classList.contains("fullskin"));
          } else if (currentButton) {
            if (fakeme.image64) {
              if (fakeme.classList.contains("fullskin")) {
                currentButton.style.color = "";
                currentButton.style.textShadow = "";
                currentButton.imagenode.style.backgroundImage = "url(" + fakeme.image64 + ")";
                currentButton.style.backgroundImage = "";
                currentButton.style.backgroundSize = "";
                currentButton.classList.add("fullskin");
              } else {
                currentButton.style.color = "white";
                currentButton.style.textShadow = "black 0 0 2px";
                currentButton.imagenode.style.backgroundImage = "";
                currentButton.style.backgroundImage = "url(" + fakeme.image64 + ")";
                currentButton.style.backgroundSize = "cover";
                currentButton.classList.remove("fullskin");
              }
            }
            currentButton.nodename.innerHTML = get.verticalStr(translate);
          }
          resetEditor();
          updatePile();
          dash2.link.classList.add("active");
        });
        var delnode = ui.create.div(".menubutton.large.new_card_delete", "\u53D6\u6D88", editnode.parentNode, function() {
          if (this.innerHTML == "\u5220\u9664") {
            this.button.remove();
            var name = this.button.link;
            delete dash2.content.pack.card[name];
            delete dash2.content.pack.translate[name];
            delete dash2.content.pack.translate[name + "_info"];
            delete dash2.content.image[name];
            updatePile();
            dash2.link.classList.add("active");
          }
          resetEditor();
        });
        var editPile;
        var toggle2 = ui.create.div(".config.more", "\u7F16\u8F91\u724C\u5806 <div>&gt;</div>", page2, function() {
          this.classList.toggle("on");
          if (this.classList.contains("on")) {
            editPile.style.display = "";
          } else {
            editPile.style.display = "none";
          }
        });
        editPile = ui.create.div(".edit_pile", page2);
        editPile.style.display = "none";
        var cardpileadd = ui.create.div(".config.toggle.cardpilecfg.cardpilecfgadd", editPile);
        var pile = ui.create.div(editPile);
        page2.pile = pile;
        var cardpileaddname = document.createElement("select");
        var updatePile = function() {
          cardpileaddname.innerHTML = "";
          var list2 = [];
          var list22 = [];
          for (var i2 in page2.content.pack.card) {
            list2.push([i2, page2.content.pack.translate[i2]]);
            list22.push(i2);
          }
          if (list2.length) {
            toggle2.style.display = "";
            if (toggle2.classList.contains("on")) {
              editPile.style.display = "";
            } else {
              editPile.style.display = "none";
            }
            for (var i2 = 0; i2 < list2.length; i2++) {
              var option = document.createElement("option");
              option.value = list2[i2][0];
              option.innerHTML = list2[i2][1];
              cardpileaddname.appendChild(option);
            }
            for (var i2 = 0; i2 < pile.childNodes.length; i2++) {
              if (!list22.includes(pile.childNodes[i2].name)) {
                pile.childNodes[i2].remove();
                i2--;
              }
            }
          } else {
            toggle2.style.display = "none";
            editPile.style.display = "none";
            pile.innerHTML = "";
          }
        };
        updatePile();
        cardpileadd.appendChild(cardpileaddname);
        cardpileaddname.style.width = "75px";
        cardpileaddname.style.marginRight = "2px";
        cardpileaddname.style.marginLeft = "-1px";
        var cardpileaddsuit = ui.create.selectlist(
          [
            ["heart", "\u7EA2\u6843"],
            ["diamond", "\u65B9\u7247"],
            ["club", "\u6885\u82B1"],
            ["spade", "\u9ED1\u6843"]
          ],
          null,
          cardpileadd
        );
        cardpileaddsuit.style.width = "53px";
        cardpileaddsuit.style.marginRight = "2px";
        var cardpileaddnumber = ui.create.selectlist([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], null, cardpileadd);
        cardpileaddnumber.style.width = "43px";
        cardpileaddnumber.style.marginRight = "2px";
        var button = document.createElement("button");
        button.innerHTML = "\u786E\u5B9A";
        button.style.width = "40px";
        button.onclick = function() {
          var card = [cardpileaddsuit.value, cardpileaddnumber.value, cardpileaddname.value];
          var node2 = document.createElement("button");
          node2.innerHTML = page2.content.pack.translate[card[2]] + " " + lib.translate[card[0]] + card[1];
          node2.name = card[2];
          node2.link = card;
          pile.appendChild(node2);
          node2.onclick = function() {
            this.remove();
          };
        };
        cardpileadd.appendChild(button);
        cardpileadd.style.whiteSpace = "nowrap";
        cardpileadd.style.position = "relative";
        cardpileadd.style.right = "-4px";
        return page2;
      })();
      var dash3 = (function() {
        var page2 = ui.create.div(".hidden.menu-buttons.new_skill");
        var updateButton = function() {
          var name = page2.querySelector("input.new_name").value;
          if (!name) {
            editnode.classList.add("disabled");
            return;
          }
          name = name.split("|");
          name = name[0];
          if (currentButton) {
            if (currentButton.link != name) {
              if (lib.skill[name] || page2.content.pack.skill[name]) {
                editnode.classList.add("disabled");
                return;
              }
            }
          } else {
            if (lib.skill[name] || page2.content.pack.skill[name]) {
              editnode.classList.add("disabled");
              return;
            }
          }
          editnode.classList.remove("disabled");
        };
        page2.init = function() {
          if (!page2.querySelector(".menubutton:not(.large)")) {
            toggle.classList.add("on");
            newSkill.style.display = "";
          }
        };
        page2.reset = function(name) {
          resetEditor();
          var buttons = page2.querySelectorAll(".menubutton:not(.large)");
          var list4 = [];
          for (var i2 = 0; i2 < buttons.length; i2++) {
            list4.push(buttons[i2]);
          }
          for (var i2 = 0; i2 < list4.length; i2++) {
            list4[i2].remove();
          }
          if (lib.extensionPack[name]) {
            page2.content.pack = lib.extensionPack[name].skill || {
              skill: {},
              translate: {}
            };
            page2.content.audio = {};
            for (var i2 in page2.content.pack.skill) {
              createButton(i2);
            }
            dash1.updateSkill();
          } else {
            page2.content = {
              pack: {
                skill: {},
                translate: {}
              },
              audio: {}
            };
            toggle.classList.add("on");
            newSkill.style.display = "";
          }
        };
        ui.create.div(".config.more.margin-bottom", '<div style="transform:none;margin-right:3px">\u2190</div>\u8FD4\u56DE', page2, function() {
          ui.create.templayer();
          page2.hide();
          if (page2.fromchar) {
            dash1.show();
            delete page2.fromchar;
          } else {
            pageboard.show();
          }
        });
        var currentButton = null;
        var clickButton = function() {
          if (currentButton == this) {
            resetEditor();
            return;
          }
          resetEditor();
          currentButton = this;
          toggle.classList.add("on");
          newSkill.style.display = "";
          if (page2.content.pack.translate[this.link] != this.link) {
            newSkill.querySelector(".new_name").value = this.link + "|" + page2.content.pack.translate[this.link];
          } else {
            newSkill.querySelector(".new_name").value = this.link;
          }
          newSkill.querySelector(".new_description").value = page2.content.pack.translate[this.link + "_info"];
          var info = page2.content.pack.skill[this.link];
          code = "skill=" + // 需要考虑getter和setter以及Symbol
          (() => {
            const obj = Object.defineProperty(get.copy(info), "_priority", {
              enumerable: false,
              writable: true,
              configurable: true
            });
            let str = "{\n";
            const indent = "    ";
            for (const key in obj) {
              const descriptor = Object.getOwnPropertyDescriptor(obj, key);
              if ((descriptor == null ? void 0 : descriptor.get) || (descriptor == null ? void 0 : descriptor.set)) {
                if (descriptor.get) {
                  str += indent + get.stringify(descriptor.get, 1, true) + ",\n";
                }
                if (descriptor.set) {
                  str += indent + get.stringify(descriptor.set, 1, true) + ",\n";
                }
              } else {
                let keyString = (/[^a-zA-Z]/.test(key) ? `"${key}"` : key) + ": ";
                const isFunctionMethod = get.is.functionMethod(obj, key);
                if (isFunctionMethod) {
                  keyString = "";
                }
                str += indent + keyString + get.stringify(obj[key], 1, isFunctionMethod) + ",\n";
              }
            }
            Object.getOwnPropertySymbols(obj).forEach((symbol) => {
              str += `${indent}[${String(symbol)}]: ${get.stringify(obj[symbol], 1)},
`;
            });
            str += "}";
            return str;
          })();
          toggle.innerHTML = "\u7F16\u8F91\u6280\u80FD <div>&gt;</div>";
          editnode.innerHTML = "\u7F16\u8F91\u6280\u80FD";
          editnode.classList.remove("disabled");
          delnode.button = this;
          delnode.innerHTML = "\u5220\u9664";
        };
        var createButton = function(name) {
          var button = ui.create.div(".menubutton");
          button.link = name;
          button.innerHTML = page2.content.pack.translate[name];
          button.listen(clickButton);
          page2.insertBefore(button, page2.childNodes[1]);
        };
        var newSkill;
        var toggle = ui.create.div(".config.more.on", "\u521B\u5EFA\u6280\u80FD <div>&gt;</div>", page2, function() {
          this.classList.toggle("on");
          if (this.classList.contains("on")) {
            newSkill.style.display = "";
          } else {
            newSkill.style.display = "none";
          }
        });
        page2.toggle = toggle;
        var resetEditor = function() {
          currentButton = null;
          toggle.classList.remove("on");
          newSkill.style.display = "none";
          var inputs = newSkill.querySelectorAll("input");
          for (var i2 = 0; i2 < inputs.length; i2++) {
            inputs[i2].value = "";
          }
          var inputs = newSkill.querySelectorAll("textarea");
          for (var i2 = 0; i2 < inputs.length; i2++) {
            inputs[i2].value = "";
          }
          toggle.innerHTML = "\u521B\u5EFA\u6280\u80FD <div>&gt;</div>";
          editnode.innerHTML = "\u521B\u5EFA\u6280\u80FD";
          editnode.classList.add("disabled");
          delnode.innerHTML = "\u53D6\u6D88";
          delete delnode.button;
          code = 'skill={\n    \n}\n\n/*\n\u793A\u4F8B\uFF1A\nskill={\n    trigger:{player:"phaseJieshuBegin"},\n    frequent:true,\n    content:function(){\n        player.draw()\n    }\n}\n\u6B64\u4F8B\u4E3A\u95ED\u6708\u4EE3\u7801\n\u5BFC\u51FA\u65F6\u672C\u6BB5\u4EE3\u7801\u4E2D\u7684\u6362\u884C\u3001\u7F29\u8FDB\u4EE5\u53CA\u6CE8\u91CA\u5C06\u88AB\u6E05\u9664\n*/';
          if (page2.fromchar == "add") {
            page2.fromchar = true;
          }
        };
        newSkill = ui.create.div(".new_character.new_skill", page2);
        page2.newSkill = newSkill;
        var namenode = ui.create.div(".config", '\u540D\u79F0\uFF1A<input class="new_name" type="text" style="width:120px"></input>', newSkill);
        var descnode = ui.create.div(".config", '\u63CF\u8FF0\uFF1A<input class="new_description" type="text" style="width:120px"></input>', newSkill);
        namenode.querySelector("input.new_name").onblur = updateButton;
        var commandline = ui.create.div(".config", newSkill);
        var editbutton = document.createElement("button");
        editbutton.innerHTML = "\u7F16\u8F91\u4EE3\u7801";
        commandline.appendChild(editbutton);
        editbutton.onclick = function() {
          ui.create.editor({
            language: "javascript",
            value: code,
            saveInput: (result) => {
              const { skill } = security.exec2(result);
              if (skill == null || typeof skill != "object") {
                throw new Error("\u4EE3\u7801\u683C\u5F0F\u6709\u9519\u8BEF\uFF0C\u8BF7\u5BF9\u6BD4\u793A\u4F8B\u4EE3\u7801\u4ED4\u7EC6\u68C0\u67E5");
              }
              dash3.link.classList.add("active");
              code = result;
            }
          });
        };
        let code = 'skill={\n    \n}\n\n/*\n\u793A\u4F8B\uFF1A\nskill={\n    trigger:{player:"phaseJieshuBegin"},\n    frequent:true,\n    content:function(){\n        player.draw()\n    }\n}\n\u6B64\u4F8B\u4E3A\u95ED\u6708\u4EE3\u7801\n\u5BFC\u51FA\u65F6\u672C\u6BB5\u4EE3\u7801\u4E2D\u7684\u6362\u884C\u3001\u7F29\u8FDB\u4EE5\u53CA\u6CE8\u91CA\u5C06\u88AB\u6E05\u9664\n*/';
        var citebutton = document.createElement("button");
        citebutton.innerHTML = "\u5F15\u7528\u4EE3\u7801";
        commandline.appendChild(citebutton);
        citebutton.onclick = function() {
          editbutton.style.display = "none";
          citebutton.style.display = "none";
          selectname.style.display = "";
          skillopt.style.display = "";
          addSkillButton.style.display = "";
          cancelSkillButton.style.display = "";
        };
        var list = [];
        for (var i in lib.character) {
          if (lib.character[i][3].length) {
            list.push([i, lib.translate[i]]);
          }
        }
        if (!list.length) {
          if (!lib.character["noname_sunce"]) {
            lib.character["noname_sunce"] = new Character({
              sex: "male",
              group: "wu",
              hp: 4,
              skills: ["jiang"],
              isUnseen: true
            });
          }
          if (!lib.translate["noname_sunce"]) {
            lib.translate["noname_sunce"] = "\u5B59\u7B56";
          }
          list.push(["noname_sunce", lib.translate["noname_sunce"]]);
        }
        list.sort(function(a, b) {
          a = a[0];
          b = b[0];
          var aa = a, bb = b;
          if (aa.includes("_")) {
            aa = aa.slice(aa.lastIndexOf("_") + 1);
          }
          if (bb.includes("_")) {
            bb = bb.slice(bb.lastIndexOf("_") + 1);
          }
          if (aa != bb) {
            return aa > bb ? 1 : -1;
          }
          return a > b ? 1 : -1;
        });
        list.push(["others", "\u5176\u5B83"]);
        var list2 = [];
        var skills = lib.character[list[0][0]][3];
        for (var i = 0; i < skills.length; i++) {
          list2.push([skills[i], lib.translate[skills[i]]]);
        }
        var selectname = ui.create.selectlist(list, list[0], commandline);
        var list3 = [];
        for (var i in lib.skill) {
          if (i != "global" && !get.is.empty(lib.skill[i]) && !lib.skilllist.includes(i)) {
            list3.push(i);
          }
        }
        list3.sort(function(a, b) {
          return a > b ? 1 : -1;
        });
        selectname.onchange = function() {
          var skills2;
          skillopt.innerHTML = "";
          if (this.value == "others") {
            skills2 = list3;
            for (var i2 = 0; i2 < skills2.length; i2++) {
              var option = document.createElement("option");
              option.value = skills2[i2];
              option.innerHTML = skills2[i2];
              skillopt.appendChild(option);
            }
          } else {
            skills2 = lib.character[this.value][3];
            for (var i2 = 0; i2 < skills2.length; i2++) {
              var option = document.createElement("option");
              option.value = skills2[i2];
              option.innerHTML = lib.translate[skills2[i2]];
              skillopt.appendChild(option);
            }
          }
        };
        selectname.style.display = "none";
        selectname.style.maxWidth = "80px";
        var skillopt = ui.create.selectlist(list2, list2[0], commandline);
        skillopt.style.display = "none";
        skillopt.style.maxWidth = "60px";
        var addSkillButton = document.createElement("button");
        addSkillButton.style.display = "none";
        addSkillButton.innerHTML = "\u5F15\u7528";
        commandline.appendChild(addSkillButton);
        addSkillButton.onclick = function() {
          editbutton.style.display = "";
          citebutton.style.display = "";
          selectname.style.display = "none";
          skillopt.style.display = "none";
          addSkillButton.style.display = "none";
          cancelSkillButton.style.display = "none";
          code = "skill=" + // 需要考虑getter和setter以及Symbol
          (() => {
            const obj = Object.defineProperty(get.copy(lib.skill[skillopt.value]), "_priority", {
              enumerable: false,
              writable: true,
              configurable: true
            });
            let str = "{\n";
            const indent = "    ";
            for (const key in obj) {
              const descriptor = Object.getOwnPropertyDescriptor(obj, key);
              if ((descriptor == null ? void 0 : descriptor.get) || (descriptor == null ? void 0 : descriptor.set)) {
                if (descriptor.get) {
                  str += indent + get.stringify(descriptor.get, 1, true) + ",\n";
                }
                if (descriptor.set) {
                  str += indent + get.stringify(descriptor.set, 1, true) + ",\n";
                }
              } else {
                let keyString = (/[^a-zA-Z]/.test(key) ? `"${key}"` : key) + ": ";
                const isFunctionMethod = get.is.functionMethod(obj, key);
                if (isFunctionMethod) {
                  keyString = "";
                }
                str += indent + keyString + get.stringify(obj[key], 1, isFunctionMethod) + ",\n";
              }
            }
            Object.getOwnPropertySymbols(obj).forEach((symbol) => {
              str += `${indent}[${String(symbol)}]: ${get.stringify(obj[symbol], 1)},
`;
            });
            str += "}";
            return str;
          })();
          editbutton.onclick.call(editbutton);
          if (lib.translate[skillopt.value + "_info"]) {
            newSkill.querySelector("input.new_description").value = lib.translate[skillopt.value + "_info"];
          }
        };
        var cancelSkillButton = document.createElement("button");
        cancelSkillButton.style.display = "none";
        cancelSkillButton.innerHTML = "\u53D6\u6D88";
        commandline.appendChild(cancelSkillButton);
        cancelSkillButton.onclick = function() {
          editbutton.style.display = "";
          citebutton.style.display = "";
          selectname.style.display = "none";
          skillopt.style.display = "none";
          addSkillButton.style.display = "none";
          cancelSkillButton.style.display = "none";
        };
        var editnode = ui.create.div(
          ".menubutton.large.new_skill.disabled",
          "\u521B\u5EFA\u6280\u80FD",
          function() {
            var name = page2.querySelector("input.new_name").value;
            if (!name) {
              alert("\u8BF7\u586B\u5199\u6280\u80FD\u540D\n\u63D0\u793A\uFF1A\u6280\u80FD\u540D\u683C\u5F0F\u4E3Aid+|+\u4E2D\u6587\u540D\uFF0C\u5176\u4E2Did\u5FC5\u987B\u60DF\u4E00");
              return;
            }
            name = name.split("|");
            var translate = name[1] || name[0];
            var info = page2.querySelector("input.new_description").value;
            name = name[0];
            if (currentButton) {
              if (currentButton.link != name) {
                if (lib.skill[name] || page2.content.pack.skill[name]) {
                  alert("\u6280\u80FD\u540D\u4E0E\u73B0\u6709\u6280\u80FD\u91CD\u590D\uFF0C\u8BF7\u66F4\u6539\n\u63D0\u793A\uFF1A\u6280\u80FD\u540D\u683C\u5F0F\u4E3Aid+|+\u4E2D\u6587\u540D\uFF0C\u5176\u4E2Did\u5FC5\u987B\u60DF\u4E00");
                  return;
                }
                delete page2.content.pack.skill[currentButton.link];
                delete page2.content.pack.translate[currentButton.link];
                delete page2.content.pack.translate[currentButton.link + "_info"];
                currentButton.link = name;
              }
            } else {
              if (lib.skill[name] || page2.content.pack.skill[name]) {
                alert("\u6280\u80FD\u540D\u4E0E\u73B0\u6709\u6280\u80FD\u91CD\u590D\uFF0C\u8BF7\u66F4\u6539\n\u63D0\u793A\uFF1A\u6280\u80FD\u540D\u683C\u5F0F\u4E3Aid+|+\u4E2D\u6587\u540D\uFF0C\u5176\u4E2Did\u5FC5\u987B\u60DF\u4E00");
                return;
              }
            }
            page2.content.pack.translate[name] = translate;
            page2.content.pack.translate[name + "_info"] = info;
            try {
              var { skill } = security.exec2(code);
              if (skill == null || typeof skill != "object") {
                throw new Error("err");
              }
              page2.content.pack.skill[name] = skill;
            } catch (e) {
              page2.content.pack.skill[name] = {};
            }
            dash1.selectname.value = "current_extension";
            dash1.selectname.onchange.call(dash1.selectname);
            if (this.innerHTML == "\u521B\u5EFA\u6280\u80FD") {
              createButton(name);
              if (page2.fromchar == "add") {
                ui.create.templayer();
                page2.hide();
                dash1.show();
                dash1.skillopt.value = name;
                dash1.addSkillButton.onclick();
                delete page2.fromchar;
              }
            } else if (currentButton) {
              currentButton.innerHTML = translate;
            }
            resetEditor();
            dash3.link.classList.add("active");
            dash1.updateSkill();
          },
          newSkill
        );
        var delnode = ui.create.div(".menubutton.large.new_card_delete", "\u53D6\u6D88", editnode.parentNode, function() {
          if (this.innerHTML == "\u5220\u9664") {
            this.button.remove();
            var name = this.button.link;
            delete dash3.content.pack.skill[name];
            delete dash3.content.pack.translate[name];
            delete dash3.content.pack.translate[name + "_info"];
            dash3.link.classList.add("active");
            if (get.is.empty(dash3.content.pack.skill)) {
              dash1.selectname.value = dash1.selectname.childNodes[1].value;
            }
            dash1.selectname.onchange.call(dash1.selectname);
            dash1.updateSkill();
            resetEditor();
          } else if (page2.fromchar == "add") {
            ui.create.templayer();
            page2.hide();
            dash1.show();
            delete page2.fromchar;
            setTimeout(resetEditor, 600);
          } else {
            resetEditor();
          }
        });
        page2.content = {
          pack: {
            skill: {},
            translate: {}
          },
          audio: {}
        };
        return page2;
      })();
      var dash4 = (function() {
        var page2 = ui.create.div(".hidden.menu-buttons");
        ui.create.div(".config.more.margin-bottom", '<div style="transform:none;margin-right:3px">\u2190</div>\u8FD4\u56DE', page2, function() {
          ui.create.templayer();
          page2.hide();
          pageboard.show();
        });
        page2.reset = function(name) {
          page2.content = {};
          if (lib.extensionPack[name]) {
            for (var i in lib.extensionPack[name].code) {
              switch (typeof lib.extensionPack[name].code[i]) {
                case "function":
                  page2.content[i] = lib.extensionPack[name].code[i].toString();
                  break;
                case "object":
                  page2.content[i] = i + "=" + get.stringify(lib.extensionPack[name].code[i]);
                  break;
              }
            }
          }
        };
        var dashes = {};
        var createCode = function(shortName, fullName, link, defaultCode) {
          var dash = ui.create.div(".menubutton.large.dashboard");
          dashes[link] = dash;
          page2.appendChild(dash);
          dash.listen(() => {
            ui.create.editor({
              language: "javascript",
              value: page2.content[link] || defaultCode,
              saveInput: (result) => {
                if (["arenaReady", "content", "prepare", "precontent"].includes(link)) {
                  var { func } = security.exec2(`func = ${result}`);
                  if (typeof func != "function") {
                    throw new Error("\u4EE3\u7801\u683C\u5F0F\u6709\u9519\u8BEF\uFF0C\u8BF7\u5BF9\u6BD4\u793A\u4F8B\u4EE3\u7801\u4ED4\u7EC6\u68C0\u67E5");
                  }
                } else if (link == "config") {
                  var { config } = security.exec2(result);
                  if (config == null || typeof config != "object") {
                    throw new Error("\u4EE3\u7801\u683C\u5F0F\u6709\u9519\u8BEF\uFF0C\u8BF7\u5BF9\u6BD4\u793A\u4F8B\u4EE3\u7801\u4ED4\u7EC6\u68C0\u67E5");
                  }
                } else if (link == "help") {
                  var { help } = security.exec2(result);
                  if (help == null || typeof help != "object") {
                    throw new Error("\u4EE3\u7801\u683C\u5F0F\u6709\u9519\u8BEF\uFF0C\u8BF7\u5BF9\u6BD4\u793A\u4F8B\u4EE3\u7801\u4ED4\u7EC6\u68C0\u67E5");
                  }
                }
                dash4.link.classList.add("active");
                page2.content[link] = result;
              }
            });
          });
          dash.link = link;
          ui.create.div("", shortName, dash);
          ui.create.div("", fullName, dash);
          page2.content[link] = defaultCode;
        };
        page2.content = {};
        createCode("\u8F85", "\u8F85\u52A9\u4EE3\u7801", "arenaReady", "function(){\n    \n}\n\n/*\n\u51FD\u6570\u6267\u884C\u65F6\u673A\u4E3A\u6E38\u620F\u754C\u9762\u521B\u5EFA\u4E4B\u540E\n\u5BFC\u51FA\u65F6\u672C\u6BB5\u4EE3\u7801\u4E2D\u7684\u6362\u884C\u3001\u7F29\u8FDB\u4EE5\u53CA\u6CE8\u91CA\u5C06\u88AB\u6E05\u9664\n*/");
        createCode("\u4E3B", "\u4E3B\u4EE3\u7801", "content", "function(config,pack){\n    \n}\n\n/*\n\u51FD\u6570\u6267\u884C\u65F6\u673A\u4E3A\u6E38\u620F\u6570\u636E\u52A0\u8F7D\u4E4B\u540E\u3001\u754C\u9762\u52A0\u8F7D\u4E4B\u524D\n\u53C2\u65701\u6269\u5C55\u9009\u9879\uFF08\u89C1\u9009\u9879\u4EE3\u7801\uFF09\uFF1B\u53C2\u65702\u4E3A\u6269\u5C55\u5B9A\u4E49\u7684\u6B66\u5C06\u3001\u5361\u724C\u548C\u6280\u80FD\u7B49\uFF08\u53EF\u5728\u6B64\u51FD\u6570\u4E2D\u4FEE\u6539\uFF09\n\u5BFC\u51FA\u65F6\u672C\u6BB5\u4EE3\u7801\u4E2D\u7684\u6362\u884C\u3001\u7F29\u8FDB\u4EE5\u53CA\u6CE8\u91CA\u5C06\u88AB\u6E05\u9664\n*/");
        createCode("\u9884", "\u9884\u5907\u4EE3\u7801", "prepare", "function(){\n    \n}\n\n/*\n\u51FD\u6570\u6267\u884C\u65F6\u673A\u4E3A\u6E38\u620F\u6269\u5C55\u5168\u90E8\u52A0\u8F7D\u4E4B\u540E\n\u5BFC\u51FA\u65F6\u672C\u6BB5\u4EE3\u7801\u4E2D\u7684\u6362\u884C\u3001\u7F29\u8FDB\u4EE5\u53CA\u6CE8\u91CA\u5C06\u88AB\u6E05\u9664\n*/");
        createCode("\u542F", "\u542F\u52A8\u4EE3\u7801", "precontent", "function(config){\n    \n}\n\n/*\n\u51FD\u6570\u6267\u884C\u65F6\u673A\u4E3A\u6E38\u620F\u6570\u636E\u52A0\u8F7D\u4E4B\u524D\uFF0C\u8054\u673A\u6A21\u5F0F\u4EA6\u53EF\u52A0\u8F7D\n\u9664\u6DFB\u52A0\u6A21\u5F0F\u5916\u8BF7\u614E\u7528\n\u5BFC\u51FA\u65F6\u672C\u6BB5\u4EE3\u7801\u4E2D\u7684\u6362\u884C\u3001\u7F29\u8FDB\u4EE5\u53CA\u6CE8\u91CA\u5C06\u88AB\u6E05\u9664\n*/");
        createCode("\u9009", "\u9009\u9879\u4EE3\u7801", "config", 'config={\n    \n}\n\n/*\n\u793A\u4F8B\uFF1A\nconfig={\n    switcher_example:{\n        name:"\u793A\u4F8B\u5217\u8868\u9009\u9879",\n        init:"3",\n     	  item:{"1":"\u4E00","2":"\u4E8C","3":"\u4E09"}\n    },\n    toggle_example:{\n        name:"\u793A\u4F8B\u5F00\u5173\u9009\u9879",\n        init:true\n    }\n}\n\u6B64\u4F8B\u4E2D\u4F20\u5165\u7684\u4E3B\u4EE3\u7801\u51FD\u6570\u7684\u9ED8\u8BA4\u53C2\u6570\u4E3A{switcher_example:"3",toggle_example:true}\n\u5BFC\u51FA\u65F6\u672C\u6BB5\u4EE3\u7801\u4E2D\u7684\u6362\u884C\u3001\u7F29\u8FDB\u4EE5\u53CA\u6CE8\u91CA\u5C06\u88AB\u6E05\u9664\n*/');
        createCode("\u5E2E", "\u5E2E\u52A9\u4EE3\u7801", "help", 'help={\n    \n}\n\n/*\n\u793A\u4F8B\uFF1A\nhelp={\n    "\u5E2E\u52A9\u6761\u76EE":"<ul><li>\u5217\u88681-\u6761\u76EE1<li>\u5217\u88681-\u6761\u76EE2</ul><ol><li>\u5217\u88682-\u6761\u76EE1<li>\u5217\u88682-\u6761\u76EE2</ul>"\n}\n\u5E2E\u52A9\u5185\u5BB9\u5C06\u663E\u793A\u5728\u83DC\u5355\uFF0D\u9009\u9879\uFF0D\u5E2E\u52A9\u4E2D\n\u5BFC\u51FA\u65F6\u672C\u6BB5\u4EE3\u7801\u4E2D\u7684\u6362\u884C\u3001\u7F29\u8FDB\u4EE5\u53CA\u6CE8\u91CA\u5C06\u88AB\u6E05\u9664\n*/');
        return page2;
      })();
      createDash("\u5C06", "\u7F16\u8F91\u6B66\u5C06", dash1);
      createDash("\u5361", "\u7F16\u8F91\u5361\u724C", dash2);
      createDash("\u6280", "\u7F16\u8F91\u6280\u80FD", dash3);
      createDash("\u7801", "\u7F16\u8F91\u4EE3\u7801", dash4);
    };
    if (!get.config("menu_loadondemand")) {
      node._initLink();
    }
  })();
  (function() {
    var page = ui.create.div("");
    var node = ui.create.div(".menubutton.large", "\u83B7\u53D6\u6269\u5C55", start.firstChild, clickMode);
    node.mode = "get";
    var _thisUpdate = false;
    node.update = function() {
      _thisUpdate = true;
    };
    node._initLink = function() {
      node.link = page;
      page.listen(function() {
        if (!page.currenttimeout) {
          var active2 = page.querySelector(".videonode.current");
          if (active2) {
            active2.classList.remove("current");
          }
        }
      });
      var importextensionexpanded = false;
      page.style.paddingBottom = "10px";
      var importExtension;
      var extensionNode = ui.create.div(".config.more", "\u5BFC\u5165\u6269\u5C55 <div>&gt;</div>", page, function() {
        if (importextensionexpanded) {
          this.classList.remove("on");
          importExtension.style.display = "none";
        } else {
          this.classList.add("on");
          importExtension.style.display = "";
        }
        importextensionexpanded = !importextensionexpanded;
      });
      importExtension = ui.create.div(".new_character.export.import", page);
      importExtension.style.marginLeft = "5px";
      importExtension.style.marginTop = "5px";
      importExtension.style.marginBottom = "5px";
      importExtension.style.display = "none";
      importExtension.style.width = "100%";
      importExtension.style.textAlign = "left";
      ui.create.div("", '<input type="file" accept="application/zip" style="width:153px"><button>\u786E\u5B9A</button>', importExtension);
      ui.create.div(".config", "\u4FEE\u6539\u4E0B\u8F7D\u5730\u5740", page, function() {
        alert("\u60A8\u53EF\u4EE5\u5728\u201C\u8BBE\u7F6E\u2192\u901A\u7528\u2192\u83B7\u53D6\u6269\u5C55\u5730\u5740\u201D\u4E2D\uFF0C\u4FEE\u6539\u4E0B\u8F7D\u6269\u5C55\u65F6\u6240\u91C7\u7528\u7684\u5730\u5740\u3002");
      });
      var extensionURL;
      var source = lib.config.extension_sources, index = lib.config.extension_source;
      if (source && source[index]) {
        extensionURL = source[index];
      } else {
        extensionURL = lib.updateURL.replace(/noname/g, "noname-extension") + "/master/";
      }
      var reloadnode = ui.create.div(".config.toggle.pointerdiv", "\u91CD\u65B0\u542F\u52A8", page, game.reload);
      reloadnode.style.display = "none";
      var placeholder = ui.create.div(".config.toggle", page);
      placeholder.style.height = 0;
      placeholder.style.marginTop = "5px";
      importExtension.firstChild.lastChild.onclick = function() {
        const fileToLoad = this.previousSibling.files[0];
        if (!fileToLoad) {
          return;
        }
        new Promise((resolve, reject) => {
          const fileReader = new FileReader();
          fileReader.onerror = reject;
          fileReader.onload = resolve;
          fileReader.readAsArrayBuffer(fileToLoad, "UTF-8");
        }).then(async (progressEvent) => {
          if (await game.importExtension(progressEvent.target.result, () => {
            extensionNode.innerHTML = "\u5BFC\u5165\u6210\u529F\uFF0C3\u79D2\u540E\u5C06\u91CD\u542F";
            new Promise((resolve) => setTimeout(resolve, 1e3)).then(() => {
              extensionNode.innerHTML = "\u5BFC\u5165\u6210\u529F\uFF0C2\u79D2\u540E\u5C06\u91CD\u542F";
              return new Promise((resolve) => setTimeout(resolve, 1e3));
            }).then(() => {
              extensionNode.innerHTML = "\u5BFC\u5165\u6210\u529F\uFF0C1\u79D2\u540E\u5C06\u91CD\u542F";
              return new Promise((resolve) => setTimeout(resolve, 1e3));
            }).then(game.reload);
          }) !== false) {
            importExtension.style.display = "none";
          }
        });
      };
      var clickExtension = function() {
        var active2 = this.parentNode.querySelector(".videonode.current");
        if (active2 && active2 != this) {
          active2.classList.remove("current");
        }
        this.classList.add("current");
        clearTimeout(page.currenttimeout);
        page.currenttimeout = setTimeout(function() {
          delete page.currenttimeout;
        }, 200);
      };
      var downloadExtension = function(e) {
        if (this.innerHTML != "\u4E0B\u8F7D\u6269\u5C55" && this.innerHTML != "\u66F4\u65B0\u6269\u5C55") {
          return;
        }
        this.classList.remove("update");
        if (e) {
          e.stopPropagation();
        }
        node.updated = true;
        var that = this;
        var list = [];
        var size = parseFloat(this.info.size) || 0;
        if (size) {
          if (this.info.size.includes("MB")) {
            size *= 1024 * 1024;
          } else if (this.info.size.includes("KB")) {
            size *= 1024;
          }
        }
        this.innerHTML = "<span>\u6B63\u5728\u4E0B\u8F7D</span><div>\u6B63\u5728\u4E0B\u8F7D</div>";
        this.classList.add("nopointer");
        this.classList.add("button-downloading");
        var progress = ui.create.div(".button-progress", this);
        ui.create.div(progress);
        var url = extensionURL + this.info.name + ".zip";
        var onprogress = function(byte, total) {
          if (total) {
            size = total;
          }
          if (byte == -1) {
            byte = size;
          }
          progress.firstChild.style.width = Math.round(100 * byte / size) + "%";
        };
        var files = this.info.files || [];
        for (var i = 0; i < files.length; i++) {
          files[i] = "extension/" + that.info.name + "/" + files[i];
        }
        game.checkFileList(files, function() {
          files.unshift("extension/" + that.info.name + "/extension.js");
          for (var i2 = 0; i2 < files.length; i2++) {
            files[i2] = extensionURL + that.info.name + "/" + files[i2].slice(10 + that.info.name.length + 1);
          }
          var n1 = 0, n2 = files.length;
          game.multiDownload(
            files,
            function() {
              n1++;
              onprogress(n1, n2);
            },
            function(e2) {
              game.print("\u4E0B\u8F7D\u5931\u8D25\uFF1A" + e2.source);
            },
            function() {
              onprogress(-1);
              _status.importingExtension = true;
              window.game = game;
              lib.init.js(
                lib.assetURL + "extension/" + that.info.name,
                "extension",
                function() {
                  if (!lib.config.dev) {
                    delete window.game;
                  }
                  if (game.importedPack) {
                    var extname = game.importedPack.name;
                    if (lib.config.extensions.includes(extname)) {
                      game.removeExtension(extname, true);
                    }
                    lib.config.extensions.add(extname);
                    game.saveConfig("extensions", lib.config.extensions);
                    game.saveConfig("extension_" + extname + "_enable", true);
                    game.saveConfig("extension_" + extname + "_version", that.info.version);
                    for (var i3 in game.importedPack.config) {
                      if (game.importedPack.config[i3] && "init" in game.importedPack.config[i3]) {
                        game.saveConfig("extension_" + extname + "_" + i3, game.importedPack.config[i3].init);
                      }
                    }
                    reloadnode.style.display = "";
                    that.childNodes[0].innerHTML = "\u5B89\u88C5\u6210\u529F";
                    that.childNodes[1].innerHTML = "\u5B89\u88C5\u6210\u529F";
                    that.classList.remove("active");
                    that.classList.remove("highlight");
                    delete game.importedPack;
                  } else {
                    that.innerHTML = "\u5B89\u88C5\u5931\u8D25";
                    that.classList.add("nopointer");
                  }
                  _status.importingExtension = false;
                },
                function() {
                  that.innerHTML = "\u4E0B\u8F7D\u5931\u8D25";
                  that.classList.add("nopointer");
                  _status.importingExtension = false;
                }
              );
            },
            function(current) {
              return "extension/" + current.slice(extensionURL.length);
            }
          );
        });
      };
      node.update = function() {
        if (this.updated) {
          return;
        }
        var toremove = [];
        for (var i = 0; i < page.childElementCount; i++) {
          if (page.childNodes[i].classList.contains("menubutton") || page.childNodes[i].classList.contains("loading")) {
            toremove.push(page.childNodes[i]);
          }
        }
        for (var i = 0; i < toremove.length; i++) {
          toremove[i].remove();
        }
        var loading = ui.create.div(".loading.config.toggle", "\u8F7D\u5165\u4E2D...", page);
        var loaded = function() {
          var list = [];
          var extension = window.extension;
          for (var i2 in extension) {
            extension[i2].name = i2;
            list.push(extension[i2]);
          }
          list.randomSort();
          delete window.extension;
          loading.style.display = "none";
          for (var i2 = 0; i2 < list.length; i2++) {
            var node2 = ui.create.div(".videonode.menubutton.extension.large", page, clickExtension);
            ui.create.div(".caption", list[i2].name, node2);
            ui.create.div(".text.author", "\u4F5C\u8005\uFF1A" + list[i2].author + "<span>(" + list[i2].size + ")</span>", node2);
            ui.create.div(".text", "\u66F4\u65B0\u65E5\u671F\uFF1A" + list[i2].date, node2);
            ui.create.div(".text", list[i2].intro, node2);
            var download = ui.create.div(".menubutton.text.active", "\u4E0B\u8F7D\u6269\u5C55", node2.firstChild, {
              zIndex: "5"
            });
            if (game.download) {
              if (list[i2].netdisk) {
                var linknode = ui.create.div(".text", node2);
                ui.create.node(
                  "span.hrefnode",
                  "\u7F51\u76D8\u94FE\u63A5",
                  function() {
                    game.open(this.link);
                  },
                  linknode
                ).link = list[i2].netdisk;
                if (list[i2].forum) {
                  ui.create.node("span", linknode).style.marginRight = "10px";
                  ui.create.node(
                    "span.hrefnode",
                    "\u53C2\u4E0E\u8BA8\u8BBA",
                    function() {
                      game.open(this.link);
                    },
                    linknode
                  ).link = list[i2].forum;
                }
              } else if (list[i2].forum) {
                var linknode = ui.create.div(".text", node2);
                ui.create.node(
                  "span.hrefnode",
                  "\u53C2\u4E0E\u8BA8\u8BBA",
                  function() {
                    game.open(this.link);
                  },
                  linknode
                ).link = list[i2].forum;
              }
              download.listen(downloadExtension);
              if (lib.config.extensions.includes(list[i2].name)) {
                download.classList.remove("active");
                if (lib.extensionPack[list[i2].name] && lib.extensionPack[list[i2].name].version == list[i2].version) {
                  download.classList.add("transparent2");
                  download.classList.remove("active");
                  download.innerHTML = "\u5DF2\u5B89\u88C5";
                } else if (lib.config["extension_" + list[i2].name + "_version"] != list[i2].version) {
                  download.innerHTML = "\u66F4\u65B0\u6269\u5C55";
                  download.classList.add("highlight");
                  download.classList.add("update");
                } else {
                  download.classList.add("transparent2");
                  download.classList.remove("active");
                  download.innerHTML = "\u5DF2\u5B89\u88C5";
                }
              }
              download.info = list[i2];
            } else {
              if (list[i2].forum) {
                var linknode = ui.create.div(".text", node2);
                ui.create.node("span", linknode);
                ui.create.node(
                  "span.hrefnode",
                  "\u53C2\u4E0E\u8BA8\u8BBA",
                  function() {
                    game.open(this.link);
                  },
                  linknode
                ).link = list[i2].forum;
              }
              download.listen(function() {
                game.open(this.link);
              });
              download.link = list[i2].netdisk;
            }
          }
        };
        window.extension = {};
        fetch(`${extensionURL}catalog.js`, {
          referrerPolicy: "no-referrer"
        }).then((response) => response.text()).then(security.eval).then(loaded).catch((reason) => {
          console.log(reason);
          delete window.extension;
          loading.innerHTML = "\u8FDE\u63A5\u5931\u8D25:" + (reason instanceof Error ? reason.message : String(reason));
        });
      };
      if (_thisUpdate) {
        node.update();
      }
    };
    if (!get.config("menu_loadondemand")) {
      node._initLink();
    }
  })();
  var active = start.firstChild.querySelector(".active");
  if (!active) {
    active = start.firstChild.firstChild;
    active.classList.add("active");
  }
  if (!active.link) {
    active._initLink();
  }
  rightPane.appendChild(active.link);
  updateNodes();
};
export {
  extensionMenu
};
