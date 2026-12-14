import { lib, game, ui, get, ai, _status } from "noname";
const type = "mode";
var tafang_default = () => {
  return {
    name: "tafang",
    canvasUpdates2: [],
    start() {
      "step 0";
      _status.gameDrawed = true;
      lib.init.css(lib.assetURL + "layout/mode", "chess");
      lib.init.css(lib.assetURL + "layout/mode", "tafang");
      game.loadMode("chess");
      "step 1";
      if (get.is.phoneLayout() && lib.config.touchscreen && !lib.config.show_round_menu && !["system", "menu"].includes(lib.config.swipe_left) && !["system", "menu"].includes(lib.config.swipe_right) && !["system", "menu"].includes(lib.config.swipe_up)) {
        ui.roundmenu.style.display = "";
      }
      if (lib.config.player_border == "normal" && (lib.config.layout == "long" || lib.config.layout == "long2")) {
        ui.arena.classList.add("lslim_player");
      }
      for (var i in result.element) {
        for (var j in result.element[i]) {
          if (j != "dieAfter") {
            lib.element[i][j] = result.element[i][j];
          }
        }
      }
      for (var i in result.ui) {
        for (var j in result.ui[i]) {
          ui[i][j] = result.ui[i][j];
        }
      }
      get.chessDistance = result.get.chessDistance;
      get.rawAttitude = result.get.rawAttitude;
      var toLoad = ["addChessPlayer", "addObstacle", "removeObstacle", "isChessNeighbour", "draw2", "updateCanvas2", "setChessInfo", "modeSwapPlayer", "initChess"];
      for (var i = 0; i < toLoad.length; i++) {
        game[toLoad[i]] = result.game[toLoad[i]];
      }
      toLoad = ["_attackmove", "_phasequeue", "_chessmove", "_chesscenter", "_tempobstacle"];
      for (var i = 0; i < toLoad.length; i++) {
        lib.skill[toLoad[i]] = result.skill[toLoad[i]];
      }
      ui.placeChess = result.ui.placeChess;
      ui.click.moveContainer = result.ui.click.moveContainer;
      for (var i in lib.skill) {
        if (lib.skill[i].seatRelated === true) {
          lib.skill[i] = {};
          if (lib.translate[i + "_info"]) {
            lib.translate[i + "_info"] = "\u6B64\u6A21\u5F0F\u4E0B\u4E0D\u53EF\u7528";
          }
        }
      }
      "step 2";
      var result = "basic_medium";
      _status.map = lib.tafang.map[result];
      _status.mapname = result;
      ui.chesssheet = document.createElement("style");
      document.head.appendChild(ui.chesssheet);
      var playback = localStorage.getItem(lib.configprefix + "playback");
      lib.mechlist = [];
      for (var i in lib.characterPack.mode_tafang) {
        if (i.indexOf("tafang_mech_") == 0) {
          lib.characterPack.mode_tafang[i][3].push(i + "_skill");
          lib.mechlist.push(i);
        }
        lib.character[i] = lib.characterPack.mode_tafang[i];
      }
      ui.create.cardsAsync();
      game.finishCards();
      game.addGlobalSkill("autoswap");
      ui.chessContainer = ui.create.div("#chess-container", ui.arena);
      ui.chessContainer.move = ui.click.moveContainer;
      ui.chessContainer.chessLeft = 0;
      ui.chessContainer.chessTop = 0;
      ui.chess = ui.create.div("#chess", ui.chessContainer);
      ui.canvas2 = document.createElement("canvas");
      ui.canvas2.id = "canvas2";
      ui.chess.appendChild(ui.canvas2);
      ui.ctx2 = ui.canvas2.getContext("2d");
      game.me = ui.create.player();
      if (playback) {
        for (var i in lib.characterPack) {
          for (var j in lib.characterPack[i]) {
            lib.character[j] = lib.character[j] || lib.characterPack[i][j];
          }
        }
        game.pause();
        ui.system.style.display = "none";
        _status.playback = playback;
        localStorage.removeItem(lib.configprefix + "playback");
        var store = lib.db.transaction(["video"], "readwrite").objectStore("video");
        store.get(parseInt(playback)).onsuccess = function(e) {
          if (e.target.result) {
            event.video = e.target.result.video;
            game.resume();
          } else {
            alert("\u64AD\u653E\u5931\u8D25\uFF1A\u627E\u4E0D\u5230\u5F55\u50CF");
            game.reload();
          }
        };
      }
      _status.mylist = [];
      _status.enemylist = [];
      "step 3";
      ui.arena.classList.add("chess");
      if (event.video) {
        for (var ii = 0; ii < event.video.length; ii++) {
          if (event.video[ii].type == "init") {
            _status.mapname = event.video[ii].content;
            break;
          }
        }
        _status.map = lib.tafang.map[_status.mapname];
        game.playerMap = lib.posmap;
      }
      ui.chesswidth = _status.map.size[0];
      ui.chessheight = _status.map.size[1];
      game.initChess();
      var grids = [];
      var gridnum = ui.chessheight * ui.chesswidth;
      for (var i = 0; i < gridnum; i++) {
        grids.push(i);
      }
      event.obs = [];
      if (!event.video) {
        var tafanglist = [0, 2, 3, 5, 6, 8, 9, 11, 12];
        for (var i = 0; i < ui.chessheight - 1; i++) {
          for (var j = 0; j < ui.chesswidth; j++) {
            if (i >= 8 && j != 0 && j != ui.chesswidth - 1) {
              continue;
            }
            if (tafanglist.includes(j)) {
              var cg = i * ui.chesswidth + j;
              grids.remove(cg);
              game.addObstacle(cg.toString(), false);
              event.obs.push(cg.toString());
            }
          }
        }
        for (var i = 0; i < ui.chesswidth; i++) {
          switch (ui.chesswidth) {
            case 6:
              if (i == 2 || i == 3) {
                continue;
              }
              break;
            case 9:
              if (i == 3 || i == 4 || i == 5) {
                continue;
              }
              break;
            case 12:
              if (i == 4 || i == 5 || i == 6 || i == 7) {
                continue;
              }
              break;
          }
          var cg = (ui.chessheight - 1) * ui.chesswidth + i;
          grids.remove(cg);
          game.addObstacle(cg.toString(), false);
          event.obs.push(cg.toString());
        }
      }
      if (lib.config.show_handcardbutton) {
        lib.setPopped(
          ui.create.system("\u624B\u724C", null, true),
          function() {
            var uiintro = ui.create.dialog("hidden");
            var added = false;
            for (var i2 = 0; i2 < game.players.length; i2++) {
              if (game.players[i2].side == game.me.side && game.players[i2] != game.me) {
                added = true;
                uiintro.add(get.translation(game.players[i2]));
                var cards = game.players[i2].getCards("h");
                if (cards.length) {
                  uiintro.addSmall(cards, true);
                } else {
                  uiintro.add("\uFF08\u65E0\uFF09");
                }
              }
            }
            if (!added) {
              uiintro.add("\u65E0\u961F\u53CB");
            }
            return uiintro;
          },
          220
        );
      }
      ui.create.me();
      ui.create.fakeme();
      ui.chessinfo = ui.create.div(".fakeme.player", ui.me, function(e) {
        e.stopPropagation();
      });
      ui.create.div(ui.chessinfo);
      lib.setScroll(ui.chessinfo.firstChild);
      game.arrangePlayers();
      "step 4";
      ui.control.style.display = "";
      if (event.video) {
        game.playVideoContent(event.video);
        game.setChessInfo();
        return;
      }
      _status.videoInited = true;
      game.addVideo("init", null, _status.mapname);
      if (game.friendZhu) {
        game.addVideo("identityText", game.friendZhu, "\u5C06");
        game.addVideo("identityText", game.enemyZhu, "\u5E05");
        if (game.friendViceZhu) {
          game.addVideo("identityText", game.friendViceZhu, "\u4ED5");
          game.addVideo("identityText", game.enemyViceZhu, "\u58EB");
        }
      }
      if (event.obs) {
        game.addVideo("initobs", null, event.obs);
      }
      ui.me.querySelector(".fakeme.player").hide();
      ui.me.querySelector(".fakeme.avatar").hide();
      var list = [];
      for (i in lib.character) {
        if (i.indexOf("treasure_") == 0) {
          continue;
        }
        if (i.indexOf("tafang_mech_") == 0) {
          continue;
        }
        if (lib.character[i].isMinskin) {
          continue;
        }
        if (lib.config.forbidchess.includes(i)) {
          continue;
        }
        if (lib.character[i].isBoss) {
          continue;
        }
        if (lib.filter.characterDisabled(i)) {
          continue;
        }
        list.push(i);
      }
      list.randomSort();
      _status.characterList = list;
      _status.friends = [];
      _status.enemies = [];
      _status.turnCount = 0;
      _status.turnTotal = parseInt(get.config("tafang_turn"));
      ui.turnCount = ui.create.system("", null, true);
      _status.remainingCount = 0;
      _status.tafangend = [];
      for (var i = 0; i < ui.chesswidth; i++) {
        var tafangdes = ui.chesswidth * (ui.chessheight - 1) + i;
        if (!lib.posmap[tafangdes]) {
          _status.tafangend.push(tafangdes.toString());
        }
      }
      lib.init.onfree();
      event.trigger("gameStart");
      game.phaseLoopTafang();
    },
    element: {
      content: {
        chessMechRemove() {
          game.treasures.remove(player);
          setTimeout(function() {
            player.delete();
          }, 500);
          delete lib.posmap[player.dataset.position];
          game.addVideo("deleteChessPlayer", player);
          game.addObstacle(player.dataset.position);
          game.log(get.translation(player) + "\u4F7F\u7528\u671F\u9650\u5DF2\u5230");
        }
      },
      player: {
        dieAfter2() {
          var player2 = this;
          delete lib.posmap[player2.dataset.position];
          setTimeout(function() {
            player2.delete();
          }, 500);
          for (var i = 0; i < ui.phasequeue.length; i++) {
            if (ui.phasequeue[i].link == player2) {
              ui.phasequeue[i].remove();
              ui.phasequeue.splice(i, 1);
              break;
            }
          }
        },
        dieAfter(source) {
          var player2 = this;
          if (_status.friends) {
            _status.friends.remove(this);
          }
          if (_status.enemies) {
            _status.enemies.remove(this);
          }
          if (player2 == game.me) {
            for (var i = 0; i < game.players.length; i++) {
              if (game.players[i].side == player2.side) {
                game.modeSwapPlayer(game.players[i]);
              }
            }
          }
          if (_status.friends.length == 0) {
            ui.fakeme.hide();
            this.node.handcards1.delete();
            this.node.handcards2.delete();
            game.me = ui.create.player();
            game.me.side = false;
            game.addVideo("removeTafangPlayer");
          }
        }
      }
    },
    tafang: {
      map: {
        basic_small: {
          name: "\u5C0F\u578B\u6218\u573A",
          size: [6, 11],
          obstacle: []
        },
        basic_medium: {
          name: "\u4E2D\u578B\u6218\u573A",
          size: [9, 11]
        },
        basic_large: {
          name: "\u5927\u578B\u6218\u573A",
          size: [12, 11]
        }
      }
    },
    game: {
      minskin: true,
      singleHandcard: true,
      chess: true,
      treasures: [],
      obstacles: [],
      getVideoName() {
        return [get.translation(game.me.name), "\u5854\u9632\u6A21\u5F0F"];
      },
      addOverDialog(dialog) {
        dialog.classList.add("center");
      },
      phaseLoopTafang() {
        var next = game.createEvent("phaseLoop");
        next.setContent(function() {
          "step 0";
          delete _status.roundStart;
          _status.turnCount++;
          _status.remainingCount -= _status.friends.length;
          ui.turnCount.innerHTML = "\u56DE\u5408" + get.cnNumber(_status.turnCount, true);
          var dialog = ui.create.dialog("\u5269\u4F59\u884C\u52A8\u70B9\uFF1A" + (10 + _status.remainingCount), "hidden");
          dialog.style.height = "260px";
          dialog.style.maxHeight = "260px";
          dialog.style.top = "calc(50% - 160px)";
          dialog.classList.add("center");
          dialog.classList.add("noupdate");
          dialog.classList.add("fixed");
          event.dialog = dialog;
          var list = _status.characterList.splice(0, 6);
          list.sort(function(a, b) {
            return get.rank(a, true) - get.rank(b, true);
          });
          var map = {};
          var mechlist = lib.mechlist.randomGets(6);
          mechlist.sort(function(a, b) {
            return lib.character[a][5] - lib.character[b][5];
          });
          map.bufang = ui.create.buttons(mechlist, "character", dialog.content);
          var difficulty = parseInt(get.config("tafang_difficulty"));
          for (var i = 0; i < map.bufang.length; i++) {
            var button = map.bufang[i];
            button.node.intro.classList.add("showintro");
            button.node.intro.classList.add("tafang");
            button.count = difficulty + lib.character[button.link][5] - 2;
            button.node.intro.innerHTML = get.cnNumber(button.count, true);
            button._link = "\u5E03\u9632";
          }
          map.zhaomu = ui.create.buttons(list, "character", dialog.content);
          for (var i = 0; i < map.zhaomu.length; i++) {
            var button = map.zhaomu[i];
            if (lib.config.buttoncharacter_style == "default") {
              button.node.group.style.display = "none";
            }
            button.node.intro.classList.add("showintro");
            button.node.intro.classList.add("tafang");
            button.count = difficulty + get.rank(button.link, 3.9) + 3;
            button.node.intro.innerHTML = get.cnNumber(button.count, true);
            button._link = "\u62DB\u52DF";
          }
          if (_status.friends.length) {
            map.xingdong = ui.create.buttons(_status.friends, "player", dialog.content);
            for (var i = 0; i < map.xingdong.length; i++) {
              var button = map.xingdong[i];
              button.node.intro.classList.add("showintro");
              button.node.intro.classList.add("tafang");
              if (difficulty < 2) {
                button.count = 1;
              } else {
                button.count = 2;
              }
              button.node.intro.innerHTML = get.cnNumber(button.count, true);
              button._link = "\u884C\u52A8";
            }
          } else {
            map.xingdong = [];
          }
          var updateSelected = function() {
            var count = 10 + _status.remainingCount;
            var selected = dialog.querySelectorAll(".button.selected");
            var selectedZhaomu = 0;
            for (var i2 = 0; i2 < selected.length; i2++) {
              count -= selected[i2].count;
              if (selected[i2]._link == "\u62DB\u52DF") {
                selectedZhaomu++;
              }
            }
            for (var i2 in map) {
              for (var j2 = 0; j2 < map[i2].length; j2++) {
                map[i2][j2].classList.remove("unselectable");
                map[i2][j2].classList.add("pointerdiv");
                if (map[i2][j2].count > count) {
                  map[i2][j2].classList.add("unselectable");
                } else if (i2 == "zhaomu" && _status.friends.length + selectedZhaomu >= 5) {
                  map[i2][j2].classList.add("unselectable");
                } else if (i2 == "bufang") {
                  var numbufang = 0;
                  for (var k2 = 0; k2 < game.treasures.length; k2++) {
                    if (game.treasures[k2].name == map[i2][j2].link) {
                      numbufang++;
                    }
                    if (numbufang >= 3) {
                      map[i2][j2].classList.add("unselectable");
                      break;
                    }
                  }
                }
              }
            }
            ui.dialog.content.firstChild.innerHTML = "\u5269\u4F59\u884C\u52A8\u70B9\uFF1A" + count;
          };
          var clickOrder = 0;
          event.custom.replace.button = function(button2) {
            if (!button2.classList.contains("unselectable") || button2.classList.contains("selected")) {
              button2.classList.toggle("selected");
              button2._clickOrder = clickOrder++;
            }
            updateSelected();
          };
          event.custom.add.window = function(clicked) {
            if (clicked) {
              return;
            }
            if (event.step > 1) {
              return;
            }
            for (var i2 in map) {
              for (var j2 = 0; j2 < map[i2].length; j2++) {
                map[i2][j2].classList.remove("selected");
                map[i2][j2].classList.remove("unselectable");
              }
            }
            updateSelected();
          };
          var update = function(link) {
            for (var i2 in map) {
              for (var j2 = 0; j2 < map[i2].length; j2++) {
                if (map[i2][j2]._link != link) {
                  map[i2][j2].style.display = "none";
                } else {
                  map[i2][j2].style.display = "";
                }
              }
            }
            for (var i2 = 0; i2 < event.control.childNodes.length; i2++) {
              if (event.control.childNodes[i2].innerHTML == link) {
                event.control.childNodes[i2].classList.add("thundertext");
              }
            }
            _status.lastTafangCommand = link;
          };
          event.control = ui.create.control("\u5E03\u9632", "\u62DB\u52DF", function(link, node) {
            if (node.disabled) {
              return;
            }
            var current = node.parentNode.querySelector(".thundertext");
            if (current == node) {
              return;
            }
            if (current) {
              current.classList.remove("thundertext");
            }
            update(link);
          });
          if (_status.friends.length >= 5) {
            event.control.childNodes[1].style.opacity = 0.5;
            event.control.childNodes[1].disabled = true;
            if (_status.lastTafangCommand == "\u62DB\u52DF") {
              _status.lastTafangCommand = "\u5E03\u9632";
            }
          }
          _status.imchoosing = true;
          ui.auto.hide();
          var eventdong = function() {
            var selected = dialog.querySelectorAll(".button.selected");
            event.bufang = [];
            event.zhaomu = [];
            event.currentPlayers = [];
            event.xingdong = _status.friends.slice(0);
            _status.remainingCount += 10;
            for (var i2 = 0; i2 < selected.length; i2++) {
              switch (selected[i2]._link) {
                case "\u5E03\u9632":
                  event.bufang.push(selected[i2].link);
                  break;
                case "\u62DB\u52DF":
                  event.zhaomu.push(selected[i2].link);
                  break;
              }
              _status.remainingCount -= selected[i2].count;
            }
            _status.remainingCount = Math.floor(_status.remainingCount / 2);
            game.resume();
          };
          event.done = ui.create.control("\u5B8C\u6210", eventdong);
          if (_status.lastTafangCommand) {
            update(_status.lastTafangCommand);
          } else {
            update("\u62DB\u52DF");
          }
          if (_status.characterList.length < 6) {
            game.over(true);
            event.done.close();
            event.control.close();
            return;
          }
          setTimeout(function() {
            dialog.open();
            updateSelected();
          }, 50);
          event.switchToAuto = eventdong;
          if (!_status.auto && 10 + _status.remainingCount > 0) {
            game.pause();
          } else {
            eventdong();
          }
          "step 1";
          event.dialog.close();
          event.control.close();
          event.done.close();
          delete event.dialog;
          delete event.control;
          delete event.done;
          "step 2";
          event.chooseObstacle = false;
          if (event.bufang.length) {
            event.obstacles = game.obstacles.slice(0);
            for (var i = 0; i < event.obstacles.length; i++) {
              event.obstacles[i].classList.add("glow");
            }
            event.chooseObstacle = true;
            event.currentBufang = event.bufang.shift();
            event.dialog = ui.create.dialog("\u9009\u62E9\u4E00\u4E2A\u4F4D\u7F6E\u653E\u7F6E\u3010" + get.translation(event.currentBufang) + "\u3011");
            if (!_status.auto) {
              game.pause();
            } else {
              event.obstacle = event.obstacles.randomGet();
            }
            event.switchToAuto = function() {
              event.obstacle = event.obstacles.randomGet();
              game.resume();
            };
          } else {
            delete event.bufang;
          }
          "step 3";
          if (event.dialog) {
            event.dialog.close();
            delete event.dialog;
          }
          if (event.chooseObstacle) {
            game.removeObstacle(event.obstacle.dataset.position);
            var mech = game.addChessPlayer(event.currentBufang, "treasure", 0, event.obstacle.dataset.position);
            event.chooseObstacle = false;
            event.goto(2);
          } else {
            if (event.obstacles) {
              for (var i = 0; i < event.obstacles.length; i++) {
                event.obstacles[i].classList.remove("glow");
              }
              delete event.obstacles;
            }
            delete event.obstacle;
            delete event.currentBufang;
          }
          "step 4";
          if (event.dialog) {
            event.dialog.close();
            delete event.dialog;
          }
          if (event.zhaomu.length) {
            event.currentZhaomu = event.zhaomu.shift();
            event.dialog = ui.create.dialog("\u9009\u62E9\u4E00\u4E2A\u4F4D\u7F6E\u5B89\u6392\u3010" + get.translation(event.currentZhaomu) + "\u3011");
            var size = ui.chesswidth * (ui.chessheight - 1);
            var clickGrid = function() {
              var player2 = game.addChessPlayer(event.currentZhaomu, false, 0, this.dataset.position, false);
              _status.friends.push(player2);
              event.currentPlayers.push(player2);
              if (!game.me.name) {
                game.me = player2;
                game.me.classList.add("current_action");
                ui.me.querySelector(".fakeme.avatar").show();
                ui.me.querySelector(".fakeme.player").show();
                ui.create.fakeme();
                ui.handcards1 = player2.node.handcards1.addTempClass("start").fix();
                ui.handcards2 = player2.node.handcards2.addTempClass("start").fix();
                ui.handcards1Container.appendChild(ui.handcards1);
                ui.handcards2Container.appendChild(ui.handcards2);
                ui.updatehl();
                game.setChessInfo();
                game.addVideo("tafangMe", player2);
              }
              this.delete();
              event.redo();
              game.resume();
            };
            if (!event.playergrids) {
              event.playergrids = [];
              for (var i = ui.chesswidth; i < size; i++) {
                if (!lib.posmap[i.toString()]) {
                  var grid = ui.create.div(".player.minskin.playerblank.glow", clickGrid, ui.chess);
                  grid.addTempClass("start");
                  ui.placeChess(grid, i);
                  event.playergrids.push(grid);
                }
              }
            }
            game.pause();
            if (_status.auto) {
              setTimeout(function() {
                clickGrid.call(event.playergrids.randomGet());
              }, 50);
            }
          } else {
            delete event.zhaomu;
          }
          "step 5";
          _status.imchoosing = false;
          ui.auto.show();
          game.delay();
          if (event.dialog) {
            event.dialog.close();
            delete event.dialog;
          }
          if (event.playergrids) {
            for (var i = 0; i < event.playergrids.length; i++) {
              event.playergrids[i].delete();
            }
            delete event.playergrids;
          }
          delete event.currentZhaomu;
          "step 6";
          var shalldelay = false;
          for (var i = 0; i < ui.chesswidth; i++) {
            if (lib.posmap[i] && game.players.includes(lib.posmap[i])) {
              for (var j = 0; j < ui.chessheight; j++) {
                var pos = i + j * ui.chesswidth;
                if (lib.posmap[pos] && lib.posmap[pos].movable(0, 1)) {
                  break;
                }
              }
              if (j < ui.chessheight) {
                shalldelay = true;
                for (var k = j; k >= 0; k--) {
                  var pos = i + k * ui.chesswidth;
                  if (lib.posmap[pos]) {
                    lib.posmap[pos].moveDown();
                  }
                }
              }
            }
          }
          if (shalldelay) {
            game.delay();
          }
          "step 7";
          event.justadded = [];
          if (_status.characterList.length) {
            if (_status.enemies.length < ui.chesswidth * 2) {
              var list1 = [];
              for (var i = 0; i < ui.chesswidth; i++) {
                if (!lib.posmap[i]) {
                  list1.push(i);
                }
              }
              if (list1.length) {
                var enemy = game.addChessPlayer(_status.characterList.shift(), true, 0, list1.randomRemove(), false);
                _status.enemies.push(enemy);
                event.justadded.push(enemy.name);
                event.currentPlayers.push(enemy);
                if (game.players.length == 1) {
                  ui.me.querySelector(".fakeme.player").show();
                  game.setChessInfo(game.players[0]);
                }
                game.delay();
              }
            }
          } else {
            game.over(true);
          }
          "step 8";
          if (event.currentPlayers.length > 0) {
            game.gameDraw(game.me, 4, event.currentPlayers);
            for (var target of event.currentPlayers) {
              game.triggerEnter(target);
            }
          }
          "step 9";
          if (event.xingdong.length) {
            var toact = event.player = event.xingdong.shift();
            if (game.players.includes(toact)) {
              toact.phase();
              event.trigger("phaseOver");
            }
            event.redo();
          } else {
            event.xingdong = _status.enemies.slice(0);
          }
          delete event.player;
          "step 10";
          if (event.xingdong.length) {
            var enemy = event.player = event.xingdong.shift();
            if (!event.justadded.includes(enemy.name) && game.players.includes(enemy)) {
              enemy.phase();
              event.trigger("phaseOver");
            }
            event.redo();
          } else {
            event.mechlist = game.treasures.slice(0);
          }
          delete event.player;
          "step 11";
          if (event.mechlist.length) {
            var mech = event.mechlist.shift();
            var info = lib.skill[mech.name + "_skill"];
            if (!info.filter || info.filter(mech)) {
              var next2 = game.createEvent("chessMech");
              next2.player = mech;
              next2.setContent(info.content);
              mech.chessFocus();
              if (lib.config.animation && !lib.config.low_performance) {
                mech.$epic2();
              }
              game.delay();
            }
            if (--mech.hp <= 0) {
              var next2 = game.createEvent("chessMechRemove");
              next2.player = mech;
              next2.setContent("chessMechRemove");
            } else {
              mech.update();
            }
            event.redo();
          }
          "step 12";
          delete event.xingdong;
          delete event.mechlist;
          if (_status.turnCount >= _status.turnTotal) {
            game.over(true);
            return;
          } else {
            game.log();
            event.trigger("roundEnd");
          }
          "step 13";
          event.goto(0);
          game.delay();
        });
      },
      loadMap() {
        var next = game.createEvent("loadMap");
        next.setContent(function() {
          if (!lib.storage.map) {
            lib.storage.map = ["basic_small", "basic_medium", "basic_large"];
          }
          if (!lib.storage.newmap) {
            lib.storage.newmap = [];
          }
          var sceneview = ui.create.div(".storyscene");
          if (!lib.config.touchscreen && lib.config.mousewheel) {
            sceneview._scrollspeed = 30;
            sceneview._scrollnum = 10;
            sceneview.onmousewheel = function() {
              if (!this.classList.contains("lockscroll")) {
                ui.click.mousewheel.apply(this, arguments);
              }
            };
          }
          lib.setScroll(sceneview);
          var switchScene = function() {
            event.result = this.link;
            sceneview.delete();
            setTimeout(game.resume, 300);
          };
          var clickScene = function(e) {
            if (this.classList.contains("unselectable")) {
              return;
            }
            if (this._clicking) {
              return;
            }
            if (e && e.stopPropagation) {
              e.stopPropagation();
            }
            if (this.classList.contains("flipped")) {
              return;
            }
            if (this.classList.contains("glow3")) {
              this.classList.remove("glow3");
              lib.storage.newmap.remove(this.name);
              game.save("newmap", lib.storage.newmap);
            }
            var sceneNode = this.parentNode;
            var current = document.querySelector(".flipped.scene");
            if (current) {
              restoreScene(current, true);
            }
            this.content.innerHTML = "";
            ui.create.div(".menubutton.large.enter", "\u8FDB\u5165", this.content, switchScene).link = this.name;
            sceneNode.classList.add("lockscroll");
            var node = this;
            node._clicking = true;
            setTimeout(function() {
              node._clicking = false;
            }, 700);
            sceneNode.dx = ui.window.offsetWidth / 2 - (-sceneNode.scrollLeft + this.offsetLeft + this.offsetWidth / 2);
            if (Math.abs(sceneNode.dx) < 20) {
              sceneNode.dx = 0;
            }
            if (!sceneNode.sceneInterval && sceneNode.dx) {
              sceneNode.sceneInterval = setInterval(function() {
                var dx = sceneNode.dx;
                if (Math.abs(dx) <= 2) {
                  sceneNode.scrollLeft -= dx;
                  clearInterval(sceneNode.sceneInterval);
                  delete sceneNode.sceneInterval;
                } else {
                  var ddx = dx / Math.sqrt(Math.abs(dx)) * 1.5;
                  sceneNode.scrollLeft -= ddx;
                  sceneNode.dx -= ddx;
                }
              }, 16);
            }
            node.style.transition = "all ease-in 0.2s";
            node.style.transform = "perspective(1600px) rotateY(90deg) scale(0.75)";
            var onEnd = function() {
              node.removeEventListener("webkitTransitionEnd", onEnd);
              node.classList.add("flipped");
              sceneNode.classList.add("lockscroll");
              node.style.transition = "all ease-out 0.4s";
              node.style.transform = "perspective(1600px) rotateY(180deg) scale(1)";
            };
            node.listenTransition(onEnd);
          };
          ui.click.scene = clickScene;
          var restoreScene = function(node, forced) {
            if (node._clicking && !forced) {
              return;
            }
            if (node.transformInterval) {
              clearInterval(node.transformInterval);
              delete node.transformInterval;
            }
            var sceneNode = node.parentNode;
            node._clicking = true;
            setTimeout(function() {
              node._clicking = false;
            }, 700);
            node.style.transition = "all ease-in 0.2s";
            node.style.transform = "perspective(1600px) rotateY(90deg) scale(0.75)";
            var onEnd = function() {
              node.removeEventListener("webkitTransitionEnd", onEnd);
              node.classList.remove("flipped");
              if (!sceneNode.querySelector(".flipped")) {
                sceneNode.classList.remove("lockscroll");
              }
              node.style.transition = "all ease-out 0.4s";
              node.style.transform = "perspective(1600px) rotateY(0deg) scale(0.7)";
            };
            node.listenTransition(onEnd);
          };
          ui.click.scene2 = restoreScene;
          var createScene = function(name) {
            var scene = lib.tafang.map[name];
            var node = ui.create.div(".scene", clickScene);
            node.style.transform = "perspective(1600px) rotateY(0deg) scale(0.7)";
            node.name = name;
            node.bgnode = ui.create.div(".background.player", node);
            node.info = scene;
            ui.create.div(".avatar.menu", node.bgnode);
            node.namenode = ui.create.div(".name", node, scene.name);
            if (lib.storage.map.includes(name)) {
              if (lib.storage.newmap.includes(name)) {
                node.classList.add("glow3");
              }
              node.namenode.dataset.nature = "soilm";
            } else {
              node.classList.add("unselectable");
              node.namenode.innerHTML = "\u672A\u5F00\u542F";
            }
            var content = ui.create.div(".menu", node);
            lib.setScroll(content);
            node.content = content;
            sceneview.appendChild(node);
            return node;
          };
          event.custom.add.window = function() {
            var current = document.querySelector(".flipped.scene");
            if (current) {
              restoreScene(current);
            }
          };
          for (var i in lib.tafang.map) {
            createScene(i);
          }
          ui.window.appendChild(sceneview.addTempClass("start"));
          game.pause();
        });
      }
    },
    skill: {
      tafang_mech_weixingxianjing_skill: {
        filter(player2) {
          for (var i = 0; i < _status.enemies.length; i++) {
            if (!_status.enemies[i].isTurnedOver() && get.chessDistance(player2, _status.enemies[i]) <= 2) {
              return true;
            }
          }
          return false;
        },
        content() {
          var list = [];
          for (var i = 0; i < _status.enemies.length; i++) {
            if (!_status.enemies[i].isTurnedOver() && get.chessDistance(player, _status.enemies[i]) <= 2) {
              list.push(_status.enemies[i]);
            }
          }
          if (list.length) {
            game.log("\u5C0F\u578B\u9677\u9631\u53D1\u52A8");
            var target = list.randomGet();
            target.turnOver();
            game.logv(player, "tafang_mech_weixingxianjing_skill", [target]).node.text.style.display = "none";
            player.line(target, "green");
          }
        }
      },
      tafang_mech_nengliangqiu_skill: {
        filter(player2) {
          for (var i = 0; i < _status.friends.length; i++) {
            if (get.chessDistance(player2, _status.friends[i]) <= 3) {
              return true;
            }
          }
          return false;
        },
        content() {
          var list1 = [], list2 = [];
          for (var i = 0; i < _status.friends.length; i++) {
            if (get.chessDistance(player, _status.friends[i]) <= 1) {
              list2.push(_status.friends[i]);
            } else if (get.chessDistance(player, _status.friends[i]) <= 3) {
              list1.push(_status.friends[i]);
            }
          }
          if (list2.length) {
            game.asyncDraw(list2, 2);
            player.line(list2, "green");
          }
          if (list1.length) {
            game.asyncDraw(list1);
            player.line(list1, "green");
          }
          if (list1.length || list2.length) {
            game.log("\u80FD\u91CF\u7403\u53D1\u52A8");
            game.logv(player, "tafang_mech_nengliangqiu_skill", list1.concat(list2)).node.text.style.display = "none";
          }
        }
      },
      tafang_mech_mutong_skill: {
        filter(player2) {
          for (var i = 0; i < _status.enemies.length; i++) {
            if (get.chessDistance(player2, _status.enemies[i]) <= 3) {
              return true;
            }
          }
          return false;
        },
        content() {
          var list = [];
          for (var i = 0; i < _status.enemies.length; i++) {
            if (get.chessDistance(player, _status.enemies[i]) <= 3) {
              list.push(_status.enemies[i]);
            }
          }
          if (list.length) {
            game.log("\u6728\u6876\u53D1\u52A8");
            var targets = list.randomGets(1);
            game.logv(player, "tafang_mech_mutong_skill", targets).node.text.style.display = "none";
            player.line(targets, "green");
            for (var i = 0; i < targets.length; i++) {
              targets[i].damage("nosource");
            }
          }
        }
      },
      tafang_mech_guangmingquan_skill: {
        filter(player2) {
          for (var i = 0; i < _status.friends.length; i++) {
            if (_status.friends[i].hp < _status.friends[i].maxHp && get.chessDistance(player2, _status.friends[i]) <= 2) {
              return true;
            }
          }
          return false;
        },
        content() {
          var list = [];
          for (var i = 0; i < _status.friends.length; i++) {
            if (_status.friends[i].hp < _status.friends[i].maxHp && get.chessDistance(player, _status.friends[i]) <= 2) {
              list.push(_status.friends[i]);
            }
          }
          if (list.length) {
            game.log("\u5149\u660E\u6CC9\u53D1\u52A8");
            player.line(list, "green");
            game.logv(player, "tafang_mech_guangmingquan_skill", list.slice(0)).node.text.style.display = "none";
            while (list.length) {
              list.shift().recover();
            }
          }
        }
      },
      tafang_mech_jiguanren_skill: {
        filter(player2) {
          for (var i = 0; i < _status.enemies.length; i++) {
            if (get.chessDistance(player2, _status.enemies[i]) <= 3) {
              return true;
            }
          }
          return false;
        },
        content() {
          "step 0";
          var list = [];
          for (var i = 0; i < _status.enemies.length; i++) {
            if (get.chessDistance(player, _status.enemies[i]) <= 3) {
              list.push(_status.enemies[i]);
            }
          }
          if (list.length) {
            game.log("\u673A\u5173\u4EBA\u53D1\u52A8");
            player.line(list, "green");
            game.logv(player, "tafang_mech_jiguanren_skill", list.slice(0)).node.text.style.display = "none";
            event.list = list;
          } else {
            event.finish();
          }
          "step 1";
          if (event.list.length) {
            var target = event.list.shift();
            var he = target.getCards("he");
            if (he.length) {
              target.discard(he.randomGets(Math.ceil(Math.random() * 2)));
            }
            event.redo();
          }
        }
      },
      tafang_mech_gongchengche_skill: {
        filter(player2) {
          for (var i = 0; i < _status.enemies.length; i++) {
            if (get.chessDistance(player2, _status.enemies[i]) <= 2) {
              return true;
            }
          }
          return false;
        },
        content() {
          var list = [];
          for (var i = 0; i < _status.enemies.length; i++) {
            if (get.chessDistance(player, _status.enemies[i]) <= 2) {
              list.push(_status.enemies[i]);
            }
          }
          if (list.length) {
            game.log("\u653B\u57CE\u8F66\u53D1\u52A8");
            var target = list.randomGet();
            player.line(target, "fire");
            target.damage("fire", "nosource");
            var he = target.getCards("he");
            if (he.length) {
              target.discard(he.randomGet());
            }
            game.logv(player, "tafang_mech_gongchengche_skill", [target]).node.text.style.display = "none";
          }
        }
      }
    },
    translate: {
      friend: "\u53CB",
      enemy: "\u654C",
      neutral: "\u4E2D",
      trueColor: "zhu",
      falseColor: "wei",
      _chessmove: "\u79FB\u52A8",
      mode_tafang_character_config: "\u5854\u9632\u6A21\u5F0F",
      mode_tafang_card_config: "\u5854\u9632\u6A21\u5F0F",
      tafang_mech_weixingxianjing: "\u5C0F\u578B\u9677\u9631",
      tafang_mech_weixingxianjing_skill: "\u6355\u730E",
      tafang_mech_weixingxianjing_skill_info: "\u6BCF\u4E00\u8F6E\u4EE4\u8DDD\u79BB\u4F602\u683C\u4EE5\u5185\u7684\u4E00\u540D\u968F\u673A\u654C\u4EBA\u7FFB\u9762\u3002",
      tafang_mech_mutong: "\u6728\u6876",
      tafang_mech_mutong_skill: "\u98DE\u6EDA",
      tafang_mech_mutong_skill_info: "\u6BCF\u4E00\u8F6E\u5BF9\u8DDD\u79BB3\u683C\u4EE5\u5185\u7684\u4E00\u540D\u968F\u673A\u654C\u4EBA\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
      tafang_mech_nengliangqiu: "\u80FD\u91CF\u7403",
      tafang_mech_nengliangqiu_skill: "\u5145\u80FD",
      tafang_mech_nengliangqiu_skill_info: "\u6BCF\u4E00\u8F6E\u4EE4\u8DDD\u79BB3\u683C\u4EE5\u5185\u7684\u6240\u6709\u53CB\u65B9\u89D2\u8272\u6478\u4E00\u5F20\u724C\uFF0C\u8DDD\u79BB1\u4EE5\u5185\u6539\u4E3A\u64782\u5F20\u3002",
      tafang_mech_jiguanren: "\u673A\u5173\u4EBA",
      tafang_mech_jiguanren_skill: "\u63A0\u593A",
      tafang_mech_jiguanren_skill_info: "\u6BCF\u4E00\u8F6E\u5F03\u7F6E3\u683C\u4EE5\u5185\u7684\u6240\u6709\u654C\u65B9\u89D2\u8272\u54041~2\u5F20\u724C\u3002",
      tafang_mech_gongchengche: "\u653B\u57CE\u8F66",
      tafang_mech_gongchengche_skill: "\u653B\u575A",
      tafang_mech_gongchengche_skill_info: "\u6BCF\u4E00\u8F6E\u5BF9\u8DDD\u79BB2\u683C\u4EE5\u5185\u7684\u4E00\u540D\u968F\u673A\u654C\u65B9\u89D2\u8272\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\uFF0C\u5E76\u968F\u673A\u5F03\u7F6E\u5176\u4E00\u5F20\u724C\u3002",
      tafang_mech_guangmingquan: "\u5149\u660E\u6CC9",
      tafang_mech_guangmingquan_skill: "\u5723\u7597",
      tafang_mech_guangmingquan_skill_info: "\u6BCF\u4E00\u8F6E\u4EE4\u8DDD\u79BB2\u683C\u4EE5\u5185\u7684\u6240\u6709\u53CB\u65B9\u89D2\u8272\u5404\u56DE\u590D1\u70B9\u4F53\u529B\u3002"
    },
    characterPack: {
      mode_tafang: {
        tafang_mech_guangmingquan: { sex: "", group: "", hp: 3, skills: [], isBoss: true, extraModeData: 3 },
        tafang_mech_nengliangqiu: { sex: "", group: "", hp: 3, skills: [], isBoss: true, extraModeData: 3 },
        tafang_mech_jiguanren: { sex: "", group: "", hp: 3, skills: [], isBoss: true, extraModeData: 3 },
        tafang_mech_weixingxianjing: { sex: "", group: "", hp: 3, skills: [], isBoss: true, extraModeData: 4 },
        tafang_mech_mutong: { sex: "", group: "", hp: 3, skills: [], isBoss: true, extraModeData: 4 },
        tafang_mech_gongchengche: { sex: "", group: "", hp: 3, skills: [], isBoss: true, extraModeData: 4 }
      }
    },
    cardPack: {
      mode_tafang: []
    },
    posmap: {},
    help: {
      \u5854\u9632\u6A21\u5F0F: "<ul><li>\u963B\u4E0A\u654C\u4EBA\u5230\u8FBE\u6700\u4E0B\u65B9\u7684\u51FA\u53E3\uFF0C\u575A\u6301\u5230\u7ED9\u5B9A\u7684\u56DE\u5408\u6570\u5373\u83B7\u5F97\u80DC\u5229<li>\u6BCF\u8F6E\u53EF\u83B7\u5F9710\u4E2A\u884C\u52A8\u70B9\uFF0C\u7528\u6765\u5E03\u7F6E\u673A\u5173\u3001\u62DB\u52DF\u6B66\u5C06\u3002\u573A\u4E0A\u6BCF\u6709\u4E00\u4E2A\u53CB\u65B9\u6B66\u5C06\uFF0C\u884C\u52A8\u70B9\u6570-1\u3002\u6E38\u620F\u96BE\u5EA6\u5C06\u5F71\u54CD\u4E0D\u540C\u64CD\u4F5C\u6D88\u8017\u7684\u884C\u52A8\u70B9\u6570\u3002\u672A\u7528\u5B8C\u7684\u884C\u52A8\u70B9\u5C06\u51CF\u534A\uFF08\u5411\u4E0B\u53D6\u6574\uFF09\u5E76\u7D2F\u79EF\u5230\u4E0B\u4E00\u8F6E<li>\u6BCF\u4E00\u8F6E\u5728\u6700\u4E0A\u65B9\u7684\u4E00\u4E2A\u968F\u673A\u4F4D\u7F6E\u589E\u52A0\u4E00\u540D\u654C\u4EBA\uFF0C\u82E5\u6700\u4E0A\u65B9\u5DF2\u6709\u89D2\u8272\uFF0C\u5219\u5C06\u5176\u4E0B\u79FB\u4E00\u683C<li>\u6218\u573A\u4E0A\u6700\u591A\u51FA\u73B03\u4E2A\u76F8\u540C\u7684\u673A\u5173\uFF0C\u6BCF\u4E2A\u673A\u5173\u5728\u7F6E\u5165\u6218\u573A3\u8F6E\u540E\u6D88\u5931\u3002\u6218\u573A\u4E0A\u6700\u591A\u62DB\u52DF5\u540D\u53CB\u65B9\u89D2\u8272\u3002<li>\u654C\u65B9\u89D2\u8272\u5230\u8FBE\u5E95\u90E8\u51FA\u53E3\u65F6\u6E38\u620F\u5931\u8D25\uFF0C\u5DF2\u65B9\u89D2\u8272\u5230\u8FBE\u5E95\u90E8\u51FA\u53E3\uFF0C\u5C06\u88AB\u79FB\u51FA\u6E38\u620F"
    }
  };
};
export {
  tafang_default as default,
  type
};
