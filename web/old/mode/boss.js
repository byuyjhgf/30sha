import { lib, game, ui, get, ai, _status } from "noname";
const type = "mode";
var boss_default = () => {
  return {
    name: "boss",
    start() {
      "step 0";
      var playback = localStorage.getItem(lib.configprefix + "playback");
      if (playback) {
        ui.create.me();
        ui.arena.style.display = "none";
        ui.system.style.display = "none";
        _status.playback = playback;
        localStorage.removeItem(lib.configprefix + "playback");
        var store = lib.db.transaction(["video"], "readwrite").objectStore("video");
        store.get(parseInt(playback)).onsuccess = function(e) {
          if (e.target.result) {
            game.playVideoContent(e.target.result.video);
          } else {
            alert("\u64AD\u653E\u5931\u8D25\uFF1A\u627E\u4E0D\u5230\u5F55\u50CF");
            game.reload();
          }
        };
        event.finish();
        return;
      }
      for (var i in lib.characterPack.mode_boss) {
        lib.character[i] = lib.characterPack.mode_boss[i];
      }
      for (var i in lib.skill) {
        if (lib.skill[i].seatRelated === true) {
          lib.skill[i] = {};
          if (lib.translate[i + "_info"]) {
            lib.translate[i + "_info"] = "\u6B64\u6A21\u5F0F\u4E0B\u4E0D\u53EF\u7528";
          }
        }
      }
      lib.translate.restart = "\u8FD4\u56DE";
      lib.init.css(lib.assetURL + "layout/mode", "boss");
      if (!_status.banlist) {
        _status.banlist = {};
      }
      game.delay(0.1);
      "step 1";
      var bosslist = ui.create.div("#bosslist.hidden");
      event.bosslist = bosslist;
      lib.setScroll(bosslist);
      if (!lib.config.touchscreen && lib.config.mousewheel) {
        bosslist._scrollspeed = 30;
        bosslist._scrollnum = 10;
        bosslist.onmousewheel = ui.click.mousewheel;
      }
      var onpause = function() {
        ui.window.classList.add("bosspaused");
      };
      var onresume = function() {
        ui.window.classList.remove("bosspaused");
      };
      game.onpause = onpause;
      game.onpause2 = onpause;
      game.onresume = onresume;
      game.onresume2 = onresume;
      ui.create.div(bosslist);
      event.current = null;
      var list = [];
      if (lib.storage.current == void 0) {
        lib.storage.current = "boss_hundun";
      }
      for (var i in lib.character) {
        var info = lib.character[i];
        if (info.isBoss) {
          var player2 = ui.create.player(bosslist).init(i);
          if (lib.characterPack.mode_boss[i] && get.config(i + "_boss_config") == false) {
            player2.style.display = "none";
          }
          if (player2.hp == 0) {
            player2.node.hp.style.display = "none";
          }
          list.push(player2);
          player2.node.hp.classList.add("text");
          player2.node.hp.dataset.condition = "";
          player2.node.hp.innerHTML = info[2];
          if (info[2] == Infinity) {
            player2.node.hp.innerHTML = "\u221E";
          }
          player2.setIdentity(get.rawName(player2.name));
          player2.node.identity.dataset.color = info[5];
          player2.classList.add("bossplayer");
          if (lib.storage.current == i) {
            event.current = player2;
            player2.classList.add("highlight");
            if (!lib.config.continue_name_boss && lib.boss[i] && lib.boss[i].control) {
              _status.bosschoice = lib.boss[i].control();
              _status.bosschoice.name = i;
              _status.bosschoice.link = lib.boss[i].controlid || i;
            }
          }
        }
      }
      if (!list.length) {
        alert("\u6CA1\u6709\u53EF\u6311\u6218\u7684BOSS");
        event.finish();
        lib.init.onfree();
        _status.over = true;
        return;
      }
      if (!event.current) {
        event.current = bosslist.childNodes[1];
        event.current.classList.add("highlight");
      }
      ui.create.div(bosslist);
      ui.create.cardsAsync();
      game.finishCards();
      game.addGlobalSkill("autoswap");
      ui.arena.setNumber(8);
      ui.control.style.transitionProperty = "opacity";
      ui.control.classList.add("bosslist");
      setTimeout(function() {
        ui.control.style.transitionProperty = "";
      }, 1e3);
      ui.window.appendChild(bosslist);
      setTimeout(function() {
        if (event.current) {
          var left = event.current.offsetLeft - (ui.window.offsetWidth - 180) / 2;
          if (bosslist.scrollLeft < left) {
            bosslist.scrollLeft = left;
          }
        }
        bosslist.show();
      }, 200);
      game.me = ui.create.player();
      if (lib.config.continue_name_boss) {
        event.noslide = true;
        lib.init.onfree();
      } else {
        game.chooseCharacter(function(target2) {
          if (event.current) {
            event.current.classList.remove("highlight");
          }
          event.current = target2;
          game.save("current", target2.name);
          target2.classList.add("highlight");
          if (_status.bosschoice) {
            var name = target2.name;
            if (lib.boss[target2.name] && lib.boss[target2.name].controlid) {
              name = lib.boss[target2.name].controlid;
            }
            if (_status.bosschoice.link != name) {
              lib.boss[_status.bosschoice.name].control("cancel", _status.bosschoice);
              _status.bosschoice.classList.remove("disabled");
              _status.bosschoice.close();
              delete _status.bosschoice;
            } else {
              return;
            }
          }
          if (lib.boss[target2.name] && lib.boss[target2.name].control) {
            _status.createControl = ui.control.firstChild;
            _status.bosschoice = lib.boss[target2.name].control();
            _status.bosschoice.name = target2.name;
            _status.bosschoice.link = lib.boss[target2.name].controlid || target2.name;
            if (ui.cheat2 && ui.cheat2.dialog == _status.event.dialog) {
              _status.bosschoice.classList.add("disabled");
            }
            delete _status.createControl;
          }
          game.Check.button(_status.event);
        });
      }
      if (lib.config.test_game) {
        event.current.classList.remove("highlight");
        if (event.current.nextSibling && event.current.nextSibling.classList.contains("player")) {
          event.current = event.current.nextSibling;
        } else {
          event.current = event.current.parentNode.childNodes[1];
        }
        game.save("current", event.current.name);
      }
      "step 2";
      game.bossinfo = lib.boss.global;
      for (var i in lib.boss[event.current.name]) {
        game.bossinfo[i] = lib.boss[event.current.name][i];
      }
      setTimeout(function() {
        ui.control.classList.remove("bosslist");
      }, 500);
      var boss = ui.create.player();
      boss.getId();
      game.boss = boss;
      boss.init(event.current.name);
      boss.side = true;
      if (!event.noslide) {
        var rect = event.current.getBoundingClientRect();
        boss.addTempClass("bossing");
        boss.node.hp.addTempClass("start");
        boss.bossinginfo = [rect.left + rect.width / 2, rect.top + rect.height / 2];
        boss.style.transition = "all 0s";
        boss.node.equips.style.opacity = "0";
      } else {
        boss.addTempClass("start");
      }
      boss.setIdentity("zhu");
      boss.identity = "zhu";
      if (lib.config.continue_name_boss) {
        result = lib.config.continue_name_boss;
        game.saveConfig("continue_name_boss");
      }
      for (var i = 0; i < result.links.length; i++) {
        var player2 = ui.create.player();
        player2.getId();
        player2.init(result.links[i]).addTempClass("start");
        player2.setIdentity("cai");
        player2.identity = "cai";
        player2.side = false;
        game.players.push(player2);
        if (result.boss) {
          if (game.bossinfo.minion) {
            player2.dataset.position = i + 3;
          } else {
            player2.dataset.position = (i + 1) * 2;
          }
        } else {
          player2.dataset.position = i + 1;
        }
        ui.arena.appendChild(player2);
      }
      if (result.boss) {
        game.players.unshift(boss);
        boss.dataset.position = 0;
      } else {
        game.players.push(boss);
        boss.dataset.position = 7;
      }
      if (game.bossinfo.minion) {
        if (!result.boss) {
          boss.dataset.position = 6;
        }
        for (var i in game.bossinfo.minion) {
          var player2 = ui.create.player();
          player2.getId();
          player2.init(game.bossinfo.minion[i]);
          if (boss.bossinginfo) {
            player2.addTempClass("bossing");
            player2.node.hp.addTempClass("start");
            player2.style.transition = "all 0s";
          } else {
            player2.addTempClass("start");
          }
          player2.setIdentity("zhong");
          player2.identity = "zhong";
          player2.side = true;
          game.players.push(player2);
          var num2 = parseInt(i);
          if (result.boss) {
            player2.dataset.position = num2 - 1;
          } else {
            if (num2 == 2) {
              player2.dataset.position = 7;
            } else {
              player2.dataset.position = num2 - 3;
            }
          }
          ui.arena.appendChild(player2);
          if (boss.bossinginfo) {
            var rect = player2.getBoundingClientRect();
            player2.style.transform = "translate(" + (boss.bossinginfo[0] - rect.left - rect.width / 2) + "px," + (boss.bossinginfo[1] - rect.top - rect.height / 2) + "px) scale(1.1)";
            ui.refresh(player2);
            player2.style.transition = "";
            player2.style.transform = "";
          }
        }
      }
      ui.create.me();
      ui.fakeme = ui.create.div(".fakeme.avatar", ui.me);
      if (game.me !== boss) {
        game.singleHandcard = true;
        ui.arena.classList.add("single-handcard");
        ui.window.classList.add("single-handcard");
        game.onSwapControl();
        if (lib.config.show_handcardbutton) {
          lib.setPopped(
            ui.create.system("\u624B\u724C", null, true),
            function() {
              var uiintro = ui.create.dialog("hidden");
              var players2 = game.players.concat(game.dead);
              for (var i2 = 0; i2 < players2.length; i2++) {
                if (players2[i2].side == game.me.side && players2[i2] != game.me) {
                  uiintro.add(get.translation(players2[i2]));
                  var cards2 = players2[i2].getCards("h");
                  if (cards2.length) {
                    uiintro.addSmall(cards2, true);
                  } else {
                    uiintro.add("\uFF08\u65E0\uFF09");
                  }
                }
              }
              return uiintro;
            },
            220
          );
        }
      } else {
        ui.fakeme.style.display = "none";
      }
      if (game.bossinfo.chongzheng) {
        lib.setPopped(
          ui.create.system("\u91CD\u6574", null, true),
          function() {
            var uiintro = ui.create.dialog("hidden");
            uiintro.add("\u91CD\u6574");
            var table = ui.create.div(".bosschongzheng");
            var tr, td, added = false;
            for (var i2 = 0; i2 < game.dead.length; i2++) {
              if (typeof game.dead[i2].storage.boss_chongzheng !== "number") {
                continue;
              }
              added = true;
              tr = ui.create.div(table);
              td = ui.create.div(tr);
              td.innerHTML = get.translation(game.dead[i2]);
              td = ui.create.div(tr);
              if (game.dead[i2].maxHp > 0) {
                td.innerHTML = "\u5269\u4F59" + (game.bossinfo.chongzheng - game.dead[i2].storage.boss_chongzheng) + "\u56DE\u5408";
              } else {
                td.innerHTML = "\u65E0\u6CD5\u91CD\u6574";
              }
            }
            if (!added) {
              uiintro.add('<div class="text center">\uFF08\u65E0\u91CD\u6574\u89D2\u8272\uFF09</div>');
              uiintro.add(ui.create.div(".placeholder.slim"));
            } else {
              uiintro.add(table);
            }
            return uiintro;
          },
          180
        );
      }
      ui.single_swap = ui.create.system(
        "\u6362\u4EBA",
        function() {
          var players2 = get.players(game.me);
          players2.remove(game.boss);
          if (players2.length > 1) {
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
            game.modeSwapPlayer(players2[1]);
          }
        },
        true
      );
      if (get.config("single_control") || game.me == game.boss) {
        ui.single_swap.style.display = "none";
      }
      ui.arena.appendChild(boss);
      if (boss.bossinginfo) {
        var rect = boss.getBoundingClientRect();
        boss.style.transform = "translate(" + (boss.bossinginfo[0] - rect.left - rect.width / 2) + "px," + (boss.bossinginfo[1] - rect.top - rect.height / 2) + "px) scale(1.1)";
        ui.refresh(boss);
        boss.style.transition = "";
        boss.style.transform = "";
        delete boss.bossinginfo;
        setTimeout(function() {
          boss.node.equips.style.opacity = "";
        }, 500);
      }
      event.bosslist.delete();
      game.arrangePlayers();
      for (var i = 0; i < game.players.length; i++) {
        game.players[i].node.action.innerHTML = "\u884C\u52A8";
      }
      var players = get.players(lib.sort.position);
      var info = [];
      for (var i = 0; i < players.length; i++) {
        info.push({
          name: players[i].name1,
          identity: players[i].identity,
          position: players[i].dataset.position
        });
      }
      _status.videoInited = true, info.boss = game.me == game.boss;
      game.addVideo("init", null, info);
      if (game.bossinfo.init) {
        game.bossinfo.init();
      }
      delete lib.boss;
      "step 3";
      if (get.config("single_control")) {
        for (var i = 0; i < game.players.length; i++) {
          if (game.players[i].side == game.me.side) {
            game.addRecentCharacter(game.players[i].name);
          }
        }
      } else {
        game.addRecentCharacter(game.me.name);
      }
      event.trigger("gameStart");
      game.gameDraw(game.boss, game.bossinfo.gameDraw || 4);
      game.bossPhaseLoop();
      setTimeout(function() {
        ui.updatehl();
      }, 200);
    },
    element: {
      player: {
        dieAfter() {
          if (this != game.boss) {
            this.storage.boss_chongzheng = 0;
          }
          if (game.bossinfo.checkResult && game.bossinfo.checkResult(this) === false) {
            return;
          }
          if (this == game.boss || !game.hasPlayer(function(current) {
            return !current.side;
          }, true)) {
            game.checkResult();
          }
        }
      }
    },
    card: {
      niaobaidaowenha: {
        type: "equip",
        subtype: "equip5",
        skills: ["niaobaidaowenha_skill"],
        modeimage: "boss",
        bingzhu: ["\uFA19\u5C71\u8BC6"],
        ai: {
          basic: {
            equipValue: 7.5
          }
        },
        fullskin: true
      },
      goujiangdesidai: {
        type: "equip",
        subtype: "equip1",
        distance: { attackFrom: -6 },
        skills: ["goujiangdesidai_skill"],
        modeimage: "boss",
        bingzhu: ["\u7BDD"],
        ai: {
          basic: {
            equipValue: 7.5
          }
        },
        fullskin: true
      },
      shenzhixiunvfu: {
        type: "equip",
        subtype: "equip2",
        modeimage: "boss",
        fullskin: true,
        bingzhu: ["\u4F50\u85E4\u96CF"]
      },
      gubuzifeng: {
        type: "trick",
        fullskin: true,
        modeimage: "boss",
        enable: true,
        filterTarget(card, player2, target2) {
          return target2 != player2;
        },
        content() {
          target.addTempSkill("gubuzifeng_disable", { player: "phaseAfter" });
          var skills = target.getSkills(null, false);
          for (var i = 0; i < skills.length; i++) {
            if (get.info(skills[i]).charlotte) {
              skills.splice(i--, 1);
            }
          }
          if (skills.length) {
            target.storage.gubuzifeng_disable.push(skills.randomGet());
            target.disableSkill("gubuzifeng_disable", target.storage.gubuzifeng_disable);
          }
        },
        ai: {
          order: 12,
          result: {
            target(player2, target2) {
              return -2;
            }
          }
        }
      },
      lingsheji: {
        type: "equip",
        subtype: "equip5",
        skills: ["lingsheji"],
        bingzhu: ["\u7504\u59EC"],
        modeimage: "boss",
        ai: {
          basic: {
            equipValue: 7.5
          }
        },
        fullskin: true
      },
      shanrangzhaoshu: {
        type: "equip",
        subtype: "equip5",
        skills: ["shanrangzhaoshu"],
        bingzhu: ["\u66F9\u4E15"],
        modeimage: "boss",
        ai: {
          basic: {
            equipValue: 7.5
          }
        },
        fullskin: true
      },
      xingtianpojunfu: {
        type: "equip",
        subtype: "equip1",
        distance: { attackFrom: -3 },
        skills: ["noda_axe"],
        bingzhu: ["\u5F20\u8FBD"],
        modeimage: "boss",
        ai: {
          basic: {
            equipValue: 7.5
          }
        },
        fullskin: true
      },
      jinwuluorigong: {
        type: "equip",
        subtype: "equip1",
        skills: ["iwasawa_crowbow"],
        bingzhu: ["\u7518\u5B81"],
        modeimage: "boss",
        distance: { attackFrom: -8 },
        ai: {
          basic: {
            equipValue: 7.5
          }
        },
        fullskin: true
      },
      boss_mengpohuihun: {
        mode: ["boss"],
        type: "trick",
        modeimage: "boss",
        fullskin: true,
        selectTarget: -1,
        enable: true,
        toself: true,
        multitarget: true,
        global: ["boss_mengpohuihun1"],
        modTarget: true,
        filterTarget(card, player2, target2) {
          return player2 == target2;
        },
        content() {
          game.countPlayer2(function(current) {
            current.enableSkill("boss_wanghun");
          });
        },
        ai: {
          basic: {
            order() {
              return 11;
            },
            useful: [3, 1],
            value: 10
          },
          result: {
            player(player2, target2) {
              if (player2 == game.boss) {
                return -2;
              } else {
                return 5;
              }
            }
          }
        }
      },
      sadouchengbing: {
        fullskin: true,
        type: "trick",
        enable: true,
        selectTarget: -1,
        cardcolor: "red",
        toself: true,
        modeimage: "boss",
        filterTarget(card, player2, target2) {
          return target2 == player2;
        },
        modTarget: true,
        content() {
          var num2 = Math.min(5, target.maxHp);
          if (target.group == "shen") {
            target.draw(num2);
          } else {
            var nh = target.countCards("h");
            if (nh < num2) {
              target.draw(num2 - nh);
            }
          }
        },
        ai: {
          basic: {
            order: 7.2,
            useful: 4.5,
            value: 9.2
          },
          result: {
            target(player2, target2) {
              var num2 = Math.min(5, target2.maxHp);
              if (target2.group == "shen") {
                return Math.sqrt(num2);
              } else {
                var nh = target2.countCards("h");
                if (target2 == player2 && player2.countCards("h", "sadouchengbing")) {
                  nh--;
                }
                if (nh < num2) {
                  return Math.sqrt(num2 - nh);
                }
              }
              return 0;
            }
          },
          tag: {
            draw: 2
          }
        }
      },
      yihuajiemu: {
        type: "trick",
        fullskin: true,
        modeimage: "boss",
        enable: true,
        filterTarget(card, player2, target2) {
          return target2 != player2 && target2.countCards("he");
        },
        content() {
          "step 0";
          if (target.hasSha()) {
            target.chooseToUse(
              function(card, player2, event2) {
                return get.name(card) == "sha" && lib.filter.filterCard.apply(this, arguments);
              },
              "\u4F7F\u7528\u4E00\u5F20\u6740\uFF0C\u6216\u4EA4\u7ED9" + get.translation(player) + "\u4E24\u5F20\u724C"
            );
          } else {
            event.directfalse = true;
          }
          "step 1";
          var nh = target.countCards("he");
          if ((event.directfalse || !result.bool) && nh) {
            if (nh <= 2) {
              event.directcards = true;
            } else {
              target.chooseCard("he", 2, true, "\u5C06\u4E24\u5F20\u724C\u4EA4\u7ED9" + get.translation(player));
            }
          } else {
            event.finish();
          }
          "step 2";
          if (event.directcards) {
            target.give(target.getCards("he"), player);
          } else if (result.bool && result.cards && result.cards.length) {
            target.give(result.cards, player);
          }
        },
        ai: {
          order: 7,
          result: {
            target(player2, target2) {
              if (target2.hasSha() && _status.event.getRand() < 0.5) {
                return 1;
              }
              return -2;
            }
          }
        }
      },
      chiyanzhenhunqin: {
        type: "equip",
        fullskin: true,
        subtype: "equip1",
        bingzhu: ["\u5468\u745C"],
        modeimage: "boss",
        distance: { attackFrom: -3 },
        skills: ["chiyanzhenhunqin"],
        nomod: true,
        nopower: true,
        unique: true,
        ai: {
          equipValue: 5
        }
      },
      juechenjinge: {
        type: "equip",
        fullskin: true,
        bingzhu: ["\u66F9\u64CD"],
        modeimage: "boss",
        subtype: "equip3",
        skills: ["juechenjinge"],
        nomod: true,
        nopower: true,
        unique: true,
        ai: {
          equipValue: 9
        }
      },
      xiuluolianyuji: {
        type: "equip",
        fullskin: true,
        bingzhu: ["\u5415\u5E03"],
        subtype: "equip1",
        modeimage: "boss",
        distance: { attackFrom: -3 },
        skills: ["xiuluolianyuji"],
        nomod: true,
        nopower: true,
        unique: true,
        ai: {
          equipValue: 9
        }
      },
      longfenghemingjian: {
        type: "equip",
        fullskin: true,
        bingzhu: ["\u5218\u5907"],
        modeimage: "boss",
        subtype: "equip1",
        distance: { attackFrom: -2 },
        skills: ["longfenghemingjian"],
        nomod: true,
        nopower: true,
        unique: true,
        ai: {
          equipValue: 9
        }
      },
      qicaishenlu: {
        fullskin: true,
        modeimage: "boss",
        bingzhu: ["\u9646\u900A"],
        type: "equip",
        subtype: "equip4",
        distance: { globalFrom: -1 },
        skills: ["qicaishenlu"],
        nomod: true,
        nopower: true,
        unique: true,
        ai: {
          equipValue: 9
        }
      },
      honghuangzhili: {
        type: "trick",
        enable: true,
        fullskin: true,
        filterTarget: true,
        modeimage: "boss",
        content() {
          if (target.group == "shen") {
            target.addSkill("honghuangzhili");
            if (target.countCards("he")) {
              player.gainPlayerCard(target, "he", true);
            }
          } else {
            target.turnOver();
          }
        },
        ai: {
          order: 4,
          value: 10,
          result: {
            target(player2, target2) {
              if (target2.group == "shen") {
                if (target2.countCards("he")) {
                  return -2;
                }
                return 0;
              } else {
                if (target2.isTurnedOver()) {
                  return 4;
                }
                return -3;
              }
            }
          }
        }
      },
      //三首
      boss_sanshou: {
        fullskin: true,
        modeimage: "boss",
        bingzhu: ["\u5F20\u89D2"],
        type: "equip",
        subtype: "equip2",
        skills: ["sanshou_skill"],
        ai: {
          equipValue: 9
        }
      }
    },
    characterPack: {
      mode_boss: {
        boss_hundun: {
          sex: "male",
          group: "qun",
          hp: 25,
          skills: ["boss_xiongshou", "boss_wuzang", "boss_xiangde", "boss_yinzei", "boss_yinzei_switch"],
          groupInGuozhan: "qun",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "qun"
        },
        boss_qiongqi: {
          sex: "male",
          group: "qun",
          hp: 20,
          maxHp: 25,
          skills: ["boss_xiongshou", "boss_zhue", "boss_futai", "boss_yandu", "boss_yandu_switch"],
          groupInGuozhan: "qun",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "qun"
        },
        boss_taotie: {
          sex: "male",
          group: "qun",
          hp: 20,
          skills: ["boss_xiongshou", "boss_tanyu", "boss_cangmu", "boss_jicai", "boss_jicai_switch"],
          groupInGuozhan: "qun",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "qun"
        },
        boss_taowu: {
          sex: "male",
          group: "qun",
          hp: 25,
          skills: ["boss_xiongshou", "boss_minwan", "boss_nitai", "boss_luanchang", "boss_luanchang_switch"],
          groupInGuozhan: "qun",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "qun"
        },
        boss_zhuyin: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["boss_xiongshou"],
          groupInGuozhan: "qun",
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "qun"
        },
        boss_xiangliu: {
          sex: "male",
          group: "qun",
          hp: 25,
          skills: ["boss_yaoshou", "boss_duqu", "boss_jiushou", "boss_echou", "boss_echou_switch"],
          groupInGuozhan: "qun",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "qun"
        },
        boss_zhuyan: {
          sex: "male",
          group: "qun",
          hp: 25,
          maxHp: 30,
          skills: ["boss_yaoshou", "boss_bingxian", "boss_juyuan", "boss_xushi", "boss_xushi_switch"],
          groupInGuozhan: "qun",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "qun"
        },
        boss_bifang: {
          sex: "male",
          group: "qun",
          hp: 25,
          skills: ["boss_yaoshou", "boss_zhaohuo", "boss_honglianx", "boss_yanyu", "boss_yanyu_switch"],
          groupInGuozhan: "qun",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "qun"
        },
        boss_yingzhao: {
          sex: "male",
          group: "qun",
          hp: 25,
          skills: ["boss_yaoshou", "boss_fengdong", "boss_xunyou", "boss_sipu", "boss_sipu_switch"],
          groupInGuozhan: "qun",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "qun"
        },
        boss_qingmushilian: {
          sex: "male",
          group: "",
          hp: 0,
          skills: ["boss_qingmu", "boss_qingmu_intro1", "boss_qingmu_intro2", "boss_qingmu_intro3"],
          isBoss: true,
          extraModeData: "wu"
        },
        boss_qinglong: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["boss_shenyi", "releiji", "boss_qingmu2"],
          groupInGuozhan: "wu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_mushengoumang: {
          sex: "male",
          group: "shen",
          names: "\u59EC|\u91CD",
          hp: 5,
          skills: ["boss_shenyi", "boss_buchun", "boss_qingmu3"],
          groupInGuozhan: "wu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_shujing: {
          sex: "female",
          group: "shen",
          hp: 2,
          skills: ["boss_cuidu"],
          groupInGuozhan: "wu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_taihao: {
          sex: "male",
          group: "shen",
          names: "\u98CE|\u4F0F\u7FB2",
          hp: 6,
          skills: ["boss_shenyi", "boss_shenen", "boss_qingyi"],
          groupInGuozhan: "wu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_chiyanshilian: {
          sex: "male",
          group: "",
          hp: 0,
          skills: ["boss_chiyan", "boss_chiyan_intro1", "boss_chiyan_intro2", "boss_chiyan_intro3"],
          isBoss: true,
          extraModeData: "zhu"
        },
        boss_zhuque: {
          sex: "female",
          group: "shen",
          hp: 4,
          skills: ["boss_shenyi", "boss_fentian", "boss_chiyan2"],
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_huoshenzhurong: {
          sex: "male",
          group: "shen",
          names: "\u59DC|\u91CD\u9ECE",
          hp: 5,
          skills: ["boss_shenyi", "boss_xingxia", "boss_chiyan3"],
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_yanling: {
          sex: "male",
          group: "shen",
          hp: 4,
          skills: ["boss_huihuo", "boss_furan"],
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_yandi: {
          sex: "male",
          group: "shen",
          names: "\u59DC|\u8F68",
          hp: 6,
          skills: ["boss_shenyi", "boss_shenen", "boss_chiyi"],
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_baimangshilian: {
          sex: "male",
          group: "",
          hp: 0,
          skills: ["boss_baimang", "boss_baimang_intro1", "boss_baimang_intro2", "boss_baimang_intro3"],
          isBoss: true,
          extraModeData: "qun"
        },
        boss_baihu: {
          sex: "male",
          group: "shen",
          hp: 4,
          skills: ["boss_shenyi", "boss_kuangxiao", "boss_baimang2"],
          groupInGuozhan: "qun",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_jinshenrushou: {
          sex: "male",
          group: "shen",
          names: "\u5B34|\u8BE5",
          hp: 5,
          skills: ["boss_shenyi", "boss_xingqiu", "boss_baimang3"],
          groupInGuozhan: "qun",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_mingxingzhu: {
          sex: "female",
          group: "shen",
          hp: 3,
          skills: ["boss_qingzhu", "boss_jiazu", "boss_jiding"],
          groupInGuozhan: "qun",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_shaohao: {
          sex: "male",
          group: "shen",
          names: "\u5B34|\u631A",
          hp: 6,
          skills: ["boss_shenyi", "boss_shenen", "boss_baiyi"],
          groupInGuozhan: "qun",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_xuanlinshilian: {
          sex: "male",
          group: "",
          hp: 0,
          skills: ["boss_xuanlin", "boss_xuanlin_intro1", "boss_xuanlin_intro2", "boss_xuanlin_intro3"],
          isBoss: true,
          extraModeData: "wei"
        },
        boss_xuanwu: {
          sex: "male",
          group: "shen",
          hp: 4,
          skills: ["boss_shenyi", "boss_lingqu", "boss_xuanlin2"],
          groupInGuozhan: "wei",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_shuishengonggong: {
          sex: "male",
          group: "shen",
          names: "\u59DC|\u5171\u5DE5",
          hp: 5,
          skills: ["boss_shenyi", "boss_juehong", "boss_xuanlin3"],
          groupInGuozhan: "wei",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_shuishenxuanming: {
          sex: "female",
          group: "shen",
          names: "\u5B34|\u79BA\u5F3A",
          hp: 5,
          skills: ["boss_shenyi", "boss_zirun", "boss_xuanlin3"],
          groupInGuozhan: "wei",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_zhuanxu: {
          sex: "male",
          group: "shen",
          names: "\u59EC|\u989B\u987C",
          hp: 6,
          skills: ["boss_shenyi", "boss_shenen", "boss_zaoyi"],
          groupInGuozhan: "wei",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_zhuoguiquxie: {
          sex: "male",
          group: "",
          hp: 0,
          skills: ["boss_bianshen", "boss_bianshen_intro1", "boss_bianshen_intro2", "boss_bianshen_intro3", "boss_bianshen_intro4"],
          isBoss: true,
          extraModeData: "shu"
        },
        boss_nianshou_heti: {
          sex: "male",
          group: "shen",
          hp: 12,
          skills: ["boss_nianrui", "boss_mengtai", "boss_nbianshen", "boss_nbianshenx"],
          groupInGuozhan: "shu",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "shu"
        },
        boss_nianshou_jingjue: {
          sex: "male",
          group: "shen",
          hp: 12,
          skills: ["boss_nianrui", "boss_mengtai", "boss_jingjue", "boss_nbianshen"],
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "shu"
        },
        boss_nianshou_renxing: {
          sex: "male",
          group: "shen",
          hp: 12,
          skills: ["boss_nianrui", "boss_mengtai", "boss_renxing", "boss_nbianshen"],
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "shu"
        },
        boss_nianshou_ruizhi: {
          sex: "male",
          group: "shen",
          hp: 12,
          skills: ["boss_nianrui", "boss_mengtai", "boss_ruizhi", "boss_nbianshen"],
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "shu"
        },
        boss_nianshou_baonu: {
          sex: "male",
          group: "shen",
          hp: 12,
          skills: ["boss_nianrui", "boss_mengtai", "boss_nbaonu", "boss_shouyi", "boss_nbianshen"],
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "shu"
        },
        boss_baiwuchang: {
          sex: "male",
          group: "shen",
          names: "\u8C22|\u5FC5\u5B89",
          hp: 9,
          skills: ["boss_baolian", "boss_qiangzheng", "boss_zuijiu", "juece", "boss_bianshen4"],
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_heiwuchang: {
          sex: "male",
          group: "shen",
          names: "\u8303|\u65E0\u6551",
          hp: 9,
          skills: ["boss_guiji", "boss_taiping", "boss_suoming", "boss_xixing", "boss_bianshen4"],
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_luocha: {
          sex: "female",
          group: "shen",
          hp: 12,
          skills: ["boss_modao", "boss_yushou", "yizhong", "boss_moyany"],
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_yecha: {
          sex: "male",
          group: "shen",
          hp: 11,
          skills: ["boss_modao", "boss_mojian", "bazhen", "boss_danshu"],
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_niutou: {
          sex: "male",
          group: "shen",
          hp: 7,
          skills: ["boss_baolian", "niepan", "boss_manjia", "boss_xiaoshou", "boss_bianshen3"],
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_mamian: {
          sex: "male",
          group: "shen",
          hp: 6,
          skills: ["boss_guiji", "fankui", "boss_lianyu", "juece", "boss_bianshen3"],
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_chi: {
          sex: "male",
          group: "shen",
          hp: 5,
          skills: ["boss_guimei", "boss_didong", "boss_shanbeng", "boss_bianshen2"],
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_mo: {
          sex: "female",
          group: "shen",
          hp: 5,
          skills: ["boss_guimei", "enyuan", "boss_beiming", "boss_bianshen2"],
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_wang: {
          sex: "male",
          group: "shen",
          hp: 5,
          skills: ["boss_guimei", "boss_luolei", "huilei", "boss_bianshen2"],
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_liang: {
          sex: "female",
          group: "shen",
          hp: 5,
          skills: ["boss_guimei", "boss_guihuo", "boss_minbao", "boss_bianshen2"],
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_qinguangwang: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["boss_panguan", "boss_juhun", "boss_wangxiang", "boss_newhuanren"],
          names: "\u848B|\u6B46",
          groupInGuozhan: "shu",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "shu"
        },
        boss_chujiangwang: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["weimu", "refankui", "boss_bingfeng"],
          names: "\u5389|\u6E29",
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_songdiwang: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["boss_heisheng", "boss_shengfu", "enyuan"],
          names: "\u4F59|\u61C3",
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_wuguanwang: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["boss_zhiwang", "boss_gongzheng", "boss_xuechi"],
          names: "\u5415|\u5CB1",
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_yanluowang: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["boss_tiemian", "boss_zhadao", "boss_zhuxin"],
          names: "\u5305|\u62EF",
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_bianchengwang: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["boss_leizhou", "boss_leifu", "boss_leizhu"],
          names: "\u6BD5|\u5143\u5BBE",
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_taishanwang: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["boss_fudu", "boss_kujiu", "boss_renao"],
          names: "\u8463|\u548C",
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_dushiwang: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["boss_remen", "boss_zhifen", "boss_huoxing"],
          names: "\u9EC4|\u4E2D\u5EB8",
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_pingdengwang: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["boss_suozu", "boss_abi", "boss_pingdeng"],
          names: "\u9646|\u6E38",
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_zhuanlunwang: {
          sex: "male",
          group: "qun",
          hp: 6,
          skills: ["boss_modao", "boss_lunhui", "boss_wangsheng", "boss_zlfanshi"],
          names: "\u859B|\u793C",
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_mengpo: {
          sex: "female",
          group: "qun",
          names: "\u5B5F|\u59DC\u5973",
          hp: 3,
          skills: ["boss_shiyou", "boss_wanghun", "boss_wangshi"],
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_dizangwang: {
          sex: "male",
          group: "qun",
          names: "\u91D1|\u4E54\u89C9",
          hp: 8,
          skills: ["boss_bufo", "boss_wuliang", "boss_dayuan", "boss_diting"],
          groupInGuozhan: "shu",
          isHiddenBoss: true,
          isBossAllowed: true
        },
        boss_shikieiki: {
          sex: "female",
          group: "qun",
          hp: 8,
          skills: ["boss_yingzhong"],
          names: "\u591C\u9B54\u4ED9\u90A3\u5EA6|\u56DB\u5B63\u6620\u59EC",
          groupInGuozhan: "qun",
          isBoss: true,
          isHiddenBoss: false,
          isBossAllowed: true
        },
        boss_lvbu1: {
          sex: "male",
          group: "shen",
          hp: 8,
          skills: ["mashu", "wushuang", "boss_baonu", "boss_jingjia", "boss_aozhan"],
          names: "\u5415|\u5E03",
          groupInGuozhan: "qun",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "qun"
        },
        boss_lvbu2: {
          sex: "male",
          group: "shen",
          hp: 6,
          skills: ["mashu", "wushuang", "xiuluo", "shenwei", "shenji"],
          names: "\u5415|\u5E03",
          groupInGuozhan: "qun",
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "qun"
        },
        boss_lvbu3: {
          sex: "male",
          group: "shen",
          hp: 6,
          skills: ["wushuang", "shenqu", "jiwu"],
          names: "\u5415|\u5E03",
          groupInGuozhan: "qun",
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "qun"
        },
        boss_caocao: {
          sex: "male",
          group: "shen",
          hp: 12,
          skills: ["boss_guixin", "xiongcai"],
          names: "\u66F9|\u64CD",
          groupInGuozhan: "wei",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "wei"
        },
        boss_guojia: {
          sex: "male",
          group: "shen",
          hp: 4,
          skills: ["tiandu", "boss_guimou", "boss_yuance", "boss_qizuo"],
          names: "\u90ED|\u5609",
          groupInGuozhan: "wei",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "zhu"
        },
        boss_zhangchunhua: {
          sex: "female",
          group: "shen",
          hp: 4,
          skills: ["jueqing", "boss_wuxin", "shangshix"],
          names: "\u5F20|\u6625\u534E",
          groupInGuozhan: "wei",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "wei"
        },
        boss_zhenji: {
          sex: "female",
          group: "shen",
          hp: 4,
          skills: ["tashui", "lingbo", "jiaoxia", "fanghua"],
          names: "\u7504|\u5B93",
          groupInGuozhan: "wei",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "wei"
        },
        boss_liubei: {
          sex: "male",
          group: "shen",
          hp: 8,
          skills: ["xiaoxiong", "boss_zhangwu"],
          names: "\u5218|\u5907",
          groupInGuozhan: "shu",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "qun"
        },
        boss_zhugeliang: {
          sex: "male",
          group: "shen",
          hp: Infinity,
          skills: ["xiangxing", "yueyin", "fengqi", "gaiming"],
          names: "\u8BF8\u845B|\u4EAE",
          groupInGuozhan: "shu",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "qun"
        },
        boss_huangyueying: {
          sex: "female",
          group: "shen",
          hp: 4,
          skills: ["boss_gongshen", "boss_jizhi", "qicai", "boss_guiyin"],
          names: "\u9EC4|\u6708\u82F1",
          groupInGuozhan: "shu",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "wei"
        },
        boss_pangtong: {
          sex: "male",
          group: "shen",
          hp: 4,
          skills: ["boss_tianyu", "qiwu", "niepan", "boss_yuhuo"],
          names: "\u5E9E|\u7EDF",
          groupInGuozhan: "shu",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "zhu"
        },
        boss_zhouyu: {
          sex: "male",
          group: "shen",
          hp: 6,
          skills: ["huoshen", "boss_honglian", "boss_xianyin"],
          names: "\u5468|\u745C",
          groupInGuozhan: "wu",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "zhu"
        },
        boss_caiwenji: {
          sex: "female",
          group: "shen",
          hp: 4,
          skills: ["beige", "boss_hujia", "boss_guihan"],
          names: "\u8521|\u7430",
          groupInGuozhan: "qun",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "wei"
        },
        boss_zhangjiao: {
          sex: "male",
          group: "shen",
          hp: 8,
          skills: ["boss_leiji", "tiandao", "jidian"],
          names: "\u5F20|\u89D2",
          groupInGuozhan: "qun",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "shu"
        },
        boss_zuoci: {
          sex: "male",
          group: "shen",
          hp: 0,
          skills: ["huanhua"],
          names: "\u5DE6|\u6148",
          groupInGuozhan: "qun",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "shu"
        },
        boss_diaochan: {
          sex: "female",
          group: "shen",
          names: "\u8C82|\u8749",
          hp: 4,
          skills: ["fengwu", "yunshen", "lianji", "boss_wange", "yuehun"],
          groupInGuozhan: "qun",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "qun"
        },
        boss_huatuo: {
          sex: "male",
          group: "shen",
          hp: 6,
          skills: ["chulao", "mazui", "boss_shengshou", "guizhen", "wuqin"],
          names: "\u534E|\u4F57",
          groupInGuozhan: "qun",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "wu"
        },
        boss_dongzhuo: {
          sex: "male",
          group: "shen",
          hp: 20,
          skills: ["jiuchi", "boss_qiangzheng", "boss_baolin"],
          names: "\u8463|\u5353",
          groupInGuozhan: "qun",
          isBoss: true,
          isBossAllowed: true,
          extraModeData: "shu"
        },
        boss_sunce: {
          sex: "male",
          group: "shen",
          hp: 1,
          maxHp: 8,
          skills: ["boss_jiang", "boss_hunzi", "boss_hunyou", "boss_taoni"],
          names: "\u5B59|\u7B56",
          groupInGuozhan: "qun",
          isBoss: true,
          isBossAllowed: true,
          initFilters: ["noZhuHp", "noZhuSkill"],
          dieAudios: ["sunce"],
          extraModeData: "wu"
        },
        boss_nianshou: {
          sex: "male",
          group: "shen",
          hp: Infinity,
          skills: ["boss_nianrui", "boss_qixiang", "boss_damagecount"],
          isBoss: true,
          extraModeData: "shu"
        }
      }
    },
    cardPack: {
      mode_boss: ["honghuangzhili", "sadouchengbing", "yihuajiemu", "chiyanzhenhunqin", "juechenjinge", "xiuluolianyuji", "longfenghemingjian", "qicaishenlu", "hongmianbaihuapao", "boss_mengpohuihun", "lingsheji", "shanrangzhaoshu", "jinwuluorigong", "xingtianpojunfu", "gubuzifeng", "boss_sanshou"]
    },
    init() {
      for (var i in lib.characterPack.mode_boss) {
        if (!lib.characterPack.mode_boss[i].names) {
          lib.characterPack.mode_boss[i].names = "null|null";
        }
        if (lib.characterPack.mode_boss[i].isHiddenBoss) {
          continue;
        }
        lib.mode.boss.config[i + "_boss_config"] = {
          name: get.translation(i),
          init: true,
          unfrequent: true
        };
      }
    },
    characterSubstitute: {
      boss_mingxingzhu: [["boss_mingxingzhu_shadow", ["img:image/mode/boss/character/boss_mingxingzhu_shadow.jpg"]]]
    },
    game: {
      reserveDead: true,
      addBossFellow(position, name) {
        var fellow = game.addFellow(position, name, "zoominanim");
        fellow.directgain(get.cards(4));
        fellow.side = true;
        fellow.identity = "zhong";
        fellow.setIdentity("zhong");
        game.addVideo("setIdentity", fellow, "zhong");
      },
      changeBoss(name, player2) {
        if (!player2) {
          if (game.additionaldead) {
            game.additionaldead.push(game.boss);
          } else {
            game.additionaldead = [game.boss];
          }
          player2 = game.boss;
          delete game.boss;
        }
        player2.delete();
        game.players.remove(player2);
        game.dead.remove(player2);
        var boss = ui.create.player();
        boss.getId();
        boss.init(name);
        boss.side = true;
        game.addVideo("bossSwap", player2, (game.boss ? "_" : "") + boss.name);
        boss.dataset.position = player2.dataset.position;
        if (game.me == player2) {
          game.swapControl(boss);
        }
        game.players.push(boss.addTempClass("zoominanim"));
        game.arrangePlayers();
        if (!game.boss) {
          game.boss = boss;
          boss.setIdentity("zhu");
          boss.identity = "zhu";
        } else {
          boss.setIdentity("zhong");
          boss.identity = "zhong";
        }
        ui.arena.appendChild(boss);
        boss.directgain(get.cards(4));
      },
      checkResult() {
        if (game.boss == game.me) {
          game.over(game.boss.isAlive());
        } else {
          game.over(!game.boss.isAlive());
        }
      },
      getVideoName() {
        var str = get.translation(game.me.name);
        if (game.me.name2) {
          str += "/" + get.translation(game.me.name2);
        }
        var str2 = "\u6311\u6218";
        if (game.me != game.boss) {
          str2 += " - " + get.translation(game.boss);
        }
        var name = [str, str2];
        return name;
      },
      bossPhaseLoop() {
        const next = game.createEvent("phaseLoop");
        if (game.bossinfo.loopFirst) {
          next.player = game.bossinfo.loopFirst();
        } else {
          next.player = game.boss;
        }
        _status.looped = true;
        next.setContent([
          async (event2, trigger2, player2) => {
            if (player2.chongzheng) {
              player2.chongzheng = false;
            } else if (player2.isDead()) {
              if (player2.hp < 0) {
                player2.hp = 0;
              }
              player2.storage.boss_chongzheng++;
              if (player2.maxHp > 0 && game.bossinfo.chongzheng) {
                if (player2.hp < player2.maxHp) {
                  player2.hp++;
                } else if (player2.countCards("h") < 4) {
                  var card = get.cards()[0];
                  var sort = lib.config.sort_card(card);
                  var position = sort > 0 ? player2.node.handcards1 : player2.node.handcards2;
                  card.fix();
                  card.addTempClass("start");
                  position.insertBefore(card, position.firstChild);
                }
                player2.update();
                if (player2.storage.boss_chongzheng >= game.bossinfo.chongzheng) {
                  player2.revive(player2.hp);
                }
              }
              if (game.bossinfo.loopType == 2) {
                game.boss.chongzheng = true;
              }
            } else {
              if (player2.identity == "zhu" && game.boss != player2) {
                player2 = game.boss;
              }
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
                  game.log();
                  await event2.trigger("roundEnd");
                }
              }
              event2.next.push(phase);
              await phase;
            }
            await event2.trigger("phaseOver");
          },
          async (event2, trigger2, player2) => {
            if (game.bossinfo.loopType == 2) {
              _status.roundStart = true;
              if (event2.player == game.boss) {
                if (!_status.last || _status.last.nextSeat == game.boss) {
                  event2.player = game.boss.nextSeat;
                  delete _status.roundStart;
                } else {
                  event2.player = _status.last.nextSeat;
                }
              } else {
                _status.last = player2;
                event2.player = game.boss;
              }
            } else {
              event2.player = event2.player.nextSeat;
            }
            event2.goto(0);
          }
        ]);
      },
      onSwapControl() {
        if (game.me == game.boss) {
          return;
        }
        game.addVideo("onSwapControl");
        var name = game.me.name;
        if (ui.fakeme && ui.fakeme.current != name) {
          ui.fakeme.current = name;
          if (ui.versushighlight && ui.versushighlight != game.me) {
            ui.versushighlight.classList.remove("current_action");
          }
          ui.versushighlight = game.me;
          game.me.classList.add("current_action");
          ui.fakeme.style.backgroundImage = game.me.node.avatar.style.backgroundImage;
        }
        ui.updatehl();
      },
      modeSwapPlayer(player2) {
        var bool = game.me == game.boss || player2 == game.boss;
        game.swapControl(player2);
        game.onSwapControl();
        if (!bool) {
          return;
        }
        if (game.me == game.boss) {
          game.singleHandcard = false;
          ui.arena.classList.remove("single-handcard");
          ui.window.classList.remove("single-handcard");
          ui.fakeme.style.display = "none";
          game.me.dataset.position = 0;
          game.me.nextSeat.dataset.position = 2;
          game.me.nextSeat.nextSeat.dataset.position = 4;
          game.me.nextSeat.nextSeat.nextSeat.dataset.position = 6;
        } else {
          game.singleHandcard = true;
          ui.arena.classList.add("single-handcard");
          ui.window.classList.add("single-handcard");
          ui.fakeme.style.display = "";
          game.boss.dataset.position = 7;
          game.boss.nextSeat.dataset.position = 1;
          game.boss.nextSeat.nextSeat.dataset.position = 2;
          game.boss.nextSeat.nextSeat.nextSeat.dataset.position = 3;
          if (game.me && game.me.node.handcards2.childNodes.length) {
            while (game.me.node.handcards2.childNodes.length) {
              game.me.node.handcards1.appendChild(game.me.node.handcards2.firstChild);
            }
          }
        }
      },
      chooseCharacter(func) {
        var next = game.createEvent("chooseCharacter");
        next.showConfig = true;
        next.customreplacetarget = func;
        next.ai = function(player2, list) {
          if (get.config("double_character")) {
            player2.init(list[0], list[1]);
          } else {
            player2.init(list[0]);
          }
        };
        next.setContent(function() {
          "step 0";
          var i;
          var list = [];
          event.list = list;
          for (i in lib.character) {
            if (lib.character[i].isMinskin) {
              continue;
            }
            if (lib.character[i].isBoss) {
              continue;
            }
            if (lib.character[i].isHiddenBoss) {
              continue;
            }
            if (lib.character[i].isAiForbidden) {
              continue;
            }
            if (lib.config.forbidboss.includes(i)) {
              continue;
            }
            if (lib.filter.characterDisabled(i)) {
              continue;
            }
            list.push(i);
          }
          list.randomSort();
          var dialog = ui.create.dialog("\u9009\u62E9\u53C2\u6218\u89D2\u8272", "hidden");
          dialog.classList.add("fixed");
          ui.window.appendChild(dialog);
          dialog.classList.add("bosscharacter");
          dialog.classList.add("modeshortcutpause");
          dialog.classList.add("withbg");
          dialog.add([list.slice(0, 20), "character"]);
          dialog.noopen = true;
          var next2 = game.me.chooseButton(dialog, true).set("onfree", true);
          next2._triggered = null;
          next2.custom.replace.target = event.customreplacetarget;
          next2.selectButton = [3, 3];
          next2.filterButton = function(button) {
            let { current } = get.event().getParent("game");
            if (current) {
              let { name } = current;
              let banrule = _status.banlist[name];
              if (!banrule) {
                return true;
              }
              let { link } = button;
              if (Array.isArray(banrule)) {
                if (banrule.includes(link)) {
                  return false;
                }
              } else if (typeof banrule === "function") {
                return banrule(button);
              }
            }
            return true;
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
            _status.event.dialog.buttons = ui.create.buttons(list.slice(0, 20), "character", buttons);
            _status.event.dialog.content.insertBefore(buttons, node);
            buttons.addTempClass("start");
            node.remove();
            game.uncheck();
            game.check();
          };
          ui.create.cheat = function() {
            _status.createControl = ui.cheat2 || event.asboss;
            ui.cheat = ui.create.control("\u66F4\u6362", event.changeDialog);
            delete _status.createControl;
          };
          var createCharacterDialog = function() {
            event.dialogxx = ui.create.characterDialog();
            event.dialogxx.classList.add("bosscharacter");
            event.dialogxx.classList.add("withbg");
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
            _status.createControl = event.asboss;
            ui.cheat2 = ui.create.control("\u81EA\u7531\u9009\u5C06", function() {
              if (this.dialog == _status.event.dialog) {
                if (game.changeCoin) {
                  game.changeCoin(10);
                }
                this.dialog.close();
                _status.event.dialog = this.backup;
                ui.window.appendChild(this.backup);
                delete this.backup;
                game.uncheck();
                game.check();
                if (ui.cheat) {
                  ui.cheat.addTempClass("controlpressdownx", 500);
                  ui.cheat.classList.remove("disabled");
                }
                if (_status.bosschoice) {
                  _status.bosschoice.addTempClass("controlpressdownx", 500);
                  _status.bosschoice.classList.remove("disabled");
                }
              } else {
                if (game.changeCoin) {
                  game.changeCoin(-10);
                }
                this.backup = _status.event.dialog;
                _status.event.dialog.close();
                _status.event.dialog = _status.event.parent.dialogxx;
                this.dialog = _status.event.dialog;
                ui.window.appendChild(this.dialog);
                game.uncheck();
                game.check();
                if (ui.cheat) {
                  ui.cheat.classList.add("disabled");
                }
                if (_status.bosschoice) {
                  _status.bosschoice.classList.add("disabled");
                }
              }
            });
            if (lib.onfree) {
              ui.cheat2.classList.add("disabled");
            }
            delete _status.createControl;
          };
          if (!ui.cheat && get.config("change_choice")) {
            ui.create.cheat();
          }
          if (!ui.cheat2 && get.config("free_choose")) {
            ui.create.cheat2();
          }
          event.asboss = ui.create.control("\u5E94\u6218", function() {
            event.boss = true;
            event.enemy = [];
            for (var i2 = 0; i2 < ui.selected.buttons.length; i2++) {
              event.enemy.push(ui.selected.buttons[i2].link);
              event.list.remove(ui.selected.buttons[i2].link);
            }
            while (event.enemy.length < 3) {
              var name = event.list.filter((name2) => {
                let { current } = get.event().getParent("game");
                if (!current) {
                  return true;
                }
                let banrule = _status.banlist[current == null ? void 0 : current.name];
                if (!banrule) {
                  return true;
                }
                if (Array.isArray(banrule)) {
                  if (banrule.includes(name2)) {
                    return false;
                  }
                } else if (typeof banrule === "function") {
                  return banrule({ link: name2 });
                }
                return true;
              }).randomRemove();
              if (lib.boss[lib.storage.current] && lib.boss[lib.storage.current].randchoice) {
                name = lib.boss[lib.storage.current].randchoice(name, event.enemy);
              }
              if (name) {
                event.enemy.push(name);
              } else {
                break;
              }
            }
            game.uncheck();
            if (ui.confirm) {
              ui.confirm.close();
            }
            game.resume();
          });
          "step 1";
          if (ui.cheat) {
            ui.cheat.close();
            delete ui.cheat;
          }
          if (ui.cheat2) {
            ui.cheat2.close();
            delete ui.cheat2;
          }
          event.asboss.close();
          if (_status.bosschoice) {
            _status.bosschoice.close();
            delete _status.bosschoice;
          }
          if (event.boss) {
            event.result = {
              boss: true,
              links: event.enemy
            };
          } else {
            event.result = {
              boss: false,
              links: result.links
            };
            _status.coinCoeff = get.coinCoeff(result.links);
          }
        });
        return next;
      }
    },
    boss: {
      boss_qiongqi: {
        chongzheng: 0,
        loopFirst() {
          return game.boss.nextSeat.nextSeat;
        },
        gameDraw(player2) {
          return player2 == game.boss ? 8 : 4;
        },
        minion: {
          2: "boss_zhuyin",
          8: "boss_zhuyin"
        },
        randchoice() {
          return lib.boss.boss_taowu.randchoice.apply(this, arguments);
        },
        controlid: "shenwuzaishi",
        control() {
          return lib.boss.boss_taowu.control.apply(this, arguments);
        },
        init() {
          return lib.boss.boss_taowu.init.apply(this, arguments);
        }
      },
      boss_xiangliu: {
        chongzheng: 0,
        loopFirst() {
          return game.boss.nextSeat.nextSeat;
        },
        gameDraw(player2) {
          return player2 == game.boss ? 8 : 4;
        },
        minion: {
          2: "boss_zhuyin",
          8: "boss_zhuyin"
        },
        randchoice() {
          return lib.boss.boss_taowu.randchoice.apply(this, arguments);
        },
        controlid: "shenwuzaishi",
        control() {
          return lib.boss.boss_taowu.control.apply(this, arguments);
        },
        init() {
          return lib.boss.boss_taowu.init.apply(this, arguments);
        }
      },
      boss_zhuyan: {
        chongzheng: 0,
        loopFirst() {
          return game.boss.nextSeat.nextSeat;
        },
        gameDraw(player2) {
          return player2 == game.boss ? 8 : 4;
        },
        minion: {
          2: "boss_zhuyin",
          8: "boss_zhuyin"
        },
        randchoice() {
          return lib.boss.boss_taowu.randchoice.apply(this, arguments);
        },
        controlid: "shenwuzaishi",
        control() {
          return lib.boss.boss_taowu.control.apply(this, arguments);
        },
        init() {
          return lib.boss.boss_taowu.init.apply(this, arguments);
        }
      },
      boss_bifang: {
        chongzheng: 0,
        loopFirst() {
          return game.boss.nextSeat.nextSeat;
        },
        gameDraw(player2) {
          return player2 == game.boss ? 8 : 4;
        },
        minion: {
          2: "boss_zhuyin",
          8: "boss_zhuyin"
        },
        randchoice() {
          return lib.boss.boss_taowu.randchoice.apply(this, arguments);
        },
        controlid: "shenwuzaishi",
        control() {
          return lib.boss.boss_taowu.control.apply(this, arguments);
        },
        init() {
          return lib.boss.boss_taowu.init.apply(this, arguments);
        }
      },
      boss_yingzhao: {
        chongzheng: 0,
        loopFirst() {
          return game.boss.nextSeat.nextSeat;
        },
        gameDraw(player2) {
          return player2 == game.boss ? 8 : 4;
        },
        minion: {
          2: "boss_zhuyin",
          8: "boss_zhuyin"
        },
        randchoice() {
          return lib.boss.boss_taowu.randchoice.apply(this, arguments);
        },
        controlid: "shenwuzaishi",
        control() {
          return lib.boss.boss_taowu.control.apply(this, arguments);
        },
        init() {
          return lib.boss.boss_taowu.init.apply(this, arguments);
        }
      },
      boss_hundun: {
        chongzheng: 0,
        loopFirst() {
          return game.boss.nextSeat.nextSeat;
        },
        gameDraw(player2) {
          return player2 == game.boss ? 8 : 4;
        },
        minion: {
          2: "boss_zhuyin",
          8: "boss_zhuyin"
        },
        randchoice() {
          return lib.boss.boss_taowu.randchoice.apply(this, arguments);
        },
        controlid: "shenwuzaishi",
        control() {
          return lib.boss.boss_taowu.control.apply(this, arguments);
        },
        init() {
          return lib.boss.boss_taowu.init.apply(this, arguments);
        }
      },
      boss_taotie: {
        chongzheng: 0,
        loopFirst() {
          return game.boss.nextSeat.nextSeat;
        },
        gameDraw(player2) {
          return player2 == game.boss ? 8 : 4;
        },
        minion: {
          2: "boss_zhuyin",
          8: "boss_zhuyin"
        },
        randchoice() {
          return lib.boss.boss_taowu.randchoice.apply(this, arguments);
        },
        controlid: "shenwuzaishi",
        control() {
          return lib.boss.boss_taowu.control.apply(this, arguments);
        },
        init() {
          return lib.boss.boss_taowu.init.apply(this, arguments);
        }
      },
      boss_taowu: {
        chongzheng: 0,
        loopFirst() {
          return game.boss.nextSeat.nextSeat;
        },
        gameDraw(player2) {
          return player2 == game.boss ? 8 : 4;
        },
        minion: {
          2: "boss_zhuyin",
          8: "boss_zhuyin"
        },
        randchoice(name, list) {
          if (Math.random() > 1 / 3) {
            return name;
          } else {
            var arr = ["shen_caocao", "shen_simayi", "shen_guanyu", "shen_zhugeliang", "shen_zhaoyun", "shen_zhouyu", "shen_lvmeng", "shen_lvbu", "shen_liubei", "shen_luxun", "shen_ganning", "ol_zhangliao", "shen_zhenji", "shen_caopi", "key_kagari", "key_shiki", "db_key_hina", "shen_sunquan", "junk_zhangjiao"];
            arr.removeArray(list);
            return arr.randomGet();
          }
        },
        controlid: "shenwuzaishi",
        control(type2, control) {
          if (type2 == "cancel") {
            if (!control.classList.contains("glow")) {
              return;
            }
            var dialog = control.dialog;
            dialog.content.removeChild(control.backup1);
            dialog.buttons.removeArray(control.backup2);
            game.uncheck();
            game.check();
          } else {
            var control = ui.create.control("\u795E\u5C06", function() {
              if (ui.cheat2 && ui.cheat2.dialog == _status.event.dialog) {
                return;
              }
              var dialog2 = _status.event.dialog;
              this.dialog = dialog2;
              if (this.classList.contains("glow")) {
                this.backup1.remove();
                dialog2.buttons.removeArray(this.backup2);
              } else {
                var links = [];
                for (var i = 0; i < dialog2.buttons.length; i++) {
                  links.push(dialog2.buttons[i].link);
                }
                for (var i = 0; i < this.backup2.length; i++) {
                  if (links.includes(this.backup2[i].link)) {
                    this.backup2[i].style.display = "none";
                  } else {
                    this.backup2[i].style.display = "";
                  }
                }
                dialog2.content.insertBefore(this.backup1, dialog2.buttons[0].parentNode);
                dialog2.buttons.addArray(this.backup2);
              }
              this.classList.toggle("glow");
              game.uncheck();
              game.check();
            });
            control.backup1 = ui.create.div(".buttons");
            control.backup2 = ui.create.buttons(["shen_caocao", "shen_simayi", "shen_guanyu", "shen_zhugeliang", "shen_zhaoyun", "shen_zhouyu", "shen_lvmeng", "shen_lvbu", "shen_liubei", "shen_luxun", "shen_ganning", "ol_zhangliao", "shen_zhenji", "shen_caopi", "key_kagari", "key_shiki", "db_key_hina", "shen_sunquan", "junk_zhangjiao"], "character", control.backup1);
            return control;
          }
        },
        init() {
          var _a, _b;
          game.addGlobalSkill("boss_shenwuzaishi");
          game.addGlobalSkill("TheDayIBecomeAGod");
          game.addGlobalSkill("thedayibecomeagod");
          var list = ["lebu", "bingliang"];
          (_b = (_a = lib).startEquipMap) != null ? _b : _a.startEquipMap = /* @__PURE__ */ new Map();
          const defaultMap = [
            ["\u5173\u7FBD", { replace: "qinglong", card: ["guilongzhanyuedao", "spade", 5] }],
            ["\u8BF8\u845B\u4EAE", { replace: "bagua", card: ["qimenbagua", "spade", 2] }],
            ["\u5468\u745C", { replace: "zhuque", card: ["chiyanzhenhunqin", "diamond", 1] }],
            ["\u66F9\u64CD", { replace: "jueying", card: ["juechenjinge", "spade", 5] }],
            ["\u8D75\u4E91", { replace: "qinggang", card: ["chixueqingfeng", "spade", 6] }],
            ["\u5415\u5E03", { replace: "fangtian", card: ["xiuluolianyuji", "diamond", 12] }],
            ["\u53F8\u9A6C\u61FF", { card: ["xuwangzhimian", "diamond", 4] }],
            ["\u5218\u5907", { replace: "fangtian", card: ["longfenghemingjian", "spade", 2] }],
            ["\u5415\u8499", { card: ["guofengyupao", "diamond", 3] }],
            ["\u9646\u900A", { card: ["qicaishenlu", "diamond", 3] }],
            ["\u7518\u5B81", { replace: "qilin", card: ["jinwuluorigong", "heart", 5] }],
            ["\u5F20\u8FBD", { replace: "guanshi", card: ["xingtianpojunfu", "diamond", 5] }],
            ["\u7504\u59EC", { card: ["lingsheji", "club", 12] }],
            ["\u66F9\u4E15", { card: ["shanrangzhaoshu", "spade", 13] }],
            ["\u5B59\u6743", { card: ["changandajian_equip4", "heart", 10] }],
            ["\u5F20\u89D2", { card: ["boss_sanshou", "diamond", 12] }],
            ["\u91CE\u7530", { replace: "guanshi", card: ["xingtianpojunfu", "diamond", 5] }],
            ["\u5CA9\u6CFD\u96C5\u7F8E", { replace: "qilin", card: ["jinwuluorigong", "heart", 5] }],
            ["\u7BDD", { card: ["goujiangdesidai", "heart", 1] }],
            ["\uFA19\u5C71\u8BC6", { card: ["niaobaidaowenha", "diamond", 13] }],
            ["\u4F50\u85E4\u96CF", { card: ["shenzhixiunvfu", "spade", 13] }]
          ];
          for (const [name, info] of defaultMap) {
            lib.startEquipMap.set(name, info);
          }
          for (const current of game.players) {
            const name = get.characterSurname(current.name1).map((names) => names.join("")).join("-");
            if (lib.startEquipMap.has(name)) {
              const info = lib.startEquipMap.get(name);
              if (info.replace) {
                list.add(info.replace);
              }
              if (info.card) {
                current.equip(game.createCard2(...info.card));
                lib.inpile.add(info.card[0]);
              }
            }
          }
          lib.inpile.remove("wuzhong");
          lib.inpile.remove("jiedao");
          lib.inpile.add("sadouchengbing");
          lib.inpile.add("yihuajiemu");
          lib.inpile.add("gubuzifeng");
          for (var i = 0; i < ui.cardPile.childElementCount; i++) {
            var node = ui.cardPile.childNodes[i];
            if (node.name == "wuzhong") {
              node.init([node.suit, node.number, "sadouchengbing"]);
            } else if (node.name == "jiedao") {
              node.init([node.suit, node.number, "yihuajiemu"]);
            } else if (list.includes(node.name)) {
              lib.inpile.remove(node.name);
              node.remove();
            }
          }
          var cards2 = [game.createCard2("gubuzifeng", "club", 5), game.createCard2("gubuzifeng", "diamond", 7)];
          while (cards2.length > 0) {
            ui.cardPile.insertBefore(cards2.shift(), ui.cardPile.childNodes[get.rand(0, ui.cardPile.childElementCount - 1)]);
          }
          lib.inpile.sort(lib.sort.card);
        }
      },
      boss_chiyanshilian: {
        chongzheng: 0,
        loopType: 2,
        checkResult(player2) {
          if (player2 == game.boss && game.boss.name != "boss_yandi") {
            return false;
          }
        },
        init() {
          _status.additionalReward = function() {
            return 500;
          };
          lib.inpile.remove("shandian");
          lib.inpile.remove("huoshan");
          lib.inpile.remove("hongshui");
          lib.inpile.remove("fulei");
          lib.inpile.add("honghuangzhili");
          lib.inpile.sort(lib.sort.card);
          for (var i = 0; i < ui.cardPile.childElementCount; i++) {
            var node = ui.cardPile.childNodes[i];
            if (node.name == "shandian") {
              node.classList.remove("fullskin");
              node.classList.remove("thunder");
              node.init([node.suit, node.number, "honghuangzhili"]);
            } else if (["huoshan", "hongshui", "fulei"].includes(node.name)) {
              node.remove();
            }
          }
        }
      },
      boss_qingmushilian: {
        chongzheng: 0,
        loopType: 2,
        checkResult(player2) {
          if (player2 == game.boss && game.boss.name != "boss_taihao") {
            return false;
          }
        },
        init() {
          lib.boss.boss_chiyanshilian.init();
        }
      },
      boss_baimangshilian: {
        chongzheng: 0,
        loopType: 2,
        checkResult(player2) {
          if (player2 == game.boss && game.boss.name != "boss_shaohao") {
            return false;
          }
        },
        init() {
          lib.boss.boss_chiyanshilian.init();
        }
      },
      boss_xuanlinshilian: {
        chongzheng: 0,
        loopType: 2,
        checkResult(player2) {
          if (player2 == game.boss && game.boss.name != "boss_zhuanxu") {
            return false;
          }
        },
        init() {
          lib.boss.boss_chiyanshilian.init();
        }
      },
      boss_zhuoguiquxie: {
        chongzheng: 0,
        checkResult(player2) {
          if (player2 == game.boss && game.boss.name != "boss_yecha" && game.boss.name != "boss_luocha") {
            return false;
          }
        },
        init() {
          _status.additionalReward = function() {
            return 500;
          };
        }
      },
      boss_qinguangwang: {
        chongzheng: 0,
        checkResult(player2) {
          if (player2 == game.boss && (!_status.shidianyanluo_level || _status.shidianyanluo_level < 3)) {
            return false;
          }
        },
        init() {
          _status.shidianyanluo_level = 0;
          lib.inpile.remove("muniu");
          for (var i = 0; i < ui.cardPile.childElementCount; i++) {
            if (ui.cardPile.childNodes[i].name == "muniu") {
              ui.cardPile.childNodes[i].remove();
              break;
            }
          }
          _status.additionalReward = function() {
            return 500;
          };
        }
      },
      boss_nianshou: {
        chongzheng: 0,
        init() {
          game.boss.node.action.classList.add("freecolor");
          game.boss.node.action.style.opacity = 1;
          game.boss.node.action.style.letterSpacing = "4px";
          game.boss.node.action.style.marginRight = 0;
          game.boss.node.action.style.fontFamily = "huangcao";
          game.boss.node.action.innerHTML = "";
          _status.additionalReward = function() {
            return Math.round(Math.pow(_status.damageCount, 2.4)) * 2;
          };
          var time = 360;
          var interval = setInterval(function() {
            if (_status.over) {
              clearInterval(interval);
              return;
            }
            var sec = time % 60;
            if (sec < 10) {
              sec = "0" + sec;
            }
            game.boss.node.action.innerHTML = Math.floor(time / 60) + ":" + sec;
            if (time <= 0) {
              delete _status.additionalReward;
              if (typeof _status.coin == "number") {
                if (game.me == game.boss) {
                  _status.coin += Math.round(Math.pow(_status.damageCount, 2.4));
                } else {
                  _status.coin += Math.round(Math.pow(_status.damageCount, 1.8));
                }
              }
              game.forceOver(true);
              clearInterval(interval);
            }
            time--;
          }, 1e3);
          _status.damageCount = 0;
          ui.damageCount = ui.create.system("\u4F24\u5BB3: 0", null, true);
        }
      },
      boss_nianshou_heti: {
        chongzheng: 0
      },
      boss_zhangjiao: {
        // loopType:2,
      },
      boss_caiwenji: {
        loopType: 2
      },
      boss_pangtong: {
        loopType: 2,
        chongzheng: 12
      },
      boss_zhenji: {
        chongzheng: 4
      },
      boss_lvbu1: {
        loopType: 2,
        gameDraw(player2) {
          if (player2 == game.boss) {
            return 8;
          }
          if (player2 == game.boss.previous) {
            return 5;
          }
          return 4;
        },
        loopFirst() {
          return game.boss.nextSeat;
        },
        init() {
          lib.inpile.remove("wugu");
          lib.inpile.remove("taoyuan");
          lib.inpile.remove("bagua");
          lib.inpile.remove("tengjia");
          lib.inpile.remove("fangtian");
          lib.inpile.remove("muniu");
          lib.inpile.addArray(["wushuangfangtianji", "shufazijinguan", "hongmianbaihuapao", "linglongshimandai", "lianjunshengyan"]);
          lib.inpile.sort(lib.sort.card);
          var equiplist = [];
          for (var i = 0; i < ui.cardPile.childElementCount; i++) {
            var node = ui.cardPile.childNodes[i];
            if (node.name == "bagua") {
              node.init([node.suit, node.number, "linglongshimandai"]);
              equiplist.push(node);
            } else if (node.name == "tengjia") {
              node.init([node.suit, node.number, "hongmianbaihuapao"]);
              equiplist.push(node);
            } else if (node.name == "fangtian") {
              node.init([node.suit, node.number, "wushuangfangtianji"]);
              equiplist.push(node);
            } else if (node.name == "muniu") {
              node.init([node.suit, node.number, "shufazijinguan"]);
              equiplist.push(node);
            } else if (node.name == "wugu" || node.name == "taoyuan") {
              node.init([node.suit, node.number, "lianjunshengyan"]);
            }
          }
          equiplist.randomSort();
          var next = game.createEvent("boss_jingjia");
          next.player = game.boss;
          next.cards = equiplist;
          next.setContent(function() {
            "step 0";
            if (!cards.length) {
              event.finish();
              return;
            }
            player.logSkill("boss_jingjia");
            event.num = 1.5;
            "step 1";
            var card = cards.shift();
            if (player.canEquip(card) && Math.random() < event.num) {
              player.equip(card);
              event.num = 0.5;
            }
            if (cards.length) {
              event.redo();
            }
          });
        }
      },
      boss_zuoci: {
        chongzheng: 4
      },
      boss_diaochan: {
        chongzheng: 4
      },
      boss_huangyueying: {
        chongzheng: 12
      },
      boss_sunce: {
        loopType: 2,
        loopFirst() {
          return game.boss.previousSeat;
        },
        gameDraw(player2) {
          return player2 == game.boss ? 8 : 4;
        },
        init() {
          _status.taoni_over = get.copy(game.over);
        }
      },
      global: {
        loopType: 1,
        chongzheng: 6
      }
    },
    characterIntro: {
      boss_chi: "\u5C71\u9B51\uFF0C\u4F20\u8BF4\u4E2D\u5C71\u6797\u91CC\u5BB3\u4EBA\u7684\u5996\u602A\u3002",
      boss_mo: "\u6728\u9B45\uFF0C\u4E00\u79CD\u8001\u6811\u5E7B\u5316\u6210\u7684\u5973\u5B50\uFF0C\u9760\u7740\u7F8E\u8272\u8BF1\u60D1\u7537\u6027\u5E76\u5403\u6389\u4ED6\u4EEC\u7684\u5973\u5996\u3002",
      boss_wang: "\u6C34\u9B4D\uFF0C\u4E00\u79CD\u8D64\u9ED1\u8272\u7684\u6C34\u602A\u3002",
      boss_liang: "\u77F3\u9B49\uFF0C\u4E00\u79CD\u5C71\u5DDD\u6728\u77F3\u4E4B\u602A\u3002",
      boss_niutou: "\u725B\u5934\u6765\u6E90\u4E8E\u4F5B\u5BB6\u3002\u725B\u5934\u53C8\u53EB\u963F\u508D\uFF0C\u5176\u5F62\u4E3A\u725B\u5934\u4EBA\u8EAB\uFF0C\u624B\u6301\u94A2\u53C9\uFF0C\u529B\u80FD\u6392\u5C71\u3002\u636E\u300A\u94C1\u57CE\u6CE5\u7281\u7ECF\u300B\u8BF4\uFF1A\u963F\u508D\u4E3A\u4EBA\u65F6\uFF0C\u56E0\u4E0D\u5B5D\u7236\u6BCD\uFF0C\u6B7B\u540E\u5728\u9634\u95F4\u4E3A\u725B\u5934\u4EBA\u8EAB\uFF0C\u62C5\u4EFB\u5DE1\u903B\u548C\u641C\u6355\u9003\u8DD1\u7F6A\u4EBA\u7684\u8859\u5F79\u3002",
      boss_mamian: "\u9A6C\u9762\u4E5F\u662F\u51A5\u5E9C\u8457\u540D\u7684\u52FE\u9B42\u4F7F\u8005\u3002\u9B3C\u57CE\u9146\u90FD\uFF0C\u53CA\u5404\u5730\u57CE\u968D\u5E99\u4E2D\uFF0C\u5747\u6709\u725B\u5934\u9A6C\u9762\u7684\u5F62\u8C61\u3002\u6709\u8D44\u6599\u8BF4\u4F5B\u6559\u6700\u521D\u53EA\u6709\u725B\u5934\uFF0C\u4F20\u5165\u4E2D\u56FD\u65F6\uFF0C\u7531\u4E8E\u6C11\u95F4\u6700\u8BB2\u5BF9\u79F0\u3001\u6210\u53CC\uFF0C\u624D\u53C8\u914D\u4E0A\u4E86\u9A6C\u9762\u3002\u4F46\u4E5F\u6709\u8D44\u6599\u8BF4\u9A6C\u9762\u4E5F\u79F0\u9A6C\u9762\u7F57\u5239\uFF0C\u540C\u6837\u6765\u81EA\u4F5B\u5BB6\u3002\u4F46\u672C\u4EBA\u5728\u67E5\u9605\u8D44\u6599\u4E2D\uFF0C\u5E76\u672A\u53D1\u73B0\u5370\u5EA6\u795E\u8BDD\u4E2D\u6709\u9A6C\u9762\u4F5C\u4E3A\u51A5\u5E9C\u5DEE\u5F79\u7684\u8BF4\u6CD5\u3002\u5BC6\u5B97\u4E2D\u5230\u662F\u6709\u201C\u9A6C\u9762\u660E\u738B\u201D\u7684\u5F62\u8C61\uFF0C\u4F46\u90A3\u662F\u5BC6\u5B97\u4F5B\u6559\u4E2D\u7684\u4E00\u4F4D\u5927\u795E\uFF0C\u76F8\u4F20\u662F\u89C2\u97F3\u83E9\u8428\u7684\u5316\u8EAB\uFF0C\u548C\u51A5\u5E9C\u5DEE\u5F79\u76F8\u8DDD\u751A\u8FDC\u3002",
      boss_baiwuchang: "\u9ED1\u767D\u65E0\u5E38\uFF0C\u4EA6\u79F0\u65E0\u5E38\u3002\u662F\u4E2D\u56FD\u4F20\u7EDF\u6587\u5316\u4E2D\u7684\u4E00\u5BF9\u795E\u7947\uFF0C\u4E5F\u662F\u6700\u6709\u540D\u7684\u9B3C\u5DEE\u3002\u6B64\u4E8C\u795E\u624B\u6267\u811A\u9563\u624B\u94D0\uFF0C\u4E13\u804C\u7F09\u62FF\u9B3C\u9B42\u3001\u534F\u52A9\u8D4F\u5584\u7F5A\u6076\uFF0C\u4E5F\u5E38\u4E3A\u960E\u7F57\u738B\u3001\u57CE\u968D\u3001\u4E1C\u5CB3\u5927\u5E1D\u7B49\u51A5\u754C\u795E\u660E\u7684\u90E8\u5C06\u3002 \u767D\u65E0\u5E38\u540D\u4E3A\u8C22\u5FC5\u5B89\uFF0C\u5C5E\u9633\u3002\u65F6\u5E38\u6EE1\u9762\u7B11\u5BB9\uFF0C\u8EAB\u6750\u9AD8\u7626\uFF0C\u9762\u8272\u60E8\u767D\uFF0C\u53E3\u5410\u957F\u820C\uFF0C\u5176\u5934\u4E0A\u5B98\u5E3D\u5199\u6709\u201C\u4E00\u89C1\u751F\u8D22\u201D\u56DB\u5B57\uFF0C\u4E88\u611F\u8C22\u5E76\u5BF9\u606D\u656C\u795E\u660E\u4E4B\u4EBA\u4EE5\u597D\u8FD0\uFF0C\u5C0A\u4E4B\u66F0\u201C\u6D3B\u65E0\u5E38\u201D\uFF0C\u201C\u767D\u7237\u201D\u7B49\u3002\u5BF9\u7537\u6027\u5438\u5176\u9634\u9B42\uFF0C\u5BF9\u5973\u6027\u6563\u5176\u9634\u9B44\u3002 ",
      boss_heiwuchang: "\u9ED1\u767D\u65E0\u5E38\uFF0C\u4EA6\u79F0\u65E0\u5E38\u3002\u662F\u4E2D\u56FD\u4F20\u7EDF\u6587\u5316\u4E2D\u7684\u4E00\u5BF9\u795E\u7947\uFF0C\u4E5F\u662F\u6700\u6709\u540D\u7684\u9B3C\u5DEE\u3002\u6B64\u4E8C\u795E\u624B\u6267\u811A\u9563\u624B\u94D0\uFF0C\u4E13\u804C\u7F09\u62FF\u9B3C\u9B42\u3001\u534F\u52A9\u8D4F\u5584\u7F5A\u6076\uFF0C\u4E5F\u5E38\u4E3A\u960E\u7F57\u738B\u3001\u57CE\u968D\u3001\u4E1C\u5CB3\u5927\u5E1D\u7B49\u51A5\u754C\u795E\u660E\u7684\u90E8\u5C06\u3002 \u9ED1\u65E0\u5E38\u540D\u4E3A\u8303\u65E0\u6551\uFF08\u6216\u79F0\u8303\u65E0\u8D66\u3001\u8303\u65E0\u548E\uFF09\uFF0C\u5C5E\u9634\u3002\u9762\u5BB9\u51F6\u608D\uFF0C\u8EAB\u5BBD\u4F53\u80D6\uFF0C\u4E2A\u5C0F\u9762\u9ED1\uFF0C\u5B98\u5E3D\u4E0A\u5199\u6709\u201C\u5929\u4E0B\u592A\u5E73\u201D\u56DB\u5B57\uFF0C\u610F\u4E3A\u5BF9\u8FDD\u6297\u6CD5\u4EE4\u8EAB\u8D1F\u7F6A\u8FC7\u8005\u4E00\u6982\u65E0\u8D66\uFF0C\u5C0A\u4E4B\u66F0\u201C\u77EE\u7237\u201D\u6216\u201C\u9ED1\u7237\u201D\u3002\u5BF9\u5973\u6027\u5438\u5176\u9633\u9B42\uFF0C\u5BF9\u7537\u6027\u6563\u5176\u9633\u9B44\u3002 \u56E0\u5176\u5728\u57CE\u968D\u9EBE\u4E0B\u5730\u4F4D\u4EC5\u6B21\u4E8E\u6587\u6B66\u5224\u5B98\uFF0C\u725B\u5934\u9A6C\u9762\uFF0C\u67B7\u7237\uFF0C\u9501\u7237\uFF0C\u6545\u53C8\u5F97\u540D\u201C\u4E03\u7237\u201D\uFF0C\u201C\u516B\u7237\u201D\u3002",
      boss_luocha: "\u7F57\u5239\u662F\u76F8\u4F20\u539F\u4E3A\u5357\u4E9A\u6B21\u5927\u9646\u571F\u8457\u540D\u79F0\u3002\u81EA\u96C5\u5229\u5B89\u4EBA\u5F81\u670D\u5370\u5EA6\u540E\uFE50\u51E1\u9047\u6076\u4EBA\u6076\u4E8B\uFE50\u7686\u79F0\u7F57\u5239\uFE50\u9042\u6210\u6076\u9B3C\u540D\u3002",
      boss_yecha: "\u591C\u53C9\u662F\u4F5B\u7ECF\u4E2D\u4E00\u79CD\u5F62\u8C61\u4E11\u6076\u7684\u9B3C\uFF0C\u52C7\u5065\u66B4\u6076\uFF0C\u80FD\u98DF\u4EBA\uFF0C\u6709\u7684\u540E\u53D7\u4F1F\u5927\u7684\u4F5B\u9640\u4E4B\u6559\u5316\u800C\u6210\u4E3A\u62A4\u6CD5\u4E4B\u795E\uFF0C\u5217\u4E3A\u5929\u9F99\u516B\u90E8\u4F17\u4E4B\u4E00\u3002",
      boss_qinguangwang: "\u7B2C\u4E00\u6BBF\u79E6\u5E7F\u738B\u848B\u6B46\uFF0C\u4E1C\u65B9\u7389\u5B9D\u7687\u4E0A\u5929\u5C0A\u5316\u51A5\u5E9C\u4E00\u6BBF\u6CF0\u7D20\u5999\u5E7F\u771F\u541B\u79E6\u5E7F\u5927\u738B\uFF0C\u795E\u5C45\u7384\u51A5\u5BAB\uFF0C\u4E8C\u6708\u521D\u4E00\u65E5\u8BDE\u8FB0\uFF0C\u4F4D\u5217\u9707\u5BAB\uFF0C\u5C0A\u5C45\u536F\u4F4D\uFF0C\u6267\u638C\u98CE\u96F7\u5730\u72F1\uFF0C\u6743\u8861\u9739\u96F3\u795E\u5A01\uFF0C\u4E13\u53F8\u4EBA\u95F4\u751F\u6B7B\uFF0C\u7EDF\u7BA1\u5409\u51F6\u3002\u884C\u5584\u8005\u4F5C\u4E8E\u9752\u7BC7\uFF0C\u4F5C\u6076\u8005\u6807\u4E8E\u9ED1\u7C3F\uFF0C\u8003\u5BDF\u65E0\u79C1\u3002\u4E13\u53F8\u5927\u6D77\u4E4B\u5E95\uFF0C\u6C83\u71CB\u77F3\u5916\u6B63\u9EC4\u6CC9\u9ED1\u8DEF\uFF0C\u7EDF\u7BA1\u5E7D\u51A5\u5409\u51F6\u3001\u5584\u4EBA\u5BFF\u7EC8\uFF0C\u63A5\u5F15\u8D85\u5347\uFF1B\u529F\u8FC7\u4E24\u534A\u8005\uFF0C\u9001\u4EA4\u7B2C\u5341\u6BBF\u53D1\u653E\uFF0C\u4ECD\u6295\u5165\u4E16\u95F4\uFF0C\u7537\u8F6C\u4E3A\u5973\uFF0C\u5973\u8F6C\u4E3A\u7537\u3002\u6076\u591A\u5584\u5C11\u8005\uFF0C\u62BC\u8D74\u6BBF\u53F3\u9AD8\u53F0\uFF0C\u540D\u66F0\u5B7D\u955C\u53F0\uFF0C\u4EE4\u4E4B\u4E00\u671B\uFF0C\u7167\u89C1\u5728\u4E16\u4E4B\u5FC3\u597D\u574F\uFF0C\u968F\u5373\u6279\u89E3\u7B2C\u4E8C\u6BBF\uFF0C\u53D1\u72F1\u53D7\u82E6\u3002",
      boss_chujiangwang: "\u7B2C\u4E8C\u6BBF\u695A\u6C5F\u738B\u5386\u6E29\uFF0C\u5357\u65B9\u7384\u771F\u4E07\u798F\u5929\u5C0A\u5316\u51A5\u5E9C\u4E8C\u6BBF\u9634\u5FB7\u5B9A\u4F11\u771F\u541B\u695A\u6C5F\u5927\u738B\uFF0C\u795E\u5C45\u666E\u660E\u5BAB\uFF0C\u4E09\u6708\u521D\u4E00\u65E5\u8BDE\u8FB0\uFF0C\u4F4D\u5217\u79BB\u5BAB\uFF0C\u5C0A\u5C45\u5348\u4F4D\uFF0C\u6267\u638C\u706B\u533B\u5730\u72F1\uFF0C\u5A01\u4E13\u70C8\u7130\u4E4B\u6743\uFF0C\u4E13\u53F8\u5927\u6D77\u4E4B\u5E95\uFF0C\u6B63\u5357\u6C83\u71CB\u77F3\u4E0B\u6D3B\u5927\u5730\u72F1\uFF0C\u53C8\u540D\u5265\u8863\u4EAD\u5BD2\u51B0\u5730\u72F1\uFF0C\u53E6\u8BBE\u5341\u516D\u5C0F\u5730\u72F1\uFF0C\u51E1\u5728\u9633\u95F4\u4F24\u4EBA\u80A2\u4F53\u3001\u5978\u76D7\u6740\u751F\u8005\uFF0C\u63A8\u5165\u6B64\u72F1\uFF0C\u53E6\u53D1\u5165\u5230\u5341\u516D\u5C0F\u72F1\u53D7\u82E6\uFF0C\u6EE1\u671F\u8F6C\u89E3\u7B2C\u4E09\u6BBF\uFF0C\u52A0\u5211\u53D1\u72F1\u3002",
      boss_songdiwang: "\u7B2C\u4E09\u6BBF\u5B8B\u5E1D\u738B\u4F59\u61C3\uFF0C\u897F\u65B9\u592A\u5999\u81F3\u6781\u5929\u5C0A\u5316\u51A5\u5E9C\u4E09\u6BBF\u6D1E\u660E\u6614\u9759\u771F\u541B\u5B8B\u5E1D\u5927\u738B\uFF0C\u795E\u5C45\u7EA3\u7EDD\u5BAB\uFF0C\u4E8C\u6708\u521D\u516B\u8BDE\u8FB0\uFF0C\u4F4D\u5217\u5151\u5BAB\uFF0C\u5C0A\u5C45\u9149\u4F4D\uFF0C\u6267\u638C\u91D1\u521A\u5730\u72F1\uFF0C\u5A01\u53F8\u8003\u63A0\u4E4B\u6743\uFF0C\u4E13\u53F8\u5927\u6D77\u4E4B\u5E95\uFF0C\u4E1C\u5357\u6C83\u71CB\u77F3\u4E0B\u9ED1\u7EF3\u5927\u5730\u72F1\uFF0C\u53E6\u8BBE\u5341\u516D\u5C0F\u72F1\uFF0C\u51E1\u9633\u4E16\u5FE4\u9006\u5C0A\u957F\uFF0C\u6559\u5506\u5174\u8BBC\u8005\uFF0C\u63A8\u5165\u6B64\u72F1\uFF0C\u53D7\u5012\u540A\u3001\u6316\u773C\u3001\u522E\u9AA8\u4E4B\u5211\uFF0C\u5211\u6EE1\u8F6C\u89E3\u7B2C\u56DB\u6BBF\u3002",
      boss_wuguanwang: "\u7B2C\u56DB\u6BBF\u4E94\u5B98\u738B\u5415\u5CB1\uFF0C\u5317\u65B9\u7384\u4E0A\u7389\u5BB8\u5929\u5C0A\u5316\u51A5\u5E9C\u56DB\u6BBF\u7384\u5FB7\u4E94\u7075\u771F\u541B\u4E94\u5B98\u5927\u738B\uFF0C\u795E\u5C45\u592A\u548C\u5BAB\uFF0C\u4E8C\u6708\u5341\u516B\u65E5\u8BDE\u8FB0\uFF0C\u4F4D\u5C45\u574E\u5BAB\uFF0C\u5C0A\u5C45\u5B50\u4F4D\uFF0C\u6267\u638C\u6EE8\u51B7\u5730\u72F1\uFF0C\u6743\u8861\u51B0\u96EA\u4E4B\u5A01\uFF0C\u4E13\u53F8\u5927\u6D77\u4E4B\u5E95\uFF0C\u6B63\u4E1C\u6C83\u71CB\u77F3\u4E0B\u5408\u5927\u5730\u72F1\uFF0C\u53C8\u540D\u5265\u5279\u8840\u6C60\u5730\u72F1\uFF0C\u53E6\u8BBE\u5341\u516D\u5C0F\u5730\u72F1\uFF0C\u51E1\u4E16\u4EBA\u6297\u7CAE\u8D56\u79DF\uFF0C\u4EA4\u6613\u6B3A\u8BC8\u8005\uFF0C\u63A8\u5165\u6B64\u72F1\uFF0C\u53E6\u518D\u5224\u4EE5\u5C0F\u72F1\u53D7\u82E6\uFF0C\u6EE1\u65E5\u9001\u89E3\u7B2C\u4E94\u6BBF\u5BDF\u6838\u3002",
      boss_yanluowang: "\u7B2C\u4E94\u6BBF\u960E\u7F57\u738B\u5305\u62EF\uFF0C\u4E1C\u5317\u65B9\u5EA6\u4ED9\u4E0A\u5723\u5929\u5C0A\u5316\u51A5\u5E9C\u4E94\u6BBF\u6700\u80DC\u8000\u7075\u771F\u541B\u960E\u7F57\u5929\u5B50\uFF0C\u795E\u5C45\u7EA0\u7EB6\u5BAB\uFF0C\u6B63\u6708\u521D\u516B\u65E5\u8BDE\u8FB0\uFF0C\u4F4D\u5217\u57A6\u5BAB\uFF0C\u5C0A\u5C45\u4E11\u4F4D\uFF0C\u6267\u638C\u956C\u6C64\u5730\u72F1\uFF0C\u5A01\u5F20\u716E\u6E83\u4E4B\u6743\uFF0C\u4E13\u53F8\u5927\u6D77\u4E4B\u5E95\uFF0C\u4E1C\u5317\u6C83\u7126\u77F3\u4E0B\u53EB\u5524\u5927\u5730\u72F1\uFF0C\u5E76\u5341\u516D\u8BDB\u5FC3\u5C0F\u72F1\u3002\u524D\u672C\u5C45\u7B2C\u4E00\u6BBF\uFF0C\u56E0\u601C\u5C48\u6B7B\uFF0C\u5C61\u653E\u8FD8\u9633\u4F38\u96EA\uFF0C\u964D\u8C03\u6B64\u6BBF\u3002\u51E1\u89E3\u5230\u6B64\u6BBF\u8005\uFF0C\u62BC\u8D74\u671B\u4E61\u53F0\uFF0C\u4EE4\u4E4B\u95FB\u89C1\u4E16\u4E0A\u672C\u5BB6\uFF0C\u56E0\u7F6A\u906D\u6B83\u5404\u4E8B\uFF0C\u968F\u5373\u63A8\u5165\u6B64\u72F1\uFF0C\u7EC6\u67E5\u66FE\u72AF\u4F55\u6076\uFF0C\u518D\u53D1\u5165\u8BDB\u5FC3\u5341\u516D\u5C0F\u72F1\uFF0C\u94A9\u51FA\u5176\u5FC3\uFF0C\u63B7\u4E0E\u86C7\u98DF\uFF0C\u94E1\u5176\u8EAB\u9996\uFF08\u5305\u516C\u5373\u5584\u4E8E\u7528\u94E1\u5200\uFF09\uFF0C\u53D7\u82E6\u6EE1\u65E5\uFF0C\u53E6\u53D1\u522B\u6BBF\u3002",
      boss_bianchengwang: "\u7B2C\u516D\u6BBF\u535E\u57CE\u738B\u6BD5\u5143\u5BBE\uFF0C\u4E1C\u5357\u65B9\u597D\u751F\u5EA6\u547D\u5929\u5C0A\u5316\u51A5\u5E9C\u516D\u6BBF\u5B9D\u8083\u662D\u6210\u771F\u541B\u535E\u57CE\u5927\u738B\uFF0C\u795E\u5C45\u660E\u6668\u5BAB\uFF0C\u4E09\u6708\u521D\u516B\u65E5\u8BDE\u8FB0\uFF0C\u4F4D\u5217\u5DFD\u5B98\uFF0C\u5C0A\u5C45\u5E7D\u5E9C\uFF0C\u6267\u638C\u94DC\u67F1\u5730\u72F1\uFF0C\u5A01\u4E13\u8DB3\u5C65\u4E4B\u5211\uFF0C\u4E13\u53F8\u5927\u6D77\u4E4B\u5E95\uFF0C\u6B63\u5317\u6C83\u71CB\u77F3\u4E0B\u5927\u53EB\u5524\u5927\u5730\u72F1\uFF0C\u53CA\u6789\u6B7B\u57CE\uFF0C\u53E6\u8BBE\u5341\u516D\u5C0F\u5730\u72F1\u3002\u5FE4\u9006\u4E0D\u5B5D\u8005\uFF0C\u88AB\u4E24\u5C0F\u9B3C\u7528\u952F\u5206\u5C38\u3002\u51E1\u4E16\u4EBA\u6028\u5929\u5C24\u5730\uFF0C\u5BF9\u5317\u6EBA\u4FBF\u6D95\u6CE3\u8005\uFF0C\u53D1\u5165\u6B64\u72F1\u3002\u67E5\u6240\u72AF\u4E8B\u4EF6\uFF0C\u4EA6\u8981\u53D7\u5230\u94C1\u9525\u6253\u3001\u706B\u70E7\u820C\u4E4B\u5211\u7F5A\u3002\u518D\u53D1\u5C0F\u72F1\u53D7\u82E6\uFF0C\u6EE1\u65E5\u8F6C\u89E3\u7B2C\u4E03\u6BBF\uFF0C\u518D\u67E5\u6709\u65E0\u522B\u6076\u3002",
      boss_taishanwang: "\u7B2C\u4E03\u6BBF\u6CF0\u5C71\u738B\u8463\u548C\uFF0C\u897F\u5357\u65B9\u592A\u7075\u865A\u7687\u5929\u5C0A\u5316\u51A5\u5E9C\u4E03\u6BBF\u7B49\u89C2\u660E\u7406\u771F\u541B\u6CF0\u5C71\u5927\u738B\uFF0C\u795E\u5C45\u795E\u534E\u5BAB\uFF0C\u4E09\u6708\u4E8C\u5341\u4E03\u65E5\u8BDE\u8FB0\uFF0C\u4F4D\u5217\u5764\u5BAB\uFF0C\u5C0A\u5C45\u6CC9\u66F2\uFF0C\u6267\u638C\u5C60\u5272\u5730\u72F1\uFF0C\u5A01\u6743\u5200\u5272\u4E4B\u5211\uFF0C\u4E13\u53F8\u5927\u6D77\u4E4B\u5E95\uFF0C\u897F\u5317\u6C83\u71CB\u77F3\u4E0B\u70ED\u607C\u5927\u5730\u72F1\uFF0C\u53C8\u540D\u7893\u78E8\u8089\u9171\u5730\u72F1\uFF0C\u53E6\u8BBE\u5341\u516D\u5C0F\u5730\u72F1\u3002\u51E1\u9633\u4E16\u53D6\u9AB8\u5408\u836F\u3001\u79BB\u4EBA\u81F3\u621A\u8005\uFF0C\u53D1\u5165\u6B64\u72F1\u3002\u518D\u53D1\u5C0F\u72F1\u3002\u53D7\u82E6\u6EE1\u65E5\uFF0C\u8F6C\u89E3\u7B2C\u516B\u6BBF\uFF0C\u6536\u72F1\u67E5\u6CBB\u3002\u51E1\u76D7\u7A83\u3001\u8BEC\u544A\u3001\u6572\u8BC8\u3001\u8C0B\u8D22\u5BB3\u547D\u8005\uFF0C\u5747\u5C06\u906D\u53D7\u4E0B\u6CB9\u9505\u4E4B\u5211\u7F5A\u3002",
      boss_dushiwang: "\u7B2C\u516B\u6BBF\u90FD\u5E02\u738B\u9EC4\u4E2D\u5EB8\uFF0C\u897F\u5317\u65B9\u65E0\u91CF\u592A\u534E\u5929\u5C0A\u5316\u51A5\u5E9C\u516B\u6BBF\u98DE\u9B54\u884D\u5E86\u771F\u541B\u90FD\u5E02\u5927\u738B\uFF0C\u795E\u5C45\u78A7\u771F\u5BAB\uFF0C\u56DB\u6708\u521D\u4E00\u65E5\u8BDE\u8FB0\uFF0C\u4F4D\u5217\u4E7E\u5BAB\uFF0C\u5C0A\u5C45\u9634\u5E9C\uFF0C\u6267\u638C\u706B\u8F66\u5730\u72F1\uFF0C\u5A01\u53F8\u8FD0\u8F6C\u4E4B\u6743\uFF0C\u4E13\u53F8\u5927\u6D77\u4E4B\u5E95\uFF0C\u6B63\u897F\u6C83\u7126\u77F3\u4E0B\u5927\u70ED\u5927\u607C\u5927\u5730\u72F1\uFF0C\u53C8\u540D\u607C\u95F7\u9505\u5730\u72F1\uFF0C\u53E6\u8BBE\u5341\u516D\u5C0F\u5730\u72F1\u3002\u51E1\u5728\u4E16\u4E0D\u5B5D\uFF0C\u4F7F\u7236\u6BCD\u7FC1\u59D1\u6101\u95F7\u70E6\u607C\u8005\uFF0C\u63B7\u5165\u6B64\u72F1\u3002\u518D\u4EA4\u5404\u5C0F\u72F1\u52A0\u5211\uFF0C\u53D7\u5C3D\u75DB\u82E6\uFF0C\u89E3\u4EA4\u7B2C\u5341\u6BBF\uFF0C\u6539\u5934\u6362\u9762\uFF0C\u6C38\u4E3A\u755C\u7C7B\u3002",
      boss_pingdengwang: "\u7B2C\u4E5D\u6BBF\u5E73\u7B49\u738B\u9646\u6E38\uFF0C\u4E0A\u65B9\u7389\u865A\u660E\u7687\u5929\u5C0A\u5316\u51A5\u5E9C\u4E5D\u6BBF\u65E0\u4E0A\u6B63\u5EA6\u771F\u541B\u5E73\u7B49\u5927\u738B\uFF0C\u795E\u5C45\u4E03\u975E\u5BAB\uFF0C\u56DB\u6708\u521D\u516B\u65E5\u8BDE\u8FB0\uFF0C\u6555\u5408\u4E7E\u5143\uFF0C\u5FB7\u9686\u5764\u57DF\uFF0C\u6267\u638C\u666E\u63A0\u5730\u72F1\uFF0C\u5A01\u8F6C\u70BD\u76DB\u4E4B\u6743\uFF0C\u4E13\u53F8\u5927\u6D77\u4E4B\u5E95\uFF0C\u897F\u5357\u6C83\u7126\u77F3\u4E0B\u9146\u90FD\u57CE\u94C1\u7F51\u963F\u9F3B\u5927\u5730\u72F1\uFF0C\u53E6\u8BBE\u5341\u516D\u5C0F\u72F1\u3002\u51E1\u9633\u4E16\u6740\u4EBA\u653E\u706B\u3001\u65A9\u7EDE\u6B63\u6CD5\u8005\uFF0C\u89E3\u5230\u672C\u6BBF\uFF0C\u7528\u7A7A\u5FC3\u94DC\u6869\uFF0C\u94FE\u5176\u624B\u8DB3\u76F8\u62B1\uFF0C\u717D\u706B\u711A\u70E7\uFF0C\u70EB\u70EC\u5FC3\u809D\uFF0C\u968F\u53D1\u963F\u9F3B\u5730\u72F1\u53D7\u5211\u3002\u76F4\u5230\u88AB\u5BB3\u8005\u4E2A\u4E2A\u6295\u751F\uFF0C\u65B9\u51C6\u63D0\u51FA\uFF0C\u89E3\u4EA4\u7B2C\u5341\u6BBF\u53D1\u751F\u516D\u9053\uFF08\u5929\u9053\u3001\u4FEE\u7F57\u9053\u3001\u4EBA\u95F4\u9053\u3001\u755C\u751F\u9053\u3001\u997F\u9B3C\u9053\u3001\u5730\u72F1\u9053\uFF09\u3002",
      boss_zhuanlunwang: "\u7B2C\u5341\u6BBF\u8F6C\u8F6E\u738B\u859B\u793C\uFF0C\u4E0B\u65B9\u771F\u7687\u6D1E\u795E\u5929\u5C0A\u5316\u51A5\u5E9C\u5341\u6BBF\u4E94\u534E\u5A01\u7075\u771F\u541B\u8F6E\u8F6C\u5927\u738B\uFF0C\u795E\u5C45\u8083\u82F1\u5BAB\uFF0C\u56DB\u6708\u5341\u4E03\u65E5\u8BDE\u8FB0\uFF0C\u4F4D\u5C0A\u5E7D\u90FD\uFF0C\u540D\u5C0A\u5341\u5E1D\uFF0C\u6267\u638C\u7F57\u9146\u4E4B\u5E9C\uFF0C\u4E13\u53F8\u5927\u6D77\u4E4B\u5E95\uFF0C\u6C83\u71CB\u77F3\u5916\u6B63\u4E1C\u76F4\u5BF9\u4E16\u754C\u4E94\u6D4A\uFF0C\u53F8\u638C\u5404\u6BBF\u89E3\u5230\u9B3C\u9B42\uFF0C\u5206\u522B\u5584\u6076\uFF0C\u6838\u5B9A\u7B49\u7EA7\uFF0C\u53D1\u56DB\u5927\u90E8\u6D32\u6295\u751F\u3002\u7537\u5973\u5BFF\u592D\uFF0C\u5BCC\u8D35\u8D2B\u8D31\uFF0C\u9010\u540D\u8BE6\u7EC6\u5F00\u8F7D\uFF0C\u6BCF\u6708\u6C47\u77E5\u7B2C\u4E00\u6BBF\u6CE8\u518C\u3002\u51E1\u6709\u4F5C\u5B7D\u6781\u6076\u4E4B\u9B3C\uFF0C\u7740\u4EE4\u66F4\u53D8\u5375\u80CE\u6E7F\u5316\uFF0C\u671D\u751F\u66AE\u6B7B\uFF0C\u7F6A\u6EE1\u4E4B\u540E\uFF0C\u518D\u590D\u4EBA\u751F\uFF0C\u6295\u80CE\u86EE\u5937\u4E4B\u5730\u3002\u51E1\u53D1\u5F80\u6295\u751F\u8005\uFF0C\u5148\u4EE4\u62BC\u4EA4\u5B5F\u5A46\u795E\uFF0C\u91A7\u5FD8\u53F0\u4E0B\uFF0C\u704C\u996E\u8FF7\u6C64\uFF0C\u4F7F\u5FD8\u524D\u751F\u4E4B\u4E8B\u3002",
      boss_dizangwang: "\u5730\u85CF\u738B\u83E9\u8428\u91D1\u4E54\u89C9\uFF0C\u5730\u85CF\u83E9\u8428\u68B5\u540D\u4E5E\u53C9\u5E95\u9E50\u6C99\u3002\u636E\u300A\u5730\u85CF\u5341\u8F6E\u7ECF\u300B\u8BB2\uFF0C\u7531\u4E8E\u6B64\u83E9\u8428\u201C\u5B89\u5FCD\u4E0D\u52A8\u5982\u5927\u5730\uFF0C\u9759\u8651\u6DF1\u5BC6\u5982\u79D8\u85CF\u201D\uFF0C\u6240\u4EE5\u79F0\u4E3A\u5730\u85CF\u738B\u3002\u4F5B\u7ECF\u4E2D\u79F0\u5730\u85CF\u83E9\u8428\u53D7\u91CA\u8FE6\u725F\u5C3C\u4F5B\u5631\u5490\uFF0C\u5728\u91CA\u8FE6\u65E2\u706D\u3001\u5F25\u52D2\u672A\u751F\u4E4B\u524D\uFF0C\u81EA\u8A93\u5FC5\u5C3D\u5EA6\u516D\u9053\u4F17\u751F\uFF0C\u62EF\u6551\u8BF8\u82E6\uFF0C\u59CB\u613F\u6210\u4F5B\u3002\u7531\u4E8E\u4F5B\u5178\u8BB0\u8F7D\uFF0C\u5730\u85CF\u83E9\u8428\u5728\u8FC7\u53BB\u4E16\u4E2D\uFF0C\u66FE\u7ECF\u51E0\u5EA6\u6551\u51FA\u81EA\u5DF1\u5728\u5730\u72F1\u53D7\u82E6\u7684\u6BCD\u4EB2\uFF0C\u5E76\u5728\u4E45\u8FDC\u52AB\u4EE5\u6765\u5C31\u4E0D\u65AD\u53D1\u613F\u8981\u6551\u5EA6\u4E00\u5207\u7F6A\u82E6\u4F17\u751F\u5C24\u5176\u662F\u5730\u72F1\u4F17\u751F\uFF0C\u6240\u4EE5\u8FD9\u4F4D\u83E9\u8428\u88AB\u8BA4\u4E3A\u5177\u201C\u5927\u5B5D\u201D\u548C\u201C\u5927\u613F\u201D\u7684\u5FB7\u4E1A\uFF0C\u4E5F\u56E0\u6B64\u88AB\u666E\u904D\u5C0A\u79F0\u4E3A\u201C\u5927\u613F\u5730\u85CF\u738B\u83E9\u8428\u201D\u3002\u53E6\u5916\uFF0C\u636E\u300A\u5730\u85CF\u672C\u613F\u7ECF\u300B\u5377\u4E0A\u6240\u8F7D\uFF0C\u5730\u85CF\u83E9\u8428\u7684\u672C\u7F18\u6709\u56DB\uFE30\u4E8E\u8FC7\u53BB\u4E45\u8FDC\u52AB\u524D\u4E3A\u5927\u957F\u8005\u4E4B\u5B50\u3002\u56E0\u89C1\u5E08\u5B50\u594B\u8FC5\u5177\u8DB3\u4E07\u884C\u5982\u6765\u4E4B\u76F8\u597D\u5E84\u4E25\uFF0C\u4E43\u53D1\u613F\u5728\u5C3D\u672A\u6765\u9645\u4E0D\u53EF\u8BA1\u52AB\uFF0C\u5EA6\u8131\u516D\u9053\u7F6A\u82E6\u4F17\u751F\uFF0C\u4EE5\u8BC1\u5F97\u6B64\u76F8\u3002\u4E8E\u8FC7\u53BB\u4E0D\u53EF\u601D\u8BAE\u963F\u50E7\u7947\u52AB\u4E3A\u4E00\u5A46\u7F57\u95E8\u5973\u3002\u56E0\u6B32\u6551\u4EA1\u6BCD\u8131\u79BB\u6076\u8DA3\uFF0C\u4E43\u8BBE\u4F9B\u4FEE\u798F\u3002\u5E76\u7ACB\u8A93\u5728\u5C3D\u672A\u6765\u52AB\uFF0C\u666E\u5EA6\u7F6A\u82E6\u4F17\u751F\u4E8E\u8FC7\u53BB\u4E45\u8FDC\u52AB\u65F6\u4E3A\u4E00\u56FD\u738B\u3002\u56E0\u89C1\u56FD\u5185\u4EBA\u6C11\u591A\u9020\u4F17\u6076\uFF0C\u4E43\u8A93\u613F\u6551\u5EA6\u4E00\u5207\u7F6A\u82E6\u4F17\u751F\u7686\u81F3\u83E9\u63D0\uFF0C\u81EA\u5DF1\u59CB\u6210\u4F5B\u3002\u4E8E\u8FC7\u53BB\u4E45\u8FDC\u52AB\u65F6\u4E3A\u4E00\u5973\u5B50\uFF0C\u540D\u5149\u76EE\u3002\u56E0\u6B32\u62EF\u6551\u5728\u5730\u72F1\u53D7\u82E6\u7684\u4EA1\u6BCD\uFF0C\u6545\u8A93\u613F\u6D4E\u5EA6\u4E00\u5207\u7F6A\u82E6\u4F17\u751F\u3002\u5F85\u5F7C\u7B49\u6210\u4F5B\u540E\uFF0C\u59CB\u6210\u6B63\u89C9\u3002",
      boss_mengpo: "\u5B5F\u5A46\u795E\u5B5F\u59DC\u5973\uFF0C\u5E38\u9A7B\u5728\u5FD8\u5DDD\u6CB3\u9EC4\u6CC9\u8DEF\u5948\u4F55\u6865\u65C1\u91A7\u5FD8\u53F0\uFF0C\u4E3A\u4E86\u80FD\u5FD8\u8BB0\u8FD9\u4E9B\u75DB\u82E6\u4E07\u5206\u7684\u8BB0\u5FC6\uFF0C\u71AC\u5236\u4E86\u80FD\u4F7F\u4EBA\u5FD8\u8BB0\u8BB0\u5FC6\u7684\u5B5F\u5A46\u6C64\u3002\u5979\u5728\u5948\u4F55\u6865\u7554\u71AC\u5236\u5B5F\u5A46\u6C64\uFF0C\u8BA9\u53C2\u4E0E\u8F6E\u56DE\u7684\u9634\u9B42\u4EEC\u5FD8\u8BB0\u524D\u4E16\u7684\u4E00\u5207\u3002\u91A7\u5FD8\u53F0\u9AD8\u5927\u5982\u65B9\u4E08\uFF0C\u56DB\u5468\u7684\u5ECA\u623F\u6709\u4E00\u767E\u96F6\u516B\u95F4\u3002\u6709\u4E00\u6761\u901A\u9053\uFF0C\u901A\u5411\u4E1C\u65B9\uFF0C\u4EC5\u4E00\u5C3A\u56DB\u5BF8\u5BBD\u3002\u6240\u6709\u5949\u4EE4\u62BC\u89E3\u5230\u7684\u7537\u5973\u9B3C\u9B42\uFF0C\u5728\u5404\u5ECA\u623F\u4E2D\uFF0C\u90FD\u6709\u676F\u5B50\uFF0C\u62DB\u5404\u9B3C\u996E\u4E0B\u6B64\u6C64\uFF0C\u591A\u996E\u5C11\u996E\u4E0D\u8BBA\u3002",
      boss_nianshou: "\u5E74\u517D\uFF0C\u53C8\u540D\u201C\u5E74\u201D\uFF0C\u662F\u4E2D\u56FD\u6C11\u4FD7\u795E\u8BDD\u4F20\u8BF4\u4E2D\u7684\u6076\u517D\uFF0C\xA0\u6700\u65E9\u51FA\u81EA\u6E05\u672B\u6C11\u521D\u7684\u62A5\u520A\u6587\u7AE0\u300A\u6CAA\u58D6\u8BDD\u65E7\u5F55\u300B\uFF0C\u4E3A\u5929\u754C\u4E00\u53EA\u88AB\u9501\u5728\u77F3\u67F1\u4E0A\u7684\u52A8\u7269\uFF0C\u7531\u7D2B\u5FAE\u661F\u541B\u770B\u7BA1\u3002\u76F8\u4F20\u53E4\u65F6\u5019\uFF0C\u6BCF\u5230\u65B0\u5E74\u4E4B\u591C\u5C31\u4F1A\u6709\u51F6\u6B8B\u7684\u602A\u517D\u95EF\u5165\u6751\u843D\u5403\u4EBA\uFF0C\u6545\u540D\u5E74\u517D\u3002\u4E4B\u540E\u4EBA\u4EEC\u53D1\u73B0\u5E74\u517D\u6709\u4E09\u6015\uFF0C\u5373\u5DE8\u54CD\u3001\u7EA2\u8272\u4E0E\u706B\u5149\uFF0C\u4E8E\u662F\u5BB6\u5BB6\u6237\u6237\u6BCF\u5E74\u653E\u7206\u7AF9\u3001\u8D34\u6625\u8054\u3001\u70B9\u706F\u706B\u7528\u4EE5\u5413\u8DD1\u5E74\u517D\uFF0C\u8FD9\u4E9B\u4E60\u60EF\u9010\u6E10\u6210\u4E3A\u4E86\u8FC7\u5E74\u7684\u4E60\u4FD7\u3002\xA0\u636E\u300A\u91D1\u521A\u94BB\u62A5\xB7\u8BF4\u8FC7\u5E74\u300B\u8BB0\u8F7D\uFF0C\u5E74\u517D\u7684\u5916\u5F62\u50CF\u72EE\u5B50\u548C\u72D7\u7684\u6DF7\u5408\u4F53\uFF0C\u6E90\u4E8E\u7D2B\u5FAE\u9AD8\u7167\u5E74\u753B\u3002\u300A\u94C1\u62A5\xB7\u5E74\u517D\u300B\u4E2D\u6709\u8F7D\u5E74\u517D\u4F53\u578B\u5E9E\u5927\uFF0C\u5934\u751F\u72EC\u89D2\u3002\u300A\u5927\u516C\u62A5\xB7\u5E74\u5173\u8003\u300B\u4E2D\u79F0\u5E74\u517D\u6709\u4E00\u8EAB\u96EA\u767D\u7684\u6BDB\uFF0C\u6240\u5230\u4E4B\u5904\u51FA\u73B0\u7C89\u767D\u8272\u8DB3\u5370\u3002\u300A\u65B0\u6C11\u665A\u62A5\xB7\u5E74\u7684\u6545\u4E8B\u300B\u4E4B\u4E2D\u5219\u79F0\u5E74\u517D\u957F\u7740\u53CC\u5934\u3001\u56DB\u8033\u548C\u516B\u817F\u3002\u300A\u4EBA\u6C11\u65E5\u62A5\xB7\u8FC7\u5E74\u7684\u4F20\u8BF4\u548C\u98CE\u4FD7\u300B\u63D0\u53CA\u5E74\u517D\u957F\u7740\u8840\u76C6\u5927\u53E3\u3002",
      boss_nianshou_heti: "\u8BF7\u81EA\u884C\u67E5\u770B\u5E74\u517D\u7684\u4ECB\u7ECD\u3002",
      boss_nianshou_jingjue: "\u8BF7\u81EA\u884C\u67E5\u770B\u5E74\u517D\u7684\u4ECB\u7ECD\u3002",
      boss_nianshou_renxing: "\u8BF7\u81EA\u884C\u67E5\u770B\u5E74\u517D\u7684\u4ECB\u7ECD\u3002",
      boss_nianshou_baonu: "\u8BF7\u81EA\u884C\u67E5\u770B\u5E74\u517D\u7684\u4ECB\u7ECD\u3002",
      boss_nianshou_ruizhi: "\u8BF7\u81EA\u884C\u67E5\u770B\u5E74\u517D\u7684\u4ECB\u7ECD\u3002",
      boss_qinglong: "\u9752\u9F99\uFF0C\u6E90\u4E8E\u4E0A\u53E4\u661F\u5BBF\u5D07\u62DC\u3002\u6211\u56FD\u53E4\u4EE3\u628A\u5929\u7A7A\u91CC\u7684\u6052\u661F\u5212\u5206\u6210\u4E3A\u201C\u4E09\u57A3\u201D\u548C\u201C\u56DB\u8C61\u201D\u4E03\u5927\u661F\u533A\u3002\u201C\u4E09\u57A3\u201D\u662F\u201C\u7D2B\u5FAE\u57A3\u201D\uFF0C\u8C61\u5F81\u7687\u5BAB\uFF1B\u201C\u592A\u5FAE\u57A3\u201D\u8C61\u5F81\u884C\u653F\u673A\u6784\uFF1B\u201C\u5929\u5E02\u57A3\u201D\u8C61\u5F81\u7E41\u534E\u8857\u5E02\u3002\u8FD9\u4E09\u57A3\u73AF\u7ED5\u7740\u5317\u6781\u661F\u5448\u4E09\u89D2\u72B6\u6392\u5217\u3002\u5728\u201C\u4E09\u57A3\u201D\u5916\u56F4\u5206\u5E03\u7740\u201C\u56DB\u8C61\u201D\uFF1A\u201C\u4E1C\u82CD\u9F99\u3001\u897F\u767D\u864E\u3001\u5357\u6731\u96C0\u3001\u5317\u7384\u6B66\u201D\u3002\u4E5F\u5C31\u662F\u8BF4\uFF0C\u4E1C\u65B9\u7684\u661F\u8C61\u5982\u4E00\u6761\u9F99\u3002\u7531\u4E8E\u5730\u7403\u56F4\u7ED5\u592A\u9633\u516C\u8F6C\uFF0C\u5929\u7A7A\u7684\u661F\u76F8\u4E5F\u968F\u7740\u5B63\u8282\u8F6C\u6362\u3002\u6BCF\u5230\u51AC\u6625\u4E4B\u4EA4\u7684\u508D\u665A\uFF0C\u82CD\u9F99\u663E\u73B0\u3002 \u9F99\u662F\u4E1C\u65B9\u4E03\u5BBF\uFF08\u89D2\u3001\u4EA2\u3001\u6C10\u3001\u623F\u3001\u5FC3\u3001\u5C3E\u3001\u7B95\uFF09\uFF0C\u800C\u8FD9\u4E03\u5BBF\u7684\u5F62\u72B6\u53C8\u6781\u4F3C\u9F99\u5F62\uFF0C\u4ECE\u4ED6\u4EEC\u7684\u5B57\u4E49\u4E0A\u5C31\u53EF\u4EE5\u770B\u51FA\u6765\uFF0C\u89D2\u662F\u9F99\u7684\u89D2\uFF0C\u4EA2\u662F\u9888\u9879\uFF0C\u6C10\u662F\u672C\uFF0C\u800C\u662F\u9888\u6839\uFF0C\u623F\u662F\u8180\uFF0C\u662F\u80C1\uFF0C\u5FC3\u662F\u5FC3\u810F\uFF0C\u5C3E\u662F\u5C3E\uFF0C\u7B95\u662F\u5C3E\u672B\u3002",
      boss_mushengoumang: "\u53E5\u8292\u662F\u4E2D\u56FD\u53E4\u4EE3\u6C11\u95F4\u795E\u8BDD\u4E2D\u7684\u6728\u795E\u3001\u6625\u795E\u3001\u4E1C\u65B9\u4E4B\u795E\uFF0C\u4E3B\u7BA1\u6811\u6728\u7684\u53D1\u82BD\u751F\u957F\uFF0C\u5FE0\u5FC3\u803F\u803F\u5730\u8F85\u4F50\u4F0F\u7FB2\u3002\u592A\u9633\u6BCF\u5929\u65E9\u4E0A\u4ECE\u6276\u6851\u4E0A\u5347\u8D77\uFF0C\u795E\u6811\u6276\u6851\u5F52\u53E5\u8292\u7BA1\uFF0C\u592A\u9633\u5347\u8D77\u7684\u90A3\u7247\u5730\u65B9\u4E5F\u5F52\u53E5\u8292\u7BA1\u3002\u53E5\u8292\u5728\u53E4\u4EE3\u975E\u5E38\u91CD\u8981\uFF0C\u6BCF\u5E74\u6625\u796D\u90FD\u6709\u4EFD\u3002\u4F20\u8BF4\u5B83\u7684\u672C\u6765\u9762\u76EE\u662F\u9E1F\uFF0C\u5B83\u9E1F\u8EAB\u4EBA\u9762\uFF0C\u4E58\u4E24\u9F99\uFF0C\u540E\u6765\u7ADF\u4E00\u70B9\u5F71\u54CD\u4E5F\u6CA1\u6709\u4E86\u3002\u4E0D\u8FC7\u6211\u4EEC\u53EF\u4EE5\u5728\u796D\u7940\u4EEA\u5F0F\u548C\u5E74\u753B\u4E2D\u89C1\u5230\u5B83\uFF1A\u5B83\u53D8\u6210\u4E86\u6625\u5929\u9A91\u725B\u7684\u7267\u7AE5\uFF0C\u5934\u6709\u53CC\u9AFB\uFF0C\u624B\u6267\u67F3\u97AD\uFF0C\u4EA6\u79F0\u8292\u7AE5\u3002",
      boss_shujing: "\u6811\u7CBE\u53EF\u80FD\u6307\u7531\u53E5\u8292\u7BA1\u8F96\u7684\u7075\u6728\uFF0C\u300A\u7384\u4E2D\u8BB0\u300B\uFF08\u90ED\u749E\u64B0\uFF0C\u4F5A\u6587\u8F91\u5F55\uFF09\u201C\u5343\u5C81\u6811\u7CBE\u4E3A\u9752\u7F8A\uFF0C\u4E07\u5C81\u6811\u7CBE\u4E3A\u9752\u725B\uFF0C\u53E5\u8292\u9063\u4F7F\u5DE1\u6728\uFF0C\u89C1\u4E4B\u5219\u547C\u5176\u540D\u3002\u201D\uFF1B\u53E5\u8292\u795E\u529B\u884D\u751F\u7684\u6811\u5996\uFF0C\u300A\u4E91\u7B08\u4E03\u7B7E\u300B\u5377\u5341\u516B\u201C\u53E5\u8292\u53F7\u9752\u5E1D\u771F\u541B\uFF0C\u5750\u9547\u4E1C\u6797\uFF0C\u4E07\u6728\u4E4B\u7CBE\u7686\u4E3A\u78A7\u8863\u540F\u3002\u201D\uFF1B\u53E4\u7C4D\u300A\u5C71\u6D77\u7ECF\u300B\u4EA6\u6709\u7C7B\u4F3C\u5947\u6811\u8BB0\u8F7D\uFF0C\u53EF\u8BA4\u4E3A\u662F\u6811\u7CBE\u7684\u539F\u578B\u4E4B\u4E00\uFF0C\u89C1\u300A\u4E2D\u5C71\u7ECF\xB7\u4E2D\u6B21\u4E03\u7ECF\u300B\u7684\u5E1D\u5C4B\u6811\u53CA\u65E0\u540D\u6BD2\u6811\uFF08\u6D6E\u620F\u5C71\uFF09\u3002",
      boss_taihao: "\u592A\u660A\uFF08\u516C\u5143\u524D4354\u2014\u516C\u5143\u524D4239\u5E74\u5728\u4F4D\uFF09\uFF0C\u662F\u4E1C\u5937\u90E8\u65CF\u4E0E\u534E\u590F\u90E8\u65CF\u7684\u7956\u5148\u548C\u9996\u9886\uFF0C\u662F\u4E1C\u65B9\u7956\u795E\uFF0C\u4E5F\u662F\u4E1C\u65B9\u5929\u5E1D\u9752\u5E1D\u3002\u4EA6\u4F5C\u5927\u55E5\u3001\u592A\u769E\u3001\u5927\u76A5\uFF0C\u4EE5\u6728\u5FB7\u738B\uFF0C\u662F\u4E3A\u6625\u7687\u3002\u6C49\u671D\u540E\u6709\u65F6\u4E0E\u695A\u5E1B\u4E66\u521B\u4E16\u795E\u4F0F\u7FB2\u6C0F\u5408\u5E76\u3002 \u592A\u660A\u5728\u4F4D115\u5E74\uFF0C\u636E\u8BF4\u5B9A\u90FD\u4E8E\u6C76\u4E0A\uFF08\u4ECA\u5C71\u4E1C\u6D4E\u5B81\uFF09\uFF0C\u540E\u8FC1\u90FD\u5B9B\u4E18\uFF08\u4ECA\u6CB3\u5357\u6DEE\u9633\uFF09\u3002\u6B7B\u540E\u846C\u4E8E\u6DEE\u9633\u592A\u660A\u9675\u3002\u6700\u65E9\u89C1\u4E8E\u6587\u5B57\u8BB0\u8F7D\u7684\u662F\u6625\u79CB\u6218\u56FD\u524D\u671F\u7684\u4E3B\u8981\u6587\u732E\u300A\u5DE6\u4F20\xB7\u662D\u516C\u5341\u4E03\u5E74\u300B\u201C\u9648\uFF0C\u592A\u769E\u4E4B\u865A\u4E5F\u3002\u201D \u4E2D\u56FD\u795E\u8BDD\u4E2D\u7684\u592A\u9633\u795E\u5C31\u662F\u4F0F\u7FB2\uFF0C\u7687\u752B\u8C27\u300A\u5E1D\u738B\u4E16\u7EAA\u300B\u4E91\uFF1A\u592A\u660A\u5E1D\u5305\u727A\u6C0F\u2026\u2026\u7EE7\u5929\u800C\u751F\uFF0C\u9996\u5FB7\uFF0C\u4E8E\u6728\uFF0C\u4E3A\u767E\u738B\u5E1D\u3002\u5E1D\u51FA\u4E8E\u9707\uFF0C\u672A\u6709\u5E74\u56FA\u3002\u6545\u4F4D\u5728\u4E1C\u65B9\u3002\u4E3B\u6625\uFF0C\u8C61\u65E5\u4E4B\u660E\uFF0C\u4E16\u79F0\u592A\u660A\u3002 \u4E00\u8BF4\u9752\u5E1D\u592A\u660A\u4F0F\u7FB2\u6C0F\u5373\u4E3A\u5929\u7687\u6C0F\uFF0C\u4E3A\u5F00\u5929\u8F9F\u5730\u540E\u9996\u4F4D\u4E2D\u56FD\u541B\u4E3B\u3002",
      boss_zhuque: "\u6731\u96C0\uFF0C\u662F\u4E2D\u56FD\u53E4\u4EE3\u795E\u8BDD\u4E2D\u7684\u5929\u4E4B\u56DB\u7075\u4E4B\u4E00\uFF0C\u6E90\u4E8E\u8FDC\u53E4\u661F\u5BBF\u5D07\u62DC\uFF0C\u662F\u4EE3\u8868\u708E\u5E1D\u4E0E\u5357\u65B9\u4E03\u5BBF\u7684\u5357\u65B9\u4E4B\u795E\uFF0C\u4E8E\u516B\u5366\u4E3A\u79BB\uFF0C\u4E8E\u4E94\u884C\u4E3B\u706B\uFF0C\u8C61\u5F81\u56DB\u8C61\u4E2D\u7684\u8001\u9633\uFF0C\u56DB\u5B63\u4E2D\u7684\u590F\u5B63\uFF0C\u540C\u65F6\u4E5F\u662F\u5929\u4E4B\u5357\u9646\u3002\u5357\u65B9\u795E\u517D\u6731\u96C0\u5C31\u662F\u9E1F\u7684\u5916\u5F62\u3002\u5357\u65B9\u5C5E\u706B\uFF0C\u6731\u96C0\u7B49\u9E1F\u7684\u56FE\u817E\u5728\u53E4\u4EE3\u795E\u8BDD\u4E2D\u5F80\u5F80\u5C5E\u4E8E\u592A\u9633\u5D07\u62DC\u3002\u4E8C\u5341\u516B\u5BBF\u7684\u5357\u65B9\u4E03\u5BBF\uFF08\u4E95\u3001\u9B3C\u3001\u67F3\u3001\u661F\u3001\u5F20\u3001\u7FFC\u3001\u8F78\uFF09\uFF0C\u5176\u5F62\u8C61\u9E1F\uFF0C\u4F4D\u4E8E\u5357\u65B9\uFF0C\u5C5E\u706B\uFF0C\u8272\u8D64\uFF0C\u603B\u79F0\u6731\u96C0\uFF0C\u4EA6\u540D\u201C\u6731\u9E1F\u201D\u3002",
      boss_huoshenzhurong: "\u795D\u878D\uFF0C\u53F7\u8D64\u5E1D\uFF0C\u4E2D\u56FD\u53E4\u4EE3\u795E\u8BDD\u4E2D\u7684\u706B\u795E\u3001\u5357\u65B9\u795E\u3001\u5357\u5CB3\u795E\u3001\u5357\u6D77\u795E\u3001\u590F\u795E\u3001\u7076\u795E\uFF0C\u4E3A\u4E94\u884C\u795E\u4E4B\u4E00\u3002\u5386\u53F2\u6587\u732E\u4E2D\uFF0C\u795D\u878D\u7684\u76F8\u5173\u8BB0\u8F7D\u7EB7\u7E41\u590D\u6742\u3002\u5728\u90E8\u5206\u6587\u732E\u4E2D\uFF0C\u795D\u878D\u6307\u4E09\u7687\u65F6\u671F\u7684\u795D\u878D\u6C0F\uFF1B\u53C8\u6709\u6587\u732E\u8BB0\u8F7D\u795D\u878D\u4E3A\u708E\u5E1D\u4E4B\u540E\uFF1B\u53E6\u6709\u6587\u732E\u8BB0\u8F7D\u795D\u878D\u4E3A\u9EC4\u5E1D\u4E4B\u540E\uFF1B\u800C\u795D\u878D\u4E5F\u6307\u706B\u6B63\u3001\u590F\u5B98\u7684\u5B98\u804C\u540D\u79F0\u3002\u636E\u300A\u5C71\u6D77\u7ECF\u300B\u8BB0\u8F7D\uFF0C\u795D\u878D\u957F\u7740\u517D\u8EAB\u4EBA\u9762\uFF0C\u67B6\u4E58\u7740\u4E24\u6761\u9F99\uFF0C\u76F4\u63A5\u542C\u547D\u4E8E\u5929\u5E1D\u3002\u636E\u300A\u53F2\u8BB0\u300B\u8BB0\u8F7D\uFF0C\u795D\u878D\u662F\u695A\u4EBA\u7684\u7956\u5148\u3002\u636E\u300A\u5E7F\u4E1C\u65B0\u8BED\u300B\u8BB0\u8F7D\uFF0C\u519C\u5386\u4E8C\u6708\u5341\u4E09\u4E3A\u795D\u878D\u751F\u65E5\u3002",
      boss_yanling: "\u7130\u7075\u53EF\u80FD\u6307\u300A\u5C71\u6D77\u7ECF\xB7\u6D77\u5916\u5357\u7ECF\u300B\u4E2D\u8BB0\u8F7D\u7684\u538C\u706B\u56FD\u4EBA\uFF0C\u201C\u538C\u706B\u56FD\u5728\u5176\u56FD\u5357\uFF0C\u517D\u8EAB\u9ED1\u8272\uFF0C\u706B\u51FA\u5176\u53E3\u4E2D\u3002\u201D\u3002\u538C\u706B\u56FD\u662F\u4E00\u4E2A\u6816\u606F\u5728\u8B99\u5934\u56FD\u4E4B\u5357\u7684\u795E\u79D8\u65CF\u7FA4\uFF0C\u5C5E\u5357\u65B9\u708E\u70ED\u4E4B\u5730\uFF0C\u4E0E\u201C\u706B\u795E\u795D\u878D\u201D\u7684\u4FE1\u4EF0\u533A\u57DF\u547C\u5E94\u3002\u5176\u56FD\u6C11\u8EAB\u5F62\u5982\u9ED1\u8272\u517D\u7C7B\uFF08\u90ED\u749E\u6CE8\u79F0\u4F3C\u7315\u7334\uFF09\uFF0C\u901A\u4F53\u7126\u9ED1\u5982\u70AD\uFF0C\u62E5\u6709\u4ECE\u53E3\u4E2D\u55B7\u5410\u706B\u7130\u7684\u751F\u7406\u7279\u6027\uFF1B\u664B\u4EE3\u300A\u535A\u7269\u5FD7\u300B\u8865\u5145\u63ED\u793A\u4ED6\u4EEC\u4EE5\u541E\u98DF\u706B\u70AD\u4E3A\u751F\uFF0C\u8FD9\u4E00\u4E60\u6027\u6784\u6210\u5176\u55B7\u706B\u80FD\u529B\u7684\u81EA\u7136\u903B\u8F91\uFF0C\u4F7F\u5176\u6210\u4E3A\u4E0E\u70BD\u70ED\u73AF\u5883\u5171\u751F\u7684\u201C\u6D3B\u4F53\u706B\u7130\u5BB9\u5668\u201D\u3002\u538C\u706B\u56FD\u4EBA\u5E76\u975E\u4E3B\u52A8\u653B\u51FB\u7684\u5996\u9B54\uFF0C\u800C\u662F\u5357\u65B9\u8352\u829C\u706B\u57DF\u4E2D\u9002\u5E94\u6781\u7AEF\u9AD8\u6E29\u7684\u751F\u5B58\u8005\uFF0C\u5176\u5F62\u8C61\u627F\u8F7D\u7740\u53E4\u4EBA\u5BF9\u706B\u5C71\u5730\u5E26\u5F02\u65CF\u7684\u5947\u5E7B\u60F3\u8C61\u2014\u2014\u65E2\u6620\u5C04\u4E86\u73B0\u5B9E\u4E2D\u6709\u706B\u6280\u827A\u6216\u63A5\u89E6\u5730\u706B\u7684\u90E8\u65CF\uFF08\u5982\u77FF\u5DE5\u7FA4\u4F53\uFF09\uFF0C\u53C8\u6697\u542B\u539F\u59CB\u706B\u5D07\u62DC\u7684\u56FE\u817E\u8272\u5F69\u3002",
      boss_yandi: "\u708E\u5E1D\uFF0C\u662F\u4E2D\u56FD\u4E0A\u53E4\u65F6\u671F\u59DC\u59D3\u90E8\u843D\u7684\u9996\u9886\u5C0A\u79F0\uFF0C\u53F7\u795E\u519C\u6C0F\uFF0C\u53C8\u53F7\u9B41\u9697\u6C0F\u3001\u8FDE\u5C71\u6C0F\u3001\u5217\u5C71\u6C0F\uFF0C\u522B\u53F7\u6731\u8944\uFF08\u5C1A\u6709\u4E89\u8BAE\uFF0C\u4E5F\u6709\u8BF4\u6731\u8944\u6C0F\u90E8\u843D\u66FE\u6709\u4E09\u4EE3\u9996\u9886\u5C0A\u53F7\u708E\u5E1D\uFF09\u3002 \u4F20\u8BF4\u59DC\u59D3\u90E8\u843D\u7684\u9996\u9886\u7531\u4E8E\u61C2\u5F97\u7528\u706B\u800C\u5F97\u5230\u738B\u4F4D\uFF0C\u6240\u4EE5\u79F0\u4E3A\u708E\u5E1D\u3002\u4ECE\u795E\u519C\u8D77\u59DC\u59D3\u90E8\u843D\u5171\u6709\u4E5D\u4EE3\u708E\u5E1D\uFF0C\u795E\u519C\u751F\u5E1D\u9B41\uFF0C\u9B41\u751F\u5E1D\u627F\uFF0C\u627F\u751F\u5E1D\u660E\uFF0C\u660E\u751F\u5E1D\u76F4\uFF0C\u76F4\u751F\u5E1D\u6C02\uFF0C\u6C02\u751F\u5E1D\u54C0\uFF0C\u54C0\u751F\u5E1D\u514B\uFF0C\u514B\u751F\u5E1D\u6986\u7F54\uFF0C\u4F20\u4F4D\u4E94\u767E\u4E09\u5341\u5E74\u3002\u708E\u5E1D\u6240\u5904\u65F6\u4EE3\u4E3A\u65B0\u77F3\u5668\u65F6\u4EE3\uFF0C\u708E\u5E1D\u6545\u91CC\u76EE\u524D\u6709\u516D\u5730\u4E4B\u4E89\uFF0C\u5206\u522B\u662F\uFF1A\u9655\u897F\u5B9D\u9E21\u3001\u6E56\u5357\u4F1A\u540C\u53BF\u8FDE\u5C71\u3001\u6E56\u5357\u682A\u6D32\u708E\u9675\u53BF\u3001\u6E56\u5317\u7684\u968F\u5DDE\u3001\u5C71\u897F\u9AD8\u5E73\u3001\u6CB3\u5357\u67D8\u57CE\u3002\u708E\u5E1D\u90E8\u843D\u7684\u6D3B\u52A8\u8303\u56F4\u5728\u9EC4\u6CB3\u4E2D\u4E0B\u6E38\uFF0C\u5728\u59DC\u6C34\uFF08\u4E00\u8BF4\u662F\u4ECA\u5B9D\u9E21\u5E02\u6E2D\u6EE8\u533A\u7684\u6E05\u59DC\u6CB3\uFF0C\u4E00\u8BF4\u662F\u4ECA\u5B9D\u9E21\u5E02\u5C90\u5C71\u53BF\u7684\u5C90\u6C34\u3002\uFF09\u4E00\u5E26\u65F6\u90E8\u843D\u5F00\u59CB\u5174\u76DB\uFF0C\u6700\u521D\u5B9A\u90FD\u5728\u9648\u5730\uFF0C\u540E\u6765\u53C8\u5C06\u90FD\u57CE\u8FC1\u79FB\u5230\u66F2\u961C\u3002 \u76F8\u4F20\u708E\u5E1D\u725B\u9996\u4EBA\u8EAB\uFF0C\u4ED6\u4EB2\u5C1D\u767E\u8349\uFF0C\u53D1\u5C55\u7528\u8349\u836F\u6CBB\u75C5\uFF1B\u4ED6\u53D1\u660E\u5200\u8015\u706B\u79CD\u521B\u9020\u4E86\u4E24\u79CD\u7FFB\u571F\u519C\u5177\uFF0C\u6559\u6C11\u57A6\u8352\u79CD\u690D\u7CAE\u98DF\u4F5C\u7269\uFF1B\u4ED6\u8FD8\u9886\u5BFC\u90E8\u843D\u4EBA\u6C11\u5236\u9020\u51FA\u4E86\u996E\u98DF\u7528\u7684\u9676\u5668\u548C\u708A\u5177\u3002 \u4F20\u8BF4\u708E\u5E1D\u90E8\u843D\u540E\u6765\u548C\u9EC4\u5E1D\u90E8\u843D\u7ED3\u76DF\uFF0C\u5171\u540C\u51FB\u8D25\u4E86\u86A9\u5C24\u3002 \u534E\u4EBA\u81EA\u79F0\u708E\u9EC4\u5B50\u5B59\uFF0C\u5C06\u708E\u5E1D\u4E0E\u9EC4\u5E1D\u5171\u540C\u5C0A\u5949\u4E3A\u4E2D\u534E\u6C11\u65CF\u4EBA\u6587\u521D\u7956\uFF0C\u6210\u4E3A\u4E2D\u534E\u6C11\u65CF\u56E2\u7ED3\u3001\u594B\u6597\u7684\u7CBE\u795E\u52A8\u529B\u3002\u708E\u5E1D\u88AB\u9053\u6559\u5C0A\u4E3A\u795E\u519C\u5927\u5E1D\uFF0C\u4E5F\u79F0\u4E94\u6996\u795E\u519C\u5927\u5E1D\u3002",
      boss_baihu: "\u767D\u864E\uFF0C\u6218\u795E\u3001\u6740\u4F10\u4E4B\u795E\u3002\u767D\u864E\u5177\u6709\u907F\u90AA\u3001\u79B3\u707E\u3001\u7948\u4E30\u53CA\u60E9\u6076\u626C\u5584\u3001\u53D1\u8D22\u81F4\u5BCC\u3001\u559C\u7ED3\u826F\u7F18\u7B49\u591A\u79CD\u795E\u529B\u3002\u800C\u5B83\u662F\u56DB\u7075\u4E4B\u4E00\uFF0C\u5F53\u7136\u4E5F\u662F\u7531\u661F\u5BBF\u53D8\u6210\u7684\u3002\u662F\u7531\u4E8C\u5341\u516B\u661F\u5BBF\u4E4B\u7684\u897F\u65B9\u4E03\u5BBF\uFF08\u594E\u3001\u5A04\u3001\u80C3\u3001\u6602\u3001\u6BD5\u3001\u89DC\u3001\u53C2\uFF09\u3002\u6240\u4EE5\u662F\u897F\u65B9\u7684\u4EE3\u8868\uFF0C\u800C\u5B83\u7684\u767D\uFF0C\u662F\u56E0\u662F\u897F\u65B9\uFF0C\u897F\u65B9\u5728\u4E94\u884C\u4E2D\u5C5E\u91D1\uFF0C\u8272\u662F\u767D\u7684\u3002\u6240\u4EE5\u5B83\u53EB\u767D\u864E\u4E0D\u662F\u56E0\u5B83\u662F\u767D\u8272\uFF0C\u800C\u662F\u4ECE\u4E94\u884C\u4E2D\u8BF4\u7684\u4E86\u3002\u767D\u864E\u539F\u4E3A\u53E4\u8001\u795E\u8BDD\u4E2D\u7684\u897F\u65B9\u4E4B\u795E\uFF0C\u4ECE\u5148\u79E6\u65F6\u4EE3\u5F00\u59CB\u5B83\u5C31\u662F\u4EE3\u8868\u5C11\u660A\u4E0E\u897F\u65B9\u4E03\u5BBF\u7684\u795E\u517D\uFF0C\u800C\u5230\u4E86\u6C49\u4EE3\u4E94\u884C\u5B66\u8BF4\u5174\u8D77\uFF0C\u5B83\u7684\u8C61\u5F81\u542B\u4E49\u53C8\u591A\u4E86\u5E9A\u8F9B\u4E0E\u79CB\u5B63\uFF0C\u56DB\u8C61\u5408\u4E8E\u4E94\u884C\uFF0C\u897F\u65B9\u767D\u864E\u53C8\u591A\u4E86\u8C61\u5F81\u4E94\u884C\u4E2D\u91D1\u884C\u7684\u610F\u4E49\u3002",
      boss_jinshenrushou: "\u84D0\u6536\uFF0C\u53C8\u540D\u8BE5\uFF0C\u4E2D\u56FD\u53E4\u4EE3\u795E\u8BDD\u4E2D\u7684\u91D1\u795E\u3001\u79CB\u795E\u3001\u897F\u65B9\u4E4B\u795E\u3001\u5929\u4E4B\u5211\u795E\uFF0C\u4E94\u884C\u795E\u4E4B\u4E00\u3002\u5C11\u660A\u4E4B\u5B50\u53CA\u5176\u8F85\u4F50\u795E\u3002 \u636E\u300A\u56FD\u8BED\xB7\u664B\u8BED\u300B\u8BB0\u8F7D\uFF0C\u84D0\u6536\u8138\u4E0A\u957F\u7740\u767D\u6BDB\uFF0C\u6709\u8001\u864E\u4E00\u6837\u7684\u722A\uFF0C\u624B\u91CC\u62FF\u7740\u65A7\u5B50\u3002\u300A\u5C71\u6D77\u7ECF\xB7\u6D77\u5916\u897F\u7ECF\u300B\u8BB0\u8F7D\uFF0C\u84D0\u6536\u5DE6\u8033\u4E0A\u6709\u6761\u86C7\uFF0C\u9A91\u7740\u4E24\u6761\u9F99\u3002",
      boss_mingxingzhu: "\u660E\u5211\u67F1\u53EF\u80FD\u6307\u84D0\u6536\u8F96\u5730\u7684\u795E\u5F02\u4E4B\u67F1\uFF0C\u636E\u300A\u5C71\u6D77\u7ECF\xB7\u897F\u5C71\u7ECF\u300B\u201C\u84D0\u6536\u6240\u5C45\u6CD1\u5C71 \u201C\u897F\u671B\u65E5\u4E4B\u6240\u5165\uFF0C\u5176\u6C14\u5458\uFF08\u5706\uFF09\uFF0C\u795E\u7EA2\u5149\u4E4B\u6240\u53F8\u4E5F\u3002\u201D\uFF08\u90ED\u749E\u6CE8\uFF1A\u7EA2\u5149\u5373\u84D0\u6536\uFF09\u4E0E\u6C49\u4EE3\u8C36\u7EAC\u300A\u9F99\u9C7C\u6CB3\u56FE\u300B\u201C\u897F\u65B9\u767D\u5E1D\u795E\u66F0\u84D0\u6536\uFF0C \u7ACB\u91D1\u67F1\u4E09\u5343\u4E08\uFF0C\u4E3B\u622E\u5978\u90AA\uFF1B\u4EA6\u6216\u8005\u662F\u84D0\u6536\u6240\u6267\u6CD5\u5668\uFF0C\u5510\u671D\u300A\u9053\u6CD5\u4F1A\u5143\u300B\u5377\u4E03\u516D\u6240\u8BB0\u8F7D\uFF1A\u9053\u58EB\u53EC\u8BF7\u84D0\u6536\u65F6\uFF0C\u9700 \u201C\u5B58\u60F3\u897F\u65B9\u91D1\u7081\u51DD\u4E3A\u94C1\u67F1\uFF0C\u7F6A\u9B42\u73AF\u67F1\u54C0\u53F7\u201D\u3002\u201D",
      boss_shaohao: "\u5C11\u660A\uFF0C\u534E\u590F\u4EBA\u6587\u59CB\u7956\uFF0C\u8FDC\u53E4\u65F6\u671F\u90E8\u843D\u8054\u76DF\u9996\u9886\u79F0\u53F7\uFF0C\u9EC4\u5E1D\u7684\u957F\u5B50\uFF0C\u6BCD\u4E3A\u5AD8\u7956\uFF08\u4E00\u8BF4\u5973\u8282\uFF09\u3002\u5C11\u660A\uFF0C\u4EA6\u4F5C\u201C\u5C11\u66A4\u201D\uFF0C\u540D\u201C\u631A\u201D\uFF0C\u53C8\u4F5C\u201C\u8D28\u201D\uFF0C\u53F7\u201C\u91D1\u5929\u6C0F\u201D\u3001\u201C\u7A77\u6851\u6C0F\u201D\u6216\u201C\u6731\u5BA3\u6C0F\u201D\uFF0C\u751F\u4E8E\u7A77\u6851\uFF0C\u548C\u592A\u660A\u4F0F\u7FB2\u4E00\u6837\u540C\u4E3A\u4E0A\u53E4\u65F6\u671F\u4E1C\u5937\u65CF\u7684\u7956\u5148\u548C\u9996\u9886\uFF0C\u56E0\u4FEE\u592A\u660A\u4E4B\u6CD5\uFF0C\u6545\u79F0\u4E4B\u4E3A\u5C11\u660A\uFF0C\u59EC\u59D3\uFF0C\u4E00\u8BF4\u4E3A\u5B34\u59D3\uFF0C\u540D\u7384\u56A3\u3002 \u51FA\u751F\u4E8E\u6C5F\u6C34\uFF08\u53E4\u4EE3\u5C71\u4E1C\u897F\u90E8\u7684\u4E00\u6761\u5927\u6CB3\uFF09\u8FB9\u3002\u5C11\u5E74\u65F6\uFF0C\u8FCE\u5A36\u51E4\u9E3F\u6C0F\u5973\u5B50\u4E3A\u59BB\uFF0C\u6210\u4E3A\u51E4\u9E3F\u90E8\u843D\u7684\u9996\u9886\uFF0C\u6700\u7EC8\u6210\u4E3A\u6574\u4E2A\u4E1C\u5937\u90E8\u843D\u7684\u9996\u9886\uFF0C\u53F7\u91D1\u5929\u6C0F\uFF0C\u4E00\u53F7\u9752\u9633\u6C0F\u3002\u5C11\u660A\u662F\u4E1C\u5937\u90E8\u65CF\u7684\u9996\u9886\u3002\u5C11\u660A\u90E8\u65CF\u5185\u670920\u591A\u4E2A\u4EE5\u9E1F\u4E3A\u540D\u7684\u90E8\u843D\uFF0C\u5982\u51E4\u9E1F\u6C0F\u3001\u7384\u9E1F\u6C0F\u3001\u4F2F\u8D75\u6C0F\u3001\u9752\u9E1F\u6C0F\u3001\u4E39\u9E1F\u6C0F\u3001\u795D\u9E3F\u6C0F\u3001\u9E24\u9E20\u6C0F\u3001\u9E58\u9E20\u6C0F\u3001\u723D\u9E20\u6C0F\u7B49\u7B49\uFF0C\u5176\u4E2D\u6709\u51E4\u65CF8\u4E2A\uFF0C\u51E4\u65CF\u5728\u5C11\u660A\u96C6\u56E2\u4E2D\u5730\u4F4D\u6700\u4E3A\u5C0A\u8D35\uFF0C\u638C\u7BA1\u5929\u6587\u5386\u6CD5\uFF0C\u6307\u5BFC\u90E8\u843D\u519C\u6851\u3002",
      boss_xuanwu: "\u7384\u6B66\uFF0C\u662F\u4E00\u79CD\u7531\u9F9F\u548C\u86C7\u7EC4\u5408\u6210\u7684\u4E00\u79CD\u7075\u7269\u3002\u7384\u6B66\u7684\u672C\u610F\u5C31\u662F\u7384\u51A5\uFF0C\u6B66\u3001\u51A5\u53E4\u97F3\u662F\u76F8\u901A\u7684\u3002\u6B66\uFF0C\u662F\u9ED1\u7684\u610F\u601D\uFF1B\u51A5\uFF0C\u5C31\u662F\u9634\u7684\u610F\u601D\u3002\u7384\u51A5\u8D77\u521D\u662F\u5BF9\u9F9F\u535C\u7684\u5F62\u5BB9\uFF1A\u9F9F\u80CC\u662F\u9ED1\u8272\u7684\uFF0C\u9F9F\u535C\u5C31\u662F\u8BF7\u9F9F\u5230\u51A5\u95F4\u53BB\u8BE3\u95EE\u8893\u5148\uFF0C\u5C06\u7B54\u6848\u5E26\u56DE\u6765\uFF0C\u4EE5\u535C\u5146\u7684\u5F62\u5F0F\u663E\u7ED9\u4E16\u4EBA\u3002\u56E0\u6B64\uFF0C\u6700\u65E9\u7684\u7384\u6B66\u5C31\u662F\u4E4C\u9F9F\u3002\u4E8C\u5341\u516B\u5BBF\u7684\u5317\u65B9\u4E03\u5BBF\uFF08\u6597\u3001\u725B\u3001\u5973\u3001\u865A\u3001\u5371\u3001\u5BA4\u3001\u58C1\uFF09\uFF0C\u4EE5\u540E\uFF0C\u7384\u51A5\u7684\u542B\u4E49\u4E0D\u65AD\u5730\u6269\u5927\u3002\u9F9F\u751F\u6D3B\u5728\u6C5F\u6CB3\u6E56\u6D77\uFF08\u5305\u62EC\u6D77\u9F9F\uFF09\uFF0C\u56E0\u800C\u7384\u51A5\u6210\u4E86\u6C34\u795E\uFF1B\u4E4C\u9F9F\u957F\u5BFF\uFF0C\u7384\u51A5\u6210\u4E86\u957F\u751F\u4E0D\u8001\u7684\u8C61\u5F81\uFF1B\u6700\u521D\u7684\u51A5\u95F4\u5728\u5317\u65B9\uFF0C\u6BB7\u5546\u7684\u7532\u9AA8\u5360\u535C\u5373\u2018\u5176\u535C\u5FC5\u5317\u5411\u2019\uFF0C\u6240\u4EE5\u7384\u51A5\u53C8\u6210\u4E86\u5317\u65B9\u795E\u3002",
      boss_shuishenxuanming: "\u7384\u51A5\u4E00\u8BCD\u6307\u6C34\u795E\u3001\u6D77\u795E\u3001\u51AC\u795E\u3001\u5317\u65B9\u4E4B\u795E\uFF0C\u800C\u9053\u5BB6\u5219\u7528\u6765\u5F62\u5BB9\u201C\u9053\u201D\u7684\uFF0C\u9053\u6559\u79F0\u80BE\u4E4B\u795E\u3002\u5230\u6C49\u4EE3\uFF0C\u4E2D\u56FD\u6C11\u95F4\u7528\u6765\u6307\u9634\u95F4\uFF0C\u4E5D\u6CC9\uFF1B\u540C\u65F6\u7528\u4E8E\u6C49\u4EE3\u90CA\u7940\u6B4C\u540D\uFF0C\u6B4C\u8BCD\u4E3A\uFF1A\u201C\u7384\u51A5\u9675\u9634\uFF0C\u86F0\u866B\u76D6\u81E7\u2026\u2026\u201D\u53D6\u9996\u4E8C\u5B57\u4E3A\u6B4C\u540D\u3002\u5230\u5510\u4EE3\u4EE5\u540E\uFF0C\u5C31\u6709\u7528\u6765\u79F0\u4E3A\u5317\u65B9\u7684\uFF0C\u4E5F\u6709\u7528\u6765\u79F0\u4E3A\u51AC\u5B63\u7684\u3002\u800C\u5230\u4E86\u73B0\u4EE3\uFF0C\u201C\u7384\u51A5\u201D\u5219\u6210\u4E3A\u5404\u79CD\u6B66\u4FA0\u5C0F\u8BF4\u91CC\u6B66\u529F\u602A\u5F02\u4EBA\u7684\u4EE3\u540D\u8BCD\u4E86\u3002\u4F46\u5B9E\u9645\u4E0A\uFF0C\u201C\u51A5\u201D\u662F\u5546\u65CF\u9886\u8896\u4E4B\u4E00\u3002\u56E0\u5176\u201D\u52E4\u5176\u5B98\u800C\u6C34\u6B7B\u201C\uFF0C\u6545\u88AB\u540E\u4EBA\u5949\u4E3A\u6C34\u795E\uFF0C\u79F0\u201C\u7384\u51A5\u201D\u3002",
      boss_shuishengonggong: "\u5171\u5DE5\uFF0C\u53C8\u540D\u5171\u5DE5\u6C0F\u3001\u5EB7\u56DE\u3001\u5B54\u58EC\uFF0C\u4E2D\u56FD\u53E4\u4EE3\u795E\u8BDD\u4E2D\u7684\u6C34\u795E\u3002\u708E\u5E1D\u7684\u540E\u88D4\uFF0C\u795D\u878D\u7684\u513F\u5B50\u3002\u5728\u65E9\u671F\u7684\u6587\u732E\u4E2D\uFF0C\u5171\u5DE5\u662F\u5C27\u7684\u81E3\u5B50\uFF0C\u4E4B\u540E\u6F14\u53D8\u4E3A\u53E4\u5E1D\u738B\u3001\u90E8\u843D\u9996\u9886\uFF0C\u540E\u518D\u8F6C\u53D8\u4E3A\u795E\u8BDD\u4E2D\u6012\u649E\u4E0D\u5468\u5C71\u3001\u7834\u574F\u5929\u4F53\u79E9\u5E8F\u7684\u5929\u795E\u3002\u5171\u5DE5\u6240\u5904\u7684\u65F6\u4EE3\uFF0C\u5F80\u524D\u53EF\u8FFD\u6EAF\u81F3\u9AD8\u8F9B\u6C0F\u3001\u989B\u987C\u3001\u9EC4\u5E1D\u3001\u708E\u5E1D\u7B49\u65F6\u671F\uFF0C\u5F80\u540E\u5219\u6D41\u4F20\u81F3\u821C\u3001\u79B9\u65F6\u671F\u3002\u90ED\u749E\u6CE8\u300A\u5C71\u6D77\u7ECF\xB7\u5927\u8352\u897F\u7ECF\u300B\u5F15\u300A\u5F52\u85CF\xB7\u542F\u7B6E\u300B\u5199\u9053\uFF0C\u5171\u5DE5\u957F\u7740\u4EBA\u8138\u86C7\u8EAB\uFF0C\u5934\u53D1\u662F\u7EA2\u8272\u3002",
      boss_zhuanxu: "\u989B\u987C\uFF0C\u59EC\u59D3\uFF0C\u9AD8\u9633\u6C0F\uFF0C\u9EC4\u5E1D\u4E4B\u5B59\uFF0C\u660C\u610F\u4E4B\u5B50\u3002\u4E0A\u53E4\u90E8\u843D\u8054\u76DF\u9996\u9886\uFF0C\u201C\u4E94\u5E1D\u201D\u4E4B\u4E00\uFF0C\u4EBA\u6587\u59CB\u7956\u4E4B\u4E00\u3002\u989B\u987C\u8F85\u4F50\u5C11\u660A\u6709\u529F\uFF0C\u5C01\u5730\u5728\u9AD8\u9633\uFF08\u4ECA\u6CB3\u5357\u7701\u675E\u53BF\u9AD8\u9633\u9547\uFF09\uFF0C\u6545\u53F7\u9AD8\u9633\u6C0F\u3002\u5C11\u660A\u6B7B\u540E\uFF0C\u6253\u8D25\u4E89\u593A\u5E1D\u4F4D\u7684\u5171\u5DE5\u6C0F\uFF0C\u6210\u4E3A\u90E8\u843D\u8054\u76DF\u9996\u9886\uFF0C\u53F7\u201C\u9AD8\u9633\u6C0F\u201D\u3002\u59CB\u90FD\u7A77\u6851\uFF0C\u540E\u8FC1\u90FD\u5546\u4E18\u3002 \u989B\u987C\u53BB\u4E16\u540E\uFF0C\u7531\u9EC4\u5E1D\u66FE\u5B59\u5E1D\u55BE\u7EE7\u4F4D\u3002\u5728\u6D41\u4F20\u4E0B\u6765\u7684\u795E\u8BDD\u4F20\u8BF4\u4E2D\uFF0C\u989B\u987C\u662F\u4E3B\u7BA1\u5317\u65B9\u7684\u5929\u5E1D\u3002\u300A\u53F2\u8BB0\xB7\u4E94\u5E1D\u672C\u7EAA\u300B\u8BB0\u8F7D\u989B\u987C\uFF1A\u201C\u9759\u6E0A\u4EE5\u6709\u8C0B\uFF0C\u758F\u901A\u800C\u77E5\u4E8B\u201D\u3002",
      boss_hundun: "\u6DF7\u6C8C\uFF0C\u53C8\u4F5C\u6D51\u6C8C\uFF1B\u662F\u4E2D\u56FD\u53E4\u4EE3\u795E\u8BDD\u56DB\u5927\u51F6\u517D\u4E4B\u4E00 \u3002\u5148\u79E6\u300A\u5DE6\u4F20\u300B\u8BB0\u8F7D\uFF0C\u4E2D\u56FD\u53E4\u4EE3\u795E\u8BDD\u56DB\u5927\u51F6\u517D\u5206\u522B\u662F\uFF1A\u5F62\u8C61\u5982\u540C\u5DE8\u5927\u7684\u72D7\u7684\u201C\u6DF7\u6C8C\u201D\u3001\u4EBA\u5934\u7F8A\u8EAB\u5E76\u4E14\u814B\u4E0B\u957F\u773C\u775B\u7684\u201C\u9955\u992E\u201D\u3001\u751F\u6709\u7FC5\u8180\u7684\u5927\u864E\u201C\u7A77\u5947\u201D\u4EE5\u53CA\u4EBA\u5934\u864E\u817F\u5E76\u957F\u6709\u91CE\u732A\u7360\u7259\u7684\u201C\u68BC\u674C\u201D\u3002 \u636E\u300A\u795E\u5F02\u7ECF\xB7\u6D51\u6C8C\u300B\u8BB0\u8F7D\uFF0C\u6DF7\u6C8C\u7684\u5F62\u8C61\u7279\u5F81\uFF1A\u5176\u72B6\u5982\u72AC\uFF0C\u957F\u6BDB\u56DB\u8DB3\uFF0C\u4F3C\u718A\u800C\u65E0\u722A\uFF0C\u6709\u76EE\u800C\u4E0D\u89C1\u3002",
      boss_qiongqi: "\u7A77\u5947\uFF0C\u4E2D\u56FD\u53E4\u4EE3\u795E\u8BDD\u4F20\u8BF4\u4E2D\u7684\u56DB\u51F6\u4E4B\u4E00\uFF0C\u662F\u897F\u65B9\u5929\u5E1D\u5C11\u660A\u7684\u540E\u4EE3\uFF0C\u56E0\u6BC1\u4FE1\u6076\u5FE0\uFF0C\u5D07\u9970\u6076\u8A00\uFF0C\u88AB\u821C\u6D41\u653E\uFF0C\u8FC1\u4E8E\u56DB\u88D4\uFF0C\u4EE5\u5FA1\u9B51\u9B45\uFF1B\u548C\u6DF7\u6C8C\u3001\u68BC\u674C\u3001\u9955\u992E\u5E76\u79F0\u4E3A\u8FDC\u53E4\u201C\u56DB\u5927\u51F6\u517D\u201D\u3002 \u300A\u5C71\u6D77\u7ECF\xB7\u6D77\u5185\u5317\u7ECF\u300B\u8BB0\u8F7D\uFF1A\u7A77\u5947\u5916\u8C8C\u50CF\u8001\u864E\uFF0C\u5927\u5C0F\u5982\u540C\u725B\u822C\uFF0C\u957F\u6709\u4E00\u53CC\u7FC5\u8180\u3002\u4F20\u8BF4\u7A77\u5947\uFF1A\u6027\u60C5\u51F6\u72E0\uFF0C\u559C\u6B22\u5403\u4EBA\u3002\u4E0D\u5FE0\u4E0D\u4FE1\uFF0C\u4E0D\u542C\u597D\u4EBA\u4E4B\u8A00\uFF0C\u4E13\u95E8\u542C\u4FE1\u522B\u4EBA\u7684\u574F\u8BDD\u3002",
      boss_taowu: "\u68BC\u674C\uFF0C\u522B\u540D\u50B2\u72E0\uFF0C\u4E2D\u56FD\u795E\u8BDD\u4E2D\u4E0A\u53E4\u65F6\u671F\u7684\u56DB\u51F6\u4E4B\u4E00\u3002 \u6240\u8C13\u201C\u56DB\u51F6\u201D\uFF0C\u6700\u65E9\u6307\u7684\u662F\u4E0A\u53E4\u5E74\u95F4\u56DB\u4F4D\u6B8B\u66B4\u7684\u90E8\u843D\u9996\u9886\uFF0C\u540E\u6765\u88AB\u675C\u64B0\u4E3A\u4ED6\u4EEC\u90E8\u843D\u56FE\u817E\u7684\u56DB\u79CD\u602A\u7269\u3002\u636E\u300A\u795E\u5F02\u7ECF\u300B\u8BB0\u8F7D\uFF0C\u68BC\u674C\u662F\u751F\u6D3B\u5728\u504F\u8FDC\u897F\u65B9\u7684\u602A\u7269\uFF0C\u5B83\u4F53\u683C\u50CF\u8001\u864E\u800C\u6BDB\u7C7B\u72AC\uFF0C\u6BDB\u5F88\u957F\uFF0C\u8138\u6709\u70B9\u50CF\u4EBA\uFF0C\u817F\u6709\u70B9\u50CF\u8001\u864E\uFF0C\u5634\u5DF4\u957F\u6709\u50CF\u91CE\u732A\u4E00\u6837\u7684\u7360\u7259\uFF0C\u5C3E\u957F\u4E08\u516B\u5C3A\uFF0C\u5728\u897F\u65B9\u79F0\u9738\uFF0C\u80FD\u6597\u4E0D\u9000\u3002\u800C\u201C\u68BC\u674C\u201D\uFF0C\u8F83\u65E9\u89C1\u4E8E\u300A\u5DE6\u4F20\xB7\u6587\u516C\u5341\u516B\u5E74\u300B\uFF0C\u539F\u6587\u662F\uFF1A\u989B\u987C\u6709\u4E0D\u624D\u5B50\uFF0C\u4E0D\u53EF\u6559\u8BAD\uFF0C\u4E0D\u77E5\u8BDD\u8A00\uFF0C\u544A\u4E4B\u5219\u987D\uFF0C\u820D\u4E4B\u5219\u569A\uFF0C\u50B2\u72E0\u660E\u5FB7\uFF0C\u4EE5\u4E71\u5929\u5E38\uFF0C\u5929\u4E0B\u4E4B\u6C11\u8C13\u4E4B\u68BC\u674C\u3002",
      boss_taotie: "\u9955\u992E\uFF0C\u522B\u540D\u8001\u9955\u3001\u72CD\u9E2E\uFF0C\u662F\u4E2D\u56FD\u53E4\u4EE3\u795E\u8BDD\u4F20\u8BF4\u4E2D\u7684\u4E00\u79CD\u51F6\u6076\u8D2A\u98DF\u7684\u91CE\u517D\uFF0C\u56DB\u5927\u51F6\u517D\u4E4B\u4E00\u3002\u636E\u300A\u5C71\u6D77\u7ECF\u300B\u8BB0\u8F7D\uFF1A\u9955\u992E\u5176\u5F62\u72B6\u5982\u7F8A\u8EAB\u4EBA\u9762\uFF0C\u5176\u76EE\u5728\u814B\u4E0B\uFF0C\u864E\u9F7F\u4EBA\u722A\uFF0C\u5176\u97F3\u5982\u5A74\u513F\u3002\u662F\u8D2A\u6B32\u7684\u8C61\u5F81\uFF0C\u5E38\u7528\u6765\u5F62\u5BB9\u8D2A\u98DF\u6216\u8D2A\u5A6A\u7684\u4EBA\u3002",
      boss_zhuyin: "\u70DB\u9634\uFF0C\u53C8\u540D\u70DB\u9F99\u3001\u70DB\u4E5D\u9634\u3001\u9034\u9F99\u3001\u706B\u7CBE\uFF0C\u4E2D\u56FD\u53E4\u4EE3\u795E\u8BDD\u4E2D\u949F\u5C71\u7684\u5C71\u795E\uFF0C\u65E0\u8DB3\u4E4B\u9F99\uFF0C\u5F00\u773C\u4E3A\u663C\u3001\u95ED\u773C\u4E3A\u591C\uFF0C\u6709\u4E00\u5B50\u540D\u4E3A\u9F13\u3002 \u636E\u300A\u5C71\u6D77\u7ECF\xB7\u5927\u8352\u5317\u7ECF\u300B\u8BB0\u8F7D\uFF0C\u70DB\u9F99\u662F\u7AE0\u5C3E\u5C71\u4E4B\u795E\uFF0C\u4EBA\u9762\u86C7\u8EAB\uFF0C\u6D51\u8EAB\u7EA2\u8272\uFF0C\u773C\u775B\u7AD6\u7740\u957F\u3002\u300A\u5C71\u6D77\u7ECF\xB7\u6D77\u5916\u5317\u7ECF\u300B\u8BB0\u8F7D\u7684\u949F\u5C71\u4E4B\u795E\u70DB\u9634\u4E5F\u662F\u4EBA\u9762\u86C7\u8EAB\u8D64\u8272\u3002\u90ED\u749E\u5728\u300A\u5C71\u6D77\u7ECF\u56FE\u8D5E\u8BD1\u6CE8\u300B\u4E2D\u8BA4\u4E3A\u70DB\u9F99\u4E0E\u70DB\u9634\u4E43\u662F\u540C\u4E00\u7269\u3002",
      boss_xiangliu: "\u76F8\u67F3\uFF0C\u53C8\u79F0\u76F8\u7E47\uFF0C\u4E0A\u53E4\u65F6\u4EE3\u4E2D\u56FD\u795E\u8BDD\u4F20\u8BF4\u4E2D\u7684\u51F6\u795E\uFF0C\u5171\u5DE5\u7684\u81E3\u5C5E\uFF0C\u51FA\u81EA\u300A\u5C71\u6D77\u7ECF\xB7\u6D77\u5916\u5317\u7ECF\u300B\uFF1A\u201C\u86C7\u8EAB\u4E5D\u5934\uFF0C\u98DF\u4EBA\u65E0\u6570\uFF0C\u6240\u5230\u4E4B\u5904\uFF0C\u5C3D\u6210\u6CFD\u56FD\u201D\u3002 \u4F20\u8BF4\u5B83\u55B7\u51FA\u6765\u7684\u6C34\u6BD4\u6D2A\u6C34\u8FD8\u5389\u5BB3\uFF0C\u53C8\u82E6\u53C8\u8FA3\uFF0C\u5403\u4E86\u5C31\u4F1A\u9001\u547D\u3002\u56E0\u6B64\uFF0C\u8FD9\u79CD\u6C34\u6CFD\u8FDE\u79BD\u517D\u4E5F\u4E0D\u80FD\u751F\u6D3B\u3002\u79B9\u89C1\u76F8\u67F3\u5982\u6B64\u7316\u7357\uFF0C\u5C31\u8FD0\u7528\u795E\u529B\u6740\u4E86\u76F8\u67F3\uFF0C\u4E3A\u6C11\u9664\u5BB3\u3002\u76F8\u67F3\u8EAB\u4E0A\u6D41\u51FA\u7684\u8840\uFF0C\u4E00\u6CBE\u571F\u5730\u5C31\u4E94\u8C37\u4E0D\u751F\uFF0C\u628A\u5927\u7247\u5730\u65B9\u6C61\u67D3\u4E86\u3002\u79B9\u5C1D\u8BD5\u7528\u6CE5\u571F\u9649\u585E\uFF0C\u4F46\u4E09\u9649\u4E09\u9677\uFF0C\u79B9\u53EA\u597D\u628A\u8FD9\u7247\u571F\u5730\u5288\u4E3A\u6C60\u5B50\uFF0C\u5404\u65B9\u5929\u795E\u5728\u6C60\u7554\u7B51\u8D77\u4E00\u5EA7\u9AD8\u53F0\uFF0C\u9547\u538B\u5996\u9B54\u3002",
      boss_zhuyan: "\u6731\u538C\u662F\u4E2D\u56FD\u53E4\u4EE3\u795E\u8BDD\u4E2D\u7684\u52A8\u7269\u3002 \u300A\u5C71\u6D77\u7ECF\xB7\u897F\u5C71\u7ECF\u300B\u8BB0\u8F7D\uFF1A\u5176\u72B6\u5982\u733F\uFF0C\u800C\u767D\u9996\u8D64\u8DB3\uFF1B\u4F20\u8BF4\u8FD9\u79CD\u91CE\u517D\u4E00\u51FA\u73B0\uFF0C\u5929\u4E0B\u5C31\u4F1A\u53D1\u751F\u5927\u4E71\u3002\u5148\u79E6\u65F6\u671F\u300A\u5C71\u6D77\u7ECF\xB7\u897F\u5C71\u7ECF\u300B\u8BB0\u8F7D\uFF1A\u201C\u53C8\u897F\u56DB\u767E\u91CC\uFF0C\u66F0\u5C0F\u6B21\u4E4B\u5C71\uFF0C\u5176\u4E0A\u591A\u767D\u7389\uFF0C\u5176\u4E0B\u591A\u8D64\u94DC\u3002\u6709\u517D\u7109\uFF0C\u5176\u72B6\u5982\u733F\uFF0C\u800C\u767D\u9996\u8D64\u8DB3\uFF0C\u540D\u66F0\u6731\u538C\uFF0C\u89C1\u5219\u5927\u5175\u3002\u201D\u6731\u538C\u5373\u733F\uFF0C\u5B83\u6709\u6D01\u51C0\u7684\u6BDB\u53D1\uFF08\u767D\u9996\uFF1A\u767D\uFF0C\u5F70\u660E\u3001\u6E05\u6670\u3001\u6D01\u51C0\uFF1B\u9996\uFF0C\u6807\u8868\uFF09\uFF0C\u4F3A\u673A\u5954\u8DD1\uFF08\u8D64\u8DB3\uFF1A\u56DB\u80A2\u4E3A\u7EA2\u8272\uFF09\u3002\u6731\u538C\u56FE\u6709\u4E8C\u5F62\uFF1A\u5176\u4E00\u4E3A\u7334\u5F62\uFF1B\u5176\u4E8C\u4E3A\u4EBA\u9762\u7334\u8EAB\u3002",
      boss_bifang: "\u6BD5\u65B9\u662F\u4E2D\u56FD\u53E4\u4EE3\u795E\u8BDD\u4E2D\u7684\u5F62\u8C61\uFF0C\u751F\u6D3B\u5728\u7AE0\u83AA\u5C71\u3002 \u636E\u300A\u5C71\u6D77\u7ECF\xB7\u897F\u5C71\u7ECF\u300B\u8BB0\u8F7D\uFF1A\u6BD5\u65B9\u5F62\u72B6\u50CF\u9E64\uFF0C\u53EA\u6709\u4E00\u53EA\u811A\uFF0C\u9752\u8272\u7684\u7FBD\u6BDB\u4E4B\u4E0A\u6709\u7EA2\u8272\u7684\u6591\u7EB9\uFF0C\u957F\u7740\u767D\u8272\u7684\u5634\u5DF4\uFF0C\u5148\u79E6\u65F6\u671F\uFF0C\u300A\u5C71\u6D77\u7ECF\xB7\u897F\u5C71\u7ECF\u300B\u8BB0\u8F7D\uFF1A\u201C\u6709\u9E1F\u7109\uFF0C\u5176\u72B6\u5982\u9E64\uFF0C\u4E00\u8DB3\uFF0C\u8D64\u6587\u9752\u8D28\u800C\u767D\u5599\uFF0C\u540D\u66F0\u6BD5\u65B9\uFF0C\u5176\u9E23\u81EA\u53EB\u4E5F\uFF0C\u89C1\u5219\u5176\u9091\u6709\u8BB9\u706B\u3002\u201D\uFF08\u5C71\u4E2D\u6709\u4E00\u79CD\u9E1F\uFF0C\u5B83\u7684\u5F62\u72B6\u50CF\u9E64\uFF0C\u53EA\u6709\u4E00\u53EA\u811A\uFF0C\u9752\u8272\u7684\u7FBD\u6BDB\u4E4B\u4E0A\u6709\u7EA2\u8272\u7684\u6591\u7EB9\uFF0C\u957F\u7740\u767D\u8272\u7684\u5634\u5DF4\uFF0C\u8FD9\u79CD\u9E1F\u540D\u53EB\u6BD5\u65B9\uFF0C\u5B83\u9E23\u53EB\u8D77\u6765\u5C31\u597D\u50CF\u662F\u5728\u547C\u558A\u81EA\u5DF1\u7684\u540D\u5B57\uFF0C\u5B83\u5728\u54EA\u91CC\u51FA\u73B0\uFF0C\u54EA\u91CC\u5C31\u4F1A\u6709\u5927\u7247\u7684\u91CE\u706B\u3002\uFF09",
      boss_yingzhao: "\u82F1\u62DB\u662F\u4E0A\u53E4\u65F6\u671F\u4E2D\u56FD\u795E\u8BDD\u4F20\u8BF4\u4E2D\u7684\u795E\uFF0C\u4E3A\u9A6C\u8EAB\u4EBA\u9762\u864E\u7EB9\u9E1F\u7FFC\uFF0C\u662F\u770B\u82B1\u56ED\u7684\u5929\u795E\uFF0C\u5C5E\u534E\u590F\u65CF\u548C\u897F\u620E\u90E8\u843D\uFF1B\u51FA\u81EA\u300A\u5C71\u6D77\u7ECF\xB7\u897F\u6B21\u4E09\u7ECF\u300B\u3002\u300A\u5C71\u6D77\u7ECF\xB7\u897F\u5C71\u7ECF\u300B\uFF1A\u201C\u53C8\u897F\u4E09\u767E\u4E8C\u5341\u91CC\uFF0C\u66F0\u69D0\u6C5F\u4E4B\u5C71\uFF0C\u4E18\u65F6\u4E4B\u6C34\u51FA\u7109\uFF0C\u800C\u5317\u6D41\u6CE8\u4E8E\u6CD1\u6C34\u3002\u5176\u4E2D\u591A\u8803\u6BCD\uFF0C\u5176\u4E0A\u591A\u80AF\u96C4\u9EC4\uFF0C\u591A\u85CF\u7405\u6B7C\u3001\u9EC4\u91D1\u3001\u7389\uFF0C\u5176\u9668\u591A\u4E39\u7C9F\uFF0C\u5176\u9672\u591A\u91C7\u9EC4\u91D1\u94F6\u3002\u5B9E\u60DF\u5E1D\u4E4B\u5E73\u5703\uFF0C\u795E\u82F1\u62DB\u53F8\u4E4B\uFF0C\u5176\u72B6\u9A6C\u8EAB\u800C\u4EBA\u9762\uFF0C\u864E\u6587\u800C\u8204\u7FFC\uFF0C\u5F87\u4E8E\u56DB\u6D77\uFF0C\u5176\u97F3\u5982\u69B4\u3002\u201D",
      boss_shikieiki: "\u56DB\u5B63\u6620\u59EC\xB7\u591C\u6469\u4ED9\u90A3\u5EA6\uFF08\u56DB\u5B63\u6620\u59EB\u30FB\u30E4\u30DE\u30B6\u30CA\u30C9\u30A5\uFF09\u662F\u4E1C\u65B9Project\u7CFB\u5217\u4E2D\u7684\u5B98\u65B9\u89D2\u8272\uFF0C\u9996\u6B21\u767B\u573A\u4E8E\u4E1C\u65B9\u82B1\u6620\u585A\u3002\u56DB\u5B63\u6620\u59EC\u66FE\u7ECF\u662F\u5730\u85CF\uFF0C\u540E\u6765\u5168\u56FD\u5404\u5730\u7684\u5730\u85CF\u8054\u540D\u4E0A\u4E66\u8BF7\u6C42\u5206\u62C5\u960E\u9B54\u5927\u4EBA\u7684\u5DE5\u4F5C\uFF0C\u5979\u4E5F\u6210\u4E3A\u4E86\u960E\u9B54\u3002\u5979\u7684\u7ACB\u7ED8\u526A\u5F71\u51FA\u73B0\u5728\u4E86\u82B1\u6620\u585A\u7684\u5C01\u9762\u4E0A\u3002\u5979\u975E\u5E38\u559C\u6B22\u8BF4\u6559\uFF0C\u4E14\u5979\u4ECE\u6765\u4E0D\u4F1A\u8BF4\u51FA\u5931\u4E4B\u504F\u9887\u7684\u8BDD\u8BED\uFF0C\u56E0\u6B64\u5728\u5979\u5468\u56F4\u4F1A\u6CB9\u7136\u800C\u751F\u4E00\u79CD\u96BE\u4EE5\u63A5\u8FD1\u7684\u6C1B\u56F4\u3002\u4F46\u5979\u7684\u8BF4\u6559\u4E5F\u8BA9\u4EBA\u6709\u4E9B\u70E6\u3002\u5728\u82B1\u6620\u585A\u4E4B\u540E\uFF0C\u5979\u5728\u5B98\u65B9\u6E38\u620F\u548C\u5B98\u65B9\u51FA\u7248\u7269\u4E2D\u5076\u6709\u51FA\u573A\u3002\u56DB\u5B63\u6620\u59EC\u5E73\u65F6\u751F\u6D3B\u5728\u5F7C\u5CB8\uFF0C\u5076\u5C14\u4E5F\u4F1A\u51FA\u73B0\u5728\u5E7B\u60F3\u4E61\uFF0C\u8FD9\u65F6\u5996\u602A\u4EEC\u5C31\u4F1A\u8EB2\u8D77\u6765\u3002\u5979\u5927\u90E8\u5206\u65F6\u95F4\u5728\u662F\u975E\u66F2\u76F4\u5385\u5185\u8FDB\u884C\u5BA1\u5224\u7684\u5DE5\u4F5C\uFF0C\u7ECF\u5E38\u8D1F\u8D23\u5E7B\u60F3\u4E61\u6B7B\u8005\u7684\u88C1\u51B3\uFF0C\u5E7B\u60F3\u4E61\u957F\u751F\u4E0D\u8001\u7684\u5996\u602A\u90FD\u66FE\u53D7\u5176\u5173\u7167\u3002\u5979\u5E73\u65F6\u8D1F\u8D23\u7ED9\u6B7B\u8005\u5B9A\u7F6A\uFF0C\u5224\u65AD\u8BA9\u6B7B\u8005\u53BB\u5730\u72F1\u8FD8\u662F\u5929\u754C\uFF0C\u6216\u8005\u5176\u4ED6\u5730\u65B9\u3002\u960E\u9B54\u5BA1\u5224\u7684\u5DE5\u4F5C\u91C7\u7528\u7684\u662F\u4E8C\u4EBA\u8F6E\u6362\u5236\uFF0C\u5979\u4F11\u606F\u7684\u65F6\u5019\u5F80\u5F80\u5728\u5F7C\u5CB8\u4EAB\u53D7\u5C5E\u4E8E\u81EA\u5DF1\u7684\u60A0\u95F2\u751F\u6D3B\u3002\u5728\u4F11\u5047\u65F6\u95F4\uFF0C\u5979\u5C31\u4F1A\u76F4\u622A\u4E86\u5F53\u5730\u8B66\u544A\u80CC\u8D1F\u7740\u8FC7\u4E8E\u6C89\u91CD\u7684\u7F6A\u5B7D\u7684\u957F\u5BFF\u4E4B\u4EBA\u3002\u56DB\u5B63\u6620\u59EC\u62E5\u6709\u660E\u9274\u9ED1\u767D\u7A0B\u5EA6\u7684\u80FD\u529B\u3002\u5979\u62E5\u6709\u975E\u5E38\u590D\u6742\u800C\u5168\u9762\u7684\u6807\u51C6\u6765\u5224\u65AD\u5584\u6076\uFF0C\u6DB5\u76D6\u4ECE\u6848\u4EF6\u7684\u6210\u7ACB\u5230\u6709\u5173\u4EBA\u5458\u7684\u6210\u957F\u53F2\u7B49\u7B49\u5185\u5BB9\uFF0C\u5979\u7684\u5224\u51B3\u65E0\u5173\u6CD5\u5F8B\uFF0C\u56E0\u6B64\u5979\u4F1A\u5236\u88C1\u6CD5\u5F8B\u65E0\u6CD5\u5236\u88C1\u7684\u7F6A\u8FC7\u3002\u5BF9\u5979\u8BF4\u8C0E\u88AB\u63ED\u7A7F\u540E\u4F1A\u88AB\u65BD\u4EE5\u91CD\u7F6A\u3002\u4F46\u5979\u4E5F\u66FE\u5411\u5C04\u547D\u4E38\u6587\u8868\u793A\u6709\u51A4\u7F6A\u5B58\u5728\uFF0C\u540E\u8005\u8BA4\u4E3A\u8FD9\u662F\u5176\u4E0D\u60F3\u843D\u4EBA\u8BDD\u67C4\u3002\u5979\u5728\u8FF7\u9014\u7AF9\u6797\u4E5F\u4E0D\u4F1A\u8FF7\u8DEF\u3002\u5979\u62E5\u6709\u51C0\u73BB\u7483\u4E4B\u955C\uFF0C\u7528\u8FD9\u9762\u955C\u5B50\u6620\u7167\u53D7\u5BA1\u8005\uFF0C\u53D7\u5BA1\u8005\u8FC7\u53BB\u7684\u4E00\u5207\u8A00\u884C\u90FD\u5C06\u5728\u955C\u4E2D\u5F97\u5230\u518D\u73B0\uFF0C\u6BEB\u65E0\u9690\u79C1\u53EF\u8A00\u3002\u56DB\u5B63\u6620\u59EC\u7684\u51C0\u73BB\u7483\u4E4B\u955C\u5927\u5C0F\u5E94\u8BE5\u548C\u5355\u624B\u6301\u7684\u5C0F\u68B3\u5986\u955C\u76F8\u4EFF\u3002\u5979\u62E5\u6709\u5F3A\u5927\u7684\u529B\u91CF\u3002\u636E\u8BF4\u5BF9\u5979\u82B1\u94B1\u8D3F\u8D42\u80FD\u8BA9\u4EBA\u8D77\u6B7B\u56DE\u751F\u3002"
    },
    characterTitle: {
      boss_chi: "\u9B3C\u872E\u5730\u52A8",
      boss_mo: "\u591C\u9B3C\u60B2\u9E23",
      boss_wang: "\u9B3C\u5DE5\u96F7\u65A7",
      boss_liang: "\u9634\u68EE\u9B3C\u706B",
      boss_niutou: "\u51A5\u5E9C\u5DEE\u5F79",
      boss_mamian: "\u52FE\u9B42\u7F57\u5239",
      boss_baiwuchang: "\u65E0\u5E38\u52FE\u9B42",
      boss_heiwuchang: "\u65E0\u5E38\u7D22\u547D",
      boss_luocha: "\u9B3C\u54ED\u5929\u60CA",
      boss_yecha: "\u60CA\u795E\u6CE3\u9B3C",
      boss_qinguangwang: "\u4E00\u6BBF\u960E\u738B",
      boss_chujiangwang: "\u4E8C\u6BBF\u960E\u738B",
      boss_songdiwang: "\u4E09\u6BBF\u960E\u738B",
      boss_wuguanwang: "\u56DB\u6BBF\u960E\u738B",
      boss_yanluowang: "\u4E94\u6BBF\u960E\u738B",
      boss_bianchengwang: "\u516D\u6BBF\u960E\u738B",
      boss_taishanwang: "\u4E03\u6BBF\u960E\u738B",
      boss_dushiwang: "\u516B\u6BBF\u960E\u738B",
      boss_pingdengwang: "\u4E5D\u6BBF\u960E\u738B",
      boss_zhuanlunwang: "\u5341\u6BBF\u960E\u738B",
      boss_mengpo: "\u5FD8\u5DDD\u96BE\u65AD",
      boss_dizangwang: "\u6E21\u8131\u516D\u9053",
      boss_shikieiki: "\u4E50\u56ED\u7684\u6700\u9AD8\u88C1\u5224\u957F",
      //取自东方花映塚
      boss_nianshou: "\u7965\u4E91\u745E\u6C14",
      boss_nianshou_heti: "\u7965\u4E91\u745E\u6C14",
      boss_nianshou_jingjue: "\u65CB\u4E7E\u8F6C\u5764",
      boss_nianshou_renxing: "\u6012\u6267\u4E0D\u6270",
      boss_nianshou_baonu: "\u96F7\u55D4\u7535\u51FB",
      boss_nianshou_ruizhi: "\u6DF1\u601D\u8FDC\u8651",
      boss_huangyueying: "\u5947\u667A\u5973\u6770",
      boss_zhangchunhua: "\u51B7\u8840\u7687\u540E",
      boss_dongzhuo: "\u6743\u503E\u5929\u4E0B",
      boss_lvbu1: "\u6700\u5F3A\u795E\u8BDD",
      boss_lvbu2: "\u66B4\u6012\u6218\u795E",
      boss_lvbu3: "\u795E\u9B3C\u65E0\u524D",
      boss_zhouyu: "\u7EA2\u83B2\u4E1A\u706B",
      boss_pangtong: "\u94C1\u7D22\u8FDE\u821F",
      boss_zhugeliang: "\u89C2\u661F\u5524\u96E8",
      boss_zhangjiao: "\u9A71\u96F7\u7B56\u7535",
      boss_zuoci: "\u4ED9\u4EBA\u4E4B\u6012",
      boss_liubei: "\u5FA1\u9A7E\u4EB2\u5F81",
      boss_sunce: "\u6C5F\u4E1C\u767D\u677F",
      boss_caiwenji: "\u6708\u4E0B\u7435\u7436",
      boss_huatuo: "\u836F\u575B\u5723\u624B",
      boss_zhenji: "\u6D1B\u795E\u8D4B\u56FE",
      boss_diaochan: "\u4E00\u821E\u503E\u57CE",
      boss_guojia: "\u4E71\u4E16\u4E4B\u4E66",
      boss_yuji: "\u5984\u5883\u8D85\u51E1",
      boss_shuijing: "\u6B66\u5C06\u5217\u4F20",
      boss_luxun: "\u6B66\u5C06\u5217\u4F20",
      boss_sunshangxiang: "\u6B66\u5C06\u5217\u4F20",
      boss_satan: "\u5362\u5947\u83F2\u7F57",
      //取自意大利中世纪诗人但丁《神曲·地狱篇》，这个称号也就是堕天使路西法的别名
      boss_caocao: "\u9B4F\u6B66\u9738\u4E1A",
      boss_hundun: "\u63A9\u4E49\u9690\u8D3C",
      boss_qiongqi: "\u6BC1\u4FE1\u5E9F\u5FE0",
      boss_taowu: "\u50B2\u72E0\u660E\u5FB7",
      boss_taotie: "\u4FB5\u6B32\u5D07\u4F88",
      boss_zhuyin: "\u70DB\u7167\u4E5D\u5E7D",
      boss_xiangliu: "\u4E5D\u547D\u6BD2\u517D",
      boss_zhuyan: "\u5175\u71F9\u51F6\u517D",
      boss_bifang: "\u8854\u706B\u707E\u517D",
      boss_yingzhao: "\u60AC\u5703\u53F8\u517D",
      boss_qinglong: "\u5B5F\u7AE0\u795E\u541B",
      boss_mushengoumang: "\u6267\u67F3\u6625\u5B98",
      boss_shujing: "\u60D1\u5FC3\u751C\u6BD2",
      boss_taihao: "\u4E1C\u65B9\u5929\u5E1D",
      boss_zhuque: "\u9675\u5149\u795E\u541B",
      boss_huoshenzhurong: "\u7948\u5149\u590F\u5B98",
      boss_yanling: "\u6052\u53E4\u4E1A\u706B",
      boss_yandi: "\u5357\u65B9\u5929\u5E1D",
      boss_baihu: "\u76D1\u5175\u795E\u541B",
      boss_jinshenrushou: "\u6325\u65C4\u79CB\u5B98",
      boss_mingxingzhu: "\u6267\u77E9\u4E00\u6A11",
      boss_shaohao: "\u897F\u65B9\u5929\u5E1D",
      boss_xuanwu: "\u6267\u660E\u795E\u541B",
      boss_shuishengonggong: "\u632F\u6D9B\u51AC\u5B98",
      boss_shuishenxuanming: "\u535C\u5146\u51AC\u5B98",
      boss_zhuanxu: "\u5317\u65B9\u5929\u5E1D",
      //剑阁武将（这些武将就拿称号当武将名了）
      boss_liedixuande: "\u70C8\u5E1D\u7384\u5FB7",
      boss_gongshenyueying: "\u5DE5\u795E\u6708\u82F1",
      boss_tianhoukongming: "\u5929\u4FAF\u5B54\u660E",
      boss_yuhuoshiyuan: "\u6D74\u706B\u58EB\u5143",
      boss_qiaokuijunyi: "\u5DE7\u9B41\u5101\u4E42",
      boss_jiarenzidan: "\u4F73\u4EBA\u5B50\u4E39",
      boss_duanyuzhongda: "\u65AD\u72F1\u4EF2\u8FBE",
      boss_juechenmiaocai: "\u7EDD\u5C18\u5999\u624D",
      boss_jileibaihu: "\u673A\u96F7\u767D\u864E",
      boss_yunpingqinglong: "\u4E91\u5C4F\u9752\u9F99",
      boss_lingjiaxuanwu: "\u7075\u7532\u7384\u6B66",
      boss_chiyuzhuque: "\u70BD\u7FBD\u6731\u96C0",
      boss_fudibian: "\u7F1A\u5730\u72F4\u72B4",
      boss_tuntianchiwen: "\u541E\u5929\u87AD\u543B",
      boss_shihuosuanni: "\u98DF\u706B\u72FB\u730A",
      boss_lieshiyazi: "\u88C2\u77F3\u775A\u7726",
      boss_kumuyuanrang: "\u67AF\u76EE\u5143\u8BA9",
      boss_baijiwenyuan: "\u767E\u8BA1\u6587\u8FDC",
      boss_yihanyunchang: "\u7FCA\u6C49\u4E91\u957F",
      boss_fuweizilong: "\u6276\u5371\u5B50\u9F99"
    },
    skill: {
      boss_yingzhong: {
        getList(type2, outside) {
          let characters = [];
          if (type2 === "highHp") {
            characters = [];
          }
          if (outside) {
            game.filterPlayer2((cur) => {
              characters.removeArray(get.nameList(cur));
            });
          }
          return characters.randomSort();
        },
        trigger: {
          player: "phaseBegin"
        },
        filter(event2, player2, name) {
          return player2.phaseNumber === 1;
        },
        forced: true,
        async content(event2, trigger2, player2) {
          let num2 = 2, skills = [], characters = lib.skill.boss_yingzhong.getList();
          const func = (name) => {
            const ss = get.character(name, 3);
            if (ss.length) {
              skills.addArray(get.character(name, 3));
              return true;
            }
            return false;
          };
          for (const name of characters) {
            if (func(name)) {
              num2--;
            }
            if (!num2) {
              break;
            }
          }
          if (num2 && lib.rank) {
            for (const r of ["s", "ap", "a", "am"]) {
              if (!Array.isArray(lib.rank[r])) {
                continue;
              }
              const ss = lib.rank[r].randomSort();
              for (const name of ss) {
                if (func(name)) {
                  num2--;
                }
                if (!num2) {
                  break;
                }
              }
              if (!num2) {
                break;
              }
            }
          }
          if (skills.length) {
            await player2.addSkills(skills);
          }
        }
      },
      niaobaidaowenha_skill: {
        trigger: { player: "loseMaxHpAfter" },
        filter(event2, player2) {
          return game.hasPlayer((current) => current != player2) && event2.num > 0;
        },
        getIndex: (event2) => event2.num,
        async cost(event2, trigger2, player2) {
          event2.result = await player2.chooseTarget(get.prompt2(event2.skill), lib.filter.notMe).set("ai", (target2) => {
            const player3 = get.player();
            return get.attitude(player3, target2) / (target2.maxHp || 1);
          }).forResult();
        },
        async content(event2, trigger2, player2) {
          const {
            targets: [target2]
          } = event2;
          await target2.gainMaxHp();
          await target2.recover();
        }
      },
      goujiangdesidai_skill: {
        inherit: "kagari_zongsi",
        filter(event2, player2) {
          return !player2.hasSkill("kagari_zongsi") || player2.getStat("skill").kagari_zongsi;
        }
      },
      gubuzifeng_disable: {
        init(player2, skill) {
          if (!player2.storage[skill]) {
            player2.storage[skill] = [];
          }
        },
        onremove(player2, skill) {
          player2.enableSkill(skill);
          delete player2.storage[skill];
        },
        charlotte: true,
        locked: true,
        mark: true,
        intro: {
          content(storage, player2, skill) {
            var list = [];
            for (var i in player2.disabledSkills) {
              if (player2.disabledSkills[i].includes(skill)) {
                list.push(i);
              }
            }
            if (list.length) {
              var str = "\u5931\u6548\u6280\u80FD\uFF1A";
              for (var i = 0; i < list.length; i++) {
                if (lib.translate[list[i] + "_info"]) {
                  str += get.translation(list[i]) + "\u3001";
                }
              }
              return str.slice(0, str.length - 1);
            }
          }
        }
      },
      thedayibecomeagod: {
        trigger: { player: "die" },
        direct: true,
        filter(event2, player2) {
          return player2.group == "shen";
        },
        forceDie: true,
        skillAnimation: true,
        animationColor: "kami",
        content() {
          "step 0";
          player.chooseTarget(get.prompt2("thedayibecomeagod"), function(card, player2, target3) {
            return target3.isFriendOf(player2);
          }).set("forceDie", true).ai = function(target3) {
            return get.attitude(_status.event.player, target3);
          };
          "step 1";
          if (result.bool) {
            var target2 = result.targets[0];
            event.target = target2;
            player.logSkill("thedayibecomeagod", target2);
            if (target2.group != "shen") {
              target2.changeGroup("shen");
              game.log("\u6B64\u523B\uFF0C\u4FBF\u662F", target2, "\u6210\u4E3A\u795E\u660E\u4E4B\u65E5\uFF01");
              event.finish();
            } else {
              target2.turnOver(false);
            }
          } else {
            event.finish();
          }
          "step 2";
          if (target2.isDamaged()) {
            target2.recover(target2.maxHp - target2.hp);
          }
          "step 3";
          target2.drawTo(5);
        }
      },
      TheDayIBecomeAGod: {
        trigger: { player: "useCard1" },
        ruleSkill: true,
        popup: false,
        forced: true,
        prompt: "\u662F\u5426\u5C06\u6B64\u3010\u6740\u3011\u6539\u4E3A\u795E\u5C5E\u6027\uFF1F",
        filter(event2, player2) {
          return player2.group == "shen" && event2.card.name == "sha";
        },
        content() {
          game.log(trigger.card, "\u88AB\u6539\u4E3A\u795E\u5C5E\u6027");
          game.setNature(trigger.card, "kami");
        }
      },
      shanrangzhaoshu: {
        trigger: {
          global: ["gainEnd", "loseAsyncAfter"]
        },
        direct: true,
        filter(event2, player2) {
          let min = 0;
          if (!player2.hasSkill("shanrangzhaoshu", null, false)) {
            min += get.sgn(player2.getEquips("shanrangzhaoshu").length);
          }
          const bool = player2.countCards("he") > min;
          return game.hasPlayer((current) => {
            if (current == player2 || current == _status.currentPhase) {
              return false;
            }
            if (!bool && current.countCards("h") == 0) {
              return false;
            }
            const history = current.getHistory("gain")[0];
            if (!history) {
              return false;
            }
            if (event2.name == "gain") {
              return history == event2 && event2.getlx !== false;
            }
            return history.getParent() == event2;
          });
        },
        content() {
          "step 0";
          event.targets = game.filterPlayer(function(current) {
            if (current == player || current == _status.currentPhase) {
              return false;
            }
            const history = current.getHistory("gain")[0];
            if (!history) {
              return false;
            }
            if (trigger.name == "gain") {
              return history == trigger && trigger.getlx !== false;
            }
            return history.getParent() == trigger;
          }).sortBySeat(_status.currentPhase);
          "step 1";
          var target2 = event.targets.shift();
          event.target = target2;
          if (target2.isIn()) {
            var list = [];
            var min = 0;
            if (!player.hasSkill("shanrangzhaoshu", null, false)) {
              min += get.sgn(player.getEquips("shanrangzhaoshu").length);
            }
            if (player.countCards("he") > min) {
              list.push(`\u4EA4\u7ED9${get.translation(target2)}\u4E00\u5F20\u724C`);
            }
            if (target2.countCards("he") > 0) {
              list.push(`\u4EE4${get.translation(target2)}\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C`);
            }
            event.list = list;
            if (list.length == 0) {
              event.goto(4);
            } else if (list.length == 1) {
              event._result = { index: 0 };
            } else {
              player.chooseControl("cancel2").set("choiceList", list).set("prompt", get.prompt("shanrangzhaoshu", target2)).set("ai", function() {
                if (get.attitude(_status.event.player, _status.event.getParent().target) < 0) {
                  return 1;
                }
                return "cancel2";
              });
            }
          } else {
            event.goto(4);
          }
          "step 2";
          if (result.control == "cancel2") {
            event.goto(4);
            return;
          }
          player.logSkill("shanrangzhaoshu", target2);
          if (event.list[result.index][0] == "\u4EE4") {
            event.gainner = player;
            event.giver = target2;
            target2.chooseCard("he", true, `\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C`);
          } else {
            event.giver = player;
            event.gainner = target2;
            player.chooseCard("he", true, `\u4EA4\u7ED9${get.translation(target2)}\u4E00\u5F20\u724C`).set("filterCard", function(card, player2) {
              if (_status.event.ignoreCard) {
                return true;
              }
              var cards2 = player2.getEquips("shanrangzhaoshu");
              if (!cards2.includes(card)) {
                return true;
              }
              return cards2.some((cardx) => cardx != card && !ui.selected.cards.includes(cardx));
            }).set("ignoreCard", player.hasSkill("shanrangzhaoshu", null, false));
          }
          "step 3";
          if (result.cards && result.cards.length) {
            event.giver.give(result.cards, event.gainner);
          }
          "step 4";
          if (targets.length > 0) {
            event.goto(1);
          }
        }
      },
      lingsheji: {
        trigger: { player: "phaseUseEnd" },
        equipSkill: true,
        direct: true,
        content() {
          "step 0";
          var list = ["\u6478\u4E00\u5F20\u724C"];
          if (player.countCards("he") > 1) {
            list.push("\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u4E8E\u56DE\u5408\u7ED3\u675F\u540E\u83B7\u5F97\u4E4B");
          }
          player.chooseControl("cancel2").set("prompt", get.prompt("lingsheji")).set("choiceList", list).set("ai", function() {
            var player2 = _status.event.player;
            if (player2.countCards("e", function(card) {
              return card.name != "tengjia" && get.value(card) <= 0;
            })) {
              return 1;
            }
            if (!player2.needsToDiscard()) {
              return 0;
            }
            return 1;
          });
          "step 1";
          if (result.control == "cancel2") {
            event.finish();
            return;
          }
          player.logSkill("lingsheji");
          if (result.index == 0) {
            player.draw();
            event.finish();
          } else {
            player.chooseCard("he", true, function(card, player2) {
              return card != player2.getEquip(5);
            }).set("ai", function(card) {
              if (get.position(card) == "e" && get.value(card) <= 0) {
                return 10;
              }
              return (get.position(card) == "h" ? 2 : 1) * -get.value(card);
            });
          }
          "step 2";
          player.addSkill("lingsheji2");
          player.lose(result.cards, ui.special, "toStorage");
          player.markAuto("lingsheji2", result.cards);
        }
      },
      lingsheji2: {
        trigger: { player: "phaseEnd" },
        equipSkill: true,
        forced: true,
        popup: false,
        content() {
          player.gain(player.getStorage("lingsheji2"), "gain2", "log");
          player.storage.lingsheji2.length = 0;
          player.removeSkill("lingsheji2");
        },
        intro: { content: "cards" }
      },
      noda_axe: {
        trigger: { player: "useCardToPlayered" },
        equipSkill: true,
        direct: true,
        filter(event2, player2) {
          return player2.isPhaseUsing() && player2 != event2.target && event2.targets.length == 1 && player2.countCards("he") > 2;
        },
        content() {
          "step 0";
          player.chooseToDiscard("he", get.prompt("noda_axe", trigger.target), 2, "\u5F03\u7F6E\u4E24\u5F20\u724C\uFF0C\u4EE4" + get.translation(trigger.target) + "\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u724C\u4E14\u9632\u5177\u6280\u80FD\u65E0\u6548\u3002", function(card, player2) {
            return card != player2.getEquip(1);
          }).set("logSkill", ["noda_axe", trigger.target]).set(
            "goon",
            (function(event2, player2) {
              if (player2.hasSkill("noda_axe2")) {
                return false;
              }
              if (event2.getParent().excluded.includes(player2)) {
                return false;
              }
              if (get.attitude(event2.player, player2) > 0) {
                return false;
              }
              if (get.type(event2.card) == "trick" && event2.player.hasWuxie()) {
                return true;
              }
              if (get.tag(event2.card, "respondSha")) {
                if (!player2.hasSha()) {
                  return false;
                }
                return true;
              } else if (get.tag(event2.card, "respondShan")) {
                if (!player2.hasShan()) {
                  return false;
                }
                return true;
              }
              return false;
            })(trigger, trigger.target)
          ).set("ai", function(card) {
            if (_status.event.goon) {
              return 7.5 - get.value(card);
            }
            return 0;
          });
          "step 1";
          if (result.bool) {
            trigger.target.addTempSkill("noda_axe2");
          }
        }
      },
      noda_axe2: {
        equipSkill: true,
        mod: {
          cardEnabled() {
            return false;
          },
          cardSavable() {
            return false;
          },
          cardRespondable() {
            return false;
          }
        },
        mark: true,
        intro: {
          content: "\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u724C\u4E14\u9632\u5177\u6280\u80FD\u65E0\u6548\u76F4\u5230\u56DE\u5408\u7ED3\u675F"
        },
        ai: { unequip2: true }
      },
      iwasawa_crowbow: {
        equipSkill: true,
        trigger: {
          player: "loseAfter",
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        direct: true,
        filter(event2, player2) {
          var evt = event2.getl(player2);
          return evt && evt.hs && evt.hs.length > 1 && player2.isPhaseUsing();
        },
        content() {
          "step 0";
          var evt = trigger.getl(player);
          event.num = evt.hs.length;
          player.chooseTarget(get.prompt("iwasawa_crowbow"), "\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684" + get.cnNumber(event.num) + "\u5F20\u724C", function(card, player2, target3) {
            return player2 != target3 && target3.countDiscardableCards(player2, "he") > 0;
          }).set("ai", function(target3) {
            var att = get.attitude(_status.event.player, target3);
            if (target3.countDiscardableCards(_status.event.player, "he") >= _status.event.getParent().num) {
              att = att * 2;
            }
            return -att;
          });
          "step 1";
          if (result.bool) {
            var target2 = result.targets[0];
            player.logSkill("iwasawa_crowbow", target2);
            player.discardPlayerCard(target2, "he", true, num);
          }
        }
      },
      boss_panguan: {
        audio: true,
        mod: {
          targetEnabled(card) {
            if (get.type(card) == "delay") {
              return false;
            }
          }
        }
      },
      boss_juhun: {
        audio: true,
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        content() {
          var list = game.filterPlayer(function(current) {
            return current != player;
          });
          if (list.length) {
            var target2 = list.randomGet();
            player.line(target2);
            target2[["turnOver", "link"].randomGet()]();
          }
        }
      },
      boss_wangxiang: {
        audio: true,
        trigger: { player: "die" },
        forced: true,
        forceDie: true,
        content() {
          game.countPlayer(function(current) {
            if (current != player && current.countCards("e")) {
              player.line(current);
              current.discard(current.getCards("e"));
            }
          });
        }
      },
      boss_xhuanren: {
        nobracket: true,
        global: "boss_xhuanren2"
      },
      boss_xhuanren2: {
        trigger: { player: "dieBegin" },
        forced: true,
        priority: -10,
        fixed: true,
        globalFixed: true,
        charlotte: true,
        silent: true,
        popup: false,
        filter(event2, player2) {
          if (lib.config.mode != "boss") {
            return false;
          }
          if (_status.shidianyanluo_level == void 0) {
            return false;
          }
          return player2 == game.boss;
        },
        content() {
          var next = game.createEvent("shidianyanluo_huanren", false, trigger.getParent());
          next.player = player;
          next.forceDie = true;
          next.setContent(lib.skill.boss_xhuanren2.contentx);
        },
        contentx() {
          "step 0";
          game.delay();
          "step 1";
          var list = [["boss_chujiangwang", "boss_songdiwang", "boss_wuguanwang", "boss_yanluowang"], ["boss_bianchengwang", "boss_taishanwang", "boss_dushiwang", "boss_pingdengwang"], ["boss_zhuanlunwang"]][_status.shidianyanluo_level];
          if (list.length == 1) {
            event._result = { control: list[0] };
          } else {
            player.chooseControl(list).set("prompt", "\u8BF7\u9009\u62E9\u4E0B\u4E00\u4E2A\u51FA\u6218\u7684\u89D2\u8272").set("forceDie", true).ai = function() {
              return list.randomGet();
            };
          }
          "step 2";
          _status.shidianyanluo_level++;
          game.changeBoss(result.control);
        }
      },
      boss_newhuanren: {
        nobracket: true,
        global: "boss_newhuanren2",
        trigger: { global: "gameStart" },
        popup: false,
        forced: true,
        superCharlotte: true,
        charlotte: true,
        fixed: true,
        content() {
          if (get.mode() != "boss") {
            return;
          }
          if (!_status.shidianyanluo_mengpo && Math.random() <= 0.4) {
            if (game.me != game.boss) {
              game.boss.changeSeat(6);
            } else {
              game.boss.nextSeat.changeSeat(3);
              game.boss.previousSeat.changeSeat(5);
            }
            var fellow = game.addFellow(game.me == game.boss ? 1 : 7, "boss_mengpo", "zoominanim");
            if (_status.shidianyanluo_level != 0) {
              fellow.directgain(get.cards(4));
            }
            fellow.side = true;
            fellow.identity = "zhong";
            fellow.setIdentity("zhong");
            game.addVideo("setIdentity", fellow, "zhong");
            _status.shidianyanluo_mengpo = true;
          }
          var list = ["luxun", "re_luxun", "zhangchunhua", "zuoci", "re_zuoci", "re_yuji", "xin_yuji", "jiangfei", "kongrong"];
          game.countPlayer(function(current) {
            if (current != game.boss) {
              for (var i = 0; i < list.length; i++) {
                if (current.name == list[i] || current.name2 == list[i]) {
                  current.init(["sunce", "re_sunce", "shen_sunce", "sb_sunce"].randomGet());
                }
              }
            }
          });
        }
      },
      boss_newhuanren2: {
        trigger: { global: ["die"] },
        forced: true,
        priority: -10,
        fixed: true,
        globalFixed: true,
        charlotte: true,
        silent: true,
        popup: false,
        forceDie: true,
        filter(event2, player2) {
          if (lib.config.mode != "boss") {
            return false;
          }
          if (_status.shidianyanluo_level == void 0) {
            return false;
          }
          return player2 == game.boss && event2.player == player2;
        },
        content() {
          var next = game.createEvent("shidianyanluo_huanren", false, trigger.getParent());
          next.player = player;
          next.forceDie = true;
          next.setContent(lib.skill.boss_newhuanren2.contentx);
        },
        contentx() {
          "step 0";
          game.delay();
          var list = game.filterPlayer();
          for (var x = 0; x < list.length; x++) {
            list[x].removeSkill("diaohulishan");
            list[x].removeSkill("guogong2");
          }
          var list = game.boss.getEnemies();
          for (var x = 0; x < list.length; x++) {
            list[x].removeSkill("boss_wangshi2");
          }
          "step 1";
          var list = [["boss_chujiangwang", "boss_songdiwang", "boss_wuguanwang", "boss_yanluowang"], ["boss_bianchengwang", "boss_taishanwang", "boss_dushiwang", "boss_pingdengwang"], ["boss_zhuanlunwang"]][_status.shidianyanluo_level];
          if (game.phaseNumber <= 50 && _status.shidianyanluo_level == 2 && _status.shidianyanluo_mengpodie == true) {
            list = ["boss_dizangwang"];
          }
          if (_status.shidianyanluo_level == 2 && game.boss.getEnemies().map((cur) => {
            const names = get.nameList(cur);
            for (let name of names) {
              if (lib.rank.s.includes(name) || lib.rank.ap.includes(name) || lib.rank.a.includes(name) || lib.rank.am.includes(name)) {
                return name;
              }
            }
            return false;
          }).reduce((val, name) => {
            if (lib.rank.s.includes(name)) {
              return val + 1;
            }
            if (lib.rank.ap.includes(name)) {
              return val + 0.36;
            }
            if (lib.rank.a.includes(name)) {
              return val + 0.13;
            }
            if (lib.rank.am.includes(name)) {
              return val + 0.05;
            }
          }, 0) > Math.random()) {
            list = ["boss_shikieiki"];
          }
          if (list.length == 1) {
            event._result = { control: list[0] };
          } else {
            player.chooseControl(list).set("forceDie", true).set("choice", list.randomGet()).set("ai", function() {
              return _status.event.choice;
            }).prompt = "\u9009\u62E9\u4E0B\u4E00\u4E2A\u767B\u573A\u7684\u6B66\u5C06";
          }
          "step 2";
          _status.shidianyanluo_level++;
          game.changeBoss(result.control);
          if (result.control == "boss_dizangwang") {
            game.boss.draw(3);
          }
          var level = _status.shidianyanluo_level;
          if (!_status.shidianyanluo_mengpo) {
            if (Math.random() <= 0.5 || level == 2) {
              if (game.me != game.boss) {
                game.boss.changeSeat(6);
              } else {
                game.boss.nextSeat.changeSeat(3);
                game.boss.previousSeat.changeSeat(5);
              }
              var fellow = game.addFellow(game.me == game.boss ? 1 : 7, "boss_mengpo", "zoominanim");
              if (_status.shidianyanluo_level != 0) {
                fellow.directgain(get.cards(4));
              }
              fellow.side = true;
              fellow.identity = "zhong";
              fellow.setIdentity("zhong");
              game.addVideo("setIdentity", fellow, "zhong");
              _status.shidianyanluo_mengpo = true;
            }
          } else {
            game.countPlayer2(function(current) {
              if (current.name == "boss_mengpo") {
                current.removed = true;
                current.classList.add("dead");
                current.remove();
                game.players.remove(current);
              }
            });
          }
          game.phaseLoop(game.boss);
        }
      },
      boss_bingfeng: {
        audio: true,
        trigger: { player: "die" },
        forceDie: true,
        forced: true,
        filter(event2) {
          return event2.source && !event2.source.isTurnedOver();
        },
        logTarget: "source",
        content() {
          trigger.source.turnOver();
        }
      },
      boss_chujiangwang_weimu: { audio: true },
      boss_chujiangwang_fankui: { audio: true },
      boss_heisheng: {
        audio: true,
        trigger: { player: "die" },
        forceDie: true,
        forced: true,
        content() {
          player.line(game.players.slice(0));
          game.countPlayer(function(current) {
            if (current != player) {
              current.link();
            }
          });
        }
      },
      boss_shengfu: {
        audio: true,
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        popup: false,
        content() {
          var list = [];
          game.countPlayer(function(current2) {
            if (current2 == player) {
              return;
            }
            var es = current2.getCards("e", { subtype: ["equip3", "equip4", "equip6"] });
            if (es.length) {
              list.push([current2, es]);
            }
          });
          if (list.length) {
            player.logSkill("boss_heisheng");
            var current = list.randomGet();
            player.line(current[0]);
            current[0].discard(current[1].randomGet());
          }
        }
      },
      boss_songdiwang_enyuan: { audio: true },
      boss_zhiwang: {
        audio: true,
        derivation: "boss_zhiwang_planetarian",
        trigger: { global: "gainEnd" },
        filter(event2, player2) {
          return event2.player != player2 && !(event2.getParent().name == "draw" && event2.getParent(2).name == "phaseDraw") && event2.player.countCards("h");
        },
        forced: true,
        logTarget: "player",
        content() {
          var evt = trigger.getParent("boss_zhiwang");
          if (evt && evt.name == "boss_zhiwang") {
            trigger.player.uninit();
            trigger.player.init("sunce");
          }
          var hs = trigger.player.getCards("h");
          if (hs.length) {
            trigger.player.discard(hs.randomGet());
          }
        },
        subSkill: { planetarian: {} }
      },
      boss_gongzheng: {
        audio: true,
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        filter(event2, player2) {
          return player2.countCards("j") > 0;
        },
        content() {
          player.discard(player.getCards("j").randomGet());
        }
      },
      boss_xuechi: {
        audio: true,
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        content() {
          var list = game.players.slice(0);
          list.remove(player);
          var target2 = list.randomGet();
          player.line(target2);
          target2.loseHp(2);
        }
      },
      boss_tiemian: {
        inherit: "renwang_skill",
        init(player2, skill) {
          player2.addExtraEquip(skill, "renwang", true, (player3) => !player3.getEquips(2).length && lib.card.renwang);
        },
        onremove(player2, skill) {
          player2.removeExtraEquip(skill);
        },
        priority: -0.3,
        equipSkill: false,
        filter(event2, player2) {
          if (!player2.hasEmptySlot(2)) {
            return false;
          }
          return lib.skill.renwang_skill.filter.apply(this, arguments);
        }
      },
      boss_zhadao: {
        inherit: "qinggang_skill",
        equipSkill: false
      },
      boss_zhuxin: {
        audio: true,
        trigger: { player: "die" },
        forceDie: true,
        forced: true,
        content() {
          "step 0";
          player.chooseTarget("\u3010\u8BDB\u5FC3\u3011\uFF1A\u8BF7\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u4EE4\u5176\u53D7\u52302\u70B9\u4F24\u5BB3\u3002", function(card, player2, target3) {
            return target3 != player2 && !game.hasPlayer(function(current) {
              return current != player2 && current != target3 && current.hp < target3.hp;
            });
          }).set("forceDie", true).ai = function(target3) {
            return -get.attitude(_status.event.player, target3);
          };
          "step 1";
          if (result.bool) {
            var target2 = result.targets[0];
            player.line(target2);
            target2.damage(2);
          }
        }
      },
      boss_leizhou: {
        audio: true,
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        content() {
          var list = game.players.slice(0);
          list.remove(player);
          if (list.length) {
            var target2 = list.randomGet();
            player.line(target2);
            target2.damage("thunder");
          }
        }
      },
      boss_leifu: {
        audio: true,
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        content() {
          var list = game.players.slice(0);
          list.remove(player);
          if (list.length) {
            var target2 = list.randomGet();
            player.line(target2);
            target2.link();
          }
        }
      },
      boss_leizhu: {
        audio: true,
        trigger: { player: "die" },
        forceDie: true,
        forced: true,
        content() {
          var list = game.players.slice(0);
          list.remove(player);
          if (list.length) {
            list.sort(lib.sort.seat);
            player.line(list);
            for (var i = 0; i < list.length; i++) {
              list[i].damage("thunder");
            }
          }
        }
      },
      boss_fudu: {
        audio: true,
        trigger: { global: "useCard" },
        forced: true,
        filter(event2, player2) {
          return event2.card.name == "tao" && event2.player != player2 && game.players.length > 2;
        },
        content() {
          var list = game.players.slice(0);
          list.remove(player);
          list.remove(trigger.player);
          var target2 = list.randomGet();
          player.line(target2);
          target2.loseHp();
        }
      },
      boss_kujiu: {
        audio: true,
        trigger: { global: "phaseZhunbeiBegin" },
        forced: true,
        filter(event2, player2) {
          return event2.player != player2;
        },
        logTarget: "player",
        content() {
          "step 0";
          trigger.player.loseHp();
          "step 1";
          trigger.player.useCard({ name: "jiu" }, trigger.player);
        }
      },
      boss_renao: {
        audio: true,
        trigger: { player: "die" },
        forceDie: true,
        forced: true,
        content() {
          var list = game.players.slice(0);
          list.remove(player);
          if (list.length) {
            var target2 = list.randomGet();
            player.line(target2);
            target2.damage(3, "fire");
          }
        }
      },
      boss_remen: {
        trigger: { target: ["useCardToBefore"] },
        forced: true,
        priority: 6,
        audio: true,
        filter(event2, player2) {
          if (!player2.hasEmptySlot("equip2")) {
            return false;
          }
          if (event2.card.name == "nanman") {
            return true;
          }
          if (event2.card.name == "wanjian") {
            return true;
          }
          return event2.card.name == "sha" && !game.hasNature(event2.card);
        },
        content() {
          trigger.cancel();
        },
        ai: {
          effect: {
            target(card, player2, target2, current) {
              if (!target2.hasEmptySlot("equip2")) {
                return;
              }
              if (card.name == "nanman" || card.name == "wanjian") {
                return "zeroplayertarget";
              }
              if (card.name == "sha") {
                var equip1 = player2.getEquip(1);
                if (equip1 && equip1.name == "zhuque") {
                  return 1.9;
                }
                if (!game.hasNature(card)) {
                  return "zeroplayertarget";
                }
              }
            }
          }
        }
      },
      boss_zhifen: {
        audio: true,
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        content() {
          "step 0";
          var list = game.filterPlayer();
          list.remove(player);
          if (list.length) {
            var target2 = list.randomGet();
            player.line(target2);
            event.target = target2;
            if (target2.countGainableCards(player, "h")) {
              player.gainPlayerCard(target2, "h", true);
            }
          } else {
            event.finish();
          }
          "step 1";
          target2.damage("fire");
        }
      },
      boss_huoxing: {
        audio: true,
        trigger: { player: "die" },
        forceDie: true,
        forced: true,
        content() {
          var list = game.players.slice(0);
          list.remove(player);
          if (list.length) {
            list.sort(lib.sort.seat);
            player.line(list);
            for (var i = 0; i < list.length; i++) {
              list[i].damage("fire");
            }
          }
        }
      },
      boss_suozu: {
        audio: true,
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        content() {
          var list = game.players.slice(0);
          list.remove(player);
          if (list.length) {
            list.sort(lib.sort.seat);
            player.line(list);
            for (var i = 0; i < list.length; i++) {
              list[i].link();
            }
          }
        }
      },
      boss_abi: {
        audio: true,
        trigger: { player: "damageEnd" },
        forced: true,
        filter(event2) {
          return event2.source != void 0;
        },
        logTarget: "source",
        content() {
          trigger.source.damage().nature = ["fire", "thunder"].randomGet();
        }
      },
      boss_pingdeng: {
        audio: true,
        trigger: { player: "die" },
        forceDie: true,
        forced: true,
        content() {
          "step 0";
          var list = game.filterPlayer(function(current) {
            return current != player && !game.hasPlayer(function(current2) {
              return current2.hp > current.hp;
            });
          });
          if (list.length) {
            var target2 = list.randomGet();
            player.line(target2);
            target2.damage(2).nature = lib.linked.randomGet();
          } else {
            event.finish();
          }
          "step 1";
          var list = game.filterPlayer(function(current) {
            return current != player && !game.hasPlayer(function(current2) {
              return current2.hp > current.hp;
            });
          });
          if (list.length) {
            var target2 = list.randomGet();
            player.line(target2);
            target2.damage().nature = lib.linked.randomGet();
          }
        }
      },
      boss_lunhui: {
        audio: true,
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        filter(event2, player2) {
          return player2.hp <= 2 && game.hasPlayer(function(current) {
            return current != player2 && current.hp > 2;
          });
        },
        content() {
          var list = game.filterPlayer(function(current) {
            return current != player && current.hp > 2;
          });
          if (list.length) {
            var target2 = list.randomGet();
            player.line(target2);
            var hp1 = player.hp;
            var hp2 = target2.hp;
            player.hp = Math.min(player.maxHp, hp2);
            target2.hp = Math.min(target2.maxHp, hp1);
            player.update();
            target2.update();
            game.log(player, "\u548C", target2, "\u4EA4\u6362\u4E86\u4F53\u529B\u503C");
          }
        }
      },
      boss_wangsheng: {
        audio: true,
        trigger: { player: "phaseUseBegin" },
        forced: true,
        content() {
          var name = ["nanman", "wanjian"].randomGet();
          player.useCard(
            { name },
            game.filterPlayer(function(current) {
              return player.canUse({ name }, current);
            }),
            "noai"
          );
        }
      },
      boss_zlfanshi: {
        audio: true,
        trigger: { player: "damageEnd" },
        forced: true,
        content() {
          if (player.hasSkill("boss_zlfanshi_terra")) {
            var list = game.players.slice(0);
            list.remove(player);
            if (list.length) {
              var target2 = list.randomGet();
              player.line(target2);
              target2.damage();
            }
          } else {
            player.addTempSkill("boss_zlfanshi_terra");
          }
        }
      },
      boss_zlfanshi_terra: { charlotte: true },
      //孟婆:
      boss_shiyou: {
        audio: true,
        trigger: { global: "loseAfter" },
        filter(event2, player2) {
          var evt = event2.getParent(3);
          return event2.type == "discard" && evt.name == "phaseDiscard" && evt.player == event2.player && evt.player != player2 && event2.cards2 && event2.cards2.filterInD("d").length > 0;
        },
        content() {
          "step 0";
          event.cards = trigger.cards2.filterInD("d");
          "step 1";
          var next = player.chooseCardButton(get.prompt("boss_shiyou"), event.cards, [1, event.cards.length]).set("ai", function(button) {
            return get.value(button.link, player);
          }).set("filterButton", function(button) {
            for (var i = 0; i < ui.selected.buttons.length; i++) {
              if (get.suit(ui.selected.buttons[i].link) == get.suit(button.link)) {
                return false;
              }
            }
            return true;
          });
          "step 2";
          if (result.bool) {
            player.gain(result.links, "gain2", "log");
          }
        }
      },
      boss_wangshi: {
        trigger: { global: "phaseZhunbeiBegin" },
        forced: true,
        audio: true,
        filter(event2, player2) {
          if (player2.getEnemies().includes(event2.player)) {
            return true;
          }
          return false;
        },
        logTarget: "player",
        content() {
          var list = ["basic", "trick", "equip"].randomGet();
          trigger.player.addTempSkill("boss_wangshi2");
          trigger.player.storage.boss_wangshi2 = [list];
          game.log(trigger.player, "\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA", list, "\u724C");
          trigger.player.markSkill("boss_wangshi2");
        }
      },
      boss_wangshi2: {
        unique: true,
        charlotte: true,
        intro: {
          content(storage) {
            return "\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA" + get.translation(storage) + "\u724C";
          }
        },
        init(player2, skill) {
          if (!player2.storage[skill]) {
            player2.storage[skill] = [];
          }
        },
        //mark:true,
        onremove: true,
        mod: {
          cardEnabled2(card, player2) {
            if (player2.storage.boss_wangshi2.includes(get.type(card, "trick"))) {
              return false;
            }
          }
        }
      },
      boss_mengpohuihun1: {
        mode: ["boss"],
        trigger: {
          player: "loseEnd",
          global: "cardsDiscardEnd"
        },
        filter(event2, player2) {
          for (var i = 0; i < event2.cards.length; i++) {
            if (event2.cards[i].name == "boss_mengpohuihun" && get.position(event2.cards[i], true) == "d") {
              return true;
            }
          }
          return false;
        },
        forced: true,
        popup: false,
        content() {
          var cards2 = [];
          for (var i = 0; i < trigger.cards.length; i++) {
            if (trigger.cards[i].name == "boss_mengpohuihun" && get.position(trigger.cards[i]) == "d") {
              cards2.push(trigger.cards[i]);
            }
          }
          if (cards2.length) {
            game.cardsGotoSpecial(cards2);
            game.log(cards2, "\u5DF2\u88AB\u79FB\u51FA\u6E38\u620F");
            player.popup("\u56DE\u9B42");
          }
        }
      },
      boss_wanghun: {
        audio: true,
        forced: true,
        trigger: { player: "die" },
        forceDie: true,
        content() {
          _status.shidianyanluo_mengpodie = true;
          var list = player.getEnemies();
          if (list.length > 0) {
            for (var x = 0; x < list.length; x++) {
              list[x].removeSkill("boss_wangshi2");
            }
            var ran1 = list.randomGet();
            list.remove(ran1);
            var skills1 = ran1.getSkills(true, false);
            if (skills1.length) {
              for (var i = 0; i < skills1.length; i++) {
                if (get.skills[i] || lib.skill[skills1[i]].charlotte || !lib.translate[skills1[i] + "_info"] || lib.skill[skills1[i]].zhuSkill == true) {
                  skills1.splice(i--, 1);
                }
              }
              if (skills1.length > 0) {
                skills1 = skills1.randomGet();
                ran1.disableSkill("boss_wanghun", skills1);
                game.log(ran1, "\u5931\u53BB\u4E86", skills1);
              } else {
                game.log(ran1, "\u6CA1\u6709\u6280\u80FD\u53EF\u5931\u53BB");
              }
            }
            if (list.length > 0) {
              var ran2 = list.randomGet();
              list.remove(ran2);
              var skills2 = ran2.getSkills(true, false);
              if (skills2.length) {
                for (var i = 0; i < skills2.length; i++) {
                  if (get.skills[i] || lib.skill[skills2[i]].charlotte || !lib.translate[skills2[i] + "_info"] || lib.skill[skills2[i]].zhuSkill == true) {
                    skills2.splice(i--, 1);
                  }
                }
                if (skills2.length > 0) {
                  skills2 = skills2.randomGet();
                  ran2.disableSkill("boss_wanghun", skills2);
                  game.log(ran2, "\u5931\u53BB\u4E86", skills2);
                } else {
                  game.log(ran2, "\u6CA1\u6709\u6280\u80FD\u53EF\u5931\u53BB");
                }
              }
            }
            if (get.mode() == "boss") {
              var card1 = game.createCard("boss_mengpohuihun", "heart", 3, null);
              var card2 = game.createCard("boss_mengpohuihun", "club", 4, null);
              var a = [];
              if (ui.cardPile.childElementCount < 3) {
                game.boss.getCards(4);
              }
              for (var i = 0; i < ui.cardPile.childElementCount; i++) {
                a.push(i);
              }
              ui.cardPile.insertBefore(card1, ui.cardPile.childNodes[a.randomGet()]);
              a.push(a.length);
              ui.cardPile.insertBefore(card2, ui.cardPile.childNodes[a.randomGet()]);
              game.log("\u724C\u5806\u4E2D\u6DFB\u52A0\u4E86", card1, card2);
              game.updateRoundNumber();
            }
          }
        }
      },
      //地藏王:
      boss_bufo: {
        audio: true,
        forced: true,
        trigger: {
          player: ["damageBegin4", "phaseZhunbeiBegin"]
        },
        filter(event2, player2, name) {
          if (name == "damageBegin4") {
            return event2.num && event2.num > 1;
          }
          return game.hasPlayer(function(target2) {
            return player2 != target2 && get.distance(player2, target2) <= 1;
          });
        },
        content() {
          var name = event.triggername;
          if (name == "damageBegin4") {
            trigger.num--;
          } else {
            game.countPlayer(function(target2) {
              if (player != target2 && get.distance(player, target2) <= 1) {
                target2.damage(1, player, "fire");
              }
            });
          }
        }
      },
      boss_wuliang: {
        forced: true,
        audio: true,
        trigger: {
          global: "gameDrawAfter",
          player: ["phaseZhunbeiBegin", "phaseJieshuBegin", "enterGame"]
        },
        filter(event2, player2, name) {
          if (name == "gameDrawAfter" || name == "enterGame") {
            return true;
          } else if (name == "phaseZhunbeiBegin") {
            return player2.hp < 3;
          }
          return true;
        },
        content() {
          var name = event.triggername;
          if (name == "phaseZhunbeiBegin") {
            player.recover(3 - player.hp);
          } else {
            player.draw(name == "gameDrawAfter" || name == "enterGame" ? 3 : 2);
          }
        }
      },
      boss_dayuan: {
        trigger: {
          global: "judge"
        },
        audio: true,
        direct: true,
        lastDo: true,
        content() {
          "step 0";
          var card = trigger.player.judging[0];
          var judge0 = trigger.judge(card);
          var judge1 = 0;
          var choice = "cancel2";
          event.suitchoice = "cancel2";
          var attitude = get.attitude(player, trigger.player);
          var list = [];
          event.suitx = ["heart", "diamond", "club", "spade"];
          for (var x = 0; x < 4; x++) {
            for (var i = 1; i < 14; i++) {
              list.add(i);
              var judge2 = (trigger.judge({
                name: get.name(card),
                suit: event.suitx[x],
                number: i,
                nature: get.nature(card)
              }) - judge0) * attitude;
              if (judge2 > judge1) {
                choice = i;
                event.suitchoice = event.suitx[x];
                judge1 = judge2;
              }
            }
          }
          list.push("cancel2");
          event.suitx.push("cancel2");
          player.chooseControl(list).set("ai", function() {
            return _status.event.choice;
          }).set("choice", choice).prompt = get.prompt2(event.name);
          "step 1";
          if (result.control != "cancel2") {
            if (!event.logged) {
              event.logged = true;
              player.logSkill(event.name, trigger.player);
            }
            game.log(trigger.player, "\u5224\u5B9A\u7ED3\u679C\u70B9\u6570\u4E3A", "#g" + result.control);
            player.popup(result.control, "fire");
            if (!trigger.fixedResult) {
              trigger.fixedResult = {};
            }
            trigger.fixedResult.number = result.control;
          }
          player.chooseControl(event.suitx).set("ai", function() {
            return _status.event.choice;
          }).set("choice", event.suitchoice).prompt = get.prompt2(event.name);
          "step 2";
          if (result.control != "cancel2") {
            if (!event.logged) {
              event.logged = true;
              player.logSkill(event.name, trigger.player);
            }
            game.log(trigger.player, "\u5224\u5B9A\u7ED3\u679C\u82B1\u8272\u4E3A", "#g" + result.control);
            player.popup(result.control, "fire");
            if (!trigger.fixedResult) {
              trigger.fixedResult = {};
            }
            trigger.fixedResult.suit = result.control;
            if (result.control == "club" || result.control == "spade") {
              trigger.fixedResult.color = "black";
            } else if (result.control == "heart" || result.control == "diamond") {
              trigger.fixedResult.color = "red";
            }
          }
        }
      },
      boss_diting: {
        audio: true,
        mod: {
          globalFrom(from, to, distance) {
            return distance - 1;
          },
          globalTo(from, to, distance) {
            return distance + 1;
          }
        },
        enable: "phaseUse",
        position: "h",
        filter(event2, player2) {
          return player2.countCards("he", { subtype: ["equip3", "equip4", "equip6"] }) > 0;
        },
        filterCard(card) {
          return get.subtype(card) == "equip3" || get.subtype(card) == "equip4" || get.subtype(card) == "equip6";
        },
        check(card) {
          if (_status.event.player.isDisabled(get.subtype(card))) {
            return 5;
          }
          return 3 - get.value(card);
        },
        content() {
          player.draw();
        },
        discard: false,
        visible: true,
        loseTo: "discardPile",
        prompt: "\u5C06\u4E00\u5F20\u5750\u9A91\u724C\u7F6E\u5165\u5F03\u724C\u5806\u5E76\u6478\u4E00\u5F20\u724C",
        delay: 0.5,
        prepare(cards2, player2) {
          player2.$throw(cards2, 1e3);
          game.log(player2, "\u5C06", cards2, "\u7F6E\u5165\u4E86\u5F03\u724C\u5806");
        },
        ai: {
          order: 10,
          result: {
            player: 1
          }
        },
        group: "boss_diting_init",
        subSkill: {
          init: {
            trigger: {
              global: "gameStart",
              player: "enterGame"
            },
            forced: true,
            filter(event2, player2) {
              return player2.hasEnabledSlot(3) || player2.hasEnabledSlot(4);
            },
            content() {
              var disables = [];
              for (var i = 3; i <= 4; i++) {
                for (var j = 0; j < player.countEnabledSlot(i); j++) {
                  disables.push(i);
                }
              }
              if (disables.length > 0) {
                player.disableEquip(disables);
              }
            }
          }
        }
      },
      /*
      		"boss_sdyl_level":{
      			trigger:{global:'gameStart'},
      			forced:true,
      			superCharlotte:true,
      			charlotte:true,
      			fixed:true,
      			content:function(){},
      			contentplayer:function(player){
      				var list=[1,2,3,4,5];
      				var list2=["boss_sdyl_playerlevel1","boss_sdyl_playerlevel2","boss_sdyl_playerlevel3","boss_sdyl_playerlevel4","boss_sdyl_playerlevel5"];
      				player.removeAdditionalSkill('boss_sdyl_level');
      				var num=list.randomGet();
      				player.storage.boss_sdyl_level=num;
      				var list3=list2.concat();
      				list3.length=num;
      				player.addAdditionalSkill('boss_sdyl_level',list3);
      				game.log(player,'的等阶为',num);
      				if(num>1){
      					var a=function(card){
      						return get.type(card)=='equip';
      					};
      					for(var i=0;i<ui.cardPile.childNodes.length;i++){
      						if(a(ui.cardPile.childNodes[i])){
      							player.chooseUseTarget(ui.cardPile.childNodes[i],'noanimate','nopopup',true);
      							ui.cardPile.removeChild(ui.cardPile.childNodes[i]);
      							player.update();
      							game.delay(2);
      							break;
      						}
      					}
      				}
      			},
      			contentboss:function(boss){
      				var list=[1,2,3,4,5];
      				var list2=["boss_sdyl_bosslevel1","boss_sdyl_bosslevel2","boss_sdyl_bosslevel3","boss_sdyl_bosslevel4","boss_sdyl_bosslevel5"];
      				boss.removeAdditionalSkill('boss_sdyl_level');
      				var num=list.randomGet();
      				boss.storage.boss_sdyl_level=num;
      				var list3=list2.concat();
      				list3.length=num;
      				boss.addAdditionalSkill('boss_sdyl_level',list3);
      				game.log(boss,'的等阶为',num);
      				if(num>1){
      					var a=function(card){
      						return get.type(card)=='equip';
      					};
      					for(var i=0;i<ui.cardPile.childNodes.length;i++){
      						if(a(ui.cardPile.childNodes[i])){
      							boss.chooseUseTarget(ui.cardPile.childNodes[i],'noanimate','nopopup',true);
      							ui.cardPile.removeChild(ui.cardPile.childNodes[i]);
      							boss.update();
      							game.delay(2);
      							break;
      						}
      					}
      				}
      			},
      		},
      		"boss_sdyl_playerlevel1":{
      			fixed:true,
      			globalFixed:true,
      			charlotte:true,
      			silent:true,
      			popup:false,
      			forced:true,
      		},
      		"boss_sdyl_playerlevel3":{
      			fixed:true,
      			globalFixed:true,
      			charlotte:true,
      			silent:true,
      			popup:false,
      			forced:true,
      			init:function(player){
      				player.maxHp++;
      				player.hp++;
      				player.update();
      			},
      			mod:{
      				cardUsable:function (card,player,num){
      					if(card.name=='sha') return num+=1;
      				},
      			},
      		},
      		"boss_sdyl_playerlevel2":{
      			fixed:true,
      			globalFixed:true,
      			charlotte:true,
      			silent:true,
      			popup:false,
      			forced:true,
      		},
      		"boss_sdyl_playerlevel4":{
      			fixed:true,
      			globalFixed:true,
      			charlotte:true,
      			silent:true,
      			popup:false,
      			forced:true,
      			trigger:{player:'phaseDrawBegin2'},
      			forced:true,
      			filter:function (event,player){
      				return !event.numFixed;
      			},
      			content:function(){
      				trigger.num++;
      			},
      		},
      		"boss_sdyl_playerlevel5":{
      			init:function(player){
      				player.storage.boss_sdyl_playerlevel5=false;
      				player.maxHp++;
      				player.hp++;
      				player.update();
      			},
      			audio:'niepan',
      			unique:true,
      			enable:'chooseToUse',
      			mark:true,
      			skillAnimation:true,
      			animationStr:'重生',
      			limited:true,
      			animationColor:'orange',
      			filter:function(event,player){
      				if(player.storage.boss_sdyl_playerlevel5) return false;
      				if(event.type=='dying'){
      					if(player!=event.dying) return false;
      					return true;
      				}
      				return false;
      			},
      			content:function(){
      				'step 0'
      				player.awakenSkill('boss_sdyl_playerlevel5');
      				player.storage.boss_sdyl_playerlevel5=true;
      				player.discard(player.getCards('j'));
      				'step 1'
      				player.link(false);
      				'step 2'
      				player.turnOver(false);
      				'step 3'
      				player.drawTo(Math.min(5,player.maxHp));
      				'step 4'
      				player.recover(player.maxHp-player.hp);
      			},
      			ai:{
      				order:1,
      				skillTagFilter:function(player){
      					if(player.storage.boss_sdyl_playerlevel5) return false;
      					if(player.hp>0) return false;
      				},
      				save:true,
      				result:{
      					player:function(player){
      						if(player.hp<=0) return 10;
      						if(player.hp<=2&&player.countCards('he')<=1) return 10;
      						return 0;
      					}
      				},
      				threaten:function(player,target){
      					if(!target.storage.boss_sdyl_playerlevel5) return 0.6;
      				}
      			},
      			intro:{
      				content:'limited'
      			}
      		},
      		"boss_sdyl_bosslevel1":{
      			fixed:true,
      			globalFixed:true,
      			charlotte:true,
      			silent:true,
      			popup:false,
      			forced:true,
      		},
      		"boss_sdyl_bosslevel3":{
      			fixed:true,
      			globalFixed:true,
      			charlotte:true,
      			silent:true,
      			popup:false,
      			forced:true,
      			init:function(player){
      				player.maxHp++;
      				player.hp++;
      				player.update();
      			},
      			trigger:{player:'phaseZhunbeiBegin'},
      			forced:true,
      			content:function(){
      				var card=get.cardPile('sha');
      				if(card){
      					player.gain(card);
      				}
      			},
      			mod:{
      				cardUsable:function (card,player,num){
      					if(card.name=='sha') return num+=1;
      				},
      			},
      		},
      		"boss_sdyl_bosslevel2":{
      			fixed:true,
      			globalFixed:true,
      			charlotte:true,
      			silent:true,
      			popup:false,
      			forced:true,
      		},
      		"boss_sdyl_bosslevel4":{
      			fixed:true,
      			globalFixed:true,
      			charlotte:true,
      			silent:true,
      			popup:false,
      			forced:true,
      			trigger:{player:'phaseDrawBegin2'},
      			forced:true,
      			filter:function (event,player){
      				return !event.numFixed;
      			},
      			content:function(){
      				trigger.num++;
      			},
      			mod:{
      				maxHandcard:function (player,num){
      					return num+=1;
      				},
      			},
      		},
      		"boss_sdyl_bosslevel5":{
      			fixed:true,
      			globalFixed:true,
      			charlotte:true,
      			silent:true,
      			popup:false,
      			forced:true,
      			init:function(player){
      				player.maxHp++;
      				player.hp++;
      				player.update();
      				if(_status.shidianyanluo_level&&_status.shidianyanluo_level>0){
      					var players=game.filterPlayer(function(current){return current!=player;});
      					player.useCard({name:'nanman'},false,players);
      				}
      			},
      			trigger:{
      				source:"damageBegin4",
      				player:"useCardAfter",
      				global:'gameDrawAfter',
      			},
      			filter:function (event,player,name){
      				if(name=='gameDrawAfter'){
      					if(!_status.shidianyanluo_level||_status.shidianyanluo_level==0){
      						var players=game.filterPlayer(function(current){return current!=player;});
      						player.useCard({name:'nanman'},false,players);
      					}
      					return false;
      				}
      				if(player.storage.boss_sdyl_bosslevel5) return false;
      				if(name=='damageBegin4'){
      					if(!event.card||event.card.name!='nanman') return false;
      					return true;
      				}else if(name=='useCardAfter'){
      					if(!event.card||event.card.name!='nanman') return false;
      					player.storage.boss_sdyl_bosslevel5=true;
      					return false;
      				}
      			},
      			content:function (){
      				trigger.num++;
      			},
      		},
      */
      boss_jingjia: {},
      boss_aozhan: {
        forced: true,
        locked: true,
        charlotte: true,
        group: ["boss_aozhan_wuqi", "boss_aozhan_fangju", "boss_aozhan_zuoji", "boss_aozhan_baowu"],
        subSkill: {
          wuqi: {
            mod: {
              cardUsable(card, player2, num2) {
                if (player2.getEquip(1) && card.name == "sha") {
                  return num2 + 1;
                }
              }
            },
            sub: true
          },
          fangju: {
            trigger: {
              player: "damageBegin4"
            },
            forced: true,
            filter(event2, player2) {
              return player2.getEquip(2) && event2.num > 1;
            },
            content() {
              trigger.num = 1;
            },
            sub: true
          },
          zuoji: {
            trigger: {
              player: "phaseDrawBegin"
            },
            forced: true,
            filter(event2, player2) {
              return player2.getEquip(3) || player2.getEquip(4);
            },
            content() {
              trigger.num++;
            },
            sub: true
          },
          baowu: {
            trigger: {
              player: "phaseJudgeBefore"
            },
            forced: true,
            filter(event2, player2) {
              return player2.getEquip(5);
            },
            content() {
              trigger.cancel();
              game.log(player, "\u8DF3\u8FC7\u4E86\u5224\u5B9A\u9636\u6BB5");
            },
            sub: true
          }
        }
      },
      boss_yaoshou: {
        mod: {
          globalFrom(from, to, distance) {
            return distance - 2;
          }
        }
      },
      boss_duqu: {
        trigger: { player: "damageEnd" },
        filter(event2, player2) {
          return event2.source && !event2.source.hasSkill("boss_duqu");
        },
        content() {
          var target2 = trigger.source;
          if (!target2.storage.boss_shedu) {
            target2.storage.boss_shedu = 0;
          }
          target2.storage.boss_shedu++;
          target2.markSkill("boss_shedu");
        },
        forced: true,
        global: "boss_shedu",
        mod: {
          cardname(card, player2) {
            if (card.name == "tao") {
              return "sha";
            }
          }
        }
      },
      boss_shedu: {
        trigger: { player: "phaseBegin" },
        mark: true,
        intro: { content: "mark" },
        forced: true,
        sourceSkill: "boss_duqu",
        filter(event2, player2) {
          return player2.storage.boss_shedu && player2.storage.boss_shedu > 0;
        },
        content() {
          "step 0";
          var num2 = player.storage.boss_shedu;
          event.num = num2;
          var chs = get.cnNumber(num2);
          player.chooseToDiscard("he", num2, "\u5F03\u7F6E" + chs + "\u5F20\u724C\uFF0C\u6216\u5931\u53BB" + chs + "\u70B9\u4F53\u529B").ai = function(card) {
            return 12 - get.value(card);
          };
          "step 1";
          if (!result.bool) {
            player.loseHp(num2);
          }
          player.storage.boss_shedu--;
          if (num2 > 1) {
            player.markSkill("boss_shedu");
          } else {
            player.unmarkSkill("boss_shedu");
          }
        }
      },
      boss_jiushou: {
        mod: {
          maxHandcard(player2, num2) {
            return num2 - player2.hp + 9;
          }
        },
        trigger: { player: ["phaseUseBegin", "phaseJieshuBegin", "phaseDrawBegin"] },
        forced: true,
        filter(event2, player2) {
          return event2.name == "phaseDraw" || player2.countCards("h") < 9;
        },
        content() {
          if (trigger.name == "phaseDraw") {
            trigger.cancel();
          } else {
            player.draw(9 - player.countCards("h"));
          }
        }
      },
      boss_echou_switch: {
        unique: true,
        charlotte: true,
        sourceSkill: "boss_echou",
        group: ["boss_echou_switch_on", "boss_echou_switch_off"],
        subSkill: {
          off: {
            trigger: { global: "gameStart" },
            async content(event2, trigger2, player2) {
              player2.disableSkill("boss_echou_awake", "boss_echou");
            },
            silent: true
          },
          on: {
            trigger: { player: "changeHp" },
            filter(event2, player2) {
              return player2.hp <= player2.maxHp / 2 && event2.changedHp != 0;
            },
            forced: true,
            skillAnimation: true,
            animationColor: "thunder",
            async content(event2, trigger2, player2) {
              player2.enableSkill("boss_echou_awake");
              player2.removeSkill("boss_echou_switch");
            }
          }
        }
      },
      boss_echou: {
        trigger: { global: "useCard" },
        filter(event2, player2) {
          return !event2.player.hasSkill("boss_duqu") && ["tao", "jiu"].includes(event2.card.name);
        },
        content() {
          var target2 = trigger.player;
          player.line(target2);
          if (!target2.storage.boss_shedu) {
            target2.storage.boss_shedu = 0;
          }
          target2.storage.boss_shedu++;
          target2.markSkill("boss_shedu");
        }
      },
      boss_bingxian: {
        trigger: { global: "phaseJieshuBegin" },
        filter(event2, player2) {
          return event2.player != player2 && event2.player.countUsed("sha", true) == 0;
        },
        forced: true,
        content() {
          player.useCard({ name: "sha" }, trigger.player);
        }
      },
      boss_juyuan: {
        init(player2, skill) {
          player2.storage[skill] = 0;
        },
        trigger: { player: "phaseAfter" },
        forced: true,
        silent: true,
        popup: false,
        content() {
          player.storage.boss_juyuan = player.hp;
        },
        mod: {
          selectTarget(card, player2, range) {
            if (card.name != "sha") {
              return;
            }
            if (range[1] == -1) {
              return;
            }
            if (player2.hp >= player2.storage.boss_juyuan) {
              return;
            }
            range[1] += 2;
          }
        }
      },
      boss_xushi_switch: {
        unique: true,
        charlotte: true,
        sourceSkill: "boss_xushi",
        group: ["boss_xushi_switch_on", "boss_xushi_switch_off"],
        subSkill: {
          off: {
            trigger: { global: "gameStart" },
            async content(event2, trigger2, player2) {
              player2.disableSkill("boss_xushi_awake", "boss_xushi");
            },
            silent: true
          },
          on: {
            trigger: { player: "changeHp" },
            filter(event2, player2) {
              return player2.hp <= player2.maxHp / 2 && event2.changedHp != 0;
            },
            forced: true,
            skillAnimation: true,
            animationColor: "thunder",
            async content(event2, trigger2, player2) {
              player2.enableSkill("boss_xushi_awake");
              player2.removeSkill("boss_xushi_switch");
            }
          }
        }
      },
      boss_xushi: {
        trigger: { player: ["phaseUseEnd", "turnOverEnd"] },
        filter(event2, player2) {
          return event2.name == "phaseUse" || !player2.isTurnedOver();
        },
        forced: true,
        content() {
          "step 0";
          if (trigger.name == "phaseUse") {
            player.turnOver();
            event.finish();
          } else {
            event.list = game.filterPlayer(function(current) {
              return current != player;
            });
            event.list.sort(lib.sort.seat);
            player.line(event.list, "green");
          }
          "step 1";
          var target2 = event.list.shift();
          target2.damage([1, 2].randomGet());
          if (event.list.length) {
            event.redo();
          }
        }
      },
      boss_zhaohuo: {
        trigger: {
          player: "damageBegin4",
          source: "damageBegin1"
        },
        forced: true,
        filter(event2, player2) {
          if (player2 == event2.player) {
            return event2.hasNature("fire") || player2 == event2.source;
          }
          return true;
        },
        content() {
          if (player == trigger.player) {
            trigger.cancel();
          } else {
            game.setNature(trigger, "fire");
          }
        },
        ai: {
          unequip: true,
          skillTagFilter(player2) {
            if (player2 != _status.currentPhase) {
              return false;
            }
          }
        }
      },
      boss_honglianx: {
        mod: {
          ignoredHandcard(card, player2) {
            if (get.color(card) == "red") {
              return true;
            }
          },
          cardDiscardable(card, player2, name) {
            if (name == "phaseDiscard" && get.color(card) == "red") {
              return false;
            }
          }
        },
        forced: true,
        trigger: { player: "phaseZhunbeiBegin" },
        content() {
          "step 0";
          event.num1 = 3;
          event.num2 = [0, 1, 2, 3].randomGet();
          event.togain = [];
          while (event.togain.length < event.num2) {
            var card = get.cardPile(function(card2) {
              return !event.togain.includes(card2) && get.color(card2) == "red";
            });
            if (card) {
              event.togain.push(card);
            } else {
              break;
            }
          }
          event.num1 -= event.togain.length;
          if (event.togain.length) {
            player.gain(event.togain, "draw");
          }
          if (event.num1 == 0) {
            event.finish();
          } else {
            event.list = game.filterPlayer(function(current) {
              return current != player;
            }).randomGets(event.num1).sortBySeat();
            player.line(event.list, "fire");
          }
          "step 1";
          var target2 = event.list.shift();
          target2.damage("fire");
          if (event.list.length) {
            event.redo();
          }
        }
      },
      boss_yanyu_switch: {
        unique: true,
        charlotte: true,
        sourceSkill: "boss_yanyu",
        group: ["boss_yanyu_switch_on", "boss_yanyu_switch_off"],
        subSkill: {
          off: {
            trigger: { global: "gameStart" },
            async content(event2, trigger2, player2) {
              player2.disableSkill("boss_yanyu_awake", "boss_yanyu");
            },
            silent: true
          },
          on: {
            trigger: { player: "changeHp" },
            filter(event2, player2) {
              return player2.hp <= player2.maxHp / 2 && event2.changedHp != 0;
            },
            forced: true,
            skillAnimation: true,
            animationColor: "thunder",
            async content(event2, trigger2, player2) {
              player2.enableSkill("boss_yanyu_awake");
              player2.removeSkill("boss_yanyu_switch");
            }
          }
        }
      },
      boss_yanyu: {
        forced: true,
        trigger: { global: "phaseBegin" },
        filter(event2, player2) {
          return player2 != event2.player;
        },
        getIndex: 3,
        logTarget: "player",
        async content(event2, trigger2, player2) {
          const { player: target2 } = trigger2;
          player2.line(target2, "fire");
          const next = target2.judge((card) => {
            if (get.color(card) == "red") {
              return -5;
            }
            return 5;
          });
          next.judge2 = (result3) => result3.bool;
          const result2 = await next.forResult();
          if (!(result2 == null ? void 0 : result2.bool)) {
            target2.damage("fire");
          }
        }
      },
      boss_fengdong: {
        trigger: { player: "phaseBegin" },
        forced: true,
        content() {
          game.countPlayer(function(current) {
            if (current != player) {
              current.addTempSkill("fengyin");
            }
          });
        }
      },
      boss_xunyou: {
        trigger: { global: "phaseBegin" },
        forced: true,
        filter(event2, player2) {
          return player2 != event2.player;
        },
        content() {
          "step 0";
          var list = game.filterPlayer(function(current) {
            return current != player && current.countCards("hej");
          });
          if (list.length) {
            var target2 = list.randomGet();
            player.line(target2, "green");
            var card = target2.getCards("hej").randomGet();
            event.card = card;
            player.gain(card, target2);
            target2.$giveAuto(card, player);
          } else {
            event.finish();
          }
          "step 1";
          if (player.getCards("h").includes(card) && get.type(card) == "equip") {
            player.chooseUseTarget(card, true, "nopopup", "noanimate");
          }
        }
      },
      boss_sipu_switch: {
        unique: true,
        charlotte: true,
        sourceSkill: "boss_sipu",
        group: ["boss_sipu_switch_on", "boss_sipu_switch_off"],
        subSkill: {
          off: {
            trigger: { global: "gameStart" },
            async content(event2, trigger2, player2) {
              player2.disableSkill("boss_sipu_awake", "boss_sipu");
            },
            silent: true
          },
          on: {
            trigger: { player: "changeHp" },
            filter(event2, player2) {
              return player2.hp <= player2.maxHp / 2 && event2.changedHp != 0;
            },
            forced: true,
            skillAnimation: true,
            animationColor: "thunder",
            async content(event2, trigger2, player2) {
              player2.enableSkill("boss_sipu_awake");
              player2.removeSkill("boss_sipu_switch");
            }
          }
        }
      },
      boss_sipu: {
        global: "boss_sipu2"
      },
      boss_sipu2: {
        mod: {
          cardEnabled(card, player2) {
            var sc = _status.currentPhase;
            if (sc && sc != player2 && sc.isPhaseUsing() && sc.hasSkill("boss_sipu") && !sc.hasSkill("boss_sipu_switch") && sc.countUsed() < 3) {
              return false;
            }
          },
          cardUsable(card, player2) {
            var sc = _status.currentPhase;
            if (sc && sc != player2 && sc.isPhaseUsing() && sc.hasSkill("boss_sipu") && !sc.hasSkill("boss_sipu_switch") && sc.countUsed() < 3) {
              return false;
            }
          },
          cardRespondable(card, player2) {
            var sc = _status.currentPhase;
            if (sc && sc != player2 && sc.isPhaseUsing() && sc.hasSkill("boss_sipu") && !sc.hasSkill("boss_sipu_switch") && sc.countUsed() < 3) {
              return false;
            }
          },
          cardSavable(card, player2) {
            var sc = _status.currentPhase;
            if (sc && sc != player2 && sc.isPhaseUsing() && sc.hasSkill("boss_sipu") && !sc.hasSkill("boss_sipu_switch") && sc.countUsed() < 3) {
              return false;
            }
          }
        }
      },
      /*----分界线----*/
      boss_zirun: {
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        logTarget() {
          return game.filterPlayer();
        },
        content() {
          var list = game.filterPlayer().sortBySeat();
          game.asyncDraw(list, function(current) {
            if (current.countCards("e")) {
              return 2;
            }
            return 1;
          });
        }
      },
      boss_juehong: {
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        logTarget(event2, player2) {
          return player2.getEnemies();
        },
        content() {
          "step 0";
          event.list = player.getEnemies().sortBySeat();
          "step 1";
          if (event.list.length) {
            var target2 = event.list.shift();
            if (target2.countCards("he")) {
              var es = target2.getCards("e");
              if (es.length) {
                target2.discard(es);
              } else {
                player.discardPlayerCard(target2, "h", true);
              }
            }
            event.redo();
          }
        }
      },
      boss_zaoyi: {
        trigger: { global: "dieAfter" },
        forced: true,
        filter(event2, player2) {
          if (lib.config.mode != "boss") {
            return false;
          }
          var list = ["boss_shuishenxuanming", "boss_shuishengonggong"];
          if (list.includes(event2.player.name)) {
            return !game.hasPlayer(function(current) {
              return list.includes(current.name);
            });
          }
          return false;
        },
        content() {
          player.draw(4);
          player.addSkill("boss_zaoyi_hp");
        },
        subSkill: {
          hp: {
            trigger: { player: "phaseZhunbeiBegin" },
            forced: true,
            mark: true,
            intro: {
              content: "\u6BCF\u4E2A\u56DE\u5408\u5F00\u59CB\u65F6\u4F7F\u4F53\u529B\u503C\u6700\u5C11\u7684\u654C\u65B9\u89D2\u8272\u5931\u53BB\u6240\u6709\u4F53\u529B"
            },
            content() {
              var list = player.getEnemies();
              var min = list[0].hp;
              for (var i = 0; i < list.length; i++) {
                if (list[i].hp < min) {
                  min = list[i].hp;
                }
              }
              for (var i = 0; i < list.length; i++) {
                if (list[i].hp > min) {
                  list.splice(i--, 1);
                }
              }
              player.line(list, "green");
              list.sortBySeat();
              for (var i = 0; i < list.length; i++) {
                list[i].loseHp(min);
              }
            }
          }
        },
        mod: {
          targetEnabled(card, player2, target2, now) {
            if (target2.isEnemyOf(player2)) {
              var type2 = get.type(card, "trick");
              if (type2 == "trick") {
                if (game.hasPlayer(function(current) {
                  return current.name == "boss_shuishenxuanming";
                })) {
                  return false;
                }
              }
              if (type2 == "basic") {
                if (game.hasPlayer(function(current) {
                  return current.name == "boss_shuishengonggong";
                })) {
                  return false;
                }
              }
            }
          }
        }
      },
      boss_lingqu: {
        init(player2) {
          player2.storage.boss_lingqu = 0;
        },
        trigger: { player: "damageEnd" },
        forced: true,
        content() {
          player.draw();
          player.storage.boss_lingqu++;
          player.markSkill("boss_lingqu");
        },
        intro: {
          content: "\u624B\u724C\u4E0A\u9650+#"
        },
        mod: {
          maxHandcard(player2, num2) {
            return num2 + player2.storage.boss_lingqu;
          }
        },
        group: "boss_lingqu_cancel",
        subSkill: {
          cancel: {
            trigger: { player: "damageBegin4" },
            priority: -11,
            forced: true,
            filter(event2) {
              return event2.num > 1;
            },
            content() {
              trigger.num = 0;
            }
          }
        }
      },
      boss_baiyi: {
        group: ["boss_baiyi_draw", "boss_baiyi_thunder", "boss_baiyi_discard"],
        subSkill: {
          discard: {
            trigger: { global: "roundStart" },
            forced: true,
            filter() {
              return game.roundNumber == 5;
            },
            logTarget(event2, player2) {
              return player2.getEnemies();
            },
            content() {
              "step 0";
              event.list = player.getEnemies();
              "step 1";
              if (event.list.length) {
                event.list.shift().chooseToDiscard("he", true, 2);
                event.redo();
              }
            }
          },
          draw: {
            trigger: { global: "phaseDrawBegin" },
            forced: true,
            filter(event2, player2) {
              return game.roundNumber < 3 && event2.player.isEnemyOf(player2);
            },
            content() {
              trigger.num--;
            }
          },
          thunder: {
            trigger: { player: "damageBegin4" },
            filter(event2) {
              return event2.hasNature("thunder") && game.roundNumber < 7;
            },
            forced: true,
            content() {
              trigger.cancel();
            },
            ai: {
              nothunder: true,
              skillTagFilter() {
                return game.roundNumber < 7;
              },
              effect: {
                target(card, player2, target2, current) {
                  if (get.tag(card, "thunderDamage") && game.roundNumber < 7) {
                    return 0;
                  }
                }
              }
            }
          }
        }
      },
      boss_qingzhu: {
        trigger: { player: "phaseDiscardBefore" },
        forced: true,
        content() {
          trigger.cancel();
        },
        mod: {
          cardEnabled(card, player2) {
            if (card.name == "sha" && _status.currentPhase == player2 && _status.event.getParent("phaseUse") && !player2.hasSkill("boss_jiding")) {
              return false;
            }
          }
        }
      },
      boss_jiazu: {
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        getTargets(player2) {
          var targets2 = [];
          targets2.add(player2.getNext());
          targets2.add(player2.getPrevious());
          var enemies = player2.getEnemies();
          for (var i = 0; i < targets2.length; i++) {
            if (!enemies.includes(targets2[i]) || !targets2[i].getEquip(3) && !targets2[i].getEquip(4)) {
              targets2.splice(i--, 1);
            }
          }
          return targets2;
        },
        filter(event2, player2) {
          return lib.skill.boss_jiazu.getTargets(player2).length > 0;
        },
        logTarget(event2, player2) {
          return lib.skill.boss_jiazu.getTargets(player2);
        },
        content() {
          "step 0";
          event.list = lib.skill.boss_jiazu.getTargets(player).sortBySeat();
          "step 1";
          if (event.list.length) {
            var target2 = event.list.shift();
            var cards2 = target2.getCards("e", function(card) {
              var subtype = get.subtype(card);
              return subtype == "equip3" || subtype == "equip4";
            });
            if (cards2.length) {
              target2.discard(cards2);
            }
            event.redo();
          }
        }
      },
      boss_jiding: {
        trigger: { global: "damageEnd" },
        forced: true,
        mark: true,
        intro: {
          content: "info"
        },
        init(player2, skill) {
          player2.changeSkin(skill, "boss_mingxingzhu");
        },
        onremove(player2, skill) {
          player2.changeSkin(skill, "boss_mingxingzhu_shadow");
        },
        filter(event2, player2) {
          var _a;
          if (event2.player == player2 || event2.player.isEnemyOf(player2)) {
            return false;
          }
          if (!((_a = event2.source) == null ? void 0 : _a.isIn()) || event2.source.isFriendOf(player2)) {
            return false;
          }
          const card = new lib.element.VCard({ name: "sha", nature: "thunder", isCard: true });
          return player2.canUse(card, event2.source, false);
        },
        logTarget: "source",
        async content(event2, trigger2, player2) {
          const card = new lib.element.VCard({ name: "sha", nature: "thunder", isCard: true }), target2 = trigger2.source;
          if (player2.canUse(card, target2, false)) {
            const next = player2.useCard(card, target2, false);
            const { skill } = player2.when({
              source: "damageSource"
            }).filter((evt) => evt.getParent(2) == next).step(async (event3, trigger3, player3) => {
              const target3 = game.findPlayer((current) => current.name == "boss_jinshenrushou");
              if (target3) {
                player3.line(target3);
                await target3.recover(player3);
              }
            });
            await next;
            player2.removeSkill(skill);
            game.broadcastAll((skill2) => {
              delete lib.skill[skill2];
              delete lib.translate[skill2];
            }, skill);
            await player2.removeSkills(event2.name);
          }
        }
      },
      boss_xingqiu: {
        init(player2, skill) {
          player2.setStorage(skill, false);
        },
        onremove: true,
        trigger: { player: "phaseUseBegin" },
        locked: true,
        async cost(event2, trigger2, player2) {
          const targets2 = player2.getEnemies().sortBySeat(), bool = player2.getStorage(event2.skill, false);
          event2.result = {
            bool
          };
          if (targets2.length) {
            event2.result.targets = targets2;
          }
          player2.setStorage(event2.skill, !bool);
        },
        async content(event2, trigger2, player2) {
          const link = async (target2) => {
            if (!target2.isLinked()) {
              player2.line(target2, "green");
              await target2.link();
            }
          };
          await game.doAsyncInOrder(event2.targets, link);
          const targets2 = game.filterPlayer((current) => current.name == "boss_mingxingzhu").sortBySeat(), addSkill = async (target2) => {
            if (!target2.hasSkill("boss_jiding", null, null, false)) {
              await target2.addSkills("boss_jiding");
            }
          };
          await game.doAsyncInOrder(targets2, addSkill);
        }
      },
      boss_kuangxiao: {
        mod: {
          targetInRange(card, player2, target2) {
            return true;
          },
          selectTarget(card, player2, range) {
            if (card.name == "sha") {
              range[1] = -1;
              range[0] = -1;
            }
          },
          playerEnabled(card, player2, target2) {
            if (card.name == "sha" && target2.isFriendOf(player2)) {
              return false;
            }
          }
        }
      },
      boss_yinzei_switch: {
        unique: true,
        charlotte: true,
        sourceSkill: "boss_yinzei",
        group: ["boss_yinzei_switch_on", "boss_yinzei_switch_off"],
        subSkill: {
          off: {
            trigger: { global: "gameStart" },
            async content(event2, trigger2, player2) {
              player2.disableSkill("boss_yinzei_awake", "boss_yinzei");
            },
            silent: true
          },
          on: {
            trigger: { player: "changeHp" },
            filter(event2, player2) {
              return player2.hp <= player2.maxHp / 2 && event2.changedHp != 0;
            },
            forced: true,
            skillAnimation: true,
            animationColor: "thunder",
            async content(event2, trigger2, player2) {
              player2.enableSkill("boss_yinzei_awake");
              player2.removeSkill("boss_yinzei_switch");
            }
          }
        }
      },
      boss_jicai_switch: {
        unique: true,
        charlotte: true,
        sourceSkill: "boss_jicai",
        group: ["boss_jicai_switch_on", "boss_jicai_switch_off"],
        subSkill: {
          off: {
            trigger: { global: "gameStart" },
            async content(event2, trigger2, player2) {
              player2.disableSkill("boss_jicai_awake", "boss_jicai");
            },
            silent: true
          },
          on: {
            trigger: { player: "changeHp" },
            filter(event2, player2) {
              return player2.hp <= player2.maxHp / 2 && event2.changedHp != 0;
            },
            forced: true,
            skillAnimation: true,
            animationColor: "thunder",
            async content(event2, trigger2, player2) {
              player2.enableSkill("boss_jicai_awake");
              player2.removeSkill("boss_jicai_switch");
            }
          }
        }
      },
      boss_luanchang_switch: {
        unique: true,
        charlotte: true,
        sourceSkill: "boss_luanchang",
        group: ["boss_luanchang_switch_on", "boss_luanchang_switch_off"],
        subSkill: {
          off: {
            trigger: { global: "gameStart" },
            async content(event2, trigger2, player2) {
              player2.disableSkill("boss_luanchang_awake", "boss_luanchang");
            },
            silent: true
          },
          on: {
            trigger: { player: "changeHp" },
            filter(event2, player2) {
              return player2.hp <= player2.maxHp / 2 && event2.changedHp != 0;
            },
            forced: true,
            skillAnimation: true,
            animationColor: "thunder",
            async content(event2, trigger2, player2) {
              player2.enableSkill("boss_luanchang_awake");
              player2.removeSkill("boss_luanchang_switch");
            }
          }
        }
      },
      boss_yandu_switch: {
        unique: true,
        charlotte: true,
        sourceSkill: "boss_yandu",
        group: ["boss_yandu_switch_on", "boss_yandu_switch_off"],
        subSkill: {
          off: {
            trigger: { global: "gameStart" },
            async content(event2, trigger2, player2) {
              player2.disableSkill("boss_yandu_awake", "boss_yandu");
            },
            silent: true
          },
          on: {
            trigger: { player: "changeHp" },
            filter(event2, player2) {
              return player2.hp <= player2.maxHp / 2 && event2.changedHp != 0;
            },
            forced: true,
            skillAnimation: true,
            animationColor: "thunder",
            async content(event2, trigger2, player2) {
              player2.enableSkill("boss_yandu_awake");
              player2.removeSkill("boss_yandu_switch");
            }
          }
        }
      },
      boss_shenwuzaishi: {
        trigger: { global: "dieAfter" },
        silent: true,
        filter(event2, player2) {
          return player2.side != game.boss.side;
        },
        content() {
          if (player == trigger.source && trigger.player.name == "boss_zhuyin") {
            player.draw(3);
            player.recover();
          } else if (trigger.player.side == player.side) {
            player.draw(player.group == "shen" ? 3 : 1);
            player.recover();
          }
        }
      },
      boss_wuzang: {
        trigger: { player: "phaseDrawBegin" },
        forced: true,
        content() {
          trigger.num += Math.max(5, Math.floor(player.hp / 2)) - 2;
        },
        mod: {
          maxHandcard(player2, num2) {
            return num2 - player2.hp;
          }
        }
      },
      boss_xiangde: {
        trigger: { player: "damageBegin3" },
        forced: true,
        filter(event2, player2) {
          return event2.source && event2.source.isIn() && event2.source != player2 && event2.source.getEquip(1);
        },
        content() {
          trigger.num++;
        }
      },
      boss_yinzei: {
        trigger: { player: "damageEnd" },
        forced: true,
        logTarget: "source",
        filter(event2, player2) {
          return event2.source && event2.source.isIn() && event2.source != player2 && event2.source.countCards("he") && !player2.countCards("h");
        },
        content() {
          trigger.source.randomDiscard();
        }
      },
      boss_zhue: {
        trigger: { global: "damageEnd" },
        forced: true,
        filter(event2, player2) {
          return event2.source && event2.source.isIn() && event2.source != player2;
        },
        logTarget: "source",
        content() {
          game.asyncDraw([player, trigger.source]);
        }
      },
      boss_yandu: {
        trigger: { global: "phaseJieshuBegin" },
        filter(event2, player2) {
          return event2.player != player2 && !event2.player.getStat("damage") && event2.player.countCards("he");
        },
        logTarget: "player",
        forced: true,
        content() {
          player.gainPlayerCard(trigger.player, true);
        }
      },
      boss_futai: {
        global: "boss_futai2",
        trigger: { player: "phaseZhunbeiBegin" },
        logTarget(event2, player2) {
          return game.filterPlayer(function(current) {
            return current.isDamaged();
          });
        },
        forced: true,
        content() {
          "step 0";
          var list = game.filterPlayer(function(current) {
            return current.isDamaged();
          }).sortBySeat();
          event.list = list;
          "step 1";
          if (event.list.length) {
            event.list.shift().recover();
            event.redo();
          }
        }
      },
      boss_futai2: {
        mod: {
          cardSavable(card, player2) {
            if (card.name == "tao" && !_status.event.skill && game.hasPlayer(function(current) {
              return current != player2 && current.hasSkill("boss_futai") && _status.currentPhase != current;
            })) {
              return false;
            }
          },
          cardEnabled(card, player2) {
            if (card.name == "tao" && !_status.event.skill && game.hasPlayer(function(current) {
              return current != player2 && current.hasSkill("boss_futai") && _status.currentPhase != current;
            })) {
              return false;
            }
          }
        }
      },
      boss_luanchang: {
        group: ["boss_luanchang_begin", "boss_luanchang_end"],
        subSkill: {
          begin: {
            trigger: { player: "phaseZhunbeiBegin" },
            forced: true,
            content() {
              var list = game.filterPlayer(function(current) {
                return player.canUse("nanman", current);
              }).sortBySeat();
              if (list.length) {
                player.useCard({ name: "nanman" }, list);
              }
            }
          },
          end: {
            trigger: { player: "phaseJieshuBegin" },
            forced: true,
            content() {
              var list = game.filterPlayer(function(current) {
                return player.canUse("wanjian", current);
              }).sortBySeat();
              if (list.length) {
                player.useCard({ name: "wanjian" }, list);
              }
            }
          }
        }
      },
      boss_nitai: {
        group: ["boss_nitai_in", "boss_nitai_out"],
        subSkill: {
          in: {
            trigger: { player: "damageBegin4" },
            forced: true,
            filter(event2, player2) {
              return _status.currentPhase == player2;
            },
            content() {
              trigger.cancel();
            }
          },
          out: {
            trigger: { player: "damageBegin1" },
            forced: true,
            filter(event2, player2) {
              return _status.currentPhase != player2 && event2.hasNature("fire");
            },
            content() {
              trigger.num++;
            }
          }
        }
      },
      boss_minwan: {
        group: ["boss_minwan_clear", "boss_minwan_draw", "boss_minwan_add"],
        subSkill: {
          clear: {
            trigger: { player: "phaseAfter" },
            silent: true,
            content() {
              delete player.storage.boss_minwan;
            }
          },
          draw: {
            trigger: { player: "useCard" },
            forced: true,
            filter(event2, player2) {
              return _status.currentPhase == player2 && Array.isArray(player2.storage.boss_minwan);
            },
            content() {
              player.draw();
            }
          },
          add: {
            trigger: { source: "damageAfter" },
            filter(event2, player2) {
              return _status.currentPhase == player2;
            },
            forced: true,
            content() {
              if (!player.storage.boss_minwan) {
                player.storage.boss_minwan = [player];
              }
              player.storage.boss_minwan.add(trigger.player);
            }
          }
        },
        mod: {
          playerEnabled(card, player2, target2) {
            if (_status.currentPhase == player2 && Array.isArray(player2.storage.boss_minwan) && !player2.storage.boss_minwan.includes(target2)) {
              return false;
            }
          }
        }
      },
      boss_tanyu: {
        trigger: { player: "phaseDiscardBefore" },
        forced: true,
        content() {
          trigger.cancel();
        },
        group: "boss_tanyu_hp",
        subSkill: {
          hp: {
            trigger: { player: "phaseJieshuBegin" },
            forced: true,
            popup: false,
            filter(event2, player2) {
              return player2.isMaxHandcard();
            },
            content() {
              player.loseHp();
            }
          }
        }
      },
      boss_cangmu: {
        trigger: { player: "phaseDrawBegin" },
        forced: true,
        content() {
          trigger.num += game.countPlayer() - 2;
        }
      },
      boss_jicai: {
        trigger: { global: "recoverAfter" },
        forced: true,
        logTarget: "player",
        content() {
          if (trigger.player == player) {
            player.draw(2);
          } else {
            game.asyncDraw([player, trigger.player]);
          }
        }
      },
      boss_xiongshou: {
        group: ["boss_xiongshou_turn", "boss_xiongshou_damage"],
        subSkill: {
          damage: {
            trigger: { source: "damageBegin1" },
            forced: true,
            filter(event2, player2) {
              return event2.notLink() && event2.card && event2.card.name == "sha" && event2.player.hp < player2.hp;
            },
            content() {
              trigger.num++;
            }
          },
          turn: {
            trigger: { player: "turnOverBefore" },
            priority: 20,
            forced: true,
            filter(event2, player2) {
              return !player2.isTurnedOver();
            },
            content() {
              trigger.cancel();
              game.log(player, "\u53D6\u6D88\u4E86\u7FFB\u9762");
            }
          }
        },
        mod: {
          globalFrom(from, to, distance) {
            return distance - 1;
          }
        },
        ai: {
          noturn: true
        }
      },
      xiuluolianyuji2: {
        equipSkill: true,
        vanish: true,
        trigger: { player: "damageEnd" },
        forced: true,
        popup: false,
        content() {
          if (trigger.xiuluolianyuji) {
            player.recover();
          }
          player.removeSkill("xiuluolianyuji2");
        }
      },
      xiuluolianyuji: {
        mod: {
          selectTarget(card, player2, range) {
            if (card.name != "sha") {
              return;
            }
            if (range[1] == -1) {
              return;
            }
            range[1] = Infinity;
          }
        },
        trigger: { source: "damageBegin1" },
        forced: true,
        filter(event2) {
          return event2.card && event2.card.name == "sha";
        },
        content() {
          trigger.num++;
          trigger.xiuluolianyuji = true;
          trigger.player.addSkill("xiuluolianyuji2");
        }
      },
      juechenjinge: {
        equipSkill: true,
        global: "juechenjinge2"
      },
      juechenjinge2: {
        equipSkill: true,
        mod: {
          globalTo(from, to, distance) {
            return distance + game.countPlayer(function(current) {
              if (current == to) {
                return;
              }
              if (current.side != to.side) {
                return;
              }
              if (current.hasSkill("juechenjinge")) {
                return 1;
              }
            });
          }
        }
      },
      chiyanzhenhunqin: {
        equipSkill: true,
        trigger: { source: "damageBegin1" },
        forced: true,
        content() {
          game.setNature(trigger, "fire");
        }
      },
      longfenghemingjian: {
        equipSkill: true,
        inherit: "cixiong_skill",
        filter(event2, player2) {
          return get.natureList(event2.card).some((i) => {
            return i === "thunder" || i === "fire";
          });
        }
      },
      qicaishenlu: {
        trigger: { source: "damageBegin1" },
        forced: true,
        filter(event2, player2) {
          return event2.hasNature("linked");
        },
        content() {
          trigger.num++;
        }
      },
      sanshou_skill: {
        audio: "sanshou",
        inherit: "sanshou",
        filter(event2, player2) {
          return !player2.hasSkillTag("unequip2");
        },
        ai: {
          effect: {
            target(card, player2, target2) {
              if (target2.hasSkillTag("unequip2") || player2.hasSkillTag("unequip", false, {
                name: card ? card.name : null,
                target: target2,
                card
              })) {
                return;
              }
              return lib.skill.sanshou_skill.ai.effect.target(card, player2, target2);
            }
          }
        }
      },
      boss_chiyan: {
        trigger: { global: "gameStart" },
        forced: true,
        popup: false,
        unique: true,
        fixed: true,
        content() {
          player.smoothAvatar();
          player.init("boss_zhuque");
          _status.noswap = true;
          game.addVideo("reinit2", player, player.name);
        }
      },
      boss_chiyan2: {
        charlotte: true,
        mode: ["boss"],
        global: "boss_chiyan2x",
        trigger: { player: "dieBegin" },
        silent: true,
        unique: true,
        fixed: true,
        filter(event2, player2) {
          return player2 == game.boss;
        },
        content() {
          player.hide();
          game.addVideo("hidePlayer", player);
        }
      },
      boss_chiyan2x: {
        charlotte: true,
        trigger: { global: "dieAfter" },
        forced: true,
        priority: -10,
        fixed: true,
        globalFixed: true,
        unique: true,
        filter(event2) {
          if (lib.config.mode != "boss") {
            return false;
          }
          return event2.player == game.boss && event2.player.hasSkill("boss_chiyan2");
        },
        content() {
          "step 0";
          game.delay();
          "step 1";
          if (game.me != game.boss) {
            game.boss.changeSeat(6);
          } else {
            game.boss.nextSeat.changeSeat(3);
            game.boss.previousSeat.changeSeat(5);
          }
          game.changeBoss("boss_huoshenzhurong");
          for (var i = 0; i < game.players.length; i++) {
            game.players[i].hp = game.players[i].maxHp;
            game.players[i].update();
          }
          game.delay(0.5);
          "step 2";
          game.addBossFellow(game.me == game.boss ? 1 : 5, "boss_yanling");
          game.addBossFellow(7, "boss_yanling");
          "step 3";
          var dnum = 0;
          var dead = game.dead.slice(0);
          for (var i = 0; i < dead.length; i++) {
            if (!dead[i].side && dead[i].maxHp > 0 && dead[i].parentNode == player.parentNode) {
              dead[i].revive(dead[i].maxHp);
              dnum++;
            }
          }
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side) {
              continue;
            }
            game.players[i].removeEquipTrigger();
            var hej = game.players[i].getCards("hej");
            for (var j = 0; j < hej.length; j++) {
              hej[j].discard(false);
            }
            game.players[i].hp = game.players[i].maxHp;
            game.players[i].hujia = 0;
            game.players[i].classList.remove("turnedover");
            game.players[i].removeLink();
            game.players[i].directgain(get.cards(4 - dnum));
          }
          "step 4";
          while (_status.event.name != "phaseLoop") {
            _status.event = _status.event.parent;
          }
          game.resetSkills();
          _status.paused = false;
          _status.event.player = game.boss;
          _status.event.step = 0;
          _status.roundStart = game.boss;
          game.phaseNumber = 0;
          game.roundNumber = 0;
          if (game.bossinfo) {
            game.bossinfo.loopType = 1;
          }
        }
      },
      boss_chiyan3: {
        charlotte: true,
        mode: ["boss"],
        global: "boss_chiyan3x",
        trigger: { player: "dieBegin" },
        silent: true,
        fixed: true,
        unique: true,
        filter(event2, player2) {
          return player2 == game.boss;
        },
        content() {
          player.hide();
          player.nextSeat.hide();
          player.previousSeat.hide();
          game.addVideo("hidePlayer", player);
          game.addVideo("hidePlayer", player.nextSeat);
          game.addVideo("hidePlayer", player.previousSeat);
        }
      },
      boss_chiyan3x: {
        charlotte: true,
        trigger: { global: "dieAfter" },
        forced: true,
        priority: -10,
        globalFixed: true,
        unique: true,
        fixed: true,
        filter(event2) {
          if (lib.config.mode != "boss") {
            return false;
          }
          return event2.player == game.boss && event2.player.hasSkill("boss_chiyan3");
        },
        content() {
          "step 0";
          game.delay();
          "step 1";
          game.changeBoss("boss_yandi");
          game.delay(0.5);
          "step 2";
          game.changeBoss("boss_huoshenzhurong", game.boss.previousSeat);
          game.changeBoss("boss_yanling", game.boss.nextSeat);
          "step 3";
          var dnum = 0;
          var dead = game.dead.slice(0);
          for (var i = 0; i < dead.length; i++) {
            if (!dead[i].side && dead[i].maxHp > 0 && dead[i].parentNode == player.parentNode) {
              dead[i].revive(dead[i].maxHp);
              dnum++;
            }
          }
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side) {
              continue;
            }
            game.players[i].removeEquipTrigger();
            var hej = game.players[i].getCards("hej");
            for (var j = 0; j < hej.length; j++) {
              hej[j].discard(false);
            }
            game.players[i].hp = game.players[i].maxHp;
            game.players[i].hujia = 0;
            game.players[i].classList.remove("turnedover");
            game.players[i].removeLink();
            game.players[i].directgain(get.cards(4 - dnum));
          }
          "step 4";
          while (_status.event.name != "phaseLoop") {
            _status.event = _status.event.parent;
          }
          game.resetSkills();
          _status.paused = false;
          _status.event.player = game.boss;
          _status.event.step = 0;
          _status.roundStart = game.boss;
          game.phaseNumber = 0;
          game.roundNumber = 0;
        }
      },
      boss_qingmu: {
        trigger: { global: "gameStart" },
        forced: true,
        popup: false,
        fixed: true,
        unique: true,
        content() {
          player.smoothAvatar();
          player.init("boss_qinglong");
          _status.noswap = true;
          game.addVideo("reinit2", player, player.name);
        }
      },
      boss_qingmu2: {
        charlotte: true,
        mode: ["boss"],
        global: "boss_qingmu2x",
        trigger: { player: "dieBegin" },
        silent: true,
        unique: true,
        fixed: true,
        filter(event2, player2) {
          return player2 == game.boss;
        },
        content() {
          player.hide();
          game.addVideo("hidePlayer", player);
        }
      },
      boss_qingmu2x: {
        charlotte: true,
        trigger: { global: "dieAfter" },
        forced: true,
        priority: -10,
        globalFixed: true,
        unique: true,
        fixed: true,
        filter(event2) {
          if (lib.config.mode != "boss") {
            return false;
          }
          return event2.player == game.boss && event2.player.hasSkill("boss_qingmu2");
        },
        content() {
          "step 0";
          game.delay();
          "step 1";
          if (game.me != game.boss) {
            game.boss.changeSeat(6);
          } else {
            game.boss.nextSeat.changeSeat(3);
            game.boss.previousSeat.changeSeat(5);
          }
          game.changeBoss("boss_mushengoumang");
          for (var i = 0; i < game.players.length; i++) {
            game.players[i].hp = game.players[i].maxHp;
            game.players[i].update();
          }
          game.delay(0.5);
          "step 2";
          game.addBossFellow(game.me == game.boss ? 1 : 5, "boss_shujing");
          game.addBossFellow(7, "boss_shujing");
          "step 3";
          var dnum = 0;
          var dead = game.dead.slice(0);
          for (var i = 0; i < dead.length; i++) {
            if (!dead[i].side && dead[i].maxHp > 0 && dead[i].parentNode == player.parentNode) {
              dead[i].revive(dead[i].maxHp);
              dnum++;
            }
          }
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side) {
              continue;
            }
            game.players[i].removeEquipTrigger();
            var hej = game.players[i].getCards("hej");
            for (var j = 0; j < hej.length; j++) {
              hej[j].discard(false);
            }
            game.players[i].hp = game.players[i].maxHp;
            game.players[i].hujia = 0;
            game.players[i].classList.remove("turnedover");
            game.players[i].removeLink();
            game.players[i].directgain(get.cards(4 - dnum));
          }
          "step 4";
          while (_status.event.name != "phaseLoop") {
            _status.event = _status.event.parent;
          }
          game.resetSkills();
          _status.paused = false;
          _status.event.player = game.boss;
          _status.event.step = 0;
          _status.roundStart = game.boss;
          game.phaseNumber = 0;
          game.roundNumber = 0;
          if (game.bossinfo) {
            game.bossinfo.loopType = 1;
          }
        }
      },
      boss_qingmu3: {
        charlotte: true,
        mode: ["boss"],
        global: "boss_qingmu3x",
        trigger: { player: "dieBegin" },
        silent: true,
        fixed: true,
        unique: true,
        filter(event2, player2) {
          return player2 == game.boss;
        },
        content() {
          player.hide();
          player.nextSeat.hide();
          player.previousSeat.hide();
          game.addVideo("hidePlayer", player);
          game.addVideo("hidePlayer", player.nextSeat);
          game.addVideo("hidePlayer", player.previousSeat);
        }
      },
      boss_qingmu3x: {
        charlotte: true,
        trigger: { global: "dieAfter" },
        forced: true,
        priority: -10,
        fixed: true,
        globalFixed: true,
        unique: true,
        filter(event2) {
          if (lib.config.mode != "boss") {
            return false;
          }
          return event2.player == game.boss && event2.player.hasSkill("boss_qingmu3");
        },
        content() {
          "step 0";
          game.delay();
          "step 1";
          game.changeBoss("boss_taihao");
          game.delay(0.5);
          "step 2";
          game.changeBoss("boss_mushengoumang", game.boss.previousSeat);
          game.changeBoss("boss_shujing", game.boss.nextSeat);
          "step 3";
          var dnum = 0;
          var dead = game.dead.slice(0);
          for (var i = 0; i < dead.length; i++) {
            if (!dead[i].side && dead[i].maxHp > 0 && dead[i].parentNode == player.parentNode) {
              dead[i].revive(dead[i].maxHp);
              dnum++;
            }
          }
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side) {
              continue;
            }
            game.players[i].removeEquipTrigger();
            var hej = game.players[i].getCards("hej");
            for (var j = 0; j < hej.length; j++) {
              hej[j].discard(false);
            }
            game.players[i].hp = game.players[i].maxHp;
            game.players[i].hujia = 0;
            game.players[i].classList.remove("turnedover");
            game.players[i].removeLink();
            game.players[i].directgain(get.cards(4 - dnum));
          }
          "step 4";
          while (_status.event.name != "phaseLoop") {
            _status.event = _status.event.parent;
          }
          game.resetSkills();
          _status.paused = false;
          _status.event.player = game.boss;
          _status.event.step = 0;
          _status.roundStart = game.boss;
          game.phaseNumber = 0;
          game.roundNumber = 0;
        }
      },
      boss_xuanlin: {
        trigger: { global: "gameStart" },
        forced: true,
        popup: false,
        fixed: true,
        unique: true,
        content() {
          player.smoothAvatar();
          player.init("boss_xuanwu");
          _status.noswap = true;
          game.addVideo("reinit2", player, player.name);
        }
      },
      boss_xuanlin2: {
        charlotte: true,
        mode: ["boss"],
        global: "boss_xuanlin2x",
        trigger: { player: "dieBegin" },
        silent: true,
        unique: true,
        fixed: true,
        filter(event2, player2) {
          return player2 == game.boss;
        },
        content() {
          player.hide();
          game.addVideo("hidePlayer", player);
        }
      },
      boss_xuanlin2x: {
        charlotte: true,
        trigger: { global: "dieAfter" },
        forced: true,
        priority: -10,
        globalFixed: true,
        unique: true,
        fixed: true,
        filter(event2) {
          if (lib.config.mode != "boss") {
            return false;
          }
          return event2.player == game.boss && event2.player.hasSkill("boss_xuanlin2");
        },
        content() {
          "step 0";
          game.delay();
          "step 1";
          if (game.me != game.boss) {
            game.boss.changeSeat(6);
          } else {
            game.boss.nextSeat.changeSeat(3);
            game.boss.previousSeat.changeSeat(5);
          }
          game.changeBoss("boss_shuishengonggong");
          for (var i = 0; i < game.players.length; i++) {
            game.players[i].hp = game.players[i].maxHp;
            game.players[i].update();
          }
          game.delay(0.5);
          "step 2";
          game.addBossFellow(game.me == game.boss ? 1 : 7, "boss_shuishenxuanming");
          "step 3";
          var dnum = 0;
          var dead = game.dead.slice(0);
          for (var i = 0; i < dead.length; i++) {
            if (!dead[i].side && dead[i].maxHp > 0 && dead[i].parentNode == player.parentNode) {
              dead[i].revive(dead[i].maxHp);
              dnum++;
            }
          }
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side) {
              continue;
            }
            game.players[i].removeEquipTrigger();
            var hej = game.players[i].getCards("hej");
            for (var j = 0; j < hej.length; j++) {
              hej[j].discard(false);
            }
            game.players[i].hp = game.players[i].maxHp;
            game.players[i].hujia = 0;
            game.players[i].classList.remove("turnedover");
            game.players[i].removeLink();
            game.players[i].directgain(get.cards(4 - dnum));
          }
          "step 4";
          while (_status.event.name != "phaseLoop") {
            _status.event = _status.event.parent;
          }
          game.resetSkills();
          _status.paused = false;
          _status.event.player = game.boss;
          _status.event.step = 0;
          _status.roundStart = game.boss;
          game.phaseNumber = 0;
          game.roundNumber = 0;
          if (game.bossinfo) {
            game.bossinfo.loopType = 1;
          }
        }
      },
      boss_xuanlin3: {
        charlotte: true,
        mode: ["boss"],
        global: "boss_xuanlin3x",
        trigger: { player: "dieBegin" },
        silent: true,
        fixed: true,
        unique: true,
        filter(event2, player2) {
          if (game.boss && game.boss.name == "boss_zhuanxu") {
            return false;
          }
          return true;
        },
        content() {
          player.hide();
          game.addVideo("hidePlayer", player);
          if (player.nextSeat.side == player.side) {
            player.nextSeat.hide();
            game.addVideo("hidePlayer", player.nextSeat);
          }
          if (player.previousSeat.side == player.side) {
            player.previousSeat.hide();
            player.previousSeat.node.handcards1.hide();
            player.previousSeat.node.handcards2.hide();
            game.addVideo("hidePlayer", player.previousSeat);
            game.addVideo("deleteHandcards", player.previousSeat);
          }
        }
      },
      boss_xuanlin3x: {
        charlotte: true,
        trigger: { global: "dieAfter" },
        forced: true,
        priority: -10,
        fixed: true,
        globalFixed: true,
        unique: true,
        filter(event2) {
          if (lib.config.mode != "boss") {
            return false;
          }
          if (game.boss && game.boss.name == "boss_zhuanxu") {
            return false;
          }
          return event2.player.hasSkill("boss_xuanlin3");
        },
        content() {
          "step 0";
          game.delay();
          "step 1";
          game.changeBoss("boss_zhuanxu");
          game.delay(0.5);
          "step 2";
          game.addBossFellow(game.me == game.boss ? 7 : 5, "boss_shuishengonggong");
          game.changeBoss("boss_shuishenxuanming", game.boss.nextSeat);
          game.boss.previousSeat.maxHp--;
          game.boss.previousSeat.update();
          game.boss.nextSeat.maxHp--;
          game.boss.nextSeat.update();
          "step 3";
          var dnum = 0;
          var dead = game.dead.slice(0);
          for (var i = 0; i < dead.length; i++) {
            if (!dead[i].side && dead[i].maxHp > 0 && dead[i].parentNode == player.parentNode) {
              dead[i].revive(dead[i].maxHp);
              dnum++;
            }
          }
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side) {
              continue;
            }
            game.players[i].removeEquipTrigger();
            var hej = game.players[i].getCards("hej");
            for (var j = 0; j < hej.length; j++) {
              hej[j].discard(false);
            }
            game.players[i].hp = game.players[i].maxHp;
            game.players[i].hujia = 0;
            game.players[i].classList.remove("turnedover");
            game.players[i].removeLink();
            game.players[i].directgain(get.cards(4 - dnum));
          }
          "step 4";
          while (_status.event.name != "phaseLoop") {
            _status.event = _status.event.parent;
          }
          game.resetSkills();
          _status.paused = false;
          _status.event.player = game.boss;
          _status.event.step = 0;
          _status.roundStart = game.boss;
          game.phaseNumber = 0;
          game.roundNumber = 0;
        }
      },
      boss_baimang: {
        trigger: { global: "gameStart" },
        forced: true,
        popup: false,
        fixed: true,
        unique: true,
        content() {
          player.smoothAvatar();
          player.init("boss_baihu");
          _status.noswap = true;
          game.addVideo("reinit2", player, player.name);
        }
      },
      boss_baimang2: {
        charlotte: true,
        mode: ["boss"],
        global: "boss_baimang2x",
        trigger: { player: "dieBegin" },
        silent: true,
        unique: true,
        fixed: true,
        filter(event2, player2) {
          return player2 == game.boss;
        },
        content() {
          player.hide();
          game.addVideo("hidePlayer", player);
        }
      },
      boss_baimang2x: {
        charlotte: true,
        trigger: { global: "dieAfter" },
        forced: true,
        priority: -10,
        globalFixed: true,
        unique: true,
        fixed: true,
        filter(event2) {
          if (lib.config.mode != "boss") {
            return false;
          }
          return event2.player == game.boss && event2.player.hasSkill("boss_baimang2");
        },
        content() {
          "step 0";
          game.delay();
          "step 1";
          if (game.me != game.boss) {
            game.boss.changeSeat(6);
          } else {
            game.boss.nextSeat.changeSeat(3);
            game.boss.previousSeat.changeSeat(5);
          }
          game.changeBoss("boss_jinshenrushou");
          for (var i = 0; i < game.players.length; i++) {
            game.players[i].hp = game.players[i].maxHp;
            game.players[i].update();
          }
          game.delay(0.5);
          "step 2";
          game.addBossFellow(game.me == game.boss ? 1 : 5, "boss_mingxingzhu");
          game.addBossFellow(7, "boss_mingxingzhu");
          "step 3";
          var dnum = 0;
          var dead = game.dead.slice(0);
          for (var i = 0; i < dead.length; i++) {
            if (!dead[i].side && dead[i].maxHp > 0 && dead[i].parentNode == player.parentNode) {
              dead[i].revive(dead[i].maxHp);
              dnum++;
            }
          }
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side) {
              continue;
            }
            game.players[i].removeEquipTrigger();
            var hej = game.players[i].getCards("hej");
            for (var j = 0; j < hej.length; j++) {
              hej[j].discard(false);
            }
            game.players[i].hp = game.players[i].maxHp;
            game.players[i].hujia = 0;
            game.players[i].classList.remove("turnedover");
            game.players[i].removeLink();
            game.players[i].directgain(get.cards(4 - dnum));
          }
          "step 4";
          while (_status.event.name != "phaseLoop") {
            _status.event = _status.event.parent;
          }
          game.resetSkills();
          _status.paused = false;
          _status.event.player = game.boss;
          _status.event.step = 0;
          _status.roundStart = game.boss;
          game.phaseNumber = 0;
          game.roundNumber = 0;
          if (game.bossinfo) {
            game.bossinfo.loopType = 1;
          }
        }
      },
      boss_baimang3: {
        charlotte: true,
        mode: ["boss"],
        global: "boss_baimang3x",
        trigger: { player: "dieBegin" },
        silent: true,
        fixed: true,
        unique: true,
        filter(event2, player2) {
          return player2 == game.boss;
        },
        content() {
          player.hide();
          player.nextSeat.hide();
          player.previousSeat.hide();
          game.addVideo("hidePlayer", player);
          game.addVideo("hidePlayer", player.nextSeat);
          game.addVideo("hidePlayer", player.previousSeat);
        }
      },
      boss_baimang3x: {
        charlotte: true,
        trigger: { global: "dieAfter" },
        forced: true,
        priority: -10,
        fixed: true,
        globalFixed: true,
        unique: true,
        filter(event2) {
          if (lib.config.mode != "boss") {
            return false;
          }
          return event2.player == game.boss && event2.player.hasSkill("boss_baimang3");
        },
        content() {
          "step 0";
          game.delay();
          "step 1";
          game.changeBoss("boss_shaohao");
          game.delay(0.5);
          "step 2";
          game.changeBoss("boss_jinshenrushou", game.boss.previousSeat);
          game.changeBoss("boss_mingxingzhu", game.boss.nextSeat);
          game.boss.previousSeat.maxHp--;
          game.boss.previousSeat.update();
          if (game.me != game.boss) {
            game.addBossFellow(4, "boss_mingxingzhu");
          } else {
            game.addBossFellow(6, "boss_mingxingzhu");
          }
          "step 3";
          var dnum = 0;
          var dead = game.dead.slice(0);
          for (var i = 0; i < dead.length; i++) {
            if (!dead[i].side && dead[i].maxHp > 0 && dead[i].parentNode == player.parentNode) {
              dead[i].revive(dead[i].maxHp);
              dnum++;
            }
          }
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side) {
              continue;
            }
            game.players[i].removeEquipTrigger();
            var hej = game.players[i].getCards("hej");
            for (var j = 0; j < hej.length; j++) {
              hej[j].discard(false);
            }
            game.players[i].hp = game.players[i].maxHp;
            game.players[i].hujia = 0;
            game.players[i].classList.remove("turnedover");
            game.players[i].removeLink();
            game.players[i].directgain(get.cards(4 - dnum));
          }
          "step 4";
          while (_status.event.name != "phaseLoop") {
            _status.event = _status.event.parent;
          }
          game.resetSkills();
          _status.paused = false;
          _status.event.player = game.boss;
          _status.event.step = 0;
          _status.roundStart = game.boss;
          game.phaseNumber = 0;
          game.roundNumber = 0;
        }
      },
      boss_shenyi: {
        unique: true,
        mod: {
          judge(player2, result2) {
            if (_status.event.type == "phase") {
              if (result2.bool == false) {
                result2.bool = null;
              } else {
                result2.bool = false;
              }
            }
          }
        },
        trigger: { player: "turnOverBefore" },
        priority: 20,
        forced: true,
        filter(event2, player2) {
          return !player2.isTurnedOver();
        },
        content() {
          trigger.cancel();
          game.log(player, "\u53D6\u6D88\u4E86\u7FFB\u9762");
        },
        ai: {
          noturn: true,
          effect: {
            target(card, player2, target2) {
              if (get.type(card) == "delay") {
                return 0.5;
              }
            }
          }
        }
      },
      honghuangzhili: {
        init(player2) {
          player2.disableSkill("honghuangzhili", "boss_shenyi");
        },
        mark: true,
        nopop: true,
        intro: {
          content: "\u3010\u795E\u88D4\u3011\u65E0\u6548\u76F4\u5230\u4E0B\u5BB6\u7684\u56DE\u5408\u5F00\u59CB"
        },
        marktext: "\u8352",
        onremove(player2) {
          player2.enableSkill("honghuangzhili", "boss_shenyi");
        },
        trigger: { global: "phaseZhunbeiBegin" },
        forced: true,
        popup: false,
        filter(event2, player2) {
          return event2.player == player2.next;
        },
        content() {
          player.removeSkill("honghuangzhili");
        }
      },
      boss_shenen: {
        mode: ["boss"],
        unique: true,
        global: "boss_shenen2"
      },
      boss_shenen2: {
        mod: {
          targetInRange(card, player2) {
            if (player2.side) {
              return true;
            }
          },
          maxHandcard(player2, num2) {
            if (!player2.side) {
              return num2 + 1;
            }
          }
        },
        trigger: { player: "phaseDrawBegin" },
        forced: true,
        sourceSkill: "boss_shenen",
        filter(event2, player2) {
          return !player2.side;
        },
        content() {
          trigger.num++;
        }
      },
      boss_fentian: {
        trigger: { source: "damageBegin1" },
        forced: true,
        filter(event2) {
          return !event2.hasNature("fire");
        },
        content() {
          trigger.hasNature("fire");
        },
        mod: {
          cardUsable(card) {
            if (get.color(card) == "red") {
              return Infinity;
            }
          },
          targetInRange(card) {
            if (get.color(card) == "red") {
              return true;
            }
          },
          wuxieRespondable(card, player2, target2) {
            if (get.color(card) == "red" && player2 != target2) {
              return false;
            }
          }
        },
        group: "boss_fentian2"
      },
      boss_fentian2: {
        trigger: { player: "useCard" },
        forced: true,
        sourceSkill: "boss_fentian",
        filter(event2, player2) {
          return get.color(event2.card) == "red";
        },
        content() {
          trigger.directHit.addArray(game.players);
          trigger.directHit.remove(player);
        }
      },
      boss_xingxia: {
        enable: "phaseUse",
        mode: ["boss"],
        filter(event2, player2) {
          if (!game.hasPlayer(function(current) {
            return current.name == "boss_yanling";
          })) {
            return false;
          }
          return !player2.storage.boss_xingxia || game.roundNumber - player2.storage.boss_xingxia >= 2;
        },
        unique: true,
        filterTarget(card, player2, target2) {
          return target2.name == "boss_yanling";
        },
        selectTarget: -1,
        line: "fire",
        content() {
          target.damage(2, "fire");
        },
        contentAfter() {
          "step 0";
          player.storage.boss_xingxia = game.roundNumber;
          player.chooseTarget(function(card, player2, target2) {
            return target2.side != player2.side;
          }).ai = function(target2) {
            return get.damageEffect(target2, player, player, "fire");
          };
          "step 1";
          if (result.bool) {
            event.target = result.targets[0];
            player.line(event.target, "fire");
            event.target.chooseToDiscard("he", { color: "red" }, "\u5F03\u7F6E\u4E00\u5F20\u7EA2\u8272\u724C\u6216\u53D7\u52301\u70B9\u706B\u7130\u4F24\u5BB3").ai = function(card) {
              var player2 = _status.event.player;
              var source = _status.event.parent.player;
              if (get.damageEffect(player2, source, player2, "fire") >= 0) {
                return 0;
              }
              return 8 - get.value(card);
            };
          } else {
            event.finish();
          }
          "step 2";
          if (!result.bool) {
            event.target.damage("fire");
          }
        },
        ai: {
          order: 6,
          result: {
            target(player2, target2) {
              if (target2.isLinked() && player2.isLinked() && get.damageEffect(player2, player2, player2, "fire") < 0) {
                return -1;
              }
              return 1;
            }
          }
        }
      },
      boss_huihuo: {
        global: "boss_huihuo2",
        unique: true,
        mod: {
          cardUsable(card, player2, num2) {
            if (card.name == "sha") {
              return num2 + 1;
            }
          }
        },
        ai: {
          revertsave: true,
          effect: {
            target(card, player2, target2) {
              if (!game.boss) {
                return;
              }
              if (card.name == "tiesuo") {
                if (_status.event.player == game.boss) {
                  return "zeroplayertarget";
                }
                return 0.5;
              }
              if (get.tag(card, "damage") || get.tag(card, "recover")) {
                if (game.boss.isLinked() && get.damageEffect(game.boss, player2, game.boss, "fire") < 0) {
                  if (game.hasPlayer(function(current) {
                    return current.isEnemyOf(game.boss) && current.isLinked();
                  })) {
                    return;
                  }
                  if (get.tag(card, "natureDamage") && target2.isLinked()) {
                    return;
                  }
                }
                if (target2.isDying()) {
                  if (player2.isEnemyOf(target2) && player2.hp >= -1) {
                    return [0, 0, 0, 1];
                  }
                  return "zeroplayertarget";
                }
                return -0.5;
              }
            }
          }
        }
      },
      boss_huihuo2: {
        trigger: { global: "dieAfter" },
        forced: true,
        globalFixed: true,
        unique: true,
        sourceSkill: "boss_huihuo",
        filter(event2, player2) {
          return event2.player.hasSkill("boss_huihuo") && event2.player.isDead() && player2.isEnemyOf(event2.player);
        },
        content() {
          trigger.player.line(player, "fire");
          player.damage("nosource", "fire", 3).animate = false;
          player.$damage(trigger.player);
          player.$damagepop(-3, "fire");
          if (lib.config.animation && !lib.config.low_performance) {
            player.$fire();
          }
          if (!event.parent.parent.boss_huihuo_logv) {
            event.parent.parent.boss_huihuo_logv = true;
            game.logv(trigger.player, "boss_huihuo", game.filterPlayer(), event.parent.parent);
          }
        }
      },
      boss_furan: {
        unique: true,
        global: "boss_furan2"
      },
      boss_furan2: {
        enable: "chooseToUse",
        filter(event2, player2) {
          return event2.type == "dying" && event2.dying.hasSkill("boss_furan") && player2.isEnemyOf(event2.dying);
        },
        filterCard(card) {
          return get.color(card) == "red";
        },
        position: "he",
        viewAs: { name: "tao" },
        prompt: "\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u6843\u4F7F\u7528",
        sourceSkill: "boss_furan",
        check(card) {
          return 8 - get.value(card);
        },
        ai: {
          order: 5,
          skillTagFilter(player2) {
            var event2 = _status.event;
            if (event2.dying && event2.dying.hasSkill("boss_furan") && player2.isEnemyOf(event2.dying)) {
              return player2.countCards("he", { color: "red" }) > 0 && _status.currentPhase != player2;
            } else {
              return false;
            }
          },
          save: true
        }
      },
      boss_chiyi: {
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return [3, 5, 7].includes(game.roundNumber);
        },
        content() {
          "step 0";
          if (game.roundNumber == 3) {
            var enemies = game.filterPlayer(function(current) {
              return current.isEnemyOf(player);
            });
            player.line(enemies, "green");
            for (var i = 0; i < enemies.length; i++) {
              enemies[i].addSkill("boss_chiyi2");
            }
            event.finish();
          } else if (game.roundNumber == 5) {
            event.targets = game.filterPlayer().sortBySeat();
            event.num = 1;
          } else {
            event.targets = game.filterPlayer(function(current) {
              return current.name == "boss_yanling";
            }).sortBySeat();
            event.num = 5;
          }
          "step 1";
          if (event.targets.length) {
            var target2 = event.targets.shift();
            player.line(target2, "fire");
            target2.damage(event.num, "fire");
            event.redo();
          }
        }
      },
      boss_chiyi2: {
        mark: true,
        marktext: "\u8D64",
        intro: {
          content: "\u53D7\u5230\u7684\u4F24\u5BB3+1"
        },
        trigger: { player: "damageBegin3" },
        forced: true,
        popup: false,
        sourceSkill: "boss_chiyi",
        content() {
          trigger.num++;
        }
      },
      boss_buchun: {
        mode: ["boss"],
        unique: true,
        group: ["boss_buchun_recover", "boss_buchun_revive"],
        subSkill: {
          revive: {
            enable: "phaseUse",
            filter(event2, player2) {
              if (!player2.storage.boss_buchun || game.roundNumber - player2.storage.boss_buchun >= 2) {
                for (var i = 0; i < game.dead.length; i++) {
                  if (game.dead[i].parentNode == player2.parentNode && game.dead[i].name == "boss_shujing") {
                    return true;
                  }
                }
              }
              return false;
            },
            content() {
              "step 0";
              player.loseHp();
              player.storage.boss_buchun = game.roundNumber;
              "step 1";
              event.targets = [];
              var dead = game.dead.slice(0);
              for (var i = 0; i < dead.length; i++) {
                if (dead[i].parentNode == player.parentNode && dead[i].name == "boss_shujing") {
                  event.targets.push(dead[i]);
                }
              }
              if (event.targets[0] == player.previousSeat) {
                event.targets.push(event.targets.shift());
              }
              "step 2";
              if (event.targets.length) {
                var target2 = event.targets.shift();
                player.line(target2, "green");
                target2.revive(1);
                target2.draw(2, false);
                target2.$draw(2);
                event.redo();
              }
              "step 3";
              game.delay();
            },
            ai: {
              order: 6,
              result: {
                player(player2, target2) {
                  if (player2.hp <= 1) {
                    return 0;
                  }
                  if (player2.hp <= 3 && game.hasPlayer(function(current) {
                    return current.name == "boss_shujing" && current.hp == 1;
                  })) {
                    if (_status.event.getRand() < 0.4) {
                      return 0;
                    }
                  }
                  if (player2.hp >= 3) {
                    return 1;
                  }
                  if (player2.hp >= 2 && player2 != game.boss) {
                    return 1;
                  }
                  if (game.hasPlayer(function(current) {
                    return current.name == "boss_shujing";
                  })) {
                    return 0;
                  }
                  return 1;
                }
              }
            }
          },
          recover: {
            enable: "phaseUse",
            filter(event2, player2) {
              if (!player2.storage.boss_buchun || game.roundNumber - player2.storage.boss_buchun >= 2) {
                for (var i = 0; i < game.dead.length; i++) {
                  if (game.dead[i].parentNode == player2.parentNode && game.dead[i].name == "boss_shujing") {
                    return false;
                  }
                }
                return true;
              }
              return false;
            },
            prompt: "\u4EE4\u4E00\u540D\u5DF1\u65B9\u89D2\u8272\u56DE\u590D2\u70B9\u4F53\u529B",
            filterTarget(card, player2, target2) {
              return target2.isFriendOf(player2) && target2.isDamaged();
            },
            content() {
              target.recover(2);
              player.storage.boss_buchun = game.roundNumber;
            },
            ai: {
              order: 6,
              result: {
                target(player2, target2) {
                  var num2 = 1;
                  if (target2.maxHp - target2.hp >= 2) {
                    num2 = 1.5;
                  }
                  return 1.5 * get.recoverEffect(target2, player2, target2);
                }
              }
            }
          }
        }
      },
      boss_cuidu: {
        trigger: { source: "damageEnd" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          if (event2._notrigger.includes(event2.player)) {
            return false;
          }
          return event2.player.isIn() && event2.player.isEnemyOf(player2) && !event2.player.hasSkill("boss_zhongdu");
        },
        logTarget: "player",
        content() {
          trigger.player.addSkill("boss_zhongdu");
          var boss = game.findPlayer(function(current) {
            return current.name == "boss_mushengoumang";
          });
          if (boss) {
            boss.draw();
          }
        }
      },
      boss_zhongdu: {
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        mark: true,
        nopop: true,
        temp: true,
        intro: {
          content: "\u9501\u5B9A\u6280\uFF0C\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u8FDB\u884C\u5224\u5B9A\uFF0C\u82E5\u7ED3\u679C\u4E0D\u4E3A\u7EA2\u6843\uFF0C\u4F60\u53D7\u52301\u70B9\u65E0\u6765\u6E90\u7684\u4F24\u5BB3\uFF0C\u82E5\u7ED3\u679C\u4E0D\u4E3A\u9ED1\u6843\uFF0C\u4F60\u5931\u53BB\u6B64\u6280\u80FD"
        },
        content() {
          "step 0";
          player.judge(function(card) {
            var suit = get.suit(card);
            if (suit == "spade") {
              return -1;
            }
            if (suit == "heart") {
              return 1;
            }
            return 0;
          });
          "step 1";
          if (result.suit != "heart") {
            player.damage("nosource");
          }
          if (result.suit != "spade") {
            player.removeSkill("boss_zhongdu");
          }
        }
      },
      boss_qingyi: {
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return [3, 5, 7].includes(game.roundNumber);
        },
        content() {
          "step 0";
          if (game.roundNumber == 7) {
            var goumang, shujing;
            for (var i = 0; i < game.players.length; i++) {
              if (game.players[i].name == "boss_mushengoumang") {
                goumang = game.players[i];
              }
              if (game.players[i].name == "boss_shujing") {
                shujing = game.players[i];
              }
            }
            if (!goumang || !shujing) {
              for (var i = 0; i < game.dead.length; i++) {
                if (game.dead[i].parentNode != player.parentNode) {
                  continue;
                }
                if (game.dead[i].name == "boss_mushengoumang") {
                  goumang = game.dead[i];
                }
                if (game.dead[i].name == "boss_shujing") {
                  shujing = game.dead[i];
                }
              }
            }
            event.targets = [];
            if (goumang) {
              event.targets.push(goumang);
            }
            if (shujing) {
              event.targets.push(shujing);
            }
            event.command = "revive";
          } else if (game.roundNumber == 5) {
            event.targets = game.filterPlayer(function(current) {
              return current.isEnemyOf(player);
            }).sortBySeat();
            event.command = "loseHp";
          } else {
            event.targets = game.filterPlayer(function(current) {
              return current.isFriendOf(player);
            }).sortBySeat();
            event.command = "recover";
          }
          "step 1";
          if (event.targets.length) {
            var target2 = event.targets.shift();
            player.line(target2, "green");
            if (event.command == "revive") {
              player.line(target2, "green");
              if (target2.isDead()) {
                target2.maxHp++;
                target2.revive(3);
              } else {
                target2.gainMaxHp();
                target2.recover(3);
              }
              target2.draw(3, false);
              target2.$draw(3);
              event.delay = true;
            } else {
              target2[event.command]();
            }
            event.redo();
          }
          "step 2";
          if (event.delay) {
            game.delay();
          }
        }
      },
      boss_qizuo: {
        trigger: { player: "useCardAfter" },
        filter(event2, player2) {
          if (event2.parent.name == "boss_qizuo") {
            return false;
          }
          if (!event2.targets || !event2.card) {
            return false;
          }
          if (event2.card && event2.card.name == "wuxie") {
            return false;
          }
          var type2 = get.type(event2.card);
          if (type2 != "trick") {
            return false;
          }
          var card = game.createCard(event2.card.name, event2.card.suit, event2.card.number, event2.card.nature);
          var targets2 = event2._targets || event2.targets;
          for (var i = 0; i < targets2.length; i++) {
            if (!targets2[i].isIn()) {
              return false;
            }
            if (!player2.canUse({ name: event2.card.name }, targets2[i], false, false)) {
              return false;
            }
          }
          return true;
        },
        check(event2, player2) {
          if (event2.card.name == "tiesuo") {
            return false;
          }
          return true;
        },
        content() {
          var card = game.createCard(trigger.card.name, trigger.card.suit, trigger.card.number, trigger.card.nature);
          player.useCard(card, (trigger._targets || trigger.targets).slice(0));
        },
        ai: {
          threaten: 1.3
        }
      },
      boss_guimou: {
        trigger: { player: "phaseJieshuBegin" },
        frequent: true,
        content() {
          var list = game.filterPlayer(function(target3) {
            return target3 != player && !target3.isMad();
          });
          if (list.length) {
            var target2 = list.randomGet();
            player.line(target2, "green");
            target2.goMad({ player: "phaseAfter" });
          }
        }
      },
      boss_yuance: {
        trigger: { global: "damageEnd" },
        filter(event2) {
          return event2.source && event2.source != event2.player && event2.source.isAlive() && event2.player.isAlive();
        },
        direct: true,
        content() {
          "step 0";
          var att1 = get.attitude(player, trigger.player);
          var att2 = get.attitude(player, trigger.source);
          var targets2 = player.getEnemies();
          var stop = false;
          for (var i = 0; i < targets2.length; i++) {
            var skills = targets2[i].getSkills();
            for (var j = 0; j < skills.length; j++) {
              if (get.tag(skills[j], "rejudge", targets2[i])) {
                stop = true;
                break;
              }
            }
          }
          var rand = Math.random() < 0.5 ? "\u9009\u9879\u4E00" : "\u9009\u9879\u4E8C";
          var sourcename = get.translation(trigger.source);
          var playername = get.translation(trigger.player);
          player.chooseControl("\u9009\u9879\u4E00", "\u9009\u9879\u4E8C", "cancel2", function() {
            if (att1 == 0 && att2 == 0) {
              return rand;
            }
            if (att1 * att2 >= 0) {
              if (att1 + att2 > 0) {
                return "\u9009\u9879\u4E8C";
              } else {
                return "\u9009\u9879\u4E00";
              }
            } else {
              if (trigger.player.isHealthy() && trigger.source.isHealthy()) {
                return rand;
              }
              if (trigger.player.isHealthy()) {
                if (att1 < 0) {
                  return "\u9009\u9879\u4E8C";
                }
                if (att1 > 0 && !stop) {
                  return "\u9009\u9879\u4E00";
                }
              }
              if (trigger.source.isHealthy()) {
                if (att2 < 0) {
                  return "\u9009\u9879\u4E8C";
                }
                if (att2 > 0 && !stop) {
                  return "\u9009\u9879\u4E00";
                }
              }
              if (stop) {
                return "cancel2";
              }
              return rand;
            }
          }).set("prompt", get.prompt("boss_yuance")).set("choiceList", ["\u82E5\u5224\u5B9A\u7ED3\u679C\u4E3A\u9ED1\u8272\uFF0C" + playername + "\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u5426\u5219" + sourcename + "\u5931\u53BB1\u70B9\u4F53\u529B", "\u82E5\u5224\u5B9A\u7ED3\u679C\u4E3A\u7EA2\u8272\uFF0C" + playername + "\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u5426\u5219" + sourcename + "\u56DE\u590D1\u70B9\u4F53\u529B"]);
          "step 1";
          var att1 = get.attitude(player, trigger.player);
          var att2 = get.attitude(player, trigger.source);
          if (result.control == "\u9009\u9879\u4E00") {
            event.type = 1;
            player.judge(function(card) {
              if (get.color(card) == "black") {
                if (att1 > 0) {
                  return -1;
                }
                if (att1 < 0) {
                  return 1;
                }
              } else {
                if (att2 > 0) {
                  return -1;
                }
                if (att2 < 0) {
                  return 1;
                }
              }
              return 0;
            });
          } else if (result.control == "\u9009\u9879\u4E8C") {
            event.type = 2;
            player.judge(function(card) {
              if (get.color(card) == "red") {
                if (trigger.player.isDamaged()) {
                  if (att1 > 0) {
                    return 1;
                  }
                  if (att1 < 0) {
                    return -1;
                  }
                }
              } else {
                if (trigger.source.isDamaged()) {
                  if (att2 > 0) {
                    return 1;
                  }
                  if (att2 < 0) {
                    return -1;
                  }
                }
              }
              return 0;
            });
          } else {
            event.finish();
          }
          "step 2";
          if (event.type == 1) {
            if (result.color == "black") {
              trigger.player.loseHp();
            } else {
              trigger.source.loseHp();
            }
          } else {
            if (result.color == "red") {
              trigger.player.recover();
            } else {
              trigger.source.recover();
            }
          }
        }
      },
      boss_guixin: {
        trigger: { global: "drawAfter" },
        forced: true,
        logTarget: "player",
        filter(event2, player2) {
          return event2.result && event2.result.length >= 2 && event2.player != player2;
        },
        content() {
          "step 0";
          trigger.player.chooseCard(
            function(card) {
              return trigger.result.includes(card);
            },
            "\u5F52\u5FC3\uFF1A\u4EA4\u7ED9" + get.translation(player) + "\u4E00\u5F20\u724C",
            true
          );
          "step 1";
          if (result.bool) {
            player.gain(result.cards, trigger.player);
            trigger.player.$give(1, player);
          }
        }
      },
      xiongcai: {
        unique: true,
        trigger: { player: "phaseAfter" },
        direct: true,
        init(player2) {
          player2.storage.xiongcai = [];
        },
        intro: {
          content: "characters"
        },
        content() {
          "step 0";
          "step 1";
          player.logSkill("xiongcai");
          var list = [];
          var list2 = [];
          var players = game.players.concat(game.dead);
          for (var i = 0; i < players.length; i++) {
            list2.add(players[i].name);
            list2.add(players[i].name1);
            list2.add(players[i].name2);
          }
          for (var i in lib.character) {
            if (lib.character[i][1] != "wei") {
              continue;
            }
            if (lib.character[i].isBoss) {
              continue;
            }
            if (lib.character[i].isMinskin) {
              continue;
            }
            if (player.storage.xiongcai.includes(i)) {
              continue;
            }
            if (list2.includes(i)) {
              continue;
            }
            list.push(i);
          }
          var name = list.randomGet();
          player.storage.xiongcai.push(name);
          player.markSkill("xiongcai");
          var skills = lib.character[name][3];
          for (var i = 0; i < skills.length; i++) {
            player.addSkill(skills[i]);
          }
          event.dialog = ui.create.dialog('<div class="text center">' + get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u96C4\u624D\u3011", [[name], "character"]);
          game.delay(2);
          "step 2";
          event.dialog.close();
        }
      },
      xiaoxiong: {
        trigger: { global: "useCardAfter" },
        forced: true,
        unique: true,
        forceunique: true,
        filter(event2, player2) {
          var type2 = get.type(event2.card, "trick");
          return event2.player != player2 && (type2 == "basic" || type2 == "trick");
        },
        content() {
          player.gain(game.createCard(trigger.card), "gain2");
        },
        group: "xiaoxiong_damage",
        subSkill: {
          damage: {
            trigger: { global: "phaseJieshuBegin" },
            forced: true,
            filter(event2, player2) {
              return event2.player != player2 && event2.player.countUsed() == 0;
            },
            logTarget: "player",
            content() {
              trigger.player.damage();
            }
          }
        }
      },
      boss_zhangwu: {
        global: "boss_zhangwu_ai",
        trigger: { player: "damageEnd" },
        check(event2, player2) {
          return event2.source && event2.source.isIn() && get.damageEffect(event2.source, player2, player2) > 0;
        },
        filter(event2) {
          return event2.source && event2.source.isAlive();
        },
        direct: true,
        logTarget: "source",
        content() {
          "step 0";
          player.chooseToDiscard(get.prompt("boss_zhangwu", trigger.source), "he", [1, Infinity], "allowChooseAll").set("ai", function(card) {
            const { player: player2, target: target2 } = get.event();
            if (get.attitude(player2, target2) < 0) {
              return 8 - get.value(card);
            }
            return 0;
          }).set("target", trigger.source).set("logSkill", ["boss_zhangwu", trigger.source]);
          "step 1";
          if (result.bool) {
            var num2 = result.cards.length;
            var cnum = get.cnNumber(num2);
            event.num = num2;
            trigger.source.chooseToDiscard("he", "\u7AE0\u6B66\uFF1A\u5F03\u7F6E" + cnum + "\u5F20\u724C\uFF0C\u6216\u53D6\u6D88\u5E76\u53D7\u5230" + cnum + "\u70B9\u4F24\u5BB3", num2).set("ai", function(card) {
              if (!trigger.source.hasSkillTag("nodamage", null, {
                source: player
              })) {
                return 10 - get.value(card);
              }
              return 0;
            });
          } else {
            event.finish();
          }
          "step 2";
          if (!result.bool) {
            trigger.source.damage(event.num);
          }
        },
        ai: {
          maixie: true,
          maixie_hp: true,
          effect: {
            target(card, player2, target2) {
              if (get.tag(card, "damage") && get.attitude(target2, player2) < 0 && player2.countCards("he") < target2.countCards("he")) {
                return [0, 2];
              }
            }
          }
        }
      },
      boss_zhangwu_ai: {
        ai: {
          effect: {
            target_use(card, player2, target2) {
              if (get.tag(card, "recover") && card.name != "recover") {
                for (var i = 0; i < game.players.length; i++) {
                  if (game.players[i].hasSkill("xiaoxiong") && get.attitude(target2, game.players[i]) < 0) {
                    return "zeroplayertarget";
                  }
                }
              }
            }
          }
        }
      },
      yueyin: {
        unique: true,
        mark: true,
        intro: {
          content(storage, player2) {
            var str = "\u6263\u51CF" + (7 - player2.storage.xiangxing_count) + "\u70B9\u4F53\u529B\u540E\u5931\u53BB\u4E0B\u4E00\u679A\u661F\uFF1B";
            str += "\u9632\u6B62\u79B3\u661F\u4F24\u5BB3\u6761\u4EF6\uFF1A" + lib.translate["xiangxing" + player2.storage.xiangxing + "_info"];
            return str;
          },
          markcount(storage, player2) {
            return Math.max(0, 7 - player2.storage.xiangxing_count);
          }
        },
        skipDamage: {
          x7(player2) {
            return player2.countCards("h") == 0;
          },
          x6(player2, event2) {
            if (event2.hasNature) {
              return event2.hasNature("fire");
            }
          },
          x5(player2, event2) {
            if (event2.hasNature) {
              return event2.hasNature("thunder");
            }
          },
          x4(player2, event2) {
            return event2.name == "loseHp";
          },
          x3(player2, event2) {
            return game.hasPlayer(function(current) {
              return current != player2 && current.countCards("e") >= 4;
            });
          },
          x2(player2) {
            return player2.countCards("j") >= 2;
          },
          x1() {
            return game.players.length == 2;
          }
        },
        ai: {
          combo: "xiangxing",
          neg: true,
          effect: {
            target(card, player2, target2) {
              if (!target2.hasSkill("xiangxing") || !target2.storage.xiangxing || target2.storage.xiangxing_count < 6) {
                return;
              }
              switch (target2.storage.xiangxing) {
                case 7:
                  if (get.tag(card, "discard") || get.tag(card, "lose")) {
                    if (player2 !== target2) {
                      return [1, 0, 1, 6 / (1 + target2.countCards("h"))];
                    }
                  }
                  if (get.tag(card, "damage") || get.tag(card, "loseHp")) {
                    if (target2.countCards("h")) {
                      return [1, 7, 1, -7];
                    }
                  }
                  break;
                case 6:
                  if (typeof card === "object" && game.hasNature(card, "fire")) {
                    return;
                  }
                  if (get.tag(card, "damage") || get.tag(card, "loseHp")) {
                    return [1, 6, 1, -6];
                  }
                  break;
                case 5:
                  if (typeof card !== "object" || game.hasNature(card, "thunder")) {
                    return;
                  }
                  if (get.tag(card, "damage") || get.tag(card, "loseHp")) {
                    return [1, 5, 1, -5];
                  }
                  break;
                case 4:
                  if (get.tag(card, "damage")) {
                    return [1, 2, 1, -2];
                  }
                  if (get.tag(card, "loseHp")) {
                    return [1, -4];
                  }
                  break;
                case 3:
                  if (get.tag(card, "damage") || get.tag(card, "loseHp")) {
                    if (!game.hasPlayer((current) => {
                      return current !== target2 && current.countCards("e") >= 4;
                    })) {
                      return [1, 3, 1, -3];
                    }
                  }
                  break;
                case 2:
                  if (typeof card === "object" && get.type(card) === "delay") {
                    if (target2.countCards("j")) {
                      return [1, -4];
                    }
                  }
                  if (get.tag(card, "damage") || get.tag(card, "loseHp")) {
                    if (target2.countCards("j") <= 2) {
                      return [1, 2, 1, -3];
                    }
                  }
                  break;
                case 1:
                  if (game.players.length !== 2) {
                    return [1, 2, 1, -3];
                  }
              }
            }
          }
        }
      },
      xiangxing: {
        unique: true,
        init(player2) {
          player2.storage.xiangxing = 7;
          player2.storage.xiangxing_count = 0;
          player2.addSkill("xiangxing7");
        },
        mark: true,
        intro: {
          content: "\u5F53\u524D\u6709#\u679A\u661F"
        },
        trigger: { player: ["damageEnd", "loseHpEnd"] },
        forced: true,
        popup: false,
        content() {
          "step 0";
          var num2 = trigger.num;
          if (num2) {
            player.storage.xiangxing_count += num2;
          }
          if (player.storage.xiangxing_count >= 7) {
            if (player.hasSkill("yueyin") && lib.skill.yueyin.skipDamage["x" + player.storage.xiangxing](player, trigger)) {
              event.goto(3);
            }
            player.removeSkill("xiangxing" + player.storage.xiangxing);
            player.storage.xiangxing--;
            player.storage.xiangxing_count = 0;
            player.updateMarks();
            if (player.storage.xiangxing) {
              player.addSkill("xiangxing" + player.storage.xiangxing);
            } else {
              player.awakenSkill(event.name);
            }
            player.popup("xiangxing");
            game.log(player, "\u5931\u53BB\u4E86\u4E00\u679A\u661F");
          } else {
            player.updateMarks();
            event.finish();
          }
          "step 1";
          var list = game.filterPlayer();
          list.remove(player);
          list.sort(lib.sort.seat);
          var list2 = [];
          for (var i = 0; i < list.length; i++) {
            list2.push(0);
          }
          for (var i = 0; i < 7; i++) {
            list2[Math.floor(Math.random() * list2.length)]++;
          }
          event.list = list;
          event.list2 = list2;
          "step 2";
          if (event.list.length) {
            var target2 = event.list.shift();
            target2.damage(event.list2.shift(), "thunder");
            player.line(target2, "thunder");
            event.redo();
          }
          "step 3";
          if (player.storage.xiangxing == 0) {
            player.maxHp = 3;
            player.update();
          }
        }
      },
      fengqi: {
        trigger: { player: ["phaseZhunbeiBegin", "phaseJieshuBegin"] },
        direct: true,
        content() {
          "step 0";
          var list = { basic: [], equip: [], trick: [], delay: [] };
          for (var i = 0; i < lib.inpile.length; i++) {
            var name = lib.inpile[i];
            var info = lib.card[name];
            if (info.autoViewAs || name == "yuansuhuimie") {
              continue;
            }
            if (lib.filter.cardEnabled({ name }, player)) {
              if (!list[info.type]) {
                list[info.type] = [];
              }
              list[info.type].push([get.translation(lib.card[name].type), "", name]);
            }
          }
          list.trick.sort(lib.sort.name);
          var dialog = ui.create.dialog("\u98CE\u8D77", [list.trick, "vcard"]);
          var rand1 = Math.random() < 1 / 3;
          var rand2 = Math.random() < 0.5;
          var rand3 = Math.random() < 1 / 3;
          var rand4 = Math.random() < 1 / 3;
          player.chooseButton(dialog).ai = function(button) {
            var name2 = button.link[2];
            if (player.hp <= 1) {
              switch (name2) {
                case "zhiliaobo":
                  return 1;
                case "dunpaigedang":
                  return 0.8;
                case "nanman":
                  return 0.5;
                default:
                  return 0;
              }
            }
            if (rand4 && player.countCards("h") <= 1) {
              switch (name2) {
                case "zengbin":
                  return 1;
                case "wuzhong":
                  return 0.8;
                default:
                  return 0;
              }
            }
            if (player.hasSkill("qinglonglingzhu")) {
              if (rand2) {
                return name2 == "chiyuxi" ? 0.8 : 0;
              }
              return name2 == "jingleishan" ? 0.8 : 0;
            }
            if (rand2) {
              return name2 == "wanjian" ? 0.8 : 0;
            }
            return name2 == "nanman" ? 0.8 : 0;
          };
          "step 1";
          if (result.bool) {
            player.chooseUseTarget(result.links[0][2], true, false);
          }
        },
        ai: {
          threaten: 3
        }
      },
      gaiming: {
        trigger: { player: "judgeBefore" },
        direct: true,
        priority: 1,
        unique: true,
        content() {
          "step 0";
          event.cards = get.cards(7);
          player.chooseCardButton(true, event.cards, "\u6539\u547D\uFF1A\u9009\u62E9\u4E00\u5F20\u724C\u4F5C\u4E3A\u4F60\u7684" + trigger.judgestr + "\u5224\u5B9A\u7ED3\u679C").ai = function(button) {
            if (get.attitude(player, trigger.player) > 0) {
              return 1 + trigger.judge(button.link);
            }
            if (get.attitude(player, trigger.player) < 0) {
              return 1 - trigger.judge(button.link);
            }
            return 0;
          };
          "step 1";
          if (!result.bool) {
            event.finish();
            return;
          }
          player.logSkill("gaiming", trigger.player);
          var card = result.links[0];
          event.cards.remove(card);
          var judgestr = get.translation(trigger.player) + "\u7684" + trigger.judgestr + "\u5224\u5B9A";
          event.videoId = lib.status.videoId++;
          event.dialog = ui.create.dialog(judgestr);
          event.dialog.classList.add("center");
          event.dialog.videoId = event.videoId;
          game.addVideo("judge1", player, [get.cardInfo(card), judgestr, event.videoId]);
          for (var i = 0; i < event.cards.length; i++) {
            event.cards[i].discard();
          }
          var node;
          if (game.chess) {
            node = card.copy("thrown", "center", ui.arena).addTempClass("start");
          } else {
            node = player.$throwordered(card.copy(), true);
          }
          node.classList.add("thrownhighlight");
          ui.arena.classList.add("thrownhighlight");
          if (card) {
            trigger.cancel();
            trigger.result = {
              card,
              judge: trigger.judge(card),
              node,
              number: get.number(card),
              suit: get.suit(card),
              color: get.color(card)
            };
            if (trigger.result.judge > 0) {
              trigger.result.bool = true;
              trigger.player.popup("\u6539\u547D\u6210\u529F");
            }
            if (trigger.result.judge < 0) {
              trigger.result.bool = false;
              trigger.player.popup("\u6539\u547D\u5931\u8D25");
            }
            game.log(trigger.player, "\u7684\u5224\u5B9A\u7ED3\u679C\u4E3A", card);
            trigger.direct = true;
            trigger.position.appendChild(card);
            game.delay(2);
          } else {
            event.finish();
          }
          "step 2";
          ui.arena.classList.remove("thrownhighlight");
          event.dialog.close();
          game.addVideo("judge2", null, event.videoId);
          ui.clear();
          var card = trigger.result.card;
          trigger.position.appendChild(card);
          trigger.result.node.delete();
          game.delay();
        },
        ai: {
          effect: {
            target(card, player2, target2) {
              if (typeof card !== "object" || get.type(card) !== "delay") {
                return;
              }
              if (target2.storage.xiangxing === 2 && target2.storage.xiangxing_count > 4 && target2.hasSkill("xiangxing") && target2.hasSkill("yueyin")) {
                return;
              }
              return 0.13;
            }
          }
        }
      },
      tiandao: {
        audio: true,
        trigger: { global: "judge" },
        filter(event2, player2) {
          return player2.countCards("hes") > 0;
        },
        async cost(event2, trigger2, player2) {
          event2.result = await player2.chooseCard(`${get.translation(trigger2.player)}\u7684${trigger2.judgestr || ""}\u5224\u5B9A\u4E3A${get.translation(trigger2.player.judging[0])}\uFF0C${get.prompt(event2.skill)}`, "hes", (card) => {
            const player3 = get.player();
            const mod2 = game.checkMod(card, player3, "unchanged", "cardEnabled2", player3);
            if (mod2 != "unchanged") {
              return mod2;
            }
            const mod = game.checkMod(card, player3, "unchanged", "cardRespondable", player3);
            if (mod != "unchanged") {
              return mod;
            }
            return true;
          }).set("ai", (card) => {
            const trigger3 = get.event().getTrigger();
            const { player: player3, judging } = get.event();
            const result2 = trigger3.judge(card) - trigger3.judge(judging);
            const attitude = get.attitude(player3, trigger3.player);
            if (attitude == 0 || result2 == 0) {
              return 0;
            }
            if (attitude > 0) {
              return result2;
            } else {
              return -result2;
            }
          }).set("judging", trigger2.player.judging[0]).forResult();
        },
        popup: false,
        async content(event2, trigger2, player2) {
          const next = player2.respond(event2.cards, event2.name, "highlight", "noOrdering");
          await next;
          const { cards: cards2 } = next;
          if (cards2 == null ? void 0 : cards2.length) {
            player2.$gain2(trigger2.player.judging[0]);
            await player2.gain(trigger2.player.judging[0]);
            trigger2.player.judging[0] = cards2[0];
            trigger2.orderingCards.addArray(cards2);
            game.log(trigger2.player, "\u7684\u5224\u5B9A\u724C\u6539\u4E3A", cards2);
            await game.delay(2);
          }
        },
        ai: {
          rejudge: true,
          tag: { rejudge: 1 },
          threaten: 1.5
        }
      },
      lianji: {
        audio: true,
        enable: "phaseUse",
        usable: 1,
        filterTarget(card, player2, target2) {
          if (player2 == target2) {
            return false;
          }
          return target2.countCards("h") > 0;
        },
        selectTarget: 2,
        multitarget: true,
        multiline: true,
        filter(event2, player2) {
          return player2.countCards("h") > 0;
        },
        prepare: "throw",
        discard: false,
        filterCard: true,
        check(card) {
          return 6 - get.value(card);
        },
        content() {
          "step 0";
          if (targets[0].countCards("h") && targets[1].countCards("h")) {
            targets[0].chooseToCompare(targets[1]);
          } else {
            event.finish();
          }
          "step 1";
          if (result.bool) {
            targets[0].gain(cards);
            targets[0].$gain2(cards);
            targets[1].damage(targets[0]);
          } else {
            targets[1].gain(cards);
            targets[1].$gain2(cards);
            targets[0].damage(targets[1]);
          }
        },
        ai: {
          expose: 0.3,
          threaten: 2,
          order: 9,
          result: {
            target: -1
          }
        }
      },
      mazui: {
        audio: true,
        enable: "phaseUse",
        usable: 1,
        filterCard: { color: "black" },
        filterTarget(card, player2, target2) {
          return !target2.hasSkill("mazui2");
        },
        check(card) {
          return 6 - get.value(card);
        },
        discard: false,
        prepare: "give",
        content() {
          target.storage.mazui2 = cards[0];
          target.addSkill("mazui2");
          game.addVideo("storage", target, ["mazui2", get.cardInfo(target.storage.mazui2), "card"]);
        },
        ai: {
          expose: 0.2,
          result: {
            target(player2, target2) {
              return -target2.hp;
            }
          },
          order: 4,
          threaten: 1.2
        }
      },
      mazui2: {
        trigger: { source: "damageBegin1" },
        forced: true,
        mark: true,
        sourceSkill: "mazui",
        // intro: {
        // 	content: "expansion",
        // 	markcount: "expansion",
        // },
        filter(event2) {
          return event2.num > 0;
        },
        content() {
          trigger.num--;
          player.addSkill("mazui3");
          player.removeSkill("mazui2");
        },
        intro: {
          content: "card"
        }
      },
      mazui3: {
        trigger: { source: ["damageEnd", "damageZero"] },
        forced: true,
        popup: false,
        sourceSkill: "mazui",
        content() {
          player.gain(player.storage.mazui2, "gain2");
          game.log(player, "\u83B7\u5F97\u4E86", player.storage.mazui2);
          player.removeSkill("mazui3");
          delete player.storage.mazui2;
        }
      },
      yunshen: {
        trigger: { player: ["respond", "useCard"] },
        filter(event2, player2) {
          return event2.card.name == "shan";
        },
        frequent: true,
        init(player2) {
          player2.storage.yunshen = 0;
        },
        content() {
          player.storage.yunshen++;
          player.markSkill("yunshen");
        },
        ai: {
          effect: {
            target_use(card, player2, target2) {
              if (get.tag(card, "respondShan")) {
                var shans = target2.countCards("h", "shan");
                var hs = target2.countCards("h");
                if (shans > 1) {
                  return [1, 1];
                }
                if (shans && hs > 2) {
                  return [1, 1];
                }
                if (shans) {
                  return [1, 0.5];
                }
                if (hs > 2) {
                  return [1, 0.3];
                }
                if (hs > 1) {
                  return [1, 0.2];
                }
                return [1.2, 0];
              }
            }
          },
          threaten: 0.8
        },
        intro: {
          content: "mark"
        },
        group: "yunshen2"
      },
      yunshen2: {
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        filter(event2, player2) {
          return player2.storage.yunshen > 0;
        },
        content() {
          player.draw(player.storage.yunshen);
          player.storage.yunshen = 0;
          player.unmarkSkill("yunshen");
        },
        mod: {
          globalTo(from, to, distance) {
            if (typeof to.storage.yunshen == "number") {
              return distance + to.storage.yunshen;
            }
          }
        }
      },
      lingbo: {
        audio: ["qingguo", 2],
        trigger: { player: ["respond", "useCard"] },
        filter(event2, player2) {
          return event2.card.name == "shan";
        },
        frequent: true,
        content() {
          player.draw(2);
        },
        ai: {
          mingzhi: false,
          effect: {
            target_use(card, player2, target2) {
              if (get.tag(card, "respondShan")) {
                var shans = target2.countCards("h", "shan");
                var hs = target2.countCards("h");
                if (shans > 1) {
                  return [0, 1];
                }
                if (shans && hs > 2) {
                  return [0, 1];
                }
                if (shans) {
                  return [0, 0];
                }
                if (hs > 2) {
                  return [0, 0];
                }
                if (hs > 1) {
                  return [1, 0.5];
                }
                return [1.5, 0];
              }
            }
          },
          threaten: 0.8
        }
      },
      jiaoxia: {
        audio: 2,
        trigger: { target: "useCardToTargeted" },
        filter(event2, player2) {
          return event2.card && get.color(event2.card) == "red";
        },
        frequent: true,
        content() {
          player.draw();
        },
        ai: {
          effect(card, player2, target2) {
            if (get.color(card) == "red") {
              return [1, 1];
            }
          }
        }
      },
      boss_nbianshenx: {},
      boss_jingjue: {
        inherit: "boss_danshu"
      },
      boss_renxing: {
        trigger: { global: ["damageEnd", "recoverEnd"] },
        forced: true,
        filter(event2, player2) {
          return _status.currentPhase != player2;
        },
        content() {
          player.draw();
        }
      },
      boss_ruizhi: {
        trigger: { global: "phaseZhunbeiBegin" },
        forced: true,
        filter(event2, player2) {
          return event2.player != player2 && (event2.player.countCards("h") > 1 || event2.player.countCards("e") > 1);
        },
        content() {
          "step 0";
          player.line(trigger.player, "green");
          var next = trigger.player.chooseCard(true, "\u9009\u62E9\u4FDD\u7559\u4E00\u5F20\u624B\u724C\u548C\u4E00\u5F20\u88C5\u5907\u533A\u5185\u7684\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u5176\u5B83\u724C", "he", function(card) {
            switch (get.position(card)) {
              case "h": {
                if (ui.selected.cards.length) {
                  return get.position(ui.selected.cards[0]) == "e";
                } else {
                  return trigger.player.countCards("h") > 1;
                }
              }
              case "e": {
                if (ui.selected.cards.length) {
                  return get.position(ui.selected.cards[0]) == "h";
                } else {
                  return trigger.player.countCards("e") > 1;
                }
              }
            }
          });
          var num2 = 0;
          if (trigger.player.countCards("h") > 1) {
            num2++;
          }
          if (trigger.player.countCards("e") > 1) {
            num2++;
          }
          next.selectCard = [num2, num2];
          next.ai = function(card) {
            return get.value(card);
          };
          "step 1";
          if (result.bool) {
            var he = [];
            var hs = trigger.player.getCards("h");
            var es = trigger.player.getCards("e");
            if (hs.length > 1) {
              he = he.concat(hs);
            }
            if (es.length > 1) {
              he = he.concat(es);
            }
            for (var i = 0; i < result.cards.length; i++) {
              he.remove(result.cards[i]);
            }
            trigger.player.discard(he);
          }
        }
      },
      boss_nbaonu: {
        group: ["boss_nbaonu_sha"],
        trigger: { player: "phaseDrawBegin" },
        forced: true,
        priority: -1,
        content() {
          if (player.hp > 4) {
            trigger.num = 4 + Math.floor(Math.random() * (player.hp - 3));
          } else {
            trigger.num = 4;
          }
        },
        subSkill: {
          sha: {
            mod: {
              cardUsable(card, player2, num2) {
                if (card.name == "sha" && player2.hp < 5) {
                  return Infinity;
                }
              }
            },
            trigger: { source: "damageBegin1" },
            filter(event2, player2) {
              return event2.card && event2.card.name == "sha" && event2.notLink() && player2.hp < 5;
            },
            forced: true,
            content() {
              trigger.num++;
            }
          }
        }
      },
      boss_shouyi: {
        mod: {
          targetInRange() {
            return true;
          }
        }
      },
      boss_mengtai: {
        group: ["boss_mengtai_begin", "boss_mengtai_draw", "boss_mengtai_use", "boss_mengtai_discard", "boss_mengtai_end"],
        subSkill: {
          begin: {
            trigger: { player: "phaseZhunbeiBegin" },
            forced: true,
            popup: false,
            content() {
              player.storage.boss_mengtai_draw = true;
              player.storage.boss_mengtai_use = true;
            }
          },
          draw: {
            trigger: { player: "phaseDrawBegin" },
            forced: true,
            popup: false,
            content() {
              player.storage.boss_mengtai_draw = false;
            }
          },
          use: {
            trigger: { player: "phaseUseBegin" },
            forced: true,
            popup: false,
            content() {
              player.storage.boss_mengtai_use = false;
            }
          },
          discard: {
            trigger: { player: "phaseDiscardBefore" },
            forced: true,
            filter(event2, player2) {
              if (player2.storage.boss_mengtai_use) {
                return true;
              }
              return false;
            },
            content() {
              trigger.cancel();
            }
          },
          end: {
            trigger: { player: "phaseJieshuBegin" },
            forced: true,
            filter(event2, player2) {
              if (player2.storage.boss_mengtai_draw) {
                return true;
              }
              return false;
            },
            content() {
              player.draw(3);
            }
          }
        }
      },
      boss_nbianshen: {
        trigger: { player: "phaseBefore" },
        forced: true,
        popup: false,
        priority: 25,
        fixed: true,
        filter(event2, player2) {
          if (player2.name == "boss_nianshou_heti" || player2.storage.boss_nbianshen) {
            return true;
          }
          return false;
        },
        content() {
          if (player.storage.boss_nbianshen) {
            var hp = player.hp, maxHp = player.maxHp, hujia = player.hujia;
            player.init("boss_nianshou_" + player.storage.boss_nbianshen_next);
            player.storage.boss_nbianshen.remove(player.storage.boss_nbianshen_next);
            if (!player.storage.boss_nbianshen.length) {
              player.storage.boss_nbianshen = ["jingjue", "renxing", "ruizhi", "baonu"];
            }
            player.storage.boss_nbianshen_next = player.storage.boss_nbianshen.randomGet(player.storage.boss_nbianshen_next);
            player.hp = hp;
            player.maxHp = maxHp;
            player.hujia = hujia;
            player.update();
          } else {
            player.storage.boss_nbianshen = ["jingjue", "renxing", "ruizhi", "baonu"];
            player.storage.boss_nbianshen_next = player.storage.boss_nbianshen.randomGet();
            player.markSkill("boss_nbianshen");
          }
        },
        intro: {
          content(storage, player2) {
            var map = {
              jingjue: "\u8B66\u89C9",
              renxing: "\u4EFB\u6027",
              ruizhi: "\u777F\u667A",
              baonu: "\u66B4\u6012"
            };
            return "\u4E0B\u4E00\u4E2A\u72B6\u6001\uFF1A" + map[player2.storage.boss_nbianshen_next];
          }
        }
      },
      boss_damagecount: {
        mode: ["boss"],
        global: "boss_damagecount2"
      },
      boss_damagecount2: {
        trigger: { source: "damageEnd" },
        silent: true,
        filter(event2, player2) {
          if (!ui.damageCount) {
            return false;
          }
          return event2.num > 0 && player2.isFriendOf(game.me) && event2.player.isEnemyOf(game.me);
        },
        content() {
          _status.damageCount += trigger.num;
          ui.damageCount.innerHTML = "\u4F24\u5BB3: " + _status.damageCount;
        }
      },
      boss_nianrui: {
        trigger: { player: "phaseDrawBegin" },
        forced: true,
        content() {
          trigger.num += 2;
        },
        ai: {
          threaten: 1.6
        }
      },
      boss_qixiang: {
        group: ["boss_qixiang1", "boss_qixiang2"],
        ai: {
          effect: {
            target(card, player2, target2, current) {
              if (card.name == "lebu" || card.name == "bingliang") {
                return 0.8;
              }
            }
          }
        }
      },
      boss_qixiang1: {
        trigger: { player: "judge" },
        forced: true,
        filter(event2, player2) {
          if (event2.card) {
            if (event2.card.viewAs) {
              return event2.card.viewAs == "lebu";
            } else {
              return event2.card.name == "lebu";
            }
          }
        },
        content() {
          player.addTempSkill("boss_qixiang3", "judgeAfter");
        }
      },
      boss_qixiang2: {
        trigger: { player: "judge" },
        forced: true,
        filter(event2, player2) {
          if (event2.card) {
            if (event2.card.viewAs) {
              return event2.card.viewAs == "bingliang";
            } else {
              return event2.card.name == "bingliang";
            }
          }
        },
        content() {
          player.addTempSkill("boss_qixiang4", "judgeAfter");
        }
      },
      boss_qixiang3: {
        mod: {
          suit(card, suit) {
            if (suit == "diamond") {
              return "heart";
            }
          }
        }
      },
      boss_qixiang4: {
        mod: {
          suit(card, suit) {
            if (suit == "spade") {
              return "club";
            }
          }
        }
      },
      boss_bianshen2: {
        charlotte: true,
        mode: ["boss"],
        fixed: true,
        global: "boss_bianshen2x",
        trigger: { player: "dieBegin" },
        silent: true,
        content() {
          player.hide();
          game.addVideo("hidePlayer", player);
        }
      },
      boss_bianshen2x: {
        charlotte: true,
        trigger: { global: "dieAfter" },
        forced: true,
        priority: -10,
        fixed: true,
        globalFixed: true,
        filter(event2) {
          if (lib.config.mode != "boss") {
            return false;
          }
          return event2.player == game.boss && event2.player.hasSkill("boss_bianshen2");
        },
        content() {
          "step 0";
          game.delay();
          "step 1";
          game.changeBoss(["boss_niutou", "boss_mamian"].randomGet());
        }
      },
      boss_bianshen3: {
        charlotte: true,
        mode: ["boss"],
        global: "boss_bianshen3x",
        trigger: { player: "dieBegin" },
        silent: true,
        fixed: true,
        content() {
          player.hide();
          game.addVideo("hidePlayer", player);
        }
      },
      boss_bianshen3x: {
        charlotte: true,
        trigger: { global: "dieAfter" },
        forced: true,
        priority: -10,
        fixed: true,
        globalFixed: true,
        filter(event2) {
          if (lib.config.mode != "boss") {
            return false;
          }
          return event2.player == game.boss && event2.player.hasSkill("boss_bianshen3");
        },
        content() {
          "step 0";
          game.delay();
          "step 1";
          game.changeBoss(["boss_baiwuchang", "boss_heiwuchang"].randomGet());
        }
      },
      boss_bianshen4: {
        charlotte: true,
        mode: ["boss"],
        global: "boss_bianshen4x",
        trigger: { player: "dieBegin" },
        silent: true,
        fixed: true,
        content() {
          player.hide();
          game.addVideo("hidePlayer", player);
        }
      },
      boss_bianshen4x: {
        charlotte: true,
        trigger: { global: "dieAfter" },
        forced: true,
        priority: -10,
        fixed: true,
        globalFixed: true,
        filter(event2) {
          if (lib.config.mode != "boss") {
            return false;
          }
          return event2.player == game.boss && event2.player.hasSkill("boss_bianshen4");
        },
        content() {
          "step 0";
          game.delay();
          "step 1";
          game.changeBoss(["boss_yecha", "boss_luocha"].randomGet());
        }
      },
      boss_moyany: {
        trigger: { player: "loseEnd" },
        frequent: true,
        unique: true,
        filter(event2, player2) {
          return _status.currentPhase != player2;
        },
        content() {
          "step 0";
          player.judge(function(card) {
            return get.color(card) == "red" ? 1 : 0;
          });
          "step 1";
          if (result.bool) {
            player.chooseTarget(true, "\u9009\u62E9\u4E00\u4E2A\u76EE\u6807\u5BF9\u5176\u9020\u62102\u70B9\u706B\u7130\u4F24\u5BB3", function(card, player2, target2) {
              return player2 != target2;
            }).ai = function(target2) {
              return get.damageEffect(target2, player, player, "fire");
            };
          } else {
            event.finish();
          }
          "step 2";
          if (result.targets.length) {
            player.line(result.targets, "fire");
            result.targets[0].damage(2, "fire");
          }
        },
        ai: {
          effect: {
            target(card) {
              if (get.tag(card, "loseCard")) {
                return [0.5, 1];
              }
            }
          }
        }
      },
      boss_danshu: {
        trigger: {
          player: "loseAfter",
          global: ["loseAsyncAfter", "gainAfter", "addJudgeAfter", "equipAfter", "addToExpansionAfter"]
        },
        frequent: true,
        unique: true,
        filter(event2, player2) {
          var _a, _b, _c;
          if (!((_c = (_b = (_a = event2.getl) == null ? void 0 : _a.call(event2, player2)) == null ? void 0 : _b.cards2) == null ? void 0 : _c.length)) {
            return false;
          }
          return _status.currentPhase != player2 && player2.isDamaged();
        },
        async content(event2, trigger2, player2) {
          const result2 = await player2.judge(function(card) {
            return get.color(card) == "red" ? 1 : 0;
          }).forResult();
          if ((result2 == null ? void 0 : result2.color) == "red") {
            await player2.recover();
          }
        },
        ai: {
          effect: {
            target(card) {
              if (get.tag(card, "loseCard")) {
                return [0.5, 1];
              }
            }
          }
        }
      },
      boss_modao: {
        audio: true,
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        content() {
          player.draw(2);
        }
      },
      boss_mojian: {
        trigger: { player: "phaseUseBegin" },
        content() {
          var list = game.filterPlayer(function(current) {
            return player.canUse("wanjian", current) && current.isEnemyOf(player);
          });
          list.sort(lib.sort.seat);
          player.useCard({ name: "wanjian" }, list);
        },
        ai: {
          threaten: 1.8
        }
      },
      boss_yushou: {
        trigger: { player: "phaseUseBegin" },
        content() {
          var list = game.filterPlayer(function(current) {
            return player.canUse("nanman", current) && current.isEnemyOf(player);
          });
          list.sort(lib.sort.seat);
          player.useCard({ name: "nanman" }, list);
        }
      },
      boss_zuijiu: {
        trigger: { source: "damageBegin1" },
        filter(event2) {
          return event2.card && event2.card.name == "sha" && event2.getParent().name == "sha";
        },
        forced: true,
        content() {
          trigger.num++;
        }
      },
      boss_xixing: {
        trigger: { player: "phaseZhunbeiBegin" },
        direct: true,
        content() {
          "step 0";
          player.chooseTarget(get.prompt("boss_xixing"), function(card, player2, target2) {
            return player2 != target2 && target2.isLinked();
          }).ai = function(target2) {
            return get.damageEffect(target2, player, player, "thunder");
          };
          "step 1";
          if (result.bool) {
            player.logSkill("boss_xixing", result.targets);
            result.targets[0].damage("thunder");
            player.recover();
          }
        }
      },
      boss_suoming: {
        trigger: { player: "phaseJieshuBegin" },
        direct: true,
        filter(event2, player2) {
          return game.hasPlayer(function(current) {
            return current != player2 && !current.isLinked();
          });
        },
        content() {
          "step 0";
          var num2 = game.countPlayer(function(current) {
            return current != player && !current.isLinked();
          });
          player.chooseTarget(get.prompt("boss_suoming"), [1, num2], function(card, player2, target2) {
            return !target2.isLinked() && player2 != target2;
          }).ai = function(target2) {
            return -get.attitude(player, target2);
          };
          "step 1";
          if (result.bool) {
            player.logSkill("boss_suoming", result.targets);
            event.targets = result.targets;
            event.num = 0;
          } else {
            event.finish();
          }
          "step 2";
          if (event.num < event.targets.length) {
            event.targets[event.num].link();
            event.num++;
            event.redo();
          }
        }
      },
      boss_taiping: {
        trigger: { player: "phaseDrawBegin" },
        forced: true,
        content() {
          trigger.num += 2;
        }
      },
      boss_baolian: {
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        content() {
          player.draw(2);
        }
      },
      boss_xiaoshou: {
        trigger: { player: "phaseJieshuBegin" },
        direct: true,
        content() {
          "step 0";
          player.chooseTarget(get.prompt("boss_xiaoshou"), function(card, player2, target2) {
            return player2 != target2 && target2.hp >= player2.hp;
          }).ai = function(target2) {
            return get.damageEffect(target2, player, player);
          };
          "step 1";
          if (result.bool) {
            player.logSkill("boss_xiaoshou", result.targets);
            result.targets[0].damage(3);
          }
        }
      },
      boss_manjia: {
        group: ["boss_manjia1", "boss_manjia2"],
        init(player2, skill) {
          player2.addExtraEquip(skill, "tengjia", true, (player3) => !player3.getEquips(2).length && lib.card.tengjia);
        },
        onremove(player2, skill) {
          player2.removeExtraEquip(skill);
        }
      },
      boss_manjia1: {
        trigger: { target: ["useCardToBefore", "shaBegin"] },
        forced: true,
        priority: 6,
        sourceSkill: "boss_manjia",
        filter(event2, player2, name) {
          if (player2.getEquip(2)) {
            return false;
          }
          if (name == "shaBegin") {
            return lib.skill.tengjia3.filter(event2, player2);
          }
          return lib.skill.tengjia1.filter(event2, player2);
        },
        content() {
          trigger.cancel();
        },
        ai: {
          effect: {
            target(card, player2, target2, current) {
              if (target2.getEquip(2)) {
                return;
              }
              return lib.skill.tengjia1.ai.effect.target.apply(this, arguments);
            }
          }
        }
      },
      boss_manjia2: {
        trigger: { player: "damageBegin3" },
        sourceSkill: "boss_manjia",
        filter(event2, player2) {
          if (player2.getEquip(2)) {
            return false;
          }
          if (event2.hasNature("fire")) {
            return true;
          }
        },
        forced: true,
        check() {
          return false;
        },
        content() {
          trigger.num++;
        },
        ai: {
          effect: {
            target(card, player2, target2, current) {
              if (target2.getEquip(2)) {
                return;
              }
              return lib.skill.tengjia2.ai.effect.target.apply(this, arguments);
            }
          }
        }
      },
      boss_lianyu: {
        trigger: { player: "phaseJieshuBegin" },
        unique: true,
        content() {
          "step 0";
          event.players = get.players(player);
          "step 1";
          if (event.players.length) {
            var current = event.players.shift();
            if (current.isEnemyOf(player)) {
              player.line(current, "fire");
              current.damage("fire");
            }
            event.redo();
          }
        },
        ai: {
          threaten: 2
        }
      },
      boss_guiji: {
        trigger: { player: "phaseJudgeBegin" },
        forced: true,
        content() {
          player.discard(player.getCards("j").randomGet());
        },
        filter(event2, player2) {
          return player2.countCards("j") > 0;
        },
        ai: {
          effect: {
            target(card, player2, target2, current) {
              if (get.type(card) == "delay" && target2.countCards("j") == 0) {
                return 0.1;
              }
            }
          }
        }
      },
      boss_minbao: {
        global: "boss_minbao2"
      },
      boss_minbao2: {
        trigger: { global: "dieAfter" },
        forced: true,
        globalFixed: true,
        sourceSkill: "boss_minbao",
        filter(event2, player2) {
          return event2.player.hasSkill("boss_minbao") && event2.player.isDead();
        },
        content() {
          trigger.player.line(player, "fire");
          player.damage("nosource", "fire").animate = false;
          player.$damage(trigger.player);
          player.$damagepop(-1, "fire");
          if (lib.config.animation && !lib.config.low_performance) {
            player.$fire();
          }
          if (!event.parent.parent.boss_minbao_logv) {
            event.parent.parent.boss_minbao_logv = true;
            game.logv(trigger.player, "boss_minbao", game.filterPlayer(), event.parent.parent);
          }
        }
      },
      boss_guihuo: {
        trigger: { player: "phaseJieshuBegin" },
        direct: true,
        content() {
          "step 0";
          player.chooseTarget(get.prompt("boss_guihuo"), function(card, player2, target2) {
            return player2 != target2;
          }).ai = function(target2) {
            return get.damageEffect(target2, player, player, "fire");
          };
          "step 1";
          if (result.bool) {
            player.logSkill("boss_guihuo", result.targets);
            result.targets[0].damage("fire");
          }
        }
      },
      boss_luolei: {
        trigger: { player: "phaseZhunbeiBegin" },
        direct: true,
        content() {
          "step 0";
          player.chooseTarget(get.prompt("boss_luolei"), function(card, player2, target2) {
            return player2 != target2;
          }).ai = function(target2) {
            return get.damageEffect(target2, player, player, "thunder");
          };
          "step 1";
          if (result.bool) {
            player.logSkill("boss_luolei", result.targets);
            result.targets[0].damage("thunder");
          }
        }
      },
      boss_beiming: {
        trigger: { player: "dieBegin" },
        forced: true,
        filter(event2) {
          return event2.source != void 0;
        },
        content() {
          trigger.source.discard(trigger.source.getCards("h"));
        },
        ai: {
          threaten: 0.7
        }
      },
      boss_shanbeng: {
        global: "boss_shanbeng2",
        trigger: { player: "dieBegin" },
        forced: true,
        logv: false,
        content() {
          var targets2 = game.filterPlayer(function(current) {
            return current.countCards("e");
          });
          player.line(targets2, "green");
          game.delay();
          game.logv(player, "boss_shanbeng", targets2, null, true);
        }
      },
      boss_shanbeng2: {
        trigger: { global: "dieAfter" },
        forced: true,
        globalFixed: true,
        sourceSkill: "boss_shanbeng",
        filter(event2, player2) {
          return player2.countCards("e") > 0 && event2.player.hasSkill("boss_shanbeng") && event2.player.isDead();
        },
        content() {
          player.discard(player.getCards("e"));
        }
      },
      boss_didong: {
        trigger: { player: "phaseJieshuBegin" },
        direct: true,
        content() {
          "step 0";
          player.chooseTarget(get.prompt("boss_didong"), function(card, player2, target2) {
            return target2.isEnemyOf(player2);
          }).ai = function(target2) {
            var att = get.attitude(player, target2);
            if (target2.isTurnedOver()) {
              if (att > 0) {
                return att + 5;
              }
              return -1;
            }
            if (player.isTurnedOver()) {
              return 5 - att;
            }
            return -att;
          };
          "step 1";
          if (result.bool) {
            player.logSkill("boss_didong", result.targets);
            result.targets[0].turnOver();
          }
        },
        ai: {
          threaten: 1.7
        }
      },
      boss_guimei: {
        mod: {
          targetEnabled(card, player2, target2) {
            if (get.type(card) == "delay") {
              return false;
            }
          }
        }
      },
      boss_bianshen: {
        trigger: { global: "gameStart" },
        forced: true,
        popup: false,
        content() {
          player.smoothAvatar();
          player.init(["boss_chi", "boss_mo", "boss_wang", "boss_liang"].randomGet());
          game.addVideo("reinit2", player, player.name);
        }
      },
      boss_bianshen_intro1: { nobracket: true },
      boss_bianshen_intro2: { nobracket: true },
      boss_bianshen_intro3: { nobracket: true },
      boss_bianshen_intro4: { nobracket: true },
      boss_chiyan_intro1: { nobracket: true },
      boss_chiyan_intro2: { nobracket: true },
      boss_chiyan_intro3: { nobracket: true },
      boss_chiyan_intro4: { nobracket: true },
      boss_qingmu_intro1: { nobracket: true },
      boss_qingmu_intro2: { nobracket: true },
      boss_qingmu_intro3: { nobracket: true },
      boss_qingmu_intro4: { nobracket: true },
      boss_baimang_intro1: { nobracket: true },
      boss_baimang_intro2: { nobracket: true },
      boss_baimang_intro3: { nobracket: true },
      boss_baimang_intro4: { nobracket: true },
      boss_xuanlin_intro1: { nobracket: true },
      boss_xuanlin_intro2: { nobracket: true },
      boss_xuanlin_intro3: { nobracket: true },
      boss_xuanlin_intro4: { nobracket: true },
      boss_leiji: {
        audio: 2,
        trigger: { player: ["respond", "useCard"] },
        filter(event2, player2) {
          return event2.card.name == "shan";
        },
        direct: true,
        content() {
          "step 0";
          player.chooseTarget(get.prompt("boss_leiji")).ai = function(target2) {
            return get.damageEffect(target2, player, player, "thunder");
          };
          "step 1";
          if (result.bool) {
            player.logSkill("boss_leiji", result.targets, "thunder");
            event.target = result.targets[0];
            event.target.judge(function(card) {
              if (get.color(card) == "black") {
                return -2;
              }
              return 0;
            });
          } else {
            event.finish();
          }
          "step 2";
          if (result.bool == false) {
            event.target.damage("thunder");
            player.draw();
          }
        },
        ai: {
          effect: {
            target_use(card, player2, target2, current) {
              if (get.tag(card, "respondShan")) {
                var hastarget = false, players = game.filterPlayer();
                for (var i = 0; i < players.length; i++) {
                  if (get.attitude(target2, players[i]) < 0) {
                    hastarget = true;
                    break;
                  }
                }
                var be = target2.countCards("e", { color: "black" });
                if (target2.countCards("h", "shan") && be) {
                  if (!target2.hasSkill("guidao")) {
                    return 0;
                  }
                  return [0, hastarget ? target2.countCards("he") / 2 : 0];
                }
                if (target2.countCards("h", "shan") && target2.countCards("h") > 2) {
                  if (!target2.hasSkill("guidao")) {
                    return 0;
                  }
                  return [0, hastarget ? target2.countCards("h") / 4 : 0];
                }
                if (target2.countCards("h") > 3 || be && target2.countCards("h") >= 2) {
                  return [0, 0];
                }
                if (target2.countCards("h") == 0) {
                  return [1.5, 0];
                }
                if (target2.countCards("h") == 1 && !be) {
                  return [1.2, 0];
                }
                if (!target2.hasSkill("guidao")) {
                  return [1, 0.05];
                }
                return [1, Math.min(0.5, (target2.countCards("h") + be) / 4)];
              }
            }
          }
        }
      },
      wuqin: {
        audio: 2,
        trigger: { player: "phaseJieshuBegin" },
        filter(event2, player2) {
          return player2.countCards("h") == 0;
        },
        content() {
          player.draw(3);
        }
      },
      boss_baolin: {
        audio: true,
        inherit: "juece"
      },
      boss_qiangzheng: {
        audio: 2,
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return game.hasPlayer(function(current) {
            return current != player2 && current.countCards("h");
          });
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
      guizhen: {
        audio: 2,
        trigger: { player: "loseEnd" },
        frequent: true,
        filter(event2, player2) {
          if (player2.countCards("h")) {
            return false;
          }
          for (var i = 0; i < event2.cards.length; i++) {
            if (event2.cards[i].original == "h") {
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
          "step 1";
          if (event.players.length) {
            var current = event.players.shift();
            var hs = current.getCards("h");
            if (hs.length) {
              current.lose(hs)._triggered = null;
              current.$throw(hs);
            } else {
              current.loseHp();
            }
            game.delay(0.5);
            event.redo();
          }
        }
      },
      boss_konghun: {
        trigger: { player: "phaseJieshuBegin" },
        direct: true,
        filter() {
          return game.players.length >= 3;
        },
        content() {
          "step 0";
          player.chooseTarget(function(card, player2, target2) {
            return target2 != player2;
          }).ai = function() {
            return 1;
          };
          "step 1";
          if (result.bool) {
            player.logSkill("boss_konghun", result.targets);
            result.targets[0].goMad();
          }
        },
        group: "boss_konghun2"
      },
      boss_konghun2: {
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        popup: false,
        sourceSkill: "boss_konghun",
        content() {
          var players = game.players.concat(game.dead);
          for (var i = 0; i < players.length; i++) {
            if (players[i].isMad()) {
              players[i].unMad();
            }
          }
        }
      },
      yuehun: {
        unique: true,
        trigger: { player: "phaseJieshuBegin" },
        frequent: true,
        content() {
          player.recover();
          player.draw(2);
        }
      },
      boss_wange: {
        inherit: "boss_guiji"
      },
      fengwu: {
        audio: 2,
        unique: true,
        enable: "phaseUse",
        usable: 1,
        content() {
          "step 0";
          event.current = player.next;
          "step 1";
          event.current.chooseToUse({ name: "sha" }, function(card, player2, target2) {
            if (player2 == target2) {
              return false;
            }
            if (get.distance(player2, target2) <= 1) {
              return true;
            }
            var players = game.filterPlayer();
            for (var i = 0; i < players.length; i++) {
              if (players[i] == player2) {
                continue;
              }
              if (get.distance(player2, players[i]) < get.distance(player2, target2)) {
                return false;
              }
            }
            return true;
          });
          "step 2";
          if (result.bool == false) {
            event.current.loseHp();
          }
          if (event.current.next != player) {
            event.current = event.current.next;
            game.delay(0.5);
            event.goto(1);
          }
        },
        ai: {
          order: 1,
          result: {
            player(player2) {
              if (player2.countCards("h", "shan")) {
                return 1;
              }
              var num2 = 0, players = game.filterPlayer();
              for (var i = 0; i < players.length; i++) {
                if (players[i].canUse("sha", player2) && players[i].countCards("h") > 1) {
                  num2--;
                } else {
                  num2++;
                }
              }
              return num2;
            }
          }
        }
      },
      huanhua: {
        audio: 2,
        trigger: { global: "gameDrawAfter" },
        forced: true,
        unique: true,
        content() {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i] == player) {
              continue;
            }
            player.maxHp += game.players[i].maxHp;
            if (!game.players[i].name || !lib.character[game.players[i].name]) {
              continue;
            }
            var skills = lib.character[game.players[i].name][3];
            for (var j = 0; j < skills.length; j++) {
              if (!lib.skill[skills[j]].forceunique) {
                player.addSkill(skills[j]);
              }
            }
          }
          player.hp = player.maxHp;
          player.update();
        },
        group: ["huanhua3", "huanhua4"],
        ai: {
          threaten: 0.8,
          effect: {
            target(card) {
              if (card.name == "bingliang") {
                return [0, 0];
              }
            }
          }
        }
      },
      huanhua2: {
        trigger: { player: "phaseDrawBefore" },
        priority: 10,
        forced: true,
        popup: false,
        sourceSkill: "huanhua",
        check() {
          return false;
        },
        content() {
          trigger.cancel();
        }
      },
      huanhua3: {
        trigger: { global: "drawAfter" },
        forced: true,
        sourceSkill: "huanhua",
        filter(event2, player2) {
          if (event2.parent.name != "phaseDraw") {
            return false;
          }
          return event2.player != player2;
        },
        content() {
          player.draw(trigger.num);
        }
      },
      huanhua4: {
        trigger: { global: "discardAfter" },
        forced: true,
        sourceSkill: "huanhua",
        filter(event2, player2) {
          if (event2.parent.parent.name != "phaseDiscard") {
            return false;
          }
          return event2.player != player2;
        },
        content() {
          player.chooseToDiscard(trigger.cards.length, true);
        }
      },
      jidian: {
        audio: 2,
        trigger: { source: "damageAfter" },
        direct: true,
        unique: true,
        content() {
          "step 0";
          player.chooseTarget(get.prompt("jidian"), function(card, player2, target2) {
            return get.distance(trigger.player, target2) <= 1 && trigger.player != target2;
          }).ai = function(target2) {
            return get.damageEffect(target2, player, player, "thunder") + 0.1;
          };
          "step 1";
          if (result.bool) {
            event.target = result.targets[0];
            event.target.judge(function(card) {
              return get.color(card) == "red" ? 0 : -1;
            });
            player.logSkill("jidian", event.target, false);
            trigger.player.line(event.target, "thunder");
          } else {
            event.finish();
          }
          "step 2";
          if (result.color == "black") {
            event.target.damage("thunder");
          }
        }
      },
      tinqin: {
        audio: false,
        inherit: "manjuan"
      },
      boss_hujia: {
        audio: 2,
        trigger: { player: "phaseJieshuBegin" },
        direct: true,
        unique: true,
        filter(event2, player2) {
          if (player2.hp == player2.maxHp) {
            return false;
          }
          if (!player2.countCards("he")) {
            return false;
          }
          return true;
        },
        content() {
          "step 0";
          player.chooseCardTarget({
            position: "he",
            filterTarget(card, player2, target3) {
              if (player2 == target3) {
                return false;
              }
              if (!lib.character[target3.name]) {
                return false;
              }
              return true;
            },
            filterCard: lib.filter.cardDiscardable,
            ai1(card) {
              return get.unuseful(card) + 9;
            },
            ai2(target3) {
              if (target3.storage.boss_hujia) {
                return Math.max(1, 10 - target3.maxHp);
              }
              return 1 / target3.maxHp;
            },
            prompt: get.prompt("boss_hujia")
          });
          "step 1";
          if (result.bool) {
            var target2 = result.targets[0];
            player.logSkill("boss_hujia", target2);
            if (target2.storage.boss_hujia) {
              target2.loseMaxHp();
            } else {
              target2.disableSkill("boss_hujia", lib.character[target2.name][3]);
              target2.storage.boss_hujia = true;
            }
            player.discard(result.cards);
          }
        },
        ai: {
          expose: 0.2
        }
      },
      boss_guihan: {
        audio: 2,
        unique: true,
        enable: "chooseToUse",
        mark: true,
        derivation: ["tinqin", "boss_huixin"],
        init(player2) {
          player2.storage.boss_guihan = false;
        },
        filter(event2, player2) {
          if (event2.type != "dying") {
            return false;
          }
          if (!player2.isDying()) {
            return false;
          }
          if (player2.storage.boss_guihan) {
            return false;
          }
          return true;
        },
        content() {
          "step 0";
          player.removeSkill("boss_guihan");
          player.recover(player.maxHp - player.hp);
          player.storage.boss_guihan = true;
          "step 1";
          player.draw(4);
          "step 2";
          for (var i = 0; i < game.players.length; i++) {
            game.players[i].enableSkill("boss_hujia");
            delete game.players[i].storage.boss_hujia;
          }
          if (game.bossinfo) {
            game.bossinfo.loopType = 1;
            _status.roundStart = game.boss;
          }
          player.removeSkill("beige");
          player.removeSkill("boss_hujia");
          player.addSkill("tinqin");
          player.addSkill("boss_huixin");
        },
        ai: {
          skillTagFilter(player2) {
            if (player2.storage.boss_guihan) {
              return false;
            }
          },
          save: true,
          result: {
            player: 4
          }
        },
        intro: {
          content: "limited"
        }
      },
      huoshen: {
        trigger: { player: "damageBegin1" },
        forced: true,
        unique: true,
        filter(event2) {
          return event2.hasNature("fire");
        },
        content() {
          trigger.cancel();
          player.recover();
        },
        ai: {
          effect: {
            target(card) {
              if (get.tag(card, "fireDamage")) {
                return [0, 2, 0, 0];
              }
            }
          }
        }
      },
      boss_xianyin: {
        trigger: { player: "loseEnd" },
        frequent: true,
        unique: true,
        filter(event2, player2) {
          return _status.currentPhase != player2;
        },
        content() {
          "step 0";
          player.judge(function(card) {
            return get.color(card) == "red" ? 1 : 0;
          });
          "step 1";
          if (result.bool) {
            player.chooseTarget(true, "\u9009\u62E9\u4E00\u4E2A\u76EE\u6807\u4EE4\u5176\u5931\u53BB1\u70B9\u4F53\u529B", function(card, player2, target2) {
              return player2 != target2;
            }).ai = function(target2) {
              return Math.max(1, 9 - target2.hp);
            };
          } else {
            event.finish();
          }
          "step 2";
          if (result.targets.length) {
            player.line(result.targets);
            result.targets[0].loseHp();
          }
        },
        ai: {
          effect: {
            target(card) {
              if (get.tag(card, "loseCard")) {
                return [0.5, 1];
              }
            }
          }
        }
      },
      boss_huixin: {
        trigger: { player: "loseEnd" },
        frequent: true,
        unique: true,
        filter(event2, player2) {
          var _a;
          return ((_a = _status.currentPhase) == null ? void 0 : _a.isIn()) && _status.currentPhase != player2;
        },
        content() {
          "step 0";
          player.judge();
          "step 1";
          if (result.color == "black") {
            _status.currentPhase.loseHp();
          } else {
            player.recover();
            player.draw();
          }
        },
        ai: {
          effect: {
            target(card) {
              if (get.tag(card, "loseCard")) {
                return [0.5, 1];
              }
            }
          }
        }
      },
      boss_shengshou: {
        audio: true,
        trigger: { player: "useCard" },
        frequent: true,
        unique: true,
        filter(event2, player2) {
          return player2.hp < player2.maxHp;
        },
        content() {
          "step 0";
          player.judge(function(card) {
            return get.color(card) == "red" ? 1 : 0;
          });
          "step 1";
          if (result.bool) {
            player.recover();
          }
        }
      },
      boss_honglian: {
        audio: 2,
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        unique: true,
        content() {
          "step 0";
          event.players = get.players(player);
          event.players.remove(player);
          player.draw(2);
          "step 1";
          if (event.players.length) {
            event.players.shift().damage("fire");
            event.redo();
          }
        }
      },
      boss_yuhuo: {
        trigger: { player: "niepanAfter" },
        forced: true,
        unique: true,
        derivation: ["shenwei", "zhuyu"],
        content() {
          player.addSkill("kanpo");
          player.addSkill("shenwei");
          player.addSkill("zhuyu");
          if (game.bossinfo) {
            game.bossinfo.loopType = 1;
            _status.roundStart = game.boss;
          }
        }
      },
      boss_tianyu: {
        audio: true,
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        filter(event2, player2) {
          if (player2.isLinked()) {
            return true;
          }
          return game.hasPlayer(function(current) {
            return current != player2 && !current.isLinked();
          });
        },
        content() {
          "step 0";
          event.targets = game.filterPlayer();
          event.targets.remove(player);
          event.targets.sort(lib.sort.seat);
          if (player.isLinked()) {
            player.link();
          }
          "step 1";
          if (event.targets.length) {
            var target2 = event.targets.shift();
            if (!target2.isLinked()) {
              target2.link();
              player.line(target2, "green");
            }
            event.redo();
          }
        }
      },
      boss_jizhi: {
        audio: 2,
        trigger: { player: "useCard" },
        frequent: true,
        unique: true,
        filter(event2) {
          var type2 = get.type(event2.card, "trick");
          return type2 != "basic" && event2.card.isCard;
        },
        content() {
          var cards2 = get.cards();
          player.gain(cards2, "gain2");
          game.log(player, "\u83B7\u5F97\u4E86", cards2);
        },
        ai: {
          threaten: 1.4,
          noautowuxie: true
        }
      },
      boss_guiyin: {
        mod: {
          targetEnabled(card, player2, target2) {
            if (_status.currentPhase == player2 && target2.hp < player2.hp) {
              return false;
            }
          }
        }
      },
      boss_gongshen: {
        trigger: { global: "gameDrawAfter" },
        forced: true,
        unique: true,
        content() {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i] != player) {
              game.players[i].forcemin = true;
            }
          }
        },
        mod: {
          targetEnabled(card, player2, target2) {
            if (get.type(card) == "delay" && player2 != target2) {
              return false;
            }
          }
        }
      },
      fanghua: {
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        locked: false,
        unique: true,
        filter() {
          return game.hasPlayer(function(current) {
            return current.isTurnedOver();
          });
        },
        content() {
          "step 0";
          event.players = get.players(player);
          event.num = 0;
          for (var i = 0; i < event.players.length; i++) {
            if (!event.players[i].isTurnedOver()) {
              event.players.splice(i--, 1);
            }
          }
          "step 1";
          if (event.players.length) {
            event.players.shift().loseHp();
            event.redo();
          }
        }
      },
      tashui: {
        audio: 2,
        trigger: { player: ["useCard", "respondAfter"] },
        direct: true,
        unique: true,
        filter(event2) {
          return get.color(event2.card) == "black";
        },
        content() {
          "step 0";
          game.delay(0.5);
          player.chooseTarget(get.prompt("tashui"), function(card, player2, target2) {
            return player2 != target2;
          }).ai = function(target2) {
            var player2 = _status.event.player;
            if (get.attitude(_status.event.player, target2) == 0) {
              return 0;
            }
            if (get.attitude(_status.event.player, target2) > 0) {
              if (target2.classList.contains("turnedover")) {
                return 3;
              }
              if (target2.hasSkillTag("noturn")) {
                return 1;
              }
              return -1;
            } else {
              if (target2.hasSkillTag("noturn")) {
                return 0;
              }
              if (target2.classList.contains("turnedover")) {
                return -1;
              }
              return 5 - target2.getDamagedHp();
            }
          };
          "step 1";
          if (result.bool) {
            player.logSkill("tashui", result.targets, "thunder");
            result.targets[0].turnOver();
          }
        },
        ai: {
          effect: {
            player_use(card) {
              if (get.color(card) == "black") {
                return [1, 2];
              }
            }
          }
        }
      },
      shangshix: {
        trigger: { player: ["loseEnd", "changeHp"] },
        forced: true,
        unique: true,
        audio: 2,
        filter(event2, player2) {
          return player2.countCards("h") < 4;
        },
        content() {
          player.draw(4 - player.countCards("h"));
        },
        group: "shangshix2",
        ai: {
          effect: {
            target(card, player2, target2) {
              if (card.name == "shunshou") {
                return;
              }
              if (card.name == "guohe") {
                if (!target2.countCards("e")) {
                  return [0, 1];
                }
              } else if (get.tag(card, "loseCard")) {
                return [0, 1];
              }
            }
          },
          noh: true,
          freeSha: true,
          freeShan: true,
          skillTagFilter() {
            return true;
          }
        }
      },
      xiuluo: {
        audio: 2,
        trigger: { player: "phaseZhunbeiBegin" },
        direct: true,
        filter(event2, player2) {
          return player2.countCards("j") > 0;
        },
        content() {
          "step 0";
          var next = player.discardPlayerCard(player, 2, "hj", "\u662F\u5426\u4E00\u5F20\u624B\u724C\u6765\u5F03\u7F6E\u4E00\u5F20\u82B1\u8272\u76F8\u540C\u7684\u5224\u5B9A\u724C\uFF1F");
          next.filterButton = function(button) {
            var card = button.link;
            if (!lib.filter.cardDiscardable(card, player)) {
              return false;
            }
            if (ui.selected.buttons.length == 0) {
              return true;
            }
            if (get.position(ui.selected.buttons[0].link) == "h") {
              if (get.position(card) != "j") {
                return false;
              }
            }
            if (get.position(ui.selected.buttons[0].link) == "j") {
              if (get.position(card) != "h") {
                return false;
              }
            }
            return get.suit(card) == get.suit(ui.selected.buttons[0].link);
          };
          next.ai = function(button) {
            var card = button.link;
            if (get.position(card) == "h") {
              return 11 - get.value(card);
            }
            if (card.name == "lebu") {
              return 5;
            }
            if (card.name == "bingliang") {
              return 4;
            }
            if (card.name == "guiyoujie") {
              return 3;
            }
            return 2;
          };
          next.logSkill = "xiuluo";
          "step 1";
          if (result.bool && player.countCards("j")) {
            event.goto(0);
          }
        }
      },
      shangshix2: {
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        unique: true,
        sourceSkill: "shangshix",
        filter(event2, player2) {
          return player2.hp > 1;
        },
        content() {
          "step 0";
          event.players = get.players(player);
          event.num = 0;
          "step 1";
          if (event.players.length) {
            event.players.shift().loseHp();
            event.redo();
          }
        }
      },
      boss_wuxin: {
        audio: 2,
        mod: {
          targetEnabled(card, player2, target2) {
            if (get.type(card) == "delay" && player2 != target2) {
              return false;
            }
          }
        },
        trigger: { player: "damageBefore" },
        forced: true,
        priority: 10,
        content() {
          trigger.cancel();
          player.loseHp();
        }
      },
      shenwei: {
        audio: 2,
        unique: true,
        trigger: { player: "phaseDrawBegin" },
        forced: true,
        content() {
          trigger.num += Math.min(3, game.players.length - 1);
        },
        mod: {
          maxHandcard(player2, current) {
            return current + Math.min(3, game.players.length - 1);
          }
        }
      },
      boss_baonuwash: {
        trigger: { player: "phaseAfter" },
        forced: true,
        content() {
          game.over(game.me == game.boss);
        },
        temp: true
      },
      boss_baonu: {
        unique: true,
        trigger: { player: "changeHp", global: "boss_baonuwash" },
        forced: true,
        priority: 100,
        fixed: true,
        audio: 2,
        mode: ["identity", "guozhan", "boss", "stone"],
        init(player2) {
          if (get.mode() == "boss" && player2 == game.boss) {
            lib.onwash.push(function() {
              if (!_status.boss_baonuwash) {
                _status.boss_baonuwash = true;
                _status.event.parent.trigger("boss_baonuwash");
              } else {
                _status.event.player.addSkill("boss_baonuwash");
              }
            });
            for (var i in lib.card) {
              if (lib.card[i].subtype == "equip1") {
                lib.card[i].recastable = true;
              }
            }
          }
        },
        filter(event2, player2) {
          if (event2.name == "changeHp") {
            return player2.hp <= 4 && event2.changedHp != 0;
          }
          return _status.boss_baonuwash;
        },
        content() {
          "step 0";
          if (player.hp > 6) {
            game.delay();
          }
          "step 1";
          player.chooseControl("\u66B4\u6012\u6218\u795E", "\u795E\u9B3C\u65E0\u524D", function() {
            if (Math.random() < 0.5) {
              return "\u795E\u9B3C\u65E0\u524D";
            }
            return "\u66B4\u6012\u6218\u795E";
          }).set("prompt", "\u9009\u62E9\u4E00\u4E2A\u5F62\u6001");
          "step 2";
          var hp = player.hp;
          player.removeSkill("boss_baonu", true);
          if (result.control == "\u66B4\u6012\u6218\u795E") {
            player.init("boss_lvbu2");
          } else {
            player.init("boss_lvbu3");
          }
          if (hp > 6) {
            player.maxHp = hp;
            player.hp = hp;
          }
          player.update();
          ui.clear();
          if (player.isLinked()) {
            player.link();
          }
          if (player.isTurnedOver()) {
            player.turnOver();
          }
          player.discard(player.getCards("j"));
          "step 3";
          let evt = _status.event.getParent("phaseLoop", true);
          if (evt) {
            game.resetSkills();
            let evtx = _status.event;
            while (evtx != evt) {
              evtx.finish();
              evtx.untrigger(true);
              evtx = evtx.getParent();
            }
            evtx.player = player;
            evtx.step = 0;
          }
          if (game.bossinfo) {
            game.bossinfo.loopType = 1;
            _status.roundStart = game.boss;
          }
        },
        ai: {
          effect: {
            target(card, player2, target2) {
              if (get.tag(card, "damage") || get.tag(card, "loseHp")) {
                if (player2.hp == 5) {
                  if (game.players.length < 4) {
                    return [0, 5];
                  }
                  var num2 = 0;
                  for (var i = 0; i < game.players.length; i++) {
                    if (game.players[i] != game.boss && game.players[i].hp == 1) {
                      num2++;
                    }
                  }
                  if (num2 > 1) {
                    return [0, 2];
                  }
                  if (num2 && Math.random() < 0.7) {
                    return [0, 1];
                  }
                }
              }
            }
          }
        }
      },
      qiwu: {
        audio: true,
        trigger: { player: "useCard" },
        forced: true,
        filter(event2, player2) {
          return get.suit(event2.card) == "club" && player2.hp < player2.maxHp;
        },
        content() {
          player.recover();
        }
      },
      jizhen: {
        trigger: { player: "phaseJieshuBegin" },
        direct: true,
        filter(event2, player2) {
          return game.hasPlayer(function(current) {
            return current.isDamaged() && current != player2;
          });
        },
        content() {
          "step 0";
          var num2 = 0;
          for (var i = 0; i < game.players.length; i++) {
            if (!game.players[i].isLinked() && player != game.players[i]) {
              num2++;
            }
          }
          player.chooseTarget(get.prompt("jizhen"), [1, 2], function(card, player2, target2) {
            return target2.hp < target2.maxHp && player2 != target2;
          }).ai = function(target2) {
            return get.attitude(player, target2);
          };
          "step 1";
          if (result.bool) {
            player.logSkill("jizhen", result.targets);
            game.asyncDraw(result.targets);
          }
        },
        ai: {
          expose: 0.3,
          threaten: 1.3
        }
      },
      shenqu: {
        audio: 2,
        group: "shenqu2",
        trigger: { global: "phaseZhunbeiBegin" },
        filter(event2, player2) {
          return player2.countCards("h") <= player2.maxHp;
        },
        frequent: true,
        content() {
          player.draw(2);
        }
      },
      shenqu2: {
        trigger: { player: "damageAfter" },
        direct: true,
        sourceSkill: "shenqu",
        filter(event2, player2) {
          return player2.hasSkillTag("respondTao") || player2.countCards("h", "tao") > 0;
        },
        content() {
          player.chooseToUse({ name: "tao" }, "\u795E\u8EAF\uFF1A\u662F\u5426\u4F7F\u7528\u4E00\u5F20\u6843\uFF1F").logSkill = "shenqu";
        }
      },
      jiwu: {
        derivation: ["qiangxix", "retieji", "olxuanfeng", "rewansha"],
        audio: 2,
        enable: "phaseUse",
        filter(event2, player2) {
          if (player2.countCards("he") == 0) {
            return false;
          }
          if (!player2.hasSkill("qiangxix")) {
            return true;
          }
          if (!player2.hasSkill("retieji")) {
            return true;
          }
          if (!player2.hasSkill("olxuanfeng")) {
            return true;
          }
          if (!player2.hasSkill("rewansha")) {
            return true;
          }
          return false;
        },
        filterCard: true,
        position: "he",
        check(card) {
          if (get.position(card) == "e" && _status.event.player.hasSkill("olxuanfeng")) {
            return 16 - get.value(card);
          }
          return 7 - get.value(card);
        },
        content() {
          "step 0";
          var list = [];
          if (!player.hasSkill("qiangxix")) {
            list.push("qiangxix");
          }
          if (!player.hasSkill("retieji")) {
            list.push("retieji");
          }
          if (!player.hasSkill("olxuanfeng")) {
            list.push("olxuanfeng");
          }
          if (!player.hasSkill("rewansha")) {
            list.push("rewansha");
          }
          if (list.length == 1) {
            player.addTempSkills(list[0]);
            event.finish();
          } else {
            player.chooseControl(list, function() {
              if (list.includes("olxuanfeng") && player.countCards("he", { type: "equip" })) {
                return "olxuanfeng";
              }
              if (!player.getStat().skill.qiangxix) {
                if (player.hasSkill("qiangxix") && player.getEquip(1) && list.includes("olxuanfeng")) {
                  return "olxuanfeng";
                }
                if (list.includes("rewansha") || list.includes("qiangxix")) {
                  var players = game.filterPlayer();
                  for (var i = 0; i < players.length; i++) {
                    if (players[i].hp == 1 && get.attitude(player, players[i]) < 0) {
                      if (list.includes("rewansha")) {
                        return "rewansha";
                      }
                      if (list.includes("qiangxix")) {
                        return "qiangxix";
                      }
                    }
                  }
                }
              }
              if (list.includes("qiangxix")) {
                return "qiangxix";
              }
              if (list.includes("rewansha")) {
                return "rewansha";
              }
              if (list.includes("olxuanfeng")) {
                return "olxuanfeng";
              }
              return "retieji";
            }).set("prompt", "\u9009\u62E9\u83B7\u5F97\u4E00\u9879\u6280\u80FD\u76F4\u5230\u56DE\u5408\u7ED3\u675F");
          }
          "step 1";
          player.addTempSkills(result.control);
        },
        ai: {
          order() {
            var player2 = _status.event.player;
            if (player2.countCards("e", { type: "equip" })) {
              return 10;
            }
            if (!player2.getStat().skill.qiangxix) {
              if (player2.hasSkill("qiangxix") && player2.getEquip(1) && !player2.hasSkill("olxuanfeng")) {
                return 10;
              }
              if (player2.hasSkill("rewansha")) {
                return 1;
              }
              var players = game.filterPlayer();
              for (var i = 0; i < players.length; i++) {
                if (players[i].hp == 1 && get.attitude(player2, players[i]) < 0) {
                  return 10;
                }
              }
            }
            return 1;
          },
          result: {
            player(player2) {
              if (player2.countCards("e", { type: "equip" })) {
                return 1;
              }
              if (!player2.getStat().skill.qiangxix) {
                if (player2.hasSkill("qiangxix") && player2.getEquip(1) && !player2.hasSkill("olxuanfeng")) {
                  return 1;
                }
                if (!player2.hasSkill("rewansha") || !player2.hasSkill("qiangxix")) {
                  var players = game.filterPlayer();
                  for (var i = 0; i < players.length; i++) {
                    if (players[i].hp == 1 && get.attitude(player2, players[i]) < 0) {
                      return 1;
                    }
                  }
                }
              }
              return 0;
            }
          }
        }
      },
      boss_hunzi: {
        skillAnimation: true,
        animationColor: "wood",
        audio: "hunzi",
        juexingji: true,
        derivation: ["reyingzi", "yinghun"],
        trigger: {
          player: "phaseZhunbeiBegin"
        },
        filter(event2, player2) {
          return player2.hp <= 2;
        },
        forced: true,
        content() {
          player.removeSkill("boss_hunyou");
          player.removeSkill("boss_hunyou_dying");
          player.removeSkill("boss_hunyou_dieBegin");
          player.loseMaxHp();
          player.addSkill("reyingzi");
          player.addSkill("yinghun");
          game.log(player, "\u83B7\u5F97\u4E86\u6280\u80FD", "#g\u3010\u82F1\u59FF\u3011\u548C\u3010\u82F1\u9B42\u3011");
          game.log(player, "", "#y\u3010\u9B42\u4F51\u3011");
          player.awakenSkill(event.name);
          player.storage.boss_hunzi = true;
        },
        ai: {
          threaten(player2, target2) {
            if (target2.hp == 1) {
              return 2;
            }
            return 0.5;
          },
          maixie: true,
          effect: {
            target(card, player2, target2) {
              if (!target2.hasFriend()) {
                return;
              }
              if (get.tag(card, "damage") == 1 && target2.hp == 2 && !target2.isTurnedOver() && _status.currentPhase != target2 && get.distance(_status.currentPhase, target2, "absolute") <= 3) {
                return [0.5, 1];
              }
            }
          }
        }
      },
      reyingzi_sunce: { audio: 2 },
      yinghun_sunce: { audio: 2 },
      boss_jiang: {
        audio: "jiang",
        trigger: {
          global: ["respondEnd"]
        },
        charlotte: true,
        locked: true,
        init(player2) {
          var a = window.setInterval(function() {
            if (player2.hasSkill("boss_jiang")) {
              player2.storage.boss_jiang = true;
            } else {
              game.addGlobalSkill("boss_jiang");
              game.addGlobalSkill("boss_jiang_use");
              window.clearInterval(a);
            }
          }, 1e3);
        },
        filter2(event2, player2) {
          if (!event2.respondTo[1]) {
            return false;
          }
          if (get.itemtype(event2.cards) != "cards") {
            return false;
          }
          if (["h", "e", "j"].includes(get.position(event2.cards[0]))) {
            return false;
          }
          if (event2.respondTo[1] && get.itemtype(event2.respondTo[1]) != "card") {
            return false;
          }
          if (event2.respondTo[1] && ["h", "e", "j"].includes(get.position(event2.respondTo[1]))) {
            return false;
          }
        },
        filter(event2, player2) {
          if (!player2.storage.boss_jiang) {
            return false;
          }
          if (!event2.respondTo) {
            return false;
          }
          if (get.color(event2.card) != "red") {
            return false;
          }
          if (event2.respondTo[0] != player2) {
            return event2.player == player2;
          } else {
            return event2.player != player2;
          }
        },
        frequent: true,
        content() {
          player.draw();
          if (!lib.skill.boss_jiang.filter2(trigger, player)) {
            return;
          }
          if (trigger.respondTo[0] != player) {
            if (trigger.respondTo[1] && get.position(trigger.respondTo[1]) == "d") {
              player.gain(trigger.respondTo[1], "gain2");
            }
          } else {
            if (get.position(trigger.cards[0]) == "d") {
              player.gain(trigger.cards, "gain2");
            }
          }
        },
        group: ["boss_jiang_use"],
        subSkill: {
          use: {
            audio: "jiang",
            trigger: {
              global: ["useCard"]
            },
            filter(event2, player2) {
              if (!player2.storage.boss_jiang) {
                return false;
              }
              if (get.color(event2.card) != "red") {
                return false;
              }
              return player2 == event2.player || event2.targets.includes(player2);
            },
            frequent: true,
            content() {
              player.draw();
              if (trigger.player != player && get.itemtype(trigger.cards) == "cards" && get.position(trigger.cards[0]) == "d") {
                player.gain(trigger.cards, "gain2");
              }
            },
            sub: true
          }
        }
      },
      boss_hunyou: {
        forced: true,
        init(player2) {
          player2.hp = 1;
          player2.storage.hp = player2.hp;
          player2.storage.maxHp = player2.maxHp;
          player2.update();
        },
        trigger: {
          player: ["damageBefore", "recoverBefore", "loseHpBefore", "loseMaxHpBefore", "gainMaxHpBefore"]
        },
        content() {
          trigger.cancel();
        },
        group: ["boss_hunyou_dying", "boss_hunyou_dieBegin"],
        subSkill: {
          dying: {
            trigger: {
              player: "dying"
            },
            silent: true,
            filter(event2, player2) {
              if (player2.hp != player2.storage.hp && player2.storage.hp > 0) {
                return true;
              }
              return false;
            },
            content() {
              trigger.cancel();
              player.maxHp = player.storage.maxHp;
              player.hp = player.storage.hp;
              player.update();
            },
            sub: true,
            forced: true,
            popup: false
          },
          dieBegin: {
            trigger: {
              player: "dieBegin"
            },
            silent: true,
            filter(event2, player2) {
              if (player2.maxHp != player2.storage.maxHp && player2.storage.maxHp > 0) {
                return true;
              }
              return false;
            },
            content() {
              trigger.cancel();
              player.maxHp = player.storage.maxHp;
              player.hp = player.storage.hp;
              player.update();
            },
            sub: true,
            forced: true,
            popup: false
          }
        }
      },
      boss_taoni: {
        forced: true,
        trigger: {
          global: ["gameStart", "phaseBefore"],
          player: "dieBegin"
        },
        priority: 50,
        init(player2) {
          player2.boss_taoni = function() {
            if (typeof _status.taoni_over != "function") {
              _status.taoni_over = function(str) {
                _status.over = true;
                game.alert(str);
              };
            }
            function isDefined(opd4) {
              if (opd4 != void 0) {
                if (opd4.get || opd4.set || opd4.writable != true || opd4.configurable != true) {
                  return true;
                }
              }
              return false;
            }
            var keysArray = ["length", "players", "Player", "element"];
            for (var i = 0; i < game[keysArray[1]][keysArray[0]]; i++) {
              var node = game[keysArray[1]][i];
              for (var a in Object.keys(lib[keysArray[3]][keysArray[2]].prototype)) {
                var opd = Object.getOwnPropertyDescriptor(node, a);
                if (isDefined(opd)) {
                  _status.taoni_over(lib.translate[node.name] + "\u89E6\u53D1\u4E86\u3016\u8BA8\u9006\u3017\uFF0C\u6E38\u620F\u5DF2\u88AB\u7EC8\u6B62\u3002");
                }
                node[a] = lib[keysArray[3]][keysArray[2]].prototype[a];
                var playerKeysArray = ["classList", "hp", "maxHp", "skills"];
                for (var b = 0; b < playerKeysArray.length; b++) {
                  var opd2 = Object.getOwnPropertyDescriptor(node, playerKeysArray[b]);
                  if (isDefined(opd2)) {
                    _status.taoni_over(lib.translate[node.name] + "\u89E6\u53D1\u4E86\u3016\u8BA8\u9006\u3017\uFF0C\u6E38\u620F\u5DF2\u88AB\u7EC8\u6B62\u3002");
                  }
                }
                var gameKeysArray = ["players", "dead", "over"];
                for (var c = 0; c < gameKeysArray.length; c++) {
                  var opd3 = Object.getOwnPropertyDescriptor(game, gameKeysArray[c]);
                  if (isDefined(opd3)) {
                    _status.taoni_over("\u3016\u8BA8\u9006\u3017\u88AB\u89E6\u53D1\uFF0C\u6E38\u620F\u7EC8\u6B62\u3002");
                  }
                }
              }
            }
          };
        },
        content() {
          player.boss_taoni();
        }
      }
    },
    translate: {
      zhu: "\u795E",
      cai: "\u76DF",
      zhong: "\u4ECE",
      boss_chi: "\u9B51",
      boss_mo: "\u9B45",
      boss_wang: "\u9B4D",
      boss_liang: "\u9B49",
      boss_niutou: "\u725B\u5934",
      boss_mamian: "\u9A6C\u9762",
      boss_baiwuchang_ab: "\u767D\u65E0\u5E38",
      boss_baiwuchang: "\u767D\u65E0\u5E38\xB7\u8C22\u5FC5\u5B89",
      boss_heiwuchang_ab: "\u9ED1\u65E0\u5E38",
      boss_heiwuchang: "\u9ED1\u65E0\u5E38\xB7\u8303\u65E0\u6551",
      boss_luocha: "\u7F57\u5239",
      boss_yecha: "\u591C\u53C9",
      boss_zhuoguiquxie: "\u6349\u9B3C\u9A71\u90AA",
      boss_nianshou: "\u5E74\u517D",
      boss_nianshou_heti: "\u5E74\u517D",
      boss_nianshou_jingjue: "\u8B66\u89C9\u5E74\u517D",
      boss_nianshou_renxing: "\u4EFB\u6027\u5E74\u517D",
      boss_nianshou_baonu: "\u66B4\u6012\u5E74\u517D",
      boss_nianshou_ruizhi: "\u777F\u667A\u5E74\u517D",
      boss_huangyueying: "\u5947\u667A\u5973\u6770",
      boss_zhangchunhua: "\u51B7\u8840\u7687\u540E",
      boss_dongzhuo: "\u4E71\u4E16\u9B54\u738B",
      boss_lvbu1: "\u6700\u5F3A\u795E\u8BDD",
      boss_lvbu2: "\u66B4\u6012\u6218\u795E",
      boss_lvbu3: "\u795E\u9B3C\u65E0\u524D",
      boss_zhouyu: "\u8D64\u58C1\u706B\u795E",
      boss_pangtong: "\u6D85\u69C3\u51E4\u96CF",
      boss_zhugeliang: "\u796D\u98CE\u5367\u9F99",
      boss_zhangjiao: "\u5929\u516C\u5C06\u519B",
      boss_zuoci: "\u8FF7\u4E4B\u4ED9\u4EBA",
      boss_liubei: "\u8700\u6C49\u70C8\u5E1D",
      boss_caiwenji: "\u5F02\u4E61\u5B64\u5973",
      boss_huatuo: "\u836F\u575B\u5723\u624B",
      boss_zhenji: "\u6D1B\u6C34\u4ED9\u5B50",
      boss_diaochan: "\u7EDD\u4EE3\u5996\u59EC",
      boss_guojia: "\u4E16\u4E4B\u5947\u58EB",
      boss_caocao: "\u9B4F\u6B66\u5927\u5E1D",
      boss_hundun: "\u6DF7\u6C8C",
      boss_qiongqi: "\u7A77\u5947",
      boss_taowu: "\u68BC\u674C",
      boss_taotie: "\u9955\u992E",
      boss_zhuyin: "\u70DB\u9634",
      boss_xiangliu: "\u76F8\u67F3",
      boss_zhuyan: "\u6731\u538C",
      boss_bifang: "\u6BD5\u65B9",
      boss_yingzhao: "\u82F1\u62DB",
      boss_yaoshou: "\u5996\u517D",
      boss_yaoshou_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4E0E\u5176\u4ED6\u89D2\u8272\u8BA1\u7B97-2\u3002",
      boss_duqu: "\u6BD2\u8EAF",
      boss_duqu_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F24\u5BB3\u6765\u6E90\u83B7\u5F971\u679A\u201C\u86C7\u6BD2\u201D\u6807\u8BB0\uFF1B\u4F60\u81EA\u8EAB\u4E0D\u4F1A\u62E5\u6709\u201C\u86C7\u6BD2\u201D\u6807\u8BB0\uFF1B\u4F60\u7684\u3010\u6843\u3011\u5747\u89C6\u4E3A\u3010\u6740\u3011\u3002\u201C\u86C7\u6BD2\u201D\u6807\u8BB0\uFF1A\u9501\u5B9A\u6280\uFF0C\u62E5\u6709\u201C\u86C7\u6BD2\u201D\u6807\u8BB0\u7684\u89D2\u8272\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u9700\u8981\u9009\u62E9\u5F03\u7F6EX\u5F20\u724C\u6216\u8005\u5931\u53BBX\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u5F03\u7F6E\u4E00\u679A\u201C\u86C7\u6BD2\u201D\u6807\u8BB0\u3002X\u4E3A\u5176\u62E5\u6709\u7684\u201C\u86C7\u6BD2\u201D\u6807\u8BB0\u4E2A\u6570\u3002",
      boss_shedu: "\u86C7\u6BD2",
      boss_jiushou: "\u4E5D\u9996",
      boss_jiushou_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u624B\u724C\u4E0A\u9650\u59CB\u7EC8\u4E3A9\uFF0C\u4F60\u7684\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\u4EE5\u53CA\u4F60\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u5C06\u624B\u724C\u8865\u81F3\u624B\u724C\u4E0A\u9650\uFF0C\u4F60\u59CB\u7EC8\u8DF3\u8FC7\u4F60\u7684\u6478\u724C\u9636\u6BB5\u3002",
      boss_echou_switch: "\u6076\u81ED",
      boss_echou: "\u6076\u81ED",
      boss_echou_info: "\u4F53\u529B\u503C\u9996\u6B21\u51CF\u5C11\u81F3\u4E00\u534A\u6216\u66F4\u5C11\u65F6\u6FC0\u6D3B\u6B64\u6280\u80FD\u3002\u9501\u5B9A\u6280\uFF0C\u9664\u4F60\u4E4B\u5916\u7684\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u201C\u6843\u201D\u6216\u201C\u9152\u201D\u65F6\uFF0C\u83B7\u5F971\u679A\u201C\u86C7\u6BD2\u201D\u6807\u8BB0\u3002",
      boss_bingxian: "\u5175\u71F9",
      boss_bingxian_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u5176\u56DE\u5408\u5185\u6CA1\u6709\u4F7F\u7528\u3010\u6740\u3011\uFF0C\u5219\u89C6\u4E3A\u4F60\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
      boss_juyuan: "\u5DE8\u733F",
      boss_juyuan_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u4F53\u529B\u4E0A\u9650+5\uFF0C\u4F60\u7684\u51FA\u724C\u9636\u6BB5\u5185\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u5C11\u4E8E\u4E0A\u4E00\u6B21\u4F60\u7684\u56DE\u5408\u7ED3\u675F\u65F6\u7684\u4F53\u529B\uFF0C\u5219\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u53EF\u989D\u5916\u6307\u5B9A1\u4E2A\u76EE\u6807\u3002",
      boss_xushi_switch: "\u84C4\u52BF",
      boss_xushi: "\u84C4\u52BF",
      boss_xushi_info: "\u4F53\u529B\u503C\u9996\u6B21\u51CF\u5C11\u81F3\u4E00\u534A\u6216\u66F4\u5C11\u65F6\u6FC0\u6D3B\u6B64\u6280\u80FD\u3002\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u4EE4\u81EA\u5DF1\u7FFB\u9762\uFF1B\u5F53\u4F60\u7684\u6B66\u5C06\u724C\u4ECE\u80CC\u9762\u7FFB\u81F3\u6B63\u9762\u65F6\uFF0C\u5BF9\u6240\u6709\u5176\u4ED6\u89D2\u8272\u9020\u6210\u968F\u673A1\u81F32\u70B9\u4F24\u5BB3\u3002",
      boss_zhaohuo: "\u5146\u706B",
      boss_zhaohuo_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u9020\u6210\u7684\u6240\u6709\u4F24\u5BB3\u5747\u89C6\u4E3A\u706B\u5C5E\u6027\u4F24\u5BB3\uFF1B\u4F60\u7684\u56DE\u5408\u4E2D\uFF0C\u6240\u6709\u5176\u4ED6\u89D2\u8272\u7684\u9632\u5177\u724C\u65E0\u6548\uFF1B\u4F60\u514D\u75AB\u6240\u6709\u706B\u5C5E\u6027\u4F24\u5BB3\u3002",
      boss_honglianx: "\u7EA2\u83B2",
      boss_honglianx_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u7EA2\u8272\u724C\u4E0D\u8BA1\u5165\u4F60\u7684\u624B\u724C\u4E0A\u9650\uFF1B\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u968F\u673A\u83B7\u5F97\u724C\u5806\u4E2D0\u52303\u5F20\u7EA2\u8272\u724C\uFF0C\u7136\u540E\u968F\u673A\u5BF93\u52300\u540D\u5176\u4ED6\u89D2\u8272\u5404\u9020\u62101\u70B9\u706B\u5C5E\u6027\u4F24\u5BB3\u3002",
      boss_yanyu: "\u708E\u72F1",
      boss_yanyu_switch: "\u708E\u72F1",
      boss_yanyu_info: "\u4F53\u529B\u503C\u9996\u6B21\u51CF\u5C11\u81F3\u4E00\u534A\u6216\u66F4\u5C11\u65F6\u6FC0\u6D3B\u6B64\u6280\u80FD\u3002\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u89D2\u8272\u56DE\u5408\u5F00\u59CB\u65F6\u8FDB\u884C\u5224\u5B9A\uFF0C\u82E5\u4E3A\u7EA2\u8272\u5219\u53D7\u52301\u70B9\u706B\u5C5E\u6027\u4F24\u5BB3\uFF0C\u5E76\u91CD\u590D\u6B64\u8FC7\u7A0B\uFF08\u6BCF\u4E2A\u56DE\u5408\u6700\u591A\u5224\u5B9A3\u6B21\uFF09\u3002",
      boss_fengdong: "\u5C01\u51BB",
      boss_fengdong_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u56DE\u5408\u5185\uFF0C\u5176\u4ED6\u89D2\u8272\u7684\u975E\u9501\u5B9A\u6280\u65E0\u6548\u3002",
      boss_xunyou: "\u5DE1\u6E38",
      boss_xunyou_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u89D2\u8272\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u968F\u673A\u83B7\u5F97\u573A\u4E0A\u9664\u4F60\u4EE5\u5916\u7684\u4E00\u540D\u89D2\u8272\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C\uFF0C\u82E5\u4F60\u83B7\u5F97\u7684\u662F\u88C5\u5907\u724C\uFF0C\u5219\u4F60\u4F7F\u7528\u4E4B\u3002",
      boss_sipu: "\u53F8\u5703",
      boss_sipu_switch: "\u53F8\u5703",
      boss_sipu_info: "\u4F53\u529B\u503C\u9996\u6B21\u51CF\u5C11\u81F3\u4E00\u534A\u6216\u66F4\u5C11\u65F6\u6FC0\u6D3B\u6B64\u6280\u80FD\u3002\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u51FA\u724C\u9636\u6BB5\u5185\uFF0C\u82E5\u4F60\u4F7F\u7528\u7684\u724C\u6570\u5C0F\u4E8E\u7B49\u4E8E2\u5F20\uFF0C\u5176\u4ED6\u89D2\u8272\u65E0\u6CD5\u4F7F\u7528\u6216\u6253\u51FA\u724C\u3002",
      boss_wuzang: "\u65E0\u810F",
      boss_wuzang_info: "\u9501\u5B9A\u6280\uFF0C\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u7684\u6478\u724C\u57FA\u6570\u6539\u4E3AX\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u503C\u4E00\u534A\u4E14\u81F3\u5C11\u4E3A5\uFF09\uFF1B\u4F60\u7684\u624B\u724C\u4E0A\u9650\u57FA\u6570\u4E3A0\u3002",
      boss_xiangde: "\u76F8\u5FB7",
      boss_xiangde_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u89D2\u8272\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u82E5\u5176\u88C5\u5907\u533A\u5185\u6709\u6B66\u5668\u724C\uFF0C\u6B64\u4F24\u5BB3+1\u3002",
      boss_yinzei: "\u9690\u8D3C",
      boss_yinzei_switch: "\u9690\u8D3C",
      boss_yinzei_info: "\u4F53\u529B\u503C\u9996\u6B21\u51CF\u5C11\u81F3\u4E00\u534A\u6216\u66F4\u5C11\u65F6\u6FC0\u6D3B\u6B64\u6280\u80FD\u3002\u9501\u5B9A\u6280\uFF0C\u82E5\u4F60\u6CA1\u6709\u624B\u724C\uFF0C\u5176\u4ED6\u89D2\u8272\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u968F\u673A\u5F03\u7F6E\u4E00\u5F20\u724C\u3002",
      boss_zhue: "\u52A9\u6076",
      boss_zhue_info: "\u9501\u5B9A\u6280\uFF0C\u6BCF\u5F53\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u4E0E\u4F24\u5BB3\u6765\u6E90\u5404\u6478\u4E00\u5F20\u724C\u3002",
      boss_futai: "\u590D\u6001",
      boss_futai_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u56DE\u5408\u5916\uFF0C\u5176\u4ED6\u89D2\u8272\u4E0D\u80FD\u4F7F\u7528\u3010\u6843\u3011\uFF1B\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u4EE4\u6240\u6709\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      boss_yandu: "\u538C\u7B03",
      boss_yandu_switch: "\u538C\u7B03",
      boss_yandu_info: "\u4F53\u529B\u503C\u9996\u6B21\u51CF\u5C11\u81F3\u4E00\u534A\u6216\u66F4\u5C11\u65F6\u6FC0\u6D3B\u6B64\u6280\u80FD\u3002\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u89D2\u8272\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u82E5\u5176\u672A\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u83B7\u5F97\u5176\u4E00\u5F20\u724C\u3002",
      boss_minwan: "\u51A5\u987D",
      boss_minwan_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4E8E\u56DE\u5408\u5185\u4F7F\u7528\u724C\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u4E8E\u6B64\u56DE\u5408\u5185\u4F7F\u7528\u724C\u53EA\u80FD\u6307\u5B9A\u4F60\u4E0E\u8FD9\u4E9B\u89D2\u8272\u4E3A\u76EE\u6807\uFF0C\u4E14\u4F60\u6BCF\u4F7F\u7528\u4E00\u5F20\u724C\uFF0C\u6478\u4E00\u5F20\u724C\u3002",
      boss_nitai: "\u62DF\u6001",
      boss_nitai_info: "\u9501\u5B9A\u6280\uFF0C\u9632\u6B62\u4F60\u4E8E\u56DE\u5408\u5185\u53D7\u5230\u7684\u4F24\u5BB3\uFF1B\u4F60\u4E8E\u56DE\u5408\u5916\u53D7\u5230\u706B\u5C5E\u6027\u4F24\u5BB3+1\u3002",
      boss_luanchang: "\u4E71\u5E38",
      boss_luanchang_switch: "\u4E71\u5E38",
      boss_luanchang_info: "\u4F53\u529B\u503C\u9996\u6B21\u51CF\u5C11\u81F3\u4E00\u534A\u6216\u66F4\u5C11\u65F6\u6FC0\u6D3B\u6B64\u6280\u80FD\u3002\u9501\u5B9A\u6280\uFF0C\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u89C6\u4E3A\u4F7F\u7528\u3010\u5357\u86EE\u5165\u4FB5\u3011\uFF1B\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u89C6\u4E3A\u4F7F\u7528\u3010\u4E07\u7BAD\u9F50\u53D1\u3011\u3002",
      boss_tanyu: "\u8D2A\u6B32",
      boss_tanyu_info: "\u9501\u5B9A\u6280\uFF0C\u8DF3\u8FC7\u4F60\u7684\u5F03\u724C\u9636\u6BB5\uFF1B\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u4E3A\u5168\u573A\u6700\u591A\uFF0C\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
      boss_cangmu: "\u85CF\u76EE",
      boss_cangmu_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4EE4\u6478\u724C\u9636\u6BB5\u6478\u724C\u57FA\u6570\u6539\u4E3AX\uFF08X\u4E3A\u5B58\u6D3B\u89D2\u8272\u6570\uFF09\u3002",
      boss_jicai: "\u79EF\u8D22",
      boss_jicai_switch: "\u79EF\u8D22",
      boss_jicai_info: "\u4F53\u529B\u503C\u9996\u6B21\u51CF\u5C11\u81F3\u4E00\u534A\u6216\u66F4\u5C11\u65F6\u6FC0\u6D3B\u6B64\u6280\u80FD\u3002\u9501\u5B9A\u6280\uFF0C\u4E00\u540D\u89D2\u8272\u56DE\u590D\u4F53\u529B\u540E\uFF0C\u4F60\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C\u3002",
      boss_xiongshou: "\u51F6\u517D",
      boss_xiongshou_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u3010\u6740\u3011\u5BF9\u4F53\u529B\u503C\u5C0F\u4E8E\u4F60\u7684\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3+1\uFF1B\u4F60\u4E0E\u5176\u4ED6\u89D2\u8272\u8DDD\u79BB-1\uFF1B\u4F60\u4E0D\u80FD\u88AB\u7FFB\u9762\u3002",
      sadouchengbing: "\u6492\u8C46\u6210\u5175",
      sadouchengbing_info: "\u51FA\u724C\u9636\u6BB5\u5BF9\u81EA\u5DF1\u4F7F\u7528\uFF0C\u82E5\u4F60\u7684\u52BF\u529B\u4E3A\u201C\u795E\u201D\uFF0C\u6478X\u5F20\u724C\uFF1B\u5426\u5219\u5C06\u4F60\u624B\u724C\u8865\u81F3X\uFF1B\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002",
      yihuajiemu: "\u79FB\u82B1\u63A5\u6728",
      yihuajiemu_info: "\u51FA\u724C\u9636\u6BB5\u5BF9\u4E00\u540D\u6709\u724C\u7684\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\uFF0C\u4EE4\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u6216\u4EA4\u7ED9\u4F60\u4E24\u5F20\u724C\u3002",
      chiyanzhenhunqin: "\u8D64\u7130\u9547\u9B42\u7434",
      chiyanzhenhunqin_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u9020\u6210\u7684\u4F24\u5BB3\u5747\u89C6\u4E3A\u5177\u6709\u706B\u5C5E\u6027\u3002",
      juechenjinge: "\u7EDD\u5C18\u91D1\u6208",
      juechenjinge_info: "\u9501\u5B9A\u6280\uFF0C\u654C\u65B9\u89D2\u8272\u8BA1\u7B97\u4E0E\u5DF1\u65B9\u5176\u4ED6\u89D2\u8272\u8DDD\u79BB+1\u3002",
      xiuluolianyuji: "\u4FEE\u7F57\u70BC\u72F1\u621F",
      xiuluolianyuji_info: "\u4F60\u4F7F\u7528\u3010\u6740\u3011\u53EF\u4EE5\u989D\u5916\u6307\u5B9A\u4EFB\u610F\u540D\u653B\u51FB\u8303\u56F4\u5185\u7684\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\uFF1B\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u7684\u4F24\u5BB3+1\uFF0C\u7136\u540E\u4EE4\u53D7\u5230\u4F24\u5BB3\u7684\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      longfenghemingjian: "\u9E3E\u51E4\u548C\u9E23\u5251",
      longfenghemingjian_info: "\u4F60\u4F7F\u7528\u7684\u96F7\u3010\u6740\u3011\u6216\u706B\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u53EF\u4EE4\u5BF9\u65B9\u9009\u62E9\u5F03\u7F6E\u4E00\u5F20\u724C\u6216\u4EE4\u4F60\u6478\u4E00\u5F20\u724C\u3002",
      qicaishenlu: "\u4E03\u5F69\u795E\u9E7F",
      qicaishenlu_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB\u65F6-1\uFF0C\u5F53\u4F60\u9020\u6210\u5C5E\u6027\u4F24\u5BB3\u65F6\uFF0C\u4F60\u4EE4\u6B64\u4F24\u5BB3+1\u3002",
      boss_mengpohuihun: "\u56DE\u9B42",
      boss_mengpohuihun_info: "\u82E5\u573A\u4E0A\u6709\u89D2\u8272\u5728\u672C\u5C40\u6E38\u620F\u4E2D\u56E0\u5B5F\u5A46\u7684\u3016\u5FD8\u9B42\u3017\u5931\u53BB\u8FC7\u6280\u80FD\uFF0C\u5219\u4EE4\u5176\u6062\u590D\u8BE5\u6280\u80FD\uFF1B\u6B64\u724C\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F1A\u88AB\u9500\u6BC1\u3002",
      honghuangzhili: "\u6D2A\u8352\u4E4B\u529B",
      honghuangzhili_cbg: "\u6D2A",
      honghuangzhili_info: "\u82E5\u8BE5\u89D2\u8272\u7684\u52BF\u529B\u662F\u795E\uFF0C\u4F60\u83B7\u5F97\u5176\u4E00\u5F20\u724C\uFF0C\u5176\u3016\u795E\u88D4\u3017\u65E0\u6548\u76F4\u5230\u5176\u4E0B\u5BB6\u7684\u56DE\u5408\uFF08\u8FD9\u4E2A\u4E0B\u5BB6\u662F\u52A8\u6001\u53D8\u5316\u7684\uFF0C\u4F1A\u968F\u7740\u4E00\u4E2A\u4EBA\u7684\u6B7B\u6216\u8005\u590D\u6D3B\u800C\u53D8\u5316\uFF09\u5F00\u59CB\uFF1B\u82E5\u8BE5\u89D2\u8272\u7684\u52BF\u529B\u4E0D\u662F\u795E\uFF0C\u5176\u7FFB\u9762\u3002",
      boss_sanshou: "\u4E09\u9996",
      sanshou_skill: "\u4E09\u9996",
      boss_sanshou_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EAE\u51FA\u724C\u5806\u9876\u4E09\u5F20\u724C\u3002\u82E5\u5176\u4E2D\u6709\u672C\u56DE\u5408\u672A\u88AB\u4F7F\u7528\u8FC7\u7684\u724C\u7684\u7C7B\u578B\uFF0C\u9632\u6B62\u6B64\u4F24\u5BB3\u3002",
      sanshou_skill_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EAE\u51FA\u724C\u5806\u9876\u4E09\u5F20\u724C\u3002\u82E5\u5176\u4E2D\u6709\u672C\u56DE\u5408\u672A\u88AB\u4F7F\u7528\u8FC7\u7684\u724C\u7684\u7C7B\u578B\uFF0C\u9632\u6B62\u6B64\u4F24\u5BB3\u3002",
      boss_qingmushilian: "\u6625\u4E4B\u8BD5\u70BC",
      boss_qinglong: "\u9752\u9F99",
      boss_mushengoumang_ab: "\u6728\u795E\u53E5\u8292",
      boss_mushengoumang: "\u6728\u795E\u53E5\u8292\xB7\u59EC\u91CD",
      boss_shujing: "\u6811\u7CBE",
      boss_taihao_ab: "\u592A\u660A",
      boss_taihao: "\u592A\u660A\xB7\u98CE\u4F0F\u7FB2",
      boss_chiyanshilian: "\u590F\u4E4B\u8BD5\u70BC",
      boss_zhuque: "\u6731\u96C0",
      boss_huoshenzhurong_ab: "\u706B\u795E\u795D\u878D",
      boss_huoshenzhurong: "\u706B\u795E\u795D\u878D\xB7\u59DC\u91CD\u9ECE",
      boss_yanling: "\u7130\u7075",
      boss_yandi_ab: "\u708E\u5E1D",
      boss_yandi: "\u708E\u5E1D\xB7\u59DC\u8F68",
      boss_baimangshilian: "\u79CB\u4E4B\u8BD5\u70BC",
      boss_baihu: "\u767D\u864E",
      boss_jinshenrushou_ab: "\u91D1\u795E\u84D0\u6536",
      boss_jinshenrushou: "\u91D1\u795E\u84D0\u6536\xB7\u5B34\u8BE5",
      boss_mingxingzhu: "\u660E\u5211\u67F1",
      boss_shaohao_ab: "\u5C11\u660A",
      boss_shaohao: "\u5C11\u660A\xB7\u5B34\u631A",
      boss_xuanlinshilian: "\u51AC\u4E4B\u8BD5\u70BC",
      boss_xuanwu: "\u7384\u6B66",
      boss_shuishengonggong_ab: "\u6C34\u795E\u5171\u5DE5",
      boss_shuishengonggong: "\u6C34\u795E\u5171\u5DE5\xB7\u59DC\u5171\u5DE5",
      boss_shuishenxuanming_ab: "\u6C34\u795E\u7384\u51A5",
      boss_shuishenxuanming: "\u6C34\u795E\u7384\u51A5\xB7\u5B34\u79BA\u5F3A",
      boss_zhuanxu_ab: "\u989B\u987C",
      boss_zhuanxu: "\u989B\u987C\xB7\u59EC\u989B\u987C",
      boss_lingqu: "\u7075\u8EAF",
      boss_lingqu_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u624B\u724C\u4E0A\u9650+1\uFF1B\u9632\u6B62\u4F60\u53D7\u5230\u7684\u5927\u4E8E1\u70B9\u7684\u4F24\u5BB3\u3002",
      boss_zirun: "\u6ECB\u6DA6",
      boss_zirun_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u4EE4\u6240\u6709\u89D2\u8272\u6478\u4E00\u5F20\u724C\uFF0C\u82E5\u5176\u88C5\u5907\u533A\u5185\u6709\u724C\uFF0C\u5219\u5176\u989D\u5916\u6478\u4E00\u5F20\u724C\u3002",
      boss_juehong: "\u51B3\u6D2A",
      boss_juehong_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u4EE4\u6240\u6709\u654C\u65B9\u89D2\u8272\u81EA\u5DF1\u5F03\u7F6E\u81EA\u5DF1\u7684\u88C5\u5907\u533A\u5185\u7684\u6240\u6709\u724C\uFF0C\u82E5\u5176\u88C5\u5907\u533A\u5185\u6CA1\u6709\u724C\uFF0C\u5219\u6539\u4E3A\u4F60\u5F03\u7F6E\u5176\u4E00\u5F20\u624B\u724C\u3002",
      boss_zaoyi: "\u7682\u4EEA",
      boss_zaoyi_info: "\u9501\u5B9A\u6280\uFF0C\u53EA\u8981\u6C34\u795E\u7384\u51A5\u5B58\u6D3B\uFF0C\u4F60\u4E0D\u4F1A\u6210\u4E3A\u654C\u65B9\u89D2\u8272\u4F7F\u7528\u9526\u56CA\u724C\u7684\u76EE\u6807\uFF0C\u53EA\u8981\u6C34\u795E\u5171\u5DE5\u5B58\u6D3B\uFF0C\u4F60\u4E0D\u4F1A\u6210\u4E3A\u654C\u65B9\u89D2\u8272\u4F7F\u7528\u57FA\u672C\u724C\u7684\u76EE\u6807\u3002\u6C34\u795E\u7384\u51A5\u548C\u6C34\u795E\u5171\u5DE5\u5747\u6B7B\u4EA1\u540E\uFF0C\u4F60\u6478\u56DB\u5F20\u724C\uFF0C\u7136\u540E\u4ECE\u4E0B\u56DE\u5408\u5F00\u59CB\uFF0C\u6BCF\u4E2A\u56DE\u5408\u5F00\u59CB\u65F6\u4F7F\u4F53\u529B\u503C\u6700\u5C11\u7684\u654C\u65B9\u89D2\u8272\u5931\u53BB\u6240\u6709\u4F53\u529B\u3002",
      boss_baiyi: "\u767D\u4EEA",
      boss_baiyi_info: "\u9501\u5B9A\u6280\uFF0C\u6BCF\u540D\u654C\u65B9\u89D2\u8272\u7684\u6478\u724C\u9636\u6BB5\uFF0C\u82E5\u5F53\u524D\u8F6E\u6570\u5C0F\u4E8E3\uFF0C\u5176\u5C11\u6478\u4E00\u5F20\u724C\uFF1B\u7B2C\u4E94\u8F6E\u5F00\u59CB\u65F6\uFF0C\u6BCF\u540D\u654C\u65B9\u89D2\u8272\u5F03\u7F6E\u4E24\u5F20\u724C\uFF1B\u5F53\u5DF1\u65B9\u89D2\u8272\u53D7\u5230\u7684\u96F7\u7535\u4F24\u5BB3\u65F6\uFF0C\u82E5\u5F53\u524D\u8F6E\u6570\u5C0F\u4E8E7\uFF0C\u5176\u9632\u6B62\u6B64\u4F24\u5BB3\u3002",
      boss_qingzhu: "\u64CE\u67F1",
      boss_qingzhu_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u8DF3\u8FC7\u5F03\u724C\u9636\u6BB5\uFF0C\u82E5\u4F60\u6CA1\u6709\u201C\u6B9B\u9876\u201D\uFF0C\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u4E0D\u80FD\u4F7F\u7528\u3010\u6740\u3011\u3002",
      boss_jiazu: "\u67B7\u8DB3",
      boss_jiazu_info: "\u9501\u5B9A\u6280\uFF0C\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u5F03\u7F6E\u4F60\u4E0A\u5BB6\u548C\u4E0B\u5BB6\u7684\u654C\u65B9\u89D2\u8272\u7684\u88C5\u5907\u533A\u5185\u7684\u5750\u9A91\u724C\u3002",
      boss_jiding: "\u6B9B\u9876",
      boss_jiding_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u5DF1\u65B9\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F24\u5BB3\u6765\u6E90\u4E3A\u654C\u65B9\u89D2\u8272\uFF0C\u5219\u4F60\u89C6\u4E3A\u5BF9\u4F24\u5BB3\u6765\u6E90\u4F7F\u7528\u96F7\u3010\u6740\u3011\uFF0C\u82E5\u6B64\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\uFF0C\u84D0\u6536\u56DE\u590D1\u70B9\u4F53\u529B\u3002\u7136\u540E\u4F60\u5931\u53BB\u6B64\u6280\u80FD\u3002",
      boss_xingqiu: "\u5211\u79CB",
      boss_xingqiu_info: "\u9501\u5B9A\u6280\uFF0C\u6BCF\u4E24\u8F6E\u7684\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u6A2A\u7F6E\u6240\u6709\u654C\u65B9\u89D2\u8272\uFF0C\u7136\u540E\u4F7F\u660E\u5211\u67F1\u83B7\u5F97\u3016\u6B9B\u9876\u3017\u3002",
      boss_kuangxiao: "\u72C2\u5578",
      boss_kuangxiao_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u56DE\u5408\u5185\uFF0C\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6CA1\u6709\u8DDD\u79BB\u9650\u5236\uFF0C\u4E14\u6307\u5B9A\u6240\u6709\u654C\u65B9\u89D2\u8272\u4E3A\u76EE\u6807\u3002",
      boss_shenyi: "\u795E\u88D4",
      boss_shenyi_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u6B66\u5C06\u724C\u59CB\u7EC8\u6B63\u9762\u5411\u4E0A\uFF0C\u4F60\u7684\u5224\u5B9A\u533A\u5185\u7684\u724C\u6548\u679C\u53CD\u8F6C\u3002",
      boss_shenen: "\u795E\u6069",
      boss_shenen_info: "\u9501\u5B9A\u6280\uFF0C\u6240\u6709\u5DF1\u65B9\u89D2\u8272\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u9650\u5236\uFF1B\u6240\u6709\u654C\u65B9\u89D2\u8272\u6478\u724C\u9636\u6BB5\u591A\u6478\u4E00\u5F20\u724C\u4E14\u624B\u724C\u4E0A\u9650+1\u3002",
      boss_fentian: "\u711A\u5929",
      boss_fentian_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u9020\u6210\u7684\u4F24\u5BB3\u89C6\u4E3A\u706B\u7130\u4F24\u5BB3\uFF1B\u4F60\u4F7F\u7528\u7EA2\u8272\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\uFF0C\u4E14\u4E0D\u53EF\u88AB\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3010\u95EA\u3011\u6216\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u54CD\u5E94\u3002",
      boss_fentian2: "\u711A\u5929",
      boss_xingxia: "\u884C\u590F",
      boss_xingxia_info: "\u6BCF\u4E24\u8F6E\u9650\u4E00\u6B21\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u7130\u7075\u9020\u62102\u70B9\u706B\u7130\u4F24\u5BB3\uFF0C\u7136\u540E\u4EE4\u6BCF\u540D\u654C\u65B9\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1.\u5F03\u7F6E\u4E00\u5F20\u7EA2\u8272\u724C\uFF1B2.\u4F60\u5BF9\u5176\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\u3002",
      boss_huihuo: "\u56DE\u706B",
      boss_huihuo_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u5BF9\u6240\u6709\u654C\u65B9\u89D2\u8272\u5404\u9020\u62103\u70B9\u706B\u7130\u4F24\u5BB3\uFF1B\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u591A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
      boss_furan: "\u590D\u71C3",
      boss_furan2: "\u590D\u71C3",
      boss_furan_info: "\u5F53\u4F60\u6FD2\u6B7B\u65F6\uFF0C\u6240\u6709\u654C\u65B9\u89D2\u8272\u89C6\u4E3A\u53EF\u4EE5\u5C06\u7EA2\u8272\u724C\u5F53\u3010\u6843\u3011\u5BF9\u4F60\u4F7F\u7528\u3002",
      boss_chiyi: "\u8D64\u4EEA",
      boss_chiyi2: "\u8D64\u4EEA",
      boss_chiyi_info: "\u9501\u5B9A\u6280\uFF0C\u4ECE\u7B2C\u4E09\u8F6E\u5F00\u59CB\uFF0C\u654C\u65B9\u89D2\u8272\u53D7\u5230\u7684\u4F24\u5BB3+1\uFF1B\u7B2C\u4E94\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u5BF9\u6240\u6709\u89D2\u8272\u5404\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\uFF1B\u7B2C\u4E03\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u5BF9\u7130\u7075\u9020\u62105\u70B9\u706B\u7130\u4F24\u5BB3\u3002",
      boss_buchun: "\u5E03\u6625",
      boss_buchun_info: "\u6BCF\u4E24\u8F6E\u9650\u4E00\u6B21\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u82E5\u573A\u4E0A\u6709\u6B7B\u4EA1\u7684\u6811\u7CBE\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u590D\u6D3B\u6240\u6709\u6811\u7CBE\uFF0C\u4F7F\u5176\u56DE\u590D\u4F53\u529B\u81F31\u70B9\uFF0C\u8865\u5145\u624B\u724C\u81F3\u4E24\u5F20\uFF1B\u82E5\u573A\u4E0A\u6CA1\u6709\u6B7B\u4EA1\u7684\u6811\u7CBE\uFF0C\u4F60\u53EF\u4EE5\u4E3A\u4E00\u540D\u5DF1\u65B9\u89D2\u8272\u56DE\u590D2\u70B9\u4F53\u529B\u3002",
      boss_cuidu: "\u6DEC\u6BD2",
      boss_cuidu_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u5BF9\u654C\u65B9\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u82E5\u5176\u6CA1\u6709\u201C\u4E2D\u6BD2\u201D\uFF0C\u4F60\u4EE4\u5176\u83B7\u5F97\u201C\u4E2D\u6BD2\u201D\uFF0C\u7136\u540E\u4EE4\u6728\u795E\u52FE\u8292\u6478\u4E00\u5F20\u724C\u3002",
      boss_zhongdu: "\u4E2D\u6BD2",
      boss_zhongdu_bg: "\u6BD2",
      boss_zhongdu_info: "\u9501\u5B9A\u6280\uFF0C\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u8FDB\u884C\u5224\u5B9A\uFF0C\u82E5\u7ED3\u679C\u4E0D\u4E3A\u7EA2\u6843\uFF0C\u4F60\u53D7\u52301\u70B9\u65E0\u6765\u6E90\u7684\u4F24\u5BB3\uFF0C\u82E5\u7ED3\u679C\u4E0D\u4E3A\u9ED1\u6843\uFF0C\u4F60\u5931\u53BB\u6B64\u6280\u80FD\u3002",
      boss_qingyi: "\u9752\u4EEA",
      boss_qingyi_info: "\u9501\u5B9A\u6280\uFF0C\u7B2C\u4E09\u8F6E\u5F00\u59CB\u65F6\uFF0C\u5DF1\u65B9\u89D2\u8272\u5404\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u7B2C\u4E94\u8F6E\u5F00\u59CB\u65F6\uFF0C\u654C\u65B9\u89D2\u8272\u5404\u5931\u53BB1\u70B9\u4F53\u529B\uFF1B\u7B2C\u4E03\u8F6E\u5F00\u59CB\u65F6\uFF0C\u590D\u6D3B\u6728\u795E\u52FE\u8292\u548C\u6811\u7CBE\uFF0C\u4F7F\u5176\u5404\u6478\u4E09\u5F20\u724C\uFF0C\u5404+1\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u5404\u56DE\u590D3\u70B9\u4F53\u529B\u3002",
      boss_guimou: "\u9B3C\u8C0B",
      boss_guimou_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u968F\u673A\u7684\u5176\u4ED6\u89D2\u8272\u8FDB\u5165\u6DF7\u4E71\u72B6\u6001\u76F4\u5230\u5176\u4E0B\u4E00\u56DE\u5408\u7ED3\u675F\u3002",
      boss_yuance: "\u8FDC\u7B56",
      boss_yuance_info: "\u6BCF\u5F53\u4E00\u540D\u89D2\u8272\u53D7\u5230\u5176\u4ED6\u89D2\u8272\u7684\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\u5E76\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF1A1. \u82E5\u7ED3\u679C\u4E3A\u9ED1\u8272\uFF0C\u53D7\u4F24\u5BB3\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u5426\u5219\u4F24\u5BB3\u6765\u6E90\u5931\u53BB1\u70B9\u4F53\u529B\uFF1B2. \u82E5\u7ED3\u679C\u4E3A\u7EA2\u8272\uFF0C\u53D7\u4F24\u5BB3\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u5426\u5219\u4F24\u5BB3\u6765\u6E90\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      boss_qizuo: "\u5947\u4F50",
      boss_qizuo_info: "\u4F60\u53EF\u4EE5\u4EE4\u4F60\u7684\u666E\u901A\u9526\u56CA\u724C\u989D\u5916\u7ED3\u7B97\u4E00\u6B21\u3002",
      boss_guixin: "\u5F52\u5FC3",
      boss_guixin_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u89D2\u8272\u6478\u724C\u65F6\uFF0C\u82E5\u6478\u724C\u6570\u4E0D\u5C11\u4E8E2\uFF0C\u987B\u5C06\u6478\u5230\u7684\u724C\u4E2D\u7684\u4E00\u5F20\u4EA4\u7ED9\u4F60\u3002",
      xiongcai: "\u96C4\u624D",
      xiongcai_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u5728\u56DE\u5408\u7ED3\u675F\u540E\u968F\u673A\u83B7\u5F97\u4E00\u4E2A\u9B4F\u52BF\u529B\u89D2\u8272\u7684\u6240\u6709\u6280\u80FD\u3002",
      xiaoxiong: "\u67AD\u96C4",
      xiaoxiong_info: "\u9501\u5B9A\u6280\uFF0C\u6BCF\u5F53\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u57FA\u672C\u724C\u6216\u9526\u56CA\u724C\uFF0C\u4F60\u83B7\u5F97\u4E00\u5F20\u4E0E\u4E4B\u540C\u540D\u7684\u724C\uFF1B\u5728\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u5176\u672C\u56DE\u5408\u6CA1\u6709\u4F7F\u7528\u724C\uFF0C\u4F60\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
      boss_zhangwu: "\u7AE0\u6B66",
      boss_zhangwu_info: "\u6BCF\u5F53\u4F60\u53D7\u5230\u4E00\u6B21\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\u5E76\u4EE4\u4F24\u5BB3\u6765\u6E90\u9009\u62E9\u4E00\u9879\uFF1A\u5F03\u7F6E\u7B49\u91CF\u7684\u724C\uFF0C\u6216\u53D7\u5230\u7B49\u91CF\u7684\u4F24\u5BB3\u3002",
      xiangxing: "\u79B3\u661F",
      xiangxing_info: "\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F977\u679A\u661F\uFF1B\u6BCF\u5F53\u4F60\u7D2F\u8BA1\u6263\u51CF7\u70B9\u4F53\u529B\uFF0C\u4F60\u5931\u53BB\u4E00\u679A\u661F\uFF0C\u5E76\u9020\u62107\u70B9\u96F7\u5C5E\u6027\u4F24\u5BB3\uFF0C\u968F\u673A\u5206\u914D\u7ED9\u5176\u4ED6\u89D2\u8272\uFF1B\u5F53\u4F60\u5931\u53BB\u5168\u90E8\u661F\u540E\uFF0C\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u53D8\u4E3A3\u3002",
      yueyin: "\u6708\u9690",
      yueyin_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u6BCF\u4E00\u679A\u661F\u5BF9\u5E94\u7684\u4E00\u4E2A\u7279\u5B9A\u6761\u4EF6\uFF0C\u5F53\u4F60\u5931\u53BB\u661F\u65F6\uFF0C\u82E5\u6EE1\u8DB3\u6B64\u6761\u4EF6\uFF0C\u5219\u4E0D\u9020\u6210\u4F24\u5BB3\u3002",
      xiangxing7_info: "\u4F60\u6CA1\u6709\u624B\u724C",
      xiangxing6_info: "\u6B64\u6B21\u53D7\u5230\u7684\u662F\u706B\u5C5E\u6027\u4F24\u5BB3",
      xiangxing5_info: "\u6B64\u6B21\u53D7\u5230\u7684\u662F\u96F7\u5C5E\u6027\u4F24\u5BB3",
      xiangxing4_info: "\u6B64\u6B21\u4E3A\u5931\u53BB\u4F53\u529B",
      xiangxing3_info: "\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6709\u81F3\u5C114\u4EF6\u88C5\u5907",
      xiangxing2_info: "\u4F60\u7684\u5224\u5B9A\u533A\u5185\u81F3\u5C11\u6709\u4E24\u5F20\u724C",
      xiangxing1_info: "\u573A\u4E0A\u53EA\u67092\u540D\u5B58\u6D3B\u89D2\u8272",
      gaiming: "\u6539\u547D",
      gaiming_info: "\u9501\u5B9A\u6280\uFF0C\u5728\u4F60\u7684\u5224\u5B9A\u724C\u751F\u6548\u524D\uFF0C\u4F60\u89C2\u770B\u724C\u5806\u9876\u7684\u4E03\u5F20\u724C\u5E76\u9009\u62E9\u4E00\u5F20\u4F5C\u4E3A\u5224\u5B9A\u7ED3\u679C\uFF0C\u6B64\u7ED3\u679C\u4E0D\u53EF\u66F4\u6539\u3002",
      fengqi: "\u98CE\u8D77",
      fengqi_info: "\u51C6\u5907\u9636\u6BB5\u548C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4EFB\u610F\u4E00\u5F20\u666E\u901A\u9526\u56CA\u724C\u3002",
      jiaoxia: "\u768E\u971E",
      jiaoxia_info: "\u6BCF\u5F53\u4F60\u6210\u4E3A\u7EA2\u8272\u724C\u7684\u76EE\u6807\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u3002",
      lingbo: "\u51CC\u6CE2",
      lingbo_info: "\u6BCF\u5F53\u4F60\u4F7F\u7528\u6216\u6253\u51FA\u4E00\u5F20\u95EA\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E24\u5F20\u724C\u3002",
      tiandao: "\u5929\u9053",
      tiandao_info: "\u4EFB\u610F\u4E00\u540D\u89D2\u8272\u7684\u5224\u5B9A\u751F\u6548\u524D\uFF0C\u4F60\u53EF\u4EE5\u6253\u51FA\u4E00\u5F20\u724C\u66FF\u6362\u4E4B\u3002",
      yunshen: "\u4E91\u8EAB",
      yunshen2: "\u4E91\u8EAB",
      yunshen_info: "\u6BCF\u5F53\u4F60\u4F7F\u7528\u6216\u6253\u51FA\u4E00\u5F20\u95EA\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4F60\u7684\u9632\u5FA1\u8DDD\u79BB+1\uFF1B\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u5C06\u7D2F\u8BA1\u7684\u9632\u5FA1\u8DDD\u79BB\u6E05\u96F6\uFF0C\u7136\u540E\u6478\u7B49\u91CF\u7684\u724C\u3002",
      lianji: "\u8FDE\u8BA1",
      lianji_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u5F20\u624B\u724C\u5E76\u6307\u5B9A\u4E24\u540D\u89D2\u8272\u8FDB\u884C\u62FC\u70B9\uFF0C\u62FC\u70B9\u8D62\u7684\u89D2\u8272\u83B7\u5F97\u6B64\u724C\uFF0C\u5E76\u5BF9\u6CA1\u8D62\u7684\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
      mazui: "\u9EBB\u9189",
      mazui2: "\u9EBB\u9189",
      mazui_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u624B\u724C\u7F6E\u4E8E\u4E00\u540D\u89D2\u8272\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u8BE5\u89D2\u8272\u9020\u6210\u7684\u4E0B\u4E00\u6B21\u4F24\u5BB3-1\uFF0C\u7136\u540E\u83B7\u5F97\u6B64\u724C\u3002",
      boss_nbianshen: "\u53D8\u5F62",
      boss_nbianshenx: "\u53D8\u5F62",
      boss_nbianshenx_info: "\u4F60\u4ECE\u7B2C\u4E8C\u8F6E\u5F00\u59CB\uFF0C\u6BCF\u4E00\u8F6E\u5E7B\u5316\u4E3A\u8B66\u89C9\u3001\u4EFB\u6027\u3001\u777F\u667A\u3001\u66B4\u6012\u56DB\u79CD\u968F\u673A\u72B6\u6001\u4E2D\u7684\u4E00\u79CD\u3002",
      boss_mengtai: "\u840C\u6001",
      boss_mengtai_info: "\u9501\u5B9A\u6280\uFF0C\u82E5\u4F60\u7684\u51FA\u724C\u9636\u6BB5\u88AB\u8DF3\u8FC7\uFF0C\u4F60\u8DF3\u8FC7\u672C\u56DE\u5408\u7684\u5F03\u724C\u9636\u6BB5\uFF1B\u82E5\u4F60\u7684\u6478\u724C\u9636\u6BB5\u88AB\u8DF3\u8FC7\uFF0C\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u6478\u4E09\u5F20\u724C\u3002",
      boss_ruizhi: "\u777F\u667A",
      boss_ruizhi_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u89D2\u8272\u7684\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u5176\u9009\u62E9\u4E00\u5F20\u624B\u724C\u548C\u4E00\u5F20\u88C5\u5907\u533A\u91CC\u7684\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u5176\u4F59\u7684\u724C\u3002",
      boss_jingjue: "\u8B66\u89C9",
      boss_jingjue_info: "\u6BCF\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u5931\u53BB\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u82E5\u7ED3\u679C\u4E3A\u7EA2\u8272\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      boss_renxing: "\u4EFB\u6027",
      boss_renxing_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u56DE\u5408\u5916\uFF0C\u4E00\u540D\u89D2\u8272\u53D7\u52301\u70B9\u4F24\u5BB3\u540E\u6216\u56DE\u590D1\u70B9\u4F53\u529B\u65F6\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
      boss_nbaonu: "\u66B4\u6012",
      boss_nbaonu_info: "\u9501\u5B9A\u6280\uFF0C\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u6539\u4E3A\u6478X\u5F20\u724C\uFF08X\u4E3A4\u5230\u4F60\u4F53\u529B\u503C\u95F4\u7684\u968F\u673A\u6570\uFF09\uFF1B\u82E5\u4F60\u7684\u4F53\u529B\u503C\u5C0F\u4E8E5\uFF0C\u5219\u4F60\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u7684\u4F24\u5BB3+1\u4E14\u65E0\u6B21\u6570\u9650\u5236\u3002",
      boss_shouyi: "\u517D\u88D4",
      boss_shouyi_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u9650\u5236\u3002",
      boss_nianrui: "\u5E74\u745E",
      boss_nianrui_info: "\u9501\u5B9A\u6280\uFF0C\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u989D\u5916\u6478\u4E24\u5F20\u724C\u3002",
      boss_qixiang: "\u797A\u7965",
      boss_qixiang1: "\u797A\u7965",
      boss_qixiang2: "\u797A\u7965",
      boss_qixiang_info: "\u4E50\u4E0D\u601D\u8700\u5224\u5B9A\u65F6\uFF0C\u4F60\u7684\u65B9\u5757\u5224\u5B9A\u724C\u89C6\u4E3A\u7EA2\u6843\uFF1B\u5175\u7CAE\u5BF8\u65AD\u5224\u5B9A\u65F6\uFF0C\u4F60\u7684\u9ED1\u6843\u5224\u5B9A\u724C\u89C6\u4E3A\u8349\u82B1\u3002",
      qiwu: "\u6816\u68A7",
      qiwu_info: "\u9501\u5B9A\u6280\u3002\u6BCF\u5F53\u4F60\u4F7F\u7528\u4E00\u5F20\u6885\u82B1\u724C\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      jizhen: "\u6FC0\u9635",
      jizhen_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u6240\u81F3\u591A\u4E24\u540D\u5DF2\u53D7\u4F24\u89D2\u8272\u6478\u4E00\u5F20\u724C\u3002",
      boss_yushou: "\u9A6D\u517D",
      boss_yushou_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u6240\u6709\u654C\u65B9\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u5357\u86EE\u5165\u4FB5\u3011\u3002",
      boss_moyany: "\u9B54\u708E",
      boss_moyany_info: "\u6BCF\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u5931\u53BB\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u82E5\u7ED3\u679C\u4E3A\u7EA2\u8272\uFF0C\u4F60\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62102\u70B9\u706B\u7130\u4F24\u5BB3\u3002",
      boss_modao: "\u9B54\u9053",
      boss_modao_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u3002",
      boss_mojian: "\u9B54\u7BAD",
      boss_mojian_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u6240\u6709\u654C\u65B9\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u4E07\u7BAD\u9F50\u53D1\u3011\u3002",
      boss_danshu: "\u4E39\u672F",
      boss_danshu_info: "\u6BCF\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u5931\u53BB\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u82E5\u7ED3\u679C\u4E3A\u7EA2\u8272\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      boss_zuijiu: "\u9189\u9152",
      boss_zuijiu_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u56E0\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+1\u3002",
      boss_taiping: "\u592A\u5E73",
      boss_taiping_info: "\u9501\u5B9A\u6280\uFF0C\u6478\u724C\u9636\u6BB5\u6478\u724C\u65F6\uFF0C\u4F60\u7684\u6478\u724C\u6570\u91CF+2\u3002",
      boss_suoming: "\u7D22\u547D",
      boss_suoming_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u5C06\u4EFB\u610F\u540D\u672A\u88AB\u6A2A\u7F6E\u7684\u5176\u4ED6\u89D2\u8272\u7684\u6B66\u5C06\u724C\u6A2A\u7F6E\u3002",
      boss_xixing: "\u5438\u661F",
      boss_xixing_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u5BF9\u4EFB\u610F\u4E00\u540D\u6A2A\u7F6E\u7684\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u96F7\u7535\u4F24\u5BB3\uFF0C\u7136\u540E\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      boss_baolian: "\u66B4\u655B",
      boss_baolian_info: "\u9501\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u3002",
      boss_manjia: "\u86EE\u7532",
      boss_manjia_info: "\u9501\u5B9A\u6280\uFF0C\u82E5\u4F60\u7684\u88C5\u5907\u533A\u5185\u6CA1\u6709\u9632\u5177\u724C\uFF0C\u5219\u4F60\u89C6\u4E3A\u88C5\u5907\u4E86\u3010\u85E4\u7532\u3011\u3002",
      boss_xiaoshou: "\u67AD\u9996",
      boss_xiaoshou_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u5BF9\u4F53\u529B\u4E0D\u5C0F\u4E8E\u4F60\u7684\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62103\u70B9\u4F24\u5BB3\u3002",
      boss_guiji: "\u8BE1\u8BA1",
      boss_guiji_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u7684\u5224\u5B9A\u533A\u5185\u6709\u724C\uFF0C\u4F60\u968F\u673A\u5F03\u7F6E\u5176\u4E2D\u4E00\u5F20\u724C\u3002",
      boss_lianyu: "\u70BC\u72F1",
      boss_lianyu_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u6240\u6709\u654C\u65B9\u89D2\u8272\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\u3002",
      boss_guihuo: "\u9B3C\u706B",
      boss_guihuo_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\u3002",
      boss_minbao: "\u51A5\u7206",
      boss_minbao_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u5BF9\u573A\u4E0A\u6240\u6709\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\u3002",
      boss_luolei: "\u843D\u96F7",
      boss_luolei_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u96F7\u7535\u4F24\u5BB3\u3002",
      boss_beiming: "\u60B2\u9E23",
      boss_beiming_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u4EE4\u6740\u6B7B\u4F60\u7684\u89D2\u8272\u5F03\u7F6E\u6240\u6709\u624B\u724C\u3002",
      boss_guimei: "\u9B3C\u9B45",
      boss_guimei_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4E0D\u80FD\u6210\u4E3A\u5EF6\u65F6\u7C7B\u9526\u56CA\u7684\u76EE\u6807\u3002",
      boss_didong: "\u5730\u52A8",
      boss_didong_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u654C\u65B9\u89D2\u8272\u5C06\u5176\u6B66\u5C06\u724C\u7FFB\u9762\u3002",
      boss_shanbeng: "\u5C71\u5D29",
      boss_shanbeng_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u4EE4\u6240\u6709\u5176\u4ED6\u89D2\u8272\u5F03\u7F6E\u5176\u88C5\u5907\u533A\u5185\u7684\u6240\u6709\u724C\u3002",
      boss_chiyan_intro1: "&nbsp;\u7B2C\u4E00\u5173",
      boss_chiyan_intro1_info: "\u6311\u6218\u6731\u96C0",
      boss_chiyan_intro2: "&nbsp;\u7B2C\u4E8C\u5173",
      boss_chiyan_intro2_info: "\u6311\u6218\u706B\u795E\u795D\u878D\u3001\u7130\u7075",
      boss_chiyan_intro3: "&nbsp;\u7B2C\u4E09\u5173",
      boss_chiyan_intro3_info: "\u6311\u6218\u708E\u5E1D\u3001\u706B\u795E\u795D\u878D\u3001\u7130\u7075",
      boss_chiyan_intro3_append: "\u6BCF\u901A\u8FC7\u4E00\u5173\uFF0C\u6E38\u620F\u8F6E\u6570\u6E05\u96F6\uFF0C\u9635\u4EA1\u89D2\u8272\u590D\u6D3B\uFF0C\u6240\u6709\u89D2\u8272\u91CD\u7F6E\u6B66\u5C06\u548C\u533A\u57DF\u5185\u7684\u724C\uFF0C\u5E76\u83B7\u5F974-X\u5F20\u8D77\u59CB\u624B\u724C\uFF0CX\u4E3A\u9635\u4EA1\u89D2\u8272\u6570\u3002",
      boss_qingmu_intro1: "&nbsp;\u7B2C\u4E00\u5173",
      boss_qingmu_intro1_info: "\u6311\u6218\u9752\u9F99",
      boss_qingmu_intro2: "&nbsp;\u7B2C\u4E8C\u5173",
      boss_qingmu_intro2_info: "\u6311\u6218\u6728\u795E\u52FE\u8292\u3001\u6811\u7CBE",
      boss_qingmu_intro3: "&nbsp;\u7B2C\u4E09\u5173",
      boss_qingmu_intro3_info: "\u6311\u6218\u592A\u660A\u3001\u6728\u795E\u52FE\u8292\u3001\u6811\u7CBE",
      boss_qingmu_intro3_append: "\u6BCF\u901A\u8FC7\u4E00\u5173\uFF0C\u6E38\u620F\u8F6E\u6570\u6E05\u96F6\uFF0C\u9635\u4EA1\u89D2\u8272\u590D\u6D3B\uFF0C\u6240\u6709\u89D2\u8272\u91CD\u7F6E\u6B66\u5C06\u548C\u533A\u57DF\u5185\u7684\u724C\uFF0C\u5E76\u83B7\u5F974-X\u5F20\u8D77\u59CB\u624B\u724C\uFF0CX\u4E3A\u9635\u4EA1\u89D2\u8272\u6570\u3002",
      boss_xuanlin_intro1: "&nbsp;\u7B2C\u4E00\u5173",
      boss_xuanlin_intro1_info: "\u6311\u6218\u7384\u6B66",
      boss_xuanlin_intro2: "&nbsp;\u7B2C\u4E8C\u5173",
      boss_xuanlin_intro2_info: "\u6311\u6218\u6C34\u795E\u7384\u51A5\u3001\u6C34\u795E\u5171\u5DE5",
      boss_xuanlin_intro3: "&nbsp;\u7B2C\u4E09\u5173",
      boss_xuanlin_intro3_info: "\u6311\u6218\u989B\u987C\u3001\u6C34\u795E\u7384\u51A5\u3001\u6C34\u795E\u5171\u5DE5",
      boss_xuanlin_intro3_append: "\u6BCF\u901A\u8FC7\u4E00\u5173\uFF0C\u6E38\u620F\u8F6E\u6570\u6E05\u96F6\uFF0C\u9635\u4EA1\u89D2\u8272\u590D\u6D3B\uFF0C\u6240\u6709\u89D2\u8272\u91CD\u7F6E\u6B66\u5C06\u548C\u533A\u57DF\u5185\u7684\u724C\uFF0C\u5E76\u83B7\u5F974-X\u5F20\u8D77\u59CB\u624B\u724C\uFF0CX\u4E3A\u9635\u4EA1\u89D2\u8272\u6570\u3002",
      boss_baimang_intro1: "&nbsp;\u7B2C\u4E00\u5173",
      boss_baimang_intro1_info: "\u6311\u6218\u767D\u864E",
      boss_baimang_intro2: "&nbsp;\u7B2C\u4E8C\u5173",
      boss_baimang_intro2_info: "\u6311\u6218\u91D1\u795E\u84D0\u6536\u3001\u660E\u5211\u67F1",
      boss_baimang_intro3: "&nbsp;\u7B2C\u4E09\u5173",
      boss_baimang_intro3_info: "\u6311\u6218\u5C11\u660A\u3001\u91D1\u795E\u84D0\u6536\u3001\u660E\u5211\u67F1",
      boss_baimang_intro3_append: "\u6BCF\u901A\u8FC7\u4E00\u5173\uFF0C\u6E38\u620F\u8F6E\u6570\u6E05\u96F6\uFF0C\u9635\u4EA1\u89D2\u8272\u590D\u6D3B\uFF0C\u6240\u6709\u89D2\u8272\u91CD\u7F6E\u6B66\u5C06\u548C\u533A\u57DF\u5185\u7684\u724C\uFF0C\u5E76\u83B7\u5F974-X\u5F20\u8D77\u59CB\u624B\u724C\uFF0CX\u4E3A\u9635\u4EA1\u89D2\u8272\u6570\u3002",
      boss_bianshen_intro1: "&nbsp;\u7B2C\u4E00\u5173",
      boss_bianshen_intro1_info: "\u6311\u6218\u9B51\u3001\u9B45\u3001\u9B4D\u3001\u9B49\u4E2D\u7684\u968F\u673A\u4E00\u4E2A",
      boss_bianshen_intro2: "&nbsp;\u7B2C\u4E8C\u5173",
      boss_bianshen_intro2_info: "\u6311\u6218\u725B\u5934\u3001\u9A6C\u9762\u4E2D\u7684\u968F\u673A\u4E00\u4E2A",
      boss_bianshen_intro3: "&nbsp;\u7B2C\u4E09\u5173",
      boss_bianshen_intro3_info: "\u6311\u6218\u767D\u65E0\u5E38\u3001\u9ED1\u65E0\u5E38\u4E2D\u7684\u968F\u673A\u4E00\u4E2A",
      boss_bianshen_intro4: "&nbsp;\u7B2C\u56DB\u5173",
      boss_bianshen_intro4_info: "\u6311\u6218\u7F57\u5239\u3001\u591C\u53C9\u4E2D\u7684\u968F\u673A\u4E00\u4E2A",
      // boss_bianshen2:'后援',
      // boss_bianshen2_info:'你死亡后，随机召唤牛头、马面中的一个。',
      // boss_bianshen3:'后援',
      // boss_bianshen3_info:'你死亡后，随机召唤白无常、黑无常中的一个。',
      // boss_bianshen4:'后援',
      // boss_bianshen4_info:'你死亡后，随机召唤罗刹、夜叉中的一个。',
      boss_qiangzheng: "\u5F3A\u5F81",
      boss_qiangzheng_info: "\u9501\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u83B7\u5F97\u6BCF\u4E2A\u654C\u65B9\u89D2\u8272\u7684\u4E00\u5F20\u624B\u724C\u3002",
      boss_baolin: "\u66B4\u51CC",
      guizhen: "\u5F52\u771F",
      guizhen_info: "\u6BCF\u5F53\u4F60\u5931\u53BB\u6700\u540E\u4E00\u5F20\u624B\u724C\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u6240\u6709\u654C\u4EBA\u5931\u53BB\u5168\u90E8\u624B\u724C\uFF0C\u6CA1\u6709\u624B\u724C\u7684\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\uFF08\u4E0D\u89E6\u53D1\u6280\u80FD\uFF09\u3002",
      boss_shengshou: "\u5723\u624B",
      boss_shengshou_info: "\u6BCF\u5F53\u4F60\u4F7F\u7528\u4E00\u5F20\u724C\uFF0C\u4F60\u53EF\u4EE5\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u82E5\u4E3A\u7EA2\u8272\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      wuqin: "\u4E94\u79BD\u620F",
      wuqin_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u6CA1\u6709\u624B\u724C\uFF0C\u53EF\u4EE5\u6478\u4E09\u5F20\u724C\u3002",
      boss_konghun: "\u63A7\u5FC3",
      boss_konghun_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u6307\u5B9A\u4E00\u540D\u654C\u4EBA\u4EE4\u5176\u8FDB\u5165\u6DF7\u4E71\u72B6\u6001\uFF08\u4E0D\u53D7\u5BF9\u65B9\u63A7\u5236\uFF0C\u5E76\u5C06\u961F\u53CB\u89C6\u4E3A\u654C\u4EBA\uFF09\u76F4\u5230\u4E0B\u4E00\u56DE\u5408\u5F00\u59CB\u3002",
      yuehun: "\u6708\u9B42",
      yuehun_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u6478\u4E24\u5F20\u724C\u3002",
      fengwu: "\u98CE\u821E",
      fengwu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u53EF\u4EE4\u9664\u4F60\u5916\u7684\u6240\u6709\u89D2\u8272\u4F9D\u6B21\u5BF9\u4E0E\u5176\u8DDD\u79BB\u6700\u8FD1\u7684\u53E6\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u65E0\u6CD5\u5982\u6B64\u505A\u8005\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
      boss_wange: "\u7B19\u6B4C",
      huanhua: "\u5E7B\u5316",
      huanhua_info: "\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F97\u5176\u4ED6\u89D2\u8272\u7684\u6240\u6709\u6280\u80FD\uFF0C\u4F53\u529B\u4E0A\u9650\u53D8\u4E3A\u5176\u4ED6\u89D2\u8272\u4E4B\u548C\uFF1B\u5176\u4ED6\u89D2\u8272\u4E8E\u6478\u724C\u9636\u6BB5\u6478\u724C\u65F6\uFF0C\u4F60\u6478\u7B49\u91CF\u7684\u724C\uFF1B\u5176\u4ED6\u89D2\u8272\u4E8E\u5F03\u724C\u9636\u6BB5\u5F03\u724C\u65F6\uFF0C\u4F60\u5F03\u7F6E\u7B49\u91CF\u7684\u624B\u724C\u3002",
      boss_leiji: "\u96F7\u51FB",
      boss_leiji_info: "\u6BCF\u5F53\u4F60\u4F7F\u7528\u6216\u6253\u51FA\u4E00\u5F20\u3010\u95EA\u3011\uFF0C\u53EF\u4EE4\u4EFB\u610F\u4E00\u540D\u89D2\u8272\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u82E5\u7ED3\u679C\u4E3A\u9ED1\u8272\uFF0C\u5176\u53D7\u52301\u70B9\u96F7\u7535\u4F24\u5BB3\uFF0C\u7136\u540E\u4F60\u6478\u4E00\u5F20\u724C\u3002",
      jidian: "\u4E9F\u7535",
      jidian_info: "\u6BCF\u5F53\u4F60\u9020\u6210\u4E00\u6B21\u4F24\u5BB3\uFF0C\u53EF\u4EE5\u6307\u5B9A\u8DDD\u79BB\u53D7\u4F24\u5BB3\u89D2\u82721\u4EE5\u5185\u7684\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C\u5224\u5B9A\uFF0C\u82E5\u7ED3\u679C\u4E3A\u9ED1\u8272\uFF0C\u8BE5\u89D2\u8272\u53D7\u52301\u70B9\u96F7\u7535\u4F24\u5BB3\u3002",
      tinqin: "\u542C\u7434",
      boss_guihan: "\u5F52\u6C49",
      boss_guihan_info: "\u9650\u5B9A\u6280\uFF0C\u6FD2\u6B7B\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4F53\u529B\u56DE\u590D\u81F3\u4F53\u529B\u4E0A\u9650\uFF0C\u6478\u56DB\u5F20\u724C\uFF0C\u4EE4\u6240\u6709\u654C\u4EBA\u7684\u6280\u80FD\u6062\u590D\uFF0C\u5931\u53BB\u6280\u80FD\u3016\u60B2\u6B4C\u3017\u548C\u3016\u80E1\u7B33\u3017\uFF0C\u5E76\u83B7\u5F97\u6280\u80FD\u3016\u542C\u7434\u3017\u3001\u3016\u8559\u8D28\u3017\u3002",
      boss_huixin: "\u8559\u8D28",
      boss_huixin_info: "\u6BCF\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u5931\u53BB\u724C\uFF0C\u53EF\u4EE5\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u82E5\u4E3A\u9ED1\u8272\uFF0C\u5F53\u524D\u56DE\u5408\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u5426\u5219\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u6478\u4E00\u5F20\u724C\u3002",
      boss_hujia: "\u80E1\u7B33",
      boss_hujia_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u5DF2\u53D7\u4F24\uFF0C\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u6240\u6709\u6280\u80FD\u5931\u6548\uFF0C\u82E5\u5176\u6240\u6709\u6280\u80FD\u5DF2\u5931\u6548\uFF0C\u6539\u4E3A\u4EE4\u5176\u5931\u53BB1\u70B9\u4F53\u529B\u4E0A\u9650\u3002",
      boss_honglian: "\u7EA2\u83B2",
      boss_honglian_info: "\u9501\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\uFF0C\u5E76\u5BF9\u6240\u6709\u654C\u4EBA\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\u3002",
      huoshen: "\u706B\u795E",
      huoshen_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u9632\u6B62\u5373\u5C06\u53D7\u5230\u7684\u706B\u7130\u4F24\u5BB3\uFF0C\u6539\u4E3A\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      boss_xianyin: "\u4ED9\u97F3",
      boss_xianyin_info: "\u6BCF\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u5931\u53BB\u724C\uFF0C\u4F60\u53EF\u4EE5\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u82E5\u4E3A\u7EA2\u8272\uFF0C\u4F60\u4EE4\u4E00\u540D\u654C\u4EBA\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
      boss_yuhuo: "\u6D74\u706B",
      boss_yuhuo_info: "\u89C9\u9192\u6280\uFF0C\u5728\u4F60\u6D85\u69C3\u540E\uFF0C\u4F60\u83B7\u5F97\u6280\u80FD\u3016\u795E\u5A01\u3017\u3001\u3016\u6731\u7FBD\u3017\u3002",
      boss_tianyu: "\u5929\u72F1",
      boss_tianyu_info: "\u9501\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u89E3\u9664\u6A2A\u7F6E\u72B6\u6001\uFF0C\u9664\u4F60\u4E4B\u5916\u7684\u6240\u6709\u89D2\u8272\u8FDB\u5165\u6A2A\u7F6E\u72B6\u6001\u3002",
      boss_jizhi: "\u96C6\u667A",
      boss_jizhi_info: "\u6BCF\u5F53\u4F60\u4F7F\u7528\u4E00\u5F20\u975E\u8F6C\u5316\u7684\u975E\u57FA\u672C\u724C\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u5E76\u5C55\u793A\u4E4B\u3002",
      boss_guiyin: "\u5F52\u9690",
      boss_guiyin_info: "\u9501\u5B9A\u6280\uFF0C\u4F53\u529B\u503C\u6BD4\u4F60\u591A\u7684\u89D2\u8272\u65E0\u6CD5\u5728\u56DE\u5408\u5185\u5BF9\u4F60\u4F7F\u7528\u5361\u724C\u3002",
      boss_gongshen: "\u5DE5\u795E",
      boss_gongshen_info: "\u9501\u5B9A\u6280\uFF0C\u9664\u4F60\u4E4B\u5916\u7684\u89D2\u8272\u6CA1\u6709\u88C5\u5907\u533A\uFF1B\u4F60\u4E0D\u80FD\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u7684\u5EF6\u65F6\u9526\u56CA\u724C\u7684\u76EE\u6807\u3002",
      fanghua: "\u82B3\u534E",
      fanghua_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u6240\u6709\u5DF2\u7FFB\u9762\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
      tashui: "\u8E0F\u6C34",
      tashui_info: "\u6BCF\u5F53\u4F60\u4F7F\u7528\u6216\u6253\u51FA\u4E00\u5F20\u9ED1\u8272\u724C\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7FFB\u9762\u3002",
      boss_wuxin: "\u65E0\u5FC3",
      boss_wuxin_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u9632\u6B62\u5373\u5C06\u53D7\u5230\u7684\u4F24\u5BB3\uFF0C\u6539\u4E3A\u5931\u53BB1\u70B9\u4F53\u529B\uFF1B\u4F60\u4E0D\u80FD\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u7684\u5EF6\u65F6\u9526\u56CA\u7684\u76EE\u6807\u3002",
      shangshix: "\u4F24\u901D",
      shangshix2: "\u4F24\u901D",
      shangshix_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u624B\u724C\u6570\u81F3\u5C11\u4E3A4\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u503C\u5927\u4E8E1\uFF0C\u4F60\u4EE4\u573A\u4E0A\u6240\u6709\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
      boss_baonu: "\u66B4\u6012",
      boss_baonu_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u7684\u4F53\u529B\u503C\u964D\u81F34\u6216\u66F4\u4F4E\u65F6\uFF0C\u4F60\u53D8\u8EAB\u4E3A\u66B4\u6012\u6218\u795E\u6216\u795E\u9B3C\u65E0\u524D\uFF0C\u5E76\u7ACB\u5373\u5F00\u59CB\u4F60\u7684\u56DE\u5408\u3002",
      shenwei: "\u795E\u5A01",
      shenwei_info: "\u9501\u5B9A\u6280\uFF0C\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u989D\u5916\u6478X\u5F20\u724C\uFF0C\u4F60\u7684\u624B\u724C\u4E0A\u9650+X\uFF08X\u4E3A\u573A\u4E0A\u5176\u4ED6\u89D2\u8272\u7684\u6570\u76EE\u4E14\u81F3\u591A\u4E3A3\uFF09\u3002",
      xiuluo: "\u4FEE\u7F57",
      xiuluo_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u4F60\u5224\u5B9A\u533A\u5185\u4E00\u5F20\u540C\u82B1\u8272\u7684\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u91CD\u590D\u6B64\u6D41\u7A0B\u3002",
      shenqu: "\u795E\u8EAF",
      shenqu_info: "\u6BCF\u540D\u89D2\u8272\u7684\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u5C11\u4E8E\u6216\u7B49\u4E8E\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u6570\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E24\u5F20\u724C\uFF1B\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u4F7F\u7528\u4E00\u5F20\u3010\u6843\u3011\u3002",
      jiwu: "\u6781\u6B66",
      jiwu_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u83B7\u5F97\u4EE5\u4E0B\u4E00\u9879\u6280\u80FD\u76F4\u5230\u56DE\u5408\u7ED3\u675F\uFF1A\u3016\u5F3A\u88AD\u3017\u3001\u3016\u94C1\u9A91\u3017\u3001\u3016\u65CB\u98CE\u3017\u3001\u3016\u5B8C\u6740\u3017\u3002",
      boss_jingjia: "\u7CBE\u7532",
      boss_jingjia_info: "\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u5C06\u672C\u5C40\u6E38\u620F\u4E2D\u52A0\u5165\u7684\u88C5\u5907\u968F\u673A\u7F6E\u5165\u4F60\u7684\u88C5\u5907\u533A\u3002",
      boss_aozhan: "\u93D6\u6218",
      boss_aozhan_info: "\u9501\u5B9A\u6280\uFF0C\u82E5\u4F60\u88C5\u5907\u533A\u5185\u6709\uFF1A\u6B66\u5668\u724C\uFF0C\u4F60\u53EF\u4EE5\u591A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1B\u9632\u5177\u724C\uFF0C\u9632\u6B62\u4F60\u53D7\u5230\u7684\u8D85\u8FC71\u70B9\u7684\u4F24\u5BB3\uFF1B\u5750\u9A91\u724C\uFF0C\u6478\u724C\u9636\u6BB5\u591A\u6478\u4E00\u5F20\u724C\uFF1B\u5B9D\u7269\u724C\uFF0C\u8DF3\u8FC7\u4F60\u7684\u5224\u5B9A\u9636\u6BB5\u3002",
      boss_qinguangwang_ab: "\u79E6\u5E7F\u738B",
      boss_qinguangwang: "\u79E6\u5E7F\u738B\xB7\u848B\u6B46",
      boss_panguan: "\u5224\u5B98",
      boss_panguan_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4E0D\u80FD\u6210\u4E3A\u5EF6\u65F6\u7C7B\u9526\u56CA\u7684\u76EE\u6807\u3002",
      boss_juhun: "\u62D8\u9B42",
      boss_juhun_info: "\u9501\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u4EE4\u968F\u673A\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u6B66\u5C06\u724C\u7FFB\u9762\u6216\u6A2A\u7F6E\u3002",
      boss_wangxiang: "\u671B\u4E61",
      boss_wangxiang_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u4EE4\u6240\u6709\u5176\u4ED6\u89D2\u8272\u5F03\u7F6E\u5176\u88C5\u5907\u533A\u5185\u7684\u6240\u6709\u724C\u3002",
      boss_chujiangwang_ab: "\u695A\u6C5F\u738B",
      boss_chujiangwang: "\u695A\u6C5F\u738B\xB7\u5389\u6E29",
      boss_bingfeng: "\u51B0\u5C01",
      boss_bingfeng_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u82E5\u6740\u6B7B\u4F60\u7684\u89D2\u8272\u6B66\u5C06\u724C\u662F\u6B63\u9762\u671D\u4E0A\uFF0C \u4F60\u4EE4\u5176\u7FFB\u9762\u3002",
      boss_songdiwang_ab: "\u5B8B\u5E1D\u738B",
      boss_songdiwang: "\u5B8B\u5E1D\u738B\xB7\u4F59\u61C3",
      boss_heisheng: "\u9ED1\u7EF3",
      boss_heisheng_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u6A2A\u7F6E\u6240\u6709\u573A\u4E0A\u89D2\u8272\u3002",
      boss_shengfu: "\u7EF3\u7F1A",
      boss_shengfu_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u968F\u673A\u5F03\u7F6E\u4E00\u5F20\u573A\u4E0A\u5176\u4ED6\u89D2\u8272\u7684\u5750\u9A91\u724C\u3002",
      boss_wuguanwang_ab: "\u4E94\u5B98\u738B",
      boss_wuguanwang: "\u4E94\u5B98\u738B\xB7\u5415\u5CB1",
      boss_zhiwang: "\u6CBB\u5984",
      boss_zhiwang_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u5176\u4ED6\u89D2\u8272\u4E8E\u6478\u724C\u9636\u6BB5\u5916\u5F97\u5230\u724C\u65F6\uFF0C\u4F60\u968F\u673A\u5F03\u7F6E\u5176\u4E00\u5F20\u624B\u724C\u3002",
      boss_zhiwang_planetarian: "\u6CE8\u610F\u4E8B\u9879",
      boss_zhiwang_planetarian_info: "\u82E5\u89E6\u53D1\u3016\u6CBB\u5984\u3017\u7684\u89D2\u8272\u56E0\u3016\u6CBB\u5984\u3017\u89E6\u53D1\u7684\u5176\u4ED6\u7684\u6280\u80FD\uFF08\u5982\u3016\u4F24\u901D\u3017\u3016\u8FDE\u8425\u3017\u7B49\uFF09\u7EE7\u7EED\u5F97\u5230\u4E86\u724C\uFF0C\u5219\u8BE5\u89D2\u8272\u5C06\u5176\u6B66\u5C06\u724C\u53D8\u66F4\u4E3A\u5B59\u7B56\u3002",
      boss_gongzheng: "\u516C\u6B63",
      boss_gongzheng_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u5224\u5B9A\u533A\u6709\u724C\uFF0C\u4F60\u968F\u673A\u5F03\u7F6E\u4E00\u5F20\u4F60\u5224\u5B9A\u533A\u7684\u724C\u3002",
      boss_xuechi: "\u8840\u6C60",
      boss_xuechi_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4EE4\u968F\u673A\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5931\u53BB2\u70B9\u4F53\u529B\u3002",
      boss_yanluowang_ab: "\u960E\u7F57\u738B",
      boss_yanluowang: "\u960E\u7F57\u738B\xB7\u5305\u62EF",
      boss_tiemian: "\u94C1\u9762",
      boss_tiemian_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u9632\u5177\u533A\u6CA1\u6709\u724C\u65F6\uFF0C\u89C6\u4E3A\u4F60\u88C5\u5907\u3010\u4EC1\u738B\u76FE\u3011\u3002",
      boss_zhadao: "\u94E1\u5200",
      boss_zhadao_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u4F60\u4EE4\u76EE\u6807\u89D2\u8272\u9632\u5177\u65E0\u6548\u3002",
      boss_zhuxin: "\u8BDB\u5FC3",
      boss_zhuxin_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u4EE4\u573A\u4E0A\u8840\u91CF\u6700\u5C11\u7684\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u53D7\u52302\u70B9\u4F24\u5BB3\u3002",
      boss_bianchengwang_ab: "\u535E\u57CE\u738B",
      boss_bianchengwang: "\u535E\u57CE\u738B\xB7\u6BD5\u5143\u5BBE",
      boss_leizhou: "\u96F7\u5492",
      boss_leizhou_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u5BF9\u968F\u673A\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u96F7\u5C5E\u6027\u4F24\u5BB3\u3002",
      boss_leifu: "\u96F7\u7F1A",
      boss_leifu_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u968F\u673A\u6A2A\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002",
      boss_leizhu: "\u96F7\u8BDB",
      boss_leizhu_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u5BF9\u6240\u6709\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F9D\u6B21\u9020\u62101\u70B9\u96F7\u5C5E\u6027\u4F24\u5BB3\u3002",
      boss_taishanwang_ab: "\u6CF0\u5C71\u738B",
      boss_taishanwang: "\u6CF0\u5C71\u738B\xB7\u8463\u548C",
      boss_fudu: "\u670D\u6BD2",
      boss_fudu_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3010\u6843\u3011\u65F6\uFF0C\u4F60\u4EE4\u968F\u673A\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
      boss_kujiu: "\u82E6\u9152",
      boss_kujiu_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u89D2\u8272\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u4EE4\u5176\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u8BE5\u89D2\u8272\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u9152\u3011\u3002",
      boss_renao: "\u70ED\u607C",
      boss_renao_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u4EE4\u968F\u673A\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u53D7\u52303\u70B9\u706B\u5C5E\u6027\u4F24\u5BB3\u3002",
      boss_dushiwang_ab: "\u90FD\u5E02\u738B",
      boss_dushiwang: "\u90FD\u5E02\u738B\xB7\u9EC4\u4E2D\u5EB8",
      boss_remen: "\u70ED\u95F7",
      boss_remen_info: "\u9501\u5B9A\u6280\uFF0C\u82E5\u4F60\u7684\u88C5\u5907\u533A\u5185\u6CA1\u6709\u9632\u5177\u724C\uFF0C\u5219\u3010\u5357\u86EE\u5165\u4FB5\u3011\u3001\u3010\u4E07\u7BAD\u9F50\u53D1\u3011\u548C\u666E\u901A\u3010\u6740\u3011\u5BF9\u4F60\u65E0\u6548\u3002",
      boss_zhifen: "\u7099\u711A",
      boss_zhifen_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u968F\u673A\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u83B7\u5F97\u5176\u4E00\u5F20\u624B\u724C\uFF08\u6CA1\u6709\u5219\u4E0D\u83B7\u5F97\uFF09\uFF0C\u5E76\u5BF9\u5176\u9020\u62101\u70B9\u706B\u5C5E\u6027\u4F24\u5BB3\u3002",
      boss_huoxing: "\u706B\u5211",
      boss_huoxing_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u5BF9\u6240\u6709\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u706B\u5C5E\u6027\u4F24\u5BB3\u3002",
      boss_pingdengwang_ab: "\u5E73\u7B49\u738B",
      boss_pingdengwang: "\u5E73\u7B49\u738B\xB7\u9646\u6E38",
      boss_suozu: "\u9501\u8DB3",
      boss_suozu_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u4EE4\u6240\u6709\u5176\u4ED6\u89D2\u8272\u6A2A\u7F6E\u3002",
      boss_abi: "\u963F\u9F3B",
      boss_abi_info: "\u9501\u5B9A\u6280\uFF0C\u9501\u5B9A\u6280\uFF0C\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u5BF9\u4F24\u5BB3\u6765\u6E90\u9020\u6210\u4F24\u5BB3\u7684\u89D2\u8272\u9020\u62101\u70B9\u968F\u673A\u5C5E\u6027\u4F24\u5BB3\uFF08\u96F7\u6216\u706B\u968F\u673A\uFF09\u3002",
      boss_pingdeng: "\u5E73\u7B49",
      boss_pingdeng_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u5BF9\u4F53\u529B\u6700\u591A\u7684\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62102\u70B9\u968F\u673A\u5C5E\u6027\u4F24\u5BB3\uFF08\u5C5E\u6027\u968F\u673A\uFF09\uFF0C\u7136\u540E\u518D\u5BF9\u4E00\u540D\u4F53\u529B\u6700\u591A\u7684\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u968F\u673A\u5C5E\u6027\u4F24\u5BB3\uFF08\u5C5E\u6027\u968F\u673A\uFF09\u3002",
      boss_zhuanlunwang_ab: "\u8F6C\u8F6E\u738B",
      boss_zhuanlunwang: "\u8F6C\u8F6E\u738B\xB7\u859B\u793C",
      boss_lunhui: "\u8F6E\u56DE",
      boss_lunhui_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u5C0F\u4E8E\u7B49\u4E8E2\uFF0C\u5219\u4F60\u4E0E\u573A\u4E0A\u9664\u4F60\u4EE5\u5916\u4F53\u529B\u6700\u9AD8\u4E14\u5927\u4E8E2\u7684\u89D2\u8272\u4EA4\u6362\u4F53\u529B\u503C\u3002",
      boss_wangsheng: "\u5F80\u751F",
      boss_wangsheng_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u89C6\u4E3A\u4F60\u968F\u673A\u4F7F\u7528\u4E00\u5F20\u3010\u5357\u86EE\u5165\u4FB5\u3011\u6216\u3010\u4E07\u7BAD\u9F50\u53D1\u3011\u3002",
      boss_zlfanshi: "\u53CD\u566C",
      boss_zlfanshi_info: "\u9501\u5B9A\u6280\uFF0C\u6BCF\u4E2A\u56DE\u5408\u4F60\u53D7\u5230\u7B2C\u4E00\u6B21\u4F24\u5BB3\u540E\uFF0C\u82E5\u518D\u6B21\u53D7\u5230\u4F24\u5BB3\uFF0C\u5219\u5BF9\u968F\u673A\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
      boss_shikieiki_ab: "\u56DB\u5B63\u6620\u59EC",
      boss_shikieiki: "\u56DB\u5B63\u6620\u59EC\xB7\u591C\u9B54\u4ED9\u90A3\u5EA6",
      boss_yingzhong: "\u6620\u51A2",
      boss_yingzhong_info: "\u9501\u5B9A\u6280\u3002\u4F60\u767B\u573A\u540E\u7684\u7B2C\u4E00\u4E2A\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u968F\u673A\u83B7\u5F97\u4E24\u4E2A\u201C\u9634\u95F4\u6B66\u5C06\u201D\u7684\u5168\u90E8\u6280\u80FD\u3002",
      boss_yingzhong_append: '<span style="font-family:yuanli">\u56DB\u5B63\u6620\u59EC\u5230\u9634\u66F9\u5730\u5E9C<br>\u2014\u2014\u9634(\u6620)\u5230\u5BB6\u4E86\uFF01</span>',
      //孟婆:
      boss_mengpo_ab: "\u5B5F\u5A46",
      boss_mengpo: "\u5B5F\u5A46\xB7\u5B5F\u59DC\u5973",
      boss_shiyou: "\u62FE\u5FE7",
      boss_shiyou_info: "\u5176\u4ED6\u89D2\u8272\u4E8E\u5F03\u724C\u9636\u6BB5\u5F03\u7F6E\u7684\u724C\u8FDB\u5165\u5F03\u724C\u5806\u524D\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u5176\u4E2D\u4EFB\u610F\u5F20\u82B1\u8272\u5404\u4E0D\u76F8\u540C\u7684\u724C\u83B7\u5F97\u4E4B\u3002",
      boss_wanghun: "\u5FD8\u9B42",
      boss_wanghun_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4EE4\u968F\u673A\u4E24\u540D\u654C\u65B9\u89D2\u8272\u5404\u968F\u673A\u5931\u53BB\u4E00\u4E2A\u6280\u80FD\uFF08\u4E3B\u516C\u6280\u9664\u5916\uFF09\uFF0C\u5E76\u5728\u724C\u5806\u4E2D\u52A0\u51652\u5F20\u56DE\u9B42\u3002(\u56DE\u9B42\u53EA\u80FD\u5728\u6311\u6218\u6A21\u5F0F\u51FA\u73B0)",
      boss_wangshi: "\u5F80\u4E8B",
      boss_wangshi_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u5B58\u6D3B\u65F6\uFF0C\u654C\u65B9\u89D2\u8272\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4EE4\u5176\u4E8E\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u968F\u673A\u4E00\u79CD\u7C7B\u578B\u7684\u724C\uFF08\u57FA\u672C\u3001\u9526\u56CA\u3001\u88C5\u5907\uFF09\u3002",
      boss_wangshi2: "\u5F80\u4E8B",
      boss_wangshi2_info: "",
      //地藏王:
      boss_dizangwang_ab: "\u5730\u85CF\u738B",
      boss_dizangwang: "\u5730\u85CF\u738B\xB7\u91D1\u4E54\u89C9",
      boss_bufo: "\u4E0D\u4F5B",
      boss_bufo_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u5BF9\u6240\u6709\u8DDD\u79BB\u4E3A1\u7684\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\uFF1B\u4F60\u53D7\u5230\u5927\u4E8E\u7B49\u4E8E2\u7684\u4F24\u5BB3\u65F6\uFF0C\u4EE4\u6B64\u4F24\u5BB3-1\u3002",
      boss_wuliang: "\u65E0\u91CF",
      boss_wuliang_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u767B\u573A\u65F6\u989D\u5916\u6478\u4E09\u5F20\u724C\uFF1B\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\uFF1B\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u5F53\u524D\u4F53\u529B\u5C0F\u4E8E3\uFF0C\u5219\u56DE\u590D\u81F33\u3002",
      boss_dayuan: "\u5927\u613F",
      boss_dayuan_info: " \u5F53\u4E00\u540D\u89D2\u8272\u5224\u5B9A\u724C\u6700\u7EC8\u751F\u6548\u524D\uFF0C\u4F60\u53EF\u4EE5\u6307\u5B9A\u8BE5\u5224\u5B9A\u724C\u7684\u70B9\u6570\u548C\u82B1\u8272\u3002",
      boss_diting: "\u8C1B\u542C",
      boss_diting_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u5750\u9A91\u533A\u88AB\u5E9F\u9664\uFF0C\u4F60\u4E0E\u522B\u4EBA\u8BA1\u7B97\u8DDD\u79BB\u65F6-1\uFF0C\u522B\u4EBA\u4E0E\u4F60\u8BA1\u7B97\u8DDD\u79BB\u65F6+1\uFF1B\u4F60\u7684\u5750\u9A91\u724C\u5747\u7528\u4E8E\u91CD\u94F8\u3002",
      /*
      		//等阶
      		"boss_sdyl_playerlevel1":"一阶",
      		"boss_sdyl_playerlevel1_info":"",
      		"boss_sdyl_playerlevel2":"二阶",
      		"boss_sdyl_playerlevel2_info":"开局随机使用一张装备牌，起始手牌+1。",
      		"boss_sdyl_playerlevel3":"三阶",
      		"boss_sdyl_playerlevel3_info":"出杀次数+1，体力上限+1。",
      		"boss_sdyl_playerlevel4":"四阶",
      		"boss_sdyl_playerlevel4_info":"摸牌阶段多摸一张牌，起始手牌+1。",
      		"boss_sdyl_playerlevel5":"重生",
      		"boss_sdyl_playerlevel5_info":"限定技，当你处于濒死状态时，你可以弃置所有判定区牌，然后复原你的武将牌，将手牌补充至手牌体力上限（至多为5），将体力回复至体力上限。",
      
      		"boss_sdyl_bosslevel1":"一阶",
      		"boss_sdyl_bosslevel1_info":"",
      		"boss_sdyl_bosslevel2":"二阶",
      		"boss_sdyl_bosslevel2_info":"登场时随机使用一张装备牌。",
      		"boss_sdyl_bosslevel3":"三阶",
      		"boss_sdyl_bosslevel3_info":"出杀次数+1，回合开始获得一张【杀】，体力上限+1，起始手牌+1。",
      		"boss_sdyl_bosslevel4":"四阶",
      		"boss_sdyl_bosslevel4_info":"摸牌阶段多摸一张牌，手牌上限+1。",
      		"boss_sdyl_bosslevel5":"五阶",
      		"boss_sdyl_bosslevel5_info":"登场时视为使用一张【南蛮入侵】且此【南蛮入侵】伤害+1。体力上限+1，起始手牌+1。",
      		*/
      boss_sunce: "\u90A3\u4E2A\u7537\u4EBA",
      boss_hunzi: "\u9B42\u59FF",
      boss_hunzi_info: "\u89C9\u9192\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E3A1\uFF0C\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u5931\u53BB\u6280\u80FD\u3016\u9B42\u4F51\u3017\u5E76\u83B7\u5F97\u6280\u80FD\u3016\u82F1\u59FF\u3017\u548C\u3016\u82F1\u9B42\u3017\u3002",
      boss_jiang: "\u6FC0\u6602",
      boss_jiang_info: "\u2460\u9501\u5B9A\u6280\uFF0C\u3016\u6FC0\u6602\u3017\u4E0D\u4F1A\u65E0\u6548\u3002\u2461\u6BCF\u5F53\u4F60\u4F7F\u7528\u6216\u6253\u51FA\u7EA2\u8272\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u3002\u82E5\u4F60\u662F\u56E0\u54CD\u5E94\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u6216\u6253\u51FA\u7684\u724C\uFF0C\u5219\u4F60\u83B7\u5F97\u5BF9\u65B9\u4F7F\u7528\u6216\u6253\u51FA\u7684\u724C\u3002\u2462\u5F53\u6709\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u6216\u6253\u51FA\u7EA2\u8272\u724C\u6307\u5B9A\u4F60\u4E3A\u76EE\u6807\u6216\u54CD\u5E94\u4F60\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u5E76\u83B7\u5F97\u8FD9\u4E9B\u724C\u3002",
      boss_hunyou: "\u9B42\u4F51",
      boss_hunyou_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u4F53\u529B\u503C\u53D8\u5316\u548C\u4F53\u529B\u4E0A\u9650\u53D8\u5316\u65E0\u6548\u3002",
      boss_taoni: "\u8BA8\u9006",
      boss_taoni_info: "\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u6BCF\u540D\u89D2\u8272\u56DE\u5408\u5F00\u59CB\u65F6\u6216\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u68C0\u67E5\u5B58\u6D3B\u89D2\u8272\u7684\u5408\u6CD5\u6027\u3002\u82E5\u6709\u89D2\u8272\u5B58\u5728\u975E\u6CD5\u884C\u4E3A\uFF0C\u5219\u4F60\u7EC8\u6B62\u672C\u5C40\u6E38\u620F\u3002",
      boss_xhuanren: "\u5173\u5361\u8BF4\u660E",
      boss_xhuanren_info: "",
      boss_xhuanren_info_boss: "\u7B2C\u4E00\u5173\uFF1A\u6311\u6218\u79E6\u5E7F\u738B<br>\u7B2C\u4E8C\u5173\uFF1A\u6311\u6218\u695A\u6C5F\u738B\uFF0C\u5B8B\u5E1D\u738B\uFF0C\u4E94\u5B98\u738B\uFF0C\u960E\u7F57\u738B\u4E2D\u7684\u4E00\u4E2A<br>\u7B2C\u4E09\u5173\uFF1A\u6311\u6218\u535E\u57CE\u738B\uFF0C\u6CF0\u5C71\u738B\uFF0C\u90FD\u5E02\u738B\uFF0C\u5E73\u7B49\u738B\u4E2D\u7684\u4E00\u4E2A<br>\u7B2C\u56DB\u5173\uFF1A\u6311\u6218\u8F6C\u8F6E\u738B",
      boss_newhuanren: "\u5173\u5361\u8BF4\u660E",
      boss_newhuanren_info: "",
      boss_newhuanren_info_boss: "\u7B2C\u4E00\u5173\uFF1A\u6311\u6218\u79E6\u5E7F\u738B<br>\u7B2C\u4E8C\u5173\uFF1A\u6311\u6218\u695A\u6C5F\u738B\uFF0C\u5B8B\u5E1D\u738B\uFF0C\u4E94\u5B98\u738B\uFF0C\u960E\u7F57\u738B\u4E2D\u7684\u4E00\u4E2A<br>\u7B2C\u4E09\u5173\uFF1A\u6311\u6218\u535E\u57CE\u738B\uFF0C\u6CF0\u5C71\u738B\uFF0C\u90FD\u5E02\u738B\uFF0C\u5E73\u7B49\u738B\u4E2D\u7684\u4E00\u4E2A<br>\u7B2C\u56DB\u5173\uFF1A\u6311\u6218\u8F6C\u8F6E\u738B<br>\u6CE8\uFF1A\u5B5F\u5A46\u5C06\u5728\u6BCF\u5C40\u524D\u4E09\u4E2A\u9636\u6BB5\u968F\u673A\u4E00\u4E2A\u9636\u6BB5\u767B\u573A<br>\u5730\u85CF\u738B\u767B\u573A\u89C4\u5219\u4E3A\uFF0C50\u56DE\u5408\u5185\u901A\u8FC7\u7B2C\u4E09\u5173\uFF0C\u5E76\u4E14\u5728\u524D\u4E09\u5173\u4E2D\u6210\u529F\u51FB\u6740\u5B5F\u5A46\u3002<br>\u9009\u7528\u7684\u6B66\u5C06\u8D8A\u9634\u95F4\u3001\u5360\u6BD4\u8D8A\u9AD8\uFF0C\u56DB\u5B63\u6620\u59EC\u767B\u573A\u6982\u7387\u5C31\u8D8A\u5927\u3002<li>\u9009\u9646\u900A\u5DE6\u6148\u5F20\u6625\u534E\u4E8E\u5409\u848B\u8D39\u5B54\u878D\u81EA\u52A8\u53D8\u5B59\u7B28",
      lingsheji: "\u7075\u86C7\u9AFB",
      lingsheji2: "\u7075\u86C7\u9AFB",
      shanrangzhaoshu: "\u7985\u8BA9\u8BCF\u4E66",
      xingtianpojunfu: "\u5211\u5929\u7834\u519B\u65A7",
      noda_axe: "\u5211\u5929\u7834\u519B\u65A7",
      noda_axe2: "\u5211\u5929\u7834\u519B\u65A7",
      jinwuluorigong: "\u91D1\u4E4C\u843D\u65E5\u5F13",
      iwasawa_crowbow: "\u91D1\u4E4C\u843D\u65E5\u5F13",
      lingsheji_info: "\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u9009\u62E9\uFF1A1.\u6478\u4E00\u5F20\u724C\u30022.\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u5E76\u4E8E\u56DE\u5408\u7ED3\u675F\u540E\u83B7\u5F97\u6B64\u724C\u3002",
      shanrangzhaoshu_info: "\u5176\u4ED6\u89D2\u8272\u4E8E\u56DE\u5408\u5916\u5F97\u5230\u724C\u540E\uFF0C\u82E5\u662F\u5176\u672C\u56DE\u5408\u5185\u7B2C\u4E00\u6B21\u5F97\u5230\u724C\uFF0C\u5219\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A\u4EA4\u7ED9\u5176\u4E00\u5F20\u724C\uFF0C\u6216\u4EE4\u5176\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\u3002",
      xingtianpojunfu_info: "\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u724C\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4E24\u5F20\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u5176\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u724C\u4E14\u5176\u9632\u5177\u6280\u80FD\u65E0\u6548\u3002",
      jinwuluorigong_info: "\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5185\u4E00\u6B21\u6027\u5931\u53BB\u4E86\u4E24\u5F20\u4EE5\u4E0A\u7684\u624B\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7B49\u91CF\u7684\u724C\u3002",
      TheDayIBecomeAGod: "\u795E\u6740",
      thedayibecomeagod: "\u4F20\u627F",
      thedayibecomeagod_info: "\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u5DF1\u65B9\u89D2\u8272\u3002\u82E5\u5176\u52BF\u529B\u975E\u795E\uFF0C\u5219\u6539\u4E3A\u795E\u52BF\u529B\uFF1B\u82E5\u5176\u52BF\u529B\u4E3A\u795E\uFF0C\u5219\u5C06\u6B66\u5C06\u724C\u7FFB\u81F3\u6B63\u9762\uFF0C\u56DE\u590D\u4F53\u529B\u81F3\u4F53\u529B\u4E0A\u9650\uFF0C\u5E76\u5C06\u624B\u724C\u6478\u81F35\u3002",
      gubuzifeng: "\u6545\u6B65\u81EA\u5C01",
      gubuzifeng_disable: "\u6545\u6B65\u81EA\u5C01",
      gubuzifeng_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3002\u5176\u7684\u4E00\u4E2A\u968F\u673A\u6280\u80FD\u5931\u6548\u76F4\u5230\u5176\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F\u3002",
      goujiangdesidai: "\u7BDD\u9171\u7684\u4E1D\u5E26",
      goujiangdesidai_info: "\u9501\u5B9A\u6280\uFF0C\u82E5\u4F60\u672A\u62E5\u6709\u6280\u80FD\u3016\u7EB5\u4E1D\u3017\uFF0C\u5219\u4F60\u89C6\u4E3A\u62E5\u6709\u6280\u80FD\u3016\u7EB5\u4E1D\u3017\uFF1B\u82E5\u4F60\u62E5\u6709\u6280\u80FD\u3016\u7EB5\u4E1D\u3017\uFF0C\u5219\u4F60\u5C06\u6B64\u6280\u80FD\u6539\u4E3A\u300C\u51FA\u724C\u9636\u6BB5\u9650\u4E24\u6B21\u300D\u3002",
      goujiangdesidai_skill: "\u7EB5\u4E1D",
      niaobaidaowenha: "\u9E1F\u767D\u5C9B\u6587\u86E4",
      niaobaidaowenha_skill: "\u9E1F\u767D\u5C9B\u6587\u86E4",
      niaobaidaowenha_info: "\u5F53\u4F60\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650\u540E\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      niaobaidaowenha_skill_info: "\u5F53\u4F60\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650\u540E\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      shenzhixiunvfu: "\u795E\u4E4B\u4FEE\u5973\u670D",
      shenzhixiunvfu_info: "\u6CA1\u4EC0\u4E48\u5B9E\u9645\u4F5C\u7528\u7684\u8863\u670D\uFF0C\u4EC5\u4EC5\u662F\u663E\u5F97\u50CF\u4E2A\u795E\u800C\u5DF2\u3002",
      mode_boss_card_config: "\u6311\u6218\u5361\u724C",
      mode_boss_character_config: "\u6311\u6218\u6B66\u5C06",
      // 台词部分
      "#boss_modao": "\u9B54\u9053\u5F71\u9635\uFF0C\u52A9\u6211\u6CD5\u529B\u3002",
      "#boss_lunhui": "\u8F6E\u56DE\u53CD\u590D\uFF0C\u6B64\u6CD5\u65E0\u89E3\u3002",
      "#boss_wangsheng": "\u524D\u751F\u4ECA\u4E16\uFF0C\u4E0D\u8FC7\u7686\u82E6\u3002",
      "#boss_zlfanshi": "\u6562\u5FE4\u9006\u6211\uFF0C\u4F60\u662F\u4E0D\u77E5\u9053\u771F\u6B63\u7684\u4EE3\u4EF7\uFF01",
      "#boss_zhuanlunwang:die": "\u4F60\u5C45\u7136\u8D70\u5230\u4E86\u6700\u540E\uFF01",
      "#boss_tiemian": "\u94C1\u9762\u65E0\u79C1\uFF0C\u521A\u6B63\u4E0D\u963F\uFF01",
      "#boss_zhadao": "\u94E1\u5200\u4E4B\u4E0B\uFF0C\u7686\u662F\u6076\u5F92\uFF01",
      "#boss_zhuxin": "\u8BDB\u4EBA\u5FC3\u9B44\uFF0C\u706D\u4EBA\u5FC3\u667A\u3002",
      "#boss_zhiwang": "\u7F54\u987E\u4F26\u5E38\uFF0C\u5FC5\u53D7\u5176\u5BB3\uFF01",
      "#boss_gongzheng": "\u516C\u6B63\u4EE5\u5F85\uFF0C\u663E\u5176\u5A01\u6CD5\u3002",
      "#boss_xuechi": "\u70BC\u72F1\u8840\u6C60\uFF0C\u9700\u8981\u4F60\u7684\u5949\u732E\u3002",
      "#boss_wuguanwang:die": "\u6211\u7684\u6CD5\u9635\uFF0C\u5C45\u7136\u88AB\u7834\u4E86\uFF01",
      "#boss_fudu": "\u670D\u836F\u6B62\u8840\uFF0C\u53CD\u88AB\u6BD2\u4F24\u3002",
      "#boss_kujiu": "\u6B64\u9152\u867D\u82E6\uFF0C\u9152\u6548\u4E0D\u51CF\u3002",
      "#boss_renao": "\u60F9\u607C\u6211\u7684\u4EE3\u4EF7\uFF0C\u4F60\u53EF\u627F\u53D7\u4E0D\u8D77\uFF01",
      "#boss_heisheng": "\u6B64\u7EF3\u7D22\uFF0C\u662F\u4F60\u65E0\u6CD5\u9003\u8131\u7684\u5669\u68A6\u3002",
      "#boss_shengfu": "\u60F3\u8DD1\uFF1F\u75F4\u4EBA\u8BF4\u68A6\uFF01",
      "#boss_songdiwang_enyuan": "\u6709\u6069\u6709\u60E0\uFF0C\u6709\u4F24\u6709\u62A5\u3002",
      "#boss_panguan": "\u4E16\u4FD7\u6742\u4E8B\uFF0C\u543E\u7686\u53EF\u5224\u3002",
      "#boss_juhun": "\u52FE\u9B42\u7D22\u547D\uFF0C\u62D8\u9B44\u5165\u72F1\u3002",
      "#boss_wangxiang": "\u8FD8\u662F\u522B\u671B\u4ED6\u4E61\u4E86\uFF01",
      "#boss_suozu": "\u56F0\u5176\u8EAB\uFF0C\u9501\u5176\u8DB3\u3002",
      "#boss_abi": "\u963F\u9F3B\u5730\u72F1\uFF0C\u96F7\u706B\u7686\u6765\u3002",
      "#boss_pingdeng": "\u4F17\u751F\u5E73\u7B49\uFF0C\u4F60\u4E5F\u96BE\u9003\u6B64\u7F5A\uFF01",
      "#boss_shiyou": "\u5FE7\u6101\u53EF\u62FE\uFF0C\u70E6\u82E6\u53EF\u6D88\u3002",
      "#boss_wanghun": "\u5FD8\u60C5\u65AD\u7231\uFF0C\u5FC3\u9B42\u53EF\u52AB\u3002",
      "#boss_wangshi": "\u7EA2\u5C18\u5F80\u4E8B\uFF0C\u518D\u65E0\u7275\u6302\u3002",
      "#boss_remen": "\u8FD9\u71E5\u70ED\uFF0C\u771F\u8BA9\u4EBA\u70E6\u95F7\uFF01",
      "#boss_zhifen": "\u711A\u8EAB\u71C3\u8EAF\uFF0C\u65E5\u7099\u706B\u70E7\uFF01",
      "#boss_huoxing": "\u706B\u6D77\u70BC\u72F1\uFF0C\u666E\u4E16\u4E4B\u5211\uFF01",
      "#boss_bufo": "\u5730\u72F1\u672A\u7A7A\uFF0C\u8A93\u4E0D\u6210\u4F5B\u3002",
      "#boss_wuliang": "\u65E0\u91CF\u52AB\u96BE\uFF0C\u4F17\u751F\u5EA6\u5C3D\u3002",
      "#boss_dayuan": "\u5730\u72F1\u4F17\u751F\uFF0C\u53D1\u613F\u6551\u5EA6\u3002",
      "#boss_diting": "\u9759\u8651\u6DF1\u5BC6\uFF0C\u72B9\u5982\u79D8\u85CF\u3002",
      "#boss_chujiangwang_weimu": "\u6697\u6D8C\u63A9\u8EAB\uFF0C\u67E5\u65E0\u8E2A\u8FF9\u3002",
      "#boss_chujiangwang_fankui": "\u4F24\u6211\uFF0C\u53EF\u662F\u8981\u6709\u4ED8\u51FA\u7684\uFF01",
      "#boss_bingfeng": "\u63A5\u53D7\u8FD9\u5BD2\u51B0\u7684\u5C01\u51BB\u5427\uFF01",
      "#boss_leifu": "\u60F3\u51FA\u6B64\u9635\uFF0C\u4E0D\u8981\u5984\u60F3\uFF01",
      "#boss_leizhou": "\u672F\u6CD5\u8BC5\u5492\uFF0C\u663E\u7075\u52A0\u5A01\u3002",
      "#boss_leizhu": "\u4F60\u4EEC\u7686\u8981\u53D7\u5230\u8BDB\u8FDE\u7F6A\u884C\uFF01",
      "#xiuluo1": "\u51C6\u5907\u53D7\u6B7B\u5427\uFF01",
      "#xiuluo2": "\u9F20\u8F88\uFF01\u87B3\u81C2\u5F53\u8F66\uFF01",
      "#shenwei1": "\u8424\u70DB\u4E4B\u706B\uFF0C\u4E5F\u6562\u4E0E\u65E5\u6708\u4E89\u8F89\uFF1F",
      "#shenwei2": "\u6211\u4E0D\u4F1A\u8F93\u7ED9\u4EFB\u4F55\u4EBA\uFF01",
      "#shenji1": "\u6742\u9C7C\u4EEC\uFF01\u90FD\u53BB\u6B7B\u5427\uFF01",
      "#shenji2": "\u7ADF\u60F3\u8D62\u6211\uFF1F\u75F4\u4EBA\u8BF4\u68A6\uFF01",
      "#boss_lvbu2:die": "\u864E\u7262\u5173\uFF0C\u5931\u5B88\u4E86\u2026\u2026",
      "#shenqu1": "\u522B\u5FC3\u6000\u4FA5\u5E78\u4E86\uFF0C\u4F60\u4EEC\u4E0D\u53EF\u80FD\u8D62\uFF01",
      "#shenqu2": "\u864E\u7262\u5173\uFF0C\u6211\u4E00\u4EBA\u9547\u5B88\u8DB3\u77E3\uFF01",
      "#jiwu1": "\u6211\uFF0C\u662F\u4E0D\u53EF\u6218\u80DC\u7684\uFF01",
      "#jiwu2": "\u4ECA\u5929\uFF0C\u5C31\u8BA9\u4F60\u4EEC\u611F\u53D7\u4E00\u4E0B\u771F\u6B63\u7684\u7EDD\u671B\uFF01",
      "#qiangxi_boss_lvbu31": "\u8FD9\u4E48\u60F3\u6B7B\uFF0C\u90A3\u6211\u5C31\u6210\u5168\u4F60\uFF01",
      "#qiangxi_boss_lvbu32": "\u9879\u4E0A\u4EBA\u5934\uFF0C\u5F85\u6211\u6765\u53D6\uFF01",
      "#retieji_boss_lvbu31": "\u54C8\u54C8\u54C8\uFF0C\u7834\u7EFD\u767E\u51FA\uFF01",
      "#retieji_boss_lvbu32": "\u6211\u8981\u8BA9\u8FD9\u864E\u7262\u5173\u4E0B\uFF0C\u8840\u6D41\u6210\u6CB3\uFF01",
      "#xuanfeng_boss_lvbu31": "\u5343\u94A7\u4E4B\u52BF\uFF0C\u529B\u8D2F\u82CD\u7A79\uFF01",
      "#xuanfeng_boss_lvbu32": "\u6A2A\u626B\u516D\u5408\uFF0C\u5A01\u9707\u516B\u8352\uFF01",
      "#wansha_boss_lvbu31": "\u877C\u8681\uFF0C\u600E\u5BB9\u5077\u751F\uFF1F",
      "#wansha_boss_lvbu32": "\u6C89\u6CA6\u5427\uFF0C\u5728\u8FD9\u65E0\u8FB9\u7684\u6050\u60E7\uFF01",
      "#boss_lvbu3:die": "\u4F60\u4EEC\u7684\u9879\u4E0A\u4EBA\u5934\uFF0C\u6211\u6539\u65E5\u518D\u53D6\uFF01"
    },
    get: {
      rawAttitude(from, to) {
        var num2 = to.identity == "zhong" ? 5 : 6;
        return from.side === to.side ? num2 : -num2;
      }
    }
  };
};
export {
  boss_default as default,
  type
};
