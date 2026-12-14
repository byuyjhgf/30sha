import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //青史刘璿
  hssifen: {
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target.hasCard((cardx) => target.hasUseTarget(get.autoViewAs({ name: "juedou" }, [cardx]), false, false), "hs") && target !== player;
    },
    async content(event, trigger, player) {
      const { target } = event;
      if (!target.hasCard((cardx) => target.hasUseTarget(get.autoViewAs({ name: "juedou" }, [cardx]), false, false), "hs")) {
        return;
      }
      const next = target.chooseToUse({ forced: true });
      next.set("openskilldialog", `\u4FDF\u594B\uFF1A\u5C06\u4EFB\u610F\u5F20\u624B\u724C\u5F53\u4F5C\u3010\u51B3\u6597\u3011\u4F7F\u7528`);
      next.set("norestore", true);
      next.set("_backupevent", "hssifen_backup");
      next.set("custom", {
        add: {},
        replace: { window() {
        } }
      });
      next.backup("hssifen_backup");
      next.set("targetRequired", true);
      next.set("complexSelect", true);
      next.set("addCount", false);
      const result = await next.forResult();
      await player.draw(2);
      player.addTempSkill("hssifen_viewAs", ["phaseChange", "phaseAfter", "phaseBeforeStart"]);
      player.storage.hssifen_viewAs[target.playerid] = result.cards.length;
    },
    ai: {
      order: 7,
      result: {
        target(player, target) {
          const juedou = new lib.element.VCard({ name: "juedou", isCard: true });
          return target.getUseValue(juedou) * Math.sqrt(target.countCards("h"));
        }
      }
    },
    subSkill: {
      backup: {
        filterCard(card, player) {
          return get.itemtype(card) === "card";
        },
        position: "hs",
        viewAs: {
          name: "juedou"
        },
        selectCard: [1, Infinity],
        ai1(card) {
          if (ui.selected.cards.length) {
            return 0;
          }
          return 5 - get.value(card);
        },
        log: false
      },
      viewAs: {
        init(player, skill) {
          player.storage[skill] = {};
        },
        onremove: true,
        charlotte: true,
        enable: "phaseUse",
        viewAsFilter(player) {
          return player.countCards("hes", lib.skill.hssifen_viewAs.filterCard) > 0;
        },
        filterCard: {
          color: "red"
        },
        complexCard: true,
        selectCard() {
          var _a, _b;
          const map = (_a = get.player()) == null ? void 0 : _a.storage.hssifen_viewAs;
          if (map && ((_b = Object.keys(map)) == null ? void 0 : _b.length)) {
            const maxCard = Object.keys(map).maxBy((i) => map[i]);
            const minCard = Object.keys(map).minBy((i) => map[i]);
            if (maxCard && minCard) {
              return [map[minCard], map[maxCard]];
            }
          }
          return [1, Infinity];
        },
        prompt() {
          var _a;
          let str = "\u5C06\u6307\u5B9A\u5F20\u7EA2\u8272\u724C\u5F53\u51B3\u6597\u5BF9\u3010\u4FDF\u594B\u3011\u76EE\u6807\u4F7F\u7528";
          const map = (_a = get.player()) == null ? void 0 : _a.storage.hssifen_viewAs;
          if (map) {
            let list = [];
            for (const id in map) {
              const target = game.findPlayer((current) => current.playerid === id);
              if (target) {
                list.push(`${get.translation(target)}\uFF1A${map[id]}`);
              }
            }
            if (list.length) {
              str += `<br><span class="text" style="font-family: yuanli">${list.join(" ")}</span>`;
            }
          }
          return str;
        },
        filterTarget(card, player, target) {
          const ids = Object.keys(player.storage.hssifen_viewAs);
          if (!ids.includes(target.playerid)) {
            return false;
          }
          if (ui.selected.cards.length !== player.storage.hssifen_viewAs[target.playerid]) {
            return false;
          }
          return lib.filter.targetEnabled.apply(this, arguments);
        },
        viewAs: {
          name: "juedou"
        },
        position: "hes",
        check(card) {
          return 6 - get.value(card);
        }
      }
    }
  },
  hsfunan: {
    zhuSkill: true,
    enable: ["chooseToUse", "chooseToRespond"],
    filter(event, player) {
      if (player.hasSkill("hsfunan_used") || !player.hasZhuSkill("hsfunan") || !game.hasPlayer((current) => current !== player && current.group === "shu")) {
        return false;
      }
      return !event.hsfunan;
    },
    viewAs: { name: "sha" },
    filterCard: () => false,
    selectCard: -1,
    group: ["hsfunan_2"],
    derivation: "rejijiang",
    ai: {
      order(item, player) {
        const order = get.order({ name: "sha" });
        _status.debugger = _status.event;
        if (order <= 0) {
          return order;
        }
        const losehp = get.effect(player, { name: "losehp" }, player, player);
        if (losehp > 0) {
          return order + 0.3;
        }
        if (player.hp <= 1) {
          return 0;
        }
        const draw = 2 * get.effect(player, { name: "draw" }, player, player);
        if (losehp + draw > 0) {
          return order + 0.1;
        }
        const eff = player.getUseValue({ name: "sha" }, null, true);
        if (eff <= 0) {
          return 0;
        }
        const maySha = Math.max(
          ...game.filterPlayer((current) => {
            return player !== current && current.group === "shu" && get.attitude(player, current) > 0;
          }).map((current) => {
            var _a;
            return current.mayHaveSha(player, ((_a = _status.event) == null ? void 0 : _a.name) === "chooseToUse" ? "use" : "respond", null, "count");
          })
        );
        if (maySha < 1 && (1 - maySha) * losehp + draw < 0) {
          return 0;
        }
        return order + 0.3;
      },
      respondSha: true,
      skillTagFilter(player) {
        if (!player.hasZhuSkill("hsfunan") || !game.hasPlayer((current) => current !== player && current.group === "shu")) {
          return false;
        }
      }
    },
    subSkill: {
      2: {
        trigger: { player: ["useCardBegin", "respondBegin"] },
        filter(event, player) {
          return event.skill === "hsfunan";
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          player.addTempSkill("hsfunan_used");
          const targets = game.filterPlayer((target) => target !== player && target.group === "shu");
          if (!targets.length) {
            return;
          }
          player.logSkill("rejijiang", targets);
          trigger.getParent().set("hsfunan", true);
          let responded = false;
          for (const target of targets.sortBySeat()) {
            const next = target.chooseToRespond({
              prompt: `\u662F\u5426\u66FF${get.translation(player)}\u6253\u51FA\u4E00\u5F20\u6740\uFF1F`,
              card: { name: "sha" },
              ai: () => {
                const event2 = _status.event;
                return get.attitude(event2.player, event2.source) - 2;
              }
            });
            next.set("source", player);
            next.set("hsfunan", true);
            next.set("skillwarn", `\u66FF${get.translation(player)}\u6253\u51FA\u4E00\u5F20\u6740`);
            next.noOrdering = true;
            next.autochoose = lib.filter.autoRespondSha;
            const result = await next.forResult();
            if (result.bool) {
              trigger.card = result.card;
              trigger.cards = result.cards;
              trigger.throw = false;
              if (typeof target.ai.shown === "number" && target.ai.shown < 0.95) {
                target.ai.shown += 0.3;
                if (target.ai.shown > 0.95) {
                  target.ai.shown = 0.95;
                }
              }
              responded = true;
              break;
            }
          }
          if (!responded) {
            await player.loseHp();
            await player.draw(2);
            trigger.cancel();
            trigger.getParent().goto(0);
          }
        }
      },
      used: {
        charlotte: true
      }
    }
  },
  //青史曹奂
  hsjunwei: {
    enable: "chooseToUse",
    usable: 1,
    filterCard(card) {
      if (!ui.selected.cards.length) {
        return true;
      }
      return get.color(card) === get.color(ui.selected.cards[0]);
    },
    viewAsFilter(player) {
      return player.countCards("hes") > 1;
    },
    viewAs: {
      name: "wuxie",
      storage: {
        hsjunwei: true
      }
    },
    selectCard: 2,
    position: "hes",
    prompt: "\u5C06\u4E24\u5F20\u989C\u8272\u76F8\u540C\u7684\u724C\u5F53\u65E0\u61C8\u53EF\u51FB\u4F7F\u7528",
    check(card) {
      return 8 - get.value(card);
    },
    group: ["hsjunwei_effect"],
    subSkill: {
      effect: {
        trigger: { player: "useCardToEnd" },
        filter(event, player) {
          var _a, _b, _c;
          if (event.card.name !== "wuxie" || !((_b = (_a = event.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.hsjunwei) || event.getParent()._neutralized) {
            return false;
          }
          const card = (_c = event.getParent().respondTo) == null ? void 0 : _c[1];
          const evt = event.getParent(6);
          if (!card) {
            return false;
          }
          const info = get.info(card);
          const bool1 = evt.targets && info.allowMultiple !== false && !info.multitarget;
          const bool2 = game.hasPlayer((target) => {
            var _a2;
            return !((_a2 = evt.targets) == null ? void 0 : _a2.includes(target)) && lib.filter.targetEnabled2(card, evt.player, target);
          });
          event.set("respondToEvent", evt);
          return bool1 && bool2;
        },
        async cost(event, trigger, player) {
          const evt = trigger.respondToEvent;
          const targets = evt.targets;
          const source = evt.player;
          const card = evt.card;
          event.result = await player.chooseTarget({
            prompt: `###${get.prompt("hsjunwei")}###\u4EE4\u81F3\u591A\u4E24\u540D\u89D2\u8272\u4E5F\u6210\u4E3A${get.translation(card)}\u7684\u76EE\u6807`,
            selectTarget: [1, 2],
            filterTarget: (card2, player2, target) => !get.event().targets.includes(target) && lib.filter.targetEnabled2(get.event().card, get.event().sourcex, target),
            ai: (target) => get.effect(target, get.event().card, get.event().sourcex, get.player())
          }).set("targets", targets).set("sourcex", source).set("card", card).forResult();
        },
        async content(event, trigger, player) {
          const evt = trigger.respondToEvent;
          const targets = event.targets.sortBySeat(evt.player);
          evt.targets.addArray(targets);
          game.log(targets, "\u4E5F\u6210\u4E3A", evt.card, "\u7684\u76EE\u6807");
        }
      }
    }
  },
  hsmoran: {
    trigger: { player: "damageEnd" },
    forced: true,
    filter(event, player) {
      return event.num > 0;
    },
    async content(event, trigger, player) {
      const list = [1, 2, 3];
      const result = await player.chooseControl({
        controls: list,
        prompt: "\u9ED8\u7136\uFF1A\u4F60\u9009\u62E9\u4E8E\u4E00\u81F3\u4E09\u4E2A\u56DE\u5408\u7ED3\u675F\u540E\uFF08\u5305\u542B\u6B64\u56DE\u5408\uFF09\u6478\u4E24\u500D\u6240\u9009\u56DE\u5408\u6570\u91CF\u7684\u724C\uFF0C\u5728\u6B64\u671F\u95F4\u4E2D\u4F60\u7684\u6240\u6709\u6280\u80FD\u5931\u6548\u3002",
        ai: () => get.rand(0, 2)
      }).forResult();
      if (result == null ? void 0 : result.control) {
        const skill = `${event.name}_draw`;
        const num = result.control;
        player.addMark(skill, num, false);
        player.storage[`${skill}_num`] = num * 2;
        player.addSkill(skill);
        player.addTempSkill("baiban", { player: "dieAfter" });
      }
    },
    subSkill: {
      draw: {
        onremove(player, skill) {
          delete player.storage[skill];
          delete player.storage[`${skill}_num`];
          player.removeSkill("baiban");
        },
        trigger: { global: "phaseEnd" },
        charlotte: true,
        direct: true,
        filter(event, player) {
          return player.hasMark("hsmoran_draw");
        },
        async content(event, trigger, player) {
          player.removeMark(event.name, 1, false);
          if (!player.hasMark(event.name)) {
            const num = player.storage[`${event.name}_num`];
            player.logSkill("hsmoran");
            player.removeSkill(event.name);
            player.draw(num);
          }
        },
        mark: true,
        intro: {
          content(storage, player, skill) {
            return `${storage}\u4E2A\u56DE\u5408\u7ED3\u675F\u540E\u4F60\u6478${player.storage[`${skill}_num`]}\u5F20\u724C`;
          }
        }
      }
    }
  },
  //青史刘协
  hsjixu: {
    enable: "phaseUse",
    filterTarget(card, player, target) {
      const storage = player.getStorage("hsjixu_used");
      const selected = ui.selected.targets;
      if (!selected.length) {
        return true;
      }
      const targets = selected.concat([target]).sortBySeat();
      return !storage.some((targetsx) => targetsx.sortBySeat().every((targetx, index) => targetx === targets[index]));
    },
    selectTarget: 2,
    multiline: true,
    multitarget: true,
    complexTarget: true,
    async content(event, trigger, player) {
      var _a, _b;
      const targets = event.targets.sortBySeat();
      const num1 = targets.reduce((sum, target) => sum += target.countCards("h"), 0);
      const others = game.filterPlayer().removeArray(targets);
      let goon = true;
      player.addTempSkill(`${event.name}_used`, ["phaseChange", "phaseAfter", "phaseBeforeStart"]);
      player.markAuto(`${event.name}_used`, [[...targets]]);
      if (!others.length) {
        goon = true;
      }
      if (others.length === 1 && others[0].countCards("h") <= num1) {
        goon = false;
      }
      if (others.length > 1) {
        for (let i = 0; i < others.length; i++) {
          for (let j = i + 1; j < others.length; j++) {
            if (others[i].countCards("h") + others[j].countCards("h") <= num1) {
              goon = false;
            }
          }
        }
      }
      if (!goon) {
        player.popup("\u676F\u5177");
        return;
      }
      player.popup("\u6D17\u5177");
      if (_status.connectMode) {
        game.broadcastAll(() => _status.noclearcountdown = true);
      }
      const cards = get.cards(3, true);
      const map = {};
      while (cards.length) {
        const result = await player.chooseButtonTarget({
          createDialog: [`\u6D4E\u6064\uFF1A\u8BF7\u9009\u62E9\u8981\u5206\u914D\u7684\u724C\u548C\u76EE\u6807`, cards],
          forced: true,
          selectButton: [1, 2],
          cardsx: cards,
          targets,
          map,
          filterTarget(card, player2, target) {
            return get.event().targets.includes(target);
          },
          ai1(button) {
            const { player: player2, map: map2 } = get.event();
            return Math.max(
              ...game.filterPlayer().map((target) => {
                return [...ui.selected.cards, button.link, ...map2[target.playerid] || []].reduce((sum, card) => {
                  return get.value(card, target) * get.attitude(player2, target);
                }, 0);
              })
            );
          },
          ai2(target) {
            const player2 = get.player();
            const card = ui.selected.buttons[0].link;
            if (card) {
              return get.value(card, target) * get.attitude(player2, target);
            }
            return 0;
          }
        }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length) && ((_b = result.links) == null ? void 0 : _b.length)) {
          cards.removeArray(result.links);
          const id = result.targets[0].playerid;
          if (!map[id]) {
            map[id] = [];
          }
          map[id].addArray(result.links);
        } else {
          break;
        }
        const nogain = targets.filter((target) => {
          var _a2;
          return !((_a2 = map[target.playerid]) == null ? void 0 : _a2.length);
        });
        if (cards.length === 1 && nogain.length > 0) {
          map[nogain[0].playerid] = [cards.pop()];
        }
      }
      if (_status.connectMode) {
        game.broadcastAll(() => {
          delete _status.noclearcountdown;
          game.stopCountChoose();
        });
      }
      if (Object.keys(map).length) {
        const gain_list = [];
        for (const i in map) {
          const source = (_status.connectMode ? lib.playerOL : game.playerMap)[i];
          player.line(source, "green");
          gain_list.push([source, map[i]]);
          game.log(source, "\u83B7\u5F97\u4E86", map[i]);
        }
        await game.loseAsync({
          gain_list,
          giver: player,
          animate: "gain2"
        }).setContent("gaincardMultiple");
      }
    },
    ai: {
      order: 7,
      result: {
        target: 1
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true,
        intro: {
          content(storage, player, skill) {
            let str = "\u5DF2\u89E6\u53D1\u8FC7\u7684\u7EC4\u5408\uFF1A";
            if (!storage.length) {
              str += "\u65E0";
            } else {
              for (const targets of storage) {
                str += `<br><li>${get.translation(targets)}`;
              }
            }
            return str;
          }
        }
      }
    }
  },
  hsyouchong: {
    enable: "chooseToUse",
    usable: 1,
    filter(event, player) {
      if (event.responded || event.hsyouchong || !game.hasPlayer((target) => target.countCards("h") > player.countCards("h"))) {
        return false;
      }
      const list = get.inpileVCardList((info) => {
        if (info[0] !== "basic") {
          return false;
        }
        return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
      });
      return list.length > 0;
    },
    hiddenCard(player, name) {
      if (get.type(name) === "basic" && lib.inpile.includes(name) && game.hasPlayer((target) => target.countCards("h") > player.countCards("h"))) {
        return true;
      }
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          if (info[0] !== "basic") {
            return false;
          }
          return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
        });
        return ui.create.dialog("\u4F18\u5D07", [list, "vcard"], "hidden");
      },
      filter(button, player) {
        return get.event().getParent().filterCard({ name: button.link[2], nature: button.link[3] }, player, get.event().getParent());
      },
      backup(links, player) {
        return {
          selectCard: -1,
          filterCard: () => false,
          viewAs: {
            name: links[0][2],
            nature: links[0][3]
          },
          log: false,
          async precontent(event, trigger, player2) {
            var _a;
            if (!game.hasPlayer((target) => target.countCards("h") > player2.countCards("h"))) {
              return;
            }
            const skill = "hsyouchong";
            const cards = event.result.cards;
            const card = get.autoViewAs(event.result.card, "unsure");
            const result = await player2.chooseTarget({
              prompt: `\u4F18\u5D07\uFF1A\u4EE4\u4EFB\u610F\u540D\u624B\u724C\u6570\u591A\u4E8E\u4F60\u7684\u89D2\u8272\u9009\u62E9\u662F\u5426\u5C06\u4E09\u5F20\u724C\u5F53\u4F5C${get.translation(card)}\u66FF\u4F60\u4F7F\u7528`,
              selectTarget: [1, Infinity],
              forced: true,
              filterTarget: (card2, player3, target) => target.countCards("h") > player3.countCards("h"),
              ai: () => true
            }).forResult();
            if (!(result == null ? void 0 : result.targets)) {
              return;
            }
            const targets = result.targets.sortBySeat();
            player2.logSkill(skill, targets);
            let goon = false;
            for (const target of targets) {
              const resultx = await target.chooseCard({
                prompt: `\u4F18\u5D07\uFF1A\u662F\u5426\u5C06\u4E09\u5F20\u724C\u5F53\u4F5C${get.translation(card)}\u66FF${get.translation(player2)}\u4F7F\u7528`,
                selectCard: 3,
                ai: (card2) => get.event().att ? 7 - get.value(card2) : 0
              }).set("att", get.attitude(target, player2) > 0).forResult();
              if ((_a = resultx == null ? void 0 : resultx.cards) == null ? void 0 : _a.length) {
                target.popup("\u54CD\u5E94");
                goon = true;
                if (typeof target.ai.shown === "number" && target.ai.shown < 0.95) {
                  target.ai.shown += 0.3;
                  if (target.ai.shown > 0.95) {
                    target.ai.shown = 0.95;
                  }
                }
                event.result.cards = resultx.cards;
              }
            }
            if (!goon) {
              const evt = event.getParent();
              evt.set(skill, true);
              evt.goto(0);
              return;
            }
          }
        };
      },
      prompt(links, player) {
        const name = links[0][2];
        const nature = links[0][3];
        return `\u9009\u62E9${get.translation(nature) || ""}${get.translation(name)}\u7684\u76EE\u6807`;
      }
    }
  },
  //青史孙皓
  hsshezuo: {
    trigger: { player: "phaseZhunbeiBegin" },
    async cost(event, trigger, player) {
      const list = lib.skill[event.skill].effectList.slice();
      const controls = [1, 2, 3].map((num) => `\u9009\u9879${get.cnNumber(num, true)}`);
      const result = await player.chooseControl({
        controls: [...controls, "cancel2"],
        choiceList: list,
        prompt: `###${get.prompt(event.skill)}###\u9009\u62E9\u4E00\u9879\u4EE4\u672C\u56DE\u5408\u4E0B\u6B21\u62FC\u70B9\u7ED3\u675F\u540E\u6CA1\u8D62\u7684\u89D2\u8272\u6267\u884C`,
        ai: () => get.rand(2)
      }).forResult();
      if ((result == null ? void 0 : result.control) !== "cancel2") {
        event.result = {
          bool: true,
          cost_data: result.index
        };
      }
    },
    async content(event, trigger, player) {
      const index = event.cost_data;
      player.addTempSkill(`${event.name}_effect`);
      player.markAuto(`${event.name}_effect`, index);
    },
    effectList: [`\u4F9D\u6B21\u5F03\u7F6E\u4E24\u5F20\u724C\uFF0C\u4E0D\u8DB3\u5219\u5931\u53BB\u7B49\u91CF\u4F53\u529B\uFF1B`, `\u6A2A\u7F6E\u5E76\u53D7\u52301\u70B9\u706B\u7130\u4F24\u5BB3`, `\u5C06\u6240\u6709\u624B\u724C\u5F53\u4E00\u5F20\u666E\u901A\u9526\u56CA\u724C\u4F7F\u7528`],
    group: ["hsshezuo_compare"],
    subSkill: {
      compare: {
        prompt: "\u6478\u4E00\u5F20\u724C\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C\u62FC\u70B9",
        enable: "phaseUse",
        usable: 1,
        filter(event, player) {
          return game.hasPlayer((target) => player.canCompare(target, true));
        },
        filterTarget(card, player, target) {
          return player.canCompare(target, true);
        },
        async content(event, trigger, player) {
          const target = event.target;
          await player.draw();
          if (player.canCompare(target)) {
            await player.chooseToCompare(target);
          }
        },
        ai: {
          order: 9,
          result: {
            target(player, target) {
              return -1;
            }
          }
        }
      },
      effect: {
        onremove: true,
        charlotte: true,
        forced: true,
        intro: {
          content(storage, player) {
            const list = lib.skill.hsshezuo.effectList.slice();
            let str = "\u4E0B\u6B21\u62FC\u70B9\u7ED3\u675F\u540E\u6CA1\u8D62\u7684\u89D2\u8272\u987B\u6267\u884C\uFF1A";
            if (!storage.length) {
              str += "\u65E0";
            } else {
              storage.forEach((index) => str += `<br><li>${list[index]}`);
            }
            return str;
          }
        },
        trigger: {
          global: ["chooseToCompareAfter", "compareMultipleAfter"]
        },
        filter(event, player, name, target) {
          var _a;
          if (event.preserve || ((_a = event.result) == null ? void 0 : _a.cancelled)) {
            return false;
          }
          if (!lib.skill.hsshezuo_effect.logTarget(event, player).length) {
            return false;
          }
          if (event.name === "compareMultiple") {
            return true;
          }
          return !event.compareMultiple;
        },
        logTarget(event, player) {
          var _a;
          let list = [];
          if ((_a = event.targets) == null ? void 0 : _a.length) {
            list.addArray([event.player].concat(event.targets).filter((target) => {
              var _a2;
              return target !== ((_a2 = event.result) == null ? void 0 : _a2.winner);
            }));
          } else {
            list.addArray([event.player, event.target].filter((target) => {
              var _a2;
              return target !== ((_a2 = event.result) == null ? void 0 : _a2.winner);
            }));
          }
          return list.sortBySeat();
        },
        async content(event, trigger, player) {
          var _a;
          const { targets } = event;
          const storage = player.getStorage(event.name);
          player.removeSkill(event.name);
          for (const target of targets) {
            if (storage.includes(0)) {
              let count = 2;
              while (target.countDiscardableCards(target, "he") && count > 0) {
                await target.chooseToDiscard({ position: "he", forced: true });
                count--;
              }
              if (count > 0) {
                await target.loseHp(count);
              }
            }
            if (storage.includes(1)) {
              await target.link(true);
              await target.damage({ nature: "fire" });
            }
            if (storage.includes(2)) {
              if (!target.countCards("h")) {
                continue;
              }
              const list = get.inpileVCardList((info) => info[0] === "trick");
              const hs = target.getCards("h");
              if (!list.some((info) => target.hasUseTarget(get.autoViewAs({ name: info[2] }, hs), true, false))) {
                continue;
              }
              const result = await target.chooseButton({
                createDialog: ["\u8BBE\u5EA7\uFF1A\u5C06\u6240\u6709\u624B\u724C\u5F53\u4F5C\u4E00\u5F20\u666E\u901A\u9526\u56CA\u724C\u4F7F\u7528", [list, "vcard"]],
                forced: true,
                filterButton: (button) => get.player().hasUseTarget(get.event().viewAs(button), true, false),
                ai: (button) => get.player().getUseValue(get.event().viewAs(button))
              }).set("viewAs", (button) => get.autoViewAs({ name: button.link[2] }, get.player().getCards("h"))).forResult();
              if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
                const name = result.links[0][2];
                const card = get.autoViewAs({ name }, hs);
                await target.chooseUseTarget({
                  card,
                  cards: hs,
                  forced: true,
                  addCount: false
                });
              }
            }
          }
        }
      }
    }
  },
  //陈寿
  //用扑克牌打牌神将
  poker_record: {
    mark: true,
    marktext: "\u{1F0CF}",
    intro: {
      name: "\u6251\u514B\u724C\u5806",
      markcount(storage, player) {
        const pile = _status.pokerPile;
        const discarded = _status.pokerDiscarded;
        if (!pile || !discarded) {
          return 0;
        }
        return `${discarded.length || 0}/${pile.length || 0}`;
      },
      mark(dialog, storage, player) {
        const pile = _status.pokerPile;
        const discarded = _status.pokerDiscarded;
        if (pile.length) {
          dialog.addText("\u724C\u5806");
          dialog.addText(`\u5171${pile.length}\u5F20\u724C`);
        }
        if (discarded.length) {
          dialog.addText("\u5F03\u724C\u5806");
          dialog.addSmall(discarded);
        }
        if (!pile.length && !discarded.length) {
          dialog.addText("\u7A7A\u7A7A\u5982\u4E5F");
        }
      }
    },
    charlotte: true
  },
  hschenzhi: {
    //初始化扑克牌堆
    init(player, skill) {
      if (!lib.commonArea.has("pokerPile")) {
        lib.commonArea.set("pokerPile", {
          translate: "\u6251\u514B\u724C\u5806",
          areaStatusName: "pokerPile",
          isUnseen: true,
          toName: "toPokerPile",
          fromName: "fromPokerPile",
          async addHandeler(event, trigger, player2) {
            const { cards } = event;
            _status.pokerPile.addArray(cards.filter((card) => !card.willBeDestroyed("pokerPile", null, event.relatedEvent)));
            lib.skill.hschenzhi.update();
          },
          /** 处理从相应区域中移出的卡牌*/
          async removeHandeler(event, trigger, player2) {
            _status.pokerPile.removeArray(event.cards);
            lib.skill.hschenzhi.update();
          }
        });
      }
      if (!lib.commonArea.has("pokerDiscarded")) {
        lib.commonArea.set("pokerDiscarded", {
          translate: "\u6251\u514B\u5F03\u724C\u5806",
          areaStatusName: "pokerDiscarded",
          toName: "toPokerDiscarded",
          fromName: "fromPokerDiscarded",
          async addHandeler(event, trigger, player2) {
            const { cards } = event;
            _status.pokerDiscarded.addArray(cards.filter((card) => !card.willBeDestroyed("pokerDiscarded", null, event.relatedEvent)));
            game.log(cards, "\u88AB\u79FB\u5165\u6251\u514B\u5F03\u724C\u5806");
            lib.skill.hschenzhi.update();
          },
          /** 处理从相应区域中移出的卡牌*/
          async removeHandeler(event, trigger, player2) {
            _status.pokerDiscarded.removeArray(event.cards);
            lib.skill.hschenzhi.update();
          }
        });
      }
      player.addSkill("poker_record");
      if (!_status.pokerPile) {
        lib.skill[skill].initPile();
      }
    },
    //初始化单张扑克
    initPoker(suit = "none", number = "none") {
      const card = game.createCard2("hschenzhi_poker", suit, number);
      game.broadcastAll(
        (card2, suit2) => {
          card2.destroyed = (card3, position, player, event) => {
            if (position === "discardPile") {
              lib.skill.hschenzhi.discard(card3, true);
            }
            return false;
          };
        },
        card,
        suit
      );
      return card;
    },
    //初始化牌堆
    initPile(nocardpile) {
      var _a, _b, _c, _d;
      const suits = lib.suit.slice();
      const cards = [];
      if (nocardpile) {
        game.broadcastAll(() => {
          var _a2, _b2, _c2, _d2;
          (_b2 = (_a2 = _status).pokerPile) != null ? _b2 : _a2.pokerPile = [];
          (_d2 = (_c2 = _status).pokerDiscarded) != null ? _d2 : _c2.pokerDiscarded = [];
        });
      } else {
        for (const suit of suits) {
          for (let i = 1; i < 14; i++) {
            const card = lib.skill.hschenzhi.initPoker(suit, i);
            cards.add(card);
          }
        }
        cards.randomSort();
        (_b = (_a = _status).pokerPile) != null ? _b : _a.pokerPile = cards;
        (_d = (_c = _status).pokerDiscarded) != null ? _d : _c.pokerDiscarded = [];
        game.cardsGotoSpecial(cards);
      }
      lib.skill.hschenzhi.update();
    },
    //扑克牌堆洗牌
    washCard() {
      if (!_status.pokerPile || !_status.pokerDiscarded) {
        lib.skill.hschenzhi.initPile(true);
      }
      if (!_status.pokerPile.length && !_status.pokerDiscarded.length) {
        return;
      }
      const cards = _status.pokerPile.concat(_status.pokerDiscarded);
      _status.pokerDiscarded = [];
      cards.randomSort();
      _status.pokerPile = cards;
      lib.skill.hschenzhi.update();
    },
    //更新扑克牌堆
    update() {
      game.broadcast(
        (pile, discard) => {
          _status.pokerPile = pile;
          _status.pokerDiscarded = discard;
        },
        _status.pokerPile,
        _status.pokerDiscarded
      );
      game.filterPlayer((target) => target.hasSkill("poker_record")).forEach((target) => target.markSkill("poker_record"));
    },
    //从扑克牌堆获得牌
    getCards(num) {
      if (typeof num !== "number") {
        num = 1;
      }
      if (num <= 0) {
        return [];
      }
      const list = [];
      while (num > 0) {
        if (!_status.pokerPile.length) {
          lib.skill.hschenzhi.washCard();
        }
        if (!_status.pokerPile.length) {
          break;
        }
        const cardx = _status.pokerPile.shift();
        if (!cardx) {
          break;
        }
        cardx.original = "s";
        list.push(cardx);
        num--;
      }
      list.slice().reverse().forEach((card) => _status.pokerPile.unshift());
      if (num > 0) {
        list.addArray(get.cards(num, true));
      }
      lib.skill.hschenzhi.update();
      return list;
    },
    //将扑克牌放回牌堆或弃置
    discard(card, noinsert) {
      if (card.name !== "hschenzhi_poker") {
        card.discard(false);
        return;
      }
      if (noinsert) {
        game.cardsGotoSpecial(card, "toPokerDiscarded");
      } else {
        ui.special.appendChild(card);
        _status.pokerPile.splice(get.rand(0, _status.pokerPile.length - 1), 0, card);
        lib.skill.hschenzhi.update();
      }
    },
    trigger: {
      player: "drawBegin",
      global: ["gameDrawBegin", "replaceHandcardsBegin"]
    },
    forced: true,
    lastDo: true,
    filter(event, player) {
      if (event.name === "draw") {
        return event.num > 0;
      }
      return true;
    },
    async content(event, trigger, player) {
      if (trigger.name === "draw") {
        trigger.set("otherGetCards", lib.skill.hschenzhi.getCards);
      } else {
        if (!trigger.otherPile) {
          trigger.set("otherPile", {});
        }
        trigger.otherPile[player.playerid] = {
          getCards: lib.skill.hschenzhi.getCards,
          discard: lib.skill.hschenzhi.discard
        };
      }
    },
    ai: {
      sortCardByNum: true,
      combo: "hsdianmo"
    }
  },
  hsdianmo: {
    init(player, skill) {
      lib.skill[skill].initList();
    },
    initList() {
      var _a, _b;
      if (!_status.characterlist) {
        game.initCharacterList();
      }
      const characters = _status.characterlist.slice();
      const skills2 = characters.map((i) => get.character(i, 3)).flat().unique();
      const list = [];
      game.expandSkills(skills2, true);
      for (let skill of skills2) {
        let info = get.info(skill);
        if (info.viewAs) {
          info = info.viewAs;
          if (typeof info === "function") {
            const str2 = info == null ? void 0 : info.toString();
            if (!str2 || str2.includes("isCard: true")) {
              continue;
            }
          } else if (info.isCard === true) {
            continue;
          }
        } else if ((_a = info.chooseButton) == null ? void 0 : _a.backup) {
          info = (_b = info.chooseButton) == null ? void 0 : _b.backup;
          const str2 = info == null ? void 0 : info.toString();
          if (!str2 || !str2.includes("viewAs: ") || str2.includes("isCard: true")) {
            continue;
          }
        } else {
          continue;
        }
        skill = get.sourceSkillFor(skill);
        info = get.info(skill);
        if (!info || info.silent || info.juexingji || info.hiddenSkill || info.groupSkill || info.zhuSkill) {
          continue;
        }
        if (info.ai && (info.ai.combo || info.ai.notemp || info.ai.neg)) {
          continue;
        }
        const str = get.skillInfoTranslation(skill);
        if (!["\u5F53", "\u5F53\u505A", "\u5F53\u4F5C"].some((s) => str.includes(s))) {
          continue;
        }
        list.add(skill);
      }
      _status.viewAsSkills = list;
    },
    keepSkill: true,
    trigger: { player: ["phaseZhunbeiBegin", "damageEnd"] },
    filter(event, player) {
      if (event.name === "damage") {
        return player.getHistory("damage", (evt) => evt.num > 0).indexOf(event) === 0;
      }
      return true;
    },
    async cost(event, trigger, player) {
      var _a;
      if (!_status.viewAsSkills) {
        lib.skill[event.skill].initList();
      }
      const list = _status.viewAsSkills.filter((skill) => !player.hasSkill(skill, null, null, false));
      if (!list.length) {
        return;
      }
      const skills2 = list.randomGets(2);
      const result = await player.chooseButton({
        createDialog: [
          `${get.prompt2(event.skill)}<span class=thundertext style="font-weight:bold;">\u5F53\u524D\u62E5\u6709\u6280\u80FD\uFF1A${get.translation(player.additionalSkills["hsdianmo"])}</span>`,
          [
            [
              ["gain", "\u83B7\u5F97\u6280\u80FD"],
              ["replace", "\u66FF\u6362\u6280\u80FD"],
              ["draw", "\u76F4\u63A5\u6478\u724C"]
            ],
            "tdnodes"
          ],
          [skills2, "skill"]
        ],
        selectButton: () => {
          if (ui.selected.buttons.length && ui.selected.buttons[0].link === "draw") {
            return 1;
          }
          return 2;
        },
        filterButton: (button) => {
          var _a2;
          const actions = ["gain", "replace", "draw"];
          const len = ((_a2 = get.player().additionalSkills["hsdianmo"]) == null ? void 0 : _a2.length) || 0;
          if (!ui.selected.buttons.length) {
            if (button.link === "gain") {
              return len < 4;
            }
            if (button.link === "replace") {
              return len > 0;
            }
            if (button.link === "draw") {
              return len < 4;
            }
            return false;
          }
          return ui.selected.buttons[0].link === "draw" ? false : !actions.includes(button.link);
        },
        complexSelect: true,
        ai: () => Math.random()
      }).forResult();
      if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
        event.result = {
          bool: true,
          cost_data: result.links
        };
      }
    },
    async content(event, trigger, player) {
      var _a, _b, _c;
      const skill = event.cost_data[1];
      const action = event.cost_data[0];
      const skills2 = ((_a = player.additionalSkills[event.name]) == null ? void 0 : _a.slice()) || [];
      if (action === "replace") {
        if (!skills2.length) {
          return;
        }
        const result = await player.chooseButton({
          createDialog: [`###\u70B9\u58A8\uFF1A\u8BF7\u9009\u62E9\u4E00\u4E2A\u8981\u66FF\u6362\u7684\u6280\u80FD###${get.translation(skill)}\uFF1A${get.translation(`${skill}_info`)}`, [skills2, "skill"]],
          forced: true,
          ai: () => Math.random()
        }).forResult();
        if (!((_b = result == null ? void 0 : result.links) == null ? void 0 : _b.length)) {
          return;
        }
        const replaced = result.links[0];
        skills2.remove(replaced);
      }
      if (action !== "draw") {
        skills2.add(skill);
        await player.addAdditionalSkills(event.name, skills2);
      }
      await player.draw(4 - (((_c = player.additionalSkills[event.name]) == null ? void 0 : _c.length) || 0));
    }
  },
  hszaibi: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("he", (card) => player.canRecast(card)) > 1;
    },
    filterCard(card, player) {
      const selected = ui.selected.cards.slice();
      if (!selected.length) {
        return player.canRecast(card);
      }
      selected.add(card);
      const nums = selected.map((card2) => get.number(card2, get.player())).unique().sort((a, b) => a - b);
      if (nums.length === selected.length && nums.length > 1) {
        if (nums[nums.length - 1] - nums[0] === nums.length - 1) {
          return player.canRecast(card);
        }
      }
      return false;
    },
    position: "he",
    selectCard: [2, Infinity],
    complexCard: true,
    lose: false,
    discard: false,
    delay: false,
    async content(event, trigger, player) {
      const cards = event.cards;
      await player.recast(cards);
      const card = game.createCard2("chunqiubi", "heart", 5);
      if (player.canEquip(card, true)) {
        await player.equip(card);
      }
    },
    ai: {
      order: 7,
      result: {
        player: 1
      }
    }
  },
  chunqiubi_skill: {
    enable: "phaseUse",
    usable: 1,
    prompts: ["\u8D77\uFF1A\u5931\u53BB1\u70B9\u4F53\u529B", "\u627F\uFF1A\u6478\u5DF2\u635F\u5931\u4F53\u529B\u503C\u5F20\u724C", "\u8F6C\uFF1A\u56DE\u590D1\u70B9\u4F53\u529B", "\u5408\uFF1A\u5F03\u7F6E\u5DF2\u635F\u5931\u4F53\u529B\u503C\u5F20\u624B\u724C"],
    async content(event, trigger, player) {
      let funcs = [
        async (target) => {
          await target.loseHp();
        },
        async (target) => {
          if (!target.getDamagedHp()) {
            return;
          }
          await target.draw(target.getDamagedHp());
        },
        async (target) => {
          if (!target.isDamaged()) {
            return;
          }
          await target.recover();
        },
        async (target) => {
          if (!target.countDiscardableCards(target, "he") || !target.isDamaged()) {
            return;
          }
          await target.chooseToDiscard({
            position: "he",
            selectCard: target.getDamagedHp(),
            forced: true
          });
        }
      ];
      let prompts = lib.skill.chunqiubi_skill.prompts.slice();
      const selected = prompts.randomGet();
      const char = selected.slice(0, 1);
      const index = prompts.indexOf(selected);
      prompts = prompts.slice(index, 4).concat(prompts.slice(0, index));
      funcs = funcs.slice(index, 4).concat(funcs.slice(0, index));
      game.log(player, "\u62BD\u4E2D\u4E86", `#y${char}`);
      const result = await player.chooseButtonTarget({
        createDialog: [
          `###\u6625\u79CB\u7B14\uFF1A\u4EE4\u4E00\u540D\u89D2\u8272\u6B63\u5E8F\u6216\u9006\u5E8F\u6267\u884C\u4EE5\u4E0B\u9879\uFF08\u4E0A\u9762\u4E3A\u6B63\u5E8F\u3002\u4E0B\u9762\u4E3A\u9006\u5E8F\uFF09###${prompts.join("<br>")}<br><br>${[prompts[0]].concat(prompts.slice(1, 4).reverse()).join("<br>")}`,
          [
            [
              ["forward", "\u6B63\u5E8F"],
              ["reverse", "\u9006\u5E8F"]
            ],
            "tdnodes"
          ]
        ],
        forced: true,
        filterButton: true,
        filterTarget: true,
        ai1(button) {
        },
        ai2(target) {
        }
      }).forResult();
      if (result == null ? void 0 : result.bool) {
        const target = result.targets[0];
        const link = result.links[0];
        player.line(target);
        if (link === "reverse") {
          funcs = [funcs[0]].concat(funcs.slice(1, 4).reverse());
        }
        for (const func of funcs) {
          if (!target.isIn()) {
            break;
          }
          await func(target);
        }
      }
    },
    ai: {
      order: 5,
      ai: {
        player: 1
      }
    }
  }
};
var offline_qingshi_default = skills;
export {
  offline_qingshi_default as default
};
