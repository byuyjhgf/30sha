import { lib, ui, _status, get, game } from "noname";
const characters = {
  shen_lusu: {
    sex: "male",
    group: "shen",
    hp: 3,
    skills: ["tamo", "dingzhou", "zhimeng"],
    groupInGuozhan: "wu"
  },
  shen_huatuo: {
    sex: "male",
    group: "shen",
    hp: 3,
    skills: ["wuling", "youyi"],
    groupInGuozhan: "qun"
  },
  shen_sunce: {
    sex: "male",
    group: "shen",
    hp: 1,
    maxHp: 6,
    skills: ["yingba", "scfuhai", "pinghe"],
    groupInGuozhan: "wu"
  },
  shen_taishici: {
    sex: "male",
    group: "shen",
    hp: 4,
    skills: ["dulie", "tspowei"],
    groupInGuozhan: "wu",
    names: "\u592A\u53F2|\u6148"
  },
  shen_xunyu: {
    sex: "male",
    group: "shen",
    hp: 3,
    skills: ["tianzuo", "lingce", "dinghan"],
    groupInGuozhan: "wei",
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  },
  shen_guojia: {
    sex: "male",
    group: "shen",
    hp: 3,
    skills: ["reshuishi", "stianyi", "resghuishi"],
    groupInGuozhan: "wei"
  },
  mb_shen_machao: {
    sex: "male",
    group: "shen",
    hp: 4,
    skills: ["yuli", "tingwei", "jimie"]
  },
  mb_shen_jiangwei: {
    sex: "male",
    group: "shen",
    hp: 4,
    skills: ["mbtiantao", "mbxinghun", "mbshenpei"]
  },
  liuba: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["duanbi", "tongduo"]
  },
  sp_zhujun: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["xinyangjie", "xinjuxiang", "houfeng"]
  },
  sp_huangfusong: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["spzhengjun", "spshiji", "sptaoluan"],
    names: "\u7687\u752B|\u5D69"
  },
  sp_lvfan: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["mbdiaodu", "mbdiancai", "spyanji"]
  },
  sp_jiangqing: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["spjianyi", "spshangyi"]
  },
  sp_jiangwan: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["spzhenting", "spjincui"]
  },
  sp_zhangchangpu: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["spdifei", "spyanjiao"]
  },
  sp_cuiyan: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["spyajun", "spzundi"]
  },
  sp_huaman: {
    sex: "female",
    group: "shu",
    hp: 4,
    skills: ["spxiangzhen", "spfangzong", "spxizhan"],
    names: "\u5B5F|null"
  },
  sp_gaolan: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["spjungong", "spdengli"]
  },
  sunyi: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["zaoli"]
  },
  sp_wangshuang: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["yiyong", "shanxie"]
  },
  sp_zongyu: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["zhibian", "yuyan"]
  },
  yuanhuan: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["qingjue", "fengjie"]
  },
  sp_chendong: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["spyilie", "spfenming"],
    names: "\u9648|\u6B66-\u8463|\u88AD"
  },
  db_wenyang: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["dbquedi", "dbzhuifeng", "dbchongjian", "dbchoujue"],
    doubleGroup: ["wei", "wu"]
  },
  sp_yanghu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["mingfa", "rongbei"],
    groupBorder: "jin"
  },
  qiaogong: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["yizhu", "luanchou"],
    names: "\u6865|null"
  },
  liuzhang: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["jutu", "yaohu", "rehuaibi"],
    isZhugong: true
  },
  sp_zhangwen: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["gebo", "spsongshu"]
  },
  zhangzhongjing: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["jishi", "xinliaoyi", "binglun"]
  },
  sp_xujing: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["boming", "ejian"]
  },
  sp_huaxin: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["yuanqing", "shuchen"]
  },
  xiangchong: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["guying", "muzhen"]
  },
  caizhenji: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["sheyi", "tianyin"],
    names: "\u8521|null"
  },
  sp_kongrong: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["xinlirang", "xinmingshi"]
  },
  zhouchu: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["xianghai", "rechuhai"]
  },
  wangfuzhaolei: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["xunyi"],
    names: "\u738B|\u752B-\u8D75|\u7D2F"
  },
  wangling: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["xingqi", "xinzifu", "mibei"],
    clans: ["\u592A\u539F\u738B\u6C0F"]
  },
  wujing: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["heji", "liubing"]
  },
  sp_mifuren: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["xinguixiu", "qingyu"],
    names: "\u7CDC|null"
  },
  sp_xinpi: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["spyinju", "spchijie"]
  },
  feiyi: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["mjshengxi", "fyjianyu"]
  },
  sp_bianfuren: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["spwanwei", "spyuejian"],
    names: "\u535E|null"
  },
  sp_duyu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["spwuku", "spsanchen"],
    groupBorder: "jin"
  },
  luotong: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["qinzheng"]
  },
  sp_wangcan: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["spqiai", "spshanxi"]
  },
  sp_chenzhen: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["shameng"]
  },
  sp_sunshao: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["mbdingyi", "mbzuici", "mbfubi"]
  },
  sp_xunchen: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["mjweipo", "mjchenshi", "mjmouzhi"],
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  }
};
const cards = {
  qizhengxiangsheng: {
    enable: true,
    type: "trick",
    fullskin: true,
    derivation: "shen_xunyu",
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const { card, target } = event;
      if (!event.qizheng_name) {
        if (!player.isIn()) {
          return;
        }
        const e1 = 1.5 * get.sgn(get.damageEffect(target, player, target));
        let e2 = 0;
        if (target.countGainableCards(player, "h") > 0 && !target.hasSkillTag("noh")) {
          e2 = -1;
        }
        const es = target.getGainableCards(player, "e");
        if (es.length) {
          let max = 0;
          for (const current of es) {
            max = Math.max(max, get.value(current, target));
          }
          e2 = Math.min(e2, -max / 4);
        }
        let choice = "\u6B63\u5175";
        if (Math.abs(e1 - e2) <= 0.3) {
          choice = Math.random() < 0.5 ? "\u5947\u5175" : "\u6B63\u5175";
        } else if (e1 < e2) {
          choice = "\u5947\u5175";
        }
        const controlResult = await player.chooseControl({
          controls: ["\u5947\u5175", "\u6B63\u5175"],
          prompt: `\u8BF7\u9009\u62E9${get.translation(target)}\u7684\u6807\u8BB0`
        }).set("choice", choice).set("ai", () => _status.event.choice).forResult();
        if (controlResult.control) {
          event.qizheng_name = controlResult.control;
        }
      }
      let responseResult = { bool: false };
      if (!event.directHit) {
        const responseChoice = (() => {
          if (target.hasSkillTag("useShan")) {
            return "shan";
          }
          if (typeof event.qizheng_aibuff === "boolean") {
            const shas = target.getCards("h", "sha");
            const shans = target.getCards("h", "shan");
            if (event.qizheng_aibuff) {
              if (shas.length >= Math.max(1, shans.length)) {
                return "shan";
              }
              if (shans.length > shas.length) {
                return "sha";
              }
              return false;
            }
            if (!shas.length || !shans.length) {
              return false;
            }
          }
          const e1 = 1.5 * get.sgn(get.damageEffect(target, player, target));
          let e2 = 0;
          if (target.countGainableCards(player, "h") > 0 && !target.hasSkillTag("noh")) {
            e2 = -1;
          }
          const es = target.getGainableCards(player, "e");
          if (es.length) {
            let max = 0;
            for (const current of es) {
              max = Math.max(max, get.value(current, target));
            }
            e2 = Math.min(e2, -max / 4);
          }
          if (e1 - e2 >= 0.3) {
            return "shan";
          }
          if (e2 - e1 >= 0.3) {
            return "sha";
          }
          return "all";
        })();
        responseResult = await target.chooseToRespond({
          prompt: "\u8BF7\u6253\u51FA\u4E00\u5F20\u6740\u6216\u95EA\u54CD\u5E94\u5947\u6B63\u76F8\u751F",
          filterCard: (card2) => {
            const name2 = get.name(card2);
            return name2 === "sha" || name2 === "shan";
          },
          ai: (card2) => {
            if (_status.event.choice === "all") {
              const rand = get.rand("qizhengxiangsheng");
              if (rand > 0.5) {
                return 0;
              }
              return 1 + Math.random();
            }
            if (get.name(card2) === _status.event.choice) {
              return get.order(card2);
            }
            return 0;
          }
        }).set("respondTo", [player, card]).set("choice", responseChoice).forResult();
      }
      const name = responseResult.bool ? responseResult.card.name : null;
      const require2 = event.qizheng_name;
      if (require2 === "\u5947\u5175" && name !== "sha") {
        await target.damage();
      } else if (require2 === "\u6B63\u5175" && name !== "shan" && target.countGainableCards(player, "he") > 0) {
        await player.gainPlayerCard({ target, forced: true, position: "he" });
      }
    },
    ai: {
      order: 5,
      tag: {
        damage: 0.6,
        gain: 0.5,
        loseCard: 1,
        respondShan: 1,
        respondSha: 1
      },
      result: {
        target(player, target) {
          const e1 = 1.5 * get.sgn(get.damageEffect(target, player, target));
          let e2 = 0;
          if (target.countGainableCards(player, "h") > 0 && !target.hasSkillTag("noh")) {
            e2 = -1;
          }
          const es = target.getGainableCards(player, "e");
          if (es.length) {
            let max = 0;
            for (const current of es) {
              max = Math.max(max, get.value(current, target));
            }
            e2 = Math.min(e2, -max / 4);
          }
          if (game.hasPlayer((current) => current.hasSkill("tianzuo") && get.attitude(current, player) <= 0)) {
            return Math.max(e1, e2);
          }
          return Math.min(e1, e2);
        }
      }
    }
  },
  binglinchengxiax: {
    enable: true,
    type: "trick",
    derivation: "sp_xunchen",
    fullskin: true,
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const { target } = event;
      if (!player.isIn() || !target.isIn()) {
        return;
      }
      event.showCards = get.cards(4, true);
      await game.cardsGotoOrdering(event.showCards);
      await player.showCards(event.showCards, `${get.translation(player)}\u4F7F\u7528\u4E86\u3010${get.translation(event.card)}\u3011`, true).set("clearArena", false);
      if (player.isIn() && target.isIn() && event.showCards.length) {
        for (const card of event.showCards.slice()) {
          if (get.name(card) === "sha" && player.canUse(card, target, false)) {
            event.showCards.remove(card);
            await player.useCard({ card, targets: [target], addCount: false });
          }
        }
      }
      game.broadcastAll(ui.clear);
      if (event.showCards.length) {
        await game.cardsGotoPile(event.showCards.reverse(), "insert");
      }
    },
    ai: {
      basic: {
        useful: 4,
        value: 3
      },
      order: 4,
      result: {
        target(player, target, card, isLink) {
          if (get.effect(target, { name: "sha" }, player, target) === 0) {
            return 0;
          }
          return -2.5;
        }
      },
      tag: {
        respond: 1,
        respondShan: 1,
        damage: 1
      }
    }
  },
  tiaojiyanmei: {
    enable: true,
    type: "trick",
    derivation: "feiyi",
    fullskin: true,
    filterTarget(card, player, target) {
      const targets = [];
      if (ui.selected.targets.length) {
        targets.addArray(ui.selected.targets);
      }
      const evt = _status.event.getParent("useCard");
      if (evt && evt.card === card) {
        targets.addArray(evt.targets);
      }
      if (targets.length) {
        const hs = target.countCards("h");
        for (const current of targets) {
          if (current.countCards("h") !== hs) {
            return true;
          }
        }
        return false;
      }
      return true;
    },
    recastable: true,
    selectTarget: 2,
    postAi: () => true,
    async contentBefore(event) {
      const { targets } = event;
      if (!targets.length) {
        return;
      }
      const map = {};
      event.getParent().customArgs.default.tiaojiyanmei_map = map;
      let average = 0;
      for (const target of targets) {
        const hs = target.countCards("h");
        map[target.playerid] = hs;
        average += hs;
      }
      map.average = average / targets.length;
    },
    async content(event) {
      const { target } = event;
      const map = event.tiaojiyanmei_map;
      const num1 = map.average;
      let num2 = map[target.playerid];
      if (typeof num2 !== "number") {
        num2 = target.countCards("h");
      }
      if (num2 > num1) {
        target.chooseToDiscard({ position: "he", forced: true });
      } else if (num2 < num1) {
        target.draw();
      }
    },
    async contentAfter(event, trigger, player) {
      const { card, targets } = event;
      if (!player.isIn() || targets.length < 2) {
        return;
      }
      const num = targets[0].countCards("h");
      for (const target2 of targets.slice(1)) {
        if (target2.countCards("h") !== num) {
          return;
        }
      }
      let discardedCards = [];
      game.getGlobalHistory("cardMove", (evt) => {
        if (evt.name === "lose" && evt.type === "discard" && evt.getParent(3).card === card) {
          discardedCards.addArray(evt.cards);
        }
      });
      discardedCards = discardedCards.filterInD("d");
      if (!discardedCards.length) {
        return;
      }
      event.tiaojiyanmei_cards = discardedCards;
      const result2 = await player.chooseTarget({
        prompt: `\u662F\u5426\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97${get.translation(discardedCards)}\uFF1F`,
        ai: (target2) => {
          const evt = _status.event.getParent();
          return get.attitude(evt.player, target2) * get.value(evt.tiaojiyanmei_cards, target2) * (target2.hasSkillTag("nogain") ? 0.1 : 1);
        }
      }).forResult();
      if (!result2.bool) {
        return;
      }
      const target = result2.targets[0];
      player.line(target, "thunder");
      await target.gain({ cards: discardedCards, animate: "gain2" });
    },
    ai: {
      order: 6.1,
      basic: {
        useful: 4,
        value: 3
      },
      result: {
        target(player, target, card, isLink) {
          const targets = [];
          if (ui.selected.targets.length) {
            targets.addArray(ui.selected.targets);
          }
          const evt = _status.event.getParent("useCard");
          if (evt && evt.card === card) {
            targets.addArray(evt.targets);
          }
          if (evt && evt.card === card && evt.customArgs && evt.customArgs.tiaojiyanmei_map) {
            const map = evt.customArgs.tiaojiyanmei_map;
            const num1 = map.average;
            let num2 = map[target.playerid];
            if (typeof num2 !== "number") {
              num2 = target.countCards("h");
            }
            if (num2 > num1) {
              if (target.countCards("e", (card2) => get.value(card2) <= 0)) {
                return 1;
              }
              return -1;
            }
            if (num2 < num1) {
              return 1;
            }
            return 0;
          }
          const cards2 = [card];
          if (card.cards) {
            cards2.addArray(card.cards);
          }
          const fh = (card2) => !cards2.includes(card2);
          if (!targets.length) {
            if (get.attitude(player, target) < 0) {
              if (target.countCards("e", (card2) => get.value(card2, target) <= 0)) {
                return 1;
              }
              if (game.hasPlayer((current) => current.countCards("h", fh) === target.countCards("h", fh) - 2)) {
                return -2;
              }
              if (game.hasPlayer((current) => current.countCards("h", fh) < target.countCards("h", fh))) {
                return -1;
              }
            }
            if (target.countCards("e", (card2) => get.value(card2, target) <= 0) && game.hasPlayer((current) => current.countCards("h", fh) < target.countCards("h", fh))) {
              return 1;
            }
            return 0;
          }
          let average = 0;
          for (const current of targets) {
            average += current.countCards("h", fh);
          }
          let th;
          if (!targets.includes(target)) {
            th = target.countCards("h", fh);
            average += th;
            average /= targets.length + 1;
            if (th === average) {
              return 0;
            }
            if (th < average) {
              return th === average - 1 ? 2 : 1;
            }
            if (th > average) {
              if (target.countCards("e", (card2) => get.value(card2) <= 0)) {
                return 1;
              }
              return -0.5;
            }
            return 0;
          }
          average /= targets.length;
          if (th < average) {
            return 1;
          }
          if (th > average) {
            if (target.countCards("e", (card2) => get.value(card2) <= 0)) {
              return 1;
            }
            return -1;
          }
          return 0;
        }
      }
    }
  }
};
const pinyins = {};
const skills = {
  //孙邵重置
  mbdingyi: {
    audio: "mjdingyi",
    forced: true,
    trigger: {
      player: "enterGame",
      global: "phaseBefore"
    },
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    async content(event, trigger, player) {
      var _a, _b;
      const result2 = await player.chooseButtonTarget({
        createDialog: [
          "\u5B9A\u4EEA\uFF1A\u9009\u62E9\u4E00\u9879\u6548\u679C\u4EE4\u4EFB\u610F\u540D\u89D2\u8272\u83B7\u5F97",
          [
            [
              ["draw", "\u6478\u724C\u9636\u6BB5\u6478\u724C\u6570+1"],
              ["maxhand", "\u624B\u724C\u4E0A\u9650+2"],
              ["attack", "\u653B\u51FB\u8303\u56F4+1"],
              ["dying", "\u8131\u79BB\u6FD2\u6B7B\u72B6\u6001\u65F6\u56DE\u590D1\u70B9\u4F53\u529B"]
            ],
            "textbutton"
          ]
        ],
        forced: true,
        selectTarget: [1, Infinity],
        ai1(button) {
          return button.link == ["draw", "dying"].randomGet();
        },
        ai2(target) {
          return get.attitude(get.player(), target);
        }
      }).forResult();
      if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.targets) == null ? void 0 : _a.length) && ((_b = result2.links) == null ? void 0 : _b.length)) {
        const targets = result2.targets.sortBySeat();
        player.line(targets);
        const link = result2.links[0];
        for (const target of targets) {
          target.addSkill(event.name + "_buff");
          if (!target.storage.mbdingyi_buff) {
            target.storage.mbdingyi_buff = [0, 0, 0, 0];
          }
          const storage = target.storage.mbdingyi_buff;
          switch (link) {
            case "draw":
              storage[0]++;
              break;
            case "maxhand":
              storage[1] += 2;
              break;
            case "attack":
              storage[2]++;
              break;
            case "dying":
              storage[3]++;
              break;
          }
          target.setStorage(event.name + "_buff", storage, true);
        }
      }
    },
    subSkill: {
      buff: {
        charlotte: true,
        forced: true,
        init(player, skill) {
          if (!player.storage[skill]) {
            player.storage[skill] = [0, 0, 0, 0];
          }
        },
        onremove: true,
        intro: {
          markcount: () => 0,
          content(storage, player) {
            storage != null ? storage : storage = [0, 0, 0, 0];
            let str = "\u5B9A\u4EEA\u5DF2\u83B7\u5F97\u6548\u679C\uFF1A";
            if (!storage.some((i) => i > 0)) {
              return "\u5F53\u524D\u65E0\u5B9A\u4EEA\u6548\u679C";
            }
            if (storage[0] > 0) {
              str += `<li>\u6478\u724C\u9636\u6BB5\u6478\u724C\u6570+${storage[0]}`;
            }
            if (storage[1] > 0) {
              str += `<li>\u624B\u724C\u4E0A\u9650+${storage[1]}`;
            }
            if (storage[2] > 0) {
              str += `<li>\u653B\u51FB\u8303\u56F4+${storage[2]}`;
            }
            if (storage[3] > 0) {
              str += `<li>\u8131\u79BB\u6FD2\u6B7B\u72B6\u6001\u65F6\u56DE\u590D+${storage[3]}\u70B9\u4F53\u529B`;
            }
            return str;
          }
        },
        mod: {
          maxHandcard(player, num) {
            var _a, _b;
            (_b = (_a = player.storage).mbdingyi_buff) != null ? _b : _a.mbdingyi_buff = [0, 0, 0, 0];
            return num + player.storage.mbdingyi_buff[1];
          },
          attackRange(player, num) {
            var _a, _b;
            (_b = (_a = player.storage).mbdingyi_buff) != null ? _b : _a.mbdingyi_buff = [0, 0, 0, 0];
            return num + player.storage.mbdingyi_buff[2];
          }
        },
        trigger: { player: ["phaseDrawBegin2", "dyingAfter"] },
        filter(event, player) {
          var _a, _b;
          (_b = (_a = player.storage).mbdingyi_buff) != null ? _b : _a.mbdingyi_buff = [0, 0, 0, 0];
          if (event.name == "phaseDraw") {
            return !event.numFixed && player.storage.mbdingyi_buff[0] > 0;
          }
          return player.storage.mbdingyi_buff[3] > 0 && player.isDamaged();
        },
        async content(event, trigger, player) {
          var _a, _b;
          (_b = (_a = player.storage).mbdingyi) != null ? _b : _a.mbdingyi = [0, 0, 0, 0];
          if (trigger.name == "phaseDraw") {
            trigger.num += player.storage.mbdingyi_buff[0];
          } else {
            await player.recover(player.storage.mbdingyi_buff[3]);
          }
        }
      }
    }
  },
  mbzuici: {
    audio: "zuici",
    usable: 1,
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return game.hasPlayer((current) => {
        var _a, _b;
        return (_b = (_a = current.storage) == null ? void 0 : _a.mbdingyi_buff) == null ? void 0 : _b.some((i) => i > 0);
      });
    },
    async cost(event, trigger, player) {
      var _a, _b;
      const list = get.zhinangs();
      const result2 = await player.chooseButtonTarget({
        createDialog: ["\u4EE4\u4E00\u540D\u6709\u201C\u5B9A\u4EEA\u201D\u6548\u679C\u7684\u89D2\u8272\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u201C\u667A\u56CA\u201D\u724C\u7136\u540E\u79FB\u53BB\u5176\u201C\u5B9A\u4EEA\u201D\u6548\u679C", [list, "vcard"]],
        filterTarget(card, player2, target) {
          var _a2, _b2;
          return (_b2 = (_a2 = target.storage) == null ? void 0 : _a2.mbdingyi_buff) == null ? void 0 : _b2.some((i) => i > 0);
        },
        ai1(button) {
          return 0;
        },
        ai2(target) {
          return get.attitude(get.player(), target);
        }
      }).forResult();
      if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.targets) == null ? void 0 : _a.length) && ((_b = result2.links) == null ? void 0 : _b.length)) {
        event.result = {
          bool: true,
          targets: result2.targets,
          cost_data: result2.links
        };
      }
    },
    async content(event, trigger, player) {
      const {
        targets: [target],
        cost_data: links
      } = event;
      const card = get.cardPile2((card2) => card2.name == links[0][2]);
      if (card) {
        await target.gain({ cards: [card], animate: "gain2" });
      }
      target.removeSkill("mbdingyi_buff");
      player.unmarkAuto(event.name + "_clear", [target]);
    },
    ai: { combo: ["mbdingyi", "mbfubi"] }
  },
  mbfubi: {
    audio: "fubi",
    enable: "phaseUse",
    usable: 1,
    filterTarget: true,
    async content(event, trigger, player) {
      var _a, _b;
      const { target } = event;
      const storage = (_a = target.storage.mbdingyi_buff) != null ? _a : [0, 0, 0, 0];
      const result2 = await player.chooseButton({
        createDialog: [
          `\u8F85\u5F3C\uFF1A\u4EE4${get.translation(target)}\u83B7\u5F97\u4E00\u4E2A\u201C\u5B9A\u4EEA\u201D\u6548\u679C\u6216\u4EE4\u5176\u6240\u6709\u201C\u5B9A\u4EEA\u201D\u6548\u679C\u7FFB\u500D`,
          [
            [
              ["draw", "\u6478\u724C\u9636\u6BB5\u6478\u724C\u6570+1"],
              ["maxhand", "\u624B\u724C\u4E0A\u9650+2"],
              ["attack", "\u653B\u51FB\u8303\u56F4+1"],
              ["dying", "\u8131\u79BB\u6FD2\u6B7B\u72B6\u6001\u65F6\u56DE\u590D1\u70B9\u4F53\u529B"],
              ["double", `\u4EE4${get.translation(target)}\u6240\u6709\u201C\u5B9A\u4EEA\u201D\u6548\u679C\u7FFB\u500D`]
            ],
            "textbutton"
          ]
        ],
        filterButton(button) {
          const { storage: storage2 } = get.event();
          const link = button.link;
          switch (link) {
            case "draw":
              return storage2[0] == 0;
            case "maxhand":
              return storage2[1] == 0;
            case "attack":
              return storage2[2] == 0;
            case "dying":
              return storage2[3] == 0;
            default:
              return storage2.some((i) => i > 0);
          }
        },
        forced: true,
        ai(button) {
          const link = button.link;
          switch (link) {
            case "draw":
              return 10;
            case "maxhand":
              return 8;
            case "attack":
              return 3;
            case "dying":
              return 5;
            default:
              return 2;
          }
        }
      }).set("storage", storage).forResult();
      if ((result2 == null ? void 0 : result2.bool) && ((_b = result2.links) == null ? void 0 : _b.length)) {
        const link = result2.links[0];
        target.addSkill("mbdingyi_buff");
        switch (link) {
          case "draw":
            storage[0]++;
            break;
          case "maxhand":
            storage[1] += 2;
            break;
          case "attack":
            storage[2]++;
            break;
          case "dying":
            storage[3]++;
            break;
          default:
            storage[0] *= 2;
            storage[1] *= 2;
            storage[2] *= 2;
            storage[3] *= 2;
        }
        target.setStorage("mbdingyi_buff", storage, true);
        if (link == "double") {
          game.log(player, "\u4EE4", target, "\u7684\u201C\u5B9A\u4EEA\u201D\u6548\u679C\u7FFB\u500D");
          player.addSkill(event.name + "_clear");
          player.markAuto(event.name + "_clear", [target]);
        }
      }
    },
    ai: {
      order: 5,
      result: {
        player: 1,
        target: 1
      }
    },
    subSkill: {
      clear: {
        charlotte: true,
        silent: true,
        popup: false,
        trigger: { player: "phaseUseBegin" },
        onremove: true,
        async content(event, trigger, player) {
          var _a;
          const targets = player.getStorage(event.name);
          for (const target of targets) {
            const storage = (_a = target.storage.mbdingyi_buff) != null ? _a : [0, 0, 0, 0];
            if (storage.some((i) => i > 1)) {
              for (let i = 0; i < 4; i++) {
                if (storage[i] > 1) {
                  const num = Math.ceil(storage[i] / 2);
                  storage[i] -= num;
                }
              }
              target.setStorage("mbdingyi_buff", storage, true);
            }
          }
          player.removeSkill(event.name);
        }
      }
    }
  },
  //神孙策
  yingba: {
    audio: 2,
    mod: {
      aiOrder(player, card, num) {
        if (num > 0 && _status.event && _status.event.type === "phase" && get.tag(card, "recover")) {
          if (player.needsToDiscard()) {
            return num / 3;
          }
          return 0;
        }
      },
      targetInRange(card, player, target) {
        if (target.hasMark("yingba_mark")) {
          return true;
        }
      },
      cardUsableTarget(card, player, target) {
        if (target.hasMark("yingba_mark")) {
          return Infinity;
        }
      }
    },
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => get.info("yingba").filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return target !== player && target.maxHp > 1;
    },
    async content(event, trigger, player) {
      const { target } = event;
      await target.loseHp();
      if (target == null ? void 0 : target.isIn()) {
        await target.loseMaxHp();
        target.addSkill("yingba_mark");
        target.addMark("yingba_mark", 1);
      }
      await player.loseMaxHp();
    },
    locked: false,
    group: ["yingba_limit"],
    ai: {
      threaten(player, target) {
        if (player === target || player.isDamaged() || get.attitude(player, target) > 0) {
          return 1;
        }
        return 8 / player.maxHp;
      },
      order: 11,
      result: {
        player(player, target) {
          if (player.maxHp === 1) {
            return -2.5;
          }
          return -0.25;
        },
        target(player, target) {
          if (target.isHealthy()) {
            return -2;
          }
          if (!target.hasMark("yingba_mark")) {
            return -1;
          }
          return -0.2;
        }
      }
    },
    subSkill: {
      limit: {
        silent: true,
        trigger: { player: "useCard1" },
        filter(event, player) {
          var _a;
          return ((_a = event.targets) == null ? void 0 : _a.some((target) => target.hasMark("yingba_mark"))) && event.addCount != false;
        },
        async content(event, trigger, player) {
          trigger.addCount = false;
          const stat = player.getStat().card, name = trigger.card.name;
          if (typeof stat[name] === "number") {
            stat[name]--;
          }
        }
      },
      mark2: { charlotte: true, onremove: true },
      mark: {
        marktext: "\u5B9A",
        intro: {
          name: "\u5E73\u5B9A",
          content(storage, player) {
            const num = player.countMark("yingba_mark2");
            return `<li>\u5F53\u524D\u62E5\u6709${storage}\u4E2A\u5E73\u5B9A\u6807\u8BB0\u4E14\u6BCF\u56DE\u5408\u4F7F\u7528\u7684\u524D${storage}\u5F20\u724C\u4E0D\u80FD\u6307\u5B9A\u62E5\u6709\u3016\u82F1\u9738\u3017\u7684\u89D2\u8272<li>\u672C\u56DE\u5408\u5DF2\u4F7F\u7528${num}\u5F20\u724C`;
          },
          onunmark: true
        },
        init(player, skill) {
          if (player.hasHistory("useCard")) {
            player.addTempSkill("yingba_mark2");
            player.addMark("yingba_mark2", player.countHistory("useCard"), false);
          }
        },
        onremove: true,
        charlotte: true,
        mod: {
          playerEnabled(card, player, target) {
            if (!target.hasSkill("yingba", null, false, false) || !player.hasMark("yingba_mark")) {
              return;
            }
            const num = player.countMark("yingba_mark2");
            if (num < player.countMark("yingba_mark")) {
              return false;
            }
          }
        },
        silent: true,
        popup: false,
        firstDo: true,
        trigger: { player: "useCard1" },
        async content(event, trigger, player) {
          player.addTempSkill("yingba_mark2");
          player.addMark("yingba_mark2", 1, false);
          player.markSkill(event.name);
        }
      }
    }
  },
  scfuhai: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    forced: true,
    filter(event, player) {
      return event.target.hasMark("yingba_mark");
    },
    logTarget: "target",
    async content(event, trigger, player) {
      trigger.getParent().directHit.add(trigger.target);
      if (player.getHistory("gain", (evt) => evt.getParent(2).name === "scfuhai").length < 2) {
        await player.draw();
      }
    },
    group: ["scfuhai_die"],
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        return arg && arg.target && arg.target.hasMark("yingba_mark");
      },
      combo: "yingba"
    },
    subSkill: {
      usea: {
        audio: "scfuhai",
        trigger: { player: "useCardAfter" },
        forced: true,
        filter(event, player) {
          return lib.skill.scfuhai_usea.logTarget(event, player).length > 0;
        },
        logTarget(event, player) {
          return event.targets.filter((target) => target.hasMark("yingba_mark")).sortBySeat();
        },
        async content(event, trigger, player) {
          let num = 0;
          for (const target of trigger.targets) {
            const numx = target.countMark("yingba_mark");
            if (numx) {
              num += numx;
              target.clearMark("yingba_mark");
            }
          }
          if (num) {
            await player.gainMaxHp(num);
          }
        }
      },
      die: {
        audio: "scfuhai",
        trigger: { global: "die" },
        forced: true,
        filter(event, player) {
          return event.player.hasMark("yingba_mark");
        },
        async content(event, trigger, player) {
          const num = trigger.player.countMark("yingba_mark");
          await player.gainMaxHp(num);
          await player.draw(num);
        }
      }
    }
  },
  pinghe: {
    derivation: "yingba",
    audio: 2,
    mod: {
      maxHandcardBase(player) {
        return player.maxHp;
      }
    },
    trigger: { player: "damageBegin4" },
    forced: true,
    filter(event, player) {
      return event.source && event.source !== player && player.maxHp > 1 && player.hasCards("he");
    },
    async content(event, trigger, player) {
      var _a, _b;
      trigger.cancel();
      await player.loseMaxHp();
      if (!player.hasCards("he")) {
        return;
      }
      const controls = [], choiceList = ["\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C", "\u91CD\u94F8\u4E00\u5F20\u724C"];
      if (game.hasPlayer((current) => current != player)) {
        controls.push("\u7ED9\u724C");
      } else {
        choiceList[0] = `<span style="opacity:0.5">` + choiceList[0] + "</span>";
      }
      controls.push("\u91CD\u94F8\u724C");
      let result2;
      result2 = controls.length > 1 ? await player.chooseControl({
        prompt: "\u51AF\u6CB3\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879",
        controls,
        choiceList,
        ai() {
          const player2 = get.player();
          if (game.hasPlayer((current) => current != player2 && get.attitude(player2, current) > 0) && player2.countCards("h") > 3) {
            return "\u7ED9\u724C";
          }
          return "\u91CD\u94F8\u724C";
        }
      }).forResult() : { control: controls[0] };
      if (typeof (result2 == null ? void 0 : result2.control) == "string") {
        const control = result2.control;
        if (control == "\u7ED9\u724C") {
          result2 = await player.chooseCardTarget({
            prompt: "\u51AF\u6CB3\uFF1A\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272",
            filterCard: true,
            forced: true,
            filterTarget: lib.filter.notMe,
            position: "he",
            ai1(card) {
              const player2 = get.player();
              if (get.tag(card, "recover") && !game.hasPlayer((current) => get.attitude(current, player2) > 0 && !current.hasSkillTag("nogain"))) {
                return 0;
              }
              return 1 / Math.max(0.1, get.value(card));
            },
            ai2(target) {
              const player2 = get.player();
              let att = get.attitude(player2, target);
              if (target.hasSkillTag("nogain")) {
                att /= 9;
              }
              return 4 + att;
            }
          }).forResult();
        } else {
          result2 = await player.chooseCard({
            prompt: "\u51AF\u6CB3\uFF1A\u8BF7\u91CD\u94F8\u4E00\u5F20\u724C",
            filterCard(card, player2) {
              return lib.filter.cardRecastable(card, player2);
            },
            forced: true,
            position: "he",
            ai(card) {
              return 5 - get.value(card);
            }
          }).forResult();
        }
        if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.cards) == null ? void 0 : _a.length)) {
          const { targets, cards: cards2 } = result2;
          if (targets == null ? void 0 : targets.length) {
            player.line(targets, "green");
            await player.give(cards2, targets[0]);
          } else {
            await player.recast(cards2);
          }
          if (((_b = trigger.source) == null ? void 0 : _b.isIn()) && player.hasSkill("yingba")) {
            trigger.source.addSkill("yingba_mark");
            trigger.source.addMark("yingba_mark", 1);
          }
        }
      }
    },
    ai: {
      maixie_defend: true,
      effect: {
        target(card, player, target) {
          if (player !== target && target.maxHp > 1 && target.countCards("h") > 0) {
            if (get.tag(card, "damage") && target.hasSkill("yingba")) {
              let damage = 1.6;
              if (target.isHealthy()) {
                damage += 1.6;
              }
              if (game.hasPlayer((cur) => cur !== target && get.attitude(target, cur) > 0)) {
                damage -= 0.9;
              }
              return [0, -damage, 0, -0.4];
            }
            if (card.name === "tiesuo") {
              return 0.4;
            }
          }
          if (get.tag(card, "recover") && _status.event.type === "phase" && !player.needsToDiscard()) {
            return 0;
          }
        }
      }
    }
  },
  tianzuo: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      return (event.name !== "phase" || game.phaseNumber === 0) && !lib.inpile.includes("qizhengxiangsheng");
    },
    async content(event, trigger, player) {
      game.addGlobalSkill("tianzuo_global");
      const cards2 = [];
      for (let i = 2; i < 10; i++) {
        cards2.push(game.createCard2("qizhengxiangsheng", i % 2 ? "club" : "spade", i));
      }
      game.broadcastAll(() => void lib.inpile.add("qizhengxiangsheng"));
      game.cardsGotoPile(cards2, () => ui.cardPile.childNodes[get.rand(0, ui.cardPile.childNodes.length - 1)]);
    },
    group: "tianzuo_remove",
    subSkill: {
      remove: {
        audio: "tianzuo",
        trigger: { target: "useCardToBefore" },
        forced: true,
        priority: 15,
        filter(event, player) {
          return event.card && event.card.name === "qizhengxiangsheng";
        },
        async content(event, trigger, player) {
          trigger.cancel();
        },
        ai: {
          effect: {
            target(card, player, target) {
              if (card && card.name === "qizhengxiangsheng") {
                return "zeroplayertarget";
              }
            }
          }
        }
      },
      global: {
        trigger: { player: "useCardToPlayered" },
        forced: true,
        popup: false,
        filter(event, player) {
          return event.card.name === "qizhengxiangsheng";
        },
        async content(event, trigger, player) {
          const target = trigger.target;
          event.target = target;
          let result2 = await player.chooseControl("\u5947\u5175", "\u6B63\u5175").set("prompt", `\u8BF7\u9009\u62E9${get.translation(target)}\u7684\u6807\u8BB0`).set(
            "choice",
            (() => {
              let e1 = 1.5 * get.sgn(get.damageEffect(target, player, target));
              let e2 = 0;
              if (target.countGainableCards(player, "h") > 0 && !target.hasSkillTag("noh")) {
                e2 = -1;
              }
              let es = target.getGainableCards(player, "e");
              if (es.length) {
                e2 = Math.min(
                  e2,
                  (() => {
                    let max = 0;
                    for (const i of es) {
                      max = Math.max(max, get.value(i, target));
                    }
                    return -max / 4;
                  })()
                );
              }
              if (Math.abs(e1 - e2) <= 0.3) {
                return Math.random() < 0.5 ? "\u5947\u5175" : "\u6B63\u5175";
              }
              if (e1 < e2) {
                return "\u5947\u5175";
              }
              return "\u6B63\u5175";
            })()
          ).set("ai", () => _status.event.choice).forResult();
          let map = trigger.getParent().customArgs;
          let id = target.playerid;
          if (!map[id]) {
            map[id] = {};
          }
          map[id].qizheng_name = result2.control;
        }
      },
      rewrite: {
        audio: "tianzuo",
        trigger: { global: "useCardToTargeted" },
        filter(event, player) {
          return event.card.name === "qizhengxiangsheng";
        },
        logTarget: "target",
        prompt2: "\u89C2\u770B\u5176\u624B\u724C\u5E76\u4FEE\u6539\u201C\u5947\u6B63\u76F8\u751F\u201D\u6807\u8BB0",
        async content(event, trigger, player) {
          let target = trigger.target;
          event.target = target;
          if (player !== target && target.countCards("h") > 0) {
            await player.viewHandcards(target);
          }
          let result2 = await player.chooseControl("\u5947\u5175", "\u6B63\u5175").set("prompt", `\u8BF7\u9009\u62E9${get.translation(target)}\u7684\u6807\u8BB0`).set(
            "choice",
            (() => {
              let shas = target.getCards("h", "sha");
              let shans = target.getCards("h", "shan");
              let e1 = 1.5 * get.sgn(get.damageEffect(target, player, target));
              let e2 = 0;
              if (target.countGainableCards(player, "h") > 0 && !target.hasSkillTag("noh")) {
                e2 = -1;
              }
              let es = target.getGainableCards(player, "e");
              if (es.length) {
                e2 = Math.min(
                  e2,
                  (() => {
                    let max = 0;
                    for (const i of es) {
                      max = Math.max(max, get.value(i, target));
                    }
                    return -max / 4;
                  })()
                );
              }
              if (get.attitude(player, target) > 0) {
                if (shas.length >= Math.max(1, shans.length)) {
                  return "\u5947\u5175";
                }
                if (shans.length > shas.length) {
                  return "\u6B63\u5175";
                }
                return e1 > e2 ? "\u5947\u5175" : "\u6B63\u5175";
              }
              if (shas.length) {
                e1 = -0.5;
              }
              if (shans.length) {
                e2 = -0.7;
              }
              if (Math.abs(e1 - e2) <= 0.3) {
                return Math.random() < 0.5 ? "\u5947\u5175" : "\u6B63\u5175";
              }
              let rand = Math.random();
              if (e1 < e2) {
                return rand < 0.1 ? "\u5947\u5175" : "\u6B63\u5175";
              }
              return rand < 0.1 ? "\u6B63\u5175" : "\u5947\u5175";
            })()
          ).set("ai", () => _status.event.choice).forResult();
          let map = trigger.getParent().customArgs;
          let id = target.playerid;
          if (!map[id]) {
            map[id] = {};
          }
          map[id].qizheng_name = result2.control;
          map[id].qizheng_aibuff = get.attitude(player, target) > 0;
        }
      }
    }
  },
  lingce: {
    audio: 2,
    init: (player) => {
      game.addGlobalSkill("lingce_global");
    },
    trigger: { global: "useCard" },
    forced: true,
    filter(event, player) {
      if (!event.card.isCard || !event.cards || event.cards.length !== 1) {
        return false;
      }
      return event.card.name === "qizhengxiangsheng" || get.zhinangs().includes(event.card.name) || player.getStorage("dinghan").includes(event.card.name);
    },
    async content(event, trigger, player) {
      await player.draw();
    },
    subSkill: {
      global: {
        ai: {
          effect: {
            player_use(card, player, target) {
              if (typeof card !== "object") {
                return;
              }
              let num = 0;
              let nohave = true;
              game.countPlayer((i) => {
                if (i.hasSkill("lingce", null, null, false)) {
                  nohave = false;
                  if (i.isIn() && lib.skill.lingce.filter(
                    {
                      card,
                      cards: card.cards ? card.cards : [card]
                    },
                    i
                  )) {
                    num += get.sgnAttitude(player, i);
                  }
                }
              }, true);
              if (nohave) {
                game.removeGlobalSkill("lingce_global");
              } else {
                return [1, 0.8 * num];
              }
            }
          }
        }
      }
    }
  },
  dinghan: {
    audio: 2,
    trigger: {
      target: "useCardToTarget",
      player: "addJudgeBefore"
    },
    forced: true,
    locked: false,
    filter(event, player) {
      if (event.name === "useCardToTarget" && get.type(event.card, null, false) !== "trick") {
        return false;
      }
      return !player.getStorage("dinghan").includes(event.card.name);
    },
    async content(event, trigger, player) {
      var _a, _b, _c;
      player.markAuto("dinghan", [trigger.card.name]);
      if (trigger.name === "addJudge") {
        trigger.cancel();
        if ((_b = (_a = trigger.card) == null ? void 0 : _a.cards) == null ? void 0 : _b.length) {
          const map = /* @__PURE__ */ new Map();
          const targets = [];
          for (const card of trigger.card.cards) {
            const owner = get.owner(card);
            if (owner) {
              targets.add(owner);
              map.set(owner, ((_c = map.get(owner)) != null ? _c : []).concat([card]));
            }
          }
          if (targets.length) {
            await game.loseAsync({
              map,
              targets,
              cards: trigger.card.cards
            }).setContent(async (event2, trigger2, player2) => {
              const { map: map2, targets: targets2, cards: cards2 } = event2;
              for (const target of targets2) {
                const lose = map2.get(target);
                const next = target.lose(lose, ui.discardPile);
                next.getlx = false;
                await next;
              }
              game.log(cards2, "\u8FDB\u5165\u4E86\u5F03\u724C\u5806");
            });
          }
        }
      } else {
        trigger.targets.remove(player);
        trigger.getParent().triggeredTargets2.remove(player);
        trigger.untrigger();
      }
    },
    onremove: true,
    intro: { content: "\u5DF2\u8BB0\u5F55\u724C\u540D\uFF1A$" },
    group: "dinghan_add",
    subSkill: {
      add: {
        trigger: { player: "phaseBegin" },
        direct: true,
        async content(event, trigger, player) {
          let dialog = [get.prompt("dinghan")];
          let list1 = player.getStorage("dinghan");
          let list2 = lib.inpile.filter((i) => get.type2(i, false) === "trick" && !list1.includes(i));
          if (list1.length) {
            dialog.push('<div class="text center">\u5DF2\u8BB0\u5F55</div>');
            dialog.push([list1, "vcard"]);
          }
          if (list2.length) {
            dialog.push('<div class="text center">\u672A\u8BB0\u5F55</div>');
            dialog.push([list2, "vcard"]);
          }
          let result2 = await player.chooseButton(dialog).set("ai", (button) => {
            let player2 = _status.event.player;
            let name = button.link[2];
            if (player2.getStorage("dinghan").includes(name)) {
              return -get.effect(player2, { name }, player2, player2);
            }
            return get.effect(player2, { name }, player2, player2) * (1 + player2.countCards("hs", name));
          }).forResult();
          if (result2.bool) {
            player.logSkill("dinghan");
            let name = result2.links[0][2];
            if (player.getStorage("dinghan").includes(name)) {
              player.unmarkAuto("dinghan", [name]);
              game.log(player, "\u4ECE\u5B9A\u6C49\u8BB0\u5F55\u4E2D\u79FB\u9664\u4E86", `#y${get.translation(name)}`);
            } else {
              player.markAuto("dinghan", [name]);
              game.log(player, "\u5411\u5B9A\u6C49\u8BB0\u5F55\u4E2D\u6DFB\u52A0\u4E86", `#y${get.translation(name)}`);
            }
            await game.delayx();
          }
        }
      }
    }
  },
  dulie: {
    audio: 2,
    trigger: { target: "useCardToTarget" },
    forced: true,
    logTarget: "player",
    filter(event, player) {
      return event.card.name === "sha" && event.player.hp > player.hp;
    },
    async content(event, trigger, player) {
      const next = player.judge((result3) => get.suit(result3) === "heart" ? 2 : -1);
      next.set("judge2", (result3) => result3.bool);
      const result2 = await next.forResult();
      if (result2.bool) {
        trigger.targets.remove(player);
        trigger.getParent().triggeredTargets2.remove(player);
        trigger.untrigger();
      }
    },
    ai: {
      effect: {
        target_use(card, player, target, current, isLink) {
          if (card.name === "sha" && !isLink && player.hp > target.hp) {
            return 0.5;
          }
        }
      }
    },
    marktext: "\u56F4",
    intro: {
      name: "\u7834\u56F4(\u56F4)",
      name2: "\u56F4",
      content: "mark"
    }
  },
  tspowei: {
    audio: 3,
    dutySkill: true,
    derivation: "shenzhu",
    group: ["tspowei_init", "tspowei_move", "tspowei_achieve", "tspowei_fail", "tspowei_use", "tspowei_remove"],
    subSkill: {
      remove: {
        audio: "tspowei3.mp3",
        trigger: { global: "damageEnd" },
        filter(event, player) {
          return event.player && event.player.isIn() && event.player.hasMark("dulie");
        },
        forced: true,
        logTarget: "player",
        async content(event, trigger, player) {
          trigger.player.removeMark("dulie", trigger.player.countMark("dulie"));
        }
      },
      use: {
        audio: "tspowei3.mp3",
        trigger: { global: "phaseBegin" },
        direct: true,
        filter(event, player) {
          return event.player !== player && event.player.hasMark("dulie") && (player.countCards("h") > 0 || player.hp >= event.player.hp && event.player.countCards("h") > 0);
        },
        async content(event, trigger, player) {
          let list = [];
          let target = trigger.player;
          let choiceList = ["\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3", "\u83B7\u5F97\u5176\u4E00\u5F20\u624B\u724C"];
          event.target = target;
          if (player.hasCard((card) => lib.filter.cardDiscardable(card, player, "tspowei_use"), "h")) {
            list.push("\u9009\u9879\u4E00");
          } else {
            choiceList[0] = `<span style="opacity:0.5">${choiceList[0]}</span>`;
          }
          if (player.hp >= target.hp && target.countCards("h") > 0) {
            list.push("\u9009\u9879\u4E8C");
          } else {
            choiceList[1] = `<span style="opacity:0.5">${choiceList[1]}</span>`;
          }
          let result2 = await player.chooseControl(list, "cancel2").set("prompt", get.prompt("tspowei", target)).set("choiceList", choiceList).set("ai", () => {
            let evt = _status.event.getParent();
            if (evt.player.hasCard((card) => lib.filter.cardDiscardable(card, evt.player, "tspowei_use") && get.value(card, evt.player) < 7, "h") && get.damageEffect(evt.target, evt.player, evt.player) > 0) {
              return "\u9009\u9879\u4E00";
            }
            if (evt.player.hp >= evt.target.hp && evt.target.countCards("h") > 0 && get.attitude(evt.player, evt.target) <= 0 && !evt.target.hasSkillTag("noh")) {
              return "\u9009\u9879\u4E8C";
            }
            return "cancel2";
          }).forResult();
          if (result2.control !== "cancel2") {
            if (result2.control === "\u9009\u9879\u4E8C") {
              player.logSkill("tspowei_use", target);
              await player.gainPlayerCard(target, "h", true);
            } else if (result2.control === "\u9009\u9879\u4E00") {
              await player.chooseToDiscard("h", true).set("logSkill", ["tspowei_use", target]);
              if (get.mode() !== "identity" || player.identity !== "nei") {
                player.addExpose(0.2);
              }
              await target.damage();
            }
            player.addTempSkill("tspowei_inRange");
          } else {
            return;
          }
        },
        ai: { expose: 0.2 }
      },
      inRange: {
        charlotte: true,
        mod: {
          inRangeOf(from, to) {
            if (from === _status.currentPhase) {
              return true;
            }
          }
        }
      },
      init: {
        audio: "tspowei3.mp3",
        trigger: {
          global: "phaseBefore",
          player: "enterGame"
        },
        forced: true,
        filter(event, player) {
          return event.name !== "phase" || game.phaseNumber === 0;
        },
        logTarget(event, player) {
          return game.filterPlayer((current) => current !== player && !current.hasMark("dulie"));
        },
        async content(event, trigger, player) {
          const list = game.filterPlayer((current) => current !== player && !current.hasMark("dulie")).sortBySeat();
          for (const current of list) {
            current.addMark("dulie", 1, false);
          }
        }
      },
      move: {
        audio: "tspowei3.mp3",
        trigger: { player: "phaseBegin" },
        forced: true,
        filter(event, player) {
          return game.hasPlayer((current) => current !== player && current.hasMark("dulie"));
        },
        async content(event, trigger, player) {
          const list = game.filterPlayer((current) => current !== player && current.hasMark("dulie")).sortBySeat();
          const map = {};
          for (const current of list) {
            const num = current.countMark("dulie");
            current.removeMark("dulie", num);
            map[current.playerid] = num;
          }
          for (const current of list) {
            let next = current.next;
            if (next === player) {
              next = next.next;
            }
            next.addMark("dulie", map[current.playerid]);
          }
        }
      },
      achieve: {
        audio: "tspowei1.mp3",
        trigger: { player: "phaseBegin" },
        forced: true,
        skillAnimation: true,
        animationColor: "metal",
        filter(event, player) {
          return !game.hasPlayer((current) => current.hasMark("dulie"));
        },
        async content(event, trigger, player) {
          game.log(player, "\u6210\u529F\u5B8C\u6210\u4F7F\u547D");
          player.awakenSkill("tspowei");
          player.addSkills("shenzhu");
        }
      },
      fail: {
        audio: "tspowei2.mp3",
        trigger: { player: "dying" },
        forced: true,
        async content(event, trigger, player) {
          game.log(player, "\u4F7F\u547D\u5931\u8D25");
          player.awakenSkill("tspowei");
          if (player.hp < 1) {
            await player.recover(1 - player.hp);
          }
          const num = player.countCards("e");
          if (num > 0) {
            await player.chooseToDiscard("e", true, num);
          }
        }
      }
    }
  },
  shenzhu: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    forced: true,
    filter(event, player) {
      return event.card.name === "sha" && event.card.isCard && event.cards.length === 1;
    },
    async content(event, trigger, player) {
      const result2 = await player.chooseControl().set("choiceList", ["\u6478\u4E00\u5F20\u724C\uFF0C\u4E14\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1", "\u6478\u4E09\u5F20\u724C\uFF0C\u4E14\u672C\u56DE\u5408\u4E0D\u80FD\u518D\u4F7F\u7528\u3010\u6740\u3011"]).set("ai", () => _status.event.player.hasSha() ? 0 : 1).forResult();
      if (result2.index === 0) {
        await player.draw();
        player.addTempSkill("shenzhu_more");
        player.addMark("shenzhu_more", 1, false);
      } else {
        await player.draw(3);
        player.addTempSkill("shenzhu_less");
      }
    },
    subSkill: {
      more: {
        charlotte: true,
        onremove: true,
        mod: {
          cardUsable(card, player, num) {
            if (card.name === "sha") {
              return num + player.countMark("shenzhu_more");
            }
          }
        }
      },
      less: {
        charlotte: true,
        mod: {
          cardEnabled(card) {
            if (card.name === "sha") {
              return false;
            }
          }
        }
      }
    }
  },
  dangmo: {
    audio: 2,
    trigger: { player: "useCard2" },
    direct: true,
    filter(event, player) {
      if (event.card.name !== "sha" || player.hp <= 1) {
        return false;
      }
      let evt = event.getParent("phaseUse");
      return evt && evt.player === player && player.getHistory("useCard", (evtx) => evtx.card.name === "sha" && evtx.getParent("phaseUse") === evt)[0] === event && game.hasPlayer((current) => !event.targets.includes(current) && lib.filter.filterTarget(event.card, player, current));
    },
    async content(event, trigger, player) {
      let num = Math.min(
        player.hp - 1,
        game.countPlayer((current) => !trigger.targets.includes(current) && lib.filter.filterTarget(trigger.card, player, current))
      );
      let result2 = await player.chooseTarget(get.prompt("dangmo"), `\u4E3A${get.translation(trigger.card)}\u589E\u52A0\u81F3\u591A${get.translation(num)}\u4E2A\u76EE\u6807`, [1, num], (card, player2, target) => {
        let evt = _status.event.getTrigger();
        return !evt.targets.includes(target) && lib.filter.filterTarget(evt.card, player2, target);
      }).set("ai", (target) => {
        let evt = _status.event.getTrigger();
        let eff = get.effect(target, evt.card, evt.player, evt.player);
        if (player.hasSkill("tspowei") && target.hasMark("dulie")) {
          return 4 * eff;
        }
        return eff;
      }).forResult();
      if (result2.bool) {
        if (player !== game.me && !player.isOnline()) {
          game.delayx();
        }
        event.targets = result2.targets;
      } else {
        return;
      }
      player.logSkill("dangmo", event.targets);
      trigger.targets.addArray(event.targets);
    }
  },
  reshuishi: {
    audio: "shuishi",
    enable: "phaseUse",
    usable: 1,
    frequent: true,
    manualConfirm: true,
    filter(event, player) {
      return player.maxHp < 10;
    },
    async content(event, trigger, player) {
      event.cards = [];
      event.suits = [];
      event.again = true;
      while (event.again) {
        event.again = false;
        await player.judge((result3) => {
          let evt = _status.event.getParent("reshuishi");
          if (evt && evt.suits && evt.suits.includes(get.suit(result3))) {
            return 0;
          }
          return 1;
        }).set("callback", lib.skill.reshuishi.callback).set("judge2", (result3) => result3.bool);
      }
      const cards2 = event.cards.filterInD();
      if (!cards2.length) {
        return;
      }
      const result2 = await player.chooseTarget(`\u5C06${get.translation(cards2)}\u4EA4\u7ED9\u4E00\u540D\u89D2\u8272`, true).set("ai", (target2) => {
        let player2 = _status.event.player;
        let att = get.attitude(player2, target2);
        if (att <= 0) {
          return att;
        }
        if (target2.countCards("h") + _status.event.num >= _status.event.max) {
          att /= 3;
        }
        if (target2.hasSkillTag("nogain")) {
          att /= 10;
        }
        return att;
      }).set("num", cards2.length).set(
        "max",
        game.filterPlayer().reduce((num, i) => Math.max(num, i.countCards("h")), 0)
      ).forResult();
      if (!result2.bool) {
        return;
      }
      const target = result2.targets[0];
      event.target = target;
      player.line(target, "green");
      await target.gain(cards2, "gain2").set("giver", player);
      if (target.isMaxHandcard()) {
        await player.loseMaxHp();
      }
    },
    async callback(event, trigger, player) {
      const evt = event.getParent(2);
      event.getParent().orderingCards.remove(event.judgeResult.card);
      evt.cards.push(event.judgeResult.card);
      if (!event.getParent().result.bool || player.maxHp >= 10) {
        return;
      }
      evt.suits.push(event.getParent().result.suit);
      await player.gainMaxHp();
      const result2 = await player.chooseBool("\u662F\u5426\u7EE7\u7EED\u53D1\u52A8\u3010\u6167\u8BC6\u3011\uFF1F").set("frequentSkill", "reshuishi").forResult();
      if (result2.bool) {
        event.getParent(2).again = true;
      }
    },
    ai: {
      order: 15,
      result: {
        player: 1
      }
    }
  },
  shuishi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.maxHp < 10;
    },
    filterTarget: true,
    async content(event, trigger, player) {
      const { target } = event;
      while (true) {
        let result2 = await target.draw().forResult();
        if (!result2.bool || !Array.isArray(result2.cards) || result2.cards.length !== 1 || get.itemtype(result2.cards[0]) !== "card") {
          return;
        }
        const card = result2.cards[0];
        const suit = get.suit(card);
        const hs = target.getCards("h");
        if (hs.some((cardx) => cardx !== card && get.suit(cardx, target) === suit)) {
          await player.loseMaxHp();
          await target.showHandcards();
          return;
        }
        await player.gainMaxHp();
        if (player.maxHp >= 10) {
          return;
        }
        result2 = await player.chooseBool("\u662F\u5426\u7EE7\u7EED\u53D1\u52A8\u3010\u6167\u8BC6\u3011\uFF1F").forResult();
        if (!result2.bool) {
          return;
        }
      }
    },
    ai: {
      order: 0.5,
      result: {
        target: 0.2,
        player(player, target) {
          let list = [];
          let hs = target.getCards("h");
          for (const i of hs) {
            list.add(get.suit(i, target));
          }
          if (list.length === 0) {
            return 0;
          }
          if (list.length === 1) {
            return player.maxHp > 2 ? 0 : -2;
          }
          if (list.length === 2) {
            return player.maxHp > 3 ? 0 : -2;
          }
          return -2;
        }
      }
    }
  },
  stianyi: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "gray",
    filter(event, player) {
      return !game.hasPlayer((current) => current.getAllHistory("damage").length === 0);
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.gainMaxHp(2);
      await player.recover();
      const next = player.chooseTarget(true, "\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u6280\u80FD\u3016\u4F50\u5E78\u3017");
      next.set("ai", (target) => get.attitude(_status.event.player, target));
      const result2 = await next.forResult();
      if (result2.bool) {
        const target = result2.targets[0];
        player.line(target, "green");
        target.storage.zuoxing = player;
        await target.addSkills("zuoxing");
      }
    },
    derivation: "zuoxing"
  },
  zuoxing: {
    audio: 3,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      let target = player.storage.zuoxing;
      if (!target || !target.isIn() || target.maxHp < 2) {
        return false;
      }
      for (const i of lib.inpile) {
        if (get.type(i) === "trick" && event.filterCard({ name: i, isCard: true }, player, event)) {
          return true;
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        let list = [];
        for (const i of lib.inpile) {
          if (get.type(i) === "trick" && event.filterCard({ name: i, isCard: true }, player, event)) {
            list.push(["\u9526\u56CA", "", i]);
          }
        }
        return ui.create.dialog("\u4F50\u5E78", [list, "vcard"]);
      },
      check(button) {
        return _status.event.player.getUseValue({ name: button.link[2], isCard: true });
      },
      backup(links, player) {
        return {
          viewAs: {
            name: links[0][2],
            isCard: true
          },
          filterCard: () => false,
          selectCard: -1,
          popname: true,
          log: false,
          async precontent(event, trigger, player2) {
            player2.logSkill("zuoxing");
            const target = player2.storage.zuoxing;
            await target.loseMaxHp();
          }
        };
      },
      prompt(links, player) {
        return `\u8BF7\u9009\u62E9${get.translation(links[0][2])}\u7684\u76EE\u6807`;
      }
    },
    ai: { order: 1, result: { player: 1 } }
  },
  resghuishi: {
    onChooseToUse(event) {
      event.targetprompt2.add((target) => {
        if (event.skill !== "resghuishi" || !target.classList.contains("selectable")) {
          return;
        }
        if (event.player.maxHp >= game.players.length && target.getSkills(null, false, false).some((skill) => {
          const info = get.info(skill);
          return (info == null ? void 0 : info.juexingji) && !target.awakenedSkills.includes(skill);
        })) {
          return "\u89C9\u9192";
        }
        return "\u6478\u724C";
      });
    },
    audio: "sghuishi",
    enable: "phaseUse",
    filterTarget: true,
    limited: true,
    skillAnimation: true,
    animationColor: "water",
    prompt() {
      const player = get.player();
      if (player.maxHp >= game.players.length) {
        return "\u9009\u62E9\u4E00\u540D\u89D2\u8272\u3002\u82E5\u5176\u62E5\u6709\u672A\u53D1\u52A8\u8FC7\u7684\u89C9\u9192\u6280\uFF0C\u5219\u4F60\u89E3\u9664\u5176\u4E2D\u4E00\u4E2A\u89C9\u9192\u6280\u7684\u53D1\u52A8\u9650\u5236\uFF1B\u5426\u5219\u5176\u6478\u56DB\u5F20\u724C\u3002\u7136\u540E\u4F60\u51CF2\u70B9\u4F53\u529B\u4E0A\u9650\u3002";
      }
      return "\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u56DB\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u51CF2\u70B9\u4F53\u529B\u4E0A\u9650\u3002";
    },
    async content(event, trigger, player) {
      var _a;
      const { target } = event;
      player.awakenSkill(event.name);
      const list = target.getSkills(null, false, false).filter((skill) => {
        const info = get.info(skill);
        return (info == null ? void 0 : info.juexingji) && !target.awakenedSkills.includes(skill);
      });
      if (player.maxHp >= game.players.length && list.length > 0) {
        const result2 = list.length === 1 ? { bool: true, links: list } : await player.chooseButton([`\u8F89\u901D\uFF1A\u9009\u62E9\u4E00\u4E2A\u89C9\u9192\u6280\uFF0C\u4EE4${get.translation(target)}\u53EF\u65E0\u89C6\u6761\u4EF6\u53D1\u52A8\u8BE5\u6280\u80FD`, [list, "skill"]], true).set("displayIndex", false).forResult();
        if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.links) == null ? void 0 : _a.length)) {
          const [skill] = result2.links;
          target.storage.resghuishi_mark = skill;
          target.markSkill("resghuishi_mark");
          const info = get.info(skill);
          if (info.filter && !info.charlotte && !info.resghuishi_filter) {
            info.resghuishi_filter = info.filter;
            info.filter = (event2, player2, ...args) => {
              if (player2.storage.resghuishi_mark) {
                return true;
              }
              return info.resghuishi_filter(event2, player2, ...args);
            };
          }
        }
      } else {
        await target.draw(4);
      }
      await player.loseMaxHp(2);
    },
    ai: {
      order: 0.1,
      expose: 0.2,
      result: {
        target(player, target) {
          if (target !== player && player.hasUnknown() || player.maxHp < (player.getDamagedHp() > 1 ? 5 : 6)) {
            return 0;
          }
          if (target === player && player.hasSkill("resghuishi") && game.hasPlayer((current) => current.getAllHistory("damage").length === 0)) {
            return 4;
          }
          let list = target.getSkills(null, false, false).filter((skill) => {
            let info = lib.skill[skill];
            return info && info.juexingji && !target.awakenedSkills.includes(skill);
          });
          if (list.length || target.hasJudge("lebu") || target.hasSkillTag("nogain")) {
            return 0;
          }
          return 4;
        }
      }
    },
    subSkill: { mark: { charlotte: true, intro: { content: "\u53D1\u52A8\u3010$\u3011\u65F6\u65E0\u89C6\u6761\u4EF6" } } }
  },
  sghuishi: {
    onChooseToUse(event) {
      event.targetprompt2.add((target) => {
        if (event.skill !== "sghuishi" || !target.classList.contains("selectable")) {
          return;
        }
        if (target.getSkills(null, false, false).some((skill) => {
          const info = get.info(skill);
          return (info == null ? void 0 : info.juexingji) && !target.awakenedSkills.includes(skill);
        })) {
          return "\u89C9\u9192";
        }
        return "\u6478\u724C";
      });
    },
    audio: 2,
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "water",
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const { target } = event;
      player.awakenSkill(event.name);
      const list = target.getSkills(null, false, false).filter((skill) => {
        const info = get.info(skill);
        return (info == null ? void 0 : info.juexingji) && !target.awakenedSkills.includes(skill);
      });
      if (list.length) {
        target.addMark(event.name, 1, false);
        for (const skill of list) {
          const info = get.info(skill);
          if (info.filter && !info.charlotte && !info.sghuishi_filter) {
            info.sghuishi_filter = info.filter;
            info.filter = (event2, player2, ...args) => {
              if (player2.hasMark("sghuishi")) {
                return true;
              }
              return info.sghuishi_filter(event2, player2, ...args);
            };
          }
        }
      } else {
        await target.draw(4);
      }
      await player.loseMaxHp(2);
    },
    intro: { content: "\u53D1\u52A8\u975ECharlotte\u89C9\u9192\u6280\u65F6\u65E0\u89C6\u6761\u4EF6" },
    ai: {
      order: 0.1,
      expose: 0.2,
      result: {
        target(player, target) {
          if (player.hasUnknown() || player.maxHp < 5) {
            return 0;
          }
          let list = target.getSkills(null, false, false).filter((skill) => {
            let info = lib.skill[skill];
            return info && info.juexingji;
          });
          if (list.length || target.hasJudge("lebu") || target.hasSkillTag("nogain")) {
            return 0;
          }
          return 4;
        }
      }
    }
  },
  //神鲁肃
  dingzhou: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      const num = player.countCards("he");
      return game.hasPlayer((current) => {
        if (current === player) {
          return false;
        }
        const total = current.countCards("ej");
        return total > 0 && num >= total;
      });
    },
    filterCard: true,
    selectCard() {
      return [1, Math.max(...game.filterPlayer((i) => i !== get.player()).map((i) => i.countCards("ej")))];
    },
    check(card) {
      return 7 - get.value(card);
    },
    filterTarget(card, player, target) {
      const num = target.countCards("ej");
      if (!num) {
        return false;
      }
      return ui.selected.cards.length === num && player !== target;
    },
    filterOk() {
      return ui.selected.cards.length === ui.selected.targets[0].countCards("ej");
    },
    position: "he",
    lose: false,
    discard: false,
    delay: false,
    async content(event, trigger, player) {
      const target = event.targets[0];
      await player.give(event.cards, target);
      const cards2 = target.getGainableCards(player, "ej");
      if (cards2.length) {
        player.gain(cards2, "give", target);
      }
    },
    ai: {
      order: 9,
      result: {
        target(player, target) {
          let eff = 0;
          if (ui.selected.cards.length) {
            eff = ui.selected.cards.map((card) => get.value(card)).reduce((p, c) => p + c, 0);
          }
          if (player.hasSkill("zhimeng") && (get.mode() === "identity" || player.countCards("h") - target.countCards("h") > 2 * ui.selected.cards.length)) {
            eff *= 1 + get.sgnAttitude(player, target) * 0.15;
          }
          const es = target.getCards("e");
          const js = target.getCards("j");
          es.forEach((card) => {
            eff -= get.value(card, target);
          });
          js.forEach((card) => {
            eff -= get.effect(
              target,
              {
                name: card.viewAs || card.name,
                cards: [card]
              },
              target,
              target
            );
          });
          return eff;
        }
      }
    }
  },
  tamo: {
    available(mode) {
      if (["boss", "stone", "tafang"].includes(mode) || ["jiange", "standard", "three", "leader"].includes(_status.mode) || get.config("seat_order") === "\u6307\u5B9A") {
        return false;
      }
    },
    getTargets() {
      return game.filterPlayer((current) => !current.isZhu2() && (get.mode() !== "doudizhu" || current.getSeatNum() !== 3));
    },
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    filter(event, player) {
      return (event.name !== "phase" || game.phaseNumber === 0) && get.info("tamo").getTargets().length > 1;
    },
    seatRelated: "changeSeat",
    derivation: "tamo_faq",
    frequent: true,
    async content(event, trigger, player) {
      const toSortPlayers = get.info(event.name).getTargets();
      toSortPlayers.sortBySeat(game.findPlayer2((current) => current.getSeatNum() === 1, true));
      const next = player.chooseToMove(lib.translate[`${event.name}_info`]);
      next.set("list", [["\uFF08\u4EE5\u4E0B\u6392\u5217\u7684\u987A\u5E8F\u5373\u4E3A\u53D1\u52A8\u6280\u80FD\u540E\u89D2\u8272\u7684\u5EA7\u6B21\u987A\u5E8F\uFF09", [toSortPlayers.map((i) => `${i.getSeatNum()}|${i.name}`), lib.skill.tamo.$createButton]]]);
      next.set("toSortPlayers", toSortPlayers.slice(0));
      next.set("processAI", () => {
        const players = get.event().toSortPlayers;
        const player2 = get.player();
        players.randomSort().sort((a, b) => get.attitude(player2, b) - get.attitude(player2, a));
        return [players.map((i) => `${i.getSeatNum()}|${i.name}`)];
      });
      const result2 = await next.forResult();
      const moved = result2 == null ? void 0 : result2.moved;
      const resultList = moved[0].map((info) => parseInt(info.split("|")[0]));
      const toSwapList = [];
      const cmp = (a, b) => resultList.indexOf(a) - resultList.indexOf(b);
      for (let i = 0; i < toSortPlayers.length; i++) {
        for (let j = 0; j < toSortPlayers.length; j++) {
          if (cmp(toSortPlayers[i].getSeatNum(), toSortPlayers[j].getSeatNum()) < 0) {
            toSwapList.push([toSortPlayers[i], toSortPlayers[j]]);
            [toSortPlayers[i], toSortPlayers[j]] = [toSortPlayers[j], toSortPlayers[i]];
          }
        }
      }
      game.broadcastAll((toSwapList2) => {
        for (const list of toSwapList2) {
          game.swapSeat(list[0], list[1], false);
        }
      }, toSwapList);
      if (trigger.name === "phase" && !trigger.player.isZhu2() && trigger.player !== toSortPlayers[0] && !trigger._finished) {
        trigger.finish();
        trigger._triggered = 5;
        const evt = toSortPlayers[0].insertPhase();
        delete evt.skill;
        const evt2 = trigger.getParent();
        if (evt2.name === "phaseLoop" && evt2._isStandardLoop) {
          evt2.player = toSortPlayers[0];
        }
        evt.pushHandler("onPhase", (event2, option) => {
          if (event2.step === 0 && option.state === "begin") {
            event2.step = 1;
          }
        });
      }
      await game.delay();
    },
    $createButton(item, type, position, noclick, node) {
      const info = item.split("|");
      const _item = item;
      const seat = parseInt(info[0]);
      item = info[1];
      if (node) {
        node.classList.add("button");
        node.classList.add("character");
        node.style.display = "";
      } else {
        node = ui.create.div(".button.character", position);
      }
      node._link = item;
      node.link = item;
      const func = (node2, item2) => {
        const currentPlayer = game.findPlayer((current) => current.getSeatNum() === seat);
        if (currentPlayer.classList.contains("unseen_show")) {
          node2.setBackground("hidden_image", "character");
        } else if (item2 !== "unknown") {
          node2.setBackground(item2, "character");
        }
        if (node2.node) {
          node2.node.name.remove();
          node2.node.hp.remove();
          node2.node.group.remove();
          node2.node.intro.remove();
          if (node2.node.replaceButton) {
            node2.node.replaceButton.remove();
          }
        }
        node2.node = {
          name: ui.create.div(".name", node2),
          group: ui.create.div(".identity", node2),
          intro: ui.create.div(".intro", node2)
        };
        const infoitem = [currentPlayer.sex, currentPlayer.group, `${currentPlayer.hp}/${currentPlayer.maxHp}/${currentPlayer.hujia}`];
        node2.node.name.innerHTML = get.slimName(item2);
        if (lib.config.buttoncharacter_style === "default" || lib.config.buttoncharacter_style === "simple") {
          if (lib.config.buttoncharacter_style === "simple") {
            node2.node.group.style.display = "none";
          }
          node2.classList.add("newstyle");
          node2.node.name.dataset.nature = get.groupnature(get.bordergroup(infoitem));
          node2.node.group.dataset.nature = get.groupnature(get.bordergroup(infoitem), "raw");
        }
        node2.node.name.style.top = "8px";
        if (node2.node.name.querySelectorAll("br").length >= 4) {
          node2.node.name.classList.add("long");
          if (lib.config.buttoncharacter_style === "old") {
            node2.addEventListener("mouseenter", ui.click.buttonnameenter);
            node2.addEventListener("mouseleave", ui.click.buttonnameleave);
          }
        }
        node2.node.intro.innerHTML = lib.config.intro;
        if (!noclick) {
          lib.setIntro(node2);
        }
        node2.node.group.innerHTML = `<div>${get.cnNumber(seat, true)}\u53F7</div>`;
        node2.node.group.style.backgroundColor = get.translation(`${get.bordergroup(infoitem)}Color`);
      };
      node.refresh = func;
      node.refresh(node, item);
      node.link = _item;
      node.seatNumber = seat;
      node._customintro = (uiintro) => {
        uiintro.add(`${get.translation(node._link)}(\u539F${get.cnNumber(node.seatNumber, true)}\u53F7\u4F4D)`);
      };
      return node;
    }
  },
  //什么均贫卡
  zhimeng: {
    audio: 2,
    trigger: { player: "phaseAfter" },
    filter(event, player) {
      return game.hasPlayer((target) => {
        if (target === player || target.countCards("h") + player.countCards("h") === 0) {
          return false;
        }
        return true;
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5E73\u5206\u624B\u724C", (card, player2, target) => {
        if (target === player2 || target.countCards("h") + player2.countCards("h") === 0) {
          return false;
        }
        return true;
      }).set("ai", (target) => {
        const player2 = get.player();
        const pvalue = -player2.getCards("h").map((card) => get.value(card, player2)).reduce((p, c) => p + c, 0);
        const tvalue = -target.getCards("h").map((card) => get.value(card, target)).reduce((p, c) => p + c, 0) * get.sgnAttitude(player2, target);
        return (pvalue + tvalue) / 2;
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const lose_list = [];
      let cards2 = [];
      [player, target].forEach((current) => {
        const hs = current.getCards("h");
        if (hs.length) {
          cards2.addArray(hs);
          current.$throw(hs.length, 500);
          game.log(current, "\u5C06", get.cnNumber(hs.length), "\u5F20\u724C\u7F6E\u5165\u4E86\u5904\u7406\u533A");
          lose_list.push([current, hs]);
        }
      });
      if (lose_list.length) {
        await game.loseAsync({
          lose_list
        }).setContent("chooseToCompareLose");
      }
      await game.delay();
      cards2 = cards2.filterInD();
      const pcards = cards2.randomGets(Math.ceil(cards2.length / 2));
      const tcards = cards2.removeArray(pcards);
      const list = [];
      if (pcards.length) {
        list.push([player, pcards]);
        game.log(player, "\u83B7\u5F97\u4E86", get.cnNumber(pcards.length), "\u5F20\u724C");
      }
      if (tcards.length) {
        list.push([target, tcards]);
        game.log(target, "\u83B7\u5F97\u4E86", get.cnNumber(tcards.length), "\u5F20\u724C");
      }
      await game.loseAsync({
        gain_list: list,
        player,
        animate: "draw"
      }).setContent("gaincardMultiple");
    },
    ai: { threaten: 4 }
  },
  //神华佗
  wuling: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((target) => lib.skill.wuling.filterTarget(null, player, target));
    },
    filterTarget(card, player, target) {
      return !target.hasSkill("wuling_wuqinxi");
    },
    usable: 2,
    prompt: "\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u5411\u5176\u4F20\u6388\u201C\u4E94\u79BD\u620F\u201D",
    group: "wuling_die",
    async content(event, trigger, player) {
      const { target } = event;
      target.addAdditionalSkill(`wuling_${player.playerid}`, "wuling_wuqinxi");
      const next = player.chooseToMove(`\u4E94\u7075\uFF1A\u8C03\u6574\u5411${get.translation(target)}\u4F20\u6388\u7684\u201C\u4E94\u79BD\u620F\u201D\u987A\u5E8F`);
      const cards2 = [lib.skill.wuling.wuqinxi, createCard];
      next.set("list", [["", cards2]]);
      next.set("processAI", processAI);
      const result2 = await next.forResult();
      const sortedWuqinxi = result2.moved[0].map((card) => card[2]);
      game.log(target, "\u4E60\u5F97\u7684\u4E94\u79BD\u620F\u987A\u5E8F\u4E3A", `#g${sortedWuqinxi.join("\u3001")}`);
      sortedWuqinxi.unshift(sortedWuqinxi[0]);
      target.storage.wuling_wuqinxi = sortedWuqinxi;
      lib.skill.wuling.updateMark(target);
      return;
      function createCard(item, type, position, noclick, node) {
        node = ui.create.buttonPresets.vcard(lib.skill.wuling.wuqinxiMap2[item][0], type, position, noclick);
        node.node.range.innerHTML = lib.skill.wuling.wuqinxiMap2[item][1];
        node.node.range.style.bottom = "2.5px";
        node.node.range.style.width = "100%";
        node.node.range.style.right = "0%";
        node.node.range.style.textAlign = "center";
        node._link = node.link = [null, null, item];
        node._customintro = [(node2) => `\u4E94\u79BD\u620F\uFF1A${node2.link[2]}`, (node2) => lib.skill.wuling.wuqinxiMap[lib.skill.wuling.wuqinxi.indexOf(node2.link[2])].slice(2)];
        return node;
      }
      function processAI() {
        const event2 = get.event().getParent();
        const { player: player2, target: target2 } = event2;
        const spirits = [];
        let nextPlayer = player2;
        do {
          nextPlayer = nextPlayer.getNext();
          if (get.attitude(player2, nextPlayer) < 0) {
            spirits.add("\u718A");
            break;
          }
        } while (nextPlayer !== target2);
        if (!spirits.length) {
          spirits.add("\u733F");
        }
        const effectOk = get.recoverEffect(target2, player2, player2) > 0;
        const hasBadCards = target2.hasCard((card) => {
          const vcard = {
            name: card.viewAs || card.name,
            cards: [card]
          };
          return get.effect(target2, vcard, target2, target2) < -1;
        }, "j");
        if (effectOk || hasBadCards) {
          spirits.add("\u9E7F");
        }
        const others = lib.skill.wuling.wuqinxi.slice().removeArray(spirits);
        do {
          others.randomSort();
        } while (others.length > 1 && others[0] === "\u9E7F");
        return [spirits.concat(others).map((i) => ["", "", i])];
      }
    },
    wuqinxi: ["\u864E", "\u9E7F", "\u718A", "\u733F", "\u9E64"],
    wuqinxiMap: ["\u864E\uFF1A\u5F53\u4F60\u4F7F\u7528\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u7684\u724C\u5BF9\u76EE\u6807\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+1\u3002", "\u9E7F\uFF1A\u2460\u5F53\u4F60\u83B7\u5F97\u6B64\u6548\u679C\u65F6\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u5F03\u7F6E\u5224\u5B9A\u533A\u7684\u6240\u6709\u724C\u3002\u2461\u4F60\u4E0D\u80FD\u6210\u4E3A\u5EF6\u65F6\u9526\u56CA\u724C\u7684\u76EE\u6807\u3002", "\u718A\uFF1A\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3-1\u3002", "\u733F\uFF1A\u5F53\u4F60\u83B7\u5F97\u6B64\u6548\u679C\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u83B7\u5F97\u5176\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u724C\u3002", "\u9E64\uFF1A\u5F53\u4F60\u83B7\u5F97\u6B64\u6548\u679C\u65F6\uFF0C\u4F60\u6478\u4E09\u5F20\u724C\u3002"],
    wuqinxiMap2: {
      \u864E: ["wuqinxi_hu", "\u7528\u724C\u52A0\u4F24"],
      \u9E7F: ["wuqinxi_lu", "\u5F03\u5224\u5B9A\u56DE\u8840"],
      \u718A: ["wuqinxi_xiong", "\u51CF\u4F24"],
      \u733F: ["wuqinxi_yuan", "\u5077\u88C5\u5907\u724C"],
      \u9E64: ["wuqinxi_he", "\u6478\u4E09\u5F20\u724C"]
    },
    updateMark(player) {
      let wuqinxi = player.storage.wuling_wuqinxi;
      if (!wuqinxi) {
        return;
      }
      wuqinxi.shift();
      let curMark = wuqinxi[0];
      if (!curMark) {
        for (const skill in player.additionalSkills) {
          if (!skill.startsWith("wuling_")) {
            continue;
          }
          player.removeAdditionalSkill(skill);
        }
        game.log(player, "\u5B8C\u6210\u4E86\u4E94\u79BD\u620F\u7684\u64CD\u7EC3");
        return;
      }
      game.log(player, "\u83B7\u5F97\u4E86", `#g\u3010${curMark}\u3011`, "\u6807\u8BB0");
      player.markSkill("wuling_wuqinxi");
      game.broadcastAll(
        (player2, curMark2) => {
          if (player2.marks.wuling_wuqinxi) {
            player2.marks.wuling_wuqinxi.firstChild.innerHTML = curMark2;
          }
        },
        player,
        curMark
      );
      let next = game.createEvent("wuling_change");
      next.player = player;
      next.setContent("emptyEvent");
    },
    ai: {
      order: 7,
      threaten: 5,
      result: { target: 1 }
    },
    derivation: "wuling_wuqinxi",
    subSkill: {
      wuqinxi: {
        nopop: true,
        charlotte: true,
        intro: {
          markcount: () => 0,
          mark(dialog, storage) {
            const wuqinxiMap = lib.skill.wuling.wuqinxiMap;
            const str = `<li>\u5F53\u524D\u6548\u679C\uFF1A${storage[0]}<br><li>${wuqinxiMap.find((str3) => storage[0] === str3[0]).slice(2)}<br>`;
            dialog.addText(str, false);
            const str2 = `<div class="text center">\u201C\u4E94\u79BD\u620F\u201D\u987A\u5E8F\uFF1A<br>${storage.join(" ")}</div>`;
            dialog.addText(str2);
            if (storage.length > 1) {
              const str3 = `<div class="text" style="font-size:10px; ">[\u4E0B\u4E00\u6548\u679C] ${wuqinxiMap.find((str4) => storage[1] === str4[0])}<br></div>`;
              dialog.add(str3);
            }
          }
        },
        mod: {
          targetEnabled(card, player, target) {
            if (get.type(card) === "delay" && target.storage.wuling_wuqinxi && target.storage.wuling_wuqinxi[0] === "\u9E7F") {
              return false;
            }
          }
        },
        trigger: {
          source: "damageBegin1",
          player: ["phaseZhunbeiBegin", "damageBegin4", "wuling_change"]
        },
        filter(event, player, name) {
          const wuqinxi = player.storage.wuling_wuqinxi && player.storage.wuling_wuqinxi[0];
          if (!wuqinxi) {
            return false;
          }
          if (event.name === "phaseZhunbei") {
            return true;
          }
          switch (name) {
            case "damageBegin1": {
              if (wuqinxi !== "\u864E" || !event.card) {
                return false;
              }
              const evt = event.getParent("useCard");
              return (evt == null ? void 0 : evt.targets.length) === 1 && evt.targets.includes(event.player);
            }
            case "damageBegin4":
              return wuqinxi === "\u718A" && !player.hasSkill("wuling_xiong");
            default:
              switch (wuqinxi) {
                case "\u9E7F":
                  return player.isDamaged() || player.countCards("j") > 0;
                case "\u9E64":
                  return true;
                case "\u733F":
                  return game.hasPlayer((target) => target !== player && target.hasGainableCards(player, "e"));
                default:
                  return false;
              }
          }
        },
        forced: true,
        onremove: true,
        async content(event, trigger, player) {
          let wuqinxi = player.storage.wuling_wuqinxi[0];
          if (trigger.name === "phaseZhunbei") {
            lib.skill.wuling.updateMark(player);
            return;
          }
          let name = event.triggername;
          switch (name) {
            case "damageBegin1":
              player.line(trigger.player);
              trigger.num++;
              break;
            case "damageBegin4":
              player.addTempSkill("wuling_xiong");
              trigger.num--;
              break;
            default:
              switch (wuqinxi) {
                case "\u9E7F":
                  await player.recover();
                  await player.discard(player.getCards("j"), player);
                  break;
                case "\u9E64":
                  await player.draw(3);
                  break;
                case "\u733F": {
                  const { targets } = await player.chooseTarget("\u4E94\u79BD\u620F\uFF1A\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u88C5\u5907\u724C", (card, player2, target) => target !== player2 && target.hasGainableCards(player2, "e"), true).set("ai", (target) => {
                    let player2 = _status.event.player;
                    let att = get.attitude(player2, target);
                    let eff = 0;
                    target.getCards("e", (card) => {
                      let val = get.value(card, target);
                      eff = Math.max(eff, -val * att);
                    });
                    return eff;
                  }).forResult();
                  if (targets == null ? void 0 : targets.length) {
                    player.line(targets, "green");
                    await player.gainPlayerCard(targets[0], "e", true);
                  }
                  break;
                }
              }
              break;
          }
        },
        ai: {
          effect: {
            target(card, player, target) {
              const wuqinxi = target.storage.wuling_wuqinxi;
              if (!wuqinxi || !wuqinxi.length) {
                return;
              }
              const curWuqinxi = wuqinxi[0];
              const nextWuqinxi = wuqinxi[1];
              if (nextWuqinxi === "\u9E7F" && get.type(card) === "delay") {
                return "zerotarget";
              }
              if (curWuqinxi !== "\u718A" || player.hasSkill("wuling_xiong")) {
                return;
              }
              if (player.hasSkillTag("jueqing", false, target)) {
                return;
              }
              let num = get.tag(card, "damage");
              if (num) {
                if (num > 1) {
                  return 0.5;
                }
                return 0;
              }
            }
          }
        }
      },
      xiong: { charlotte: true },
      die: {
        trigger: { player: "die" },
        filter(event, player) {
          return game.hasPlayer((current) => current.additionalSkills[`wuling_${player.playerid}`]);
        },
        forced: true,
        locked: false,
        forceDie: true,
        async content(event, trigger, player) {
          const targets = game.filterPlayer((current) => Reflect.has(current.additionalSkills, `wuling_${player.playerid}`));
          player.line(targets);
          targets.forEach((current) => current.removeAdditionalSkill(`wuling_${player.playerid}`));
        }
      }
    }
  },
  youyi: {
    init(player) {
      player.storage.renku = true;
    },
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return _status.renku.length > 0;
    },
    prompt: "\u5C06\u4EC1\u533A\u6240\u6709\u724C\u7F6E\u5165\u5F03\u724C\u5806\uFF0C\u4EE4\u6240\u6709\u89D2\u8272\u5404\u56DE\u590D1\u70B9\u4F53\u529B",
    async content(event, trigger, player) {
      const cards2 = _status.renku.slice();
      const next = game.cardsDiscard(cards2);
      next.fromRenku = true;
      await next;
      player.$throw(cards2, 1e3);
      game.log(cards2, "\u4ECE\u4EC1\u5E93\u8FDB\u5165\u4E86\u5F03\u724C\u5806");
      const targets = game.filterPlayer(() => true);
      player.line(targets);
      await Promise.all(targets.map((target) => target.recover()));
    },
    ai: {
      order(item, player) {
        return get.order({ name: "taoyuan" }, player);
      },
      result: {
        player(player) {
          return Math.max(
            0,
            game.filterPlayer().reduce((num, target) => num + get.recoverEffect(target, player, player), 0)
          );
        }
      }
    },
    group: "youyi_put",
    subSkill: {
      put: {
        audio: "youyi",
        trigger: { player: "phaseDiscardEnd" },
        filter(event, player) {
          return lib.skill.twlijian.getCards(event).length;
        },
        prompt2(event, player) {
          return `\u5C06${get.translation(lib.skill.twlijian.getCards(event))}\u7F6E\u5165\u4EC1\u533A`;
        },
        async content(event, trigger, player) {
          const cards2 = lib.skill.twlijian.getCards(trigger);
          game.log(player, "\u5C06", cards2, "\u7F6E\u4E8E\u4E86\u4EC1\u5E93");
          game.cardsGotoSpecial(cards2, "toRenku");
        }
      }
    }
  },
  // 手杀神马超
  yuli: {
    audio: 6,
    trigger: {
      source: "damageBegin1",
      player: "damageBegin4"
    },
    filter(event, player, name) {
      return name === "damageBegin1" || event.hasNature("thunder");
    },
    forced: true,
    direct: true,
    logAudio(event) {
      if (typeof event === "number") {
        return `yuli${event}.mp3`;
      }
      return 2;
    },
    async content(event, trigger, player) {
      switch (event.triggername) {
        case "damageBegin1":
          if (!trigger.hasNature("thunder")) {
            player.logSkill("yuli");
            game.setNature(trigger, "thunder");
          } else {
            player.logSkill("yuli", null, null, null, [get.rand(3, 4)]);
            trigger.num++;
          }
          updateState(player, "atk");
          break;
        case "damageBegin4":
          player.logSkill("yuli", null, null, null, [get.rand(5, 6)]);
          trigger.cancel();
          await player.draw(trigger.num);
          updateState(player, "def");
          break;
      }
      return;
      function updateState(player2, type) {
        if (!player2.awakenedSkills.includes("jimie")) {
          return;
        }
        switch (type) {
          case "atk":
            player2.markAuto("yuli", ["atk"]);
            game.log(player2, "\u89E6\u53D1\u4E86", "#g\u3010\u9A6D\u96F3\u3011", "\u7684\u7B2C\u4E00\u9879");
            break;
          case "def":
            player2.markAuto("yuli", ["def"]);
            game.log(player2, "\u89E6\u53D1\u4E86", "#g\u3010\u9A6D\u96F3\u3011", "\u7684\u7B2C\u4E8C\u9879");
            break;
        }
        if (["atk", "def"].every((item) => player2.getStorage("yuli").includes(item)) && player2.hasSkill("jimie", null, false, false)) {
          player2.logSkill("jimie", null, null, null, [get.rand(3, 4)]);
          player2.refreshSkill("jimie");
          player2.setStorage("yuli", [], true);
        }
      }
    },
    onremove: true,
    intro: {
      content(storage = [], player) {
        if (!(storage == null ? void 0 : storage.length)) {
          return "\u5C1A\u672A\u89E6\u53D1\u3010\u9A6D\u96F3\u3011\u7684\u4EFB\u4E00\u9879";
        }
        let str = "\u5DF2\u89E6\u53D1\u3010\u9A6D\u96F3\u3011\u7684";
        if (storage.includes("atk")) {
          str += "\u7B2C\u4E00\u9879";
          if (storage.includes("def")) {
            str += "\u548C";
          }
        }
        if (storage.includes("def")) {
          str += "\u7B2C\u4E8C\u9879";
        }
        return str;
      }
    },
    ai: {
      nothunder: true,
      effect: {
        target(card, player, target, current) {
          if (get.tag(card, "thunderDamage")) {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  tingwei: {
    audio: 4,
    trigger: { player: "useCardToPlayered" },
    filter(event) {
      var _a;
      return event.isFirstTarget && ((_a = event.card) == null ? void 0 : _a.name) === "sha";
    },
    logAudio(event) {
      if (typeof event === "number") {
        return `tingwei${event}.mp3`;
      }
      return 2;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget(_card, _player, target) {
          const event2 = get.event();
          return event2.targets.includes(target);
        },
        ai(target) {
          const player2 = get.player();
          const trigger2 = get.event().getTrigger();
          const att = get.attitude(player2, target);
          if (att >= 0) {
            return -1;
          }
          let score = 0;
          const nature = get.nature(trigger2.card);
          const damage = get.damageEffect(target, player2, player2, nature);
          if (damage > 0) {
            score += damage * 1.8;
            if (target.hp <= 2) {
              score += 2;
            }
          }
          const skills2 = target.getSkills(null, false, false).filter((skill) => {
            const info = get.info(skill);
            return info && !info.locked && !info.charlotte;
          });
          score += skills2.length * 1.2;
          const equips1 = target.getGainableCards(player2, "e");
          const equips2 = target.getGainableCards(player2, "h", (card) => card.isKnownBy(player2) && get.type(card) === "equip");
          const equips = equips1.concat(equips2);
          if (equips.length) {
            const values = equips.reduce((sum, card) => sum + get.value(card, target), 0) / equips.length;
            score += Math.min(3, values);
          }
          const cards2 = target.countDiscardableCards(target, "he");
          if (cards2) {
            score += Math.min(3, 1 + 4 / cards2);
          }
          if (!target.isLinked()) {
            score += 0.8;
            if (game.hasPlayer((current) => current !== target && current.isLinked())) {
              score += 0.8;
            }
            if (nature) {
              score += 0.6;
            }
          }
          score *= Math.max(1, -att / 3);
          return score;
        }
      }).set("targets", trigger.targets).forResult();
    },
    logTarget: "targets",
    async content(event, trigger, player) {
      var _a, _b;
      player.addMark("tingwei", 4);
      const target = event.targets[0];
      const result2 = await target.chooseButton({
        createDialog: [
          "\u9706\u5A01\uFF1A\u8BF7\u9009\u62E9\u4EFB\u610F\u9879\uFF0C\u82E5\u70B9\u51FB\u201C\u53D6\u6D88\u201D\uFF0C\u5219\u4F60\u6A2A\u7F6E",
          [
            [
              ["fengyin", "\u975E\u9501\u5B9A\u6280\u5931\u6548\u81F3\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F"],
              ["equip", `\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u88C5\u5907\u724C`],
              ["damage", `${get.translation(trigger.card)}\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3+1`],
              ["discard", "\u968F\u673A\u5F03\u4E24\u5F20\u724C"]
            ],
            "textbutton"
          ]
        ],
        filterButton(button, player2) {
          const source = get.event().source;
          const link = button.link;
          const selected = ui.selected.buttons.map((button2) => button2.link);
          switch (link) {
            case "fengyin":
              return !player2.hasSkill("tingwei_fengyin");
            case "equip": {
              const hasEquip = player2.hasGainableCards(source, "he", { type: "equip" });
              if (!hasEquip) {
                return false;
              }
              if (!selected.includes("discard")) {
                return true;
              }
              return player2.hasGainableCards(source, "he", (card) => get.type(card) === "equip" && player2.hasDiscardableCards(player2, "he", (cardx) => cardx !== card));
            }
            case "discard": {
              const hasCard = player2.hasDiscardableCards(player2, "he");
              if (!hasCard) {
                return false;
              }
              if (!selected.includes("equip")) {
                return true;
              }
              return player2.hasGainableCards(source, "he", (card) => get.type(card) === "equip" && player2.hasDiscardableCards(player2, "he", (cardx) => cardx !== card));
            }
            default:
              return true;
          }
        },
        selectButton: [1, 4],
        processAI() {
          const event2 = get.event();
          const target2 = event2.player;
          const player2 = event2.source;
          const parent = event2.getParent();
          if (parent == null) {
            return {
              bool: false
            };
          }
          const trigger2 = parent.getTrigger();
          const resultLinks = [];
          const removeMarkValue = getTingValue(player2, target2);
          const costs = Array(4).fill(0);
          if (target2.hasSkill("tingwei_fengyin")) {
            costs[0] = Infinity;
          } else {
            const skills2 = target2.getSkills(null, false, false).filter((skill) => {
              const info = get.info(skill);
              return info && !info.locked && !info.charlotte;
            });
            costs[0] = skills2.length * 1.2;
            if (skills2.length >= 2) {
              costs[0] += 1;
            }
          }
          const equips = target2.getGainableCards(player2, "he", { type: "equip" });
          if (equips.length) {
            costs[1] = Math.min(4, equips.reduce((sum, card2) => sum + get.value(card2, target2), 0) / equips.length);
          } else {
            costs[1] = Infinity;
          }
          const card = trigger2.card;
          const damageEff = get.damageEffect(target2, player2, target2, get.nature(card));
          if (damageEff < 0) {
            costs[2] = -damageEff * 1.8;
            if (target2.hp <= 2) {
              costs[2] += 3;
            }
            if (target2.hp <= 1) {
              costs[2] += 5;
            }
          } else {
            costs[2] = -damageEff;
          }
          const cards2 = target2.getDiscardableCards(target2, "he");
          if (cards2.length) {
            const values = cards2.reduce((sum, card2) => sum + get.value(card2, target2), 0) / cards2.length;
            costs[3] = Math.min(4, 1 + 4 / values);
            if (cards2.length <= 3) {
              costs[3] += 2;
            }
          } else {
            costs[3] = Infinity;
          }
          const links2 = ["fengyin", "equip", "damage", "discard"];
          for (const [i, cost] of costs.entries()) {
            if (removeMarkValue > cost) {
              resultLinks.push(links2[i]);
            }
          }
          if (resultLinks.includes("equip") && resultLinks.includes("discard")) {
            if (!equips.some((card2) => cards2.some((cardx) => cardx !== card2))) {
              const att = get.attitude(target2, player2);
              if (att > 0) {
                resultLinks.remove("discard");
              } else {
                resultLinks.remove("equip");
              }
            }
          }
          if (!resultLinks.length && !target2.isLinked()) {
            let linkCost = 1;
            if (game.hasPlayer((current) => current !== target2 && get.attitude(target2, current) > 0 && current.isLinked())) {
              linkCost += 1;
            }
            if (get.nature(trigger2.card)) {
              linkCost += 1;
            }
            if (get.damageEffect(target2, player2, target2, "fire") < 0) {
              linkCost += 0.8;
            }
            if (get.damageEffect(target2, player2, target2, "thunder") < 0) {
              linkCost += 0.8;
            }
            const minCost = Math.min(...costs);
            const index = costs.indexOf(minCost);
            if (linkCost > minCost) {
              resultLinks.push(links2[index]);
            }
          }
          if (resultLinks.length) {
            return {
              bool: true,
              links: resultLinks
            };
          }
          return {
            bool: false
          };
          function getTingValue(player3, target3) {
            if (!player3.hasSkill("jimie")) {
              return 0;
            }
            if (player3.awakenedSkills.includes("jimie") && !player3.hasSkill("yuli")) {
              return 0;
            }
            if (get.attitude(target3, player3) > 0) {
              return -1;
            }
            const mark = player3.countMark("tingwei");
            let value = 1;
            if (mark >= 5) {
              value += 7;
            } else if (mark === 4) {
              value += 4;
            } else if (mark === 3) {
              value += 2.5;
            } else if (mark === 2) {
              value += 1.5;
            }
            if (_status.currentPhase === player3) {
              value += 2;
            }
            value += Math.min(5, getTingThreat(player3, target3));
            return value;
          }
          function getTingThreat(player3, target3) {
            let threat = 0;
            for (const current of game.filterPlayer((current2) => current2 === target3 || get.attitude(target3, current2) > 0)) {
              const damage = get.damageEffect(current, player3, target3);
              if (damage < 0) {
                threat = Math.max(threat, -damage * Math.max(1, current.maxHp / 2));
              }
            }
            return threat;
          }
        }
      }).set("source", player).forResult();
      if (!(result2 == null ? void 0 : result2.bool) || !((_a = result2.links) == null ? void 0 : _a.length)) {
        player.logSkill("tingwei", [target], null, null, [get.rand(3, 4)]);
        await target.link(true);
        return;
      }
      const links = ["fengyin", "equip", "damage", "discard"];
      player.removeMark("tingwei", result2.links.length);
      for (const link of links) {
        if (!result2.links.includes(link)) {
          continue;
        }
        switch (link) {
          case "fengyin":
            target.addTempSkill("tingwei_fengyin", { player: "phaseEnd" });
            break;
          case "equip": {
            await target.chooseToGive({
              prompt: `\u8BF7\u9009\u62E9\u8981\u4EA4\u7ED9${get.translation(player)}\u7684\u88C5\u5907\u724C`,
              target: player,
              filterCard(card) {
                const event2 = get.event();
                const target2 = get.player();
                if (get.type(card) !== "equip") {
                  return false;
                }
                if (!event2.discarding) {
                  return true;
                }
                return target2.hasDiscardableCards(target2, "he", (cardx) => cardx !== card);
              },
              position: "he",
              forced: true
            }).set("discarding", result2.links.includes("discard"));
            break;
          }
          case "damage": {
            const id = target.playerid;
            if (id == null) {
              break;
            }
            const map = (_b = trigger.getParent()) == null ? void 0 : _b.customArgs;
            if (map == null) {
              break;
            }
            if (!map[id]) {
              map[id] = {};
            }
            if (typeof map[id].extraDamage !== "number") {
              map[id].extraDamage = 0;
            }
            map[id].extraDamage++;
            break;
          }
          case "discard": {
            await target.randomDiscard({ position: "he", num: 2 });
            break;
          }
        }
      }
      return;
    },
    marktext: "\u9706",
    intro: {
      name: "\u9706",
      content: "mark"
    },
    subSkill: {
      fengyin: {
        inherit: "fengyin"
      }
    }
  },
  jimie: {
    audio: 4,
    trigger: { player: "phaseUseEnd" },
    limited: true,
    skillAnimation: true,
    filter(_event, player) {
      return player.countMark("tingwei") >= 6;
    },
    logAudio(event) {
      if (typeof event === "number") {
        return `jimie${event}.mp3`;
      }
      return 2;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt(event.skill),
        prompt2: "\u5F03\u7F6E6\u679A\u201C\u9706\u201D\u6807\u8BB0\uFF0C\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u6210\u7B49\u4E8E\u5176\u4F53\u529B\u4E0A\u9650\u7684\u4F24\u5BB3",
        ai(target) {
          const player2 = get.player();
          return get.damageEffect(target, player2, player2);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      player.awakenSkill("jimie");
      player.removeMark("tingwei", 6);
      const target = event.targets[0];
      await target.damage({ num: target.maxHp });
      player.setStorage("yuli", [], true);
    },
    ai: { combo: "tingwei" }
  },
  //手杀神姜维
  mbtiantao: {
    audio: 2,
    trigger: {
      player: "phaseJieshuBegin"
    },
    forced: true,
    async content(event, trigger, player) {
      var _a, _b, _c;
      const position = ["h", "e", "j"];
      const map = { h: "\u624B\u724C\u533A", e: "\u88C5\u5907\u533A", j: "\u5224\u5B9A\u533A" };
      let list = position.map((i) => map[i]);
      let result2;
      result2 = await player.chooseControl({ controls: list }).set("prompt", `###${get.translation(event.name)}\uFF1A\u9009\u62E9\u4E00\u4E2A\u533A\u57DF\u5E76\u5F03\u7F6E\u5176\u4E2D\u6240\u6709\u724C###\u7136\u540E\u9009\u62E9\u5F03\u7F6E\u4EFB\u610F\u540D\u5176\u4ED6\u89D2\u8272\u5BF9\u5E94\u533A\u57DF\u5185\u7684\u5404\u4E00\u5F20\u724C\u3002`).set("ai", (event2, player2) => {
        const targets = game.filterPlayer((current) => current !== player2);
        const { position: position2, controls } = get.event();
        const list2 = {};
        for (const pos2 of position2) {
          let info = targets.filter((target) => target.countDiscardableCards(player2, pos2)).reduce((sum, target) => {
            const eff = get.effect(target, { name: "guohe_copy", position: pos2 }, player2, player2);
            return eff > 0 ? sum + eff : sum;
          }, 0);
          list2[pos2] = info - (pos2 === "j" ? -1 : 1) * get.value(player2.getDiscardableCards(player2, pos2));
        }
        let choice = Object.entries(list2).sort((a, b) => b[1] - a[1])[0];
        return { h: "\u624B\u724C\u533A", e: "\u88C5\u5907\u533A", j: "\u5224\u5B9A\u533A" }[choice[0]];
      }).set("position", position).forResult();
      if (!(result2 == null ? void 0 : result2.control) || result2.control === "cancel2") {
        return;
      }
      const pos = { \u624B\u724C\u533A: "h", \u88C5\u5907\u533A: "e", \u5224\u5B9A\u533A: "j" }[result2.control];
      let doneList = /* @__PURE__ */ new Map();
      result2 = await player.modedDiscard(player.getCards(pos)).forResult();
      if ((_a = result2 == null ? void 0 : result2.cards) == null ? void 0 : _a.length) {
        doneList.set(player, result2.cards);
      }
      if (game.hasPlayer((current) => current != player && current.hasDiscardableCards(player, pos))) {
        result2 = await player.chooseTarget({
          prompt: `\u5929\u6D9B\uFF1A\u9009\u62E9\u4EFB\u610F\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u5F03\u7F6E\u5176${{ h: "\u624B\u724C\u533A", e: "\u88C5\u5907\u533A", j: "\u5224\u5B9A\u533A" }[pos]}\u5185\u7684\u4E00\u5F20\u724C`,
          filterTarget(card, player2, target) {
            return player2 != target && target.hasDiscardableCards(player2, get.event().pos);
          },
          selectTarget: [1, Infinity],
          ai(target) {
            const { pos: pos2, player: player2 } = get.event();
            return get.effect(target, { name: "guohe_copy", position: pos2 }, player2, player2);
          },
          forced: true
        }).set("pos", pos).forResult();
        if ((result2 == null ? void 0 : result2.bool) && ((_b = result2.targets) == null ? void 0 : _b.length)) {
          const targets = result2.targets;
          player.line(targets);
          for (const target of targets) {
            result2 = await player.discardPlayerCard({ target, position: pos, forced: true }).forResult();
            if ((result2 == null ? void 0 : result2.bool) && ((_c = result2.links) == null ? void 0 : _c.length)) {
              doneList.set(target, result2.links);
            }
          }
        }
      }
      if ([...doneList.keys()].length) {
        const targets = [...doneList.entries()].filter(([_, cards2]) => !cards2.some((card) => get.name(card) === "sha")).map(([target]) => target);
        await game.doAsyncInOrder(targets.sortBySeat(), async (target) => target.loseHp());
      }
    }
  },
  mbxinghun: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    manualConfirm: true,
    async content(event, trigger, player) {
      var _a;
      const num = 5;
      const cards2 = get.cards(num, true);
      let result2 = await player.chooseToMove_new("\u661F\u9B42\uFF1A\u9009\u62E9\u4EFB\u610F\u5F20\u624B\u724C\u8FDB\u884C\u4EA4\u6362", true).set("list", [
        ["\u724C\u5806\u9876\u7684\u724C", cards2],
        ["\u4F60\u7684\u624B\u724C", player.getCards("h")]
      ]).set("filterMove", (from, to, moved) => typeof to !== "number").set("processAI", (list) => {
        const player2 = get.player();
        let cards3 = list.map((i) => i[1]).flat().sort((a, b) => get.value(b, player2) - get.value(a, player2));
        let sha = cards3.filter((card) => get.name(card, player2) === "sha");
        cards3.removeArray(sha);
        const hs = [];
        let num2 = Math.ceil(sha.length / 2);
        if (num2 <= player2.countCards("h")) {
          hs.addArray(sha.slice(0, num2));
          sha.removeArray(hs);
        }
        if (hs.length < player2.countCards("h")) {
          hs.addArray(cards3.slice(0, player2.countCards("h") - hs.length));
          cards3.removeArray(hs);
        }
        const top = sha.concat(cards3);
        return [top, hs];
      }).forResult();
      if (result2 == null ? void 0 : result2.bool) {
        await game.loseAsync({
          player,
          cards: result2.moved.flat(),
          moved: result2.moved
        }).setContent(async (event2, trigger2, player2) => {
          const { cards: cards3, moved } = event2;
          const hs = player2.getCards("h");
          const gain = moved[1].filter((card) => !hs.includes(card));
          const puts = moved[0].filter((card) => hs.includes(card));
          const originPile = cards3.slice().removeArray(hs);
          if (puts.length) {
            player2.$throw(puts.length, 1e3);
            await player2.lose(puts, ui.ordering).set("getlx", false);
          }
          await game.cardsGotoOrdering(originPile);
          if (gain.length) {
            await player2.gain(gain, "draw").set("getlx", false);
          }
          await game.cardsGotoPile(moved[0].slice().reverse(), ["insert_card", true]);
          game.addCardKnower(moved[0], player2);
        });
      }
      if (!game.hasPlayer((current) => current !== player)) {
        return;
      }
      result2 = await player.chooseTarget(`\u661F\u9B42\uFF1A\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4EE4\u5176\u5C55\u793A\u724C\u5806\u9876\u548C\u4F60\u7684\u624B\u724C\u5171\u8BA1${get.cnNumber(num)}\u5F20\u724C`, true).set("filterTarget", (_, player2, target) => target !== player2).set("ai", (target) => {
        const { player: player2 } = get.event();
        return get.effect(target, { name: "sha" }, player2, player2);
      }).forResult();
      if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.targets) == null ? void 0 : _a.length)) {
        const [target] = result2.targets;
        player.line(target, "thunder");
        let showCards = [];
        const top = get.cards(5, true);
        if (player.countCards("h")) {
          const dialog = [];
          dialog.push("\u661F\u9B42\uFF1A\u8BF7\u9009\u62E9\u4E94\u5F20\u724C");
          dialog.add(`<div class="text center">${get.translation(player)}\u7684\u624B\u724C</div>`);
          if (target.hasSkillTag("viewHandcard", null, player, true)) {
            dialog.push(player.getCards("h"));
          } else {
            dialog.push([player.getCards("h"), "blank"]);
          }
          dialog.addArray([`<div class="text center">\u724C\u5806\u9876</div>`, [top, "blank"]]);
          const result3 = await target.chooseButton(5, true).set("createDialog", dialog).set("top", top).set("target", player).set("ai", () => Math.random()).forResult();
          showCards = (result3 == null ? void 0 : result3.links) || [];
        } else {
          showCards = top;
        }
        await target.showCards(showCards, `${get.translation(target)}\u56E0\u3010${get.translation(event.name)}\u3011\u5C55\u793A`).set("customButton", (button, event2) => {
          var _a2;
          if ((_a2 = event2.top) == null ? void 0 : _a2.includes(button.link)) {
            game.createButtonCardsetion("\u724C\u5806\u9876", button);
          }
        }).set("top", top).set("delay_time", 5);
        if (showCards.some((card) => get.name(card) === "sha")) {
          let sha = showCards.filter((card) => get.name(card) === "sha");
          while (sha.length) {
            let card = sha.shift();
            if (player.canUse(card, target, false, false)) {
              if (top.includes(card)) {
                top.remove(card);
              }
              await player.useCard(card, target, false);
            }
          }
        }
      }
    },
    ai: {
      order(item, player) {
        if (player.countCards("hs", (card) => get.tag(card, "draw"))) {
          return 1;
        }
        return 20;
      },
      result: {
        player(player) {
          if (!game.hasPlayer((current) => current !== player && get.effect(current, { name: "sha" }, player, player) > 0)) {
            return 0;
          }
          return 1;
        }
      }
    }
  },
  mbshenpei: {
    audio: 2,
    limited: true,
    skillAnimation: true,
    animationColor: "metal",
    derivation: ["mbhuitian"],
    trigger: {
      player: "dying"
    },
    check(event, player) {
      return !player.canSave(player) || player.countCards("hs", (card) => get.tag(card, "save")) <= -player.hp;
    },
    async content(event, trigger, player) {
      var _a;
      player.awakenSkill(event.name);
      const num = game.getAllGlobalHistory("everything", (evt) => {
        if (evt.name !== "dying" || evt.player !== player) {
          return false;
        }
        return true;
      }).length;
      if (num > 0) {
        await player.recover(num);
        if (!game.hasPlayer((current) => current != player)) return;
        const result2 = await player.chooseTarget(`\u795E\u9708\uFF1A\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5BF9\u5176\u9020\u6210${num}\u70B9\u96F7\u7535\u4F24\u5BB3`, true, lib.filter.notMe).set("ai", (target) => {
          const { player: player2 } = get.event();
          return get.damageEffect(target, player2, player2, "thunder");
        }).forResult();
        if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.targets) == null ? void 0 : _a.length)) {
          player.line(result2.targets, "thunder");
          await result2.targets[0].damage(num, "thunder");
        }
      }
      await player.addSkills("mbhuitian");
    }
  },
  mbhuitian: {
    audio: 4,
    trigger: {
      global: ["roundStart", "phaseEnd"]
    },
    filter(event, player, name) {
      if (name === "roundStart") {
        return player.hasAllHistory("useSkill", (evt) => evt.skill === "mbhuitian");
      }
      return event.player.getHp() > player.getHp();
    },
    async cost(event, trigger, player) {
      if (event.triggername === "roundStart") {
        event.result = {
          bool: true,
          die: true
        };
      } else {
        event.result = await player.chooseBool(get.prompt2(event.skill)).set(
          "choice",
          (() => {
            if (player.hasAllHistory("useSkill", (evt) => evt.skill === "mbhuitian")) {
              return true;
            }
            let targets = game.filterPlayer((current) => current !== player, void 0, true);
            if (!targets.length) {
              return false;
            }
            if (!trigger.player.getHistory().isRound) {
              return false;
            }
            return targets.every((current) => {
              let att = get.attitude(player, current);
              return att < -1 || att > 1;
            });
          })()
        ).forResult();
      }
    },
    logAudio: (a, b, c, d, costResult) => costResult.die ? ["mbhuitian3.mp3", "mbhuitian4.mp3"] : 2,
    async content(event, tigger, player) {
      if (event.triggername === "roundStart") {
        await player.die();
      } else {
        await player.draw();
        player.insertPhase(event.name);
      }
    }
  },
  //刘巴
  duanbi: {
    limited: true,
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      let num1 = 0;
      let num2 = 0;
      const count = game.countPlayer((current) => {
        num1 += current.countCards("h");
        num2++;
        return current !== player;
      });
      return count > 0 && num1 > num2 * 2;
    },
    filterTarget: true,
    selectTarget: -1,
    multitarget: true,
    multiline: true,
    skillAnimation: true,
    animationColor: "orange",
    async content(event, trigger, player) {
      var _a;
      player.awakenSkill(event.name);
      const cards2 = [];
      const targets = event.targets.sortBySeat();
      targets.remove(player);
      for (const target2 of targets) {
        const num = Math.min(3, Math.floor(target2.countCards("h") / 2));
        if (num <= 0) {
          continue;
        }
        const result3 = await target2.chooseToDiscard({
          selectCard: num,
          position: "h",
          forced: true
        }).forResult();
        if (result3.bool && Array.isArray(result3.cards)) {
          cards2.addArray(result3.cards);
        }
      }
      const cards22 = cards2.filter((card) => get.position(card, true) === "d");
      if (!cards22.length) {
        return;
      }
      const gainText = cards22.length > 3 ? "\u968F\u673A\u83B7\u5F97\u4E09" : `\u83B7\u5F97${get.cnNumber(cards22.length)}`;
      const result2 = await player.chooseTarget({
        prompt: `\u662F\u5426\u4EE4\u4E00\u540D\u89D2\u8272${gainText}\u5F20\u88AB\u5F03\u7F6E\u7684\u724C\uFF1F`,
        ai(target2) {
          const player2 = get.player();
          let att = get.attitude(player2, target2);
          if (target2.hasSkillTag("nogain")) {
            att /= 10;
          }
          if (target2.hasJudge("lebu")) {
            att /= 4;
          }
          return att * Math.sqrt(Math.max(1, 5 - target2.countCards("h")));
        }
      }).forResult();
      if (!(result2 == null ? void 0 : result2.bool) || !((_a = result2.targets) == null ? void 0 : _a.length)) {
        return;
      }
      const target = result2.targets[0];
      player.line(target, "fire");
      await target.gain({
        cards: cards22.randomGets(3),
        animate: "gain2"
      });
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          if (player === target) {
            return 3;
          }
          return -Math.min(3, Math.floor(target.countCards("h") / 2));
        }
      }
    }
  },
  tongduo: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    usable: 1,
    filter(event, player) {
      return player !== event.player && event.targets.length === 1 && game.hasPlayer((current) => current.countCards("he") > 0);
    },
    async cost(event, trigger, player) {
      event.result = await await player.chooseTarget({
        prompt: get.prompt("tongduo"),
        prompt2: "\u4EE4\u4E00\u540D\u89D2\u8272\u91CD\u94F8\u4E00\u5F20\u724C",
        filterTarget(card, player2, target) {
          return target.hasCards("he", lib.filter.cardRecastable);
        },
        ai(target) {
          return get.attitude(_status.event.player, target) * Math.min(3, Math.floor(target.countCards("h", lib.filter.cardRecastable) / 2));
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0];
      if (!target.hasCards("he", lib.filter.cardRecastable)) {
        return;
      }
      const result2 = await target.chooseCard({
        prompt: "\u8BF7\u91CD\u94F8\u4E00\u5F20\u724C",
        filterCard(card, player2) {
          return lib.filter.cardRecastable(card, player2);
        },
        position: "he",
        forced: true
      }).forResult();
      if (!(result2 == null ? void 0 : result2.bool) || !((_a = result2.cards) == null ? void 0 : _a.length)) {
        return;
      }
      await target.recast(result2.cards);
    }
  },
  //朱儁
  yangjie: {
    audio: 2,
    group: ["yangjie_add"],
    enable: "phaseUse",
    prompt: "\u6478\u4E00\u5F20\u724C\u5E76\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C\u62FC\u70B9",
    usable: 1,
    filter(event, player) {
      return !player.hasSkillTag("noCompareSource");
    },
    filterTarget(card, player, target) {
      return target !== player && target.hasCards("h") && !target.hasSkillTag("noCompareTarget");
    },
    async content(event, trigger, player) {
      var _a;
      const target = event.target;
      await player.draw();
      if (!player.canCompare(target)) {
        return;
      }
      const result2 = await player.chooseToCompare(target).set("small", true).forResult();
      if (result2.bool) {
        return;
      }
      const cards2 = [result2.player, result2.target].filterInD("d");
      if (!cards2.length || !game.hasPlayer((current) => current !== player && current !== target)) {
        return;
      }
      event.cards = cards2;
      const result22 = await player.chooseTarget({
        prompt: "\u8BF7\u9009\u62E9\u4E00\u540D\u89D2\u8272",
        prompt2: `\u4EE4\u5176\u83B7\u5F97${get.translation(cards2)}\uFF0C\u4E14\u89C6\u4E3A\u5BF9${get.translation(target)}\u4F7F\u7528\u4E00\u5F20\u706B\u3010\u6740\u3011`,
        filterTarget(card2, player2, target2) {
          var _a2;
          return target2 !== player2 && target2 !== ((_a2 = get.event().getParent()) == null ? void 0 : _a2.target);
        },
        ai(target2) {
          const player2 = get.player();
          const evt = get.event().getParent();
          if (evt == null) {
            return 0;
          }
          const cards3 = evt.cards;
          const target22 = evt.target;
          const val = get.value(cards3, target2) * get.attitude(player2, target2);
          if (val <= 0) {
            return 0;
          }
          return val + (target2.canUse({ name: "sha", nature: "fire", isCard: true }, target22, false) ? get.effect(target22, { name: "sha", nature: "fire", isCard: true }, target2, player2) : 0);
        }
      }).forResult();
      if (!(result22 == null ? void 0 : result22.bool) || !((_a = result22.targets) == null ? void 0 : _a.length)) {
        return;
      }
      const source = result22.targets[0];
      event.source = source;
      player.line(source);
      await source.gain({
        cards: cards2,
        animate: "gain2"
      });
      const card = get.autoViewAs({ name: "sha", nature: "fire", isCard: true });
      if (target.isIn() && source.isIn() && source.canUse(card, target, false)) {
        await source.useCard({
          card,
          targets: [target],
          addCount: false
        });
      }
    },
    subSkill: {
      add: {
        trigger: { player: "compare" },
        forced: true,
        popup: false,
        filter(event, player) {
          var _a;
          return ((_a = event.getParent()) == null ? void 0 : _a.name) === "yangjie" && event.num1 > 1 && player.isDamaged();
        },
        async content(event, trigger, player) {
          const num = player.getDamagedHp();
          game.log(player, "\u7684\u62FC\u70B9\u724C\u70B9\u6570-", num);
          trigger.num1 = Math.max(1, trigger.num1 - num);
        }
      }
    },
    ai: {
      order: 3,
      result: { target: -1.5 }
    }
  },
  zjjuxiang: {
    audio: 2,
    trigger: { global: "dyingAfter" },
    logTarget: "player",
    limited: true,
    skillAnimation: true,
    animationColor: "thunder",
    filter(event, player) {
      return event.player !== player && event.player.isIn();
    },
    check(event, player) {
      return get.damageEffect(event.player, player, player) > 0;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await trigger.player.damage();
      if (trigger.player.maxHp > 0) {
        await player.draw(trigger.player.maxHp);
      }
    },
    ai: { expose: 10 }
  },
  xinyangjie: {
    audio: "yangjie",
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((target) => player.canCompare(target));
    },
    filterTarget(card, player, target) {
      return player.canCompare(target);
    },
    usable: 1,
    async content(event, trigger, player) {
      var _a;
      const target = event.target;
      const result2 = await player.chooseToCompare(target).set("small", true).forResult();
      if (result2.bool) {
        return;
      }
      if (!game.hasPlayer((current) => current !== player && current !== target && current.canUse({ name: "sha", nature: "fire", isCard: true }, target, false))) {
        return;
      }
      const result22 = await player.chooseTarget({
        prompt: "\u4F6F\u89E3\uFF1A\u662F\u5426\u9009\u62E9\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF1F",
        prompt2: `\u4EE4\u5176\u89C6\u4E3A\u5BF9${get.translation(target)}\u4F7F\u7528\u4E00\u5F20\u706B\u3010\u6740\u3011`,
        filterTarget(card2, player2, target2) {
          const evt = get.event().getParent();
          if (evt == null) {
            return false;
          }
          return target2 !== player2 && target2 !== evt.target;
        },
        ai(target2) {
          const player2 = get.player();
          const evt = get.event().getParent();
          if (evt == null) {
            return 0;
          }
          const target22 = evt.target;
          return get.effect(target22, { name: "sha", nature: "fire", isCard: true }, target2, player2);
        }
      }).set("ai", (target2) => {
        const player2 = _status.event.player;
        const target22 = _status.event.getParent().target;
        return get.effect(target22, { name: "sha", nature: "fire", isCard: true }, target2, player2);
      }).forResult();
      if (!result22.bool || !((_a = result22.targets) == null ? void 0 : _a.length)) {
        return;
      }
      const source = result22.targets[0];
      player.line(source);
      game.log(player, "\u9009\u62E9\u4E86", source);
      const card = get.autoViewAs({ name: "sha", nature: "fire", isCard: true });
      if (!target.isIn() || !source.isIn() || !source.canUse(card, target, false)) {
        return;
      }
      await source.useCard({
        card,
        targets: [target],
        addCount: false,
        noai: true
      });
    },
    ai: {
      order: 3,
      result: {
        target(player, target) {
          const hs = player.getCards("h").sort((a, b) => a.number - b.number);
          const ts = target.getCards("h").sort((a, b) => a.number - b.number);
          if (!hs.length || !ts.length) {
            return 0;
          }
          if (hs[0].number <= ts[0].number) {
            return -3;
          }
          if (player.countCards("h") >= target.countCards("h")) {
            return -10;
          }
          return -1;
        }
      }
    }
  },
  xinjuxiang: {
    audio: "zjjuxiang",
    inherit: "zjjuxiang",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await trigger.player.damage();
    }
  },
  houfeng: {
    audio: 3,
    trigger: { global: "phaseUseBegin" },
    filter(event, player) {
      if (!["zhengsu_leijin", "zhengsu_bianzhen", "zhengsu_mingzhi"].some((i) => !event.player.hasSkill(i))) {
        return false;
      }
      return player.inRange(event.player);
    },
    check(event, player) {
      return get.attitude(player, event.player) > 0;
    },
    round: 1,
    logAudio: () => 1,
    logTarget: "player",
    async content(event, trigger, player) {
      var _a;
      const target = trigger.player;
      const result2 = await player.chooseButton({
        createDialog: [`\u9009\u62E9${get.translation(target)}\u8981\u8FDB\u884C\u7684\u6574\u8083\u7C7B\u578B`, [["zhengsu_leijin", "zhengsu_bianzhen", "zhengsu_mingzhi"].filter((i) => !target.hasSkill(i)), "vcard"]],
        forced: true,
        ai() {
          return Math.random();
        }
      }).forResult();
      if (!result2.bool || !((_a = result2.links) == null ? void 0 : _a.length)) {
        return;
      }
      const name = result2.links[0][2];
      target.addTempSkill("houfeng_share", {
        player: ["phaseDiscardAfter", "phaseAfter"]
      });
      target.markAuto("houfeng_share", [[player, name]]);
      target.addTempSkill(name, { player: ["phaseDiscardAfter", "phaseAfter"] });
      target.markAuto("houfeng", name);
      target.popup(name, "thunder");
      await game.delayx();
    },
    subSkill: {
      share: {
        audio: "houfeng",
        charlotte: true,
        onremove: ["houfeng", "houfeng_share"],
        trigger: { player: "phaseDiscardEnd" },
        forced: true,
        getIndex(event, player) {
          return player.getStorage("houfeng");
        },
        logAudio(event, player, _3, data) {
          if (!player.storage[data]) {
            return "houfeng3.mp3";
          }
          return "houfeng2.mp3";
        },
        async content(event, trigger, player) {
          player.unmarkAuto("houfeng", event.indexedData);
          if (!player.storage[event.indexedData]) {
            player.popup("\u6574\u8083\u5931\u8D25", "fire");
            game.log(player, "\u6574\u8083\u5931\u8D25");
            return;
          }
          player.popup("\u6574\u8083\u6210\u529F", "wood");
          game.log(player, "\u6574\u8083\u6210\u529F");
          const list = player.getStorage("houfeng_share").filter((entry) => entry[1] === event.indexedData && entry[0].isIn()).map((entry) => entry[0]);
          list.unshift(player);
          let control;
          if (list.some((i) => i.isDamaged())) {
            let drawEffect = 0;
            let recoverEffect = 0;
            for (const target of list) {
              drawEffect += 2 * get.effect(target, { name: "draw" }, player, player);
              recoverEffect += get.recoverEffect(target, player, player);
            }
            control = (await trigger.player.chooseControl({
              prompt: `\u6574\u8083\u5956\u52B1\uFF1A\u8BF7\u9009\u62E9${get.translation(list)}\u7684\u6574\u8083\u5956\u52B1`,
              controls: ["\u6478\u4E24\u5F20\u724C", "\u56DE\u590D\u4F53\u529B"],
              ai() {
                const evt = get.event();
                return ["\u6478\u4E24\u5F20\u724C", "\u56DE\u590D\u4F53\u529B"][evt.goon.indexOf(Math.max(...evt.goon))];
              }
            }).set("goon", [drawEffect, recoverEffect]).forResult()).control;
          } else {
            control = "\u6478\u4E24\u5F20\u724C";
          }
          if (control === "\u6478\u4E24\u5F20\u724C") {
            await game.asyncDraw(list, 2);
          } else {
            for (const target of list) {
              await target.recover();
            }
          }
          await game.delayx();
        }
      }
    }
  },
  houfeng1: { audio: true },
  //手杀皇甫嵩
  spzhengjun: {
    audio: 3,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return ["zhengsu_leijin", "zhengsu_bianzhen", "zhengsu_mingzhi"].some((i) => !player.hasSkill(i));
    },
    async cost(event, trigger, player) {
      var _a;
      const result2 = await player.chooseButton([get.prompt(event.skill), [["zhengsu_leijin", "zhengsu_bianzhen", "zhengsu_mingzhi"].filter((i) => !player.hasSkill(i)), "vcard"]]).set("ai", () => Math.random()).forResult();
      event.result = {
        bool: result2.bool,
        cost_data: (_a = result2.links) == null ? void 0 : _a[0][2]
      };
    },
    onremove: true,
    logAudio: () => 1,
    async content(event, trigger, player) {
      const name = event.cost_data;
      player.addTempSkill("spzhengjun_share", {
        player: ["phaseDiscardAfter", "phaseAfter"]
      });
      player.addTempSkill(name, { player: ["phaseDiscardAfter", "phaseAfter"] });
      player.markAuto("spzhengjun", name);
      player.popup(name, "thunder");
      await game.delayx();
    },
    subSkill: {
      share: {
        audio: "spzhengjun",
        charlotte: true,
        trigger: { player: "phaseDiscardEnd" },
        forced: true,
        getIndex(event, player) {
          return player.getStorage("spzhengjun");
        },
        logAudio(event, player, _3, data) {
          if (!player.storage[data]) {
            return "spzhengjun3.mp3";
          }
          return "spzhengjun2.mp3";
        },
        async content(event, trigger, player) {
          player.unmarkAuto("spzhengjun", event.indexedData);
          if (!player.storage[event.indexedData]) {
            player.popup("\u6574\u8083\u5931\u8D25", "fire");
            game.log(player, "\u6574\u8083\u5931\u8D25");
            return;
          }
          player.popup("\u6574\u8083\u6210\u529F", "wood");
          game.log(player, "\u6574\u8083\u6210\u529F");
          await player.chooseDrawRecover(2, "\u6574\u8083\u5956\u52B1\uFF1A\u6478\u4E24\u5F20\u724C\u6216\u56DE\u590D1\u70B9\u4F53\u529B", true);
          let result2 = await player.chooseTarget("\u6574\u519B\uFF1A\u662F\u5426\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E5F\u83B7\u5F97\u6574\u8083\u5956\u52B1\uFF1F", lib.filter.notMe).set("ai", (target2) => {
            const player2 = _status.event.player;
            return Math.max(2 * get.effect(target2, { name: "draw" }, target2, player2), get.recoverEffect(target2, target2, player2));
          }).forResult();
          if (!result2.bool) {
            return;
          }
          const target = result2.targets[0];
          player.line(target);
          if (target.isHealthy()) {
            result2.index = 0;
          } else {
            result2 = await player.chooseControl("\u6478\u724C", "\u56DE\u8840").set("prompt", `\u6574\u8083\u5956\u52B1\uFF1A\u4EE4${get.translation(target)}\u6478\u4E24\u5F20\u724C\u6216\u56DE\u590D1\u70B9\u4F53\u529B`).set("ai", () => _status.event.goon ? 1 : 0).set("goon", 2 * get.effect(target, { name: "draw" }, target, player) < get.recoverEffect(target, target, player)).forResult();
          }
          if (result2.index) {
            await target.recover();
          } else {
            await target.draw(2);
          }
        }
      }
    }
  },
  spshiji: {
    audio: 2,
    trigger: { source: "damageBegin2" },
    logTarget: "player",
    filter(event, player) {
      return player !== event.player && event.hasNature("linked") && event.player.countCards("h") > 0 && !player.isMaxHandcard(true);
    },
    check(event, player) {
      return get.attitude(player, event.player) <= 0;
    },
    async content(event, trigger, player) {
      const target = trigger.player;
      await player.viewHandcards(target);
      const hs = target.getCards("h", { color: "red" });
      if (hs.length) {
        await target.discard(hs);
        await player.draw(hs.length);
      }
    }
  },
  sptaoluan: {
    audio: 2,
    trigger: { global: "judgeFixing" },
    usable: 1,
    filter(event, player) {
      return event.result && event.result.suit === "spade";
    },
    check(event, player) {
      return event.result.judge * get.attitude(player, event.player) <= 0;
    },
    async content(event, trigger, player) {
      const evt = trigger.getParent();
      if (evt != null) {
        if (evt.name === "phaseJudge") {
          evt.excluded = true;
        } else {
          evt.finish();
          evt._triggered = null;
          if (evt.name.startsWith("pre_")) {
            const parent = evt.getParent();
            if (parent != null) {
              parent.finish();
              parent._triggered = null;
            }
          }
          const nexts = trigger.next.slice();
          for (const next of nexts) {
            if (next.name === "judgeCallback") {
              trigger.next.remove(next);
            }
          }
          const events = game.getGlobalHistory("cardMove", (current) => current.getParent(2) === trigger.getParent());
          const cards2 = [];
          for (const current of events.slice().reverse()) {
            for (const card of current.cards) {
              if (get.position(card, true) === "o") {
                cards2.push(card);
              }
            }
          }
          trigger.orderingCards.addArray(cards2);
        }
      }
      const list = [];
      if (get.position(trigger.result.card) === "d") {
        list.push(0);
      }
      if (trigger.player.isIn() && player.canUse({ name: "sha", nature: "fire", isCard: true }, trigger.player, false)) {
        list.push(1);
      }
      if (!list.length) {
        return;
      }
      let index = list[0];
      if (list.length === 2) {
        const result2 = await player.chooseControl({
          choiceList: [`\u83B7\u5F97${get.translation(trigger.result.card)}`, `\u89C6\u4E3A\u5BF9${get.translation(trigger.player)}\u4F7F\u7528\u4E00\u5F20\u706B\u3010\u6740\u3011`],
          choice: get.effect(trigger.player, { name: "sha" }, player, player) > 0 ? 1 : 0
        }).forResult();
        if (result2.index != null) {
          index = result2.index;
        }
      }
      if (index === 0) {
        await player.gain({
          cards: [trigger.result.card],
          animate: "gain2"
        });
      } else {
        await player.useCard({
          card: get.autoViewAs({ name: "sha", nature: "fire", isCard: true }),
          targets: [trigger.player],
          addCount: false
        });
      }
    }
  },
  //吕范
  spdiaodu: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt("spdiaodu"),
        prompt2: "\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u79FB\u52A8\u5176\u88C5\u5907\u533A\u5185\u7684\u4E00\u5F20\u724C",
        ai(target) {
          const player2 = _status.event.player;
          const att = get.attitude(player2, target);
          if (att > 0) {
            if (target.hasCards("e", (card) => get.value(card, target) <= 0 && game.hasPlayer((current) => current !== target && current.canEquip(card, false) && get.effect(current, card, player2, player2) > 0))) {
              return 2 * att;
            }
            if (!target.hasCards("e", (card) => game.hasPlayer((current) => current !== target && current.canEquip(card)))) {
              return 1;
            }
            return 0;
          }
          if (att >= 0) {
            return 0;
          }
          if (target.hasCards("e", (card) => get.value(card, target) >= 4.5 && game.hasPlayer((current) => current !== target && current.canEquip(card) && get.effect(current, card, player2, player2) > 0))) {
            return -att;
          }
          return 0;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a, _b;
      const target = event.targets[0];
      event.target = target;
      await target.draw();
      const es = target.getCards("e", (card2) => game.hasPlayer((current) => current !== target && current.canEquip(card2)));
      if (!es.length) {
        return;
      }
      let card;
      if (es.length === 1) {
        card = es[0];
      } else {
        const result3 = await player.chooseButton({
          createDialog: [`\u79FB\u52A8${get.translation(target)}\u7684\u4E00\u5F20\u88C5\u5907\u724C`, es],
          forced: true,
          ai(button) {
            const player2 = get.player();
            const evt = get.event().getParent();
            if (evt == null) {
              return 0;
            }
            const target3 = evt.target;
            const card2 = button.link;
            if (!game.hasPlayer((current) => current !== target3 && current.canEquip(card2) && get.effect(current, card2, player2, player2) > 0)) {
              return 0;
            }
            return -get.value(card2, target3) * get.attitude(player2, target3);
          }
        }).forResult();
        if (!(result3 == null ? void 0 : result3.bool) || !((_a = result3.links) == null ? void 0 : _a.length)) {
          return;
        }
        card = result3.links[0];
      }
      const result2 = await player.chooseTarget({
        prompt: `\u9009\u62E9${get.translation(card)}\u7684\u79FB\u52A8\u76EE\u6807`,
        filterTarget(card2, player2, target3) {
          return target3.canEquip(get.event().card);
        },
        forced: true,
        ai(target3) {
          const evt = get.event();
          return get.effect(target3, evt.card, evt.player, evt.player);
        }
      }).set("card", card).forResult();
      if (!(result2 == null ? void 0 : result2.bool) || !((_b = result2.targets) == null ? void 0 : _b.length)) {
        return;
      }
      const target2 = result2.targets[0];
      target.line(target2);
      target.$give(card, target2);
      await game.delay(0.5);
      await target2.equip(card);
    }
  },
  spdiancai: {
    audio: 2,
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      return player !== event.player && player.hasHistory("lose", (evt) => evt.hs && evt.hs.length > 0);
    },
    async cost(event, trigger, player) {
      var _a;
      let num = player.getHistory("lose", (evt) => evt.hs).map((evt) => evt.hs.length).reduce((a, b) => a + b);
      num = Math.min(num, game.countPlayer());
      event.result = await player.chooseTarget({
        prompt: get.prompt("spdiancai"),
        prompt2: `\u4EE4\u81F3\u591A${get.cnNumber(num)}\u540D\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C`,
        selectTarget: [1, num],
        ai(target) {
          const player2 = get.player();
          return get.attitude(player2, target);
        }
      }).forResult();
      if ((_a = event.result.targets) == null ? void 0 : _a.length) {
        event.result.targets.sortBySeat(trigger.player);
      }
    },
    async content(event, trigger, player) {
      const targets = event.targets;
      if (targets.length === 1) {
        await targets[0].draw();
        return;
      }
      await game.asyncDraw(targets);
      await game.delayx();
    }
  },
  mbdiaodu: {
    audio: "spdiaodu",
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.hasPlayer((target) => target.hasCards("e", (card) => game.hasPlayer((current) => current !== player && current !== target && current.canEquip(card))));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2("mbdiaodu"),
        filterTarget(card, player2, target) {
          return target.hasCards("e", (card2) => game.hasPlayer((current) => current !== player2 && current !== target && current.canEquip(card2)));
        },
        ai(target) {
          const player2 = get.player();
          const att = get.attitude(player2, target);
          if (att > 0 && target.hasCard((card) => get.value(card, target) <= 0 && game.hasPlayer((current) => current !== player2 && current !== target && current.canEquip(card, false) && get.effect(current, card, player2, player2) > 0), "e")) {
            return 2 * att;
          }
          if (att < 0 && target.hasCard((card) => get.value(card, target) >= 4.5 && game.hasPlayer((current) => current !== player2 && current !== target && current.canEquip(card) && get.effect(current, card, player2, player2) > 0), "e")) {
            return -att;
          }
          return 0;
        }
      }).forResult();
    },
    logTarget: "targets",
    async content(event, trigger, player) {
      var _a, _b;
      const target = event.targets[0];
      const es = target.getCards("e", (card2) => game.hasPlayer((current) => current !== target && current.canEquip(card2)));
      const result2 = es.length === 1 ? { bool: true, links: es } : await player.chooseButton({
        createDialog: [`\u79FB\u52A8${get.translation(target)}\u7684\u4E00\u5F20\u88C5\u5907\u724C`, es],
        forced: true,
        ai(button) {
          const { player: player2, target: target3 } = get.event();
          const card2 = button.link;
          if (game.hasPlayer((current) => current !== player2 && current !== target3 && current.canEquip(card2) && get.effect(current, card2, player2, player2) > 0)) {
            return -get.value(card2, target3) * get.attitude(player2, target3);
          }
          return 0;
        }
      }).set("target", target).forResult();
      if (!(result2 == null ? void 0 : result2.bool) || !((_a = result2.links) == null ? void 0 : _a.length)) {
        return;
      }
      const card = result2.links[0];
      const result22 = await player.chooseTarget({
        prompt: `\u8BF7\u9009\u62E9${get.translation(card)}\u7684\u79FB\u52A8\u76EE\u6807`,
        filterTarget(card2, player2, target3) {
          const { card2: card22 } = get.event();
          return target3 !== player2 && target3.canEquip(card22);
        },
        forced: true,
        ai(target3) {
          const { player: player2, card: card2 } = get.event();
          return get.effect(target3, card2, player2, player2);
        }
      }).set("card", card).forResult();
      if (!(result22 == null ? void 0 : result22.bool) || !((_b = result22.targets) == null ? void 0 : _b.length)) {
        return;
      }
      const target2 = result22.targets[0];
      target.line(target2);
      target.$give(card, target2);
      await game.delay(0.5);
      await target2.equip(card);
      await target.draw();
    }
  },
  mbdiancai: {
    audio: "spdiancai",
    trigger: { global: "phaseUseEnd" },
    filter(event, player) {
      if (_status.currentPhase === player) {
        return false;
      }
      let num = 0;
      player.getHistory("lose", (evt) => {
        if (evt.cards2 && evt.getParent("phaseUse") === event) {
          num += evt.cards2.length;
        }
      });
      return num >= player.hp && player.countCards("h") < player.maxHp;
    },
    frequent: true,
    async content(event, trigger, player) {
      const num = player.maxHp - player.countCards("h");
      if (num > 0) {
        await player.draw(num);
      }
    }
  },
  spyanji: {
    audio: 3,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return ["zhengsu_leijin", "zhengsu_bianzhen", "zhengsu_mingzhi"].some((i) => !player.hasSkill(i));
    },
    onremove: true,
    logAudio: () => 1,
    async cost(event, trigger, player) {
      var _a;
      const result2 = await player.chooseButton([get.prompt(event.skill), [["zhengsu_leijin", "zhengsu_bianzhen", "zhengsu_mingzhi"].filter((i) => !player.hasSkill(i)), "vcard"]]).set("ai", () => Math.random()).forResult();
      event.result = {
        bool: result2.bool,
        cost_data: (_a = result2.links) == null ? void 0 : _a[0][2]
      };
    },
    async content(event, trigger, player) {
      const name = event.cost_data;
      player.addTempSkill("spyanji_share", {
        player: ["phaseDiscardAfter", "phaseAfter"]
      });
      player.addTempSkill(name, { player: ["phaseDiscardAfter", "phaseAfter"] });
      player.markAuto("spyanji", name);
      player.popup(name, "thunder");
      await game.delayx();
    },
    subSkill: {
      share: {
        audio: "spyanji",
        charlotte: true,
        trigger: { player: "phaseDiscardEnd" },
        forced: true,
        getIndex(event, player) {
          return player.getStorage("spyanji");
        },
        logAudio(event, player, _3, data) {
          if (!player.storage[data]) {
            return "spyanji3.mp3";
          }
          return "spyanji2.mp3";
        },
        async content(event, trigger, player) {
          player.unmarkAuto("spyanji", event.indexedData);
          if (!player.storage[event.indexedData]) {
            player.popup("\u6574\u8083\u5931\u8D25", "fire");
            game.log(player, "\u6574\u8083\u5931\u8D25");
            return;
          }
          player.popup("\u6574\u8083\u6210\u529F", "wood");
          game.log(player, "\u6574\u8083\u6210\u529F");
          await player.chooseDrawRecover(2, "\u6574\u8083\u5956\u52B1\uFF1A\u6478\u4E24\u5F20\u724C\u6216\u56DE\u590D1\u70B9\u4F53\u529B", true);
        }
      }
    }
  },
  //蒋钦
  spjianyi: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    forced: true,
    filter(event, player) {
      return player !== event.player && game.getGlobalHistory("cardMove", (evt) => evt.name === "lose" && evt.type === "discard" && evt.cards.some((card) => get.subtype(card, false) === "equip2" && get.position(card, true) === "d")).length > 0;
    },
    async content(event, trigger, player) {
      var _a;
      const cards2 = [];
      for (const evt of game.getGlobalHistory("cardMove")) {
        if (evt.name !== "lose" || evt.type !== "discard") {
          continue;
        }
        for (const card of evt.cards) {
          if (get.subtype(card, false) === "equip2" && get.position(card, true) === "d") {
            cards2.push(card);
          }
        }
      }
      const result2 = await player.chooseButton({
        createDialog: ["\u4FED\u8863\uFF1A\u83B7\u5F97\u4E00\u5F20\u9632\u5177\u724C", cards2],
        forced: true,
        ai(button) {
          const player2 = get.player();
          return get.value(button.link, player2);
        }
      }).forResult();
      if (!result2.bool || !((_a = result2.links) == null ? void 0 : _a.length)) {
        return;
      }
      await player.gain({
        cards: result2.links,
        animate: "gain2"
      });
    }
  },
  spshangyi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasCards("he") && game.hasPlayer((current) => lib.skill.spshangyi.filterTarget(null, player, current));
    },
    filterCard: true,
    position: "he",
    check(card) {
      return 6 - get.value(card);
    },
    filterTarget(card, player, target) {
      return target !== player && target.hasCards("h");
    },
    async content(event, trigger, player) {
      const target = event.target;
      await target.viewHandcards(player);
      await player.gainPlayerCard({ target, position: "h", forced: true, visible: true });
    },
    ai: {
      order: 6,
      result: {
        player: 0.5,
        target(player, target) {
          if (target.hasSkillTag("noh")) {
            return 0;
          }
          return -1;
        }
      }
    }
  },
  //蒋琬
  spzhenting: {
    audio: 4,
    logAudio(_1, _2, _3, _4, costResult) {
      if ((costResult == null ? void 0 : costResult.cost_data) === "all") {
        return ["spzhenting3.mp3", "spzhenting4.mp3"];
      }
      return 2;
    },
    trigger: { global: "useCardToTarget" },
    usable: 1,
    filter(event, player) {
      if (event.card.name !== "sha" && get.type(event.card, null, false) !== "delay") {
        return false;
      }
      return event.player !== player && (event.target === player || player.inRange(event.target));
    },
    async cost(event, trigger, player) {
      var _a;
      let list = [
        ["discard", `\u5F03\u7F6E${get.translation(trigger.player)}\u4E00\u5F20\u624B\u724C`],
        ["draw", "\u6478\u4E00\u5F20\u724C"],
        ["all", "\u80CC\u6C34\uFF01\u4EE3\u66FF\u5176\u6210\u4E3A\u6B64\u724C\u76EE\u6807"]
      ];
      if (player.hasSkill("spjincui_delete")) {
        list = list.slice(0, 2);
      }
      const result2 = await player.chooseButton([get.prompt(event.skill, trigger.target), [list, "textbutton"]]).set("filterButton", (button) => {
        const user = get.event().getTrigger().player;
        const player2 = get.player();
        return button.link !== "discard" || user.countDiscardableCards(player2, "h");
      }).set("ai", (button) => {
        const trigger2 = get.event().getTrigger();
        const player2 = get.player();
        const { target, player: user, card } = trigger2;
        let eff1 = get.effect(user, { name: "guohe_copy2" }, player2, player2);
        let eff2 = get.effect(player2, { name: "draw" }, player2, player2);
        if (button.link === "discard") {
          return eff1;
        }
        if (button.link === "draw") {
          return eff2;
        }
        const getV = (current) => get.effect(current, card, user, player2);
        let eff = getV(player2) - getV(target) + eff2;
        if (user.countDiscardableCards(player2, "h")) {
          eff += eff1;
        }
        return eff;
      }).forResult();
      if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.links) == null ? void 0 : _a.length)) {
        event.result = {
          bool: true,
          cost_data: result2.links[0]
        };
      }
    },
    logTarget: "target",
    async content(event, trigger, player) {
      var _a;
      const { cost_data: link } = event;
      const { target, player: user } = trigger;
      if (link !== "draw" && user.countDiscardableCards(player, "h")) {
        player.line(user, "fire");
        await player.discardPlayerCard(user, "h", true);
      }
      if (link !== "discard") {
        await player.draw();
      }
      if (link !== "all") {
        return;
      }
      const evt = trigger.getParent();
      if ((_a = evt.targets) == null ? void 0 : _a.includes(player)) {
        return;
      }
      evt.triggeredTargets2.remove(target);
      evt.targets.remove(target);
      evt.triggeredTargets2.add(player);
      evt.targets.add(player);
      game.log(trigger.card, "\u7684\u76EE\u6807\u88AB\u6539\u4E3A\u4E86", player);
      trigger.untrigger();
    },
    ai: {
      threaten: 1.4
    }
  },
  spjincui: {
    audio: 4,
    enable: "phaseUse",
    usable: 1,
    seatRelated: "changeSeat",
    limited: true,
    skillAnimation: true,
    animationColor: "orange",
    filterTarget: lib.filter.notMe,
    prompt() {
      const player = get.player();
      const num = player.hp - player.getAllHistory("useSkill", (evt) => evt.skill === "spzhenting").length;
      let str = "\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4EA4\u6362\u5EA7\u6B21";
      if (num > 0) {
        str = `${str}\u5E76\u5931\u53BB${num}\u70B9\u4F53\u529B`;
      }
      return str;
    },
    async content(event, trigger, player) {
      const { name, target } = event;
      player.awakenSkill(name);
      game.broadcastAll(
        (target1, target2) => {
          game.swapSeat(target1, target2);
        },
        player,
        target
      );
      const num = player.hp - player.getAllHistory("useSkill", (evt) => evt.skill === "spzhenting").length;
      if (num > 0) {
        await player.loseHp(num);
      }
      if (game.hasGlobalHistory("changeHp", (evt) => {
        if (evt.player !== player || !evt.num) {
          return false;
        }
        return evt.getParent().name === "loseHp" && evt.getParent(2) === event;
      })) {
        return;
      }
      await player.gainMaxHp();
      player.addSkill("spjincui_delete");
    },
    ai: {
      order: 5,
      result: {
        player(player, target) {
          if (player.hasUnknown()) {
            return 0;
          }
          let num = 0;
          let current = player.next;
          while (true) {
            num -= get.sgnAttitude(player, current);
            if (current === target) {
              break;
            }
            current = current.next;
          }
          while (true) {
            if (current === player) {
              break;
            }
            num += get.sgnAttitude(player, current) * 1.1;
            current = current.next;
          }
          const count = Math.max(0, player.hp - player.getAllHistory("useSkill", (evt) => evt.skill === "spzhenting").length);
          return num + 1 - count;
        }
      }
    },
    subSkill: {
      delete: {
        charlotte: true
      }
    }
  },
  //张昌蒲
  spdifei: {
    audio: 2,
    trigger: { player: "damageEnd" },
    forced: true,
    usable: 1,
    async content(event, trigger, player) {
      const next = player.chooseToDiscard({
        prompt: "\u62B5\u8BFD\uFF1A\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u6216\u6478\u4E00\u5F20\u724C",
        position: "h",
        ai(card) {
          return -get.value(card);
        }
      });
      if (trigger.card) {
        const suit = get.suit(trigger.card, false);
        if (suit != null && lib.suit.includes(suit)) {
          next.set("suit", suit);
          next.set("prompt2", `\u7136\u540E\u82E5\u6CA1\u6709${get.translation(suit)}\u624B\u724C\u5219\u56DE\u590D1\u70B9\u4F53\u529B`);
          next.set("ai", (card) => {
            const player2 = get.player();
            const suit2 = get.event().suit;
            if (player2.hasCard((cardx) => cardx !== card && get.suit(cardx) === suit2, "h")) {
              return 0;
            }
            if (get.name(card) !== "tao" && (get.position(card) === "h" && get.suit(card) === suit2 || player2.hp === 1)) {
              return 8 - get.value(card);
            }
            return 5 - get.value(card);
          });
        }
      }
      const result2 = await next.forResult();
      if (!result2.bool) {
        await player.draw();
      }
      await player.showHandcards();
      if (trigger.card) {
        const suit = get.suit(trigger.card, false);
        if (suit != null && !lib.suit.includes(suit) || !player.hasCards("h", { suit })) {
          await player.recover();
        }
      }
    }
  },
  spyanjiao: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    chooseButton: {
      dialog(event, player) {
        const list = get.addNewRowList(player.getCards("h"), "suit", player);
        const dialog = ui.create.dialog();
        dialog.add([
          [[`###\u4E25\u6559###<div class="text center">${get.translation("spyanjiao", "info")}</div>`], "addNewRow"],
          [
            (dialog2) => {
              dialog2.classList.add("fullheight");
              dialog2.forcebutton = false;
              dialog2._scrollset = false;
            },
            "handle"
          ],
          list.map((item) => [Array.isArray(item) ? item : [item], "addNewRow"])
        ]);
        return dialog;
      },
      filter(button, player) {
        return button.links.length;
      },
      check(button) {
        const player = get.player();
        let map = {};
        let hs = player.getCards("h");
        let min = Infinity;
        let min_suit = null;
        for (const card of hs) {
          const suit = get.suit(card, player);
          if (!map[suit]) {
            map[suit] = 0;
          }
          map[suit] += get.value(card);
        }
        for (const suit in map) {
          if (map[suit] < min) {
            min = map[suit];
            min_suit = suit;
          }
        }
        if (get.suit(button.links[0], player) === min_suit) {
          return 1;
        }
        return 0;
      },
      backup(links, player) {
        return {
          audio: "spyanjiao",
          filterCard: { suit: links[0] },
          selectCard: -1,
          position: "h",
          filterTarget: lib.filter.notMe,
          discard: false,
          lose: false,
          delay: false,
          async content(event, trigger, player2) {
            const { cards: cards2, target } = event;
            player2.addSkill("spyanjiao_draw");
            player2.addMark("spyanjiao_draw", cards2.length, false);
            await player2.give(cards2, target);
            await target.damage("nocard");
          },
          ai: {
            result: {
              target(player2, target) {
                if (!ui.selected.cards.length) {
                  return 0;
                }
                const val = get.value(ui.selected.cards, target);
                if (val < 0) {
                  return val + get.damageEffect(target, player2, target);
                }
                if (val > 5 || get.value(ui.selected.cards, player2) > 5) {
                  return 0;
                }
                return get.damageEffect(target, player2, target);
              }
            }
          }
        };
      },
      prompt: () => "\u8BF7\u9009\u62E9\u3010\u4E25\u6559\u3011\u7684\u76EE\u6807"
    },
    subSkill: {
      draw: {
        audio: "spyanjiao",
        charlotte: true,
        onremove: true,
        trigger: { player: "phaseBegin" },
        forced: true,
        async content(event, trigger, player) {
          const num = player.countMark(event.name);
          player.removeSkill(event.name);
          await player.draw(num);
        },
        mark: true,
        intro: { content: "\u4E0B\u56DE\u5408\u5F00\u59CB\u65F6\u6478#\u5F20\u724C" }
      },
      backup: { audio: "spyanjiao" }
    },
    ai: {
      order: 1,
      result: { player: 1 }
    }
  },
  //崔琰
  spyajun: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      let hs = player.getCards("h");
      return hs.length > 0 && !player.hasSkillTag("noCompareSource") && player.hasHistory("gain", (evt) => {
        for (const i of evt.cards) {
          if (hs.includes(i)) {
            return true;
          }
        }
        return false;
      }) && game.hasPlayer((current) => current !== player && player.canCompare(current));
    },
    async cost(event, trigger, player) {
      let cards2 = [];
      const hs = player.getCards("h");
      player.getHistory("gain", (evt) => {
        cards2.addArray(evt.cards);
      });
      cards2 = cards2.filter((i) => hs.includes(i));
      event.result = await player.chooseCardTarget({
        prompt: get.prompt("spyajun"),
        prompt2: "\u64CD\u4F5C\u63D0\u793A\uFF1A\u9009\u62E9\u4E00\u5F20\u672C\u56DE\u5408\u65B0\u5F97\u5230\u7684\u724C\u4F5C\u4E3A\u62FC\u70B9\u724C\uFF0C\u7136\u540E\u9009\u62E9\u4E00\u540D\u62FC\u70B9\u76EE\u6807",
        cards: cards2,
        filterCard(card) {
          return _status.event.cards.includes(card);
        },
        filterTarget(card, player2, target) {
          return player2.canCompare(target);
        },
        ai1(card) {
          return get.number(card) - get.value(card);
        },
        ai2(target) {
          return -get.attitude(_status.event.player, target) * Math.sqrt(5 - Math.min(4, target.countCards("h"))) * (target.hasSkillTag("noh") ? 0.5 : 1);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a, _b;
      const {
        cards: [card],
        targets: [target]
      } = event;
      const next = player.chooseToCompare(target);
      (_a = next.fixedResult) != null ? _a : next.fixedResult = {};
      next.fixedResult[player.playerid] = card;
      const result2 = await next.forResult();
      if (result2.bool) {
        const cards2 = [result2.player, result2.target].filterInD("d");
        if (cards2.length) {
          const result22 = await player.chooseButton(["\u96C5\u4FCA\uFF1A\u662F\u5426\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876\uFF1F", cards2]).set("ai", (button) => {
            if (get.color(button.link) === "black") {
              return 1;
            }
            return 0;
          }).forResult();
          if (result22.bool && ((_b = result22.links) == null ? void 0 : _b.length)) {
            const { links } = result22;
            game.log(player, "\u5C06", links, "\u7F6E\u4E8E\u724C\u5806\u9876");
            await game.cardsGotoPile(links, "insert");
          }
        }
      } else {
        player.addMark("spyajun_less", 1, false);
        player.addTempSkill("spyajun_less");
      }
    },
    group: "spyajun_draw",
    subSkill: {
      draw: {
        audio: "spyajun",
        trigger: { player: "phaseDrawBegin2" },
        forced: true,
        locked: false,
        filter(event, player) {
          return !event.numFixed;
        },
        async content(event, trigger, player) {
          trigger.num++;
        }
      },
      less: {
        onremove: true,
        charlotte: true,
        intro: { content: "\u624B\u724C\u4E0A\u9650-#" },
        mod: {
          maxHandcard(player, num) {
            return num - player.countMark("spyajun_less");
          }
        }
      }
    }
  },
  spzundi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    filterCard: true,
    filterTarget: true,
    check(card) {
      return 7 - get.value(card);
    },
    async content(event, trigger, player) {
      const { target } = event;
      const result2 = await player.judge().forResult();
      if (result2.color) {
        switch (result2.color) {
          case "black":
            await target.draw(3);
            break;
          case "red":
            await target.moveCard();
            break;
        }
      }
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          if (target.canMoveCard(true)) {
            return 3;
          }
          return 1;
        }
      }
    }
  },
  //花蔓
  spxiangzhen: {
    trigger: { target: "useCardToBefore" },
    forced: true,
    audio: 2,
    filter(event, player) {
      return event.card.name === "nanman";
    },
    async content(event, trigger, player) {
      trigger.cancel();
    },
    group: "spxiangzhen_draw",
    subSkill: {
      draw: {
        audio: "spxiangzhen",
        trigger: { global: "useCardAfter" },
        forced: true,
        filter(event, player) {
          return event.card.name === "nanman" && game.hasPlayer2((current) => current.hasHistory("damage", (evt) => evt.card === event.card));
        },
        async content(event, trigger, player) {
          let sources = game.filterPlayer((cur) => cur.hasHistory("sourceDamage", (evt) => evt.card === trigger.card));
          sources.push(player);
          await game.asyncDraw(sources.sortBySeat());
          game.delayx();
        }
      }
    }
  },
  spfangzong: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    filter(event, player) {
      return player.countCards("h") < Math.min(8, game.countPlayer());
    },
    async content(event, trigger, player) {
      await player.drawTo(Math.min(8, game.countPlayer()));
    },
    mod: {
      playerEnabled(card, player, target) {
        if (player.isPhaseUsing() && get.tag(card, "damage") > 0 && !player.isTempBanned("spfangzong") && player.inRange(target)) {
          return false;
        }
      },
      targetEnabled(card, player, target) {
        if (get.tag(card, "damage") > 0 && !target.isTempBanned("spfangzong") && player.inRange(target)) {
          return false;
        }
      }
    },
    ai: {
      combo: "spxizhan",
      halfneg: true
    }
  },
  spxizhan: {
    audio: 5,
    trigger: { global: "phaseBegin" },
    filter(event, player) {
      return player !== event.player;
    },
    logAudio(event, player, name, indexedData, costResult) {
      if (!costResult.cards.length) {
        return "spxizhan2.mp3";
      }
      let suit = get.suit(costResult.cards[0]);
      return `spxizhan${[null, "spade", null, "heart", "club", "diamond"].indexOf(suit)}.mp3`;
    },
    async cost(event, trigger, player) {
      const result2 = await player.chooseToDiscard("he", "\u5B09\u6218\uFF1A\u5F03\u7F6E\u4E00\u5F20\u724C\u6216\u5931\u53BB1\u70B9\u4F53\u529B", `\u6839\u636E\u5F03\u7F6E\u7684\u724C\u5BF9${get.translation(trigger.player)}\u89C6\u4E3A\u4F7F\u7528\u5982\u4E0B\u724C\uFF1A<br>\u2660\uFF0C\u5176\u4F7F\u7528\u3010\u9152\u3011\uFF1B\u2665\uFF0C\u4F60\u4F7F\u7528\u3010\u65E0\u4E2D\u751F\u6709\u3011<br>\u2663\uFF0C\u5BF9\u5176\u4F7F\u7528\u3010\u94C1\u7D22\u8FDE\u73AF\u3011\uFF1B\u2666\uFF1A\u5BF9\u5176\u4F7F\u7528\u706B\u3010\u6740\u3011`).set("ai", (card) => {
        let player2 = _status.event.player;
        let target = _status.event.getTrigger().player;
        let suit = get.suit(card, player2);
        let list;
        switch (suit) {
          case "spade":
            list = [{ name: "jiu" }, target, target];
            break;
          case "heart":
            list = [{ name: "wuzhong" }, player2, player2];
            break;
          case "club":
            list = [{ name: "tiesuo" }, player2, target];
            break;
          case "diamond":
            list = [{ name: "sha", nature: "fire" }, player2, target];
            break;
          default:
            return 0;
        }
        list[0].isCard = true;
        let eff = 0;
        if (list[1].canUse(list[0], list[2], false)) {
          eff = get.effect(list[2], list[0], list[1], player2);
        }
        if (eff >= 0 || suit === "club") {
          eff = Math.max(eff, 5);
        }
        return eff * 1.5 - get.value(card);
      }).set("chooseonly", true).forResult();
      event.result = {
        bool: true,
        cards: result2.cards || [],
        targets: [trigger.player]
      };
    },
    async content(event, trigger, player) {
      if (event.cards && event.cards.length) {
        await player.discard(event.cards);
        player.tempBanSkill("spfangzong");
        let target = trigger.player;
        let card = event.cards[0];
        let suit = get.suit(card, player);
        if (!lib.suit.includes(suit) || (!target || !target.isIn()) && suit !== "heart") {
          return;
        }
        switch (suit) {
          case "spade":
            await target.chooseUseTarget("jiu", true);
            break;
          case "heart":
            await player.chooseUseTarget("wuzhong", true);
            break;
          case "club":
            if (player.canUse("tiesuo", target)) {
              await player.useCard({ name: "tiesuo", isCard: true }, target);
            }
            break;
          case "diamond":
            if (player.canUse({ name: "sha", isCard: true, nature: "fire" }, target, false)) {
              await player.useCard({ name: "sha", isCard: true, nature: "fire" }, target, false);
            }
            break;
        }
      } else {
        await player.loseHp();
      }
    },
    ai: {
      halfneg: true
    }
  },
  //高览
  spjungong: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      const num = player.countMark("spjungong_used");
      return num < player.hp || num <= player.countCards("he");
    },
    filterTarget(card, player, target) {
      return target !== player && player.canUse("sha", target, false);
    },
    filterCard: true,
    position: "he",
    selectCard() {
      const player = get.player();
      const num = player.countMark("spjungong_used") + 1;
      if (ui.selected.cards.length || num > player.hp) {
        return num;
      }
      return [0, num];
    },
    check(card) {
      return 6 - get.value(card);
    },
    prompt() {
      const player = get.player();
      const num = get.cnNumber(player.countMark("spjungong_used") + 1);
      return `\u5F03\u7F6E${num}\u5F20\u724C\u6216\u5931\u53BB${num}\u70B9\u4F53\u529B\uFF0C\u89C6\u4E3A\u4F7F\u7528\u6740`;
    },
    async content(event, trigger, player) {
      const { cards: cards2, target } = event;
      player.addTempSkill("spjungong_used");
      player.addMark("spjungong_used", 1, false);
      if (!cards2.length) {
        await player.loseHp(player.countMark("spjungong_used"));
      }
      await player.useCard({
        card: get.autoViewAs({ name: "sha", isCard: true }),
        targets: [target],
        addCount: false
      });
      if (player.hasHistory("sourceDamage", (evt) => {
        const card = evt.card;
        if (!card || card.name !== "sha") {
          return false;
        }
        const useEvent = evt.getParent("useCard");
        return useEvent != null && useEvent.card === card && useEvent.getParent() === event;
      })) {
        player.tempBanSkill("spjungong");
      }
    },
    ai: {
      order(item, player) {
        return get.order({ name: "sha" }, player) + 1;
      },
      result: {
        target(player, target) {
          if (!ui.selected.cards.length) {
            return 0;
          }
          return get.effect(target, { name: "sha" }, player, target);
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u5DF2\u53D1\u52A8\u8FC7#\u6B21" }
      }
    }
  },
  spdengli: {
    audio: 2,
    trigger: {
      player: "useCardToPlayered",
      target: "useCardToTargeted"
    },
    frequent: true,
    filter(event, player) {
      return event.card.name === "sha" && event.player.hp === event.target.hp;
    },
    async content(event, trigger, player) {
      await player.draw();
    },
    ai: {
      effect: {
        player_use(card, player, target) {
          let hp = player.hp;
          let evt = _status.event;
          if (evt.name === "chooseToUse" && evt.player === player && evt.skill === "spjungong" && !ui.selected.cards.length) {
            hp -= (player.getStat("skill").spjungong || 0) + 1;
          }
          if (card && card.name === "sha" && hp === target.hp) {
            return [1, 0.3];
          }
        },
        target_use(card, player, target) {
          if (card && card.name === "sha" && player.hp === target.hp) {
            return [1, 0.3];
          }
        }
      }
    }
  },
  //孙翊
  zaoli: {
    trigger: { player: "phaseBegin" },
    audio: 2,
    forced: true,
    filter(event, player) {
      return player.hasMark("zaoli");
    },
    async content(event, trigger, player) {
      var _a;
      const num = player.storage.zaoli;
      player.removeMark("zaoli", num);
      const result2 = player.hasCards("he") ? await player.chooseToDiscard({
        prompt: "\u8E81\u5389\uFF1A\u5F03\u7F6E\u81F3\u5C11\u4E00\u5F20\u724C",
        selectCard: [1, Infinity],
        position: "he",
        forced: true,
        allowChooseAll: true,
        ai(card) {
          return card.hasGaintag("zaoli") ? 1 : 5 - get.value(card);
        }
      }).forResult() : { bool: false, cards: [] };
      await player.draw(num + (result2.bool ? (_a = result2.cards) == null ? void 0 : _a.length : 0));
      if (num > 2) {
        await player.loseHp();
      }
    },
    mod: {
      cardEnabled2(card, player) {
        if (player.isPhaseUsing() && get.itemtype(card) === "card" && card.hasGaintag("zaoli")) {
          return false;
        }
      }
    },
    group: ["zaoli_add", "zaoli_count"],
    init(player) {
      if (player === _status.currentPhase) {
        const gains = player.getHistory("gain").flatMap((evt) => evt.cards);
        const hs = player.getCards("h", (card) => !gains.includes(card));
        if (hs.length) {
          player.addGaintag(hs, "zaoli");
        }
      }
    },
    onremove(player) {
      player.removeGaintag("zaoli");
      delete player.storage.zaoli;
    },
    intro: { content: "mark" },
    subSkill: {
      add: {
        audio: "zaoli",
        trigger: { player: ["useCard", "respond"] },
        forced: true,
        filter(event, player) {
          return player.countMark("zaoli") < 4 && player.hasHistory("lose", (evt) => {
            const evtx = evt.relatedEvent || evt.getParent();
            return evt.hs && evt.hs.length > 0 && evtx === event;
          });
        },
        async content(event, trigger, player) {
          player.addMark("zaoli", 1);
        }
      },
      count: {
        trigger: { global: "phaseBeginStart" },
        forced: true,
        firstDo: true,
        silent: true,
        filter(event, player) {
          if (player === event.player) {
            return player.hasCards("h");
          }
          return player.hasCard((card) => card.hasGaintag("zaoli"));
        },
        async content(event, trigger, player) {
          if (player === trigger.player) {
            player.addGaintag(player.getCards("h"), "zaoli");
          } else {
            player.removeGaintag("zaoli");
          }
        }
      }
    }
  },
  //王双
  yiyong: {
    audio: 2,
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return event.card && event.card.name === "sha" && event.source && event.source.isIn() && player !== event.source && event.cards.filterInD().length > 0 && player.getEquips(1).length > 0;
    },
    check(event, player) {
      const card = {
        name: "sha",
        cards: event.cards.filterInD()
      };
      const target = event.source;
      return !player.canUse(card, target, false) || get.effect(target, card, player, player) > 0;
    },
    async content(event, trigger, player) {
      const cards2 = trigger.cards.filterInD();
      await player.gain({
        cards: cards2,
        animate: "gain2"
      });
      const target = trigger.source;
      const handcards = player.getCards("h");
      if (!target || !target.isIn() || handcards.length < cards2.length || !cards2.every((card) => handcards.includes(card)) || !player.canUse({ name: "sha", cards: cards2 }, target, false)) {
        return;
      }
      const useCardEvent = player.useCard({
        card: get.autoViewAs({ name: "sha" }),
        cards: cards2,
        targets: [target],
        addCount: false
      });
      if (!target.getEquips(1).length) {
        useCardEvent.baseDamage = 2;
      }
      await useCardEvent;
    }
  },
  shanxie: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    async content(event, trigger, player) {
      const card = get.cardPile2((card2) => get.subtype(card2) === "equip1");
      if (card) {
        await player.gain({
          cards: [card],
          animate: "gain2"
        });
        return;
      }
      const targets = game.filterPlayer((current) => current.getEquips(1).length > 0);
      if (!targets.length) {
        return;
      }
      const target = targets.randomGet();
      await player.gain({
        cards: target.getEquips(1),
        source: target,
        animate: "give",
        bySelf: true
      });
    },
    ai: {
      order: 9,
      result: { player: 1 }
    },
    group: ["shanxie_exclude", "shanxie_shan"],
    subSkill: {
      exclude: {
        trigger: { global: "useCard" },
        forced: true,
        locked: false,
        filter(event, player) {
          var _a;
          if (event.card.name !== "shan" || ((_a = event.getParent(2)) == null ? void 0 : _a.player) !== player) {
            return false;
          }
          const num = get.number(event.card);
          return typeof num !== "number" || num <= player.getAttackRange() * 2;
        },
        logTarget: "player",
        async content(event, trigger, player) {
          trigger.all_excluded = true;
        },
        sub: true
      },
      shan: {
        trigger: { player: "useCardToPlayered" },
        filter(event, player) {
          return event.target.isAlive() && event.card.name === "sha";
        },
        silent: true,
        async content(event, trigger, player) {
          trigger.target.addTempSkill("shanxie_banned");
          trigger.target.storage.shanxie_banned = {
            card: trigger.card,
            num: player.getAttackRange() * 2
          };
        },
        sub: true
      },
      banned: {
        init(player) {
          player.storage.shanxie_banned = {};
        },
        onremove(player) {
          delete player.storage.shanxie_banned;
        },
        trigger: { global: "useCardEnd" },
        filter(event, player) {
          return event.card === player.storage.shanxie_banned.card;
        },
        silent: true,
        async content(event, trigger, player) {
          player.removeSkill("shanxie_banned");
        },
        ai: {
          effect: {
            player(card, player, target) {
              if (get.name(card) === "shan") {
                const num = get.number(card);
                if (!num || num <= player.storage.shanxie_banned.num) {
                  return "zeroplayertarget";
                }
              }
            }
          }
        }
      }
    }
  },
  //吴景流兵
  liubing: {
    audio: 2,
    trigger: { player: "useCard1" },
    forced: true,
    filter(event, player) {
      if (event.card.name !== "sha" || !event.cards || !event.cards.length) {
        return false;
      }
      let evt = event.getParent("phaseUse");
      return evt && evt.player === player && player.getHistory("useCard", (evt2) => evt2.card.name === "sha" && evt2.cards && evt2.cards.length && evt2.getParent("phaseUse") === evt).indexOf(event) === 0;
    },
    async content(event, trigger, player) {
      game.log(player, "\u5C06", trigger.card, "\u7684\u82B1\u8272\u6539\u4E3A", "#y\u2666");
      trigger.card.suit = "diamond";
      trigger.card.color = "red";
    },
    group: "liubing_gain",
    subSkill: {
      gain: {
        trigger: { global: "useCardAfter" },
        forced: true,
        audio: "liubing",
        filter(event, player) {
          return event.player !== player && event.card.isCard && event.card.name === "sha" && get.color(event.card) === "black" && event.cards.filterInD().length > 0 && event.player.isPhaseUsing() && !event.player.hasHistory("sourceDamage", (evt) => evt.card === event.card);
        },
        logTarget: "player",
        async content(event, trigger, player) {
          await player.gain(trigger.cards.filterInD(), "gain2");
        }
      }
    }
  },
  //新刘璋
  jutu: {
    audio: "xiusheng",
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      return player.storage.yaohu && game.hasPlayer((current) => current.group === player.storage.yaohu);
    },
    async content(event, trigger, player) {
      var _a;
      const cards2 = player.getExpansions("jutu");
      if (cards2.length > 0) {
        await player.gain({
          cards: cards2,
          animate: "gain2"
        });
      }
      const num = game.countPlayer((current) => current.group === player.storage.yaohu);
      await player.draw(num + 1);
      if (!num) {
        return;
      }
      const he = player.getCards("he");
      if (!he.length) {
        return;
      }
      let cards22 = he;
      if (he.length >= num) {
        const result2 = await player.chooseCard({
          prompt: `\u9009\u62E9${get.cnNumber(num)}\u5F20\u724C\u4F5C\u4E3A\u201C\u751F\u201D`,
          selectCard: num,
          position: "he",
          forced: true,
          allowChooseAll: true
        }).forResult();
        if (result2.bool && ((_a = result2.cards) == null ? void 0 : _a.length)) {
          cards22 = result2.cards;
        }
      }
      if (cards22) {
        await player.addToExpansion({
          cards: cards22,
          source: player,
          animate: "give",
          gaintag: ["jutu"]
        });
      }
      await game.delayx();
    },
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
    ai: {
      combo: "yaohu"
    }
  },
  yaohu: {
    audio: "yinlang",
    trigger: { player: "phaseBegin" },
    locked: false,
    filter(event, player) {
      return !player.hasSkill("yaohu_round") && game.hasPlayer((current) => current.group && current.group !== "unknown");
    },
    async cost(event, trigger, player) {
      const list = game.filterPlayer((current) => current.group != null && current.group !== "unknown").map((current) => current.group).unique();
      list.sort((a, b) => lib.group.indexOf(a) - lib.group.indexOf(b));
      if (!player.hasSkill("yaohu")) {
        list.push("cancel2");
      }
      const getn = (group) => game.countPlayer((current) => {
        if (current.group !== group) {
          return false;
        }
        if (player === current) {
          return 2;
        }
        if (get.attitude(current, player) > 0) {
          return 1;
        }
        return 1.3;
      });
      const list2 = list.toSorted((a, b) => getn(b) - getn(a));
      const choice = list2[0];
      const result2 = await player.chooseControl({
        prompt: "\u9080\u864E\uFF1A\u8BF7\u9009\u62E9\u4E00\u4E2A\u52BF\u529B",
        controls: list,
        ai() {
          return get.event().choice;
        }
      }).set("choice", choice).forResult();
      event.result = {
        bool: result2.control !== "cancel2",
        targets: game.filterPlayer((current) => current.group === result2.control),
        cost_data: {
          group: result2.control
        }
      };
    },
    async content(event, trigger, player) {
      const group = event.cost_data.group;
      game.log(player, "\u9009\u62E9\u4E86", `#y${get.translation(`${group}2`)}`);
      player.storage.yaohu = group;
      player.markSkill("yaohu");
    },
    ai: {
      combo: "jutu"
    },
    intro: { content: "\u5DF2\u9009\u62E9\u4E86$\u52BF\u529B" },
    group: "yaohu_gain",
    subSkill: {
      round: {},
      gain: {
        audio: "yinlang",
        trigger: { global: "phaseUseBegin" },
        filter(event, player) {
          return event.player !== player && event.player.group === player.storage.yaohu && event.player.isIn() && player.hasExpansions("jutu");
        },
        forced: true,
        locked: false,
        logTarget: "player",
        async content(event, trigger, player) {
          var _a, _b;
          const target = trigger.player;
          if (!player.hasExpansions("jutu")) {
            return;
          }
          const result2 = await target.chooseButton({
            createDialog: ["\u9009\u62E9\u83B7\u5F97\u4E00\u5F20\u201C\u751F\u201D", player.getExpansions("jutu")],
            direct: true,
            forced: true,
            ai(button) {
              const player2 = get.player();
              return get.value(button.link, player2);
            }
          }).forResult();
          if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.links) == null ? void 0 : _a.length)) {
            await target.gain({
              cards: result2.links,
              source: player,
              animate: "give",
              bySelf: true
            });
          }
          let useSha = true;
          if (game.hasPlayer((current) => current !== player && current !== target)) {
            let result3 = await player.chooseTarget({
              prompt: `\u9009\u62E9${get.translation(target)}\u4F7F\u7528\u3010\u6740\u3011\u7684\u76EE\u6807`,
              filterTarget(card, player2, target2) {
                return target2 !== player2 && target2 !== _status.event.source;
              },
              forced: true,
              ai(target2) {
                const evt = get.event();
                return get.effect(target2, { name: "sha" }, evt.source, evt.player);
              }
            }).set("source", target).forResult();
            if (!(result3 == null ? void 0 : result3.bool) || !((_b = result3.targets) == null ? void 0 : _b.length)) {
              useSha = false;
            } else {
              const target2 = result3.targets[0];
              result3 = await target.chooseToUse({
                prompt: `\u4F60\u53EF\u4EE5\u5BF9${get.translation(target2)}\u4F7F\u7528\u4E00\u5F20\u6740\uFF0C\u5426\u5219\u672C\u9636\u6BB5\u4F60\u5BF9${get.translation(player)}\u4F7F\u7528\u724C\u65F6\uFF0C\u987B\u4EA4\u7ED9\u5176\u4E24\u5F20\u724C`,
                filterCard(card, player2, event2) {
                  if (get.name(card) !== "sha") {
                    return false;
                  }
                  return lib.filter.filterCard(card, player2, event2);
                },
                filterTarget(card, player2, target3) {
                  if (target3 !== _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
                    return false;
                  }
                  return lib.filter.targetEnabled(card, player2, target3);
                },
                complexTarget: true
              }).set("targetRequired", true).set("complexSelect", true).set("sourcex", target2).set("addCount", false).forResult();
              if (!(result3 == null ? void 0 : result3.bool)) {
                useSha = false;
              }
            }
          } else {
            useSha = false;
          }
          if (!useSha) {
            player.addTempSkill("yaohu_give", "phaseUseAfter");
            player.markAuto("yaohu_give", [target]);
          }
        }
      },
      give: {
        charlotte: true,
        onremove: true,
        audio: "yinlang",
        trigger: { target: "useCardToPlayer" },
        filter(event, player) {
          return player.getStorage("yaohu_give").includes(event.player) && get.is.damageCard(event.card);
        },
        forced: true,
        logTarget: "player",
        async content(event, trigger, player) {
          const target = event.targets[0];
          const result2 = target.countCards("he") < 2 ? { bool: false } : await target.chooseToGive({
            prompt: `\u4EA4\u7ED9${get.translation(player)}\u4E24\u5F20\u724C\uFF0C\u6216\u70B9\u51FB\u201C\u53D6\u6D88\u201D\u53D6\u6D88\u5176\u4E3A${get.translation(trigger.card)}\u7684\u76EE\u6807`,
            selectCard: 2,
            position: "he",
            target: player,
            ai(card) {
              const { player: player2, target: target2 } = get.event();
              const att = get.attitude(player2, target2);
              if (att > 0) {
                return 7 - get.value(card);
              }
              if (player2.countCards("he") <= 4) {
                return 0;
              }
              return 6 - get.value(card);
            }
          }).forResult();
          if (!(result2 == null ? void 0 : result2.bool)) {
            trigger.targets.remove(player);
            trigger.getParent().triggeredTargets1.remove(player);
            trigger.untrigger();
          }
        },
        intro: { content: "\u672C\u9636\u6BB5$\u4F7F\u7528\u4F24\u5BB3\u724C\u6307\u5B9A\u4F60\u4E3A\u76EE\u6807\u65F6\uFF0C\u9664\u975E\u4EA4\u7ED9\u4F60\u4E24\u5F20\u724C\uFF0C\u5426\u5219\u53D6\u6D88\u4E4B" },
        ai: {
          effect: {
            target(card, player, target) {
              if (target.getStorage("yaohu_give").includes(player) && player.countCards("he") < 3 && get.tag(card, "damage")) {
                return "zerotarget";
              }
            }
          }
        }
      }
    }
  },
  rehuaibi: {
    audio: "huaibi",
    zhuSkill: true,
    mod: {
      maxHandcard(player, num) {
        if (player.storage.yaohu && player.hasZhuSkill("rehuaibi")) {
          return num + game.countPlayer((current) => current.group === player.storage.yaohu);
        }
      }
    },
    ai: { combo: "yaohu" }
  },
  //宗预
  zhibian: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => current !== player && player.canCompare(current));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt("zhibian"),
        prompt2: "\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C\u62FC\u70B9",
        filterTarget(card, player2, target) {
          return target !== player2 && player2.canCompare(target);
        },
        ai(target) {
          const { player: player2, goon } = get.event();
          if (!goon) {
            return false;
          }
          const att = get.attitude(player2, target);
          if (att < 0 && target.hasCards("e", (card) => player2.canEquip(card) && get.effect(player2, card, target, player2) > 0)) {
            return -att / Math.sqrt(target.countCards("h"));
          }
          if (!player2.isDamaged()) {
            return false;
          }
          if (att <= 0) {
            return (1 - att) / Math.sqrt(target.countCards("h"));
          }
          return Math.sqrt(2 / att * Math.sqrt(target.countCards("h")));
        }
      }).set(
        "goon",
        player.hasCard((card) => card.number >= 14 - player.hp && get.value(card) <= 5)
      ).forResult();
    },
    logTarget: "targets",
    async content(event, trigger, player) {
      const target = event.targets[0];
      const result2 = await player.chooseToCompare(target).forResult();
      if (!(result2 == null ? void 0 : result2.bool)) {
        await player.loseHp();
        return;
      }
      const list = [];
      const list2 = [`\u5C06${get.translation(target)}\u88C5\u5907\u533A/\u5224\u5B9A\u533A\u4E2D\u7684\u4E00\u5F20\u724C\u79FB\u52A8\u5230\u4F60\u7684\u533A\u57DF\u5185`, "\u56DE\u590D1\u70B9\u4F53\u529B", "\u80CC\u6C34\uFF01\u8DF3\u8FC7\u6478\u724C\u9636\u6BB5\uFF0C\u5E76\u4F9D\u6B21\u6267\u884C\u4E0A\u8FF0\u6240\u6709\u9009\u9879"];
      if (target.hasCard((card) => player.canEquip(card), "e") || target.hasCard((card) => player.canAddJudge(card), "j")) {
        list.push("\u9009\u9879\u4E00");
      }
      if (player.isDamaged()) {
        list.push("\u9009\u9879\u4E8C");
      }
      if (list.includes("\u9009\u9879\u4E00")) {
        list.push("\u80CC\u6C34\uFF01");
      }
      list.push("cancel2");
      const resultx = !player.isDamaged() ? 0 : player.hp <= 2 || target.hasCards("e", (card) => player.canEquip(card) && get.value(card, target) >= 4 + player.getDamagedHp()) ? 1 : 0;
      const result22 = await player.chooseControl({
        controls: list,
        choiceList: list2,
        ai() {
          return get.event().resultx;
        }
      }).set("resultx", resultx).forResult();
      if (result22.control === "cancel2") {
        return;
      }
      const control = result22.control;
      if (control === "\u9009\u9879\u4E00" || control === "\u80CC\u6C34\uFF01") {
        const result3 = await player.choosePlayerCard({
          target,
          position: "ej",
          forced: true,
          ai(button) {
            return get.buttonValue(button);
          }
        }).forResult();
        if (result3.bool) {
          const card = result3.cards[0];
          target.$give(card, player, false);
          await game.delayx();
          if (get.position(card) === "e") {
            await player.equip(card);
          } else {
            await player.addJudge(card);
          }
        }
      }
      if (control === "\u9009\u9879\u4E8C" || control === "\u80CC\u6C34\uFF01") {
        await player.recover();
      }
      if (control === "\u80CC\u6C34\uFF01") {
        player.skip("phaseDraw");
      }
    }
  },
  yuyan: {
    audio: 2,
    trigger: { target: "useCardToTarget" },
    forced: true,
    logTarget: "player",
    filter(event, player) {
      return event.card.name === "sha" && event.card.isCard && typeof get.number(event.card) === "number" && player.hp < event.player.hp;
    },
    async content(event, trigger, player) {
      var _a, _b;
      const num = get.number(trigger.card);
      let result2 = { bool: false };
      if (typeof num === "number" && num < 13 && trigger.player.hasCards("he", (card) => {
        if (_status.connectMode && get.position(card) === "h") {
          return true;
        }
        const numx = get.number(card);
        return typeof numx === "number" && numx > num;
      })) {
        result2 = await trigger.player.chooseCard({
          prompt: `\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u70B9\u6570\u5927\u4E8E${get.cnNumber(num)}\u7684\u724C\uFF0C\u6216\u4EE4${get.translation(trigger.card)}\u5BF9\u5176\u65E0\u6548`,
          filterCard(card) {
            const { number } = get.event();
            const numx = get.number(card);
            return typeof numx === "number" && numx > number;
          },
          position: "he",
          ai(card) {
            if (["shan", "tao", "jiu"].includes(card.name)) {
              return 0;
            }
            return 6 - get.value(card);
          }
        }).set("number", num).forResult();
      }
      if (result2.bool && ((_a = result2.cards) == null ? void 0 : _a.length)) {
        await trigger.player.give(result2.cards, player);
        return;
      }
      trigger.targets.remove(player);
      (_b = trigger.getParent()) == null ? void 0 : _b.triggeredTargets2.remove(player);
      trigger.untrigger();
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          if (card.name === "sha" && player.hp > target.hp && get.attitude(player, target) < 0) {
            const num = get.number(card);
            if (typeof num !== "number") {
              return false;
            }
            const bs = player.getCards("h", (cardx) => get.number(cardx) > num && !["", "", ""].includes(cardx.name));
            if (bs.length < 2) {
              return 0;
            }
            if (player.hasSkill("jiu") || player.hasSkill("tianxianjiu")) {
              return;
            }
            if (bs.length <= 2) {
              for (const cardx of bs) {
                if (get.value(cardx) < 6) {
                  return [1, 0, 1, -0.5];
                }
              }
              return 0;
            }
            return [1, 0, 1, -0.5];
          }
        }
      }
    }
  },
  //袁涣
  qingjue: {
    audio: 2,
    trigger: { global: "useCardToPlayer" },
    logTarget: "player",
    round: 1,
    filter(event, player) {
      return event.player !== player && event.target !== player && event.player !== event.target && event.player.hp > event.target.hp && event.targets.length === 1 && event.player.hasCards("h") && !event.target.isDying() && !event.player.hasSkillTag("noCompareTarget") && !player.hasSkillTag("noCompareSource");
    },
    check(event, player) {
      const target = event.target;
      const source = event.player;
      const eff1 = get.effect(target, event.card, source, player);
      if (eff1 >= 0) {
        return false;
      }
      const eff2 = get.effect(player, event.card, source, player);
      if (eff2 >= 0) {
        return true;
      }
      if (eff2 > eff1 / 3) {
        return player.hasCard((card) => card.number >= 9 && get.value(card) <= 5 || get.value(card) <= 3);
      }
      if (eff2 > eff1 / 2) {
        return player.hasCard((card) => card.number > 10 && get.value(card) <= 5);
      }
      return player.hasCard((card) => card.number > 11 && get.value(card) <= 5);
    },
    async content(event, trigger, player) {
      var _a;
      await player.draw();
      if (!player.canCompare(trigger.player)) {
        return;
      }
      const result2 = await player.chooseToCompare(trigger.player).forResult();
      trigger.targets.remove(trigger.target);
      (_a = trigger.getParent()) == null ? void 0 : _a.triggeredTargets1.remove(trigger.target);
      trigger.untrigger();
      if (!result2.bool) {
        trigger.targets.push(player);
      }
    }
  },
  fengjie: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      return game.hasPlayer((current) => current !== player);
    },
    async content(event, trigger, player) {
      var _a;
      const result2 = await player.chooseTarget({
        prompt: "\u8BF7\u9009\u62E9\u3010\u5949\u8282\u3011\u7684\u76EE\u6807",
        prompt2: "\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5E76\u83B7\u5F97\u5982\u4E0B\u6548\u679C\u76F4\u5230\u4F60\u4E0B\u56DE\u5408\u5F00\u59CB\uFF1A\u4E00\u540D\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06\u624B\u724C\u6478\u81F3\uFF08\u81F3\u591A\u6478\u81F3\u56DB\u5F20\uFF09\u6216\u5F03\u7F6E\u81F3\u4E0E\u5176\u4F53\u529B\u503C\u76F8\u7B49\u3002",
        filterTarget: lib.filter.notMe,
        forced: true,
        ai(target2) {
          return (target2.hp - player.countCards("h")) / get.threaten(target2);
        }
      }).forResult();
      if (!result2.bool || !((_a = result2.targets) == null ? void 0 : _a.length)) {
        return;
      }
      const target = result2.targets[0];
      player.line(target, "green");
      game.log(player, "\u9009\u62E9\u4E86", target);
      player.storage.fengjie2 = target;
      player.addTempSkill("fengjie2", { player: "phaseBegin" });
      await game.delayx();
    }
  },
  fengjie2: {
    audio: "fengjie",
    trigger: { global: "phaseJieshuBegin" },
    forced: true,
    charlotte: true,
    onremove: true,
    sourceSkill: "fengjie",
    filter(event, player) {
      if (!player.storage.fengjie2 || !player.storage.fengjie2.isIn()) {
        return false;
      }
      const num1 = player.countCards("h");
      const num2 = player.storage.fengjie2.hp;
      return num1 !== num2;
    },
    logTarget(event, player) {
      return player == null ? void 0 : player.storage.fengjie2;
    },
    async content(event, trigger, player) {
      const num1 = player.countCards("h");
      const num2 = player.storage.fengjie2.hp;
      if (num1 > num2) {
        await player.chooseToDiscard({
          selectCard: num1 - num2,
          position: "h",
          forced: true,
          allowChooseAll: true
        });
        return;
      }
      await player.drawTo(Math.min(4, num2));
    }
  },
  //陈武董袭
  spyilie: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    async cost(event, trigger, player) {
      const result2 = await player.chooseControl({
        controls: ["\u9009\u9879\u4E00", "\u9009\u9879\u4E8C", "\u80CC\u6C34\uFF01", "cancel2"],
        choiceList: ["\u672C\u9636\u6BB5\u5185\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1", "\u672C\u56DE\u5408\u5185\u4F7F\u7528\u3010\u6740\u3011\u88AB\u3010\u95EA\u3011\u62B5\u6D88\u65F6\u6478\u4E00\u5F20\u724C", "\u80CC\u6C34\uFF01\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u4F9D\u6B21\u6267\u884C\u4E0A\u8FF0\u6240\u6709\u9009\u9879"],
        ai() {
          if (player.countCards("hs", (card) => get.name(card) === "sha" && player.hasValueTarget(card)) > player.getCardUsable({ name: "sha" })) {
            return 0;
          }
          return 1;
        }
      }).forResult();
      event.result = {
        bool: result2.control !== "cancel2",
        cost_data: {
          index: result2.index,
          control: result2.control
        }
      };
    },
    async content(event, trigger, player) {
      const { index, control } = event.cost_data;
      game.log(player, "\u9009\u62E9\u4E86", "#g\u3010\u6BC5\u70C8\u3011", "\u7684", `#y${control}`);
      if (index % 2 === 0) {
        player.addTempSkill("spyilie_add", "phaseUseEnd");
      }
      if (index > 0) {
        player.addTempSkill("spyilie_miss");
      }
      if (index === 2) {
        await player.loseHp();
      }
    },
    subSkill: {
      add: {
        charlotte: true,
        mod: {
          cardUsable(card, player, num) {
            if (card.name === "sha") {
              return num + 1;
            }
          }
        }
      },
      miss: {
        charlotte: true,
        audio: "spyilie",
        trigger: { player: "shaMiss" },
        forced: true,
        async content(event, trigger, player) {
          await player.draw();
        }
      }
    }
  },
  spfenming: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter: (event, player) => game.hasPlayer((current) => lib.skill.spfenming.filterTarget(null, player, current)),
    filterTarget(card, player, target) {
      if (target.hp > player.hp) {
        return false;
      }
      return !target.isLinked() || target.hasCard((card2) => lib.filter.canBeGained(card2, player, target), target === player ? "e" : "he");
    },
    async content(event, trigger, player) {
      const target = event.target;
      if (!target.isLinked()) {
        await target.link();
        return;
      }
      await player.gainPlayerCard(target, target === player ? "e" : "he", true);
    },
    ai: {
      order: 10,
      result: {
        player: 1,
        target(player, target) {
          if (!target.isLinked()) {
            return get.sgnAttitude(player, target) * get.effect(target, { name: "tiesuo" }, player, player);
          }
          return get.sgnAttitude(player, target) * get.effect(target, { name: "shunshou_copy2" }, player, player);
        }
      }
    }
  },
  //周处
  rechuhai: {
    audio: "chuhai",
    dutySkill: true,
    locked: false,
    group: ["rechuhai_add", "rechuhai_achieve", "rechuhai_fail", "rechuhai_chuhai"],
    derivation: "zhangming",
    subSkill: {
      chuhai: {
        audio: "chuhai1.mp3",
        inherit: "chuhai",
        prompt: "\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C\u62FC\u70B9"
      },
      add: {
        trigger: { player: "compare" },
        forced: true,
        popup: false,
        filter(event, player) {
          return event.getParent().name === "rechuhai_chuhai" && event.num1 < 13 && player.countCards("e") < 4;
        },
        async content(event, trigger, player) {
          const num = 4 - player.countCards("e");
          game.log(player, "\u7684\u62FC\u70B9\u724C\u70B9\u6570+", num);
          trigger.num1 = Math.min(13, trigger.num1 + num);
        }
      },
      achieve: {
        audio: "chuhai2.mp3",
        trigger: { player: "equipAfter" },
        forced: true,
        skillAnimation: true,
        animationColor: "wood",
        filter(event, player) {
          return player.countCards("e") > 2;
        },
        async content(event, trigger, player) {
          player.awakenSkill("rechuhai");
          game.log(player, "\u6210\u529F\u5B8C\u6210\u4F7F\u547D");
          if (player.isDamaged()) {
            await player.recover(player.maxHp - player.hp);
          }
          player.changeSkills(["zhangming"], ["xianghai"]);
        }
      },
      fail: {
        audio: "chuhai3.mp3",
        trigger: { player: "chooseToCompareAfter" },
        forced: true,
        filter(event, player) {
          return event.getParent().name === "rechuhai_chuhai" && event.num1 < 7 && !event.result.bool;
        },
        async content(event, trigger, player) {
          player.awakenSkill("rechuhai");
          game.log(player, "\u4F7F\u547D\u5931\u8D25");
        }
      }
    }
  },
  zhangming: {
    audio: 2,
    trigger: { player: "useCard" },
    forced: true,
    filter(event, player) {
      return get.suit(event.card) === "club";
    },
    async content(event, trigger, player) {
      trigger.directHit.addArray(game.filterPlayer());
    },
    group: "zhangming_damage",
    subSkill: {
      damage: {
        audio: "zhangming",
        trigger: { source: "damageEnd" },
        forced: true,
        usable: 1,
        filter(event, player) {
          return player !== event.player;
        },
        logTarget: "player",
        async content(event, trigger, player) {
          let list = [];
          let cards2 = [];
          let target = trigger.player;
          let hs = target.getCards("h");
          let card;
          if (hs.length > 0) {
            card = hs.randomGet();
            list.push(get.type2(card, target));
            player.showCards(card, `${get.translation(player)}\u5BF9${get.translation(target)}\u53D1\u52A8\u4E86\u3010\u5F70\u540D\u3011`);
          }
          target.discard(card);
          for (const pileCard of ui.cardPile.childNodes) {
            let type = get.type2(pileCard, false);
            if (!list.includes(type)) {
              list.push(type);
              cards2.push(pileCard);
            }
          }
          player.gain(cards2, "gain2").gaintag.add("zhangming");
          player.addTempSkill("zhangming_keep");
        }
      },
      keep: {
        charlotte: true,
        onremove(player) {
          player.removeGaintag("zhangming");
        },
        mod: {
          ignoredHandcard(card, player) {
            if (card.hasGaintag("zhangming")) {
              return true;
            }
          },
          cardDiscardable(card, player, name) {
            if (name === "phaseDiscard" && card.hasGaintag("zhangming")) {
              return false;
            }
          }
        }
      }
    }
  },
  xianghai: {
    audio: 2,
    global: "xianghai_g",
    mod: {
      cardname(card) {
        if (get.type(card, null, false) === "equip") {
          return "jiu";
        }
      }
    },
    ai: {
      threaten: 2
    }
  },
  xianghai_g: {
    mod: {
      maxHandcard(player, num) {
        return num - game.countPlayer((current) => current !== player && current.hasSkill("xianghai"));
      }
    }
  },
  chuhai: {
    audio: 3,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((target) => player.canCompare(target, true));
    },
    filterTarget(card, player, target) {
      return player.canCompare(target, true);
    },
    async content(event, trigger, player) {
      const { target } = event;
      await player.draw();
      if (!player.canCompare(target)) {
        return;
      }
      const result2 = await player.chooseToCompare(target).forResult();
      if (result2.bool) {
        player.storage.chuhai2 = target;
        player.addTempSkill("chuhai2", "phaseUseEnd");
        if (target.hasCards("h")) {
          player.viewHandcards(target);
          const types = [];
          const cards2 = [];
          const hs = target.getCards("h");
          for (const i of hs) {
            types.add(get.type2(i, target));
          }
          for (const i of types) {
            const card = get.cardPile((card2) => get.type2(card2, false) === i);
            if (card) {
              cards2.push(card);
            }
          }
          if (cards2.length) {
            await player.gain({
              cards: cards2,
              animate: "gain2",
              log: true
            });
          }
        }
      }
    },
    ai: {
      order: 9,
      result: {
        target(player, target) {
          if (player.hasCards("hs", (card) => get.tag(card, "damage") > 0 && player.canUse(card, target, null, true) && get.effect(target, card, player, player) > 0 && player.hasValueTarget(card, null, true))) {
            return -3;
          }
          return -1;
        }
      }
    }
  },
  chuhai2: {
    trigger: { source: "damageSource" },
    forced: true,
    charlotte: true,
    onremove: true,
    sourceSkill: "chuhai",
    filter(event, player) {
      if (event.player !== player.storage.chuhai2) {
        return false;
      }
      for (const i of [1, 2, 3, 4, 5]) {
        if (player.hasEmptySlot(i)) {
          return true;
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      for (const i of [1, 2, 3, 4, 5, 6]) {
        if (player.hasEmptySlot(i)) {
          const sub = `equip${i}`;
          const card = get.cardPile((card2) => get.subtype(card2, false) === sub && !get.cardtag(card2, "gifts") && player.canEquip(card2));
          if (card) {
            player.$gain2(card);
            await game.delayx();
            await player.equip(card);
            break;
          }
        }
      }
    }
  },
  //文鸯
  dbquedi: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    usable(skill, player) {
      return 1 + player.countMark("dbchoujue_add");
    },
    filter(event, player) {
      const { card, targets, target } = event;
      return ["sha", "juedou"].includes(card.name) && targets.length === 1 && (target.countGainableCards(player, "h") > 0 || player.hasCard((card2) => _status.connectMode || get.type(card2, null, player) === "basic" && lib.filter.cardDiscardable(card2, player, "dbquedi"), "h"));
    },
    async cost(event, trigger, player) {
      const { target } = trigger;
      const list = [];
      if (target.countGainableCards(player, "h") > 0) {
        list.push("\u9009\u9879\u4E00");
      }
      if (player.hasCard((card) => get.type(card, null, player) === "basic" && lib.filter.cardDiscardable(card, player, "dbquedi"), "h")) {
        list.push("\u9009\u9879\u4E8C");
      }
      list.push("\u80CC\u6C34\uFF01");
      list.push("cancel2");
      const result2 = await player.chooseControl(list).set("choiceList", [`\u83B7\u5F97${get.translation(target)}\u7684\u4E00\u5F20\u624B\u724C`, `\u5F03\u7F6E\u4E00\u5F20\u57FA\u672C\u724C\u5E76\u4EE4${get.translation(trigger.card)}\u4F24\u5BB3+1`, "\u80CC\u6C34\uFF01\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u6267\u884C\u6240\u6709\u9009\u9879"]).set("prompt", get.prompt(event.skill, target)).set("ai", () => {
        const evt = _status.event.getTrigger();
        const player2 = evt.player;
        const target2 = evt.target;
        const card = evt.card;
        if (get.attitude(player2, target2) > 0) {
          return "cancel2";
        }
        const bool1 = target2.countGainableCards(player2, "h") > 0;
        const bool2 = player2.hasCard((cardx) => get.type(cardx, null, player2) === "basic" && lib.filter.cardDiscardable(cardx, player2, "dbquedi") && get.value(card, player2) < 5, "h") && !target2.hasSkillTag("filterDamage", null, {
          player: player2,
          card
        });
        if (bool1 && bool2 && player2.isDamaged() && player2.maxHp > 1) {
          return "\u80CC\u6C34\uFF01";
        }
        if (bool1) {
          return "\u9009\u9879\u4E00";
        }
        if (bool2) {
          return "\u9009\u9879\u4E8C";
        }
        return "cancel2";
      }).forResult();
      if (typeof (result2 == null ? void 0 : result2.control) == "string" && result2.control != "cancel2") {
        event.result = {
          bool: true,
          cost_data: result2.control
        };
      }
    },
    logTarget: "target",
    async content(event, trigger, player) {
      const { cost_data: control } = event;
      const { target } = trigger;
      if (["\u9009\u9879\u4E00", "\u80CC\u6C34\uFF01"].includes(control) && target.countGainableCards(player, "h") > 0) {
        await player.gainPlayerCard(target, true, "h");
      }
      if (["\u9009\u9879\u4E8C", "\u80CC\u6C34\uFF01"].includes(control) && player.hasCard((card) => get.type(card, null, player) === "basic" && lib.filter.cardDiscardable(card, player, "dbquedi"), "h")) {
        const { bool } = await player.chooseToDiscard("h", "\u5F03\u7F6E\u4E00\u5F20\u57FA\u672C\u724C", { type: "basic" }).forResult();
        if (bool) {
          trigger.getParent().baseDamage++;
        }
      }
      if (control === "\u80CC\u6C34\uFF01") {
        await player.loseMaxHp();
      }
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        var _a;
        if (tag !== "directHit_ai" || !arg || !arg.card || !arg.target || arg.card.name !== "sha" && arg.card.name !== "juedou") {
          return false;
        }
        if (((_a = player.storage.counttrigger) == null ? void 0 : _a.dbquedi) > 0) {
          return false;
        }
        if (arg.target.countCards("h") === 1 && (arg.card.name !== "sha" || !arg.target.hasSkillTag("freeShan", false, {
          player,
          card: arg.card,
          type: "use"
        }) || player.hasSkillTag("unequip", false, {
          name: arg.card ? arg.card.name : null,
          target: arg.target,
          card: arg.card
        }) || player.hasSkillTag("unequip_ai", false, {
          name: arg.card ? arg.card.name : null,
          target: arg.target,
          card: arg.card
        }))) {
          return true;
        }
        return false;
      }
    }
  },
  dbzhuifeng: {
    audio: 2,
    groupSkill: "wei",
    enable: "chooseToUse",
    usable: 2,
    viewAsFilter(player) {
      return player.group === "wei" && player.hp > 0;
    },
    viewAs: { name: "juedou", isCard: true },
    filterCard: () => false,
    selectCard: -1,
    log: false,
    async precontent(event, trigger, player) {
      player.logSkill("dbzhuifeng");
      const loseHpEvent = player.loseHp();
      event.forceDie = true;
      await loseHpEvent;
      if (player.isDead()) {
        const result2 = player.useResult(event.result, event.getParent());
        if (result2 != null) {
          result2.forceDie = true;
        }
      }
    },
    ai: {
      order() {
        return get.order({ name: "juedou" }) - 0.5;
      }
    },
    group: "dbzhuifeng_self",
    subSkill: {
      self: {
        audio: "dbzhuifeng",
        trigger: { player: "damageBegin2" },
        forced: true,
        filter(event, player) {
          const evt = event.getParent();
          return (evt == null ? void 0 : evt.skill) === "dbzhuifeng" && evt.player === player;
        },
        async content(event, trigger, player) {
          trigger.cancel();
          player.tempBanSkill("dbzhuifeng", { player: "phaseUseEnd" });
        }
      }
    }
  },
  dbchongjian: {
    audio: 2,
    groupSkill: "wu",
    hiddenCard(player, name) {
      if (player.group === "wu" && (name === "sha" || name === "jiu") && player.hasCard((card) => get.type(card) === "equip", "hes")) {
        return true;
      }
      return false;
    },
    enable: "chooseToUse",
    filter(event, player) {
      return player.group === "wu" && player.hasCard((card) => get.type(card) === "equip", "hes") && (event.filterCard({ name: "sha" }, player, event) || event.filterCard({ name: "jiu" }, player, event));
    },
    locked: false,
    mod: {
      targetInRange(card) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.dbchongjian) {
          return true;
        }
      }
    },
    chooseButton: {
      dialog() {
        let list = [];
        list.push(["\u57FA\u672C", "", "sha"]);
        for (const i of lib.inpile_nature) {
          list.push(["\u57FA\u672C", "", "sha", i]);
        }
        list.push(["\u57FA\u672C", "", "jiu"]);
        return ui.create.dialog("\u51B2\u575A", [list, "vcard"]);
      },
      filter(button, player) {
        let evt = _status.event.getParent();
        return evt.filterCard({ name: button.link[2], nature: button.link[3], isCard: true }, player, evt);
      },
      check(button) {
        if (_status.event.getParent().type !== "phase") {
          return 1;
        }
        let player = _status.event.player;
        if (button.link[2] === "jiu" && (player.hasCard((card) => get.name(card) === "sha", "hs") || player.countCards("hes", (card) => {
          if (get.type(card) !== "equip") {
            return false;
          }
          if (get.position(card) === "e") {
            if (player.hasSkillTag("noe")) {
              return 10 - get.value(card) > 0;
            }
            let sub = get.subtype(card);
            if (player.hasCard((card2) => get.subtype(card2) === sub && player.canUse(card2, player) && get.effect(player, card2, player, player) > 0, "hs")) {
              return 10 - get.value(card) > 0;
            }
          }
          return 5 - get.value(card) > 0;
        }) > 1)) {
          return player.getUseValue({ name: "jiu" }) * 4;
        }
        return player.getUseValue({ name: button.link[2], nature: button.link[3] }, false);
      },
      backup(links, player) {
        return {
          audio: "dbchongjian",
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            storage: { dbchongjian: true }
          },
          filterCard: { type: "equip" },
          position: "hes",
          popname: true,
          async precontent(event, trigger, player2) {
            player2.addTempSkill("dbchongjian_effect");
          },
          check(card) {
            let player2 = _status.event.player;
            if (get.position(card) === "e") {
              if (player2.hasSkillTag("noe")) {
                return 10 - get.value(card);
              }
              let sub = get.subtype(card);
              if (player2.hasCard((card2) => get.subtype(card2) === sub && player2.canUse(card2, player2) && get.effect(player2, card2, player2, player2) > 0, "hs")) {
                return 10 - get.value(card);
              }
            }
            return 5 - get.value(card);
          }
        };
      },
      prompt(links) {
        return `\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u5F53\u505A${links[0][3] ? get.translation(links[0][3]) : ""}\u3010${get.translation(links[0][2])}\u3011\u4F7F\u7528`;
      }
    },
    ai: {
      respondSha: true,
      unequip_ai: true,
      skillTagFilter(player, tag, arg) {
        var _a, _b;
        if (arg === "respond" || player.group !== "wu") {
          return false;
        }
        if (tag == "unequip_ai") {
          return (_b = (_a = arg == null ? void 0 : arg.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.dbchongjian;
        }
        return player.hasCard({ type: "equip" }, "hes");
      },
      order(item, player) {
        if (_status.event.type !== "phase") {
          return 1;
        }
        player = _status.event.player;
        if (player.hasCard((card) => {
          if (get.value(card, player) < 0) {
            return true;
          }
          let sub = get.subtype(card);
          return player.hasCard((card2) => get.subtype(card2) === sub && player.canUse(card2, player) && get.effect(player, card2, player, player) > 0, "hs") > 0;
        }, "e")) {
          return 10;
        }
        if (player.countCards("hs", "sha") || player.countCards("he", (card) => get.type(card) === "equip" && get.value(card, player) < 5) > 1) {
          return get.order({ name: "jiu" }) - 0.1;
        }
        return get.order({ name: "sha" }) - 0.1;
      },
      result: { player: 1 }
    },
    subSkill: {
      effect: {
        audio: "dbchongjian",
        charlotte: true,
        mod: {
          targetInRange(card) {
            var _a;
            if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.dbchongjian) {
              return true;
            }
          }
        },
        trigger: {
          source: "damageSource",
          player: "useCardToPlayer"
        },
        forced: true,
        logTarget(event, player) {
          return event.name == "damage" ? event.player : event.target;
        },
        filter(event, player, name) {
          var _a;
          if (!event.card || event.card.name !== "sha" || !((_a = event.card.storage) == null ? void 0 : _a.dbchongjian)) {
            return false;
          }
          return event.player.hasGainableCards(player, "e") || name == "useCardToPlayer";
        },
        async content(event, trigger, player) {
          const target = event.targets[0];
          if (trigger.name == "damage") {
            await player.gainPlayerCard({ target, position: "e", forced: true, selectButton: trigger.num });
          } else {
            target.addTempSkill("qinggang2");
            target.storage.qinggang2.add(trigger.card);
            target.markSkill("qinggang2");
          }
        }
      }
    }
  },
  dbchoujue: {
    audio: 2,
    trigger: { source: "dieAfter" },
    forced: true,
    async content(event, trigger, player) {
      await player.gainMaxHp();
      await player.draw(2);
      player.addTempSkill(`${event.name}_add`);
      player.addMark(`${event.name}_add`, 1, false);
    },
    subSkill: {
      add: {
        charlotte: true,
        onremove: true,
        mark: true,
        intro: {
          markcount: (storage, player) => storage || 0,
          content: (storage, player) => `\u672C\u56DE\u5408\u3016\u5374\u654C\u3017\u53EF\u53D1\u52A8\u6B21\u6570+${storage || 0}`
        }
      }
    }
  },
  //王凌
  xingqi: {
    audio: 2,
    trigger: { player: "useCard" },
    forced: true,
    locked: false,
    filter(event, player) {
      return get.type(event.card, null, false) !== "delay" && !player.getStorage("xingqi").includes(event.card.name);
    },
    async content(event, trigger, player) {
      player.markAuto("xingqi", [trigger.card.name]);
      game.log(player, "\u83B7\u5F97\u4E86\u4E00\u4E2A", `#g\u3010\u5907(${get.translation(trigger.card.name)})\u3011`);
    },
    marktext: "\u5907",
    intro: {
      content: "$",
      onunmark(storage, player) {
        delete player.storage.xingqi;
      }
    },
    group: "xingqi_gain",
    subSkill: {
      gain: {
        trigger: { player: "phaseJieshuBegin" },
        direct: true,
        filter(event, player) {
          return player.getStorage("xingqi").length > 0;
        },
        async content(event, trigger, player) {
          var _a;
          player.removeSkill("mibei_mark");
          const result2 = await player.chooseButton({
            createDialog: ["\u661F\u542F\uFF1A\u662F\u5426\u83B7\u5F97\u4E00\u5F20\u724C\uFF1F", [player.getStorage("xingqi"), "vcard"]],
            ai(button) {
              const card2 = { name: button.link[2] };
              const player2 = get.player();
              if (!get.cardPile2((cardx) => cardx.name === card2.name)) {
                return 0;
              }
              return get.value(card2, player2) * player2.getUseValue(card2);
            }
          }).forResult();
          if (!result2.bool || !((_a = result2.links) == null ? void 0 : _a.length)) {
            return;
          }
          player.logSkill("xingqi");
          const name = result2.links[0][2];
          game.log(player, "\u79FB\u53BB\u4E86\u4E00\u4E2A", `#g\u3010\u5907(${get.translation(name)})\u3011`);
          player.unmarkAuto("xingqi", [name]);
          const card = get.cardPile2((cardx) => cardx.name === name);
          if (card) {
            await player.gain({
              cards: [card],
              animate: "gain2"
            });
          }
        }
      }
    }
  },
  xinzifu: {
    audio: "zifu",
    trigger: { player: "phaseUseEnd" },
    forced: true,
    filter(event, player) {
      return player.getStorage("xingqi").length > 0 && !player.hasHistory("useCard", (evt) => evt.getParent("phaseUse") === event);
    },
    async content(event, trigger, player) {
      game.log(player, "\u79FB\u53BB\u4E86\u6240\u6709", "#g\u3010\u5907\u3011");
      player.unmarkSkill("xingqi");
      player.addTempSkill("xinzifu_limit");
      player.addMark("xinzifu_limit", 1, false);
    },
    ai: {
      neg: true,
      combo: "xingqi"
    },
    subSkill: {
      limit: {
        charlotte: true,
        onremove: true,
        markimage: "image/card/handcard.png",
        intro: {
          content(storage, player) {
            let num = -player.countMark("xinzifu_limit");
            return `\u624B\u724C\u4E0A\u9650${num}`;
          }
        },
        mod: {
          maxHandcard(player, num) {
            return num - player.countMark("xinzifu_limit");
          }
        }
      }
    }
  },
  mibei: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    dutySkill: true,
    forced: true,
    locked: false,
    filter(event, player) {
      if (!player.storage.xingqi || !player.storage.xingqi.length) {
        return false;
      }
      const map = { basic: 0, trick: 0, equip: 0 };
      for (const name of player.storage.xingqi) {
        const type = get.type(name);
        if (typeof map[type] === "number") {
          map[type]++;
        }
      }
      return Object.values(map).every((num) => num >= 2);
    },
    logAudio: () => 1,
    skillAnimation: true,
    animationColor: "water",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      game.log(player, "\u6210\u529F\u5B8C\u6210\u4F7F\u547D");
      const types = ["basic", "equip", "trick"];
      const cards2 = [];
      for (const type of types) {
        const card = get.cardPile2((card2) => get.type(card2) === type);
        if (card) {
          cards2.push(card);
        }
      }
      if (cards2.length) {
        await player.gain({
          cards: cards2,
          animate: "gain2"
        });
      }
      player.addSkills("xinmouli");
    },
    ai: {
      combo: "xingqi"
    },
    group: ["mibei_fail", "mibei_silent"],
    derivation: "xinmouli",
    subSkill: {
      silent: {
        charlotte: true,
        trigger: { player: "phaseZhunbeiBegin" },
        silent: true,
        lastDo: true,
        filter(event, player) {
          return !player.getStorage("xingqi").length;
        },
        async content(event, trigger, player) {
          player.addTempSkill("mibei_mark");
        }
      },
      mark: { charlotte: true },
      fail: {
        audio: "mibei2.mp3",
        trigger: { player: "phaseJieshuBegin" },
        filter(event, player) {
          return !player.getStorage("xingqi").length && player.hasSkill("mibei_mark");
        },
        forced: true,
        async content(event, trigger, player) {
          game.log(player, "\u4F7F\u547D\u5931\u8D25");
          player.awakenSkill("mibei");
          await player.loseMaxHp();
        }
      }
    }
  },
  xinmouli: {
    audio: "mouli",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.getStorage("xingqi").length > 0;
    },
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      var _a;
      const { target } = event;
      const result2 = await target.chooseButton({
        createDialog: ["\u8C0B\u7ACB\uFF1A\u662F\u5426\u83B7\u5F97\u4E00\u5F20\u724C\uFF1F", [player.getStorage("xingqi"), "vcard"]],
        forced: true,
        ai(button) {
          const card2 = { name: button.link[2] };
          const currentPlayer = _status.event.player;
          return get.value(card2, currentPlayer);
        }
      }).forResult();
      if (!result2.bool || !((_a = result2.links) == null ? void 0 : _a.length)) {
        return;
      }
      const name = result2.links[0][2];
      game.log(player, "\u79FB\u53BB\u4E86\u4E00\u4E2A", `#g\u3010\u5907(${get.translation(name)})\u3011`);
      player.unmarkAuto("xingqi", [name]);
      const card = get.cardPile2((cardx) => cardx.name === name);
      if (card) {
        await target.gain({
          cards: [card],
          animate: "gain2"
        });
      }
    },
    ai: {
      combo: "xingqi",
      order: 1,
      result: {
        target(player, target) {
          if (target.hasSkillTag("nogain")) {
            return 0;
          }
          return 1;
        }
      }
    }
  },
  mouli: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    filterCard: true,
    position: "h",
    filterTarget: lib.filter.notMe,
    discard: false,
    lose: false,
    delay: false,
    check(card) {
      return 8 - get.value(card);
    },
    async content(event, trigger, player) {
      const { cards: cards2, target } = event;
      player.give(cards2, target);
      if (!target.storage.mouli2) {
        target.storage.mouli2 = [];
      }
      if (!target.storage.mouli3) {
        target.storage.mouli3 = [];
      }
      target.storage.mouli2.add(player);
      target.storage.mouli3.push(player);
      target.addSkill("mouli_effect");
    },
    ai: {
      threaten: 1.2,
      order: 4,
      result: {
        target: 1
      }
    },
    subSkill: {
      effect: {
        trigger: { player: "useCard" },
        forced: true,
        charlotte: true,
        filter(event, player) {
          if (event.card.name !== "sha" && event.card.name !== "shan") {
            return false;
          }
          for (const target of player.storage.mouli3) {
            if (target.isIn()) {
              return true;
            }
          }
          return false;
        },
        logTarget(event, player) {
          return player == null ? void 0 : player.storage.mouli3;
        },
        async content(event, trigger, player) {
          const delay = game.delayx();
          const targets = player.storage.mouli3;
          targets.sortBySeat();
          if (targets.length === 1) {
            const target = targets[0];
            const draw2 = target.draw(3);
            targets.length = 0;
            await delay;
            await draw2;
            return;
          }
          const draw = game.asyncDraw(targets, 3);
          await delay;
          await draw;
          targets.length = 0;
          await game.delayx();
        },
        group: ["mouli_sha", "mouli_shan", "mouli_clear"],
        mark: true,
        intro: {
          content: "\u5DF2\u56E0$\u83B7\u5F97\u201C\u8C0B\u7ACB\u201D\u6548\u679C"
        }
      },
      sha: {
        enable: "chooseToUse",
        viewAs: { name: "sha" },
        filterCard: { color: "black" },
        position: "he",
        prompt: "\u5C06\u4E00\u5F20\u9ED1\u8272\u724C\u5F53\u505A\u6740\u4F7F\u7528",
        check(card) {
          return 6 - get.value(card);
        },
        viewAsFilter(player) {
          return player.countCards("he", { color: "black" }) > 0;
        },
        ai: {
          respondSha: true,
          skillTagFilter(player) {
            return player.countCards("he", { color: "black" }) > 0;
          }
        }
      },
      shan: {
        enable: "chooseToUse",
        viewAs: { name: "shan" },
        filterCard: { color: "red" },
        position: "he",
        prompt: "\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u505A\u95EA\u4F7F\u7528",
        check(card) {
          return 7 - get.value(card);
        },
        viewAsFilter(player) {
          return player.countCards("he", { color: "red" }) > 0;
        },
        ai: {
          respondShan: true,
          skillTagFilter(player) {
            return player.countCards("he", { color: "red" }) > 0;
          }
        }
      },
      clear: {
        trigger: { global: ["phaseBegin", "dieAfter"] },
        forced: true,
        silent: true,
        popup: false,
        lastDo: true,
        forceDie: true,
        filter(event, player) {
          if (event.name === "die" && player === event.player) {
            return true;
          }
          return player.storage.mouli2.includes(event.player);
        },
        async content(event, trigger, player) {
          if (trigger.name === "die" && player === trigger.player) {
            player.removeSkill("mouli_effect");
            delete player.storage.mouli2;
            delete player.storage.mouli3;
            return;
          }
          player.storage.mouli2.remove(trigger.player);
          while (player.storage.mouli3.includes(trigger.player)) {
            player.storage.mouli3.remove(trigger.player);
          }
          if (!player.storage.mouli2.length) {
            player.removeSkill("mouli_effect");
          }
        }
      }
    }
  },
  zifu: {
    audio: 2,
    trigger: { global: "dieAfter" },
    forced: true,
    filter(event, player) {
      return event.player.storage.mouli2 && event.player.storage.mouli2.includes(player);
    },
    async content(event, trigger, player) {
      await player.loseMaxHp(2);
    },
    ai: {
      combo: "mouli",
      neg: true
    }
  },
  //孔融
  xinlirang: {
    audio: "splirang",
    trigger: { global: "phaseDrawBegin2" },
    logTarget: "player",
    filter(event, player) {
      return !event.numFixed && event.player !== player && !player.hasMark("xinlirang");
    },
    prompt2: "\u83B7\u5F97\u4E00\u679A\u201C\u8C26\u201D\u5E76\u4EE4\u5176\u591A\u6478\u4E24\u5F20\u724C",
    check(event, player) {
      return get.attitude(player, event.player) > 0;
    },
    async content(event, trigger, player) {
      trigger.num += 2;
      player.addMark("xinlirang", 1);
      player.addTempSkill("xinlirang_gain");
    },
    marktext: "\u8C26",
    intro: {
      name: "\u8C26",
      content: "mark"
    },
    group: "xinlirang_skip",
    subSkill: {
      gain: {
        audio: "splirang",
        trigger: { global: "phaseDiscardEnd" },
        filter(event, player) {
          return event.player.hasHistory("lose", (evt) => evt.type === "discard" && evt.cards2.filterInD("d").length > 0 && evt.getParent("phaseDiscard") === event);
        },
        async cost(event, trigger, player) {
          var _a;
          const cards2 = trigger.player.getHistory("lose", (evt) => evt.type === "discard" && evt.getParent("phaseDiscard") === trigger).flatMap((evt) => evt.cards2.filterInD("d")).toUniqued();
          const result2 = await player.chooseButton({
            createDialog: ["\u793C\u8BA9\uFF1A\u662F\u5426\u83B7\u5F97\u5176\u4E2D\u81F3\u591A\u4E24\u5F20\u724C\uFF1F", cards2],
            selectButton: [1, 2],
            ai(button) {
              return get.value(button.link);
            }
          }).forResult();
          if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.links) == null ? void 0 : _a.length)) {
            event.result = {
              bool: result2.bool,
              cards: result2.links
            };
          }
        },
        logTarget: "player",
        async content(event, trigger, player) {
          await player.gain({ cards: event.cards, animate: "gain2" });
        }
      },
      skip: {
        audio: "splirang",
        trigger: { player: "phaseBegin" },
        forced: true,
        filter(event, player) {
          return player.hasMark("xinlirang");
        },
        async content(event, trigger, player) {
          player.skip("phaseDraw");
          player.clearMark("xinlirang");
        }
      }
    }
  },
  xinmingshi: {
    audio: "spmingshi",
    trigger: { player: "damageEnd" },
    forced: true,
    logTarget: "source",
    filter(event, player) {
      return event.source && event.source.isIn() && player.hasMark("xinlirang") && event.source.hasCards("hej");
    },
    async content(event, trigger, player) {
      var _a;
      const result2 = await trigger.source.discardPlayerCard({
        target: trigger.source,
        position: "hej",
        forced: true,
        ai(card2) {
          return (get.color(card2.link) === get.event().color ? 4 : 0) - get.value(card2.link);
        }
      }).set("color", get.attitude(trigger.source, player) > 0 ? "red" : "black").forResult();
      if (!result2.bool || !((_a = result2.cards) == null ? void 0 : _a.length)) {
        return;
      }
      const card = result2.cards[0];
      if (get.color(card, trigger.source) === "red") {
        await player.recover();
        return;
      }
      if (get.position(card, true) === "d") {
        await player.gain({
          cards: [card],
          animate: "gain2"
        });
      }
    },
    ai: {
      combo: "xinlirang",
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage") && target.hasMark("xinlirang")) {
            const cards2 = [card];
            if (card.cards && card.cards.length) {
              cards2.addArray(card.cards);
            }
            if (ui.selected.cards.length) {
              cards2.addArray(ui.selected.cards);
            }
            if (!player.countCards("he", (current) => !cards2.includes(current))) {
              return;
            }
            if (!player.countCards("h", (current) => !cards2.includes(current) && get.color(current) === "black" && get.value(current, player) < 6)) {
              return "zerotarget";
            }
            return 0.5;
          }
        }
      }
    }
  },
  spmingshi: {
    audio: 2,
    trigger: { player: "damageEnd" },
    forced: true,
    logTarget: "source",
    filter(event, player) {
      return event.source && player !== event.source && event.source.hasDiscardableCards(event.source, "he");
    },
    getIndex: (event) => event.num,
    async content(event, trigger, player) {
      const { source } = trigger;
      if (source.countDiscardableCards(source, "he")) {
        await source.chooseToDiscard("he", true);
      }
    },
    ai: {
      threaten: 0.8,
      maixie: true,
      maixie_defend: true
    }
  },
  splirang: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      const hs = player.getCards("h");
      if (!hs.length) {
        return false;
      }
      for (const card of hs) {
        if (!lib.filter.cardDiscardable(card, player, "splirang")) {
          return false;
        }
      }
      return true;
    },
    filterCard: true,
    selectCard: -1,
    async content(event, trigger, player) {
      var _a, _b;
      const cards2 = event.cards.filterInD("d");
      if (cards2.length && player.hp > 0) {
        const result2 = await player.chooseButton({
          createDialog: ["\u5C06\u4EFB\u610F\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272", cards2],
          selectButton: [1, Math.min(cards2.length, player.hp)],
          ai(button) {
            return get.value(button.link);
          }
        }).forResult();
        if (result2.bool && ((_a = result2.links) == null ? void 0 : _a.length)) {
          const cards22 = result2.links;
          const result22 = await player.chooseTarget({
            prompt: `\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97${get.translation(event.cards)}`,
            filterTarget: lib.filter.notMe,
            forced: true,
            ai(target) {
              const player2 = get.player();
              let att = get.attitude(player2, target);
              if (target.hasSkillTag("nogain")) {
                att /= 10;
              }
              if (target.hasJudge("lebu")) {
                att /= 5;
              }
              return att;
            }
          }).forResult();
          if ((_b = result22.targets) == null ? void 0 : _b.length) {
            const target = result22.targets[0];
            player.line(target, "green");
            await target.gain({
              cards2: cards22,
              animate: "gain2"
            });
          }
        }
      }
      await player.draw();
    },
    ai: {
      order: 0.1,
      result: {
        player(player) {
          const hs = player.getCards("h");
          if (hs.length <= player.hp && game.hasPlayer((current) => current !== player && get.attitude(player, current) > 0 && !current.hasJudge("lebu") && !current.hasSkillTag("nogain"))) {
            return 1;
          }
          if (get.value(hs, player) < 6) {
            return 1;
          }
          return 0;
        }
      }
    }
  },
  //糜夫人
  xinguixiu: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    filter(event, player) {
      return player.hp % 2 === 1 || player.isDamaged();
    },
    async content(event, trigger, player) {
      if (player.hp % 2 === 1) {
        await player.draw();
        return;
      }
      await player.recover();
    }
  },
  qingyu: {
    audio: 3,
    dutySkill: true,
    locked: true,
    group: ["qingyu_achieve", "qingyu_fail", "qingyu_defend"],
    subSkill: {
      defend: {
        audio: "qingyu1.mp3",
        trigger: { player: "damageBegin2" },
        filter(event, player) {
          return player.countCards("he", (card) => lib.filter.cardDiscardable(card, player, "qingyu_defend")) > 1;
        },
        forced: true,
        async content(event, trigger, player) {
          trigger.cancel();
          await player.chooseToDiscard(2, "he", true);
        }
      },
      achieve: {
        audio: "qingyu3.mp3",
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        skillAnimation: true,
        animationColor: "fire",
        filter(event, player) {
          return player.isHealthy() && player.countCards("h") < game.roundNumber;
        },
        async content(event, trigger, player) {
          game.log(player, "\u6210\u529F\u5B8C\u6210\u4F7F\u547D");
          player.awakenSkill("qingyu");
          player.addSkills("xuancun");
        }
      },
      fail: {
        audio: "qingyu2.mp3",
        trigger: { player: "dying" },
        forced: true,
        async content(event, trigger, player) {
          var _a;
          game.log(player, "\u4F7F\u547D\u5931\u8D25");
          player.awakenSkill("qingyu");
          await player.loseMaxHp();
          const targets = game.filterPlayer((current) => current !== player);
          if (!targets.length) {
            return;
          }
          const result2 = targets.length > 1 ? await player.chooseTarget(`\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97${get.poptip("mbyongjue")}`, true, lib.filter.notMe).set("ai", (target) => get.attitude(get.player(), target)).forResult() : {
            bool: true,
            targets
          };
          if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.targets) == null ? void 0 : _a.length)) {
            const target = result2.targets[0];
            player.line(target);
            await target.addSkills("mbyongjue");
          }
        }
      }
    },
    derivation: ["xuancun", "mbyongjue"]
  },
  xuancun: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      return player !== event.player && player.countCards("h") < player.hp;
    },
    logTarget: "player",
    check(event, player) {
      return get.attitude(player, event.player) > 0;
    },
    prompt2(event, player) {
      return `\u4EE4\u5176\u6478${get.cnNumber(Math.min(2, player.hp - player.countCards("h")))}\u5F20\u724C`;
    },
    async content(event, trigger, player) {
      await trigger.player.draw(Math.min(2, player.hp - player.countCards("h")));
    }
  },
  mbyongjue: {
    audio: "yongjue",
    trigger: {
      global: "useCard"
    },
    filter(event, player) {
      if (event.player !== _status.currentPhase || event.card.name !== "sha") {
        return false;
      }
      return event.player.getHistory("useCard").indexOf(event) === 0;
    },
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      player.when({
        global: "useCardAfter"
      }).filter((evt) => evt === trigger).step(async (event2, trigger2, player2) => {
        const cards2 = trigger2.cards.filterInD("od");
        if (cards2.length) {
          await player2.gain(cards2, "gain2");
        }
      });
    }
  },
  //羊祜
  mingfa: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    direct: true,
    filter(event, player) {
      return player.storage.mingfa && player.hasCards("h") && player.getCards("he").includes(player.storage.mingfa) && !player.hasSkillTag("noCompareSource") && game.hasPlayer((current) => current !== player && player.canCompare(current));
    },
    async content(event, trigger, player) {
      var _a;
      event.card = player.storage.mingfa;
      delete player.storage.mingfa;
      const result2 = await player.chooseTarget({
        prompt: get.prompt("mingfa"),
        prompt2: `\u7528${get.translation(event.card)}\u548C\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u62FC\u70B9`,
        filterTarget(card2, player2, target2) {
          return player2.canCompare(target2);
        },
        ai(target2) {
          const player2 = get.player();
          const evt = get.event().getParent();
          if (evt == null) {
            return 0;
          }
          const card2 = evt.card;
          if (card2.number > 9 || !target2.hasCards("h", (cardx) => cardx.number >= card2.number + 2)) {
            return -get.attitude(player2, target2) / Math.sqrt(target2.countCards("h"));
          }
          return 0;
        }
      }).forResult();
      if (!(result2 == null ? void 0 : result2.bool) || !((_a = result2.targets) == null ? void 0 : _a.length)) {
        player.removeGaintag("mingfa");
        return;
      }
      const target = result2.targets[0];
      player.logSkill("mingfa", target);
      const next = player.chooseToCompare(target);
      if (!next.fixedResult) {
        next.fixedResult = {};
      }
      next.fixedResult[player.playerid] = event.card;
      const result22 = await next.forResult();
      if (!result22.bool) {
        player.addTempSkill("mingfa_block");
        return;
      }
      await player.gainPlayerCard({
        target,
        position: "he",
        forced: true
      });
      if (event.card.number === 1) {
        return;
      }
      const card = get.cardPile2((card2) => card2.number === event.card.number - 1);
      if (card) {
        await player.gain({
          cards: [card],
          animate: "gain2"
        });
      }
    },
    group: ["mingfa_choose", "mingfa_add", "mingfa_mark"],
    subSkill: {
      block: {
        mod: {
          playerEnabled(card, player, target) {
            if (player !== target) {
              return false;
            }
          }
        }
      },
      choose: {
        trigger: { player: "phaseJieshuBegin" },
        direct: true,
        filter(event, player) {
          return player.countCards("he") > 0;
        },
        async content(event, trigger, player) {
          var _a;
          const result2 = await player.chooseCard({
            prompt: get.prompt("mingfa"),
            prompt2: "\u9009\u62E9\u5C55\u793A\u81EA\u5DF1\u7684\u4E00\u5F20\u724C",
            position: "he",
            ai(card2) {
              return Math.min(13, get.number(card2) + 2) / Math.pow(Math.min(2, get.value(card2)), 0.25);
            }
          }).forResult();
          if (!result2.bool || !((_a = result2.cards) == null ? void 0 : _a.length)) {
            return;
          }
          const card = result2.cards[0];
          player.logSkill("mingfa");
          player.removeGaintag("mingfa");
          player.addGaintag(card, "mingfa");
          player.storage.mingfa = card;
          await player.showCards(card, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u660E\u4F10\u3011`);
        }
      },
      add: {
        audio: "mingfa",
        trigger: { player: "compare", target: "compare" },
        filter(event, player) {
          if (event.player === player) {
            return !event.iwhile;
          }
          return true;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          if (player === trigger.player) {
            trigger.num1 = Math.min(13, trigger.num1 + 2);
          } else {
            trigger.num2 = Math.min(13, trigger.num2 + 2);
          }
          game.log(player, "\u7684\u62FC\u70B9\u724C\u70B9\u6570+2");
        }
      },
      mark: {
        trigger: { player: "gainEnd" },
        silent: true,
        firstDo: true,
        filter(event, player) {
          return player.storage.mingfa && event.cards.includes(player.storage.mingfa) && player.getCards("h").includes(player.storage.mingfa);
        },
        async content(event, trigger, player) {
          player.addGaintag(player.storage.mingfa, "mingfa");
        }
      }
    }
  },
  rongbei: {
    audio: 2,
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "thunder",
    filter(event, player) {
      return game.hasPlayer((current) => lib.skill.rongbei.filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      for (const i of [1, 2, 3, 4, 5]) {
        if (target.hasEmptySlot(i)) {
          return true;
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      const { target } = event;
      player.awakenSkill(event.name);
      for (const num of [1, 2, 3, 4, 5]) {
        if (!target.hasEmptySlot(num)) {
          continue;
        }
        const card = get.cardPile2((card2) => get.subtype(card2) === `equip${num}` && target.canUse(card2, target));
        if (card) {
          await target.chooseUseTarget({
            card,
            forced: true,
            nopopup: true
          });
        }
      }
    },
    ai: {
      order: 5,
      result: {
        target(player, target) {
          return (target.hasSkillTag("noe") ? 2 : 1) * (5 - target.countCards("e") - target.countDisabled());
        }
      }
    }
  },
  //桥公
  yizhu: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      var _a;
      await player.draw(2);
      const hs = player.getCards("he");
      if (!hs.length) {
        return;
      }
      let cards2;
      if (hs.length <= 2) {
        cards2 = hs;
      } else {
        const result2 = await player.chooseCard({
          prompt: "\u9009\u62E9\u4E24\u5F20\u724C\u6D17\u5165\u724C\u5806",
          selectCard: 2,
          position: "he",
          forced: true
        }).forResult();
        if (!result2.bool || !((_a = result2.cards) == null ? void 0 : _a.length)) {
          return;
        }
        cards2 = result2.cards;
      }
      player.$throw(cards2.length, 1e3);
      const loseEvent = player.lose({
        cards: cards2,
        position: ui.cardPile
      });
      loseEvent.insert_index = () => ui.cardPile.childNodes[get.rand(0, game.players.length * 2 - 2)];
      player.markAuto("yizhu", cards2);
      await loseEvent;
      game.updateRoundNumber();
      await game.delayx();
    },
    intro: {
      mark(dialog, content, player) {
        if (player === game.me || player.isUnderControl()) {
          dialog.addAuto(content);
        } else {
          const names = [];
          for (const card of content) {
            names.add(card.name);
          }
          return get.translation(names);
        }
      }
    },
    group: ["yizhu_use", "yizhu_clear"],
    subSkill: {
      use: {
        audio: "yizhu",
        trigger: { global: "useCardToPlayer" },
        filter(event, player) {
          var _a, _b;
          return ((_a = player.storage.yizhu) == null ? void 0 : _a.length) && event.player !== player && event.targets.length === 1 && ((_b = event.cards) == null ? void 0 : _b.some((card) => player.storage.yizhu.includes(card)));
        },
        logTarget: "player",
        check(event, player) {
          return get.effect(event.targets[0], event.card, event.player, player) < 0;
        },
        prompt2(event, player) {
          return `\u4EE4${get.translation(event.card)}\u65E0\u6548`;
        },
        async content(event, trigger, player) {
          trigger.cancel();
          trigger.targets.length = 0;
          trigger.getParent().triggeredTargets1.length = 0;
          const list = trigger.cards.filter((card) => player.storage.yizhu.includes(card));
          player.unmarkAuto("yizhu", list);
          await game.delayx();
        }
      },
      clear: {
        forced: true,
        locked: false,
        audio: "yizhu",
        trigger: {
          global: ["loseAfter", "cardsDiscardAfter", "loseAsyncAfter", "equipAfter"]
        },
        filter(event, player) {
          var _a;
          if (event.name !== "cardsDiscard") {
            if (event.position !== ui.discardPile) {
              return false;
            }
            if (!game.hasPlayer((current) => {
              var _a2, _b, _c;
              const evt = (_a2 = event.getl) == null ? void 0 : _a2.call(event, current);
              return (_c = (_b = evt == null ? void 0 : evt.cards) == null ? void 0 : _b.filterInD("od")) == null ? void 0 : _c.length;
            })) {
              return false;
            }
          } else {
            const evt = event.getParent();
            if (((_a = evt == null ? void 0 : evt.relatedEvent) == null ? void 0 : _a.name) === "useCard") {
              return false;
            }
          }
          return event.cards.filterInD("od").some((card) => {
            var _a2;
            return ((_a2 = player.storage.yizhu) != null ? _a2 : []).includes(card);
          });
        },
        async content(event, trigger, player) {
          const cards2 = trigger.cards.filterInD("od").slice();
          player.unmarkAuto("yizhu", cards2);
        }
      }
    }
  },
  luanchou: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    selectTarget: 2,
    filterTarget: true,
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      const targets = event.targets;
      game.countPlayer((current) => {
        const num = current.countMark("luanchou");
        if (num) {
          current.removeMark("luanchou", num);
        }
      });
      targets.sortBySeat();
      for (const i of targets) {
        i.addMark("luanchou", 1);
      }
    },
    global: ["gonghuan", "gonghuan_clear"],
    derivation: "gonghuan",
    marktext: "\u59FB",
    intro: {
      name: "\u5171\u60A3",
      content: () => lib.translate.gonghuan_info,
      onunmark: true
    },
    ai: {
      order: 10,
      expose: 0.2,
      result: {
        target(player, target) {
          if (!ui.selected.targets.length) {
            return -Math.pow(target.hp, 3);
          }
          if (target.hp >= ui.selected.targets[0].hp) {
            return 0;
          }
          return Math.pow(ui.selected.targets[0].hp - target.hp, 3);
        }
      }
    }
  },
  gonghuan: {
    audio: 2,
    forceaudio: true,
    trigger: { global: "damageBegin4" },
    usable: 1,
    forced: true,
    logTarget: "player",
    filter(event, player) {
      return event.player.hp < player.hp && player.hasMark("luanchou") && event.player.hasMark("luanchou") && game.hasPlayer((current) => current.hasSkill("luanchou"));
    },
    async content(event, trigger, player) {
      trigger._gonghuan_player = trigger.player;
      trigger.player = player;
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (_status.luanchou_judging) {
            return;
          }
          if (get.tag(card, "damage") && target.hasMark("luanchou")) {
            let other = game.findPlayer((current) => current !== target && current.hasMark("luanchou") && current.hp > target.hp && (!current.storage.counttrigger || !current.storage.counttrigger.gonghuan));
            if (!other) {
              return;
            }
            _status.luanchou_judging = true;
            let eff = [0, 0, 0, get.damageEffect(other, player, player, get.nature(card)) / get.attitude(player, player)];
            delete _status.luanchou_judging;
            return eff;
          }
        }
      }
    },
    subSkill: {
      clear: {
        trigger: { player: "damageEnd" },
        forced: true,
        popup: false,
        filter(event, player) {
          return event._gonghuan_player;
        },
        async content(event, trigger, player) {
          player.removeMark("luanchou", player.countMark("luanchou"));
          trigger._gonghuan_player.removeMark("luanchou", trigger._gonghuan_player.countMark("luanchou"));
        }
      }
    }
  },
  //刘璋
  xiusheng: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      return player.storage.yinlang && game.hasPlayer((current) => current.group === player.storage.yinlang);
    },
    async content(event, trigger, player) {
      var _a;
      if (player.storage.xiusheng && player.storage.xiusheng.length > 0) {
        player.unmarkSkill("xiusheng");
      }
      const num = game.countPlayer((current) => current.group === player.storage.yinlang);
      if (num <= 0) {
        return;
      }
      await player.draw(num);
      const he = player.getCards("he");
      if (!he.length) {
        return;
      }
      let cards2 = he;
      if (he.length >= num) {
        const result2 = await player.chooseCard({
          prompt: `\u9009\u62E9${get.cnNumber(num)}\u5F20\u724C\u4F5C\u4E3A\u201C\u751F\u201D`,
          selectCard: num,
          position: "he",
          forced: true,
          allowChooseAll: true
        }).forResult();
        if (!(result2 == null ? void 0 : result2.bool) || !((_a = result2.cards) == null ? void 0 : _a.length)) {
          await game.delayx();
          return;
        }
        cards2 = result2.cards;
      }
      player.markAuto("xiusheng", cards2);
      game.log(player, "\u5C06", cards2, "\u653E\u5728\u4E86\u6B66\u5C06\u724C\u4E0A");
      await player.lose({
        cards: cards2,
        position: ui.special,
        toStorage: true
      });
      await game.delayx();
    },
    intro: {
      content: "cards",
      onunmark: "throw"
    },
    ai: { combo: "yinlang" }
  },
  yinlang: {
    audio: 2,
    trigger: { player: "phaseBegin" },
    filter(event, player) {
      return !player.hasSkill("yinlang_round") && game.hasPlayer((current) => current.group && current.group !== "unknown");
    },
    async cost(event, trigger, player) {
      const list = game.filterPlayer((current) => current.group && current.group !== "unknown").map((current) => current.group).toUniqued();
      list.sort((a, b) => lib.group.indexOf(a) - lib.group.indexOf(b));
      if (!player.hasSkill("yinlang")) {
        list.push("cancel2");
      }
      const getn = (group) => game.countPlayer((current) => {
        if (current.group !== group) {
          return false;
        }
        if (get.attitude(current, player) > 0) {
          return 1.5;
        }
        if (!current.inRange(player)) {
          return 1;
        }
        return 0.6;
      });
      const choice = list.toSorted((a, b) => getn(b) - getn(a))[0];
      const result2 = await player.chooseControl({
        prompt: "\u5F15\u72FC\uFF1A\u8BF7\u9009\u62E9\u4E00\u4E2A\u52BF\u529B",
        controls: list,
        ai() {
          return get.event().choice;
        }
      }).set("choice", choice).forResult();
      event.result = {
        bool: result2.control !== "cancel2",
        targets: game.filterPlayer((current) => current.group === result2.control),
        cost_data: {
          group: result2.control
        }
      };
    },
    async content(event, trigger, player) {
      const group = event.cost_data.group;
      game.log(player, "\u9009\u62E9\u4E86", `#y${get.translation(`${group}2`)}`);
      player.storage.yinlang = group;
      player.markSkill("yinlang");
    },
    ai: { combo: "xiusheng" },
    intro: { content: "\u5DF2\u9009\u62E9\u4E86$\u52BF\u529B" },
    group: "yinlang_gain",
    subSkill: {
      round: {},
      gain: {
        audio: "yinlang",
        trigger: { global: "phaseUseBegin" },
        forced: true,
        locked: false,
        filter(event, player) {
          return event.player.group === player.storage.yinlang && event.player.isIn() && player.getStorage("xiusheng").length > 0;
        },
        logTarget: "player",
        async content(event, trigger, player) {
          var _a;
          const str = get.translation(player);
          const target = trigger.player;
          const result2 = await target.chooseControl({
            choiceList: [`\u83B7\u5F97${str}\u7684\u4E00\u5F20\u201C\u751F\u201D\uFF0C\u7136\u540E\u672C\u9636\u6BB5\u4F7F\u7528\u724C\u65F6\u53EA\u80FD\u6307\u5B9A\u5176\u4E3A\u76EE\u6807`, `\u4EE4${str}\u83B7\u5F97\u4E00\u5F20\u201C\u751F\u201D`],
            ai() {
              const { player: player2, target: target2 } = get.event();
              if (get.attitude(player2, target2) > 0) {
                return 1;
              }
              if (!player2.hasCards("hs", (card) => player2.hasValueTarget(card, null, true) && (!player2.canUse(card, target2, null, true) || get.effect(target2, card, player2, player2) < 0))) {
                return 0;
              }
              return 1;
            }
          }).set("target", target).forResult();
          if (typeof (result2 == null ? void 0 : result2.index) !== "number") {
            return;
          }
          const gainner = result2.index === 0 ? target : player;
          if (player.getStorage("xiusheng").length) {
            const result22 = await gainner.chooseButton({
              createDialog: ["\u9009\u62E9\u83B7\u5F97\u4E00\u5F20\u201C\u751F\u201D", player.storage.xiusheng],
              forced: true
            }).forResult();
            if ((_a = result22 == null ? void 0 : result22.links) == null ? void 0 : _a.length) {
              player.unmarkAuto("xiusheng", result22.links);
              await gainner.gain(result22.links, "gain2");
            }
          }
          if (result2.index === 0) {
            target.markAuto("yinlang_block", [player]);
            target.addTempSkill("yinlang_block", "phaseUseAfter");
          }
        }
      },
      block: {
        mod: {
          playerEnabled(card, player, target) {
            const info = get.info(card);
            if (info && info.singleCard && ui.selected.cards.length) {
              return;
            }
            if (!player.getStorage("yinlang_block").includes(target)) {
              return false;
            }
          }
        },
        onremove: true
      }
    }
  },
  huaibi: {
    audio: 2,
    zhuSkill: true,
    mod: {
      maxHandcard(player, num) {
        if (player.storage.yinlang && player.hasZhuSkill("huaibi")) {
          return num + game.countPlayer((current) => current.group === player.storage.yinlang);
        }
      }
    },
    ai: { combo: "yinlang" }
  },
  //张温
  gebo: {
    audio: 2,
    trigger: { global: "recoverAfter" },
    forced: true,
    async content(event, trigger, player) {
      await game.cardsGotoSpecial(get.cards(), "toRenku");
    },
    ai: {
      combo: "spsongshu"
    }
  },
  spsongshu: {
    audio: 2,
    trigger: { global: "phaseDrawBegin1" },
    logTarget: "player",
    filter(event, player) {
      return event.player.hp > player.hp && player.hp > 0 && !event.numFixed && _status.renku.length > 0;
    },
    check(event, player) {
      const num = Math.min(5, player.hp, _status.renku.length);
      if (num <= event.num) {
        return get.attitude(player, event.player) < 0;
      }
      return false;
    },
    async content(event, trigger, player) {
      var _a;
      trigger.changeToZero();
      const num = Math.min(5, player.hp, _status.renku.length);
      const target = trigger.player;
      const result2 = await target.chooseButton({
        createDialog: [`\u9009\u62E9\u83B7\u5F97${get.cnNumber(num)}\u5F20\u724C`, _status.renku],
        selectButton: num,
        forced: true
      }).forResult();
      if (!result2.bool || !((_a = result2.links) == null ? void 0 : _a.length)) {
        return;
      }
      const cards2 = result2.links;
      const gainEvent = target.gain({
        cards: cards2,
        animate: "gain2",
        areaNames: ["fromRenku"]
      });
      target.addTempSkill("spsongshu_block");
      await gainEvent;
    },
    init(player) {
      player.storage.renku = true;
    },
    subSkill: {
      block: {
        mod: {
          playerEnabled(card, player, target) {
            if (player !== target) {
              return false;
            }
          }
        },
        mark: true,
        intro: { content: "\u4E0D\u80FD\u5BF9\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C" }
      }
    },
    ai: {
      combo: "gebo"
    }
  },
  //张机
  jishi: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    forced: true,
    filter(event, player) {
      return event.cards.filterInD().length > 0 && !player.getHistory("sourceDamage", (evt) => evt.card === event.card).length;
    },
    async content(event, trigger, player) {
      const cards2 = trigger.cards.filterInD();
      game.log(player, "\u5C06", cards2, "\u7F6E\u4E8E\u4E86\u4EC1\u5E93");
      await game.cardsGotoSpecial(cards2, "toRenku");
    },
    init(player) {
      player.storage.renku = true;
    },
    group: "jishi_draw",
    subSkill: {
      draw: {
        audio: "jishi",
        trigger: {
          global: ["gainAfter", "cardsDiscardAfter"]
        },
        forced: true,
        filter(event, player) {
          return event.fromRenku === true && !event.outRange;
        },
        async content(event, trigger, player) {
          await player.draw();
        }
      }
    },
    ai: {
      combo: "binglun"
    }
  },
  xinliaoyi: {
    audio: "liaoyi",
    trigger: { global: "phaseBegin" },
    filter(event, player) {
      if (player === event.player) {
        return false;
      }
      if (_status.renku.length) {
        return true;
      }
      return event.player.countCards("h") > event.player.getHp();
    },
    async cost(event, trigger, player) {
      const target = trigger.player;
      const num = Math.max(0, target.countCards("h") - target.getHp());
      const choiceList = ["\u4EE4\u5176\u4ECE\u4EC1\u5E93\u4E2D\u83B7\u5F97\u4E00\u5F20\u724C", `\u4EE4\u5176\u5C06${get.cnNumber(num)}\u5F20\u624B\u724C\u7F6E\u5165\u4EC1\u5E93`];
      const choices = [];
      if (_status.renku.length) {
        choices.push("\u9009\u9879\u4E00");
      } else {
        choiceList[0] = `<span style="opacity:0.5">${choiceList[0]}</span>`;
      }
      if (target.countCards("h") > target.getHp()) {
        choices.push("\u9009\u9879\u4E8C");
      } else {
        choiceList[1] = `<span style="opacity:0.5">${choiceList[1]}</span>`;
      }
      if (!choices.length) {
        return;
      }
      const result2 = await player.chooseControl(choices, "cancel2").set("prompt", get.prompt("xinliaoyi", target)).set("choiceList", choiceList).set("ai", () => {
        const { player: player2, target: target2, controls } = get.event();
        const att = get.attitude(player2, target2);
        if (att > 0) {
          if (controls.includes("\u9009\u9879\u4E00")) {
            return "\u9009\u9879\u4E00";
          }
          return "cancel2";
        }
        if (controls.includes("\u9009\u9879\u4E8C")) {
          return "\u9009\u9879\u4E8C";
        }
        return "cancel2";
      }).set("target", target).forResult();
      event.result = {
        bool: result2.control !== "cancel2",
        cost_data: result2.control
      };
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const target = event.targets[0];
      const control = event.cost_data;
      if (control === "\u9009\u9879\u4E00") {
        if (!_status.renku.length) {
          return;
        }
        const result2 = await target.chooseButton(true, ["\u9009\u62E9\u83B7\u5F97\u4E00\u5F20\u724C", _status.renku]).set("ai", (button) => get.value(button.link, get.player())).set("direct", true).forResult();
        if (result2 == null ? void 0 : result2.bool) {
          await target.gain(result2.links, "gain2", "fromRenku");
        }
      } else {
        const hs = target.getCards("h");
        const num = Math.max(0, target.countCards("h") - target.getHp());
        if (!hs.length) {
          return;
        }
        const result2 = hs.length <= num ? { bool: true, cards: hs } : await target.chooseCard("h", true, `\u5C06${get.cnNumber(num)}\u5F20\u624B\u724C\u7F6E\u4E8E\u4EC1\u5E93\u4E2D`, num).forResult();
        if (result2 == null ? void 0 : result2.bool) {
          target.$throw(result2.cards, 1e3);
          game.log(target, "\u5C06", result2.cards, "\u7F6E\u5165\u4E86\u4EC1\u5E93");
          await target.lose(result2.cards, ui.special, "toRenku");
          await game.delayx();
        }
      }
    },
    init(player) {
      player.storage.renku = true;
    },
    ai: { threaten: 3.4 }
  },
  liaoyi: {
    audio: 2,
    trigger: { global: "phaseBegin" },
    filter(event, player) {
      if (player === event.player) {
        return false;
      }
      const num = event.player.getHp() - event.player.countCards("h");
      if (num < 0) {
        return true;
      }
      return num > 0 && _status.renku.length >= Math.min(4, num);
    },
    logTarget: "player",
    prompt2(event, player) {
      const target = event.player;
      const num = target.getHp() - target.countCards("h");
      if (num < 0) {
        return `\u4EE4${get.translation(target)}\u5C06${get.cnNumber(Math.min(4, -num))}\u5F20\u724C\u7F6E\u5165\u4EC1\u5E93`;
      }
      return `\u4EE4${get.translation(target)}\u4ECE\u4EC1\u5E93\u4E2D\u83B7\u5F97${get.cnNumber(Math.min(4, num))}\u5F20\u724C`;
    },
    check(event, player) {
      const target = event.player;
      const num = target.getHp() - target.countCards("h");
      const att = get.attitude(player, target);
      if (num < 0) {
        if (target.countCards("e", (card) => get.value(card, target) <= 0) >= -num / 2) {
          return att > 0;
        }
        return att <= 0;
      }
      return att > 0;
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      let num = target.getHp() - target.countCards("h");
      if (num < 0) {
        num = Math.min(4, -num);
        const hs = target.getCards("he");
        if (!hs.length) {
          return;
        }
        const result2 = hs.length <= num ? { bool: true, cards: hs } : await target.chooseCard("he", true, `\u5C06${get.cnNumber(num)}\u5F20\u724C\u7F6E\u4E8E\u4EC1\u5E93\u4E2D`, num).forResult();
        if (result2 == null ? void 0 : result2.bool) {
          target.$throw(result2.cards, 1e3);
          game.log(target, "\u5C06", result2.cards, "\u7F6E\u5165\u4E86\u4EC1\u5E93");
          await target.lose(result2.cards, ui.special, "toRenku");
          await game.delayx();
        }
      } else {
        num = Math.min(4, num);
        if (!_status.renku.length) {
          return;
        }
        const result2 = await target.chooseButton([`\u9009\u62E9\u83B7\u5F97${get.cnNumber(num)}\u5F20\u724C`, _status.renku], num, true).set("ai", (button) => get.value(button.link, get.player())).set("direct", true).forResult();
        if (result2 == null ? void 0 : result2.bool) {
          await target.gain(result2.links, "gain2", "fromRenku");
        }
      }
    }
  },
  binglun: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return _status.renku.length > 0;
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u75C5\u8BBA", _status.renku);
      },
      backup(links, player) {
        const obj = lib.skill.binglun_backup;
        obj.card = links[0];
        return obj;
      },
      prompt: () => "\u8BF7\u9009\u62E9\u3010\u75C5\u8BBA\u3011\u7684\u76EE\u6807"
    },
    subSkill: {
      backup: {
        audio: "binglun",
        filterCard: () => false,
        selectCard: -1,
        filterTarget: true,
        delay: false,
        async content(event, trigger, player) {
          const card = lib.skill.binglun_backup.card;
          const { target } = event;
          game.log(card, "\u4ECE\u4EC1\u5E93\u8FDB\u5165\u4E86\u5F03\u724C\u5806");
          player.$throw(card, 1e3);
          await game.delayx();
          const discard = game.cardsDiscard(card);
          discard.fromRenku = true;
          await discard;
          const control = await target.chooseControl().set("choiceList", ["\u6478\u4E00\u5F20\u724C", "\u4E8E\u81EA\u5DF1\u7684\u4E0B\u56DE\u5408\u7ED3\u675F\u540E\u56DE\u590D1\u70B9\u4F53\u529B"]).set("ai", () => _status.event.player.isHealthy() ? 0 : 1).forResult();
          if (control.index === 0) {
            await target.draw();
          } else {
            target.addSkill("binglun_recover");
            target.addMark("binglun_recover", 1, false);
          }
        },
        ai: {
          result: {
            target(player, target) {
              if (target.isDamaged()) {
                return 1.5;
              }
              return 1;
            }
          }
        }
      },
      recover: {
        trigger: { player: "phaseEnd" },
        forced: true,
        popup: false,
        onremove: true,
        charlotte: true,
        async content(event, trigger, player) {
          if (player.isDamaged()) {
            player.logSkill("binglun_recover");
            player.recover({ num: player.countMark("binglun_recover") });
          }
          player.removeSkill("binglun_recover");
        },
        intro: {
          content: "\u4E0B\u56DE\u5408\u7ED3\u675F\u65F6\u56DE\u590D#\u70B9\u4F53\u529B"
        },
        ai: { threaten: 1.7 }
      }
    },
    ai: {
      combo: "jishi",
      order: 2,
      result: {
        player: 1
      }
    }
  },
  mjweipo: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      if (player.hasSkill("mjweipo_used")) {
        return false;
      }
      return game.hasPlayer((current) => !current.hasSkill("mjweipo_effect"));
    },
    filterTarget(card, player, target) {
      return !target.hasSkill("mjweipo_effect");
    },
    async content(event, trigger, player) {
      var _a;
      player.addTempSkill("mjweipo_used");
      const list = ["binglinchengxiax"];
      list.addArray(get.zhinangs());
      const result2 = await player.chooseButton({
        createDialog: ["\u5371\u8FEB\uFF1A\u9009\u62E9\u4E00\u4E2A\u667A\u56CA", [list, "vcard"]],
        forced: true,
        ai(button) {
          var _a2, _b;
          return (_b = (_a2 = get.event().getParent()) == null ? void 0 : _a2.target.getUseValue({ name: button.link[2] })) != null ? _b : 0;
        }
      }).forResult();
      if (!result2.bool || !((_a = result2.links) == null ? void 0 : _a.length)) {
        return;
      }
      const name = result2.links[0][2];
      const { target } = event;
      game.log(player, "\u9009\u62E9\u4E86", `#y${get.translation(name)}`);
      target.storage.mjweipo_effect = name;
      target.storage.mjweipo_source = player;
      target.addSkill("mjweipo_effect");
      await game.delayx();
    },
    subSkill: {
      used: {
        charlotte: true
      }
    },
    ai: {
      order: 7.1,
      result: {
        target(player, target) {
          if (target === player) {
            return player.hasCards("hs", "sha") ? 10 : 0.01;
          }
          return (target.countCards("hs", "sha") + 0.5) * Math.sqrt(Math.max(1, target.hp));
        }
      }
    }
  },
  mjweipo_effect: {
    audio: "mjweipo",
    enable: "phaseUse",
    sourceSkill: "mjweipo",
    filter(event, player) {
      return player.hasCards("h", "sha");
    },
    prompt() {
      return `\u5F03\u7F6E\u4E00\u5F20\u3010\u6740\u3011\u5E76\u83B7\u5F97\u4E00\u5F20${get.translation(_status.event.player.storage.mjweipo_effect)}`;
    },
    filterCard: { name: "sha" },
    check(card) {
      return 6 - get.value(card);
    },
    position: "h",
    popname: true,
    async content(event, trigger, player) {
      const name = player.storage.mjweipo_effect;
      let card = null;
      if (name === "binglinchengxiax") {
        if (!_status.binglinchengxiax) {
          _status.binglinchengxiax = [
            ["spade", 7],
            ["club", 7],
            ["club", 13]
          ];
          game.broadcastAll(() => {
            lib.inpile.add("binglinchengxiax");
          });
        }
        if (_status.binglinchengxiax.length) {
          let info = _status.binglinchengxiax.randomRemove();
          card = game.createCard2("binglinchengxiax", info[0], info[1]);
        }
      }
      if (!card) {
        card = get.cardPile2(name);
      }
      if (card) {
        await player.gain({
          cards: [card],
          animate: "gain2"
        });
      }
      player.removeSkill("mjweipo_effect");
    },
    ai: {
      order: 7,
      result: { player: 1 }
    },
    mark: true,
    marktext: "\u8FEB",
    intro: { content: "\u53EF\u5F03\u7F6E\u4E00\u5F20\u3010\u6740\u3011\u5E76\u83B7\u5F97\u3010$\u3011" },
    group: "mjweipo_remove"
  },
  mjweipo_remove: {
    trigger: { global: ["phaseBegin", "die"] },
    forced: true,
    firstDo: true,
    popup: false,
    sourceSkill: "mjweipo",
    filter(event, player) {
      return event.player === player.storage.mjweipo_source;
    },
    async content(event, trigger, player) {
      player.removeSkill("mjweipo_effect");
    }
  },
  mjchenshi: {
    audio: 2,
    global: ["mjchenshi_player", "mjchenshi_target"],
    ai: { combo: "mjweipo" }
  },
  mjchenshi_player: {
    trigger: { player: "useCardToPlayered" },
    sourceSkill: "mjchenshi",
    filter(event, player) {
      if (!event.card || event.card.name !== "binglinchengxiax" || !event.isFirstTarget) {
        return false;
      }
      return player.countCards("he") > 0 && game.hasPlayer((current) => current !== player && current.hasSkill("mjchenshi"));
    },
    async cost(event, trigger, player) {
      const list = game.filterPlayer((current) => current !== player && current.hasSkill("mjchenshi"));
      event.result = await player.chooseCardTarget({
        prompt: `\u662F\u5426\u4EA4\u7ED9${get.translation(list)}\u4E00\u5F20\u724C\uFF0C\u5C06\u724C\u5806\u9876\u4E09\u5F20\u724C\u4E2D\u4E0D\u4E3A\u3010\u6740\u3011\u7684\u724C\u7F6E\u4E8E\u5F03\u724C\u5806\uFF1F`,
        filterCard: true,
        position: "he",
        filterTarget(card, player2, target) {
          return _status.event.list.includes(target);
        },
        list,
        selectTarget: list.length > 1 ? 1 : -1,
        goon: (() => {
          for (const i of list) {
            if (get.attitude(player, i) > 0) {
              return 1;
            }
            return -1;
          }
        })(),
        ai1(card) {
          if (_status.event.goon > 0) {
            return 7 - get.value(card);
          }
          return 0.01 - get.value(card);
        },
        ai2(target) {
          let card = ui.selected.cards[0];
          return get.value(card, target) * get.attitude(_status.event.player, target);
        }
      }).forResult();
    },
    popup: false,
    async content(event, trigger, player) {
      const {
        cards: cards2,
        targets: [target]
      } = event;
      target.logSkill("mjchenshi");
      player.line(target, "green");
      trigger.getParent().mjchenshi_ai = true;
      await player.give(cards2, target);
      const top = get.cards(3, true).filter((card) => get.name(card) !== "sha");
      if (top.length) {
        game.log(top, "\u8FDB\u5165\u4E86\u5F03\u724C\u5806");
        player.$throw(top, 1e3);
        await game.cardsDiscard(top);
        await game.delayx();
      }
    }
  },
  mjchenshi_target: {
    trigger: { target: "useCardToTargeted" },
    sourceSkill: "mjchenshi",
    filter(event, player) {
      if (!event.card || event.card.name !== "binglinchengxiax") {
        return false;
      }
      return player.countCards("he") > 0 && game.hasPlayer((current) => current !== player && current.hasSkill("mjchenshi"));
    },
    async cost(event, trigger, player) {
      const list = game.filterPlayer((current) => current !== player && current.hasSkill("mjchenshi"));
      event.result = await player.chooseCardTarget({
        prompt: `\u662F\u5426\u4EA4\u7ED9${get.translation(list)}\u4E00\u5F20\u724C\uFF0C\u5C06\u724C\u5806\u9876\u4E09\u5F20\u724C\u4E2D\u7684\u3010\u6740\u3011\u7F6E\u4E8E\u5F03\u724C\u5806\uFF1F`,
        filterCard: true,
        position: "he",
        filterTarget(card, player2, target) {
          return _status.event.list.includes(target);
        },
        list,
        selectTarget: list.length > 1 ? 1 : -1,
        goon: (() => {
          if (trigger.getParent().chenshi_ai) {
            return 1;
          }
          for (const i of list) {
            if (get.attitude(player, i) > 0) {
              return 1;
            }
            return -1;
          }
        })(),
        ai1(card) {
          if (_status.event.goon > 0) {
            return 7 - get.value(card);
          }
          return 3 - get.value(card);
        },
        ai2(target) {
          let card = ui.selected.cards[0];
          return Math.max(0.1, get.value(card, target) * get.attitude(_status.event.player, target));
        }
      }).forResult();
    },
    popup: false,
    async content(event, trigger, player) {
      const {
        cards: cards2,
        targets: [target]
      } = event;
      target.logSkill("mjchenshi");
      player.line(target, "green");
      await player.give(cards2, target);
      const top = get.cards(3, true).filter((card) => get.name(card) === "sha");
      if (top.length) {
        game.log(top, "\u8FDB\u5165\u4E86\u5F03\u724C\u5806");
        player.$throw(top, 1e3);
        await game.cardsDiscard(top);
        await game.delayx();
      }
    }
  },
  mjmouzhi: {
    audio: 2,
    trigger: { player: "damageBegin2" },
    forced: true,
    filter(event, player) {
      if (!event.card || get.suit(event.card) === "none") {
        return false;
      }
      let all = player.getAllHistory("damage");
      if (!all.length) {
        return false;
      }
      return all[all.length - 1].card && get.suit(all[all.length - 1].card) === get.suit(event.card);
    },
    async content(event, trigger, player) {
      trigger.cancel();
    },
    group: "mjmouzhi_mark",
    intro: { content: "\u4E0A\u6B21\u53D7\u5230\u4F24\u5BB3\u7684\u82B1\u8272\uFF1A$" },
    ai: {
      effect: {
        target: (card, player, target) => {
          if (typeof card === "object" && get.tag(card, "damage")) {
            let suit = get.suit(card);
            if (suit === "none") {
              return;
            }
            let all = target.getAllHistory("damage");
            if (!all.length || !all[all.length - 1].card) {
              return;
            }
            if (get.suit(all[all.length - 1].card) === suit) {
              return "zeroplayertarget";
            }
          }
        }
      }
    },
    subSkill: {
      mark: {
        trigger: { player: "damage" },
        silent: true,
        firstDo: true,
        async content(event, trigger, player) {
          if (!trigger.card || get.suit(trigger.card) === "none") {
            player.unmarkSkill("mjmouzhi");
          } else {
            player.markSkill("mjmouzhi");
            game.broadcastAll(
              (player2, suit) => {
                if (player2.marks.mjmouzhi) {
                  player2.marks.mjmouzhi.firstChild.innerHTML = get.translation(suit);
                }
                player2.storage.mjmouzhi = suit;
              },
              player,
              get.suit(trigger.card)
            );
          }
        }
      }
    }
  },
  mjshengxi: {
    audio: "shengxi",
    audioname: ["feiyi"],
    trigger: { player: "phaseJieshuBegin" },
    direct: true,
    filter(event, player) {
      return player.hasHistory("useCard") && !player.hasHistory("sourceDamage");
    },
    async content(event, trigger, player) {
      const list = get.zhinangs();
      const { bool, links } = await player.chooseButton({
        createDialog: [`###${get.prompt("mjshengxi")}###\u83B7\u5F97\u4E00\u5F20\u667A\u56CA\u6216\u6478\u4E00\u5F20\u724C`, [list, "vcard"], [["\u6478\u4E00\u5F20\u724C", "\u53D6\u6D88"], "tdnodes"]],
        forced: true,
        ai(card2) {
          if (card2.link[2]) {
            if (!get.cardPile2((cardx) => cardx.name === card2.link[2])) {
              return 0;
            }
            return (Math.random() + 1.5) * get.value({ name: card2.link[2] }, _status.event.player);
          }
          if (card2.link === "\u6478\u4E00\u5F20\u724C") {
            return 1;
          }
          return 0;
        }
      }).forResult();
      if (!bool || !(links == null ? void 0 : links.length) || links[0] === "\u53D6\u6D88") {
        return;
      }
      player.logSkill("mjshengxi");
      if (links[0] === "\u6478\u4E00\u5F20\u724C") {
        await player.draw();
        return;
      }
      const card = get.cardPile2((card2) => card2.name === links[0][2]);
      if (card) {
        await player.gain({
          cards: [card],
          animate: "gain2"
        });
      }
    },
    group: "mjshengxi_zhunbei",
    subfrequent: ["zhunbei"],
    subSkill: {
      zhunbei: {
        audio: "shengxi",
        audioname: ["feiyi"],
        trigger: { player: "phaseZhunbeiBegin" },
        frequent: true,
        prompt2: "\u4ECE\u6E38\u620F\u5916\u6216\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u3010\u8C03\u5242\u76D0\u6885\u3011",
        async content(event, trigger, player) {
          if (!_status.tiaojiyanmei_suits || _status.tiaojiyanmei_suits.length > 0) {
            if (!lib.inpile.includes("tiaojiyanmei")) {
              lib.inpile.add("tiaojiyanmei");
            }
            if (!_status.tiaojiyanmei_suits) {
              _status.tiaojiyanmei_suits = lib.suit.slice(0);
            }
            await player.gain(game.createCard2("tiaojiyanmei", _status.tiaojiyanmei_suits.randomRemove(), 6), "gain2");
            return;
          }
          const card = get.cardPile2((card2) => card2.name === "tiaojiyanmei");
          if (card) {
            await player.gain({
              cards: [card],
              animate: "gain2"
            });
          }
        }
      }
    }
  },
  mjkuanji: {
    audio: "fyjianyu",
    usable: 1,
    trigger: {
      player: "loseAfter",
      global: "loseAsyncAfter"
    },
    filter(event, player) {
      var _a;
      if (event.type !== "discard") {
        return false;
      }
      const evt = event.getl(player);
      return ((_a = evt == null ? void 0 : evt.cards2) == null ? void 0 : _a.filterInD("d").length) > 0 && game.hasPlayer((current) => player !== current);
    },
    async cost(event, trigger, player) {
      const cards2 = trigger.getl(player).cards2;
      const { links } = await player.chooseButton(["\u5BBD\u6D4E\uFF1A\u662F\u5426\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF1F", cards2.filterInD("d")]).set("ai", (button) => {
        const player2 = get.player();
        if (game.hasPlayer((current) => current !== player2 && get.attitude(player2, current) > 0)) {
          return Math.abs(get.value(button.link, "raw")) + 1;
        }
        return -get.value(button.link, "raw");
      }).forResult();
      if (!(links == null ? void 0 : links.length)) {
        return;
      }
      const card = links[0];
      event.card = card;
      const { bool, targets } = await player.chooseTarget(`\u5C06${get.translation(card)}\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5E76\u6478\u4E00\u5F20\u724C`, lib.filter.notMe, true).set("ai", (target) => {
        const evt = _status.event.getParent();
        return get.attitude(evt.player, target) * get.value(evt.card, target) * (target.hasSkillTag("nogain") ? 0.1 : 1);
      }).forResult();
      event.result = {
        bool,
        targets,
        cost_data: card
      };
    },
    async content(event, trigger, player) {
      await event.targets[0].gain(event.cost_data, "gain2");
      await player.draw();
    }
  },
  mjdingyi: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    locked: false,
    filter(event, player) {
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    logTarget() {
      return game.players;
    },
    async content(event, trigger, player) {
      const list = [];
      for (const i of [0, 1, 2, 3]) {
        list.push(lib.skill[`mjdingyi_${i}`].title);
      }
      const { index } = await player.chooseControl({
        prompt: "\u5B9A\u4EEA\uFF1A\u8BF7\u9009\u62E9\u4E00\u4E2A\u5168\u5C40\u6548\u679C",
        choiceList: list,
        ai() {
          const list1 = player.getEnemies().length;
          const list2 = game.players.length - list1;
          if (list2 - list1 > 1) {
            return 0;
          }
          if (game.players.length < 6) {
            return 2;
          }
          return 3;
        }
      }).forResult();
      if (typeof index !== "number") {
        return;
      }
      const skill = `mjdingyi_${index}`;
      game.log(player, "\u9009\u62E9\u4E86", `#g${lib.skill[skill].title}`);
      for (const target of game.players) {
        target.addSkill(skill);
      }
      await game.delayx();
    },
    subSkill: {
      0: {
        title: "\u6478\u724C\u9636\u6BB5\u7684\u989D\u5B9A\u6478\u724C\u6570+1",
        charlotte: true,
        mark: true,
        marktext: "\u4EEA",
        trigger: { player: "phaseDrawBegin" },
        forced: true,
        filter(event, player) {
          return !event.numFixed;
        },
        async content(event, trigger, player) {
          trigger.num += (player.storage.mjdingyi_plus || 0) + 1;
        },
        intro: {
          content(storage, player) {
            return `\u6478\u724C\u9636\u6BB5\u7684\u989D\u5B9A\u6478\u724C\u6570+${1 * ((player.storage.mjdingyi_plus || 0) + 1)}`;
          }
        }
      },
      1: {
        title: "\u624B\u724C\u4E0A\u9650+2",
        charlotte: true,
        mark: true,
        marktext: "\u4EEA",
        mod: {
          maxHandcard(player, num) {
            return num + 2 * ((player.storage.mjdingyi_plus || 0) + 1);
          }
        },
        intro: {
          content(storage, player) {
            return `\u624B\u724C\u4E0A\u9650+${2 * ((player.storage.mjdingyi_plus || 0) + 1)}`;
          }
        }
      },
      2: {
        title: "\u653B\u51FB\u8303\u56F4+1",
        charlotte: true,
        mark: true,
        marktext: "\u4EEA",
        mod: {
          attackRange(player, num) {
            return num + ((player.storage.mjdingyi_plus || 0) + 1);
          }
        },
        intro: {
          content(storage, player) {
            return `\u653B\u51FB\u8303\u56F4+${(player.storage.mjdingyi_plus || 0) + 1}`;
          }
        }
      },
      3: {
        title: "\u8131\u79BB\u6FD2\u6B7B\u72B6\u6001\u540E\u56DE\u590D1\u70B9\u4F53\u529B",
        charlotte: true,
        mark: true,
        marktext: "\u4EEA",
        trigger: { player: "dyingAfter" },
        forced: true,
        filter(event, player) {
          return player.isDamaged();
        },
        async content(event, trigger, player) {
          await player.recover((player.storage.mjdingyi_plus || 0) + 1);
        },
        intro: {
          content(storage, player) {
            return `\u8131\u79BB\u6FD2\u6B7B\u72B6\u6001\u540E\u56DE\u590D${(player.storage.mjdingyi_plus || 0) + 1}\u70B9\u4F53\u529B`;
          }
        }
      }
    }
  },
  mjzuici: {
    audio: "zuici",
    trigger: { player: "damageEnd" },
    filter(event, player) {
      if (!event.source || !event.source.isIn()) {
        return false;
      }
      for (const i of [0, 1, 2, 3]) {
        if (event.source.hasSkill(`mjdingyi_${i}`)) {
          return true;
        }
      }
      return false;
    },
    logTarget: "source",
    check: () => false,
    async content(event, trigger, player) {
      const target = trigger.source;
      for (const i of [0, 1, 2, 3]) {
        if (target.hasSkill(`mjdingyi_${i}`)) {
          target.removeSkill(`mjdingyi_${i}`);
        }
      }
      const list = get.zhinangs();
      if (!list.length) {
        return;
      }
      const result2 = await player.chooseButton({
        createDialog: [`\u9009\u62E9\u8981\u4EE4${get.translation(target)}\u83B7\u5F97\u7684\u667A\u56CA`, [list, "vcard"]],
        forced: true
      }).forResult();
      if (result2.bool) {
        const card = get.cardPile2((card2) => card2.name === result2.links[0][2]);
        if (card) {
          await target.gain({
            cards: [card],
            animate: "gain2"
          });
        }
      }
    },
    ai: {
      combo: "mjdingyi"
    }
  },
  mjfubi: {
    audio: "fubi",
    enable: "phaseUse",
    filter(event, player) {
      if (player.hasSkill("mjfubi_round")) {
        return false;
      }
      return game.hasPlayer((current) => {
        for (const i of [0, 1, 2, 3]) {
          if (current.hasSkill(`mjdingyi_${i}`)) {
            return true;
          }
        }
        return false;
      });
    },
    filterCard: true,
    selectCard: [0, 1],
    filterTarget(card, player, target) {
      if (ui.selected.cards.length) {
        for (const i of [0, 1, 2, 3]) {
          if (target.hasSkill(`mjdingyi_${i}`)) {
            return true;
          }
        }
      }
      const num = 0;
      for (const i of [0, 1, 2, 3]) {
        if (target.hasSkill(`mjdingyi_${i}`)) {
          return true;
        }
      }
      return num > 1 && num < 4;
    },
    check: () => false,
    position: "he",
    async content(event, trigger, player) {
      const cards2 = event.cards;
      const target = event.target;
      player.addTempSkill("mjfubi_round", "roundStart");
      if (cards2.length) {
        player.addSkill("mjfubi_clear");
        player.markAuto("mjfubi_clear", [target]);
        target.addMark("mjdingyi_plus", 1, false);
        game.log(target, "\u7684", "#g\u3010\u5B9A\u4EEA\u3011", "\u6548\u679C\u589E\u52A0\u4E00\u500D");
        return;
      }
      const list = [];
      const nums = [];
      for (const i of [0, 1, 2, 3]) {
        if (!target.hasSkill(`mjdingyi_${i}`)) {
          list.push(lib.skill[`mjdingyi_${i}`].title);
          nums.push(i);
        }
      }
      if (!list.length) {
        return;
      }
      const result2 = await player.chooseControl({
        prompt: `\u8F85\u5F3C\uFF1A\u8BF7\u9009\u62E9\u4E3A${get.translation(target)}\u66F4\u6362\u7684\u3016\u5B9A\u4EEA\u3017\u6548\u679C`,
        choiceList: list,
        ai() {
          var _a;
          const currentPlayer = _status.event.player;
          const currentTarget = (_a = _status.event.getParent()) == null ? void 0 : _a.target;
          if (get.attitude(currentPlayer, currentTarget) > 0 && !(currentTarget == null ? void 0 : currentTarget.hasSkill("mjdingyi_0"))) {
            return 0;
          }
          return nums.length - 1;
        }
      }).forResult();
      for (const i of [0, 1, 2, 3]) {
        if (target.hasSkill(`mjdingyi_${i}`)) {
          target.removeSkill(`mjdingyi_${i}`);
        }
      }
      const skill = `mjdingyi_${nums[result2.index]}`;
      target.addSkill(skill);
      game.log(target, "\u7684\u6548\u679C\u88AB\u6539\u4E3A", `#g${lib.skill[skill].title}`);
    },
    ai: {
      order: 10,
      expose: 0,
      result: {
        target(player, target) {
          if (target.hasSkill("mjdingyi_0")) {
            return -1;
          }
          return 2;
        }
      },
      combo: "mjdingyi"
    },
    subSkill: {
      round: {},
      clear: {
        trigger: { player: ["phaseBegin", "dieBegin"] },
        forced: true,
        popup: false,
        charlotte: true,
        async content(event, trigger, player) {
          for (const target of player.storage.mjfubi_clear || []) {
            if (target.hasMark("mjdingyi_plus")) {
              target.removeMark("mjdingyi_plus", 1, false);
            }
          }
          delete player.storage.mjfubi_clear;
          player.removeSkill("mjfubi_clear");
        }
      }
    }
  },
  boming: {
    audio: 2,
    enable: "phaseUse",
    usable: 2,
    filter(event, player) {
      return player.countCards("he") > 0;
    },
    filterCard: true,
    position: "he",
    filterTarget: lib.filter.notMe,
    discard: false,
    lose: false,
    delay: false,
    async content(event, trigger, player) {
      const cards2 = event.cards;
      const target = event.target;
      await player.give(cards2, target);
    },
    check(card) {
      return 5 - get.value(card);
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          if (!ui.selected.cards.length) {
            return 0;
          }
          let card = ui.selected.cards[0];
          if (player.hasSkill("ejian") && !player.getStorage("ejian").includes(target)) {
            let dam = get.damageEffect(target, player, target);
            if (dam > 0) {
              return dam;
            }
            let type = get.type(card, null, target);
            let ts = target.getCards("he", (card2) => get.type(card2) === type);
            if (ts.length) {
              let val = get.value(ts, target);
              if (val > get.value(card)) {
                return -Math.max(1, val);
              }
              return 0;
            }
          }
          return get.value(card, target) / 1.5;
        }
      }
    },
    group: "boming_draw",
    subSkill: {
      draw: {
        audio: "boming",
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        locked: false,
        filter(event, player) {
          return player.getHistory("lose", (evt) => evt.getParent(2).name === "boming").length > 1;
        },
        async content(event, trigger, player) {
          await player.draw();
        }
      }
    }
  },
  ejian: {
    audio: 2,
    trigger: { global: "gainAfter" },
    forced: true,
    filter(event, player) {
      const evt = event.getParent();
      const target = event.player;
      if (evt.name !== "boming" || evt.player !== player || player.getStorage("ejian").includes(target) || !target.isIn()) {
        return false;
      }
      const he = target.getCards("he");
      const card = event.cards[0];
      if (!he.includes(card)) {
        return false;
      }
      const type = get.type2(card);
      for (const current of he) {
        if (current !== card && get.type2(current) === type) {
          return true;
        }
      }
      return false;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const cardType = get.type2(trigger.cards[0]);
      const target = trigger.player;
      player.markAuto("ejian", [target]);
      const result2 = await target.chooseControl({
        choiceList: ["\u53D7\u52301\u70B9\u4F24\u5BB3", `\u5C55\u793A\u624B\u724C\u5E76\u5F03\u7F6E\u6240\u6709${get.translation(cardType)}\u724C`],
        ai(evt, current) {
          if (get.damageEffect(current, evt.getParent().player, current) >= 0) {
            return 0;
          }
          const type = evt.cardType;
          const cards2 = current.getCards("he", (card) => get.type2(card) === type);
          if (cards2.length === 1) {
            return 1;
          }
          if (cards2.length >= 2) {
            for (const card of cards2) {
              if (get.tag(card, "save")) {
                return 0;
              }
            }
          }
          if (current.hp === 1) {
            return 1;
          }
          for (const card of cards2) {
            if (get.value(card) >= 8) {
              return 0;
            }
          }
          if (cards2.length > 2 && current.hp > 2) {
            return 0;
          }
          if (cards2.length > 3) {
            return 0;
          }
          return 1;
        }
      }).set("cardType", cardType).forResult();
      if (result2.index !== 1) {
        await target.damage();
        return;
      }
      if (target.hasCards("h")) {
        await target.showHandcards();
      }
      await target.discard({
        cards: target.getCards("he", (card) => get.type2(card) === cardType)
      });
    },
    ai: { combo: "boming", halfneg: true },
    onremove: true,
    intro: { content: "\u5DF2\u5BF9$\u53D1\u52A8\u8FC7\u6B64\u6280\u80FD" }
  },
  yuanqing: {
    audio: 2,
    trigger: { player: "phaseUseEnd" },
    forced: true,
    filter(event, player) {
      return player.hasHistory("useCard", (evt) => evt.getParent("phaseUse") === event);
    },
    async content(event, trigger, player) {
      const map = {};
      const cards2 = [];
      player.getHistory("useCard", (evt) => {
        let type = get.type2(evt.card, false);
        if (!map[type]) {
          map[type] = [];
        }
      });
      for (const card of ui.discardPile.childNodes) {
        let type = get.type2(card, false);
        if (map[type]) {
          map[type].push(card);
        }
      }
      for (const i in map) {
        if (map[i].length) {
          cards2.push(map[i].randomGet());
        }
      }
      if (cards2.length) {
        player.$gain2(cards2, false);
        game.cardsGotoSpecial(cards2, "toRenku");
        game.log(player, "\u5C06", cards2, "\u7F6E\u5165\u4E86\u4EC1\u5E93");
        game.delayx();
      }
    },
    init(player) {
      player.storage.renku = true;
    },
    ai: {
      combo: "shuchen"
    }
  },
  shuchen: {
    audio: 2,
    init(player) {
      player.storage.renku = true;
    },
    trigger: { global: "dying" },
    forced: true,
    filter(event, player) {
      return _status.renku.length > 3;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await player.gain(_status.renku, "gain2", "fromRenku");
      await trigger.player.recover();
    },
    ai: {
      combo: "yuanqing"
    }
  },
  hxrenshi: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.countCards("h") > 0 && (!player.storage.hxrenshi2 || game.hasPlayer((current) => !player.storage.hxrenshi2.includes(current)));
    },
    filterCard: true,
    filterTarget(card, player, target) {
      return !player.storage.hxrenshi2 || !player.storage.hxrenshi2.includes(target);
    },
    position: "h",
    discard: false,
    lose: false,
    delay: false,
    check(cardx) {
      let player = _status.event.player;
      if (player.getStorage("debao").length === 1 && (!game.hasPlayer((current) => get.attitude(player, current) > 0 && current.hp * 1.5 + current.countCards("h") < 4) || game.hasPlayer((current) => get.attitude(player, current) <= 0 && current.hp * 1.5 + current.countCards("h") < 4))) {
        return 0;
      }
      return 5 - get.value(cardx);
    },
    async content(event, trigger, player) {
      const cards2 = event.cards;
      const target = event.target;
      const targets = event.targets;
      player.addTempSkill("hxrenshi2", "phaseUseEnd");
      player.markAuto("hxrenshi2", targets);
      await player.give(cards2, target);
    },
    ai: {
      order: 1,
      result: {
        target(player, target) {
          if (ui.selected.cards.length) {
            return get.value(ui.selected.cards[0], target) + 0.1;
          }
          return 0;
        }
      }
    }
  },
  hxrenshi2: {
    onremove: true
  },
  debao: {
    audio: 2,
    trigger: { global: "gainAfter" },
    forced: true,
    filter(event, player) {
      if (player === event.player || player.getStorage("debao").length >= player.maxHp) {
        return false;
      }
      let evt = event.getl(player);
      return evt && evt.cards2 && evt.cards2.length > 0;
    },
    async content(event, trigger, player) {
      const cards2 = get.cards();
      player.markAuto("debao", cards2);
      player.$gain2(cards2[0], false);
      await game.cardsGotoSpecial(cards2);
      game.log(player, "\u5C06", cards2[0], "\u653E\u5728\u4E86\u6B66\u5C06\u724C\u4E0A");
      await game.delayx();
    },
    marktext: "\u4EC1",
    intro: { content: "cards", onunmark: "throw" },
    group: "debao_gain",
    subSkill: {
      gain: {
        audio: "debao",
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        filter(event, player) {
          return player.getStorage("debao").length > 0;
        },
        async content(event, trigger, player) {
          const cards2 = player.storage.debao;
          await player.gain(cards2, "gain2", "fromStorage");
          cards2.length = 0;
          player.unmarkSkill("debao");
        }
      }
    }
  },
  buqi: {
    audio: 2,
    trigger: { global: "dying" },
    forced: true,
    filter(event, player) {
      return player.getStorage("debao").length > 1;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const storageCards = player.getStorage("debao");
      const result2 = storageCards.length === 2 ? { bool: true, links: storageCards.slice() } : await player.chooseButton({
        createDialog: ["\u4E0D\u5F03\uFF1A\u8BF7\u9009\u62E9\u79FB\u53BB\u4E24\u5F20\u201C\u4EC1\u201D", storageCards],
        selectButton: 2,
        forced: true
      }).forResult();
      if (!result2.bool) {
        return;
      }
      const cards2 = result2.links;
      player.unmarkAuto("debao", cards2);
      player.$throw(cards2, 1e3);
      game.log(player, "\u5C06", cards2, "\u7F6E\u5165\u4E86\u5F03\u724C\u5806");
      await game.delayx();
      await game.cardsDiscard(cards2);
      if (trigger.player.isIn() && trigger.player.isDamaged()) {
        await trigger.player.recover();
      }
    },
    group: "buqi_die",
    subSkill: {
      die: {
        audio: "buqi",
        trigger: { global: "dieAfter" },
        forced: true,
        filter(event, player) {
          return player.getStorage("debao").length > 0;
        },
        async content(event, trigger, player) {
          player.unmarkSkill("debao");
        }
      }
    },
    ai: {
      neg: true,
      combo: "debao"
    }
  },
  guying: {
    audio: 2,
    trigger: {
      player: "loseAfter",
      global: ["loseAsyncAfter", "gainAfter"]
    },
    forced: true,
    usable: 1,
    filter(event, player) {
      var _a, _b;
      const target = _status.currentPhase;
      const evt = (_a = event.getl) == null ? void 0 : _a.call(event, player);
      if (!(evt == null ? void 0 : evt.cards2) || ((_b = evt.cards2) == null ? void 0 : _b.length) !== 1 || !target || target === player || !target.isIn()) {
        return false;
      }
      return get.position(evt.cards2[0]) === "d" || target.getCards("h").includes(evt.cards2[0]) || target.hasCards("he");
    },
    logTarget() {
      return _status.currentPhase;
    },
    async content(event, trigger, player) {
      if (trigger.delay === false) {
        await game.delayx();
      }
      const target = _status.currentPhase;
      const card = trigger.getl(player).cards2[0];
      player.addMark(event.name, 1, false);
      const choiceList = [];
      const str = get.translation(player);
      let addIndex = 0;
      if (target.hasGainableCards(player, "he")) {
        choiceList.push(`\u968F\u673A\u4EA4\u7ED9${str}\u4E00\u5F20\u724C`);
      } else {
        addIndex++;
      }
      if (get.position(card) === "d" || target.getCards("h").includes(card)) {
        choiceList.push(`\u4EE4${str}\u6536\u56DE${get.translation(card)}`);
      }
      let result2;
      if (choiceList.length === 1) {
        result2 = { index: 0 };
      } else {
        result2 = await target.chooseControl().set("choiceList", choiceList).set("sourcex", player).set("card", card).set("ai", () => {
          const player2 = get.player();
          const { sourcex, card: card2 } = get.event();
          if (get.value(card2, sourcex) * get.attitude(player2, sourcex) > 0) {
            return 0;
          }
          return Math.random() > get.value(card2, sourcex) / 6 ? 1 : 0;
        }).forResult();
      }
      if (typeof (result2 == null ? void 0 : result2.index) !== "number") {
        return;
      }
      if (result2.index + addIndex === 0) {
        await target.give(target.getGainableCards(player, "he").randomGet(), player);
      } else {
        if (get.position(card) === "d") {
          await player.gain({ cards: [card], animate: "gain2" });
        } else {
          await player.gain({ cards: [card], animate: "giveAuto", source: player, bySelf: true });
        }
        if (player.isIn() && player.getCards("h").includes(card) && get.type(card, null, player) === "equip") {
          await player.chooseUseTarget(card, true, "nopopup");
        }
      }
    },
    onremove: true,
    intro: { content: "\u5DF2\u53D1\u52A8\u8FC7#\u6B21" },
    group: "guying_discard",
    subSkill: {
      discard: {
        audio: "guying",
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        filter(event, player) {
          return player.countMark("guying") > 0;
        },
        async content(event, trigger, player) {
          const num = player.countMark("guying");
          player.clearMark("guying", false);
          if (num > 0) {
            await player.chooseToDiscard("he", num, true, "allowChooseAll");
          }
        }
      }
    }
  },
  muzhen: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      const list = player.getStorage("muzhen_used");
      if (!list.includes("gain") && player.hasCard((i) => get.type(i) === "equip", "he") && game.hasPlayer((current) => current !== player)) {
        return true;
      }
      if (!list.includes("give") && player.hasCards("he") && game.hasPlayer((current) => current !== player && current.hasCards("e"))) {
        return true;
      }
      return !list.includes("draw") && game.hasPlayer((current) => current !== player);
    },
    chooseButton: {
      dialog(event, player) {
        const list = [
          ["gain", "\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u7F6E\u4E8E\u5176\u4ED6\u89D2\u8272\u7684\u88C5\u5907\u533A\u5185\u5E76\u83B7\u5F97\u5176\u4E00\u5F20\u624B\u724C"],
          ["give", "\u5C06\u81F3\u591A\u4E24\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5E76\u83B7\u5F97\u5176\u88C5\u5907\u533A\u5185\u7684\u4E00\u5F20\u724C"],
          ["draw", "\u4F60\u53EF\u4EE5\u9009\u62E9\u4EFB\u610F\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u8FD9\u4E9B\u89D2\u8272\u624B\u724C\u6570\u548C\u88C5\u5907\u533A\u724C\u6570\u6BCF\u6709\u4E00\u9879\u4E0E\u4F60\u76F8\u540C\uFF0C\u5176\u6478\u4E00\u5F20\u724C\uFF0C\u82E5\u8FD9\u4E9B\u89D2\u8272\u5747\u6478\u4E86\u4E24\u5F20\u724C\uFF0C\u4F60\u6478\u9009\u62E9\u89D2\u8272\u6570\u5F20\u724C"]
        ];
        return ui.create.dialog("\u7766\u9635\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879", [list, "textbutton"], "hidden");
      },
      filter(button, player) {
        const list = player.getStorage("muzhen_used");
        if (list.includes(button.link)) {
          return false;
        }
        if (button.link === "gain") {
          return player.hasCard((i) => get.type(i) === "equip", "he") && game.hasPlayer((current) => current !== player && current.hasCards("h"));
        }
        if (button.link === "give") {
          return player.hasCards("he") && game.hasPlayer((current) => current !== player && current.hasCards("e"));
        }
        return game.hasPlayer((current) => current !== player);
      },
      backup(links) {
        const index = ["gain", "give", "draw"].indexOf(links[0]);
        return {
          audio: "muzhen",
          filterTarget: [
            (card, player, target) => {
              if (target === player) {
                return false;
              }
              return target.canEquip(ui.selected.cards[0]);
            },
            (card, player, target) => {
              if (target === player) {
                return false;
              }
              return target.hasCards("e");
            },
            lib.filter.notMe
          ][index],
          selectTarget: [1, 1, [1, Infinity]][index],
          filterCard: [
            (card, player) => {
              if (get.type(card) !== "equip") {
                return false;
              }
              if (ui.selected.targets.length) {
                return ui.selected.targets[0].canEquip(card);
              }
              return game.hasPlayer((current) => current.canEquip(card));
            },
            true,
            () => false
          ][index],
          selectCard: [1, [1, 2], -1][index],
          ai1(card) {
            return 8 - get.value(card);
          },
          ai2: [
            (target) => {
              const player = get.player();
              return get.attitude(player, target);
            },
            (target) => {
              const player = get.player();
              return get.attitude(player, target);
            },
            (target) => {
              const player = get.player();
              let cache = _status.event.getTempCache("muzhen", "targets");
              if (!Array.isArray(cache)) {
                let extras = [];
                let draws = game.filterPlayer((current) => {
                  if (current === player || get.attitude(player, current) <= 0) {
                    return false;
                  }
                  let num = 0;
                  for (const pos of ["h", "e"]) {
                    if (current.countCards(pos) === player.countCards(pos)) {
                      num++;
                    }
                  }
                  if (num === 2) {
                    extras.add(current);
                  }
                  return num === 1;
                });
                if (draws.length > extras.length) {
                  extras.addArray(draws);
                }
                _status.event.putTempCache("muzhen", "targets", extras);
                cache = extras;
              }
              if (cache.length) {
                return cache.includes(target) ? 2 : 0;
              }
              return get.attitude(player, target) > 0;
            }
          ][index],
          position: "he",
          discard: false,
          lose: false,
          delay: false,
          link: links[0],
          multiline: true,
          multitarget: true,
          async content(event, trigger, player) {
            const { cards: cards2, targets } = event;
            const target = targets[0];
            const { link } = get.info(event.name);
            player.addTempSkill("muzhen_used", "phaseUseEnd");
            player.markAuto("muzhen_used", link);
            switch (link) {
              case "gain": {
                player.$giveAuto(cards2[0], target);
                await game.delayx();
                await target.equip(cards2[0]);
                if (target.hasGainableCards(player, "h")) {
                  await player.gainPlayerCard(target, "h", true);
                }
                break;
              }
              case "give": {
                await player.give(cards2, target);
                if (target.hasGainableCards(player, "e")) {
                  await player.gainPlayerCard(target, "e", true);
                }
                break;
              }
              default: {
                targets.sortBySeat();
                let draw = true;
                await Promise.all(
                  targets.map((target2) => {
                    let num = 0;
                    for (const pos of ["h", "e"]) {
                      if (target2.countCards(pos) === player.countCards(pos)) {
                        num++;
                      }
                    }
                    if (num !== 2) {
                      draw = false;
                    }
                    if (num > 0) {
                      target2.draw(num, "nodelay");
                    }
                    return target2;
                  })
                );
                if (draw) {
                  await player.draw(targets.length);
                }
                break;
              }
            }
          }
        };
      },
      prompt() {
        return "\u8BF7\u9009\u62E9\u3010\u7766\u9635\u3011\u7684\u724C\u548C\u76EE\u6807";
      }
    },
    ai: {
      order: 6,
      result: {
        player: 1
      }
    },
    subSkill: {
      used: {
        onremove: true,
        charlotte: true
      }
    }
  },
  sheyi: {
    audio: 2,
    trigger: { global: "damageBegin4" },
    filter(event, player) {
      return player !== event.player && event.player.hp < player.hp && player.countCards("he") >= Math.max(1, player.hp);
    },
    round: 1,
    async cost(event, trigger, player) {
      const num = Math.max(1, player.hp);
      const { player: target } = trigger;
      event.result = await player.chooseCard("he", get.prompt(event.skill, target), `\u4EA4\u7ED9\u5176\u81F3\u5C11${get.cnNumber(num)}\u5F20\u724C\uFF0C\u9632\u6B62\u5373\u5C06\u53D7\u5230\u7684\u4F24\u5BB3\uFF08${trigger.num}\u70B9\uFF09`, [num, player.countCards("he")], "allowChooseAll").set(
        "goon",
        (() => {
          if (get.attitude(player, target) < 0) {
            return false;
          }
          if (trigger.num < target.hp && get.damageEffect(target, trigger.source, player, trigger.nature) >= 0) {
            return false;
          }
          if (trigger.num < 2 && target.hp > trigger.num) {
            return 6 / Math.sqrt(num);
          }
          if (target === get.zhu(player)) {
            return 9;
          }
          return 8 / Math.sqrt(num);
        })()
      ).set("ai", (card) => {
        const { player: player2, goon } = get.event();
        if (ui.selected.cards.length >= Math.max(1, player2.hp)) {
          return 0;
        }
        if (typeof goon === "number") {
          return goon - get.value(card);
        }
        return 0;
      }).forResult();
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const { player: target } = trigger;
      await player.give(event.cards, target);
      trigger.cancel();
    }
  },
  tianyin: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    filter(event, player) {
      let list = [];
      player.getHistory("useCard", (evt) => {
        list.add(get.type2(evt.card, false));
      });
      for (const card of ui.cardPile.childNodes) {
        if (!list.includes(get.type2(card, false))) {
          return true;
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      const list = [];
      const cards2 = [];
      player.getHistory("useCard", (evt) => {
        list.add(get.type2(evt.card, false));
      });
      for (const card of ui.cardPile.childNodes) {
        let type = get.type2(card, false);
        if (!list.includes(type)) {
          list.push(type);
          cards2.push(card);
        }
      }
      player.gain(cards2, "gain2");
    }
  },
  //王甫赵累
  xunyi: {
    audio: 2,
    trigger: {
      global: ["phaseBefore", "dieAfter"],
      player: "enterGame"
    },
    intro: { content: "\u6548\u679C\u76EE\u6807\uFF1A$" },
    filter(event, player) {
      if (event.name === "die") {
        return player.getStorage("xunyi").includes(event.player);
      }
      return !player.getStorage("xunyi").length && (event.name !== "phase" || game.phaseNumber === 0);
    },
    async cost(event, trigger, player) {
      player.removeSkill("xunyi_effect");
      let prompt = trigger.name === "die" ? "\u662F\u5426\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u201C\u4E49\u201D\uFF1F" : "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u201C\u4E49\u201D";
      event.result = await player.chooseTarget(lib.filter.notMe, "\u6B89\u4E49", prompt, trigger.name !== "die").set("ai", (target) => {
        let player2 = _status.event.player;
        return Math.max(1 + get.attitude(player2, target) * get.threaten(target), Math.random());
      }).forResult();
    },
    async content(event, trigger, player) {
      player.markAuto("xunyi", event.targets);
      player.addSkill("xunyi_effect");
    },
    subSkill: {
      effect: {
        audio: "xunyi",
        trigger: {
          global: ["damageSource", "damageEnd"]
        },
        forced: true,
        charlotte: true,
        onremove(player) {
          player.unmarkAuto("xunyi", player.getStorage("xunyi"));
        },
        getIndex(event) {
          return event.num;
        },
        filter(event, player, name) {
          if (!player.getStorage("xunyi").length) {
            return false;
          }
          let viewer = event[name === "damageEnd" ? "player" : "source"];
          let list = player.getStorage("xunyi").concat([player]);
          if (!list.includes(viewer)) {
            return false;
          }
          let target = list.find((current) => current !== viewer);
          if (!target || name === "damageEnd" && !target.countCards("he")) {
            return false;
          }
          return target.isIn() && target !== event[name !== "damageEnd" ? "player" : "source"];
        },
        logTarget(event, player, name) {
          return player.getStorage("xunyi")[0];
        },
        async content(event, trigger, player) {
          const bool = event.triggername === "damageEnd";
          let viewer = trigger[bool ? "player" : "source"];
          let target = viewer === player ? event.targets[0] : player;
          if (bool) {
            await target.chooseToDiscard("he", true);
          } else {
            await target.draw();
          }
        }
      }
    }
  },
  //狗剩
  reduoji: {
    audio: "duoji",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasCards("he");
    },
    filterCard: true,
    position: "he",
    filterTarget: lib.filter.notMe,
    discard: false,
    toStorage: true,
    delay: false,
    check(card) {
      return 3 - get.value(card);
    },
    async content(event, trigger, player) {
      const cards2 = event.cards;
      const target = event.target;
      player.$give(cards2[0], target, false);
      target.markAuto("reduoji", cards2);
      game.log(player, "\u5C06", cards2[0], "\u653E\u5728\u4E86", target, "\u7684\u6B66\u5C06\u724C\u4E0A");
      await game.delay();
    },
    group: ["reduoji_equip", "reduoji_gain"],
    intro: {
      content: "cards",
      onunmark: "throw"
    },
    ai: {
      order: 1,
      result: { target: -1 }
    },
    subSkill: {
      equip: {
        audio: "duoji",
        trigger: { global: "equipAfter" },
        forced: true,
        filter(event, player) {
          if (player === event.player || !event.player.getStorage("reduoji").length || !event.player.getCards("e").includes(event.card)) {
            return false;
          }
          const evt = event.getParent(2);
          return (evt == null ? void 0 : evt.name) === "useCard" && evt.player === event.player;
        },
        logTarget: "player",
        async content(event, trigger, player) {
          await player.gain(trigger.card, trigger.player, "give", "bySelf");
          const target = trigger.player;
          const storage = target.getStorage("reduoji");
          if (storage.length) {
            const card = storage[0];
            target.$throw(card, 1e3);
            target.unmarkAuto("reduoji", [card]);
            game.log(target, "\u79FB\u53BB\u4E86", card);
            await game.cardsDiscard(card);
            await target.draw();
          }
        }
      },
      gain: {
        audio: "duoji",
        trigger: { global: "phaseEnd" },
        forced: true,
        filter(event, player) {
          return event.player.getStorage("reduoji").length > 0;
        },
        logTarget: "player",
        async content(event, trigger, player) {
          const target = trigger.player;
          const cards2 = target.storage.reduoji;
          target.$give(cards2, player);
          await player.gain(cards2, "fromStorage");
          cards2.length = 0;
          target.unmarkSkill("reduoji");
          await game.delay();
        }
      }
    }
  },
  //SP辛毗
  spyinju: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const target = event.target;
      const result2 = await target.chooseToUse({
        prompt: `\u5F15\u88FE\uFF1A\u5BF9${get.translation(player)}\u4F7F\u7528\u4E00\u5F20\u6740\uFF0C\u6216\u8DF3\u8FC7\u4E0B\u56DE\u5408\u7684\u51FA\u724C\u9636\u6BB5\u548C\u5F03\u724C\u9636\u6BB5`,
        filterCard(card, player2, event2) {
          if (get.name(card) !== "sha") {
            return false;
          }
          return lib.filter.filterCard(card, player2, event2);
        },
        filterTarget(card, player2, target2) {
          if (target2 !== _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
            return false;
          }
          return lib.filter.targetEnabled(card, player2, target2);
        }
      }).set("targetRequired", true).set("complexSelect", true).set("complexTarget", true).set("sourcex", player).forResult();
      if (result2.bool) {
        return;
      }
      target.addSkill("spyinju2");
    },
    ai: {
      order: 1,
      expose: 0.2,
      result: {
        target: -1.5,
        player(player, target) {
          if (!target.canUse("sha", player)) {
            return 0;
          }
          if (target.countCards("h") === 0) {
            return 0;
          }
          if (target.countCards("h") === 1) {
            return -0.1;
          }
          if (player.countCards("h", "shan") === 0) {
            return -1;
          }
          if (player.hp < 2) {
            return -2;
          }
          return -0.5;
        }
      },
      threaten: 1.1
    }
  },
  spyinju2: {
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    charlotte: true,
    sourceSkill: "spyinju",
    async content(event, trigger, player) {
      player.skip("phaseUse");
      player.skip("phaseDiscard");
      player.removeSkill("spyinju2");
      game.log(player, "\u8DF3\u8FC7\u4E86\u51FA\u724C\u9636\u6BB5");
      game.log(player, "\u8DF3\u8FC7\u4E86\u5F03\u724C\u9636\u6BB5");
    },
    mark: true,
    intro: { content: "\u8863\u895F\u88AB\u62FD\u4F4F\u4E86\uFF0C\u4E0B\u4E2A\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\u8DF3\u8FC7\u51FA\u724C\u9636\u6BB5\u548C\u5F03\u724C\u9636\u6BB5" }
  },
  spchijie: {
    audio: 2,
    trigger: { target: "useCardToTarget" },
    usable: 1,
    filter(event, player) {
      return event.player !== player && event.targets.length === 1;
    },
    check(event, player) {
      return get.effect(player, event.card, event.player, player) < 0;
    },
    async content(event, trigger, player) {
      const result2 = await player.judge({
        judge(card) {
          return get.number(card) > 6 ? 2 : 0;
        },
        judge2(result3) {
          return result3.bool;
        }
      }).forResult();
      if (!result2.bool) {
        return;
      }
      trigger.targets.length = 0;
      trigger.getParent().triggeredTargets2.length = 0;
      trigger.cancel();
    }
  },
  //糜夫人
  spcunsi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return !player.isTurnedOver();
    },
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const { target } = event;
      await player.turnOver();
      const card = get.cardPile((card2) => card2.name === "sha");
      if (card) {
        await target.gain({
          cards: [card],
          animate: "gain2"
        });
      }
      target.addSkill("spcunsi2");
      target.addMark("spcunsi2", 1, false);
    },
    ai: {
      order: 1,
      result: {
        target(player, target) {
          const card = { name: "sha", isCard: true };
          if (!target.hasSkillTag("nogain") && game.hasPlayer(
            (current) => get.attitude(target, current) < 0 && !current.hasShan() && target.canUse(card, current) && !current.hasSkillTag("filterDamage", null, {
              player: target,
              card,
              jiu: true
            }) && get.effect(current, card, target) > 0
          )) {
            return 4;
          }
          return 0;
        }
      }
    }
  },
  spcunsi2: {
    charlotte: true,
    trigger: { player: "useCard1" },
    firstDo: true,
    forced: true,
    popup: false,
    onremove: true,
    sourceSkill: "spcunsi",
    filter(event, player) {
      return event.card.name === "sha";
    },
    async content(event, trigger, player) {
      trigger.baseDamage += player.countMark("spcunsi2");
      player.removeSkill("spcunsi2");
    },
    marktext: "\u55E3",
    intro: {
      content: "\u4E0B\u4E00\u5F20\u3010\u6740\u3011\u7684\u4F24\u5BB3+#"
    }
  },
  spguixiu: {
    trigger: { player: "damageEnd" },
    forced: true,
    filter(event, player) {
      if (typeof event.spguixiu === "boolean" && !event.spguixiu) {
        return false;
      }
      return player.isTurnedOver();
    },
    async content(event, trigger, player) {
      await player.turnOver();
    },
    group: ["spguixiu_draw", "spguixiu_count"],
    subSkill: {
      count: {
        trigger: { player: "damageBegin2" },
        lastDo: true,
        silent: true,
        async content(event, trigger, player) {
          event.spguixiu = player.isTurnedOver();
        }
      },
      draw: {
        trigger: { player: "turnOverAfter" },
        forced: true,
        filter(event, player) {
          return !player.isTurnedOver();
        },
        async content(event, trigger, player) {
          await player.draw();
        }
      }
    }
  },
  //那个男人的舅舅
  heji: {
    audio: 2,
    trigger: { global: "useCardAfter" },
    direct: true,
    locked: false,
    filter(event, player) {
      if (event.targets.length !== 1 || event.targets[0] === player || event.targets[0].isDead()) {
        return false;
      }
      if (event.card.name !== "juedou" && (event.card.name !== "sha" || get.color(event.card) !== "red")) {
        return false;
      }
      if (_status.connectMode && player.countCards("h") > 0) {
        return true;
      }
      return player.hasSha() || player.hasUsableCard("juedou");
    },
    clearTime: true,
    async content(event, trigger, player) {
      await player.chooseToUse(
        (card, player2, event2, ...args) => {
          let name = get.name(card);
          if (name !== "sha" && name !== "juedou") {
            return false;
          }
          return lib.filter.cardEnabled(card, player2, event2, ...args);
        },
        `\u5408\u51FB\uFF1A\u662F\u5426\u5BF9${get.translation(trigger.targets[0])}\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u6216\u3010\u51B3\u6597\u3011\uFF1F`
      ).set("logSkill", "heji").set("complexSelect", true).set("filterTarget", (card, player2, target, ...args) => {
        if (target !== _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
          return false;
        }
        return lib.filter.targetEnabled(card, player2, target, ...args);
      }).set("sourcex", trigger.targets[0]).set("addCount", false);
    },
    group: "heji_gain",
    subSkill: {
      gain: {
        trigger: { player: "useCard" },
        forced: true,
        popup: false,
        filter(event, player) {
          return event.card.isCard && event.getParent(2).name === "heji";
        },
        async content(event, trigger, player) {
          const card = get.cardPile2((card2) => get.color(card2, false) === "red", "random");
          if (card) {
            await player.gain(card, "gain2");
          }
        }
      }
    },
    mod: {
      aiOrder(player, card, num) {
        if (get.name(card, player) === "sha" && get.color(card, player) === "red") {
          return num + 0.6 * (_status.event.name === "chooseToUse" && player.hasHistory("useCard", (evt) => evt.card.name === "sha" && evt.cards.length === 1) ? 1 : -1);
        }
      }
    }
  },
  //始计篇·智
  refubi: {
    audio: "fubi",
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    filter(event, player) {
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2("refubi"),
        filterTarget: lib.filter.notMe,
        ai(target) {
          return 1 + get.attitude(_status.event.player, target);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      target.addMark("refubi", 1);
    },
    intro: {
      content(info, player) {
        let str = "\u5DF2\u83B7\u5F97\u201C\u8F85\u5F3C\u201D\u6807\u8BB0";
        if (player.storage.refubi_effect0) {
          str = `${str}\uFF1B\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+${player.storage.refubi_effect0}`;
        }
        if (player.storage.refubi_effect1) {
          str = `${str}\uFF1B\u672C\u56DE\u5408\u76840\u624B\u724C\u4E0A\u9650+${player.storage.refubi_effect1 * 3}`;
        }
        return str;
      }
    },
    marktext: "\u5F3C",
    group: "refubi_buff",
    subSkill: {
      buff: {
        trigger: { global: "phaseZhunbeiBegin" },
        filter(event, player) {
          return event.player !== player && event.player.hasMark("refubi");
        },
        async cost(event, trigger, player) {
          const target = trigger.player;
          const name = get.translation(target);
          const result2 = await player.chooseControl({
            controls: ["cancel2"],
            choiceList: [`\u4EE4${name}\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1`, `\u4EE4${name}\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650+3`],
            ai() {
              const player2 = _status.event.player;
              const target2 = _status.event.getTrigger().player;
              if (get.attitude(player2, target2) <= 0) {
                return "cancel2";
              }
              if (!target2.hasJudge("lebu") && target2.countCards("h", (card) => get.name(card, target2) === "sha" && target2.hasValueTarget(card)) > target2.getCardUsable("sha")) {
                return 0;
              }
              return 1;
            }
          }).forResult();
          event.result = {
            bool: result2.control !== "cancel2",
            targets: [target],
            cost_data: {
              skill: `refubi_effect${result2.index}`
            }
          };
        },
        async content(event, trigger, player) {
          const target = trigger.player;
          const { skill } = event.cost_data;
          target.addTempSkill(skill);
          target.addMark(skill, 1, false);
          game.log(target, ["\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1", "\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650+3"][result.index]);
        }
      },
      effect0: {
        onremove: true,
        mod: {
          cardUsable(card, player, num) {
            if (card.name === "sha") {
              return num + player.countMark("refubi_effect0");
            }
          }
        }
      },
      effect1: {
        onremove: true,
        mod: {
          maxHandcard(player, num) {
            return num + 3 * player.countMark("refubi_effect1");
          }
        }
      }
    }
  },
  rezuici: {
    audio: "zuici",
    enable: "chooseToUse",
    filter(event, player) {
      if (event.type === "phase" || event.type === "dying" && player === event.dying) {
        return player.isDamaged() && player.hasCards("e");
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("###\u7F6A\u8F9E###\u9009\u62E9\u5E9F\u9664\u4E00\u4E2A\u6709\u724C\u7684\u88C5\u5907\u680F\uFF0C\u7136\u540E\u56DE\u590D2\u70B9\u4F53\u529B\uFF0C\u5E76\u53EF\u79FB\u52A8\u201C\u8F85\u5F3C\u201D\u6807\u8BB0\u3002");
      },
      chooseControl(event, player) {
        const list = [];
        for (let i = 1; i < 6; i++) {
          if (player.getEquips(i).length > 0) {
            list.push(`equip${i}`);
          }
        }
        list.push("cancel2");
        return list;
      },
      check(event, player) {
        if (player.hp > 1 && player.getDamagedHp() < 2) {
          return "cancel2";
        }
        const cards2 = player.getCards("e").sort((a, b) => get.value(a) - get.value(b));
        const sub = get.subtype(cards2[0], false);
        if (player.hp < 1) {
          return sub;
        }
        const val = get.value(cards2[0]);
        if (val < 0) {
          return sub;
        }
        return val < 4 ? sub : "cancel2";
      },
      backup(result2) {
        const next = get.copy(lib.skill.rezuicix);
        next.position = result2.control;
        return next;
      }
    },
    ai: {
      order: 2.7,
      result: {
        player: 1
      },
      save: true,
      skillTagFilter(player, tag, arg) {
        return player === arg;
      }
    }
  },
  rezuicix: {
    audio: "zuici",
    sourceSkill: "rezuici",
    async content(event, trigger, player) {
      await player.disableEquip(lib.skill.rezuici_backup.position);
      await player.recover(2);
      let hasRefubi = false;
      let hasTarget = false;
      for (const current of game.players) {
        if (current.hasMark("refubi")) {
          hasRefubi = true;
        } else if (current !== player) {
          hasTarget = true;
        }
        if (hasRefubi && hasTarget) {
          break;
        }
      }
      if (!hasRefubi || !hasTarget) {
        return;
      }
      const result2 = await player.chooseTarget({
        prompt: "\u662F\u5426\u8F6C\u79FB\u201C\u8F85\u5F3C\u201D\u6807\u8BB0\uFF1F",
        filterTarget(card, player2, target2) {
          return target2 !== player2 && !target2.hasMark("refubi");
        },
        ai(target2) {
          const player2 = get.player();
          const attitude = get.attitude(player2, target2);
          return Math.min(attitude, attitude - get.event().preatt);
        }
      }).set(
        "preatt",
        get.attitude(
          player,
          game.findPlayer((current) => current.hasMark("refubi"))
        )
      ).forResult();
      if (!result2.bool) {
        return;
      }
      const target = result2.targets[0];
      player.line(target, "group");
      for (const current of game.filterPlayer()) {
        const num = current.countMark("refubi");
        if (num) {
          current.removeMark("refubi", 1, false);
        }
      }
      target.addMark("refubi", 1);
    },
    ai: {
      result: {
        player: 1
      }
    }
  },
  reshengxi: {
    audio: "shengxi",
    audioname: ["feiyi"],
    trigger: { player: "phaseJieshuBegin" },
    frequent: true,
    preHidden: true,
    filter(event, player) {
      return !player.getHistory("sourceDamage").length;
    },
    async content(event, trigger, player) {
      await player.draw(2);
    }
  },
  fyjianyu: {
    initSkill(skill) {
      if (!lib.skill[skill]) {
        lib.skill[skill] = {
          marktext: "\u55BB",
          intro: {
            markcount: () => 1,
            content: "\u6307\u5B9A\u53E6\u4E00\u540D\u6709\u201C\u55BB\u201D\u7684\u89D2\u8272\u4E3A\u76EE\u6807\u65F6\uFF0C\u5176\u6478\u4E00\u5F20\u724C"
          }
        };
        lib.translate[skill] = "\u8C0F\u55BB";
        lib.translate[`${skill}_bg`] = "\u55BB";
      }
    },
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return game.countPlayer((current) => !current.hasMark(`fyjianyu_${player.playerid}`)) > 1;
    },
    round: 1,
    filterTarget(card, player, target) {
      return !target.hasMark(`fyjianyu_${player.playerid}`);
    },
    selectTarget: 2,
    async content(event, trigger, player) {
      const target = event.target;
      const skill = `fyjianyu_${player.playerid}`;
      game.broadcastAll(lib.skill.fyjianyu.initSkill, skill);
      player.addTempSkill("fyjianyu_draw", { player: "phaseBegin" });
      target.addMark(skill, 1);
    },
    ai: {
      order: 0.1,
      result: {
        target(player, target) {
          if (!ui.selected.targets.length) {
            return target === player ? 1 : 0;
          }
          if (get.attitude(player, target) < 0) {
            return -1.6 * (1 + target.countCards("h", (card) => target.hasValueTarget(card) && get.effect(player, card, target, target) > 0) * Math.sqrt(target.countCards("h")));
          }
          return 0.3 * (1 + target.countCards("h", (card) => target.hasValueTarget(card) && get.effect(player, card, target, target) > 0) * Math.sqrt(target.countCards("h")));
        }
      }
    },
    subSkill: {
      draw: {
        audio: "fyjianyu",
        charlotte: true,
        trigger: { global: "useCardToPlayer" },
        filter(event, player) {
          if (!event.player.isPhaseUsing()) {
            return false;
          }
          return event.player !== event.target && event.player.hasMark(`fyjianyu_${player.playerid}`) && event.target.hasMark(`fyjianyu_${player.playerid}`) && event.target.isIn();
        },
        forced: true,
        logTarget: "target",
        async content(event, trigger, player) {
          await trigger.target.draw();
        },
        onremove(player) {
          game.countPlayer((current) => {
            let num = current.countMark(`fyjianyu_${player.playerid}`);
            if (num) {
              current.removeMark(`fyjianyu_${player.playerid}`);
            }
          });
        }
      }
    }
  },
  spwanwei: {
    audio: 2,
    enable: "chooseToUse",
    round: 1,
    filter(event, player) {
      if (player.hp < 1) {
        return false;
      }
      if (event.type === "dying") {
        return event.dying !== player;
      }
      if (event.type !== "phase") {
        return false;
      }
      return game.hasPlayer((current) => current !== player && current.isDamaged());
    },
    filterTarget(card, player, target) {
      if (_status.event.type === "dying") {
        return target === _status.event.dying;
      }
      return player !== target && target.isDamaged();
    },
    selectTarget() {
      if (_status.event.type === "dying") {
        return -1;
      }
      return 1;
    },
    prompt(event, player) {
      const num = player.getHp();
      if (event.type === "dying") {
        const target = event.dying;
        return `\u4EE4${get.translation(target)}\u56DE\u590D${Math.max(num + 1, 1 - target.hp)}\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u4F60\u5931\u53BB${num}\u70B9\u4F53\u529B`;
      }
      return `\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u56DE\u590D${num + 1}\u70B9\u4F53\u529B\uFF08\u81F3\u5C11\u56DE\u590D\u81F31\uFF09\uFF0C\u7136\u540E\u4F60\u5931\u53BB${num}\u70B9\u4F53\u529B`;
    },
    manualConfirm: true,
    async content(event, trigger, player) {
      const target = event.targets[0];
      const num = player.getHp();
      await target.recover(Math.max(num + 1, 1 - target.hp));
      await player.loseHp(num);
    },
    ai: {
      save: true,
      skillTagFilter(player, tag, target) {
        return player !== target;
      },
      expose: 0.5,
      order: 6,
      result: {
        target(player, target) {
          if (get.attitude(player, target) < 4) {
            return 0;
          }
          if ((!player.hasSkill("spyuejian") || player.countCards("he") < 2) && !player.hasCards("hs", (card) => player.canSaveCard(card, player))) {
            return 0;
          }
          if (_status.event.type !== "dying") {
            const num = player.getHp();
            if (target.getDamagedHp() < 2) {
              return 0;
            }
            return Math.max(num + 1, 1 - target.hp);
          }
          return 1;
        }
      }
    }
  },
  spyuejian: {
    mod: {
      maxHandcardBase(player) {
        return player.maxHp;
      }
    },
    locked: false,
    audio: 2,
    trigger: { player: "dying" },
    filter(event, player) {
      return player.countCards("he") > 1;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard("he", 2, get.prompt(event.skill), "\u5F03\u7F6E\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u56DE\u590D1\u70B9\u4F53\u529B", "chooseonly").set("ai", (card) => 1 / Math.max(0.1, get.value(card))).forResult();
    },
    async content(event, trigger, player) {
      await player.discard(event.cards);
      await player.recover();
    }
  },
  spwuku: {
    audio: 2,
    trigger: { global: "useCard" },
    forced: true,
    preHidden: true,
    filter(event, player) {
      if (get.type(event.card) !== "equip") {
        return false;
      }
      let gz = get.mode() === "guozhan";
      if (gz && event.player.isFriendOf(player)) {
        return false;
      }
      return player.countMark("spwuku") < (gz ? 2 : 3);
    },
    async content(event, trigger, player) {
      player.addMark("spwuku", 1);
    },
    marktext: "\u5E93",
    intro: {
      content: "mark"
    },
    ai: {
      combo: "spmiewu",
      threaten: 3.6
    }
  },
  spsanchen: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "gray",
    filter(event, player) {
      return player.countMark("spwuku") > 2;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.gainMaxHp();
      await player.recover();
      player.addSkills("spmiewu");
    },
    ai: {
      combo: "spwuku"
    },
    derivation: "spmiewu"
  },
  spmiewu: {
    audio: 2,
    enable: ["chooseToUse", "chooseToRespond"],
    filter(event, player) {
      if (!player.countMark("spwuku") || !player.countCards("hse") || player.hasSkill("spmiewu_used")) {
        return false;
      }
      return get.inpileVCardList((info) => {
        if (!["basic", "trick", "delay"].includes(info[0])) {
          return false;
        }
        return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
      }).length;
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          if (!["basic", "trick", "delay"].includes(info[0])) {
            return false;
          }
          return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
        });
        return ui.create.dialog("\u706D\u5434", [list, "vcard"]);
      },
      check(button) {
        if (_status.event.getParent().type !== "phase") {
          return 1;
        }
        const player = get.player();
        if (["wugu", "zhulu_card", "yiyi", "lulitongxin", "lianjunshengyan", "diaohulishan"].includes(button.link[2])) {
          return 0;
        }
        return player.getUseValue({
          name: button.link[2],
          nature: button.link[3]
        });
      },
      backup(links, player) {
        return {
          filterCard: true,
          audio: "spmiewu",
          popname: true,
          check(card) {
            return 8 - get.value(card);
          },
          position: "hse",
          viewAs: { name: links[0][2], nature: links[0][3] },
          log: false,
          async precontent(event, trigger, player2) {
            player2.when({ player: ["useCardAfter", "respondAfter"] }).filter((evt) => evt.getParent() === event.getParent()).step(async (event2, trigger2, player3) => {
              await player3.draw();
            });
            player2.addTempSkill("spmiewu_used");
            player2.logSkill("spmiewu");
            player2.removeMark("spwuku", 1);
          }
        };
      },
      prompt(links, player) {
        return `\u5C06\u4E00\u5F20\u724C\u5F53\u505A${get.translation(links[0][3]) || ""}${get.translation(links[0][2])}\u4F7F\u7528`;
      }
    },
    hiddenCard(player, name) {
      if (!lib.inpile.includes(name)) {
        return false;
      }
      const type = get.type2(name);
      return ["basic", "trick"].includes(type) && player.countMark("spwuku") > 0 && !player.hasSkill("spmiewu_used");
    },
    ai: {
      combo: "spwuku",
      fireAttack: true,
      respondSha: true,
      respondShan: true,
      skillTagFilter(player) {
        if (!player.countMark("spwuku") || !player.countCards("hse") || player.hasSkill("spmiewu_used")) {
          return false;
        }
      },
      order: 7,
      result: {
        player(player) {
          if (_status.event.dying) {
            return get.attitude(player, _status.event.dying);
          }
          return 1;
        }
      }
    },
    subSkill: {
      backup: {},
      used: { charlotte: true }
    }
  },
  qinzheng: {
    audio: 2,
    trigger: { player: ["useCard", "respond"] },
    forced: true,
    filter(event, player) {
      let num = player.getAllHistory("useCard").length + player.getAllHistory("respond").length;
      return num % 3 === 0 || num % 5 === 0 || num % 8 === 0;
    },
    async content(event, trigger, player) {
      let num = player.getAllHistory("useCard").length + player.getAllHistory("respond").length;
      let cards2 = [];
      if (num % 3 === 0) {
        const card = get.cardPile2((card2) => card2.name === "sha" || card2.name === "shan");
        if (card) {
          cards2.push(card);
        }
      }
      if (num % 5 === 0) {
        const card = get.cardPile2((card2) => ["tao", "jiu", "zong", "xionghuangjiu"].includes(card2.name));
        if (card) {
          cards2.push(card);
        }
      }
      if (num % 8 === 0) {
        const card = get.cardPile2((card2) => ["juedou", "wuzhong", "zengbin", "sadouchengbing", "dongzhuxianji", "tongzhougongji"].includes(card2.name));
        if (card) {
          cards2.push(card);
        }
      }
      if (cards2.length) {
        player.gain(cards2, "gain2");
      }
    },
    group: "qinzheng_count",
    intro: {
      content(num) {
        let str = "<li>\u603B\u6B21\u6570\uFF1A";
        str += num;
        str += "<br><li>\u6740/\u95EA\uFF1A";
        str += num % 3;
        str += "/3<br><li>\u6843/\u9152\uFF1A";
        str += num % 5;
        str += "/5<br><li>\u51B3\u6597/\u65E0\u4E2D\u751F\u6709\uFF1A";
        str += num % 8;
        str += "/8";
        return str;
      }
    }
  },
  qinzheng_count: {
    trigger: { player: ["useCard1", "respond"] },
    silent: true,
    firstDo: true,
    noHidden: true,
    sourceSkill: "qinzheng",
    async content(event, trigger, player) {
      player.storage.qinzheng = player.getAllHistory("useCard").length + player.getAllHistory("respond").length;
      player.markSkill("qinzheng");
    }
  },
  spqiai: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasCards("he", (card) => get.type(card) !== "basic");
    },
    filterCard(card) {
      return get.type(card) !== "basic";
    },
    position: "he",
    filterTarget: lib.filter.notMe,
    delay: false,
    discard: false,
    lose: false,
    check(card) {
      const player = _status.event.player;
      if (get.position(card) === "e" && card.name === "jinhe") {
        return 10;
      }
      if (player.isHealthy()) {
        return 7 - get.value(card);
      }
      return 9 - get.value(card);
    },
    async content(event, trigger, player) {
      const { cards: cards2, target } = event;
      await player.give(cards2, target, true);
      if (!target.isIn()) {
        return;
      }
      if (player.isHealthy()) {
        await player.draw(2);
        return;
      }
      const result2 = await target.chooseControl({
        choiceList: [`\u4EE4${get.translation(player)}\u56DE\u590D1\u70B9\u4F53\u529B`, `\u4EE4${get.translation(player)}\u6478\u4E24\u5F20\u724C`]
      }).forResult();
      if (result2.index === 0) {
        await player.recover();
        return;
      }
      await player.draw(2);
    },
    ai: {
      order: 8,
      result: {
        player: 1,
        target(player, target) {
          if (ui.selected.cards.length) {
            const card = ui.selected.cards[0];
            const val = get.value(card, target);
            if (val < 0) {
              return -1;
            }
            if (target.hasSkillTag("nogain")) {
              return 0;
            }
            const useval = target.getUseValue(card);
            if (val < 1 || useval <= 0) {
              return 0.1;
            }
            return Math.sqrt(useval);
          }
          return 0;
        }
      }
    }
  },
  spshanxi: {
    audio: 2,
    init(player) {
      game.addGlobalSkill("spshanxi_bj");
    },
    onremove(player) {
      if (!game.hasPlayer((current) => current.hasSkill("spshanxi", null, null, false), true)) {
        game.removeGlobalSkill("spshanxi_bj");
      }
    },
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => current !== player && !current.hasMark("spshanxi"));
    },
    async cost(event, trigger, player) {
      let eff = 0;
      const target = game.findPlayer((current) => current !== player && current.hasMark("spshanxi"));
      if (target) {
        eff = -get.attitude(player, target) / Math.sqrt(Math.max(1, target.hp));
      }
      event.result = await player.chooseTarget({
        prompt: get.prompt("spshanxi"),
        prompt2: "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u201C\u6A84\u201D",
        filterTarget(card, player2, target2) {
          return target2 !== player2 && !target2.hasMark("spshanxi");
        },
        ai(target2) {
          return -get.attitude(_status.event.player, target2) / Math.sqrt(Math.max(1, target2.hp)) - eff;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      for (const current of game.filterPlayer()) {
        if (current === target) {
          current.addMark("spshanxi", 1);
          continue;
        }
        const num = current.countMark("spshanxi");
        if (num > 0) {
          current.removeMark("spshanxi", num);
        }
      }
    },
    marktext: "\u6A84",
    intro: {
      name2: "\u6A84",
      content: "\u5DF2\u88AB\u8BBE\u4E0B\u7D22\u547D\u6A84\u6587"
    },
    group: "spshanxi_suoming",
    ai: { threaten: 3.3 }
  },
  spshanxi_suoming: {
    audio: "spshanxi",
    trigger: { global: "recoverAfter" },
    forced: true,
    sourceSkill: "spshanxi",
    filter(event, player) {
      return event.player.hasMark("spshanxi") && event.player.hp > 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      var _a;
      const target = trigger.player;
      if (target.countCards("he") < 2) {
        await target.loseHp();
        return;
      }
      const result2 = await target.chooseCard({
        prompt: `\u4EA4\u7ED9${get.translation(player)}\u4E24\u5F20\u724C\uFF0C\u6216\u5931\u53BB1\u70B9\u4F53\u529B`,
        selectCard: 2,
        position: "he",
        ai(card) {
          return 9 - get.value(card);
        }
      }).forResult();
      if (!result2.bool || !((_a = result2.cards) == null ? void 0 : _a.length)) {
        await target.loseHp();
        return;
      }
      await target.give(result2.cards, player);
    }
  },
  spshanxi_bj: {
    trigger: { player: "dieAfter" },
    sourceSkill: "spshanxi",
    filter(event, player) {
      for (const i of game.players) {
        if (i.hasSkill("spshanxi_suoming", null, null, false)) {
          return false;
        }
      }
      return true;
    },
    silent: true,
    forceDie: true,
    charlotte: true,
    async content(event, trigger, player) {
      game.removeGlobalSkill("spshanxi_bj");
    },
    ai: {
      effect: {
        target(card, player, target) {
          const suoming = game.findPlayer((current) => current.hasSkill("spshanxi_suoming"));
          if (suoming && _status.event && target === _status.event.dying && target.hasMark("spshanxi")) {
            if (target.countCards("he") < 2) {
              return "zerotarget";
            }
            return [1, get.attitude(target, suoming) > 0 ? 0 : -1.2];
          }
        }
      }
    }
  },
  shameng: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      let hs = player.getCards("h");
      if (hs.length < 2) {
        return false;
      }
      let red = 0;
      let black = 0;
      for (const i of hs) {
        if (get.color(i, player) === "red") {
          red++;
        } else {
          black++;
        }
        if (red > 1 || black > 1) {
          return true;
        }
      }
      return false;
    },
    complexCard: true,
    selectCard: 2,
    filterCard(card, player) {
      if (ui.selected.cards.length) {
        return get.color(card, player) === get.color(ui.selected.cards[0], player);
      }
      let color = get.color(card, player);
      return player.countCards("h", (cardx) => cardx !== card && color === get.color(cardx, player)) > 0;
    },
    filterTarget: lib.filter.notMe,
    check(card) {
      return 7 - get.value(card);
    },
    position: "h",
    async content(event, trigger, player) {
      const target = event.target;
      await target.draw(2);
      await player.draw(3);
    },
    ai: {
      order: 6,
      result: { target: 2 }
    }
  },
  fubi: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    skillAnimation: true,
    animationColor: "wood",
    filter(event, player) {
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2("fubi"),
        filterTarget: lib.filter.notMe,
        ai(target) {
          return get.attitude(_status.event.player, target);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      target.addSkill("fubi2");
      target.storage.fubi2.push(player);
    }
  },
  fubi2: {
    init(player, skill) {
      if (!player.storage[skill]) {
        player.storage[skill] = [];
      }
    },
    mod: {
      maxHandcard(player, num) {
        const list = player.getStorage("fubi2");
        for (const i of list) {
          if (i.isIn()) {
            num += 3;
          }
        }
        return num;
      }
    },
    mark: true,
    intro: { content: "\u82E5$\u5B58\u6D3B\uFF0C\u5219\u624B\u724C\u4E0A\u9650+3" }
  },
  zuici: {
    audio: 2,
    trigger: { player: "dying" },
    filter(event, player) {
      return player.hasCards("e");
    },
    async cost(event, trigger, player) {
      const types = player.getCards("e").map((card) => get.subtype(card)).toUniqued();
      types.push("cancel2");
      const result2 = await player.chooseControl({
        prompt: get.prompt2("zuici"),
        controls: types
      }).forResult();
      event.result = {
        bool: result2.control !== "cancel2",
        cost_data: {
          type: result2.control
        }
      };
    },
    async content(event, trigger, player) {
      const { type } = event.cost_data;
      await player.disableEquip(type);
      if (player.hp < 1) {
        await player.recover(1 - player.hp);
      }
    }
  },
  jianzhan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => lib.skill.jianzhan.filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      if (target === player) {
        return false;
      }
      if (ui.selected.targets.length) {
        const targetx = ui.selected.targets[0];
        return targetx !== target && targetx.countCards("h") > target.countCards("h") && targetx.inRange(target);
      }
      const num = target.countCards("h");
      return game.hasPlayer((current) => current !== target && current !== player && current.countCards("h") < num && target.inRange(current));
    },
    selectTarget: 2,
    complexTarget: true,
    targetprompt: ["\u51FA\u6740", "\u88AB\u51FA\u6740"],
    multitarget: true,
    async content(event, trigger, player) {
      const targets = event.targets;
      if (!targets[0].canUse("sha", targets[1])) {
        await player.draw();
        return;
      }
      const result2 = await targets[0].chooseControl({
        choiceList: [`\u89C6\u4E3A\u5BF9${get.translation(targets[1])}\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011`, `\u4EE4${get.translation(player)}\u6478\u4E00\u5F20\u724C`],
        ai() {
          const effect = get.effect(targets[1], { name: "sha", isCard: true }, targets[0], targets[0]);
          if (effect > 0) {
            return 0;
          }
          if (effect < 0 || get.attitude(targets[0], player) > 1) {
            return 1;
          }
          return 0;
        }
      }).forResult();
      if (result2.index === 0) {
        await targets[0].useCard({
          card: get.autoViewAs({ name: "sha", isCard: true }),
          targets: [targets[1]],
          addCount: false
        });
        return;
      }
      await player.draw();
    },
    ai: {
      result: {
        target(player, target) {
          if (ui.selected.targets.length) {
            const from = ui.selected.targets[0];
            return get.effect(target, { name: "sha" }, from, target);
          }
          const effs = [0, 0];
          for (const current of game.filterPlayer()) {
            if (current !== target && target.canUse("sha", current)) {
              const effect = get.effect(current, { name: "sha" }, target, target);
              if (effect > effs[0]) {
                effs[0] = effect;
              }
              if (effect < effs[1]) {
                effs[1] = effect;
              }
            }
          }
          return effs[get.attitude(player, target) > 0 ? 0 : 1];
        }
      },
      order: 8.5,
      expose: 0.2
    }
  },
  duoji: {
    audio: 2,
    enable: "phaseUse",
    limited: true,
    filter(event, player) {
      return player.countCards("h") > 1 && game.hasPlayer((current) => current !== player && current.countGainableCards(player, "e") > 0);
    },
    filterCard: true,
    selectCard: 2,
    filterTarget(card, player, target) {
      return target !== player && target.countGainableCards(player, "e") > 0;
    },
    check(card) {
      return 8 - get.value(card);
    },
    position: "h",
    skillAnimation: true,
    animationColor: "metal",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const target = event.target;
      const cards2 = target.getGainableCards(player, "e");
      await player.gain(cards2, target, "give", "bySelf");
    },
    ai: {
      order: 1,
      result: {
        target(player, target) {
          let num = 0;
          let es = target.getCards("e");
          let val = 0;
          for (const i of es) {
            num += get.value(i, target);
          }
          for (const i of ui.selected.cards) {
            val += get.value(i, player);
          }
          if (Math.abs(num) > val) {
            return -num;
          }
          return 0;
        }
      }
    }
  }
};
const translates = {
  mbdingyi: "\u5B9A\u4EEA",
  mbdingyi_info: "\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u9879\u5E76\u4EE4\u4EFB\u610F\u540D\u89D2\u8272\u83B7\u5F97\u5BF9\u5E94\u6548\u679C\uFF1A1.\u6478\u724C\u9636\u6BB5\u6478\u724C\u6570+1\uFF1B2.\u624B\u724C\u4E0A\u9650+2\uFF1B3.\u653B\u51FB\u8303\u56F4+1\uFF1B4.\u8131\u79BB\u6FD2\u6B7B\u72B6\u6001\u65F6\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  mbzuici: "\u7F6A\u8F9E",
  mbzuici_info: `\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u53EF\u4EE4\u4E00\u540D\u6709\u201C\u5B9A\u4EEA\u201D\u6548\u679C\u7684\u89D2\u8272\u4ECE\u724C\u5806\u83B7\u5F97\u4E00\u4E2A\u4F60\u6307\u5B9A\u7684${get.poptip("rule_zhinang")}\uFF0C\u7136\u540E\u79FB\u53BB\u5176\u6240\u6709\u201C\u5B9A\u4EEA\u201D\u6548\u679C\u3002`,
  mbfubi: "\u8F85\u5F3C",
  mbfubi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u89D2\u8272\u5E76\u9009\u62E9\u4E00\u9879\uFF1A1.\u4EE4\u5176\u83B7\u5F97\u4E00\u4E2A\u5176\u672A\u62E5\u6709\u7684\u201C\u5B9A\u4EEA\u201D\u6548\u679C\uFF1B2.\u4EE4\u5176\u5168\u90E8\u201C\u5B9A\u4EEA\u201D\u6548\u679C\u7FFB\u500D\u81F3\u4F60\u7684\u4E0B\u4E2A\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u3002",
  sp_dongzhao_prefix: "\u624B\u6740",
  liuba_prefix: "\u624B\u6740",
  sp_zhujun_prefix: "\u624B\u6740",
  sp_huangfusong_prefix: "\u624B\u6740",
  sp_zhangchangpu_prefix: "\u624B\u6740",
  sp_cuiyan_prefix: "\u624B\u6740",
  sp_huaman_prefix: "\u624B\u6740",
  sp_gaolan_prefix: "\u624B\u6740",
  sunyi_prefix: "\u624B\u6740",
  sp_wangshuang_prefix: "\u624B\u6740",
  sp_zongyu_prefix: "\u624B\u6740",
  db_wenyang_prefix: "\u624B\u6740",
  sp_yanghu_prefix: "\u624B\u6740",
  sp_zhangwen_prefix: "\u624B\u6740",
  sp_xujing_prefix: "\u624B\u6740",
  sp_huaxin_prefix: "\u624B\u6740",
  zhouchu_prefix: "\u624B\u6740",
  sp_mifuren_prefix: "\u624B\u6740",
  sp_xinpi_prefix: "\u624B\u6740",
  sp_bianfuren_prefix: "\u624B\u6740",
  sp_duyu_prefix: "\u624B\u6740",
  luotong_prefix: "\u624B\u6740",
  sp_wangcan_prefix: "\u624B\u6740",
  sp_sunshao_prefix: "\u624B\u6740",
  sp_xunchen_prefix: "\u624B\u6740",
  sp_kongrong_prefix: "\u624B\u6740",
  sp_wangcan: "\u624B\u6740\u738B\u7CB2",
  spqiai: "\u4E03\u54C0",
  spqiai_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u975E\u57FA\u672C\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u7136\u540E\u5176\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002\u2461\u4F60\u6478\u4E24\u5F20\u724C\u3002",
  spshanxi: "\u5584\u6A84",
  spshanxi_suoming: "\u5584\u6A84",
  spshanxi_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u201C\u6A84\u201D\u6807\u8BB0\u5E76\u6E05\u9664\u573A\u4E0A\u5DF2\u6709\u7684\u5176\u4ED6\u201C\u6A84\u201D\u6807\u8BB0\uFF08\u82E5\u6709\uFF09\u3002\u6709\u201C\u6A84\u201D\u6807\u8BB0\u7684\u89D2\u8272\u56DE\u590D\u4F53\u529B\u65F6\uFF0C\u82E5\u5176\u4F53\u529B\u503C\u5927\u4E8E0\uFF0C\u5219\u5176\u9700\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u4EA4\u7ED9\u4F60\u4E24\u5F20\u724C\u3002\u2461\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  sp_chenzhen: "\u9648\u9707",
  shameng: "\u6B43\u76DF",
  shameng_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4E24\u5F20\u989C\u8272\u76F8\u540C\u7684\u624B\u724C\u5E76\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u5176\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u6478\u4E09\u5F20\u724C\u3002",
  sp_sunshao: "\u624B\u6740\u5B59\u90B5",
  fubi: "\u8F85\u5F3C",
  fubi2: "\u8F85\u5F3C",
  fubi_info: "\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u8BE5\u89D2\u8272\u7684\u624B\u724C\u4E0A\u9650\u4E8E\u4F60\u6B7B\u4EA1\u524D+3\u3002",
  zuici: "\u7F6A\u8F9E",
  zuici_info: "\u5F53\u4F60\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u5E9F\u9664\u4F60\u7684\u4E00\u4E2A\u4E0D\u4E3A\u7A7A\u7684\u88C5\u5907\u680F\uFF0C\u7136\u540E\u5C06\u4F53\u529B\u503C\u56DE\u590D\u81F31\u70B9\u3002",
  sp_xunchen: "\u624B\u6740\u8340\u8C0C",
  jianzhan: "\u8C0F\u6218",
  jianzhan_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272A\u548C\u5176\u653B\u51FB\u8303\u56F4\u5185\u7684\u53E6\u4E00\u540D\u624B\u724C\u6570\u5C0F\u4E8E\u5176\u7684\u89D2\u8272B\u3002A\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u89C6\u4E3A\u5BF9B\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002\u2461\u4EE4\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  duoji: "\u593A\u5180",
  duoji_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4E24\u5F20\u624B\u724C\u5E76\u9009\u62E9\u4E00\u540D\u88C5\u5907\u533A\u6709\u724C\u7684\u5176\u4ED6\u89D2\u8272\u3002\u4F60\u83B7\u5F97\u5176\u88C5\u5907\u533A\u91CC\u7684\u6240\u6709\u724C\u3002",
  binglinchengxiax: "\u5175\u4E34\u57CE\u4E0B",
  binglinchengxiax_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3002\u4F60\u4EAE\u51FA\u724C\u5806\u9876\u7684\u56DB\u5F20\u724C\uFF0C\u4F9D\u6B21\u5BF9\u5176\u4F7F\u7528\u5176\u4E2D\u6240\u6709\u7684\u3010\u6740\u3011\uFF0C\u7136\u540E\u5C06\u5269\u4F59\u7684\u724C\u7F6E\u4E8E\u724C\u5806\u9876\u3002",
  mjweipo: "\u5371\u8FEB",
  mjweipo_effect: "\u5371\u8FEB",
  mjweipo_remove: "\u5371\u8FEB",
  mjweipo_info: `\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u4E2A${get.poptip("rule_zhinang")}\u6216${get.poptip("binglinchengxiax")}\uFF0C\u4EE4\u4E00\u540D\u6CA1\u6709\u3016\u5371\u8FEB\u3017\u6548\u679C\u7684\u89D2\u8272\u83B7\u5F97\u5982\u4E0B\u4E00\u6B21\u6027\u6548\u679C\u76F4\u5230\u4F60\u4E0B\u56DE\u5408\u5F00\u59CB\uFF1A\u5176\u53EF\u4E8E\u51FA\u724C\u9636\u6BB5\u5F03\u7F6E\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u5E76\u83B7\u5F97\u4E00\u5F20\u4F60\u9009\u62E9\u7684\u724C\u3002`,
  mjchenshi: "\u9648\u52BF",
  mjchenshi_player: "\u9648\u52BF",
  mjchenshi_target: "\u9648\u52BF",
  mjchenshi_info: `\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528${get.poptip("binglinchengxiax")}\u6307\u5B9A\u7B2C\u4E00\u4E2A\u76EE\u6807\u540E\uFF0C\u5176\u53EF\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\uFF0C\u5E76\u5C06\u724C\u5806\u9876\u4E09\u5F20\u724C\u4E2D\u6240\u6709\u4E0D\u4E3A\u3010\u6740\u3011\u7684\u724C\u7F6E\u5165\u5F03\u724C\u5806\uFF1B\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6210\u4E3A${get.poptip("binglinchengxiax")}\u7684\u76EE\u6807\u540E\uFF0C\u5176\u53EF\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u724C\u5806\u9876\u4E09\u5F20\u724C\u4E2D\u6240\u6709\u7684\u3010\u6740\u3011\u7F6E\u5165\u5F03\u724C\u5806\u3002`,
  mjmouzhi: "\u8C0B\u8BC6",
  mjmouzhi_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F24\u5BB3\u6E20\u9053\u5BF9\u5E94\u7684\u724C\u548C\u4F60\u4E0A\u6B21\u53D7\u5230\u7684\u4F24\u5BB3\u82B1\u8272\u76F8\u540C\uFF0C\u5219\u4F60\u9632\u6B62\u6B64\u4F24\u5BB3\u3002",
  luotong: "\u624B\u6740\u9A86\u7EDF",
  qinzheng: "\u52E4\u653F",
  qinzheng_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4F7F\u7528\u6216\u6253\u51FA\u724C\u65F6\uFF0C\u82E5\u4F60\u672C\u5C40\u6E38\u620F\u5185\u4F7F\u7528\u6216\u6253\u51FA\u8FC7\u7684\u724C\u6570\u548C\uFF1A\u4E3A3\u7684\u500D\u6570\uFF0C\u4F60\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u3010\u6740\u3011\u6216\u3010\u95EA\u3011\uFF1B\u4E3A5\u7684\u500D\u6570\uFF0C\u4F60\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u3010\u6843\u3011\u6216\u3010\u9152\u3011\uFF1B\u4E3A8\u7684\u500D\u6570\uFF0C\u4F60\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u3010\u51B3\u6597\u3011\u6216\u3010\u65E0\u4E2D\u751F\u6709\u3011\uFF08\u53EF\u83B7\u5F97\u5BF9\u5E94\u7684\u884D\u751F\u66FF\u6362\u724C\uFF09\u3002",
  sp_duyu: "\u624B\u6740\u675C\u9884",
  spwuku: "\u6B66\u5E93",
  spwuku_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u6709\u89D2\u8272\u4F7F\u7528\u88C5\u5907\u724C\u65F6\uFF0C\u82E5\u4F60\u7684\u201C\u6B66\u5E93\u201D\u6570\u5C0F\u4E8E3\uFF0C\u5219\u4F60\u83B7\u5F97\u4E00\u4E2A\u201C\u6B66\u5E93\u201D\u3002",
  spwuku_info_guozhan: "\u9501\u5B9A\u6280\uFF0C\u5F53\u6709\u5176\u4ED6\u52BF\u529B\u7684\u89D2\u8272\u4F7F\u7528\u88C5\u5907\u724C\u65F6\uFF0C\u82E5\u4F60\u7684\u201C\u6B66\u5E93\u201D\u6570\u5C0F\u4E8E2\uFF0C\u5219\u4F60\u83B7\u5F97\u4E00\u4E2A\u201C\u6B66\u5E93\u201D\u3002",
  spsanchen: "\u4E09\u9648",
  spsanchen_info: `\u89C9\u9192\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u201C\u6B66\u5E93\u201D\u6570\u5927\u4E8E2\uFF0C\u5219\u4F60\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u83B7\u5F97${get.poptip("spmiewu")}\u3002`,
  spmiewu: "\u706D\u5434",
  spmiewu_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u5F03\u7F6E\u4E00\u679A\u201C\u6B66\u5E93\u201D\u5E76\u5C06\u4E00\u5F20\u724C\u5F53\u505A\u4EFB\u610F\u57FA\u672C\u724C\u6216\u9526\u56CA\u724C\u4F7F\u7528\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C\u3002",
  sp_bianfuren: "\u624B\u6740\u535E\u592B\u4EBA",
  spwanwei: "\u633D\u5371",
  spwanwei_info: "\u6BCF\u8F6E\u7D2F\u8BA1\u9650\u4E00\u6B21\u3002\u2460\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u2461\u5F53\u6709\u5176\u4ED6\u89D2\u8272\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\u65F6\u3002\u4F60\u53EF\u4EE4\u8BE5\u89D2\u8272\u56DE\u590DX+1\u70B9\u4F53\u529B\uFF08\u81F3\u5C11\u56DE\u590D\u81F31\uFF09\uFF0C\u7136\u540E\u4F60\u5931\u53BBX\u70B9\u4F53\u529B\u3002\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u503C\uFF09",
  spyuejian: "\u7EA6\u4FED",
  spyuejian_info: "\u4F60\u7684\u624B\u724C\u4E0A\u9650\u57FA\u6570\u7B49\u4E8E\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u3002\u5F53\u4F60\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  feiyi: "\u624B\u6740\u8D39\u794E",
  feiyi_prefix: "\u624B\u6740",
  reshengxi: "\u751F\u606F",
  reshengxi_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u4E8E\u672C\u56DE\u5408\u5185\u672A\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u5219\u4F60\u53EF\u6478\u4E24\u5F20\u724C\u3002",
  fyjianyu: "\u8C0F\u55BB",
  fyjianyu_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u9009\u62E9\u4E24\u540D\u89D2\u8272\uFF0C\u4EE4\u8FD9\u4E9B\u89D2\u8272\u83B7\u5F97\u201C\u55BB\u201D\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u3002\u5F53\u4E00\u540D\u6709\u201C\u55BB\u201D\u7684\u89D2\u8272A\u4E8E\u5176\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u724C\u6307\u5B9A\u53E6\u4E00\u540D\u6709\u201C\u55BB\u201D\u7684\u89D2\u8272B\u4E3A\u76EE\u6807\u65F6\uFF0C\u4F60\u4EE4B\u6478\u4E00\u5F20\u724C\u3002",
  mjshengxi: "\u751F\u606F",
  mjshengxi_info: `\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E00\u5F20${get.poptip("tiaojiyanmei")}\uFF1B\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u8FC7\u724C\u4E14\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u5219\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E00\u5F20${get.poptip("rule_zhinang")}\u6216\u6478\u4E00\u5F20\u724C\u3002`,
  mjkuanji: "\u5BBD\u6D4E",
  mjkuanji_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u56E0\u5F03\u7F6E\u800C\u5931\u53BB\u724C\u540E\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u5176\u4E2D\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  tiaojiyanmei: "\u8C03\u5242\u76D0\u6885",
  tiaojiyanmei_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E24\u540D\u624B\u724C\u6570\u4E0D\u5747\u76F8\u540C\u7684\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3002\u82E5\u76EE\u6807\u89D2\u8272\u4E8E\u6B64\u724C\u4F7F\u7528\u51C6\u5907\u5DE5\u4F5C\u7ED3\u675F\u65F6\u7684\u624B\u724C\u6570\u5927\u4E8E\u6B64\u65F6\u6240\u6709\u76EE\u6807\u7684\u5E73\u5747\u624B\u724C\u6570\uFF0C\u5176\u5F03\u7F6E\u4E00\u5F20\u724C\u3002\u82E5\u5C0F\u4E8E\u5219\u5176\u6478\u4E00\u5F20\u724C\u3002\u6B64\u724C\u4F7F\u7528\u7ED3\u675F\u540E\uFF0C\u82E5\u6240\u6709\u76EE\u6807\u89D2\u8272\u7684\u624B\u724C\u6570\u5747\u76F8\u7B49\uFF0C\u5219\u4F60\u53EF\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u6240\u6709\u56E0\u6267\u884C\u6B64\u724C\u6548\u679C\u800C\u5F03\u7F6E\u7684\u724C\u3002",
  refubi: "\u8F85\u5F3C",
  refubi_info: "\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u201C\u8F85\u5F3C\u201D\u6807\u8BB0\u3002\u6709\u201C\u8F85\u5F3C\u201D\u6807\u8BB0\u7684\u89D2\u8272\u7684\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u4EE4\u5176\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\u3002\u2461\u4EE4\u5176\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650+3\u3002",
  rezuici: "\u7F6A\u8F9E",
  rezuici_backup: "\u7F6A\u8F9E",
  rezuici_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u6216\u5F53\u4F60\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5E9F\u9664\u4E00\u4E2A\u6709\u724C\u7684\u88C5\u5907\u680F\u5E76\u56DE\u590D2\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u53EF\u4EE5\u79FB\u52A8\u201C\u8F85\u5F3C\u201D\u6807\u8BB0\u3002",
  mjdingyi: "\u5B9A\u4EEA",
  mjdingyi_info: "\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u4E2A\u6548\u679C\uFF08\u76F8\u540C\u6548\u679C\u4E0D\u53EF\u53E0\u52A0\uFF09\u5E76\u4EE4\u5168\u573A\u89D2\u8272\u83B7\u5F97\u4E4B\uFF1A\u2460\u6478\u724C\u9636\u6BB5\u989D\u5B9A\u6478\u724C\u6570+1\u3002\u2461\u624B\u724C\u4E0A\u9650+2\u3002\u2462\u653B\u51FB\u8303\u56F4+1\u3002\u2463\u8131\u79BB\u6FD2\u6B7B\u72B6\u6001\u65F6\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  mjzuici: "\u7F6A\u8F9E",
  mjzuici_info: `\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE4\u4F24\u5BB3\u6765\u6E90\u5931\u53BB\u3016\u5B9A\u4EEA\u3017\u6548\u679C\uFF0C\u7136\u540E\u4EE4\u5176\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u7531\u4F60\u9009\u62E9\u7684${get.poptip("rule_zhinang")}\u3002`,
  mjfubi: "\u8F85\u5F3C",
  mjfubi_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u66F4\u6362\u4E00\u540D\u89D2\u8272\u7684\u3016\u5B9A\u4EEA\u3017\u6548\u679C\u3002\u2461\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u4EE4\u4E00\u540D\u89D2\u8272\u7684\u3016\u5B9A\u4EEA\u3017\u6548\u679C\u7FFB\u500D\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u3002",
  wujing: "\u5434\u666F",
  heji: "\u5408\u51FB",
  heji_info: "\u5F53\u6709\u89D2\u8272\u4F7F\u7528\u7684\u3010\u51B3\u6597\u3011\u6216\u7EA2\u8272\u3010\u6740\u3011\u7ED3\u7B97\u5B8C\u6210\u540E\uFF0C\u82E5\u6B64\u724C\u5BF9\u5E94\u7684\u76EE\u6807\u6570\u4E3A1\uFF0C\u5219\u4F60\u53EF\u4EE5\u5BF9\u76F8\u540C\u7684\u76EE\u6807\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u6216\u3010\u51B3\u6597\u3011\uFF08\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\uFF09\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u4F7F\u7528\u7684\u724C\u4E0D\u4E3A\u8F6C\u5316\u724C\uFF0C\u5219\u4F60\u4ECE\u724C\u5806\u4E2D\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u7EA2\u8272\u724C\u3002",
  liubing: "\u6D41\u5175",
  liubing_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u975E\u865A\u62DF\u3010\u6740\u3011\u7684\u82B1\u8272\u89C6\u4E3A\u2666\u3002\u2461\u5176\u4ED6\u89D2\u8272\u4E8E\u5176\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u7684\u975E\u8F6C\u5316\u9ED1\u8272\u3010\u6740\u3011\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u82E5\u6B64\u3010\u6740\u3011\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u5219\u4F60\u83B7\u5F97\u4E4B\u3002",
  sp_mifuren: "\u624B\u6740\u7CDC\u592B\u4EBA",
  spcunsi: "\u5B58\u55E3",
  spcunsi2: "\u5B58\u55E3",
  spcunsi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5C06\u6B66\u5C06\u724C\u7FFB\u81F3\u80CC\u9762\u5E76\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u5176\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u4E14\u4E0B\u4E00\u5F20\u3010\u6740\u3011\u7684\u4F24\u5BB3\u503C\u57FA\u6570+1\u3002",
  spguixiu: "\u95FA\u79C0",
  spguixiu_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u80CC\u9762\u671D\u4E0A\uFF0C\u5219\u4F60\u5C06\u6B66\u5C06\u724C\u7FFB\u81F3\u6B63\u9762\u3002\u5F53\u4F60\u7684\u6B66\u5C06\u724C\u4ECE\u80CC\u9762\u7FFB\u81F3\u6B63\u9762\u65F6\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  qingyu: "\u6E05\u7389",
  qingyu_info: `\u4F7F\u547D\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u2460\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u5F03\u7F6E\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u9632\u6B62\u6B64\u4F24\u5BB3\u3002\u2461\u4F7F\u547D\uFF1A\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u503C\u7B49\u4E8E\u4F53\u529B\u4E0A\u9650\u4E14\u4F60\u7684\u624B\u724C\u6570\u5C0F\u4E8E\u6E38\u620F\u8F6E\u6570\uFF0C\u5219\u4F60\u83B7\u5F97${get.poptip("xuancun")}\u3002\u2462\u5931\u8D25\uFF1A\u5F53\u4F60\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97${get.poptip("mbyongjue")}\u3002`,
  xuancun: "\u60AC\u5B58",
  xuancun_info: "\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u5C0F\u4E8E\u4F53\u529B\u503C\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u5176\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u503C\u4E0E\u624B\u724C\u6570\u4E4B\u5DEE\u4E14\u81F3\u591A\u4E3A2\uFF09\u3002",
  mbyongjue: "\u52C7\u51B3",
  mbyongjue_info: "\u9501\u5B9A\u6280\uFF0C\u82E5\u4E00\u540D\u89D2\u8272\u4E8E\u5176\u56DE\u5408\u5185\u4F7F\u7528\u7684\u9996\u5F20\u724C\u4E3A\u3010\u6740\u3011\uFF0C\u4F60\u4E8E\u6B64\u3010\u6740\u3011\u7ED3\u7B97\u7ED3\u675F\u540E\u83B7\u5F97\u4E4B\u3002",
  xinlirang: "\u793C\u8BA9",
  xinlirang_info: "\u2460\u5176\u4ED6\u89D2\u8272\u7684\u6478\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u6CA1\u6709\u201C\u8C26\u201D\u6807\u8BB0\uFF0C\u5219\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E00\u679A\u201C\u8C26\u201D\u6807\u8BB0\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u5176\u989D\u5B9A\u6478\u724C\u6570+2\uFF0C\u4E14\u672C\u56DE\u5408\u7684\u5F03\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u5176\u5F03\u7F6E\u7684\u81F3\u591A\u4E24\u5F20\u724C\u3002\u2461\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u6709\u201C\u8C26\u201D\u6807\u8BB0\uFF0C\u5219\u4F60\u8DF3\u8FC7\u4E0B\u4E2A\u6478\u724C\u9636\u6BB5\u5E76\u79FB\u9664\u201C\u8C26\u201D\u6807\u8BB0\u3002",
  xinmingshi: "\u540D\u4ED5",
  xinmingshi_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u6709\u201C\u8C26\u201D\u6807\u8BB0\uFF0C\u5219\u4F24\u5BB3\u6765\u6E90\u5F03\u7F6E\u5176\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C\u3002\u82E5\u6B64\u724C\u4E3A\uFF1A\u9ED1\u8272\uFF1A\u4F60\u83B7\u5F97\u4E4B\u3002\u7EA2\u8272\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  sp_xinpi: "\u624B\u6740\u8F9B\u6BD7",
  spyinju: "\u5F15\u88FE",
  spyinju2: "\u5F15\u88FE",
  spyinju_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\uFF09\u3002\u2461\u5176\u4E0B\u4E2A\u56DE\u5408\u7684\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u8DF3\u8FC7\u51FA\u724C\u9636\u6BB5\u548C\u5F03\u724C\u9636\u6BB5\u3002",
  spchijie: "\u6301\u8282",
  spchijie_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u7684\u552F\u4E00\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u5224\u5B9A\u3002\u82E5\u7ED3\u679C\u5927\u4E8E6\uFF0C\u5219\u4F60\u53D6\u6D88\u6B64\u724C\u7684\u6240\u6709\u76EE\u6807\u3002",
  reduoji: "\u593A\u5180",
  reduoji_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u5176\u4ED6\u89D2\u8272\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u5180\u201D\u3002\u5F53\u6709\u88C5\u5907\u724C\u56E0\u4F7F\u7528\u800C\u8FDB\u5165\u4E00\u540D\u89D2\u8272\u7684\u88C5\u5907\u533A\u540E\uFF0C\u82E5\u8BE5\u89D2\u8272\u6709\u201C\u5180\u201D\u4E14\u5176\u4E3A\u4F7F\u7528\u8005\uFF0C\u5219\u4F60\u83B7\u5F97\u6B64\u88C5\u5907\u724C\uFF0C\u5176\u79FB\u53BB\u4E00\u4E2A\u201C\u5180\u201D\u5E76\u6478\u4E00\u5F20\u724C\u3002\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u82E5\u5176\u6709\u201C\u5180\u201D\uFF0C\u5219\u4F60\u83B7\u5F97\u5176\u7684\u6240\u6709\u201C\u5180\u201D\u3002",
  wangling: "\u738B\u51CC",
  mouli: "\u8C0B\u7ACB",
  mouli_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u5176\u83B7\u5F97\u5982\u4E0B\u6548\u679C\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\uFF1A\u5176\u53EF\u4EE5\u5C06\u9ED1\u8272\u724C\u5F53\u505A\u3010\u6740\u3011\uFF0C\u7EA2\u8272\u724C\u5F53\u505A\u3010\u95EA\u3011\u4F7F\u7528\u3002\u5176\u7B2C\u4E00\u6B21\u89E6\u53D1\u201C\u4F7F\u7528\u3010\u6740\u3011/\u3010\u95EA\u3011\u7ED3\u7B97\u5B8C\u6210\u540E\u201D\u7684\u65F6\u673A\u65F6\uFF0C\u4F60\u6478\u4E09\u5F20\u724C\u3002",
  zifu: "\u81EA\u7F1A",
  zifu_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u6709\u89D2\u8272\u6B7B\u4EA1\u65F6\uFF0C\u82E5\u5176\u56E0\u4F60\u83B7\u5F97\u7684\u201C\u8C0B\u7ACB\u201D\u6548\u679C\u672A\u8FC7\u671F\uFF0C\u5219\u4F60\u51CF2\u70B9\u4F53\u529B\u4E0A\u9650\u3002",
  xingqi: "\u661F\u542F",
  xingqi_info: "\u2460\u5F53\u4F60\u4F7F\u7528\u724C\u65F6\uFF0C\u82E5\u6B64\u724C\u4E0D\u4E3A\u5EF6\u65F6\u9526\u56CA\u724C\u4E14\u4F60\u6CA1\u6709\u540C\u540D\u7684\u201C\u5907\u201D\uFF0C\u5219\u4F60\u83B7\u5F97\u4E00\u679A\u4E0E\u6B64\u724C\u540D\u79F0\u76F8\u540C\u7684\u201C\u5907\u201D\u3002\u2461\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u79FB\u53BB\u4E00\u679A\u201C\u5907\u201D\uFF0C\u7136\u540E\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u4E0E\u6B64\u201C\u5907\u201D\u540D\u79F0\u76F8\u540C\u7684\u724C\u3002",
  xinzifu: "\u81EA\u7F1A",
  xinzifu_info: "\u9501\u5B9A\u6280\u3002\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672C\u9636\u6BB5\u5185\u672A\u4F7F\u7528\u724C\uFF0C\u5219\u4F60\u79FB\u53BB\u6240\u6709\u201C\u5907\u201D\u4E14\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650-1\u3002",
  mibei: "\u79D8\u5907",
  mibei_info: `\u4F7F\u547D\u6280\u3002\u2460\u4F7F\u547D\uFF1A\u5F53\u4F60\u4F7F\u7528\u7684\u724C\u7ED3\u7B97\u5B8C\u6210\u540E\uFF0C\u82E5\u4F60\u7684\u201C\u5907\u201D\u4E2D\u5305\u542B\u7684\u57FA\u672C\u724C\uFF0C\u9526\u56CA\u724C\uFF0C\u88C5\u5907\u724C\u6570\u91CF\u5747\u5927\u4E8E1\uFF0C\u5219\u4F60\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u8FD9\u4E09\u79CD\u7C7B\u578B\u7684\u724C\u5404\u4E00\u5F20\u5E76\u83B7\u5F97\u6280\u80FD${get.poptip("xinmouli")}\u3002\u2461\u5931\u8D25\uFF1A\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u6CA1\u6709\u201C\u5907\u201D\uFF0C\u4E14\u4F60\u4E8E\u672C\u56DE\u5408\u7684\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\u4E5F\u6CA1\u6709\u201C\u5907\u201D\uFF0C\u5219\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u3002`,
  xinmouli: "\u8C0B\u7ACB",
  xinmouli_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u6307\u5B9A\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u5176\u79FB\u53BB\u4F60\u7684\u4E00\u4E2A\u201C\u5907\u201D\uFF0C\u7136\u540E\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u4E0E\u6B64\u201C\u5907\u201D\u540D\u79F0\u76F8\u540C\u7684\u724C\u3002",
  wangfuzhaolei: "\u738B\u752B\u8D75\u7D2F",
  xunyi: "\u6B89\u4E49",
  xunyi2: "\u6B89\u4E49",
  xunyi3: "\u6B89\u4E49",
  xunyi_info: "\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u201C\u4E49\u201D\uFF1B\u62E5\u6709\u201C\u4E49\u201D\u6548\u679C\u7684\u89D2\u8272\u6B7B\u4EA1\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u201C\u4E49\u201D\u3002\u2461\u5F53\u4F60\u6216\u201C\u4E49\u201D\u89D2\u8272\u9020\u6210/\u53D7\u52301\u70B9\u4F24\u5BB3\u540E\uFF0C\u82E5\u53D7\u4F24\u89D2\u8272/\u4F24\u5BB3\u6765\u6E90\u4E0D\u4E3A\u53E6\u4E00\u65B9\uFF0C\u4EE4\u53E6\u4E00\u65B9\u6478\u4E00\u5F20\u724C/\u5F03\u7F6E\u4E00\u5F20\u724C\u3002",
  zhouchu: "\u624B\u6740\u5468\u5904",
  xianghai: "\u4E61\u5BB3",
  xianghai_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u89D2\u8272\u7684\u624B\u724C\u4E0A\u9650-1\u3002\u4F60\u624B\u724C\u533A\u7684\u88C5\u5907\u724C\u5747\u89C6\u4E3A\u3010\u9152\u3011\u3002",
  chuhai: "\u9664\u5BB3",
  chuhai_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u548C\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u62FC\u70B9\u3002\u82E5\u4F60\u8D62\uFF0C\u5219\u4F60\u89C2\u770B\u5176\u624B\u724C\uFF0C\u5E76\u4ECE\u724C\u5806/\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u5176\u624B\u724C\u4E2D\u5305\u542B\u7684\u7C7B\u578B\u7684\u724C\u5404\u4E00\u5F20\uFF0C\u4E14\u5F53\u4F60\u4E8E\u6B64\u9636\u6BB5\u5185\u5BF9\u5176\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u5C06\u724C\u5806/\u5F03\u724C\u5806\u4E2D\u7684\u4E00\u5F20\u88C5\u5907\u724C\u7F6E\u4E8E\u4F60\u7684\u4E00\u4E2A\u7A7A\u7F6E\u88C5\u5907\u680F\u5185\u3002",
  rechuhai: "\u9664\u5BB3",
  rechuhai_info: `\u4F7F\u547D\u6280\u3002\u2460\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u548C\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u62FC\u70B9\u3002\u82E5\u4F60\u8D62\uFF0C\u5219\u4F60\u89C2\u770B\u5176\u624B\u724C\uFF0C\u5E76\u4ECE\u724C\u5806/\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u5176\u624B\u724C\u4E2D\u5305\u542B\u7684\u7C7B\u578B\u7684\u724C\u5404\u4E00\u5F20\uFF0C\u4E14\u5F53\u4F60\u4E8E\u6B64\u9636\u6BB5\u5185\u5BF9\u5176\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u5C06\u724C\u5806/\u5F03\u724C\u5806\u4E2D\u7684\u4E00\u5F20\u88C5\u5907\u724C\u7F6E\u4E8E\u4F60\u7684\u4E00\u4E2A\u7A7A\u7F6E\u88C5\u5907\u680F\u5185\u3002\u2461\u5F53\u4F60\u56E0\u53D1\u52A8\u3016\u9664\u5BB3\u2460\u3017\u800C\u5C55\u793A\u62FC\u70B9\u724C\u65F6\uFF0C\u4F60\u4EE4\u6B64\u724C\u7684\u70B9\u6570+X\uFF08X=(4-\u4F60\u88C5\u5907\u533A\u7684\u724C\u6570)\uFF09\u3002\u2462\u4F7F\u547D\uFF1A\u5F53\u6709\u88C5\u5907\u724C\u8FDB\u5165\u4F60\u7684\u88C5\u5907\u533A\u540E\uFF0C\u82E5\u4F60\u7684\u88C5\u5907\u533A\u5185\u6709\u81F3\u5C11\u4E09\u5F20\u724C\uFF0C\u5219\u4F60\u5C06\u4F53\u529B\u503C\u56DE\u590D\u81F3\u4E0A\u9650\uFF0C\u5931\u53BB\u3016\u4E61\u5BB3\u3017\u5E76\u83B7\u5F97${get.poptip("zhangming")}\u3002\u2463\u5931\u8D25\uFF1A\u5F53\u4F60\u56E0\u53D1\u52A8\u3016\u9664\u5BB3\u2460\u3017\u53D1\u8D77\u7684\u62FC\u70B9\u6CA1\u8D62\u65F6\uFF0C\u82E5\u4F60\u7684\u6700\u7EC8\u70B9\u6570\u4E0D\u5927\u4E8E6\uFF0C\u5219\u4F60\u89E6\u53D1\u4F7F\u547D\u5931\u8D25\u5206\u652F\u3002`,
  zhangming: "\u5F70\u540D",
  zhangming_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u4F7F\u7528\u7684\u2663\u724C\u4E0D\u80FD\u88AB\u54CD\u5E94\u3002\u2461\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u968F\u673A\u5F03\u7F6E\u5176\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u4F60\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u4E0E\u5176\u5F03\u7F6E\u724C\u7C7B\u578B\u4E0D\u540C\u7C7B\u578B\u7684\u724C\u5404\u4E00\u5F20\uFF08\u82E5\u5176\u6CA1\u6709\u624B\u724C\uFF0C\u5219\u4F60\u6539\u4E3A\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u6240\u6709\u7C7B\u578B\u724C\u5404\u4E00\u5F20\uFF09\uFF0C\u4E14\u4EE5\u6B64\u6CD5\u5F97\u5230\u7684\u724C\u4E0D\u8BA1\u5165\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650\u3002",
  sp_kongrong: "\u624B\u6740\u5B54\u878D",
  spmingshi: "\u540D\u58EB",
  spmingshi_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u53D7\u52301\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F24\u5BB3\u6765\u6E90\u5F03\u7F6E\u4E00\u5F20\u724C\u3002",
  splirang: "\u793C\u8BA9",
  splirang_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u6240\u6709\u624B\u724C\uFF0C\u7136\u540E\u5C06\u5176\u4E2D\u7684\u81F3\u591AX\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u503C\uFF09\uFF0C\u4E4B\u540E\u6478\u4E00\u5F20\u724C\u3002",
  caizhenji: "\u8521\u8D1E\u59EC",
  sheyi: "\u820D\u88D4",
  sheyi_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\u3002\u5F53\u6709\u4F53\u529B\u503C\u5C0F\u4E8E\u4F60\u7684\u5176\u4ED6\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EA4\u7ED9\u5176\u81F3\u5C11X\u5F20\u724C\u5E76\u9632\u6B62\u6B64\u4F24\u5BB3\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u503C\uFF09\u3002",
  tianyin: "\u5929\u97F3",
  tianyin_info: "\u9501\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u6BCF\u79CD\u672C\u56DE\u5408\u672A\u4F7F\u7528\u8FC7\u7684\u7C7B\u578B\u7684\u724C\u5404\u4E00\u5F20\u3002",
  xiangchong: "\u5411\u5BA0",
  guying: "\u56FA\u8425",
  guying_info: "\u9501\u5B9A\u6280\u3002\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u5931\u53BB\u724C\u540E\uFF0C\u82E5\u724C\u6570\u4E3A1\uFF0C\u5219\u4F60\u83B7\u5F971\u679A\u201C\u56FA\u201D\u5E76\u4EE4\u5F53\u524D\u56DE\u5408\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u968F\u673A\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\u3002\u2461\u4EE4\u4F60\u83B7\u5F97\u672C\u6B21\u5931\u53BB\u7684\u724C\uFF0C\u82E5\u4E3A\u88C5\u5907\u724C\uFF0C\u5219\u4F60\u4F7F\u7528\u4E4B\u3002\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u79FB\u53BB\u6240\u6709\u201C\u56FA\u201D\u5E76\u5F03\u7F6E\u7B49\u91CF\u7684\u724C\u3002",
  muzhen: "\u7766\u9635",
  muzhen_backup: "\u7766\u9635",
  muzhen_info: "\u51FA\u724C\u9636\u6BB5\u5404\u9650\u4E00\u6B21\u3002\u2460\u4F60\u53EF\u4EE5\u5C06\u81F3\u591A\u4E24\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u88C5\u5907\u533A\u5185\u6709\u724C\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u83B7\u5F97\u5176\u88C5\u5907\u533A\u5185\u7684\u4E00\u5F20\u724C\u3002\u2461\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u7F6E\u4E8E\u5176\u4ED6\u89D2\u8272\u7684\u88C5\u5907\u533A\u5185\uFF0C\u7136\u540E\u83B7\u5F97\u5176\u4E00\u5F20\u624B\u724C\u3002\u2462\u4F60\u53EF\u4EE5\u9009\u62E9\u4EFB\u610F\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u8FD9\u4E9B\u89D2\u8272\u624B\u724C\u6570\u548C\u88C5\u5907\u533A\u724C\u6570\u6BCF\u6709\u4E00\u9879\u4E0E\u4F60\u76F8\u540C\uFF0C\u5176\u6478\u4E00\u5F20\u724C\uFF0C\u82E5\u8FD9\u4E9B\u89D2\u8272\u5747\u6478\u4E86\u4E24\u5F20\u724C\uFF0C\u4F60\u6478\u9009\u62E9\u89D2\u8272\u6570\u5F20\u724C\u3002",
  sp_huaxin: "\u624B\u6740\u534E\u6B46",
  hxrenshi: "\u4EC1\u4ED5",
  hxrenshi_info: "\u51FA\u724C\u9636\u6BB5\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002",
  debao: "\u5FB7\u4FDD",
  debao_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u4F60\u7684\u724C\u540E\uFF0C\u82E5\u4F60\u7684\u201C\u4EC1\u201D\u6570\u5C0F\u4E8E\u4F60\u7684\u4F53\u529B\u4E0A\u9650\uFF0C\u5219\u4F60\u5C06\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u4EC1\u201D\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u83B7\u5F97\u6240\u6709\u201C\u4EC1\u201D\u3002",
  buqi: "\u4E0D\u5F03",
  buqi_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u6709\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u82E5\u4F60\u7684\u201C\u4EC1\u201D\u6570\u5927\u4E8E1\uFF0C\u5219\u4F60\u79FB\u53BB\u4E24\u5F20\u201C\u4EC1\u201D\u5E76\u4EE4\u5176\u56DE\u590D1\u70B9\u4F53\u529B\u3002\u4E00\u540D\u89D2\u8272\u6B7B\u4EA1\u540E\uFF0C\u4F60\u5C06\u6240\u6709\u201C\u4EC1\u201D\u7F6E\u5165\u5F03\u724C\u5806\u3002",
  yuanqing: "\u6E0A\u6E05",
  yuanqing_info: "\u9501\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u968F\u673A\u5C06\u5F03\u724C\u5806\u4E2D\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u8FC7\u7684\u724C\u7C7B\u578B\u7684\u5404\u4E00\u5F20\u724C\u7F6E\u4E8E\u4EC1\u5E93\u4E2D\u3002",
  shuchen: "\u758F\u9648",
  shuchen_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u6709\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u82E5\u4EC1\u5E93\u4E2D\u7684\u724C\u6570\u5927\u4E8E\u4E09\uFF0C\u5219\u4F60\u83B7\u5F97\u4EC1\u5E93\u4E2D\u7684\u6240\u6709\u724C\uFF0C\u7136\u540E\u5176\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  sp_xujing: "\u624B\u6740\u8BB8\u9756",
  boming: "\u535A\u540D",
  boming_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E24\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u4EE5\u6B64\u6CD5\u5931\u53BB\u4E86\u81F3\u5C11\u4E24\u5F20\u724C\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  ejian: "\u6076\u8350",
  ejian_info: "\u9501\u5B9A\u6280\uFF0C\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\u3002\u5F53\u6709\u5176\u4ED6\u89D2\u8272\u56E0\u3016\u535A\u540D\u3017\u800C\u5F97\u5230\u4E86\u4F60\u7684\u724C\u540E\uFF0C\u82E5\u5176\u62E5\u6709\u4E0E\u6B64\u724C\u7C7B\u578B\u76F8\u540C\u7684\u5176\u4ED6\u724C\uFF0C\u5219\u4F60\u4EE4\u5176\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u53D7\u52301\u70B9\u4F24\u5BB3\u3002\u2461\u5C55\u793A\u6240\u6709\u624B\u724C\uFF0C\u5E76\u5F03\u7F6E\u6240\u6709\u4E0E\u6B64\u724C\u7C7B\u522B\u76F8\u540C\u7684\u724C\u3002",
  zhangzhongjing: "\u5F20\u673A",
  jishi: "\u6D4E\u4E16",
  jishi_info: "\u9501\u5B9A\u6280\u3002\u2460\u5F53\u4F60\u4F7F\u7528\u7684\u724C\u7ED3\u7B97\u5B8C\u6210\u540E\uFF0C\u82E5\u4F60\u672A\u56E0\u6B64\u724C\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u5219\u4F60\u5C06\u6B64\u724C\u5BF9\u5E94\u7684\u6240\u6709\u5B9E\u4F53\u724C\u7F6E\u4E8E\u4EC1\u5E93\u4E2D\u3002\u2461\u5F53\u6709\u724C\u4E0D\u56E0\u6EA2\u51FA\u800C\u79BB\u5F00\u4EC1\u5E93\u65F6\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  liaoyi: "\u7597\u75AB",
  liaoyi_info: "\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u82E5\u5176\uFF1A\u2460\u624B\u724C\u6570\u5C0F\u4E8E\u4F53\u529B\u503C\u4E14\u4EC1\u5E93\u5185\u724C\u6570\u5927\u4E8E\u7B49\u4E8EX\uFF0C\u5219\u4F60\u53EF\u4EE4\u5176\u4ECE\u4EC1\u5E93\u4E2D\u83B7\u5F97X\u5F20\u724C\uFF1B\u2461\u624B\u724C\u6570\u5927\u4E8E\u4F53\u529B\u503C\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u5176\u5C06X\u5F20\u724C\u7F6E\u4E8E\u4EC1\u5E93\u4E2D\uFF08X\u4E3A\u5176\u624B\u724C\u6570\u4E0E\u4F53\u529B\u503C\u4E4B\u5DEE\u4E14\u81F3\u591A\u4E3A4\uFF09\u3002",
  xinliaoyi: "\u7597\u75AB",
  xinliaoyi_info: "\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u4EE4\u5176\u4ECE\u4EC1\u5E93\u4E2D\u83B7\u5F97\u4E00\u5F20\u724C\u3002\u2461\u82E5\u5176\u624B\u724C\u6570\u5927\u4E8E\u4F53\u529B\u503C\uFF0C\u5219\u4EE4\u5176\u5C06X\u5F20\u624B\u724C\u7F6E\u5165\u4EC1\u5E93\uFF08X\u4E3A\u5176\u624B\u724C\u6570\u4E0E\u4F53\u529B\u503C\u4E4B\u5DEE\uFF09\u3002",
  binglun: "\u75C5\u8BBA",
  binglun_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4EC1\u5E93\u4E2D\u7684\u4E00\u5F20\u724C\u7F6E\u4E8E\u5F03\u724C\u5806\u5E76\u9009\u62E9\u4E00\u540D\u89D2\u8272\u3002\u8BE5\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u6478\u4E00\u5F20\u724C\u3002\u2461\u4E8E\u5176\u4E0B\u56DE\u5408\u7ED3\u675F\u65F6\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  sp_zhangwen: "\u624B\u6740\u5F20\u6E29",
  gebo: "\u6208\u5E1B",
  gebo_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u6709\u89D2\u8272\u56DE\u590D\u4F53\u529B\u540E\uFF0C\u4F60\u5C06\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C\u7F6E\u5165\u4EC1\u5E93\u3002",
  spsongshu: "\u9882\u8700",
  spsongshu_info: "\u5176\u4ED6\u89D2\u8272\u7684\u6478\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u5176\u4F53\u529B\u503C\u5927\u4E8E\u4F60\u4E14\u4EC1\u5E93\u5185\u6709\u724C\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u5176\u653E\u5F03\u6478\u724C\u3002\u5176\u6539\u4E3A\u83B7\u5F97X\u5F20\u4EC1\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u503C\u4E14\u81F3\u591A\u4E3A5\uFF09\uFF0C\u4E14\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u724C\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\u3002",
  liuzhang: "\u5218\u748B",
  xiusheng: "\u4F11\u751F",
  xiusheng_info: `\u9501\u5B9A\u6280\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u5C06\u6240\u6709\u201C\u751F\u201D\u7F6E\u5165\u5F03\u724C\u5806\uFF0C\u7136\u540E\u6478X\u5F20\u724C\uFF0C\u5E76\u5C06\u7B49\u91CF\u7684\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u751F\u201D\uFF08X\u4E3A\u4F60\u56E0${get.poptip("yinlang")}\u800C\u9009\u62E9\u7684\u52BF\u529B\u7684\u5B58\u6D3B\u89D2\u8272\u6570\uFF09\u3002`,
  yinlang: "\u5F15\u72FC",
  yinlang_info: "\u2460\u6BCF\u8F6E\u9650\u4E00\u6B21\u3002\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u9009\u62E9\u573A\u4E0A\u7684\u4E00\u4E2A\u52BF\u529B\u3002\u2461\u4E00\u540D\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u5176\u52BF\u529B\u4E0E\u4F60\u9009\u62E9\u7684\u52BF\u529B\u76F8\u540C\uFF0C\u5219\u5176\u9009\u62E9\u4E00\u9879\uFF1A1.\u83B7\u5F97\u4F60\u7684\u4E00\u5F20\u201C\u751F\u201D\uFF0C\u7136\u540E\u5176\u672C\u56DE\u5408\u4F7F\u7528\u724C\u65F6\u4E0D\u80FD\u6307\u5B9A\u4F60\u4EE5\u5916\u7684\u89D2\u8272\u4E3A\u76EE\u6807\u30022.\u4F60\u83B7\u5F97\u4E00\u5F20\u201C\u751F\u201D\u3002",
  huaibi: "\u6000\u74A7",
  huaibi_info: `\u4E3B\u516C\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u4F60\u7684\u624B\u724C\u4E0A\u9650+X\uFF08X\u4E3A\u4F60\u56E0${get.poptip("yinlang")}\u800C\u9009\u62E9\u7684\u52BF\u529B\u7684\u5B58\u6D3B\u89D2\u8272\u6570\uFF09\u3002`,
  jutu: "\u636E\u571F",
  jutu_info: `\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u83B7\u5F97\u6240\u6709\u4F60\u6B66\u5C06\u724C\u4E0A\u7684\u201C\u751F\u201D\uFF0C\u7136\u540E\u6478X+1\u5F20\u724C\uFF0C\u7136\u540E\u5C06X\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u751F\u201D\uFF08X\u4E3A\u4F60\u56E0${get.poptip("yaohu")}\u9009\u62E9\u52BF\u529B\u7684\u89D2\u8272\u6570\u91CF)\u3002`,
  yaohu: "\u9080\u864E",
  yaohu_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\uFF0C\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u987B\u9009\u62E9\u573A\u4E0A\u4E00\u4E2A\u52BF\u529B\u3002\u8BE5\u52BF\u529B\u5176\u4ED6\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u5176\u83B7\u5F97\u4F60\u7684\u4E00\u5F20\u201C\u751F\u201D\uFF0C\u7136\u540E\u5176\u987B\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u5BF9\u4F60\u6307\u5B9A\u7684\u53E6\u4E00\u540D\u7684\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF08\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\uFF09\uFF1B\u2461\u76F4\u5230\u672C\u9636\u6BB5\u7ED3\u675F\uFF0C\u5176\u4F7F\u7528\u4F24\u5BB3\u724C\u6307\u5B9A\u4F60\u4E3A\u76EE\u6807\u65F6\uFF0C\u9664\u975E\u4EA4\u7ED9\u4F60\u4E24\u5F20\u724C\uFF0C\u5426\u5219\u53D6\u6D88\u4E4B\u3002",
  rehuaibi: "\u6000\u74A7",
  rehuaibi_info: `\u4E3B\u516C\u6280\uFF0C\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u624B\u724C\u4E0A\u9650+X\uFF08X\u4E3A\u4F60\u56E0${get.poptip("yaohu")}\u9009\u62E9\u52BF\u529B\u7684\u89D2\u8272\u6570\u91CF)\u3002`,
  qiaogong: "\u6865\u516C",
  yizhu: "\u9057\u73E0",
  yizhu_info: "\u2460\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u4E24\u5F20\u724C\u968F\u673A\u63D2\u5165\u724C\u5806\u524D2X\u5F20\u724C\u7684\u4F4D\u7F6E\u4E2D\uFF08X\u4E3A\u89D2\u8272\u6570\uFF0C\u9009\u62E9\u724C\u7684\u724C\u540D\u5BF9\u5176\u4ED6\u89D2\u8272\u53EF\u89C1\uFF09\u3002\u2461\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u201C\u9057\u73E0\u201D\u724C\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u53D6\u6D88\u6B64\u76EE\u6807\uFF0C\u7136\u540E\u4F60\u6E05\u9664\u5BF9\u5E94\u7684\u201C\u9057\u73E0\u201D\u6807\u8BB0\u3002\u2462\u5F53\u201C\u9057\u73E0\u201D\u724C\u4E0D\u56E0\u4F7F\u7528\u800C\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u6E05\u9664\u5BF9\u5E94\u7684\u201C\u9057\u73E0\u201D\u6807\u8BB0\u3002",
  luanchou: "\u9E3E\u4FE6",
  luanchou_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE4\u4E24\u540D\u89D2\u8272\u83B7\u5F97\u201C\u59FB\u201D\u6807\u8BB0\u5E76\u6E05\u9664\u539F\u6709\u6807\u8BB0\u3002\u62E5\u6709\u201C\u59FB\u201D\u6807\u8BB0\u7684\u89D2\u8272\u89C6\u4E3A\u62E5\u6709\u6280\u80FD\u3016\u5171\u60A3\u3017\u3002",
  gonghuan: "\u5171\u60A3",
  gonghuan_info: "\u9501\u5B9A\u6280\u3002\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u82E5\u5176\u62E5\u6709\u201C\u59FB\u201D\u6807\u8BB0\u4E14\u5176\u4F53\u529B\u503C\u5C0F\u4E8E\u4F60\uFF0C\u5219\u4F60\u5C06\u4F24\u5BB3\u8F6C\u79FB\u7ED9\u81EA\u5DF1\u3002\u6B64\u4F24\u5BB3\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u4E0E\u5176\u79FB\u53BB\u201C\u59FB\u201D\u6807\u8BB0\u3002",
  sp_yanghu: "\u624B\u6740\u7F8A\u795C",
  mingfa: "\u660E\u4F10",
  mingfa_info: "\u2460\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u5C55\u793A\u4E00\u5F20\u724C\u5E76\u8BB0\u5F55\u4E3A\u201C\u660E\u4F10\u201D\u3002\u2461\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u201C\u660E\u4F10\u201D\u724C\u5728\u4F60\u7684\u624B\u724C\u533A\u6216\u88C5\u5907\u533A\uFF0C\u5219\u4F60\u53EF\u4EE5\u4F7F\u7528\u201C\u660E\u4F10\u201D\u724C\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u62FC\u70B9\u3002\u82E5\u4F60\u8D62\uFF1A\u4F60\u83B7\u5F97\u5BF9\u65B9\u4E00\u5F20\u724C\u5E76\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u70B9\u6570\u7B49\u4E8E\u201C\u660E\u4F10\u201D\u724C\u724C\u9762\u70B9\u6570-1\u7684\u724C\u3002\u82E5\u4F60\u6CA1\u8D62\uFF1A\u4F60\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u724C\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\u3002\u2462\u4F60\u7684\u62FC\u70B9\u724C\u4EAE\u51FA\u540E\uFF0C\u4F60\u4EE4\u6B64\u724C\u7684\u70B9\u6570+2\u3002",
  rongbei: "\u620E\u5907",
  rongbei_info: "\u9650\u5B9A\u6280\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u6709\u7A7A\u88C5\u5907\u680F\u7684\u89D2\u8272\u3002\u7CFB\u7EDF\u4E3A\u8BE5\u89D2\u8272\u7684\u6BCF\u4E2A\u7A7A\u88C5\u5907\u680F\u9009\u62E9\u4E00\u5F20\u88C5\u5907\u724C\uFF0C\u7136\u540E\u8BE5\u89D2\u8272\u4F7F\u7528\u4E4B\u3002",
  db_wenyang: "\u624B\u6740\u6587\u9E2F",
  dbquedi: "\u5374\u654C",
  dbquedi_info: `\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6216\u3010\u51B3\u6597\u3011\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u9009\u62E9\uFF1A\u2460\u83B7\u5F97\u76EE\u6807\u89D2\u8272\u7684\u4E00\u5F20\u624B\u724C\u3002\u2461\u5F03\u7F6E\u4E00\u5F20\u57FA\u672C\u724C\uFF0C\u5E76\u4EE4\u6B64\u724C\u7684\u4F24\u5BB3\u503C\u57FA\u6570+1\u3002\u2462${get.poptip("rule_beishui")}\uFF1A\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u3002`,
  dbzhuifeng: "\u690E\u950B",
  dbzhuifeng_info: "\u9B4F\u52BF\u529B\u6280\u3002\u6BCF\u56DE\u5408\u9650\u4E24\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011\uFF08\u4F60\u6B7B\u4EA1\u540E\u4ECD\u7136\u7ED3\u7B97\uFF09\u3002\u5F53\u4F60\u56E0\u6B64\u3010\u51B3\u6597\u3011\u800C\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u9632\u6B62\u6B64\u4F24\u5BB3\u5E76\u4EE4\u6B64\u6280\u80FD\u5931\u6548\u76F4\u5230\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u3002",
  dbchongjian: "\u51B2\u575A",
  dbchongjian_backup: "\u51B2\u575A",
  dbchongjian_info: "\u5434\u52BF\u529B\u6280\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u5F53\u505A\u4E00\u79CD\u3010\u6740\u3011\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u65E0\u89C6\u9632\u5177\uFF09\u6216\u3010\u9152\u3011\u4F7F\u7528\u3002\u5F53\u4F60\u4EE5\u6B64\u6CD5\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u83B7\u5F97\u76EE\u6807\u89D2\u8272\u88C5\u5907\u533A\u5185\u7684X\u5F20\u724C\uFF08X\u4E3A\u4F24\u5BB3\u503C\uFF09\u3002",
  dbchoujue: "\u4EC7\u51B3",
  dbchoujue_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u6740\u6B7B\u5176\u4ED6\u89D2\u8272\u540E\uFF0C\u4F60\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u672C\u56DE\u5408\u53D1\u52A8\u3016\u5374\u654C\u3017\u7684\u6B21\u6570\u4E0A\u9650+1\u3002",
  sp_chendong: "\u624B\u6740\u9648\u6B66\u8463\u88AD",
  sp_chendong_prefix: "\u624B\u6740",
  spyilie: "\u6BC5\u70C8",
  spyilie_info: `\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u9009\u62E9\uFF1A\u2460\u672C\u9636\u6BB5\u5185\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\u3002\u2461\u672C\u56DE\u5408\u5185\u4F7F\u7528\u3010\u6740\u3011\u88AB\u3010\u95EA\u3011\u62B5\u6D88\u65F6\uFF0C\u6478\u4E00\u5F20\u724C\u3002\u2462${get.poptip("rule_beishui")}\uFF1A\u5931\u53BB1\u70B9\u4F53\u529B\u3002`,
  spfenming: "\u594B\u547D",
  spfenming_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u4F53\u529B\u503C\u4E0D\u5927\u4E8E\u4F60\u7684\u89D2\u8272\u3002\u82E5\u5176\uFF1A\u672A\u6A2A\u7F6E\uFF0C\u5176\u6A2A\u7F6E\uFF1B\u5DF2\u6A2A\u7F6E\uFF0C\u4F60\u83B7\u5F97\u5176\u4E00\u5F20\u724C\u3002",
  yuanhuan: "\u8881\u6DA3",
  qingjue: "\u8BF7\u51B3",
  qingjue_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\u3002\u5F53\u6709\u5176\u4ED6\u89D2\u8272A\u4F7F\u7528\u724C\u6307\u5B9A\u53E6\u4E00\u540D\u4F53\u529B\u503C\u5C0F\u4E8EA\u4E14\u4E0D\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\u7684\u5176\u4ED6\u89D2\u8272B\u4E3A\u552F\u4E00\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4E0EA\u62FC\u70B9\u3002\u82E5\u4F60\u8D62\uFF0C\u4F60\u53D6\u6D88\u6B64\u76EE\u6807\u3002\u82E5\u4F60\u6CA1\u8D62\uFF0C\u4F60\u5C06\u6B64\u724C\u7684\u76EE\u6807\u6539\u4E3A\u81EA\u5DF1\u3002",
  fengjie: "\u5949\u8282",
  fengjie2: "\u5949\u8282",
  fengjie_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5E76\u83B7\u5F97\u5982\u4E0B\u6548\u679C\u76F4\u5230\u4F60\u4E0B\u56DE\u5408\u5F00\u59CB\uFF1A\u4E00\u540D\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06\u624B\u724C\u6478\u81F3\uFF08\u81F3\u591A\u6478\u81F3\u56DB\u5F20\uFF09\u6216\u5F03\u7F6E\u81F3\u4E0E\u5176\u4F53\u529B\u503C\u76F8\u7B49\u3002",
  sp_zongyu: "\u624B\u6740\u5B97\u9884",
  zhibian: "\u76F4\u8FA9",
  zhibian_info: `\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u548C\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u62FC\u70B9\u3002\u82E5\u4F60\u8D62\uFF0C\u4F60\u53EF\u9009\u62E9\uFF1A\u2460\u5C06\u5176\u88C5\u5907\u533A/\u5224\u5B9A\u533A\u5185\u7684\u4E00\u5F20\u724C\u79FB\u52A8\u5230\u4F60\u7684\u5BF9\u5E94\u533A\u57DF\u3002\u2461\u56DE\u590D1\u70B9\u4F53\u529B\u3002\u2462${get.poptip("rule_beishui")}\uFF1A\u8DF3\u8FC7\u4E0B\u4E2A\u6478\u724C\u9636\u6BB5\uFF1B\u82E5\u4F60\u6CA1\u8D62\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002`,
  yuyan: "\u5FA1\u4E25",
  yuyan_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u6210\u4E3A\u975E\u8F6C\u6362\u7684\u3010\u6740\u3011\u7684\u76EE\u6807\u65F6\uFF0C\u82E5\u4F7F\u7528\u8005\u7684\u4F53\u529B\u503C\u5927\u4E8E\u4F60\u4E14\u6B64\u3010\u6740\u3011\u6709\u70B9\u6570\uFF0C\u5219\u4F60\u4EE4\u4F7F\u7528\u8005\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u4EA4\u7ED9\u4F60\u4E00\u5F20\u70B9\u6570\u5927\u4E8E\u6B64\u3010\u6740\u3011\u7684\u724C\u3002\u2461\u53D6\u6D88\u6B64\u76EE\u6807\u3002",
  sp_wangshuang: "\u624B\u6740\u738B\u53CC",
  yiyong: "\u5F02\u52C7",
  yiyong_info: "\u5F53\u4F60\u53D7\u5230\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7684\u6E20\u9053\u4E3A\u3010\u6740\u3011\u7684\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u7684\u88C5\u5907\u533A\u5185\u6709\u6B66\u5668\u724C\uFF0C\u5219\u4F60\u53EF\u4EE5\u83B7\u5F97\u6B64\u3010\u6740\u3011\u5BF9\u5E94\u7684\u6240\u6709\u5B9E\u4F53\u724C\uFF0C\u7136\u540E\u5C06\u8FD9\u4E9B\u724C\u5F53\u505A\u3010\u6740\u3011\u5BF9\u4F24\u5BB3\u6765\u6E90\u4F7F\u7528\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\uFF09\u3002\u82E5\u5176\u88C5\u5907\u533A\u5185\u6CA1\u6709\u6B66\u5668\u724C\uFF0C\u5219\u6B64\u4F24\u5BB3+1\u3002",
  shanxie: "\u64C5\u68B0",
  shanxie_info: "\u2460\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u6B66\u5668\u724C\u3002\u82E5\u724C\u5806\u4E2D\u6CA1\u6709\u6B66\u5668\u724C\uFF0C\u5219\u4F60\u6539\u4E3A\u968F\u673A\u83B7\u5F97\u4E00\u540D\u89D2\u8272\u88C5\u5907\u533A\u5185\u7684\u4E00\u5F20\u6B66\u5668\u724C\u3002\u2461\u5F53\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3010\u95EA\u3011\u54CD\u5E94\u4F60\u4F7F\u7528\u7684\u3010\u6740\u3011\u65F6\uFF0C\u82E5\u6B64\u3010\u95EA\u3011\u6CA1\u6709\u70B9\u6570\u6216\u70B9\u6570\u4E0D\u5927\u4E8E\u4F60\u653B\u51FB\u8303\u56F4\u7684\u4E8C\u500D\uFF0C\u5219\u4F60\u4EE4\u6B64\u3010\u95EA\u3011\u65E0\u6548\u3002",
  shanxie_info_old: "\u2460\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u6B66\u5668\u724C\u3002\u2489\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u88C5\u5907\u533A\u5185\u7684\u4E00\u5F20\u6B66\u5668\u724C\u5E76\u4F7F\u7528\uFF0C\u7136\u540E\u5176\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A\u3010\u6740\u3011\u5BF9\u4F60\u4F7F\u7528\u3002\u2461\u5F53\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3010\u95EA\u3011\u54CD\u5E94\u4F60\u4F7F\u7528\u7684\u3010\u6740\u3011\u65F6\uFF0C\u82E5\u6B64\u3010\u95EA\u3011\u6CA1\u6709\u70B9\u6570\u6216\u70B9\u6570\u4E0D\u5927\u4E8E\u4F60\u653B\u51FB\u8303\u56F4\u7684\u4E8C\u500D\uFF0C\u5219\u4F60\u4EE4\u6B64\u3010\u95EA\u3011\u65E0\u6548\u3002",
  sunyi: "\u624B\u6740\u5B59\u7FCA",
  zaoli: "\u8E81\u5389",
  zaoli_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u4E0D\u80FD\u4E8E\u51FA\u724C\u9636\u6BB5\u4F7F\u7528\u6216\u6253\u51FA\u4F60\u624B\u724C\u4E2D\u4E0D\u4E3A\u672C\u56DE\u5408\u5F97\u5230\u7684\u724C\u3002\u2461\u5F53\u4F60\u4F7F\u7528\u6216\u6253\u51FA\u624B\u724C\u65F6\uFF0C\u4F60\u83B7\u5F97\u4E00\u4E2A\u201C\u5389\u201D\uFF08\u81F3\u591A4\u4E2A\uFF09\u3002\u2462\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u6709\u201C\u5389\u201D\uFF0C\u5219\u4F60\u79FB\u53BB\u6240\u6709\u201C\u5389\u201D\u5E76\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\uFF0C\u7136\u540E\u6478X+Y\u5F20\u724C\u3002\u82E5X\u5927\u4E8E2\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\uFF08X\u4E3A\u4F60\u79FB\u53BB\u7684\u6807\u8BB0\u6570\uFF0CY\u4E3A\u4F60\u5F03\u7F6E\u7684\u724C\u6570\uFF09\u3002",
  sp_gaolan: "\u624B\u6740\u9AD8\u89C8",
  spjungong: "\u5CFB\u653B",
  spjungong_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u5931\u53BBX+1\u70B9\u4F53\u529B\u6216\u5F03\u7F6EX+1\u5F20\u724C\uFF0C\u89C6\u4E3A\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\uFF08\u4E0D\u8BA1\u5165\u6B21\u6570\u548C\u8DDD\u79BB\u9650\u5236\uFF0CX\u4E3A\u4F60\u672C\u56DE\u5408\u5185\u53D1\u52A8\u8FC7\u3016\u5CFB\u653B\u3017\u7684\u6B21\u6570\uFF09\u3002\u82E5\u4F60\u56E0\u6B64\u3010\u6740\u3011\u9020\u6210\u4E86\u4F24\u5BB3\uFF0C\u5219\u4F60\u4EE4\u6B64\u6280\u80FD\u5931\u6548\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002",
  spdengli: "\u7B49\u529B",
  spdengli_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u6216\u6210\u4E3A\u3010\u6740\u3011\u7684\u76EE\u6807\u540E\uFF0C\u82E5\u4F7F\u7528\u8005\u548C\u76EE\u6807\u7684\u4F53\u529B\u503C\u76F8\u7B49\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  sp_huaman: "\u624B\u6740\u82B1\u9B18",
  spxiangzhen: "\u8C61\u9635",
  spxiangzhen_info: "\u9501\u5B9A\u6280\u3002\u2460\u3010\u5357\u86EE\u5165\u4FB5\u3011\u5BF9\u4F60\u65E0\u6548\u3002\u2461\u5F53\u6709\u89D2\u8272\u4F7F\u7528\u7684\u3010\u5357\u86EE\u5165\u4FB5\u3011\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u82E5\u6709\u89D2\u8272\u56E0\u6B64\u724C\u53D7\u5230\u8FC7\u4F24\u5BB3\uFF0C\u5219\u4F60\u4E0E\u4F24\u5BB3\u6765\u6E90\u5404\u6478\u4E00\u5F20\u724C\u3002",
  spfangzong: "\u82B3\u8E2A",
  spfangzong_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u4E0D\u80FD\u4E8E\u51FA\u724C\u9636\u6BB5\u4F7F\u7528\u5177\u6709\u4F24\u5BB3\u6807\u7B7E\u7684\u724C\u6307\u5B9A\u653B\u51FB\u8303\u56F4\u5185\u7684\u89D2\u8272\u4E3A\u76EE\u6807\u3002\u2461\u653B\u51FB\u8303\u56F4\u5185\u5305\u542B\u4F60\u7684\u89D2\u8272\u4E0D\u80FD\u4F7F\u7528\u5177\u6709\u4F24\u5BB3\u6807\u7B7E\u7684\u724C\u6307\u5B9A\u4F60\u4E3A\u76EE\u6807\u3002\u2462\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u5C06\u624B\u724C\u6478\u81F3X\u5F20\uFF08X\u4E3A\u573A\u4E0A\u5B58\u6D3B\u4EBA\u6570\u4E14\u81F3\u591A\u4E3A8\uFF09\u3002",
  spxizhan: "\u5B09\u6218",
  spxizhan_info: "\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u987B\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u5931\u53BB1\u70B9\u4F53\u529B\u3002\u2461\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u4EE4\u3016\u82B3\u8E2A\u3017\u4E8E\u672C\u56DE\u5408\u5931\u6548\uFF0C\u7136\u540E\u82E5\u6B64\u724C\u7684\u82B1\u8272\u4E3A\uFF1A\u2660\uFF0C\u5176\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u9152\u3011\uFF1B\u2665\uFF0C\u4F60\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u65E0\u4E2D\u751F\u6709\u3011\uFF1B\u2663\uFF0C\u4F60\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u3010\u94C1\u7D22\u8FDE\u73AF\u3011\uFF1B\u2666\uFF1A\u4F60\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u706B\u3010\u6740\u3011\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\uFF09\u3002",
  sp_cuiyan: "\u624B\u6740\u5D14\u7430",
  spyajun: "\u96C5\u4FCA",
  spyajun_info: "\u2460\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u4EE4\u989D\u5B9A\u6478\u724C\u6570+1\u3002\u2461\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u7528\u4E00\u5F20\u672C\u56DE\u5408\u5F97\u5230\u7684\u724C\u4E0E\u5176\u4ED6\u89D2\u8272\u62FC\u70B9\u3002\u82E5\u4F60\u8D62\uFF0C\u5219\u4F60\u53EF\u5C06\u5176\u4E2D\u4E00\u5F20\u62FC\u70B9\u724C\u7F6E\u4E8E\u724C\u5806\u9876\u3002\u82E5\u4F60\u6CA1\u8D62\uFF0C\u4F60\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650-1\u3002",
  spzundi: "\u5C0A\u5AE1",
  spzundi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u7136\u540E\u4F60\u8FDB\u884C\u5224\u5B9A\u3002\u82E5\u7ED3\u679C\u4E3A\uFF1A\u9ED1\u8272\uFF0C\u5176\u6478\u4E09\u5F20\u724C\uFF1B\u7EA2\u8272\uFF0C\u5176\u53EF\u4EE5\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C\u3002",
  sp_zhangchangpu: "\u624B\u6740\u5F20\u660C\u84B2",
  spdifei: "\u62B5\u8BFD",
  spdifei_info: "\u9501\u5B9A\u6280\u3002\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u6216\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u5C55\u793A\u6240\u6709\u624B\u724C\u3002\u82E5\u6B64\u4F24\u5BB3\u7684\u6E20\u9053\u4E3A\u6CA1\u6709\u82B1\u8272\u7684\u724C\u6216\u4F60\u7684\u624B\u724C\u4E2D\u6CA1\u6709\u4E0E\u6B64\u724C\u82B1\u8272\u76F8\u540C\u7684\u724C\uFF0C\u5219\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  spyanjiao: "\u4E25\u6559",
  spyanjiao_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u624B\u724C\u4E2D\u4E00\u79CD\u82B1\u8272\u7684\u6240\u6709\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002\u7136\u540E\u4F60\u4E8E\u81EA\u5DF1\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u65F6\u6478\u7B49\u91CF\u7684\u724C\u3002",
  sp_jiangwan: "\u624B\u6740\u848B\u742C",
  sp_jiangwan_prefix: "\u624B\u6740",
  spzhenting: "\u9547\u5EAD",
  spzhenting_info: `\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u6216\u4F60\u653B\u51FB\u8303\u56F4\u5185\u7684\u89D2\u8272\u6210\u4E3A\u3010\u6740\u3011\u6216\u5EF6\u65F6\u9526\u56CA\u7684\u76EE\u6807\u65F6\uFF0C\u82E5\u4F60\u4E0D\u662F\u6B64\u724C\u7684\u4F7F\u7528\u8005\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u5F03\u7F6E\u4F7F\u7528\u8005\u7684\u4E00\u5F20\u624B\u724C\uFF1B\u2461\u6478\u4E00\u5F20\u724C\uFF1B\u2462${get.poptip("rule_beishui")}\uFF1A\u4EE3\u66FF\u5176\u6210\u4E3A\u6B64\u724C\u76EE\u6807\u3002`,
  spjincui: "\u5C3D\u7601",
  spjincui_info: "\u9650\u5B9A\u6280\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u548C\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4EA4\u6362\u4F4D\u7F6E\uFF0C\u7136\u540E\u5931\u53BBX\u70B9\u4F53\u529B\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u503C-\u4F60\u53D1\u52A8\u8FC7\u3016\u9547\u5EAD\u3017\u7684\u6B21\u6570\uFF09\uFF1B\u82E5\u4F60\u672A\u4EE5\u6B64\u6CD5\u5931\u53BB\u4F53\u529B\uFF0C\u4F60\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u5931\u53BB\u3016\u9547\u5EAD\u3017\u7684\u80CC\u6C34\u9009\u9879\u3002",
  sp_jiangqing: "\u848B\u94A6",
  spjianyi: "\u4FED\u8863",
  spjianyi_info: "\u9501\u5B9A\u6280\u3002\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u5F03\u724C\u5806\u4E2D\u6709\u4E8E\u672C\u56DE\u5408\u5185\u56E0\u5F03\u7F6E\u800C\u8FDB\u5165\u5F03\u724C\u5806\u7684\u9632\u5177\u724C\uFF0C\u5219\u4F60\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u3002",
  spshangyi: "\u5C1A\u4E49",
  spshangyi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u9009\u62E9\u4E00\u540D\u6709\u624B\u724C\u7684\u5176\u4ED6\u89D2\u8272\u3002\u5176\u89C2\u770B\u4F60\u7684\u624B\u724C\uFF0C\u7136\u540E\u4F60\u89C2\u770B\u5176\u624B\u724C\u5E76\u83B7\u5F97\u5176\u4E2D\u7684\u4E00\u5F20\u3002",
  sp_lvfan: "\u624B\u6740\u5415\u8303",
  sp_lvfan_prefix: "\u624B\u6740",
  spdiaodu: "\u8C03\u5EA6",
  spdiaodu_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u79FB\u52A8\u5176\u88C5\u5907\u533A\u5185\u7684\u4E00\u5F20\u724C\u3002",
  spdiancai: "\u5178\u8D22",
  spdiancai_info: "\u5176\u4ED6\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u81F3\u591AX\u540D\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\uFF08X\u4E3A\u4F60\u672C\u56DE\u5408\u5931\u53BB\u7684\u624B\u724C\u6570\uFF09\u3002",
  mbdiaodu: "\u8C03\u5EA6",
  mbdiaodu_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u79FB\u52A8\u4E00\u540D\u89D2\u8272\u88C5\u5907\u533A\u5185\u7684\u4E00\u5F20\u724C\uFF08\u4E0D\u80FD\u79FB\u52A8\u7ED9\u81EA\u5DF1\uFF09\uFF0C\u7136\u540E\u5176\u6478\u4E00\u5F20\u724C\u3002",
  mbdiancai: "\u5178\u8D22",
  mbdiancai_info: "\u5176\u4ED6\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u9636\u6BB5\u7ED3\u675F\u540E\uFF0C\u82E5\u4F60\u672C\u9636\u6BB5\u5931\u53BB\u7684\u724C\u6570\u4E0D\u5C0F\u4E8E\u4F60\u7684\u4F53\u529B\u503C\uFF0C\u5219\u4F60\u53EF\u5C06\u624B\u724C\u6570\u8865\u81F3\u4F53\u529B\u4E0A\u9650\u3002",
  spyanji: "\u4E25\u7EAA",
  spyanji_info: `\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u8FDB\u884C\u201C${get.poptip("rule_zhengsu")}\u201D\u3002`,
  sp_huangfusong: "\u624B\u6740\u7687\u752B\u5D69",
  spzhengjun: "\u6574\u519B",
  spzhengjun_info: `\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u8FDB\u884C\u201C${get.poptip("rule_zhengsu")}\u201D\u3002\u4F60\u56E0\u6B64\u83B7\u5F97\u6574\u8083\u5956\u52B1\u540E\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u6574\u8083\u5956\u52B1\u3002`,
  spshiji: "\u52BF\u51FB",
  spshiji_info: "\u5F53\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u5C5E\u6027\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u4E0D\u4E3A\u5168\u573A\u552F\u4E00\u6700\u591A\uFF0C\u5219\u4F60\u53EF\u4EE5\u89C2\u770B\u5176\u624B\u724C\u3002\u4F60\u4EE4\u5176\u5F03\u7F6E\u5176\u4E2D\u7684\u6240\u6709\u7EA2\u8272\u724C\uFF0C\u7136\u540E\u6478\u7B49\u91CF\u7684\u724C\u3002",
  sptaoluan: "\u8BA8\u4E71",
  sptaoluan_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u4E00\u540D\u89D2\u8272\u7684\u5224\u5B9A\u7ED3\u679C\u786E\u5B9A\u65F6\uFF0C\u82E5\u7ED3\u679C\u7684\u82B1\u8272\u4E3A\u2660\uFF0C\u5219\u4F60\u53EF\u4EE5\u7EC8\u6B62\u5BFC\u81F4\u6B64\u5224\u5B9A\u53D1\u751F\u7684\u4E0A\u7EA7\u4E8B\u4EF6\u3002\u7136\u540E\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u83B7\u5F97\u5224\u5B9A\u724C\u5BF9\u5E94\u7684\u5B9E\u4F53\u724C\u3002\u2461\u89C6\u4E3A\u5BF9\u5224\u5B9A\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u706B\u3010\u6740\u3011\uFF08\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\uFF09\u3002",
  sp_zhujun: "\u624B\u6740\u6731\u5101",
  yangjie: "\u4F6F\u89E3",
  yangjie_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u5E76\u548C\u4E00\u540D\u5176\u4ED6\u89D2\u8272A\u62FC\u70B9\u3002\u5F53\u4F60\u4EE5\u6B64\u6CD5\u5C55\u793A\u4F60\u7684\u62FC\u70B9\u724C\u65F6\uFF0C\u4F60\u4EE4\u6B64\u724C\u70B9\u6570-X\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF09\u3002\u82E5\u4F60\u6CA1\u8D62\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272B\u83B7\u5F97\u4E24\u5F20\u62FC\u70B9\u724C\uFF0C\u7136\u540E\u5176\u89C6\u4E3A\u5BF9A\u4F7F\u7528\u4E00\u5F20\u706B\u3010\u6740\u3011\u3002",
  zjjuxiang: "\u62D2\u964D",
  zjjuxiang_info: "\u9650\u5B9A\u6280\u3002\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8131\u79BB\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u6478X\u5F20\u724C\uFF08X\u4E3A\u5176\u4F53\u529B\u4E0A\u9650\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002",
  xinyangjie: "\u4F6F\u89E3",
  xinyangjie_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272A\u62FC\u70B9\u3002\u82E5\u4F60\u6CA1\u8D62\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272B\u89C6\u4E3A\u5BF9A\u4F7F\u7528\u4E00\u5F20\u706B\u3010\u6740\u3011\u3002",
  xinjuxiang: "\u62D2\u964D",
  xinjuxiang_info: "\u9650\u5B9A\u6280\uFF0C\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8131\u79BB\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  houfeng: "\u539A\u4FF8",
  houfeng_info: `\u6BCF\u8F6E\u9650\u4E00\u6B21\u3002\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u5176\u5728\u4F60\u7684\u653B\u51FB\u8303\u56F4\u5185\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u5176\u8FDB\u884C\u201C${get.poptip("rule_zhengsu")}\u201D\u3002\u5176\u56E0\u6B64\u83B7\u5F97\u6574\u8083\u5956\u52B1\u540E\uFF0C\u4F60\u83B7\u5F97\u76F8\u540C\u7684\u6574\u8083\u5956\u52B1\u3002`,
  liuba: "\u624B\u6740\u5218\u5DF4",
  duanbi: "\u953B\u5E01",
  duanbi_info: "\u9650\u5B9A\u6280\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u82E5\u573A\u4E0A\u6240\u6709\u89D2\u8272\u7684\u624B\u724C\u6570\u4E4B\u548C\u5927\u4E8E\u89D2\u8272\u6570\u4E4B\u548C\u7684\u4E8C\u500D\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u6240\u6709\u5176\u4ED6\u89D2\u8272\u5404\u5F03\u7F6EX\u5F20\u624B\u724C\uFF08X\u4E3A\u8BE5\u89D2\u8272\u624B\u724C\u6570\u7684\u4E00\u534A\u4E14\u5411\u4E0B\u53D6\u6574\u4E14\u81F3\u591A\u4E3A3\uFF09\u3002\u7136\u540E\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u4EE4\u5176\u968F\u673A\u83B7\u5F97\u4E09\u5F20\u4EE5\u6B64\u6CD5\u88AB\u5F03\u7F6E\u7684\u724C\u3002",
  tongduo: "\u7EDF\u5EA6",
  tongduo_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u7684\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u89D2\u8272\u91CD\u94F8\u4E00\u5F20\u724C\u3002",
  shen_huatuo: "\u624B\u6740\u795E\u534E\u4F57",
  shen_huatuo_prefix: "\u624B\u6740\u795E",
  wuling: "\u4E94\u7075",
  wuling_info: `\u2460\u51FA\u724C\u9636\u6BB5\u9650\u4E24\u6B21\u3002\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u6CA1\u6709\u201C${get.poptip({
    id: "wl_wuqinxi",
    name: "\u4E94\u79BD\u620F",
    type: "character",
    info: `\u201C\u4E94\u79BD\u620F\u201D\u5206\u4E3A\u201C\u864E\u3001\u9E7F\u3001\u718A\u3001\u733F\u3001\u9E64\u201D\u4E94\u4E2A\u4E0D\u540C\u7684\u6548\u679C\uFF1A<span style='font-family: yuanli'>
				<br><li>\u864E\uFF1A\u5F53\u4F60\u4F7F\u7528\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u7684\u724C\u5BF9\u76EE\u6807\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+1\u3002
				<br><li>\u9E7F\uFF1A\u2460\u5F53\u4F60\u83B7\u5F97\u6B64\u6548\u679C\u65F6\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u5F03\u7F6E\u5224\u5B9A\u533A\u7684\u6240\u6709\u724C\u3002\u2461\u4F60\u4E0D\u80FD\u6210\u4E3A\u5EF6\u65F6\u9526\u56CA\u724C\u7684\u76EE\u6807\u3002
				<br><li>\u718A\uFF1A\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3-1\u3002
				<br><li>\u733F\uFF1A\u5F53\u4F60\u83B7\u5F97\u6B64\u6548\u679C\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u83B7\u5F97\u5176\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u724C\u3002
				<br><li>\u9E64\uFF1A\u5F53\u4F60\u83B7\u5F97\u6B64\u6548\u679C\u65F6\uFF0C\u4F60\u6478\u4E09\u5F20\u724C\u3002
			</span>`
  })}\u201D\u7684\u89D2\u8272\uFF0C\u6309\u7167\u4F60\u9009\u62E9\u7684\u987A\u5E8F\u5411\u5176\u4F20\u6388\u201C${get.poptip("wl_wuqinxi")}\u201D\uFF0C\u4E14\u5176\u83B7\u5F97\u5982\u4E0B\u6548\u679C\uFF1A\u5176\u83B7\u5F97\u4F60\u9009\u62E9\u7684\u7B2C\u4E00\u79CD\u201C${get.poptip("wl_wuqinxi")}\u201D\u7684\u6548\u679C\uFF0C\u5E76\u5728\u5176\u6BCF\u4E2A\u51C6\u5907\u9636\u6BB5\u79FB\u9664\u5F53\u524D\u201C${get.poptip("wl_wuqinxi")}\u201D\u7684\u6548\u679C\u5E76\u5207\u6362\u4E3A\u4E0B\u4E00\u79CD\u3002\u2461\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u4EE4\u573A\u4E0A\u7684\u89D2\u8272\u5931\u53BB\u4F60\u4F20\u6388\u7684\u201C${get.poptip("wl_wuqinxi")}\u201D\u3002`,
  wuling_wuqinxi: "\u4E94\u79BD\u620F",
  get wuling_wuqinxi_info() {
    return lib.poptip.getInfo("wl_wuqinxi");
  },
  youyi: "\u6E38\u533B",
  youyi_info: "\u2460\u5F03\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u6240\u6709\u4E8E\u6B64\u9636\u6BB5\u5F03\u7F6E\u7684\u724C\u7F6E\u5165\u4EC1\u533A\u3002\u2461\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4EC1\u533A\u7684\u6240\u6709\u724C\u7F6E\u5165\u5F03\u724C\u5806\uFF0C\u4EE4\u6240\u6709\u89D2\u8272\u5404\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  wuqinxi_hu: "\u864E",
  wuqinxi_hu_bg: "\u864E",
  wuqinxi_hu_info: "\u5F53\u4F60\u4F7F\u7528\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u7684\u724C\u5BF9\u76EE\u6807\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+1\u3002",
  wuqinxi_lu: "\u9E7F",
  wuqinxi_lu_bg: "\u9E7F",
  wuqinxi_lu_info: "\u2460\u5F53\u4F60\u83B7\u5F97\u6B64\u6548\u679C\u65F6\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u5F03\u7F6E\u5224\u5B9A\u533A\u7684\u6240\u6709\u724C\u3002\u2461\u4F60\u4E0D\u80FD\u6210\u4E3A\u5EF6\u65F6\u9526\u56CA\u724C\u7684\u76EE\u6807\u3002",
  wuqinxi_xiong: "\u718A",
  wuqinxi_xiong_bg: "\u718A",
  wuqinxi_xiong_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3-1\u3002",
  wuqinxi_yuan: "\u733F",
  wuqinxi_yuan_bg: "\u733F",
  wuqinxi_yuan_info: "\u5F53\u4F60\u83B7\u5F97\u6B64\u6548\u679C\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u83B7\u5F97\u5176\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u724C\u3002",
  wuqinxi_he: "\u9E64",
  wuqinxi_he_bg: "\u9E64",
  wuqinxi_he_info: "\u5F53\u4F60\u83B7\u5F97\u6B64\u6548\u679C\u65F6\uFF0C\u4F60\u6478\u4E09\u5F20\u724C\u3002",
  shen_lusu: "\u795E\u9C81\u8083",
  shen_lusu_prefix: "\u795E",
  dingzhou: "\u5B9A\u5DDE",
  dingzhou_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06X\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u573A\u4E0A\u6709\u724C\u7684\u89D2\u8272\uFF0C\u7136\u540E\u4F60\u83B7\u5F97\u5176\u573A\u4E0A\u7684\u6240\u6709\u724C\uFF08X\u4E3A\u5176\u573A\u4E0A\u7684\u724C\u6570\uFF09\u3002",
  tamo: "\u69BB\u8C1F",
  tamo_info: "\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u91CD\u65B0\u5206\u914D\u9664\u4E3B\u516C\u5916\u6240\u6709\u89D2\u8272\u7684\u5EA7\u6B21\u3002",
  tamo_info_doudizhu: "\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u91CD\u65B0\u5206\u914D\u9664\u4E09\u53F7\u4F4D\u5916\u6240\u6709\u89D2\u8272\u7684\u5EA7\u6B21\u3002",
  tamo_faq: "FAQ",
  tamo_faq_info: "<br><li>Q\uFF1A\u5728\u4E00\u53F7\u4F4D\u4E0D\u4E3A\u4E3B\u516C\u7684\u60C5\u51B5\u4E0B\uFF0C\u3016\u69BB\u8C1F\u3017\u5982\u4F55\u7ED3\u7B97\uFF1F</li><li>A\uFF1A\u8BE5\u89D2\u8272\u53EF\u4EE5\u6B63\u5E38\u8FDB\u884C\u5EA7\u6B21\u4EA4\u6362\u3002\u82E5\u53D7\u6B64\u6280\u80FD\u5F71\u54CD\u5BFC\u81F4\u4E00\u53F7\u4F4D\u89D2\u8272\u53D1\u751F\u4E86\u53D8\u5316\uFF0C\u5219\u4EE5\u6392\u5217\u540E\u7684\u4E00\u53F7\u4F4D\u89D2\u8272\u4E3A\u8D77\u59CB\u89D2\u8272\u5F00\u59CB\u672C\u5C40\u6E38\u620F\u3002</li>",
  zhimeng: "\u667A\u76DF",
  zhimeng_info: "\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u4E0E\u5176\u5C06\u5404\u81EA\u6240\u6709\u624B\u724C\u7F6E\u4E8E\u5904\u7406\u533A\uFF0C\u7136\u540E\u4F60\u968F\u673A\u83B7\u5F97\u8FD9\u4E9B\u724C\u4E2D\u7684\u4E00\u534A\uFF08\u5411\u4E0A\u53D6\u6574\uFF09\uFF0C\u5176\u83B7\u5F97\u5269\u4F59\u7684\u724C\u3002",
  mb_shen_machao_prefix: "\u624B\u6740\u795E",
  //子右：再这样写"手杀|神"的通通吃我m87光线，炸死你
  mb_shen_machao: "\u624B\u6740\u795E\u9A6C\u8D85",
  yuli: "\u9A6D\u96F3",
  yuli_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u9020\u6210\u7684\u4F24\u5BB3\u6539\u4E3A\u96F7\u7535\u4F24\u5BB3\uFF0C\u5DF2\u662F\u96F7\u7535\u4F24\u5BB3\u5219\u4F24\u5BB3+1\uFF1B\u2461\u4F60\u53D7\u5230\u96F7\u7535\u4F24\u5BB3\u65F6\uFF0C\u9632\u6B62\u4E4B\u5E76\u6478\u7B49\u91CF\u724C\u3002",
  tingwei: "\u9706\u5A01",
  tingwei_info: "\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u53EF\u83B7\u5F974\u679A\u201C\u9706\u201D\u6807\u8BB0\u5E76\u9009\u62E9\u4E00\u540D\u76EE\u6807\u89D2\u8272\uFF0C\u5176\u9009\u62E9\u4EFB\u610F\u9879\u5E76\u4EE4\u4F60\u5F03\u7B49\u91CF\u7684\u201C\u9706\u201D\u6807\u8BB0\uFF1A1.\u975E\u9501\u5B9A\u6280\u5931\u6548\u81F3\u5176\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F\uFF1B2.\u4EA4\u7ED9\u4F60\u4E00\u5F20\u88C5\u5907\u724C\uFF1B3.\u6B64\u724C\u5BF9\u5176\u9020\u6210\u4F24\u5BB3+1\uFF1B4.\u968F\u673A\u5F03\u4E24\u5F20\u724C\u3002\u82E5\u5176\u5747\u672A\u9009\u62E9\uFF0C\u5176\u6A2A\u7F6E\u3002",
  jimie: "\u5BC2\u706D",
  jimie_info: `\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F036\u679A\u201C\u9706\u201D\u6807\u8BB0\uFF0C\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u6210\u7B49\u4E8E\u5176\u4F53\u529B\u4E0A\u9650\u7684\u4F24\u5BB3\u3002\u7136\u540E\u5F53\u4F60${get.poptip("yuli")}\u7684\u4E24\u9879\u5747\u6267\u884C\u540E\uFF0C\u6B64\u6280\u80FD\u89C6\u4E3A\u672A\u53D1\u52A8\u8FC7\u3002`,
  mb_shen_jiangwei: "\u624B\u6740\u795E\u59DC\u7EF4",
  mb_shen_jiangwei_prefix: "\u624B\u6740\u795E",
  mbtiantao: "\u5929\u6D9B",
  mbtiantao_info: "\u9501\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u9009\u62E9\u4E00\u4E2A\u533A\u57DF\u5E76\u5F03\u7F6E\u5176\u4E2D\u6240\u6709\u724C\uFF0C\u7136\u540E\u4F9D\u6B21\u5F03\u7F6E\u4EFB\u610F\u540D\u5176\u4ED6\u89D2\u8272\u76F8\u540C\u533A\u57DF\u5404\u4E00\u5F20\u724C\uFF0C\u56E0\u6B64\u5F03\u7F6E\u724C\u4E14\u672A\u5F03\u7F6E\u3010\u6740\u3011\u7684\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  mbxinghun: "\u661F\u9B42",
  mbxinghun_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u724C\u5806\u9876\u4E94\u5F20\u724C\uFF0C\u7528\u4EFB\u610F\u5F20\u624B\u724C\u4E0E\u5176\u4E2D\u7684\u7B49\u91CF\u5F20\u724C\u8FDB\u884C\u4EA4\u6362\u5E76\u4EFB\u610F\u6392\u5E8F\uFF0C\u7136\u540E\u4F60\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5C55\u793A\u4F60\u7684\u624B\u724C\u4E0E\u724C\u5806\u9876\u7684\u5171\u8BA1\u4E94\u5F20\u724C\uFF0C\u4F60\u5BF9\u5176\u4F9D\u6B21\u4F7F\u7528\u5176\u4E2D\u7684\u3010\u6740\u3011\u3002",
  mbshenpei: "\u795E\u9708",
  mbshenpei_info: `\u9650\u5B9A\u6280\uFF0C\u5F53\u4F60\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u56DE\u590DX\u70B9\u4F53\u529B(X\u4E3A\u4F60\u672C\u5C40\u6E38\u620F\u8FDB\u5165\u8FC7\u6FD2\u6B7B\u72B6\u6001\u7684\u6B21\u6570)\uFF0C\u7136\u540E\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7B49\u91CF\u70B9\u96F7\u7535\u4F24\u5BB3\u5E76\u83B7\u5F97${get.poptip("mbhuitian")}\u3002`,
  mbhuitian: "\u56DE\u5929",
  mbhuitian_info: "\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u5176\u4F53\u529B\u503C\u5927\u4E8E\u4F60\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u5E76\u6267\u884C\u4E00\u4E2A\u989D\u5916\u7684\u56DE\u5408\u3002\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u53D1\u52A8\u8FC7\u6B64\u6280\u80FD\uFF0C\u4F60\u6B7B\u4EA1\u3002",
  shen_guojia: "\u795E\u90ED\u5609",
  shen_guojia_prefix: "\u795E",
  shuishi: "\u6167\u8BC6",
  shuishi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u5C0F\u4E8E10\uFF0C\u5219\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u89D2\u8272\u3002\u4F60\u4EE4\u5176\u6478\u4E00\u5F20\u724C\uFF0C\u82E5\u5176\u4EE5\u6B64\u6CD5\u5F97\u5230\u7684\u724C\uFF1A\u4E0E\u8BE5\u89D2\u8272\u7684\u5176\u4ED6\u624B\u724C\u82B1\u8272\u5747\u4E0D\u76F8\u540C\uFF0C\u5219\u4F60\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u5C0F\u4E8E10\uFF0C\u5219\u4F60\u53EF\u4EE5\u91CD\u590D\u6B64\u6D41\u7A0B\uFF1B\u5426\u5219\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u4E14\u5176\u5C55\u793A\u6240\u6709\u624B\u724C\u3002",
  stianyi: "\u5929\u7FCA",
  stianyi_info: `\u89C9\u9192\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u573A\u4E0A\u7684\u6240\u6709\u5B58\u6D3B\u89D2\u8272\u5747\u4E8E\u672C\u5C40\u6E38\u620F\u5185\u53D7\u5230\u8FC7\u4F24\u5BB3\uFF0C\u5219\u4F60\u52A02\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u6280\u80FD${get.poptip("zuoxing")}\u3002`,
  zuoxing: "\u4F50\u5E78",
  zuoxing2: "\u4F50\u5E78",
  zuoxing_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u82E5\u4EE4\u4F60\u83B7\u5F97\u3016\u4F50\u5E78\u3017\u7684\u89D2\u8272\u5B58\u6D3B\u4E14\u4F53\u529B\u4E0A\u9650\u5927\u4E8E1\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u5176\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u5E76\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u666E\u901A\u9526\u56CA\u724C\u3002",
  sghuishi: "\u8F89\u901D",
  sghuishi_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF1A\u82E5\u5176\u6709\u672A\u53D1\u52A8\u8FC7\u7684\u89C9\u9192\u6280\uFF0C\u5219\u4F60\u4EE4\u5176\u53D1\u52A8\u8FD9\u4E9B\u89C9\u9192\u6280\u65F6\u65E0\u89C6\u539F\u6709\u6761\u4EF6\uFF1B\u5426\u5219\u5176\u6478\u56DB\u5F20\u724C\u3002\u7136\u540E\u4F60\u51CF2\u70B9\u4F53\u529B\u4E0A\u9650\u3002",
  shen_taishici: "\u795E\u592A\u53F2\u6148",
  shen_taishici_prefix: "\u795E",
  dulie: "\u7B03\u70C8",
  dulie_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u6210\u4E3A\u3010\u6740\u3011\u7684\u76EE\u6807\u65F6\uFF0C\u82E5\u4F7F\u7528\u8005\u7684\u4F53\u529B\u503C\u5927\u4E8E\u4F60\uFF0C\u5219\u4F60\u8FDB\u884C\u5224\u5B9A\u3002\u82E5\u7ED3\u679C\u4E3A\u7EA2\u6843\uFF0C\u5219\u53D6\u6D88\u6B64\u76EE\u6807\u3002",
  tspowei: "\u7834\u56F4",
  tspowei_info: `\u4F7F\u547D\u6280\u3002\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u4EE4\u6240\u6709\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u4E00\u4E2A\u201C\u56F4\u201D\u3002\u2461\u4E00\u540D\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u82E5\u5176\u6709\u201C\u56F4\u201D\uFF0C\u5219\u5176\u79FB\u53BB\u201C\u56F4\u201D\u3002\u2462\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u9009\u62E9\u6240\u6709\u6709\u201C\u56F4\u201D\u7684\u89D2\u8272\u3002\u8FD9\u4E9B\u89D2\u8272\u5931\u53BB\u201C\u56F4\u201D\uFF0C\u7136\u540E\u8FD9\u4E9B\u89D2\u8272\u7684\u7B2C\u4E00\u4E2A\u4E0D\u4E3A\u4F60\u7684\u4E0B\u5BB6\u83B7\u5F97\u7B49\u91CF\u7684\u201C\u56F4\u201D\u3002\u2463\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u82E5\u5176\u6709\u201C\u56F4\u201D\uFF0C\u5219\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002\u2489\u82E5\u5176\u4F53\u529B\u503C\u4E0D\u5927\u4E8E\u4F60\uFF0C\u5219\u4F60\u83B7\u5F97\u5176\u4E00\u5F20\u624B\u724C\u3002\u9009\u62E9\u5B8C\u6210\u540E\uFF0C\u4F60\u89C6\u4E3A\u5728\u5176\u653B\u51FB\u8303\u56F4\u5185\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002\u2464\u4F7F\u547D\uFF1A\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u82E5\u573A\u4E0A\u6CA1\u6709\u201C\u56F4\u201D\uFF0C\u5219\u4F60\u83B7\u5F97\u6280\u80FD${get.poptip("shenzhu")}\u3002\u2465\u5931\u8D25\uFF1A\u5F53\u4F60\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u5C06\u4F53\u529B\u503C\u56DE\u590D\u81F31\u70B9\uFF0C\u7136\u540E\u5F03\u7F6E\u88C5\u5907\u533A\u7684\u6240\u6709\u724C\u3002`,
  shenzhu: "\u795E\u8457",
  shenzhu_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4F7F\u7528\u6709\u5BF9\u5E94\u5B9E\u4F53\u724C\u7684\u975E\u8F6C\u5316\u3010\u6740\u3011\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u6478\u4E00\u5F20\u724C\uFF0C\u4E14\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\u3002\u2461\u6478\u4E09\u5F20\u724C\uFF0C\u4E14\u672C\u56DE\u5408\u4E0D\u80FD\u518D\u4F7F\u7528\u3010\u6740\u3011\u3002",
  dangmo: "\u8361\u9B54",
  dangmo_info: "\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u7B2C\u4E00\u5F20\u3010\u6740\u3011\u9009\u62E9\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u4E3A\u6B64\u724C\u589E\u52A0\u81F3\u591AY-1\u4E2A\u76EE\u6807\uFF08Y\u4E3A\u4F60\u7684\u4F53\u529B\u503C\uFF09\u3002",
  reshuishi: "\u6167\u8BC6",
  reshuishi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u82E5\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u5C0F\u4E8E10\uFF0C\u4F60\u53EF\u8FDB\u884C\u5224\u5B9A\u724C\u4E0D\u7F6E\u5165\u5F03\u724C\u5806\u7684\u5224\u5B9A\u3002\u82E5\u5224\u5B9A\u7ED3\u679C\u4E0E\u672C\u6B21\u53D1\u52A8\u6280\u80FD\u65F6\u7684\u5176\u4ED6\u5224\u5B9A\u7ED3\u679C\u7684\u82B1\u8272\u5747\u4E0D\u76F8\u540C\u4E14\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u5C0F\u4E8E10\uFF0C\u5219\u4F60\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u4E14\u53EF\u4EE5\u91CD\u590D\u6B64\u6D41\u7A0B\u3002\u7136\u540E\u4F60\u5C06\u6240\u6709\u4F4D\u4E8E\u5904\u7406\u533A\u7684\u5224\u5B9A\u724C\u4EA4\u7ED9\u4E00\u540D\u89D2\u8272\u3002\u82E5\u5176\u624B\u724C\u6570\u4E3A\u5168\u573A\u6700\u591A\uFF0C\u5219\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u3002",
  resghuishi: "\u8F89\u901D",
  resghuishi_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u89D2\u8272\u3002\u82E5\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u4E0D\u5C0F\u4E8E\u5B58\u6D3B\u4EBA\u6570\u4E14\u5176\u6709\u672A\u53D1\u52A8\u7684\u89C9\u9192\u6280\uFF0C\u5219\u4F60\u4EE4\u5176\u4E2D\u4E00\u4E2A\u6280\u80FD\u65E0\u89C6\u53D1\u52A8\u6761\u4EF6\uFF1B\u5426\u5219\u5176\u6478\u56DB\u5F20\u724C\u3002\u7136\u540E\u4F60\u51CF2\u70B9\u4F53\u529B\u4E0A\u9650\u3002",
  qizhengxiangsheng: "\u5947\u6B63\u76F8\u751F",
  qizhengxiangsheng_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3002\u4F60\u5C06\u76EE\u6807\u89D2\u8272\u6807\u8BB0\u4E3A\u201C\u5947\u5175\u201D\u6216\u201C\u6B63\u5175\u201D\uFF08\u5BF9\u5176\u4ED6\u89D2\u8272\u4E0D\u53EF\u89C1\uFF09\u3002\u7136\u540E\u76EE\u6807\u89D2\u8272\u53EF\u4EE5\u6253\u51FA\u4E00\u5F20\u3010\u6740\u3011\u6216\u3010\u95EA\u3011\u3002\u82E5\u5176\u662F\u201C\u5947\u5175\u201D\u4E14\u672A\u6253\u51FA\u3010\u6740\u3011\uFF0C\u5219\u4F60\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B\u82E5\u5176\u662F\u201C\u6B63\u5175\u201D\u4E14\u672A\u6253\u51FA\u3010\u95EA\u3011\uFF0C\u5219\u4F60\u83B7\u5F97\u5176\u4E00\u5F20\u724C\u3002",
  shen_xunyu: "\u795E\u8340\u5F67",
  shen_xunyu_prefix: "\u795E",
  tianzuo: "\u5929\u4F50",
  tianzuo_info: `\u9501\u5B9A\u6280\u3002\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06\u516B\u5F20${get.poptip("qizhengxiangsheng")}\u52A0\u5165\u724C\u5806\u3002\u2461${get.poptip("qizhengxiangsheng")}\u5BF9\u4F60\u65E0\u6548\u3002`,
  lingce: "\u7075\u7B56",
  lingce_info: `\u9501\u5B9A\u6280\u3002\u5F53\u6709${get.poptip("qizhengxiangsheng")}\u6216${get.poptip("rule_zhinang")}\u6216\u3016\u5B9A\u6C49\u2460\u3017\u8BB0\u5F55\u8FC7\u7684\u9526\u56CA\u724C\u88AB\u4F7F\u7528\u65F6\uFF0C\u82E5\u6B64\u724C\u4E0D\u4E3A\u8F6C\u5316\u724C\u4E14\u5BF9\u5E94\u5B9E\u4F53\u724C\u6570\u91CF\u4E3A1\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002`,
  dinghan: "\u5B9A\u6C49",
  dinghan_info: "\u2460\u5F53\u4F60\u6210\u4E3A\u672A\u8BB0\u5F55\u8FC7\u7684\u666E\u901A\u9526\u56CA\u724C\u7684\u76EE\u6807\u65F6\uFF0C\u6216\u6709\u672A\u8BB0\u5F55\u8FC7\u7684\u5EF6\u65F6\u9526\u56CA\u724C\u8FDB\u5165\u4F60\u7684\u5224\u5B9A\u533A\u65F6\uFF0C\u4F60\u8BB0\u5F55\u6B64\u724C\u540D\u5E76\u53D6\u6D88\u4E4B\u3002\u2461\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u5728\u3016\u5B9A\u6C49\u2460\u3017\u7684\u8BB0\u5F55\u4E2D\u6DFB\u52A0\u6216\u51CF\u5C11\u4E00\u79CD\u9526\u56CA\u724C\u7684\u724C\u540D\u3002",
  shen_sunce: "\u795E\u5B59\u7B56",
  shen_sunce_prefix: "\u795E",
  yingba: "\u82F1\u9738",
  yingba_info: "\u2460\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u4F53\u529B\u4E0A\u9650\u5927\u4E8E1\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u4EE4\u5176\u5931\u53BB1\u70B9\u4F53\u529B\u3001\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u83B7\u5F971\u679A\u201C\u5E73\u5B9A\u201D\u6807\u8BB0\uFF0C\u7136\u540E\u4F60\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650\u3002\u2461\u4F60\u5BF9\u62E5\u6709\u201C\u5E73\u5B9A\u201D\u6807\u8BB0\u7684\u89D2\u8272\u4F7F\u7528\u724C\u6CA1\u6709\u6B21\u6570/\u8DDD\u79BB\u9650\u5236\u3002\u62E5\u6709\u201C\u5E73\u5B9A\u201D\u6807\u8BB0\u7684\u89D2\u8272\u6BCF\u56DE\u5408\u524DX\u5F20\u724C\u4E0D\u80FD\u6307\u5B9A\u4F60\u4E3A\u76EE\u6807\uFF08X\u4E3A\u5176\u62E5\u6709\u7684\u201C\u5E73\u5B9A\u201D\u6807\u8BB0\u6570\uFF09\u3002",
  scfuhai: "\u8986\u6D77",
  scfuhai_info: "\u9501\u5B9A\u6280\u3002\u2460\u5F53\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u82E5\u76EE\u6807\u89D2\u8272\u6709\u201C\u5E73\u5B9A\u201D\u6807\u8BB0\uFF0C\u5219\u5176\u4E0D\u53EF\u54CD\u5E94\u6B64\u724C\u3002\u82E5\u4F60\u672C\u56DE\u5408\u5185\u4EE5\u6B64\u6CD5\u5F97\u5230\u7684\u724C\u6570\u5C0F\u4E8E2\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002\u2461\u62E5\u6709\u201C\u5E73\u5B9A\u201D\u6807\u8BB0\u7684\u89D2\u8272\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u589E\u52A0X\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u6478X\u5F20\u724C\uFF08X\u4E3A\u5176\u62E5\u6709\u7684\u201C\u5E73\u5B9A\u201D\u6807\u8BB0\u6570\uFF09\u3002",
  pinghe: "\u51AF\u6CB3",
  pinghe_info: `\u9501\u5B9A\u6280\u3002\u2460\u4F60\u7684\u624B\u724C\u4E0A\u9650\u57FA\u6570\u7B49\u4E8E\u4F53\u529B\u4E0A\u9650\u3002\u2461\u5F53\u4F60\u53D7\u5230\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F60\u6709\u724C\u4E14\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u5927\u4E8E1\uFF0C\u5219\u4F60\u9632\u6B62\u6B64\u4F24\u5BB3\uFF0C\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u9009\u62E9\u4E00\u9879\uFF1A1.\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF1B2.\u91CD\u94F8\u4E00\u5F20\u724C\u3002\u7136\u540E\u82E5\u4F60\u62E5\u6709\u6280\u80FD${get.poptip("yingba")}\uFF0C\u4EE4\u4F24\u5BB3\u6765\u6E90\u83B7\u5F971\u4E2A\u201C\u5E73\u5B9A\u201D\u6807\u8BB0\u3002`
};
const characterTitles = {
  mb_shen_jiangwei: "\u4E07\u6C11\u627F\u9716",
  //烟雨济世即为神！
  mb_shen_machao: "\u52BF\u9707\u4E5D\u5929",
  shen_huatuo: "\u60AC\u58F6\u6D4E\u4E16",
  shen_lusu: "\u5174\u5434\u4E4B\u9093\u79B9",
  shen_guojia: "\u661F\u6708\u5947\u4F50",
  shen_xunyu: "\u6D1E\u5FC3\u5148\u8BC6",
  shen_taishici: "\u4E49\u4FE1\u5929\u6B66",
  shen_sunce: "\u8E1E\u6C5F\u9B3C\u96C4",
  sp_wangcan: "\u8BCD\u7AE0\u7EB5\u6A2A",
  sp_chenzhen: "\u6B43\u76DF\u4F7F\u8282",
  sp_sunshao: "\u521B\u57FA\u6289\u653F",
  sp_xunchen: "\u8C0B\u5203\u7565\u950B",
  luotong: "\u529B\u653F\u4EBA\u81E3",
  sp_duyu: "\u6587\u6210\u6B66\u5FB7",
  sp_bianfuren: "\u5185\u52A9\u8D24\u540E",
  feiyi: "\u6D1E\u4E16\u6743\u76F8",
  wangling: "\u98CE\u8282\u683C\u5C1A",
  sp_mifuren: "\u4E71\u4E16\u6C89\u9999",
  sp_xinpi: "\u4E00\u8282\u8083\u516D\u519B",
  wangfuzhaolei: "\u5FF1\u5FE0\u4E0D\u79FB",
  zhouchu: "\u82F1\u60C5\u5929\u9038",
  wujing: "\u52A9\u5434\u5F81\u6218",
  sp_kongrong: "\u51DB\u7136\u91CD\u4E49",
  caizhenji: "\u820D\u5FC3\u987E\u590D",
  xiangchong: "\u9547\u519B\u4E4B\u5CB3",
  sp_huaxin: "\u6E05\u7D20\u62C2\u8680",
  sp_xujing: "\u7BE1\u8D24\u53D6\u826F",
  zhangzhongjing: "\u533B\u7406\u5723\u54F2",
  sp_zhangwen: "\u62A5\u5FB7\u7080\u548C",
  liuzhang: "\u534A\u751F\u9EEF\u7136",
  qiaogong: "\u9AD8\u98CE\u987E\u671B",
  sp_yanghu: "\u9E64\u5FB7\u748B\u58F0",
  db_wenyang: "\u72EC\u9A91\u7834\u519B",
  sp_chendong: "\u6B92\u8EAB\u4E0D\u6064",
  yuanhuan: "\u968F\u8F66\u81F4\u96E8",
  sp_zongyu: "\u5FA1\u4E25\u65E0\u60E7",
  sp_wangshuang: "\u8FB9\u57CE\u731B\u5175",
  sunyi: "\u9A81\u608D\u6FC0\u8E81",
  sp_gaolan: "\u7EDD\u51FB\u575A\u8425",
  sp_huaman: "\u6570\u6CFD\u6E05\u5F71",
  sp_cuiyan: "\u4F2F\u5937\u4E4B\u98CE",
  sp_zhangchangpu: "\u5389\u8272\u4E25\u6559",
  sp_jiangwan: "\u65B9\u6574\u5A01\u91CD",
  sp_jiangqing: "\u6298\u8282\u5C1A\u4E49",
  sp_lvfan: "\u6301\u7B79\u5EC9\u608D",
  sp_huangfusong: "\u94C1\u8840\u67D4\u80A0",
  sp_zhujun: "\u529F\u6210\u5E08\u514B",
  liuba: "\u64B0\u79D1\u884C\u5F8B"
};
const characterIntro = {
  yuanhuan: "\u8881\u6DA3\uFF0C\u5B57\u66DC\u537F\uFF0C\u9648\u90E1\u6276\u4E50\uFF08\u4ECA\u6CB3\u5357\u7701\u5468\u53E3\u5E02\u592A\u5EB7\u53BF\uFF09\u4EBA\u3002\u4E1C\u6C49\u672B\u5E74\u5B98\u5458\uFF0C\u51FA\u8EAB\u9648\u90E1\u8881\u6C0F\uFF0C\u4E3A\u4E1C\u6C49\u53F8\u5F92\u8881\u6EC2\u4E4B\u5B50\u3002\u8881\u6DA3\u65E9\u5E74\u66FE\u4EFB\u90E1\u529F\u66F9\uFF0C\u540E\u88AB\u516C\u5E9C\u5F81\u8F9F\uFF0C\u76F8\u7EE7\u88AB\u4E3E\u4E3A\u9AD8\u7B2C\u3001\u79C0\u624D\u3002\u6C49\u672B\u6218\u4E71\u65F6\uFF0C\u8881\u6DA3\u6D41\u5BD3\u6C5F\u6DEE\u4E00\u5E26\uFF0C\u521D\u4E3A\u8881\u672F\u6240\u7528\uFF0C\u540E\u6295\u5415\u5E03\u3002\u5EFA\u5B89\u4E09\u5E74\uFF08198\u5E74\uFF09\uFF0C\u66F9\u64CD\u7387\u5175\u527F\u706D\u4E86\u5415\u5E03\uFF0C\u8881\u6DA3\u53C8\u8F6C\u6295\u66F9\u64CD\uFF0C\u62DC\u6C9B\u5357\u90E8\u90FD\u5C09\uFF0C\u540E\u53C8\u4EFB\u8C0F\u8BAE\u5927\u592B\u3001\u90CE\u4E2D\u4EE4\u7B49\u804C\uFF0C\u5728\u4EFB\u4E0A\u5C3D\u5FC3\u5C3D\u8D23\uFF0C\u4EE5\u6562\u8C0F\u76F4\u8A00\u79F0\u540D\u3002\u8881\u6DA3\u6055\u601D\u800C\u540E\u884C\uFF0C\u5916\u8868\u6E29\u67D4\u800C\u5185\u5FC3\u80FD\u65AD\uFF0C\u5904\u5371\u96BE\u5219\u52C7\u6C14\u6781\u5927\u3002\u6C49\u672B\u4E09\u56FD\u65F6\u671F\uFF0C\u552F\u6709\u7A0B\u6631\u3001\u66F9\u4EC1\u3001\u8881\u6DA3\u4E09\u4EBA\u88AB\u8BC4\u4EF7\u4E3A\u52C7\u51A0\u8D32\u80B2\u3002",
  qiaogong: "\u6865\u516C\uFF0C\u4EA6\u4F5C\u201C\u4E54\u516C\u201D\uFF0C\u540D\u5B57\u4E0D\u8BE6\uFF0C\u662F\u4E2D\u56FD\u6C49\u672B\u4E09\u56FD\u65F6\u671F\u7684\u957F\u8005\uFF0C\u6C5F\u4E1C\u4E8C\u4E54\u7684\u7236\u4EB2\uFF0C\u4E09\u56FD\u65F6\u671F\u5E90\u6C5F\u90E1\u7696\u53BF\uFF08\u4ECA\u5B89\u5FBD\u6F5C\u5C71\uFF09\u4EBA\uFF0C\u4E2D\u56FD\u957F\u7BC7\u53E4\u5178\u540D\u8457\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\u79F0\u4E4B\u4E3A\u201C\u4E54\u56FD\u8001\u201D\u3002",
  liuzhang: "\u5218\u748B\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u5B57\u5B63\u7389\uFF0C\u6C5F\u590F\u7ADF\u9675\uFF08\u4ECA\u6E56\u5317\u7701\u5929\u95E8\u5E02\uFF09\u4EBA\u3002\u4E1C\u6C49\u672B\u5E74\u5B97\u5BA4\u3001\u519B\u9600\uFF0C\u76CA\u5DDE\u7267\u5218\u7109\u5E7C\u5B50\uFF0C\u5728\u7236\u4EB2\u5218\u7109\u6B7B\u540E\u7EE7\u4EFB\u76CA\u5DDE\u7267\u3002\u5218\u748B\u4E3A\u4EBA\u61E6\u5F31\u591A\u7591\u3002\u6C49\u4E2D\u5F20\u9C81\u9A84\u7EB5\uFF0C\u4E0D\u542C\u5218\u748B\u53F7\u4EE4\uFF0C\u4E8E\u662F\u5218\u748B\u6740\u5F20\u9C81\u6BCD\u5F1F\uFF0C\u53CC\u65B9\u6210\u4E3A\u4EC7\u654C\uFF0C\u5218\u748B\u6D3E\u5E9E\u7FB2\u653B\u51FB\u5F20\u9C81\uFF0C\u6218\u8D25\u3002\u540E\u76CA\u5DDE\u5185\u4E71\uFF0C\u5E73\u5B9A\u540E\uFF0C\u53C8\u6709\u66F9\u64CD\u5C06\u524D\u6765\u88AD\u51FB\u7684\u6D88\u606F\u3002\u5728\u5185\u5916\u4EA4\u903C\u4E4B\u4E0B\uFF0C\u5218\u748B\u542C\u4FE1\u624B\u4E0B\u5F20\u677E\u3001\u6CD5\u6B63\u4E4B\u8A00\uFF0C\u8FCE\u63A5\u5218\u5907\u5165\u76CA\u5DDE\uFF0C\u60F3\u501F\u5218\u5907\u4E4B\u529B\uFF0C\u62B5\u6297\u66F9\u64CD\u3002\u4E0D\u6599\u6B64\u4E3E\u4E43\u5F15\u72FC\u5165\u5BA4\uFF0C\u5218\u5907\u53CD\u624B\u653B\u51FB\u5218\u748B\uFF0C\u53C8\u6709\u6CD5\u6B63\u4E3A\u5185\u5E94\uFF0C\u8FDB\u81F3\u6210\u90FD\u3002\u6210\u90FD\u540F\u6C11\u90FD\u60F3\u62B5\u6297\u5218\u5907\uFF0C\u4F46\u5218\u748B\u4E3A\u767E\u59D3\u8BA1\u800C\u5F00\u57CE\u51FA\u964D\uFF0C\u7FA4\u4E0B\u83AB\u4E0D\u6D41\u6D95\u3002\u5218\u5907\u5360\u636E\u6210\u90FD\u540E\uFF0C\u5218\u748B\u4EE5\u632F\u5A01\u5C06\u519B\u7684\u8EAB\u4EFD\u88AB\u8FC1\u5F80\u8346\u5DDE\u5C45\u4F4F\uFF0C\u5173\u7FBD\u5931\u8346\u5DDE\u540E\uFF0C\u5218\u748B\u5F52\u5C5E\u4E1C\u5434\uFF0C\u88AB\u5B59\u6743\u4EFB\u547D\u4E3A\u76CA\u5DDE\u7267\uFF0C\u4E0D\u4E45\u540E\u53BB\u4E16\uFF0C\u5352\u5E74\u4E0D\u8BE6\u3002",
  zhangzhongjing: "\u5F20\u4EF2\u666F\uFF08\u7EA6\u516C\u5143150\uFF5E154\u5E74\u2014\u7EA6\u516C\u5143215\uFF5E219\u5E74\uFF09\uFF0C\u540D\u673A\uFF0C\u5B57\u4EF2\u666F\uFF0C\u5357\u9633\u6D85\u9633\u53BF\uFF08\u4ECA\u6CB3\u5357\u7701\u9093\u5DDE\u5E02\u7A70\u4E1C\u9547\u5F20\u5BE8\u6751\uFF09\u4EBA\u3002\u4E1C\u6C49\u672B\u5E74\u8457\u540D\u533B\u5B66\u5BB6\uFF0C\u88AB\u540E\u4EBA\u5C0A\u79F0\u4E3A\u201C\u533B\u5723\u201D\u3002\u5F20\u4EF2\u666F\u5E7F\u6CDB\u6536\u96C6\u533B\u65B9\uFF0C\u5199\u51FA\u4E86\u4F20\u4E16\u5DE8\u8457\u300A\u4F24\u5BD2\u6742\u75C5\u8BBA\u300B\u3002\u5B83\u786E\u7ACB\u7684\u201C\u8FA8\u8BC1\u8BBA\u6CBB\u201D\u539F\u5219\uFF0C\u662F\u4E2D\u533B\u4E34\u5E8A\u7684\u57FA\u672C\u539F\u5219\uFF0C\u662F\u4E2D\u533B\u7684\u7075\u9B42\u6240\u5728\u3002\u5728\u65B9\u5242\u5B66\u65B9\u9762\uFF0C\u300A\u4F24\u5BD2\u6742\u75C5\u8BBA\u300B\u4E5F\u505A\u51FA\u4E86\u5DE8\u5927\u8D21\u732E\uFF0C\u521B\u9020\u4E86\u5F88\u591A\u5242\u578B\uFF0C\u8BB0\u8F7D\u4E86\u5927\u91CF\u6709\u6548\u7684\u65B9\u5242\u3002\u5176\u6240\u786E\u7ACB\u7684\u516D\u7ECF\u8FA8\u8BC1\u7684\u6CBB\u7597\u539F\u5219\uFF0C\u53D7\u5230\u5386\u4EE3\u533B\u5B66\u5BB6\u7684\u63A8\u5D07\u3002\u8FD9\u662F\u4E2D\u56FD\u7B2C\u4E00\u90E8\u4ECE\u7406\u8BBA\u5230\u5B9E\u8DF5\u3001\u786E\u7ACB\u8FA8\u8BC1\u8BBA\u6CBB\u6CD5\u5219\u7684\u533B\u5B66\u4E13\u8457\uFF0C\u662F\u4E2D\u56FD\u533B\u5B66\u53F2\u4E0A\u5F71\u54CD\u6700\u5927\u7684\u8457\u4F5C\u4E4B\u4E00\uFF0C\u662F\u540E\u5B66\u8005\u7814\u4E60\u4E2D\u533B\u5FC5\u5907\u7684\u7ECF\u5178\u8457\u4F5C\uFF0C\u5E7F\u6CDB\u53D7\u5230\u533B\u5B66\u751F\u548C\u4E34\u5E8A\u5927\u592B\u7684\u91CD\u89C6\u3002",
  xiangchong: "\u5411\u5BA0\uFF08\uFF1F\uFF5E240\u5E74\uFF09\uFF0C\u5DE6\u5C06\u519B\u5411\u6717\u4E4B\u4F84\uFF0C\u8700\u6C49\u91CD\u8981\u5C06\u9886\u3002\u5177\u6709\u8C26\u548C\u516C\u5141\u7684\u6027\u683C\u54C1\u884C\uFF0C\u5BF9\u519B\u4E8B\u901A\u6653\u7545\u8FBE\uFF0C\u88AB\u6C49\u662D\u70C8\u5E1D\u5218\u5907\u79F0\u8D5E\u3002\u5218\u5907\u65F6\uFF0C\u5386\u4EFB\u7259\u95E8\u5C06\uFF08\u7C7B\u4F3C\u4E8E\u4E3B\u5C06\u5E10\u4E0B\u7684\u504F\u5C06\uFF09\uFF0C\u8BF8\u845B\u4EAE\u5317\u4F10\u65F6\uFF0C\u4EE5\u5411\u5BA0\u4E3A\u4E2D\u9886\u519B\uFF0C\u5C01\u90FD\u4EAD\u4FAF\u3002\u8BF8\u845B\u4EAE\u5317\u884C\u6C49\u4E2D\u524D\uFF0C\u7279\u610F\u5728\u300A\u51FA\u5E08\u8868\u300B\u4E2D\u5411\u5218\u7985\u63A8\u8350\u5411\u5BA0\u3002\u5EF6\u7199\u4E09\u5E74\uFF08\u516C\u5143240\u5E74\uFF09\uFF0C\u5357\u5F81\u6C49\u5609\uFF08\u4ECA\u56DB\u5DDD\u7701\u96C5\u5B89\u5E02\uFF09\u86EE\u5937\u65F6\uFF0C\u9047\u5BB3\uFF0C\u5C38\u4F53\u88AB\u5176\u90E8\u4E0B\u593A\u56DE\uFF0C\u9001\u56DE\u6210\u90FD\u5B89\u846C\u3002",
  caizhenji: "\u8521\u8D1E\u59EC\uFF0C\u751F\u5352\u5E74\u4E0D\u8BE6\uFF0C\u6C49\u672B\u5927\u5112\u8521\u9095\u4E4B\u5973\u3002\u5176\u7236\u8521\u9095\u7CBE\u4E8E\u5929\u6587\u6570\u7406\uFF0C\u5999\u89E3\u97F3\u5F8B\uFF0C\u662F\u66F9\u64CD\u7684\u631A\u53CB\u548C\u8001\u5E08\u3002\u751F\u5728\u4E66\u9999\u95E8\u7B2C\u7684\u5BB6\u5EAD\u7684\u8521\u8D1E\u59EC\uFF0C\u81EA\u5C0F\u8033\u6FE1\u76EE\u67D3\uFF0C\u7CBE\u901A\u4E66\u6CD5\u4E0E\u97F3\u5F8B\u3002\u540E\u6765\uFF0C\u5176\u7236\u4E3A\u907F\u5BA6\u7AD6\u8FEB\u5BB3\uFF0C\u4FBF\u968F\u7236\u4EB2\u6765\u6CF0\u5C71\u4F9D\u4ED8\u7F8A\u885C\u4E00\u65CF\uFF0C\u5728\u7F8A\u885C\u7684\u5143\u914D\u5B54\u6C0F\u6B7B\u540E\uFF0C\u4FBF\u5728\u7236\u4EB2\u7684\u505A\u4E3B\u4E0B\u4E0E\u4E4B\u6210\u4EB2\u3002\u592B\u59BB\u4E8C\u4EBA\u5A5A\u540E\u751F\u6709\u4E24\u5B50\u4E00\u5973\uFF1A\u7F8A\u627F\u3001\u7F8A\u5FBD\u745C\u3001\u7F8A\u795C\u3002\u5728\u4E0E\u7F8A\u885C\u6210\u4EB2\u4E4B\u524D\uFF0C\u7F8A\u885C\u548C\u5B54\u6C0F\u751F\u6709\u4E00\u5B50\u7F8A\u53D1\u3002\u540E\u6765\u7F8A\u53D1\u3001\u7F8A\u627F\u540C\u65F6\u751F\u75C5\uFF0C\u8521\u8D1E\u59EC\u77E5\u9053\u4E0D\u80FD\u4E24\u5168\uFF0C\u5C31\u4E13\u5FC3\u7167\u987E\u7F8A\u53D1\uFF0C\u6700\u540E\u7F8A\u53D1\u75CA\u6108\uFF0C\u7F8A\u627F\u75C5\u6B7B\u3002",
  zhouchu: "\u5468\u5904\uFF08236\u2014297\u5E74\uFF09\uFF0C\u5B57\u5B50\u9690\uFF0C\u5434\u90E1\u9633\u7FA1\uFF08\u4ECA\u6C5F\u82CF\u5B9C\u5174\uFF09\u4EBA\u3002\u897F\u664B\u5927\u81E3\u3001\u5C06\u9886\uFF0C\u4E1C\u5434\u9131\u9633\u592A\u5B88\u5468\u9C82\u4E4B\u5B50\u3002\u5C11\u65F6\u7EB5\u60C5\u8086\u6B32\uFF0C\u4E3A\u7978\u4E61\u91CC\u3002\u540E\u6765\u6539\u8FC7\u81EA\u65B0\uFF0C\u62DC\u8BBF\u540D\u4EBA\u9646\u673A\u548C\u9646\u4E91\uFF0C\u6D6A\u5B50\u56DE\u5934\uFF0C\u53D1\u594B\u8BFB\u4E66\uFF0C\u7559\u4E0B\u201C\u5468\u5904\u9664\u4E09\u5BB3\u201D\u7684\u4F20\u8BF4\uFF0C\u62DC\u4E1C\u89C2\u5DE6\u4E1E\uFF0C\u8FC1\u65E0\u96BE\u90FD\u7763\uFF0C\u529F\u4E1A\u80DC\u8FC7\u7236\u4EB2\u3002\u5434\u56FD\u706D\u4EA1\u540E\uFF0C\u51FA\u4ED5\u897F\u664B\uFF0C\u62DC\u65B0\u5E73\u592A\u5B88\uFF0C\u8F6C\u5E7F\u6C49\u592A\u5B88\uFF0C\u6CBB\u5883\u6709\u65B9\u3002\u5165\u4E3A\u6563\u9A91\u5E38\u4F8D\uFF0C\u8FC1\u5FA1\u53F2\u4E2D\u4E1E\uFF0C\u521A\u6B63\u4E0D\u963F\u3002\u5F97\u7F6A\u6881\u5B5D\u738B\u53F8\u9A6C\u809C\u3002\u5143\u5EB7\u4E03\u5E74\uFF0C\u51FA\u4EFB\u5EFA\u5A01\u5C06\u519B\uFF0C\u524D\u5F80\u5173\u4E2D\uFF0C\u8BA8\u4F10\u6C10\u7F8C\u9F50\u4E07\u5E74\u53DB\u4E71\uFF0C\u9047\u5BB3\u4E8E\u6C99\u573A\u3002\u8FFD\u8D60\u5E73\u897F\u5C06\u519B\uFF0C\u8C25\u53F7\u4E3A\u5B5D\u3002",
  wangfuzhaolei: "\u738B\u752B\uFF08\uFF1F\u2014222\u5E74\uFF09\uFF0C\u5B57\u56FD\u5C71\uFF0C\u5E7F\u6C49\u90EA\uFF08\u4ECA\u56DB\u5DDD\u4E09\u53F0\u53BF\uFF09\u4EBA\uFF0C\u4E09\u56FD\u65F6\u671F\u8700\u6C49\u91CD\u81E3\u3002\u5218\u748B\u65F6\uFF0C\u4E3A\u76CA\u5DDE\u4E66\u4F50\uFF0C\u4E4B\u540E\u5F52\u964D\u5218\u5907\uFF0C\u5148\u540E\u62C5\u4EFB\u7EF5\u7AF9\u4EE4\u3001\u8346\u5DDE\u8BAE\u66F9\u4ECE\u4E8B\uFF0C\u5E76\u5728\u5937\u9675\u4E4B\u6218\u4E2D\u9635\u4EA1\u3002\u5176\u5B50\u738B\u7950\uFF0C\u5B98\u81F3\u5C1A\u4E66\u53F3\u9009\u90CE\u3002\u8D75\u7D2F\uFF0C\u8700\u6C49\u5927\u5C06\u5173\u7FBD\u90E8\u4E0B\u90FD\u7763\u3002\u540E\u6765\u5434\u5C06\u5415\u8499\u88AD\u53D6\u8346\u5DDE\uFF0C\u8D75\u7D2F\u88AB\u5434\u5C06\u6F58\u748B\u7B49\u5728\u4E34\u6CAE\u64D2\u83B7\u3002",
  wangling: "\u738B\u51CC\uFF08172\u5E74\uFF5E251\u5E746\u670815\u65E5\uFF09\uFF0C\u5B57\u5F66\u4E91\uFF0C\u592A\u539F\u90E1\u7941\u53BF\uFF08\u4ECA\u5C71\u897F\u7701\u7941\u53BF\uFF09\u4EBA\uFF0C\u4E09\u56FD\u65F6\u671F\u66F9\u9B4F\u5C06\u9886\uFF0C\u4E1C\u6C49\u53F8\u5F92\u738B\u5141\u4E4B\u4F84\u3002\u738B\u51CC\u51FA\u8EAB\u592A\u539F\u738B\u6C0F\u7941\u53BF\u623F\u3002\u4E3E\u5B5D\u5EC9\u51FA\u8EAB\uFF0C\u6388\u53D1\u5E72\u53BF\u4EE4\uFF0C\u8FC1\u4E2D\u5C71\u592A\u5B88\u3002\u9887\u6709\u653F\u7EE9\uFF0C\u8FC1\u53F8\u7A7A\uFF08\u66F9\u64CD\uFF09\u63BE\u5C5E\u3002\u9B4F\u6587\u5E1D\u66F9\u4E15\u5373\u4F4D\uFF0C\u62DC\u6563\u9A91\u5E38\u4F8D\u3001\u5156\u5DDE\u523A\u53F2\u3002\u53C2\u52A0\u6D1E\u53E3\u4E4B\u6218\uFF0C\u8DDF\u4ECE\u5F20\u8FBD\u51FB\u8D25\u5434\u5C06\u5415\u8303\uFF0C\u52A0\u53F7\u5EFA\u6B66\u5C06\u519B\uFF0C\u5C01\u5B9C\u57CE\u4EAD\u4FAF\u3002\u592A\u548C\u4E8C\u5E74\uFF08228\u5E74\uFF09\uFF0C\u738B\u51CC\u53C2\u4E0E\u77F3\u4EAD\u4E4B\u6218\uFF0C\u8DDF\u4ECE\u66F9\u4F11\u5F81\u4F10\u4E1C\u5434\uFF0C\u529B\u633D\u72C2\u6F9C\uFF0C\u5386\u4EFB\u626C\u8C6B\u4E8C\u5DDE\u523A\u53F2\uFF0C\u6CBB\u5883\u6709\u65B9\u3002\u9F50\u738B\u66F9\u82B3\u7EE7\u4F4D\uFF0C\u62DC\u5F81\u4E1C\u5C06\u519B\uFF0C\u8054\u5408\u5B59\u793C\u51FB\u8D25\u5434\u5C06\u5168\u742E\uFF0C\u8FDB\u5C01\u5357\u4E61\u4FAF\uFF0C\u6388\u8F66\u9A91\u5C06\u519B\u3001\u4EEA\u540C\u4E09\u53F8\uFF0C\u6B63\u59CB\u4E5D\u5E74\uFF08248\u5E74\uFF09\uFF0C\u4EE3\u9AD8\u67D4\u4E3A\u53F8\u7A7A\u3002\u5609\u5E73\u5143\u5E74\uFF08249\u5E74\uFF09\uFF0C\u4EE3\u848B\u6D4E\u4E3A\u592A\u5C09\u3002\u5609\u5E73\u4E09\u5E74\uFF08251\u5E74\uFF09\uFF0C\u4E0D\u6EE1\u592A\u5085\u53F8\u9A6C\u61FF\u4E13\u64C5\u671D\u653F\uFF0C\u8054\u5408\u5156\u5DDE\u523A\u53F2\u4EE4\u72D0\u611A\u8C0B\u7ACB\u695A\u738B\u66F9\u5F6A\u4E3A\u5E1D\uFF0C\u4E8B\u6CC4\u81EA\u5C3D\uFF0C\u65F6\u5E74\u516B\u5341\u5C81\uFF0C\u5937\u706D\u4E09\u65CF\u3002",
  wujing: "\u5434\u666F\uFF0C\u672C\u5434\u90E1\u5434\u53BF\uFF08\u4ECA\u6C5F\u82CF\u82CF\u5DDE\uFF09\u4EBA\uFF0C\u540E\u8FC1\u5C45\u5434\u90E1\u94B1\u5858\uFF08\u4ECA\u6D59\u6C5F\u676D\u5DDE\uFF09\uFF0C\u5B59\u575A\u59BB\u5B50\u5434\u592B\u4EBA\uFF08\u6B66\u70C8\u7687\u540E\uFF09\u4E4B\u5F1F\uFF0C\u5B59\u7B56\u548C\u5B59\u6743\u7684\u8205\u8205\uFF0C\u4E1C\u6C49\u672B\u5E74\u5C06\u9886\u3002\u5434\u666F\u56E0\u8FFD\u968F\u5B59\u575A\u5F81\u4F10\u6709\u529F\uFF0C\u88AB\u4EFB\u547D\u4E3A\u9A91\u90FD\u5C09\u3002\u8881\u672F\u4E0A\u8868\u4E3E\u8350\u5434\u666F\u517C\u4EFB\u4E39\u6768\u592A\u5B88\uFF0C\u8BA8\u4F10\u524D\u4EFB\u592A\u5B88\u5468\u6615\uFF0C\u5360\u636E\u4E39\u6768\u3002\u540E\u906D\u626C\u5DDE\u523A\u53F2\u5218\u7E47\u903C\u8FEB\uFF0C\u518D\u5EA6\u4F9D\u9644\u8881\u672F\uFF0C\u8881\u672F\u4EFB\u7528\u4ED6\u4E3A\u7763\u519B\u4E2D\u90CE\u5C06\uFF0C\u4E0E\u5B59\u8D32\u5171\u540C\u8FDB\u51FB\u6A0A\u80FD\u7B49\u4EBA\u3002\u53C8\u5728\u79E3\u9675\u653B\u6253\u7B2E\u878D\u3001\u859B\u793C\u3002\u8881\u672F\u4E0E\u5218\u5907\u4E89\u593A\u5F90\u5DDE\u65F6\uFF0C\u4EFB\u5434\u666F\u4E3A\u5E7F\u9675\u592A\u5B88\u3002\u5EFA\u5B89\u4E8C\u5E74\uFF08197\u5E74\uFF09\uFF0C\u5434\u666F\u653E\u5F03\u5E7F\u9675\u4E1C\u5F52\u5B59\u7B56\uFF0C\u5B59\u7B56\u4EFB\u4ED6\u4E3A\u4E39\u6768\u592A\u5B88\u3002\u671D\u5EF7\u4F7F\u8005\u5434\u666F\u4E3A\u626C\u6B66\u5C06\u519B\uFF0C\u90E1\u5B88\u4E4B\u804C\u7167\u65E7\u3002\u5EFA\u5B89\u516B\u5E74\uFF08203\u5E74\uFF09\uFF0C\u5434\u666F\u6B7B\u4E8E\u4EFB\u4E0A\u3002",
  feiyi: "\u8D39\u794E\uFF08\uFF1F\uFF5E253\u5E742\u6708\uFF09\uFF0C\u5B57\u6587\u4F1F\uFF0C\u6C5F\u590F\u9133\u53BF\uFF08\u4ECA\u6CB3\u5357\u7701\u7F57\u5C71\u53BF\uFF09\u4EBA\uFF0C\u4E09\u56FD\u65F6\u671F\u8700\u6C49\u540D\u81E3\uFF0C\u4E0E\u8BF8\u845B\u4EAE\u3001\u848B\u742C\u3001\u8463\u5141\u5E76\u79F0\u4E3A\u8700\u6C49\u56DB\u76F8\u3002\u6DF1\u5F97\u8BF8\u845B\u4EAE\u5668\u91CD\uFF0C\u5C61\u6B21\u51FA\u4F7F\u4E1C\u5434\uFF0C\u5B59\u6743\u3001\u8BF8\u845B\u606A\u3001\u7F8A\u831E\u7B49\u4EBA\u4EE5\u8F9E\u950B\u5201\u96BE\uFF0C\u800C\u8D39\u794E\u636E\u7406\u4EE5\u7B54\uFF0C\u8F9E\u4E49\u517C\u5907\uFF0C\u59CB\u7EC8\u4E0D\u4E3A\u6240\u5C48\u3002\u5B59\u6743\u975E\u5E38\u60CA\u5F02\u4E8E\u4ED6\u7684\u624D\u80FD\uFF0C\u52A0\u4EE5\u793C\u9047\u3002\u5317\u4F10\u65F6\u4E3A\u4E2D\u62A4\u519B\uFF0C\u53C8\u8F6C\u4E3A\u53F8\u9A6C\u3002\u5F53\u65F6\u9B4F\u5EF6\u4E0E\u6768\u4EEA\u4E0D\u548C\uFF0C\u7ECF\u5E38\u4E89\u8BBA\uFF0C\u8D39\u794E\u5E38\u4E3A\u4E8C\u4EBA\u8C0F\u55BB\uFF0C\u4E24\u76F8\u5321\u62A4\uFF0C\u4EE5\u5C3D\u5176\u7528\u3002\u8BF8\u845B\u4EAE\u6B7B\u540E\uFF0C\u521D\u4E3A\u540E\u519B\u5E08\uFF0C\u518D\u4E3A\u5C1A\u4E66\u4EE4\uFF0C\u5B98\u81F3\u5927\u5C06\u519B\uFF0C\u5C01\u6210\u4E61\u4FAF\u3002\u8D39\u794E\u4E3B\u653F\u65F6\uFF0C\u4E0E\u59DC\u7EF4\u5317\u4F10\u7684\u4E3B\u5F20\u76F8\u5DE6\uFF0C\u6267\u884C\u4F11\u517B\u751F\u606F\u7684\u653F\u7B56\uFF0C\u4E3A\u8700\u6C49\u7684\u53D1\u5C55\u5C3D\u5FC3\u7AED\u529B\u3002\u8D39\u794E\u6027\u683C\u8C26\u606D\u771F\u8BDA\uFF0C\u9887\u4E3A\u5EC9\u6D01\uFF0C\u5BB6\u65E0\u4F59\u8D22\u3002\u540E\u4E3A\u9B4F\u964D\u5C06\u90ED\u5FAA\uFF08\u4E00\u4F5C\u90ED\u8129\uFF09\u884C\u523A\u8EAB\u6B7B\u3002\u846C\u4E8E\u4ECA\u5E7F\u5143\u5E02\u662D\u5316\u53E4\u57CE\u57CE\u897F\u3002",
  luotong: "\u9A86\u7EDF\uFF08193\u5E74\uFF0D228\u5E74\uFF09\uFF0C\u5B57\u516C\u7EEA\u3002\u4F1A\u7A3D\u90E1\u4E4C\u4F24\u53BF\uFF08\u4ECA\u6D59\u6C5F\u4E49\u4E4C\uFF09\u4EBA\u3002\u4E1C\u6C49\u672B\u5E74\u81F3\u4E09\u56FD\u65F6\u671F\u5434\u56FD\u5C06\u9886\u3001\u5B66\u8005\uFF0C\u9648\u56FD\u76F8\u9A86\u4FCA\u4E4B\u5B50\u3002\u9A86\u7EDF\u4E8C\u5341\u5C81\u65F6\u5DF2\u4EFB\u4E4C\u7A0B\u56FD\u76F8\uFF0C\u4EFB\u5185\u6709\u653F\u7EE9\uFF0C\u4F7F\u5F97\u56FD\u4E2D\u6C11\u6237\u8FC7\u4E07\u3002\u53C8\u8FC1\u4E3A\u529F\u66F9\uFF0C\u884C\u9A91\u90FD\u5C09\u3002\u66FE\u529D\u5B59\u6743\u5C0A\u8D24\u7EB3\u58EB\uFF0C\u7701\u5F79\u606F\u6C11\u3002\u540E\u51FA\u4EFB\u4E3A\u5EFA\u5FE0\u4E2D\u90CE\u5C06\u3002\u5C06\u519B\u51CC\u7EDF\u901D\u4E16\u540E\uFF0C\u7EDF\u9886\u5176\u90E8\u66F2\u3002\u56E0\u6218\u529F\u8FC1\u504F\u5C06\u519B\uFF0C\u5C01\u65B0\u9633\u4EAD\u4FAF\uFF0C\u4EFB\u6FE1\u987B\u7763\u3002\u9EC4\u6B66\u4E03\u5E74\uFF08228\u5E74\uFF09\uFF0C\u9A86\u7EDF\u53BB\u4E16\uFF0C\u5E74\u4EC5\u4E09\u5341\u516D\u5C81\u3002\u6709\u96C6\u5341\u5377\uFF0C\u4ECA\u5DF2\u4F5A\u3002"
};
const characterFilters = {};
const dynamicTranslates = {
  spzhenting(player, skill) {
    if (player.hasSkill("spjincui_delete")) {
      return "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u6216\u4F60\u653B\u51FB\u8303\u56F4\u5185\u7684\u89D2\u8272\u6210\u4E3A\u3010\u6740\u3011\u6216\u5EF6\u65F6\u9526\u56CA\u7684\u76EE\u6807\u65F6\uFF0C\u82E5\u4F60\u4E0D\u662F\u6B64\u724C\u7684\u4F7F\u7528\u8005\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u5F03\u7F6E\u4F7F\u7528\u8005\u7684\u4E00\u5F20\u624B\u724C\uFF1B\u2461\u6478\u4E00\u5F20\u724C\u3002";
    }
    return lib.translate[`${skill}_info`];
  }
};
const perfectPairs = {};
const voices = {
  "#yuli1": "\u9A6D\u5143\u59CB\u4E4B\u7528\uFF0C\u6267\u751F\u6740\u4E4B\u673A\uFF01",
  "#yuli2": "\u53F7\u4EE4\u96F7\u9706\uFF0C\u4E0A\u7167\u5929\u5FC3\uFF01",
  "#yuli3": "\u6297\u6211\u795E\u5A01\u8005\uFF0C\u4FF1\u4E3A\u9F51\u7C89\uFF01",
  "#yuli4": "\u4E07\u94A7\u6240\u538B\uFF0C\u518D\u65E0\u751F\u8FD8\uFF01",
  "#yuli5": "\u60CA\u9706\u4E5D\u6B9B\uFF0C\u953B\u6211\u795E\u9B42\uFF01",
  "#yuli6": "\u7384\u96F7\u6DEC\u950B\uFF0C\u783A\u6211\u795E\u5A01\uFF01",
  "#tingwei1": "\u5C14\u53EF\u518D\u95EE\u6C5D\u5FC3\uFF0C\u5C82\u6B32\u4E0E\u5929\u4E00\u6218\uFF1F",
  "#tingwei2": "\u671B\u6211\u8005\u60E7\u6016\uFF0C\u95FB\u6211\u8005\u609A\u9A87\uFF01",
  "#tingwei3": "\u96F7\u6555\u5DF2\u4F20\uFF0C\u4E09\u754C\u96BE\u9003\uFF01",
  "#tingwei4": "\u8DEA\u4E0B\uFF01\u8FCE\u63A5\u4F60\u7684\u795E\u7F5A\uFF01",
  "#jimie1": "\u4E07\u7269\u91CD\u5F52\u4E8E\u5BC2\uFF0C\u5929\u5730\u552F\u9882\u6211\u540D\uFF01",
  "#jimie2": "\u8D50\u4E07\u7269\u5BC2\u7136\uFF0C\u8D50\u4E07\u754C\u7EC8\u706D\uFF01",
  "#jimie3": "\u6B64\u4E16\u7EC8\u672B\u4E4B\u65F6\uFF0C\u6211\u5C06\u518D\u5EA6\u7167\u4E34\uFF01",
  "#jimie4": "\u6211\u4E43\u4E07\u6CD5\u4E4B\u6CD5\uFF0C\u622E\u795E\u4E4B\u795E\uFF01",
  "#mb_shen_machao:die": "\u6211\u88C1\u4E07\u4E16\uFF0C\u4F55\u4EE5\u88C1\u6211\u2026\u2026",
  "#mbxinghun1": "\u4EF0\u89C2\u7D2B\u5FAE\u77E5\u5174\u66FF\uFF0C\u4FEF\u5BDF\u5C06\u661F\u7167\u94C1\u8863\u3002",
  "#mbxinghun2": "\u65E2\u6653\u4E5D\u661F\u6240\u5411\uFF0C\u50B2\u7834\u4E07\u96BE\u72EC\u524D\u3002",
  "#mbtiantao1": "\u4EE5\u6B64\u5929\u7A79\u4E4B\u6C34\uFF0C\u6DA4\u7455\u8361\u79FD\u3002",
  "#mbtiantao2": "\u5FC3\u6000\u6D4A\u6076\u4E4B\u5F92\uFF0C\u5C82\u80FD\u6210\u795E\u96E8\u4E4B\u6E05\uFF1F",
  "#mbshenpei1": "\u96C4\u5C71\u5CFB\u58D1\u7EC8\u8E0F\u8FC7\uFF0C\u987B\u4FE1\u5BD2\u8FC7\u603B\u662F\u6625\u3002",
  "#mbshenpei2": "\u4E16\u6709\u4E91\u9713\u4E4B\u671B\uFF0C\u7EF4\u5FC5\u501F\u5929\u9988\u4E4B\uFF01",
  "#mbhuitian1": "\u80F8\u6000\u8D64\u4E49\uFF0C\u6562\u95EE\u82CD\u5929\u4E89\u547D\u6570\uFF01",
  "#mbhuitian2": "\u4F46\u51ED\u5929\u6570\uFF0C\u504F\u7ACB\u8179\u5730\u9006\u4E7E\u5764\uFF01",
  "#mbhuitian3": "\u4F55\u59A8\u540E\u4EBA\u8BC4\u8BF4\uFF0C\u7EF4\u81EA\u65E0\u6127\u82CD\u751F\u3002",
  "#mbhuitian4": "\u5C71\u6CB3\u4F9D\u5728\uFF0C\u78A7\u8840\u957F\u6D41\uFF01",
  "#mb_shen_jiangwei:die": "\u8EAB\u9668\u4F55\u59A8\u4F5C\u661F\u6597\uFF0C\u4E0E\u65E5\u540C\u5929\u536B\u4E5D\u5DDE\u3002",
  "#dingzhou1": "\u4ECA\u8083\u4EB2\u5F80\uFF0C\u4E3B\u516C\u4F55\u6101\u4E0D\u5B9A\uFF01",
  "#dingzhou2": "\u8083\u4E4B\u6240\u81F3\uFF0C\u4E07\u4E8B\u7686\u5E73\uFF01",
  "#tamo1": "\u5929\u4E0B\u5206\u5D29\uFF0C\u4E71\u4E4B\u5DF2\u6781\uFF0C\u8083\u7AED\u6D45\u667A\uFF0C\u7A83\u4E3A\u541B\u8BA1\u3002",
  "#tamo2": "\u5929\u4E0B\u6613\u4E3B\uFF0C\u5DF2\u4E3A\u5927\u52BF\uFF0C\u541B\u5F53\u636E\u6B64\uFF0C\u4EE5\u5F85\u5176\u65F6\u3002",
  "#zhimeng1": "\u8C6B\u5DDE\u4F55\u56FE\u8FDC\u7A9C\uFF0C\u800C\u4E0D\u6295\u543E\u96C4\u7565\u4E4B\u4E3B\u4E4E\uFF1F",
  "#zhimeng2": "\u543E\u4E3B\u82F1\u660E\u795E\u6B66\uFF0C\u66F9\u4F17\u867D\u767E\u4E07\u4EA6\u65E0\u6240\u60E7\uFF01",
  "#shen_lusu:die": "\u5E38\u8BA1\u5C0F\u5229\uFF0C\u4F55\u6210\u5927\u5C40\u2026\u2026",
  "#wuling1": "\u543E\u521B\u4E94\u79BD\u4E4B\u620F\uFF0C\u541B\u53EF\u4F5C\u4EE5\u9664\u75BE\u3002",
  "#wuling2": "\u6B32\u89E3\u4E07\u822C\u82E6\uFF0C\u9A71\u8EAB\u4EFF\u4E94\u7075\u3002",
  "#youyi1": "\u6B64\u8EAB\u884C\u533B\uFF0C\u5FD7\u6D4E\u4E07\u5343\u767E\u59D3\u3002",
  "#youyi2": "\u666E\u6D4E\u4F17\u751F\uFF0C\u6C38\u514D\u75BE\u60A3\u4E4B\u82E6\u3002",
  "#shen_huatuo:die": "\u4EBA\u95F4\u8BF8\u75BE\u672A\u89E3\uFF0C\u8001\u592B\u600E\u5165\u8F6E\u56DE\u2026\u2026",
  "#yingba1": "\u4ECE\u6211\u8005\u53EF\u514D\uFF0C\u62D2\u6211\u8005\u96BE\u5BB9\uFF01",
  "#yingba2": "\u5367\u69BB\u4E4B\u4FA7\uFF0C\u5C82\u5BB9\u4ED6\u4EBA\u9F3E\u7761\uFF01",
  "#scfuhai1": "\u7FFB\u6C5F\u590D\u8E48\u6D77\uFF0C\u516D\u5408\u5B9A\u4E7E\u5764\uFF01",
  "#scfuhai2": "\u529B\u653B\u5E73\u6C5F\u4E1C\uFF0C\u5A01\u540D\u626C\u5929\u4E0B\uFF01",
  "#pinghe1": "\u4E0D\u8FC7\u80C6\u5C0F\u9F20\u8F88\uFF0C\u543E\u7B49\u6709\u4F55\u60E7\u54C9\uFF01",
  "#pinghe2": "\u53EA\u53EF\u5F97\u80DC\u800C\u8FD4\uFF0C\u5C82\u80FD\u8D25\u6218\u800C\u5F52\uFF01",
  "#shen_sunce:die": "\u65E0\u803B\u5C0F\u4EBA\uFF01\u7ADF\u6562\u6697\u7B97\u4E8E\u6211\u2026\u2026",
  "#tianzuo1": "\u6B64\u65F6\u8FDB\u4E4B\u591A\u5F0A\uFF0C\u5B88\u4E4B\u591A\u5229\uFF0C\u613F\u4E3B\u516C\u719F\u8651\u3002",
  "#tianzuo2": "\u4E3B\u516C\u82E5\u4E0D\u65F6\u5B9A\uFF0C\u5F85\u56DB\u65B9\u751F\u5FC3\uFF0C\u5219\u65E0\u53CA\u77E3\u3002",
  "#lingce1": "\u7ECD\u58EB\u5352\u867D\u4F17\uFF0C\u5176\u5B9E\u96BE\u7528\uFF0C\u5FC5\u65E0\u4E3A\u4E5F\u3002",
  "#lingce2": "\u8881\u519B\u4E0D\u8FC7\u4E00\u76D8\u7802\u783E\uFF0C\u4E3B\u516C\u7528\u5947\u5219\u6563\u3002",
  "#dinghan1": "\u6740\u8EAB\u6709\u5730\uFF0C\u62A5\u56FD\u6709\u65F6\u3002",
  "#dinghan2": "\u76CA\u56FD\u4E4B\u4E8B\uFF0C\u867D\u6B7B\u5F17\u907F\u3002",
  "#shen_xunyu:die": "\u5B81\u9E23\u800C\u6B7B\uFF0C\u4E0D\u9ED8\u800C\u751F\u2026\u2026",
  "#dulie1": "\u7D20\u6765\u8A00\u51FA\u5FC5\u8DF5\uFF0C\u6210\u543E\u4FE1\u4E49\u662D\u5F70\uFF01",
  "#dulie2": "\u5C0F\u4FE1\u5982\u82E5\u4E0D\u6210\uFF0C\u5927\u4FE1\u5C06\u4EE5\u4F55\u7ACB\uFF1F",
  "#tspowei1": "\u5F13\u9A6C\u9A91\u5C04\u6D12\u70ED\u8840\uFF0C\u7A81\u7834\u91CD\u56F4\u663E\u82F1\u8C6A\uFF01",
  "#tspowei2": "\u654C\u519B\u5C1A\u72B9\u4E25\u9632\uFF0C\u6709\u5F85\u660E\u65E5\u518D\u770B\uFF01",
  "#tspowei3": "\u541B\u4E14\u57CE\u4E2D\u7B49\u5019\uFF0C\u5F85\u543E\u63A2\u654C\u865A\u5B9E\u3002",
  "#shenzhu1": "\u529B\u5F15\u5F3A\u5F13\u767E\u65A4\uFF0C\u77E2\u9664\u8D2F\u624B\u8457\u68FC\uFF01",
  "#shenzhu2": "\u7BAD\u65E2\u5DF2\u5728\u5F26\u4E0A\uFF0C\u543E\u53C8\u5C82\u80FD\u4E0D\u53D1\uFF01",
  "#shen_taishici:die": "\u9B42\u5F52\u2026\u2026\u5929\u5730\u2026\u2026",
  "#shuishi1": "\u806A\u4EE5\u77E5\u8FDC\uFF0C\u660E\u4EE5\u5BDF\u5FAE\u3002",
  "#shuishi2": "\u89C1\u5FAE\u77E5\u8457\uFF0C\u8BC6\u4EBA\u5FC3\u5FD7\u3002",
  "#stianyi1": "\u5929\u547D\u9761\u5E38\uFF0C\u60DF\u5FB7\u662F\u8F85\u3002",
  "#stianyi2": "\u53EF\u6210\u543E\u5FD7\u8005\uFF0C\u5FC5\u6B64\u4EBA\u4E5F\uFF01",
  "#sghuishi1": "\u4E27\u5BB6\u4E4B\u72AC\uFF0C\u4E3B\u516C\u5B9E\u4E0D\u8DB3\u8651\u4E5F\u3002",
  "#sghuishi2": "\u65F6\u52BF\u517C\u5907\uFF0C\u4E3B\u516C\u590D\u6709\u4F55\u5FE7\uFF1F",
  "#zuoxing1": "\u4EE5\u806A\u8651\u96BE\uFF0C\u6089\u54A8\u4E8E\u4E0A\u3002",
  "#zuoxing2": "\u8EAB\u8BA1\u56FD\u8C0B\uFF0C\u4E0D\u53EF\u4E24\u9042\u3002",
  "#zuoxing3": "\u5949\u5B5D\u4E0D\u624D\uFF0C\u613F\u732E\u52E4\u5FC3\u3002",
  "#shen_guojia:die": "\u53EF\u53F9\u6862\u5E72\u547D\u4E5F\u8FC2\u2026\u2026",
  "#duanbi1": "\u6536\u7F34\u6545\u5E01\uFF0C\u4EE5\u65E7\u94F8\u65B0\uFF0C\u4F7F\u6C11\u6709\u4F59\u8D22\u3002",
  "#duanbi2": "\u4ECA\uFF0C\u82E5\u80FD\u7EDF\u4E00\u8700\u5730\u5E01\u5236\uFF0C\u5219\u5229\u5728\u5343\u79CB\u3002",
  "#tongduo1": "\u8F8E\u91CD\u8C03\u62E8\uFF0C\u4E43\u56FD\u4E4B\u8981\u52A1\uFF0C\u5C82\u53EF\u513F\u620F\uFF01",
  "#tongduo2": "\u5E9C\u5E93\u5145\u76C8\uFF0C\u6C11\u6709\u4F59\u8D22\uFF0C\u4E3B\u516C\u5E08\u51FA\u6709\u540D\u77E3\u3002",
  "#liuba:die": "\u5B54\u660E\uFF0C\u5927\u6C49\u7684\u91CD\u62C5\uFF0C\u5C31\u5168\u7CFB\u4E8E\u4F60\u4E00\u4EBA\u4E4B\u8EAB\u4E86\u2026\u2026",
  "#yangjie1": "\u5168\u519B\u5F7B\u56F4\uFF0C\u5F85\u5176\u51FA\u57CE\u8FCE\u654C\uFF0C\u518D\u653B\u654C\u81EA\u6563\u77E3\uFF01",
  "#yangjie2": "\u4F6F\u89E3\u654C\u56F4\uFF0C\u800C\u540E\u57CE\u5916\u51FB\u4E4B\uFF0C\u6B64\u4E3A\u6613\u7834\u4E4B\u9053\uFF01",
  "#zjjuxiang1": "\u4ECA\u975E\u79E6\u9879\u4E4B\u9645\uFF0C\u5982\u82E5\u53D7\u4E4B\uFF0C\u5F92\u589E\u9006\u610F\uFF01",
  "#zjjuxiang2": "\u5175\u6709\u5F62\u540C\u800C\u52BF\u5F02\u8005\uFF0C\u6B64\u6B21\u4E5E\u964D\u65AD\u4E0D\u53EF\u53D7\uFF01",
  "#houfeng1": "\u4EA4\u6C5D\u7EDF\u9886\uFF0C\u52FF\u8D1F\u6211\u671B\uFF01",
  "#houfeng2": "\u6709\u529F\u81EA\u5F53\u884C\u8D4F\uFF0C\u6765\u4EBA\u5448\u4E0A\uFF01",
  "#houfeng3": "\u53C9\u51FA\u53BB\uFF01\u7F5A\u5176\u4E8C\u5341\u519B\u6756\uFF01",
  "#sp_zhujun:die": "\u90ED\u6C5C\u5C0F\u7AD6\uFF01\u6C14\u715E\u6211\u4E5F\uFF01\u55EF\u2026\u2026",
  "#spzhengjun1": "\u4F17\u5C06\u5E73\u65E5\u968F\u5FC3\uFF0C\u6218\u5219\u52A1\u5C3D\u6B7B\u529B\uFF01",
  "#spzhengjun2": "\u6C5D\u7B49\u4E0D\u6000\u4F59\u529B\uFF0C\u7686\u6709\u5E73\u8D3C\u4E4B\u529F\uFF01",
  "#spzhengjun3": "\u4EC1\u6055\u4E4B\u9053\uFF0C\u7EC8\u975E\u6CBB\u519B\u826F\u7B56\uFF01",
  "#spshiji1": "\u4E71\u6C11\u6840\u9006\uFF0C\u975E\u5A01\u4E0D\u670D\uFF01",
  "#spshiji2": "\u6B32\u5B9A\u9EC4\u5DFE\uFF0C\u5FC5\u8D56\u5175\u9769\u4E4B\u5229\uFF01",
  "#sptaoluan1": "\u654C\u519B\u4F9D\u8349\u7ED3\u8425\uFF0C\u6B63\u72AF\u5175\u5BB6\u5927\u5FCC\uFF01",
  "#sptaoluan2": "\u5175\u6CD5\u6240\u4E91\u706B\u653B\u4E4B\u8BA1\uFF0C\u6B63\u5408\u6B64\u65F6\u4E4B\u52BF\uFF01",
  "#sp_huangfusong:die": "\u529B\u6709\u6240\u80FD\uFF0C\u81E3\u5FC5\u4E3A\u4E5F\u2026\u2026",
  "#spdiaodu1": "\u5175\u7532\u7EDF\u4E00\u5206\u914D\uFF0C\u4E0D\u53EF\u79C1\u81EA\u6613\u4E4B\uFF01",
  "#spdiaodu2": "\u5175\u5668\u8C03\u5EA6\u5DF2\u5B9A\uFF0C\u5FE4\u8005\u519B\u6CD5\u4ECE\u4E8B\uFF01",
  "#spdiancai1": "\u56FD\u65E0\u4E5D\u5E74\u4E4B\u84C4\uFF0C\u4E3A\u653F\u5B89\u6562\u5962\u9761\uFF01",
  "#spdiancai2": "\u4E0A\u4E0B\u5C1A\u4FED\u6212\u5962\uFF0C\u4EE5\u8DB3\u5929\u4E0B\u4E4B\u7528\uFF01",
  "#spyanji1": "\u6599\u8986\u4E4B\u65E5\u5DF2\u5230\uFF0C\u5E10\u7C3F\u901F\u901F\u5448\u6765\uFF01",
  "#spyanji2": "\u6240\u8BB0\u65E0\u6709\u7EB0\u6F0F\uFF0C\u4F59\u8D22\u5C1A\u53EF\u7EF4\u6301\uFF01",
  "#spyanji3": "\u5E10\u7C3F\u6536\u652F\u4E0D\u7B26\uFF0C\u4F55\u4EBA\u6562\u505A\u5047\u8D26\uFF01",
  "#sp_lvfan:die": "\u4ECA\u65E5\u671D\u4E8B\uFF0C\u53EF\u6709\u2026\u2026",
  "#spjianyi1": "\u4ECA\u867D\u5BCC\u8D35\uFF0C\u4EA6\u4E0D\u53EF\u6D6A\u8D39\u3002",
  "#spjianyi2": "\u7F29\u8863\u514B\u4FED\uFF0C\u624D\u662F\u5174\u5BB6\u4E4B\u9053\u3002",
  "#spshangyi1": "\u56FD\u58EB\uFF0C\u5F53\u4EE5\u4E49\u4E3A\u5148\uFF01",
  "#spshangyi2": "\u8C6A\u4FA0\u5C1A\u4E49\uFF0C\u4F55\u62D8\u4FD7\u793C\uFF01",
  "#sp_jiangqing:die": "\u594B\u654C\u62A4\u4E3B\uFF0C\u6210\u543E\u5FE0\u540D\u2026\u2026",
  "#spzhenting1": "\u653F\u4E3A\u5B89\u6C11\u4E4B\u672C\uFF0C\u4E0D\u4EE5\u4FEE\u9970\u4E3A\u5148\u3002",
  "#spzhenting2": "\u9547\u5916\u606F\u5185\uFF0C\u90A6\u5BB6\u5408\u4E00\uFF0C\u65B9\u582A\u793E\u7A37\u4E4B\u5668\u3002",
  "#spzhenting3": "\u800C\u4ECA\u5927\u5C40\u4E3A\u91CD\uFF0C\u8BF8\u541B\u4E14\u5171\u7B79\u8C0B\uFF01",
  "#spzhenting4": "\u543E\u4F46\u5728\u4E00\u65E5\uFF0C\u6C49\u5BA4\u7EDD\u65E0\u503E\u5371\uFF01",
  "#spjincui1": "\u4F10\u9B4F\u867D\u4FEF\u4EF0\u60DF\u8270\uFF0C\u81E3\u7518\u613F\u6548\u6B7B\u4E8E\u524D\uFF01",
  "#spjincui2": "\u81E3\u6562\u7AED\u80A1\u80B1\u4E4B\u529B\uFF0C\u8A93\u6B7B\u4E3A\u965B\u4E0B\u524D\u9A71\uFF01",
  "#spjincui3": "\u6C49\u5BA4\u5174\u8870\uFF0C\u53EA\u7CFB\u543E\u7B49\u4E4B\u8EAB\uFF01",
  "#spjincui4": "\u6B64\u6CD5\u82E5\u884C\uFF0C\u5927\u6C49\u751F\u673A\u53EF\u7EED\uFF01",
  "#sp_jiangwan:die": "\u81E3\u5373\u5C06\u4E00\u6B7B\uFF0C\u8F85\u56FD\u4E4B\u4E8B\u6587\u4F1F\u53EF\u7EE7\u2026\u2026",
  "#spdifei1": "\u79F0\u75C5\u4E0D\u89C1\uFF0C\u5F85\u5176\u81EA\u9732\u9A6C\u811A\u3002",
  "#spdifei2": "\u5B59\u6C0F\u4E4B\u8BFD\uFF0C\u4F24\u4E0D\u5230\u6211\u5206\u6BEB\u3002",
  "#spyanjiao1": "\u6B64\u7BC7\u672A\u8BB0\uFF0C\u4F1A\u513F\u4FBF\u4E0D\u53EF\u5B09\u620F\u3002",
  "#spyanjiao2": "\u6BCD\u4EB2\u867D\u4E25\uFF0C\u5374\u7686\u4E3A\u6C5D\u597D\u3002",
  "#sp_zhangchangpu:die": "\u949F\u6C0F\u95E8\u6963\uFF0C\u5F85\u6211\u513F\u5149\u8000\u2026\u2026",
  "#spyajun1": "\u541B\u5B50\u5982\u73E9\uFF0C\u7F28\u7EC2\u6709\u5BB9\uFF01",
  "#spyajun2": "\u4EC1\u58F0\u672A\u95FB\uFF0C\u5C82\u53EF\u5148\u8BA1\u540E\u5175\uFF01",
  "#spzundi1": "\u76D6\u95FB\u6625\u79CB\u4E4B\u4E49\uFF0C\u7ACB\u5B50\u81EA\u5F53\u7ACB\u957F\u3002",
  "#spzundi2": "\u4E94\u5B98\u5C06\u624D\u5FB7\u517C\u5907\uFF0C\u662F\u4EE5\u5B9C\u627F\u6B63\u7EDF\u3002",
  "#sp_cuiyan:die": "\u751F\u5F53\u5982\u541B\u5B50\uFF0C\u6B7B\u5F53\u8FFD\u7AF9\u5FB7\u2026\u2026",
  "#spxiangzhen1": "\u8C61\u5175\u4FBF\u53EF\u9000\u654C\uFF0C\u4F55\u52B3\u672C\u59D1\u5A18\u4EB2\u5F80\uFF1F",
  "#spxiangzhen2": "\u54FC\uFF01\u8C61\u9635\u6240\u81F3\uFF0C\u5C3D\u7686\u7EB7\u4E71\u4E4B\u5E08\u3002",
  "#spfangzong1": "\u4E00\u6218\u7ED3\u7F18\u96BE\u518D\u8BB8\uFF0C\u75DB\u4E3A\u5927\u4E49\u65A9\u6B64\u60C5\uFF01",
  "#spfangzong2": "\u5C06\u519B\u5904\u5904\u7559\u60C5\uFF0C\u5C0F\u5973\u82B3\u5FC3\u6697\u8BB8\u3002",
  "#spxizhan1": "\u54CE\u5440~\u6BCD\u4EB2\u653E\u5FC3\uFF0C\u9B18\u513F\u4E0D\u4F1A\u6363\u4E71\u7684\u3002",
  "#spxizhan2": "\u672C\u59D1\u5A18\u53EA\u662F\u620F\u800D\u4E00\u756A\uFF0C\u5C14\u7B49\u600E\u4E0B\u5982\u6B64\u91CD\u624B\uFF01",
  "#spxizhan3": "\u6218\u573A\u7EB5\u975E\u73A9\u4E50\u4E4B\u6240\uFF0C\u5C14\u7B49\u53C8\u80FD\u5948\u6211\u4F55\uFF1F",
  "#spxizhan4": "\u563B\u563B\uFF0C\u8FD9\u6837\u624D\u597D\u73A9\u561B\u3002",
  "#spxizhan5": "\u54FC\uFF01\u8BA9\u4F60\u77A7\u77A7\u672C\u59D1\u5A18\u7684\u5389\u5BB3\uFF01",
  "#sp_huaman:die": "\u6218\u4E8B\u5DF2\u5B9A\uFF0C\u543E\u613F\u7EC8\u4EA6\u5F97\u507F\u2026\u2026",
  "#spjungong1": "\u66F9\u519B\u8425\u5B88\uFF0C\u4E0D\u80FD\u91CE\u6218\uFF0C\u6B64\u4E43\u653B\u654C\u4E4B\u673A\uFF01",
  "#spjungong2": "\u82E5\u6B64\u8425\u653B\u4E4B\u4E0D\u4E0B\uFF0C\u89C8\u4F55\u989C\u9762\u89C1\u8881\u516C\uFF01",
  "#spdengli1": "\u7EB5\u5C14\u52C7\u51A0\u5929\u4E0B\uFF0C\u543E\u4EA6\u4E0D\u9000\u534A\u5206\uFF01",
  "#spdengli2": "\u865A\u540D\u4F55\u8DB3\u5938\u53E3\uFF0C\u8D25\u543E\u4F11\u5F97\u518D\u63D0\uFF01",
  "#sp_gaolan:die": "\u6EE1\u8179\u5FE0\u809D\uFF0C\u96BE\u62B5\u4E00\u53E5\u8C2E\u8A00\u2026\u2026\u5509\uFF01",
  "#zaoli1": "\u559C\u6012\u4E0D\u5F62\u4E8E\u8272\uFF0C\u8BC8\u4F2A\u8981\u660E\u4E4B\u5F92\u3002",
  "#zaoli2": "\u6447\u820C\u9F13\u5507\uFF0C\u7AD6\u5B50\u662F\u4E4B\u4E5F\uFF01",
  "#sunyi:die": "\u53DB\u6211\u8D3C\u5B50\uFF0C\u867D\u6B7B\u4EA6\u4E0D\u9976\u4E4B\u2026\u2026",
  "#yiyong1": "\u8FD9\u4E48\u7740\u6025\u56DE\u8425\uFF1F\u54FC\uFF01\u90A3\u6211\u5C31\u9001\u4F60\u4E00\u7A0B\uFF01",
  "#yiyong2": "\u4F60\u7684\u5175\u5668\uFF0C\u672C\u5927\u7237\u8FD8\u7ED9\u4F60\uFF01\u54C8\u54C8\u54C8\u54C8\uFF01",
  "#shanxie1": "\u5FEB\u5FEB\u53D6\u6211\u5175\u5668\uFF0C\u4E0E\u6211\u4E0A\u9635\u6740\u654C\uFF01",
  "#shanxie2": "\u54C8\u54C8\uFF01\u8FD8\u662F\u81EA\u5DF1\u7684\u5175\u5668\u7528\u7740\u8D81\u624B\uFF01",
  "#sp_wangshuang:die": "\u554A\uFF1F\u901F\u56DE\u4E3B\u8425\uFF01\u554A\uFF01",
  "#zhibian1": "\u4E24\u56FD\u5404\u589E\u5B88\u5C06\uFF0C\u7686\u4E8B\u52BF\u5B9C\u7136\uFF0C\u4F55\u8DB3\u76F8\u95EE\u3002",
  "#zhibian2": "\u56FA\u8FB9\u5927\u8BA1\uFF0C\u4E43\u7ACB\u56FD\u4E4B\u672C\uFF0C\u5C82\u6709\u4E0D\u8BBE\u4E4B\u7406\u3002",
  "#yuyan1": "\u6B63\u76F4\u6562\u8A00\uFF0C\u4E0D\u60E7\u5723\u6012\u3002",
  "#yuyan2": "\u5A01\u6B66\u4E0D\u80FD\u5C48\uFF0C\u65B9\u4E3A\u5927\u4E08\u592B\u3002",
  "#sp_zongyu:die": "\u6B64\u6B21\u51FA\u4F7F\uFF0C\u7EC8\u4E0D\u8D1F\u965B\u4E0B\u671F\u671B\u2026\u2026",
  "#qingjue1": "\u5175\u8005\uFF0C\u51F6\u5668\u4E5F\uFF0C\u5B9C\u4E0D\u5F97\u5DF2\u800C\u7528\u4E4B\u3002",
  "#qingjue2": "\u9F13\u4E4B\u4EE5\u9053\u5FB7\uFF0C\u5F81\u4E4B\u4EE5\u4EC1\u4E49\uFF0C\u624D\u53EF\u5F97\u767E\u59D3\u4E4B\u5FC3\u3002",
  "#fengjie1": "\u89C1\u8D24\u601D\u9F50\uFF0C\u5185\u81EA\u7701\u4E5F\u3002",
  "#fengjie2": "\u7ACB\u672C\u4E8E\u9053\uFF0C\u7F6E\u8EAB\u4E8E\u6B63\u3002",
  "#yuanhuan:die": "\u4E71\u4E16\u4E4B\u4E2D\uFF0C\u6709\u793C\u65E0\u7528\u554A\u2026\u2026",
  "#spyilie1": "\u54C8\u54C8\u54C8\u54C8\uFF01\u6765\u5427\uFF01",
  "#spyilie2": "\u54FC\uFF01\u90FD\u6765\u53D7\u6B7B\uFF01",
  "#spfenming1": "\u5408\u80A5\u4E00\u5F79\uFF0C\u543E\u7B49\u5FC5\u62FC\u6B7B\u6548\u529B\uFF01",
  "#spfenming2": "\u4E3B\u516C\u52FF\u5FE7\uFF0C\u5F85\u543E\u7B49\u4E0A\u524D\u4E00\u6218\uFF01",
  "#sp_chendong:die": "\u965B\u4E0B\u901F\u9000\uFF01",
  "#dbquedi1": "\u529B\u6467\u654C\u9635\uFF0C\u5982\u89C6\u5929\u5149\u7834\u4E91\uFF01",
  "#dbquedi2": "\u8BA9\u5C14\u7B49\u6709\u547D\u8FFD\uFF0C\u65E0\u547D\u56DE\uFF01",
  "#dbzhuifeng1": "\u7387\u519B\u51B2\u950B\uFF0C\u4E0D\u60E7\u5200\u67AA\u6240\u963B\uFF01",
  "#dbzhuifeng2": "\u767B\u950B\u5C65\u5203\uFF0C\u4F55\u59A8\u9A6C\u9769\u88F9\u5C38\uFF01",
  "#dbchongjian1": "\u5C14\u7B49\u826F\u5C06\uFF0C\u4E8E\u6211\u4E0D\u582A\u4E00\u51FB\uFF01",
  "#dbchongjian2": "\u6B64\u7B49\u6B8B\u5175\uFF0C\u7834\u4E4B\u4F55\u5176\u6613\u4E5F\uFF01",
  "#dbchoujue1": "\u8840\u6D77\u6DF1\u4EC7\uFF0C\u4FBF\u5728\u4ECA\u65E5\u6765\u62A5\uFF01",
  "#dbchoujue2": "\u53D6\u6C5D\u4E4B\u5934\uFF0C\u4EE5\u796D\u5148\u7236\uFF01",
  "#db_wenyang:die": "\u534A\u751F\u529F\u4E1A\uFF0C\u800C\u89C1\u7591\u4E8E\u4E00\u5BB6\u4E4B\u8A00\uFF0C\u5C82\u80FD\u65E0\u6028\uFF01",
  "#mingfa1": "\u660E\u65E5\u5373\u4E3A\u4EA4\u5175\u4E4B\u65F6\uFF0C\u671B\u5C14\u7B49\u65E9\u505A\u51C6\u5907\u3002",
  "#mingfa2": "\u543E\u884C\u660E\u4F10\u4E4B\u7B56\uFF0C\u4E0D\u4E3A\u63A9\u88AD\u4E4B\u8BA1\u3002",
  "#rongbei1": "\u6211\u519B\u867D\u4EE5\u5FB7\u611F\u6C11\uFF0C\u4EA6\u4E0D\u53EF\u5E9F\u5F1B\u6B66\u5907\u3002",
  "#rongbei2": "\u7F2E\u7532\u8BAD\u5352\uFF0C\u5E7F\u4E3A\u620E\u5907\uFF0C\u4E0D\u5931\u4F10\u5434\u4E4B\u673A\u3002",
  "#sp_yanghu:die": "\u6B64\u751F\u6240\u61BE\uFF0C\u552F\u672A\u514B\u4E1C\u5434\u4E5F\u2026\u2026",
  "#yizhu1": "\u8001\u592B\u6709\u4E8C\u5973\uFF0C\u89C6\u4E4B\u5982\u660E\u73E0\u3002",
  "#yizhu2": "\u5C06\u519B\u82E5\u5F97\u9047\u5C0F\u5973\uFF0C\u4E07\u671B\u62A4\u9001\u800C\u5F52\u3002",
  "#luanchou1": "\u613F\u6C5D\u6C38\u7ED3\u9E3E\u4FE6\uFF0C\u4EE5\u671F\u5171\u76DF\u9E33\u8776\u3002",
  "#luanchou2": "\u592B\u59BB\u76F8\u6FE1\u4EE5\u6CAB\uFF0C\u65B9\u53EF\u767E\u5E74\u5055\u8001\u3002",
  "#qiaogong:die": "\u4E3A\u7236\u6240\u5FF5\uFF0C\u4E3A\u6C5D\u4E8C\u4EBA\u554A\u2026\u2026",
  "#xiusheng1": "\u767E\u59D3\u5B89\u4E50\u8DB3\u77E3\uFF0C\u7A77\u5175\u9EE9\u6B66\u5B9E\u4E0D\u53EF\u53D6\u554A\u3002",
  "#xiusheng2": "\u5185\u4E71\u521D\u5B9A\uFF0C\u66F4\u5E94\u4F11\u517B\u751F\u606F\u3002",
  "#yinlang1": "\u76CA\u5DDE\u75B2\u655D\uFF0C\u8FD8\u671B\u8D24\u5144\u76F8\u52A9\u3002",
  "#yinlang2": "\u5185\u8BA8\u7C73\u8D3C\uFF0C\u5916\u62D2\u5F3A\u66F9\uFF0C\u748B\u65E0\u5B97\u5144\uFF0C\u4E07\u4E07\u4E0D\u53EF\u554A\u3002",
  "#huaibi1": "\u54CE\uFF01\u543E\u672C\u65E0\u7F6A\uFF0C\u6000\u74A7\u5176\u7F6A\u554A\u3002",
  "#huaibi2": "\u7CAE\u8349\u5C3D\u7686\u5728\u6B64\uFF0C\u5B97\u5144\u53EF\u81EA\u53D6\u4E4B\u3002",
  "#liuzhang:die": "\u5F15\u72FC\u5165\u5BA4\uFF0C\u566C\u8110\u83AB\u53CA\u554A\uFF01",
  "#gebo1": "\u63E1\u624B\u8A00\u548C\uFF0C\u6C38\u7F62\u5200\u5175\u3002",
  "#gebo2": "\u91CD\u5F52\u4E8E\u597D\uFF0C\u6452\u5F03\u524D\u4EC7\u3002",
  "#spsongshu1": "\u79F0\u7F8E\u8700\u653F\uFF0C\u795B\u5176\u7591\u8D30\u4E4B\u5FC3\u3002",
  "#spsongshu2": "\u8700\u5730\u541B\u660E\u6C11\u4E50\uFF0C\u5B9E\u4E43\u592A\u5E73\u4E4B\u6CBB\u3002",
  "#sp_zhangwen:die": "\u81EA\u62DB\u7F6A\u8C34\uFF0C\u8BDA\u53EF\u60B2\u759A\u2026\u2026",
  "#jishi1": "\u52E4\u6C42\u53E4\u8BAD\uFF0C\u5E38\u6000\u6D4E\u4EBA\u4E4B\u5FD7\u3002",
  "#jishi2": "\u535A\u91C7\u4F17\u65B9\uFF0C\u4E0D\u968F\u8D8B\u52BF\u4E4B\u5F92\u3002",
  "#liaoyi1": "\u9EBB\u9EC4\u4E4B\u6C64\uFF0C\u6216\u53EF\u7597\u4F24\u5BD2\u4E4B\u75AB\u3002",
  "#liaoyi2": "\u671B\u95FB\u95EE\u5207\uFF0C\u56E0\u75C5\u65BD\u6CBB\u3002",
  "#binglun1": "\u53D7\u75C5\u6709\u6DF1\u6D45\uFF0C\u4F7F\u836F\u6709\u91CD\u8F7B\u3002",
  "#binglun2": "\u4E09\u5206\u9700\u5916\u6CBB\uFF0C\u4E03\u5206\u9760\u5185\u517B\u3002",
  "#zhangzhongjing:die": "\u5F97\u4EBA\u4E0D\u4F20\uFF0C\u6050\u6210\u5760\u7EEA\u2026\u2026",
  "#boming1": "\u5148\u8F7D\u9644\u4ECE\uFF0C\u543E\u540E\u884C\u5373\u53EF\u3002",
  "#boming2": "\u8BF8\u4F4D\u901F\u901F\u4E0A\u8239\uFF0C\u9756\u968F\u540E\u4FBF\u81F3\u3002",
  "#ejian1": "\u4E3A\u653F\u8005\u5F53\u6C99\u6C70\u79FD\u6D4A\uFF0C\u663E\u62D4\u5E7D\u6EDE\uFF0C\u4EE5\u987A\u6C11\u5FC3\u3002",
  "#ejian2": "\u6B64\u6240\u8C13\u5BE1\u52A9\u4E4B\u81F3\uFF0C\u5929\u4E0B\u53DB\u4E4B\u77E3\u3002",
  "#sp_xujing:die": "\u543E\u2026\u2026\u5FC5\u79C9\u5FB7\u65E0\u6020\uFF0C\u4EE5\u79F0\u5E1D\u5FC3\u2026\u2026",
  "#yuanqing1": "\u6000\u747E\u745C\uFF0C\u63E1\u5170\u6842\uFF0C\u800C\u5FC3\u82E5\u82B7\u8431\u3002",
  "#yuanqing2": "\u5609\u8A00\u61FF\u884C\uFF0C\u5982\u6E0A\u4E4B\u6E05\uFF0C\u5982\u7389\u4E4B\u6D01\u3002",
  "#shuchen1": "\u965B\u4E0B\u5E94\u5148\u7559\u5FC3\u4E8E\u6CBB\u9053\uFF0C\u4EE5\u5F81\u4F10\u4E3A\u540E\u4E8B\u4E5F\u3002",
  "#shuchen2": "\u965B\u4E0B\u82E5\u4FEE\u6587\u5FB7\uFF0C\u5BDF\u6C11\u75BE\u82E6\uFF0C\u5219\u5929\u4E0B\u5E78\u751A\u3002",
  "#sp_huaxin:die": "\u4E3A\u8651\u56FD\u8BA1\uFF0C\u8EAB\u635F\u53EF\u77E3\u2026\u2026",
  "#guying1": "\u6211\u519B\u4E4B\u8425\uFF0C\u72B9\u5982\u78D0\u77F3\u4E4B\u56FA\uFF01",
  "#guying2": "\u6DF1\u58C1\u56FA\u5792\uFF0C\u654C\u519B\u83AB\u6562\u6765\u4FB5\uFF01",
  "#muzhen1": "\u884C\u9635\u548C\u7766\uFF0C\u65B9\u53EF\u4F18\u52A3\u5F97\u6240\u3002",
  "#muzhen2": "\u8BC6\u65F6\u8FBE\u52A1\uFF0C\u624D\u53EF\u4E0A\u548C\u4E0B\u7766\u3002",
  "#xiangchong:die": "\u86EE\u5937\u6000\u5F02\uFF0C\u6218\u4E71\u96BE\u5E73\u2026\u2026",
  "#sheyi1": "\u4E8C\u5B50\u4E0D\u53EF\u517C\u987E\uFF0C\u59BE\u8EAB\u552F\u4FDD\u5176\u4E00\u3002",
  "#sheyi2": "\u543E\u5B50\u867D\u5F03\u4EA6\u53EF\uFF0C\u524D\u9057\u4E07\u52FF\u6709\u5931\u3002",
  "#tianyin1": "\u629A\u7434\u4F53\u6E05\u5FC3\u8FDC\uFF0C\u65B9\u6210\u81EA\u7136\u4E4B\u8DA3\u3002",
  "#tianyin2": "\u5FC3\u6000\u96C5\u6B63\uFF0C\u5929\u97F3\u81EA\u5F97\u3002",
  "#caizhenji:die": "\u4E16\u8A89\u543E\u4E3A\u8D24\u59BB\uFF0C\u543E\u6127\u7EC8\u4E0D\u4E3A\u826F\u6BCD\u2026\u2026",
  "#splirang1": "\u4EBA\u4E4B\u6240\u81F3\uFF0C\u793C\u4E4B\u6240\u53CA\u3002",
  "#splirang2": "\u65BD\u4E4B\u4EE5\u793C\uFF0C\u8FD8\u4E4B\u4EE5\u5FB7\u3002",
  "#spmingshi1": "\u7EB5\u6709\u5F3A\u6743\u5728\u4FA7\uFF0C\u4EA6\u4E0D\u53EF\u5931\u543E\u98CE\u9AA8\u3002",
  "#spmingshi2": "\u9EDC\u90AA\u5D07\u6B63\uFF0C\u4F55\u60E7\u4E4B\u6709\uFF1F",
  "#sp_kongrong:die": "\u4E0D\u9075\u671D\u4EEA\uFF1F\u8BEC\u5BB3\u4E4B\u8BCD\u4E5F\uFF01",
  "#xianghai1": "\u5FEB\u5FEB\u95EA\u5F00\uFF0C\u4F24\u5230\u4F60\u4EEC\u53EF\u5C31\u4E0D\u597D\u4E86\uFF0C\u54C8\u54C8\u54C8\uFF01",
  "#xianghai2": "\u4F60\u81EA\u5DF1\u649E\u4E0A\u6765\u7684\uFF0C\u8FD9\u53EF\u602A\u4E0D\u5F97\u5C0F\u7237\u6211\uFF01",
  "#chuhai1": "\u6709\u6211\u5728\u6B64\uFF0C\u5B89\u6562\u4E3A\u5BB3\uFF1F\uFF01",
  "#chuhai2": "\u5C0F\u5C0F\u5B7D\u755C\uFF0C\u8FD8\u4E0D\u4F0F\u8BDB\uFF1F\uFF01",
  "#chuhai3": "\u6B64\u756A\u4E0D\u6210\uFF0C\u660E\u65E5\u518D\u6218\uFF01",
  "#zhouchu:die": "\u6539\u52B1\u81EA\u7825\uFF0C\u8A93\u9664\u4E09\u5BB3\u2026\u2026",
  "#xunyi1": "\u53E4\u6709\u6B7B\u6069\u4E4B\u58EB\uFF0C\u4ECA\u6709\u6B89\u4E49\u4E4B\u4EBA\uFF01",
  "#xunyi2": "\u820D\u8EAB\u6B89\u4E49\uFF0C\u4E3A\u541B\u6548\u6B7B\uFF01",
  "#wangfuzhaolei:die": "\u8A93\u6B7B\u2026\u2026\u8FFD\u968F\u5C06\u519B\u5DE6\u53F3\uFF01",
  "#xingqi1": "\u53F8\u9A6C\u6C0F\u867D\u6743\u5C0A\u52BF\u91CD\uFF0C\u543E\u7B49\u5F90\u56FE\u4EA6\u65E0\u4E0D\u53EF\uFF01",
  "#xingqi2": "\u5148\u8C0B\u540E\u4E8B\u8005\u660C\uFF0C\u5148\u4E8B\u540E\u8C0B\u8005\u4EA1\uFF01",
  "#zifu1": "\u6709\u5FC3\u65E0\u529B\uFF0C\u8BF7\u7F6A\u613F\u964D\u3002",
  "#zifu2": "\u8206\u6987\u81EA\u7F1A\uFF0C\u53EA\u6C42\u592A\u5085\u5F00\u6069\uFF01",
  "#mibei1": "\u5BC6\u4E3A\u4E4B\u5907\uFF0C\u4E0D\u53EF\u6709\u5931\u3002",
  "#mibei2": "\u4E8B\u4EE5\u5BC6\u6210\uFF0C\u8BED\u4EE5\u6CC4\u8D25\uFF01",
  "#wangling:die": "\u4E00\u751F\u5C3D\u5FE0\u4E8B\u9B4F\uFF0C\u4E0D\u6599\u4ECA\u65E5\u665A\u8282\u5C3D\u6BC1\u554A\uFF01",
  "#heji1": "\u4F60\u6211\u5408\u52BF\u800C\u51FB\u4E4B\uFF0C\u533A\u533A\u8D3C\u5BC7\u5C82\u4F1A\u8D39\u529B\uFF1F",
  "#heji2": "\u4F2F\u7B26\uFF01\u4ECA\u65E5\u4E4B\u6218\uFF0C\u52A1\u5FC5\u5168\u529B\u653B\u4E4B\uFF01",
  "#liubing1": "\u5C14\u7B49\u6D41\u5BC7\uFF0C\u4EA6\u53EF\u5C55\u543E\u519B\u4E4B\u52C7\u3002",
  "#liubing2": "\u6D41\u5BC7\u4E0D\u582A\u5927\u7528\uFF0C\u52E4\u52A0\u64CD\u7EC3\u53EF\u4E3A\u7CBE\u5175\u3002",
  "#wujing:die": "\u8D3C\u5BC7\u672A\u9664\uFF0C\u5948\u4F55\u543E\u8EAB\u5148\u4E27\u2026\u2026",
  "#xinguixiu1": "\u8EAB\u9677\u7EDD\u5883\uFF0C\u4EA6\u987B\u79C9\u7AEF\u5E84\u4E4B\u59FF\u3002",
  "#xinguixiu2": "\u7EB5\u543E\u8EAB\u7F79\u4E71\uFF0C\u7109\u80FD\u96B3\u8282\u8D25\u540D\u3002",
  "#qingyu1": "\u5927\u5BB6\u4E4B\u97F5\uFF0C\u4E0D\u53EF\u5931\u4E4B\u3002",
  "#qingyu2": "\u6731\u6C89\u7389\u6CA1\uFF0C\u6842\u6B92\u5170\u51CB\u3002",
  "#qingyu3": "\u51B0\u6E05\u7389\u7CB9\uFF0C\u5C82\u53EF\u6709\u6C61\uFF01",
  "#sp_mifuren:die": "\u59BE\u547D\u6570\u5DF2\u81F3\uFF0C\u60DF\u613F\u963F\u6597\u987A\u5229\u5F52\u8700\u2026\u2026",
  "#spyinju1": "\u4F10\u5434\u8005\uFF0C\u5174\u5E08\u52B3\u6C11\uFF0C\u5F92\u800C\u65E0\u529F\uFF0C\u4E07\u671B\u965B\u4E0B\u4E09\u601D\uFF01",
  "#spyinju2": "\u4ECA\u5F53\u5C6F\u7530\u7F62\u5175\uFF0C\u5F90\u56FE\u5434\u8700\uFF0C\u5B89\u80FD\u6025\u8E81\u5192\u8FDB\u4E4E\uFF1F",
  "#spchijie1": "\u8282\u5EA6\u5728\u6B64\uFF0C\u8BF8\u5C06\u83AB\u8981\u8F7B\u8FDB\u3002",
  "#spchijie2": "\u543E\u5949\u5929\u5B50\u660E\u8BCF\uFF0C\u6574\u8083\u516D\u519B\u3002",
  "#sp_xinpi:die": "\u751F\u800C\u7ACB\u4E8E\u671D\u5802\uFF0C\u4EA1\u800C\u7559\u540D\u9752\u53F2\uFF0C\u6211\uFF0C\u5DF2\u65E0\u61BE\u77E3\u2026\u2026",
  "#fyjianyu1": "\u529F\u4EE5\u624D\u6210\uFF0C\u4E1A\u7531\u624D\u5E7F\uFF0C\u5F03\u624D\u4E0D\u7528\uFF0C\u975E\u957F\u8BA1\u4E5F\u3002",
  "#fyjianyu2": "\u820D\u6B64\u4E0D\u4EFB\u800C\u9632\u540E\u60A3\uFF0C\u662F\u5907\u98CE\u6CE2\u800C\u5E9F\u821F\u696B\u4E5F\u3002",
  "#feiyi:die": "\u81E3\u8BF7\u544A\u965B\u4E0B\uFF0C\u5BA6\u6743\u65E5\u76DB\uFF0C\u5FC5\u4E71\u793E\u7A37\u4E5F\u2026\u2026",
  "#spwanwei1": "\u6881\u3001\u6C9B\u4E4B\u95F4\uFF0C\u65E0\u5B50\u5EC9\u7109\u6709\u4ECA\u65E5\uFF1F",
  "#spwanwei2": "\u6C5D\u5144\u5F1F\u7686\u4E3A\u624B\u8DB3\uFF0C\u4F55\u5FC5\u82E6\u82E6\u76F8\u903C\uFF1F",
  "#spyuejian1": "\u543E\u6BCD\u4EEA\u5929\u4E0B\uFF0C\u4E8E\u8282\u4FED\u5904\u5F53\u7387\u5148\u5782\u8303\u3002",
  "#spyuejian2": "\u53D6\u4E0A\u4E3A\u8D2A\uFF0C\u53D6\u4E0B\u4E3A\u4F2A\uFF0C\u59BE\u5219\u53D6\u5176\u4E2D\u8005\u3002",
  "#sp_bianfuren:die": "\u592B\u541B\uFF0C\u59BE\u8EAB\u7EC8\u4E8E\u8981\u968F\u60A8\u800C\u53BB\u4E86\u2026\u2026",
  "#spwuku1": "\u635F\u76CA\u4E07\u67A2\uFF0C\u7AED\u4E16\u8FD0\u673A\u3002",
  "#spwuku2": "\u80F8\u85CF\u4E07\u5377\uFF0C\u5145\u76C8\u5982\u5E93\u3002",
  "#spsanchen1": "\u8D3C\u8BA1\u5DF2\u7A77\uFF0C\u9648\u5175\u5434\u5730\uFF0C\u53EF\u4E00\u9F13\u800C\u4E0B\u4E5F\u3002",
  "#spsanchen2": "\u4F10\u5434\u6B64\u4E3E\uFF0C\u5341\u6709\u4E5D\u5229\uFF0C\u60DF\u965B\u4E0B\u5BDF\u4E4B\u3002",
  "#sp_duyu:die": "\u6D1B\u6C34\u5706\u77F3\uFF0C\u9042\u9053\u5411\u5357\uFF0C\u543E\u5C06\u4EE5\u4FED\u81EA\u5B8C\u8033\u2026\u2026",
  "#qinzheng1": "\u592B\u56FD\u4E4B\u6709\u6C11\uFF0C\u72B9\u6C34\u4E4B\u6709\u821F\uFF0C\u505C\u5219\u4EE5\u5B89\uFF0C\u6270\u5219\u4EE5\u5371\u3002",
  "#qinzheng2": "\u6CBB\u75BE\u53CA\u5176\u672A\u7B03\uFF0C\u9664\u60A3\u8D35\u5176\u83AB\u6DF1\u3002",
  "#luotong:die": "\u81E3\u7EDF\u4E4B\u5927\u613F\uFF0C\u8DB3\u4EE5\u6B7B\u800C\u4E0D\u673D\u77E3\u2026\u2026",
  "#spqiai1": "\u6068\u6211\u65E0\u65F6\u8C0B\uFF0C\u8B6C\u8BF8\u5177\u5B98\u81E3\u3002",
  "#spqiai2": "\u97A0\u8EAC\u4E2D\u575A\u5185\uFF0C\u5FAE\u753B\u65E0\u6240\u9648\u3002",
  "#spshanxi1": "\u8FDE\u822B\u903E\u4E07\u8258\uFF0C\u5E26\u7532\u5343\u4E07\u4EBA\u3002",
  "#spshanxi2": "\u7387\u5F7C\u4E1C\u5357\u8DEF\uFF0C\u5C06\u5B9A\u4E00\u4E3E\u52CB\u3002",
  "#sp_wangcan:die": "\u867D\u65E0\u94C5\u5200\u7528\uFF0C\u5EB6\u51E0\u594B\u8584\u8EAB\u2026\u2026",
  "#shameng1": "\u6B43\u8840\u76DF\u8A93\uFF0C\u4EE5\u544A\u795E\u660E\u3002",
  "#shameng2": "\u622E\u529B\u4E00\u5FC3\uFF0C\u540C\u8BA8\u9B4F\u8D3C\u3002",
  "#sp_chenzhen:die": "\u9707\u4E0D\u8D1F\u4E1E\u76F8\u6240\u6258\u2026\u2026",
  "#mjdingyi1": "\u7ECF\u56FD\u5E8F\u6C11\uFF0C\u8FD8\u9700\u5236\u793C\u5B9A\u4EEA\u3002",
  "#mjdingyi2": "\u65E0\u793C\u800C\u6CBB\u4E16\uFF0C\u6B32\u4F7F\u56FD\u6CF0\uFF0C\u5B89\u53EF\u5F97\u54C9\uFF1F",
  "#zuici1": "\u65E2\u4E3A\u671D\u5802\u5B81\u5B9A\uFF0C\u543E\u8BF7\u8F9E\u4FBF\u662F\u3002",
  "#zuici2": "\u56FD\u4E8B\u4E3A\u5148\uFF0C\u4F55\u60E7\u6E05\u540D\u6709\u635F\uFF01",
  "#fubi1": "\u8F85\u541B\u5F3C\u4E3B\uFF0C\u58EB\u4E4B\u6240\u5FD7\u4E5F\u3002",
  "#fubi2": "\u732E\u7B56\u601D\u8BA1\uFF0C\u4F50\u5B9A\u6C5F\u5C71\u3002",
  "#sp_sunshao:die": "\u6C5F\u4E1C\u5C06\u76F8\u5404\u6709\u6240\u80FD\uFF0C\u5948\u4F55\u5FC3\u5411\u4E0D\u4E00\u2026\u2026",
  "#mjweipo1": "\u60F3\u5FC5\u2026\u2026\u5C06\u519B\u5FC3\u4E2D\u5DF2\u6709\u6240\u8BA1\u8F83\u3002",
  "#mjweipo2": "\u8C0C\u8A00\u5C3D\u4E8E\u6B64\uFF0C\u91C7\u7EB3\u4E0E\u5426\u8FD8\u51ED\u5C06\u519B\u3002",
  "#mjchenshi1": "\u5C06\u519B\u5DF2\u4E3A\u6B64\u4E8C\u8005\u6240\u56F4\uFF0C\u5F62\u52BF\u5B9E\u4E0D\u5BB9\u4E50\u89C2\u3002",
  "#mjchenshi2": "\u6B64\u4E8C\u4EBA\u82E5\u5408\u529B\u653B\u4E4B\uFF0C\u5219\u5C06\u519B\u5371\u77E3\u3002",
  "#mjmouzhi1": "\u6F5C\u8C0B\u4E8E\u65E0\u5F62\uFF0C\u80DC\u4E8E\u4E0D\u4E89\u4E0D\u8D39\u3002",
  "#mjmouzhi2": "\u6B32\u601D\u5176\u6210\uFF0C\u5FC5\u8651\u5176\u8D25\u4E5F\u3002",
  "#sp_xunchen:die": "\u8881\u516C\u4E0D\u6D4E\uFF0C\u543E\u81EA\u5F53\u4EE5\u6B7B\u7EE7\u4E4B\u2026\u2026",
  "#gonghuan1": "\u66F9\u9B4F\u52BF\u5927\uFF0C\u5434\u8700\u5F53\u5171\u62D2\u4E4B\u3002",
  "#gonghuan2": "\u4E24\u56FD\u5F97\u6B64\u8054\u59FB\uFF0C\u90A6\u4EA4\u66F4\u5F53\u7A33\u56FA\u3002",
  "#mouli1": "\u6F84\u6C70\u738B\u5BA4\uFF0C\u8FCE\u7ACB\u5B97\u5B50\uFF01",
  "#mouli2": "\u50E3\u5B7D\u4E3A\u5BB3\uFF0C\u543E\u5C82\u53EF\u8C0B\u800C\u4E0D\u884C\uFF1F",
  "#xuancun1": "\u963F\u6597\u5E74\u5E7C\uFF0C\u671B\u5B50\u9F99\u5C06\u519B\u4ED4\u7EC6\uFF01",
  "#xuancun2": "\u4ECA\u5F97\u89C1\u5C06\u519B\uFF0C\u6B64\u513F\u6709\u671B\u751F\u77E3\u3002",
  "#spmiewu1": "\u503E\u8361\u4E4B\u52BF\u5DF2\u6210\uFF0C\u77F3\u57CE\u5C3D\u5728\u773C\u4E0B\u3002",
  "#spmiewu2": "\u543E\u519B\u52BF\u5982\u7834\u7AF9\uFF0C\u6C5F\u4E1C\u516D\u90E1\u553E\u624B\u53EF\u5F97\u3002"
};
const characterSort = {
  mobile_shijizhi: ["sp_wangcan", "sp_chenzhen", "sp_sunshao", "sp_xunchen", "luotong", "sp_duyu", "sp_bianfuren", "feiyi", "shen_guojia", "shen_xunyu"],
  mobile_shijixin: ["wujing", "sp_mifuren", "sp_xinpi", "wangling", "wangfuzhaolei", "zhouchu", "sp_kongrong", "sp_yanghu", "shen_taishici", "shen_sunce"],
  mobile_shijiren: ["caizhenji", "xiangchong", "sp_huaxin", "sp_xujing", "zhangzhongjing", "sp_zhangwen", "liuzhang", "qiaogong", "shen_huatuo", "shen_lusu"],
  mobile_shijiyong: ["db_wenyang", "sp_chendong", "yuanhuan", "sp_zongyu", "sp_wangshuang", "sunyi", "sp_gaolan", "sp_huaman", "mb_shen_machao"],
  mobile_shijiyan: ["sp_cuiyan", "sp_zhangchangpu", "sp_jiangwan", "sp_jiangqing", "sp_lvfan", "sp_huangfusong", "sp_zhujun", "liuba", "mb_shen_jiangwei"]
};
const characterSortTranslate = {
  mobile_shijiren: "\u59CB\u8BA1\u7BC7\xB7\u4EC1",
  mobile_shijizhi: "\u59CB\u8BA1\u7BC7\xB7\u667A",
  mobile_shijixin: "\u59CB\u8BA1\u7BC7\xB7\u4FE1",
  mobile_shijiyong: "\u59CB\u8BA1\u7BC7\xB7\u52C7",
  mobile_shijiyan: "\u59CB\u8BA1\u7BC7\xB7\u4E25"
};
game.import("character", function() {
  return {
    name: "shiji",
    connect: true,
    character: { ...characters },
    characterSort: {
      shiji: characterSort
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
