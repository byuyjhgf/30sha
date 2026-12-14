import { lib, game, Game, ui, get, ai, _status } from "noname";
import { showYexingsContent, chooseCharacterContent, chooseCharacterOLContent } from "./content.js";
class GameGuozhan extends Game {
  /**
   * 不确定是干啥的，反正恒返回真
   *
   * @returns {boolean}
   */
  canReplaceViewpoint() {
    return true;
  }
  /**
   * 当野心家未明置主将，且场上只剩副将所属阵容时，野心家可明置主将，并进行”拉拢人心“
   *
   * 详情请参阅规则集
   *
   * @returns {GameEvent}
   */
  showYexings() {
    const next = game.createEvent("showYexings", false);
    if (_status.showYexings) {
      next.setContent(async () => {
        return;
      });
      return next;
    }
    _status.showYexings = true;
    next.setContent(showYexingsContent);
    return next;
  }
  /**
   * 获取武将选择
   *
   * @author Spmario233
   * @param {string[]} list - 所有武将的数组
   * @param {number} num - 选择武将的数量
   * @returns {string[]} - 最终武将的数组
   */
  getCharacterChoice(list, num) {
    const choice = list.splice(0, num).sort(function(a, b) {
      return (get.is.double(a) ? 1 : -1) - (get.is.double(b) ? 1 : -1);
    });
    const map = { wei: [], shu: [], wu: [], qun: [], key: [], jin: [], ye: [] };
    for (let i2 = 0; i2 < choice.length; ++i2) {
      if (get.is.double(choice[i2])) {
        var group = get.is.double(choice[i2], true);
        for (var ii of group) {
          if (map[ii] && map[ii].length) {
            map[ii].push(choice[i2]);
            lib.character[choice[i2]][1] = ii;
            group = false;
            break;
          }
        }
        if (group) {
          choice.splice(i2--, 1);
        }
      } else {
        var group = lib.character[choice[i2]][1];
        if (map[group]) {
          map[group].push(choice[i2]);
        }
      }
    }
    if (map.ye.length) {
      for (const i2 in map) {
        if (i2 != "ye" && map[i2].length) {
          return choice.randomSort();
        }
      }
      choice.remove(map.ye[0]);
      map.ye.remove(map.ye[0]);
      for (var i = 0; i < list.length; i++) {
        if (lib.character[list[i]][1] != "ye") {
          choice.push(list[i]);
          list.splice(i--, 1);
          return choice.randomSort();
        }
      }
    }
    for (const i2 in map) {
      if (map[i2].length < 2) {
        if (map[i2].length == 1) {
          choice.remove(map[i2][0]);
          list.push(map[i2][0]);
        }
        map[i2] = false;
      }
    }
    if (choice.length == num - 1) {
      for (let i2 = 0; i2 < list.length; ++i2) {
        if (map[lib.character[list[i2]][1]]) {
          choice.push(list[i2]);
          list.splice(i2--, 1);
          break;
        }
      }
    } else if (choice.length < num - 1) {
      let group2 = null;
      for (let i2 = 0; i2 < list.length; ++i2) {
        if (group2) {
          if (lib.character[list[i2]][1] == group2 || lib.character[list[i2]][1] == "ye") {
            choice.push(list[i2]);
            list.splice(i2--, 1);
            if (choice.length >= num) {
              break;
            }
          }
        } else {
          if (!map[lib.character[list[i2]][1]] && !get.is.double(list[i2])) {
            group2 = lib.character[list[i2]][1];
            if (group2 == "ye") {
              group2 = null;
            }
            choice.push(list[i2]);
            list.splice(i2--, 1);
            if (choice.length >= num) {
              break;
            }
          }
        }
      }
    }
    return choice.randomSort();
  }
  /**
   * 联机时获取当前玩家的信息
   *
   * @returns {Record<string, { identity: string, shown?: number }>} - 玩家信息的对象
   */
  getState() {
    const state = {};
    for (const playerId in lib.playerOL) {
      var player = lib.playerOL[playerId];
      state[playerId] = {
        identity: player.identity,
        //group:player.group,
        shown: player.ai.shown
      };
    }
    return state;
  }
  /**
   * 联机时更新玩家信息
   *
   * @param {Record<string, { identity: string, shown?: number }>} state - 玩家信息的对象
   */
  updateState(state) {
    for (const playerId in state) {
      const player = lib.playerOL[playerId];
      if (player) {
        player.identity = state[playerId].identity;
        player.ai.shown = state[playerId].shown;
      }
    }
  }
  /**
   * 联机时获取当前房间的信息
   *
   * @param {Dialog} uiintro
   */
  getRoomInfo(uiintro) {
    var num, last;
    if (lib.configOL.initshow_draw == "off") {
      num = "\u5173\u95ED";
    } else {
      num = { mark: "\u6807\u8BB0", draw: "\u6478\u724C" }[lib.configOL.initshow_draw];
    }
    uiintro.add('<div class="text chat">\u7FA4\u96C4\u5272\u636E\uFF1A' + (lib.configOL.separatism ? "\u5F00\u542F" : "\u5173\u95ED"));
    uiintro.add('<div class="text chat">\u9996\u4EAE\u5956\u52B1\uFF1A' + num);
    uiintro.add('<div class="text chat">\u73E0\u8054\u74A7\u5408\uFF1A' + (lib.configOL.zhulian ? "\u5F00\u542F" : "\u5173\u95ED"));
    uiintro.add('<div class="text chat">\u51FA\u724C\u65F6\u9650\uFF1A' + lib.configOL.choose_timeout + "\u79D2");
    uiintro.add('<div class="text chat">\u56FD\u6218\u724C\u5806\uFF1A' + (lib.configOL.guozhanpile ? "\u5F00\u542F" : "\u5173\u95ED"));
    uiintro.add('<div class="text chat">\u93D6\u6218\u6A21\u5F0F\uFF1A' + (lib.configOL.aozhan ? "\u5F00\u542F" : "\u5173\u95ED"));
    last = uiintro.add('<div class="text chat">\u89C2\u770B\u4E0B\u5BB6\u526F\u5C06\uFF1A' + (lib.configOL.viewnext ? "\u5F00\u542F" : "\u5173\u95ED"));
    last.style.paddingBottom = "8px";
  }
  /**
   * 为当前对局增加战绩记录
   *
   * @param {Boolean} bool - 当前对局是否胜利
   */
  async addRecord(bool) {
    if (typeof bool !== "boolean") {
      return;
    }
    const data = lib.config.gameRecord.guozhan.data;
    const identity = game.me.identity;
    if (!data[identity]) {
      data[identity] = [0, 0];
    }
    if (bool) {
      ++data[identity][0];
    } else {
      ++data[identity][1];
    }
    let group = [...lib.group, "ye"];
    group = group.filter((group2) => group2 !== "shen" && group2 !== "western" && data[group2]);
    const strs = group.map((id) => {
      const name = get.translation(`${id}2`);
      const [win, lose] = data[id];
      return `${name}: ${win}\u80DC ${lose}\u8D1F`;
    });
    const str = strs.join("<br />");
    lib.config.gameRecord.guozhan.str = `${str}<br />`;
    await game.promises.saveConfig("gameRecord", lib.config.gameRecord);
  }
  /**
   * 获取某名玩家可能的势力列表
   *
   * @param {Player} player - 玩家
   * @returns {Record<string, string>} - 势力及其对应的名称
   */
  getIdentityList(player) {
    var _a;
    if (!player.isUnseen()) {
      return;
    }
    if (player === game.me) {
      return;
    }
    let list = {
      wei: "\u9B4F",
      shu: "\u8700",
      wu: "\u5434",
      qun: "\u7FA4",
      jin: "\u664B",
      ye: "\u91CE",
      unknown: "\u731C"
    };
    const maxPlayer = _status.separatism ? Math.max(get.population() / 2 - 1, 1) : get.population() / 2;
    for (let group of ["wei", "shu", "wu", "qun", "jin"]) {
      if (group == ((_a = _status.bannedGroup) == null ? void 0 : _a.slice(6)) || get.population(group) >= maxPlayer && !game.hasPlayer((current) => {
        return get.is.jun(current) && current.identity == group;
      })) {
        delete list[group];
      }
    }
    return list;
  }
  /**
   * @param {string[]} list
   */
  getIdentityList2(list) {
    for (var i in list) {
      switch (i) {
        case "unknown":
          list[i] = "\u672A\u77E5";
          break;
        case "ye":
          list[i] = "\u91CE\u5FC3\u5BB6";
          break;
        case "qun":
          list[i] += "\u96C4";
          break;
        case "key":
          list[i] = "Key";
          break;
        case "jin":
          list[i] += "\u671D";
          break;
        default:
          list[i] += "\u56FD";
      }
    }
  }
  /**
   * 获取当前对局对应录像的名称
   *
   * @returns {[name: string, situation: string]}
   */
  getVideoName() {
    var str = get.translation(game.me.name1) + "/" + get.translation(game.me.name2);
    var str2 = _status.separatism ? get.modetrans({
      mode: lib.config.mode,
      separatism: true
    }) : get.cnNumber(parseInt(get.config("player_number"))) + "\u4EBA" + get.translation(lib.config.mode);
    if (game.me.identity == "ye") {
      str2 += " - \u91CE\u5FC3\u5BB6";
    }
    return [str, str2];
  }
  /**
   * 显示所有玩家的身份
   *
   * @param {boolean} started
   */
  showIdentity(started) {
    if (game.phaseNumber == 0 && !started) {
      return;
    }
    for (var i = 0; i < game.players.length; i++) {
      game.players[i].showCharacter(2, false);
    }
  }
  /**
   * > ?
   */
  tryResult() {
    var map = {}, sides = [], pmap = _status.connectMode ? lib.playerOL : game.playerMap, hiddens = [];
    for (var i of game.players) {
      if (i.identity == "unknown") {
        hiddens.push(i);
        continue;
      }
      var added = false;
      for (var j of sides) {
        if (i.isFriendOf(pmap[j])) {
          added = true;
          map[j].push(i);
          break;
        }
      }
      if (!added) {
        map[i.playerid] = [i];
        sides.push(i.playerid);
      }
    }
    if (!game.players.length) {
      game.checkResult();
      return;
    }
    if (!sides.length) {
      return;
    } else if (sides.length > 1) {
      if (!hiddens.length && sides.length == 2) {
        if (map[sides[0]].length == 1 && !map[sides[1]].filter(function(i2) {
          return i2.identity != "ye" && i2.isUnseen(0);
        }).length) {
          map[sides[0]][0].showGiveup();
        }
        if (map[sides[1]].length == 1 && !map[sides[0]].filter(function(i2) {
          return i2.identity != "ye" && i2.isUnseen(0);
        }).length) {
          map[sides[1]][0].showGiveup();
        }
      }
    } else {
      var isYe = function(player) {
        return player.identity != "ye" && lib.character[player.name1][1] == "ye";
      };
      if (!hiddens.length) {
        if (map[sides[0]].length > 1) {
          for (var i of map[sides[0]]) {
            if (isYe(i)) {
              game.showYexings();
              return;
            }
          }
        }
        broadcastAll(function(id) {
          game.winner_id = id;
        }, sides[0]);
        game.checkResult();
      } else {
        var identity = map[sides[0]][0].identity;
        if (identity == "ye") {
          return;
        }
        for (var i of map[sides[0]]) {
          if (isYe(i)) {
            return;
          }
        }
        for (var ind = 0; ind < hiddens.length; ind++) {
          var current = hiddens[ind];
          if (isYe(current) || current.getGuozhanGroup(2) != identity || !current.wontYe(null, ind + 1)) {
            return;
          }
        }
        broadcastAll(function(id) {
          game.winner_id = id;
        }, sides[0]);
        game.checkResult();
      }
    }
  }
  /**
   * 检查游戏结果
   */
  checkResult() {
    _status.overing = true;
    var me = game.me._trueMe || game.me;
    for (var i = 0; i < game.players.length; i++) {
      game.players[i].showCharacter(2);
    }
    var winner = (_status.connectMode ? lib.playerOL : game.playerMap)[game.winner_id];
    game.over(winner && winner.isFriendOf(me) ? true : false);
    game.showIdentity();
  }
  /**
   * > ?
   * @param {Player} player
   * @returns {boolean}
   */
  checkOnlineResult(player) {
    var winner = lib.playerOL[game.winner_id];
    return winner && winner.isFriendOf(game.me);
  }
  chooseCharacter() {
    const next = game.createEvent("chooseCharacter");
    next.set("showConfig", true);
    next.set("addPlayer", true);
    next.set("ai", check);
    next.setContent(chooseCharacterContent);
    return next;
    function check(player, list, back) {
      if (_status.brawl && _status.brawl.chooseCharacterAi) {
        if (_status.brawl.chooseCharacterAi(player, list, back) !== false) {
          return;
        }
      }
      var filterChoice = function(name1, name2) {
        if (_status.separatism) {
          return true;
        }
        var group1 = lib.character[name1][1];
        var group2 = lib.character[name2][1];
        var doublex = get.is.double(name1, true);
        if (doublex) {
          var double = get.is.double(name2, true);
          if (double) {
            return doublex.some((group) => double.includes(group));
          }
          return doublex.includes(group2) || lib.selectGroup.includes(group2);
        } else {
          if (group1 == "ye" || lib.selectGroup.includes(group1)) {
            return group2 != "ye";
          }
          var double = get.is.double(name2, true);
          if (double) {
            return double.includes(group1);
          }
          return group1 == group2 || lib.selectGroup.includes(group2);
        }
      };
      for (var i = 0; i < list.length - 1; i++) {
        for (var j = i + 1; j < list.length; j++) {
          if (filterChoice(list[i], list[j]) || filterChoice(list[j], list[i])) {
            var mainx = list[i];
            var vicex = list[j];
            if (!filterChoice(mainx, vicex) || filterChoice(vicex, mainx) && get.guozhanReverse(mainx, vicex)) {
              mainx = list[j];
              vicex = list[i];
            }
            player.init(mainx, vicex, false);
            const selectGroup = ["ye", ...lib.selectGroup];
            if (get.is.double(mainx, true)) {
              if (selectGroup.includes(lib.character[vicex][1])) {
                player.trueIdentity = get.is.double(mainx, true).randomGet();
              } else if (!get.is.double(vicex, true)) {
                player.trueIdentity = lib.character[vicex][1];
              } else if (get.is.double(mainx, true).removeArray(get.is.double(vicex, true)).length == 0 || get.is.double(vicex, true).removeArray(get.is.double(mainx, true)).length == 0) {
                player.trueIdentity = get.is.double(vicex, true).filter((group) => get.is.double(mainx, true).includes(group)).randomGet();
              } else {
                player.trueIdentity = get.is.double(mainx, true).find((group) => get.is.double(vicex, true).includes(group));
              }
            } else if (selectGroup.includes(lib.character[mainx][1]) && get.is.double(vicex, true)) {
              player.trueIdentity = get.is.double(vicex, true).randomGet();
            }
            if (back) {
              list.remove(player.name1);
              list.remove(player.name2);
              for (var i = 0; i < list.length; i++) {
                back.push(list[i]);
              }
            }
            return;
          }
        }
      }
    }
  }
  chooseCharacterOL() {
    var next = game.createEvent("chooseCharacter");
    next.setContent(chooseCharacterOLContent);
    return next;
  }
  /**
   * 类型兼容版本
   *
   * @param {string} type
   * @param {Player?} player
   * @param {any} [content]
   * @returns
   */
  // @ts-expect-error 祖宗之法就是这么写的
  addVideo(type, player, content) {
    return super.addVideo(type, player, content);
  }
}
function broadcast(func, ...args) {
  return game.broadcast(func, ...args);
}
function broadcastAll(func, ...args) {
  return game.broadcastAll(func, ...args);
}
export {
  GameGuozhan,
  broadcast,
  broadcastAll
};
