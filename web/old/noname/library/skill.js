import "../../noname.js";
import { game } from "../game/index.js";
import { get } from "../get/index.js";
import { lib } from "./index.js";
import { ui } from "../ui/index.js";
import { _status } from "../status/index.js";
const skills = {
  _equipEnable: {
    chalotte: true,
    mod: {
      globalFrom(from, to, distance) {
        let num = from.getVCards("j", (vcard) => {
          var _a;
          if (get.type(vcard) != "delay") {
            false;
          } else if (!((_a = vcard.storage) == null ? void 0 : _a.equipEnable)) {
            return false;
          }
          return vcard.cards.some((card) => get.type(card) == "equip");
        }).map((vcard) => {
          var _a;
          const sum = (_a = vcard.cards) == null ? void 0 : _a.reduce((sum2, card) => {
            var _a2, _b;
            if (get.type(card) != "equip") {
              return sum2;
            }
            let globalFrom = ((_b = (_a2 = get.info(card)) == null ? void 0 : _a2.distance) == null ? void 0 : _b.globalFrom) || 0;
            return sum2 + globalFrom;
          }, 0);
          return sum || 0;
        }).reduce((a, b) => a + b, 0);
        return distance + num;
      },
      globalTo(from, to, distance) {
        let num = to.getVCards("j", (vcard) => {
          var _a;
          if (get.type(vcard) != "delay") {
            false;
          } else if (!((_a = vcard.storage) == null ? void 0 : _a.equipEnable)) {
            return false;
          }
          return vcard.cards.some((card) => get.type(card) == "equip");
        }).map((vcard) => {
          var _a;
          const sum = (_a = vcard.cards) == null ? void 0 : _a.reduce((sum2, card) => {
            var _a2, _b;
            if (get.type(card) != "equip") {
              return sum2;
            }
            let globalTo = ((_b = (_a2 = get.info(card)) == null ? void 0 : _a2.distance) == null ? void 0 : _b.globalTo) || 0;
            return sum2 + globalTo;
          }, 0);
          return sum || 0;
        }).reduce((a, b) => a + b, 0);
        return distance + num;
      },
      attackRangeBase(player) {
        const vcards = player.getVCards("j", (vcard) => {
          var _a;
          if (get.type(vcard) != "delay") {
            false;
          } else if (!((_a = vcard.storage) == null ? void 0 : _a.equipEnable)) {
            return false;
          }
          return vcard.cards.some((card) => get.type(card) == "equip");
        });
        if (!vcards.length) {
          return;
        }
        let num = vcards.reduce((total, vcard) => {
          if (!vcard.cards) {
            return total;
          }
          return total + vcards.reduce((sum, card) => {
            var _a, _b;
            if (get.type(card) != "equip") {
              return sum;
            }
            let attackFrom = ((_b = (_a = get.info(card)) == null ? void 0 : _a.distance) == null ? void 0 : _b.attackFrom) || 0;
            return sum + attackFrom;
          }, 0);
        }, 0);
        return Math.max(player.getEquipRange(player.getCards("e")), 1 - num);
      }
    }
  },
  stratagem_fury: {
    marktext: "\u{1F525}",
    intro: {
      name: "\u6012\u6C14",
      content: (storage, player) => {
        const stratagemFuryMax = _status.stratagemFuryMax, fury = storage || 0;
        return `\u5F53\u524D\u6012\u6C14\u503C\uFF1A${typeof stratagemFuryMax == "number" ? `${fury}/${stratagemFuryMax}` : fury}`;
      }
    }
  },
  _stratagem_add_buff: {
    log: false,
    enable: "chooseToUse",
    filter: (event, player) => {
      const fury = player.storage.stratagem_fury;
      if (!fury) {
        return false;
      }
      const stratagemSettings = event.stratagemSettings;
      if (!stratagemSettings || !stratagemSettings.roundOneUseFury && game.roundNumber < 2) {
        return false;
      }
      const cards = player.getCards("hs");
      if (!cards.length) {
        return false;
      }
      const cost = lib.stratagemBuff.cost, names = Array.from(cost.keys());
      if (!names.length) {
        return false;
      }
      return cards.some(
        (card) => game.checkMod(card, player, "unchanged", "cardEnabled2", player) && names.some(
          (availableName) => availableName == get.name(card, player) && event.filterCard(
            new lib.element.VCard({
              name: availableName,
              nature: get.nature(card, player),
              isCard: true,
              cards: [card]
            }),
            player,
            event
          ) && fury >= cost.get(availableName)
        )
      );
    },
    onChooseToUse: (event) => {
      const { player } = event, fury = player.storage.stratagem_fury;
      if (!fury) {
        return;
      }
      if (!event.stratagemSettings && !game.online) {
        event.set("stratagemSettings", {
          roundOneUseFury: _status.connectMode ? lib.configOL.round_one_use_fury : get.config("round_one_use_fury")
        });
      }
      const cost = lib.stratagemBuff.cost.get("shan");
      if (typeof cost != "number" || !event.shanRequired) {
        return;
      }
      if (!event.shanIgnored) {
        event.shanIgnored = 0;
      }
      event.shanIgnored += Math.min(
        player.countCards(lib.skill._stratagem_add_buff.position, {
          name: "shan"
        }),
        Math.floor(fury / cost)
      );
    },
    check: (card) => {
      const player = _status.event.player;
      if (_status.event.type == "phase") {
        const cardName = get.name(card, player);
        if (cardName == "sha") {
          if (game.hasPlayer((current) => {
            if (!player.canUse(card, current)) {
              return false;
            }
            const storage = player.storage, zhibi = storage.zhibi;
            return (zhibi && !zhibi.includes(current) || get.effect(current, card, player, player) >= 2 - Math.max(0, (storage.stratagem_fury || 0) - 1)) && current.mayHaveShan(player, "use") && player.hasSkill("jiu");
          })) {
            return 1;
          }
          return 0;
        }
        if (cardName == "tao") {
          if (player.hp <= 2 && player.getDamagedHp() >= 2) {
            return 1;
          }
          return 0;
        }
        return 1;
      }
      if (_status.event.type == "dying") {
        return get.attitude(player, _status.event.dying) > 3 ? 1 : 0;
      }
      return (_status.event.getParent().shanRequired || 1) > 1 && get.damageEffect(player, _status.event.getParent().player || player, player) < 0 ? 1 : 0;
    },
    position: "hs",
    filterCard: (card, player, event) => {
      if (!event) {
        event = _status.event;
      }
      const filterCard = event._backup.filterCard;
      const cost = lib.stratagemBuff.cost;
      return Array.from(cost.keys()).some(
        (availableName) => availableName == get.name(card, player) && filterCard(
          new lib.element.VCard({
            name: availableName,
            nature: get.nature(card, player),
            isCard: true,
            cards: [card]
          }),
          player,
          _status.event
        ) && player.storage.stratagem_fury >= cost.get(availableName)
      );
    },
    viewAs: (cards, player) => {
      if (cards.length) {
        const cardName = get.name(cards[0], player);
        return cardName ? new lib.element.VCard({
          name: cardName,
          nature: get.nature(cards[0], player),
          suit: get.suit(cards[0], player),
          number: get.number(cards[0], player),
          isCard: true,
          cards: [cards[0]],
          storage: {
            stratagem_buffed: 1
          }
        }) : new lib.element.VCard();
      }
      return null;
    },
    prompt: () => {
      const span = document.createElement("span");
      span.classList.add("text");
      span.style.fontFamily = "yuanli";
      const stratagemBuff = lib.stratagemBuff, cost = stratagemBuff.cost;
      stratagemBuff.prompt.forEach((prompt, cardName) => {
        const li = document.createElement("li");
        li.innerHTML = `\u3010${get.translation(cardName)}\u3011\uFF1A${cost.get(cardName)}\u70B9\u6012\u6C14\u3002${prompt()}`;
        span.appendChild(li);
      });
      return `\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u4F4D\u4E8E\u201C\u5F3A\u5316\u8868\u201D\u5185\u7684\u975E\u865A\u62DF\u5361\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6D88\u8017\u5BF9\u5E94\u6570\u91CF\u7684\u6012\u6C14\u5C06\u5176\u5F3A\u5316\u5E76\u4F7F\u7528\u3002${document.createElement("hr").outerHTML}${span.outerHTML}`;
    },
    onuse: (result, player) => {
      player.logSkill(result.skill);
      const stratagemBuff = lib.stratagemBuff, cardName = result.card.name;
      player.changeFury(-stratagemBuff.cost.get(cardName), true);
      const gameEvent = get.event(), effect = stratagemBuff.effect.get(cardName);
      if (typeof effect == "function") {
        gameEvent.pushHandler("onNextUseCard", effect);
      }
      gameEvent.pushHandler("onNextUseCard", (event, option) => {
        if (event.step == 0 && option.state == "end") {
          game.broadcastAll((cards) => cards.forEach((card) => card.clone.classList.add("stratagem-fury-glow")), event.cards);
        }
      });
    },
    ai: {
      order: (item, player) => {
        if (!player) {
          player = _status.event.player;
        }
        if (_status.event.type == "phase") {
          for (const card of player.getCards("hs")) {
            if (!game.checkMod(card, player, "unchanged", "cardEnabled2", player)) {
              continue;
            }
            const cardName = get.name(card, player);
            if (cardName == "sha") {
              if (game.hasPlayer((current) => {
                if (!player.canUse(card, current)) {
                  return false;
                }
                const storage = player.storage, zhibi = storage.zhibi;
                return (zhibi && !zhibi.includes(current) || get.effect(current, card, player, player) >= 2 - Math.max(0, (storage.stratagem_fury || 0) - 1)) && current.mayHaveShan(player, "use");
              })) {
                return get.order(card, player) + 0.5;
              }
            } else if (cardName == "tao" && player.hp <= 2 && player.getDamagedHp() >= 2) {
              return get.order(card, player) + 0.5;
            }
            return 8;
          }
        }
        return 3.5;
      },
      directHit_ai: true,
      skillTagFilter: (player, tag, arg) => {
        if (!(arg == null ? void 0 : arg.card)) {
          return false;
        }
        const card = get.autoViewAs(arg.card);
        if (card.name != "sha" || !card.storage.stratagem_buffed) {
          return false;
        }
        const target = arg.target;
        if (target.countCards("h", "shan") >= 1 && !target.storage.stratagem_fury) {
          return false;
        }
      }
    }
  },
  expandedSlots: {
    markimage: "image/card/expandedSlots.png",
    intro: {
      markcount: function(storage, player) {
        var all = 0, storage = player.expandedSlots;
        if (!storage) {
          return 0;
        }
        for (var key in storage) {
          var num = storage[key];
          if (typeof num == "number" && num > 0) {
            all += num;
          }
        }
        return all;
      },
      content: function(storage, player) {
        storage = player.expandedSlots;
        if (!storage) {
          return "\u5F53\u524D\u6CA1\u6709\u6269\u5C55\u88C5\u5907\u680F";
        }
        const keys = Object.keys(storage).sort(), combined = get.is.mountCombined();
        let str = "";
        for (const key of keys) {
          const num = storage[key];
          if (typeof num == "number" && num > 0) {
            let trans = get.translation(key);
            if (combined && key == "equip3") {
              trans = "\u5750\u9A91";
            }
            str += "<li>" + trans + "\u680F\uFF1A" + num + "\u4E2A<br>";
          }
        }
        if (str.length) {
          return str.slice(0, str.length - 4);
        }
        return "\u5F53\u524D\u6CA1\u6709\u6269\u5C55\u88C5\u5907\u680F";
      }
    }
  },
  //不计入次数模版
  nocount: {
    charlotte: true,
    forced: true,
    popup: false,
    firstDo: true,
    trigger: { player: "useCard1" },
    filter(event, player) {
      return event.addCount !== false;
    },
    async content(event, trigger, player) {
      trigger.addCount = false;
      const stat = player.getStat().card, name = trigger.card.name;
      if (typeof stat[name] == "number") {
        stat[name]--;
      }
      game.log(trigger.card, "\u4E0D\u8BA1\u5165\u6B21\u6570");
    }
  },
  //战法的模版技能
  //某个条件下造成的伤害+X（X默认为1）
  zf_anyDamage: {
    trigger: { source: "damageBegin1" },
    filter(event, player) {
      return true;
    },
    num: 1,
    async content(event, trigger, player) {
      let num = get.info(event.name).num;
      if (typeof num == "function") {
        num = num(event, trigger, player);
      }
      trigger.num += num;
    }
  },
  //某个时机检索并获得X张特定的牌（X默认为1），时机默认为回合开始时
  zf_anyGain: {
    trigger: { player: "phaseBegin" },
    cardFilter: (card) => true,
    //用法其实类似getCards那些的过滤器
    num: 1,
    pos: void 0,
    //从哪个区域获得牌，其实就是get.cardPile的一个参数
    async content(event, trigger, player) {
      const info = get.info(event.name);
      const num = info.num;
      const cardFilter = info.cardFilter;
      let filter = cardFilter;
      const pos = info.pos;
      if (typeof cardFilter == "string") {
        filter = (card) => get.name(card) == cardFilter;
      } else if (Array.isArray(cardFilter)) {
        filter = (card) => cardFilter.includes(get.name(card));
      } else if (typeof cardFilter == "object") {
        filter = (card) => {
          for (let j in cardFilter) {
            var value;
            if (j == "type" || j == "subtype" || j == "color" || j == "suit" || j == "number" || j == "type2") {
              value = get[j](card);
            } else if (j == "name") {
              value = get.name(card);
            } else {
              value = card[j];
            }
            if (typeof cardFilter[j] == "string" && value != cardFilter[j] || Array.isArray(cardFilter[j]) && !cardFilter[j].includes(value)) {
              return false;
            }
          }
          return true;
        };
      }
      const cards = [];
      while (cards.length < num) {
        const card = get.cardPile((card2) => filter(card2) && !cards.includes(card2), pos, "random");
        if (card) {
          cards.push(card);
        } else {
          break;
        }
      }
      if (cards.length) {
        game.log(player, "\u83B7\u5F97\u4E86", get.cnNumber(cards.length), "\u5F20\u724C");
        await player.gain(cards, "draw");
      }
    }
  },
  //某个条件下摸牌阶段摸牌数+X（X默认为1）
  zf_phaseDraw: {
    trigger: { player: "phaseDrawBegin2" },
    num: 1,
    filter(event, player) {
      return !event.numFixed;
    },
    async content(event, trigger, player) {
      trigger.num += get.info(event.name).num;
    }
  },
  //某个时机后摸X张牌（默认为造成伤害后，X默认为1）
  zf_anyDraw: {
    trigger: { source: "damageSource" },
    num: 1,
    async content(event, trigger, player) {
      await player.draw(get.info(event.name).num);
    }
  },
  //使用的特定的牌伤害+X（X默认为1）
  zf_cardDamage: {
    trigger: { player: "useCard" },
    num: 1,
    async content(event, trigger, player) {
      let num = get.info(event.name).num;
      if (typeof num == "function") {
        num = num(event, trigger, player);
      }
      game.log(trigger.card, `\u57FA\u7840\u4F24\u5BB3+${num}`);
      trigger.baseDamage += num;
    }
  },
  //特定条件下手牌上限+X（X默认为1）
  zf_maxHandcard: {
    modNum: 1,
    //可以是有player和num参数的函数，但最后必须返回数字；若填写了数字则是直接与mod的num返回值相加
    init(player, skill) {
      game.broadcastAll(
        (player2, skill2) => {
          var _a;
          const info = get.info(skill2);
          if ((_a = info == null ? void 0 : info.mod) == null ? void 0 : _a.maxHandcard) {
            return;
          }
          const func = info.modNum;
          const mod = function(player3, num) {
            if (typeof func == "number") {
              return num + func;
            }
            if (typeof func == "function") {
              return func(player3, num);
            }
          };
          lib.skill[skill2].mod.maxHandcard = mod;
        },
        player,
        skill
      );
    },
    mod: {}
  },
  //特定条件下使用某些牌次数+X（主要就是针对酒和杀，X默认为1）
  zf_cardUsable: {
    cardFilter: (card) => true,
    //用法其实类似getCards那些的过滤器
    modNum: 1,
    //可以是有card、player和num参数的函数，但最后必须返回数字；若填写了数字则是直接与mod的num返回值相加
    numFixed: false,
    init(player, skill) {
      game.broadcastAll(
        (player2, skill2) => {
          var _a;
          const info = get.info(skill2);
          if ((_a = info == null ? void 0 : info.mod) == null ? void 0 : _a.cardUsable) {
            return;
          }
          const func = info.modNum;
          const cardFilter = info.cardFilter;
          let filter = cardFilter;
          if (typeof cardFilter == "string") {
            filter = (card) => get.name(card) == cardFilter;
          } else if (Array.isArray(cardFilter)) {
            filter = (card) => cardFilter.includes(get.name(card));
          } else if (typeof cardFilter == "object") {
            filter = (card) => {
              for (let j in cardFilter) {
                var value;
                if (j == "type" || j == "subtype" || j == "color" || j == "suit" || j == "number" || j == "type2") {
                  value = get[j](card);
                } else if (j == "name") {
                  value = get.name(card);
                } else {
                  value = card[j];
                }
                if (typeof cardFilter[j] == "string" && value != cardFilter[j] || Array.isArray(cardFilter[j]) && !cardFilter[j].includes(value)) {
                  return false;
                }
              }
              return true;
            };
          }
          const mod = function(card, player3, num) {
            if (typeof func == "function") {
              return func(card, player3, num);
            }
            if (typeof func == "number") {
              if (filter(card)) {
                return num + func;
              }
            }
          };
          lib.skill[skill2].mod.cardUsable = mod;
        },
        player,
        skill
      );
    },
    mod: {}
  },
  //某个条件下，对敌方造成X点伤害（默认是受到伤害后随机一名敌方，且X默认为1）
  zf_directDamage: {
    trigger: { player: "damageEnd" },
    num: 1,
    nature: null,
    select: 1,
    targetFilter: (target) => true,
    //getEnemies的过滤器
    async content(event, trigger, player) {
      const info = get.info(event.name);
      let num = info.num;
      let nature = info.nature;
      const filter = info.targetFilter;
      const select = info.select;
      let targets;
      if (nature == "event") {
        nature = event.nature;
      }
      if (num == "event") {
        num = event.num;
      }
      if (typeof select == "string" && select !== "all") {
        targets = [trigger[select]];
      } else {
        targets = player.getEnemies(filter, false);
        if (select !== "all" && typeof select == "number") {
          targets = targets.randomGets(select);
        }
      }
      if (targets.length) {
        player.line(targets, nature || "yellow");
        await game.doAsyncInOrder(targets, (target, i) => target.damage(num, nature));
      }
    }
  },
  //获得战法后立即获得对应的牌
  zf_directGain: {
    cardFilter: (card) => true,
    //用法其实类似getCards那些的过滤器
    num: 1,
    pos: "cardPile",
    //从哪个区域获得牌，其实就是get.cardPile的一个参数
    init(player, skill) {
      const info = get.info(skill);
      const num = info.num;
      const cardFilter = info.cardFilter;
      let filter = cardFilter;
      const pos = info.pos;
      if (typeof cardFilter == "string") {
        filter = (card) => get.name(card) == cardFilter;
      } else if (Array.isArray(cardFilter)) {
        filter = (card) => cardFilter.includes(get.name(card));
      } else if (typeof cardFilter == "object") {
        filter = (card) => {
          for (let j in cardFilter) {
            var value;
            if (j == "type" || j == "subtype" || j == "color" || j == "suit" || j == "number" || j == "type2") {
              value = get[j](card);
            } else if (j == "name") {
              value = get.name(card);
            } else {
              value = card[j];
            }
            if (typeof cardFilter[j] == "string" && value != cardFilter[j] || Array.isArray(cardFilter[j]) && !cardFilter[j].includes(value)) {
              return false;
            }
          }
          return true;
        };
      }
      const cards = [];
      while (cards.length < num) {
        const card = get.cardPile((card2) => filter(card2) && !cards.includes(card2), pos, "random");
        if (card) {
          cards.push(card);
        } else {
          break;
        }
      }
      if (cards.length) {
        game.log(player, "\u83B7\u5F97\u4E86", get.cnNumber(cards.length), "\u5F20\u724C");
        player.$draw(cards.length);
        player.directgain(cards);
      }
    }
  },
  //获得战法后执行某个操作
  zf_onAdd: {
    trigger: {
      player: "addZhanfa"
    },
    silent: true,
    async content(event, trigger, player) {
      if (trigger.zhanfaId != event.name) {
        return;
      }
      const { callback } = get.info(event.name);
      await callback(event, trigger, player);
    },
    async callback(event, trigger, player) {
      return;
    }
  },
  //获得战法后减少体力上限
  zf_loseMaxHp: {
    trigger: {
      player: "addZhanfa"
    },
    silent: true,
    //获取要执行操作的目标
    getTargets(event, player) {
      return [player];
    },
    //每个目标要减少的上限
    getNum(event, player, target) {
      return target.maxHp > 1 ? 1 : 0;
    },
    async callback(event, player, target) {
      return;
    },
    async content(event, trigger, player) {
      if (trigger.zhanfaId != event.name) {
        return;
      }
      let { getNum, getTargets, callback } = get.info(event.name);
      const targets = event.targets = getTargets(event, player);
      const map = event.map = /* @__PURE__ */ new Map();
      await game.doAsyncInOrder(targets, async (target) => {
        const num = getNum(event, player, target);
        if (num > 0) {
          map.set(target, num);
          await target.loseMaxHp({ num });
        }
        await callback(event, player, target);
      });
      player.setStorage(event.name, map);
    },
    onremove(player, skill) {
      player.addTempSkill(`${skill}_onremove`);
    },
    subSkill: {
      onremove: {
        charlotte: true,
        silent: true,
        trigger: {
          player: "removeZhanfa"
        },
        onremove(player, skill) {
          delete player.storage[skill.slice(0, -9)];
        },
        async content(event, trigger, player) {
          const skill = event.name.slice(0, -9);
          if (trigger.zhanfaId != skill) {
            return;
          }
          const map = new Map(player.getStorage(skill));
          player.removeSkill(event.name);
          const targets = Array.from(map.keys());
          await game.doAsyncInOrder(targets, async (target) => {
            const num = map.get(target);
            if (num) {
              return target.gainMaxHp({ num });
            }
          });
        }
      }
    }
  },
  //某个条件下使用牌额外结算
  zf_extraEff: {
    trigger: { player: "useCard" },
    filter(event, player) {
      return true;
    },
    num: 1,
    async content(event, trigger, player) {
      const { num } = get.info(event.name);
      game.log(trigger.card, "\u989D\u5916\u7ED3\u7B97", `#g${get.cnNumber(num)}`, "\u6B21");
      trigger.effectCount += num;
    }
  },
  zhanfa: {
    markimage: "image/card/zhanfa.png",
    intro: {
      markcount(storage, player, skill) {
        return (storage == null ? void 0 : storage.length) || 0;
      },
      mark(dialog, storage, player) {
        const list = storage || [];
        if (!list.length) {
          return "\u6682\u65E0\u6218\u6CD5";
        }
        dialog.add([list.map((i) => [lib.zhanfa.getRarity(i, false), null, i]), "vcard"]);
      }
    }
  },
  danqi_hufu: {
    markimage: "image/card/danqi_hufu.png",
    intro: {
      content: "\u5F53\u524D\u62E5\u6709\u864E\u7B26\uFF1A#"
    }
  },
  charge: {
    markimage: "image/card/charge.png",
    intro: {
      content(storage, player) {
        let max = player.getMaxCharge();
        if (max == Infinity) {
          max = "\u221E";
        }
        return `\u5F53\u524D\u84C4\u529B\u503C\u6570\uFF1A${storage || 0}/${max}`;
      }
    }
  },
  cooperation: {
    charlotte: true,
    trigger: {
      global: ["phaseAfter", "dieAfter"]
    },
    forced: true,
    lastDo: true,
    filter: function(event, player) {
      if (event.name == "die" && event.player.isAlive()) {
        return false;
      }
      var storage = player.getStorage("cooperation");
      for (var info of storage) {
        if (info.target == event.player) {
          return true;
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      for (var i = 0; i < player.storage.cooperation.length; i++) {
        var info = player.storage.cooperation[i];
        if (info.target == trigger.player) {
          player.removeCooperation(info);
          i--;
        }
      }
    },
    onremove: function(player, skill) {
      var storage = player.getStorage(skill);
      var reasons = [];
      for (var i of storage) {
        reasons.add(i.type);
      }
      for (var i of reasons) {
        player.removeSkill(skill + "_" + i);
      }
      delete player.storage[i];
    },
    subSkill: {
      damage: {
        mark: true,
        trigger: { global: "damage" },
        forced: true,
        charlotte: true,
        popup: false,
        nopop: true,
        firstDo: true,
        filter: function(event, player) {
          if (!event.source) {
            return false;
          }
          var storage = player.getStorage("cooperation");
          for (var info of storage) {
            if (info.type == "damage" && (event.source == player || event.source == info.target)) {
              return true;
            }
          }
          return false;
        },
        checkx: (info) => info.damage && info.damage > 3,
        async content(event, trigger, player) {
          var source = trigger.source;
          var storage = player.getStorage("cooperation");
          for (var info of storage) {
            if (info.type == "damage" && (source == player || source == info.target)) {
              if (!info.damage) {
                info.damage = 0;
              }
              info.damage += trigger.num;
            }
          }
          player.markSkill("cooperation_damage");
        },
        marktext: "\u4EC7",
        intro: {
          name: "\u534F\u529B - \u540C\u4EC7",
          markcount: function(storage, player) {
            return Math.max.apply(
              Math,
              player.getStorage("cooperation").map(function(info) {
                return info.damage || 0;
              })
            );
          },
          content: function(storage, player) {
            var str = "", storage = player.getStorage("cooperation");
            for (var info of storage) {
              if (info.type == "damage") {
                str += "<br><li>\u534F\u529B\u89D2\u8272\uFF1A" + get.translation(info.target);
                str += "<br><li>\u534F\u529B\u539F\u56E0\uFF1A" + get.translation(info.reason);
                str += "<br><li>\u534F\u529B\u8FDB\u5EA6\uFF1A";
                var num = info.damage || 0;
                str += num;
                str += "/4";
                str += num > 3 ? " (\u5DF2\u5B8C\u6210)" : " (\u672A\u5B8C\u6210)";
                str += "<br>\u3000\u3000";
              }
            }
            return str.slice(4, str.length - 6);
          }
        }
      },
      draw: {
        mark: true,
        trigger: { global: "gainAfter" },
        forced: true,
        charlotte: true,
        popup: false,
        nopop: true,
        firstDo: true,
        filter: function(event, player) {
          if (event.getParent().name != "draw") {
            return false;
          }
          var storage = player.getStorage("cooperation");
          for (var info of storage) {
            if (info.type == "draw" && (event.player == player || event.player == info.target)) {
              return true;
            }
          }
          return false;
        },
        checkx: (info) => info.draw && info.draw > 7,
        async content(event, trigger, player) {
          var source = trigger.player;
          var storage = player.getStorage("cooperation");
          for (var info of storage) {
            if (info.type == "draw" && (source == player || source == info.target)) {
              if (!info.draw) {
                info.draw = 0;
              }
              info.draw += trigger.cards.length;
            }
          }
          player.markSkill("cooperation_draw");
        },
        marktext: "\u8FDB",
        intro: {
          name: "\u534F\u529B - \u5E76\u8FDB",
          markcount: function(storage, player) {
            return Math.max.apply(
              Math,
              player.getStorage("cooperation").map(function(info) {
                return info.draw || 0;
              })
            );
          },
          content: function(storage, player) {
            var str = "", storage = player.getStorage("cooperation");
            for (var info of storage) {
              if (info.type == "draw") {
                str += "<br><li>\u534F\u529B\u89D2\u8272\uFF1A" + get.translation(info.target);
                str += "<br><li>\u534F\u529B\u539F\u56E0\uFF1A" + get.translation(info.reason);
                str += "<br><li>\u534F\u529B\u8FDB\u5EA6\uFF1A";
                var num = info.draw || 0;
                str += num;
                str += "/8";
                str += num > 7 ? " (\u5DF2\u5B8C\u6210)" : " (\u672A\u5B8C\u6210)";
                str += "<br>\u3000\u3000";
              }
            }
            return str.slice(4, str.length - 6);
          }
        }
      },
      discard: {
        mark: true,
        trigger: { global: "loseAfter" },
        forced: true,
        charlotte: true,
        popup: false,
        nopop: true,
        firstDo: true,
        filter: function(event, player) {
          if (event.type != "discard") {
            return false;
          }
          var storage = player.getStorage("cooperation");
          for (var info of storage) {
            if (info.type == "discard" && (event.player == player || event.player == info.target)) {
              return true;
            }
          }
          return false;
        },
        checkx: (info) => info.discard && info.discard.length > 3,
        async content(event, trigger, player) {
          var source = trigger.player;
          var storage = player.getStorage("cooperation");
          for (var info of storage) {
            if (info.type == "discard" && (source == player || source == info.target)) {
              if (!info.discard) {
                info.discard = [];
              }
              for (var i of trigger.cards2) {
                var suit = get.suit(i, player);
                if (lib.suit.includes(suit)) {
                  info.discard.add(suit);
                }
              }
            }
          }
          player.markSkill("cooperation_discard");
        },
        marktext: "\u8D22",
        intro: {
          name: "\u534F\u529B - \u758F\u8D22",
          markcount: function(storage, player) {
            return Math.max.apply(
              Math,
              player.getStorage("cooperation").map(function(info) {
                return info.discard ? info.discard.length : 0;
              })
            );
          },
          content: function(storage, player) {
            var str = "", storage = player.getStorage("cooperation");
            for (var info of storage) {
              if (info.type == "discard") {
                str += "<br><li>\u534F\u529B\u89D2\u8272\uFF1A" + get.translation(info.target);
                str += "<br><li>\u534F\u529B\u539F\u56E0\uFF1A" + get.translation(info.reason);
                str += "<br><li>\u8FDB\u5EA6\uFF1A";
                var suits = info.discard || [];
                var suits2 = [
                  ["spade", "\u2660", "\u2664"],
                  ["heart", "\u2665", "\u2661"],
                  ["club", "\u2663", "\u2667"],
                  ["diamond", "\u2666", "\u2662"]
                ];
                for (var i of suits2) {
                  str += suits.includes(i[0]) ? i[1] : i[2];
                }
                str += suits.length > 3 ? " (\u5DF2\u5B8C\u6210)" : " (\u672A\u5B8C\u6210)";
                str += "<br>\u3000\u3000";
              }
            }
            return str.slice(4, str.length - 6);
          }
        }
      },
      use: {
        mark: true,
        trigger: { global: "useCard1" },
        forced: true,
        charlotte: true,
        popup: false,
        nopop: true,
        firstDo: true,
        filter: function(event, player) {
          var suit = get.suit(event.card);
          if (!lib.suit.includes(suit)) {
            return false;
          }
          var storage = player.getStorage("cooperation");
          for (var info of storage) {
            if (info.type == "use" && (event.player == player || event.player == info.target) && (!info.used || !info.used.includes(suit))) {
              return true;
            }
          }
          return false;
        },
        checkx: (info) => info.used && info.used.length > 3,
        async content(event, trigger, player) {
          var source = trigger.player, suit = get.suit(trigger.card);
          var storage = player.getStorage("cooperation");
          for (var info of storage) {
            if (info.type == "use" && (source == player || source == info.target)) {
              if (!info.used) {
                info.used = [];
              }
              info.used.add(suit);
            }
          }
          player.markSkill("cooperation_use");
        },
        marktext: "\u622E",
        intro: {
          name: "\u534F\u529B - \u622E\u529B",
          markcount: function(storage, player) {
            return Math.max.apply(
              Math,
              player.getStorage("cooperation").map(function(info) {
                return info.used ? info.used.length : 0;
              })
            );
          },
          content: function(storage, player) {
            var str = "", storage = player.getStorage("cooperation");
            for (var info of storage) {
              if (info.type == "use") {
                str += "<br><li>\u534F\u529B\u89D2\u8272\uFF1A" + get.translation(info.target);
                str += "<br><li>\u534F\u529B\u539F\u56E0\uFF1A" + get.translation(info.reason);
                str += "<br><li>\u8FDB\u5EA6\uFF1A";
                var suits = info.used || [];
                var suits2 = [
                  ["spade", "\u2660", "\u2664"],
                  ["heart", "\u2665", "\u2661"],
                  ["club", "\u2663", "\u2667"],
                  ["diamond", "\u2666", "\u2662"]
                ];
                for (var i of suits2) {
                  str += suits.includes(i[0]) ? i[1] : i[2];
                }
                str += suits.length > 3 ? " (\u5DF2\u5B8C\u6210)" : " (\u672A\u5B8C\u6210)";
                str += "<br>\u3000\u3000";
              }
            }
            return str.slice(4, str.length - 6);
          }
        }
      }
    }
  },
  zhengsu: {
    trigger: { player: "phaseDiscardEnd" },
    forced: true,
    charlotte: true,
    filter: function(event, player) {
      return player.storage.zhengsu_leijin || player.storage.zhengsu_bianzhen || player.storage.zhengsu_mingzhi;
    },
    filterx: function(skill, player) {
      const zhengsus = player.storage[skill];
      if (!zhengsus || !zhengsus.length) {
        return false;
      }
      return zhengsus.some((zhengsu) => player.storage[zhengsu]);
    },
    async content(event, trigger, player) {
      await player.chooseDrawRecover(2, "\u6574\u8083\u5956\u52B1\uFF1A\u6478\u4E24\u5F20\u724C\u6216\u56DE\u590D1\u70B9\u4F53\u529B", true);
    },
    subSkill: {
      leijin: {
        mod: {
          aiOrder: function(player, card, num) {
            if (typeof card.number != "number") {
              return;
            }
            var history = player.getHistory("useCard", (evt) => evt.isPhaseUsing());
            if (history.length == 0) {
              return num + 10 * (14 - card.number);
            }
            var num = get.number(history[0].card);
            if (!num) {
              return;
            }
            for (var i = 1; i < history.length; i++) {
              var num2 = get.number(history[i].card);
              if (!num2 || num2 <= num) {
                return;
              }
              num = num2;
            }
            if (card.number > num) {
              return num + 10 * (14 - card.number);
            }
          }
        },
        mark: true,
        trigger: { player: "useCard1" },
        lastDo: true,
        charlotte: true,
        forced: true,
        popup: false,
        nopop: true,
        onremove: true,
        filter: function(event, player) {
          return player.isPhaseUsing() && player.storage.zhengsu_leijin !== false;
        },
        async content(event, trigger, player) {
          var list = player.getHistory("useCard", function(evt) {
            return evt.isPhaseUsing(player);
          });
          var goon = true;
          for (var i = 0; i < list.length; i++) {
            var num = get.number(list[i].card);
            if (typeof num != "number") {
              goon = false;
              break;
            }
            if (i > 0) {
              var num2 = get.number(list[i - 1].card);
              if (typeof num2 != "number" || num2 >= num) {
                goon = false;
                break;
              }
            }
          }
          if (!goon) {
            game.broadcastAll(function(player2) {
              player2.storage.zhengsu_leijin = false;
              if (player2.marks.zhengsu_leijin) {
                player2.marks.zhengsu_leijin.firstChild.innerHTML = "\u2573";
              }
              delete player2.storage.zhengsu_leijin_markcount;
            }, player);
          } else {
            if (list.length > 2) {
              game.broadcastAll(
                function(player2, num3) {
                  if (player2.marks.zhengsu_leijin) {
                    player2.marks.zhengsu_leijin.firstChild.innerHTML = "\u25CB";
                  }
                  player2.storage.zhengsu_leijin = true;
                  player2.storage.zhengsu_leijin_markcount = num3;
                },
                player,
                num
              );
            } else {
              game.broadcastAll(
                function(player2, num3) {
                  player2.storage.zhengsu_leijin_markcount = num3;
                },
                player,
                num
              );
            }
          }
          player.markSkill("zhengsu_leijin");
        },
        intro: {
          content: "<li>\u6761\u4EF6\uFF1A\u56DE\u5408\u5185\u6240\u6709\u4E8E\u51FA\u724C\u9636\u6BB5\u4F7F\u7528\u7684\u724C\u70B9\u6570\u9012\u589E\u4E14\u4E0D\u5C11\u4E8E\u4E09\u5F20\u3002"
        }
      },
      bianzhen: {
        mark: true,
        trigger: { player: "useCard1" },
        firstDo: true,
        charlotte: true,
        forced: true,
        popup: false,
        nopop: true,
        onremove: true,
        filter: function(event, player) {
          return player.isPhaseUsing() && player.storage.zhengsu_bianzhen !== false;
        },
        async content(event, trigger, player) {
          var list = player.getHistory("useCard", function(evt) {
            return evt.isPhaseUsing();
          });
          var goon = true, suit = get.suit(list[0].card, false);
          if (suit == "none") {
            goon = false;
          } else {
            for (var i = 1; i < list.length; i++) {
              if (get.suit(list[i]) != suit) {
                goon = false;
                break;
              }
            }
          }
          if (!goon) {
            game.broadcastAll(function(player2) {
              player2.storage.zhengsu_bianzhen = false;
              if (player2.marks.zhengsu_bianzhen) {
                player2.marks.zhengsu_bianzhen.firstChild.innerHTML = "\u2573";
              }
            }, player);
          } else {
            if (list.length > 1) {
              game.broadcastAll(function(player2) {
                if (player2.marks.zhengsu_bianzhen) {
                  player2.marks.zhengsu_bianzhen.firstChild.innerHTML = "\u25CB";
                }
                player2.storage.zhengsu_bianzhen = true;
              }, player);
            } else {
              game.broadcastAll(
                function(player2, suit2) {
                  if (player2.marks.zhengsu_bianzhen) {
                    player2.marks.zhengsu_bianzhen.firstChild.innerHTML = get.translation(suit2);
                  }
                },
                player,
                suit
              );
            }
          }
          player.markSkill("zhengsu_bianzhen");
        },
        intro: {
          content: "<li>\u6761\u4EF6\uFF1A\u56DE\u5408\u5185\u6240\u6709\u4E8E\u51FA\u724C\u9636\u6BB5\u4F7F\u7528\u7684\u724C\u82B1\u8272\u76F8\u540C\u4E14\u4E0D\u5C11\u4E8E\u4E24\u5F20\u3002"
        },
        ai: {
          effect: {
            player_use: function(card, player, target) {
              if (typeof card != "object" || !player.isPhaseUsing()) {
                return;
              }
              var suitx = get.suit(card);
              var history = player.getHistory("useCard");
              if (!history.length) {
                var val = 0;
                if (player.hasCard(function(cardx) {
                  return get.suit(cardx) == suitx && card != cardx && (!card.cards || !card.cards.includes(cardx)) && player.hasValueTarget(cardx);
                }, "hs")) {
                  val = [2, 0.1];
                }
                if (val) {
                  return val;
                }
                return;
              }
              var num = 0;
              var suit = false;
              for (var i = 0; i < history.length; i++) {
                var suit2 = get.suit(history[i].card);
                if (!lib.suit.includes(suit2)) {
                  return;
                }
                if (suit && suit != suit2) {
                  return;
                }
                suit = suit2;
                num++;
              }
              if (suitx == suit && num == 1) {
                return [1, 0.1];
              }
              if (suitx != suit && (num > 1 || num <= 1 && player.hasCard(function(cardx) {
                return get.suit(cardx) == suit && player.hasValueTarget(cardx);
              }, "hs"))) {
                return "zeroplayertarget";
              }
            }
          }
        }
      },
      mingzhi: {
        mark: true,
        trigger: { player: "loseAfter" },
        firstDo: true,
        charlotte: true,
        forced: true,
        popup: false,
        nopop: true,
        onremove: true,
        filter: function(event, player) {
          if (player.storage.zhengsu_mingzhi === false || event.type != "discard") {
            return false;
          }
          var evt = event.getParent("phaseDiscard");
          return evt && evt.player == player;
        },
        async content(event, trigger, player) {
          var goon = true, list = [];
          player.getHistory("lose", function(event2) {
            if (!goon || event2.type != "discard") {
              return false;
            }
            var evt = event2.getParent("phaseDiscard");
            if (evt && evt.player == player) {
              for (var i of event2.cards2) {
                var suit = get.suit(i, player);
                if (list.includes(suit)) {
                  goon = false;
                  break;
                } else {
                  list.push(suit);
                }
              }
            }
          });
          if (!goon) {
            game.broadcastAll(function(player2) {
              player2.storage.zhengsu_mingzhi = false;
              if (player2.marks.zhengsu_mingzhi) {
                player2.marks.zhengsu_mingzhi.firstChild.innerHTML = "\u2573";
              }
              delete player2.storage.zhengsu_mingzhi_list;
            }, player);
          } else {
            if (list.length > 1) {
              game.broadcastAll(
                function(player2, list2) {
                  if (player2.marks.zhengsu_mingzhi) {
                    player2.marks.zhengsu_mingzhi.firstChild.innerHTML = "\u25CB";
                  }
                  player2.storage.zhengsu_mingzhi = true;
                  player2.storage.zhengsu_mingzhi_list = list2;
                  player2.storage.zhengsu_mingzhi_markcount = list2.length;
                },
                player,
                list
              );
            } else {
              game.broadcastAll(
                function(player2, list2) {
                  player2.storage.zhengsu_mingzhi_list = list2;
                  player2.storage.zhengsu_mingzhi_markcount = list2.length;
                },
                player,
                list
              );
            }
          }
          player.markSkill("zhengsu_mingzhi");
        },
        intro: {
          content: "<li>\u6761\u4EF6\uFF1A\u56DE\u5408\u5185\u6240\u6709\u4E8E\u5F03\u724C\u9636\u6BB5\u5F03\u7F6E\u7684\u724C\u82B1\u8272\u5747\u4E0D\u76F8\u540C\u4E14\u4E0D\u5C11\u4E8E\u4E24\u5F20\u3002"
        }
      }
    }
  },
  renku: {
    intro: {
      markcount: function() {
        return _status.renku.length;
      },
      mark: function(dialog, content, player) {
        if (!_status.renku.length) {
          return "\u4EC1\u5E93\u4E2D\u6CA1\u6709\u724C";
        } else {
          dialog.addAuto(_status.renku);
        }
      },
      content: function() {
        if (!_status.renku.length) {
          return "\u4EC1\u5E93\u4E2D\u6CA1\u6709\u724C";
        }
        return get.translation(_status.renku);
      }
    }
  },
  _showHiddenCharacter: {
    trigger: { player: ["changeHp", "phaseBeginStart", "loseMaxHpBegin", "gainMaxHpBegin"] },
    firstDo: true,
    forced: true,
    popup: false,
    priority: 25,
    filter: function(event, player, name) {
      return player.isUnseen(2) && get.mode() != "guozhan";
    },
    async content(event, trigger, player) {
      player.showCharacter(2);
      player.removeSkill("g_hidden_ai");
    }
  },
  _kamisha: {
    trigger: { source: "damageBegin2" },
    //forced:true,
    popup: false,
    prompt: function(event, player) {
      return "\u662F\u5426\u9632\u6B62\u5373\u5C06\u5BF9" + get.translation(event.player) + "\u9020\u6210\u7684\u4F24\u5BB3\uFF0C\u6539\u4E3A\u4EE4\u5176\u51CF\u5C11" + get.cnNumber(event.num) + "\u70B9\u4F53\u529B\u4E0A\u9650\uFF1F";
    },
    filter: function(event, player) {
      return event.hasNature("kami") && event.num > 0;
    },
    ruleSkill: true,
    check: function(event, player) {
      var att = get.attitude(player, event.player);
      if (event.player.hp == event.player.maxHp) {
        return att < 0;
      }
      if (event.player.hp == event.player.maxHp - 1 && (event.player.maxHp <= 3 || event.player.hasSkillTag("maixie"))) {
        return att < 0;
      }
      return att > 0;
    },
    async content(event, trigger, player) {
      trigger.cancel();
      trigger.player.loseMaxHp(trigger.num).source = player;
    }
  },
  _doublegroup_choice: {
    trigger: {
      global: "gameStart",
      player: "enterGame"
    },
    firstDo: true,
    forced: true,
    popup: false,
    priority: 25,
    charlotte: true,
    filter: function(event, player) {
      const groups = get.selectGroup(player.name1), type = get.selectGroup(player.name1, true);
      return get.mode() != "guozhan" && groups.length > 0 && type == "double" && !player._groupChosen;
    },
    async content(event, trigger, player) {
      var _a;
      const groups = get.selectGroup(player.name1), type = get.selectGroup(player.name1, true);
      player._groupChosen = type;
      const result = await player.chooseButton(["\u8BF7\u9009\u62E9\u4F60\u7684\u52BF\u529B", [groups.map((group) => ["", "", `group_${group}`]), "vcard"]], true).set("direct", true).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
        await player.changeGroup(result.links[0][2].slice(6));
      }
    }
  },
  aozhan: {
    charlotte: true,
    ruleSkill: true,
    mod: {
      cardname(card, player) {
        if (card.name == "tao") {
          const evt = get.event(), viewAs = (name) => get.autoViewAs({ name, cards: [card] }, [card]);
          if (typeof evt.filterCard == "function" && evt.filterCard(viewAs("shan"), player, evt) && !evt.filterCard(viewAs("sha"), player, evt)) {
            return "shan";
          }
          return "sha";
        }
      }
    },
    trigger: {
      player: ["useCardBefore", "respondBefore"]
    },
    silent: true,
    direct: true,
    firstDo: true,
    priority: Infinity,
    filter(event, player) {
      if (!event.card || !event.cards || !["sha", "shan"].includes(event.card.name) || event.card === event.cards[0] || event.cards.length != 1 || event.cards[0].name != "tao") {
        return false;
      }
      const evt = event.getParent();
      return typeof evt.filterCard == "function" && evt.filterCard({ name: "shan" }, player, evt) && evt.filterCard({ name: "sha" }, player, evt);
    },
    async content(event, trigger, player) {
      const { control } = await player.chooseControl(["sha", "shan"]).set("prompt", `\u93D6\u6218\uFF1A\u8BF7\u9009\u62E9${get.translation(trigger.cards[0])}\u89C6\u4E3A${trigger.name == "respond" ? "\u6253\u51FA" : "\u4F7F\u7528"}\u7684\u724C\u540D`).set("ai", () => {
        const choice = _status.event.getParent(5).choice;
        if (choice && ["sha", "shan"].includes(choice)) {
          return choice;
        }
        return ["sha", "shan"].randomGet();
      }).forResult();
      const card = get.autoViewAs({ name: control }, trigger.cards);
      trigger.card = card;
      trigger.getParent().result.card = card;
    },
    hiddenCard(player, name) {
      return ["sha", "shan"].includes(name) && player.countCards("hs", (card) => card.name == "tao");
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        if (!player.countCards("hs", (card) => card.name == "tao")) {
          return false;
        }
      }
    }
  },
  global: [],
  globalmap: {},
  storage: {},
  undist: { charlotte: true },
  others: {},
  zhu: {},
  zhuSkill: {},
  land_used: {},
  unequip: { ai: { unequip: true } },
  subplayer: {
    trigger: { player: "dieBefore" },
    forced: true,
    priority: -9,
    onremove: true,
    mark: "character",
    intro: {
      content: function(storage, player) {
        if (typeof storage.intro2 == "string") {
          return storage.intro2;
        }
        if (typeof storage.intro2 == "function") {
          return storage.intro2(storage, player);
        }
        return "\u6B7B\u4EA1\u524D\u5207\u6362\u56DE\u4E3B\u6B66\u5C06";
      },
      name: function(storage) {
        return get.rawName(storage.name);
      }
    },
    async content(event, trigger, player) {
      trigger.cancel();
      var evt = trigger.getParent("damage");
      if (evt.player == player) {
        evt.untrigger(false, player);
      }
      player.exitSubPlayer(true);
    },
    ai: {
      nosave: true
    }
  },
  autoswap: {
    firstDo: true,
    trigger: {
      player: ["chooseToUseBegin", "chooseToRespondBegin", "chooseToDiscardBegin", "chooseToCompareBegin", "chooseButtonBegin", "chooseCardBegin", "chooseTargetBegin", "chooseCardTargetBegin", "chooseControlBegin", "chooseBoolBegin", "choosePlayerCardBegin", "discardPlayerCardBegin", "gainPlayerCardBegin", "chooseToMoveBegin", "chooseToPlayBeatmapBegin", "chooseToGiveBegin", "chooseToGuanxingBegin", "chooseButtonTargetBegin", "chooseNumbersBegin"]
    },
    forced: true,
    priority: 100,
    forceDie: true,
    popup: false,
    filter: function(event, player) {
      if (event.autochoose && event.autochoose()) {
        return false;
      }
      if (lib.filter.wuxieSwap(event)) {
        return false;
      }
      if (_status.auto || !player.isUnderControl()) {
        return false;
      }
      return true;
    },
    async content(event, trigger, player) {
      game.swapPlayerAuto(player);
    }
  },
  dualside: {
    charlotte: true,
    subSkill: {
      turn: {
        trigger: { player: ["turnOverAfter", "dieBefore"] },
        silent: true,
        filter: function(event, player) {
          if (player.storage.dualside_over) {
            return false;
          }
          return Array.isArray(player.storage.dualside);
        },
        async content(event, trigger, player) {
          var cfg = player.storage.dualside;
          var bool = player.isTurnedOver();
          if (trigger.name == "die") {
            bool = !bool;
          }
          if (bool) {
            cfg[1] = player.hp;
            cfg[2] = player.maxHp;
            player.reinit(cfg[0], cfg[3], [cfg[4], cfg[5]]);
            player.unmarkSkill("dualside");
            player.markSkillCharacter("dualside", { name: cfg[0] }, "\u6B63\u9762", "\u5F53\u524D\u4F53\u529B\uFF1A" + cfg[1] + "/" + cfg[2]);
          } else {
            cfg[4] = player.hp;
            cfg[5] = player.maxHp;
            player.reinit(cfg[3], cfg[0], [cfg[1], cfg[2]]);
            player.unmarkSkill("dualside");
            player.markSkillCharacter("dualside", { name: cfg[3] }, "\u80CC\u9762", "\u5F53\u524D\u4F53\u529B\uFF1A" + cfg[4] + "/" + cfg[5]);
          }
          if (trigger.name == "die") {
            trigger.cancel();
            delete player.storage.dualside;
            player.storage.dualside_over = true;
            player.unmarkSkill("dualside");
          }
        }
      },
      init: {
        trigger: { global: "gameStart", player: "enterGame" },
        silent: true,
        async content(event, trigger, player) {
          var list = [player.name1, player.name2];
          for (var i = 0; i < list.length; i++) {
            if (list[i] && lib.character[list[i]]) {
              var info = lib.character[list[i]];
              if (info.skills.includes("dualside") && info.dualSideCharacter) {
                player.storage.dualside = [list[i], player.hp, player.maxHp];
                var name2 = info.dualSideCharacter;
                var info2 = lib.character[name2];
                player.storage.dualside.push(name2);
                player.storage.dualside.push(info2.hp);
                player.storage.dualside.push(info2.maxHp);
              }
              break;
            }
          }
          var cfg = player.storage.dualside;
          if (!Array.isArray(cfg)) {
            return;
          }
          if (get.mode() == "guozhan") {
            if (player.name1 == cfg[0]) {
              player.showCharacter(0);
            } else {
              player.showCharacter(1);
            }
          }
          player.markSkillCharacter("dualside", { name: cfg[3] }, "\u80CC\u9762", "\u5F53\u524D\u4F53\u529B\uFF1A" + cfg[4] + "/" + cfg[5]);
        }
      }
    },
    group: ["dualside_init", "dualside_turn"]
  },
  fengyin: {
    init: function(player, skill) {
      player.addSkillBlocker(skill);
      player.addTip(skill, "\u975E\u9501\u5B9A\u6280\u5931\u6548");
    },
    onremove: function(player, skill) {
      player.removeSkillBlocker(skill);
      player.removeTip(skill);
    },
    charlotte: true,
    skillBlocker: function(skill, player) {
      return !lib.skill[skill].persevereSkill && !lib.skill[skill].charlotte && !get.is.locked(skill, player);
    },
    mark: true,
    intro: {
      content: function(storage, player, skill) {
        var list = player.getSkills(null, false, false).filter(function(i) {
          return lib.skill.fengyin.skillBlocker(i, player);
        });
        if (list.length) {
          return "\u5931\u6548\u6280\u80FD\uFF1A" + get.translation(list);
        }
        return "\u65E0\u5931\u6548\u6280\u80FD";
      }
    }
  },
  baiban: {
    init: function(player, skill) {
      player.addSkillBlocker(skill);
    },
    onremove: function(player, skill) {
      player.removeSkillBlocker(skill);
    },
    charlotte: true,
    skillBlocker: function(skill, player) {
      return !lib.skill[skill].persevereSkill && !lib.skill[skill].charlotte;
    },
    mark: true,
    intro: {
      content: function(storage, player, skill) {
        var list = player.getSkills(null, false, false).filter(function(i) {
          return lib.skill.baiban.skillBlocker(i, player);
        });
        if (list.length) {
          return "\u5931\u6548\u6280\u80FD\uFF1A" + get.translation(list);
        }
        return "\u65E0\u5931\u6548\u6280\u80FD";
      }
    }
  },
  qianxing: {
    mark: true,
    nopop: true,
    init: function(player) {
      game.log(player, "\u83B7\u5F97\u4E86", "\u3010\u6F5C\u884C\u3011");
    },
    intro: {
      content: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4E0D\u80FD\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u7684\u5361\u724C\u7684\u76EE\u6807"
    },
    mod: {
      targetEnabled: function(card, player, target) {
        if (player != target) {
          return false;
        }
      }
    }
  },
  mianyi: {
    trigger: { player: "damageBefore" },
    mark: true,
    forced: true,
    init: function(player) {
      game.log(player, "\u83B7\u5F97\u4E86", "\u3010\u514D\u75AB\u3011");
    },
    async content(event, trigger, player) {
      trigger.cancel();
    },
    ai: {
      nofire: true,
      nothunder: true,
      nodamage: true,
      effect: {
        target: function(card, player, target, current) {
          if (get.tag(card, "damage")) {
            return "zeroplayertarget";
          }
        }
      }
    },
    intro: {
      content: "\u9632\u6B62\u4E00\u5207\u4F24\u5BB3"
    }
  },
  mad: {
    mark: true,
    locked: true,
    intro: {
      content: "\u5DF2\u8FDB\u5165\u6DF7\u4E71\u72B6\u6001",
      name: "\u6DF7\u4E71",
      onunmark: function(storage, player) {
        game.log(player, "\u89E3\u9664\u6DF7\u4E71\u72B6\u6001");
      }
    }
  },
  ghujia: {
    intro: {
      content: function(content, player) {
        return "\u5DF2\u6709" + get.cnNumber(player.hujia) + "\u70B9\u62A4\u7532\u503C";
      }
    },
    markimage: "image/card/shield.png"
  },
  /**
   * @deprecated
   */
  /*_recovercheck: {
                 trigger: { player: 'recoverBefore' },
                 forced: true,
                 priority: 100,
                 firstDo: true,
                 popup: false,
                 silent: true,
                 filter: function (event, player) {
                     return player.hp >= player.maxHp;
                 },
  			async content(event, trigger, player) {
                     trigger.cancel();
                 },
             },*/
  /**
   * @deprecated
   */
  /*_turnover:{
                 trigger:{player:'phaseBefore'},
                 forced:true,
                 forceOut:true,
                 priority:100,
                 popup:false,
                 firstDo:true,
  			async content(event, trigger, player) {
                     if(player.isTurnedOver()&&!trigger._noTurnOver){
                         trigger.cancel();
                         player.turnOver();
                         player.phaseSkipped=true;
                     }
                     else{
                         player.phaseSkipped=false;
                     }
                     var isRound=false;
                     if(!trigger.skill){
                         isRound=_status.roundSkipped;
                         if(_status.isRoundFilter){
                             isRound=_status.isRoundFilter(trigger,player);
                         }
                         else if(_status.seatNumSettled){
                             var seatNum=player.getSeatNum();
                             if(seatNum!=0){
                                 if(typeof _status.lastSeatNum!='number'||seatNum<_status.lastSeatNum) isRound=true;
                                 _status.lastSeatNum=seatNum;
                             }
                         }
                         else if(player==_status.roundStart) isRound=true;
                         if(isRound){
                             delete _status.roundSkipped;
                             game.roundNumber++;
                             trigger._roundStart=true;
                             game.updateRoundNumber();
                             for(var i=0;i<game.players.length;i++){
                                 if(game.players[i].isOut()&&game.players[i].outCount>0){
                                     game.players[i].outCount--;
                                     if(game.players[i].outCount==0&&!game.players[i].outSkills){
                                         game.players[i].in();
                                     }
                                 }
                             }
                             event.trigger('roundStart');
                         }
                     }
                     _status.globalHistory.push({
                         cardMove:[],
                         custom:[],
                         useCard:[],
                         changeHp:[],
                         everything:[],
                     });
                     var players=game.players.slice(0).concat(game.dead);
                     for(var i=0;i<players.length;i++){
                         var current=players[i];
                         current.actionHistory.push({useCard:[],respond:[],skipped:[],lose:[],gain:[],sourceDamage:[],damage:[],custom:[],useSkill:[]});
                         current.stat.push({card:{},skill:{}});
                         if(isRound){
                             current.getHistory().isRound=true;
                             current.getStat().isRound=true;
                         }
                     };
                     if(!player.phaseSkipped){
                         player.getHistory().isMe=true;
                         player.getStat().isMe=true;
                     }
                     if(isRound){
                         game.getGlobalHistory().isRound=true;
                     }
                 },
             },*/
  _usecard: {
    trigger: { global: "useCardAfter" },
    forced: true,
    popup: false,
    priority: -100,
    lastDo: true,
    silent: true,
    filter: function(event) {
      return !event._cleared && event.card.name != "wuxie";
    },
    async content(event, trigger, player) {
      game.broadcastAll(function() {
        ui.clear();
      });
      event._cleared = true;
    }
  },
  _discard: {
    trigger: { global: ["discardAfter", "loseToDiscardpileAfter", "loseAsyncAfter"] },
    forced: true,
    popup: false,
    priority: -100,
    lastDo: true,
    silent: true,
    filter: function(event) {
      return ui.todiscard[event.discardid] ? true : false;
    },
    async content(event, trigger, player) {
      game.broadcastAll(function(id) {
        var todiscard = ui.todiscard[id];
        delete ui.todiscard[id];
        if (todiscard) {
          var time = 1e3;
          if (typeof todiscard._discardtime == "number") {
            time += todiscard._discardtime - get.time();
          }
          if (time < 0) {
            time = 0;
          }
          setTimeout(function() {
            for (var i = 0; i < todiscard.length; i++) {
              todiscard[i].delete();
            }
          }, time);
        }
      }, trigger.discardid);
    }
  },
  _ismin: {
    mod: {
      cardEnabled: function(card, player) {
        if (player.isMin()) {
          if (get.type(card) == "equip") {
            return false;
          }
        }
      }
    }
  },
  _recasting: {
    enable: "phaseUse",
    logv: false,
    prompt: "\u5C06\u8981\u91CD\u94F8\u7684\u724C\u7F6E\u5165\u5F03\u724C\u5806\u5E76\u6478\u4E00\u5F20\u724C",
    filter: (event, player) => player.hasCard((card) => lib.skill._recasting.filterCard(card, player), lib.skill._recasting.position),
    position: "he",
    filterCard: (card, player) => player.canRecast(card, null, true),
    discard: false,
    lose: false,
    delay: false,
    async content(event, trigger, player) {
      player.recast(event.cards, void 0, (player2, cards) => {
        var numberOfCardsToDraw = cards.length;
        cards.forEach((value) => {
          if (lib.config.mode == "stone" && _status.mode == "deck" && !player2.isMin() && get.type(value).startsWith("stone")) {
            var stonecard = get.stonecard(1, player2.career);
            if (stonecard.length) {
              numberOfCardsToDraw -= stonecard.length;
              player2.gain(game.createCard(stonecard.randomGet()), "draw");
            } else {
              player2.draw({
                drawDeck: 1
              }).log = false;
            }
          } else if (get.subtype(value) == "spell_gold") {
            var libCard = get.libCard((info) => info.subtype == "spell_silver");
            if (!libCard.length) {
              return;
            }
            numberOfCardsToDraw--;
            player2.gain(game.createCard(libCard.randomGet()), "draw");
          } else if (get.subtype(value) == "spell_silver") {
            var libCard = get.libCard((info) => info.subtype == "spell_bronze");
            if (!libCard.length) {
              return;
            }
            numberOfCardsToDraw--;
            player2.gain(game.createCard(libCard.randomGet()), "draw");
          }
        });
        if (numberOfCardsToDraw) {
          player2.draw(numberOfCardsToDraw, "nodelay").log = false;
        }
      });
    },
    ai: {
      basic: {
        order: 6
      },
      result: {
        player: 1
      }
    }
  },
  _lianhuan: {
    trigger: { player: "damageAfter" },
    filter: function(event, player) {
      return event.lianhuanable == true;
    },
    forced: true,
    popup: false,
    logv: false,
    forceDie: true,
    silent: true,
    forceOut: true,
    //priority:-5,
    content: [
      async (event, trigger, player) => {
        event.logvid = trigger.getLogv();
      },
      async (event, trigger, player) => {
        event.targets = game.filterPlayer(function(current) {
          return current != event.player && current.isLinked();
        });
        lib.tempSortSeat = _status.currentPhase || player;
        event.targets.sort(lib.sort.seat);
        delete lib.tempSortSeat;
        event._args = [trigger.num, trigger.nature, trigger.cards, trigger.card];
        if (trigger.source) {
          event._args.push(trigger.source);
        } else {
          event._args.push("nosource");
        }
      },
      async (event, trigger, player) => {
        if (event.targets.length) {
          var target = event.targets.shift();
          if (target.isLinked()) {
            target.damage.apply(target, event._args.slice(0));
          }
          event.redo();
        }
      }
    ]
  },
  _lianhuan4: {
    trigger: { player: "changeHp" },
    priority: -10,
    forced: true,
    popup: false,
    forceDie: true,
    silent: true,
    filter: function(event, player) {
      var evt = event.getParent();
      return evt && evt.name == "damage" && evt.hasNature("linked") && player.isLinked();
    },
    async content(event, trigger, player) {
      player.link();
      if (trigger.getParent().notLink()) {
        trigger.getParent().lianhuanable = true;
      }
    }
  },
  //休整
  _rest_return: {
    trigger: { global: "phaseBefore" },
    forced: true,
    charlotte: true,
    silent: true,
    forceDie: true,
    forceOut: true,
    filter(event, player) {
      var _a, _b;
      const map = (_a = _status._rest_return) == null ? void 0 : _a[player.playerid];
      if (!(map == null ? void 0 : map.count) || (map == null ? void 0 : map.count) < 0) {
        return false;
      }
      if ((map == null ? void 0 : map.type) == "round" && (event.player != player || event.skill)) {
        return false;
      }
      if (player.isIn()) {
        (_b = _status._rest_return) == null ? true : delete _b[player.playerid];
      }
      return !event._rest_return && player.isOut();
    },
    async content(event, trigger, player) {
      var _a;
      const map = (_a = _status._rest_return) == null ? void 0 : _a[player.playerid];
      if ((map == null ? void 0 : map.count) && (map == null ? void 0 : map.count) > 0) {
        game.broadcastAll((map2) => {
          map2.count--;
        }, map);
      }
      player.markSkill("_rest_return");
      trigger[event.name] = true;
      if (!map.count) {
        await player.restEnd();
      }
    },
    intro: {
      markcount(storage, player) {
        var _a;
        const { type, count } = ((_a = _status._rest_return) == null ? void 0 : _a[player.playerid]) || {};
        return !count || !type || count < 0 ? "\u221E" : count;
      },
      content(storage, player) {
        var _a;
        const { type, count } = ((_a = _status._rest_return) == null ? void 0 : _a[player.playerid]) || {};
        if (!count || !type || count < 0) {
          return `\u65E0\u9650\u4F11\u6574\u4E2D\uFF0C\u6485\u9192\u65F6\u673A\u672A\u77E5`;
        }
        return `\u8FD8\u9700\u4F11\u6574${count}${type == "phase" ? "\u56DE\u5408" : "\u8F6E"}`;
      }
    }
  },
  /**
   * @deprecated
   */
  _chongzhu: {
    get filter() {
      return lib.skill._recasting.filter;
    },
    set filter(filter) {
      lib.skill._recasting.filter = filter;
    },
    get filterCard() {
      return lib.skill._recasting.filterCard;
    },
    set filterCard(filterCard) {
      lib.skill._recasting.filterCard = filterCard;
    },
    get content() {
      return lib.skill._recasting.content;
    },
    set content(content) {
      lib.skill._recasting.content = content;
    },
    get ai() {
      return lib.skill._recasting.ai;
    },
    set ai(ai) {
      lib.skill._recasting.ai = ai;
    }
  },
  dongcha: {
    mode: ["identity"],
    available(mode) {
      if (mode == "identity" && _status.mode !== "zhong") {
        return false;
      }
    },
    trigger: { player: "phaseZhunbeiBegin" },
    unique: true,
    filter(event, player) {
      return game.hasPlayer((current) => current.countDiscardableCards(player, "ej") > 0);
    },
    charlotte: true,
    forceunique: true,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u5F03\u7F6E\u573A\u4E0A\u7684\u4E00\u5F20\u724C", (card, player2, target) => {
        return target.countDiscardableCards(player2, "ej") > 0;
      }).set("ai", (target) => {
        const player2 = get.player();
        return get.effect(target, { name: "guohe_copy", position: "ej" }, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const [target] = event.targets;
      target.addExpose(0.1);
      await game.delayx();
      await player.discardPlayerCard("ej", true, target);
    },
    group: ["dongcha_begin", "dongcha_log"],
    subSkill: {
      begin: {
        charlotte: true,
        trigger: {
          global: "phaseBefore",
          player: "enterGame"
        },
        forced: true,
        popup: false,
        filter(event, player) {
          return game.hasPlayer((current) => current.identity == "fan") && (event.name != "phase" || game.phaseNumber == 0);
        },
        async content(event, trigger, player) {
          const list = game.filterPlayer((current) => current.identity == "fan");
          const target = list.randomGet();
          player.storage.dongcha = target;
          if (!_status.connectMode) {
            if (player == game.me) {
              target.setIdentity("fan");
              target.node.identity.classList.remove("guessing");
              target.fanfixed = true;
              player.line(target, "green");
              player.popup("dongcha");
            }
          } else {
            await player.chooseControl("ok").set("dialog", [get.translation(target) + "\u662F\u53CD\u8D3C", [[target.name], "character"]]);
          }
        }
      },
      log: {
        charlotte: true,
        trigger: { player: "useCard" },
        forced: true,
        popup: false,
        filter(event, player) {
          var _a;
          return ((_a = event.targets) == null ? void 0 : _a.length) == 1 && event.targets[0] == player.storage.dongcha && event.targets[0].ai.shown < 0.95;
        },
        async content(event, trigger, player) {
          trigger.targets[0].addExpose(0.2);
        }
      }
    }
  },
  sheshen: {
    mode: ["identity"],
    available(mode) {
      if (mode == "identity" && _status.mode !== "zhong") {
        return false;
      }
    },
    trigger: { global: "dieBefore" },
    forced: true,
    unique: true,
    charlotte: true,
    forceunique: true,
    filter(event, player) {
      return event.player == game.zhu && player.hp > 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const { player: target } = trigger;
      await target.gainMaxHp();
      await target.recoverTo(player.hp);
      const cards = player.getCards("he");
      if (cards.length) {
        await target.gain(cards, player, "giveAuto");
      }
      trigger.cancel();
      await player.die();
    }
  },
  identity_mingcha: {
    mode: ["identity"],
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    filter(event, player) {
      return game.hasPlayer((current) => current !== player) && (event.name != "phase" || game.phaseNumber == 0);
    },
    unique: true,
    charlotte: true,
    forceunique: true,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u8BF7\u9009\u62E9\u4E00\u540D\u4F60\u8981\u67E5\u770B\u8EAB\u4EFD\u7684\u76EE\u6807", lib.filter.notMe).set("ai", (target) => {
        const player2 = get.player();
        return get.threaten(target);
      }).forResult();
    },
    async content(event, trigger, player) {
      const [target] = event.targets;
      target.addExpose(0.15);
      await game.delayx();
      const { identity } = target;
      if (identity == "fan") {
        game.broadcastAll((player2) => {
          player2.showIdentity();
        }, target);
        event.videoId = lib.status.videoId++;
        const createDialog = (player2, target2, identity2, id) => {
          const dialog = ui.create.dialog(`${get.translation(player2)}\u5C55\u793A\u4E86${get.translation(target2)}\u7684\u8EAB\u4EFD\u724C<br>`, "forcebutton");
          dialog.videoId = id;
          ui.create.spinningIdentityCard(identity2, dialog);
        };
        game.broadcastAll(createDialog, player, target, identity, event.videoId);
        game.log(target, "\u7684\u8EAB\u4EFD\u4E3A", `#g${get.translation(identity + "2")}`);
        await game.delay(3);
        game.broadcastAll("closeDialog", event.videoId);
      }
    }
  },
  _sxrm_connect: {
    marktext: "\u{1F517}",
    intro: {
      name: "\u8FDE\u63A5",
      markcount(storage, player) {
        return player.countConnectedCards();
      },
      mark(dialog, content, player) {
        const cards = player.getConnectedCards();
        if (cards.length) {
          dialog.addAuto(cards);
        } else {
          return "\u65E0\u8FDE\u63A5\u724C";
        }
      }
    },
    isConnect(cards) {
      if (get.itemtype(cards) === "cards") {
        return cards.filter((card) => get.is.connectedCard(card));
      }
      return get.is.connectedCard(cards);
    },
    addConnect(cards) {
      game.addConnectedCards(cards);
    },
    removeConnect(cards) {
      game.removeConnectedCards(cards);
    },
    refreshMark() {
      game.updateConnectedCards();
    },
    trigger: {
      player: "loseAfter",
      global: ["loseAsyncAfter", "equipAfter", "addJudgeAfter", "addToExpansionAfter", "gainAfter"]
    },
    firstDo: true,
    forceDie: true,
    filter(event, player) {
      if (!event.getl) {
        return false;
      }
      return game.hasPlayer2((current) => {
        var _a, _b;
        const cards = (_b = (_a = event.getl(current)) == null ? void 0 : _a.hs) != null ? _b : [];
        return cards.some((card) => get.is.connectedCard(card));
      });
    },
    async cost(event, trigger, player) {
      const lose_map = /* @__PURE__ */ new Map();
      const cards = game.filterPlayer2().map((current) => {
        var _a;
        const lose = ((_a = trigger.getl(current).hs) != null ? _a : []).filter((card) => get.is.connectedCard(card));
        if (lose.length) {
          lose_map.set(current, lose);
        }
        return lose;
      }).flat();
      if (!cards.length) {
        return;
      }
      game.removeConnectedCards(cards);
      const bool1 = ["useCard", "respond"].includes((trigger.relatedEvent || trigger.getParent()).name), bool2 = trigger.type == "discard" && trigger.getlx !== false && !trigger.getParent(event.skill, true);
      if (["lose", "loseAsync"].includes(trigger.name) && (bool1 || bool2)) {
        const map = game.filterPlayer2().reduce((map2, current) => {
          var _a;
          const cards2 = current.getConnectedCards();
          if (cards2.length) {
            map2.set(current, cards2);
            const lose = (_a = lose_map.get(current)) != null ? _a : [];
            lose.addArray(cards2);
            lose_map.set(current, lose);
          }
          return map2;
        }, /* @__PURE__ */ new Map());
        if (map.size) {
          event.result = {
            bool: true,
            skill_popup: false,
            targets: Array.from(map.keys()),
            cost_data: map
          };
        }
      }
      if (lose_map.size) {
        trigger.set("sxrmConnectCardsMap", lose_map);
      }
    },
    async content(event, trigger, player) {
      const { targets, cost_data: map } = event;
      for (const target of targets.sortBySeat()) {
        const cards = map.get(target);
        if (cards == null ? void 0 : cards.length) {
          await target.modedDiscard(cards);
        }
      }
    }
  }
};
export {
  skills as default
};
