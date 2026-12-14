import { lib, game, ui, get, ai, _status } from "noname";
const type = "mode";
var versus_default = () => {
  return {
    name: "versus",
    init() {
      if (get.config("versus_mode") == "jiange") {
        lib.characterPack.mode_versus = lib.jiangeboss;
      } else if (get.config("versus_mode") == "siguo") {
        lib.characterPack.mode_versus = {
          tangzi: {
            sex: "male",
            group: ["wei", "wu"].randomGet(),
            hp: 4,
            skills: ["xingzhao"],
            dieAudios: ["xf_tangzi"]
          },
          liuqi: {
            sex: "male",
            group: ["shu", "qun"].randomGet(),
            hp: 3,
            skills: ["wenji", "tunjiang"],
            dieAudios: ["sp_liuqi"]
          }
        };
        for (var i in lib.characterPack.mode_versus) {
          lib.character[i] = lib.characterPack.mode_versus[i];
        }
        delete lib.character.sp_liuqi;
        delete lib.character.xf_tangzi;
        lib.cardPack.mode_versus = ["zong", "xionghuangjiu", "tongzhougongji", "lizhengshangyou"];
        lib.translate.mode_versus_character_config = "\u56DB\u56FD\u6B66\u5C06";
      }
      if (!lib.cardPack.mode_versus) {
        delete lib.card.zong;
        delete lib.card.xionghuangjiu;
        delete lib.card.tongzhougongji;
        delete lib.card.lizhengshangyou;
      }
    },
    start() {
      "step 0";
      _status.mode = get.config("versus_mode");
      if (_status.connectMode) {
        _status.mode = lib.configOL.versus_mode;
      }
      if (_status.brawl && _status.brawl.submode) {
        _status.mode = _status.brawl.submode;
      }
      if (lib.config.test_game) {
        _status.mode = "standard";
      }
      "step 1";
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
      if (_status.connectMode) {
        game.waitForPlayer(function() {
          switch (lib.configOL.versus_mode) {
            case "1v1":
              lib.configOL.number = 2;
              break;
            case "2v2":
              lib.configOL.number = 4;
              break;
            case "3v3":
              lib.configOL.number = 6;
              break;
            case "4v4":
            case "guandu":
              lib.configOL.number = 8;
              break;
          }
        });
      } else if (_status.mode == "jiange" || _status.mode == "siguo" || _status.mode == "four" || _status.mode == "guandu") {
        if (_status.mode == "four" && !get.config("enable_all_cards_four")) {
          lib.card.list = lib.cardsFour;
          game.fixedPile = true;
        } else if (_status.mode == "siguo") {
          for (var i = 0; i < lib.card.list.length; i++) {
            switch (lib.card.list[i][2]) {
              case "tao":
                lib.card.list[i][2] = "zong";
                break;
              case "jiu":
                lib.card.list[i][2] = "xionghuangjiu";
                break;
              case "wuzhong":
                lib.card.list[i][2] = "tongzhougongji";
                break;
              case "wugu":
              case "taoyuan":
                lib.card.list[i][2] = "lizhengshangyou";
                break;
            }
          }
        } else if (_status.mode == "guandu") {
          for (var i = 0; i < lib.card.list.length; i++) {
            switch (lib.card.list[i][2]) {
              case "jiu":
                lib.card.list[i][2] = "xujiu";
                break;
              case "wugu":
                lib.card.list[i][2] = "tunliang";
                break;
              case "nanman":
                lib.card.list[i][2] = "lulitongxin";
                break;
              case "taoyuan":
              case "shandian":
                lib.card.list[i][2] = "yuanjun";
                break;
              case "muniu":
                lib.card.list.splice(i--, 1);
                break;
            }
          }
        }
        game.prepareArena(8);
      } else if (_status.mode == "two") {
        game.prepareArena(4);
      } else if (_status.mode == "endless") {
        game.prepareArena(2);
      } else if (_status.mode == "three") {
        if (lib.character.wenpin) {
          lib.character.wenpin[3] = ["zhenwei_three"];
        }
        if (lib.character.zhugejin) {
          lib.character.zhugejin[3] = ["hongyuan", "huanshi_three", "mingzhe"];
        }
        if (lib.character.key_yuzuru) {
          lib.character.key_yuzuru[2] = 4;
          lib.character.key_yuzuru[3] = ["yuzuru_bujin"];
        }
        if (lib.character.guanyu) {
          lib.character.guanyu[3] = ["wusheng", "zhongyi"];
        }
        if (lib.character.lvbu) {
          lib.character.lvbu[3] = ["wushuang", "zhanshen"];
        }
        if (lib.character.xiahoudun) {
          lib.character.xiahoudun[3] = ["ganglie_three"];
        }
        if (!get.config("enable_all_cards")) {
          lib.translate.wuzhong_info += "\u82E5\u5BF9\u65B9\u5B58\u6D3B\u89D2\u8272\u591A\u4E8E\u5DF1\u65B9\uFF0C\u5219\u989D\u5916\u6478\u4E00\u5F20\u724C";
          lib.translate.zhuge_info = "\u9501\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+3";
          lib.card.list = lib.cardsThree;
          game.fixedPile = true;
        } else if (Array.isArray(lib.config.forbidthreecard)) {
          for (var i = 0; i < lib.card.list.length; i++) {
            if (lib.config.forbidthreecard.includes(lib.card.list[i][2])) {
              lib.card.list.splice(i--, 1);
            }
          }
        }
        ui.create.cardsAsync();
        game.finishCards();
      } else {
        if (lib.storage.choice == void 0) {
          game.save("choice", 20);
        }
        if (lib.storage.zhu == void 0) {
          game.save("zhu", true);
        }
        if (lib.storage.noreplace_end == void 0) {
          game.save("noreplace_end", true);
        }
        if (get.config("first_less") == void 0) {
          game.saveConfig("first_less", true, true);
        }
        if (lib.storage.autoreplaceinnerhtml == void 0) {
          game.save("autoreplaceinnerhtml", true);
        }
        if (lib.storage.single_control == void 0) {
          game.save("single_control", true);
        }
        if (lib.storage.number == void 0) {
          game.save("number", 3);
        }
        if (lib.storage.versus_reward == void 0) {
          game.save("versus_reward", 3);
        }
        if (lib.storage.versus_punish == void 0) {
          game.save("versus_punish", "\u5F03\u724C");
        }
        if (lib.storage.replace_number == void 0) {
          game.save("replace_number", 3);
        }
        switch (lib.storage.seat_order) {
          case "\u4EA4\u53C9":
            lib.storage.cross_seat = true;
            lib.storage.random_seat = false;
            break;
          case "\u968F\u673A":
            lib.storage.cross_seat = false;
            lib.storage.random_seat = true;
            break;
          default:
            lib.storage.cross_seat = false;
            lib.storage.random_seat = false;
        }
        game.save("only_zhu", true);
        ui.wuxie.hide();
        ui.create.cardsAsync();
        game.finishCards();
      }
      "step 2";
      if (!_status.connectMode && _status.brawl && _status.brawl.chooseCharacterBefore) {
        _status.brawl.chooseCharacterBefore();
      }
      if (_status.connectMode) {
        if (_status.mode == "guandu") {
          for (var i = 0; i < lib.card.list.length; i++) {
            switch (lib.card.list[i][2]) {
              case "jiu":
                lib.card.list[i][2] = "xujiu";
                break;
              case "wugu":
                lib.card.list[i][2] = "tunliang";
                break;
              case "nanman":
                lib.card.list[i][2] = "lulitongxin";
                break;
              case "taoyuan":
              case "shandian":
                lib.card.list[i][2] = "yuanjun";
                break;
              case "muniu":
                lib.card.list.splice(i--, 1);
                break;
            }
          }
        }
        if (lib.configOL.versus_mode == "1v1") {
          game.randomMapOL("hidden");
        } else {
          game.randomMapOL();
        }
      } else if (_status.mode == "guandu") {
        var list = [
          ["zhu", "ezhu", "ezhong", "zhong", "ezhong", "zhong", "zhong", "ezhong"],
          ["zhu", "ezhong", "zhong", "ezhu", "ezhong", "zhong", "ezhong", "zhong"],
          ["zhu", "ezhong", "zhong", "ezhong", "zhong", "ezhong", "zhong", "ezhu"],
          ["zhu", "ezhu", "zhong", "ezhong", "zhong", "ezhong", "zhong", "ezhong"],
          ["zhu", "ezhong", "zhong", "ezhong", "zhong", "ezhu", "zhong", "ezhong"]
        ].randomGet();
        var side = true;
        var num = Math.floor(Math.random() * 8);
        list = list.splice(8 - num).concat(list);
        _status.firstAct = game.players[num];
        for (var i = 0; i < 8; i++) {
          if (list[i][0] == "e") {
            game.players[i].side = side;
            game.players[i].identity = list[i].slice(1);
          } else {
            game.players[i].side = !side;
            game.players[i].identity = list[i];
          }
          if (game.players[i].identity == "zhu") {
            game[game.players[i].side + "Zhu"] = game.players[i];
            game.players[i].isZhu = true;
          }
          game.players[i].setIdentity(game.players[i].identity);
          game.players[i].node.identity.dataset.color = get.translation(game.players[i].side + "Color");
          game.players[i].getId();
        }
        game.chooseCharacterGuandu();
      } else if (_status.mode == "four") {
        _status.fouralign = [0, 1, 2, 3, 4];
        var list = [
          ["zhong", "ezhong", "ezhong", "zhong", "zhong", "ezhong", "ezhong", "zhong"],
          ["zhong", "ezhong", "zhong", "ezhong", "ezhong", "zhong", "ezhong", "zhong"],
          ["zhong", "ezhong", "ezhong", "zhong", "ezhong", "zhong", "zhong", "ezhong"],
          ["zhong", "ezhong", "zhong", "ezhong", "zhong", "ezhong", "zhong", "ezhong"],
          ["zhong", "ezhong", "ezhong", "zhong", "ezhong", "zhong", "ezhong", "zhong"]
        ][_status.fouralign.randomRemove()];
        var rand1 = Math.floor(Math.random() * 4);
        var rand2 = Math.floor(Math.random() * 4);
        for (var i = 0; i < list.length; i++) {
          if (list[i] == "zhong") {
            if (rand1 == 0) {
              list[i] = "zhu";
            }
            rand1--;
          } else {
            if (rand2 == 0) {
              list[i] = "ezhu";
            }
            rand2--;
          }
        }
        var side = Math.random() < 0.5;
        var num = Math.floor(Math.random() * 8);
        list = list.splice(8 - num).concat(list);
        _status.firstAct = game.players[num];
        for (var i = 0; i < 8; i++) {
          if (list[i][0] == "e") {
            game.players[i].side = side;
            game.players[i].identity = list[i].slice(1);
          } else {
            game.players[i].side = !side;
            game.players[i].identity = list[i];
          }
          if (game.players[i].identity == "zhu") {
            game[game.players[i].side + "Zhu"] = game.players[i];
            game.players[i].isZhu = true;
          }
          game.players[i].setIdentity(game.players[i].identity);
          game.players[i].node.identity.dataset.color = get.translation(game.players[i].side + "Color");
          game.players[i].getId();
        }
        game.chooseCharacterFour();
      } else if (_status.mode == "two") {
        for (var i = 0; i < game.players.length; i++) {
          game.players[i].getId();
        }
        game.chooseCharacterTwo();
      } else if (_status.mode == "endless") {
        game.chooseCharacterEndless();
      } else if (_status.mode == "siguo") {
        var list = ["wei", "wei", "shu", "shu", "wu", "wu", "qun", "qun"].randomSort();
        for (var i = 0; i < game.players.length; i++) {
          game.players[i].side = list[i];
          game.players[i].identity = list[i];
          game.players[i].setIdentity(list[i]);
          game.players[i].node.identity.style.display = "none";
          game.players[i].getId();
          game.players[i].node.action.innerHTML = "\u5373\u5C06<br>\u83B7\u80DC";
          game.players[i].node.action.style.letterSpacing = "0px";
          game.players[i].node.action.style.lineHeight = "22px";
          game.players[i].node.action.style.top = "3px";
          game.players[i].node.action.style.right = "3px";
        }
        game.chooseCharacterSiguo();
      } else if (_status.mode == "jiange") {
        var list = ["shumech", "shu", "shuboss", "shu", "wei", "weiboss", "wei", "weimech"];
        var pos = Math.floor(Math.random() * 8);
        for (var i = 0; i < 8; i++) {
          var j = pos + i;
          if (j >= 8) {
            j -= 8;
          }
          if (list[i][0] == "w") {
            game.players[j].side = true;
            game.players[j].setIdentity("wei");
            game.players[j].identity = "wei";
          } else {
            game.players[j].side = false;
            game.players[j].setIdentity("shu");
            game.players[j].identity = "shu";
          }
          if (list[i].indexOf("mech") != -1) {
            game.players[j].type = "mech";
          } else if (list[i].indexOf("boss") != -1) {
            game.players[j].type = "boss";
          } else {
            game.players[j].type = "human";
          }
          game.players[i].getId();
        }
        game.chooseCharacterJiange();
      } else if (_status.mode == "three") {
        game.chooseCharacterThree();
      } else {
        game.chooseCharacter();
      }
      "step 3";
      var players = get.players(lib.sort.position);
      var info = [];
      for (var i = 0; i < players.length; i++) {
        info.push({
          name: players[i].name1,
          name2: players[i].name2,
          identity: players[i].node.identity.firstChild.innerHTML,
          nickname: players[i].node.nameol.innerHTML,
          color: players[i].node.identity.dataset.color
        });
      }
      _status.videoInited = true;
      if (_status.mode == "four" || _status.mode == "jiange" || _status.connectMode || _status.mode == "two" || _status.mode == "siguo" || _status.mode == "endless") {
        info.push(false);
      } else if (_status.mode == "three") {
        info.push(true);
      } else {
        info.push(lib.storage.single_control && game.players.length >= 4);
      }
      game.addVideo("init", null, info);
      event.trigger("gameStart");
      if (_status.connectMode) {
        if (_status.mode == "1v1") {
          _status.first_less = true;
          game.gameDraw(_status.firstChoose.next);
          game.phaseLoop(_status.firstChoose.next);
        } else if (_status.mode == "2v2" || _status.mode == "3v3") {
          _status.first_less = true;
          var firstChoose = _status.firstAct || game.players.randomGet();
          if (firstChoose.next.side == firstChoose.side) {
            firstChoose = firstChoose.next;
          }
          game.gameDraw(firstChoose, function(player2) {
            if (lib.configOL.replace_handcard && player2 == firstChoose.previousSeat) {
              return 5;
            }
            return 4;
          });
          game.phaseLoop(firstChoose);
        } else if (_status.mode == "guandu") {
          game.gameDraw(_status.firstAct);
          game.phaseLoop(_status.firstAct);
        } else if (_status.mode == "4v4") {
          game.gameDraw(_status.firstAct, function(player2) {
            if (player2 == _status.firstAct.previousSeat) {
              return 5;
            }
            return 4;
          });
          game.replaceHandcards(_status.firstAct.previous, _status.firstAct.previous.previous);
          game.phaseLoop(_status.firstAct);
        }
        event.finish();
      } else {
        if (_status.mode == "guandu") {
          game.gameDraw(_status.firstAct, 4);
          game.phaseLoop(_status.firstAct);
        } else if (_status.mode == "two") {
          _status.first_less = true;
          _status.first_less_forced = true;
          var firstChoose = _status.firstAct;
          game.gameDraw(firstChoose, function(player2) {
            if (player2 == _status.firstAct.previousSeat && get.config("replace_handcard_two")) {
              return 5;
            }
            return 4;
          });
          game.phaseLoop(firstChoose);
        } else if (_status.mode == "endless") {
          _status.first_less = true;
          _status.first_less_forced = true;
          var firstChoose = _status.firstAct;
          game.gameDraw(firstChoose);
          game.phaseLoop(firstChoose);
        } else if (_status.mode == "four") {
          game.gameDraw(_status.firstAct, function(player2) {
            if (player2 == _status.firstAct.previousSeat) {
              return 5;
            }
            return 4;
          });
          if (game.me == _status.firstAct.previous || game.me == _status.firstAct.previous.previous) {
            game.me.chooseBool("\u662F\u5426\u7F6E\u6362\u624B\u724C\uFF1F");
            event.replaceCard = true;
          }
        } else if (_status.mode == "siguo") {
          _status.siguoai = [
            [-7.5, -2, 0, -4.5, -6, -7.5],
            [-7.5, -2, 0, -4.5, -6, -7.5],
            [-6, -6, -1, -4.5, -6, -7.5],
            [-6, -3, 0, -3, -3, -6],
            [-6, -3, 0, -3, -3, -6],
            [-6, -6, -6, -6, -6, -6]
          ].randomGet();
          var firstChoose = _status.firstAct;
          game.gameDraw(firstChoose);
          game.phaseLoop(firstChoose);
        } else if (_status.mode == "jiange") {
          var firstAct;
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].type == "mech" && game.players[i].group == "wei") {
              firstAct = game.players[i];
              break;
            }
          }
          _status.actlist = [firstAct, firstAct.next, firstAct.previous, firstAct.next.next, firstAct.previous.previous, firstAct.next.next.next, firstAct.previous.previous.previous, firstAct.next.next.next.next];
          game.gameDraw(firstAct);
          game.phaseLoopJiange();
        } else if (_status.mode == "three") {
          var firstAct;
          if (_status.color) {
            firstAct = game.enemyZhu;
          } else {
            firstAct = game.friendZhu;
          }
          game.gameDraw(firstAct, 4);
          game.addGlobalSkill("autoswap");
          if (lib.config.show_handcardbutton) {
            ui.versushs = ui.create.system("\u624B\u724C", null, true);
            lib.setPopped(ui.versushs, game.versusHoverHandcards, 220);
          }
          game.phaseLoopThree(firstAct);
        } else {
          var firstAct;
          if (lib.storage.zhu) {
            _status.currentSide = true;
            firstAct = _status.currentSide == game.me.side ? game.friendZhu : game.enemyZhu;
          } else {
            if (!lib.storage.cross_seat && !lib.storage.random_seat && lib.storage.number > 1) {
              for (var i = 0; i < game.players.length - 1; i++) {
                if (game.players[i].side != game.players[i + 1].side) {
                  var actcount;
                  if (Math.random() < 0.5) {
                    actcount = i;
                  } else {
                    if (i >= lib.storage.number) {
                      actcount = i - lib.storage.number;
                    } else {
                      actcount = i + lib.storage.number;
                    }
                  }
                  if (actcount > 0) {
                    actcount--;
                  } else {
                    actcount = game.players.length - 1;
                  }
                  firstAct = game.players[actcount];
                  break;
                }
              }
            } else {
              firstAct = game.players[Math.floor(Math.random() * game.players.length)];
            }
          }
          game.gameDraw(firstAct, 4);
          _status.first_less = true;
          _status.round = 0;
          if (lib.storage.single_control) {
            game.addGlobalSkill("autoswap");
            if (game.players.length > 2 && lib.config.show_handcardbutton) {
              ui.versushs = ui.create.system("\u624B\u724C", null, true);
              lib.setPopped(ui.versushs, game.versusHoverHandcards, 220);
            }
          }
          _status.enemyCount = ui.create.system("\u6740\u654C: " + get.cnNumber(0, true), null, true);
          _status.friendCount = ui.create.system("\u9635\u4EA1: " + get.cnNumber(0, true), null, true);
          lib.setPopped(_status.friendCount, game.versusHoverFriend);
          lib.setPopped(_status.enemyCount, game.versusHoverEnemy);
          if (lib.storage.zhu) {
            game.versusPhaseLoop(firstAct);
          } else {
            game.versusPhaseLoop(firstAct);
          }
        }
        if (_status.mode != "four") {
          event.finish();
        }
      }
      "step 4";
      if (event.replaceCard && result.bool) {
        var hs = game.me.getCards("h");
        for (var i = 0; i < hs.length; i++) {
          hs[i].discard(false);
        }
        game.me.directgain(get.cards(hs.length));
      }
      if (_status.ladder) {
        lib.storage.ladder.current -= 40;
        _status.ladder_tmp = true;
        game.save("ladder", lib.storage.ladder);
        game.addGlobalSkill("versus_ladder");
      }
      game.phaseLoop(_status.firstAct);
    },
    game: {
      getLadderName: function(score) {
        if (score < 900) {
          return "\u5E73\u6C11";
        }
        if (score < 1e3) {
          return "\u536B\u58EB\u4E94";
        }
        if (score < 1100) {
          return "\u536B\u58EB\u56DB";
        }
        if (score < 1200) {
          return "\u536B\u58EB\u4E09";
        }
        if (score < 1300) {
          return "\u536B\u58EB\u4E8C";
        }
        if (score < 1400) {
          return "\u536B\u58EB\u4E00";
        }
        if (score < 1500) {
          return "\u6821\u5C09\u4E09";
        }
        if (score < 1600) {
          return "\u6821\u5C09\u4E8C";
        }
        if (score < 1700) {
          return "\u6821\u5C09\u4E00";
        }
        if (score < 1800) {
          return "\u4E2D\u90CE\u5C06\u4E09";
        }
        if (score < 1900) {
          return "\u4E2D\u90CE\u5C06\u4E8C";
        }
        if (score < 2e3) {
          return "\u4E2D\u90CE\u5C06\u4E00";
        }
        if (score < 2100) {
          return "\u5927\u5C06\u4E94";
        }
        if (score < 2200) {
          return "\u5927\u5C06\u56DB";
        }
        if (score < 2300) {
          return "\u5927\u5C06\u4E09";
        }
        if (score < 2400) {
          return "\u5927\u5C06\u4E8C";
        }
        if (score < 2500) {
          return "\u5927\u5C06\u4E00";
        }
        return "\u67AD\u96C4";
      },
      checkOnlineResult: function(player2) {
        if (_status.mode == "4v4" || _status.mode == "guandu") {
          var zhu = game.findPlayer(function(current) {
            return current.identity == "zhu";
          });
          return player2.side == zhu.side;
        }
        return game.players[0].side == player2.side;
      },
      getRoomInfo: function(uiintro) {
        if (lib.configOL.versus_mode == "1v1") {
          uiintro.add('<div class="text chat">\u5019\u9009\u4EBA\u6570\uFF1A' + lib.configOL.choice_num + "\u4EBA");
          uiintro.add('<div class="text chat">\u66FF\u8865\u4EBA\u6570\uFF1A' + lib.configOL.replace_number + "\u4EBA");
        }
        if (lib.configOL.versus_mode == "2v2" || lib.configOL.versus_mode == "3v3") {
          uiintro.add('<div class="text chat">\u56DB\u53F7\u4F4D\u4FDD\u62A4\uFF1A' + (lib.configOL.replace_handcard ? "\u5F00\u542F" : "\u5173\u95ED"));
          if (lib.configOL.versus_mode == "2v2") {
            uiintro.add('<div class="text chat">\u56DB\u53F7\u4F4D\u3010\u98DE\u626C\u3011\uFF1A' + (lib.configOL.olfeiyang_four ? "\u5F00\u542F" : "\u5173\u95ED"));
          }
        }
        var last = uiintro.add('<div class="text chat">\u51FA\u724C\u65F6\u9650\uFF1A' + lib.configOL.choose_timeout + "\u79D2");
        if (lib.configOL.banned.length) {
          last = uiintro.add('<div class="text chat">\u7981\u7528\u6B66\u5C06\uFF1A' + get.translation(lib.configOL.banned));
        }
        if (lib.configOL.bannedcards.length) {
          last = uiintro.add('<div class="text chat">\u7981\u7528\u5361\u724C\uFF1A' + get.translation(lib.configOL.bannedcards));
        }
        last.style.paddingBottom = "8px";
      },
      getVideoName: function() {
        if (_status.mode == "three") {
          var zhu = game.findPlayer2(function(current) {
            return current.side == game.me.side && current.identity == "zhu";
          });
          var str = (game.me.side ? "\u6696/" : "\u51B7/") + get.translation(zhu.previousSeat.name1) + "/" + get.translation(zhu.name1) + "/" + get.translation(zhu.nextSeat.name1);
          return ["\u7EDF\u7387\u4E09\u519B", str];
        }
        var str = get.translation(game.me.name1);
        if (game.me.name2) {
          str += "/" + get.translation(game.me.name2);
        }
        var str2;
        if (game.versusVideoName) {
          str2 = game.versusVideoName;
        } else {
          switch (_status.mode) {
            case "two":
              str2 = "\u6B22\u4E50\u6210\u53CC";
              break;
            case "endless":
              str2 = "\u65E0\u5C3D\u6A21\u5F0F";
              break;
            case "three":
              str2 = "\u7EDF\u7387\u4E09\u519B";
              break;
            case "siguo":
              str2 = "\u540C\u821F\u5171\u6D4E";
              break;
            case "jiange":
              str2 = "\u5B88\u536B\u5251\u9601";
              break;
            case "four":
              str2 = "\u5BF9\u51B3 - 4v4";
              break;
            case "guandu":
              str2 = "\u5B98\u6E21\u4E4B\u6218";
              break;
            default:
              str2 = "\u5BF9\u51B3 - " + lib.storage.number + "v" + lib.storage.number;
          }
        }
        return [str, str2];
      },
      addRecord: function(bool) {
        if (typeof bool == "boolean") {
          var data = lib.config.gameRecord.versus.data;
          var identity = get.cnNumber(lib.storage.number) + "\u4EBA";
          if (!data[identity]) {
            data[identity] = [0, 0];
          }
          if (bool) {
            data[identity][0]++;
          } else {
            data[identity][1]++;
          }
          var list = ["\u4E00\u4EBA", "\u4E24\u4EBA", "\u4E09\u4EBA"];
          var str = "";
          for (var i = 0; i < list.length; i++) {
            if (data[list[i]]) {
              str += list[i] + "\uFF1A" + data[list[i]][0] + "\u80DC " + data[list[i]][1] + "\u8D1F<br>";
            }
          }
          lib.config.gameRecord.versus.str = str;
          game.saveConfig("gameRecord", lib.config.gameRecord);
        }
      },
      chooseCharacterJiange: function() {
        var next = game.createEvent("chooseCharacter");
        next.showConfig = true;
        next.setContent(function() {
          "step 0";
          ui.arena.classList.add("choose-character");
          for (var i in lib.characterPack.mode_versus) {
            lib.character[i] = lib.characterPack.mode_versus[i];
          }
          lib.characterIntro.boss_liedixuande = lib.characterIntro.liubei;
          lib.characterIntro.boss_gongshenyueying = lib.characterIntro.huangyueying;
          lib.characterIntro.boss_tianhoukongming = lib.characterIntro.shen_zhugeliang;
          lib.characterIntro.boss_yuhuoshiyuan = lib.characterIntro.pangtong;
          lib.characterIntro.boss_qiaokuijunyi = lib.characterIntro.zhanghe;
          lib.characterIntro.boss_jiarenzidan = lib.characterIntro.caozhen;
          lib.characterIntro.boss_duanyuzhongda = lib.characterIntro.simayi;
          lib.characterIntro.boss_juechenmiaocai = lib.characterIntro.xiahouyuan;
          lib.characterIntro.boss_kumuyuanrang = lib.characterIntro.xiahoudun;
          lib.characterIntro.boss_baijiwenyuan = lib.characterIntro.zhangliao;
          lib.characterIntro.boss_yihanyunchang = lib.characterIntro.guanyu;
          lib.characterIntro.boss_fuweizilong = lib.characterIntro.zhaoyun;
          lib.characterIntro.boss_weiwuyide = lib.characterIntro.zhangfei;
          lib.characterIntro.boss_elaiziman = lib.characterIntro.dianwei;
          lib.characterIntro.boss_shenjianhansheng = lib.characterIntro.huangzhong;
          lib.characterIntro.boss_yiyongwenze = lib.characterIntro.yujin;
          "step 1";
          for (var i in lib.skill) {
            if (lib.skill[i].seatRelated === true) {
              lib.skill[i] = {};
              if (lib.translate[i + "_info"]) {
                lib.translate[i + "_info"] = "\u6B64\u6A21\u5F0F\u4E0B\u4E0D\u53EF\u7528";
              }
            }
          }
          var list = {
            weilist: [],
            shulist: [],
            weimech: [],
            shumech: [],
            weiboss: [],
            shuboss: []
          };
          event.list = list;
          if (lib.characterPack.boss) {
            for (var i in lib.characterPack.boss) {
              if (!lib.character[i]) {
                if (lib.characterPack.boss[i].isJiangeBoss || lib.characterPack.boss[i].isJiangeMech) {
                  lib.character[i] = lib.characterPack.boss[i];
                }
              }
            }
          }
          for (var i in lib.character) {
            if (lib.character[i].isJiangeBoss) {
              list[lib.character[i].group + "boss"].push(i);
              continue;
            } else if (lib.character[i].isJiangeMech) {
              list[lib.character[i].group + "mech"].push(i);
              continue;
            }
            if (lib.filter.characterDisabled(i)) {
              continue;
            }
            if (get.is.double(i)) {
              continue;
            }
            if (lib.character[i].group == "wei") {
              list.weilist.push(i);
            } else if (lib.character[i].group == "shu") {
              list.shulist.push(i);
            }
          }
          var dialog;
          switch (game.me.type) {
            case "human":
              for (var i = 0; i < game.players.length; i++) {
                if (game.players[i].type != "human") {
                  game.players[i].init(list[game.players[i].identity + game.players[i].type].randomRemove());
                }
              }
              dialog = ui.create.dialog("\u9009\u62E9\u89D2\u8272", [list[game.me.identity + "list"].randomGets(8), "character"]);
              ui.create.cheat = function() {
                _status.createControl = ui.cheat2;
                ui.cheat = ui.create.control("\u66F4\u6362", function() {
                  if (ui.cheat2 && ui.cheat2.dialog == _status.event.dialog) {
                    return;
                  }
                  if (game.changeCoin) {
                    game.changeCoin(-3);
                  }
                  var buttons = ui.create.div(".buttons");
                  var node = _status.event.dialog.buttons[0].parentNode;
                  _status.event.dialog.buttons = ui.create.buttons(list[game.me.identity + "list"].randomGets(8), "character", buttons);
                  _status.event.dialog.content.insertBefore(buttons, node);
                  buttons.addTempClass("start");
                  node.remove();
                  game.uncheck();
                  game.check();
                });
                delete _status.createControl;
              };
              var createCharacterDialog = function() {
                event.dialogxx = ui.create.characterDialog("heightset", function(name) {
                  if (lib.character[name].isJiangeBoss) {
                    return true;
                  }
                  if (lib.character[name].isJiangeMech) {
                    return true;
                  }
                  if (lib.character[name][1] != game.me.identity) {
                    return true;
                  }
                });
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
              if (!_status.brawl || !_status.brawl.chooseCharacterFixed) {
                if (!ui.cheat && get.config("change_choice")) {
                  ui.create.cheat();
                }
                if (!ui.cheat2 && get.config("free_choose")) {
                  ui.create.cheat2();
                }
              }
              break;
            case "mech":
              dialog = ui.create.dialog("\u9009\u62E9\u89D2\u8272", [list[game.me.identity + "mech"], "character"]);
              break;
            case "boss":
              for (var i = 0; i < game.players.length; i++) {
                if (game.players[i].type == "mech") {
                  game.players[i].init(list[game.players[i].identity + game.players[i].type].randomRemove());
                }
              }
              dialog = ui.create.dialog("\u9009\u62E9\u89D2\u8272", [list[game.me.identity + "boss"], "character"]);
              break;
          }
          game.me.chooseButton(dialog, true).set("onfree", true).selectButton = function() {
            if (get.config("double_character_jiange")) {
              return [2, 2];
            }
            return [1, 1];
          };
          "step 2";
          if (ui.cheat) {
            ui.cheat.close();
            delete ui.cheat;
          }
          if (ui.cheat2) {
            ui.cheat2.close();
            delete ui.cheat2;
          }
          var double = result.links.length == 2;
          game.me.init(result.links[0], result.links[1]);
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].name1) {
              continue;
            }
            if (game.players[i].type != "human") {
              game.players[i].init(event.list[game.players[i].identity + game.players[i].type].randomRemove());
            } else {
              if (double) {
                game.players[i].init(event.list[game.players[i].identity + "list"].randomRemove(), event.list[game.players[i].identity + "list"].randomRemove());
              } else {
                game.players[i].init(event.list[game.players[i].identity + "list"].randomRemove());
              }
            }
          }
          game.addRecentCharacter(game.me.name, game.me.name2);
          setTimeout(function() {
            ui.arena.classList.remove("choose-character");
          }, 500);
        });
      },
      chooseCharacterSiguo: function() {
        var next = game.createEvent("chooseCharacter");
        next.showConfig = true;
        next.setContent(function() {
          "step 0";
          _status.firstAct = game.players.randomGet();
          for (var i = 0; i < game.players.length; i++) {
            game.players[i].node.name.innerHTML = get.verticalStr(get.cnNumber(get.distance(_status.firstAct, game.players[i], "absolute") + 1, true) + "\u53F7\u4F4D");
          }
          ui.arena.classList.add("choose-character");
          "step 1";
          var list = {
            wei: [],
            shu: [],
            wu: [],
            qun: []
          };
          event.list = list;
          for (var i in lib.character) {
            if (lib.filter.characterDisabled(i)) {
              continue;
            }
            if (get.is.double(i)) {
              continue;
            }
            if (get.config("siguo_character") == "off" && lib.characterPack.mode_versus[i]) {
              continue;
            }
            if (list[lib.character[i][1]]) {
              list[lib.character[i][1]].push(i);
            }
          }
          var duallist = [];
          if (get.config("siguo_character") == "increase") {
            for (var i in lib.characterPack.mode_versus) {
              if (lib.characterPack.mode_versus[i][1] == game.me.identity) {
                duallist.push(i);
              }
            }
          }
          if (duallist.length && Math.random() < 0.5) {
            event.friendChoice = duallist.randomGet();
            list[game.me.identity].remove(event.friendChoice);
            duallist.length = 0;
          } else {
            event.friendChoice = list[game.me.identity].randomRemove();
          }
          var myChoice = list[game.me.identity].randomGets(7);
          if (duallist.length) {
            var myChoiceName = duallist.randomGet();
            if (list[game.me.identity].includes(myChoiceName) && !myChoice.includes(myChoiceName)) {
              myChoice.randomRemove();
              myChoice.push(myChoiceName);
            }
          }
          var dialog = ui.create.dialog("\u9009\u62E9\u89D2\u8272", [myChoice.concat([event.friendChoice]), "character"]);
          dialog.buttons[7].node.name.innerHTML = get.verticalStr("\u961F\u53CB\u9009\u62E9");
          var addSetting = function(dialog2) {
            dialog2.add("\u9009\u62E9\u5EA7\u4F4D").classList.add("add-setting");
            var seats = document.createElement("table");
            seats.classList.add("add-setting");
            seats.style.margin = "0";
            seats.style.width = "100%";
            seats.style.position = "relative";
            for (var i2 = 1; i2 <= game.players.length; i2++) {
              var td = ui.create.div(".shadowed.reduce_radius.pointerdiv.tdnode");
              td.innerHTML = get.cnNumber(i2, true);
              td.link = i2 - 1;
              seats.appendChild(td);
              if (get.distance(_status.firstAct, game.me, "absolute") === i2 - 1) {
                td.classList.add("bluebg");
              }
              td.addEventListener(lib.config.touchscreen ? "touchend" : "click", function() {
                if (_status.dragged) {
                  return;
                }
                if (_status.justdragged) {
                  return;
                }
                if (get.distance(_status.firstAct, game.me, "absolute") == this.link) {
                  return;
                }
                var current = this.parentNode.querySelector(".bluebg");
                if (current) {
                  current.classList.remove("bluebg");
                }
                this.classList.add("bluebg");
                _status.firstAct = game.me;
                for (var i3 = 0; i3 < this.link; i3++) {
                  _status.firstAct = _status.firstAct.previous;
                }
                for (var i3 = 0; i3 < game.players.length; i3++) {
                  game.players[i3].node.name.innerHTML = get.verticalStr(get.cnNumber(get.distance(_status.firstAct, game.players[i3], "absolute") + 1, true) + "\u53F7\u4F4D");
                }
              });
            }
            dialog2.content.appendChild(seats);
            if (game.me == game.zhu) {
              seats.previousSibling.style.display = "none";
              seats.style.display = "none";
            }
            dialog2.add(ui.create.div(".placeholder.add-setting"));
            dialog2.add(ui.create.div(".placeholder.add-setting"));
            if (get.is.phoneLayout()) {
              dialog2.add(ui.create.div(".placeholder.add-setting"));
            }
          };
          var removeSetting = function() {
            var dialog2 = _status.event.dialog;
            if (dialog2) {
              dialog2.style.height = "";
              delete dialog2._scrollset;
              var list2 = Array.from(dialog2.querySelectorAll(".add-setting"));
              while (list2.length) {
                list2.shift().remove();
              }
              ui.update();
            }
          };
          event.addSetting = addSetting;
          event.removeSetting = removeSetting;
          if (get.config("change_identity")) {
            addSetting(dialog);
          }
          ui.create.cheat = function() {
            _status.createControl = ui.cheat2;
            ui.cheat = ui.create.control("\u66F4\u6362", function() {
              if (ui.cheat2 && ui.cheat2.dialog == _status.event.dialog) {
                return;
              }
              if (game.changeCoin) {
                game.changeCoin(-3);
              }
              var buttons = ui.create.div(".buttons");
              var node = _status.event.dialog.buttons[0].parentNode;
              list[game.me.identity].add(event.friendChoice);
              event.friendChoice = list[game.me.identity].randomRemove();
              _status.event.dialog.buttons = ui.create.buttons(list[game.me.identity].randomGets(7).concat([event.friendChoice]), "character", buttons);
              _status.event.dialog.buttons[7].node.name.innerHTML = get.verticalStr("\u961F\u53CB\u9009\u62E9");
              _status.event.dialog.content.insertBefore(buttons, node);
              buttons.addTempClass("start");
              node.remove();
              game.uncheck();
              game.check();
            });
            delete _status.createControl;
          };
          var createCharacterDialog = function() {
            event.dialogxx = ui.create.characterDialog("heightset", function(name) {
              if (lib.character[name][1] != game.me.identity) {
                return true;
              }
            });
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
          game.me.chooseButton(dialog, true).set("onfree", true).set("filterButton", function(button) {
            if (button.link == _status.event.friendChoice) {
              return false;
            }
            return true;
          }).set("friendChoice", event.friendChoice);
          if (!ui.cheat && get.config("change_choice")) {
            ui.create.cheat();
          }
          if (!ui.cheat2 && get.config("free_choose")) {
            ui.create.cheat2();
          }
          "step 2";
          if (ui.cheat) {
            ui.cheat.close();
            delete ui.cheat;
          }
          if (ui.cheat2) {
            ui.cheat2.close();
            delete ui.cheat2;
          }
          game.me.init(result.links[0]);
          event.list[game.me.side].remove(result.links[0]);
          var added = { wei: 0, shu: 0, wu: 0, qun: 0 };
          var dualside = { wei: [], shu: [], wu: [], qun: [] };
          if (get.config("siguo_character") == "increase") {
            for (var i in lib.characterPack.mode_versus) {
              if (Math.random() < 0.5) {
                dualside[lib.characterPack.mode_versus[i][1]].push(i);
              }
            }
          }
          for (var i = 0; i < game.players.length; i++) {
            game.players[i].node.identity.style.display = "";
            if (game.players[i] != game.me) {
              if (game.players[i].identity == game.me.identity) {
                game.players[i].init(event.friendChoice);
              } else {
                if (dualside[game.players[i].side] && dualside[game.players[i].side].length) {
                  var enemyChoice = dualside[game.players[i].side];
                  if (enemyChoice._skipped || Math.random() < 0.5) {
                    var enemyChoiceName = enemyChoice.randomRemove();
                    if (event.list[game.players[i].side].includes(enemyChoiceName)) {
                      game.players[i].init(enemyChoiceName);
                      event.list[game.players[i].side].remove(enemyChoiceName);
                    }
                  } else {
                    enemyChoice._skipped = true;
                  }
                }
                if (!game.players[i].name1) {
                  game.players[i].init(event.list[game.players[i].side].randomRemove());
                }
              }
            }
            game.players[i].addSkill("longchuanzhibao");
            if (added[game.players[i].side] == 0) {
              if (Math.random() < 0.5) {
                game.players[i].gainZhibao();
                added[game.players[i].side] = 1;
              } else {
                added[game.players[i].side] = -1;
              }
            } else if (added[game.players[i].side] < 0) {
              game.players[i].gainZhibao();
            }
          }
          _status.firstAct.gainZhibao();
          game.addRecentCharacter(game.me.name1);
          setTimeout(function() {
            ui.arena.classList.remove("choose-character");
          }, 500);
          ui.longchuanzhibao = ui.create.system("\u9F99\u8239\u81F3\u5B9D", null, true);
          lib.setPopped(
            ui.longchuanzhibao,
            function() {
              var map = { wei: 0, shu: 0, wu: 0, qun: 0 };
              for (var i2 = 0; i2 < game.players.length; i2++) {
                var current = game.players[i2];
                map[current.side] += current.storage.longchuanzhibao;
              }
              var uiintro = ui.create.dialog("hidden");
              for (var i2 in map) {
                uiintro.addText(get.translation(i2) + "\u52BF\u529B\uFF1A" + get.cnNumber(map[i2]) + "\u4E2A");
              }
              uiintro.content.lastChild.style.paddingBottom = "8px";
              return uiintro;
            },
            150
          );
        });
      },
      chooseCharacterTwo: function() {
        var next = game.createEvent("chooseCharacter");
        next.showConfig = true;
        next.setContent(function() {
          "step 0";
          ui.arena.classList.add("choose-character");
          var bool = Math.random() < 0.5;
          var bool2 = Math.random() < 0.5;
          var ref = game.players[0];
          ref.side = bool;
          ref.next.side = bool2;
          ref.next.next.side = !bool;
          ref.previous.side = !bool2;
          var firstChoose = game.players.randomGet();
          if (firstChoose.next.side == firstChoose.side) {
            firstChoose = firstChoose.next;
          }
          _status.firstAct = firstChoose;
          for (var i = 0; i < 4; i++) {
            firstChoose.node.name.innerHTML = get.verticalStr(get.cnNumber(i + 1, true) + "\u53F7\u4F4D");
            firstChoose = firstChoose.next;
          }
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side == game.me.side) {
              game.players[i].node.identity.firstChild.innerHTML = "\u53CB";
            } else {
              game.players[i].node.identity.firstChild.innerHTML = "\u654C";
            }
            game.players[i].node.identity.dataset.color = game.players[i].side + "zhu";
          }
          var list = [];
          var list4 = [];
          for (i in lib.characterReplace) {
            var ix = lib.characterReplace[i];
            for (var j = 0; j < ix.length; j++) {
              if (lib.filter.characterDisabled(ix[j])) {
                ix.splice(j--, 1);
              }
            }
            if (ix.length) {
              list.push(i);
              list4.addArray(ix);
            }
          }
          for (i in lib.character) {
            if (!list4.includes(i) && !lib.filter.characterDisabled(i)) {
              list.push(i);
              list4.push(i);
            }
          }
          var choose = [];
          event.list = list;
          _status.characterlist = list4;
          var addSetting = function(dialog2) {
            dialog2.add("\u9009\u62E9\u5EA7\u4F4D").classList.add("add-setting");
            var seats = document.createElement("table");
            seats.classList.add("add-setting");
            seats.style.margin = "0";
            seats.style.width = "100%";
            seats.style.position = "relative";
            for (var i2 = 1; i2 <= game.players.length; i2++) {
              var td = ui.create.div(".shadowed.reduce_radius.pointerdiv.tdnode");
              td.innerHTML = get.cnNumber(i2, true);
              td.link = i2 - 1;
              seats.appendChild(td);
              if (get.distance(_status.firstAct, game.me, "absolute") === i2 - 1) {
                td.classList.add("bluebg");
              }
              td.addEventListener(lib.config.touchscreen ? "touchend" : "click", function() {
                if (_status.dragged) {
                  return;
                }
                if (_status.justdragged) {
                  return;
                }
                if (get.distance(_status.firstAct, game.me, "absolute") == this.link) {
                  return;
                }
                var current = this.parentNode.querySelector(".bluebg");
                if (current) {
                  current.classList.remove("bluebg");
                }
                this.classList.add("bluebg");
                _status.firstAct = game.me;
                for (var i3 = 0; i3 < this.link; i3++) {
                  _status.firstAct = _status.firstAct.previous;
                }
                var firstChoose2 = _status.firstAct;
                firstChoose2.next.side = !firstChoose2.side;
                firstChoose2.next.next.side = !firstChoose2.side;
                firstChoose2.previous.side = firstChoose2.side;
                for (var i3 = 0; i3 < game.players.length; i3++) {
                  if (game.players[i3].side == game.me.side) {
                    game.players[i3].node.identity.firstChild.innerHTML = "\u53CB";
                  } else {
                    game.players[i3].node.identity.firstChild.innerHTML = "\u654C";
                  }
                  game.players[i3].node.identity.dataset.color = game.players[i3].side + "zhu";
                }
                for (var i3 = 0; i3 < 4; i3++) {
                  firstChoose2.node.name.innerHTML = get.verticalStr(get.cnNumber(i3 + 1, true) + "\u53F7\u4F4D");
                  firstChoose2 = firstChoose2.next;
                }
              });
            }
            dialog2.content.appendChild(seats);
            if (game.me == game.zhu) {
              seats.previousSibling.style.display = "none";
              seats.style.display = "none";
            }
            dialog2.add(ui.create.div(".placeholder.add-setting"));
            dialog2.add(ui.create.div(".placeholder.add-setting"));
            if (get.is.phoneLayout()) {
              dialog2.add(ui.create.div(".placeholder.add-setting"));
            }
          };
          var removeSetting = function() {
            var dialog2 = _status.event.dialog;
            if (dialog2) {
              dialog2.style.height = "";
              delete dialog2._scrollset;
              var list2 = Array.from(dialog2.querySelectorAll(".add-setting"));
              while (list2.length) {
                list2.shift().remove();
              }
              ui.update();
            }
          };
          event.addSetting = addSetting;
          event.removeSetting = removeSetting;
          var characterChoice;
          if (_status.brawl && _status.brawl.chooseCharacter) {
            characterChoice = _status.brawl.chooseCharacter(list, game.me);
          } else {
            characterChoice = list.randomGets(7);
          }
          var basenum = 1;
          var basestr = "\u9009\u62E9\u89D2\u8272";
          if (get.config("two_assign")) {
            basenum = 2;
            basestr = "\u9009\u62E9\u4F60\u548C\u961F\u53CB\u7684\u89D2\u8272";
            event.two_assign = true;
          }
          if (get.config("replace_character_two")) {
            basestr += "\uFF08\u542B\u4E00\u540D\u66FF\u8865\u89D2\u8272\uFF09";
            _status.replacetwo = true;
            game.additionaldead = [];
            basenum *= 2;
          }
          var dialog = ui.create.dialog(basestr, [characterChoice, "characterx"]);
          game.me.chooseButton(true, dialog, basenum).set("onfree", true);
          if (!_status.brawl || !_status.brawl.noAddSetting) {
            if (get.config("change_identity")) {
              addSetting(dialog);
            }
          }
          ui.create.cheat = function() {
            _status.createControl = ui.cheat2;
            ui.cheat = ui.create.control("\u66F4\u6362", function() {
              if (ui.cheat2 && ui.cheat2.dialog == _status.event.dialog) {
                return;
              }
              if (game.changeCoin) {
                game.changeCoin(-3);
              }
              var buttons = ui.create.div(".buttons");
              var node = _status.event.dialog.buttons[0].parentNode;
              _status.event.dialog.buttons = ui.create.buttons(list.randomGets(7), "characterx", buttons);
              _status.event.dialog.content.insertBefore(buttons, node);
              buttons.addTempClass("start");
              node.remove();
              game.uncheck();
              game.check();
            });
            delete _status.createControl;
          };
          if (lib.onfree) {
            lib.onfree.push(function() {
              event.dialogxx = ui.create.characterDialog("heightset");
              if (ui.cheat2) {
                ui.cheat2.addTempClass("controlpressdownx", 500);
                ui.cheat2.classList.remove("disabled");
              }
            });
          } else {
            event.dialogxx = ui.create.characterDialog("heightset");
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
            ui.cheat2.classList.add("disabled");
          };
          if (!_status.brawl || !_status.brawl.chooseCharacterFixed) {
            if (!ui.cheat && get.config("change_choice")) {
              ui.create.cheat();
            }
            if (!ui.cheat2 && get.config("free_choose")) {
              ui.create.cheat2();
            }
          }
          "step 1";
          if (ui.cheat) {
            ui.cheat.close();
            delete ui.cheat;
          }
          if (ui.cheat2) {
            ui.cheat2.close();
            delete ui.cheat2;
          }
          for (var i = 0; i < result.links.length; i++) {
            game.addRecentCharacter(result.links[i]);
          }
          game.me.init(result.links[0]);
          if (_status.replacetwo) {
            game.me.replacetwo = result.links[1];
          }
          event.list.remove(game.me.name1);
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i] != game.me) {
              if (_status.brawl && _status.brawl.chooseCharacter) {
                var list = _status.brawl.chooseCharacter(event.list, game.players[i]);
                game.players[i].init(list.randomGet());
                event.list.remove(game.players[i].name1);
                if (_status.replacetwo) {
                  game.players[i].replacetwo = list.randomGet(game.players[i].name1);
                  event.list.remove(game.players[i].replacetwo);
                }
              } else {
                if (event.two_assign && game.players[i].side == game.me.side) {
                  if (_status.replacetwo) {
                    game.players[i].init(result.links[2]);
                    game.players[i].replacetwo = result.links[3];
                  } else {
                    game.players[i].init(result.links[1]);
                  }
                } else {
                  var name = event.list.randomRemove();
                  if (lib.characterReplace[name] && lib.characterReplace[name].length) {
                    name = lib.characterReplace[name].randomGet();
                  }
                  game.players[i].init(name);
                  if (_status.replacetwo) {
                    var name2 = event.list.randomRemove();
                    if (lib.characterReplace[name2] && lib.characterReplace[name2].length) {
                      name2 = lib.characterReplace[name2].randomGet();
                    }
                    game.players[i].replacetwo = name2;
                  }
                }
              }
            }
          }
          for (var i = 0; i < game.players.length; i++) {
            _status.characterlist.remove(game.players[i].name1);
            _status.characterlist.remove(game.players[i].replacetwo);
          }
          setTimeout(function() {
            ui.arena.classList.remove("choose-character");
          }, 500);
          if (get.config("olfeiyang_four")) {
            var target2 = _status.firstAct.previous;
            if (target2.isIn()) {
              target2.addSkill("olfeiyang");
            }
          }
          game.addGlobalSkill("versus_viewHandcard");
          if (get.config("two_phaseswap")) {
            game.addGlobalSkill("autoswap");
            if (lib.config.show_handcardbutton) {
              ui.versushs = ui.create.system("\u624B\u724C", null, true);
              lib.setPopped(ui.versushs, game.versusHoverHandcards, 220);
            }
          }
        });
      },
      chooseCharacterEndless: function() {
        var next = game.createEvent("chooseCharacter");
        next.showConfig = true;
        next.setContent(function() {
          "step 0";
          ui.arena.classList.add("choose-character");
          for (var i in lib.skill) {
            if (lib.skill[i].seatRelated === true) {
              lib.skill[i] = {};
              if (lib.translate[i + "_info"]) {
                lib.translate[i + "_info"] = "\u6B64\u6A21\u5F0F\u4E0B\u4E0D\u53EF\u7528";
              }
            }
          }
          var firstChoose = game.players.randomGet();
          _status.firstAct = firstChoose;
          firstChoose.side = false;
          firstChoose.next.side = true;
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side == game.me.side) {
              game.players[i].node.identity.firstChild.innerHTML = "\u53CB";
            } else {
              game.players[i].node.identity.firstChild.innerHTML = "\u654C";
            }
            game.players[i].node.identity.dataset.color = game.players[i].side + "zhu";
          }
          var list = [];
          for (i in lib.character) {
            if (!lib.filter.characterDisabled(i)) {
              list.push(i);
            }
          }
          var choose = [];
          event.list = list;
          _status.endlessListAll = list.slice(0);
          var characterChoice = list.randomGets(6);
          var dialog = ui.create.dialog("\u9009\u62E9\u89D2\u8272", [characterChoice, "character"]);
          game.me.chooseButton(true, dialog).set("onfree", true);
          ui.create.cheat = function() {
            _status.createControl = ui.cheat2;
            ui.cheat = ui.create.control("\u66F4\u6362", function() {
              if (ui.cheat2 && ui.cheat2.dialog == _status.event.dialog) {
                return;
              }
              if (game.changeCoin) {
                game.changeCoin(-3);
              }
              var buttons = ui.create.div(".buttons");
              var node = _status.event.dialog.buttons[0].parentNode;
              _status.event.dialog.buttons = ui.create.buttons(list.randomGets(7), "character", buttons);
              _status.event.dialog.content.insertBefore(buttons, node);
              buttons.addTempClass("start");
              node.remove();
              game.uncheck();
              game.check();
            });
            delete _status.createControl;
          };
          if (lib.onfree) {
            lib.onfree.push(function() {
              event.dialogxx = ui.create.characterDialog("heightset");
              if (ui.cheat2) {
                ui.cheat2.addTempClass("controlpressdownx", 500);
                ui.cheat2.classList.remove("disabled");
              }
            });
          } else {
            event.dialogxx = ui.create.characterDialog("heightset");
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
            ui.cheat2.classList.add("disabled");
          };
          if (!_status.brawl || !_status.brawl.chooseCharacterFixed) {
            if (!ui.cheat && get.config("change_choice")) {
              ui.create.cheat();
            }
            if (!ui.cheat2 && get.config("free_choose")) {
              ui.create.cheat2();
            }
          }
          "step 1";
          if (ui.cheat) {
            ui.cheat.close();
            delete ui.cheat;
          }
          if (ui.cheat2) {
            ui.cheat2.close();
            delete ui.cheat2;
          }
          for (var i = 0; i < result.links.length; i++) {
            game.addRecentCharacter(result.links[i]);
          }
          game.me.init(result.links[0]);
          event.list.remove(game.me.name1);
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i] != game.me) {
              game.players[i].init(event.list.randomRemove());
              if (_status.replacetwo) {
                game.players[i].replacetwo = event.list.randomRemove();
              }
            }
          }
          _status.endlessList = event.list;
          setTimeout(function() {
            ui.arena.classList.remove("choose-character");
          }, 500);
        });
      },
      chooseCharacterFour: function() {
        var next = game.createEvent("chooseCharacter");
        next.showConfig = true;
        next.ai = function(player2, list, list2) {
          if (player2.identity == "zhu") {
            list2.randomSort();
            var choice;
            if (Math.random() - 0.8 < 0 && list2.length) {
              choice = list2[0];
            } else {
              choice = list[0];
            }
            player2.init(choice);
            if (!player2.isInitFilter("noZhuHp")) {
              player2.hp++;
              player2.maxHp++;
              player2.update();
            }
          } else if (Math.random() < 0.5) {
            var choice = 0;
            for (var i = 0; i < list.length; i++) {
              if (lib.character[list[i]][1] == game[player2.side + "Zhu"].group) {
                choice = i;
                break;
              }
            }
            player2.init(list[choice]);
          } else {
            player2.init(list[0]);
          }
          this.list.remove(player2.name1);
          this.list2.remove(player2.name1);
        };
        next.setContent(function() {
          "step 0";
          ui.arena.classList.add("choose-character");
          var i;
          var list;
          var list2 = [];
          event.list = [];
          event.choiceFour = get.config("character_four") || lib.choiceFour;
          event.filterChoice = function(name) {
            if (get.config("enable_all")) {
              return false;
            }
            return !event.choiceFour.includes(name);
          };
          for (i in lib.character) {
            if (event.filterChoice(i)) {
              continue;
            }
            if (lib.filter.characterDisabled(i)) {
              continue;
            }
            event.list.push(i);
            if (lib.character[i].isZhugong) {
              list2.push(i);
            }
          }
          if (_status.brawl && _status.brawl.chooseCharacterFilter) {
            event.list = _status.brawl.chooseCharacterFilter(event.list);
          }
          event.list.randomSort();
          event.list2 = list2;
          event.four_assign = get.config("four_assign");
          if (!event.four_assign) {
            event.current = _status.firstAct;
          } else {
            event.current = _status.firstAct.next;
          }
          event.flipassign = true;
          if (_status.firstAct.side) {
            for (var i = 0; i < game.players.length; i++) {
              game.players[i].side = !game.players[i].side;
              game.players[i].node.identity.dataset.color = get.translation(game.players[i].side + "Color");
            }
          }
          for (var i = 0; i < game.players.length; i++) {
            if (!game.players[i].node.name_seat) {
              game.players[i].node.name_seat = ui.create.div(".name.name_seat", get.verticalStr(get.seatTranslation(get.distance(_status.firstAct, game.players[i], "absolute"))), game.players[i]);
              game.players[i].node.name_seat.style.opacity = 1;
            }
          }
          if (get.config("ladder")) {
            var date = /* @__PURE__ */ new Date();
            if (!lib.storage.ladder) {
              lib.storage.ladder = {
                current: 900,
                top: 900,
                month: date.getMonth()
              };
              game.save("ladder", lib.storage.ladder);
            } else if (date.getMonth() != lib.storage.ladder.month && get.config("ladder_monthly")) {
              lib.storage.ladder.month = date.getMonth();
              lib.storage.ladder.current = 900;
              game.save("ladder", lib.storage.ladder);
            }
            if (!ui.ladder) {
              ui.ladder = ui.create.system(game.getLadderName(lib.storage.ladder.current), null, true);
            }
            lib.setPopped(
              ui.ladder,
              function(uiintro) {
                var uiintro = ui.create.dialog("hidden");
                uiintro.add('<div class="text center">\u5F53\u524D\u5206\u6570\uFF1A<div style="width:40px;text-align:left;font-family:xinwei">' + (lib.storage.ladder.current + (_status.ladder_tmp ? 40 : 0)) + "</div></div>");
                uiintro.add('<div class="text center">\u5386\u53F2\u6700\u9AD8\uFF1A<div style="width:40px;text-align:left;font-family:xinwei">' + lib.storage.ladder.top + "</div></div>");
                uiintro.content.lastChild.style.paddingBottom = "8px";
                return uiintro;
              },
              180
            );
            _status.ladder = true;
            _status.ladder_mmr = 0;
          }
          event.addSetting = function() {
            var cs = function(link, node) {
              game.swapPlayer(node._link);
              _status.rechoose = true;
              for (var i3 = 0; i3 < game.players.length; i3++) {
                game.players[i3].uninit();
                if (game.players[i3].node.name_seat) {
                  game.players[i3].node.name_seat.style.display = "";
                }
                game.players[i3].classList.remove("selectedx");
              }
              game.resume();
            };
            if (!event.seatsbutton) {
              event.seatsbutton = [
                ui.create.control("\u4E00\u53F7\u4F4D", cs),
                ui.create.control("\u4E00\u53F7\u4F4D", cs),
                ui.create.control("\u4E00\u53F7\u4F4D", cs),
                ui.create.control("\u6362\u8FB9", function() {
                  if (_status.firstAct.side == game.me.side) {
                    cs(null, { _link: _status.firstAct.nextSeat });
                  } else {
                    cs(null, { _link: _status.firstAct });
                  }
                })
              ];
            }
            var seats = [];
            for (var i2 = 0; i2 < game.players.length; i2++) {
              if (game.players[i2] != game.me && game.players[i2].side == game.me.side) {
                seats.add([1 + get.distance(_status.firstAct, game.players[i2], "absolute"), game.players[i2]]);
              }
              seats.sort(function(a, b) {
                return a[0] - b[0];
              });
            }
            for (var i2 = 0; i2 < event.seatsbutton.length; i2++) {
              if (i2 < seats.length) {
                event.seatsbutton[i2].firstChild.innerHTML = get.cnNumber(seats[i2][0], true) + "\u53F7\u4F4D";
                event.seatsbutton[i2].firstChild._link = seats[i2][1];
              }
            }
          };
          if (!get.config("four_assign") && !get.config("four_phaseswap")) {
            if (get.config("change_identity")) {
              event.addSetting();
            }
            if (get.config("fouralign") && !event.fouralignbutton) {
              event.fouralignbutton = ui.create.control("\u53D8\u9635", function() {
                if (!_status.fouralign.length || _status.fouralign.length == 1 && _status.fouralign[0] == 0) {
                  _status.fouralign = [0, 1, 2, 3, 4];
                }
                var list3 = [
                  ["zhong", "ezhong", "ezhong", "zhong", "zhong", "ezhong", "ezhong", "zhong"],
                  ["zhong", "ezhong", "zhong", "ezhong", "ezhong", "zhong", "ezhong", "zhong"],
                  ["zhong", "ezhong", "ezhong", "zhong", "ezhong", "zhong", "zhong", "ezhong"],
                  ["zhong", "ezhong", "zhong", "ezhong", "zhong", "ezhong", "zhong", "ezhong"],
                  ["zhong", "ezhong", "ezhong", "zhong", "ezhong", "zhong", "ezhong", "zhong"]
                ][_status.fouralign.shift()];
                var rand1 = Math.floor(Math.random() * 4);
                var rand2 = Math.floor(Math.random() * 4);
                for (var i2 = 0; i2 < list3.length; i2++) {
                  if (list3[i2] == "zhong") {
                    if (rand1 == 0) {
                      list3[i2] = "zhu";
                    }
                    rand1--;
                  } else {
                    if (rand2 == 0) {
                      list3[i2] = "ezhu";
                    }
                    rand2--;
                  }
                }
                var side2 = Math.random() < 0.5;
                var num = game.players.indexOf(_status.firstAct);
                list3 = list3.splice(8 - num).concat(list3);
                for (var i2 = 0; i2 < 8; i2++) {
                  if (list3[i2][0] == "e") {
                    game.players[i2].side = side2;
                    game.players[i2].identity = list3[i2].slice(1);
                  } else {
                    game.players[i2].side = !side2;
                    game.players[i2].identity = list3[i2];
                  }
                  if (game.players[i2].identity == "zhu") {
                    game[game.players[i2].side + "Zhu"] = game.players[i2];
                    game.players[i2].isZhu = true;
                  }
                  game.players[i2].setIdentity(game.players[i2].identity);
                  game.players[i2].node.identity.dataset.color = get.translation(game.players[i2].side + "Color");
                  if (game.players[i2].node.name_seat) {
                    game.players[i2].node.name_seat.remove();
                    delete game.players[i2].node.name_seat;
                  }
                }
                _status.rechoose = true;
                for (var i2 = 0; i2 < game.players.length; i2++) {
                  game.players[i2].uninit();
                  if (game.players[i2].node.name_seat) {
                    game.players[i2].node.name_seat.style.display = "";
                  }
                  game.players[i2].classList.remove("selectedx");
                }
                game.resume();
              });
            }
          }
          "step 1";
          if (event.current == game.me || event.four_assign && event.current.side == game.me.side) {
            var dialog = event.xdialog;
            if (!dialog) {
              if (get.config("expand_dialog")) {
                dialog = event.xdialog || ui.create.characterDialog("heightset", event.filterChoice, "expandall");
              } else {
                dialog = event.xdialog || ui.create.characterDialog("heightset", event.filterChoice);
              }
            }
            var names = [];
            for (var i = 0; i < game.players.length; i++) {
              if (game.players[i].name1) {
                names.push(game.players[i].name1);
              }
            }
            for (var i = 0; i < dialog.buttons.length; i++) {
              if (names.includes(dialog.buttons[i].link)) {
                dialog.buttons[i].classList.add("unselectable");
                dialog.buttons[i].classList.add("noclick");
              }
            }
            game.me.chooseButton(dialog, true).set("onfree", true).closeDialog = false;
            event.xdialog = dialog;
            dialog.static = true;
            event.current.classList.add("selectedx");
            game.delay(0.5);
          } else {
            event.ai(event.current, event.list.randomGets(3), event.list2);
            event.current.node.name_seat.style.display = "none";
            if (!event.four_assign) {
              event.current = event.current.next;
              event.redo();
            }
          }
          "step 2";
          if (_status.rechoose) {
            delete _status.rechoose;
            event.goto(0);
            var dialog = event.xdialog;
            if (dialog) {
              for (var i = 0; i < dialog.buttons.length; i++) {
                dialog.buttons[i].classList.remove("unselectable");
                dialog.buttons[i].classList.remove("noclick");
              }
            }
            return;
          }
          if (event.seatsbutton) {
            for (var i = 0; i < event.seatsbutton.length; i++) {
              event.seatsbutton[i].close();
            }
            delete event.seatsbutton;
          }
          event.current.classList.remove("selectedx");
          if (event.current.side == game.me.side) {
            event.current.init(result.buttons[0].link);
            if (event.current == game.me) {
              game.addRecentCharacter(result.buttons[0].link);
            }
            event.list.remove(event.current.name1);
            event.list2.remove(event.current.name1);
            if (event.current.identity == "zhu") {
              if (!event.current.isInitFilter("noZhuHp")) {
                event.current.hp++;
                event.current.maxHp++;
                event.current.update();
              }
            }
            event.current.node.name_seat.remove();
          }
          if (event.four_assign) {
            for (var i = 0; i < game.players.length; i++) {
              if (!game.players[i].name1) {
                break;
              }
            }
            if (i < game.players.length) {
              var side = event.current.side;
              event.current = _status.firstAct.next;
              if (event.flipassign) {
                for (var iwhile = 0; iwhile < 8; iwhile++) {
                  event.current = event.current.next;
                  if (event.current.side != side && !event.current.name1) {
                    break;
                  }
                }
              } else {
                for (var iwhile = 0; iwhile < 8; iwhile++) {
                  event.current = event.current.previous;
                  if (event.current.side == side && !event.current.name1) {
                    break;
                  }
                }
              }
              event.flipassign = !event.flipassign;
              event.goto(1);
            }
          } else {
            for (var i = 0; i < game.players.length; i++) {
              if (!game.players[i].name1) {
                event.ai(game.players[i], event.list.splice(0, 3), event.list2);
                game.players[i].node.name_seat.remove();
              }
            }
          }
          "step 3";
          if (get.config("four_phaseswap")) {
            game.addGlobalSkill("autoswap");
            if (lib.config.show_handcardbutton) {
              ui.versushs = ui.create.system("\u624B\u724C", null, true);
              lib.setPopped(ui.versushs, game.versusHoverHandcards, 220);
            }
          }
          if (event.xdialog) {
            event.xdialog.close();
          }
          ui.control.style.transitionDuration = "0s";
          ui.refresh(ui.control);
          ui.arena.classList.remove("choose-character");
          setTimeout(function() {
            ui.control.style.transitionDuration = "";
          }, 500);
          lib.init.onfree();
          delete _status.fouralign;
          if (event.fouralignbutton) {
            event.fouralignbutton.close();
            delete event.fouralignbutton;
          }
        });
      },
      chooseCharacterThree: function() {
        var next = game.createEvent("chooseCharacter");
        next.setContent(function() {
          "step 0";
          if (lib.config.continue_name_versus_three) {
            event.friendlist = lib.config.continue_name_versus_three.friend;
            event.enemylist = lib.config.continue_name_versus_three.enemy;
            _status.color = lib.config.continue_name_versus_three.color;
            game.additionaldead = [];
            game.saveConfig("continue_name_versus_three");
            event.goto(2);
            lib.init.onfree();
          } else {
            var chara = get.config("character_three") || lib.choiceThree;
            game.chooseCharacterDouble(
              function(i2) {
                if (get.config("enable_all_three")) {
                  if (lib.filter.characterDisabled(i2)) {
                    return false;
                  }
                  return !lib.filter.characterDisabled(i2);
                } else {
                  return chara.includes(i2);
                }
              },
              function(i2) {
                return i2 == 1 ? "\u4E3B\u5E05" : "\u524D\u950B";
              }
            );
          }
          "step 1";
          game.addRecentCharacter.apply(this, result.friend);
          event.friendlist = result.friend;
          event.enemylist = result.enemy;
          "step 2";
          _status.friendBackup = event.friendlist.slice(0);
          _status.enemyBackup = event.enemylist.slice(0);
          _status.coinCoeff = get.coinCoeff(event.friendlist);
          ui.create.players(6);
          for (var i = 0; i < game.players.length; i++) {
            game.players[i].getId();
            game.players[i].node.action.innerHTML = "\u884C\u52A8";
          }
          ui.arena.setNumber(7);
          for (var i = 0; i < game.players.length; i++) {
            game.players[i].dataset.position = parseInt(game.players[i].dataset.position) + 1;
          }
          game.singleHandcard = true;
          ui.arena.classList.add("single-handcard");
          ui.window.classList.add("single-handcard");
          ui.fakeme = ui.create.div(".fakeme.avatar");
          _status.prepareArena = true;
          ui.create.me();
          ui.me.appendChild(ui.fakeme);
          game.friend = [];
          game.enemy = [];
          for (var i in lib.skill) {
            if (lib.skill[i].seatRelated === true) {
              lib.skill[i] = {};
              if (lib.translate[i + "_info"]) {
                lib.translate[i + "_info"] = "\u6B64\u6A21\u5F0F\u4E0B\u4E0D\u53EF\u7528";
              }
            }
          }
          for (i = 0; i < game.players.length; i++) {
            if (i < 3) {
              game.friend.push(game.players[i]);
            } else {
              game.enemy.push(game.players[i]);
            }
          }
          game.friendZhu = game.players[1];
          game.enemyZhu = game.players[4];
          for (var i = 0; i < 3; i++) {
            game.friend[i].side = _status.color;
            game.enemy[i].side = !_status.color;
            if (game.friendZhu == game.friend[i]) {
              game.friend[i].identity = "zhu";
              game.friend[i].setIdentity(_status.color + "Zhu");
            } else {
              game.friend[i].identity = "zhong";
              game.friend[i].setIdentity(_status.color + "Zhong");
            }
            if (game.enemyZhu == game.enemy[i]) {
              game.enemy[i].identity = "zhu";
              game.enemy[i].setIdentity(!_status.color + "Zhu");
            } else {
              game.enemy[i].identity = "zhong";
              game.enemy[i].setIdentity(!_status.color + "Zhong");
            }
            game.friend[i].init(event.friendlist[i]);
            game.enemy[i].init(event.enemylist[i]);
            game.friend[i].node.identity.dataset.color = get.translation(_status.color + "Color");
            game.enemy[i].node.identity.dataset.color = get.translation(!_status.color + "Color");
          }
          if (!game.friendZhu.isInitFilter("noZhuHp")) {
            game.friendZhu.maxHp++;
            game.friendZhu.hp++;
            game.friendZhu.update();
          }
          if (!game.enemyZhu.isInitFilter("noZhuHp")) {
            game.enemyZhu.maxHp++;
            game.enemyZhu.hp++;
            game.enemyZhu.update();
          }
          game.onSwapControl();
        });
      },
      chooseCharacter: function() {
        var next = game.createEvent("chooseCharacter");
        next.showConfig = true;
        next.setContent(function() {
          "step 0";
          if (lib.config.continue_name_versus) {
            _status.friend = lib.config.continue_name_versus.friend;
            _status.enemy = lib.config.continue_name_versus.enemy;
            _status.color = lib.config.continue_name_versus.color;
            game.additionaldead = [];
            event.goto(1);
            game.saveConfig("continue_name_versus");
            lib.init.onfree();
            return;
          }
          event.check = function() {
            this.dialog.classList.add("fullwidth");
            this.dialog.classList.add("fullheight");
            this.dialog.classList.add("noslide");
            for (var i2 = 0; i2 < this.dialog.buttons.length; i2++) {
              this.dialog.buttons[i2].style.opacity = 1;
            }
            this.dialog.add("\u9009\u9879");
            this.dialog.versus_zhu = this.dialog.add(ui.create.switcher("versus_zhu", lib.storage.zhu)).querySelector(".toggle");
            this.dialog.versus_main_zhu = this.dialog.add(ui.create.switcher("versus_main_zhu", lib.storage.main_zhu)).querySelector(".toggle");
            if (lib.storage.zhu) {
              this.dialog.versus_main_zhu.parentNode.classList.remove("disabled");
            } else {
              this.dialog.versus_main_zhu.parentNode.classList.add("disabled");
            }
            this.dialog.versus_noreplace_end = this.dialog.add(ui.create.switcher("versus_noreplace_end", lib.storage.noreplace_end)).querySelector(".toggle");
            this.dialog.versus_assign_enemy = this.dialog.add(ui.create.switcher("versus_assign_enemy", lib.storage.assign_enemy)).querySelector(".toggle");
            this.dialog.versus_single_control = this.dialog.add(ui.create.switcher("versus_single_control", lib.storage.single_control)).querySelector(".toggle");
            this.dialog.versus_first_less = this.dialog.add(ui.create.switcher("versus_first_less", get.config("first_less"))).querySelector(".toggle");
            this.dialog.versus_reward = this.dialog.add(ui.create.switcher("versus_reward", [0, 1, 2, 3, 4], lib.storage.versus_reward)).querySelector(".toggle");
            this.dialog.versus_punish = this.dialog.add(ui.create.switcher("versus_punish", ["\u5F03\u724C", "\u65E0", "\u6478\u724C"], lib.storage.versus_punish)).querySelector(".toggle");
            this.dialog.versus_seat_order = this.dialog.add(ui.create.switcher("seat_order", ["\u5BF9\u9635", "\u4EA4\u53C9", "\u968F\u673A"], lib.storage.seat_order)).querySelector(".toggle");
            this.dialog.versus_number = this.dialog.add(ui.create.switcher("versus_number", [1, 2, 3], lib.storage.number)).querySelector(".toggle");
            this.dialog.replace_number = this.dialog.add(ui.create.switcher("replace_number", [0, 1, 2, 3, 5, 7, 9, 17], lib.storage.replace_number)).querySelector(".toggle");
            this.dialog.choice = this.dialog.add(ui.create.switcher("choice", [12, 16, 20, 24, 40, "\u221E"], lib.storage.choice)).querySelector(".toggle");
          };
          event.confirm = function() {
            var dialog2 = event.dialog;
            var num2 = lib.storage.number + lib.storage.replace_number;
            _status.friend.splice(num2);
            _status.enemy.splice(num2);
            dialog2.close();
            if (ui.confirm) {
              ui.confirm.close();
            }
            game.resume();
          };
          ui.control.style.transition = "all 0s";
          if (get.is.phoneLayout()) {
            ui.control.style.top = "calc(100% - 80px)";
          } else if (game.layout == "newlayout") {
            ui.control.style.top = "calc(100% - 30px)";
          } else {
            ui.control.style.top = "calc(100% - 70px)";
          }
          _status.friend = [];
          _status.enemy = [];
          game.additionaldead = [];
          _status.color = Math.random() < 0.5;
          var i, list = [];
          for (i in lib.character) {
            if (lib.filter.characterDisabled(i)) {
              continue;
            }
            list.push(i);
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
          };
          var sortByGroup = function(a, b) {
            var del = groupSort(a) - groupSort(b);
            if (del != 0) {
              return del;
            }
            if (a.indexOf("_") != -1) {
              a = a.slice(a.indexOf("_") + 1);
            }
            if (b.indexOf("_") != -1) {
              b = b.slice(b.indexOf("_") + 1);
            }
            return a > b ? 1 : -1;
          };
          if (lib.storage.choice == "\u221E") {
            list.sort(sortByGroup);
          } else {
            list.randomSort();
          }
          _status.list = list;
          var choice = lib.storage.choice == "\u221E" ? list.length : lib.storage.choice;
          event.dialog = ui.create.dialog("\u9009\u62E9\u89D2\u8272", [list.slice(0, choice), "character"]);
          event.dialog.classList.add("fixed");
          event.check();
          ui.create.cheat = function() {
            _status.createControl = event.fill;
            ui.cheat = ui.create.control("\u66F4\u6362", function() {
              if (_status.choosefinished) {
                return;
              }
              if (lib.storage.choice == "\u221E") {
                list.sort(sortByGroup);
              } else {
                list.randomSort();
              }
              _status.friend.length = 0;
              _status.enemy.length = 0;
              var choice2 = lib.storage.choice == "\u221E" ? list.length : lib.storage.choice;
              ui.dialog.content.firstChild.innerHTML = "\u9009\u62E9\u89D2\u8272";
              var buttons = ui.create.div(".buttons");
              var node = _status.event.dialog.buttons[0].parentNode;
              _status.event.dialog.buttons = ui.create.buttons(list.slice(0, choice2), "character", buttons);
              _status.event.dialog.content.insertBefore(buttons, node);
              buttons.addTempClass("start");
              node.remove();
            });
            delete _status.createControl;
          };
          if (!ui.cheat && get.config("change_choice")) {
            ui.create.cheat();
          }
          if (lib.config.test_game) {
            setTimeout(function() {
              event.switchToAuto();
            }, 500);
          }
          event.switchToAuto = function() {
            delete _status.choosefinished;
            event.fill.close();
            var buttons = _status.event.dialog.buttons.slice(0);
            buttons.randomSort();
            for (var i2 = 0; i2 < buttons.length; i2++) {
              if (buttons[i2].classList.contains("glow") || buttons[i2].classList.contains("selectedx")) {
                buttons.splice(i2, 1);
                i2--;
              }
            }
            var dialog2 = _status.event.dialog;
            var max = dialog2.versus_number.link + dialog2.replace_number.link;
            for (var i2 = 0; i2 < buttons.length; i2++) {
              if (_status.friend.length < max) {
                _status.friend.push(buttons[i2].link);
              } else if (_status.enemy.length < max) {
                _status.enemy.push(buttons[i2].link);
              } else {
                break;
              }
            }
            _status.friend.splice(max);
            _status.enemy.splice(max);
            dialog2.close();
            if (ui.confirm) {
              ui.confirm.close();
            }
            game.resume();
          };
          event.fill = ui.create.control("\u8865\u5168", event.switchToAuto);
          event.custom.replace.button = function(button) {
            if (_status.choose_enemy) {
              if (button.classList.contains("glow") || button.classList.contains("selectedx") || _status.choosefinished) {
                return;
              }
              _status.choose_enemy = false;
              if (!_status.color) {
                button.classList.add("selectedx");
              } else {
                button.classList.add("glow");
              }
              _status.enemy.push(button.link);
              var buttons = _status.event.dialog.buttons.slice(0);
              for (var i2 = 0; i2 < buttons.length; i2++) {
                if (buttons[i2].classList.contains("glow") || buttons[i2].classList.contains("selectedx")) {
                  buttons.splice(i2, 1);
                  i2--;
                }
              }
            } else {
              if (button.classList.contains("glow") || button.classList.contains("selectedx") || _status.choosefinished) {
                return;
              }
              if (_status.color) {
                button.classList.add("selectedx");
              } else {
                button.classList.add("glow");
              }
              _status.friend.push(button.link);
              var buttons = _status.event.dialog.buttons.slice(0);
              for (var i2 = 0; i2 < buttons.length; i2++) {
                if (buttons[i2].classList.contains("glow") || buttons[i2].classList.contains("selectedx")) {
                  buttons.splice(i2, 1);
                  i2--;
                }
              }
              if (lib.storage.assign_enemy) {
                _status.choose_enemy = true;
              } else {
                var button2 = buttons[Math.floor(Math.random() * buttons.length)];
                if (_status.color) {
                  button2.classList.add("glow");
                } else {
                  button2.classList.add("selectedx");
                }
                _status.enemy.push(button2.link);
                _status.event.dialog.content.firstChild.innerHTML = "\u5BF9\u65B9\u9009\u62E9\u4E86" + get.translation(button2.link);
              }
            }
          };
          event.custom.add.window = function() {
            var dialog2 = _status.event.dialog;
            if (_status.friend.length == _status.enemy.length && _status.friend.length >= dialog2.versus_number.link + dialog2.replace_number.link) {
              event.fill.firstChild.innerHTML = "\u5F00\u59CB";
              _status.choosefinished = true;
              if (ui.cheat) {
                ui.cheat.close();
                delete ui.cheat;
              }
            }
            game.save("zhu", dialog2.versus_zhu.link);
            if (lib.storage.zhu) {
              dialog2.versus_main_zhu.parentNode.classList.remove("disabled");
            } else {
              dialog2.versus_main_zhu.parentNode.classList.add("disabled");
            }
            game.save("main_zhu", dialog2.versus_main_zhu.link);
            game.save("assign_enemy", dialog2.versus_assign_enemy.link);
            game.save("seat_order", dialog2.versus_seat_order.link);
            game.save("noreplace_end", dialog2.versus_noreplace_end.link);
            game.save("single_control", dialog2.versus_single_control.link);
            switch (lib.storage.seat_order) {
              case "\u4EA4\u53C9":
                lib.storage.cross_seat = true;
                lib.storage.random_seat = false;
                break;
              case "\u968F\u673A":
                lib.storage.cross_seat = false;
                lib.storage.random_seat = true;
                break;
              default:
                lib.storage.cross_seat = false;
                lib.storage.random_seat = false;
            }
            game.saveConfig("first_less", dialog2.versus_first_less.link, true);
            game.save("number", dialog2.versus_number.link);
            game.save("versus_reward", dialog2.versus_reward.link);
            game.save("versus_punish", dialog2.versus_punish.link);
            game.save("replace_number", dialog2.replace_number.link);
            game.save("choice", dialog2.choice.link);
            var count, i2;
            if (dialog2.buttons.length > lib.storage.choice) {
              count = dialog2.buttons.length - lib.storage.choice;
              var removed = [];
              for (i2 = dialog2.buttons.length - 1; i2 >= 0 && count > 0; i2--) {
                if (dialog2.buttons[i2].classList.contains("target") == false && dialog2.buttons[i2].classList.contains("glow") == false) {
                  dialog2.buttons[i2].remove();
                  _status.list.remove(dialog2.buttons[i2].link);
                  removed.push(dialog2.buttons[i2].link);
                  dialog2.buttons.splice(i2, 1);
                  count--;
                }
              }
              for (i2 = 0; i2 < removed.length; i2++) {
                _status.list.splice(lib.storage.choice, 0, removed[i2]);
              }
            } else if (dialog2.buttons.length < lib.storage.choice || lib.storage.choice == "\u221E") {
              var list2 = _status.list;
              var choice2 = lib.storage.choice == "\u221E" ? list2.length : lib.storage.choice;
              var buttons = dialog2.querySelector(".buttons");
              var button;
              for (i2 = dialog2.buttons.length; i2 < choice2; i2++) {
                button = ui.create.button(list2[i2], "character", buttons).addTempClass("zoom");
                dialog2.buttons.push(button);
                button.style.opacity = 1;
              }
            }
          };
          game.pause();
          lib.init.onfree();
          "step 1";
          _status.friendBackup = _status.friend.slice(0);
          _status.enemyBackup = _status.enemy.slice(0);
          _status.friendDied = [];
          _status.enemyDied = [];
          _status.totalCount = _status.friend.length;
          _status.coinCoeff = get.coinCoeff(_status.friend);
          ui.wuxie.show();
          ui.control.style.display = "none";
          setTimeout(function() {
            ui.control.style.top = "";
            ui.control.style.display = "";
            ui.control.style.transition = "";
          }, 500);
          if (ui.cheat) {
            ui.cheat.close();
            delete ui.cheat;
          }
          delete _status.list;
          var num = lib.storage.number;
          ui.create.players(num * 2);
          for (var i = 0; i < game.players.length; i++) {
            game.players[i].getId();
            game.players[i].node.action.innerHTML = "\u884C\u52A8";
          }
          if (lib.storage.single_control && game.players.length >= 4) {
            ui.arena.setNumber(parseInt(ui.arena.dataset.number) + 1);
            for (var i = 0; i < game.players.length; i++) {
              game.players[i].dataset.position = parseInt(game.players[i].dataset.position) + 1;
            }
            game.singleHandcard = true;
            ui.arena.classList.add("single-handcard");
            ui.window.classList.add("single-handcard");
            ui.fakeme = ui.create.div(".fakeme.avatar");
          }
          _status.prepareArena = true;
          ui.create.me();
          if (ui.fakeme) {
            ui.me.appendChild(ui.fakeme);
          }
          var position, i;
          if (lib.storage.zhu && lib.storage.only_zhu) {
            position = Math.ceil(num / 2) - 1;
          } else {
            position = Math.floor(Math.random() * num);
          }
          game.friend = [];
          game.enemy = [];
          if (lib.storage.random_seat) {
            var players = game.players.slice(0);
            game.friend.push(game.me);
            players.remove(game.me);
            for (i = 0; i < num - 1; i++) {
              game.friend.push(players.randomRemove());
            }
            for (i = 0; i < num; i++) {
              game.enemy.push(players.randomRemove());
            }
          } else {
            for (var i in lib.skill) {
              if (lib.skill[i].seatRelated === true) {
                lib.skill[i] = {};
                if (lib.translate[i + "_info"]) {
                  lib.translate[i + "_info"] = "\u6B64\u6A21\u5F0F\u4E0B\u4E0D\u53EF\u7528";
                }
              }
            }
            if (lib.storage.cross_seat) {
              for (i = 0; i < game.players.length; i++) {
                if (i % 2 == 0) {
                  game.friend.push(game.players[i]);
                } else {
                  game.enemy.push(game.players[i]);
                }
              }
            } else {
              for (i = 0; i < position; i++) {
                game.friend.push(game.players[i - position + num * 2]);
              }
              for (i = position; i < num; i++) {
                game.friend.push(game.players[i - position]);
              }
              for (i = 0; i < num; i++) {
                game.enemy.push(game.players[num - position + i]);
              }
            }
          }
          if (position == Math.ceil(num / 2) - 1 && lib.storage.zhu || lib.storage.zhu && lib.storage.single_control) {
            var dialog = ui.create.dialog("\u6309\u987A\u5E8F\u9009\u62E9\u51FA\u573A\u89D2\u8272", [_status.friend, "character"]);
            game.me.chooseButton(dialog, num, true);
          }
          if (lib.storage.random_seat && lib.storage.zhu) {
            if (lib.storage.only_zhu) {
              game.friendZhu = game.me;
            } else {
              game.friendZhu = game.friend.randomGet();
            }
            game.enemyZhu = game.enemy.randomGet();
          }
          for (i = 0; i < num; i++) {
            game.friend[i].side = _status.color;
            game.enemy[i].side = !_status.color;
            if (lib.storage.random_seat && lib.storage.zhu) {
              if (game.friendZhu == game.friend[i]) {
                game.friend[i].identity = "zhu";
                game.friend[i].setIdentity(_status.color + "Zhu");
              } else {
                game.friend[i].identity = "zhong";
                game.friend[i].setIdentity(_status.color + "Zhong");
              }
              if (game.enemyZhu == game.enemy[i]) {
                game.enemy[i].identity = "zhu";
                game.enemy[i].setIdentity(!_status.color + "Zhu");
              } else {
                game.enemy[i].identity = "zhong";
                game.enemy[i].setIdentity(!_status.color + "Zhong");
              }
            } else {
              if (game.me == game.friend[i] && lib.storage.zhu) {
                game.friend[i].identity = "zhu";
                game.friend[i].setIdentity(_status.color + "Zhu");
                game.friendZhu = game.friend[i];
              } else {
                game.friend[i].identity = "zhong";
                game.friend[i].setIdentity(_status.color + "Zhong");
              }
              if (lib.storage.zhu && get.distance(game.enemy[i], game.me, "pure") == num) {
                game.enemy[i].identity = "zhu";
                game.enemy[i].setIdentity(!_status.color + "Zhu");
                game.enemyZhu = game.enemy[i];
              } else {
                game.enemy[i].identity = "zhong";
                game.enemy[i].setIdentity(!_status.color + "Zhong");
              }
            }
            game.friend[i].node.identity.dataset.color = get.translation(_status.color + "Color");
            game.enemy[i].node.identity.dataset.color = get.translation(!_status.color + "Color");
          }
          if (lib.storage.zhu && !game.enemyZhu) {
            game.enemy[0].identity = "zhu";
            game.enemy[0].setIdentity(!_status.color + "Zhu");
            game.enemyZhu = game.enemy[0];
          }
          "step 2";
          var num = lib.storage.number;
          if (result && result.buttons) {
            var list = [];
            for (i = 0; i < result.buttons.length; i++) {
              list.push(result.buttons[i].link);
              _status.friend.remove(result.buttons[i].link);
            }
            _status.friend = list.concat(_status.friend);
          }
          for (i = 0; i < num; i++) {
            game.friend[i].init(_status.friend[i]);
            game.enemy[i].init(_status.enemy[i]);
            game.friend[i].node.identity.dataset.color = get.translation(_status.color + "Color");
            game.enemy[i].node.identity.dataset.color = get.translation(!_status.color + "Color");
          }
          if (lib.storage.zhu && lib.storage.main_zhu) {
            if (!game.friendZhu.isInitFilter("noZhuHp")) {
              game.friendZhu.maxHp++;
              game.friendZhu.hp++;
              game.friendZhu.update();
            }
            if (!game.enemyZhu.isInitFilter("noZhuHp")) {
              game.enemyZhu.maxHp++;
              game.enemyZhu.hp++;
              game.enemyZhu.update();
            }
          }
          _status.friend.splice(0, num);
          _status.enemy.splice(0, num);
          if (lib.storage.single_control && game.players.length >= 4) {
            game.onSwapControl();
          }
        });
      },
      chooseCharacterOL: function() {
        switch (lib.configOL.versus_mode) {
          case "1v1":
            game.chooseCharacterOL1();
            break;
          case "2v2":
            game.chooseCharacterOL2();
            break;
          case "3v3":
            game.chooseCharacterOL3();
            break;
          case "4v4":
            game.chooseCharacterOL4();
            break;
          case "guandu":
            game.chooseCharacterOLGuandu();
            break;
        }
      },
      chooseCharacterOLGuandu: function() {
        var next = game.createEvent("chooseCharacter");
        next.setContent(function() {
          "step 0";
          var list = [
            ["zhu", "ezhu", "ezhong", "zhong", "ezhong", "zhong", "zhong", "ezhong"],
            ["zhu", "ezhong", "zhong", "ezhu", "ezhong", "zhong", "ezhong", "zhong"],
            ["zhu", "ezhong", "zhong", "ezhong", "zhong", "ezhong", "zhong", "ezhu"],
            ["zhu", "ezhu", "zhong", "ezhong", "zhong", "ezhong", "zhong", "ezhong"],
            ["zhu", "ezhong", "zhong", "ezhong", "zhong", "ezhu", "zhong", "ezhong"]
          ].randomGet();
          var side = true;
          var num = Math.floor(Math.random() * 8);
          list = list.splice(8 - num).concat(list);
          for (var i = 0; i < 8; i++) {
            if (list[i][0] == "e") {
              game.players[i].side = side;
              game.players[i].identity = list[i].slice(1);
            } else {
              game.players[i].side = !side;
              game.players[i].identity = list[i];
            }
            if (game.players[i].identity == "zhu") {
              game[game.players[i].side + "Zhu"] = game.players[i];
              game.players[i].isZhu = true;
            }
            game.players[i].setIdentity(game.players[i].identity);
            game.players[i].node.identity.dataset.color = get.translation(game.players[i].side + "Color");
            game.players[i].getId();
          }
          var side = true;
          var map = {};
          var num = Math.floor(Math.random() * 8);
          list = list.splice(8 - num).concat(list);
          for (var i = 0; i < 8; i++) {
            if (list[i][0] == "e") {
              game.players[i].side = side;
              game.players[i].identity = list[i].slice(1);
            } else {
              game.players[i].side = !side;
              game.players[i].identity = list[i];
            }
            map[game.players[i].playerid] = [game.players[i].side, game.players[i].identity];
          }
          var evt_list = [
            ["huoshaowuchao", "chunyuqiong"],
            ["liangcaokuifa", "sp_xuyou"],
            ["zhanyanliangzhuwenchou", "jsp_guanyu"],
            ["shishengshibai", "re_guojia"],
            ["xutuhuanjin", "yj_jushou"],
            ["liangjunxiangchi", "yj_jushou"],
            ["jianshoudaiyuan", "tianfeng"],
            ["yiruoshengqiang", "re_caocao"],
            ["shichongerjiao", "sp_xuyou"]
          ].randomGet();
          var evt = evt_list[0], character = evt_list[1];
          game.addGlobalSkill(evt);
          var func = function(map2, evt2, character2) {
            for (var i2 in map2) {
              var player2 = lib.playerOL[i2];
              if (player2) {
                player2.side = map2[i2][0];
                player2.identity = map2[i2][1];
                player2.setIdentity();
                player2.node.identity.dataset.color = get.translation(player2.side + "Color");
                if (player2.identity == "zhu") {
                  game[player2.side + "Zhu"] = player2;
                  player2.isZhu = true;
                }
              }
            }
            ui.arena.classList.add("choose-character");
            if (evt2 == "shishengshibai") {
              ui.guanduInfo = get.is.phoneLayout() ? ui.create.div(".touchinfo.left", ui.window) : ui.create.div(ui.gameinfo);
              ui.guanduInfo.innerHTML = "\u5341\u80DC\u5341\u8D25\uFF080\uFF09";
            }
            const showGuanduEvent = function(evt3, character3) {
              if (ui["GuanduEvent_" + evt3]) {
                return;
              }
              ui["GuanduEvent_" + evt3] = ui.create.system(get.translation(evt3), null, true);
              lib.setPopped(
                ui["GuanduEvent_" + evt3],
                function() {
                  var uiintro = ui.create.dialog("hidden");
                  uiintro.add(get.translation(evt3));
                  uiintro.add('<div class="text center">' + get.translation(evt3 + "_info") + "</div>");
                  var ul = uiintro.querySelector("ul");
                  if (ul) {
                    ul.style.width = "180px";
                  }
                  uiintro.add(ui.create.div(".placeholder"));
                  return uiintro;
                },
                250
              );
            };
            for (const i3 in lib.playerOL) {
              const target2 = lib.playerOL[i3];
              if (target2 == game.me) {
                showGuanduEvent(evt2, character2);
              } else if (target2.isOnline2()) {
                target2.send(showGuanduEvent, evt2, character2);
              }
            }
            if (lib.config.background_speak) {
              game.playAudio("skill", evt2);
            }
            var dialog = ui.create.dialog("\u672C\u5C40\u7279\u6B8A\u4E8B\u4EF6\uFF1A" + get.translation(evt2));
            dialog.addText(get.translation(evt2 + "_info"), false);
            dialog.add([[character2], "character"]);
            setTimeout(function() {
              dialog.close();
            }, 5e3);
          };
          game.broadcastAll(func, map, evt, character);
          _status.firstAct = game.falseZhu;
          game.delay(0, 5e3);
          "step 1";
          game.falseZhu.chooseButtonOL(
            [
              [game.falseZhu, ["\u8BF7\u9009\u62E9\u6B66\u5C06", [["caocao"], "characterx"]], true],
              [game.trueZhu, ["\u8BF7\u9009\u62E9\u6B66\u5C06", [["re_yuanshao"], "characterx"]], true]
            ],
            function(player2, result2) {
              if (game.online || player2 == game.me) {
                player2.init(result2.links[0]);
              }
            }
          );
          "step 2";
          game.broadcastAll(function(result2) {
            for (var i2 in result2) {
              if (!lib.playerOL[i2].name) {
                lib.playerOL[i2].init(result2[i2].links[0]);
              }
              lib.playerOL[i2].hp++;
              lib.playerOL[i2].maxHp++;
              lib.playerOL[i2].update();
            }
          }, result);
          "step 3";
          event.falseList = ["xiahouyuan", "litong", "zangba", "manchong", "xunyu", "guojia", "zhangliao", "xuhuang", "caohong", "jsp_guanyu", "hanhaoshihuan", "caoren", "yujin", "liuye", "chengyu", "xunyou", "zhangxiu", "sp_jiaxu"].filter(function(name) {
            if (lib.characterReplace[name]) {
              let goon = false;
              for (let i2 of lib.characterReplace[name]) {
                if (lib.character[i2]) {
                  lib.character[i2][1] = "wei";
                  goon = true;
                }
              }
              return goon;
            } else if (lib.character[name]) {
              lib.character[name][1] = "wei";
              return true;
            }
            return false;
          });
          event.trueList = ["xinping", "hanmeng", "gaogan", "yuantanyuanshang", "lvkuanglvxiang", "xinpi", "xunchen", "sp_ol_zhanghe", "chenlin", "jsp_liubei", "yj_jushou", "guotufengji", "gaolan", "xuyou", "tianfeng", "chunyuqiong", "shenpei"].filter(function(name) {
            if (lib.characterReplace[name]) {
              let goon = false;
              for (let i2 of lib.characterReplace[name]) {
                if (lib.character[i2]) {
                  lib.character[i2][1] = "qun";
                  goon = true;
                }
              }
              return goon;
            } else if (lib.character[name]) {
              lib.character[name][1] = "qun";
              return true;
            }
            return false;
          });
          game.broadcast(
            function(list1, list2) {
              for (let name of list1) {
                if (lib.characterReplace[name]) {
                  for (let i2 of lib.characterReplace[name]) {
                    if (lib.character[i2]) {
                      lib.character[i2][1] = "wei";
                    }
                  }
                } else if (lib.character[name]) {
                  lib.character[name][1] = "wei";
                }
              }
              for (let name of list2) {
                if (lib.characterReplace[name]) {
                  for (let i2 of lib.characterReplace[name]) {
                    if (lib.character[i2]) {
                      lib.character[i2][1] = "qun";
                    }
                  }
                } else if (lib.character[name]) {
                  lib.character[name][1] = "qun";
                }
              }
            },
            event.falseList,
            event.trueList
          );
          event.map = {};
          var list = [];
          game.countPlayer(function(current) {
            if (current.identity == "zhong") {
              var choice = event[current.side + "List"].randomRemove(2);
              event.map[current.playerid] = choice;
              list.push([current, ["\u8BF7\u9009\u62E9\u6B66\u5C06", [choice, "characterx"]], true]);
            }
          });
          game.me.chooseButtonOL(list, function(player2, result2) {
            if (game.online || player2 == game.me) {
              player2.init(result2.links[0]);
            }
          });
          "step 4";
          for (var i in result) {
            if (result[i] == "ai") {
              result[i] = event.map[i].randomRemove(1)[0];
            } else {
              result[i] = result[i].links[0];
            }
          }
          game.broadcastAll(function(result2) {
            for (var i2 in result2) {
              if (!lib.playerOL[i2].name) {
                lib.playerOL[i2].init(result2[i2]);
              }
            }
            setTimeout(function() {
              ui.arena.classList.remove("choose-character");
            }, 500);
          }, result);
        });
      },
      chooseCharacterGuandu: function() {
        var next = game.createEvent("chooseCharacter");
        next.setContent(function() {
          "step 0";
          lib.init.onfree();
          ui.arena.classList.add("choose-character");
          const side = game.me.side.toString();
          event.friendSide = side;
          event.enemySide = side == "true" ? "false" : "true";
          event.zhuList = [["caocao"], ["re_yuanshao"]];
          event.falseList = ["xiahouyuan", "litong", "zangba", "manchong", "xunyu", "guojia", "zhangliao", "xuhuang", "caohong", "jsp_guanyu", "hanhaoshihuan", "caoren", "yujin", "liuye", "chengyu", "xunyou", "zhangxiu", "sp_jiaxu"].filter(function(name) {
            if (lib.characterReplace[name]) {
              let goon = false;
              for (let i of lib.characterReplace[name]) {
                if (lib.character[i]) {
                  lib.character[i][1] = "wei";
                  goon = true;
                }
              }
              return goon;
            } else if (lib.character[name]) {
              lib.character[name][1] = "wei";
              return true;
            }
            return false;
          });
          event.trueList = ["xinping", "hanmeng", "gaogan", "yuantanyuanshang", "lvkuanglvxiang", "xinpi", "xunchen", "sp_ol_zhanghe", "chenlin", "jsp_liubei", "yj_jushou", "guotufengji", "gaolan", "xuyou", "tianfeng", "chunyuqiong", "shenpei"].filter(function(name) {
            if (lib.characterReplace[name]) {
              let goon = false;
              for (let i of lib.characterReplace[name]) {
                if (lib.character[i]) {
                  lib.character[i][1] = "qun";
                  goon = true;
                }
              }
              return goon;
            } else if (lib.character[name]) {
              lib.character[name][1] = "qun";
              return true;
            }
            return false;
          });
          "step 1";
          game[event.enemySide + "Zhu"].chooseButton(["\u8BF7\u9009\u62E9\u4F60\u7684\u6B66\u5C06\u724C", [event.zhuList[event.enemySide == "true" ? 1 : 0], "characterx"]], true);
          "step 2";
          game[event.enemySide + "Zhu"].init(result.links[0]);
          game[event.enemySide + "Zhu"].maxHp++;
          game[event.enemySide + "Zhu"].hp++;
          game[event.enemySide + "Zhu"].update();
          "step 3";
          game.countPlayer((current) => {
            if (current.side.toString() == event.enemySide && current.identity == "zhong") {
              let choice = event[event.enemySide + "List"].randomRemove(2)[0];
              if (lib.characterReplace[choice]) {
                choice = lib.characterReplace[choice].randomGet();
              }
              current.init(choice);
            }
          });
          "step 4";
          var evt_list = [
            ["huoshaowuchao", "chunyuqiong"],
            ["liangcaokuifa", "sp_xuyou"],
            ["zhanyanliangzhuwenchou", "jsp_guanyu"],
            ["shishengshibai", "re_guojia"],
            ["xutuhuanjin", "yj_jushou"],
            ["liangjunxiangchi", "yj_jushou"],
            ["jianshoudaiyuan", "tianfeng"],
            ["yiruoshengqiang", "re_caocao"],
            ["shichongerjiao", "sp_xuyou"]
          ].randomGet();
          var evt = evt_list[0], character = evt_list[1];
          game.addGlobalSkill(evt);
          const showGuanduEvent = function(evt2) {
            if (ui["GuanduEvent_" + evt2]) {
              return;
            }
            ui["GuanduEvent_" + evt2] = ui.create.system(get.translation(evt2), null, true);
            lib.setPopped(
              ui["GuanduEvent_" + evt2],
              function() {
                var uiintro = ui.create.dialog("hidden");
                uiintro.add(get.translation(evt2));
                uiintro.add('<div class="text center">' + get.translation(evt2 + "_info") + "</div>");
                var ul = uiintro.querySelector("ul");
                if (ul) {
                  ul.style.width = "180px";
                }
                uiintro.add(ui.create.div(".placeholder"));
                return uiintro;
              },
              250
            );
          };
          showGuanduEvent(evt);
          game.broadcastAll(function(evt2) {
            if (lib.config.background_speak) {
              game.playAudio("skill", evt2);
            }
            if (evt2 == "shishengshibai") {
              ui.guanduInfo = get.is.phoneLayout() ? ui.create.div(".touchinfo.left", ui.window) : ui.create.div(ui.gameinfo);
              ui.guanduInfo.innerHTML = "\u5341\u80DC\u5341\u8D25\uFF080\uFF09";
            }
          }, evt);
          game.me.chooseControl("ok").set("dialog", ["###\u672C\u5C40\u7279\u6B8A\u4E8B\u4EF6\uFF1A" + get.translation(evt) + "###" + get.translation(evt + "_info"), [[character], "character"]]);
          "step 5";
          game[event.friendSide + "Zhu"].chooseButton(["\u8BF7\u9009\u62E9\u4F60\u7684\u6B66\u5C06\u724C", [event.zhuList[event.friendSide == "true" ? 1 : 0], "characterx"]], true);
          "step 6";
          if (game[event.friendSide + "Zhu"] == game.me) {
            game[event.friendSide + "Zhu"].init(result.links[0]);
            game[event.friendSide + "Zhu"].maxHp++;
            game[event.friendSide + "Zhu"].hp++;
            game[event.friendSide + "Zhu"].update();
          } else {
            event.zhuChoice = result.links[0];
          }
          "step 7";
          if (game.me.identity != "zhu") {
            event.choose_me = true;
            game.me.chooseButton(["\u8BF7\u9009\u62E9\u4F60\u7684\u6B66\u5C06\u724C", [event[event.friendSide + "List"].randomRemove(2), "characterx"]], true);
          }
          "step 8";
          if (event.choose_me) {
            game.me.init(result.links[0]);
          }
          game.countPlayer(function(current) {
            if (current != game.me && current.side.toString() == event.friendSide) {
              if (current.identity == "zhong") {
                let choice = event[event.friendSide + "List"].randomRemove(2)[0];
                if (lib.characterReplace[choice]) {
                  choice = lib.characterReplace[choice].randomGet();
                }
                current.init(choice);
              } else {
                current.init(event.zhuChoice);
                current.maxHp++;
                current.hp++;
                current.update();
              }
            }
          });
          "step 9";
          setTimeout(function() {
            ui.arena.classList.remove("choose-character");
          }, 500);
        });
      },
      chooseCharacterOL4: function() {
        var next = game.createEvent("chooseCharacter");
        next.setContent(function() {
          "step 0";
          var list = [
            ["zhong", "ezhong", "ezhong", "zhong", "zhong", "ezhong", "ezhong", "zhong"],
            ["zhong", "ezhong", "zhong", "ezhong", "ezhong", "zhong", "ezhong", "zhong"],
            ["zhong", "ezhong", "ezhong", "zhong", "ezhong", "zhong", "zhong", "ezhong"],
            ["zhong", "ezhong", "zhong", "ezhong", "zhong", "ezhong", "zhong", "ezhong"],
            ["zhong", "ezhong", "ezhong", "zhong", "ezhong", "zhong", "ezhong", "zhong"]
          ].randomGet();
          var rand1 = Math.floor(Math.random() * 4);
          var rand2 = Math.floor(Math.random() * 4);
          for (var i = 0; i < list.length; i++) {
            if (list[i] == "zhong") {
              if (rand1 == 0) {
                list[i] = "zhu";
              }
              rand1--;
            } else {
              if (rand2 == 0) {
                list[i] = "ezhu";
              }
              rand2--;
            }
          }
          var side = Math.random() < 0.5;
          var map = {};
          var num = Math.floor(Math.random() * 8);
          list = list.splice(8 - num).concat(list);
          _status.firstAct = game.players[num];
          event.current = _status.firstAct.next;
          for (var i = 0; i < 8; i++) {
            if (list[i][0] == "e") {
              game.players[i].side = side;
              game.players[i].identity = list[i].slice(1);
            } else {
              game.players[i].side = !side;
              game.players[i].identity = list[i];
            }
            map[game.players[i].playerid] = [game.players[i].side, game.players[i].identity];
          }
          if (_status.firstAct.side) {
            for (var i = 0; i < game.players.length; i++) {
              game.players[i].side = !game.players[i].side;
              map[game.players[i].playerid] = [game.players[i].side, game.players[i].identity];
            }
          }
          game.broadcastAll(function(current) {
            for (var i2 = 0; i2 < game.players.length; i2++) {
              game.players[i2].node.name_seat = ui.create.div(".name.name_seat", get.verticalStr(lib.translate["unknown" + get.distance(current, game.players[i2], "absolute")]), game.players[i2]);
              game.players[i2].node.name_seat.style.opacity = 1;
            }
          }, _status.firstAct);
          var filterChoice = function(name) {
            if (!lib.choiceFour.includes(name)) {
              return true;
            }
            if (lib.characterPack.refresh && lib.characterPack.refresh[name]) {
              if (!lib.configOL.characterPack.includes("refresh")) {
                return true;
              }
              return false;
            }
            if (lib.characterPack.standard && lib.characterPack.standard[name]) {
              if (!lib.configOL.characterPack.includes("standard")) {
                return true;
              }
              if (lib.configOL.characterPack.includes("refresh") && lib.characterPack.refresh["re_" + name]) {
                return true;
              }
              return false;
            }
            if (lib.characterPack.shenhua && lib.characterPack.shenhua[name]) {
              if (!lib.configOL.characterPack.includes("shenhua")) {
                return true;
              }
              return false;
            }
            if (lib.characterPack.sp && lib.characterPack.sp[name]) {
              if (!lib.configOL.characterPack.includes("sp")) {
                return true;
              }
              return false;
            }
            if (lib.characterPack.yijiang && lib.characterPack.yijiang[name]) {
              if (!lib.configOL.characterPack.includes("yijiang")) {
                return true;
              }
              return false;
            }
            return true;
          };
          event.flipassign = true;
          event.videoId = lib.status.videoId++;
          var func = function(filter, id, selected, map2, choiceFour) {
            lib.choiceFour = choiceFour;
            var dialog = ui.create.characterDialog("heightset", filter, "expandall").open();
            dialog.videoId = id;
            for (var i2 in map2) {
              var player2 = lib.playerOL[i2];
              if (player2) {
                player2.side = map2[i2][0];
                player2.identity = map2[i2][1];
                player2.setIdentity();
                player2.node.identity.dataset.color = get.translation(player2.side + "Color");
                if (player2.identity == "zhu") {
                  game[player2.side + "Zhu"] = player2;
                  player2.isZhu = true;
                }
              }
            }
            ui.arena.classList.add("choose-character");
          };
          event.map = map;
          event.selected = [];
          game.broadcastAll(func, filterChoice, event.videoId, event.selected, map, lib.choiceFour);
          _status.onreconnect = [func, filterChoice, event.videoId, event.selected, map, lib.choiceFour];
          "step 1";
          game.broadcastAll(function(player2) {
            player2.classList.add("selectedx");
          }, event.current);
          event.current.chooseButton(true).set("filterButton", function(button) {
            return !_status.event.selected.includes(button.link);
          }).set("ai", function(button) {
            if (_status.event.player.identity == "zhu") {
              if (Math.random() < 0.8) {
                var info = lib.character[button.link];
                if (!info || !info.isZhugong) {
                  return 0;
                }
              }
            }
            var seed = _status.event.seed;
            var rank = get.rank(button.link, true);
            if (seed > 0.4) {
              return rank >= 6 ? Math.random() : -Math.random();
            } else if (seed > 0.1) {
              return rank >= 4 && rank < 6 ? Math.random() : -Math.random();
            } else {
              return rank < 4 ? Math.random() : -Math.random();
            }
          }).set("selected", _status.event.selected).set("dialog", event.videoId).set("seed", Math.random());
          "step 2";
          event.selected.push(result.links[0]);
          game.broadcastAll(
            function(player2, name, zhu) {
              player2.classList.remove("selectedx");
              player2.init(name);
              if (player2.node.name_seat) {
                player2.node.name_seat.remove();
              }
            },
            event.current,
            result.links[0]
          );
          if (event.current.identity == "zhu") {
            if (!event.current.isInitFilter("noZhuHp")) {
              event.current.maxHp++;
              event.current.hp++;
              event.current.update();
            }
          }
          event.current.classList.remove("selectedx");
          for (var i = 0; i < game.players.length; i++) {
            if (!game.players[i].name1) {
              break;
            }
          }
          if (i < game.players.length) {
            var side = event.current.side;
            event.current = _status.firstAct.next;
            if (event.flipassign) {
              for (var iwhile = 0; iwhile < 8; iwhile++) {
                event.current = event.current.next;
                if (event.current.side != side && !event.current.name1) {
                  break;
                }
              }
            } else {
              for (var iwhile = 0; iwhile < 8; iwhile++) {
                event.current = event.current.previous;
                if (event.current.side == side && !event.current.name1) {
                  break;
                }
              }
            }
            event.flipassign = !event.flipassign;
            event.goto(1);
          }
          "step 3";
          _status.onreconnect = [
            function() {
              for (var i2 = 0; i2 < game.players.length; i2++) {
                var player2 = game.players[i2];
                if (player2.identity == "zhu") {
                  game[player2.side + "Zhu"] = player2;
                  player2.isZhu = true;
                }
              }
            }
          ];
          game.broadcastAll(function(id) {
            var dialog = get.idDialog(id);
            if (dialog) {
              dialog.close();
            }
            setTimeout(function() {
              ui.arena.classList.remove("choose-character");
            }, 500);
          }, event.videoId);
        });
      },
      chooseCharacterOL3: function() {
        var next = game.createEvent("chooseCharacterOL");
        next.setContent(function() {
          "step 0";
          game.additionaldead = [];
          game.broadcastAll(
            function(ref, bool) {
              ui.arena.classList.add("choose-character");
              for (var i2 = 0; i2 < 6; i2++) {
                ref.side = bool;
                ref = ref.next;
                bool = !bool;
              }
              for (var i2 = 0; i2 < game.players.length; i2++) {
                if (game.players[i2].side == game.me.side) {
                  game.players[i2].node.identity.firstChild.innerHTML = "\u53CB";
                } else {
                  game.players[i2].node.identity.firstChild.innerHTML = "\u654C";
                }
                game.players[i2].node.identity.dataset.color = game.players[i2].side + "zhu";
              }
            },
            game.players[0],
            Math.random() < 0.5
          );
          if (game.me.side == void 0) {
            game.me.side = game.players[0].side;
          }
          _status.onreconnect = [
            function() {
              var players = game.players.concat(game.dead);
              for (var i2 = 0; i2 < players.length; i2++) {
                if (players[i2].side == game.me.side) {
                  players[i2].node.identity.firstChild.innerHTML = "\u53CB";
                } else {
                  players[i2].node.identity.firstChild.innerHTML = "\u654C";
                }
              }
            }
          ];
          var list = get.charactersOL();
          var choose = [];
          event.list = list;
          for (var i = 0; i < game.players.length; i++) {
            choose.push([game.players[i], ["\u9009\u62E9\u51FA\u573A\u548C\u5907\u7528\u6B66\u5C06", [list.randomRemove(5), "character"]], 2, true]);
          }
          game.me.chooseButtonOL(choose, function(player2, result2) {
            if (game.online || player2 == game.me) {
              player2.init(result2.links[0]);
            }
          });
          "step 1";
          for (var i in result) {
            if (result[i] == "ai") {
              result[i] = event.list.randomRemove(2);
            } else {
              result[i] = result[i].links;
            }
          }
          game.broadcastAll(
            function(result2, func1, func2) {
              setTimeout(function() {
                ui.arena.classList.remove("choose-character");
              }, 500);
              _status.friendDied = [];
              _status.enemyDied = [];
              _status.friend = [];
              _status.enemy = [];
              _status.enemyCount = ui.create.system("\u6740\u654C: " + get.cnNumber(0, true), null, true);
              _status.friendCount = ui.create.system("\u9635\u4EA1: " + get.cnNumber(0, true), null, true);
              lib.setPopped(_status.friendCount, func1);
              lib.setPopped(_status.enemyCount, func2);
              for (var i2 in result2) {
                if (!lib.playerOL[i2].name1) {
                  lib.playerOL[i2].init(result2[i2][0]);
                }
                if (lib.playerOL[i2].side == game.me.side) {
                  _status.friend.push(result2[i2][1]);
                } else {
                  _status.enemy.push(result2[i2][1]);
                }
              }
            },
            result,
            game.versusHoverFriend,
            game.versusHoverEnemy
          );
          _status.onreconnect = [
            function(list1, list2, list3, list4, side, func1, func2) {
              if (side != game.me.side) {
                var tmp;
                tmp = list1;
                list1 = list2;
                list2 = tmp;
                tmp = list3;
                list3 = list4;
                list4 = tmp;
              }
              _status.friendDied = list1;
              _status.enemyDied = list2;
              _status.friend = list3;
              _status.enemy = list4;
              _status.enemyCount = ui.create.system("\u6740\u654C: " + get.cnNumber(_status.enemyDied.length, true), null, true);
              _status.friendCount = ui.create.system("\u9635\u4EA1: " + get.cnNumber(_status.friendDied.length, true), null, true);
              lib.setPopped(_status.friendCount, func1);
              lib.setPopped(_status.enemyCount, func2);
              for (var i2 = 0; i2 < game.players.length; i2++) {
                if (game.players[i2].side == game.me.side) {
                  game.players[i2].node.identity.firstChild.innerHTML = "\u53CB";
                } else {
                  game.players[i2].node.identity.firstChild.innerHTML = "\u654C";
                }
              }
            },
            _status.friendDied,
            _status.enemyDied,
            _status.friend,
            _status.enemy,
            game.me.side,
            game.versusHoverFriend,
            game.versusHoverEnemy
          ];
        });
      },
      chooseCharacterOL2: function() {
        var next = game.createEvent("chooseCharacterOL");
        next.setContent(function() {
          "step 0";
          var ref = game.players[0];
          var bool = Math.random() < 0.5;
          var bool2 = Math.random() < 0.5;
          ref.side = bool;
          ref.next.side = bool2;
          ref.next.next.side = !bool;
          ref.previous.side = !bool2;
          var firstChoose = game.players.randomGet();
          if (firstChoose.next.side == firstChoose.side) {
            firstChoose = firstChoose.next;
          }
          _status.firstAct = firstChoose;
          for (var i = 0; i < 4; i++) {
            firstChoose.node.name.innerHTML = get.verticalStr(get.cnNumber(i + 1, true) + "\u53F7\u4F4D");
            firstChoose = firstChoose.next;
          }
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side == game.me.side) {
              game.players[i].node.identity.firstChild.innerHTML = "\u53CB";
            } else {
              game.players[i].node.identity.firstChild.innerHTML = "\u654C";
            }
            game.players[i].node.identity.dataset.color = game.players[i].side + "zhu";
          }
          ui.arena.classList.add("choose-character");
          game.broadcast(
            function(ref2, bool3, bool22, firstChoose2) {
              ref2.side = bool3;
              ref2.next.side = bool22;
              ref2.next.next.side = !bool3;
              ref2.previous.side = !bool22;
              for (var i2 = 0; i2 < 4; i2++) {
                firstChoose2.node.name.innerHTML = get.verticalStr(get.cnNumber(i2 + 1, true) + "\u53F7\u4F4D");
                firstChoose2 = firstChoose2.next;
              }
              for (var i2 = 0; i2 < game.players.length; i2++) {
                if (game.players[i2].side == game.me.side) {
                  game.players[i2].node.identity.firstChild.innerHTML = "\u53CB";
                } else {
                  game.players[i2].node.identity.firstChild.innerHTML = "\u654C";
                }
                game.players[i2].node.identity.dataset.color = game.players[i2].side + "zhu";
              }
              ui.arena.classList.add("choose-character");
            },
            ref,
            bool,
            bool2,
            _status.firstAct
          );
          _status.onreconnect = [
            function() {
              var players = game.players.concat(game.dead);
              for (var i2 = 0; i2 < players.length; i2++) {
                if (players[i2].side == game.me.side) {
                  players[i2].node.identity.firstChild.innerHTML = "\u53CB";
                } else {
                  players[i2].node.identity.firstChild.innerHTML = "\u654C";
                }
              }
            }
          ];
          var list = [];
          var libCharacter = {};
          var list4 = [];
          for (var i = 0; i < lib.configOL.characterPack.length; i++) {
            var pack = lib.characterPack[lib.configOL.characterPack[i]];
            for (var j in pack) {
              if (lib.connectBanned.includes(j)) {
                continue;
              }
              if (lib.character[j]) {
                libCharacter[j] = pack[j];
              }
            }
          }
          for (i in lib.characterReplace) {
            var ix = lib.characterReplace[i];
            for (var j = 0; j < ix.length; j++) {
              if (!libCharacter[ix[j]] || lib.filter.characterDisabled(ix[j], libCharacter)) {
                ix.splice(j--, 1);
              }
            }
            if (ix.length) {
              list.push(i);
              list4.addArray(ix);
            }
          }
          game.broadcast(function(list2) {
            for (var i2 in lib.characterReplace) {
              var ix2 = lib.characterReplace[i2];
              for (var j2 = 0; j2 < ix2.length; j2++) {
                if (!list2.includes(ix2[j2])) {
                  ix2.splice(j2--, 1);
                }
              }
            }
          }, list4);
          for (i in libCharacter) {
            if (list4.includes(i) || lib.filter.characterDisabled(i, libCharacter)) {
              continue;
            }
            list.push(i);
            list4.push(i);
          }
          var choose = {};
          event.list = list;
          _status.characterlist = list4;
          for (var i = 0; i < game.players.length; i++) {
            choose[game.players[i].playerid] = list.randomRemove(6);
          }
          game._characterChoice = choose;
          event._choiceMap = {};
          event.videoId = lib.status.videoId++;
          game.broadcastAll(
            function(id, choice) {
              game._characterChoice = choice;
              game._characterDialogID = id;
              var dialog = ui.create.dialog("\u8BF7\u9009\u62E9\u6B66\u5C06");
              dialog.videoId = id;
              var players, friends;
              var player2 = game.me;
              for (var i2 in choice) {
                var current = lib.playerOL[i2];
                if (current == player2) {
                  players = choice[i2];
                } else if (current.side == player2.side) {
                  friends = choice[i2];
                }
              }
              dialog.addText("\u4F60\u7684\u9009\u5C06\u6846");
              var buttons = ui.create.div(".buttons", dialog.content);
              dialog.players = ui.create.buttons(players, "characterx", buttons);
              dialog.buttons = dialog.buttons.concat(dialog.players);
              dialog.addText("\u961F\u53CB\u7684\u9009\u5C06\u6846\uFF08\u70B9\u51FB\u53EF\u4E3A\u5176\u63A8\u8350\u6B66\u5C06\uFF09");
              buttons = ui.create.div(".buttons", dialog.content);
              dialog.friends = ui.create.buttons(friends, "characterx", buttons);
              dialog.buttons = dialog.buttons.concat(dialog.friends);
            },
            event.videoId,
            choose
          );
          var send = function() {
            var next2 = game.me.chooseButton([1, 2], true);
            next2.set("dialog", game._characterDialogID);
            next2.set("callback", function(player2, result3) {
              player2.init(result3.links[0], null, null, false);
              var button = game._playerChoice;
              button.classList.remove("glow2");
              button.classList.add("selected");
              delete game._playerChoice;
            });
            next2.set("ai", function(button) {
              if (ui.selected.buttons.length) {
                return 0;
              }
              var dialog = get.idDialog(game._characterDialogID);
              if (dialog.friends && dialog.friends.includes(button)) {
                return 0;
              }
              if (dialog.classList.contains("glow2")) {
                return 1 + Math.random();
              }
              return 0.5 + Math.random();
            });
            next2.set("custom", {
              replace: {
                button: function(button) {
                  var dialog = get.idDialog(game._characterDialogID);
                  var origin = button._link, choice = button.link;
                  if (dialog.players.includes(button)) {
                    if (!button.classList.contains("selected")) {
                      button.classList.add("selected");
                      ui.selected.buttons.add(button);
                      game._playerChoice = button;
                      for (var other of dialog.players) {
                        if (other != button && other.classList.contains("selected")) {
                          other.classList.remove("selected");
                          ui.selected.buttons.remove(other);
                        }
                      }
                    }
                    game.check();
                  } else {
                    if (game._friendConfirmed) {
                      return;
                    }
                    if (button == dialog._recommending) {
                      return;
                    }
                    dialog._recommending = button;
                    button.classList.add("glow2");
                    for (var other of dialog.friends) {
                      if (other != button && other.classList.contains("glow2")) {
                        other.classList.remove("glow2");
                      }
                    }
                    if (dialog.delay) {
                      return;
                    }
                    if (game.online) {
                      game.send("tempResult", origin);
                    } else {
                      game.me.tempUnwait(origin);
                    }
                    dialog.delay = setTimeout(function() {
                      delete dialog.delay;
                      if (game._friendConfirmed) {
                        return;
                      }
                      var recommend = dialog._recommending._link;
                      if (recommend != origin) {
                        if (game.online) {
                          game.send("tempResult", recommend);
                        } else {
                          game.me.tempUnwait(recommend);
                        }
                      }
                    }, 500);
                  }
                }
              },
              add: {}
            });
            if (game.online) {
              game.resume();
            }
          };
          event.recommend = function(player2, choice) {
            if (player2.name1 || game._characterDialogID == void 0) {
              return;
            }
            var dialog = get.idDialog(game._characterDialogID);
            if (dialog) {
              for (var button of dialog.players) {
                if (button._link == choice) {
                  button.classList.add("glow2");
                } else if (button.classList.contains("glow2")) {
                  button.classList.remove("glow2");
                }
              }
            }
          };
          event.confirm = function(player2, choice) {
            if (!player2.name1) {
              player2.init(choice, null, null, false);
            }
            game._friendConfirmed = true;
            if (game._characterDialogID == void 0) {
              return;
            }
            var dialog = get.idDialog(game._characterDialogID);
            if (!dialog) {
              return;
            }
            for (var button of dialog.friends) {
              button.classList.remove("glow2");
              if (button.link == choice || lib.characterReplace[button._link] && lib.characterReplace[button._link].includes(choice)) {
                button.classList.add("selected");
              }
            }
          };
          var sendback = function(result3, player2) {
            var type2 = typeof result3;
            var friend = game.findPlayer(function(current) {
              return current != player2 && current.side == player2.side;
            });
            if (type2 == "string") {
              if (friend == game.me) {
                event.recommend(friend, result3);
              } else if (friend.isOnline()) {
                friend.send(event.recommend, friend, result3);
              } else {
                friend._aiChoice = result3;
              }
            } else if (result3 && type2 == "object") {
              var choice = result3.links[0];
              event._choiceMap[player2.playerid] = choice;
              if (friend == game.me) {
                event.confirm(player2, choice);
              } else if (friend.isOnline()) {
                friend.send(event.confirm, player2, choice);
              }
            }
          };
          event.sendback = sendback;
          event.ai_targets = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isOnline()) {
              event.withol = true;
              game.players[i].send(send);
              game.players[i].wait(sendback);
            } else if (game.players[i] == game.me) {
              event.withme = true;
              send();
              game.me.wait(sendback);
            } else {
              event.ai_targets.push(game.players[i]);
              game.players[i].showTimer();
            }
          }
          if (event.ai_targets.length) {
            event.ai_targets.randomSort();
            setTimeout(function() {
              event.interval = setInterval(function() {
                var target3 = event.ai_targets.shift();
                var list2 = game._characterChoice[target3.playerid];
                var choice;
                if (target3._aiChoice && list2.includes(target3._aiChoice)) {
                  choice = target3._aiChoice;
                } else {
                  choice = list2.randomGet();
                }
                if (lib.characterReplace[choice]) {
                  choice = lib.characterReplace[choice].randomGet();
                }
                event.sendback(
                  {
                    result: bool,
                    links: [choice]
                  },
                  target3
                );
                target3.hideTimer();
                if (!event.ai_targets.length) {
                  clearInterval(event.interval);
                  if (event.withai) {
                    game.resume();
                  }
                }
              }, 1e3);
            }, 6e3);
          }
          "step 1";
          if (event.withme) {
            game.me.unwait(result2);
          }
          "step 2";
          if (event.withol && !event.resultOL) {
            game.pause();
          }
          "step 3";
          if (event.ai_targets.length > 0) {
            event.withai = true;
            game.pause();
          }
          "step 4";
          game.broadcastAll(function(id) {
            var dialog = get.idDialog(id);
            if (dialog) {
              dialog.close();
              clearInterval(dialog.delay);
            }
          }, event.videoId);
          var result2 = event._choiceMap;
          for (var i in lib.playerOL) {
            if (!lib.character[result2[i]]) {
              result2[i] = game._characterChoice[i].randomGet();
            }
            _status.characterlist.remove(result2[i]);
            if (!lib.playerOL[i].name1) {
              lib.playerOL[i].init(result2[i]);
            }
            lib.playerOL[i].update();
          }
          game.broadcast(function(result3) {
            for (var i2 in result3) {
              if (!lib.playerOL[i2].name1) {
                lib.playerOL[i2].init(result3[i2]);
                lib.playerOL[i2].update();
              }
            }
            setTimeout(function() {
              ui.arena.classList.remove("choose-character");
            }, 500);
          }, result2);
          setTimeout(function() {
            ui.arena.classList.remove("choose-character");
          }, 500);
          if (lib.configOL.olfeiyang_four) {
            var target2 = _status.firstAct.previous;
            if (target2.isIn()) {
              target2.addSkill("olfeiyang");
            }
          }
          game.addGlobalSkill("versus_viewHandcard");
        });
      },
      chooseCharacterOL1: function() {
        var next = game.createEvent("chooseCharacterOL");
        next.setContent(function() {
          "step 0";
          game.removeCard("shengdong");
          game.additionaldead = [];
          var list = get.charactersOL();
          list = list.randomGets(parseInt(lib.configOL.choice_num));
          list.remove("huatuo");
          list.remove("sunquan");
          event.videoId = lib.status.videoId++;
          if (Math.random() < 0.5) {
            event.choosing = game.players[0];
          } else {
            event.choosing = game.players[1];
          }
          var createDialog = function(list2, id, list1, list22) {
            var dialog = ui.create.dialog("\u9009\u62E9\u89D2\u8272", [list2, "character"]);
            dialog.classList.add("fullwidth");
            dialog.classList.add("fullheight");
            dialog.classList.add("noslide");
            dialog.classList.add("fixed");
            dialog.videoId = id;
            if (list22 && list22) {
              ui.arena.classList.add("playerhidden");
              for (var i = 0; i < dialog.buttons.length; i++) {
                var button = dialog.buttons[i];
                if (list1.includes(button.link)) {
                  button.classList.add("selectedx");
                } else if (list22.includes(button.link)) {
                  button.classList.add("glow");
                }
              }
            } else {
              if (list1 != game.me) {
                dialog.content.firstChild.innerHTML = "\u7B49\u5F85\u5BF9\u624B\u9009\u62E9";
              }
            }
          };
          game.broadcastAll(createDialog, list, event.videoId, event.choosing);
          game.players[0].storage.versuslist = [];
          game.players[1].storage.versuslist = [];
          event.selected = [];
          _status.firstChoose = event.choosing;
          event.num = (parseInt(lib.configOL.replace_number) + 1) * 2;
          _status.onreconnect = [createDialog, list, event.videoId, _status.firstChoose.storage.versuslist, _status.firstChoose.next.storage.versuslist];
          game.broadcastAll(function(player2) {
            player2.setIdentity("truezhu");
            player2.next.setIdentity("falsezhu");
          }, _status.firstChoose);
          "step 1";
          var next2 = event.choosing.chooseButton(event.videoId, 1, true);
          next2.set("filterButton", function(button) {
            if (_status.event.selected.includes(button.link)) {
              return false;
            }
            return true;
          });
          next2.set("selected", event.selected);
          next2.set("ai", function() {
            return Math.random();
          });
          "step 2";
          event.choosing.storage.versuslist.push(result.links[0]);
          game.broadcastAll(
            function(link, choosing, first, id) {
              var dialog = get.idDialog(id);
              if (dialog) {
                if (choosing == game.me) {
                  choosing = "\u4F60";
                } else {
                  choosing = "\u5BF9\u624B";
                }
                dialog.content.firstChild.innerHTML = choosing + "\u9009\u62E9\u4E86" + get.translation(link);
                for (var i = 0; i < dialog.buttons.length; i++) {
                  if (dialog.buttons[i].link == link) {
                    if (first) {
                      dialog.buttons[i].classList.add("selectedx");
                    } else {
                      dialog.buttons[i].classList.add("glow");
                    }
                  }
                }
              }
            },
            result.links[0],
            event.choosing,
            event.choosing == _status.firstChoose,
            event.videoId
          );
          event.selected.push(result.links[0]);
          event.choosing = event.choosing.next;
          event.num--;
          if (event.num) {
            event.goto(1);
          }
          "step 3";
          game.delay(2);
          "step 4";
          game.broadcastAll(function(id) {
            ui.arena.classList.remove("playerhidden");
            var dialog = get.idDialog(id);
            if (dialog) {
              dialog.close();
            }
          }, event.videoId);
          _status.friendDied = [];
          _status.enemyDied = [];
          _status.friend = game.players[0].storage.versuslist;
          _status.enemy = game.players[1].storage.versuslist;
          delete game.players[0].storage.versuslist;
          delete game.players[1].versuslist;
          _status.enemyCount = ui.create.system("\u6740\u654C: " + get.cnNumber(0, true), null, true);
          _status.friendCount = ui.create.system("\u9635\u4EA1: " + get.cnNumber(0, true), null, true);
          lib.setPopped(_status.friendCount, game.versusHoverFriend);
          lib.setPopped(_status.enemyCount, game.versusHoverEnemy);
          game.me.side = true;
          game.players[0].side = true;
          game.players[1].side = false;
          var func = function(list1, list2, list3, list4, func1, func2, playerid) {
            if (game.me.playerid == playerid) {
              game.me.side = true;
              game.me.next.side = false;
            } else {
              game.me.side = false;
              game.me.next.side = true;
            }
            if (game.me.side) {
              _status.enemyDied = list1;
              _status.friendDied = list2;
              _status.enemy = list3;
              _status.friend = list4;
            } else {
              _status.friendDied = list1;
              _status.enemyDied = list2;
              _status.friend = list3;
              _status.enemy = list4;
            }
            _status.enemyCount = ui.create.system("\u6740\u654C: " + get.cnNumber(_status.enemyDied.length, true), null, true);
            _status.friendCount = ui.create.system("\u9635\u4EA1: " + get.cnNumber(_status.friendDied.length, true), null, true);
            lib.setPopped(_status.friendCount, func1);
            lib.setPopped(_status.enemyCount, func2);
          };
          _status.onreconnect = [func, _status.enemyDied, _status.friendDied, _status.enemy, _status.friend, game.versusHoverFriend, game.versusHoverEnemy, game.players[0].playerid];
          game.broadcast(func, _status.enemyDied, _status.friendDied, _status.enemy, _status.friend, game.versusHoverFriend, game.versusHoverEnemy, game.players[0].playerid);
          var list = [
            [game.players[0], ["\u9009\u62E9\u51FA\u573A\u89D2\u8272", [_status.friend, "character"]]],
            [game.players[1], ["\u9009\u62E9\u51FA\u573A\u89D2\u8272", [_status.enemy, "character"]]]
          ];
          game.me.chooseButtonOL(list, function(player2, result3) {
            if (game.online || player2 == game.me) {
              player2.init(result3.links[0]);
            }
          });
          "step 5";
          var result1;
          var friend = result[game.players[0].playerid];
          if (friend && friend.links && friend.links.length) {
            result1 = friend.links[0];
          } else {
            result1 = _status.friend.randomGet();
          }
          var result2;
          var enemy = result[game.players[1].playerid];
          if (enemy && enemy.links && enemy.links.length) {
            result2 = enemy.links[0];
          } else {
            result2 = _status.enemy.randomGet();
          }
          if (!game.players[0].name1) {
            game.players[0].init(result1);
          }
          if (!game.players[1].name1) {
            game.players[1].init(result2);
          }
          _status.friend.remove(result1);
          _status.enemy.remove(result2);
          game.broadcast(
            function(result12, result22) {
              if (game.me.side) {
                if (!game.me.name1) {
                  game.me.init(result12);
                }
                if (!game.me.next.name1) {
                  game.me.next.init(result22);
                }
                _status.friend.remove(result12);
                _status.enemy.remove(result22);
              } else {
                if (!game.me.name1) {
                  game.me.init(result22);
                }
                if (!game.me.next.name1) {
                  game.me.next.init(result12);
                }
                _status.friend.remove(result22);
                _status.enemy.remove(result12);
              }
            },
            result1,
            result2
          );
        });
      },
      phaseLoopThree: function(player2) {
        _status.isRoundFilter = function(event2) {
          return event2._isThreeRound === true;
        };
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
              if (!game.players.some((current) => current.classList.contains("acted"))) {
                phase._isThreeRound = true;
              }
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
            if (player3.identity != "zhu") {
              for (let i = 0; i < game.players.length; i++) {
                if (game.players[i].side == player3.side && game.players[i].identity != "zhu" && game.players[i] != player3 && !game.players[i].classList.contains("acted")) {
                  event2.player = game.players[i];
                  lib.onphase.forEach((i2) => i2());
                  const phase = event2.player.phase();
                  if (!game.players.some((current) => current.classList.contains("acted"))) {
                    phase._isThreeRound = true;
                  }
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
              const rand = Math.random();
              const next2 = target2.chooseTarget("\u9009\u62E9\u884C\u52A8\u7684\u89D2\u8272", true, function(card2, player4, target22) {
                return target22.side == target2.side && !target22.classList.contains("acted");
              });
              next2._triggered = null;
              next2.includeOut = true;
              next2.ai = function(target22) {
                let num = 0;
                if (target22.countCards("j")) {
                  num -= 5;
                }
                if (target22.identity != "zhu") {
                  for (let i = 0; i < game.players.length; i++) {
                    if (game.players[i].identity != "zhu" && game.players[i] != target22 && game.players[i].side == target22.side && game.players[i].countCards("j")) {
                      num -= 2;
                    }
                  }
                }
                if (rand < 1 / 3) {
                  num += 1 / (target22.hp + 1);
                } else if (rand < 2 / 3) {
                  num += target22.countCards("h") / 5;
                }
                return num;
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
      versusPhaseLoop: function(player2) {
        const next = game.createEvent("phaseLoop");
        next.player = player2;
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
              if (lib.storage.zhu) {
                player3.classList.add("acted");
              }
              await phase;
            }
            await event2.trigger("phaseOver");
          },
          async (event2, trigger2, player3) => {
            if (lib.storage.zhu) {
              _status.currentSide = !_status.currentSide;
              _status.round++;
              if (_status.round >= 2 * Math.max(game.friend.length, game.enemy.length)) {
                _status.round = 0;
                for (let i = 0; i < game.players.length; i++) {
                  game.players[i].classList.remove("acted");
                }
                delete _status.roundStart;
              }
              let list = _status.currentSide == game.me.side ? game.friend.slice(0) : game.enemy.slice(0);
              for (let i = 0; i < list.length; i++) {
                if (list[i].classList.contains("acted") || list[i].isOut()) {
                  list.splice(i, 1);
                  i--;
                }
              }
              if (list.length == 0) {
                event2.redo();
              } else if (list.length == 1 || game.me != game.friendZhu && !lib.storage.single_control || _status.currentSide != game.me.side) {
                list.sort(function(a, b) {
                  if (a.countCards("j") > b.countCards("j")) {
                    return 1;
                  }
                  return a.hp - b.hp;
                });
                event2.player = list[0];
                event2.goto(0);
              } else {
                const result2 = await game.me.chooseTarget("\u9009\u62E9\u8981\u884C\u52A8\u7684\u89D2\u8272", true, function(card2, player4, target2) {
                  return target2.classList.contains("acted") == false && target2.side == game.me.side;
                }).set("includeOut", true).forResult();
                event2.player = result2.targets[0];
                event2.goto(0);
              }
            } else {
              event2.player = event2.player.next;
              event2.goto(0);
            }
          }
        ]);
      },
      phaseLoopJiange: function() {
        const next = game.createEvent("phaseLoop");
        next.num = 0;
        next.player = _status.actlist[0];
        next.setContent(async (event2, trigger2, player2) => {
          while (true) {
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
                  game.log();
                  await event2.trigger("roundEnd");
                }
              }
              event2.next.push(phase);
              await phase;
            }
            await event2.trigger("phaseOver");
            let findNext = (current) => {
              const index = _status.actlist.indexOf(current);
              return _status.actlist[(index + 1) % _status.actlist.length];
            };
            event2.player = findNext(event2.player);
          }
        });
      },
      replacePlayerOL: function(player2) {
        var next = game.createEvent("replacePlayer", false, _status.event.getParent());
        next.source = player2;
        next.setContent("replacePlayerOL");
      },
      replacePlayer: function(player2) {
        var next = game.createEvent("replacePlayer", false, _status.event.getParent());
        next.source = player2;
        next.setContent("replacePlayer");
      },
      replacePlayerTwo: function(player2, character) {
        var next = game.createEvent("replacePlayerTwo", false, _status.event.getParent());
        next.source = player2;
        next.character = character;
        next.setContent("replacePlayerTwo");
      },
      versusClickToSwap: function(e) {
        if (_status.dragged) {
          return;
        }
        if (this.link == game.me) {
          if (!this.classList.contains("buttonclick")) {
            this.addTempClass("buttonclick");
          }
        } else if (_status.event.player == game.me && !_status.auto) {
          game.me.popup("\u8BF7\u7A0D\u540E\u518D\u6362\u4EBA");
          e.stopPropagation();
        } else {
          game.modeSwapPlayer(this.link);
        }
      },
      versusHoverEnemy: function() {
        var uiintro = ui.create.dialog("hidden");
        if (_status.enemyDied.length) {
          uiintro.add("\u5DF2\u9635\u4EA1");
          uiintro.add([_status.enemyDied, "character"]);
        }
        uiintro.add("\u672A\u4E0A\u573A");
        if (_status.enemy.length) {
          uiintro.add([_status.enemy, "character"]);
        } else {
          uiintro.add("\uFF08\u65E0\uFF09");
        }
        return uiintro;
      },
      versusHoverFriend: function() {
        var uiintro = ui.create.dialog("hidden");
        if (_status.friendDied.length) {
          uiintro.add("\u5DF2\u9635\u4EA1");
          uiintro.add([_status.friendDied, "character"]);
        }
        uiintro.add("\u672A\u4E0A\u573A");
        if (_status.friend.length) {
          uiintro.add([_status.friend, "character"]);
        } else {
          uiintro.add("\uFF08\u65E0\uFF09");
        }
        return uiintro;
      },
      versusHoverHandcards: function() {
        var uiintro = ui.create.dialog("hidden");
        var added = false;
        for (var i = 0; i < game.players.length; i++) {
          if (game.players[i].name && game.players[i].side == game.me.side && game.players[i] != game.me) {
            added = true;
            uiintro.add(get.translation(game.players[i]));
            var cards2 = game.players[i].getCards("h");
            if (cards2.length) {
              uiintro.addSmall(cards2, true);
            } else {
              uiintro.add("\uFF08\u65E0\uFF09");
            }
          }
        }
        if (added) {
          return uiintro;
        }
      },
      versusCheckEnemy: function() {
        _status.clicked = true;
        if (ui.intro) {
          ui.intro.close();
          if (ui.intro.source == "versusCheckEnemy") {
            delete ui.intro;
            ui.control.show();
            game.resume2();
            return;
          }
        }
        game.pause2();
        ui.control.hide();
        ui.intro = ui.create.dialog();
        ui.intro.source = "versusCheckEnemy";
        if (_status.enemyDied.length) {
          ui.intro.add("\u5DF2\u9635\u4EA1");
          ui.intro.add([_status.enemyDied, "character"]);
        }
        ui.intro.add("\u672A\u4E0A\u573A");
        if (_status.enemy.length) {
          ui.intro.add([_status.enemy, "character"]);
        } else {
          ui.intro.add("\uFF08\u65E0\uFF09");
        }
      },
      versusCheckFriend: function() {
        _status.clicked = true;
        if (ui.intro) {
          ui.intro.close();
          if (ui.intro.source == "versusCheckFriend") {
            delete ui.intro;
            ui.control.show();
            game.resume2();
            return;
          }
        }
        game.pause2();
        ui.control.hide();
        ui.intro = ui.create.dialog();
        ui.intro.source = "versusCheckFriend";
        if (_status.friendDied.length) {
          ui.intro.add("\u5DF2\u9635\u4EA1");
          ui.intro.add([_status.friendDied, "character"]);
        }
        ui.intro.add("\u672A\u4E0A\u573A");
        if (_status.friend.length) {
          ui.intro.add([_status.friend, "character"]);
        } else {
          ui.intro.add("\uFF08\u65E0\uFF09");
        }
      },
      versusSwapPlayer: function() {
        if (ui.intro) {
          ui.intro.close();
          if (ui.intro.source == "versusSwapPlayer") {
            delete ui.intro;
            ui.control.show();
            game.resume2();
            return;
          }
        }
        if (_status.event.player == game.me && _status.paused || _status.paused2) {
          game.me.popup("\u8BF7\u7A0D\u540E\u518D\u6362\u4EBA");
        } else {
          _status.clicked = true;
          if (ui.intro) {
            ui.intro.close();
            if (ui.intro.source == this.parentNode) {
              delete ui.intro;
              ui.control.show();
              game.resume2();
              return;
            }
          }
          game.pause2();
          ui.control.hide();
          ui.intro = ui.create.dialog();
          ui.intro.source = "versusSwapPlayer";
          var players = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side == game.me.side && game.players[i] != game.me) {
              players.push(game.players[i]);
            }
          }
          ui.intro.add(players, true);
          var buttons = ui.intro.querySelectorAll(".button");
          for (var i = 0; i < buttons.length; i++) {
            buttons[i].addEventListener(lib.config.touchscreen ? "touchend" : "click", game.versusClickToSwap);
          }
        }
      },
      switchAutoreplace: function(e) {
        e.stopPropagation();
        this.classList.toggle("on");
        game.save("autoreplaceinnerhtml", this.classList.contains("on"));
      },
      onSwapControl: function() {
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
      },
      modeSwapPlayer: function(player2) {
        if (_status.mode == "three" || _status.mode == "standard" && lib.storage.single_control) {
          game.swapControl(player2);
          game.onSwapControl();
        } else {
          game.swapPlayer(player2);
        }
      },
      updateLineMe: function(opacity, player2) {
        if (!player2) {
          player2 = game.me;
        }
        ui.lineme.width = ui.window.offsetWidth;
        ui.lineme.height = ui.window.offsetHeight;
        var ctx = ui.linemectx;
        ctx.shadowBlur = 5;
        ctx.shadowColor = "rgba(0,0,0,0.3)";
        ctx.fillStyle = "white";
        if (typeof opacity != "number") {
          opacity = 0.5;
        }
        ctx.strokeStyle = "rgba(255,255,255," + opacity + ")";
        ctx.lineWidth = 3;
        ctx.setLineDash([8, 2]);
        ctx.beginPath();
        var startx, endx, pos;
        var endy = game.me.offsetHeight / 2 + game.me.offsetTop + ui.arena.offsetTop;
        var starty = ui.me.offsetTop + ui.arena.offsetTop + ui.me.offsetHeight / 2;
        if (game.me.offsetLeft + game.me.offsetWidth / 2 <= ui.arena.offsetWidth / 2) {
          startx = ui.me.offsetLeft + ui.arena.offsetLeft;
          endx = game.me.offsetLeft + ui.arena.offsetLeft;
          pos = -1;
        } else {
          startx = ui.me.offsetLeft + ui.arena.offsetLeft + ui.me.offsetWidth;
          endx = game.me.offsetWidth + game.me.offsetLeft + ui.arena.offsetLeft;
          pos = 1;
        }
        ctx.moveTo(startx, starty);
        startx += pos * ui.arena.offsetLeft / 2;
        ctx.quadraticCurveTo(startx, starty, startx, starty - (starty - endy) / 2);
        ctx.quadraticCurveTo(startx, endy, endx, endy);
        ctx.stroke();
      }
    },
    jiangeboss: Object.assign(
      new Proxy(
        {},
        {
          set(target2, prop, newValue) {
            return Reflect.set(target2, prop, get.convertedCharacter(newValue));
          }
        }
      ),
      {
        boss_liedixuande: {
          sex: "male",
          group: "shu",
          hp: 5,
          skills: ["boss_lingfeng", "boss_jizhen"],
          isJiangeBoss: true,
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "shu",
          names: "\u5218|\u5907"
        },
        boss_gongshenyueying: {
          sex: "female",
          group: "shu",
          hp: 4,
          skills: ["boss_gongshenjg", "boss_jingmiao", "boss_zhinang"],
          isJiangeBoss: true,
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "shu",
          names: "\u9EC4|\u6708\u82F1"
        },
        boss_tianhoukongming: {
          sex: "male",
          group: "shu",
          hp: 4,
          skills: ["boss_biantian", "bazhen"],
          isJiangeBoss: true,
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "shu",
          names: "\u8BF8\u845B|\u4EAE"
        },
        boss_yuhuoshiyuan: {
          sex: "male",
          group: "shu",
          hp: 4,
          skills: ["boss_yuhuojg", "boss_qiwu", "boss_tianyujg"],
          isJiangeBoss: true,
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "shu",
          names: "\u5E9E|\u7EDF"
        },
        boss_qiaokuijunyi: {
          sex: "male",
          group: "wei",
          hp: 4,
          skills: ["boss_huodi", "boss_jueji"],
          isJiangeBoss: true,
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "wei",
          names: "\u5F20|\u90C3"
        },
        boss_jiarenzidan: {
          sex: "male",
          group: "wei",
          hp: 5,
          skills: ["boss_chiying", "boss_jingfan"],
          isJiangeBoss: true,
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "wei",
          names: "\u66F9|\u771F"
        },
        boss_duanyuzhongda: {
          sex: "male",
          group: "wei",
          hp: 5,
          skills: ["boss_fanshi", "boss_xuanlei", "boss_skonghun"],
          isJiangeBoss: true,
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "wei",
          names: "\u53F8\u9A6C|\u61FF"
        },
        boss_juechenmiaocai: {
          sex: "male",
          group: "wei",
          hp: 5,
          skills: ["boss_chuanyun", "boss_leili", "boss_fengxing"],
          isJiangeBoss: true,
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "wei",
          names: "\u590F\u4FAF|\u6E0A"
        },
        boss_jileibaihu: {
          sex: "male",
          group: "shu",
          hp: 5,
          skills: ["boss_jiguan", "boss_zhenwei", "boss_benlei"],
          isJiangeMech: true,
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "shu",
          names: "null|null"
        },
        boss_yunpingqinglong: {
          sex: "male",
          group: "shu",
          hp: 5,
          skills: ["boss_jiguan", "boss_mojianjg"],
          isJiangeMech: true,
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "shu",
          names: "null|null"
        },
        boss_lingjiaxuanwu: {
          sex: "male",
          group: "shu",
          hp: 5,
          skills: ["boss_jiguan", "yizhong", "boss_lingyu"],
          isJiangeMech: true,
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "shu",
          names: "null|null"
        },
        boss_chiyuzhuque: {
          sex: "male",
          group: "shu",
          hp: 5,
          skills: ["boss_jiguan", "boss_yuhuojg", "boss_tianyun"],
          isJiangeMech: true,
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "shu",
          names: "null|null"
        },
        boss_fudibian: {
          sex: "male",
          group: "wei",
          hp: 5,
          skills: ["boss_jiguan", "boss_didongjg"],
          isJiangeMech: true,
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "wei",
          names: "null|null"
        },
        boss_tuntianchiwen: {
          sex: "male",
          group: "wei",
          hp: 5,
          skills: ["boss_jiguan", "boss_tanshi", "boss_tunshi"],
          isJiangeMech: true,
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "wei",
          names: "null|null"
        },
        boss_shihuosuanni: {
          sex: "male",
          group: "wei",
          hp: 5,
          skills: ["boss_jiguan", "boss_lianyujg"],
          isJiangeMech: true,
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "wei",
          names: "null|null"
        },
        boss_lieshiyazi: {
          sex: "male",
          group: "wei",
          hp: 5,
          skills: ["boss_jiguan", "boss_nailuo"],
          isJiangeMech: true,
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "wei",
          names: "null|null"
        },
        boss_kumuyuanrang: {
          sex: "male",
          group: "wei",
          hp: 5,
          skills: ["boss_bashi", "boss_danjing"],
          isJiangeBoss: true,
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "wei",
          names: "\u590F\u4FAF|\u60C7"
        },
        boss_baijiwenyuan: {
          sex: "male",
          group: "wei",
          hp: 5,
          skills: ["boss_jiaoxie"],
          isJiangeBoss: true,
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "wei",
          names: "\u5F20|\u8FBD"
        },
        boss_yihanyunchang: {
          sex: "male",
          group: "shu",
          hp: 5,
          skills: ["boss_xiaorui", "boss_huchen"],
          isJiangeBoss: true,
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "shu",
          names: "\u5173|\u7FBD"
        },
        boss_fuweizilong: {
          sex: "male",
          group: "shu",
          hp: 5,
          skills: ["boss_fengjian", "boss_keding"],
          isJiangeBoss: true,
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "shu",
          names: "\u8D75|\u4E91"
        },
        boss_weiwuyide: {
          sex: "male",
          group: "shu",
          hp: 4,
          skills: ["boss_mengwu", "boss_hupo", "boss_shuhun"],
          isJiangeBoss: true,
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "shu",
          names: "\u5F20|\u98DE"
        },
        boss_elaiziman: {
          sex: "male",
          group: "wei",
          hp: 5,
          skills: ["boss_yingji", "boss_zhene", "boss_weizhu"],
          isJiangeBoss: true,
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "wei",
          names: "\u5178|\u97E6"
        },
        boss_shenjianhansheng: {
          sex: "male",
          group: "shu",
          hp: 4,
          skills: ["boss_qixian", "boss_jinggong", "boss_beishi"],
          isJiangeBoss: true,
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "shu",
          names: "\u9EC4|\u5FE0"
        },
        boss_yiyongwenze: {
          sex: "male",
          group: "wei",
          hp: 4,
          skills: ["boss_hanjun", "boss_pigua", "boss_zhengji"],
          isJiangeBoss: true,
          isHiddenBoss: true,
          isBossAllowed: true,
          extraModeData: "wei",
          names: "\u4E8E|\u7981"
        }
      }
    ),
    cardsFour: [
      ["spade", 7, "sha"],
      ["spade", 8, "sha"],
      ["spade", 8, "sha"],
      ["spade", 9, "sha"],
      ["spade", 9, "sha"],
      ["spade", 10, "sha"],
      ["spade", 10, "sha"],
      ["club", 2, "sha"],
      ["club", 3, "sha"],
      ["club", 4, "sha"],
      ["club", 5, "sha"],
      ["club", 6, "sha"],
      ["club", 7, "sha"],
      ["club", 8, "sha"],
      ["club", 8, "sha"],
      ["club", 9, "sha"],
      ["club", 9, "sha"],
      ["club", 10, "sha"],
      ["club", 10, "sha"],
      ["club", 11, "sha"],
      ["club", 11, "sha"],
      ["heart", 10, "sha"],
      ["heart", 10, "sha"],
      ["heart", 11, "sha"],
      ["diamond", 6, "sha"],
      ["diamond", 7, "sha"],
      ["diamond", 8, "sha"],
      ["diamond", 9, "sha"],
      ["diamond", 10, "sha"],
      ["diamond", 13, "sha"],
      ["heart", 2, "shan"],
      ["heart", 2, "shan"],
      ["heart", 13, "shan"],
      ["diamond", 2, "shan"],
      ["diamond", 2, "shan"],
      ["diamond", 3, "shan"],
      ["diamond", 4, "shan"],
      ["diamond", 5, "shan"],
      ["diamond", 6, "shan"],
      ["diamond", 7, "shan"],
      ["diamond", 8, "shan"],
      ["diamond", 9, "shan"],
      ["diamond", 10, "shan"],
      ["diamond", 11, "shan"],
      ["diamond", 11, "shan"],
      ["heart", 3, "tao"],
      ["heart", 4, "tao"],
      ["heart", 6, "tao"],
      ["heart", 7, "tao"],
      ["heart", 8, "tao"],
      ["heart", 9, "tao"],
      ["heart", 12, "tao"],
      ["diamond", 12, "tao"],
      ["spade", 2, "bagua"],
      ["club", 2, "bagua"],
      ["spade", 5, "jueying"],
      ["club", 5, "dilu"],
      ["heart", 13, "zhuahuang"],
      ["heart", 5, "chitu"],
      ["spade", 13, "dawan"],
      ["diamond", 13, "zixin"],
      ["club", 1, "zhuge"],
      ["diamond", 1, "zhuge"],
      ["spade", 2, "cixiong"],
      ["spade", 6, "qinggang"],
      ["spade", 5, "qinglong"],
      ["spade", 12, "zhangba"],
      ["diamond", 5, "guanshi"],
      ["diamond", 12, "fangtian"],
      ["heart", 5, "qilin"],
      ["heart", 3, "wugu"],
      ["heart", 4, "wugu"],
      ["heart", 1, "taoyuan"],
      ["spade", 7, "nanman"],
      ["spade", 13, "nanman"],
      ["club", 7, "nanman"],
      ["heart", 1, "wanjian"],
      ["spade", 1, "juedou"],
      ["club", 1, "juedou"],
      ["diamond", 1, "juedou"],
      ["heart", 7, "wuzhong"],
      ["heart", 8, "wuzhong"],
      ["heart", 9, "wuzhong"],
      ["heart", 11, "wuzhong"],
      ["spade", 3, "shunshou"],
      ["spade", 4, "shunshou"],
      ["spade", 11, "shunshou"],
      ["diamond", 3, "shunshou"],
      ["diamond", 4, "shunshou"],
      ["spade", 3, "guohe"],
      ["spade", 4, "guohe"],
      ["spade", 12, "guohe"],
      ["club", 3, "guohe"],
      ["club", 4, "guohe"],
      ["heart", 12, "guohe"],
      ["club", 12, "jiedao"],
      ["club", 13, "jiedao"],
      ["spade", 11, "wuxie"],
      ["club", 12, "wuxie"],
      ["club", 13, "wuxie"],
      ["spade", 6, "lebu"],
      ["club", 6, "lebu"],
      ["heart", 6, "lebu"],
      ["spade", 1, "shandian", "thunder"],
      ["spade", 2, "hanbing"],
      ["club", 2, "renwang"],
      ["heart", 12, "shandian", "thunder"],
      ["diamond", 12, "wuxie"],
      ["heart", 4, "sha", "fire"],
      ["heart", 7, "sha", "fire"],
      ["heart", 10, "sha", "fire"],
      ["diamond", 4, "sha", "fire"],
      ["diamond", 5, "sha", "fire"],
      ["spade", 4, "sha", "thunder"],
      ["spade", 5, "sha", "thunder"],
      ["spade", 6, "sha", "thunder"],
      ["spade", 7, "sha", "thunder"],
      ["spade", 8, "sha", "thunder"],
      ["club", 5, "sha", "thunder"],
      ["club", 6, "sha", "thunder"],
      ["club", 7, "sha", "thunder"],
      ["club", 8, "sha", "thunder"],
      ["heart", 8, "shan"],
      ["heart", 9, "shan"],
      ["heart", 11, "shan"],
      ["heart", 12, "shan"],
      ["diamond", 6, "shan"],
      ["diamond", 7, "shan"],
      ["diamond", 8, "shan"],
      ["diamond", 10, "shan"],
      ["diamond", 11, "shan"],
      ["heart", 5, "tao"],
      ["heart", 6, "tao"],
      ["diamond", 2, "tao"],
      ["diamond", 3, "tao"],
      ["diamond", 9, "jiu"],
      ["spade", 3, "jiu"],
      ["spade", 9, "jiu"],
      ["club", 3, "jiu"],
      ["club", 9, "jiu"],
      ["diamond", 13, "hualiu"],
      ["club", 1, "baiyin"],
      ["spade", 2, "tengjia"],
      ["club", 2, "tengjia"],
      ["spade", 1, "guding"],
      ["diamond", 1, "zhuque"],
      ["heart", 2, "huogong"],
      ["heart", 3, "huogong"],
      ["diamond", 12, "huogong"],
      ["spade", 11, "tiesuo"],
      ["spade", 12, "tiesuo"],
      ["club", 10, "tiesuo"],
      ["club", 11, "tiesuo"],
      ["club", 12, "tiesuo"],
      ["club", 13, "tiesuo"],
      ["heart", 13, "wuxie"],
      ["heart", 13, "wuxie"],
      ["spade", 13, "wuxie"],
      ["spade", 10, "bingliang"],
      ["club", 4, "bingliang"]
    ],
    cardsThree: [
      ["spade", 7, "sha"],
      ["spade", 8, "sha"],
      ["spade", 8, "sha"],
      ["spade", 9, "sha"],
      ["spade", 9, "sha"],
      ["spade", 10, "sha"],
      ["spade", 10, "sha"],
      ["club", 2, "sha"],
      ["club", 3, "sha"],
      ["club", 4, "sha"],
      ["club", 5, "sha"],
      ["club", 6, "sha"],
      ["club", 7, "sha"],
      ["club", 8, "sha"],
      ["club", 8, "sha"],
      ["club", 9, "sha"],
      ["club", 9, "sha"],
      ["club", 10, "sha"],
      ["club", 10, "sha"],
      ["club", 11, "sha"],
      ["club", 11, "sha"],
      ["heart", 10, "sha"],
      ["heart", 10, "sha"],
      ["heart", 11, "sha"],
      ["diamond", 6, "sha"],
      ["diamond", 7, "sha"],
      ["diamond", 8, "sha"],
      ["diamond", 9, "sha"],
      ["diamond", 10, "sha"],
      ["diamond", 13, "sha"],
      ["heart", 2, "shan"],
      ["heart", 2, "shan"],
      ["heart", 13, "shan"],
      ["diamond", 2, "shan"],
      ["diamond", 2, "shan"],
      ["diamond", 3, "shan"],
      ["diamond", 4, "shan"],
      ["diamond", 5, "shan"],
      ["diamond", 6, "shan"],
      ["diamond", 7, "shan"],
      ["diamond", 8, "shan"],
      ["diamond", 9, "shan"],
      ["diamond", 10, "shan"],
      ["diamond", 11, "shan"],
      ["diamond", 11, "shan"],
      ["heart", 3, "tao"],
      ["heart", 4, "tao"],
      ["heart", 6, "tao"],
      ["heart", 7, "tao"],
      ["heart", 8, "tao"],
      ["heart", 9, "tao"],
      ["heart", 12, "tao"],
      ["diamond", 12, "tao"],
      ["spade", 2, "bagua"],
      ["club", 2, "bagua"],
      ["spade", 5, "jueying"],
      ["club", 5, "dilu"],
      ["heart", 13, "zhuahuang"],
      ["heart", 5, "chitu"],
      ["spade", 13, "dawan"],
      ["diamond", 13, "zixin"],
      ["club", 1, "zhuge"],
      ["diamond", 1, "zhuge"],
      ["spade", 2, "cixiong"],
      ["spade", 6, "qinggang"],
      ["spade", 5, "qinglong"],
      ["spade", 12, "zhangba"],
      ["diamond", 5, "guanshi"],
      ["diamond", 12, "fangtian"],
      ["heart", 5, "qilin"],
      ["heart", 3, "wugu"],
      ["heart", 4, "wugu"],
      ["heart", 1, "taoyuan"],
      ["spade", 7, "nanman"],
      ["spade", 13, "nanman"],
      ["club", 7, "nanman"],
      ["heart", 1, "wanjian"],
      ["spade", 1, "juedou"],
      ["club", 1, "juedou"],
      ["diamond", 1, "juedou"],
      ["heart", 7, "wuzhong"],
      ["heart", 8, "wuzhong"],
      ["heart", 9, "wuzhong"],
      ["heart", 11, "wuzhong"],
      ["spade", 3, "shunshou"],
      ["spade", 4, "shunshou"],
      ["spade", 11, "shunshou"],
      ["diamond", 3, "shunshou"],
      ["diamond", 4, "shunshou"],
      ["spade", 3, "guohe"],
      ["spade", 4, "guohe"],
      ["spade", 12, "guohe"],
      ["club", 3, "guohe"],
      ["club", 4, "guohe"],
      ["heart", 12, "guohe"],
      ["club", 12, "jiedao"],
      ["club", 13, "jiedao"],
      ["spade", 11, "wuxie"],
      ["club", 12, "wuxie"],
      ["club", 13, "wuxie"],
      ["spade", 6, "lebu"],
      ["club", 6, "lebu"],
      ["heart", 6, "lebu"],
      ["spade", 1, "hanbing"],
      ["club", 2, "renwang"],
      ["heart", 4, "sha", "fire"],
      ["heart", 7, "sha", "fire"],
      ["heart", 10, "sha", "fire"],
      ["diamond", 4, "sha", "fire"],
      ["diamond", 5, "sha", "fire"],
      ["spade", 4, "sha", "thunder"],
      ["spade", 5, "sha", "thunder"],
      ["spade", 6, "sha", "thunder"],
      ["spade", 7, "sha", "thunder"],
      ["spade", 8, "sha", "thunder"],
      ["club", 5, "sha", "thunder"],
      ["club", 6, "sha", "thunder"],
      ["club", 7, "sha", "thunder"],
      ["club", 8, "sha", "thunder"],
      ["heart", 8, "shan"],
      ["heart", 9, "shan"],
      ["heart", 11, "shan"],
      ["heart", 12, "shan"],
      ["diamond", 6, "shan"],
      ["diamond", 7, "shan"],
      ["diamond", 8, "shan"],
      ["diamond", 10, "shan"],
      ["diamond", 11, "shan"],
      ["heart", 5, "tao"],
      ["heart", 6, "tao"],
      ["diamond", 2, "tao"],
      ["diamond", 3, "tao"],
      ["diamond", 9, "jiu"],
      ["spade", 3, "jiu"],
      ["spade", 9, "jiu"],
      ["club", 3, "jiu"],
      ["club", 9, "jiu"],
      ["diamond", 13, "hualiu"],
      ["club", 1, "baiyin"],
      ["spade", 2, "tengjia"],
      ["spade", 1, "guding"],
      ["diamond", 1, "zhuque"],
      ["heart", 2, "huogong"],
      ["heart", 3, "huogong"],
      ["diamond", 12, "huogong"],
      ["spade", 11, "tiesuo"],
      ["spade", 12, "tiesuo"],
      ["club", 10, "tiesuo"],
      ["club", 11, "tiesuo"],
      ["club", 12, "tiesuo"],
      ["club", 13, "tiesuo"],
      ["heart", 13, "wuxie"],
      ["heart", 13, "wuxie"],
      ["spade", 13, "wuxie"],
      ["spade", 10, "bingliang"],
      ["club", 4, "bingliang"]
    ],
    choiceThree: [
      "re_caocao",
      "re_simayi",
      "xiahoudun",
      "re_zhangliao",
      "re_guojia",
      "zhenji",
      "re_xiahouyuan",
      "xuhuang",
      "wenpin",
      "re_xuzhu",
      "wangyi",
      "dianwei",
      "re_lidian",
      "xunyou",
      "dengai",
      "wangji",
      "zhongyao",
      "yuejin",
      "simalang",
      "zhangchunhua",
      "sp_caoren",
      "luzhi",
      "litong",
      "re_liubei",
      "guanyu",
      "re_zhangfei",
      "re_zhugeliang",
      "re_zhaoyun",
      "re_machao",
      "huangyueying",
      "jiangwei",
      "xin_masu",
      "liuchen",
      "re_huangzhong",
      "mizhu",
      "old_madai",
      "wangping",
      "xin_fazheng",
      "re_xushu",
      "liyan",
      "sp_sunshangxiang",
      "zhoucang",
      "yanyan",
      "mazhong",
      "mayunlu",
      "sunquan",
      "re_ganning",
      "re_huanggai",
      "re_zhouyu",
      "re_daqiao",
      "sunshangxiang",
      "sunjian",
      "re_xiaoqiao",
      "sunce",
      "re_luxun",
      "zhugejin",
      "dingfeng",
      "lingtong",
      "guyong",
      "xusheng",
      "yufan",
      "handang",
      "panzhangmazhong",
      "zhugeke",
      "zumao",
      "xuezong",
      "re_huatuo",
      "lvbu",
      "diaochan",
      "re_pangde",
      "jiaxu",
      "chengong",
      "re_gongsunzan",
      "caifuren",
      "gongsunyuan",
      "yj_jushou",
      "sp_liuqi",
      "quyi",
      "caiyong",
      "key_yuzuru",
      "ol_lisu",
      "zhanghuyuechen",
      "xujing",
      "zhoufang",
      "re_taishici",
      "ol_zhurong"
    ],
    choiceFour: [
      "sunquan",
      "zhenji",
      "re_diaochan",
      "zhugeliang",
      "sunshangxiang",
      "re_huangyueying",
      "re_caocao",
      "re_liubei",
      "re_simayi",
      "re_guanyu",
      "re_zhouyu",
      "re_lvbu",
      "re_daqiao",
      "re_zhangfei",
      "re_zhangliao",
      "re_zhaoyun",
      "re_xuzhu",
      "re_machao",
      "re_ganning",
      "re_guojia",
      "re_lidian",
      "re_xiahoudun",
      "re_xushu",
      "re_lvmeng",
      "re_xiahouyuan",
      "re_xiaoqiao",
      "re_huangzhong",
      "yanwen",
      "dianwei",
      "pangtong",
      "taishici",
      "sp_zhugeliang",
      "re_pangde",
      "dongzhuo",
      "jiaxu",
      "sunjian",
      "xuhuang",
      "zhurong",
      "jiangwei",
      "sunce",
      "wangping",
      "sunliang",
      "wangji",
      "yanyan",
      "chengong",
      "zhangchunhua",
      "xin_fazheng",
      "lingtong",
      "wuguotai",
      "caozhi",
      "xusheng",
      "xunyou",
      "zhonghui",
      "xin_wangyi",
      "old_madai",
      //'bulianshi',
      "handang",
      "liubiao",
      "fuhuanghou",
      "xin_liru",
      //'jianyong',
      "panzhangmazhong",
      "yufan",
      "liufeng",
      "yj_jushou",
      "caifuren",
      "guyong",
      "zhoucang",
      "sunluban",
      "gongsunyuan",
      "liuchen",
      "xiahoushi",
      "sunxiu",
      //'quancong',
      "guotufengji",
      "liyan",
      //'sundeng','cenhun','guohuanghou',
      "caiyong",
      "wuxian",
      //'xuecong',
      "liuxie",
      "yuejin",
      "caoang",
      "hetaihou",
      "simalang",
      "mayunlu",
      "zhugejin",
      "sp_machao",
      "zhugeke",
      "sp_caoren",
      "dingfeng",
      "heqi",
      "chengyu",
      "wenpin",
      "guanyinping",
      "kanze",
      "sp_sunshangxiang",
      "quyi",
      "sp_jiangwei",
      "dongbai",
      //'litong',
      "yangxiu",
      "sunqian",
      "sunhao",
      "xiahouba",
      "liuqi",
      "luzhi",
      "zhugeguo",
      "guosi",
      "xf_tangzi",
      "xf_sufei",
      "caohong",
      "mazhong"
    ],
    translate: {
      zhu: "\u4E3B",
      zhong: "\u5FE0",
      truezhu: "\u5E05",
      falsezhu: "\u5C06",
      trueZhu: "\u5E05",
      falseZhu: "\u5C06",
      trueZhong: "\u5175",
      falseZhong: "\u5352",
      trueColor: "zhu",
      falseColor: "wei",
      versus_zhu_config: "\u542F\u7528\u4E3B\u5C06",
      versus_only_zhu_config: "\u53EA\u5F53\u4E3B\u5C06",
      versus_main_zhu_config: "\u4E3B\u5C06\u6B7B\u4EA1\u540E\u7ED3\u675F",
      versus_assign_enemy_config: "\u6307\u5B9A\u5BF9\u624B",
      versus_cross_seat_config: "\u4EA4\u53C9\u5EA7\u4F4D",
      versus_random_seat_config: "\u968F\u673A\u5EA7\u4F4D",
      versus_noreplace_end_config: "\u65E0\u66FF\u8865\u65F6\u7ED3\u675F",
      versus_single_control_config: "\u5355\u4EBA\u63A7\u5236",
      seat_order_config: "\u5EA7\u4F4D\u6392\u5217",
      versus_first_less_config: "\u5148\u624B\u5C11\u6478\u724C",
      versus_reward_config: "\u6740\u654C\u6478\u724C",
      versus_punish_config: "\u6740\u6B7B\u961F\u53CB",
      versus_number_config: "\u5BF9\u9635\u4EBA\u6570",
      replace_number_config: "\u66FF\u8865\u4EBA\u6570",
      choice_config: "\u5019\u9009\u4EBA\u6570",
      mode_versus_character_config: "\u5251\u9601\u6B66\u5C06",
      mode_versus_card_config: "\u540C\u821F\u5171\u6D4E",
      tangzi: "\u5510\u54A8",
      liuqi: "\u5218\u7426",
      wenji: "\u95EE\u8BA1",
      wenji2: "\u95EE\u8BA1",
      wenji_info: "\u961F\u53CB\u7684\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE4\u5176\u4EA4\u7ED9\u4F60\u4E00\u5F20\u624B\u724C\uFF0C\u82E5\u6B64\u724C\u4E3A\u9526\u56CA\u724C\uFF0C\u5219\u975E\u961F\u53CB\u89D2\u8272\u8BA1\u7B97\u4E0E\u4F60\u7684\u8DDD\u79BB+1\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\u3002",
      tunjiang: "\u5C6F\u6C5F",
      tunjiang_info: "\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u4E8E\u672C\u56DE\u5408\u7684\u51FA\u724C\u9636\u6BB5\u4F7F\u7528\u8FC7\u81F3\u5C11\u4E24\u5F20\u724C\u4E14\u672A\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1.\u4F60\u6478\u4E24\u5F20\u724C\uFF1B2.\u961F\u53CB\u6478\u4E24\u5F20\u724C\u3002",
      xingzhao: "\u5174\u68F9",
      xingzhao2: "\u5174\u68F9",
      xingzhao3: "\u5174\u68F9",
      xingzhao_bg: "\u68F9",
      xingzhao_info: "\u9501\u5B9A\u6280\uFF0C\u82E5\u4F60\u548C\u961F\u53CB\u6301\u6709\u7684\u9F99\u8239\u81F3\u5B9D\u6570\u5408\u8BA1\u4E3A\uFF1A1\u4E2A\u4EE5\u4E0A\uFF0C\u4F60\u5177\u6709\u6280\u80FD\u201C\u6042\u6042\u201D\uFF1B2\u4E2A\u4EE5\u4E0A\uFF0C\u5F53\u4F60\u6216\u961F\u53CB\u4F7F\u7528\u88C5\u5907\u724C\u65F6\uFF0C\u5176\u6478\u4E00\u5F20\u724C\uFF1B3\u4E2A\u4EE5\u4E0A\uFF0C\u4F60\u548C\u961F\u53CB\u8DF3\u8FC7\u5224\u5B9A\u9636\u6BB5\u3002",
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
      boss_fuweizilong: "\u6276\u5371\u5B50\u9F99",
      boss_weiwuyide: "\u5A01\u6B66\u7FFC\u5FB7",
      boss_elaiziman: "\u6076\u6765\u5B50\u6EE1",
      boss_shenjianhansheng: "\u795E\u7BAD\u6C49\u5347",
      boss_yiyongwenze: "\u6BC5\u52C7\u6587\u5219",
      boss_mengwu: "\u731B\u6B66",
      boss_mengwu_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u6B21\u6570\u9650\u5236\uFF0C\u4F7F\u7528\u3010\u6740\u3011\u88AB\u62B5\u6D88\u540E\u6478\u4E00\u5F20\u724C\u3002",
      boss_hupo: "\u864E\u9B44",
      boss_hupo_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u9526\u56CA\u724C\u89C6\u4E3A\u3010\u6740\u3011\u3002",
      boss_shuhun: "\u8700\u9B42",
      boss_shuhun_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4EE4\u968F\u673A\u4E00\u540D\u53CB\u65B9\u89D2\u8272\u6062\u590D1\u70B9\u4F53\u529B\u3002",
      boss_yingji: "\u5F71\u621F",
      boss_yingji_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u6240\u6709\u624B\u724C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u4E14\u6B64\u3010\u6740\u3011\u7684\u4F24\u5BB3\u57FA\u6570\u6539\u4E3A\u4F60\u4EE5\u6B64\u6CD5\u5C55\u793A\u7684\u7C7B\u522B\u6570\u3002",
      boss_zhene: "\u9547\u6076",
      boss_zhene_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u4F7F\u7528\u724C\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u82E5\u5176\u624B\u724C\u6570\u4E0D\u5927\u4E8E\u4F60\uFF0C\u5176\u4E0D\u80FD\u54CD\u5E94\u6B64\u724C\u3002",
      boss_weizhu: "\u536B\u4E3B",
      boss_weizhu_info: "\u53CB\u65B9\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u9632\u6B62\u4E4B\u3002",
      boss_qixian: "\u542F\u5F26",
      boss_qixian_info: "\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5185\u83B7\u5F97\u4E00\u5F20\u724C\u540E\uFF0C\u4EE4\u4F60\u672C\u56DE\u5408\u4E0B\u4E00\u6B21\u4F7F\u7528\u3010\u6740\u3011\u7684\u4F24\u5BB3+1\u3002",
      boss_jinggong: "\u60CA\u5F13",
      boss_jinggong_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u9650\u5236\uFF1B\u4F60\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u672A\u4F7F\u7528\u3010\u6740\u3011\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
      boss_beishi: "\u5907\u77E2",
      boss_beishi_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u53CB\u65B9\u89D2\u8272\u5BF9\u654C\u65B9\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C",
      boss_hanjun: "\u64BC\u519B",
      boss_hanjun_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u968F\u673A\u5F03\u7F6E\u6240\u6709\u654C\u65B9\u89D2\u8272\u5404\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u5176\u4E2D\u7684\u88C5\u5907\u724C\u6216\u975E\u88C5\u5907\u724C\u3002",
      boss_pigua: "\u62AB\u6302",
      boss_pigua_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u88C5\u5907\u533A\u6CA1\u6709\u724C\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u83B7\u5F97\u4E00\u5F20\u88C5\u5907\u724C\u3002",
      boss_zhengji: "\u6574\u7EAA",
      boss_zhengji_info: "\u9501\u5B9A\u6280\uFF0C\u53CB\u65B9\u89D2\u8272\u7684\u88C5\u5907\u88AB\u5F03\u7F6E\u540E\uFF0C\u4F60\u4EE4\u6240\u6709\u53CB\u65B9\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\u3002",
      boss_xiaorui: "\u9A81\u9510",
      boss_xiaorui2: "\u9A81\u9510",
      boss_xiaorui_info: "\u53CB\u65B9\u89D2\u8272\u4E8E\u5176\u56DE\u5408\u5185\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u5176\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570+1\u3002",
      boss_huchen: "\u864E\u81E3",
      boss_huchen_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u6478\u724C\u9636\u6BB5\u6478\u724C\u6570+X\uFF08X\u4E3A\u4F60\u51FB\u6740\u7684\u654C\u65B9\u89D2\u8272\u6570\uFF09\u3002",
      boss_fengjian: "\u5C01\u7F04",
      boss_fengjian2: "\u5C01\u7F04",
      boss_fengjian_info: "\u53D7\u5230\u4F60\u4F24\u5BB3\u7684\u89D2\u8272\u4E8E\u5176\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F\u524D\uFF0C\u65E0\u6CD5\u4F7F\u7528\u724C\u6307\u5B9A\u4F60\u4E3A\u76EE\u6807\u3002",
      boss_keding: "\u514B\u5B9A",
      boss_keding_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u4EC5\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u624B\u724C\uFF0C\u4E3A\u5176\u6307\u5B9A\u7B49\u91CF\u7684\u989D\u5916\u76EE\u6807\u3002",
      boss_bashi: "\u62D4\u77E2",
      boss_bashi_info: "\u6BCF\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u7684\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u7684\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4ECE\u6B63\u9762\u7FFB\u81F3\u80CC\u9762\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u6B64\u724C\u5BF9\u4F60\u65E0\u6548\u3002",
      boss_danjing: "\u5556\u775B",
      boss_danjing_info: "\u53CB\u65B9\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u503C\u5927\u4E8E1\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u6843\u3011\u3002",
      boss_jiaoxie: "\u7F34\u68B0",
      boss_jiaoxie_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE4\u654C\u65B9\u5B88\u57CE\u5668\u68B0\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\u3002",
      boss_lianyujg: "\u70BC\u72F1",
      boss_lianyujg_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u6240\u6709\u654C\u65B9\u89D2\u8272\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\u3002",
      boss_didongjg: "\u5730\u52A8",
      boss_didongjg_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u654C\u65B9\u89D2\u8272\u5C06\u5176\u6B66\u5C06\u724C\u7FFB\u9762\u3002",
      boss_mojianjg: "\u9B54\u7BAD",
      boss_mojianjg_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u6240\u6709\u654C\u65B9\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u4E07\u7BAD\u9F50\u53D1\u3011\u3002",
      boss_jiguan: "\u673A\u5173",
      boss_jiguan_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4E0D\u80FD\u6210\u4E3A\u3010\u4E50\u4E0D\u601D\u8700\u3011\u7684\u76EE\u6807\u3002",
      boss_lingyu: "\u7075\u6108",
      boss_lingyu_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u81EA\u5DF1\u7684\u6B66\u5C06\u724C\u7FFB\u9762\uFF0C\u7136\u540E\u4EE4\u6240\u6709\u5DF2\u53D7\u4F24\u7684\u5DF1\u65B9\u5176\u4ED6\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      boss_tianyun: "\u5929\u9668",
      boss_tianyun_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u654C\u65B9\u89D2\u8272\u968F\u673A\u53D7\u52302~3\u70B9\u706B\u7130\u4F24\u5BB3\u5E76\u5F03\u7F6E\u5176\u88C5\u5907\u533A\u91CC\u7684\u6240\u6709\u724C\u3002",
      boss_zhenwei: "\u9547\u536B",
      boss_zhenwei_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u5DF1\u65B9\u89D2\u8272\u7684\u9632\u5FA1\u8DDD\u79BB+1\u3002",
      boss_benlei: "\u5954\u96F7",
      boss_benlei_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u5BF9\u654C\u65B9\u653B\u57CE\u5668\u68B0\u968F\u673A\u9020\u62102~3\u70B9\u96F7\u7535\u4F24\u5BB3\u3002",
      boss_nailuo: "\u5948\u843D",
      boss_nailuo_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4F60\u7684\u6B66\u5C06\u724C\u7FFB\u9762\uFF0C\u4EE4\u6240\u6709\u654C\u65B9\u89D2\u8272\u5F03\u7F6E\u88C5\u5907\u533A\u5185\u7684\u6240\u6709\u724C\u3002",
      boss_tanshi: "\u8D2A\u98DF",
      boss_tanshi_info: "\u9501\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u987B\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u3002",
      boss_tunshi: "\u541E\u566C",
      boss_tunshi_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u5BF9\u6240\u6709\u624B\u724C\u6570\u91CF\u5927\u4E8E\u4F60\u7684\u654C\u65B9\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
      boss_yuhuojg: "\u6D74\u706B",
      boss_yuhuojg_info: "\u9501\u5B9A\u6280\uFF0C\u6BCF\u5F53\u4F60\u53D7\u5230\u706B\u7130\u4F24\u5BB3\u65F6\uFF0C\u9632\u6B62\u6B64\u4F24\u5BB3\u3002",
      boss_qiwu: "\u6816\u68A7",
      boss_qiwu_info: "\u6BCF\u5F53\u4F60\u4F7F\u7528\u4E00\u5F20\u6885\u82B1\u724C\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u53CB\u65B9\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      boss_tianyujg: "\u5929\u72F1",
      boss_tianyujg_info: "\u9501\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u4EE4\u6240\u6709\u672A\u6A2A\u7F6E\u7684\u654C\u65B9\u89D2\u8272\u6A2A\u7F6E\u3002",
      boss_gongshenjg: "\u5DE5\u795E",
      boss_gongshenjg_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u5DF2\u65B9\u5668\u68B0\u5DF2\u53D7\u4F24\uFF0C\u4F60\u53EF\u4EE5\u4E3A\u5176\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u5426\u5219\u4F60\u53EF\u4EE5\u5BF9\u654C\u65B9\u5668\u68B0\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\u3002",
      boss_zhinang: "\u667A\u56CA",
      boss_zhinang_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EAE\u51FA\u724C\u5806\u9876\u7684\u4E94\u5F20\u724C\uFF0C\u4F60\u53EF\u4EE5\u5C06\u5176\u4E2D\u9526\u56CA\u6216\u88C5\u5907\u724C\u4EA4\u7ED9\u4E00\u540D\u5DF1\u65B9\u89D2\u8272\u3002",
      boss_jingmiao: "\u7CBE\u5999",
      boss_jingmiao_info: "\u9501\u5B9A\u6280\uFF0C\u6BCF\u5F53\u654C\u65B9\u89D2\u8272\u4F7F\u7528\u7684\u65E0\u61C8\u53EF\u51FB\u751F\u6548\u540E\uFF0C\u4F60\u4EE4\u5176\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
      boss_biantian: "\u53D8\u5929",
      boss_biantian_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u82E5\u4E3A\u7EA2\u8272\uFF0C\u76F4\u5230\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\u524D\uFF0C\u4EE4\u654C\u65B9\u6240\u6709\u89D2\u8272\u5904\u4E8E\u201C\u72C2\u98CE\u201D\u72B6\u6001\uFF0C\u82E5\u4E3A\u9ED1\u8272\uFF0C\u76F4\u5230\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\u524D\uFF0C\u4EE4\u5DF1\u65B9\u6240\u6709\u89D2\u8272\u5904\u4E8E\u201C\u5927\u96FE\u201D\u72B6\u6001\u3002",
      boss_biantian2: "\u5927\u96FE",
      boss_biantian3: "\u72C2\u98CE",
      boss_lingfeng: "\u7075\u950B",
      boss_lingfeng_info: "\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u6539\u4E3A\u4EAE\u51FA\u724C\u5806\u9876\u7684\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u4E4B\uFF0C\u82E5\u8FD9\u4E9B\u724C\u7684\u989C\u8272\u4E0D\u540C\uFF0C\u4F60\u4EE4\u4E00\u540D\u654C\u65B9\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
      boss_jizhen: "\u6FC0\u9635",
      boss_jizhen_info: "\u9501\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u4EE4\u6240\u6709\u5DF2\u53D7\u4F24\u7684\u5DF1\u65B9\u89D2\u8272\u6478\u4E00\u5F20\u724C\u3002",
      boss_huodi: "\u60D1\u654C",
      boss_huodi_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u6709\u6B66\u5C06\u724C\u80CC\u9762\u671D\u4E0A\u7684\u5DF1\u65B9\u89D2\u8272\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u654C\u65B9\u89D2\u8272\u5C06\u5176\u6B66\u5C06\u724C\u7FFB\u9762\u3002",
      boss_jueji: "\u7EDD\u6C72",
      boss_jueji_info: "\u654C\u65B9\u89D2\u8272\u6478\u724C\u9636\u6BB5\uFF0C\u82E5\u5176\u5DF2\u53D7\u4F24\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u5C11\u6478\u4E00\u5F20\u724C\u3002",
      boss_chuanyun: "\u7A7F\u4E91",
      boss_chuanyun_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u4F53\u529B\u6BD4\u4F60\u591A\u7684\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
      boss_leili: "\u96F7\u5389",
      boss_leili_info: "\u6BCF\u5F53\u4F60\u7684\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u53E6\u4E00\u540D\u654C\u65B9\u89D2\u8272\u9020\u62101\u70B9\u96F7\u7535\u4F24\u5BB3\u3002",
      boss_fengxing: "\u98CE\u884C",
      boss_fengxing_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u654C\u65B9\u89D2\u8272\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E86\u4E00\u5F20\u3010\u6740\u3011\u3002",
      boss_skonghun: "\u63A7\u9B42",
      boss_skonghun_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u5DF2\u635F\u5931\u4F53\u529B\u503C\u4E0D\u5C0F\u4E8E\u654C\u65B9\u89D2\u8272\u6570\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u6240\u6709\u654C\u65B9\u89D2\u8272\u5404\u9020\u62101\u70B9\u96F7\u7535\u4F24\u5BB3\uFF0C\u7136\u540E\u4F60\u6062\u590DX\u70B9\u4F53\u529B\uFF08X\u4E3A\u53D7\u5230\u4F24\u5BB3\u7684\u89D2\u8272\u6570\uFF09\u3002",
      boss_fanshi: "\u53CD\u566C",
      boss_fanshi_info: "\u9501\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
      boss_xuanlei: "\u7384\u96F7",
      boss_xuanlei_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4EE4\u6240\u6709\u5224\u5B9A\u533A\u5185\u6709\u724C\u7684\u654C\u65B9\u89D2\u8272\u53D7\u52301\u70B9\u96F7\u7535\u4F24\u5BB3\u3002",
      boss_chiying: "\u6301\u76C8",
      boss_chiying_info: "\u9501\u5B9A\u6280\uFF0C\u6BCF\u5F53\u5DF1\u65B9\u89D2\u8272\u53D7\u5230\u591A\u4E8E1\u4F24\u5BB3\u65F6\uFF0C\u4F60\u9632\u6B62\u5176\u4F59\u4F24\u5BB3\u3002",
      boss_jingfan: "\u60CA\u5E06",
      boss_jingfan_info: "\u9501\u5B9A\u6280\uFF0C\u5DF1\u65B9\u5176\u4ED6\u89D2\u8272\u7684\u8FDB\u653B\u8DDD\u79BB+1\u3002",
      longchuanzhibao: "\u9F99\u8239\u81F3\u5B9D",
      longchuanzhibao_bg: "\u8239",
      zong: "\u7CBD",
      zong_info: "1. \u51FA\u724C\u9636\u6BB5\u5BF9\u81EA\u5DF1\u4F7F\u7528\uFF0C\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B2. \u81EA\u5DF1\u6216\u961F\u53CB\u6FD2\u6B7B\u65F6\u5BF9\u5176\u4F7F\u7528\uFF0C\u76EE\u6807\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      xionghuangjiu: "\u96C4\u9EC4\u9152",
      xionghuangjiu_info: "1. \u51FA\u724C\u9636\u6BB5\u5BF9\u81EA\u5DF1\u4F7F\u7528\uFF0C\u672C\u56DE\u5408\u4F7F\u7528\u7684\u4E0B\u4E00\u5F20\u3010\u6740\u3011\u4F24\u5BB3+1\uFF1B\u82E5\u961F\u53CB\u5DF2\u6B7B\u4EA1\uFF0C\u6539\u4E3A\u4F7F\u672C\u56DE\u5408\u4F7F\u7528\u7684\u4E0B\u4E00\u5F20\u724C\u4F24\u5BB3+1\uFF1B2. \u81EA\u5DF1\u6FD2\u6B7B\u65F6\u4F7F\u7528\uFF0C\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      tongzhougongji: "\u540C\u821F\u5171\u6D4E",
      tongzhougongji_info: "\u51FA\u724C\u9636\u6BB5\u4F7F\u7528\uFF0C\u9009\u62E9\u4E00\u9879\uFF1A1.\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u6240\u5728\u52BF\u529B\u62E5\u6709\u7684\u9F99\u8239\u81F3\u5B9D\u6570\uFF09\uFF1B2.\u4F60\u548C\u961F\u53CB\u5404\u6478\u4E00\u5F20\u724C\u3002",
      lizhengshangyou: "\u529B\u4E89\u4E0A\u6E38",
      lizhengshangyou_info: "\u51FA\u724C\u9636\u6BB5\u5BF9\u6240\u6709\u89D2\u8272\u4F7F\u7528\uFF0C\u82E5\u76EE\u6807\u89D2\u8272\u7684\u52BF\u529B\u62E5\u6709\u9F99\u8239\u81F3\u5B9D\uFF0C\u5176\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u82E5\u76EE\u6807\u89D2\u8272\u7684\u52BF\u529B\u6CA1\u6709\u9F99\u8239\u81F3\u5B9D\uFF0C\u5176\u5F03\u7F6E\u4E00\u5F20\u724C\u3002",
      tunliang: "\u5C6F\u7CAE",
      tunliang_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u81F3\u591A\u4E09\u540D\u89D2\u8272\u4F7F\u7528\u3002\u76EE\u6807\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\u3002",
      yuanjun: "\u63F4\u519B",
      yuanjun_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u81F3\u591A\u4E24\u540D\u5DF2\u53D7\u4F24\u7684\u89D2\u8272\u4F7F\u7528\u3002\u76EE\u6807\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      xujiu: "\u9157\u9152",
      xujiu2: "\u9157\u9152",
      xujiu_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u654C\u65B9\u89D2\u8272\u4F7F\u7528\uFF0C\u5176\u672C\u56DE\u5408\u53D7\u5230\u7684\u4F24\u5BB3+1\u3002",
      huoshaowuchao: "\u706B\u70E7\u4E4C\u5DE2",
      huoshaowuchao_info: "\u9501\u5B9A\u6280\uFF0C\u672C\u5C40\u6E38\u620F\u5185\u9020\u6210\u7684\u65E0\u5C5E\u6027\u4F24\u5BB3\u5747\u89C6\u4E3A\u706B\u5C5E\u6027\u3002",
      liangcaokuifa: "\u7CAE\u8349\u532E\u4E4F",
      liangcaokuifa_info: "\u9501\u5B9A\u6280\uFF0C\u6240\u6709\u89D2\u8272\u6478\u724C\u9636\u6BB5\u7684\u989D\u5B9A\u6478\u724C\u6570-1\u3002\u5F53\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u7684\u724C\u7ED3\u7B97\u5B8C\u6210\u540E\uFF0C\u82E5\u5176\u56E0\u6B64\u724C\u9020\u6210\u4E86\u4F24\u5BB3\uFF0C\u5219\u5176\u6478\u4E00\u5F20\u724C\u3002",
      zhanyanliangzhuwenchou: "\u65A9\u989C\u826F\u8BDB\u6587\u4E11",
      zhanyanliangzhuwenchou_info: "\u9501\u5B9A\u6280\uFF0C\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u5176\u9009\u62E9\u4E00\u9879\uFF1A\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u4E0D\u53EF\u88AB\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u54CD\u5E94\u7684\u3010\u51B3\u6597\u3011\uFF0C\u6216\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
      shishengshibai: "\u5341\u80DC\u5341\u8D25",
      shishengshibai_info: "\u9501\u5B9A\u6280\uFF0C\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u724C\u65F6\uFF0C\u82E5\u6B64\u724C\u662F\u6574\u5C40\u6E38\u620F\u4F7F\u7528\u7684\u7B2C\u6574\u5341\u5F20\u724C\u4E14\u6B64\u724C\u4E0D\u4E3A\u5EF6\u65F6\u9526\u56CA\u724C\u6216\u88C5\u5907\u724C\uFF0C\u5219\u6B64\u724C\u6240\u6709\u76EE\u6807\u89D2\u8272\u518D\u6B21\u6210\u4E3A\u6B64\u724C\u7684\u76EE\u6807\u89D2\u8272\u3002",
      liangjunxiangchi: "\u4E24\u519B\u76F8\u6301",
      liangjunxiangchi_info: "\u82E5\u5F53\u524D\u6E38\u620F\u8F6E\u6570\uFF1A\u5C0F\u4E8E\u7B49\u4E8E4\uFF0C\u6240\u6709\u89D2\u8272\u7684\u624B\u724C\u4E0A\u9650+X\uFF08X\u4E3A\u5F53\u524D\u6E38\u620F\u8F6E\u6570\uFF09\uFF1B\u5927\u4E8E4\uFF0C\u6240\u6709\u89D2\u8272\u4E8E\u5176\u56DE\u5408\u5185\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u3010\u6740\u3011\u9020\u6210\u7684\u4F24\u5BB3+1\u3002",
      xutuhuanjin: "\u5F90\u56FE\u7F13\u8FDB",
      xutuhuanjin_yingzi: "\u5F90\u56FE\u7F13\u8FDB",
      xutuhuanjin_info: "\u6240\u6709\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u5176\u4E8E\u6B64\u9636\u6BB5\u672A\u4F7F\u7528\u6216\u6253\u51FA\u8FC7\u3010\u6740\u3011\uFF0C\u5219\u5176\u4E0B\u4E2A\u6478\u724C\u9636\u6BB5\u591A\u6478\u4E00\u5F20\u724C\u3002",
      jianshoudaiyuan: "\u575A\u5B88\u5F85\u63F4",
      jianshoudaiyuan_info: "\u6240\u6709\u89D2\u8272\u5747\u53EF\u4EE5\u5C06\u3010\u6740\u3011\u5F53\u4F5C\u3010\u95EA\u3011\uFF0C\u3010\u95EA\u3011\u5F53\u4F5C\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA\uFF0C\u7136\u540E\u5176\u624B\u724C\u4E0A\u9650-1\u76F4\u5230\u5176\u4E0B\u4E00\u4E2A\u5F03\u724C\u9636\u6BB5\u7ED3\u675F\u3002",
      yiruoshengqiang: "\u4EE5\u5F31\u80DC\u5F3A",
      yiruoshengqiang_info: "\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u82E5\u53D7\u4F24\u89D2\u8272\u4F53\u529B\u503C\u5927\u4E8E\u4F24\u5BB3\u6765\u6E90\uFF0C\u6B64\u4F24\u5BB3+1\u3002",
      shichongerjiao: "\u6043\u5BA0\u800C\u9A84",
      shichongerjiao_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E3A\u5168\u573A\u552F\u4E00\u6700\u591A\uFF0C\u4F60\u5F03\u4E00\u5F20\u724C\uFF1B\u82E5\u4F60\u7684\u624B\u724C\u6570\u4E3A\u5168\u573A\u6700\u591A\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002"
    },
    skill: {
      versus_viewHandcard: {
        ai: {
          viewHandcard: true,
          skillTagFilter: function(player2, tag, target2) {
            return player2.side == target2.side;
          }
        }
      },
      huoshaowuchao: {
        trigger: { global: "damageBefore" },
        silent: true,
        firstDo: true,
        filter: function(event2, player2) {
          return !event2.hasNature("linked");
        },
        content: function() {
          game.setNature(trigger, "fire");
        }
      },
      liangcaokuifa: {
        trigger: { player: ["useCardAfter", "phaseDrawBegin"] },
        silent: true,
        filter: function(event2, player2) {
          if (event2.name == "phaseDraw") {
            return true;
          }
          return player2.getHistory("sourceDamage", function(evt) {
            return evt.card == event2.card;
          }).length > 0;
        },
        content: function() {
          if (trigger.name == "phaseDraw") {
            trigger.num--;
          } else {
            player.draw();
          }
        }
      },
      zhanyanliangzhuwenchou: {
        trigger: { player: "phaseBegin" },
        silent: true,
        content: function() {
          "step 0";
          player.chooseUseTarget(
            {
              name: "juedou",
              isCard: true,
              storage: { nowuxie: true }
            },
            "\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u3010\u51B3\u6597\u3011",
            "\u6216\u70B9\u3010\u53D6\u6D88\u3011\u5931\u53BB1\u70B9\u4F53\u529B"
          );
          "step 1";
          if (!result.bool) {
            player.loseHp();
          }
        }
      },
      xujiu2: {
        charlotte: true,
        onremove: true,
        trigger: { player: "damageBegin2" },
        forced: true,
        content: function() {
          trigger.num += player.countMark("xujiu2");
        },
        intro: { content: "\u672C\u56DE\u5408\u53D7\u5230\u7684\u4F24\u5BB3+#" },
        ai: { threaten: (player2, target2) => 1 + target2.countMark("xujiu2") }
      },
      shishengshibai: {
        mod: {
          aiOrder: function(player2, card2, num) {
            if (_status.shishengshibai && _status.shishengshibai % 10 == 9) {
              if (["sha", "tao", "guohe", "shunshou", "tunliang", "wuzhong", "juedou", "yuanjun"].includes(card2.name)) {
                return num + 15;
              }
            }
          }
        },
        trigger: {
          player: "useCard1"
        },
        silent: true,
        content: function() {
          if (event.triggername == "useCard1") {
            if (!_status.shishengshibai) {
              _status.shishengshibai = 0;
            }
            _status.shishengshibai++;
            game.broadcastAll(function(num) {
              if (ui.guanduInfo) {
                ui.guanduInfo.innerHTML = "\u5341\u80DC\u5341\u8D25\uFF08" + num + "\uFF09";
              }
            }, _status.shishengshibai);
            if (_status.shishengshibai % 10 == 0 && trigger.targets && trigger.targets.length > 0 && !["delay", "equip"].includes(get.type(trigger.card))) {
              trigger.effectCount++;
            }
          }
        },
        ai: {
          result: {
            player: function(card2, player2, target2) {
              if (_status.shishengshibai && _status.shishengshibai % 10 == 9 && card2.name == "tiesuo") {
                return [0, 0, 0, 0];
              }
            }
          }
        }
      },
      liangjunxiangchi: {
        mod: {
          maxHandcard: function(player2, num) {
            if (game.roundNumber <= 4) {
              return num + game.roundNumber;
            }
          }
        },
        trigger: { source: "damageBegin1" },
        filter: function(event2, player2) {
          if (game.roundNumber <= 4) {
            return false;
          }
          var evt2 = event2.getParent("phaseUse");
          if (evt2.player != player2) {
            return false;
          }
          return player2.getHistory("useCard", function(evt) {
            return evt.card.name == "sha" && evt.getParent("phaseUse") == evt2;
          }).indexOf(event2.getParent()) == 0;
        },
        silent: true,
        forced: true,
        content: function() {
          trigger.num++;
        }
      },
      xutuhuanjin: {
        trigger: { player: "phaseUseEnd" },
        filter: function(event2, player2) {
          if (player2.getHistory("useCard", function(evt) {
            return evt.card && evt.card.name == "sha" && evt.getParent("phaseUse") == event2;
          }).length > 0) {
            return false;
          }
          if (player2.getHistory("respond", function(evt) {
            return evt.card && evt.card.name == "sha" && evt.getParent("phaseUse") == event2;
          }).length > 0) {
            return false;
          }
          return true;
        },
        forced: true,
        content: function() {
          player.addTempSkill("xutuhuanjin_yingzi", { player: "phaseDrawAfter" });
          player.addMark("xutuhuanjin_yingzi", 1, false);
        },
        subSkill: {
          yingzi: {
            charlotte: true,
            onremove: true,
            trigger: { player: "phaseDrawBegin2" },
            filter: function(event2, player2) {
              return !event2.numFixed && player2.hasMark("xutuhuanjin_yingzi");
            },
            forced: true,
            content: function() {
              trigger.num += player.countMark("xutuhuanjin_yingzi");
            },
            marktext: "\u7F13",
            intro: { content: "\u4E0B\u4E2A\u6478\u724C\u9636\u6BB5\u591A\u6478#\u5F20\u724C" }
          }
        }
      },
      jianshoudaiyuan: {
        charlotte: true,
        mod: {
          aiValue: function(player2, card2, num) {
            if (card2.name != "sha" && card2.name != "shan") {
              return;
            }
            var geti = function() {
              var cards2 = player2.getCards("hs", function(card3) {
                return card3.name == "sha" || card3.name == "shan";
              });
              if (cards2.contains(card2)) {
                return cards2.indexOf(card2);
              }
              return cards2.length;
            };
            return Math.max(num, [7, 5, 5, 3][Math.min(geti(), 3)]);
          },
          aiUseful: function() {
            return lib.skill.jianshoudaiyuan.mod.aiValue.apply(this, arguments);
          }
        },
        locked: false,
        enable: ["chooseToUse", "chooseToRespond"],
        position: "hs",
        prompt: "\u5C06\u3010\u6740\u3011\u5F53\u4F5C\u3010\u95EA\u3011\uFF0C\u6216\u5C06\u3010\u95EA\u3011\u5F53\u4F5C\u7684\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA\uFF0C\u7136\u540E\u4F60\u7684\u4E0B\u4E2A\u5F03\u724C\u9636\u6BB5\u7684\u624B\u724C\u4E0A\u9650-1",
        viewAs: function(cards2, player2) {
          if (cards2.length) {
            var name = false;
            switch (get.name(cards2[0], player2)) {
              case "sha":
                name = "shan";
                break;
              case "shan":
                name = "sha";
                break;
            }
            if (name) {
              return { name };
            }
          }
          return null;
        },
        onuse: function(links, player2) {
          player2.addTempSkill("jianshoudaiyuan_less", { player: "phaseDiscardAfter" });
          player2.addMark("jianshoudaiyuan_less", 1, false);
          player2.markSkill("jianshoudaiyuan_less");
        },
        onrespond: function(links, player2) {
          player2.addTempSkill("jianshoudaiyuan_less", { player: "phaseDiscardAfter" });
          player2.addMark("jianshoudaiyuan_less", 1, false);
          player2.markSkill("jianshoudaiyuan_less");
        },
        check: function(card2) {
          var player2 = _status.event.player;
          if (_status.event.type == "phase") {
            var max = 0;
            var name2;
            var list = ["sha"];
            var map = { sha: "shan" };
            for (var i = 0; i < list.length; i++) {
              var name = list[i];
              if (player2.countCards("hs", map[name]) && player2.getUseValue({ name }) > 0) {
                var temp = get.order({ name });
                if (temp > max) {
                  max = temp;
                  name2 = map[name];
                }
              }
            }
            if (name2 == get.name(card2, player2)) {
              return 1;
            }
            return 0;
          }
          return 1;
        },
        filterCard: function(card2, player2, event2) {
          event2 = event2 || _status.event;
          var filter = event2._backup.filterCard;
          var name = get.name(card2, player2);
          if (name == "sha" && filter({ name: "shan", cards: [card2] }, player2, event2)) {
            return true;
          }
          if (name == "shan" && filter({ name: "sha", cards: [card2] }, player2, event2)) {
            return true;
          }
          return false;
        },
        filter: function(event2, player2) {
          var filter = event2.filterCard;
          if (filter({ name: "sha" }, player2, event2) && player2.countCards("hs", "shan")) {
            return true;
          }
          if (filter({ name: "shan" }, player2, event2) && player2.countCards("hs", "sha")) {
            return true;
          }
          return false;
        },
        ai: {
          respondSha: true,
          respondShan: true,
          skillTagFilter: function(player2, tag) {
            var name;
            switch (tag) {
              case "respondSha":
                name = "shan";
                break;
              case "respondShan":
                name = "sha";
                break;
            }
            if (!player2.countCards("hs", name)) {
              return false;
            }
          },
          order: function(item, player2) {
            if (player2 && _status.event.type == "phase") {
              if (player2.countCards("hs", "shan") && player2.getUseValue({ name: "sha" }) > 0) {
                return get.order({ name: "sha" }, player2) * 0.99;
              }
              return 0;
            }
            return 1e-3;
          }
        },
        subSkill: {
          less: {
            onremove: true,
            charlotte: true,
            market: "\u5B88",
            intro: { content: "\u624B\u724C\u4E0A\u9650-#" },
            mod: {
              maxHandcard: function(player2, num) {
                return num - player2.countMark("jianshoudaiyuan_less");
              }
            }
          }
        }
      },
      yiruoshengqiang: {
        trigger: { source: "damageBegin2" },
        filter: function(event2, player2) {
          return event2.player.hp > player2.hp;
        },
        forced: true,
        silent: true,
        content: function() {
          trigger.num++;
        }
      },
      shichongerjiao: {
        charlotte: true,
        trigger: { player: "phaseJieshu" },
        filter: function(event2, player2) {
          return lib.skill.shichongerjiao.filterx(event2, player2) || lib.skill.shichongerjiao.filtery(event2, player2);
        },
        filterx: function(event2, player2) {
          return player2.isMaxHp();
        },
        filtery: function(event2, player2) {
          return player2.isMaxHandcard();
        },
        forced: true,
        silent: true,
        content: function() {
          var bool1 = lib.skill.shichongerjiao.filterx(trigger, player);
          var bool2 = lib.skill.shichongerjiao.filtery(trigger, player);
          if (bool1) {
            player.chooseToDiscard("he", true);
          }
          if (bool2) {
            player.loseHp();
          }
        }
      },
      wenji: {
        trigger: { global: "phaseUseBegin" },
        filter: function(event2, player2) {
          return event2.player.side == player2.side && event2.player != player2 && event2.player.countCards("h");
        },
        logTarget: "player",
        check: function(event2, player2) {
          return event2.player.needsToDiscard(1) || event2.player.countCards("h") > player2.countCards("h") + 1 || player2.hp == 1;
        },
        content: function() {
          "step 0";
          trigger.player.chooseCard("\u5C06\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9" + get.translation(player), true).ai = function(card2) {
            if (get.type(card2) == "trick") {
              return 8 - get.value(card2);
            }
            return 6 - get.value(card2);
          };
          "step 1";
          if (result.bool && result.cards.length) {
            player.gain(result.cards, trigger.player, "give");
            if (get.type(result.cards[0]) == "trick") {
              player.addTempSkill("wenji2", { player: "phaseBegin" });
            }
          }
        }
      },
      wenji2: {
        mark: true,
        intro: {
          content: "\u975E\u961F\u53CB\u89D2\u8272\u8BA1\u7B97\u4E0E\u4F60\u7684\u8DDD\u79BB+1"
        },
        mod: {
          globalTo: function(from, to, distance) {
            if (from.side != to.side) {
              return distance + 1;
            }
          }
        }
      },
      tunjiang: {
        trigger: { player: "phaseEnd" },
        direct: true,
        filter: function(event2, player2) {
          return !player2.getStat("damage") && player2.countUsed() >= 2;
        },
        content: function() {
          "step 0";
          var target2 = null;
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side == player.side && game.players[i] != player) {
              target2 = game.players[i];
              break;
            }
          }
          if (target2) {
            event.target = target2;
            player.chooseControl("cancel2", function() {
              if (target2.countCards("h") >= player.countCards("h")) {
                return 1;
              }
              return 0;
            }).set("prompt", get.prompt("xingzhao")).set("choiceList", ["\u6478\u4E24\u5F20\u724C", "\u4EE4" + get.translation(target2) + "\u6478\u4E24\u5F20\u724C"]);
          } else {
            player.chooseBool(get.prompt("xingzhao"));
          }
          "step 1";
          if (event.target) {
            if (result.index == 0) {
              player.logSkill("xingzhao");
              player.draw(2);
            } else if (result.index == 1) {
              player.logSkill("xingzhao", event.target);
              event.target.draw(2);
            }
          } else {
            if (result.bool) {
              player.logSkill("xingzhao");
              player.draw(2);
            }
          }
        }
      },
      xingzhao: {
        inherit: "xunxun",
        mark: true,
        intro: {
          content: function(storage, player2) {
            var num = 0;
            for (var i = 0; i < game.players.length; i++) {
              if (game.players[i].side == player2.side) {
                num += game.players[i].storage.longchuanzhibao;
              }
            }
            var str = "\u65E0\u6280\u80FD";
            if (num >= 1) {
              str = "\u5177\u6709\u6280\u80FD\u201C\u6042\u6042\u201D";
            }
            if (num >= 2) {
              str += "\uFF1B\u5F53\u4F60\u6216\u961F\u53CB\u4F7F\u7528\u88C5\u5907\u724C\u65F6\uFF0C\u5176\u6478\u4E00\u5F20\u724C";
            }
            if (num >= 3) {
              str += "\uFF1B\u4F60\u548C\u961F\u53CB\u8DF3\u8FC7\u5224\u5B9A\u9636\u6BB5";
            }
            return str;
          }
        },
        filter: function(event2, player2) {
          var num = 0;
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side == player2.side) {
              if (game.players[i].storage.longchuanzhibao) {
                return true;
              }
            }
          }
          return false;
        },
        global: ["xingzhao2", "xingzhao3"]
      },
      xingzhao2: {
        trigger: { player: "useCard" },
        forced: true,
        filter: function(event2, player2) {
          if (get.type(event2.card) != "equip") {
            return false;
          }
          var num = 0, bool = false;
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side == player2.side) {
              num += game.players[i].storage.longchuanzhibao;
              if (game.players[i].hasSkill("xingzhao")) {
                bool = true;
              }
            }
          }
          return bool && num >= 2;
        },
        content: function() {
          player.draw();
        }
      },
      xingzhao3: {
        trigger: { player: "phaseJudgeBefore" },
        forced: true,
        filter: function(event2, player2) {
          var num = 0, bool = false;
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side == player2.side) {
              num += game.players[i].storage.longchuanzhibao;
              if (game.players[i].hasSkill("xingzhao")) {
                bool = true;
              }
            }
          }
          return bool && num >= 3;
        },
        content: function() {
          trigger.cancel();
          game.log(player, "\u8DF3\u8FC7\u4E86\u5224\u5B9A\u9636\u6BB5");
        }
      },
      xionghuangjiu: {
        trigger: { source: "damageBegin1" },
        filter: function(event2, player2) {
          return event2.card && event2.card == player2.storage.xionghuangjiu && event2.notLink();
        },
        forced: true,
        content: function() {
          trigger.num++;
        },
        temp: true,
        vanish: true,
        onremove: function(player2) {
          game.addVideo("jiuNode", player2, false);
          if (player2.node.jiu) {
            player2.node.jiu.delete();
            player2.node.jiu2.delete();
            delete player2.node.jiu;
            delete player2.node.jiu2;
          }
          delete player2.storage.xionghuangjiu;
        },
        group: ["xionghuangjiu2", "xionghuangjiu3"]
      },
      xionghuangjiu2: {
        trigger: { player: "useCardAfter", global: "phaseAfter" },
        priority: 2,
        filter: function(event2, player2) {
          if (event2.name == "useCard") {
            return event2.card && event2.card == player2.storage.xionghuangjiu;
          }
          return true;
        },
        forced: true,
        popup: false,
        audio: false,
        content: function() {
          game.broadcastAll(function(player2) {
            player2.removeSkill("xionghuangjiu");
          }, player);
        }
      },
      xionghuangjiu3: {
        trigger: { player: "useCard" },
        silent: true,
        filter: function(event2, player2) {
          return !player2.storage.xionghuangjiu;
        },
        content: function() {
          player.storage.xionghuangjiu = trigger.card;
        }
      },
      longchuanzhibao: {
        mark: "auto",
        nopop: true,
        init: function(player2) {
          player2.storage.longchuanzhibao = 0;
        },
        intro: {
          content: function(storage, player2) {
            var str = "\u5DF2\u6709" + storage + "\u4E2A\u9F99\u8239\u81F3\u5B9D\uFF0C" + get.translation(player2.side) + "\u52BF\u529B\u5171\u6709";
            var num = storage;
            for (var i = 0; i < game.players.length; i++) {
              if (game.players[i].side == player2.side && game.players[i] != player2) {
                num += game.players[i].storage.longchuanzhibao;
                break;
              }
            }
            str += num + "\u4E2A\u9F99\u8239\u81F3\u5B9D\u3002\u65B0\u4E00\u8F6E\u5F00\u59CB\u65F6\uFF0C\u62E5\u6709\u81F3\u5C114\u4E2A\u9F99\u8239\u81F3\u5B9D\u7684\u52BF\u529B\u83B7\u80DC";
            return str;
          }
        },
        trigger: { source: "damageEnd" },
        silent: true,
        filter: function(event2, player2) {
          return event2.player.storage.longchuanzhibao > 0;
        },
        content: function() {
          player.gainZhibao(1, trigger.player);
          game.delay();
        },
        group: "longchuanzhibao_over",
        subSkill: {
          over: {
            trigger: { player: "roundStart" },
            silent: true,
            filter: function() {
              var map = { wei: 0, shu: 0, wu: 0, qun: 0 };
              for (var i = 0; i < game.players.length; i++) {
                var current = game.players[i];
                map[current.side] += current.storage.longchuanzhibao;
                if (map[current.side] >= 4) {
                  _status.winside = current.side;
                  return true;
                }
              }
            },
            content: function() {
              for (var i = 0; i < game.players.length; i++) {
                game.players[i].classList.remove("current_action");
              }
              var me = game.me._trueMe || game.me;
              game.over(_status.winside == me.side);
            }
          }
        }
      },
      //剑阁技能
      boss_mengwu: {
        trigger: {
          player: "shaMiss"
        },
        forced: true,
        async content(event2, trigger2, player2) {
          await player2.draw();
        },
        mod: {
          cardUsable(card2, player2) {
            if (card2.name == "sha") {
              return Infinity;
            }
          },
          targetInRange(card2, player2) {
            if (card2.name == "sha") {
              return true;
            }
          }
        }
      },
      boss_hupo: {
        forced: true,
        mod: {
          cardname(card2, player2) {
            if (["trick", "delay"].includes(lib.card[card2.name].type)) {
              return "sha";
            }
          },
          cardnature(card2, player2) {
            if (["trick", "delay"].includes(lib.card[card2.name].type)) {
              return null;
            }
          }
        }
      },
      boss_shuhun: {
        trigger: {
          source: "damageSource"
        },
        forced: true,
        filter(event2, player2) {
          return game.hasPlayer((current) => {
            return current.isFriendOf(player2) && current.isDamaged();
          });
        },
        logTarget(event2, player2) {
          return game.filterPlayer((current) => {
            return current.isFriendOf(player2) && current.isDamaged();
          }).randomGet();
        },
        async content(event2, trigger2, player2) {
          const target2 = event2.targets[0];
          await target2.recover();
        }
      },
      boss_yingji: {
        enable: "phaseUse",
        usable: 1,
        filterCard: true,
        selectCard: -1,
        ignoreMod: true,
        viewAs: {
          name: "sha"
        },
        async precontent(event2, trigger2, player2) {
          delete event2.result.skill;
          const cards2 = event2.result.cards;
          player2.logSkill("boss_yingji");
          await player2.showCards(cards2);
          event2.result.cards = [];
          event2.result.card = new lib.element.VCard({ name: "sha", isCard: true });
          player2.when("useCard1").filter((evt) => evt.getParent() == event2.getParent()).step(async (event3, trigger3, player3) => {
            trigger3.baseDamage = cards2.map((card2) => get.type2(card2)).toUniqued().length;
          });
        },
        ai: {
          order: 9
        }
      },
      boss_zhene: {
        trigger: {
          player: "useCardToPlayered"
        },
        filter(event2, player2) {
          return event2.target.countCards("h") <= player2.countCards("h");
        },
        forced: true,
        logTarget: "target",
        async content(event2, trigger2, player2) {
          trigger2.getParent().directHit.add(trigger2.target);
        }
      },
      boss_weizhu: {
        trigger: {
          global: "damageBegin4"
        },
        filter(event2, player2) {
          return player2.countCards("h") && event2.player.isFriendOf(player2);
        },
        async cost(event2, trigger2, player2) {
          var _a;
          event2.result = await player2.chooseToDiscard(get.prompt2(event2.skill, trigger2.player), "h").set("chooseonly", true).set("eff", get.damageEffect(trigger2.player, (_a = trigger2.source) != null ? _a : trigger2.player, player2)).set("ai", (card2) => {
            const { eff } = get.event();
            if (eff >= 0) {
              return 0;
            }
            return 7 - get.value(card2);
          }).forResult();
          event2.result.targets = [trigger2.player];
        },
        async content(event2, trigger2, player2) {
          const { cards: cards2 } = event2;
          await player2.modedDiscard(cards2);
          trigger2.cancel();
        }
      },
      boss_qixian: {
        trigger: {
          player: "gainAfter",
          global: ["loseAfter", "loseAsyncAfter"]
        },
        getIndex(event2, player2) {
          if (!event2.getg) {
            return false;
          }
          return event2.getg(player2);
        },
        filter(event2, player2) {
          return player2.isPhaseUsing();
        },
        forced: true,
        locked: false,
        async content(event2, trigger2, player2) {
          player2.when("useCard1").filter((evt) => {
            var _a;
            return ((_a = evt.card) == null ? void 0 : _a.name) == "sha";
          }).step(async (event3, trigger3, player3) => {
            var _a;
            (_a = trigger3.baseDamage) != null ? _a : trigger3.baseDamage = 1;
            trigger3.baseDamage++;
          });
        }
      },
      boss_jinggong: {
        trigger: {
          player: "phaseEnd"
        },
        forced: true,
        filter(event2, player2) {
          return !player2.hasHistory("useCard", (evt) => {
            var _a;
            return ((_a = evt == null ? void 0 : evt.card) == null ? void 0 : _a.name) == "sha";
          });
        },
        async content(event2, trigger2, player2) {
          await player2.loseHp();
        },
        mod: {
          targetInRange(card2, player2) {
            if (card2.name == "sha") {
              return true;
            }
          }
        }
      },
      boss_beishi: {
        trigger: {
          global: "damageSource"
        },
        forced: true,
        filter(event2, player2) {
          var _a;
          if (event2.player.isFriendOf(player2)) {
            return false;
          }
          return ((_a = event2.source) == null ? void 0 : _a.isFriendOf(player2)) && event2.source != player2;
        },
        logTarget: "source",
        async content(event2, trigger2, player2) {
          await player2.draw();
        }
      },
      boss_hanjun: {
        enable: "phaseUse",
        usable: 1,
        filter(event2, player2) {
          return game.hasPlayer((current) => {
            return !current.isFriendOf(player2) && current.countDiscardableCards(player2, "he");
          });
        },
        filterTarget(card2, player2, target2) {
          return !target2.isFriendOf(player2) && target2.countDiscardableCards(player2, "he");
        },
        selectTarget: -1,
        async content(event2, trigger2, player2) {
          var _a, _b;
          const cards2 = event2.target.getDiscardableCards(player2, "he");
          if (cards2 == null ? void 0 : cards2.length) {
            const card2 = cards2.randomGet();
            await event2.target.modedDiscard(card2, player2);
            (_b = (_a = event2.getParent()).hanjunCards) != null ? _b : _a.hanjunCards = [];
            event2.getParent().hanjunCards.add(card2);
          }
        },
        async contentAfter(event2, trigger2, player2) {
          const cards2 = event2.getParent().hanjunCards;
          if (cards2.length) {
            const equips = cards2.filter((card2) => get.type(card2) == "equip"), noequips = cards2.filter((card2) => get.type(card2) != "equip");
            const result2 = equips.length && noequips.length ? await player2.chooseControl("\u88C5\u5907\u724C", "\u975E\u88C5\u5907\u724C").set("choiceList", [
              `\u83B7\u5F97${get.translation(equips)}`,
              `\u83B7\u5F97${get.translation(noequips)}`
            ]).set("prompt", "\u64BC\u519B\uFF1A\u8BF7\u9009\u62E9\u83B7\u5F97\u7684\u7C7B\u578B").set("ai", () => get.event().resultx).set("resultx", equips.length > noequips.length ? 0 : 1).forResult() : {
              index: equips.length ? 0 : 1
            };
            if (result2.index == 0) {
              await player2.gain(equips, "gain2");
            } else {
              await player2.gain(noequips, "gain2");
            }
          }
        }
      },
      boss_pigua: {
        trigger: {
          player: "phaseZhunbeiBegin"
        },
        filter(event2, player2) {
          return !player2.countCards("e");
        },
        forced: true,
        async content(event2, trigger2, player2) {
          await player2.loseHp();
          const card2 = get.cardPile((card3) => get.type(card3) == "equip");
          if (card2) {
            await player2.gain(card2, "gain2");
          }
        }
      },
      boss_zhengji: {
        trigger: {
          global: ["loseAfter", "loseAsyncAfter"]
        },
        getIndex(event2, player2) {
          if (!event2.getl || event2.type != "discard") {
            return [];
          }
          return game.filterPlayer((current) => current.isFriendOf(player2)).reduce((cards2, current) => {
            var _a;
            const equips = (_a = event2.getl(current)) == null ? void 0 : _a.es;
            if (equips == null ? void 0 : equips.length) {
              cards2.addArray(equips);
            }
            return cards2;
          }, []);
        },
        logTarget(event2, player2) {
          return game.filterPlayer((current) => current.isFriendOf(player2));
        },
        forced: true,
        async content(event2, trigger2, player2) {
          await game.asyncDraw(event2.targets);
        }
      },
      boss_xiaorui: {
        trigger: { global: "damageSource" },
        forced: true,
        locked: false,
        logTarget: "source",
        filter: function(event2, player2) {
          var target2 = event2.source;
          return target2 && target2 == _status.currentPhase && target2.isAlive() && target2.isFriendOf(player2) && event2.card && event2.card.name == "sha" && event2.getParent().type == "card";
        },
        content: function() {
          var source = trigger.source;
          source.addTempSkill("boss_xiaorui2");
          source.addMark("boss_xiaorui2", 1, false);
        }
      },
      boss_xiaorui2: {
        onremove: true,
        charlotte: true,
        mod: {
          cardUsable: function(card2, player2, num) {
            if (card2.name == "sha") {
              return num + player2.countMark("boss_xiaorui2");
            }
          }
        }
      },
      boss_huchen: {
        trigger: {
          player: "phaseDrawBegin2",
          source: "dieAfter"
        },
        forced: true,
        filter: function(event2, player2) {
          if (event2.name == "die") {
            return event2.player.isEnemyOf(player2);
          }
          return !event2.numFixed && player2.countMark("boss_huchen") > 0;
        },
        content: function() {
          if (trigger.name == "die") {
            player.addMark("boss_huchen", 1);
          } else {
            trigger.num += player.countMark("boss_huchen");
          }
        },
        intro: {
          content: "\u5DF2\u65A9\u6740\u8FC7$\u540D\u654C\u5C06"
        }
      },
      boss_fengjian: {
        trigger: { source: "damageSource" },
        forced: true,
        locked: false,
        filter: function(event2, player2) {
          return event2.player.isAlive();
        },
        logTarget: "player",
        content: function() {
          trigger.player.addTempSkill("boss_fengjian2", { player: "phaseAfter" });
          trigger.player.markAuto("boss_fengjian2", [player]);
        }
      },
      boss_fengjian2: {
        onremove: true,
        intro: {
          content: "\u4E0D\u80FD\u5BF9$\u4F7F\u7528\u724C"
        },
        mod: {
          playerEnabled: function(card2, player2, target2) {
            if (player2.getStorage("boss_fengjian2").includes(target2)) {
              return false;
            }
          }
        }
      },
      boss_keding: {
        trigger: { player: "useCard2" },
        direct: true,
        filter: function(event2, player2) {
          if (!event2.targets || event2.targets.length != 1) {
            return false;
          }
          var card2 = event2.card;
          if (card2.name != "sha" && get.type(card2) != "trick") {
            return false;
          }
          var info = get.info(card2);
          if (info.allowMultiple == false) {
            return false;
          }
          if (!player2.countCards("h")) {
            return false;
          }
          if (!info.multitarget) {
            if (game.hasPlayer(function(current) {
              return !event2.targets.includes(current) && lib.filter.targetEnabled2(card2, player2, current) && lib.filter.targetInRange(card2, player2, current);
            })) {
              return true;
            }
          }
          return false;
        },
        content: function() {
          "step 0";
          var card2 = trigger.card;
          var prompt2 = "\u5F03\u7F6E\u4EFB\u610F\u5F20\u624B\u724C\uFF0C\u5E76\u4E3A" + get.translation(card2) + "\u589E\u52A0\u7B49\u91CF\u7684\u76EE\u6807";
          var targets2 = game.filterPlayer(function(current) {
            return !trigger.targets.includes(current) && lib.filter.targetEnabled2(card2, player, current) && lib.filter.targetInRange(card2, player, current);
          });
          var max = 0;
          if (!trigger.targets[0].hasSkill("heiguangkai_skill")) {
            max = targets2.filter(function(target2) {
              return get.effect(target2, card2, player, player) > 0;
            }).length;
          }
          player.chooseCardTarget({
            prompt: get.prompt("boss_keding"),
            prompt2,
            selectCard: function() {
              var player2 = _status.event.player;
              var targets3 = _status.event.targets;
              return [Math.max(1, ui.selected.targets.length), Math.min(targets3.length, player2.countCards("h"))];
            },
            selectTarget: function() {
              return ui.selected.cards.length;
            },
            position: "h",
            filterCard: lib.filter.cardDiscardable,
            filterTarget: function(card3, player2, target2) {
              return _status.event.targets.includes(target2);
            },
            targets: targets2,
            ai1: function(card3) {
              if (ui.selected.cards.length >= _status.event.max) {
                return 0;
              }
              return 5 - get.value(card3);
            },
            ai2: function(target2) {
              if (target2.hasSkill("heiguangkai_skill")) {
                return 0;
              }
              var trigger2 = _status.event.getTrigger();
              var player2 = _status.event.player;
              return get.effect(target2, trigger2.card, player2, player2);
            },
            max,
            allowChooseAll: true
          });
          "step 1";
          if (result.bool) {
            player.logSkill("boss_keding", result.targets);
            player.discard(result.cards);
            trigger.targets.addArray(result.targets);
          }
        }
      },
      boss_bashi: {
        filter: function(event2, player2) {
          return event2.player != player2 && event2.card && (event2.card.name == "sha" || get.type(event2.card) == "trick") && !player2.isTurnedOver();
        },
        logTarget: "player",
        check: function(event2, player2) {
          if (event2.getParent().excluded.includes(player2)) {
            return false;
          }
          if (get.attitude(player2, event2.player) > 0) {
            return false;
          }
          if (get.tag(event2.card, "respondSha")) {
            if (player2.countCards("h", { name: "sha" }) == 0) {
              return true;
            }
          } else if (get.tag(event2.card, "respondShan")) {
            if (player2.countCards("h", { name: "shan" }) == 0) {
              return true;
            }
          } else if (get.tag(event2.card, "damage")) {
            if (event2.card.name == "shuiyanqijunx") {
              return player2.countCards("e") < 2;
            }
            return true;
          }
          return false;
        },
        trigger: { target: "useCardToTargeted" },
        content: function() {
          player.turnOver();
          trigger.getParent().excluded.add(player);
        }
      },
      boss_danjing: {
        trigger: { global: "dying" },
        filter: function(event2, player2) {
          return player2.hp > 1 && event2.player.hp < 1 && event2.player.isFriendOf(player2);
        },
        check: function(event2, player2) {
          var target2 = event2.player;
          return get.attitude(player2, target2) > 0 && lib.filter.cardSavable({ name: "tao", isCard: true }, player2, target2);
        },
        logTarget: "player",
        content: function() {
          "step 0";
          player.loseHp();
          "step 1";
          var card2 = { name: "tao", isCard: true };
          if (lib.filter.cardSavable(card2, player, trigger.player)) {
            player.useCard(card2, trigger.player);
          }
        }
      },
      boss_jiaoxie: {
        enable: "phaseUse",
        usable: 1,
        filter: function(event2, player2) {
          return game.hasPlayer(function(current) {
            return lib.skill.boss_jiaoxie.filterTarget(null, player2, current);
          });
        },
        filterTarget: function(card2, player2, target2) {
          return target2.isEnemyOf(player2) && target2.type == "mech" && target2.countCards("he") > 0;
        },
        content: function() {
          "step 0";
          if (!target.countCards("he")) {
            event.finish();
          } else {
            target.chooseCard("he", true, "\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9" + get.translation(player));
          }
          "step 1";
          if (result.bool) {
            player.gain(result.cards, target, "give");
          }
        },
        ai: {
          order: 9,
          result: {
            target: function(player2, target2) {
              if (target2.countCards("e", function(card2) {
                return get.value(card2, target2) <= 0;
              }) > 0) {
                return 1;
              }
              return -1;
            }
          }
        }
      },
      boss_didongjg: {
        trigger: { player: "phaseEnd" },
        direct: true,
        content: function() {
          "step 0";
          player.chooseTarget(get.prompt("boss_didongjg"), function(card2, player2, target2) {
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
            player.logSkill("boss_didongjg", result.targets);
            result.targets[0].turnOver();
          }
        },
        ai: {
          threaten: 1.7
        }
      },
      boss_lianyujg: {
        trigger: { player: "phaseEnd" },
        unique: true,
        content: function() {
          "step 0";
          event.players = game.filterPlayer(function(current2) {
            return current2.isEnemyOf(player);
          });
          "step 1";
          if (event.players.length) {
            var current = event.players.shift();
            player.line(current, "fire");
            current.damage("fire");
            event.redo();
          }
        },
        ai: {
          threaten: 2
        }
      },
      boss_mojianjg: {
        trigger: { player: "phaseUseBegin" },
        content: function() {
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
      boss_qiwu: {
        audio: true,
        trigger: { player: "useCard" },
        direct: true,
        filter: function(event2, player2) {
          if (get.suit(event2.card) == "club") {
            return game.hasPlayer(function(current) {
              return current.isFriendOf(player2) && current.isDamaged();
            });
          }
          return false;
        },
        content: function() {
          "step 0";
          var noneed = trigger.card.name == "tao" && trigger.targets[0] == player && player.hp == player.maxHp - 1;
          player.chooseTarget(get.prompt("boss_qiwu"), function(card2, player2, target2) {
            return target2.hp < target2.maxHp && target2.isFriendOf(player2);
          }).ai = function(target2) {
            var num = get.attitude(player, target2);
            if (num > 0) {
              if (noneed && player == target2) {
                num = 0.5;
              } else if (target2.hp == 1) {
                num += 3;
              } else if (target2.hp == 2) {
                num += 1;
              }
            }
            return num;
          };
          "step 1";
          if (result.bool) {
            player.logSkill("qiwu", result.targets);
            result.targets[0].recover();
          }
        },
        ai: {
          expose: 0.3,
          threaten: 1.5
        }
      },
      boss_tianyujg: {
        audio: true,
        trigger: { player: "phaseEnd" },
        forced: true,
        filter: function(event2, player2) {
          return game.hasPlayer(function(current) {
            return current.isEnemyOf(player2) && !current.isLinked();
          });
        },
        content: function() {
          "step 0";
          event.targets = game.filterPlayer();
          event.targets.sort(lib.sort.seat);
          "step 1";
          if (event.targets.length) {
            var target2 = event.targets.shift();
            if (!target2.isLinked() && target2.isEnemyOf(player)) {
              player.line(target2, "green");
              target2.link();
            }
            event.redo();
          }
        }
      },
      boss_jueji: {
        audio: 2,
        trigger: { global: "phaseDrawBegin" },
        filter: function(event2, player2) {
          if (event2.player.isFriendOf(player2)) {
            return false;
          }
          return event2.num > 0 && event2.player != player2 && event2.player.hp < event2.player.maxHp;
        },
        logTarget: "player",
        content: function() {
          player.line(trigger.player, "green");
          trigger.num--;
        },
        ai: {
          expose: 0.2,
          threaten: 1.4
        }
      },
      boss_huodi: {
        audio: 2,
        trigger: { player: "phaseEnd" },
        direct: true,
        filter: function(event2, player2) {
          return game.hasPlayer(function(current) {
            return current.isFriendOf(player2) && current.isTurnedOver();
          });
        },
        content: function() {
          "step 0";
          player.chooseTarget(get.prompt("boss_huodi"), function(card2, player2, target2) {
            return !target2.isFriendOf(player2);
          }).ai = function(target2) {
            if (target2.isTurnedOver()) {
              return 0;
            }
            return -get.attitude(player, target2);
          };
          "step 1";
          if (result.bool) {
            player.logSkill("boss_huodi", result.targets);
            result.targets[0].turnOver();
          }
        },
        ai: {
          expose: 0.2
        }
      },
      boss_chuanyun: {
        audio: true,
        trigger: { player: "phaseEnd" },
        direct: true,
        content: function() {
          "step 0";
          player.chooseTarget(get.prompt("boss_chuanyun"), function(card2, player2, target2) {
            return player2.hp < target2.hp;
          }).ai = function(target2) {
            return get.damageEffect(target2, player, player);
          };
          "step 1";
          if (result.bool) {
            player.logSkill("boss_chuanyun", result.targets);
            result.targets[0].damage();
          }
        }
      },
      boss_leili: {
        audio: 2,
        trigger: { source: "damageEnd" },
        direct: true,
        filter: function(event2) {
          return event2.card && event2.card.name == "sha";
        },
        content: function() {
          "step 0";
          player.chooseTarget(get.prompt("boss_leili"), function(card2, player2, target2) {
            if (target2 == trigger.player) {
              return false;
            }
            return target2.isEnemyOf(player2);
          }).ai = function(target2) {
            return get.damageEffect(target2, player, player, "thunder");
          };
          "step 1";
          if (result.bool) {
            player.logSkill("boss_leili", result.targets);
            result.targets[0].damage("thunder");
          }
        },
        ai: {
          expose: 0.2,
          threaten: 1.3
        }
      },
      boss_fengxing: {
        audio: true,
        trigger: { player: "phaseBegin" },
        direct: true,
        content: function() {
          "step 0";
          player.chooseTarget(get.prompt("boss_fengxing"), function(card2, player2, target2) {
            if (target2.isFriendOf(player2)) {
              return false;
            }
            return lib.filter.targetEnabled({ name: "sha" }, player2, target2);
          }).ai = function(target2) {
            return get.effect(target2, { name: "sha" }, player);
          };
          "step 1";
          if (result.bool) {
            player.logSkill("boss_fengxing");
            player.useCard({ name: "sha" }, result.targets, false);
          }
        },
        ai: {
          expose: 0.2,
          threaten: 1.3
        }
      },
      boss_xuanlei: {
        audio: true,
        trigger: { player: "phaseBegin" },
        forced: true,
        filter: function(event2, player2) {
          return game.hasPlayer(function(current) {
            return current.isEnemyOf(player2) && current.countCards("j");
          });
        },
        content: function() {
          "step 0";
          event.targets = game.filterPlayer(function(current) {
            return current.isEnemyOf(player) && current.countCards("j");
          });
          event.targets.sort(lib.sort.seat);
          player.line(event.targets, "thunder");
          "step 1";
          if (event.targets.length) {
            event.targets.shift().damage("thunder");
            event.redo();
          }
        }
      },
      boss_fanshi: {
        audio: true,
        trigger: { player: "phaseEnd" },
        forced: true,
        check: function() {
          return false;
        },
        content: function() {
          player.loseHp();
        }
      },
      boss_skonghun: {
        audio: true,
        trigger: { player: "phaseUseBegin" },
        filter: function(event2, player2) {
          var num = player2.maxHp - player2.hp;
          if (num == 0) {
            return false;
          }
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side != player2.side) {
              num--;
            }
          }
          return num >= 0;
        },
        forced: true,
        locked: false,
        content: function() {
          "step 0";
          var targets2 = game.filterPlayer(function(current) {
            return current.isEnemyOf(player);
          });
          targets2.sort(lib.sort.seat);
          event.targets = targets2;
          player.line(targets2, "thunder");
          event.num = targets2.length;
          "step 1";
          if (event.targets.length) {
            event.targets.shift().damage("thunder");
            event.redo();
          }
          "step 2";
          player.recover(event.num);
        },
        ai: {
          threaten: function(player2, target2) {
            if (target2.hp == 1) {
              return 2;
            }
            if (target2.hp == 2 && game.players.length < 8) {
              return 1.5;
            }
            return 0.5;
          }
        }
      },
      boss_chiying: {
        audio: 2,
        trigger: { global: "damageBegin4" },
        forced: true,
        filter: function(event2, player2) {
          if (event2.num <= 1) {
            return false;
          }
          return event2.player.isFriendOf(player2);
        },
        content: function() {
          trigger.num = 1;
        }
      },
      boss_jingfan: {
        global: "boss_jingfan2"
      },
      boss_jingfan2: {
        mod: {
          globalFrom: function(from, to, distance) {
            if (to.isEnemyOf(from)) {
              return;
            }
            var players = game.filterPlayer();
            for (var i = 0; i < players.length; i++) {
              if (players[i].hasSkill("boss_jingfan") && players[i].isFriendOf(from) && players[i] != from) {
                return distance - 1;
              }
            }
          }
        }
      },
      boss_lingyu: {
        trigger: { player: "phaseEnd" },
        check: function(event2, player2) {
          if (player2.isTurnedOver()) {
            return true;
          }
          var num = 0, players = game.filterPlayer();
          for (var i = 0; i < players.length; i++) {
            if (players[i].hp < players[i].maxHp && players[i].isFriendOf(player2) && get.recoverEffect(players[i]) > 0) {
              if (players[i].hp == 1) {
                return true;
              }
              num++;
              if (num >= 2) {
                return true;
              }
            }
          }
          return false;
        },
        content: function() {
          "step 0";
          player.turnOver();
          "step 1";
          var list = game.filterPlayer(function(current) {
            return current.isDamaged() && current.isFriendOf(player);
          });
          player.line(list, "green");
          event.targets = list;
          "step 2";
          if (event.targets.length) {
            event.targets.shift().recover();
            event.redo();
          }
        },
        ai: {
          threaten: 1.5
        }
      },
      boss_zhenwei: {
        global: "boss_zhenwei2",
        ai: {
          threaten: 1.5
        }
      },
      boss_zhenwei2: {
        mod: {
          globalTo: function(from, to, distance) {
            if (to.isFriendOf(from)) {
              return;
            }
            var players = game.filterPlayer();
            for (var i = 0; i < players.length; i++) {
              if (players[i].hasSkill("boss_zhenwei") && players[i].isFriendOf(to) && players[i] != to) {
                return distance + 1;
              }
            }
          }
        }
      },
      boss_benlei: {
        mode: ["versus"],
        trigger: { player: "phaseBegin" },
        forced: true,
        filter: function(event2, player2) {
          if (_status.mode != "jiange") {
            return false;
          }
          var players = game.filterPlayer();
          for (var i = 0; i < players.length; i++) {
            if (players[i].type == "mech" && players[i].isEnemyOf(player2)) {
              return true;
            }
          }
        },
        content: function() {
          var target2 = game.findPlayer(function(current) {
            return current.type == "mech" && current.isEnemyOf(player);
          });
          if (target2) {
            player.line(target2, "thunder");
            target2.damage(Math.random() > 0.4 ? 2 : 3, "thunder");
          }
        },
        ai: {
          threaten: function(player2, target2) {
            if (_status.mode == "jiange") {
              for (var i = 0; i < game.players.length; i++) {
                if (game.players[i].type == "mech" && game.players[i].isEnemyOf(target2)) {
                  return 2;
                }
              }
            }
            return 1;
          }
        }
      },
      boss_nailuo: {
        trigger: { player: "phaseEnd" },
        check: function(event2, player2) {
          if (player2.isTurnedOver()) {
            return true;
          }
          var num = 0, players = game.filterPlayer();
          for (var i = 0; i < players.length; i++) {
            if (players[i].isEnemyOf(player2)) {
              var es = players[i].getCards("e");
              for (var j = 0; j < es.length; j++) {
                switch (get.subtype(es[j])) {
                  case "equip1":
                    num += 1;
                    break;
                  case "equip2":
                    num += 2;
                    break;
                  case "equip3":
                    num += 2;
                    break;
                  case "equip4":
                    num += 1;
                    break;
                  case "equip5":
                    num += 1.5;
                    break;
                }
              }
            }
          }
          if (_status.mode == "jiange") {
            for (var i = 0; i < players.length; i++) {
              if (players[i].isFriendOf(player2) && players[i].hasSkill("huodi")) {
                return num > 0;
              }
            }
          }
          return num >= 4;
        },
        filter: function(event2, player2) {
          var players = game.filterPlayer();
          for (var i = 0; i < players.length; i++) {
            if (players[i].isEnemyOf(player2) && players[i].countCards("e")) {
              return true;
            }
          }
          return false;
        },
        content: function() {
          "step 0";
          player.turnOver();
          "step 1";
          event.targets = get.players();
          "step 2";
          if (event.targets.length) {
            var current = event.targets.shift();
            if (current.isEnemyOf(player)) {
              var es = current.getCards("e");
              if (es.length) {
                current.discard(es);
                player.line(current, "green");
              }
            }
            event.redo();
          }
        }
      },
      boss_tanshi: {
        trigger: { player: "phaseEnd" },
        forced: true,
        check: function() {
          return false;
        },
        filter: function(event2, player2) {
          return player2.countCards("h") > 0;
        },
        content: function() {
          player.chooseToDiscard("h", true);
        }
      },
      boss_tunshi: {
        trigger: { player: "phaseBegin" },
        forced: true,
        filter: function(event2, player2) {
          var nh = player2.countCards("h");
          return game.hasPlayer(function(current) {
            return current.isEnemyOf(player2) && current.countCards("h") > nh;
          });
        },
        content: function() {
          "step 0";
          var nh = player.countCards("h");
          var targets2 = game.filterPlayer(function(current2) {
            return current2.isEnemyOf(player) && current2.countCards("h") > nh;
          });
          targets2.sort(lib.sort.seat);
          event.targets = targets2;
          "step 1";
          if (event.targets.length) {
            var current = event.targets.shift();
            current.damage();
            player.line(current, "thunder");
            event.redo();
          }
        }
      },
      boss_jiguan: {
        mod: {
          targetEnabled: function(card2, player2, target2) {
            if (card2.name == "lebu") {
              return false;
            }
          }
        }
      },
      boss_gongshenjg: {
        audio: 2,
        trigger: { player: "phaseEnd" },
        mode: ["versus"],
        filter: function(event2, player2) {
          if (_status.mode != "jiange") {
            return false;
          }
          var players = game.filterPlayer();
          for (var i = 0; i < players.length; i++) {
            if (players[i].type == "mech") {
              if (players[i].isEnemyOf(player2)) {
                return true;
              }
              if (players[i].hp < players[i].maxHp) {
                return true;
              }
            }
          }
          return false;
        },
        content: function() {
          var enemy, players = game.filterPlayer();
          for (var i = 0; i < players.length; i++) {
            if (players[i].type == "mech") {
              if (players[i].isFriendOf(player)) {
                if (players[i].hp < players[i].maxHp) {
                  player.line(players[i], "green");
                  players[i].recover();
                  return;
                }
              } else {
                enemy = players[i];
              }
            }
          }
          if (enemy) {
            player.line(enemy, "fire");
            enemy.damage("fire");
          }
        }
      },
      boss_jingmiao: {
        trigger: { global: "useCardAfter" },
        filter: function(event2, player2) {
          return event2.player.isEnemyOf(player2) && event2.card.name == "wuxie";
        },
        logTarget: "player",
        check: function(event2, player2) {
          return get.attitude(player2, event2.player) < 0;
        },
        content: function() {
          player.line(trigger.player, "green");
          trigger.player.loseHp();
        },
        ai: {
          expose: 0.2,
          threaten: 1.3
        }
      },
      boss_zhinang: {
        trigger: { player: "phaseBegin" },
        frequent: true,
        content: function() {
          "step 0";
          event.cards = get.cards(5);
          event.cards2 = [];
          for (var i = 0; i < event.cards.length; i++) {
            var type2 = get.type(event.cards[i], "trick");
            if (type2 == "trick" || type2 == "equip") {
              event.cards2.push(event.cards[i]);
            }
          }
          if (!event.isMine() || event.cards2.length == 0) {
            player.showCards(event.cards);
          }
          "step 1";
          if (event.cards2.length == 0) {
            event.finish();
          } else {
            var dialog = ui.create.dialog("\u5C06\u4E94\u5F20\u724C\u4E2D\u7684\u9526\u56CA\u724C\u6216\u88C5\u5907\u724C\u4EA4\u7ED9\u4E00\u540D\u5DF1\u65B9\u89D2\u8272", "hidden");
            dialog.add(event.cards);
            for (var i = 0; i < dialog.buttons.length; i++) {
              if (event.cards2.includes(dialog.buttons[i].link)) {
                dialog.buttons[i].style.opacity = 1;
              } else {
                dialog.buttons[i].style.opacity = 0.5;
              }
            }
            var next = player.chooseTarget(true, dialog, function(card2, player2, target2) {
              return target2.isFriendOf(player2);
            });
            next.ai = function(target2) {
              var att = get.attitude(player, target2);
              if (att > 0 && target2.hasJudge("lebu")) {
                return 0.1;
              }
              if (player.countCards("h") > player.hp) {
                if (target2 == player) {
                  return Math.max(1, att - 2);
                }
              }
              if (target2 == player) {
                return att + 5;
              }
              return att;
            };
          }
          "step 2";
          if (result && result.targets && result.targets.length) {
            event.target = result.targets[0];
          }
          if (event.cards2.length) {
            player.line(event.target, "green");
            event.target.gain(event.cards2, "gain2", "log");
          }
        },
        ai: {
          threaten: 1.3
        }
      },
      boss_biantian4: {
        trigger: { player: "dieBegin" },
        forced: true,
        popup: false,
        content: function() {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].hasSkill("boss_biantian3")) {
              game.players[i].removeSkill("boss_biantian3");
              game.players[i].popup("boss_biantian3");
            }
            if (game.players[i].hasSkill("boss_biantian2")) {
              game.players[i].removeSkill("boss_biantian2");
              game.players[i].popup("boss_biantian2");
            }
          }
        }
      },
      boss_biantian: {
        trigger: { player: "phaseBegin" },
        forced: true,
        unique: true,
        audio: false,
        group: "boss_biantian4",
        content: function() {
          "step 0";
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].hasSkill("boss_biantian3")) {
              game.players[i].removeSkill("boss_biantian3");
              game.players[i].popup("boss_biantian3");
            }
            if (game.players[i].hasSkill("boss_biantian2")) {
              game.players[i].removeSkill("boss_biantian2");
              game.players[i].popup("boss_biantian2");
            }
          }
          player.judge(function(card2) {
            var color = get.color(card2);
            if (color == "black") {
              return 1;
            }
            if (color == "red") {
              return 0;
            }
            return -1;
          });
          "step 1";
          var targets2 = [], players = game.filterPlayer();
          if (result.color == "red") {
            game.trySkillAudio("boss_biantianx2");
            for (var i = 0; i < players.length; i++) {
              if (!players[i].isFriendOf(player)) {
                players[i].addSkill("boss_biantian3");
                players[i].popup("kuangfeng");
                targets2.push(players[i]);
              }
            }
            player.logSkill("kuangfeng", targets2, "fire");
          } else if (result.color == "black") {
            game.trySkillAudio("boss_biantianx1");
            for (var i = 0; i < players.length; i++) {
              if (players[i].isFriendOf(player)) {
                players[i].addSkill("boss_biantian2");
                players[i].popup("dawu");
                targets2.push(players[i]);
              }
            }
            player.logSkill("dawu", targets2, "thunder");
          }
        },
        ai: {
          threaten: 1.6
        }
      },
      boss_biantian2: {
        audio: false,
        trigger: { player: "damageBefore" },
        filter: function(event2) {
          if (!event2.hasNature("thunder")) {
            return true;
          }
          return false;
        },
        forced: true,
        mark: true,
        marktext: "\u96FE",
        intro: {
          content: "\u5DF2\u83B7\u5F97\u5927\u96FE\u6807\u8BB0"
        },
        content: function() {
          trigger.cancel();
        },
        ai: {
          nofire: true,
          nodamage: true,
          effect: {
            target: function(card2, player2, target2, current) {
              if (get.tag(card2, "damage") && !get.tag(card2, "thunderDamage")) {
                return "zeroplayertarget";
              }
            }
          }
        }
      },
      boss_biantian3: {
        trigger: { player: "damageBegin3" },
        filter: function(event2) {
          if (event2.hasNature("fire")) {
            return true;
          }
          return false;
        },
        mark: true,
        marktext: "\u98CE",
        intro: {
          content: "\u5DF2\u83B7\u5F97\u72C2\u98CE\u6807\u8BB0"
        },
        forced: true,
        content: function() {
          trigger.num++;
        },
        ai: {
          effect: {
            target: function(card2, player2, target2, current) {
              if (get.tag(card2, "fireDamage")) {
                return 1.5;
              }
            }
          }
        }
      },
      boss_jizhen: {
        audio: 2,
        trigger: { player: "phaseEnd" },
        forced: true,
        filter: function(event2, player2) {
          return game.hasPlayer(function(current) {
            return current.isFriendOf(player2) && current.isDamaged();
          });
        },
        content: function() {
          var list = game.filterPlayer(function(current) {
            return current.isFriendOf(player) && current.isDamaged();
          });
          if (list.length) {
            player.line(list, "green");
            game.asyncDraw(list);
          }
        },
        ai: {
          threaten: 1.4
        }
      },
      boss_lingfeng: {
        audio: 2,
        trigger: { player: "phaseDrawBefore" },
        content: function() {
          "step 0";
          trigger.cancel();
          event.cards = get.cards(2);
          player.showCards(event.cards);
          "step 1";
          if (get.color(event.cards[0]) != get.color(event.cards[1])) {
            player.chooseTarget("\u662F\u5426\u4EE4\u4E00\u540D\u654C\u65B9\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\uFF1F", function(card2, player2, target2) {
              return !target2.isFriendOf(player2);
            }).ai = function(target2) {
              return -get.attitude(player, target2);
            };
          }
          "step 2";
          if (result.bool && result.targets && result.targets.length) {
            player.line(result.targets, "green");
            result.targets[0].loseHp();
          }
          "step 3";
          player.gain(event.cards);
          player.$draw(event.cards);
          game.delay();
        },
        ai: {
          threaten: 1.4
        }
      },
      boss_yuhuojg: {
        audio: true,
        trigger: { player: "damageBegin2" },
        filter: function(event2) {
          return event2.hasNature("fire");
        },
        forced: true,
        content: function() {
          trigger.cancel();
        },
        ai: {
          nofire: true,
          effect: {
            target: function(card2, player2, target2, current) {
              if (get.tag(card2, "fireDamage")) {
                return "zeroplayertarget";
              }
            }
          }
        }
      },
      boss_tianyun: {
        trigger: { player: "phaseEnd" },
        direct: true,
        content: function() {
          "step 0";
          event.forceDie = true;
          player.chooseTarget(get.prompt("boss_tianyun"), function(card2, player2, target2) {
            return target2.isEnemyOf(player2);
          }).ai = function(target2) {
            if (player.hp <= 1) {
              return 0;
            }
            if (get.attitude(player, target2) > -3) {
              return 0;
            }
            var eff = get.damageEffect(target2, player, player, "fire");
            if (eff > 0) {
              return eff + target2.countCards("e") / 2;
            }
            return 0;
          };
          "step 1";
          if (result.bool) {
            player.logSkill("boss_tianyun", result.targets, "fire");
            player.loseHp();
            event.target = result.targets[0];
          } else {
            event.finish();
          }
          "step 2";
          if (event.target) {
            event.target.damage(Math.random() > 0.4 ? 2 : 3, "fire");
          }
          "step 3";
          if (event.target) {
            var es = event.target.getCards("e");
            if (es.length) {
              event.target.discard(es);
            }
          }
        },
        ai: {
          threaten: 2
        }
      },
      versus_ladder: {
        trigger: { global: ["damageEnd", "recoverEnd", "dieEnd", "gainEnd", "phaseDiscardEnd"] },
        silent: true,
        filter: function(event2, player2) {
          if (!_status.ladder) {
            return false;
          }
          if (event2._ladder_mmr_counted) {
            return false;
          }
          if (!event2.source) {
            return false;
          }
          return event2.source == game.me || event2.player == game.me;
        },
        content: function() {
          switch (event.triggername) {
            case "damageEnd": {
              if (trigger.source.side != trigger.player.side) {
                if (trigger.source == game.me) {
                  _status.ladder_mmr += 0.5 * Math.max(1, trigger.num);
                } else {
                  _status.ladder_mmr += 0.2 * Math.max(1, trigger.num);
                }
              }
              break;
            }
            case "recoverEnd": {
              if (trigger.source != trigger.player) {
                if (trigger.source == game.me) {
                  if (trigger.player.side == game.me.side) {
                    _status.ladder_mmr += 0.5 * trigger.num;
                  } else {
                    _status.ladder_mmr -= 0.3 * trigger.num;
                  }
                }
              } else {
                _status.ladder_mmr += 0.3 * trigger.num;
              }
              break;
            }
            case "dieEnd": {
              if (trigger.source == game.me && trigger.player.side != game.me.side) {
                _status.ladder_mmr += 2;
              }
              break;
            }
            case "gainEnd": {
              if (trigger.cards && trigger.cards.length) {
                if (trigger.source == game.me && trigger.player != game.me) {
                  if (trigger.player.side == game.me.side) {
                    _status.ladder_mmr += 0.3 * trigger.cards.length;
                  } else {
                    _status.ladder_mmr -= 0.1 * trigger.cards.length;
                  }
                } else {
                  if (trigger.source) {
                    if (trigger.source.side != game.me.side) {
                      _status.ladder_mmr += 0.3 * trigger.cards.length;
                    }
                  } else {
                    _status.ladder_mmr += 0.1 * trigger.cards.length;
                  }
                }
              }
              break;
            }
            case "phaseDiscardEnd": {
              if (trigger.player == player) {
                if (trigger.cards && trigger.cards.length) {
                  _status.ladder_mmr -= 0.2 * trigger.cards.length;
                }
              }
              break;
            }
          }
          trigger._ladder_mmr_counted = true;
        }
      }
    },
    card: {
      tunliang: {
        audio: true,
        fullskin: true,
        type: "trick",
        enable: true,
        selectTarget: [1, 3],
        filterTarget: true,
        content: function() {
          target.draw();
        },
        ai: {
          basic: {
            order: 7.2,
            useful: 4.5,
            value: 9.2
          },
          result: {
            target: 1
          },
          tag: {
            draw: 1
          }
        }
      },
      yuanjun: {
        fullskin: true,
        type: "trick",
        selectTarget: [1, 2],
        enable: true,
        filterTarget: function(card2, player2, target2) {
          return target2 != player2 && target2.hp < target2.maxHp;
        },
        content: function() {
          target.recover();
        },
        ai: {
          basic: {
            order: function(card2, player2) {
              if (player2.hasSkillTag("pretao")) {
                return 5;
              }
              return 2;
            },
            useful: [6, 4],
            value: [6, 4]
          },
          result: {
            target: function(player2, target2) {
              return 2;
            }
          },
          tag: {
            recover: 1
          }
        }
      },
      xujiu: {
        audio: "jiu",
        cardimage: "jiu",
        fullskin: true,
        type: "basic",
        enable: true,
        filterTarget: function(card2, player2, target2) {
          return target2.isEnemyOf(player2);
        },
        selectTarget: 1,
        content: function() {
          target.addTempSkill("xujiu2");
          target.addMark("xujiu2", event.baseDamage || 1, false);
        },
        ai: {
          basic: {
            order: (item, player2) => {
              var cards2 = player2.getCards("hs", (card2) => get.tag(card2, "damage") && player2.hasValueTarget(card2));
              if (!cards2.length) {
                return 0;
              }
              var cardx = cards2.filter((card2) => get.name(card2) == "sha");
              cardx.sort((a, b) => player2.getUseValue(b) - player2.getUseValue(a));
              cardx = cardx.slice(Math.min(cardx.length, player2.getCardUsable("sha")), cardx.length);
              cards2.removeArray(cardx);
              return get.order(cards2.sort((a, b) => get.order(b, player2) - get.order(a, player2))[0]) + 0.3;
            },
            useful: 5,
            value: 3
          },
          result: {
            target: (player2, target2) => {
              if (target2.hasSkill("gangzhi") || get.attitude(player2, target2) >= 0) {
                return 0;
              }
              var cards2 = player2.getCards("hs", (card2) => get.tag(card2, "damage") && player2.canUse(card2, target2) && get.effect(target2, card2, player2, player2) > 0);
              if (!cards2.length) {
                return 0;
              }
              var cardx = cards2.filter((card2) => get.name(card2) == "sha");
              cardx.sort((a, b) => get.effect(target2, b, player2, player2) - get.effect(target2, a, player2, player2));
              cardx = cardx.slice(Math.min(cardx.length, player2.getCardUsable("sha")), cardx.length);
              cards2.removeArray(cardx);
              return -cards2.reduce((sum, card2) => sum + get.effect(target2, card2, player2, player2), 0);
            }
          }
        }
      },
      zong: {
        fullskin: true,
        type: "basic",
        cardcolor: "red",
        enable: function(card2, player2) {
          return player2.hp < player2.maxHp;
        },
        savable: function(card2, player2, dying) {
          return dying.side == player2.side;
        },
        selectTarget: -1,
        filterTarget: function(card2, player2, target2) {
          return target2 == player2 && target2.hp < target2.maxHp;
        },
        modTarget: function(card2, player2, target2) {
          return target2.hp < target2.maxHp;
        },
        content: function() {
          target.recover();
        },
        ai: {
          basic: {
            order: function(card2, player2) {
              if (player2.hasSkillTag("pretao")) {
                return 5;
              }
              return 2;
            },
            useful: [8, 6.5, 5, 4],
            value: [8, 6.5, 5, 4]
          },
          result: {
            target: function(player2, target2) {
              if (target2.hp <= 0) {
                return 2;
              }
              var nd = player2.needsToDiscard();
              var keep = false;
              if (nd <= 0) {
                keep = true;
              } else if (nd == 1 && target2.hp >= 2 && target2.countCards("h", "tao") <= 1) {
                keep = true;
              }
              var mode = get.mode();
              if (target2.hp >= 2 && keep && target2.hasFriend()) {
                if (target2.hp > 2 || nd == 0) {
                  return 0;
                }
                if (target2.hp == 2) {
                  if (game.hasPlayer(function(current) {
                    if (target2 != current && get.attitude(target2, current) >= 3) {
                      if (current.hp <= 1) {
                        return true;
                      }
                    }
                  })) {
                    return 0;
                  }
                }
              }
              return 2;
            }
          },
          tag: {
            recover: 1,
            save: 1
          }
        }
      },
      xionghuangjiu: {
        fullskin: true,
        type: "basic",
        enable: function(event2, player2) {
          return !player2.hasSkill("jiu") && !player2.hasSkill("xionghuangjiu");
        },
        lianheng: true,
        logv: false,
        savable: function(card2, player2, dying) {
          return dying == player2;
        },
        usable: 1,
        selectTarget: -1,
        modTarget: true,
        filterTarget: function(card2, player2, target2) {
          return target2 == player2;
        },
        content: function() {
          if (target.isDying()) {
            target.recover();
            if (_status.currentPhase == target) {
              target.getStat().card.jiu--;
            }
          } else {
            if (cards && cards.length) {
              card = cards[0];
            }
            game.broadcastAll(
              function(target2, card2, gain2) {
                if (get.population(target2.side) == 1) {
                  target2.addSkill("xionghuangjiu");
                } else {
                  if (!target2.storage.jiu) {
                    target2.storage.jiu = 0;
                  }
                  target2.storage.jiu++;
                  target2.addSkill("jiu");
                }
                game.addVideo("jiuNode", target2, true);
                if (!target2.node.jiu && lib.config.jiu_effect) {
                  target2.node.jiu = ui.create.div(".playerjiu", target2.node.avatar);
                  target2.node.jiu2 = ui.create.div(".playerjiu", target2.node.avatar2);
                }
                if (gain2 && card2.clone && (card2.clone.parentNode == target2.parentNode || card2.clone.parentNode == ui.arena)) {
                  card2.clone.moveDelete(target2);
                }
              },
              target,
              card,
              target == targets[0]
            );
            if (target == targets[0]) {
              if (card.clone && (card.clone.parentNode == target.parentNode || card.clone.parentNode == ui.arena)) {
                game.addVideo("gain2", target, get.cardsInfo([card]));
              }
            }
          }
        },
        ai: {
          basic: {
            useful: function(card2, i) {
              if (_status.event.player.hp > 1) {
                if (i == 0) {
                  return 5;
                }
                return 1;
              }
              if (i == 0) {
                return 7.3;
              }
              return 3;
            },
            value: function(card2, player2, i) {
              if (player2.hp > 1) {
                if (i == 0) {
                  return 5;
                }
                return 1;
              }
              if (i == 0) {
                return 7.3;
              }
              return 3;
            }
          },
          order: function() {
            return get.order({ name: "sha" }) + 0.2;
          },
          result: {
            target: function(player2, target2) {
              if (target2 && target2.isDying()) {
                return 2;
              }
              if (lib.config.mode == "stone" && !player2.isMin()) {
                if (player2.getActCount() + 1 >= player2.actcount) {
                  return 0;
                }
              }
              var shas = player2.getCards("h", "sha");
              if (shas.length > 1 && player2.getCardUsable("sha") > 1) {
                return 0;
              }
              var card2;
              if (shas.length) {
                for (var i = 0; i < shas.length; i++) {
                  if (lib.filter.filterCard(shas[i], target2)) {
                    card2 = shas[i];
                    break;
                  }
                }
              } else if (player2.hasSha() && player2.needsToDiscard()) {
                if (player2.countCards("h", "hufu") != 1) {
                  card2 = { name: "sha" };
                }
              }
              if (card2) {
                if (game.hasPlayer(function(current) {
                  return get.attitude(target2, current) < 0 && target2.canUse(card2, current, true, true) && !current.getEquip("baiyin") && get.effect(current, card2, target2) > 0;
                })) {
                  return 1;
                }
              }
              return 0;
            }
          },
          tag: {
            save: 1
          }
        }
      },
      tongzhougongji: {
        fullskin: true,
        cardimage: "lulitongxin",
        notarget: true,
        enable: true,
        type: "trick",
        content: function() {
          "step 0";
          var num = 0;
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side == player.side) {
              if (game.players[i] != player) {
                event.friend = game.players[i];
              }
              num += game.players[i].storage.longchuanzhibao;
            }
          }
          player.chooseControl(function() {
            if (num > 2) {
              return 0;
            }
            if (num == 2 && get.population(player.side) == 1) {
              return 0;
            }
            return 1;
          }).set("choiceList", ["\u6478" + get.cnNumber(num) + "\u5F20\u724C", "\u4F60\u548C\u961F\u53CB\u5404\u6478\u4E00\u5F20\u724C"]);
          event.num = num;
          "step 1";
          if (result.index == 0) {
            if (event.num) {
              player.draw(event.num);
            }
          } else {
            if (event.friend) {
              player.line(event.friend);
              game.asyncDraw([player, event.friend]);
            } else {
              player.draw();
            }
          }
        },
        ai: {
          basic: {
            order: 7.2,
            useful: 4,
            value: 9.2
          },
          result: {
            target: 2
          },
          tag: {
            draw: 1
          }
        }
      },
      lizhengshangyou: {
        fullskin: true,
        cardimage: "lianjunshengyan",
        type: "trick",
        enable: true,
        selectTarget: -1,
        reverseOrder: true,
        filterTarget: function(card2, player2, target2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side == target2.side && game.players[i].storage.longchuanzhibao) {
              return target2.isDamaged();
            }
          }
          return target2.countCards("he");
        },
        content: function() {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side == target.side && game.players[i].storage.longchuanzhibao) {
              target.recover();
              return;
            }
          }
          target.chooseToDiscard("he", true);
        },
        ai: {
          basic: {
            order: 9,
            useful: [3, 1],
            value: 0
          },
          result: {
            target: function(player2, target2) {
              for (var i = 0; i < game.players.length; i++) {
                if (game.players[i].side == target2.side && game.players[i].storage.longchuanzhibao) {
                  return 1.5;
                }
              }
              return -1;
            }
          },
          tag: {
            recover: 0.5,
            multitarget: 1
          }
        }
      }
    },
    element: {
      content: {
        replacePlayer: [
          async (event2, trigger2, player2) => {
            const { source } = event2;
            if (source.removed) {
              return event2.finish();
            }
            const cards2 = source.getCards("hej");
            if (cards2.length) {
              source.$throw(cards2, 1e3);
              await game.cardsDiscard(cards2);
            }
          },
          async (event2, trigger2, player2) => {
            const { source } = event2;
            const list = source.side == game.me.side ? _status.friend : _status.enemy;
            if (list.length == 0) {
              game.friend.remove(source);
              game.enemy.remove(source);
              if (game.friend.length == 0) {
                game.over(false);
              } else if (game.enemy.length == 0) {
                game.over(true);
              }
              if (game.friendZhu && game.friendZhu.classList.contains("dead") && game.friend.length) {
                game.friendZhu = game.friend[0];
                game.friendZhu.setIdentity(_status.color + "Zhu");
              }
              if (game.enemyZhu && game.enemyZhu.classList.contains("dead") && game.enemy.length) {
                game.enemyZhu = game.enemy[0];
                game.enemyZhu.setIdentity(!_status.color + "Zhu");
              }
              return event2.finish();
            }
            if (source.side == game.me.side && list.length > 1 && (game.me == game.friendZhu || lib.storage.zhu && lib.storage.single_control) && !_status.auto) {
              event2.dialog = ui.create.dialog("\u9009\u62E9\u66FF\u8865\u89D2\u8272", [list, "character"]);
              event2.filterButton = function() {
                return true;
              };
              event2.player = game.me;
              event2.forced = true;
              event2.custom.replace.confirm = function() {
                event2.character = ui.selected.buttons[0].link;
                event2.dialog.close();
                if (ui.confirm) {
                  ui.confirm.close();
                }
                delete event2.player;
                game.resume();
              };
              game.check();
              game.pause();
            } else {
              event2.character = list[Math.floor(Math.random() * list.length)];
            }
          },
          async (event2, trigger2, player2) => {
            const { source } = event2;
            game.uncheck();
            _status.friend.remove(event2.character);
            _status.enemy.remove(event2.character);
            source.revive(null, false);
            game.additionaldead.push({
              name: source.name,
              stat: source.stat
            });
            game.addVideo("reinit", source, [event2.character, get.translation(source.side + "Color")]);
            source.uninit();
            source.init(event2.character);
            game.log(source, "\u51FA\u573A");
            source.node.identity.dataset.color = get.translation(source.side + "Color");
            await source.draw(4);
            var evt = event2.getParent("dying");
            if (evt && evt.parent) {
              evt = evt.parent;
              evt.untrigger(false, source);
              for (var i = 0; i < 100; i++) {
                evt = evt.parent;
                if (evt.player == source) {
                  evt.finish();
                }
                if (evt.name == "phase") {
                  break;
                }
              }
            }
            if (lib.storage.single_control) {
              game.onSwapControl();
            }
            await game.triggerEnter(source);
          },
          async (event2, trigger2, player2) => {
            const { source } = event2;
          }
        ],
        replacePlayerTwo: [
          async (event2, trigger2, player2) => {
            const { source } = event2;
            if (source.removed) {
              return event2.finish();
            }
            const cards2 = source.getCards("hej");
            if (cards2.length) {
              source.$throw(cards2, 1e3);
              await game.cardsDiscard(cards2);
            }
            await game.delay();
          },
          async (event2, trigger2, player2) => {
            const { source } = event2;
            source.revive(null, false);
            game.additionaldead.push({
              name: source.name,
              stat: source.stat
            });
            game.addVideo("reinit", source, [event2.character, get.translation(source.side + "Color")]);
            source.uninit();
            source.init(event2.character);
            game.log(source, "\u51FA\u573A");
            await source.draw(4);
            var evt = event2.getParent("dying");
            if (evt && evt.parent) {
              evt = evt.parent;
              evt.untrigger(false, source);
              for (var i = 0; i < 100; i++) {
                evt = evt.parent;
                if (evt.player == source) {
                  evt.finish();
                }
                if (evt.name == "phase") {
                  break;
                }
              }
            }
            await game.triggerEnter(source);
          }
        ],
        replacePlayerOL: [
          async (event2, trigger2, player2) => {
            const { source } = event2;
            if (source.removed) {
              return event2.finish();
            }
            const cards2 = source.getCards("hej");
            if (cards2.length) {
              source.$throw(cards2, 1e3);
              await game.cardsDiscard(cards2);
            }
            await game.delay();
          },
          async (event2, trigger2, player2) => {
            const { source } = event2;
            if (event2.source.side == game.me.side) {
              if (_status.friend.length == 1) {
                event2.directresult = _status.friend[0];
              } else if (event2.source == game.me) {
                if (_status.auto) {
                  event2.directresult = _status.friend.randomGet();
                }
              } else {
                if (!event2.source.isOnline()) {
                  event2.directresult = _status.friend.randomGet();
                }
              }
            } else {
              if (_status.enemy.length == 1) {
                event2.directresult = _status.enemy[0];
              } else {
                if (!event2.source.isOnline()) {
                  event2.directresult = _status.enemy.randomGet();
                }
              }
            }
            if (!event2.directresult) {
              if (event2.source == game.me) {
                event2.dialog = ui.create.dialog("\u9009\u62E9\u66FF\u8865\u89D2\u8272", [_status.friend, "character"]);
                event2.filterButton = function() {
                  return true;
                };
                event2.player = game.me;
                event2.forced = true;
                event2.custom.replace.confirm = function() {
                  event2.directresult = ui.selected.buttons[0].link;
                  event2.dialog.close();
                  if (ui.confirm) {
                    ui.confirm.close();
                  }
                  delete event2.player;
                  game.resume();
                };
                event2.switchToAuto = function() {
                  event2.directresult = _status.friend.randomGet();
                  event2.dialog.close();
                  if (ui.confirm) {
                    ui.confirm.close();
                  }
                  delete event2.player;
                };
                game.check();
                game.pause();
              } else {
                event2.source.send(function(player3) {
                  if (_status.auto) {
                    _status.event._result = _status.friend.randomGet();
                  } else {
                    var next = game.createEvent("replacePlayer");
                    next.source = player3;
                    next.setContent(function() {
                      event2.dialog = ui.create.dialog("\u9009\u62E9\u66FF\u8865\u89D2\u8272", [_status.friend, "character"]);
                      event2.filterButton = function() {
                        return true;
                      };
                      event2.player = event2.source;
                      event2.forced = true;
                      event2.custom.replace.confirm = function() {
                        event2.result = ui.selected.buttons[0].link;
                        event2.dialog.close();
                        if (ui.confirm) {
                          ui.confirm.close();
                        }
                        delete event2.player;
                        game.resume();
                        game.uncheck();
                      };
                      event2.switchToAuto = function() {
                        event2.result = _status.friend.randomGet();
                        event2.dialog.close();
                        if (ui.confirm) {
                          ui.confirm.close();
                        }
                        delete event2.player;
                        game.uncheck();
                      };
                      game.check();
                      game.pause();
                    });
                  }
                  game.resume();
                }, event2.source);
                event2.source.wait();
                game.pause();
              }
            }
          },
          async (event2, trigger2, player2) => {
            const { source } = event2;
            game.uncheck();
            if (!event2.directresult) {
              if (event2.resultOL) {
                event2.directresult = event2.resultOL[source.playerid];
              }
              if (!event2.directresult || event2.directresult == "ai") {
                if (source.side == game.me.side) {
                  event2.directresult = _status.friend.randomGet();
                } else {
                  event2.directresult = _status.enemy.randomGet();
                }
              }
            }
            var name = event2.directresult;
            var color = source.node.identity.dataset.color;
            game.additionaldead.push({
              name: source.name,
              stat: source.stat
            });
            game.broadcastAll(
              function(source2, name2, color2) {
                _status.friend.remove(name2);
                _status.enemy.remove(name2);
                source2.revive(null, false);
                source2.uninit();
                source2.init(name2);
                source2.node.identity.dataset.color = color2;
                if (source2 == game.me) {
                  ui.arena.classList.remove("selecting");
                }
              },
              source,
              name,
              color
            );
            game.log(source, "\u51FA\u573A");
            await source.draw(4);
            var evt = event2.getParent("dying");
            if (evt && evt.parent) {
              evt = evt.parent;
              evt.untrigger(false, source);
              for (var i = 0; i < 100; i++) {
                evt = evt.parent;
                if (evt.player == source) {
                  evt.finish();
                }
                if (evt.name == "phase") {
                  break;
                }
              }
            }
            game.addVideo("reinit", source, [name, color]);
            await game.triggerEnter(source);
          }
        ]
      },
      player: {
        gainZhibao: function(num, source) {
          if (source) {
            if (num === true || num > source.storage.longchuanzhibao) {
              num = source.storage.longchuanzhibao;
            }
          } else {
            if (typeof num != "number") {
              num = 1;
            }
          }
          if (!num || typeof num != "number") {
            return this;
          }
          this.storage.longchuanzhibao += num;
          this.updateMark("longchuanzhibao");
          if (source) {
            source.storage.longchuanzhibao -= num;
            source.updateMark("longchuanzhibao");
            game.log(this, "\u4ECE", source, "\u5904\u83B7\u5F97\u4E86" + get.cnNumber(num) + "\u4E2A", "#y\u9F99\u8239\u81F3\u5B9D");
          } else {
            game.log(this, "\u83B7\u5F97\u4E86" + get.cnNumber(num) + "\u4E2A", "#y\u9F99\u8239\u81F3\u5B9D");
          }
          if (source && source.side != this.side) {
            this.draw(num, "nodelay");
            var that = this;
            var friend = game.findPlayer(function(current2) {
              return current2.side == that.side && current2 != that;
            });
            if (friend) {
              friend.draw(num, "nodelay");
            }
          }
          var map = { wei: 0, shu: 0, wu: 0, qun: 0 };
          for (var i = 0; i < game.players.length; i++) {
            var current = game.players[i];
            map[current.side] += current.storage.longchuanzhibao;
          }
          for (var i = 0; i < game.players.length; i++) {
            var current = game.players[i];
            if (map[current.side] >= 4) {
              current.classList.add("current_action");
            } else {
              current.classList.remove("current_action");
            }
          }
          return this;
        },
        dieAfter2: function(source) {
          if (_status.connectMode && _status.mode != "guandu") {
            if (_status.mode == "1v1" || _status.mode == "3v3") {
              return;
            } else if (_status.mode == "2v2") {
              var friend;
              for (var i = 0; i < game.players.length; i++) {
                if (game.players[i].side == this.side) {
                  friend = game.players[i];
                  break;
                }
              }
              if (friend) {
                var next = game.createEvent("versusDraw");
                next.setContent(function() {
                  "step 0";
                  player.chooseBool("\u662F\u5426\u6478\u4E00\u5F20\u724C\uFF1F");
                  "step 1";
                  if (result.bool) {
                    player.draw();
                  }
                });
                next.player = friend;
              }
            } else if (_status.mode == "4v4") {
              if (this.identity == "zhu") {
                return;
              } else {
                if (source) {
                  if (source.side == this.side) {
                    if (source.identity == "zhu") {
                      source.discard(source.getCards("he"));
                    }
                  } else {
                    var num1 = 0, num2 = 1;
                    for (var i = 0; i < game.players.length; i++) {
                      if (game.players[i].side == source.side) {
                        num1++;
                      } else {
                        num2++;
                      }
                    }
                    source.draw(2 + Math.max(0, num2 - num1));
                  }
                }
              }
              return;
            }
          } else {
            if (_status.mode == "four" || _status.mode == "guandu") {
              if (this.identity == "zhu") {
                return;
              } else {
                if (source) {
                  if (source.side == this.side) {
                    if (_status.mode == "guandu" || source.identity == "zhu") {
                      source.discard(source.getCards("he"));
                    }
                  } else {
                    if (_status.mode == "guandu") {
                      return;
                    }
                    var num1 = 0, num2 = 1;
                    for (var i = 0; i < game.players.length; i++) {
                      if (game.players[i].side == source.side) {
                        num1++;
                      } else {
                        num2++;
                      }
                    }
                    source.draw(2 + Math.max(0, num2 - num1));
                  }
                }
              }
              return;
            } else if (_status.mode == "two") {
              var friend;
              for (var i = 0; i < game.players.length; i++) {
                if (game.players[i].side == this.side) {
                  friend = game.players[i];
                  break;
                }
              }
              if (_status.replacetwo) {
                if (this.replacetwo) {
                  if (source) {
                    if (source.side == this.side) {
                      var he = source.getCards("he");
                      if (he.length) {
                        source.discard(he);
                      }
                    } else {
                      source.draw(3);
                    }
                  }
                } else if (friend && friend.replacetwo) {
                  if (source) {
                    if (source.side == this.side) {
                      var he = source.getCards("he");
                      if (he.length) {
                        source.discard(he);
                      }
                    } else {
                      source.draw(3);
                    }
                  }
                }
              } else {
                if (friend) {
                  var next = game.createEvent("versusDraw");
                  next.setContent(function() {
                    "step 0";
                    player.chooseBool("\u662F\u5426\u6478\u4E00\u5F20\u724C\uFF1F");
                    "step 1";
                    if (result.bool) {
                      player.draw();
                    }
                  });
                  next.player = friend;
                }
              }
              return;
            } else if (_status.mode == "siguo") {
              return;
            } else if (_status.mode == "jiange") {
              return;
            } else if (_status.mode == "three") {
              if (this.identity == "zhu") {
                return;
              } else {
                game.friend.remove(this);
                game.enemy.remove(this);
                if (source) {
                  source.draw(2);
                }
              }
              return;
            }
            var list = this.side == game.me.side ? _status.friend : _status.enemy;
            if (list.length == 0 && lib.storage.noreplace_end || lib.storage.zhu && lib.storage.main_zhu && this.identity == "zhu" && game.players.length > 2) {
              return;
            } else if (game.friend.length == 1 && this == game.friend[0] && _status.friend.length == 0) {
              return;
            } else if (game.enemy.length == 1 && this == game.enemy[0] && _status.enemy.length == 0) {
              return;
            } else {
              if (source) {
                if (source.side != this.side) {
                  if (lib.storage.versus_reward) {
                    source.draw(lib.storage.versus_reward);
                  }
                } else {
                  if (lib.storage.versus_punish == "\u5F03\u724C") {
                    source.discard(source.getCards("he"));
                  } else if (lib.storage.versus_punish == "\u6478\u724C" && lib.storage.versus_reward) {
                    source.draw(lib.storage.versus_reward);
                  }
                }
              } else {
                game.delay();
              }
            }
          }
        },
        dieAfter: function(source) {
          if (_status.connectMode) {
            if (_status.mode == "1v1" || _status.mode == "3v3") {
              game.broadcastAll(function(dead) {
                if (dead.side == game.me.side) {
                  _status.friendDied.push(dead.name1);
                  _status.friendCount.innerHTML = "\u9635\u4EA1: " + get.cnNumber(_status.friendDied.length, true);
                } else {
                  _status.enemyDied.push(dead.name1);
                  _status.enemyCount.innerHTML = "\u6740\u654C: " + get.cnNumber(_status.enemyDied.length, true);
                }
              }, this);
              if (this.side == game.me.side) {
                if (_status.friend.length == 0) {
                  game.over(false);
                  return;
                }
              } else {
                if (_status.enemy.length == 0) {
                  game.over(true);
                  return;
                }
              }
              game.replacePlayerOL(this);
            } else if (_status.mode == "2v2") {
              if (_status.replacetwo) {
              }
              var friend;
              for (var i = 0; i < game.players.length; i++) {
                if (game.players[i].side == this.side) {
                  friend = game.players[i];
                  break;
                }
              }
              if (!friend) {
                game.over(this.side != game.me.side);
              } else {
                friend.showGiveup();
              }
            } else if (_status.mode == "4v4" || _status.mode == "guandu") {
              if (this.identity == "zhu") {
                game.over(this.side != game.me.side);
              } else {
                if (_status.mode == "guandu" && source && source.side != this.side) {
                  var hs = this.getCards("h");
                  if (hs.length) {
                    source.gain(hs, this, "giveAuto");
                  }
                }
                var side1 = [], side2 = [];
                for (var i = 0; i < game.players.length; i++) {
                  if (game.players[i].side) {
                    side1.push(game.players[i]);
                  } else {
                    side2.push(game.players[i]);
                  }
                }
                if (side1.length == 1) {
                  side1[0].showGiveup();
                }
                if (side2.length == 1) {
                  side2[0].showGiveup();
                }
              }
              return;
            }
          } else {
            var me = game.me._trueMe || game.me;
            if (_status.mode == "four" || _status.mode == "guandu") {
              if (this.identity == "zhu") {
                game.over(this.side != me.side);
              } else {
                if (_status.mode == "guandu" && source && source.side != this.side) {
                  var hs = this.getCards("h");
                  if (hs.length) {
                    source.gain(hs, this, "giveAuto");
                  }
                }
                var side1 = [], side2 = [];
                for (var i = 0; i < game.players.length; i++) {
                  if (game.players[i].side) {
                    side1.push(game.players[i]);
                  } else {
                    side2.push(game.players[i]);
                  }
                }
                if (me.side) {
                  if (side1.length <= side2.length - 2) {
                    me.showGiveup();
                  }
                } else {
                  if (side1.length >= side2.length + 2) {
                    me.showGiveup();
                  }
                }
              }
              return;
            } else if (_status.mode == "two") {
              var friend;
              for (var i = 0; i < game.players.length; i++) {
                if (game.players[i].side == this.side) {
                  friend = game.players[i];
                  break;
                }
              }
              if (_status.replacetwo) {
                if (this.replacetwo) {
                  game.replacePlayerTwo(this, this.replacetwo);
                  delete this.replacetwo;
                  if (get.config("olfeiyang_four") && this == _status.firstAct.previous) {
                    this.addSkill("olfeiyang");
                  }
                } else if (friend && friend.replacetwo) {
                  game.replacePlayerTwo(this, friend.replacetwo);
                  delete friend.replacetwo;
                  if (get.config("olfeiyang_four") && this == _status.firstAct.previous) {
                    this.addSkill("olfeiyang");
                  }
                } else {
                  game.over(this.side != me.side);
                }
              } else {
                if (!friend) {
                  game.over(this.side != me.side);
                } else {
                  friend.showGiveup();
                }
              }
              return;
            } else if (_status.mode == "siguo") {
              if (game.players.length == 1 || game.players.length == 2 && game.players[0].side == game.players[1].side) {
                game.over(me.side == game.players[0].side);
              }
              var assignzhibao = function() {
                var list2 = game.players.slice(0);
                var max = 0;
                var list22 = [];
                for (var i2 = 0; i2 < arguments.length; i2++) {
                  list2.remove(arguments[i2]);
                }
                for (var i2 = 0; i2 < list2.length; i2++) {
                  if (list2[i2].storage.longchuanzhibao > max) {
                    max = list2[i2].storage.longchuanzhibao;
                  }
                }
                for (var i2 = 0; i2 < list2.length; i2++) {
                  if (list2[i2].storage.longchuanzhibao == max) {
                    if (list22.length) {
                      list22 = list2;
                      break;
                    } else {
                      list22.push(list2[i2]);
                    }
                  }
                }
                for (var i2 = 0; i2 < arguments.length; i2++) {
                  for (var j = 0; j < arguments[i2].storage.longchuanzhibao; j++) {
                    var current = list22.randomGet();
                    if (!current.storage._longchuanzhibao) {
                      current.storage._longchuanzhibao = 1;
                    } else {
                      current.storage._longchuanzhibao++;
                    }
                  }
                  for (var j = 0; j < list22.length; j++) {
                    if (list22[j].storage._longchuanzhibao) {
                      arguments[i2].line(list22[j], "green");
                      list22[j].gainZhibao(list22[j].storage._longchuanzhibao, arguments[i2]);
                      delete list22[j].storage._longchuanzhibao;
                    }
                  }
                }
              };
              if (source) {
                if (source.side == this.side) {
                  assignzhibao(this, source);
                } else {
                  if (this.storage.longchuanzhibao) {
                    source.gainZhibao(true, this);
                  }
                }
              } else {
                assignzhibao(this);
              }
              return;
            } else if (_status.mode == "jiange") {
              if (get.population("wei") == 0) {
                game.over(me.identity == "shu");
              } else if (get.population("shu") == 0) {
                game.over(me.identity == "wei");
              }
              return;
            } else if (_status.mode == "three") {
              if (this.identity == "zhu") {
                if (game.friend.includes(this)) {
                  game.over(false);
                } else {
                  game.over(true);
                }
              } else {
                if (this == me) {
                  game.modeSwapPlayer(game.friendZhu);
                }
                game.friend.remove(this);
                game.enemy.remove(this);
              }
              return;
            }
            if (this.side == me.side) {
              _status.friendDied.push(this.name1);
              _status.friendCount.innerHTML = "\u9635\u4EA1: " + get.cnNumber(_status.friendDied.length, true);
            } else {
              _status.enemyDied.push(this.name1);
              _status.enemyCount.innerHTML = "\u6740\u654C: " + get.cnNumber(_status.enemyDied.length, true);
            }
            var list = this.side == me.side ? _status.friend : _status.enemy;
            if (list.length == 0 && lib.storage.noreplace_end || lib.storage.zhu && lib.storage.main_zhu && this.identity == "zhu" && game.players.length > 2) {
              if (game.friend.includes(this)) {
                game.over(false);
              } else {
                game.over(true);
              }
            } else if (game.friend.length == 1 && this == game.friend[0] && _status.friend.length == 0) {
              game.over(false);
            } else if (game.enemy.length == 1 && this == game.enemy[0] && _status.enemy.length == 0) {
              game.over(true);
            } else {
              game.replacePlayer(this);
            }
          }
        }
      }
    },
    get: {
      rawAttitude: function(from, to) {
        if (from.side == to.side) {
          if (to.identity == "zhu") {
            if (_status.connectMode) {
              if (_status.mode == "4v4" || _status.mode == "guandu") {
                return 7;
              }
            } else {
              if (lib.storage.main_zhu || _status.mode == "four" || _status.mode == "guandu") {
                return 7;
              }
            }
          }
          return 6;
        } else {
          if (_status.mode == "siguo") {
            var list = ["wei", "shu", "wu", "qun"];
            var map = { wei: 0, shu: 0, wu: 0, qun: 0 };
            var map2 = { wei: 0, shu: 0, wu: 0, qun: 0 };
            for (var i = 0; i < game.players.length; i++) {
              var current = game.players[i];
              map[current.side] += get.condition(current) * get.threaten(current, false, false);
              map2[current.side] += current.storage.longchuanzhibao;
            }
            var allin = false;
            for (var i in map) {
              if (get.population(i) == 1) {
                map[i] /= 1.5;
              }
              if (map2[i] >= 4) {
                allin = i;
                break;
              } else if (map2[i] == 3) {
                map[i] += 10;
              } else if (map2[i] == 2) {
                map[i]++;
              }
            }
            if (allin) {
              return to.side == allin ? -20 : 0;
            }
            list.sort(function(a, b) {
              return map[b] - map[a];
            });
            var id1 = list.indexOf(from.side);
            var id2 = list.indexOf(to.side);
            var att = -1;
            switch (id1) {
              case 0:
                att = _status.siguoai[id2 + 2];
                break;
              case 1:
                switch (id2) {
                  case 0:
                    att = _status.siguoai[0];
                    break;
                  case 2:
                    att = _status.siguoai[1];
                    break;
                  case 3:
                    att = _status.siguoai[2];
                    break;
                }
                break;
              case 2:
                switch (id2) {
                  case 0:
                    att = _status.siguoai[0];
                    break;
                  case 1:
                    att = _status.siguoai[1];
                    break;
                  case 3:
                    att = _status.siguoai[2];
                    break;
                }
                break;
              case 3: {
                if (id2 == 0) {
                  att = _status.siguoai[1];
                  break;
                } else {
                  att = _status.siguoai[2];
                  break;
                }
              }
            }
            if (map2[to.side] >= 4) {
              att -= 10;
            } else if (map2[to.side] == 3) {
              att -= 3;
            } else if (map2[to.side] == 2) {
              att -= 0.5;
            }
            if (to.storage.longchuanzhibao) {
              return att * 1.2;
            }
            return att;
          } else {
            if (to.identity == "zhu") {
              if (_status.connectMode) {
                if (_status.mode == "4v4" || _status.mode == "guandu") {
                  return -10;
                }
              } else {
                if (lib.storage.main_zhu || _status.mode == "four" || _status.mode == "guandu") {
                  return -10;
                }
              }
            }
            return -6;
          }
        }
      }
    },
    help: {
      \u5BF9\u51B3\u6A21\u5F0F: '<div style="margin:10px">\u540C\u821F\u5171\u6D4E\uFF08\u56DB\u56FD\uFF09</div><ul style="margin-top:0"><li>\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u6BCF\u4E2A\u52BF\u529B\u7684\u968F\u673A\u4E00\u540D\u89D2\u8272\u5F97\u5230\u4E00\u4E2A\u9F99\u8239\u81F3\u5B9D\uFF0C1\u53F7\u4F4D\u89D2\u8272\u6240\u5728\u7684\u52BF\u529B\u989D\u5916\u83B7\u5F97\u4E00\u4E2A\u9F99\u8239\u81F3\u5B9D\uFF0C\u573A\u4E0A\u51715\u679A\u9F99\u8239\u81F3\u5B9D\u3002\u9F99\u8239\u81F3\u5B9D\u662F\u4E00\u4E2A\u7279\u6B8A\u6807\u8BB0\u3002<li>\u4E89\u593A\u9F99\u8239\u81F3\u5B9D\u7684\u65B9\u5F0F\uFF1A\u5F53\u654C\u4EBA\u53D7\u5230\u4E86\u4F60\u9020\u6210\u7684\u4F24\u5BB3\u540E\uFF0C\u82E5\u5176\u6709\u9F99\u8239\u81F3\u5B9D\uFF0C\u5219\u4F60\u83B7\u5F97\u5176\u4E00\u4E2A\u9F99\u8239\u81F3\u5B9D\u3002\u82E5\u4F60\u6740\u6B7B\u4E86\u8BE5\u654C\u4EBA\uFF0C\u5219\u4F60\u83B7\u5F97\u5176\u6240\u6709\u7684\u9F99\u8239\u81F3\u5B9D\u3002<li>\u83B7\u5F97\u9F99\u8239\u81F3\u5B9D\u65F6\u7684\u6478\u724C\uFF1A\u9664\u6E38\u620F\u5F00\u59CB\u65F6\u5916\uFF0C\u82E5\u4F60\u4ECE\u975E\u961F\u53CB\u5904\u83B7\u5F97\u4E86\u9F99\u8239\u81F3\u5B9D\uFF0C\u5219\u4F60\u548C\u961F\u53CB\u5404\u6478X\u5F20\u724C\u3002\uFF08X\u4E3A\u8BE5\u6B21\u83B7\u5F97\u7684\u9F99\u8239\u81F3\u5B9D\u6570\uFF1B\u83B7\u5F97\u961F\u53CB\u7684\u9F99\u8239\u81F3\u5B9D\u4E0D\u6478\u724C\uFF09<li>\u65E0\u6765\u6E90\u6B7B\u4EA1\u65F6\uFF1A\u5F53\u4E00\u540D\u89D2\u8272\u6B7B\u4EA1\u65F6\uFF0C\u82E5\u6CA1\u6709\u4F24\u5BB3\u6765\u6E90\uFF0C\u5219\u5176\u6301\u6709\u7684\u6240\u6709\u9F99\u8239\u81F3\u5B9D\u4EA4\u7ED9\u573A\u4E0A\u9F99\u8239\u81F3\u5B9D\u6570\u552F\u4E00\u6700\u591A\u7684\u89D2\u8272\uFF0C\u82E5\u6CA1\u6709\u5219\u968F\u673A\u5206\u914D\uFF0C\u83B7\u5F97\u9F99\u8239\u81F3\u5B9D\u7684\u89D2\u8272\u548C\u5176\u961F\u53CB\u5404\u6478X\u5F20\u724C\u3002<li>\u6740\u6B7B\u961F\u53CB\u65F6\uFF1A\u5F53\u4F60\u6740\u6B7B\u961F\u53CB\u65F6\uFF0C\u5219\u5C06\u4F60\u548C\u961F\u53CB\u6301\u6709\u7684\u6240\u6709\u9F99\u8239\u81F3\u5B9D\u4EA4\u7ED9\u573A\u4E0A\u9F99\u8239\u81F3\u5B9D\u6570\u552F\u4E00\u6700\u591A\u7684\u654C\u4EBA\uFF0C\u82E5\u6CA1\u6709\u5219\u968F\u673A\u5206\u914D\uFF0C\u83B7\u5F97\u9F99\u8239\u81F3\u5B9D\u7684\u89D2\u8272\u548C\u5176\u961F\u53CB\u5404\u6478X\u5F20\u724C\u3002<li>\u80DC\u5229\u6761\u4EF6\uFF1A\u6EE1\u8DB3\u4E00\u4E0B\u4EFB\u610F\u6761\u4EF6\u6E38\u620F\u7ED3\u675F\uFF1A\uFF081\uFF09\u5728\u65B0\u7684\u4E00\u8F6E\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u7684\u52BF\u529B\u83B7\u5F97\u7684\u9F99\u8239\u81F3\u5B9D\u81F3\u5C11\u4E3A4\u4E2A\uFF0C\u5219\u4F60\u548C\u961F\u53CB\u83B7\u80DC\uFF1B\uFF082\uFF09\u6D88\u706D\u6240\u6709\u654C\u4EBA\u3002</ul><div style="margin:10px">2v2 \u66FF\u8865\u6A21\u5F0F</div><ul style="margin-top:0"><li>\u9009\u5C06\u65F6\u989D\u5916\u9009\u62E9\u4E00\u540D\u66FF\u8865\u6B66\u5C06\uFF0C\u9635\u4EA1\u65F6\u4F7F\u7528\u81EA\u5DF1\u7684\u66FF\u8865\u6B66\u5C06\u4E0A\u573A\uFF0C\u65E0\u66FF\u8865\u65F6\u6539\u4E3A\u7528\u961F\u53CB\u7684\u66FF\u8865\u6B66\u5C06\uFF0C\u4E24\u4EBA\u5747\u65E0\u66FF\u8865\u65F6\u6E38\u620F\u7ED3\u675F<li>\u6740\u6B7B\u654C\u65B9\u6B66\u5C06\u6478\u4E09\u5F20\u724C\uFF0C\u6740\u6B7B\u53CB\u65B9\u6B66\u5C06\u5F03\u7F6E\u6240\u6709\u724C</ul><div style="margin:10px">4v4</div><ul style="margin-top:0"><li>\u53CC\u65B9\u5404\u6709\u4E00\u540D\u4E3B\u516C\u548C\u4E09\u540D\u5FE0\u81E3\uFF0C\u6740\u6B7B\u5BF9\u65B9\u4E3B\u516C\u83B7\u80DC<li>8\u53F7\u4F4D\u6E38\u620F\u5F00\u59CB\u65F6\u989D\u5916\u6478\u4E00\u5F20\u724C\uFF0C7\u30018\u53F7\u4F4D\u53EF\u5728\u6E38\u620F\u5F00\u59CB\u65F6\u7F6E\u6362\u4E00\u6B21\u624B\u724C<li>\u6740\u6B7B\u5BF9\u65B9\u5FE0\u81E3\u64782+x\u5F20\u724C\uFF0Cx\u4E3A\u5BF9\u65B9\uFF08\u542B\u521A\u88AB\u6740\u7684\u5FE0\u81E3\uFF09\u4E0E\u5DF1\u65B9\u7684\u5B58\u6D3B\u4EBA\u6570\u4E4B\u5DEE\uFF1B\u4E3B\u516C\u6740\u6B7B\u5DF1\u65B9\u5FE0\u81E3\u987B\u5F03\u7F6E\u6240\u6709\u724C'
    }
  };
};
export {
  versus_default as default,
  type
};
