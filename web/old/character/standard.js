import { get, game, _status, ui, lib } from "noname";
const characters = {
  std_yuejin: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["stdxiaoguo"],
    dieAudios: ["yuejin"],
    img: "image/character/gz_yuejin.jpg"
  },
  old_re_lidian: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["xunxun", "wangxi"],
    dieAudios: ["lidian"]
  },
  ganfuren: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["stdshushen", "shenzhi"],
    names: "\u7518|null"
  },
  std_panfeng: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["stdkuangfu"],
    dieAudios: ["re_panfeng"]
  },
  caocao: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["jianxiong", "hujia"],
    isZhugong: true
  },
  simayi: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["fankui", "guicai"],
    names: "\u53F8\u9A6C|\u61FF"
  },
  xiahoudun: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["ganglie"],
    names: "\u590F\u4FAF|\u60C7"
  },
  zhangliao: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["tuxi"]
  },
  xuzhu: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["luoyi"]
  },
  guojia: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["tiandu", "yiji"]
  },
  zhenji: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["luoshen", "qingguo"]
  },
  liubei: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["rende", "jijiang"],
    isZhugong: true
  },
  guanyu: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["wusheng"]
  },
  zhangfei: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["paoxiao"]
  },
  zhugeliang: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["guanxing", "kongcheng"],
    names: "\u8BF8\u845B|\u4EAE",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  zhaoyun: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["longdan"]
  },
  machao: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["mashu", "tieji"]
  },
  huangyueying: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["jizhi", "qicai"]
  },
  sunquan: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["zhiheng", "jiuyuan"],
    isZhugong: true
  },
  ganning: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["qixi"]
  },
  lvmeng: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["keji"]
  },
  huanggai: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["kurou"]
  },
  zhouyu: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["yingzi", "fanjian"]
  },
  daqiao: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["guose", "liuli"],
    names: "\u6865|null"
  },
  luxun: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["qianxun", "lianying"],
    clans: ["\u5434\u90E1\u9646\u6C0F"]
  },
  sunshangxiang: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["xiaoji", "jieyin"]
  },
  huatuo: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["qingnang", "jijiu"]
  },
  lvbu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["wushuang"]
  },
  diaochan: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["lijian", "biyue"],
    names: "null|null"
  },
  huaxiong: {
    sex: "male",
    group: "qun",
    hp: 6,
    skills: ["yaowu"]
  },
  gongsunzan: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["reyicong"],
    names: "\u516C\u5B59|\u74D2"
  },
  xf_yiji: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["xinfu_jijie", "xinfu_jiyuan"]
  },
  re_yuanshu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["rewangzun", "retongji"]
  }
};
const cards = {};
const pinyins = {};
const skills = {
  //主公吕布
  stdqingjiao: {
    audio: 2,
    trigger: {
      player: "phaseJieshuBegin"
    },
    zhuSkill: true,
    filter(event, player) {
      return player.hasHistory("sourceDamage", (evt) => {
        var _a;
        return evt.player !== player && ((_a = evt.player) == null ? void 0 : _a.group) === "qun";
      });
    },
    forced: true,
    async content(event, trigger, player) {
      await player.draw();
    }
  },
  //标准版乐进
  stdxiaoguo: {
    audio: "xiaoguo",
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      return event.player.isIn() && event.player !== player && player.hasCards("h", (card) => {
        if (_status.connectMode) {
          return true;
        }
        return get.type(card) === "basic" && lib.filter.cardDiscardable(card, player);
      });
    },
    async cost(event, trigger, player) {
      const target = trigger.player;
      event.result = await player.chooseToDiscard({
        prompt: get.prompt(event.skill),
        filterCard(card, player2) {
          return get.type(card) === "basic";
        },
        chooseonly: true,
        ai(card) {
          return get.event().eff - get.useful(card);
        }
      }).set(
        "eff",
        (() => {
          if (target.hasSkillTag("noe")) {
            return get.attitude(_status.event.player, target);
          }
          return get.damageEffect(target, player, _status.event.player);
        })()
      ).forResult();
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const target = trigger.player;
      await player.discard({
        cards: event.cards,
        discarder: player
      });
      const { bool } = await target.chooseToDiscard({
        prompt: "\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C\uFF0C\u6216\u53D7\u52301\u70B9\u4F24\u5BB3",
        filterCard: get.filter({ type: "equip" }),
        position: "he",
        ai(card) {
          if (get.event().damage > 0) {
            return 0;
          }
          if (get.event().noe) {
            return 12 - get.value(card);
          }
          return -get.event().damage - get.value(card);
        }
      }).set("damage", get.damageEffect(target, player, target)).set("noe", target.hasSkillTag("noe")).forResult();
      if (!bool) {
        await target.damage();
      }
    }
  },
  //标准版甘夫人
  stdshushen: {
    audio: "shushen",
    trigger: { player: "recoverEnd" },
    getIndex(event) {
      return event.num || 1;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget: lib.filter.notMe,
        ai(target) {
          return get.attitude(get.player(), target);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await target.draw(target.hasCards("h") ? 1 : 2);
    },
    ai: { threaten: 0.8, expose: 0.1 }
  },
  stdkuangfu: {
    audio: "xinkuangfu",
    trigger: { source: "damageSource" },
    forced: true,
    filter(event, player) {
      if (player.hasSkill("stdkuangfu_used")) {
        return false;
      }
      return player.isPhaseUsing() && event.card && event.card.name === "sha" && event.player !== player && event.player.isIn();
    },
    async content(event, trigger, player) {
      player.addTempSkill("stdkuangfu_used", "phaseChange");
      if (trigger.player.hp < player.hp) {
        await player.draw(2);
      } else {
        await player.loseHp();
      }
    },
    ai: {
      halfneg: true
    },
    subSkill: {
      used: {
        charlotte: true
      }
    }
  },
  rewangzun: {
    trigger: { global: "phaseZhunbeiBegin" },
    forced: true,
    audio: "wangzun",
    filter(event, player) {
      return event.player.hp > player.hp;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await player.draw();
      let zhu = false;
      const target = trigger.player;
      switch (get.mode()) {
        case "identity": {
          zhu = target.isZhu;
          break;
        }
        case "guozhan": {
          zhu = get.is.jun(target);
          break;
        }
        case "versus": {
          zhu = target.identity == "zhu";
          break;
        }
        case "doudizhu": {
          zhu = target == game.zhu;
          break;
        }
      }
      if (zhu) {
        await player.draw();
        target.addTempSkill("rewangzun2");
        target.addMark("rewangzun2", 1, false);
      }
    }
  },
  rewangzun2: {
    onremove: true,
    mod: {
      maxHandcard(player, num) {
        return num - player.countMark("rewangzun2");
      }
    },
    intro: { content: "\u624B\u724C\u4E0A\u9650-#" }
  },
  retongji: {
    trigger: { global: "useCardToTarget" },
    logTarget: "target",
    audio: "tongji",
    filter(event, player) {
      return event.card.name === "sha" && event.player !== player && !event.targets.includes(player) && event.target.inRange(player) && event.target.hasCards("he");
    },
    async cost(event, trigger, player) {
      event.result = await trigger.target.chooseToDiscard({
        prompt: get.prompt("retongji", player),
        prompt2: `\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u5C06${get.translation(trigger.card)}\u8F6C\u79FB\u7ED9${get.translation(player)}`,
        position: "he",
        chooseonly: true,
        ai(card) {
          if (!_status.event.check) {
            return -1;
          }
          return get.unuseful(card) + 9;
        }
      }).set(
        "check",
        (() => {
          if (trigger.target.hasCards("h", "shan")) {
            return -get.attitude(trigger.target, player);
          }
          if (get.attitude(trigger.target, player) < 5) {
            return 6 - get.attitude(trigger.target, player);
          }
          if (trigger.target.hp === 1 && !player.hasCards("h", "shan")) {
            return 10 - get.attitude(trigger.target, player);
          }
          if (trigger.target.hp === 2 && !player.hasCards("h", "shan")) {
            return 8 - get.attitude(trigger.target, player);
          }
          return -1;
        })() > 0
      ).forResult();
    },
    async content(event, trigger, player) {
      const evt = trigger.getParent();
      if (evt == null) {
        throw new ReferenceError("\u627E\u4E0D\u5230\u89E6\u53D1\u3010\u540C\u75BE\u3011\u7684\u4F7F\u7528\u724C\u4E8B\u4EF6");
      }
      await trigger.target.discard({
        cards: event.cards,
        discarder: trigger.target
      });
      evt.triggeredTargets2.remove(trigger.target);
      evt.targets.remove(trigger.target);
      evt.targets.push(player);
    },
    ai: {
      neg: true
    }
  },
  hujia: {
    audio: 2,
    audioname: ["re_caocao"],
    audioname2: {
      pe_jun_caocao: "sbhujia"
    },
    zhuSkill: true,
    trigger: { player: ["chooseToRespondBefore", "chooseToUseBefore"] },
    filter(event, player) {
      if (event.responded) {
        return false;
      }
      if (player.storage.hujiaing) {
        return false;
      }
      if (!player.hasZhuSkill("hujia")) {
        return false;
      }
      if (!event.filterCard({ name: "shan", isCard: true }, player, event)) {
        return false;
      }
      return game.hasPlayer((current) => current !== player && current.group === "wei");
    },
    check(event, player) {
      if (get.damageEffect(player, event.player, player) >= 0) {
        return false;
      }
      return true;
    },
    async content(event, trigger, player) {
      let current = player.next;
      while (true) {
        event.current = current;
        if (current === player) {
          return;
        }
        let bool = false;
        if (current.group === "wei") {
          if (current === game.me && !_status.auto || get.attitude(current, player) > 2 || current.isOnline()) {
            player.storage.hujiaing = true;
            const next = current.chooseToRespond({
              prompt: `\u662F\u5426\u66FF${get.translation(player)}\u6253\u51FA\u4E00\u5F20\u95EA\uFF1F`,
              filterCard: get.filter({ name: "shan" }),
              ai() {
                const event2 = get.event();
                return get.attitude(event2.player, event2.source) - 2;
              }
            });
            next.set("skillwarn", `\u66FF${get.translation(player)}\u6253\u51FA\u4E00\u5F20\u95EA`);
            next.autochoose = lib.filter.autoRespondShan;
            next.set("source", player);
            bool = !!(await next.forResult()).bool;
          }
        }
        player.storage.hujiaing = false;
        if (bool) {
          trigger.result = { bool: true, card: { name: "shan", isCard: true } };
          trigger.responded = true;
          trigger.animate = false;
          if (typeof current.ai.shown === "number" && current.ai.shown < 0.95) {
            current.ai.shown += 0.3;
            if (current.ai.shown > 0.95) {
              current.ai.shown = 0.95;
            }
          }
          return;
        } else {
          current = current.next;
        }
      }
    },
    ai: {
      respondShan: true,
      skillTagFilter(player) {
        if (player.storage.hujiaing) {
          return false;
        }
        if (!player.hasZhuSkill("hujia")) {
          return false;
        }
        return game.hasPlayer((current) => current != player && current.group == "wei");
      }
    }
  },
  jianxiong: {
    audio: 2,
    audioname2: { caoying: "lingren_jianxiong" },
    preHidden: true,
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return get.itemtype(event.cards) === "cards" && get.position(event.cards[0], true) === "o";
    },
    async content(event, trigger, player) {
      player.gain({
        cards: trigger.cards,
        animate: "gain2"
      });
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      effect: {
        target(card, player, target) {
          if (player.hasSkillTag("jueqing", false, target)) {
            return [1, -1];
          }
          if (get.tag(card, "damage")) {
            return [1, 0.55];
          }
        }
      }
    }
  },
  fankui: {
    audio: 2,
    trigger: { player: "damageEnd" },
    logTarget: "source",
    preHidden: true,
    filter(event, player) {
      var _a;
      return event.num > 0 && ((_a = event.source) == null ? void 0 : _a.hasGainableCards(player, event.source !== player ? "he" : "e"));
    },
    async content(event, trigger, player) {
      player.gainPlayerCard({
        target: trigger.source,
        position: trigger.source !== player ? "he" : "e",
        forced: true
      });
    },
    ai: {
      maixie_defend: true,
      effect: {
        target(card, player, target) {
          if (player.countCards("he") > 1 && get.tag(card, "damage")) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return [1, -1.5];
            }
            if (get.attitude(target, player) < 0) {
              return [1, 1];
            }
          }
        }
      }
    }
  },
  guicai: {
    audio: 2,
    audioname2: { new_simayi: "reguicai_new_simayi" },
    trigger: { global: "judge" },
    preHidden: true,
    filter(event, player) {
      return player.hasCards(get.mode() === "guozhan" ? "hes" : "hs");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard({
        prompt: `${get.translation(trigger.player)}\u7684${trigger.judgestr || ""}\u5224\u5B9A\u4E3A${get.translation(trigger.player.judging[0])}\uFF0C${get.prompt(event.skill)}`,
        filterCard(card) {
          const player2 = get.player();
          const mod2 = game.checkMod(card, player2, "unchanged", "cardEnabled2", player2);
          if (mod2 !== "unchanged") {
            return !!mod2;
          }
          const mod = game.checkMod(card, player2, "unchanged", "cardRespondable", player2);
          if (mod !== "unchanged") {
            return !!mod;
          }
          return true;
        },
        position: get.mode() === "guozhan" ? "hes" : "hs",
        ai(card) {
          const trigger2 = get.event().getTrigger();
          const { player: player2, judging } = get.event();
          const result = trigger2.judge(card) - trigger2.judge(judging);
          const attitude = get.attitude(player2, trigger2.player);
          let val = get.value(card);
          if (get.subtype(card) == "equip2") {
            val /= 2;
          } else {
            val /= 4;
          }
          if (attitude == 0 || result == 0) {
            return 0;
          }
          if (attitude > 0) {
            return result - val;
          }
          return -result - val;
        }
      }).set("judging", trigger.player.judging[0]).setHiddenSkill(event.skill).forResult();
    },
    //技能的logSkill跟着打出牌走 不进行logSkill
    popup: false,
    async content(event, trigger, player) {
      const next = player.respond({
        cards: event.cards,
        skill: event.name,
        highlight: true,
        noOrdering: true
      });
      await next;
      const { cards: cards2 } = next;
      if (cards2 == null ? void 0 : cards2.length) {
        if (trigger.player.judging[0].clone) {
          trigger.player.judging[0].clone.classList.remove("thrownhighlight");
          game.broadcast((card) => {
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
  ganglie: {
    audio: 2,
    trigger: { player: "damageEnd" },
    check(event, player) {
      var _a;
      if (!((_a = event.source) == null ? void 0 : _a.isIn())) {
        return Math.random() < 0.5;
      }
      return get.attitude(player, event.source) <= 0;
    },
    prompt2(event, player) {
      var _a;
      let str = "\u4F60\u53EF\u4EE5\u5224\u5B9A\u3002";
      if ((_a = event.source) == null ? void 0 : _a.isIn()) {
        str += `\u82E5\u7ED3\u679C\u4E0D\u4E3A\u7EA2\u6843\uFF0C\u5219${get.translation(event.source)}\u987B\u5F03\u7F6E\u4E24\u5F20\u624B\u724C\uFF0C\u5426\u5219\u5176\u53D7\u5230\u6765\u81EA\u4F60\u76841\u70B9\u4F24\u5BB3\u3002`;
      }
      return str;
    },
    async content(event, trigger, player) {
      const { source } = trigger;
      let result = await player.judge({
        judge(card) {
          if (get.suit(card) === "heart") {
            return -2;
          }
          return 2;
        },
        judge2(result2) {
          return result2.bool;
        }
      }).forResult();
      if (!(result == null ? void 0 : result.bool) || !(source == null ? void 0 : source.isIn())) {
        return;
      }
      result = source.countDiscardableCards(source, "h") < 2 ? { bool: false } : await source.chooseToDiscard({
        prompt: `\u5F03\u7F6E\u4E24\u5F20\u624B\u724C\uFF0C\u5426\u5219${get.translation(player)}\u5BF9\u4F60\u9020\u62101\u70B9\u4F24\u5BB3`,
        selectCard: 2,
        ai(card) {
          var _a, _b;
          if (card.name === "tao") {
            return -10;
          }
          if (card.name === "jiu" && get.player().hp === 1) {
            return -10;
          }
          return get.unuseful(card) + 2.5 * (5 - ((_b = (_a = get.owner(card)) == null ? void 0 : _a.hp) != null ? _b : 0));
        }
      }).forResult();
      if (!(result == null ? void 0 : result.bool)) {
        await source.damage();
      }
    },
    ai: {
      maixie_defend: true,
      effect: {
        target(card, player, target) {
          if (player.hasSkillTag("jueqing", false, target)) {
            return [1, -1];
          }
          return 0.8;
        }
      }
    }
  },
  ganglie_three: {
    audio: "ganglie",
    trigger: { player: "damageEnd" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget(card, player2, target) {
          return target.isEnemyOf(player2);
        },
        ai(target) {
          return -get.attitude(get.player(), target) / Math.sqrt(1 + target.countCards("h"));
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      event.target = event.targets[0];
      const { judge } = await player.judge({
        judge(card) {
          if (get.suit(card) === "heart") {
            return -2;
          }
          return 2;
        },
        judge2(result) {
          return result.bool;
        }
      }).forResult();
      if (judge < 2) {
        return;
      }
      const { bool: chooseToDiscardResultBool } = await event.target.chooseToDiscard({
        selectCard: 2,
        ai(card) {
          var _a, _b;
          if (card.name === "tao") {
            return -10;
          }
          if (card.name === "jiu" && _status.event.player.hp == 1) {
            return -10;
          }
          return get.unuseful(card) + 2.5 * (5 - ((_b = (_a = get.owner(card)) == null ? void 0 : _a.hp) != null ? _b : 0));
        }
      }).forResult();
      if (chooseToDiscardResultBool === false) {
        await event.target.damage();
      }
    },
    ai: {
      maixie_defend: true,
      effect: {
        target(card, player, target) {
          if (player.hasSkillTag("jueqing", false, target)) {
            return [1, -1];
          }
          return 0.8;
        }
      }
    }
  },
  tuxi: {
    audio: 2,
    trigger: { player: "phaseDrawBegin1" },
    filter(event, player) {
      return !event.numFixed;
    },
    async cost(event, trigger, player) {
      let num = game.countPlayer((current) => current !== player && get.attitude(player, current) <= 0 && current.hasCards("h"));
      let check = num >= 2;
      event.result = await player.chooseTarget({
        prompt: get.prompt(event.skill),
        prompt2: "\u83B7\u5F97\u5176\u4ED6\u4E00\u81F3\u4E24\u540D\u89D2\u8272\u7684\u5404\u4E00\u5F20\u624B\u724C",
        filterTarget(card, player2, target) {
          return player2 !== target && target.hasCards("h");
        },
        selectTarget: [1, 2],
        ai(target) {
          const { player: player2, aicheck } = get.event();
          if (!aicheck) {
            return 0;
          }
          const att = get.attitude(player2, target);
          if (target.hasSkill("tuntian")) {
            return att / 10;
          }
          return 1 - att;
        }
      }).set("aicheck", check).forResult();
    },
    async content(event, trigger, player) {
      await player.gainMultiple(event.targets);
      trigger.changeToZero();
      await game.delay();
    },
    ai: {
      threaten: 2,
      expose: 0.3
    }
  },
  luoyi: {
    audio: 2,
    trigger: { player: "phaseDrawBegin2" },
    check(event, player) {
      if (player.skipList.includes("phaseUse") || player.countCards("h") < 3) {
        return false;
      }
      if (!player.hasSha()) {
        return false;
      }
      return game.hasPlayer((current) => get.attitude(player, current) < 0 && player.canUse("sha", current));
    },
    preHidden: true,
    filter(event, player) {
      return !event.numFixed && event.num > 0;
    },
    async content(event, trigger, player) {
      player.addTempSkill("luoyi2", "phaseJieshuBegin");
      trigger.num--;
    }
  },
  luoyi2: {
    trigger: { source: "damageBegin1" },
    sourceSkill: "luoyi",
    filter(event) {
      return event.card && (event.card.name === "sha" || event.card.name === "juedou") && event.notLink();
    },
    charlotte: true,
    forced: true,
    async content(event, trigger, player) {
      trigger.num++;
    },
    ai: {
      damageBonus: true
    }
  },
  tiandu: {
    audio: 2,
    audioname: ["re_guojia", "xizhicai", "gz_nagisa"],
    trigger: { player: "judgeEnd" },
    preHidden: true,
    frequent(event) {
      var _a;
      return ((_a = event.result.card) == null ? void 0 : _a.name) !== "du";
    },
    check(event) {
      var _a;
      return ((_a = event.result.card) == null ? void 0 : _a.name) !== "du";
    },
    filter(event, player) {
      return get.position(event.result.card, true) === "o";
    },
    async content(event, trigger, player) {
      player.gain({
        cards: [trigger.result.card],
        animate: "gain2"
      });
    }
  },
  yiji: {
    audio: 2,
    trigger: { player: "damageEnd" },
    frequent: true,
    filter(event) {
      return event.num > 0;
    },
    getIndex(event, player, triggername) {
      return event.num;
    },
    async content(event, trigger, player) {
      const cards2 = get.cards(2);
      await game.cardsGotoOrdering(cards2);
      if (_status.connectMode) {
        game.broadcastAll(() => {
          _status.noclearcountdown = true;
        });
      }
      event.given_map = {};
      if (!cards2.length) {
        return;
      }
      do {
        const { bool, links } = cards2.length == 1 ? { links: cards2.slice(0), bool: true } : await player.chooseCardButton({
          prompt: "\u9057\u8BA1\uFF1A\u8BF7\u9009\u62E9\u8981\u5206\u914D\u7684\u724C",
          cards: cards2,
          select: [1, cards2.length],
          forced: true,
          ai() {
            if (ui.selected.buttons.length === 0) {
              return 1;
            }
            return 0;
          }
        }).forResult();
        if (!bool || !(links == null ? void 0 : links.length)) {
          return;
        }
        cards2.removeArray(links);
        event.togive = links.slice(0);
        const { targets } = await player.chooseTarget({
          prompt: `\u9009\u62E9\u4E00\u540D\u89D2\u8272\u83B7\u5F97${get.translation(links)}`,
          forced: true,
          ai(target) {
            const { player: player2, enemy } = get.event();
            const att = get.attitude(player2, target);
            if (enemy) {
              return -att;
            } else if (att > 0) {
              return att / (1 + target.countCards("h"));
            } else {
              return att / 100;
            }
          }
        }).set("enemy", get.value(event.togive[0], player, "raw") < 0).forResult();
        if (targets == null ? void 0 : targets.length) {
          const id = targets[0].playerid;
          const map = event.given_map;
          if (id != null) {
            if (!map[id]) {
              map[id] = [];
            }
            map[id].addArray(event.togive);
          }
        }
      } while (cards2.length > 0);
      if (_status.connectMode) {
        game.broadcastAll(() => {
          delete _status.noclearcountdown;
          game.stopCountChoose();
        });
      }
      const list = [];
      for (const i in event.given_map) {
        const source = (_status.connectMode ? lib.playerOL : game.playerMap)[i];
        player.line(source, "green");
        if (player !== source && (get.mode() !== "identity" || player.identity !== "nei")) {
          player.addExpose(0.2);
        }
        list.push([source, event.given_map[i]]);
      }
      await game.loseAsync({
        gain_list: list,
        giver: player,
        animate: "draw"
      }).setContent("gaincardMultiple");
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage")) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return [1, -2];
            }
            if (!target.hasFriend()) {
              return;
            }
            let num = 1;
            if (get.attitude(player, target) > 0) {
              if (player.needsToDiscard()) {
                num = 0.7;
              } else {
                num = 0.5;
              }
            }
            if (target.hp >= 4) {
              return [1, num * 2];
            }
            if (target.hp == 3) {
              return [1, num * 1.5];
            }
            if (target.hp == 2) {
              return [1, num * 0.5];
            }
          }
        }
      }
    }
  },
  luoshen: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    frequent: true,
    preHidden: true,
    async content(event, trigger, player) {
      var _a;
      (_a = event.cards) != null ? _a : event.cards = [];
      while (true) {
        const judgeEvent = player.judge({
          judge(card) {
            if (get.color(card) == "black") {
              return 1.5;
            }
            return -1.5;
          },
          judge2(result3) {
            return result3.bool;
          }
        });
        if (get.mode() !== "guozhan" && !player.hasSkillTag("rejudge")) {
          judgeEvent.set("callback", async (event2) => {
            if (event2.judgeResult.color === "black" && get.position(event2.card, true) === "o") {
              await player.gain({
                cards: [event2.card],
                animate: "gain2"
              });
            }
          });
        } else {
          judgeEvent.set("callback", async (event2) => {
            if (event2.judgeResult.color === "black") {
              event2.getParent().orderingCards.remove(event2.card);
            }
          });
        }
        const result = await judgeEvent.forResult();
        if (!(result == null ? void 0 : result.bool) || !result.card) {
          break;
        }
        event.cards.push(result.card);
        const result2 = await player.chooseBool({
          prompt: "\u662F\u5426\u518D\u6B21\u53D1\u52A8\u3010\u6D1B\u795E\u3011\uFF1F"
        }).set("frequentSkill", "luoshen").forResult();
        if (!(result2 == null ? void 0 : result2.bool)) {
          break;
        }
      }
      if (event.cards.someInD()) {
        await player.gain({
          cards: event.cards.filterInD(),
          animate: "gain2"
        });
      }
    }
  },
  qingguo: {
    mod: {
      aiValue(player, card, num) {
        if (get.name(card) != "shan" && get.color(card) != "black") {
          return;
        }
        const cards2 = player.getCards("hs", (card2) => get.name(card2) == "shan" || get.color(card2) == "black");
        cards2.sort((a, b) => {
          return (get.name(b) == "shan" ? 1 : 2) - (get.name(a) == "shan" ? 1 : 2);
        });
        const geti = () => {
          if (cards2.includes(card)) {
            cards2.indexOf(card);
          }
          return cards2.length;
        };
        if (get.name(card) == "shan") {
          return Math.min(num, [6, 4, 3][Math.min(geti(), 2)]) * 0.6;
        }
        return Math.max(num, [6.5, 4, 3][Math.min(geti(), 2)]);
      },
      aiUseful(...args) {
        var _a, _b, _c;
        return (_c = (_b = (_a = lib.skill.qingguo.mod) == null ? void 0 : _a.aiValue) == null ? void 0 : _b.call(_a, ...args)) != null ? _c : 0;
      }
    },
    locked: false,
    audio: 2,
    audioname: ["sb_zhenji"],
    audioname2: {
      re_zhenji: "reqingguo"
    },
    enable: ["chooseToRespond", "chooseToUse"],
    filterCard(card) {
      return get.color(card) === "black";
    },
    viewAs: { name: "shan" },
    viewAsFilter(player) {
      if (!player.hasCards("hs", { color: "black" })) {
        return false;
      }
    },
    position: "hs",
    prompt: "\u5C06\u4E00\u5F20\u9ED1\u8272\u624B\u724C\u5F53\u95EA\u4F7F\u7528\u6216\u6253\u51FA",
    check() {
      return 1;
    },
    ai: {
      order: 3,
      respondShan: true,
      skillTagFilter(player) {
        if (!player.hasCards("hs", { color: "black" })) {
          return false;
        }
      },
      effect: {
        target(card, player, target, current) {
          if (get.tag(card, "respondShan") && current < 0) {
            return 0.6;
          }
        }
      }
    }
  },
  rende: {
    audio: 2,
    enable: "phaseUse",
    filterCard: true,
    selectCard: [1, Infinity],
    allowChooseAll: true,
    discard: false,
    lose: false,
    delay: 0,
    filterTarget(card, player, target) {
      return player != target;
    },
    check(card) {
      if (ui.selected.cards.length > 1) {
        return 0;
      }
      if (ui.selected.cards.length && ui.selected.cards[0].name == "du") {
        return 0;
      }
      if (!ui.selected.cards.length && card.name == "du") {
        return 20;
      }
      const player = get.owner(card);
      if (player == null) {
        return 0;
      }
      const evt2 = _status.event.getParent();
      const num = player.iterHistory("lose", (evt) => {
        var _a;
        return ((_a = evt.getParent()) == null ? void 0 : _a.skill) === "rende" && evt.getParent(3) === evt2;
      }).map((evt) => evt.cards.length).reduce((a, b) => a + b, 0);
      if (player.hp === player.maxHp || num > 1 || player.countCards("h") <= 1) {
        if (ui.selected.cards.length) {
          return -1;
        }
        const players = game.filterPlayer();
        for (const current of players) {
          if (current.hasSkill("haoshi") && !current.isTurnedOver() && !current.hasJudge("lebu") && get.attitude(player, current) >= 3 && get.attitude(current, player) >= 3) {
            return 11 - get.value(card);
          }
        }
        if (player.countCards("h") > player.hp) {
          return 10 - get.value(card);
        }
        if (player.countCards("h") > 2) {
          return 6 - get.value(card);
        }
        return -1;
      }
      return 10 - get.value(card);
    },
    async content(event, trigger, player) {
      const evt2 = event.getParent(3);
      const num = player.iterHistory("lose", (evt) => {
        var _a;
        return ((_a = evt.getParent(2)) == null ? void 0 : _a.name) === "rende" && evt.getParent(5) === evt2;
      }).map((evt) => evt.cards.length).reduce((a, b) => a + b, 0);
      await player.give(event.cards, event.target);
      if (num < 2 && num + event.cards.length > 1) {
        await player.recover();
      }
    },
    ai: {
      order(skill, player) {
        if (player == null) {
          return 0;
        }
        if (player.hp < player.maxHp && player.storage.rende < 2 && player.countCards("h") > 1) {
          return 10;
        }
        return 1;
      },
      result: {
        target(player, target) {
          if (target.hasSkillTag("nogain")) {
            return 0;
          }
          if (ui.selected.cards.length && ui.selected.cards[0].name == "du") {
            return target.hasSkillTag("nodu") ? 0 : -10;
          }
          if (target.hasJudge("lebu")) {
            return 0;
          }
          const nh = target.countCards("h");
          const np = player.countCards("h");
          if (player.hp == player.maxHp || player.storage.rende < 0 || player.countCards("h") <= 1) {
            if (nh >= np - 1 && np <= player.hp && !target.hasSkill("haoshi")) {
              return 0;
            }
          }
          return Math.max(1, 5 - nh);
        }
      },
      effect: {
        target_use(card, player, target) {
          if (player == target && get.type(card) == "equip") {
            if (player.countCards("e", { subtype: get.subtype(card) })) {
              const players = game.filterPlayer();
              for (let i = 0; i < players.length; i++) {
                if (players[i] != player && get.attitude(player, players[i]) > 0) {
                  return 0;
                }
              }
            }
          }
        }
      },
      threaten: 0.8
    }
  },
  rende1: {
    trigger: { player: "phaseUseBegin" },
    silent: true,
    sourceSkill: "rende",
    async content(event, trigger, player) {
      player.storage.rende = 0;
    }
  },
  jijiang: {
    audio: "jijiang1",
    audioname: ["liushan", "re_liubei", "re_liushan", "ol_liushan"],
    audioname2: {
      pe_jun_liubei: "sbjijiang"
    },
    group: ["jijiang1"],
    zhuSkill: true,
    filter(event, player) {
      if (!player.hasZhuSkill("jijiang") || !game.hasPlayer((current) => current !== player && current.group === "shu")) {
        return false;
      }
      return !event.jijiang && (event.type !== "phase" || !player.hasSkill("jijiang3"));
    },
    enable: ["chooseToUse", "chooseToRespond"],
    viewAs: { name: "sha" },
    filterCard() {
      return false;
    },
    selectCard: -1,
    ai: {
      order() {
        return get.order({ name: "sha" }) + 0.3;
      },
      respondSha: true,
      skillTagFilter(player) {
        if (!player.hasZhuSkill("jijiang") || !game.hasPlayer((current) => current != player && current.group == "shu")) {
          return false;
        }
      }
    }
  },
  jijiang1: {
    audio: 2,
    audioname: ["liushan", "re_liubei", "re_liushan", "ol_liushan"],
    audioname2: {
      pe_jun_liubei: "sbjijiang"
    },
    trigger: { player: ["useCardBegin", "respondBegin"] },
    logTarget: "targets",
    sourceSkill: "jijiang",
    filter(event, player) {
      return event.skill === "jijiang";
    },
    forced: true,
    async content(event, trigger, player) {
      delete trigger.skill;
      const jijiang = trigger.getParent();
      if (jijiang == null) {
        return;
      }
      jijiang.set("jijiang", true);
      let current = player.next;
      while (true) {
        event.current = current;
        if (current === player) {
          player.addTempSkill("jijiang3");
          trigger.cancel();
          jijiang.goto(0);
          return;
        }
        if (current.group === "shu") {
          const next = current.chooseToRespond({
            prompt: `\u662F\u5426\u66FF${get.translation(player)}\u6253\u51FA\u4E00\u5F20\u6740\uFF1F`,
            filterCard: function(card2, player2) {
              if (get.name(card2) !== "sha") {
                return false;
              }
              return lib.filter.cardRespondable(card2, player2);
            },
            ai() {
              const event2 = get.event();
              return get.attitude(event2.player, event2.source) - 2;
            }
          });
          next.set("source", player);
          next.set("jijiang", true);
          next.set("skillwarn", `\u66FF${get.translation(player)}\u6253\u51FA\u4E00\u5F20\u6740`);
          next.noOrdering = true;
          next.autochoose = lib.filter.autoRespondSha;
          const { bool, card, cards: cards2 } = await next.forResult();
          if (bool) {
            trigger.card = card;
            trigger.cards = cards2;
            trigger.throw = false;
            if (typeof event.current.ai.shown === "number" && event.current.ai.shown < 0.95) {
              event.current.ai.shown += 0.3;
              if (event.current.ai.shown > 0.95) {
                event.current.ai.shown = 0.95;
              }
            }
            return;
          } else {
            current = current.next;
          }
        } else {
          current = current.next;
        }
      }
    }
  },
  jijiang3: {
    trigger: { global: ["useCardAfter", "useSkillAfter", "phaseAfter"] },
    silent: true,
    charlotte: true,
    sourceSkill: "jijiang",
    filter(event) {
      return event.skill !== "jijiang" && event.skill !== "qinwang";
    },
    async content(event, trigger, player) {
      player.removeSkill("jijiang3");
    }
  },
  wusheng: {
    audio: 2,
    audioname2: {
      old_guanzhang: "wusheng_old_guanzhang",
      old_guanyu: "wusheng_re_guanyu",
      guanzhang: "wusheng_guanzhang",
      guansuo: "wusheng_guansuo"
    },
    audioname: ["re_guanyu", "jsp_guanyu", "re_guanzhang", "dc_jsp_guanyu"],
    enable: ["chooseToRespond", "chooseToUse"],
    filterCard(card, player) {
      if (get.zhu(player, "shouyue")) {
        return true;
      }
      return get.color(card) === "red";
    },
    position: "hes",
    viewAs: { name: "sha" },
    viewAsFilter(player) {
      if (get.zhu(player, "shouyue")) {
        if (!player.hasCards("hes")) {
          return false;
        }
      } else {
        if (!player.hasCards("hes", { color: "red" })) {
          return false;
        }
      }
    },
    prompt: "\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u6740\u4F7F\u7528\u6216\u6253\u51FA",
    check(card) {
      const val = get.value(card);
      if (get.event().name === "chooseToRespond") {
        return 1 / Math.max(0.1, val);
      }
      return 5 - val;
    },
    ai: {
      skillTagFilter(player) {
        if (get.zhu(player, "shouyue")) {
          if (!player.hasCards("hes")) {
            return false;
          }
        } else {
          if (!player.hasCards("hes", { color: "red" })) {
            return false;
          }
        }
      },
      respondSha: true
    }
  },
  wusheng_re_guanyu: { audio: 2 },
  zhongyi: {
    audio: 2,
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "orange",
    filterCard: true,
    position: "he",
    filter(event, player) {
      return player.hasCards("he");
    },
    discard: false,
    lose: false,
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.addTempSkill("zhongyi2", "roundStart");
      await player.addToExpansion({
        cards: event.cards,
        source: player,
        animate: "give",
        gaintag: ["zhongyi2"]
      });
    }
  },
  zhongyi2: {
    trigger: { global: "damageBegin1" },
    forced: true,
    popup: false,
    logTarget: "source",
    sourceSkill: "zhongyi",
    filter(event, player) {
      var _a, _b;
      return ((_a = event.source) == null ? void 0 : _a.isFriendOf(player)) && ((_b = event.getParent()) == null ? void 0 : _b.name) === "sha";
    },
    async content(event, trigger, player) {
      trigger.num++;
    },
    intro: { content: "expansion", markcount: "expansion" },
    onremove(player, skill) {
      const cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile({ cards: cards2 });
      }
    }
  },
  paoxiao: {
    audio: 2,
    firstDo: true,
    audioname: ["re_zhangfei", "xiahouba"],
    audioname2: {
      old_guanzhang: "paoxiao_old_guanzhang",
      guanzhang: "paoxiao_guanzhang"
    },
    trigger: { player: "useCard1" },
    forced: true,
    filter(event, player) {
      var _a;
      return !event.audioed && event.card.name === "sha" && player.countUsed("sha", true) > 1 && ((_a = event.getParent()) == null ? void 0 : _a.type) === "phase";
    },
    async content(event, trigger, player) {
      trigger.audioed = true;
    },
    mod: {
      cardUsable(card, player, num) {
        if (card.name == "sha") {
          return Infinity;
        }
      }
    },
    ai: {
      unequip: true,
      skillTagFilter(player, tag, arg) {
        if (!get.zhu(player, "shouyue")) {
          return false;
        }
        if (arg && arg.name == "sha") {
          return true;
        }
        return false;
      }
    }
  },
  paoxiao_xiahouba: { audio: 2 },
  guanxing_fail: {},
  guanxing: {
    audio: 2,
    audioname: ["jiangwei", "re_jiangwei", "re_zhugeliang", "ol_jiangwei"],
    trigger: { player: "phaseZhunbeiBegin" },
    frequent: true,
    preHidden: true,
    async content(event, trigger, player) {
      const num = player.hasSkill("yizhi") && player.hasSkill("guanxing") ? 5 : Math.min(5, game.countPlayer());
      const result = await player.chooseToGuanxing(num).set("prompt", "\u89C2\u661F\uFF1A\u70B9\u51FB\u6216\u62D6\u52A8\u5C06\u724C\u79FB\u52A8\u5230\u724C\u5806\u9876\u6216\u724C\u5806\u5E95").forResult();
      if (!result.bool || !result.moved[0].length) {
        player.addTempSkill("guanxing_fail");
      }
    },
    ai: {
      threaten: 1.2,
      guanxing: true
    }
  },
  kongcheng: {
    mod: {
      targetEnabled(card, player, target, now) {
        if (!target.hasCards("h")) {
          if (card.name === "sha" || card.name === "juedou") {
            return false;
          }
        }
      }
    },
    group: "kongcheng1",
    audio: "kongcheng1",
    audioname: ["re_zhugeliang"],
    ai: {
      noh: true,
      skillTagFilter(player, tag) {
        if (tag === "noh") {
          if (player.countCards("h") != 1) {
            return false;
          }
        }
      }
    }
  },
  kongcheng1: {
    audio: 2,
    trigger: { player: "loseEnd" },
    forced: true,
    firstDo: true,
    audioname: ["re_zhugeliang"],
    sourceSkill: "kongcheng",
    filter(event, player) {
      if (player.hasCards("h")) {
        return false;
      }
      for (const card of event.cards) {
        if (card.original === "h") {
          return true;
        }
      }
      return false;
    },
    async content() {
    }
  },
  longdan: {
    audio: "longdan_sha",
    audioname: ["re_zhaoyun"],
    audioname2: { old_zhaoyun: "longdan_sha_re_zhaoyun" },
    group: ["longdan_sha", "longdan_shan", "longdan_draw"],
    subSkill: {
      draw: {
        trigger: { player: ["useCard", "respond"] },
        forced: true,
        popup: false,
        filter(event, player) {
          if (!get.zhu(player, "shouyue")) {
            return false;
          }
          return event.skill === "longdan_sha" || event.skill === "longdan_shan";
        },
        async content(event, trigger, player) {
          await player.draw();
          player.storage.fanghun2++;
        }
      },
      sha: {
        audio: 2,
        audioname: ["re_zhaoyun"],
        audioname2: { old_zhaoyun: "longdan_sha_re_zhaoyun" },
        enable: ["chooseToUse", "chooseToRespond"],
        filterCard: { name: "shan" },
        viewAs: { name: "sha" },
        viewAsFilter(player) {
          if (!player.hasCards("hs", "shan")) {
            return false;
          }
        },
        position: "hs",
        prompt: "\u5C06\u4E00\u5F20\u95EA\u5F53\u6740\u4F7F\u7528\u6216\u6253\u51FA",
        check() {
          return 1;
        },
        ai: {
          effect: {
            target(card, player, target, current) {
              if (get.tag(card, "respondSha") && current < 0) {
                return 0.6;
              }
            }
          },
          respondSha: true,
          skillTagFilter(player) {
            if (!player.hasCards("hs", "shan")) {
              return false;
            }
          },
          order() {
            return get.order({ name: "sha" }) + 0.1;
          },
          useful: -1,
          value: -1
        }
      },
      shan: {
        audio: "longdan_sha",
        audioname: ["re_zhaoyun"],
        audioname2: { old_zhaoyun: "longdan_sha_re_zhaoyun" },
        enable: ["chooseToRespond", "chooseToUse"],
        filterCard: { name: "sha" },
        viewAs: { name: "shan" },
        prompt: "\u5C06\u4E00\u5F20\u6740\u5F53\u95EA\u4F7F\u7528\u6216\u6253\u51FA",
        check() {
          return 1;
        },
        position: "hs",
        viewAsFilter(player) {
          if (!player.hasCards("hs", "sha")) {
            return false;
          }
        },
        ai: {
          respondShan: true,
          skillTagFilter(player) {
            if (!player.hasCards("hs", "sha")) {
              return false;
            }
          },
          effect: {
            target(card, player, target, current) {
              if (get.tag(card, "respondShan") && current < 0) {
                return 0.6;
              }
            }
          },
          order: 4,
          useful: -1,
          value: -1
        }
      }
    }
  },
  longdan_sha_re_zhaoyun: { audio: 2 },
  mashu: {
    mod: {
      globalFrom(from, to, distance) {
        return distance - 1;
      }
    }
  },
  feiying: {
    mod: {
      globalTo(from, to, distance) {
        return distance + 1;
      }
    }
  },
  tieji: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    check(event, player) {
      return get.attitude(player, event.target) <= 0;
    },
    filter(event, player) {
      return event.card.name === "sha";
    },
    logTarget: "target",
    preHidden: true,
    async content(event, trigger, player) {
      var _a;
      const { bool } = await player.judge({
        judge(card) {
          if (get.zhu(get.player(), "shouyue")) {
            if (get.suit(card) !== "spade") {
              return 2;
            }
          } else {
            if (get.color(card) === "red") {
              return 2;
            }
          }
          return -0.5;
        },
        judge2(result) {
          return result.bool;
        }
      }).forResult();
      if (bool) {
        (_a = trigger.getParent()) == null ? void 0 : _a.directHit.add(trigger.target);
      }
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if (get.attitude(player, arg.target) > 0 || arg.card.name !== "sha" || !ui.cardPile.firstChild || get.color(ui.cardPile.firstChild, player) !== "red") {
          return false;
        }
      }
    }
  },
  jizhi: {
    audio: 2,
    audioname: ["jianyong"],
    audioname2: {
      new_simayi: "rejizhi_new_simayi"
    },
    trigger: { player: "useCard" },
    frequent: true,
    preHidden: true,
    filter(event) {
      return get.type(event.card) === "trick";
    },
    async content(event, trigger, player) {
      await player.draw({ nodelay: true });
    },
    ai: {
      threaten: 1.4,
      noautowuxie: true
    }
  },
  qicai: {
    mod: {
      targetInRange(card, player, target, now) {
        if (["trick", "delay"].includes(get.type(card))) {
          return true;
        }
      }
    }
  },
  zhiheng: {
    audio: 2,
    audioname: ["gz_jun_sunquan"],
    audioname2: {
      new_simayi: "rezhiheng_new_simayi"
    },
    mod: {
      aiOrder(player, card, num) {
        if (num <= 0 || get.itemtype(card) !== "card" || get.type(card) !== "equip") {
          return num;
        }
        const eq = player.getEquip(get.subtype(card));
        if (eq != null && get.equipValue(card) - get.equipValue(eq) < Math.max(1.2, 6 - player.hp)) {
          return 0;
        }
      }
    },
    locked: false,
    enable: "phaseUse",
    usable: 1,
    position: "he",
    filterCard: true,
    selectCard: [1, Infinity],
    allowChooseAll: true,
    prompt: "\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\u5E76\u6478\u7B49\u91CF\u7684\u724C",
    check(card) {
      let player = get.player();
      if (get.position(card) === "e") {
        let subs = get.subtypes(card);
        if (subs.includes("equip2") || subs.includes("equip3")) {
          return player.getHp() - get.value(card);
        }
      }
      return 6 - get.value(card);
    },
    async content(event, trigger, player) {
      await player.draw(event.cards.length);
    },
    ai: {
      order: 1,
      result: {
        player: 1
      },
      threaten: 1.5
    }
  },
  jiuyuan: {
    audio: 2,
    trigger: { target: "taoBegin" },
    zhuSkill: true,
    forced: true,
    filter(event, player) {
      if (event.player === player) {
        return false;
      }
      if (!player.hasZhuSkill("jiuyuan")) {
        return false;
      }
      if (event.player.group !== "wu") {
        return false;
      }
      return true;
    },
    async content(event, trigger, player) {
      trigger.baseDamage++;
    }
  },
  qixi: {
    audio: 2,
    audioname: ["re_ganning"],
    audioname2: { re_heqi: "duanbing_heqi" },
    enable: "chooseToUse",
    filterCard(card) {
      return get.color(card) === "black";
    },
    position: "hes",
    viewAs: { name: "guohe" },
    viewAsFilter(player) {
      if (!player.hasCards("hes", { color: "black" })) {
        return false;
      }
    },
    prompt: "\u5C06\u4E00\u5F20\u9ED1\u8272\u724C\u5F53\u8FC7\u6CB3\u62C6\u6865\u4F7F\u7528",
    check(card) {
      return 4 - get.value(card);
    }
  },
  keji: {
    audio: 2,
    audioname: ["re_lvmeng", "sp_lvmeng"],
    trigger: { player: "phaseDiscardBefore" },
    frequent(event, player) {
      return player.needsToDiscard();
    },
    filter(event, player) {
      if (player.getHistory("skipped").includes("phaseUse")) {
        return true;
      }
      const history = player.getHistory("useCard").concat(player.getHistory("respond"));
      for (const evt of history) {
        if (evt.card.name === "sha" && evt.isPhaseUsing()) {
          return false;
        }
      }
      return true;
    },
    async content(event, trigger, player) {
      trigger.cancel();
    }
  },
  kurou: {
    audio: 2,
    enable: "phaseUse",
    prompt: "\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u6478\u4E24\u5F20\u724C",
    delay: false,
    manualConfirm: true,
    async content(event, trigger, player) {
      player.loseHp(1);
      player.draw(2, "nodelay");
    },
    ai: {
      basic: {
        order: 1
      },
      result: {
        player(player) {
          if (player.needsToDiscard(3) && !player.hasValueTarget({ name: "sha" }, false)) {
            return -1;
          }
          if (player.countCards("h") >= player.hp - 1) {
            return -1;
          }
          if (player.hp < 3) {
            return -1;
          }
          return 1;
        }
      }
    }
  },
  yingzi: {
    audio: 2,
    audioname: ["sp_lvmeng"],
    trigger: { player: "phaseDrawBegin2" },
    frequent: true,
    filter(event, player) {
      return !event.numFixed;
    },
    async content(event, trigger, player) {
      trigger.num++;
    },
    ai: {
      threaten: 1.3
    }
  },
  fanjian: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasCards("h");
    },
    filterTarget(card, player, target) {
      return player !== target;
    },
    async content(event, trigger, player) {
      const target = event.target;
      const { control } = await target.chooseControl({
        controls: ["heart2", "diamond2", "club2", "spade2"],
        ai() {
          switch (Math.floor(Math.random() * 6)) {
            case 0:
              return "heart2";
            case 1:
            case 4:
            case 5:
              return "diamond2";
            case 2:
              return "club2";
            case 3:
              return "spade2";
          }
        }
      }).forResult();
      game.log(target, `\u9009\u62E9\u4E86${get.translation(control)}`);
      event.choice = control;
      target.chat(`\u6211\u9009${get.translation(event.choice)}`);
      const { bool, cards: cards2 } = await target.gainPlayerCard({
        target: player,
        position: "h",
        forced: true
      }).forResult();
      if (bool && (cards2 == null ? void 0 : cards2.length) && get.suit(cards2[0], player) + "2" !== event.choice) {
        await target.damage({ nocard: true });
      }
    },
    ai: {
      order: 1,
      result: {
        target(player, target) {
          const eff = get.damageEffect(target, player);
          if (eff >= 0) {
            return 1 + eff;
          }
          let value = 0, i;
          const cards2 = player.getCards("h");
          for (i = 0; i < cards2.length; i++) {
            value += get.value(cards2[i]);
          }
          value /= player.countCards("h");
          if (target.hp == 1) {
            return Math.min(0, value - 7);
          }
          return Math.min(0, value - 5);
        }
      }
    }
  },
  guose: {
    audio: 2,
    filter(event, player) {
      return player.hasCards("hes", { suit: "diamond" });
    },
    enable: "chooseToUse",
    filterCard(card) {
      return get.suit(card) === "diamond";
    },
    position: "hes",
    viewAs: { name: "lebu" },
    prompt: "\u5C06\u4E00\u5F20\u65B9\u7247\u724C\u5F53\u4E50\u4E0D\u601D\u8700\u4F7F\u7528",
    check(card) {
      return 6 - get.value(card);
    },
    ai: {
      threaten: 1.5
    }
  },
  liuli: {
    audio: 2,
    audioname: ["re_daqiao", "daxiaoqiao"],
    trigger: { target: "useCardToTarget" },
    preHidden: true,
    filter(event, player) {
      if (event.card.name !== "sha") {
        return false;
      }
      if (!player.hasCards("he")) {
        return false;
      }
      return game.hasPlayer((current) => {
        return player.inRange(current) && current !== event.player && current !== player && !!lib.filter.targetEnabled(event.card, event.player, current);
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        filterTarget(card, player2, target) {
          const trigger2 = _status.event;
          if (player2.inRange(target) && target != trigger2.source) {
            if (lib.filter.targetEnabled(trigger2.card, trigger2.source, target)) {
              return true;
            }
          }
          return false;
        },
        filterCard: lib.filter.cardDiscardable,
        position: "he",
        ai1: (card) => get.unuseful(card) + 9,
        ai2: (target) => {
          const player2 = get.player();
          if (player2.hasCards("h", "shan")) {
            return -get.attitude(player2, target);
          }
          if (get.attitude(player2, target) < 5) {
            return 6 - get.attitude(player2, target);
          }
          if (player2.hp == 1 && !player2.hasCards("h", "shan")) {
            return 10 - get.attitude(player2, target);
          }
          if (player2.hp == 2 && !player2.hasCards("h", "shan")) {
            return 8 - get.attitude(player2, target);
          }
          return -1;
        },
        prompt: get.prompt(event.skill),
        prompt2: "\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u5C06\u6B64\u3010\u6740\u3011\u8F6C\u79FB\u7ED9\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u5176\u4ED6\u89D2\u8272",
        source: trigger.player,
        card: trigger.card
      }).setHiddenSkill(event.name.slice(0, -5)).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const evt = trigger.getParent();
      if (evt) {
        evt.triggeredTargets2.remove(player);
        evt.targets.remove(player);
        evt.targets.push(target);
        await player.discard({ cards: event.cards });
      } else {
        throw new ReferenceError("\u627E\u4E0D\u5230\u89E6\u53D1\u3010\u6D41\u79BB\u3011\u7684\u4F7F\u7528\u724C\u4E8B\u4EF6");
      }
    },
    ai: {
      effect: {
        target_use(card, player, target) {
          if (!target.hasCards("he")) {
            return;
          }
          if (card.name !== "sha") {
            return;
          }
          let min = 1;
          const friend = get.attitude(player, target) > 0;
          const vcard = { name: "shacopy", nature: card.nature, suit: card.suit };
          const players = game.filterPlayer();
          for (const current of players) {
            if (player != current && get.attitude(target, current) < 0 && target.canUse(card, current)) {
              if (!friend) {
                return 0;
              }
              if (get.effect(current, vcard, player, player) > 0) {
                if (!player.canUse(card, players[0])) {
                  return [0, 0.1];
                }
                min = 0;
              }
            }
          }
          return min;
        }
      }
    }
  },
  qianxun: {
    mod: {
      targetEnabled(card, player, target, now) {
        if (card.name === "shunshou" || card.name === "lebu") {
          return false;
        }
      }
    },
    audio: 2
  },
  lianying: {
    audio: 2,
    trigger: {
      player: "loseAfter",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    frequent: true,
    filter(event, player) {
      if (player.hasCards("h")) {
        return false;
      }
      const evt = event.getl(player);
      return evt && evt.player === player && evt.hs && evt.hs.length > 0;
    },
    async content(event, trigger, player) {
      await player.draw();
    },
    ai: {
      threaten: 0.8,
      effect: {
        player_use(card, player, target) {
          if (player.countCards("h") === 1) {
            return [1, 0.8];
          }
        },
        target(card, player, target) {
          if (get.tag(card, "loseCard") && target.countCards("h") === 1) {
            return 0.5;
          }
        }
      },
      noh: true,
      freeSha: true,
      freeShan: true,
      skillTagFilter(player, tag) {
        if (player.countCards("h") !== 1) {
          return false;
        }
      }
    }
  },
  xiaoji: {
    audio: 2,
    audioname: ["sp_sunshangxiang", "re_sunshangxiang"],
    trigger: {
      player: "loseAfter",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    frequent: true,
    getIndex(event, player) {
      const evt = event.getl(player);
      if ((evt == null ? void 0 : evt.player) === player && evt.es) {
        return evt.es.length;
      }
      return false;
    },
    async content(event, trigger, player) {
      await player.draw(2);
    },
    ai: {
      noe: true,
      reverseEquip: true,
      effect: {
        target(card, player, target, current) {
          if (get.type(card) == "equip" && !get.cardtag(card, "gifts")) {
            return [1, 3];
          }
        }
      }
    }
  },
  jieyin: {
    audio: 2,
    enable: "phaseUse",
    filterCard: true,
    usable: 1,
    selectCard: 2,
    check(card) {
      const player = get.owner(card);
      if (player == null) {
        return 0;
      }
      if (player.countCards("h") > player.hp) {
        return 8 - get.value(card);
      }
      if (player.hp < player.maxHp) {
        return 6 - get.value(card);
      }
      return 4 - get.value(card);
    },
    filterTarget(card, player, target) {
      if (!target.hasSex("male")) {
        return false;
      }
      if (target.hp >= target.maxHp) {
        return false;
      }
      if (target === player) {
        return false;
      }
      return true;
    },
    async content(event, trigger, player) {
      await player.recover();
      await event.target.recover();
    },
    ai: {
      order: 5.5,
      result: {
        player(player) {
          if (player.hp < player.maxHp) {
            return 4;
          }
          if (player.countCards("h") > player.hp) {
            return 0;
          }
          return -1;
        },
        target: 4
      },
      threaten: 2
    }
  },
  qingnang: {
    audio: 2,
    enable: "phaseUse",
    filterCard: true,
    usable: 1,
    check(card) {
      return 9 - get.value(card);
    },
    filterTarget(card, player, target) {
      if (target.hp >= target.maxHp) {
        return false;
      }
      return true;
    },
    async content(event, trigger, player) {
      await event.target.recover();
    },
    ai: {
      order: 9,
      result: {
        target(player, target) {
          if (target.hp === 1) {
            return 5;
          }
          if (player === target && player.countCards("h") > player.hp) {
            return 5;
          }
          return 2;
        }
      },
      threaten: 2
    }
  },
  jijiu: {
    mod: {
      aiValue(player, card, num) {
        if (get.name(card) !== "tao" && get.color(card) !== "red") {
          return;
        }
        const cards2 = player.getCards("hs", (card2) => get.name(card2) === "tao" || get.color(card2) === "red");
        cards2.sort((a, b) => (get.name(a) === "tao" ? 1 : 2) - (get.name(b) === "tao" ? 1 : 2));
        const geti = () => {
          if (cards2.includes(card)) {
            cards2.indexOf(card);
          }
          return cards2.length;
        };
        return Math.max(num, [6.5, 4, 3, 2][Math.min(geti(), 2)]);
      },
      aiUseful(...args) {
        var _a, _b;
        return (_b = (_a = lib.skill.jijiu.mod) == null ? void 0 : _a.aiValue) == null ? void 0 : _b.call(_a, ...args);
      }
    },
    locked: false,
    audio: 2,
    audioname: ["re_huatuo"],
    audioname2: { old_huatuo: "jijiu_re_huatuo" },
    enable: "chooseToUse",
    viewAsFilter(player) {
      return player !== _status.currentPhase && player.hasCards("hes", { color: "red" });
    },
    filterCard(card) {
      return get.color(card) === "red";
    },
    position: "hes",
    viewAs: { name: "tao" },
    prompt: "\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u6843\u4F7F\u7528",
    check(card) {
      return 15 - get.value(card);
    },
    ai: {
      threaten: 1.5
    }
  },
  jijiu_re_huatuo: { audio: 2 },
  wushuang: {
    audio: 2,
    audioname: ["re_lvbu", "shen_lvbu", "lvlingqi", "mb_shen_lvbu"],
    audioname2: { sb_lvbu: "sbliyu_effect" },
    forced: true,
    locked: true,
    group: ["wushuang1", "wushuang2"],
    preHidden: ["wushuang1", "wushuang2"]
  },
  wushuang1: {
    audio: "wushuang",
    audioname: ["re_lvbu", "shen_lvbu", "lvlingqi", "mb_shen_lvbu"],
    audioname2: {
      sb_lvbu: "sbliyu_effect",
      gz_lvlingqi: "wushuang_lvlingqi"
    },
    trigger: { player: "useCardToPlayered" },
    forced: true,
    sourceSkill: "wushuang",
    filter(event, player) {
      var _a;
      return event.card.name === "sha" && !((_a = event.getParent()) == null ? void 0 : _a.directHit.includes(event.target));
    },
    //priority:-1,
    logTarget: "target",
    async content(event, trigger, player) {
      var _a;
      const id = trigger.target.playerid;
      const map = (_a = trigger.getParent()) == null ? void 0 : _a.customArgs;
      if (id != null) {
        if (!map[id]) {
          map[id] = {};
        }
        if (typeof map[id].shanRequired == "number") {
          map[id].shanRequired++;
        } else {
          map[id].shanRequired = 2;
        }
      }
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if (arg.card.name !== "sha" || arg.target.countCards("h", "shan") > 1) {
          return false;
        }
      }
    }
  },
  wushuang2: {
    audio: "wushuang",
    audioname: ["re_lvbu", "shen_lvbu", "lvlingqi", "mb_shen_lvbu"],
    audioname2: {
      sb_lvbu: "sbliyu_effect",
      gz_lvlingqi: "wushuang_lvlingqi"
    },
    trigger: { player: "useCardToPlayered", target: "useCardToTargeted" },
    forced: true,
    sourceSkill: "wushuang",
    logTarget(trigger, player) {
      return player === trigger.player ? trigger.target : trigger.player;
    },
    filter(event, player) {
      return event.card.name === "juedou";
    },
    //priority:-1,
    async content(event, trigger, player) {
      var _a;
      const id = (player === trigger.player ? trigger.target : trigger.player)["playerid"];
      const idt = trigger.target.playerid;
      const map = (_a = trigger.getParent()) == null ? void 0 : _a.customArgs;
      if (id != null && idt != null) {
        if (!map[idt]) {
          map[idt] = {};
        }
        if (!map[idt].shaReq) {
          map[idt].shaReq = {};
        }
        if (!map[idt].shaReq[id]) {
          map[idt].shaReq[id] = 1;
        }
        map[idt].shaReq[id]++;
      }
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if (arg.card.name !== "juedou" || Math.floor(arg.target.countCards("h", "sha") / 2) > player.countCards("h", "sha")) {
          return false;
        }
      }
    }
  },
  zhanshen: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "gray",
    filter(event, player) {
      return player.isDamaged() && game.dead.filter((target) => target.isFriendOf(player)).length > 0;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const cards2 = player.getEquips(1);
      if (cards2.length) {
        await player.discard({ cards: cards2 });
      }
      await player.loseMaxHp();
      await player.addSkills(["mashu", "shenji"]);
    },
    derivation: ["mashu", "shenji"]
  },
  shenji: {
    audio: 2,
    mod: {
      selectTarget(card, player, range) {
        if (range[1] === -1) {
          return;
        }
        if (card.name === "sha") {
          range[1] += 2;
        }
      },
      cardUsable(card, player, num) {
        if (card.name === "sha") {
          return num + 1;
        }
      }
    }
  },
  lijian: {
    audio: 2,
    audioname: ["re_diaochan"],
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.countPlayer((current) => current !== player && current.hasSex("male")) > 1;
    },
    check(card) {
      return 10 - get.value(card);
    },
    filterCard: true,
    position: "he",
    filterTarget(card, player, target) {
      if (player === target) {
        return false;
      }
      if (!target.hasSex("male")) {
        return false;
      }
      if (ui.selected.targets.length === 1) {
        return target.canUse({ name: "juedou" }, ui.selected.targets[0]);
      }
      return true;
    },
    targetprompt: ["\u5148\u51FA\u6740", "\u540E\u51FA\u6740"],
    selectTarget: 2,
    multitarget: true,
    async content(event, trigger, player) {
      const next = event.targets[1].useCard({
        card: get.autoViewAs({ name: "juedou", isCard: true }),
        targets: [event.targets[0]],
        nowuxie: true,
        noai: true
      }).set("animate", false);
      await game.delay(0.5);
      return next;
    },
    ai: {
      order: 8,
      result: {
        target(player, target) {
          if (ui.selected.targets.length === 0) {
            return -3;
          } else {
            return get.effect(target, { name: "juedou" }, ui.selected.targets[0], target);
          }
        }
      },
      expose: 0.4,
      threaten: 3
    }
  },
  biyue: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    frequent: true,
    preHidden: true,
    async content(event, trigger, player) {
      player.draw();
    }
  },
  yaowu: {
    trigger: { player: "damageBegin3" },
    audio: 2,
    filter(event, player) {
      var _a, _b;
      return ((_a = event.card) == null ? void 0 : _a.name) === "sha" && get.color(event.card) === "red" && ((_b = event.source) == null ? void 0 : _b.isIn());
    },
    forced: true,
    check() {
      return false;
    },
    async content(event, trigger, player) {
      await trigger.source.chooseDrawRecover({ forced: true });
    },
    ai: {
      neg: true,
      effect: {
        target(card, player, target, current) {
          if (card.name === "sha" && get.color(card) === "red") {
            return [1, -2];
          }
        }
      }
    }
  },
  new_jiangchi: {
    audio: "jiangchi",
    trigger: {
      player: "phaseDrawEnd"
    },
    logAudio: (event, player, name, indexedData, costResult) => costResult.cost_data.control === "\u5F03\u724C" ? "jiangchi2.mp3" : "jiangchi1.mp3",
    async cost(event, trigger, player) {
      const list = ["\u5F03\u724C", "\u6478\u724C", "cancel2"];
      if (!player.hasCards("he")) {
        list.remove("\u5F03\u724C");
      }
      const { control } = await player.chooseControl({
        prompt: get.prompt2(event.skill),
        controls: list,
        ai() {
          const player2 = _status.event.player;
          if (list.includes("\u5F03\u724C")) {
            if (player2.countCards("h") > 3 && player2.countCards("h", "sha") > 1) {
              return "\u5F03\u724C";
            }
            if (player2.countCards("h", "sha") > 2) {
              return "\u5F03\u724C";
            }
          }
          if (!player2.hasCards("h", "sha")) {
            return "\u6478\u724C";
          }
          return "cancel2";
        }
      }).forResult();
      if (control === "cancel2") {
        event.result = { bool: false };
      } else {
        event.result = {
          bool: true,
          cost_data: { control }
        };
      }
    },
    async content(event, trigger, player) {
      const { control } = event.cost_data;
      if (control === "\u5F03\u724C") {
        player.addTempSkill("jiangchi2", "phaseUseEnd");
        await player.chooseToDiscard({
          position: "he",
          forced: true
        });
      } else if (control === "\u6478\u724C") {
        player.addTempSkill("new_jiangchi3", "phaseEnd");
        await player.draw();
      }
    }
  },
  new_jiangchi3: {
    mod: {
      cardEnabled(card) {
        if (card.name === "sha") {
          return false;
        }
      },
      cardRespondable(card) {
        if (card.name === "sha") {
          return false;
        }
      },
      ignoredHandcard(card, player) {
        if (get.name(card) === "sha") {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name === "phaseDiscard" && get.name(card) === "sha") {
          return false;
        }
      }
    }
  },
  xinfu_jijie: {
    enable: "phaseUse",
    usable: 1,
    audio: 2,
    async content(event, trigger, player) {
      const card = get.bottomCards()[0];
      game.cardsGotoOrdering(card);
      event.card = card;
      const { bool, targets } = await player.chooseTarget({
        forced: true,
        ai(target) {
          let att = get.attitude(_status.event.player, target);
          if (_status.event.du) {
            if (target.hasSkillTag("nodu")) {
              return 0.5;
            }
            return -att;
          }
          if (att > 0) {
            if (_status.event.player != target) {
              att += 2;
            }
            return att + Math.max(0, 5 - target.countCards("h"));
          }
          return att;
        }
      }).set("du", event.card.name === "du").set("createDialog", ["\u673A\u6377\uFF1A\u9009\u62E9\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u6B64\u724C", [card]]).forResult();
      if (bool && (targets == null ? void 0 : targets.length)) {
        const target = targets[0];
        player.line(target, "green");
        const gainEvent = target.gain({
          cards: [card],
          animate: "draw"
        });
        gainEvent.giver = player;
        await gainEvent;
      }
    },
    ai: {
      order: 7.2,
      result: {
        player: 1
      }
    }
  },
  xinfu_jiyuan: {
    trigger: {
      global: ["dying", "gainAfter", "loseAsyncAfter"]
    },
    audio: 2,
    getIndex(event, player) {
      if (event.name !== "loseAsync") {
        return [event.player];
      } else {
        return game.filterPlayer((current) => current !== player && event.getg(current).length > 0).sortBySeat();
      }
    },
    filter(event, player, triggername, target) {
      if (!(target == null ? void 0 : target.isIn())) {
        return false;
      }
      if (event.name === "dying") {
        return true;
      }
      if (event.giver !== player) {
        return false;
      }
      if (event.name === "gain") {
        return event.player != player && event.getg(target).length > 0;
      }
      return game.hasPlayer((current) => current != player && event.getg(current).length > 0);
    },
    logTarget(event, player, triggername, target) {
      return target;
    },
    check(event, player, triggername, target) {
      return get.attitude(player, target) > 0;
    },
    async content(event, trigger, player) {
      await event.targets[0].draw();
    }
  }
};
const translates = {
  caocao: "\u66F9\u64CD",
  hujia: "\u62A4\u9A7E",
  hujia_info: "\u4E3B\u516C\u6280\uFF0C\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u6216\u6253\u51FA\u4E00\u5F20\u3010\u95EA\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u4ED6\u9B4F\u52BF\u529B\u89D2\u8272\u9009\u62E9\u662F\u5426\u6253\u51FA\u4E00\u5F20\u3010\u95EA\u3011\u3002\u82E5\u6709\u89D2\u8272\u54CD\u5E94\uFF0C\u5219\u4F60\u89C6\u4E3A\u4F7F\u7528\u6216\u6253\u51FA\u4E86\u4E00\u5F20\u3010\u95EA\u3011\u3002",
  jianxiong: "\u5978\u96C4",
  jianxiong_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\u7684\u724C\u3002",
  simayi: "\u53F8\u9A6C\u61FF",
  fankui: "\u53CD\u9988",
  fankui_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u4F24\u5BB3\u6765\u6E90\u7684\u4E00\u5F20\u724C\u3002",
  guicai: "\u9B3C\u624D",
  guicai_info: "\u4E00\u540D\u89D2\u8272\u7684\u5224\u5B9A\u724C\u751F\u6548\u524D\uFF0C\u4F60\u53EF\u4EE5\u6253\u51FA\u4E00\u5F20\u624B\u724C\u4EE3\u66FF\u4E4B\u3002",
  guicai_info_guozhan: "\u4E00\u540D\u89D2\u8272\u7684\u5224\u5B9A\u724C\u751F\u6548\u524D\uFF0C\u4F60\u53EF\u4EE5\u6253\u51FA\u4E00\u5F20\u724C\u4EE3\u66FF\u4E4B\u3002",
  xiahoudun: "\u590F\u4FAF\u60C7",
  zhangliao: "\u5F20\u8FBD",
  xuzhu: "\u8BB8\u891A",
  guojia: "\u90ED\u5609",
  zhenji: "\u7504\u5B93",
  liubei: "\u5218\u5907",
  guanyu: "\u5173\u7FBD",
  zhangfei: "\u5F20\u98DE",
  zhugeliang: "\u8BF8\u845B\u4EAE",
  zhaoyun: "\u8D75\u4E91",
  machao: "\u9A6C\u8D85",
  huangyueying: "\u9EC4\u6708\u82F1",
  sunquan: "\u5B59\u6743",
  ganning: "\u7518\u5B81",
  lvmeng: "\u5415\u8499",
  huanggai: "\u9EC4\u76D6",
  zhouyu: "\u5468\u745C",
  daqiao: "\u5927\u4E54",
  luxun: "\u9646\u900A",
  sunshangxiang: "\u5B59\u5C1A\u9999",
  huatuo: "\u534E\u4F57",
  lvbu: "\u5415\u5E03",
  diaochan: "\u8C82\u8749",
  huaxiong: "\u534E\u96C4",
  xf_yiji: "\u4F0A\u7C4D",
  re_yuanshu: "\u8881\u672F",
  caozhang: "\u66F9\u5F70",
  ganglie: "\u521A\u70C8",
  tuxi: "\u7A81\u88AD",
  luoyi: "\u88F8\u8863",
  luoyi2: "\u88F8\u8863",
  tiandu: "\u5929\u5992",
  yiji: "\u9057\u8BA1",
  luoshen: "\u6D1B\u795E",
  qingguo: "\u503E\u56FD",
  rende: "\u4EC1\u5FB7",
  jijiang: "\u6FC0\u5C06",
  jijiang1: "\u6FC0\u5C06",
  jijiang2: "\u6FC0\u5C06",
  wusheng: "\u6B66\u5723",
  paoxiao: "\u5486\u54EE",
  guanxing: "\u89C2\u661F",
  kongcheng: "\u7A7A\u57CE",
  kongcheng1: "\u7A7A\u57CE",
  longdan: "\u9F99\u80C6",
  longdan1: "\u9F99\u80C6",
  longdan2: "\u9F99\u80C6",
  mashu: "\u9A6C\u672F",
  feiying: "\u98DE\u5F71",
  tieji: "\u94C1\u9A91",
  jizhi: "\u96C6\u667A",
  qicai: "\u5947\u624D",
  zhiheng: "\u5236\u8861",
  jiuyuan: "\u6551\u63F4",
  qixi: "\u5947\u88AD",
  keji: "\u514B\u5DF1",
  kurou: "\u82E6\u8089",
  yingzi: "\u82F1\u59FF",
  fanjian: "\u53CD\u95F4",
  guose: "\u56FD\u8272",
  liuli: "\u6D41\u79BB",
  qianxun: "\u8C26\u900A",
  lianying: "\u8FDE\u8425",
  xiaoji: "\u67AD\u59EC",
  jieyin: "\u7ED3\u59FB",
  qingnang: "\u9752\u56CA",
  jijiu: "\u6025\u6551",
  wushuang: "\u65E0\u53CC",
  wushuang1: "\u65E0\u53CC",
  wushuang2: "\u65E0\u53CC",
  lijian: "\u79BB\u95F4",
  biyue: "\u95ED\u6708",
  pileTop: "\u724C\u5806\u9876",
  pileBottom: "\u724C\u5806\u5E95",
  ganglie_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u5224\u5B9A\u3002\u82E5\u7ED3\u679C\u4E0D\u4E3A\u7EA2\u6843\uFF0C\u5219\u4F24\u5BB3\u6765\u6E90\u987B\u5F03\u7F6E\u4E24\u5F20\u624B\u724C\uFF0C\u5426\u5219\u5176\u53D7\u5230\u6765\u81EA\u4F60\u76841\u70B9\u4F24\u5BB3\u3002",
  tuxi_info: "\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u6539\u4E3A\u83B7\u5F97\u81F3\u591A\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u7684\u5404\u4E00\u5F20\u624B\u724C\u3002",
  luoyi_info: "\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C11\u6478\u4E00\u5F20\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u5F53\u4F60\u672C\u56DE\u5408\u5185\u4F7F\u7528\u3010\u6740\u3011\u6216\u3010\u51B3\u6597\u3011\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+1\u3002",
  tiandu_info: "\u5F53\u4F60\u7684\u5224\u5B9A\u724C\u751F\u6548\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E4B\u3002",
  yiji_info: "\u5F53\u4F60\u53D7\u52301\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u724C\u5806\u9876\u7684\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u5176\u5206\u914D\u7ED9\u4EFB\u610F\u89D2\u8272\u3002",
  luoshen_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5224\u5B9A\u3002\u82E5\u7ED3\u679C\u4E3A\u9ED1\u8272\uFF0C\u4F60\u83B7\u5F97\u5224\u5B9A\u724C\u3002\u4F60\u53EF\u91CD\u590D\u6B64\u6D41\u7A0B\uFF0C\u76F4\u5230\u51FA\u73B0\u7EA2\u8272\u7684\u5224\u5B9A\u7ED3\u679C\u3002",
  luoshen_info_guozhan: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5224\u5B9A\u3002\u82E5\u7ED3\u679C\u4E3A\u9ED1\u8272\uFF0C\u5219\u53EF\u4EE5\u7EE7\u7EED\u5224\u5B9A\uFF0C\u76F4\u5230\u51FA\u73B0\u7EA2\u8272\u7684\u5224\u5B9A\u724C\u3002\u7136\u540E\u4F60\u83B7\u5F97\u6240\u6709\u9ED1\u8272\u7684\u5224\u5B9A\u724C\u3002\uFF08\u5224\u5B9A\u7ED3\u679C\u4E3A\u9ED1\u8272\u7684\u724C\u5728\u6B64\u8FC7\u7A0B\u4E2D\u4E0D\u4F1A\u8FDB\u5165\u5F03\u724C\u5806\uFF09",
  qingguo_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u624B\u724C\u5F53\u505A\u3010\u95EA\u3011\u4F7F\u7528\u6216\u6253\u51FA\u3002",
  rende_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4EFB\u610F\u5F20\u624B\u724C\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272\u3002\u5F53\u4F60\u4EE5\u6B64\u6CD5\u4E8E\u4E00\u56DE\u5408\u5185\u7ED9\u51FA\u7B2C\u4E8C\u5F20\u724C\u65F6\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  jijiang_info: "\u4E3B\u516C\u6280\uFF0C\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u6216\u6253\u51FA\u3010\u6740\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u4ED6\u8700\u52BF\u529B\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u662F\u5426\u6253\u51FA\u4E00\u5F20\u3010\u6740\u3011\u3002\u82E5\u6709\u89D2\u8272\u54CD\u5E94\uFF0C\u5219\u4F60\u89C6\u4E3A\u4F7F\u7528\u6216\u6253\u51FA\u4E86\u6B64\u3010\u6740\u3011\u3002",
  wusheng_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u505A\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA\u3002",
  paoxiao_info: "\u9501\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6CA1\u6709\u6570\u91CF\u9650\u5236\u3002",
  guanxing_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u724C\u5806\u9876\u7684X\u5F20\u724C\uFF0C\u5E76\u5C06\u5176\u4EE5\u4EFB\u610F\u987A\u5E8F\u7F6E\u4E8E\u724C\u5806\u9876\u6216\u724C\u5806\u5E95\u3002\uFF08X\u4E3A\u5B58\u6D3B\u89D2\u8272\u6570\u4E14\u81F3\u591A\u4E3A5\uFF09",
  kongcheng_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u6CA1\u6709\u624B\u724C\u65F6\uFF0C\u4F60\u4E0D\u80FD\u6210\u4E3A\u3010\u6740\u3011\u6216\u3010\u51B3\u6597\u3011\u7684\u76EE\u6807\u3002",
  longdan_info: "\u4F60\u53EF\u4EE5\u5C06\u3010\u6740\u3011\u5F53\u505A\u3010\u95EA\u3011\uFF0C\u6216\u5C06\u3010\u95EA\u3011\u5F53\u505A\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA\u3002",
  mashu_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB\u65F6-1\u3002",
  feiying_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u89D2\u8272\u8BA1\u7B97\u4E0E\u4F60\u7684\u8DDD\u79BB\u65F6+1\u3002",
  tieji_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u8FDB\u884C\u5224\u5B9A\u3002\u82E5\u7ED3\u679C\u4E3A\u7EA2\u8272\uFF0C\u5219\u6B64\u3010\u6740\u3011\u4E0D\u53EF\u88AB\u95EA\u907F\u3002",
  jizhi_info: "\u5F53\u4F60\u4F7F\u7528\u666E\u901A\u9526\u56CA\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u3002",
  qicai_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u9526\u56CA\u724C\u65E0\u8DDD\u79BB\u9650\u5236\u3002",
  zhiheng_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\uFF0C\u7136\u540E\u6478\u7B49\u91CF\u7684\u724C\u3002",
  jiuyuan_info: "\u4E3B\u516C\u6280\uFF0C\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u5434\u52BF\u529B\u89D2\u8272\u5BF9\u4F60\u4F7F\u7528\u7684\u3010\u6843\u3011\u7684\u56DE\u590D\u503C+1\u3002",
  qixi_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u724C\u5F53\u505A\u3010\u8FC7\u6CB3\u62C6\u6865\u3011\u4F7F\u7528\u3002",
  keji_info: "\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u4E8E\u672C\u56DE\u5408\u7684\u51FA\u724C\u9636\u6BB5\u5185\u6CA1\u6709\u4F7F\u7528\u6216\u6253\u51FA\u8FC7\u3010\u6740\u3011\uFF0C\u5219\u4F60\u53EF\u4EE5\u8DF3\u8FC7\u6B64\u9636\u6BB5\u3002",
  kurou_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u6478\u4E24\u5F20\u724C\u3002",
  yingzi_info: "\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u591A\u6478\u4E00\u5F20\u724C\u3002",
  fanjian_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u9009\u62E9\u4E00\u79CD\u82B1\u8272\uFF0C\u7136\u540E\u5176\u83B7\u5F97\u4F60\u7684\u4E00\u5F20\u624B\u724C\u3002\u82E5\u5176\u4EE5\u6B64\u6CD5\u9009\u62E9\u7684\u82B1\u8272\u4E0E\u5176\u5F97\u5230\u7684\u724C\u82B1\u8272\u4E0D\u540C\uFF0C\u5219\u4F60\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  guose_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u65B9\u7247\u724C\u5F53\u505A\u3010\u4E50\u4E0D\u601D\u8700\u3011\u4F7F\u7528\u3002",
  liuli_info: "\u5F53\u4F60\u6210\u4E3A\u3010\u6740\u3011\u7684\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u5C06\u6B64\u3010\u6740\u3011\u8F6C\u79FB\u7ED9\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF08\u4E0D\u80FD\u662F\u6B64\u3010\u6740\u3011\u7684\u4F7F\u7528\u8005\uFF09\u3002",
  qianxun_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4E0D\u80FD\u6210\u4E3A\u3010\u987A\u624B\u7275\u7F8A\u3011\u548C\u3010\u4E50\u4E0D\u601D\u8700\u3011\u7684\u76EE\u6807\u3002",
  lianying_info: "\u5F53\u4F60\u5931\u53BB\u6700\u540E\u7684\u624B\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u3002",
  xiaoji_info: "\u5F53\u4F60\u5931\u53BB\u4E00\u5F20\u88C5\u5907\u533A\u5185\u7684\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E24\u5F20\u724C\u3002",
  jieyin_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E24\u5F20\u624B\u724C\u5E76\u9009\u62E9\u4E00\u540D\u5DF2\u7ECF\u53D7\u4F24\u7684\u7537\u6027\u89D2\u8272\u3002\u4F60\u4E0E\u5176\u5404\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  qingnang_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u4EE4\u4E00\u540D\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  jijiu_info: "\u4F60\u7684\u56DE\u5408\u5916\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u505A\u3010\u6843\u3011\u4F7F\u7528\u3002",
  wushuang_info: "\u9501\u5B9A\u6280\uFF0C\u2460\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u4E00\u540D\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u5176\u9700\u4F7F\u7528\u4E24\u5F20\u3010\u95EA\u3011\u624D\u80FD\u62B5\u6D88\uFF1B\u2461\u5F53\u4F60\u4F7F\u7528\u3010\u51B3\u6597\u3011\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u6216\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3010\u51B3\u6597\u3011\u7684\u76EE\u6807\u540E\uFF0C\u5176\u6BCF\u6B21\u54CD\u5E94\u9700\u6253\u51FA\u4E24\u5F20\u3010\u6740\u3011\u3002",
  lijian_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u89C6\u4E3A\u4E00\u540D\u7537\u6027\u89D2\u8272\u5BF9\u53E6\u4E00\u540D\u7537\u6027\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011\uFF08\u4E0D\u53EF\u88AB\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u54CD\u5E94\uFF09\u3002",
  biyue_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u3002",
  yaowu: "\u8000\u6B66",
  yaowu_info: "\u9501\u5B9A\u6280\uFF0C\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u7EA2\u8272\u3010\u6740\u3011\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u8BE5\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u6216\u6478\u4E00\u5F20\u724C\u3002",
  new_jiangchi: "\u5C06\u9A70",
  new_jiangchi_info: "\u6478\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1\u3001\u6478\u4E00\u5F20\u724C\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u3010\u6740\u3011\u4E14\u3010\u6740\u3011\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\u3002 2\u3001\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u51FA\u724C\u9636\u6BB5\u4F60\u4F7F\u7528\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u4F60\u53EF\u4EE5\u989D\u5916\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002",
  xinfu_jijie: "\u673A\u6377",
  xinfu_jijie_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u89C2\u770B\u724C\u5806\u5E95\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u5176\u4EA4\u7ED9\u4E00\u540D\u89D2\u8272\u3002",
  xinfu_jiyuan: "\u6025\u63F4",
  xinfu_jiyuan_info: "\u5F53\u6709\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u6216\u4F60\u5C06\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u8BE5\u89D2\u8272\u6478\u4E00\u5F20\u724C\u3002",
  ganglie_three: "\u521A\u70C8",
  ganglie_three_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u654C\u65B9\u89D2\u8272\u5224\u5B9A\u3002\u82E5\u7ED3\u679C\u4E0D\u4E3A\u2665\uFF0C\u5176\u5F03\u7F6E\u4E24\u5F20\u724C\u6216\u53D7\u5230\u6765\u81EA\u4F60\u76841\u70B9\u4F24\u5BB3\u3002",
  zhongyi: "\u5FE0\u4E49",
  zhongyi2: "\u5FE0\u4E49",
  zhongyi_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u3002\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\u6709\u3016\u5FE0\u4E49\u3017\u724C\u65F6\uFF0C\u5DF1\u65B9\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u7684\u4F24\u5BB3+1\u3002\u4E0B\u8F6E\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06\u3016\u5FE0\u4E49\u3017\u724C\u7F6E\u5165\u5F03\u724C\u5806\u3002",
  zhanshen: "\u6218\u795E",
  zhanshen_info: "\u89C9\u9192\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u573A\u4E0A\u6709\u5DF2\u6B7B\u4EA1\u7684\u5176\u4ED6\u5DF1\u65B9\u89D2\u8272\u4E14\u4F60\u5DF2\u53D7\u4F24\uFF0C\u5219\u4F60\u5F03\u7F6E\u88C5\u5907\u533A\u7684\u6B66\u5668\u724C\uFF0C\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u83B7\u5F97\u6280\u80FD\u3016\u9A6C\u672F\u3017\u548C\u3016\u795E\u621F\u3017\u3002",
  shenji: "\u795E\u621F",
  shenji_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u7684\u76EE\u6807\u6570\u4E0A\u9650+2\uFF0C\u6B21\u6570\u4E0A\u9650+1\u3002",
  rewangzun: "\u5984\u5C0A",
  rewangzun2: "\u5984\u5C0A",
  rewangzun_info: "\u9501\u5B9A\u6280\uFF0C\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u5176\u4F53\u529B\u503C\u5927\u4E8E\u4F60\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002\u7136\u540E\u82E5\u5176\u8EAB\u4EFD\u4E3A\u4E3B\u516C/\u4E3B\u5E05/\u541B\u4E3B/\u5730\u4E3B\u4E14\u660E\u7F6E\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\uFF0C\u4E14\u5176\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650-1\u3002",
  retongji: "\u540C\u75BE",
  retongji_info: "\u653B\u51FB\u8303\u56F4\u5185\u5305\u542B\u4F60\u7684\u89D2\u8272\u6210\u4E3A\u3010\u6740\u3011\u7684\u76EE\u6807\u65F6\uFF0C\u82E5\u4F60\u4E0D\u662F\u6B64\u3010\u6740\u3011\u7684\u4F7F\u7528\u8005\u6216\u76EE\u6807\uFF0C\u5176\u53EF\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u6B64\u3010\u6740\u3011\u8F6C\u79FB\u7ED9\u4F60\u3002",
  std_panfeng: "\u6807\u6F58\u51E4",
  std_panfeng_prefix: "\u6807",
  stdkuangfu: "\u72C2\u65A7",
  stdkuangfu_info: "\u9501\u5B9A\u6280\u3002\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u82E5\u5176\u4F53\u529B\u503C\uFF1A\u5C0F\u4E8E\u4F60\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\uFF1B\u4E0D\u5C0F\u4E8E\u4F60\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  ganfuren: "\u6807\u7518\u592B\u4EBA",
  ganfuren_prefix: "\u6807",
  stdshushen: "\u6DD1\u614E",
  stdshushen_info: "\u5F53\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6478\u4E00\u5F20\u724C\uFF08\u82E5\u5176\u6CA1\u6709\u624B\u724C\u5219\u6539\u4E3A\u6478\u4E24\u5F20\u724C\uFF09\u3002",
  old_re_lidian: "\u674E\u5178",
  std_yuejin: "\u6807\u4E50\u8FDB",
  std_yuejin_prefix: "\u6807",
  stdxiaoguo: "\u9A81\u679C",
  stdxiaoguo_info: "\u5176\u4ED6\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u57FA\u672C\u724C\uFF0C\u4EE4\u8BE5\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1.\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C\uFF1B2.\u53D7\u5230\u4F60\u5BF9\u5176\u9020\u6210\u76841\u70B9\u4F24\u5BB3\u3002",
  stdqingjiao: "\u8F7B\u72E1",
  stdqingjiao_info: "\u4E3B\u516C\u6280\uFF0C\u9501\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u5BF9\u5176\u4ED6\u7FA4\u52BF\u529B\u89D2\u8272\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002"
};
const characterTitles = {
  caocao: "\u9B4F\u6B66\u5E1D",
  simayi: "\u72FC\u987E\u4E4B\u9B3C",
  xiahoudun: "\u72EC\u773C\u7684\u7F57\u5239",
  zhangliao: "\u524D\u5C06\u519B",
  xuzhu: "\u864E\u75F4",
  guojia: "\u65E9\u7EC8\u7684\u5148\u77E5",
  zhenji: "\u8584\u5E78\u7684\u7F8E\u4EBA",
  liubei: "\u4E71\u4E16\u7684\u67AD\u96C4",
  guanyu: "\u7F8E\u9AEF\u516C",
  zhangfei: "\u4E07\u592B\u4E0D\u5F53",
  zhugeliang: "\u8FDF\u66AE\u7684\u4E1E\u76F8",
  zhaoyun: "\u5C11\u5E74\u5C06\u519B",
  machao: "\u4E00\u9A91\u5F53\u5343",
  huangyueying: "\u5F52\u9690\u7684\u6770\u5973",
  sunquan: "\u5E74\u8F7B\u7684\u8D24\u541B",
  ganning: "\u9526\u5E06\u6E38\u4FA0",
  lvmeng: "\u767D\u8863\u6E21\u6C5F",
  huanggai: "\u8F7B\u8EAB\u4E3A\u56FD",
  zhouyu: "\u5927\u90FD\u7763",
  daqiao: "\u77DC\u6301\u4E4B\u82B1",
  luxun: "\u5112\u751F\u96C4\u624D",
  sunshangxiang: "\u5F13\u8170\u59EC",
  huatuo: "\u795E\u533B",
  lvbu: "\u6B66\u7684\u5316\u8EAB",
  diaochan: "\u7EDD\u4E16\u7684\u821E\u59EC",
  huaxiong: "\u98DE\u626C\u8DCB\u6248",
  xf_yiji: "\u793C\u4EC1\u540C\u6E21",
  re_yuanshu: "\u91CE\u5FC3\u6E10\u589E",
  gongsunzan: "\u767D\u9A6C\u4E49\u4ECE",
  caozhang: "\u9EC4\u987B\u513F",
  std_panfeng: "\u6840\u9A9C\u4E0D\u9A6F",
  ganfuren: "\u662D\u70C8\u7687\u540E",
  old_re_lidian: "\u5B66\u800C\u4E0D\u538C",
  std_yuejin: "\u594B\u5F3A\u7A81\u56FA"
};
const characterIntro = {
  liubei: "\u5148\u4E3B\u59D3\u5218\uFF0C\u8BB3\u5907\uFF0C\u5B57\u7384\u5FB7\uFF0C\u6DBF\u90E1\u6DBF\u53BF\u4EBA\uFF0C\u6C49\u666F\u5E1D\u5B50\u4E2D\u5C71\u9756\u738B\u80DC\u4E4B\u540E\u4E5F\u3002\u4EE5\u4EC1\u5FB7\u6CBB\u5929\u4E0B\u3002",
  guanyu: "\u5B57\u4E91\u957F\uFF0C\u672C\u5B57\u957F\u751F\uFF0C\u5E76\u5DDE\u6CB3\u4E1C\u89E3\u5DDE\u4EBA\u3002\u4E94\u864E\u4E0A\u5C06\u4E4B\u9996\uFF0C\u7235\u81F3\u6C49\u5BFF\u4EAD\u4FAF\uFF0C\u8C25\u66F0\u201C\u58EE\u7F2A\u4FAF\u201D\u3002\u88AB\u5949\u4E3A\u201C\u5173\u5723\u5E1D\u541B\u201D\uFF0C\u5D07\u4E3A\u201C\u6B66\u5723\u201D\u3002",
  zhangfei: "\u5B57\u7FFC\u5FB7\uFF0C\u6DBF\u90E1\u4EBA\uFF0C\u71D5\u9894\u864E\u987B\uFF0C\u8C79\u5934\u73AF\u773C\u3002\u6709\u8BD7\u4E91\uFF1A\u201C\u957F\u5742\u5761\u5934\u6740\u6C14\u751F\uFF0C\u6A2A\u67AA\u7ACB\u9A6C\u773C\u5706\u7741\u3002\u4E00\u58F0\u597D\u4F3C\u8F70\u96F7\u9707\uFF0C\u72EC\u9000\u66F9\u5BB6\u767E\u4E07\u5175\u201D\u3002",
  zhugeliang: "\u5B57\u5B54\u660E\uFF0C\u53F7\u5367\u9F99\uFF0C\u7405\u740A\u9633\u90FD\u4EBA\uFF0C\u8700\u6C49\u4E1E\u76F8\u3002\u5728\u4E16\u65F6\u88AB\u5C01\u4E3A\u6B66\u4E61\u4FAF\uFF0C\u8C25\u66F0\u5FE0\u6B66\u4FAF\u3002\u8457\u6709\u300A\u51FA\u5E08\u8868\u300B\u3001\u300A\u8BEB\u5B50\u4E66\u300B\u7B49\u3002\u6000\u4E0D\u4E16\u4E4B\u624D\uFF0C\u4EE5\u7A7A\u57CE\u620F\u53F8\u9A6C\uFF0C\u80FD\u89C2\u661F\u8C61\u800C\u901A\u9B3C\u795E\u3002",
  zhaoyun: "\u5B57\u5B50\u9F99\uFF0C\u5E38\u5C71\u771F\u5B9A\u4EBA\u3002\u8EAB\u957F\u516B\u5C3A\uFF0C\u59FF\u989C\u96C4\u4F1F\u3002\u957F\u5742\u5761\u5355\u9A91\u6551\u963F\u6597\uFF0C\u5148\u4E3B\u4E91\uFF1A\u201C\u5B50\u9F99\u4E00\u8EAB\u90FD\u662F\u80C6\u4E5F\u3002\u201D",
  machao: "\u5B57\u5B5F\u8D77\uFF0C\u6276\u98CE\u8302\u9675\u4EBA\u3002\u9762\u5982\u51A0\u7389\uFF0C\u76EE\u5982\u6D41\u661F\uFF0C\u864E\u4F53\u733F\u81C2\uFF0C\u5F6A\u8179\u72FC\u8170\uFF0C\u58F0\u96C4\u529B\u731B\u3002\u56E0\u8863\u7740\u8BB2\u7A76\uFF0C\u4E3E\u6B62\u975E\u51E1\uFF0C\u6545\u4EBA\u79F0\u201C\u9526\u9A6C\u8D85\u201D\u3002\u9EBE\u94C1\u9A91\uFF0C\u637B\u91D1\u67AA\u3002",
  huangyueying: "\u8346\u5DDE\u6C94\u5357\u767D\u6C34\u4EBA\uFF0C\u6C94\u9633\u540D\u58EB\u9EC4\u627F\u5F66\u4E4B\u5973\uFF0C\u8BF8\u845B\u4EAE\u4E4B\u59BB\uFF0C\u8BF8\u845B\u77BB\u4E4B\u6BCD\u3002\u5BB9\u8C8C\u751A\u4E11\uFF0C\u800C\u6709\u5947\u624D\uFF1A\u4E0A\u901A\u5929\u6587\uFF0C\u4E0B\u5BDF\u5730\u7406\uFF0C\u97EC\u7565\u8FD1\u4E8E\u8BF8\u4E66\u65E0\u6240\u4E0D\u6653\uFF0C\u8BF8\u845B\u4EAE\u5728\u5357\u9633\u95FB\u5176\u8D24\u800C\u8FCE\u5A36\u3002",
  sunquan: "\u5434\u5927\u5E1D\uFF0C\u5B57\u4EF2\u8C0B\uFF0C\u5434\u90E1\u5BCC\u6625\u53BF\u4EBA\u3002\u7EDF\u9886\u5434\u4E0E\u8700\u9B4F\u4E09\u8DB3\u9F0E\u7ACB\uFF0C\u5236\u8861\u5929\u4E0B\u3002",
  ganning: "\u5B57\u5174\u9738\uFF0C\u5DF4\u90E1\u4E34\u6C5F\u4EBA\uFF0C\u7956\u7C4D\u8346\u5DDE\u5357\u9633\u90E1\u3002\u4E3A\u4EBA\u52C7\u731B\u521A\u5F3A\uFF0C\u5FE0\u5FC3\u803F\u803F\uFF0C\u52C7\u5F80\u65E0\u524D\u3002\u66FE\u5E26\u5175\u767E\u4EBA\u4E8E\u4E8C\u66F4\u5947\u88AD\u66F9\u8425\uFF0C\u5927\u632B\u5176\u9510\u6C14\u3002",
  lvmeng: "\u5B57\u5B50\u660E\uFF0C\u6C5D\u5357\u5BCC\u9642\u4EBA\u3002\u9648\u5BFF\u8BC4\u66F0\uFF1A\u201C\u5415\u8499\u52C7\u800C\u6709\u8C0B\u65AD\uFF0C\u8BC6\u519B\u8BA1\uFF0C\u8C32\u90DD\u666E\uFF0C\u64D2\u5173\u7FBD\uFF0C\u6700\u5176\u5999\u8005\u3002\u521D\u867D\u8F7B\u679C\u5984\u6740\uFF0C\u7EC8\u4E8E\u514B\u5DF1\uFF0C\u6709\u56FD\u58EB\u4E4B\u91CF\uFF0C\u5C82\u5F92\u6B66\u5C06\u800C\u5DF2\u4E4E\uFF01\u201D",
  huanggai: "\u5B57\u516C\u8986\uFF0C\u96F6\u9675\u90E1\u6CC9\u9675\u53BF\u4EBA\u3002\u5B98\u81F3\u504F\u5C06\u519B\u3001\u6B66\u9675\u592A\u5B88\u3002\u4EE5\u82E6\u8089\u8BA1\u9A97\u66F9\u5B5F\u5FB7\uFF0C\u4EB2\u5F80\u8BC8\u964D\uFF0C\u706B\u70E7\u6218\u8239\uFF0C\u91CD\u521B\u654C\u519B\u3002",
  zhouyu: "\u5B57\u516C\u747E\uFF0C\u5E90\u6C5F\u8212\u53BF\u4EBA\uFF0C\u4EFB\u4E1C\u5434\u4E09\u519B\u5927\u90FD\u7763\uFF0C\u96C4\u59FF\u82F1\u53D1\uFF0C\u4EBA\u79F0\u201C\u7F8E\u5468\u90CE\u201D\u3002\u8D64\u58C1\u4E4B\u6218\u524D\uFF0C\u5DE7\u7528\u53CD\u95F4\u8BA1\u6740\u4E86\u7CBE\u901A\u6C34\u6218\u7684\u53DB\u5C06\u8521\u7441\u3001\u5F20\u5141\u3002",
  daqiao: "\u5E90\u6C5F\u7696\u53BF\u4EBA\uFF0C\u4E3A\u4E54\u516C\u957F\u5973\uFF0C\u5B59\u7B56\u4E4B\u59BB\uFF0C\u5C0F\u4E54\u4E4B\u59CA\u3002\u4E0E\u5C0F\u4E54\u5E76\u79F0\u4E3A\u201C\u6C5F\u4E1C\u4E8C\u4E54\u201D\uFF0C\u5BB9\u8C8C\u56FD\u8272\u6D41\u79BB\u3002",
  luxun: "\u672C\u540D\u9646\u8BAE\uFF0C\u5B57\u4F2F\u8A00\uFF0C\u5434\u90E1\u5434\u53BF\u4EBA\u3002\u5386\u4EFB\u4E1C\u5434\u5927\u90FD\u7763\u3001\u4E1E\u76F8\u3002\u5434\u5927\u5E1D\u5B59\u6743\u5144\u5B59\u7B56\u4E4B\u5A7F\uFF0C\u4E16\u4EE3\u4E3A\u6C5F\u4E1C\u5927\u65CF\u3002\u4EE5\u8C26\u900A\u4E4B\u4E66\u9EBB\u75F9\u5173\u7FBD\uFF0C\u593A\u53D6\u8346\u5DDE\uFF0C\u53C8\u6709\u706B\u70E7\u8FDE\u8425\u5927\u7834\u8700\u519B\u3002",
  sunshangxiang: "\u5B59\u592B\u4EBA\uFF0C\u4E43\u5B59\u6743\u4E4B\u59B9\u3002\u5218\u5907\u5B9A\u8346\u5DDE\uFF0C\u5B59\u6743\u8FDB\u59B9\u4E0E\u5176\u7ED3\u59FB\uFF0C\u91CD\u56FA\u76DF\u597D\u3002\u5B59\u592B\u4EBA\u624D\u6377\u521A\u731B\uFF0C\u6709\u8BF8\u5144\u4E4B\u98CE\u3002\u540E\u4EBA\u4E3A\u5176\u7ACB\u5E99\uFF0C\u53F7\u66F0\u201C\u67AD\u59EC\u5E99\u201D\u3002",
  caocao: "\u9B4F\u6B66\u5E1D\u66F9\u64CD\uFF0C\u5B57\u5B5F\u5FB7\uFF0C\u5C0F\u540D\u963F\u7792\u3001\u5409\u5229\uFF0C\u6C9B\u56FD\u8C2F\u4EBA\u3002\u7CBE\u5175\u6CD5\uFF0C\u5584\u8BD7\u6B4C\uFF0C\u4E43\u6CBB\u4E16\u4E4B\u80FD\u81E3\uFF0C\u4E71\u4E16\u4E4B\u5978\u96C4\u4E5F\u3002",
  simayi: "\u664B\u5BA3\u5E1D\uFF0C\u5B57\u4EF2\u8FBE\uFF0C\u6CB3\u5185\u6E29\u4EBA\u3002\u66FE\u4EFB\u804C\u8FC7\u66F9\u9B4F\u7684\u5927\u90FD\u7763\uFF0C\u592A\u5C09\uFF0C\u592A\u5085\u3002\u5C11\u6709\u5947\u8282\uFF0C\u806A\u660E\u591A\u5927\u7565\uFF0C\u535A\u5B66\u6D3D\u95FB\uFF0C\u4F0F\u81BA\u5112\u6559\uFF0C\u4E16\u4E4B\u9B3C\u624D\u4E5F\u3002",
  xiahoudun: "\u5B57\u5143\u8BA9\uFF0C\u6C9B\u56FD\u8C2F\u4EBA\u3002\u6709\u62D4\u77E2\u5556\u775B\u4E4B\u52C7\uFF0C\u6027\u683C\u52C7\u731B\u521A\u70C8\u3002",
  zhangliao: "\u5B57\u6587\u8FDC\uFF0C\u9B4F\u96C1\u95E8\u9A6C\u9091\u4EBA\u3002\u5B98\u81F3\u524D\u5C06\u519B\u3001\u5F81\u4E1C\u5C06\u519B\u3001\u664B\u9633\u4FAF\u3002\u6B66\u529F\u9AD8\u5F3A\uFF0C\u53C8\u8C0B\u7565\u8FC7\u4EBA\uFF0C\u591A\u6B21\u5EFA\u7ACB\u5947\u529F\uFF0C\u4EE5800\u4EBA\u7A81\u88AD\u5B59\u6743\u5341\u4E07\u5927\u519B\uFF0C\u7686\u671B\u98CE\u62AB\u9761\u3002",
  xuzhu: "\u5B57\u4EF2\u5EB7\uFF0C\u8C2F\u56FD\u8C2F\u53BF\u4EBA\u3002\u548C\u5178\u97E6\u4E00\u540C\u7EDF\u7387\u7740\u66F9\u64CD\u7684\u4EB2\u536B\u961F\u201C\u864E\u536B\u519B\u201D\u3002\u56E0\u4E3A\u4ED6\u5341\u5206\u52C7\u731B\uFF0C\u6240\u4EE5\u6709\u201C\u864E\u75F4\u201D\u7684\u7EF0\u53F7\u3002\u66FE\u6709\u88F8\u8863\u6597\u9A6C\u8D85\u4E4B\u4E3E\u3002",
  guojia: "\u5B57\u5949\u5B5D\uFF0C\u988D\u5DDD\u9633\u7FDF\u4EBA\uFF0C\u5B98\u81F3\u519B\u5E08\u796D\u9152\u3002\u60DC\u5929\u5992\u82F1\u624D\uFF0C\u82F1\u5E74\u65E9\u901D\u3002\u6709\u8BD7\u4E91\uFF1A\u201C\u826F\u8BA1\u73AF\u73AF\u4E0D\u9057\u7B56\uFF0C\u6BCF\u4E34\u5236\u53D8\u6EE1\u5EA7\u60CA\u201D\u3002",
  zhenji: "\u4E2D\u5C71\u65E0\u6781\u4EBA\uFF0C\u522B\u79F0\u7504\u6D1B\u6216\u7504\u5B93\uFF0C\u8C25\u53F7\u6587\u662D\u7504\u7687\u540E\u3002\u9B4F\u6587\u5E1D\u66F9\u4E15\u7684\u6B63\u5BA4\u3002\u61C2\u8BD7\u6587\uFF0C\u6709\u503E\u56FD\u503E\u57CE\u4E4B\u8C8C\uFF0C\u300A\u6D1B\u795E\u8D4B\u300B\u5373\u662F\u66F9\u690D\u4E3A\u5979\u6240\u4F5C\u3002",
  huatuo: "\u5B57\u5143\u5316\uFF0C\u4E00\u540D\u65C9\uFF0C\u6C9B\u56FD\u8C2F\u4EBA\uFF0C\u201C\u5EFA\u5B89\u4E09\u795E\u533B\u201D\u4E4B\u4E00\u3002\u96C6\u5E73\u751F\u4E4B\u6240\u5F97\u8457\u300A\u9752\u56CA\u7ECF\u300B\uFF0C\u73B0\u5DF2\u5931\u4F20\u3002",
  lvbu: "\u5B57\u5949\u5148\uFF0C\u4E94\u539F\u90E1\u4E5D\u539F\u53BF\u4EBA\u3002\u4E09\u56FD\u7B2C\u4E00\u731B\u5C06\uFF0C\u66FE\u72EC\u529B\u6218\u5218\u5173\u5F20\u4E09\u4EBA\uFF0C\u5176\u6B66\u529B\u4E16\u4E4B\u65E0\u53CC\u3002\u65F6\u4EBA\u8BED\u66F0\uFF1A\u201C\u4EBA\u4E2D\u6709\u5415\u5E03\uFF0C\u9A6C\u4E2D\u6709\u8D64\u5154\u3002\u201D",
  diaochan: "\u4E2D\u56FD\u53E4\u4EE3\u56DB\u5927\u7F8E\u5973\u4E4B\u4E00\uFF0C\u6709\u95ED\u6708\u7F9E\u82B1\u4E4B\u8C8C\u3002\u53F8\u5F92\u738B\u5141\u4E4B\u4E49\u5973\uFF0C\u7531\u738B\u5141\u6388\u610F\u65BD\u884C\u8FDE\u73AF\u8BA1\uFF0C\u79BB\u95F4\u8463\u5353\u3001\u5415\u5E03\uFF0C\u501F\u5E03\u624B\u9664\u5353\u3002\u540E\u8C82\u8749\u6210\u4E3A\u5415\u5E03\u7684\u59BE\u3002",
  huaxiong: "\u8463\u5353\u65D7\u4E0B\u540D\u5C06\uFF0C\u81EA\u8350\u62B5\u6297\u5C71\u4E1C\u5730\u533A\u53CD\u5BF9\u8463\u5353\u7684\u8BF8\u4FAF\u8054\u519B\u4E8E\u6C5C\u6C34\u5173\u524D\uFF0C\u4ED6\u5148\u540E\u65A9\u6740\u6D4E\u5317\u76F8\u9C8D\u4FE1\u4E4B\u5F1F\u9C8D\u5FE0\u548C\u5B59\u575A\u90E8\u5C06\u7956\u8302\u3001\u4EE5\u53CA\u8881\u672F\u90E8\u5C06\u4FDE\u6D89\u548C\u97E9\u99A5\u624B\u4E0B\u6F58\u51E4\u7B49\u4EBA\uFF0C\u6700\u540E\u5173\u4E1C\u8054\u519B\u6D3E\u51FA\u5173\u7FBD\u4E0E\u4E4B\u4E00\u5BF9\u4E00\u51B3\u6597\u800C\u88AB\u6740\u3002",
  xf_yiji: "\u4F0A\u7C4D\uFF0C\u5B57\u673A\u4F2F\uFF0C\u751F\u5352\u5E74\u4E0D\u8BE6\uFF0C\u5156\u5DDE\u5C71\u9633\u90E1\uFF08\u4ECA\u5C71\u4E1C\u91D1\u4E61\u53BF\uFF09\u4EBA\uFF0C\u4E09\u56FD\u65F6\u671F\u8700\u6C49\u5B98\u5458\u3002\u5E74\u5C11\u65F6\u4F9D\u9644\u4E8E\u540C\u4E61\u5218\u8868\u3002\u5218\u5907\u843D\u96BE\u5230\u8346\u5DDE\u65F6\uFF0C\u4F0A\u7C4D\u65F6\u5E38\u62DC\u8BBF\uFF0C\u6258\u8BF7\u5218\u5907\u7167\u987E\u3002\u5EFA\u5B89\u5341\u4E09\u5E74\uFF08208\u5E74\uFF09\uFF0C\u5218\u8868\u75C5\u6B7B\uFF0C\u4F0A\u7C4D\u4FBF\u8F6C\u6295\u5218\u5907\uFF0C\u4E00\u8D77\u6E21\u6C5F\u5357\u4E0B\u3002\u5EFA\u5B89\u5341\u516D\u5E74\uFF08211\u5E74\uFF09\uFF0C\u5218\u5907\u5165\u8700\u5E2E\u52A9\u5218\u748B\uFF0C\u4F0A\u7C4D\u4EA6\u6709\u8DDF\u968F\u3002\u968F\u540E\u5218\u5907\u548C\u5218\u748B\u53CC\u65B9\u51B3\u88C2\u3002\u5EFA\u5B89\u5341\u4E5D\u5E74\uFF08214\u5E74\uFF09\uFF0C\u5218\u5907\u5E73\u5B9A\u76CA\u5DDE\uFF0C\u4EFB\u547D\u4F0A\u7C4D\u4E3A\u5DE6\u5C06\u519B\u4ECE\u4E8B\u4E2D\u90CE\uFF0C\u5176\u5F85\u9047\u6B21\u4E8E\u7B80\u96CD\u3001\u5B59\u4E7E\u7B49\u3002\u540E\u5347\u4EFB\u662D\u6587\u5C06\u519B\uFF0C\u5E76\u4E0E\u8BF8\u845B\u4EAE\u3001\u6CD5\u6B63\u3001\u5218\u5DF4\u3001\u674E\u4E25\u5171\u540C\u7F16\u5236\u300A\u8700\u79D1\u300B\u3002"
};
const characterFilters = {};
const dynamicTranslates = {};
const perfectPairs = {};
const voices = {
  "#ganfuren:die": "\u8BF7\u66FF\u6211\u7167\u987E\u597D\u963F\u6597\u2026\u2026",
  "#jianxiong1": "\u5B81\u6559\u6211\u8D1F\u5929\u4E0B\u4EBA\uFF0C\u4F11\u6559\u5929\u4E0B\u4EBA\u8D1F\u6211\uFF01",
  "#jianxiong2": "\u543E\u597D\u68A6\u4E2D\u6740\u4EBA\uFF01",
  "#hujia1": "\u9B4F\u5C06\u4F55\u5728\uFF1F",
  "#hujia2": "\u6765\u4EBA\uFF01\u62A4\u9A7E\uFF01",
  "#caocao:die": "\u9738\u4E1A\u672A\u6210\u672A\u6210\u554A\uFF01",
  "#fankui1": "\u51FA\u6765\u6DF7\uFF0C\u65E9\u665A\u8981\u8FD8\u7684\u3002",
  "#fankui2": "\u4E0B\u6B21\u6CE8\u610F\u70B9\u3002",
  "#guicai1": "\u5929\u547D\uFF1F\u54C8\u54C8\u54C8\u54C8\u2026\u2026",
  "#guicai2": "\u543E\u4E43\u5929\u547D\u4E4B\u5B50\uFF01",
  "#simayi:die": "\u96BE\u9053\u771F\u662F\u5929\u610F\u96BE\u8FDD\uFF1F",
  "#ganglie1": "\u9F20\u8F88\uFF0C\u7ADF\u6562\u4F24\u6211\uFF01",
  "#ganglie2": "\u4EE5\u5F7C\u4E4B\u9053\uFF0C\u8FD8\u65BD\u5F7C\u8EAB\uFF01",
  "#xiahoudun:die": "\u4E24\uFF0C\u4E24\u8FB9\u90FD\u770B\u4E0D\u89C1\u4E86\u2026\u2026",
  "#tuxi1": "\u54FC\uFF0C\u6CA1\u60F3\u5230\u5427\uFF01",
  "#tuxi2": "\u62FF\u6765\u5427\uFF01",
  "#zhangliao:die": "\u771F\u7684\u6CA1\u60F3\u5230\u2026\u2026",
  "#luoyi1": "\u8131\uFF01",
  "#luoyi2": "\u8C01\u6765\u4E0E\u6211\u5927\u6218\u4E09\u767E\u56DE\u5408\uFF1F",
  "#xuzhu:die": "\u51B7\uFF0C\u597D\u51B7\u554A\u2026\u2026",
  "#tiandu1": "\u7F62\u4E86\u3002",
  "#tiandu2": "\u4E5F\u597D\u3002",
  "#yiji1": "\u5C31\u8FD9\u6837\u5427\u3002",
  "#yiji2": "\u54E6\uFF1F",
  "#guojia:die": "\u54B3\uFF0C\u54B3\u2026\u2026",
  "#luoshen1": "\u9AE3\u9AF4\u516E\u82E5\u8F7B\u4E91\u4E4B\u853D\u6708\u3002",
  "#luoshen2": "\u98D8\u98D6\u516E\u82E5\u6D41\u98CE\u4E4B\u56DE\u96EA\u3002",
  "#qingguo1": "\u51CC\u6CE2\u5FAE\u6B65\uFF0C\u7F57\u889C\u751F\u5C18\u3002",
  "#qingguo2": "\u4F53\u8FC5\u98DE\u51EB\uFF0C\u98D8\u5FFD\u82E5\u795E\u3002",
  "#zhenji:die": "\u60BC\u826F\u4F1A\u4E4B\u6C38\u7EDD\u516E\uFF0C\u54C0\u4E00\u901D\u800C\u5F02\u4E61\u2026\u2026",
  "#rende1": "\u4EE5\u5FB7\u670D\u4EBA\u3002",
  "#rende2": "\u552F\u8D24\u552F\u5FB7\uFF0C\u80FD\u670D\u4E8E\u4EBA\u3002",
  "#jijiang11": "\u8700\u5C06\u4F55\u5728\uFF1F",
  "#jijiang12": "\u5C14\u7B49\u6562\u5E94\u6218\u5426\uFF1F",
  "#liubei:die": "\u8FD9\u5C31\u662F\u6843\u56ED\u5417\uFF1F",
  "#wusheng1": "\u5173\u7FBD\u5728\u6B64\uFF0C\u5C14\u7B49\u53D7\u6B7B\uFF01",
  "#wusheng2": "\u770B\u5C14\u4E43\u63D2\u6807\u5356\u9996\uFF01",
  "#guanyu:die": "\u4EC0\u4E48\uFF1F\u6B64\u5730\u540D\u53EB\u9EA6\u57CE\uFF1F",
  "#paoxiao1": "\u71D5\u4EBA\u5F20\u98DE\u5728\u6B64\uFF01",
  "#paoxiao2": "\u554A~~~\uFF01",
  "#zhangfei:die": "\u5B9E\u5728\u662F\uFF0C\u6740\u4E0D\u52A8\u4E86\u2026\u2026",
  "#guanxing1": "\u89C2\u4ECA\u591C\u5929\u8C61\uFF0C\u77E5\u5929\u4E0B\u5927\u4E8B\u3002",
  "#guanxing2": "\u77E5\u5929\u6613\uFF0C\u9006\u5929\u96BE\u3002",
  "#kongcheng11": "\uFF08\u629A\u7434\u58F0\uFF09",
  "#kongcheng12": "\uFF08\u629A\u7434\u58F0\uFF09",
  "#zhugeliang:die": "\u5C06\u661F\u9668\u843D\uFF0C\u5929\u547D\u96BE\u8FDD\u2026\u2026",
  "#longdan_sha1": "\u80FD\u8FDB\u80FD\u9000\uFF0C\u4E43\u771F\u6B63\u6CD5\u5668\uFF01",
  "#longdan_sha2": "\u543E\u4E43\u5E38\u5C71\u8D75\u5B50\u9F99\u4E5F\uFF01",
  "#longdan_sha_sp_zhaoyun1": "\u5927\u5C06\u519B\uFF0C\u5C82\u53EF\u6709\u52C7\u65E0\u8C0B\uFF1F",
  "#longdan_sha_sp_zhaoyun2": "\u4E00\u6280\u95EF\u5929\u4E0B\uFF0C\u4F55\u6709\u6240\u60E7!",
  "#zhaoyun:die": "\u8FD9\uFF0C\u5C31\u662F\u5931\u8D25\u7684\u6ECB\u5473\u5417\uFF1F",
  "#tieji1": "\u5168\u519B\u7A81\u51FB\uFF01",
  "#tieji2": "\uFF08\u9A6C\u8E44\u58F0\uFF0C\u9A6C\u53EB\u58F0\uFF09",
  "#machao:die": "\uFF08\u9A6C\u8E44\u58F0\u8FDC\u53BB\u2026\u2026\uFF09",
  "#jizhi1": "\u54FC\u54FC~",
  "#jizhi2": "\u54FC~",
  "#huangyueying:die": "\u4EAE\u2026\u2026",
  "#zhiheng1": "\u5BB9\u6211\u4E09\u601D\u3002",
  "#zhiheng2": "\u4E14\u6162\u3002",
  "#jiuyuan1": "\u6709\u6C5D\u8F85\u4F50\uFF0C\u751A\u597D\uFF01",
  "#jiuyuan2": "\u597D\u8212\u670D\u554A\u3002",
  "#sunquan:die": "\u7236\u4EB2\uFF0C\u5927\u54E5\uFF0C\u4EF2\u8C0B\u6127\u77E3\u2026\u2026",
  "#qixi1": "\u63A5\u62DB\u5427\uFF01",
  "#qixi2": "\u4F60\u7684\u724C\u592A\u591A\u5566\uFF01",
  "#ganning:die": "\u4E8C\u5341\u5E74\u540E\uFF0C\u53C8\u662F\u4E00\u6761\u597D\u6C49\u2026\u2026",
  "#keji1": "\u4E0D\u662F\u4E0D\u62A5\uFF0C\u65F6\u5019\u672A\u5230\uFF01",
  "#keji2": "\u7559\u5F97\u9752\u5C71\u5728\uFF0C\u4E0D\u6015\u6CA1\u67F4\u70E7\uFF01",
  "#lvmeng:die": "\u88AB\u770B\u7A7F\u4E86\u5417\u2026\u2026",
  "#kurou1": "\u8BF7\u97AD\u7B1E\u6211\u5427\uFF0C\u516C\u747E\uFF01",
  "#kurou2": "\u8D74\u6C64\u8E48\u706B\uFF0C\u5728\u6240\u4E0D\u8F9E\u3002",
  "#huanggai:die": "\u5931\u8840\u2026\u2026\u8FC7\u591A\u4E86\u2026\u2026",
  "#yingzi1": "\u54C8\u54C8\u54C8\u54C8\uFF01",
  "#yingzi2": "\u6C5D\u7B49\u770B\u597D\u4E86\uFF01",
  "#fanjian1": "\u75DB\u82E6\u5427\uFF0C\u5728\u4EC7\u4E0E\u6068\u7684\u5730\u72F1\u4E2D\uFF01",
  "#fanjian2": "\u6323\u624E\u5427\uFF0C\u5728\u8840\u548C\u6697\u7684\u6DF1\u6E0A\u91CC\uFF01",
  "#zhouyu:die": "\u65E2\u751F\u745C\uFF0C\u4F55\u751F\u2026\u2026",
  "#guose1": "\u8BF7\u4F11\u606F\u5427\u3002",
  "#guose2": "\u4F60\u7D2F\u4E86\u3002",
  "#liuli1": "\u4EA4\u7ED9\u4F60\u4E86~",
  "#liuli2": "\u4F60\u6765\u561B~",
  "#daqiao:die": "\u4F2F\u7B26\uFF0C\u6211\u53BB\u4E86\u2026\u2026",
  "#qianxun1": "\u5112\u751F\u8131\u5C18\uFF0C\u4E0D\u4E3A\u8D2A\u9038\u6DEB\u4E50\u4E4B\u4E8B\u3002",
  "#qianxun2": "\u8C26\u8C26\u541B\u5B50\uFF0C\u4E0D\u996E\u76D7\u6CC9\u4E4B\u6C34\u3002",
  "#lianying1": "\u724C\u4E0D\u662F\u4E07\u80FD\u7684\uFF0C\u4F46\u662F\u6CA1\u724C\u662F\u4E07\u4E07\u4E0D\u80FD\u7684\u3002",
  "#lianying2": "\u65E7\u7684\u4E0D\u53BB\uFF0C\u65B0\u7684\u4E0D\u6765\u3002",
  "#luxun:die": "\u6211\u8FD8\u662F\u592A\u5E74\u8F7B\u4E86\u2026\u2026",
  "#xiaoji1": "\u54FC\uFF01",
  "#xiaoji2": "\u770B\u6211\u7684\u5389\u5BB3\uFF01",
  "#jieyin1": "\u592B\u541B\uFF0C\u8EAB\u4F53\u8981\u7D27\u3002",
  "#jieyin2": "\u4ED6\u597D\uFF0C\u6211\u4E5F\u597D\u3002",
  "#sunshangxiang:die": "\u4E0D\uFF01\u8FD8\u4E0D\u53EF\u4EE5\u6B7B\uFF01",
  "#qingnang1": "\u65E9\u7761\u65E9\u8D77\uFF0C\u65B9\u80FD\u517B\u751F\u3002",
  "#qingnang2": "\u8D8A\u8001\u8D8A\u8981\u8865\u554A\u3002",
  "#jijiu1": "\u522B\u7D27\u5F20\uFF0C\u6709\u8001\u592B\u5462\u3002",
  "#jijiu2": "\u6551\u4EBA\u4E00\u547D\uFF0C\u80DC\u9020\u4E03\u7EA7\u6D6E\u5C60\u3002",
  "#huatuo:die": "\u533B\u8005\u2026\u2026\u4E0D\u80FD\u81EA\u533B\u554A\u2026\u2026",
  "#wushuang1": "\u8C01\u80FD\u6321\u6211\uFF01",
  "#wushuang2": "\u795E\u6321\u6740\u795E\uFF0C\u4F5B\u6321\u6740\u4F5B\uFF01",
  "#lvbu:die": "\u4E0D\u53EF\u80FD\uFF01",
  "#lijian1": "\u55EF\u5475\u5475~~\u5475\u5475~~",
  "#lijian2": "\u592B\u541B\uFF0C\u4F60\u8981\u66FF\u59BE\u8EAB\u505A\u4E3B\u554A\u2026\u2026",
  "#biyue1": "\u5931\u793C\u4E86~",
  "#biyue2": "\u7FA1\u6155\u5427~",
  "#diaochan:die": "\u7236\u4EB2\u5927\u4EBA\uFF0C\u5BF9\u4E0D\u8D77\u2026\u2026",
  "#yaowu1": "\u5927\u4EBA\u6709\u5927\u91CF\uFF0C\u4E0D\u548C\u4F60\u8BA1\u8F83\uFF01",
  "#yaowu2": "\u54FC\uFF0C\u5148\u8BA9\u4F60\u5C1D\u70B9\u751C\u5934\uFF01",
  "#huaxiong:die": "\u8FD9\uFF0C\u600E\u4E48\u53EF\u80FD\u2026\u2026",
  "#yicong1": "\u51B2\u554A\uFF01",
  "#yicong2": "\u4F17\u5C06\u542C\u4EE4\uFF0C\u6392\u597D\u9635\u52BF\uFF0C\u5FA1\u654C\uFF01",
  "#gongsunzan:die": "\u6211\u519B\u5C06\u8D25\uFF0C\u6211\u5DF2\u65E0\u989C\u82DF\u6D3B\u4E8E\u4E16\u2026\u2026",
  "#xinfu_jijie1": "\u4E00\u62DC\u4E00\u8D77\uFF0C\u672A\u8DB3\u4E3A\u52B3\u3002",
  "#xinfu_jijie2": "\u8BC6\u8A00\u89C2\u884C\uFF0C\u65B9\u80FD\u96CD\u5BB9\u98CE\u8BAE\u3002",
  "#xinfu_jiyuan1": "\u516C\u82E5\u8F9E\uFF0C\u5FC5\u906D\u8521\u7441\u4E4B\u5BB3\u77E3\u3002",
  "#xinfu_jiyuan2": "\u5F62\u52BF\u5371\u6025\uFF0C\u8FD8\u8BF7\u901F\u884C\u3002",
  "#xf_yiji:die": "\u672A\u80FD\uFF0C\u6551\u5F97\u5218\u516C\u8131\u9669\u2026\u2026",
  "#wangzun1": "\u771F\u547D\u5929\u5B50\uFF0C\u516B\u65B9\u62DC\u670D\u3002",
  "#wangzun2": "\u5F52\u987A\u4E8E\u6211\uFF0C\u5C01\u7235\u8D4F\u5730\uFF01",
  "#tongji1": "\u5F11\u541B\u4E4B\u7F6A\uFF0C\u5F53\u8BDB\u4E5D\u65CF\uFF01",
  "#tongji2": "\u4F60\uFF0C\u4F60\u8FD9\u662F\u53CD\u5566\uFF01",
  "#re_yuanshu:die": "\u628A\u7389\u73BA\uFF0C\u8FD8\u7ED9\u6211\u2026\u2026"
};
const characterSort = {
  standard_2008: ["caocao", "simayi", "xiahoudun", "zhangliao", "xuzhu", "guojia", "zhenji", "liubei", "guanyu", "zhangfei", "zhugeliang", "zhaoyun", "machao", "huangyueying", "sunquan", "ganning", "lvmeng", "huanggai", "zhouyu", "daqiao", "luxun", "sunshangxiang", "huatuo", "lvbu", "diaochan"],
  standard_2013: ["old_re_lidian", "huaxiong", "re_yuanshu"],
  standard_2019: ["gongsunzan", "xf_yiji"],
  standard_2023: ["std_panfeng", "ganfuren", "std_yuejin"]
};
const characterSortTranslate = {
  standard_2008: "2008\u7248\u6807\u51C6\u5305",
  standard_2013: "2013\u7248\u6807\u51C6\u5305",
  standard_2019: "2019\u7248\u6807\u51C6\u5305",
  standard_2023: "2023\u7248\u6807\u51C6\u5305"
};
game.import("character", function() {
  return {
    name: "standard",
    connect: true,
    character: { ...characters },
    characterSort: {
      standard: characterSort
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
