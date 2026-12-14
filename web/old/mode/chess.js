import { lib, game, ui, get, ai, _status } from "noname";
const type = "mode";
var chess_default = () => {
  return {
    name: "chess",
    canvasUpdates2: [],
    hiddenCharacters: [],
    start() {
      "step 0";
      _status.gameDrawed = true;
      _status.mode = get.config("chess_mode");
      if (lib.config.player_border == "normal" && (lib.config.layout == "long" || lib.config.layout == "long2")) {
        ui.arena.classList.add("lslim_player");
      }
      if (lib.config.test_game) {
        _status.mode = "combat";
        game.saveConfig("additional_player", false, true);
      }
      if (_status.mode == "combat") {
        _status.first_less = true;
      }
      "step 1";
      for (var i in lib.skill) {
        if (lib.skill[i].seatRelated === true) {
          lib.skill[i] = {};
          if (lib.translate[i + "_info"]) {
            lib.translate[i + "_info"] = "\u6B64\u6A21\u5F0F\u4E0B\u4E0D\u53EF\u7528";
          }
        }
      }
      lib.init.css(lib.assetURL + "layout/mode", "chess");
      ui.chesssheet = document.createElement("style");
      document.head.appendChild(ui.chesssheet);
      var playback = localStorage.getItem(lib.configprefix + "playback");
      lib.treasurelist = [];
      if (get.config("chess_character") || playback || _status.mode == "leader") {
        for (var i in lib.characterPack.mode_chess) {
          if (i.indexOf("treasure_") == 0) {
            lib.treasurelist.push(i);
          }
          if (!playback && i.indexOf("leader_") == 0 && _status.mode != "leader") {
            continue;
          }
          lib.character[i] = lib.characterPack.mode_chess[i];
        }
      }
      if (get.config("chess_card")) {
        lib.card.list.addArray(lib.chess_cardlist);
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
      } else {
        switch (_status.mode) {
          case "leader": {
            game.leaderView();
            break;
          }
          case "three": {
            if (lib.config.continue_name_chess) {
              event._result = {
                friend: lib.config.continue_name_chess.friend,
                enemy: lib.config.continue_name_chess.enemy
              };
              _status.color = lib.config.continue_name_chess.color;
              game.saveConfig("continue_name_chess");
              game.delay(0.5);
              lib.init.onfree();
            } else {
              game.chooseCharacterDouble(
                function(i2) {
                  if (lib.character[i2].isChessBoss) {
                    return false;
                  }
                  return !lib.filter.characterDisabled(i2);
                },
                function(i2) {
                  switch (i2) {
                    case 0:
                      return "\u4E3B\u5E05";
                    case 1:
                      return "\u526F\u5E05";
                    default:
                      return "\u524D\u950B";
                  }
                }
              );
            }
            break;
          }
          case "combat": {
            game.chooseCharacter();
            break;
          }
          default: {
            game.chooseCharacter();
          }
        }
      }
      "step 2";
      ui.arena.classList.add("chess");
      if (_status.mode == "three") {
        _status.mylist = result.friend;
        _status.enemylist = result.enemy;
        _status.friendBackup = _status.mylist.slice(0);
        _status.enemyBackup = _status.enemylist.slice(0);
      }
      var mylistmap, enemylistmap;
      if (event.video) {
        var videocontent;
        for (var ii = 0; ii < event.video.length; ii++) {
          if (event.video[ii].type == "init") {
            videocontent = event.video[ii].content;
            break;
          }
        }
        _status.mylist = [];
        _status.enemylist = [];
        mylistmap = [];
        enemylistmap = [];
        for (var i = 0; i < videocontent.length; i++) {
          if (videocontent[i].lord) {
            _status.lord = videocontent[i].name;
          }
          if (videocontent[i].identity == "friend") {
            _status.mylist.push(videocontent[i].name);
            mylistmap.push(videocontent[i].position);
          } else {
            _status.enemylist.push(videocontent[i].name);
            enemylistmap.push(videocontent[i].position);
          }
        }
        game.playerMap = lib.posmap;
      }
      var num2 = Math.round((_status.mylist.length + _status.enemylist.length) / 2);
      var friend, enemy;
      var side;
      if (_status.mode == "three") {
        side = !_status.color;
      } else if (_status.mode == "leader") {
        side = true;
      } else {
        side = Math.random() < 0.5;
      }
      switch (num2) {
        case 1:
          ui.chessheight = 4;
          break;
        case 2:
          ui.chessheight = 5;
          break;
        case 3:
          ui.chessheight = 5;
          break;
        case 4:
          ui.chessheight = 6;
          break;
        case 5:
          ui.chessheight = 6;
          break;
        case 6:
          ui.chessheight = 7;
          break;
        case 7:
          ui.chessheight = 7;
          break;
        case 8:
          ui.chessheight = 8;
          break;
        default:
          ui.chessheight = 8;
      }
      ui.chesswidth = Math.round(ui.chessheight * 1.5);
      if (num2 == 1) {
        ui.chesswidth++;
      }
      game.initChess();
      var grids = [];
      var gridnum = ui.chessheight * ui.chesswidth;
      for (var i = 0; i < gridnum; i++) {
        grids.push(i);
      }
      event.obs = [];
      if (!event.video) {
        var nco = parseFloat(get.config("chess_obstacle"));
        if (nco > 0) {
          var ng = Math.floor(gridnum * nco);
          for (var i = 0; i < ng; i++) {
            var cg = grids.randomRemove();
            game.addObstacle(cg.toString(), false);
            event.obs.push(cg.toString());
          }
        }
      }
      _status.enemyCount = _status.enemylist.length;
      _status.friendCount = _status.mylist.length;
      while (_status.mylist.length) {
        friend = ui.create.player().addTempClass("start");
        friend.getId();
        if (!event.friendZhu) {
          event.friendZhu = friend;
        } else if (!event.friendViceZhu) {
          event.friendViceZhu = friend;
        }
        friend.init(_status.mylist.shift());
        friend.side = side;
        friend.setIdentity("friend");
        friend.identity = "friend";
        friend.node.identity.dataset.color = get.translation(side + "Color");
        game.players.push(friend);
        ui.chess.appendChild(friend);
        if (event.video) {
          ui.placeChess(friend, mylistmap.shift());
        } else {
          ui.placeChess(friend, grids.randomRemove());
          if (_status.enterArena && game.data.arena.acted.includes(friend.name)) {
            friend.hp--;
            friend.update();
          }
          if (_status.enterArena) {
            friend.addSkill("arenaAdd");
          }
        }
        lib.posmap[friend.dataset.position] = friend;
      }
      while (_status.enemylist.length) {
        enemy = ui.create.player().addTempClass("start");
        enemy.getId();
        enemy.init(_status.enemylist.shift());
        enemy.side = !side;
        enemy.setIdentity("enemy");
        enemy.identity = "enemy";
        enemy.node.identity.dataset.color = get.translation(!side + "Color");
        game.players.push(enemy);
        ui.chess.appendChild(enemy);
        if (event.video) {
          ui.placeChess(enemy, enemylistmap.shift());
        } else {
          ui.placeChess(enemy, grids.randomRemove());
        }
        lib.posmap[enemy.dataset.position] = enemy;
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
                var cards2 = game.players[i2].getCards("h");
                if (cards2.length) {
                  uiintro.addSmall(cards2, true);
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
      if (!event.video && _status.mode == "combat" && !_status.vsboss && (_status.replacelist.length || get.config("additional_player"))) {
        _status.enemyDied = 0;
        _status.friendDied = 0;
        ui.enemyDied = ui.create.system("\u6740\u654C: " + get.cnNumber(0), null, true);
        ui.friendDied = ui.create.system("\u9635\u4EA1: " + get.cnNumber(0), null, true);
        if (!get.config("additional_player")) {
          lib.setPopped(ui.friendDied, function() {
            if (_status.replacelist.length) {
              var uiintro = ui.create.dialog("hidden");
              uiintro.add("\u672A\u4E0A\u573A");
              uiintro.add([_status.replacelist, "character"]);
              return uiintro;
            }
          });
        }
      }
      if (!event.video && _status.mode == "combat" && !get.config("single_control") && !_status.boss) {
        ui.single_swap = ui.create.system(
          "\u6362\u4EBA",
          function() {
            var bool = false;
            for (var i2 = 0; i2 < game.players.length; i2++) {
              if (game.players[i2].side == game.me.side && game.players[i2] != game.me) {
                bool = true;
                break;
              }
            }
            if (bool) {
              if (ui.auto.classList.contains("hidden")) {
                game.me.popup("\u8BF7\u7A0D\u540E\u6362\u4EBA");
                return;
              }
              if (_status.event.isMine()) {
                ui.click.auto();
                setTimeout(function() {
                  ui.click.auto();
                }, 500);
              }
              var player2 = game.me;
              for (var i2 = 0; i2 < game.players.length; i2++) {
                player2 = player2.next;
                if (player2.side == game.me.side) {
                  game.modeSwapPlayer(player2);
                  return;
                }
              }
            }
          },
          true
        );
      }
      if (!event.video && _status.mode == "combat" && !_status.vsboss && get.config("additional_player")) {
        var finishGameBr = document.createElement("br");
        finishGameBr.classList.add("finish_game");
        ui.finishGame = ui.create.system("\u7ED3\u675F\u6E38\u620F", function() {
          ui.finishGame.remove();
          if (_status.friendDied < _status.enemyDied) {
            game.forceOver(true);
          } else if (_status.friendDied > _status.enemyDied) {
            game.forceOver(false);
          } else {
            game.forceOver();
          }
        });
        ui.finishGame.classList.add("finish_game");
        ui.finishGame.parentNode.insertBefore(finishGameBr, ui.finishGame);
      }
      ui.create.me();
      ui.create.fakeme();
      if (!event.video && (_status.mode == "combat" && get.config("zhu") && !_status.vsboss && game.players.length > 2 || _status.mode == "three")) {
        game.friendZhu = event.friendZhu;
        game.friendZhu.hp++;
        game.friendZhu.maxHp++;
        game.friendZhu.update();
        game.friendZhu.node.identity.firstChild.innerHTML = "\u5C06";
        for (var i = 0; i < game.players.length; i++) {
          if (game.players[i].side != game.me.side) {
            game.enemyZhu = game.players[i];
            game.players[i].hp++;
            game.players[i].maxHp++;
            game.players[i].update();
            game.players[i].node.identity.firstChild.innerHTML = "\u5E05";
            break;
          }
        }
        if ((get.config("main_zhu") || _status.mode == "three") && event.friendViceZhu) {
          game.friendViceZhu = event.friendViceZhu;
          game.friendViceZhu.node.identity.firstChild.innerHTML = "\u4ED5";
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side != game.me.side && game.players[i] != game.enemyZhu) {
              game.enemyViceZhu = game.players[i];
              game.players[i].node.identity.firstChild.innerHTML = "\u58EB";
              break;
            }
          }
        }
      }
      ui.chessinfo = ui.create.div(".fakeme.player.playerbg", ui.me, function(e) {
        e.stopPropagation();
      });
      ui.create.div(ui.chessinfo);
      lib.setScroll(ui.chessinfo.firstChild);
      game.arrangePlayers();
      "step 3";
      ui.control.style.display = "";
      var p;
      for (var i = 0; i < game.players.length; i++) {
        if (_status.lord) {
          if (game.players[i].name == _status.lord) {
            p = game.players[i];
            p.addSkill("tongshuai");
            p.addSkill("leader_zhaoxiang");
            break;
          }
        } else {
          if (game.players[i].side) {
            p = game.players[i];
            break;
          }
        }
      }
      if (event.video) {
        game.playVideoContent(event.video);
        game.setChessInfo(p);
        return;
      }
      var players = get.players(lib.sort.position);
      var info = [];
      for (var i = 0; i < players.length; i++) {
        info.push({
          name: players[i].name,
          identity: players[i].identity,
          position: players[i].dataset.position,
          lord: players[i].name == _status.lord
        });
      }
      _status.videoInited = true;
      game.addVideo("init", null, info);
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
      event.trigger("gameStart");
      game.gameDraw(p);
      game.me.classList.add("current_action");
      if (_status.mode == "three") {
        game.phaseLoopThree(_status.color ? game.enemyZhu : game.friendZhu);
      } else if (_status.mode == "leader") {
        game.phaseLoopOrdered(p);
      } else if (get.config("seat_order") == "\u6307\u5B9A") {
        game.phaseLoopOrdered(p);
      } else {
        game.phaseLoop(p);
      }
      game.setChessInfo(p);
    },
    element: {
      card: {
        moveTo(player2) {
          var rect1 = this.getBoundingClientRect();
          var rect2 = player2.getBoundingClientRect();
          var dx = rect2.left + rect2.width / 2 - (rect1.left + rect1.width / 2);
          var dy = rect2.top + rect2.height / 2 - (rect1.top + rect1.height / 2);
          this.style.transform += " translate(" + dx + "px," + dy + "px)";
        }
      },
      player: {
        getLeft() {
          var left = this.offsetLeft;
          if (this._chesstransform) {
            left += this._chesstransform[0];
          }
          return left;
        },
        getTop() {
          var top = this.offsetLeft;
          if (this._chesstransform) {
            top += this._chesstransform[1];
          }
          return top;
        },
        createRangeShadow(num2, move) {
          num2++;
          var shadows = this.parentNode.getElementsByClassName("playergrid");
          while (shadows.length) {
            shadows[0].remove();
          }
          var grids = [];
          for (var i = 1 - num2; i < num2; i++) {
            for (var j = 1 - num2 + Math.abs(i); j < num2 - Math.abs(i); j++) {
              if (this.movable(i, j)) {
                var grid = ui.create.playergrid(this, i, j);
                if (grid) {
                  grids.push(grid);
                  if (typeof move == "function") {
                    grid.listen(move);
                  } else if (move) {
                    grid.classList.add("pointerdiv");
                    grid.listen(ui.click.playergrid);
                    ui.movegrids.push(grid);
                  } else {
                    grid.classList.add("temp");
                  }
                }
              }
            }
          }
          return grids;
        },
        chooseToMoveChess(num2, prompt) {
          var next = game.createEvent("chooseToMoveChess");
          next.num = num2 || 1;
          next.player = this;
          next.setContent("chooseToMoveChess");
          next.prompt = prompt;
          return next;
        },
        move(x, y) {
          var xy = this.getXY();
          return this.moveTo(x + xy[0], y + xy[1]);
        },
        moveTo(x, y) {
          game.addVideo("moveTo", this, [x, y]);
          if (x >= ui.chesswidth) {
            x = ui.chesswidth - 1;
          }
          if (y >= ui.chessheight) {
            y = ui.chessheight - 1;
          }
          var pos = y * ui.chesswidth + x;
          if (!lib.posmap[pos]) {
            delete lib.posmap[this.dataset.position];
            ui.placeChess(this, pos);
            lib.posmap[pos] = this;
            this.chessFocus();
          }
          if (get.mode() == "tafang" && !_status.video) {
            if (_status.tafangend.includes(this.dataset.position)) {
              if (_status.enemies.includes(this)) {
                game.over(false);
              } else {
                this.delete();
                delete lib.posmap[this];
                game.players.remove(this);
                _status.friends.remove(this);
                this.classList.add("dead");
                if (_status.roundStart == this) {
                  _status.roundStart = player.next || player.getNext() || game.players[0];
                }
                if (this == game.me) {
                  if (ui.confirm) {
                    ui.confirm.close();
                  }
                  if (_status.friends.length == 0) {
                    ui.fakeme.hide();
                    this.node.handcards1.delete();
                    this.node.handcards2.delete();
                    game.me = ui.create.player();
                    game.me.side = false;
                    game.addVideo("removeTafangPlayer");
                  } else {
                    game.modeSwapPlayer(_status.friends[0]);
                  }
                }
                for (var i = 0; i < ui.phasequeue.length; i++) {
                  if (ui.phasequeue[i].link == this) {
                    ui.phasequeue[i].remove();
                    ui.phasequeue.splice(i, 1);
                    break;
                  }
                }
                game.addVideo("deleteChessPlayer", this);
              }
            }
          }
          return this;
        },
        canMoveTowards(target2) {
          var fxy = this.getXY();
          var txy = target2.getXY();
          var dx = txy[0] - fxy[0];
          var dy = txy[1] - fxy[1];
          if (dx < 0 && this.movable(-1, 0)) {
            return true;
          }
          if (dx > 0 && this.movable(1, 0)) {
            return true;
          }
          if (dy < 0 && this.movable(0, -1)) {
            return true;
          }
          if (dy > 0 && this.movable(0, 1)) {
            return true;
          }
          return false;
        },
        moveTowards(target2, forbid) {
          var fxy = this.getXY();
          var txy;
          if (Array.isArray(target2)) {
            txy = target2;
          } else if (typeof target2 == "string") {
            var pos = parseInt(target2);
            txy = [pos % ui.chesswidth, Math.floor(pos / ui.chesswidth)];
          } else {
            txy = target2.getXY();
          }
          var dx = txy[0] - fxy[0];
          var dy = txy[1] - fxy[1];
          forbid = forbid || [];
          if (Math.abs(dx) > Math.abs(dy)) {
            if (dx < 0) {
              if (!forbid.includes("moveLeft") && this.movable(-1, 0)) {
                this.moveLeft();
                return "moveLeft";
              }
            } else if (dx > 0) {
              if (!forbid.includes("moveRight") && this.movable(1, 0)) {
                this.moveRight();
                return "moveRight";
              }
            }
            if (dy < 0) {
              if (!forbid.includes("moveUp") && this.movable(0, -1)) {
                this.moveUp();
                return "moveUp";
              }
            } else if (dy > 0) {
              if (!forbid.includes("moveDown") && this.movable(0, 1)) {
                this.moveDown();
                return "moveDown";
              }
            }
          } else {
            if (dy < 0) {
              if (!forbid.includes("moveUp") && this.movable(0, -1)) {
                this.moveUp();
                return "moveUp";
              }
            } else if (dy > 0) {
              if (!forbid.includes("moveDown") && this.movable(0, 1)) {
                this.moveDown();
                return "moveDown";
              }
            }
            if (dx < 0) {
              if (!forbid.includes("moveLeft") && this.movable(-1, 0)) {
                this.moveLeft();
                return "moveLeft";
              }
            } else if (dx > 0) {
              if (!forbid.includes("moveRight") && this.movable(1, 0)) {
                this.moveRight();
                return "moveRight";
              }
            }
          }
          return false;
        },
        chessFocus() {
          game.addVideo("chessFocus", this);
          if (ui.chess._chessdrag) {
            return;
          }
          if (_status.chessscrolling) {
            return;
          }
          var player2 = this;
          var dx = 0, dy = 0;
          if (player2.getLeft() - ui.chessContainer.chessLeft < 14) {
            dx = player2.getLeft() - ui.chessContainer.chessLeft - 14;
          } else if (player2.getLeft() - ui.chessContainer.chessLeft > ui.chessContainer.offsetWidth - 134) {
            dx = player2.getLeft() - ui.chessContainer.chessLeft - ui.chessContainer.offsetWidth + 134;
          }
          if (player2.getTop() - ui.chessContainer.chessTop < 14) {
            dy = player2.getTop() - ui.chessContainer.chessTop - 14;
          } else if (player2.getTop() + ui.chess.offsetTop - ui.chessContainer.chessTop > ui.chessContainer.offsetHeight - 134) {
            dy = player2.getTop() + ui.chess.offsetTop - ui.chessContainer.chessTop - ui.chessContainer.offsetHeight + 134;
          }
          var count = lib.config.low_performance ? 6 : 12;
          var ddx = Math.floor(dx / count);
          var ddy = Math.floor(dy / count);
          if (dx || dy) {
            ui.chessContainer.move(dx, dy, true);
          }
        },
        getXY() {
          var pos = parseInt(this.dataset.position);
          var x = pos % ui.chesswidth;
          var y = Math.floor(pos / ui.chesswidth);
          return [x, y];
        },
        getDataPos(x, y) {
          var xy = this.getXY();
          if (typeof x != "number") {
            x = 0;
          }
          if (typeof y != "number") {
            y = 0;
          }
          x += xy[0];
          y += xy[1];
          return x + y * ui.chesswidth;
        },
        getNeighbour(x, y) {
          var xy = this.getXY();
          if (xy[0] + x < 0) {
            return null;
          }
          if (xy[1] + y < 0) {
            return null;
          }
          if (xy[0] + x >= ui.chesswidth) {
            return null;
          }
          if (xy[1] + y >= ui.chessheight) {
            return null;
          }
          return lib.posmap[this.getDataPos(x, y)] || null;
        },
        getNeighbours() {
          var players = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.isChessNeighbour(game.players[i], this)) {
              players.push(game.players[i]);
            }
          }
          return players;
        },
        movable(x, y) {
          var xy = this.getXY();
          if (xy[0] + x < 0) {
            return false;
          }
          if (xy[1] + y < 0) {
            return false;
          }
          if (xy[0] + x >= ui.chesswidth) {
            return false;
          }
          if (xy[1] + y >= ui.chessheight) {
            return false;
          }
          return !this.getNeighbour(x, y);
        },
        moveRight() {
          if (this.movable(1, 0)) {
            this.move(1, 0);
            return true;
          }
          return false;
        },
        moveLeft() {
          if (this.movable(-1, 0)) {
            this.move(-1, 0);
            return true;
          }
          return false;
        },
        moveUp() {
          if (this.movable(0, -1)) {
            this.move(0, -1);
            return true;
          }
          return false;
        },
        moveDown() {
          if (this.movable(0, 1)) {
            this.move(0, 1);
            return true;
          }
          return false;
        },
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
          if (ui.friendDied && player2.side == game.me.side) {
            ui.friendDied.innerHTML = "\u9635\u4EA1: " + get.cnNumber(++_status.friendDied, true);
          }
          if (ui.enemyDied && player2.side != game.me.side) {
            ui.enemyDied.innerHTML = "\u6740\u654C: " + get.cnNumber(++_status.enemyDied, true);
          }
          if (player2 == game.friendZhu) {
            if (game.friendViceZhu && game.friendViceZhu.isAlive()) {
              game.friendZhu = game.friendViceZhu;
              delete game.friendViceZhu;
              game.friendZhu.node.identity.lastChild.innerHTML = "\u5C06";
              game.addVideo("identityText", game.friendZhu, "\u5C06");
            } else {
              game.over(false);
              return;
            }
          } else if (player2 == game.enemyZhu) {
            if (game.enemyViceZhu && game.enemyViceZhu.isAlive()) {
              game.enemyZhu = game.enemyViceZhu;
              delete game.enemyViceZhu;
              game.enemyZhu.node.identity.lastChild.innerHTML = "\u5E05";
              game.addVideo("identityText", game.enemyZhu, "\u5E05");
            } else {
              game.over(true);
              return;
            }
          }
          if (player2 == game.me && get.config("single_control")) {
            for (var i = 0; i < game.players.length; i++) {
              if (game.players[i].side == player2.side) {
                game.modeSwapPlayer(game.players[i]);
              }
            }
          }
          var notend = false;
          for (var i = 1; i < game.players.length; i++) {
            if (game.players[i].side != game.players[0].side) {
              if (source && game.players.includes(source)) {
                if (_status.mode == "combat") {
                  if (source.side != player2.side) {
                    source.draw(get.config("reward"));
                  } else {
                    switch (get.config("punish")) {
                      case "\u5F03\u724C":
                        var he = source.getCards("he");
                        if (he.length) {
                          source.discard(he);
                        }
                        break;
                      case "\u6478\u724C":
                        source.draw(get.config("reward"));
                        break;
                    }
                  }
                } else if (_status.mode == "three") {
                  source.draw(2);
                } else if (source.side != player2.side) {
                  source.draw();
                }
              }
              if (_status.mode != "combat" || _status.vsboss) {
                return;
              } else {
                notend = true;
                break;
              }
            }
          }
          if (_status.mode == "combat" && !_status.vsboss) {
            if (game.players.length == 1 && get.config("additional_player") && _status.additionallist.length && source == game.players[0]) {
              source.draw(get.config("reward"));
            }
            if (player2.side == game.me.side) {
              if (get.config("additional_player") && _status.additionallist.length) {
                game.replaceChessPlayer();
                return;
              } else if (_status.replacelist.length) {
                if (game.players.length == 1 && source == game.players[0]) {
                  source.draw(get.config("reward"));
                }
                game.replaceChessPlayer(_status.replacelist.randomRemove());
                return;
              } else if (get.config("noreplace_end")) {
                game.over(player2.side != game.me.side);
                return;
              } else if (notend) {
                return;
              }
            } else {
              if (get.config("additional_player") && _status.additionallist.length) {
                game.replaceChessPlayer(null, true);
                return;
              } else if (_status.enemyreplacelist.length) {
                if (game.players.length == 1 && source == game.players[0]) {
                  source.draw(get.config("reward"));
                }
                game.replaceChessPlayer(_status.enemyreplacelist.randomRemove(), true);
                return;
              } else if (get.config("noreplace_end")) {
                game.over(player2.side != game.me.side);
                return;
              } else if (notend) {
                return;
              }
            }
          }
          game.over(game.me.side == game.players[0].side);
        },
        $draw_old(num2) {
          var cards2;
          if (get.itemtype(num2) == "cards") {
            cards2 = num2;
          } else if (get.itemtype(num2) == "card") {
            cards2 = [num2];
          }
          if (cards2) {
            game.addVideo("chessgainmod", this, get.cardsInfo(num2));
          } else if (!num2 || typeof num2 == "number") {
            game.addVideo("chessgainmod", this, num2);
          }
          return this.$gainmod(num2);
        },
        $gainmod(num2) {
          var cards2, node;
          if (get.itemtype(num2) == "cards") {
            cards2 = num2;
            num2 = cards2.length;
          } else if (get.itemtype(num2) == "card") {
            cards2 = [num2];
            num2 = 1;
          }
          if (cards2) {
            cards2 = cards2.slice(0);
            node = cards2.shift().copy("thrown", "hidden");
          } else {
            node = ui.create.div(".card.thrown.hidden");
          }
          node.fixed = true;
          this.$randomMove(node, 130, 0);
          var ot = node.style.transform;
          if (node.style.transform && node.style.transform != "none") {
            node.style.transform += " scale(0.6)";
          } else {
            node.style.transform = "scale(0.6)";
          }
          node.dataset.position = this.dataset.position;
          this.parentNode.appendChild(node);
          ui.refresh(node);
          node.show();
          node.style.transform = ot;
          setTimeout(function() {
            node.style.transform = "";
            node.delete();
          }, 500);
          var that = this;
          if (num2 && num2 > 1) {
            if (cards2) {
              that.$gain(cards2, null, false);
            } else {
              that.$gain(num2 - 1, null, false);
            }
          }
        },
        $throw(card, time, init) {
          if (init !== false) {
            if (get.itemtype(card) != "cards") {
              if (get.itemtype(card) == "card") {
                card = [card];
              } else {
                return;
              }
            }
            game.addVideo("throw", this, [get.cardsInfo(card), time]);
          }
          this.chessFocus();
          if (get.itemtype(card) == "cards") {
            for (var i = 0; i < card.length; i++) {
              this.$throw(card[i], time, false);
            }
          } else {
            if (card == void 0 || card.length == 0) {
              return;
            }
            var node = card.copy("thrown", "hidden");
            node.dataset.position = this.dataset.position;
            if (this.parentNode) {
              this.parentNode.appendChild(node);
            }
            ui.refresh(node);
            node.show();
            this.$randomMove(node, 130, 0);
            if (time != void 0) {
              node.fixed = true;
              setTimeout(function() {
                node.delete();
              }, time);
            }
          }
        },
        $givemod(card, player2) {
          this.chessFocus();
          var from = this;
          if (get.itemtype(card) == "cards") {
            for (var i = 0; i < card.length; i++) {
              from.$givemod(card[i], player2);
            }
          } else if (typeof card == "number" && card >= 0) {
            for (var i = 0; i < card; i++) {
              from.$givemod("", player2);
            }
          } else {
            var node;
            if (get.itemtype(card) == "card") {
              node = card.copy("card", "thrown", false);
            } else {
              node = ui.create.div(".card.thrown");
            }
            node.dataset.position = this.dataset.position;
            node.fixed = true;
            node.hide();
            this.parentNode.appendChild(node);
            ui.refresh(node);
            node.show();
            this.$randomMove(node, 130, 0);
            setTimeout(function() {
              lib.element.card.moveTo.call(node, player2);
              setTimeout(function() {
                node.delete();
              }, 200);
            }, 700);
          }
        },
        $throwxy(card, left, top, transform) {
          var node = card.copy("thrown", "thrownhighlight");
          var rect = this.getBoundingClientRect();
          node.style.left = rect.left + 8 + "px";
          node.style.top = rect.top + 8 + "px";
          node.hide();
          node.style.transitionProperty = "left,top,opacity";
          if (transform) {
            node.style.transform = "rotate(" + (Math.random() * 16 - 8) + "deg)";
          }
          ui.arena.appendChild(node);
          ui.refresh(node);
          node.show();
          node.style.left = left;
          node.style.top = top;
          return node;
        },
        $phaseJudge(card) {
          var _a;
          game.addVideo("phaseJudge", this, get.cardInfo(card));
          let cardToThrow;
          if ((_a = card.cards) == null ? void 0 : _a.length) {
            cardToThrow = card.cards[0];
          } else {
            cardToThrow = game.createCard(card.name, "\u865A\u62DF", "");
          }
          const clone = cardToThrow.copy("thrown", this.parentNode).addTempClass("judgestart");
          const player2 = this;
          clone.style.opacity = 0.6;
          clone.style.left = Math.random() * 100 - 50 + ui.chessContainer.chessLeft + ui.chessContainer.offsetWidth / 2 - 52 + "px";
          clone.style.top = Math.random() * 80 - 40 + ui.chessContainer.chessTop + ui.chessContainer.offsetHeight / 2 - 52 - ui.chessContainer.offsetTop + "px";
          game.delay();
          game.linexy([clone.offsetLeft + clone.offsetWidth / 2, clone.offsetTop + clone.offsetHeight / 2, player2.getLeft() + player2.offsetWidth / 2, player2.getTop() + player2.offsetHeight / 2], { opacity: 0.5, dashed: true }, true);
        },
        $randomMove(node, length, rand) {
          if (!this.node.chessthrown) {
            this.node.chessthrown = [];
          }
          var thrown = this.node.chessthrown;
          for (var i = 0; i < thrown.length; i++) {
            if (thrown[i].parentNode != this.parentNode || thrown[i].classList.contains("removing")) {
              thrown.splice(i--, 1);
            }
          }
          thrown.push(node);
          var rect = this.getBoundingClientRect();
          var amax, amin;
          if (rect.left <= 80) {
            if (rect.top <= 80) {
              amin = -90;
              amax = 0;
            } else if (rect.top + rect.height + 80 >= ui.chessContainer.offsetHeight) {
              amin = 0;
              amax = 90;
            } else {
              amin = -90;
              amax = 90;
            }
          } else if (rect.left + rect.width + 80 >= ui.chessContainer.offsetWidth) {
            if (rect.top <= 80) {
              amin = 180;
              amax = 270;
            } else if (rect.top + rect.height + 80 >= ui.chessContainer.offsetHeight) {
              amin = 90;
              amax = 180;
            } else {
              amin = 90;
              amax = 270;
            }
          } else if (rect.top <= 80) {
            amin = 180;
            amax = 360;
          } else if (rect.top + rect.height + 80 >= ui.chessContainer.offsetHeight) {
            amin = 0;
            amax = 180;
          } else {
            var dx = ui.chessContainer.offsetWidth / 2 - (rect.left + rect.width / 2);
            var dy = -ui.chessContainer.offsetHeight / 2 + (rect.top + rect.height / 2);
            var ang = Math.abs(Math.atan(dy / dx)) * 180 / Math.PI;
            if (dx < 0) {
              if (dy > 0) {
                ang = 180 - ang;
              } else {
                ang += 180;
              }
            } else if (dy < 0) {
              ang = 360 - ang;
            }
            amin = ang - 180;
            amax = ang + 180;
          }
          var da = (amax - amin) / (thrown.length * 2);
          if (da > 30 && thrown.length > 1) {
            amin += (da - 30) * thrown.length;
            da = 30;
          }
          for (var i = 0; i < thrown.length; i++) {
            var lengthi = length + Math.random() * rand;
            var ang = amin + da * (2 * i + 1);
            ang *= Math.PI / 180;
            var tx = lengthi * Math.cos(ang);
            var ty = -lengthi * Math.sin(ang);
            if (Math.abs(tx) < 0.1) {
              tx = 0;
            }
            if (Math.abs(ty) < 0.1) {
              ty = 0;
            }
            thrown[i].style.transform = "translate(" + tx + "px," + ty + "px)";
          }
        }
      },
      content: {
        replaceChessPlayer() {
          "step 0";
          if (get.config("additional_player")) {
            if (!event.enemy && !_status.auto && (game.me.isDead() || get.config("single_control"))) {
              event.dialog = ui.create.dialog("\u9009\u62E9\u66FF\u8865\u89D2\u8272", [_status.additionallist.randomGets(parseInt(get.config("choice_number"))), "character"]);
              event.filterButton = function() {
                return true;
              };
              event.player = game.me;
              event.forced = true;
              event.forceDie = true;
              event.custom.replace.confirm = function() {
                event.playername = ui.selected.buttons[0].link;
                event.dialog.close();
                _status.additionallist.remove(event.playername);
                if (ui.confirm) {
                  ui.confirm.close();
                }
                game.resume();
              };
              game.check();
              game.pause();
            } else {
              event.playername = _status.additionallist.randomRemove();
            }
          } else if (!event.enemy && get.config("seat_order") == "\u6307\u5B9A" && !_status.auto && _status.replacelist.length) {
            _status.replacelist.add(event.playername);
            event.dialog = ui.create.dialog("\u9009\u62E9\u66FF\u8865\u89D2\u8272", [_status.replacelist, "character"]);
            event.filterButton = function() {
              return true;
            };
            event.player = game.me;
            event.forced = true;
            event.forceDie = true;
            event.custom.replace.confirm = function() {
              event.playername = ui.selected.buttons[0].link;
              event.dialog.close();
              _status.replacelist.remove(event.playername);
              if (ui.confirm) {
                ui.confirm.close();
              }
              game.resume();
            };
            game.check();
            game.pause();
          } else {
            game.delay();
          }
          if (game.me.isDead()) {
            event.swapNow = true;
          }
          "step 1";
          game.uncheck();
          var player2 = game.addChessPlayer(event.playername, event.enemy);
          game.log(player2, "\u52A0\u5165\u6E38\u620F");
          player2.chessFocus();
          player2.playerfocus(1e3);
          game.delay(2);
          if (event.swapNow && player2.side == game.me.side) {
            game.modeSwapPlayer(player2);
          }
        },
        chooseToMoveChess() {
          "step 0";
          if (!player.movable(0, 1) && !player.movable(0, -1) && !player.movable(1, 0) && !player.movable(-1, 0)) {
            return;
          }
          event.switchToAuto = function() {
            if (ui.movegrids) {
              while (ui.movegrids.length) {
                ui.movegrids.shift().delete();
              }
            }
            var list = [];
            var randomMove = ["moveUp", "moveDown", "moveLeft", "moveRight"];
            var getMove = function(move) {
              switch (move) {
                case "moveUp":
                  return "moveDown";
                case "moveDown":
                  return "moveUp";
                case "moveLeft":
                  return "moveRight";
                case "moveRight":
                  return "moveLeft";
              }
            };
            var dontMove = null;
            for (var iwhile = 0; iwhile < num; iwhile++) {
              if (get.mode() == "tafang" && _status.enemies.includes(player)) {
                var targets2 = [];
                for (var i2 = 0; i2 < ui.chesswidth; i2++) {
                  var tafangdes = ui.chesswidth * (ui.chessheight - 1) + i2;
                  if (!lib.posmap[tafangdes]) {
                    targets2.push(tafangdes);
                  }
                }
                targets2.sort(function(a, b) {
                  return Math.abs(a % ui.chesswidth - player.getXY()[0]) - Math.abs(b % ui.chesswidth - player.getXY()[0]);
                });
                var tafangmoved = false;
                for (var i2 = 0; i2 < targets2.length; i2++) {
                  if (player.moveTowards(targets2[i2].toString())) {
                    tafangmoved = true;
                    break;
                  }
                }
                if (tafangmoved) {
                  event.moved = true;
                }
              } else {
                var targets3 = game.filterPlayer(function(current) {
                  return current.side != player.side && current.isIn();
                });
                targets3.sort(function(a, b) {
                  return get.distance(player, a) - get.distance(player, b);
                });
                while (targets3.length) {
                  var target2 = targets3.shift();
                  var moveTowards = player.moveTowards(target2, [dontMove]);
                  if (moveTowards) {
                    dontMove = getMove(moveTowards);
                    randomMove.remove(dontMove);
                    event.moved = true;
                    break;
                  }
                  if (targets3.length == 0) {
                    if (randomMove.length) {
                      var list = randomMove.slice(0);
                      while (list.length) {
                        var thismove = list.randomRemove();
                        if (player[thismove]()) {
                          event.moved = true;
                          dontMove = getMove(thismove);
                          randomMove.remove(dontMove);
                          break;
                        }
                        if (list.length == 0) {
                          return;
                        }
                      }
                    } else {
                      return;
                    }
                  }
                }
                if (lib.skill._chessmove.ai.result.player(player) <= 0) {
                  break;
                }
              }
            }
          };
          if (event.isMine()) {
            if (event.prompt) {
              event.dialog = ui.create.dialog(event.prompt);
            }
            var resume = function() {
              if (ui.movegrids) {
                while (ui.movegrids.length) {
                  ui.movegrids.shift().delete();
                }
              }
              event.result = { bool: false };
              game.resume();
            };
            if (event.phasing) {
              event.custom.replace.confirm = resume;
            } else {
              event.control = ui.create.control("\u53D6\u6D88", resume);
            }
            game.pause();
            _status.imchoosing = true;
            ui.movegrids = [];
            player.createRangeShadow(num, true);
            for (var i = 0; i < ui.movegrids.length; i++) {
              var grid = ui.movegrids[i];
              if (game.isChessNeighbour(grid, player)) {
                continue;
              }
              for (var j = 0; j < ui.movegrids.length; j++) {
                if (game.isChessNeighbour(grid, ui.movegrids[j])) {
                  break;
                }
              }
              if (j == ui.movegrids.length) {
                grid.remove();
              }
            }
          } else {
            event.switchToAuto();
          }
          "step 1";
          _status.imchoosing = false;
          if (event.moved) {
            game.delay();
            event.result = {
              bool: true,
              move: player.dataset.position
            };
          }
          if (!event.result) {
            event.result = {
              bool: false
            };
          }
          if (event.control) {
            event.control.close();
          }
          if (event.dialog) {
            event.dialog.close();
          }
        }
      }
    },
    game: {
      minskin: true,
      singleHandcard: true,
      chess: true,
      treasures: [],
      obstacles: [],
      initChess() {
        ui.chess.style.height = 148 * ui.chessheight + "px";
        ui.chess.style.width = 148 * ui.chesswidth + "px";
        ui.chessContainer.xmax = Math.max(0, 148 * ui.chesswidth - ui.chessContainer.offsetWidth);
        ui.chessContainer.ymax = Math.max(0, 148 * ui.chessheight - ui.chessContainer.offsetHeight) + 72;
        if (lib.config.show_history == "right") {
          ui.chessContainer.xmax += 50;
        }
        lib.onresize.push(function() {
          ui.chessContainer.xmax = Math.max(0, 148 * ui.chesswidth - ui.chessContainer.offsetWidth);
          ui.chessContainer.ymax = Math.max(0, 148 * ui.chessheight - ui.chessContainer.offsetHeight) + 72;
          if (lib.config.show_history == "right") {
            ui.chessContainer.xmax += 50;
          }
        });
        if (!lib.config.touchscreen) {
          ui.chess.addEventListener("mousedown", function(e) {
            if (Array.isArray(e.path)) {
              for (var i2 = 0; i2 < e.path.length; i2++) {
                var itemtype = get.itemtype(e.path[i2]);
                if (itemtype == "button" || itemtype == "card" || itemtype == "player") {
                  return;
                }
              }
            }
            this._chessdrag = [e, this.parentNode.chessLeft, this.parentNode.chessTop];
          });
          ui.chess.addEventListener("mouseleave", function() {
            this._chessdrag = null;
          });
          ui.chess.addEventListener("mouseup", function() {
            if (this._chessdrag) {
              this._chessdrag = null;
            }
          });
          ui.chess.addEventListener("mousemove", function(e) {
            if (_status.mousedragging) {
              return;
            }
            if (this._chessdrag) {
              ui.chessContainer.move(this._chessdrag[1] - e.x + this._chessdrag[0].x - ui.chessContainer.chessLeft, this._chessdrag[2] - e.y + this._chessdrag[0].y - ui.chessContainer.chessTop);
              _status.clicked = true;
            }
            e.preventDefault();
          });
          ui.chess.addEventListener("wheel", function(e) {
            ui.chessContainer.move(e.deltaX, e.deltaY);
            e.preventDefault();
          });
        } else {
          ui.chess.addEventListener("touchstart", function(e) {
            if (e.touches.length == 1) {
              this._chessdrag = [e, this.parentNode.chessLeft, this.parentNode.chessTop];
            }
          });
          ui.chess.addEventListener("touchend", function() {
            this._chessdrag = null;
          });
          ui.chess.addEventListener("touchmove", function(e) {
            if (_status.mousedragging) {
              return;
            }
            if (this._chessdrag && e.touches.length == 1) {
              ui.chessContainer.move(this._chessdrag[1] - e.touches[0].clientX + this._chessdrag[0].touches[0].clientX - ui.chessContainer.chessLeft, this._chessdrag[2] - e.touches[0].clientY + this._chessdrag[0].touches[0].clientY - ui.chessContainer.chessTop);
              _status.clicked = true;
            }
            e.preventDefault();
          });
        }
        ui.chessscroll1 = ui.create.div(".chessscroll.left", ui.chessContainer);
        ui.chessscroll2 = ui.create.div(".chessscroll.right", ui.chessContainer);
        var chessscroll = function() {
          if (lib.config.touchscreen) {
            return;
          }
          var direction = this.direction;
          var speed = parseInt(get.config("chessscroll_speed"));
          if (!speed) {
            return;
          }
          var interval = setInterval(function() {
            ui.chessContainer.move(speed * direction);
          }, 16);
          _status.chessscrolling = interval;
        };
        var leavescroll = function() {
          if (_status.chessscrolling) {
            clearInterval(_status.chessscrolling);
            delete _status.chessscrolling;
          }
        };
        ui.chessscroll1.direction = -1;
        ui.chessscroll1.addEventListener("mouseenter", chessscroll);
        ui.chessscroll1.addEventListener("mouseleave", leavescroll);
        ui.chessscroll2.direction = 1;
        ui.chessscroll2.addEventListener("mouseenter", chessscroll);
        ui.chessscroll2.addEventListener("mouseleave", leavescroll);
        for (var i = 0; i < ui.chesswidth; i++) {
          for (var j = 0; j < ui.chessheight; j++) {
            var pos = '[data-position="' + (i + j * ui.chesswidth) + '"]';
            ui.chesssheet.sheet.insertRule("#arena.chess #chess>.card" + pos + "{left:" + (22 + i * 148) + "px;top:" + (22 + j * 148) + "px}", 0);
            ui.chesssheet.sheet.insertRule("#arena.chess #chess>.popup" + pos + "{left:" + (19 + i * 148) + "px;top:" + (142 + j * 148) + "px}", 0);
          }
        }
      },
      getVideoName() {
        var str = "\u6218\u68CB" + get.translation(_status.mode) + " - " + _status.friendCount + "v" + _status.enemyCount;
        var name = [get.translation(game.me.name), str];
        return name;
      },
      addChessPlayer(name, enemy, num2, pos, enter = true) {
        if (typeof num2 != "number") {
          num2 = 4;
        }
        var player2 = ui.create.player();
        player2.getId();
        if (enemy == "treasure") {
          player2.addTempClass("judgestart");
          player2.side = null;
          player2.identity = "neutral";
          player2.setIdentity();
          player2.node.identity.dataset.color = "zhong";
          player2.classList.add("treasure");
          player2.node.hp.classList.add("treasure");
          player2.life = 6 + Math.floor(Math.random() * 6);
          game.treasures.add(player2);
        } else {
          player2.addTempClass("start");
          if (enemy) {
            if (get.mode() == "tafang") {
              player2.side = true;
            } else {
              player2.side = !game.me.side;
            }
            player2.setIdentity("enemy");
            player2.identity = "enemy";
          } else {
            if (get.mode() == "tafang") {
              player2.side = false;
            } else {
              player2.side = game.me.side;
            }
            player2.setIdentity("friend");
            player2.identity = "friend";
          }
          player2.node.identity.dataset.color = get.translation(player2.side + "Color");
          game.players.push(player2);
        }
        ui.chess.appendChild(player2);
        if (_status.video || pos && !lib.posmap[pos]) {
          ui.placeChess(player2, pos);
        } else {
          var grids = [];
          var gridnum = ui.chessheight * ui.chesswidth;
          for (var i = 0; i < gridnum; i++) {
            grids.push(i);
          }
          for (var i = 0; i < game.players.length; i++) {
            grids.remove(parseInt(game.players[i].dataset.position));
          }
          for (var i = 0; i < game.obstacles.length; i++) {
            grids.remove(parseInt(game.obstacles[i].dataset.position));
          }
          for (var i = 0; i < game.treasures.length; i++) {
            grids.remove(parseInt(game.treasures[i].dataset.position));
          }
          ui.placeChess(player2, grids.randomGet());
        }
        lib.posmap[player2.dataset.position] = player2;
        game.addVideo("addChessPlayer", null, [name, enemy, num2, player2.dataset.position]);
        player2.init(name);
        if (num2 && !_status.video) {
          player2.directgain(get.cards(num2));
        }
        game.arrangePlayers();
        player2.chessFocus();
        if (game.me && game.me.name) {
          game.setChessInfo();
        } else if (game.players.length) {
          game.setChessInfo(game.players[0]);
        }
        if (enter) {
          game.triggerEnter(player2);
        }
        return player2;
      },
      replaceChessPlayer(name, enemy) {
        var next = game.createEvent("replaceChessPlayer");
        next.playername = name;
        next.enemy = enemy;
        next.setContent("replaceChessPlayer");
      },
      removeTreasure(player2) {
        game.addVideo("removeTreasure", null, player2.dataset.position);
        player2.delete();
        delete lib.posmap[player2.dataset.position];
        game.treasures.remove(player2);
      },
      addObstacle(x, y) {
        if (y !== false) {
          game.addVideo("addObstacle", null, [x, y]);
        }
        var pos;
        if (typeof x == "string") {
          pos = x;
        } else {
          if (x >= ui.chesswidth) {
            x = ui.chesswidth - 1;
          }
          if (y >= ui.chessheight) {
            y = ui.chessheight - 1;
          }
          pos = y * ui.chesswidth + x;
        }
        if (!lib.posmap[pos]) {
          var grid = ui.create.div(".player.minskin.obstacle", ui.chess).addTempClass("start");
          ui.placeChess(grid, pos);
          grid.listen(ui.click.obstacle);
          lib.posmap[pos] = grid;
          game.obstacles.push(grid);
          return grid;
        }
        return null;
      },
      addTempObstacle(x, y, num2) {
        var node = game.addObstacle(x, y);
        if (node) {
          game.colorObstacle(node, "blue");
          node.tempObstacle = num2;
        }
      },
      removeObstacle(pos) {
        if (get.is.div(pos)) {
          pos = pos.dataset.position;
        }
        var node = lib.posmap[pos];
        if (node && game.obstacles.includes(node)) {
          game.addVideo("removeObstacle", null, pos);
          game.obstacles.remove(node);
          delete lib.posmap[pos];
          node.delete();
        }
      },
      moveObstacle(pos, x, y) {
        if (get.is.div(pos)) {
          pos = pos.dataset.position;
        }
        var node = lib.posmap[pos];
        if (node && game.obstacles.includes(node)) {
          pos = parseInt(pos);
          var x2 = pos % ui.chesswidth + x;
          var y2 = Math.floor(pos / ui.chesswidth) + y;
          if (x2 >= ui.chesswidth) {
            x2 = ui.chesswidth - 1;
          }
          if (y2 >= ui.chessheight) {
            y2 = ui.chessheight - 1;
          }
          if (x2 < 0) {
            x2 = 0;
          }
          if (y2 < 0) {
            y2 = 0;
          }
          var pos2 = y2 * ui.chesswidth + x2;
          if (!lib.posmap[pos2]) {
            game.addVideo("moveObstacle", null, [pos, x, y]);
            ui.placeChess(node, pos2);
            delete lib.posmap[pos];
            lib.posmap[pos2] = node;
            return true;
          }
        }
        return false;
      },
      colorObstacle(pos, color) {
        if (get.is.div(pos)) {
          pos = pos.dataset.position;
        }
        var node = lib.posmap[pos];
        if (node && game.obstacles.includes(node)) {
          game.addVideo("colorObstacle", null, [pos, color]);
          node.dataset.obscolor = color;
        }
      },
      addOverDialog(dialog, result2) {
        if (ui.finishGame) {
          ui.finishGame.remove();
        }
        dialog.classList.add("center");
        if (_status.mode != "leader") {
          return;
        }
        if (result2 == "\u6218\u6597\u80DC\u5229") {
          _status.victory = true;
          if (!_status.enterArena) {
            var div = ui.create.div();
            div.innerHTML = "\u83B7\u5F97" + game.reward + "\u91D1";
            dialog.add(div);
            if (_status.challenge && _status.challengeMoney <= game.data.dust) {
              var div2 = ui.create.div();
              div2.style.display = "block";
              div2.innerHTML = "\u62DB\u964D\u6240\u9700\u62DB\u52DF\u4EE4\uFF1A" + _status.challengeMoney + "/" + game.data.dust;
              dialog.add(div2);
            }
            game.changeMoney(game.reward);
            game.saveData();
          }
        } else if (_status.zhaoxiang) {
          var div = ui.create.div();
          div.innerHTML = "\u62DB\u964D" + get.translation(_status.zhaoxiang) + "\u6210\u529F";
          dialog.add(div);
        }
      },
      controlOver() {
        if (_status.mode == "three") {
          ui.create.control("\u518D\u6218", function() {
            game.saveConfig("continue_name_chess", {
              friend: _status.friendBackup,
              enemy: _status.enemyBackup,
              color: _status.color
            });
            game.saveConfig("mode", lib.config.mode);
            localStorage.setItem(lib.configprefix + "directstart", true);
            game.reload();
          });
        }
        ui.create.control("\u8FD4\u56DE", game.reload);
        if (_status.mode != "leader") {
          return;
        }
        if (_status.enterArena) {
          game.data.arena.acted.length = 0;
          if (_status.victory) {
            game.data.arena.win++;
            for (var i = 0; i < game.players.length; i++) {
              if (_status.arenaAdd && _status.arenaAdd.includes(game.players[i].name)) {
                continue;
              }
              if (game.data.arena.dead.includes(game.players[i].name)) {
                game.data.arena.dead.remove(game.players[i].name);
                game.data.arena.acted.push(game.players[i].name);
              }
            }
          }
          game.saveData();
        } else {
          if (_status.challenge && (_status.zhaoxiang || _status.victory)) {
            game.data.challenge = game.getLeaderList();
            game.saveData();
          }
          if (_status.challenge && !_status.zhaoxiang && _status.victory) {
            var money = _status.challengeMoney;
            if (game.data.dust >= money) {
              ui.create.control("\u62DB\u964D" + get.translation(_status.challenge), function() {
                game.data.character.add(_status.challenge);
                game.data.challenge = game.getLeaderList();
                game.changeDust(-money);
                game.reload();
              });
            }
          }
        }
      },
      phaseLoopThree(player2) {
        const next = game.createEvent("phaseLoop");
        next.player = player2;
        next.swap = function(player3) {
          if (player3.side == game.me.side) {
            return game.enemyZhu;
          } else {
            return game.me;
          }
        };
        next.setContent([
          async (event2, trigger2, player3) => {
            if (game.players.includes(event2.player)) {
              lib.onphase.forEach((i) => i());
              const phase = event2.player.phase();
              event2.next.remove(phase);
              let isRoundEnd = false;
              if (lib.onround.every((i) => i(phase, event2.player))) {
                isRoundEnd = _status.roundSkipped;
                if (_status.isRoundFilter) {
                  isRoundEnd = _status.isRoundFilter(phase, event2.player);
                } else if (_status.seatNumSettled) {
                  const seatNum = event2.player.getSeatNum();
                  if (seatNum != 0) {
                    if (get.itemtype(_status.lastPhasedPlayer) != "player" || seatNum < _status.lastPhasedPlayer.getSeatNum()) {
                      isRoundEnd = true;
                    }
                  }
                } else if (event2.player == _status.roundStart) {
                  isRoundEnd = true;
                }
                if (isRoundEnd && _status.globalHistory.some((i) => i.isRound)) {
                  for (let i = 0; i < game.players.length; i++) {
                    game.players[i].classList.remove("acted");
                  }
                  game.log();
                  await event2.trigger("roundEnd");
                }
              }
              event2.next.push(phase);
              player3.classList.add("acted");
              await phase;
            }
            await event2.trigger("phaseOver");
          },
          async (event2, trigger2, player3) => {
            if (player3 != game.friendZhu && player3 != game.enemyZhu) {
              for (let i = 0; i < game.players.length; i++) {
                if (game.players[i].side == player3.side && game.players[i] != game.friendZhu && game.players[i] != game.enemyZhu && game.players[i] != player3 && !game.players[i].classList.contains("acted")) {
                  event2.player = game.players[i];
                  lib.onphase.forEach((i2) => i2());
                  const phase = event2.player.phase();
                  event2.next.remove(phase);
                  let isRoundEnd = false;
                  if (lib.onround.every((i2) => i2(phase, event2.player))) {
                    isRoundEnd = _status.roundSkipped;
                    if (_status.isRoundFilter) {
                      isRoundEnd = _status.isRoundFilter(phase, event2.player);
                    } else if (_status.seatNumSettled) {
                      const seatNum = event2.player.getSeatNum();
                      if (seatNum != 0) {
                        if (get.itemtype(_status.lastPhasedPlayer) != "player" || seatNum < _status.lastPhasedPlayer.getSeatNum()) {
                          isRoundEnd = true;
                        }
                      }
                    } else if (event2.player == _status.roundStart) {
                      isRoundEnd = true;
                    }
                    if (isRoundEnd && _status.globalHistory.some((i2) => i2.isRound)) {
                      for (let i2 = 0; i2 < game.players.length; i2++) {
                        game.players[i2].classList.remove("acted");
                      }
                      game.log();
                      await event2.trigger("roundEnd");
                    }
                  }
                  event2.next.push(phase);
                  event2.player.classList.add("acted");
                  await phase;
                  break;
                }
              }
              await event2.trigger("phaseOver");
            }
          },
          async (event2, trigger2, player3) => {
            let target2 = event2.swap(player3);
            let swap = [], swap2 = [];
            for (let i = 0; i < game.players.length; i++) {
              if (game.players[i].isOut()) {
                continue;
              }
              if (!game.players[i].classList.contains("acted")) {
                if (game.players[i].side == target2.side) {
                  swap.push(game.players[i]);
                } else {
                  swap2.push(game.players[i]);
                }
              }
            }
            if (swap.length == 0) {
              if (swap2.length) {
                target2 = event2.swap(target2);
                swap = swap2;
              } else {
                for (let i = 0; i < game.players.length; i++) {
                  if (game.players[i].isOut()) {
                    continue;
                  }
                  game.players[i].classList.remove("acted");
                }
                delete _status.roundStart;
                event2.redo();
                await game.delay();
                return;
              }
            }
            if (swap.length == 1) {
              event2.directresult = swap[0];
            } else {
              let rand = Math.random();
              const next2 = target2.chooseTarget("\u9009\u62E9\u884C\u52A8\u7684\u89D2\u8272", true, function(card, player4, target22) {
                return target22.side == target2.side && !target22.classList.contains("acted");
              });
              next2._triggered = null;
              next2.includeOut = true;
              next2.ai = function(target22) {
                let num2 = 0;
                if (target22.countCards("j")) {
                  num2 -= 5;
                }
                if (target22 != game.friendZhu && target22 != game.enemyZhu) {
                  for (let i = 0; i < game.players.length; i++) {
                    if (game.players[i] != game.friendZhu && game.players[i] != game.enemyZhu && game.players[i] != target22 && game.players[i].side == target22.side && game.players[i].countCards("j")) {
                      num2 -= 2;
                    }
                  }
                }
                if (rand < 1 / 3) {
                  num2 += 1 / (target22.hp + 1);
                } else if (rand < 2 / 3) {
                  num2 += target22.countCards("h") / 5;
                }
                return num2;
              };
            }
          },
          async (event2, trigger2, player3, result2) => {
            if (event2.directresult) {
              event2.player = event2.directresult;
              delete event2.directresult;
            } else if (result2.bool) {
              event2.player = result2.targets[0];
            }
            event2.goto(0);
          }
        ]);
      },
      phaseLoopOrdered(player2) {
        const next = game.createEvent("phaseLoop");
        next.player = player2;
        next.setContent([
          async (event2, trigger2, player3) => {
            if (!game.hasPlayer((current) => {
              return current.side == player3.side && !current.classList.contains("acted");
            })) {
              let num1 = 0;
              let next2 = null;
              for (let i = 0; i < game.players.length; i++) {
                if (game.players[i].side == player3.side) {
                  game.players[i].classList.remove("acted");
                  num1++;
                } else if (!next2) {
                  next2 = game.players[i];
                }
              }
              if (_status.roundStart && _status.roundStart.side == player3.side) {
                delete _status.roundStart;
              }
              let num2 = game.players.length - num1;
              if (num2 > num1) {
                if (next2.side == game.me.side) {
                  next2 = game.me;
                }
                let str;
                if (num2 - num1 > 1) {
                  str = "\u9009\u62E9\u81F3\u591A" + get.cnNumber(num2 - num1) + "\u4E2A\u5DF2\u65B9\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C";
                } else {
                  str = "\u9009\u62E9\u4E00\u4E2A\u5DF2\u65B9\u89D2\u8272\u6478\u4E00\u5F20\u724C";
                }
                let nevt = player3.chooseTarget(
                  str,
                  function(card, player4, target2) {
                    return target2.side == player4.side;
                  },
                  [1, num2 - num1]
                );
                nevt.ai = function(target2) {
                  return Math.max(1, 10 - target2.countCards("h"));
                };
                nevt.includeOut = true;
                nevt.chessForceAll = true;
              } else {
                await game.delay();
                event2.goto(2);
              }
            } else {
              event2.goto(2);
            }
          },
          async (event2, trigger2, player3, result2) => {
            if (result2.bool) {
              await game.asyncDraw(result2.targets);
            }
          },
          async (event2, trigger2, player3) => {
            if (player3.side == game.me.side) {
              player3 = game.me;
            }
            if (player3.isDead()) {
              for (let i = 0; i < game.players.length; i++) {
                if (game.players[i].side == player3.side) {
                  player3 = game.players[i];
                }
              }
            }
            const players = game.filterPlayer(function(current) {
              return player3.side == current.side && !current.classList.contains("acted");
            });
            if (players.length > 1) {
              const nevt = player3.chooseTarget(
                "\u9009\u62E9\u4E0B\u4E00\u4E2A\u884C\u52A8\u7684\u89D2\u8272",
                function(card, player4, target2) {
                  return target2.side == player4.side && !target2.classList.contains("acted");
                },
                true
              );
              nevt.chessForceAll = true;
              nevt.includeOut = true;
              nevt.ai = function(target2) {
                var nj = target2.countCards("j");
                if (nj) {
                  return -nj;
                }
                return Math.max(0, 10 - target2.hp);
              };
            } else if (players.length) {
              event2.decided = players[0];
            } else {
              event2.player = game.findPlayer((current) => {
                return current.side != player3.side;
              });
              event2.goto(0);
            }
          },
          async (event2, trigger2, player3, result2) => {
            if (event2.decided) {
              event2.justacted = event2.decided;
              delete event2.decided;
            } else {
              event2.justacted = result2.targets[0];
            }
            if (game.players.includes(event2.justacted)) {
              lib.onphase.forEach((i) => i());
              const phase = event2.justacted.phase();
              event2.next.remove(phase);
              let isRoundEnd = false;
              if (lib.onround.every((i) => i(phase, event2.justacted))) {
                isRoundEnd = _status.roundSkipped;
                if (_status.isRoundFilter) {
                  isRoundEnd = _status.isRoundFilter(phase, event2.justacted);
                } else if (_status.seatNumSettled) {
                  const seatNum = event2.justacted.getSeatNum();
                  if (seatNum != 0) {
                    if (get.itemtype(_status.lastPhasedPlayer) != "player" || seatNum < _status.lastPhasedPlayer.getSeatNum()) {
                      isRoundEnd = true;
                    }
                  }
                } else if (event2.justacted == _status.roundStart) {
                  isRoundEnd = true;
                }
                if (isRoundEnd && _status.globalHistory.some((i) => i.isRound)) {
                  game.log();
                  await event2.trigger("roundEnd");
                }
              }
              event2.next.push(phase);
              event2.justacted.classList.add("acted");
              await phase;
            }
            await event2.trigger("phaseOver");
          },
          async (event2, trigger2, player3) => {
            event2.goto(0);
            for (let i2 = 0; i2 < game.players.length; i2++) {
              if (game.players[i2].side != event2.justacted.side) {
                event2.player = game.players[i2];
                break;
              }
            }
            if (Math.random() < parseFloat(get.config("chess_treasure"))) {
              let list = [];
              for (let i2 = 0; i2 < game.treasures.length; i2++) {
                list.push(game.treasures[i2].name);
              }
              if (list.length < lib.treasurelist.length) {
                let name = Array.prototype.randomGet.apply(lib.treasurelist, list);
                let treasure = game.addChessPlayer(name, "treasure", 0);
                treasure.playerfocus(1500);
                if (lib.config.animation && !lib.config.low_performance) {
                  setTimeout(function() {
                    treasure.$rare2();
                  }, 500);
                }
                await game.delay(3);
              }
            }
            for (var i = 0; i < game.treasures.length; i++) {
              game.treasures[i].life--;
              if (game.treasures[i].life <= 0) {
                game.removeTreasure(game.treasures[i--]);
              }
            }
          }
        ]);
      },
      isChessNeighbour(a, b) {
        if (a && a.dataset) {
          a = a.dataset.position;
        }
        if (b && b.dataset) {
          b = b.dataset.position;
        }
        var ax = a % ui.chesswidth;
        var ay = Math.floor(a / ui.chesswidth);
        var bx = b % ui.chesswidth;
        var by = Math.floor(b / ui.chesswidth);
        if (ax == bx && Math.abs(ay - by) == 1) {
          return true;
        }
        if (ay == by && Math.abs(ax - bx) == 1) {
          return true;
        }
        return false;
      },
      draw2(func) {
        lib.canvasUpdates2.push(func);
        if (!lib.status.canvas2) {
          lib.status.canvas2 = true;
          game.update(game.updateCanvas2);
        }
      },
      updateCanvas2(time) {
        if (lib.canvasUpdates2.length === 0) {
          lib.status.canvas2 = false;
          return false;
        }
        ui.canvas2.width = ui.chess.offsetWidth;
        ui.canvas2.height = ui.chess.offsetHeight;
        ui.canvas2.style.left = 0;
        ui.canvas2.style.top = 0;
        var ctx = ui.ctx2;
        ctx.shadowBlur = 5;
        ctx.shadowColor = "rgba(0,0,0,0.3)";
        ctx.fillStyle = "white";
        ctx.strokeStyle = "white";
        ctx.lineWidth = 3;
        ctx.save();
        for (var i = 0; i < lib.canvasUpdates2.length; i++) {
          ctx.restore();
          ctx.save();
          var update = lib.canvasUpdates2[i];
          if (!update.starttime) {
            update.starttime = time;
          }
          if (update(time - update.starttime, ctx) === false) {
            lib.canvasUpdates2.splice(i--, 1);
          }
        }
      },
      setChessInfo(p) {
        if (!p) {
          if (ui.phasequeue && ui.phasequeue.length) {
            p = ui.phasequeue[0].link;
          } else {
            p = game.me;
          }
        }
        ui.chessinfo.firstChild.innerHTML = "";
        ui.phasequeue = [];
        for (var i = 0; i < game.players.length; i++) {
          var node = ui.create.div(".avatar", ui.chessinfo.firstChild);
          node.style.backgroundImage = p.isUnseen() ? `url(${lib.assetURL}/image/character/hidden_image.jpg)` : p.node.avatar.style.backgroundImage;
          node.link = p;
          node.listen(ui.click.chessInfo);
          lib.setIntro(node);
          node.linkplayer = true;
          p.instance = node;
          if (_status.currentPhase == p) {
            node.classList.add("glow2");
          }
          ui.phasequeue.push(node);
          p = p.next;
        }
      },
      initLeaderSave(save) {
        game.save(save, {
          money: 300,
          dust: 0,
          legend: 0,
          character: []
        });
      },
      leaderView() {
        var next = game.createEvent("leaderView", false);
        next.setContent(function() {
          "step 0";
          var save = get.config("chess_leader_save");
          if (!save) {
            save = "save1";
          }
          if (!lib.storage[save]) {
            game.initLeaderSave(save);
          }
          game.data = lib.storage[save];
          ui.wuxie.hide();
          ui.auto.hide();
          ui.money = ui.create.div(ui.window);
          lib.setIntro(ui.money, function(uiintro) {
            uiintro.add('<span style="font-family:xinwei">' + game.data.money + "\u91D1\u5E01");
            uiintro.addText("\u901A\u8FC7\u6218\u6597\u6216\u7ADE\u6280\u573A\u53EF\u83B7\u5F97\u91D1\u5E01\u3002\u82B1\u8D39100\u91D1\u5E01\u53EF\u62DB\u52DF3\u540D\u968F\u673A\u6B66\u5C06\uFF1B\u82B1\u8D39150\u91D1\u5E01\u53EF\u53C2\u52A0\u4E00\u6B21\u7ADE\u6280\u573A");
            uiintro.add('<span style="font-family:xinwei">' + game.data.dust + "\u62DB\u52DF\u4EE4");
            uiintro.addText("\u901A\u8FC7\u9063\u8FD4\u6B66\u5C06\u6216\u7ADE\u6280\u573A\u53EF\u83B7\u5F97\u62DB\u52DF\u4EE4\u3002\u6311\u6218\u6B66\u5C06\u6210\u529F\u540E\u53EF\u901A\u8FC7\u62DB\u52DF\u4EE4\u62DB\u52DF\u8BE5\u6B66\u5C06\uFF0C\u666E\u901A/\u7A00\u6709/\u53F2\u8BD7/\u4F20\u8BF4\u6B66\u5C06\u5206\u522B\u82B1\u8D3940/100/400/1600\u62DB\u52DF\u4EE4");
          });
          ui.money.innerHTML = "<span>\u2691</span><span>" + game.data.dust + "</span><span>\u3264</span><span>" + game.data.money + "</span>";
          ui.money.style.top = "auto";
          ui.money.style.left = "auto";
          ui.money.style.right = "20px";
          ui.money.style.bottom = "15px";
          ui.money.childNodes[0].style.color = "rgb(111, 198, 255)";
          ui.money.childNodes[1].style.fontFamily = "huangcao";
          ui.money.childNodes[1].style.marginRight = "10px";
          ui.money.childNodes[2].style.color = "#FFE600";
          ui.money.childNodes[3].style.fontFamily = "huangcao";
          ui.money.style.letterSpacing = "4px";
          if (get.config("chess_leader_allcharacter")) {
            for (var i in lib.rank) {
              if (Array.isArray(lib.rank[i])) {
                for (var j = 0; j < lib.rank[i].length; j++) {
                  if (!lib.character[lib.rank[i][j]]) {
                    lib.rank[i].splice(j--, 1);
                  }
                }
              }
            }
            for (var i in lib.rank.rarity) {
              if (Array.isArray(lib.rank.rarity[i])) {
                for (var j = 0; j < lib.rank.rarity[i].length; j++) {
                  if (!lib.character[lib.rank.rarity[i][j]]) {
                    lib.rank.rarity[i].splice(j--, 1);
                  }
                }
              }
            }
          } else {
            var list = get.gainableCharacters().filter(function(i2) {
              return i2.indexOf("leader_") != 0;
            });
            list.randomSort();
            for (var i in lib.rank.rarity) {
              if (Array.isArray(lib.rank.rarity[i])) {
                for (var j = 0; j < lib.rank.rarity[i].length; j++) {
                  if (!list.includes(lib.rank.rarity[i][j]) || !lib.character[lib.rank.rarity[i][j]]) {
                    lib.rank.rarity[i].splice(j--, 1);
                  }
                }
              }
            }
            for (var i in lib.rank) {
              if (Array.isArray(lib.rank[i])) {
                for (var j = 0; j < lib.rank[i].length; j++) {
                  if (!list.includes(lib.rank[i][j])) {
                    lib.rank[i].splice(j--, 1);
                  }
                }
              }
            }
          }
          "step 1";
          lib.rank.all = lib.rank.s.concat(lib.rank.ap).concat(lib.rank.a).concat(lib.rank.am).concat(lib.rank.bp).concat(lib.rank.b).concat(lib.rank.bm).concat(lib.rank.c).concat(lib.rank.d);
          lib.rank.rarity.common = [];
          for (var i = 0; i < lib.rank.all.length; i++) {
            if (!lib.rank.rarity.legend.includes(lib.rank.all[i]) && !lib.rank.rarity.epic.includes(lib.rank.all[i]) && !lib.rank.rarity.rare.includes(lib.rank.all[i])) {
              lib.rank.rarity.common.push(lib.rank.all[i]);
            }
          }
          ui.control.style.transition = "all 0s";
          if (get.is.phoneLayout()) {
            ui.control.style.top = "calc(100% - 80px)";
          } else {
            ui.control.style.top = "calc(100% - 70px)";
          }
          var cardNode = function(i2, name, load) {
            var node2 = ui.create.player(ui.window);
            node2.style.transition = "all 0.7s";
            node2.style.opacity = 0;
            node2.style.zIndex = 4;
            node2.classList.add("pointerdiv");
            var kaibao = false;
            if (!name || typeof i2 == "string") {
              if (!name) {
                name = game.getLeaderCharacter();
                event.cardnodes.push(node2);
              } else {
                node2.classList.add("minskin");
              }
              kaibao = true;
              node2.style.left = "calc(50% - 75px)";
              node2.style.top = "calc(50% - 90px)";
              ui.refresh(node2);
            } else if (!load) {
              node2.style.transform = "perspective(1200px) rotateY(180deg) translate(0,-200px)";
            }
            node2.name = name;
            if (!load) {
              switch (i2) {
                case 0: {
                  node2.style.left = "calc(50% - 75px)";
                  node2.style.top = "calc(25% - 90px)";
                  break;
                }
                case 1: {
                  node2.style.left = "calc(30% - 90px)";
                  node2.style.top = "calc(75% - 90px)";
                  break;
                }
                case 2: {
                  node2.style.left = "calc(70% - 60px)";
                  node2.style.top = "calc(75% - 90px)";
                  break;
                }
                case "51": {
                  node2.style.left = "calc(50% - 60px)";
                  node2.style.top = "calc(25% - 75px)";
                  break;
                }
                case "52": {
                  node2.style.left = "calc(35% - 55px)";
                  node2.style.top = "calc(75% - 25px)";
                  break;
                }
                case "53": {
                  node2.style.left = "calc(65% - 65px)";
                  node2.style.top = "calc(75% - 25px)";
                  break;
                }
                case "54": {
                  node2.style.left = "calc(25% - 75px)";
                  node2.style.top = "calc(50% - 70px)";
                  break;
                }
                case "55": {
                  node2.style.left = "calc(75% - 45px)";
                  node2.style.top = "calc(50% - 70px)";
                  break;
                }
              }
              if (!kaibao) {
                node2.style.top = "calc(50% - 180px)";
                ui.refresh(node2);
              }
              node2.style.opacity = 1;
            }
            node2.node.count.remove();
            node2.node.marks.remove();
            var rarity = game.getRarity(name);
            if (rarity != "common") {
              node2.rarity = rarity;
              node2.node.intro.style.left = "14px";
              if (node2.classList.contains("minskin")) {
                node2.node.intro.style.top = "84px";
              } else {
                node2.node.intro.style.top = "145px";
              }
              node2.node.intro.style.fontSize = "20px";
              node2.node.intro.style.fontFamily = "yuanli";
              switch (rarity) {
                case "rare":
                  node2.node.intro.dataset.nature = "thunderm";
                  break;
                case "epic":
                  node2.node.intro.dataset.nature = "metalm";
                  break;
                case "legend":
                  node2.node.intro.dataset.nature = "orangem";
                  break;
              }
            }
            if (kaibao) {
              node2.node.avatar.style.display = "none";
              node2.style.transform = "perspective(1200px) rotateY(180deg) translateX(0)";
              if (typeof i2 == "string") {
                node2.listen(event.turnCard2);
              } else {
                node2.listen(turnCard);
                if (!game.data.character.includes(name)) {
                  game.data.character.push(name);
                  if (game.data.challenge.includes(name)) {
                    game.data.challenge = game.getLeaderList();
                    game.saveData();
                  }
                  var button = ui.create.button(name, "character");
                  button.classList.add("glow2");
                  dialog1.content.lastChild.insertBefore(button, dialog1.content.lastChild.firstChild);
                  dialog1.buttons.push(button);
                  fixButton(button);
                  button.area = "character";
                } else {
                  switch (rarity) {
                    case "common":
                      game.data.dust += 10;
                      break;
                    case "rare":
                      game.data.dust += 30;
                      break;
                    case "epic":
                      game.data.dust += 150;
                      break;
                    case "legend":
                      game.data.dust += 600;
                      break;
                  }
                }
              }
            } else {
              node2.style.transform = "";
            }
            return node2;
          };
          event.cardNode = cardNode;
          if (game.data.arena) {
            ui.money.style.display = "none";
            _status.enterArena = true;
            return;
          }
          var groupSort = function(name) {
            if (lib.character[name][1] == "wei") {
              return 0;
            }
            if (lib.character[name][1] == "shu") {
              return 1;
            }
            if (lib.character[name][1] == "wu") {
              return 2;
            }
            if (lib.character[name][1] == "qun") {
              return 3;
            }
            if (lib.character[name][1] == "key") {
              return 4;
            }
          };
          game.data.character = game.data.character.filter(function(i2) {
            return get.is.object(lib.character[i2]);
          });
          game.data.character.sort(function(a, b) {
            var del = groupSort(a) - groupSort(b);
            if (del != 0) {
              return del;
            }
            var aa = a, bb = b;
            if (a.indexOf("_") != -1) {
              a = a.slice(a.indexOf("_") + 1);
            }
            if (b.indexOf("_") != -1) {
              b = b.slice(b.indexOf("_") + 1);
            }
            if (a != b) {
              return a > b ? 1 : -1;
            }
            return aa > bb ? 1 : -1;
          });
          if (game.data.character.length == 0 || !game.data.challenge) {
            game.data.character = lib.rank.rarity.common.randomGets(3);
            game.data.challenge = game.getLeaderList();
            game.saveData();
          }
          var fixButton = function(button) {
            var rarity = game.getRarity(button.link);
            if (rarity != "common") {
              var intro = button.node.intro;
              intro.classList.add("showintro");
              intro.style.fontFamily = "yuanli";
              intro.style.fontSize = "20px";
              intro.style.top = "82px";
              intro.style.left = "2px";
              switch (rarity) {
                case "rare":
                  intro.dataset.nature = "thunderm";
                  break;
                case "epic":
                  intro.dataset.nature = "metalm";
                  break;
                case "legend":
                  intro.dataset.nature = "orangem";
                  break;
              }
              intro.innerHTML = get.translation(rarity);
            }
          };
          game.leaderLord = ["leader_caocao", "leader_liubei", "leader_sunquan", "leader_yuri"];
          var dialog1 = ui.create.dialog("\u9009\u62E9\u541B\u4E3B", "hidden");
          event.dialog1 = dialog1;
          dialog1.classList.add("fullheight");
          dialog1.classList.add("halfleft");
          dialog1.classList.add("fixed");
          dialog1.classList.add("pointerbutton");
          dialog1.add([game.leaderLord, "character"]);
          var i;
          for (i = 0; i < dialog1.buttons.length; i++) {
            dialog1.buttons[i].area = "lord";
          }
          var j = i;
          dialog1.add("\u9009\u62E9\u6B66\u5C06");
          var getCapt = function(str) {
            if (str.indexOf("_") == -1) {
              return str[0];
            }
            return str[str.indexOf("_") + 1];
          };
          var clickCapt = function(e) {
            if (_status.dragged) {
              return;
            }
            if (this.classList.contains("thundertext")) {
              dialog1.currentcapt = null;
              dialog1.currentcaptnode = null;
              this.classList.remove("thundertext");
              for (var i2 = 0; i2 < dialog1.buttons.length; i2++) {
                dialog1.buttons[i2].style.display = "";
              }
            } else {
              if (dialog1.currentcaptnode) {
                dialog1.currentcaptnode.classList.remove("thundertext");
              }
              dialog1.currentcapt = this.link;
              dialog1.currentcaptnode = this;
              this.classList.add("thundertext");
              for (var i2 = 0; i2 < dialog1.buttons.length; i2++) {
                if (dialog1.buttons[i2].area != "character") {
                  continue;
                }
                if (getCapt(dialog1.buttons[i2].link) != dialog1.currentcapt) {
                  dialog1.buttons[i2].style.display = "none";
                } else {
                  dialog1.buttons[i2].style.display = "";
                }
              }
            }
            e.stopPropagation();
          };
          var captnode = ui.create.div(".caption");
          var initcapt = function() {
            var namecapt = [];
            for (var i2 = 0; i2 < game.data.character.length; i2++) {
              var ii = game.data.character[i2];
              if (namecapt.indexOf(getCapt(ii)) == -1) {
                namecapt.push(getCapt(ii));
              }
            }
            namecapt.sort(function(a, b) {
              return a > b ? 1 : -1;
            });
            captnode.innerHTML = "";
            for (i2 = 0; i2 < namecapt.length; i2++) {
              var span = document.createElement("span");
              span.innerHTML = " " + namecapt[i2].toUpperCase() + " ";
              span.link = namecapt[i2];
              span.addEventListener(lib.config.touchscreen ? "touchend" : "click", clickCapt);
              captnode.appendChild(span);
            }
            if (game.data.character.length <= 15) {
              captnode.style.display = "none";
            } else {
              captnode.style.display = "";
            }
          };
          initcapt();
          dialog1.captnode = captnode;
          dialog1.add(captnode);
          dialog1.add([game.data.character, "character"]);
          for (i = j; i < dialog1.buttons.length; i++) {
            dialog1.buttons[i].area = "character";
            fixButton(dialog1.buttons[i]);
          }
          dialog1.open();
          var dialog2 = ui.create.dialog("\u6218\u6597\u96BE\u5EA6", "hidden");
          event.dialog2 = dialog2;
          dialog2.classList.add("fullheight");
          dialog2.classList.add("halfright");
          dialog2.classList.add("fixed");
          dialog2.classList.add("pointerbutton");
          dialog2.add([
            [
              ["", "", "leader_easy"],
              ["", "", "leader_medium"],
              ["", "", "leader_hard"]
            ],
            "vcard"
          ]);
          dialog2.add("\u654C\u65B9\u4EBA\u6570");
          dialog2.add([
            [
              ["", "", "leader_2"],
              ["", "", "leader_3"],
              ["", "", "leader_5"],
              ["", "", "leader_8"]
            ],
            "vcard"
          ]);
          for (i = 0; i < dialog2.buttons.length; i++) {
            dialog2.buttons[i].className = "menubutton large pointerdiv";
            dialog2.buttons[i].innerHTML = dialog2.buttons[i].node.background.innerHTML;
            dialog2.buttons[i].style.position = "relative";
            dialog2.buttons[i].style.fontSize = "";
            dialog2.buttons[i].style.color = "";
            dialog2.buttons[i].style.textShadow = "";
            dialog2.buttons[i]._nopup = true;
            dialog2.buttons[i].style.marginLeft = "4px";
            dialog2.buttons[i].style.marginRight = "4px";
            if (i < 3) {
              dialog2.buttons[i].area = "difficulty";
            } else {
              dialog2.buttons[i].area = "number";
            }
          }
          dialog2.add("\u6311\u6218\u6B66\u5C06");
          dialog2.add([game.data.challenge, "character"]);
          for (; i < dialog2.buttons.length; i++) {
            dialog2.buttons[i].area = "challenge";
            fixButton(dialog2.buttons[i]);
          }
          dialog2.open();
          dialog1.classList.remove("hidden");
          var selected = {
            lord: [],
            character: [],
            difficulty: [],
            number: [],
            challenge: []
          };
          var clearSelected = function() {
            for (var i2 = 0; i2 < dialog1.buttons.length; i2++) {
              dialog1.buttons[i2].classList.remove("unselectable");
              dialog1.buttons[i2].classList.remove("selected");
            }
            for (var i2 = 0; i2 < dialog2.buttons.length; i2++) {
              dialog2.buttons[i2].classList.remove("unselectable");
              dialog2.buttons[i2].classList.remove("selected");
            }
            for (var j2 in selected) {
              selected[j2].length = 0;
            }
            event.removeCharacter.classList.add("disabled");
          };
          event.enterArena = ui.create.control("\u7ADE\u6280\u573A", "nozoom", function() {
            if (game.data.money < 150 && !game.data._arena) {
              return;
            }
            if (_status.qianfan || _status.kaibao) {
              return;
            }
            if (!game.data._arena) {
              game.changeMoney(-150);
            }
            _status.enterArena = true;
            game.resume();
          });
          var turnCard = function() {
            if (this.turned) {
              return;
            }
            _status.chessclicked = true;
            this.turned = true;
            var node2 = this;
            node2.style.transition = "all ease-in 0.3s";
            node2.style.transform = "perspective(1200px) rotateY(270deg) translateX(150px)";
            var onEnd = function() {
              game.minskin = false;
              node2.init(node2.name);
              game.minskin = true;
              node2.node.avatar.style.display = "";
              if (node2.rarity) {
                node2.node.intro.innerHTML = get.translation(node2.rarity);
                node2.node.intro.classList.add("showintro");
              }
              node2.classList.add("playerflip");
              node2.style.transform = "none";
              node2.style.transition = "";
              if (lib.config.animation && !lib.config.low_performance) {
                setTimeout(function() {
                  switch (game.getRarity(node2.name)) {
                    case "rare":
                      node2.$rare();
                      break;
                    case "epic":
                      node2.$epic();
                      break;
                    case "legend":
                      node2.$legend();
                      break;
                  }
                }, 150);
              }
            };
            node2.listenTransition(onEnd);
          };
          var zhaomu2 = function() {
            if (_status.qianfan || _status.kaibao) {
              return;
            }
            if (game.data.money < 100) {
              return;
            }
            _status.chessclicked = true;
            ui.arena.classList.add("leaderhide");
            ui.arena.classList.add("leadercontrol");
            ui.money.hide();
            _status.kaibao = true;
            event.cardnodes = [];
            setTimeout(function() {
              event.cardnodes.push(cardNode(0));
              setTimeout(function() {
                event.cardnodes.push(cardNode(1));
                setTimeout(function() {
                  event.cardnodes.push(cardNode(2));
                  ui.money.childNodes[1].innerHTML = game.data.dust;
                  game.changeMoney(-100);
                  if (game.data.character.length > 3 && selected.character.length) {
                    event.removeCharacter.addTempClass("controlpressdownx", 500);
                    event.removeCharacter.classList.remove("disabled");
                  }
                  if (game.data.money < 150 && !game.data._arena) {
                    event.enterArena.classList.add("disabled");
                  } else {
                    event.enterArena.addTempClass("controlpressdownx", 500);
                    event.enterArena.classList.remove("disabled");
                  }
                  if (game.data.money < 100) {
                    event.addCharacter.classList.add("disabled");
                  } else {
                    event.addCharacter.addTempClass("controlpressdownx", 500);
                    event.addCharacter.classList.remove("disabled");
                  }
                  initcapt();
                }, 200);
              }, 200);
            }, 500);
          };
          event.addCharacter = ui.create.control("\u62DB\u52DF", "nozoom", zhaomu2);
          if (game.data.money < 150 && !game.data._arena) {
            event.enterArena.classList.add("disabled");
          }
          if (game.data.money < 100) {
            event.addCharacter.classList.add("disabled");
          }
          var qianfan = function() {
            if (_status.kaibao) {
              return;
            }
            if (game.data.character.length <= 3) {
              return;
            }
            if (!selected.character.length) {
              return;
            }
            var current = selected.character.slice(0);
            clearSelected();
            var maxq = game.data.character.length - 3;
            if (current.length <= maxq) {
              for (var i2 = 0; i2 < current.length; i2++) {
                current[i2].classList.add("selected");
                selected.character.push(current[i2]);
              }
            }
            for (var i2 = 0; i2 < dialog1.buttons.length; i2++) {
              if (dialog1.buttons[i2].area != "character" || maxq == current.length) {
                dialog1.buttons[i2].classList.add("unselectable");
              }
            }
            for (var i2 = 0; i2 < dialog2.buttons.length; i2++) {
              dialog2.buttons[i2].classList.add("unselectable");
            }
            if (!selected.character.length) {
              alert("\u81F3\u5C11\u9700\u8981\u4FDD\u75593\u540D\u6B66\u5C06");
              return;
            }
            var translation = get.translation(selected.character[0].link);
            for (var i2 = 1; i2 < selected.character.length; i2++) {
              translation += "\u3001" + get.translation(selected.character[i2].link);
            }
            var dust = 0;
            for (var i2 = 0; i2 < selected.character.length; i2++) {
              var node2 = selected.character[i2];
              var rarity = game.getRarity(node2.link);
              switch (rarity) {
                case "common":
                  dust += 5;
                  break;
                case "rare":
                  dust += 20;
                  break;
                case "epic":
                  dust += 100;
                  break;
                case "legend":
                  dust += 400;
                  break;
              }
            }
            if (confirm(translation + "\u5C06\u88AB\u9063\u8FD4\uFF0C\u4E00\u5171\u5C06\u83B7\u5F97" + dust + "\u4E2A\u62DB\u52DF\u4EE4\u3002\u662F\u5426\u786E\u5B9A\u9063\u8FD4\uFF1F")) {
              for (var i2 = 0; i2 < selected.character.length; i2++) {
                var node2 = selected.character[i2];
                var rarity = game.getRarity(node2.link);
                switch (rarity) {
                  case "common":
                    game.changeDust(5);
                    break;
                  case "rare":
                    game.changeDust(20);
                    break;
                  case "epic":
                    game.changeDust(100);
                    break;
                  case "legend":
                    game.changeDust(400);
                    break;
                }
                game.data.character.remove(node2.link);
                game.saveData();
                if (game.data.money >= 100) {
                  event.addCharacter.addTempClass("controlpressdownx", 500);
                  event.addCharacter.classList.remove("disabled");
                }
                if (game.data.money >= 150) {
                  event.enterArena.addTempClass("controlpressdownx", 500);
                  event.enterArena.classList.remove("disabled");
                }
                node2.delete();
                dialog1.buttons.remove(node2);
              }
              initcapt();
            }
          };
          event.removeCharacter = ui.create.control("\u9063\u8FD4", "nozoom", qianfan);
          event.removeCharacter.classList.add("disabled");
          event.fight = ui.create.control("\u5F00\u59CB\u6218\u6597", "nozoom", function() {
            if (_status.kaibao || _status.qianfan) {
              return;
            }
            if (selected.challenge.length) {
              var cname = selected.challenge[0].link;
              var rarity = game.getRarity(cname);
              switch (rarity) {
                case "common":
                  rarity = 40;
                  break;
                case "rare":
                  rarity = 100;
                  break;
                case "epic":
                  rarity = 400;
                  break;
                case "legend":
                  rarity = 1600;
                  break;
              }
              if (!confirm("\u5373\u5C06\u6311\u6218" + get.translation(cname) + "\uFF0C\u6218\u6597\u80DC\u5229\u540E\u53EF\u6D88\u8017" + rarity + "\u62DB\u52DF\u4EE4\u62DB\u52DF\u8BE5\u6B66\u5C06\uFF0C\u65E0\u8BBA\u662F\u5426\u62DB\u52DF\uFF0C\u6311\u6218\u5217\u8868\u5C06\u88AB\u5237\u65B0\u3002\u662F\u5426\u7EE7\u7EED\uFF1F")) {
                return;
              }
            }
            _status.enemylist = [];
            _status.mylist = [];
            if (selected.lord.length) {
              _status.mylist.push(selected.lord[0].link);
              _status.lord = selected.lord[0].link;
            }
            if (selected.character.length) {
              for (var i2 = 0; i2 < selected.character.length; i2++) {
                _status.mylist.push(selected.character[i2].link);
              }
            } else {
              _status.mylist = _status.mylist.concat(game.data.character.randomGets(_status.lord ? 2 : 3));
            }
            var difficulty;
            if (selected.challenge.length) {
              _status.challenge = selected.challenge[0].link;
              _status.enemylist.push(_status.challenge);
              switch (game.getRarity(_status.challenge)) {
                case "common":
                  _status.challengeMoney = 40;
                  break;
                case "rare":
                  _status.challengeMoney = 100;
                  break;
                case "epic":
                  _status.challengeMoney = 400;
                  break;
                case "legend":
                  _status.challengeMoney = 1600;
                  break;
              }
              var rank = get.rank(_status.challenge);
              var total = Math.max(2, _status.mylist.length - 1);
              var list2;
              switch (rank) {
                case "s":
                  list2 = lib.rank.ap;
                  break;
                case "ap":
                  list2 = lib.rank.s.concat(lib.rank.a);
                  break;
                case "a":
                  list2 = lib.rank.ap.concat(lib.rank.am);
                  break;
                case "am":
                  list2 = lib.rank.a.concat(lib.rank.bp);
                  break;
                case "bp":
                  list2 = lib.rank.am.concat(lib.rank.b);
                  break;
                case "b":
                  list2 = lib.rank.bp.concat(lib.rank.bm);
                  break;
                case "bm":
                  list2 = lib.rank.b.concat(lib.rank.c);
                  break;
                case "c":
                  list2 = lib.rank.bm.concat(lib.rank.d);
                  break;
                case "d":
                  list2 = lib.rank.c;
                  break;
              }
              for (var i2 = 0; i2 < total; i2++) {
                if (Math.random() < 0.7) {
                  _status.enemylist.push(Array.prototype.randomGet.apply(lib.rank[rank], _status.enemylist.concat(_status.mylist)));
                } else {
                  _status.enemylist.push(Array.prototype.randomGet.apply(list2, _status.enemylist.concat(_status.mylist)));
                }
              }
            } else {
              var number, list2;
              if (selected.difficulty.length) {
                difficulty = selected.difficulty[0].link[2];
              } else {
                difficulty = "leader_easy";
              }
              _status.difficulty = difficulty;
              if (selected.number.length) {
                number = selected.number[0].link[2];
                number = parseInt(number[number.length - 1]);
              } else {
                number = 3;
              }
              switch (difficulty) {
                case "leader_easy":
                  list2 = lib.rank.d.concat(lib.rank.c).concat(lib.rank.bm);
                  break;
                case "leader_medium":
                  list2 = lib.rank.b.concat(lib.rank.bp).concat(lib.rank.am);
                  break;
                case "leader_hard":
                  list2 = lib.rank.a.concat(lib.rank.ap).concat(lib.rank.s).concat(lib.rank.am.randomGets(Math.floor(lib.rank.am.length / 2)));
                  break;
              }
              for (var i2 = 0; i2 < lib.hiddenCharacters.length; i2++) {
                if (list2.length <= number) {
                  break;
                }
                list2.remove(lib.hiddenCharacters[i2]);
              }
              for (var i2 = 0; i2 < _status.mylist.length; i2++) {
                list2.remove(_status.mylist[i2]);
              }
              _status.enemylist = list2.randomGets(number);
            }
            var numdel = _status.enemylist.length - _status.mylist.length;
            var reward = 0;
            for (var i2 = 0; i2 < _status.enemylist.length; i2++) {
              switch (get.rank(_status.enemylist[i2])) {
                case "s":
                  reward += 50;
                  break;
                case "ap":
                  reward += 40;
                  break;
                case "a":
                  reward += 32;
                  break;
                case "am":
                  reward += 25;
                  break;
                case "bp":
                  reward += 19;
                  break;
                case "b":
                  reward += 14;
                  break;
                case "bm":
                  reward += 10;
                  break;
                case "c":
                  reward += 7;
                  break;
                case "d":
                  reward += 5;
                  break;
              }
            }
            if (numdel > 0) {
              switch (difficulty) {
                case "leader_easy":
                  reward += 10 * numdel;
                  break;
                case "leader_medium":
                  reward += 20 * numdel;
                  break;
                case "leader_hard":
                  reward += 40 * numdel;
                  break;
              }
            }
            var punish = 0;
            for (var i2 = 0; i2 < _status.mylist.length; i2++) {
              switch (get.rank(_status.mylist[i2])) {
                case "s":
                  punish += 25;
                  break;
                case "ap":
                  punish += 20;
                  break;
                case "a":
                  punish += 16;
                  break;
                case "am":
                  punish += 12;
                  break;
                case "bp":
                  punish += 9;
                  break;
                case "b":
                  punish += 7;
                  break;
                case "bm":
                  punish += 5;
                  break;
                case "c":
                  punish += 3;
                  break;
                case "d":
                  punish += 2;
                  break;
              }
            }
            if (numdel < 0) {
              switch (difficulty) {
                case "leader_easy":
                  punish -= 5 * numdel;
                  break;
                case "leader_medium":
                  punish -= 10 * numdel;
                  break;
                case "leader_hard":
                  punish -= 20 * numdel;
                  break;
              }
            }
            game.reward = Math.max(3 * _status.enemylist.length, reward - punish);
            if (!_status.lord) {
              switch (difficulty) {
                case "leader_easy":
                  game.reward += 10;
                  break;
                case "leader_medium":
                  game.reward += 20;
                  break;
                case "leader_hard":
                  game.reward += 40;
                  break;
              }
            }
            game.resume();
          });
          event.custom.replace.button = function(button) {
            if (_status.kaibao) {
              return;
            }
            if (button.classList.contains("unselectable") && !button.classList.contains("selected")) {
              return;
            }
            _status.chessclicked = true;
            button.classList.toggle("selected");
            if (button.classList.contains("selected")) {
              selected[button.area].add(button);
            } else {
              selected[button.area].remove(button);
            }
            switch (button.area) {
              case "lord": {
                for (var i2 = 0; i2 < dialog1.buttons.length; i2++) {
                  if (dialog1.buttons[i2].area == "lord") {
                    if (selected.lord.length) {
                      dialog1.buttons[i2].classList.add("unselectable");
                    } else {
                      dialog1.buttons[i2].classList.remove("unselectable");
                    }
                  }
                }
                break;
              }
              case "character": {
                for (var i2 = 0; i2 < dialog1.buttons.length; i2++) {
                  if (dialog1.buttons[i2].area == "character") {
                    var maxq = game.data.character.length - 3;
                    if (!_status.qianfan && selected.character.length > 5 || _status.qianfan && selected.character.length >= maxq) {
                      dialog1.buttons[i2].classList.add("unselectable");
                    } else {
                      dialog1.buttons[i2].classList.remove("unselectable");
                    }
                  }
                }
                break;
              }
              case "difficulty":
              case "number": {
                for (var i2 = 0; i2 < dialog2.buttons.length; i2++) {
                  if (dialog2.buttons[i2].area == button.area) {
                    if (selected[button.area].length) {
                      dialog2.buttons[i2].classList.add("unselectable");
                    } else {
                      dialog2.buttons[i2].classList.remove("unselectable");
                    }
                  }
                }
                break;
              }
              case "challenge": {
                if (selected.challenge.length) {
                  for (var i2 = 0; i2 < dialog2.buttons.length; i2++) {
                    if (dialog2.buttons[i2].area == "challenge") {
                      dialog2.buttons[i2].classList.add("unselectable");
                    } else {
                      dialog2.buttons[i2].classList.add("unselectable");
                      dialog2.buttons[i2].classList.remove("selected");
                    }
                  }
                } else {
                  for (var i2 = 0; i2 < dialog2.buttons.length; i2++) {
                    dialog2.buttons[i2].classList.remove("unselectable");
                  }
                }
                break;
              }
            }
            if (selected.character.length && game.data.character.length > 3) {
              event.removeCharacter.addTempClass("controlpressdownx", 500);
              event.removeCharacter.classList.remove("disabled");
            } else {
              event.removeCharacter.classList.add("disabled");
            }
          };
          event.custom.add.window = function() {
            if (!_status.kaibao) {
              var glows = document.querySelectorAll(".button.glow2");
              for (var i2 = 0; i2 < glows.length; i2++) {
                glows[i2].classList.remove("glow2");
              }
            }
            if (_status.chessclicked) {
              _status.chessclicked = false;
              return;
            }
            if (_status.kaibao && event.cardnodes && event.cardnodes.length) {
              for (var i2 = 0; i2 < event.cardnodes.length; i2++) {
                if (!event.cardnodes[i2].turned) {
                  return;
                }
              }
              for (var i2 = 0; i2 < event.cardnodes.length; i2++) {
                event.cardnodes[i2].delete();
              }
              ui.arena.classList.remove("leaderhide");
              setTimeout(function() {
                ui.arena.classList.remove("leadercontrol");
              }, 500);
              ui.money.show();
              delete event.cardnodes;
              _status.kaibao = false;
              return;
            }
            if (_status.qianfan) {
              _status.qianfan = false;
              event.removeCharacter.replace("\u9063\u8FD4", qianfan);
              if (game.data.money >= 100) {
                event.addCharacter.addTempClass("controlpressdownx", 500);
                event.addCharacter.classList.remove("disabled");
              } else {
                event.addCharacter.classList.add("disabled");
              }
              if (game.data.money >= 150 || game.data._arena) {
                event.enterArena.addTempClass("controlpressdownx", 500);
                event.enterArena.classList.remove("disabled");
              } else {
                event.enterArena.classList.add("disabled");
              }
              event.fight.style.opacity = 1;
            }
            clearSelected();
          };
          lib.init.onfree();
          game.pause();
          "step 2";
          if (!game.data.arena) {
            event.dialog1.close();
            event.dialog2.close();
            event.fight.close();
            event.enterArena.close();
            event.addCharacter.close();
            event.removeCharacter.close();
          }
          ui.arena.classList.add("leaderhide");
          ui.money.hide();
          game.delay();
          "step 3";
          ui.arena.classList.remove("leaderhide");
          if (!_status.enterArena) {
            ui.wuxie.show();
            ui.auto.show();
            ui.control.style.top = "";
            if (!get.is.safari()) {
              ui.control.style.transition = "";
              ui.control.style.display = "none";
            }
            event.finish();
          } else {
            game.minskin = false;
            event.arenanodes = [];
            event.arenachoice = [];
            event.arenachoicenodes = [];
            event.arrangeNodes = function() {
              var num2 = event.arenachoicenodes.length;
              var width = num2 * 75 + (num2 - 1) * 8;
              for (var i2 = 0; i2 < event.arenachoicenodes.length; i2++) {
                var left = -width / 2 + i2 * 83 - 37.5;
                if (left < 0) {
                  event.arenachoicenodes[i2].style.left = "calc(50% - " + -left + "px)";
                } else {
                  event.arenachoicenodes[i2].style.left = "calc(50% + " + left + "px)";
                }
              }
            };
            event.clickNode = function() {
              if (this.classList.contains("removing")) {
                return;
              }
              if (this.isChosen) {
                if (_status.chessgiveup) {
                  return;
                }
                if (!event.choosefinished) {
                  return;
                }
                if (this.classList.contains("unselectable") && !this.classList.contains("selected")) {
                  return;
                }
                _status.chessclicked = true;
                this.classList.toggle("selected");
                if (this.classList.contains("selected")) {
                  this.style.transform = "scale(0.85)";
                } else {
                  this.style.transform = "scale(0.8)";
                }
                if (document.querySelectorAll(".player.selected").length >= 3) {
                  for (var i2 = 0; i2 < event.arenachoicenodes.length; i2++) {
                    if (!event.arenachoicenodes[i2].classList.contains("dead")) {
                      event.arenachoicenodes[i2].classList.add("unselectable");
                    }
                  }
                } else {
                  for (var i2 = 0; i2 < event.arenachoicenodes.length; i2++) {
                    event.arenachoicenodes[i2].classList.remove("unselectable");
                  }
                }
              } else {
                while (event.arenanodes.length) {
                  var node2 = event.arenanodes.shift();
                  if (node2 == this) {
                    node2.node.hp.hide();
                    node2.style.transform = "scale(0.5)";
                    node2.style.top = "calc(50% + 50px)";
                    event.arenachoicenodes.push(node2);
                    event.arrangeNodes();
                  } else {
                    node2.delete();
                  }
                }
                this.isChosen = true;
                event.arenachoice.push(this.name);
                game.resume();
              }
            };
          }
          "step 4";
          var choice;
          if (game.data._arena) {
            game.data.arena = game.data._arena;
            delete game.data._arena;
          }
          if (game.data.arena && !_status.arenaLoaded) {
            game.data.arena.loaded = true;
            event.arenachoice = game.data.arena.arenachoice;
            for (var i = 0; i < event.arenachoice.length; i++) {
              var node = event.cardNode(0, event.arenachoice[i], true);
              node.node.hp.style.display = "none";
              node.init(node.name);
              node.isChosen = true;
              node.listen(event.clickNode);
              node.style.transform = "scale(0.5)";
              node.style.top = "calc(50% + 50px)";
              event.arenachoicenodes.push(node);
            }
            event.arrangeNodes();
            for (var i = 0; i < event.arenachoicenodes.length; i++) {
              var node = event.arenachoicenodes[i];
              if (game.data.arena.choice) {
                ui.refresh(node);
                node.style.opacity = 1;
              }
            }
            if (game.data.arena.choice) {
              choice = game.data.arena.choice;
            } else {
              return;
            }
          } else {
            switch (event.arenachoice.length) {
              case 0:
                choice = lib.rank.d.randomGets(3);
                break;
              case 1:
                choice = lib.rank.c.randomGets(3);
                break;
              case 2:
                choice = lib.rank.bm.randomGets(3);
                break;
              case 3:
                choice = lib.rank.b.randomGets(3);
                break;
              case 4:
                choice = lib.rank.bp.randomGets(3);
                break;
              case 5:
                choice = lib.rank.am.randomGets(3);
                break;
              case 6:
                choice = lib.rank.a.randomGets(3);
                break;
              case 7:
                choice = lib.rank.ap.randomGets(3);
                break;
              case 8:
                choice = lib.rank.s.randomGets(3);
                break;
            }
            game.data.arena = {
              win: 0,
              dead: [],
              acted: [],
              choice,
              arenachoice: event.arenachoice
            };
            game.saveData();
          }
          _status.arenaLoaded = true;
          var node;
          node = event.cardNode(0, choice[0]);
          node.init(node.name);
          node.listen(event.clickNode);
          event.arenanodes.push(node);
          setTimeout(function() {
            node = event.cardNode(1, choice[1]);
            node.init(node.name);
            node.listen(event.clickNode);
            if (event.choosefinished) {
              node.delete();
            } else {
              event.arenanodes.push(node);
            }
            setTimeout(function() {
              node = event.cardNode(2, choice[2]);
              node.init(node.name);
              node.listen(event.clickNode);
              if (event.choosefinished) {
                node.delete();
              } else {
                event.arenanodes.push(node);
              }
            }, 200);
          }, 200);
          lib.init.onfree();
          game.pause();
          "step 5";
          if (event.arenachoice.length < 9) {
            event.goto(4);
          } else {
            if (_status.arenaLoaded) {
              game.delay(2);
            }
            game.data.arena.arenachoice = event.arenachoice;
            delete game.data.arena.choice;
            game.saveData();
            event.choosefinished = true;
          }
          "step 6";
          game.minskin = true;
          ui.arena.classList.add("noleft");
          var nodes = event.arenachoicenodes;
          for (var i = 0; i < nodes.length; i++) {
            nodes[i].style.transform = "scale(0.8)";
          }
          if (_status.arenaLoaded) {
            setTimeout(function() {
              nodes[0].style.left = "calc(50% - 215px)";
              nodes[0].style.top = "calc(50% - 260px)";
            }, 0);
            setTimeout(function() {
              nodes[1].style.left = "calc(50% - 75px)";
              nodes[1].style.top = "calc(50% - 260px)";
            }, 50);
            setTimeout(function() {
              nodes[2].style.left = "calc(50% + 65px)";
              nodes[2].style.top = "calc(50% - 260px)";
            }, 100);
            setTimeout(function() {
              nodes[3].style.left = "calc(50% - 215px)";
              nodes[3].style.top = "calc(50% - 90px)";
            }, 150);
            setTimeout(function() {
              nodes[4].style.left = "calc(50% - 75px)";
              nodes[4].style.top = "calc(50% - 90px)";
            }, 200);
            setTimeout(function() {
              nodes[5].style.left = "calc(50% + 65px)";
              nodes[5].style.top = "calc(50% - 90px)";
            }, 250);
            setTimeout(function() {
              nodes[6].style.left = "calc(50% - 215px)";
              nodes[6].style.top = "calc(50% + 80px)";
            }, 300);
            setTimeout(function() {
              nodes[7].style.left = "calc(50% - 75px)";
              nodes[7].style.top = "calc(50% + 80px)";
            }, 350);
            setTimeout(function() {
              nodes[8].style.left = "calc(50% + 65px)";
              nodes[8].style.top = "calc(50% + 80px)";
            }, 400);
          } else {
            nodes[0].style.left = "calc(50% - 215px)";
            nodes[0].style.top = "calc(50% - 260px)";
            nodes[1].style.left = "calc(50% - 75px)";
            nodes[1].style.top = "calc(50% - 260px)";
            nodes[2].style.left = "calc(50% + 65px)";
            nodes[2].style.top = "calc(50% - 260px)";
            nodes[3].style.left = "calc(50% - 215px)";
            nodes[3].style.top = "calc(50% - 90px)";
            nodes[4].style.left = "calc(50% - 75px)";
            nodes[4].style.top = "calc(50% - 90px)";
            nodes[5].style.left = "calc(50% + 65px)";
            nodes[5].style.top = "calc(50% - 90px)";
            nodes[6].style.left = "calc(50% - 215px)";
            nodes[6].style.top = "calc(50% + 80px)";
            nodes[7].style.left = "calc(50% - 75px)";
            nodes[7].style.top = "calc(50% + 80px)";
            nodes[8].style.left = "calc(50% + 65px)";
            nodes[8].style.top = "calc(50% + 80px)";
            for (var i = 0; i < nodes.length; i++) {
              ui.refresh(nodes[i]);
              if (game.data.arena.dead.includes(nodes[i].name)) {
                nodes[i].classList.add("dead");
                nodes[i].style.opacity = 0.3;
              } else {
                nodes[i].style.opacity = 1;
                if (game.data.arena.acted.includes(nodes[i].name)) {
                  var acted = nodes[i].node.action;
                  acted.style.opacity = 1;
                  acted.innerHTML = "\u75B2\u52B3";
                  acted.dataset.nature = "soilm";
                  acted.classList.add("freecolor");
                }
              }
            }
          }
          var victory = ui.create.div().hide();
          victory.innerHTML = "<span>" + game.data.arena.win + "</span>\u80DC";
          victory.style.top = "auto";
          victory.style.left = "auto";
          victory.style.right = "20px";
          victory.style.bottom = "15px";
          victory.style.fontSize = "30px";
          victory.style.fontFamily = "huangcao";
          victory.firstChild.style.marginRight = "5px";
          ui.window.appendChild(victory);
          ui.refresh(victory);
          victory.show();
          event.checkPrize = function() {
            event.prize = [];
            event.turnCard2 = function() {
              if (this.turned) {
                return;
              }
              _status.chessclicked = true;
              this.turned = true;
              var node2 = this;
              setTimeout(function() {
                node2.turned2 = true;
              }, 1e3);
              if (node2.name == "chess_coin" || node2.name == "chess_dust") {
                node2.style.transition = "all 0s";
                node2.style.transform = "none";
                node2.style.overflow = "visible";
                node2.style.background = "none";
                node2.style.boxShadow = "none";
                var div = ui.create.div(node2);
                div.style.transition = "all 0s";
                if (node2.name == "chess_coin") {
                  div.innerHTML = "<span>\u3264</span><span>" + node2.num + "</span>";
                  div.firstChild.style.color = "rgb(255, 230, 0)";
                  node2.$coin();
                } else {
                  div.innerHTML = "<span>\u2691</span><span>" + node2.num + "</span>";
                  div.firstChild.style.color = "rgb(111, 198, 255)";
                  div.firstChild.style.marginRight = "3px";
                  node2.$dust();
                }
                div.style.fontFamily = "huangcao";
                div.style.fontSize = "50px";
                div.style.top = "40px";
                div.style.letterSpacing = "8px";
                div.style.whiteSpace = "nowrap";
                return;
              }
              node2.style.transition = "all ease-in 0.3s";
              node2.style.transform = "perspective(1200px) rotateY(270deg) translateX(150px)";
              var onEnd = function() {
                node2.init(node2.name);
                node2.node.avatar.style.display = "";
                if (node2.rarity) {
                  node2.node.intro.innerHTML = get.translation(node2.rarity);
                  node2.node.intro.classList.add("showintro");
                }
                node2.classList.add("playerflip");
                node2.style.transform = "none";
                node2.style.transition = "";
                if (lib.config.animation && !lib.config.low_performance) {
                  setTimeout(function() {
                    switch (game.getRarity(node2.name)) {
                      case "rare":
                        node2.$rare();
                        break;
                      case "epic":
                        node2.$epic();
                        break;
                      case "legend":
                        node2.$legend();
                        break;
                    }
                  }, 150);
                }
              };
              node2.listenTransition(onEnd);
            };
            setTimeout(
              function() {
                nodes[0].delete();
              },
              400 + Math.random() * 300
            );
            setTimeout(
              function() {
                nodes[1].delete();
              },
              400 + Math.random() * 300
            );
            setTimeout(
              function() {
                nodes[2].delete();
              },
              400 + Math.random() * 300
            );
            setTimeout(
              function() {
                nodes[3].delete();
              },
              400 + Math.random() * 300
            );
            setTimeout(
              function() {
                nodes[4].delete();
              },
              400 + Math.random() * 300
            );
            setTimeout(
              function() {
                nodes[5].delete();
              },
              400 + Math.random() * 300
            );
            setTimeout(
              function() {
                nodes[6].delete();
              },
              400 + Math.random() * 300
            );
            setTimeout(
              function() {
                nodes[7].delete();
              },
              400 + Math.random() * 300
            );
            setTimeout(
              function() {
                nodes[8].delete();
              },
              400 + Math.random() * 300
            );
            setTimeout(function() {
              var prize = new Array(6);
              var map = [1, 2, 3, 4, 5];
              var ccount = 3;
              var win = game.data.arena.win;
              var prizeValue;
              switch (win) {
                case 0:
                  prizeValue = 100;
                  break;
                case 1:
                  prizeValue = 120;
                  break;
                case 2:
                  prizeValue = 150;
                  break;
                case 3:
                  prizeValue = 190;
                  break;
                case 4:
                  prizeValue = 240;
                  break;
                case 5:
                  prizeValue = 300;
                  break;
                case 6:
                  prizeValue = 370;
                  break;
                case 7:
                  prizeValue = 450;
                  break;
                case 8:
                  prizeValue = 540;
                  break;
                case 9:
                  prizeValue = 640;
                  break;
                case 10:
                  prizeValue = 750;
                  break;
                case 11:
                  prizeValue = 870;
                  break;
                case 12:
                  prizeValue = 1e3;
                  break;
              }
              if (Math.random() < 0.4) {
                if (win >= 3 && Math.random() < 0.5) {
                  ccount = 4;
                  prizeValue -= 33;
                } else {
                  ccount = 2;
                  prizeValue += 33;
                }
              }
              prizeValue -= 100;
              while (ccount--) {
                prize[map.randomRemove()] = game.getLeaderCharacter();
              }
              if (map.length) {
                prizeValue /= map.length;
              }
              while (map.length) {
                var val = Math.round((Math.random() * 0.4 + 0.8) * prizeValue);
                if (Math.random() < 0.7) {
                  prize[map.shift()] = ["chess_coin", Math.max(Math.ceil(Math.random() * 5), val)];
                } else {
                  val = Math.round(val / 3);
                  prize[map.shift()] = ["chess_dust", Math.max(Math.ceil(Math.random() * 3), val)];
                }
              }
              for (var i2 = 1; i2 < prize.length; i2++) {
                if (typeof prize[i2] == "string") {
                  var name = prize[i2];
                  var rarity = game.getRarity(name);
                  if (!game.data.character.includes(name)) {
                    game.data.character.push(name);
                    if (game.data.challenge.includes(name)) {
                      game.data.challenge = game.getLeaderList();
                    }
                  } else {
                    switch (rarity) {
                      case "common":
                        game.data.dust += 10;
                        break;
                      case "rare":
                        game.data.dust += 30;
                        break;
                      case "epic":
                        game.data.dust += 150;
                        break;
                      case "legend":
                        game.data.dust += 600;
                        break;
                    }
                  }
                } else if (prize[i2][0] == "chess_coin") {
                  game.data.money += prize[i2][1];
                } else {
                  game.data.dust += prize[i2][1];
                }
                setTimeout(
                  /* @__PURE__ */ (function(i3) {
                    return function() {
                      var node2;
                      if (typeof prize[i3] == "string") {
                        node2 = event.cardNode("5" + i3, prize[i3]);
                      } else {
                        node2 = event.cardNode("5" + i3, prize[i3][0]);
                        node2.num = prize[i3][1];
                      }
                      event.prize.push(node2);
                      if (i3 == prize.length - 1) {
                        event.kaibao = true;
                      }
                    };
                  })(i2),
                  i2 * 200
                );
              }
              delete game.data.arena;
              game.saveData();
            }, 1e3);
          };
          if (game.data.arena.dead.length < 9 && game.data.arena.win < 12) {
            event.arenafight = ui.create.control("\u5F00\u59CB\u6218\u6597", "nozoom", function() {
              if (_status.chessgiveup) {
                return;
              }
              _status.mylist = [];
              var list2 = [];
              for (var i2 = 0; i2 < nodes.length; i2++) {
                if (nodes[i2].classList.contains("selected")) {
                  _status.mylist.push(nodes[i2].name);
                } else if (!nodes[i2].classList.contains("dead")) {
                  list2.push(nodes[i2].name);
                }
              }
              if (_status.mylist.length == 0) {
                _status.mylist = list2.randomGets(3);
              }
              if (_status.mylist.length == 0) {
                return;
              }
              for (var i2 = 0; i2 < _status.mylist.length; i2++) {
                game.data.arena.dead.push(_status.mylist[i2]);
              }
              game.saveData();
              switch (game.data.arena.win) {
                case 0:
                  list2 = lib.rank.d.concat(lib.rank.c);
                  break;
                case 1:
                  list2 = lib.rank.c.concat(lib.rank.bm);
                  break;
                case 2:
                  list2 = lib.rank.bm.concat(lib.rank.b);
                  break;
                case 3:
                  list2 = lib.rank.b.concat(lib.rank.bp);
                  break;
                case 4:
                  list2 = lib.rank.bp.concat(lib.rank.am);
                  break;
                case 5:
                  list2 = lib.rank.am.concat(lib.rank.a);
                  break;
                case 6:
                  list2 = lib.rank.a.concat(lib.rank.ap);
                  break;
                default:
                  list2 = lib.rank.ap.concat(lib.rank.s);
              }
              for (var i2 = 0; i2 < _status.mylist.length; i2++) {
                list2.remove(_status.mylist[i2]);
              }
              _status.enemylist = list2.randomGets(3);
              for (var i2 = 0; i2 < nodes.length; i2++) {
                nodes[i2].delete();
              }
              victory.delete();
              event.arenafight.close();
              event.arenaback.close();
              event.arenagiveup.close();
              game.resume();
            });
            event.arenaback = ui.create.control("\u8FD4\u56DE", "nozoom", function() {
              if (_status.chessgiveup) {
                return;
              }
              game.data._arena = game.data.arena;
              delete game.data.arena;
              game.saveData();
              game.reload();
            });
            var giveup = function() {
              if (confirm("\u653E\u5F03\u540E\u5269\u4F59\u6218\u6597\u5C06\u89C6\u4E3A\u6218\u8D25\u5E76\u7ED3\u7B97\u5956\u52B1\uFF0C\u662F\u5426\u786E\u5B9A\u653E\u5F03\uFF1F")) {
                _status.chessclicked = true;
                event.arenafight.close();
                event.arenaback.close();
                event.arenagiveup.close();
                event.checkPrize();
              }
            };
            event.arenagiveup = ui.create.control("\u653E\u5F03", "nozoom", giveup);
          } else {
            event.checkPrize();
          }
          event.custom.add.window = function() {
            if (_status.chessclicked) {
              _status.chessclicked = false;
              return;
            }
            if (event.kaibao) {
              for (var i2 = 0; i2 < event.prize.length; i2++) {
                if (!event.prize[i2].turned2) {
                  return;
                }
              }
              game.reload();
            }
            _status.chessgiveup = false;
            event.arenafight.style.opacity = 1;
            event.arenaback.style.opacity = 1;
            event.arenagiveup.replace("\u653E\u5F03", giveup);
            for (var i2 = 0; i2 < nodes.length; i2++) {
              nodes[i2].style.transform = "scale(0.8)";
              nodes[i2].classList.remove("selected");
              nodes[i2].classList.remove("unselectable");
            }
          };
          lib.init.onfree();
          game.pause();
          "step 7";
          ui.control.style.top = "";
          if (!get.is.safari()) {
            ui.control.style.transition = "";
            ui.control.style.display = "none";
          }
          ui.arena.classList.remove("leaderhide");
          ui.wuxie.show();
          ui.auto.show();
          game.delay();
        });
      },
      saveData() {
        game.save(get.config("chess_leader_save"), game.data);
      },
      getLeaderList() {
        var list = lib.rank.all.slice(0);
        for (var i = 0; i < game.data.character.length; i++) {
          list.remove(game.data.character[i]);
        }
        if (!list.length) {
          return ["chess_xingtian"];
        }
        return list.randomGets(6);
      },
      getLeaderCharacter() {
        var pleg;
        if (game.data.legend <= 20) {
          pleg = 0.01;
        } else {
          pleg = 0.01 + (game.data.legend - 20) * (game.data.legend - 20) * 0.99 / 1e4;
        }
        if (Math.random() < pleg) {
          game.data.legend = 0;
          game.saveData();
          return lib.rank.rarity.legend.randomGet();
        }
        game.data.legend++;
        game.saveData();
        if (Math.random() < 0.05) {
          return lib.rank.rarity.epic.randomGet();
        }
        if (Math.random() < 0.3) {
          return lib.rank.rarity.rare.randomGet();
        }
        return lib.rank.rarity.common.randomGet();
      },
      changeMoney(num2) {
        game.data.money += num2;
        game.saveData();
        ui.money.lastChild.innerHTML = game.data.money;
      },
      changeDust(num2) {
        game.data.dust += num2;
        game.saveData();
        ui.money.childNodes[1].innerHTML = game.data.dust;
      },
      chooseCharacter() {
        var next = game.createEvent("chooseCharacter");
        next.showConfig = true;
        next.ai = function(player2, list) {
          if (get.config("double_character")) {
            player2.init(list[0], list[1]);
          } else {
            player2.init(list[0]);
          }
        };
        next.setContent(function() {
          "step 0";
          ui.wuxie.hide();
          var i;
          var list = [];
          var bosslist = [];
          var jiangelist = [];
          event.list = list;
          for (i in lib.character) {
            if (lib.character[i].isChessBoss) {
              bosslist.push(i);
              continue;
            } else if (lib.character[i].isJiangeBoss) {
              continue;
            }
            if (i.indexOf("treasure_") == 0) {
              continue;
            }
            if (lib.character[i].isMinskin) {
              continue;
            }
            if (lib.config.forbidchess.includes(i)) {
              continue;
            }
            if (lib.filter.characterDisabled(i)) {
              continue;
            }
            list.push(i);
          }
          list.randomSort();
          var bosses = ui.create.div(".buttons");
          event.bosses = bosses;
          var bossbuttons = ui.create.buttons(bosslist, "character", bosses);
          var addToButton = function() {
            if (ui.cheat2 && ui.cheat2.backup) {
              return;
            }
            _status.event.dialog.content.childNodes[1].innerHTML = ui.selected.buttons.length + "/" + _status.event.selectButton();
          };
          var jiange = ui.create.div(".buttons");
          event.jiange = jiange;
          var jiangebuttons = ui.create.buttons(jiangelist, "character", jiange);
          var clickedBoss = false;
          var clickBoss = function() {
            clickedBoss = true;
            var num2 = bosses.querySelectorAll(".glow").length;
            if (this.classList.contains("glow")) {
              this.classList.remove("glow");
              num2--;
            } else {
              if (num2 < 4) {
                this.classList.add("glow");
                num2++;
              }
            }
            for (var i2 = 0; i2 < bosses.childElementCount; i2++) {
              if (num2 >= 4 && !bosses.childNodes[i2].classList.contains("glow")) {
                bosses.childNodes[i2].classList.add("forbidden");
              } else {
                bosses.childNodes[i2].classList.remove("forbidden");
              }
            }
            if (num2) {
              if (!event.asboss) {
                event.asboss = ui.create.control("\u5E94\u6218", function() {
                  _status.boss = true;
                  ui.click.ok();
                });
              }
            } else {
              if (event.asboss) {
                event.asboss.close();
                delete event.asboss;
              }
            }
            addToButton();
          };
          var clickedJiange = false;
          var clickJiange = function() {
            clickedJiange = true;
            if (this.classList.contains("glow2")) {
              this.classList.remove("glow2");
            } else {
              this.classList.add("glow2");
            }
            addToButton();
          };
          for (var i = 0; i < bossbuttons.length; i++) {
            bossbuttons[i].classList.add("noclick");
            bossbuttons[i].listen(clickBoss);
          }
          for (var i = 0; i < jiangebuttons.length; i++) {
            jiangebuttons[i].classList.add("noclick");
            jiangebuttons[i].listen(clickJiange);
          }
          if (get.config("additional_player") == void 0) {
            game.saveConfig("additional_player", true, true);
          }
          if (get.config("reward") == void 0) {
            game.saveConfig("reward", 3, true);
          }
          if (get.config("punish") == void 0) {
            game.saveConfig("punish", "\u65E0", true);
          }
          if (get.config("battle_number") == void 0) {
            game.saveConfig("battle_number", 3, true);
          }
          if (get.config("choice_number") == void 0) {
            game.saveConfig("choice_number", 6, true);
          }
          if (get.config("seat_order") == void 0) {
            game.saveConfig("seat_order", "\u4EA4\u66FF", true);
          }
          if (get.config("replace_number") == void 0) {
            game.saveConfig("replace_number", 0, true);
          }
          if (get.config("single_control") == void 0) {
            game.saveConfig("single_control", false, true);
          }
          if (get.config("first_less") == void 0) {
            game.saveConfig("first_less", true, true);
          }
          var dialog = ui.create.dialog("\u9009\u62E9\u51FA\u573A\u89D2\u8272", "hidden");
          dialog.classList.add("fullwidth");
          dialog.classList.add("fullheight");
          dialog.classList.add("fixed");
          dialog.add("0/0");
          dialog.add([list.slice(0, parseInt(get.config("battle_number")) * 4 + parseInt(get.config("replace_number")) + 5), "character"]);
          if (bossbuttons.length) {
            dialog.add("\u6311\u6218\u9B54\u738B");
            dialog.add(bosses);
          }
          if (jiangebuttons.length) {
            dialog.add("\u5B88\u536B\u5251\u9601");
            dialog.add(jiange);
          }
          event.addConfig = function(dialog2) {
            dialog2.add("\u9009\u9879");
            dialog2.choice = {};
            dialog2.choice.zhu = dialog2.add(ui.create.switcher("zhu", get.config("zhu"))).querySelector(".toggle");
            dialog2.choice.main_zhu = dialog2.add(ui.create.switcher("main_zhu", get.config("main_zhu"))).querySelector(".toggle");
            if (get.config("zhu")) {
              dialog2.choice.main_zhu.parentNode.classList.remove("disabled");
            } else {
              dialog2.choice.main_zhu.parentNode.classList.add("disabled");
            }
            dialog2.choice.noreplace_end = dialog2.add(ui.create.switcher("noreplace_end", get.config("noreplace_end"))).querySelector(".toggle");
            dialog2.choice.additional_player = dialog2.add(ui.create.switcher("additional_player", get.config("additional_player"))).querySelector(".toggle");
            dialog2.choice.single_control = dialog2.add(ui.create.switcher("single_control", get.config("single_control"))).querySelector(".toggle");
            dialog2.choice.first_less = dialog2.add(ui.create.switcher("first_less", get.config("first_less"))).querySelector(".toggle");
            dialog2.choice.reward = dialog2.add(ui.create.switcher("reward", [0, 1, 2, 3, 4], get.config("reward"))).querySelector(".toggle");
            dialog2.choice.punish = dialog2.add(ui.create.switcher("punish", ["\u5F03\u724C", "\u65E0", "\u6478\u724C"], get.config("punish"))).querySelector(".toggle");
            dialog2.choice.seat_order = dialog2.add(ui.create.switcher("seat_order", ["\u6307\u5B9A", "\u4EA4\u66FF"], get.config("seat_order"))).querySelector(".toggle");
            dialog2.choice.battle_number = dialog2.add(ui.create.switcher("battle_number", [1, 2, 3, 4, 6, 8], get.config("battle_number"))).querySelector(".toggle");
            dialog2.choice.replace_number = dialog2.add(ui.create.switcher("replace_number", [0, 1, 2, 3, 5, 7, 9, 17], get.config("replace_number"))).querySelector(".toggle");
            dialog2.choice.choice_number = dialog2.add(ui.create.switcher("choice_number", [3, 6, 9], get.config("choice_number"))).querySelector(".toggle");
            if (get.config("additional_player")) {
              dialog2.choice.noreplace_end.parentNode.classList.add("disabled");
              dialog2.choice.replace_number.parentNode.classList.add("disabled");
              dialog2.choice.choice_number.parentNode.classList.remove("disabled");
            } else {
              dialog2.choice.noreplace_end.parentNode.classList.remove("disabled");
              dialog2.choice.replace_number.parentNode.classList.remove("disabled");
              dialog2.choice.choice_number.parentNode.classList.add("disabled");
            }
          };
          event.addConfig(dialog);
          for (var i = 0; i < bosses.childNodes.length; i++) {
            bosses.childNodes[i].classList.add("squarebutton");
          }
          for (var i = 0; i < jiange.childNodes.length; i++) {
            jiange.childNodes[i].classList.add("squarebutton");
          }
          ui.control.style.transition = "all 0s";
          if (get.is.phoneLayout()) {
            ui.control.style.top = "calc(100% - 80px)";
          } else {
            ui.control.style.top = "calc(100% - 70px)";
          }
          var next2 = game.me.chooseButton(dialog, true).set("onfree", true);
          next2._triggered = null;
          next2.selectButton = function() {
            var bossnum = bosses.querySelectorAll(".glow").length;
            if (bossnum) {
              return 3 * bossnum;
            }
            if (!get.config("single_control")) {
              return 1;
            }
            if (get.config("additional_player")) {
              return parseInt(get.config("battle_number"));
            }
            return parseInt(get.config("battle_number")) + parseInt(get.config("replace_number"));
          };
          next2.custom.add.button = addToButton;
          next2.custom.add.window = function(clicked) {
            if (clicked) {
              return;
            }
            if (clickedBoss) {
              clickedBoss = false;
            } else {
              for (var i2 = 0; i2 < bosses.childElementCount; i2++) {
                bosses.childNodes[i2].classList.remove("forbidden");
                bosses.childNodes[i2].classList.remove("glow");
              }
              if (event.asboss) {
                event.asboss.close();
                delete event.asboss;
              }
            }
            if (clickedJiange) {
              clickedJiange = false;
            } else {
              for (var i2 = 0; i2 < jiange.childElementCount; i2++) {
                jiange.childNodes[i2].classList.remove("forbidden");
                jiange.childNodes[i2].classList.remove("glow2");
              }
            }
            var dialog2 = _status.event.dialog;
            if (dialog2.choice) {
              for (var i2 in dialog2.choice) {
                game.saveConfig(i2, dialog2.choice[i2].link, true);
              }
              if (get.config("zhu")) {
                dialog2.choice.main_zhu.parentNode.classList.remove("disabled");
              } else {
                dialog2.choice.main_zhu.parentNode.classList.add("disabled");
              }
              if (get.config("additional_player")) {
                dialog2.choice.noreplace_end.parentNode.classList.add("disabled");
                dialog2.choice.replace_number.parentNode.classList.add("disabled");
                dialog2.choice.choice_number.parentNode.classList.remove("disabled");
              } else {
                dialog2.choice.noreplace_end.parentNode.classList.remove("disabled");
                dialog2.choice.replace_number.parentNode.classList.remove("disabled");
                dialog2.choice.choice_number.parentNode.classList.add("disabled");
              }
              var num2 = parseInt(get.config("battle_number")) * 4 + parseInt(get.config("replace_number")) + 5;
              if (dialog2.buttons.length > num2) {
                for (var i2 = num2; i2 < dialog2.buttons.length; i2++) {
                  dialog2.buttons[i2].remove();
                }
                dialog2.buttons.splice(num2);
              } else if (dialog2.buttons.length < num2) {
                for (var i2 = dialog2.buttons.length; i2 < num2; i2++) {
                  dialog2.buttons.push(ui.create.button(list[i2], "character", dialog2.buttons[0].parentNode).addTempClass("zoom"));
                }
                game.check();
              }
            }
            addToButton();
          };
          event.changeDialog = function() {
            if (ui.cheat2 && ui.cheat2.dialog == _status.event.dialog) {
              return;
            }
            if (game.changeCoin) {
              game.changeCoin(-3);
            }
            list.randomSort();
            var buttons = ui.create.div(".buttons");
            var node = _status.event.dialog.buttons[0].parentNode;
            _status.event.dialog.buttons = ui.create.buttons(list.slice(0, parseInt(get.config("battle_number")) * 4 + parseInt(get.config("replace_number")) + 5), "character", buttons);
            _status.event.dialog.content.insertBefore(buttons, node);
            buttons.addTempClass("start");
            node.remove();
            game.uncheck();
            game.check();
          };
          ui.create.cheat = function() {
            _status.createControl = ui.cheat2;
            ui.cheat = ui.create.control("\u66F4\u6362", event.changeDialog);
            delete _status.createControl;
          };
          var createCharacterDialog = function() {
            event.dialogxx = ui.create.characterDialog();
            event.dialogxx.classList.add("fullwidth");
            event.dialogxx.classList.add("fullheight");
            event.dialogxx.classList.add("fixed");
            if (ui.cheat2) {
              ui.cheat2.addTempClass("controlpressdownx", 500);
              ui.cheat2.classList.remove("disabled");
            }
          };
          if (lib.onfree) {
            lib.onfree.push(createCharacterDialog);
          } else {
            createCharacterDialog();
          }
          ui.create.cheat2 = function() {
            ui.cheat2 = ui.create.control("\u81EA\u7531\u9009\u5C06", function() {
              if (this.dialog == _status.event.dialog) {
                if (game.changeCoin) {
                  game.changeCoin(10);
                }
                this.dialog.close();
                _status.event.dialog = this.backup;
                this.backup.open();
                delete this.backup;
                game.uncheck();
                game.check();
                if (ui.cheat) {
                  ui.cheat.addTempClass("controlpressdownx", 500);
                  ui.cheat.classList.remove("disabled");
                }
              } else {
                if (game.changeCoin) {
                  game.changeCoin(-10);
                }
                this.backup = _status.event.dialog;
                _status.event.dialog.close();
                _status.event.dialog = _status.event.parent.dialogxx;
                this.dialog = _status.event.dialog;
                this.dialog.open();
                game.uncheck();
                game.check();
                if (ui.cheat) {
                  ui.cheat.classList.add("disabled");
                }
              }
            });
            if (lib.onfree) {
              ui.cheat2.classList.add("disabled");
            }
          };
          if (!ui.cheat && get.config("change_choice")) {
            ui.create.cheat();
          }
          if (!ui.cheat2 && get.config("free_choose")) {
            ui.create.cheat2();
          }
          "step 1";
          ui.wuxie.show();
          if (ui.cheat) {
            ui.cheat.close();
            delete ui.cheat;
          }
          if (ui.cheat2) {
            ui.cheat2.close();
            delete ui.cheat2;
          }
          if (event.asboss) {
            event.asboss.close();
            delete ui.asboss;
          }
          ui.control.style.top = "";
          if (!get.is.safari()) {
            ui.control.style.transition = "";
            ui.control.style.display = "none";
          }
          var glows = event.bosses.querySelectorAll(".glow");
          var glows2 = event.jiange.querySelectorAll(".glow2");
          if (!glows.length && !glows2.length) {
            if (!get.config("single_control")) {
              var addnum;
              if (get.config("additional_player")) {
                addnum = parseInt(get.config("battle_number"));
              } else {
                addnum = parseInt(get.config("battle_number")) + parseInt(get.config("replace_number"));
              }
              for (var i = 0; i < addnum - 1; i++) {
                result.links.push(event.list.randomRemove());
              }
            }
          }
          for (var i = 0; i < result.links.length; i++) {
            game.addRecentCharacter(result.links[i]);
          }
          if (_status.mode == "combat") {
            _status.mylist = result.links.slice(0, parseInt(get.config("battle_number")));
            _status.replacelist = result.links.slice(parseInt(get.config("battle_number")));
          } else {
            _status.mylist = result.links.slice(0);
          }
          if (ui.coin) {
            _status.coinCoeff = get.coinCoeff(_status.mylist);
          }
          for (var i = 0; i < result.links.length; i++) {
            event.list.remove(result.links[i]);
          }
          if (glows.length) {
            _status.vsboss = true;
            _status.enemylist = [];
            for (var i = 0; i < glows.length; i++) {
              _status.enemylist.push(glows[i].link);
            }
            if (_status.boss) {
              var temp = _status.mylist;
              _status.mylist = _status.enemylist;
              _status.enemylist = temp;
              for (var i = _status.enemylist.length; i < _status.mylist.length * 3; i++) {
                _status.enemylist.push(event.list.randomRemove());
              }
            }
          } else if (glows2.length) {
            _status.vsboss = true;
            _status.enemylist = [];
            for (var i = 0; i < glows2.length; i++) {
              _status.enemylist.push(glows2[i].link);
            }
          } else {
            event.list.randomSort();
            _status.enemylist = event.list.splice(0, _status.mylist.length);
            if (_status.mode == "combat" && _status.replacelist) {
              _status.enemyreplacelist = event.list.splice(0, _status.replacelist.length);
            }
          }
          if (_status.mode == "combat" && get.config("additional_player")) {
            _status.additionallist = event.list;
          }
        });
      },
      modeSwapPlayer(player2) {
        var content = [game.me.dataset.position, player2.dataset.position];
        game.me.classList.remove("current_action");
        player2.classList.add("current_action");
        game.addVideo("chessSwap", null, content);
        game.swapControl(player2);
        player2.chessFocus();
        ui.create.fakeme();
      }
    },
    skill: {
      _tempobstacle: {
        trigger: { player: "phaseAfter" },
        silent: true,
        content() {
          var list = game.obstacles.slice(0);
          for (var i = 0; i < list.length; i++) {
            if (typeof list[i].tempObstacle == "number") {
              if (--list[i].tempObstacle == 0) {
                game.removeObstacle(list[i]);
              }
            }
          }
        }
      },
      _attackmove: {
        trigger: { player: "damage" },
        silent: true,
        priority: 50,
        filter(event2, player2) {
          if (!event2.source) {
            return false;
          }
          if (get.distance(event2.source, player2, "pure") > 2) {
            return false;
          }
          var xy1 = event2.source.getXY();
          var xy2 = player2.getXY();
          var dx = xy2[0] - xy1[0];
          var dy = xy2[1] - xy1[1];
          if (dx == 0 && Math.abs(dy) == 2) {
            dy /= 2;
          }
          if (dy == 0 && Math.abs(dx) == 2) {
            dx /= 2;
          }
          return player2.movable(dx, dy);
        },
        content() {
          var xy1 = trigger.source.getXY();
          var xy2 = player.getXY();
          var dx = xy2[0] - xy1[0];
          var dy = xy2[1] - xy1[1];
          if (dx == 0 && Math.abs(dy) == 2) {
            dy /= 2;
          }
          if (dy == 0 && Math.abs(dx) == 2) {
            dx /= 2;
          }
          if (player.movable(dx, dy)) {
            player.move(dx, dy);
          }
        }
      },
      dubiaoxianjing: {
        global: "dubiaoxianjing2"
      },
      dubiaoxianjing2: {
        trigger: { player: "phaseAfter" },
        forced: true,
        popup: false,
        filter(event2, player2) {
          if (player2.hp <= 1) {
            return false;
          }
          for (var i = 0; i < game.treasures.length; i++) {
            if (game.treasures[i].name == "treasure_dubiaoxianjing") {
              return get.chessDistance(game.treasures[i], player2) <= 2;
            }
          }
          return false;
        },
        content() {
          "step 0";
          var source = null;
          for (var i = 0; i < game.treasures.length; i++) {
            if (game.treasures[i].name == "treasure_dubiaoxianjing") {
              source = game.treasures[i];
              break;
            }
          }
          if (source) {
            source.chessFocus();
            source.playerfocus(1e3);
            source.line(player, "thunder");
            if (lib.config.animation && !lib.config.low_performance) {
              setTimeout(function() {
                source.$epic2();
              }, 300);
            }
            game.delay(2);
          } else {
            event.finish();
          }
          "step 1";
          game.log("\u6BD2\u9556\u9677\u9631\u53D1\u52A8");
          player.damage("nosource");
          player.draw(2);
        }
      },
      jiqishi: {
        global: "jiqishi2"
      },
      jiqishi2: {
        trigger: { player: "phaseAfter" },
        forced: true,
        popup: false,
        filter(event2, player2) {
          if (player2.hp == player2.maxHp) {
            return false;
          }
          for (var i = 0; i < game.treasures.length; i++) {
            if (game.treasures[i].name == "treasure_jiqishi") {
              return get.chessDistance(game.treasures[i], player2) <= 2;
            }
          }
          return false;
        },
        content() {
          "step 0";
          var source = null;
          for (var i = 0; i < game.treasures.length; i++) {
            if (game.treasures[i].name == "treasure_jiqishi") {
              source = game.treasures[i];
              break;
            }
          }
          if (source) {
            source.chessFocus();
            source.playerfocus(1e3);
            source.line(player, "thunder");
            if (lib.config.animation && !lib.config.low_performance) {
              setTimeout(function() {
                source.$epic2();
              }, 300);
            }
            game.delay(2);
          } else {
            event.finish();
          }
          "step 1";
          game.log("\u96C6\u6C14\u77F3\u53D1\u52A8");
          player.recover("nosource");
          var he = player.getCards("he");
          if (he.length) {
            player.discard(he.randomGets(2));
          }
        }
      },
      wuyashenxiang: {
        global: "wuyashenxiang2"
      },
      wuyashenxiang2: {
        trigger: { player: "phaseAfter" },
        forced: true,
        popup: false,
        filter(event2, player2) {
          if (player2.hp > 1) {
            return false;
          }
          for (var i = 0; i < game.treasures.length; i++) {
            if (game.treasures[i].name == "treasure_wuyashenxiang") {
              return get.chessDistance(game.treasures[i], player2) <= 3;
            }
          }
          return false;
        },
        content() {
          "step 0";
          var source = null;
          for (var i = 0; i < game.treasures.length; i++) {
            if (game.treasures[i].name == "treasure_wuyashenxiang") {
              source = game.treasures[i];
              break;
            }
          }
          if (source) {
            source.chessFocus();
            source.playerfocus(1e3);
            source.line(player, "thunder");
            if (lib.config.animation && !lib.config.low_performance) {
              setTimeout(function() {
                source.$epic2();
              }, 300);
            }
            game.delay(2);
          } else {
            event.finish();
          }
          "step 1";
          game.log("\u4E4C\u9E26\u795E\u50CF\u53D1\u52A8");
          player.recover("nosource");
          var card = get.cardPile(function(c) {
            return get.type(c) == "delay";
          });
          if (card) {
            player.addJudge(card);
          }
        }
      },
      shenpanxianjing: {
        global: "shenpanxianjing2"
      },
      shenpanxianjing2: {
        trigger: { player: "phaseAfter" },
        forced: true,
        popup: false,
        filter(event2, player2) {
          var nh = player2.countCards("h");
          if (!nh) {
            return false;
          }
          for (var i = 0; i < game.treasures.length; i++) {
            if (game.treasures[i].name == "treasure_shenpanxianjing") {
              for (var j = 0; j < game.players.length; j++) {
                if (game.players[j].countCards("h") > nh) {
                  return false;
                }
              }
              return true;
            }
          }
          return false;
        },
        content() {
          "step 0";
          var source = null;
          for (var i = 0; i < game.treasures.length; i++) {
            if (game.treasures[i].name == "treasure_shenpanxianjing") {
              source = game.treasures[i];
              break;
            }
          }
          if (source) {
            source.chessFocus();
            source.playerfocus(1e3);
            source.line(player, "thunder");
            if (lib.config.animation && !lib.config.low_performance) {
              setTimeout(function() {
                source.$epic2();
              }, 300);
            }
            game.delay(2);
          } else {
            event.finish();
          }
          "step 1";
          game.log("\u5BA1\u5224\u4E4B\u5203\u53D1\u52A8");
          var hs = player.getCards("h");
          if (hs.length) {
            player.discard(hs.randomGet());
          }
        }
      },
      shiyuansu: {
        global: "shiyuansu2"
      },
      shiyuansu2: {
        trigger: { player: "damageAfter" },
        forced: true,
        popup: false,
        filter(event2, player2) {
          if (event2.num < 2) {
            return false;
          }
          for (var i = 0; i < game.treasures.length; i++) {
            if (game.treasures[i].name == "treasure_shiyuansu") {
              return true;
            }
          }
          return false;
        },
        content() {
          "step 0";
          game.delayx();
          "step 1";
          var source = null;
          for (var i = 0; i < game.treasures.length; i++) {
            if (game.treasures[i].name == "treasure_shiyuansu") {
              source = game.treasures[i];
              break;
            }
          }
          if (source) {
            source.chessFocus();
            source.playerfocus(1e3);
            source.line(player, "thunder");
            if (lib.config.animation && !lib.config.low_performance) {
              setTimeout(function() {
                source.$epic2();
              }, 300);
            }
            game.delay(2);
          } else {
            event.finish();
          }
          "step 2";
          game.log("\u77F3\u5143\u7D20\u50CF\u53D1\u52A8");
          player.changeHujia();
        }
      },
      shenmidiaoxiang: {
        global: "shenmidiaoxiang2"
      },
      shenmidiaoxiang2: {
        trigger: { player: "phaseAfter" },
        forced: true,
        popup: false,
        filter(event2, player2) {
          for (var i = 0; i < game.treasures.length; i++) {
            if (game.treasures[i].name == "treasure_shenmidiaoxiang") {
              return player2.canMoveTowards(game.treasures[i]) && get.chessDistance(game.treasures[i], player2) > 3;
            }
          }
          return false;
        },
        content() {
          "step 0";
          var source = null;
          for (var i = 0; i < game.treasures.length; i++) {
            if (game.treasures[i].name == "treasure_shenmidiaoxiang") {
              source = game.treasures[i];
              break;
            }
          }
          if (source) {
            event.source = source;
            source.chessFocus();
            source.playerfocus(1e3);
            source.line(player, "thunder");
            if (lib.config.animation && !lib.config.low_performance) {
              setTimeout(function() {
                source.$epic2();
              }, 300);
            }
            game.delay(2);
          } else {
            event.finish();
          }
          "step 1";
          game.log("\u795E\u79D8\u96D5\u50CF\u53D1\u52A8");
          player.moveTowards(event.source);
        }
      },
      arenaAdd: {
        enable: "phaseUse",
        usable: 1,
        filter(event2, player2) {
          return _status.enterArena && player2.side == game.me.side && game.data.arena.arenachoice.length > game.data.arena.dead.length;
        },
        direct: true,
        delay: 0,
        preservecancel: true,
        content() {
          "step 0";
          var list = game.data.arena.arenachoice.slice(0);
          for (var i = 0; i < game.data.arena.dead.length; i++) {
            list.remove(game.data.arena.dead[i]);
          }
          event.dialog = ui.create.dialog("\u9009\u62E9\u4E00\u4E2A\u51FA\u573A\u6B66\u5C06", [list, "character"]);
          game.pause();
          _status.imchoosing = true;
          event.custom.replace.button = function(button) {
            event.choice = button.link;
            game.resume();
          };
          event.custom.replace.confirm = game.resume;
          event.switchToAuto = game.resume;
          "step 1";
          if (ui.confirm) {
            ui.confirm.classList.add("removing");
          }
          _status.imchoosing = false;
          event.dialog.close();
          if (event.choice) {
            var name = event.choice;
            game.addChessPlayer(name);
            game.data.arena.dead.push(name);
            game.saveData();
            if (!_status.arenaAdd) {
              _status.arenaAdd = [];
            }
            _status.arenaAdd.push(name);
            game.delay();
          } else {
            player.getStat("skill").arenaAdd--;
          }
        }
      },
      leader_zhaoxiang: {
        unique: true,
        enable: "phaseUse",
        usable: 1,
        promptfunc(event2, player2) {
          const targets2 = game.players.filter((current) => !game.data.character.includes(current.name) && current.side !== player2.side);
          if (!targets2.length) {
            return lib.translate.leader_zhaoxiang_info;
          }
          const skill = lib.skill.leader_zhaoxiang;
          const chances = targets2.map((target2) => `<span style="width:120px;display:inline-block;text-align:right">${get.translation(target2)}\uFF1A</span><span style="width:120px;display:inline-block;text-align:left">${(skill.chance(target2, player2) * 100).toFixed(2)}%</span><br>`).join("");
          return `<p style="text-align:center;line-height:20px;margin-top:0">\u2691 ${game.data.dust}</p><p style="text-align:center;line-height:20px;margin-top:8px">${chances}</p>`;
        },
        chance(target2, player2) {
          let chance;
          const renyi = player2.hasSkill("leader_renyi");
          switch (target2.hp) {
            case 1:
              chance = 0.7;
              break;
            case 2:
              chance = 0.4;
              break;
            default:
              chance = 0.2;
              break;
          }
          switch (target2.countCards("he")) {
            case 0:
              break;
            case 1:
              chance /= 1.2;
              break;
            case 2:
              chance /= 1.4;
              break;
            case 3:
              chance /= 1.7;
              break;
            default:
              chance /= 2;
              break;
          }
          switch (game.getRarity(target2.name)) {
            case "common": {
              if (renyi) {
                chance *= 2;
              }
              break;
            }
            case "rare": {
              chance /= 2;
              if (renyi) {
                chance *= 2;
              }
              break;
            }
            case "epic": {
              chance /= 5;
              if (renyi) {
                chance *= 1.5;
              }
              break;
            }
            case "legend": {
              chance /= 15;
              if (renyi) {
                chance *= 1.2;
              }
              break;
            }
          }
          return Math.min(1, chance);
        },
        filter() {
          return game.data.dust >= 10;
        },
        filterTarget(card, player2, target2) {
          return game.isChessNeighbour(player2, target2) && !game.data.character.includes(target2.name);
        },
        async content(event2, trigger2, player2) {
          const target2 = event2.target;
          const chance = lib.skill.leader_zhaoxiang.chance(target2, player2);
          game.changeDust(-10);
          if (Math.random() < chance) {
            _status.zhaoxiang = target2.name;
            game.data.character.add(target2.name);
            game.saveData();
            game.over();
            return;
          }
          game.log("\u62DB\u964D", target2, "\u5931\u8D25");
          player2.popup("\u62DB\u964D\u5931\u8D25");
          await player2.damage(target2);
        }
      },
      leader_xiaoxiong: {
        unique: true,
        forced: true,
        trigger: { source: "damageSource" },
        filter(event2, player2) {
          return event2.num > 0;
        },
        content() {
          switch (_status.difficulty) {
            case "leader_easy":
              game.reward += 2 * trigger.num;
              break;
            case "leader_medium":
              game.reward += 4 * trigger.num;
              break;
            case "leader_hard":
              game.reward += 6 * trigger.num;
              break;
          }
        }
      },
      leader_renyi: {
        unique: true
      },
      leader_mouduan: {
        unique: true,
        global: "leader_mouduan2"
      },
      leader_mouduan2: {
        mod: {
          chessMove(player2, current) {
            if (player2.side && player2.name != _status.lord) {
              return current + 1;
            }
          }
        }
      },
      leader_zhenlve: {
        trigger: { global: "useCard1" },
        unique: true,
        charlotte: true,
        firstDo: true,
        forced: true,
        popup: false,
        filter(event2, player2) {
          return get.type(event2.card) == "trick" && event2.player.isFriendOf(player2);
        },
        content() {
          trigger.nowuxie = true;
        }
      },
      tongshuai: {
        unique: true,
        forbid: ["guozhan"],
        init(player2) {
          player2.storage.tongshuai = {
            list: [],
            unowned: [],
            owned: {},
            player: player2,
            get(num2) {
              if (typeof num2 !== "number") {
                num2 = 1;
              }
              const player3 = this.player;
              while (num2--) {
                const name = player3.storage.tongshuai.unowned.shift();
                if (name == null) {
                  return;
                }
                const skills = get.character(name).skills.filter((skill) => {
                  const info = get.info(skill);
                  return !info.unique || info.gainable;
                });
                player3.storage.tongshuai.owned[name] = skills;
                game.addVideo("chess_tongshuai", player3, player3.storage.tongshuai.owned);
              }
            }
          };
        },
        group: ["tongshuai1", "tongshuai2", "tongshuai3"],
        intro: {
          content(storage, player2) {
            let str = "";
            const list = Object.keys(storage.owned);
            if (list.length) {
              str = list.map((name) => get.translation(name)).join("\u3001");
            }
            const skill = player2.additionalSkills.tongshuai[0];
            if (skill) {
              str += `<p>\u5F53\u524D\u6280\u80FD\uFF1A${get.translation(skill)}`;
            }
            return str;
          },
          mark(dialog, content, player2) {
            const list = Object.keys(content.owned);
            if (list.length) {
              dialog.addSmall([list, "character"]);
            }
            const skill = player2.additionalSkills.tongshuai[0];
            if (skill) {
              const skillInfo = lib.translate[`${skill}_info`];
              dialog.add(`<div><div class="skill">\u3010${get.translation(skill)}\u3011</div><div>${skillInfo}</div></div>`);
            }
          }
        }
        // mark:true
      },
      tongshuai1: {
        trigger: { global: "gameStart" },
        charlotte: true,
        silent: true,
        firstDo: true,
        async content(event2, trigger2, player2) {
          const storage = player2.storage.tongshuai;
          for (const name of game.data.character) {
            const skills = lib.character[name][3];
            let add = false;
            for (const skill of skills) {
              const info = lib.skill[skill];
              if (!info.gainable && info.unique) {
                continue;
              }
              add = true;
              break;
            }
            if (add) {
              storage.list.push(name);
            }
          }
          for (const current of game.players) {
            storage.list.remove([current.name]);
            storage.list.remove([current.name1]);
            storage.list.remove([current.name2]);
          }
          storage.unowned = storage.list.slice(0);
          storage.unowned.sort(lib.sort.random);
          if (!storage.unowned.length) {
            player2.removeSkill("tongshuai");
          } else if (storage.unowned.length === 1) {
            storage.get();
          } else {
            storage.get(2);
          }
        }
      },
      tongshuai2: {
        audio: 2,
        trigger: {
          player: ["phaseZhunbeiBegin", "phaseJieshuBegin"],
          global: "gameStart"
        },
        filter(event2, player2, name) {
          if (!player2.hasSkill("tongshuai")) {
            return false;
          }
          if (name === "phaseBegin" && game.phaseNumber === 1) {
            return false;
          }
          const slist = player2.storage.tongshuai.owned;
          for (const _ in slist) {
            return true;
          }
          return false;
        },
        async cost(event2, trigger2, player2) {
          var _a;
          if (!event2.isMine()) {
            return;
          }
          const slist = player2.storage.tongshuai.owned;
          const list = Object.entries(slist).flatMap(([id, skills]) => skills.map((skill) => [skill, id]));
          const from = new Map(list);
          const result2 = await player2.chooseButton({
            createDialog: [get.prompt2("tongshuai"), [list, "skill"]],
            ai(button) {
              return get.skillRank(button.link, "inout");
            }
          }).forResult();
          if (!(result2 == null ? void 0 : result2.bool) || !((_a = result2.links) == null ? void 0 : _a.length)) {
            return;
          }
          event2.result = {
            bool: result2.bool,
            cost_data: {
              skills: result2.links,
              owner: from.get(result2.links[0])
            }
          };
        },
        async content(event2, trigger2, player2) {
          const { skills, owner } = event2.cost_data;
          const [skill] = skills;
          let mark = player2.marks.tongshuai;
          if (mark == null) {
            player2.markSkill("tongshuai");
            mark = player2.marks.tongshuai;
            if (mark.firstChild) {
              mark.firstChild.remove();
            }
          }
          mark.setBackground(owner, "character");
          await player2.addAdditionalSkills("tongshuai", skills);
          game.addVideo("chess_tongshuai_skill", player2, [owner, skill]);
          const character = get.character(owner);
          player2.sex = character.sex;
          player2.group = character.group;
        }
      },
      tongshuai3: {
        unique: true,
        trigger: { player: "phaseBegin" },
        forced: true,
        locked: true,
        filter(event2, player2) {
          var _a;
          return player2.storage.tongshuai && ((_a = player2.storage.tongshuai.unowned) == null ? void 0 : _a.length) > 0;
        },
        async content(event2, trigger2, player2) {
          player2.storage.tongshuai.get();
        }
      },
      cangming: {
        enable: "phaseUse",
        usable: 1,
        unique: true,
        filter(event2, player2) {
          if (player2.isTurnedOver()) {
            return false;
          }
          var suits = [];
          var hs = player2.getCards("h");
          for (var i = 0; i < hs.length; i++) {
            suits.add(get.suit(hs[i]));
            if (suits.length >= 4) {
              return true;
            }
          }
          return false;
        },
        filterCard(card) {
          var suit = get.suit(card);
          for (var i = 0; i < ui.selected.cards.length; i++) {
            if (suit == get.suit(ui.selected.cards[i])) {
              return false;
            }
          }
          return true;
        },
        complexCard: true,
        selectCard: 4,
        check(card) {
          return 10 - get.value(card);
        },
        filterTarget(card, player2, target2) {
          return player2 != target2;
        },
        selectTarget: -1,
        content() {
          target.goMad();
          if (!player.isTurnedOver()) {
            player.turnOver();
          }
          player.addSkill("cangming2");
        },
        ai: {
          order: 10,
          effect: {
            player_use(card, player2) {
              var num2 = 0;
              for (var i = 0; i < game.players.length; i++) {
                if (get.attitude(player2, game.players[i]) < 0) {
                  num2++;
                  if (num2 > 1) {
                    break;
                  }
                }
              }
              if (num2 <= 1) {
                return;
              }
              if (_status.currentPhase == player2 && player2.countCards("h") < player2.hp && player2.hp >= 6) {
                if (typeof card == "string") {
                  return;
                }
                if (card.name == "wuzhong") {
                  return;
                }
                if (card.name == "shunshou") {
                  return;
                }
                if (card.name == "yuanjiao") {
                  return;
                }
                if (card.name == "yiyi") {
                  return;
                }
                if (!player2.hasSkill("cangming2")) {
                  return "zeroplayertarget";
                }
              }
            }
          },
          result: {
            target(player2) {
              var num2 = 0;
              for (var i = 0; i < game.players.length; i++) {
                if (get.attitude(player2, game.players[i]) < 0) {
                  num2++;
                  if (num2 > 1) {
                    break;
                  }
                }
              }
              if (num2 <= 1) {
                return 0;
              }
              return -10;
            }
          }
        }
      },
      cangming2: {
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        popup: false,
        content() {
          for (var i = 0; i < game.players.length; i++) {
            game.players[i].unMad();
          }
          player.removeSkill("cangming2");
        }
      },
      boss_moyan: {
        trigger: { player: "phaseEnd" },
        forced: true,
        unique: true,
        content() {
          "step 0";
          event.players = get.players(player);
          "step 1";
          if (event.players.length) {
            event.players.shift().damage("fire");
            event.redo();
          }
        }
      },
      boss_stonebaolin: {
        inherit: "juece"
      },
      boss_stoneqiangzheng: {
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i] != player2 && game.players[i].countCards("h")) {
              return true;
            }
          }
          return false;
        },
        content() {
          "step 0";
          var players = get.players(player);
          players.remove(player);
          event.players = players;
          player.line(players, "green");
          "step 1";
          if (event.players.length) {
            var current = event.players.shift();
            var hs = current.getCards("h");
            if (hs.length) {
              var card = hs.randomGet();
              player.gain(card, current);
              current.$giveAuto(card, player);
            }
            event.redo();
          }
        }
      },
      guanchuan: {
        trigger: { player: "useCardToPlayer" },
        getTargets(player2, target2) {
          var targets2 = [];
          var pxy = player2.getXY();
          var txy = target2.getXY();
          var dx = txy[0] - pxy[0];
          var dy = txy[1] - pxy[1];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i] != player2 && game.players[i] != target2) {
              var axy = game.players[i].getXY();
              var dx2 = axy[0] - pxy[0];
              var dy2 = axy[1] - pxy[1];
              if (dx * dx2 < 0) {
                continue;
              }
              if (dy * dy2 < 0) {
                continue;
              }
              if (dx == 0) {
                if (dx2 == 0) {
                  targets2.push(game.players[i]);
                }
              } else if (dx2 != 0) {
                if (dy2 / dx2 == dy / dx) {
                  targets2.push(game.players[i]);
                }
              }
            }
          }
          return targets2;
        },
        filter(event2, player2) {
          if (event2.targets.length != 1 || event2.card.name != "sha") {
            return false;
          }
          return lib.skill.guanchuan.getTargets(player2, event2.targets[0]).length > 0;
        },
        check(event2, player2) {
          var targets2 = lib.skill.guanchuan.getTargets(player2, event2.targets[0]);
          var eff = 0;
          for (var i = 0; i < targets2.length; i++) {
            eff += get.effect(targets2[i], event2.card, player2, player2);
          }
          return eff > 0;
        },
        content() {
          var targets2 = lib.skill.guanchuan.getTargets(player, trigger.targets[0]);
          for (var i = 0; i < targets2.length; i++) {
            trigger.targets.push(targets2[i]);
          }
          player.logSkill("guanchuan", targets2);
        }
      },
      sanjiansheji: {
        enable: "phaseUse",
        filter(event2, player2) {
          return player2.countCards("h", "sha") > 1 && lib.filter.filterCard({ name: "sha" }, player2);
        },
        filterCard: { name: "sha" },
        selectCard: 2,
        check(card) {
          var num2 = 0;
          var player2 = _status.event.player;
          for (var i = 0; i < game.players.length; i++) {
            if (lib.filter.targetEnabled({ name: "sha" }, player2, game.players[i]) && get.effect(game.players[i], { name: "sha" }, player2) > 0) {
              num2++;
              if (num2 > 1) {
                return 8 - get.value(card);
              }
            }
          }
          return 0;
        },
        selectTarget: [1, Infinity],
        discard: false,
        prepare: "throw",
        filterTarget(card, player2, target2) {
          return lib.filter.targetEnabled({ name: "sha" }, player2, target2) && get.distance(player2, target2, "pure") <= 5;
        },
        content() {
          targets.sort(lib.sort.seat);
          player.useCard({ name: "sha" }, cards, targets, "luanjian").animate = false;
        },
        multitarget: true,
        ai: {
          order() {
            return get.order({ name: "sha" }) + 0.1;
          },
          result: {
            target(player2, target2) {
              return get.effect(target2, { name: "sha" }, player2, target2);
            }
          },
          effect: {
            player(card, player2) {
              if (_status.currentPhase != player2) {
                return;
              }
              if (card.name == "sha" && player2.countCards("h", "sha") < 2 && player2.countCards("h") <= player2.hp) {
                var num2 = 0;
                var player2 = _status.event.player;
                for (var i = 0; i < game.players.length; i++) {
                  if (lib.filter.targetEnabled({ name: "sha" }, player2, game.players[i]) && get.attitude(player2, game.players[i]) < 0) {
                    num2++;
                    if (num2 > 1) {
                      return "zeroplayertarget";
                    }
                  }
                }
              }
            }
          }
        }
      },
      zhimingx: {
        trigger: { source: "damageBegin1" },
        filter(event2, player2) {
          return get.distance(event2.player, player2, "attack") > 1 && event2.card && event2.card.name == "sha";
        },
        forced: true,
        content() {
          trigger.num++;
        }
      },
      lianshe: {
        mod: {
          cardUsable(card, player2, num2) {
            if (card.name == "sha") {
              return num2 + player2.getHistory("useCard", function(evt) {
                return evt.card.name != "sha";
              }).length;
            }
          }
        },
        trigger: { player: "useCard" },
        frequent: true,
        filter(event2, player2) {
          return event2.card && event2.card.name == "sha" && player2.getHistory("useCard", function(evt) {
            return evt.card.name == "sha";
          })[0] == event2;
        },
        content() {
          player.draw();
        },
        ai: {
          threaten: 1.5
        }
      },
      pianyi: {
        direct: true,
        filter(event2, player2) {
          return !player2.getStat("damage");
        },
        content() {
          "step 0";
          player.chooseToMoveChess(2, get.prompt("pianyi"));
          "step 1";
          if (result.bool) {
            player.logSkill("pianyi");
          }
        }
      },
      lingdong: {
        trigger: { player: "phaseJieshuBegin" },
        direct: true,
        filter(event2, player2) {
          return player2.getHistory("useCard", function(evt) {
            return evt.card.name == "sha";
          }).length > 0;
        },
        content() {
          "step 0";
          player.chooseToMoveChess(
            player.getHistory("useCard", function(evt) {
              return evt.card.name == "sha";
            }).length,
            get.prompt("lingdong")
          );
          "step 1";
          if (result.bool) {
            player.logSkill("lingdong");
          }
        }
      },
      _noactpunish: {
        trigger: { player: "useCard" },
        filter(event2, player2) {
          return _status.currentPhase == player2 && event2.targets && (event2.targets.length > 1 || event2.targets[0] != player2);
        },
        forced: true,
        popup: false,
        content() {
          player.addTempSkill("noactpunish");
        }
      },
      noactpunish: {},
      _chess_chuzhang: {
        enable: "phaseUse",
        usable: 1,
        direct: true,
        delay: false,
        preservecancel: true,
        filter(event2, player2) {
          var num2 = 0;
          var xy = player2.getXY();
          var neighbour;
          neighbour = player2.getNeighbour(-1, 0);
          if (neighbour && typeof neighbour.tempObstacle != "number" && game.obstacles.includes(neighbour)) {
            num2++;
          } else if (xy[0] == 0) {
            num2++;
          }
          neighbour = player2.getNeighbour(1, 0);
          if (neighbour && typeof neighbour.tempObstacle != "number" && game.obstacles.includes(neighbour)) {
            num2++;
          } else if (xy[0] + 1 >= ui.chesswidth) {
            num2++;
          }
          neighbour = player2.getNeighbour(0, -1);
          if (neighbour && typeof neighbour.tempObstacle != "number" && game.obstacles.includes(neighbour)) {
            num2++;
          } else if (xy[1] == 0) {
            num2++;
          }
          neighbour = player2.getNeighbour(0, 1);
          if (neighbour && typeof neighbour.tempObstacle != "number" && game.obstacles.includes(neighbour)) {
            num2++;
          } else if (xy[1] + 1 >= ui.chessheight) {
            num2++;
          }
          return num2 >= 3;
        },
        content() {
          "step 0";
          event.obstacles = [];
          event.movemap = {};
          var neighbour;
          neighbour = player.getNeighbour(-1, 0);
          if (neighbour && typeof neighbour.tempObstacle != "number" && game.obstacles.includes(neighbour)) {
            event.obstacles.push(neighbour);
            if (player.movable(-2, 0)) {
              event.movemap["[-1,0]"] = neighbour;
            }
          }
          neighbour = player.getNeighbour(1, 0);
          if (neighbour && typeof neighbour.tempObstacle != "number" && game.obstacles.includes(neighbour)) {
            event.obstacles.push(neighbour);
            if (player.movable(2, 0)) {
              event.movemap["[1,0]"] = neighbour;
            }
          }
          neighbour = player.getNeighbour(0, -1);
          if (neighbour && typeof neighbour.tempObstacle != "number" && game.obstacles.includes(neighbour)) {
            event.obstacles.push(neighbour);
            if (player.movable(0, -2)) {
              event.movemap["[0,-1]"] = neighbour;
            }
          }
          neighbour = player.getNeighbour(0, 1);
          if (neighbour && typeof neighbour.tempObstacle != "number" && game.obstacles.includes(neighbour)) {
            event.obstacles.push(neighbour);
            if (player.movable(0, 2)) {
              event.movemap["[0,1]"] = neighbour;
            }
          }
          if (!event.obstacles.length) {
            event.finish();
            return;
          } else if (event.obstacles.length == 1) {
            event.obstacle = event.obstacles[0];
          } else if (event.isMine()) {
            for (var i = 0; i < event.obstacles.length; i++) {
              event.obstacles[i].classList.add("glow");
            }
            event.chooseObstacle = true;
            game.pause();
            _status.imchoosing = true;
            event.dialog = ui.create.dialog("\u79FB\u52A8\u4E00\u4E2A\u4E0E\u4F60\u76F8\u90BB\u7684\u8DEF\u969C");
            event.dialog.add('<div class="text">' + lib.translate._chess_chuzhang_info + "</div>");
            event.custom.replace.confirm = function() {
              player.getStat().skill._chess_chuzhang--;
              event.cancelled = true;
              game.resume();
            };
          }
          "step 1";
          if (ui.confirm) {
            ui.confirm.classList.add("removing");
          }
          _status.imchoosing = false;
          if (!event.cancelled) {
            if (!event.obstacle) {
              event.obstacle = event.obstacles.randomGet();
            }
            var moved = false;
            for (var i in event.movemap) {
              if (event.movemap[i] == event.obstacle) {
                var xy = JSON.parse(i);
                if (game.moveObstacle(event.obstacle, xy[0], xy[1])) {
                  moved = true;
                  break;
                }
              }
            }
            if (!moved) {
              game.removeObstacle(event.obstacle);
            }
            player.popup("\u9664\u969C");
            game.delay();
          }
          for (var i = 0; i < event.obstacles.length; i++) {
            event.obstacles[i].classList.remove("glow");
          }
          if (event.dialog) {
            event.dialog.close();
          }
        },
        ai: {
          result: {
            player: 1
          },
          order: 7.5
        }
      },
      _phasequeue: {
        trigger: { player: "phaseBegin" },
        forced: true,
        popup: false,
        content() {
          var current = ui.chessinfo.firstChild.querySelector(".glow2");
          if (current) {
            current.classList.remove("glow2");
          }
          if (player.instance) {
            player.instance.classList.add("glow2");
            ui.chessinfo.firstChild.scrollTop = player.instance.offsetTop - 8;
          }
        }
      },
      _chessmove: {
        enable: "phaseUse",
        usable: 1,
        direct: true,
        delay: false,
        preservecancel: true,
        filter(event2, player2) {
          if (!player2.movable(0, 1) && !player2.movable(0, -1) && !player2.movable(1, 0) && !player2.movable(-1, 0)) {
            return false;
          }
          var move = 2;
          move = game.checkMod(player2, move, "chessMove", player2);
          return move > 0;
        },
        content() {
          "step 0";
          var move = 2;
          move = game.checkMod(player, move, "chessMove", player);
          player.chooseToMoveChess(move).phasing = true;
          "step 1";
          if (ui.confirm) {
            ui.confirm.classList.add("removing");
          }
          if (!result.bool) {
            var skill = player.getStat().skill;
            skill._chessmove--;
            if (typeof skill._chessmovetried == "number") {
              skill._chessmovetried++;
            } else {
              skill._chessmovetried = 1;
            }
          }
        },
        ai: {
          order: 5,
          result: {
            playerx(player2) {
              if (get.mode() == "tafang" && _status.enemies.includes(player2)) {
                return 1;
              }
              var nh = player2.countCards("h");
              if (!player2.countCards("h", "sha") && !player2.countCards("h", "shunshou") && !player2.countCards("h", "bingliang")) {
                if (nh <= Math.min(3, player2.hp)) {
                  return Math.random() - 0.3;
                } else if (nh <= Math.min(2, player2.hp)) {
                  return Math.random() - 0.4;
                }
                return Math.random() - 0.5;
              }
              var neighbour;
              neighbour = player2.getNeighbour(0, 1);
              if (neighbour && game.players.includes(neighbour) && neighbour.side != player2.side) {
                if (get.distance(player2, neighbour, "attack") < 1) {
                  return 1;
                }
                return 0;
              }
              neighbour = player2.getNeighbour(0, -1);
              if (neighbour && game.players.includes(neighbour) && neighbour.side != player2.side) {
                if (get.distance(player2, neighbour, "attack") < 1) {
                  return 1;
                }
                return 0;
              }
              neighbour = player2.getNeighbour(1, 0);
              if (neighbour && game.players.includes(neighbour) && neighbour.side != player2.side) {
                if (get.distance(player2, neighbour, "attack") < 1) {
                  return 1;
                }
                return 0;
              }
              neighbour = player2.getNeighbour(-1, 0);
              if (neighbour && game.players.includes(neighbour) && neighbour.side != player2.side) {
                if (get.distance(player2, neighbour, "attack") < 1) {
                  return 1;
                }
                return 0;
              }
              return 1;
            },
            player(player2) {
              if (player2.getStat().skill._chessmovetried >= 10) {
                return 0;
              }
              var x = lib.skill._chessmove.ai.result.playerx(player2);
              if (player2.isMad()) {
                return -x;
              }
              return x;
            }
          }
        }
      },
      _chesscenter: {
        trigger: {
          player: ["phaseBegin", "useCardBegin", "useSkillBegin", "respondBegin", "damageBegin", "loseHpBegin"],
          target: "useCardToBegin"
        },
        forced: true,
        priority: 100,
        popup: false,
        content() {
          player.chessFocus();
        }
      },
      boss_bfengxing: {
        mod: {
          chessMove(player2, current) {
            return current + 2;
          },
          attackFrom(from, to, current) {
            return current - 2;
          }
        },
        trigger: { player: "phaseDrawBegin2" },
        forced: true,
        filter(event2) {
          return !event2.numFixed;
        },
        content() {
          trigger.num += 2;
        }
      },
      boss_chiyu: {
        enable: "phaseUse",
        usable: 1,
        filterCard: { color: "red" },
        nodelay: true,
        check(card) {
          return 8 - get.value(card);
        },
        filterTarget(card, player2, target2) {
          return get.distance(player2, target2) <= 5 && player2 != target2;
        },
        filter(event2, player2) {
          return player2.countCards("h", { color: "red" }) > 0;
        },
        selectTarget: -1,
        content() {
          target.damage("fire");
        },
        line: "fire",
        ai: {
          order: 1,
          result: {
            target(player2, target2) {
              return get.damageEffect(target2, player2, target2, "fire");
            }
          }
        }
      },
      boss_tenglong: {
        enable: "phaseUse",
        usable: 1,
        position: "he",
        filterCard: { type: "equip" },
        init(player2) {
          for (var i = 1; i < 6; i++) {
            player2.disableEquip("equip" + i);
          }
        },
        check(card) {
          var player2 = _status.currentPhase;
          if (player2.countCards("he", { subtype: get.subtype(card) }) > 1) {
            return 12 - get.equipValue(card);
          }
          return 8 - get.equipValue(card);
        },
        filter(event2, player2) {
          return player2.countCards("he", { type: "equip" });
        },
        filterTarget(card, player2, target2) {
          return player2 != target2 && get.distance(player2, target2) <= 2;
        },
        content() {
          target.damage(3, "fire");
        },
        ai: {
          order: 9,
          result: {
            target(player2, target2) {
              return get.damageEffect(target2, player2, target2, "fire");
            }
          }
        }
      },
      boss_wuying: {
        mod: {
          globalTo(from, to, distance) {
            return distance + 2;
          },
          chessMove(player2, current) {
            return current - 1;
          }
        }
      },
      boss_wushang: {
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i] != player2 && game.players[i].countCards("h") && get.distance(player2, game.players[i]) <= 5) {
              return true;
            }
          }
          return false;
        },
        content() {
          "step 0";
          var players = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i] != player && game.players[i].countCards("h") && get.distance(player, game.players[i]) <= 5) {
              players.push(game.players[i]);
            }
          }
          players.sort(lib.sort.seat);
          event.players = players;
          "step 1";
          if (event.players.length) {
            event.current = event.players.shift();
            event.current.chooseCard("\u795E\u5929\u5E76\u5730\uFF1A\u4EA4\u7ED9" + get.translation(player) + "\u4E00\u5F20\u624B\u724C", true);
          } else {
            event.finish();
          }
          "step 2";
          if (result.cards.length) {
            player.gain(result.cards, event.current);
            event.current.$give(1, player);
            event.goto(1);
          }
        }
      }
    },
    translate: {
      zhu_config: "\u542F\u7528\u4E3B\u5C06",
      main_zhu_config: "\u542F\u7528\u526F\u5C06",
      noreplace_end_config: "\u65E0\u66FF\u8865\u65F6\u7ED3\u675F",
      reward_config: "\u6740\u654C\u6478\u724C",
      punish_config: "\u6740\u6B7B\u961F\u53CB",
      seat_order_config: "\u884C\u52A8\u987A\u5E8F",
      battle_number_config: "\u5BF9\u6218\u4EBA\u6570",
      replace_number_config: "\u66FF\u8865\u4EBA\u6570",
      first_less_config: "\u5148\u624B\u5C11\u6478\u724C",
      single_control_config: "\u5355\u4EBA\u63A7\u5236",
      additional_player_config: "\u65E0\u5C3D\u6A21\u5F0F",
      choice_number_config: "\u65E0\u5C3D\u6A21\u5F0F\u5019\u9009",
      friend: "\u53CB",
      enemy: "\u654C",
      neutral: "\u4E2D",
      trueColor: "zhu",
      falseColor: "wei",
      _chessmove: "\u79FB\u52A8",
      leader: "\u541B\u4E3B",
      combat: "\u5BF9\u9635",
      chessscroll_speed_config: "\u8FB9\u7F18\u6EDA\u52A8\u901F\u5EA6",
      chess_character_config: "\u6218\u68CB\u6B66\u5C06",
      only_chess_character_config: "\u53EA\u7528\u6218\u68CB\u6B66\u5C06",
      chess_ordered_config: "\u6307\u5B9A\u884C\u52A8\u987A\u5E8F",
      chess_mode_config: "\u6E38\u620F\u6A21\u5F0F",
      chess_leader_save_config: "\u9009\u62E9\u5386\u7A0B",
      chess_leader_clear_config: "\u6E05\u9664\u8FDB\u5EA6",
      save1: "\u4E00",
      save2: "\u4E8C",
      save3: "\u4E09",
      save4: "\u56DB",
      save5: "\u4E94",
      leader_2: " ",
      leader_2_bg: "\u4E8C",
      leader_3: " ",
      leader_3_bg: "\u4E09",
      leader_5: " ",
      leader_5_bg: "\u4E94",
      leader_8: " ",
      leader_8_bg: "\u516B",
      leader_easy: " ",
      leader_easy_bg: "\u7B80\u5355",
      leader_medium: " ",
      leader_medium_bg: "\u666E\u901A",
      leader_hard: " ",
      leader_hard_bg: "\u56F0\u96BE",
      chess_zhangliao: "\u5F20\u8FBD",
      chess_huangzhong: "\u9EC4\u5FE0",
      chess_taishici: "\u592A\u53F2\u6148",
      chess_sunshangxiang: "\u5B59\u5C1A\u9999",
      chess_diaochan: "\u8C82\u8749",
      chess_dongzhuo: "\u8463\u5353",
      chess_xingtian: "\u5211\u5929",
      chess_jinchidiao: "\u91D1\u7FC5\u96D5",
      chess_beimingjukun: "\u5317\u6E9F\u5DE8\u9CB2",
      chess_wuzhaojinlong: "\u4E94\u722A\u91D1\u9F99",
      treasure_dubiaoxianjing: "\u6BD2\u9556\u9677\u9631",
      treasure_jiqishi: "\u96C6\u6C14\u77F3",
      treasure_shenmidiaoxiang: "\u795E\u79D8\u96D5\u50CF",
      treasure_shenpanxianjing: "\u5BA1\u5224\u4E4B\u5203",
      treasure_shiyuansu: "\u77F3\u5143\u7D20",
      treasure_wuyashenxiang: "\u4E4C\u9E26\u795E\u50CF",
      dubiaoxianjing: "\u98DE\u5203",
      dubiaoxianjing_info: "\u8DDD\u79BB\u4E24\u683C\u4F53\u529B\u503C\u5927\u4E8E1\u7684\u89D2\u8272\u5728\u56DE\u5408\u7ED3\u675F\u540E\u53D7\u52301\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u6478\u4E24\u5F20\u724C\u3002",
      jiqishi: "\u96C6\u6C14",
      jiqishi_info: "\u8DDD\u79BB\u4E24\u683C\u4EE5\u5185\u7684\u5DF2\u53D7\u4F24\u89D2\u8272\u5728\u56DE\u5408\u7ED3\u675F\u540E\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u5F03\u7F6E\u4E24\u5F20\u724C\u3002",
      shenmidiaoxiang: "\u79D8\u5492",
      shenmidiaoxiang_info: "\u8DDD\u79BB\u4E09\u683C\u4EE5\u5916\u7684\u6240\u6709\u89D2\u8272\u5728\u56DE\u5408\u7ED3\u675F\u540E\u5F3A\u5236\u5411\u6B64\u5904\u79FB\u52A8\u4E00\u683C\u3002",
      shenpanxianjing: "\u5BA1\u5224",
      shenpanxianjing_info: "\u5728\u4EFB\u610F\u4E00\u540D\u89D2\u8272\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u82E5\u6CA1\u6709\u5176\u4ED6\u89D2\u8272\u624B\u724C\u6570\u6BD4\u5176\u591A\uFF0C\u968F\u673A\u5F03\u7F6E\u5176\u4E00\u5F20\u624B\u724C\u3002",
      shiyuansu: "\u62A4\u4F53",
      shiyuansu_info: "\u4EFB\u610F\u4E00\u540D\u89D2\u8272\u4E00\u6B21\u6027\u53D7\u5230\u4E0D\u5C11\u4E8E2\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F7F\u5176\u83B7\u5F971\u70B9\u62A4\u7532\u3002",
      wuyashenxiang: "\u5384\u97F3",
      wuyashenxiang_info: "\u8DDD\u79BB3\u683C\u4EE5\u5185\u7684\u89D2\u8272\u5728\u5176\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u82E5\u4F53\u529B\u503C\u4E0D\u5927\u4E8E1\uFF0C\u4EE4\u5176\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u5C06\u724C\u5806\u4E2D\u7684\u4E00\u5F20\u5EF6\u65F6\u9526\u56CA\u724C\u7F6E\u4E8E\u5176\u5224\u5B9A\u533A\u3002",
      leader_caocao: "\u66F9\u64CD",
      leader_liubei: "\u5218\u5907",
      leader_sunquan: "\u5B59\u6743",
      leader_yuri: "\u7531\u7406",
      leader_xiaoxiong: "\u67AD\u96C4",
      leader_xiaoxiong_info: "\u5F53\u4F60\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u83B7\u80DC\u540E\u4F1A\u5F97\u5230\u4E00\u5B9A\u6570\u91CF\u7684\u989D\u5916\u91D1\u5E01\u5956\u52B1\u3002",
      leader_renyi: "\u4EC1\u4E49",
      leader_renyi_info: "\u4F60\u62DB\u964D\u654C\u5C06\u7684\u6210\u529F\u7387\u5927\u5E45\u589E\u52A0\u3002",
      leader_mouduan: "\u8C0B\u65AD",
      leader_mouduan_info: "\u5176\u4ED6\u53CB\u65B9\u89D2\u8272\u56DE\u5408\u5185\u7684\u884C\u52A8\u8303\u56F4+1\u3002",
      leader_zhenlve: "\u7F1C\u7565",
      leader_zhenlve_info: "\u53CB\u65B9\u89D2\u8272\u4F7F\u7528\u7684\u666E\u901A\u9526\u56CA\u724C\u4E0D\u53EF\u88AB\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u54CD\u5E94\u3002",
      tongshuai: "\u7EDF\u7387",
      tongshuai_info: "\u51C6\u5907\u9636\u6BB5\u548C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u672A\u4E0A\u573A\u7684\u5DF2\u65B9\u6B66\u5C06\u7684\u4E00\u4E2A\u6280\u80FD\u4F5C\u4E3A\u4F60\u7684\u6280\u80FD\u3002",
      leader_zhaoxiang: "\u62DB\u964D",
      leader_zhaoxiang_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C1D\u8BD5\u5BF9\u76F8\u90BB\u654C\u65B9\u6B66\u5C06\u8FDB\u884C\u62DB\u964D\uFF0C\u82E5\u6210\u529F\uFF0C\u4F60\u83B7\u5F97\u8BE5\u6B66\u5C06\u5E76\u7ACB\u5373\u7ED3\u675F\u672C\u5C40\u6E38\u620F\uFF0C\u82E5\u5931\u8D25\uFF0C\u4F60\u53D7\u52301\u70B9\u4F24\u5BB3\u3002\u6BCF\u53D1\u52A8\u4E00\u6B21\u6D88\u801710\u62DB\u52DF\u4EE4\u3002",
      common: "\u666E\u901A",
      rare: "\u7CBE\u54C1",
      epic: "\u53F2\u8BD7",
      legend: "\u4F20\u8BF4",
      chess_shezhang: "\u8BBE\u7F6E\u8DEF\u969C",
      chess_shezhang_info: "\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u5728\u5176\u56DB\u5468\u8BBE\u7F6E\u4E34\u65F6\u8DEF\u969C\uFF0C\u6301\u7EEDX\u56DE\u5408\uFF08X\u4E3A\u5B58\u6D3B\u89D2\u8272\u6570\uFF09\u3002",
      chess_chuzhang: "\u6E05\u9664\u8DEF\u969C",
      chess_chuzhang_info: "\u5C06\u4E0E\u4F60\u76F8\u90BB\u7684\u8DEF\u969C\u5411\u540E\u63A8\u79FB\u4E00\u683C\uFF0C\u6BCF\u5F71\u54CD\u4E00\u4E2A\u8DEF\u969C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
      _chess_chuzhang: "\u9664\u969C",
      _chess_chuzhang_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u82E5\u4F60\u5468\u56F4\u56DB\u683C\u81F3\u5C11\u6709\u4E09\u4E2A\u4E3A\u969C\u788D\u6216\u5728\u8FB9\u7F18\u5916\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u5C06\u5176\u4E2D\u4E00\u4E2A\u969C\u788D\u5411\u540E\u63A8\u79FB\u4E00\u683C\uFF08\u82E5\u65E0\u6CD5\u63A8\u79FB\u5219\u6539\u4E3A\u6E05\u9664\u4E4B\uFF09\u3002",
      arenaAdd: "\u63F4\u519B",
      arenaAdd_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u672A\u51FA\u573A\u7684\u5DF2\u65B9\u89D2\u8272\u52A0\u5165\u6218\u573A\u3002\u6218\u6597\u7ED3\u675F\u540E\uFF0C\u8BE5\u89D2\u8272\u65E0\u8BBA\u662F\u5426\u5B58\u6D3B\u5747\u4E0D\u80FD\u518D\u6B21\u51FA\u573A\u3002",
      pianyi: "\u7FE9\u4EEA",
      pianyi_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u4E8E\u672C\u56DE\u5408\u5185\u672A\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u83B7\u5F97\u4E00\u6B21\u79FB\u52A8\u673A\u4F1A\u3002",
      lingdong: "\u7075\u52A8",
      lingdong_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u79FB\u52A8\u81F3\u591AX\u683C\uFF08X\u4E3A\u4F60\u672C\u56DE\u5408\u5185\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\uFF09\u3002",
      lianshe: "\u7BAD\u821E",
      lianshe_info: "\u5F53\u4F60\u4E8E\u4E00\u56DE\u5408\u5185\u9996\u6B21\u4F7F\u7528\u3010\u6740\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF1B\u4F60\u7684\u56DE\u5408\u5185\uFF0C\u5F53\u4F60\u4F7F\u7528\u4E00\u5F20\u4E0D\u4E3A\u3010\u6740\u3011\u7684\u724C\u65F6\uFF0C\u4F60\u4EE4\u672C\u56DE\u5408\u5185\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\u3002",
      zhimingx: "\u7A7F\u6768",
      zhimingx_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F60\u4E0D\u5728\u76EE\u6807\u89D2\u8272\u7684\u653B\u51FB\u8303\u56F4\u5185\uFF0C\u6B64\u4F24\u5BB3+1\u3002",
      sanjiansheji: "\u6563\u7BAD",
      sanjiansheji_info: "\u4F60\u53EF\u4EE5\u5C06\u4E24\u5F20\u3010\u6740\u3011\u5F53\u505A\u3010\u6740\u3011\u4F7F\u7528\uFF0C\u4F60\u4EE5\u6B64\u6CD5\u4F7F\u7528\u7684\u3010\u6740\u3011\u53EF\u4EE5\u6307\u5B9A\u8DDD\u79BB5\u683C\u5185\u7684\u89D2\u8272\u4E3A\u76EE\u6807\u3002",
      guanchuan: "\u5F3A\u5F29",
      guanchuan_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE4\u653B\u51FB\u5C04\u7EBF\u5185\u7684\u5176\u4ED6\u89D2\u8272\u4E5F\u6210\u4E3A\u6B64\u3010\u6740\u3011\u7684\u76EE\u6807\u3002",
      boss_stoneqiangzheng: "\u5F3A\u5F81",
      boss_stoneqiangzheng_info: "\u9501\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u83B7\u5F97\u6240\u6709\u5176\u4ED6\u89D2\u8272\u7684\u5404\u4E00\u5F20\u624B\u724C\u3002",
      boss_stonebaolin: "\u66B4\u51CC",
      boss_moyan: "\u9B54\u7130",
      boss_moyan_info: "\u9501\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u5BF9\u573A\u4E0A\u6240\u6709\u89D2\u8272\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\u3002",
      cangming: "\u98A0\u52A8\u6CA7\u6E9F",
      cangming_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5F03\u7F6E\u56DB\u5F20\u82B1\u8272\u4E0D\u540C\u7684\u624B\u724C\u5E76\u5C06\u6B66\u5C06\u724C\u7FFB\u81F3\u80CC\u9762\uFF0C\u7136\u540E\u4EE4\u6240\u6709\u5176\u4ED6\u89D2\u8272\u8FDB\u5165\u6DF7\u4E71\u72B6\u6001\u76F4\u5230\u4F60\u7684\u4E0B\u4E00\u56DE\u5408\u5F00\u59CB\u3002",
      boss_bfengxing: "\u98CE\u884C",
      boss_bfengxing_info: "\u9501\u5B9A\u6280\uFF0C\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u591A\u6478\u4E24\u5F20\u724C\uFF1B\u4F60\u7684\u653B\u51FB\u8303\u56F4+2\uFF1B\u4F60\u56DE\u5408\u5185\u7684\u79FB\u52A8\u8DDD\u79BB+2\u3002",
      boss_chiyu: "\u70BD\u7FBD",
      boss_chiyu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u7EA2\u8272\u724C\uFF0C\u5BF9\u8DDD\u79BB5\u4EE5\u5185\u7684\u6240\u6709\u5176\u4ED6\u89D2\u8272\u5404\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\u3002",
      boss_tenglong: "\u817E\u9F99\u516B\u9F50",
      boss_tenglong_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u5E9F\u9664\u4F60\u7684\u88C5\u5907\u533A\uFF1B\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C\u5E76\u5BF9\u4E00\u540D\u8DDD\u79BB\u4F602\u4EE5\u5185\u7684\u5176\u4ED6\u89D2\u8272\u9020\u62103\u70B9\u706B\u7130\u4F24\u5BB3\u3002",
      boss_wushang: "\u795E\u5929\u5E76\u5730",
      boss_wushang_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u8DDD\u79BB\u4F605\u4EE5\u5185\u7684\u6240\u6709\u5176\u4ED6\u89D2\u8272\u9700\u4EA4\u7ED9\u4F60\u4E00\u5F20\u624B\u724C\u3002",
      boss_wuying: "\u65E0\u5F71",
      boss_wuying_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u56DE\u5408\u5185\u7684\u79FB\u52A8\u8DDD\u79BB-1\uFF1B\u5176\u4ED6\u89D2\u8272\u81F3\u4F60\u7684\u8DDD\u79BB+2\u3002",
      chess_default: "\u5E38\u89C4",
      chess_boss: "\u9B54\u738B",
      chess_leader: "\u541B\u4E3B",
      mode_chess_character_config: "\u6218\u68CB\u6A21\u5F0F",
      mode_chess_card_config: "\u6218\u68CB\u6A21\u5F0F"
    },
    ui: {
      placeChess(player2, pos) {
        player2.dataset.position = pos;
        pos = parseInt(pos);
        var j = Math.floor(pos / ui.chesswidth);
        var i = pos - j * ui.chesswidth;
        var dx = i * 148;
        var dy = j * 148;
        player2._chesstransform = [dx, dy];
        player2.style.transform = "translate(" + dx + "px," + dy + "px)";
      },
      create: {
        playergrid(player2, x, y) {
          var pos = player2.getDataPos(x, y);
          if (get.mode() == "tafang") {
            if (pos < ui.chesswidth) {
              return false;
            }
            if (pos / ui.chesswidth >= ui.chessheight - 1) {
              return false;
            }
          }
          var node = ui.create.div(".player.minskin.playergrid", player2.parentNode);
          node.link = player2;
          ui.placeChess(node, pos);
          return node;
        },
        fakeme() {
          if (ui.fakeme) {
            ui.fakeme.delete();
          }
          ui.fakeme = ui.create.div(".fakeme.avatar", ui.me);
          ui.fakeme.style.backgroundImage = game.me.node.avatar.style.backgroundImage;
        }
      },
      click: {
        moveContainer(x, y, scroll) {
          if (scroll) {
            clearTimeout(ui.chessContainer._scrolling);
            ui.chessContainer._scrolling = true;
            ui.chess.style.transition = "transform 0.5s";
            ui.refresh(ui.chess);
          } else if (ui.chessContainer._scrolling) {
            return;
          }
          if (typeof x === "number") {
            ui.chessContainer.chessLeft += x;
          }
          if (typeof y === "number") {
            ui.chessContainer.chessTop += y;
          }
          var xmin = 0;
          if (lib.config.show_history == "left") {
            xmin = -50;
          }
          if (ui.chessContainer.chessLeft < xmin) {
            ui.chessContainer.chessLeft = xmin;
          }
          if (ui.chessContainer.chessTop < 0) {
            ui.chessContainer.chessTop = 0;
          }
          var xmax = ui.chessContainer.xmax;
          var ymax = ui.chessContainer.ymax;
          if (ui.chessContainer.chessLeft > xmax) {
            ui.chessContainer.chessLeft = xmax;
          }
          if (ui.chessContainer.chessTop > ymax) {
            ui.chessContainer.chessTop = ymax;
          }
          ui.chess.style.transform = "translate(" + -ui.chessContainer.chessLeft + "px," + -ui.chessContainer.chessTop + "px)";
          if (scroll) {
            var ending = ui.chess.listenTransition(function() {
              if (ui.chess._ending == ending) {
                clearTimeout(ui.chessContainer._scrolling);
                delete ui.chess._ending;
                ui.chess._scrolling = setTimeout(function() {
                  ui.chessContainer._scrolling = null;
                  ui.chess.style.transition = "";
                }, 500);
              }
            });
            ui.chess._ending = ending;
          }
        },
        chessInfo(e) {
          if (this.link.isAlive()) {
            this.link.chessFocus();
            if (this.link.classList.contains("selectable") || this.link.classList.contains("selected")) {
              ui.click.target.call(this.link, e);
              ui.click.window.call(ui.window, e);
            }
            e.stopPropagation();
          }
        },
        playergrid() {
          if (!_status.paused) {
            return;
          }
          var pos = parseInt(this.dataset.position);
          this.link.moveTo(pos % ui.chesswidth, Math.floor(pos / ui.chesswidth));
          if (ui.movegrids) {
            while (ui.movegrids.length) {
              ui.movegrids.shift().delete();
            }
          }
          _status.event.result = {
            bool: true,
            move: this.link.dataset.position
          };
          game.resume();
        },
        obstacle() {
          if (_status.event.chooseObstacle && _status.paused && _status.event.obstacles && _status.event.obstacles.includes(this)) {
            _status.event.obstacle = this;
            game.resume();
          }
        }
      }
    },
    get: {
      chessDistance(from, to) {
        var fxy = from.getXY();
        var txy = to.getXY();
        return Math.abs(fxy[0] - txy[0]) + Math.abs(fxy[1] - txy[1]);
      },
      rawAttitude(from, to) {
        return from.side === to.side ? 6 : -6;
      }
    },
    card: {
      chess_shezhang: {
        type: "basic",
        fullskin: true,
        modeimage: "chess",
        enable: true,
        filterTarget(card, player2, target2) {
          if (target2.movable(-1, 0)) {
            return true;
          }
          if (target2.movable(1, 0)) {
            return true;
          }
          if (target2.movable(0, -1)) {
            return true;
          }
          if (target2.movable(0, 1)) {
            return true;
          }
          return false;
        },
        content() {
          var xy = target.getXY();
          var x = xy[0];
          var y = xy[1];
          if (target.movable(-1, 0)) {
            game.addTempObstacle(x - 1, y, game.countPlayer());
          }
          if (target.movable(1, 0)) {
            game.addTempObstacle(x + 1, y, game.countPlayer());
          }
          if (target.movable(0, 1)) {
            game.addTempObstacle(x, y + 1, game.countPlayer());
          }
          if (target.movable(0, -1)) {
            game.addTempObstacle(x, y - 1, game.countPlayer());
          }
        },
        content_old() {
          "step 0";
          var pos = parseInt(player.dataset.position);
          var poses = [];
          if (player.movable(-1, 0)) {
            poses.push(pos - 1);
          }
          if (player.movable(1, 0)) {
            poses.push(pos + 1);
          }
          if (player.movable(0, -1)) {
            poses.push(pos - ui.chesswidth);
          }
          if (player.movable(0, 1)) {
            poses.push(pos + ui.chesswidth);
          }
          event.poses = poses;
          if (poses.length == 1) {
            event.obstacle = poses[0];
            event.grids = [];
          } else if (event.isMine()) {
            event.grids = player.createRangeShadow(1, function() {
              event.obstacle = this.dataset.position;
              game.resume();
            });
            game.pause();
            _status.imchoosing = true;
            for (var i = 0; i < event.grids.length; i++) {
              event.grids[i].addTempClass("start");
            }
            event.dialog = ui.create.dialog("\u9009\u62E9\u4E00\u4E2A\u4F4D\u7F6E\u653E\u7F6E\u969C\u788D");
          } else {
            event.grids = [];
          }
          "step 1";
          _status.imchoosing = false;
          if (!event.obstacle) {
            event.obstacle = event.poses.randomGet();
          }
          if (event.obstacle) {
            game.addObstacle(event.obstacle.toString());
          }
          while (event.grids.length) {
            event.grids.shift().delete();
          }
          if (event.dialog) {
            event.dialog.close();
          }
          player.draw();
        },
        ai: {
          result: {
            target(player2, target2) {
              if (target2.getNeighbours().length) {
                return 0;
              }
              return -1;
            }
          },
          order: 1
        }
      },
      chess_chuzhang: {
        type: "basic",
        fullskin: true,
        modeimage: "chess",
        filterTarget(card, player2, target2) {
          return player2 == target2;
        },
        selectTarget: -1,
        enable(event2, player2) {
          if (game.obstacles.includes(player2.getNeighbour(-1, 0)) && player2.movable(-2, 0)) {
            return true;
          }
          if (game.obstacles.includes(player2.getNeighbour(1, 0)) && player2.movable(2, 0)) {
            return true;
          }
          if (game.obstacles.includes(player2.getNeighbour(0, -1)) && player2.movable(0, -2)) {
            return true;
          }
          if (game.obstacles.includes(player2.getNeighbour(0, 1)) && player2.movable(0, 2)) {
            return true;
          }
        },
        content() {
          var neighbour, num2 = 0;
          neighbour = player.getNeighbour(-1, 0);
          if (neighbour && game.obstacles.includes(neighbour) && player.movable(-2, 0)) {
            game.moveObstacle(neighbour, -1, 0);
            num2++;
          }
          neighbour = player.getNeighbour(1, 0);
          if (neighbour && game.obstacles.includes(neighbour) && player.movable(2, 0)) {
            game.moveObstacle(neighbour, 1, 0);
            num2++;
          }
          neighbour = player.getNeighbour(0, -1);
          if (neighbour && game.obstacles.includes(neighbour) && player.movable(0, -2)) {
            game.moveObstacle(neighbour, 0, -1);
            num2++;
          }
          neighbour = player.getNeighbour(0, 1);
          if (neighbour && game.obstacles.includes(neighbour) && player.movable(0, 2)) {
            game.moveObstacle(neighbour, 0, 1);
            num2++;
          }
          if (num2) {
            player.draw(num2);
          }
        },
        content_old() {
          "step 0";
          event.obstacles = [];
          var neighbour;
          neighbour = player.getNeighbour(-1, 0);
          if (neighbour && game.obstacles.includes(neighbour)) {
            event.obstacles.push(neighbour);
          }
          neighbour = player.getNeighbour(1, 0);
          if (neighbour && game.obstacles.includes(neighbour)) {
            event.obstacles.push(neighbour);
          }
          neighbour = player.getNeighbour(0, -1);
          if (neighbour && game.obstacles.includes(neighbour)) {
            event.obstacles.push(neighbour);
          }
          neighbour = player.getNeighbour(0, 1);
          if (neighbour && game.obstacles.includes(neighbour)) {
            event.obstacles.push(neighbour);
          }
          if (!event.obstacles.length) {
            event.finish();
            return;
          } else if (event.obstacles.length == 1) {
            event.obstacle = event.obstacles[0];
          } else if (event.isMine()) {
            for (var i = 0; i < event.obstacles.length; i++) {
              event.obstacles[i].classList.add("glow");
            }
            event.chooseObstacle = true;
            game.pause();
            _status.imchoosing = true;
            event.dialog = ui.create.dialog("\u9009\u62E9\u4E00\u4E2A\u4E0E\u4F60\u76F8\u90BB\u7684\u969C\u788D\u6E05\u9664\u4E4B");
          }
          "step 1";
          _status.imchoosing = false;
          if (!event.obstacle) {
            event.obstacle = event.obstacles.randomGet();
          }
          game.removeObstacle(event.obstacle.dataset.position);
          for (var i = 0; i < event.obstacles.length; i++) {
            event.obstacles[i].classList.remove("glow");
          }
          if (event.dialog) {
            event.dialog.close();
          }
          player.draw();
        },
        ai: {
          result: {
            player: 1
          },
          order: 8
        }
      },
      leader_2: {
        opacity: 1,
        color: "white",
        textShadow: "black 0 0 2px"
      },
      leader_3: {
        opacity: 1,
        color: "white",
        textShadow: "black 0 0 2px"
      },
      leader_5: {
        opacity: 1,
        color: "white",
        textShadow: "black 0 0 2px"
      },
      leader_8: {
        opacity: 1,
        color: "white",
        textShadow: "black 0 0 2px"
      },
      leader_easy: {
        color: "white",
        opacity: 1,
        textShadow: "black 0 0 2px"
        // image:'mode/chess/difficulty/leader_easy'
      },
      leader_medium: {
        color: "white",
        opacity: 1,
        textShadow: "black 0 0 2px"
        // image:'mode/chess/difficulty/leader_medium'
      },
      leader_hard: {
        color: "white",
        opacity: 1,
        textShadow: "black 0 0 2px"
        // image:'mode/chess/difficulty/leader_hard'
      }
    },
    characterSort: {
      mode_chess: {
        chess_default: ["chess_zhangliao", "chess_huangzhong", "chess_taishici", "chess_sunshangxiang", "chess_diaochan"],
        chess_boss: ["chess_jinchidiao", "chess_beimingjukun", "chess_wuzhaojinlong", "chess_dongzhuo", "chess_xingtian"],
        chess_leader: ["leader_caocao", "leader_liubei", "leader_sunquan", "leader_yuri"]
      }
    },
    characterPack: {
      mode_chess: {
        leader_caocao: {
          sex: "male",
          group: "wei",
          hp: 4,
          skills: ["leader_xiaoxiong"]
        },
        leader_liubei: {
          sex: "male",
          group: "shu",
          hp: 4,
          skills: ["leader_renyi"]
        },
        leader_sunquan: {
          sex: "male",
          group: "wu",
          hp: 4,
          skills: ["leader_mouduan"]
        },
        leader_yuri: {
          sex: "female",
          group: "key",
          hp: 4,
          skills: ["leader_zhenlve"],
          names: "\u4EF2\u6751|\u7531\u7406"
        },
        chess_zhangliao: {
          sex: "male",
          group: "wei",
          hp: 4,
          skills: ["gongji", "zhimingx"]
        },
        chess_huangzhong: {
          sex: "male",
          group: "shu",
          hp: 4,
          skills: ["sanjiansheji", "liegong"]
        },
        chess_taishici: {
          sex: "male",
          group: "wu",
          hp: 4,
          skills: ["gongji", "guanchuan", "pojun"],
          names: "\u592A\u53F2|\u6148"
        },
        chess_sunshangxiang: {
          sex: "female",
          group: "wu",
          hp: 3,
          skills: ["lingdong", "lianshe", "gongji"]
        },
        chess_diaochan: {
          sex: "female",
          group: "qun",
          hp: 3,
          skills: ["xingzhui", "pianyi", "rebiyue"],
          names: "null|null"
        },
        chess_jinchidiao: {
          sex: "male",
          group: "qun",
          hp: 15,
          skills: ["boss_bfengxing", "boss_chiyu"],
          names: "null|null",
          isBoss: true,
          isChessBoss: true
        },
        chess_beimingjukun: {
          sex: "male",
          group: "qun",
          hp: 25,
          skills: ["boss_wuying", "cangming"],
          names: "null|null",
          isBoss: true,
          isChessBoss: true
        },
        chess_wuzhaojinlong: {
          sex: "male",
          group: "qun",
          hp: 30,
          skills: ["boss_tenglong", "boss_wushang"],
          names: "null|null",
          isBoss: true,
          isChessBoss: true
        },
        chess_dongzhuo: {
          sex: "male",
          group: "qun",
          hp: 20,
          skills: ["jiuchi", "boss_stoneqiangzheng", "boss_stonebaolin"],
          isBoss: true,
          isChessBoss: true
        },
        chess_xingtian: {
          sex: "male",
          group: "qun",
          hp: 99,
          skills: ["boss_moyan", "wushuang"],
          names: "null|null",
          isBoss: true,
          isChessBoss: true
        }
      }
    },
    cardPack: {
      mode_chess: ["chess_shezhang", "chess_chuzhang"]
    },
    chess_cardlist: [
      ["heart", 1, "chess_shezhang"],
      ["diamond", 1, "chess_shezhang"],
      ["club", 1, "chess_chuzhang"],
      ["spade", 1, "chess_chuzhang"]
    ],
    rank: {},
    posmap: {},
    help: {
      \u6218\u68CB\u6A21\u5F0F: '<div style="margin:10px">\u5BF9\u9635\u6A21\u5F0F</div><ul style="margin-top:0"><li>n\u4EBA\u5BF9\u6218n\u4EBA\u7684\u6A21\u5F0F\uFF0C\u7531\u5355\u4EBA\u63A7\u5236\uFF0C\u5F00\u59CB\u6E38\u620F\u540E\u968F\u673A\u5206\u914D\u4F4D\u7F6E\u4E0E\u51FA\u724C\u987A\u5E8F<li>\u6BCF\u4EBA\u5728\u51FA\u724C\u9636\u6BB5\u6709\u4E00\u6B21\u79FB\u52A8\u7684\u673A\u4F1A\uFF0C\u53EF\u79FB\u52A8\u7684\u6700\u5927\u8DDD\u79BB\u4E3A2<li>\u4EFB\u4F55\u5361\u724C\u6216\u6280\u80FD\u65E0\u6CD5\u6307\u5B9A\u4F4D\u7F6E\u76F8\u96948\u4E2A\u683C\u4EE5\u4E0A\u7684\u89D2\u8272\u4E3A\u76EE\u6807<li>\u6740\u6B7B\u5BF9\u65B9\u9635\u8425\u7684\u89D2\u8272\u53EF\u6478\u4E00\u5F20\u724C\uFF0C\u6740\u6B7B\u672C\u65B9\u9635\u8425\u65E0\u60E9\u7F5A<li>\u82E5\u5F00\u542F\u4E3B\u5C06\uFF0C\u53CC\u65B9\u5404\u9009\u62E9\u4E00\u540D\u89D2\u8272\u6210\u4E3A\u4E3B\u5C06\u3002\u4E3B\u5C06\u4F53\u529B\u4E0A\u9650\u52A0\u4E00\uFF0C\u4E3B\u5C06\u6B7B\u4EA1\u540E\uFF0C\u82E5\u6709\u526F\u5C06\uFF0C\u526F\u5C06\u4EE3\u66FF\u4E4B\u6210\u4E3A\u4E3B\u5C06\uFF0C\u5426\u5219\u6E38\u620F\u7ED3\u675F<li>\u5F00\u542F\u65E0\u5C3D\u6A21\u5F0F\u540E\uFF0C\u4EFB\u4F55\u4E00\u65B9\u6709\u89D2\u8272\u6B7B\u4EA1\u90FD\u5C06\u9009\u62E9\u4E00\u540D\u65B0\u89D2\u8272\u91CD\u65B0\u52A0\u5165\u6218\u573A\uFF0C\u76F4\u5230\u70B9\u51FB\u5DE6\u4E0A\u89D2\u7684\u7ED3\u675F\u6E38\u620F\u6309\u94AE\u624B\u52A8\u7ED3\u675F\u6E38\u620F\u3002\u7ED3\u675F\u6E38\u620F\u65F6\uFF0C\u6740\u654C\u66F4\u591A\u7684\u4E00\u65B9\u83B7\u80DC<li>\u884C\u52A8\u987A\u5E8F\u4E3A\u6307\u5B9A\u65F6\uFF0C\u53CC\u65B9\u65E0\u8BBA\u5B58\u6D3B\u89D2\u8272\u591A\u5C11\u90FD\u5C06\u8F6E\u6D41\u8FDB\u884C\u884C\u52A8\u3002\u5728\u4E00\u65B9\u6240\u6709\u89D2\u8272\u884C\u52A8\u5B8C\u6BD5\u8FDB\u884C\u4E0B\u4E00\u8F6E\u884C\u52A8\u65F6\uFF0C\u82E5\u5176\u4EBA\u6570\u6BD4\u53E6\u4E00\u65B9\u5C11\uFF0C\u53E6\u4E00\u65B9\u53EF\u6307\u5B9A\u81F3\u591AX\u540D\u89D2\u8272\u540D\u6478\u4E00\u5F20\u724C\uFF0CX\u4E3A\u4EBA\u6570\u4E4B\u5DEE<li>\u5F00\u542F\u6218\u573A\u673A\u5173\u540E\uFF0C\u6BCF\u4E2A\u56DE\u5408\u7ED3\u675F\u65F6\u6709\u4E00\u5B9A\u673A\u7387\u51FA\u73B0\u4E00\u4E2A\u673A\u5173\uFF0C\u8BE5\u673A\u5173\u4E0D\u53C2\u4E0E\u6218\u6597\uFF0C\u5E76\u6709\u4E00\u4E2A\u5F71\u54CD\u5468\u56F4\u6216\u5168\u4F53\u89D2\u8272\u7684\u6548\u679C\u3002\u673A\u5173\u5728\u51FA\u73B0\u540E\u76845~10\u4E2A\u56DE\u5408\u5185\u6D88\u5931<li>\u5F00\u542F\u51FB\u9000\u6548\u679C\u540E\uFF0C\u5F53\u4E00\u540D\u89D2\u8272\u5BF9\u8DDD\u79BB\u4E24\u683C\u4EE5\u5185\u7684\u76EE\u6807\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u53D7\u4F24\u5BB3\u89D2\u8272\u5C06\u6CBF\u53CD\u65B9\u5411\u79FB\u52A8\u4E00\u683C<li>\u6218\u573A\u4E0A\u53EF\u8BBE\u7F6E\u51FA\u73B0\u968F\u673A\u8DEF\u969C\uFF0C\u89D2\u8272\u65E0\u6CD5\u79FB\u52A8\u5230\u8DEF\u969C\u5904\u3002\u5F53\u4E00\u540D\u89D2\u8272\u7684\u5468\u56F4\u56DB\u683C\u6709\u81F3\u5C11\u4E09\u683C\u4E3A\u8DEF\u969C\u6216\u5728\u6218\u573A\u5916\u65F6\uFF0C\u5176\u53EF\u4EE5\u5728\u56DE\u5408\u5185\u6E05\u9664\u4E00\u4E2A\u76F8\u90BB\u8DEF\u969C</ul><div style="margin:10px">\u541B\u4E3B\u6A21\u5F0F</div><ul style="margin-top:0"><li>\u6536\u96C6\u6B66\u5C06\u8FDB\u884C\u6218\u6597\uFF0C\u6839\u636E\u6218\u6597\u96BE\u5EA6\u53CA\u6211\u65B9\u51FA\u573A\u6B66\u5C06\u7684\u5F3A\u5EA6\uFF0C\u6218\u6597\u80DC\u5229\u540E\u5C06\u83B7\u5F97\u6570\u91CF\u4E0D\u7B49\u7684\u91D1\u94B1\u3002\u6CA1\u6709\u541B\u4E3B\u51FA\u573A\u65F6\uFF0C\u83B7\u5F97\u7684\u91D1\u94B1\u8F83\u591A<li>\u91D1\u94B1\u53EF\u4EE5\u7528\u6765\u62DB\u52DF\u968F\u673A\u6B66\u5C06\uFF0C\u62DB\u5230\u5DF2\u6709\u6B66\u5C06\uFF0C\u6216\u9063\u8FD4\u4E0D\u9700\u8981\u7684\u6B66\u5C06\u65F6\u53EF\u5F97\u5230\u62DB\u52DF\u4EE4<li>\u6218\u6597\u4E2D\u6709\u541B\u4E3B\u51FA\u573A\u65F6\u53EF\u62DB\u964D\u654C\u5C06\uFF0C\u6210\u529F\u7387\u53D6\u51B3\u4E8E\u654C\u5C06\u7684\u7A00\u6709\u5EA6\u3001\u5269\u4F59\u4F53\u529B\u503C\u4EE5\u53CA\u624B\u724C\u6570\u3002\u6210\u529F\u540E\u6218\u6597\u7ACB\u5373\u7ED3\u675F\u4E14\u6CA1\u6709\u91D1\u94B1\u5956\u52B1\u3002\u6BCF\u53D1\u52A8\u4E00\u6B21\u62DB\u964D\uFF0C\u65E0\u8BBA\u6210\u529F\u8FD8\u662F\u5931\u8D25\uFF0C\u90FD\u4F1A\u6263\u966410\u62DB\u52DF\u4EE4<li>\u6311\u6218\u6B66\u5C06\u4F1A\u4E0E\u8BE5\u6B66\u5C06\u4EE5\u53CA\u4E0E\u5176\u5F3A\u5EA6\u76F8\u8FD1\u7684\u6B66\u5C06\u8FDB\u884C\u6218\u6597\uFF0C\u654C\u65B9\u4EBA\u6570\u4E0E\u6211\u65B9\u51FA\u573A\u4EBA\u6570\u76F8\u540C\uFF0C\u4F46\u4E0D\u5C11\u4E8E3\u3002\u80DC\u5229\u540E\u53EF\u901A\u8FC7\u62DB\u52DF\u4EE4\u62DB\u52DF\u8BE5\u6B66\u5C06\uFF0C\u666E\u901A/\u7A00\u6709/\u53F2\u8BD7/\u4F20\u8BF4\u6B66\u5C06\u5206\u522B\u9700\u898140/100/400/1600\u62DB\u52DF\u4EE4<li>\u7ADE\u6280\u573A\uFF1A<br>\u968F\u673A\u9009\u62E99\u540D\u6B66\u5C06\uFF0C\u6BCF\u6B21\u6D3E\u51FA1~3\u540D\u6B66\u5C06\u53C2\u6218\u3002\u6218\u6597\u4E2D\u9635\u4EA1\u7684\u6B66\u5C06\u4E0D\u80FD\u518D\u6B21\u4E0A\u573A\u3002<br><br>\u6218\u6597\u540E\u6B66\u5C06\u8FDB\u5165\u75B2\u52B3\u72B6\u6001\uFF0C\u82E5\u7ACB\u5373\u518D\u6B21\u51FA\u573A\u5219\u521D\u59CB\u4F53\u529B\u503C-1\u3002<br><br>\u6218\u6597\u4E2D\u672C\u65B9\u6B66\u5C06\u884C\u52A8\u65F6\u53EF\u53EC\u5524\u540E\u63F4\uFF0C\u4EE4\u4E00\u540D\u672A\u51FA\u573A\u7684\u5DF2\u65B9\u6B66\u5C06\u52A0\u5165\u6218\u6597\u3002\u540E\u63F4\u6B66\u5C06\u5728\u6218\u6597\u7ED3\u675F\u540E\u65E0\u8BBA\u5B58\u6D3B\u4E0E\u5426\u5747\u4E0D\u80FD\u518D\u6B21\u51FA\u573A<br><br>\u5F53\u53D6\u5F9712\u573A\u80DC\u5229\u6216\u6240\u6709\u6B66\u5C06\u5168\u90E8\u9635\u4EA1\u540E\u7ED3\u675F\uFF0C\u5E76\u6839\u636E\u80DC\u573A\u6570\u83B7\u5F97\u968F\u673A\u5956\u52B1<li>\u4FEE\u6539\u91D1\u94B1\uFF1A<br>game.changeMoney<br>\u4FEE\u6539\u62DB\u52DF\u4EE4\uFF1A<br>game.changeDust</ul>'
    }
  };
};
export {
  chess_default as default,
  type
};
