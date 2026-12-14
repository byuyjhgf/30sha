import { lib, game, ui, get, ai, _status } from "noname";
const skills = {
  //新杀费祎
  dcqiansu: {
    audio: 2,
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      return player != event.player && event.player.countCards("h") > player.countCards("h");
    },
    logTarget: "player",
    async content(event, trigger, player) {
      var _a;
      const result = await player.draw({ num: 3 }).forResult();
      const target = trigger.player;
      if ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) {
        const cards = result.cards.filter((card) => player.getCards("h").includes(card));
        if (!(cards == null ? void 0 : cards.length)) {
          return;
        }
        await player.chooseToGive({
          target,
          position: "h",
          forced: true,
          filterCard(card) {
            return get.event().cards.includes(card);
          },
          cards
        });
      }
    }
  },
  dcxingbang: {
    audio: 2,
    enable: "phaseUse",
    usable(skill, player) {
      return player.hasSkill("dcfanhuo_mark") ? 3 : 1;
    },
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      var _a, _b;
      const target = event.targets[0];
      await player.draw();
      if (!(target == null ? void 0 : target.isIn()) || !player.hasGainableCards(target, "he")) {
        return;
      }
      let result;
      result = await player.chooseToGive({ forced: true, position: "he", target }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
        const card = result.cards[0];
        for (let i = 0; i < 3; i++) {
          if (!(target == null ? void 0 : target.isIn()) || !target.hasGainableCards(player, "h")) {
            return;
          }
          result = await player.gainPlayerCard({ target, forced: true, position: "h" }).forResult();
          if ((result == null ? void 0 : result.bool) && ((_b = result.links) == null ? void 0 : _b.length)) {
            const cardx = result.links[0];
            const sha = get.autoViewAs({ name: "sha", isCard: true }, "unsure");
            if (card == cardx) {
              if (player.canUse(sha, target, false, false)) {
                await player.useCard({ card: sha, targets: [target], addCount: false });
                return;
              }
            }
          }
        }
      }
    },
    ai: {
      order: 5,
      result: {
        player: 1,
        target: -1
      }
    }
  },
  dcfanhuo: {
    audio: 2,
    enable: "phaseUse",
    manualConfirm: true,
    limited: true,
    skillAnimation: true,
    animationColor: "wood",
    filter(event, player) {
      return player.hasSkill("dcxingbang", null, false, false);
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.addTempSkill(event.name + "_mark");
    },
    subSkill: {
      mark: {
        mark: true,
        charlotte: true,
        intro: {
          content: "\u672C\u56DE\u5408\u5174\u90A6\u6539\u4E3A\u51FA\u724C\u9636\u6BB5\u9650\u4E09\u6B21\uFF0C\u7136\u540E\u6B64\u56DE\u5408\u7ED3\u675F\u65F6\u4F60\u5931\u53BB3\u70B9\u4F53\u529B"
        },
        forced: true,
        trigger: { global: "phaseEnd" },
        async content(event, trigger, player) {
          await player.loseHp(3);
        }
      }
    },
    ai: {
      combo: "dcxingbang",
      order: 13,
      result: {
        player(player) {
          var _a, _b;
          if (!player.hasSkill("dcxingbang") || ((_b = (_a = player.getStat().skill) == null ? void 0 : _a.dcxingbang) != null ? _b : 0) >= 3) return 0;
          if (player.hp + player.countCards("hs", (card) => player.canSaveCard(card, player)) < 3) return 0;
          return !player.hasUnknown() && game.hasPlayer((target) => target !== player && get.effect(target, "dcxingbang", player, player) > 0) ? 1 : -1;
        }
      }
    }
  },
  //乐曹植
  dcfuyue: {
    mod: {
      ignoredHandcard(card, player) {
        if (get.info("dcfuyue").hasFuyueTag(card)) {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name === "phaseDiscard" && get.info("dcfuyue").hasFuyueTag(card)) {
          return false;
        }
      }
    },
    audio: 2,
    hiddenCard(player, name) {
      return player.hasCards("hs", (card) => card.hasGaintag(`eternal_dcfuyue_${name}`));
    },
    enable: ["chooseToUse"],
    filter(event, player) {
      return player.hasCards("hs", (card) => {
        const name = get.info("dcfuyue").getFuyueName(card);
        if (!name) {
          return false;
        }
        const vcard = get.autoViewAs({ name }, "unsure");
        return event.filterCard(vcard, player, event);
      });
    },
    viewAs(cards, player) {
      if (cards.length) {
        var name = get.info("dcfuyue").getFuyueName(cards[0]), nature = null;
        if (name) {
          return { name, nature };
        }
      }
      return null;
    },
    prompt(event, player) {
      return `\u5C06\u201C\u8D4B\u201D\u724C\u5F53\u8BE5\u724C\u6240\u62E5\u6709\u7684\u4EFB\u610F\u4E00\u79CD\u724C\u540D\u4F7F\u7528`;
    },
    position: "hs",
    filterCard(card, player, event) {
      event = event || _status.event;
      const filter = event._backup.filterCard;
      const name = get.info("dcfuyue").getFuyueName(card);
      if (!name) {
        return false;
      }
      return filter(get.autoViewAs({ name }, "unsure"), player, event);
    },
    check(card) {
      const player = get.player(), name = get.info("dcfuyue").getFuyueName(card);
      if (!name) {
        return 0;
      }
      if (_status.event.type != "phase") {
        return 1;
      }
      return player.getUseValue({ name }) + 0.1;
    },
    getFuyueName(card) {
      var _a;
      const skill = `eternal_dcfuyue_`;
      let tag = (_a = card.gaintag) == null ? void 0 : _a.find((tag2) => tag2.startsWith(skill));
      if (tag) {
        return tag.slice(skill.length);
      }
      return null;
    },
    hasFuyueTag(card) {
      var _a;
      return (_a = card.gaintag) == null ? void 0 : _a.some((tag) => tag.startsWith(`eternal_dcfuyue_`));
    },
    markAsFu(card, player) {
      var _a;
      const name = lib.inpile.filter((name2) => get.type(name2) != "equip" && card.name != name2).randomGet();
      const skill = `eternal_dcfuyue_`;
      let tag = (_a = card.gaintag) == null ? void 0 : _a.find((tag2) => tag2.startsWith(skill));
      if (tag) {
        player.removeGaintag(tag, card);
      }
      if (name) {
        tag = `${skill}${name}`;
        game.addTempTag(`dcfuyue_${name}`, `\u8D4B(${get.translation(name)})`);
        player.addGaintag(card, tag);
      }
    },
    group: ["dcfuyue_start"],
    subSkill: {
      start: {
        audio: "dcfuyue",
        trigger: {
          global: "phaseBefore",
          player: "enterGame"
        },
        filter(event, player) {
          return event.name !== "phase" || game.phaseNumber === 0;
        },
        forced: true,
        locked: true,
        async content(event, trigger, player) {
          const { markAsFu, hasFuyueTag } = get.info("dcfuyue");
          const cards = player.getCards("h").filter((card) => !hasFuyueTag(card));
          cards.forEach((card) => {
            markAsFu(card, player);
          });
        }
      }
    },
    ai: {
      threaten: 1.5,
      order: 11,
      result: { player: 1 },
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag) {
        const fuCards = player.getCards("hs", (card) => get.info("dcfuyue").hasFuyueTag(card));
        let name;
        if (tag === "respondSha") {
          name = "sha";
        } else if (tag === "respondShan") {
          name = "shan";
        } else {
          return false;
        }
        return fuCards.some((card) => get.info("dcfuyue").getFuyueName(card) === name);
      }
    }
  },
  dcwenlan: {
    init(player, skill) {
      player.addSkill(skill + "_mark");
    },
    onremove(player, skill) {
      player.removeSkill(skill + "_mark");
    },
    audio: 2,
    trigger: { player: ["useCardAfter", "respondAfter"] },
    filter(event, player) {
      const evts = game.getAllGlobalHistory("everything", (evt) => ["useCard", "respond"].includes(evt.name) && evt.player == player && get.type(evt.card) != "delay", event);
      if (evts.length < 2) {
        return false;
      }
      if (evts.indexOf(event) % 2 !== 1) {
        return false;
      }
      const { isFuyueCard, getNames } = get.info("dcwenlan");
      const bool1 = isFuyueCard(event, player);
      const lastEvt = evts.at(-2);
      const bool2 = isFuyueCard(lastEvt, player);
      const names1 = getNames(event, player);
      const names2 = getNames(lastEvt, player);
      return bool1 && bool2 && names1.containsSome(...names2) || player.hasCards("h");
    },
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      var _a;
      const evts = game.getAllGlobalHistory("everything", (evt) => ["useCard", "respond"].includes(evt.name) && evt.player == player && get.type(evt.card) != "delay", trigger);
      const { markAsFu } = get.info("dcfuyue");
      const { isFuyueCard, getNames } = get.info(event.name);
      const bool1 = isFuyueCard(trigger, player);
      const lastEvt = evts.at(-2);
      const bool2 = isFuyueCard(lastEvt, player);
      const names1 = getNames(trigger, player);
      const names2 = getNames(lastEvt, player);
      if (bool1 && bool2 && names1.containsSome(...names2)) {
        const num = names1.length + names2.length;
        const cards = [];
        const names = [];
        for (let i = 0; i < num; i++) {
          const card = get.cardPile2((cardx) => {
            return !cards.includes(cardx) && !names.includes(cardx.name) && (names1.includes(cardx.name) || names2.includes(cardx.name));
          });
          if (card) {
            cards.push(card);
            names.push(card.name);
          } else {
            continue;
          }
        }
        if (cards.length > 0) {
          await player.gain({
            cards,
            animate: "draw"
          });
          player.getCards("h", (card) => cards.includes(card)).forEach((card) => markAsFu(card, player));
        }
      } else if (player.hasCards("h")) {
        const result = await player.chooseCard({
          prompt: `\u6587\u6F9C\uFF1A\u9009\u62E9\u4EFB\u610F\u5F20\u624B\u724C\u6807\u8BB0\u4E3A\u201C\u8D4B\u201D\u6216\u66FF\u6362\u201C\u8D4B\u201D\u724C\u540D`,
          position: "h",
          selectCard: [1, Infinity],
          allowChooseAll: true,
          forced: true
        }).set("ai", (card) => 5 - get.value(card)).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
          for (const card of result.cards) {
            markAsFu(card, player);
          }
        }
      }
    },
    ai: {
      combo: "dcfuyue",
      threaten: 1.2
    },
    getNames(event, player) {
      var _a;
      const skill = `eternal_dcfuyue_`;
      const evtx = (_a = player.getAllHistory(
        "lose",
        (evtx2) => evtx2.getParent() === event && Object.keys(evtx2.gaintag_map).some((i) => {
          return evtx2.gaintag_map[i].some((tag) => tag.startsWith(skill));
        })
      )) == null ? void 0 : _a[0];
      if (!evtx) {
        return [];
      }
      const list = Object.keys(evtx.gaintag_map).reduce((sum, i) => {
        const tag = evtx.gaintag_map[i].find((tag2) => tag2.startsWith(skill));
        if (tag) {
          sum.add(tag.slice(skill.length));
        }
        return sum;
      }, []);
      return list.addArray([event.card.name, event.cards[0].name]);
    },
    isFuyueCard(event, player) {
      const skill = `eternal_dcfuyue_`;
      return player.hasAllHistory(
        "lose",
        (evtx) => evtx.getParent() === event && event.cards.length == 1 && Object.keys(evtx.gaintag_map).some((i) => {
          return evtx.gaintag_map[i].some((tag) => tag.startsWith(skill));
        })
      );
    },
    subSkill: {
      mark: {
        charlotte: true,
        init(player, skill) {
          const evts = game.getAllGlobalHistory("everything", (evt) => ["useCard", "respond"].includes(evt.name) && evt.player == player && get.type(evt.card) != "delay");
          if (evts.length) {
            const evt = evts.at(-1);
            const { isFuyueCard, getNames } = get.info("dcwenlan");
            const bool = isFuyueCard(evt, player);
            const names = getNames(evt, player);
            player.setStorage(skill, { bool, names }, true);
          }
        },
        onremove(player, skill) {
          delete player.storage[skill];
          player.removeTip(skill);
        },
        trigger: { player: ["useCard1", "respond"] },
        forced: true,
        popup: false,
        firstDo: true,
        filter(event, player) {
          return get.type(event.card) != "delay";
        },
        async content(event, trigger, player) {
          const { isFuyueCard, getNames } = get.info("dcwenlan");
          const bool = isFuyueCard(trigger, player);
          const names = getNames(trigger, player);
          player.setStorage(event.name, { bool, names }, true);
          if (bool) {
            player.addTip(
              event.name,
              `${get.translation(event.name)} ${player.getStorage(event.name, { bool: false, names: [] }).names.map((name) => get.translation(name)).join("\u3001")}`
            );
          } else {
            player.removeTip(event.name);
          }
        },
        intro: {
          content(storage = { bool: false, names: [] }, player) {
            if (storage == null ? void 0 : storage.bool) {
              return `<br><li>\u4F7F\u7528\u7684\u4E0A\u4E00\u5F20\u724C\u4E3A\u201C\u8D4B\u201D<li>\u724C\u540D\uFF1A${storage.names.map((name) => get.translation(name)).join("\u3001")}`;
            }
            return "\u5BE5\u843D\u7EB8\u4E0A\u6570\u8A00";
          }
        }
      }
    }
  },
  //木鹿大王
  dczhoufa: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      if (!player.hasCards("hes", (card) => get.type(card) != "basic")) {
        return false;
      }
      const list = get.inpileVCardList(([type, _, name, nature]) => get.is.damageCard(get.autoViewAs({ name, nature }, "unsure")));
      return list.some(([type, _, name, nature]) => {
        const vcard = get.autoViewAs({ name, nature }, "unsure");
        return event.filterCard(vcard, player, event);
      });
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList(([type, _, name, nature]) => {
          let vcard = get.autoViewAs({ name, nature }, "unsure");
          if (!get.is.damageCard(vcard)) {
            return false;
          }
          return event.filterCard(vcard, player, event);
        });
        return ui.create.dialog("\u5492\u6CD5", [list, "vcard"]);
      },
      check({ link: [type, _, name, nature] }) {
        return get.player().getUseValue(get.autoViewAs({ name, nature }, "unsure"));
      },
      backup(links, player) {
        return {
          audio: "dczhoufa",
          position: "hse",
          filterCard: (card) => get.type(card) != "basic",
          check(card) {
            return 8 - get.value(card);
          },
          viewAs: { name: links[0][2], nature: links[0][3], storage: { dczhoufa: true } },
          popname: true
        };
      },
      prompt(links, player) {
        return "\u5C06\u4E00\u5F20\u975E\u57FA\u672C\u724C\u5F53\u505A" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "\u4F7F\u7528";
      }
    },
    group: "dczhoufa_thunder",
    subSkill: {
      thunder: {
        charlotte: true,
        trigger: {
          source: "damageBegin1"
        },
        filter(event, player) {
          var _a, _b;
          return ((_b = (_a = event.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.dczhoufa) && !event.hasNature("thunder");
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          game.setNature(trigger, "thunder");
        }
      },
      backup: {}
    },
    ai: {
      order: 1,
      result: {
        player: 1
      }
    }
  },
  dcshouqun: {
    init(player, skill) {
      player.setStorage(skill, player.maxHp, true);
    },
    onremove: true,
    derivation: "dcyuxiang",
    frequent: true,
    audio: 2,
    trigger: {
      player: "phaseDrawBegin1"
    },
    filter(event) {
      return !event.numFixed;
    },
    check(event, player) {
      return player.maxHp > 0;
    },
    async content(event, trigger, player) {
      trigger.changeToZero();
      const cards = get.cards(player.maxHp, true);
      await player.showCards(cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010${get.translation(event.name)}\u3011`, true).set("isFlash", false).set("clearArena", false).set("callback", async function(event2, trigger2, player2) {
        const list = event2.cards.filter((card) => {
          if (["equip3", "equip4", "equip3_4"].includes(get.subtype(card))) {
            return true;
          } else if (get.type2(card) == "trick") {
            return true;
          }
          return ["sha", "jiu"].includes(get.name(card));
        });
        const result = await player2.chooseControl({
          choiceList: [`\u83B7\u5F97\u5176\u4E2D\u7684\u5750\u9A91\u724C\u3001\u9526\u56CA\u724C\u3001\u3010\u6740\u3011\u548C\u3010\u9152\u3011\uFF0C\u7136\u540E\u4F60\u4F53\u529B\u4E0A\u9650+1\uFF08\u4E0D\u80FD\u8D85\u8FC7\u521D\u59CB\u4E0A\u9650\uFF09`, `\u83B7\u5F97\u6240\u6709\u5C55\u793A\u724C\uFF0C\u7136\u540E\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\uFF0C\u4F60\u83B7\u5F97\u201C\u9A6D\u8C61\u201D\u4E14\u6BCF\u6B21\u53D7\u5230\u706B\u7130\u4F24\u5BB3\u540E\uFF0C\u4F53\u529B\u4E0A\u9650-1`],
          ai(event3, player3) {
            const { list: list2 } = get.event();
            if (player3.maxHp < 4) {
              return 0;
            }
            return 1;
          },
          list
        }).forResult();
        if ((result == null ? void 0 : result.control) && result.control != "cancel2") {
          if (result.index == 0) {
            const next = player2.gain(list, "gain2");
            await next;
            const { cards: cards2 } = next;
            if (player2.maxHp < player2.getStorage("dcshouqun", 6)) {
              await player2.gainMaxHp();
            }
          } else {
            await player2.gain({ cards: event2.cards, animate: "gain2" });
            await player2.addTempSkills("dcyuxiang", { player: "phaseBegin" });
            player2.addTempSkill("dcshouqun_debuff", { player: "phaseBegin" });
          }
        }
        game.broadcastAll(ui.clear);
      });
    },
    subSkill: {
      debuff: {
        charlotte: true,
        audio: "dcshouqun",
        trigger: {
          player: "damageEnd"
        },
        filter(event, player) {
          return event.hasNature("fire");
        },
        forced: true,
        async content(event, trigger, player) {
          await player.loseMaxHp();
        },
        ai: {
          neg: true,
          effect: {
            target(card, player, target) {
              if (get.tag(card, "fireDamage")) {
                return [1, -2];
              }
            }
          }
        }
      }
    }
  },
  dcyuxiang: {
    mod: {
      globalFrom(from, to, distance) {
        return distance - 2;
      }
    },
    trigger: {
      player: "useCardToPlayered"
    },
    filter(event, player) {
      if (get.distance(player, event.target) > 2) {
        return false;
      }
      return event.card.name == "sha" && !event.directHit.includes(event.target);
    },
    forced: true,
    logTarget: "target",
    async content(event, trigger, player) {
      trigger.directHit.add(trigger.target);
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        var _a;
        return ((_a = arg == null ? void 0 : arg.card) == null ? void 0 : _a.name) == "sha" && get.distance(player, arg.target) <= 2;
      }
    }
  },
  //魏讽
  dchuozhong: {
    audio: 2,
    enable: "phaseUse",
    usable: 2,
    filterCard: true,
    position: "h",
    check(card) {
      return 9 - get.value(card);
    },
    filter(event, player) {
      return player.hasCards("h") && game.hasPlayer((p) => p !== player && p.hasCards("he"));
    },
    filterTarget(card, player, target) {
      return player.inRange(target) && target !== player;
    },
    selectTarget: [1, Infinity],
    multiline: true,
    multitarget: true,
    lose: false,
    discard: false,
    delay: false,
    async content(event, trigger, player) {
      const {
        cards: [card],
        targets
      } = event;
      const type = get.type2(card);
      await player.showCards(card, `${get.translation(player)}\u53D1\u52A8\u4E86\u3016\u60D1\u4F17\u3017`);
      await game.doAsyncInOrder(targets, async (target) => {
        var _a;
        if (!game.hasPlayer((target2) => target2.hasCards("he"))) {
          return;
        }
        const result = await target.chooseCardTarget({
          prompt: `\u60D1\u4F17\uFF1A\u9009\u62E9\u4E00\u9879\uFF1A1.\u83B7\u5F97\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\uFF1B2.\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C\uFF08\u4E0D\u9009\u62E9\u5361\u724C\u5373\u89C6\u4E3A\u8FDB\u884C\u83B7\u5F97\u724C\u64CD\u4F5C\uFF09`,
          filterCard: true,
          position: "he",
          selectCard: [0, 1],
          complexSelect: true,
          filterTarget(card2, player2, target2) {
            var _a2;
            if (target2 === player2) return false;
            if (!((_a2 = ui.selected.cards) == null ? void 0 : _a2.length)) {
              if (target2 === get.event().sourcex) {
                return false;
              }
              return target2.hasCards("he");
            }
            return target2 === get.event().sourcex;
          },
          forced: true,
          type,
          sourcex: player,
          ai1(card2) {
            const player2 = get.player();
            if (player2.countCards("he") < 3) {
              return 0;
            }
            if (get.type2(card2) === get.event().type) {
              return 6.5 - get.value(card2);
            }
            return 5 - get.value(card2);
          },
          ai2(target2) {
            var _a2;
            const player2 = get.player();
            let att = get.attitude(player2, target2);
            if ((_a2 = ui.selected.cards) == null ? void 0 : _a2.length) {
              if (att < 0 && target2 === get.event().sourcex) {
                return 0;
              }
              if (target2.hasSkillTag("nogain")) {
                att /= 9;
              }
              return 4 - att;
            }
            return -att;
          }
        }).forResult();
        if ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length) {
          const { cards: cards2, targets: targets2 } = result;
          target.line(targets2);
          if (!(cards2 == null ? void 0 : cards2.length)) {
            await target.gainPlayerCard({
              target: targets2[0],
              position: "he",
              forced: true
            });
          } else {
            await target.give(cards2, targets2[0]);
          }
        }
      });
      const otherPlayers = game.filterPlayer((p) => p !== player);
      let maxHandCount = -1;
      const playersToDiscard = [];
      for (const p of otherPlayers) {
        let handNum = p.countCards("h");
        if (handNum > maxHandCount) {
          maxHandCount = handNum;
          playersToDiscard.length = 1;
          playersToDiscard[0] = p;
        } else if (handNum === maxHandCount) {
          playersToDiscard.push(p);
        }
      }
      await game.doAsyncInOrder(playersToDiscard, async (target) => {
        await target.showHandcards();
        const hs = target.getCards("he", (card2) => get.type2(card2) === type);
        if (hs.length) {
          target.$throw(hs.length, 1e3);
          game.log(target, "\u5C06", `#y${get.cnNumber(hs.length)}\u5F20\u724C`, "\u7F6E\u4E8E\u724C\u5806\u9876");
          await target.lose({
            cards: hs,
            position: ui.cardPile,
            insert_card: true
          });
        }
      });
    },
    ai: {
      order: 9,
      result: {
        player: 1,
        target: -1
      }
    }
  },
  dczhuguo: {
    audio: 2,
    forced: true,
    trigger: {
      global: ["loseAfter", "loseAsyncAfter", "cardsGotoPileAfter"]
    },
    usable: 3,
    filter(event, player, name, target) {
      if (event.name === "cardsGotoPile") {
        return true;
      }
      if (event.name === "lose") {
        if (event.position === ui.cardPile && event.getlx !== false && event.cards2.length) {
          return true;
        }
      }
      return game.hasPlayer((target2) => {
        return target2.hasHistory("lose", (evt) => {
          var _a;
          return evt.getParent() === event && evt.position === ui.cardPile && ((_a = evt.cards2) == null ? void 0 : _a.length);
        });
      });
    },
    async content(event, trigger, player) {
      await player.draw(2, "bottom");
    }
  },
  //张世平
  dcbinji: {
    audio: 2,
    trigger: { global: "roundStart" },
    filter(event, player) {
      return true;
    },
    check: () => true,
    async content(event, trigger, player) {
      await player.draw(3);
      if (!player.hasCards("he") || !game.hasPlayer((current) => current != player)) {
        return;
      }
      const result = await player.chooseCardTarget({
        prompt: `\u9554\u6D4E\uFF1A\u4EA4\u7ED9\u81F3\u591A\u4E09\u540D\u5176\u4ED6\u89D2\u8272\u5404\u4E00\u5F20\u724C`,
        filterTarget: lib.filter.notMe,
        selectTarget: [1, 3],
        filterCard: true,
        forced: true,
        selectCard: [1, 3],
        position: "he",
        complexSelect: true,
        targetprompt() {
          const links = ui.selected.cards;
          return ["\u83B7\u5F97", get.translation(links[ui.selected.targets.length - 1])].join("<br>");
        },
        filterOk() {
          return ui.selected.cards.length == ui.selected.targets.length;
        },
        ai1(card) {
          const player2 = get.player();
          const num = game.countPlayer((current) => current != player2 && get.attitude(player2, current) > 0);
          if (ui.selected.cards.length >= num) {
            return 0;
          }
          return 1 / Math.max(0.1, get.value(card));
        },
        ai2(target) {
          const player2 = get.player();
          if (ui.selected.targets.length >= ui.selected.cards.length) {
            return 0;
          }
          let att = get.attitude(player2, target);
          if (target.hasSkillTag("nogain")) {
            att /= 9;
          }
          return Math.max(4 + att, 1);
        }
      }).forResult();
      if (result == null ? void 0 : result.bool) {
        const { cards, targets } = result;
        player.addSkill(`${event.name}_gain`);
        await game.loseAsync({
          gain_list: targets.map((target, i) => [target, cards[i]]),
          giver: player,
          player,
          cards,
          gaintag: [event.name],
          animate: "giveAuto"
        }).setContent("gaincardMultiple");
      }
    },
    subSkill: {
      gain: {
        audio: "dcbinji",
        charlotte: true,
        forced: true,
        trigger: { global: ["loseAfter", "loseAsyncAfter", "addToExpansionAfter", "equipAfter", "addJudgeAfter", "gainAfter"] },
        getIndex(event, player) {
          return game.filterPlayer((target) => {
            var _a, _b;
            const evt = (_a = event.getl) == null ? void 0 : _a.call(event, target);
            return ((_b = evt == null ? void 0 : evt.hs) == null ? void 0 : _b.length) > 0 && Object.values(evt.gaintag_map).flat().includes("dcbinji");
          }).sortBySeat();
        },
        filter(event, player, name, target) {
          return true;
        },
        logTarget(event, player, name, target) {
          return target;
        },
        async content(event, trigger, player) {
          const {
            targets: [target]
          } = event;
          const card = get.cardPile((card2) => get.subtype(card2) == "equip1", void 0, "random");
          if (card) {
            await target.gain(card, "gain2");
          } else {
            target.chat("\u5339\u592B\u4E4B\u52C7\uFF0C\u611A\u8822\u4E4B\u81F3\uFF01");
          }
          await player.draw();
        }
      }
    }
  },
  dczangmao: {
    audio: 2,
    enable: "phaseUse",
    usable: 3,
    map: {
      discard: ["\u5F03\u7F6E\u4EFB\u610F\u5F20\u65B9\u5757\u724C\uFF0C\u7136\u540E\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u968F\u673A\u83B7\u5F97\u7B49\u91CF\u5F20\u5750\u9A91\u724C", () => get.player().countDiscardableCards(get.player(), "he", { suit: "diamond" })],
      give: ["\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u65B9\u5757\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u5176\u88C5\u5907\u533A\u4E00\u5F20\u5750\u9A91\u724C", () => get.player().countCards("he", { suit: "diamond" })],
      equip: ["\u5C06\u4E00\u5F20\u5750\u9A91\u724C\u7F6E\u5165\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u88C5\u5907\u533A\uFF0C \u7136\u540E\u5176\u4EA4\u7ED9\u4F60\u4E24\u5F20\u624B\u724C", () => get.player().countCards("he", (card) => ["equip3", "equip4", "equip3_4"].includes(get.subtype(card)))]
    },
    chooseButton: {
      dialog(event, player) {
        const map = get.info("dczangmao").map;
        const keys = Object.keys(map);
        return ui.create.dialog("\u9A75\u8D38\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879", [keys.map((key) => [key, map[key][0]]), "textbutton"], "hidden");
      },
      filter(button) {
        const map = get.info("dczangmao").map;
        return map[button.link][1]();
      },
      check(button) {
        return Math.random();
      },
      backup(links, player) {
        return {
          audio: "dczangmao",
          position: "he",
          ...links[0] == "discard" ? {} : { lose: false, discard: false, delay: false },
          check(card) {
            return 6 - get.value(card);
          },
          ...{
            discard: {
              filterCard(card, player2) {
                return get.suit(card) == "diamond" && lib.filter.cardDiscardable(card, player2, "dczangmao");
              },
              selectCard: [1, Infinity],
              async content(event, trigger, player2) {
                const { cards } = event;
                const gain = [];
                while (gain.length < cards.length) {
                  const card = get.cardPile((card2) => ["equip3", "equip4", "equip3_4"].includes(get.subtype(card2)) && !gain.includes(card2), void 0, "random");
                  if (card) {
                    gain.push(card);
                  } else {
                    break;
                  }
                }
                if (gain.length) {
                  await player2.gain(gain, "gain2");
                } else {
                  player2.chat("\u585E\u7FC1\u5931\u9A6C\uFF0C\u7109\u77E5\u975E\u798F");
                }
              }
            },
            give: {
              filterCard: { suit: "diamond" },
              filterTarget: lib.filter.notMe,
              async content(event, trigger, player2) {
                const { cards, target } = event;
                await player2.give(cards, target);
                if (target.countGainableCards(player2, "e", (card) => ["equip3", "equip4", "equip3_4"].includes(get.subtype(card)))) {
                  await player2.gainPlayerCard(target, "e", true).set("filterButton", (button) => ["equip3", "equip4", "equip3_4"].includes(get.subtype(button.link)));
                } else {
                  player2.chat("\u5176\u771F\u65E0\u9A6C\u90AA\uFF1F");
                }
              },
              ai: {
                result: {
                  target: 1
                }
              }
            },
            equip: {
              filterCard(card, player2) {
                return ["equip3", "equip4", "equip3_4"].includes(get.subtype(card));
              },
              filterTarget(card, player2, target) {
                return target != player2 && target.canEquip(ui.selected.cards[0], true);
              },
              async content(event, trigger, player2) {
                const { cards, target } = event;
                player2.$giveAuto(cards, target, false);
                await target.equip(cards[0]);
                const cardsx = target.getGainableCards(player2, "h");
                if (cardsx == null ? void 0 : cardsx.length) {
                  await target.chooseToGive({
                    target: player2,
                    position: "h",
                    selectCard: 2,
                    forced: true
                  });
                } else {
                  player2.chat("\u5176\u771F\u4E0D\u77E5\u9A6C\u4E5F\uFF01");
                }
              },
              ai: {
                result: {
                  target: -1
                }
              }
            }
          }[links[0]]
        };
      },
      prompt(links, player) {
        return `\u9A75\u8D38\uFF1A${get.info("dczangmao").map[links[0]][0]}`;
      }
    },
    subSkill: {
      backup: {}
    },
    ai: {
      order: 6,
      result: {
        player: 1
      }
    }
  },
  //马邈
  dczhangguan: {
    audio: 2,
    trigger: {
      global: "phaseBegin"
    },
    async cost(event, trigger, player) {
      const num = player.countCards("h") - player.hp;
      if (num > 0) {
        event.result = await player.chooseToDiscard(get.prompt2(event.skill), "h", num).set("ai", (card) => {
          if (get.event().eff) {
            return 10 - get.value(card);
          }
          return 0;
        }).set(
          "eff",
          (() => {
            const target = _status.currentPhase;
            if (!(target == null ? void 0 : target.countGainableCards(player, "he"))) {
              return false;
            }
            const eff = get.effect(target, { name: "shunshou_copy2" }, player, player);
            if (eff < 0 || get.attitude(player, target) > 0) {
              return false;
            }
            const bonos = player.hasSkill("dccongfeng") ? 3 : 6;
            return eff > Math.sqrt(num) * bonos;
          })()
        ).set("chooseonly", true).forResult();
      } else {
        event.result = await player.chooseBool({
          prompt: get.prompt2(event.skill),
          ai() {
            const player2 = get.player(), target = _status.currentPhase;
            if (player2.isDamaged()) return true;
            if ((target == null ? void 0 : target.isIn()) && get.attitude(player2, target) < 0) return true;
            return false;
          }
        }).forResult();
      }
    },
    async content(event, trigger, player) {
      var _a;
      const count = player.countCards("h");
      if (count < player.hp) {
        await player.drawTo(player.hp);
      }
      if ((_a = event.cards) == null ? void 0 : _a.length) {
        await player.modedDiscard(event.cards);
      }
      const num = player.countCards("h") - count;
      if (num <= 0) {
        await player.recover();
        const target = _status.currentPhase;
        const position = player == target ? "e" : "he";
        if ((target == null ? void 0 : target.isIn()) && target.hasGainableCards(player, position)) {
          await player.gainPlayerCard({ target, position, forced: true });
        }
      }
    },
    subSkill: {
      effect: {
        trigger: {
          global: "useCard"
        },
        charlotte: true,
        filter(event, player) {
          if (event.player == player) {
            return false;
          }
          const evts = game.getGlobalHistory("useCard", (evt) => evt.player != player);
          return (evts == null ? void 0 : evts.length) > 0 && get.color(event.card) == get.color(evts[0].card);
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          trigger.directHit.add(player);
        }
      }
    }
  },
  dccongfeng: {
    audio: 2,
    trigger: {
      global: ["gainAfter", "loseAsyncAfter"]
    },
    getIndex(event, player) {
      if (!event.getl || !event.getg) {
        return [];
      }
      const list = [], gains = event.getg(player), loses = event.getl(player).cards2;
      game.filterPlayer((current) => {
        const gains2 = event.getg(current), loses2 = event.getl(current).cards2;
        if (current == player) {
          return false;
        }
        if (gains2.length && loses.length && gains2.containsSome(...loses)) {
          list.add([current, player]);
        }
        if (gains.length && loses2.length && loses2.containsSome(...gains)) {
          list.add([player, current]);
        }
        return true;
      });
      return list;
    },
    filter(event, player, name, list) {
      if (event.getParent().name == "dccongfeng") {
        return false;
      }
      const [gain, lose] = list;
      return lose.countGainableCards(gain, "he");
    },
    async cost(event, trigger, player) {
      const [gain, lose] = event.indexedData;
      event.result = await gain.chooseBool(get.prompt(event.skill, lose, gain), "\u968F\u673A\u83B7\u5F97\u5176\u4E00\u5F20\u724C").set("choice", get.effect(lose, { name: "shunshou_copy2" }, gain, gain) > 0).forResult();
    },
    logTarget(event, player, name, list) {
      return list.find((current) => current != player);
    },
    async content(event, trigger, player) {
      const [gain, lose] = event.indexedData;
      const cards = lose.getGainableCards(gain, "he");
      if (cards == null ? void 0 : cards.length) {
        await gain.gain(cards.randomGets(1), "giveAuto");
      }
    }
  },
  //吉吉国王
  dczouyi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    selectTargetAI(event, player) {
      let cache = _status.event.getTempCache("dczouyi", "results");
      if (Array.isArray(cache)) {
        return cache;
      }
      let allPlayers = game.filterPlayer((current) => current != player), startNums = allPlayers.map((current) => current.countCards("h")), num = player.countCards("h");
      let draw = 0, discard = 0, all = 0;
      allPlayers.forEach((current, index) => {
        let countA = 1, countB = 1;
        for (let i = 0; i < startNums.length; i++) {
          let numx = startNums[i];
          if ((i != index || current.countCards("e")) && numx == num + 2 || i == index && num + 3 == numx) {
            countA++;
          }
          if (i != index && numx == num - 1 || i == index && num - 3 == numx) {
            countB++;
          }
        }
        allPlayers.forEach((current2, index2) => {
          let nums = startNums.slice(0), numx = num + 1, countC = 1;
          nums[index] -= 1;
          nums[index2] += 2;
          nums.forEach((value) => {
            if (value == numx) {
              countC++;
            }
          });
          if (countC > all) {
            all = countC;
          }
        });
        if (countA > draw) {
          draw = countA;
        }
        if (countB > discard) {
          discard = countB;
        }
      });
      event.putTempCache("dczouyi", "results", [draw, discard, all]);
      return [draw, discard, all];
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog(`###\u8BF9\u8BAE###${get.translation("dczouyi_info")}`, [
          [
            ["draw", "\u4F60\u6478\u4E24\u5F20\u724C\u5E76\u53EF\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C"],
            ["discard", "\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6478\u4E24\u5F20\u724C"]
          ],
          "textbutton"
        ]);
      },
      filter(button, player) {
        if (button.link == "discard") {
          return player.countDiscardableCards(player, "he");
        }
        return true;
      },
      check(button) {
        const player = get.player(), results = get.info("dczouyi").selectTargetAI(get.event(), player);
        if (results.minBy((i) => i) == results[["draw", "discard"].indexOf(button.link)]) {
          return 0;
        }
        return 1;
      },
      select: [1, 2],
      backup(links, player) {
        return {
          audio: "dczouyi",
          links,
          async content(event, trigger, player2) {
            var _a, _b;
            const { links: links2 } = get.info(event.name);
            if (links2.includes("draw")) {
              await player2.draw(2);
              if (game.hasPlayer((target) => target.countDiscardableCards(player2, "he") && target != player2)) {
                const result = await player2.chooseTarget(`\u8BF9\u8BAE\uFF1A\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C`, (card, player3, target) => {
                  return target.countDiscardableCards(player3, "he") && target != player3;
                }).set("ai", (target) => {
                  const { player: player3, readyToDiscard: bool } = get.event(), num2 = player3.countCards("h") - (bool ? 1 : 0), numx = target.countCards("h");
                  let eff = get.effect(target, { name: "guohe_copy2" }, player3, player3);
                  if (numx == num2 && target.countCards("e") || numx == num2 + 1) {
                    eff *= 3;
                  }
                  return eff;
                }).set("readyToDiscard", links2.includes("discard")).forResult();
                if ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length) {
                  const target = result.targets[0];
                  player2.line(target, "yellow");
                  await player2.discardPlayerCard(target, "he", true);
                }
              }
            }
            if (links2.includes("discard")) {
              await player2.chooseToDiscard("he", true);
              const result = await player2.chooseTarget(`\u8BF9\u8BAE\uFF1A\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6478\u4E24\u5F20\u724C`, lib.filter.notMe).set("ai", (target) => {
                const player3 = get.player(), num2 = player3.countCards("h"), numx = target.countCards("h") + 2;
                let eff = get.effect(target, { name: "wuzhong" }, player3, player3);
                if (num2 == numx) {
                  eff *= 3;
                }
                return eff;
              }).forResult();
              if ((_b = result == null ? void 0 : result.targets) == null ? void 0 : _b.length) {
                const target = result.targets[0];
                player2.line(target, "green");
                await target.draw(2);
              }
            }
            const num = game.countPlayer((target) => target.countCards("h") == player2.countCards("h"));
            if (num <= 0) {
              return;
            }
            player2.addMark("dcyanxi", num, false);
            if (player2.isDamaged()) {
              await player2.recover(num);
            }
          }
        };
      },
      prompt(links, player) {
        const map = {
          draw: "\u4F60\u6478\u4E24\u5F20\u724C\u5E76\u53EF\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C",
          discard: "\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6478\u4E24\u5F20\u724C"
        };
        return `###\u8BF9\u8BAE\uFF1A\u662F\u5426\u6267\u884C\u4E0B\u5217\u9009\u9879\uFF1F###${links.map((type) => map[type]).join("<br>")}`;
      }
    },
    ai: {
      order(item, player) {
        if (!player) {
          return 1;
        }
        let results = lib.skill.dczouyi.selectTargetAI(get.event(), player);
        return results.maxBy((i) => i) * 3;
      },
      result: {
        player: 1
      }
    },
    subSkill: {
      backup: {}
    }
  },
  dcyanxi: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      const card = get.autoViewAs({ name: "sha", isCard: true, storage: { dcyanxi: true } });
      return event.player != player && player.countMark("dcyanxi") > 0 && player.canUse(card, event.player, false, false);
    },
    logTarget: "player",
    check(event, player) {
      const card = get.autoViewAs({ name: "sha", isCard: true, storage: { dcyanxi: true } });
      return get.effect(event.player, card, player, player) > 0;
    },
    async content(event, trigger, player) {
      const target = trigger.player, card = get.autoViewAs({ name: "sha", isCard: true, storage: { dcyanxi: true } });
      let isFirst = true;
      player.addTempSkill("dcyanxi_jueqing");
      while (player.countMark(event.name) > 0 && player.canUse(card, target, false, false) && target.isIn()) {
        if (isFirst) {
          isFirst = false;
        } else {
          player.logSkill(event.name, target);
        }
        player.removeMark(event.name, 1, false);
        await player.useCard(card, target, false);
      }
      player.removeSkill("dcyanxi_jueqing");
    },
    intro: {
      content: "\u8FD8\u53EF\u4EE5\u53D1\u52A8#\u6B21"
    },
    ai: {
      combo: "dczouyi"
    },
    subSkill: {
      jueqing: {
        trigger: {
          source: "damageBefore"
        },
        charlotte: true,
        filter(event, player) {
          var _a, _b;
          return (_b = (_a = event.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.dcyanxi;
        },
        direct: true,
        async content(event, trigger, player) {
          trigger.cancel();
          trigger.player.loseHp(trigger.num);
        },
        ai: {
          jueqing: true
        }
      }
    }
  },
  //新杀诸葛均
  dcgengdu: {
    audio: 2,
    trigger: {
      player: "phaseUseBegin"
    },
    frequent: true,
    async content(event, trigger, player) {
      const cards = get.cards(4);
      await game.cardsGotoOrdering(cards);
      await player.showCards(cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u8015\u8BFB\u3011`);
      const list = ["red", "black"];
      const result = await player.chooseControl(list).set("prompt", "\u8015\u8BFB\uFF1A\u9009\u62E9\u4E00\u79CD\u989C\u8272\u7684\u724C\u83B7\u5F97").set(
        "choiceList",
        list.map((i) => {
          const colors = cards.filter((card) => get.color(card) == i);
          return `${get.translation(i)}\uFF1A${colors.length ? get.translation(colors) : "\u7A7A\u6C14"}`;
        })
      ).set("ai", () => {
        return get.event().results;
      }).set(
        "results",
        (() => {
          let count = (color2) => cards.filter((card) => get.color(card) == color2);
          let results = list.sort((a, b) => count(b) - count(a));
          return results[0];
        })()
      ).forResult();
      const color = result.control, gains = cards.filter((card) => get.color(card) == color);
      if (gains == null ? void 0 : gains.length) {
        await player.gain(gains, "gain2");
      }
      if (["red", "black"].includes(color)) {
        player.addTempSkill(`dcgengdu_${color}`, "phaseChange");
        player.setStorage(`dcgengdu_${color}`, cards.length - gains.length, true);
      }
    },
    subSkill: {
      red: {
        enable: "chooseToUse",
        charlotte: true,
        filter(event, player) {
          const list = event.dcgengduList;
          return list.length && player.countCards("hes", { color: "red" });
        },
        usable(skill, player) {
          return player.getStorage(skill, 0);
        },
        onChooseToUse(event) {
          if (game.online || event.dcgengduList) {
            return;
          }
          const player = event.player;
          let list = lib.inpile.filter((i) => {
            if (get.type(i) != "trick") {
              return false;
            }
            if (event && !event.filterCard(get.autoViewAs({ name: i }, "unsure"), player, event)) {
              return false;
            }
            return true;
          });
          game.checkGlobalHistory("useCard", (evt) => {
            if (list.includes(evt.card.name)) {
              list.remove(evt.card.name);
            }
          });
          event.set("dcgengduList", list);
        },
        chooseButton: {
          dialog(event, player) {
            const list = event.dcgengduList;
            return ui.create.dialog("\u8015\u8BFB", [list, "vcard"]);
          },
          check(button) {
            if (get.event().getParent().type != "phase") {
              return 1;
            }
            return get.player().getUseValue({ name: button.link[2] });
          },
          prompt(links, player) {
            return "\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u4F5C\u3010" + get.translation(links[0][2]) + "\u3011\u4F7F\u7528";
          },
          backup(links, player) {
            return {
              audio: "dcgengdu",
              filterCard(card, player2) {
                return get.color(card) === "red";
              },
              popname: true,
              check(card) {
                return 6 - get.value(card);
              },
              position: "hes",
              viewAs: { name: links[0][2] }
            };
          }
        },
        hiddenCard(player, name) {
          const skill = "dcgengdu_red";
          const count = player.stat[player.stat.length - 1].skill[skill] || 0;
          if (count >= get.info(skill).usable(skill, player)) {
            return false;
          }
          return player.hasCard((card) => {
            if (_status.connectMode && get.position(card) === "h") {
              return true;
            }
            return get.color(card) === "red";
          }, "hes");
        },
        ai: {
          fireAttack: true,
          skillTagFilter(player) {
            if (!player.countCards("hse", { color: "red" })) {
              return false;
            }
          },
          order: 1,
          result: {
            player(player) {
              if (_status.event.dying) {
                return get.attitude(player, _status.event.dying);
              }
              return 1;
            }
          }
        },
        intro: {
          content: "\u672C\u9636\u6BB5\u9650$\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u4F5C\u672C\u56DE\u5408\u672A\u88AB\u4F7F\u7528\u8FC7\u7684\u666E\u901A\u9526\u56CA\u724C\u4F7F\u7528"
        },
        onremove: true
      },
      black: {
        audio: "dcgengdu",
        trigger: {
          player: "useCardAfter"
        },
        usable(skill, player) {
          return player.getStorage(skill, 0);
        },
        filter(event, player) {
          if (!player.getStorage("dcgengdu_black", 0)) {
            return false;
          }
          return get.color(event.card) == "black";
        },
        forced: true,
        locked: false,
        charlotte: true,
        async content(event, trigger, player) {
          const next = player.draw(2);
          next.gaintag.add("dcgengdu");
          await next;
          player.addTempSkill("dcgengdu_mark");
        },
        intro: {
          content: "\u672C\u9636\u6BB5\u9650$\u6B21\uFF0C\u4F60\u4F7F\u7528\u9ED1\u8272\u724C\u540E\u6478\u4E24\u5F20\u724C\uFF0C\u8FD9\u4E9B\u724C\u672C\u56DE\u5408\u65E0\u6CD5\u4F7F\u7528\u6216\u6253\u51FA\u4E14\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650"
        },
        onremove: true
      },
      mark: {
        charlotte: true,
        locked: true,
        onremove(player) {
          player.removeGaintag("dcgengdu");
        },
        mod: {
          ignoredHandcard(card, player) {
            if (card.hasGaintag("dcgengdu")) {
              return true;
            }
          },
          cardDiscardable(card, player, name) {
            if (name == "phaseDiscard" && card.hasGaintag("dcgengdu")) {
              return false;
            }
          },
          cardEnabled(card, player) {
            var _a;
            if ((_a = card.cards) == null ? void 0 : _a.some((i) => i.hasGaintag("dcgengdu"))) {
              return false;
            }
          },
          cardRespondable(card, player) {
            var _a;
            if ((_a = card.cards) == null ? void 0 : _a.some((i) => i.hasGaintag("dcgengdu"))) {
              return false;
            }
          },
          cardSavable(card, player) {
            var _a;
            if ((_a = card.cards) == null ? void 0 : _a.some((i) => i.hasGaintag("dcgengdu"))) {
              return false;
            }
          }
        }
      },
      red_backup: {}
    }
  },
  dcgumai: {
    audio: 2,
    trigger: {
      player: "damageBegin3",
      source: "damageBegin1"
    },
    round: 1,
    filter(event, player) {
      return player.countCards("h");
    },
    check(event, player, name) {
      const { card } = event;
      if (name == "damageBegin3") {
        const effect2 = get.damageEffect(player, event.source, player, event.nature);
        const canFilterDamage2 = player.hasSkillTag("filterDamage", null, {
          player: event.source,
          card: event.card
        });
        if (canFilterDamage2) return false;
        return effect2 < 0;
      }
      const effect = get.damageEffect(event.player, player, player, event.nature);
      const canFilterDamage = event.player.hasSkillTag("filterDamage", null, {
        player,
        card
      });
      if (canFilterDamage) return false;
      return effect > 0;
    },
    prompt2(event, player, name) {
      const target = event.player;
      const { source } = event;
      return `${player == target ? "\u4F60" : get.translation(target)}\u5373\u5C06\u53D7\u5230${source ? `\u6765\u81EA${player == source ? "\u4F60" : get.translation(source)}` : "\u65E0\u6765\u6E90"}\u7684${event.num}\u70B9\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u6240\u6709\u624B\u724C\uFF0C\u4EE4\u6B64\u4F24\u5BB3${name == "damageBegin1" ? "+" : "-"}1`;
    },
    async content(event, trigger, player) {
      const suit = get.suit(player.getCards("h")[0], player), bool = player.getCards("h").every((card) => get.suit(card, player) == suit);
      await player.showHandcards(`${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u5B64\u8109\u3011`);
      if (event.triggername == "damageBegin1") {
        trigger.num++;
        player.popup(" +1 ", "fire");
        game.log(player, "\u4EE4\u6B64\u4F24\u5BB3+1");
      } else {
        trigger.num--;
        player.popup(" -1 ", "water");
        game.log(player, "\u4EE4\u6B64\u4F24\u5BB3-1");
      }
      if (bool) {
        const result = await player.chooseToDiscard("h", "\u5B64\u8109\uFF1A\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u91CD\u7F6E\u3010\u5B64\u8109\u3011").set("ai", (card) => {
          const { goon } = get.event();
          if (!goon) {
            return 0;
          }
          return 7 - get.value(card);
        }).set("goon", player.storage[`${event.name}_roundcount`]).forResult();
        if (result == null ? void 0 : result.bool) {
          player.refreshSkill(event.name);
        }
      }
    }
  },
  //新杀向宠
  dcguying: {
    getNum(player) {
      const history = player.getAllHistory("useSkill", (evt) => evt.skill == "dcguying");
      let count = 1;
      for (let i = history.length - 1; i >= 0; i--) {
        const record = history[i];
        if (record["dcguying_mark"] === true) {
          count++;
        } else {
          break;
        }
      }
      return count;
    },
    init(player, skill) {
      const num = get.info(skill).getNum(player);
      player.setStorage(skill, num, true);
      player.addTip(skill, `${get.translation(skill)} ${player.getStorage(skill)}`);
    },
    onremove(player, skill) {
      delete player.storage[skill];
      player.removeTip(skill);
    },
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    async cost(event, trigger, player) {
      const num = get.info(event.skill).getNum(player);
      player.setStorage(event.skill, num, true);
      player.addTip(event.skill, `${get.translation(event.skill)} ${player.getStorage(event.skill)}`);
      event.result = await player.chooseTarget(get.prompt(event.skill), [1, num], `\u4EE4\u81F3\u591A${get.cnNumber(num)}\u540D\u89D2\u8272\u83B7\u5F97\u4EE5\u4E0B\u6548\u679C\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u524D\uFF1A\u4E0B\u6B21\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u6478\u4F53\u529B\u4E0A\u9650\u5F20\u724C\uFF08\u81F3\u591A\u6478\u4E94\u5F20\uFF09\uFF0C\u7136\u540E\u5C06X\u5F20\u624B\u724C\u4EA4\u7ED9\u4F60\uFF08X\u4E3A\u5176\u624B\u724C\u6570\u51CF\u4F53\u529B\u4E0A\u9650\uFF09\u3002\u82E5\u5728\u6B64\u671F\u95F4\u6B64\u6548\u679C\u672A\u89E6\u53D1\uFF0C\u4F60\u4E0B\u6B21\u53D1\u52A8\u3016\u56FA\u8425\u3017\u53EF\u4EE5\u591A\u9009\u62E9\u4E00\u540D\u89D2\u8272\u3002`).set("ai", (target) => get.attitude(get.player(), target) / target.hp).forResult();
    },
    async content(event, trigger, player) {
      const history = player.getAllHistory("useSkill", (evt) => evt.skill == event.name);
      if (history.length) {
        history[history.length - 1][event.name + "_mark"] = true;
      }
      const targets = event.targets, skill = event.name + "_effect";
      player.addTempSkill(skill, { player: "phaseJieshuBegin" });
      player.markAuto(skill, targets);
    },
    intro: { content: "\u5F53\u524D\u3010\u56FA\u8425\u3011\u89D2\u8272\u6570\u4E0A\u9650\uFF1A#" },
    subSkill: {
      effect: {
        charlotte: true,
        onremove(player, skill) {
          delete player.storage[skill];
          lib.skill.dcguying.init(player, "dcguying");
        },
        marktext: "\u8425",
        intro: { content: "$\u4E0B\u6B21\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u6478\u4F53\u529B\u4E0A\u9650\u5F20\u724C\uFF08\u81F3\u591A\u6478\u4E94\u5F20\uFF09\uFF0C\u7136\u540E\u5C06\u8D85\u51FA\u4F53\u529B\u4E0A\u9650\u7684\u624B\u724C\u4EA4\u7ED9\u4F60" },
        audio: "dcguying",
        trigger: { global: "damageEnd" },
        filter(event, player) {
          return event.num > 0 && player.getStorage("dcguying_effect").includes(event.player);
        },
        forced: true,
        logTarget: "player",
        async content(event, trigger, player) {
          const history = player.getAllHistory("useSkill", (evt) => evt.skill == "dcguying");
          if (history.length) {
            history[history.length - 1]["dcguying_mark"] = false;
          }
          lib.skill.dcguying.init(player, "dcguying");
          const target = trigger.player;
          player.unmarkAuto(event.name, target);
          if (!player.getStorage(event.name).length) {
            player.removeSkill(event.name);
          }
          await target.draw(Math.min(5, target.maxHp));
          const num = target.countCards("h") - target.maxHp;
          if (num > 0 && target != player) {
            await target.chooseToGive(`\u56FA\u8425\uFF1A\u5C06${get.cnNumber(num)}\u5F20\u624B\u724C\u4EA4\u7ED9${get.translation(player)}`, player, num, true).set("ai", (card) => {
              return (get.event().goon > 0 ? 8 : 6) - get.value(card);
            }).set("goon", get.attitude(target, player));
          }
        }
      }
    }
  },
  dcmuzhen: {
    audio: 2,
    enable: "phaseUse",
    onChooseToUse(event) {
      if (game.online) {
        return;
      }
      const count = event.player.getHistory("useSkill", (evt) => evt.skill == "dcmuzhen" && evt.event.getParent("phaseUse") === event.getParent()).length + 1;
      event.set("dcmuzhen_count", count);
    },
    filter(event, player) {
      const types = player.getCards("he").map((card) => get.type2(card)).unique(), count = event.dcmuzhen_count;
      return types.length > 0 && types.some((type) => !player.getStorage("dcmuzhen_used").includes(type) && player.countCards("he", (card) => get.type2(card, player) == type) >= count);
    },
    filterTarget: lib.filter.notMe,
    filterCard(card, player) {
      const selected = ui.selected.cards, type = get.type2(card, player), bool = !player.getStorage("dcmuzhen_used").includes(type);
      if (!selected.length) {
        return bool;
      }
      return get.type2(selected[0], player) == type && bool;
    },
    selectCard() {
      const count = get.event().dcmuzhen_count;
      return count;
    },
    position: "he",
    complexCard: true,
    lose: false,
    discard: false,
    delay: false,
    async content(event, trigger, player) {
      var _a;
      const cards = event.cards, num = cards.length, type = get.type2(cards[0], player), target = event.targets[0], str = get.translation(target);
      player.addTempSkill(event.name + "_used", ["phaseChange", "phaseAfter"]);
      player.markAuto(event.name + "_used", type);
      await player.give(cards, target);
      const list = [`\u4EE4${str}\u5F03\u7F6E\u7B49\u91CF\u5176\u4ED6\u7C7B\u578B\u7684\u724C`, `\u83B7\u5F97${str}\u573A\u4E0A\u7B49\u91CF\u7684\u724C`, `\u4EE4${str}\u5C55\u793A\u724C\u5806\u9876\u7B49\u91CF\u7684\u724C\uFF0C\u5E76\u83B7\u5F97\u5176\u4E2D\u7C7B\u578B\u76F8\u540C\u7684\u724C`], controls = [1, 2, 3].map((num2) => "\u9009\u9879" + (num2 == 2 ? "\u4E8C" : get.cnNumber(num2)));
      if (!target.countGainableCards(player, "ej")) {
        list[1] = `<span style="opacity:0.5; ">${list[1]}</span>`;
        controls.remove(controls[1]);
      }
      const result = await player.chooseControl(controls).set("choiceList", list).set("prompt", `\u7766\u9635\uFF1A\u4EE4${str}\u6267\u884C\u4E00\u9879`).set("ai", () => {
      }).forResult();
      if (!(result == null ? void 0 : result.control)) {
        return;
      }
      if (result.control == "\u9009\u9879\u4E00") {
        const resultx = await target.chooseToDiscard(`\u7766\u9635\uFF1A\u8BF7\u5F03\u7F6E${num}\u5F20\u7C7B\u578B\u4E0D\u4E3A${get.translation(type)}\u7684\u724C`, "he", num, true, (card) => {
          var _a2;
          return (_a2 = get.event().cardsx) == null ? void 0 : _a2.includes(card);
        }).set(
          "cardsx",
          target.getCards("he", (card) => get.type2(card, target) != type)
        ).forResult();
        if (((_a = resultx == null ? void 0 : resultx.cards) == null ? void 0 : _a.length) < num) {
          await target.showHandcards();
        }
      } else if (result.control == "\u9009\u9879\u4E8C") {
        await player.gainPlayerCard(target, "ej", num, true);
      } else if (result.control == "\u9009\u9879\u4E09") {
        const cardsx = get.cards(num, true);
        await target.showCards(cardsx);
        const gain = cardsx.filter((card) => get.type(card, false) === type);
        if (gain.length) {
          await target.gain(gain, "gain2");
        }
      }
    },
    subSkill: {
      used: {
        onremove: true,
        charlotte: true,
        intro: {
          content: "\u5DF2\u4EA4\u51FA\u8FC7<span class=thundertext>$</span>"
        }
      }
    }
  },
  //新杀夏侯玄
  dcboxuan: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      var _a, _b, _c;
      if (!((_a = event.targets) == null ? void 0 : _a.length) || !((_b = event.cards) == null ? void 0 : _b.length)) {
        return false;
      }
      if (!((_c = event.targets) == null ? void 0 : _c.some((target) => target != player)) && !player.storage.dcboxuan) {
        return false;
      }
      return player.hasHistory("lose", (evt) => {
        var _a2, _b2;
        const evtx = evt.relatedEvent || evt.getParent();
        if (evtx != event) {
          return false;
        }
        return (_b2 = (_a2 = evt.getl(player)) == null ? void 0 : _a2.hs) == null ? void 0 : _b2.length;
      });
    },
    frequent: true,
    check: () => true,
    async content(event, trigger, player) {
      const cards = get.bottomCards(3, true);
      await player.showCards(cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u535A\u7384\u3011`).set("log", (cards2, player2) => [player2, "\u5C55\u793A\u4E86\u724C\u5806\u5E95\u7684", cards2]);
      const list = ["cardNameLength", "suit", "type2"].map((attri) => cards.some((card) => get[attri](trigger.card) == get[attri](card)));
      if (list[0]) {
        await player.draw();
      }
      if (list[1] && game.hasPlayer((target) => {
        return target.countDiscardableCards(player, "he") && target != player;
      })) {
        const result = await player.chooseTarget(`\u535A\u7384\uFF1A\u4F60\u53EF\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C`, (card, player2, target) => {
          return target.countDiscardableCards(player2, "he") && target != player2;
        }).set("ai", (target) => get.effect(target, { name: "guohe_copy2" }, get.player(), get.player())).forResult();
        if (result == null ? void 0 : result.targets) {
          player.line(result.targets);
          await player.discardPlayerCard(result.targets[0], "he", true);
        }
      }
      if (list[2] && cards.some((card) => player.hasUseTarget(card, true, true))) {
        const result = await player.chooseCardButton(`\u535A\u7384\uFF1A\u4F60\u53EF\u4EE5\u4F7F\u7528\u4E00\u5F20\u5C55\u793A\u724C`, cards).set("filterButton", (button) => get.player().hasUseTarget(button.link, true, true)).set("ai", (button) => get.player().getUseValue(button.link)).forResult();
        if (result == null ? void 0 : result.links) {
          const card = result.links[0];
          if (player.hasUseTarget(card, true, true)) {
            await player.chooseUseTarget(card);
          }
        }
      }
    }
  },
  dcboxuan_rewrite: {
    //空技能，博玄修改后
  },
  dcyizheng: {
    audio: 2,
    trigger: { player: ["phaseBegin"] },
    filter(event, player) {
      return player.hasCards("h") && game.hasPlayer((target) => {
        return target != player && target.hasCards("h");
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), [1, Infinity], (card, player2, target) => {
        return target != player2 && target.hasCards("h");
      }).set("ai", (target) => {
        if (player.hp == 1) {
          return 0;
        }
        return -get.attitude(get.player(), target);
      }).forResult();
    },
    async content(event, trigger, player) {
      const targets = [player].concat(event.targets).sortBySeat();
      let showEvent = player.chooseCardOL(targets, "\u8BAE\u653F\uFF1A\u8BF7\u9009\u62E9\u8981\u5C55\u793A\u7684\u724C", true).set("ai", function(card) {
        return -get.value(card);
      }).set("source", player);
      showEvent.aiCard = function(target) {
        const hs = target.getCards("h");
        return { bool: true, cards: [hs.randomGet()] };
      };
      showEvent._args.remove("glow_result");
      const result = await showEvent.forResult();
      const cards = [];
      for (var i = 0; i < targets.length; i++) {
        cards.push(result[i].cards[0]);
      }
      await player.showCards(cards, `${get.translation(player)} \u53D1\u52A8\u4E86\u3010${get.translation(event.name)}\u3011`, false).set("multipleShow", true).set("customButton", (button) => {
        const target = get.owner(button.link);
        if (target) {
          button.node.gaintag.innerHTML = target.getName();
        }
      }).set("delay_time", targets.length * 1.5);
      if (cards.map((card) => get.type2(card)).unique().length == 1) {
        player.popup("\u6D17\u5177");
        const result2 = await player.chooseTarget(true).set("createDialog", [`\u8BAE\u653F\uFF1A\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u8FD9\u4E9B\u724C`, cards]).set("ai", (target) => get.attitude(get.player(), target)).forResult();
        if (result2 == null ? void 0 : result2.targets) {
          const target = result2.targets[0];
          player.line(target);
          let gainEvent = target.gain(cards);
          gainEvent.set(
            "givers",
            targets.filter((i2) => i2 != target)
          );
          gainEvent.set("animate", function(event2) {
            const player2 = event2.player, cards2 = event2.cards, givers = event2.givers;
            for (let i2 = 0; i2 < givers.length; i2++) {
              givers[i2].$give(cards2[i2], player2);
            }
            return 500;
          });
          await gainEvent;
        }
      } else {
        player.popup("\u676F\u5177");
        await game.loseAsync({
          lose_list: targets.map((target, index) => {
            return [target, [cards[index]]];
          }),
          discarder: player
        }).setContent("discardMultiple");
      }
    }
  },
  dcguilin: {
    audio: 2,
    derivation: ["dcboxuan_rewrite"],
    limited: true,
    unique: true,
    skillAnimation: true,
    animationColor: "thunder",
    enable: "phaseUse",
    trigger: { player: "dying" },
    filter(event, player) {
      if (event.name == "dying") {
        return player.isDying();
      }
      return true;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.recoverTo(player.maxHp);
      await player.removeSkills("dcyizheng");
      if (player.hasSkill("dcboxuan", null, null, false)) {
        player.storage.dcboxuan = true;
      }
      game.log(player, "\u4FEE\u6539\u4E86", "#g\u3010\u535A\u7384\u3011");
    },
    ai: {
      order: 10,
      result: {
        player: (player) => get.recoverEffect(player, player, player)
      }
    }
  },
  //侯成
  dcxianniang: {
    audio: 2,
    trigger: {
      player: ["loseAfter", "damageEnd"],
      global: "loseAsyncAfter"
    },
    filter(event, player) {
      var _a, _b, _c;
      if (player.getStorage("dcxianniang_used").includes(event.name === "damage" ? "damage" : "lose")) {
        return false;
      }
      if (!game.hasPlayer((current) => player.countCards("h") <= current.countCards("h") && current.hasCards(current == player ? "e" : "he"))) {
        return false;
      }
      if (event.name === "damage") {
        return true;
      }
      if (event.type !== "discard" || (event.discarder || event.getParent(2).player) === player) {
        return false;
      }
      return ((_c = (_b = (_a = event.getl) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.cards2) != null ? _c : []).length > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return player2.countCards("h") <= target.countCards("h") && target.hasCards(target == player2 ? "e" : "he");
      }).set("ai", (target) => {
        let att = get.attitude(get.player(), target) * -1;
        if (target.getHp() < target.countCards("h")) {
          return att * 2;
        }
        return att;
      }).forResult();
    },
    async content(event, trigger, player) {
      player.addTempSkill(event.name + "_used", "roundStart");
      player.markAuto(event.name + "_used", trigger.name == "damage" ? "damage" : "lose");
      const {
        targets: [target]
      } = event;
      const tag = event.name + "_tag";
      const position = target != player ? "he" : "e";
      if (!target.hasGainableCards(player, position)) {
        return;
      }
      const next = player.gainPlayerCard(target, [1, 2], position, true);
      next.gaintag.add(tag);
      const { links } = await next.forResult();
      if (!(links == null ? void 0 : links.length)) {
        return;
      }
      player.addSkill(tag);
      const num = links.length;
      const targetsx = game.filterPlayer((current) => current != player && current != target);
      if (player.countCards("h") && targetsx.length) {
        const { bool, cards, targets } = await player.chooseCardTarget({
          prompt: "\u732E\u917F\uFF1A\u4F60\u53EF\u5C06\u81F3\u591A" + get.cnNumber(num) + "\u5F20\u724C\u4EA4\u7ED9\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272",
          filterCard: true,
          position: "he",
          selectCard: [1, num],
          filterTarget: (card, player2, target2) => get.event().targetsx.includes(target2),
          ai1(card) {
            if (card.name == "du") {
              return 10;
            }
            const player2 = get.player();
            if (!game.hasPlayer((current) => {
              return get.attitude(player2, current) > 0 && !current.hasSkillTag("nogain");
            })) {
              return 0;
            }
            return 1 / Math.max(0.1, get.value(card));
          },
          ai2(target2) {
            let player2 = get.player(), att = get.attitude(player2, target2);
            if (ui.selected.cards[0].name == "du") {
              return -att;
            }
            if (target2.hasSkillTag("nogain")) {
              att /= 6;
            }
            return att;
          },
          targetsx
        }).forResult();
        if (bool) {
          player.line(targets[0]);
          targets[0].addSkill(tag);
          const next2 = targets[0].gain(cards, player, "giveAuto");
          next2.gaintag.add(tag);
          await next2;
        }
      }
      if (player.getRoundHistory("gain", (evt) => evt.getParent(2).name == event.name && evt.source != player).reduce((num2, evt) => num2 + evt.cards.length, 0) > 2) {
        await player.loseHp();
      }
    },
    subSkill: {
      tag: {
        charlotte: true,
        mod: {
          cardname(card) {
            const evt = get.event();
            if (evt.name !== "chooseToUse") {
              return;
            }
            if (get.type(card, null, false) == "basic" && card.hasGaintag("dcxianniang_tag")) {
              return "jiu";
            }
          },
          cardnature(card) {
            const evt = get.event();
            if (evt.name !== "chooseToUse") {
              return;
            }
            if (get.type(card, null, false) == "basic" && card.hasGaintag("dcxianniang_tag")) {
              return false;
            }
          }
        },
        ai: {
          save: true,
          skillTagFilter(player, tag, arg) {
            if (!player.countCards("h", (card) => {
              return get.type(card, null, false) == "basic" && card.hasGaintag("dcxianniang_tag");
            })) {
              return false;
            }
          }
        }
      },
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  //张翼
  dcmurui: {
    //direct打赢复活赛力
    audio: 2,
    trigger: {
      global: ["roundStart", "phaseAfter"],
      player: "phaseBegin"
    },
    filter(event, player, name) {
      if (player.getStorage("dcmurui_filter").includes(name)) {
        return false;
      }
      return name === "phaseAfter" && game.getGlobalHistory("everything", (evt) => evt.name == "die").length || ["phaseBegin", "roundStart"].includes(name);
    },
    direct: true,
    clearTime: true,
    async content(event, trigger, player) {
      let name = event.triggername;
      player.when({ player: ["useCardAfter", "dcmurui"] }, false).filter((evt, player2, namex) => {
        return namex === "dcmurui" || player2.getStorage("dcmurui").includes(evt.card) && ["sourceDamage", "damage"].some((type) => game.hasPlayer2((current) => current.hasHistory(type, (evtx) => evt.card === evtx.card)));
      }).assign({ firstDo: true }).step(async (event2, trigger2, player2) => {
        if (event2.triggername === "dcmurui") {
          return;
        }
        await player2.draw(2);
        player2.markAuto("dcmurui_filter", name);
        player2.markSkill("dcaoren");
      }).finish();
      const result = await player.chooseToUse("\u4F7F\u7528\u4E00\u5F20\u724C\uFF0C\u82E5\u9020\u6210\u4F24\u5BB3\u5219\u4E0D\u80FD\u518D\u4E8E\u6B64\u65F6\u7528\u724C").set("oncard", () => {
        const event2 = get.event(), { card, player: player2 } = event2;
        player2.markAuto("dcmurui", [card]);
      }).set("addCount", false).set("logSkill", event.name).forResult();
      await event.trigger("dcmurui");
    }
  },
  dcaoren: {
    audio: 2,
    intro: {
      markcount: (_, player) => player.getStorage("dcmurui_filter").length - player.countMark("dcaoren_used"),
      content: (_, player) => "\u5F53\u524D\u5269\u4F59\u53D1\u52A8\u6B21\u6570\uFF1A" + (player.getStorage("dcmurui_filter").length - player.countMark("dcaoren_used"))
    },
    trigger: {
      player: "useCardAfter"
    },
    filter: (event, player) => player.countMark("dcaoren_used") < player.getStorage("dcmurui_filter").length && get.type(event.card) === "basic" && event.cards.filterInD().length,
    async content(event, trigger, player) {
      await player.gain(trigger.cards.filterInD(), "gain2");
      player.addMark("dcaoren_used", 1, false);
      player.addTempSkill("dcaoren_used", "roundStart");
    },
    ai: {
      combo: "dcmurui"
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  //庞宏
  dcpingzhi: {
    audio: 2,
    mark: true,
    zhuanhuanji: true,
    marktext: "\u262F",
    usable: 1,
    enable: "phaseUse",
    filterTarget(card, player, target) {
      return target.countCards("h");
    },
    intro: {
      content(storage) {
        return "\u8F6C\u6362\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u89C2\u770B\u4E00\u540D\u89D2\u8272\u7684\u624B\u724C\u5E76\u5C55\u793A\u5176\u4E2D\u4E00\u5F20\u724C\uFF0C" + (storage ? "\u7136\u540E\u5176\u4F7F\u7528\u6B64\u724C\uFF0C\u82E5\u6B64\u724C\u9020\u6210\u4F24\u5BB3" : "\u4F60\u5F03\u7F6E\u6B64\u724C\uFF0C\u7136\u540E\u5176\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u706B\u653B\u3011\uFF0C\u82E5\u5176\u672A\u56E0\u6B64\u9020\u6210\u4F24\u5BB3") + "\u5219\u6B64\u6280\u80FD\u89C6\u4E3A\u672A\u53D1\u52A8\u8FC7\u3002";
      }
    },
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0];
      player.changeZhuanhuanji(event.name);
      const result = await player.choosePlayerCard(target, true, `\u8BF7\u9009\u62E9${get.translation(target)}\u4E00\u5F20\u624B\u724C\u5C55\u793A`, "visible", "h").set("ai", (button) => {
        const { player: player2, target: target2 } = get.event(), { link } = button;
        const att = get.attitude(player2, target2), storage = player2.storage.dcpingzhi, huogong = get.autoViewAs({ name: "huogong", isCard: true });
        if (att > 0) {
          return storage ? 6 - get.value(link) : player2.getUseValue(link);
        }
        return storage ? get.value(link) + get.effect(player2, huogong, target2, player2) < 0 && !player2.hasCard((card) => get.suit(card) == get.suit(link)) ? 2 : 0 : -target2.getUseValue(link);
      }).forResult();
      if (!((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length)) {
        return;
      }
      const { cards } = result;
      player.addTempSkill(event.name + "_check", "phaseUseAfter");
      await player.showCards(cards, `${get.translation(player)}\u5BF9${get.translation(target)}\u53D1\u52A8\u4E86\u3010\u8BC4\u9A98\u3011`);
      if (player.storage[event.name]) {
        await target.modedDiscard(cards, player);
        const huogong = get.autoViewAs({ name: "huogong", isCard: true });
        if (target.canUse(huogong, player, false)) {
          await target.useCard(huogong, player, false);
        } else if (player.getStat("skill")[event.name]) {
          delete player.getStat("skill")[event.name];
          game.log(player, "\u91CD\u7F6E\u4E86", "#g\u3010\u8BC4\u9A98\u3011");
        }
      } else if (target.hasUseTarget(cards[0])) {
        await target.chooseUseTarget(cards[0], true, false);
      }
    },
    ai: {
      order(item, player) {
        const storage = player.storage.dcpingzhi;
        if (!storage) {
          return game.hasPlayer((current) => get.effect(current, { name: "guohe_copy2" }, player, player) + get.effect(player, { name: "huogong" }, current, player) > 0) ? 10 : 1;
        }
        return game.hasPlayer((current) => get.effect(current, { name: "guohe_copy2" }, player, player) > 0 || current.hasCard((card) => current.hasValueTarget(card) > 0, "h") && get.attitude(player, current) > 0) ? 10 : 1;
      },
      result: {
        target(player, target) {
          const storage = player.storage.dcpingzhi;
          if (!storage) {
            return !player.countCards("h") || get.effect(target, { name: "guohe_copy2" }, player, player) + get.effect(player, { name: "huogong" }, target, player) > 0 ? -1 : 0;
          }
          return get.attitude(player, target) > 0 && target.hasCard((card) => target.hasValueTarget(card) > 0, "h") ? 1 : get.effect(target, { name: "guohe_copy2" }, player, player);
        }
      }
    },
    subSkill: {
      check: {
        trigger: { global: "useCardAfter" },
        filter(event, player) {
          if (!player.getStat().skill.dcpingzhi) {
            return false;
          }
          if (player.storage.dcpingzhi) {
            return event.getParent().name == "dcpingzhi" && !game.hasPlayer2((current) => current.hasHistory("damage", (evtx) => evtx.card === event.card));
          } else {
            return event.getParent(2).name == "dcpingzhi" && game.hasPlayer2((current) => current.hasHistory("damage", (evtx) => evtx.card === event.card));
          }
        },
        charlotte: true,
        silent: true,
        async content(event, trigger, player) {
          delete player.getStat("skill").dcpingzhi;
          game.log(player, "\u91CD\u7F6E\u4E86", "#g\u3010\u8BC4\u9A98\u3011");
        }
      }
    }
  },
  dcgangjian: {
    audio: 2,
    trigger: {
      global: "phaseAfter"
    },
    forced: true,
    filter(event, player) {
      if (player.getHistory("damage").length) {
        return false;
      }
      let num = 0;
      game.getGlobalHistory("everything", (evt) => {
        return evt.name == "showCards" && evt.cards.length;
      }).forEach((evt) => {
        num += evt.cards.length;
      });
      return num > 0;
    },
    async content(event, trigger, player) {
      let num = 0;
      game.getGlobalHistory("everything", (evt) => {
        return evt.name == "showCards" && evt.cards.length;
      }).forEach((evt) => {
        num += evt.cards.length;
      });
      await player.draw(Math.min(num, 5));
    }
  },
  //乐周瑜
  dcguyin: {
    audio: 2,
    trigger: { global: ["loseAfter", "cardsDiscardAfter", "loseAsyncAfter", "gameDrawBegin"] },
    filter(event, player) {
      if (event.name == "gameDraw") {
        return true;
      } else if (event.name.indexOf("lose") === 0) {
        if (event.type != "discard" || event.getlx === false || event.position !== ui.discardPile) {
          return false;
        }
      } else {
        const evtx = event.getParent();
        if (evtx.name !== "orderingDiscard") {
          return false;
        }
        const evt2 = evtx.relatedEvent || evtx.getParent();
        if (evt2.name != "useCard") {
          return false;
        }
      }
      const list = game.filterPlayer2((current) => player != current).reduce((listx, i) => {
        if (i._start_cards) {
          listx.addArray(i._start_cards);
        }
        return listx;
      }, []);
      return game.hasPlayer((current) => {
        var _a;
        const cards = event.name == "cardsDiscard" ? event.cards.filterInD("d") : ((_a = event.getl(current)) == null ? void 0 : _a.cards2) || [];
        return cards.some((card) => list.includes(card));
      });
    },
    forced: true,
    async content(event, trigger, player) {
      if (trigger.name == "gameDraw") {
        const me = player;
        const numx = trigger.num;
        trigger.num = function(player2) {
          return player2 == me ? 0 : 1 + (typeof numx == "function" ? numx(player2) : numx);
        };
      } else {
        await player.draw();
      }
    }
  },
  dcpinglu: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      if (player.hasCard((card) => card.hasGaintag("dcpinglu_mark"), "h")) {
        return false;
      }
      return game.hasPlayer((current) => get.info("dcpinglu").filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return player.inRange(target) && target.countGainableCards(player, "h");
    },
    selectTarget: -1,
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      const gains = [];
      for (const target of event.targets.sortBySeat()) {
        const cards = target.getCards("h", (card) => lib.filter.canBeGained(card, target, player));
        if (cards.length) {
          gains.push(cards.randomGet());
        }
      }
      if (!gains.length) {
        return;
      }
      player.addTempSkill(event.name + "_mark", "phaseUseAfter");
      const next = player.gain(gains, "giveAuto");
      next.gaintag.add(event.name + "_mark");
      await next;
    },
    ai: {
      order: 10,
      result: {
        player: 1
      }
    },
    subSkill: {
      mark: {
        mod: {
          aiOrder(player, card, num) {
            if (get.itemtype(card) == "card" && card.hasGaintag("dcpinglu_mark") && game.hasPlayer((current) => {
              return player.inRange(current) && current.countGainableCards(player, "h") && get.attitude(player, current) < 0;
            })) {
              return num + 0.1;
            }
          }
        },
        charlotte: true,
        onremove: (player, skill) => player.removeGaintag(skill)
      }
    }
  },
  //乐貂蝉
  dctanban: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      const cards = player.getCards("h");
      player.addGaintag(cards, "dctanban");
    },
    mod: {
      ignoredHandcard(card) {
        if (card.hasGaintag("dctanban")) {
          return true;
        }
      },
      cardDiscardable(card, _, name) {
        if (name == "phaseDiscard" && card.hasGaintag("dctanban")) {
          return false;
        }
      }
    },
    group: "dctanban_change",
    subSkill: {
      change: {
        audio: "dctanban",
        trigger: { player: "phaseDrawEnd" },
        filter(event, player) {
          return player.countCards("h");
        },
        prompt2: () => "\u4EA4\u6362\u624B\u724C\u4E2D\u7684\u201C\u6A80\u677F\u201D\u724C",
        check(event, player) {
          return player.countCards("h", (card) => !card.hasGaintag("dctanban")) * 2 < player.countCards("h");
        },
        async content(event, trigger, player) {
          const cards = player.getCards("h", (card) => !card.hasGaintag("dctanban"));
          player.removeGaintag("dctanban");
          player.addGaintag(cards, "dctanban");
        }
      }
    }
  },
  dcdiou: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      if (!player.hasCard((card) => _status.connectMode || !card.hasGaintag("dctanban"), "h")) {
        return false;
      }
      return player.hasHistory("lose", (evt) => {
        const evtx = evt.relatedEvent || evt.getParent();
        if (evtx != event) {
          return false;
        }
        return Object.keys(evt.gaintag_map).some((i) => evt.gaintag_map[i].includes("dctanban"));
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard(get.prompt2(event.skill), (card, player2) => {
        return !card.hasGaintag("dctanban");
      }).set("ai", (card) => {
        const player2 = get.player();
        const shown = game.getGlobalHistory("everything", (evt) => {
          return evt.name === "showCards";
        }).reduce((list, evt) => list.addArray(evt.cards), []);
        const cardx = {
          name: get.name(card, player2),
          nature: get.nature(card, player2),
          isCard: true
        };
        return player2.getUseValue(cardx) + (shown.includes(card) && get.event().getTrigger().card.name !== cardx.name) ? 0 : get.effect(player2, { name: "draw" }, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const next = player.showCards(event.cards, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u4F4E\u8BB4\u3011");
      await next;
      const cardx = {
        name: get.name(event.cards[0], player),
        nature: get.nature(event.cards[0], player),
        isCard: true
      };
      if (get.type(cardx) !== "equip" && get.type(cardx) !== "delay" && player.hasUseTarget(cardx)) {
        await player.chooseUseTarget(cardx, true, false);
      }
      if (!game.getGlobalHistory(
        "everything",
        (evt) => {
          return evt.name === "showCards" && evt !== next && evt.cards.includes(event.cards[0]);
        },
        next
      ).length || trigger.card.name === cardx.name) {
        await player.draw(2);
      }
    },
    ai: {
      combo: "dctanban"
    }
  },
  //黄舞蝶
  dcshuangrui: {
    onChooseTarget(event, player) {
      event.targetprompt2.add((target) => {
        if (event.getParent().skill !== "dcshuangrui" || !target.classList.contains("selectable")) {
          return;
        }
        if (player.inRange(target)) {
          return "\u52A0\u4F24";
        } else {
          return "\u4E0D\u53EF\u54CD\u5E94";
        }
      });
    },
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => {
        return current != player && player.canUse({ name: "sha", isCard: true }, current, false);
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), function(card, player2, target) {
        return target != player2 && player2.canUse({ name: "sha", isCard: true }, target, false);
      }).set("ai", (target) => {
        const player2 = get.player(), card = { name: "sha", isCard: true };
        return get.effect(target, card, player2, player2);
      }).set("_get_card", { name: "sha", isCard: true }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      let directHit = [], baseDamage = 1;
      if (player.inRange(target)) {
        baseDamage++;
        await player.addTempSkills("dcshaxue");
      } else {
        directHit.addArray(game.players);
        await player.addTempSkills("dcshouxing");
      }
      await player.useCard({ name: "sha", isCard: true }, target, false).set("directHit", directHit).set("baseDamage", baseDamage);
    },
    ai: {
      skillTagFilter(player, tag, arg) {
        if (!_status.event.getParent("dcshuangrui_cost", true, true)) {
          return false;
        }
        return !player.inRange(arg.target);
      },
      directHit_ai: true
    },
    derivation: ["dcshouxing", "dcshaxue"]
  },
  dcfuxie: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((current) => current != player && current.countCards("he"));
    },
    chooseButton: {
      dialog(event, player) {
        const skills2 = player.getSkills(null, false, false).filter((skill) => {
          let info = get.info(skill);
          if (!info || info.charlotte || get.skillInfoTranslation(skill, player).length == 0) {
            return false;
          }
          return true;
        });
        const dialog = ui.create.dialog("\u4F0F\u68B0\uFF1A\u5F03\u7F6E\u4E00\u5F20\u6B66\u5668\u724C\u6216\u5931\u53BB1\u4E2A\u6280\u80FD");
        dialog.direct = true;
        dialog.add([
          [["discardEquip1", "\u5F03\u7F6E\u6B66\u5668\u724C"]],
          (item, type, position, noclick, node) => {
            node = ui.create.buttonPresets.tdnodes(item, type, position, noclick);
            node.link = ["discard", "equip1"];
            return node;
          }
        ]);
        dialog.add([skills2, "skill"]);
        return dialog;
      },
      filter(button, player) {
        if (Array.isArray(button.link)) {
          return player.countDiscardableCards(player, "he", (card) => get.subtype(card) == button.link[1]);
        }
        return true;
      },
      check(button) {
        const player = get.player();
        if (Array.isArray(button.link)) {
          if (player.countDiscardableCards(player, "he", (card) => get.subtype(card) == button.link[1] && get.value(card) < 10)) {
            return 3;
          }
          return 1;
        }
        if (["dcshouxing", "dcshaxue"].includes(button.link)) {
          return 4;
        }
        return 2;
      },
      backup(links, player) {
        return {
          audio: "dcfuxie",
          choice: links[0],
          filterCard(card) {
            const { choice } = get.info("dcfuxie_backup");
            if (Array.isArray(choice)) {
              return get.subtype(card) == "equip1" && lib.filter.cardDiscardable(card, player, "dcfuxie");
            }
            return false;
          },
          position: "he",
          selectCard() {
            const { choice } = get.info("dcfuxie_backup");
            if (Array.isArray(choice)) {
              return 1;
            }
            return -1;
          },
          filterTarget(card, player2, target) {
            return target != player2 && target.countCards("he");
          },
          async content(event, trigger, player2) {
            const { choice } = get.info("dcfuxie_backup");
            if (Array.isArray(choice)) {
              await player2.modedDiscard(event.cards);
            } else {
              await player2.removeSkills(choice);
            }
            const target = event.target;
            await target.chooseToDiscard(2, true, "he");
          },
          ai1(card) {
            return 10 - get.value(card);
          },
          ai2(target) {
            const player2 = get.player();
            return get.effect(target, { name: "guohe_copy2" }, player2, player2);
          }
        };
      },
      prompt(links, player) {
        let prompt = Array.isArray(links[0]) ? "\u5F03\u7F6E\u4E00\u5F20\u6B66\u5668\u724C" : `\u5931\u53BB\u3010${get.translation(links[0])}\u3011`;
        return `${prompt}\uFF0C\u4EE4\u4E00\u540D\u89D2\u8272\u5F03\u7F6E\u4E24\u5F20\u724C`;
      }
    },
    subSkill: {
      backup: {}
    },
    ai: {
      order: 3,
      result: {
        player(player, target) {
          if (["dcshouxing", "dcshaxue"].some((skill) => player.hasSkill(skill))) {
            return 1;
          }
          if (player.countCards("he", (card) => get.subtype(card) == "equip1")) {
            return 1;
          }
          return 0;
        }
      }
    }
  },
  dcshouxing: {
    audio: 2,
    enable: "chooseToUse",
    filterCard: true,
    selectCard: [1, Infinity],
    position: "hse",
    viewAs: { name: "sha" },
    viewAsFilter(player) {
      if (!player.countCards("hse")) {
        return false;
      }
    },
    filterTarget(card, player, target) {
      const cards = ui.selected.cards;
      if (!cards || !cards.length) {
        return false;
      }
      if (player.inRange(target)) {
        return false;
      }
      if (get.distance(player, target) != cards.length) {
        return false;
      }
      return lib.filter.targetEnabled(card, player, target);
    },
    complexSelect: true,
    prompt: "\u5C06X\u5F20\u724C\u5F53\u6740\u5BF9\u4E00\u540D\u653B\u51FB\u8303\u56F4\u5916\u7684\u89D2\u8272\u4F7F\u7528\uFF08X\u4E3A\u4F60\u8BA1\u7B97\u4E0E\u5176\u7684\u8DDD\u79BB\uFF09",
    check(card) {
      return 4.5 - get.value(card);
    },
    async precontent(event) {
      event.getParent().addCount = false;
    },
    ai: {
      skillTagFilter(player) {
        if (!player.countCards("hes")) {
          return false;
        }
      },
      respondSha: true
    }
  },
  dcshaxue: {
    audio: 2,
    trigger: {
      source: "damageSource"
    },
    filter(event, player) {
      return event.player != player;
    },
    check(event, player) {
      return get.distance(player, event.player) <= 2;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await player.draw(2);
      const num = get.distance(player, trigger.player);
      if (num > 0 && trigger.player.isIn()) {
        await player.chooseToDiscard(num, "he", true);
      }
    }
  },
  //马腾
  dcxiongyi: {
    skillAnimation: true,
    animationColor: "gray",
    unique: true,
    enable: "phaseUse",
    audio: "xiongyi",
    limited: true,
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await game.asyncDraw([event.target, player], 3);
      if (game.getAllGlobalHistory("everything", (evt) => {
        return evt.name == event.name && evt.player == player;
      }).indexOf(event) == 0 && player.isMinHp(true)) {
        if (player.isDamaged()) {
          await player.recover();
        }
      }
      player.addAdditionalSkill(event.name, "dcxiongyi_restore");
    },
    ai: {
      order: 1,
      result: {
        target: 1
      }
    },
    subSkill: {
      restore: {
        trigger: {
          player: "dyingAfter"
        },
        charlotte: true,
        direct: true,
        filter(event, player) {
          return player.isIn();
        },
        async content(event, trigger, player) {
          game.log(player, "\u91CD\u7F6E\u4E86", "#g\u3010\u96C4\u5F02\u3011");
          player.restoreSkill("dcxiongyi");
          player.addAdditionalSkill("dcxiongyi", []);
        }
      }
    }
  },
  //群祝融
  dcremanhou: {
    audio: "dcmanhou",
    enable: "phaseUse",
    usable: 1,
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("###\u86EE\u540E###\u6478\u81F3\u591A\u56DB\u5F20\u724C\u5E76\u6267\u884C\u7B49\u91CF\u9879");
      },
      chooseControl(event, player) {
        var list = Array.from({
          length: 4
        }).map((_, i) => get.cnNumber(i + 1) + "\u5F20");
        list.push("cancel2");
        return list;
      },
      check(event, player) {
        if (get.effect(player, { name: "losehp" }, player, player) > 4 || player.countCards("hs", (card) => player.canSaveCard(card, player)) > 0 || player.hp > 2) {
          return "\u56DB\u5F20";
        }
        return "\u4E24\u5F20";
      },
      backup(result, player) {
        return {
          num: result.control,
          audio: "dcmanhou",
          filterCard: () => false,
          selectCard: -1,
          async content(event, trigger, player2) {
            var _a;
            var num = Array.from({
              length: 4
            }).map((_, i) => get.cnNumber(i + 1) + "\u5F20").indexOf(lib.skill.dcremanhou_backup.num) + 1;
            await player2.draw(num);
            if (num >= 1) {
              await player2.removeSkills("dcretanluan");
            }
            if (num >= 2 && player2.countCards("h")) {
              await player2.chooseToDiscard("h", true);
            }
            if (num >= 3) {
              if (game.hasPlayer((target) => target.countDiscardableCards(player2, "ej"))) {
                const [target] = (_a = (await player2.chooseTarget(
                  "\u5F03\u7F6E\u573A\u4E0A\u7684\u4E00\u5F20\u724C",
                  (card, player3, target2) => {
                    return target2.countDiscardableCards(player3, "ej");
                  },
                  true
                ).set("ai", (target2) => {
                  const player3 = get.player();
                  return get.effect(target2, { name: "guohe_copy", position: "ej" }, player3, player3);
                }).forResult()).targets) != null ? _a : [];
                if (target) {
                  player2.line(target);
                  await player2.discardPlayerCard(target, "ej", true);
                }
              }
            }
            if (num >= 4) {
              await player2.loseHp();
              await player2.addSkills("dcretanluan");
            }
          }
        };
      }
    },
    ai: {
      order: 8,
      result: { player: 1 }
    },
    subSkill: { backup: {} },
    derivation: "dcretanluan"
  },
  dcretanluan: {
    init(player, skill) {
      var _a;
      if (typeof ((_a = player.getStat("skill")) == null ? void 0 : _a[skill]) === "number") {
        delete player.getStat("skill")[skill];
      }
    },
    onChooseToUse(event) {
      if (!game.online && !event.dcretanluan) {
        event.set(
          "dcretanluan",
          game.filterPlayer2().reduce((list, target) => {
            return list.addArray(
              target.getHistory("lose", (evt) => {
                return evt.type === "discard";
              }).map((evt) => evt.cards.filterInD("d")).flat().unique()
            );
          }, [])
        );
      }
    },
    audio: "dctanluan",
    enable: "phaseUse",
    filter(event, player) {
      var _a;
      return (_a = event.dcretanluan) == null ? void 0 : _a.some((card) => player.hasUseTarget(card));
    },
    usable: 1,
    chooseButton: {
      dialog(event, player) {
        const dialog = ui.create.dialog('###\u63A2\u4E71###<div class="text center">' + lib.translate.dcretanluan_info + "</div>");
        dialog.add(event.dcretanluan);
        return dialog;
      },
      filter(button, player) {
        return player.hasUseTarget(button.link);
      },
      check(button) {
        const card = button.link;
        return get.player().getUseValue(card) * (get.tag(card, "damage") >= 1 ? 3 : 1);
      },
      prompt(links) {
        return '###\u63A2\u4E71###<div class="text center">\u4F7F\u7528' + get.translation(links) + "\uFF0C\u82E5\u6B64\u724C\u88AB\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u62B5\u6D88\u6216\u4F60\u56E0\u6B64\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\uFF0C\u5219\u91CD\u7F6E\u3016\u86EE\u540E\u3017</div>";
      },
      backup(links, player) {
        return {
          audio: "dctanluan",
          filterCard: () => false,
          selectCard: -1,
          popname: true,
          viewAs: links[0],
          card: links[0],
          async precontent(event, trigger, player2) {
            player2.addTempSkill("dcretanluan_effect");
            const card = get.info("dcretanluan_backup").card;
            event.result.cards = [card];
            event.result.card = get.autoViewAs(card, [card]);
            event.result.card.dcretanluan = true;
          }
        };
      }
    },
    subSkill: {
      backup: {},
      effect: {
        charlotte: true,
        audio: "dctanluan",
        trigger: {
          source: "damageSource",
          player: "eventNeutralized"
        },
        filter(event, player) {
          var _a, _b;
          if (typeof player.getStat("skill")["dcremanhou"] !== "number") {
            return false;
          }
          if (event.name == "damage") {
            return ((_a = event.card) == null ? void 0 : _a.dcretanluan) === true && event.player != player;
          }
          if (event.type != "card" && event.name != "_wuxie") {
            return false;
          }
          return ((_b = event.card) == null ? void 0 : _b.dcretanluan) === true;
        },
        forced: true,
        async content(event, trigger, player) {
          delete player.getStat("skill")["dcremanhou"];
          player.popup("dcremanhou");
          game.log(player, "\u91CD\u7F6E\u4E86\u6280\u80FD", "\u3010" + get.translation("dcremanhou") + "\u3011");
        }
      },
      record: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u3010\u63A2\u4E71\u3011\u5DF2\u8BB0\u5F55\u89D2\u8272\uFF1A$" }
      }
    }
  },
  dcmanhou: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("###\u86EE\u540E###\u6478\u81F3\u591A\u56DB\u5F20\u724C\u5E76\u6267\u884C\u7B49\u91CF\u9879");
      },
      chooseControl(event, player) {
        var list = Array.from({
          length: 4
        }).map((_, i) => get.cnNumber(i + 1) + "\u5F20");
        list.push("cancel2");
        return list;
      },
      check(event, player) {
        if (get.effect(player, { name: "losehp" }, player, player) > 4 || player.countCards("hs", (card) => player.canSaveCard(card, player)) > 0 || player.hp > 2) {
          return "\u56DB\u5F20";
        }
        return "\u4E24\u5F20";
      },
      backup(result, player) {
        return {
          num: result.control,
          audio: "dcmanhou",
          filterCard: () => false,
          selectCard: -1,
          async content(event, trigger, player2) {
            var num = Array.from({
              length: 4
            }).map((_, i) => get.cnNumber(i + 1) + "\u5F20").indexOf(lib.skill.dcmanhou_backup.num) + 1;
            await player2.draw(num);
            if (num >= 1) {
              await player2.removeSkills("dctanluan");
            }
            if (num >= 2 && player2.countCards("h")) {
              await player2.chooseToDiscard("h", true);
            }
            if (num >= 3) {
              await player2.loseHp();
            }
            if (num >= 4) {
              if (player2.countCards("he")) {
                await player2.chooseToDiscard("he", true);
              }
              await player2.addSkills("dctanluan");
            }
          }
        };
      }
    },
    ai: {
      order: 8,
      result: { player: 1 }
    },
    subSkill: { backup: {} }
  },
  dctanluan: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return event.isFirstTarget;
    },
    locked: true,
    async cost(event, trigger, player) {
      const num = trigger.targets.length, num1 = game.filterPlayer((current) => !trigger.targets.includes(current)).length;
      if (num >= num1 && trigger.targets.some((current) => current.countDiscardableCards(player, "ej"))) {
        event.result = await player.chooseTarget(get.prompt(event.skill), (card, player2, target) => {
          const evt = _status.event.getTrigger();
          return evt.targets.includes(target) && target.countDiscardableCards(player2, "ej");
        }).set("ai", (target) => {
          const player2 = get.player();
          const att = get.attitude(player2, target);
          if (att > 0 && (target.countCards("j") > 0 || target.countCards("e", (card) => {
            return get.value(card, target) < 0;
          }))) {
            return 2;
          }
          if (att < 0 && target.countCards("e") > 0 && !target.hasSkillTag("noe")) {
            return -1;
          }
          return 0;
        }).forResult();
      } else {
        event.result = {
          bool: true
        };
      }
    },
    async content(event, trigger, player) {
      if (event.targets && event.targets.length) {
        await player.discardPlayerCard(event.targets[0], "ej", `\u5F03\u7F6E${get.translation(event.targets[0])}\u573A\u4E0A\u7684\u4E00\u5F20\u724C`, true);
      } else {
        player.addTempSkill("dctanluan_add");
      }
    },
    subSkill: {
      add: {
        audio: "dctanluan",
        trigger: {
          player: "useCard2"
        },
        async cost(event, trigger, player) {
          player.removeSkill("dctanluan_add");
          var goon = false;
          var info = get.info(trigger.card);
          if (!["basic", "trick"].includes(get.type(trigger.card))) {
            return;
          }
          if (trigger.targets && !info.multitarget) {
            if (game.hasPlayer(function(current) {
              return !trigger.targets.includes(current) && lib.filter.targetEnabled2(trigger.card, player, current);
            })) {
              goon = true;
            }
          }
          if (!goon) {
            return;
          }
          event.result = await player.chooseTarget("\u662F\u5426\u53D1\u52A8\u3010\u63A2\u4E71\u3011\uFF1F", `\u4E3A${get.translation(trigger.card)}\u6DFB\u52A0\u4E00\u4E2A\u76EE\u6807`, (card, player2, target) => {
            const evt = _status.event.getTrigger();
            return !evt.targets.includes(target) && lib.filter.targetEnabled2(evt.card, player2, target);
          }).set("ai", (target) => {
            return get.effect(target, _status.event.getTrigger().card, get.player());
          }).forResult();
        },
        async content(event, trigger, player) {
          const targets = event.targets;
          player.line(targets, "green");
          trigger.targets.addArray(targets);
        }
      }
    }
  },
  //乐诸葛果
  dcxidi: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    forced: true,
    async content(event, trigger, player) {
      const cards = player.getCards("h");
      player.addGaintag(cards, "dcxidi_tag");
    },
    mod: {
      ignoredHandcard(card) {
        if (card.hasGaintag("dcxidi_tag")) {
          return true;
        }
      },
      cardDiscardable(card, _, name) {
        if (name == "phaseDiscard" && card.hasGaintag("dcxidi_tag")) {
          return false;
        }
      }
    },
    group: "dcxidi_guanxing",
    subSkill: {
      guanxing: {
        audio: "dcxidi",
        trigger: { player: ["phaseZhunbeiBegin", "phaseJieshuBegin"] },
        forced: true,
        locked: false,
        preHidden: true,
        async content(event, trigger, player) {
          const num = Math.max(
            1,
            player.countCards("h", (card) => card.hasGaintag("dcxidi_tag"))
          );
          const result = player.chooseToGuanxing(num).set("prompt", "\u7FB2\u7B1B\uFF1A\u70B9\u51FB\u6216\u62D6\u52A8\u5C06\u724C\u79FB\u52A8\u5230\u724C\u5806\u9876\u6216\u724C\u5806\u5E95").forResult();
          if (!result.bool || !result.moved[0].length) {
            player.addTempSkill("guanxing_fail");
          }
        },
        ai: {
          guanxing: true,
          skillTagFilter(player, tag, arg) {
            if (tag === "guanxing") {
              return true;
            }
          }
        }
      }
    }
  },
  dcchengyan: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      if (event.card.name != "sha" && get.type(event.card) != "trick") {
        return false;
      }
      if (!event.isFirstTarget) {
        return false;
      }
      return event.target != player;
    },
    logTarget: "target",
    async content(event, trigger, player) {
      const target = trigger.target;
      const cards = (await player.draw().forResult()).cards;
      if (get.itemtype(cards) != "cards") {
        return;
      }
      await player.showCards(cards, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u4E58\u70DF\u3011");
      const card = cards[0];
      if (card.name == "sha" || get.type(card, false) == "trick" && get.info(card, false).filterTarget) {
        player.addTempSkill("dcchengyan_effect");
        player.markAuto("dcchengyan_effect", [[trigger.card, card, target]]);
      } else {
        await player.draw().set("gaintag", ["dcxidi_tag"]);
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        trigger: { player: "useCardToBegin" },
        filter(event, player) {
          const storage = player.getStorage("dcchengyan_effect");
          return storage.some((list) => list[0] == event.card && list[2] == event.target);
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          const list = player.getStorage("dcchengyan_effect").find((list2) => list2[0] == trigger.card && list2[2] == trigger.target);
          trigger.setContent(lib.card[list[1].name].content);
        }
      }
    }
  },
  //乐邹氏
  dcyunzheng: {
    audio: 2,
    init() {
      game.addGlobalSkill("dcyunzheng_global");
    },
    onremove() {
      if (!game.hasPlayer((i) => i.hasSkill("dcyunzheng", null, null, false), true)) {
        game.removeGlobalSkill("dcyunzheng_global");
      }
    },
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    forced: true,
    async content(event, trigger, player) {
      const cards = player.getCards("h");
      player.addGaintag(cards, "eternal_dcyunzheng_tag");
    },
    mod: {
      ignoredHandcard(card) {
        if (card.hasGaintag("eternal_dcyunzheng_tag")) {
          return true;
        }
      },
      cardDiscardable(card, _, name) {
        if (name == "phaseDiscard" && card.hasGaintag("eternal_dcyunzheng_tag")) {
          return false;
        }
      }
    },
    group: "dcyunzheng_fengyin",
    subSkill: {
      fengyin: {
        audio: "dcyunzheng",
        trigger: {
          global: ["phaseBefore", "loseAfter", "loseAsyncAfter", "gainAfter", "equipAfter", "addJudgeAfter", "addToExpansionAfter"],
          player: ["dchuoxin_update", "enterGame"]
        },
        filter(event, player) {
          if (["lose", "loseAsync", "equip", "addJudge", "addToExpansion"].includes(event.name) && !game.hasPlayer((target) => {
            const evt = event.getl(target);
            return evt && (evt.hs || []).length;
          })) {
            return false;
          }
          return game.hasPlayer((target) => {
            if (player === target) {
              return false;
            }
            return target.hasCard((card) => card.hasGaintag("eternal_dcyunzheng_tag"), "h") == !target.hasSkill("dcyunzheng_block");
          });
        },
        logTarget(event, player) {
          return game.filterPlayer((target) => {
            if (player === target) {
              return false;
            }
            return target.hasCard((card) => card.hasGaintag("eternal_dcyunzheng_tag"), "h") == !target.hasSkill("dcyunzheng_block");
          }).sortBySeat();
        },
        forced: true,
        async content(event, trigger, player) {
          const targets = game.filterPlayer((target) => {
            if (player === target) {
              return false;
            }
            return target.hasCard((card) => card.hasGaintag("eternal_dcyunzheng_tag"), "h") == !target.hasSkill("dcyunzheng_block");
          }).sortBySeat();
          for (const target of targets) {
            target[target.hasSkill("dcyunzheng_block") ? "removeSkill" : "addSkill"]("dcyunzheng_block");
          }
        }
      },
      global: {
        mod: {
          aiValue(player, card, num) {
            if (num <= 0 || get.itemtype(card) !== "card" || !card.hasGaintag("eternal_dcyunzheng_tag")) {
              return;
            }
            if (player.hasSkill("dcyunzheng")) {
              return num * 1.2;
            }
            return num / 10;
          },
          aiUseful(player, card, num) {
            if (num <= 0 || get.itemtype(card) !== "card" || !card.hasGaintag("eternal_dcyunzheng_tag")) {
              return;
            }
            if (player.hasSkill("dcyunzheng")) {
              return num * 1.2;
            }
            return num / 10;
          },
          aiOrder(player, card, num) {
            if (num <= 0 || get.itemtype(card) !== "card" || !card.hasGaintag("eternal_dcyunzheng_tag")) {
              return;
            }
            if (player.hasSkill("dcyunzheng")) {
              return num * 0.8;
            }
            return num * 10;
          }
        },
        trigger: {
          player: ["dieAfter", "loseAfter"],
          global: ["loseAsyncAfter", "cardsDiscardAfter", "equipAfter", "addJudgeAfter", "addToExpansionAfter"]
        },
        filter(event, player) {
          var _a, _b;
          if (event.name == "die") {
            return !game.hasPlayer((cur) => cur.hasSkill("dcyunzheng", null, null, false), true);
          }
          return (_b = (_a = event.getd) == null ? void 0 : _a.call(event, player, "cards2")) == null ? void 0 : _b.some((card) => card.hasGaintag("eternal_dcyunzheng_tag"));
        },
        silent: true,
        forceDie: true,
        async content(event, trigger, player) {
          if (trigger.name == "die") {
            game.removeGlobalSkill("dcyunzheng_gloabl");
            game.countPlayer((cur) => cur.removeSkill("dcyunzheng_block"));
          } else {
            for (const card of trigger.getd(player, "cards2")) {
              if (card.hasGaintag("eternal_dcyunzheng_tag")) {
                game.broadcastAll((card2) => {
                  card2.removeGaintag("eternal_dcyunzheng_tag");
                }, card);
              }
            }
          }
        }
      },
      block: {
        inherit: "fengyin"
      }
    }
  },
  dchuoxin: {
    audio: 2,
    trigger: { player: "useCard" },
    filter(event, player) {
      return get.type(event.card) !== "equip" && game.hasPlayer((current) => {
        return player !== current && current.countCards("h");
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget(card, player2, target) {
          return player2 !== target && target.countCards("h") > 0;
        },
        ai(target) {
          let att = get.attitude(get.player(), target);
          if (att > 0) {
            return 0;
          }
          if (!target.hasSkill("dcyunzheng_block")) {
            att *= target.getSkills(null, false, false).filter((i) => {
              return lib.skill.dcyunzheng_block.skillBlocker(i, target);
            }).length + 1;
          }
          return 1 - att;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const result = await player.choosePlayerCard({
        prompt: "\u60D1\u5FC3\uFF1A\u5C55\u793A" + get.translation(target) + "\u7684\u4E00\u5F20\u624B\u724C",
        position: "h",
        target,
        forced: true
      }).forResult();
      const tag = "eternal_dcyunzheng_tag";
      if (result.bool) {
        let cards = result.cards.slice();
        await player.showCards(cards, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u60D1\u5FC3\u3011");
        const cardx = cards.filter((card) => card.hasGaintag(tag) || get.suit(card) == get.suit(trigger.card));
        if (cards.some((card) => !card.hasGaintag(tag))) {
          target.addGaintag(
            cards.filter((card) => !card.hasGaintag(tag)),
            "eternal_dcyunzheng_tag"
          );
          await event.trigger("dchuoxin_update");
        }
        if (cardx.length) {
          const result2 = await player.chooseBool({
            prompt: "\u60D1\u5FC3\uFF1A\u662F\u5426\u83B7\u5F97" + get.translation(cardx) + "\uFF1F",
            choice: get.value(cardx, player) > 7
          }).forResult();
          if (result2.bool) {
            await player.gain({
              cards: cardx,
              source: target,
              animate: "give"
            });
          }
          cards.removeArray(cardx);
        }
      }
    }
  },
  //乐祢衡
  dcjigu: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    forced: true,
    async content(event, trigger, player) {
      const cards = player.getCards("h");
      player.addGaintag(cards, "dcjigu");
    },
    mod: {
      ignoredHandcard(card) {
        if (card.hasGaintag("dcjigu")) {
          return true;
        }
      },
      cardDiscardable(card, _, name) {
        if (name == "phaseDiscard" && card.hasGaintag("dcjigu")) {
          return false;
        }
      }
    },
    group: "dcjigu_temp",
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      },
      temp: {
        audio: "dcjigu",
        trigger: {
          player: "damageEnd",
          source: "damageSource"
        },
        filter(event, player) {
          return player.countCards("e") == player.countCards("h", (card) => card.hasGaintag("dcjigu"));
        },
        forced: true,
        prompt2(event, player) {
          return "\u6478" + get.cnNumber(
            Array.from({ length: 5 }).map((_, i) => i + 1).reduce((sum, i) => sum + player.countEmptySlot(i), 0)
          ) + "\u5F20\u724C";
        },
        async content(event, trigger, player) {
          player.addTempSkill("dcjigu_used", { global: "roundStart" });
          player.addMark("dcjigu_used", 1, false);
          await player.draw(
            Array.from({ length: 5 }).map((_, i) => i + 1).reduce((sum, i) => sum + player.countEmptySlot(i), 0)
          );
          let num1 = player.countMark("dcjigu_used");
          let num2 = game.countPlayer2((current) => {
            return current.actionHistory.some((i) => i.isMe && !i.isSkipped);
          });
          if (num1 >= num2) {
            player.tempBanSkill(event.name, "roundStart");
          }
        }
      }
    }
  },
  dcsirui: {
    audio: 2,
    mod: {
      targetInRange(card) {
        if (card.storage && card.storage.dcsirui) {
          return true;
        }
      },
      cardUsable(card, player, num) {
        if (card.storage && card.storage.dcsirui) {
          return Infinity;
        }
      }
    },
    enable: "phaseUse",
    filter(event, player) {
      if (!player.countCards("hes")) {
        return false;
      }
      return get.inpileVCardList((info) => {
        const name = info[2];
        if (get.type(name) != "basic" && get.type(name) != "trick") {
          return false;
        }
        return true;
      }).some((card) => player.hasCard((cardx) => get.cardNameLength(cardx) == get.cardNameLength(card[2]) && player.hasUseTarget(get.autoViewAs({ name: card[2], nature: card[3], storage: { dcsirui: true } }, [cardx]), false, false), "hes"));
    },
    usable: 1,
    locked: false,
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          const name = info[2];
          if (get.type(name) != "basic" && get.type(name) != "trick") {
            return false;
          }
          return true;
        }).filter((card) => player.hasCard((cardx) => get.cardNameLength(cardx) == get.cardNameLength(card[2]) && player.hasUseTarget(get.autoViewAs({ name: card[2], nature: card[3], storage: { dcsirui: true } }, [cardx]), false, false), "hes"));
        return ui.create.dialog("\u601D\u9510", [list, "vcard"]);
      },
      check(button) {
        return get.event().player.getUseValue({
          name: button.link[2],
          nature: button.link[3],
          storage: { dcsirui: true }
        });
      },
      backup(links, player) {
        return {
          audio: "dcsirui",
          filterCard(card, player2) {
            return get.cardNameLength(card) == get.cardNameLength(lib.skill.dcsirui_backup.viewAs.name);
          },
          popname: true,
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            storage: { dcsirui: true }
          },
          check(card) {
            return 7 - get.value(card);
          },
          position: "hes",
          async precontent(event, trigger, player2) {
            event.getParent().addCount = false;
          }
        };
      },
      prompt(links, player) {
        return "\u5C06\u4E00\u5F20\u5B57\u6570\u4E3A" + get.cardNameLength(links[0][2]) + "\u7684\u724C\u5F53\u4F5C" + get.translation(links[0][3] || "") + "\u3010" + get.translation(links[0][2]) + "\u3011\u4F7F\u7528";
      }
    },
    ai: {
      order(item, player) {
        let list = get.inpileVCardList((info) => {
          const name = info[2];
          if (get.type(name) != "basic" && get.type(name) != "trick") {
            return false;
          }
          return true;
        }).filter((card) => player.hasCard((cardx) => get.cardNameLength(cardx) == get.cardNameLength(card[2]) && player.hasUseTarget(get.autoViewAs({ name: card[2], nature: card[3] }, [cardx]), false, false), "hes")).map((card) => {
          return { name: card[2], nature: card[3] };
        }).filter((card) => player.getUseValue(card, true, true) > 0);
        if (!list.length) {
          return 0;
        }
        list.sort((a, b) => (player.getUseValue(b, true, true) || 0) - (player.getUseValue(a, true, true) || 0));
        return get.order(list[0], player) * 0.99;
      },
      result: { player: 1 }
    },
    subSkill: {
      backup: { audio: "dcsirui" }
    }
  },
  //李丰
  dctunchu: {
    audio: 2,
    trigger: { global: "gameDrawBegin" },
    forced: true,
    async content(event, trigger, player) {
      const me = player;
      const numx = trigger.num;
      const sum = game.players.slice().concat(game.dead).length * 4;
      trigger.num = (player2) => player2 == me ? sum : typeof numx == "function" ? numx(player2) : numx;
    },
    mod: {
      cardDiscardable(card, player) {
        if (get.position(card) == "h") {
          return false;
        }
      },
      canBeDiscarded(card, player) {
        if (get.position(card) == "h") {
          return false;
        }
      },
      aiOrder(player, card, num) {
        if (num > 0 && get.name(card, player) == "huogong") {
          return 0;
        }
      },
      aiValue(player, card, num) {
        if (num > 0 && get.name(card, player) == "huogong") {
          return 0.01;
        }
      },
      aiUseful(player, card, num) {
        if (num > 0 && get.name(card, player) == "huogong") {
          return 0;
        }
      }
    },
    group: "dctunchu_limit",
    subSkill: {
      limit: {
        audio: "dctunchu",
        trigger: { player: "phaseZhunbeiBegin" },
        filter(event, player) {
          return player.countCards("h") > player.getHp();
        },
        forced: true,
        async content(event, trigger, player) {
          player.addTempSkill("dctunchu_debuff");
          player.addMark("dctunchu_debuff", 3, false);
        }
      },
      debuff: {
        mark: true,
        intro: {
          markcount(storage) {
            return (storage || 0).toString();
          },
          content(storage) {
            return "\u8FD8\u53EF\u4F7F\u7528" + (storage || 0).toString() + "\u5F20\u724C";
          }
        },
        charlotte: true,
        onremove: true,
        trigger: { player: "useCard0" },
        filter(event, player) {
          return player.hasMark("dctunchu_debuff");
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          player.removeMark("dctunchu_debuff", 1, false);
        },
        mod: {
          cardEnabled(card, player) {
            if (player.hasMark("dctunchu_debuff")) {
              return;
            }
            if (get.itemtype(card) == "card" && get.position(card) == "h") {
              return false;
            }
            if (card.cards && (card.cards || []).some((i) => get.position(i) == "h")) {
              return false;
            }
          },
          cardSavable() {
            return lib.skill.dctunchu.subSkill.debuff.mod.cardEnabled.apply(this, arguments);
          }
        }
      }
    }
  },
  dcshuliang: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      return player.countCards("he") && game.hasPlayer((target) => !target.countCards("h"));
    },
    async cost(event, trigger, player) {
      const num = Math.min(
        player.countCards("he"),
        game.countPlayer((target) => !target.countCards("h"))
      );
      let list = [];
      while (num - list.length > 0) {
        const { bool, targets, cards } = await player.chooseCardTarget({
          prompt: list.length ? "\u662F\u5426\u7EE7\u7EED\u53D1\u52A8\u3010\u8F93\u7CAE\u3011\uFF1F" : get.prompt(event.skill),
          prompt2: lib.translate.dcshuliang_info,
          position: "he",
          animate: false,
          filterCard(card, player2) {
            return !get.event().list.some((list2) => list2[1] == card);
          },
          filterTarget(card, player2, target) {
            return !target.countCards("h") && !get.event().list.some((list2) => list2[0] == target);
          },
          ai1(card) {
            if (card.name == "du") {
              return 200;
            }
            let info = get.info(card);
            if (info && info.toself) {
              return 10;
            }
            return get.unuseful(card);
          },
          ai2(target) {
            const player2 = get.event().player, att = get.attitude(player2, target);
            if (player2.hasCard((card) => {
              return card.name == "du" && !get.event().list.some((list2) => list2[1] == card);
            }, "h") && !target.countCards("h") && !get.event().list.some((list2) => list2[0] == target) && !target.hasSkillTag("nodu")) {
              return -200 * att;
            }
            return att;
          }
        }).set("list", list).forResult();
        if (bool) {
          list.push([targets[0], cards[0]]);
          player.addGaintag(cards, "olsujian_given");
        } else {
          break;
        }
      }
      event.result = {
        bool: Boolean(list.length),
        targets: list.slice().map((list2) => list2[0]),
        cards: list.slice().flatMap((list2) => list2[1]),
        cost_data: list
      };
    },
    async content(event, trigger, player) {
      const list = event.cost_data;
      await game.loseAsync({
        gain_list: list,
        player,
        cards: event.cards,
        giver: player,
        animate: "giveAuto"
      }).setContent("gaincardMultiple");
      for (let i = 0; i < list.length; i++) {
        const target = event.targets[i], card = event.cards[i];
        if (get.owner(card) == target && get.position(card) == "h" && target.canUse(card, target)) {
          await target.chooseUseTarget(card);
        }
      }
    }
  },
  //吴普
  dcduanti: {
    audio: 2,
    trigger: {
      player: ["useCardAfter", "respondAfter"]
    },
    forced: true,
    filter(event, player) {
      return event._copdcduanti;
    },
    onremove: ["dcduanti", "dcduanti_counter"],
    group: "dcduanti_counter",
    async content(event, trigger, player) {
      await player.recover();
      if (player.countMark("dcduanti") >= 5) {
        return;
      }
      player.addMark("dcduanti", 1, false);
      await player.gainMaxHp();
    },
    subSkill: {
      counter: {
        trigger: {
          player: ["useCard1", "respond"]
        },
        forced: true,
        charlotte: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          if (!player.countMark("dcduanti_counter")) {
            const num = game.getAllGlobalHistory("everything", (evt) => {
              return evt.player === player && ["useCard", "respond"].includes(evt.name) && evt !== trigger;
            }).length;
            if (num) {
              player.addMark("dcduanti_counter", num, false);
            }
          }
          player.addMark("dcduanti_counter", 1, false);
          if (player.countMark("dcduanti_counter") % 5 === 0) {
            trigger._copdcduanti = true;
          }
          player.markSkill("dcduanti");
        }
      }
    },
    intro: {
      markcount(storage, player) {
        return player.countMark("dcduanti_counter");
      },
      content(storage, player) {
        return `<li>\u5DF2\u4F7F\u7528\u8FC7${get.cnNumber(player.countMark("dcduanti_counter"))}\u5F20\u724C<br><li>\u5DF2\u4EE5\u6B64\u6CD5\u589E\u52A0${player.countMark("dcduanti")}\u70B9\u4F53\u529B\u4E0A\u9650`;
      }
    }
  },
  dcshicao: {
    audio: 2,
    enable: "phaseUse",
    onremove: ["dcshicao_aiRecord"],
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("###\u8BC6\u8349###\u9009\u62E9\u4E00\u79CD\u7C7B\u578B\u4E0E\u8981\u6478\u724C\u7684\u6765\u6E90", [["caoying_basic", "caoying_trick", "caoying_equip"], "vcard"], [["\u724C\u5806\u9876", "\u724C\u5806\u5E95"], "tdnodes"]);
      },
      check(button) {
        const player = get.player();
        const bottom = player.storage.dcshicao_bottom, aiStorage = player.getStorage("dcshicao_aiRecord");
        if (bottom && aiStorage.length > 0 && ui.cardPile.lastChild && get.name(ui.cardPile.lastChild, false) === get.name(aiStorage.lastItem, false)) {
          if (button.link === "\u724C\u5806\u5E95" || button.link[2].slice(8) === get.type2(aiStorage.lastItem, false)) {
            return 20;
          }
        }
        if (button.link === "\u724C\u5806\u9876" || button.link[2].slice(8) === "basic") {
          return 10;
        }
        return 5 + Math.random();
      },
      filter(button, player) {
        if (!ui.selected.buttons.length) {
          return true;
        }
        return ui.selected.buttons[0].parentNode != button.parentNode;
      },
      select: 2,
      backup(links, player) {
        if (links[0].includes("\u724C\u5806")) {
          links.reverse();
        }
        return {
          audio: "dcshicao",
          type: links[0][2].slice(8),
          pos: links[1],
          filterCard: () => false,
          selectCard: -1,
          async content(event, trigger, player2) {
            let { type, pos } = lib.skill.dcshicao_backup;
            game.log(player2, "\u58F0\u660E\u4E86", `#y${get.translation(type)}\u724C`);
            const next = player2.draw();
            const bottom = pos === "\u724C\u5806\u5E95";
            if (bottom) {
              next.set("bottom", true);
              if (player2.getStorage("dcshicao_aiRecord").length > 0) {
                player2.storage.dcshicao_aiRecord.pop();
              }
            }
            const drawnCards = (await next.forResult()).cards;
            if (get.type2(drawnCards[0], player2) === type) {
              return;
            }
            let cards;
            if (!bottom) {
              cards = get.bottomCards(2);
              cards.reverse();
            } else {
              cards = get.cards(2);
            }
            await game.cardsGotoOrdering(cards);
            await player2.viewCards(`${bottom ? "\u724C\u5806\u9876" : "\u724C\u5806\u5E95"}\u7684\u4E24\u5F20\u724C(\u9760\u5DE6\u7684\u5728\u724C\u5806\u66F4\u9760\u4E0A)`, cards);
            player2.storage.dcshicao_record = cards.slice();
            player2.storage.dcshicao_aiRecord = cards.slice();
            player2.storage.dcshicao_bottom = !bottom;
            const skill = "dcshicao";
            player2.localMarkSkill(skill, player2, event);
            if (bottom) {
              cards.reverse();
            }
            await game.cardsGotoPile(cards, bottom ? "insert" : null);
            player2.tempBanSkill(skill);
          },
          ai: {
            result: { player: 1 }
          }
        };
      },
      prompt(links, player) {
        return `\u70B9\u51FB\u201C\u786E\u5B9A\u201D\uFF0C\u4ECE${links[1]}\u6478\u4E00\u5F20\u724C`;
      }
    },
    intro: {
      mark(dialog, content, player) {
        var cards = player.getStorage("dcshicao_record");
        if (cards && cards.length) {
          if (player.isUnderControl(true)) {
            dialog.addText(`\u4E0A\u4E00\u6B21\u89C2\u770B\u7684${player.storage.dcshicao_bottom ? "\u724C\u5806\u5E95" : "\u724C\u5806\u9876"}\u7684\u724C\uFF1A`);
            dialog.addAuto(cards);
            dialog.addText("\uFF08\u724C\u5806\u9876\u2014\u2014\u724C\u5806\u5E95\uFF09");
          } else {
            return "\u4E0D\u7ED9\u770B";
          }
        }
      }
    },
    subSkill: {
      backup: {}
    },
    ai: {
      order: 8,
      result: {
        player: 1
      }
    }
  },
  //新杀曹爽
  dcjianzhuan: {
    audio: 2,
    trigger: { player: "useCard" },
    filter(event, player) {
      const evtx = event.getParent("phaseUse");
      return player.isPhaseUsing() && player.getHistory("useSkill", (evt) => {
        return evt.skill == "dcjianzhuan" && evt.event.getParent("phaseUse") == evtx;
      }).length < 4 - player.getStorage("dcjianzhuan").length;
    },
    forced: true,
    derivation: "dcjianzhuan_faq",
    async content(event, trigger, player) {
      const evtx = event.getParent("phaseUse"), num = player.getHistory("useSkill", (evt) => {
        return evt.skill == "dcjianzhuan" && evt.event.getParent("phaseUse") == evtx;
      }).length, info = get.info("dcjianzhuan").choices;
      let choices = [], choiceList = [], map = {};
      for (const i in info) {
        map[info[i].intro] = i;
        if (player.getStorage("dcjianzhuan").includes(i) || player.getStorage("dcjianzhuan_used").includes(i)) {
          continue;
        }
        choices.push(info[i].intro);
        choiceList.push(info[i].introx(num));
      }
      const { control } = await player.chooseControl(choices).set("choiceList", choiceList).set("ai", () => {
        const player2 = get.event().player, num2 = get.event().num, info2 = get.info("dcjianzhuan").choices;
        let choices2 = get.event().controls.slice(), map2 = get.event().map;
        return choices2.sort((a, b) => info2[map2[b]].ai_effect(player2, num2) - info2[map2[a]].ai_effect(player2, num2))[0];
      }).set("num", num).set("map", map).set("prompt", "\u6E10\u4E13\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879\u6267\u884C").forResult();
      if (control) {
        if (!player.storage.dcjianzhuan_used) {
          player.when("phaseUseAfter").step(async () => delete player.storage.dcjianzhuan_used);
        }
        player.markAuto("dcjianzhuan_used", [map[control]]);
        await info[map[control]].content(player, num);
      }
    },
    choices: {
      discard_target: {
        intro: "\u62C6\u724C",
        introx: (num) => `\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5F03\u7F6E${get.cnNumber(num)}\u5F20\u724C`,
        weight: 1,
        ai_effect(player, num) {
          return game.hasPlayer((target) => {
            return player != target && get.effect(target, { name: "guohe_copy2" }, player, player) > 0;
          }) ? 2 + num : 0;
        },
        async content(player, num = 1) {
          if (!game.hasPlayer((current) => current != player)) {
            return;
          }
          const { bool, targets } = await player.chooseTarget(`\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5F03\u7F6E${get.cnNumber(num)}\u5F20\u724C`, true, lib.filter.notMe).set("ai", (target) => {
            return get.effect(target, { name: "guohe_copy2" }, get.event().player, get.event().player) * Math.sqrt(Math.min(get.event().num, target.countDiscardableCards(target, "he")));
          }).set("num", num).forResult();
          if (bool) {
            const target = targets[0];
            player.line(target);
            await target.chooseToDiscard(num, "he", true);
          }
        }
      },
      draw_self: {
        intro: "\u6478\u724C",
        introx: (num) => `\u6478${get.cnNumber(num)}\u5F20\u724C`,
        weight: 1,
        ai_effect(player, num) {
          return 3;
        },
        async content(player, num = 1) {
          await player.draw(num);
        }
      },
      recast_self: {
        intro: "\u91CD\u94F8",
        introx: (num) => `\u91CD\u94F8${get.cnNumber(num)}\u5F20\u724C`,
        weight: 1,
        ai_effect(player, num) {
          return 1;
        },
        async content(player, num = 1) {
          if (!player.hasCard(lib.filter.cardRecastable, "he")) {
            return;
          }
          const { bool, cards } = await player.chooseCard(`\u91CD\u94F8${get.cnNumber(num)}\u5F20\u724C`, "he", num, lib.filter.cardRecastable, true).set("ai", lib.skill.zhiheng.check).forResult();
          if (bool) {
            await player.recast(cards);
          }
        }
      },
      discard_self: {
        intro: "\u5F03\u724C",
        introx: (num) => `\u5F03\u7F6E${get.cnNumber(num)}\u5F20\u724C`,
        weight: "90%",
        ai_effect(player, num) {
          let cards = player.getCards("hs");
          cards.sort((a, b) => get.value(b) - get.value(a));
          cards = cards.slice(0, -Math.min(num, cards.length));
          return cards.some((card) => player.hasValueTarget(card, true, true)) ? 4 : -4;
        },
        async content(player, num = 1) {
          await player.chooseToDiscard(num, "he", true, "allowChooseAll");
        }
      }
    },
    group: "dcjianzhuan_remove",
    subSkill: {
      remove: {
        audio: "dcjianzhuan",
        trigger: { player: "phaseUseEnd" },
        filter(event, player) {
          if (player.getStorage("dcjianzhuan").length >= 3) {
            return false;
          }
          return player.getStorage("dcjianzhuan_used").length >= 4 - player.getStorage("dcjianzhuan").length;
        },
        forced: true,
        async content(event, trigger, player) {
          const info = get.info("dcjianzhuan").choices;
          let map = {};
          let unfixedWeightTotal = 0, remainedWeight = 100;
          let entries = [];
          for (const i in info) {
            const infox = info[i];
            map[infox.intro] = i;
            if (player.getStorage("dcjianzhuan").includes(i)) {
              continue;
            }
            let weight = (infox.weight || 1).toString();
            if (weight.endsWith("%")) {
              weight = Math.min(remainedWeight, parseInt(weight.slice(0, -1)));
              entries.push([infox.intro, weight]);
              remainedWeight -= weight;
            } else {
              weight = parseInt(weight);
              unfixedWeightTotal += weight;
              entries.push([infox.intro, -weight]);
            }
          }
          entries = entries.map((entry) => {
            let weight = entry[1];
            if (weight < 0) {
              weight = -remainedWeight / unfixedWeightTotal * weight;
            }
            return [entry[0], weight];
          });
          let rand = Math.random() * 100;
          let removeChoice = entries.find((entry) => {
            rand -= entry[1];
            return rand < 0;
          })[0];
          if (get.isLuckyStar(player) && Object.keys(entries).includes("\u5F03\u724C")) {
            removeChoice = "\u5F03\u724C";
          }
          player.markAuto("dcjianzhuan", [map[removeChoice]]);
          player.popup(removeChoice);
          game.log(player, "\u79FB\u53BB\u4E86", "#g" + removeChoice, "\u9879");
        }
      }
    },
    mark: true,
    intro: {
      markcount(storage) {
        return 4 - (storage || []).length;
      },
      content(storage) {
        if (!(storage || []).length) {
          return "\u6682\u672A\u79FB\u53BB\u4EFB\u4F55\u9879";
        }
        const info = get.info("dcjianzhuan").choices;
        let str = "";
        for (const i of storage) {
          str += info[i].intro;
          str += "\u3001";
        }
        str = str.slice(0, -1);
        return "\u5DF2\u79FB\u53BB" + str + "\u9879";
      }
    }
  },
  dcfanshi: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return 4 - player.getStorage("dcjianzhuan").length < 2;
    },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "thunder",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const info = get.info("dcjianzhuan").choices;
      let choices = [];
      for (const i in info) {
        if (!player.getStorage("dcjianzhuan").includes(i)) {
          choices.push(i);
        }
      }
      if (choices.length) {
        for (const choice of choices) {
          for (let i = 1; i <= 3; i++) {
            await info[choice].content(player, 1);
          }
        }
      }
      await player.gainMaxHp(2);
      await player.recover(2);
      await player.changeSkills(["dcfudou"], ["dcjianzhuan"]);
    },
    derivation: "dcfudou",
    ai: { combo: "dcjianzhuan" }
  },
  dcfudou: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      if (event.targets.length != 1 || event.target == player) {
        return false;
      }
      const color = get.color(event.card);
      if (!["black", "red"].includes(color)) {
        return false;
      }
      const damage = event.target.getAllHistory("sourceDamage", (evt) => evt.player == player).length;
      return Math.min(1, damage) == (color == "black");
    },
    check(event, player) {
      const color = get.color(event.card);
      if (color == "red") {
        return get.attitude(player, event.target) > 0;
      }
      if (player.getHp() + player.countCards("hs", (card) => player.canSaveCard(card, player)) <= 1) {
        return false;
      }
      return get.effect(player, { name: "losehp" }, player, player) >= get.effect(event.target, { name: "losehp" }, player, player);
    },
    prompt2(event, player) {
      return "\u4E0E" + get.translation(event.target) + "\u5404" + (get.color(event.card) == "black" ? "\u5931\u53BB1\u70B9\u4F53\u529B" : "\u6478\u4E00\u5F20\u724C");
    },
    logTarget: "target",
    async content(event, trigger, player) {
      const color = get.color(trigger.card), target = trigger.target;
      if (color == "red") {
        await player.draw("nodelay");
        await target.draw();
      } else {
        await player.loseHp();
        await target.loseHp();
      }
    }
  },
  //司马师
  dcsanshi: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    group: ["dcsanshi_gain", "dcsanshi_directHit"],
    async content(event, trigger, player) {
      const recordedNumbers = [];
      let num = get.rand(0, ui.cardPile.childNodes.length - 1);
      for (let i = 0; i < ui.cardPile.childNodes.length; i++) {
        let j = i + num;
        if (j >= ui.cardPile.childNodes.length) {
          j -= ui.cardPile.childNodes.length;
        }
        const card = ui.cardPile.childNodes[j], number = get.number(card, false);
        if (!recordedNumbers.includes(number)) {
          recordedNumbers.add(number);
          card.storage.dcsanshi = true;
          num = get.rand(0, ui.cardPile.childNodes.length - 1);
        }
      }
      player.addSkill("dcsanshi_mark");
    },
    subSkill: {
      gain: {
        audio: "dcsanshi",
        trigger: { global: "phaseEnd" },
        filter(event, player) {
          return game.hasGlobalHistory("cardMove", (evt) => {
            if (evt.name == "lose") {
              if (evt.position !== ui.discardPile) {
                return false;
              }
            } else if (evt.name !== "cardsDiscard") {
              return false;
            }
            if (lib.skill.dcsanshi_gain.notUseOrRespond(evt, player)) {
              return evt.cards.some((card) => {
                return card.storage.dcsanshi && get.position(card) === "d";
              });
            }
            return false;
          });
        },
        forced: true,
        notUseOrRespond(event, player) {
          if (event.name !== "cardsDiscard") {
            return true;
          }
          const evtx = event.getParent();
          if (evtx.name !== "orderingDiscard") {
            return true;
          }
          const evt2 = evtx.relatedEvent || evtx.getParent();
          return !["useCard", "respond"].includes(evt2.name) || evt2.player !== player;
        },
        async content(event, trigger, player) {
          const cards = [];
          game.checkGlobalHistory("cardMove", (evt) => {
            if (evt.name == "lose") {
              if (evt.position !== ui.discardPile) {
                return false;
              }
            } else if (evt.name !== "cardsDiscard") {
              return false;
            }
            if (lib.skill.dcsanshi_gain.notUseOrRespond(evt, player)) {
              cards.addArray(
                evt.cards.filter((card) => {
                  return card.storage.dcsanshi && get.position(card) === "d";
                })
              );
            }
          });
          if (cards.length) {
            player.gain(cards, "gain2");
          }
        }
      },
      directHit: {
        audio: "dcsanshi",
        trigger: { player: "useCard" },
        forced: true,
        filter(event, player) {
          return event.cards && event.cards.some((card) => {
            return card.storage.dcsanshi;
          });
        },
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.filterPlayer());
          game.log(trigger.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
        }
      },
      mark: {
        trigger: {
          player: "gainEnd",
          global: "loseAsyncEnd"
        },
        forced: true,
        popup: false,
        silent: true,
        lastDo: true,
        filter(event, player) {
          if (!["dcsanshi", "dcchenlve"].every((skill) => player.hasSkill(skill, null, false, false))) {
            return false;
          }
          const cards = event.getg(player);
          if (!cards.length) {
            return false;
          }
          return cards.some((card) => card.storage.dcsanshi);
        },
        async content(event, trigger, player) {
          var cards = trigger.getg(player);
          if (cards.length) {
            cards = cards.filter((card) => card.storage.dcsanshi);
            player.addGaintag(cards, "dcsanshi_tag");
          }
        }
      }
    },
    ai: {
      threaten: 3
    }
  },
  dczhenrao: {
    audio: 2,
    trigger: { global: "useCardToPlayered" },
    filter(event, player) {
      if ((() => {
        if (event.player === player) {
          if (!event.isFirstTarget) {
            return false;
          }
          return event.targets.some((target) => target !== player);
        }
        return event.target === player;
      })()) {
        return event.targets.concat(event.player).some((target) => {
          return target.countCards("h") > player.countCards("h") && !player.getStorage("dczhenrao").includes(target);
        });
      }
      return false;
    },
    direct: true,
    async content(event, trigger, player) {
      const result = await player.chooseTarget(get.prompt("dczhenrao"), "\u5BF9\u4E00\u540D\u53EF\u9009\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3", (card, player2, target2) => {
        return get.event().targets.includes(target2) && !player2.getStorage("dczhenrao").includes(target2);
      }).set(
        "targets",
        trigger.targets.concat(trigger.player).filter((target2) => target2.countCards("h") > player.countCards("h"))
      ).set("ai", (target2) => {
        const player2 = get.player();
        return get.damageEffect(target2, player2, player2);
      }).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      player.logSkill("dczhenrao", target);
      if (!player.storage.dczhenrao) {
        player.when({ global: "phaseAfter" }).step(async () => player.unmarkSkill("dczhenrao"));
      }
      player.markAuto("dczhenrao", target);
      await target.damage();
      await game.delayx();
    },
    intro: {
      content: "\u5DF2\u4EE5\u6B64\u6CD5\u5BF9$\u9020\u6210\u8FC7\u4F24\u5BB3",
      onunmark: true
    },
    ai: {
      expose: 0.2,
      threaten: 3
    }
  },
  dcchenlve: {
    audio: 2,
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "thunder",
    manualConfirm: true,
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const cards = ["cardPile", "discardPile"].map((pos) => Array.from(ui[pos].childNodes)).flat();
      const sishiList = [];
      const isSishi = (card) => card.storage.dcsanshi;
      const lose_list = [], players = game.filterPlayer();
      players.forEach((current) => {
        const pos = "ej" + (current !== player ? "h" : "");
        const sishis = current.getCards(pos, isSishi);
        if (sishis.length > 0) {
          current.$throw(sishis);
          lose_list.push([current, sishis]);
          sishiList.addArray(sishis);
        }
      });
      if (lose_list.length) {
        await game.loseAsync({ lose_list }).setContent("chooseToCompareLose");
        await game.delayx();
      }
      sishiList.addArray(cards.filter(isSishi));
      player.gain(sishiList, "gain2");
      player.when("phaseUseEnd").filter((evt) => evt === event.getParent("phaseUse")).step(async () => {
        const lose_list2 = [], players2 = game.filterPlayer();
        players2.forEach((current) => {
          const cards2 = current.getCards("hej").filter((card) => sishiList.includes(card));
          if (cards2.length > 0) {
            current.$throw(cards2, 1e3);
            lose_list2.push([current, cards2]);
          }
        });
        if (lose_list2.length) {
          await game.loseAsync({ lose_list: lose_list2 }).setContent("chooseToCompareLose");
        }
        await game.cardsGotoSpecial(sishiList);
        game.log(sishiList, "\u88AB\u79FB\u51FA\u4E86\u6E38\u620F");
      });
      player.when("die").assign({
        forceDie: true
      }).step(async () => {
        await game.cardsDiscard(sishiList);
        game.log(sishiList, "\u88AB\u7F6E\u5165\u4E86\u5F03\u724C\u5806");
      });
    },
    ai: {
      order: 0.5,
      result: {
        player(player) {
          if (player.getHp(true) > 1 && player.countCards("he") > 1) {
            return 0;
          }
          if (!player.isDamaged() && (player.countCards("h") > 1 || player.countCards("e") > 0)) {
            return 0;
          }
          return 13;
        }
      },
      combo: "dcsanshi"
    }
  },
  //王凌
  dcjichou: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      const evts = player.getHistory("useCard");
      const names = evts.map((evt) => evt.card.name).unique();
      return evts.length > 0 && evts.length === names.length && evts.some((evt) => evt.cards.some((card) => get.position(card) === "d"));
    },
    async content(event, trigger, player) {
      const cards = [];
      player.checkHistory("useCard", (evt) => {
        cards.addArray(evt.cards.filterInD("d"));
      });
      const num = Math.min(cards.length, game.countPlayer());
      if (_status.connectMode) {
        game.broadcastAll(() => {
          _status.noclearcountdown = true;
        });
      }
      const { bool, links } = await player.chooseButton([`\u96C6\u7B79\uFF1A\u5C06${num < cards.length ? "\u81F3\u591A" + get.cnNumber(num) + "\u5F20\u724C" : "\u4EFB\u610F\u5F20\u724C"}\u4EA4\u7ED9\u7B49\u91CF\u89D2\u8272`, cards], "allowChooseAll").set("selectButton", [1, num]).set("population", [game.countPlayer((current) => get.attitude(player, current) > 0), game.countPlayer((current) => get.attitude(player, current) < 0)]).set("ai", (button) => {
        const card = button.link, population = get.event().population;
        if (ui.selected.buttons.length > population[0] + population[1]) {
          return 0;
        }
        if (ui.selected.buttons.length > get.event().population[0]) {
          return 2 - get.value(card);
        }
        return 2 + get.value(card);
      }).forResult();
      if (bool) {
        const { bool: bool2, targets } = await player.chooseTarget(`\u96C6\u7B79\uFF1A\u8BF7\u9009\u62E9${get.cnNumber(links.length)}\u540D\u89D2\u8272`, `\u64CD\u4F5C\u63D0\u793A\uFF1A\u8BF7\u6309\u7167\u987A\u5E8F\u9009\u62E9\u8981\u4EA4\u7ED9\u724C\u7684\u76EE\u6807\uFF0C\u4EE4\u8FD9\u4E9B\u89D2\u8272\u6309\u987A\u5E8F\u83B7\u5F97\u8FD9\u4E9B\u724C\uFF1A${get.translation(links)}`, true, links.length).set(
          "values",
          links.map((i) => get.value(i))
        ).set("ai", (target) => {
          const att = get.attitude(get.player(), target);
          const chosenNum = ui.selected.targets.length, values = get.event().values;
          if (values[chosenNum] > 0) {
            return att;
          }
          return 0.01 - att;
        }).forResult();
        if (_status.connectMode) {
          game.broadcastAll(() => {
            delete _status.noclearcountdown;
            game.stopCountChoose();
          });
        }
        if (bool2) {
          const gain_list = [], givenCards = [];
          targets.forEach((target, i) => {
            player.line(target, "green");
            gain_list.push([target, links[i]]);
            givenCards.push(links[i]);
            game.log(player, "\u5C06", links[i], "\u4EA4\u7ED9\u4E86", target);
          });
          event.getParent().set("givenCards", givenCards);
          await game.loseAsync({
            gain_list,
            player,
            cards: givenCards,
            giver: player,
            animate: "gain2"
          }).setContent("gaincardMultiple");
          const names = givenCards.map((card) => card.name).toUniqued();
          await game.delayx();
          const newNames = names.filter((name) => !player.getStorage(event.name).includes(name));
          if (newNames.length) {
            player.markAuto(event.name, newNames);
            await player.draw(newNames.length);
          }
        }
      }
      if (_status.connectMode) {
        game.broadcastAll(() => {
          delete _status.noclearcountdown;
          game.stopCountChoose();
        });
      }
    },
    onremove: true,
    intro: { content: "\u5DF2\u4EA4\u51FA\u724C\u540D\uFF1A$" }
  },
  dcmouli: {
    audio: 2,
    trigger: { player: "phaseEnd" },
    filter(event, player) {
      const names = [];
      player.checkAllHistory("useSkill", (evt) => {
        if (evt.skill !== "dcjichou") {
          return;
        }
        const evtx = evt.event;
        if (evtx.givenCards) {
          names.addArray(evtx.givenCards.map((card) => get.name(card, false)));
        }
      });
      return names.length > 5;
    },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "water",
    derivation: ["dczifu"],
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.gainMaxHp();
      await player.recover();
      await player.addSkills("dczifu");
    },
    ai: {
      combo: "dcjichou"
    }
  },
  dczifu: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    forced: true,
    async content(event, trigger, player) {
      const maxLimit = Math.min(5, player.maxHp);
      let count = player.countCards("h");
      if (count < maxLimit) {
        await player.draw(maxLimit - count);
      }
      if (!player.hasHistory("gain", (evt) => evt.getParent(2) === event)) {
        return;
      }
      count = player.countCards("h");
      const toKeepCount = player.getCards("h").map((card) => get.name(card)).unique().length;
      if (count > toKeepCount) {
        const { bool, cards } = await player.chooseCard("\u81EA\u7F1A\uFF1A\u9009\u62E9\u8981\u4FDD\u7559\u7684\u624B\u724C", "\u9009\u62E9\u4E0D\u540C\u724C\u540D\u7684\u624B\u724C\u5404\u4E00\u5F20\uFF0C\u7136\u540E\u5F03\u7F6E\u5176\u4F59\u624B\u724C", toKeepCount).set("filterCard", (card) => {
          if (!ui.selected.cards.length) {
            return true;
          }
          const name = get.name(card, player);
          if (ui.selected.cards.some((card2) => get.name(card2, player) === name)) {
            return false;
          }
          return true;
        }).set("complexCard", true).set("ai", get.value).forResult();
        if (!bool) {
          return;
        }
        const toDiscard = player.getCards("h").removeArray(cards);
        if (toDiscard.length) {
          player.discard(toDiscard);
        }
      }
    },
    ai: {
      halfneg: true
    }
  },
  //蒋济
  dcshiju: {
    audio: 2,
    global: "dcshiju_global",
    subSkill: {
      global: {
        audio: "dcshiju",
        forceaudio: true,
        enable: "phaseUse",
        filter(event, player) {
          if (!player.countCards("he")) {
            return false;
          }
          return game.hasPlayer((current) => current.hasSkill("dcshiju") && !current.hasSkill("dcshiju_targeted"));
        },
        filterTarget(card, player, target) {
          return target.hasSkill("dcshiju") && !target.hasSkill("dcshiju_targeted");
        },
        selectTarget() {
          const num = game.countPlayer((current) => current.hasSkill("dcshiju") && !current.hasSkill("dcshiju_targeted"));
          return num > 1 ? 1 : -1;
        },
        filterCard: true,
        position: "he",
        check(card) {
          const player = get.player();
          if (get.type(card) === "equip") {
            const subtype = get.subtype(card);
            let valueFix = 0;
            if (game.hasPlayer((current) => {
              if (!current.hasSkill("dcshiju") || current.hasSkill("dcshiju_targeted")) {
                return false;
              }
              if (current.hasUseTarget(card) && !player.countEmptySlot(subtype)) {
                return true;
              }
            })) {
              valueFix += 5;
            }
            return valueFix + 6 - get.value(card);
          }
          if (get.is.damageCard(card)) {
            return 10 - get.value(card);
          }
          return 6 - get.value(card);
        },
        prompt() {
          const list = game.filterPlayer((current) => {
            return current.hasSkill("dcshiju") && !current.hasSkill("dcshiju_targeted");
          });
          return `\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9${get.translation(list)}${list.length > 1 ? "\u4E2D\u7684\u4E00\u4EBA" : ""}\uFF0C\u5176\u53EF\u4EE5\u4F7F\u7528\u6B64\u724C\uFF0C\u4E14\u4F60\u672C\u56DE\u5408\u7684\u653B\u51FB\u8303\u56F4+X\uFF08X\u4E3A\u5176\u88C5\u5907\u533A\u7684\u724C\u6570\uFF09\u3002\u82E5\u6B64\u724C\u4E3A\u88C5\u5907\u724C\u6216\u6B64\u724C\u9020\u6210\u4E86\u4F24\u5BB3\uFF0C\u4F60\u4E0E\u5176\u5404\u6478\u4E24\u5F20\u724C\u3002`;
        },
        discard: false,
        lose: false,
        log: false,
        prepare(cards, player, targets) {
          targets[0].logSkill("dcshiju");
        },
        async content(event, trigger, player) {
          const card = event.cards[0], target = event.target;
          target.addTempSkill("dcshiju_targeted", "phaseUseAfter");
          if (target != player) {
            await player.give(card, target);
          } else if (get.type(card) == "equip" && get.position(card) == "e") {
            await player.give(card, target);
          }
          if (!target.getCards("h").includes(card)) {
            return;
          }
          const next = target.chooseUseTarget(card);
          const result = await next.forResult();
          if (!(result == null ? void 0 : result.bool)) {
            return;
          }
          const count = target.countCards("e");
          if (count > 0) {
            player.addTempSkill("dcshiju_range");
            player.addMark("dcshiju_range", count, false);
          }
          if (get.type(card) == "equip" || target.hasHistory("sourceDamage", (evt) => evt.getParent(3) === next)) {
            await game.asyncDraw([player, target], 2);
          }
        },
        ai: {
          order: 8,
          result: {
            target(player, target) {
              const card = ui.selected.cards[0];
              if (!card) {
                return;
              }
              if (target.hasSkillTag("nogain")) {
                return 0;
              }
              if (card.name == "du" && target.hasSkillTag("nodu")) {
                return 0;
              }
              if (get.value(card) < 0) {
                return -5;
              }
              const nh = target.countCards("h");
              return Math.max(1, 5 - nh);
            }
          }
        }
      },
      range: {
        charlotte: true,
        onremove: true,
        mod: {
          attackRange(player, num) {
            return num + player.countMark("dcshiju_range");
          }
        },
        intro: { content: "\u672C\u56DE\u5408\u653B\u51FB\u8303\u56F4+#" }
      },
      targeted: { charlotte: true }
    }
  },
  dcyingshi: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      var _a;
      if (!event.isFirstTarget) {
        return false;
      }
      if ((_a = event.card.storage) == null ? void 0 : _a.dcyingshi) {
        return false;
      }
      return get.type(event.card) === "trick";
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget().set("prompt", get.prompt2(event.skill)).set("filterTarget", (card, player2, target) => {
        return get.event().getTrigger().targets.includes(target);
      }).set("ai", (target) => {
        const player2 = get.player(), trigger2 = get.event().getTrigger();
        const num = player2.countCards("e");
        const effect = get.effect(target, trigger2.card, player2, player2);
        if (!num) {
          if (effect > 0 && get.attitude(player2, target) < 0) {
            return 0;
          }
          return effect;
        }
        return Math.max(effect, get.effect(target, { name: "guohe_copy2" }, target, player2) * num);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0], count = player.countCards("e") + 1;
      let result;
      const prompt = `###${get.translation(player)}\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u5E94\u65F6\u3011###\u5F03\u7F6E${get.cnNumber(count)}\u5F20\u724C\uFF0C\u4EE4\u5176\u672C\u56DE\u5408\u4E0D\u80FD\u518D\u53D1\u52A8\u3016\u5E94\u65F6\u3017\uFF0C\u6216\u4EE4\u5176\u4E8E\u6B64\u724C\u7ED3\u7B97\u540E\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u540C\u540D\u724C"`;
      result = await target.chooseToDiscard(prompt, count, "he").set("ai", (card) => {
        if (get.event().goon) {
          return 15 - get.value(card);
        }
        return 0;
      }).set("goon", !get.tag(trigger.card, "norepeat") && get.effect(target, trigger.card, trigger.player, target) < 0).forResult();
      if (result == null ? void 0 : result.bool) {
        player.tempBanSkill("dcyingshi");
      } else {
        const cardx = {
          name: trigger.card.name,
          nature: trigger.card.nature,
          isCard: true,
          storage: { dcyingshi: true }
        };
        player.when({ global: "useCardAfter" }).filter((evt) => evt === trigger.getParent()).step(async (event2, trigger2, player2) => {
          const next = player2.useCard(get.copy(cardx), target, false);
          if (trigger2.addedTarget) {
            next.addedTarget = trigger2.addedTarget;
          }
          if (trigger2.addedTargets && trigger2.addedTargets.length) {
            next.addedTargets = trigger2.addedTargets.slice(0);
          }
        });
      }
    }
  },
  //公孙修
  dcgangu: {
    audio: 2,
    trigger: { global: "loseHpAfter" },
    filter(event, player) {
      return event.player !== player;
    },
    usable: 1,
    forced: true,
    async content(event, trigger, player) {
      await player.draw(3);
      if (!player.isMinHp()) {
        await player.loseHp();
      }
    },
    ai: {
      combo: "dckuizhen",
      halfneg: true
    }
  },
  dckuizhen: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.hasCards("h", (card) => game.hasPlayer((current) => current != player && lib.filter.canBeGained(card, player, current)));
    },
    filterTarget(card, player, target) {
      var _a;
      if (target == player || !((_a = ui.selected.cards) == null ? void 0 : _a.length)) {
        return false;
      }
      return ui.selected.cards.every((cardx) => lib.filter.canBeGained(cardx, player, target));
    },
    filterCard: true,
    selectCard: [1, Infinity],
    allowChooseAll: true,
    position: "h",
    check(card) {
      return 8 - get.value(card);
    },
    discard: false,
    lose: false,
    delay: 0,
    usable: 1,
    async content(event, trigger, player) {
      const {
        targets: [target],
        cards
      } = event;
      const num = cards.length;
      const next = player.give(cards, target);
      next.gaintag.add(event.name);
      await next;
      await player.randomGain({ num, position: "h", target });
    },
    ai: {
      order: 1,
      result: {
        player: 1,
        target: -1
      }
    },
    group: ["dckuizhen_effect"],
    subSkill: {
      effect: {
        audio: "dckuizhen",
        forced: true,
        locked: false,
        trigger: { global: ["useCard", "phaseEnd"] },
        filter(event, player) {
          const target = event.player;
          if (event.name == "phase") {
            return game.hasPlayer((current) => {
              return !current.hasCards("h", (card) => card.hasGaintag("dckuizhen")) && current.hasHistory("lose", (evt) => {
                for (const i in evt.gaintag_map) {
                  if (evt.gaintag_map[i].includes("dckuizhen")) {
                    return true;
                  }
                }
                return false;
              });
            });
          }
          return target.hasHistory("lose", (evt) => {
            if (evt.getParent() != event) {
              return false;
            }
            for (const i in evt.gaintag_map) {
              if (evt.gaintag_map[i].includes("dckuizhen")) {
                return true;
              }
            }
            return false;
          });
        },
        logTarget(event, player) {
          if (event.name == "useCard") {
            return event.player;
          }
          return game.filterPlayer((current) => {
            return !current.hasCards("h", (card) => card.hasGaintag("dckuizhen")) && current.hasHistory("lose", (evt) => {
              for (const i in evt.gaintag_map) {
                if (evt.gaintag_map[i].includes("dckuizhen")) {
                  return true;
                }
              }
              return false;
            });
          }).sortBySeat();
        },
        async content(event, trigger, player) {
          const targets = event.targets;
          if (trigger.name == "useCard") {
            await player.draw({ num: 1 });
          } else {
            await game.doAsyncInOrder(targets, async (target) => {
              await target.loseHp();
            });
          }
        }
      }
    }
  },
  //刘理
  dcfuli: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.countDiscardableCards(player, "h");
    },
    usable: 1,
    async content(event, trigger, player) {
      await player.showHandcards(get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u629A\u9ECE\u3011");
      const getNum = (type) => {
        let num = ["basic", "trick", "equip"].indexOf(type);
        if (num === -1) {
          num = 3;
        }
        return num;
      };
      const types = player.getDiscardableCards(player, "h").reduce((list, card) => {
        return list.add(get.type2(card));
      }, []).sort((a, b) => getNum(a) - getNum(b));
      if (types.length) {
        const { control } = await player.chooseControl(types).set("ai", () => {
          const player2 = get.event().player, types2 = get.event().controls.slice();
          const getNum2 = (type) => {
            const cards = player2.getDiscardableCards(player2, "h").filter((card) => get.type2(card) == type);
            const countCards = (target, player3, cards2) => {
              return target.countCards("h") - (target == player3 ? cards2.length : 0);
            };
            const max = game.findPlayer((target) => {
              return !game.hasPlayer((target2) => {
                return countCards(target2, player2, cards) > countCards(target, player2, cards);
              });
            }).countCards("h");
            return Math.min(
              max,
              cards.reduce((sum, card) => sum + get.cardNameLength(card), 0)
            ) / cards.length;
          };
          return types2.sort((a, b) => {
            return getNum2(b) - getNum2(a);
          })[0];
        }).set("prompt", "\u5F03\u7F6E\u4E00\u79CD\u7C7B\u522B\u7684\u6240\u6709\u624B\u724C\uFF0C\u7136\u540E\u6478\u8FD9\u4E9B\u724C\u7684\u540D\u5B57\u5B57\u6570\u4E4B\u548C\u7684\u724C").forResult();
        if (control) {
          const cards = player.getDiscardableCards(player, "h").filter((card) => get.type2(card) == control);
          await player.discard(cards);
          const max = game.findPlayer((target) => target.isMaxHandcard()).countCards("h");
          const num = Math.min(
            max,
            cards.reduce((sum, card) => sum + get.cardNameLength(card), 0)
          );
          if (num) {
            await player.draw(num);
          }
          const goon = cards.some((card) => get.is.damageCard(card));
          const { bool, targets } = await player.chooseTarget("\u629A\u9ECE\uFF1A\u662F\u5426\u4EE4\u4E00\u540D\u89D2\u8272\u7684\u653B\u51FB\u8303\u56F4" + (goon ? "\u51CF\u81F30" : "-1") + "\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\uFF1F", (card, player2, target) => {
            return !get.event().goon || target.getAttackRange() > 0;
          }).set("ai", (target) => {
            const player2 = get.event().player, num2 = target.getAttackRange();
            if (get.attitude(player2, target) > 0) {
              return -1;
            }
            if (get.event().goon) {
              return num2;
            }
            if (num2 < 1) {
              return 1 / (1 - num2);
            }
            return 5 / num2;
          }).set("goon", goon).forResult();
          if (bool) {
            const target = targets[0];
            player.line(target);
            target.addSkill("dcfuli_range");
            target.addMark("dcfuli_range", goon ? target.getAttackRange() : 1, false);
            player.when(["phaseBegin", "dieBegin"]).step(async () => {
              target.removeMark("dcfuli_range", target.countMark("dcfuli_range"), false);
              if (!target.hasMark("dcfuli_range")) {
                target.removeSkill("dcfuli_range");
              }
            });
          }
        }
      }
    },
    ai: {
      order: 1,
      result: {
        player(player) {
          const types = player.getDiscardableCards(player, "h").reduce((list, card) => {
            return list.add(get.type2(card));
          }, []);
          if (!types.some((type) => {
            const cards = player.getDiscardableCards(player, "h").filter((card) => get.type2(card) == type);
            const countCards = (target, player2, cards2) => {
              return target.countCards("h") - (target == player2 ? cards2.length : 0);
            };
            return !game.filterPlayer((target) => {
              return !game.hasPlayer((target2) => {
                return countCards(target2, player, cards) > countCards(target, player, cards);
              });
            }).includes(player);
          })) {
            return 0;
          }
          return 1;
        }
      }
    },
    subSkill: {
      range: {
        charlotte: true,
        onremove: true,
        mod: {
          attackRange(player, num) {
            return num - player.countMark("dcfuli_range");
          }
        },
        marktext: " - ",
        intro: { content: "\u653B\u51FB\u8303\u56F4-#" }
      }
    }
  },
  dcdehua: {
    audio: 2,
    trigger: { global: "roundStart" },
    forced: true,
    async content(event, trigger, player) {
      const list = lib.inpile.filter((name) => {
        if (get.type(name) === "delay" || player.getStorage("dcdehua").includes(name)) {
          return false;
        }
        const card = new lib.element.VCard({ name, isCard: true });
        return get.tag(card, "damage") && player.hasUseTarget(card);
      });
      if (list.length) {
        const { bool, links } = await player.chooseButton(['###\u5FB7\u5316###<div class="text center">\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u672A\u4EE5\u6B64\u6CD5\u9009\u62E9\u8FC7\u4E14\u53EF\u4EE5\u4F7F\u7528\u7684\u4F24\u5BB3\u7C7B\u5361\u724C</div>', [list, "vcard"]], true).set("ai", (button) => {
          const name = button.link[2], player2 = get.player();
          let value = player2.getUseValue({ name, isCard: true }, null, true);
          if (player2.countCards("h", (card) => get.name(card) === name && player2.hasUseTarget(card))) {
            value /= 3;
          }
          if (name === "sha") {
            value /= 2;
          }
          return value;
        }).forResult();
        if (bool) {
          const name = links[0][2], card = new lib.element.VCard({ name, isCard: true });
          await player.chooseUseTarget(card, true);
          player.markAuto("dcdehua", [name]);
        }
      }
      if (!lib.inpile.some((name) => {
        if (get.type(name) === "delay") {
          return false;
        }
        const card = new lib.element.VCard({ name });
        return get.tag(card, "damage") && !player.getStorage("dcdehua").includes(name);
      })) {
        await player.removeSkills("dcdehua");
        player.addSkill("dcdehua_hand");
      }
    },
    mod: {
      maxHandcard(player, num) {
        return num + player.getStorage("dcdehua").length;
      },
      cardEnabled(card, player) {
        if (player.getStorage("dcdehua").includes(card.name) && (get.position(card) == "h" || card.cards && card.cards.some((i) => get.position(i) == "h"))) {
          return false;
        }
      },
      cardSavable(card, player) {
        if (player.getStorage("dcdehua").includes(card.name) && (get.position(card) == "h" || card.cards && card.cards.some((i) => get.position(i) == "h"))) {
          return false;
        }
      },
      aiValue(player, card) {
        if (player.getStorage("dcdehua").includes(get.name(card))) {
          return 0;
        }
      },
      aiUseful() {
        return lib.skill.dcdehua.mod.aiValue.apply(this, arguments);
      }
    },
    intro: {
      content(storage) {
        return "<li>\u624B\u724C\u4E0A\u9650+" + storage.length + "<br><li>\u4E0D\u80FD\u4F7F\u7528\u624B\u724C\u4E2D\u7684" + get.translation(storage);
      }
    },
    subSkill: {
      hand: {
        charlotte: true,
        mark: true,
        intro: { content: "\u4F24\u5BB3\u724C\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650" },
        mod: {
          ignoredHandcard(card) {
            if (get.is.damageCard(card)) {
              return true;
            }
          },
          cardDiscardable(card, _, name) {
            if (name == "phaseDiscard" && get.is.damageCard(card)) {
              return false;
            }
          }
        }
      }
    }
  },
  //蒋琬费祎
  dcshoucheng: {
    audio: "shoucheng",
    global: "dcshoucheng_ai",
    trigger: {
      global: ["equipAfter", "addJudgeAfter", "loseAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    filter(event, player) {
      const target = _status.currentPhase;
      return game.hasPlayer((current) => {
        if (target && current == target) {
          return false;
        }
        let evt = event.getl(current);
        return evt && evt.hs && evt.hs.length && current.countCards("h") == 0;
      });
    },
    async cost(event, trigger, player) {
      const targetx = _status.currentPhase;
      const targets = game.filterPlayer((current) => {
        if (targetx && current == targetx || !current.isIn()) {
          return false;
        }
        let evt = trigger.getl(current);
        return evt && evt.hs && evt.hs.length && current.countCards("h") == 0;
      }).sortBySeat(targetx || player);
      event.result = await player.chooseTarget("\u662F\u5426\u5BF9" + (targets.length > 1 ? "\u5176\u4E2D\u4E00\u540D\u89D2\u8272" : get.translation(targets[0])) + "\u53D1\u52A8\u3010\u5B88\u6210\u3011\uFF1F", "\u4EE4\u5176\u6478\u4E24\u5F20\u724C", (card, player2, target) => {
        return get.event().targets.includes(target);
      }).set("targets", targets).set("ai", (target) => get.attitude(get.event().player, target)).forResult();
    },
    usable: 1,
    async content(event, trigger, player) {
      const target = event.targets[0];
      if (get.mode() != "identity" || player.identity != "nei") {
        player.addExpose(0.2);
      }
      target.draw(2);
    },
    subSkill: {
      ai: {
        ai: {
          noh: true,
          skillTagFilter(player, tag, arg) {
            if (player === _status.currentPhase || player.countCards("h") != 1) {
              return false;
            }
            return game.hasPlayer((current) => {
              return current.hasSkill("dcshoucheng") && get.attitude(current, player) > 0;
            });
          }
        }
      }
    }
  },
  //乐大乔
  dczixi: {
    init() {
      game.addGlobalSkill("dczixi_judge");
      game.broadcastAll(() => lib.skill.dczixi.video());
    },
    video() {
      const list = lib.skill.dczixi.zixiList;
      for (const name of list) {
        const namex = "dczixi_" + name;
        if (!lib.card[namex]) {
          lib.card[namex] = {
            type: "special_delay",
            fullskin: true,
            noEffect: true,
            wuxieable: false,
            judgeSlots: [name]
          };
          lib.card[namex].cardimage = name;
          lib.translate[namex] = lib.translate[name] + "\xB7\u59CA\u5E0C";
          lib.translate[namex + "_info"] = "\u7531\u3010\u59CA\u5E0C\u3011\u6280\u80FD\u521B\u9020\u7684\u65E0\u6548\u679C\u3010" + lib.translate[name] + "\u3011";
        }
      }
    },
    audio: 2,
    trigger: { player: ["phaseUseBegin", "phaseUseEnd"] },
    filter(event, player) {
      return player.hasCards("he", (card) => {
        return card.hasGaintag("eternal_dcqiqin_tag") && lib.skill.dczixi.zixiList.some((name) => {
          return game.hasPlayer((target) => target.canAddJudge(get.autoViewAs({ name: "dczixi_" + name }, [card])));
        });
      });
    },
    zixiList: ["lebu", "bingliang", "shandian"],
    selectAi(player, names) {
      const maxMap = /* @__PURE__ */ new Map();
      const cards = player.getCards("he", (card) => {
        return card.hasGaintag("eternal_dcqiqin_tag") && get.value(card) < 7;
      });
      if (!cards.length) {
        return maxMap;
      }
      const targets = game.filterPlayer();
      const attitudeMap = /* @__PURE__ */ new Map();
      targets.forEach((target) => {
        attitudeMap.set(target, get.attitude(player, target));
      });
      for (const name of names) {
        let max = [0, null, null];
        let res = [null, null, 0];
        for (const card of cards) {
          const card1 = get.autoViewAs({ name: `dczixi_${name}` }, [card]);
          const card2 = get.autoViewAs({ name }, [card]);
          for (const target of targets.filter((current) => current.canAddJudge(card1))) {
            const eff = get.effect(target, card2, player, player);
            const attitude = attitudeMap.get(target);
            if (attitude > 0) {
              if (-eff > res[2]) {
                res = [target, card, -eff / 16];
              }
            } else {
              if (eff > res[2]) {
                res = [target, card, eff];
              }
            }
            if (res[0] && res[2] > max[0]) {
              max = [res[2], res[1], res[0]];
            }
          }
        }
        maxMap.set(get.translation(name), max);
      }
      return maxMap;
    },
    async cost(event, trigger, player) {
      var _a, _b;
      game.addVideo("skill", player, ["dczixi", []]);
      const dialog = [];
      dialog.push(`###${get.prompt("dczixi")}###<div class="text center">\u5C06\u81F3\u591A\u4E24\u5F20\u201C\u7434\u201D\u4EE5\u4F60\u9009\u62E9\u7684\u724C\u540D\u7F6E\u4E8E\u4E00\u540D\u89D2\u8272\u7684\u5224\u5B9A\u533A</div>`);
      const hs = player.getCards("h", (card) => card.hasGaintag("eternal_dcqiqin_tag"));
      const es = player.getCards("e", (card) => card.hasGaintag("eternal_dcqiqin_tag"));
      if (hs.length) {
        dialog.addArray(['<div class="text center">\u4F60\u7684\u624B\u724C</div>', hs]);
      }
      if (es.length) {
        dialog.addArray(['<div class="text center">\u4F60\u7684\u88C5\u5907</div>', es]);
      }
      const names = lib.skill.dczixi.zixiList.filter((name) => {
        return player.hasCards("he", (card) => {
          return card.hasGaintag("eternal_dcqiqin_tag") && game.hasPlayer((target) => target.canAddJudge(get.autoViewAs({ name: "dczixi_" + name }, [card])));
        });
      });
      let map = {};
      for (const name of names) {
        map[get.translation(name)] = name;
      }
      const maxMap = lib.skill.dczixi.selectAi(player, Object.values(map));
      dialog.push([Object.keys(map), "tdnodes"]);
      const result = await player.chooseButtonTarget({
        createDialog: dialog,
        filterButton(button) {
          const type = typeof button.link, card = button.link;
          const { player: player2, map: map2 } = get.event();
          if (type == "string") {
            if (ui.selected.buttons.filter((button2) => typeof button2.link == "string").length < 2) {
              const name = map2[card];
              return game.hasPlayer((target) => {
                return player2.hasCards("he", (cardx) => {
                  return cardx.hasGaintag("eternal_dcqiqin_tag") && target.canAddJudge(get.autoViewAs({ name: "dczixi_" + name }, [cardx]));
                });
              });
            }
          } else {
            if (ui.selected.buttons.filter((button2) => typeof button2.link != "string").length < 2) {
              const names2 = ui.selected.buttons.filter((button2) => typeof button2.link == "string").map((button2) => map2[button2.link]);
              if (names2.length) {
                return game.hasPlayer((target) => {
                  return names2.some((name) => card.hasGaintag("eternal_dcqiqin_tag") && target.canAddJudge(get.autoViewAs({ name: "dczixi_" + name }, [card])));
                });
              }
            }
          }
          return false;
        },
        selectButton: [1, 4],
        filterTarget(card, player2, target) {
          const links = ui.selected.buttons.map((button) => button.link);
          const map2 = get.event().map;
          const namex = links.filter((link) => typeof link == "string"), cards = links.filter((link) => !namex.includes(link));
          for (let i = 0; i < namex.length; i++) {
            const name = map2[namex[i]], card2 = cards[i];
            if (!target.canAddJudge(get.autoViewAs({ name: "dczixi_" + name }, [card2]))) {
              return false;
            }
          }
          return true;
        },
        filterOk() {
          if (![2, 4].includes(ui.selected.buttons.length)) {
            return false;
          }
          return ui.selected.buttons.filter((button) => typeof button.link == "string").length == ui.selected.buttons.filter((button) => typeof button.link != "string").length;
        },
        ai1(button) {
          const { maxMap: maxMap2 } = get.event();
          const size = maxMap2.size;
          if (!size) {
            return 0;
          }
          if (ui.selected.buttons.length > 1) {
            return 0;
          }
          if (!ui.selected.buttons.length) {
            if (typeof button.link !== "string") {
              return 0;
            }
            const val = maxMap2.get(button.link);
            if (!val) {
              return 0;
            }
            return val[0];
          } else {
            if (typeof button.link == "string") {
              return 0;
            }
            if (ui.selected.buttons.some((btn) => {
              var _a2;
              return typeof btn.link == "string" && ((_a2 = maxMap2.get(btn.link)) == null ? void 0 : _a2[1]) == button.link;
            })) {
              return 1;
            }
            return 0;
          }
        },
        ai2(target) {
          const { maxMap: maxMap2 } = get.event();
          if (ui.selected.buttons.some((btn) => {
            var _a2;
            return typeof btn.link == "string" && ((_a2 = maxMap2.get(btn.link)) == null ? void 0 : _a2[2]) == target;
          })) {
            return 1;
          }
          return 0;
        },
        complexSelect: true,
        complexTarget: true
      }).set("map", map).set("maxMap", maxMap).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length) && ((_b = result.targets) == null ? void 0 : _b.length)) {
        event.result = {
          bool: true,
          cost_data: result.links,
          targets: result.targets
        };
      }
    },
    async content(event, trigger, player) {
      const {
        targets: [target],
        cost_data: links
      } = event;
      const namex = links.filter((link) => typeof link == "string"), cards = links.filter((link) => !namex.includes(link));
      const names = lib.skill.dczixi.zixiList.filter((name) => {
        return player.hasCards("he", (card) => {
          return card.hasGaintag("eternal_dcqiqin_tag") && game.hasPlayer((target2) => target2.canAddJudge(get.autoViewAs({ name: "dczixi_" + name }, [card])));
        });
      });
      let map = {};
      for (const name of names) {
        map[get.translation(name)] = name;
      }
      player.$give(cards, target, false);
      await game.delay(0.5);
      for (let i = 0; i < namex.length; i++) {
        const name = map[namex[i]], card = cards[i];
        await target.addJudge({ name: "dczixi_" + name }, [card]);
      }
    },
    ai: { combo: "dcqiqin" },
    group: "dczixi_effect",
    subSkill: {
      judge: {
        ai: {
          threaten(player, target) {
            if (!player.hasSkill("dczixi") || ![1, 2, 3].includes(target.countCards("j"))) {
              return;
            }
            return 3 + target.countCards("j");
          }
        }
      },
      effect: {
        audio: "dczixi",
        trigger: { player: "useCardToTargeted" },
        filter(event, player) {
          return event.isFirstTarget && event.targets.length == 1 && [1, 2, 3].includes(event.target.countCards("j")) && (get.type(event.card) == "basic" || get.type(event.card) == "trick");
        },
        prompt2(event, player) {
          const target = event.target, str = get.translation(target);
          return ["\u4EE4" + get.translation(event.card) + "\u5BF9" + str + "\u989D\u5916\u7ED3\u7B97\u4E00\u6B21", "\u6478\u4E24\u5F20\u724C", "\u83B7\u5F97" + str + "\u5224\u5B9A\u533A\u548C\u88C5\u5907\u533A\u91CC\u7684\u6240\u6709\u724C\uFF0C\u5E76\u5BF9\u5176\u9020\u62103\u70B9\u4F24\u5BB3"][target.countCards("j") - 1];
        },
        check(event, player) {
          const target = event.target, num = target.countCards("j");
          if (num == 2) {
            return true;
          }
          if (num == 1) {
            return get.effect(target, event.card, player, player) > 0;
          }
          return get.attitude(player, target) < 0 && get.damageEffect(target, player, player) > 0;
        },
        logTarget: "target",
        async content(event, trigger, player) {
          const target = trigger.target, num = target.countCards("j");
          switch (num) {
            case 1:
              trigger.getParent().effectCount++;
              game.log(trigger.card, "\u989D\u5916\u7ED3\u7B97\u4E00\u6B21");
              break;
            case 2:
              await player.draw(2);
              break;
            case 3:
              const cards = target.getGainableCards(player, "ej");
              if (cards.length) {
                await player.gain({ cards, source: target, animate: "giveAuto", bySelf: true });
              }
              await target.damage(3);
              break;
          }
        },
        ai: {
          effect: {
            player_use(card, player, target) {
              if (!target || player._dczixi_effect_use || get.tag(card, "multitarget")) {
                return;
              }
              let js = target.countCards("j");
              if (js == 1) {
                return [2, 0, 2, 0];
              } else if (js == 2) {
                return [1, 2];
              } else if (js == 3 && get.attitude(player, target) < 0) {
                player._dczixi_effect_use = true;
                let eff = get.damageEffect(target, player, player);
                delete player._dczixi_effect_use;
                if (eff > 0) {
                  return [1, 0, 1, -6];
                }
              }
            }
          }
        }
      }
    }
  },
  //孔融
  dckrmingshi: {
    audio: "mingshi",
    trigger: { player: "damageBegin4" },
    filter(event, player) {
      return event.source && event.source.countCards("h") > player.countCards("h");
    },
    forced: true,
    logTarget: "source",
    async content(event, trigger, player) {
      const target = trigger.source;
      const { bool } = await target.chooseToDiscard("\u540D\u58EB\uFF1A\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u6216\u4EE4\u5BF9" + get.translation(player) + "\u9020\u6210\u7684\u4F24\u5BB3-1").set("ai", (card) => {
        if (get.event().goon) {
          return 0;
        }
        return 6 - get.value(card);
      }).set("goon", get.damageEffect(player, target, target) <= 0).forResult();
      if (!bool) {
        trigger.num--;
      }
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          if (get.tag(card, "damage") && target != player) {
            if (_status.event.name == "dckrmingshi") {
              return;
            }
            if (get.attitude(player, target) > 0 && current < 0) {
              return "zeroplayertarget";
            }
            var bs = player.getCards("h");
            bs.remove(card);
            if (card.cards) {
              bs.removeArray(card.cards);
            } else {
              bs.removeArray(ui.selected.cards);
            }
            if (bs.length > target.countCards("h")) {
              if (bs.some((bsi) => get.value(bsi) < 7)) {
                return [1, 0, 1, -0.5];
              }
              return [1, 0, 0.3, 0];
            }
            return [1, 0, 1, -0.5];
          }
        }
      }
    }
  },
  //新服SP孟获
  dcmanwang: {
    audio: "spmanwang",
    inherit: "spmanwang",
    check(card) {
      var player = _status.event.player;
      var max = Math.min(player.isDamaged() ? 3 : 2, 4 - player.countMark("dcmanwang"));
      if (!max && !player.hasSkill("dcpanqin")) {
        return 0;
      }
      if (max == 0 && ui.selected.length > 0) {
        return 0;
      }
      return 7 - ui.selected.cards.length - get.value(card);
    },
    async content(event, trigger, player) {
      const num = Math.min(event.cards.length, 4 - player.countMark("dcmanwang"));
      if (num >= 1) {
        await player.addSkills("dcpanqin");
      }
      if (num >= 2) {
        await player.draw();
      }
      if (num >= 3) {
        await player.recover();
      }
      if (num >= 4) {
        await player.draw({ num: 2 });
        await player.removeSkills("dcpanqin");
      }
    },
    ai: {
      order: 2,
      result: {
        player(player, target) {
          if (player.getUseValue({ name: "nanman" }) <= 0) {
            return 0;
          }
          if (player.getStat("skill").spmanwang && player.hasSkill("dcpanqin")) {
            return 0;
          }
          return 1;
        }
      }
    },
    derivation: "dcpanqin"
  },
  dcpanqin: {
    audio: "sppanqin",
    inherit: "sppanqin",
    async content(event, trigger, player) {
      const cards = [];
      for (const evt of player.getHistory("lose", (evt2) => evt2.type === "discard" && evt2.getParent(trigger.name) === trigger)) {
        for (const card of evt.cards2) {
          if (get.position(card, true) === "d") {
            cards.add(card);
          }
        }
      }
      player.addTempSkill("dcpanqin_eff");
      await player.chooseUseTarget({
        forced: true,
        card: get.autoViewAs({ name: "nanman" }),
        cards
      });
    },
    subSkill: {
      eff: {
        charlotte: true,
        trigger: { player: "useCard" },
        filter(event, player) {
          return event.card.name == "nanman" && event.getParent(2).name == "dcpanqin" && player.countMark("dcmanwang") < 4 && player.hasSkill("dcmanwang", null, null, false) && event.cards.length <= event.targets.length;
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const { source, target, targets, card, cards, skill, forced, num } = event;
          player.addMark("dcmanwang", 1, false);
          switch (player.countMark("dcmanwang")) {
            case 1: {
              await player.draw(2);
              await player.removeSkills("dcpanqin");
              break;
            }
            case 2: {
              await player.recover();
              break;
            }
            case 3: {
              await player.draw();
              break;
            }
            case 4: {
              await player.addSkills("dcpanqin");
              break;
            }
          }
          await player.gainMaxHp();
          await player.recover();
        }
      }
    }
  },
  //小乔
  dcqiqin: {
    audio: 2,
    audioname: ["yue_daqiao"],
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    forced: true,
    async content(event, trigger, player) {
      const cards = player.getCards("h");
      player.addGaintag(cards, "eternal_dcqiqin_tag");
    },
    group: "dcqiqin_restore",
    subSkill: {
      tag: {},
      restore: {
        audio: "dcqiqin",
        audioname: ["yue_daqiao"],
        trigger: { player: "phaseZhunbeiBegin" },
        filter(event, player) {
          return Array.from(ui.discardPile.childNodes).some((card) => card.hasGaintag("eternal_dcqiqin_tag"));
        },
        forced: true,
        async content(event, trigger, player) {
          const cards = Array.from(ui.discardPile.childNodes).filter((card) => card.hasGaintag("eternal_dcqiqin_tag"));
          await player.gain({
            cards,
            animate: "gain2"
          });
        }
      }
    },
    mod: {
      ignoredHandcard(card, player) {
        if (card.hasGaintag("eternal_dcqiqin_tag")) {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name == "phaseDiscard" && card.hasGaintag("eternal_dcqiqin_tag")) {
          return false;
        }
      }
    }
  },
  dcweiwan: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.hasCards(lib.skill.dcweiwan.position, (card) => {
        return lib.skill.dcweiwan.filterCard(card, player);
      }) && game.hasPlayer((target) => {
        return lib.skill.dcweiwan.filterTarget(null, player, target);
      });
    },
    filterCard(card, player) {
      return card.hasGaintag("eternal_dcqiqin_tag") && lib.filter.cardDiscardable(card, player);
    },
    filterTarget(card, player, target) {
      return target != player && target.hasCards("hej");
    },
    position: "he",
    check(card) {
      const player = _status.event.player;
      const target = game.players.reduce(
        (result, current) => {
          if (current === player) {
            return result;
          }
          const effect = Math.abs(lib.skill.dcweiwan.ai.result.target(player, current));
          return effect > result[1] ? [current, effect] : result;
        },
        [null, 0]
      )[0];
      return target ? lib.skill.dcweiwan.getWeiWanEffect(player, card, target) : 0;
    },
    usable: 1,
    async content(event, trigger, player) {
      const target = event.target;
      let suit = get.suit(event.cards[0], player);
      let cards = target.getCards("hej", (card) => get.suit(card, target) != suit && lib.filter.canBeGained(card, player, target));
      if (!cards.length) {
        player.chat("\u65E0\u724C\u53EF\u5F97\uFF01\uFF01");
        return;
      }
      let suits = lib.suit.slice();
      suits.reverse();
      suits.add("none");
      suits.forEach((suit2) => {
        let cards2 = cards.filter((card) => get.suit(card, target) == suit2);
        if (cards2.length) {
          cards2.randomRemove();
          cards.removeArray(cards2);
        }
      });
      if (!cards.length) {
        player.chat("\u65E0\u724C\u53EF\u5F97\uFF01\uFF01");
        return;
      }
      await player.gain(cards, target, "give");
      switch (cards.length) {
        case 1:
          await target.loseHp();
          break;
        case 2:
          player.addTempSkill("dcweiwan_buff");
          player.markAuto("dcweiwan_buff", [target]);
          break;
        case 3:
          player.addTempSkill("dcweiwan_debuff");
          player.markAuto("dcweiwan_debuff", [target]);
          break;
      }
    },
    ai: {
      order: 9,
      result: {
        target: (player, target) => {
          const att = get.sgn(get.attitude(player, target)) - 1;
          const cards = player.getCards(lib.skill.dcweiwan.position, (card) => lib.skill.dcweiwan.filterCard(card, player));
          return att * cards.reduce((result, card) => {
            const effect = lib.skill.dcweiwan.getWeiWanEffect(player, card, target);
            return effect > result ? effect : result;
          }, 0);
        }
      },
      combo: "dcqiqin"
    },
    getWeiWanEffect(player, cardx, target) {
      const suit = get.suit(cardx, player);
      const cards = target.getCards("hej", (card) => get.suit(card, target) !== suit && lib.filter.canBeGained(card, player, target));
      const num = lib.suits.filter((suit2) => cards.some((card) => get.suit(card, target) === suit2)).length;
      switch (num) {
        case 1:
          return num + Math.max(0, get.sgn(get.effect(target, { name: "losehp" }, player, player)));
        case 2:
          return num + player.countCards("he", (card) => player.canUse(card, target, false) && get.effect(target, card, player, player) > 0);
        case 3:
          return Math.ceil(num / 2);
        default:
          return num;
      }
    },
    subSkill: {
      buff: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u672C\u56DE\u5408\u5BF9$\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236" },
        mod: {
          targetInRange(card, player, target) {
            if (player.getStorage("dcweiwan_buff").includes(target)) {
              return true;
            }
          },
          cardUsableTarget(card, player, target) {
            if (player.getStorage("dcweiwan_buff").includes(target)) {
              return true;
            }
          }
        }
      },
      debuff: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u672C\u56DE\u5408\u4E0D\u80FD\u5BF9$\u4F7F\u7528\u724C" },
        mod: {
          playerEnabled(card, player, target) {
            if (player.getStorage("dcweiwan_debuff").includes(target)) {
              return false;
            }
          }
        }
      }
    }
  },
  //董昭
  dcyijia: {
    audio: 2,
    trigger: { global: "damageEnd" },
    filter(event, player) {
      if (!event.player.isIn()) {
        return false;
      }
      if (get.distance(player, event.player) > 1) {
        return false;
      }
      return player.canMoveCard(
        null,
        true,
        game.filterPlayer((i) => i != event.player),
        event.player,
        "canReplace"
      );
    },
    check(event, player) {
      return player.canMoveCard(
        true,
        true,
        game.filterPlayer((i) => i != event.player),
        event.player,
        "canReplace"
      );
    },
    prompt2(event, player) {
      return `\u5C06\u573A\u4E0A\u4E00\u5F20\u88C5\u5907\u724C\u79FB\u52A8\u81F3${get.translation(event.player)}\u7684\u88C5\u5907\u533A\u5185\uFF08\u66FF\u6362\u539F\u88C5\u5907\uFF09\u3002\u7136\u540E\u82E5\u5176\u56E0\u6B64\u8131\u79BB\u4E86\u4E00\u540D\u89D2\u8272\u7684\u653B\u51FB\u8303\u56F4\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002`;
    },
    logTarget: "player",
    line: false,
    async content(event, trigger, player) {
      const target = trigger.player;
      const inRangeList = game.filterPlayer((current) => current.inRange(target));
      await player.moveCard(
        true,
        game.filterPlayer((i) => i != target),
        target,
        "canReplace"
      ).set("nojudge", true);
      const leaveSomeone = inRangeList.some((current) => !current.inRange(target));
      if (leaveSomeone) {
        player.draw();
      }
    },
    ai: {
      maixie: true,
      expose: 0.2,
      threaten: 3.3
    }
  },
  dcdingji: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    direct: true,
    async content(event, trigger, player) {
      let result;
      result = await player.chooseTarget(get.prompt2("dcdingji")).set("ai", (target2) => {
        let att = get.attitude(get.player(), target2) / 2;
        const delta2 = 5 - target2.countCards("h");
        let fix = 1;
        const hs2 = target2.getCards("h");
        outer: for (let i = 0; i < hs2.length - 1; i++) {
          const name1 = get.name(hs2[i]);
          for (let j = i + 1; j < hs2.length; j++) {
            const name2 = get.name(hs2[j]);
            if (name1 == name2) {
              fix = 0.5;
              break outer;
            }
          }
        }
        if (delta2 > 0) {
          if (target2.hasSkillTag("nogain")) {
            att /= 3;
          }
          return Math.sqrt(delta2) * att * fix;
        }
        if (delta2 > -2 && att > 0) {
          return fix == 0.5 ? 0.1 : -1;
        }
        return -Math.sqrt(-delta2) * att / 2;
      }).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      player.logSkill("dcdingji", target);
      if (target != player) {
        player.addExpose(0.3);
      }
      const delta = 5 - target.countCards("h");
      if (delta != 0) {
        await target[delta > 0 ? "draw" : "chooseToDiscard"](Math.abs(delta), true, "allowChooseAll");
      }
      await target.showHandcards();
      const hs = target.getCards("h");
      let hasSame = false;
      outer: for (let i = 0; i < hs.length - 1; i++) {
        const name1 = get.name(hs[i]);
        for (let j = i + 1; j < hs.length; j++) {
          const name2 = get.name(hs[j]);
          if (name1 == name2) {
            hasSame = true;
            break outer;
          }
        }
      }
      await game.delayex();
      if (hasSame) {
        return;
      }
      const list = get.inpileVCardList((info) => {
        if (!["basic", "trick"].includes(info[0])) {
          return false;
        }
        if (!target.hasUseTarget(new lib.element.VCard({ name: info[2], nature: info[3], isCard: true }))) {
          return false;
        }
        return hs.some((card) => {
          return get.name(card) == info[2] && get.is.sameNature([card, info[3]], true);
        });
      });
      if (!list.length) {
        return;
      }
      result = await target.chooseButton(["\u662F\u5426\u89C6\u4E3A\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u724C\uFF1F", [list, "vcard"]]).set("ai", (button) => {
        return get.player().getUseValue({ name: button.link[2] });
      }).forResult();
      if (result.bool) {
        target.chooseUseTarget(
          new lib.element.VCard({
            name: result.links[0][2],
            nature: result.links[0][3],
            isCard: true
          }),
          true,
          false
        );
      }
    }
  },
  //蒯祺
  dcliangxiu: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.hasCard((card) => {
        const type = get.type2(card, player);
        return player.hasCard((cardx) => {
          if (card == cardx) {
            return false;
          }
          return get.type2(cardx, player) != type;
        }, "he");
      }, "he");
    },
    filterCard(card, player) {
      if (!ui.selected.cards.length) {
        return true;
      }
      return get.type2(ui.selected.cards[0], player) != get.type2(card, player);
    },
    selectCard: 2,
    check(card) {
      const player = get.player();
      const bannedTypes = [];
      bannedTypes.addArray(player.getStorage("dcliangxiu"));
      if (!ui.selected.cards.length) {
        let val = get.value(card);
        if (val > 5.5) {
          return 0;
        }
        if (bannedTypes.includes(get.type2(card, player))) {
          return 7.5 - val;
        }
        return 5.5 - val;
      }
      bannedTypes.addArray(ui.selected.cards.map((card2) => get.type2(card2, player)));
      bannedTypes.add(get.type2(card, player));
      const filter = (card2) => !bannedTypes.includes(get.type2(card2, player));
      if (!get.cardPile(filter)) {
        return 0;
      }
      return 6 - get.value(card);
    },
    position: "he",
    complexCard: true,
    onremove: true,
    async content(event, trigger, player) {
      let cards = [];
      const bannedTypes = [];
      bannedTypes.addArray(event.cards.map((card) => get.type2(card, player)));
      bannedTypes.addArray(player.getStorage("dcliangxiu"));
      const filter = (card) => !bannedTypes.includes(get.type2(card, player));
      const piles = ["cardPile", "discardPile"];
      for (const pile of piles) {
        for (let i = 0; i < ui[pile].childNodes.length; i++) {
          const card = ui[pile].childNodes[i];
          if (filter(card)) {
            cards.add(card);
            if (cards.length >= 2) {
              break;
            }
          }
        }
        if (cards.length >= 2) {
          break;
        }
      }
      if (!cards.length) {
        player.chat("\u6CA1\u724C\u4E86\u2026");
        game.log("\u4F46\u662F\u54EA\u91CC\u90FD\u627E\u4E0D\u5230\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u724C\uFF01");
        return;
      }
      player.markAuto("dcliangxiu", cards.map((card) => get.type2(card, false)).toUniqued());
      player.when({ global: "phaseChange" }).step(async () => {
        player.unmarkSkill("dcliangxiu");
      });
      if (_status.connectMode) {
        game.broadcastAll(() => _status.noclearcountdown = true);
      }
      let given_map = {};
      while (cards.length) {
        let result;
        if (cards.length == 1) {
          result = { bool: true, links: cards.slice() };
        } else {
          result = await player.chooseCardButton("\u826F\u79C0\uFF1A\u8BF7\u9009\u62E9\u8981\u5206\u914D\u7684\u724C", cards, [1, cards.length], true).set("ai", (button) => {
            if (!ui.selected.buttons.length) {
              return get.buttonValue(button);
            }
            return 0;
          }).forResult();
        }
        const gives = result.links;
        const result2 = await player.chooseTarget("\u9009\u62E9\u83B7\u5F97" + get.translation(gives) + "\u7684\u89D2\u8272", cards.length == 1).set("ai", (target) => {
          return get.attitude(get.event().player, target) * get.sgn(get.sgn(get.event().goon) + 0.5);
        }).set(
          "goon",
          gives.reduce((sum, card) => sum + get.value(card), 0)
        ).forResult();
        if (result2.bool) {
          cards.removeArray(gives);
          const id = result2.targets[0].playerid;
          if (!given_map[id]) {
            given_map[id] = [];
          }
          given_map[id].addArray(gives);
        }
      }
      if (_status.connectMode) {
        game.broadcastAll(() => delete _status.noclearcountdown);
      }
      let list = [];
      for (const i in given_map) {
        const source = (_status.connectMode ? lib.playerOL : game.playerMap)[i];
        player.line(source, "green");
        game.log(source, "\u83B7\u5F97\u4E86", given_map[i]);
        list.push([source, given_map[i]]);
      }
      await game.loseAsync({
        gain_list: list,
        giver: player,
        animate: "gain2"
      }).setContent("gaincardMultiple");
      game.delayx();
    },
    intro: {
      content: "\u5DF2\u56E0\u6B64\u6280\u80FD\u83B7\u5F97\u8FC7$\u724C",
      onunmark: true
    },
    ai: {
      order: 2,
      result: { player: 1 }
    }
  },
  dcxunjie: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      if (["handcard", "hp"].every((i) => player.isTempBanned(`dcxunjie_${i}`))) {
        return false;
      }
      return player.hasHistory("gain", (evt) => {
        return !evt.getParent("phaseDraw", true);
      });
    },
    direct: true,
    async content(event, trigger, player) {
      const choices = [];
      const choiceList = ["\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u624B\u724C\u6570\u6478\u6216\u5F03\u7F6E\u81F3\u4E0E\u5176\u4F53\u529B\u503C\u76F8\u540C", "\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u4F53\u529B\u56DE\u590D\u6216\u5931\u53BB\u81F3\u4E0E\u5176\u624B\u724C\u6570\u76F8\u540C"];
      if (!player.isTempBanned("dcxunjie_handcard")) {
        choices.push("\u9009\u9879\u4E00");
      } else {
        choiceList[0] = '<span style="opacity:0.5">' + choiceList[0] + "\uFF08\u5DF2\u88AB\u9009\u62E9\u8FC7\uFF09</span>";
      }
      if (!player.isTempBanned("dcxunjie_hp")) {
        choices.push("\u9009\u9879\u4E8C");
      } else {
        choiceList[1] = '<span style="opacity:0.5">' + choiceList[1] + "\uFF08\u5DF2\u88AB\u9009\u62E9\u8FC7\uFF09</span>";
      }
      let result;
      if (_status.connectMode) {
        game.broadcastAll(() => {
          _status.noclearcountdown = true;
        });
      }
      if (choices.length == 1) {
        result = { control: choices[0] };
      } else {
        result = await player.chooseControl(choices, "cancel2").set("choiceList", choiceList).set("prompt", get.prompt("dcxunjie")).set("ai", () => {
          return get.event().choice;
        }).set(
          "choice",
          (() => {
            const getValue = (index2, target2) => {
              let att = get.attitude(player, target2);
              att = Math.sign(att) * Math.sqrt(Math.abs(att));
              let delt2 = target2.getHp(true) - target2.countCards("h");
              if (index2 == 1 && delt2 < 0) {
                delt2 = 0;
              }
              return (1 - 3 * index2) * att * delt2;
            };
            const list = game.filterPlayer().map((current) => {
              const val0 = getValue(0, current), val1 = getValue(1, current);
              return [val0, val1, Math.max(val0, val1)];
            }).sort((a, b) => {
              return b[2] - a[2];
            });
            const toChoose = list[0];
            if (toChoose[2] <= 0) {
              return "cancel2";
            }
            return toChoose[0] > toChoose[1] ? 0 : 1;
          })()
        ).forResult();
      }
      if (result.control == "cancel2") {
        if (_status.connectMode) {
          game.broadcastAll(() => {
            delete _status.noclearcountdown;
            game.stopCountChoose();
          });
        }
        return;
      }
      let prompt = "";
      const choice = result.control, index = choice == "\u9009\u9879\u4E00" ? 0 : 1;
      if (choices.length == 1) {
        prompt = `###${get.prompt("dcxunjie")}###<div class="text center">${choiceList[index]}</div>`;
      } else {
        prompt = `###\u6B89\u8282\uFF1A\u8BF7\u9009\u62E9\u4E00\u540D\u89D2\u8272###<div class="text center">${choiceList[index].replace("\u4E00\u540D", "\u8BE5")}</div>`;
      }
      result = await player.chooseTarget(prompt).set("ai", (target2) => {
        const player2 = get.player(), index2 = get.event().index;
        let att = get.attitude(player2, target2);
        att = Math.sign(att) * Math.sqrt(Math.abs(att));
        let delt2 = target2.getHp(true) - target2.countCards("h");
        if (index2 == 1 && delt2 < 0) {
          delt2 = 0;
        }
        return (1 - 2 * index2) * att * delt2;
      }).set("index", index).forResult();
      if (_status.connectMode) {
        game.broadcastAll(() => {
          delete _status.noclearcountdown;
          game.stopCountChoose();
        });
      }
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      player.logSkill("dcxunjie", target);
      player.tempBanSkill(`dcxunjie_${index == 0 ? "handcard" : "hp"}`, "roundStart", false);
      const delt = (target.getHp(true) - target.countCards("h")) * (1 - 2 * index);
      if (delt == 0) {
        return;
      } else if (index == 0) {
        target[delt > 0 ? "draw" : "chooseToDiscard"](Math.abs(delt), true, "allowChooseAll");
      } else {
        target[delt > 0 ? "recover" : "loseHp"](Math.abs(delt));
      }
    }
  },
  //乐蔡邕
  dcjiaowei: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    group: "dcjiaowei_prevent",
    async content(event, trigger, player) {
      const cards = player.getCards("h");
      player.addGaintag(cards, "dcjiaowei_tag");
    },
    mod: {
      ignoredHandcard(card, player) {
        if (card.hasGaintag("dcjiaowei_tag")) {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name == "phaseDiscard" && card.hasGaintag("dcjiaowei_tag")) {
          return false;
        }
      }
    },
    subSkill: {
      prevent: {
        audio: "dcjiaowei",
        trigger: {
          player: "loseAfter",
          global: ["loseAsyncAfter", "addJudgeAfter", "equipAfter", "gainAfter", "addToExpansionAfter"]
        },
        filter(event, player) {
          var _a, _b, _c;
          if (player.hasSkill("dcjiaowei_effect")) {
            return false;
          }
          if (!((_c = (_b = (_a = event.getl) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.hs) == null ? void 0 : _c.length)) {
            return false;
          }
          if (event.name === "lose") {
            return Object.values(event.gaintag_map).flat().includes("dcjiaowei_tag");
          }
          return player.hasHistory("lose", (evt) => {
            if (event !== evt.getParent()) {
              return false;
            }
            return Object.values(evt.gaintag_map).flat().includes("dcjiaowei_tag");
          });
        },
        forced: true,
        async content(event, trigger, player) {
          player.addTempSkill("dcjiaowei_effect");
        }
      },
      effect: {
        audio: "dcjiaowei",
        trigger: { player: "damageBegin4" },
        forced: true,
        async content(event, trigger, player) {
          player.removeSkill(event.name);
          trigger.cancel();
        },
        mark: true,
        intro: { content: "\u9632\u6B62\u672C\u56DE\u5408\u4E0B\u6B21\u53D7\u5230\u7684\u4F24\u5BB3" }
      }
    }
  },
  dcfeibai: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    locked: false,
    prompt(event, player) {
      const history = player.getHistory("useCard");
      const ind = history.indexOf(event) - 1, evt = history[ind];
      const len = get.cardNameLength(event.card) + (evt ? get.cardNameLength(evt.card) : 0);
      return `${get.prompt("dcfeibai")}\uFF08\u5B57\u6570\u4E4B\u548C\u4E3A${len}\uFF09`;
    },
    async content(event, trigger, player) {
      var _a;
      const history = player.getHistory("useCard");
      const ind = history.indexOf(trigger) - 1, evt = history[ind], cards = [];
      const len = get.cardNameLength(trigger.card) + (evt ? get.cardNameLength(evt.card) : 0);
      while (cards.length < 2) {
        const card = get.cardPile((cardx) => get.cardNameLength(cardx, false) === len && !cards.includes(cardx));
        if (!card) {
          break;
        }
        cards.add(card);
      }
      if (cards.length) {
        const result = await player.chooseCardButton(`\u98DE\u767D\uFF1A\u83B7\u5F97\u4E00\u5F20\u724C`, cards, true).set("ai", (button) => get.value(button.link, player)).forResult();
        if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
          await player.gain(result.links, "gain");
        }
      } else {
        await player.draw(2).gaintag.add("dcjiaowei_tag");
        player.tempBanSkill(event.name);
      }
    },
    mod: {
      aiOrder(player, card, num) {
        const evt = player.getLastUsed();
        const len = get.cardNameLength(card) + (evt ? get.cardNameLength(evt.card) : 0);
        const cardx = get.cardPile((card2) => get.cardNameLength(card2, false) === len);
        if (cardx) {
          return num + 8 + (len == 2 || len == 4 ? 2 : 0);
        }
      }
    }
  },
  //庞山民
  dccaisi: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      return get.type(event.card) === "basic" && _status.currentPhase;
    },
    prompt2(event, player) {
      const num = Math.pow(2, player.countMark("dccaisi_more"));
      return `\u4ECE${player == _status.currentPhase ? "" : "\u5F03"}\u724C\u5806\u4E2D\u968F\u673A\u83B7\u5F97${get.cnNumber(num)}\u5F20\u975E\u57FA\u672C\u724C`;
    },
    async content(event, trigger, player) {
      const position = player == _status.currentPhase ? "cardPile2" : "discardPile";
      let cards = [], num = Math.pow(2, player.countMark("dccaisi_more"));
      while (num > 0) {
        num--;
        let card = get[position]((card2) => get.type(card2) != "basic" && !cards.includes(card2), "random");
        if (card) {
          cards.add(card);
        } else {
          break;
        }
      }
      if (cards.length) {
        await player.gain(cards, "gain2");
      } else {
        player.chat("\u6CA1\u6709\u975E\u57FA\u672C\u724C\u2026");
        game.log(`\u4F46\u662F${position == "discardPile" ? "\u5F03" : ""}\u724C\u5806\u91CC\u6CA1\u6709\u975E\u57FA\u672C\u724C\uFF01`);
      }
      const sum = player.getHistory("useSkill", (evt) => evt.skill == "dccaisi").length;
      if (sum <= player.maxHp) {
        player.addTempSkill("dccaisi_more");
        player.setStorage("dccaisi_more", player.getStorage("dccaisi_more", 0) + 1);
      } else {
        player.tempBanSkill("dccaisi");
      }
    },
    subSkill: { more: { charlotte: true, onremove: true } }
  },
  dczhuoli: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    forced: true,
    filter(event, player) {
      return player.getHistory("useCard").length > player.getHp() || player.getHistory("gain").reduce((sum, evt) => sum + evt.cards.length, 0) > player.getHp();
    },
    async content(event, trigger, player) {
      if (player.maxHp < game.countPlayer2()) {
        await player.gainMaxHp();
      }
      await player.recover();
    }
  },
  //魏贾充
  dcbeini: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterCard(card, player) {
      const delt = player.countCards("h") - player.maxHp;
      return delt > 0;
    },
    selectCard() {
      const player = get.player();
      const delt = player.countCards("h") - player.maxHp;
      return delt > 0 ? delt : -1;
    },
    promptfunc: () => {
      const player = get.player();
      const delt = player.countCards("h") - player.maxHp;
      let str = "";
      if (delt > 0) {
        str += `\u5F03\u7F6E${get.cnNumber(delt)}\u5F20\u724C`;
      } else if (delt == 0) {
        str += `\u70B9\u51FB\u201C\u786E\u5B9A\u201D`;
      } else {
        str += `\u6478${get.cnNumber(-delt)}\u5F20\u724C`;
      }
      return `${str}\uFF0C\u7136\u540E\u9009\u62E9\u4E24\u540D\u89D2\u8272\uFF0C\u524D\u8005\u89C6\u4E3A\u5BF9\u540E\u8005\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u4E14\u8FD9\u4E24\u8005\u7684\u975E\u9501\u5B9A\u6280\u5931\u6548\u3002`;
    },
    allowChooseAll: true,
    async content(event, trigger, player) {
      if (player.countCards("h") < player.maxHp) {
        await player.drawTo(player.maxHp);
      }
      if (game.countPlayer() < 2) {
        return;
      }
      var result = await player.chooseTarget("\u6096\u9006\uFF1A\u8BF7\u9009\u62E9\u4E24\u540D\u89D2\u8272", "\u524D\u8005\u89C6\u4E3A\u5BF9\u540E\u8005\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u4E14\u8FD9\u4E24\u540D\u89D2\u8272\u7684\u975E\u9501\u5B9A\u6280\u5931\u6548\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002", true, 2, (card, player2, target2) => {
        var sha2 = new lib.element.VCard({ name: "sha", isCard: true });
        if (ui.selected.targets.length) {
          var targetx = ui.selected.targets[0];
          return targetx.canUse(sha2, target2, false);
        }
        return lib.filter.cardEnabled(sha2, target2);
      }).set("targetprompt", ["\u6253\u4EBA", "\u88AB\u6253"]).set("multitarget", true).set("ai", (target2) => {
        var aiTargets = get.event().aiTargets;
        if (aiTargets) {
          return aiTargets[ui.selected.targets.length] == target2 ? 10 : 0;
        }
        return 0;
      }).set(
        "aiTargets",
        (() => {
          var targets = [], eff = 0;
          var sha2 = new lib.element.VCard({ name: "sha", isCard: true });
          for (var user2 of game.filterPlayer()) {
            for (var target2 of game.filterPlayer()) {
              if (user2 == target2) {
                continue;
              }
              var targetsx = [user2, target2];
              targetsx.forEach((i) => i.addSkill("dcbeini_fengyin2"));
              var effx = get.effect(target2, sha2, user2, player);
              targetsx.forEach((i) => i.removeSkill("dcbeini_fengyin2"));
              if (user2 == player) {
                effx += 1;
              }
              if (get.attitude(player, user2) > 0) {
                effx -= 0.1;
              }
              if (effx > eff) {
                eff = effx;
                targets = targetsx;
              }
            }
          }
          if (targets.length) {
            return targets;
          }
          return null;
        })()
      ).forResult();
      if (result.bool) {
        var user = result.targets[0], target = result.targets[1];
        result.targets.forEach((i) => i.addTempSkill("dcbeini_fengyin"));
        var sha = new lib.element.VCard({ name: "sha", isCard: true });
        if (user.canUse(sha, target, false)) {
          user.useCard(sha, target, false, "noai");
        }
      }
    },
    ai: {
      order: 0.1,
      result: {
        player(player) {
          if (player.countCards("h") - player.maxHp >= 3) {
            return 1;
          }
          return game.hasPlayer((current) => get.attitude(player, current) <= 0) ? 1 : 0;
        }
      }
    },
    subSkill: {
      fengyin: {
        inherit: "fengyin"
      },
      fengyin2: {
        inherit: "fengyin"
      }
    }
  },
  dcshizong: {
    audio: 2,
    enable: "chooseToUse",
    hiddenCard(player, name) {
      if (get.type(name) != "basic") {
        return false;
      }
      return player.countCards("he") >= player.countMark("dcshizong_used") + 1;
    },
    filter(event, player) {
      if (event.type == "wuxie" || event.dcshizong) {
        return false;
      }
      if (player.countCards("he") < player.countMark("dcshizong_used") + 1) {
        return false;
      }
      return get.inpileVCardList((info) => {
        return info[0] == "basic";
      }).some((info) => event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event));
    },
    chooseButton: {
      dialog(event, player) {
        const vcards = get.inpileVCardList((info) => {
          if (info[0] != "basic") {
            return false;
          }
          const card = { name: info[2], nature: info[3], isCard: true };
          return event.filterCard(card, player, event);
        });
        return ui.create.dialog("\u6043\u7EB5", [vcards, "vcard"], "hidden");
      },
      check(button) {
        if (get.event().getParent().type != "phase") {
          return 1;
        }
        const player = get.player();
        const card = { name: button.link[2], nature: button.link[3] };
        if (game.hasPlayer((current) => {
          return player.canUse(card, current) && get.effect(current, card, player, player) > 0;
        })) {
          switch (button.link[2]) {
            case "tao":
              return 5;
            case "jiu":
              return 3.01;
            case "sha":
              if (button.link[3] == "fire") {
                return 2.95;
              } else if (button.link[3] == "thunder") {
                return 2.92;
              } else {
                return 2.9;
              }
          }
        }
        return 0;
      },
      backup(links, player) {
        return {
          filterCard: true,
          filterTarget: lib.filter.notMe,
          selectTarget: 1,
          selectCard: () => get.player().countMark("dcshizong_used") + 1,
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            suit: "none",
            number: null,
            isCard: true
          },
          position: "he",
          popname: true,
          ignoreMod: true,
          ai1(card) {
            return 1 / (1.1 + Math.max(-1, get.value(card)));
          },
          ai2(target) {
            return get.attitude(get.player(), target);
          },
          async precontent(event, trigger, player2) {
            const target = event.result.targets[0];
            player2.addTempSkill("dcshizong_used");
            player2.addMark("dcshizong_used", 1, false);
            player2.logSkill("dcshizong", target);
            await player2.give(event.result.cards.slice(), target);
            const viewAs = new lib.element.VCard({
              name: event.result.card.name,
              nature: event.result.card.nature,
              isCard: true
            });
            let result = await target.chooseCard("\u6043\u7EB5\uFF1A\u662F\u5426\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u5E95\uFF1F", `\u82E5\u5982\u6B64\u505A\uFF0C${get.translation(player2)}\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20${get.translation(viewAs.nature)}\u3010${get.translation(viewAs.name)}\u3011`, "he").set("ai", (card) => {
              if (get.event().goon) {
                return 7 - get.value(card);
              }
              return 0;
            }).set("goon", get.attitude(target, player2) * (player2.getUseValue(viewAs) || 1) >= 1).forResult();
            if (result == null ? void 0 : result.bool) {
              const card = result.cards[0];
              await game.delayex();
              const next = target.loseToDiscardpile(card, ui.cardPile);
              next.log = false;
              if (get.position(card) == "e") {
                game.log(target, "\u5C06", card, "\u7F6E\u4E8E\u4E86\u724C\u5806\u5E95");
              } else {
                next.blank = true;
                game.log(target, "\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u4E86\u724C\u5806\u5E95");
              }
              await next;
              game.broadcastAll((viewAs2) => {
                lib.skill.dcshizong_backup2.viewAs = viewAs2;
              }, lib.skill.dcshizong_backup.viewAs);
              const evt2 = event.getParent();
              evt2.set("_backupevent", "dcshizong_backup2");
              evt2.set("openskilldialog", `\u8BF7\u9009\u62E9${get.translation(viewAs.nature)}${get.translation(viewAs.name)}\u7684\u76EE\u6807`);
              evt2.backup("dcshizong_backup2");
              evt2.set("norestore", true);
              evt2.set("custom", {
                add: {},
                replace: { window() {
                } }
              });
              evt2.goto(0);
              if (target != _status.currentPhase) {
                player2.tempBanSkill("dcshizong");
              }
            } else {
              target.chat("\u4E0D\u653E\uFF01");
              game.log(target, "\u9009\u62E9\u4E0D\u5C06\u724C\u7F6E\u4E8E\u724C\u5806\u5E95");
              var evt = event.getParent();
              evt.set("dcshizong", true);
              evt.goto(0);
              player2.tempBanSkill("dcshizong");
            }
            await game.delayx();
          },
          ai: { order: 10 }
        };
      },
      prompt(links, player) {
        return `###\u6043\u7EB5\uFF1A\u9009\u62E9\u8981\u4EA4\u51FA\u7684\u724C\u548C\u76EE\u6807\u89D2\u8272###\u5C06${get.cnNumber(player.countMark("dcshizong_used") + 1)}\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u5176\u53EF\u4EE5\u9009\u62E9\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u5E95\uFF0C\u89C6\u4E3A\u4F60\u4F7F\u7528\u4E00\u5F20${get.translation(links[0][3] || "")}${get.translation(links[0][2])}\u3002`;
      }
    },
    ai: {
      order() {
        const player = get.player(), event = get.event();
        if (event.filterCard({ name: "jiu" }, player, event) && get.effect(player, { name: "jiu" }) > 0) {
          return get.order({ name: "jiu" }) + 0.1;
        }
        return get.order({ name: "sha" }) + 0.1;
      },
      respondSha: true,
      fireAttack: true,
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        if (arg === "respond" || tag == "fireAttack") {
          return true;
        }
        if (player.countCards("he") < player.countMark("dcshizong_used") + 1) {
          return false;
        }
        if (tag == "respondSha") {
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
    subSkill: {
      backup: {},
      backup2: {
        filterCard: () => false,
        selectCard: -1,
        log: false
      },
      used: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u672C\u56DE\u5408\u5DF2\u53D1\u52A8#\u6B21\u3010\u6043\u7EB5\u3011" }
      }
    }
  },
  //张曼成
  dclvecheng: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const { target } = event;
      player.addTempSkill("dclvecheng_xiongluan");
      player.markAuto("dclvecheng_xiongluan", [target]);
      var cards = player.getCards("h", "sha");
      if (cards.length) {
        player.addGaintag(cards, "dclvecheng_xiongluan");
      }
    },
    ai: {
      threaten: 3.1,
      order: 3.5,
      expose: 0.2,
      result: {
        target(player, target) {
          if (player.getStorage("dclvecheng_xiongluan").includes(target)) {
            return 0;
          }
          if (target.hasSkillTag(
            "freeShan",
            false,
            {
              player,
              type: "use"
            },
            true
          )) {
            return -0.6;
          }
          var hs = player.countCards("h", (card) => {
            if (!player.canUse(card, target)) {
              return false;
            }
            return get.name(card) == "sha" && get.effect(target, card, player, player) > 0;
          });
          var ts = target.hp;
          if (hs >= ts && ts > 1) {
            return -2;
          }
          return -1;
        }
      }
    },
    subSkill: {
      xiongluan: {
        trigger: { player: ["phaseEnd", "useCard1"] },
        charlotte: true,
        forced: true,
        popup: false,
        onremove(player, skill) {
          player.removeGaintag(skill);
          delete player.storage[skill];
        },
        filter(event, player) {
          var _a;
          if (event.name == "useCard") {
            if (event.addCount === false || !((_a = event.targets) == null ? void 0 : _a.some((target) => player.getStorage("dclvecheng_xiongluan").includes(target)))) {
              return false;
            }
            return player.hasHistory("lose", (evt) => {
              const evtx = evt.relatedEvent || evt.getParent();
              if (evtx != event) {
                return false;
              }
              return Object.values(evt.gaintag_map).flat().includes("dclvecheng_xiongluan");
            });
          }
          return player.getStorage("dclvecheng_xiongluan").some((i) => i.isIn());
        },
        async content(event, trigger, player) {
          if (trigger.name == "useCard") {
            trigger.addCount = false;
            const stat = player.getStat().card, name = trigger.card.name;
            if (typeof stat[name] == "number") {
              stat[name]--;
            }
            return;
          }
          const targets = player.getStorage(event.name).slice().sortBySeat();
          if (!targets.length) {
            return;
          }
          while (targets.length && player.isIn()) {
            const target = targets.shift();
            await target.showHandcards();
            let cards = target.getCards("h", (card) => {
              return get.name(card) === "sha" && target.canUse(card, player, false);
            });
            if (!cards.length) {
              continue;
            }
            let forced = false;
            while (cards.length && player.isIn()) {
              const prompt2 = forced ? `\u63A0\u57CE\uFF1A\u9009\u62E9\u5BF9${get.translation(player)}\u4F7F\u7528\u7684\u3010\u6740\u3011` : `\u63A0\u57CE\uFF1A\u662F\u5426\u4F9D\u6B21\u5BF9${get.translation(player)}\u4F7F\u7528\u6240\u6709\u7684\u3010\u6740\u3011\uFF1F`;
              const result = await target.chooseToUse(
                forced,
                function(card, player2, event2) {
                  if (get.itemtype(card) != "card" || get.name(card) != "sha") {
                    return false;
                  }
                  return lib.filter.filterCard.apply(this, arguments);
                },
                prompt2
              ).set("targetRequired", true).set("complexTarget", true).set("complexSelect", true).set("filterTarget", function(card, player2, target2) {
                if (target2 != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
                  return false;
                }
                return lib.filter.targetEnabled.apply(this, arguments);
              }).set("sourcex", player).forResult();
              if (result.bool) {
                cards = target.getCards("h", (card) => {
                  return get.name(card) === "sha" && target.canUse(card, player, false);
                });
                forced = true;
              } else {
                break;
              }
            }
          }
        },
        intro: { content: "\u5BF9$\u4F7F\u7528\u201C\u63A0\u57CE\u201D\u3010\u6740\u3011\u65E0\u4EFB\u4F55\u6B21\u6570\u9650\u5236" },
        mod: {
          cardUsableTarget(card, player, target) {
            if (!card.cards || card.cards.length != 1) {
              return;
            }
            if (card.name == "sha" && card.cards[0].hasGaintag("dclvecheng_xiongluan") && player.getStorage("dclvecheng_xiongluan").includes(target)) {
              return true;
            }
          }
        }
      }
    }
  },
  dczhongji: {
    audio: 2,
    trigger: { player: "useCard" },
    filter(event, player) {
      if (player.countCards("h") >= player.maxHp) {
        return false;
      }
      var suit = get.suit(event.card);
      return !lib.suit.includes(suit) || !player.countCards("h", { suit });
    },
    check(event, player) {
      var num = Math.min(20, player.maxHp - player.countCards("h"));
      if (num <= 0) {
        return false;
      }
      var numx = player.getHistory("useSkill", (evt) => {
        return evt.skill == "dczhongji";
      }).length + 1;
      if (numx > num) {
        return false;
      }
      if (_status.currentPhase != player) {
        return true;
      }
      if (player.hasCard((card) => {
        var suit = get.suit(card);
        return player.hasValueTarget(card) && !player.hasCard((cardx) => {
          return cardx != card && get.suit(cardx) == suit;
        });
      })) {
        return false;
      }
      return true;
    },
    prompt2(event, player) {
      var num = Math.min(20, player.maxHp - player.countCards("h"));
      var str = num > 0 ? "\u6478" + get.cnNumber(num) + "\u5F20\u724C\uFF0C\u7136\u540E" : "";
      return str + "\u5F03\u7F6E" + get.cnNumber(
        1 + player.getHistory("useSkill", (evt) => {
          return evt.skill == "dczhongji";
        }).length
      ) + "\u5F20\u724C";
    },
    async content(event, trigger, player) {
      const drawNum = Math.min(20, player.maxHp - player.countCards("h"));
      if (drawNum > 0) {
        await player.draw({
          num: drawNum
        });
      }
      const discardNum = player.getHistory("useSkill", (evt) => evt.skill == "dczhongji").length;
      await player.chooseToDiscard({
        prompt: "\u87BD\u96C6\uFF1A\u8BF7\u5F03\u7F6E" + get.cnNumber(discardNum) + "\u5F20\u724C",
        position: "he",
        forced: true,
        selectCard: discardNum,
        ai: get.unuseful
      });
    },
    ai: {
      threaten: 3.2
    }
  },
  //乐周妃
  dclingkong: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      return (event.name != "phase" || game.phaseNumber == 0) && player.countCards("h");
    },
    async content(event, trigger, player) {
      const cards = player.getCards("h");
      if (cards.length) {
        player.addGaintag(cards, "dclingkong_tag");
      }
    },
    mod: {
      ignoredHandcard(card, player) {
        if (card.hasGaintag("dclingkong_tag")) {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name == "phaseDiscard" && card.hasGaintag("dclingkong_tag")) {
          return false;
        }
      }
    },
    group: "dclingkong_marker",
    subSkill: {
      marker: {
        audio: "dclingkong",
        trigger: {
          player: "gainAfter",
          global: "loseAsyncAfter"
        },
        forced: true,
        filter: (event, player) => {
          var _a, _b;
          const phaseDraw = event.getParent("phaseDraw");
          if ((phaseDraw == null ? void 0 : phaseDraw.player) === player) {
            return false;
          }
          const history = player.getHistory("gain", (evt2) => {
            const phaseDraw2 = evt2.getParent("phaseDraw");
            return !phaseDraw2 || phaseDraw2.player !== player;
          });
          const evt = event.name == "loseAsync" ? (_a = event.childEvents) == null ? void 0 : _a.find((evtx) => evtx.name == "gain" && evtx.player == player) : event;
          if (history.indexOf(evt) !== 0) {
            return false;
          }
          const hs = player.getCards("h");
          if (!hs.length) {
            return false;
          }
          const cards = (_b = event.getg) == null ? void 0 : _b.call(event, player);
          return cards == null ? void 0 : cards.some((card) => hs.includes(card));
        },
        async content(event, trigger, player) {
          let hs = player.getCards("h"), cards = trigger.getg(player);
          cards = cards.filter((card) => hs.includes(card));
          if (cards.length) {
            player.addGaintag(cards, "dclingkong_tag");
          }
          await game.delayx();
        }
      }
    }
  },
  dcxianshu: {
    audio: 2,
    enable: "phaseUse",
    filter: (event, player) => {
      return game.hasPlayer((current) => current != player) && player.hasCard((card) => card.hasGaintag("dclingkong_tag"), "h");
    },
    filterCard: (card) => card.hasGaintag("dclingkong_tag"),
    filterTarget: lib.filter.notMe,
    discard: false,
    lose: false,
    delay: false,
    position: "h",
    check: (card) => {
      const player = _status.event.player, event = _status.event, color = get.color(card);
      if (color == "red") {
        return (event.getTempCache("dcxianshu", "red") || event.putTempCache(
          "dcxianshu",
          "red",
          game.hasPlayer((current) => {
            return current != player && current.hp <= player.hp && current.isDamaged() && get.recoverEffect(current, player, player) > 0;
          }).toString()
        )) == "true" ? 7 - get.value(card) : 0;
      } else if (color == "black") {
        return (event.getTempCache("dcxianshu", "black") || event.putTempCache(
          "dcxianshu",
          "black",
          game.hasPlayer((current) => {
            return current != player && current.hp >= player.hp && get.effect(current, { name: "losehp" }, player, player) > 0;
          }).toString()
        )) == "true" ? 7 - get.value(card) : 0;
      }
      return 6 - get.value(card);
    },
    async content(event, trigger, player) {
      const { cards, target } = event;
      await player.give(cards, target, true);
      const color = get.color(cards[0], player);
      if (target.isIn()) {
        const num = Math.min(Math.abs(target.getHp() - player.getHp()), 5);
        if (num > 0) {
          await player.draw({ num });
        }
      }
      if (color == "red") {
        if (target.getHp() <= player.getHp() && target.isDamaged()) {
          await target.recover();
        }
      } else if (color == "black") {
        if (target.getHp() >= player.getHp()) {
          await target.loseHp();
        }
      }
    },
    ai: {
      combo: "dclingkong",
      order: 10,
      result: {
        player(player, target) {
          if (!ui.selected.cards.length) {
            return 0;
          }
          let num = target.getHp() - player.getHp();
          const card = ui.selected.cards[0], color = get.color(card);
          if (color == "red" && target.getHp() <= player.getHp() && target.isDamaged()) {
            num++;
          } else if (color == "black" && target.getHp() >= player.getHp()) {
            num--;
          }
          return Math.min(Math.abs(num), 5) * 1.1;
        },
        target(player, target) {
          if (!ui.selected.cards.length) {
            return 0;
          }
          const card = ui.selected.cards[0], color = get.color(card), val = get.value(card, target);
          if (color == "red" && target.getHp() <= player.getHp() && target.isDamaged()) {
            return get.recoverEffect(target, player, target) + val / 1.4;
          } else if (color == "black" && target.getHp() >= player.getHp()) {
            return get.effect(target, { name: "losehp" }, player, target) + val / 1.4;
          }
          return val / 1.4;
        }
      }
    }
  },
  //吴班
  dcyouzhan: {
    audio: 2,
    trigger: { global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"] },
    forced: true,
    getIndex(event, player) {
      if (player != _status.currentPhase) {
        return false;
      }
      return game.filterPlayer((current) => {
        var _a;
        if (current == player) {
          return false;
        }
        const evt = event.getl(current);
        return (_a = evt == null ? void 0 : evt.cards2) == null ? void 0 : _a.length;
      }).sortBySeat();
    },
    logTarget: (event, player, triggername, target) => target,
    async content(event, trigger, player) {
      const target = event.targets[0];
      const next = player.draw();
      next.gaintag = [event.name];
      await next;
      player.addTempSkill(event.name + "_limit");
      target.addTempSkill(event.name + "_effect");
      target.addMark(event.name + "_effect", 1, false);
      target.addTempSkill(event.name + "_draw");
    },
    ai: {
      damageBonus: true,
      skillTagFilter(player, tag, arg) {
        if (!arg || !arg.target || !arg.target.hasSkill("dcyouzhan_effect")) {
          return false;
        }
      }
    },
    subSkill: {
      effect: {
        audio: "dcyouzhan",
        trigger: { player: "damageBegin3" },
        filter(event, player) {
          return player.hasMark("dcyouzhan_effect");
        },
        forced: true,
        charlotte: true,
        onremove: true,
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
          player.removeSkill(event.name);
        },
        mark: true,
        intro: { content: "\u672C\u56DE\u5408\u4E0B\u4E00\u6B21\u53D7\u5230\u7684\u4F24\u5BB3+#" },
        ai: {
          effect: {
            target(card, player, target) {
              if (get.tag(card, "damage")) {
                return 1 + 0.5 * target.countMark("dcyouzhan_effect");
              }
            }
          }
        }
      },
      draw: {
        trigger: { global: "phaseJieshuBegin" },
        forced: true,
        charlotte: true,
        filter(event, player) {
          return !player.getHistory("damage").length;
        },
        async content(event, trigger, player) {
          await player.draw({ num: Math.min(3, player.getHistory("lose").length) });
        }
      },
      limit: {
        charlotte: true,
        onremove(player) {
          player.removeGaintag("dcyouzhan");
        },
        mod: {
          ignoredHandcard(card, player) {
            if (card.hasGaintag("dcyouzhan")) {
              return true;
            }
          },
          cardDiscardable(card, player, name) {
            if (name == "phaseDiscard" && card.hasGaintag("dcyouzhan")) {
              return false;
            }
          }
        }
      }
    }
  },
  //乐蔡文姬
  dcshuangjia: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    async content(event, trigger, player) {
      const cards = player.getCards("h");
      player.addGaintag(cards, "dcshuangjia_tag");
    },
    mod: {
      ignoredHandcard(card, player) {
        if (card.hasGaintag("dcshuangjia_tag")) {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name == "phaseDiscard" && card.hasGaintag("dcshuangjia_tag")) {
          return false;
        }
      },
      globalTo(from, to, distance) {
        return distance + Math.min(
          5,
          to.countCards("h", (card) => card.hasGaintag("dcshuangjia_tag"))
        );
      }
    },
    mark: true,
    marktext: "\u7B33",
    intro: {
      name: "\u80E1\u7B33",
      content(storage, player) {
        const num = player.countCards("h", (card) => card.hasGaintag("dcshuangjia_tag"));
        return `\u5F53\u524D\u62E5\u6709${get.cnNumber(num)}\u5F20\u201C\u80E1\u7B33\u201D\u624B\u724C`;
      },
      markcount(storage, player, skill) {
        return player.countCards("h", (card) => card.hasGaintag("dcshuangjia_tag"));
      }
    }
  },
  dcbeifen: {
    audio: 2,
    trigger: {
      player: ["loseAfter"],
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    filter(event, player) {
      var _a;
      const evt = event.getl(player);
      if (!((_a = evt == null ? void 0 : evt.hs) == null ? void 0 : _a.length)) {
        return false;
      }
      if (event.name == "lose") {
        return Object.values(event.gaintag_map).flat().includes("dcshuangjia_tag");
      }
      return player.hasHistory("lose", (evt2) => {
        if (event != evt2.getParent()) {
          return false;
        }
        return Object.values(evt2.gaintag_map).flat().includes("dcshuangjia_tag");
      });
    },
    forced: true,
    async content(event, trigger, player) {
      const suits = new Set(lib.suit);
      for (const card of player.iterableGetCards("h", (card2) => card2.hasGaintag("dcshuangjia_tag"))) {
        suits.delete(get.suit(card));
      }
      const cards = [];
      for (const suit of suits) {
        const card = get.cardPile((cardx) => get.suit(cardx, false) == suit);
        if (card) {
          cards.push(card);
        }
      }
      if (cards.length) {
        await player.gain({
          cards,
          animate: "draw"
        });
      }
    },
    mod: {
      cardUsable(card, player) {
        var len = player.countCards("h");
        var cnt = player.countCards("h", (card2) => card2.hasGaintag("dcshuangjia_tag"));
        if (2 * cnt < len) {
          return Infinity;
        }
      },
      targetInRange(card, player) {
        var len = player.countCards("h");
        var cnt = player.countCards("h", (card2) => card2.hasGaintag("dcshuangjia_tag"));
        if (2 * cnt < len) {
          return true;
        }
      },
      aiOrder(player, card, num) {
        if (get.itemtype(card) == "card" && card.hasGaintag("dcshuangjia_tag")) {
          var suits = lib.suit.slice();
          player.countCards("h", (cardx) => {
            if (!cardx.hasGaintag("dcshuangjia_tag")) {
              return false;
            }
            if (card == cardx) {
              return false;
            }
            suits.remove(get.suit(cardx));
          });
          if (suits.length) {
            return num + suits.length * 2.5;
          }
        }
      }
    }
  },
  //孟优
  dcmanzhi: {
    audio: 2,
    trigger: { player: ["phaseZhunbeiBegin", "phaseJieshuBegin"] },
    filter(event, player) {
      if (event.name == "phaseJieshu") {
        var del = 0;
        game.getGlobalHistory("changeHp", (evt) => {
          if (evt.player != player) {
            return;
          }
          for (var phase of lib.phaseName) {
            var evtx = evt.getParent(phase);
            if (evtx && evtx.name == phase) {
              del += evt.changedHp;
              break;
            }
          }
        });
        if (del != 0) {
          return false;
        }
      }
      return game.hasPlayer((current) => {
        if (current == player) {
          return false;
        }
        return !player.hasSkill("dcmanzhi_1") && current.countCards("he") >= 1 || !player.hasSkill("dcmanzhi_2") && current.countCards("hej");
      });
    },
    async cost(event, trigger, player) {
      const result = await player.chooseButtonTarget({
        createDialog: [
          `###${get.prompt(event.skill)}###<div class='text center'>\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\u5E76\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u2026</div>`,
          [
            [
              ["give", "\u4EE4\u5176\u4EA4\u7ED9\u4F60\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5176\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011"],
              ["gain", "\u4F60\u83B7\u5F97\u5176\u533A\u57DF\u5185\u7684\u81F3\u591A\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9\u5176\u7B49\u91CF\u7684\u724C\u5E76\u6478\u4E00\u5F20\u724C"]
            ],
            "textbutton"
          ]
        ],
        filterButton(button) {
          const player2 = get.player();
          const trigger2 = get.event().getTrigger();
          const chosen = [player2.hasSkill("dcmanzhi_1"), player2.hasSkill("dcmanzhi_2")];
          if (button.link === "give") {
            return game.hasPlayer((current) => current != player2 && current.countCards("he") >= 2 && (!chosen[0] || trigger2.name == "phaseZhunbei"));
          }
          return game.hasPlayer((current) => current != player2 && current.hasCards("hej") && (!chosen[1] || trigger2.name == "phaseZhunbei"));
        },
        filterTarget(card, player2, target) {
          if (!ui.selected.buttons.length || player2 == target) {
            return false;
          }
          const trigger2 = get.event().getTrigger();
          const chosen = [player2.hasSkill("dcmanzhi_1"), player2.hasSkill("dcmanzhi_2")];
          const link = ui.selected.buttons[0].link;
          if (link === "give") {
            return target.countCards("he") >= 2 && (!chosen[0] || trigger2.name == "phaseZhunbei");
          }
          return target.hasCards("hej") && (!chosen[1] || trigger2.name == "phaseZhunbei");
        },
        ai1(button) {
          const player2 = get.player();
          const link = button.link;
          const trigger2 = get.event().getTrigger();
          if (link == "gain") {
            if (trigger2.name == "phaseZhunbei" && !player2.hasShan() && !game.hasPlayer((current) => current != player2 && current.countCards("he") >= 2 && get.attitude(player2, current) > 0)) {
              return 2.5;
            }
            return 1.5;
          } else {
            if (game.hasPlayer((current) => {
              const att = get.attitude(player2, current);
              return att > 0 && current.getUseValue({ name: "sha" }, false) > 5 && current.countCards("he") >= 4;
            })) {
              return 2;
            }
            if (player2.hasShan() || player2.getHp() >= 2) {
              return 1;
            }
            return 0;
          }
        },
        ai2(target) {
          const player2 = get.player();
          const trigger2 = get.event().getTrigger();
          const link = ui.selected.buttons[0].link;
          const att = get.attitude(player2, target);
          if (link == "give") {
            if (att > 0 && target.getUseValue({ name: "sha" }, false) > 5 && target.countCards("he") >= 4) {
              return 2;
            }
            if (att < 0 && (target.getUseValue({ name: "jiu" }, false) <= 5 || player2.getHp() >= 2)) {
              return 1;
            }
          }
          return 1 - att;
        }
      }).forResult();
      event.result = {
        bool: result.bool,
        targets: result.targets,
        cost_data: result.links
      };
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      if (event.cost_data[0] == "give") {
        player.addTempSkill("dcmanzhi_1");
        const num = Math.min(2, target.countCards("he"));
        if (!num) {
          return;
        }
        const result = await target.chooseToGive(player, "he", true, num, `\u86EE\u667A\uFF1A\u8BF7\u4EA4\u7ED9${get.translation(player)}${get.cnNumber(num)}\u5F20\u724C`).forResult();
        if (!(result == null ? void 0 : result.bool)) {
          return;
        }
        await target.chooseUseTarget("sha", true, "nodistance");
      } else {
        player.addTempSkill("dcmanzhi_2");
        let result = await player.gainPlayerCard(target, "hej", [1, 2], true).forResult();
        if (!(result == null ? void 0 : result.bool) || !target.isIn()) {
          return;
        }
        const num = result.cards.length;
        const hs = player.getCards("he");
        if (!hs.length) {
          return;
        }
        result = await player.chooseToGive(target, "he", true, num, `\u4EA4\u7ED9${get.translation(target)}${get.cnNumber(num)}\u5F20\u724C`).forResult();
        if (result == null ? void 0 : result.bool) {
          await player.draw();
        }
      }
    },
    subSkill: {
      1: { charlotte: true },
      2: { charlotte: true }
    }
  },
  //孙綝
  dczigu: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterCard: true,
    position: "he",
    selectCard: 1,
    check(card) {
      var player = _status.event.player;
      if (!player.hasSkill("dczuowei")) {
        return 6 - get.value(card);
      }
      if (player.countCards("h") == player.countCards("e") + 1 && !player.hasCard((card2) => player.hasValueTarget(card2), "h")) {
        if (get.position(card) == "e") {
          return 0;
        }
        return 8 - get.value(card);
      }
      return 6 - get.value(card);
    },
    async content(event, trigger, player) {
      let result;
      const targets = game.filterPlayer((current) => {
        return current.countGainableCards(player, "e");
      });
      if (targets.length == 0) {
        result = { bool: false };
      } else if (targets.length == 1) {
        result = { bool: true, targets };
      } else {
        result = await player.chooseTarget("\u81EA\u56FA\uFF1A\u83B7\u5F97\u4E00\u540D\u89D2\u8272\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u724C", true, (card, player2, target2) => {
          return target2.countGainableCards(player2, "e");
        }).set("ai", (target2) => {
          if (target2 == _status.event.player) {
            return 10;
          }
          if (get.attitude(_status.event.player, target2) < 0) {
            if (target2.hasCard((card) => {
              return get.value(card, player) >= 6;
            })) {
              return 12;
            }
            return 8;
          }
          return 0;
        }).forResult();
      }
      let target;
      if (result.bool) {
        target = result.targets[0];
        event.target = target;
        result = await player.gainPlayerCard("e", target, true).forResult();
      }
      if (!result.bool || target == player || !result.cards || !result.cards.some((i) => get.owner(i) == player)) {
        await player.draw();
      }
    },
    ai: {
      order(item, player) {
        if (!player.hasSkill("dczuowei")) {
          return 9;
        }
        if (player.countCards("h") == player.countCards("e") + 1 && !player.hasCard((card) => player.hasValueTarget(card), "h")) {
          return 9;
        }
        return 1;
      },
      result: {
        player: 1
      }
    }
  },
  dczuowei: {
    audio: 2,
    trigger: { player: "useCard" },
    frequent: true,
    filter(event, player) {
      if (_status.currentPhase != player) {
        return false;
      }
      if (!player.hasSkill("dczuowei_ban")) {
        return true;
      }
      return Math.sign(player.countCards("h") - Math.max(1, player.countCards("e"))) >= 0;
    },
    direct: true,
    locked: false,
    async content(event, trigger, player) {
      let result;
      const hs = player.countCards("h");
      const es = Math.max(1, player.countCards("e"));
      const sign = Math.sign(hs - es);
      if (sign > 0) {
        result = await player.chooseBool(get.prompt("dczuowei"), "\u4EE4" + get.translation(trigger.card) + "\u4E0D\u53EF\u88AB\u54CD\u5E94").set("frequentSkill", event.name).set("ai", () => 1).forResult();
      } else if (sign == 0) {
        result = await player.chooseTarget(get.prompt("dczuowei"), "\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3", lib.filter.notMe).set("ai", (target) => {
          return get.damageEffect(target, _status.event.player, _status.event.player);
        }).forResult();
      } else {
        result = await player.chooseBool(get.prompt("dczuowei"), "\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u672C\u56DE\u5408\u4F60\u4E0D\u80FD\u518D\u89E6\u53D1\u8BE5\u5206\u652F").set("ai", () => 1).forResult();
      }
      if (!result.bool) {
        return;
      }
      if (sign <= 0 && !event.isMine() && !event.isOnline()) {
        await game.delayx();
      }
      if (sign > 0) {
        player.logSkill("dczuowei");
        trigger.directHit.addArray(game.players);
        return;
      }
      if (sign == 0) {
        const target = result.targets[0];
        player.logSkill("dczuowei", target);
        await target.damage();
        return;
      }
      player.logSkill("dczuowei");
      await player.draw(2);
      player.addTempSkill("dczuowei_ban");
    },
    subSkill: {
      ban: { charlotte: true }
    },
    mod: {
      aiValue(player, card, num) {
        if (_status.currentPhase != player) {
          return;
        }
        const event = get.event();
        if (!player.isPhaseUsing()) {
          return;
        }
        if (event.type != "phase") {
          return;
        }
        const cardsh = [], cardse = [];
        for (const cardx of ui.selected.cards) {
          const pos = get.position(cardx);
          if (pos == "h") {
            cardsh.add(cardx);
          } else if (pos == "e") {
            cardse.add(cardx);
          }
        }
        const hs = player.countCards("h") - cardsh.length, es = Math.max(1, player.countCards("e") - cardse.length);
        const delt = hs - es;
        if (delt <= 0) {
          return;
        }
        if (get.position(card) == "h" && delt == 1) {
          return num / 1.25;
        }
      },
      aiUseful() {
        return lib.skill.dczuowei.mod.aiValue.apply(this, arguments);
      },
      aiOrder(player, card, num) {
        if (player.hasSkill("dczuowei_ban") || _status.currentPhase != player) {
          return;
        }
        const cardsh = [], cardse = [];
        const pos = get.position(card);
        if (pos == "h") {
          cardsh.add(card);
        } else if (pos == "e") {
          cardse.add(card);
        }
        if (get.tag(card, "draw") || get.tag(card, "gain")) {
          const hs = player.countCards("h") - cardsh.length, es = Math.max(1, player.countCards("e") - cardse.length + (get.type(card) == "equip"));
          if (player.hasSkill("dczuowei_ban") && hs < es || hs == es) {
            return num + 10;
          }
          return num / 5;
        }
      }
    },
    ai: {
      threaten: 3,
      reverseEquip: true,
      effect: {
        player_use(card, player, target, current) {
          if (_status.currentPhase != player) {
            return;
          }
          let cha = player.countCards("h") - Math.max(1, player.countCards("e"));
          if (cha == 0 || cha < 0 && !player.hasSkill("dczuowei_ban")) {
            return [1, 2];
          }
        }
      }
    }
  },
  //刘宠骆俊
  dcminze: {
    audio: 2,
    enable: "phaseUse",
    filterTarget(card, player, target) {
      if (player.getStorage("dcminze_targeted").includes(target)) {
        return false;
      }
      return target.countCards("h") < player.countCards("h");
    },
    filterCard(card, player) {
      if (!ui.selected.cards.length) {
        return true;
      }
      return get.name(ui.selected.cards[0]) != get.name(card);
    },
    selectCard: [1, 2],
    complexCard: true,
    position: "he",
    discard: false,
    lose: false,
    delay: false,
    group: "dcminze_draw",
    async content(event, trigger, player) {
      const { cards, target } = event;
      await player.give(cards, target);
      player.addTempSkill("dcminze_targeted", "phaseUseAfter");
      player.markAuto("dcminze_targeted", [target]);
      player.addTempSkill("dcminze_given");
      player.markAuto(
        "dcminze_given",
        cards.map((card) => get.name(card, player))
      );
    },
    ai: {
      order: 6.5,
      expose: 0.2
    },
    subSkill: {
      targeted: { onremove: true, charlotte: true },
      given: {
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u672C\u56DE\u5408\u4EE5\u6B64\u6CD5\u4EA4\u51FA\u7684\u724C\u540D\uFF1A$"
        }
      },
      draw: {
        trigger: { player: "phaseJieshuBegin" },
        filter(event, player) {
          return player.getStorage("dcminze_given").length;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          const num = Math.min(5, player.getStorage("dcminze_given").length) - player.countCards("h");
          if (num > 0) {
            player.draw(num);
          }
        }
      }
    }
  },
  dcjini: {
    audio: 2,
    trigger: { player: "damageEnd" },
    direct: true,
    filter(event, player) {
      return player.maxHp - player.countMark("dcjini_counted") > 0;
    },
    async content(event, trigger, player) {
      let result;
      result = await player.chooseCard(get.prompt2("dcjini"), [1, player.maxHp - player.countMark("dcjini_counted")], lib.filter.cardRecastable).set("ai", (card) => {
        return 6 - get.value(card);
      }).forResult();
      if (result.bool) {
        const cards = result.cards;
        player.logSkill("dcjini");
        player.addTempSkill("dcjini_counted");
        player.addMark("dcjini_counted", cards.length, false);
        event.recast = player.recast(cards);
        await event.recast;
      } else {
        return;
      }
      if (trigger.source && trigger.source.isIn() && player.hasHistory("gain", (evt) => evt.getParent(2) == event.recast && evt.cards.some((value) => get.name(value) == "sha"))) {
        await player.chooseToUse(
          function(card) {
            if (get.name(card) != "sha") {
              return false;
            }
            return lib.filter.filterCard.apply(this, arguments);
          },
          "\u51FB\u9006\uFF1A\u662F\u5426\u5BF9" + get.translation(trigger.source) + "\u4F7F\u7528\u4E00\u5F20\u4E0D\u53EF\u88AB\u54CD\u5E94\u7684\u6740\uFF1F"
        ).set("complexSelect", true).set("filterTarget", function(card, player2, target) {
          if (target != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
            return false;
          }
          return lib.filter.targetEnabled.apply(this, arguments);
        }).set("sourcex", trigger.source).set("oncard", () => {
          _status.event.directHit.addArray(game.players);
        });
      }
    },
    subSkill: {
      counted: {
        onremove: true,
        charlotte: true
      }
    }
  },
  //乐綝
  dcporui: {
    audio: 2,
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      if (player == event.player) {
        return false;
      }
      if (player.countMark("dcporui_round") >= (player.hasMark("dcgonghu_basic") ? 2 : 1) || player.countCards("h") == 0) {
        return false;
      }
      return game.hasPlayer((current) => {
        if (current == player || current == event.player) {
          return false;
        }
        return current.hasHistory("lose", (evt) => evt.cards2.length);
      }) && player.countCards("he") > 0;
    },
    async cost(event, trigger, player) {
      const map = /* @__PURE__ */ new Map();
      game.countPlayer((current) => {
        if (current == player || current == trigger.player) {
          return false;
        }
        if (current.hasHistory("lose", (evt) => evt.cards2.length)) {
          map.set(
            current,
            Math.min(
              5,
              current.getHistory("lose").reduce((num, evt) => num + evt.cards2.length, 0)
            ) + 1
          );
        }
      });
      const next = player.chooseCardTarget({
        prompt: get.prompt(event.skill),
        prompt2: get.skillInfoTranslation(event.skill, player, false),
        filterCard: lib.filter.cardDiscardable,
        position: "he",
        filterTarget(card, player2, target) {
          return get.event().map.has(target);
        },
        ai1(card) {
          return 7 - get.value(card);
        },
        ai2(target) {
          let player2 = get.event().player, num = get.event().map.get(target), eff = get.effect(target, { name: "sha" }, player2, player2);
          if (num > 1 && eff !== 0) {
            eff -= 10 / target.getHp() * Math.pow(2, num);
          }
          return eff * num;
        }
      }).set("map", map);
      next.set(
        "targetprompt2",
        next.targetprompt2.concat([
          (target) => {
            if (!target.isIn() || !get.event().filterTarget(null, get.player(), target)) {
              return false;
            }
            return `\u7834\u9510${get.event().map.get(target)}`;
          }
        ])
      );
      event.result = await next.forResult();
    },
    async content(event, trigger, player) {
      const {
        targets: [target],
        cards
      } = event;
      player.addTempSkill(event.name + "_round", "roundStart");
      player.addMark(event.name + "_round", 1, false);
      await player.discard(cards);
      const num = Math.min(
        5,
        target.getHistory("lose").reduce((num2, evt) => num2 + evt.cards2.length, 0)
      );
      let count = num + 1;
      const card = get.autoViewAs({ name: "sha", isCard: true, storage: { [event.name]: true } });
      while (count-- && player.canUse(card, target, false) && target.isIn()) {
        await player.useCard(card, target);
      }
      if (!player.hasMark("dcgonghu_damage") && target.isIn() && player.countCards("h") && num) {
        const numx = Math.min(num, player.countCards("h"));
        await player.chooseToGive(target, "h", numx, true, `\u7834\u9510\uFF1A\u4EA4\u7ED9${get.translation(target)}${get.cnNumber(numx)}\u5F20\u624B\u724C`);
      }
    },
    subSkill: { round: { charlotte: true, onremove: true } },
    ai: {
      expose: 0.4,
      threaten: 3.8
    }
  },
  dcgonghu: {
    audio: 2,
    trigger: {
      player: ["loseAfter", "damageEnd"],
      source: "damageSource",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    forced: true,
    filter(event, player) {
      if (event.name == "damage") {
        if (player.hasMark("dcgonghu_damage")) {
          return false;
        }
        let num1 = 0, num2 = 0;
        player.getHistory("damage", (evt2) => num1 += evt2.num);
        player.getHistory("sourceDamage", (evt2) => num2 += evt2.num);
        return num1 > 1 || num2 > 1;
      }
      if (!_status.currentPhase || _status.currentPhase == player) {
        return false;
      }
      if (player.hasMark("dcgonghu_basic")) {
        return false;
      }
      if (_status.currentPhase && _status.currentPhase == player) {
        return false;
      }
      var evt = event.getl(player);
      if (!evt || !evt.cards2 || !evt.cards2.some((i) => get.type2(i, player) == "basic")) {
        return false;
      }
      var num = 0;
      player.getHistory("lose", function(evtx) {
        if (num < 2) {
          if (evtx && evtx.cards2) {
            num += evtx.cards2.filter((i) => get.type2(i, player) == "basic").length;
          }
        }
      });
      return num >= 2;
    },
    group: ["dcgonghu_basic", "dcgonghu_trick"],
    async content(event, trigger, player) {
      player.addMark("dcgonghu_" + (trigger.name == "damage" ? "damage" : "basic"), 1, false);
      game.log(player, "\u4FEE\u6539\u4E86\u6280\u80FD", "#g\u3010\u7834\u9510\u3011");
    },
    ai: {
      combo: "dcporui"
    },
    subSkill: {
      trick: {
        audio: "dcgonghu",
        trigger: { player: "useCard2" },
        direct: true,
        locked: true,
        filter(event, player) {
          if (!player.hasMark("dcgonghu_basic") || !player.hasMark("dcgonghu_damage")) {
            return false;
          }
          var card = event.card;
          if (get.color(card, false) != "red" || get.type(card, null, false) != "trick") {
            return false;
          }
          var info = get.info(card);
          if (info.allowMultiple == false) {
            return false;
          }
          if (event.targets && !info.multitarget) {
            if (game.hasPlayer(function(current) {
              return !event.targets.includes(current) && lib.filter.targetEnabled2(card, player, current);
            })) {
              return true;
            }
          }
          return false;
        },
        async content(event, trigger, player) {
          let result;
          const prompt2 = "\u4E3A" + get.translation(trigger.card) + "\u589E\u52A0\u4E00\u4E2A\u76EE\u6807";
          result = await player.chooseTarget(get.prompt("dcgonghu_trick"), function(card, player2, target) {
            player2 = _status.event.player;
            return !_status.event.targets.includes(target) && lib.filter.targetEnabled2(_status.event.card, player2, target);
          }).set("prompt2", prompt2).set("ai", function(target) {
            const trigger2 = _status.event.getTrigger();
            const player2 = _status.event.player;
            return get.effect(target, trigger2.card, player2, player2);
          }).set("card", trigger.card).set("targets", trigger.targets).forResult();
          if (result.bool) {
            if (!event.isMine() && !event.isOnline()) {
              game.delayx();
            }
            event.targets = result.targets;
          } else {
            return;
          }
          if (event.targets) {
            player.logSkill("dcgonghu_trick", event.targets);
            trigger.targets.addArray(event.targets);
          }
        }
      },
      basic: {
        audio: "dcgonghu",
        trigger: { player: "useCard" },
        forced: true,
        filter(event, player) {
          if (!player.hasMark("dcgonghu_basic") || !player.hasMark("dcgonghu_damage")) {
            return false;
          }
          var card = event.card;
          return get.color(card, false) == "red" && get.type(card, null, false) == "basic";
        },
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.filterPlayer());
          game.log(trigger.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
        }
      }
    }
  },
  //张闿
  dcxiangshu: {
    audio: 2,
    trigger: { global: "phaseUseBegin" },
    direct: true,
    filter(event, player) {
      return event.player != player && event.player.countCards("h") >= event.player.hp;
    },
    async content(event, trigger, player) {
      let result;
      const list = [0, 1, 2, 3, 4, 5, "cancel2"];
      result = await player.chooseControl(list).set("prompt", get.prompt2("dcxiangshu")).set("ai", () => {
        return _status.event.choice;
      }).set(
        "choice",
        (function() {
          if (get.attitude(player, trigger.player) > 0) {
            return "cancel2";
          }
          const cards = trigger.player.getCards("h");
          let num2 = 0;
          for (const card of cards) {
            if (!trigger.player.hasValueTarget(card)) {
              num2++;
              if (num2 >= 5) {
                break;
              }
            }
          }
          if (cards.length >= 3 && Math.random() < 0.5) {
            num2 = Math.max(0, num2 - 1);
          }
          return num2;
        })()
      ).forResult();
      if ((result == null ? void 0 : result.control) == "cancel2") {
        return;
      }
      player.logSkill("dcxiangshu", trigger.player);
      const num = result.index;
      player.storage.dcxiangshu_lottery = num;
      player.addTempSkill("dcxiangshu_lottery", "phaseUseAfter");
      result = await player.chooseToDiscard("\u76F8\u9F20\uFF1A\u662F\u5426\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u4E0D\u516C\u5E03\u6B64\u6570\u5B57\uFF1F", "h").set("ai", (card) => 2 - get.value(card)).forResult();
      if (!(result == null ? void 0 : result.bool)) {
        const lotteryNum = player.storage.dcxiangshu_lottery;
        player.markSkill("dcxiangshu_lottery");
        player.popup(lotteryNum);
        game.log(player, "\u9009\u62E9\u4E86\u6570\u5B57", "#g" + lotteryNum);
      }
    },
    subSkill: {
      lottery: {
        audio: "dcxiangshu",
        trigger: { global: "phaseUseEnd" },
        charlotte: true,
        forced: true,
        onremove: true,
        logTarget: "player",
        filter(event, player) {
          return typeof player.storage.dcxiangshu_lottery == "number" && Math.abs(event.player.countCards("h") - player.storage.dcxiangshu_lottery) <= 1;
        },
        async content(event, trigger, player) {
          const delt = Math.abs(trigger.player.countCards("h") - player.storage.dcxiangshu_lottery);
          if (delt <= 1 && trigger.player.countGainableCards("he", player) > 0) {
            await player.gainPlayerCard(trigger.player, "he", true);
          }
          if (delt == 0) {
            await trigger.player.damage(player);
          }
        },
        intro: { content: "\u731C\u6D4B\u7684\u6570\u5B57\u4E3A#" }
      }
    }
  },
  //裴元绍
  dcmoyu: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((current) => lib.skill.dcmoyu.filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return player != target && !player.getStorage("dcmoyu_clear").includes(target) && target.countGainableCards(player, "hej");
    },
    async content(event, trigger, player) {
      const target = event.target;
      player.addTempSkill("dcmoyu_clear", "phaseUseAfter");
      player.markAuto("dcmoyu_clear", [target]);
      await player.gainPlayerCard(target, "hej", true, 1 + player.hasSkill("dcmoyu_add"));
      player.removeSkill("dcmoyu_add");
      const num = player.getStorage("dcmoyu_clear").length;
      const result = await target.chooseToUse(
        function(card, player2, event2) {
          if (get.name(card) != "sha") {
            return false;
          }
          return lib.filter.filterCard.apply(this, arguments);
        },
        "\u662F\u5426\u5BF9" + get.translation(player) + "\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\uFF1F"
      ).set("targetRequired", true).set("complexTarget", true).set("complexSelect", true).set("filterTarget", function(card, player2, target2) {
        if (target2 != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
          return false;
        }
        return lib.filter.targetEnabled.apply(this, arguments);
      }).set("sourcex", player).forResult();
      if (result.bool) {
        if (player.hasHistory("damage", (evt) => {
          return evt.card && evt.card.name == "sha" && evt.getParent(4) == event;
        })) {
          player.tempBanSkill("dcmoyu");
          player.addTempSkill("dcmoyu_ban");
        } else {
          player.addTempSkill("dcmoyu_add", "phaseChange");
        }
      }
    },
    global: "dcmoyu_ai",
    subSkill: {
      clear: {
        charlotte: true,
        onremove: true
      },
      ban: {
        charlotte: true,
        mark: true,
        marktext: '<span style="text-decoration: line-through;">\u6B32</span>',
        intro: { content: "\u5077\u9A6C\u8D3C\u88AB\u53CD\u6253\u4E86\uFF01" }
      },
      add: {
        charlotte: true,
        mark: true,
        marktext: "\u6B32",
        intro: { content: "\u6B32\u671B\u52A0\u901F\uFF0C\u4E0B\u6B21\u62A2\u4E24\u5F20\uFF01" }
      },
      ai: {
        ai: {
          effect: {
            target(card, player, target, current) {
              if (get.type(card) == "delay" && current < 0) {
                var currentx = _status.currentPhase;
                if (!currentx || !currentx.isIn()) {
                  return;
                }
                var list = game.filterPlayer((current2) => {
                  if (current2 == target) {
                    return true;
                  }
                  if (!current2.hasSkill("dcmoyu")) {
                    return false;
                  }
                  if (current2.hasJudge("lebu")) {
                    return false;
                  }
                  return get.attitude(current2, target) > 0;
                });
                list.sortBySeat(currentx);
                if (list.indexOf(target) != 0) {
                  return "zerotarget";
                }
              }
            }
          }
        }
      }
    },
    ai: {
      order: 9,
      threaten: 2.4,
      result: {
        target(player, target) {
          var num = get.sgn(get.attitude(player, target));
          var eff = get.effect(target, { name: "shunshou" }, player, player) * num;
          if (eff * num > 0) {
            return eff / 10;
          }
          if (player.hasShan() && !target.hasSkillTag(
            "directHit_ai",
            true,
            {
              target: player,
              card: { name: "sha" }
            },
            true
          )) {
            return eff;
          }
          if (target.hasSha() && player.hp + player.countCards("hs", function(card) {
            var mod2 = game.checkMod(card, player, "unchanged", "cardEnabled2", player);
            if (mod2 != "unchanged") {
              return mod2;
            }
            var mod = game.checkMod(card, player, player, "unchanged", "cardSavable", player);
            if (mod != "unchanged") {
              return mod;
            }
            var savable = get.info(card).savable;
            if (typeof savable == "function") {
              savable = savable(card, player, player);
            }
            return savable;
          }) <= 1) {
            return 0;
          }
          return eff;
        }
      }
    }
  },
  oldmoyu: {
    audio: "dcmoyu",
    init: () => {
      game.addGlobalSkill("oldmoyu_ai");
    },
    onremove: () => {
      if (!game.hasPlayer((i) => i.hasSkill("oldmoyu", null, null, false), true)) {
        game.removeGlobalSkill("oldmoyu_ai");
      }
    },
    enable: "phaseUse",
    filter(event, player) {
      return !player.hasSkill("oldmoyu_ban") && game.hasPlayer((current) => lib.skill.oldmoyu.filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return player != target && !player.getStorage("oldmoyu_clear").includes(target) && target.countGainableCards(player, "hej");
    },
    async content(event, trigger, player) {
      let result;
      const { target } = event;
      player.addTempSkill("oldmoyu_clear");
      player.markAuto("oldmoyu_clear", [target]);
      result = await player.gainPlayerCard(target, "hej", true).forResult();
      const num = player.getStorage("oldmoyu_clear").length;
      result = await target.chooseToUse(
        function(card, player2, event2) {
          if (get.name(card) != "sha") {
            return false;
          }
          return lib.filter.filterCard.apply(this, arguments);
        },
        "\u662F\u5426\u5BF9" + get.translation(player) + "\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\uFF08\u4F24\u5BB3\u57FA\u6570\u4E3A" + num + "\uFF09\uFF1F"
      ).set("targetRequired", true).set("complexTarget", true).set("complexSelect", true).set("filterTarget", function(card, player2, target2) {
        if (target2 != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
          return false;
        }
        return lib.filter.targetEnabled.apply(this, arguments);
      }).set("sourcex", player).set("num", num).set("oncard", (card) => {
        _status.event.baseDamage = _status.event.getParent().num;
      }).forResult();
      if (result.bool) {
        if (player.hasHistory("damage", (evt) => {
          return evt.card && evt.card.name == "sha" && evt.getParent(4) == event;
        })) {
          player.addTempSkill("oldmoyu_ban");
        }
      }
    },
    subSkill: {
      clear: {
        charlotte: true,
        onremove: true
      },
      ban: {
        charlotte: true,
        mark: true,
        marktext: "\u6B32",
        intro: { content: "\u5077\u9A6C\u8D3C\u88AB\u53CD\u6253\u4E86\uFF01" }
      },
      ai: {
        trigger: { player: "dieAfter" },
        filter: () => {
          return !game.hasPlayer((i) => i.hasSkill("oldmoyu", null, null, false), true);
        },
        silent: true,
        forceDie: true,
        content: () => {
          game.removeGlobalSkill("oldmoyu_ai");
        },
        ai: {
          effect: {
            target(card, player, target, current) {
              if (get.type(card) == "delay" && current < 0) {
                var currentx = _status.currentPhase;
                if (!currentx || !currentx.isIn()) {
                  return;
                }
                var list = game.filterPlayer((current2) => {
                  if (current2 == target) {
                    return true;
                  }
                  if (!current2.hasSkill("oldmoyu")) {
                    return false;
                  }
                  if (current2.hasJudge("lebu")) {
                    return false;
                  }
                  return get.attitude(current2, target) > 0;
                });
                list.sortBySeat(currentx);
                if (list.indexOf(target) != 0) {
                  return "zerotarget";
                }
              }
            }
          }
        }
      }
    },
    ai: {
      order: 9,
      threaten: 2.4,
      result: {
        target(player, target) {
          var num = get.sgn(get.attitude(player, target));
          var eff = get.effect(target, { name: "shunshou" }, player, player) * num;
          if (eff * num > 0) {
            return eff / 10;
          }
          if (player.hasShan() && !target.hasSkillTag(
            "directHit_ai",
            true,
            {
              target: player,
              card: { name: "sha" }
            },
            true
          )) {
            return eff;
          }
          if (target.hasSha() && player.hp + player.countCards("hs", function(card) {
            var mod2 = game.checkMod(card, player, "unchanged", "cardEnabled2", player);
            if (mod2 != "unchanged") {
              return mod2;
            }
            var mod = game.checkMod(card, player, player, "unchanged", "cardSavable", player);
            if (mod != "unchanged") {
              return mod;
            }
            var savable = get.info(card).savable;
            if (typeof savable == "function") {
              savable = savable(card, player, player);
            }
            return savable;
          }) <= player.getStorage("oldmoyu_clear").length + 1) {
            return 0;
          }
          return eff;
        }
      }
    }
  },
  //张楚
  dcjizhong: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget: lib.filter.notMe,
    selectTarget: 1,
    async content(event, trigger, player) {
      const target = event.target;
      await target.draw(2);
      if (!target.hasMark("dcjizhong")) {
        const result = await target.chooseBool(`\u96C6\u4F17\uFF1A\u4EE4${get.translation(player)}\u83B7\u5F97\u4F60\u4E09\u5F20\u724C\uFF0C\u6216\u70B9\u51FB\u201C\u53D6\u6D88\u201D\u83B7\u5F97\u201C\u4FE1\u4F17\u201D\u6807\u8BB0`).set("ai", () => false).forResult();
        if (!result.bool) {
          target.addMark("dcjizhong", 1);
          return;
        }
      }
      let num = Math.min(target.countCards("he"), 3);
      if (num > 0) {
        await player.gainPlayerCard(target, "he", num, true);
      }
    },
    marktext: "\u4FE1",
    intro: {
      name: "\u4FE1\u4F17",
      name2: "\u4FE1\u4F17",
      markcount: () => 0,
      content: "\u5DF2\u6210\u4E3A\u4FE1\u5F92"
    },
    ai: {
      order: 9.5,
      result: {
        target(player, target) {
          var num = target.countCards("h");
          if (num <= 1) {
            return -num;
          }
          if (get.attitude(player, target) > 0 && !target.hasMark("dcjizhong")) {
            return 1;
          }
          return -1 / (num / 2 + 1);
        }
      }
    }
  },
  dcrihui: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    usable: 1,
    filter(event, player) {
      if (!event.targets || event.targets.length != 1 || event.targets[0] == player) {
        return false;
      }
      const card = event.card;
      const target = event.targets[0];
      const marked = target.hasMark("dcjizhong");
      return (get.type(card) == "trick" || get.color(card) == "black" && get.type(card) == "basic") && (marked && target.countGainableCards(player, "hej") || !marked && game.hasPlayer((current) => current.hasMark("dcjizhong")));
    },
    logTarget: (event) => event.targets[0],
    prompt2(event, player) {
      const target = event.targets[0];
      if (target.hasMark("dcjizhong")) {
        return "\u83B7\u5F97\u8BE5\u89D2\u8272\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C";
      } else {
        const targets = game.filterPlayer((current) => current.hasMark("dcjizhong"));
        const card = { name: event.card.name, nature: event.card.nature, isCard: true };
        return `\u4EE4\u6240\u6709\u6709\u201C\u4FE1\u4F17\u201D\u7684\u89D2\u8272\uFF08${get.translation(targets)}\uFF09\u4F9D\u6B21\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20${get.translation(card)}`;
      }
    },
    check(event, player) {
      const target = event.targets[0];
      if (target.hasMark("dcjizhong")) {
        return get.effect(target, { name: "shunshou_copy" }, player, player) > 0;
      } else {
        const card = { name: event.card.name, nature: event.card.nature, isCard: true };
        let eff = 0;
        game.countPlayer((current) => {
          if (!current.hasMark("dcjizhong") || !current.canUse(card, player, false)) {
            return;
          }
          eff += get.effect(target, card, current, player);
        });
        return eff > 0;
      }
    },
    async content(event, trigger, player) {
      const target = trigger.targets[0];
      if (target.hasMark("dcjizhong")) {
        await player.gainPlayerCard(target, "hej", true);
      } else {
        const card = { name: trigger.card.name, nature: trigger.card.nature, isCard: true };
        const targets = game.filterPlayer((current) => current.hasMark("dcjizhong")).sortBySeat(_status.currentPhase);
        for (const current of targets) {
          if (target.isIn() && current.isIn() && current.canUse(card, target, false)) {
            await current.useCard(card, target, false);
          }
        }
      }
    },
    ai: { combo: "dcjizhong" }
  },
  dcguangshi: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return !game.hasPlayer((current) => current != player && !current.hasMark("dcjizhong"));
    },
    forced: true,
    async content(event, trigger, player) {
      await player.draw(game.filterPlayer().reduce((sum, current) => sum + current.countMark("dcjizhong"), 0));
      await player.loseHp();
    },
    ai: {
      combo: "dcjizhong",
      halfneg: true
    }
  },
  //董绾
  dcshengdu: {
    audio: 2,
    trigger: { player: "phaseBegin" },
    direct: true,
    async content(event, trigger, player) {
      const result = await player.chooseTarget(get.prompt2("dcshengdu"), lib.filter.notMe).set("ai", (target) => {
        const player2 = _status.event.player;
        const att = get.attitude(player2, target);
        const eff = get.effect(
          target,
          {
            name: "sha",
            storage: { dcjieling: true }
          },
          player2,
          player2
        );
        let value = att / 5;
        if (value < 0) {
          value = -value / 1.3;
        }
        value = Math.max(value - eff / 20, 0.01);
        return value;
      }).forResult();
      if (result.bool) {
        const target = result.targets[0];
        player.logSkill("dcshengdu", target);
        target.addMark("dcshengdu", 1);
      }
    },
    intro: { content: "mark" },
    group: "dcshengdu_effect",
    subSkill: {
      effect: {
        audio: "dcshengdu",
        trigger: { global: "gainAfter" },
        filter(event, player) {
          return event.getParent(2).name == "phaseDraw" && event.player.hasMark("dcshengdu");
        },
        forced: true,
        logTarget: "player",
        async content(event, trigger, player) {
          var num = trigger.player.countMark("dcshengdu");
          player.draw(num * trigger.cards.length);
          trigger.player.removeMark("dcshengdu", num);
        }
      }
    }
  },
  dcjieling: {
    audio: 2,
    enable: "phaseUse",
    position: "hs",
    viewAs: {
      name: "sha",
      storage: { dcjieling: true }
    },
    filterCard(card, player) {
      if (player.getStorage("dcjieling_count").includes(get.suit(card))) {
        return false;
      }
      if (ui.selected.cards.length) {
        return get.suit(card) != get.suit(ui.selected.cards[0]);
      }
      return true;
    },
    selectCard: 2,
    complexCard: true,
    check(card) {
      return 6 - get.value(card);
    },
    async precontent(event, trigger, player) {
      player.addTempSkill("dcjieling_after");
      event.getParent().addCount = false;
      player.addTempSkill("dcjieling_count", "phaseUseAfter");
      player.markAuto(
        "dcjieling_count",
        event.result.cards.reduce((list, card) => list.add(get.suit(card, player)), [])
      );
    },
    ai: {
      order(item, player) {
        return get.order({ name: "sha" }) + 0.1;
      }
    },
    locked: false,
    mod: {
      targetInRange(card) {
        if (card.storage && card.storage.dcjieling) {
          return true;
        }
      },
      cardUsable(card, player, num) {
        if (card.storage && card.storage.dcjieling) {
          return Infinity;
        }
      }
    },
    subSkill: {
      after: {
        charlotte: true,
        audio: "dcjieling",
        trigger: { global: "useCardAfter" },
        filter(event, player) {
          return event.card.name == "sha" && event.card.storage && event.card.storage.dcjieling;
        },
        direct: true,
        async content(event, trigger, player) {
          const damaged = game.hasPlayer2((current) => {
            return current.hasHistory("damage", (evt) => evt.card == trigger.card);
          });
          const targets = trigger.targets.filter((i) => i.isIn());
          player.logSkill("dcjieling_after", targets);
          if (damaged) {
            for (const target of targets) {
              target.loseHp();
            }
          } else {
            for (const target of targets) {
              target.addMark("dcshengdu", 1);
            }
          }
        }
      },
      count: {
        intro: {
          content(s, p) {
            let str = "\u6B64\u9636\u6BB5\u5DF2\u8F6C\u5316\u8FC7\u7684\u5361\u724C\u82B1\u8272\uFF1A";
            for (let i = 0; i < s.length; i++) {
              str += get.translation(s[i]);
            }
            return str;
          }
        },
        charlotte: true,
        onremove: true
      }
    }
  },
  //袁胤
  dcmoshou: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    filter(event, player) {
      return get.color(event.card) == "black" && player.maxHp > player.countMark("dcmoshou");
    },
    frequent: true,
    prompt2(event, player) {
      const num = player.maxHp - player.countMark("dcmoshou");
      let info = "\u6478" + get.cnNumber(num) + "\u5F20\u724C";
      if (num === 1) {
        info += "\uFF0C\u7136\u540E\u91CD\u7F6E\u3010\u58A8\u5B88\u3011\u6478\u724C\u6570";
      } else if (num > 1) {
        info += "\uFF0C\u7136\u540E\u4EE4\u4F60\u4E0B\u6B21\u4EE5\u6B64\u6CD5\u6478\u7684\u724C\u6570-1";
      }
      return info;
    },
    async content(event, trigger, player) {
      const { name: mark } = event;
      let num = player.maxHp - player.countMark(mark);
      if (num > 0) {
        await player.draw(num);
      }
      if (num > 1) {
        player.addMark(mark, 1, false);
      } else if (num === 1) {
        player.clearMark(mark, false);
      }
    },
    ai: {
      effect: {
        target_use(card, player, target) {
          if (typeof card === "object" && get.color(card) === "black") {
            const num = target.maxHp - target.countMark("dcmoshou");
            return [1, 0.6 * num];
          }
        }
      }
    },
    onremove: true,
    mark: true,
    intro: {
      markcount: (storage, player) => player.maxHp - player.countMark("dcmoshou"),
      content: (storage, player) => `\u4E0B\u6B21\u3010\u58A8\u5B88\u3011\u6478\u724C\u6570\uFF1A${player.maxHp - player.countMark("dcmoshou")}`
    }
  },
  dcyunjiu: {
    audio: 2,
    trigger: { global: "dieAfter" },
    getCards(event, player) {
      const cards = [];
      const evt = player.getHistory("lose", (evtx) => evtx.getParent(2) == event)[0];
      return evt ? cards.addArray(evt.hs).addArray(evt.es).filterInD("d") : [];
    },
    filter(event, player) {
      return get.info("dcyunjiu").getCards(event, event.player).length;
    },
    async cost(event, trigger, player) {
      const { player: target } = trigger, cards = get.info(event.skill).getCards(trigger, target);
      let result;
      if (cards.length > 1) {
        result = await player.chooseCardButton("\u8FD0\u67E9\uFF1A\u8BF7\u9009\u62E9\u8981\u5206\u914D\u7684\u724C", cards).set("ai", (button) => {
          const player2 = get.player(), { link } = button;
          if (!game.hasPlayer((current) => player2 != current && get.attitude(player2, current)) > 0) {
            return 6.5 - get.value(link);
          }
          return get.value(link);
        }).forResult();
      } else if (cards.length === 1) {
        result = { bool: true, links: cards.slice(0) };
      } else {
        return;
      }
      if (!result.bool) {
        return;
      }
      const toGive = result.links.slice(0);
      result = await player.chooseTarget("\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97" + get.translation(toGive), lib.filter.notMe).set("ai", (target2) => {
        const { player: player2, enemy } = get.event();
        const att = get.attitude(player2, target2);
        if (enemy) {
          return -att;
        } else if (att > 0) {
          return att / (1 + target2.countCards("h"));
        } else {
          return Math.max(0.1, att) / 100;
        }
      }).set("enemy", get.value(toGive[0], player, "raw") < 0).forResult();
      event.result = {
        bool: result.bool,
        targets: result.targets,
        cost_data: toGive
      };
    },
    async content(event, trigger, player) {
      const {
        cost_data: cards,
        targets: [target]
      } = event;
      player.line(target, "green");
      await target.gain(cards, "gain2").set("giver", player);
      await player.gainMaxHp();
      await player.recover();
    }
  },
  //高翔
  dcchiying: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target.hp <= player.hp;
    },
    async content(event, tirgger, player) {
      const target = event.target, targets = [player];
      while (game.hasPlayer((current) => target.inRange(current) && !targets.includes(current))) {
        const result = await target.chooseTarget("\u9A70\u5E94\uFF1A\u662F\u5426\u5F03\u7F6E\u653B\u51FB\u8303\u56F4\u5185\u4E00\u540D\u89D2\u8272\u4E00\u5F20\u724C\uFF1F", function(card, player2, target2) {
          return _status.event.player.inRange(target2) && !_status.event.targets.includes(target2);
        }).set("targets", targets).set("ai", function(target2) {
          return get.effect(target2, { name: "guohe_copy2" }, _status.event.player, _status.event.player);
        }).forResult();
        if (result.bool) {
          target.line(result.targets, "green");
          await target.discardPlayerCard(result.targets[0], true, "he");
          targets.addArray(result.targets);
        } else {
          break;
        }
      }
      if (target != player) {
        let cards = [];
        game.getGlobalHistory("cardMove", (evt) => {
          if (evt.getParent(3) == event) {
            cards.addArray(evt.cards.filter((card) => get.type(card) == "basic"));
          }
        });
        cards = cards.filterInD("d");
        if (cards.length) {
          target.gain(cards, "gain2");
        }
      }
    },
    ai: {
      order: 6,
      result: {
        target(player, target) {
          var targets = game.filterPlayer((current) => target.inRange(current) && current != player);
          var eff = 0;
          for (var targetx of targets) {
            var effx = get.effect(targetx, { name: "guohe_copy2" }, player, target);
            if (get.attitude(player, targetx) < 0) {
              effx /= 2;
            }
            eff += effx;
          }
          return (target == player ? 0.5 : 1) * eff * (get.attitude(player, target) <= 0 ? 0.75 : 1);
        }
      }
    }
  },
  //霍峻
  dcgue: {
    audio: 2,
    enable: ["chooseToUse", "chooseToRespond"],
    hiddenCard(player, name) {
      if (player.hasSkill("dcgue_blocker", null, null, false)) {
        return false;
      }
      return name == "sha" || name == "shan";
    },
    filter(event, player) {
      if (event.dcgue || event.type == "wuxie" || player == _status.currentPhase) {
        return false;
      }
      if (player.hasSkill("dcgue_blocker", null, null, false)) {
        return false;
      }
      for (var name of ["sha", "shan"]) {
        if (event.filterCard({ name, isCard: true }, player, event)) {
          return true;
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        var vcards = [];
        for (var name of ["sha", "shan"]) {
          var card = { name, isCard: true };
          if (event.filterCard(card, player, event)) {
            vcards.push(["\u57FA\u672C", "", name]);
          }
        }
        return ui.create.dialog("\u5B64\u627C", [vcards, "vcard"], "hidden");
      },
      check(button) {
        if (_status.event.player.countCards("h", { name: ["sha", "shan"] }) > 1) {
          return 0;
        }
        return 1;
      },
      backup(links, player) {
        return {
          filterCard: () => false,
          selectCard: -1,
          viewAs: {
            name: links[0][2],
            isCard: true
          },
          log: false,
          popname: true,
          async precontent(event, trigger, player2) {
            player2.logSkill("dcgue");
            player2.addTempSkill("dcgue_blocker");
            await player2.showHandcards();
            if (player2.countCards("h", { name: ["sha", "shan"] }) > 1) {
              const evt = event.getParent();
              evt.set("dcgue", true);
              evt.goto(0);
              delete evt.openskilldialog;
              return;
            }
            await game.delayx();
          }
        };
      },
      prompt(links, player) {
        return (player.countCards ? "\u5C55\u793A\u6240\u6709\u624B\u724C" : "") + (player.countCards("h", { name: ["sha", "shan"] }) <= 1 ? "\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u3010" + get.translation(links[0][2]) + "\u3011" : "");
      }
    },
    subSkill: { blocker: { charlotte: true } },
    ai: {
      order: 1,
      respondSha: true,
      respondShan: true,
      skillTagFilter(player) {
        if (player.hasSkill("dcgue_blocker", null, null, false)) {
          return false;
        }
      },
      result: {
        player(player) {
          if (player.countCards("h", { name: ["sha", "shan"] }) > 1) {
            return 0;
          }
          return 1;
        }
      }
    }
  },
  dcsigong: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      if (event.player === player || !event.player.isIn()) {
        return false;
      }
      if (!player.canUse("sha", event.player, false)) {
        return false;
      }
      let respondEvts = [];
      for (const current of game.filterPlayer2()) {
        respondEvts.addArray(current.getHistory("useCard"));
        respondEvts.addArray(current.getHistory("respond"));
      }
      respondEvts = respondEvts.filter((i) => i.respondTo).map((evt) => evt.respondTo);
      return event.player.hasHistory("useCard", (evt) => {
        return respondEvts.some((list) => list[1] == evt.card);
      });
    },
    direct: true,
    async content(event, trigger, player) {
      const num = 1 - player.countCards("h");
      event.num = num;
      let prompt2 = "";
      let next;
      if (num >= 0) {
        next = player.chooseBool().set("ai", () => _status.event.goon);
        prompt2 += (num > 0 ? "\u6478\u4E00\u5F20\u724C\uFF0C" : "") + "\u89C6\u4E3A\u5BF9" + get.translation(trigger.player) + "\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF08\u4F24\u5BB3\u57FA\u6570+1\uFF09";
      } else {
        next = player.chooseToDiscard(-num, "allowChooseAll").set("ai", (card) => {
          if (_status.event.goon) {
            return 5.2 - get.value(card);
          }
          return 0;
        }).set("logSkill", ["dcsigong", trigger.player]);
        prompt2 += "\u5C06\u624B\u724C\u6570\u5F03\u7F6E\u81F31\uFF0C\u89C6\u4E3A\u5BF9" + get.translation(trigger.player) + "\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF08\u4F24\u5BB3\u57FA\u6570+1\uFF09";
      }
      next.set("prompt", get.prompt("dcsigong", trigger.player));
      next.set("prompt2", prompt2);
      next.set("goon", get.effect(trigger.player, { name: "sha" }, player, player) > 0);
      const result = await next.forResult();
      if (!result.bool) {
        return;
      }
      if (num >= 0) {
        player.logSkill("dcsigong", trigger.player);
      }
      if (num > 0) {
        await player.draw(num, "nodelay");
      }
      event.num = Math.max(1, Math.abs(num));
      if (player.canUse("sha", trigger.player, false)) {
        player.addTempSkill("dcsigong_check");
        await player.useCard({ name: "sha", isCard: true }, trigger.player, false).set("shanReq", event.num).set("oncard", (card) => {
          const evt = _status.event;
          evt.baseDamage++;
          for (const target of game.filterPlayer(null, null, true)) {
            const id = target.playerid;
            const map = evt.customArgs;
            if (!map[id]) {
              map[id] = {};
            }
            map[id].shanRequired = evt.shanReq;
          }
        });
      }
    },
    subSkill: {
      check: {
        charlotte: true,
        forced: true,
        popup: false,
        trigger: { source: "damageSource" },
        filter(event, player) {
          return event.card && event.card.name == "sha" && event.getParent(3).name == "dcsigong";
        },
        async content(event, trigger, player) {
          player.tempBanSkill("dcsigong", "roundStart");
        }
      }
    }
  },
  //孙寒华
  dchuiling: {
    audio: 2,
    trigger: { player: "useCard" },
    forced: true,
    direct: true,
    filter() {
      return ui.discardPile.childNodes.length > 0;
    },
    onremove: true,
    mark: true,
    marktext: "\u7075",
    intro: {
      name2: "\u7075",
      mark(dialog, storage, player) {
        dialog.addText("\u5171\u6709" + (storage || 0) + "\u4E2A\u6807\u8BB0");
        dialog.addText("\u6CE8\uFF1A\u56FE\u6807\u7684\u989C\u8272\u4EE3\u8868\u5F03\u724C\u5806\u4E2D\u8F83\u591A\u7684\u989C\u8272");
      }
    },
    global: "dchuiling_hint",
    async content(event, trigger, player) {
      let mark = false;
      let red = 0, black = 0;
      for (let i = 0; i < ui.discardPile.childNodes.length; i++) {
        const color = get.color(ui.discardPile.childNodes[i]);
        if (color == "red") {
          red++;
        }
        if (color == "black") {
          black++;
        }
      }
      if (red == black) {
        return;
      } else if (red > black) {
        player.logSkill("dchuiling");
        await player.recover();
        if (get.color(trigger.card) == "black") {
          mark = true;
        }
        event.logged = true;
      } else {
        if (!event.isMine() && !event.isOnline()) {
          game.delayx();
        }
        if (get.color(trigger.card) == "red") {
          mark = true;
        }
        if (game.hasPlayer((current) => current != player && current.hasDiscardableCards(player, "he"))) {
          const result = await player.chooseTarget(get.prompt("dchuiling"), "\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C", (card, player2, target) => {
            return target != player2 && target.hasDiscardableCards(player2, "he");
          }).set("ai", (target) => {
            return get.effect(target, { name: "guohe_copy2" }, _status.event.player);
          }).forResult();
          if (result == null ? void 0 : result.bool) {
            const target = result.targets[0];
            if (!event.logged) {
              player.logSkill("dchuiling", target);
            } else {
              player.line(target);
            }
            await player.discardPlayerCard(target, "he", true);
          }
        }
      }
      if (mark) {
        if (!event.logged) {
          player.logSkill("dchuiling");
        }
        player.addMark("dchuiling", 1);
        event.logged = true;
      }
    },
    subSkill: {
      hint: {
        trigger: {
          global: ["loseAfter", "loseAsyncAfter", "cardsDiscardAfter", "equipAfter"]
        },
        forced: true,
        popup: false,
        lastDo: true,
        forceDie: true,
        forceOut: true,
        filter(event, player) {
          if (event._dchuiling_checked) {
            return false;
          }
          event._dchuiling_checked = true;
          var cards = event.getd();
          if (!cards.filterInD("d").length) {
            return false;
          }
          return true;
        },
        markColor: [
          ["rgba(241, 42, 42, 0.75)", "black"],
          ["", ""],
          ["rgba(18, 4, 4, 0.75)", "rgb(200, 200, 200)"]
        ],
        async content(event, trigger, player) {
          let red = 0, black = 0;
          for (let i = 0; i < ui.discardPile.childNodes.length; i++) {
            const color = get.color(ui.discardPile.childNodes[i]);
            if (color == "red") {
              red++;
            }
            if (color == "black") {
              black++;
            }
          }
          if (trigger.name.indexOf("lose") == 0) {
            const cards = trigger.getd().filterInD("d");
            for (let i = 0; i < cards.length; i++) {
              const color = get.color(cards[i]);
              if (color == "red") {
                red++;
              }
              if (color == "black") {
                black++;
              }
            }
          }
          game.broadcastAll(
            function(ind) {
              var bgColor = lib.skill.dchuiling_hint.markColor[ind][0], text = '<span style="color: ' + lib.skill.dchuiling_hint.markColor[ind][1] + '">\u7075</span>';
              for (var player2 of game.players) {
                if (player2.marks.dchuiling) {
                  player2.marks.dchuiling.firstChild.style.backgroundColor = bgColor;
                  player2.marks.dchuiling.firstChild.innerHTML = text;
                }
              }
            },
            Math.sign(black - red) + 1
          );
        }
      }
    },
    mod: {
      aiOrder(player, card, num) {
        if (get.itemtype(card) != "card") {
          return;
        }
        var len = ui.discardPile.childNodes.length;
        if (!len) {
          var type = get.type(card);
          if (type == "basic" || type == "trick") {
            if (player.getDamagedHp() > 0) {
              return num + (get.color(card) == "red" ? 15 : 10);
            }
            return num + 10;
          }
          return;
        }
        if (len > 40) {
          return;
        }
        var red = 0, black = 0;
        for (var i = 0; i < ui.discardPile.childNodes.length; i++) {
          var color = get.color(ui.discardPile.childNodes[i]);
          if (color == "red") {
            red++;
          }
          if (color == "black") {
            black++;
          }
        }
        if (red == black) {
          var type = get.type(card);
          if (type == "basic" || type == "trick") {
            if (player.getDamagedHp() > 0) {
              return num + (get.color(card) == "red" ? 15 : 10);
            }
            return num + 10;
          }
          return;
        } else {
          var color = get.color(card);
          if (color == "red" && red < black || color == "black" && red > black) {
            return num + 10;
          }
        }
      }
    }
  },
  dcchongxu: {
    audio: 2,
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "wood",
    derivation: ["dctaji", "dcqinghuang"],
    manualConfirm: true,
    prompt() {
      return "\u9650\u5B9A\u6280\u3002\u4F60\u53EF\u4EE5\u5931\u53BB\u3016\u6C47\u7075\u3017\uFF0C\u589E\u52A0" + Math.min(game.players.length, _status.event.player.countMark("dchuiling")) + "\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u83B7\u5F97\u3016\u8E0F\u5BC2\u3017\u548C\u3016\u9752\u8352\u3017\u3002";
    },
    filter(event, player) {
      return player.countMark("dchuiling") >= 4;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const num = Math.min(game.players.length, player.countMark("dchuiling"));
      await player.removeSkills("dchuiling");
      await player.gainMaxHp(num);
      await player.addSkills(["dctaji", "dcqinghuang"]);
    },
    ai: {
      combo: "dchuiling",
      order(itemp, player) {
        if (player.hasCard((card) => {
          return get.type(card) != "equip" && player.getUseValue(card) > 1;
        }, "h")) {
          return 12;
        }
        return 0.1;
      },
      result: {
        player(player) {
          var count = player.countMark("dchuiling");
          if (count >= game.countPlayer() - 1) {
            return 1;
          }
          return count >= 6 || player.hp <= 2 ? 1 : 0;
        }
      }
    }
  },
  dctaji: {
    audio: 2,
    trigger: {
      player: "loseEnd",
      global: ["equipEnd", "addJudgeEnd", "gainEnd", "loseAsyncEnd", "addToExpansionEnd"]
    },
    forced: true,
    locked: false,
    filter(event, player) {
      var evt = event.getl(player);
      return evt && evt.hs && evt.hs.length;
    },
    async content(event, trigger, player) {
      const evt = trigger.getParent();
      const effects = [
        [
          "useCard",
          async (event2, trigger2, player2) => {
            const targets = game.filterPlayer((current) => {
              return current.countDiscardableCards(player2, "he") && current != player2;
            });
            if (!targets.length) {
              return;
            }
            const result = await player2.chooseTarget("\u8E0F\u5BC2\uFF1A\u5F03\u7F6E\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C", true, (card, player3, target) => {
              return _status.event.targets.includes(target);
            }).set("targets", targets).set("ai", (target) => {
              return get.effect(target, { name: "guohe_copy2" }, _status.event.player);
            }).forResult();
            if (result == null ? void 0 : result.bool) {
              const target = result.targets[0];
              player2.line(target);
              await player2.discardPlayerCard(target, "he", true);
            }
          }
        ],
        [
          "respond",
          async (event2, trigger2, player2) => {
            await player2.draw();
          }
        ],
        [
          "discard",
          async (event2, trigger2, player2) => {
            await player2.recover();
          }
        ],
        [
          "other",
          async (event2, trigger2, player2) => {
            player2.addSkill("dctaji_damage");
            player2.addMark("dctaji_damage", 1, false);
            game.log(player2, "\u4E0B\u4E00\u6B21\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3", "#g+1");
          }
        ]
      ];
      let name = evt.name;
      if (trigger.name == "loseAsync") {
        name = evt.type;
      }
      const list = ["useCard", "respond", "discard", "other"];
      if (!list.includes(name)) {
        name = "other";
      }
      for (let i = 0; i < 1 + player.countMark("dcqinghuang_add"); i++) {
        if (!list.length) {
          break;
        }
        if (!list.includes(name)) {
          name = list.randomRemove(1)[0];
        }
        if (name == "useCard") {
          list.remove("useCard");
        }
        for (const effect of effects) {
          if (effect[0] == name) {
            list.remove(name);
            const next = game.createEvent("dctaji_" + name);
            next.player = player;
            next.setContent(effect[1]);
            await next;
            break;
          }
        }
      }
    },
    subSkill: {
      damage: {
        audio: "dctaji",
        trigger: { source: "damageBegin1" },
        forced: true,
        charlotte: true,
        onremove: true,
        filter(event, player) {
          return event.player != player;
        },
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
          player.removeSkill(event.name);
        },
        intro: {
          content: "\u4E0B\u6B21\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+#"
        }
      }
    }
  },
  dcqinghuang: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return player.maxHp > 1;
    },
    check(event, player) {
      var num1 = player.countCards("h");
      var num2 = player.countCards("h", (card) => player.hasValueTarget(card));
      var num3 = player.getHandcardLimit();
      if (player.isDamaged()) {
        return num2 > 1 || num1 - num2 - num3 > 0;
      } else {
        return num2 > 2 + Math.max(0, 3 - player.hp) || player.hp > 2 && num1 - num2 - num3 > 2;
      }
    },
    async content(event, trigger, player) {
      player.loseMaxHp();
      player.addTempSkill("dcqinghuang_add");
      player.addMark("dcqinghuang_add", 1, false);
    },
    ai: {
      combo: "dctaji"
    },
    subSkill: {
      add: {
        charlotte: true,
        onremove: true
      }
    }
  },
  //孟节
  dcyinlu: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    locked: false,
    derivation: ["dcyinlu_lequan", "dcyinlu_huoxi", "dcyinlu_zhangqi", "dcyinlu_yunxiang"],
    global: ["dcyinlu_lequan", "dcyinlu_huoxi", "dcyinlu_zhangqi", "dcyinlu_yunxiang"],
    group: "dcyinlu_move",
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    hasMark(target) {
      return lib.skill.dcyinlu.derivation.some((i) => target.hasMark(i));
    },
    async content(event, trigger, player) {
      var _a;
      const marks = lib.skill.dcyinlu.derivation.slice(0, 3);
      const num = Math.min(3, game.countPlayer());
      const result = await player.chooseTarget({
        prompt: `\u5F15\u8DEF\uFF1A\u4EE4${get.cnNumber(num)}\u540D\u89D2\u8272\u5206\u522B\u83B7\u5F97\u3016\u5F15\u8DEF\u3017\u6807\u8BB0`,
        forced: true,
        selectTarget: num,
        complexTarget: true,
        targetprompt: () => {
          return get.translation(lib.skill.dcyinlu.derivation[ui.selected.targets.length - 1]);
        },
        ai(target) {
          var _a2;
          const player2 = get.player();
          if (((_a2 = ui.selected.targets) == null ? void 0 : _a2.length) == 2) {
            return get.effect(target, { name: "losehp" }, player2, player2);
          }
          return get.attitude(player2, target);
        }
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
        const targets = result.targets;
        player.line(targets);
        for (let i = 0; i < targets.length; i++) {
          targets[i].addMark(marks[i]);
          if (player != targets[i] && targets[i].identityShown) {
            if (get.mode() != "identity" || player.identity != "nei") {
              player.addExpose(0.3);
            }
          }
        }
        const target = targets.randomGet();
        if (num < 3) {
          target.addMark(marks[2]);
        }
        if (num < 2) {
          target.addMark(marks[1]);
        }
      }
      player.addMark("dcyinlu_yunxiang", 1);
      player.addMark("dcyinlu_xiang", 1);
      game.log(player, "\u83B7\u5F97\u4E861\u70B9\u82B8\u9999\u503C");
    },
    subSkill: {
      move: {
        audio: "dcyinlu",
        trigger: {
          player: "phaseZhunbeiBegin",
          global: "die"
        },
        direct: true,
        filter(event, player) {
          if (event.name == "die") {
            return lib.skill.dcyinlu.hasMark(event.player);
          }
          return game.hasPlayer((current) => {
            return lib.skill.dcyinlu.hasMark(current);
          });
        },
        async content(event, trigger, player) {
          var _a;
          if (trigger.name != "die") {
            if (_status.connectMode) {
              game.broadcastAll(function() {
                _status.noclearcountdown = true;
              });
            }
            try {
              const targetResult = await player.chooseTarget(get.prompt("dcyinlu_move"), "\u79FB\u52A8\u4E00\u540D\u89D2\u8272\u7684\u3016\u5F15\u8DEF\u3017\u6807\u8BB0", 2, (card, player2, target) => {
                if (ui.selected.targets.length == 0) {
                  return lib.skill.dcyinlu.hasMark(target);
                }
                return true;
              }).set("ai", (target) => {
                const player2 = _status.event.player;
                if (ui.selected.targets.length == 0) {
                  const owned2 = lib.skill.dcyinlu.derivation.filter((i) => target.hasMark(i));
                  const att = get.attitude(player2, target);
                  if (att > 0) {
                    if (owned2.includes("dcyinlu_zhangqi")) {
                      return target.hasCard({ suit: "spade" }, "he") ? 5 : 10;
                    }
                    if (owned2.includes("dcyinlu_lequan") && target.isHealthy() && game.hasPlayer((current) => {
                      return current != target && get.recoverEffect(current, player2, player2) > 0;
                    })) {
                      return 2;
                    }
                    return 0;
                  }
                  if (att < 0) {
                    if (owned2.some((i) => i != "dcyinlu_zhangqi")) {
                      return 8;
                    }
                    return 0;
                  }
                  if (owned2.includes("dcyinlu_zhangqi") && game.hasPlayer((current) => {
                    return current != target && get.effect(current, { name: "losehp" }, player2, player2) > 0;
                  })) {
                    return 3;
                  }
                  return 1;
                } else {
                  const targetx = ui.selected.targets[0];
                  const att = get.attitude(player2, targetx), att2 = get.attitude(player2, target);
                  const owned2 = lib.skill.dcyinlu.derivation.filter((i) => targetx.hasMark(i));
                  if (att > 0) {
                    if (owned2.includes("dcyinlu_zhangqi")) {
                      return -att2;
                    }
                    if (owned2.includes("dcyinlu_lequan")) {
                      return get.recoverEffect(target, player2, player2);
                    }
                  } else if (att < 0) {
                    if (owned2.some((i) => i != "dcyinlu_zhangqi")) {
                      return att2;
                    }
                  } else {
                    if (owned2.includes("dcyinlu_zhangqi")) {
                      return get.effect(target, { name: "losehp" }, player2, player2);
                    }
                    return att2;
                  }
                }
                return Math.random();
              }).set("complexTarget", true).forResult();
              if (!(targetResult == null ? void 0 : targetResult.bool) || !((_a = targetResult.targets) == null ? void 0 : _a.length)) {
                return;
              }
              const marks = lib.skill.dcyinlu.derivation;
              const targets = targetResult.targets;
              const owned = marks.filter((mark2) => targets[0].hasMark(mark2));
              let mark;
              if (owned.length == 1) {
                mark = owned[0];
              } else {
                const controlResult = await player.chooseControl(owned).set("prompt", "\u5F15\u8DEF\uFF1A\u9009\u62E9\u8981\u79FB\u52A8" + get.translation(targets[0]) + "\u7684\u6807\u8BB0").set(
                  "choiceList",
                  owned.map((mark2) => {
                    return '<div class="skill">\u3010' + get.translation(mark2) + "\u3011</div><div>" + lib.translate[mark2 + "_info"] + "</div>";
                  })
                ).set("displayIndex", false).set("ai", () => {
                  return _status.event.choice;
                }).set(
                  "choice",
                  (function() {
                    const att = get.attitude(player, targets[0]), att2 = get.attitude(player, targets[1]);
                    if (att > 0) {
                      if (owned.includes("dcyinlu_zhangqi") && att2 < 0) {
                        return "dcyinlu_zhangqi";
                      }
                      if (owned.includes("dcyinlu_lequan") && att2 > 0) {
                        return "dcyinlu_lequan";
                      }
                    } else if (att < 0) {
                      const marksx = owned.filter((i) => i != "dcyinlu_zhangqi");
                      if (marksx.length && att2 > 0) {
                        return marksx[0];
                      }
                      return owned[0];
                    } else {
                      if (owned.includes("dcyinlu_zhangqi")) {
                        return "dcyinlu_zhangqi";
                      }
                    }
                    if (owned.length > 1) {
                      owned.remove("dcyinlu_zhangqi");
                    }
                    return owned[0];
                  })()
                ).forResult();
                mark = controlResult.control;
              }
              const count = targets[0].countMark(mark);
              player.logSkill("dcyinlu_move", targets, false);
              player.line2(targets, mark == "dcyinlu_zhangqi" ? "fire" : "green");
              targets[1].addMark(mark, count);
              if (mark == "dcyinlu_yunxiang") {
                targets[1].addMark("dcyinlu_xiang", targets[0].countMark("dcyinlu_xiang"));
              }
              targets[0].removeMark(mark, count);
              if (player != targets[1] && targets[1].identityShown) {
                if (get.mode() != "identity" || player.identity != "nei") {
                  player.addExpose(0.3);
                }
              }
              return;
            } finally {
              if (_status.connectMode) {
                game.broadcastAll(function() {
                  delete _status.noclearcountdown;
                  game.stopCountChoose();
                });
              }
            }
          }
          event.marks = lib.skill.dcyinlu.derivation.filter((mark) => trigger.player.hasMark(mark));
          while (event.marks.length) {
            const mark = event.marks[0];
            const result = await player.chooseTarget("\u5F15\u8DEF\uFF1A\u662F\u5426\u8F6C\u79FB\u201C" + get.translation(mark) + "\u201D\u6807\u8BB0\uFF1F").set("ai", (target) => {
              const player2 = _status.event.player, mark2 = _status.event.mark;
              if (mark2 == "dcyinlu_zhangqi") {
                return get.effect(target, { name: "losehp" }, player2, player2) + 0.1;
              }
              if (mark2 == "dcyinlu_lequan") {
                return get.recoverEffect(target, player2, player2) + get.attitude(player2, target) / 5;
              }
              return get.attitude(player2, target);
            }).set("mark", mark).forResult();
            if (result.bool) {
              const target = result.targets[0];
              player.logSkill("dcyinlu_move", target);
              const count = trigger.player.countMark(mark);
              target.addMark(mark, count);
              if (mark == "dcyinlu_yunxiang") {
                target.addMark("dcyinlu_xiang", trigger.player.countMark("dcyinlu_xiang"));
              }
              trigger.player.removeMark(mark, count, false);
              if (player != target && target.identityShown) {
                if (get.mode() != "identity" || player.identity != "nei") {
                  player.addExpose(0.3);
                }
              }
            }
            event.marks.shift();
          }
        }
      },
      lequan: {
        trigger: { player: "phaseJieshuBegin" },
        direct: true,
        charlotte: true,
        filter(event, player) {
          return player.hasMark("dcyinlu_lequan") && game.hasPlayer((current) => current.hasSkill("dcyinlu"));
        },
        marktext: "\u4E50",
        intro: {
          name: "\u4E50\u6CC9",
          name2: "\u4E50\u6CC9",
          markcount: () => 0,
          content: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u2666\u724C\uFF0C\u7136\u540E\u56DE\u590D1\u70B9\u4F53\u529B\u3002"
        },
        async content(event, trigger, player) {
          const result = await player.chooseToDiscard("\u4E50\u6CC9\uFF1A\u662F\u5426\u5F03\u7F6E\u4E00\u5F20\u2666\u724C\uFF0C\u7136\u540E\u56DE\u590D1\u70B9\u4F53\u529B\uFF1F", { suit: "diamond" }, "he").set("ai", (card) => {
            if (_status.event.goon) {
              return 7 - get.value(card);
            }
            return 0;
          }).set("logSkill", "dcyinlu_lequan").set("goon", get.recoverEffect(player, player)).forResult();
          if (result.bool) {
            await player.recover();
          }
        }
      },
      huoxi: {
        trigger: { player: "phaseJieshuBegin" },
        direct: true,
        charlotte: true,
        filter(event, player) {
          return player.hasMark("dcyinlu_huoxi") && game.hasPlayer((current) => current.hasSkill("dcyinlu"));
        },
        marktext: "\u85FF",
        intro: {
          name: "\u85FF\u6EAA",
          name2: "\u85FF\u6EAA",
          markcount: () => 0,
          content: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u2665\u724C\uFF0C\u7136\u540E\u6478\u4E24\u5F20\u724C\u3002"
        },
        async content(event, trigger, player) {
          const result = await player.chooseToDiscard("\u85FF\u6EAA\uFF1A\u662F\u5426\u5F03\u7F6E\u4E00\u5F20\u2665\u724C\uFF0C\u7136\u540E\u6478\u4E24\u5F20\u724C\uFF1F", { suit: "heart" }, "he").set("ai", (card) => {
            return 6 - get.value(card);
          }).set("logSkill", "dcyinlu_huoxi").forResult();
          if (result.bool) {
            await player.draw(2);
          }
        }
      },
      zhangqi: {
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        direct: true,
        charlotte: true,
        filter(event, player) {
          return player.hasMark("dcyinlu_zhangqi") && game.hasPlayer((current) => current.hasSkill("dcyinlu"));
        },
        marktext: "\u7634",
        intro: {
          name: "\u7634\u6C14",
          name2: "\u7634\u6C14",
          markcount: () => 0,
          content: "\u9501\u5B9A\u6280\u3002\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u987B\u5F03\u7F6E\u4E00\u5F20\u2660\u724C\uFF0C\u5426\u5219\u5931\u53BB1\u70B9\u4F53\u529B\u3002"
        },
        async content(event, trigger, player) {
          const result = await player.chooseToDiscard("\u7634\u6C14\uFF1A\u5F03\u7F6E\u4E00\u5F20\u2660\u724C\uFF0C\u6216\u5931\u53BB1\u70B9\u4F53\u529B", { suit: "spade" }, "he").set("ai", (card) => {
            if (_status.event.goon) {
              return 7 - get.value(card);
            }
            return 0;
          }).set("logSkill", "dcyinlu_zhangqi").set("goon", get.effect(player, { name: "losehp" }, player) < 0).forResult();
          if (!result.bool) {
            player.logSkill("dcyinlu_zhangqi");
            await player.loseHp();
          }
        }
      },
      yunxiang: {
        trigger: { player: ["phaseJieshuBegin", "damageBegin4"] },
        direct: true,
        charlotte: true,
        filter(event, player) {
          if (!game.hasPlayer((current) => current.hasSkill("dcyinlu"))) {
            return false;
          }
          if (event.name == "phaseJieshu") {
            return player.hasMark("dcyinlu_yunxiang");
          }
          return player.hasMark("dcyinlu_yunxiang") && player.hasMark("dcyinlu_xiang");
        },
        onremove(player) {
          delete player.storage.dcyinlu_xiang;
        },
        marktext: "\u82B8",
        intro: {
          name: "\u82B8\u9999",
          name2: "\u82B8\u9999",
          markcount(storage, player) {
            return player.countMark("dcyinlu_xiang");
          },
          content(storage, player) {
            return "\u2460\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u2663\u724C\uFF0C\u83B7\u5F971\u70B9\u201C\u82B8\u9999\u201D\u503C\u3002\u2461\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6263\u51CF\u6240\u6709\u201C\u82B8\u9999\u201D\u503C\uFF0C\u51CF\u5C11\u7B49\u91CF\u7684\u4F24\u5BB3\u3002<li>\u5F53\u524D\u82B8\u9999\u503C\uFF1A" + player.countMark("dcyinlu_xiang");
          }
        },
        async content(event, trigger, player) {
          let result;
          if (trigger.name == "phaseJieshu") {
            result = await player.chooseToDiscard("\u82B8\u9999\uFF1A\u662F\u5426\u5F03\u7F6E\u4E00\u5F20\u2663\u724C\uFF0C\u83B7\u5F971\u679A\u201C\u9999\u201D\uFF1F", { suit: "club" }, "he").set("ai", (card) => {
              return 6 - get.value(card) + 2.5 * _status.event.player.countMark("dcyinlu_xiang");
            }).set("logSkill", "dcyinlu_yunxiang").forResult();
          } else {
            result = await player.chooseBool("\u82B8\u9999\uFF1A\u662F\u5426\u79FB\u53BB\u6240\u6709\u201C\u9999\u201D\uFF0C\u4EE4\u6B64\u4F24\u5BB3-" + player.countMark("dcyinlu_xiang") + "\uFF1F").set("ai", () => {
              return _status.event.bool;
            }).set("bool", get.damageEffect(player, trigger.source, player) < 0).forResult();
          }
          if (result.bool) {
            if (trigger.name == "phaseJieshu") {
              player.addMark("dcyinlu_xiang", 1, false);
              game.log(player, "\u83B7\u5F97\u4E861\u70B9\u82B8\u9999\u503C");
            } else {
              player.logSkill("dcyinlu_yunxiang");
              var num = player.countMark("dcyinlu_xiang");
              player.removeMark("dcyinlu_xiang", num, false);
              game.log(player, "\u6263\u51CF\u4E86", num, "\u70B9\u82B8\u9999\u503C");
              trigger.num = Math.max(0, trigger.num - num);
            }
          }
        }
      }
    }
  },
  dcyouqi: {
    audio: 2,
    trigger: { global: "loseAfter" },
    filter(event, player) {
      if (event.getParent(3).name.indexOf("dcyinlu_") != 0 || player == event.player) {
        return false;
      }
      return true;
    },
    derivation: "dcyouqi_faq",
    direct: true,
    forced: true,
    async content(event, trigger, player) {
      if (Math.random() < 1.25 - 0.25 * get.distance(player, trigger.player) || get.isLuckyStar(player)) {
        player.logSkill("dcyouqi");
        player.gain(trigger.cards.filterInD("d"), "gain2");
      }
    },
    ai: {
      combo: "dcyinlu"
    }
  },
  //孙资刘放
  dcqinshen: {
    audio: 2,
    trigger: { player: "phaseDiscardEnd" },
    frequent: true,
    prompt2() {
      return "\u6478" + get.cnNumber(lib.skill.dcqinshen.getNum()) + "\u5F20\u724C";
    },
    getNum() {
      const list = lib.suit.slice();
      const suit = get.discarded().map((c) => get.suit(c, false));
      list.removeArray(suit);
      return list.length;
    },
    filter(event, player) {
      return lib.skill.dcqinshen.getNum() > 0;
    },
    async content(event, trigger, player) {
      await player.draw(lib.skill.dcqinshen.getNum());
    }
  },
  dcweidang: {
    audio: 2,
    trigger: { global: "phaseJieshuBegin" },
    /**
     * @deprecated
     */
    getLength: (card) => get.cardNameLength(card),
    filter(event, player) {
      const num = lib.skill.dcqinshen.getNum();
      return event.player != player && (_status.connectMode ? player.countCards("he") : player.hasCard((card) => get.cardNameLength(card) == num, "he"));
    },
    async cost(event, trigger, player) {
      const num = lib.skill.dcqinshen.getNum();
      event.result = await player.chooseCard(get.prompt(event.skill), "\u5C06\u4E00\u5F20\u5B57\u6570\u4E3A" + num + "\u7684\u724C\u7F6E\u4E8E\u724C\u5806\u5E95\uFF0C\u7136\u540E\u83B7\u5F97\u4E00\u5F20\u5B57\u6570\u4E3A" + num + "\u7684\u724C\u3002\u82E5\u4F60\u80FD\u4F7F\u7528\u6B64\u724C\uFF0C\u4F60\u4F7F\u7528\u4E4B\u3002", "he", (card, player2, target) => {
        return get.cardNameLength(card) == _status.event.num;
      }).set("num", num).set("ai", (card) => {
        return 5 - get.value(card);
      }).forResult();
    },
    async content(event, trigger, player) {
      const { cards } = event;
      const num = lib.skill.dcqinshen.getNum();
      game.broadcastAll(function(player2) {
        const cardx = ui.create.card();
        cardx.classList.add("infohidden");
        cardx.classList.add("infoflip");
        player2.$throw(cardx, 1e3, "nobroadcast");
      }, player);
      await player.lose(cards, ui.cardPile);
      await game.delayx();
      const card = get.cardPile((cardx) => get.cardNameLength(cardx) == num);
      if (card) {
        await player.gain(card, "gain2");
        if (player.hasUseTarget(card)) {
          await player.chooseUseTarget(card, true);
        }
      }
    }
  },
  //三袁
  dcneifa: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    async content(event, trigger, player) {
      await player.draw(3);
      const result = await player.chooseToDiscard(true, "he").set("ai", function(cardx) {
        const player2 = _status.event.player;
        let num = 0;
        let hs = player2.getCards("h");
        const muniu = player2.getEquip("muniu");
        if (muniu && muniu.cards) {
          hs = hs.concat(muniu.cards);
        }
        if (get.type(cardx) == "basic") {
          const shas = hs.filter(function(card) {
            return card != cardx && get.name(card, player2) == "sha" && player2.hasValueTarget(card, false);
          });
          const numx = player2.countCards("h", function(card) {
            return get.type2(card, player2) == "trick";
          });
          num += Math.min(numx, Math.max(0, shas.length - player2.getCardUsable("sha"))) * 0.65;
          num += Math.min(
            player2.getCardUsable("sha") + numx,
            shas.filter(function(card) {
              return game.countPlayer(function(current) {
                return player2.canUse(card, current) && get.effect(current, card, player2, player2) > 0;
              }) > 1;
            }).length
          ) * 1.1;
          const taos = Math.min(
            player2.maxHp - player2.hp,
            hs.filter(function(card) {
              return cardx != card && get.name(card, player2) == "tao";
            }).length
          );
          num += taos * player2.getDamagedHp() * 1.2;
        } else if (get.type2(cardx) == "trick") {
          const numx = Math.sqrt(
            Math.min(
              5,
              player2.countCards("h", function(card) {
                return get.type(card, null, player2) == "basic";
              })
            )
          );
          num += hs.filter(function(card) {
            return card != cardx && get.type2(card) == "trick" && player2.hasValueTarget(card);
          }).length * 0.65;
        } else {
          num = 4;
        }
        return num * 1.5 - get.value(cardx);
      }).forResult();
      if (result.bool && result.cards && result.cards.length && get.type(result.cards[0]) != "equip") {
        const name = get.type(result.cards[0]) == "basic" ? "dcneifa_basic" : "dcneifa_trick";
        player.addTempSkill(name, "phaseUseAfter");
        const num = Math.min(
          5,
          player.countCards("h", function(cardx) {
            const type = get.type(cardx, null, player);
            return name == "dcneifa_basic" != (type == "basic") && type != "equip";
          })
        );
        if (num > 0) {
          player.addMark(name, num, false);
        } else {
          player.storage[name] = 0;
        }
      }
    },
    ai: {
      threaten: 2.33
    }
  },
  dcneifa_basic: {
    mark: true,
    marktext: "\u4F10",
    onremove: true,
    intro: {
      name: "\u5185\u4F10 - \u57FA\u672C\u724C",
      content: "\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u9526\u56CA\u724C\uFF0C\u4F7F\u7528\u3010\u6740\u3011\u9009\u62E9\u76EE\u6807\u65F6\u53EF\u4EE5\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807\u4E14\u4F7F\u7528\u3010\u6740\u3011\u7684\u76EE\u6807\u6B21\u6570\u4E0A\u9650+#\u3002"
    },
    mod: {
      cardEnabled(card, player) {
        if (get.type(card, "trick") == "trick") {
          return false;
        }
      },
      cardSavable(card, player) {
        if (get.type(card, "trick") == "trick") {
          return false;
        }
      },
      cardUsable(card, player, num) {
        if (card.name == "sha") {
          return num + player.countMark("dcneifa_basic");
        }
      }
    },
    trigger: { player: "useCard2" },
    sourceSkill: "dcneifa",
    filter(event, player) {
      if (event.card.name != "sha") {
        return false;
      }
      return game.hasPlayer(function(current) {
        return !event.targets.includes(current) && player.canUse(event.card, current, false);
      });
    },
    direct: true,
    async content(event, trigger, player) {
      let result;
      result = await player.chooseTarget(get.prompt("dcneifa"), "\u4E3A" + get.translation(trigger.card) + "\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807", (card, currentPlayer, target) => {
        return !get.event().targets.includes(target) && currentPlayer.canUse(get.event().card, target, false);
      }).set("targets", trigger.targets).set("ai", (target) => get.effect(target, get.event().card, get.player(), get.player())).set("card", trigger.card).forResult();
      if (!result.bool) {
        return;
      }
      if (!event.isMine() && !event.isOnline()) {
        await game.delayx();
      }
      event.targets = result.targets;
      player.logSkill("dcneifa", event.targets);
      trigger.targets.addArray(event.targets);
    }
  },
  dcneifa_trick: {
    trigger: { player: "useCard2" },
    direct: true,
    mark: true,
    marktext: "\u4F10",
    onremove: true,
    mod: {
      cardEnabled(card, player) {
        if (get.type(card) == "basic") {
          return false;
        }
      },
      cardSavable(card, player) {
        if (get.type(card) == "basic") {
          return false;
        }
      }
    },
    intro: {
      name: "\u5185\u4F10 - \u9526\u56CA\u724C",
      content: "\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u57FA\u672C\u724C\uFF0C\u4E14\u4F7F\u7528\u666E\u901A\u9526\u56CA\u724C\u9009\u62E9\u76EE\u6807\u65F6\u53EF\u4EE5\u589E\u52A0\u6216\u51CF\u5C11\u4E00\u4E2A\u76EE\u6807\u3002"
    },
    sourceSkill: "dcneifa",
    filter(event, player) {
      if (get.type(event.card) != "trick") {
        return false;
      }
      if (event.targets && event.targets.length > 0) {
        return true;
      }
      var info = get.info(event.card);
      if (info.allowMultiple == false) {
        return false;
      }
      if (event.targets && !info.multitarget) {
        if (game.hasPlayer(function(current) {
          return !event.targets.includes(current) && lib.filter.targetEnabled2(event.card, player, current);
        })) {
          return true;
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      const prompt2 = "\u4E3A" + get.translation(trigger.card) + "\u589E\u52A0\u6216\u51CF\u5C11\u4E00\u4E2A\u76EE\u6807";
      const result = await player.chooseTarget(get.prompt("dcneifa"), function(card, player2, target) {
        player2 = _status.event.player;
        if (_status.event.targets.includes(target)) {
          return true;
        }
        return lib.filter.targetEnabled2(_status.event.card, player2, target);
      }).set("prompt2", prompt2).set("ai", function(target) {
        const trigger2 = _status.event.getTrigger();
        const player2 = _status.event.player;
        return get.effect(target, trigger2.card, player2, player2) * (_status.event.targets.includes(target) ? -1 : 1);
      }).set("targets", trigger.targets).set("card", trigger.card).forResult();
      if (!result.bool) {
        return;
      }
      if (!event.isMine() && !event.isOnline()) {
        await game.delayx();
      }
      const targets = result.targets;
      player.logSkill("dcneifa", targets);
      if (trigger.targets.includes(targets[0])) {
        trigger.targets.removeArray(targets);
      } else {
        trigger.targets.addArray(targets);
      }
    }
  },
  //桥蕤
  dcaishou: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.hasCard((card) => card.hasGaintag("dcaishou_tag"), "h");
    },
    forced: true,
    locked: false,
    group: ["dcaishou_draw", "dcaishou_lose"],
    subfrequent: ["draw"],
    async content(event, trigger, player) {
      await player.discard(player.getCards("h", (card) => card.hasGaintag("dcaishou_tag")));
      let len = 0;
      for (const evt of player.getHistory("lose", (evt2) => evt2.getParent(2) === event)) {
        len += evt.cards.length;
      }
      if (len > Math.max(0, player.hp) && player.maxHp < 9) {
        await player.gainMaxHp();
      }
    },
    subSkill: {
      draw: {
        audio: "dcaishou",
        trigger: { player: "phaseJieshuBegin" },
        frequent(event, player) {
          return player.maxHp > 1;
        },
        prompt2(event, player) {
          return "\u6478" + get.cnNumber(player.maxHp) + "\u5F20\u724C\uFF0C\u79F0\u4E3A\u201C\u9698\u201D";
        },
        check(event, player) {
          return player.maxHp > 1;
        },
        async content(event, trigger, player) {
          const next = player.draw(player.maxHp);
          next.gaintag.add("dcaishou_tag");
          await next;
        }
      },
      lose: {
        audio: "dcaishou",
        trigger: {
          player: "loseAfter",
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        forced: true,
        locked: false,
        filter(event, player) {
          if (player == _status.currentPhase) {
            return false;
          }
          var evt = event.getl(player);
          if (!evt || !evt.hs || !evt.hs.length || player.hasCard((card) => card.hasGaintag("dcaishou_tag"), "h")) {
            return false;
          }
          if (event.name == "lose") {
            for (var i in event.gaintag_map) {
              if (event.gaintag_map[i].includes("dcaishou_tag")) {
                return true;
              }
            }
            return false;
          }
          return player.hasHistory("lose", function(evt2) {
            if (event != evt2.getParent()) {
              return false;
            }
            for (var i2 in evt2.gaintag_map) {
              if (evt2.gaintag_map[i2].includes("dcaishou_tag")) {
                return true;
              }
            }
            return false;
          });
        },
        async content(event, trigger, player) {
          player.loseMaxHp();
        }
      }
    }
  },
  dcsaowei: {
    audio: 2,
    trigger: { global: "useCardAfter" },
    filter(event, player) {
      return event.player != player && event.card.name == "sha" && event.targets.length && !event.targets.includes(player) && event.targets.every((current) => player.inRange(current) && current.isIn()) && player.hasCard((card) => card.hasGaintag("dcaishou_tag"), "h");
    },
    direct: true,
    clearTime: true,
    async content(event, trigger, player) {
      player.addTempSkill("dcsaowei_gain");
      const next = player.chooseToUse();
      next.set("openskilldialog", "\u626B\u56F4\uFF1A\u662F\u5426\u5C06\u4E00\u5F20\u201C\u9698\u201D\u5F53\u505A\u3010\u6740\u3011\u5BF9" + get.translation(trigger.targets) + "\u4F7F\u7528\uFF1F");
      next.set("norestore", true);
      next.set("_backupevent", `${event.name}_backup`);
      next.set("custom", {
        add: {},
        replace: { window() {
        } }
      });
      next.backup(`${event.name}_backup`);
      next.set("targetRequired", true);
      next.set("complexTarget", true);
      next.set("complexSelect", true);
      next.set("filterTarget", function(card, player2, target) {
        if (!_status.event.targets.includes(target)) {
          return false;
        }
        return lib.filter.filterTarget.apply(this, arguments);
      });
      next.set("selectTarget", -1);
      next.set("targets", trigger.targets);
      next.set("addCount", false);
      next.set("logSkill", event.name);
      await next;
    },
    ai: { combo: "dcaishou" },
    subSkill: {
      backup: {
        viewAs: { name: "sha" },
        filterCard(card, player) {
          return get.itemtype(card) == "card" && card.hasGaintag("dcaishou_tag");
        },
        position: "h",
        selectCard: 1,
        ai1(card) {
          const player = get.player();
          if (player.isHealthy() && player.hasSkill("dcaishou") && player.countCards("h", (card2) => card2.hasGaintag("dcaishou_tag")) == 1) {
            return 0;
          }
          let eff = 0;
          for (const target of get.event().targets || []) {
            eff += get.effect(target, get.autoViewAs({ name: "sha" }, [card]), player, player);
          }
          if (eff > 0) {
            return 6.5 + eff / 10 - get.value(card);
          }
          return 0;
        },
        log: false,
        manualConfirm: true
      },
      gain: {
        audio: "dcsaowei",
        charlotte: true,
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          return event.skill == "dcsaowei_backup" && player.hasHistory("sourceDamage", (evt) => evt.card == event.card);
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const cards = trigger.cards.filterInD();
          if (cards.length > 0) {
            await player.gain(cards, "gain2");
          }
        }
      }
    }
  },
  //向朗
  dckanji: {
    audio: 2,
    enable: "phaseUse",
    usable: 2,
    filter(event, player) {
      return player.countCards("h");
    },
    async content(event, trigger, player) {
      await player.showHandcards();
      const suits = /* @__PURE__ */ new Set();
      const cards = player.getCards("h");
      for (const card of cards) {
        suits.add(get.suit(card));
      }
      if (suits.size === cards.length) {
        player.draw(2);
        event.suitsLength = suits.size;
        player.addTempSkill("dckanji_check");
      }
    },
    subSkill: {
      check: {
        trigger: { player: "gainAfter" },
        filter(event, player) {
          if (event.getParent(2).name != "dckanji") {
            return false;
          }
          var len = event.getParent(2).suitsLength;
          var suits = [];
          player.getCards("h", (card) => suits.add(get.suit(card)));
          return suits.length >= 4 && len < 4;
        },
        charlotte: true,
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          player.skip("phaseDiscard");
          game.log(player, "\u8DF3\u8FC7\u4E86", "#y\u5F03\u724C\u9636\u6BB5");
        }
      }
    },
    ai: {
      order: 9,
      result: {
        player(player, target) {
          var count = player.countCards("h");
          if (count > 4) {
            return false;
          }
          var suits = [];
          player.getCards("h", (card) => suits.add(get.suit(card)));
          return suits.length == count ? 1 : 0;
        }
      }
    }
  },
  dcqianzheng: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    usable: 2,
    filter(event, player) {
      return event.player != player && (get.type(event.card) == "trick" || event.card.name == "sha") && player.countCards("he") > 1;
    },
    preHidden: true,
    async cost(event, trigger, player) {
      const str = "\uFF0C\u82E5\u91CD\u94F8\u7684\u724C\u4E2D\u6CA1\u6709" + get.translation(get.type2(trigger.card)) + "\u724C\uFF0C\u4F60\u4E8E" + get.translation(trigger.cards) + "\u8FDB\u5165\u5F03\u724C\u5806\u540E\u83B7\u5F97\u4E4B";
      event.result = await player.chooseCard(get.prompt(event.skill), "\u91CD\u94F8\u4E24\u5F20\u724C" + (trigger.cards.length ? str : "") + "\u3002", 2, "he", lib.filter.cardRecastable).set("ai", (card) => {
        var val = get.value(card);
        if (get.type2(card) == _status.event.type) {
          val += 0.5;
        }
        return 6 - val;
      }).setHiddenSkill(event.skill).set("type", get.type2(trigger.card)).forResult();
    },
    async content(event, trigger, player) {
      if (event.cards.every((card) => get.type2(card) != get.type2(trigger.card))) {
        trigger.getParent().dcqianzheng = true;
        player.addTempSkill("dcqianzheng_gain");
      }
      await player.recast(event.cards);
    },
    subSkill: {
      gain: {
        trigger: { global: "cardsDiscardAfter" },
        filter(event, player) {
          var evt = event.getParent();
          if (evt.name != "orderingDiscard") {
            return false;
          }
          return evt.relatedEvent.dcqianzheng && evt.relatedEvent.cards.filterInD("d").length;
        },
        charlotte: true,
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const evt = trigger.getParent().relatedEvent;
          player.gain(evt.cards.filterInD("d"), "gain2");
        }
      }
    }
  },
  //秦朗
  dchaochong: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      return player.getHandcardLimit() != player.countCards("h");
    },
    direct: true,
    locked: false,
    async content(event, trigger, player) {
      var del = player.getHandcardLimit() - player.countCards("h");
      event.delta = del;
      if (del > 0) {
        const result = await player.chooseBool(get.prompt("dchaochong"), "\u6478" + get.cnNumber(Math.min(5, del)) + "\u5F20\u724C\uFF0C\u7136\u540E\u4EE4\u4F60\u7684\u624B\u724C\u4E0A\u9650-1").set("ai", () => {
          var player2 = _status.event.player;
          if (player2.isPhaseUsing() && player2.hasCard((cardx) => player2.hasUseTarget(cardx) && player2.hasValueTarget(cardx), "hs")) {
            return false;
          }
          return true;
        }).forResult();
        if (result.bool) {
          player.logSkill("dchaochong");
          player.draw(Math.min(5, event.delta));
          lib.skill.dchaochong.change(player, -1);
        }
      } else if (del < 0) {
        const result = await player.chooseToDiscard(get.prompt("dchaochong"), "\u5F03\u7F6E" + get.cnNumber(-del) + "\u5F20\u624B\u724C\uFF0C\u7136\u540E\u4EE4\u4F60\u7684\u624B\u724C\u4E0A\u9650+1", -del, "allowChooseAll").set("ai", (card) => {
          var player2 = _status.event.player;
          if (player2.isPhaseUsing() && player2.hasCard((cardx) => player2.hasValueTarget(cardx), "hs")) {
            return 6 - player2.getUseValue(card);
          }
          return 5 - get.value(card);
        }).set("logSkill", "dchaochong").forResult();
        if (result.bool) {
          lib.skill.dchaochong.change(player, 1);
        }
      }
    },
    change(player, num) {
      if (typeof player.storage.dchaochong !== "number") {
        player.storage.dchaochong = 0;
      }
      if (!num) {
        return;
      }
      player.storage.dchaochong += num;
      player.markSkill("dchaochong");
      game.log(player, "\u7684\u624B\u724C\u4E0A\u9650", "#g" + (num > 0 ? "+" : "") + num);
    },
    markimage: "image/card/handcard.png",
    intro: {
      content(storage, player) {
        var num = player.storage.dchaochong;
        return "\u624B\u724C\u4E0A\u9650" + (num >= 0 ? "+" : "") + num;
      }
    },
    mod: {
      maxHandcard(player, num) {
        return num + player.countMark("dchaochong");
      }
    },
    ai: { threaten: 2.2 }
  },
  dcjinjin: {
    audio: 2,
    trigger: {
      source: "damageSource",
      player: "damageEnd"
    },
    usable: 2,
    logTarget: "source",
    check(event, player) {
      if (typeof player.storage.dchaochong != "number" || player.storage.dchaochong == 0) {
        return true;
      }
      var evt = event.getParent("useCard");
      if (evt && evt.player == player && event.source == player) {
        return false;
      }
      if (player.isPhaseUsing() && player.storage.dchaochong == -1) {
        return true;
      }
      return Math.abs(player.storage.dchaochong) >= 2;
    },
    prompt2(event, player) {
      var str = "";
      if (typeof player.storage.dchaochong == "number" && player.storage.dchaochong != 0) {
        str += "\u91CD\u7F6E\u56E0\u3016\u4F5E\u5BA0\u3017\u589E\u52A0\u6216\u51CF\u5C11\u7684\u624B\u724C\u4E0A\u9650\uFF0C";
      }
      var num = Math.abs(player.countMark("dchaochong")) || 1;
      if (event.source && event.source.isIn()) {
        str += "\u4EE4\u4F24\u5BB3\u6765\u6E90\u5F03\u7F6E\u81F3\u591A" + get.cnNumber(num) + "\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u6478" + num + "-X\u5F20\u724C\uFF08X\u4E3A\u5176\u5F03\u7F6E\u7684\u724C\u6570\uFF09";
      } else {
        str += "\u4F60\u6478" + get.cnNumber(num) + "\u5F20\u724C";
      }
      return str;
    },
    async content(event, trigger, player) {
      const del = Math.abs(player.countMark("dchaochong")) || 1;
      event.delta = del;
      player.storage.dchaochong = 0;
      if (player.hasSkill("dchaochong", null, false, false)) {
        player.markSkill("dchaochong");
      }
      game.log(player, "\u91CD\u7F6E\u4E86\u624B\u724C\u4E0A\u9650");
      let result = { bool: false };
      if (trigger.source && trigger.source.isIn()) {
        result = await trigger.source.chooseToDiscard(get.translation(player) + "\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u77DC\u8C28\u3011", "\u5F03\u7F6E\u81F3\u591A" + get.cnNumber(del) + "\u5F20\u724C\uFF0C\u7136\u540E" + get.translation(player) + "\u6478" + del + "-X\u5F20\u724C\uFF08X\u4E3A\u4F60\u5F03\u7F6E\u7684\u724C\u6570\uFF09\u3002", [1, del], "he", "allowChooseAll").set("ai", (card) => {
          if (_status.event.goon) {
            return 5.5 - get.value(card);
          }
          return 0;
        }).set("goon", get.attitude(trigger.source, player) < 0).forResult();
      }
      let num = event.delta;
      if (result.bool) {
        num -= result.cards.length;
      }
      if (num > 0) {
        await player.draw(num);
      }
    },
    ai: {
      combo: "dchaochong",
      maixie: true,
      maixie_hp: true,
      threaten: 0.85,
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage")) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return [1, -2];
            }
            if (!target.hasFriend()) {
              return;
            }
            var num = 0;
            if (typeof target.storage.dcninchong == "number") {
              num = Math.abs(target.storage.dcninchong);
            }
            if (num <= 0) {
              return;
            }
            return [1, Math.min(1, num / 3)];
          }
        }
      }
    }
  },
  //二傅
  dcxuewei: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    direct: true,
    async content(event, trigger, player) {
      const result = await player.chooseTarget(get.prompt2("dcxuewei"), (card, player2, target2) => {
        return target2.hp <= player2.hp;
      }).set("ai", (target2) => {
        var player2 = _status.event.player;
        return get.effect(target2, { name: "tao" }, player2, player2) + 0.1;
      }).forResult();
      if (result.bool) {
        var target = result.targets[0];
        player.logSkill("dcxuewei", target);
        player.addTempSkill("dcxuewei_shelter", { player: "phaseBegin" });
        player.markAuto("dcxuewei_shelter", [target]);
      }
    },
    ai: { threaten: 1.1 },
    subSkill: {
      shelter: {
        audio: "dcxuewei",
        trigger: { global: "damageBegin4" },
        filter(event, player) {
          return player.getStorage("dcxuewei_shelter").includes(event.player);
        },
        charlotte: true,
        forced: true,
        onremove: true,
        logTarget: "player",
        marktext: "\u536B",
        intro: { content: "\u4FDD\u62A4\u5BF9\u8C61\uFF1A$" },
        async content(event, trigger, player) {
          trigger.cancel();
          await player.loseHp();
          if (trigger.player != player) {
            await game.asyncDraw([player, trigger.player]);
          } else {
            await player.draw("nodelay");
          }
          await game.delayx();
        },
        ai: {
          filterDamage: true,
          skillTagFilter(player, tag, arg) {
            if (arg && arg.player && arg.player.hasSkillTag("jueqing", false, player)) {
              return false;
            }
            return true;
          }
        }
      }
    }
  },
  dcyuguan: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      var num = player.getDamagedHp();
      if (num == 0) {
        return false;
      }
      return !game.hasPlayer((current) => {
        return current.getDamagedHp() > num;
      });
    },
    check(event, player) {
      var num = player.getDamagedHp() - 1;
      if (num <= 0) {
        return false;
      }
      return game.countPlayer((target) => {
        if (player === target) {
          return player.maxHp - player.countCards("h") - 1;
        }
        if (get.attitude(player, target) > 0) {
          return target.maxHp - target.countCards("h");
        }
        return 0;
      }) > 1;
    },
    async content(event, trigger, player) {
      await player.loseMaxHp();
      const num = player.getDamagedHp();
      if (!player.isIn() || !num) {
        return;
      }
      const result = await player.chooseTarget("\u5FA1\u5173\uFF1A\u4EE4\u81F3\u591A" + get.cnNumber(num) + "\u540D\u89D2\u8272\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650", [1, Math.min(game.countPlayer(), num)], true).set("ai", (target) => {
        return get.attitude(_status.event.player, target) * Math.max(0.1, target.maxHp - target.countCards("h"));
      }).forResult();
      if (result.bool) {
        const targets = result.targets.sortBySeat(_status.currentPhase);
        player.line(targets);
        for (const target of targets) {
          target.drawTo(target.maxHp);
        }
      }
    }
  },
  //郑浑
  dcqiangzhi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      if (target == player) {
        return false;
      }
      return target.countDiscardableCards(player, "he") + player.countDiscardableCards(player, "he") >= 3;
    },
    async content(event, trigger, player) {
      const target = event.target;
      if (target.countDiscardableCards(player, "he") + player.countDiscardableCards(player, "he") < 3) {
        return;
      }
      const dialog = [];
      dialog.push("\u5F3A\u5CD9\uFF1A\u5F03\u7F6E\u4F60\u4E0E" + get.translation(target) + "\u7684\u5171\u8BA1\u4E09\u5F20\u724C");
      if (player.countCards("h")) {
        dialog.addArray(['<div class="text center">\u4F60\u7684\u624B\u724C</div>', player.getCards("h")]);
      }
      if (player.countCards("e")) {
        dialog.addArray(['<div class="text center">\u4F60\u7684\u88C5\u5907</div>', player.getCards("e")]);
      }
      if (target.countCards("h")) {
        dialog.add('<div class="text center">' + get.translation(target) + "\u7684\u624B\u724C</div>");
        if (player.hasSkillTag("viewHandcard", null, target, true)) {
          dialog.push(target.getCards("h"));
        } else {
          dialog.push([target.getCards("h"), "blank"]);
        }
      }
      if (target.countCards("e")) {
        dialog.addArray(['<div class="text center">' + get.translation(target) + "\u7684\u88C5\u5907</div>", target.getCards("e")]);
      }
      const result = await player.chooseButton(3, true).set("createDialog", dialog).set("filterButton", (button) => {
        if (!lib.filter.canBeDiscarded(button.link, _status.event.player, get.owner(button.link))) {
          return false;
        }
        return true;
      }).set("filterOk", () => {
        return ui.selected.buttons.length == 3;
      }).set("ai", (button) => {
        const player2 = _status.event.player;
        const target2 = _status.event.getParent().target;
        const card = button.link;
        if (get.owner(card) == player2) {
          if (_status.event.damage) {
            return 15 - get.value(card);
          }
          if (player2.hp >= 3 || get.damageEffect(player2, target2, player2) >= 0 || player2.hasSkill("dcpitian") && player2.getHandcardLimit() - player2.countCards("h") >= 1 && player2.hp > 1) {
            return 0;
          }
          if (ui.selected.buttons.length == 0) {
            return 10 - get.value(card);
          }
          return 0;
        } else {
          if (_status.event.damage) {
            return 0;
          }
          return -(get.sgnAttitude(player2, target2) || 1) * get.value(card);
        }
      }).set(
        "damage",
        get.damageEffect(target, player, player) > 10 && player.countCards("he", (card) => {
          return lib.filter.canBeDiscarded(card, player, player) && get.value(card) < 5;
        }) >= 3
      ).forResult();
      if (!(result == null ? void 0 : result.bool)) {
        return;
      }
      const links = result.links;
      const list1 = [];
      const list2 = [];
      const players = [player, target];
      for (const card of links) {
        if (get.owner(card) == player) {
          list1.push(card);
        } else {
          list2.push(card);
        }
      }
      if (list1.length && list2.length) {
        await game.loseAsync({
          lose_list: [
            [player, list1],
            [target, list2]
          ],
          discarder: player
        }).setContent("discardMultiple");
      } else if (list2.length) {
        await target.discard(list2);
      } else {
        await player.discard(list1);
      }
      if (list1.length >= 3 || list2.length >= 3) {
        if (list2.length >= 3) {
          players.reverse();
        }
        players[0].line(players[1]);
        await players[1].damage(players[0]);
      }
    },
    ai: {
      expose: 0.2,
      order: 4,
      result: {
        target(player, target) {
          return get.effect(target, { name: "guohe_copy2" }, player, target) / 2 * (target.countDiscardableCards(player, "he") >= 2 ? 1.25 : 1) + get.damageEffect(target, player, target) / 3;
        }
      }
    }
  },
  dcpitian: {
    audio: 2,
    trigger: {
      player: ["loseAfter", "damageEnd"],
      global: "loseAsyncAfter"
    },
    forced: true,
    locked: false,
    group: "dcpitian_draw",
    filter(event, player) {
      if (event.name == "damage") {
        return true;
      }
      return event.type == "discard" && event.getl(player).cards2.length > 0;
    },
    async content(event, trigger, player) {
      player.addMark("dcpitian_handcard", 1, false);
      player.addSkill("dcpitian_handcard");
      game.log(player, "\u7684\u624B\u724C\u4E0A\u9650", "#y+1");
    },
    subSkill: {
      draw: {
        audio: "dcpitian",
        trigger: { player: "phaseJieshuBegin" },
        filter(event, player) {
          return player.countCards("h") < player.getHandcardLimit();
        },
        prompt2(event, player) {
          return "\u6478" + get.cnNumber(Math.min(5, player.getHandcardLimit() - player.countCards("h"))) + "\u5F20\u724C\uFF0C\u91CD\u7F6E\u56E0\u3016\u8F9F\u7530\u3017\u589E\u52A0\u7684\u624B\u724C\u4E0A\u9650";
        },
        check(event, player) {
          return player.getHandcardLimit() - player.countCards("h") > Math.min(2, player.hp - 1);
        },
        async content(event, trigger, player) {
          const num = Math.min(5, player.getHandcardLimit() - player.countCards("h"));
          if (num > 0) {
            await player.draw(num);
          }
          player.removeMark("dcpitian_handcard", player.countMark("dcpitian_handcard"), false);
          game.log(player, "\u91CD\u7F6E\u4E86", "#g\u3010\u8F9F\u7530\u3011", "\u589E\u52A0\u7684\u624B\u724C\u4E0A\u9650");
        }
      },
      handcard: {
        markimage: "image/card/handcard.png",
        intro: {
          content(storage, player) {
            return "\u624B\u724C\u4E0A\u9650+" + storage;
          }
        },
        charlotte: true,
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("dcpitian_handcard");
          }
        }
      }
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (get.tag(card, "discard")) {
            return 0.9;
          }
          if (get.tag(card, "damage")) {
            return 0.95;
          }
        }
      }
    }
  },
  //新服二赵
  dcqingren: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    frequent: true,
    filter(event, player) {
      return player.hasHistory("useSkill", (evt) => ["yizan_use", "yizan_use_backup"].includes(get.sourceSkillFor(evt)));
    },
    async content(event, trigger, player) {
      player.draw(player.getHistory("useSkill", (evt) => ["yizan_use", "yizan_use_backup"].includes(get.sourceSkillFor(evt))).length);
    },
    ai: {
      combo: "yizan_use"
    }
  },
  dclongyuan: {
    audio: "xinfu_longyuan",
    forced: true,
    juexingji: true,
    trigger: { global: "phaseEnd" },
    skillAnimation: true,
    animationColor: "orange",
    filter(event, player) {
      return player.countMark("yizan_use") >= 3;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.draw(2);
      player.recover();
      player.storage.yizan = true;
    },
    derivation: "yizan_rewrite",
    ai: { combo: "yizan_use" }
  },
  //黄皓
  dcqinqing: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    direct: true,
    filter(event, player) {
      var zhu = game.filterPlayer((current) => current.getSeatNum() == 1)[0];
      if (!zhu || !zhu.isIn()) {
        return false;
      }
      return game.hasPlayer((current) => {
        return current != player && current.inRange(zhu);
      });
    },
    seatRelated: true,
    async content(event, trigger, player) {
      const result = await player.chooseTarget(get.prompt2("dcqinqing"), function(card, player2, target2) {
        const zhu2 = game.filterPlayer((current) => current.getSeatNum() == 1)[0];
        return target2 != player2 && target2.inRange(zhu2) && target2.countDiscardableCards(player2, "he") > 0;
      }).set("ai", function(target2) {
        const zhu2 = game.filterPlayer((current) => current.getSeatNum() == 1)[0];
        const he = target2.countCards("he");
        if (get.attitude(_status.event.player, target2) > 0) {
          if (target2.countCards("h") > zhu2.countCards("h") + 1) {
            return 0.1;
          }
        } else {
          if (he > zhu2.countCards("h") + 1) {
            return 2;
          }
          if (he > 0) {
            return 1;
          }
        }
        return 0;
      }).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      event.target = target;
      player.logSkill("dcqinqing", target);
      if (target.countCards("he")) {
        await player.discardPlayerCard(target, "he", true);
      }
      const zhu = game.filterPlayer((current) => current.getSeatNum() == 1)[0];
      if (zhu && zhu.isIn()) {
        if (target.countCards("h") > zhu.countCards("h")) {
          await player.draw();
        }
      }
    }
  },
  dccunwei: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    forced: true,
    filter(event, player) {
      return get.type2(event.card) == "trick" && (event.targets.length == 1 || player.countCards("he") > 0);
    },
    async content(event, trigger, player) {
      if (trigger.targets.length == 1) {
        player.draw();
      } else if (player.countCards("he") > 0) {
        player.chooseToDiscard("he", true, "\u5B58\u754F\uFF1A\u8BF7\u5F03\u7F6E\u4E00\u5F20\u724C");
      }
    },
    ai: { halfneg: true }
  },
  //刘辟
  dcjuying: {
    audio: 2,
    trigger: { player: "phaseUseEnd" },
    filter(event, player) {
      return ["sha", "jiu"].some((name) => {
        return player.getCardUsable(name, true) > player.getHistory("useCard", (evt) => {
          return evt.getParent("phaseUse") == event && evt.card.name == name && evt.addCount !== false;
        }).length;
      });
    },
    direct: true,
    async content(event, trigger, player) {
      const result = await player.chooseButton([
        get.prompt("dcjuying"),
        [
          [
            ["sha", "\u4F60\u4E8E\u4E0B\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1"],
            ["hand", "\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+2"],
            ["draw", "\u6478\u4E09\u5F20\u724C"]
          ],
          "textbutton"
        ]
      ]).set("ai", function(button) {
        const player2 = _status.event.player;
        const choice = button.link;
        if (choice == "draw") {
          return 10;
        }
        if (choice == "sha") {
          return 9;
        }
        const del = 3 - player2.hp;
        if (choice == "hand") {
          if (del <= 0 || player2.needsToDiscard()) {
            return 8;
          }
        }
        return 0;
      }).set("selectButton", [1, 3]).forResult();
      if (!result.bool) {
        return;
      }
      player.logSkill("dcjuying");
      const choices = result.links;
      if (choices.includes("sha")) {
        player.addMark("dcjuying_sha", 1, false);
        player.addSkill("dcjuying_sha");
      }
      if (choices.includes("hand")) {
        player.addMark("dcjuying_hand", 1, false);
        player.addTempSkill("dcjuying_hand");
      }
      if (choices.includes("draw")) {
        await player.draw(3);
      }
      const num = choices.length - Math.max(0, player.hp);
      if (num > 0) {
        await player.chooseToDiscard(true, "he");
      }
    },
    ai: {
      effect: {
        player_use(card, player, target) {
          if (typeof card == "object" && player.isPhaseUsing() && ["sha", "jiu"].some((name) => {
            return card.name == name && player.getCardUsable(name) == 1 && !player.getCardUsable(name == "sha" ? "jiu" : "sha");
          })) {
            return "zeroplayertarget";
          }
        },
        target_use(card, player, target) {
          if (card.name == "jiu" && player.getCardUsable("sha") == 2) {
            return [1, 1];
          }
        }
      }
    },
    subSkill: {
      sha: {
        trigger: { player: "phaseBegin" },
        filter(event, player) {
          return player.countMark("dcjuying_sha") > 0;
        },
        silent: true,
        firstDo: true,
        charlotte: true,
        onremove: true,
        async content(event, trigger, player) {
          player.addMark("dcjuying_effect", player.countMark("dcjuying_sha"), false);
          player.addTempSkill("dcjuying_effect");
          player.removeSkill("dcjuying_sha");
        },
        intro: { content: "\u4E0B\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+#" }
      },
      effect: {
        onremove: true,
        charlotte: true,
        mod: {
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + player.countMark("dcjuying_effect");
            }
          }
        },
        intro: { content: "\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+#" }
      },
      hand: {
        onremove: true,
        charlotte: true,
        mod: {
          maxHandcard(player, num) {
            return num + 2 * player.countMark("dcjuying_hand");
          }
        }
      }
    }
  },
  //新服加强魏贾诩
  dcjianshu: {
    audio: "jianshu",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h", { color: "black" }) > 0;
    },
    filterTarget(card, player, target) {
      if (target == player) {
        return false;
      }
      if (ui.selected.targets.length) {
        return ui.selected.targets[0] != target && !ui.selected.targets[0].hasSkillTag("noCompareSource") && target.countCards("h") && !target.hasSkillTag("noCompareTarget");
      }
      return true;
    },
    targetprompt: ["\u53D1\u8D77\u8005", "\u62FC\u70B9\u76EE\u6807"],
    filterCard: { color: "black" },
    discard: false,
    lose: false,
    delay: false,
    check(card) {
      if (_status.event.player.hp == 1) {
        return 8 - get.value(card);
      }
      return 6 - get.value(card);
    },
    selectTarget: 2,
    multitarget: true,
    async content(event, trigger, player) {
      const { cards, targets } = event;
      await player.give(cards, targets[0], "give");
      if (!targets[0].canCompare(targets[1])) {
        return;
      }
      const result = await targets[0].chooseToCompare(targets[1]).forResult();
      player.addTempSkill("dcjianshu_check", "phaseUseAfter");
      if (result.bool) {
        const cards1 = targets[0].getCards("he", function(card) {
          return lib.filter.cardDiscardable(card, targets[0], "dcjianshu");
        });
        if (cards1.length > 0) {
          await targets[0].discard(cards1.randomGet());
        }
        await targets[1].loseHp();
      } else if (result.tie) {
        await targets[0].loseHp();
        await targets[1].loseHp();
      } else {
        const cards2 = targets[1].getCards("he", function(card) {
          return lib.filter.cardDiscardable(card, targets[1], "dcjianshu");
        });
        if (cards2.length > 0) {
          await targets[1].discard(cards2.randomGet());
        }
        await targets[0].loseHp();
      }
    },
    subSkill: {
      check: {
        trigger: { global: "dieAfter" },
        charlotte: true,
        forced: true,
        popup: false,
        filter(event, player) {
          return event.getParent(3).name == "dcjianshu";
        },
        async content(event, trigger, player) {
          delete player.getStat("skill").dcjianshu;
        }
      }
    },
    ai: {
      expose: 0.4,
      order: 4,
      result: {
        target(player, target) {
          if (ui.selected.targets.length) {
            return -1;
          }
          return -0.5;
        }
      }
    }
  },
  dcyongdi: {
    audio: "yongdi",
    audioname: ["xinping"],
    limited: true,
    enable: "phaseUse",
    filterTarget(card, player, target) {
      return target.hasSex("male");
    },
    animationColor: "thunder",
    skillAnimation: "legend",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const target = event.target;
      if (target.isMinMaxHp() || target.isMinHp()) {
        await target.gainMaxHp();
        await target.recover();
      }
      if (target.isMinHandcard()) {
        await target.draw(Math.min(5, target.maxHp));
      }
      await game.delayx();
    },
    ai: {
      expose: 0.3,
      order: 1,
      result: {
        target(player, target) {
          var val = 0;
          var bool1 = !game.hasPlayer((current) => current.maxHp < target.maxHp), bool2 = target.isMinHp(), bool3 = target.isMinHandcard();
          if (bool1) {
            val += 6.5;
          }
          if (bool2) {
            if (bool1) {
              target.maxHp++;
            }
            val += Math.max(0, get.recoverEffect(target, player, player));
            if (bool1) {
              target.maxHp--;
            }
          }
          if (bool3) {
            var num = Math.max(0, Math.min(5, target.maxHp + (bool1 ? 1 : 0)));
            val += 5 * num;
          }
          return val;
        }
      }
    }
  },
  //雷普
  dcsilve: {
    audio: 2,
    trigger: {
      player: "enterGame",
      global: "phaseBefore"
    },
    onremove: ["dcsilve", "dcsilve_self"],
    filter(event, player) {
      return game.hasPlayer((current) => current != player && !player.getStorage("dcsilve").includes(current)) && (event.name != "phase" || game.phaseNumber == 0);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget("\u79C1\u63A0\uFF1A\u8BF7\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272", "\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF08\u6682\u65F6\u4EC5\u4F60\u53EF\u89C1\uFF09\uFF0C\u79F0\u4E3A\u201C\u79C1\u63A0\u201D\u89D2\u8272\uFF0C\u4E14\u4F60\u83B7\u5F97\u540E\u7EED\u6548\u679C", true, (card, player2, target) => {
        return target != player2 && !player2.getStorage("dcsilve").includes(target);
      }).set("ai", (target) => {
        const att = get.attitude(get.player(), target);
        if (att > 0) {
          return att + 1;
        }
        if (att == 0) {
          return Math.random();
        }
        return att;
      }).set("animate", false).forResult();
    },
    logLine: false,
    async content(event, trigger, player) {
      var _a, _b, _c;
      const [target] = event.targets;
      player.markAuto(event.name, [target]);
      player.addSkill(event.name + "_rob");
      player.addSkill(event.name + "_revenge");
      target.addSkill(event.name + "_target");
      (_c = (_a = target.storage)[_b = event.name + "_target"]) != null ? _c : _a[_b] = [];
      target.storage[event.name + "_target"].push(player);
    },
    subSkill: {
      rob: {
        audio: "dcsilve",
        trigger: { global: "damageSource" },
        filter(event, player) {
          if (!player.getStorage("dcsilve").includes(event.source)) {
            return false;
          }
          if (!event.player.isIn() || event.player == player || event.source == event.player) {
            return false;
          }
          if (player.getStorage("dcsilve_robbed").includes(event.player)) {
            return false;
          }
          return event.player.countCards("he") > 0;
        },
        charlotte: true,
        prompt2(event, player) {
          return "\u83B7\u5F97" + get.translation(event.player) + "\u4E00\u5F20\u724C";
        },
        logTarget: "player",
        async content(event, trigger, player) {
          const [target] = event.targets;
          player.addTempSkill("dcsilve_robbed");
          player.markAuto("dcsilve_self", [target]);
          if (target.countGainableCards(player, "he") > 0) {
            player.markAuto("dcsilve_robbed", [target]);
            await player.gainPlayerCard(target, "he", true);
          }
          if (trigger.source && trigger.source != player) {
            trigger.source.markSkill("dcsilve_target");
          }
        }
      },
      revenge: {
        audio: "dcsilve",
        trigger: { global: "damageEnd" },
        filter(event, player) {
          var _a;
          if (!player.getStorage("dcsilve").includes(event.player)) {
            return false;
          }
          if (!event.player.isIn() || !((_a = event.source) == null ? void 0 : _a.isIn()) || event.source == player) {
            return false;
          }
          return true;
        },
        charlotte: true,
        direct: true,
        clearTime: true,
        async content(event, trigger, player) {
          if (trigger.player && trigger.player != player) {
            trigger.player.markSkill("dcsilve_target");
          }
          player.markAuto("dcsilve_self", [trigger.player]);
          const result = await player.chooseToUse("\u79C1\u63A0\uFF1A\u5BF9" + get.translation(trigger.source) + "\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u6216\u5F03\u7F6E\u4E00\u5F20\u624B\u724C", function(card, player2, event2) {
            if (get.name(card) != "sha") {
              return false;
            }
            return lib.filter.filterCard.apply(this, arguments);
          }).set("targetRequired", true).set("complexTarget", true).set("complexSelect", true).set("filterTarget", function(card, player2, target) {
            if (target != _status.event.source && !ui.selected.targets.includes(_status.event.source)) {
              return false;
            }
            return lib.filter.targetEnabled.apply(this, arguments);
          }).set("source", trigger.source).set("logSkill", event.name).forResult();
          if (!(result == null ? void 0 : result.bool)) {
            if (player.countCards("h") > 0) {
              await player.chooseToDiscard("h", true).set("logSkill", event.name);
            }
          }
        }
      },
      self: {
        marktext: "\u79C1",
        intro: {
          name: "\u79C1\u63A0",
          content(storage, player) {
            if (!(storage == null ? void 0 : storage.length)) {
              return "\u6CA1\u6709\u6253\u52AB\u5BF9\u8C61";
            }
            if (storage[0] == player) {
              return "\u5DF2\u7ED1\u5B9A" + get.translation(player) + "\u81EA\u5DF1";
            }
            return "\u6253\u52AB\u5BF9\u8C61\uFF1A" + get.translation(storage);
          }
        }
      },
      target: {
        marktext: "\u63A0",
        intro: {
          name: "\u79C1\u63A0",
          content(storage, player) {
            return "\u88AB" + get.translation(storage) + "\u76EF\u4E0A\u4E86\uFF01";
          }
        }
      },
      robbed: { onremove: true, charlotte: true }
    }
  },
  dcshuaijie: {
    audio: 2,
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "thunder",
    filter(event, player) {
      var targets = player.getStorage("dcsilve").filter((i) => i.isIn());
      if (!targets.length) {
        return true;
      }
      return targets.filter((target) => {
        return player.hp > target.hp && player.countCards("e") > target.countCards("e");
      }).length == targets.length;
    },
    async content(event, trigger, player) {
      await player.awakenSkill(event.name);
      await player.loseMaxHp();
      const choices = [];
      const choiceList = ["\u83B7\u5F97\u201C\u79C1\u63A0\u201D\u89D2\u8272\u81F3\u591A\u4E09\u5F20\u724C", "\u4ECE\u724C\u5806\u968F\u673A\u83B7\u5F97\u4E09\u5F20\u7C7B\u578B\u5404\u4E0D\u76F8\u540C\u7684\u724C"];
      const targets = player.getStorage("dcsilve").filter((i) => i.isIn());
      event.targets = targets;
      if (targets.length) {
        choices.push("\u9009\u9879\u4E00");
      } else {
        choiceList[0] = '<span style="opacity:0.5; ">' + choiceList[0] + "</span>";
      }
      choices.push("\u9009\u9879\u4E8C");
      const result = await player.chooseControl(choices).set("prompt", "\u8870\u52AB\uFF1A\u9009\u62E9\u4E00\u9879").set("choiceList", choiceList).set("ai", () => _status.event.choice).set(
        "choice",
        (function() {
          let eff = 0;
          for (const target of targets) {
            eff += get.effect(target, { name: "shunshou_copy2" }, player, player) * 2;
          }
          eff -= get.effect(player, { name: "dongzhuxianji" }, player, player);
          return eff > 0 && choices.includes("\u9009\u9879\u4E00") ? "\u9009\u9879\u4E00" : "\u9009\u9879\u4E8C";
        })()
      ).forResult();
      if (result.control == "\u9009\u9879\u4E00") {
        if (targets.length) {
          for (const target of targets) {
            if (target.countGainableCards(player, "he") > 0) {
              player.line(target);
              await player.gainPlayerCard(target, "he", true, [1, 3]);
            }
          }
        }
      } else {
        const cards = [];
        for (let i = 0; i < 3; i++) {
          const card = get.cardPile2((cardx) => {
            return cards.filter((cardxx) => get.type2(cardxx) == get.type2(cardx)).length == 0;
          }, "random");
          if (card) {
            cards.push(card);
          }
        }
        if (cards.length) {
          await player.gain(cards, "gain2");
        }
      }
      const currentTargets = player.getStorage("dcsilve").filter((i) => i.isIn());
      for (const target of currentTargets) {
        target.unmarkAuto("dcsilve_target", [player]);
      }
      delete player.storage.dcsilve;
      delete player.storage.dcsilve_self;
      player.markAuto("dcsilve", [player]);
      player.markAuto("dcsilve_self", [player]);
    },
    ai: {
      combo: "dcsilve",
      order: 8,
      result: {
        player(player) {
          var targets = player.getStorage("dcsilve").filter((i) => i.isIn());
          if (!targets.length) {
            return 1;
          }
          var att = 0;
          targets.forEach((i) => att += get.attitude(player, i));
          if (att < 0) {
            return 1;
          }
          return 0;
        }
      }
    }
  },
  //庞会
  dcyiyong: {
    audio: 2,
    trigger: {
      source: "damageBegin1"
    },
    //usable:2,
    filter(event, player) {
      return player.countDiscardableCards(player, "he") > 0 && player != event.player;
    },
    check(event, player) {
      return get.attitude(player, event.player) < 0 && player.countCards("he", (card) => lib.filter.cardDiscardable(card, player, "dcyiyong") && get.value(card, player) < 7) > 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      var _a, _b;
      const list = [player];
      if (trigger.player.countDiscardableCards(trigger.player, "he") > 0) {
        list.push(trigger.player);
      }
      if (!event.isMine() && !event.isOnline()) {
        await game.delayx();
      }
      const result = await player.chooseCardOL(list, "he", true, [1, Infinity], "\u5F02\u52C7\uFF1A\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C", (card, player2, target) => {
        return lib.filter.cardDiscardable(card, player2, "dcyiyong");
      }).set("allowChooseAll", true).set("ai", (card) => {
        const evt = _status.event.getParent(2);
        const evtx = _status.event.getParent();
        const source = evt.player, player2 = _status.event.player, target = evtx.list[1];
        if (!target) {
          return get.unuseful(card);
        }
        if (player2 == source) {
          let total = 0, need = 0;
          target.countCards("he", (card2) => {
            if (lib.filter.cardDiscardable(card2, target, "dcyiyong") && get.value(card2) < 5) {
              need += get.number(card2);
            }
          });
          for (const i of ui.selected.cards) {
            total += get.number(i);
          }
          if (total >= need + 5) {
            return 0;
          }
          let val = 6;
          if (target.hp <= 2 && !target.hasSkillTag("filterDamage", null, {
            player: player2,
            card: evt.getTrigger().card
          })) {
            val += 2 + get.number(card) / 5;
          }
          if (target.countCards("he", (card2) => get.value(card2) < 5) >= 3) {
            val -= 3 + get.number(card) / 5;
          }
          return val - get.value(card);
        }
        if (ui.selected.cards.length > 1 && ui.selected.cards.length + 2 >= source.countCards("he")) {
          return 0;
        }
        if (player2.hp <= 2 && !target.hasSkillTag("filterDamage", null, {
          player: player2,
          card: evt.getTrigger().card
        })) {
          return 10 - get.value(card);
        }
        return 5 - get.value(card);
      }).forResult();
      const lose_list = [];
      for (let i = 0; i < result.length; i++) {
        const current = list[i], cards2 = result[i].cards;
        lose_list.push([current, cards2]);
      }
      await game.loseAsync({ lose_list }).setContent("discardMultiple");
      const getn = function(cards) {
        return cards.map((i) => get.number(i, false)).reduce((p, c) => p + c, 0);
      };
      const cards0 = ((_a = result[0]) == null ? void 0 : _a.cards) || [];
      const cards1 = ((_b = result[1]) == null ? void 0 : _b.cards) || [];
      const num0 = getn(cards0), num1 = getn(cards1);
      if (num0 <= num1) {
        await player.draw(cards1.length + 1);
      }
      if (num0 >= num1) {
        trigger.num++;
      }
    }
  },
  dcsuchou: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    forced: true,
    async content(event, trigger, player) {
      const { index } = await player.chooseControl().set("prompt", "\u5919\u4EC7\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("choiceList", ["\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u672C\u9636\u6BB5\u4F7F\u7528\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94", "\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u672C\u9636\u6BB5\u4F7F\u7528\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94", "\u5931\u53BB\u3016\u5919\u4EC7\u3017"]).set("ai", () => {
        const player2 = get.event().player;
        if (player2.isHealthy()) {
          return player2.maxHp <= 2 ? 2 : 0;
        }
        return 1;
      }).forResult();
      switch (index) {
        case 0:
          await player.loseHp();
          player.addTempSkill("dcsuchou_effect", "phaseUseAfter");
          break;
        case 1:
          await player.loseMaxHp();
          player.addTempSkill("dcsuchou_effect", "phaseUseAfter");
          break;
        case 2:
          await player.removeSkills("dcsuchou");
          break;
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        mark: true,
        marktext: "\u4EC7",
        intro: { content: "\u4F7F\u7528\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94" },
        audio: "dcsuchou",
        trigger: { player: "useCard" },
        filter(event, player) {
          return event.card.name == "sha" || get.type(event.card) == "trick";
        },
        forced: true,
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.players);
          game.log(trigger.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
        },
        ai: { directHit_ai: true }
      }
    }
  },
  //乐就
  dccuijin: {
    audio: 2,
    trigger: { global: "useCard" },
    filter(event, player) {
      return (event.card.name == "sha" || event.card.name == "juedou") && (event.player == player || player.inRange(event.player)) && player.countCards("he") > 0;
    },
    checkx(event, player) {
      const userDamage = get.damageEffect(event.player, player, player);
      let damageBonus = 0, mayDamage = 0, odds = 2;
      if (event.card.name === "sha") {
        const nature = get.nature(event.card);
        for (let tar of event.targets) {
          if (event.player.hasSkillTag("jueqing", false, tar) || tar.hasSkillTag("filterDamage", null, {
            player: event.player,
            card: event.card
          })) {
            continue;
          }
          const hitOdds = 1 - tar.mayHaveShan(player, "use", true, "odds");
          if (hitOdds >= 1 || event.player.hasSkillTag(
            "directHit_ai",
            true,
            {
              target: tar,
              card: event.card
            },
            true
          )) {
            damageBonus += get.damageEffect(tar, event.player, player, nature);
          } else {
            odds = Math.min(odds, hitOdds);
            mayDamage += hitOdds * get.damageEffect(tar, event.player, player, nature);
          }
        }
      } else if (event.card.name === "juedou") {
        const targets = event.targets.sortBySeat(_status.currentPhase);
        let userSha = event.player.mayHaveSha(player, "respond", null, "count");
        for (let tar of event.targets) {
          if (event.player.hasSkillTag("jueqing", false, tar) || tar.hasSkillTag("filterDamage", null, {
            player: event.player,
            card: event.card
          })) {
            continue;
          }
          if (event.player.hasSkillTag(
            "directHit_ai",
            true,
            {
              target: tar,
              card: event.card
            },
            true
          ) || (userSha -= tar.mayHaveSha(player, "respond", null, "count")) >= 0) {
            damageBonus += get.damageEffect(tar, event.player, player);
          } else {
            damageBonus += get.damageEffect(event.player, tar, player);
          }
        }
      }
      if (damageBonus) {
        return damageBonus;
      }
      if (!mayDamage || odds > 1) {
        return get.damageEffect(event.player, player, player) + 2 * get.effect(player, "draw", player, player);
      }
      return mayDamage + (1 - odds) * (get.damageEffect(event.player, player, player) + 2 * get.effect(player, "draw", player, player));
    },
    async cost(event, trigger, player) {
      const skillName = event.name.slice(0, -5);
      event.result = await player.chooseToDiscard("he", get.prompt(skillName, trigger.player), "\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u4EE4" + get.translation(trigger.player) + "\u4F7F\u7528\u7684" + get.translation(trigger.card) + "\u4F24\u5BB3+1\uFF0C\u4F46\u82E5\u5176\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u5219\u4F60\u6478\u4E24\u5F20\u724C\u5E76\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002").set("ai", function(card) {
        const goon = get.event().goon;
        if (goon) {
          return goon - get.value(card);
        }
        return 0;
      }).set(
        "goon",
        (() => {
          const num = lib.skill.dccuijin.checkx(trigger, player) * player.countCards("he") / 10;
          return num;
        })()
      ).set("chooseonly", true).set("logSkill", [skillName, trigger.player]).forResult();
      event.result.skill_popup = false;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await player.discard(event.cards);
      if (typeof trigger.baseDamage !== "number") {
        trigger.baseDamage = 1;
      }
      trigger.baseDamage++;
      player.addSkill("dccuijin_damage");
      player.markAuto("dccuijin_damage", [trigger.card]);
      if (!player.storage.dccuijin_map) {
        player.storage.dccuijin_map = { cards: [], targets: [] };
      }
      player.storage.dccuijin_map.cards.push(trigger.card);
      player.storage.dccuijin_map.targets.push(trigger.targets.slice());
    },
    subSkill: {
      damage: {
        trigger: {
          global: ["damage", "damageCancelled", "damageZero", "shaMiss", "useCardToExcluded", "useCardToEnd", "eventNeutralized", "useCardAfter", "shaCancelled"]
        },
        forced: true,
        silent: true,
        firstDo: true,
        charlotte: true,
        onremove: true,
        filter(event, player, name) {
          if (!event.card) {
            return false;
          }
          var cards = player.getStorage("dccuijin_damage");
          if (!cards.includes(event.card)) {
            return false;
          }
          return true;
        },
        async content(event, trigger, player) {
          const card = trigger.card;
          const idx = player.storage.dccuijin_map.cards.indexOf(card);
          if (event.triggername == "useCardAfter") {
            let cards = player.getStorage("dccuijin_damage");
            cards = cards.remove(card);
            if (!cards.length) {
              player.removeSkill("dccuijin_damage");
              delete player.storage.dccuijin_map;
            } else if (idx !== -1) {
              player.storage.dccuijin_map.cards.splice(idx, 1);
              player.storage.dccuijin_map.targets.splice(idx, 1);
            }
            return;
          }
          if (idx !== -1) {
            let target, source;
            if (trigger.name.indexOf("damage") == 0) {
              target = trigger.player;
              source = trigger.source;
            } else {
              target = trigger.target;
              source = trigger.player;
            }
            if (player.storage.dccuijin_map.targets[idx].includes(target) && !target.hasHistory("damage", (evt) => {
              return evt.card == card;
            })) {
              player.logSkill("dccuijin_damage", source);
              player.storage.dccuijin_map.targets[idx].remove(target);
              await player.draw(2);
              if (source && source.isIn()) {
                player.line(source, "green");
                await source.damage();
              }
            }
          }
          await game.delayx();
        }
      }
    }
  },
  //陈矫
  dcxieshou: {
    audio: 2,
    trigger: {
      global: "damageEnd"
    },
    usable: 1,
    filter(event, player) {
      return get.distance(player, event.player) <= 2 && event.player.isIn();
    },
    check(event, player) {
      return get.attitude(player, event.player) > 4;
    },
    locked: false,
    logTarget: "player",
    onremove: true,
    change(player, num) {
      player.addSkill("dcxieshoux");
      if (typeof player.storage.dcxieshoux !== "number") {
        player.storage.dcxieshoux = 0;
      }
      if (!num) {
        return;
      }
      player.storage.dcxieshoux += num;
      if (player.storage.dcxieshoux != 0) {
        player.markSkill("dcxieshoux");
      } else {
        player.unmarkSkill("dcxieshoux");
      }
      game.log(player, "\u7684\u624B\u724C\u4E0A\u9650", (num > 0 ? "+" : "") + num);
    },
    async content(event, trigger, player) {
      let result;
      let target = trigger.player;
      event.target = target;
      lib.skill.dcxieshou.change(player, -1);
      const choiceList = ["\u56DE\u590D1\u70B9\u4F53\u529B", "\u590D\u539F\uFF0C\u6478\u4E24\u5F20\u724C"];
      const list = [];
      if (target.getDamagedHp() == 0) {
        choiceList[0] = '<span style="opacity:0.5; ">' + choiceList[0] + "</span>";
      } else {
        list.push("\u9009\u9879\u4E00");
      }
      list.push("\u9009\u9879\u4E8C");
      result = await target.chooseControl(list).set("choiceList", choiceList).set("prompt", get.translation(player) + "\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u534F\u5B88\u3011\uFF0C\u8BF7\u9009\u62E9\u4E00\u9879").forResult();
      if (result.control == "\u9009\u9879\u4E00") {
        target.recover();
      } else {
        target.link(false);
        await target.draw(2);
      }
    },
    ai: {
      expose: 0.3
    }
  },
  dcxieshoux: {
    markimage: "image/card/handcard.png",
    intro: {
      content(storage, player) {
        var num = player.storage.dcxieshoux;
        return "\u624B\u724C\u4E0A\u9650" + (num >= 0 ? "+" : "") + num;
      }
    },
    charlotte: true,
    mod: {
      maxHandcard(player, num) {
        return num + (player.storage.dcxieshoux || 0);
      }
    }
  },
  dcqingyan: {
    audio: 2,
    trigger: {
      target: "useCardToTargeted"
    },
    filter(event, player) {
      return event.player != player && get.color(event.card) == "black";
    },
    usable: 2,
    async cost(event, trigger, player) {
      if (player.countCards("h") < player.hp) {
        event.result = await player.chooseBool(get.prompt(event.skill), "\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\uFF08\u6478" + get.cnNumber(player.maxHp - player.countCards("h")) + "\u5F20\u724C\uFF09").set("ai", () => 1).forResult();
      } else {
        event.result = await player.chooseToDiscard(get.prompt(event.skill), "\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u4EE4\u4F60\u7684\u624B\u724C\u4E0A\u9650+1", "chooseonly").set("ai", (card) => 6 - get.value(card)).forResult();
      }
    },
    async content(event, trigger, player) {
      if (event.cards && event.cards.length) {
        await player.discard(event.cards);
        lib.skill.dcxieshou.change(player, 1);
      } else {
        player.drawTo(player.maxHp);
      }
    }
  },
  dcqizi: {
    mod: {
      cardSavable(card, player, target) {
        if (get.distance(player, target) > 2 && card.name == "tao" && target == _status.event.dying) {
          return false;
        }
      }
    },
    ai: {
      neg: true
    }
  },
  //公孙度
  dczhenze: {
    audio: 2,
    trigger: { player: "phaseDiscardBegin" },
    direct: true,
    async content(event, trigger, player) {
      const getCond = (player2) => Math.sign(player2.countCards("h") - Math.max(0, player2.hp));
      const me = getCond(player);
      const recovers = game.filterPlayer((current) => getCond(current) == me);
      const loses = game.filterPlayer().removeArray(recovers);
      const list = [];
      if (loses.length) {
        list.push("\u9009\u9879\u4E00");
      }
      if (recovers.length) {
        list.push("\u9009\u9879\u4E8C");
      }
      list.push("cancel2");
      const sign = [
        ["\u2265", "\uFF1C"],
        ["\u2260", "\uFF1D"],
        ["\u2264", "\uFF1E"]
      ];
      const choiceList = ["\u4EE4\u6240\u6709\u624B\u724C\u6570" + sign[me + 1][0] + "\u4F53\u529B\u503C\u7684\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B" + (loses.length ? "\uFF08" + get.translation(loses) + "\uFF09" : ""), "\u4EE4\u6240\u6709\u624B\u724C\u6570" + sign[me + 1][1] + "\u4F53\u529B\u503C\u7684\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B" + (recovers.length ? "\uFF08" + get.translation(recovers) + "\uFF09" : "")];
      if (!loses.length) {
        choiceList[0] = '<span style="opacity:0.5">' + choiceList[0] + "</span>";
      }
      if (!recovers.length) {
        choiceList[1] = '<span style="opacity:0.5">' + choiceList[1] + "</span>";
      }
      const result = await player.chooseControl(list).set("choiceList", choiceList).set("prompt", get.prompt("dczhenze")).set("ai", () => _status.event.choice).set(
        "choice",
        (() => {
          let eff1 = loses.reduce((prev, i) => prev + get.effect(i, { name: "losehp" }, player, player), 0), eff2 = recovers.reduce((prev, i) => prev + get.recoverEffect(i, player, player), 0), max = Math.max(0, eff1, eff2);
          if (max === 0) {
            return "cancel2";
          }
          if (eff1 > eff2) {
            return "\u9009\u9879\u4E00";
          }
          return "\u9009\u9879\u4E8C";
        })()
      ).forResult();
      if (result.control == "cancel2") {
        return;
      }
      const lose = result.control == "\u9009\u9879\u4E00";
      const targets = lose ? loses : recovers;
      player.logSkill("dczhenze", targets);
      for (const i of targets) {
        await i[lose ? "loseHp" : "recover"]();
      }
    }
  },
  dcanliao: {
    audio: 2,
    enable: "phaseUse",
    usable(skill, player) {
      return game.countPlayer((current) => current.group == "qun");
    },
    filter(event, player) {
      return game.hasPlayer((target) => lib.skill.dcanliao.filterTarget(null, player, target));
    },
    filterTarget(card, player, target) {
      return target.countCards("he");
    },
    async content(event, trigger, player) {
      const { target } = event;
      const result = await player.choosePlayerCard(target, "he", true).set("filterButton", (button) => {
        const card = button.link;
        const owner = get.owner(card);
        return !owner || owner.canRecast(card, _status.event.player);
      }).set("ai", (card) => {
        if (get.attitude(_status.event.player, _status.event.getParent().target) >= 0) {
          return -get.buttonValue(card);
        }
        return get.buttonValue(card);
      }).forResult();
      if (result.bool) {
        target.recast(result.links);
      }
    },
    ai: {
      expose: 0.1,
      result: {
        target(player, target) {
          if (target.hasCard((card) => get.value(card) >= 6, "e") && get.attitude(player, target) < 0) {
            return -1;
          }
          return 1;
        }
      }
    }
  },
  //王烈
  dcchongwang: {
    audio: 2,
    trigger: { global: "useCard" },
    filter(event, player) {
      if (player == event.player) {
        return false;
      }
      const type = get.type(event.card);
      if (!["basic", "trick"].includes(type)) {
        return false;
      }
      const history = game.getAllGlobalHistory("useCard");
      const index = history.indexOf(event);
      if (index > 0) {
        return history[index - 1].player == player;
      }
      return false;
    },
    async cost(event, trigger, player) {
      const source = trigger.player;
      const list = [["exclude", `\u4EE4${get.translation(trigger.card)}\u65E0\u6548`]];
      const cards = trigger.cards.filterInD();
      if (source.isIn() && cards.length > 0) {
        list.push(["gain", `\u4EE4${get.translation(source)}\u6536\u56DE${get.translation(cards)}`]);
      }
      const result = await player.chooseButton([get.prompt(event.skill, source), [list, "textbutton"], "noforcebutton"]).set("ai", (button) => {
        const player2 = get.player();
        const choice = button.link;
        const evt = _status.event.getTrigger();
        if (choice == "exclude") {
          let effect = 0;
          if (!evt.targets.length && get.info(evt.card, false).notarget) {
            effect -= get.effect(evt.player, evt.card, evt.player, player2);
          }
          for (const i of evt.targets) {
            effect -= get.effect(i, evt.card, evt.player, player2);
          }
          return effect;
        } else {
          const cards2 = evt.cards.filterInD();
          return get.value(cards2, evt.player) * get.attitude(player2, evt.player);
        }
      }).forResult();
      event.result = {
        bool: result.bool,
        cost_data: result.links
      };
    },
    logTarget: "player",
    async content(event, trigger, player) {
      if (!event.isMine() && !event.isOnline()) {
        await game.delayx();
      }
      if (event.cost_data[0] == "gain") {
        player.addTempSkill("dcchongwang_gain");
        trigger._dcchongwang = true;
      } else {
        trigger.targets.length = 0;
        trigger.all_excluded = true;
        game.log(trigger.card, "\u88AB\u65E0\u6548\u4E86");
      }
    },
    ai: {
      threaten: 3.5,
      directHit_ai: true
    },
    subSkill: {
      gain: {
        trigger: { global: "useCardAfter" },
        charlotte: true,
        forced: true,
        popup: false,
        filter(event, player) {
          return event._dcchongwang;
        },
        async content(event, trigger, player) {
          trigger.player.gain(trigger.cards.filterInD(), "gain2");
        }
      }
    }
  },
  dchuagui: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    async cost(event, trigger, player) {
      const min = Math.max.apply(
        Math,
        game.filterPlayer().map((current) => 1 + current.getFriends().length)
      );
      const max = Math.min(
        min,
        game.countPlayer((current) => current != player && current.countCards("he") > 0)
      );
      event.result = await player.chooseTarget(get.prompt(event.skill), `\u4EE4\u81F3\u591A${get.cnNumber(max)}\u540D\u89D2\u8272\u8FDB\u884C\u56DA\u5F92\u56F0\u5883\u9009\u62E9`, [1, max], (card, player2, target) => {
        return target != player2 && target.countCards("he") > 0;
      }).set("animate", false).set("ai", (target) => {
        return -get.attitude(get.player(), target);
      }).forResult();
    },
    logLine: false,
    async content(event, trigger, player) {
      const targets = event.targets.sortBySeat();
      const shown = [], given = [];
      const map = await game.chooseAnyOL(targets, get.info(event.name).chooseButton, [player]).forResult();
      for (const target of targets) {
        target.addExpose(0.05);
        const { links } = map.get(target);
        let choice;
        if (links[0] == 0) {
          choice = "\u4EC5\u5C55\u793A\u724C";
          shown.push([links[1], target, choice]);
        } else {
          choice = "\u4EA4\u7ED9\u724C";
          given.push([links[1], target, choice]);
        }
        target.popup(choice);
        game.log(target, "\u9009\u62E9\u4E86", "#y" + choice);
      }
      if (shown.length) {
        await player.showCards(
          shown.flatMap((item) => item[0]),
          get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u5316\u5F52\u3011"
        ).set("customButton", (button) => {
          const target = get.owner(button.link);
          if (target) {
            game.createButtonCardsetion(target.getName(true), button);
          }
        }).set("delay_time", 4).set("multipleShow", true);
      }
      event.videoId = lib.status.videoId++;
      game.broadcastAll(
        (name, id, results) => {
          const dialog = ui.create.dialog(name + "\u53D1\u52A8\u4E86\u3010\u5316\u5F52\u3011", "hidden", "forcebutton");
          dialog.videoId = id;
          dialog.classList.add("scroll1");
          dialog.classList.add("scroll2");
          dialog.classList.add("fullwidth");
          dialog.classList.add("fullheight");
          dialog.buttonss = [];
          const list2 = ["\u4EC5\u5C55\u793A\u724C\u7684\u73A9\u5BB6", "\u4EA4\u51FA\u724C\u7684\u73A9\u5BB6"];
          for (let i = 0; i < list2.length; i++) {
            dialog.add('<div class="text center">' + list2[i] + "</div>");
            const buttons = ui.create.div(".buttons", dialog.content);
            dialog.buttonss.push(buttons);
            buttons.classList.add("popup");
            buttons.classList.add("guanxing");
          }
          dialog.open();
          const getx = function() {
            const item = results.shift();
            const card = item[0], index = item[2] == "\u4EC5\u5C55\u793A\u724C" ? 0 : 1;
            const button = ui.create.button(card, "card", dialog.buttonss[index]);
            game.createButtonCardsetion(item[1].getName(true), button);
            if (results.length > 0) {
              setTimeout(getx, 500);
            }
          };
          setTimeout(getx, 500);
        },
        get.translation(player),
        event.videoId,
        shown.concat(given)
      );
      await game.delay(0, 2e3 + (shown.length + given.length) * 500);
      game.broadcastAll("closeDialog", event.videoId);
      const list = given.length > 0 ? given : shown;
      const cards = list.flatMap((item) => item[0]);
      player.line(list.map((item) => item[1]));
      await player.gain(cards, "give");
    },
    chooseButton(player, source, eventId) {
      const str = get.translation(source);
      return player.chooseButton(
        2,
        [
          `###${str}\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u5316\u5F52\u3011\uFF0C\u9009\u62E9\u5C55\u793A\u6216\u4EA4\u7ED9\u5176\u4E00\u5F20\u724C###<div class="text center">\u82E5\u6240\u6709\u4EBA\u90FD\u9009\u62E9\u4E86\u4EC5\u5C55\u793A\uFF0C\u5219${str}\u83B7\u5F97\u8FD9\u5F20\u724C</div>`,
          player.getCards("he"),
          [
            ["\u4EC5\u5C55\u793A\u4E00\u5F20\u724C", `\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9${str}`].map((item, i) => {
              return [i, item];
            }),
            "textbutton"
          ]
        ],
        true
      ).set("filterButton", (button) => {
        const { link } = button;
        if (!ui.selected.buttons.length) {
          return typeof link == "number";
        }
        return get.itemtype(link) == "card";
      }).set("source", source).set("id", eventId).set("_global_waiting", true).set("ai", (button) => {
        const { player: player2, source: source2 } = get.event();
        const { link } = button;
        const att = get.attitude(player2, source2), hs = player2.getCards("he");
        hs.sort((b, a) => get.value(b, player2) - get.value(a, player2));
        if (!ui.selected.buttons.length) {
          if (att < -2 && Math.random() > (get.value(hs[0], player2) - 3) / 5 && link == 1) {
            return 2;
          }
          if (link == 0) {
            return 1;
          }
        } else {
          const choice = ui.selected.buttons[0].link;
          if (choice == 0) {
            return 6 - get.value(link);
          }
          return 6 + (att > 0 ? 1.5 : 0) - get.value(link);
        }
      });
    }
  },
  //陈珪
  dcyingtu: {
    audio: 2,
    trigger: {
      global: ["gainAfter", "loseAsyncAfter"]
    },
    usable: 1,
    getIndex(event, player) {
      var targets = [];
      if (lib.skill.dcyingtu.filterx(event, player, player.getNext())) {
        targets.add(player.getNext());
      }
      if (lib.skill.dcyingtu.filterx(event, player, player.getPrevious())) {
        targets.add(player.getPrevious());
      }
      return targets.sortBySeat(_status.currentPhase);
    },
    filterx(event, player, target) {
      var evt = event.getParent("phaseDraw");
      if (evt && target == evt.player) {
        return false;
      }
      return event.getg(target).length > 0 && target.hasCard(function(card) {
        return lib.filter.canBeGained(card, target, player);
      }, "he");
    },
    logTarget(event, player, triggername, target) {
      return target;
    },
    check(event, player, triggername, source) {
      var target = source == player.getNext() ? player.getPrevious() : player.getNext();
      return Math.min(0, get.attitude(player, target)) >= get.attitude(player, source);
    },
    prompt2: "\u83B7\u5F97\u8BE5\u89D2\u8272\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u8BE5\u89D2\u8272\u7684\u5BF9\u4F4D\u89D2\u8272\u3002\u82E5\u4F60\u7ED9\u51FA\u7684\u662F\u88C5\u5907\u724C\uFF0C\u5219\u5176\u4F7F\u7528\u5176\u5F97\u5230\u7684\u724C\u3002",
    async content(event, trigger, player) {
      let result;
      const target0 = event.targets[0];
      event.target = target0;
      const side = target0 == player.getPrevious() ? "getNext" : "getPrevious";
      event.side = side;
      await player.gainPlayerCard(target0, true, "he");
      const he = player.getCards("he");
      if (!he.length) {
        return;
      }
      const target = player[side]();
      event.target = target;
      if (he.length == 1) {
        result = { bool: true, cards: he };
      } else {
        result = await player.chooseCard("he", true, "\u4EA4\u7ED9" + get.translation(target) + "\u4E00\u5F20\u724C").forResult();
      }
      if (!result.bool) {
        return;
      }
      const card = result.cards[0];
      event.card = card;
      player.line(target);
      await player.give(card, target);
      if (target.getCards("h").includes(card) && get.type(card, null, target) == "equip" && target.canUse(card, target)) {
        await target.chooseUseTarget(card, true, "nopopup");
      }
    }
  },
  dccongshi: {
    audio: 2,
    trigger: { global: "useCardAfter" },
    forced: true,
    filter(event, player) {
      return get.type(event.card, null, false) == "equip" && event.player.isMaxEquip();
    },
    async content(event, trigger, player) {
      player.draw();
    }
  },
  //黄权
  dcquanjian: {
    audio: 2,
    enable: "phaseUse",
    usable: 2,
    filter(event, player) {
      return game.hasPlayer((current) => current != player);
    },
    chooseButton: {
      dialog(event, player) {
        var dialog = ui.create.dialog("\u529D\u8C0F\uFF1A\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u2026", "hidden");
        dialog.add([
          [
            ["damage", "\u5BF9\u5176\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3"],
            ["draw", "\u5C06\u5176\u624B\u724C\u6570\u8C03\u6574\u81F3\u624B\u724C\u4E0A\u9650\uFF08\u81F3\u591A\u6478\u81F3\u4E94\u5F20\uFF09\uFF0C\u4E14\u5176\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u624B\u724C"]
          ],
          "textbutton"
        ]);
        return dialog;
      },
      filter(button, player) {
        return !player.getStorage("dcquanjian_used").includes(button.link);
      },
      check: () => 1 + Math.random(),
      backup(links) {
        return get.copy(lib.skill["dcquanjian_" + links[0]]);
      },
      prompt(links) {
        if (links[0] == "damage") {
          return "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5BF9\u653B\u51FB\u8303\u56F4\u5185\u7684\u53E6\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3";
        }
        return "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5C06\u624B\u724C\u6570\u8C03\u6574\u81F3\u624B\u724C\u4E0A\u9650\uFF08\u81F3\u591A\u6478\u81F3\u4E94\u5F20\uFF09\u4E14\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u624B\u724C";
      }
    },
    ai: {
      order: 2,
      result: { player: 1 }
    },
    subSkill: {
      backup: { audio: "dcquanjian" },
      used: {
        charlotte: true,
        onremove: true
      },
      damage: {
        audio: "dcquanjian",
        selectTarget: 2,
        filterTarget(card, player, target) {
          if (!ui.selected.targets.length) {
            return target != player;
          }
          return ui.selected.targets[0].inRange(target);
        },
        complexTarget: true,
        complexSelect: true,
        filterCard: () => false,
        selectCard: -1,
        targetprompt: ["\u9020\u6210\u4F24\u5BB3", "\u53D7\u5230\u4F24\u5BB3"],
        multitarget: true,
        async content(event, trigger, player) {
          const { target, targets } = event;
          player.addTempSkill("dcquanjian_used", "phaseUseAfter");
          player.markAuto("dcquanjian_used", "damage");
          const result = await targets[0].chooseControl().set("choiceList", ["\u5BF9" + get.translation(targets[1]) + "\u9020\u62101\u70B9\u4F24\u5BB3", "\u672C\u56DE\u5408\u4E0B\u6B21\u53D7\u5230\u7684\u4F24\u5BB3+1"]).set("ai", () => _status.event.eff >= 0 ? 0 : 1).set("eff", get.damageEffect(targets[1], targets[0], targets[0])).forResult();
          if (result.index == 0) {
            await targets[1].damage(targets[0]);
          } else {
            target.addMark("dcquanjian_effect", 1, false);
            target.addTempSkill("dcquanjian_effect");
          }
        },
        ai: {
          result: {
            player(player, target) {
              if (ui.selected.targets.length == 0) {
                if (!game.hasPlayer((current) => current.inRangeOf(target) && get.damageEffect(current, target, player) > 0)) {
                  return 0;
                }
                if (get.attitude(player, target) > 0) {
                  return 2;
                }
                return 1;
              }
              return get.damageEffect(target, ui.selected.targets[0], player, player);
            }
          }
        }
      },
      draw: {
        audio: "dcquanjian",
        filterTarget: lib.filter.notMe,
        filterCard: () => false,
        selectCard: -1,
        async content(event, trigger, player) {
          const { target } = event;
          let result;
          player.addTempSkill("dcquanjian_used", "phaseUseAfter");
          player.markAuto("dcquanjian_used", "draw");
          const num1 = target.countCards("h");
          const num2 = target.getHandcardLimit();
          let num = 0;
          if (num1 > num2) {
            event.index = 0;
            num = num1 - num2;
            result = await target.chooseControl().set("choiceList", ["\u5F03\u7F6E" + get.cnNumber(num) + "\u5F20\u624B\u724C\uFF0C\u4E14\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u624B\u724C", "\u672C\u56DE\u5408\u4E0B\u6B21\u53D7\u5230\u7684\u4F24\u5BB3+1"]).set("ai", () => {
              const event2 = get.event();
              const player2 = get.player();
              if (event2.number === 1 && player2.hasCard((card) => lib.filter.cardDiscardable(card, player2, "dcquanjian_draw") && get.value(card) < 5, "h")) {
                return 0;
              }
              return 1;
            }).set("number", num).forResult();
          } else {
            event.index = 1;
            num = Math.min(num2, 5) - num1;
            result = await target.chooseControl().set("choiceList", [(num > 0 ? "\u6478" + get.cnNumber(num) + "\u5F20\u724C\u4E14" : "") + "\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u624B\u724C", "\u672C\u56DE\u5408\u4E0B\u6B21\u53D7\u5230\u7684\u4F24\u5BB3+1"]).set("ai", () => get.event().idx).set("idx", num > 0 ? 0 : get.damageEffect(target, player, target) > 20 ? 0 : 1).forResult();
          }
          event.num = num;
          if (result.index == 0) {
            if (event.index == 0) {
              await target.chooseToDiscard("h", true, num, "allowChooseAll");
            } else {
              await target.draw(num);
            }
            target.addTempSkill("dcquanjian_disable");
          } else {
            target.addMark("dcquanjian_effect", 1, false);
            target.addTempSkill("dcquanjian_effect");
          }
        },
        ai: {
          result: {
            target(player, target) {
              var num1 = target.countCards("h"), num2 = target.getHandcardLimit();
              if (num1 > num2) {
                return -1;
              }
              return Math.min(5, num2) - num1;
            }
          }
        }
      },
      effect: {
        charlotte: true,
        trigger: { player: "damageBegin3" },
        forced: true,
        onremove: true,
        marktext: "\u8C0F",
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
          player.removeSkill(event.name);
        },
        intro: { content: "\u4E0B\u6B21\u53D7\u5230\u7684\u4F24\u5BB3+#" },
        ai: { threaten: 2.5 }
      },
      disable: {
        charlotte: true,
        mod: {
          cardEnabled2(card, player) {
            if (get.position(card) == "h") {
              return false;
            }
          }
        },
        mark: true,
        marktext: "\u7981",
        intro: { content: "\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u624B\u724C" },
        ai: { threaten: 2.5 }
      }
    }
  },
  dctujue: {
    audio: 2,
    trigger: { player: "dying" },
    limited: true,
    skillAnimation: true,
    animationColor: "gray",
    filter(event, player) {
      return player.countCards("he") > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(lib.filter.notMe, get.prompt2(event.skill)).set("ai", (target) => {
        const { skip, player: player2 } = get.event();
        if (skip) {
          return 0;
        }
        return 200 + get.attitude(player2, target);
      }).set("skip", player.countCards("hs", { name: ["tao", "jiu"] }) + player.hp > 0).forResult();
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const {
        targets: [target]
      } = event;
      const cards = player.getCards("he");
      if (!cards.length) {
        return;
      }
      const num = Math.max(5, cards.length);
      await player.give(cards, target);
      await player.recover(num);
      await player.draw(num);
    }
  },
  //尹夫人
  dcyingyu: {
    audio: 2,
    trigger: { player: ["phaseZhunbeiBegin", "phaseJieshuBegin"] },
    direct: true,
    filter(event, player) {
      if (event.name == "phaseJieshu" && !player.storage.dcyingyu) {
        return false;
      }
      return game.countPlayer(function(current) {
        return current.countCards("h") > 0;
      }) > 1;
    },
    async content(event, trigger, player) {
      const result = await player.chooseTarget(2, get.prompt("dcyingyu"), "\u5C55\u793A\u4E24\u540D\u89D2\u8272\u7684\u5404\u4E00\u5F20\u624B\u724C\u3002\u82E5\u8FD9\u4E24\u5F20\u724C\u82B1\u8272\u4E0D\u540C\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u5176\u4E2D\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u53E6\u4E00\u540D\u89D2\u8272\u7684\u5C55\u793A\u724C\u3002", function(card2, player2, target) {
        return target.countCards("h") > 0;
      }).set("ai", function(target) {
        let currentPlayer = _status.event.player;
        if (!ui.selected.targets.length) {
          return get.attitude(currentPlayer, target);
        }
        return 1 - get.attitude(currentPlayer, target);
      }).forResult();
      if (!result.bool) {
        return;
      }
      const targets = result.targets.sortBySeat();
      const cards = [];
      player.logSkill("dcyingyu", targets);
      let cardResult = await player.choosePlayerCard(targets[0], true, "h").forResult();
      let card = cardResult.cards[0];
      player.line(targets[0]);
      await player.showCards(card, get.translation(player) + "\u5BF9" + get.translation(targets[0]) + "\u53D1\u52A8\u4E86\u3010\u5AB5\u4E88\u3011");
      cards.push(card);
      cardResult = await player.choosePlayerCard(targets[1], true, "h").forResult();
      card = cardResult.cards[0];
      player.line(targets[1]);
      await player.showCards(card, get.translation(player) + "\u5BF9" + get.translation(targets[1]) + "\u53D1\u52A8\u4E86\u3010\u5AB5\u4E88\u3011");
      cards.push(card);
      if (get.suit(cards[0], targets[0]) == get.suit(cards[1], targets[1])) {
        return;
      }
      const str1 = get.translation(targets[0]), str2 = get.translation(targets[1]);
      const controlResult = await player.chooseControl("cancel2").set("choiceList", ["\u4EE4" + str1 + "\u83B7\u5F97" + str2 + "\u7684" + get.translation(cards[1]), "\u4EE4" + str2 + "\u83B7\u5F97" + str1 + "\u7684" + get.translation(cards[0])]).set("goon", get.attitude(player, targets[0]) > 0 ? 0 : 1).set("ai", () => _status.event.goon).forResult();
      if (controlResult.control != "cancel2") {
        const i = controlResult.index;
        await targets[1 - i].give(cards[1 - i], targets[i], "give");
      }
    },
    onremove: true
  },
  dcyongbi: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.countCards("h") > 0 && game.hasPlayer((current) => lib.skill.dcyongbi.filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return target != player && target.hasSex("male");
    },
    selectCard: -1,
    filterCard: true,
    position: "h",
    limited: true,
    skillAnimation: true,
    animationColor: "fire",
    discard: false,
    lose: false,
    async content(event, trigger, player) {
      const cards = event.cards;
      const target = event.target;
      player.awakenSkill(event.name);
      await player.showCards(cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3016${get.translation(event.name)}\u3017`);
      if (player.hasSkill("dcyingyu", null, null, false)) {
        player.storage.dcyingyu = true;
      }
      await player.give(cards, target);
      const list = [];
      for (const card of cards) {
        list.add(get.suit(card, player));
        if (list.length >= 3) {
          break;
        }
      }
      if (list.length >= 2) {
        player.addMark("dcyongbi_eff1", 2, false);
        player.addSkill("dcyongbi_eff1");
        target.addMark("dcyongbi_eff1", 2, false);
        target.addSkill("dcyongbi_eff1");
      }
      if (list.length >= 3) {
        player.addMark("dcyongbi_eff2", 1, false);
        player.addSkill("dcyongbi_eff2");
        target.addMark("dcyongbi_eff2", 1, false);
        target.addSkill("dcyongbi_eff2");
      }
    },
    ai: {
      order(item, player) {
        if (player.hasUnknown()) {
          return 0;
        }
        let list = [];
        for (let i of player.getCards("h")) {
          list.add(get.suit(i, player));
          if (list.length >= 3) {
            return 10;
          }
        }
        return 0;
      },
      result: {
        player: 1.8,
        target(player, target) {
          let zhu = get.zhu(player);
          if (zhu && get.attitude(player, zhu) > 0) {
            if (target == zhu) {
              return 4;
            }
          }
          return 1.8;
        }
      }
    },
    subSkill: {
      eff1: {
        mod: {
          maxHandcard: (player, num) => num + player.countMark("dcyongbi_eff1")
        },
        charlotte: true,
        onremove: true,
        marktext: "\u62E5",
        intro: { content: "\u624B\u724C\u4E0A\u9650+#" }
      },
      eff2: {
        audio: "dcyongbi",
        trigger: { player: "damageBegin4" },
        forced: true,
        filter(event, player) {
          return event.num > 1;
        },
        async content(event, trigger, player) {
          trigger.num -= player.countMark("dcyongbi_eff2");
        },
        charlotte: true,
        onremove: true,
        marktext: "\u5B16",
        intro: { content: "\u53D7\u5230\u5927\u4E8E1\u7684\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3-#" }
      }
    }
  },
  //吕旷吕翔
  dcshuhe: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    filterCard: true,
    position: "h",
    discard: false,
    lose: false,
    delay: false,
    check(cardx) {
      var player = _status.event.player;
      var num1 = get.number(cardx), players = game.filterPlayer();
      var goon = false, effect = 0;
      for (var current of players) {
        var cards = current.getCards("ej", function(card2) {
          var num = get.number(card2);
          return num == num1;
        });
        if (cards.length) {
          goon = true;
          var att = get.attitude(player, current);
          for (var card of cards) {
            if (get.position(card) == "e") {
              var val = get.value(card, current);
              if (att <= 0) {
                effect += val;
              } else {
                effect -= val / 2;
              }
            } else {
              var eff = get.effect(current, { name: card.viewAs || card.name }, player, player);
              effect -= get.sgn(att) * eff;
            }
          }
        }
      }
      if (goon) {
        if (effect > 0) {
          return 6 + effect - get.value(cardx);
        }
        return 0;
      }
      return game.hasPlayer(function(current2) {
        return current2 != player && get.attitude(player, current2) > 0;
      }) ? 6 - get.value(cardx) : 0;
    },
    async content(event, trigger, player) {
      const { cards } = event;
      let result;
      await player.showCards(cards, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u6570\u5408\u3011");
      player.addMark("dcliehou", 1);
      const cards2 = [];
      const num1 = get.number(cards[0], player);
      const lose_list = [];
      const players = game.filterPlayer();
      for (const current of players) {
        const matched = current.getCards("ej", (card) => {
          const num = get.number(card);
          return num == num1;
        });
        if (matched.length > 0) {
          player.line(current, "thunder");
          current.$throw(matched);
          lose_list.push([current, matched]);
          cards2.addArray(matched);
        }
      }
      if (lose_list.length > 0) {
        await game.loseAsync({
          lose_list
        }).setContent("chooseToCompareLose");
        if (cards2.length > 0) {
          await game.delayx();
          await player.gain(cards2, "gain2");
        }
        return;
      }
      result = await player.chooseTarget(true, lib.filter.notMe, "\u5C06" + get.translation(cards[0]) + "\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272").set("ai", (target) => {
        return get.attitude(_status.event.player, target);
      }).forResult();
      if (result.bool) {
        const target = result.targets[0];
        player.line(target, "green");
        await player.give(cards, target);
      }
    },
    ai: {
      order: 2,
      result: {
        player: 1
      }
    }
  },
  dcliehou: {
    audio: 2,
    trigger: { player: "phaseDrawBegin2" },
    forced: true,
    filter(event, player) {
      return !event.numFixed;
    },
    async content(event, trigger, player) {
      var num = Math.min(6, 1 + player.countMark("dcliehou"));
      trigger.num += num;
      trigger._dcliehou = num;
    },
    group: "dcliehou_discard",
    subSkill: {
      discard: {
        audio: "dcliehou",
        trigger: { player: "phaseDrawEnd" },
        forced: true,
        filter(event, player) {
          return typeof event._dcliehou == "number";
        },
        async content(event, trigger, player) {
          const num = trigger._dcliehou;
          const result = await player.chooseToDiscard(num, "he", "\u5F03\u7F6E" + get.cnNumber(num) + "\u5F20\u724C\uFF0C\u6216\u5931\u53BB1\u70B9\u4F53\u529B").set("ai", (card) => {
            if (_status.event.goon) {
              return 6 - get.value(card);
            }
            return 26 - get.value(card);
          }).set("goon", player.hp > Math.max(1, 4 - num) || get.effect(player, { name: "losehp" }, player, player) > 0).forResult();
          if (!result.bool) {
            player.loseHp();
          }
        }
      }
    },
    marktext: "\u7235",
    intro: {
      name: "\u5217\u4FAF(\u7235)",
      name2: "\u7235",
      content: "\u3016\u5217\u4FAF\u3017\u7684\u6478\u724C\u6570+#"
    }
  },
  //管亥
  suoliang: {
    audio: 2,
    trigger: { source: "damageSource" },
    logTarget: "player",
    usable: 1,
    filter(event, player) {
      return event.player != player && event.player.maxHp > 0 && event.player.countCards("he") > 0;
    },
    check(event, player) {
      return get.attitude(player, event.player) <= 0;
    },
    async content(event, trigger, player) {
      const target = trigger.player;
      const result = await player.choosePlayerCard(target, true, "he", [1, target.maxHp], "\u9009\u62E9" + get.translation(target) + "\u7684\u81F3\u591A" + get.cnNumber(target.maxHp) + "\u5F20\u724C").forResult();
      if (result.bool) {
        await player.showCards(result.cards, get.translation(player) + "\u5BF9" + get.translation(target) + "\u53D1\u52A8\u4E86\u3010\u7D22\u7CAE\u3011");
        const cards = result.cards.filter((card) => {
          const suit = get.suit(card, target);
          if (suit != "heart" && suit != "club") {
            return false;
          }
          return lib.filter.canBeGained(card, target, player);
        });
        if (cards.length) {
          await player.gain(cards, target, "giveAuto", "bySelf");
        } else {
          await target.modedDiscard(result.cards, player);
        }
      }
    }
  },
  qinbao: {
    audio: 2,
    trigger: { player: "useCard" },
    forced: true,
    filter(event, player) {
      return (event.card.name == "sha" || get.type(event.card, null, false) == "trick") && game.hasPlayer(function(current) {
        return current != player && current.countCards("h") >= player.countCards("h");
      });
    },
    async content(event, trigger, player) {
      var hs = player.countCards("h");
      trigger.directHit.addArray(
        game.filterPlayer(function(current) {
          return current != player && current.countCards("h") >= hs;
        })
      );
    },
    ai: {
      threaten: 1.4,
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if (!(arg == null ? void 0 : arg.target)) {
          return false;
        }
        return player.countCards("h", function(card) {
          return !ui.selected.cards.includes(card);
        }) <= arg.target.countCards("h");
      }
    }
  },
  //胡昭
  midu: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    chooseButton: {
      dialog(event, player) {
        var dialog = ui.create.dialog("\u5F25\u7B03\uFF1A\u9009\u62E9\u8981\u5E9F\u9664\u6216\u6062\u590D\u7684\u88C5\u5907\u680F\u6216\u5224\u5B9A\u533A", "hidden");
        dialog.classList.add("withbg");
        dialog.noforcebutton = true;
        var list1 = [], list2 = [];
        for (var i = 1; i < 6; i++) {
          for (var j = 0; j < player.countEnabledSlot(i); j++) {
            list1.push(i);
          }
          if (player.hasDisabledSlot(i)) {
            list2.push(i);
          }
        }
        (player.isDisabledJudge() ? list2 : list1).push(-1);
        var addTable = function(list, bool) {
          const adds = [];
          for (var i2 of list) {
            adds.push([[i2, bool], i2 > 0 ? get.translation("equip" + i2) + "\u680F" : "\u5224\u5B9A\u533A"]);
          }
          dialog.add([adds, "tdnodes"]);
        };
        if (list1.length) {
          dialog.addText("\u672A\u5E9F\u9664");
          addTable(list1, true);
        }
        if (list2.length) {
          dialog.addText("\u5DF2\u5E9F\u9664");
          addTable(list2, false);
        }
        return dialog;
      },
      filter(button, player) {
        if (!ui.selected.buttons.length) {
          return true;
        }
        if (!ui.selected.buttons[0].link[1]) {
          return false;
        }
        return button.link[1];
      },
      check(button) {
        var player = _status.event.player;
        if (!button.link[1]) {
          if (button.link[0] <= 0) {
            return -10;
          }
          if (player.hasCard(function(card) {
            return get.subtype(card) == "equip" + button.link[0];
          }, "hs")) {
            return 15;
          }
          return 10;
        }
        if (button.link[0] <= 0 || player.hasEmptySlot(button.link[0]) && !player.hasCard(function(card) {
          return get.subtype(card) == "equip" + button.link[0] && player.canUse(card, player) && get.effect(player, card, player, player) > 0;
        }, "hs")) {
          return 5;
        }
        return 0;
      },
      select: [1, Infinity],
      backup(links, player) {
        if (!links[0][1]) {
          return {
            audio: "midu",
            selectCard: -1,
            selectTarget: -1,
            filterCard: () => false,
            filterTarget: () => false,
            equip: links[0][0],
            async content(event, trigger, player2) {
              var pos = lib.skill.midu_backup.equip;
              if (pos <= 0) {
                player2.enableJudge();
              } else {
                player2.enableEquip(pos);
              }
              player2.addTempSkills("rehuomo", { player: "phaseBegin" });
            }
          };
        } else {
          return {
            audio: "midu",
            selectCard: -1,
            filterCard: () => false,
            filterTarget: true,
            equip: links.map((i) => i[0]).sort(),
            async content(event, trigger, player2) {
              const list = lib.skill.midu_backup.equip;
              const num = list.length;
              let bool = false;
              if (list.includes(-1)) {
                list.remove(-1);
                bool = true;
              }
              if (list.length > 0) {
                player2.disableEquip(list);
              }
              if (bool) {
                player2.disableJudge();
              }
              event.target.draw(num);
            },
            ai: {
              tag: {
                draw: 1
              },
              result: {
                target: 2
              }
            }
          };
        }
      },
      prompt(links, player) {
        if (!links[0][1]) {
          return "\u6062\u590D\u4E00\u4E2A\u88C5\u5907\u680F\u6216\u5224\u5B9A\u533A\u5E76\u83B7\u5F97\u3016\u6D3B\u58A8\u3017";
        }
        var numc = get.cnNumber(links.length);
        return "\u5E9F\u9664" + numc + "\u4E2A\u533A\u57DF\u5E76\u4EE4\u4E00\u540D\u89D2\u8272\u6478" + numc + "\u5F20\u724C";
      }
    },
    derivation: "rehuomo",
    ai: {
      order: 8,
      result: { player: 1 }
    },
    subSkill: { backup: {} }
  },
  xianwang: {
    audio: 2,
    mod: {
      globalTo(source, player, distance) {
        var num = player.countDisabledSlot();
        if (num > 0) {
          return distance + (num > 2 ? 2 : 1);
        }
      },
      globalFrom(source, player, distance) {
        var num = source.countDisabledSlot();
        if (num > 0) {
          return distance - (num > 2 ? 2 : 1);
        }
      }
    },
    ai: {
      combo: "midu"
    }
  },
  //刘巴
  dczhubi: {
    audio: 2,
    trigger: {
      global: ["loseAfter", "loseAsyncAfter"]
    },
    filter(event, player) {
      if (event.type != "discard" || event.getlx === false) {
        return false;
      }
      for (var i of event.cards) {
        if (get.suit(i, event.player) == "diamond" && get.position(i) === "d") {
          return true;
        }
      }
      return false;
    },
    prompt2: "\u68C0\u7D22\u4E00\u5F20\u3010\u65E0\u4E2D\u751F\u6709\u3011\u5E76\u7F6E\u4E8E\u724C\u5806\u9876",
    async content(event, trigger, player) {
      const card = get.cardPile(function(card2) {
        return card2.name == "wuzhong" && get.suit(card2) != "diamond";
      });
      if (card) {
        game.log(player, "\u5C06", card, "\u7F6E\u4E8E\u724C\u5806\u9876");
        await game.cardsGotoPile(card, "insert");
        await game.delayx();
      }
    }
  },
  dcliuzhuan: {
    audio: 2,
    group: ["dcliuzhuan_mark", "dcliuzhuan_gain"],
    mod: {
      targetEnabled(card) {
        if (card.cards) {
          for (var i of card.cards) {
            if (i.hasGaintag("dcliuzhuan_tag")) {
              return false;
            }
          }
        } else if (get.itemtype(card) == "card") {
          if (card.hasGaintag("dcliuzhuan_tag")) {
            return false;
          }
        }
      }
    },
    subSkill: {
      gain: {
        audio: "dcliuzhuan",
        trigger: { global: ["loseAfter", "loseAsyncAfter", "cardsDiscardAfter"] },
        forced: true,
        logTarget: () => _status.currentPhase,
        filter(event, player) {
          var current = _status.currentPhase;
          if (!current) {
            return false;
          }
          if (event.name == "cardsDiscard") {
            var evtx = event.getParent();
            if (evtx.name != "orderingDiscard") {
              return false;
            }
            var evtx2 = evtx.relatedEvent || evtx.getParent();
            return current.hasHistory("lose", function(evtx3) {
              var evtx4 = evtx3.relatedEvent || evtx3.getParent();
              if (evtx2 != evtx4) {
                return false;
              }
              for (var i2 in evtx3.gaintag_map) {
                if (evtx3.gaintag_map[i2].includes("dcliuzhuan_tag")) {
                  return true;
                }
              }
            });
          } else if (event.name == "lose") {
            if (event.player != current || event.position != ui.discardPile) {
              return false;
            }
            for (var i in event.gaintag_map) {
              if (event.gaintag_map[i].includes("dcliuzhuan_tag")) {
                return true;
              }
            }
            return false;
          }
          return current.hasHistory("lose", function(evt) {
            if (evt.getParent() != event || evt.position != ui.discardPile) {
              return false;
            }
            for (var i2 in evt.gaintag_map) {
              if (evt.gaintag_map[i2].includes("dcliuzhuan_tag")) {
                return true;
              }
            }
          });
        },
        async content(event, trigger, player) {
          let cards;
          const current = _status.currentPhase;
          if (trigger.name == "lose") {
            cards = trigger.hs.filter(function(i) {
              return trigger.gaintag_map[i.cardid] && trigger.gaintag_map[i.cardid].includes("dcliuzhuan_tag") && get.position(i, true) == "d";
            });
          } else if (trigger.name == "cardsDiscard") {
            const evtx = trigger.getParent();
            const evtx2 = evtx.relatedEvent || evtx.getParent();
            let bool = false;
            const history = current.getHistory("lose", function(evtx3) {
              const evtx4 = evtx3.relatedEvent || evtx3.getParent();
              if (evtx2 != evtx4) {
                return false;
              }
              for (const i in evtx3.gaintag_map) {
                if (evtx3.gaintag_map[i].includes("dcliuzhuan_tag")) {
                  return true;
                }
              }
            });
            cards = trigger.cards.filter(function(i) {
              for (const evt of history) {
                if (evt.gaintag_map[i.cardid] && evt.gaintag_map[i.cardid].includes("dcliuzhuan_tag") && get.position(i, true) == "d") {
                  return true;
                }
              }
              return false;
            });
          } else {
            cards = [];
            current.getHistory("lose", function(evt) {
              if (evt.getParent() != trigger || evt.position != ui.discardPile) {
                return false;
              }
              for (const card of evt.hs) {
                if (get.position(card, true) != "d") {
                  continue;
                }
                const i = card.cardid;
                if (evt.gaintag_map[i] && evt.gaintag_map[i].includes("dcliuzhuan_tag")) {
                  cards.push(card);
                }
              }
            });
          }
          if (cards && cards.length > 0) {
            await player.gain(cards, "gain2");
          }
        }
      },
      mark: {
        trigger: { global: "gainBegin" },
        forced: true,
        popup: false,
        silent: true,
        lastDo: true,
        filter(event, player) {
          if (player == event.player || event.player != _status.currentPhase) {
            return false;
          }
          var evt = event.getParent("phaseDraw");
          if (evt && evt.name == "phaseDraw") {
            return false;
          }
          return true;
        },
        async content(event, trigger, player) {
          trigger.gaintag.add("dcliuzhuan_tag");
          trigger.player.addTempSkill("dcliuzhuan_tag");
        }
      },
      tag: {
        charlotte: true,
        onremove: (player, skill) => player.removeGaintag(skill)
      }
    }
  },
  //张勋
  suizheng: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u4EE4\u4E00\u540D\u89D2\u8272\u4E0B\u56DE\u5408\u5185\u83B7\u5F97\u3016\u968F\u5F81\u3017\u6548\u679C").set("", (target) => {
        const player2 = get.player();
        const attitude = get.attitude(player2, target);
        if (target.hasJudge("lebu")) {
          return attitude / 2;
        }
        return attitude * get.threaten(target) * Math.sqrt(2 + (player2 === target ? player2.countCards("h", "sha") * 2 : target.countCards("h")));
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      target.addMark("suizheng_effect", 2, false);
      target.markAuto("suizheng_source", [player]);
      target.addTempSkill("suizheng_effect", {
        player: player === target ? "phaseJieshuBefore" : "phaseAfter"
      });
    },
    subSkill: {
      effect: {
        audio: "suizheng",
        charlotte: true,
        mod: {
          targetInRange(card) {
            if (card.name == "sha") {
              return true;
            }
          },
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + player.countMark("suizheng_effect");
            }
          }
        },
        trigger: { player: "phaseUseEnd" },
        forced: true,
        popup: false,
        filter(event, player) {
          const list = player.getStorage("suizheng_source");
          if (!list.some((current) => current.isIn())) {
            return false;
          }
          return player.hasHistory("sourceDamage", (evt) => {
            return evt.player.isIn() && evt.getParent("phaseUse") == event;
          });
        },
        async content(event, trigger, player) {
          const targets = player.getStorage("suizheng_source").slice(0).sortBySeat();
          event.targets = targets;
          for (const target of targets) {
            if (!target.isIn()) {
              continue;
            }
            const list = player.getHistory("sourceDamage", (evt) => {
              return evt.player.isIn() && evt.getParent("phaseUse") == trigger && target.canUse({ name: "sha", isCard: true }, evt.player, false);
            }).map((evt) => evt.player).toUniqued();
            if (!list.length) {
              continue;
            }
            const result = await target.chooseTarget("\u968F\u5F81\uFF1A\u662F\u5426\u5BF9\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\uFF1F", (card, player2, target2) => {
              return get.event().targets.includes(target2);
            }).set("targets", list).set("ai", (target2) => {
              const player2 = get.player();
              return get.effect(target2, { name: "sha" }, player2, player2);
            }).forResult();
            if (result == null ? void 0 : result.bool) {
              await target.useCard({ name: "sha", isCard: true }, result.targets[0], false);
            }
          }
        },
        onremove(player) {
          delete player.storage.suizheng_effect;
          delete player.storage.suizheng_source;
        },
        intro: { content: `\u4F7F\u7528\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u6B21\u6570\u4E0A\u9650+#` }
      }
    }
  },
  //纪灵
  dcshuangren: {
    audio: "shuangren",
    trigger: { player: "phaseUseBegin" },
    direct: true,
    preHidden: true,
    filter(event, player) {
      return player.countCards("h") > 0 && game.hasPlayer(function(current) {
        return current != player && player.canCompare(current);
      });
    },
    async content(event, trigger, player) {
      var goon;
      if (player.needsToDiscard() > 1) {
        goon = player.hasCard(function(card) {
          return card.number > 10 && get.value(card) <= 5;
        });
      } else if (player.hasSha()) {
        goon = player.hasCard(function(card) {
          return card.number >= 9 && get.value(card) <= 5 || get.value(card) <= 3;
        });
      } else {
        goon = player.hasCard(function(card) {
          return get.value(card) <= 5;
        });
      }
      const compareTargetResult = await player.chooseTarget(get.prompt2("dcshuangren"), function(card, player2, target2) {
        return player2.canCompare(target2);
      }).set("ai", function(target2) {
        var player2 = _status.event.player;
        if (_status.event.goon && get.attitude(player2, target2) < 0) {
          return get.effect(target2, { name: "sha" }, player2, player2);
        }
        return 0;
      }).set("goon", goon).setHiddenSkill(event.name).forResult();
      if (!compareTargetResult.bool) {
        return;
      }
      const target = compareTargetResult.targets[0];
      player.logSkill("dcshuangren", target);
      const compareResult = await player.chooseToCompare(target).forResult();
      if (!compareResult.bool) {
        player.addTempSkill("dcshuangren_debuff", "phaseUseAfter");
        return;
      }
      if (game.hasPlayer(function(current) {
        if (target == current || target.group != current.group) {
          return false;
        }
        return player.canUse("sha", current, false);
      })) {
        var str = "\u8BF7\u9009\u62E9\u89C6\u4E3A\u4F7F\u7528\u3010\u6740\u3011\u7684\u76EE\u6807";
        var str2 = "\u64CD\u4F5C\u63D0\u793A\uFF1A\u9009\u62E9\u4E00\u540D\u89D2\u8272B\uFF0C\u6216\u9009\u62E9\u5305\u542BA\uFF08" + get.translation(target) + "\uFF09\u5728\u5185\u7684\u4E24\u540D\u89D2\u8272A\u548CB\uFF08B\u7684\u52BF\u529B\u9700\u4E3A" + get.translation(target.group) + "\u52BF\u529B\uFF09";
        const useResult = await player.chooseTarget([1, 2], str, str2, true, function(card, player2, target2) {
          if (!player2.canUse("sha", target2, false)) {
            return false;
          }
          var current = _status.event.target;
          if (target2 == current) {
            return true;
          }
          if (target2.group != current.group) {
            return false;
          }
          if (!ui.selected.targets.length) {
            return true;
          }
          return ui.selected.targets[0] == current;
        }).set("ai", function(target2) {
          var player2 = _status.event.player;
          return get.effect(target2, { name: "sha" }, player2, player2);
        }).set("target", target).set("complexTarget", true).forResult();
        if (useResult.bool && useResult.targets && useResult.targets.length) {
          await player.useCard({ name: "sha", isCard: true }, useResult.targets, false);
        }
      } else {
        await player.useCard({ name: "sha", isCard: true }, target, false);
      }
    },
    subSkill: {
      debuff: {
        charlotte: true,
        mod: {
          cardEnabled(card) {
            if (card.name == "sha") {
              return false;
            }
          }
        }
      }
    }
  },
  //羊祜
  dcdeshao: {
    audio: 2,
    usable: 2,
    trigger: { target: "useCardToTargeted" },
    filter(event, player) {
      return player != event.player && get.color(event.card) == "black";
    },
    logTarget: "player",
    check(event, player) {
      var eff = get.effect(player, { name: "draw" }, player, player);
      if (player.countCards("h") + 1 <= event.player.countCards("h") && event.player.countCards("he") > 0) {
        eff += get.effect(event.player, { name: "guohe_copy2" }, player, player);
      }
      return eff;
    },
    async content(event, trigger, player) {
      await player.draw();
      var target = trigger.player;
      if (player.countCards("h") <= target.countCards("h") && target.countCards("he") > 0) {
        await player.discardPlayerCard(target, true, "he");
        player.addExpose(0.2);
      }
    }
  },
  dcmingfa: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    direct: true,
    filter(event, player) {
      return player.isPhaseUsing() && (event.card.name == "sha" || get.type(event.card) == "trick") && event.cards.filterInD().length > 0 && !player.getExpansions("dcmingfa").length;
    },
    async content(event, trigger, player) {
      var str, cards = trigger.cards.filterInD(), card = trigger.card;
      if (cards.length == 1 && card.name == cards[0].name && (card.nature || false) == (cards[0].nature || false)) {
        str = get.translation(cards[0]);
      } else {
        str = get.translation(trigger.card) + "\uFF08" + get.translation(cards) + "\uFF09";
      }
      var cardx = {
        name: trigger.card.name,
        nature: trigger.card.nature,
        isCard: true
      };
      const result = await player.chooseTarget(lib.filter.notMe, get.prompt("dcmingfa"), "\u5C06" + str + "\u4F5C\u4E3A\u201C\u660E\u4F10\u201D\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u5E76\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u8BE5\u89D2\u8272\u4E0B\u56DE\u5408\u7ED3\u675F\u65F6\u5BF9\u5176\u6267\u884C\u3016\u660E\u4F10\u3017\u7684\u540E\u7EED\u6548\u679C\u3002").set("card", cardx).set(
        "goon",
        (function() {
          var getMax = function(card2) {
            return Math.max.apply(
              Math,
              game.filterPlayer(function(current) {
                return current != player && lib.filter.targetEnabled2(card2, player, current);
              }).map(function(i) {
                return get.effect(i, card2, player, player) * Math.sqrt(Math.min(i.getHandcardLimit(), 1 + i.countCards("h")));
              }).concat([0])
            );
          };
          var eff1 = getMax(cardx);
          if (player.hasCard(function(card2) {
            if (card2.name != "sha" && get.type(card2) != "trick" || !player.hasValueTarget(card2, null, true)) {
              return false;
            }
            return getMax({
              name: get.name(card2),
              nature: get.nature(card2),
              isCard: true
            }) >= eff1;
          }, "hs")) {
            return false;
          }
          return true;
        })()
      ).set("ai", function(target2) {
        if (!_status.event.goon) {
          return 0;
        }
        var player2 = _status.event.player, card2 = _status.event.card;
        if (!lib.filter.targetEnabled2(card2, player2, target2)) {
          return 0;
        }
        return get.effect(target2, card2, player2, player2) * Math.sqrt(Math.min(target2.getHandcardLimit(), 1 + target2.countCards("h")));
      }).forResult();
      if (result.bool) {
        var target = result.targets[0];
        player.logSkill("dcmingfa", target);
        var card = {
          name: trigger.card.name,
          nature: trigger.card.nature,
          isCard: true
        };
        player.storage.dcmingfa_info = [card, target];
        player.addToExpansion(trigger.cards.filterInD(), "gain2").gaintag.add("dcmingfa");
      }
    },
    group: "dcmingfa_use",
    ai: { expose: 0.2 },
    intro: {
      mark(dialog, storage, player) {
        var cards = player.getExpansions("dcmingfa");
        if (!cards.length) {
          return "\u6CA1\u6709\u201C\u660E\u4F10\u201D\u724C";
        } else {
          dialog.add(cards);
        }
        var info = player.storage.dcmingfa_info;
        if (info) {
          dialog.addText("\u8BB0\u5F55\u724C\uFF1A" + get.translation(info[0]) + "<br>\u8BB0\u5F55\u76EE\u6807\uFF1A" + get.translation(info[1]));
        }
      },
      content: "expansion"
    },
    onremove(player, skill) {
      var cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile(cards);
      }
      delete player.storage.dcmingfa_info;
    },
    subSkill: {
      use: {
        audio: "dcmingfa",
        trigger: { global: ["phaseEnd", "die"] },
        forced: true,
        filter(event, player) {
          if (!player.storage.dcmingfa_info || !player.getExpansions("dcmingfa").length) {
            return false;
          }
          return event.player == player.storage.dcmingfa_info[1];
        },
        async content(event, trigger, player) {
          const target = trigger.player;
          event.target = target;
          const card = player.storage.dcmingfa_info[0];
          delete player.storage.dcmingfa_info;
          event.card = card;
          const count = Math.max(1, Math.min(5, target.countCards("h")));
          if (event.player.isIn()) {
            for (let i = 0; i < count; i++) {
              if (target.isIn() && lib.filter.targetEnabled2(card, player, target)) {
                await player.useCard(get.copy(card), target);
              }
            }
          }
          const cards = player.getExpansions("dcmingfa");
          if (cards.length > 0) {
            await player.loseToDiscardpile(cards);
          }
        }
      }
    }
  },
  //蔡瑁张允
  lianzhou: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      if (!player.isLinked()) {
        return true;
      }
      return game.hasPlayer(function(current) {
        return current != player && current.hp == player.hp && !current.isLinked();
      });
    },
    async content(event, trigger, player) {
      let result;
      if (!player.isLinked()) {
        await player.link();
      }
      const num = game.countPlayer((current) => {
        return current != player && current.hp == player.hp && !current.isLinked();
      });
      if (num <= 0) {
        return;
      }
      result = await player.chooseTarget([1, num], "\u9009\u62E9\u6A2A\u7F6E\u4EFB\u610F\u540D\u4F53\u529B\u503C\u7B49\u4E8E\u4F60\u7684\u89D2\u8272", function(card, player2, current) {
        return current != player2 && current.hp == player2.hp && !current.isLinked();
      }).set("ai", function(target) {
        const player2 = _status.event.player;
        return get.effect(target, { name: "tiesuo" }, player2, player2);
      }).forResult();
      if (result.bool) {
        const targets = result.targets.sortBySeat();
        player.line(targets, "green");
        for (const i of targets) {
          i.link();
        }
      }
    },
    ai: { halfneg: true }
  },
  jinglan: {
    audio: 2,
    trigger: { source: "damageSource" },
    forced: true,
    async content(event, trigger, player) {
      var delta = player.countCards("h") - player.hp;
      if (delta > 0) {
        player.chooseToDiscard("h", 4, true);
      } else if (delta == 0) {
        player.chooseToDiscard("he", true);
        player.recover();
      } else {
        player.damage("fire", "nosource");
        player.draw(5);
      }
    },
    ai: { halfneg: true }
  },
  //滕公主
  xingchong: {
    audio: 2,
    trigger: { global: "roundStart" },
    direct: true,
    filter(event, player) {
      return player.maxHp > 0;
    },
    async content(event, trigger, player) {
      var list = [];
      for (var i = 0; i <= Math.min(5, player.maxHp); i++) {
        list.push(get.cnNumber(i) + "\u5F20");
      }
      list.push("cancel2");
      const controlResult = await player.chooseControl(list).set("prompt", get.prompt("xingchong")).set("prompt2", "\u8BF7\u9996\u5148\u9009\u62E9\u6478\u724C\u7684\u5F20\u6570").set("ai", function() {
        var player2 = _status.event.player, num1 = player2.maxHp, num22 = player2.countCards("h");
        if (num1 <= num22) {
          return 0;
        }
        return Math.ceil((num1 - num22) / 2);
      }).forResult();
      if (controlResult.control == "cancel2") {
        return;
      }
      player.logSkill("xingchong");
      const num2 = controlResult.index;
      if (num2 > 0) {
        await player.draw(num2);
      }
      const num = Math.min(5, player.maxHp) - num2;
      if (num == 0) {
        return;
      }
      if (player.countCards("h") <= 0) {
        return;
      }
      const cardResult = await player.chooseCard("h", [1, Math.min(player.countCards("h"), num)], "\u8BF7\u9009\u62E9\u8981\u5C55\u793A\u7684\u724C").set("ai", () => 1 + Math.random()).forResult();
      if (cardResult.bool) {
        var cards = cardResult.cards;
        player.showCards(cards, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u5E78\u5BA0\u3011");
        player.addGaintag(cards, "xingchong");
        player.addTempSkill("xingchong_effect", "roundStart");
      }
    },
    subSkill: {
      effect: {
        audio: "xingchong",
        trigger: {
          player: ["loseAfter"],
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        filter(event, player) {
          var evt = event.getl(player);
          if (!evt || !evt.cards2 || !evt.cards2.length) {
            return false;
          }
          if (event.name == "lose") {
            for (var i in event.gaintag_map) {
              if (event.gaintag_map[i].includes("xingchong")) {
                return true;
              }
            }
            return false;
          }
          return player.hasHistory("lose", function(evt2) {
            if (event != evt2.getParent()) {
              return false;
            }
            for (var i2 in evt2.gaintag_map) {
              if (evt2.gaintag_map[i2].includes("xingchong")) {
                return true;
              }
            }
            return false;
          });
        },
        forced: true,
        popup: false,
        charlotte: true,
        onremove(player) {
          player.removeGaintag("xingchong");
        },
        async content(event, trigger, player) {
          if (trigger.delay === false) {
            await game.delayx();
          }
          player.logSkill("xingchong_effect");
          let num = 0;
          if (trigger.name === "lose") {
            for (const i in trigger.gaintag_map) {
              if (trigger.gaintag_map[i].includes("xingchong")) {
                num++;
              }
            }
          } else {
            player.getHistory("lose", (evt) => {
              if (trigger !== evt.getParent()) {
                return false;
              }
              for (const i in evt.gaintag_map) {
                if (evt.gaintag_map[i].includes("xingchong")) {
                  num++;
                }
              }
            });
          }
          await player.draw(2 * num);
        }
      }
    }
  },
  liunian: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    forced: true,
    filter(event, player) {
      return game.hasGlobalHistory("cardMove", function(evt) {
        return evt.washCard && (evt.shuffleNumber == 1 || evt.shuffleNumber == 2);
      });
    },
    async content(event, trigger, player) {
      if (game.hasGlobalHistory("cardMove", function(evt) {
        return evt.washCard && evt.shuffleNumber == 1;
      })) {
        player.gainMaxHp();
        await game.delayx();
      }
      if (game.hasGlobalHistory("cardMove", function(evt) {
        return evt.washCard && evt.shuffleNumber == 2;
      })) {
        player.recover();
        await game.delayx();
      } else {
        return;
      }
      player.addSkill("liunian_effect");
      player.addMark("liunian_effect", 10, false);
    },
    subSkill: {
      effect: {
        charlotte: true,
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("liunian_effect");
          }
        },
        marktext: "\u5E74",
        intro: {
          content: "\u624B\u724C\u4E0A\u9650+#"
        }
      }
    }
  },
  //黄承彦
  dcjiezhen: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target != player;
    },
    async content(event, trigger, player) {
      const { target } = event;
      const skills2 = target.getSkills(null, false, false).filter((skill) => {
        if (skill == "bazhen") {
          return;
        }
        var info = get.info(skill);
        return info && !get.is.locked(skill) && !info.limited && !info.juexingji && !info.zhuSkill && !info.charlotte && !info.persevereSkill;
      });
      target.addAdditionalSkills("dcjiezhen_blocker", "bazhen");
      target.addSkill("dcjiezhen_blocker");
      target.markAuto("dcjiezhen_blocker", skills2);
      player.addSkill("dcjiezhen_clear");
      player.markAuto("dcjiezhen_clear", [target]);
    },
    ai: {
      order: 1,
      result: {
        target(player, target) {
          var skills2 = target.getSkills(null, false, false).filter(function(i) {
            if (i == "bazhen") {
              return;
            }
            var info = get.info(i);
            return info && !get.is.locked(i) && !info.limited && !info.juexingji && !info.zhuSkill && !info.charlotte && !info.persevereSkill;
          });
          if (!skills2.length && target.hasEmptySlot(2)) {
            return 1;
          }
          return -0.5 * skills2.length;
        }
      }
    },
    subSkill: {
      blocker: {
        init(player, skill) {
          player.addSkillBlocker(skill);
        },
        onremove(player, skill) {
          player.removeSkillBlocker(skill);
          player.removeAdditionalSkill(skill);
          delete player.storage.dcjiezhen_blocker;
        },
        charlotte: true,
        locked: true,
        skillBlocker(skill, player) {
          return skill != "bazhen" && skill != "dcjiezhen_blocker" && !lib.skill[skill].charlotte && !lib.skill[skill].persevereSkill && player.getStorage("dcjiezhen_blocker").includes(skill);
        },
        mark: true,
        marktext: "\u9635",
        intro: {
          markcount: () => 0,
          content(storage, player, skill) {
            if (storage.length) {
              return "\u5931\u6548\u6280\u80FD\uFF1A" + get.translation(storage);
            }
            return "\u65E0\u5931\u6548\u6280\u80FD";
          }
        }
      },
      clear: {
        audio: "dcjiezhen",
        charlotte: true,
        trigger: {
          global: ["judgeAfter", "die"],
          player: "phaseBegin"
        },
        forced: true,
        forceDie: true,
        onremove: true,
        filter(event, player) {
          if (event.name == "die") {
            return player == event.player || player.getStorage("dcjiezhen_clear").includes(event.player);
          } else if (event.name == "judge") {
            return event.skill == "bagua" && player.getStorage("dcjiezhen_clear").includes(event.player);
          }
          return player.getStorage("dcjiezhen_clear").length > 0;
        },
        logTarget(event, player) {
          if (event.name != "phase") {
            return event.player;
          }
          return player.getStorage("dcjiezhen_clear");
        },
        async content(event, trigger, player) {
          const targets = player.getStorage("dcjiezhen_clear");
          if (trigger.name == "die" && player == trigger.player) {
            for (const target of targets) {
              target.removeSkill("dcjiezhen_blocker");
            }
            player.removeSkill("dcjiezhen_clear");
            return;
          }
          const list = trigger.name == "phase" ? targets.slice(0).sortBySeat() : [trigger.player];
          for (const target of list) {
            const storage = player.getStorage("dcjiezhen_clear");
            if (storage.includes(target)) {
              storage.remove(target);
              target.removeSkill("dcjiezhen_blocker");
              if (target.isIn() && target.countGainableCards(player, "hej") > 0) {
                await player.gainPlayerCard(target, "hej", true);
              }
            }
          }
          player.removeSkill("dcjiezhen_clear");
        }
      }
    },
    derivation: "bazhen"
  },
  dczecai: {
    audio: 2,
    trigger: { global: "roundEnd" },
    limited: true,
    skillAnimation: true,
    animationColor: "soil",
    getMax() {
      const getNum = function(current2) {
        var history = current2.actionHistory;
        var num = 0;
        for (var i = history.length - 1; i >= 0; i--) {
          for (var j = 0; j < history[i].useCard.length; j++) {
            if (get.type2(history[i].useCard[j].card, false) == "trick") {
              num++;
            }
          }
          if (history[i].isRound) {
            break;
          }
        }
        return num;
      };
      let max = 0, current = false, targets = game.filterPlayer();
      for (const target of targets) {
        const num = getNum(target);
        if (num > max) {
          max = num;
          current = target;
        } else if (num == max) {
          current = false;
        }
      }
      return current;
    },
    async cost(event, trigger, player) {
      const target = lib.skill.dczecai.getMax();
      let str = "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u3016\u96C6\u667A\u3017\u76F4\u5230\u4E0B\u4E00\u8F6E\u7ED3\u675F";
      if (target && target != player) {
        str += "\uFF1B\u82E5\u9009\u62E9\u7684\u76EE\u6807\u4E3A" + get.translation(target) + "\uFF0C\u5219\u5176\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u7684\u56DE\u5408";
      }
      event.result = await player.chooseTarget(lib.filter.notMe, get.prompt(event.skill), str).set("maximum", event.target).set("ai", function(target2) {
        if (target2 != _status.event.maximum) {
          return 0;
        }
        return get.attitude(_status.event.player, target2);
      }).forResult();
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const target = event.targets[0];
      await target.addAdditionalSkills("dczecai_effect", "rejizhi");
      target.addTempSkill("dczecai_effect", "roundEnd");
      if (target == lib.skill.dczecai.getMax()) {
        target.insertPhase();
      }
    },
    derivation: "rejizhi",
    subSkill: {
      effect: {
        charlotte: true,
        mark: true,
        marktext: "\u624D",
        intro: { content: "\u5DF2\u62E5\u6709\u6280\u80FD\u3016\u96C6\u667A\u3017" }
      }
    }
  },
  dcyinshi: {
    audio: 2,
    trigger: { player: "damageBegin" },
    usable: 1,
    filter(event, player) {
      return !event.card || get.color(event.card) == "none";
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.cancel();
    },
    group: "dcyinshi_gain",
    subSkill: {
      gain: {
        audio: "dcyinshi",
        trigger: { global: "judgeEnd" },
        forced: true,
        filter(event, player) {
          return event.skill == "bagua" && event.result.card && get.position(event.result.card, true) == "o";
        },
        async content(event, trigger, player) {
          player.gain(trigger.result.card, "gain2");
        }
      }
    }
  },
  //高览
  xizhen: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    direct: true,
    filter(event, player) {
      return game.hasPlayer(function(current) {
        return current != player && (player.canUse("sha", current, false) || player.canUse("juedou", current, false));
      });
    },
    async content(event, trigger, player) {
      const targetResult = await player.chooseTarget(get.prompt("xizhen"), "\u89C6\u4E3A\u5BF9\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u6216\u3010\u51B3\u6597\u3011", function(card, player2, target2) {
        return target2 != player2 && (player2.canUse("sha", target2, false) || player2.canUse("juedou", target2, false));
      }).set("ai", function(target2) {
        var player2 = _status.event.player;
        var eff1 = 0, eff2 = 0;
        if (player2.canUse("sha", target2, false)) {
          eff1 = get.effect(target2, { name: "sha" }, player2, player2);
        }
        if (player2.canUse("juedou", target2, false)) {
          eff2 = get.effect(target2, { name: "juedou" }, player2, player2);
        }
        var effx = Math.max(eff1, eff2);
        if (effx <= 0) {
          return 0;
        }
        if (target2.isHealthy()) {
          effx *= 3;
        }
        if (get.attitude(player2, target2) > 0) {
          effx *= 1.6;
        }
        return effx;
      }).forResult();
      if (!targetResult.bool) {
        return;
      }
      const target = targetResult.targets[0];
      player.logSkill("xizhen", target);
      const list = [];
      if (player.canUse("sha", target, false)) {
        list.push("sha");
      }
      if (player.canUse("juedou", target, false)) {
        list.push("juedou");
      }
      let control;
      if (list.length == 1) {
        control = list[0];
      } else {
        const controlResult = await player.chooseControl(list).set("prompt", "\u89C6\u4E3A\u5BF9" + get.translation(target) + "\u4F7F\u7528\u2026").set("target", target).set("ai", function() {
          var player2 = _status.event.player, target2 = _status.event.target;
          var eff1 = get.effect(target2, { name: "sha" }, player2, player2), eff2 = get.effect(target2, { name: "juedou" }, player2, player2);
          return eff1 > eff2 ? 0 : 1;
        }).forResult();
        control = controlResult.control;
      }
      await player.useCard({ name: control, isCard: true }, target, false);
      if (target.isIn()) {
        player.storage.xizhen_effect = target;
        player.addTempSkill("xizhen_effect", "phaseUseAfter");
      }
    },
    subSkill: {
      effect: {
        audio: "xizhen",
        charlotte: true,
        onremove: true,
        trigger: { global: ["useCard", "respond"] },
        logTarget(event, player) {
          return player.storage.xizhen_effect;
        },
        forced: true,
        filter(event, player) {
          return Array.isArray(event.respondTo) && event.respondTo[0] == player && player.storage.xizhen_effect && player.storage.xizhen_effect.isIn();
        },
        async content(event, trigger, player) {
          const target = player.storage.xizhen_effect;
          await target.recover();
          await player.draw(target.isHealthy() ? 2 : 1);
        },
        mark: "character",
        intro: { content: "\u5DF2\u6307\u5B9A$\u4E3A\u76EE\u6807" }
      }
    }
  },
  //管宁
  dunshi: {
    audio: 2,
    enable: ["chooseToUse", "chooseToRespond"],
    usable: 1,
    init(player, skill) {
      if (!player.storage[skill]) {
        player.storage[skill] = [["sha", "shan", "tao", "jiu"], 0];
      }
    },
    hiddenCard(player, name) {
      if (player.storage.dunshi && player.storage.dunshi[0].includes(name) && !player.getStat("skill").dunshi) {
        return true;
      }
      return false;
    },
    marktext: "\u5E2D",
    mark: true,
    intro: {
      markcount(storage) {
        return storage[1];
      },
      content(storage, player) {
        if (!storage) {
          return;
        }
        var str = "<li>";
        if (!storage[0].length) {
          str += "\u5DF2\u65E0\u53EF\u7528\u724C";
        } else {
          str += "\u5269\u4F59\u53EF\u7528\u724C\uFF1A";
          str += get.translation(storage[0]);
        }
        str += "<br><li>\u201C\u5E2D\u201D\u6807\u8BB0\u6570\u91CF\uFF1A";
        str += storage[1];
        return str;
      }
    },
    filter(event, player) {
      if (event.type == "wuxie") {
        return false;
      }
      var storage = player.storage.dunshi;
      if (!storage || !storage[0].length) {
        return false;
      }
      for (var i of storage[0]) {
        var card = { name: i, isCard: true };
        if (event.filterCard(card, player, event)) {
          return true;
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        var list = [];
        var storage = player.storage.dunshi;
        for (var i of storage[0]) {
          list.push(["\u57FA\u672C", "", i]);
        }
        return ui.create.dialog("\u9041\u4E16", [list, "vcard"], "hidden");
      },
      filter(button, player) {
        var evt = _status.event.getParent();
        return evt.filterCard({ name: button.link[2], isCard: true }, player, evt);
      },
      check(button) {
        var card = { name: button.link[2] }, player = _status.event.player;
        if (_status.event.getParent().type != "phase") {
          return 1;
        }
        if (card.name == "jiu") {
          return 0;
        }
        if (card.name == "sha" && player.hasSkill("jiu")) {
          return 0;
        }
        return player.getUseValue(card, null, true);
      },
      backup(links, player) {
        return {
          audio: "dunshi",
          filterCard() {
            return false;
          },
          popname: true,
          viewAs: {
            name: links[0][2],
            isCard: true
          },
          selectCard: -1,
          async precontent(event, trigger, player2) {
            player2.addTempSkill("dunshi_damage");
            player2.storage.dunshi_damage = event.result.card.name;
          }
        };
      },
      prompt(links, player) {
        return "\u9009\u62E9\u3010" + get.translation(links[0][2]) + "\u3011\u7684\u76EE\u6807";
      }
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        var storage = player.storage.dunshi;
        if (!storage || !storage[0].length) {
          return false;
        }
        if (player.getStat("skill").dunshi) {
          return false;
        }
        switch (tag) {
          case "respondSha":
            return (_status.event.type != "phase" || player == game.me || player.isUnderControl() || player.isOnline()) && storage[0].includes("sha");
          case "respondShan":
            return storage[0].includes("shan");
          case "save":
            if (arg == player && storage[0].includes("jiu")) {
              return true;
            }
            return storage[0].includes("tao");
        }
      },
      order: 2,
      result: {
        player(player) {
          if (_status.event.type == "dying") {
            return get.attitude(player, _status.event.dying);
          }
          return 1;
        }
      }
    },
    initList() {
      var list, skills2 = [], banned = [], bannedInfo = ["\u6E38\u620F\u5F00\u59CB\u65F6"];
      if (get.mode() == "guozhan") {
        list = [];
        for (var i in lib.characterPack.mode_guozhan) {
          list.push(i);
        }
      } else if (_status.connectMode) {
        list = get.charactersOL();
      } else {
        list = [];
        for (var i in lib.character) {
          if (lib.filter.characterDisabled2(i) || lib.filter.characterDisabled(i)) {
            continue;
          }
          list.push(i);
        }
      }
      for (var i of list) {
        if (i.indexOf("gz_jun") == 0) {
          continue;
        }
        for (var j of lib.character[i][3]) {
          var skill = lib.skill[j];
          if (!skill || skill.zhuSkill || banned.includes(j)) {
            continue;
          }
          if (skill.ai && (skill.ai.combo || skill.ai.neg)) {
            continue;
          }
          const infox = get.skillInfoTranslation(j);
          if (bannedInfo.some((item) => infox.includes(item))) {
            continue;
          }
          const info = get.plainText(get.translation(j));
          if ("\u4EC1/\u4E49/\u793C/\u667A/\u4FE1".split("/").some((item) => info.includes(item))) {
            skills2.add(j);
          }
        }
      }
      _status.dunshi_list = skills2;
    },
    subSkill: {
      backup: { audio: "dunshi" },
      damage: {
        audio: "dunshi",
        trigger: { global: "damageBegin2" },
        forced: true,
        charlotte: true,
        filter(event, player) {
          return event.source == _status.currentPhase;
        },
        onremove: true,
        logTarget: "source",
        async content(event, trigger, player) {
          const cardname = player.storage.dunshi_damage;
          player.removeSkill("dunshi_damage");
          const target = trigger.source;
          const card = get.translation(trigger.source), card2 = get.translation(cardname), card3 = get.translation(trigger.player);
          const list = ["\u9632\u6B62\u5373\u5C06\u5BF9" + card3 + "\u9020\u6210\u7684\u4F24\u5BB3\uFF0C\u5E76\u4EE4" + card + "\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD\u540D\u4E2D\u5305\u542B\u201C\u4EC1/\u4E49/\u793C/\u667A/\u4FE1\u201D\u7684\u6280\u80FD", "\u4ECE\u3016\u9041\u4E16\u3017\u4E2D\u5220\u9664\u3010" + card2 + "\u3011\u5E76\u83B7\u5F97\u4E00\u679A\u201C\u5E2D\u201D", "\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u6478\u7B49\u540C\u4E8E\u201C\u5E2D\u201D\u6570\u7684\u724C"];
          const result = await player.chooseButton([
            "\u9041\u4E16\uFF1A\u8BF7\u9009\u62E9\u4E24\u9879",
            [
              list.map((item, i2) => {
                return [i2, item];
              }),
              "textbutton"
            ]
          ]).set("forced", true).set("selectButton", 2).set("ai", function(button) {
            var player2 = _status.event.player;
            switch (button.link) {
              case 0:
                if (get.attitude(player2, _status.currentPhase) > 0) {
                  return 3;
                }
                return 0;
              case 1:
                return 1;
              case 2:
                var num = player2.storage.dunshi[1];
                for (var i2 of ui.selected.buttons) {
                  if (i2.link == 1) {
                    num++;
                  }
                }
                if (num > 0 && player2.isDamaged()) {
                  return 2;
                }
                return 0;
            }
          }).forResult();
          const links = result.links.sort();
          for (var i of links) {
            game.log(player, "\u9009\u62E9\u4E86", "#g\u3010\u9041\u4E16\u3011", "\u7684", "#y\u9009\u9879" + get.cnNumber(i + 1, true));
          }
          if (links.includes(0)) {
            trigger.cancel();
            if (!_status.dunshi_list) {
              lib.skill.dunshi.initList();
            }
            var skills2 = _status.dunshi_list.filter(function(i2) {
              return !target.hasSkill(i2, null, null, false);
            }).randomGets(3);
            if (skills2.length) {
              const videoId = lib.status.videoId++;
              var func = function(skills3, id, target2) {
                var dialog = ui.create.dialog("forcebutton");
                dialog.videoId = id;
                dialog.add("\u4EE4" + get.translation(target2) + "\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD");
                for (var i2 = 0; i2 < skills3.length; i2++) {
                  dialog.add('<div class="popup pointerdiv" style="width:80%;display:inline-block"><div class="skill">\u3010' + get.translation(skills3[i2]) + "\u3011</div><div>" + lib.translate[skills3[i2] + "_info"] + "</div></div>");
                }
                dialog.addText(" <br> ");
              };
              if (player.isOnline()) {
                player.send(func, skills2, videoId, target);
              } else if (player == game.me) {
                func(skills2, videoId, target);
              }
              const controlResult = await player.chooseControl(skills2).set("ai", function() {
                var controls = _status.event.controls;
                if (controls.includes("cslilu")) {
                  return "cslilu";
                }
                if (controls.includes("zhichi")) {
                  return "zhichi";
                }
                return controls[0];
              }).forResult();
              game.broadcastAll("closeDialog", videoId);
              target.addSkills(controlResult.control);
            }
          }
          var storage = player.storage.dunshi;
          if (links.includes(1)) {
            storage[0].remove(cardname);
            storage[1]++;
            player.markSkill("dunshi");
          }
          if (links.includes(2)) {
            player.loseMaxHp();
            if (storage[1] > 0) {
              await player.draw(storage[1]);
            }
          }
        }
      }
    }
  },
  //吉本
  xunli: {
    audio: 2,
    trigger: { global: ["loseAfter", "loseAsyncAfter"] },
    forced: true,
    filter(event, player) {
      if (event.getParent("lieyi", true)) {
        return false;
      }
      if (event.type != "discard" || event.getlx === false || player.getExpansions("xunli").length >= 9) {
        return false;
      }
      return event.cards.some((card) => {
        var _a;
        return get.position(card, true) === "d" && get.color(card, ((_a = event.cards2) == null ? void 0 : _a.includes(card)) ? event.player : false) === "black";
      });
    },
    async content(event, trigger, player) {
      const num = 9 - player.getExpansions("xunli").length;
      if (num <= 0) {
        return;
      }
      const cards = trigger.cards.filter((card) => {
        var _a;
        return get.position(card, true) == "d" && get.color(card, ((_a = trigger.cards2) == null ? void 0 : _a.includes(card)) ? trigger.player : false) == "black";
      }).randomGets(num);
      const next = player.addToExpansion("gain2", cards);
      next.gaintag.add("xunli");
      await next;
    },
    marktext: "\u75A0",
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    group: "xunli_exchange",
    subSkill: {
      exchange: {
        audio: "xunli",
        trigger: { player: "phaseUseBegin" },
        filter(event, player) {
          return player.hasExpansions("xunli") && player.hasCards("h", (card) => get.color(card, player) == "black");
        },
        async cost(event, trigger, player) {
          var _a;
          const cards = player.getExpansions("xunli");
          if (!cards.length || !player.countCards("h")) {
            return;
          }
          const next = player.chooseToMove("\u5BFB\u75A0\uFF1A\u662F\u5426\u4EA4\u6362\u201C\u75A0\u201D\u548C\u9ED1\u8272\u624B\u724C\uFF1F");
          next.set("list", [
            [get.translation(player) + "\uFF08\u4F60\uFF09\u7684\u75A0", cards],
            ["\u624B\u724C\u533A", player.getCards("h", (card) => get.color(card, player) == "black")]
          ]);
          next.set("filterMove", (from, to) => typeof to != "number");
          next.set("processAI", (list) => {
            const player2 = _status.event.player;
            const getv = (card) => {
              if (get.info(card).toself) {
                return 0;
              }
              return player2.getUseValue(card, false);
            };
            const cards2 = list[0][1].concat(list[1][1]).sort((a, b) => getv(b) - getv(a));
            const cards22 = cards2.splice(0, player2.getExpansions("xunli").length);
            return [cards22, cards2];
          });
          const result = await next.forResult();
          event.result = {
            bool: ((_a = result == null ? void 0 : result.moved) == null ? void 0 : _a.length) > 0,
            cost_data: result == null ? void 0 : result.moved
          };
        },
        async content(event, trigger, player) {
          const pushs = event.cost_data[0];
          const gains = event.cost_data[1];
          pushs.removeArray(player.getExpansions("xunli"));
          gains.removeArray(player.getCards("h"));
          if (!pushs.length || pushs.length != gains.length) {
            return;
          }
          const gain = player.addToExpansion(pushs, player, "giveAuto");
          gain.gaintag.add("xunli");
          await gain;
          game.log(player, "\u5C06", pushs, "\u4F5C\u4E3A\u201C\u75A0\u201D\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A");
          await player.gain(gains, "gain2");
        }
      }
    },
    ai: { notemp: true }
  },
  zhishi: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill)).set("ai", (target) => {
        const player2 = get.player();
        let att = get.attitude(player2, target);
        if (att <= 4) {
          return 0;
        }
        if (target.hasSkillTag("nogain")) {
          att /= 10;
        }
        return att;
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.addTempSkill("zhishi_mark", { player: "phaseBegin" });
      player.markAuto("zhishi_mark", [target]);
    },
    ai: {
      combo: "xunli",
      expose: 0.3
    },
    subSkill: {
      mark: {
        charlotte: true,
        onremove: true,
        mark: "characters",
        intro: { content: "\u51B3\u5B9A\u5E2E\u52A9$\uFF0C\u5177\u4F53\u5E2E\u4E0D\u5E2E\u53E6\u8BF4" },
        trigger: { global: ["dying", "useCardToTargeted"] },
        filter(event, player) {
          if (!player.hasExpansions("xunli")) {
            return false;
          }
          const storage = player.getStorage("zhishi_mark");
          if (event.name == "dying") {
            return storage.includes(event.player);
          }
          return event.card.name == "sha" && storage.includes(event.target);
        },
        async cost(event, trigger, player) {
          const target = get.info(event.skill).logTarget(trigger, player);
          const result = await player.chooseButton([get.prompt(event.skill, target), '<div class="text center">\u5F03\u7F6E\u4EFB\u610F\u5F20\u201C\u75A0\u201D\u5E76\u4EE4\u5176\u6478\u7B49\u91CF\u7684\u724C</div>', player.getExpansions("xunli")], [1, Infinity], "allowChooseAll").set("ai", (button) => {
            const { player: player2, target: target2 } = get.event();
            const att = get.attitude(player2, target2);
            const card = button.link;
            if (att <= 0) {
              return 0;
            }
            if (target2.hp < 1 && target2 != get.zhu(player2)) {
              return 0;
            }
            if (target2.hasSkillTag("nogain")) {
              return 0;
            }
            return target2.getUseValue(card, false);
          }).forResult();
          event.result = {
            bool: result.bool,
            cost_data: result.links
          };
        },
        logTarget(event, player) {
          return event.name == "dying" ? event.player : event.target;
        },
        async content(event, trigger, player) {
          const target = event.targets[0];
          const links = event.cost_data;
          await player.loseToDiscardpile(links);
          await target.draw(links.length);
        }
      }
    }
  },
  lieyi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasExpansions("xunli") && game.hasPlayer((current) => current != player);
    },
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const { target } = event;
      const cards = player.getExpansions("xunli");
      await player.showCards(cards, `${get.translation(player)}\u5BF9${get.translation(target)}\u53D1\u52A8\u4E86\u3010\u70C8\u533B\u3011`);
      let bool = false;
      while (true) {
        const cards2 = player.getExpansions("xunli");
        const cards22 = cards2.filter((card) => target.isIn() && player.canUse(card, target, false));
        if (cards22.length) {
          const result = await player.chooseButton([`\u8BF7\u9009\u62E9\u4F60\u8981\u5BF9${get.translation(target)}\u4F7F\u7528\u7684\u4E00\u5F20\u724C`, cards22]).set("ai", (button) => {
            const { player: player2, target: target2 } = get.event();
            return get.effect(target2, button.link, player2, player2);
          }).set("target", target).forResult();
          if (result == null ? void 0 : result.bool) {
            const next = player.useCard(result.links[0], target, false);
            await next;
            if (!bool && target.hasHistory("damage", (evt) => evt.getParent("lieyi") == next.getParent() && evt._dyinged)) {
              bool = true;
            }
            continue;
          }
        }
        if (cards2.length) {
          await player.loseToDiscardpile(cards2);
        }
        if (!bool) {
          await player.loseHp();
        }
        return;
      }
    },
    ai: {
      order(item, player) {
        return Math.max(get.order({ name: "sha" }), 2) - 0.2;
      },
      result: {
        target(player, target) {
          var cards = player.getExpansions("xunli");
          var effect = 0, damage = 0;
          for (var i of cards) {
            if (player.canUse(i, target, false)) {
              effect += get.effect(target, i, player, target);
              damage += get.tag(i, "damage");
            }
          }
          if (damage >= target.hp) {
            return effect;
          }
          if (player.hp > 2 && cards.length > 3) {
            return effect / 3;
          }
          return 0;
        }
      },
      combo: "xunli"
    }
  },
  //马日磾
  bingjie: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    check(event, player) {
      return player.maxHp > 3 && player.isDamaged() && player.hasCard(function(card) {
        return game.hasPlayer(function(current) {
          return current != player && get.attitude(player, current) < 0 && player.canUse(card, current, null, true) && get.effect(current, card, player, player) > 0;
        }) && player.hasValueTarget(card);
      }, "hs");
    },
    async content(event, trigger, player) {
      await player.loseMaxHp();
      player.addTempSkill("bingjie_effect");
      game.delayx();
    },
    subSkill: {
      effect: {
        audio: "bingjie",
        trigger: { player: "useCardToPlayered" },
        forced: true,
        charlotte: true,
        logTarget: "target",
        filter(event, player) {
          return event.target != player && (event.card.name == "sha" || get.type(event.card, null, false) == "trick") && event.target.countCards("he") > 0;
        },
        async content(event, trigger, player) {
          const result = await trigger.target.chooseToDiscard("he", true).forResult();
          if (result.bool && result.cards.length && get.color(result.cards[0], trigger.target) == get.color(trigger.card)) {
            game.log(trigger.target, "\u4E0D\u80FD\u54CD\u5E94", trigger.card);
            trigger.directHit.push(trigger.target);
          }
        },
        ai: {
          effect: {
            player_use(card, player, target) {
              if (player !== target && get.itemtype(target) === "player" && (card.name === "sha" || get.type(card, null, false) === "trick") && target.countCards("he") && !target.hasSkillTag("noh")) {
                return [1, 0, 1, -1];
              }
            }
          }
        }
      }
    }
  },
  zhengding: {
    audio: 2,
    trigger: { player: ["useCard", "respond"] },
    forced: true,
    filter(event, player) {
      if (player == _status.currentPhase) {
        return false;
      }
      if (!Array.isArray(event.respondTo)) {
        return false;
      }
      if (player == event.respondTo[0]) {
        return false;
      }
      var color = get.color(event.card);
      if (color == "none") {
        return false;
      }
      return color == get.color(event.respondTo[1]);
    },
    async content(event, trigger, player) {
      player.gainMaxHp();
      await player.recover();
    }
  },
  //孙茹
  xiecui: {
    audio: 2,
    trigger: { global: "damageBegin1" },
    filter(event, player) {
      var source = event.source;
      if (!source || source != _status.currentPhase || event.getParent().type != "card") {
        return false;
      }
      return !source.hasHistory("sourceDamage", function(evt) {
        return evt.getParent().type == "card";
      });
    },
    logTarget: "source",
    prompt2(event, player) {
      var str = "\u4EE4" + get.translation(event.player) + "\u5373\u5C06\u53D7\u5230\u7684";
      str += "" + event.num + "\u70B9";
      if (event.hasNature("linked")) {
        str += get.translation(event.nature) + "\u5C5E\u6027";
      }
      str += "\u4F24\u5BB3+1";
      if (event.source.group == "wu") {
        var cards = event.cards.filterInD();
        if (cards.length) {
          str += "\uFF1B\u7136\u540E" + get.translation(event.source) + "\u83B7\u5F97" + get.translation(cards) + "\uFF0C\u4E14\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650+1";
        }
      }
      return str;
    },
    check(event, player) {
      var att = get.attitude(player, event.player);
      if (att < 0) {
        if (event.source.group != "wu" || !event.cards.filterInD().length) {
          return true;
        }
        return get.attitude(player, event.source) > 0;
      }
      return false;
    },
    async content(event, trigger, player) {
      trigger.num++;
      var source = trigger.source;
      if (source.group == "wu") {
        var cards = trigger.cards.filterInD();
        if (cards.length > 0) {
          source.gain(cards, "gain2");
          source.addMark("xiecui_effect", 1, false);
          source.addTempSkill("xiecui_effect");
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        mod: {
          maxHandcard: (player, num) => num + player.countMark("xiecui_effect")
        },
        marktext: "\u7FE0",
        onremove: true,
        intro: { content: "\u624B\u724C\u4E0A\u9650+#" }
      }
    },
    ai: { threaten: 1.75 }
  },
  youxu: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    logTarget: "player",
    filter(event, player) {
      return event.player.countCards("h") > event.player.hp;
    },
    check(event, player) {
      if (get.attitude(player, event.player) <= 0) {
        return true;
      } else {
        return game.hasPlayer(function(current) {
          return current != event.player && current.isDamaged() && current.isMinHp() && get.attitude(player, current) > 0 && get.recoverEffect(current, player, player) > 0;
        });
      }
    },
    async content(event, trigger, player) {
      const cardResult = player == trigger.player ? await player.chooseCard("h", true, "\u8BF7\u5C55\u793A\u4E00\u5F20\u624B\u724C").forResult() : await player.choosePlayerCard(trigger.player, true, "h").forResult();
      if (!cardResult.bool) return;
      const card = cardResult.cards[0];
      var str = get.translation(player);
      if (player != trigger.player) {
        str += "\u5BF9" + get.translation(trigger.player);
      }
      str += "\u53D1\u52A8\u4E86\u3010\u5FE7\u6064\u3011";
      player.showCards(card, str);
      if (!game.hasPlayer((current) => current != trigger.player)) return;
      const targetResult = await player.chooseTarget("\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97" + get.translation(card), "\u82E5\u5176\u4F53\u529B\u503C\u4E3A\u5168\u573A\u6700\u5C11\uFF0C\u5219\u5176\u56DE\u590D1\u70B9\u4F53\u529B", true, function(card2, player2, target2) {
        return target2 != _status.event.getTrigger().player;
      }).set("ai", function(target2) {
        var player2 = _status.event.player, att = get.attitude(player2, target2);
        if (att < 0) {
          return 0;
        }
        if (target2.isDamaged() && target2.isMinHp && get.recoverEffect(target2, player2, player2) > 0) {
          return 4 * att;
        }
        return att;
      }).forResult();
      if (!targetResult.bool) return;
      const target = targetResult.targets[0];
      player.line(target, "green");
      target.gain(card, trigger.player, "give").giver = player;
      if (target.isMinHp()) {
        target.recover();
      }
    }
  },
  //夏侯令女
  fuping: {
    audio: 2,
    hiddenCard(player, name) {
      var list = player.getStorage("fuping").slice(0);
      list.removeArray(player.getStorage("fuping_round"));
      return list.includes(name) && player.hasCard((card) => get.type(card) != "basic", "ehs");
    },
    enable: "chooseToUse",
    locked: false,
    filter(event, player) {
      var list = player.getStorage("fuping").slice(0);
      list.removeArray(player.getStorage("fuping_round"));
      if (!list.length) {
        return false;
      }
      if (!player.hasCard((card) => get.type(card) != "basic", "ehs")) {
        return false;
      }
      for (var i of list) {
        var type = get.type2(i, false);
        if ((type == "basic" || type == "trick") && event.filterCard(get.autoViewAs({ name: i }, "unsure"), player, event)) {
          return true;
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        var list = player.getStorage("fuping").slice(0);
        list.removeArray(player.getStorage("fuping_round"));
        var list2 = [];
        for (var i of list) {
          var type = get.type2(i, false);
          if ((type == "basic" || type == "trick") && event.filterCard(get.autoViewAs({ name: i }, "unsure"), player, event)) {
            list2.push([type, "", i]);
          }
        }
        return ui.create.dialog("\u6D6E\u840D", [list2, "vcard"]);
      },
      check(button) {
        if (_status.event.getParent().type != "phase") {
          return 1;
        }
        return _status.event.player.getUseValue({ name: button.link[2] }, null, true);
      },
      backup(links, player) {
        return {
          audio: "fuping",
          filterCard: (card) => get.type(card) != "basic",
          position: "he",
          popname: true,
          viewAs: {
            name: links[0][2]
          },
          check(card) {
            return 8 - get.value(card);
          },
          async precontent(event, trigger, player2) {
            player2.addTempSkill("fuping_round");
            player2.markAuto("fuping_round", [event.result.card.name]);
          }
        };
      },
      prompt(links, player) {
        return "\u5C06\u4E00\u5F20\u975E\u57FA\u672C\u724C\u5F53\u505A\u3010" + get.translation(links[0][2]) + "\u3011\u4F7F\u7528";
      }
    },
    ai: {
      order: 8,
      result: { player: 1 },
      respondSha: true,
      skillTagFilter(player) {
        var list = player.getStorage("fuping").slice(0);
        list.removeArray(player.getStorage("fuping_round"));
        return list.includes("sha");
      }
    },
    mod: {
      targetInRange(card, player, target) {
        if (!player.hasEnabledSlot()) {
          return true;
        }
      }
    },
    marktext: "\u840D",
    intro: { content: "\u5DF2\u8BB0\u5F55$" },
    group: "fuping_mark",
    subSkill: {
      mark: {
        audio: "fuping",
        trigger: { global: "useCardAfter" },
        filter(event, player) {
          return player != event.player && event.targets.includes(player) && player.hasEnabledSlot() && !player.getStorage("fuping").includes(event.card.name);
        },
        logTarget: "player",
        prompt2: (event) => "\u5E9F\u9664\u4E00\u4E2A\u88C5\u5907\u680F\u5E76\u8BB0\u5F55\u3010" + get.translation(event.card.name) + "\u3011",
        check(event, player) {
          var list = ["tao", "juedou", "guohe", "shunshou", "wuzhong", "xietianzi", "yuanjiao", "wanjian", "nanman", "huoshaolianying", "chuqibuyi", "zhujinqiyuan", "lebu", "bingliang"];
          if (!list.includes(event.card.name)) {
            return false;
          }
          if (["nanman", "wanjian"].includes(event.card.name) && !player.hasValueTarget({ name: event.card.name })) {
            return false;
          }
          var list = [3, 5, 4, 1, 2];
          for (var i of list) {
            if (player.hasEnabledSlot(i)) {
              var card = player.getEquip(i);
              if (!card || player.hasEmptySlot(i)) {
                return true;
              }
              if (get.value(card, player) <= 0) {
                return true;
              }
            }
          }
          return false;
        },
        async content(event, trigger, player) {
          player.markAuto("fuping", [trigger.card.name]);
          game.log(player, "\u8BB0\u5F55\u4E86", "#y" + get.translation(trigger.card.name));
          player.chooseToDisable().set("ai", function(event2, player2, list) {
            var list = [3, 5, 4, 1, 2];
            for (var i of list) {
              if (player2.hasEnabledSlot(i)) {
                var card = player2.getEquip(i);
                if (!card || player2.hasEmptySlot(i)) {
                  return "equip" + i;
                }
                if (get.value(card, player2) <= 0) {
                  return "equip" + i;
                }
              }
            }
            return list.randomGet();
          });
        }
      },
      backup: { audio: "fuping" },
      round: { charlotte: true, onremove: true }
    }
  },
  weilie: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.countMark("weilie_used") <= player.getStorage("fuping").length + 1 && player.countCards("he") > 0 && game.hasPlayer((current) => current.isDamaged());
    },
    filterCard: true,
    position: "he",
    filterTarget: (card, player, target) => target.isDamaged(),
    check(card) {
      return 8 - get.value(card);
    },
    async content(event, trigger, player) {
      const { target, name } = event;
      player.addSkill(name + "_used");
      player.addMark(name + "_used", 1, false);
      await target.recover();
      if (target.isDamaged()) {
        await target.draw(2);
      }
    },
    onremove: true,
    ai: {
      order: 1,
      result: {
        player(player, target) {
          var eff = get.recoverEffect(target, player, player);
          if (target.getDamagedHp() > 1) {
            eff += get.effect(target, { name: "draw" }, player, player);
          }
          return eff;
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u672C\u5C40\u6E38\u620F\u5DF2\u53D1\u52A8#\u6B21\u3010\u709C\u70C8\u3011" }
      }
    }
  },
  //张瑶
  //Partly powered by 烟雨墨染
  yuanyu: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    async content(event, trigger, player) {
      let result;
      await player.draw(2);
      if (player.countCards("h") > 0 && game.hasPlayer((current) => current != player)) {
        const suits = lib.suit.slice(0);
        const cards = player.getExpansions("yuanyu");
        for (const i of cards) {
          suits.remove(get.suit(i, false));
        }
        let str = "\u9009\u62E9\u4E00\u5F20\u624B\u724C\uFF0C\u4F5C\u4E3A\u201C\u6028\u201D\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF1B\u540C\u65F6\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4EE4\u8BE5\u89D2\u8272\u83B7\u5F97\u3016\u6028\u8BED\u3017\u7684\u540E\u7EED\u6548\u679C\u3002";
        if (suits.length) {
          str += "\u76EE\u524D\u201C\u6028\u201D\u4E2D\u672A\u5305\u542B\u7684\u82B1\u8272\uFF1A";
          for (const i of suits) {
            str += get.translation(i);
          }
        }
        result = await player.chooseCardTarget({
          filterCard: true,
          filterTarget: lib.filter.notMe,
          position: "h",
          prompt: "\u6028\u8BED\uFF1A\u9009\u62E9\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u7684\u724C\u548C\u76EE\u6807",
          prompt2: str,
          suits,
          forced: true,
          ai1(card) {
            const val = get.value(card);
            const evt = _status.event;
            if (evt.suits.includes(get.suit(card, false))) {
              return 8 - val;
            }
            return 5 - val;
          },
          ai2(target2) {
            const player2 = _status.event.player;
            if (player2.storage.yuanyu_damage && player2.storage.yuanyu_damage.includes(target2)) {
              return 0;
            }
            return -get.attitude(player2, target2);
          }
        }).forResult();
      } else {
        return;
      }
      const target = result.targets[0];
      player.addSkill("yuanyu_damage");
      player.markAuto("yuanyu_damage", result.targets);
      player.line(target, "green");
      if (!target.storage.yuanyu_mark) {
        target.storage.yuanyu_mark = player;
        target.markSkillCharacter("yuanyu_mark", player, "\u6028\u8BED", "\u5DF2\u83B7\u5F97\u3016\u6028\u8BED\u3017\u6548\u679C");
        target.addSkill("yuanyu_mark");
      }
      const next = player.addToExpansion(result.cards, player, "give");
      next.gaintag.add("yuanyu");
      await next;
    },
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      var cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile(cards);
      }
      player.removeSkill("yuanyu_damage");
    },
    ai: {
      order: 7,
      result: {
        player: 1
      }
    },
    subSkill: {
      mark: {
        mark: "character",
        charlotte: true,
        intro: {
          content: "\u5DF2\u83B7\u5F97\u3016\u6028\u8BED\u3017\u6548\u679C",
          onunmark: true
        }
      },
      damage: {
        trigger: { global: ["damageSource", "phaseDiscardBegin"] },
        forced: true,
        charlotte: true,
        onremove(player, skill) {
          if (player.storage[skill]) {
            for (var i of player.storage[skill]) {
              if (i.storage.yuanyu_mark == player) {
                i.unmarkSkill("yuanyu_mark");
              }
            }
          }
          delete player.storage[skill];
        },
        filter(event, player) {
          if (event.name == "damage") {
            var source = event.source;
            return source && player.getStorage("yuanyu_damage").includes(source) && source.countCards("h") > 0;
          } else {
            if (player == event.player) {
              return player.getStorage("yuanyu_damage").some(function(target) {
                return target.isIn() && target.countCards("h") > 0;
              });
            } else if (player.getStorage("yuanyu_damage").includes(event.player)) {
              return event.player.countCards("h") > 0;
            }
            return false;
          }
        },
        async content(event, trigger, player) {
          let targets;
          if (trigger.name == "phaseDiscard") {
            if (trigger.player == player) {
              targets = player.getStorage("yuanyu_damage").filter(function(target) {
                return target.isIn() && target.countCards("h") > 0;
              }).sortBySeat();
            } else {
              targets = [trigger.player];
            }
          } else {
            targets = [trigger.source];
          }
          while (targets.length) {
            const target = targets.shift();
            let count = trigger.name == "damage" ? trigger.num : 1;
            while (count > 0 && target.countCards("h") > 0) {
              count--;
              var suits = lib.suit.slice(0), cards = player.getExpansions("yuanyu");
              for (var i of cards) {
                suits.remove(get.suit(i, false));
              }
              var next = target.chooseCard("h", true, "\u5C06\u4E00\u5F20\u624B\u724C\u7F6E\u4E8E" + get.translation(player) + "\u7684\u6B66\u5C06\u724C\u4E0A");
              next.set("suits", suits);
              next.set("ai", function(card) {
                var val = get.value(card), evt = _status.event;
                if (evt.suits.includes(get.suit(card, false))) {
                  return 5 - get.value(card);
                }
                return 8 - get.value(card);
              });
              if (suits.length) {
                var str = "\u76EE\u524D\u672A\u5305\u542B\u7684\u82B1\u8272\uFF1A";
                for (var i of suits) {
                  str += get.translation(i);
                }
                next.set("prompt2", str);
              }
              const result = await next.forResult();
              player.addToExpansion(result.cards, target, "give").gaintag.add("yuanyu");
              if (!player.hasSkill("yuanyu_damage")) {
                return;
              }
            }
          }
        }
      }
    }
  },
  xiyan: {
    audio: 2,
    trigger: { player: "addToExpansionAfter" },
    filter(event, player) {
      if (!event.gaintag.includes("yuanyu")) {
        return false;
      }
      var cards = player.getExpansions("yuanyu");
      if (cards.length < lib.suit.length) {
        return false;
      }
      var suits = lib.suit.slice(0);
      for (var i of cards) {
        suits.remove(get.suit(i));
        if (!suits.length) {
          return true;
        }
      }
      return false;
    },
    logTarget: () => _status.currentPhase,
    prompt2: "\u83B7\u5F97\u6240\u6709\u201C\u6028\u201D",
    check: () => true,
    async content(event, trigger, player) {
      let result;
      await player.removeSkill("yuanyu_damage");
      const cards = player.getExpansions("yuanyu");
      await player.gain(cards, "gain2");
      const target = _status.currentPhase;
      if (player == target) {
        await player.addMark("xiyan_buff", 4, false);
        await player.addTempSkill("xiyan_buff");
        delete player.getStat("skill").yuanyu;
        return;
      }
      result = await player.chooseBool("\u5915\u989C\uFF1A\u662F\u5426\u4EE4" + get.translation(target) + "\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650-4\u4E14\u4E0D\u80FD\u4F7F\u7528\u57FA\u672C\u724C\uFF1F").set("ai", () => _status.event.bool).set("bool", get.attitude(player, target) < 0).forResult();
      if (!result.bool) {
        return;
      }
      const target2 = _status.currentPhase;
      await target2.addMark("xiyan_debuff", 4, false);
      await target2.addTempSkill("xiyan_debuff");
    },
    subSkill: {
      buff: {
        charlotte: true,
        mark: true,
        marktext: " + ",
        intro: {
          content: "\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+#\u4E14\u4F7F\u7528\u724C\u65E0\u6B21\u6570\u9650\u5236"
        },
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("xiyan_buff");
          },
          cardUsable(card, player) {
            return Infinity;
          }
        },
        sub: true
      },
      debuff: {
        charlotte: true,
        mark: true,
        marktext: " - ",
        intro: {
          content: "\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650-#\u4E14\u4E0D\u80FD\u4F7F\u7528\u57FA\u672C\u724C"
        },
        mod: {
          maxHandcard(player, num) {
            return num - player.countMark("xiyan_debuff");
          },
          cardEnabled(card) {
            if (get.type(card) == "basic") {
              return false;
            }
          },
          cardSavable(card) {
            if (get.type(card) == "basic") {
              return false;
            }
          }
        },
        sub: true
      }
    },
    ai: {
      combo: "yuanyu"
    }
  },
  //滕胤
  chenjian: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    prompt2(event, player) {
      return "\u4EAE\u51FA\u724C\u5806\u9876\u7684" + get.cnNumber(3 + player.countMark("chenjian")) + "\u5F20\u724C\uFF0C\u7136\u540E\u6267\u884C\u4EE5\u4E0B\u4E00\u81F3\u4E24\u9879\uFF1A\u2488\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u4E0E\u4F60\u5F03\u7F6E\u724C\u82B1\u8272\u76F8\u540C\u7684\u724C\u3002\u2489\u4F7F\u7528\u5176\u4E2D\u5269\u4F59\u7684\u4E00\u5F20\u724C\u3002\u82E5\u4F60\u6267\u884C\u4E86\u6240\u6709\u9009\u9879\uFF0C\u5219\u4F60\u83B7\u5F97\u4E00\u679A\u201C\u9648\u89C1\u201D\u5E76\u91CD\u94F8\u6240\u6709\u624B\u724C";
    },
    async content(event, trigger, player) {
      const cards = get.cards(3 + player.countMark("chenjian"));
      event.cards = cards;
      await player.showCards(cards, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u9648\u89C1\u3011");
      const list = [];
      if (player.countCards("he", (i) => {
        return lib.filter.cardDiscardable(i, player, "chenjian");
      })) {
        list.push("\u9009\u9879\u4E00");
      }
      if (event.cards.some((i) => {
        return player.hasUseTarget(i);
      })) {
        list.push("\u9009\u9879\u4E8C");
      }
      let control;
      if (list.length === 1) {
        control = list[0];
      } else if (list.length > 1) {
        const result = await player.chooseControl(list).set("choiceList", ["\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u4E0E\u4F60\u5F03\u7F6E\u724C\u82B1\u8272\u76F8\u540C\u7684\u724C", "\u4F7F\u7528" + get.translation(event.cards) + "\u4E2D\u7684\u4E00\u5F20\u724C"]).set("prompt", "\u9648\u89C1\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("ai", () => {
          let player2 = _status.event.player, cards2 = _status.event.getParent().cards;
          if (cards2.some((i) => {
            return player2.getUseValue(i) > 0;
          })) {
            return "\u9009\u9879\u4E8C";
          }
          return "\u9009\u9879\u4E00";
        }).forResult();
        control = result.control;
      } else {
        return;
      }
      let goon = 0;
      const choosed = control;
      if (choosed === "cancel2") {
        return;
      }
      let step = choosed === "\u9009\u9879\u4E8C" ? 6 : 3;
      let shouldEnd = false;
      while (true) {
        if (step === 3) {
          if (player.countCards("he", (i) => {
            return lib.filter.cardDiscardable(i, player, "chenjian");
          })) {
            const result = await player.chooseToDiscard("he", !goon).set("ai", function(card) {
              let evt = _status.event.getParent(), val = goon && evt.player.countMark("chenjian") < 2 ? 0 : -get.value(card), suit2 = get.suit(card);
              for (let i of evt.cards) {
                if (get.suit(i, false) == suit2) {
                  val += get.value(i, "raw");
                }
              }
              return val;
            }).set("prompt", "\u9648\u89C1\uFF1A" + (goon ? "\u662F\u5426" : "\u8BF7") + "\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97" + get.translation(event.cards) + "\u4E2D\u82B1\u8272\u4E0E\u4E4B\u76F8\u540C\u7684\u724C" + (goon ? "\uFF1F" : "")).forResult();
            if (!result.bool) {
              return;
            }
            goon++;
            const suit = get.suit(result.cards[0], player);
            const cards22 = event.cards.filter(function(i) {
              return get.suit(i, false) == suit;
            });
            if (cards22.length) {
              const targetResult = await player.chooseTarget(true, "\u9009\u62E9\u4E00\u540D\u89D2\u8272\u83B7\u5F97" + get.translation(cards22)).set("ai", function(target) {
                let att = get.attitude(_status.event.player, target);
                if (att > 0) {
                  return att + Math.max(0, 5 - target.countCards("h"));
                }
                return att;
              }).forResult();
              if (targetResult.bool) {
                const target = targetResult.targets[0];
                player.line(target, "green");
                await target.gain(cards22, "gain2");
                event.cards.removeArray(cards22);
              }
              if (choosed === "\u9009\u9879\u4E8C") {
                shouldEnd = true;
                break;
              }
              step = 6;
              continue;
            }
            if (choosed === "\u9009\u9879\u4E00") {
              step = 6;
              continue;
            }
            shouldEnd = true;
            break;
          }
          if (choosed === "\u9009\u9879\u4E00") {
            step = 6;
            continue;
          }
          return;
        }
        const cards2 = cards.filter(function(i) {
          return player.hasUseTarget(i);
        });
        if (cards2.length) {
          const result = await player.chooseButton(["\u9648\u89C1\uFF1A" + (goon ? "\u662F\u5426" : "\u8BF7") + "\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u724C" + (goon ? "\uFF1F" : ""), cards2], !goon).set("ai", function(button) {
            return player.getUseValue(button.link);
          }).forResult();
          if (!result.bool) {
            return;
          }
          await player.chooseUseTarget(true, result.links[0], false);
          event.cards.removeArray(result.links);
          goon += 2;
          if (choosed === "\u9009\u9879\u4E8C") {
            step = 3;
            continue;
          }
          shouldEnd = true;
          break;
        }
        if (choosed === "\u9009\u9879\u4E8C") {
          step = 3;
          continue;
        }
        return;
      }
      if (shouldEnd && goon > 2) {
        if (player.countMark("chenjian") < 2) {
          player.addMark("chenjian", 1, false);
        }
        await player.recast(player.getCards("h", lib.filter.cardRecastable));
      }
    },
    marktext: "\u89C1",
    intro: { content: "\u5C55\u793A\u724C\u6570\u91CF+#" }
  },
  xixiu: {
    mod: {
      canBeDiscarded(card, player, target) {
        if (player != target && get.position(card) == "e" && target.countCards("e") == 1) {
          return false;
        }
      }
    },
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    forced: true,
    filter(event, player) {
      if (player == event.player || !player.countCards("e")) {
        return false;
      }
      var suit = get.suit(event.card, false);
      if (suit == "none") {
        return false;
      }
      return player.hasCard(function(card) {
        return get.suit(card, player) == suit;
      }, "e");
    },
    async content(event, trigger, player) {
      player.draw();
    },
    ai: {
      effect: {
        target_use(card, player, target) {
          if (typeof card == "object" && player != target) {
            var suit = get.suit(card);
            if (suit == "none") {
              return;
            }
            if (player.hasCard(function(card2) {
              return get.suit(card2, player) == suit;
            }, "e")) {
              return [1, 0.08];
            }
          }
        }
      }
    }
  },
  //张嫙
  tongli: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    frequent: true,
    filter(event, player) {
      if (!event.isFirstTarget || event.card.storage && event.card.storage.tongli) {
        return false;
      }
      var type = get.type(event.card);
      if (type != "basic" && type != "trick") {
        return false;
      }
      var hs = player.getCards("h");
      if (!hs.length) {
        return false;
      }
      var evt = event.getParent("phaseUse");
      if (!evt || evt.player != player) {
        return false;
      }
      var num1 = player.getHistory("useCard", function(evtx) {
        if (evtx.getParent("phaseUse") != evt) {
          return false;
        }
        return !evtx.card.storage || !evtx.card.storage.tongli;
      }).length;
      if (hs.length < num1) {
        return false;
      }
      var list = [];
      for (var i of hs) {
        list.add(get.suit(i, player));
      }
      return list.length == num1;
    },
    prompt2(event, player) {
      var evt = event.getParent("phaseUse");
      var num = player.getHistory("useCard", function(evtx) {
        if (evtx.getParent("phaseUse") != evt) {
          return false;
        }
        return !evtx.card.storage || !evtx.card.storage.tongli;
      }).length;
      var str = "\u989D\u5916\u7ED3\u7B97" + get.cnNumber(num) + "\u6B21";
      if (event.card.name == "sha" && game.hasNature(event.card)) {
        str += get.translation(event.card.nature);
      }
      return str + "\u3010" + get.translation(event.card.name) + "\u3011";
    },
    check(event, player) {
      return !get.tag(event.card, "norepeat");
    },
    async content(event, trigger, player) {
      var evt = trigger.getParent("phaseUse");
      var num = player.getHistory("useCard", function(evtx) {
        if (evtx.getParent("phaseUse") != evt) {
          return false;
        }
        return true;
      }).length;
      trigger.getParent().effectCount += num;
    }
    /*subSkill:{
    	effect:{
    		trigger:{player:'useCardAfter'},
    		forced:true,
    		charlotte:true,
    		filter:function(event,player){
    			return event.tongli_effect!=undefined;
    		},
    		content:function(){
    			'step 0'
    			event.card=trigger.tongli_effect[0];
    			event.count=trigger.tongli_effect[1];
    			'step 1'
    			event.count--;
    			for(var i of trigger.targets){
    				if(!i.isIn()||!player.canUse(card,i,false)) return;
    			}
    			if(trigger.addedTarget&&!trigger.addedTarget.isIn()) return;
    			if(trigger.addedTargets&&trigger.addedTargets.length){
    				for(var i of trigger.addedTargets){
    					if(!i.isIn()) return;
    				}
    			}
    			var next=player.useCard(get.copy(card),trigger.targets,false);
    			if(trigger.addedTarget) next.addedTarget=trigger.addedTarget;
    			if(trigger.addedTargets&&trigger.addedTargets.length) next.addedTargets=trigger.addedTargets.slice(0);
    			if(event.count>0) event.redo();
    		},
    	},
    },*/
  },
  shezang: {
    audio: 2,
    round: 1,
    trigger: { global: "dying" },
    frequent: true,
    filter(event, player) {
      return event.player == player || player == _status.currentPhase;
    },
    async content(event, trigger, player) {
      var cards = [];
      for (var i of lib.suit) {
        var card = get.cardPile2(function(card2) {
          return get.suit(card2, false) == i;
        });
        if (card) {
          cards.push(card);
        }
      }
      if (cards.length) {
        player.gain(cards, "gain2");
      }
    }
  },
  //王桃王悦
  huguan: {
    audio: 2,
    audioname: ["wangyue"],
    init(player) {
      game.addGlobalSkill("huguan_all");
    },
    trigger: { global: "useCard" },
    direct: true,
    filter(event, player) {
      if (get.color(event.card, false) != "red") {
        return false;
      }
      var evt = event.getParent("phaseUse");
      if (!evt || evt.player != event.player) {
        return false;
      }
      return event.player.getHistory("useCard", function(event2) {
        return event2.getParent("phaseUse") == evt;
      }).indexOf(event) === 0;
    },
    async content(event, trigger, player) {
      const result = await player.chooseControl(lib.suit, "cancel2").set("prompt", get.prompt("huguan", trigger.player)).set("prompt2", "\u4EE4\u67D0\u79CD\u82B1\u8272\u7684\u624B\u724C\u4E0D\u8BA1\u5165\u5176\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650").set("ai", function() {
        var player2 = _status.event.player, target = _status.event.getTrigger().player, att = get.attitude(player2, target);
        if (att <= 0) {
          if (!player2.hasSkill("yaopei") || target.isDamaged() || !player2.countCards("he") || target.needsToDiscard() - target.needsToDiscard(-target.countCards("h") / 4) > (att > -2 ? 1.6 : 1)) {
            return "cancel2";
          }
        }
        let list = lib.suit.slice(0);
        if (att <= 0 && target.getStorage("huguan_add")) {
          for (let i of target.getStorage("huguan_add")) {
            if (list.includes(i)) {
              return i;
            }
          }
        }
        list.removeArray(target.getStorage("huguan_add"));
        if (list.length) {
          return list.randomGet();
        }
        return "cancel2";
      }).forResult();
      if (result.control != "cancel2") {
        const target = trigger.player;
        player.logSkill("huguan", target);
        game.log(player, "\u9009\u62E9\u4E86", "#g" + get.translation(result.control), "\u82B1\u8272");
        target.addTempSkill("huguan_add");
        target.markAuto("huguan_add", [result.control]);
      }
    },
    subSkill: {
      add: {
        charlotte: true,
        onremove: true,
        mod: {
          ignoredHandcard(card, player) {
            if (player.getStorage("huguan_add").includes(get.suit(card, player))) {
              return true;
            }
          },
          cardDiscardable(card, player, name) {
            if (name == "phaseDiscard" && player.getStorage("huguan_add").includes(get.suit(card, player))) {
              return false;
            }
          }
        },
        intro: { content: "\u672C\u56DE\u5408$\u82B1\u8272\u7684\u724C\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650" }
      },
      all: {
        mod: {
          aiValue(player, card, num) {
            if (player && player.storage.huguan_all > 0 && get.itemtype(card) == "card" && get.color(card, player) == "red") {
              return num + player.storage.huguan_all;
            }
          }
        },
        trigger: {
          player: ["phaseUseBegin", "useCard"]
        },
        filter(event, player) {
          if (event.name === "useCard") {
            return player.storage.huguan_all;
          }
          return true;
        },
        silent: true,
        charlotte: true,
        async content(event, trigger, player) {
          let num = -157;
          if (trigger.name === "useCard") {
            player.storage.huguan_all = 0;
            return;
          }
          game.countPlayer((current) => {
            if (current.hasSkill("huguan")) {
              num = Math.max(num, get.attitude(_status.event.player, current));
            }
          }, true);
          if (num === -157) {
            game.removeGlobalSkill("huguan_all");
          } else if (num === 0) {
            player.storage.huguan_all = 6;
          } else if (num > 0) {
            player.storage.huguan_all = 9;
          }
        }
      }
    }
  },
  yaopei: {
    audio: 2,
    trigger: { global: "phaseDiscardEnd" },
    direct: true,
    filter(event, player) {
      if (player == event.player || !event.player.isIn() || !player.countSkill("huguan")) {
        return false;
      }
      var suits = [];
      event.player.getHistory("lose", function(evt) {
        if (evt.type == "discard" && evt.getParent("phaseDiscard") == event) {
          for (var i of evt.cards2) {
            suits.add(get.suit(i, evt.hs.includes(i) ? evt.player : false));
          }
        }
      });
      if (suits.length >= lib.suit.length) {
        return false;
      }
      if (_status.connectMode && player.countCards("h") > 0) {
        return true;
      }
      return player.hasCard(function(card) {
        return !suits.includes(get.suit(card));
      }, "he");
    },
    async content(event, trigger, player) {
      const suits = [];
      trigger.player.getHistory("lose", function(evt) {
        if (evt.type == "discard" && evt.getParent("phaseDiscard") == trigger) {
          for (var i of evt.cards2) {
            suits.add(get.suit(i, evt.hs.includes(i) ? evt.player : false));
          }
        }
      });
      const result = await player.chooseCardTarget({
        prompt: get.prompt("yaopei", trigger.player),
        prompt2: "\u64CD\u4F5C\u63D0\u793A\uFF1A\u9009\u62E9\u8981\u5F03\u7F6E\u7684\u724C\uFF0C\u5E76\u9009\u62E9\u6267\u884C\u6478\u724C\u9009\u9879\u7684\u89D2\u8272\uFF0C\u53E6\u4E00\u540D\u89D2\u8272\u6267\u884C\u56DE\u590D\u4F53\u529B\u7684\u9009\u9879\u3002",
        suits,
        position: "he",
        filterCard(card, player2) {
          return !_status.event.suits.includes(get.suit(card)) && lib.filter.cardDiscardable(card, player2, "yaopei");
        },
        filterTarget(card, player2, target) {
          return target == player2 || target == _status.event.getTrigger().player;
        },
        ai1(card) {
          let player2 = _status.event.player, source = _status.event.getTrigger().player;
          if (get.attitude(player2, source) > 0 && (get.recoverEffect(player2, player2, player2) > 0 || get.recoverEffect(source, player2, player2) > 0)) {
            return 12 - get.value(card);
          }
          return 8 - get.value(card);
        },
        ai2(target) {
          let player2 = _status.event.player, source = _status.event.getTrigger().player;
          let recoverer = player2 === target ? source : player2;
          if (recoverer.isHealthy()) {
            return get.attitude(player2, target);
          }
          let att = get.attitude(player2, recoverer), rec = get.recoverEffect(recoverer, player2, player2);
          if (rec > 0) {
            return Math.abs(att) + get.attitude(player2, target);
          }
          return 0;
        }
      }).forResult();
      if (result.bool) {
        const target = trigger.player;
        player.logSkill("yaopei", target);
        await player.discard(result.cards);
        if (player == result.targets[0]) {
          if (target.isDamaged() && target.hp < player.hp && (get.mode() != "identity" || player.identity != "nei")) {
            player.addExpose(0.15);
          }
          await target.recover();
          await player.draw(2);
        } else {
          if ((player.isHealthy() || player.hp > target.hp) && (get.mode() != "identity" || player.identity != "nei")) {
            player.addExpose(0.15);
          }
          await target.draw(2);
          await player.recover();
        }
      }
    },
    ai: {
      combo: "huguan"
    }
  },
  mingluan: {
    audio: 2,
    trigger: { global: "phaseJieshuBegin" },
    direct: true,
    filter(event, player) {
      const bool = game.getGlobalHistory("changeHp", (evt) => evt.getParent().name == "recover" && evt.changedHp > 0).length;
      return player != event.player && event.player.isIn() && bool && player.hasCards("he");
    },
    async content(event, trigger, player) {
      let he = player.getCards("he"), disval = 0, dis = 0, spare = 30, use = true;
      for (let i of he) {
        let val = get.value(i, player);
        if (val < 6 && get.position(i) == "h") {
          dis++;
          disval += val;
        } else if (val < spare) {
          spare = val;
        }
      }
      if (!dis) {
        dis = 1;
        disval = spare;
        spare = -1;
      }
      let draw = Math.min(trigger.player.countCards("h"), 5 + dis - player.countCards("h"));
      if (6 * draw < disval) {
        use = false;
      }
      const next = player.chooseToDiscard("he", get.prompt("mingluan"), "\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\uFF0C\u5E76\u6478\u7B49\u540C\u4E8E" + get.translation(trigger.player) + "\u624B\u724C\u6570\u7684\u724C\uFF08\u81F3\u591A\u6478\u81F3\u4E94\u5F20\uFF09", [1, Infinity], "allowChooseAll");
      next.set("ai", function(card) {
        let val = get.value(card, player);
        if (val < 0 && card.name !== "du") {
          return 30;
        }
        if (!_status.event.use) {
          return 0;
        }
        if (ui.selected.cards.length) {
          if (get.position(card) !== "h") {
            return 0;
          }
          return 6 - val;
        }
        if (_status.event.spare < 0 || get.position(card) === "h") {
          return 30 - val;
        }
        return 0;
      }).set("spare", spare).set("use", use);
      next.logSkill = ["mingluan", trigger.player];
      const result = await next.forResult();
      if (result.bool) {
        const num = trigger.player.countCards("h"), num2 = 5 - player.countCards("h");
        if (num > 0 && num2 > 0) {
          await player.draw(Math.min(num, num2));
        }
      }
    }
  },
  //赵嫣
  jinhui: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    manualConfirm: true,
    async content(event, trigger, player) {
      var _a;
      const cards = [];
      while (cards.length < 3) {
        const card = get.cardPile2((card2) => {
          if (cards.some((cardx) => cardx.name == card2.name)) {
            return false;
          }
          const info = get.info(card2, false);
          if (info.ai && info.ai.tag && info.ai.tag.damage) {
            return false;
          }
          return !info.notarget && (info.toself || info.singleCard || !info.selectTarget || info.selectTarget == 1);
        });
        if (card) {
          cards.push(card);
        } else {
          break;
        }
      }
      if (!cards.length) {
        return;
      }
      await player.showCards(cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u9526\u7ED8\u3011`);
      await game.cardsGotoOrdering(cards);
      if (!game.hasPlayer((current) => current !== player)) {
        return;
      }
      let result = await player.chooseTarget({
        prompt: "\u9009\u62E9\u3010\u9526\u7ED8\u3011\u7684\u76EE\u6807",
        filterTarget: lib.filter.notMe,
        forced: true,
        ai(target2) {
          const event2 = get.event();
          const cards2 = event2.getParent().cards.slice(0);
          let max_effect = 0;
          let max_effect_player = 0;
          for (const card of cards2) {
            const targetx = lib.skill.jinhui.getUsableTarget(card, target2, player);
            if (targetx) {
              const effect2 = get.effect(targetx, card, target2, target2);
              const effect3 = get.effect(targetx, card, target2, player);
              if (effect2 > max_effect) {
                max_effect = effect2;
                max_effect_player = effect3;
              }
            }
          }
          return max_effect_player;
        }
      }).forResult();
      if (!(result == null ? void 0 : result.bool) || !((_a = result.targets) == null ? void 0 : _a.length)) {
        return;
      }
      const target = result.targets[0];
      player.line(target, "green");
      const targetCards = cards.filter((card) => lib.skill.jinhui.getUsableTarget(card, target, player));
      if (targetCards.length) {
        if (targetCards.length == 1) {
          result = { bool: true, links: targetCards };
        } else {
          result = await target.chooseButton({
            createDialog: ["\u9009\u62E9\u6309\u201C\u9526\u7ED8\u201D\u89C4\u5219\u4F7F\u7528\u4E00\u5F20\u724C", targetCards],
            forced: true,
            ai(button) {
              const event2 = get.event();
              const player2 = get.player();
              const target2 = event2.getParent().player;
              const card = button.link;
              const targetx = lib.skill.jinhui.getUsableTarget(card, player2, target2);
              const effect = get.effect(targetx, card, player2, player2);
              const cards2 = event2.getParent().cards.slice(0);
              let effect2 = 0;
              let effect3 = 0;
              cards2.remove(button.link);
              for (const card2 of cards2) {
                const targetx2 = lib.skill.jinhui.getUsableTarget(card2, target2, player2);
                if (targetx2) {
                  effect2 += get.effect(targetx2, card2, target2, target2);
                  effect3 += get.effect(targetx2, card2, target2, player2);
                }
              }
              if (effect2 > 0) {
                effect += effect3;
              }
              return effect;
            }
          }).forResult();
        }
        if (result == null ? void 0 : result.bool) {
          const card = result.links[0];
          cards.remove(card);
          const targetx = lib.skill.jinhui.getUsableTarget(card, target, player);
          await target.useCard({
            card,
            targets: [targetx],
            addCount: false,
            noai: true
          });
        }
      }
      const selfCards = cards.filter((card) => lib.skill.jinhui.getUsableTarget(card, player, target));
      while (selfCards.length) {
        result = await player.chooseButton({
          createDialog: ["\u662F\u5426\u6309\u201C\u9526\u7ED8\u201D\u89C4\u5219\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u724C\uFF1F", selfCards],
          ai(button) {
            const { player: player2, target: target2 } = get.event();
            const card2 = button.link;
            const targetx2 = lib.skill.jinhui.getUsableTarget(card2, player2, target2);
            return get.effect(targetx2, card2, player2, player2);
          }
        }).set("target", target).forResult();
        if (!(result == null ? void 0 : result.bool)) {
          return;
        }
        const card = result.links[0];
        selfCards.remove(card);
        const targetx = lib.skill.jinhui.getUsableTarget(card, player, target);
        if (targetx) {
          await player.useCard({
            card,
            targets: [targetx],
            addCount: false,
            noai: true
          });
        }
      }
    },
    getUsableTarget(card, player, target) {
      const info = get.info(card, false);
      if (info.toself) {
        return player.canUse(card, player, false) ? player : false;
      }
      return (target == null ? void 0 : target.isIn()) && player.canUse(card, target, false) ? target : false;
    },
    ai: {
      order: 5,
      result: { player: 1 }
    }
  },
  qingman: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    forced: true,
    logTarget: "player",
    filter(event, player) {
      if (!event.player.isIn()) {
        return false;
      }
      var num = player.countCards("h");
      if (num >= 5) {
        return false;
      }
      var num2 = 0;
      for (var i = 1; i <= 5; i++) {
        num2 += event.player.countEmptySlot(i);
      }
      return num < num2;
    },
    async content(event, trigger, player) {
      var num2 = 0;
      for (var i = 1; i <= 5; i++) {
        num2 += trigger.player.countEmptySlot(i);
      }
      player.drawTo(num2);
    }
  },
  //何晏
  yachai: {
    audio: 2,
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return event.source && event.source.isIn();
    },
    logTarget: "source",
    check(event, player) {
      if (get.attitude(player, event.source) <= 0) {
        return true;
      }
      return event.source.countCards("h") < Math.sqrt(event.source.getHp());
    },
    async content(event, trigger, player) {
      var _a, _b;
      const target = trigger.source, str = get.translation(player);
      const th = target.countCards("h");
      const num = Math.ceil(th / 2);
      let result;
      if (th > 0) {
        const list = ["\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u624B\u724C\uFF0C\u7136\u540E" + str + "\u6478\u4E24\u5F20\u724C", "\u5C55\u793A\u6240\u6709\u624B\u724C\uFF0C\u5E76\u5C06\u5176\u4E2D\u4E00\u79CD\u82B1\u8272\u7684\u6240\u6709\u724C\u4EA4\u7ED9" + str, "\u5F03\u7F6E" + get.cnNumber(num) + "\u5F20\u624B\u724C"];
        result = await target.chooseControl().set("choiceList", list).set("ai", () => get.event().idx).set(
          "idx",
          (function() {
            let att = get.sgn(get.attitude(target, player)), use = get.effect(player, { name: "draw" }, player, target) * 1.5, give = {}, discard = [];
            target.countCards("h", (i) => {
              var _a2;
              discard.add(i);
              let suit = get.suit(i, target), val = target.getUseValue(i, null, true);
              (_a2 = give[suit]) != null ? _a2 : give[suit] = 0;
              give[suit] += get.value(i);
              if (val > 1) {
                use -= Math.sqrt(Math.abs(val));
              }
            });
            discard.sort((a, b) => get.value(a) - get.value(b));
            discard = discard.slice(0, Math.min(num, discard.length)).reduce((sum, card) => sum + get.value(card), 0);
            give = att * Math.min(...Object.values(give));
            const res = [use, give, -discard];
            return res.indexOf(Math.max(...res));
          })()
        ).forResult();
      } else {
        result = { index: 0 };
      }
      switch (result == null ? void 0 : result.index) {
        case 0:
          target.addTempSkill("yachai_block");
          await player.draw(2);
          return;
        case 1: {
          await target.showHandcards();
          const map = {}, hs = target.getCards("h");
          for (const i of hs) {
            (_b = map[_a = get.suit(i, target)]) != null ? _b : map[_a] = [];
            map[get.suit(i, target)].push(i);
          }
          const list = Object.keys(map).filter((i) => lib.suit.includes(i));
          let result2;
          if (!list.length) {
            return;
          } else if (list.length == 1) {
            result2 = { control: list[0] };
          } else {
            result2 = await target.chooseControl({
              controls: list,
              prompt: "\u5C06\u4E00\u79CD\u82B1\u8272\u7684\u724C\u4EA4\u7ED9" + get.translation(player),
              choice: (() => {
                const suit = list.slice().sort((a, b) => {
                  return get.value(map[a], target) - get.value(map[b], target);
                })[0];
                return list.indexOf(suit);
              })()
            }).forResult();
          }
          if (result2 == null ? void 0 : result2.control) {
            const cards = map[result2.control].filter(function(card) {
              return lib.filter.canBeGained(card, player, target, "yachai");
            });
            if (cards.length) {
              await target.give(cards, player, "give");
            }
          }
          return;
        }
        case 2:
          await target.chooseToDiscard("h", true, num);
      }
    },
    subSkill: {
      block: {
        mark: true,
        intro: { content: "\u4E0D\u80FD\u4F7F\u7528\u624B\u724C" },
        charlotte: true,
        mod: {
          cardEnabled(card, player) {
            let hs = player.getCards("h"), cards = [card];
            if (Array.isArray(card.cards)) {
              cards.addArray(card.cards);
            }
            for (let i of cards) {
              if (hs.includes(i)) {
                return false;
              }
            }
          },
          cardSavable(card, player) {
            let hs = player.getCards("h"), cards = [card];
            if (Array.isArray(card.cards)) {
              cards.addArray(card.cards);
            }
            for (let i of cards) {
              if (hs.includes(i)) {
                return false;
              }
            }
          }
        }
      }
    }
  },
  qingtan: {
    audio: 2,
    enable: "phaseUse",
    usable: 2,
    filter(event, player) {
      return game.hasPlayer((current) => current.countCards("h") > 0);
    },
    filterTarget(card, player, target) {
      return target.countCards("h") > 0;
    },
    selectTarget: -1,
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      var _a;
      const { targets } = event;
      targets.sortBySeat();
      const next = player.chooseCardOL(targets, "\u8BF7\u9009\u62E9\u8981\u5C55\u793A\u7684\u724C", true).set("ai", function(card) {
        return -get.value(card);
      }).set("source", player);
      next.aiCard = function(target) {
        const hs = target.getCards("h");
        return { bool: true, cards: [hs.randomGet()] };
      };
      next._args.remove("glow_result");
      const result = await next.forResult();
      const listMap = /* @__PURE__ */ new Map();
      for (let i = 0; i < targets.length; i++) {
        listMap.set(result[i].cards[0], targets[i]);
      }
      const cards = Array.from(listMap.keys()).flat();
      await player.showCards(cards, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u6E05\u8C08\u3011").set("customButton", (button) => {
        const target = get.owner(button.link);
        if (target) {
          game.createButtonCardsetion(`${target.getName(true)}`, button);
        }
      }).set("delay_time", 4).set("multipleShow", true);
      const list = [], map = {};
      for (const card of cards) {
        const color = get.color(card);
        (_a = map[color]) != null ? _a : map[color] = [];
        map[color].push(card);
      }
      const dialog = ["\u6E05\u8C08\uFF1A\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E00\u79CD\u989C\u8272\u7684\u6240\u6709\u724C"];
      for (const color of Object.keys(lib.color)) {
        if (map[color]) {
          dialog.push([
            map[color].map((card) => [card, listMap.get(card)]),
            (item, type, position, noclick, node) => {
              node = ui.create.buttonPresets.card(item[0], type, position, noclick);
              game.createButtonCardsetion(`${item[1].getName(true)}`, node);
              return node;
            }
          ]);
          list.push(color);
        }
      }
      if (list.length) {
        const result2 = await player.chooseControl(list, "cancel2").set("dialog", dialog).set("list", list).set("map", map).set("listMap", listMap).set("ai", () => {
          let max = 0, res = "cancel2";
          const { list: list2, map: map2, player: player2, listMap: listMap2 } = get.event();
          for (let color of list2) {
            let temp = 0;
            for (let card of map2[color]) {
              temp += get.value(card, player2) + get.sgn(get.attitude(player2, listMap2.get(card))) * (6 - get.value(card, listMap2.get(card)));
            }
            for (let colorx in map2) {
              if (colorx === color) {
                continue;
              }
              for (let cardx of map2[colorx]) {
                temp -= get.sgn(get.attitude(player2, listMap2.get(cardx))) * get.value(cardx, listMap2.get(cardx));
              }
            }
            if (temp > max) {
              res = color;
              max = temp;
            }
          }
          return res;
        }).forResult();
        if ((result2 == null ? void 0 : result2.control) != "cancel2") {
          const color = result2.control;
          player.chat(get.translation(color + 2));
          game.log(player, "\u9009\u62E9\u4E86", "#y" + get.translation(color + 2));
          const cards2 = cards.filter((card) => get.color(card) == color);
          await player.gain(cards2, "give");
          const draws = cards2.map((card) => listMap.get(card));
          await game.asyncDraw(draws);
          for (let i = 0; i < cards.length; i++) {
            if (!cards2.includes(cards[i])) {
              await targets[i].modedDiscard(cards[i], player);
            }
          }
          await game.delayx();
        }
      }
    },
    ai: {
      order: 7,
      result: {
        player: 0.3,
        target: -1
      }
    }
  },
  //邓芝
  jianliang: {
    audio: 2,
    trigger: { player: "phaseDrawBegin2" },
    filter(event, player) {
      return !player.isMaxHandcard();
    },
    direct: true,
    async content(event, trigger, player) {
      const result = await player.chooseTarget(get.prompt("jianliang"), "\u4EE4\u81F3\u591A\u4E24\u540D\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C", [1, 2]).set("ai", (target) => {
        return Math.sqrt(5 - Math.min(4, target.countCards("h"))) * get.attitude(_status.event.player, target);
      }).forResult();
      if (result.bool) {
        const targets = result.targets.sortBySeat();
        player.logSkill("jianliang", targets);
        if (targets.length == 1) {
          await targets[0].draw();
        } else {
          await game.asyncDraw(targets);
        }
      }
      game.delayx();
    }
  },
  weimeng: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => get.info("weimeng").filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return player.hp > 0 && target != player && target.countGainableCards(player, "h") > 0;
    },
    async content(event, trigger, player) {
      const { target } = event;
      if (!target.countGainableCards(player, "h") || player.hp <= 0) {
        return;
      }
      let result = await player.gainPlayerCard(target, "h", true, [1, player.hp]).forResult();
      if ((result == null ? void 0 : result.bool) && target.isIn()) {
        const num = result.cards.length;
        const number1 = result.cards.reduce((num2, card) => num2 += get.number(card, player), 0);
        event.number1 = number1;
        result = await player.chooseToGive(target, "he", true, `\u5371\u76DF\uFF1A\u9009\u62E9\u4EA4\u7ED9${get.translation(target)}${get.cnNumber(num)}\u5F20\u724C`, `\uFF08\u5DF2\u5F97\u5230\u724C\u7684\u70B9\u6570\u548C\uFF1A${number1}\uFF09`, num).forResult();
        if (result == null ? void 0 : result.bool) {
          const number2 = result.cards.reduce((num2, card) => num2 += get.number(card, player), 0);
          event.number2 = number2;
          if (number1 < number2) {
            await player.draw();
          } else if (number1 > number2) {
            await player.discardPlayerCard(target, true, "hej");
          }
        }
      }
    },
    ai: {
      order: 6,
      tag: {
        lose: 1,
        loseCard: 1,
        gain: 1
      },
      result: {
        target(player, target) {
          return -Math.pow(Math.min(player.hp, target.countCards("h")), 2) / 4;
        }
      }
    }
  },
  //冯熙
  yusui: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    filter(event, player) {
      return event.player != player && event.player.isIn() && get.color(event.card) == "black";
    },
    logTarget: "player",
    check(event, player) {
      var target = event.player;
      if (player.hp < 3 || get.attitude(player, target) > -3) {
        return false;
      }
      if (player.hp < target.hp) {
        return true;
      }
      if (Math.min(target.countCards("h") - player.countCards("h"), target.countCards("h")) > 3) {
        return true;
      }
      return false;
    },
    usable: 1,
    preHidden: true,
    async content(event, trigger, player) {
      let result;
      await player.loseHp();
      event.target = trigger.player;
      const target = event.target;
      let addIndex = 0;
      const list = [];
      const num = target.countCards("h") - player.countCards("h");
      if (num > 0 && target.countCards("h") > 0) {
        list.push("\u4EE4\u5176\u5F03\u7F6E" + get.cnNumber(num) + "\u5F20\u624B\u724C");
      } else {
        addIndex++;
      }
      if (target.hp > player.hp) {
        list.push("\u4EE4\u5176\u5931\u53BB" + get.cnNumber(target.hp - player.hp) + "\u70B9\u4F53\u529B");
      }
      if (!list.length) {
        return;
      } else if (list.length == 1) {
        result = { index: 0 };
      } else {
        result = await player.chooseControl().set("choiceList", list).set("prompt", "\u4EE4" + get.translation(target) + "\u6267\u884C\u4E00\u9879").set("ai", function() {
          const player2 = _status.event.player;
          const target2 = _status.event.getParent().target;
          return target2.hp - player2.hp > Math.min(_status.event.getParent().num, target2.countCards("h")) / 2 ? 1 : 0;
        }).forResult();
      }
      if (result.index + addIndex == 0) {
        await target.chooseToDiscard(num, true, "h", "allowChooseAll");
      } else {
        await target.loseHp(target.hp - player.hp);
      }
    }
  },
  boyan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target != player;
    },
    async content(event, trigger, player) {
      const target = event.target;
      await target.drawTo(Math.min(5, target.maxHp));
      target.addTempSkill("boyan_block");
    },
    subSkill: {
      block: {
        mark: true,
        intro: { content: "\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u624B\u724C" },
        charlotte: true,
        mod: {
          cardEnabled2(card) {
            if (get.position(card) == "h") {
              return false;
            }
          }
        }
      }
    },
    ai: {
      order: (item, player) => {
        if (game.hasPlayer((cur) => {
          if (player === cur || get.attitude(player, cur) <= 0) {
            return false;
          }
          return Math.min(5, cur.maxHp) - cur.countCards("h") > 2;
        })) {
          return get.order({ name: "nanman" }, player) - 0.1;
        }
        return 10;
      },
      result: {
        target(player, target) {
          if (get.attitude(player, target) > 0) {
            return Math.max(0, Math.min(5, target.maxHp) - target.countCards("h"));
          }
          if (Math.max(0, Math.min(5, target.maxHp) - target.countCards("h")) <= 1 && target.countCards("h", "shan") && !target.hasSkillTag("respondShan", true, null, true) && player.countCards("h", function(card) {
            return get.tag(card, "respondShan") && player.getUseValue(card, null, true) > 0 && get.effect(target, card, player, player) > 0;
          })) {
            return -2;
          }
        }
      }
    }
  },
  //祢衡
  rekuangcai: {
    audio: 2,
    forced: true,
    trigger: { player: "phaseDiscardBegin" },
    filter(event, player) {
      return !player.getHistory("useCard").length || !player.getHistory("sourceDamage").length;
    },
    async content(event, trigger, player) {
      lib.skill.rekuangcai.change(player, player.getHistory("useCard").length ? -1 : 1);
    },
    mod: {
      targetInRange(card, player) {
        if (player == _status.currentPhase) {
          return true;
        }
      },
      cardUsable(card, player) {
        if (player == _status.currentPhase) {
          return Infinity;
        }
      }
    },
    change(player, num) {
      if (typeof player.storage.rekuangcai_change != "number") {
        player.storage.rekuangcai_change = 0;
      }
      player.storage.rekuangcai_change += num;
      player.addSkill("rekuangcai_change");
    },
    group: "rekuangcai_draw",
    subSkill: {
      draw: {
        audio: "rekuangcai",
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        filter(event, player) {
          return player.getHistory("sourceDamage").length > 0;
        },
        async content(event, trigger, player) {
          player.draw(Math.min(5, player.getStat("damage")));
        }
      },
      change: {
        mod: {
          maxHandcard(player, num) {
            if (typeof player.storage.rekuangcai_change == "number") {
              return num + player.storage.rekuangcai_change;
            }
          }
        },
        charlotte: true,
        mark: true,
        intro: {
          content: (num) => "\u624B\u724C\u4E0A\u9650" + (num < 0 ? "" : "+") + num
        }
      }
    }
  },
  reshejian: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    filter(event, player) {
      if (player == event.player || event.targets.length != 1) {
        return false;
      }
      return event.player.isIn() && player.countCards("h") >= 2;
    },
    usable: 2,
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard("h", [2, Infinity], get.prompt(event.skill, trigger.player), '<div class="text center">\u5F03\u7F6E\u81F3\u5C11\u4E24\u5F20\u624B\u724C\uFF0C\u7136\u540E\u9009\u62E9\u4E00\u9879\uFF1A<br>\u2488\u5F03\u7F6E\u5176\u7B49\u91CF\u7684\u724C\u3002\u2489\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002</div>', "allowChooseAll").set("ai", function(card) {
        if (_status.event.goon && ui.selected.cards.length < 2) {
          return 5.6 - get.value(card);
        }
        return 0;
      }).set(
        "goon",
        (function() {
          var target = trigger.player;
          if (get.attitude(player, target) >= 0) {
            return false;
          }
          if (get.damageEffect(target, player, player) > 0) {
            return true;
          }
          if (target.countCards("he", function(card) {
            return get.value(card, target) > 6;
          }) >= 2) {
            return true;
          }
          return false;
        })()
      ).set("chooseonly", true).forResult();
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const {
        cards,
        targets: [target]
      } = event;
      await player.discard(cards);
      const num = cards.length;
      let result;
      if (!target.isIn()) {
        return;
      } else if (!target.countDiscardableCards(player, "he")) {
        result = { index: 1 };
      } else {
        result = await player.chooseControl().set("choiceList", ["\u5F03\u7F6E" + get.translation(target) + "\u7684" + get.cnNumber(num) + "\u5F20\u724C", "\u5BF9" + get.translation(target) + "\u9020\u62101\u70B9\u4F24\u5BB3"]).set("ai", function() {
          const player2 = _status.event.player;
          const eff0 = get.effect(target, { name: "guohe_copy2" }, player2, player2) * Math.min(1.7, target.countCards("he"));
          const eff1 = get.damageEffect(target, player2, player2);
          return eff0 > eff1 ? 0 : 1;
        }).forResult();
      }
      if ((result == null ? void 0 : result.index) == 0) {
        await player.discardPlayerCard(target, num, true, "he", "allowChooseAll");
      } else if ((result == null ? void 0 : result.index) == 1) {
        await target.damage();
      }
    }
  },
  //陈登
  refuyuan: {
    audio: 2,
    trigger: { global: "useCardToTargeted" },
    logTarget: "target",
    filter(event, player) {
      return event.card.name == "sha" && event.target.isIn() && !game.hasPlayer2(function(current) {
        return current.hasHistory("useCard", function(evt) {
          return evt.card != event.card && get.color(evt.card, false) == "red" && evt.targets && evt.targets.includes(event.target);
        });
      });
    },
    check(event, player) {
      return get.attitude(player, event.target) > 0;
    },
    async content(event, trigger, player) {
      trigger.target.draw();
    }
  },
  reyingshui: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("he") > 0 && game.hasPlayer((current) => player.inRange(current));
    },
    position: "he",
    filterCard: true,
    filterTarget(card, player, target) {
      return player.inRange(target);
    },
    discard: false,
    lose: false,
    delay: false,
    check(card) {
      if (get.type(card) == "equip") {
        return 3 - get.value(card);
      }
      return 6.5 - get.value(card);
    },
    async content(event, trigger, player) {
      const { cards, target } = event;
      await player.give(cards, target);
      const next = target.chooseCard("he", [2, Infinity], "\u4EA4\u7ED9" + get.translation(player) + "\u81F3\u5C11\u4E24\u5F20\u88C5\u5907\u724C\uFF0C\u5426\u5219\u53D7\u52301\u70B9\u4F24\u5BB3", { type: "equip" }, "allowChooseAll");
      if (get.damageEffect(target, player, target) >= 0) {
        next.set("ai", () => -1);
      } else {
        next.set("ai", (card) => ui.selected.cards.length < 2 ? 6 - get.value(card) : 0);
      }
      const result = await next.forResult();
      if (result.bool) {
        await target.give(result.cards, player);
      } else {
        await target.damage("nocard");
      }
    },
    ai: {
      order: 5,
      tag: {
        damage: 0.5
      },
      result: {
        target: -1.5
      }
    }
  },
  rewangzu: {
    audio: 2,
    trigger: { player: "damageBegin1" },
    filter(event, player) {
      return event.source && player != event.source && player.hasCard((card) => lib.filter.cardDiscardable(card, player, "rewangzu"), "h");
    },
    usable: 1,
    async cost(event, trigger, player) {
      var num = player.getFriends().length;
      if (!game.hasPlayer(function(current) {
        return current != player && current.getFriends().length > num;
      })) {
        event.result = await player.chooseToDiscard("h", get.prompt(event.skill), "\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u4EE4\u4F24\u5BB3-1", "chooseonly").set("ai", function(card) {
          return 7 - get.value(card);
        }).forResult();
      } else {
        event.result = await player.chooseBool(get.prompt(event.skill), "\u968F\u673A\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u4EE4\u4F24\u5BB3-1").forResult();
      }
    },
    async content(event, trigger, player) {
      if (!event.cards || !event.cards.length) {
        const cards = player.getCards("h", (card) => lib.filter.cardDiscardable(card, player, "rewangzu"));
        if (cards.length) {
          await player.discard(cards.randomGet());
        }
      } else {
        await player.discard(event.cards);
      }
      trigger.num--;
    }
  },
  //万年公主
  zhenge: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    direct: true,
    async content(event, trigger, player) {
      const targetResult = await player.chooseTarget(get.prompt("zhenge"), "\u4EE4\u4E00\u540D\u89D2\u8272\u7684\u653B\u51FB\u8303\u56F4+1").set("ai", function(target2) {
        var player2 = _status.event.player, att = get.attitude(player2, target2);
        if (att > 0) {
          if (!target2.hasMark("zhenge_effect")) {
            att *= 1.5;
          }
          if (!game.hasPlayer(function(current) {
            return get.distance(target2, current, "attack") > 2;
          })) {
            const usf = Math.max(
              ...game.filterPlayer().map((current) => {
                if (target2.canUse("sha", current, false)) {
                  return get.effect(current, { name: "sha" }, target2, player2);
                }
                return 0;
              })
            );
            return att + usf;
          }
          return att;
        }
        return 0;
      }).forResult();
      if (!targetResult.bool) return;
      const target = targetResult.targets[0];
      player.logSkill("zhenge", target);
      target.addSkill("zhenge_effect");
      if (target.countMark("zhenge_effect") < 5) {
        target.addMark("zhenge_effect", 1, false);
      }
      if (!game.hasPlayer((current) => {
        return current != target && !target.inRange(current);
      })) {
        const shaTargetResult = await player.chooseTarget("\u662F\u5426\u4EE4" + get.translation(target) + "\u89C6\u4E3A\u5BF9\u53E6\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\uFF1F", function(card, player2, target2) {
          return _status.event.source.canUse("sha", target2);
        }).set("source", target).set("ai", function(target2) {
          var evt = _status.event;
          return get.effect(target2, { name: "sha" }, evt.source, evt.player);
        }).forResult();
        if (shaTargetResult.bool) {
          await target.useCard({ name: "sha", isCard: true }, shaTargetResult.targets[0], false);
        }
        await game.delayx();
        return;
      }
      await game.delayx();
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        mod: {
          attackRange(player, num) {
            return num + player.countMark("zhenge_effect");
          }
        },
        intro: { content: "\u653B\u51FB\u8303\u56F4+#" }
      }
    }
  },
  xinghan: {
    audio: 2,
    init(player) {
      player.addSkill("xinghan_count");
    },
    onremove(player) {
      player.removeSkill("xinghan_count");
    },
    trigger: { global: "damageSource" },
    forced: true,
    filter(event, player) {
      return event.card && event.card == player.storage.xinghan_temp && event.source && event.source.hasMark("zhenge_effect");
    },
    logTarget: "source",
    async content(event, trigger, player) {
      player.draw(player.isMaxHandcard(true) ? 1 : Math.min(5, trigger.source.getAttackRange()));
    },
    subSkill: {
      count: {
        trigger: { global: "useCard1" },
        forced: true,
        charlotte: true,
        popup: false,
        firstDo: true,
        filter(event, player) {
          return event.card.name == "sha" && !game.hasPlayer2(function(current) {
            return current.hasHistory("useCard", function(evt) {
              return evt != event && evt.card.name == "sha";
            });
          });
        },
        async content(event, trigger, player) {
          player.addTempSkill("xinghan_temp");
          player.storage.xinghan_temp = trigger.card;
        }
      },
      temp: { onremove: true }
    },
    ai: { combo: "zhenge" }
  },
  //荀谌
  refenglve: {
    audio: 2,
    enable: "phaseUse",
    usable(skill, player) {
      return 1 + player.countMark("refenglve_add");
    },
    filter(event, player) {
      return player.countCards("h") > 0 && !player.hasSkillTag("noCompareSource") && game.hasPlayer(function(current) {
        return current != player && current.countCards("h") > 0 && !current.hasSkillTag("noCompareTarget");
      });
    },
    filterTarget(card, player, target) {
      return target != player && target.countCards("h") > 0 && !target.hasSkillTag("noCompareTarget");
    },
    async content(event, trigger, player) {
      const { target } = event;
      let result;
      result = await player.chooseToCompare(target).forResult();
      if (result.bool) {
        if (!target.countCards("hej")) {
          return;
        } else {
          await player.gainPlayerCard(target, true, "hej", 2, "\u83B7\u5F97" + get.translation(target) + "\u533A\u57DF\u91CC\u7684\u4E24\u5F20\u724C");
        }
      } else if (result.tie) {
        player.addTempSkill(event.name + "_add", "phaseUseAfter");
        player.addMark(event.name + "_add", 1, false);
        if (get.position(result.player, true) == "d") {
          await player.gain(result.player, "gain2");
        }
      } else {
        if (get.position(result.player, true) == "d") {
          await target.gain(result.player, "gain2");
        }
      }
    },
    ai: {
      order: 8,
      result: {
        target(player, target) {
          if (!player.hasCard(function(card) {
            if (get.position(card) != "h") {
              return false;
            }
            var val = get.value(card);
            if (val < 0) {
              return true;
            }
            if (val <= 5) {
              return card.number >= 11;
            }
            if (val <= 6) {
              return card.number >= 13;
            }
            return false;
          })) {
            return 0;
          }
          return -Math.sqrt(1 + target.countCards("he")) / (1 + target.countCards("j"));
        }
      }
    },
    subSkill: {
      add: {
        charlotte: true,
        onremove: true
      }
    }
  },
  anyong: {
    audio: 2,
    trigger: { global: "damageSource" },
    direct: true,
    filter(event, player) {
      return event.source && event.source == _status.currentPhase && event.num == 1 && // event.player != event.source &&
      event.player.isIn() && player.countCards("he") > 0 && event.source.getHistory("sourceDamage", function(evt) {
        return evt.player != event.source;
      }).indexOf(event) == 0;
    },
    async content(event, trigger, player) {
      const result = await player.chooseToDiscard("he", get.prompt("anyong", trigger.player), "\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3").set("goon", get.damageEffect(trigger.player, player, player) > 0).set("ai", function(card) {
        if (_status.event.goon) {
          return 7 - get.value(card);
        }
        return 0;
      }).set("logSkill", ["anyong", trigger.player]).forResult();
      if (result.bool) {
        await trigger.player.damage();
      }
    }
  },
  //刘永
  zhuning: {
    audio: 2,
    enable: "phaseUse",
    usable(skill, player) {
      return 1 + (player.hasSkill(skill + "_rewrite", null, null, false) ? 1 : 0);
    },
    filter(event, player) {
      return player.countCards("he") && game.hasPlayer((current) => player != current);
    },
    filterCard: true,
    position: "he",
    filterTarget: lib.filter.notMe,
    selectCard: [1, Infinity],
    delay: false,
    lose: false,
    discard: false,
    allowChooseAll: true,
    check(card) {
      if (ui.selected.cards.length && ui.selected.cards[0].name == "du") {
        return 0;
      }
      if (!ui.selected.cards.length && card.name == "du") {
        return 20;
      }
      var player = get.owner(card);
      if (ui.selected.cards.length >= Math.max(1, player.countCards("h") - player.hp)) {
        return 0;
      }
      return 10 - get.value(card);
    },
    async content(event, trigger, player) {
      var _a;
      const { cards, target } = event;
      const next = player.give(cards, target);
      next.gaintag.add("fengxiang_tag");
      await next;
      const list = get.inpileVCardList((info) => {
        const card = { name: info[2], nature: info[3], isCard: true };
        if (!["basic", "trick"].includes(get.type(info[2])) || !get.tag(card, "damage")) {
          return false;
        }
        return player.hasUseTarget(card);
      });
      if (!list.length) {
        return;
      }
      const result = await player.chooseButton(["\u662F\u5426\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u4F24\u5BB3\u724C\uFF1F", [list, "vcard"]]).set("ai", (button) => {
        return get.player().getUseValue({ name: button.link[2], nature: button.link[3] });
      }).forResult();
      if (!((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
        return;
      }
      await player.chooseUseTarget({ name: result.links[0][2], nature: result.links[0][3], isCard: true }, true, false);
      if (!player.hasHistory("sourceDamage", (evt) => {
        if (!evt.card) {
          return false;
        }
        const evtx = evt.getParent("useCard");
        return evtx.card == evt.card && evtx.getParent(2) == event;
      })) {
        player.addTempSkill(event.name + "_rewrite", "phaseAnyAfter");
      }
    },
    subSkill: { rewrite: { charlotte: true } },
    ai: {
      fireAttack: true,
      order: 4,
      result: {
        target(player, target) {
          if (target.hasSkillTag("nogain")) {
            return 0;
          }
          if (ui.selected.cards.length && ui.selected.cards[0].name == "du") {
            if (target.hasSkillTag("nodu")) {
              return 0;
            }
            return -10;
          }
          if (target.hasJudge("lebu")) {
            return 0;
          }
          var nh = target.countCards("h");
          var np = player.countCards("h");
          if (player.hp == player.maxHp || player.countCards("h") <= 1) {
            if (nh >= np - 1 && np <= player.hp && !target.hasSkill("haoshi")) {
              return 0;
            }
          }
          return Math.max(1, 5 - nh);
        }
      }
    }
  },
  fengxiang: {
    getMax(event) {
      var max = 0, max2 = null, players = game.filterPlayer();
      for (var current of players) {
        var num = 0, cards = current.getCards("h", function(card) {
          return card.hasGaintag("fengxiang_tag");
        });
        if (event) {
          if (event.name == "gain" && event.gaintag.includes("fengxiang_tag")) {
            cards.removeArray(event.cards);
          }
          var evt = event.getl(current);
          if (evt && evt.gaintag_map) {
            for (var i in evt.gaintag_map) {
              if (evt.gaintag_map[i].includes("fengxiang_tag")) {
                num++;
              }
            }
          }
        }
        num += cards.length;
        if (num > max) {
          max = num;
          max2 = current;
        } else if (num == max) {
          max2 = null;
        }
      }
      return max2;
    },
    audio: 2,
    init(player) {
      game.addGlobalSkill("fengxiang_use");
    },
    onremove(player) {
      if (!game.hasPlayer((current) => current.hasSkill("fengxiang", null, null, false), true)) {
        game.removeGlobalSkill("fengxiang_use");
      }
    },
    trigger: { player: "damageEnd" },
    forced: true,
    filter(event, player) {
      var target = lib.skill.fengxiang.getMax();
      return !target || target.isDamaged();
    },
    logTarget(event, player) {
      return lib.skill.fengxiang.getMax() || player;
    },
    async content(event, trigger, player) {
      var target = lib.skill.fengxiang.getMax();
      if (target) {
        target.recover();
      } else {
        player.draw();
      }
    },
    group: "fengxiang_draw",
    subSkill: {
      draw: {
        audio: "fengxiang",
        trigger: {
          global: ["equipAfter", "addJudgeAfter", "loseAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        forced: true,
        filter(event, player) {
          if (event.name == "lose" && event.getlx === false) {
            return false;
          }
          return lib.skill.fengxiang.getMax() != lib.skill.fengxiang.getMax(event);
        },
        async content(event, trigger, player) {
          if (trigger.delay === false) {
            game.delayx();
          }
          player.draw();
        }
      },
      use: {
        mod: {
          aiOrder(player, card, num) {
            if (num > 0 && get.itemtype(card) === "card" && card.hasGaintag("fengxiang_tag") && game.hasPlayer((current) => {
              return current.hasSkill("fengxiang") && get.attitude(player, current) > 0;
            })) {
              return num + 10;
            }
          }
        },
        trigger: { player: "dieAfter" },
        filter(event, player) {
          return !game.hasPlayer((current) => current.hasSkill("fengxiang", null, null, false), true);
        },
        silent: true,
        forceDie: true,
        charlotte: true,
        async content(event, trigger, player) {
          game.removeGlobalSkill("fengxiang_use");
        }
      }
    }
  },
  //阚泽
  rekuanshi: {
    audio: "kuanshi",
    trigger: { player: "phaseJieshuBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill)).set("ai", (target) => {
        let att = get.attitude(get.player(), target);
        if (target.hp < 3) {
          att /= 1.5;
        }
        return att;
      }).forResult();
    },
    async content(event, trigger, player) {
      const [target] = event.targets;
      player.addTempSkill(event.name + "_effect", { player: "phaseBegin" });
      player.markAuto(event.name + "_effect", [target]);
      await game.delayx();
    },
    subSkill: {
      effect: {
        charlotte: true,
        audio: "kuanshi",
        onremove: true,
        intro: { content: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53$\u4E8E\u4E00\u56DE\u5408\u5185\u53D7\u5230\u7B2C2\u70B9\u4F24\u5BB3\u540E\uFF0C\u5176\u56DE\u590D1\u70B9\u4F53\u529B\u3002" },
        trigger: { global: "damageEnd" },
        filter(event, player) {
          if (!player.getStorage("rekuanshi_effect").includes(event.player) || event.player.isHealthy()) {
            return false;
          }
          let history = event.player.getHistory("damage", null, event), num = 0;
          for (const evt of history) {
            if (evt.rekuanshi) {
              return false;
            }
            num += evt.num;
          }
          return num > 1 && num - event.num < 2;
        },
        forced: true,
        logTarget: "player",
        async content(event, trigger, player) {
          trigger.rekuanshi = true;
          await trigger.player.recover();
        }
      }
    }
  },
  //吕玲绮
  guowu: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    frequent: true,
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    preHidden: true,
    async content(event, trigger, player) {
      const hs = player.getCards("h");
      await player.showCards(hs, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u5E3C\u6B66\u3011");
      const list = [];
      for (const c of hs) {
        list.add(get.type2(c, player));
        if (list.length >= 3) {
          break;
        }
      }
      if (list.length >= 1) {
        const card = get.discardPile((i) => i.name == "sha");
        if (card) {
          await player.gain(card, "gain2");
        }
      }
      if (list.length >= 2) {
        player.addTempSkill("guowu_dist", "phaseUseAfter");
      }
      if (list.length >= 3) {
        player.addTempSkill("guowu_add", "phaseUseAfter");
      }
    },
    subSkill: {
      dist: {
        charlotte: true,
        mod: { targetInRange: () => true }
      },
      used: { charlotte: true },
      add: {
        audio: "guowu",
        charlotte: true,
        trigger: { player: "useCard1" },
        direct: true,
        filter(event, player) {
          var info = get.info(event.card, false);
          if (info.allowMultiple == false) {
            return false;
          }
          if (event.card.name != "sha" && (info.type != "trick" || get.mode() == "guozhan" || player.hasSkill("guowu_used"))) {
            return false;
          }
          if (event.targets && !info.multitarget) {
            if (game.hasPlayer(function(current) {
              return !event.targets.includes(current) && lib.filter.targetEnabled2(event.card, player, current) && lib.filter.targetInRange(event.card, player, current);
            })) {
              return true;
            }
          }
          return false;
        },
        async content(event, trigger, player) {
          let result;
          const num = game.countPlayer((current) => {
            return !trigger.targets.includes(current) && lib.filter.targetEnabled2(trigger.card, player, current) && lib.filter.targetInRange(trigger.card, player, current);
          });
          result = await player.chooseTarget("\u5E3C\u6B66\uFF1A\u662F\u5426\u4E3A" + get.translation(trigger.card) + "\u589E\u52A0" + (num > 1 ? "\u81F3\u591A\u4E24\u4E2A" : "\u4E00\u4E2A") + "\u76EE\u6807\uFF1F", [1, Math.min(2, num)], function(card, player2, target) {
            const trigger2 = _status.event.getTrigger();
            card = trigger2.card;
            return !trigger2.targets.includes(target) && lib.filter.targetEnabled2(card, player2, target) && lib.filter.targetInRange(card, player2, target);
          }).set("ai", function(target) {
            const player2 = _status.event.player;
            const card = _status.event.getTrigger().card;
            return get.effect(target, card, player2, player2);
          }).forResult();
          if (!result.bool) {
            return;
          }
          if (player != game.me && !player.isOnline()) {
            await game.delayx();
          }
          const targets = result.targets.sortBySeat();
          player.logSkill("guowu_add", targets);
          trigger.targets.addArray(targets);
          if (get.mode() == "guozhan") {
            player.addTempSkill("guowu_used", "phaseUseAfter");
          }
        }
      }
    }
  },
  zhuangrong: {
    derivation: ["llqshenwei", "wushuang"],
    audio: 2,
    trigger: { global: "phaseEnd" },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "gray",
    filter(event, player) {
      return player.hp == 1 || player.countCards("h") == 1;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.loseMaxHp();
      if (player.maxHp > player.hp) {
        await player.recover(player.maxHp - player.hp);
      }
      await player.drawTo(Math.min(5, player.maxHp));
      await player.addSkills(["llqshenwei", "wushuang"]);
    }
  },
  llqshenwei: {
    audio: 2,
    trigger: { player: "phaseDrawBegin2" },
    forced: true,
    filter: (event) => !event.numFixed,
    async content(event, trigger, player) {
      trigger.num += 2;
    },
    mod: {
      maxHandcard: (player, num) => num + 2
    }
  },
  cuijian: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => lib.skill.cuijian.filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return target != player && target.countCards("h") > 0;
    },
    async content(event, trigger, player) {
      const { target } = event;
      let result;
      let num;
      const hs = target.getCards("h", "shan");
      if (hs.length) {
        hs.addArray(target.getCards("he", (card) => get.subtype(card) == "equip2"));
        await player.gain(hs, target, "give", "bySelf");
        if (player.hasMark("zhtongyuan_basic")) {
          return;
        } else {
          num = hs.length;
          event.num = num;
        }
      } else {
        if (player.hasMark("zhtongyuan_trick")) {
          await player.draw(2);
        }
        return;
      }
      const hs2 = player.getCards("he");
      if (!hs2.length || !target.isIn()) {
        return;
      } else if (hs2.length <= num) {
        result = { bool: true, cards: hs2 };
      } else {
        result = await player.chooseCard("he", true, "\u9009\u62E9\u4EA4\u7ED9" + get.translation(target) + get.cnNumber(num) + "\u5F20\u724C", num).forResult();
      }
      if (result.bool && result.cards && result.cards.length) {
        await player.give(result.cards, target);
      }
    },
    ai: {
      order: 4,
      result: {
        player(player, target) {
          if (!target.countCards("h", "shan")) {
            return player.hasMark("zhtongyuan_trick") ? 2 : 0;
          }
          return 0;
        },
        target(player, target) {
          if (target.countCards("h", "shan")) {
            var num = -target.countCards("h") / 2;
            var card = target.getEquip(2);
            if (card) {
              num -= get.value(card, target) / 2;
            }
            return num;
          }
          return -0.01;
        }
      }
    }
  },
  tongyuan: { audio: 2 },
  zhtongyuan: {
    audio: "tongyuan",
    trigger: { player: ["useCardAfter", "respondAfter"] },
    forced: true,
    filter(event, player) {
      var type = get.type2(event.card, false);
      return (type == "basic" || type == "trick") && get.color(event.card, false) == "red" && !player.hasMark("zhtongyuan_" + type);
    },
    async content(event, trigger, player) {
      var type = get.type2(trigger.card, false);
      if (!player.hasMark("zhtongyuan_" + type)) {
        player.addMark("zhtongyuan_" + type, 1, false);
        game.log(player, "\u4FEE\u6539\u4E86\u6280\u80FD", "#g\u3010\u6467\u575A\u3011");
      }
    },
    group: ["zhtongyuan_basic", "zhtongyuan_trick"],
    subSkill: {
      basic: {
        trigger: { player: "useCard2" },
        direct: true,
        locked: true,
        filter(event, player) {
          if (!player.hasMark("zhtongyuan_basic") || !player.hasMark("zhtongyuan_trick")) {
            return false;
          }
          var card = event.card;
          if (get.color(card, false) != "red" || get.type(card, null, false) != "basic") {
            return false;
          }
          var info = get.info(card);
          if (info.allowMultiple == false) {
            return false;
          }
          if (event.targets && !info.multitarget) {
            if (game.hasPlayer(function(current) {
              return !event.targets.includes(current) && lib.filter.targetEnabled2(card, player, current);
            })) {
              return true;
            }
          }
          return false;
        },
        async content(event, trigger, player) {
          let result;
          const prompt2 = "\u4E3A" + get.translation(trigger.card) + "\u589E\u52A0\u4E00\u4E2A\u76EE\u6807";
          result = await player.chooseTarget(get.prompt("zhtongyuan"), (card, currentPlayer, target) => {
            return !trigger.targets.includes(target) && lib.filter.targetEnabled2(trigger.card, currentPlayer, target);
          }).set("prompt2", prompt2).set("ai", (target) => get.effect(target, trigger.card, player, player)).set("card", trigger.card).set("targets", trigger.targets).forResult();
          if (!result.bool) {
            return;
          }
          if (!event.isMine() && !event.isOnline()) {
            game.delayx();
          }
          event.targets = result.targets;
          if (event.targets) {
            player.logSkill("zhtongyuan", event.targets);
            trigger.targets.addArray(event.targets);
          }
        }
      },
      trick: {
        audio: "zhtongyuan",
        trigger: { player: "useCard" },
        forced: true,
        filter(event, player) {
          if (!player.hasMark("zhtongyuan_basic") || !player.hasMark("zhtongyuan_trick")) {
            return false;
          }
          var card = event.card;
          return get.color(card, false) == "red" && get.type(card, null, false) == "trick";
        },
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.filterPlayer());
          game.log(trigger.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
        }
      }
    },
    ai: {
      combo: "zhtongyuan"
    }
  },
  //陆郁生
  zhente: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    logTarget: "player",
    usable: 1,
    preHidden: true,
    filter(event, player) {
      var color = get.color(event.card);
      if (player == event.player || event.player.isDead() || color == "none" || get.mode() == "guozhan" && color != "black") {
        return false;
      }
      var type = get.type(event.card);
      return type == "basic" || type == "trick";
    },
    check(event, player) {
      return !event.excluded.includes(player) && get.effect(player, event.card, event.player, player) < 0;
    },
    async content(event, trigger, player) {
      const result = await trigger.player.chooseControl().set("choiceList", ["\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u518D\u4F7F\u7528" + get.translation(get.color(trigger.card)) + "\u724C", "\u4EE4" + get.translation(trigger.card) + "\u5BF9" + get.translation(player) + "\u65E0\u6548"]).set("prompt", get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u8D1E\u7279\u3011\uFF0C\u8BF7\u9009\u62E9\u4E00\u9879").set("ai", function() {
        var player2 = _status.event.player;
        var target = _status.event.getParent().player;
        var card = _status.event.getTrigger().card, color = get.color(card);
        if (get.effect(target, card, player2, player2) <= 0) {
          return 1;
        }
        var hs = player2.countCards("h", function(card2) {
          return get.color(card2, player2) == color && player2.hasValueTarget(card2, null, true);
        });
        if (!hs.length) {
          return 0;
        }
        if (hs > 1) {
          return 1;
        }
        return Math.random() > 0.5 ? 0 : 1;
      }).forResult();
      if (result.index == 0) {
        trigger.player.addTempSkill("zhente2");
        trigger.player.storage.zhente2.add(get.color(trigger.card));
        trigger.player.markSkill("zhente2");
      } else {
        trigger.excluded.add(player);
      }
    }
  },
  zhente2: {
    mod: {
      cardEnabled(card, player) {
        const color = get.color(card);
        if (color != "unsure" && player.getStorage("zhente2").includes(color)) {
          return false;
        }
      },
      cardSavable(card, player) {
        const color = get.color(card);
        if (color != "unsure" && player.getStorage("zhente2").includes(color)) {
          return false;
        }
      }
    },
    charlotte: true,
    onremove: true,
    init(player, skill) {
      if (!player.storage[skill]) {
        player.storage[skill] = [];
      }
    },
    intro: { content: "\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528$\u724C" }
  },
  zhiwei: {
    audio: 2,
    trigger: {
      player: ["enterGame", "showCharacterAfter", "phaseZhunbeiBegin"],
      global: ["phaseBefore"]
    },
    direct: true,
    filter(event, player, name) {
      if (player.hasSkill("zhiwei2")) {
        return false;
      }
      if (!game.hasPlayer((current) => current != player)) {
        return false;
      }
      if (get.mode() == "guozhan") {
        return event.name == "showCharacter" && event.toShow.some((name2) => {
          return get.character(name2, 3).includes("zhiwei");
        });
      }
      return event.name != "showCharacter" && (name != "phaseBefore" || game.phaseNumber == 0);
    },
    async content(event, trigger, player) {
      let result;
      result = await player.chooseTarget("\u8BF7\u9009\u62E9\u3010\u81F3\u5FAE\u3011\u7684\u76EE\u6807", "\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u8BE5\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF0C\u8BE5\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u968F\u673A\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u3002\u4F60\u5F03\u724C\u9636\u6BB5\u5F03\u7F6E\u7684\u724C\u5747\u88AB\u8BE5\u89D2\u8272\u83B7\u5F97\u3002", true, lib.filter.notMe).set("ai", (target) => {
        const att = get.attitude(_status.event.player, target);
        if (att > 0) {
          return 1 + att;
        }
        return Math.random();
      }).forResult();
      if (result.bool) {
        const target = result.targets[0];
        player.logSkill("zhiwei", target);
        player.storage.zhiwei2 = target;
        player.addSkill("zhiwei2");
      }
    }
  },
  zhiwei2: {
    group: ["zhiwei2_draw", "zhiwei2_discard", "zhiwei2_gain", "zhiwei2_clear"],
    charlotte: true,
    onremove: true,
    mark: "character",
    sourceSkill: "zhiwei",
    intro: {
      content: "$\u9020\u6210\u4F24\u5BB3\u540E\u4F60\u6478\u4E00\u5F20\u724C\uFF1B$\u53D7\u5230\u4F24\u5BB3\u540E\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C\uFF1B\u4F60\u4E8E\u5F03\u724C\u9636\u6BB5\u5F03\u7F6E\u724C\u540E\u4EA4\u7ED9$"
    },
    subSkill: {
      draw: {
        audio: "zhiwei",
        trigger: { global: "damageSource" },
        forced: true,
        filter(event, player) {
          return event.source == player.storage.zhiwei2;
        },
        logTarget: "source",
        async content(event, trigger, player) {
          player.draw();
        }
      },
      discard: {
        audio: "zhiwei",
        trigger: { global: "damageEnd" },
        forced: true,
        filter(event, player) {
          return event.player == player.storage.zhiwei2 && player.countCards("h", function(card) {
            return lib.filter.cardDiscardable(card, player, "zhiwei2_discard");
          });
        },
        logTarget: "player",
        async content(event, trigger, player) {
          player.discard(
            player.getCards("h", function(card) {
              return lib.filter.cardDiscardable(card, player, "zhiwei2_discard");
            }).randomGet()
          );
        }
      },
      gain: {
        audio: "zhiwei",
        trigger: {
          player: "loseAfter",
          global: "loseAsyncAfter"
        },
        forced: true,
        filter(event, player) {
          if (event.type != "discard" || event.getlx === false || event.getParent("phaseDiscard").player != player || !player.storage.zhiwei2 || !player.storage.zhiwei2.isIn()) {
            return false;
          }
          var evt = event.getl(player);
          return evt && evt.cards2.filterInD("d").length > 0;
        },
        logTarget(event, player) {
          return player.storage.zhiwei2;
        },
        async content(event, trigger, player) {
          if (trigger.delay === false) {
            game.delay();
          }
          player.storage.zhiwei2.gain(trigger.getl(player).cards2.filterInD("d"), "gain2");
        }
      },
      clear: {
        audio: "zhiwei",
        trigger: {
          global: "die",
          player: ["hideCharacterEnd", "removeCharacterEnd"]
        },
        forced: true,
        filter(event, player) {
          if (event.name == "die") {
            return event.player == player.storage.zhiwei2;
          }
          if (event.name == "removeCharacter") {
            return event.toRemove == "luyusheng" || event.toRemove == "gz_luyusheng";
          }
          return event.toHide == "luyusheng" || event.toHide == "gz_luyusheng";
        },
        async content(event, trigger, player) {
          player.removeSkill("zhiwei2");
          if (trigger.name !== "die" || get.mode() !== "guozhan") {
            return;
          }
          if (get.character(player.name1, 3).includes("zhiwei")) {
            player.hideCharacter(0);
          }
          if (get.character(player.name2, 3).includes("zhiwei")) {
            player.hideCharacter(1);
          }
        }
      }
    }
  },
  //华歆
  spwanggui: {
    audio: "wanggui",
    trigger: { source: "damageSource" },
    usable: 1,
    filter(event, player) {
      return game.hasPlayer(function(current) {
        return current.group != player.group;
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u5BF9\u4E00\u540D\u52BF\u529B\u4E0D\u540C\u7684\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3", function(card, player2, target) {
        return target.group != player2.group;
      }).set("ai", function(target) {
        var player2 = _status.event.player;
        return get.damageEffect(target, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      target.damage();
    },
    group: "spwanggui_draw",
    subSkill: {
      draw: {
        audio: "wanggui",
        trigger: { player: "damageEnd" },
        async cost(event, trigger, player) {
          event.result = await player.chooseTarget(get.prompt("spwanggui"), "\u4EE4\u81EA\u5DF1\u6478\u4E00\u5F20\u724C\uFF0C\u6216\u548C\u4E00\u540D\u52BF\u529B\u76F8\u540C\u7684\u5176\u4ED6\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C", function(card, player2, target) {
            return target.group == player2.group;
          }).set("ai", function(target) {
            var player2 = _status.event.player, att = get.attitude(player2, target);
            if (target != player2) {
              att *= 2;
            }
            if (target.hasSkillTag("nogain")) {
              att /= 1.7;
            }
            return att;
          }).forResult();
        },
        async content(event, trigger, player) {
          const target = event.targets[0];
          if (player == target) {
            await player.draw();
            return;
          }
          const list = [player, target].sortBySeat();
          await game.asyncDraw(list);
          await game.delayx();
        }
      }
    }
  },
  wanggui: {
    audio: 2,
    trigger: {
      player: "damageEnd",
      source: "damageSource"
    },
    filter(event, player) {
      if (player.isUnseen()) {
        return false;
      }
      if (!player.isUnseen(2)) {
        return true;
      }
      return !player.isUnseen(0) && get.character(player.name1, 3).includes("wanggui") || !player.isUnseen(1) && get.character(player.name2, 3).includes("wanggui");
    },
    usable: 1,
    preHidden: true,
    async cost(event, trigger, player) {
      if (player.isUnseen(2)) {
        event.result = await player.chooseTarget(get.prompt(event.skill), "\u671B\u5F52\uFF1A\u662F\u5426\u5BF9\u4E0E\u4F60\u52BF\u529B\u4E0D\u540C\u7684\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF1F", (card, player2, target) => {
          return target.isEnemyOf(player2);
        }).set("ai", (target) => {
          let player2 = _status.event.player;
          return get.damageEffect(target, player2, player2);
        }).setHiddenSkill(event.skill).forResult();
      } else {
        event.result = await player.chooseBool("\u671B\u5F52\uFF1A\u662F\u5426\u4EE4\u4E0E\u4F60\u52BF\u529B\u76F8\u540C\u7684\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\uFF1F").setHiddenSkill(event.skill).forResult();
        event.result.targets = game.filterPlayer((current) => {
          return current.isFriendOf(player);
        });
      }
    },
    async content(event, trigger, player) {
      if (player.isUnseen(2)) {
        const target = event.targets[0];
        target.damage("nocard");
      } else {
        const targets = event.targets;
        targets.sortBySeat();
        await game.asyncDraw(targets);
      }
    }
  },
  xibing: {
    audio: 2,
    trigger: { global: "useCardToPlayered" },
    filter(event, player) {
      if (player == event.player || event.targets.length != 1) {
        return false;
      }
      var bool = function(card) {
        return (card.name == "sha" || get.type(card, null, false) == "trick") && get.color(card, false) == "black";
      };
      if (!bool(event.card)) {
        return false;
      }
      var evt = event.getParent("phaseUse");
      if (evt.player != event.player) {
        return false;
      }
      return true;
    },
    usable: 1,
    logTarget: "player",
    check(event, player) {
      var target = event.player;
      var att = get.attitude(player, target);
      var num2 = Math.min(5, target.hp) - target.countCards("h");
      if (num2 <= 0) {
        return false;
      }
      var num = target.countCards("h", function(card) {
        return target.hasValueTarget(card, null, true);
      });
      if (!num) {
        return att > 0;
      }
      return (num - num2) * att < 0;
    },
    preHidden: true,
    async content(event, trigger, player) {
      const num = Math.min(5, trigger.player.hp) - trigger.player.countCards("h");
      if (num > 0) {
        trigger.player.draw(num);
        trigger.player.addTempSkill("xibing_banned");
      }
    },
    subSkill: {
      banned: {
        mod: {
          cardEnabled(card) {
            return false;
          },
          cardSavable(card) {
            return false;
          }
        }
      }
    }
  },
  //小虎
  remeibu: {
    audio: "meibu",
    trigger: {
      global: "phaseUseBegin"
    },
    filter(event, player) {
      return event.player != player && event.player.isIn() && event.player.inRange(player) && player.countCards("he") > 0;
    },
    direct: true,
    derivation: ["rezhixi"],
    checkx(event, player) {
      if (get.attitude(player, event.player) >= 0) {
        return false;
      }
      return event.player.countCards("h") > event.player.hp;
    },
    async content(event, trigger, player) {
      const check = lib.skill.new_meibu.checkx(trigger, player);
      const result = await player.chooseToDiscard(get.prompt2("remeibu", trigger.player), "he").set("ai", (card) => {
        if (_status.event.check) {
          return 6 - get.value(card);
        }
        return 0;
      }).set("check", check).set("logSkill", ["remeibu", trigger.player]).forResult();
      if (result.bool) {
        const target = trigger.player;
        const card = result.cards[0];
        player.line(target, "green");
        player.markAuto("remeibu_gain", [get.suit(card, player)]);
        player.addTempSkill("remeibu_gain");
        target.addTempSkills("rezhixi", "phaseUseEnd");
      }
    },
    ai: {
      expose: 0.2
    },
    subSkill: {
      gain: {
        trigger: { global: "loseAfter" },
        forced: true,
        charlotte: true,
        popup: false,
        onremove: true,
        filter(event, player) {
          return event.getParent(3).name == "rezhixi" && player.getStorage("remeibu_gain").includes(get.suit(event.cards[0], event.player)) && get.position(event.cards[0]) == "d";
        },
        async content(event, trigger, player) {
          player.gain(trigger.cards[0], "gain2");
        }
      }
    }
  },
  remumu: {
    audio: "mumu",
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return game.hasPlayer(function(current) {
        return current.countCards("e") > 0;
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), function(card, player2, target) {
        return target.countCards("e") > 0;
      }).set("ai", function(target) {
        const player2 = _status.event.player;
        const att = get.attitude(player2, target);
        const es = target.getCards("e");
        let val = 0;
        let eff;
        for (const i of es) {
          eff = -(get.value(i, target) - 0.1) * att;
          if (eff > val) {
            val = eff;
          }
        }
        return eff;
      }).forResult();
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      let result;
      if (player == target) {
        result = { index: 0 };
      } else {
        const str = get.translation(target);
        result = await player.chooseControl().set("choiceList", ["\u5F03\u7F6E" + str + "\u88C5\u5907\u533A\u7684\u4E00\u5F20\u724C\u4E14\u672C\u9636\u6BB5\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1", "\u83B7\u5F97" + str + "\u88C5\u5907\u533A\u7684\u4E00\u5F20\u724C\u4E14\u672C\u9636\u6BB5\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650-1"]).set("ai", function() {
          const player2 = _status.event.player;
          if (player2.countCards("hs", function(card) {
            return get.name(card, player2) == "sha" && player2.hasValueTarget(card);
          }) < Math.max(1, player2.getCardUsable("sha"))) {
            return 1;
          }
          return 0;
        }).forResult();
      }
      if ((result == null ? void 0 : result.index) == 0) {
        player.addTempSkill(`${event.name}_effect`, "phaseUseAfter");
        await player.discardPlayerCard({ target, position: "e", forced: true });
      } else {
        player.addTempSkill(`${event.name}_debuff`, "phaseUseAfter");
        await player.gainPlayerCard({ target, position: "e", forced: true });
      }
    },
    subSkill: {
      debuff: {
        charlotte: true,
        mod: {
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num - 1;
            }
          }
        },
        mark: true,
        intro: {
          markcount: () => -1,
          content: "\u51FA\u6740\u6B21\u6570-1"
        }
      },
      effect: {
        charlotte: true,
        mod: {
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + 1;
            }
          }
        },
        mark: true,
        intro: {
          markcount: () => 1,
          content: "\u51FA\u6740\u6B21\u6570+1"
        }
      }
    }
  },
  rezhixi: {
    trigger: {
      player: "useCard"
    },
    forced: true,
    filter(event, player) {
      return (event.card.name == "sha" || get.type(event.card) == "trick") && player.countCards("h") > 0;
    },
    async content(event, trigger, player) {
      player.chooseToDiscard("h", true);
    },
    ai: {
      neg: true,
      nokeep: true
    }
  },
  //董白
  relianzhu: {
    audio: "lianzhu",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("he") > 0;
    },
    filterCard: true,
    discard: false,
    lose: false,
    delay: false,
    position: "he",
    filterTarget: lib.filter.notMe,
    check(card) {
      var num = get.value(card);
      if (get.color(card) == "black") {
        if (num >= 6) {
          return 0;
        }
        return 9 - num;
      } else {
        return 7 - num;
      }
    },
    async content(event, trigger, player) {
      const { cards, target } = event;
      player.give(cards, target, true);
      if (get.color(cards[0], player) == "red") {
        await player.draw();
        return;
      }
      const result = await target.chooseToDiscard("he", 2, "\u5F03\u7F6E\u4E24\u5F20\u724C\uFF0C\u6216\u4EE4" + get.translation(player) + "\u6478\u4E24\u5F20\u724C").set("goon", get.attitude(target, player) < 0).set("ai", function(card) {
        if (!_status.event.goon) {
          return -get.value(card);
        }
        return 6 - get.value(card);
      }).forResult();
      if (!result.bool) {
        await player.draw(2);
      }
    },
    ai: {
      order: 3,
      expose: 0.2,
      result: {
        target(player, target) {
          if (ui.selected.cards.length && get.color(ui.selected.cards[0]) == "red") {
            if (target.countCards("h") < player.countCards("h")) {
              return 1;
            }
            return 0.5;
          }
          return -1;
        }
      }
    }
  },
  rexiahui: {
    audio: "xiahui",
    mod: {
      ignoredHandcard(card, player) {
        if (get.color(card, player) == "black") {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name == "phaseDiscard" && get.color(card, player) == "black") {
          return false;
        }
      }
    },
    trigger: { global: "phaseEnd" },
    forced: true,
    logTarget: "player",
    filter(event, player) {
      var target = event.player;
      return target != player && target.countCards("h", function(card) {
        return card.hasGaintag("rexiahui");
      }) == 0 && target.getHistory("lose", function(evt) {
        for (var i in evt.gaintag_map) {
          if (evt.gaintag_map[i].includes("rexiahui")) {
            return true;
          }
        }
      }).length > 0;
    },
    async content(event, trigger, player) {
      trigger.player.loseHp();
    },
    group: "rexiahui_gain",
    subSkill: {
      gain: {
        trigger: { global: "gainEnd" },
        forced: true,
        popup: false,
        filter(event, player) {
          if (player == event.player) {
            return false;
          }
          var evt = event.getl(player);
          return evt && evt.cards2 && evt.cards2.filter(function(card) {
            return get.color(card, player) == "black";
          }).length > 0;
        },
        async content(event, trigger, player) {
          trigger.player.addSkill("rexiahui_block");
          var cards = trigger.getl(player).cards2.filter(function(card) {
            return get.color(card, player) == "black";
          });
          trigger.player.addGaintag(cards, "rexiahui");
        }
      },
      block: {
        mod: {
          cardEnabled2(card) {
            if (get.itemtype(card) == "card" && card.hasGaintag("rexiahui")) {
              return false;
            }
          },
          cardDiscardable(card) {
            if (card.hasGaintag("rexiahui")) {
              return false;
            }
          }
        },
        charlotte: true,
        forced: true,
        popup: false,
        trigger: { player: "changeHp" },
        filter(event, player) {
          return event.changedHp < 0;
        },
        async content(event, trigger, player) {
          player.removeSkill("rexiahui_block");
        },
        onremove(player) {
          player.removeGaintag("rexiahui");
        }
      }
    }
  },
  //周善
  dcmiyun: {
    audio: 2,
    trigger: { global: ["roundStart", "roundEnd"] },
    filter(event, player, name) {
      if (name === "roundStart") {
        return game.hasPlayer((current) => current != player && current.countGainableCards(player, "he"));
      }
      return player.hasCard((card) => card.hasGaintag("dcmiyun_tag"), "h") && game.hasPlayer((current) => current != player);
    },
    forced: true,
    direct: true,
    group: "dcmiyun_lose",
    async content(event, trigger, player) {
      var _a, _b, _c;
      switch (event.triggername) {
        case "roundStart": {
          const result = await player.chooseTarget("\u5BC6\u8FD0\uFF1A\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\uFF0C\u79F0\u4E3A\u201C\u5B89\u201D", true, (card, player2, target) => {
            return target != player2 && target.countGainableCards(player2, "he");
          }).set("ai", (target) => {
            return get.effect(target, { name: "shunshou_copy2" }, _status.event.player, _status.event.player);
          }).forResult();
          if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
            const target = result.targets[0];
            player.logSkill("dcmiyun", target);
            const next = player.gainPlayerCard(target, true, "visibleMove");
            next.gaintag.add("dcmiyun_tag");
            await next;
          }
          break;
        }
        case "roundEnd": {
          const result2 = await player.chooseCardTarget({
            prompt: "\u5BC6\u8FD0\uFF1A\u5C06\u5305\u62EC\u201C\u5B89\u201D\u5728\u5185\u7684\u4EFB\u610F\u5F20\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272",
            forced: true,
            filterTarget: lib.filter.notMe,
            selectCard: [1, Infinity],
            filterOk() {
              for (var card of ui.selected.cards) {
                if (card.hasGaintag("dcmiyun_tag")) {
                  return true;
                }
              }
              return false;
            },
            goon: game.hasPlayer((current) => player != current && get.attitude(player, current) > 0),
            allowChooseAll: true,
            ai1(card) {
              if (get.itemtype(card) != "card") {
                return 0;
              }
              if (card.hasGaintag("dcmiyun_tag")) {
                return 100;
              }
              if (_status.event.goon) {
                return 8 - get.value(card);
              }
              return -get.value(card);
            },
            ai2(target) {
              return get.attitude(_status.event.player, target);
            }
          }).forResult();
          if ((result2 == null ? void 0 : result2.bool) && ((_b = result2.cards) == null ? void 0 : _b.length) && ((_c = result2.targets) == null ? void 0 : _c.length)) {
            const {
              targets: [target],
              cards
            } = result2;
            player.logSkill("dcmiyun", target);
            await player.give(cards, target);
            await player.drawTo(player.maxHp);
          }
          break;
        }
      }
    },
    mod: {
      aiValue(player, card, num) {
        if (get.itemtype(card) == "card" && card.hasGaintag("dcmiyun_tag")) {
          return Math.abs(num) * 10;
        }
      },
      aiUseful() {
        return lib.skill.dcmiyun.mod.aiValue.apply(this, arguments);
      },
      aiOrder(player, card, num) {
        if (get.itemtype(card) == "card" && card.hasGaintag("dcmiyun_tag")) {
          return 0;
        }
      }
    },
    subSkill: {
      lose: {
        audio: "dcmiyun",
        trigger: {
          player: "loseAfter",
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        forced: true,
        filter(event, player) {
          if (event.getParent().name == "dcmiyun") {
            return false;
          }
          var evt = event.getl(player);
          if (!evt || !evt.cards2 || !evt.cards2.length) {
            return false;
          }
          if (event.name == "lose") {
            for (var i in event.gaintag_map) {
              if (event.gaintag_map[i].includes("dcmiyun_tag")) {
                return true;
              }
            }
            return false;
          }
          return player.hasHistory("lose", (evt2) => {
            if (event != evt2.getParent()) {
              return false;
            }
            for (var i2 in evt2.gaintag_map) {
              if (evt2.gaintag_map[i2].includes("dcmiyun_tag")) {
                return true;
              }
            }
            return false;
          });
        },
        async content(event, trigger, player) {
          player.loseHp();
        }
      }
    }
  },
  dcdanying: {
    audio: 2,
    mod: {
      aiOrder(player, card, num) {
        if (num <= 0 || card.name !== "sha" && card.name !== "shan" || !player.hasCard((i) => i.hasGaintag("dcmiyun_tag"), "h")) {
          return;
        }
        return Math.max(0.12, num / 25);
      }
    },
    locked: false,
    enable: ["chooseToUse", "chooseToRespond"],
    usable: 1,
    hiddenCard(player, name) {
      if (!_status.connectMode && !player.hasCard((card) => card.hasGaintag("dcmiyun_tag"), "h")) {
        return false;
      }
      return name == "sha" || name == "shan";
    },
    filter(event, player) {
      if (event.type == "wuxie" || !player.hasCard((card) => card.hasGaintag("dcmiyun_tag"), "h")) {
        return false;
      }
      for (var name of ["sha", "shan"]) {
        if (event.filterCard({ name, isCard: true }, player, event)) {
          return true;
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        var vcards = [];
        for (var name of ["sha", "shan"]) {
          var card = { name, isCard: true };
          if (event.filterCard(card, player, event)) {
            vcards.push(["\u57FA\u672C", "", name]);
          }
        }
        var dialog = ui.create.dialog("\u80C6\u8FCE", [vcards, "vcard"], "hidden");
        dialog.direct = true;
        return dialog;
      },
      backup(links, player) {
        return {
          filterCard: () => false,
          selectCard: -1,
          viewAs: {
            name: links[0][2],
            isCard: true
          },
          popname: true,
          async precontent(event, trigger, player2) {
            player2.logSkill("dcdanying");
            player2.showCards(
              player2.getCards("h", (card) => card.hasGaintag("dcmiyun_tag")),
              get.translation(player2) + "\u7684\u201C\u5B89\u201D"
            );
            player2.addTempSkill("dcdanying_discard");
          }
        };
      },
      prompt(links, player) {
        return "\u5C55\u793A\u201C\u5B89\u201D\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u3010" + get.translation(links[0][2]) + "\u3011";
      }
    },
    ai: {
      order(item, player) {
        var o1 = get.order({ name: "sha" }), o2 = get.order({ name: "shan" });
        if (player.countCards("h") > 3 || player == _status.currentPhase) {
          return Math.max(o1, o2) + 0.1;
        }
        return Math.min(o1, o2) - 0.1;
      },
      combo: "dcmiyun",
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        if (!player.hasCard((card) => card.hasGaintag("dcmiyun_tag"), "h")) {
          return false;
        }
      },
      result: {
        player: 1
      }
    },
    subSkill: {
      discard: {
        audio: "dcdanying",
        trigger: { target: "useCardToTargeted" },
        charlotte: true,
        forced: true,
        filter(event, player) {
          return player.countDiscardableCards(event.player, "he");
        },
        async content(event, trigger, player) {
          trigger.player.discardPlayerCard(player, "he", true);
          player.removeSkill("dcdanying_discard");
        },
        ai: {
          effect: {
            target_use(card, player, target) {
              if (_status._dcdanying_aiChecking) {
                return;
              }
              _status._dcdanying_aiChecking = true;
              let eff = get.effect(target, { name: "guohe_copy2" }, player, player);
              delete _status._dcdanying_aiChecking;
              return [1, get.sgn(eff)];
            }
          }
        }
      }
    }
  },
  //蔡阳
  dcxunji: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target != player && !player.getStorage("dcxunji_effect").includes(target);
    },
    async content(event, trigger, player) {
      const { target } = event;
      player.markAuto("dcxunji_effect", [target]);
      player.addTempSkill("dcxunji_effect", { player: "die" });
      target.addTempSkill("dcxunji_mark", { player: "phaseEnd" });
    },
    ai: {
      order: 1,
      result: {
        player(player, target) {
          if (player.hp < 2) {
            return 0;
          }
          return get.effect(target, { name: "juedou" }, player, player);
        }
      }
    },
    subSkill: {
      mark: {
        mark: true,
        marktext: "\u5AC9",
        intro: { content: "\u4F60\u5DF2\u7ECF\u88AB\u76EF\u4E0A\u4E86\uFF01" }
      },
      effect: {
        audio: "dcxunji",
        charlotte: true,
        trigger: { global: "phaseJieshuBegin" },
        forced: true,
        popup: false,
        onremove: true,
        filter(event, player) {
          return player.getStorage("dcxunji_effect").includes(event.player);
        },
        async content(event, trigger, player) {
          const target = trigger.player;
          if (target.getHistory("useCard", (evt) => get.color(evt.card) == "black").length > 0 && player.canUse("juedou", target)) {
            await player.useCard({ name: "juedou", isCard: true }, target, event.name);
          }
          player.unmarkAuto(event.name, [target]);
          if (!player.getStorage(event.name).length) {
            player.removeSkill(event.name);
          }
        },
        group: "dcxunji_loseHp"
      },
      loseHp: {
        trigger: { source: "damageSource" },
        forced: true,
        popup: false,
        filter(event, player) {
          return event.card && event.card.name == "juedou" && event.getParent().skill == "dcxunji_effect" && event.player.isIn();
        },
        async content(event, trigger, player) {
          trigger.player.line(player);
          player.damage(trigger.num, trigger.player);
        }
      }
    }
  },
  dcjiaofeng: {
    audio: 2,
    trigger: { source: "damageBegin1" },
    forced: true,
    usable: 1,
    filter(event, player) {
      return player.isDamaged() && !player.getHistory("sourceDamage").length;
    },
    async content(event, trigger, player) {
      var num = player.getDamagedHp();
      if (num > 0) {
        player.draw();
      }
      if (num > 1) {
        trigger.num++;
      }
      if (num > 2) {
        player.recover();
      }
    }
  },
  //夏侯杰
  liedan: {
    audio: 2,
    trigger: { global: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      return player != event.player || player.countMark("liedan") > 4;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      if (player == trigger.player) {
        player.die();
        return;
      }
      var num = 0;
      if (player.hp > trigger.player.hp) {
        num++;
      }
      if (player.countCards("h") > trigger.player.countCards("h")) {
        num++;
      }
      if (player.countCards("e") > trigger.player.countCards("e")) {
        num++;
      }
      if (num) {
        player.draw(num);
        if (num == 3 && player.maxHp < 8) {
          player.gainMaxHp();
        }
      } else {
        player.addMark("liedan", 1);
        player.loseHp();
      }
    },
    intro: { content: "mark" },
    ai: {
      halfneg: true
    }
  },
  zhuangdan: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    forced: true,
    filter(event, player) {
      return player != event.player && player.isMaxHandcard(true);
    },
    async content(event, trigger, player) {
      player.addTempSkill("zhuangdan_mark", { player: "phaseEnd" });
      player.tempBanSkill("liedan", { player: "phaseEnd" });
    },
    ai: { combo: "liedan" },
    subSkill: {
      mark: {
        charlotte: true,
        mark: true,
        marktext: "\u80C6",
        intro: { content: "\u6211\u8D85\u52C7\u7684" }
      }
    }
  },
  //乌巢酒仙
  recangchu: {
    audio: 2,
    trigger: { global: "phaseBefore", player: "enterGame" },
    marktext: "\u7CAE",
    forced: true,
    filter(event, player) {
      if (event.name == "phase" && game.phaseNumber != 0) {
        return false;
      }
      return player.countMark("recangchu") < game.countPlayer();
    },
    async content(event, trigger, player) {
      player.addMark("recangchu", Math.min(3, game.countPlayer() - player.countMark("recangchu")));
    },
    ai: {
      notemp: true
    },
    intro: { content: "mark", name: "\u7CAE" },
    mod: {
      maxHandcard(player, num) {
        return num + player.countMark("recangchu");
      }
    },
    group: ["recangchu2", "recangchu3"]
  },
  recangchu2: {
    audio: "recangchu",
    trigger: {
      player: "gainAfter",
      global: "loseAsyncAfter"
    },
    forced: true,
    usable: 1,
    sourceSkill: "recangchu",
    filter(event, player) {
      return player != _status.currentPhase && player.countMark("recangchu") < game.countPlayer() && event.getg(player).length > 0;
    },
    async content(event, trigger, player) {
      player.addMark("recangchu", 1);
    }
  },
  recangchu3: {
    audio: "recangchu",
    trigger: { global: "die" },
    forced: true,
    sourceSkill: "recangchu",
    filter(event, player) {
      return player.countMark("recangchu") > game.countPlayer();
    },
    async content(event, trigger, player) {
      player.removeMark("recangchu", player.countMark("recangchu") - game.countPlayer());
    }
  },
  reliangying: {
    audio: 2,
    trigger: { player: "phaseDiscardBegin" },
    filter(event, player) {
      return player.hasMark("recangchu");
    },
    direct: true,
    async content(event, trigger, player) {
      const draws = Array.from({ length: player.countMark("recangchu") }).map((_, i) => get.cnNumber(i + 1) + "\u5F20");
      const { control } = await player.chooseControl(draws, "cancel2").set("prompt", get.prompt("reliangying")).set("prompt2", "\u6478\u81F3\u591A" + get.cnNumber(player.countMark("recangchu")) + "\u5F20\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9\u7B49\u91CF\u7684\u89D2\u8272\u5404\u4E00\u5F20\u724C").set("ai", () => {
        const player2 = get.event().player;
        const num = Math.min(
          player2.countMark("recangchu"),
          game.countPlayer((current) => get.attitude(player2, current) > 0)
        );
        if (num > 0) {
          return get.cnNumber(num) + "\u5F20";
        }
        return "cancel2";
      }).forResult();
      if (control != "cancel2") {
        player.logSkill("reliangying");
        const num = draws.indexOf(control) + 1, max = Math.min(num, player.countCards("he"), game.countPlayer());
        await player.draw(num);
        let list = [];
        if (_status.connectMode) {
          game.broadcastAll(() => _status.noclearcountdown = true);
        }
        while (max - list.length > 0) {
          const { bool, cards, targets } = await player.chooseCardTarget({
            prompt: "\u7CAE\u8425\uFF1A\u5C06" + get.cnNumber(max - 1) + "\u81F3" + get.cnNumber(max) + "\u5F20\u724C\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272",
            position: "he",
            animate: false,
            filterCard(card, player2) {
              return !get.event().list.some((list2) => list2[1] == card);
            },
            filterTarget(card, player2, target) {
              return target != player2 && !get.event().list.some((list2) => list2[0] == target);
            },
            ai1(card) {
              if (card.name == "shan") {
                return 1;
              }
              return Math.random();
            },
            ai2(target) {
              return get.attitude(get.event().player, target);
            }
          }).set("list", list).set("forced", max - list.length > 1).forResult();
          if (bool) {
            list.push([targets[0], cards[0]]);
            player.addGaintag(cards, "olsujian_given");
          } else {
            break;
          }
        }
        if (_status.connectMode) {
          game.broadcastAll(() => {
            delete _status.noclearcountdown;
            game.stopCountChoose();
          });
        }
        if (list.length) {
          await game.loseAsync({
            gain_list: list,
            player,
            cards: list.slice().flatMap((list2) => list2[1]),
            giver: player,
            animate: "giveAuto"
          }).setContent("gaincardMultiple");
        }
      }
    },
    ai: {
      combo: "recangchu"
    }
  },
  reshishou: {
    audio: 2,
    trigger: { player: ["useCard", "damageEnd"] },
    forced: true,
    filter(event, player) {
      if (!player.countMark("recangchu")) {
        return false;
      }
      return event.name == "damage" ? event.hasNature("fire") : event.card && event.card.name == "jiu";
    },
    async content(event, trigger, player) {
      player.removeMark("recangchu", Math.min(player.countMark("recangchu"), trigger.num || 1));
    },
    ai: {
      combo: "recangchu",
      neg: true
    },
    group: "reshishou2"
  },
  reshishou2: {
    audio: "reshishou",
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    sourceSkill: "reshishou",
    filter(event, player) {
      return !player.countMark("recangchu");
    },
    async content(event, trigger, player) {
      player.loseHp();
    }
  },
  //曹性
  cxliushi: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.countCards("he", { suit: "heart" }) > 0;
    },
    filterCard: { suit: "heart" },
    position: "he",
    filterTarget(card, player, target) {
      return player.canUse("sha", target, false);
    },
    check(card) {
      var player = _status.event.player;
      var next = player.getNext();
      var att = get.attitude(player, next);
      if (att > 0) {
        var js = next.getCards("j");
        if (js.length) {
          return get.judge(js[0]) + 10 - get.value(card);
        }
        return 9 - get.value(card);
      }
      return 6 - get.value(card);
    },
    discard: false,
    prepare: "throw",
    loseTo: "cardPile",
    visible: true,
    insert: true,
    async content(event, trigger, player) {
      const { cards, targets } = event;
      game.log(player, "\u5C06", cards, "\u7F6E\u4E8E\u724C\u5806\u9876");
      await player.useCard({ name: "sha", isCard: true, storage: { cxliushi: true } }, false, targets);
    },
    group: "cxliushi_damage",
    subSkill: {
      damage: {
        trigger: { source: "damageSource" },
        forced: true,
        popup: false,
        filter(event, player) {
          var _a, _b;
          return ((_b = (_a = event.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.cxliushi) == true && event.player.isIn() && event.getParent(3).name == "cxliushi";
        },
        async content(event, trigger, player) {
          trigger.player.addMark("cxliushi2", 1);
          trigger.player.addSkill("cxliushi2");
        }
      }
    },
    ai: {
      order() {
        return get.order({ name: "sha" }) - 0.4;
      },
      result: {
        target(player, target) {
          var eff = get.effect(target, { name: "sha" }, player, target);
          var damageEff = get.damageEffect(target, player, player);
          if (eff > 0) {
            return damageEff > 0 ? 0 : eff;
          }
          if (target.hasSkill("bagua_skill") || target.hasSkill("rw_bagua_skill") || target.hasSkill("bazhen")) {
            return 0;
          }
          return eff;
        }
      }
    }
  },
  cxliushi2: {
    mod: {
      maxHandcard(player, num) {
        return num - player.countMark("cxliushi2");
      }
    },
    onremove: true,
    charlotte: true,
    intro: {
      name2: "\u6D41",
      content: "\u624B\u724C\u4E0A\u9650-#"
    }
  },
  zhanwan: {
    audio: 2,
    trigger: { global: "phaseDiscardEnd" },
    forced: true,
    filter(event, player) {
      return event.player.hasSkill("cxliushi2") && event.player.getHistory("lose", function(evt) {
        if (evt.type == "discard" && evt.getParent("phaseDiscard") == event) {
          return true;
        }
      }).length > 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      trigger.player.removeSkill("cxliushi2");
      let num = 0;
      trigger.player.getHistory("lose", function(evt) {
        if (evt.type == "discard" && evt.getParent("phaseDiscard") == trigger) {
          num += evt.cards2.length;
        }
      });
      await player.draw(num);
    },
    ai: {
      combo: "cxliushi"
    }
  },
  //说出吾名吓汝一跳
  xuxie: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    logTarget(event, player) {
      return game.filterPlayer(function(current) {
        return get.distance(player, current) <= 1;
      }).sortBySeat();
    },
    check(event, player) {
      if (player.isHealthy()) {
        return false;
      }
      var list = game.filterPlayer(function(current) {
        return get.distance(player, current) <= 1;
      });
      var draw = 0;
      var discard = 0;
      var num = 2 / player.getDamagedHp();
      while (list.length) {
        var target = list.shift();
        var att = get.attitude(player, target);
        if (att > 0) {
          draw++;
          if (target.countDiscardableCards(player, "he") > 0) {
            discard--;
          }
        }
        if (att == 0) {
          draw--;
          if (target.countDiscardableCards(player, "he") > 0) {
            discard--;
          }
        }
        if (att < 0) {
          draw--;
          if (target.countDiscardableCards(player, "he") > 0) {
            discard++;
          }
        }
      }
      return draw >= num || discard >= num;
    },
    async content(event, trigger, player) {
      await player.loseMaxHp();
      const targets = game.filterPlayer(function(current) {
        return get.distance(player, current) <= 1;
      }).sortBySeat();
      if (!targets.length) {
        return;
      }
      event.targets = targets;
      const result = await player.chooseControl().set("choiceList", ["\u5F03\u7F6E" + get.translation(targets) + "\u7684\u5404\u4E00\u5F20\u724C", "\u4EE4" + get.translation(targets) + "\u5404\u6478\u4E00\u5F20\u724C"]).set("ai", function() {
        let player2 = _status.event.player;
        let list = _status.event.getParent().targets.slice(0);
        let draw = 0;
        let discard = 0;
        while (list.length) {
          let target = list.shift();
          let att = get.attitude(player2, target);
          if (att > 0) {
            draw++;
            if (target.countDiscardableCards(player2, "he") > 0) {
              discard--;
            }
          }
          if (att < 0) {
            draw--;
            if (target.countDiscardableCards(player2, "he") > 0) {
              discard++;
            }
          }
        }
        if (draw > discard) {
          return 1;
        }
        return 0;
      }).forResult();
      if (result.index == 1) {
        await game.asyncDraw(targets);
        await game.delay();
        return;
      }
      while (targets.length) {
        const target = targets.shift();
        if (target.countDiscardableCards(player, "he") > 0) {
          await player.discardPlayerCard(target, "he", true);
        }
      }
    },
    group: "xuxie_add",
    subSkill: {
      add: {
        audio: "xuxie",
        trigger: { player: "phaseUseEnd" },
        forced: true,
        locked: false,
        filter(event, player) {
          return game.hasPlayer(function(current) {
            return current.maxHp > player.maxHp;
          });
        },
        async content(event, trigger, player) {
          player.gainMaxHp();
          player.chooseDrawRecover(2, true);
        }
      }
    }
  },
  // 夏侯恩
  chijian: {
    audio: 2,
    init(player, skill) {
      player.addExtraEquip(skill, "qinggang", true, (player2) => player2.hasEmptySlot(1) && lib.card.qinggang);
    },
    onremove(player, skill) {
      player.removeExtraEquip(skill);
    },
    mod: {
      cardUsable(card, player, num) {
        if (card.name === "sha" && player.isPhaseUsing()) return num + 1;
      }
    },
    group: "chijian_qinggang",
    subSkill: {
      qinggang: {
        mod: {
          attackRangeBase(player) {
            const num = lib.card.qinggang.distance.attackFrom;
            if (typeof num != "number" || !player.hasEmptySlot(1)) {
              return;
            }
            return Math.max(player.getEquipRange(player.getCards("e")), 1 - num);
          }
        },
        audio: "chijian",
        inherit: "qinggang_skill",
        filter(event, player) {
          if (!player.hasEmptySlot(1)) return false;
          return event.card.name == "sha";
        }
      }
    }
  },
  shiwu: {
    audio: 2,
    trigger: { global: "phaseBegin" },
    filter(event, player) {
      if (event.player === player) return false;
      const juedou = new lib.element.VCard({ name: "juedou", isCard: true });
      return player.canUse(juedou, event.player);
    },
    prompt2(event, player) {
      return `\u89C6\u4E3A\u5BF9${get.translation(event.player)}\u4F7F\u7528\u3010\u51B3\u6597\u3011\uFF0C\u5931\u8D25\u5219\u672C\u56DE\u5408\u62A2\u8D70\u4F60\u7684\u5251`;
    },
    check(event, player) {
      const juedou = new lib.element.VCard({ name: "juedou", isCard: true });
      const target = event.player;
      const shas = target.mayHaveSha(player, "respond", null, "count") - player.mayHaveSha(player, "respond", null, "count");
      return get.effect(target, juedou, player, player) > 0 && get.attitude(player, target) <= 0 && shas <= 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const target = trigger.player;
      const next = player.useCard({
        card: new lib.element.VCard({ name: "juedou", isCard: true }),
        targets: [target]
      });
      await next;
      if (player.hasHistory("sourceDamage", (evt) => evt.getParent(2) == next && evt.player === target)) {
        const card = get.cardPile((card2) => get.is.damageCard(card2), "bottom");
        if (card) await player.gain(card, "draw");
      }
      if (target.hasHistory("sourceDamage", (evt) => evt.getParent(2) == next && evt.player === player)) {
        await target.addTempSkills("chijian", { player: "phaseEnd" });
        await player.removeSkills("chijian");
        target.when({ player: "phaseEnd" }).step(async () => {
          await player.addSkills("chijian");
        });
      }
    },
    group: "shiwu_lose",
    derivation: "chijian",
    subSkill: {
      lose: {
        audio: "shiwu",
        trigger: { player: "dieAfter" },
        filter(event, player) {
          var _a;
          return (_a = event.source) == null ? void 0 : _a.isIn();
        },
        forced: true,
        locked: false,
        forceDie: true,
        async content(event, trigger, player) {
          await trigger.source.addSkills("chijian");
        }
      }
    }
  },
  //新潘凤
  xinkuangfu: {
    enable: "phaseUse",
    usable: 1,
    audio: 2,
    delay: false,
    filterTarget(card, player, target) {
      if (player == target) {
        return player.countCards("e", function(card2) {
          return lib.filter.cardDiscardable(card2, player);
        }) > 0;
      }
      return target.countDiscardableCards(player, "e") > 0;
    },
    filter(event, player) {
      return game.hasPlayer(function(current) {
        return current.countCards("e") > 0;
      });
    },
    useShaValue(player) {
      let cache = _status.event.getTempCache("xinkuangfu", "useShaValue");
      if (cache) {
        return cache;
      }
      let eff = -Infinity, odds = 0, tar = null;
      game.countPlayer((cur) => {
        if (!player.canUse("sha", cur, false)) {
          return;
        }
        let eff2 = get.effect(cur, { name: "sha" }, player, player);
        if (eff2 < eff) {
          return;
        }
        let directHit = 1 - cur.mayHaveShan(player, "use", true, "odds");
        if (get.attitude(player, cur) > 0) {
          directHit = 1;
        } else {
          eff2 *= directHit;
        }
        if (eff2 <= eff) {
          return;
        }
        tar = cur;
        eff = eff2;
        odds = directHit;
      });
      _status.event.putTempCache("xinkuangfu", "useShaValue", {
        tar,
        eff,
        odds
      });
      return { tar, eff, odds };
    },
    async content(event, trigger, player) {
      const target = event.target;
      if (player == target) {
        await player.chooseToDiscard("e", true);
      } else {
        await player.discardPlayerCard(target, "e", true);
      }
      await player.chooseUseTarget("sha", true, false, "nodistance");
      const bool = game.hasPlayer2((current) => {
        return current.getHistory("damage", (evt) => evt.getParent("xinkuangfu") == event).length > 0;
      });
      if (player == target && bool) {
        await player.draw(2);
      } else if (player != target && !bool) {
        await player.chooseToDiscard("h", 2, true);
      }
    },
    ai: {
      order() {
        return get.order({ name: "sha" }) - 0.3;
      },
      result: {
        player(player, target) {
          let cache = lib.skill.xinkuangfu.useShaValue(player), eff = cache.eff / 10;
          if (player === target) {
            return 2 * cache.odds + eff;
          }
          return Math.min(2, player.countCards("h")) * (cache.odds - 1) + eff;
        },
        target(player, target) {
          let att = get.attitude(player, target), max = 0, min = 1;
          target.countCards("e", function(card) {
            var val = get.value(card, target);
            if (val > max) {
              max = val;
            }
            if (val < min) {
              min = val;
            }
          });
          if (att <= 0) {
            if (target.hasSkillTag("noe")) {
              return 2 - max / 3;
            }
            if (min <= 0) {
              return 1;
            }
            return -max / 3;
          }
          if (target.hasSkillTag("noe")) {
            return 2 - min / 4;
          }
          if (min <= 0) {
            return 1;
          }
          if (player === target) {
            let cache = lib.skill.xinkuangfu.useShaValue(player);
            return cache.eff / 10 - 1;
          }
          return 0;
        }
      }
    }
  }
};
var skill_default = skills;
export {
  skill_default as default
};
