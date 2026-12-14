import { lib, game, ui, get, ai, _status } from "noname";
const type = "mode";
var connect_default = () => {
  return {
    name: "connect",
    start() {
      var directstartmode = lib.config.directstartmode;
      ui.create.menu(true);
      event.textnode = ui.create.div("", "\u8F93\u5165\u8054\u673A\u5730\u5740");
      var createNode = function() {
        if (event.created) {
          return;
        }
        if (directstartmode && lib.node) {
          ui.exitroom = ui.create.system(
            "\u9000\u51FA\u623F\u95F4",
            function() {
              game.saveConfig("directstartmode");
              game.reload();
            },
            true
          );
          game.switchMode(directstartmode);
          return;
        }
        if (lib.node && window.require) {
          ui.startServer = ui.create.system(
            "\u542F\u52A8\u670D\u52A1\u5668",
            function(e) {
              ui.click.shortcut(false);
              e.stopPropagation();
              ui.click.connectMenu();
            },
            true
          );
        }
        event.created = true;
        var node = ui.create.div(".shadowed");
        node.style.width = "400px";
        node.style.height = "30px";
        node.style.lineHeight = "30px";
        node.style.fontFamily = "xinwei";
        node.style.fontSize = "30px";
        node.style.padding = "10px";
        node.style.left = "calc(50% - 210px)";
        node.style.top = "calc(50% - 20px)";
        node.style.whiteSpace = "nowrap";
        node.textContent = window.__OPS_LEGACY_HALL || lib.config.last_ip || lib.hallURL || "wss://www.rhfjmqsvd.nyat.app:62464/ws";
        node.contentEditable = true;
        node.style.webkitUserSelect = "text";
        node.style.textAlign = "center";
        node.style.overflow = "hidden";
        var connect = function(e) {
          event.textnode.textContent = "\u6B63\u5728\u8FDE\u63A5...";
          clearTimeout(event.timeout);
          if (e) {
            e.preventDefault();
          }
          const ip = node.textContent;
          game.requireSandboxOn(ip);
          game.saveConfig("last_ip", ip);
          game.connect(ip, function(success) {
            if (success) {
              var info = lib.config.reconnect_info;
              if (info && info[0] == _status.ip) {
                game.onlineID = info[1];
                if (typeof (game.roomId = info[2]) == "string") {
                  game.roomIdServer = true;
                }
              }
              return;
            }
            if (event.textnode) {
              alert("\u8FDE\u63A5\u5931\u8D25");
              event.textnode.textContent = "\u8F93\u5165\u8054\u673A\u5730\u5740";
            }
          });
        };
        node.addEventListener("keydown", function(e) {
          if (e.key == "Enter") {
            connect(e);
          }
        });
        ui.window.appendChild(node);
        ui.ipnode = node;
        var text = event.textnode;
        text.style.width = "400px";
        text.style.height = "30px";
        text.style.lineHeight = "30px";
        text.style.fontFamily = "xinwei";
        text.style.fontSize = "30px";
        text.style.padding = "10px";
        text.style.left = "calc(50% - 200px)";
        text.style.top = "calc(50% - 80px)";
        text.style.textAlign = "center";
        ui.window.appendChild(text);
        ui.iptext = text;
        var button = ui.create.div(".menubutton.highlight.large.pointerdiv", "\u8FDE\u63A5", connect);
        button.style.width = "70px";
        button.style.left = "calc(50% - 35px)";
        button.style.top = "calc(50% + 60px)";
        ui.window.appendChild(button);
        ui.ipbutton = button;
        ui.hall_button = ui.create.system(
          "\u8054\u673A\u5927\u5385",
          function() {
            node.textContent = window.__OPS_LEGACY_HALL || get.config("hall_ip") || lib.hallURL || "wss://www.rhfjmqsvd.nyat.app:62464/ws";
            connect();
          },
          true
        );
        if (!get.config("hall_button")) {
          ui.hall_button.style.display = "none";
        }
        ui.recentIP = ui.create.system("\u6700\u8FD1\u8FDE\u63A5", null, true);
        var clickLink = function() {
          node.textContent = this.textContent;
          connect();
        };
        lib.setPopped(
          ui.recentIP,
          function() {
            if (!lib.config.recentIP.length) {
              return;
            }
            var uiintro = ui.create.dialog("hidden");
            uiintro.listen(function(e) {
              e.stopPropagation();
            });
            var list = ui.create.div(".caption");
            for (var i = 0; i < lib.config.recentIP.length; i++) {
              ui.create.div(".text.textlink", list, clickLink).textContent = get.trimip(lib.config.recentIP[i]);
            }
            uiintro.add(list);
            var clear = uiintro.add('<div class="text center">\u6E05\u9664</div>');
            clear.style.paddingTop = 0;
            clear.style.paddingBottom = "3px";
            clear.listen(function() {
              lib.config.recentIP.length = 0;
              game.saveConfig("recentIP", []);
              uiintro.delete();
            });
            return uiintro;
          },
          220
        );
        if (get.config("read_clipboard", "connect")) {
          var ced = false;
          var read = (text2) => {
            try {
              var text22 = text2.split("\n")[2];
              var ip = text22.slice(5);
              if (ip.length > 0 && text22.startsWith("\u8054\u673A\u5730\u5740:") && (ced || confirm("\u662F\u5426\u6839\u636E\u526A\u8D34\u677F\u7684\u9080\u8BF7\u94FE\u63A5\u4EE5\u8FDB\u5165\u8054\u673A\u5730\u5740\u548C\u623F\u95F4\uFF1F"))) {
                node.innerHTML = ip;
                event.textnode.innerHTML = "\u6B63\u5728\u8FDE\u63A5...";
                clearTimeout(event.timeout);
                game.saveConfig("last_ip", node.innerHTML);
                game.connect(node.innerHTML, function(success) {
                  if (!success && event.textnode) {
                    alert("\u9080\u8BF7\u94FE\u63A5\u89E3\u6790\u5931\u8D25");
                    event.textnode.innerHTML = "\u8F93\u5165\u8054\u673A\u5730\u5740";
                  }
                  if (success) {
                    _status.read_clipboard_text = text2;
                  }
                });
              }
            } catch (e) {
              console.log(e);
            }
          };
          window.focus();
          if (navigator.clipboard && lib.node) {
            navigator.clipboard.readText().then(read).catch((_) => {
            });
          } else {
            var input = ui.create.node("textarea", ui.window, { opacity: "0" });
            input.select();
            var result = document.execCommand("paste");
            input.blur();
            ui.window.removeChild(input);
            if (result || input.value.length > 0) {
              read(input.value);
            } else if (confirm("\u662F\u5426\u8F93\u5165\u9080\u8BF7\u94FE\u63A5\u4EE5\u8FDB\u5165\u8054\u673A\u5730\u5740\u548C\u623F\u95F4\uFF1F")) {
              ced = true;
              game.prompt("\u8BF7\u8F93\u5165\u9080\u8BF7\u94FE\u63A5", (text2) => {
                if (typeof text2 === "string" && text2.length > 0) {
                  read(text2);
                }
              });
            }
          }
        }
        lib.init.onfree();
      };
      createNode();
      if (!game.onlineKey) {
        game.onlineKey = localStorage.getItem(lib.configprefix + "key");
        if (!game.onlineKey) {
          game.onlineKey = get.id();
          localStorage.setItem(lib.configprefix + "key", game.onlineKey);
        }
      }
      _status.connectDenied = createNode;
      setTimeout(lib.init.onfree, 1e3);
    }
  };
};
export {
  connect_default as default,
  type
};
