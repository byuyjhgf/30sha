import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //王战张绣
  sclfudi: {
    audio: 2,
    trigger: { player: "damageEnd" },
    filter(event, player) {
      var _a;
      return ((_a = event.source) == null ? void 0 : _a.isIn()) && event.source != player && player.hasCards("h");
    },
    async cost(event, trigger, player) {
      const source = trigger.source;
      let targets = game.filterPlayer((current) => current.group == source.group).sort((a, b) => b.hp - a.hp);
      targets = targets.filter((current) => current.hp >= player.hp && current.hp == targets[0].hp);
      event.result = await player.chooseToGive({
        prompt: `\u9644\u654C\uFF1A\u4EA4\u7ED9${get.translation(source)}\u4E00\u5F20\u624B\u724C\u7136\u540E\u5BF9${targets.length ? get.translation(targets) : "\u6EDA\u6728"}${targets.length > 1 ? "\u4E2D\u7684\u4E00\u540D\u89D2\u8272" : ""}\u9020\u62101\u70B9\u4F24\u5BB3`,
        position: "h",
        target: source,
        ai(card) {
          const { player: player2, targets: targets2, source: source2 } = get.event();
          if (!targets2.length && get.attitude(player2, source2) > 0) {
            return 7 - get.value(card);
          }
          if (targets2.some((target) => get.damageEffect(target, player2, player2) > 0)) {
            return 10 - get.value(card);
          }
          return -get.value(card);
        }
      }).set("targets", targets).set("source", source).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const source = trigger.source;
      let targets = game.filterPlayer((current) => current.group == source.group).sort((a, b) => b.hp - a.hp);
      targets = targets.filter((current) => current.hp >= player.hp && current.hp == targets[0].hp);
      if (!targets.length) {
        return;
      }
      const result = targets.length > 1 ? player.chooseTarget({
        prompt: `\u9644\u654C\uFF1A\u5BF9${get.translation(targets)}\u4E2D\u7684\u4E00\u540D\u89D2\u8272\u9020\u6210\u4E00\u70B9\u4F24\u5BB3`,
        filterTarget(card, player2, target) {
          return get.event().targets.includes(target);
        },
        forced: true,
        ai(target) {
          return get.damageEffect(target, get.player(), get.player());
        }
      }).set("targets", targets).forResult() : { bool: true, targets };
      if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
        const target = result.targets[0];
        player.line(target);
        await target.damage();
      }
    },
    ai: {
      maixie: true,
      maixie_defend: true,
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage") && target.hp > 1) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return [1, -2];
            }
            if (!target.countCards("h")) {
              return [1, -1];
            }
            if (game.countPlayer((current) => {
              return current.group == player.group && current.hp >= target.hp - 1 && get.attitude(player, current) > 0 && current.hp <= 2;
            })) {
              return [1, 0, 0, -2];
            }
          }
        }
      }
    }
  },
  sclcongjian: {
    audio: "drlt_congjian",
    trigger: {
      player: "damageBegin3",
      source: "damageBegin1"
    },
    forced: true,
    filter(event, player, name) {
      if (name == "damageBegin1" && _status.currentPhase != player) {
        return true;
      }
      if (name == "damageBegin3" && _status.currentPhase == player) {
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      trigger.num++;
    }
  },
  //王战贾诩
  sclwansha: {
    audio: "rewansha",
    forced: true,
    trigger: {
      global: "dying"
    },
    filter(event, player) {
      return _status.currentPhase === player && player !== event.player;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const [target] = event.targets;
      await target.die(trigger.reason);
    }
  },
  //SCL
  scls_zhanshen: {
    audio: 2,
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    filter(event, player) {
      return ["draw", "damage", "target"].some((suffix) => !player.hasSkill(`scls_zhanshen_${suffix}`, null, null, false));
    },
    forced: true,
    async content(event, trigger, player) {
      const list = [
        ["draw", "\u6478\u724C\u9636\u6BB5\u989D\u5916\u6478\u4E00\u5F20\u724C"],
        ["damage", "\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u7684\u4F24\u5BB3+1"],
        ["target", "\u4F7F\u7528\u3010\u6740\u3011\u53EF\u4EE5\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807"]
      ].filter((suffix) => !player.hasSkill(`scls_zhanshen_${suffix[0]}`, null, null, false));
      const result = list.length > 1 ? await player.chooseButton(["\u6218\u795E\uFF1A\u9009\u62E9\u4E00\u9879", [list, "textbutton"]], true).set("ai", (button) => [null, "target", "damage", "draw"].indexOf(button.link)).forResult() : {
        bool: true,
        links: [list[0][0]]
      };
      if (result.bool) {
        result.links.forEach((suffix) => player.addSkill(`scls_zhanshen_${suffix}`));
      }
    },
    subSkill: {
      draw: {
        audio: "scls_zhanshen",
        trigger: {
          player: "phaseDrawBegin2"
        },
        filter(event) {
          return !event.numFixed;
        },
        forced: true,
        charlotte: true,
        async content(event, trigger, player) {
          trigger.num++;
        }
      },
      damage: {
        audio: "scls_zhanshen",
        trigger: {
          source: "damageBegin1"
        },
        filter(event) {
          var _a;
          return ((_a = event.card) == null ? void 0 : _a.name) === "sha";
        },
        forced: true,
        charlotte: true,
        async content(event, trigger, player) {
          trigger.num++;
        }
      },
      target: {
        audio: "scls_zhanshen",
        forced: true,
        charlotte: true,
        mod: {
          selectTarget(card, player, range) {
            if (card.name === "sha" && range[1] !== -1) {
              range[1]++;
            }
          }
        }
      }
    }
  },
  scls_yinshi: {
    //audio: "xinfu_pdgyingshi",
    mod: {
      targetEnabled(card, player, target) {
        if (get.mode() === "doudizhu" && get.type(card) === "delay") {
          return false;
        }
      }
    },
    trigger: {
      player: "phaseJudgeBefore"
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.cancel();
      game.log(player, "\u8DF3\u8FC7\u4E86\u5224\u5B9A\u9636\u6BB5");
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (get.type(card) === "delay") {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  scls_pingcai: {
    audio: ["xinfu_pingcai", 5],
    enable: "phaseUse",
    usable: 1,
    filterCard: true,
    selectCard() {
      if (get.mode() === "doudizhu") {
        return 0;
      }
      return 1;
    },
    check(card) {
      const suit = get.suit(card);
      return lib.skill.scls_pingcai.takaramonoValue(suit, get.event().player);
    },
    discard: false,
    lose: false,
    delay: false,
    derivation: ["sclc_wolong", "sclc_fengchu", "sclc_shuijing", "sclc_xuanjian"],
    async sclc_wolong(player) {
      const ingame = get.mode() === "doudizhu" && game.hasPlayer((cur) => {
        const names = get.characterSurname(cur.name1);
        names.addArray(get.characterSurname(cur.name2));
        for (const [surname, name] of names) {
          if (surname === "\u8BF8\u845B" && name === "\u4EAE") {
            return true;
          }
        }
      });
      const result = await player.chooseTarget(`\u8BF7\u9009\u62E9${ingame ? "\u81F3\u591A\u4E24\u540D" : "\u4E00\u540D"}\u89D2\u8272\uFF0C\u5BF9\u5176\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3`, ingame ? [1, 2] : [1, 1], true).set("ai", (target) => {
        const player2 = get.event().player;
        return get.damageEffect(target, player2, player2, "fire");
      }).forResult();
      if (result.bool && result.targets.length) {
        player.line(result.targets, "fire");
        result.targets.sortBySeat();
        for (const target of result.targets) {
          await target.damage("fire");
        }
      }
    },
    async sclc_fengchu(player) {
      const ingame = get.mode() === "doudizhu" && game.hasPlayer((cur) => {
        const names = get.characterSurname(cur.name1);
        names.addArray(get.characterSurname(cur.name2));
        for (const [surname, name] of names) {
          if (surname === "\u5E9E" && name === "\u7EDF") {
            return true;
          }
        }
      });
      const result = await player.chooseTarget(`\u8BF7\u9009\u62E9\u81F3\u591A${ingame ? "\u56DB\u540D" : "\u4E09\u540D"}\u8981\u6A2A\u7F6E\u7684\u89D2\u8272`, ingame ? [1, 4] : [1, 3], (card, player2, target) => !target.isLinked(), true).set("ai", (target) => {
        const player2 = get.event().player;
        return get.effect(target, { name: "tiesuo" }, player2, player2);
      }).forResult();
      if (result.bool && result.targets.length) {
        player.line(result.targets, "green");
        result.targets.sortBySeat();
        for (const target of result.targets) {
          await target.link();
        }
      }
    },
    async sclc_shuijing(player) {
      const equip = get.mode() !== "doudizhu" || game.hasPlayer((cur) => {
        const names = get.characterSurname(cur.name1);
        names.addArray(get.characterSurname(cur.name2));
        for (const [surname, name] of names) {
          if (surname === "\u53F8\u9A6C" && name === "\u5FBD") {
            return true;
          }
        }
      });
      if (equip && !player.canMoveCard(null, true)) {
        return;
      }
      if (!equip && !player.canMoveCard(null, true, (card) => get.subtype(card) === "equip2")) {
        return;
      }
      const { bool, targets } = await player.chooseTarget(2, (card, player2, target) => {
        if (ui.selected.targets.length) {
          if (!get.event().equip) {
            const cards = ui.selected.targets[0].getEquips(2);
            return cards.some((card2) => target.canEquip(card2));
          }
          const from = ui.selected.targets[0];
          if (target.isMin()) {
            return false;
          }
          const es = from.getCards("e");
          for (const card2 of es) {
            if (target.canEquip(card2)) {
              return true;
            }
          }
          return false;
        }
        if (!get.event().equip) {
          return target.getEquips(2).length > 0;
        }
        return target.countCards("e") > 0;
      }).set("forced", true).set("multitarget", true).set("targetprompt", ["\u88AB\u79FB\u8D70", "\u79FB\u52A8\u76EE\u6807"]).set("prompt", `\u5C06\u4E00\u540D\u89D2\u8272\u88C5\u5907\u533A\u7684\u4E00\u5F20${equip ? "" : "\u9632\u5177"}\u724C\u79FB\u52A8\u5230\u53E6\u4E00\u540D\u89D2\u8272\u7684\u88C5\u5907\u533A\u4E2D`).set("ai", (target) => {
        const player2 = get.event().player;
        const att = get.attitude(player2, target);
        if (ui.selected.targets.length === 0) {
          if (att < 0 && game.hasPlayer((current) => {
            if (get.attitude(player2, current) <= 0) {
              return;
            }
            const es = target.getCards("e");
            return es.some((card) => current.canEquip(card));
          })) {
            return -att;
          }
          return 0;
        }
        if (att > 0) {
          const es = ui.selected.targets[0].getCards("e");
          if (!es.some((card) => target.canEquip(card))) {
            return 0;
          }
        }
        return -att * get.attitude(player2, ui.selected.targets[0]);
      }).set("equip", equip).forResult();
      if (!bool || targets.length !== 2) {
        return;
      }
      player.line2(targets, "green");
      await game.delay();
      let result;
      if (equip) {
        result = await player.choosePlayerCard("e", true, (button) => get.equipValue(button.link), targets[0]).set("targets0", targets[0]).set("targets1", targets[1]).set("filterButton", (button) => {
          const targets1 = _status.event.targets1;
          return targets1.canEquip(button.link);
        }).forResult();
      } else {
        const cards = targets[0].getEquips(2);
        if (cards.length === 1) {
          result = {
            bool: true,
            links: cards
          };
        } else {
          result = await player.choosePlayerCard("e", true, (button) => get.equipValue(button.link), targets[0]).set("targets0", targets[0]).set("targets1", targets[1]).set("filterButton", (button) => {
            if (!get.subtypes(button.link, false).includes("equip2")) {
              return false;
            }
            const targets1 = _status.event.targets1;
            return targets1.canEquip(button.link);
          }).forResult();
        }
      }
      if (result.bool && result.links.length) {
        const link = result.links[0];
        if (get.position(link) === "e") {
          await targets[1].equip(link);
        } else if (link.viewAs) {
          await targets[1].addJudge({ name: link.viewAs }, [link]);
        } else {
          await targets[1].addJudge(link);
        }
        targets[0].$give(link, targets[1], false);
        await game.delay();
      }
    },
    async sclc_xuanjian(player) {
      const ingame = get.mode() === "doudizhu" && game.hasPlayer((cur) => {
        const names = get.characterSurname(cur.name1);
        names.addArray(get.characterSurname(cur.name2));
        for (const [surname, name] of names) {
          if (surname === "\u5F90" && name === "\u5EB6") {
            return true;
          }
        }
      });
      const result = await player.chooseTarget(`\u8BF7\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u4EE4\u5176\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u6478\u4E00\u5F20\u724C${ingame ? "\uFF0C\u7136\u540E\u4F60\u6478\u4E00\u5F20\u724C" : ""}`, true).set("ai", (target) => {
        const player2 = get.event().player;
        let eff = get.effect(target, { name: "draw" }, player2, player2);
        if (target.isDamaged()) {
          eff += get.recoverEffect(target, player2, player2);
        }
        if (get.event().ingame) {
          eff += get.effect(player2, { name: "draw" }, player2, player2);
        }
        return eff;
      }).set("ingame", ingame).forResult();
      if (result.bool && result.targets.length) {
        player.line(result.targets, "thunder");
        const target = result.targets[0];
        await target.draw();
        await target.recover();
        if (ingame) {
          await player.draw();
        }
      }
    },
    takaramonoValue(name, player) {
      switch (name) {
        case "sclc_wolong":
        case "diamond":
          return Math.max(...game.filterPlayer((cur) => cur !== player).map((tar) => get.damageEffect(tar, player, player)));
        case "sclc_fengchu":
        case "club":
          return game.filterPlayer((cur) => cur !== player && !cur.isLinked()).map((tar) => get.effect(tar, { name: "tiesuo" }, player, player)).sort((a, b) => b - a).slice(0, 3).reduce((acc, val) => acc + val, 0);
        case "sclc_shuijing":
        case "spade":
          if (player.canMoveCard(true)) {
            return 12;
          }
          return 0;
        case "sclc_xuanjian":
        case "heart":
          return Math.max(...game.filterPlayer().map((tar) => get.recoverEffect(tar, player, player) + get.effect(tar, { name: "draw" }, player, player)));
        default:
          return 0;
      }
    },
    logAudio(event, player) {
      const suit = get.suit(event.cards[0], player);
      switch (suit) {
        case "diamond":
          return "xinfu_pingcai2.mp3";
        case "club":
          return "xinfu_pingcai3.mp3";
        case "spade":
          return "xinfu_pingcai4.mp3";
        case "heart":
          return "xinfu_pingcai5.mp3";
        default:
          return "xinfu_pingcai1.mp3";
      }
    },
    async content(event, trigger, player) {
      let name;
      if (get.mode() === "doudizhu") {
        const result = await player.chooseButton(["\u8BC4\u624D\uFF1A\u9009\u62E9\u4F60\u8981\u64E6\u62ED\u7684\u5B9D\u7269", [lib.skill.scls_pingcai.derivation.map((name2) => ["", "", name2]), "vcard"]]).set("ai", (button) => lib.skill.scls_pingcai.takaramonoValue(button.link[2], get.event().player)).forResult();
        if (!result.bool) {
          return;
        }
        name = result.links[0][2];
      } else {
        await player.showCards(event.cards);
        name = lib.skill.scls_pingcai.derivation[["diamond", "club", "spade", "heart"].indexOf(get.suit(event.cards[0], player))];
      }
      if (name) {
        await lib.skill.scls_pingcai[name](player);
      }
    },
    ai: {
      order: 10,
      result: {
        player: 3
      }
    }
  },
  scls_chongxu: {
    audio: "chongxu",
    enable: "phaseUse",
    usable: 1,
    async content(event, trigger, player) {
      const cards = get.cards(3, true);
      await player.showCards(cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u51B2\u865A\u3011`);
      const {
        bool,
        links: [card]
      } = await player.chooseCardButton("\u51B2\u865A\uFF1A\u9009\u62E9\u8981\u83B7\u5F97\u7684\u724C", true, cards).set("ai", (button) => {
        const color = get.color(button.link);
        const need = get.event().color;
        if (need && color !== need) {
          return 0.1;
        }
        return get.buttonValue(button);
      }).set(
        "color",
        (() => {
          if (!player.hasSkill("scls_chongxu_lianhua")) {
            if (player.hp < 2 || player.hp + player.hujia < 3 && !player.hasCard((i) => {
              const name = get.name(i, player);
              return name === "shan" || name === "tao";
            }) || get.threaten(player) > 2) {
              return "red";
            }
          }
          if (!player.hasSkill("scls_chongxu_miaojian")) {
            if (player.canUse({ name: "wuzhong" }, player)) {
              return "black";
            }
          }
          return false;
        })()
      ).forResult();
      if (!bool) {
        return;
      }
      const skill = get.color(card) === "red" ? "scls_lianhua" : "scls_miaojian";
      await player.gain(card, "gain2");
      if (!player.hasMark(skill)) {
        player.addMark(skill, 1, false);
      }
      if (skill === "scls_miaojian") {
        player.addTempSkill("scls_chongxu_miaojian");
      }
      player.addTempSkill("scls_chongxu_lianhua", { player: "phaseBegin" });
      game.log(player, "\u4FEE\u6539\u4E86\u6280\u80FD", `#g\u3010${get.translation(skill)}\u3011`);
    },
    ai: {
      order: 10,
      result: {
        player: 1
      }
    },
    subSkill: {
      miaojian: {
        charlotte: true,
        onremove(player) {
          player.removeMark("scls_miaojian", player.countMark("scls_miaojian"), false);
        }
      },
      lianhua: {
        charlotte: true,
        onremove(player) {
          player.removeMark("scls_lianhua", player.countMark("scls_lianhua"), false);
        }
      }
    }
  },
  scls_miaojian: {
    audio: "miaojian",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      const level = player.hasMark("scls_miaojian");
      if (event.filterCard({ name: "sha", nature: "stab" }, player, event)) {
        if (level) {
          return true;
        }
        return player.hasCard((card) => get.type2(card) === "basic", "hs");
      }
      if (event.filterCard({ name: "wuzhong" }, player, event)) {
        if (level) {
          return true;
        }
        return player.hasCard((card) => get.type2(card) !== "basic", "hes");
      }
      return false;
    },
    chooseButton: {
      dialog() {
        return ui.create.dialog("\u5999\u5251", [
          [
            ["\u57FA\u672C", "", "sha", "stab"],
            ["\u9526\u56CA", "", "wuzhong"]
          ],
          "vcard"
        ]);
      },
      filter(button, player) {
        const event = _status.event.getParent();
        const level = player.hasMark("scls_miaojian");
        if (button.link[2] === "sha") {
          if (!event.filterCard({ name: "sha", nature: "stab" }, player, event)) {
            return false;
          }
          if (level) {
            return true;
          }
          return player.hasCard((card) => get.type2(card) === "basic", "hs");
        }
        if (button.link[2] === "wuzhong") {
          if (!event.filterCard({ name: "wuzhong" }, player, event)) {
            return false;
          }
          if (level) {
            return true;
          }
          return player.hasCard((card) => get.type2(card) !== "basic", "hes");
        }
      },
      check(button) {
        const card = { name: button.link[2], nature: button.link[3] };
        const player = _status.event.player;
        return get.value(card, player) * get.sgn(player.getUseValue(card));
      },
      backup(links, player) {
        const index = links[0][2] === "sha" ? 0 : 1;
        const level = player.countMark("scls_miaojian");
        const next = {
          audio: "miaojian",
          filterCard: [
            [(card) => get.type(card) === "basic", () => false],
            [(card) => get.type(card) !== "basic", () => false]
          ][index][level],
          position: "hes",
          check(card) {
            if (card) {
              return 6.5 - get.value(card);
            }
            return 1;
          },
          viewAs: [
            {
              name: "sha",
              nature: "stab"
            },
            {
              name: "wuzhong"
            }
          ][index]
        };
        if (level) {
          next.selectCard = -1;
          next.viewAs.isCard = true;
        }
        return next;
      },
      prompt(links, player) {
        const index = links[0][2] === "sha" ? 0 : 1;
        const level = player.countMark("scls_miaojian");
        return [
          ["\u5C06\u4E00\u5F20\u57FA\u672C\u724C\u5F53\u505A\u523A\u3010\u6740\u3011\u4F7F\u7528", "\u8BF7\u9009\u62E9\u523A\u3010\u6740\u3011\u7684\u76EE\u6807"],
          ["\u5C06\u4E00\u5F20\u975E\u57FA\u672C\u724C\u5F53\u505A\u3010\u65E0\u4E2D\u751F\u6709\u3011\u4F7F\u7528", "\u8BF7\u9009\u62E9\u3010\u65E0\u4E2D\u751F\u6709\u3011\u7684\u76EE\u6807"]
        ][index][level];
      }
    },
    ai: {
      order: 7,
      result: { player: 1 }
    },
    onremove: true,
    derivation: ["miaojian2"],
    subSkill: { backup: { audio: "miaojian" } }
  },
  scls_lianhua: {
    audio: "shhlianhua",
    trigger: {
      target: "useCardToTargeted"
    },
    filter: (event) => event.card.name === "sha",
    forced: true,
    locked: false,
    derivation: ["shhlianhua2"],
    async content(event, trigger, player) {
      await player.draw();
      if (!player.hasMark("scls_lianhua")) {
        return;
      }
      const result = await trigger.player.chooseToDiscard("he", `\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u6216\u4EE4${get.translation(trigger.card)}\u5BF9${get.translation(player)}\u65E0\u6548`).set("ai", (card) => {
        if (_status.event.eff > 0) {
          return 9 - get.value(card);
        }
        return 0;
      }).set("eff", get.effect(player, trigger.card, trigger.player, trigger.player)).forResult();
      if (result.bool === false) {
        trigger.getParent().excluded.add(player);
      }
    },
    ai: {
      effect: {
        target_use(card, player, target, current) {
          if (card.name === "sha" && current < 0) {
            return [target.hasMark("scls_lianhua") ? 0.7 : 1, 1, 1, 0];
          }
        }
      }
    }
  },
  scls_kuangcai: {
    audio: "kuangcai",
    mod: {
      targetInRange(card, player) {
        if (player.isPhaseUsing()) {
          return true;
        }
      },
      aiOrder(player, card, num) {
        const name = get.name(card);
        if (name === "tao") {
          return num + 7 + Math.pow(player.getDamagedHp(), 2);
        }
        if (name === "sha") {
          return num + 6;
        }
        if (get.subtype(card) === "equip2") {
          return num + get.value(card) / 3;
        }
      },
      cardUsable(card, player) {
        if (!player.isPhaseUsing()) {
          return false;
        }
        if (get.info(card) && get.info(card).forceUsable) {
          return;
        }
        return Infinity;
      }
    },
    trigger: {
      player: "useCard1"
    },
    filter(event, player) {
      return player.isPhaseUsing();
    },
    locked: false,
    prompt2(event, player) {
      return `\u6478\u4E00\u5F20\u724C${player.hasMark("scls_kuangcai_mark") ? "" : "\uFF0C\u672C\u56DE\u5408\u81F3\u591A\u4F7F\u7528\u4E94\u5F20\u724C"}`;
    },
    frequent: true,
    async content(event, trigger, player) {
      player.addTempSkill("scls_kuangcai_mark");
      await player.draw("nodelay");
    },
    ai: {
      threaten: 4.5
    },
    subSkill: {
      mark: {
        mod: {
          cardEnabled(card, player) {
            if (player.countMark("scls_kuangcai_mark") >= 5) {
              return false;
            }
          },
          cardSavable(card, player) {
            if (player.countMark("scls_kuangcai_mark") >= 5) {
              return false;
            }
          }
        },
        init(player, skill) {
          const num = player.getHistory("useCard").length - 1;
          player.setMark(skill, num, false);
        },
        onremove: true,
        intro: {
          content(storage, player) {
            return `\u672C\u56DE\u5408\u8FD8\u53EF\u4F7F\u7528${get.cnNumber(5 - storage)}\u5F20\u724C`;
          }
        },
        charlotte: true,
        trigger: { player: "useCard1" },
        silent: true,
        async content(event, trigger, player) {
          player.addMark(event.name, 1, false);
        }
      }
    }
  },
  scls_shejian: {
    audio: "shejian",
    trigger: {
      player: "phaseDiscardEnd"
    },
    filter(event, player) {
      const cards = [];
      player.getHistory("lose", (evt) => {
        if (evt.type === "discard" && evt.getParent("phaseDiscard") === event) {
          cards.addArray(evt.cards2);
        }
      });
      if (!cards.length) {
        return false;
      }
      const suits = [];
      for (const card of cards) {
        const suit = get.suit(card);
        if (suits.includes(suit)) {
          return false;
        }
        suits.push(suit);
      }
      return true;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.name.slice(0, -5)), "\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C", (card, player2, target) => {
        if (player2 === target) {
          return false;
        }
        return target.countDiscardableCards(player2, "he") > 0;
      }).set("ai", (target) => {
        const player2 = get.player();
        let att = get.attitude(player2, target);
        if (att >= 0) {
          return 0;
        }
        if (target.countDiscardableCards(player2, "h") > 0 && target.hasSkillTag("noh")) {
          att /= 6;
        }
        if (target.countDiscardableCards(player2, "e") > 0 && target.hasSkillTag("noe")) {
          att /= 4;
        }
        return -att;
      }).forResult();
    },
    async content(event, trigger, player) {
      await player.discardPlayerCard(event.targets[0], "he", true);
    }
  },
  scls_juezhi: {
    audio: "juezhi",
    enable: "phaseUse",
    filter(event, player) {
      return player.countCards("he") > 1;
    },
    filterCard: lib.filter.cardDiscardable,
    position: "he",
    selectCard: [2, Infinity],
    check(card) {
      if (ui.selected.cards.length > 1) {
        return 0;
      }
      const player = get.event().player;
      if (player.hasSkill("xingtu") && player.storage.xingtu) {
        const number = get.number(card);
        return player.getHp() - player.getUseValue(card, null, number % (player.storage.xingtu_mark || 13) !== 0);
      }
      return 5 - get.value(card);
    },
    allowChooseAll: true,
    async content(event, trigger, player) {
      var _a;
      const cards = get.cards(event.cards.length, true);
      await player.showCards(cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u7235\u5236\u3011`);
      const result = await player.chooseCardButton({
        prompt: "\u7235\u5236\uFF1A\u9009\u62E9\u8981\u83B7\u5F97\u7684\u724C",
        cards,
        forced: true,
        ai(button) {
          const player2 = get.player();
          const number = get.number(button.link);
          return player2.getUseValue(button.link, null, number % (player2.storage.xingtu_mark || 13) !== 0);
        }
      }).forResult();
      if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
        await player.gain({
          cards: result.links,
          animate: "gain2"
        });
      }
    },
    ai: {
      order: 1,
      result: {
        player: 1
      }
    }
  },
  scls_lingren: {
    audio: "xinfu_lingren",
    inherit: "xinfu_lingren",
    filter(event, player) {
      if (!player.isPhaseUsing()) {
        return false;
      }
      if (event.getParent().triggeredTargets3.length > 1) {
        return false;
      }
      if (event.card.name === "sha") {
        return true;
      }
      return get.tag(event.card, "damage") && get.type(event.card) === "trick";
    },
    derivation: ["jianxiong", "xingshang"],
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0];
      const result = await player.chooseButton(["\u51CC\u4EBA\uFF1A\u731C\u6D4B\u5176\u6709\u54EA\u4E9B\u7C7B\u522B\u7684\u624B\u724C", [["basic", "trick", "equip"].map((i) => `caoying_${i}`), "vcard"]], [0, 3], true).set("ai", (button) => {
        const type = button.link[2].slice(8);
        return get.event().choice.includes(type);
      }).set(
        "choice",
        (() => {
          const choice = [];
          const known = target.getKnownCards(player);
          const cards = target.countCards("h", (card) => !known.includes(card));
          for (const card of known) {
            choice.add(get.type2(card, target));
          }
          if (!cards || choice.length > 2) {
            return choice;
          }
          if (!choice.includes("basic") && cards > 2 * Math.random()) {
            choice.push("basic");
          }
          if (!choice.includes("trick") && cards > 3 * Math.random()) {
            choice.push("trick");
          }
          if (!choice.includes("equip") && cards > 6 * Math.random()) {
            choice.push("equip");
          }
          return choice;
        })()
      ).forResult();
      if (!(result == null ? void 0 : result.bool)) {
        return;
      }
      const choices = result.links.map((i) => i[2].slice(8));
      await target.showHandcards();
      let num = 0;
      ["basic", "trick", "equip"].forEach((type) => {
        if (choices.includes(type) === target.hasCard((card) => get.type2(card, target) === type, "h")) {
          num++;
        }
      });
      player.popup(`\u731C\u5BF9${get.cnNumber(num)}\u9879`);
      game.log(player, `\u731C\u5BF9\u4E86${get.cnNumber(num)}\u9879`);
      if (num > 0) {
        await player.draw(2);
      }
      if (num > 1) {
        const map = trigger.customArgs;
        const id = target.playerid;
        (_a = map[id]) != null ? _a : map[id] = {};
        if (typeof map[id].extraDamage !== "number") {
          map[id].extraDamage = 0;
        }
        map[id].extraDamage++;
      }
      if (num > 2) {
        await player.addTempSkills(get.info(event.name).derivation, { player: "phaseBegin" });
      }
    }
  },
  scls_qinzheng: {
    audio: "qinzheng",
    trigger: {
      player: ["useCard", "respond"]
    },
    filter(event, player) {
      const num = player.getAllHistory("useCard").length + player.getAllHistory("respond").length;
      return num % 3 === 0 || num % 5 === 0 || num % 8 === 0;
    },
    forced: true,
    async content(event, trigger, player) {
      let num = 0;
      const total = player.getAllHistory("useCard").length + player.getAllHistory("respond").length;
      if (total % 3 === 0) {
        num++;
      }
      if (total % 5 === 0) {
        num++;
      }
      if (total % 8 === 0) {
        num++;
      }
      if (num) {
        await player.draw(num);
      }
    },
    group: "scls_qinzheng_count",
    intro: {
      content: "\u672C\u5C40\u6E38\u620F\u5DF2\u4F7F\u7528\u6216\u6253\u51FA\u8FC7#\u5F20\u724C"
    },
    subSkill: {
      count: {
        trigger: {
          player: ["useCard1", "respond"]
        },
        silent: true,
        firstDo: true,
        noHidden: true,
        async content(event, trigger, player) {
          player.storage.scls_qinzheng = player.getAllHistory("useCard").length + player.getAllHistory("respond").length;
          player.markSkill("scls_qinzheng");
        }
      }
    }
  }
};
var offline_scl_default = skills;
export {
  offline_scl_default as default
};
