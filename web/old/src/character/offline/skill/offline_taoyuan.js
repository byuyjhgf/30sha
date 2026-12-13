import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //桃园挽歌
  //铠甲合体
  _taoyuanwange: {
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    filter(event, player) {
      if (event.name === "phase" && game.phaseNumber !== 0) {
        return false;
      }
      return Object.keys(lib.skill._taoyuanwange.getEquip).some((name) => get.nameList(player).includes(name));
    },
    direct: true,
    getEquip: {
      ty_liubei: ["dilu", "ty_feilongduofeng"],
      ty_luxun: ["shangfangbaojian"],
      ty_sunquan: ["qingmingjian"]
    },
    getAudio: {
      ty_liubei: "jizhao2",
      ty_luxun: "nzry_cuike2",
      ty_sunquan: "sbzhiheng2"
    },
    async content(event, trigger, player) {
      const list = get.nameList(player);
      const info = lib.skill._taoyuanwange;
      const names = Object.keys(info.getEquip);
      for (const name of names) {
        if (list.includes(name)) {
          const equips = [];
          for (const card of info.getEquip[name]) {
            const cardx = get.cardPile((cardx2) => cardx2.name === card && player.canEquip(cardx2));
            if (cardx) {
              equips.push(cardx);
            }
          }
          if (equips.length) {
            game.broadcastAll((audio) => {
              if (lib.config.background_speak) {
                game.playAudio("skill", audio);
              }
            }, info.getAudio[name]);
            player.$gain2(equips);
            await player.equip(equips);
          }
        }
      }
    }
  },
  //刺客×4
  //孩子们，我分身了
  tyliupo: {
    mark: true,
    zhuanhuanji: true,
    marktext: "\u262F",
    intro: {
      content(storage, player, skill) {
        if (storage) {
          return "\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE4\u672C\u8F6E\u6240\u6709\u6240\u6709\u5373\u5C06\u9020\u6210\u7684\u4F24\u5BB3\u5747\u89C6\u4E3A\u4F53\u529B\u6D41\u5931";
        }
        return "\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE4\u6240\u6709\u89D2\u8272\u4E0D\u80FD\u4F7F\u7528\u3010\u6843\u3011";
      }
    },
    trigger: {
      player: "phaseBegin"
    },
    logTarget: () => game.players,
    async content(event, trigger, player) {
      player.changeZhuanhuanji(event.name);
      const skill = `${event.name}_${player.storage[event.name] ? "wansha" : "jueqing"}`;
      for (const i of game.players) {
        i.addTempSkill(skill, "roundStart");
      }
    },
    subSkill: {
      wansha: {
        charlotte: true,
        mod: {
          cardSavable(card, player) {
            if (card.name === "tao") {
              return false;
            }
          },
          cardEnabled(card, player) {
            if (card.name === "tao") {
              return false;
            }
          }
        },
        mark: true,
        marktext: '<span style="text-decoration: line-through;">\u6843</span>',
        intro: {
          content: "\u4E0D\u80FD\u4F7F\u7528\u6843"
        }
      },
      jueqing: {
        trigger: { player: "damageBefore" },
        forced: true,
        charlotte: true,
        async content(event, trigger, player) {
          trigger.cancel();
          trigger.player.loseHp(trigger.num);
        },
        ai: {
          jueqing: true
        },
        mark: true,
        marktext: '<span style="text-decoration: line-through;">\u4F24</span>',
        intro: {
          content: "\u9020\u6210\u4F24\u5BB3\u6539\u4E3A\u5931\u53BB\u4F53\u529B"
        }
      }
    }
  },
  tyzhuiling: {
    trigger: {
      global: "loseHpEnd"
    },
    filter(event, player) {
      return player.countMark("tyzhuiling") < 3 && event.num > 0;
    },
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      const num = Math.min(3 - player.countMark(event.name), trigger.num);
      player.addMark(event.name, num);
    },
    marktext: "\u9B42",
    intro: {
      name: "\u9B42",
      content: "mark"
    },
    mod: {
      cardUsableTarget(card, player, target) {
        if (!target.countCards("h")) {
          return Infinity;
        }
      },
      targetInRange(card, player, target) {
        if (!target.countCards("h")) {
          return true;
        }
      }
    }
  },
  tyxihun: {
    trigger: { global: "roundEnd" },
    forced: true,
    async content(event, trigger, player) {
      for (const target of game.players) {
        if (target === player) {
          continue;
        }
        const result2 = await target.chooseToDiscard(2, "h", "\u5F03\u7F6E\u4E24\u5F20\u624B\u724C\uFF0C\u6216\u70B9\u53D6\u6D88\u5931\u53BB1\u70B9\u4F53\u529B").set("ai", (card) => {
          const player2 = get.player();
          if (get.effect(player2, { name: "losehp" }, player2, player2) > 0) {
            return 0;
          }
          return 6 - get.value(card);
        }).forResult();
        if (!result2.bool) {
          await target.loseHp();
        }
      }
      if (!player.hasMark("tyzhuiling")) {
        return;
      }
      const list = [];
      for (let i = 1; i <= player.countMark("tyzhuiling"); i++) {
        list.push(get.cnNumber(i, true));
      }
      const result = await player.chooseControl(list).set("prompt", "\u5438\u9B42\uFF1A\u9009\u62E9\u8981\u79FB\u53BB\u7684\u201C\u9B42\u201D\u6570").set("ai", () => {
        const player2 = get.player();
        return get.cnNumber(Math.max(1, Math.min(player2.countMark("tyzhuiling"), player2.getDamagedHp())), true);
      }).forResult();
      const num = result.index + 1;
      player.removeMark("tyzhuiling", num);
      if (player.isDamaged()) {
        await player.recover(num);
      }
    }
  },
  tyxianqi: {
    global: "tyxianqi_damage",
    subSkill: {
      damage: {
        enable: "phaseUse",
        usable: 1,
        prompt: "\u5F03\u7F6E\u4E24\u5F20\u724C\u6216\u5BF9\u81EA\u8EAB\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u4EE4\u6709\u3010\u732E\u6C14\u3011\u7684\u5176\u4ED6\u89D2\u8272\u53D7\u52301\u70B9\u4F24\u5BB3",
        filterCard: true,
        position: "he",
        selectCard: [0, 2],
        filter(event, player) {
          return game.hasPlayer((current) => current.hasSkill("tyxianqi") && current !== player);
        },
        filterTarget(card, player, target) {
          var _a;
          if (((_a = ui.selected.cards) == null ? void 0 : _a.length) === 1) {
            return false;
          }
          return target.hasSkill("tyxianqi") && target !== player;
        },
        selectTarget() {
          var _a;
          if (((_a = ui.selected.cards) == null ? void 0 : _a.length) === 1) {
            return 114514;
          }
          return -1;
        },
        chessForceAll: true,
        check(card) {
          const player = get.player();
          if (get.damageEffect(player, player, player) > 0) {
            return 0;
          }
          return 8 - get.value(card);
        },
        complexTarget: true,
        async contentBefore(event, trigger, player) {
          if (!event.cards || !event.cards.length) {
            await player.damage();
          }
        },
        async content(event, trigger, player) {
          await event.target.damage();
        },
        ai: {
          order: 6,
          result: {
            player(player, target) {
              if (ui.selected.cards.length) {
                return 0;
              }
              if (player.hp >= target.hp) {
                return -0.9;
              }
              if (player.hp <= 2) {
                return -10;
              }
              return -2;
            },
            target(player, target) {
              if (!ui.selected.cards.length) {
                if (player.hp < 2) {
                  return 0;
                }
                if (player.hp === 2 && target.hp >= 2) {
                  return 0;
                }
                if (target.hp > player.hp) {
                  return 0;
                }
              }
              return get.damageEffect(target, player);
            }
          }
        }
      }
    }
  },
  tyfansheng: {
    trigger: {
      player: "dying"
    },
    filter(event, player) {
      return game.getAllGlobalHistory("everything", (evt) => evt.name === "dying" && evt.player === player).indexOf(event) === 0;
    },
    forced: true,
    skillAnimation: true,
    animationColor: "metal",
    async content(event, trigger, player) {
      await player.recoverTo(1);
      for (const target of game.players) {
        if (target === player) {
          continue;
        }
        const list = [];
        if (target.countCards("h")) {
          list.push("\u624B\u724C\u533A");
        }
        if (target.countCards("e")) {
          list.push("\u88C5\u5907\u533A");
        }
        if (list.length === 0) {
          continue;
        }
        let result;
        if (list.length === 1) {
          result = { control: list[0] };
        } else {
          result = await target.chooseControl(list).set("prompt", "\u8FD4\u751F\uFF1A\u5F03\u7F6E\u4E00\u4E2A\u533A\u57DF\u7684\u6240\u6709\u724C").set("ai", () => [0, 1].randomGet()).forResult();
        }
        const pos = result.control === "\u624B\u724C\u533A" ? "h" : "e";
        const cards = target.getCards(pos);
        if (cards.length) {
          await target.discard(cards);
        }
      }
    }
  },
  tyansha: {
    inherit: "tysiji",
    trigger: { global: "phaseBegin" },
    filter(event, player) {
      return player.countCards("hes") && player.canUse(
        {
          name: "sha",
          nature: "stab"
        },
        event.player
      );
    },
    group: "tyansha_range",
    subSkill: {
      range: {
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          var _a;
          return event.skill === "tyansha_backup" && ((_a = event.targets) == null ? void 0 : _a.some((current) => current.isIn() && !player.getStorage("tyansha_effect").includes(current)));
        },
        firstDo: true,
        silent: true,
        async content(event, trigger, player) {
          player.addTempSkill("tyansha_effect", "roundStart");
          player.markAuto(
            "tyansha_effect",
            trigger.targets.filter((current) => current.isIn() && !player.getStorage("tyansha_effect").includes(current))
          );
        }
      },
      backup: {
        filterCard(card) {
          return get.itemtype(card) === "card";
        },
        viewAs: {
          name: "sha",
          nature: "stab"
        },
        selectCard: 1,
        position: "hes",
        ai1(card) {
          return 7 - get.value(card);
        },
        log: false
      },
      effect: {
        charlotte: true,
        onremove: true,
        mod: {
          globalTo(from, to, num) {
            if (to.getStorage("tyansha_effect").includes(from)) {
              return -Infinity;
            }
          }
        },
        intro: { content: "$\u672C\u8F6E\u8BA1\u7B97\u4E0E\u4F60\u7684\u8DDD\u79BB\u89C6\u4E3A1" }
      }
    }
  },
  tycangshen: {
    forced: true,
    trigger: {
      player: "useCardAfter"
    },
    filter(event, player) {
      return event.card.name === "sha";
    },
    async content(event, trigger, player) {
      player.tempBanSkill("tycangshen", "roundStart");
    },
    mod: {
      globalTo(from, to, num) {
        if (!to.isTempBanned("tycangshen")) {
          return num + 1;
        }
      }
    }
  },
  tyxiongren: {
    trigger: {
      source: "damageBegin1"
    },
    filter(event, player) {
      var _a;
      if (get.distance(event.player, player) <= 1) {
        return false;
      }
      return ((_a = event.card) == null ? void 0 : _a.name) === "sha";
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.num++;
    },
    mod: {
      cardUsableTarget(card, player, target) {
        if (get.distance(target, player) <= 1) {
          return Infinity;
        }
      },
      targetInRange(card, player, target) {
        if (get.distance(target, player) <= 1) {
          return true;
        }
      }
    }
  },
  tysiji: {
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      if (!event.player.hasHistory("lose", (evt) => {
        const evtx = evt.relatedEvent || evt.getParent();
        return !["useCard", "respond"].includes(evtx.name);
      })) {
        return false;
      }
      return player.countCards("hes") && player.canUse(
        {
          name: "sha",
          nature: "stab"
        },
        event.player,
        false
      );
    },
    direct: true,
    clearTime: true,
    async content(event, trigger, player) {
      const next = player.chooseToUse();
      next.set("openskilldialog", `${get.translation(event.name)}\uFF1A\u662F\u5426\u5C06\u4E00\u5F20\u724C\u5F53\u4F5C\u523A\u3010\u6740\u3011\u5BF9${get.translation(trigger.player)}\u4F7F\u7528\uFF1F`);
      next.set("norestore", true);
      next.set("_backupevent", `${event.name}_backup`);
      next.set("custom", {
        add: {},
        replace: { window() {
        } }
      });
      next.backup(`${event.name}_backup`);
      next.set("targetRequired", true);
      next.set("complexSelect", true);
      next.set("complexTarget", true);
      next.set("filterTarget", function(card, player2, target) {
        const { sourcex } = get.event();
        if (target !== sourcex && !ui.selected.targets.includes(sourcex)) {
          return false;
        }
        return lib.filter.targetEnabled.apply(this, arguments);
      });
      next.set("sourcex", trigger.player);
      next.set("addCount", false);
      next.set("logSkill", event.name);
      await next;
    },
    subSkill: {
      backup: {
        filterCard(card) {
          return get.itemtype(card) === "card";
        },
        viewAs: {
          name: "sha",
          nature: "stab"
        },
        selectCard: 1,
        position: "hes",
        ai1(card) {
          return 7 - get.value(card);
        },
        log: false
      }
    }
  },
  tydaifa: {
    inherit: "tysiji",
    filter(event, player) {
      if (!game.hasPlayer2((current) => {
        if (current === event.player) {
          return false;
        }
        if (current.hasHistory("lose", (evt) => {
          if (evt.type !== "gain") {
            return false;
          }
          const evtx = evt.getParent();
          if (evtx.giver || evtx.getParent().name === "gift") {
            return false;
          }
          const cards = evtx.getg(event.player);
          if (!cards.length) {
            return false;
          }
          const cards2 = evtx.getl(current).cards2;
          for (const card of cards2) {
            if (cards.includes(card)) {
              return true;
            }
          }
          return false;
        })) {
          return true;
        }
      })) {
        return false;
      }
      return player.countCards("hes") && player.canUse(
        {
          name: "sha",
          nature: "stab"
        },
        event.player,
        false
      );
    }
  },
  //桃神关羽
  tywushen: {
    audio: "wushen",
    enable: ["chooseToRespond", "chooseToUse"],
    filterCard(card, player) {
      return get.suit(card) === "heart";
    },
    position: "hes",
    viewAs: {
      name: "sha",
      storage: {
        tywushen: true
      }
    },
    viewAsFilter(player) {
      if (!player.countCards("hes", { suit: "heart" })) {
        return false;
      }
    },
    prompt: "\u5C06\u4E00\u5F20\u7EA2\u6843\u724C\u5F53\u6740\u4F7F\u7528\u6216\u6253\u51FA",
    check(card) {
      const val = get.value(card);
      if (_status.event.name === "chooseToRespond") {
        return 1 / Math.max(0.1, val);
      }
      return 5 - val;
    },
    ai: {
      skillTagFilter(player) {
        if (!player.countCards("hes", { suit: "heart" })) {
          return false;
        }
      },
      respondSha: true
    },
    locked: false,
    mod: {
      cardUsable(card, player) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.tywushen) {
          return Infinity;
        }
      },
      targetInRange(card, player) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.tywushen) {
          return true;
        }
      }
    },
    group: "tywushen_respond",
    subSkill: {
      respond: {
        trigger: { player: "useCard" },
        direct: true,
        forced: true,
        filter(event, player) {
          var _a, _b;
          return (_b = (_a = event.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.tywushen;
        },
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.players);
          if (trigger.addCount !== false) {
            trigger.addCount = false;
            if (player.stat[player.stat.length - 1].card.sha > 0) {
              player.stat[player.stat.length - 1].card.sha--;
            }
          }
        }
      }
    }
  },
  tywuhun: {
    audio: "wuhun2",
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return event.source && event.source.isIn();
    },
    forced: true,
    logTarget: "source",
    async content(event, trigger, player) {
      trigger.source.addMark("tywuhun", trigger.num);
    },
    group: "tywuhun_die",
    ai: {
      notemp: true,
      effect: {
        target: (card, player, target) => {
          if (!target.hasFriend()) {
            return;
          }
          const rec = get.tag(card, "recover");
          const damage = get.tag(card, "damage");
          if (!rec && !damage) {
            return;
          }
          if (damage && player.hasSkillTag("jueqing", false, target)) {
            return 1.7;
          }
          const die = [null, 1];
          for (const current of game.filterPlayer()) {
            let count = current.countMark("new_wuhun");
            if (current === player && target.hp + target.hujia > 1) {
              count++;
            }
            if (count > die[1] || count === die[1] && (!die[0] || get.attitude(target, current) < get.attitude(target, die[0]))) {
              die[0] = current;
              die[1] = count;
            }
          }
          if (!die[0]) {
            return;
          }
          if (damage) {
            return [1, 0, 1, -6 * get.sgnAttitude(player, die[0]) / Math.max(1, target.hp)];
          }
          return [1, 6 * get.sgnAttitude(player, die[0]) / Math.max(1, target.hp)];
        }
      }
    },
    marktext: "\u9B47",
    intro: {
      name: "\u68A6\u9B47",
      content: "mark",
      onunmark: true
    },
    subSkill: {
      die: {
        audio: "wuhun2",
        trigger: { player: "die" },
        filter(event, player) {
          return event.source || game.hasPlayer((current) => current !== player && current.hasMark("tywuhun"));
        },
        forced: true,
        direct: true,
        forceDie: true,
        skillAnimation: true,
        animationColor: "soil",
        async content(event, trigger, player) {
          let num = 0;
          for (const current of game.players) {
            if (current !== player && current.countMark("tywuhun") > num) {
              num = current.countMark("tywuhun");
            }
          }
          const result = await player.chooseTarget({
            forced: true,
            prompt: "\u8BF7\u9009\u62E9\u3010\u6B66\u9B42\u3011\u7684\u76EE\u6807",
            prompt2: "\u4EE4\u5176\u8FDB\u884C\u5224\u5B9A\uFF0C\u82E5\u5224\u5B9A\u7ED3\u679C\u4E0D\u4E3A\u3010\u6843\u3011\uFF0C\u5219\u5176\u6B7B\u4EA1",
            filterTarget: (card, player2, target2) => target2 !== player2 && (target2 === trigger.source || target2.countMark("tywuhun") === num),
            ai: (target2) => -get.attitude(player, target2)
          }).set("forceDie", true).set("num", num).forResult();
          if (!result.bool) {
            return;
          }
          const target = result.targets[0];
          event.target = target;
          player.logSkill("tywuhun_die", target);
          player.line(target, { color: [255, 255, 0] });
          await game.delay(2);
          const judgeResult = await target.judge({
            judge: (card) => ["tao"].includes(card.name) ? 10 : -10,
            judge2: (result2) => result2.bool === false
          }).forResult();
          if (!judgeResult.bool) {
            await target.die();
          }
        }
      }
    }
  },
  //桃神张飞
  tyshencai: {
    audio: "shencai",
    enable: "phaseUse",
    filter(event, player) {
      if (player.countMark("tyshencai") > player.countMark("shencai")) {
        return false;
      }
      return true;
    },
    filterTarget: lib.filter.notMe,
    onremove: true,
    prompt: "\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C\u5730\u72F1\u5BA1\u5224",
    async content(event, trigger, player) {
      player.addMark("tyshencai", 1, false);
      player.addTempSkill("tyshencai_used", "phaseChange");
      const next = event.target.judge();
      next.callback = lib.skill.shencai.contentx;
    },
    ai: {
      order: 8,
      result: {
        target(player, target) {
          const att = get.sgnAttitude(player, target);
          const hp = target.getHp(true) + 0.1;
          const hs = target.countCards("h") + 0.1;
          if (att < 0) {
            return att * hp * hs / 100;
          }
          return 0;
        }
      }
    },
    group: "tyshencai_wusheng",
    subSkill: {
      used: {
        onremove: ["tyshencai"],
        charlotte: true
      },
      wusheng: {
        audio: "shencai",
        enable: ["chooseToRespond", "chooseToUse"],
        filterCard(card, player) {
          return get.suit(card) === "none";
        },
        position: "hes",
        viewAs: {
          name: "sha",
          color: "none",
          suit: "none"
        },
        viewAsFilter(player) {
          if (!player.countCards("hes", { suit: "none" })) {
            return false;
          }
        },
        prompt: "\u5C06\u4E00\u5F20\u65E0\u8272\u724C\u5F53\u6740\u4F7F\u7528\u6216\u6253\u51FA",
        check(card) {
          const val = get.value(card);
          if (_status.event.name === "chooseToRespond") {
            return 1 / Math.max(0.1, val);
          }
          return 5 - val;
        },
        ai: {
          skillTagFilter(player) {
            if (!player.countCards("hes", { color: "none" })) {
              return false;
            }
          },
          respondSha: true
        }
      }
    }
  },
  tyxunshi: {
    audio: "xunshi",
    mod: {
      suit(card) {
        if (lib.skill.xunshi.isXunshi(card)) {
          return "none";
        }
      },
      targetInRange(card) {
        const suit = get.color(card);
        if (suit === "none" || suit === "unsure") {
          return true;
        }
      },
      cardUsable(card) {
        const suit = get.color(card);
        if (suit === "none" || suit === "unsure") {
          return Infinity;
        }
      }
    },
    init(player, skill) {
      player.addSkill("tyxunshi_mark");
    },
    onremove(player, skill) {
      player.removeSkill("tyxunshi_mark");
    },
    trigger: { player: "useCard2" },
    forced: true,
    filter(event, player) {
      return get.color(event.card) === "none";
    },
    async content(event, trigger, player) {
      if (player.countMark("shencai") < 4 && player.hasSkill("tyshencai", null, null, false)) {
        player.addMark("shencai", 1, false);
      }
      if (trigger.addCount !== false) {
        trigger.addCount = false;
        const stat = player.getStat().card;
        const name = trigger.card.name;
        if (typeof stat[name] === "number") {
          stat[name]--;
        }
      }
      const info = get.info(trigger.card);
      if (info.allowMultiple === false || !trigger.targets || info.multitarget) {
        return;
      }
      if (!game.hasPlayer((current) => !trigger.targets.includes(current) && lib.filter.targetEnabled2(trigger.card, player, current))) {
        return;
      }
      const prompt2 = `\u4E3A${get.translation(trigger.card)}\u589E\u52A0\u4EFB\u610F\u4E2A\u76EE\u6807`;
      const result = await player.chooseTarget({
        prompt: get.prompt("xunshi"),
        prompt2,
        filterTarget(_card, player2, target) {
          const event2 = get.event();
          return !event2.targets.includes(target) && lib.filter.targetEnabled2(event2.card, event2.player, target);
        },
        selectTarget: [1, Infinity],
        ai: (target) => get.effect(target, trigger.card, player, player)
      }).set("card", trigger.card).set("targets", trigger.targets).forResult();
      if (!result.bool) {
        return;
      }
      if (!event.isMine() && !event.isOnline()) {
        await game.delayx();
      }
      player.line(result.targets, "fire");
      trigger.targets.addArray(result.targets);
    },
    subSkill: {
      mark: {
        charlotte: true,
        trigger: {
          player: "gainAfter",
          global: "loseAsyncAfter"
        },
        filter(event, player, name) {
          return event.getg(player).length && player.countCards("h");
        },
        direct: true,
        firstDo: true,
        async content(event, trigger, player) {
          const cards1 = [];
          const cards2 = [];
          player.getCards("h").forEach((card) => {
            const bool1 = lib.skill.xunshi.isXunshi(card);
            const bool2 = card.hasGaintag("tyxunshi_tag");
            if (bool1 && !bool2) {
              cards1.add(card);
            }
            if (!bool1 && bool2) {
              cards2.add(card);
            }
          });
          if (cards1.length) {
            player.addGaintag(cards1, "tyxunshi_tag");
          }
          if (cards2.length) {
            cards2.forEach((card) => card.removeGaintag("tyxunshi_tag"));
          }
        }
      }
    }
  },
  //范强张达
  tybianta: {
    trigger: { target: "useCardToTargeted" },
    usable: 1,
    filter(event, player) {
      var _a;
      return get.is.damageCard(event.card) && ((_a = event.cards) == null ? void 0 : _a.length);
    },
    marktext: "\u6028",
    intro: {
      name: "\u6028",
      content: "expansion",
      markcount: "expansion"
    },
    init(player, skill) {
      if (player.getExpansions("tyxingsha").length) {
        for (const card of player.getExpansions("tyxingsha")) {
          card.gaintag.remove("tyxingsha");
          card.gaintag.add(skill);
        }
        player.markSkill(skill);
      }
    },
    onremove(player, skill) {
      if (!_status.event.getParent("tyxiezhan", true)) {
        const cards = player.getExpansions(skill);
        if (cards.length) {
          player.loseToDiscardpile(skill);
        }
      }
    },
    async content(event, trigger, player) {
      const next = player.addToExpansion(trigger.cards, "gain2");
      next.gaintag.add("tybianta");
      await next;
    },
    group: "tybianta_jieshu",
    subSkill: {
      jieshu: {
        trigger: {
          player: "phaseJieshuBegin"
        },
        filter(event, player) {
          return player.getExpansions("tybianta").length;
        },
        prompt2: "\u4F9D\u6B21\u4F7F\u7528\u6216\u6253\u51FA\u4F60\u6240\u6709\u7684\u201C\u6028\u201D",
        async content(event, trigger, player) {
          player.addTempSkill("tybianta_use");
          while (player.getExpansions("tybianta").length) {
            const card = player.getExpansions("tybianta")[0];
            if (player.hasUseTarget(card)) {
              const result = await player.chooseUseTarget(card).forResult();
              if (!result.bool) {
                break;
              }
            } else {
              break;
            }
          }
          player.removeSkill("tybianta_use");
        }
      },
      use: {
        enable: ["chooseToUse", "chooseToRespond"],
        filter(event, player) {
          if (!event.tybianta) {
            return false;
          }
          const card = event.tybianta;
          return event.filterCard(card, player, event);
        },
        onChooseToUse(event) {
          if (game.online) {
            return;
          }
          const player = event.player;
          if (!player.getExpansions("tybianta").length) {
            event.set("tybianta", false);
          } else {
            event.set("tybianta", player.getExpansions("tybianta")[0]);
          }
        },
        onChooseToRespond(event) {
          if (game.online) {
            return;
          }
          const player = event.player;
          if (!player.getExpansions("tybianta").length) {
            event.set("tybianta", false);
          } else {
            event.set("tybianta", player.getExpansions("tybianta")[0]);
          }
        },
        filterCard(card, player) {
          return card === _status.event.tybianta;
        },
        selectCard: -1,
        position: "x",
        viewAs(cards, player) {
          const card = _status.event.tybianta;
          if (card) {
            return card;
          }
          return null;
        },
        prompt(event, player) {
          const card = _status.event.tybianta;
          return `\u662F\u5426\u4F7F\u7528${get.translation(card)}\uFF1F`;
        },
        async precontent(event) {
          event.result.card = event.result.cards[0];
        },
        hiddenCard(player, name) {
          if (!player.getExpansions("tybianta").length) {
            return false;
          }
          return get.name(player.getExpansions("tybianta")[0], false) === name;
        },
        ai: {
          respondSha: true,
          respondShan: true,
          skillTagFilter(player, tag) {
            const name = tag.slice(7).toLowerCase();
            if (!player.getExpansions("tybianta").length) {
              return false;
            }
            return get.name(player.getExpansions("tybianta")[0], false) === name;
          }
        }
      }
    }
  },
  tybenxiang: {
    trigger: {
      source: "die"
    },
    locked: true,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.name.slice(0, -5)), lib.filter.notMe, true).set("ai", (target) => get.effect(target, { name: "draw" }, get.player(), get.player())).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await target.draw(3);
    }
  },
  tyxiezhan: {
    audio: "juesheng",
    trigger: {
      player: ["phaseUseBegin", "enterGame"],
      global: "phaseBefore"
    },
    filter(event, player) {
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    locked: true,
    async cost(event, trigger, player) {
      const list = get.nameList(player);
      let bool = trigger.name === "phaseUse";
      if (bool) {
        if (list.includes("ty_fanjiang")) {
          event.result = {
            bool: true,
            cost_data: "ty_zhangda"
          };
        } else if (list.includes("ty_zhangda")) {
          event.result = {
            bool: true,
            cost_data: "ty_fanjiang"
          };
        } else {
          bool = false;
        }
      }
      if (!bool) {
        const result = await player.chooseControl("\u8303\u7586", "\u5F20\u8FBE").set("prompt", "\u534F\u6218\uFF1A\u8BF7\u53D8\u8EAB").set("ai", () => [0, 1].randomGet()).forResult();
        event.result = {
          bool: true,
          cost_data: result.control === "\u8303\u7586" ? "ty_fanjiang" : "ty_zhangda"
        };
      }
    },
    async content(event, trigger, player) {
      let prename = player.name1;
      if (player.name2 && get.character(player.name2, 3).includes("tyxiezhan")) {
        prename = player.name2;
      }
      await player.reinitCharacter(prename, event.cost_data);
      await game.delay();
    }
  },
  tyxingsha: {
    marktext: "\u6028",
    intro: {
      name: "\u6028",
      content: "expansion",
      markcount: "expansion"
    },
    init(player, skill) {
      if (player.getExpansions("tybianta").length) {
        for (const card of player.getExpansions("tybianta")) {
          card.gaintag.remove("tybianta");
          card.gaintag.add(skill);
        }
        player.markSkill(skill);
      }
    },
    onremove(player, skill) {
      if (!_status.event.getParent("tyxiezhan", true)) {
        const cards = player.getExpansions(skill);
        if (cards.length) {
          player.loseToDiscardpile(skill);
        }
      }
    },
    enable: "phaseUse",
    filter(event, player) {
      return player.countCards("he") && !player.hasSkill("tyxingsha_used");
    },
    filterCard: true,
    selectCard: [1, 2],
    lose: false,
    discard: false,
    async content(event, trigger, player) {
      player.addTempSkill("tyxingsha_used");
      const next = player.addToExpansion(event.cards, player, "give");
      next.gaintag.add("tyxingsha");
      await next;
    },
    group: "tyxingsha_use",
    subSkill: {
      used: {
        charlotte: true
      },
      use: {
        trigger: {
          player: "phaseJieshuBegin"
        },
        filter(event, player) {
          if (!player.hasUseTarget(get.autoViewAs({ name: "sha" }, "unsure"), false)) {
            return false;
          }
          return player.getExpansions("tyxingsha").length;
        },
        async cost(event, trigger, player) {
          const result = await player.chooseButton(["\u5211\u6740\uFF1A\u662F\u5426\u5C06\u4E24\u5F20\u201C\u6028\u201D\u5F53\u4F5C\u6740\u4F7F\u7528\uFF1F", player.getExpansions("tyxingsha")], 2).set("ai", (button) => {
            const player2 = get.player();
            const eff = player2.getUseValue(get.autoViewAs({ name: "sha" }, "unsure"), false);
            if (eff <= 0) {
              return 0;
            }
            return player2.getHp() - player2.getUseValue(button.link);
          }).forResult();
          event.result = {
            bool: result.bool,
            cards: result.links
          };
        },
        async content(event, trigger, player) {
          const card = get.autoViewAs({ name: "sha" }, event.cards);
          await player.chooseUseTarget(card, event.cards, false, "nodistance");
        }
      }
    }
  },
  tyxianshou: {
    trigger: {
      source: "die"
    },
    locked: true,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.name.slice(0, -5)), lib.filter.notMe, true).set("ai", (target) => get.effect(target, { name: "recover" }, get.player(), get.player())).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      if (target.isDamaged()) {
        await target.recover(2);
      }
    }
  },
  //刘阿
  tyxiyu: {
    trigger: {
      global: "useCardToPlayered"
    },
    filter(event, player) {
      return event.isFirstTarget && (get.is.convertedCard(event.card) || get.is.virtualCard(event.card));
    },
    frequent: true,
    async content(event, trigger, player) {
      await player.draw();
    }
  },
  //谭雄
  tylengjian: {
    trigger: {
      player: "useCardToTargeted"
    },
    filter(event, player) {
      if (event.card.name !== "sha") {
        return false;
      }
      return !player.getStorage("tylengjian").includes(event.target);
    },
    intro: {
      content: "\u672C\u56DE\u5408\u5DF2\u5BF9$\u4F7F\u7528\u8FC7\u3010\u6740\u3011"
    },
    forced: true,
    logTarget: "target",
    async content(event, trigger, player) {
      const target = event.targets[0];
      if (!player.getStorage("tylengjian").length) {
        player.when({ global: "phaseEnd" }).step(async () => {
          player.unmarkSkill("tylengjian");
          delete player.storage.tylengjian;
        });
      }
      player.markAuto("tylengjian", target);
      if (player.inRange(target)) {
        const id = target.playerid;
        const map = trigger.getParent().customArgs;
        if (!map[id]) {
          map[id] = {};
        }
        if (typeof map[id].extraDamage !== "number") {
          map[id].extraDamage = 0;
        }
        map[id].extraDamage++;
      } else {
        trigger.getParent().directHit.push(target);
      }
    },
    mod: {
      targetInRange(card, player, target) {
        if (card.name === "sha" && !player.inRange(target)) {
          if (!player.getStorage("tylengjian").includes(target)) {
            return true;
          }
        }
      }
    }
  },
  tysheju: {
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      var _a;
      if (event.card.name !== "sha") {
        return false;
      }
      return (_a = event.targets) == null ? void 0 : _a.some((current) => current.isIn() && current.countDiscardableCards(player, "he"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => get.event().getTrigger().targets.includes(target) && target.countDiscardableCards(player2, "he")).set("ai", (target) => get.effect(target, { name: "guohe_copy2" }, get.player(), get.player())).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0];
      const result = await player.discardPlayerCard(target, "he", true).forResult();
      if (!(result == null ? void 0 : result.bool) || !((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
        return;
      }
      const subtype = get.subtype(result.links[0]);
      if (subtype && ["equip3", "equip4", "equip6"].includes(subtype)) {
        return;
      }
      target.addTempSkill("tysheju_range");
      target.addMark("tysheju_range", 1, false);
      if (target.inRange(player)) {
        await target.chooseToUse(
          function(card, player2, event2) {
            if (get.name(card) !== "sha") {
              return false;
            }
            return lib.filter.filterCard.apply(this, arguments);
          },
          `\u662F\u5426\u5BF9${get.translation(player)}\u4F7F\u7528\u4E00\u5F20\u6740\uFF1F`
        ).set("targetRequired", true).set("complexSelect", true).set("complexTarget", true).set("filterTarget", function(card, player2, target2) {
          if (target2 !== _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
            return false;
          }
          return lib.filter.targetEnabled.apply(this, arguments);
        }).set("sourcex", player);
      }
    },
    subSkill: {
      range: {
        charlotte: true,
        onremove: true,
        mark: true,
        intro: { content: "\u672C\u56DE\u5408\u653B\u51FB\u8303\u56F4+#" },
        mod: {
          attackFrom(from, to, distance) {
            return distance - from.countMark("tysheju_range");
          }
        }
      }
    }
  },
  //buzhi
  tyhongde: {
    audio: "hongde",
    trigger: {
      player: ["loseAfter", "gainAfter"],
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    filter(event, player) {
      let num = event.getl(player).cards2.length;
      if (event.getg) {
        num = Math.max(num, event.getg(player).length);
      }
      return num > 1;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill)).set("ai", (target) => {
        const player2 = get.player();
        const name = get.attitude(player2, target) > 0 ? "draw" : "guohe_copy2";
        return get.effect(target, { name }, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const result = await player.chooseControl("\u6478\u4E00\u5F20\u724C", "\u5F03\u7F6E\u4E00\u5F20\u724C").set("prompt", `\u4EE4${get.translation(target)}\u6267\u884C\u4E00\u9879`).set("target", target).set("ai", () => {
        const player2 = get.player();
        const target2 = get.event().target;
        const eff1 = get.effect(target2, { name: "guohe_copy2" }, player2, player2);
        const eff2 = get.effect(target2, { name: "draw" }, player2, player2);
        if (eff1 > eff2) {
          return 1;
        }
        return 0;
      }).forResult();
      if (result.index === 0) {
        await target.draw();
      } else if (target.countCards("he")) {
        await target.chooseToDiscard("he", true);
      }
    }
  },
  tydingpan: {
    audio: "dingpan",
    enable: "phaseUse",
    usable(skill, player) {
      var _a;
      return (_a = get.event().tydingpan) == null ? void 0 : _a.length;
    },
    filter(event, player) {
      return game.hasPlayer((current) => current.countCards("e"));
    },
    filterTarget(event, player, target) {
      return target.countCards("e");
    },
    onChooseToUse(event) {
      if (event.type !== "phase" || game.online) {
        return;
      }
      const list = [];
      const player = event.player;
      player.getHistory("useCard", (evt) => {
        list.add(get.type2(evt.card));
      });
      event.set("tydingpan", list);
    },
    async content(event, trigger, player) {
      const { target } = event;
      await target.draw();
      let goon = get.damageEffect(target, player, target) >= 0;
      if (!goon && target.hp >= 4 && get.attitude(player, target) < 0) {
        const es = target.getCards("e");
        goon = es.some((card) => get.equipValue(card, target) >= 8);
      }
      const result = await target.chooseControl(() => {
        if (_status.event.goon) {
          return "\u9009\u9879\u4E8C";
        }
        return "\u9009\u9879\u4E00";
      }).set("goon", goon).set("prompt", "\u5B9A\u53DB").set("choiceList", [`\u4EE4${get.translation(player)}\u5F03\u7F6E\u4F60\u4E24\u5F20\u724C`, "\u83B7\u5F97\u4F60\u88C5\u5907\u533A\u5185\u7684\u6240\u6709\u724C\u5E76\u53D7\u52301\u70B9\u4F24\u5BB3"]).forResult();
      if (result.index === 0) {
        await player.discardPlayerCard(target, "he", Math.min(target.countCards("he"), 2), true);
      } else {
        await target.gain(target.getCards("e"), "gain2");
        await target.damage();
      }
    },
    ai: {
      order: 7,
      result: {
        target(player, target) {
          if (get.damageEffect(target, player, target) >= 0) {
            return 2;
          }
          const att = get.attitude(player, target);
          if (att === 0) {
            return 0;
          }
          const es = target.getCards("e");
          if (att > 0 && (target.countCards("h") > 2 || target.needsToDiscard(1))) {
            return 0;
          }
          if (es.length === 1 && att > 0) {
            return 0;
          }
          for (const card of es) {
            const val = get.equipValue(card, target);
            if (val <= 4) {
              if (att > 0) {
                return 1;
              }
            } else if (val >= 7) {
              if (att < 0) {
                return -1;
              }
            }
          }
          return 0;
        }
      }
    }
  },
  //甘宁
  tyqixi: {
    audio: "qixi",
    inherit: "qixi",
    group: "tyqixi_nowuxie",
    subSkill: {
      nowuxie: {
        trigger: {
          player: "useCard"
        },
        filter(event, player) {
          var _a;
          if (event.card.name !== "guohe" || !get.is.convertedCard(event.card)) {
            return false;
          }
          return (_a = event.cards) == null ? void 0 : _a.some((card) => get.type(card) !== "basic");
        },
        direct: true,
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.players);
        }
      }
    }
  },
  tyfenwei: {
    skillAnimation: true,
    animationColor: "wood",
    audio: "fenwei",
    trigger: { global: "useCardToPlayered" },
    filter(event, player) {
      if (event.getParent().triggeredTargets3.length > 1) {
        return false;
      }
      if (get.type(event.card) !== "trick") {
        return false;
      }
      if (get.info(event.card).multitarget) {
        return false;
      }
      if (event.targets.length < 2) {
        return false;
      }
      return true;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), [1, trigger.targets.length], (card, player2, target) => _status.event.targets.includes(target)).set("ai", (target) => {
        const trigger2 = _status.event.getTrigger();
        if (game.phaseNumber > game.players.length * 2 && trigger2.targets.length >= game.players.length - 1 && !trigger2.excluded.includes(target)) {
          return -get.effect(target, trigger2.card, trigger2.player, _status.event.player);
        }
        return -1;
      }).set("targets", trigger.targets).forResult();
    },
    async content(event, trigger, player) {
      trigger.getParent().excluded.addArray(event.targets);
      const num = Math.max(1, player.getAllHistory("useSkill", (evt) => evt.skill === event.name).length - 1);
      const result = await player.chooseBool(`\u5931\u53BB${num}\u70B9\u4F53\u529B\uFF0C\u6216\u70B9\u53D6\u6D88\u5931\u53BB\u3010\u594B\u5A01\u3011`).set("choice", player.hp > num).forResult();
      if (result.bool) {
        await player.loseHp(num);
      } else {
        await player.removeSkills(event.name);
      }
    }
  },
  //陆逊
  tyqianshou: {
    mark: true,
    zhuanhuanji: true,
    marktext: "\u262F",
    intro: {
      content(storage) {
        if (storage) {
          return "\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u82E5\u5176\u4F53\u529B\u503C\u5927\u4E8E\u4F60\uFF0C\u6216\u5176\u672A\u5904\u4E8E\u6A2A\u7F6E\u72B6\u6001\uFF0C\u4F60\u53EF\u4EE4\u5176\u5C55\u793A\u5E76\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\uFF0C\u82E5\u6B64\u724C\u4E0D\u4E3A\u9ED1\u8272\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002";
        }
        return "\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u82E5\u5176\u4F53\u529B\u503C\u5927\u4E8E\u4F60\uFF0C\u6216\u5176\u672A\u5904\u4E8E\u6A2A\u7F6E\u72B6\u6001\uFF0C\u4F60\u53EF\u5C55\u793A\u5E76\u4EA4\u7ED9\u5176\u4E00\u5F20\u7EA2\u8272\u724C\uFF0C\u672C\u56DE\u5408\u4F60\u4E0D\u80FD\u4F7F\u7528\u624B\u724C\u4E14\u4F60\u4E0E\u5176\u4E0D\u80FD\u6210\u4E3A\u724C\u7684\u76EE\u6807\u3002";
      }
    },
    trigger: {
      global: "phaseBegin"
    },
    filter(event, player) {
      if (event.player === player) {
        return false;
      }
      if (event.player.hp <= player.hp && event.player.isLinked()) {
        return false;
      }
      if (player.storage.tyqianshou) {
        return event.player.countCards("he");
      }
      return player.countCards("he", { color: "red" });
    },
    async cost(event, trigger, player) {
      if (player.storage.tyqianshou) {
        event.result = await player.chooseBool(get.prompt2(event.skill, trigger.player)).set("choice", get.attitude(player, trigger.player) > 0 || player.hp > 1).forResult();
      } else {
        event.result = await player.chooseCard(get.prompt2(event.skill, trigger.player), "he", (card) => get.color(card) === "red").set(
          "canGive",
          (() => {
            const att = get.attitude(player, trigger.player) > 0;
            if (trigger.player.hp >= 3) {
              return att;
            }
            if (trigger.player.countCards("h") < 4) {
              return att;
            }
            return false;
          })()
        ).set("ai", (card) => {
          if (get.event().canGive) {
            return 6 - get.value(card);
          }
          return 0;
        }).forResult();
      }
      event.result.targets = [trigger.player];
    },
    async content(event, trigger, player) {
      player.changeZhuanhuanji(event.name);
      if (player.storage[event.name]) {
        await player.showCards(`${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u8C26\u5B88\u3011`, event.cards);
        await player.give(event.cards, event.targets[0]);
        player.addTempSkill("tyqianshou_use");
        for (const target of [player].concat(event.targets)) {
          target.addTempSkill("tyqianshou_target");
        }
      } else {
        const target = event.targets[0];
        const result = await target.chooseCard("he", true, `\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C\uFF0C\u82E5\u4E0D\u4E3A\u9ED1\u8272\u5176\u5931\u53BB1\u70B9\u4F53\u529B`).set("att", get.attitude(target, player)).set("ai", (card) => {
          const att = _status.event.att;
          let val = 7 - get.value(card);
          if (get.color(card) === "black") {
            val += att;
          }
          return val;
        }).forResult();
        await target.showCards(`${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u8C26\u5B88\u3011`, result.cards);
        await target.give(result.cards, player);
        if (!player.getHistory("gain", (evt) => {
          var _a;
          return ((_a = evt == null ? void 0 : evt.cards) == null ? void 0 : _a.includes(result.cards[0])) && evt.getParent(event.name) === event;
        }).length) {
          return;
        }
        if (get.color(result.cards[0]) !== "black") {
          await player.loseHp();
        }
      }
    },
    subSkill: {
      use: {
        mark: true,
        marktext: '<span style="text-decoration: line-through;">\u8C26</span>',
        mod: {
          cardEnabled2(card) {
            if (get.position(card) === "h") {
              return false;
            }
          }
        },
        charlotte: true,
        intro: {
          content: "\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u624B\u724C"
        }
      },
      target: {
        charlotte: true,
        mark: true,
        marktext: '<span style="text-decoration: line-through;">\u5B88</span>',
        intro: { content: "\u672C\u56DE\u5408\u65E0\u6CD5\u6210\u4E3A\u724C\u7684\u76EE\u6807" },
        mod: { targetEnabled: () => false }
      }
    }
  },
  tytanlong: {
    enable: "phaseUse",
    usable(skill, player) {
      return 1 + game.countPlayer((current) => current.isLinked());
    },
    filter(event, player) {
      return game.hasPlayer((current) => player.canCompare(current));
    },
    filterTarget(event, player, target) {
      return player.canCompare(target);
    },
    async content(event, trigger, player) {
      const { target } = event;
      const next = player.chooseToCompare(target);
      if (get.attitude(player, target) > 0) {
        next.set("small", true);
      }
      const result = await next.forResult();
      if (result.tie) {
        return;
      }
      const winner = result.bool ? player : target;
      const card = result[result.bool ? "target" : "player"];
      if ((winner == null ? void 0 : winner.isIn()) && card && [card].filterInD("d")) {
        let bool = get.attitude(winner, player) > 0;
        if (winner.getUseValue(card) >= 4) {
          bool = true;
        }
        const result2 = await winner.chooseBool(`\u662F\u5426\u83B7\u5F97${get.translation(card)}\u5E76\u89C6\u4E3A\u5BF9\u81EA\u5DF1\u4F7F\u7528\u4E00\u5F20\u3010\u94C1\u7D22\u8FDE\u73AF\u3011\uFF1F`).set("choice", bool).forResult();
        if (!result2.bool) {
          return;
        }
        await winner.gain(card, "gain2");
        const cardx = { name: "tiesuo", isCard: true };
        if (winner.canUse(cardx, winner)) {
          await winner.useCard(cardx, winner);
        }
      }
    },
    ai: {
      order: 7,
      result: {
        target(player, target) {
          return get.effect(target, { name: "tiesuo" }, target, target);
        }
      }
    }
  },
  tyxibei: {
    trigger: {
      global: ["gainAfter", "loseAsyncAfter"]
    },
    getIndex(event, player) {
      if (!event.getg) {
        return [];
      }
      return game.filterPlayer((current) => {
        var _a, _b;
        if (current === player) {
          return false;
        }
        if (event.name === "gain") {
          return ((_a = event.getg(current)) == null ? void 0 : _a.length) && event.notFromCardpile;
        }
        return (_b = event.getg(current)) == null ? void 0 : _b.some((card) => card.original !== "c");
      }).sortBySeat();
    },
    logTarget(event, player, name, target) {
      return target;
    },
    frequent: true,
    async content(event, trigger, player) {
      await player.draw("nodelay");
      if (!player.isPhaseUsing()) {
        return;
      }
      const result = await player.chooseCard("h", "\u662F\u5426\u5C55\u793A\u4E00\u5F20\u9526\u56CA\u724C\uFF0C\u4EE4\u6B64\u724C\u89C6\u4E3A\u3010\u706B\u70E7\u8FDE\u8425\u3011\uFF1F", (card) => get.type2(card) === "trick").set("ai", (card) => {
        const player2 = get.player();
        if (player2.getUseValue("huogong") > 0) {
          return 6 - get.value(card);
        }
        return 0;
      }).forResult();
      if (!result.bool) {
        return;
      }
      game.broadcastAll((cards) => {
        cards.forEach((card) => card.addGaintag("tyxibei"));
      }, result.cards);
      player.addTempSkill("tyxibei_viewAs");
    },
    group: "tyxibei_record",
    subSkill: {
      record: {
        trigger: { global: "gainBefore" },
        direct: true,
        filter(event, player) {
          var _a;
          if (player === event.player) {
            return false;
          }
          if ((_a = event.cards) == null ? void 0 : _a.length) {
            if (event.getParent().name === "draw") {
              return false;
            }
            for (const card of event.cards) {
              if (get.position(card) !== "c" || !get.position(card) && card.original !== "c") {
                return true;
              }
            }
          }
          return false;
        },
        async content(event, trigger, player) {
          trigger.notFromCardpile = true;
        }
      },
      viewAs: {
        mod: {
          cardname(card, player) {
            if (card.hasGaintag("tyxibei")) {
              return "lx_huoshaolianying";
            }
          }
        },
        charlotte: true,
        onremove(player) {
          player.removeGaintag("tyxibei");
        }
      }
    }
  },
  //神刘
  tylongnu: {
    mark: true,
    zhuanhuanji: true,
    marktext: "\u262F",
    intro: {
      content(storage) {
        if (storage) {
          return "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u672C\u9636\u6BB5\u5185\u4F60\u53EF\u4EE5\u5C06\u9526\u56CA\u724C\u5F53\u4F5C\u65E0\u6B21\u6570\u9650\u5236\u96F7\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA";
        }
        return "\u9501\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u672C\u9636\u6BB5\u5185\u4F60\u53EF\u4EE5\u5C06\u7EA2\u8272\u624B\u724C\u5F53\u4F5C\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u706B\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA";
      }
    },
    audio: "nzry_longnu",
    trigger: {
      player: "phaseUseBegin"
    },
    async content(event, trigger, player) {
      player.changeZhuanhuanji("tylongnu");
      await player.draw();
      if (!player.storage.tylongnu) {
        await player.loseMaxHp();
        player.addTempSkill("tylongnu_yang", "phaseUseAfter");
      } else {
        await player.loseHp();
        player.addTempSkill("tylongnu_yin", "phaseUseAfter");
      }
    },
    group: "tylongnu_change",
    subSkill: {
      change: {
        audio: "nzry_longnu",
        trigger: {
          global: "phaseBefore",
          player: "enterGame"
        },
        filter(event, player) {
          return event.name !== "phase" || game.phaseNumber === 0;
        },
        prompt2(event, player) {
          return `\u5207\u6362\u3010\u9F99\u6012\u3011\u4E3A\u72B6\u6001${player.storage.tylongnu ? "\u9634" : "\u9633"}`;
        },
        check: () => Math.random() > 0.5,
        async content(event, trigger, player) {
          player.changeZhuanhuanji("tylongnu");
        }
      },
      yang: {
        mod: {
          cardUsable(card, player) {
            var _a;
            if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.tylongnu) {
              return Infinity;
            }
          }
        },
        charlotte: true,
        locked: false,
        audio: "nzry_longnu",
        enable: ["chooseToUse", "chooseToRespond"],
        filterCard(card, player) {
          return get.type2(card) === "trick";
        },
        position: "hes",
        viewAs: {
          name: "sha",
          nature: "thunder",
          storage: {
            tylongnu: true
          }
        },
        viewAsFilter(player) {
          if (!player.countCards("hes", (card) => get.type2(card) === "trick")) {
            return false;
          }
        },
        prompt: "\u5C06\u4E00\u5F20\u9526\u56CA\u724C\u5F53\u96F7\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA",
        check(card) {
          const val = get.value(card);
          return 5 - val;
        },
        ai: {
          effect: {
            target(card, player, target, current) {
              if (get.tag(card, "respondSha") && current < 0) {
                return 0.6;
              }
            }
          },
          respondSha: true
        }
      },
      yin: {
        mod: {
          targetInRange(card) {
            var _a;
            if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.tylongnu) {
              return true;
            }
          }
        },
        charlotte: true,
        locked: false,
        audio: "nzry_longnu",
        enable: ["chooseToUse", "chooseToRespond"],
        filterCard(card, player) {
          return get.color(card) === "red";
        },
        position: "hs",
        viewAs: {
          name: "sha",
          nature: "fire",
          storage: {
            tylongnu: true
          }
        },
        viewAsFilter(player) {
          if (!player.countCards("hs", { color: "red" })) {
            return false;
          }
        },
        prompt: "\u5C06\u4E00\u5F20\u7EA2\u8272\u624B\u724C\u5F53\u706B\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA",
        check(card) {
          const val = get.value(card);
          return 5 - val;
        },
        ai: {
          effect: {
            target(card, player, target, current) {
              if (get.tag(card, "respondSha") && current < 0) {
                return 0.6;
              }
            }
          },
          respondSha: true
        }
      }
    },
    ai: {
      fireAttack: true,
      halfneg: true,
      threaten: 1.05
    }
  },
  tytaoyuan: {
    enable: "phaseUse",
    usable: 1,
    filterCard: true,
    selectCard: 2,
    position: "he",
    filterTarget: true,
    check(card) {
      return 4 - get.value(card);
    },
    async content(event, trigger, player) {
      const card = game.createCard("taoyuan", "heart", 1);
      if (card) {
        await event.target.gain(card, "gain2");
      }
    },
    ai: {
      order: 4,
      result: {
        target(player, target) {
          if (target.getUseValue("taoyuan") * get.sgnAttitude(player, target) >= player.getUseValue("wuzhong")) {
            return 1;
          }
          return 0;
        }
      }
    }
  },
  //关银屏
  tywuji: {
    skillAnimation: true,
    animationColor: "orange",
    audio: "wuji",
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    juexingji: true,
    filter(event, player) {
      return player.getStat("damage") >= 3;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.gainMaxHp();
      await player.recover();
      await player.removeSkills(["huxiao", "draghuxiao"]);
      const result = await player.chooseControl("\u83B7\u5F97\u9752\u9F99\u5200", "\u6478\u4E24\u5F20\u724C").set("prompt", "\u6B66\u7EE7\uFF1A\u9009\u62E9\u4E00\u9879").set("ai", () => 1).forResult();
      if (result.index === 0) {
        const card = game.createCard("qinglong", "spade", 5);
        if (card) {
          await player.gain(card, "gain2", "log");
        }
      } else {
        await player.draw(2);
      }
    }
  },
  //沙和尚
  tymanyong: {
    onremove: true,
    trigger: {
      player: ["phaseZhunbeiBegin", "phaseJieshuBegin"]
    },
    filter(event, player) {
      const hasCard = player.getEquips("tiejili").length > 0;
      if (event.name === "phaseZhunbei") {
        return !hasCard;
      }
      return hasCard;
    },
    async content(event, trigger, player) {
      if (trigger.name === "phaseZhunbei") {
        const card = game.createCard("tiejili", "spade", 5);
        if (card) {
          player.$gain2(card);
          await player.chooseUseTarget(card, true);
        }
      } else {
        const cards = player.getEquips("tiejili");
        if (cards == null ? void 0 : cards.length) {
          await player.discard(cards);
        }
      }
    }
  },
  //关兴
  tyconglong: {
    trigger: {
      global: ["useCard", "damageBegin1", "phaseEnd"]
    },
    filter(event, player) {
      if (event.name === "phase") {
        let num = 0;
        player.getHistory("lose", (evt) => {
          if (evt.type === "discard") {
            num += evt.cards2.length;
          }
        });
        return num >= 2;
      }
      if (!event.card || event.card.name !== "sha" || get.color(event.card) !== "red") {
        return false;
      }
      return player.countCards("he", (card) => get.type2(card) === (event.name === "damage" ? "equip" : "trick"));
    },
    frequent: true,
    async cost(event, trigger, player) {
      if (trigger.name === "phase") {
        event.result = await player.chooseBool(get.prompt(event.skill), "\u6478\u4E00\u5F20\u724C").set("frequentSkill", event.skill).forResult();
      } else {
        const eff1 = get.damageEffect(trigger.player, trigger.source, player);
        const eff2 = get.attitude(player, trigger.player);
        event.result = await player.chooseToDiscard("he", (card) => {
          const type = _status.event.typex;
          return get.type2(card) === type;
        }).set("typex", trigger.name === "damage" ? "equip" : "trick").set("prompt", get.prompt(event.skill)).set("prompt2", trigger.name === "damage" ? "\u4EE4\u6B64\u4F24\u5BB3+1" : "\u4EE4\u6B64\u724C\u4E0D\u53EF\u54CD\u5E94").set("eff", trigger.name === "damage" ? eff1 : eff2).set("ai", (card) => {
          if (get.event().eff <= 0) {
            return 0;
          }
          if (get.color(card) === "red") {
            return 4 - get.value(card);
          }
          return 8 - get.value(card);
        }).set("chooseonly", true).forResult();
      }
    },
    async content(event, trigger, player) {
      if (trigger.name === "phase") {
        await player.draw();
      } else {
        await player.discard(event.cards);
        if (trigger.name === "damage") {
          trigger.num++;
        } else {
          trigger.directHit.addArray(game.players);
        }
      }
    }
  },
  tyzhaowu: {
    trigger: { player: "damageEnd" },
    filter(event, player) {
      if (!player.countCards("he")) {
        return false;
      }
      return event.source && event.source !== player;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard("he", get.prompt2(event.skill, trigger.source)).set("ai", (card) => {
        const player2 = get.player();
        const target = get.event().getTrigger().source;
        if (get.attitude(player2, target) >= 0 || player2.getStorage("tyzhaowu").includes(target)) {
          return 0;
        }
        return 7 - get.value(card);
      }).set("chooseonly", true).forResult();
      event.result.targets = [trigger.source];
    },
    async content(event, trigger, player) {
      await player.discard(event.cards);
      player.addTempSkill("tyzhaowu_wusheng", "roundStart");
      player.markAuto("tyzhaowu_wusheng", event.targets);
    },
    subSkill: {
      wusheng: {
        mark: true,
        intro: {
          content: "\u672C\u8F6E\u53EF\u5BF9$\u4F7F\u7528\u7236\u4EB2\u7684\u529B\u91CF"
        },
        charlotte: true,
        onremove: true,
        mod: {
          targetInRange(card, player, target) {
            if (player.getStorage("tyzhaowu_wusheng").includes(target)) {
              return true;
            }
          },
          playerEnabled(card, player, target) {
            var _a;
            if (player.getStorage("tyzhaowu_wusheng").includes(target)) {
              return;
            }
            if ((_a = card.storage) == null ? void 0 : _a.tyzhaowu) {
              return false;
            }
          }
        },
        locked: false,
        audio: "new_rewusheng",
        enable: "chooseToUse",
        filterCard(card, player) {
          return get.color(card) === "red";
        },
        position: "hes",
        viewAs: {
          name: "sha",
          storage: {
            tyzhaowu: true
          }
        },
        viewAsFilter(player) {
          if (!player.countCards("hes", { color: "red" })) {
            return false;
          }
        },
        prompt: "\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u6740\u4F7F\u7528\u6216\u6253\u51FA",
        check(card) {
          const val = get.value(card);
          return 5 - val;
        },
        ai: {
          respondSha: true,
          skillTagFilter(player) {
            if (!player.countCards("hes", { color: "red" })) {
              return false;
            }
          }
        }
      }
    }
  },
  //侍从
  tyjinzhong: {
    trigger: {
      player: ["phaseUseBegin", "damageEnd"]
    },
    filter(event, player) {
      if (game.hasPlayer((i) => i.getSeatNum() === 1 || get.nameList(i).some((name) => get.rawName(name) === "\u5218\u5907"))) {
        return true;
      }
      if (player.countCards("h")) {
        return true;
      }
      return false;
    },
    seatRelated: true,
    async cost(event, trigger, player) {
      const result = await player.chooseControl("\u9009\u9879\u4E00", "\u9009\u9879\u4E8C", "cancel2").set("choiceList", ["\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u4EE4\u4E00\u53F7\u4F4D\u6216\u201C\u5218\u5907\u201D\u56DE\u590D1\u70B9\u4F53\u529B", "\u4EA4\u7ED9\u4E00\u540D\u89D2\u8272\u81F3\u591A\u4E24\u5F20\u624B\u724C"]).set("prompt", get.prompt(event.skill)).set(
        "choice",
        (() => {
          const targets = game.filterPlayer((i) => i.getSeatNum() === 1 || get.nameList(i).some((name) => get.rawName(name) === "\u5218\u5907"));
          if ((targets == null ? void 0 : targets.length) && targets.some((i) => get.attitude(player, i) > 0 && i.hp <= player.hp && i.isDamaged())) {
            return "\u9009\u9879\u4E00";
          }
          if (game.hasPlayer((i) => get.attitude(player, i) > 0 && player.countCards("h") > Math.min(2, player.hp))) {
            return "\u9009\u9879\u4E8C";
          }
          return "cancel2";
        })()
      ).set("ai", () => get.event().choice).forResult();
      if (result.control === "cancel2") {
        event.result = { bool: false };
        return;
      }
      if (result.control === "\u9009\u9879\u4E00") {
        event.result = await player.chooseTarget("\u5C3D\u5FE0\uFF1A\u662F\u5426\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u4EE4\u4E00\u53F7\u4F4D\u6216\u201C\u5218\u5907\u201D\u56DE\u590D1\u70B9\u4F53\u529B\uFF1F", (card, player2, target) => target.getSeatNum() === 1 || get.nameList(target).some((name) => get.rawName(name) === "\u5218\u5907")).set("ai", (target) => {
          const player2 = get.player();
          if (get.attitude(player2, target) <= 0) {
            return 0;
          }
          return player2.hp + 1 - target.hp;
        }).forResult();
      } else {
        event.result = await player.chooseCardTarget({
          filterCard: true,
          selectCard: [1, 2],
          position: "h",
          filterTarget: lib.filter.notMe,
          prompt: "\u5C3D\u5FE0\uFF1A\u662F\u5426\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u81F3\u591A\u4E24\u5F20\u724C\uFF1F",
          ai1(card) {
            return 8 - get.value(card);
          },
          ai2(target) {
            const player2 = _status.event.player;
            const card = ui.selected.cards[0];
            const att = get.attitude(player2, target);
            if (att <= 0) {
              return 0;
            }
            return target.getUseValue(card) + 4;
          }
        }).forResult();
      }
    },
    async content(event, trigger, player) {
      var _a;
      if (((_a = event.cards) == null ? void 0 : _a.length) > 0) {
        await player.give(event.cards, event.targets[0]);
      } else {
        await player.loseHp();
        await event.targets[0].recover();
      }
    }
  },
  //吴班
  tyyoujun: {
    audio: "dcyouzhan",
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target.countGainableCards(player, "he") && target !== player;
    },
    async content(event, trigger, player) {
      const target = event.target;
      await player.gainPlayerCard(target, "he", true);
      const result = await target.chooseBool(`\u662F\u5426\u4EE4\u4F60\u6240\u6709\u624B\u724C\u89C6\u4E3A\u6740\uFF0C\u7136\u540E\u89C6\u4E3A\u5BF9${get.translation(player)}\u4F7F\u7528\u51B3\u6597\uFF1F`).set("choice", get.effect(player, { name: "juedou" }, target, target) > 0).forResult();
      if (result.bool) {
        target.addTempSkill("tyyoujun_sha");
        const card = { name: "juedou", isCard: true };
        if (target.canUse(card, player)) {
          await target.useCard(card, player);
        }
      }
    },
    subSkill: {
      sha: {
        charlotte: true,
        mod: {
          cardname(card) {
            return "sha";
          }
        }
      }
    },
    ai: {
      order: 5,
      result: {
        target(player, target) {
          if (player.hp === 1) {
            return 0;
          }
          return get.effect(target, { name: "shunshou_copy2" }, player, target);
        }
      }
    }
  },
  tyjicheng: {
    skillAnimation: true,
    animationColor: "fire",
    limited: true,
    trigger: {
      player: "damageEnd"
    },
    filter(event, player) {
      if (player.hp > 2) {
        return false;
      }
      return event.card && get.type(event.card) === "trick";
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.chooseDrawRecover(2, true);
    }
  },
  //黄忠
  tyyizhuang: {
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.countCards("j");
    },
    check(event, player) {
      return player.hp > 1 && player.countCards("j", (card) => card.viewAs || card.name !== "xumou_jsrg");
    },
    async content(event, trigger, player) {
      await player.damage();
      await player.discardPlayerCard(player, "j", true, player.countCards("j"));
    }
  },
  //廖化
  tydangxian: {
    trigger: { player: "phaseBegin" },
    forced: true,
    audio: "dangxian",
    async content(event, trigger, player) {
      var _a;
      const cards = Array.from(ui.discardPile.childNodes).filter((card) => card.name === "sha");
      if (cards.length) {
        const result = await player.chooseButton(["\u83B7\u5F97\u4E00\u5F20\u6740", cards], true).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
          await player.gain(result.links, "gain2");
        }
      }
      game.updateRoundNumber();
      trigger.phaseList.splice(trigger.num, 0, `phaseUse|${event.name}`);
    }
  },
  tyfuli: {
    audio: "xinfuli",
    skillAnimation: true,
    animationColor: "soil",
    limited: true,
    enable: "chooseToUse",
    filter(event, player) {
      if (event.type !== "dying") {
        return false;
      }
      if (player !== event.dying) {
        return false;
      }
      return true;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.recoverTo(2);
      await player.drawTo(2);
    },
    ai: {
      order: 3,
      save: true,
      skillTagFilter(player, arg, target) {
        return player === target;
      },
      result: { player: 10 },
      threaten(player, target) {
        if (!target.storage.tyfuli) {
          return 0.9;
        }
      }
    }
  },
  //冯习
  tyqingkou: {
    audio: "twqingkou",
    trigger: {
      player: "phaseJieshuBegin"
    },
    frequent: true,
    async content(event, trigger, player) {
      const result = (await player.draw("bottom").forResult()).cards;
      await player.showCards(`${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u8F7B\u5BC7\u3011`, result);
      if ((result == null ? void 0 : result.length) !== 1) {
        return;
      }
      const list = [];
      const card = result[0];
      for (const name of lib.inpile) {
        if (get.type(name) === "trick" && get.cardNameLength(name) === player.hp) {
          list.push(["\u9526\u56CA", "", name]);
        }
      }
      list.push(["\u57FA\u672C", "", "sha"]);
      const result2 = await player.chooseButton([`\u662F\u5426\u5C06${get.translation(result)}\u5F53\u4F5C\u5176\u4E2D\u4E00\u5F20\u4F7F\u7528\uFF1F`, [list, "vcard"]]).set("filterButton", (button) => {
        const card2 = get.autoViewAs({ name: button.link[2], nature: button.link[3] }, get.event().resultCard);
        return get.player().hasUseTarget(card2);
      }).set("resultCard", [card]).set("ai", (button) => {
        const card2 = get.autoViewAs({ name: button.link[2], nature: button.link[3] }, get.event().resultCard);
        return get.player().getUseValue(card2);
      }).forResult();
      if (result2.bool && player.getCards("h").includes(card)) {
        const cardx = { name: result2.links[0][2], nature: result2.links[0][3] };
        game.broadcastAll((card2) => {
          lib.skill.tyqingkou_backup.viewAs = card2;
          lib.skill.tyqingkou_backup.prompt = `\u662F\u5426\u5C06\u6B64\u724C\u5F53\u4F5C${get.translation(card2)}\u4F7F\u7528\uFF1F`;
        }, cardx);
        const next = player.chooseToUse();
        next.set("cards", result);
        next.set("openskilldialog", `\u662F\u5426\u5C06\u6B64\u724C\u5F53\u4F5C${get.translation(cardx)}\u4F7F\u7528\uFF1F`);
        next.set("norestore", true);
        next.set("_backupevent", "tyqingkou_backup");
        next.set("custom", {
          add: {},
          replace: { window() {
          } }
        });
        next.backup("tyqingkou_backup");
        await next;
      }
    },
    subSkill: {
      backup: {
        filterCard(card) {
          return get.itemtype(card) === "card" && get.event().cards.includes(card);
        },
        position: "h",
        selectCard: 1,
        check: (card) => 7 - get.value(card),
        popname: true
      }
    }
  },
  //张南
  tyfenwu: {
    audio: "twfenwu",
    trigger: { player: "phaseZhunbeiBegin" },
    frequent: true,
    async content(event, trigger, player) {
      var _a;
      const result = (await player.draw().forResult()).cards;
      if (get.itemtype(result) !== "cards") {
        return;
      }
      await player.showCards(`${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u594B\u6B66\u3011`, result);
      if ((result == null ? void 0 : result.length) !== 1) {
        return;
      }
      const list = [];
      const card = result[0];
      for (const name of lib.inpile) {
        if (get.type(name) === "basic" && get.cardNameLength(name) === get.cardNameLength(card)) {
          list.push(["\u57FA\u672C", "", name]);
          if (name === "sha") {
            for (const nature of lib.inpile_nature) {
              list.push(["\u57FA\u672C", "", name, nature]);
            }
          }
        }
      }
      list.push(["\u9526\u56CA", "", "juedou"]);
      const result2 = await player.chooseButton([`\u662F\u5426\u5C06${get.translation(result)}\u5F53\u4F5C\u5176\u4E2D\u4E00\u5F20\u4F7F\u7528\uFF1F`, [list, "vcard"]]).set("filterButton", (button) => {
        const card2 = get.autoViewAs({ name: button.link[2], nature: button.link[3] }, get.event().resultCard);
        return get.player().hasUseTarget(card2);
      }).set("resultCard", [card]).set("ai", (button) => {
        const card2 = get.autoViewAs({ name: button.link[2], nature: button.link[3] }, get.event().resultCard);
        return get.player().getUseValue(card2);
      }).forResult();
      if (result2.bool && ((_a = result2 == null ? void 0 : result2.links) == null ? void 0 : _a.length) && player.getCards("h").includes(card)) {
        const cardx = { name: result2.links[0][2], nature: result2.links[0][3] };
        game.broadcastAll((card2) => {
          lib.skill.tyfenwu_backup.viewAs = card2;
          lib.skill.tyfenwu_backup.prompt = `\u662F\u5426\u5C06\u6B64\u724C\u5F53\u4F5C${get.translation(card2)}\u4F7F\u7528\uFF1F`;
        }, cardx);
        const next = player.chooseToUse();
        next.set("cards", result);
        next.set("openskilldialog", `\u662F\u5426\u5C06\u6B64\u724C\u5F53\u4F5C${get.translation(cardx)}\u4F7F\u7528\uFF1F`);
        next.set("norestore", true);
        next.set("_backupevent", "tyfenwu_backup");
        next.set("custom", {
          add: {},
          replace: { window() {
          } }
        });
        next.backup("tyfenwu_backup");
        await next;
      }
    },
    subSkill: {
      backup: {
        filterCard(card) {
          return get.itemtype(card) === "card" && get.event().cards.includes(card);
        },
        position: "h",
        selectCard: 1,
        check: (card) => 7 - get.value(card),
        popname: true,
        log: false
      }
    }
  },
  //赵融
  tyyuantao: {
    trigger: {
      global: "useCard"
    },
    usable: 1,
    filter(event, player) {
      if (!event.targets.length) {
        return false;
      }
      return get.type(event.card) === "basic";
    },
    check(event, player) {
      return get.effect(event.targets[0], event.card, event.player, player) > 0 && player.hp > 2;
    },
    async content(event, trigger, player) {
      trigger.effectCount++;
      player.when({ global: "phaseEnd" }).step(async () => {
        await player.loseHp();
      });
    }
  },
  //程畿
  tyzhongen: {
    trigger: {
      global: "phaseJieshuBegin"
    },
    filter(event, player) {
      return player.getHistory("gain").length + player.getHistory("lose", (evt) => {
        var _a;
        return (_a = evt.hs) == null ? void 0 : _a.length;
      }).length;
    },
    async cost(event, trigger, player) {
      const target = trigger.player;
      const goon = player.hasCard((card) => {
        if (_status.connectMode) {
          return true;
        }
        return get.name(card, player) === "sha" && game.checkMod(card, player, "unchanged", "cardEnabled2", player) !== false && lib.filter.targetEnabled2(get.autoViewAs({ name: "wuzhong" }, [card]), player, target);
      }, "hs");
      const list = [];
      if (goon) {
        list.push("\u9009\u9879\u4E00");
      }
      list.addArray(["\u9009\u9879\u4E8C", "cancel2"]);
      const result = await player.chooseControl(list).set("choiceList", [`\u5C06\u4E00\u5F20\u3010\u6740\u3011\u5F53\u3010\u65E0\u4E2D\u751F\u6709\u3011\u5BF9${get.translation(target)}\u4F7F\u7528`, `\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011`]).set("ai", () => {
        const player2 = get.event().player;
        const target2 = get.event().getTrigger().player;
        return get.effect(target2, { name: "wuzhong" }, player2, player2) > player2.getUseValue({ name: "sha" }) ? 0 : 1;
      }).forResult();
      event.result = {
        bool: result.control !== "cancel2",
        skill_popup: false,
        cost_data: result.control
      };
    },
    async content(event, trigger, player) {
      const index = event.cost_data;
      const target = trigger.player;
      if (index === "\u9009\u9879\u4E00") {
        const { bool, cards } = await player.chooseCard(
          "hes",
          true,
          (card, player2) => {
            if (get.name(card, player2) !== "sha") {
              return false;
            }
            if (!game.checkMod(card, player2, "unchanged", "cardEnabled2", player2)) {
              return false;
            }
            return lib.filter.targetEnabled2(get.autoViewAs({ name: "wuzhong" }, [card]), player2, get.event().target);
          },
          `\u5C06\u4E00\u5F20\u3010\u6740\u3011\u5F53\u4F5C\u3010\u65E0\u4E2D\u751F\u6709\u3011\u5BF9${get.translation(target)}\u4F7F\u7528`
        ).set("ai", (card) => {
          const player2 = get.event().player;
          const target2 = get.event().target;
          return get.effect(target2, get.autoViewAs({ name: "wuzhong" }, [card]), player2, player2) / Math.max(1, get.value(card));
        }).set("target", target).forResult();
        if (bool) {
          player.logSkill(event.name, target);
          await player.useCard({ name: "wuzhong" }, cards, target, false);
        }
      } else {
        await player.chooseToUse(function(card, player2, event2) {
          if (get.name(card) !== "sha") {
            return false;
          }
          return lib.filter.filterCard.apply(this, arguments);
        }, "\u5FE0\u6069\uFF1A\u662F\u5426\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1F").set("targetRequired", true).set("complexSelect", true).set("filterTarget", function(card, player2, target2) {
          return lib.filter.targetEnabled.apply(this, arguments);
        }).set("logSkill", event.name).set("addCount", false).forResult();
      }
    }
  },
  tyliebao: {
    trigger: { global: "useCardToTarget" },
    filter(event, player) {
      var _a;
      if (event.card.name !== "sha" || ((_a = event.targets) == null ? void 0 : _a.includes(player))) {
        return false;
      }
      if (!event.target.isMinHandcard()) {
        return false;
      }
      return lib.filter.targetEnabled(event.card, event.player, player);
    },
    check(event, player) {
      return get.attitude(player, event.target) > 0 && (player.hp > 2 || player.countCards("h", "shan"));
    },
    logTarget: "target",
    async content(event, trigger, player) {
      const target = event.targets[0];
      const evt = trigger.getParent();
      evt.triggeredTargets2.remove(target);
      evt.targets.remove(target);
      evt.targets.push(player);
      await player.draw();
      target.when({ global: "useCardAfter" }).filter((evt2) => evt2.card === trigger.card).step(async () => {
        if (!player.hasHistory("damage", (evtx) => evtx.getParent("useCard") === evt) && target.isDamaged()) {
          await target.recover();
        }
      });
    }
  },
  //龙果子
  tyzhuan: {
    audio: "qingbei",
    enable: "phaseUse",
    filterCard(card, player) {
      return get.name(card, player) === "sha";
    },
    filterTarget(card, player, target) {
      return target !== player && target.countCards("ej", (card2) => get.type(card2, target) === "equip");
    },
    check(card) {
      return 5 - get.value(card);
    },
    filter(event, player) {
      if (!player.countCards("he", (card) => lib.skill.tyzhuan.filterCard(card, player))) {
        return false;
      }
      return game.hasPlayer((target) => lib.skill.tyzhuan.filterTarget(event, player, target));
    },
    async content(event, trigger, player) {
      const target = event.target;
      if (!target.countCards("ej", (card) => get.type(card, target) === "equip")) {
        return;
      }
      await player.gainPlayerCard("ej", target, true).set("filterButton", (button) => get.type(button.link, get.owner(button.link)) === "equip");
    },
    ai: {
      order(item, player) {
        if (!player.hasCard((card) => player.hasValueTarget(card), "h")) {
          return 9;
        }
        return 1;
      },
      result: {
        target: -1
      }
    },
    subfrequent: ["draw"],
    group: "tyzhuan_draw",
    subSkill: {
      draw: {
        audio: "tyzhuan",
        trigger: { global: "useCardAfter" },
        filter(event, player) {
          return get.type(event.card, null, false) === "equip";
        },
        frequent: true,
        prompt2: "\u6478\u4E00\u5F20\u724C",
        async content(event, trigger, player) {
          await player.draw({ nodelay: true });
        }
      }
    }
  },
  //龙刘备
  tyqingshi: {
    trigger: { player: "phaseZhunbeiBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget([1, player.hp], get.prompt2(event.skill), (card, player2, target) => target.countCards("h")).set("ai", (target) => Math.max(0.1, get.attitude(get.player(), target))).forResult();
    },
    async content(event, trigger, player) {
      await player.chooseToDebate(event.targets.sortBySeat()).set("callback", lib.skill.tyqingshi.callback);
    },
    async callback(event, trigger, player) {
      var _a;
      const result = event.debateResult;
      if (result.bool && result.opinion) {
        if (!["red", "black"].includes(result.opinion)) {
          return;
        }
        const targets = result[result.opinion].map((i) => i[0]);
        if (result.opinion === "red") {
          for (const target of targets) {
            target.addTempSkill("tyqingshi_distance", "roundStart");
            target.addMark("tyqingshi_distance", 1, false);
          }
        } else {
          await player.draw(targets.length);
          const gains = [];
          const give_map = [];
          while (true) {
            const result2 = await player.chooseCardTarget({
              filterCard(card) {
                return get.itemtype(card) === "card" && !card.hasGaintag("mbjiejian_tag");
              },
              filterTarget(card, player2, target) {
                return get.event().canGain(target) && target !== player2;
              },
              prompt: "\u503E\u5E08\uFF1A\u662F\u5426\u5206\u914D\u624B\u724C\uFF1F",
              prompt2: "\u8BF7\u9009\u62E9\u8981\u5206\u914D\u7684\u5361\u724C\u548C\u76EE\u6807",
              ai1(card) {
                return 8 - get.value(card);
              },
              ai2(target) {
                const player2 = _status.event.player;
                const card = ui.selected.cards[0];
                const att = get.attitude(player2, target);
                if (att <= 0) {
                  return 0;
                }
                return target.getUseValue(card) + 4;
              }
            }).set("canGain", (target) => targets.includes(target) && !gains.includes(target)).forResult();
            if (result2.bool && ((_a = result2.targets) == null ? void 0 : _a.length)) {
              give_map.add([result2.targets[0], result2.cards]);
              player.addGaintag(result2.cards, "mbjiejian_tag");
              gains.addArray(result2.targets);
            } else {
              break;
            }
            if (!game.hasPlayer((i) => i !== player && targets.includes(i) && !gains.includes(i))) {
              break;
            }
          }
          await game.loseAsync({
            gain_list: give_map,
            player,
            cards: give_map.map((i) => i[1]).flat(),
            giver: player,
            animate: "giveAuto"
          }).setContent("gaincardMultiple");
        }
      }
    },
    subSkill: {
      distance: {
        charlotte: true,
        mod: {
          globalFrom(from, to, distance) {
            return distance + from.countMark("tyqingshi_distance");
          },
          globalTo(from, to, distance) {
            return distance + to.countMark("tyqingshi_distance");
          }
        },
        onremove: true,
        mark: true,
        intro: {
          content: "\u4F60\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u76F8\u4E92\u8DDD\u79BB+$"
        }
      }
    }
  },
  tyyilin: {
    trigger: {
      global: ["gainAfter", "loseAsyncAfter"]
    },
    getIndex(event, player) {
      if (event.name === "loseAsync" && event.type !== "gain") {
        return [];
      }
      if (!event.getl || !event.getg) {
        return [];
      }
      const cardsx = event.getl(player).cards2;
      const cardsy = event.getg(player);
      return game.filterPlayer((current) => {
        var _a;
        if (current === player) {
          return false;
        }
        if (player.getHistory("useSkill", (evt) => {
          var _a2;
          return evt.skill === "tyyilin" && ((_a2 = evt.targets) == null ? void 0 : _a2.includes(current));
        }).length) {
          return false;
        }
        if (cardsx.length) {
          const cards = event.getg(current);
          if ((cards == null ? void 0 : cards.length) && cards.some((card) => cardsx.includes(card))) {
            return true;
          }
        }
        if (cardsy.length) {
          const evt = event.getl(current);
          if (((_a = evt == null ? void 0 : evt.cards2) == null ? void 0 : _a.length) && evt.cards2.some((card) => cardsy.includes(card))) {
            return true;
          }
        }
        return false;
      }).sortBySeat();
    },
    logTarget(event, player, name, target) {
      return target;
    },
    check(event, player, name, target) {
      return get.attitude(player, target) > 0;
    },
    async content(event, trigger, player) {
      var _a, _b;
      const target = event.targets[0];
      const cards1 = (_a = trigger.getl(player)) == null ? void 0 : _a.cards2;
      const cards2 = trigger.getg(player);
      const cardsx = (_b = trigger.getl(target)) == null ? void 0 : _b.cards2;
      const cardsy = trigger.getg(target);
      if (cards1 == null ? void 0 : cards1.some((card) => cardsy.includes(card))) {
        await target.chooseToUse({
          filterCard(card) {
            if (get.itemtype(card) !== "card" || !get.event().useCard.includes(card)) {
              return false;
            }
            return lib.filter.filterCard.apply(this, arguments);
          },
          prompt: "\u662F\u5426\u4F7F\u7528\u83B7\u5F97\u7684\u4E00\u5F20\u724C\uFF1F"
        }).set("useCard", cards1);
      }
      if (cardsx == null ? void 0 : cardsx.some((card) => cards2.includes(card))) {
        await player.chooseToUse({
          filterCard(card) {
            if (get.itemtype(card) !== "card" || !get.event().useCard.includes(card)) {
              return false;
            }
            return lib.filter.filterCard.apply(this, arguments);
          },
          prompt: "\u662F\u5426\u4F7F\u7528\u83B7\u5F97\u7684\u4E00\u5F20\u724C\uFF1F"
        }).set("useCard", cardsx);
      }
    }
  },
  tychengming: {
    skillAnimation: true,
    animationColor: "fire",
    trigger: { player: "dying" },
    zhuSkill: true,
    filter(event, player) {
      if (player.hp > 0) {
        return false;
      }
      if (!player.hasZhuSkill("tychengming")) {
        return false;
      }
      return game.hasPlayer((current) => current !== player && current.group === "shu");
    },
    limited: true,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => target !== player2 && target.group === "shu").set("ai", (target) => Math.max(1, get.attitude(get.player(), target))).forResult();
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const cards = player.getCards("hej");
      const target = event.targets[0];
      if (cards.length) {
        await target.gain(cards, "give");
      }
      await player.recoverTo(1);
      const skills2 = target.getSkills(null, false, false).filter((skill) => {
        const info = get.info(skill);
        if (!info || info.charlotte || !get.is.locked(skill) || get.skillInfoTranslation(skill, target).length === 0) {
          return false;
        }
        return true;
      });
      if (skills2.length) {
        await target.addSkills("rerende");
      }
    }
  },
  //蜀孙权-孩子们，其实我早就是蜀国人了
  tyfuhan: {
    trigger: {
      global: ["gainAfter", "loseAsyncAfter"]
    },
    getIndex(event, player) {
      if (event.name === "loseAsync" && event.type !== "gain") {
        return [];
      }
      if (!event.getl || !event.getg) {
        return [];
      }
      const cardsx = event.getl(player).cards2;
      const cardsy = event.getg(player);
      return game.filterPlayer((current) => {
        var _a;
        if (current === player) {
          return false;
        }
        if (cardsx.length) {
          const cards = event.getg(current);
          if ((cards == null ? void 0 : cards.length) && cards.some((card) => cardsx.includes(card))) {
            return true;
          }
        }
        if (cardsy.length) {
          const evt = event.getl(current);
          if (((_a = evt == null ? void 0 : evt.cards2) == null ? void 0 : _a.length) && evt.cards2.some((card) => cardsy.includes(card))) {
            return true;
          }
        }
        return false;
      }).sortBySeat();
    },
    filter(event, player, name, target) {
      if (!target.isIn()) {
        return false;
      }
      return true;
    },
    async cost(event, trigger, player) {
      var _a, _b, _c, _d;
      const target = event.indexedData;
      const dialog = [get.prompt(event.skill, player, target)];
      const list1 = [];
      const list2 = [];
      let bool = false;
      for (let i = 1; i < 6; i++) {
        if (player.hasEnabledSlot(i)) {
          list1.push(i);
        }
        if (player.hasDisabledSlot(i)) {
          list2.push(i);
        }
      }
      if (list2.length && ((_b = (_a = trigger.getl(player)) == null ? void 0 : _a.cards2) == null ? void 0 : _b.length) && trigger.getg(target).some((card) => trigger.getl(player).cards2.includes(card))) {
        dialog.push("\u6062\u590D\u5176\u4E00\u4E2A\u88C5\u5907\u680F");
        dialog.push([list2.map((i) => [[i, true], `${get.translation(`equip${i}`)}\u680F`]), "tdnodes"]);
        bool = true;
      }
      if (list1.length && trigger.getg(player) && ((_c = trigger.getl(target)) == null ? void 0 : _c.cards2.some((card) => trigger.getg(player).includes(card)))) {
        dialog.push("\u5E9F\u9664\u5176\u4E00\u4E2A\u88C5\u5907\u680F");
        dialog.push([list1.map((i) => [[i, false], `${get.translation(`equip${i}`)}\u680F`]), "tdnodes"]);
        bool = true;
      }
      if (bool) {
        const result = await target.chooseButton(dialog).set("ai", (button) => {
          const type = button.link[1];
          if (_status.event.att > 0) {
            if (!_status.event.used || type) {
              return 1 + Math.random();
            }
            return 0;
          }
          return type ? 0 : 1 + Math.random();
        }).set("used", player.getHistory("useSkill", (evt) => evt.skill === "tyfuhan").length > 0).set("att", get.attitude(target, _status.currentPhase)).forResult();
        event.result = {
          bool: result.bool,
          targets: [target],
          cost_data: (_d = result.links) == null ? void 0 : _d[0]
        };
      } else {
        event.result = { bool: false };
      }
    },
    async content(event, trigger, player) {
      const cost = event.cost_data;
      if (cost[1]) {
        await player.enableEquip(cost[0]);
      } else {
        await player.disableEquip(cost[0]);
      }
    },
    group: "tyfuhan_draw",
    subSkill: {
      draw: {
        trigger: {
          global: "phaseEnd"
        },
        filter(event, player) {
          if (!_status.currentPhase || _status.currentPhase.countCards("h") >= _status.currentPhase.maxHp) {
            return false;
          }
          return player.getHistory("useSkill", (evt) => evt.skill === "tyfuhan").length;
        },
        forced: true,
        locked: true,
        logTarget: () => _status.currentPhase,
        async content(event, trigger, player) {
          await event.targets[0].drawTo(event.targets[0].maxHp);
        }
      }
    }
  },
  tychende: {
    enable: "phaseUse",
    filterCard: true,
    selectCard: [2, Infinity],
    filter(event, player) {
      return player.countCards("h") > 1;
    },
    check(card) {
      const player = get.player();
      if (ui.selected.cards.length >= 2) {
        return 0;
      }
      if (player.getUseValue(card)) {
        return 10 - get.value(card);
      }
      return 6 - get.value(card);
    },
    position: "h",
    lose: false,
    delay: false,
    discard: false,
    filterTarget: lib.filter.notMe,
    allowChooseAll: true,
    async content(event, trigger, player) {
      const target = event.target;
      const cards = event.cards;
      await player.showCards(`${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u81E3\u5FB7\u3011`, cards);
      await player.give(cards, target, true);
      const list = [];
      for (const card of cards) {
        if (player.hasUseTarget(card, true, true) && ["trick", "basic"].includes(get.type(card))) {
          list.push([get.type(card), "", get.name(card, false), get.nature(card, false)]);
        }
      }
      if (!list.length) {
        return;
      }
      const result = await player.chooseButton(["\u81E3\u5FB7\uFF1A\u662F\u5426\u89C6\u4E3A\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\uFF1F", [list, "vcard"]]).set("ai", (button) => get.player().getUseValue(button.link[2])).forResult();
      if (result.bool) {
        await player.chooseUseTarget({ name: result.links[0][2], nature: result.links[0][3] }, true);
      }
    },
    ai: {
      order: 6,
      result: {
        target: 1
      }
    }
  },
  tywansu: {
    trigger: {
      global: ["useCard", "damageBefore"]
    },
    filter(event, player) {
      if (!event.card || !get.is.virtualCard(event.card)) {
        return false;
      }
      if (event.name === "useCard") {
        return game.players.some((target) => target.hasDisabledSlot());
      }
      return true;
    },
    forced: true,
    logTarget(event, player) {
      if (event.name === "useCard") {
        return game.players.filter((target) => target.hasDisabledSlot());
      }
      return event.player;
    },
    async content(event, trigger, player) {
      if (trigger.name === "useCard") {
        trigger.directHit.addArray(event.targets);
      } else {
        trigger.cancel();
        trigger.player.loseHp(trigger.num);
      }
    },
    ai: {
      jueqing: true
    }
  },
  //神秘将军-孩子们，其实我没有死
  tywusheng: {
    enable: ["chooseToRespond", "chooseToUse"],
    filterCard(card, player) {
      return get.color(card) === "red";
    },
    position: "hes",
    viewAs: {
      name: "sha",
      storage: {
        tywusheng: true
      }
    },
    viewAsFilter(player) {
      if (!player.countCards("hes", { color: "red" })) {
        return false;
      }
    },
    async precontent(event, trigger, player) {
      const targets = event.result.targets;
      for (const target of targets) {
        target.addTempSkill("tywusheng_guanjue");
      }
    },
    prompt: "\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u6740\u4F7F\u7528\u6216\u6253\u51FA",
    check(card) {
      const val = get.value(card);
      if (_status.event.name === "chooseToRespond") {
        return 1 / Math.max(0.1, val);
      }
      return 5 - val;
    },
    ai: {
      skillTagFilter(player) {
        if (!player.countCards("hes", { color: "red" })) {
          return false;
        }
      },
      respondSha: true
    },
    subSkill: {
      guanjue: {
        mod: {
          cardEnabled(card, player) {
            var _a;
            let evt = _status.event;
            if (evt.name !== "chooseToUse") {
              evt = evt.getParent("chooseToUse");
            }
            if (!evt || !evt.respondTo) {
              return;
            }
            const cardx = evt.respondTo[1];
            if (!((_a = cardx.storage) == null ? void 0 : _a.tywusheng)) {
              return;
            }
            const suit = get.suit(card);
            if (suit !== "unsure" && suit !== get.suit(cardx)) {
              return false;
            }
          }
        },
        charlotte: true
      }
    }
  },
  tychengshi: {
    trigger: {
      source: "damageSource"
    },
    forced: true,
    usable: 1,
    filter(event, player) {
      var _a;
      if (!_status.currentPhase) {
        return false;
      }
      if (_status.currentPhase !== player && !event.player.isIn()) {
        return false;
      }
      return ((_a = event.card) == null ? void 0 : _a.name) === "sha" && get.color(event.card) === "red";
    },
    async content(event, trigger, player) {
      if (player === _status.currentPhase) {
        const evt = trigger.getParent("useCard", true);
        if ((evt == null ? void 0 : evt.addCount) !== false) {
          evt.addCount = false;
          const stat = evt.player.getStat().card;
          const name = evt.card.name;
          if (typeof stat[name] === "number") {
            stat[name]--;
          }
        }
      } else if (trigger.player.isIn()) {
        trigger.player.addTempSkill("tychengshi_tiaoxin", { global: "phaseAnyEnd" });
        trigger.player.markAuto("tychengshi_tiaoxin", [player]);
      }
    },
    subSkill: {
      tiaoxin: {
        mark: true,
        intro: {
          content(storage, player) {
            if (!storage || !storage.length) {
              return "\u65E0\u8BB0\u5F55";
            }
            if (storage.length > 1) {
              return "\u4E0D\u80FD\u4F7F\u7528\u4F24\u5BB3\u7C7B\u724C\u6307\u5B9A\u4EFB\u4F55\u4EBA";
            }
            return `\u4E0D\u80FD\u4F7F\u7528\u4F24\u5BB3\u7C7B\u724C\u6307\u5B9A${get.translation(storage)}\u4EE5\u5916\u7684\u89D2\u8272`;
          }
        },
        charlotte: true,
        onremove: true,
        mod: {
          playerEnabled(card, player, target) {
            if (!get.tag(card, "damage")) {
              return;
            }
            const storage = player.getStorage("tychengshi_tiaoxin");
            if (!storage.length) {
              return;
            }
            if (storage.length > 1 || !player.getStorage("tychengshi_tiaoxin").includes(target)) {
              return false;
            }
          }
        }
      }
    }
  },
  tyfuwei: {
    trigger: {
      global: "damageEnd"
    },
    filter(event, player) {
      if (!player.countCards("he") || !event.player.isIn() || event.player === player) {
        return false;
      }
      if (event.player.getSeatNum() === 1) {
        return true;
      }
      if (get.nameList(event.player).some((name) => get.rawName(name) === "\u5218\u5907")) {
        return true;
      }
    },
    usable: 1,
    seatRelated: true,
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        prompt: get.prompt(event.skill, trigger.player),
        prompt2: `\u4EA4\u7ED9\u5176\u81F3\u591A${trigger.num}\u5F20\u724C\uFF0C\u7136\u540E\u53EF\u4EE5\u5BF9\u4F24\u5BB3\u6765\u6E90\u4F7F\u7528\u81F3\u591A${trigger.num}\u5F20\u6740`,
        filterCard: true,
        selectCard: [1, trigger.num],
        position: "he",
        filterTarget(card, player2, target) {
          return target === _status.event.getTrigger().player;
        },
        ai1(card) {
          return 4 - get.value(card);
        },
        ai2(target) {
          const att = get.attitude(_status.event.player, target);
          return Math.max(0, att);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const cards = event.cards;
      await player.give(cards, target);
      if (!trigger.source || !trigger.source.isIn() || !player.canUse(get.autoViewAs({ name: "sha" }, "unsure"), trigger.source, false)) {
        return;
      }
      let num = 0;
      while (num < trigger.num) {
        const result = await player.chooseToUse(
          function(card, player2, event2) {
            if (get.name(card) !== "sha") {
              return false;
            }
            return lib.filter.filterCard.apply(this, arguments);
          },
          `\u629A\u5371\uFF1A\u662F\u5426\u5BF9${get.translation(trigger.source)}\u4F7F\u7528\u4E00\u5F20\u6740\uFF1F\uFF08${num}/${trigger.num}\uFF09`
        ).set("targetRequired", true).set("complexSelect", true).set("complexTarget", true).set("filterTarget", function(card, player2, target2) {
          if (target2 !== _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
            return false;
          }
          return lib.filter.targetEnabled.apply(this, arguments);
        }).set("sourcex", trigger.source).forResult();
        if (result.bool === false) {
          break;
        }
        num++;
      }
    }
  }
};
var offline_taoyuan_default = skills;
export {
  offline_taoyuan_default as default
};
