import { lib, get, _status, ui, game } from "noname";
const characters = {
  chengjichengcui: {
    sex: "male",
    group: "wei",
    hp: 6,
    skills: ["oltousui", "olchuming"],
    names: "\u6210|\u6D4E-\u6210|\u5005",
    groupBorder: "jin"
  },
  wangxiang: {
    sex: "male",
    group: "jin",
    hp: 3,
    skills: ["bingxin"]
  },
  jin_jiachong: {
    sex: "male",
    group: "jin",
    hp: 3,
    skills: ["xiongshu", "jianhui"]
  },
  xuangongzhu: {
    sex: "female",
    group: "jin",
    hp: 3,
    skills: ["gaoling", "qimei", "ybzhuiji"],
    hasHiddenSkill: true,
    names: "\u53F8\u9A6C|null"
  },
  xinchang: {
    sex: "male",
    group: "jin",
    hp: 3,
    skills: ["canmou", "congjian"]
  },
  yangzhi: {
    sex: "female",
    group: "jin",
    hp: 3,
    skills: ["xinwanyi", "maihuo"],
    clans: ["\u5F18\u519C\u6768\u6C0F"]
  },
  yangyan: {
    sex: "female",
    group: "jin",
    hp: 3,
    skills: ["xinxuanbei", "xianwan"],
    clans: ["\u5F18\u519C\u6768\u6C0F"]
  },
  ol_huaxin: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["caozhao", "olxibing"]
  },
  zhongyan: {
    sex: "female",
    group: "jin",
    hp: 3,
    skills: ["bolan", "yifa"],
    clans: ["\u988D\u5DDD\u949F\u6C0F"]
  },
  weiguan: {
    sex: "male",
    group: "jin",
    hp: 3,
    skills: ["zhongyun", "shenpin"]
  },
  cheliji: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["chexuan", "qiangshou"],
    names: "null|null"
  },
  simazhou: {
    sex: "male",
    group: "jin",
    hp: 4,
    skills: ["recaiwang", "naxiang"],
    names: "\u53F8\u9A6C|\u4F37"
  },
  ol_lisu: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["qiaoyan", "xianzhu"]
  },
  jin_yanghuiyu: {
    sex: "female",
    group: "jin",
    hp: 3,
    skills: ["huirong", "ciwei", "caiyuan"],
    hasHiddenSkill: true
  },
  shibao: {
    sex: "male",
    group: "jin",
    hp: 4,
    skills: ["zhuosheng"]
  },
  jin_zhangchunhua: {
    sex: "female",
    group: "jin",
    hp: 3,
    skills: ["huishi", "qingleng", "xuanmu"],
    hasHiddenSkill: true
  },
  jin_simayi: {
    sex: "male",
    group: "jin",
    hp: 3,
    skills: ["buchen", "smyyingshi", "xiongzhi", "xinquanbian"],
    hasHiddenSkill: true,
    names: "\u53F8\u9A6C|\u61FF"
  },
  jin_wangyuanji: {
    sex: "female",
    group: "jin",
    hp: 3,
    skills: ["shiren", "yanxi"],
    hasHiddenSkill: true
  },
  jin_simazhao: {
    sex: "male",
    group: "jin",
    hp: 3,
    skills: ["tuishi", "xinchoufa", "zhaoran", "chengwu"],
    isZhugong: true,
    hasHiddenSkill: true,
    names: "\u53F8\u9A6C|\u662D"
  },
  jin_xiahouhui: {
    sex: "female",
    group: "jin",
    hp: 3,
    skills: ["baoqie", "jyishi", "shiduo"],
    hasHiddenSkill: true,
    names: "\u590F\u4FAF|\u5FBD"
  },
  jin_simashi: {
    sex: "male",
    group: "jin",
    hp: 3,
    maxHp: 4,
    skills: ["taoyin", "yimie", "ruilve", "tairan"],
    hasHiddenSkill: true,
    isZhugong: true,
    names: "\u53F8\u9A6C|\u5E08"
  },
  zhanghuyuechen: {
    sex: "male",
    group: "jin",
    hp: 4,
    skills: ["xijue"],
    names: "\u5F20|\u864E-\u4E50|\u7D9D"
  },
  duyu: {
    sex: "male",
    group: "jin",
    hp: 4,
    skills: ["sanchen", "zhaotao"]
  }
};
const cards = {
  cheliji_sichengliangyu: {
    fullskin: true,
    vanish: true,
    derivation: "cheliji",
    destroy: "chexuan",
    type: "equip",
    subtype: "equip5",
    cardcolor: "heart",
    skills: ["cheliji_sichengliangyu"]
  },
  cheliji_tiejixuanyu: {
    fullskin: true,
    vanish: true,
    derivation: "cheliji",
    destroy: "chexuan",
    type: "equip",
    subtype: "equip5",
    cardcolor: "club",
    skills: ["cheliji_tiejixuanyu"]
  },
  cheliji_feilunzhanyu: {
    fullskin: true,
    vanish: true,
    derivation: "cheliji",
    destroy: "chexuan",
    type: "equip",
    subtype: "equip5",
    cardcolor: "spade",
    skills: ["cheliji_feilunzhanyu"]
  }
};
const pinyins = {};
const skills = {
  //二成
  oltousui: {
    audio: 2,
    enable: "chooseToUse",
    viewAsFilter(player) {
      return player.countCards("he") > 0;
    },
    viewAs: {
      name: "sha",
      /*suit: "none",
      number: null,*/
      cards: [],
      isCard: true
    },
    filterCard: true,
    selectCard: [1, Infinity],
    position: "he",
    check(card) {
      const player = get.player();
      return 4.5 + (player.hasSkill("olchuming") ? 1 : 0) - 1.5 * ui.selected.cards.length - get.value(card);
    },
    popname: true,
    ignoreMod: true,
    log: false,
    allowChooseAll: true,
    async precontent(event, trigger, player) {
      var evt = event.getParent();
      if (evt.dialog && typeof evt.dialog == "object") {
        evt.dialog.close();
      }
      player.logSkill("oltousui");
      var cards2 = event.result.cards;
      await player.loseToDiscardpile(cards2, ui.cardPile, false, "blank").set("log", false);
      var shownCards = cards2.filter((i) => get.position(i) == "e"), handcardsLength = cards2.length - shownCards.length;
      if (shownCards.length) {
        player.$throw(shownCards, null);
        game.log(player, "\u5C06", shownCards, "\u7F6E\u4E8E\u4E86\u724C\u5806\u5E95");
      }
      if (handcardsLength > 0) {
        player.$throw(handcardsLength, null);
        game.log(player, "\u5C06", get.cnNumber(handcardsLength), "\u5F20\u724C\u7F6E\u4E8E\u4E86\u724C\u5806\u5E95");
      }
      await game.delayex();
      var viewAs = new lib.element.VCard({ name: event.result.card.name, isCard: true });
      event.result.card = viewAs;
      event.result.cards = [];
      event.result._apply_args = {
        shanReq: cards2.length,
        oncard: () => {
          var evt2 = get.event();
          for (var target of game.filterPlayer(null, null, true)) {
            var id = target.playerid;
            var map = evt2.customArgs;
            if (!map[id]) {
              map[id] = {};
            }
            map[id].shanRequired = evt2.shanReq;
          }
        }
      };
    },
    ai: {
      order(item, player) {
        return get.order({ name: "sha" }) + 0.1;
      },
      result: { player: 1 },
      keepdu: true,
      respondSha: true,
      skillTagFilter: (player, tag, arg) => {
        if (tag == "respondSha" && arg === "respond") {
          return false;
        }
      }
    }
  },
  olchuming: {
    audio: 2,
    trigger: {
      source: "damageBegin1",
      player: "damageBegin3"
    },
    filter(event, player) {
      if (event.source === event.player) {
        return false;
      }
      if (!event.card || !event.cards || !event.cards.length) {
        return true;
      }
      let target = event[player === event.source ? "player" : "source"];
      return target && target.isIn();
    },
    forced: true,
    async content(event, trigger, player) {
      if (!trigger.card || !trigger.cards || !trigger.cards.length) {
        trigger.num++;
        event.finish();
        return;
      } else {
        var target = trigger[trigger.source == player ? "player" : "source"];
        trigger._olchuming = true;
        target.addTempSkill("olchuming_effect");
      }
    },
    ai: {
      effect: {
        player(card, player, target) {
          if (!get.tag(card, "damage")) {
            return;
          }
          if (!lib.card[card.name] || !card.cards || !card.cards.length) {
            return [1, 0, 2, 0];
          }
          return [1, -1];
        },
        target(card, player, target) {
          if (!get.tag(card, "damage")) {
            return;
          }
          if (!lib.card[card.name] || !card.cards || !card.cards.length) {
            return 2;
          }
          return [1, -1];
        }
      },
      combo: "oltousui",
      halfneg: true
    },
    subSkill: {
      effect: {
        charlotte: true,
        trigger: { global: "phaseEnd" },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          var mapx = {};
          var history = player.getHistory("damage").concat(player.getHistory("sourceDamage"));
          history.forEach((evt) => {
            if (!evt._olchuming) {
              return;
            }
            var target = evt[evt.source == player ? "player" : "source"];
            if (!target.isIn()) {
              return;
            }
            var cards3 = evt.cards.filterInD("d");
            if (!cards3.length) {
              return;
            }
            if (!mapx[target.playerid]) {
              mapx[target.playerid] = [];
            }
            mapx[target.playerid].addArray(cards3);
          });
          var entries = Object.entries(mapx).map((entry2) => {
            return [(_status.connectMode ? lib.playerOL : game.playerMap)[entry2[0]], entry2[1]];
          });
          if (!entries.length) {
            event.finish();
            return;
          }
          player.logSkill(
            "olchuming_effect",
            entries.map((i) => i[0])
          );
          entries.sort((a, b) => lib.sort.seat(a[0], b[0]));
          for (var entry of entries) {
            var current = entry[0], cards2 = entry[1];
            var list = ["jiedao", "guohe"].filter((i) => player.canUse(new lib.element.VCard({ name: i, cards: cards2 }), current, false));
            if (!list.length) {
              return;
            }
            var result = {};
            if (list.length == 1) {
              result = { bool: true, links: [["", "", list[0]]] };
            } else {
              result = await player.chooseButton([`\u755C\u9E23\uFF1A\u8BF7\u9009\u62E9\u8981\u5BF9${get.translation(current)}\u4F7F\u7528\u7684\u724C`, [list, "vcard"]], true).set("ai", (button) => {
                var player2 = get.player();
                return get.effect(get.event().currentTarget, { name: button.link[2] }, player2, player2);
              }).set("currentTarget", current).forResult();
            }
            if (result.bool) {
              var card = get.autoViewAs({ name: result.links[0][2] }, cards2);
              if (player.canUse(card, current, false)) {
                player.useCard(card, cards2, current, false);
              }
            }
          }
        }
      }
    }
  },
  bingxin: {
    audio: 2,
    enable: "chooseToUse",
    hiddenCard(player, name) {
      if (get.type(name) == "basic" && lib.inpile.includes(name) && !player.getStorage("bingxin_count").includes(name)) {
        return true;
      }
    },
    filter(event, player) {
      if (event.type == "wuxie") {
        return false;
      }
      var hs = player.getCards("h");
      if (hs.length != Math.max(0, player.hp)) {
        return false;
      }
      if (hs.length > 1) {
        var color = get.color(hs[0], player);
        for (var i = 1; i < hs.length; i++) {
          if (get.color(hs[i], player) != color) {
            return false;
          }
        }
      }
      var storage = player.storage.bingxin_count;
      for (var i of lib.inpile) {
        if (get.type(i) != "basic") {
          continue;
        }
        if (storage && storage.includes(i)) {
          continue;
        }
        var card = { name: i, isCard: true };
        if (event.filterCard(card, player, event)) {
          return true;
        }
        if (i == "sha") {
          for (var j of lib.inpile_nature) {
            card.nature = j;
            if (event.filterCard(card, player, event)) {
              return true;
            }
          }
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        var list = [];
        var storage = player.storage.bingxin_count;
        for (var i of lib.inpile) {
          if (get.type(i) != "basic") {
            continue;
          }
          if (storage && storage.includes(i)) {
            continue;
          }
          var card = { name: i, isCard: true };
          if (event.filterCard(card, player, event)) {
            list.push(["\u57FA\u672C", "", i]);
          }
          if (i == "sha") {
            for (var j of lib.inpile_nature) {
              card.nature = j;
              if (event.filterCard(card, player, event)) {
                list.push(["\u57FA\u672C", "", i, j]);
              }
            }
          }
        }
        return ui.create.dialog("\u51B0\u5FC3", [list, "vcard"], "hidden");
      },
      check(button) {
        if (button.link[2] == "shan") {
          return 3;
        }
        var player = _status.event.player;
        if (button.link[2] == "jiu") {
          if (player.getUseValue({ name: "jiu" }) <= 0) {
            return 0;
          }
          if (player.countCards("h", "sha")) {
            return player.getUseValue({ name: "jiu" });
          }
          return 0;
        }
        return player.getUseValue({ name: button.link[2], nature: button.link[3] }) / 4;
      },
      backup(links, player) {
        return {
          selectCard: -1,
          filterCard: () => false,
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            isCard: true
          },
          log: false,
          async precontent(event, trigger, player2) {
            var _a;
            player2.logSkill("bingxin");
            await player2.draw();
            const name = (_a = event.result.card) == null ? void 0 : _a.name;
            player2.addTempSkill("bingxin_count");
            player2.markAuto("bingxin_count", [name]);
          }
        };
      },
      prompt(links, player) {
        var name = links[0][2];
        var nature = links[0][3];
        return "\u6478\u4E00\u5F20\u5E76\u89C6\u4E3A\u4F7F\u7528" + (get.translation(nature) || "") + get.translation(name);
      }
    },
    ai: {
      order: 10,
      respondShan: true,
      respondSha: true,
      skillTagFilter(player, tag, arg) {
        if (arg == "respond") {
          return false;
        }
        var hs = player.getCards("h");
        if (hs.length != Math.max(0, hs.length)) {
          return false;
        }
        if (hs.length > 1) {
          var color = get.color(hs[0], player);
          for (var i = 1; i < hs.length; i++) {
            if (get.color(hs[i], player) != color) {
              return false;
            }
          }
        }
        var storage = player.storage.bingxin_count;
        if (storage && storage.includes("s" + tag.slice(8))) {
          return false;
        }
      },
      result: {
        player(player) {
          if (_status.event.dying) {
            return get.attitude(player, _status.event.dying);
          }
          return 1;
        }
      }
    },
    subSkill: { count: { charlotte: true, onremove: true } }
  },
  zhefu: {
    audio: 2,
    trigger: { player: ["useCardAfter", "respondAfter"] },
    filter(event, player) {
      return player != _status.currentPhase && game.hasPlayer((current) => current != player && current.countCards("h"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u4EE4\u4E00\u540D\u6709\u624B\u724C\u7684\u5176\u4ED6\u89D2\u8272\u5F03\u7F6E\u4E00\u5F20\u3010" + get.translation(trigger.card.name) + "\u3011\uFF0C\u5426\u5219\u53D7\u5230\u4F60\u9020\u6210\u76841\u70B9\u4F24\u5BB3\u3002", (card, player2, target) => {
        return target != player2 && target.countCards("h") > 0;
      }).set("ai", (target) => {
        const player2 = get.player();
        return get.damageEffect(target, player2, player2) / Math.sqrt(target.countCards("h"));
      }).forResult();
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      const { name } = trigger.card;
      const { bool } = await target.chooseToDiscard({
        prompt: "\u5F03\u7F6E\u4E00\u5F20\u3010" + get.translation(name) + "\u3011\u6216\u53D7\u52301\u70B9\u4F24\u5BB3",
        filterCard(card, player2) {
          return get.name(card) === get.event().namex;
        },
        position: "he",
        ai(card) {
          const { player: player2, take } = get.event();
          if (take || get.name(card) == "tao" && !player2.hasJudge("lebu")) return 0;
          return 8 - get.value(card);
        },
        namex: name,
        take: get.damageEffect(target, player, target) >= 0
      }).forResult();
      if (!bool) await target.damage();
    }
  },
  yidu: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      return (event.card.name == "sha" || get.type(event.card, null, false) == "trick" && get.tag(event.card, "damage")) && event.targets.some((target) => {
        return target.countCards("h") > 0 && !target.hasHistory("damage", (evt) => evt.card == event.card);
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return get.event().targets.includes(target);
      }).set(
        "targets",
        trigger.targets.filter((target) => {
          return target.countCards("h") > 0 && !target.hasHistory("damage", (evt) => evt.card == trigger.card);
        })
      ).set("ai", (target) => {
        const player2 = get.player();
        if (target.hasSkillTag("noh")) {
          return 0;
        }
        return -get.attitude(player2, target);
      }).forResult();
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      if (!target.countCards("h")) {
        return;
      }
      const { cards: cards2 } = await player.choosePlayerCard(target, "\u9057\u6BD2\uFF1A\u5C55\u793A" + get.translation(target) + "\u7684\u81F3\u591A\u4E09\u5F20\u624B\u724C", true, "h", [1, Math.min(3, target.countCards("h"))]).set("forceAuto", true).set("ai", (button) => {
        if (ui.selected.buttons.length) {
          return 0;
        }
        return 1 + Math.random();
      }).forResult();
      if (!(cards2 == null ? void 0 : cards2.length)) {
        return;
      }
      await player.showCards(cards2, get.translation(player) + "\u5BF9" + get.translation(target) + "\u53D1\u52A8\u4E86\u3010\u9057\u6BD2\u3011");
      const color = get.color(cards2[0], target);
      if (cards2.every((card) => get.color(card, target) == color)) {
        await target.modedDiscard(cards2, player);
      }
    }
  },
  xinwanyi: {
    audio: "wanyi",
    trigger: { player: "useCardToTargeted" },
    filter(event, player) {
      return player !== event.target && event.targets.length === 1 && (event.card.name === "sha" || get.type(event.card, null, false) === "trick") && event.target.countCards("he") > 0;
    },
    locked: false,
    logTarget: "target",
    check(event, player) {
      return get.effect(event.target, { name: "guohe_copy2" }, player, player) > 0;
    },
    prompt2: "\u5C06\u8BE5\u89D2\u8272\u7684\u4E00\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u4F5C\u4E3A\u201C\u5AD5\u201D",
    async content(event, trigger, player) {
      var _a;
      const target = trigger.target;
      const result = await player.choosePlayerCard({
        target,
        position: "he",
        forced: true
      }).forResult();
      if (!result.bool || !((_a = result.cards) == null ? void 0 : _a.length)) {
        return;
      }
      await player.addToExpansion({
        cards: result.cards,
        source: target,
        animate: "give",
        gaintag: ["xinwanyi"]
      });
    },
    mod: {
      cardEnabled(card, player) {
        const cards2 = player.getExpansions("xinwanyi");
        if (cards2.length) {
          const suit = get.suit(card);
          if (suit === "none") {
            return;
          }
          for (const expansionCard of cards2) {
            if (get.suit(expansionCard, player) === suit) {
              return false;
            }
          }
        }
      },
      cardRespondable(card, player) {
        const cards2 = player.getExpansions("xinwanyi");
        if (cards2.length) {
          const suit = get.suit(card);
          if (suit === "none") {
            return;
          }
          for (const expansionCard of cards2) {
            if (get.suit(expansionCard, player) === suit) {
              return false;
            }
          }
        }
      },
      cardSavable(card, player) {
        const cards2 = player.getExpansions("xinwanyi");
        if (cards2.length) {
          const suit = get.suit(card);
          if (suit === "none") {
            return;
          }
          for (const expansionCard of cards2) {
            if (get.suit(expansionCard, player) === suit) {
              return false;
            }
          }
        }
      },
      cardDiscardable(card, player) {
        const cards2 = player.getExpansions("xinwanyi");
        if (cards2.length) {
          const suit = get.suit(card);
          if (suit === "none") {
            return;
          }
          for (const expansionCard of cards2) {
            if (get.suit(expansionCard, player) === suit) {
              return false;
            }
          }
        }
      }
    },
    marktext: "\u5AD5",
    intro: {
      markcount: "expansion",
      content: "expansion"
    },
    onremove(player, skill) {
      const cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile({ cards: cards2 });
      }
    },
    group: "xinwanyi_give",
    subSkill: {
      give: {
        audio: "wanyi",
        trigger: { player: ["phaseJieshuBegin", "damageEnd"] },
        forced: true,
        locked: false,
        filter(event, player) {
          return player.hasExpansions("xinwanyi");
        },
        async content(event, trigger, player) {
          var _a, _b;
          const result = await player.chooseTarget({
            prompt: "\u5A49\u5AD5\uFF1A\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u4E00\u5F20\u201C\u5AD5\u201D",
            forced: true,
            ai(target2) {
              const player2 = get.player();
              return get.attitude(player2, target2);
            }
          }).forResult();
          if (!result.bool || !((_a = result.targets) == null ? void 0 : _a.length)) {
            return;
          }
          const [target] = result.targets;
          player.line(target, "green");
          const cards2 = player.getExpansions("xinwanyi");
          if (cards2.length === 1) {
            await player.give(cards2, target, true);
            return;
          }
          const result2 = await player.chooseButton({
            createDialog: [`\u4EE4${get.translation(target)}\u83B7\u5F97\u4E00\u5F20\u201C\u5AD5\u201D`, cards2],
            forced: true
          }).forResult();
          if (!result2.bool || !((_b = result2.links) == null ? void 0 : _b.length)) {
            return;
          }
          await player.give(result2.links, target, true);
        }
      }
    }
  },
  xinxuanbei: {
    audio: "xuanbei",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => lib.skill.xinxuanbei.filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return target !== player && target.hasCards("hej");
    },
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0];
      const result = await player.choosePlayerCard({
        target,
        position: "hej",
        forced: true
      }).forResult();
      if (!result.bool || !((_a = result.cards) == null ? void 0 : _a.length)) {
        return;
      }
      const card = result.cards[0];
      const cardx = get.autoViewAs({ name: "sha" }, [card]);
      if (get.position(card) !== "j" && !game.checkMod(card, target, "unchanged", "cardEnabled2", target) || !target.canUse(cardx, player, false)) {
        return;
      }
      const next = target.useCard({
        card: cardx,
        cards: [card],
        targets: [player],
        addCount: false
      });
      await next;
      const num = player.hasHistory("damage", (evt) => evt.card === next.card) ? 2 : 1;
      await player.draw(num);
    },
    ai: {
      order: 7,
      result: {
        player(player, target) {
          return get.effect(target, { name: "guohe_copy" }, player, player) + get.effect(player, { name: "sha" }, target, player);
        }
      }
    }
  },
  xiongshu: {
    audio: 2,
    trigger: { global: "phaseUseBegin" },
    filter(event, player) {
      return player != event.player && event.player.countCards("h") > 0 && player.countCards("he") >= player.countMark("xiongshu_count");
    },
    logTarget: "player",
    async cost(event, trigger, player) {
      const { player: target } = trigger;
      const num = player.countMark("xiongshu_count");
      const goon = get.attitude(player, target) < 0;
      let next;
      if (num > 0) {
        next = player.chooseToDiscard("he", num, get.prompt(event.skill, target), `\u5F03\u7F6E${get.cnNumber(num)}\u5F20\u724C\u5E76\u5C55\u793A\u5176\u4E00\u5F20\u624B\u724C`, "chooseonly").set("goon", goon).set("ai", (card) => {
          const { player: player2, goon: goon2 } = get.event();
          if (!goon2) {
            return 0;
          }
          return 6 - player2.countMark("xiongshu_count") - get.value(card);
        });
      } else {
        next = player.chooseBool(get.prompt(event.skill, target), "\u5C55\u793A\u5176\u4E00\u5F20\u724C").set("goon", goon).set("ai", () => {
          return get.event().goon;
        });
      }
      event.result = await next.forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const {
        targets: [target],
        cards: cards2,
        name: skillName
      } = event;
      player.addTempSkill(skillName + "_count", "roundStart");
      player.addMark(skillName + "_count", 1, false);
      if (get.itemtype(cards2) == "cards") {
        await player.discard(cards2);
      }
      if (!target.countCards("h")) {
        return;
      }
      let result = await player.choosePlayerCard(target, true, "h").forResult();
      if (!((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length)) {
        return;
      }
      const [card] = result.cards, name = get.name(card), str = get.translation(target);
      await player.showCards(card, get.translation(player) + "\u5BF9" + str + "\u53D1\u52A8\u4E86\u3010\u51F6\u7AD6\u3011");
      result = await player.chooseControl("\u4F1A\u4F7F\u7528", "\u4E0D\u4F1A\u4F7F\u7528").set("prompt", "\u9884\u6D4B\uFF1A" + str + "\u662F\u5426\u4F1A\u4F7F\u7528" + get.translation(name) + "\uFF1F").set(
        "choice",
        (() => {
          if (!target.hasValueTarget(card)) {
            return 1;
          }
          return Math.random() < 0.5 ? 0 : 1;
        })()
      ).set("ai", () => get.event().choice).forResult();
      if (typeof (result == null ? void 0 : result.index) != "number") {
        return;
      }
      const { index } = result;
      if (Math.random() < 0.5) {
        target.storage.xiongshu_ai = name;
        target.addTempSkill("xiongshu_ai", "phaseUseAfter");
      }
      player.when({ global: "phaseUseEnd" }).filter((evt) => evt == trigger).step(async () => {
        if (target.hasHistory("useCard", (evt) => evt.card.name == name && evt.getParent("phaseUse") == trigger) == (index == 0)) {
          if (target.isIn()) {
            await target.damage();
          }
        } else {
          if (target.getCards("hej").includes(card)) {
            await player.gain(card, target, "give");
          } else if (get.position(card, true) == "d") {
            await player.gain(card, "gain2");
          }
        }
      }).assign({ audio: "xiongshu", popup: true }).translation("\u51F6\u7AD6");
    },
    ai: { expose: 0.35 },
    subSkill: {
      ai: {
        charlotte: true,
        onremove: true,
        ai: {
          effect: {
            player_use(card, player, target) {
              if (card.name == player.storage.xiongshu_ai) {
                return "zeroplayertarget";
              }
            }
          }
        }
      },
      count: {
        charlotte: true,
        onremove: true
      }
    }
  },
  jianhui: {
    init(player, skill) {
      var _a;
      player.addSkill(skill + "_record");
      const source = (_a = player.getAllHistory("damage", (evt) => evt.source && evt.source != player).lastItem) == null ? void 0 : _a.source;
      if (source) {
        player.storage[skill] = source;
        player.markSkillCharacter(skill, source, "\u5978\u56DE", "\u8FD9\u4EC7\u6211\u8BB0\u4E0B\u4E86");
        player.addTip(skill, `${get.translation(skill)} ${get.translation(source)}`);
      }
    },
    onremove(player, skill) {
      delete player.storage[skill];
      player.removeSkill(skill + "_record");
      player.removeTip(skill);
    },
    audio: 2,
    getLastPlayer(evt, player) {
      var history = player.getAllHistory("damage");
      if (!history.length) {
        return null;
      }
      var i = history.indexOf(evt);
      if (i == -1) {
        i = history.length - 1;
      } else {
        i--;
      }
      for (i; i >= 0; i--) {
        if (history[i].source && history[i].source != player) {
          return history[i].source;
        }
      }
      return null;
    },
    trigger: { player: "damageEnd" },
    forced: true,
    filter(event, player) {
      var _a;
      return ((_a = event.source) == null ? void 0 : _a.isIn()) && event.source == lib.skill.jianhui.getLastPlayer(event, player) && event.source.countCards("he") > 0;
    },
    async content(event, trigger, player) {
      await trigger.source.chooseToDiscard("he", true);
    },
    group: "jianhui_draw",
    subSkill: {
      draw: {
        audio: "jianhui",
        trigger: { source: "damageSource" },
        forced: true,
        logTarget: "player",
        filter(event, player) {
          return event.player == lib.skill.jianhui.getLastPlayer(event, player);
        },
        async content(event, trigger, player) {
          await player.draw();
        }
      },
      record: {
        charlotte: true,
        trigger: { player: "damageEnd" },
        filter(event, player) {
          return event.source && event.source !== player.storage.jianhui && (player.getAllHistory("damage", (evt) => evt.source && evt.source != player).indexOf(event) == 0 || event.source == lib.skill.jianhui.getLastPlayer(event, player));
        },
        firstDo: true,
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const { source } = trigger;
          player.storage.jianhui = source;
          player.markSkillCharacter("jianhui", source, "\u5978\u56DE", "\u8FD9\u4EC7\u6211\u8BB0\u4E0B\u4E86");
          player.addTip("jianhui", `${get.translation("jianhui")} ${get.translation(source)}`);
        }
      }
    }
  },
  huaiyuan: {
    audio: 2,
    trigger: {
      player: "loseAfter",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    getIndex(event, player) {
      var _a, _b, _c;
      if (!((_c = (_b = (_a = event.getl) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.hs) == null ? void 0 : _c.length)) {
        return false;
      }
      let num = 0;
      if (event.name == "lose") {
        Object.values(event.gaintag_map).flat().forEach((tags) => {
          if (tags.includes("huaiyuanx")) {
            num++;
          }
        });
      } else {
        player.checkHistory("lose", (evt) => {
          if (event != evt.getParent()) {
            return;
          }
          Object.values(evt.gaintag_map).flat().forEach((tags) => {
            if (tags.includes("huaiyuanx")) {
              num++;
            }
          });
        });
      }
      return num;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(true, "\u8BF7\u9009\u62E9\u3010\u6000\u8FDC\u3011\u7684\u76EE\u6807", "\u4EE4\u4E00\u540D\u89D2\u8272\u6267\u884C\u4E00\u9879\uFF1A\u2488\u5176\u7684\u624B\u724C\u4E0A\u9650+1\u3002\u2489\u5176\u7684\u653B\u51FB\u8303\u56F4+1\u3002\u248A\u5176\u6478\u4E00\u5F20\u724C\u3002").set("ai", (target) => {
        const player2 = get.player();
        let att = get.attitude(player2, target);
        if (att <= 0) {
          return 0;
        }
        if (target.hasValueTarget({ name: "sha" }, false) && !target.hasValueTarget({ name: "sha" })) {
          att *= 2.2;
        }
        if (target.needsToDiscard()) {
          att *= 1.3;
        }
        return att * Math.sqrt(Math.max(1, 4 - target.countCards("h")));
      }).forResult();
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      player.line(target, "green");
      const str = get.translation(target);
      const result = await player.chooseControl().set("choiceList", [`\u4EE4${str}\u7684\u624B\u724C\u4E0A\u9650+1`, `\u4EE4${str}\u7684\u653B\u51FB\u8303\u56F4+1`, `\u4EE4${str}\u6478\u4E00\u5F20\u724C`]).set("ai", () => {
        const { player: player2, target: target2 } = get.event();
        if (target2.hasValueTarget({ name: "sha" }, false) && !target2.hasValueTarget({ name: "sha" })) {
          return 1;
        }
        if (target2.needsToDiscard()) {
          return 0;
        }
        return 2;
      }).set("target", target).forResult();
      if ((result == null ? void 0 : result.index) == 2) {
        await target.draw();
      } else if ([0, 1].includes(result == null ? void 0 : result.index)) {
        target.addSkill("huaiyuan_effect" + result.index);
        target.addMark("huaiyuan_effect" + result.index, 1, false);
        game.log(target, "\u7684", "#g" + ["\u624B\u724C\u4E0A\u9650", "\u653B\u51FB\u8303\u56F4"][result.index], "+1");
        await game.delayx();
      }
    },
    group: ["huaiyuan_init", "huaiyuan_die"],
    subSkill: {
      init: {
        audio: "huaiyuan",
        trigger: {
          global: "phaseBefore",
          player: "enterGame"
        },
        forced: true,
        locked: false,
        filter(event, player) {
          return (event.name != "phase" || game.phaseNumber == 0) && player.countCards("h") > 0;
        },
        async content(event, trigger, player) {
          const hs = player.getCards("h");
          if (hs.length) {
            player.addGaintag(hs, "huaiyuanx");
          }
        }
      },
      die: {
        audio: "huaiyuan",
        trigger: { player: "die" },
        forceDie: true,
        skillAnimation: true,
        animationColor: "water",
        filter(event, player) {
          if (!game.hasPlayer((current) => player != current)) {
            return false;
          }
          return player.hasMark("huaiyuan_effect0") || player.hasMark("huaiyuan_effect1");
        },
        async cost(event, trigger, player) {
          let str = "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272", num1 = player.countMark("huaiyuan_effect0"), num2 = player.countMark("huaiyuan_effect1");
          if (num1 > 0) {
            str += "\u624B\u724C\u4E0A\u9650+";
            str += num1;
            if (num2 > 0) {
              str += "\u4E14";
            }
          }
          if (num2 > 0) {
            str += "\u653B\u51FB\u8303\u56F4+";
            str += num2;
          }
          event.result = await player.chooseTarget(lib.filter.notMe, get.prompt(event.skill), str).set("forceDie", true).set("ai", (target) => {
            const player2 = get.player();
            return get.attitude(player2, target) + 114514;
          }).forResult();
        },
        async content(event, trigger, player) {
          const {
            targets: [target]
          } = event;
          const effect = "huaiyuan_effect0", effect1 = "huaiyuan_effect1";
          const num1 = player.countMark(effect), num2 = player.countMark(effect1);
          if (num1 > 0) {
            target.addSkill(effect);
            target.addMark(effect, num1, false);
          }
          if (num2 > 0) {
            target.addSkill(effect1);
            target.addMark(effect1, num2, false);
          }
          await game.delayx();
        }
      },
      effect0: {
        charlotte: true,
        onremove: true,
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("huaiyuan_effect0");
          }
        },
        marktext: "\u6000",
        intro: { content: "\u624B\u724C\u4E0A\u9650+#" }
      },
      effect1: {
        charlotte: true,
        onremove: true,
        mod: {
          attackRange(player, num) {
            return num + player.countMark("huaiyuan_effect1");
          }
        },
        marktext: "\u8FDC",
        intro: { content: "\u653B\u51FB\u8303\u56F4+#" }
      }
    }
  },
  chongxin: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasCard(lib.filter.cardRecastable, "he") && game.hasPlayer((current) => get.info("chongxin").filterTarget(null, player, current));
    },
    filterCard: lib.filter.cardRecastable,
    filterTarget(card, player, target) {
      return target != player && target.countCards("h");
    },
    check(card) {
      return 6 - get.value(card);
    },
    discard: false,
    lose: false,
    delay: false,
    position: "he",
    async content(event, trigger, player) {
      var _a;
      const { cards: cards2, target } = event;
      await player.recast(cards2);
      if (!target.hasCard(lib.filter.cardRecastable, "he")) {
        return;
      }
      const result = await target.chooseCard("he", true, "\u8BF7\u91CD\u94F8\u4E00\u5F20\u724C", lib.filter.cardRecastable).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length)) {
        await target.recast(result.cards);
      }
    },
    ai: {
      order: 6,
      result: {
        player: 1,
        target(player, target) {
          return 0.5 * Math.sqrt(Math.min(3, target.countCards("h")));
        }
      }
    }
  },
  dezhang: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    derivation: "weishu",
    juexingji: true,
    forced: true,
    skillAnimation: true,
    animationColor: "thunder",
    filter(event, player) {
      return !player.hasCard((card) => {
        return card.hasGaintag("huaiyuanx");
      }, "h");
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.loseMaxHp();
      await player.addSkills("weishu");
    }
  },
  weishu: {
    audio: 2,
    trigger: { player: "gainAfter" },
    forced: true,
    filter(event, player) {
      const evt = event.getParent();
      const evt2 = event.getParent(2);
      const drawEvt = event.getParent("phaseDraw");
      if (evt == null || evt2 == null || drawEvt == null) {
        return false;
      }
      return evt.name === "draw" && evt2.name !== "weishu" && drawEvt.player !== player;
    },
    async content(event, trigger, player) {
      var _a;
      const result = await player.chooseTarget({
        prompt: "\u8BF7\u9009\u62E9\u3010\u536B\u620D\u3011\u7684\u76EE\u6807",
        prompt2: "\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C",
        forced: true,
        ai(target2) {
          return get.attitude(_status.event.player, target2) * Math.sqrt(Math.max(1, 4 - target2.countCards("h")));
        }
      }).forResult();
      if (!result.bool || !((_a = result.targets) == null ? void 0 : _a.length)) {
        return;
      }
      const target = result.targets[0];
      player.line(target, "green");
      await target.draw();
    },
    group: "weishu_discard",
    subSkill: {
      discard: {
        audio: "weishu",
        trigger: {
          player: "loseAfter",
          global: "loseAsyncAfter"
        },
        forced: true,
        filter(event, player) {
          const evt3 = event.getParent(3);
          const discardEvt = event.getParent("phaseDiscard");
          if (evt3 == null || discardEvt == null) {
            return false;
          }
          return event.type === "discard" && evt3.name !== "weishu_discard" && discardEvt.player !== player && event.getl(player).cards2.length > 0 && game.hasPlayer((target) => target !== player && target.hasDiscardableCards(player, "he"));
        },
        async content(event, trigger, player) {
          var _a;
          const result = await player.chooseTarget({
            prompt: "\u8BF7\u9009\u62E9\u3010\u536B\u620D\u3011\u7684\u76EE\u6807",
            prompt2: "\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C",
            filterTarget(card, player2, target2) {
              return target2 !== player2 && target2.hasDiscardableCards(player2, "he");
            },
            forced: true,
            ai(target2) {
              const player2 = get.player();
              return get.effect(target2, { name: "guohe_copy2" }, player2, player2);
            }
          }).forResult();
          if (!result.bool || !((_a = result.targets) == null ? void 0 : _a.length)) {
            return;
          }
          const target = result.targets[0];
          player.line(target, "green");
          await player.discardPlayerCard({
            target,
            position: "he",
            forced: true
          });
        }
      }
    }
  },
  gaoling: {
    audio: 2,
    trigger: { player: "showCharacterAfter" },
    hiddenSkill: true,
    filter(event, player) {
      var _a;
      return ((_a = event.toShow) == null ? void 0 : _a.some((i) => {
        var _a2;
        return (_a2 = get.character(i).skills) == null ? void 0 : _a2.includes("gaoling");
      })) && player !== _status.currentPhase && game.hasPlayer((current) => current.isDamaged());
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return target.isDamaged();
      }).set("ai", (target) => {
        const player2 = get.player();
        return get.recoverEffect(target, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      await event.targets[0].recover();
    }
  },
  qimei: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => current != player);
    },
    preHidden: true,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5E76\u83B7\u5F97\u201C\u9F50\u7709\u201D\u6548\u679C", lib.filter.notMe).set("ai", (target) => {
        const player2 = get.player();
        return get.attitude(player2, target) / (Math.abs(player2.countCards("h") + 2 - target.countCards("h")) + 1);
      }).setHiddenSkill(event.skill).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.storage.qimei_draw = target;
      player.addTempSkill("qimei_draw", { player: "phaseBegin" });
      await game.delayx();
    },
    subSkill: {
      draw: {
        audio: "qimei",
        charlotte: true,
        forced: true,
        popup: false,
        trigger: { global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "loseAfter", "addToExpansionAfter"] },
        usable: 1,
        filter(event, player) {
          const target = player.storage.qimei_draw;
          if (!target || !target.isIn()) {
            return false;
          }
          if (player.countCards("h") != target.countCards("h")) {
            return false;
          }
          const hasChange = function(event2, player2) {
            let gain = 0, lose = 0;
            if (event2.getg) {
              gain = event2.getg(player2).length;
            }
            if (event2.getl) {
              lose = event2.getl(player2).hs.length;
            }
            return gain != lose;
          };
          return hasChange(event, player) || hasChange(event, target);
        },
        logTarget(event, player) {
          return player.storage.qimei_draw;
        },
        async content(event, trigger, player) {
          if (trigger.delay === false) {
            await game.delayx();
          }
          const target = event.targets[0];
          const drawer = [];
          const hasChange = function(event2, player2) {
            let gain = 0, lose = 0;
            if (event2.getg) {
              gain = event2.getg(player2).length;
            }
            if (event2.getl) {
              lose = event2.getl(player2).hs.length;
            }
            return gain != lose;
          };
          if (hasChange(trigger, player)) {
            drawer.push(target);
          }
          if (hasChange(trigger, target)) {
            drawer.push(player);
          }
          if (drawer.length == 1) {
            await drawer[0].draw();
          } else {
            await game.asyncDraw(drawer.sortBySeat());
            await game.delayex();
          }
        },
        group: "qimei_hp",
        onremove: true,
        mark: "character",
        intro: { content: "\u5DF2\u548C$\u7EC4\u6210\u9F50\u7709\u7EC4\u5408" }
      },
      hp: {
        audio: "qimei",
        trigger: { global: "changeHpAfter" },
        charlotte: true,
        forced: true,
        logTarget(event, player) {
          return player.storage.qimei_draw;
        },
        usable: 1,
        filter(event, player) {
          if (event.changedHp == 0) {
            return false;
          }
          const target = player.storage.qimei_draw;
          if (!target || !target.isIn()) {
            return false;
          }
          if (player != event.player && target != event.player) {
            return false;
          }
          return player.hp == target.hp;
        },
        async content(event, trigger, player) {
          const current = player == trigger.player ? player.storage.qimei_draw : player;
          const next = current.draw();
          await game.delayx();
          await next;
        }
      }
    }
  },
  ybzhuiji: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    direct: true,
    preHidden: true,
    async content(event, trigger, player) {
      const list = ["\u6478\u4E24\u5F20\u724C\uFF0C\u5E76\u4E8E\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\u5931\u53BB1\u70B9\u4F53\u529B"];
      if (player.isDamaged()) {
        list.push("\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u5E76\u4E8E\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\u5F03\u7F6E\u4E24\u5F20\u724C");
      }
      const result = await player.chooseControl({ controls: ["cancel2"] }).set("choiceList", list).set("prompt", get.prompt("ybzhuiji")).set("ai", () => {
        const currentPlayer = _status.event.player;
        if (currentPlayer.isDamaged() && currentPlayer.countCards("h", "tao") < currentPlayer.getDamagedHp()) {
          return 1;
        }
        return "cancel2";
      }).setHiddenSkill("ybzhuiji").forResult();
      if (result.control === "cancel2") {
        return;
      }
      player.logSkill("ybzhuiji");
      if (result.index === 0) {
        await player.draw(2);
      } else {
        await player.recover();
      }
      player.addTempSkill(`ybzhuiji_${result.index}`, "phaseUseAfter");
    },
    subSkill: {
      0: {
        audio: "ybzhuiji",
        trigger: { player: "phaseUseEnd" },
        forced: true,
        charlotte: true,
        async content(event, trigger, player) {
          await player.loseHp();
        }
      },
      1: {
        audio: "ybzhuiji",
        trigger: { player: "phaseUseEnd" },
        forced: true,
        charlotte: true,
        async content(event, trigger, player) {
          await player.chooseToDiscard({
            selectCard: 2,
            position: "he",
            forced: true
          });
        }
      }
    }
  },
  canmou: {
    audio: 2,
    trigger: { global: "useCardToPlayer" },
    filter(event, player) {
      if (!event.player.isMaxHandcard(true) || !event.isFirstTarget || get.type(event.card, null, false) !== "trick") {
        return false;
      }
      const info = get.info(event.card);
      if (info.allowMultiple === false) {
        return false;
      }
      if (event.targets && !info.multitarget) {
        if (game.hasPlayer((current) => !event.targets.includes(current) && lib.filter.targetEnabled2(event.card, event.player, current))) {
          return true;
        }
      }
      return false;
    },
    preHidden: true,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt("canmou"),
        prompt2: `\u4E3A${get.translation(trigger.card)}\u589E\u52A0\u4E00\u4E2A\u76EE\u6807`,
        filterTarget(_card, player2, target) {
          const { card, source, targets } = get.event();
          return !targets.includes(target) && lib.filter.targetEnabled2(card, source, target);
        },
        ai(target) {
          const { card, source, player: player2 } = get.event();
          return get.effect(target, card, source, player2);
        }
      }).set("targets", trigger.targets).set("card", trigger.card).set("source", trigger.player).setHiddenSkill(event.name).forResult();
    },
    logTarget: "targets",
    async content(event, trigger, player) {
      if (!event.isMine() && !event.isOnline()) {
        await game.delayx();
      }
      trigger.targets.addArray(event.targets);
      game.log(event.targets, "\u4E5F\u6210\u4E3A\u4E86", trigger.card, "\u7684\u76EE\u6807");
    }
  },
  congjian: {
    audio: 2,
    trigger: { global: "useCardToTarget" },
    logTarget: "target",
    filter(event, player) {
      return event.target !== player && event.targets.length === 1 && get.type(event.card, null, false) === "trick" && event.target.isMaxHp(true) && lib.filter.targetEnabled2(event.card, event.player, player);
    },
    check(event, player) {
      return get.effect(player, event.card, event.player, player) > 0;
    },
    preHidden: true,
    async content(event, trigger, player) {
      var _a;
      trigger.targets.push(player);
      game.log(player, "\u4E5F\u6210\u4E3A\u4E86", trigger.card, "\u7684\u76EE\u6807");
      const next = game.createEvent("congjian_draw", false);
      next.player = player;
      event.next.remove(next);
      (_a = trigger.getParent()) == null ? void 0 : _a.after.push(next);
      next.setContent(async (event2, _trigger, player2) => {
        if (!player2.hasHistory("damage", (evt) => evt.card === event2.parent.card)) {
          return;
        }
        await player2.draw(2);
      });
    }
  },
  wanyi: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.getStorage("wanyi_used").length < 4 && player.hasCard((card) => get.is.yingbian(card), "hs");
    },
    chooseButton: {
      dialog(event, player) {
        var list = ["zhujinqiyuan", "chuqibuyi", "shuiyanqijunx", "dongzhuxianji"];
        list.removeArray(player.getStorage("wanyi_used"));
        return ui.create.dialog("\u5A49\u5AD5", [list, "vcard"], "hidden");
      },
      filter(button, player) {
        return lib.filter.filterCard({ name: button.link[2] }, player, _status.event.getParent());
      },
      check(button) {
        return _status.event.player.getUseValue({ name: button.link[2] });
      },
      backup(links) {
        return {
          audio: "wanyi",
          popname: true,
          viewAs: {
            name: links[0][2]
          },
          filterCard(card) {
            return get.is.yingbian(card);
          },
          check(card) {
            return 1 / Math.max(1, get.value(card));
          },
          position: "hs",
          onuse(links2, player) {
            player.addTempSkill("wanyi_used");
            player.markAuto("wanyi_used", [links2.card.name]);
          }
        };
      },
      prompt(links) {
        return "\u5C06\u4E00\u5F20\u5E94\u53D8\u724C\u5F53\u505A" + get.translation(links[0][2]) + "\u4F7F\u7528";
      }
    },
    ai: { order: 8, result: { player: 1 } },
    subSkill: {
      backup: {},
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  maihuo: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    logTarget: "player",
    filter(event, player) {
      const evt2 = event.getParent(2);
      if (evt2 == null) {
        return false;
      }
      return event.card.name === "sha" && event.card.isCard && evt2.name !== "maihuo_effect" && event.cards.filterInD().length > 0 && event.targets.length === 1 && event.player.isIn() && !event.player.hasExpansions("maihuo_effect");
    },
    prompt2(event) {
      return `\u4EE4${get.translation(event.card)}\u6682\u65F6\u5BF9\u4F60\u65E0\u6548`;
    },
    check(event, player) {
      return get.effect(player, event.card, event.player, player) < 0;
    },
    async content(event, trigger, player) {
      trigger.excluded.add(player);
      const target = trigger.player;
      const cards2 = trigger.cards.filterInD();
      target.storage.maihuo_target = player;
      target.addSkill("maihuo_effect");
      await target.addToExpansion({
        cards: cards2,
        animate: "gain2",
        gaintag: ["maihuo_effect"]
      });
    },
    group: "maihuo_damage",
    subSkill: {
      effect: {
        trigger: { player: "phaseUseBegin" },
        forced: true,
        charlotte: true,
        filter(event, player) {
          return player.getExpansions("maihuo_effect").length > 0;
        },
        async content(event, trigger, player) {
          const cards2 = player.getExpansions("maihuo_effect");
          let card = cards2[0];
          if (card.name !== "sha") {
            card = get.autoViewAs(
              {
                name: "sha",
                isCard: true
              },
              cards2
            );
          }
          const target = player.storage.maihuo_target;
          player.removeSkill("maihuo_effect");
          if (target.isIn() && player.canUse(card, target, null, true)) {
            await player.useCard({
              card,
              cards: cards2,
              targets: [target]
            });
          }
        },
        marktext: "\u7978",
        intro: {
          content: "expansion",
          markcount: "expansion"
        },
        onremove(player, skill) {
          const cards2 = player.getExpansions(skill);
          if (cards2.length) {
            player.loseToDiscardpile({ cards: cards2 });
          }
        },
        ai: { threaten: 1.05 }
      },
      damage: {
        trigger: { source: "damageSource" },
        forced: true,
        locked: false,
        filter(event, player) {
          return event.player.hasSkill("maihuo_effect") && event.player.getExpansions("maihuo_effect").length > 0;
        },
        async content(event, trigger, player) {
          trigger.player.removeSkill("maihuo_effect");
        }
      }
    }
  },
  xuanbei: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: ["enterGame", "useCardAfter"]
    },
    filter(event, player) {
      if (event.name == "useCard") {
        return !player.hasSkill("xuanbei_used", null, null, false) && (event.card.yingbian || get.is.yingbian(event.card)) && event.cards.someInD() && game.hasPlayer((current) => player != current);
      }
      return event.name != "phase" || game.phaseNumber == 0;
    },
    async cost(event, trigger, player) {
      if (trigger.name == "useCard") {
        const cards2 = trigger.cards.filterInD();
        const { bool, targets } = await player.chooseTarget(get.prompt(event.name.slice(0, -5)), `\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97${get.translation(cards2)}`, lib.filter.notMe).set("ai", (target) => {
          let att = get.attitude(get.player(), target);
          if (att < 3) {
            return 0;
          }
          if (target.hasJudge("lebu")) {
            att /= 2;
          }
          if (target.hasSkillTag("nogain")) {
            att /= 10;
          }
          return att / (1 + get.distance(player, target, "absolute"));
        }).forResult();
        event.result = {
          bool,
          targets,
          cost_data: cards2
        };
      } else {
        event.result = {
          bool: true
        };
      }
    },
    async content(event, trigger, player) {
      if (trigger.name == "useCard") {
        player.addTempSkill(event.name + "_used");
        const next = event.targets[0].gain(event.cost_data, "gain2");
        next.giver = player;
        await next;
      } else {
        const cards2 = [];
        while (cards2.length < 2) {
          const card = get.cardPile2((i) => get.is.yingbian(i) && !cards2.includes(i));
          if (!card) {
            break;
          } else {
            cards2.push(card);
          }
        }
        if (cards2.length) {
          await player.gain(cards2, "gain2");
        }
      }
    },
    subSkill: { used: { charlotte: true } }
  },
  xianwan: {
    audio: 2,
    enable: "chooseToUse",
    filter(event, player) {
      return event.filterCard && event.filterCard(
        {
          name: "sha" + (player.isLinked() ? "" : "n"),
          isCard: true
        },
        player,
        event
      );
    },
    viewAs(cards2, player) {
      return {
        name: "sha" + (player.isLinked() ? "" : "n"),
        isCard: true
      };
    },
    filterCard: () => false,
    selectCard: -1,
    prompt: "\u5C06\u6B66\u5C06\u724C\u91CD\u7F6E\u5E76\u89C6\u4E3A\u4F7F\u7528\u3010\u6740\u3011",
    log: false,
    check: () => 1,
    async precontent(event, trigger, player) {
      player.logSkill("xianwan");
      await player.link();
    },
    ai: {
      order: 3.4,
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag) {
        return tag == "respondSha" + (player.isLinked() ? "" : "n");
      },
      effect: {
        target(card, player, target, current) {
          if (get.tag(card, "respondShan") && current < 0 && !player.isLinked()) {
            return 0.4;
          }
        }
      }
    }
  },
  recaiwang: {
    audio: "caiwang",
    inherit: "caiwang",
    group: ["recaiwang_hand", "recaiwang_equip", "recaiwang_judge"]
  },
  recaiwang_hand: {
    audio: "caiwang",
    enable: ["chooseToUse", "chooseToRespond"],
    sourceSkill: "recaiwang",
    viewAsFilter(player) {
      var js = player.getCards("h");
      return js.length == 1 && game.checkMod(js[0], player, "unchanged", "cardEnabled2", player);
    },
    selectCard: -1,
    filterCard: true,
    position: "h",
    prompt: "\u5C06\u5168\u90E8\u624B\u724C\u5F53\u505A\u3010\u95EA\u3011\u4F7F\u7528",
    viewAs: { name: "shan" },
    check: (card) => 10 - get.value(card),
    ai: {
      order: 1,
      respondShan: true,
      skillTagFilter(player) {
        return player.countCards("h") == 1;
      }
    }
  },
  recaiwang_equip: {
    audio: "caiwang",
    enable: ["chooseToUse", "chooseToRespond"],
    sourceSkill: "recaiwang",
    viewAsFilter(player) {
      var js = player.getCards("e");
      return js.length == 1 && game.checkMod(js[0], player, "unchanged", "cardEnabled2", player);
    },
    selectCard: -1,
    filterCard: true,
    check: (card) => 9 - get.value(card),
    position: "e",
    prompt: "\u5C06\u88C5\u5907\u533A\u7684\u724C\u5F53\u505A\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u4F7F\u7528",
    viewAs: { name: "wuxie" },
    ai: {
      order: 1
    }
  },
  recaiwang_judge: {
    audio: "caiwang",
    enable: ["chooseToUse", "chooseToRespond"],
    sourceSkill: "recaiwang",
    viewAsFilter(player) {
      var js = player.getCards("j");
      return js.length == 1 && game.checkMod(js[0], player, "unchanged", "cardEnabled2", player);
    },
    selectCard: -1,
    filterCard: true,
    position: "j",
    prompt: "\u5C06\u5224\u5B9A\u533A\u7684\u724C\u5F53\u505A\u3010\u6740\u3011\u4F7F\u7528",
    viewAs: { name: "sha" },
    check: (card) => 1,
    locked: false,
    ai: {
      order: 10,
      respondSha: true,
      skillTagFilter(player) {
        return player.countCards("j") == 1;
      },
      effect: {
        target_use(card, player, target, current) {
          if (card && (card.name == "shandian" || card.name == "fulei") && player == target && !target.countCards("j") && target.isPhaseUsing() && target.hasValueTarget({ name: "sha" }, null, true)) {
            return [1, 2];
          }
        }
      }
    },
    mod: {
      aiOrder(player, card, num) {
        if (card.name == "shandian" || card.name == "fulei") {
          return num + 3;
        }
      }
    }
  },
  caozhao: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      if (!player.hasCards() || !game.hasPlayer((current) => current !== player && current.hp <= player.hp)) {
        return false;
      }
      const cardNames = player.getStorage("caozhao");
      for (const name of lib.inpile) {
        if (!cardNames.includes(name) && ["basic", "trick"].includes(get.type(name))) {
          return true;
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        const cardNames = player.getStorage("caozhao");
        const vcards = [];
        for (const name of lib.inpile) {
          if (!cardNames.includes(name)) {
            const type = get.type(name);
            if (type == "basic" || type == "trick") {
              vcards.push([type, "", name]);
            }
          }
        }
        return ui.create.dialog("\u8349\u8BCF", [vcards, "vcard"]);
      },
      check(button) {
        return _status.event.player.getUseValue({ name: button.link[2], isCard: true }, void 0, true);
      },
      backup(links, player) {
        return {
          audio: "caozhao",
          cardname: links[0][2],
          filterCard: true,
          position: "h",
          check(card) {
            return player.getUseValue({ name: lib.skill.caozhao_backup.cardname }) - (player.getUseValue(card, void 0, true) + 0.1) / (get.value(card) / 6);
          },
          filterTarget(card, player2, target) {
            return target != player2 && target.hp <= player2.hp;
          },
          discard: false,
          lose: false,
          async content(event, trigger, player2) {
            var _a, _b, _c, _d, _e, _f, _g;
            const { cards: cards2, target } = event;
            if (cards2[0].cardid == null) {
              return;
            }
            await player2.showCards(cards2, `${get.translation(player2)}\u53D1\u52A8\u3010\u8349\u8BCF\u3011\uFF0C\u58F0\u660E${get.translation(lib.skill.caozhao_backup.cardname)}`);
            (_b = (_a = player2.storage).caozhao) != null ? _b : _a.caozhao = [];
            player2.storage.caozhao.push(lib.skill.caozhao_backup.cardname);
            const controlResult = await target.chooseControl({
              choiceList: [`\u4EE4${get.translation(player2)}\u5C06${get.translation(cards2[0])}\u7684\u724C\u540D\u6539\u4E3A${get.translation(lib.skill.caozhao_backup.cardname)}`, "\u5931\u53BB1\u70B9\u4F53\u529B"],
              ai(event2, player3) {
                const evt = get.event().getParent();
                if (evt == null) {
                  return 0;
                }
                const target2 = evt.player;
                if (get.attitude(player3, target2) > 0) {
                  return 0;
                }
                if (player3.hp > 3 || player3.hp > 1 && player3.hasSkill("zhaxiang")) {
                  return 1;
                }
                if (player3.hp > 2) {
                  return [0, 1].randomGet();
                }
                return 0;
              }
            }).forResult();
            if (controlResult.index == 1) {
              target.addExpose(0.2);
              await target.loseHp();
              return;
            }
            const targetResult = await player2.chooseTarget({
              prompt: `\u662F\u5426\u5C06${get.translation(lib.skill.caozhao_backup.cardname)}\uFF08${get.translation(cards2[0])}\uFF09\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF1F`,
              filterTarget: lib.filter.notMe,
              ai() {
                return -1;
              }
            }).forResult();
            if (targetResult.bool && ((_c = targetResult.targets) == null ? void 0 : _c.length)) {
              const target2 = targetResult.targets[0];
              player2.line(target2, "green");
              (_e = (_d = target2.storage).caozhao_info) != null ? _e : _d.caozhao_info = {};
              target2.storage.caozhao_info[cards2[0].cardid] = lib.skill.caozhao_backup.cardname;
              target2.addSkill("caozhao_info");
              const next = player2.give(cards2, target2, true);
              next.gaintag.add("caozhao");
              await next;
            } else {
              (_g = (_f = player2.storage).caozhao_info) != null ? _g : _f.caozhao_info = {};
              player2.storage.caozhao_info[cards2[0].cardid] = lib.skill.caozhao_backup.cardname;
              player2.addGaintag(cards2, "caozhao");
              player2.addSkill("caozhao_info");
            }
          },
          ai: {
            result: {
              player: 2,
              target: 0.1
            }
          }
        };
      },
      prompt(links, player) {
        return `\u5C06\u4E00\u5F20\u624B\u724C\u58F0\u660E\u4E3A${get.translation(links[0][2])}`;
      }
    },
    ai: {
      order: 1,
      result: {
        player: 1
      }
    }
  },
  caozhao_info: {
    charlotte: true,
    mod: {
      cardname(card, player) {
        if (card.cardid == null) {
          return;
        }
        const map = player.storage.caozhao_info;
        if (map && map[card.cardid] && get.itemtype(card) === "card" && card.hasGaintag("caozhao")) {
          return map[card.cardid];
        }
      },
      cardnature(card, player) {
        if (card.cardid == null) {
          return;
        }
        const map = player.storage.caozhao_info;
        if (map && map[card.cardid] && get.itemtype(card) === "card" && card.hasGaintag("caozhao")) {
          return false;
        }
      }
    }
  },
  olxibing: {
    audio: 2,
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return event.player && event.source && event.player !== event.source && event.player.isAlive() && event.source.isAlive() && (event.player.countCards("he") > 0 || event.source.countCards("he") > 0);
    },
    async cost(event, trigger, player) {
      const source = trigger.source;
      event.result = await player.chooseTarget({
        prompt: get.prompt("olxibing"),
        prompt2: `\u5F03\u7F6E\u81EA\u5DF1\u6216${get.translation(source)}\u7684\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u624B\u724C\u6570\u8F83\u5C11\u7684\u89D2\u8272\u6478\u4E24\u5F20\u724C\u4E14\u4E0D\u80FD\u5BF9\u4F60\u4F7F\u7528\u724C\u76F4\u5230\u56DE\u5408\u7ED3\u675F`,
        filterTarget(card, player2, target) {
          const source2 = get.event().source;
          if (target !== player2 && target !== source2) {
            return false;
          }
          return target.hasCards("he");
        },
        ai(target) {
          const { player: player2, source: source2 } = get.event();
          if (source2 === target) {
            if (get.attitude(player2, source2) > 0) {
              return 0;
            }
            const cards3 = source2.iterableGetCards("he", (card) => lib.filter.canBeDiscarded(card, player2, source2)).map((card) => ({ link: card })).toArray().sort((a, b) => get.buttonValue(b) - get.buttonValue(a)).map((button) => button.link);
            if (source2.countCards("h") - player2.countCards("h") >= Math.max(
              0,
              Math.min(2, cards3.length) - source2.countCards("e", (card) => {
                const index = cards3.indexOf(card);
                return index !== -1 && index < 2;
              })
            )) {
              return 1;
            }
            return 0;
          }
          const cards2 = player2.getCards("he", (card) => lib.filter.cardDiscardable(card, player2, "olxibing")).sort((a, b) => get.useful(a) - get.useful(b));
          if (player2.countCards("h") - source2.countCards("h") < Math.max(
            0,
            Math.min(cards2.length, 2) - player2.countCards("e", (card) => {
              const index = cards2.indexOf(card);
              return index !== -1 && index < 2;
            })
          ) && (cards2.length < 2 || get.value(cards2[1]) < 5.5)) {
            return 0.8;
          }
          return 0;
        }
      }).set("source", source).forResult();
    },
    logTarget: "source",
    async content(event, trigger, player) {
      const source = trigger.source;
      const target = event.targets[0];
      if (target === player) {
        await player.chooseToDiscard({
          selectCard: 2,
          position: "he",
          forced: true
        });
      } else {
        await player.discardPlayerCard({
          target,
          selectButton: 2,
          position: "he",
          forced: true
        });
      }
      if (!player.isIn() || !source.isIn()) {
        return;
      }
      const playerHandCount = player.countCards("h");
      const sourceHandCount = source.countCards("h");
      if (playerHandCount === sourceHandCount) {
        return;
      }
      const drawer = playerHandCount > sourceHandCount ? source : player;
      await drawer.draw(2);
      player.addTempSkill("olxibing2");
      player.markAuto("olxibing2", [drawer]);
    }
  },
  olxibing2: {
    mod: {
      targetEnabled(card, player, target) {
        if (target.getStorage("olxibing2").includes(player)) {
          return false;
        }
      },
      cardSavable(card, player, target) {
        if (target.getStorage("olxibing2").includes(player)) {
          return false;
        }
      }
    },
    onremove: true
  },
  bolan: {
    audio: 2,
    banned: ["kotomi_chuanxiang"],
    global: "bolan_g",
    initList(player) {
      let list;
      const skills2 = [];
      if (get.mode() === "guozhan") {
        list = [];
        for (const characterName in lib.characterPack.mode_guozhan) {
          if (lib.character[characterName]) {
            list.push(characterName);
          }
        }
      } else if (_status.connectMode) {
        list = get.charactersOL();
      } else {
        list = [];
        for (const characterName in lib.character) {
          if (lib.filter.characterDisabled2(characterName) || lib.filter.characterDisabled(characterName)) {
            continue;
          }
          list.push(characterName);
        }
      }
      for (const characterName of list) {
        if (characterName.indexOf("gz_jun") === 0) {
          continue;
        }
        for (const skillName of lib.character[characterName][3]) {
          if (skillName === "bolan") {
            continue;
          }
          const skill = lib.skill[skillName];
          if (!skill || skill.juexingji || skill.hiddenSkill || skill.zhuSkill || skill.dutySkill || skill.chargeSkill || lib.skill.bolan.banned.includes(skillName)) {
            continue;
          }
          if (skill.init || skill.ai && (skill.ai.combo || skill.ai.notemp || skill.ai.neg)) {
            continue;
          }
          const info = lib.translate[`${skillName}_info`];
          if (info && get.plainText(info).indexOf("\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21") !== -1) {
            skills2.add(skillName);
          }
        }
      }
      player.storage.bolan = skills2;
    },
    check(event, player) {
      return true;
    },
    trigger: { player: "phaseUseBegin" },
    frequent: true,
    preHidden: true,
    async content(event, trigger, player) {
      if (!player.isIn()) {
        return;
      }
      if (!player.storage.bolan) {
        lib.skill.bolan.initList(player);
      }
      const list = player.storage.bolan.randomGets(3);
      if (!list.length) {
        return;
      }
      const result = await player.chooseControl(list).set(
        "choiceList",
        list.map((skillName) => {
          return `<div class="skill">\u3010${get.translation(lib.translate[`${skillName}_ab`] || get.translation(skillName).slice(0, 2))}\u3011</div><div>${get.skillInfoTranslation(skillName, player, false)}</div>`;
        })
      ).set("displayIndex", false).set("prompt", "\u535A\u89C8\uFF1A\u8BF7\u9009\u62E9\u4F60\u8981\u83B7\u5F97\u7684\u6280\u80FD").set("ai", () => {
        const controls = _status.event.controls.slice();
        return controls.sort((a, b) => {
          return get.skillRank(b, "in") - get.skillRank(a, "in");
        })[0];
      }).forResult();
      if (!result.control) {
        return;
      }
      player.addTempSkills(result.control, "phaseUseEnd");
      player.popup(result.control);
    },
    ai: { threaten: 0.9 },
    subSkill: {
      g: {
        audio: "bolan",
        forceaudio: true,
        enable: "phaseUse",
        usable: 1,
        prompt: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u6709\u3016\u535A\u89C8\u3017\u7684\u89D2\u8272\u4ECE\u4E09\u4E2A\u63CF\u8FF0\u4E2D\u5305\u542B\u201C\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u201D\u7684\u6280\u80FD\u4E2D\u9009\u62E9\u4E00\u4E2A\uFF0C\u4F60\u83B7\u5F97\u6B64\u6280\u80FD\u76F4\u5230\u6B64\u9636\u6BB5\u7ED3\u675F\u3002",
        chessForceAll: true,
        filter(event, player) {
          return game.hasPlayer((current) => current !== player && current.hasSkill("bolan"));
        },
        filterTarget(card, player, target) {
          return player !== target && target.hasSkill("bolan");
        },
        selectTarget() {
          if (game.countPlayer((current) => lib.skill.bolan_g.filterTarget(null, _status.event.player, current)) === 1) {
            return -1;
          }
          return 1;
        },
        async content(event, trigger, player) {
          await player.loseHp();
          const target = event.targets[0];
          if (!target.isIn() || !player.isIn()) {
            return;
          }
          if (!target.storage.bolan) {
            lib.skill.bolan.initList(target);
          }
          const list = target.storage.bolan.randomGets(3);
          if (!list.length) {
            return;
          }
          const result = await target.chooseControl(list).set(
            "choiceList",
            list.map((skillName) => {
              return `<div class="skill">\u3010${get.translation(lib.translate[`${skillName}_ab`] || get.translation(skillName).slice(0, 2))}\u3011</div><div>${get.skillInfoTranslation(skillName, player, false)}</div>`;
            })
          ).set("displayIndex", false).set("prompt", `\u535A\u89C8\uFF1A\u8BF7\u9009\u62E9\u4EE4${get.translation(player)}\u83B7\u5F97\u7684\u6280\u80FD`).set("ai", () => {
            const controls = _status.event.controls.slice();
            return controls.sort((a, b) => {
              return (get.skillRank(b, "in") - get.skillRank(a, "in")) * get.attitude(_status.event.player, _status.event.getParent().player);
            })[0];
          }).forResult();
          if (!result.control) {
            return;
          }
          target.line(player);
          player.addTempSkills(result.control, "phaseUseEnd");
        },
        ai: {
          order(item, player) {
            if (player.hp >= 5 || player.countCards("h") >= 10) {
              return 10;
            }
            const list = game.filterPlayer((current) => lib.skill.bolan_g.filterTarget(null, player, current));
            for (const target of list) {
              if (get.attitude(target, player) > 0) {
                return 10;
              }
            }
            return 4;
          },
          result: {
            player(player, target) {
              if (player.hasUnknown()) {
                return player.hp + player.countCards("h") / 4 - 5 > 0 ? 1 : 0;
              }
              const tao = player.countCards("h", "tao");
              if (player.hp + tao > 4) {
                return 4 + get.attitude(player, target);
              }
              if (player.hp + tao > 3) {
                return get.attitude(player, target) - 2;
              }
              return 0;
            }
          }
        }
      }
    }
  },
  yifa: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    forced: true,
    logTarget: "player",
    filter(event, player) {
      return player != event.player && (event.card.name == "sha" || get.color(event.card) == "black" && get.type(event.card) == "trick");
    },
    async content(event, trigger, player) {
      const target = trigger.player;
      target.addTempSkill("yifa2", { player: "phaseEnd" });
      target.addMark("yifa2", 1, false);
    },
    ai: { threaten: 0.8 }
  },
  yifa2: {
    charlotte: true,
    onremove: true,
    intro: { content: "\u624B\u724C\u4E0A\u9650-#" },
    mod: {
      maxHandcard(player, num) {
        return num - player.countMark("yifa2");
      }
    }
  },
  buchen: {
    audio: 2,
    trigger: { player: "showCharacterAfter" },
    hiddenSkill: true,
    filter(event, player) {
      var _a;
      var target = _status.currentPhase;
      return ((_a = event.toShow) == null ? void 0 : _a.some((i) => {
        var _a2;
        return (_a2 = get.character(i).skills) == null ? void 0 : _a2.includes("buchen");
      })) && (target == null ? void 0 : target.isIn()) && target != player && target.countGainableCards(player, "he") > 0;
    },
    direct: true,
    async content(event, trigger, player) {
      const target = _status.currentPhase;
      player.gainPlayerCard(target, "he", get.prompt("buchen", target)).set("logSkill", ["buchen", target]);
    }
  },
  smyyingshi: {
    audio: 2,
    locked: true,
    clickableFilter(player) {
      return player.hasSkill("smyyingshi") && player.hasSkill("smyyingshi_viewTop");
    },
    init(player, skill) {
      if (player.isPhaseUsing()) {
        player.addTempSkill(`${skill}_viewTop`, { global: ["phaseChange", "phaseAfter", "phaseBeforeStart"] });
      }
    },
    forced: true,
    trigger: { player: "phaseUseBegin" },
    async content(event, trigger, player) {
      player.addTempSkill(`${event.name}_viewTop`, { global: ["phaseChange", "phaseAfter", "phaseBeforeStart"] });
    },
    clickable(player) {
      if (player.isUnderControl(true)) {
        let createDialogWithControl = function(result) {
          const dialog = ui.create.dialog("\u9E70\u89C6", "peaceDialog");
          result.length > 0 ? dialog.add(result, true) : dialog.addText("\u724C\u5806\u9876\u65E0\u724C");
          const control = ui.create.control("\u786E\u5B9A", () => dialog.close());
          dialog._close = dialog.close;
          dialog.hide = dialog.close = function(...args) {
            control.close();
            return dialog._close(...args);
          };
          if (_status.smyyingshi_clickable) {
            _status.smyyingshi_clickable.close();
          }
          _status.smyyingshi_clickable = dialog;
          dialog.open();
        };
        const cards2 = lib.skill.smyyingshi.getCards(player);
        if (cards2 instanceof Promise) {
          cards2.then(([ok, result]) => createDialogWithControl(result));
        } else {
          createDialogWithControl(cards2);
        }
      }
    },
    getCards(player) {
      const num = player.maxHp;
      if (num > 0) {
        if (game.online) {
          return game.requestSkillData("smyyingshi", "getTopCards", 1e4);
        } else {
          if (ui.cardPile.hasChildNodes !== false) {
            return Array.from(ui.cardPile.childNodes).slice(0, num);
          }
        }
      }
      return [];
    },
    sync: {
      getTopCards(client) {
        if (ui.cardPile.hasChildNodes !== false) {
          return Array.from(ui.cardPile.childNodes).slice(0, client.maxHp);
        }
        return [];
      }
    },
    mark: true,
    marktext: "\u724C",
    intro: {
      mark(dialog, content, player, event, skill) {
        const intronode = ui.create.div(".menubutton.pointerdiv", "\u70B9\u51FB\u53D1\u52A8", function() {
          if (!this.classList.contains("disabled")) {
            this.classList.add("disabled");
            this.style.opacity = 0.5;
            lib.skill[skill].clickable(player);
          }
        });
        if (!_status.gameStarted || !player.isUnderControl(true) || !lib.skill[skill].clickableFilter(player)) {
          intronode.classList.add("disabled");
          intronode.style.opacity = 0.5;
        }
        dialog.add(intronode);
      }
    },
    subSkill: {
      viewTop: {
        charlotte: true
      }
    }
  },
  xiongzhi: {
    audio: 2,
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "thunder",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      while (true) {
        const card = get.cards()[0];
        const content = ["\u724C\u5806\u9876", [card]];
        game.log(player, "\u89C2\u770B\u4E86\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C");
        await player.chooseControl("ok").set("dialog", content);
        if (player.hasUseTarget(card, null, card.name === "sha") || get.info(card).notarget && lib.filter.cardEnabled(card, player)) {
          const result = await player.chooseUseTarget(card, true).forResult();
          if (result == null ? void 0 : result.bool) {
            continue;
          }
        }
        break;
      }
    },
    ai: {
      order: 1,
      result: {
        player(player) {
          if (!player.hasSkill("smyyingshi")) {
            return 1;
          }
          for (var i = 0; i < Math.min(2, player.maxHp); i++) {
            var card = ui.cardPile.childNodes[i];
            if (card) {
              if (!player.hasValueTarget(card)) {
                return 0;
              }
            } else {
              break;
            }
          }
          return 1;
        }
      }
    }
  },
  quanbian: {
    audio: 2,
    trigger: { player: ["useCard", "respond"] },
    hasHand(event) {
      const evts = event.player.getHistory("lose", (evt) => (evt.relatedEvent || evt.getParent()) === event);
      return evts && evts.length === 1 && evts[0].hs.length > 0;
    },
    filter(event, player) {
      const phase = event.getParent("phaseUse");
      if (phase == null || phase.player !== player) {
        return false;
      }
      const suit = get.suit(event.card);
      if (suit == null || !lib.suit.includes(suit) || !lib.skill.quanbian.hasHand(event)) {
        return false;
      }
      return player.getHistory("useCard", (evt) => evt !== event && get.suit(evt.card) === suit && lib.skill.quanbian.hasHand(evt) && evt.getParent("phaseUse") === phase).length + player.getHistory("respond", (evt) => evt !== event && get.suit(evt.card) === suit && lib.skill.quanbian.hasHand(evt) && evt.getParent("phaseUse") === phase).length === 0;
    },
    async cost(event, trigger, player) {
      const result = await player.chooseControl({
        prompt: get.prompt("quanbian"),
        controls: ["cancel2"],
        choiceList: [`\u6478\u4E00\u5F20\u724C`, `\u89C2\u770B\u724C\u5806\u9876\u7684${get.cnNumber(player.maxHp)}\u5F20\u724C\u5E76\u5C06\u5176\u4E2D\u4E00\u5F20\u7F6E\u4E8E\u724C\u5806\u5E95`],
        ai() {
          const event2 = get.event();
          const player2 = event2.player;
          const trigger2 = event2.getTrigger();
          const suit = get.suit(trigger2.card);
          if (player2.hasCards("h", (card) => get.suit(card) === suit && player2.hasValueTarget(card, null, true))) {
            return "cancel2";
          }
          return 0;
        }
      }).forResult();
      event.result = {
        bool: result.control !== "cancel2",
        cost_data: {
          index: result.index
        }
      };
    },
    async content(event, trigger, player) {
      var _a;
      const { index } = event.cost_data;
      player.addTempSkill("quanbian2");
      player.storage.quanbian2.add(get.suit(trigger.card));
      player.markSkill("quanbian2");
      if (index === 0) {
        await player.draw();
        return;
      }
      const cards2 = get.cards(player.maxHp);
      const result = await player.chooseButton({
        createDialog: ["\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u5E95", cards2],
        forced: true
      }).forResult();
      if (!result.bool || !((_a = result.links) == null ? void 0 : _a.length)) {
        return;
      }
      const [bottomCard] = result.links;
      for (const card of cards2.slice().reverse()) {
        card.fix();
        if (card === bottomCard) {
          ui.cardPile.appendChild(card);
        } else {
          ui.cardPile.insertBefore(card, ui.cardPile.firstChild);
        }
      }
      game.updateRoundNumber();
    }
  },
  quanbian2: {
    init(player, skill) {
      if (!player.storage[skill]) {
        player.storage[skill] = [];
      }
    },
    onremove: true,
    mod: {
      cardEnabled2(card, player) {
        if (get.position(card) === "h" && player.storage.quanbian2.includes(get.suit(card))) {
          return false;
        }
      }
    },
    intro: {
      content: "\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528$\u82B1\u8272\u7684\u624B\u724C"
    }
  },
  //卫瓘
  zhongyun: {
    audio: 2,
    trigger: { player: ["damageEnd", "recoverEnd"] },
    forced: true,
    filter(event, player) {
      return player.hp === player.countCards("h") && (player.isDamaged() || game.hasPlayer((current) => player.inRange(current)));
    },
    usable: 1,
    preHidden: ["zhongyun2"],
    async content(event, trigger, player) {
      var _a;
      const filterTarget = (card, player2, target2) => player2.inRange(target2);
      if (!game.hasPlayer((current) => filterTarget("L\u221Epers", player, current))) {
        await player.recover();
        return;
      }
      const bool = player.isHealthy();
      const result = await player.chooseTarget({
        prompt: `\u5FE0\u5141\uFF1A\u5BF9\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3${bool ? "" : "\uFF0C\u6216\u70B9\u53D6\u6D88\u56DE\u590D1\u70B9\u4F53\u529B"}`,
        filterTarget,
        forced: bool,
        ai(target2) {
          const player2 = get.player();
          return get.damageEffect(target2, player2, player2);
        }
      }).forResult();
      if (!result.bool || !((_a = result.targets) == null ? void 0 : _a.length)) {
        await player.recover();
        return;
      }
      const target = result.targets[0];
      player.line(target, "green");
      await target.damage();
    },
    group: "zhongyun2"
  },
  zhongyun2: {
    audio: "zhongyun",
    trigger: {
      player: ["loseAfter"],
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    forced: true,
    sourceSkill: "zhongyun",
    filter(event, player) {
      const cards1 = event.getl(player).hs;
      let cards2 = [];
      if (event.getg) {
        cards2 = event.getg(player);
      }
      return (cards1.length > 0 || cards2.length > 0) && player.countCards("h") === player.hp;
    },
    usable: 1,
    async content(event, trigger, player) {
      var _a;
      if (trigger.delay === false) {
        await game.delayx();
      }
      const filterTarget = (card, player2, target2) => target2 !== player2 && target2.hasDiscardableCards(player2, "he");
      if (!game.hasPlayer((current) => filterTarget("L\u221Epers", player, current))) {
        await player.draw();
        return;
      }
      const result = await player.chooseTarget({
        prompt: "\u5FE0\u5141\uFF1A\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\uFF0C\u6216\u70B9\u53D6\u6D88\u6478\u4E00\u5F20\u724C",
        filterTarget,
        ai(target2) {
          const player2 = get.player();
          const att = get.attitude(player2, target2);
          if (att >= 0) {
            return 0;
          }
          if (target2.hasCards("he", (card) => get.value(card) > 5)) {
            return -att;
          }
          return 0;
        }
      }).forResult();
      if (!result.bool || !((_a = result.targets) == null ? void 0 : _a.length)) {
        await player.draw();
        return;
      }
      const target = result.targets[0];
      player.line(target, "green");
      await player.discardPlayerCard(target, true, "he");
    }
  },
  shenpin: {
    audio: 2,
    trigger: { global: "judge" },
    filter(event, player) {
      var color = get.color(event.player.judging[0], event.player);
      return player.countCards("hes", function(card) {
        if (_status.connectMode && get.position(card) != "e") {
          return true;
        }
        return get.color(card) != color;
      }) > 0;
    },
    popup: false,
    preHidden: true,
    async cost(event, trigger, player) {
      const color = get.color(trigger.player.judging[0], trigger.player);
      event.result = await player.chooseCard(`${get.translation(trigger.player)}\u7684${trigger.judgestr || ""}\u5224\u5B9A\u4E3A${get.translation(trigger.player.judging[0])}\uFF0C${get.prompt(event.skill)}`, "hes", (card) => {
        const { player: player2, color: color2 } = get.event();
        if (get.color(card) == color2) {
          return false;
        }
        const mod2 = game.checkMod(card, player2, "unchanged", "cardEnabled2", player2);
        if (mod2 != "unchanged") {
          return mod2;
        }
        const mod = game.checkMod(card, player2, "unchanged", "cardRespondable", player2);
        if (mod != "unchanged") {
          return mod;
        }
        return true;
      }).set("ai", (card) => {
        const trigger2 = get.event().getTrigger();
        const { player: player2, judging } = get.event();
        const result = trigger2.judge(card) - trigger2.judge(judging);
        const attitude = get.attitude(player2, trigger2.player);
        if (attitude == 0 || result == 0) {
          return 0;
        }
        if (attitude > 0) {
          return result;
        } else {
          return -result;
        }
      }).set("judging", trigger.player.judging[0]).set("color", color).setHiddenSkill(event.skill).forResult();
    },
    async content(event, trigger, player) {
      const next = player.respond(event.cards, event.name, "highlight", "noOrdering");
      await next;
      const { cards: cards2 } = next;
      if (cards2 == null ? void 0 : cards2.length) {
        if (trigger.player.judging[0].clone) {
          trigger.player.judging[0].clone.classList.remove("thrownhighlight");
          game.broadcast(function(card) {
            if (card.clone) {
              card.clone.classList.remove("thrownhighlight");
            }
          }, trigger.player.judging[0]);
          game.addVideo("deletenode", player, get.cardsInfo([trigger.player.judging[0].clone]));
        }
        await game.cardsDiscard(trigger.player.judging[0]);
        trigger.player.judging[0] = cards2[0];
        trigger.orderingCards.addArray(cards2);
        game.log(trigger.player, "\u7684\u5224\u5B9A\u724C\u6539\u4E3A", cards2);
        await game.delay(2);
      }
    },
    ai: {
      rejudge: true,
      tag: { rejudge: 1 }
    }
  },
  //彻里吉
  chexuan: {
    audio: 2,
    enable: "phaseUse",
    derivation: ["cheliji_sichengliangyu", "cheliji_tiejixuanyu", "cheliji_feilunzhanyu"],
    filter(event, player) {
      return !player.getEquips(5).length && player.countCards("he", { color: "black" }) > 0;
    },
    filterCard: { color: "black" },
    position: "he",
    check(card) {
      return 5 - get.value(card);
    },
    async content(event, trigger, player) {
      var _a, _b;
      const result = await player.chooseButton({
        createDialog: ["\u8BF7\u9009\u62E9\u8981\u88C5\u5907\u7684\u5B9D\u7269", [(_a = lib.skill.chexuan.derivation) == null ? void 0 : _a.map((skillName) => ["\u5B9D\u7269", "", skillName]), "vcard"]],
        forced: true,
        ai(button) {
          if (button.link[2] === "cheliji_sichengliangyu" && player.countCards("h") < player.hp) {
            return 1;
          }
          return Math.random();
        }
      }).forResult();
      if (!result.bool || !((_b = result.links) == null ? void 0 : _b.length)) {
        return;
      }
      const name = result.links[0][2];
      const card = game.createCard(name, lib.card[name].cardcolor, 5);
      player.$gain2(card);
      await player.equip(card);
      await game.delay();
    },
    group: "chexuan_lose",
    subfrequent: ["lose"],
    ai: {
      order: 6,
      result: {
        player: 1
      }
    },
    subSkill: {
      lose: {
        audio: "chexuan",
        trigger: {
          player: "loseAfter",
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        frequent: true,
        filter(event, player) {
          const evt = event.getl(player);
          if (!evt || !evt.es || !evt.es.length) {
            return false;
          }
          if (event.name === "equip" && event.player === player) {
            return false;
          }
          for (const card of evt.es) {
            if (get.subtype(card, false) === "equip5") {
              return true;
            }
          }
          return false;
        },
        async content(event, trigger, player) {
          var _a;
          const result = await player.judge((card2) => {
            if (get.color(card2) === "black") {
              return 3;
            }
            return 0;
          }).forResult();
          if (!result.bool) {
            return;
          }
          const name = (_a = lib.skill.chexuan.derivation) == null ? void 0 : _a.randomGet();
          const card = game.createCard(name, lib.card[name].cardcolor, 5);
          player.$gain2(card);
          await player.equip(card);
          await game.delay();
        }
      }
    }
  },
  qiangshou: {
    mod: {
      globalFrom(player, target, distance) {
        if (player.getEquips(5).length) {
          return distance - 1;
        }
      }
    },
    ai: {
      combo: "chexuan"
    }
  },
  cheliji_sichengliangyu: {
    trigger: { global: "phaseJieshuBegin" },
    equipSkill: true,
    cardcolor: "heart",
    filter(event, player) {
      return player.countCards("h") < player.hp && player.getEquip("cheliji_sichengliangyu") != null;
    },
    async content(event, trigger, player) {
      await player.draw(2);
      const card = player.getEquip("cheliji_sichengliangyu");
      if (card) {
        await player.discard({ cards: [card] });
      }
    }
  },
  cheliji_tiejixuanyu: {
    trigger: { global: "phaseJieshuBegin" },
    equipSkill: true,
    cardcolor: "club",
    filter(event, player) {
      return player !== event.player && !event.player.hasHistory("sourceDamage") && event.player.hasCards("he") && player.getEquip("cheliji_tiejixuanyu") != null;
    },
    logTarget: "player",
    check(event, player) {
      return get.attitude(player, event.player) < 0;
    },
    async content(event, trigger, player) {
      await trigger.player.chooseToDiscard({
        selectCard: 2,
        position: "he",
        forced: true
      });
      const card = player.getEquip("cheliji_tiejixuanyu");
      if (card) {
        await player.discard({ cards: [card] });
      }
    }
  },
  cheliji_feilunzhanyu: {
    trigger: { global: "phaseJieshuBegin" },
    equipSkill: true,
    cardcolor: "spade",
    filter(event, player) {
      return player !== event.player && event.player.hasHistory("useCard", (card) => get.type(card.card) !== "basic") && event.player.hasCards("he") && player.getEquip("cheliji_feilunzhanyu") != null;
    },
    logTarget: "player",
    check(event, player) {
      return get.attitude(player, event.player) <= 0;
    },
    async content(event, trigger, player) {
      var _a;
      const result = await trigger.player.chooseCard({
        prompt: `\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9${get.translation(player)}`,
        position: "he",
        forced: true
      }).forResult();
      if (result.bool && ((_a = result.cards) == null ? void 0 : _a.length)) {
        await trigger.player.give(result.cards, player);
      }
      const card = player.getEquip("cheliji_feilunzhanyu");
      if (card) {
        await player.discard({ cards: [card] });
      }
    }
  },
  //司马伷和黄祖
  caiwang: {
    audio: 2,
    trigger: { global: ["useCard", "respond"] },
    preHidden: true,
    filter(event, player) {
      if (!Array.isArray(event.respondTo) || event.respondTo[0] === event.player || ![event.respondTo[0], event.player].includes(player)) {
        return false;
      }
      const color = get.color(event.card);
      if (color === "none" || get.color(event.respondTo[1]) !== color) {
        return false;
      }
      const target = lib.skill.caiwang.logTarget(event, player);
      return target[player.getStorage("naxiang2").includes(target) ? "countGainableCards" : "countDiscardableCards"](player, "he") > 0;
    },
    logTarget(event, player) {
      return player === event.respondTo[0] ? event.player : event.respondTo[0];
    },
    prompt2(event, player) {
      const target = lib.skill.caiwang.logTarget(event, player);
      return `${player.getStorage("naxiang2").includes(target) ? "\u83B7\u5F97" : "\u5F03\u7F6E"}\u8BE5\u89D2\u8272\u7684\u4E00\u5F20\u724C`;
    },
    check(event, player) {
      return get.attitude(player, lib.skill.caiwang.logTarget(event, player)) <= 0;
    },
    popup: false,
    async content(event, trigger, player) {
      if (player !== game.me && !player.isOnline()) {
        await game.delayx();
      }
      const target = lib.skill.caiwang.logTarget(trigger, player);
      player.logSkill(event.name, target);
      await player[player.getStorage("naxiang2").includes(target) ? "gainPlayerCard" : "discardPlayerCard"](target, "he", true);
    }
  },
  naxiang: {
    audio: 2,
    trigger: {
      player: "damageEnd",
      source: "damageSource"
    },
    forced: true,
    preHidden: true,
    filter(event, player) {
      const target = lib.skill.naxiang.logTarget(event, player);
      return target && target !== player && target.isAlive();
    },
    logTarget(event, player) {
      if (event == null) {
        return;
      }
      return player === event.player ? event.source : event.player;
    },
    async content(_event, trigger, player) {
      player.addTempSkill("naxiang2", { player: "phaseBegin" });
      if (!player.storage.naxiang2) {
        player.storage.naxiang2 = [];
      }
      player.storage.naxiang2.add(lib.skill.naxiang.logTarget(trigger, player));
      player.markSkill("naxiang2");
    },
    ai: {
      combo: "caiwang"
    }
  },
  naxiang2: {
    onremove: true,
    intro: {
      content: "\u5DF2\u63A5\u53D7$\u7684\u6295\u964D\uFF1B\u5BF9\u8FD9\u4E9B\u89D2\u8272\u53D1\u52A8\u3010\u624D\u671B\u3011\u65F6\u5C06\u201C\u5F03\u7F6E\u201D\u6539\u4E3A\u201C\u83B7\u5F97\u201D"
    }
  },
  //李肃
  qiaoyan: {
    audio: 2,
    trigger: { player: "damageBegin2" },
    forced: true,
    filter(event, player) {
      return player !== _status.currentPhase && event.source && event.source !== player;
    },
    logTarget: "source",
    async content(event, trigger, player) {
      var _a;
      const expansionCards = player.getExpansions("qiaoyan");
      if (expansionCards.length) {
        const source = trigger.source;
        await source.gain({
          cards: expansionCards,
          source: player,
          animate: "give",
          bySelf: true
        });
        return;
      }
      trigger.cancel();
      await player.draw();
      const handCards = player.getCards("he");
      if (!handCards.length) {
        return;
      }
      const result = handCards.length === 1 ? { bool: true, cards: handCards } : await player.chooseCard({
        prompt: "\u5C06\u4E00\u5F20\u724C\u4F5C\u4E3A\u201C\u73E0\u201D\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A",
        position: "he",
        forced: true
      }).forResult();
      if (!result.bool || !((_a = result.cards) == null ? void 0 : _a.length)) {
        return;
      }
      await player.addToExpansion({
        cards: result.cards,
        source: player,
        animate: "give",
        gaintag: ["qiaoyan"]
      });
    },
    marktext: "\u73E0",
    intro: { content: "expansion", markcount: "expansion" },
    onremove(player, skill) {
      const cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile({ cards: cards2 });
      }
    },
    ai: {
      filterDamage: true,
      skillTagFilter(player, tag, arg) {
        if (!player.getExpansions("qiaoyan").length) {
          return false;
        }
        if (arg && arg.player) {
          if (arg.player.hasSkillTag("jueqing", false, player)) {
            return false;
          }
        }
      }
    }
  },
  xianzhu: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    locked: true,
    filter(event, player) {
      return player.getExpansions("qiaoyan").length > 0;
    },
    async cost(event, trigger, player) {
      event.cards = player.getExpansions("qiaoyan");
      event.result = await player.chooseTarget({
        prompt: "\u8BF7\u9009\u62E9\u3010\u732E\u73E0\u3011\u7684\u76EE\u6807",
        prompt2: `\u5C06${get.translation(event.cards)}\u4EA4\u7ED9\u4E00\u540D\u89D2\u8272\u3002\u82E5\u8BE5\u89D2\u8272\u4E0D\u4E3A\u4F60\u81EA\u5DF1\uFF0C\u5219\u4F60\u4EE4\u5176\u89C6\u4E3A\u5BF9\u5176\u653B\u51FB\u8303\u56F4\u5185\u7684\u53E6\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011`,
        forced: true,
        ai(target) {
          const player2 = get.player();
          const evt = get.event().getParent();
          if (evt == null) {
            return 0;
          }
          let eff = get.sgn(get.attitude(player2, target)) * get.value(evt.cards[0], target);
          if (player2 !== target) {
            eff += Math.max(...game.filterPlayer((current) => current !== target && player2.inRange(current) && target.canUse("sha", current, false)).map((current) => get.effect(current, { name: "sha" }, target, player2)));
          }
          return eff;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const cards2 = player.getExpansions("qiaoyan");
      const target = event.targets[0];
      await player.give(cards2, target, true);
      if (player === target || !target.isIn() || !player.isIn()) {
        return;
      }
      if (!game.hasPlayer((current) => current !== target && player.inRange(current) && target.canUse("sha", current, false))) {
        return;
      }
      const str = get.translation(target);
      const result = await player.chooseTarget({
        prompt: `\u9009\u62E9\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u89D2\u8272\uFF0C\u89C6\u4E3A${str}\u5BF9\u5176\u4F7F\u7528\u3010\u6740\u3011`,
        filterTarget(card2, player2, current) {
          return player2.inRange(current) && get.event().target.canUse("sha", current, false);
        },
        forced: true,
        ai(current) {
          const { player: player2, target: target2 } = get.event();
          return get.effect(current, { name: "sha" }, target2, player2);
        }
      }).set("target", target).forResult();
      if (!result.bool || !((_a = result.targets) == null ? void 0 : _a.length)) {
        return;
      }
      const card = get.autoViewAs({ name: "sha", isCard: true });
      await target.useCard({
        card,
        targets: result.targets,
        addCount: false
      });
    },
    ai: { combo: "qiaoyan" }
  },
  huirong: {
    audio: 2,
    trigger: { player: "showCharacterAfter" },
    filter(event, player) {
      var _a;
      return ((_a = event.toShow) == null ? void 0 : _a.some((i) => {
        var _a2;
        return (_a2 = get.character(i).skills) == null ? void 0 : _a2.includes("huirong");
      })) && game.hasPlayer((target) => {
        const num = target.countCards("h");
        return num > target.hp || num < Math.min(5, target.hp);
      });
    },
    hiddenSkill: true,
    locked: true,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(
        "\u8BF7\u9009\u62E9\u3010\u6167\u5BB9\u3011\u7684\u76EE\u6807",
        "\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u624B\u724C\u6570\u6478\u81F3/\u5F03\u7F6E\u81F3\u4E0E\u5176\u4F53\u529B\u503C\u76F8\u540C\uFF08\u81F3\u591A\u6478\u81F3\u4E94\u5F20\uFF09",
        (card, player2, target) => {
          const num = target.countCards("h");
          return num > target.hp || num < Math.min(5, target.hp);
        },
        true
      ).set("ai", (target) => {
        const att = get.attitude(get.player(), target);
        const num = target.countCards("h");
        if (num > target.hp) {
          return -att * (num - target.hp);
        }
        return att * Math.max(0, Math.min(5, target.hp) - target.countCards("h"));
      }).forResult();
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      if (target.countCards("h") < target.hp) {
        await target.drawTo(Math.min(5, target.hp));
      } else if (target.countCards("h") > target.hp) {
        await target.chooseToDiscard("h", true, target.countCards("h") - target.hp, "allowChooseAll");
      }
    }
  },
  ciwei: {
    init: () => {
      game.addGlobalSkill("ciwei_ai");
    },
    onremove: () => {
      if (!game.hasPlayer((i) => i.hasSkill("ciwei", null, null, false), true)) {
        game.removeGlobalSkill("ciwei_ai");
      }
    },
    audio: 2,
    trigger: { global: "useCard" },
    direct: true,
    preHidden: true,
    filter(event, player) {
      if (event.all_excluded || event.player === player || event.player !== _status.currentPhase || !player.hasCards("he")) {
        return false;
      }
      return event.player.getHistory("useCard").indexOf(event) === 1 && ["basic", "trick"].includes(get.type(event.card));
    },
    async content(event, trigger, player) {
      if (player !== game.me && !player.isOnline()) {
        await game.delayx();
      }
      const next = player.chooseToDiscard({
        prompt: get.prompt("ciwei", trigger.player),
        prompt2: `\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u53D6\u6D88${get.translation(trigger.card)}\u7684\u6240\u6709\u76EE\u6807`,
        position: "he"
      }).set("ai", (card) => _status.event.goon / 1.4 - get.value(card)).set(
        "goon",
        (() => {
          if (!trigger.targets.length) {
            return -get.attitude(player, trigger.player);
          }
          let num = 0;
          for (const target of trigger.targets) {
            num -= get.effect(target, trigger.card, trigger.player, player);
          }
          return num;
        })()
      ).setHiddenSkill(event.name);
      next.logSkill = ["ciwei", trigger.player];
      const result = await next.forResult();
      if (!result.bool) {
        return;
      }
      trigger.targets.length = 0;
      trigger.all_excluded = true;
    }
  },
  ciwei_ai: {
    mod: {
      aiOrder(player, card, num) {
        if (player != _status.currentPhase || player.getHistory("useCard").length > 1 || !game.hasPlayer(function(current) {
          return current != player && (get.realAttitude || get.attitude)(current, player) < 0 && current.hasSkill("ciwei") && current.countCards("he") > 0;
        })) {
          return;
        }
        if (player.getHistory("useCard").length == 0) {
          if (["basic", "trick"].includes(get.type(card))) {
            return num + 10;
          }
          return;
        }
        if (!["basic", "trick"].includes(get.type(card))) {
          return num + 10;
        }
        if (!player._ciwei_temp) {
          player._ciwei_temp = true;
          num /= Math.max(1, player.getUseValue(card));
        }
        delete player._ciwei_temp;
        return num;
      }
    },
    trigger: { player: "dieAfter" },
    sourceSkill: "ciwei",
    filter() {
      return !game.hasPlayer((current) => current.hasSkill("ciwei", null, null, false), true);
    },
    silent: true,
    forceDie: true,
    async content(_) {
      game.removeGlobalSkill("ciwei_ai");
    }
  },
  caiyuan: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    preHidden: true,
    filter(event, player) {
      if (player.phaseNumber <= 1) {
        return false;
      }
      const history1 = _status.globalHistory, history2 = player.actionHistory;
      for (let i = 0; i < Math.min(history1.length, history2.length); i++) {
        let i1 = history1.length - 1 - i, i2 = history2.length - 1 - i;
        if (i > 0 && history2[i2].isMe) {
          break;
        }
        if (history1[i1].changeHp.some((evt) => evt.player == player && evt.num < 0)) {
          return false;
        }
      }
      return true;
    },
    async content(event, trigger, player) {
      await player.draw(2);
    }
  },
  zhuosheng: {
    audio: 2,
    trigger: { player: "useCard2" },
    locked: false,
    init(player) {
      player.addSkill("zhuosheng_count");
      if (game.phaseNumber > 0) {
        const handCards = player.getCards("h");
        const allHistory = player.getAllHistory();
        let cards2 = [];
        for (let i = allHistory.length - 1; i >= 0; i--) {
          for (const gainEvent of allHistory[i].gain) {
            cards2.addArray(gainEvent.cards);
          }
          if (allHistory[i].isRound) {
            break;
          }
        }
        cards2 = cards2.filter((card) => handCards.includes(card));
        if (cards2.length) {
          player.addGaintag(cards2, "zhuosheng");
        }
      }
    },
    onremove(player) {
      player.removeSkill("zhuosheng_count");
      player.removeGaintag("zhuosheng");
    },
    mod: {
      targetInRange(card, player) {
        var _a;
        if (get.type(card) !== "basic") {
          return;
        }
        if (!(game.online ? player === _status.currentPhase : player.isPhaseUsing())) {
          return;
        }
        if (get.number(card) === "unsure" || ((_a = card.cards) == null ? void 0 : _a.every((card2) => card2.hasGaintag("zhuosheng")))) {
          return true;
        }
      },
      cardUsable(card, player) {
        var _a;
        if (get.mode() === "guozhan" || get.type(card) !== "basic") {
          return;
        }
        if (!(game.online ? player === _status.currentPhase : player.isPhaseUsing())) {
          return;
        }
        if (get.number(card) === "unsure" || ((_a = card.cards) == null ? void 0 : _a.every((card2) => card2.hasGaintag("zhuosheng")))) {
          return Infinity;
        }
      },
      aiOrder(player, card, num) {
        if (get.itemtype(card) === "card" && card.hasGaintag("zhuosheng") && get.type(card) === "basic") {
          return num - 0.1;
        }
      }
    },
    filter(event, player) {
      if (!lib.skill.zhuosheng.filterx(event, player)) {
        return false;
      }
      if (get.type(event.card) !== "trick") {
        return false;
      }
      if (event.targets && event.targets.length > 0) {
        return true;
      }
      const info = get.info(event.card);
      if (info.allowMultiple === false) {
        return false;
      }
      if (event.targets && !info.multitarget) {
        if (game.hasPlayer((current) => !event.targets.includes(current) && lib.filter.targetEnabled2(event.card, player, current) && lib.filter.targetInRange(event.card, player, current))) {
          return true;
        }
      }
      return false;
    },
    filterx(event, player) {
      if (!player.isPhaseUsing()) {
        return false;
      }
      return player.hasHistory("lose", (evt) => {
        if ((evt.relatedEvent || evt.getParent()) !== event) {
          return false;
        }
        return Object.values(evt.gaintag_map).flat().includes("zhuosheng");
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt("zhuosheng"),
        prompt2: `\u4E3A${get.translation(trigger.card)}\u589E\u52A0\u6216\u51CF\u5C11\u4E00\u4E2A\u76EE\u6807`,
        filterTarget(_card, _player, target) {
          const { player: player2, card, targets } = get.event();
          if (targets.includes(target) && targets.length > 1) {
            return true;
          }
          return !targets.includes(target) && lib.filter.targetEnabled2(card, player2, target);
        },
        ai(target) {
          const event2 = get.event();
          const { player: player2, card, targets } = event2;
          return get.effect(target, card, player2, player2) * (targets.includes(target) ? -1 : 1);
        }
      }).set("card", trigger.card).set("targets", trigger.targets).forResult();
    },
    logTarget: "targets",
    async content(event, trigger, player) {
      if (!event.isMine() && !event.isOnline()) {
        await game.delayx();
      }
      if (trigger.targets.includes(event.targets[0])) {
        trigger.targets.removeArray(event.targets);
      } else {
        trigger.targets.addArray(event.targets);
      }
    },
    group: ["zhuosheng_equip", "zhuosheng_silent"],
    subfrequent: ["equip"],
    subSkill: {
      equip: {
        audio: "zhuosheng",
        trigger: { player: "useCard" },
        filter(event, player) {
          return get.type(event.card) === "equip" && lib.skill.zhuosheng.filterx(event, player);
        },
        frequent: true,
        prompt2: "\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C",
        async content(event, trigger, player) {
          await player.draw();
        }
      },
      silent: {
        trigger: { player: "useCard1" },
        silent: true,
        firstDo: true,
        filter(event, player) {
          return get.mode() !== "guozhan" && get.type(event.card) === "basic" && lib.skill.zhuosheng.filterx(event, player) && event.addCount !== false;
        },
        async content(event, trigger, player) {
          if (trigger.addCount !== false) {
            trigger.addCount = false;
            const stat = trigger.player.getStat().card;
            const name = trigger.card.name;
            if (typeof stat[name] === "number") {
              stat[name]--;
            }
          }
        }
      },
      count: {
        trigger: {
          player: "gainBegin",
          global: "roundStart"
        },
        silent: true,
        filter(event, player) {
          if (event.name === "gain") {
            return event.getParent(2).name !== "zhuosheng_equip";
          }
          return game.roundNumber > 1;
        },
        async content(event, trigger, player) {
          if (trigger.name == "gain") {
            trigger.gaintag.add("zhuosheng");
          } else {
            player.removeGaintag("zhuosheng");
          }
        }
      }
    }
  },
  xinquanbian: {
    audio: "quanbian",
    preHidden: true,
    trigger: { player: ["useCard", "respond"] },
    filter(event, player) {
      var phase = event.getParent("phaseUse");
      if (!phase || phase.player != player) {
        return false;
      }
      var suit = get.suit(event.card);
      if (!lib.suit.includes(suit) || !lib.skill.quanbian.hasHand(event)) {
        return false;
      }
      return player.getHistory("useCard", function(evt) {
        return evt != event && get.suit(evt.card) == suit && lib.skill.quanbian.hasHand(evt) && evt.getParent("phaseUse") == phase;
      }).length + player.getHistory("respond", function(evt) {
        return evt != event && get.suit(evt.card) == suit && lib.skill.quanbian.hasHand(evt) && evt.getParent("phaseUse") == phase;
      }).length == 0;
    },
    async content(event, trigger, player) {
      const cards2 = get.cards(Math.min(5, player.maxHp), true);
      await game.cardsGotoOrdering(cards2);
      const suit = get.suit(trigger.card);
      const result = await player.chooseToMove("\u6743\u53D8\uFF1A\u83B7\u5F97\u4E00\u5F20\u4E0D\u4E3A" + get.translation(suit) + "\u82B1\u8272\u7684\u724C\u5E76\u6392\u5217\u5176\u4ED6\u724C").set("suit", suit).set("list", [["\u724C\u5806\u9876", cards2], ["\u83B7\u5F97"]]).set("filterMove", function(from, to, moved) {
        var suit2 = _status.event.suit;
        if (moved[0].includes(from.link)) {
          if (typeof to == "number") {
            if (to == 1) {
              if (moved[1].length) {
                return false;
              }
              return get.suit(from.link, false) != suit2;
            }
            return true;
          }
          if (moved[1].includes(to.link)) {
            return get.suit(from.link, false) != suit2;
          }
          return true;
        } else {
          if (typeof to == "number") {
            return true;
          }
          return get.suit(to.link, false) != suit2;
        }
      }).set("processAI", function(list) {
        var cards3 = list[0][1].slice(0).sort(function(a, b) {
          return get.value(b) - get.value(a);
        }), gains = [];
        for (var i of cards3) {
          if (get.suit(i, false) != _status.event.suit) {
            cards3.remove(i);
            gains.push(i);
            break;
          }
        }
        return [cards3, gains];
      }).forResult();
      if (result.bool) {
        const list = result.moved;
        if (list[1].length) {
          await player.gain(list[1], "gain2");
        }
        if (list[0].length) {
          await game.cardsGotoPile(list[0].reverse(), "insert");
        }
      }
    },
    //group:'xinquanbian_count',
    init: (player, skill) => player.addSkill("xinquanbian_count"),
    onremove: (player, skill) => player.removeSkill("xinquanbian_count")
  },
  xinquanbian_count: {
    trigger: {
      player: ["useCard0", "phaseUseBefore", "phaseUseAfter"]
    },
    silent: true,
    firstDo: true,
    charlotte: true,
    sourceSkill: "xinquanbian",
    filter(event, player) {
      if (event.name === "phaseUse") {
        return true;
      }
      return player.isPhaseUsing() && lib.skill.quanbian.hasHand(event) && get.type(event.card) != "equip";
    },
    async content(event, trigger, player) {
      const stat = player.getStat("skill");
      if (trigger.name === "phaseUse") {
        delete stat.xinquanbian;
      } else {
        if (!stat.xinquanbian) {
          stat.xinquanbian = 0;
        }
        stat.xinquanbian++;
      }
    },
    mod: {
      cardEnabled2(card, player) {
        var stat = player.getStat("skill");
        if (stat.xinquanbian && stat.xinquanbian >= player.maxHp && get.position(card) == "h" && get.type(card, null, player) != "equip") {
          return false;
        }
      }
    }
  },
  taoyin: {
    audio: 2,
    trigger: { player: "showCharacterAfter" },
    hiddenSkill: true,
    logTarget() {
      return _status.currentPhase;
    },
    filter(event, player) {
      var _a;
      const target = _status.currentPhase;
      return player != target && (target == null ? void 0 : target.isAlive()) && ((_a = event.toShow) == null ? void 0 : _a.some((i) => {
        var _a2;
        return (_a2 = get.character(i).skills) == null ? void 0 : _a2.includes("taoyin");
      }));
    },
    check(event, player) {
      return get.attitude(player, _status.currentPhase) < 0;
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      target.addTempSkill(event.name + "_effect");
      target.addMark(event.name + "_effect", 2, false);
    },
    ai: { expose: 0.2 },
    subSkill: {
      effect: {
        onremove: true,
        charlotte: true,
        intro: { content: "\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650-#" },
        mod: {
          maxHandcard(player, num) {
            return num - player.countMark("taoyin_effect");
          }
        }
      }
    }
  },
  yimie: {
    audio: 2,
    usable: 1,
    preHidden: true,
    trigger: { source: "damageBegin1" },
    filter(event, player) {
      return player != event.player && event.num < event.player.hp;
    },
    check(event, player) {
      if (event.player.hasSkillTag("nodamage", null, {
        source: player,
        card: event.card,
        natures: get.natureList(event)
      })) {
        return false;
      }
      let tj = player.countCards("hs", function(card) {
        return get.name(card) === "tao" || get.name(card) === "jiu";
      }), att = get.attitude(_status.event.player, event.player), eff = get.damageEffect(event.player, player, _status.event.player, get.natureList(event)), fd = event.player.hasSkillTag("filterDamage", null, {
        player,
        card: event.card
      }), hp = player.hp + tj;
      if (player.storage.tairan2) {
        hp -= player.storage.tairan2;
      }
      if (eff <= 0 || fd || att >= -2 || Math.abs(hp) <= 1) {
        return false;
      }
      if (hp > 2 || eff > 0 && event.player.isLinked() && event.hasNature()) {
        return true;
      }
      return !event.player.countCards("hs") || event.player.hp > 2 * event.num && !event.player.hasSkillTag("maixie");
    },
    logTarget: "player",
    async content(event, trigger, player) {
      player.loseHp();
      trigger.player.addTempSkill("yimie2");
      trigger.yimie_num = trigger.player.hp - trigger.num;
      trigger.num = trigger.player.hp;
    },
    ai: {
      damageBonus: true,
      skillTagFilter(player, tag, arg) {
        return arg && arg.target && arg.target.hp > 1 && player.hp > 1 && get.attitude(player, arg.target) < -2;
      }
    }
  },
  yimie2: {
    trigger: { player: "damageEnd" },
    forced: true,
    popup: false,
    charlotte: true,
    sourceSkill: "yimie",
    filter(event, player) {
      return typeof event.yimie_num == "number";
    },
    async content(event, trigger, player) {
      await player.recover(trigger.yimie_num);
    }
  },
  ruilve: {
    audio: 2,
    global: "ruilve2",
    zhuSkill: true
  },
  ruilve2: {
    enable: "phaseUse",
    discard: false,
    lose: false,
    delay: false,
    line: true,
    log: false,
    prepare(cards2, player, targets) {
      targets[0].logSkill("ruilve");
    },
    prompt() {
      var player = _status.event.player;
      var list = game.filterPlayer(function(target) {
        return target != player && target.hasZhuSkill("ruilve", player);
      });
      var str = "\u5C06\u4E00\u5F20\u5177\u6709\u4F24\u5BB3\u6807\u7B7E\u7684\u57FA\u672C\u724C\u6216\u9526\u56CA\u724C\u4EA4\u7ED9" + get.translation(list);
      if (list.length > 1) {
        str += "\u4E2D\u7684\u4E00\u4EBA";
      }
      return str;
    },
    filter(event, player) {
      if (player.group != "jin") {
        return false;
      }
      if (player.countCards("h", lib.skill.ruilve2.filterCard) == 0) {
        return false;
      }
      return game.hasPlayer(function(target) {
        return target != player && target.hasZhuSkill("ruilve", player) && !target.hasSkill("ruilve3");
      });
    },
    filterCard(card) {
      if (!get.is.damageCard(card)) {
        return false;
      }
      var type = get.type(card);
      return type == "basic" || type == "trick";
    },
    visible: true,
    filterTarget(card, player, target) {
      return target != player && target.hasZhuSkill("ruilve", player) && !target.hasSkill("ruilve3");
    },
    async content(event, trigger, player) {
      player.give(event.cards, event.target);
      event.target.addTempSkill("ruilve3", "phaseUseEnd");
    },
    ai: {
      expose: 0.3,
      order: 1,
      result: {
        target: 5
      }
    }
  },
  ruilve3: {},
  tairan: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    preHidden: true,
    filter(event, player) {
      return player.hp < player.maxHp || player.countCards("h") < player.maxHp;
    },
    async content(_event, _trigger, player) {
      player.addSkill("tairan2");
      if (!player.storage.tairan2) {
        player.storage.tairan2 = 0;
      }
      const num = player.maxHp - player.hp;
      if (num > 0) {
        player.storage.tairan2 = num;
        await player.recover({ num });
      }
      if (player.countCards("h") >= player.maxHp) {
        return;
      }
      const next = player.drawTo(player.maxHp);
      next.gaintag = ["tairan"];
      await next;
    }
  },
  tairan2: {
    mod: {
      aiOrder(player, card, num) {
        if (card.hasGaintag && card.hasGaintag("tairan")) {
          return 10 * num;
        }
      },
      aiValue(player, card, num) {
        if (card.hasGaintag && card.hasGaintag("tairan")) {
          if (card.name !== "wuxie" && (get.type(card) === "basic" || get.type(card, "trick") === "trick")) {
            return num / 64;
          }
          return num / 8;
        }
      },
      aiUseful(player, card, num) {
        return lib.skill.tairan2.mod.aiValue.apply(this, arguments);
      }
    },
    audio: "tairan",
    trigger: { player: "phaseUseBegin" },
    charlotte: true,
    forced: true,
    onremove: true,
    sourceSkill: "tairan",
    async content(_event, _trigger, player) {
      const map = player.storage.tairan2;
      if (map > 0) {
        player.loseHp(map);
      }
      const hs = player.getCards("h", (card) => card.hasGaintag("tairan"));
      if (hs.length) {
        player.discard({ cards: hs });
      }
      player.removeSkill("tairan2");
    }
  },
  baoqie: {
    audio: 2,
    trigger: { player: "showCharacterAfter" },
    forced: true,
    hiddenSkill: true,
    filter(event, player) {
      var _a;
      return (_a = event.toShow) == null ? void 0 : _a.some((i) => {
        var _a2;
        return (_a2 = get.character(i).skills) == null ? void 0 : _a2.includes("baoqie");
      });
    },
    async content(event, _trigger, player) {
      const card = get.cardPile((card2) => get.subtype(card2, false) === "equip5" && !get.cardtag(card2, "gifts"));
      if (!card) {
        return;
      }
      await player.gain({
        cards: [card],
        animate: "gain2"
      });
      if (!player.hasCards("h", (cardx) => cardx === card) || get.subtype(card) !== "equip5") {
        return;
      }
      const next = player.chooseUseTarget({ card });
      next.nopopup = true;
      await next;
    }
  },
  jyishi: {
    audio: 2,
    trigger: { global: ["loseAfter", "loseAsyncAfter"] },
    usable: 1,
    preHidden: true,
    filter(event, player) {
      var _a;
      const target = _status.currentPhase;
      if (!target || !target.isIn() || event.type != "discard" || !target.isPhaseUsing()) {
        return false;
      }
      if (target == player) {
        return false;
      }
      const evt = event.getl(target);
      return (_a = evt == null ? void 0 : evt.hs) == null ? void 0 : _a.someInD("d");
    },
    async cost(event, trigger, player) {
      const target = _status.currentPhase, cards2 = trigger.getl(target).hs.filterInD("d");
      event.cards = cards2;
      let str = "\u662F\u5426\u53D1\u52A8\u3010\u5B9C\u5BA4\u3011\u4EE4" + get.translation(target) + "\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u724C";
      if (cards2.length > 1) {
        str += "\uFF0C\u7136\u540E\u83B7\u5F97\u5176\u4F59\u7684\u724C";
      }
      str += "\uFF1F";
      const { bool, links } = await player.chooseButton([str, cards2]).set("ai", (button) => {
        const card = button.link;
        const { player: player2, source } = get.event();
        if (get.attitude(player2, source) > 0) {
          return Math.max(1, source.getUseValue(card, null, true));
        }
        const cards3 = get.event().getParent().cards.slice(0);
        if (cards3.length == 1) {
          return -get.value(card);
        }
        cards3.remove(card);
        return get.value(cards3) - get.value(card) - 2;
      }).set("source", target).setHiddenSkill(event.skill).forResult();
      event.result = {
        bool,
        targets: [target],
        cost_data: links
      };
    },
    async content(event, trigger, player) {
      const {
        targets: [target],
        cost_data: links
      } = event, cards2 = trigger.getl(target).hs.filterInD("d");
      await target.gain(links, "gain2");
      cards2.remove(links[0]);
      if (cards2.length) {
        await player.gain(cards2, "gain2");
      }
    }
  },
  shiduo: {
    audio: 2,
    usable: 1,
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((target) => player !== target && player.canCompare(target));
    },
    filterTarget(card, player, target) {
      return player !== target && player.canCompare(target);
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const { bool } = await player.chooseToCompare(target).forResult();
      if (!bool || !target.isAlive()) {
        return;
      }
      const targetHands = target.getCards("h");
      if (targetHands.length) {
        await player.gain({
          cards: targetHands,
          source: target,
          animate: "giveAuto",
          bySelf: true
        });
      }
      const giveCount = Math.floor(player.countCards("h") / 2);
      if (!giveCount || !target.isAlive()) {
        return;
      }
      await player.chooseToGive({
        prompt: `\u4EA4\u7ED9${get.translation(target)}${get.cnNumber(giveCount)}\u5F20\u724C`,
        target,
        selectCard: giveCount,
        position: "h",
        forced: true
      });
    },
    ai: {
      order: 1,
      result: {
        target(player, target) {
          const delta = target.countCards("h") - player.countCards("h");
          if (delta < 0) {
            return 0;
          }
          return -1 - delta;
        }
      }
    }
  },
  tuishi: {
    audio: 2,
    trigger: { player: "showCharacterAfter" },
    forced: true,
    locked: false,
    hiddenSkill: true,
    filter(event, player) {
      var _a;
      const target = _status.currentPhase;
      return player !== target && target && target.isAlive() && ((_a = event.toShow) == null ? void 0 : _a.some((i) => {
        var _a2;
        return (_a2 = get.character(i).skills) == null ? void 0 : _a2.includes("tuishi");
      }));
    },
    async content(_event, _trigger, player) {
      player.addTempSkill("tuishi2");
    }
  },
  tuishi2: {
    trigger: { global: "phaseEnd" },
    charlotte: true,
    sourceSkill: "tuishi",
    filter(event, player) {
      const target = _status.currentPhase;
      return target != null && target !== player && target.isAlive() && game.hasPlayer((current) => current !== target && target.inRange(current));
    },
    async cost(event, trigger, player) {
      const targetx = _status.currentPhase;
      event.result = await player.chooseTarget({
        prompt: get.prompt2("tuishi", targetx),
        filterTarget(card, player2, target) {
          const targetx2 = get.event().targetx;
          return targetx2 !== target && targetx2.inRange(target);
        },
        ai(target) {
          const event2 = get.event();
          if (!event2.goon) {
            return 0;
          }
          return get.effect(target, { name: "sha" }, event2.source, event2.player);
        }
      }).set("targetx", targetx).set("goon", get.damageEffect(targetx, player, player) > 0).forResult();
    },
    async content(event, trigger, player) {
      const source = _status.currentPhase;
      const target = event.targets[0];
      player.line2([source, target]);
      await game.delayx();
      const result = await source.chooseToUse({
        prompt: `\u8BF7\u5BF9${get.translation(target)}\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u6216\u53D7\u5230\u6765\u81EA${get.translation(player)}\u76841\u70B9\u4F24\u5BB3`,
        filterCard(card, player2) {
          return get.name(card) === "sha" && lib.filter.filterCard.apply(this, arguments);
        },
        filterTarget(card, player2, current) {
          return current === get.event().preTarget && lib.filter.filterTarget.apply(this, arguments);
        },
        addCount: false
      }).set("preTarget", target).forResult();
      if (!result.bool) {
        await source.damage({ source: player });
      }
    }
  },
  xinchoufa: {
    audio: "choufa",
    inherit: "choufa",
    async content(event, _trigger, player) {
      var _a;
      const target = event.targets[0];
      const result = await player.choosePlayerCard({
        target,
        position: "h",
        forced: true
      }).forResult();
      if (!(result == null ? void 0 : result.bool) || !((_a = result.cards) == null ? void 0 : _a.length)) {
        return;
      }
      await player.showCards(result.cards, `${get.translation(player)}\u5BF9${get.translation(target)}\u53D1\u52A8\u4E86\u3010\u7B79\u4F10\u3011`);
      const type = get.type2(result.cards[0], target);
      const hs = target.getCards("h", (card) => {
        var _a2;
        return card !== ((_a2 = result.cards) == null ? void 0 : _a2[0]) && get.type2(card, target) !== type;
      });
      if (!hs.length) {
        return;
      }
      target.addGaintag(hs, "xinchoufa");
      target.addTempSkill("xinchoufa2", { player: "phaseAfter" });
    }
  },
  xinchoufa2: {
    charlotte: true,
    onremove(player) {
      player.removeGaintag("xinchoufa");
    },
    mod: {
      cardname(card) {
        if (get.itemtype(card) === "card" && card.hasGaintag("xinchoufa")) {
          return "sha";
        }
      },
      cardnature(card) {
        if (get.itemtype(card) === "card" && card.hasGaintag("xinchoufa")) {
          return false;
        }
      }
    }
  },
  choufa: {
    enable: "phaseUse",
    audio: 2,
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => lib.skill.choufa.filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return target !== player && !target.hasSkill("choufa2") && target.hasCards("h");
    },
    async content(event, _trigger, player) {
      var _a;
      const target = event.targets[0];
      const result = await player.choosePlayerCard({
        target,
        position: "h",
        forced: true
      }).forResult();
      if (!(result == null ? void 0 : result.bool) || !((_a = result.cards) == null ? void 0 : _a.length)) {
        return;
      }
      await player.showCards(result.cards);
      const type = get.type2(result.cards[0], target);
      target.storage.choufa2 = type;
      target.addTempSkill("choufa2", { player: "phaseAfter" });
    },
    ai: {
      order: 9,
      result: {
        target(player, target) {
          return -target.countCards("h");
        }
      }
    }
  },
  choufa2: {
    onremove: true,
    charlotte: true,
    mark: true,
    intro: { content: "\u624B\u724C\u4E2D\u7684\u975E$\u724C\u5747\u89C6\u4E3A\u6740" },
    mod: {
      cardname(card, player) {
        if (get.type2(card, false) !== player.storage.choufa2) {
          return "sha";
        }
      },
      cardnature(card, player) {
        if (get.type2(card, false) !== player.storage.choufa2) {
          return false;
        }
      }
    }
  },
  zhaoran: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    preHidden: true,
    async content(event, trigger, player) {
      player.addTempSkill("zhaoran2", "phaseUseAfter");
      const cards2 = player.getCards("h");
      if (cards2.length > 0) {
        await player.addShownCards({
          cards: cards2,
          gaintag: ["visible_zhaoran"]
        });
      }
    }
  },
  zhaoran2: {
    audio: "zhaoran",
    group: "zhaoran3",
    sourceSkill: "zhaoran",
    init: (player, skill) => {
      if (!player.storage[skill]) {
        player.storage[skill] = [];
      }
    },
    onremove: true,
    trigger: {
      player: "loseAfter",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    forced: true,
    charlotte: true,
    popup: false,
    filter(event, player, name) {
      if (name === "gainBegin") {
        return true;
      }
      const evt = event.getl(player);
      if (!evt || !evt.hs || !evt.hs.length) {
        return false;
      }
      const list = player.getStorage("zhaoran2");
      for (const card of evt.hs) {
        const suit = get.suit(card, player);
        if (!list.includes(suit) && !player.countCards("h", { suit })) {
          return true;
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      var _a;
      if (trigger.delay === false) {
        await game.delayx();
      }
      const list = [];
      const suits = get.copy(player.storage.zhaoran2);
      suits.addArray(player.getCards("h").map((card) => get.suit(card)));
      const evt = trigger.getl(player);
      for (const card of evt.hs) {
        const suit = get.suit(card, player);
        if (!suits.includes(suit)) {
          list.add(suit);
        }
      }
      player.markAuto("zhaoran2", list);
      const filterTarget = (card, currentPlayer, target) => {
        return target !== currentPlayer && target.countDiscardableCards(currentPlayer, "he") > 0;
      };
      for (let count = list.length; count > 0; count--) {
        if (!game.hasPlayer((current) => filterTarget(null, player, current))) {
          player.logSkill("zhaoran2");
          await player.draw();
          continue;
        }
        const result = await player.chooseTarget({
          prompt: "\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\u6216\u6478\u4E00\u5F20\u724C",
          filterTarget,
          ai(target2) {
            const attitude = get.attitude(player, target2);
            if (attitude >= 0) {
              return 0;
            }
            if (target2.countCards("he", (card) => get.value(card) > 5)) {
              return -attitude;
            }
            return 0;
          }
        }).forResult();
        if (!result.bool || !((_a = result.targets) == null ? void 0 : _a.length)) {
          player.logSkill("zhaoran2");
          await player.draw();
          continue;
        }
        const target = result.targets[0];
        player.logSkill("zhaoran2", target);
        await player.discardPlayerCard({
          target,
          position: "he",
          forced: true
        });
      }
    },
    intro: {
      content: "\u5DF2\u56E0$\u724C\u89E6\u53D1\u8FC7\u6548\u679C"
    }
  },
  zhaoran3: {
    trigger: { player: ["phaseUseEnd", "gainBegin"] },
    forced: true,
    charlotte: true,
    firstDo: true,
    silent: true,
    sourceSkill: "zhaoran",
    async content(event, trigger, player) {
      if (event.triggername === "gainBegin") {
        trigger.gaintag.add("visible_zhaoran");
      } else {
        await player.hideShownCards({
          cards: player.getCards("h"),
          gaintag: ["visible_zhaoran"]
        });
      }
    }
  },
  chengwu: {
    audio: 2,
    zhuSkill: true,
    mod: {
      inRange(from, to) {
        if (!from.hasZhuSkill("chengwu") || from._chengwu) {
          return;
        }
        from._chengwu = true;
        const bool = game.hasPlayer((current) => current !== from && current !== to && current.group === "jin" && from.hasZhuSkill("chengwu", current) && current.inRange(to));
        delete from._chengwu;
        if (bool) {
          return true;
        }
      }
    }
  },
  shiren: {
    audio: 2,
    trigger: { player: "showCharacterAfter" },
    hiddenSkill: true,
    logTarget() {
      return _status.currentPhase;
    },
    filter(event, player) {
      var _a;
      if (!((_a = event.toShow) == null ? void 0 : _a.some((i) => {
        var _a2;
        return (_a2 = get.character(i).skills) == null ? void 0 : _a2.includes("shiren");
      }))) {
        return false;
      }
      var target = _status.currentPhase;
      return target && target != player && target.isAlive() && target.countCards("h") > 0;
    },
    async content(event, trigger, player) {
      const next = game.createEvent("yanxi", false);
      next.player = player;
      next.target = _status.currentPhase;
      next.setContent(lib.skill.yanxi.content);
      await next;
    }
  },
  yanxi: {
    audio: 2,
    usable: 1,
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((current) => current !== player && current.hasCards());
    },
    filterTarget(card, player, target) {
      return target !== player && target.hasCards();
    },
    async content(event, trigger, player) {
      const target = event.target;
      const card = target.getCards("h").randomGet();
      let pileCards = get.cards(2);
      let cards2 = pileCards.concat(card);
      while (pileCards.length > 0) {
        ui.cardPile.insertBefore(pileCards.pop().fix(), ui.cardPile.firstChild);
      }
      if (get.mode() == "guozhan") {
        const num = ui.cardPile.childElementCount;
        let num1 = get.rand(1, num - 1);
        let num2 = get.rand(1, num - 1);
        if (num1 == num2) {
          if (num1 == 0) {
            num2++;
          } else {
            num1--;
          }
        }
        cards2 = [card, ui.cardPile.childNodes[num1], ui.cardPile.childNodes[num2]];
      }
      game.updateRoundNumber();
      cards2.randomSort();
      game.log(player, "\u5C55\u793A\u4E86", cards2);
      const videoId = lib.status.videoId++;
      const str = `${get.translation(player)}\u5BF9${get.translation(target)}\u53D1\u52A8\u4E86\u3010\u5BB4\u620F\u3011`;
      game.broadcastAll(
        (str2, id, cards3) => {
          const dialog = ui.create.dialog(str2, cards3);
          dialog.videoId = id;
        },
        str,
        videoId,
        cards2
      );
      game.addVideo("showCards", player, [str, get.cardsInfo(cards2)]);
      await game.delay(2);
      const updateDialog = (id, target2) => {
        const dialog = get.idDialog(id);
        if (dialog) {
          dialog.content.firstChild.innerHTML = "\u731C\u731C\u54EA\u5F20\u662F" + get.translation(target2) + "\u7684\u624B\u724C\uFF1F";
        }
      };
      if (player == game.me) {
        updateDialog(videoId, target);
      } else if (player.isOnline()) {
        player.send(updateDialog, videoId, target);
      }
      const next = player.chooseButton({
        forced: true,
        ai(button) {
          const evt = get.event();
          if (evt.answer) {
            return button.link == evt.answer ? 1 : 0;
          }
          return get.value(button.link, evt.player);
        }
      });
      next.set("dialog", videoId);
      if (card.isKnownBy(player) || player.hasSkillTag("viewHandcard", null, target, true)) {
        next.set("answer", card);
      }
      const result = await next.forResult();
      game.broadcastAll("closeDialog", videoId);
      player.addTempSkill("yanxi2");
      const card2 = result.links[0];
      if (card2 !== card) {
        player.popup("\u676F\u5177");
        await player.gain({
          cards: [card2],
          animate: "gain2",
          gaintag: ["yanxi"]
        });
        return;
      }
      player.popup("\u6D17\u5177");
      cards2.remove(card2);
      player.$gain2(cards2);
      await player.gain({
        cards: cards2,
        log: true,
        gaintag: ["yanxi"]
      });
      await player.gain({
        cards: [card],
        source: target,
        bySelf: true,
        animate: "give",
        gaintag: ["yanxi"]
      });
    },
    ai: {
      order: 6,
      result: {
        player: 1,
        target: -0.6
      }
    }
  },
  yanxi2: {
    mod: {
      ignoredHandcard(card, player) {
        if (card.hasGaintag("yanxi")) {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name == "phaseDiscard" && card.hasGaintag("yanxi")) {
          return false;
        }
      }
    },
    onremove(player) {
      player.removeGaintag("yanxi");
    }
  },
  sanchen: {
    audio: 2,
    usable(skill, player) {
      return 1 + player.countMark("sanchen_add");
    },
    enable: "phaseUse",
    filter(event, player) {
      const stat = player.getStat("sanchen");
      return game.hasPlayer((current) => !(stat == null ? void 0 : stat.includes(current)));
    },
    filterTarget(card, player, target) {
      const stat = player.getStat("sanchen");
      return !(stat == null ? void 0 : stat.includes(target));
    },
    async content(event, trigger, player) {
      var _a, _b;
      const target = event.targets[0];
      const stat = player.getStat();
      const grantBonus = async () => {
        await target.draw();
        player.addTempSkill(`${event.name}_add`, "phaseUseAfter");
        player.addMark(`${event.name}_add`, 1, false);
        if (get.mode() === "guozhan") {
          player.addTempSkills("pozhu");
        }
      };
      (_a = stat.sanchen) != null ? _a : stat.sanchen = [];
      stat.sanchen.push(target);
      if (get.mode() !== "guozhan") {
        player.addMark("sanchen", 1, false);
      }
      await target.draw(3);
      if (!target.countCards("he")) {
        await grantBonus();
        return;
      }
      const result = await target.chooseToDiscard({
        selectCard: 3,
        position: "he",
        forced: true,
        ai(card) {
          const list2 = ui.selected.cards.map((card2) => get.type2(card2));
          if (!list2.includes(get.type2(card))) {
            return 7 - get.value(card);
          }
          return -get.value(card);
        }
      }).forResult();
      if (!result.bool || !((_b = result.cards) == null ? void 0 : _b.length)) {
        await grantBonus();
        return;
      }
      const list = [];
      for (const card of result.cards) {
        list.add(get.type2(card));
      }
      if (list.length === result.cards.length) {
        await grantBonus();
      }
    },
    ai: {
      order: 9,
      threaten: 1.7,
      result: {
        target(player, target) {
          if (target.hasSkillTag("nogain")) {
            return 0.1;
          }
          return Math.sqrt(target.countCards("he"));
        }
      }
    },
    intro: {
      content: "\u5DF2\u53D1\u52A8\u8FC7#\u6B21\u6280\u80FD"
    },
    marktext: "\u9648",
    subSkill: {
      add: {
        charlotte: true,
        onremove: true
      }
    }
  },
  zhaotao: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    juexingji: true,
    forbid: ["guozhan"],
    skillAnimation: true,
    animationColor: "thunder",
    filter(event, player) {
      return player.countMark("sanchen") > 2;
    },
    async content(event, _trigger, player) {
      player.awakenSkill(event.name);
      await player.loseMaxHp();
      await player.addSkills("pozhu");
    },
    derivation: "pozhu",
    ai: {
      combo: "sanchen"
    }
  },
  pozhu: {
    audio: 2,
    enable: "phaseUse",
    viewAs: { name: "chuqibuyi" },
    viewAsFilter(player) {
      return player.hasCards("hs");
    },
    filterCard: true,
    position: "hs",
    check(card) {
      return 7 - get.value(card);
    },
    group: "pozhu2"
  },
  pozhu2: {
    trigger: { player: "useCardAfter" },
    charlotte: true,
    silent: true,
    sourceSkill: "pozhu",
    filter(event, player) {
      return event.skill === "pozhu" && (get.mode() === "guozhan" || !player.hasHistory("sourceDamage", (evt) => evt.card === event.card));
    },
    async content(_event, _trigger, player) {
      player.tempBanSkill("pozhu");
    }
  },
  xijue: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: ["enterGame", "showCharacterAfter"]
    },
    forced: true,
    filter(event, player) {
      if (get.mode() === "guozhan") {
        return game.getAllGlobalHistory("everything", (evt) => {
          var _a;
          return evt.name === "showCharacter" && ((_a = evt.toShow) == null ? void 0 : _a.some((i) => {
            var _a2;
            return (_a2 = get.character(i).skills) == null ? void 0 : _a2.includes("xijue");
          }));
        }).indexOf(event) === 0;
      }
      return event.name !== "showCharacter" && (event.name !== "phase" || game.phaseNumber === 0);
    },
    async content(event, trigger, player) {
      player.addMark("xijue", 4);
    },
    intro: {
      name2: "\u7235",
      content: "mark"
    },
    derivation: ["xijue_tuxi", "xijue_xiaoguo"],
    group: ["xijue_gain", "xijue_tuxi", "xijue_xiaoguo"],
    subSkill: {
      gain: {
        audio: "xijue",
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        filter(event, player) {
          const stat = player.getStat();
          return stat.damage != null && stat.damage > 0;
        },
        async content(event, trigger, player) {
          player.addMark("xijue", player.getStat().damage);
        }
      },
      tuxi: {
        audio: 2,
        trigger: {
          player: "phaseDrawBegin2"
        },
        filter(event, player) {
          return event.num > 0 && !event.numFixed && player.hasMark("xijue") && game.hasPlayer((target) => player !== target && target.hasCards("h"));
        },
        async cost(event, trigger, player) {
          const num = get.mode() === "guozhan" ? Math.min(trigger.num, 2) : trigger.num;
          event.result = await player.chooseTarget({
            prompt: "\u662F\u5426\u5F03\u7F6E\u4E00\u679A\u201C\u7235\u201D\u53D1\u52A8\u3010\u7A81\u88AD\u3011\uFF1F",
            prompt2: `\u83B7\u5F97\u81F3\u591A${get.translation(num)}\u540D\u89D2\u8272\u7684\u5404\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u5C11\u6478\u7B49\u91CF\u7684\u724C`,
            filterTarget(card, player2, target) {
              return target !== player2 && target.hasCards("h");
            },
            selectTarget: [1, num],
            ai(target) {
              const attitude = get.attitude(get.player(), target);
              if (target.hasSkill("tuntian")) {
                return attitude / 10;
              }
              return 1 - attitude;
            }
          }).forResult();
        },
        logTarget: "targets",
        async content(event, trigger, player) {
          event.targets.sortBySeat();
          player.removeMark("xijue", 1);
          await player.gainMultiple(event.targets);
          trigger.num -= event.targets.length;
          if (trigger.num <= 0) {
            await game.delay();
          }
        },
        ai: { expose: 0.2 }
      },
      xiaoguo: {
        audio: 2,
        trigger: { global: "phaseJieshuBegin" },
        filter(event, player) {
          return player.hasMark("xijue") && event.player.isAlive() && event.player !== player && player.hasCards("h", (card) => _status.connectMode || get.mode() !== "guozhan" || get.type(card) === "basic");
        },
        async cost(event, trigger, player) {
          const target = trigger.player;
          let nono = true;
          if (get.damageEffect(target, player, player) > 0) {
            nono = Math.abs(get.attitude(player, target)) < 3 || target.hp > player.countMark("xijue") * 1.5 || target.hasCards("e", (card) => get.value(card, trigger.player) <= 0);
          }
          event.result = await player.chooseToDiscard({
            prompt: `\u662F\u5426\u5F03\u7F6E\u4E00\u679A\u201C\u7235\u201D\u548C\u4E00\u5F20${get.mode() === "guozhan" ? "\u57FA\u672C" : "\u624B"}\u724C\uFF0C\u5BF9${get.translation(target)}\u53D1\u52A8\u3010\u9A81\u679C\u3011\uFF1F`,
            filterCard(card, player2) {
              return get.mode() !== "guozhan" || get.type2(card, player2) === "basic";
            },
            position: "h",
            chooseonly: true,
            ai(card) {
              const { nono: nono2 } = get.event();
              return nono2 ? 0 : 8 - get.useful(card);
            }
          }).set("nono", nono).forResult();
          event.result.targets = [target];
        },
        logTarget: "targets",
        async content(event, trigger, player) {
          const { cards: cards2, targets } = event;
          const target = targets[0];
          player.removeMark("xijue", 1);
          await player.discard({ cards: event.cards });
          const result = await target.chooseToDiscard({
            prompt: `\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C\u5E76\u4EE4${get.translation(player)}\u6478\u4E00\u5F20\u724C\uFF0C\u6216\u53D7\u52301\u70B9\u4F24\u5BB3`,
            filterCard: get.filter({ type: "equip" }),
            position: "he",
            ai(card) {
              const { player: player2, nono } = get.event();
              if (nono) {
                return 0;
              }
              if (player2.hp === 1) {
                return 10 - get.value(card);
              }
              return 9 - get.value(card);
            }
          }).set("nono", get.damageEffect(target, player, target) >= 0).forResult();
          if (result.bool) {
            if (get.mode() !== "guozhan") {
              await player.draw();
            }
            return;
          }
          await target.damage();
        },
        ai: {
          expose: 0.3,
          threaten: 1.3
        }
      }
    }
  },
  huishi: {
    audio: 2,
    trigger: { player: "phaseDrawBegin1" },
    filter(event, player) {
      return ui.cardPile.childElementCount % 10 > 0 && !event.numFixed;
    },
    preHidden: true,
    prompt() {
      return get.prompt("huishi") + "\uFF08\u5F53\u524D\u724C\u5806\u5C3E\u6570\uFF1A" + ui.cardPile.childElementCount % 10 + "\uFF09";
    },
    check(event, player) {
      return ui.cardPile.childElementCount % 10 > 3;
    },
    async content(event, trigger, player) {
      var _a;
      trigger.changeToZero();
      const cards2 = get.cards(ui.cardPile.childElementCount % 10, true);
      await game.cardsGotoOrdering(cards2);
      const num = Math.ceil(cards2.length / 2);
      const next = player.chooseToMove("\u6167\u8BC6\uFF1A\u5C06" + get.cnNumber(num) + "\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u5E95\u5E76\u83B7\u5F97\u5176\u4F59\u7684\u724C", true);
      next.set("list", [["\u724C\u5806\u9876\u7684\u5C55\u793A\u724C", cards2], ["\u724C\u5806\u5E95"]]);
      next.set("filterMove", function(from, to, moved) {
        if (moved[0].includes(from) && to == 1) {
          return moved[1].length < _status.event.num;
        }
        return true;
      });
      next.set("filterOk", function(moved) {
        return moved[1].length == _status.event.num;
      });
      next.set("num", num);
      next.set("processAI", function(list) {
        var cards3 = list[0][1].slice(0).sort(function(a, b) {
          return get.value(b) - get.useful(a);
        });
        return [cards3, cards3.splice(cards3.length - _status.event.num)];
      });
      const result = await next.forResult();
      if ((_a = result.moved) == null ? void 0 : _a.length) {
        const {
          moved: [gain, bottom]
        } = result;
        if (gain.length) {
          await player.gain(gain, "gain2");
        }
        if (bottom.length) {
          await game.cardsGotoPile(bottom);
        }
      }
    }
  },
  qingleng: {
    audio: 2,
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      const target = event.player;
      return target != player && target.isIn() && !target.storage.nohp && target.hp + target.countCards("h") >= ui.cardPile.childElementCount % 10 && player.countCards("he") > 0 && player.canUse({ name: "sha", nature: "ice" }, target, false);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard("he", get.prompt(event.skill, trigger.player), "\u5C06\u4E00\u5F20\u724C\u5F53\u505A\u51B0\u3010\u6740\u3011\u5BF9\u5176\u4F7F\u7528", (card, player2, target) => {
        return player2.canUse(get.autoViewAs({ name: "sha", nature: "ice" }, [card]), _status.event.target, false);
      }).set("target", trigger.player).set("ai", (card) => {
        if (get.effect(_status.event.target, get.autoViewAs({ name: "sha", nature: "ice" }, [card]), player) <= 0) {
          return false;
        }
        return 6 - get.value(card);
      }).setHiddenSkill(event.skill).forResult();
    },
    popup: false,
    preHidden: true,
    async content(event, trigger, player) {
      await player.useCard(get.autoViewAs({ name: "sha", nature: "ice" }, event.cards), event.cards, false, trigger.player, event.name);
      if (!player.getStorage(event.name).includes(trigger.player)) {
        player.markAuto(event.name, [trigger.player]);
        await player.draw();
      }
    },
    intro: { content: "\u5DF2\u5BF9$\u53D1\u52A8\u8FC7\u6B64\u6280\u80FD" }
  },
  xuanmu: {
    audio: 2,
    trigger: { player: "showCharacterAfter" },
    forced: true,
    hiddenSkill: true,
    filter(event, player) {
      var _a;
      return ((_a = event.toShow) == null ? void 0 : _a.some((i) => {
        var _a2;
        return (_a2 = get.character(i).skills) == null ? void 0 : _a2.includes("xuanmu");
      })) && player != _status.currentPhase;
    },
    async content(event, trigger, player) {
      player.addTempSkill("xuanmu2");
    }
  },
  xuanmu2: {
    trigger: { player: "damageBegin4" },
    forced: true,
    popup: false,
    sourceSkill: "xuanmu",
    async content(event, trigger, player) {
      trigger.cancel();
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage") && !player.hasSkillTag("jueqing", false, target)) {
            return "zerotarget";
          }
        }
      }
    }
  },
  g_hidden_ai: {
    charlotte: true,
    ai: {
      threaten(player, target) {
        if (get.mode() != "guozhan" && target.isUnseen(2)) {
          return 1e-4;
        }
        return 1;
      }
    }
  }
};
const translates = {
  jin_zhangchunhua: "\u664B\u5F20\u6625\u534E",
  jin_zhangchunhua_prefix: "\u664B",
  huishi: "\u6167\u8BC6",
  huishi_info: "\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u653E\u5F03\u6478\u724C\uFF0C\u6539\u4E3A\u89C2\u770B\u724C\u5806\u9876\u7684X\u5F20\u724C\uFF0C\u83B7\u5F97\u5176\u4E2D\u7684\u4E00\u534A\uFF08\u5411\u4E0B\u53D6\u6574\uFF09\uFF0C\u7136\u540E\u5C06\u5176\u4F59\u724C\u7F6E\u5165\u724C\u5806\u5E95\u3002\uFF08X\u4E3A\u724C\u5806\u6570\u91CF\u7684\u4E2A\u4F4D\u6570\uFF09",
  qingleng: "\u6E05\u51B7",
  qingleng_info: "\u4E00\u540D\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u5176\u4F53\u529B\u503C\u4E0E\u624B\u724C\u6570\u4E4B\u548C\u4E0D\u5C0F\u4E8EX\uFF0C\u5219\u4F60\u53EF\u5C06\u4E00\u5F20\u724C\u5F53\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u51B0\u3010\u6740\u3011\u5BF9\u5176\u4F7F\u7528\uFF08X\u4E3A\u724C\u5806\u6570\u91CF\u7684\u4E2A\u4F4D\u6570\uFF09\u3002\u82E5\u8FD9\u662F\u4F60\u672C\u5C40\u6E38\u620F\u5185\u9996\u6B21\u5BF9\u5176\u53D1\u52A8\u6B64\u6280\u80FD\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  xuanmu: "\u5BA3\u7A46",
  xuanmu2: "\u5BA3\u7A46",
  xuanmu_info: "\u9501\u5B9A\u6280\uFF0C\u9690\u533F\u6280\u3002\u4F60\u4E8E\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u767B\u573A\u65F6\uFF0C\u9632\u6B62\u4F60\u53D7\u5230\u7684\u4F24\u5BB3\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002",
  jin_simayi: "\u664B\u53F8\u9A6C\u61FF",
  jin_simayi_prefix: "\u664B",
  zhanghuyuechen: "\u5F20\u864E\u4E50\u7D9D",
  xijue: "\u88AD\u7235",
  xijue_gain: "\u88AD\u7235",
  xijue_info: `\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F974\u679A\u201C\u7235\u201D\u3002\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u83B7\u5F97X\u679A\u201C\u7235\u201D\uFF08X\u4E3A\u4F60\u672C\u56DE\u5408\u5185\u9020\u6210\u7684\u4F24\u5BB3\u6570\uFF09\u3002\u4F60\u53EF\u5F03\u7F6E\u4E00\u679A\u201C\u7235\u201D\u5E76\u5728\u5408\u9002\u7684\u65F6\u673A\u53D1\u52A8${get.poptip("xijue_tuxi")}\u548C${get.poptip("xijue_xiaoguo")}\u3002`,
  xijue_info_guozhan: `\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u9996\u6B21\u660E\u7F6E\u6B64\u6B66\u5C06\u724C\u65F6\uFF0C\u4F60\u83B7\u5F974\u679A\u201C\u7235\u201D\u3002\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u83B7\u5F97X\u679A\u201C\u7235\u201D\uFF08X\u4E3A\u4F60\u672C\u56DE\u5408\u5185\u9020\u6210\u7684\u4F24\u5BB3\u6570\uFF09\u3002\u4F60\u53EF\u5F03\u7F6E\u4E00\u679A\u201C\u7235\u201D\u5E76\u5728\u5408\u9002\u7684\u65F6\u673A\u53D1\u52A8${get.poptip("xijue_tuxi")}\u548C${get.poptip("xijue_xiaoguo")}\u3002`,
  xijue_tuxi: "\u7A81\u88AD",
  xijue_tuxi_info: "\u6478\u724C\u9636\u6BB5\u6478\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C11\u6478\u4EFB\u610F\u5F20\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u7B49\u91CF\u7684\u89D2\u8272\u7684\u5404\u4E00\u5F20\u624B\u724C\u3002",
  xijue_tuxi_info_guozhan: "\u6478\u724C\u9636\u6BB5\u6478\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C11\u6478\u81F3\u591A\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u7B49\u91CF\u7684\u89D2\u8272\u7684\u5404\u4E00\u5F20\u624B\u724C\u3002",
  xijue_xiaoguo: "\u9A81\u679C",
  xijue_xiaoguo_info: "\u5176\u4ED6\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u4EE4\u8BE5\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1.\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C\uFF0C\u7136\u540E\u4F60\u6478\u4E00\u5F20\u724C\uFF1B2.\u53D7\u5230\u4F60\u5BF9\u5176\u9020\u6210\u76841\u70B9\u4F24\u5BB3\u3002",
  xijue_xiaoguo_info_guozhan: "\u5176\u4ED6\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u57FA\u672C\u724C\uFF0C\u4EE4\u8BE5\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1.\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C\uFF1B2.\u53D7\u5230\u4F60\u5BF9\u5176\u9020\u6210\u76841\u70B9\u4F24\u5BB3\u3002",
  gz_duyu: "\u675C\u9884",
  duyu: "\u664B\u675C\u9884",
  duyu_prefix: "\u664B",
  sanchen: "\u4E09\u9648",
  sanchen_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u672C\u56DE\u5408\u5185\u672A\u9009\u62E9\u8FC7\u7684\u89D2\u8272\u3002\u5176\u6478\u4E09\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u4E09\u5F20\u724C\u3002\u82E5\u5176\u672A\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u724C\u6216\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u7684\u7C7B\u522B\u5747\u4E0D\u76F8\u540C\uFF0C\u5219\u5176\u6478\u4E00\u5F20\u724C\u4E14\u3016\u4E09\u9648\u3017\u4E8E\u6B64\u9636\u6BB5\u5185\u4F7F\u7528\u6B21\u6570\u4E0A\u9650+1\u3002",
  sanchen_info_guozhan: `\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u672C\u56DE\u5408\u5185\u672A\u9009\u62E9\u8FC7\u7684\u89D2\u8272\u3002\u5176\u6478\u4E09\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u4E09\u5F20\u724C\u3002\u82E5\u5176\u672A\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u724C\u6216\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u7684\u7C7B\u522B\u5747\u4E0D\u76F8\u540C\uFF0C\u5219\u5176\u6478\u4E00\u5F20\u724C\u4E14\u4F60\u83B7\u5F97\u6280\u80FD${get.poptip("pozhu")}\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002\u5426\u5219\u4F60\u672C\u9636\u6BB5\u5185\u4E0D\u80FD\u518D\u53D1\u52A8\u3016\u4E09\u9648\u3017\u3002`,
  zhaotao: "\u662D\u8BA8",
  zhaotao_info: `\u89C9\u9192\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u672C\u5C40\u6E38\u620F\u5185\u53D1\u52A8\u3016\u4E09\u9648\u3017\u7684\u6B21\u6570\u5927\u4E8E2\uFF0C\u5219\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u83B7\u5F97${get.poptip("pozhu")}\u3002`,
  pozhu: "\u7834\u7AF9",
  pozhu_info: `\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A${get.poptip("chuqibuyi")}\u4F7F\u7528\u3002\u82E5\u4F60\u672A\u56E0\u6B64\u724C\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u5219\u4F60\u4E0D\u80FD\u518D\u53D1\u52A8\u3016\u7834\u7AF9\u3017\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002`,
  pozhu_info_guozhan: `\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A${get.poptip("chuqibuyi")}\u4F7F\u7528\u3002`,
  jin_wangyuanji: "\u664B\u738B\u5143\u59EC",
  jin_wangyuanji_prefix: "\u664B",
  shiren: "\u8BC6\u4EBA",
  shiren_info: `\u9690\u533F\u6280\u3002\u4F60\u4E8E\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u5185\u767B\u573A\u65F6\uFF0C\u82E5\u5176\u6709\u624B\u724C\uFF0C\u5219\u4F60\u53EF\u5BF9\u5176\u53D1\u52A8${get.poptip("yanxi")}\u3002`,
  yanxi: "\u5BB4\u620F",
  yanxi2: "\u5BB4\u620F",
  yanxi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u6709\u624B\u724C\u7684\u5176\u4ED6\u89D2\u8272\u3002\u4F60\u5C06\u8BE5\u89D2\u8272\u7684\u4E00\u5F20\u968F\u673A\u624B\u724C\u4E0E\u724C\u5806\u9876\u7684\u4E24\u5F20\u724C\u6DF7\u5408\u540E\u5C55\u793A\uFF0C\u5E76\u9009\u62E9\u5176\u4E2D\u4E00\u5F20\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u9009\u62E9\u7684\u662F\u8BE5\u89D2\u8272\u7684\u624B\u724C\uFF0C\u5219\u4F60\u83B7\u5F97\u8FD9\u4E09\u5F20\u724C\u3002\u5426\u5219\u4F60\u83B7\u5F97\u9009\u62E9\u7684\u724C\u3002\u4F60\u901A\u8FC7\u3016\u5BB4\u620F\u3017\u5F97\u5230\u7684\u724C\uFF0C\u4E0D\u8BA1\u5165\u5F53\u524D\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650\u3002",
  yanxi_info_guozhan: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u6709\u624B\u724C\u7684\u5176\u4ED6\u89D2\u8272\u3002\u4F60\u5C06\u8BE5\u89D2\u8272\u7684\u4E00\u5F20\u968F\u673A\u624B\u724C\u4E0E\u724C\u5806\u4E2D\u7684\u4E24\u5F20\u968F\u673A\u724C\u6DF7\u5408\u540E\u5C55\u793A\uFF0C\u5E76\u9009\u62E9\u5176\u4E2D\u4E00\u5F20\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u9009\u62E9\u7684\u662F\u8BE5\u89D2\u8272\u7684\u624B\u724C\uFF0C\u5219\u4F60\u83B7\u5F97\u8FD9\u4E09\u5F20\u724C\u3002\u5426\u5219\u4F60\u83B7\u5F97\u9009\u62E9\u7684\u724C\u3002\u4F60\u901A\u8FC7\u3016\u5BB4\u620F\u3017\u5F97\u5230\u7684\u724C\uFF0C\u4E0D\u8BA1\u5165\u5F53\u524D\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650\u3002",
  jin_simazhao: "\u664B\u53F8\u9A6C\u662D",
  jin_simazhao_prefix: "\u664B",
  tuishi: "\u63A8\u5F11",
  tuishi_info: "\u9690\u533F\u6280\uFF0C\u4F60\u4E8E\u5176\u4ED6\u89D2\u8272A\u7684\u56DE\u5408\u5185\u767B\u573A\u65F6\uFF0C\u53EF\u4E8E\u6B64\u56DE\u5408\u7ED3\u675F\u65F6\u9009\u62E9\u5176\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u89D2\u8272B\u3002A\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u5BF9B\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002\u2461\u4F60\u5BF9A\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  choufa: "\u7B79\u4F10",
  choufa2: "\u7B79\u4F10",
  choufa_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5C55\u793A\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u624B\u724C\u5E76\u8BB0\u5F55\u5176\u7C7B\u578BA\u3002\u4F60\u4EE4\u5176\u5F53\u524D\u539F\u7C7B\u578B\u4E0D\u4E3AA\u7684\u624B\u724C\u7684\u724C\u540D\u5747\u89C6\u4E3A\u3010\u6740\u3011\u4E14\u5747\u89C6\u4E3A\u65E0\u5C5E\u6027\uFF0C\u76F4\u5230\u5176\u56DE\u5408\u7ED3\u675F\u3002",
  xinchoufa: "\u7B79\u4F10",
  xinchoufa_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5C55\u793A\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u624B\u724CA\u3002\u4F60\u4EE4\u5176\u5F53\u524D\u6240\u6709\u7C7B\u578B\u4E0EA\u4E0D\u540C\u7684\u624B\u724C\u7684\u724C\u540D\u5747\u89C6\u4E3A\u3010\u6740\u3011\u4E14\u5747\u89C6\u4E3A\u65E0\u5C5E\u6027\uFF0C\u76F4\u5230\u5176\u56DE\u5408\u7ED3\u675F\u3002",
  zhaoran: "\u662D\u7136",
  zhaoran2: "\u662D\u7136",
  zhaoran_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE4\u4F60\u7684\u624B\u724C\u5BF9\u5176\u4ED6\u89D2\u8272\u53EF\u89C1\u76F4\u5230\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u5F53\u4F60\u4E8E\u6B64\u9636\u6BB5\u5185\u5931\u53BB\u4E00\u5F20\u624B\u724C\u540E\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u91CC\u6CA1\u6709\u4E0E\u6B64\u724C\u82B1\u8272\u76F8\u540C\u7684\u724C\u4E14\u4F60\u672C\u56DE\u5408\u5185\u672A\u56E0\u8BE5\u82B1\u8272\u7684\u724C\u89E6\u53D1\u8FC7\u6B64\u6548\u679C\uFF0C\u5219\u4F60\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u6478\u4E00\u5F20\u724C\u3002\u2461\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\u3002",
  visible_zhaoran: "invisible",
  chengwu: "\u6210\u52A1",
  chengwu_info: "\u4E3B\u516C\u6280\uFF0C\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u664B\u52BF\u529B\u89D2\u8272\u653B\u51FB\u8303\u56F4\u5185\u7684\u89D2\u8272\u89C6\u4E3A\u5728\u4F60\u7684\u653B\u51FB\u8303\u56F4\u5185\u3002",
  jin_xiahouhui: "\u664B\u590F\u4FAF\u5FBD",
  jin_xiahouhui_prefix: "\u664B",
  baoqie: "\u5B9D\u7BA7",
  baoqie_info: "\u9690\u533F\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u4F60\u767B\u573A\u540E\uFF0C\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u4E0D\u4E3A\u8D60\u7269\u7684\u5B9D\u7269\u724C\u3002\u82E5\u6B64\u724C\u5728\u4F60\u7684\u624B\u724C\u533A\u5185\u4E3A\u5B9D\u7269\u724C\uFF0C\u5219\u4F60\u53EF\u4EE5\u4F7F\u7528\u6B64\u724C\u3002",
  jyishi: "\u5B9C\u5BA4",
  jyishi_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u6709\u5176\u4ED6\u89D2\u8272\u4E8E\u5176\u51FA\u724C\u9636\u6BB5\u5185\u56E0\u5F03\u7F6E\u800C\u5931\u53BB\u624B\u724C\u540E\uFF0C\u4F60\u53EF\u4EE4\u5176\u83B7\u5F97\u8FD9\u4E9B\u724C\u4E2D\u4F4D\u4E8E\u5F03\u724C\u5806\u7684\u4E00\u5F20\uFF0C\u7136\u540E\u4F60\u83B7\u5F97\u5176\u4F59\u4F4D\u4E8E\u5F03\u724C\u5806\u7684\u724C\u3002",
  shiduo: "\u8BC6\u5EA6",
  shiduo_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u62FC\u70B9\u3002\u82E5\u4F60\u8D62\uFF0C\u4F60\u83B7\u5F97\u5176\u6240\u6709\u624B\u724C\u3002\u7136\u540E\u4F60\u4EA4\u7ED9\u5176X\u5F20\u624B\u724C\uFF08X\u4E3A\u4F60\u624B\u724C\u6570\u7684\u4E00\u534A\uFF0C\u5411\u4E0B\u53D6\u6574\uFF09\u3002",
  jin_simashi: "\u664B\u53F8\u9A6C\u5E08",
  jin_simashi_prefix: "\u664B",
  taoyin: "\u97EC\u9690",
  taoyin2: "\u97EC\u9690",
  taoyin_info: "\u9690\u533F\u6280\uFF0C\u5F53\u4F60\u767B\u573A\u540E\uFF0C\u82E5\u5F53\u524D\u56DE\u5408\u89D2\u8272\u5B58\u5728\u4E14\u4E0D\u662F\u4F60\uFF0C\u5219\u4F60\u53EF\u4EE4\u8BE5\u89D2\u8272\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650-2\u3002",
  yimie: "\u5937\u706D",
  yimie2: "\u5937\u706D",
  yimie_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F24\u5BB3\u503CX\u5C0F\u4E8EY\uFF0C\u5219\u4F60\u53EF\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u5C06\u4F24\u5BB3\u503C\u6539\u4E3AY\u3002\u6B64\u4F24\u5BB3\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u5176\u56DE\u590D(Y-X)\u70B9\u4F53\u529B\uFF08Y\u4E3A\u5176\u4F53\u529B\u503C\uFF09\u3002",
  ruilve: "\u777F\u7565",
  ruilve2: "\u777F\u7565",
  ruilve_info: "\u4E3B\u516C\u6280\uFF0C\u5176\u4ED6\u664B\u52BF\u529B\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u8BE5\u89D2\u8272\u53EF\u4EE5\u5C06\u4E00\u5F20\u5E26\u6709\u4F24\u5BB3\u6807\u7B7E\u7684\u57FA\u672C\u724C\u6216\u9526\u56CA\u724C\u4EA4\u7ED9\u4F60\u3002",
  tairan: "\u6CF0\u7136",
  tairan2: "\u6CF0\u7136",
  tairan_info: "\u9501\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u5C06\u4F53\u529B\u56DE\u590D\u81F3\u4F53\u529B\u4E0A\u9650\uFF0C\u5E76\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\uFF08\u79F0\u4E3A\u201C\u6CF0\u7136\u201D\u724C\uFF09\u3002\u7136\u540E\u4F60\u7684\u4E0B\u4E00\u4E2A\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u5931\u53BB\u4E0A\u4E00\u6B21\u4EE5\u6B64\u6CD5\u56DE\u590D\u7684\u4F53\u529B\u503C\u7684\u4F53\u529B\uFF0C\u5F03\u7F6E\u6240\u6709\u201C\u6CF0\u7136\u201D\u724C\u3002",
  gz_jin_simayi: "\u53F8\u9A6C\u61FF",
  gz_jin_zhangchunhua: "\u5F20\u6625\u534E",
  gz_jin_simazhao: "\u53F8\u9A6C\u662D",
  gz_jin_wangyuanji: "\u738B\u5143\u59EC",
  gz_jin_simashi: "\u53F8\u9A6C\u5E08",
  gz_jin_xiahouhui: "\u590F\u4FAF\u5FBD",
  xinquanbian: "\u6743\u53D8",
  xinquanbian_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u6BCF\u5F53\u4F60\u9996\u6B21\u4F7F\u7528/\u6253\u51FA\u4E00\u79CD\u82B1\u8272\u7684\u624B\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4ECE\u724C\u5806\u9876\u7684X\u5F20\u724C\u4E2D\u83B7\u5F97\u4E00\u5F20\u4E0E\u6B64\u724C\u82B1\u8272\u4E0D\u540C\u7684\u724C\uFF0C\u5E76\u5C06\u5176\u4F59\u724C\u4EE5\u4EFB\u610F\u987A\u5E8F\u7F6E\u4E8E\u724C\u5806\u9876\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u81F3\u591A\u53EF\u4F7F\u7528X\u5F20\u975E\u88C5\u5907\u624B\u724C\u3002\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u4E0A\u9650\uFF09",
  shibao: "\u77F3\u82DE",
  zhuosheng: "\u64E2\u5347",
  zhuosheng_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u2460\u4F60\u4F7F\u7528\u672C\u8F6E\u5185\u5F97\u5230\u7684\u57FA\u672C\u724C\u65F6\u65E0\u6B21\u6570\u548C\u8DDD\u79BB\u9650\u5236\u3002\u2461\u4F60\u4F7F\u7528\u672C\u8F6E\u5185\u83B7\u5F97\u7684\u666E\u901A\u9526\u56CA\u724C\u9009\u62E9\u76EE\u6807\u540E\uFF0C\u53EF\u4EE4\u6B64\u724C\u7684\u76EE\u6807\u6570+1\u6216-1\u3002\u2462\u4F60\u4F7F\u7528\u672C\u8F6E\u5185\u5F97\u5230\u7684\u88C5\u5907\u724C\u65F6\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF08\u4EE5\u6B64\u6CD5\u5F97\u5230\u7684\u724C\u4E0D\u80FD\u89E6\u53D1\u3016\u64E2\u5347\u3017\uFF09\u3002",
  zhuosheng_info_guozhan: "\u51FA\u724C\u9636\u6BB5\uFF0C\u2460\u4F60\u4F7F\u7528\u672C\u8F6E\u5185\u5F97\u5230\u7684\u57FA\u672C\u724C\u65F6\u65E0\u8DDD\u79BB\u9650\u5236\u3002\u2461\u4F60\u4F7F\u7528\u672C\u8F6E\u5185\u83B7\u5F97\u7684\u666E\u901A\u9526\u56CA\u724C\u9009\u62E9\u76EE\u6807\u540E\uFF0C\u53EF\u4EE4\u6B64\u724C\u7684\u76EE\u6807\u6570+1\u6216-1\u3002\u2462\u4F60\u4F7F\u7528\u672C\u8F6E\u5185\u5F97\u5230\u7684\u88C5\u5907\u724C\u65F6\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF08\u4EE5\u6B64\u6CD5\u5F97\u5230\u7684\u724C\u4E0D\u80FD\u89E6\u53D1\u3016\u64E2\u5347\u3017\uFF09\u3002",
  jin_yanghuiyu: "\u664B\u7F8A\u5FBD\u745C",
  jin_yanghuiyu_prefix: "\u664B",
  gz_jin_yanghuiyu: "\u7F8A\u5FBD\u745C",
  huirong: "\u6167\u5BB9",
  huirong_info: "\u9690\u533F\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u767B\u573A\u540E\uFF0C\u4F60\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u624B\u724C\u6570\u6478\u81F3/\u5F03\u81F3\u4E0E\u4F53\u529B\u503C\u76F8\u540C\uFF08\u81F3\u591A\u6478\u81F3\u4E94\u5F20\uFF09\u3002",
  ciwei: "\u6148\u5A01",
  ciwei_info: "\u4E00\u540D\u89D2\u8272\u4E8E\u5176\u56DE\u5408\u5185\u4F7F\u7528\u7B2C\u4E8C\u5F20\u724C\u65F6\uFF0C\u82E5\u6B64\u724C\u4E3A\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\uFF0C\u5219\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u53D6\u6D88\u6B64\u724C\u7684\u6240\u6709\u76EE\u6807\u3002",
  caiyuan: "\u624D\u5A9B",
  caiyuan_info: "\u9501\u5B9A\u6280\u3002\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u4E8E\u4F60\u7684\u4E0A\u4E00\u4E2A\u56DE\u5408\u7ED3\u675F\u540E\u672A\u6263\u51CF\u8FC7\u4F53\u529B\uFF0C\u5219\u4F60\u6478\u4E24\u5F20\u724C\u3002",
  simazhou: "\u53F8\u9A6C\u4F37",
  caiwang: "\u624D\u671B",
  caiwang_info: "\u5F53\u4F60\u4F7F\u7528\u6216\u6253\u51FA\u724C\u54CD\u5E94\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u7684\u724C\uFF0C\u6216\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u6216\u6253\u51FA\u724C\u54CD\u5E94\u4F60\u4F7F\u7528\u7684\u724C\u540E\uFF0C\u82E5\u8FD9\u4E24\u5F20\u724C\u989C\u8272\u76F8\u540C\uFF0C\u5219\u4F60\u53EF\u4EE5\u5F03\u7F6E\u5BF9\u65B9\u7684\u4E00\u5F20\u724C\u3002",
  naxiang: "\u7EB3\u964D",
  naxiang2: "\u7EB3\u964D",
  naxiang_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u53D7\u5230\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3\u540E\uFF0C\u6216\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u5BF9\u5176\u53D1\u52A8\u3016\u624D\u671B\u2460\u3017\u65F6\u7684\u201C\u5F03\u7F6E\u201D\u6539\u4E3A\u201C\u83B7\u5F97\u201D\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u3002",
  cheliji: "\u5F7B\u91CC\u5409",
  chexuan: "\u8F66\u60AC",
  chexuan_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u88C5\u5907\u533A\u91CC\u6CA1\u6709\u5B9D\u7269\u724C\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4E00\u5F20\u9ED1\u8272\u724C\uFF0C\u9009\u62E9\u4E00\u5F20\u3010\u8206\u3011\u7F6E\u5165\u4F60\u7684\u88C5\u5907\u533A\uFF1B\u5F53\u4F60\u5931\u53BB\u88C5\u5907\u533A\u91CC\u7684\u5B9D\u7269\u724C\u540E\uFF0C\u4F60\u53EF\u8FDB\u884C\u5224\u5B9A\uFF0C\u82E5\u7ED3\u679C\u4E3A\u9ED1\u8272\uFF0C\u5C06\u4E00\u5F20\u968F\u673A\u7684\u3010\u8206\u3011\u7F6E\u5165\u4F60\u7684\u88C5\u5907\u533A\u3002",
  qiangshou: "\u7F8C\u9996",
  qiangshou_info: "\u9501\u5B9A\u6280\uFF0C\u82E5\u4F60\u7684\u88C5\u5907\u533A\u5185\u6709\u5B9D\u7269\u724C\uFF0C\u4F60\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB-1\u3002",
  cheliji_sichengliangyu: "\u56DB\u4E58\u7CAE\u8206",
  cheliji_sichengliangyu_bg: "\u7CAE",
  cheliji_sichengliangyu_info: "\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u5C0F\u4E8E\u4F53\u529B\u503C\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u6B64\u724C\u3002",
  cheliji_tiejixuanyu: "\u94C1\u84BA\u7384\u8206",
  cheliji_tiejixuanyu_bg: "\u84BA",
  cheliji_tiejixuanyu_info: "\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u5176\u672C\u56DE\u5408\u672A\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u5F03\u7F6E\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u6B64\u724C\u3002",
  cheliji_feilunzhanyu: "\u98DE\u8F6E\u6218\u8206",
  cheliji_feilunzhanyu_bg: "\u8F6E",
  cheliji_feilunzhanyu_info: "\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u5176\u672C\u56DE\u5408\u4F7F\u7528\u8FC7\u975E\u57FA\u672C\u724C\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u6B64\u724C\u3002",
  weiguan: "\u536B\u74D8",
  zhongyun: "\u5FE0\u5141",
  zhongyun2: "\u5FE0\u5141",
  zhongyun_info: "\u9501\u5B9A\u6280\u3002\u6BCF\u540D\u89D2\u8272\u7684\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4F60\u53D7\u4F24/\u56DE\u590D\u4F53\u529B\u540E\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E0E\u624B\u724C\u6570\u76F8\u7B49\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u6216\u5BF9\u4F60\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B\u6BCF\u540D\u89D2\u8272\u7684\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4F60\u83B7\u5F97\u624B\u724C\u6216\u5931\u53BB\u624B\u724C\u540E\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E0E\u624B\u724C\u6570\u76F8\u7B49\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u6216\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C\u3002",
  shenpin: "\u795E\u54C1",
  shenpin_info: "\u5F53\u4E00\u540D\u89D2\u8272\u7684\u5224\u5B9A\u724C\u751F\u6548\u524D\uFF0C\u4F60\u53EF\u4EE5\u6253\u51FA\u4E00\u5F20\u4E0E\u5224\u5B9A\u724C\u989C\u8272\u4E0D\u540C\u7684\u724C\u4EE3\u66FF\u4E4B\u3002",
  zhongyan: "\u949F\u7430",
  bolan: "\u535A\u89C8",
  bolan_info: "\u2460\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4ECE\u4E09\u4E2A\u63CF\u8FF0\u4E2D\u5E26\u6709\u201C\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u201D\u7684\u6280\u80FD\u4E2D\u9009\u62E9\u4E00\u4E2A\uFF0C\u4EE4\u5F53\u524D\u56DE\u5408\u89D2\u8272\u83B7\u5F97\u76F4\u81F3\u6B64\u9636\u6BB5\u7ED3\u675F\u3002\u2461\u5176\u4ED6\u89D2\u8272\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u5176\u53EF\u4EE5\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u4EE4\u4F60\u53D1\u52A8\u4E00\u6B21\u3016\u535A\u89C8\u2460\u3017\u3002",
  yifa: "\u4EEA\u6CD5",
  yifa2: "\u4EEA\u6CD5",
  yifa_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u6216\u9ED1\u8272\u666E\u901A\u9526\u56CA\u724C\u6307\u5B9A\u4F60\u4E3A\u76EE\u6807\u540E\uFF0C\u5176\u624B\u724C\u4E0A\u9650-1\u76F4\u5230\u5176\u56DE\u5408\u7ED3\u675F\u3002",
  ol_huaxin: "OL\u534E\u6B46",
  ol_huaxin_prefix: "OL",
  caozhao: "\u8349\u8BCF",
  caozhao_backup: "\u8349\u8BCF",
  caozhao_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5C55\u793A\u4E00\u5F20\u624B\u724C\u5E76\u58F0\u660E\u4E00\u79CD\u672A\u4EE5\u6B64\u6CD5\u58F0\u660E\u8FC7\u7684\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\uFF0C\u4EE4\u4E00\u540D\u4F53\u529B\u4E0D\u5927\u4E8E\u4F60\u7684\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A\u4EE4\u6B64\u724C\u89C6\u4E3A\u4F60\u58F0\u660E\u7684\u724C\uFF0C\u6216\u5176\u5931\u53BB1\u70B9\u4F53\u529B\u3002\u7136\u540E\u82E5\u6B64\u724C\u58F0\u660E\u6210\u529F\uFF0C\u7136\u540E\u4F60\u53EF\u5C06\u5176\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002",
  olxibing: "\u606F\u5175",
  olxibing_info: "\u5F53\u4F60\u53D7\u5230\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4F60\u6216\u8BE5\u89D2\u8272\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u4EEC\u4E2D\u624B\u724C\u5C11\u7684\u89D2\u8272\u6478\u4E24\u5F20\u724C\uFF0C\u4EE5\u6B64\u6CD5\u6478\u724C\u7684\u89D2\u8272\u4E0D\u80FD\u4F7F\u7528\u724C\u6307\u5B9A\u4F60\u4E3A\u76EE\u6807\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002",
  recaiwang: "\u624D\u671B",
  recaiwang_info: "\u2460\u5F53\u4F60\u4F7F\u7528\u6216\u6253\u51FA\u724C\u54CD\u5E94\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u7684\u724C\uFF0C\u6216\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u6216\u6253\u51FA\u724C\u54CD\u5E94\u4F60\u4F7F\u7528\u7684\u724C\u540E\uFF0C\u82E5\u8FD9\u4E24\u5F20\u724C\u989C\u8272\u76F8\u540C\uFF0C\u5219\u4F60\u53EF\u4EE5\u5F03\u7F6E\u5BF9\u65B9\u7684\u4E00\u5F20\u724C\u3002\u2461\u82E5\u4F60\u7684\u624B\u724C\u6570\u4E3A1\uFF0C\u5219\u4F60\u53EF\u4EE5\u5C06\u8BE5\u624B\u724C\u5F53\u505A\u3010\u95EA\u3011\u4F7F\u7528\u6216\u6253\u51FA\u3002\u2462\u82E5\u4F60\u7684\u88C5\u5907\u533A\u724C\u6570\u4E3A1\uFF0C\u5219\u4F60\u53EF\u4EE5\u5C06\u8BE5\u88C5\u5907\u5F53\u505A\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u4F7F\u7528\u6216\u6253\u51FA\u3002\u2463\u82E5\u4F60\u7684\u5224\u5B9A\u533A\u724C\u6570\u4E3A1\uFF0C\u5219\u4F60\u53EF\u4EE5\u5C06\u8BE5\u5EF6\u65F6\u9526\u56CA\u724C\u5F53\u505A\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA\u3002",
  recaiwang_hand: "\u624D\u671B",
  recaiwang_equip: "\u624D\u671B",
  recaiwang_judge: "\u624D\u671B",
  yangyan: "\u6768\u8273",
  xuanbei: "\u9009\u5907",
  xuanbei_info: "\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E24\u5F20\u5177\u6709\u5E94\u53D8\u6807\u7B7E\u7684\u724C\u3002\u2461\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u4F7F\u7528\u7684\u5177\u6709\u5E94\u53D8\u6807\u7B7E\u7684\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u53EF\u5C06\u6B64\u724C\u5BF9\u5E94\u7684\u6240\u6709\u5B9E\u4F53\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002",
  xianwan: "\u5A34\u5A49",
  xianwan_info: "\u2460\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u3010\u95EA\u3011\u65F6\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u672A\u6A2A\u7F6E\uFF0C\u5219\u4F60\u53EF\u4EE5\u6A2A\u7F6E\u6B66\u5C06\u724C\u5E76\u89C6\u4E3A\u4F7F\u7528\u3010\u95EA\u3011\u3002\u2461\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u3010\u6740\u3011\u65F6\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u6A2A\u7F6E\uFF0C\u5219\u4F60\u53EF\u4EE5\u91CD\u7F6E\u6B66\u5C06\u724C\u5E76\u89C6\u4E3A\u4F7F\u7528\u3010\u6740\u3011\u3002",
  yangzhi: "\u6768\u82B7",
  wanyi: "\u5A49\u5AD5",
  wanyi_info: "\u6BCF\u56DE\u5408\u6BCF\u9879\u9650\u4E00\u6B21\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u5177\u6709\u5E94\u53D8\u6548\u679C\u7684\u724C\u5F53\u505A\u3010\u9010\u8FD1\u5F03\u8FDC\u3011/\u3010\u51FA\u5176\u4E0D\u610F\u3011/\u3010\u6C34\u6DF9\u4E03\u519B\u3011/\u3010\u6D1E\u70DB\u5148\u673A\u3011\u4F7F\u7528\u3002",
  maihuo: "\u57CB\u7978",
  maihuo_info: "\u2460\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u7684\u76EE\u6807\u540E\uFF0C\u82E5\u6B64\u3010\u6740\u3011\u4E0D\u4E3A\u8F6C\u5316\u724C\u4E14\u6709\u5BF9\u5E94\u7684\u5B9E\u4F53\u724C\u4E14\u5176\u6B66\u5C06\u724C\u4E0A\u6CA1\u6709\u201C\u7978\u201D\u4E14\u4F60\u662F\u6B64\u724C\u7684\u552F\u4E00\u76EE\u6807\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u6B64\u724C\u5BF9\u4F60\u65E0\u6548\uFF0C\u5E76\u5C06\u6B64\u3010\u6740\u3011\u7F6E\u4E8E\u5176\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u7978\u201D\u3002\u2461\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u5176\u6B66\u5C06\u724C\u4E0A\u6709\u201C\u7978\u201D\uFF0C\u5219\u5176\u5BF9\u4F60\u4F7F\u7528\u6B64\u201C\u7978\u201D\uFF08\u6709\u8DDD\u79BB\u9650\u5236\u4E14\u8BA1\u5165\u6B21\u6570\u9650\u5236\uFF0C\u82E5\u4F60\u4E0D\u662F\u6B64\u724C\u7684\u5408\u6CD5\u76EE\u6807\uFF0C\u5219\u6539\u4E3A\u5C06\u6B64\u201C\u7978\u201D\u7F6E\u5165\u5F03\u724C\u5806\uFF09\u3002\u2462\u5F53\u4F60\u5BF9\u6709\u201C\u7978\u201D\u7684\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u79FB\u53BB\u5176\u201C\u7978\u201D\u3002",
  xinchang: "\u8F9B\u655E",
  canmou: "\u53C2\u8C0B",
  canmou_info: "\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u666E\u901A\u9526\u56CA\u724C\u6307\u5B9A\u7B2C\u4E00\u4E2A\u76EE\u6807\u65F6\uFF0C\u82E5\u5176\u624B\u724C\u6570\u4E3A\u5168\u573A\u552F\u4E00\u6700\u591A\uFF0C\u5219\u4F60\u53EF\u4EE5\u4E3A\u6B64\u724C\u589E\u52A0\u4E00\u4E2A\u989D\u5916\u76EE\u6807\u3002",
  congjian: "\u4ECE\u9274",
  congjian_info: "\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6210\u4E3A\u666E\u901A\u9526\u56CA\u724C\u7684\u552F\u4E00\u76EE\u6807\u65F6\uFF0C\u82E5\u5176\u4F53\u529B\u503C\u4E3A\u5168\u573A\u552F\u4E00\u6700\u591A\uFF0C\u5219\u4F60\u4E5F\u53EF\u4EE5\u6210\u4E3A\u6B64\u724C\u7684\u76EE\u6807\u3002\u6B64\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u82E5\u4F60\u53D7\u5230\u8FC7\u6E20\u9053\u4E3A\u6B64\u724C\u7684\u4F24\u5BB3\uFF0C\u5219\u4F60\u6478\u4E24\u5F20\u724C\u3002",
  xuangongzhu: "\u664B\u5BA3\u516C\u4E3B",
  gz_xuangongzhu: "\u5BA3\u516C\u4E3B",
  xuangongzhu_prefix: "\u664B",
  gaoling: "\u9AD8\u9675",
  gaoling_info: "\u9690\u533F\u6280\u3002\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u660E\u7F6E\u6B64\u6B66\u5C06\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  qimei: "\u9F50\u7709",
  qimei_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u4F60\u83B7\u5F97\u5982\u4E0B\u6548\u679C\u76F4\u5230\u4E0B\u56DE\u5408\u5F00\u59CB\uFF1A\u2460\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u6216\u5176\u83B7\u5F97\u724C/\u5931\u53BB\u624B\u724C\u540E\uFF0C\u82E5\u4F60\u4E0E\u5176\u624B\u724C\u6570\u76F8\u7B49\uFF0C\u5219\u53E6\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C\u3002\u2461\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u6216\u5176\u7684\u4F53\u529B\u503C\u53D8\u5316\u540E\uFF0C\u82E5\u4F60\u4E0E\u5176\u4F53\u529B\u503C\u76F8\u7B49\uFF0C\u5219\u53E6\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C\u3002",
  ybzhuiji: "\u8FFD\u59EC",
  ybzhuiji_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u6478\u4E24\u5F20\u724C\uFF0C\u5E76\u4E8E\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\u5931\u53BB1\u70B9\u4F53\u529B\uFF1B\u2461\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u5E76\u4E8E\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\u5F03\u7F6E\u4E24\u5F20\u724C\u3002",
  jin_yanghu: "\u664B\u7F8A\u795C",
  jin_yanghu_prefix: "\u664B",
  huaiyuan: "\u6000\u8FDC",
  huaiyuanx: "\u7EE5",
  huaiyuan_info: "\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06\u4F60\u7684\u624B\u724C\u6807\u8BB0\u4E3A\u201C\u7EE5\u201D\u3002\u2461\u5F53\u4F60\u5931\u53BB\u4E00\u5F20\u201C\u7EE5\u201D\u540E\uFF0C\u4F60\u4EE4\u4E00\u540D\u89D2\u8272\u6267\u884C\u4E00\u9879\uFF1A\u2488\u5176\u7684\u624B\u724C\u4E0A\u9650+1\u3002\u2489\u5176\u7684\u653B\u51FB\u8303\u56F4+1\u3002\u248A\u5176\u6478\u4E00\u5F20\u724C\u3002\u2462\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u624B\u724C\u4E0A\u9650+X\uFF0C\u4E14\u653B\u51FB\u8303\u56F4+Y\uFF08X\u548CY\u4E3A\u4F60\u81EA\u5DF1\u88AB\u6267\u884C\u8FC7\u3016\u6000\u8FDC\u2461\u3017\u7684\u9009\u9879\u4E00\u548C\u9009\u9879\u4E8C\u7684\u6B21\u6570\uFF09\u3002",
  chongxin: "\u5D07\u4FE1",
  chongxin_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u91CD\u94F8\u4E00\u5F20\u724C\uFF0C\u4E14\u4EE4\u4E00\u540D\u6709\u624B\u724C\u7684\u5176\u4ED6\u89D2\u8272\u4E5F\u91CD\u94F8\u4E00\u5F20\u724C\u3002",
  dezhang: "\u5FB7\u5F70",
  dezhang_info: "\u89C9\u9192\u6280\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u6CA1\u6709\u201C\u7EE5\u201D\uFF0C\u5219\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u83B7\u5F97\u3016\u536B\u620D\u3017\u3002",
  weishu: "\u536B\u620D",
  weishu_info: "\u9501\u5B9A\u6280\u3002\u2460\u5F53\u4F60\u4E8E\u6478\u724C\u9636\u6BB5\u5916\u4E0D\u56E0\u3016\u536B\u620D\u2460\u3017\u800C\u6478\u724C\u540E\uFF0C\u4F60\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C\u3002\u2461\u5F53\u4F60\u4E8E\u5F03\u724C\u9636\u6BB5\u5916\u4E0D\u56E0\u3016\u536B\u620D\u2461\u3017\u800C\u5F03\u7F6E\u724C\u540E\uFF0C\u4F60\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\u3002",
  jin_jiachong: "\u664B\u8D3E\u5145",
  jin_jiachong_prefix: "\u664B",
  xiongshu: "\u51F6\u7AD6",
  xiongshu_info: "\u5176\u4ED6\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u5F03\u7F6EX\u5F20\u724C\uFF08X\u4E3A\u4F60\u672C\u8F6E\u5185\u6B64\u524D\u5DF2\u53D1\u52A8\u8FC7\u6B64\u6280\u80FD\u7684\u6B21\u6570\uFF0C\u4E3A0\u5219\u4E0D\u5F03\uFF09\u5E76\u5C55\u793A\u5176\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u4F60\u9884\u6D4B\u201C\u5176\u672C\u9636\u6BB5\u5185\u662F\u5426\u4F1A\u4F7F\u7528\u4E0E\u5C55\u793A\u724C\u724C\u540D\u76F8\u540C\u7684\u724C\u201D\u3002\u6B64\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u7684\u9884\u6D4B\u6B63\u786E\uFF0C\u5219\u4F60\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B\u5426\u5219\u4F60\u83B7\u5F97\u5C55\u793A\u724C\u3002",
  jianhui: "\u5978\u56DE",
  jianhui_info: "\u9501\u5B9A\u6280\u3002\u4F60\u8BB0\u5F55\u4E0A\u6B21\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\u7684\u5176\u4ED6\u89D2\u8272\u3002\u5F53\u4F60\u5BF9\u5176\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF1B\u5F53\u4F60\u53D7\u5230\u5176\u9020\u6210\u7684\u4F24\u5BB3\u540E\uFF0C\u5176\u5F03\u7F6E\u4E00\u5F20\u724C\u3002",
  xinxuanbei: "\u9009\u5907",
  xinxuanbei_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C\u3002\u7136\u540E\u5176\u5BF9\u4F60\u4F7F\u7528\u5BF9\u5E94\u5B9E\u4F53\u724C\u4E3A\u6B64\u724C\u7684\u3010\u6740\u3011\u3002\u7136\u540E\u82E5\u6B64\u3010\u6740\u3011\uFF0C\u672A\u5BF9\u4F60\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF1B\u5BF9\u4F60\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u3002",
  xinwanyi: "\u5A49\u5AD5",
  xinwanyi_info: "\u2460\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u5C06\u5176\u7684\u4E00\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\u4F5C\u4E3A\u201C\u5AD5\u201D\u3002\u2461\u4F60\u4E0D\u80FD\u4F7F\u7528/\u6253\u51FA/\u5F03\u7F6E\u4E0E\u201C\u5AD5\u201D\u82B1\u8272\u76F8\u540C\u7684\u724C\u3002\u2462\u7ED3\u675F\u9636\u6BB5\u6216\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u4F60\u7684\u4E00\u5F20\u201C\u5AD5\u201D\u3002",
  jin_guohuai: "\u90ED\u69D0",
  zhefu: "\u54F2\u5987",
  zhefu_info: "\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u4F7F\u7528\u6216\u6253\u51FA\u724C\u540E\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u6709\u624B\u724C\u7684\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u5F03\u7F6E\u4E00\u5F20\u540D\u79F0\u76F8\u540C\u7684\u724C\u3002\u2489\u53D7\u5230\u4F60\u9020\u6210\u76841\u70B9\u4F24\u5BB3\u3002",
  yidu: "\u9057\u6BD2",
  yidu_info: "\u5F53\u4F60\u4F7F\u7528\u7684\u3010\u6740\u3011\u6216\u4F24\u5BB3\u6027\u9526\u56CA\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u4E00\u540D\u672A\u53D7\u5230\u8FC7\u6E20\u9053\u4E3A\u6B64\u724C\u4F24\u5BB3\u7684\u76EE\u6807\u89D2\u8272\u7684\u81F3\u591A\u4E09\u5F20\u624B\u724C\u3002\u82E5\u8FD9\u4E9B\u724C\u989C\u8272\u5747\u76F8\u540C\uFF0C\u5219\u4F60\u5F03\u7F6E\u8FD9\u4E9B\u724C\u3002",
  wangxiang: "\u738B\u7965",
  bingxin: "\u51B0\u5FC3",
  bingxin_info: "\u6BCF\u79CD\u724C\u540D\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u57FA\u672C\u724C\u65F6\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u7B49\u4E8E\u4F53\u529B\u503C\u4E14\u8FD9\u4E9B\u724C\u7684\u989C\u8272\u5747\u76F8\u540C\uFF0C\u5219\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u57FA\u672C\u724C\u3002",
  ol_lisu: "OL\u674E\u8083",
  ol_lisu_prefix: "OL",
  qiaoyan: "\u5DE7\u8A00",
  qiaoyan_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u53D7\u5230\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F60\uFF1A\u6709\u201C\u73E0\u201D\uFF0C\u5219\u4F60\u4EE4\u4F24\u5BB3\u6765\u6E90\u83B7\u5F97\u201C\u73E0\u201D\uFF1B\u6CA1\u6709\u201C\u73E0\u201D\uFF0C\u5219\u4F60\u9632\u6B62\u6B64\u4F24\u5BB3\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C\uFF0C\u5E76\u5C06\u4E00\u5F20\u724C\u6B63\u9762\u671D\u4E0A\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u73E0\u201D\u3002",
  xianzhu: "\u732E\u73E0",
  xianzhu_info: "\u9501\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u4EE4\u4E00\u540D\u89D2\u8272A\u83B7\u5F97\u201C\u73E0\u201D\u3002\u82E5A\u4E0D\u4E3A\u4F60\u81EA\u5DF1\uFF0C\u5219\u4F60\u9009\u62E9\u4F60\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u89D2\u8272B\uFF0C\u89C6\u4E3AA\u5BF9B\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
  chengjichengcui: "\u6210\u6D4E\u6210\u5005",
  oltousui: "\u900F\u9AD3",
  oltousui_info: "\u4F60\u53EF\u4EE5\u5C06\u4EFB\u610F\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u5E95\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u9700\u4F7F\u7528\u7B49\u91CF\u5F20\u3010\u95EA\u3011\u62B5\u6D88\u7684\u3010\u6740\u3011\u3002",
  olchuming: "\u755C\u9E23",
  olchuming_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6216\u5F53\u4F60\u53D7\u5230\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3\u65F6\uFF0C\u82E5\u6B64\u4F24\u5BB3\u7684\u6E20\u9053\u4E0D\u4E3A\u724C\u6216\u6CA1\u6709\u5BF9\u5E94\u7684\u5B9E\u4F53\u724C\uFF0C\u6B64\u4F24\u5BB3+1\uFF0C\u5426\u5219\u5176\u4E8E\u672C\u56DE\u5408\u7ED3\u675F\u65F6\u5C06\u6240\u6709\u4EE5\u6B64\u6CD5\u9020\u6210\u4F24\u5BB3\u7684\u724C\u5F53\u3010\u501F\u5200\u6740\u4EBA\u3011\u6216\u3010\u8FC7\u6CB3\u62C6\u6865\u3011\u5BF9\u4F60\u4F7F\u7528\u3002"
};
const characterTitles = {
  jin_zhangchunhua: "\u5BA3\u7A46\u7687\u540E",
  jin_simayi: "\u901A\u8FBE\u6743\u53D8",
  zhanghuyuechen: "\u4E0D\u8FB1\u95E8\u5EAD",
  duyu: "\u6587\u6210\u6B66\u5FB7",
  gz_duyu: "\u6587\u6210\u6B66\u5FB7",
  gz_jin_simayi: "\u901A\u8FBE\u6743\u53D8",
  gz_jin_zhangchunhua: "\u5BA3\u7A46\u7687\u540E",
  jin_simazhao: "\u664B\u6587\u5E1D",
  gz_jin_simazhao: "\u664B\u6587\u5E1D",
  gz_jin_simashi: "\u664B\u666F\u738B",
  jin_simashi: "\u664B\u666F\u738B",
  jin_wangyuanji: "\u6587\u660E\u7687\u540E",
  gz_jin_wangyuanji: "\u6587\u660E\u7687\u540E",
  gz_jin_yanghuiyu: "\u666F\u732E\u7687\u540E",
  jin_yanghuiyu: "\u666F\u732E\u7687\u540E",
  jin_xiahouhui: "\u666F\u6000\u7687\u540E",
  gz_jin_xiahouhui: "\u666F\u6000\u7687\u540E",
  shibao: "\u4E50\u9675\u90E1\u516C",
  ol_lisu: "\u5DE7\u8A00\u4EE4\u8272",
  simazhou: "\u7405\u740A\u6B66\u738B",
  cheliji: "\u9AD8\u51C9\u94C1\u9AA8",
  weiguan: "\u5170\u9675\u90E1\u516C",
  zhongyan: "\u806A\u6167\u5F18\u96C5",
  ol_huaxin: "\u6E0A\u6E05\u7389\u6D01",
  yangyan: "\u6B66\u5143\u7687\u540E",
  yangzhi: "\u6B66\u60BC\u7687\u540E",
  xinchang: "\u82F1\u9274\u4E2D\u94ED",
  xuangongzhu: "\u9AD8\u9675\u516C\u4E3B",
  gz_xuangongzhu: "\u5BA3\u516C\u4E3B",
  jin_yanghu: "\u6267\u5FB7\u6E05\u52AD",
  jin_jiachong: "\u9C81\u90E1\u516C",
  jin_guohuai: "\u5992\u8D24\u5AC9\u80FD",
  wangxiang: "\u6C82\u5DDD\u8DC3\u9CA4",
  chengjichengcui: "\u8892\u5FFF\u534A\u74E6"
};
const characterIntro = {
  zhanghuyuechen: "\u5F20\u864E\uFF0C\u751F\u5352\u5E74\u4E0D\u8BE6\uFF0C\u96C1\u95E8\u9A6C\u9091\uFF08\u4ECA\u5C71\u897F\u6714\u57CE\u533A\u5927\u592B\u5E84\uFF09\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u66F9\u9B4F\u5C06\u9886\u3002\u540D\u5C06\u5F20\u8FBD\u4E4B\u5B50\u3002\u5B98\u81F3\u504F\u5C06\u519B\uFF0C\u88AD\u5C01\u664B\u9633\u4FAF\uFF0C\u6709\u4E00\u5B50\u5F20\u7EDF\u3002\u4E50\u7D9D\uFF08195~257\u5E74\uFF09\uFF0C\u5B57\u53F7\u4E0D\u8BE6\uFF0C\u9633\u5E73\u90E1\u536B\u56FD\u53BF\uFF08\u4ECA\u6CB3\u5357\u7701\u6E05\u4E30\u53BF\uFF09\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u66F9\u9B4F\u5C06\u9886\uFF0C\u53F3\u5C06\u519B\u4E50\u8FDB\u7684\u513F\u5B50\u3002\u679C\u6BC5\u575A\u6BC5\uFF0C\u88AD\u5C01\u5E7F\u660C\u4EAD\u4FAF\uFF0C\u7D2F\u8FC1\u626C\u5DDE\u523A\u53F2\u3002\u7518\u9732\u4E8C\u5E74\uFF0C\u4E3A\u53DB\u4E71\u7684\u5F81\u4E1C\u5927\u5C06\u519B\u8BF8\u845B\u8BDE\u6240\u6740\uFF0C\u8FFD\u8D60\u536B\u5C09\u3002",
  duyu: "\u675C\u9884\uFF08222\u5E74\uFF0D285\u5E74\uFF09\uFF0C\u5B57\u5143\u51EF\uFF0C\u4EAC\u5146\u90E1\u675C\u9675\u53BF\uFF08\u4ECA\u9655\u897F\u897F\u5B89\uFF09\u4EBA\uFF0C\u4E2D\u56FD\u9B4F\u664B\u65F6\u671F\u519B\u4E8B\u5BB6\u3001\u7ECF\u5B66\u5BB6\u3001\u5F8B\u5B66\u5BB6\uFF0C\u66F9\u9B4F\u6563\u9A91\u5E38\u4F8D\u675C\u6055\u4E4B\u5B50\u3002\u675C\u9884\u521D\u4ED5\u66F9\u9B4F\uFF0C\u4EFB\u5C1A\u4E66\u90CE\uFF0C\u540E\u6210\u4E3A\u6743\u81E3\u53F8\u9A6C\u662D\u7684\u5E55\u50DA\uFF0C\u5C01\u4E30\u4E50\u4EAD\u4FAF\u3002\u897F\u664B\u5EFA\u7ACB\u540E\uFF0C\u5386\u4EFB\u6CB3\u5357\u5C39\u3001\u5B89\u897F\u519B\u53F8\u3001\u79E6\u5DDE\u523A\u53F2\u3001\u5EA6\u652F\u5C1A\u4E66\u7B49\u804C\u3002\u54B8\u5B81\u56DB\u5E74\uFF08278\u5E74\uFF09\u63A5\u66FF\u7F8A\u795C\u51FA\u4EFB\u9547\u5357\u5927\u5C06\u519B\uFF0C\u9547\u5B88\u8346\u5DDE\u3002\u4ED6\u79EF\u6781\u5907\u6218\uFF0C\u652F\u6301\u664B\u6B66\u5E1D\u53F8\u9A6C\u708E\u5BF9\u5B59\u5434\u4F5C\u6218\uFF0C\u5E76\u5728\u54B8\u5B81\u4E94\u5E74\uFF08279\u5E74\uFF09\u6210\u4E3A\u664B\u706D\u5434\u4E4B\u6218\u7684\u7EDF\u5E05\u4E4B\u4E00\u3002\u6218\u540E\u56E0\u529F\u8FDB\u5C01\u5F53\u9633\u53BF\u4FAF\uFF0C\u4ECD\u9547\u8346\u5DDE\u3002\u592A\u5EB7\u4E94\u5E74\uFF08285\u5E74\uFF09\uFF0C\u675C\u9884\u88AB\u5F81\u5165\u671D\uFF0C\u62DC\u53F8\u96B6\u6821\u5C09\uFF0C\u9014\u4E2D\u4E8E\u9093\u53BF\u901D\u4E16\uFF0C\u7EC8\u5E74\u516D\u5341\u4E09\u5C81\u3002\u83B7\u8D60\u5F81\u5357\u5927\u5C06\u519B\u3001\u5F00\u5E9C\u4EEA\u540C\u4E09\u53F8\uFF0C\u8C25\u53F7\u4E3A\u6210\u3002\u675C\u9884\u803D\u601D\u7ECF\u7C4D\uFF0C\u535A\u5B66\u591A\u901A\uFF0C\u591A\u6709\u5EFA\u6811\uFF0C\u65F6\u8A89\u4E3A\u201C\u675C\u6B66\u5E93\u201D\u3002\u8457\u6709\u300A\u6625\u79CB\u5DE6\u6C0F\u4F20\u96C6\u89E3\u300B\u53CA\u300A\u6625\u79CB\u91CA\u4F8B\u300B\u7B49\u3002\u4E3A\u660E\u671D\u4E4B\u524D\u552F\u4E00\u4E00\u4E2A\u540C\u65F6\u8FDB\u5165\u6587\u5E99\u548C\u6B66\u5E99\u4E4B\u4EBA\u3002",
  xiahouhui: "\u590F\u4FAF\u5FBD\uFF08211\u5E74\uFF0D234\u5E74\uFF09\uFF0C\u5B57\u5A9B\u5BB9\uFF0C\u6C9B\u56FD\u8C2F\u53BF\uFF08\u4ECA\u5B89\u5FBD\u4EB3\u5DDE\uFF09\u4EBA\uFF0C\u53F8\u9A6C\u5E08\u7B2C\u4E00\u4EFB\u59BB\u5B50\u3002\u5F81\u5357\u5927\u5C06\u519B\u590F\u4FAF\u5C1A\u4E4B\u5973\uFF0C\u6BCD\u5FB7\u9633\u4E61\u4E3B\u4E3A\u5927\u53F8\u9A6C\u66F9\u771F\u4E4B\u59B9\u3002\u590F\u4FAF\u5FBD\u4E0E\u53F8\u9A6C\u5E08\u4E4B\u95F4\uFF0C\u751F\u6709\u4E94\u4E2A\u5973\u513F\u3002\u590F\u4FAF\u5FBD\u5F88\u6709\u89C1\u8BC6\u5668\u5EA6\uFF0C\u6BCF\u5F53\u53F8\u9A6C\u5E08\u6709\u4EC0\u4E48\u60F3\u6CD5\u65F6\uFF0C\u90FD\u7531\u5979\u4ECE\u65C1\u7B56\u5212\u534F\u52A9\u3002\u5F53\u65F6\u53F8\u9A6C\u5E08\u4E4B\u7236\u53F8\u9A6C\u61FF\u4F4D\u5C45\u4E0A\u5C06\u91CD\u4F4D\uFF0C\u800C\u4ED6\u7684\u513F\u5B50\u4EEC\u90FD\u6709\u96C4\u624D\u5927\u7565\u3002\u590F\u4FAF\u5FBD\u6DF1\u77E5\u53F8\u9A6C\u5E08\u7EDD\u975E\u66F9\u9B4F\u5FE0\u81E3\uFF0C\u800C\u53F8\u9A6C\u5E08\u5BF9\u51FA\u8EAB\u66F9\u9B4F\u5BB6\u65CF\u7684\u590F\u4FAF\u5FBD\u4E5F\u975E\u5E38\u987E\u5FCC\u3002\u9752\u9F99\u4E8C\u5E74\uFF08234\u5E74\uFF09\uFF0C\u6B63\u9022\u201C\u5927\u75AB\u201D\u3001\u201C\u5927\u75C5\u201D\u4E4B\u5E74\uFF0C\u590F\u4FAF\u5FBD\u88AB\u53F8\u9A6C\u5E08\u6BD2\u6740\uFF0C\u65F6\u5E74\u4E8C\u5341\u56DB\u5C81\uFF0C\u6B7B\u540E\u846C\u4E8E\u5CFB\u5E73\u9675\u3002\u897F\u664B\u5EFA\u56FD\u540E\uFF0C\u8FFD\u8C25\u590F\u4FAF\u5FBD\u4E3A\u666F\u6000\u7687\u540E\u3002",
  shibao: "\u77F3\u82DE\uFF08\uFF1F\uFF5E273\u5E74\uFF09\uFF0C\u5B57\u4EF2\u5BB9\uFF0C\u6E24\u6D77\u5357\u76AE\uFF08\u4ECA\u6CB3\u5317\u7701\u5357\u76AE\u53BF\uFF09\u4EBA\u3002\u4E09\u56FD\u65F6\u66F9\u9B4F\u81F3\u897F\u664B\u91CD\u8981\u5C06\u9886\uFF0C\u897F\u664B\u5F00\u56FD\u529F\u81E3\u3002\u897F\u664B\u5EFA\u7ACB\u540E\uFF0C\u5386\u4EFB\u5927\u53F8\u9A6C\u3001\u4F8D\u4E2D\u3001\u53F8\u5F92\u7B49\u804C\uFF0C\u5C01\u4E50\u9675\u90E1\u516C\uFF0C\u5352\u540E\u8C25\u53F7\u4E3A\u201C\u6B66\u201D\u3002",
  simazhou: "\u53F8\u9A6C\u4F37\uFF08227\u5E74\uFF5E283\u5E746\u670812\u65E5\uFF09\uFF0C\u5B57\u5B50\u5C06\uFF0C\u6CB3\u5185\u90E1\u6E29\u53BF\uFF08\u4ECA\u6CB3\u5357\u7701\u6E29\u53BF\uFF09\u4EBA\u3002\u897F\u664B\u5B97\u5BA4\u3001\u5C06\u9886\uFF0C\u664B\u5BA3\u5E1D\u53F8\u9A6C\u61FF\u7B2C\u4E09\u5B50\uFF0C\u4F0F\u592A\u5983\u6240\u751F\u3002\u664B\u666F\u5E1D\u53F8\u9A6C\u5E08\u3001\u6587\u5E1D\u53F8\u9A6C\u662D\u7684\u540C\u7236\u5F02\u6BCD\u5F1F\uFF0C\u664B\u6B66\u5E1D\u53F8\u9A6C\u708E\u7684\u53D4\u7236\u3002\u53F8\u9A6C\u4F37\u5C11\u6709\u624D\u6C14\uFF0C\u5728\u66F9\u9B4F\u5386\u4EFB\u5B81\u6714\u5C06\u519B\u3001\u6563\u9A91\u5E38\u4F8D\u3001\u5F81\u864F\u5C06\u519B\u7B49\u804C\uFF0C\u5148\u540E\u53D7\u5C01\u5357\u5B89\u4EAD\u4FAF\u3001\u4E1C\u6B66\u4E61\u4FAF\uFF0C\u4E94\u7B49\u7235\u5236\u5EFA\u7ACB\u540E\uFF0C\u6539\u5C01\u5357\u76AE\u4F2F\u3002\u897F\u664B\u5EFA\u7ACB\u540E\uFF0C\u83B7\u5C01\u4E1C\u839E\u90E1\u738B\uFF0C\u5165\u671D\u4EFB\u5C1A\u4E66\u53F3\u4EC6\u5C04\u3001\u629A\u519B\u5C06\u519B\uFF0C\u51FA\u5916\u62DC\u9547\u4E1C\u5927\u5C06\u519B\u3002\u540E\u6539\u5C01\u7405\u90AA\u738B\uFF0C\u52A0\u5F00\u5E9C\u4EEA\u540C\u4E09\u53F8\u3002\u897F\u664B\u4F10\u5434\u65F6\uFF0C\u7387\u519B\u51FA\u6D82\u4E2D\uFF0C\u5B59\u7693\u5411\u4ED6\u6295\u964D\u5E76\u5949\u4E0A\u7389\u73BA\u3002\u6218\u540E\u56E0\u529F\u62DC\u5927\u5C06\u519B\uFF0C\u589E\u9091\u4E09\u5343\u6237\u3002\u592A\u5EB7\u56DB\u5E74\uFF08283\u5E74\uFF09\uFF0C\u53F8\u9A6C\u4F37\u53BB\u4E16\uFF0C\u4EAB\u5E74\u4E94\u5341\u4E03\u5C81\u3002\u8C25\u53F7\u4E3A\u6B66\uFF0C\u4E16\u79F0\u201C\u7405\u90AA\u6B66\u738B\u201D\u3002\u8457\u6709\u300A\u5468\u5B98\u5B81\u6714\u65B0\u4E66\u300B\u516B\u5377\uFF0C\u4ECA\u5DF2\u4EA1\u4F5A\u3002",
  huangzu: "\u9EC4\u7956\uFF08\uFF1F\uFF0D208\u5E74\uFF09\uFF0C\u4E1C\u6C49\u672B\u5E74\u5C06\u9886\u3002\u5218\u8868\u4EFB\u8346\u5DDE\u7267\u65F6\uFF0C\u9EC4\u7956\u51FA\u4EFB\u6C5F\u590F\u592A\u5B88\u3002\u521D\u5E73\u4E8C\u5E74\uFF08191\u5E74\uFF09\uFF0C\u9EC4\u7956\u5728\u4E0E\u957F\u6C99\u592A\u5B88\u5B59\u575A\u4EA4\u6218\u65F6\uFF0C\u5176\u90E8\u4E0B\u5C06\u5B59\u575A\u5C04\u6B7B\uFF0C\u56E0\u6B64\u4E0E\u5B59\u5BB6\u7ED3\u4E0B\u4EC7\u6028\u3002\u4E4B\u540E\uFF0C\u9EC4\u7956\u591A\u6B21\u7387\u90E8\u4E0E\u4E1C\u5434\u519B\u961F\u4EA4\u6218\uFF0C\u5C04\u6740\u51CC\u64CD\u3001\u5F90\u7428\u7B49\u4EBA\u3002\u5EFA\u5B89\u5341\u4E09\u5E74\uFF08208\u5E74\uFF09\uFF0C\u5728\u4E0E\u5B59\u6743\u7684\u4EA4\u6218\u4E2D\uFF0C\u5175\u8D25\u88AB\u6740\u3002",
  cheliji: "\u5F7B\u91CC\u5409\u662F\u5386\u53F2\u5C0F\u8BF4\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\u7684\u865A\u6784\u4EBA\u7269\uFF0C\u897F\u7F8C\u56FD\u738B\u3002\u8700\u76F8\u8BF8\u845B\u4EAE\u4F10\u9B4F\uFF0C\u9B4F\u90FD\u7763\u66F9\u771F\u9A70\u4E66\u8D74\u7F8C\uFF0C\u56FD\u738B\u5F7B\u91CC\u5409\u5373\u547D\u96C5\u4E39\u4E1E\u76F8\u4E0E\u8D8A\u5409\u5143\u5E05\u8D77\u7F8C\u5175\u4E00\u5341\u4E94\u4E07\u3001\u5E76\u6218\u8F66\u76F4\u6263\u897F\u5E73\u5173\u3002\u540E\u519B\u5927\u8D25\uFF0C\u8D8A\u5409\u4EA1\uFF0C\u96C5\u4E39\u88AB\u4FD8\uFF0C\u4EAE\u5C06\u6240\u83B7\u7F8C\u5175\u53CA\u8F66\u9A6C\u5668\u68B0\uFF0C\u5C3D\u7ED9\u8FD8\u96C5\u4E39\uFF0C\u4FF1\u653E\u56DE\u56FD\u3002\u5F7B\u91CC\u5409\u611F\u8700\u6069\u4E49\uFF0C\u4E0E\u4E4B\u7ED3\u76DF\u3002\u6B63\u53F2\u4E2D\u6CA1\u6709\u5173\u4E8E\u5F7B\u91CC\u5409\u7684\u8BB0\u8F7D\u3002",
  weiguan: "\u536B\u74D8\uFF08220\u5E74\uFF0D291\u5E74\uFF09\uFF0C\u5B57\u4F2F\u7389\u3002\u6CB3\u4E1C\u90E1\u5B89\u9091\u53BF\uFF08\u4ECA\u5C71\u897F\u7701\u590F\u53BF\uFF09\u4EBA\u3002\u4E09\u56FD\u66F9\u9B4F\u540E\u671F\u81F3\u897F\u664B\u521D\u5E74\u91CD\u81E3\u3001\u4E66\u6CD5\u5BB6\uFF0C\u66F9\u9B4F\u5C1A\u4E66\u536B\u89CA\u4E4B\u5B50\u3002\u536B\u74D8\u51FA\u8EAB\u5B98\u5BA6\u4E16\u5BB6\uFF0C\u5E74\u8F7B\u65F6\u4ED5\u5B98\u4E8E\u66F9\u9B4F\uFF0C\u5386\u4EFB\u5C1A\u4E66\u90CE\u3001\u6563\u9A91\u5E38\u4F8D\u3001\u4F8D\u4E2D\u3001\u5EF7\u5C09\u7B49\u804C\u3002\u540E\u4EE5\u9547\u897F\u519B\u53F8\u3001\u76D1\u519B\u8EAB\u4EFD\u53C2\u4E0E\u4F10\u8700\u6218\u4E89\u3002\u8700\u6C49\u4EA1\u540E\uFF0C\u4E0E\u949F\u4F1A\u4E00\u9053\u902E\u6355\u9093\u827E\uFF1B\u949F\u4F1A\u8C0B\u53CD\u65F6\uFF0C\u53C8\u6210\u529F\u5E73\u606F\u53DB\u4E71\uFF0C\u547D\u7530\u7EED\u6740\u9093\u827E\u7236\u5B50\u3002\u56DE\u5E08\u540E\u8F6C\u4EFB\u7763\u5F90\u5DDE\u8BF8\u519B\u4E8B\u3001\u9547\u4E1C\u5C06\u519B\uFF0C\u5C01\u83D1\u9633\u4FAF\u3002\u897F\u664B\u5EFA\u7ACB\u540E\uFF0C\u5386\u4EFB\u9752\u5DDE\u3001\u5E7D\u5DDE\u523A\u53F2\u3001\u5F81\u4E1C\u5927\u5C06\u519B\u7B49\u804C\uFF0C\u6210\u529F\u5316\u89E3\u5317\u65B9\u8FB9\u5883\u5A01\u80C1\uFF0C\u56E0\u529F\u8FDB\u7235\u83D1\u9633\u516C\u3002\u540E\u5165\u671D\u4E3A\u5C1A\u4E66\u4EE4\u3001\u4F8D\u4E2D\uFF0C\u53C8\u5347\u4EFB\u53F8\u7A7A\uFF0C\u9886\u592A\u5B50\u5C11\u5085\u3002\u540E\u900A\u4F4D\uFF0C\u62DC\u592A\u4FDD\u3002\u664B\u60E0\u5E1D\u5373\u4F4D\u540E\uFF0C\u4E0E\u8D3E\u7687\u540E\u5BF9\u7ACB\uFF0C\u7EC8\u5728\u653F\u53D8\u4E2D\u6EE1\u95E8\u9047\u5BB3\uFF0C\u4EAB\u5E74\u4E03\u5341\u4E8C\u5C81\u3002\u536B\u74D8\u5584\u96B6\u4E66\u53CA\u7AE0\u8349\u3002\u4E0D\u4EC5\u517C\u5DE5\u5404\u4F53\uFF0C\u8FD8\u80FD\u5B66\u53E4\u4EBA\u4E4B\u957F\uFF0C\u662F\u9887\u6709\u521B\u610F\u7684\u4E66\u6CD5\u5BB6\u3002\u5510\u671D\u5F20\u6000\u74D8\u300A\u4E66\u65AD\u300B\u4E2D\u8BC4\u5176\u7AE0\u8349\u4E3A\u201C\u795E\u54C1\u201D\u3002",
  zhongyan: " \u949F\u7430 (\uFF1F\u2014\uFF1F\u5E74\uFF09\u988D\u5DDD\u4EBA\uFF0C\u738B\u6D51\u4E4B\u59BB\u3002\u751F\u5352\u5E74\u4E0D\u8BE6\uFF0C\u7EA6\u9B4F\u672B\u664B\u521D\u95F4\u524D\u540E\u5728\u4E16\u3002\u738B\u6D51\u7684\u59BB\u5B50\u949F\u7430\uFF0C\u662F\u988D\u5DDD\u4EBA\uFF0C\u4E3A\u9B4F\u592A\u5085\u949F\u7E47\u7684\u66FE\u5B59\u5973\uFF0C\u7236\u4EB2\u949F\u5FBD\uFF0C\u4E3A\u9EC4\u95E8\u90CE\u3002\u5979\u5E73\u65F6\u5E7F\u6CDB\u9605\u8BFB\u5404\u79CD\u4E66\u7C4D\uFF0C\u56E0\u6B64\u51E0\u5C81\u7684\u65F6\u5019\u5C31\u80FD\u64B0\u5199\u6587\u7AE0\u3002\u5979\u806A\u6167\u5F18\u96C5\uFF0C\u5584\u4E8E\u5578\u548F\uFF0C\u5979\u7684\u793C\u4EEA\u6CD5\u5EA6\uFF0C\u4E3A\u4E2D\u8868\u6240\u63A8\u5D07\uFF0C\u5979\u5199\u6709\u6587\u96C6\u4E94\u5377\u3002",
  yangyan: "\u6768\u8273\uFF08238\u5E74\uFF0D274\u5E748\u670825\u65E5\uFF09\uFF0C\u5B57\u743C\u829D\uFF0C\u5F18\u519C\u90E1\u534E\u9634\u53BF\uFF08\u4ECA\u9655\u897F\u7701\u534E\u9634\u5E02\uFF09\u4EBA\uFF0C\u664B\u6B66\u5E1D\u53F8\u9A6C\u708E\u7B2C\u4E00\u4EFB\u7687\u540E\uFF0C\u66F9\u9B4F\u901A\u4E8B\u90CE\u6768\u70B3\u4E4B\u5973\u3002\u81EA\u5E7C\u7236\u6BCD\u53CC\u4EA1\uFF0C\u4E3A\u8205\u8205\u8D75\u4FCA\u6240\u517B\uFF0C\u8DDF\u968F\u7EE7\u6BCD\u6BB5\u6C0F\u751F\u6D3B\u3002\u806A\u660E\u8D24\u6167\uFF0C\u5584\u4E8E\u4E66\u6CD5\uFF0C\u5929\u751F\u4E3D\u8D28\uFF0C\u5A34\u719F\u5973\u7EA2\uFF0C\u5AC1\u7ED9\u4E86\u4E16\u5B50\u53F8\u9A6C\u708E\u3002\u6CF0\u59CB\u5143\u5E74\uFF08265\u5E74\uFF09\uFF0C\u664B\u6B66\u5E1D\u5373\u4F4D\uFF0C\u5EFA\u7ACB\u897F\u664B\u3002\u6CF0\u59CB\u4E8C\u5E74\uFF08266\u5E74\uFF09\uFF0C\u6768\u8273\u53D7\u518C\u4E3A\u7687\u540E\uFF0C\u6DF1\u5F97\u664B\u6B66\u5E1D\u5BA0\u5E78\uFF0C\u751F\u4E0B\u4E09\u5B50\u4E09\u5973\uFF0C\u5305\u62EC\u664B\u60E0\u5E1D\u53F8\u9A6C\u8877\u3002\u6CF0\u59CB\u5341\u5E74\uFF08274\u5E74\uFF09\uFF0C\u53BB\u4E16\uFF0C\u65F6\u5E74\u4E09\u5341\u4E03\uFF0C\u966A\u846C\u4E8E\u5CFB\u9633\u9675\uFF0C\u8C25\u53F7\u6B66\u5143\u7687\u540E\u3002",
  yangzhi: "\u6768\u82B7\uFF08259\u5E74\uFF0D292\u5E743\u67086\u65E5\uFF09\uFF0C\u5B57\u5B63\u5170\uFF0C\u5C0F\u5B57\u7537\u80E4\uFF0C\u5F18\u519C\u90E1\u534E\u9634\u53BF\uFF08\u4ECA\u9655\u897F\u7701\u534E\u9634\u5E02\uFF09\u4EBA\uFF0C\u664B\u6B66\u5E1D\u53F8\u9A6C\u708E\u7B2C\u4E8C\u4EFB\u7687\u540E\uFF0C\u4E1C\u6C49\u592A\u5C09\u6768\u9707\u5E7C\u5B50\u6768\u5949\u540E\u88D4\uFF0C\u4E1C\u6C49\u672B\u5E74\u4E1C\u83B1\u592A\u5B88\u3001\u84E9\u4EAD\u4FAF\u6768\u4F17\u66FE\u5B59\u5973\uFF0C\u897F\u664B\u592A\u5085\u6768\u9A8F\u4E0E\u5AE1\u59BB\u5E9E\u6C0F\u4E4B\u5973\uFF0C\u6B66\u5143\u7687\u540E\u6768\u8273\u5802\u59B9\u3002\u54B8\u5B81\u4E8C\u5E74\uFF08276\u5E74\uFF09\uFF0C\u7ACB\u4E3A\u7687\u540E\uFF0C\u53F2\u79F0\u201C\u5A49\u5AD5\u6709\u5987\u5FB7\uFF0C \u7F8E\u6620\u6912\u623F\u201D\uFF0C\u5F97\u5BA0\u4E8E\u664B\u6B66\u5E1D\u3002\u751F\u6E24\u6D77\u6B87\u738B\uFF0C\u65E9\u85A8\uFF0C\u4E4B\u540E\u518D\u65E0\u751F\u80B2\u3002\u5176\u7236\u6768\u9A8F\u64C5\u6743\u5F15\u8D77\u7687\u540E\u8D3E\u5357\u98CE\u5FCC\u6068\uFF0C\u8D3E\u5357\u98CE\u8054\u7EDC\u6C5D\u5357\u738B\u53F8\u9A6C\u4EAE\u3001\u695A\u738B\u53F8\u9A6C\u73AE\u53D1\u52A8\u653F\u53D8\uFF0C\u6740\u6B7B\u6768\u9A8F\uFF0C\u5E76\u5506\u4F7F\u5927\u81E3\u4E0A\u4E66\u72B6\u544A\u6768\u82B7\u8C0B\u53CD\uFF0C\u8BA9\u664B\u60E0\u5E1D\u53F8\u9A6C\u8877\u5C06\u5176\u8D2C\u4E3A\u5EB6\u4EBA\uFF0C\u62BC\u5230\u91D1\u5889\u57CE\u5C45\u4F4F\u3002\u5143\u5EB7\u4E8C\u5E74\uFF08292\u5E74\uFF09\uFF0C\u6768\u82B7\u51BB\u997F\u800C\u6B7B\uFF0C\u8C25\u53F7\u6B66\u60BC\u7687\u540E\u3002",
  xinchang: "\u8F9B\u655E\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u5B57\u6CF0\u96CD\uFF0C\u9647\u897F\u4EBA\u6C0F\uFF0C\u662F\u66F9\u9B4F\u65F6\u4EE3\u5B98\u5458\u3002\u536B\u5C09\u8F9B\u6BD7\u4E4B\u5B50\uFF0C\u8F9B\u5BAA\u82F1\u4E4B\u5F1F\u3002",
  xuangongzhu: "\u9AD8\u9675\u5BA3\u516C\u4E3B\uFF08\uFF1F\u2014\uFF1F\uFF09\u53F8\u9A6C\u6C0F\uFF0C\u664B\u5BA3\u5E1D\u53F8\u9A6C\u61FF\u7B2C\u4E8C\u5973\u3002\u53F8\u9A6C\u6C0F\u4E0B\u5AC1\u675C\u9884\u3002\u5176\u4F84\u53F8\u9A6C\u708E\u767B\u57FA\u65F6\uFF0C\u53F8\u9A6C\u6C0F\u5DF2\u7ECF\u53BB\u4E16\u3002\u6CF0\u59CB\u5E74\u95F4\uFF08265\u5E74\u2014274\u5E74\uFF09\u8FFD\u8D60\u9AD8\u9675\u516C\u4E3B\u3002",
  jin_guohuai: "\u90ED\u69D0\uFF08237\u5E74-296\u5E74\uFF09\uFF0C\u5B57\u5A9B\u97F6\uFF0C\u592A\u539F\u9633\u66F2\uFF08\u4ECA\u5C71\u897F\u592A\u539F\uFF09\u4EBA\uFF0C\u9B4F\u664B\u6743\u81E3\u8D3E\u5145\u7684\u59BB\u5B50\u3002\u7236\u4EB2\u662F\u66F9\u9B4F\u57CE\u9633\u90E1\u592A\u5B88\u90ED\u914D\uFF0C\u4F2F\u7236\u662F\u66F9\u9B4F\u540D\u5C06\u90ED\u6DEE\u3002\u51FA\u8EAB\u592A\u539F\u90ED\u6C0F\u3002\u4E8C\u5341\u4E00\u5C81\u65F6\uFF0C\u5AC1\u8D3E\u5145\u4F5C\u7EE7\u5BA4\uFF0C\u751F\u4E8C\u5973\u4E8C\u5B50\uFF0C\u957F\u5973\u8D3E\u5357\u98CE\uFF0C\u6B21\u5973\u8D3E\u5348\uFF0C\u4E00\u5B50\u8D3E\u9ECE\u6C11\u3002\u8D3E\u5357\u98CE\u662F\u897F\u664B\u60E0\u5E1D\u53F8\u9A6C\u8877\u7687\u540E\uFF0C\u5E72\u9884\u56FD\u653F\uFF0C\u4E13\u6743\u8BEF\u56FD\uFF0C\u76F4\u63A5\u5BFC\u81F4\u201C\u516B\u738B\u4E4B\u4E71\u201D\u548C\u897F\u664B\u4EA1\u56FD\u3002",
  wangxiang: "\u738B\u7965\uFF08184\u5E74\uFF0C\u4E00\u4F5C180\u5E74\uFF0D268\u5E744\u670830\u65E5\uFF09\uFF0C\u5B57\u4F11\u5FB5\u3002\u7405\u90AA\u4E34\u6C82\uFF08\u4ECA\u5C71\u4E1C\u7701\u4E34\u6C82\u5E02\u897F\u5B5D\u53CB\u6751\uFF09\u4EBA\u3002\u4E09\u56FD\u66F9\u9B4F\u53CA\u897F\u664B\u65F6\u5927\u81E3\u3002\u738B\u7965\u4E8E\u4E1C\u6C49\u672B\u9690\u5C45\u4E8C\u5341\u5E74\uFF0C\u5728\u66F9\u9B4F\uFF0C\u5148\u540E\u4EFB\u53BF\u4EE4\u3001\u5927\u53F8\u519C\u3001\u53F8\u7A7A\u3001\u592A\u5C09\u7B49\u804C\uFF0C\u5C01\u7235\u7762\u9675\u4FAF\u3002\u897F\u664B\u5EFA\u7ACB\uFF0C\u62DC\u592A\u4FDD\uFF0C\u8FDB\u5C01\u7762\u9675\u516C\u3002\u6CF0\u59CB\u56DB\u5E74\u56DB\u6708\u620A\u620C\u65E5\uFF08268\u5E744\u670830\u65E5\uFF09\u53BB\u4E16\uFF0C\u5E74\u516B\u5341\u4E94\uFF08\u4E00\u4F5C\u516B\u5341\u4E5D\uFF09\uFF0C\u8C25\u53F7\u201C\u5143\u201D\u3002\u6709\u300A\u8BAD\u5B50\u5B59\u9057\u4EE4\u300B\u4E00\u6587\u4F20\u4E16\u3002\u738B\u7965\u4F8D\u5949\u540E\u6BCD\u6731\u6C0F\u6781\u5B5D\uFF0C\u4E3A\u4F20\u7EDF\u6587\u5316\u4E2D\u4E8C\u5341\u56DB\u5B5D\u4E4B\u4E00\u201C\u5367\u51B0\u6C42\u9CA4\u201D\u7684\u4E3B\u4EBA\u7FC1\u3002",
  chengjichengcui: "\u6210\u5005\u3001\u6210\u6D4E\uFF08\uFF1F\uFF5E260\u5E746\u670821\u65E5\uFF09\uFF0C\u626C\u5DDE\u4E39\u9633\uFF08\u4ECA\u5B89\u5FBD\u7701\u5BA3\u57CE\u5E02\uFF09\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u66F9\u9B4F\u5C06\u9886\u3002\u4F9D\u9644\u4E8E\u53F8\u9A6C\u6C0F\u5BB6\u65CF\uFF0C\u5F97\u5230\u53F8\u9A6C\u662D\u7684\u5FC3\u8179\u8D3E\u5145\u6307\u4F7F\uFF0C\u523A\u6B7B\u9B4F\u5E1D\u66F9\u9AE6\u3002\u53F8\u9A6C\u662D\u4E3A\u5E73\u606F\u4F17\u6012\uFF0C\u5C06\u6210\u5005\u3001\u6210\u6D4E\u5144\u5F1F\u4E8C\u4EBA\u6740\u6B7B\u3002\u636E\u300A\u9B4F\u6C0F\u6625\u79CB\u300B\u8BB0\u8F7D\uFF0C\u6210\u6D4E\u5144\u5F1F\u4E0D\u670D\u7F6A\uFF0C\u5149\u7740\u8EAB\u5B50\u8DD1\u5230\u5C4B\u9876\uFF0C\u5927\u9A82\u53F8\u9A6C\u662D\uFF0C\u88AB\u519B\u58EB\u4ECE\u4E0B\u4E71\u7BAD\u5C04\u6740\u3002"
};
const characterFilters = {};
const dynamicTranslates = {};
const perfectPairs = {};
const voices = {
  "#oltousui1": "\u533A\u533A\u9EC4\u53E3\u5B7A\u5E1D\uFF0C\u80FD\u6709\u4F55\u4F5C\u4E3A\uFF1F",
  "#oltousui2": "\u6614\u5E74\u6C99\u573A\u8339\u8840\uFF0C\u4ECA\u6B32\u996E\u5E1D\u8840\uFF01",
  "#olchuming1": "\u660E\u516C\u4E3A\u4F55\u5982\u6B64\u5F85\u6211\u5144\u5F1F\uFF1F",
  "#olchuming2": "\u6816\u4F73\u6728\u4E4B\u826F\u79BD\uFF0C\u5176\u9E23\u4EA6\u54C0\u4E4E\uFF1F",
  "#chengjichengcui:die": "\u4ECA\u4E3A\u8D3C\u5B50\u8D3E\u5145\u6240\u5BB3\uFF01",
  "#bingxin1": "\u601D\u9E1F\u9EC4\u96C0\u81F3\uFF0C\u5367\u51B0\u9C7C\u81EA\u8DC3\u3002",
  "#bingxin2": "\u591C\u9759\u5411\u5BD2\u6708\uFF0C\u5367\u51B0\u6C42\u9CA4\u9C7C\u3002",
  "#wangxiang:die": "\u592B\u751F\u4E4B\u6709\u6B7B\uFF0C\u81EA\u7136\u4E4B\u7406\u4E5F\u2026\u2026",
  "#xiongshu1": "\u6000\u5FD7\u62E5\u6743\uFF0C\u8C01\u6562\u4E0D\u670D\uFF1F",
  "#xiongshu2": "\u5929\u4E0B\u51F6\u51F6\uFF0C\u7531\u6211\u4E00\u4EBA\u3002",
  "#jianhui1": "\u4E00\u7BAD\u4E4B\u4EC7\uFF0C\u5341\u5E74\u4E0D\u5FD8\uFF01",
  "#jianhui2": "\u6B64\u4EC7\u4E0D\u62A5\uFF0C\u6028\u6068\u96BE\u6D88\uFF01",
  "#jin_jiachong:die": "\u4EFB\u5143\u8912\uFF0C\u543E\u4E0E\u6C5D\u52BF\u4E0D\u4E24\u7ACB\uFF01",
  "#gaoling1": "\u5929\u5BB6\u8D35\u80C4\uFF0C\u798F\u6CFD\u56DB\u6D77\u3002",
  "#gaoling2": "\u5BA3\u738B\u4E4B\u5973\uFF0C\u6069\u60E0\u516B\u65B9\u3002",
  "#qimei1": "\u8F85\u8F66\u76F8\u4F9D\uFF0C\u6BD4\u7FFC\u53CC\u98DE\u3002",
  "#qimei2": "\u60C5\u6295\u610F\u5408\uFF0C\u76F8\u6FE1\u4EE5\u6CAB\u3002",
  "#ybzhuiji1": "\u4E0D\u8FC7\u662F\u4E9B\u5FAE\u4EE3\u4EF7\u7F62\u4E86\u3002",
  "#ybzhuiji2": "\u54FC\uFF0C\u4EE5\u4E3A\u8FD9\u5C31\u80FD\u96BE\u5012\u6211\u5417\uFF1F",
  "#xuangongzhu:die": "\u5143\u51EF\uFF0C\u6211\u53BB\u4E5F\u2026\u2026",
  "#canmou1": "\u5162\u5162\u4E1A\u4E1A\uFF0C\u7AED\u5FC3\u7B79\u5212\u3002",
  "#canmou2": "\u6B32\u8BBE\u6B64\u6CD5\uFF0C\u8BA1\u8C0B\u4E8C\u4EBA\u3002",
  "#congjian1": "\u4E3A\u4EBA\u81E3\u5C5E\uFF0C\u5B89\u53EF\u4E0D\u968F\uFF1F",
  "#congjian2": "\u4E3B\u516C\u6709\u96BE\uFF0C\u543E\u5F53\u4ECE\u4E4B\u3002",
  "#xinchang:die": "\u5BAA\u82F1\uFF0C\u6551\u6211\uFF01",
  "#wanyi1": "\u5929\u6027\u5A49\u5AD5\uFF0C\u6613\u4EE5\u9053\u5FA1\u3002",
  "#wanyi2": "\u5A49\u5AD5\u5229\u73CD\uFF0C\u4E3A\u540E\u6538\u884C\u3002",
  "#maihuo1": "\u7978\u6839\u672A\u51B3\uFF0C\u8F6C\u800C\u6ECB\u8513\u3002",
  "#maihuo2": "\u65E0\u5FB7\u4E4B\u4EB2\uFF0C\u7EC8\u4E3A\u7978\u6839\u3002",
  "#yangzhi:die": "\u8D3E\u6C0F\u2026\u2026\u6784\u9677\u2026\u2026",
  "#xuanbei1": "\u535A\u9009\u826F\u5BB6\uFF0C\u4EE5\u5145\u540E\u5BAB\u3002",
  "#xuanbei2": "\u975E\u826F\u5BB6\uFF0C\u4E0D\u53EF\u9009\u4E5F\u3002",
  "#xianwan1": "\u5A49\u800C\u4ECE\u7269\uFF0C\u4E0D\u7ADE\u4E0D\u4E89\u3002",
  "#xianwan2": "\u5A34\u5A49\u606D\u8C28\uFF0C\u91CD\u8D24\u52A0\u793C\u3002",
  "#yangyan:die": "\u4E00\u65E6\u6B82\u635F\uFF0C\u75DB\u60BC\u4F24\u6000\u2026\u2026",
  "#caozhao1": "\u8349\u8BCF\u6240\u5BA3\uFF0C\u5BC6\u52FF\u4ECE\u4E8B\u3002",
  "#caozhao2": "\u60E9\u6076\u626C\u529F\uFF0C\u56DB\u65B9\u4E4B\u7EB2\u3002",
  "#olxibing1": "\u8BB2\u4FE1\u4FEE\u7766\uFF0C\u606F\u5175\u4E0D\u529F\u3002",
  "#olxibing2": "\u5929\u65F6\u672A\u81F3\uFF0C\u5468\u6B66\u8FD8\u5E08\u3002",
  "#ol_huaxin:die": "\u6B7B\u56FD\uFF0C\u751A\u65E0\u8C13\u4E5F\uFF01",
  "#bolan1": "\u535A\u89C8\u7FA4\u4E66\uFF0C\u878D\u4F1A\u8D2F\u901A\u3002",
  "#bolan2": "\u535A\u89C8\u4E8E\u6587\uFF0C\u7EA6\u4E4B\u4EE5\u793C\u3002",
  "#yifa1": "\u4EEA\u6CD5\u4E0D\u660E\uFF0C\u5219\u5B9E\u4E0D\u79F0\u540D\u3002",
  "#yifa2": "\u4EEA\u6CD5\u660E\u6670\uFF0C\u5219\u957F\u6CBB\u4E45\u5B89\u3002",
  "#zhongyan:die": "\u55DF\u5C14\u59DC\u4EFB\uFF0C\u9088\u4E0D\u6211\u7559\u2026\u2026",
  "#zhongyun1": "\u79C9\u516C\u884C\u4E8B\uFF0C\u65E0\u6240\u4EB2\u758F\u3002",
  "#zhongyun2": "\u660E\u6670\u6CD5\u7406\uFF0C\u901A\u6653\u4EBA\u60C5\u3002",
  "#shenpin1": "\u8003\u5176\u9057\u6CD5\uFF0C\u8083\u82E5\u795E\u660E\u3002",
  "#shenpin2": "\u6C14\u97F5\u751F\u52A8\uFF0C\u51FA\u4E8E\u5929\u6210\u3002",
  "#weiguan:die": "\u8F9E\u8363\u5584\u7EC8\uFF0C\u4E0D\u53EF\u6C42\u2026\u2026",
  "#chexuan1": "\u5175\u8F66\u75BE\u52A8\uFF0C\u4EE5\u60AC\u654C\u9996\uFF01",
  "#chexuan2": "\u5C42\u5C42\u5E03\u8BBE\uFF0C\u4EE5\u591A\u80DC\u5F3A\uFF01",
  "#cheliji:die": "\u5143\u6C14\u5DF2\u4F24\uFF0C\u4E0D\u5982\u5F52\u53BB\u2026\u2026",
  "#caiwang1": "\u624D\u6C14\u4E0D\u4FD7\uFF0C\u58F0\u671B\u56DB\u6D77\u3002",
  "#caiwang2": "\u7EE5\u6000\u4E4B\u7B56\uFF0C\u76D1\u5B88\u90BA\u57CE\u3002",
  "#naxiang1": "\u5949\u547D\u4F10\u5434\uFF0C\u5F97\u80DC\u7EB3\u964D\u3002",
  "#naxiang2": "\u8FDB\u519B\u903C\u6C5F\uFF0C\u9707\u6151\u5434\u8D3C\u3002",
  "#simazhou:die": "\u6069\u8D50\u91CD\u7269\uFF0C\u75C5\u8EAB\u96BE\u6D88\u53D7\u2026\u2026",
  "#qiaoyan1": "\u6B64\u4E8B\u4E0D\u5B9C\u8FDF\uFF0C\u5728\u4E8E\u901F\u51B3\u3002",
  "#qiaoyan2": "\u516C\u82E5\u5230\u5F7C\uFF0C\u8D35\u4E0D\u53EF\u8A00\u3002",
  "#xianzhu1": "\u9988\u73E0\u4E4B\u6069\uFF0C\u671B\u5C06\u519B\u83AB\u5FD8\u3002",
  "#xianzhu2": "\u613F\u4EE5\u73E0\u4E3A\u793C\uFF0C\u4E0E\u537F\u4EA4\u597D\uFF0C\u800C\u4F11\u5200\u5175\u3002",
  "#ol_lisu:die": "\u5FD8\u6069\u8D1F\u4E49\u4E4B\u5F92\uFF01",
  "#huirong1": "\u7EA2\u5C18\u6D17\u7EC3\uFF0C\u6167\u5BB9\u4E0D\u6539\u3002",
  "#huirong2": "\u82B1\u8C8C\u6613\u6539\uFF0C\u798F\u60E0\u957F\u5B58\u3002",
  "#ciwei1": "\u4E43\u5BB6\u4E43\u90A6\uFF0C\u662F\u5219\u662F\u6548\u3002",
  "#ciwei2": "\u5176\u6148\u6709\u5A01\uFF0C\u4E0D\u8212\u4E0D\u66B4\u3002",
  "#caiyuan1": "\u67F3\u7D6E\u8F7B\u821E\uFF0C\u64B7\u82B3\u8D4B\u8BD7\u3002",
  "#caiyuan2": "\u79C0\u5A9B\u624D\u5FB7\uFF0C\u77E5\u4E66\u8FBE\u7406\u3002",
  "#jin_yanghuiyu:die": "\u97F6\u534E\u6613\u8001\uFF0C\u4F73\u5BB9\u4E0D\u518D\u2026\u2026",
  "#zhuosheng1": "\u624D\u7ECF\u4E16\u52A1\uFF0C\u5E72\u7528\u4E4B\u7EE9\u3002",
  "#zhuosheng2": "\u5668\u91CF\u4E4B\u8FDC\uFF0C\u5F53\u81F3\u516C\u8F85\u3002",
  "#shibao:die": "\u5BD2\u95E8\u51FA\u8EAB\uFF0C\u96BE\u4EE5\u64E2\u5347\u2026\u2026",
  "#huishi1": "\u4F60\u7684\u60F3\u6CD5\uFF0C\u6211\u5DF2\u77E5\u6653\u3002",
  "#huishi2": "\u59BE\u8EAB\u6167\u773C\uFF0C\u5DF2\u770B\u900F\u592A\u591A\u3002",
  "#qingleng1": "\u51B7\u51B7\u6E05\u6E05\uFF0C\u5BC2\u843D\u6C89\u6C89\u3002",
  "#qingleng2": "\u51B7\u6708\u846C\u60C5\uFF0C\u6DF1\u96EA\u57CB\u4F24\u3002",
  "#xuanmu1": "\u56DB\u95E8\u7A46\u7A46\uFF0C\u516B\u9762\u83B9\u6F88\u3002",
  "#xuanmu2": "\u5929\u8272\u6F84\u7A46\uFF0C\u5FC3\u660E\u6E05\u9759\u3002",
  "#jin_zhangchunhua:die": "\u51B7\u7738\u6B8B\u60C5\uFF0C\u5B64\u82E6\u4E3A\u4E00\u4EBA\u2026\u2026",
  "#buchen1": "\u879F\u86C9\u4E4B\u5149\uFF0C\u5B89\u6562\u540C\u65E5\u6708\u4E89\u8F89\uFF1F",
  "#buchen2": "\u5DCD\u5DCD\u9690\u5E1D\uFF0C\u5C82\u53EF\u4E3A\u81E3\uFF1F",
  "#smyyingshi1": "\u9E70\u626C\u5343\u91CC\uFF0C\u660E\u5BDF\u79CB\u6BEB\u3002",
  "#smyyingshi2": "\u9E22\u98DE\u623E\u5929\uFF0C\u76EE\u5165\u767E\u5DDD\u3002",
  "#xiongzhi1": "\u70C8\u58EB\u96C4\u5FC3\uFF0C\u5FD7\u5B58\u9AD8\u8FDC\u3002",
  "#xiongzhi2": "\u4E71\u4E16\u4E4B\u4E2D\uFF0C\u552F\u6211\u53F8\u9A6C\uFF01",
  "#quanbian1": "\u7B79\u6743\u8C0B\u53D8\uFF0C\u6B65\u6B65\u4E3A\u8425\u3002",
  "#quanbian2": "\u968F\u673A\u5E94\u53D8\uFF0C\u8C0B\u56FD\u7A83\u6743\u3002",
  "#jin_simayi:die": "\u864E\u5165\u9AB7\u51A2\uFF0C\u53F8\u9A6C\u96BE\u5174\u2026\u2026",
  "#shiren1": "\u5BA0\u8FC7\u5FC5\u4E71\uFF0C\u4E0D\u53EF\u5927\u4EFB\u3002",
  "#shiren2": "\u5F00\u5377\u6709\u76CA\uFF0C\u8BC6\u4EBA\u6709\u6CD5\u3002",
  "#yanxi1": "\u5BB4\u4F1A\u5B09\u8DA3\uFF0C\u5176\u4E50\u878D\u878D\u3002",
  "#yanxi2": "\u5BB4\u4E2D\u8DA3\u73A9\uFF0C\u5F97\u9047\u77E5\u5DF1\u3002",
  "#jin_wangyuanji:die": "\u7956\u7236\u5DF2\u901D\uFF0C\u54C0\u51C4\u60B2\u621A\u2026\u2026",
  "#tuishi1": "\u6B64\u50DA\u6000\u5F02\uFF0C\u53EC\u6C5D\u8BA8\u8D3C\u3002",
  "#tuishi2": "\u63A8\u4EE4\u65E2\u51FA\uFF0C\u7109\u6562\u4E0D\u4ECE\uFF1F",
  "#choufa1": "\u79E3\u9A6C\u5389\u5175\uFF0C\u7B79\u4F10\u4E0D\u81E3\uFF01",
  "#choufa2": "\u6795\u6208\u5F85\u65E6\uFF0C\u79E3\u9A6C\u5F81\u5E73\u3002",
  "#zhaoran1": "\u884C\u662D\u7136\u4E8E\u4E16\uFF0C\u8D66\u4F17\u8D3C\u4EE5\u5A01\u3002",
  "#zhaoran2": "\u543E\u4E4B\u5FC3\u601D\uFF0C\u8DEF\u4EBA\u7686\u77E5\u3002",
  "#chengwu1": "\u4EE4\u884C\u7981\u6B62\uFF0C\u653F\u901A\u65E0\u865E\u3002",
  "#chengwu2": "\u4E0A\u4E0B\u4E00\u4F53\uFF0C\u5927\u4E1A\u53EF\u7B79\u3002",
  "#jin_simazhao:die": "\u53F8\u9A6C\u4E09\u4EE3\uFF0C\u4E00\u68A6\u6210\u7A7A\u2026\u2026",
  "#baoqie1": "\u5B9D\u7BA7\u85CF\u73BA\uFF0C\u65F6\u5C40\u53D8\u52A8\u3002",
  "#baoqie2": "\u66F9\u4EA1\u5B9D\u7BA7\uFF0C\u5C3D\u9732\u950B\u8292\u3002",
  "#jyishi1": "\u5BB6\u5EAD\u548C\u987A\uFF0C\u592B\u59BB\u548C\u7766\u3002",
  "#jyishi2": "\u4E4B\u5B50\u4E8E\u5F52\uFF0C\u5B9C\u5176\u5BA4\u5BB6\u3002",
  "#shiduo1": "\u9274\u8BC6\u5F97\u4F53\uFF0C\u6C14\u5EA6\u96C5\u6DB5\u3002",
  "#shiduo2": "\u5BBD\u5BB9\u4F53\u8C05\uFF0C\u5BBD\u4EBA\u76CA\u5DF1\u3002",
  "#jin_xiahouhui:die": "\u592B\u541B\uFF0C\u4F60\u600E\u4E48\u5BF9\u6211\u5982\u6B64\u72E0\u5FC3\u2026\u2026",
  "#taoyin1": "\u53F8\u9A6C\u6C0F\u5584\u8C0B\u3001\u5584\u5FCD\uFF0C\u5584\u7F6E\u6C5D\u4E8E\u7EDD\u5883\uFF01",
  "#taoyin2": "\u9690\u5FCD\u6570\u8F7D\uFF0C\u4EA6\u4E0D\u5760\u9752\u4E91\u4E4B\u5FD7\uFF01",
  "#yimie1": "\u6C5D\u5927\u9006\u4E0D\u9053\uFF0C\u5F53\u6B7B\u65E0\u8D66\uFF01",
  "#yimie2": "\u65A9\u8349\u9664\u6839\uFF0C\u706D\u5176\u9000\u8DEF\uFF01",
  "#ruilve1": "\u53F8\u9A6C\u5F53\u5174\uFF0C\u5176\u5174\u5728\u543E\u3002",
  "#ruilve2": "\u543E\u627F\u7236\u5FD7\uFF0C\u6545\u77E5\u519B\u4E8B\u3001\u901A\u8C0B\u7565\u3002",
  "#tairan1": "\u64BC\u5C71\u6613\uFF0C\u64BC\u6211\u53F8\u9A6C\u6C0F\u96BE\u3002",
  "#tairan2": "\u4E91\u5377\u4E91\u8212\uFF0C\u5904\u4E4B\u6CF0\u7136\u3002",
  "#jin_simashi:die": "\u5B50\u4E0A\uFF0C\u8FD9\u662F\u4E3A\u5144\u7ED9\u4F60\u6253\u4E0B\u7684\u6C5F\u5C71\u2026\u2026",
  "#xijue1": "\u627F\u7235\u4E8E\u7236\uFF0C\u5B89\u80FD\u8FB1\u4E4B\uFF01",
  "#xijue2": "\u864E\u7236\u5B89\u6709\u72AC\u5B50\u4E4E\uFF1F",
  "#zhanghuyuechen:die": "\u513F\u6709\u8FB1\u2026\u2026\u7236\u4EB2\u5A01\u540D\u2026\u2026",
  "#sanchen1": "\u9648\u4E66\u5F3C\u56FD\uFF0C\u5F53\u4E00\u800C\u518D\u3001\u518D\u800C\u4E09\u3002",
  "#sanchen2": "\u52D8\u9664\u5F3C\u4E8B\uFF0C\u4E09\u9648\u800C\u5C31\u3002",
  "#zhaotao1": "\u5949\u8BCF\u4F10\u5434\uFF0C\u5B9A\u9F0E\u4E1C\u5357\uFF01",
  "#zhaotao2": "\u4E09\u9648\u65B9\u5F97\u8BCF\uFF0C\u4E00\u80A1\u4E0B\u5B59\u5434\uFF01",
  "#duyu:die": "\u91D1\u74EF\u5C1A\u7F3A\uFF0C\u6B7B\u96BE\u7791\u76EE\u2026\u2026",
  "#xijue_tuxi1": "\u52A8\u5982\u9739\u96F3\uFF0C\u5A01\u9707\u5BB5\u5C0F\uFF01",
  "#xijue_tuxi2": "\u884C\u7565\u5982\u98CE\uFF0C\u6467\u67AF\u62C9\u673D\uFF01",
  "#xijue_xiaoguo1": "\u5927\u4E08\u592B\u751F\u4E8E\u4E16\uFF0C\u5F53\u6C99\u573A\u6548\u5FE0\uFF01",
  "#xijue_xiaoguo2": "\u9A81\u52C7\u5584\u6218\uFF0C\u521A\u6BC5\u679C\u65AD\uFF01",
  "#pozhu1": "\u653B\u5176\u4E0D\u5907\uFF0C\u6467\u67AF\u62C9\u673D\uFF01",
  "#pozhu2": "\u52BF\u5982\u7834\u7AF9\uFF0C\u94C1\u9501\u6A2A\u6C5F\u4EA6\u96BE\u6321\uFF01"
};
const characterSort = {
  yingbian_pack1: ["jin_simayi", "jin_zhangchunhua", "ol_lisu", "simazhou", "cheliji", "ol_huaxin"],
  yingbian_pack2: ["jin_simashi", "jin_xiahouhui", "zhanghuyuechen", "shibao", "jin_yanghuiyu", "chengjichengcui"],
  yingbian_pack3: ["jin_simazhao", "jin_wangyuanji", "duyu", "weiguan", "xuangongzhu"],
  yingbian_pack4: ["zhongyan", "xinchang", "jin_jiachong", "wangxiang"],
  yingbian_pack5: ["yangyan", "yangzhi"]
};
const characterSortTranslate = {
  yingbian_pack1: "\u6587\u5FB7\u6B66\u5907\xB7\u7406",
  yingbian_pack2: "\u6587\u5FB7\u6B66\u5907\xB7\u5907",
  yingbian_pack3: "\u6587\u5FB7\u6B66\u5907\xB7\u679C",
  yingbian_pack4: "\u6587\u5FB7\u6B66\u5907\xB7\u6212",
  yingbian_pack5: "\u6587\u5FB7\u6B66\u5907\xB7\u7EA6"
};
game.import("character", function() {
  return {
    name: "yingbian",
    connect: true,
    character: { ...characters },
    characterSort: {
      yingbian: characterSort
    },
    characterFilter: { ...characterFilters },
    characterTitle: { ...characterTitles },
    dynamicTranslate: { ...dynamicTranslates },
    characterIntro: { ...characterIntro },
    card: { ...cards },
    skill: { ...skills },
    perfectPair: { ...perfectPairs },
    translate: { ...translates, ...voices, ...characterSortTranslate },
    pinyins: { ...pinyins }
  };
});
