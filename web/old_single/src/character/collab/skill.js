import { lib, game, ui, get, ai, _status } from "noname";
const skills = {
  //OL牛马
  oldianbu: {
    audio: 2,
    forced: true,
    trigger: { player: "phaseBegin" },
    filter(event, player) {
      return !player.storage.oldianbu_started;
    },
    async content(event, trigger, player) {
      player.storage.oldianbu_started = true;
      await player.gain({ cards: get.cards(13), animate: "draw" });
    },
    mod: {
      ignoredHandcard(card) {
        if (card.hasGaintag("oldianbu")) {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name === "phaseDiscard" && card.hasGaintag("oldianbu")) {
          return false;
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  oljuhun: {
    isPoker(card) {
      var _a;
      return !!((_a = card == null ? void 0 : card.classList) == null ? void 0 : _a.contains("oljuhun"));
    },
    getRank(card) {
      const number = get.number(card, false);
      return number === 1 ? 14 : number;
    },
    getCombo(cards) {
      if (cards.length >= 2 && cards.length <= 4 && cards.every((card) => lib.skill.oljuhun.getRank(card) === lib.skill.oljuhun.getRank(cards[0]))) {
        return [null, null, "pair", "triple", "bomb"][cards.length];
      }
      const numbers = cards.map(lib.skill.oljuhun.getRank).sort((a, b) => a - b);
      if (numbers.length >= 5 && numbers[0] >= 3 && numbers.every((number, index) => !index || number === numbers[index - 1] + 1)) {
        return "straight";
      }
      return null;
    },
    canCompleteCombo(selected, available) {
      if (!selected.length || selected.some((card) => !available.includes(card))) {
        return false;
      }
      const counts = /* @__PURE__ */ new Map();
      const selectedCounts = /* @__PURE__ */ new Map();
      for (const card of available) {
        const number = lib.skill.oljuhun.getRank(card);
        counts.set(number, (counts.get(number) || 0) + 1);
      }
      for (const card of selected) {
        const number = lib.skill.oljuhun.getRank(card);
        selectedCounts.set(number, (selectedCounts.get(number) || 0) + 1);
      }
      const templates = [];
      for (const [number, count] of counts) {
        for (let size = 2; size <= Math.min(4, count); size++) {
          templates.push(/* @__PURE__ */ new Map([[number, size]]));
        }
      }
      for (let start = 3; start <= 10; start++) {
        const straight = /* @__PURE__ */ new Map();
        for (let number = start; number <= 14 && counts.has(number); number++) {
          straight.set(number, 1);
          if (straight.size >= 5) {
            templates.push(new Map(straight));
          }
        }
      }
      return templates.some((template) => [...selectedCounts].every(([number, count]) => (template.get(number) || 0) >= count));
    },
    paintCards(cards, owner, restoreAtEnd) {
      const oljuhunSuitMap = {
        heart: "spade",
        diamond: "heart",
        spade: "club",
        club: "diamond"
      };
      const data = cards.map((card) => [card, oljuhunSuitMap[get.suit(card, false)] || get.suit(card, false), get.number(card)]);
      game.broadcastAll(
        (data2, owner2, restoreAtEnd2) => {
          var _a;
          for (const node of [owner2.node.handcards1, owner2.node.handcards2]) {
            (_a = node.cardMod) != null ? _a : node.cardMod = {};
            node.cardMod.oljuhun = (card) => card.classList.contains("oljuhun") ? ["\u6251\u514B\u724C", "\u4EC5\u53EF\u7528\u4E8E\u725B\u5934\u9A6C\u9762\u7684\u62D8\u9B42\u7EC4\u5408\uFF1B\u79BB\u5F00\u624B\u724C\u533A\u65F6\u6062\u590D\u539F\u724C\u3002"] : void 0;
          }
          const symbols = { heart: "\u2665", diamond: "\u2666", spade: "\u2660", club: "\u2663" };
          const displayNumbers = { 1: "A", 11: "J", 12: "Q", 13: "K" };
          for (const [card, suit, number] of data2) {
            card._oljuhunOwner = owner2;
            card._oljuhunEnd = restoreAtEnd2;
            card.classList.add("oljuhun");
            card.dataset.pokerSuit = suit;
            if (card.cardid != null) {
              card.dataset.pokerSource = String(card.cardid);
            }
            const labelText = `${displayNumbers[number] || number}
${symbols[suit] || ""}`;
            let label = card.querySelector(":scope > .oljuhun-label");
            if (!label) {
              label = document.createElement("div");
              label.className = "oljuhun-label";
              card.appendChild(label);
            }
            label.textContent = labelText;
            const styles = {
              visibility: "visible",
              display: "block",
              position: "absolute",
              left: "6px",
              top: "7px",
              right: "auto",
              bottom: "auto",
              width: "28px",
              height: "auto",
              margin: "0",
              padding: "0",
              "z-index": "20",
              "pointer-events": "none",
              "white-space": "pre",
              "font-family": "Georgia, serif",
              "font-size": "23px",
              "font-weight": "bold",
              "line-height": "25px",
              "text-align": "center",
              "text-shadow": "none",
              color: ["heart", "diamond"].includes(suit) ? "#bd2429" : "#171717",
              opacity: "1",
              transform: "none",
              background: "transparent"
            };
            for (const [key, value] of Object.entries(styles)) {
              label.style.setProperty(key, value, "important");
            }
            let lowerLabel = card.querySelector(":scope > .oljuhun-label-bottom");
            if (!lowerLabel) {
              lowerLabel = document.createElement("div");
              lowerLabel.className = "oljuhun-label oljuhun-label-bottom";
              card.appendChild(lowerLabel);
            }
            lowerLabel.textContent = labelText;
            const lowerStyles = { ...styles, left: "auto", top: "auto", right: "6px", bottom: "7px", transform: "rotate(180deg)", "transform-origin": "center center" };
            for (const [key, value] of Object.entries(lowerStyles)) {
              lowerLabel.style.setProperty(key, value, "important");
            }
          }
        },
        data,
        owner,
        restoreAtEnd
      );
    },
    audio: 5,
    forced: true,
    locked: false,
    global: "oljuhun_rules",
    group: "oljuhun_play",
    init() {
      if (lib._oljuhunSortControlInstalled) {
        return;
      }
      lib._oljuhunSortControlInstalled = true;
      const close = () => {
        if (ui.oljuhunSortControl) {
          ui.oljuhunSortControl.close();
          delete ui.oljuhunSortControl;
        }
      };
      lib.hooks.checkEnd.push((event) => {
        var _a;
        if (event.skill !== "oljuhun_play" || !event.isMine() || !((_a = event.player) == null ? void 0 : _a.hasCards("h", lib.skill.oljuhun.isPoker))) {
          close();
          return;
        }
        if (!ui.oljuhunSortControl) {
          ui.oljuhunSortControl = ui.create.control("\u7406\u724C", () => {
            const current = get.event();
            if (current !== event || current.skill !== "oljuhun_play") {
              close();
              return;
            }
            game.broadcastAll((player) => {
              const value = (card) => {
                const number = get.number(card, false);
                return number === 1 ? 14 : number === 2 ? 15 : number;
              };
              for (const hand of [player.node.handcards1, player.node.handcards2]) {
                const nodes = Array.from(hand.childNodes);
                const isSortable = (card) => {
                  var _a2;
                  return ((_a2 = card.classList) == null ? void 0 : _a2.contains("oljuhun")) && !card.classList.contains("glows");
                };
                const sorted = nodes.filter(isSortable).sort((a, b) => value(a) - value(b));
                let index = 0;
                for (const card of nodes.map((card2) => isSortable(card2) ? sorted[index++] : card2)) {
                  hand.appendChild(card);
                }
              }
              if (player === game.me) {
                ui.updatehl();
              }
            }, current.player);
            game.check();
          });
        }
      });
      lib.hooks.uncheckEnd.push(close);
    },
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return player.hasCards("h", (card) => !lib.skill.oljuhun.isPoker(card));
    },
    async content(event, trigger, player) {
      lib.skill.oljuhun.paintCards(
        player.getCards("h", (card) => !lib.skill.oljuhun.isPoker(card)),
        player,
        true
      );
    },
    subSkill: {
      play: {
        enable: "phaseUse",
        audio: "oljuhun",
        filter(event, player) {
          const available = player.getCards("h", lib.skill.oljuhun.isPoker);
          return available.some((card) => lib.skill.oljuhun.canCompleteCombo([card], available));
        },
        filterCard(card, player) {
          if (!lib.skill.oljuhun.isPoker(card)) {
            return false;
          }
          const selected = [.../* @__PURE__ */ new Set([...ui.selected.cards || [], card])];
          return lib.skill.oljuhun.canCompleteCombo(selected, player.getCards("h", lib.skill.oljuhun.isPoker));
        },
        complexCard: true,
        complexSelect: true,
        position: "h",
        manualConfirm: true,
        selectCard: [2, 12],
        filterOk() {
          return !!lib.skill.oljuhun.getCombo(ui.selected.cards);
        },
        check: () => 1,
        discard: false,
        lose: false,
        delay: 0,
        prompt: "\u6253\u51FA\u5BF9\u5B50\u3001\u4E09\u6761\u3001\u70B8\u5F39\u6216\u81F3\u5C11\u4E94\u5F20\u7684\u987A\u5B50\uFF083\u81F3A\uFF0C\u4E0D\u542B2\uFF09",
        async content(event, trigger, player) {
          const type = lib.skill.oljuhun.getCombo(event.cards);
          if (!type) {
            return;
          }
          await player.respond({
            cards: event.cards,
            skill: "oljuhun_play",
            highlight: true
          });
          if (type === "pair") {
            const list = get.inpileVCardList((info) => info[0] === "basic" && player.hasUseTarget({ name: info[2], nature: info[3], isCard: true }, void 0, false));
            if (list.length) {
              const result = await player.chooseButton({
                createDialog: ["\u62D8\u9B42\uFF1A\u4F7F\u7528\u57FA\u672C\u724C\uFF08\u4E0D\u8BA1\u6B21\u6570\uFF09", [list, "vcard"]],
                forced: true,
                ai(button) {
                  return player.getUseValue({ name: button.link[2], nature: button.link[3], isCard: true });
                }
              }).forResult();
              if (result.bool) {
                const link = result.links[0];
                await player.chooseUseTarget({
                  card: { name: link[2], nature: link[3], isCard: true },
                  forced: true,
                  addCount: false
                });
              }
            }
          } else if (type === "triple") {
            const targets = [.../* @__PURE__ */ new Set([player.getNext(), player.getPrevious()])].filter((current) => current !== player && current.hasCards("he")).sortBySeat();
            if (targets.length) {
              await player.gainMultiple(targets, "he");
            }
          } else if (type === "bomb") {
            const result = await player.chooseTarget({
              prompt: "\u62D8\u9B42\uFF1A\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62102\u70B9\u4F24\u5BB3",
              forced: true,
              ai(target) {
                return get.damageEffect(target, player, player);
              }
            }).forResult();
            if (result.bool) {
              await result.targets[0].damage({ num: 2, source: player });
            }
          } else if (game.hasPlayer((current) => current.hasCards("h", (card) => !lib.skill.oljuhun.isPoker(card)))) {
            const result = await player.chooseTarget({
              prompt: "\u62D8\u9B42\uFF1A\u5C06\u4E00\u540D\u89D2\u8272\u968F\u673A\u4E24\u5F20\u624B\u724C\u53D8\u4E3A\u6251\u514B\u724C",
              forced: true,
              filterTarget(card, player2, target) {
                return target.hasCards("h", (card2) => !lib.skill.oljuhun.isPoker(card2));
              },
              ai(target) {
                return -get.attitude(player, target);
              }
            }).forResult();
            if (result.bool) {
              const target = result.targets[0];
              lib.skill.oljuhun.paintCards(target.getCards("h", (card) => !lib.skill.oljuhun.isPoker(card)).randomGets(2), target, target === player);
            }
          }
          if (!player.hasSkill("oldianbu")) {
            return;
          }
          player.addTempSkill("oldianbu_used");
          if (!player.getStorage("oldianbu_used").includes(type)) {
            player.markAuto("oldianbu_used", [type]);
            const useEvent = player.chooseUseTarget({
              card: { name: "wuzhong", isCard: true },
              forced: true
            });
            await useEvent;
            const gains = player.getHistory("gain", (event2) => {
              var _a;
              let current = event2;
              while (current) {
                if (current === useEvent) {
                  return true;
                }
                const parent = (_a = current.getParent) == null ? void 0 : _a.call(current);
                if (!parent || parent === current) {
                  break;
                }
                current = parent;
              }
              return false;
            });
            for (const gain of gains) {
              player.addGaintag(gain.cards, "oldianbu");
            }
          }
          if (type === "bomb") {
            player.unmarkAuto("oldianbu_used", player.getStorage("oldianbu_used").slice());
          }
        },
        ai: {
          order: 9,
          result: { player: 1 }
        }
      },
      rules: {
        charlotte: true,
        forced: true,
        popup: false,
        forceDie: true,
        trigger: {
          global: ["loseAfter", "loseAsyncAfter", "cardsDiscardAfter", "gainAfter", "equipAfter", "addToExpansionAfter", "phaseAfter"]
        },
        async content(event, trigger, player) {
          var _a, _b;
          const cards = [];
          for (const card of trigger.cards || []) {
            if (lib.skill.oljuhun.isPoker(card) && get.position(card, true) === "d") {
              cards.push(card);
            }
          }
          for (const owner of [...game.players, ...game.dead]) {
            const lost = ((_b = (_a = trigger.getl) == null ? void 0 : _a.call(trigger, owner)) == null ? void 0 : _b.hs) || (trigger.name === "lose" && trigger.player === owner ? trigger.hs || [] : []);
            for (const card of lost) {
              if (lib.skill.oljuhun.isPoker(card)) {
                cards.push(card);
              }
            }
            if (trigger.name === "phase" && owner === trigger.player) {
              for (const card of owner.getCards("h")) {
                if (lib.skill.oljuhun.isPoker(card) && card._oljuhunEnd) {
                  cards.push(card);
                }
              }
            }
          }
          if (cards.length) {
            game.broadcastAll(
              (cards2) => {
                const displayed = Array.from(document.querySelectorAll(".card.oljuhun"));
                for (const card of cards2) {
                  const id = card.cardid == null ? null : String(card.cardid);
                  const nodes = /* @__PURE__ */ new Set([card, card.clone]);
                  if (id !== null) {
                    for (const node of displayed) {
                      if (node.dataset.pokerSource === id || node._cardid != null && String(node._cardid) === id) {
                        nodes.add(node);
                      }
                    }
                  }
                  for (const node of nodes) {
                    if (!node) {
                      continue;
                    }
                    node.querySelectorAll(":scope > .oljuhun-label").forEach((label) => label.remove());
                    node.classList.remove("oljuhun");
                    delete node.dataset.pokerSuit;
                    delete node.dataset.pokerSource;
                    delete node._oljuhunOwner;
                    delete node._oljuhunEnd;
                  }
                }
              },
              [...new Set(cards)]
            );
          }
        },
        mod: {
          cardname(card) {
            if (lib.skill.oljuhun.isPoker(card)) {
              return "oljuhun_poker";
            }
          },
          cardEnabled2(card) {
            var _a;
            if (!card) {
              return;
            }
            if ((lib.skill.oljuhun.isPoker(card) || (card.cards || []).some(lib.skill.oljuhun.isPoker)) && ((_a = get.event()) == null ? void 0 : _a.skill) !== "oljuhun_play") {
              return false;
            }
          },
          cardRespondable(card) {
            var _a;
            if (card && lib.skill.oljuhun.isPoker(card) && ((_a = get.event()) == null ? void 0 : _a.skill) !== "oljuhun_play") {
              return false;
            }
          },
          cardRecastable(card) {
            if (card && (lib.skill.oljuhun.isPoker(card) || (card.cards || []).some(lib.skill.oljuhun.isPoker))) {
              return false;
            }
          }
        }
      }
    }
  },
  //博学曹冲
  boxue: {
    audio: 2,
    enable: "chooseToUse",
    canUseCards(event, player) {
      const discards = Array.from(ui.discardPile.childNodes);
      return get.inpileVCardList((info) => {
        if (discards.some((card) => card.name == info[2])) {
          return false;
        }
        if (!["basic", "trick"].includes(info[0])) {
          return false;
        }
        const infox = get.info({ name: info[2] });
        if (!infox || infox.notarget || !infox.filterTarget) {
          return false;
        }
        return event.filterCard(
          get.autoViewAs(
            {
              name: info[2],
              nature: info[3]
            },
            "unsure"
          ),
          player,
          event
        );
      });
    },
    filter(event, player) {
      if (player.hasSkill("boxue_round")) {
        return false;
      }
      const discards = Array.from(ui.discardPile.childNodes);
      return player.hasDiscardableCards(player, "h", (card) => discards.some((cardx) => cardx.name == card.name)) && get.info("boxue").canUseCards(event, player).length;
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.info("boxue").canUseCards(event, player);
        return ui.create.dialog("\u535A\u5B66", [list, "vcard"]);
      },
      filter(button, player) {
        return _status.event.getParent().filterCard(
          {
            name: button.link[2]
          },
          player,
          _status.event.getParent()
        );
      },
      check(button) {
        if (_status.event.getParent().type != "phase") {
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
          filterCard(card, player2) {
            const discards = Array.from(ui.discardPile.childNodes);
            return discards.some((cardx) => cardx.name == card.name) && lib.filter.cardDiscardable(card, player2, "boxue_backup");
          },
          selectCard: -1,
          audio: "boxue",
          popname: true,
          ignoreMod: true,
          check(card) {
            return 8 - get.value(card);
          },
          selectCard() {
            var _a;
            if (!((_a = ui.selected.cards) == null ? void 0 : _a.length)) {
              return 1;
            }
            return -1;
          },
          position: "h",
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            suit: "none",
            color: "none",
            number: null,
            isCard: true
          },
          async precontent(event, trigger, player2) {
            const { cards } = event.result;
            player2.addTempSkill("boxue_round", "roundStart");
            event.result.cards = [];
            await player2.modedDiscard({ cards });
          }
        };
      },
      prompt(links, player) {
        return "\u5F03\u7F6E\u6240\u6709\u5F03\u724C\u5806\u4E2D\u6709\u7684\u724C\u540D\u7684\u624B\u724C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]);
      }
    },
    hiddenCard(player, name) {
      if (!lib.inpile.includes(name)) {
        return false;
      }
      if (player.hasSkill("boxue_round")) {
        return false;
      }
      const infox = get.info({ name });
      if (!infox || infox.notarget || !infox.filterTarget) {
        return false;
      }
      const type = get.type(name);
      const discards = Array.from(ui.discardPile.childNodes);
      return ["basic", "trick"].includes(type) && player.hasCards("h", (card) => discards.some((cardx) => cardx.name == card.name)) && !discards.some((cardx) => cardx.name == name);
    },
    ai: {
      fireAttack: true,
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        if (arg == "respond" || player.hasSkill("boxue_round")) {
          return false;
        }
        const name = tag == "respondSha" ? "sha" : "shan";
        return lib.skill["boxue"].hiddenCard(player, name);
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
      round: { charlotte: true }
    }
  },
  zhizhong: {
    audio: 3,
    logAudio: (index) => typeof index == "number" ? `zhizhong${index}.mp3` : 2,
    enable: "phaseUse",
    usable: 1,
    manualConfirm: true,
    filter(event, player) {
      return game.hasPlayer((current) => get.info("zhizhong").filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return player != target && target.hasCards("h");
    },
    selectTarget: -1,
    multiline: true,
    multitarget: true,
    async content(event, trigger, player) {
      const targets = event.targets.sortBySeat();
      const num = player.getCards("h").reduce((sum, card) => {
        var _a;
        return sum + ((_a = get.number(card)) != null ? _a : 0);
      }, 0);
      const createDialog = [`\u7F6E\u91CD\uFF1A\u83B7\u5F97\u724C\u7684\u70B9\u6570\u4E4B\u548C\u987B\u5C0F\u4E8E\u7B49\u4E8E${num}`];
      const list = [];
      for (const target of targets) {
        if (target.hasCards("h")) {
          createDialog.push(`<div class="text center">${get.translation(target)}\u7684\u624B\u724C</div>`);
          createDialog.push([target.getCards("h"), "vcard"]);
        }
      }
      const result = await player.chooseButton({
        createDialog,
        forced: true,
        filterButton(button) {
          var _a;
          const cards = ((_a = ui.selected.buttons) != null ? _a : []).map((button2) => button2.link);
          const card = button.link;
          const numx = cards.reduce((sum, card2) => {
            var _a2;
            return sum + ((_a2 = get.number(card2)) != null ? _a2 : 0);
          }, 0);
          const { num: num2 } = get.event();
          return typeof get.number(card) == "number" && get.number(card) > 0 && numx + get.number(card) <= num2;
        },
        selectButton: [0, Infinity],
        complexSelect: true,
        ai(button) {
          const card = button.link;
          const player2 = get.player();
          const target = get.owner(card);
          if (get.attitude(player2, target) > 0) {
            return 0;
          }
          return get.value(card);
        }
      }).set("num", num).forResult();
      if (result == null ? void 0 : result.bool) {
        const cards = result.links;
        if (cards.length) {
          await player.gain({ cards, animate: "gain2" });
        }
        const numx = cards.reduce((sum, card) => {
          var _a;
          return sum + ((_a = get.number(card)) != null ? _a : 0);
        }, 0);
        const disnum = Math.abs(num - numx);
        if (disnum > 0 && player.hasDiscardableCards(player, "he")) {
          player.logSkill(event.name, null, null, null, [3]);
          await player.chooseToDiscard({ forced: true, position: "he", selectCard: disnum });
        }
      }
    },
    ai: {
      order: 9,
      result: {
        player(player) {
          if (!player.hasCards("he")) {
            return 1;
          }
          const num = game.filterPlayer((current) => current != player && current.hasCards("h") && get.attitude(player, current) < 0).reduce((sum, current) => sum + current.countCards("h"), 0);
          if (num >= player.countCards("h")) {
            return 2;
          }
          return -1;
        }
      }
    }
  },
  //好学吕蒙
  haoxue: {
    audio: 4,
    logAudio: (event, player) => player.isPhaseUsing() ? 2 : ["haoxue3.mp3", "haoxue4.mp3"],
    forced: true,
    trigger: {
      player: ["loseAfter", "gainAfter"],
      global: "loseAsyncAfter"
    },
    filter(event, player) {
      var _a, _b, _c, _d, _e;
      if (player.isPhaseUsing()) {
        return ((_b = (_a = event.getg) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.length) && player.isDamaged();
      } else {
        if (event.type != "discard") {
          return false;
        }
        return (_e = (_d = (_c = event.getl) == null ? void 0 : _c.call(event, player)) == null ? void 0 : _d.cards2) == null ? void 0 : _e.length;
      }
    },
    async content(event, trigger, player) {
      if (player.isPhaseUsing()) {
        await player.recover();
      } else {
        await player.loseHp();
      }
    }
  },
  qiongshe: {
    audio: 2,
    isPrime(num) {
      if (typeof num != "number" || num <= 1) return false;
      for (let i = 2; i < num; i++) {
        if (num % i === 0) return false;
      }
      return true;
    },
    enable: "phaseUse",
    manualConfirm: true,
    init(player, skill) {
      const num = player.getAllHistory("gain", (evt) => {
        var _a;
        return evt.getParent().name == "qiongshe" && ((_a = evt.cards) == null ? void 0 : _a.length);
      }).reduce((sum, evt) => sum + evt.cards.length, 0);
      if (num > 0) {
        player.addMark(skill, num, false);
      }
    },
    intro: { content: "\u56E0\u6B64\u83B7\u5F97\u724C\u6570\u4E3A\uFF1A$" },
    onremove: true,
    trigger: {
      player: ["phaseDrawBegin", "phaseDiscardEnd"]
    },
    filter(event, player) {
      const num = player.getAllHistory("gain", (evt) => {
        var _a;
        return evt.getParent().name == "qiongshe" && ((_a = evt.cards) == null ? void 0 : _a.length);
      }).reduce((sum, evt) => sum + evt.cards.length, 0);
      return get.info("qiongshe").isPrime(event.name == "phaseDraw" ? player.countCards("h") : event.name == "phaseDiscard" ? player.getHp(true) : num);
    },
    async content(event, trigger, player) {
      let cards = get.cards(8, true);
      await player.showCards(cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3016${get.translation(event.name)}\u3017`, true).set("delay_time", 4);
      cards = cards.filter((card) => get.info(event.name).isPrime(get.number(card)));
      if (cards.length) {
        await player.gain({ cards, animate: "gain2" });
        player.addMark(event.name, cards.length, false);
      }
    },
    ai: {
      order: 114514,
      result: {
        player: 1
      }
    }
  },
  //想学刘禅
  xiangxue: {
    audio: 5,
    logAudio: (index) => typeof index == "number" ? `xiangxue${index}.mp3` : 2,
    init(player, skill) {
      player.addSkill(skill + "_mark");
    },
    onremove(player, skill) {
      player.removeSkill(skill + "_mark");
    },
    forced: true,
    trigger: { player: "useCard" },
    filter(event, player) {
      const names = player.getAllHistory("useCard", (evt) => evt != event).flatMap((evt) => evt.card.name).unique();
      const bool1 = !!player.storage.xiangxue2 === names.includes(event.card.name);
      const bool2 = player.storage.xiangxue1 || player.getStorage("xiangxue_mark").length % 2 === 0;
      return bool1 && bool2;
    },
    async content(event, trigger, player) {
      const num = player.storage.xiangxue1 ? 2 : 1;
      player.addMark(event.name, player.storage.xiangxue1 ? 1 : 2);
      await player.draw({ num });
      if (player.countMark(event.name) == 6) {
        player.logSkill(event.name, null, null, null, [3]);
        player.setStorage(event.name + "1", true, true);
      }
      if (player.countMark(event.name) == 9) {
        player.logSkill(event.name, null, null, null, [4]);
        player.setStorage(event.name + "2", true, true);
      }
      if (player.countMark(event.name) == 12) {
        player.logSkill(event.name, null, null, null, [5]);
        await player.removeSkills(event.name);
      }
    },
    marktext: "\u60D8",
    intro: {
      name: "\u60D8",
      content: "mark"
    },
    subSkill: {
      mark: {
        charlotte: true,
        silent: true,
        popup: false,
        firstDo: true,
        init(player, skill) {
          const names = player.getAllHistory("useCard").flatMap((evt) => evt.card.name).unique();
          if (names.length) {
            player.setStorage(skill, names, true);
          }
        },
        onremove: true,
        intro: {
          content: "\u672C\u5C40\u6E38\u620F\u5DF2\u4F7F\u7528\u8FC7\uFF1A$"
        },
        trigger: { player: "useCard" },
        filter(event, player) {
          return !player.getStorage("xiangxue_mark").includes(event.card.name);
        },
        async content(event, trigger, player) {
          player.markAuto(event.name, [trigger.card.name]);
        }
      }
    }
  },
  zhiyong: {
    audio: 2,
    enable: "chooseToUse",
    filter(event, player) {
      const nums = [];
      if (!player.getStorage("zhiyong").includes("hs")) {
        nums.push(player.countCards("h"));
      }
      if (!player.getStorage("zhiyong").includes("2")) {
        nums.push(2);
      }
      if (!player.getStorage("zhiyong").includes("wang")) {
        nums.push(player.countMark("xiangxue"));
      }
      const card = get.autoViewAs({ name: "sha", isCard: true }, "unsure");
      return player.countCards("he") >= Math.min(...nums) && event.filterCard(card, player, event);
    },
    filterCard: lib.filter.cardDiscardable,
    position: "he",
    ignoreMod: true,
    check(card) {
      return 5 - get.value(card);
    },
    selectCard() {
      const nums = [], player = get.player();
      if (!player.getStorage("zhiyong").includes("hs")) {
        nums.push(player.countCards("h"));
      }
      if (!player.getStorage("zhiyong").includes("2")) {
        nums.push(2);
      }
      if (!player.getStorage("zhiyong").includes("wang")) {
        nums.push(player.countMark("xiangxue"));
      }
      return [Math.min(...nums), Math.max(...nums)];
    },
    complexCard: true,
    filterOk() {
      const nums = [], player = get.player();
      if (!player.getStorage("zhiyong").includes("hs")) {
        nums.push(player.countCards("h"));
      }
      if (!player.getStorage("zhiyong").includes("2")) {
        nums.push(2);
      }
      if (!player.getStorage("zhiyong").includes("wang")) {
        nums.push(player.countMark("xiangxue"));
      }
      return nums.includes(ui.selected.cards.length);
    },
    viewAs: {
      name: "sha",
      isCard: true,
      suit: "none",
      number: null,
      color: "none"
    },
    async precontent(event, trigger, player) {
      var _a, _b;
      const { cards } = event.result;
      const num = (_a = cards == null ? void 0 : cards.length) != null ? _a : 0;
      const skill = "zhiyong";
      event.result.cards = [];
      if (num == player.countCards("h")) {
        player.markAuto(skill, "hs");
      }
      if (num == 2) {
        player.markAuto(skill, "2");
      }
      if (num == player.countMark("xiangxue")) {
        player.markAuto(skill, "wang");
      }
      if ([1, 2, 3].includes(num)) {
        const result = await player.chooseTarget({
          prompt: `\u81F4\u7528\uFF1A\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272${get.cnNumber(num)}\u5F20\u724C\u6216\u70B9\u201C\u53D6\u6D88\u201D\u6478${get.cnNumber(num)}\u5F20\u724C`,
          filterTarget(card, player2, target) {
            return player2 != target && target.hasCards("he");
          },
          ai(target) {
            const { num: num2, player: player2 } = get.event();
            return get.effect(target, { name: "guohe_copy", position: "he" }, player2, player2) * num2 - get.effect(player2, { name: "draw" }, player2, player2) * num2;
          }
        }).set("num", num).forResult();
        if ((result == null ? void 0 : result.bool) && ((_b = result.targets) == null ? void 0 : _b.length)) {
          const target = result.targets[0];
          player.line(target);
          await player.discardPlayerCard({ target, forced: true, position: "he", selectButton: num });
        } else {
          await player.draw({ num });
        }
      } else {
        if (cards == null ? void 0 : cards.length) {
          await player.modedDiscard({ cards });
        }
      }
    },
    intro: {
      content(storage, player) {
        let str = "\u672C\u5C40\u6E38\u620F\u5DF2\u89E6\u53D1\u8FC7\uFF1A";
        if (storage.includes("hs")) {
          str += "[\u624B\u724C\u6570]";
        }
        if (storage.includes("2")) {
          str += "[2]";
        }
        if (storage.includes("wang")) {
          str += "[\u201C\u60D8\u201D\u6570]";
        }
        return str;
      }
    },
    hiddenCard(player, name) {
      const nums = [];
      if (!player.getStorage("zhiyong").includes("hs")) {
        nums.push(player.countCards("h"));
      }
      if (!player.getStorage("zhiyong").includes("2")) {
        nums.push(2);
      }
      if (!player.getStorage("zhiyong").includes("wang")) {
        nums.push(player.countMark("xiangxue"));
      }
      return name == "sha" && player.countCards("he") >= Math.min(...nums);
    },
    ai: {
      order: 5,
      respondSha: true,
      skillTagFilter(player, tag, arg) {
        if (arg == "respond") {
          return false;
        }
        const name = "sha";
        return lib.skill["zhiyong"].hiddenCard(player, name);
      },
      result: {
        player: 1
      }
    }
  },
  //那兔
  natulie: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      if (get.type(event.card) != "basic") {
        return false;
      }
      const num = Math.min(5, player.countHistory("useSkill", (evt) => evt.skill == "natulie") + 1);
      return true;
    },
    prompt2(event, player) {
      const num = Math.min(5, player.countHistory("useSkill", (evt) => evt.skill == "natulie") + 1);
      return `\u5C06\u624B\u724C\u8C03\u6574\u81F3${num}\uFF0C\u82E5\u4F60\u56E0\u6B64\u5F03\u7F6E\u4E86\u724C\uFF0C\u4F60\u53EF\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3`;
    },
    check(event, player) {
      const num = Math.min(5, player.countHistory("useSkill", (evt) => evt.skill == "natulie") + 1);
      return player.countCards("h") < num || player.countCards("h") - num <= 2 && game.hasPlayer((current) => get.damageEffect(current, player, player));
    },
    async content(event, trigger, player) {
      var _a, _b;
      const num = Math.min(
        5,
        player.countHistory("useSkill", (evt) => evt.skill == "natulie")
      );
      if (player.countCards("h") < num) {
        await player.drawTo(num);
      } else if (player.countCards("h") > num) {
        const result = await player.chooseToDiscard({ forced: true, position: "h", selectCard: player.countCards("h") - num }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
          const result2 = await player.chooseTarget({
            prompt: "\u70C8\uFF1A\u4F60\u53EF\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3",
            ai(target) {
              return get.damageEffect(target, get.player(), get.player());
            }
          }).forResult();
          if ((result2 == null ? void 0 : result2.bool) && ((_b = result2.targets) == null ? void 0 : _b.length)) {
            const target = result2.targets[0];
            player.line(target);
            await target.damage();
          }
        }
      }
    }
  },
  natuheng: {
    audio: 2,
    enable: ["chooseToUse", "chooseToRespond"],
    locked: false,
    mod: {
      cardUsable(card) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.natuheng) {
          return Infinity;
        }
      }
    },
    filter(event, player) {
      if (player.hasSkill("natuheng_round")) {
        return false;
      }
      return !player.hasCards("h", (card) => !get.is.damageCard(card)) && event.filterCard(get.autoViewAs({ name: "shan", isCard: true }, "unsure"), player, event) || !player.hasCards("h", (card) => get.is.damageCard(card)) && event.filterCard(get.autoViewAs({ name: "sha", isCard: true, storage: { natuheng: true } }, "unsure"), player, event);
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          if (!["sha", "shan"].includes(info[2])) {
            return false;
          }
          if (info[2] == "sha" && player.hasCards("h", (card) => get.is.damageCard(card))) {
            return false;
          }
          if (info[2] == "shan" && player.hasCards("h", (card) => !get.is.damageCard(card))) {
            return false;
          }
          return event.filterCard(
            get.autoViewAs(
              {
                name: info[2],
                nature: info[3],
                storage: { natuheng: true }
              },
              "unsure"
            ),
            player,
            event
          );
        });
        return ui.create.dialog("\u6052", [list, "vcard"]);
      },
      filter(button, player) {
        return _status.event.getParent().filterCard(
          {
            name: button.link[2],
            storage: { natuheng: true }
          },
          player,
          _status.event.getParent()
        );
      },
      check(button) {
        if (_status.event.getParent().type != "phase") {
          return 1;
        }
        const player = get.player();
        return player.getUseValue({
          name: button.link[2],
          nature: button.link[3],
          storage: { natuheng: true }
        });
      },
      backup(links, player) {
        return {
          audio: "natuheng",
          filterCard: () => false,
          selectCard: -1,
          popname: true,
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            storage: { natuheng: true }
          },
          log: false,
          async precontent(event, trigger, player2) {
            player2.logSkill("natuheng");
            event.getParent().addCount = false;
            player2.addTempSkill("natuheng_round", "roundStart");
          }
        };
      },
      prompt(links, player) {
        return "\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]);
      }
    },
    hiddenCard(player, name) {
      if (!lib.inpile.includes(name) || player.hasSkill("natuheng_round")) {
        return false;
      }
      return name == "shan" && !player.hasCards("h", (card) => !get.is.damageCard(card)) || name == "sha" && !player.hasCards("h", (card) => get.is.damageCard(card));
    },
    subSkill: {
      round: { charlotte: true, mark: true, intro: { content: "\u672C\u8F6E\u5DF2\u4F7F\u7528" } },
      backup: {}
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag) {
        const name = tag == "respondSha" ? "sha" : "shan";
        return get.info("natuheng").hiddenCard(player, name);
      },
      order: 1,
      result: {
        player: 1
      }
    }
  },
  natuxing: {
    audio: 2,
    locked: false,
    forced: true,
    trigger: {
      player: ["enterGame", "useCard"],
      global: "phaseBefore"
    },
    isXing(card) {
      const info = lib.card[card.name];
      if (!info || info.type != "trick" && info.type != "delay") {
        return false;
      }
      if (info.notarget) {
        return false;
      }
      return info.selectTarget != void 0;
    },
    filter(event, player) {
      if (event.name == "useCard") {
        return !player.hasCards("h", (card) => card.hasGaintag("natuxing"));
      }
      return event.name != "phase" || game.phaseNumber == 0;
    },
    async content(event, trigger, player) {
      if (trigger.name == "useCard") {
        trigger.directHit.addArray(game.players);
        game.log(trigger.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
      } else {
        const cards = [];
        for (let i = 0; i < ui.cardPile.childNodes.length; i++) {
          const card = ui.cardPile.childNodes[i];
          if (get.info(event.name).isXing(card) && !cards.map((card2) => get.name(card2)).includes(card.name)) {
            cards.push(card);
          }
        }
        if (cards.length) {
          await player.gain({ cards, animate: "draw", gaintag: [event.name] });
        }
      }
    },
    mod: {
      ignoredHandcard(card, player) {
        if (card.hasGaintag("natuxing")) {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (card.hasGaintag("natuxing")) {
          return false;
        }
      },
      cardEnabled(card, player) {
        const cards = [card];
        if (Array.isArray(card.cards)) {
          cards.addArray(card.cards);
        }
        if (cards == null ? void 0 : cards.some((card2) => card2.hasGaintag("natuxing"))) {
          return false;
        }
      },
      cardUsable(card, player) {
        if (!player.hasCards("h", (card2) => card2.hasGaintag("natuxing"))) {
          return Infinity;
        }
      },
      targetInRange(card, player) {
        if (!player.hasCards("h", (card2) => card2.hasGaintag("natuxing"))) {
          return true;
        }
      }
    },
    group: "natuxing_clear",
    subSkill: {
      clear: {
        audio: "natuxing",
        forced: true,
        trigger: { source: "damageSource" },
        usable(skill, player) {
          return player.countHistory("useCard", (evt) => get.is.damageCard(evt.card));
        },
        filter(event, player) {
          return player.hasCards("h", (card) => card.hasGaintag("natuxing"));
        },
        async content(event, trigger, player) {
          const card = player.getCards("h", (card2) => card2.hasGaintag("natuxing")).randomGet();
          player.removeGaintag("natuxing", card);
        }
      }
    }
  },
  natufu: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      if (get.type2(event.card) != "trick") {
        return false;
      }
      const bool1 = !player.hasCards("h", (card) => card.hasGaintag("natuxing") && card.name == event.card.name) && game.hasPlayer((current) => current.isMinHp(true) && current.isDamaged());
      const bool2 = !game.hasPlayer((current) => {
        if (current == player) {
          return false;
        }
        return current.hasAllHistory("useCard", (evt) => evt.card.name == event.card.name);
      });
      return bool1 || bool2;
    },
    prompt2(event, player) {
      let str = "", num = 1;
      const bool11 = !player.hasCards("h", (card) => card.hasGaintag("natuxing") && card.name == event.card.name);
      const bool1 = bool11 && game.hasPlayer((current) => current.isMinHp(true) && current.isDamaged());
      const bool2 = !game.hasPlayer((current) => {
        if (current == player) {
          return false;
        }
        return current.hasAllHistory("useCard", (evt) => evt.card.name == event.card.name);
      });
      if (bool11 && bool2) {
        num++;
      }
      if (bool1) {
        str += `\u4EE4\u4F53\u529B\u503C\u552F\u4E00\u6700\u5C0F\u7684\u89D2\u8272\u56DE\u590D${num}\u70B9\u4F53\u529B`;
      }
      if (bool2) {
        str += `\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u6210${num}\u70B9\u706B\u7130\u4F24\u5BB3`;
      }
      return str;
    },
    check(event, player) {
      let num = 1;
      let effect = 0;
      const bool11 = !player.hasCards("h", (card) => card.hasGaintag("natuxing") && card.name == event.card.name);
      const bool1 = bool11 && game.hasPlayer((current) => current.isMinHp(true) && current.isDamaged());
      const bool2 = !game.hasPlayer((current) => {
        if (current == player) {
          return false;
        }
        return current.hasAllHistory("useCard", (evt) => evt.card.name == event.card.name);
      });
      if (bool11 && bool2) {
        num++;
      }
      if (bool1) {
        const target = game.findPlayer((current) => current.isMinHp(true) && current.isDamaged());
        effect += get.recoverEffect(target, player, player) * num;
      }
      if (bool2) {
        const nums = game.filterPlayer().map((current) => get.damageEffect(current, player, player, "fire") * 2);
        nums.sort((a, b) => b - a);
        effect += nums[0];
      }
      return effect;
    },
    async content(event, trigger, player) {
      var _a;
      let num = 1;
      const bool11 = !player.hasCards("h", (card) => card.hasGaintag("natuxing") && card.name == trigger.card.name);
      const bool1 = bool11 && game.hasPlayer((current) => current.isMinHp(true) && current.isDamaged());
      const bool2 = !game.hasPlayer((current) => {
        if (current == player) {
          return false;
        }
        return current.hasAllHistory("useCard", (evt) => evt.card.name == trigger.card.name);
      });
      if (bool11 && bool2) {
        player.popup("\u4E58\u52BF");
        num++;
      }
      if (bool1) {
        const target = game.findPlayer((current) => current.isMinHp(true) && current.isDamaged());
        if (target == null ? void 0 : target.isIn()) {
          await target.recover(num);
        }
      }
      if (bool2) {
        const result = await player.chooseTarget({
          forced: true,
          prompt: `\u629A\uFF1A\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u6210${num}\u70B9\u706B\u7130\u4F24\u5BB3`,
          ai(target) {
            const player2 = get.player();
            return get.event().num * get.damageEffect(target, player2, player2, "fire");
          }
        }).set("num", num).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
          const target = result.targets[0];
          player.line(target);
          await target.damage(num, "fire");
        }
      }
    }
  },
  natuyi: {
    audio: 2,
    logAudio: (index) => typeof index == "number" ? `natuyi${index}.mp3` : 1,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => get.info("natuyi").filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return target.hasCards("he") && target != player;
    },
    selectTarget: [1, 2],
    multiline: true,
    multitarget: true,
    async content(event, trigger, player) {
      var _a, _b, _c, _d;
      const targets = event.targets;
      let cardx = [];
      await game.doAsyncInOrder(targets, async (target) => {
        var _a2;
        if (target.hasCards("he")) {
          const result2 = await target.chooseToGive({
            target: player,
            forced: true,
            position: "he",
            prompt: `${get.translation(player)}\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u4E49\u3011\uFF1A\u8BF7\u4EA4\u7ED9\u5176\u4E00\u5F20\u724C`,
            ai(card2) {
              const { player: player2, target: target2 } = get.event();
              if (get.attitude(player2, target2) > 0) {
                return 8 - get.value(card2);
              }
              return -get.value(card2);
            }
          }).set("target", player).forResult();
          if ((result2 == null ? void 0 : result2.bool) && ((_a2 = result2.cards) == null ? void 0 : _a2.length)) {
            const cards = result2.cards;
            cardx.addArray(cards);
          }
        }
      });
      cardx = player.getCards("he").filter((card2) => cardx.includes(card2));
      if (!cardx.length) {
        return;
      }
      game.broadcastAll((cardx2) => {
        cardx2.forEach((card2) => card2.addGaintag("natuyi"));
      }, cardx);
      let result;
      const colors = cardx.map((card2) => get.color(card2)).unique();
      const list = [];
      let card = get.autoViewAs({ name: "sha", storage: { natuyi: true } }, cardx);
      if (targets.some((target) => player.canUse(card, target, false, false))) {
        list.push("\u4F7F\u7528\u6740");
      }
      if (game.hasPlayer((current) => !targets.includes(current))) {
        list.push("\u5206\u914D\u724C");
      }
      if (!list.length) {
        return;
      }
      result = list.length > 1 ? await player.chooseControl({
        controls: list,
        prompt: "\u4E49\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879",
        ai() {
          return get.event().controls.slice().randomGet();
        }
      }).forResult() : { control: list[0] };
      player.logSkill(event.name, null, null, null, [2]);
      if ((result == null ? void 0 : result.control) == "\u4F7F\u7528\u6740") {
        const list2 = get.inpileVCardList((info) => {
          if (info[2] != "sha") {
            return false;
          }
          const card2 = get.autoViewAs({ name: info[2], nature: info[3], storage: { natuyi: true } }, cardx);
          return targets.some((target) => player.canUse(card2, target, false, false));
        });
        if (!list2.length) {
          return;
        }
        result = await player.chooseButton({
          createDialog: [`\u4E49\uFF1A\u9009\u62E9\u4E00\u5F20\u3010\u6740\u3011\u5BF9${get.translation(targets)}\u4F7F\u7528`, [list2, "vcard"]],
          forced: true,
          ai(button) {
            const card2 = get.autoViewAs({ name: button.link[2], nature: button.link[3], storage: { natuyi: true } }, get.event().cardx);
            return player.getUseValue(card2);
          }
        }).set("cardx", cardx).forResult();
        if (!(result == null ? void 0 : result.bool) || !((_a = result.links) == null ? void 0 : _a.length)) {
          return;
        }
        card = get.autoViewAs({ name: result.links[0][2], nature: result.links[0][3], storage: { natuyi: true } }, cardx);
        const next = player.chooseUseTarget(card, true, false, "nodistance", cardx, `\u8BF7\u9009\u62E9\u3010\u6740\u3011\u7684\u76EE\u6807\uFF08${get.translation(cardx)}\uFF09`).set("filterTarget", (card2, player2, target) => {
          return player2.canUse(card2, target, false, false) && get.event().targets.includes(target);
        }).set("targets", targets).set("oncard", () => {
          const targetx = _status.event.targets.filter((target) => get.event().targets.includes(target));
          targetx.forEach((target) => {
            target.addTempSkill(event.name + "_nouse");
            target.markAuto(event.name + "_nouse", colors);
          });
        });
        player.when({ global: ["useCardAfter", "useCardToExcluded", "eventNeutralized", "shaMiss", "useCardToEnd"] }).filter((evt) => {
          var _a2, _b2;
          return (_b2 = (_a2 = evt.card) == null ? void 0 : _a2.storage) == null ? void 0 : _b2.natuyi;
        }).step(async (event2, trigger2, player2) => {
          game.countPlayer((current) => {
            current.removeSkill("natuyi_nouse");
          });
        });
        await next.forResult();
      }
      if ((result == null ? void 0 : result.control) == "\u5206\u914D\u724C") {
        if (!game.hasPlayer((current) => !targets.includes(current) && player != current)) {
          player.addSkill(event.name + "_effect");
          return;
        }
        if (_status.connectMode) {
          game.broadcastAll(function() {
            _status.noclearcountdown = true;
          });
        }
        const given_map = {};
        while (cardx.some((card2) => !card2.hasGaintag("qiaoli_given"))) {
          result = await player.chooseCardTarget({
            filterCard(card2) {
              return get.event().cardx.includes(card2) && !card2.hasGaintag("qiaoli_given");
            },
            filterTarget(card2, player2, target) {
              return !get.event().targets.includes(target);
            },
            selectCard: [1, cardx.length],
            prompt: "\u4E49\uFF1A\u8BF7\u5206\u914D\u8FD9\u4E9B\u724C",
            forced: true,
            complexCard: true,
            ai1(card2) {
              var _a2;
              if (!((_a2 = ui.selected.cards) == null ? void 0 : _a2.length)) {
                return get.value(card2);
              }
              return 0;
            },
            ai2(target) {
              var _a2;
              const player2 = get.player();
              if (!((_a2 = ui.selected.cards) == null ? void 0 : _a2.length)) {
                return 0;
              }
              if (ui.selected.cards[0].name == "du") {
                return -get.attitude(player2, target);
              }
              return get.attitude(player2, target);
            }
          }).set("cardx", cardx).set("targets", targets).forResult();
          if (result.bool && ((_b = result.cards) == null ? void 0 : _b.length) && ((_c = result.targets) == null ? void 0 : _c.length)) {
            const {
              cards,
              targets: [target]
            } = result;
            player.addGaintag(cards, "qiaoli_given");
            const id = target.playerid;
            (_d = given_map[id]) != null ? _d : given_map[id] = [];
            given_map[id].addArray(cards);
          } else {
            break;
          }
        }
        if (_status.connectMode) {
          game.broadcastAll(function() {
            delete _status.noclearcountdown;
          });
          game.stopCountChoose();
        }
        const list2 = [];
        const loseCards = [];
        for (const i in given_map) {
          const source = (_status.connectMode ? lib.playerOL : game.playerMap)[i];
          const gain = given_map[source.playerid];
          player.line(source, "green");
          list2.push([source, gain]);
          loseCards.push(...gain);
          source.addSkill(event.name + "_effect");
        }
        await game.loseAsync({
          gain_list: list2,
          player,
          cards: loseCards,
          giver: player,
          animate: "giveAuto",
          gaintag: ["natuyi"]
        }).setContent("gaincardMultiple");
      }
    },
    ai: {
      order: 6,
      result: {
        player: 1,
        target: -1
      }
    },
    subSkill: {
      effect: {
        silent: true,
        popup: false,
        charlotte: true,
        trigger: { player: "useCardToPlayered" },
        filter(event, player) {
          var _a;
          if (!((_a = event.cards) == null ? void 0 : _a.length) || !event.cards.some((card) => get.color(card) == "black") || event.target == player) {
            return false;
          }
          return player.hasHistory("lose", (evt) => {
            if ((evt.relatedEvent || evt.getParent()) !== event.getParent()) {
              return false;
            }
            return Object.values(evt.gaintag_map).flat().includes("natuyi");
          });
        },
        logTarget: "target",
        async content(event, trigger, player) {
          const target = event.targets[0];
          target.addTempSkill("natuyi_fengyin");
          if (!player.hasCards("h", (card) => card.hasGaintag("natuyi"))) {
            player.removeSkill(event.name);
          }
        }
      },
      fengyin: {
        charlotte: true,
        inherit: "fengyin"
      },
      nouse: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u4E0D\u80FD\u4F7F\u7528$\u724C" },
        mod: {
          cardEnabled(card, player) {
            const cards = [card];
            if (Array.isArray(card.cards)) {
              cards.addArray(card.cards);
            }
            if (cards.length) {
              if (cards.map((card2) => get.color(card2)).unique().containsSome(...player.getStorage("natuyi_nouse"))) {
                return false;
              }
            }
          },
          cardSavable(card, player) {
            const cards = [card];
            if (Array.isArray(card.cards)) {
              cards.addArray(card.cards);
            }
            if (cards.length) {
              if (cards.map((card2) => get.color(card2)).unique().containsSome(...player.getStorage("natuyi_nouse"))) {
                return false;
              }
            }
          }
        }
      }
    }
  },
  //乐曹丕
  olweidai: {
    audio: 2,
    forced: true,
    trigger: { global: "useCardAfter" },
    filter(event, player) {
      var _a;
      return event.player.group == "wei" && ((_a = event.targets) == null ? void 0 : _a.includes(player));
    },
    async content(event, trigger, player) {
      var _a;
      await player.gainMaxHp();
      if (player.isMaxMaxHp()) {
        const num = player.maxHp - player.getHp();
        if (num > 0) {
          await player.loseMaxHp(num);
          await player.draw({ num });
          if (num >= game.players.length && game.hasPlayer((current) => current.group !== "wei")) {
            const result = await player.chooseTarget({
              prompt: "\u9B4F\u4EE3\uFF1A\u5C06\u4E00\u540D\u89D2\u8272\u7684\u52BF\u529B\u53D8\u66F4\u4E3A\u9B4F",
              forced: true,
              filterTarget(card, player2, target) {
                return target.group !== "wei";
              },
              ai(target) {
                return 1 + Math.random();
              }
            }).forResult();
            if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
              const target = result.targets[0];
              player.line(target);
              await target.changeGroup("wei");
            }
          }
        }
      }
    }
  },
  olliangzi: {
    audio: 2,
    forced: true,
    mod: {
      cardEnabled(card, player) {
        if (get.name(card) === "jiu") {
          return;
        }
        const hs = player.getCards("he", (card2) => get.type(card2) == "equip");
        if (get.type(card) == "equip" && "cards" in card && Array.isArray(card.cards) && card.cards.containsSome(...hs)) {
          return false;
        }
      },
      cardSavable(card, player) {
        if (get.name(card) === "jiu") {
          return;
        }
        const hs = player.getCards("he", (card2) => get.type(card2) == "equip");
        if (get.type(card) == "equip" && "cards" in card && Array.isArray(card.cards) && card.cards.containsSome(...hs)) {
          return false;
        }
      }
    },
    enable: "chooseToUse",
    filterCard(card) {
      return get.type(card) == "equip";
    },
    viewAsFilter(player) {
      return player.countCards("he", (card) => get.type(card) == "equip") > 0;
    },
    viewAs: {
      name: "jiu"
    },
    position: "he",
    prompt: "\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u5F53\u505A\u3010\u9152\u3011\u4F7F\u7528",
    check(card) {
      return 114514 - get.value(card);
    },
    ai: {
      order: 8,
      result: {
        player: 1
      }
    },
    group: "olliangzi_use",
    subSkill: {
      use: {
        forced: true,
        audio: "olliangzi",
        trigger: { player: "useCard" },
        filter(event, player) {
          if (get.name(event.card) !== "jiu") {
            return false;
          }
          const index = player.getHistory("useCard", (evt) => get.name(evt.card) == "jiu").indexOf(event);
          const num = game.countPlayer((current) => current.group === "wei");
          return index < num && event.addCount !== false;
        },
        async content(event, trigger, player) {
          trigger.addCount = false;
          const stat = trigger.player.getStat("card"), name = trigger.card.name;
          if (typeof stat[name] == "number" && stat[name] > 0) {
            stat[name]--;
          }
        }
      }
    }
  },
  // 魔周瑜
  yiran: {
    audio: 2,
    trigger: { player: "damageBegin3" },
    forced: true,
    filter(event, player) {
      return event.hasNature("fire");
    },
    async content(event, trigger, player) {
      trigger.num++;
    },
    ai: {
      neg: true,
      effect: {
        target(card, player, target, current) {
          if (get.tag(card, "fireDamage") && current < 0) {
            return 2;
          }
        }
      }
    }
  },
  //粘兽
  olsuizhong: {
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return player.getHp() <= 1 && player.getHistory("damage").indexOf(event) === 0;
    },
    forced: true,
    async content(event, trigger, player) {
      var _a;
      (_a = lib.skill.olsuizhong) == null ? void 0 : _a.changeSkin(player, event.name);
      await player.recover();
      const targets = game.filterPlayer((target) => {
        if (target === player) return false;
        return get.mode() === "identity" || player.getEnemies().includes(target);
      }).sortBySeat();
      if (targets.length > 0) {
        player.line(targets);
        for (const target of targets) {
          await player.discardPlayerCard(target, "h", true);
        }
      }
    },
    changeSkin(player, name) {
      player.storage[name] = true;
      const num = player.storage.olsuizhong + player.storage.olsuizhong + player.storage.olfuyou - 1;
      if (num > 0) {
        player.changeSkin({ characterName: "ol_re_nianshou" }, `ol_re_nianshou_level${num}`);
      }
    }
  },
  olnianyi: {
    mod: {
      targetInRange(card, player) {
        if (card) {
          return true;
        }
      }
    },
    trigger: {
      player: "phaseZhunbeiBegin",
      global: "phaseAfter"
    },
    filter(event, player) {
      if (event.name === "phaseZhunbei") {
        return player.countDiscardableCards(player, "j") > 0;
      }
      if (event.player === player || !game.hasPlayer((target) => {
        if (target === player) return false;
        return get.mode() === "identity" || player.getEnemies().includes(target);
      })) {
        return false;
      }
      let num = 0;
      player.getHistory("lose", (evt) => {
        num += evt.cards2.length;
      });
      return num >= 3;
    },
    logTarget(event, player) {
      return event.name === "phase" ? game.filterPlayer((target) => {
        if (target === player) return false;
        return get.mode() === "identity" || player.getEnemies().includes(target);
      }).sortBySeat() : [player];
    },
    forced: true,
    async content(event, trigger, player) {
      var _a;
      (_a = lib.skill.olsuizhong) == null ? void 0 : _a.changeSkin(player, event.name);
      if (trigger.name === "phaseZhunbei") {
        await player.discard(player.getDiscardableCards(player, "j").randomGets(2));
      } else {
        for (const target of event.targets) {
          await target.damage();
        }
      }
    }
  },
  olfuyou: {
    trigger: {
      player: "useCard",
      source: "damageSource"
    },
    filter(event, player) {
      var _a;
      if (event.name === "damage" && event.getParent().type !== "card") {
        return false;
      }
      if (get.color(event.card) !== "red" || get.type(event.card) !== "trick") {
        return false;
      }
      return event.name === "useCard" ? (_a = lib.skill.dcshixian) == null ? void 0 : _a.filterx(event) : !player.hasSkill("olfuyou_used");
    },
    forced: true,
    async content(event, trigger, player) {
      var _a;
      (_a = lib.skill.olsuizhong) == null ? void 0 : _a.changeSkin(player, event.name);
      if (trigger.name === "useCard") {
        trigger.effectCount++;
        game.log(trigger.card, "\u989D\u5916\u7ED3\u7B97\u4E00\u6B21");
      } else {
        player.addTempSkill("olfuyou_used");
        await player.draw();
      }
    },
    subSkill: {
      used: { charlotte: true }
    }
  },
  //乐诸葛亮
  oljiangwu: {
    audio: 2,
    forced: true,
    //要自定义战法池子的可以改这个（）
    zhanfaMap: (() => {
      const list = lib.zhanfa.getList();
      const map = Object.groupBy(list, (i) => lib.zhanfa.getRarity(i, true));
      return map;
    })(),
    trigger: { global: ["roundStart", "roundEnd"] },
    filter(event, player) {
      if (event.name == "phase") {
        return game.roundNumber == 1;
      }
      return true;
    },
    async content(event, trigger, player) {
      const isFirst = trigger.name == "phase";
      const targets = [player];
      const locals = targets.slice();
      const humans = targets.filter((current) => current === game.me || current.isOnline());
      locals.removeArray(humans);
      const map = get.info(event.name).zhanfaMap;
      const shopMap = /* @__PURE__ */ new Map();
      targets.forEach((target) => {
        shopMap.set(target, {
          rare: map["rare"].concat(map["common"]).filter((i) => !player.hasZhanfa(i)).randomGets(2),
          epic: map["epic"].filter((i) => !player.hasZhanfa(i)).randomGets(2),
          legend: map["legend"].filter((i) => !player.hasZhanfa(i)).randomGets(2)
        });
      });
      const videoId = lib.status.videoId++;
      const chooseButton = (player2, shopMap2, isFirst2, videoId2) => {
        const map2 = shopMap2.get(player2);
        const dialog = ui.create.dialog(
          ...[
            [[`\u8BB2\u6B66\uFF1A${isFirst2 ? "\u83B7\u5F97\u4E09\u4E2A\u4E0D\u540C\u4EF7\u503C\u7684\u6218\u6CD5" : "\u8BF7\u9009\u62E9\u8981\u8D2D\u4E70\u7684\u6218\u6CD5"}`], "addNewRow"],
            [
              (dialog2) => {
                const getCost2 = (rarity) => {
                  return { rare: 1, epic: 2, legend: 3 }[rarity];
                };
                const column = 6;
                const contentx = ui.create.div(".content", dialog2.content);
                contentx.css({
                  width: "fit-content",
                  margin: "auto",
                  //grid布局
                  display: "grid",
                  gridTemplateColumns: `repeat(${column}, 1fr)`
                  //flex布局
                  /*display: "flex",
                  justifyContent: "center",
                  flexWrap: "wrap",*/
                });
                for (const rarity in map2) {
                  for (const id of map2[rarity]) {
                    const div = ui.create.div(".buttons", contentx);
                    const button = ui.create.button([`zf_${rarity}`, null, id], "vcard", div);
                    div.css({
                      //flex布局要加上这个width
                      //width: "fit-content",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center"
                    });
                    button.style.setProperty("opacity", "1");
                    const cost = getCost2(rarity);
                    const purchase = ui.create.button([[cost, rarity, id, button], `${cost}\u864E\u7B26`], "tdnodes", div);
                    dialog2.buttons = dialog2.buttons.concat([purchase]);
                  }
                }
              },
              "handle"
            ]
          ]
        );
        dialog.videoId = videoId2;
        if (player2 != game.me) {
          dialog.style.display = "none";
        }
        const next = player2.chooseButton({
          dialog,
          filterButton(button) {
            const { isFirst: isFirst3, player: player3, selectedZhanfa } = get.event();
            const [cost, rarity, id] = button.link;
            if (isFirst3) {
              return !selectedZhanfa.some((i) => i.link[1] == rarity);
            } else if (player3.hasMark("olxinghan_nocost")) {
              return true;
            } else {
              return player3.countMark("danqi_hufu") >= cost;
            }
          },
          ai(button) {
            const val = get.value({ name: button.link[2] });
            if (get.event().isFirst) {
              return val;
            }
            return val - 6;
          },
          processAI() {
            const { dialog: dialog2 } = get.event();
            let result = { bool: false, links: [] };
            game.check();
            while (ai.basic.chooseButton(get.event().ai)) {
              ui.click.ok();
              if (get.selectableButtons().length) {
                game.check();
              } else {
                break;
              }
            }
            const { selectedZhanfa } = get.event();
            if (selectedZhanfa.length) {
              result = { buttons: selectedZhanfa, confirm: "ok", bool: true, links: selectedZhanfa.map((i) => i.link.slice(1, 3)) };
            }
            return result;
          },
          selectButton: 1,
          forced: isFirst2
        });
        next.set("closeDialog", false);
        next.set("goon", !isFirst2 ? () => true : (event2) => event2.selectedZhanfa.length < 3);
        next.set("_global_waiting", true);
        next.set("isFirst", isFirst2);
        next.set("selectedZhanfa", []);
        next.set("custom", {
          //覆盖点击逻辑实现一个chooseButton事件多次点击确认
          replace: {
            window() {
            },
            button(button) {
              if (!_status.event.isMine()) {
                return;
              }
              if (button.classList.contains("selectable") == false) {
                return;
              }
              if (button.classList.contains("selected")) {
                ui.selected.buttons.remove(button);
                button.classList.remove("selected");
              } else {
                button.classList.add("selected");
                ui.selected.buttons.add(button);
              }
              game.check();
            },
            confirm(bool) {
              const event2 = get.event();
              const resume = () => {
                if (ui.confirm) {
                  ui.confirm.close();
                }
                event2.result = {
                  buttons: event2.selectedZhanfa.slice(),
                  /*cards: ui.selected.cards.slice(),
                  targets: ui.selected.targets.slice(),*/
                  confirm: "ok",
                  bool: true,
                  links: event2.selectedZhanfa.map((i) => i.link.slice(1, 3))
                };
                game.uncheck();
                game.resume();
              };
              if (bool == true) {
                const { player: player3, goon, dialog: dialog2, isFirst: isFirst3 } = event2;
                const button = ui.selected.buttons.slice().reverse()[0];
                if (button && !event2.selectedZhanfa.includes(button)) {
                  const [cost, rarity, id, buttonx] = button.link;
                  event2.selectedZhanfa.add(button);
                  dialog2.buttons.remove(button);
                  ui.selected.buttons.remove(button);
                  button.classList.add("unselectable");
                  button.classList.remove("selectable");
                  button.classList.add("selected");
                  button.innerHTML = "<span>\u5DF2\u8D2D\u4E70</span>";
                  buttonx.style.setProperty("opacity", "0.5");
                  if (game.online) {
                    game.send("tempResult", button.link.slice(1, 3));
                  } else {
                    if (!isFirst3) {
                      if (player3.hasMark("olxinghan_nocost")) {
                        player3.removeMark("olxinghan_nocost", 1, false);
                      } else {
                        player3.removeMark("danqi_hufu", cost);
                      }
                    }
                    player3.addZhanfa(id);
                  }
                }
                if (!goon(event2) || !button) {
                  resume();
                } else {
                  if (ui.confirm) {
                    ui.confirm.close();
                  }
                  game.check();
                }
              } else {
                resume();
              }
            }
          },
          add: {}
        });
        return next;
      };
      const send = (chooseButton2, ...args2) => {
        chooseButton2(...args2);
        game.resume();
      };
      event._global_waiting = true;
      let time = 1e4;
      if (lib.configOL && lib.configOL.choose_timeout) {
        time = parseInt(lib.configOL.choose_timeout) * 1e3;
      }
      targets.forEach((current) => current.showTimer(time));
      const gainMap = /* @__PURE__ */ new Map();
      const args = [shopMap, isFirst, videoId];
      const getCost = (rarity) => {
        return { rare: 1, epic: 2, legend: 3 }[rarity];
      };
      const solve = function(resolve, reject) {
        return (result, player2) => {
          if (Array.isArray(result)) {
            const [rarity, id] = result;
            if (!isFirst) {
              if (player2.hasMark("olxinghan_nocost")) {
                player2.removeMark("olxinghan_nocost", 1, false);
              } else {
                player2.removeMark("danqi_hufu", getCost(rarity));
              }
            }
            gainMap.set(player2, (gainMap.get(player2) || []).concat([result]));
            player2.addZhanfa(id);
          } else if (result == "ai") {
            if (isFirst) {
              const unselected = ["rare", "epic", "legend"].removeArray(gainMap.get(player2).map((i) => i[0]));
              const map2 = shopMap.get(player2);
              if (unselected.length) {
                unselected.forEach((i) => {
                  const id = map2[i].randomGet();
                  gainMap.set(player2, (gainMap.get(player2) || []).concat([[lib.zhanfa.getRarity(id)], id]));
                  player2.addZhanfa(id);
                });
              }
            }
            resolve();
          } else {
            gainMap.set(player2, result.links);
            resolve();
          }
        };
      };
      await Promise.all(
        //人机先行
        locals.randomSort().concat(humans).map((current) => {
          return new Promise((resolve, reject) => {
            const solver = solve(resolve, reject);
            if (current.isOnline()) {
              current.send(send, chooseButton, current, ...args);
              current.wait(solver);
            } else {
              const next = chooseButton(current, ...args);
              if (current == game.me) {
                if (_status.connectMode) {
                  game.me.wait(solver);
                }
                return next.forResult().then((result) => {
                  if (_status.connectMode) {
                    game.me.unwait(result);
                  } else {
                    solver(result, current);
                  }
                });
              } else {
                return next.forResult().then((result) => solver(result, current));
              }
            }
          });
        })
      ).catch(() => {
      });
      game.broadcastAll("closeDialog", videoId);
      delete event._global_waiting;
      targets.forEach((current) => current.hideTimer());
    },
    //多个chooseButton的写法
    /*async content(event, trigger, player) {
    	const isFirst = trigger.name != "phase";
    	const map = get.info(event.name).zhanfaMap;
    	const gainMap = {
    		rare: map["rare"]
    			.concat(map["common"])
    			.filter(i => !player.hasZhanfa(i))
    			.randomGets(2),
    		epic: map["epic"].filter(i => !player.hasZhanfa(i)).randomGets(2),
    		legend: map["legend"].filter(i => !player.hasZhanfa(i)).randomGets(2),
    	};
    	//适配单人控制（）
    	if (player.isUnderControl()) {
    		game.swapPlayerAuto(player);
    	}
    	const videoId = lib.status.videoId++;
    	const createDialog = (player, isFirst, gainMap, videoId) => {
    		const dialog = ui.create.dialog(
    			...[
    				[[`讲武：${!isFirst ? "获得三个不同价值的战法" : "请选择要购买的战法"}`], "addNewRow"],
    				[
    					dialog => {
    						const getCost = rarity => {
    							return { rare: 1, epic: 2, legend: 3 }[rarity];
    						};
    						const column = 6;
    						const contentx = ui.create.div(".content", dialog.content);
    						contentx.css({
    							display: "grid",
    							gridTemplateColumns: `repeat(${column}, 1fr)`,
    							width: "fit-content",
    							margin: "0 auto",
    							justifyItems: "center",
    							alignItems: "start",
    						});
    						for (const i in gainMap) {
    							for (const j of gainMap[i]) {
    								const div = ui.create.div(".buttons", contentx);
    								const button = ui.create.button([`zf_${i}`, null, j], "vcard", div);
    								div.css({
    									display: "flex",
    									flexDirection: "column",
    									alignItems: "center",
    								});
    								button.style.setProperty("opacity", "1");
    								const cost = getCost(i);
    								const purchase = ui.create.button([[cost, i, j, button], `${cost}虎符`], "tdnodes", div);
    								dialog.buttons = dialog.buttons.concat([purchase]);
    							}
    						}
    					},
    					"handle",
    				],
    			]
    		);
    		dialog.videoId = videoId;
    		if (player != game.me) {
    			dialog.style.display = "none";
    		}
    		return dialog;
    	};
    	if (player.isOnline2()) {
    		player.send(createDialog, player, isFirst, gainMap, videoId);
    	} else {
    		createDialog(player, isFirst, gainMap, videoId);
    	}
    	const selectedRarity = [];
    	while (true) {
    		const result = await player
    			.chooseButton({
    				forced: !isFirst,
    				filterButton(button) {
    					const { isFirst, player, selectedRarity } = get.event();
    					const [cost, rarity] = button.link;
    					if (!isFirst) {
    						return !selectedRarity.includes(rarity);
    					} else if (player.hasMark("olxinghan_nocost")) {
    						return true;
    					} else {
    						return player.countMark("danqi_hufu") >= cost;
    					}
    				},
    				ai(button) {
    					const val = get.value({ name: button.link[2] });
    					if (!get.event().isFirst) {
    						return val;
    					}
    					return val - 6;
    				},
    			})
    			.set("dialog", videoId)
    			.set("closeDialog", false)
    			.set("selectedRarity", selectedRarity)
    			.set("isFirst", isFirst)
    			.set("custom", {
    				add: {
    					confirm(bool) {
    						const event = get.event();
    						const { dialog, result } = event;
    						if (bool && result.buttons && result.buttons.length) {
    							const button = result.buttons[0];
    							const [cost, rarity, id, buttonx] = button.link;
    							dialog.buttons.remove(button);
    							button.classList.add("selected");
    							button.innerHTML = "<span>已购买</span>";
    							buttonx.style.setProperty("opacity", "0.5");
    						}
    					},
    				},
    				replace: {
    					window() {},
    				},
    			})
    			.forResult();
    		if (result.bool && result.links && result.links.length) {
    			const { links } = result;
    			const [cost, rarity, id] = result.links[0];
    			if (!isFirst) {
    				selectedRarity.add(rarity);
    			} else if (player.hasMark("olxinghan_nocost")) {
    				player.removeMark("olxinghan_nocost", 1, false);
    			} else {
    				player.removeMark("danqi_hufu", cost);
    			}
    			player.addZhanfa(id);
    			if (selectedRarity.length >= 3) {
    				break;
    			}
    		} else {
    			break;
    		}
    	}
    	game.broadcastAll("closeDialog", videoId);
    },*/
    group: ["oljiangwu_hufu"],
    subSkill: {
      hufu: {
        audio: "oljiangwu",
        forced: true,
        trigger: { global: "phaseEnd" },
        async content(event, trigger, player) {
          player.addMark("danqi_hufu");
        }
      }
    }
  },
  olxinghan: {
    audio: 2,
    limited: true,
    enable: "phaseUse",
    filter(event, player) {
      return player.getStorage("zhanfa").length > 0;
    },
    chooseButton: {
      dialog(event, player) {
        const dialog = ui.create.dialog("\u5174\u6C49\uFF1A\u8BF7\u9009\u62E9\u8981\u79FB\u53BB\u7684\u6218\u6CD5", "hidden");
        dialog.add([player.getStorage("zhanfa").map((i) => [lib.zhanfa.getRarity(i), null, i]), "vcard"]);
        return dialog;
      },
      select: [1, Infinity],
      check(button) {
        const card = { name: button.link[2] };
        if (ui.selected.buttons.length < 2) {
          return 7.5 - get.value(card);
        } else {
          return 6 - get.value(card);
        }
      },
      backup(links, player) {
        return {
          links: links.map((i) => i[2]),
          audio: "olxinghan",
          skillAnimation: true,
          animationColor: "orange",
          async content(event, trigger, player2) {
            player2.awakenSkill("olxinghan");
            const { links: links2 } = get.info(event.name);
            links2.forEach((i) => player2.removeZhanfa(i));
            player2.addMark("olxinghan_nocost", links2.length, false);
            ["zf_dongfeng", "zf_qiaoqi"].slice(0, links2.length).forEach((i) => player2.addZhanfa(i));
          }
        };
      }
    },
    ai: {
      combo: "oljiangwu",
      order: 10,
      result: {
        player: 1
      }
    },
    subSkill: {
      nocost: {
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u8D2D\u4E70\u7684\u4E0B#\u4E2A\u6218\u6CD5\u65E0\u6D88\u8017"
        }
      },
      backup: {}
    }
  },
  //宫百万
  dchaoshi: {
    trigger: {
      global: ["phaseEnd"]
    },
    forced: true,
    filter(event, player) {
      return player.getExpansions("dchaoshi").reduce((num, card) => {
        return num + get.number(card);
      }, 0) >= 100;
    },
    async content(event, trigger, player) {
      const cards = player.getExpansions(event.name);
      await player.gain(cards, "gain2");
      player.insertPhase();
    },
    intro: {
      markcount(storage, player, skill) {
        const cards = player.getExpansions(skill);
        return cards.reduce((num, card) => {
          return num + get.number(card);
        }, 0);
      },
      content: "expansion"
    },
    group: ["dchaoshi_effect"],
    subSkill: {
      effect: {
        trigger: {
          player: ["damageEnd"],
          source: ["damageSource"]
        },
        forced: true,
        async content(event, trigger, player) {
          await player.draw();
          const { cards } = await player.chooseCard("he", "\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A", true).forResult();
          const next = player.addToExpansion(cards, "give", player);
          next.gaintag.add("dchaoshi");
          await next;
        }
      }
    }
  },
  //美腿之神
  dcshentui: {
    mod: {
      attackRange(player, num) {
        return num + player.countMark("dcshentui");
      },
      targetInRange(card, player) {
        if (get.name(card, false) == "sha" && get.number(card, false) > player.getAttackRange()) {
          return true;
        }
      },
      cardUsable(card, player) {
        if (get.name(card, false) == "sha" && get.number(card, false) < player.getAttackRange()) {
          return Infinity;
        }
      }
    },
    intro: {
      markcount: "mark",
      content: "\u653B\u51FB\u8303\u56F4+#"
    },
    markimage: "image/card/attackRange.png",
    usable: 1,
    enable: "phaseUse",
    async content(event, trigger, player) {
      player.addMark(event.name, 1, false);
      const card = get.autoViewAs({ name: "sha", isCard: true });
      if (player.hasUseTarget(card, void 0, false)) {
        await player.chooseUseTarget(card, true, false);
      }
    },
    ai: {
      order: 4,
      result: {
        player(player, target) {
          return player.hasValueTarget({ name: "sha", isCard: true }, void 0, false) ? 1 : 0;
        }
      }
    },
    group: ["dcshentui_effect"],
    subSkill: {
      effect: {
        trigger: {
          player: "useCard1"
        },
        forced: true,
        locked: false,
        filter(event, player) {
          const num = get.number(event.card);
          return event.card.name == "sha" && typeof num == "number" && num != player.getAttackRange();
        },
        async content(event, trigger, player) {
          const num = player.getAttackRange();
          const number = get.number(trigger.card);
          if (number < num) {
            trigger.directHit.addArray(game.players);
            if (trigger.addCount !== false) {
              trigger.addCount = false;
              const stat = player.getStat().card, name = trigger.card.name;
              if (typeof stat[name] == "number") {
                stat[name]--;
              }
              game.log(trigger.card, "\u4E0D\u8BA1\u5165\u6B21\u6570");
            }
          } else if (number > num) {
            trigger.baseDamage += 1;
          }
        }
      }
    }
  },
  dcxurui: {
    trigger: {
      player: "phaseEnd"
    },
    forced: true,
    filter(event, player) {
      return !player.hasHistory("sourceDamage");
    },
    async content(event, trigger, player) {
      await player.draw(Math.min(5, player.getAttackRange()));
    }
  },
  //逆转之神
  dcfanzhuan: {
    audio: 1,
    trigger: {
      global: ["phaseBegin"]
    },
    round: 1,
    check: (event, player) => player.getHp() < player.getDamagedHp(),
    async content(event, trigger, player) {
      let hp = player.hp;
      let damageHp = player.getDamagedHp();
      let num = hp - damageHp;
      if (num != 0) {
        const numx = Math.abs(num);
        await player[num > 0 ? "loseHp" : "recover"](numx);
        await player.draw(numx);
      }
    }
  },
  dcniyun: {
    audio: 1,
    mod: {
      cardUsable(card, player, num) {
        if (card.name == "sha") {
          return num + player.getDamagedHp();
        }
      },
      attackRange(player, num) {
        return num + player.getDamagedHp();
      }
    }
  },
  //睡眠之神
  dckeshui: {
    trigger: {
      player: ["phaseAnyBefore"]
    },
    usable: 1,
    check(event, player) {
      if (event.name == "phaseJudge") {
        return player.countCards("j") > 0;
      }
      if (event.name == "phaseDiscard") {
        return player.needsToDiscard();
      }
      return false;
    },
    filter(event, player) {
      return !["phaseZhunbei", "phaseJieshu"].includes(event.name) && !event.skipped;
    },
    prompt2(event, player) {
      return `\u8DF3\u8FC7${get.translation(event.name)}\uFF0C\u7136\u540E\u4F60\u4F7F\u7528\u724C\u5806\u9876\u4E00\u5F20\u724C\uFF0C\u6B64\u724C\u7ED3\u7B97\u540E\u5BF9\u968F\u673A\u4E00\u4E2A\u76EE\u6807\u989D\u5916\u7ED3\u7B97\u4E00\u6B21\uFF0C\u82E5\u6B64\u724C\u4E0D\u53EF\u4F7F\u7528\uFF0C\u4F60\u83B7\u5F97\u6B64\u724C\u5E76\u8DF3\u8FC7\u672C\u56DE\u5408\u4F60\u7684\u4E0B\u4E2A\u9636\u6BB5\u4E14\u53EF\u518D\u6B21\u53D1\u52A8\u6B64\u6280\u80FD`;
    },
    async content(event, trigger, player) {
      var _a, _b;
      trigger.cancel();
      let card = get.cards(1, true)[0];
      if (player.hasUseTarget(card, void 0, false) || get.info(card).notarget && lib.filter.cardEnabled(card, player)) {
        let next = player.chooseUseTarget(card, true, false);
        await next;
        let cardx = get.autoViewAs({ name: card.name });
        let useEvent = (_a = player.getHistory("useCard", (evt) => evt.getParent() == next)) == null ? void 0 : _a[0];
        if (((_b = useEvent == null ? void 0 : useEvent.targets) == null ? void 0 : _b.length) && ["basic", "trick"].includes(get.type(card))) {
          let useNext = player.useCard(cardx, useEvent.targets.slice().randomGet(), false).set("animate", false).set("throw", false);
          useNext.set("_triggered", null);
          await useNext;
        }
      } else {
        await player.gain(card, "draw");
        player.addTempSkill("dckeshui_effect");
        player.getStat().triggerSkill.dckeshui--;
      }
    },
    subSkill: {
      effect: {
        trigger: {
          player: ["phaseAnyBefore"]
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          player.removeSkill(event.name);
          trigger.cancel();
        }
      }
    }
  },
  //变幻之神
  dcbaibian: {
    trigger: {
      player: ["damageEnd", "phaseBegin"]
    },
    forced: true,
    locked: false,
    skillList: ["dcshentui", "dcxurui", "dchaoshi", "dcniyun", "dcfanzhuan", "dckeshui", "dchuibian", "dcweiqu", "dcmaimeng", "dczuandai", "dcgunyuan", "quanjia", "xuyuan", "xiaomian"],
    filter(event, player) {
      return get.info("dcbaibian").skillList.some((skill) => !player.hasSkill(skill, null, false, false));
    },
    async content(event, trigger, player) {
      let skill = get.info("dcbaibian").skillList.filter((skill2) => !player.hasSkill(skill2, null, false, false)).randomGet();
      await player.addTempSkills(skill, { player: "phaseAfter" });
    }
  },
  //抉择之神
  dchuibian: {
    audio: 2,
    enable: "phaseUse",
    filterTarget: (card, player, target) => {
      return target.countCards("h") > 0;
    },
    selectTarget: 2,
    multitarget: true,
    multiline: true,
    filter(event, player) {
      return game.countPlayer((curr) => curr.countCards("h") > 0) > 1;
    },
    async content(event, trigger, player) {
      var _a, _b;
      let cards = [];
      await game.doAsyncInOrder(
        event.targets,
        async (target, index) => {
          if (index > 0 && cards.length == 0) {
            return;
          }
          let result = await player.choosePlayerCard("h", target, true).forResult();
          if (result.bool) {
            cards.push(result.cards[0]);
          }
        },
        () => 0
      );
      if (cards.length > 1) {
        let bool = get.color(cards[0]) == get.color(cards[1]);
        let result = await player.chooseControl(["\u4E00\u6837", "\u4E0D\u4E00\u6837"]).set("prompt", "\u731C\u6D4B\u4E24\u5F20\u724C\u989C\u8272\u662F\u5426\u4E00\u6837").forResult();
        if (result.control == "\u4E00\u6837" && bool || result.control == "\u4E0D\u4E00\u6837" && !bool) {
          (_a = get.owner(cards[0])) == null ? void 0 : _a.$giveAuto(cards[0], player);
          (_b = get.owner(cards[1])) == null ? void 0 : _b.$giveAuto(cards[1], player);
          await player.gain(cards);
          await player.showCards(cards);
        } else {
          player.tempBanSkill(event.name);
          await game.loseAsync({
            lose_list: [
              [event.targets[0], [cards[0]]],
              [event.targets[1], [cards[1]]]
            ],
            discarder: player
          }).setContent("discardMultiple");
        }
      }
    },
    ai: {
      order: 5,
      result: {
        target: -1
      }
    }
  },
  //委屈之神
  dcweiqu: {
    audio: 2,
    trigger: {
      target: "useCardToTarget"
    },
    filter(event, player) {
      return event.targets.length == 1 && event.cards.length > 0 && player.countCards("he") > 0;
    },
    async cost(event, trigger, player) {
      let result = await player.chooseButton([
        "\u9009\u62E9\u4E00\u9879",
        [
          [
            ["e", "\u5F03\u7F6E\u88C5\u5907\u533A\u6240\u6709\u724C\u5E76\u4EE4\u6B64\u724C\u65E0\u6548"],
            ["h", "\u5F03\u7F6E\u6240\u6709\u624B\u724C\u5E76\u6478\u7B49\u91CF\u724C"]
          ],
          "textbutton"
        ]
      ]).set("filterButton", (button) => {
        return player.countCards(button.link) > 0;
      }).set("ai", (button) => {
        let player2 = get.player();
        if (button.link == "e") {
          return player2.getCards("e").reduce((value, card) => {
            return value += get.equipValue(card, player2);
          }, 0);
        }
        return 10 - player2.getCards("h").reduce((value, card) => {
          return value += get.value(card, player2);
        }, 0);
      }).forResult();
      event.result = {
        bool: result.bool,
        cost_data: result.links
      };
    },
    usable: 2,
    async content(event, trigger, player) {
      var _a;
      if (event.cost_data[0] == "e") {
        let cards = player.getCards("e");
        await player.modedDiscard(cards);
        game.log(trigger.card, "\u88AB\u65E0\u6548\u4E86");
        trigger.getParent().all_excluded = true;
        player.addTempSkill("dcweiqu_e");
      } else {
        let cards = player.getCards("h");
        const result = await player.modedDiscard(cards).forResult();
        if ((_a = result.cards) == null ? void 0 : _a.length) {
          await player.draw(result.cards.length);
        }
        player.addTempSkill("dcweiqu_h");
      }
      if (player.hasSkill("dcweiqu_e") && player.hasSkill("dcweiqu_h")) {
        await player.draw(2);
      }
    },
    subSkill: {
      e: { charlotte: true },
      h: { charlotte: true }
    }
  },
  //可爱之神
  dcmaimeng: {
    trigger: { player: "changeHpAfter" },
    filter(event, player) {
      return event.changedHp != 0;
    },
    async cost(event, trigger, player) {
      let num = player.getHistory("useSkill", (evt) => evt.skill == event.skill).length + 1;
      let result = await player.chooseButton([
        "\u9009\u62E9\u4E00\u9879",
        [
          [
            ["draw", `\u6478${num}\u5F20\u724C\u5E76\u9632\u6B62\u672C\u56DE\u5408\u4F60\u4E0B\u6B21\u53D7\u5230\u7684\u4F24\u5BB3`],
            ["give", `\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4EA4\u7ED9\u4F60${num}\u5F20\u724C\u4E14\u5176\u672C\u56DE\u5408\u4F7F\u7528\u7684\u4E0B\u4E00\u5F20\u724C\u65E0\u6548`]
          ],
          "textbutton"
        ]
      ]).set("ai", (button) => {
        let event2 = get.event();
        let player2 = get.player();
        let give = game.hasPlayer((curr) => curr.countCards("he") >= event2.num && get.attitude(player2, curr) < 0);
        if (button.link == "give" && give) {
          return 2;
        }
        return 1;
      }).forResult();
      event.result = {
        bool: result.bool,
        cost_data: result.links
      };
    },
    async content(event, trigger, player) {
      var _a;
      let num = player.getHistory("useSkill", (evt) => evt.skill == event.name).length;
      if (event.cost_data[0] == "draw") {
        await player.draw(num);
        player.addTempSkill("dcmaimeng_effect");
      } else {
        let result = await player.chooseTarget(`\u5356\u840C\uFF1A\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4EA4\u7ED9\u4F60${num}\u5F20\u724C`).set("filterTarget", lib.filter.notMe).forResult();
        let target = (_a = result.targets) == null ? void 0 : _a[0];
        if (target) {
          player.line(target);
          await target.chooseToGive(player, num, true, "he");
          await target.addTempSkill("dcmaimeng_deEffect");
        }
      }
    },
    subSkill: {
      effect: {
        trigger: { player: "damageBegin4" },
        marktext: "\u840C",
        intro: { content: "\u9632\u6B62\u672C\u56DE\u5408\u4E0B\u4E00\u6B21\u53D7\u5230\u7684\u4F24\u5BB3" },
        onremove: true,
        charlotte: true,
        forced: true,
        mark: true,
        async content(event, trigger, player) {
          player.removeSkill(event.name);
          trigger.cancel();
        }
      },
      deEffect: {
        trigger: { player: "useCard" },
        forced: true,
        mark: true,
        marktext: "\u840C",
        intro: { content: "\u672C\u56DE\u5408\u4F7F\u7528\u7684\u4E0B\u4E00\u5F20\u724C\u65E0\u6548" },
        charlotte: true,
        onremove: true,
        async content(event, trigger, player) {
          player.removeSkill(event.name);
          game.log(trigger.card, "\u88AB\u65E0\u6548\u4E86");
          trigger.all_excluded = true;
        }
      }
    }
  },
  //体重之神
  dcgunyuan: {
    trigger: {
      player: "dying"
    },
    forced: true,
    mod: {
      maxHandcardBase(player) {
        return player.maxHp;
      }
    },
    filter(event, player) {
      return game.getRoundHistory("everything", (evt) => evt.player == player && evt.name == "dying").indexOf(event) == 0;
    },
    async content(event, trigger, player) {
      await player.recoverTo(1);
      if (player.countMark("dcgunyuan") < 3) {
        player.addMark("dcgunyuan", 1, false);
        await player.gainMaxHp();
      }
    }
  },
  dczuandai: {
    trigger: {
      player: "phaseUseBegin"
    },
    filter(event, player) {
      if (!get.cardPile((card) => get.type(card) == "equip" && player.hasUseTarget(card))) {
        return false;
      }
      return true;
    },
    check(event, player) {
      const hs = player.getCards("h");
      return hs.length < 3 && hs.every((card) => !player.hasUseTarget(card));
    },
    async content(event, trigger, player) {
      let card = get.cardPile((card2) => get.type(card2) == "equip" && player.hasUseTarget(card2));
      await player.chooseUseTarget(card, true);
      await player.draw();
      trigger.goto(5);
    }
  },
  //赤兔
  mbjunkui: {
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
      const cards = ["cardPile", "discardPile"].flatMap((pos) => Array.from(ui[pos].childNodes));
      const filter = (card) => ["equip3", "equip4", "equip6"].includes(get.subtype(card));
      const cardx = cards.filter(filter);
      if (cardx.length) {
        await game.cardsGotoSpecial(cardx);
        game.log(cardx, "\u88AB\u79FB\u51FA\u4E86\u6E38\u620F");
      }
      for (const target of game.filterPlayer()) {
        const cards2 = target.getCards("hej", filter);
        if (cards2.length) {
          target.$throw(cards2, 1e3);
          game.log(cards2, "\u88AB\u79FB\u51FA\u4E86\u6E38\u620F");
          await target.lose(cards2, ui.special);
        }
      }
    },
    mod: {
      cardUsable(card, player, num) {
        if (card.name == "sha") {
          return num + 1;
        }
      }
    }
  },
  mbchiyuan: {
    group: "mbchiyuan_draw",
    getnum() {
      const arr = game.getAllGlobalHistory("everything", (evt) => evt.name == "useCard" && get.color(evt.card)).map((evt) => get.color(evt.card)).reverse();
      const firstIndex = arr.indexOf("red");
      if (firstIndex == -1 || arr[0] != "red") {
        return 0;
      }
      const restArr = arr.slice(firstIndex);
      const breakIndex = restArr.findIndex((val) => val !== "red");
      return breakIndex === -1 ? restArr.length : restArr.slice(0, breakIndex).length;
    },
    trigger: {
      player: "useCard"
    },
    audio: 2,
    forced: true,
    locked: false,
    filter(event, player) {
      return player.getHistory("useCard", (evt) => evt.card.name == "sha").indexOf(event) == 0;
    },
    async content(event, trigger, player) {
      game.filterPlayer2(() => true, void 0, true).forEach((target) => {
        const id = target.playerid;
        const map = trigger.customArgs;
        if (!map[id]) {
          map[id] = {};
        }
        if (typeof map[id].shanRequired == "number") {
          map[id].shanRequired++;
        } else {
          map[id].shanRequired = 2;
        }
      });
    },
    mod: {
      targetInRange(card, player, target, now) {
        if (card.name != "sha") {
          return;
        }
        if (game.online) {
          if (!player.countUsed("sha")) {
            return true;
          }
        } else {
          const evt = _status.event.getParent("phase");
          if (evt && evt.name == "phase" && player.getHistory("useCard", (evt2) => {
            return evt2.getParent("phase") == evt;
          }).length == 0) {
            return true;
          }
        }
      }
    },
    subSkill: {
      draw: {
        audio: "mbchiyuan",
        enable: "phaseUse",
        usable: 1,
        filter(event, player) {
          var _a;
          return (_a = get.info("mbchiyuan").getnum()) != null ? _a : 0 > 0;
        },
        prompt() {
          return `\u4F60\u53EF\u6478${get.cnNumber(get.info("mbchiyuan").getnum())}\u5F20\u724C`;
        },
        manualConfirm: true,
        async content(event, trigger, player) {
          const num = get.info("mbchiyuan").getnum();
          if (num) {
            await player.draw(num);
          }
        },
        ai: {
          order: 8,
          result: {
            player(player) {
              return get.info("mbchiyuan").getnum() * get.effect(player, { name: "draw" }, player, player);
            }
          }
        }
      }
    }
  },
  //绝影
  mbjiguan: {
    audio: 2,
    audioname: ["mb_dilu"],
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    async content(event, trigger, player) {
      const cards = ["cardPile", "discardPile"].map((pos) => Array.from(ui[pos].childNodes)).flat();
      const filter = (card) => ["equip3", "equip4"].includes(get.subtype(card));
      const cardx = cards.filter(filter);
      if (cardx.length) {
        await game.cardsGotoSpecial(cardx);
        game.log(cardx, "\u88AB\u79FB\u51FA\u4E86\u6E38\u620F");
      }
      for (const target of game.filterPlayer()) {
        const cards2 = target.getCards("hej", filter);
        if (cards2.length) {
          target.$throw(cards2, 1e3);
          game.log(cards2, "\u88AB\u79FB\u51FA\u4E86\u6E38\u620F");
          await target.lose(cards2, ui.special);
        }
      }
    },
    mod: {
      maxHandcard(player, num) {
        return num + 2;
      }
    }
  },
  mbzhengpeng: {
    judge(player) {
      let num = 0;
      if (player.hasHistory("damage")) {
        num++;
      }
      if (player.hasHistory("lose", (evt) => {
        var _a;
        return (_a = evt.cards2) == null ? void 0 : _a.some((card) => {
          var _a2;
          return ((_a2 = get) == null ? void 0 : _a2.type(card)) == "equip";
        });
      })) {
        num++;
      }
      if (_status.currentPhase != player && player.hasHistory("gain", (evt) => {
        var _a;
        return (_a = evt == null ? void 0 : evt.cards) == null ? void 0 : _a.length;
      })) {
        num++;
      }
      return num;
    },
    audio: 2,
    onremove: true,
    trigger: {
      global: "phaseAfter"
    },
    filter(event, player) {
      return game.hasPlayer((current) => get.info("mbzhengpeng").judge(current) > 0);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return get.event().targets.includes(target);
      }).set(
        "targets",
        game.filterPlayer((current) => get.info(event.skill).judge(current) > 0)
      ).set("ai", (target) => {
        const player2 = get.player();
        return get.info("mbzhengpeng").judge(target) * get.effect(player2, { name: "draw" }, player2, player2) + get.effect(player2, { name: "losehp" }, player2, player2) * player2.countMark("mbzhengpeng");
      }).forResult();
    },
    async content(event, trigger, player) {
      const skill = event.name;
      player.addMark(skill, 1, false);
      player.when({ global: ["roundStart"] }).step(async () => player.clearMark("mbzhengpeng", false));
      await player.loseHp(player.countMark(skill) - 1);
      const num = get.info(skill).judge(event.targets[0]);
      if (num > 0) {
        await player.draw(num);
      }
      if (num == 3) {
        player.clearMark(skill, false);
        let cards = [];
        for (let type of ["basic", "trick", "equip"]) {
          const card = get.discardPile((card2) => get.type2(card2) == type);
          if (card) {
            cards.push(card);
          }
        }
        if (cards.length) {
          await player.gain(cards, "gain2");
        }
      }
    },
    intro: {
      content: "\u5F53\u524DX\u4E3A\uFF1A#"
    }
  },
  //的卢
  mbyuetan: {
    group: "mbyuetan_recover",
    audio: 2,
    trigger: {
      global: "useCardToTargeted"
    },
    filter: function(event, player) {
      return get.is.damageCard(event.card, true) && get.distance(player, event.target) <= 1;
    },
    check: function(event, player) {
      return get.attitude(player, event.target) >= 0;
    },
    logTarget: "target",
    async cost(event, trigger, player) {
      const target = trigger.target;
      if (target == player) {
        event.result = await player.chooseBool(`###${get.prompt(event.skill, target)}###\u6B64\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\u82E5\u5176\u672A\u53D7\u5230\u4F24\u5BB3\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002`).set("choice", true).forResult();
      } else {
        event.result = await player.chooseCard("he", `###${get.prompt(event.skill, target)}###\u4F60\u53EF\u4EA4\u7ED9\u5176\u4E00\u5F20\u724C\u4E14\u6B64\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\u82E5\u5176\u672A\u53D7\u5230\u4F24\u5BB3\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002`).set("ai", (card) => {
          if (get.attitude(player, get.event().target) < 0) {
            return 0;
          }
          return 6 - get.value(card);
        }).set("target", target).forResult();
      }
    },
    async content(event, trigger, player) {
      const {
        targets: [target],
        cards
      } = event;
      if (cards == null ? void 0 : cards.length) {
        await player.give(cards, target);
        await game.delay();
      }
      player.when({ global: "useCardAfter" }).filter((evt) => evt.card == trigger.card).step(async (event2, trigger2, player2) => {
        if (!target.hasHistory("damage", (evt) => evt.card == trigger2.card)) {
          await player2.draw();
        }
      });
    },
    subSkill: {
      recover: {
        audio: "mbyuetan",
        trigger: {
          global: ["gainAfter"]
        },
        locked: false,
        forced: true,
        filter(event, player) {
          var _a, _b;
          const evt = (_a = event.getl) == null ? void 0 : _a.call(event, player);
          const evtx = event.getParent();
          if (!((_b = evt == null ? void 0 : evt.cards2) == null ? void 0 : _b.length) || (evtx == null ? void 0 : evtx.name) != "mbyuetan" || (evt == null ? void 0 : evt.cards2[0]) != (evtx == null ? void 0 : evtx.cards[0])) {
            return false;
          }
          return player.isDamaged() && (player.getAllHistory("lose", (evt2) => {
            var _a2;
            return ((_a2 = evt2.cards2) == null ? void 0 : _a2.length) && evt2.getParent().name == "gain" && evt2.getParent(2).name == "mbyuetan";
          }).map((evt2) => evt2.getParent()).indexOf(event) + 1) % 2 == 0;
        },
        async content(event, trigger, player) {
          await player.recover();
        }
      }
    }
  },
  //高达木牛流马
  mbshezi: {
    audio: 2,
    trigger: {
      player: ["phaseZhunbeiBegin"]
    },
    forced: true,
    filter(event, player) {
      return game.hasPlayer((current) => current.countCards("hej"));
    },
    async content(event, trigger, player) {
      var _a;
      const result = await player.chooseTarget(
        get.prompt2(event.name),
        (card, player2, target) => {
          return target.countCards("hej");
        },
        true
      ).set("ai", (target) => {
        const player2 = get.player();
        return -get.attitude(player2, target);
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length)) {
        const target = result.targets[0];
        player.line(target);
        const control = await player.chooseControl("\u624B\u724C\u533A", "\u88C5\u5907\u533A", "\u5224\u5B9A\u533A", true).set("ai", function() {
          const target2 = get.event().target;
          if (target2.countCards("h") > target2.countCards("e")) {
            return 0;
          }
          return 1;
        }).set("target", target).set("prompt", `\u8BF7\u9009\u62E9${get.translation(target)}\u7684\u4E00\u4E2A\u533A\u57DF`).forResult();
        const choice = {
          \u624B\u724C\u533A: "h",
          \u88C5\u5907\u533A: "e",
          \u5224\u5B9A\u533A: "j"
        }[control.control];
        if (target.countCards(choice, (card) => get.type(card) == "equip")) {
          await player.gain(target.getGainableCards(player, choice), target, "giveAuto");
        } else {
          target.chat("\u6C92\u6709\uFF01\u6CA1\u6709\uFF01\u6CA1\u6709\uFF01");
        }
      }
    }
  },
  mbyixing: {
    group: "mbyixing_update",
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    locked: false,
    manualConfirm: true,
    async content(event, trigger, player) {
      const cards = player.getExpansions(event.name);
      if (cards == null ? void 0 : cards.length) {
        await player.loseToDiscardpile(cards);
        await player.draw(cards.length);
      }
      if (!player.countCards("he", (card) => get.type(card) == "equip")) {
        return;
      }
      const result = await player.chooseCard("he", "\u4F60\u53EF\u5C06\u4EFB\u610F\u5F20\u88C5\u5907\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u5668\u201D", [1, Infinity], (card) => get.type(card) == "equip").set("ai", (card) => {
        return 6 - get.value(card);
      }).forResult();
      if (result.bool) {
        const next = player.addToExpansion(result.cards, player, "give");
        next.gaintag.add(event.name);
        await next;
      }
    },
    marktext: "\u5668",
    intro: {
      name: "\u6613\u578B\uFF08\u5668\uFF09",
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      const cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile(cards);
        player.removeAdditionalSkill(skill);
      }
    },
    mod: {
      globalFrom(from, to, distance) {
        return distance + from.getExpansions("mbyixing").reduce((sum, card) => {
          var _a, _b;
          return sum + (((_b = (_a = lib.card[get.name(card)]) == null ? void 0 : _a.distance) == null ? void 0 : _b.globalFrom) || 0);
        }, 0);
      },
      globalTo(from, to, distance) {
        return distance + to.getExpansions("mbyixing").reduce((sum, card) => {
          var _a, _b;
          return sum + (((_b = (_a = lib.card[get.name(card)]) == null ? void 0 : _a.distance) == null ? void 0 : _b.globalTo) || 0);
        }, 0);
      },
      attackRange(from, distance) {
        return distance - from.getExpansions("mbyixing").reduce((sum, card) => {
          var _a, _b;
          return sum + (((_b = (_a = lib.card[get.name(card)]) == null ? void 0 : _a.distance) == null ? void 0 : _b.attackFrom) || 0);
        }, 0);
      },
      attackTo(from, to, distance) {
        return distance + to.getExpansions("mbyixing").reduce((sum, card) => {
          var _a, _b;
          return sum + (((_b = (_a = lib.card[get.name(card)]) == null ? void 0 : _a.distance) == null ? void 0 : _b.attackTo) || 0);
        }, 0);
      }
    },
    ai: {
      result: {
        player(player) {
          if (player.hp < 3) {
            return 5;
          }
          return 1;
        }
      }
    },
    subSkill: {
      update: {
        trigger: {
          player: ["loseAfter"],
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        charlotte: true,
        popup: false,
        forced: true,
        filter(event, player) {
          var _a, _b, _c;
          const skill = "mbyixing";
          if ((_a = event == null ? void 0 : event.gaintag) == null ? void 0 : _a.includes(skill)) {
            return event.name == "loseAsync" ? event.type == "addToExpansion" : event.name == "addToExpansion";
          }
          const evt = event == null ? void 0 : event.getl(player);
          return ((_b = evt == null ? void 0 : evt.xs) == null ? void 0 : _b.length) && ((_c = evt == null ? void 0 : evt.xs) == null ? void 0 : _c.some((card) => {
            var _a2;
            return (_a2 = evt == null ? void 0 : evt.gaintag_map[card.cardid]) == null ? void 0 : _a2.includes(skill);
          }));
        },
        async content(event, trigger, player) {
          const cards = player.getExpansions("mbyixing");
          player.addAdditionalSkill("mbyixing", get.skillsFromEquips(cards));
        }
      }
    }
  },
  //哈基术
  mbjimi: {
    audio: 4,
    forced: true,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    logTarget: () => game.players,
    logAudio: () => 2,
    async content(event, trigger, player) {
      const { targets } = event;
      const map = /* @__PURE__ */ new Map();
      targets.forEach(
        (target) => map.set(
          target,
          target.getCards("h", (card) => !["tao", "jiu"].includes(get.name(card)))
        )
      );
      await game.loseAsync({ lose_list: Array.from(map.entries()) }).setContent("chooseToCompareLose");
      await game.doAsyncInOrder(
        targets.sortBySeat(game.findPlayer((i) => i.getSeatNum() == 1)),
        async (target) => {
          const cards = [];
          const list = [[], []];
          const hs = map.get(target);
          while (cards.length < hs.length) {
            const card = get.cardPile((card2) => ["tao", "jiu"].includes(get.name(card2)) && !cards.includes(card2));
            if (card) {
              cards.push(card);
              if (get.position(card) == "c") {
                list[0].push(hs[list[0].length]);
                list[1].push(card);
              }
            } else {
              break;
            }
          }
          if (list[0].length) {
            await game.cardsGotoPile(list[0], (event2, card) => event2.list[1][event2.list[0].indexOf(card)]).set("list", list);
          }
          if (cards.length) {
            target._start_cards = target.getCards("h").concat(cards);
            return target.gain(cards, "draw").set("delay", false);
          }
        },
        () => false
      );
    },
    group: "mbjimi_gain",
    subSkill: {
      gain: {
        audio: ["mbjimi3.mp3", "mbjimi4.mp3"],
        forced: true,
        trigger: {
          global: ["loseAfter", "loseAsyncAfter", "cardsDiscardAfter", "equipAfter"]
        },
        filter(event, player) {
          var _a;
          if (event.name == "cardsDiscard") {
            const evt = event.getParent();
            if ((evt.relatedEvent || evt.getParent()).name == "useCard") {
              return false;
            }
          }
          return (_a = event.getd) == null ? void 0 : _a.call(event).some((card) => ["tao", "jiu"].includes(get.name(card)));
        },
        async content(event, trigger, player) {
          const num = get.discarded().filter((card2) => ["tao", "jiu"].includes(get.name(card2))).length;
          const card = get.cardPile((card2) => get.is.damageCard(card2) && get.cardNameLength(card2) == num);
          if (card) {
            await player.gain(card, "gain2");
          } else {
            player.chat("\u54C8\u57FA\u7C73\u54E6\u5357\u5317\u8DEF\u591A");
          }
        }
      }
    }
  },
  mbmaodie: {
    audio: 4,
    forced: true,
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      if (player.hasHistory("sourceDamage", (evt) => evt.card == event.card)) {
        return true;
      }
      return player.countMark(`mbmaodie_used`) < 2 && get.info("mbmaodie").getCards(player, event.targets || []).length > 0;
    },
    getCards(player, targets) {
      return targets.flatMap((target) => (target._start_cards || []).filter((card) => "cdhej".includes(get.position(card)) && get.owner(card) !== player));
    },
    logAudio: (event, player) => player.hasHistory("sourceDamage", (evt) => evt.card == event.card) ? 2 : ["mbmaodie3.mp3", "mbmaodie4.mp3"],
    async content(event, trigger, player) {
      if (player.hasHistory("sourceDamage", (evt) => evt.card == trigger.card)) {
        player.addTempSkill(`${event.name}_limit`);
        player.setStorage(`${event.name}_limit`, get.cardNameLength(trigger.card), true);
      } else {
        player.addTempSkill(`${event.name}_used`);
        player.addMark(`${event.name}_used`, 1, false);
        const card = get.info(event.name).getCards(player, trigger.targets).randomGet();
        if (card) {
          let animate = ["gain2"];
          if (get.owner(card)) {
            animate = [get.owner(card), "giveAuto"];
          }
          await player.gain(card, ...animate);
          return;
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      },
      limit: {
        charlotte: true,
        onremove: true,
        silent: true,
        trigger: { player: "useCard1" },
        filter(event, player) {
          return get.is.damageCard(event.card);
        },
        async content(event, trigger, player) {
          player.removeSkill(event.name);
        },
        mod: {
          cardEnabled(card, player) {
            const storage = player.storage.mbmaodie_limit;
            if (!storage || typeof storage != "number" || !get.is.damageCard(card)) {
              return;
            }
            return get.cardNameLength(card) > storage;
          }
        },
        intro: {
          markcount: (storage) => storage,
          content: "\u4E0B\u4E00\u6B21\u4F7F\u7528\u7684\u4F24\u5BB3\u724C\u5B57\u6570\u9700\u5927\u4E8E#"
        }
      }
    }
  },
  //魔白马
  dmchongqi: {
    audio: 2,
    trigger: {
      player: "useCardToPlayered"
    },
    usable: 1,
    filter(event, player) {
      return event.card.name == "sha" && event.target.countDiscardableCards(player, "he");
    },
    check(event, player) {
      return get.effect(event.target, { name: "guohe_copy2" }, player, player) > 0;
    },
    logTarget: "target",
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0];
      if (target.countDiscardableCards(player, "he")) {
        await player.discardPlayerCard(target, "he", true);
      }
      if (player.inRange(target) && !target.inRange(player)) {
        game.log(player, "\u89E6\u53D1\u4E86", "#y\u6E38\u51FB", "\u6548\u679C");
        player.popup("\u6E38\u51FB", "fire");
        const evt = trigger.getParent();
        (_a = evt.baseDamage) != null ? _a : evt.baseDamage = 1;
        evt.baseDamage++;
      }
    }
  },
  dmfanquan: {
    audio: 2,
    trigger: {
      player: "damageEnd"
    },
    filter(event, player) {
      return game.hasPlayer((current) => current != player);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), lib.filter.notMe).set("ai", (target) => {
        const player2 = get.player();
        const eff = get.damageEffect(target, player2, player2);
        if (player2.inRange(target) && target.inRange(player2)) {
          return eff * 2;
        }
        return eff;
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await target.damage();
      if (player.inRange(target) && target.inRange(player)) {
        game.log(player, "\u89E6\u53D1\u4E86", "#y\u640F\u51FB", "\u6548\u679C");
        player.popup("\u640F\u51FB", "fire");
        if (trigger.num > 0) {
          await target.damage(trigger.num);
        }
        const skill = "dmfanquan_range";
        player.addTempSkill(skill);
        player.addMark(skill, 1, false);
      }
    },
    subSkill: {
      range: {
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB+#"
        },
        mod: {
          globalFrom(from, to, distance) {
            return distance + from.countMark("dmfanquan_range");
          }
        }
      }
    }
  },
  bachiqionggouyu_skill: {
    trigger: {
      player: ["phaseUseEnd", "phaseDrawBegin"]
    },
    forced: true,
    equipSkill: true,
    filter(event, player) {
      const damageed = player.isDamaged();
      if (event.name == "phaseUSe") {
        return damageed;
      } else {
        return !damageed && !event.numFixed;
      }
    },
    async content(event, trigger, player) {
      if (trigger.name == "phaseUse") {
        await player.recover();
      } else {
        trigger.num += 2;
      }
    }
  },
  bazhijing_skill: {
    trigger: {
      player: ["damageAfter", "damageBegin"]
    },
    equipSkill: true,
    forced: true,
    init(player) {
      player.setStorage("bazhijing", []);
    },
    filter(event, player, triggername) {
      if (player.hasSkillTag("unequip2")) {
        return false;
      }
      if (event.source && event.source.hasSkillTag("unequip", false, {
        name: event.card ? event.card.name : null,
        target: player,
        card: event.card
      })) {
        return false;
      }
      const bool = player.getStorage("bazhijing").includes(event.card.name);
      if (triggername == "damageAfter") {
        return !bool;
      } else {
        return bool;
      }
    },
    async content(event, trigger, player) {
      if (event.triggername == "damageAfter") {
        player.markAuto("bazhijing", trigger.card.name);
      } else {
        trigger.cancel();
      }
    }
  },
  olmojin: {
    audio: 2,
    trigger: {
      player: ["enterGame", "mojinSucces"],
      global: ["phaseBefore"]
    },
    extraCards: ["bintieshuangji", "wuxinghelingshan", "wutiesuolian", "wushuangfangtianji", "chixueqingfeng", "guilongzhanyuedao", "huxinjing", "heiguangkai", "linglongshimandai", "hongmianbaihuapao", "qimenbagua", "guofengyupao", "zhaogujing", "sanlve", "tianjitu", "taigongyinfu", "shufazijinguan", "xuwangzhimian", "huntianyi", "bachiqionggouyu", "bazhijing", "changandajian_equip1", "changandajian_equip2", "changandajian_equip3", "changandajian_equip4", "changandajian_equip5"],
    init(player, skill) {
      const mojinMap = [
        [
          "\u4F7F\u7528\u81F3\u5C11\u4E09\u5F20\u975E\u57FA\u672C\u724C",
          { player: ["useCard"] },
          (evt, player2) => {
            const history = player2.getAllHistory("useCard", (evt2) => get.type(evt2.card, null, false) != "basic" && !player2.getStorage("immojin").includes(evt2));
            return history.length >= 3;
          },
          (player2) => {
            const history = player2.getAllHistory("useCard", (evt) => get.type(evt.card, null, false) != "basic");
            player2.setStorage("immojin", history);
          }
        ],
        [
          "\u672C\u56DE\u5408\u56E0\u5F03\u7F6E\u5931\u53BB\u81F3\u5C11\u4E24\u5F20\u724C",
          { player: ["loseAfter"], global: ["loseAsyncAfter"] },
          (evt, player2) => {
            if (evt.type != "discard") {
              return false;
            }
            const count = player2.getHistory("lose", (evt2) => evt2.type == "discard" && !player2.getStorage("immojin").includes(evt2)).reduce((num, evt2) => num += evt2.cards2.length, 0);
            return count >= 2;
          },
          (player2) => {
            const history = player2.getAllHistory("lose", (evt) => evt.type == "discard");
            player2.setStorage("immojin", history);
          }
        ],
        [
          "\u4F7F\u7528\u81F3\u5C11\u4E24\u5F20\u88C5\u5907\u724C",
          { player: ["useCard"] },
          (evt, player2) => {
            const history = player2.getAllHistory("useCard", (evt2) => get.type(evt2.card, null, false) == "equip" && !player2.getStorage("immojin").includes(evt2));
            return history.length >= 2;
          },
          (player2) => {
            const history = player2.getAllHistory("useCard", (evt) => get.type(evt.card, null, false) == "equip");
            player2.setStorage("immojin", history);
          }
        ],
        [
          "\u4F7F\u7528\u4E09\u5F20\u57FA\u672C\u724C",
          { player: ["useCard"] },
          (evt, player2) => {
            const history = player2.getAllHistory("useCard", (evt2) => get.type(evt2.card, null, false) == "basic" && !player2.getStorage("immojin").includes(evt2));
            return history.length >= 3;
          },
          (player2) => {
            const history = player2.getAllHistory("useCard", (evt) => get.type(evt.card, null, false) == "basic");
            player2.setStorage("immojin", history);
          }
        ],
        [
          "\u4F7F\u7528\u4E24\u5F20\u9526\u56CA\u724C",
          { player: ["useCard"] },
          (evt, player2) => {
            const history = player2.getAllHistory("useCard", (evt2) => get.type(evt2.card, "trick", false) == "trick" && !player2.getStorage("immojin").includes(evt2));
            return history.length >= 2;
          },
          (player2) => {
            const history = player2.getAllHistory("useCard", (evt) => get.type(evt.card, "trick", false) == "trick");
            player2.setStorage("immojin", history);
          }
        ],
        [
          "\u5355\u6B21\u9020\u6210\u81F3\u5C112\u70B9\u4F24\u5BB3",
          { source: ["damageSource"] },
          (evt, player2) => {
            const history = player2.getAllHistory("sourceDamage", (evt2) => evt2.num >= 2 && !player2.getStorage("immojin").includes(evt2));
            return history.length >= 1;
          },
          (player2) => {
            const history = player2.getAllHistory("sourceDamage", (evt) => evt.num >= 2);
            player2.setStorage("immojin", history);
          }
        ],
        [
          "\u4EE4\u4E00\u540D\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B",
          { source: ["dying"] },
          (evt, player2) => {
            return true;
          }
        ],
        [
          "\u9020\u62101\u70B9\u5C5E\u6027\u4F24\u5BB3",
          { source: ["damageSource"] },
          (evt, player2) => {
            return evt.hasNature();
          }
        ],
        [
          "\u83B7\u5F97\u4E00\u540D\u89D2\u8272\u81F3\u5C11\u4E00\u5F20\u724C",
          { player: ["gainAfter"] },
          (evt, player2) => {
            return evt.source && evt.source != player2;
          }
        ],
        [
          "\u4F7F\u7528\u3010\u9152\u3011\u3010\u6740\u3011",
          { player: ["useCard"] },
          (evt, player2) => {
            return evt.card.name == "sha" && evt.jiu;
          }
        ],
        [
          "\u8FDE\u7EED\u4F7F\u7528\u724C\u6307\u5B9A\u540C\u4E00\u89D2\u8272\u4E3A\u76EE\u6807",
          { player: ["useCardToPlayered"] },
          (evt, player2) => {
            var _a;
            const last = player2.getAllHistory("useCard").at(-2);
            return (_a = last == null ? void 0 : last.targets) == null ? void 0 : _a.includes(evt.target);
          }
        ],
        [
          "\u672C\u56DE\u5408\u83B7\u5F97\u81F3\u5C11\u56DB\u5F20\u724C",
          { player: ["gainAfter"] },
          (evt, player2) => {
            const count = player2.getHistory("gain", (evt2) => !player2.getStorage("immojin").includes(evt2)).reduce((num, evt2) => num += evt2.cards.length, 0);
            return count >= 4;
          },
          (player2) => {
            const history = player2.getAllHistory("gain");
            player2.setStorage("immojin", history);
          }
        ],
        [
          "\u88C5\u5907\u533A\u724C\u6570\u53D8\u5316\u540E\u6700\u591A",
          { player: "loseAfter", global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"] },
          (evt, player2) => {
            if ((() => {
              var _a;
              if (evt.name == "equip" && evt.player == player2) {
                return false;
              }
              const evtx = evt.getl(player2);
              if ((_a = evtx == null ? void 0 : evtx.es) == null ? void 0 : _a.length) {
                return false;
              }
              return true;
            })()) {
              return false;
            }
            return !evt.immojin && player2.isMaxEquip();
          }
        ],
        [
          "\u4F7F\u7528\u81F3\u5C11\u4E00\u5F20\u5EF6\u65F6\u9526\u56CA\u724C",
          { player: ["useCard"] },
          (evt, player2) => {
            const history = player2.getAllHistory("useCard", (evt2) => get.type(evt2.card, null, false) == "delay" && !player2.getStorage("immojin").includes(evt2));
            return history.length >= 1;
          },
          (player2) => {
            const history = player2.getAllHistory("useCard", (evt) => get.type(evt.card, null, false) == "delay");
            player2.setStorage("immojin", history);
          }
        ],
        [
          "\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5931\u53BB\u6700\u540E\u624B\u724C",
          { global: ["loseAfter", "loseAsyncAfter", "gainAfter", "addToExpansionAfter", "equipAfter", "addJudgeAfter"] },
          (evt, player2) => {
            return game.hasPlayer((current) => {
              var _a, _b, _c;
              if (current == player2 || current.countCards("h")) {
                return false;
              }
              return (_c = (_b = (_a = evt.getl) == null ? void 0 : _a.call(evt, current)) == null ? void 0 : _b.hs) == null ? void 0 : _c.length;
            });
          }
        ]
      ];
      const list = get.info(skill).extraCards;
      for (let pack in lib.cardPack) {
        if (!["standard", "extra", "yingbian", "mode_boss_card"].includes(pack)) {
          continue;
        }
        const cards = lib.cardPack[pack].filter((card) => {
          if (card.destroy) {
            return false;
          }
          return pack != "mode_boss_card" || card.type == "equip";
        });
        list.addArray(cards);
      }
      game.loadModeAsync("boss", function(mode) {
        var _a, _b;
        for (let i in mode.translate) {
          if (lib.translate[i]) {
            continue;
          }
          lib.translate[i] = mode.translate[i];
        }
        (_b = (_a = lib.cardPack)["mode_boss_card"]) != null ? _b : _a["mode_boss_card"] = Object.keys(mode.card);
        for (let i in mode.card) {
          if (lib.card[i]) {
            continue;
          }
          lib.card[i] = mode.card[i];
        }
        for (let i in mode.skill) {
          if (lib.skill[i]) {
            continue;
          }
          lib.skill[i] = mode.skill[i];
        }
        Object.keys(mode.card).forEach((i) => game.finishCard(i));
        Object.keys(mode.skill).forEach((i) => game.finishSkill(i));
        const list2 = [];
        for (let pack in lib.cardPack) {
          if (!["standard", "extra", "yingbian", "mode_boss_card"].includes(pack)) {
            continue;
          }
          const cards = lib.cardPack[pack].filter((card) => {
            const info = lib.card[card];
            if (info.destroy) {
              return false;
            }
            return pack != "mode_boss_card" || info.type == "equip";
          });
          list2.addArray(cards);
        }
        game.countPlayer((current) => {
          if (current.hasSkill("olmojin", null, null, false)) {
            current.markAuto("mojinAward", list2);
          }
        });
      });
      player.setStorage("mojinMap", mojinMap);
      player.setStorage("mojinAward", list);
    },
    marktext: "\u6478\u91D1",
    intro: {
      content(storage) {
        return storage;
      }
    },
    filter(event, player, triggername) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    async cost(event, trigger, player) {
      const list = player.getStorage("mojinMap").randomGets(3);
      const buttons = list.map((info) => [info, info[0]]);
      const result = await player.chooseButton(["\u9009\u62E9\u4E00\u9879\u8FDB\u884C\u6478\u91D1", [buttons, "textbutton"]]).set("forced", true).forResult();
      event.result = {
        bool: result.bool,
        confirm: result.confirm,
        cost_data: result.links[0]
      };
    },
    async content(event, trigger, player) {
      const data = event.cost_data;
      if (data[3]) {
        game.broadcastAll((player2, data2) => data2[3](player2), player, data);
      }
      player.setStorage("olmojin", data[0]);
      player.markSkill(event.name);
      player.when(data[1]).filter(data[2]).step(async (event2, trigger2, player2) => {
        if (data[3]) {
          game.broadcastAll((player3, data2) => data2[3](player3), player2, data);
        }
        const type = ["basic", "trick", "equip"].randomGet();
        const info = [
          player2.getStorage("mojinAward").filter((name) => get.type2(name) == type).randomGet(),
          lib.suit.randomGet(),
          get.rand(1, 13)
        ];
        if (info[0] == "sha") {
          info[3] = ["ice", "thunder", "fire", void 0].randomGet();
        }
        const card = game.createCard(...info);
        const next = player2.gain(card, "draw");
        next.set("immojin", true);
        if (["basic", "trick"].includes(get.type2(card.name, false))) {
          let gaintag = "olmojin_directHit";
          if (get.tag(card, "recover") && Math.random() > 0.5) {
            gaintag = "olmojin_baseDamage";
          }
          next.gaintag.add(gaintag);
        }
        await next;
        event2.trigger("mojinSucces");
      });
    },
    group: ["olmojin_equip", "olmojin_effect"],
    subSkill: {
      equip: {
        audio: "olmojin",
        trigger: {
          player: ["phaseBegin"]
        },
        filter(event, player) {
          return player.hasEquipableSlot(1);
        },
        forced: true,
        async content(event, trigger, player) {
          const card = game.createCard("luoyangchan", "spade", 13);
          await player.equip(card, "gain2");
        }
      },
      effect: {
        audio: "olmojin",
        trigger: {
          player: "useCard",
          global: "recoverBegin"
        },
        filter(event, player) {
          const useCard = event.getParent("useCard", true, true);
          return (useCard == null ? void 0 : useCard.player) == player && player.hasHistory("lose", (evt) => {
            const evtx = evt.relatedEvent || evt.getParent();
            if (evtx != useCard) {
              return false;
            }
            const list = Object.values(evt.gaintag_map).flat();
            if (event.name == "useCard") {
              return list.includes("olmojin_directHit");
            }
            return list.includes("olmojin_baseDamage");
          });
        },
        forced: true,
        async content(event, trigger, player) {
          if (trigger.name == "useCard") {
            trigger.directHit.addArray(game.players);
          } else {
            trigger.num++;
          }
        }
      }
    }
  },
  oldingbao: {
    audio: 2,
    enable: ["phaseUse"],
    filterTarget: () => false,
    limited: true,
    selectTarget: -1,
    filterCArd: () => false,
    selectCard: -1,
    filter(event, player) {
      return player.storage.olmojin;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const phase = get.event().getParent("phaseUse");
      if ((phase == null ? void 0 : phase.name) == "phaseUse") {
        phase.skipped = true;
      }
      const data = player.getStorage("mojinMap").find((data2) => player.getStorage("olmojin") == data2[0]);
      if (data == null ? void 0 : data[3]) {
        game.broadcastAll((player2, data2) => data2[3](player2), player, data);
      }
      const type = ["basic", "trick", "equip"].randomGet();
      const info = [
        player.getStorage("mojinAward").filter((name) => get.type2(name) == type).randomGet(),
        lib.suit.randomGet(),
        get.rand(1, 13)
      ];
      if (info[0] == "sha") {
        info[3] = ["ice", "thunder", "fire", void 0].randomGet();
      }
      const card = game.createCard(...info);
      const next = player.gain(card, "draw");
      next.set("immojin", true);
      if (["basic", "trick"].includes(get.type2(card.name, false))) {
        let gaintag = "olmojin_directHit";
        if (get.tag(card, "recover") && Math.random() > 0.5) {
          gaintag = "olmojin_baseDamage";
        }
        next.gaintag.add(gaintag);
      }
      await next;
      event.trigger("mojinSucces");
    }
  },
  luoyangchan_skill: {
    enable: ["phaseUse"],
    usable: 1,
    equipSkill: true,
    filterCard(card, player) {
      if (!player.hasSkill("luoyangchan_skill", null, false)) {
        const cards = player.getCards("e", (cardx) => get.name(cardx) == "luoyangchan");
        if (cards.every((cardx) => cardx == card)) {
          return false;
        }
      }
      return get.color(card, player) == "black" && lib.filter.cardDiscardable(card, player, "luoyangchan_skill");
    },
    filter(event, player) {
      return player.countCards("he", (card) => {
        if (!player.hasSkill("luoyangchan_skill", null, false)) {
          const cards = player.getCards("e", (cardx) => get.name(cardx) == "luoyangchan");
          if (cards.every((cardx) => cardx == card)) {
            return false;
          }
        }
        return get.color(card, player) == "black" && lib.filter.cardDiscardable(card, player, "luoyangchan_skill");
      });
    },
    position: "he",
    discard: false,
    lose: false,
    async content(event, trigger, player) {
      await player.modedDiscard(event.cards);
      const cards = player.getCards("h");
      await player.loseToDiscardpile(cards);
      await player.draw(cards.length);
    }
  },
  //乐刘禅 ————蜀十头
  oltuoquan: {
    audio: 2,
    init(player, skill) {
      player.setStorage(skill, get.info(skill).fuchens.slice(0), true);
    },
    onremove(player, skill) {
      player.setStorage(skill, null);
      player.setStorage(`${skill}_current`, null);
      game.broadcastAll(
        (player2, names) => {
          if (Array.isArray(player2.tempname)) {
            player2.tempname.removeArray(names);
          }
        },
        player,
        player.getStorage(`${skill}_current2`)
      );
      player.setStorage(`${skill}_current2`, null);
    },
    mark: true,
    intro: {
      mark(dialog, storage, player) {
        var _a;
        dialog.addText(`\u5269\u4F59\u8F85\u81E3\uFF08\u848B\u742C\u8D39\u794E${player._gainJiangFei ? "\u5DF2" : "\u672A"}\u51FA\u9635\uFF09`);
        dialog.addSmall([storage, "character"]);
        if (((_a = player.storage.oltuoquan_current2) == null ? void 0 : _a.length) && player.isIn()) {
          dialog.addText(`\u5F53\u524D\u8F85\u81E3${player.getStorage("oltuoquan_current").length ? "" : "\uFF08\u5DF2\u8D25\u9635\uFF09"}`);
          dialog.addSmall([player.storage.oltuoquan_current2, "character"]);
        }
      }
    },
    fuchens: ["guanyu", "zhangfei", "zhaoyun", "re_huangzhong", "jiangwei", "ol_weiyan", "ol_zhangy\xEC", "xin_masu"],
    trigger: {
      player: ["enterGame", "phaseZhunbeiBegin"],
      global: "phaseBefore"
    },
    filter(event, player) {
      var _a;
      if (event.name == "phaseZhunbei") {
        return player.getStorage("oltuoquan").length || ((_a = player.additionalSkills["oltuoquan"]) == null ? void 0 : _a.length);
      }
      if (!game.hasPlayer((current) => {
        if (get.mode() == "doudizhu") {
          return current.identity == "fan";
        }
        return current != player;
      })) {
        return false;
      }
      return event.name != "phase" || game.phaseNumber == 0;
    },
    locked: true,
    async cost(event, trigger, player) {
      event.result = { bool: true };
      if (trigger.name != "phaseZhunbei") {
        event.result.targets = game.filterPlayer((current) => {
          if (get.mode() == "doudizhu") {
            return current.identity == "fan";
          }
          return current != player;
        }).sortBySeat();
      } else if (player.getStorage(event.skill).length == 1) {
        event.result.cost_data = true;
      }
    },
    logAudio(_1, _2, _3, _4, costResult) {
      if (costResult.cost_data === true) {
        return "shoucheng1.mp3";
      }
      return 2;
    },
    async content(event, trigger, player) {
      var _a;
      if (trigger.name != "phaseZhunbei") {
        const func = async (target) => {
          if (!target.hasSkill("oldianzan", null, null, false)) {
            await target.addSkills("oldianzan");
          }
          target.markAuto("oldianzan", player);
        };
        await game.doAsyncInOrder(event.targets, func);
        return;
      }
      const nows = player.getStorage(`${event.name}_current2`);
      if (nows.length) {
        player.setStorage(`${event.name}_current2`, null);
        await player.addAdditionalSkills(event.name, []);
        game.broadcastAll(
          (player2, names2) => {
            player2.tempname.removeArray(names2);
          },
          player,
          nows
        );
      }
      if (!player.getStorage(event.name).length && !player._gainJiangFei) {
        player._gainJiangFei = true;
        const jiangfei = Math.random() > 0.99 ? ["jiangfei"] : ["ol_jiangwan", "ol_feiyi"];
        player.markAuto(event.name, jiangfei);
      }
      const names = player.getStorage(event.name).randomGets(4);
      if (!names.length) {
        player.unmarkSkill(event.name);
        return;
      }
      const result = await player.chooseButton(["\u6258\u6743", [names, "character"]], Math.min(2, names.length), true).set("ai", () => Math.random()).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
        const fuchens = result.links;
        const skills2 = fuchens.reduce((arr, name) => {
          const skills3 = get.character(name, 3).filter((skill) => {
            const info = get.info(skill);
            return info && !info.charlotte && !info.limited && !info.juexingji;
          });
          arr.addArray(skills3);
          return arr;
        }, []);
        await player.addAdditionalSkills(event.name, skills2);
        game.broadcastAll(
          (player2, names2) => {
            player2.tempname.addArray(names2);
          },
          player,
          fuchens
        );
        player.setStorage(`${event.name}_current`, [...fuchens]);
        player.setStorage(`${event.name}_current2`, [...fuchens]);
        const next = game.createEvent("gainFuchen", false);
        next.player = player;
        next.fuchens = fuchens;
        next.setContent("emptyEvent");
        await next;
      }
    }
  },
  oldianzan: {
    clickableFilter(player) {
      const targets = player.getStorage("oldianzan");
      return targets.some((target) => target == null ? void 0 : target.isIn());
    },
    init(player, skill) {
      if (get.nameList(player).some((name) => {
        var _a, _b;
        return (_b = (_a = get.character(name)) == null ? void 0 : _a.skills) == null ? void 0 : _b.includes(skill);
      })) {
        player.markAuto(skill, player);
      }
      if (!_status._click_throwFlower) {
        game.broadcastAll(() => {
          _status._click_throwFlower = function() {
            var _a;
            const target = this, player2 = game.me;
            if (!((_a = player2 == null ? void 0 : player2._click_throwFlower) == null ? void 0 : _a.includes(target))) {
              return;
            }
            player2._click_throwFlower = [];
            if (game.online) {
              game.requestSkillData("oldianzan", "throwEmotion", 5e3, target);
            } else {
              player2.throwEmotion(target, ["flower", "wine", "egg", "shoe"].randomGet());
            }
          };
          game.countPlayer2((current) => {
            current.addEventListener("click", _status._click_throwFlower);
          }, true);
        });
      }
    },
    sync: {
      throwEmotion(player, target) {
        player.throwEmotion(target, ["flower", "wine", "egg", "shoe"].randomGet());
        return;
      }
    },
    clickable(player) {
      if (player.isUnderControl(true)) {
        const targets = player.getStorage("oldianzan").filter((current) => current == null ? void 0 : current.isIn());
        if (targets.length === 1) {
          player.throwEmotion(targets[0], ["flower", "wine", "egg", "shoe"].randomGet());
        } else {
          player._click_throwFlower = targets;
        }
      }
    },
    onremove: true
  },
  olxianglv: {
    audio: 2,
    trigger: {
      player: ["enterGame", "gainFuchen"],
      global: "phaseBefore"
    },
    filter(event, player) {
      var _a;
      if (event.name == "gainFuchen") {
        return ((_a = event.fuchens) == null ? void 0 : _a.length) && player.hasExpansions("olxianglv");
      }
      return event.name != "phase" || game.phaseNumber == 0;
    },
    forced: true,
    async content(event, trigger, player) {
      if (trigger.name == "gainFuchen") {
        const cards2 = player.getExpansions(event.name).randomGets(trigger.fuchens.length);
        if (cards2.length) {
          await player.gain(cards2, "gain2");
        }
        return;
      }
      const cards = [];
      while (true) {
        const card = get.cardPile2((card2) => get.type(card2) == "basic" && cards.every((cardx) => cardx.name != card2.name));
        if (card) {
          cards.add(card);
        } else {
          break;
        }
      }
      const next = player.addToExpansion(cards, "gain2");
      next.gaintag.add(event.name);
      await next;
    },
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      const cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile(cards);
      }
    },
    ai: { combo: "oltuoquan" }
  },
  olanle: {
    audio: 2,
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return player.getStorage("oltuoquan_current").length > 0;
    },
    init(player, skill) {
      if (!player.getStorage("oltuoquan_current").length) {
        player.addAdditionalSkill(skill, "xiangle");
      }
      player.addSkill("olanle_viewas");
    },
    onremove(player, skill) {
      player.removeAdditionalSkill(skill);
      player.removeSkill("olanle_viewas");
    },
    forced: true,
    async content(event, trigger, player) {
      var _a;
      const removes = [...player.getStorage("oltuoquan_current")];
      player.unmarkAuto("oltuoquan", removes);
      player.unmarkAuto("oltuoquan_current", removes);
      const next = game.createEvent("removeFuchen", false);
      next.player = player;
      next.fuchens = removes;
      next.setContent("emptyEvent");
      await next;
      const targets = [player];
      if ((_a = _status.currentPhase) == null ? void 0 : _a.isIn()) {
        targets.push(_status.currentPhase);
      }
      await game.asyncDraw(targets);
    },
    derivation: "xiangle",
    subSkill: {
      viewas: {
        trigger: { player: ["gainFuchen", "removeFuchen"] },
        charlotte: true,
        firstDo: true,
        async cost(event, trigger, player) {
          const bool = player.getStorage("oltuoquan_current").length === 0;
          if (bool) {
            player.addAdditionalSkill("olanle", "xiangle");
          } else {
            player.removeAdditionalSkill("olanle");
          }
        }
      }
    }
  },
  //有诸葛亮 ————我才是奶龙！
  dcyingyou: {
    trigger: {
      player: ["phaseBegin", "phaseJieshuBegin", "damageEnd"]
    },
    async cost(event, trigger, player) {
      const list = [
        ["skill", "\u968F\u673A\u83B7\u5F97\u4E00\u4E2A\u4E94\u864E\u5C06\u6301\u6709\u7684\u6280\u80FD"],
        ["card", "\u5C06\u3010\u771F\xB7\u8BF8\u845B\u8FDE\u5F29\u3011\u7F6E\u5165\u88C5\u5907\u533A"],
        ["mantou", "\u83B7\u5F9710\u5428\u9992\u5934"]
      ];
      const result = await player.chooseButton([`###${get.prompt("dcyingyou")}###\u9009\u62E9\u4E00\u9879\u5E76\u6478\u4E00\u5F20\u724C`, [list, "textbutton"]]).set("filterButton", ({ link }) => {
        const player2 = get.player();
        return link != "card" || player2.hasEquipableSlot(1) && !player2.getEquip("real_zhuge");
      }).set("ai", ({ link }) => {
        return link == "skill" ? 2 : 1;
      }).forResult();
      if (result.bool) {
        event.result = {
          bool: true,
          cost_data: result.links[0]
        };
      }
    },
    marktext: "\u9992",
    intro: {
      name: "\u9992\u5934",
      content: "\u4F60\u6709$\u5428\u9992\u5934"
    },
    getList() {
      let list, skills2 = [];
      if (get.mode() == "guozhan") {
        list = [];
        for (const i in lib.characterPack.mode_guozhan) {
          if (lib.character[i]) {
            list.push(i);
          }
        }
      } else if (_status.connectMode) {
        list = get.charactersOL();
      } else {
        list = [];
        for (const i in lib.character) {
          if (lib.filter.characterDisabled2(i) || lib.filter.characterDisabled(i)) {
            continue;
          }
          list.push(i);
        }
      }
      const wuhu = ["\u5173\u7FBD", "\u5F20\u98DE", "\u8D75\u4E91", "\u9A6C\u8D85", "\u9EC4\u5FE0"], wuhuList = list.filter((character) => {
        const names = get.characterSurname(character).map((name) => name.join(""));
        return names.containsSome(...wuhu);
      });
      for (const i of wuhuList) {
        const skillsx = (lib.character[i][3] || []).filter((skill) => {
          const info = get.info(skill);
          return info && !info.hiddenSkill && !info.charlotte;
        }).map((skill) => [skill, i]);
        skills2.addArray(skillsx);
      }
      return skills2;
    },
    async content(event, trigger, player) {
      switch (event.cost_data) {
        case "skill": {
          const skills2 = get.info(event.name).getList().filter((skill) => !player.hasSkill(skill[0], null, null, false));
          if (skills2 == null ? void 0 : skills2.length) {
            const skill = skills2.randomGet();
            player.flashAvatar(event.name, skill[1]);
            await player.addAdditionalSkills(event.name, skill[0], true);
          }
          break;
        }
        case "card": {
          const card = game.createCard("real_zhuge", "club", 1);
          if (player.canEquip(card, true)) {
            await player.equip(card, "gain2");
          }
          break;
        }
        default: {
          player.addMark(event.name, 10, false);
          game.log(player, "\u83B7\u5F97\u4E8610\u5428", "#y\u9992\u5934");
          break;
        }
      }
      await player.draw();
    },
    group: "dcyingyou_eat",
    subSkill: {
      eat: {
        trigger: {
          player: "useCard"
        },
        filter(event, player) {
          if (!player.hasHistory("lose", (evt) => {
            var _a;
            if (!((_a = evt == null ? void 0 : evt.hs) == null ? void 0 : _a.length)) {
              return false;
            }
            const evtx = evt.relatedEvent || evt.getParent();
            return evtx == event;
          })) {
            return false;
          }
          if (!get.info("dcshixian").filterx(event)) {
            return false;
          }
          const num = get.number(event.card);
          return typeof num == "number" && num > 0 && num <= player.countMark("dcyingyou");
        },
        prompt2(event, player) {
          const num = get.number(event.card);
          return `\u5403\u6389${num}\u5428\u9992\u5934\uFF0C\u4EE4${get.translation(event.card)}\u989D\u5916\u7ED3\u7B97\u4E00\u6B21`;
        },
        async content(event, trigger, player) {
          const num = get.number(trigger.card);
          player.removeMark("dcyingyou", num, false);
          game.log(player, `\u5403\u6389\u4E86${num}\u5428`, "#y\u9992\u5934");
          trigger.effectCount++;
        }
      }
    }
  },
  real_zhuge_skill: {
    equipSkill: true,
    audio: "zhuge_skill",
    firstDo: true,
    trigger: { player: "useCard1" },
    forced: true,
    filter(event, player) {
      if (event.card.name === "sha") {
        const num = get.number(event.card);
        if (typeof num == "number" && num < 7) {
          return true;
        }
      }
      return !event.audioed && event.card.name === "sha" && player.countUsed("sha", true) > 1 && event.getParent().type === "phase";
    },
    async content(event, trigger, player) {
      const num = get.number(trigger.card);
      if (typeof num == "number" && num < 7) {
        trigger.directHit.addArray(game.players);
      }
      trigger.audioed = true;
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        var _a;
        if (((_a = arg == null ? void 0 : arg.card) == null ? void 0 : _a.name) == "sha") {
          const num = get.number(arg.card);
          if (typeof num == "number" && num < 7) {
            return true;
          }
        }
      }
    },
    mod: {
      cardUsable(card, player, num) {
        var cards = player.getCards("e", (card2) => get.name(card2) == "zhuge");
        if (card.name === "sha") {
          if (!cards.length || player.hasSkill("real_zhuge_skill", null, false) || cards.some((card2) => card2 !== _status.zhuge_temp && !ui.selected.cards.includes(card2))) {
            if (get.is.versus() || get.is.changban()) {
              return num + 3;
            }
            return Infinity;
          }
        }
      },
      cardEnabled2(card, player) {
        if (!_status.event.addCount_extra || player.hasSkill("real_zhuge_skill", null, false)) {
          return;
        }
        var cards = player.getCards("e", (card2) => get.name(card2) == "real_zhuge");
        if (card && cards.includes(card)) {
          try {
            var cardz = get.card();
          } catch (e) {
            return;
          }
          if (!cardz || cardz.name !== "sha") {
            return;
          }
          _status.zhuge_temp = card;
          var bool = lib.filter.cardUsable(get.autoViewAs(cardz, ui.selected.cards.concat([card])), player);
          delete _status.zhuge_temp;
          if (!bool) {
            return false;
          }
        }
      }
    }
  },
  //谋谋邓艾
  olandu: {
    audio: 2,
    init(player, skill) {
      player.addSkill("olandu_mark");
    },
    onremove(player, skill) {
      player.removeSkill("olandu_mark");
    },
    isYinping(card) {
      const actualCardName = new Map([
        ...lib.actualCardName,
        ["\u501F\u5200\u6740\u4EBA", "\u501F\u5200"]
        //给OL借刀开门
      ]), name = get.translation(typeof card == "string" ? card : get.name(card, false));
      const trueName = actualCardName.has(name) ? actualCardName.get(name) : name, pinyins = get.pinyin(trueName);
      if (!pinyins.length) {
        return false;
      }
      const check = (pinyin) => {
        const yunmu = get.yunmu(pinyin);
        if (!(yunmu == null ? void 0 : yunmu.length)) {
          return false;
        }
        return yunmu.split("").containsSome("\u0101", "\u0113", "\u012B", "\u014D", "\u016B", "\u01D6");
      };
      return check(pinyins[0]) || check(pinyins[pinyins.length - 1]);
    },
    trigger: {
      player: "useCardAfter"
    },
    filter(event, player, name, card) {
      if (!get.info("olandu").isYinping(card)) {
        return false;
      }
      return game.hasPlayer((current) => current != player && current.countCards("h", (card2) => get.info("olandu").isYinping(card2)));
    },
    locked: true,
    getIndex(event, player) {
      var _a;
      return (_a = event.cards) != null ? _a : [];
    },
    async cost(event, trigger, player) {
      const cards = game.filterPlayer((current) => current != player).reduce((cards2, current) => {
        return [...cards2, ...current.getCards("h", (card) => get.info(event.skill).isYinping(card))];
      }, []);
      if (cards == null ? void 0 : cards.length) {
        const card = cards.randomGet();
        event.result = {
          bool: true,
          targets: [get.owner(card)],
          cost_data: card
        };
      }
    },
    async content(event, trigger, player) {
      const { cost_data: card } = event;
      await player.gain(card, "giveAuto");
    },
    subSkill: {
      mark: {
        init(player, skill) {
          get.info(skill).initTag(player, skill, player.getCards("h"));
        },
        initTag(player, skill, cards) {
          cards = cards.filter((card) => {
            return get.info("olandu").isYinping(card) && !card.hasGaintag(skill);
          });
          if (cards == null ? void 0 : cards.length) {
            player.addGaintag(cards, skill);
          }
        },
        onremove(player, skill) {
          player.removeGaintag(skill);
        },
        trigger: {
          player: "gainAfter",
          global: ["loseAfter", "loseAsyncAfter", "gameDrawAfter"]
        },
        filter(event, player) {
          var _a, _b;
          if (event.name == "gameDraw") {
            return true;
          }
          return (_b = (_a = event.getg) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.length;
        },
        charlotte: true,
        async cost(event, trigger, player) {
          const cards = trigger.name == "gameDraw" ? player.getCards("h") : trigger.getg(player);
          get.info(event.skill).initTag(player, event.skill, cards);
        }
      }
    }
  },
  olqiqi: {
    audio: 2,
    trigger: {
      player: "useCardToPlayer"
    },
    round: 1,
    filter(event, player) {
      return event.isFirstTarget && get.cardNameLength(event.card) >= player.hp;
    },
    async content(event, trigger, player) {
      await player.draw(2);
      trigger.getParent().effectCount++;
      player.when({ player: "useCardAfter" }).filter((evt) => evt.card == trigger.card).step(async (event2, trigger2, player2) => {
        game.broadcastAll(
          (skill1, skill2) => {
            lib.translate[skill1] = lib.translate[skill2];
          },
          event2.name,
          event.name
        );
        const result = await player2.judge((card) => {
          return get.suit(card) == "heart" ? -2 : 2;
        }).forResult();
        if (result.suit == "heart") {
          await player2.loseMaxHp();
        }
      });
    }
  },
  //狂李儒
  olhuaquan: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return event.targets.some((target) => target != player) && event.isFirstTarget;
    },
    forced: true,
    async content(event, trigger, player) {
      var _a;
      const list = [
        ["", "", "olhuaquan_heavy"],
        ["", "", "olhuaquan_light"]
      ];
      const result = await player.chooseButton([`###\u82B1\u62F3###${get.skillInfoTranslation(event.name, null, false)}`, [list, "vcard"]], true).set("ai", (button) => {
        const card = get.event().card;
        const bool = button.link == "olhuaquan_heavy";
        if (get.tag(card, "damage") && get.type(card) != "delay") {
          return bool ? 1 + Math.random() : 0.5 + Math.random();
        }
        return bool ? 0.5 + Math.random() : 1 + Math.random();
      }).set("card", trigger.card).forResult();
      if (!((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
        return;
      }
      const choice = result.links[0][2];
      if (choice == "olhuaquan_heavy") {
        trigger.getParent().baseDamage++;
      } else {
        player.when("useCardAfter").filter((evt) => evt == trigger.getParent()).step(async () => {
          await player.draw();
        });
      }
      const targets = trigger.targets.filter((target) => target != player);
      player.line(targets);
      const chooseButton = async (target) => {
        var _a2, _b;
        event.target = target;
        const result2 = await target.chooseButton([`###\u82B1\u62F3###\u731C\u6D4B${get.translation(player)}\u9009\u62E9\u7684\u6548\u679C`, [list, "vcard"]], true).set("ai", (button) => {
          const card = get.event().card;
          const bool = button.link == "olhuaquan_heavy";
          if (get.tag(card, "damage") && get.type(card) != "delay") {
            return bool ? 1 + Math.random() : 0.5 + Math.random();
          }
          return bool ? 0.5 + Math.random() : 1 + Math.random();
        }).set("card", trigger.card).forResult();
        if (((_b = (_a2 = result2 == null ? void 0 : result2.links) == null ? void 0 : _a2[0]) == null ? void 0 : _b[2]) != choice) {
          await event.trigger("olhuaquan_wrong");
        }
      };
      await game.doAsyncInOrder(targets, chooseButton);
    }
  },
  olsanou: {
    audio: 2,
    marktext: "\u{1F44A}",
    intro: {
      name: "\u51FB\u5012",
      name2: "\u51FB\u5012",
      content: "mark",
      markcount: "mark"
    },
    trigger: {
      global: ["damageEnd", "olhuaquan_wrong"]
    },
    forced: true,
    filter(event, player) {
      if (event.name == "damage") {
        return event.source == player && event.player != player && event.player.isIn();
      }
      return event.target.isIn();
    },
    logTarget(event, player) {
      if (event.name == "damage") {
        return event.player;
      }
      return event.target;
    },
    async content(event, trigger, player) {
      const [target] = event.targets;
      await player.draw();
      target.addMark(event.name);
      if (target.countMark(event.name) >= 3 && !target.hasSkill(event.name + "_debuff")) {
        target.clearMark(event.name);
        target.addSkill(event.name + "_debuff");
        game.log(target, "\u88AB\u51FB\u5012\uFF0C\u7B80\u76F4\u6BEB\u65E0\u8FD8\u624B\u4E4B\u529B");
      }
    },
    subSkill: {
      debuff: {
        charlotte: true,
        forced: true,
        popup: false,
        trigger: {
          player: "phaseUseBefore",
          get global() {
            const list = ["lose", "cardsDiscard", "cardsGotoOrdering", "gain", "addJudge", "equip", "addToExpansion"];
            const listx = list.map((i) => [`${i}End`, `${i}Begin`]).flat();
            return listx.concat(list.slice(0, 2).map((i) => `${i}After`));
          }
        },
        firstDo: true,
        filter(event, player, name) {
          var _a;
          if (event.name == "phaseUse") {
            return true;
          }
          if (name.endsWith("End")) {
            return (_a = event.olsanou_debuff) == null ? void 0 : _a.length;
          }
          if (name.endsWith("Begin")) {
            return event.cards.some((card) => lib.skill.olsanou_debuff.filterCardx(card, event));
          }
          return event.name == "lose" ? event.position == ui.discardPile : true;
        },
        filterCardx(card, event) {
          if (event.name == "gain") {
            if ((event.getParent().name == "draw" || !get.owner(card)) && card.original == "c") {
              return true;
            }
          }
          return get.position(card) == "c";
        },
        async content(event, trigger, player) {
          var _a;
          if (trigger.name == "phaseUse") {
            trigger.cancel();
          } else {
            const name = event.triggername;
            let num = 0;
            if (name.endsWith("End")) {
              num += (_a = trigger[event.name]) == null ? void 0 : _a.filter((card) => trigger.cards.includes(card)).length;
            } else if (name.endsWith("Begin")) {
              trigger.set(
                event.name,
                trigger.cards.filter((card) => lib.skill[event.name].filterCardx(card, trigger))
              );
              return;
            } else {
              num += trigger.cards.length;
            }
            player.removeMark(event.name, num, false);
            if (!player.hasMark(event.name)) {
              player.removeSkill(event.name);
            }
          }
        },
        init(player, skill) {
          player.addMark(skill, 10, false);
        },
        onremove(player, skill) {
          delete player.storage[skill];
          game.log("\u8BFB\u79D2\u7ED3\u675F\uFF0C", player, "\u7AD9\u7ACB\u4E86\u8FC7\u6765");
        },
        marktext: "\u{1F4AB}",
        intro: {
          name: "\u51FB\u5012\u72B6\u6001",
          content: "\u8DDD\u79BB\u8131\u79BB\u51FB\u5012\u72B6\u6001\u8FD8\u5DEE#\u201C\u79D2\u201D"
        }
      }
    }
  },
  //忍邓艾&姜维
  renhuoluan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => player.canCompare(current));
    },
    intro: {
      mark(dialog, storage, player) {
        if (!storage || get.itemtype(storage) != "cards") {
          return "\u672A\u8BB0\u5F55";
        }
        dialog.addText("\u5F53\u524D\u3016\u60D1\u4E71\u3017\u8BB0\u5F55\u724C");
        dialog.addSmall(storage);
      }
    },
    onremove: true,
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u60D1\u4E71", "\u662F\u5426\u4FEE\u6539\u4F60\u62FC\u70B9\u724C\u7684\u70B9\u6570\uFF1F", "hidden");
      },
      chooseControl(event, player) {
        const list = Array.from(Array(13)).map((p, i) => i + 1);
        return [...list, "\u4E0D\u4FEE\u6539", "cancel2"];
      },
      check() {
        return 12;
      },
      backup(result, player) {
        return {
          audio: "renhuoluan",
          number: result.control,
          filterTarget(card, player2, target) {
            return player2.canCompare(target);
          },
          selectTarget: [1, 2],
          multitarget: true,
          multiline: true,
          async content(event, trigger, player2) {
            var _a;
            const num = (_a = get.info(event.name)) == null ? void 0 : _a.number;
            if (typeof num == "number") {
              player2.when("compare", false).filter((evt, player3) => {
                if (!evt.getParent(event.name, true)) {
                  return false;
                }
                return [event.player, event.target].includes(player3);
              }).assign({
                firstDo: true
              }).step(async (event2, trigger2, player3) => {
                for (const [role, ind] of [
                  ["player", 1],
                  ["target", 2]
                ]) {
                  const current = trigger2[role];
                  if (current == player3) {
                    player3.logSkill("renhuoluan");
                    game.log(current, "\u62FC\u70B9\u724C\u70B9\u6570\u89C6\u4E3A", `#y${get.strNumber(num, true)}`);
                    trigger2[`num${ind}`] = num;
                  }
                }
              }).finish();
            }
            const next = player2.chooseToCompare(event.targets, (card2) => {
              return get.number(card2);
            }).setContent("chooseToCompareMeanwhile");
            const { player: card, num2 } = await next.forResult();
            const { targets, num1 } = next;
            player2.markAuto("renhuoluan", card);
            let max = 0, min = 14, maxPlayer, minPlayer, players = [player2, ...targets], nums = [num1, ...num2];
            for (let i = 0; i < nums.length; i++) {
              const num3 = nums[i];
              if (num3 >= max) {
                if (num3 == max) {
                  maxPlayer = null;
                } else {
                  max = num3;
                  maxPlayer = players[i];
                }
              }
              if (num3 <= min) {
                if (num3 == min) {
                  minPlayer = null;
                } else {
                  min = num3;
                  minPlayer = players[i];
                }
              }
            }
            if (minPlayer) {
              for (let target of players) {
                if (target == minPlayer || !minPlayer.isIn() || !target.isIn()) {
                  continue;
                }
                const sha = new lib.element.VCard({ name: "sha", isCard: true });
                if (target.canUse(sha, minPlayer, false)) {
                  await target.useCard(sha, minPlayer, false);
                }
              }
            }
            if (maxPlayer) {
              if (maxPlayer.isIn() && maxPlayer.hp > 0) {
                await maxPlayer.draw(maxPlayer.hp);
              }
            }
            if (minPlayer != player2 && maxPlayer != player2) {
              if (player2.getStat("skill")["renhuoluan"]) {
                delete player2.getStat("skill")["renhuoluan"];
                game.log(player2, "\u91CD\u7F6E\u4E86", "#g\u3010\u60D1\u4E71\u3011");
              }
            }
          },
          ai1(card) {
            return 1;
          },
          ai2(target) {
            return -get.attitude(get.player(), target);
          }
        };
      },
      prompt(result, player) {
        const num = result.control;
        let str = `###${get.prompt("renhuoluan")}###\u4E0E\u81F3\u591A\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u5171\u540C\u62FC\u70B9`;
        if (typeof num == "number") {
          str += `\u4E14\u4F60\u7684\u62FC\u70B9\u724C\u70B9\u6570\u89C6\u4E3A${get.strNumber(num, true)}`;
        }
        return str;
      }
    },
    ai: {
      order: 7,
      result: {
        player: 1
      }
    },
    subSkill: {
      backup: {}
    }
  },
  renguxing: {
    audio: 2,
    trigger: {
      player: "phaseBegin"
    },
    filter(event, player) {
      const num = game.roundNumber, cards = player.getStorage("renhuoluan");
      if (typeof num != "number" || num <= 0) {
        return false;
      }
      return cards && get.itemtype(cards) == "cards";
    },
    prompt2(event, player) {
      const num = Math.min(3, game.roundNumber), cards = player.getStorage("renhuoluan");
      let str = "\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\uFF1A";
      if (num >= 1) {
        str += get.translation(cards);
      }
      if (num >= 2) {
        const list = cards.map((card) => `${get.translation(get.suit(card))}${get.translation(get.number(card))}`).toUniqued();
        str += `\uFF1B\u70B9\u6570\u82B1\u8272\u7EC4\u5408\u4E3A${list.join("\u3001")}\u7684\u6240\u6709\u724C`;
      }
      if (num >= 3) {
        const list = cards.map((card) => get.translation(get.name(card))).toUniqued();
        str += `\uFF1B\u724C\u540D\u4E3A${list.join("\u3001")}\u7684\u6240\u6709\u724C`;
      }
      return `${str}\uFF08\u540C\u540D\u724C\u81F3\u591A\u83B7\u5F97\u4E94\u5F20\uFF09`;
    },
    check(event, player) {
      return game.roundNumber >= 3 || player.hp <= 1;
    },
    limited: true,
    skillAnimation: true,
    animationColor: "fire",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const num = Math.min(3, game.roundNumber), cardsx = player.getStorage("renhuoluan"), filter = [
        (cardx, card, cards2) => {
          if (cards2.includes(cardx) || cards2.filter((cardxx) => get.name(cardxx) == get.name(cardx)).length >= 5) {
            return false;
          }
          return cardx == card;
        },
        (cardx, card, cards2) => {
          if (cards2.includes(cardx) || cards2.filter((cardxx) => get.name(cardxx) == get.name(cardx)).length >= 5) {
            return false;
          }
          return get.number(cardx) == get.number(card) && get.suit(cardx) == get.suit(card);
        },
        (cardx, card, cards2) => {
          if (cards2.includes(cardx) || cards2.filter((cardxx) => get.name(cardxx) == get.name(cardx)).length >= 5) {
            return false;
          }
          return get.name(cardx) == get.name(card);
        }
      ];
      let count = 0;
      const cards = [];
      while (count < num) {
        for (let card of cardsx) {
          while (true) {
            const cardx = get.cardPile((cardx2) => filter[count](cardx2, card, cards), null, "bottom");
            if (cardx) {
              cards.push(cardx);
            } else {
              break;
            }
          }
        }
        count++;
      }
      if (cards.length) {
        await player.gain(cards, "gain2");
      }
    },
    ai: {
      combo: "renhuoluan"
    }
  },
  renneyan: {
    audio: 2,
    trigger: {
      player: "useCard1"
    },
    filter(event, player) {
      return get.type(event.card) != "equip";
    },
    forced: true,
    zhuanhuanji: true,
    marktext: "\u262F",
    mark: true,
    intro: {
      content(storage, player) {
        return `\u4F60\u4F7F\u7528\u975E\u88C5\u5907\u724C\u65F6\uFF0C${storage ? "\u6B64\u724C\u65E0\u6B21\u6570\u9650\u5236" : "\u987B\u5F03\u7F6E\u4E00\u5F20\u540C\u7C7B\u578B\u724C\u5E76\u4EE4\u6B64\u724C\u989D\u5916\u7ED3\u7B97\u4E00\u6B21\uFF0C\u5426\u5219\u6B64\u724C\u65E0\u6548"}\u3002`;
      }
    },
    async content(event, trigger, player) {
      var _a;
      const bool = player.getStorage(event.name, false);
      player.changeZhuanhuanji(event.name);
      if (bool) {
        if (trigger.addCount !== false) {
          trigger.addCount = false;
          const stat = player.getStat().card, name = trigger.card.name;
          if (typeof stat[name] == "number") {
            stat[name]--;
          }
        }
      } else {
        const prompt = `\u5F03\u7F6E\u4E00\u5F20${get.translation(get.type2(trigger.card, player))}\u724C\u4EE4${get.translation(trigger.card)}\u989D\u5916\u7ED3\u7B97\u4E00\u6B21\uFF0C\u5426\u5219\u65E0\u6548`;
        const result = await player.chooseToDiscard(prompt, "he", (card, player2) => {
          return get.type2(card, player2) == get.event().cardType;
        }).set("cardType", get.type2(trigger.card, player)).set("ai", (card) => {
          return 9 - get.value(card);
        }).forResult();
        if (result == null ? void 0 : result.bool) {
          if ((_a = get.info("dcshixian")) == null ? void 0 : _a.filterx(trigger)) {
            trigger.effectCount++;
            game.log(trigger.card, "\u989D\u5916\u7ED3\u7B97\u4E00\u6B21");
          }
        } else {
          trigger.targets.length = 0;
          trigger.all_excluded = true;
          game.log(trigger.card, "\u88AB\u65E0\u6548\u4E86");
        }
      }
    },
    mod: {
      aiOrder(player, card, order) {
        if (get.type(card) == "equip") {
          return order;
        }
        const bool = player.getStorage("renneyan", false);
        if (bool && card.name == "sha") {
          order += 7;
        }
        if (!bool) {
          if (player.countCards("he", (cardx) => {
            const type = get.type(card, player);
            return type == get.type(cardx, player) && cardx != card;
          })) {
            if (get.tag(card, "gain") || get.tag(card, "draw")) {
              order += 9;
            }
          } else {
            order = 0;
          }
        }
        return order;
      },
      cardUsable(card, player, num) {
        const bool = player.getStorage("renneyan", false), type = get.type2(card, player);
        if (bool && type != "equip") {
          return Infinity;
        }
      }
    }
  },
  renqianyao: {
    audio: 2,
    trigger: {
      player: "phaseBegin"
    },
    filter(event, player) {
      const num = game.roundNumber;
      if (typeof num != "number" || num <= 0) {
        return false;
      }
      return true;
    },
    check(event, player) {
      return game.roundNumber >= 3 || player.hp <= 2;
    },
    limited: true,
    skillAnimation: true,
    animationColor: "thunder",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const num = game.roundNumber, card = new lib.element.VCard({ name: "sha", isCard: true });
      await player.draw(num);
      if (!player.hasUseTarget(card)) {
        return;
      }
      const next = player.chooseUseTarget(card, true);
      if (num >= 1) {
        player.when({
          player: "useCard2"
        }).filter((evt, player2) => {
          if (evt.card.name != "sha" || evt.getParent(event.name) != event) {
            return false;
          }
          return evt.targets && game.hasPlayer((current) => {
            return !evt.targets.includes(current) && lib.filter.targetEnabled2(evt.card, player2, current) && lib.filter.targetInRange(evt.card, player2, current);
          });
        }).step(async (event2, trigger2, player2) => {
          var _a;
          const result = await player2.chooseTarget(
            "\u6F5C\u66DC\uFF1A\u4E3A\u6B64\u3010\u6740\u3011\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807",
            (cardx, player3, target) => {
              const { targets, card: card2 } = get.event();
              if (targets.includes(target)) {
                return false;
              }
              return lib.filter.targetEnabled2(card2, player3, target) && lib.filter.targetInRange(card2, player3, target);
            },
            true
          ).set("autodelay", true).set("ai", (target) => {
            const event3 = get.event(), player3 = get.player(), trigger3 = event3.getTrigger();
            return get.effect(target, trigger3.card, player3, player3);
          }).set("targets", trigger2.targets).set("card", trigger2.card).forResult();
          if (result.bool && ((_a = result.targets) == null ? void 0 : _a.length)) {
            player2.line(result.targets, "green");
            game.log(result.targets, "\u6210\u4E3A\u4E86", trigger2.card, "\u7684\u76EE\u6807");
            trigger2.targets.addArray(result.targets);
          }
        });
      }
      if (num >= 2) {
        player.when({
          player: "useCard1"
        }).filter((evt, player2) => {
          if (evt.card.name != "sha" || evt.getParent(event.name) != event) {
            return false;
          }
          return true;
        }).step(async (event2, trigger2, player2) => {
          if (typeof trigger2.baseDamage != "number") {
            trigger2.baseDamage = 1;
          }
          trigger2.baseDamage++;
          game.log(trigger2.card, "\u4F24\u5BB3+1");
        });
      }
      if (num >= 3) {
        next.set("oncard", () => {
          const evt = get.event();
          evt.directHit.addArray(game.players);
          game.log(evt.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
        });
      }
      await next;
    }
  },
  //健美圈冲儿
  strongduanti: {
    audio: 2,
    trigger: {
      player: ["chengxiangShowBegin", "drawAfter"]
    },
    filter(event, player) {
      if (event.name == "draw") {
        return true;
      }
      return player.isMaxHp() || player.isMinHp();
    },
    forced: true,
    async content(event, trigger, player) {
      if (trigger.name == "draw") {
        await player.damage("nosource");
      } else {
        if (!trigger.showCards) {
          trigger.showCards = [];
        }
        if (player.isMaxHp()) {
          let card = get.cardPile2((card2) => {
            return get.subtype(card2) == "equip1" || get.is.damageCard(card2);
          });
          if (card) {
            trigger.showCards.add(card);
            await game.cardsGotoOrdering(card).set("relatedEvent", trigger);
          }
        }
        if (player.isMinHp()) {
          let card = get.cardPile2((card2) => {
            return card2.name == "tao" || card2.name == "jiu";
          });
          if (card) {
            trigger.showCards.add(card);
            await game.cardsGotoOrdering(card).set("relatedEvent", trigger);
          }
        }
      }
    },
    derivation: "olchengxiang",
    ai: {
      halfneg: true
    }
  },
  stronglianwu: {
    audio: 2,
    trigger: {
      player: "useCardToPlayered",
      target: "useCardToTargeted"
    },
    filter(event, player) {
      var _a;
      if (((_a = event.card) == null ? void 0 : _a.name) != "sha" || event.targets.length != 1) {
        return false;
      }
      if (!event.target.countCards("he")) {
        return false;
      }
      return event.player.getEquips(1).length || event.getParent().jiu;
    },
    async cost(event, trigger, player) {
      let num = 0;
      if (trigger.player.getEquips(1).length) {
        num++;
      }
      if (trigger.getParent().jiu) {
        num++;
      }
      event.result = await trigger.player.choosePlayerCard(get.prompt2(event.skill, trigger.target, trigger.player), [1, num], "he", trigger.target).set("ai", (button) => {
        let val = get.buttonValue(button);
        if (get.attitude(_status.event.player, get.owner(button.link)) > 0) {
          return -val;
        }
        return val;
      }).forResult();
      event.result.targets = [trigger[player == trigger.player ? "target" : "player"]];
    },
    async content(event, trigger, player) {
      await trigger.target.modedDiscard(event.cards, trigger.player);
    }
  },
  //张角三兄弟
  oltiangong: {
    audio: 2,
    forced: true,
    trigger: {
      player: ["phaseBegin", "phaseEnd"],
      global: ["judgeAfter"]
    },
    filter(event, player) {
      if (event.name == "judge") {
        return event.result.suit == "spade";
      }
      return true;
    },
    async content(event, trigger, player) {
      if (trigger.name == "phase") {
        const name = event.triggername == "phaseBegin" ? "leigong" : "younan", card = get.autoViewAs({ name, isCard: true });
        if (player.hasUseTarget(card, false, false)) {
          await player.chooseUseTarget(card, true, false);
        }
      } else {
        const result = await player.chooseTarget(`\u5929\u516C\uFF1A\u5BF9\u4E00\u540D\u4E0D\u4E3A${get.translation(trigger.player)}\u7684\u89D2\u8272\u9020\u62101\u70B9\u96F7\u7535\u4F24\u5BB3`, true, (card, player2, target) => {
          return get.event().sourcex != target;
        }).set("sourcex", trigger.player).set("ai", (target) => get.damageEffect(target, get.player(), get.player(), "thunder")).forResult();
        if (result == null ? void 0 : result.targets) {
          const target = result.targets[0];
          player.line(target, "thunder");
          await target.damage("nocard", "thunder");
        }
      }
    }
  },
  oldigong: {
    init(player) {
      player.storage.oldigongCount = 0;
    },
    audio: 2,
    trigger: { player: "useCard" },
    forced: true,
    filter(event, player) {
      return game.hasPlayer2((target) => {
        return target.hasHistory("lose", (evt) => {
          const evtx = evt.relatedEvent || evt.getParent();
          if (evtx != event) {
            return false;
          }
          return !Object.values(evt.gaintag_map).flat().includes("oldigong_tag");
        });
      });
    },
    async content(event, trigger, player) {
      if (player.storage.oldigongCount < 4) {
        player.storage.oldigongCount++;
        if (player.storage.oldigongCount == 4) {
          player.changeSkin({ characterName: "taipingsangong" }, "taipingsangong_ultimate");
        }
      }
      if (get.is.damageCard(trigger.card)) {
        trigger.baseDamage++;
      } else {
        player.when("useCardAfter").filter((evt) => evt == trigger).step(async (event2, trigger2, player2) => {
          const target = _status.currentPhase;
          if (!(target == null ? void 0 : target.isIn())) {
            return;
          }
          const result = await target.judge("oldigong", function(card) {
            if (get.color(card) == "red") {
              return 1;
            }
            return 0;
          }).forResult();
          if (result.color == "red") {
            await player2.draw();
          }
        });
      }
    },
    group: ["oldigong_tag"],
    subSkill: {
      tag: {
        charlotte: true,
        silent: true,
        firstDo: true,
        trigger: { player: "gainBegin" },
        filter(event, player) {
          var _a;
          return (_a = event.cards) == null ? void 0 : _a.length;
        },
        async content(event, trigger, player) {
          if (!trigger.gaintag) {
            trigger.gaintag = [];
          }
          trigger.gaintag.add("oldigong_tag");
          player.addTempSkill("oldigong_remove", "roundEnd");
        }
      },
      remove: {
        charlotte: true,
        onremove(player) {
          player.removeGaintag("oldigong_tag");
        }
      }
    }
  },
  olrengong: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    forced: true,
    filter(event, player) {
      const last = player.getLastUsed(1);
      if (!last) {
        return false;
      }
      return get.type2(event.card) != get.type2(last.card) && player.countDiscardableCards(player, "he");
    },
    async content(event, trigger, player) {
      const last = player.getLastUsed(1), type = ["basic", "trick", "equip"].removeArray([get.type2(trigger.card), get.type2(last.card)])[0];
      if (!player.countDiscardableCards(player, "he")) {
        return false;
      }
      await player.chooseToDiscard(`\u4EBA\u516C\uFF1A\u8BF7\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4ECE\u724C\u5806\u83B7\u5F97\u4E00\u5F20${get.translation(type)}\u724C`, "he", true);
      const card = get.cardPile2((card2) => get.type2(card2) == type);
      if (card) {
        await player.gain(card, "gain2");
      } else {
        player.chat(`\u9EC4\u5929\u5728\u4E0A\uFF0C\u8D50\u6211${get.translation(type)}`);
      }
    },
    init(player) {
      player.addSkill("olrengong_mark");
    },
    onremove(player) {
      player.removeSkill("olrengong_mark");
    },
    subSkill: {
      mark: {
        charlotte: true,
        silent: true,
        init(player, skill) {
          const history = player.getLastUsed();
          if (!history) {
            return;
          }
          const card = history.card;
          player.storage[skill] = get.type2(card);
          player.markSkill(skill);
          game.broadcastAll(
            function(player2, type) {
              if (player2.marks.olrengong_mark) {
                player2.marks.olrengong_mark.firstChild.innerHTML = get.translation(type).slice(0, 1);
              }
            },
            player,
            get.type2(card)
          );
        },
        intro: {
          content: "\u4E0A\u6B21\u4F7F\u7528\uFF1A$"
        },
        onremove: true,
        trigger: {
          global: "useCard1"
        },
        async content(event, trigger, player) {
          lib.skill[event.name].init(player, event.name);
        }
      }
    }
  },
  //烈袁绍袁术
  dclieti: {
    trigger: {
      //因为需要兼容联机，所以加上replaceHandcards的时机，该事件是联机时的手气卡事件
      global: ["gameDrawBegin", "replaceHandcardsBegin"]
    },
    forced: true,
    popup: false,
    async content(event, trigger, player) {
      const me = player;
      if (trigger.name == "gameDraw") {
        player.logSkill(event.name);
        const numx = trigger.num;
        trigger.num = typeof numx == "function" ? function(player2) {
          if (player2 == me) {
            return 2 * numx(player2);
          }
          return numx(player2);
        } : function(player2) {
          if (player2 == me) {
            return 2 * numx;
          }
          return numx;
        };
        player.changeSkin({ characterName: "yuanshaoyuanshu" }, "yuanshaoyuanshu_shao");
      }
      if (!trigger.gaintag) {
        trigger.gaintag = {};
      }
      trigger.gaintag[me.playerid] = (num, cards) => {
        const numy = Math.ceil(num / 2);
        return [
          [cards.slice(0, numy), "yuanshaoyuanshu_shu"],
          [cards.slice(numy, num), "yuanshaoyuanshu_shao"]
        ];
      };
    },
    mod: {
      cardEnabled2(card, player) {
        if (get.itemtype(card) != "card" || !player.getCards("h").includes(card)) {
          return;
        }
        if (player.hasSkill("dcshigong", null, false, false) && player.storage.dcshigong_first !== false) {
          return;
        }
        if (!card.hasGaintag(lib.skill.dclieti.getName(player))) {
          return false;
        }
      },
      ignoredHandcard(card, player) {
        if (!card.hasGaintag(lib.skill.dclieti.getName(player))) {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name == "phaseDiscard" && !card.hasGaintag(lib.skill.dclieti.getName(player))) {
          return false;
        }
      }
    },
    getName(player) {
      const name = player.tempname.find((i) => i.indexOf("yuanshaoyuanshu") == 0);
      if (name) {
        return name;
      }
      return player.name1;
    },
    group: "dclieti_mark",
    subSkill: {
      mark: {
        trigger: {
          player: "gainBegin"
        },
        filter(event, player) {
          var _a;
          return (_a = event.cards) == null ? void 0 : _a.length;
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          if (!trigger.gaintag) {
            trigger.gaintag = [];
          }
          const name = lib.skill.dclieti.getName(player);
          trigger.gaintag.add(name);
        }
      }
    }
  },
  dcshigong: {
    locked: true,
    direct: true,
    trigger: { player: "useCard" },
    filter(event, player) {
      return player.getHistory("useCard", (evt) => {
        return player.hasHistory("lose", (evtx) => {
          var _a, _b, _c;
          if ((evtx.relatedEvent || evtx.getParent()) != evt) {
            return false;
          }
          return (_c = (_b = (_a = evtx.getl) == null ? void 0 : _a.call(evtx, player)) == null ? void 0 : _b.hs) == null ? void 0 : _c.length;
        });
      }).indexOf(event) == 0;
    },
    async content(event, trigger, player) {
      player.storage.dcshigong_first = false;
      player.when({ global: "phaseAfter" }).step(async () => {
        delete player.storage.dcshigong_first;
      });
      if (lib.skill.dclieti.getName(player).indexOf("yuanshaoyuanshu") != 0) {
        return false;
      }
      const gaintag = [];
      player.checkHistory("lose", (evt) => {
        if ((evt.relatedEvent || evt.getParent()) != trigger) {
          return false;
        }
        gaintag.addArray(
          Object.values(evt.gaintag_map).flat().filter((tag) => tag.indexOf("yuanshaoyuanshu") == 0)
        );
      });
      if (gaintag.length == 1 && gaintag[0] != lib.skill.dclieti.getName(player)) {
        const name = gaintag[0];
        player.when({ player: "useCardAfter" }).filter((evt) => evt.card == trigger.card).step(async (event2, trigger2, player2) => {
          player2.logSkill(event2.name);
          player2.changeSkin({ characterName: "yuanshaoyuanshu" }, name);
          if (name == "yuanshaoyuanshu_shao") {
            await player2.chooseUseTarget({ name: "wanjian", isCard: true }, true);
          }
          if (name == "yuanshaoyuanshu_shu") {
            await player2.draw(2);
          }
        });
      }
    },
    ai: {
      combo: "dclieti"
    }
  },
  dcluankui: {
    trigger: {
      source: ["damageSource"],
      player: ["gainAfter"],
      global: ["loseAsyncAfter"]
    },
    filter(event, player) {
      var _a, _b;
      if (event.name == "damage") {
        return player.getHistory("sourceDamage", (evt) => evt.num).indexOf(event) == 1 && player.countDiscardableCards(player, "h", (card) => card.hasGaintag("yuanshaoyuanshu_shao"));
      } else {
        return ((_b = (_a = event.getg) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.length) && player.getHistory("gain", (evt) => evt.cards.length).indexOf(event) == 1 && player.countDiscardableCards(player, "h", (card) => card.hasGaintag("yuanshaoyuanshu_shu"));
      }
    },
    async cost(event, trigger, player) {
      const name = trigger.name, tag = name == "damage" ? "yuanshaoyuanshu_shao" : "yuanshaoyuanshu_shu";
      let str = `###${get.prompt(event.skill)}###`;
      if (name == "damage") {
        str += "\u5F03\u7F6E\u4E00\u5F20\u300C\u8881\u7ECD\u300D\u724C\u4EE4\u81EA\u5DF1\u672C\u56DE\u5408\u4E0B\u6B21\u9020\u6210\u7684\u4F24\u5BB3\u7FFB\u500D";
      } else {
        str += "\u5F03\u7F6E\u4E00\u5F20\u300C\u8881\u672F\u300D\u724C\u4EE4\u81EA\u5DF1\u672C\u56DE\u5408\u4E0B\u6B21\u6478\u724C\u7FFB\u500D";
      }
      event.result = await player.chooseToDiscard(str, "h", "chooseonly", (card) => card.hasGaintag(get.event().tag)).set("tag", tag).set("ai", (card) => 6 - get.value(card)).forResult();
    },
    async content(event, trigger, player) {
      const cards = event.cards, name = trigger.name;
      await player.discard(cards);
      if (name == "damage") {
        player.addTempSkill(event.name + "_damage");
      } else {
        player.addTempSkill(event.name + "_draw");
      }
    },
    subSkill: {
      damage: {
        audio: "dcluankui",
        mark: true,
        intro: {
          content: "\u4E0B\u6B21\u9020\u6210\u4F24\u5BB3\u7FFB\u500D"
        },
        charlotte: true,
        forced: true,
        trigger: { source: "damageBegin1" },
        async content(event, trigger, player) {
          trigger.num *= 2;
          player.removeSkill(event.name);
        }
      },
      draw: {
        audio: "dcluankui",
        mark: true,
        intro: {
          content: "\u4E0B\u6B21\u6478\u724C\u7FFB\u500D"
        },
        charlotte: true,
        forced: true,
        trigger: { player: "drawBegin" },
        async content(event, trigger, player) {
          trigger.num *= 2;
          player.removeSkill(event.name);
        }
      }
    },
    ai: {
      combo: "dclieti"
    }
  },
  //田忌
  dcweiji: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return event.isFirstTarget && event.targets.some((i) => i !== player);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return target !== player2 && get.event().getTrigger().targets.includes(target);
      }).set("ai", (target) => {
        const player2 = get.player();
        return 2 + Math.sign(get.attitude(player2, target)) + Math.random();
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0], numbers = Array.from({ length: 3 }).map((_, i) => (i + 1).toString());
      const { control: num1 } = await player.chooseControl(numbers).set("ai", () => {
        const { player: player2, target: target2 } = get.event().getParent();
        if (get.attitude(player2, target2) > 0 || get.attitude(target2, player2) > 0) {
          return 2;
        }
        return get.rand(0, 2);
      }).set("prompt", "\u8BF7\u9009\u62E9\u4F60\u7ED9" + get.translation(target) + "\u8BBE\u4E0B\u7684\u96BE\u9898").forResult();
      game.log(player, "\u9009\u62E9\u4E86\u4E00\u4E2A\u6570\u5B57");
      player.chat("\u6211\u9009\u7684" + [1, 2, 3, 114514, 1919810].randomGet() + "\uFF0C\u4F60\u4FE1\u5417");
      await game.delayx();
      const { control: num2 } = await target.chooseControl(numbers).set("ai", () => {
        const { player: player2, target: target2 } = get.event().getParent();
        if (get.attitude(player2, target2) > 0 || get.attitude(target2, player2) > 0) {
          return 0;
        }
        return get.rand(0, 2);
      }).set("prompt", "\u8BF7\u731C\u6D4B" + get.translation(player) + "\u9009\u62E9\u7684\u6570\u5B57").forResult();
      target.chat("\u6211\u731C\u662F" + num2 + "\uFF01");
      await game.delayx();
      player.chat(num1 === num2 ? "\u60B2" : "\u559C");
      await game.delayx();
      if (num1 !== num2) {
        player.popup("\u6D17\u5177");
        player.chat("\u5B69\u5B50\u4EEC\uFF0C\u8FD9\u5F88\u597D\u7B11");
        await player.draw(parseInt(num1));
      } else {
        player.popup("\u676F\u5177");
        player.chat("\u5B69\u5B50\u4EEC\uFF0C\u8FD9\u4E0D\u597D\u7B11");
      }
    }
  },
  dcsaima: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      const card = event.card;
      if (get.type(card) !== "equip" || ![3, 4, 6].map((str) => "equip" + str).some((item) => get.subtypes(card).includes(item))) {
        return false;
      }
      return game.hasPlayer((target) => player.canCompare(target));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return player2.canCompare(target);
      }).set("ai", (target) => {
        const player2 = get.player();
        return get.damageEffect(target, player2, player2) + Math.max(3, target.countCards("h")) * get.effect(target, { name: "guohe_copy", position: "h" }, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      let num = 0, win = 0;
      while (num < 3) {
        num++;
        const { bool } = await player.chooseToCompare(target).forResult();
        if (bool) {
          win++;
          game.log("\u53CC\u65B9\u62FC\u70B9\u5269\u4F59", "#y" + (3 - num), "\u573A\uFF0C", player, "\u5DF2\u8D62", "#g" + win, "\u573A");
        }
      }
      if (win >= 2) {
        if (win === 2) {
          player.chat("\u4ECA\u4EE5\u543E\u4E4B\u4E0B\u9A77\u4E0E\u541B\u4E0A\u9A77\uFF0C\u53D6\u543E\u9A77\u4E0E\u541B\u4E2D\u9A77\uFF0C\u53D6\u543E\u4E2D\u9A77\u4E0E\u541B\u4E0B\u9A77\u3002\u5219\u543E\u4E00\u4E0D\u80DC\u800C\u518D\u80DC");
        }
        player.line(target);
        await target.damage();
      }
    }
  },
  //夏侯恩
  olyinfeng: {
    audio: 2,
    trigger: { global: ["gainAfter", "loseAsyncAfter"] },
    getIndex(event, player) {
      return game.filterPlayer((current) => {
        var _a, _b, _c, _d;
        if (current == player) {
          return false;
        }
        const cards = (_a = event.getg) == null ? void 0 : _a.call(event, current);
        if (!(cards == null ? void 0 : cards.length)) {
          return false;
        }
        return ((_d = (_c = (_b = event.getl) == null ? void 0 : _b.call(event, player)) == null ? void 0 : _c.hs) == null ? void 0 : _d.some((card) => cards.includes(card))) && (cards.some((card) => card.name == "chixueqingfeng") || player.countCards("h", { name: "chixueqingfeng" }));
      }).sortBySeat();
    },
    filter(event, player, name, target) {
      if (event.name === "loseAsync" && event.type !== "gain") {
        return false;
      }
      return target == null ? void 0 : target.isIn();
    },
    forced: true,
    logTarget: (event, player, name, target) => target,
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      if (player.countCards("h", { name: "chixueqingfeng" })) {
        await target.damage();
      }
      if (trigger.getg(target).some((card) => card.name == "chixueqingfeng")) {
        await player.damage(target);
      }
    },
    group: "olyinfeng_gain",
    subSkill: {
      gain: {
        audio: "olyinfeng",
        trigger: {
          global: ["phaseBefore", "loseAfter", "loseAsyncAfter"],
          player: "enterGame"
        },
        forced: true,
        filter(event, player) {
          if (event.name.indexOf("lose") == 0) {
            if (event.type != "discard" || event.getlx === false || event.position != ui.discardPile) {
              return false;
            }
            return event.getd().some((card) => card.name == "chixueqingfeng" && get.position(card, true) == "d");
          }
          return event.name != "phase" || game.phaseNumber == 0;
        },
        async content(event, trigger, player) {
          if (trigger.name.indexOf("lose") == 0) {
            await player.loseHp();
            const cards = trigger.getd().filter((card) => card.name == "chixueqingfeng" && get.position(card, true) == "d");
            if (cards.length) {
              await player.gain(cards, "gain2");
            }
          } else {
            await player.gain(game.createCard2("chixueqingfeng", "spade", 6), "gain2");
          }
        }
      }
    }
  },
  olfulu: {
    audio: 2,
    trigger: { global: "useCardAfter" },
    filter(event, player) {
      var _a;
      const { card, player: target, targets } = event;
      if (card.name != "sha" || !target.countCards("h")) {
        return false;
      }
      if (player == target) {
        return targets.some((i) => i.isIn());
      }
      return ((_a = event.olfulu_map) == null ? void 0 : _a[player.playerid]) && targets.includes(player);
    },
    async cost(event, trigger, player) {
      const { player: target } = trigger;
      if (player == target) {
        event.result = await player.chooseCardTarget({
          prompt: get.prompt(event.skill),
          prompt2: "\u4EA4\u7ED9\u5176\u4E2D\u4E00\u540D\u89D2\u8272\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u5176\u81F3\u591A\u4E24\u5F20\u624B\u724C",
          filterCard: true,
          filterTarget(card, player2, target2) {
            return get.event().targets.includes(target2);
          },
          ai1(card) {
            const { player: player2, targets } = get.event();
            if (player2.countCards("h", { name: "chixueqingfeng" }) && player2.hasSkill("olyinfeng") && targets.some((target2) => get.damageEffect(target2, player2, player2) > 0)) {
              if (card.name == "chixueqingfeng") {
                return 0;
              }
              return 6.5 - get.value(card);
            }
            if (targets.some((target2) => get.effect(target2, { name: "shunshou_copy", position: "h" }, player2, player2) > 0)) {
              return 6.5 - get.value(card);
            }
            return 0;
          },
          ai2(target2) {
            const { player: player2, targets } = get.event();
            const cards = ui.selected.cards;
            if (!cards.length) {
              return 0;
            }
            const { name } = cards[0];
            const eff = get.effect(target2, { name: "shunshou_copy", position: "h" }, player2, player2) * Math.min(2, target2.countCards("h"));
            if (player2.countCards("h", { name: "chixueqingfeng" }) && name != "chixueqingfeng" && player2.hasSkill("olyinfeng")) {
              return get.damageEffect(target2, player2, player2) + eff;
            }
            return eff;
          }
        }).set(
          "targets",
          trigger.targets.filter((i) => i.isIn())
        ).forResult();
      } else {
        event.result = await target.chooseCard("h", get.prompt(event.skill), `\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u5176\u81F3\u591A\u4E24\u5F20\u624B\u724C`).set("ai", (card) => {
          const { player: player2, target: target2 } = get.event();
          const att = get.attitude(player2, target2);
          if (att > 0) {
            const bool = target2.countCards("h", { name: "chixueqingfeng" });
            if (!target2.countCards("h")) {
              return 0;
            }
            return !bool && player2.needsToDiscard() ? 6 - get.value(card) : 0;
          }
          return get.effect(target2, { name: "shunshou_copy", position: "h" }, player2, player2) > 0 ? 6 - get.value(card) : 0;
        }).set("target", player).forResult();
      }
    },
    async content(event, trigger, player) {
      const { player: target } = trigger;
      const { cards, targets } = event;
      if (player == target) {
        const [target2] = targets;
        await player.give(cards, target2);
        if (target2.countGainableCards(player, "h")) {
          await player.gainPlayerCard(target2, "h", [1, 2], true);
        }
      } else {
        await target.give(cards, player);
        if (player.countGainableCards(target, "h")) {
          await target.gainPlayerCard(player, "h", [1, 2], true);
        }
      }
    },
    group: "olfulu_record",
    subSkill: {
      record: {
        trigger: { global: "useCard1" },
        silent: true,
        forced: true,
        popup: false,
        firstDo: true,
        filter(event, player) {
          const { card, player: target } = event;
          if (card.name != "sha") {
            return false;
          }
          return target != player && target.getHp() < player.getHp();
        },
        async content(event, trigger, player) {
          if (!trigger.olfulu_map) {
            trigger.olfulu_map = {};
          }
          trigger.olfulu_map[player.playerid] = true;
        }
      }
    }
  },
  //韩氏芜湖
  oljuejue: {
    audio: 2,
    trigger: {
      player: "useCard"
    },
    forced: true,
    filter(event, player) {
      if (!["sha", "shan", "tao", "jiu"].includes(get.name(event.card))) {
        return false;
      }
      return player.getAllHistory("useCard", (evt) => get.name(evt.card) === get.name(event.card)).indexOf(event) == 0;
    },
    async content(event, trigger, player) {
      if (trigger.card.name != "jiu") {
        trigger.baseDamage++;
      }
      trigger.addCount = false;
      const stat = player.getStat().card;
      const name = trigger.card.name;
      if (typeof stat[name] === "number") {
        stat[name]--;
      }
      trigger.set(event.name, true);
      player.when({ player: "useCardAfter" }).filter((evt) => evt.card === trigger.card && evt.oljuejue).step(async (event2, trigger2, player2) => {
        if (trigger2.cards.filterInD().length) {
          await player2.gain(trigger2.cards.filterInD(), "gain2");
        }
      });
    }
  },
  olpimi: {
    audio: 2,
    trigger: {
      player: "useCardToPlayered",
      target: "useCardToTargeted"
    },
    filter(event, player) {
      if (!event.card || event.targets.length != 1 || !event.player.isIn()) {
        return false;
      }
      return event.player !== player && player === event.targets[0] && event.player.hasCard((card) => lib.filter.canBeDiscarded(card, player, event.player), "he") || event.player === player && player !== event.targets[0] && player.hasCard((card) => lib.filter.cardDiscardable(card, player, "olpimi"), "he");
    },
    async cost(event, trigger, player) {
      let result, str = "\u7684\u4E00\u5F20\u724C\u4F7F\u6B64\u724C\u4F24\u5BB3\u6216\u56DE\u590D\u503C+1\uFF0C\u82E5\u4F7F\u7528\u8005\u7684\u624B\u724C\u6700\u591A\u6216\u6700\u5C11\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u4E14\u6B64\u6280\u80FD\u672C\u56DE\u5408\u5931\u6548\u3002";
      if (player === trigger.player) {
        result = player.chooseToDiscard("he", get.prompt(event.skill), "\u5F03\u7F6E" + get.translation(trigger.player) + str, "chooseonly").set("ai", (card) => {
          const player2 = get.player();
          let val = player2.getUseValue(card);
          const evt = get.event().getTrigger();
          const att = get.attitude(player2, evt.targets[0]);
          if (att > 0 && !["tao", "jiu"].includes(get.name(evt.card))) {
            return false;
          }
          if (get.name(card) === "sha" && player2.getUseValue(card) > 0) {
            val += 5;
          }
          return 20 - val;
        });
      } else {
        result = player.discardPlayerCard("he", trigger.player).set("chooseonly", true).set("prompt", get.prompt(event.skill)).set("prompt2", "\u5F03\u7F6E" + get.translation(trigger.player) + str).set("ai", (button) => {
          const player2 = get.player(), card = button.link;
          const event2 = get.event().getTrigger(), target = event2.player;
          if (get.attitude(player2, target) > 0) {
            return 0;
          }
          let eff = get.effect(target, { name: "guohe_copy2" }, player2, player2);
          if (eff <= 0) {
            return 0;
          }
          if (get.tag(event2.card, "damage")) {
            eff += get.effect(player2, event2.card, target, player2);
          }
          return eff > 0 ? get.value(card) * (1 + Math.random()) : 0;
        });
      }
      event.result = await result.forResult();
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await trigger.player.modedDiscard(event.cards, player);
      trigger.getParent().baseDamage++;
      if (trigger.player.isMinHandcard() || trigger.player.isMaxHandcard()) {
        await player.draw();
        player.tempBanSkill(event.name);
      }
    }
  },
  //食岑昏
  dcbaoshi: {
    trigger: { player: "phaseDrawEnd" },
    async content(event, trigger, player) {
      let cards = [];
      while (true) {
        const next = game.cardsGotoOrdering(get.cards(cards.length > 0 ? 1 : 2));
        await next;
        cards.addArray(next.cards);
        game.log(player, "\u4EAE\u51FA\u4E86", next.cards);
        await player.showCards(get.translation(player) + "\u4EAE\u51FA\u7684\u724C", cards);
        let numx = cards.filter((c) => !["tao", "jiu"].includes(get.name(c, player))).reduce((sum, card) => sum + get.cardNameLength(card), 0);
        if (numx > 10) {
          return;
        }
        const result = await player.chooseControlList(get.translation(event.name) + "\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879\uFF08\u5DF2\u4EAE\u51FA\u724C\u540D\u5B57\u6570\u4E4B\u548C\u4E3A" + numx + "\uFF09", ["\u83B7\u5F97" + get.translation(cards), "\u518D\u4EAE\u51FA\u4E00\u5F20\u724C"], true).set("ai", () => get.event().numx < 7 ? 1 : 0).set("numx", numx).forResult();
        if (result.index == 0) {
          await player.gain(cards, "gain2");
          break;
        }
      }
    }
  },
  dcxinggong: {
    enable: "phaseUse",
    filter: (event) => {
      var _a;
      return (_a = event.dcshixinggong_cards) == null ? void 0 : _a.length;
    },
    onChooseToUse: (event) => {
      if (game.online || event.type !== "phase" || event.dcshixinggong_cards) {
        return;
      }
      event.set("dcshixinggong_cards", _status.discarded);
    },
    usable: 1,
    chooseButton: {
      dialog: (event) => {
        return ui.create.dialog('###\u5174\u529F###<div class="text center">\u8BF7\u9009\u62E9\u8981\u4ECE\u5F03\u724C\u5806\u83B7\u5F97\u7684\u724C</div>', event.dcshixinggong_cards, "hidden");
      },
      select: [1, Infinity],
      allowChooseAll: true,
      check: (button) => {
        const player = get.player();
        if (player.hasSkillTag("filterDamage") || player.hasSkillTag("nodamage")) {
          return get.value(button.link);
        }
        if (ui.selected.buttons.length >= player.getHp() && get.damageEffect(player, player, player) < 0) {
          return 0;
        }
        return get.value(button.link);
      },
      backup: (links) => {
        return {
          audio: "dcshixinggong",
          card: links,
          async content(event, trigger, player) {
            const card = lib.skill.dcxinggong_backup.card;
            await player.gain(card, "gain2");
            const num = card.length - player.getHp();
            if (num > 0) {
              await player.damage(num);
            }
          }
        };
      },
      prompt: (links) => '###\u5174\u529F###<div class="text center">\u70B9\u51FB\u201C\u786E\u5B9A\u201D\u83B7\u5F97' + get.translation(links) + "</div>"
    },
    ai: {
      order: 1,
      threaten: 2,
      result: { player: 11 }
    },
    subSkill: { backup: {} }
  },
  //年兽
  olsuichong: {
    trigger: {
      global: "phaseBefore",
      player: ["phaseZhunbeiBegin", "enterGame"]
    },
    filter(event, player) {
      if (!get.info("olsuichong").derivation.some((skill) => !player.hasSkill(skill, null, false, false))) {
        return false;
      }
      if (event.name !== "phaseZhunbei") {
        return event.name !== "phase" || game.phaseNumber === 0;
      }
      if (!_status.connectMode && game.changeCoin && lib.config.coin < Math.max(10, game.countPlayer() + 1)) {
        return false;
      }
      return game.getAllGlobalHistory("everything", (evt) => {
        var _a;
        return evt.name === "olsuichong" && evt.player === player && ((_a = evt._trigger) == null ? void 0 : _a.name) === "phaseZhunbei";
      }).length < 3;
    },
    prompt2(event, player) {
      const cost = !_status.connectMode && game.changeCoin;
      return (cost ? "\u6D88\u8017" + Math.max(10, game.countPlayer() + 1) + "\u91D1\u5E01" : "") + "\u53D1\u8D77\u62FC\u624B\u6C14\u7EA2\u5305\uFF0C\u624B\u6C14\u6700\u597D\u7684\u89D2\u8272\u4ECE\u4E09\u4E2A\u751F\u8096\u517D\u6280\u80FD\u4E2D\u9009\u62E9\u4E00\u4E2A\u4EE4\u4F60\u83B7\u5F97";
    },
    logTarget: () => game.filterPlayer(),
    async cost(event, trigger, player) {
      const cost = !_status.connectMode && game.changeCoin;
      if (trigger.name == "phaseZhunbei") {
        event.result = await player.chooseBool({
          prompt: "\u5C81\u795F\uFF1A" + (cost ? "\u6D88\u8017" + Math.max(10, game.countPlayer() + 1) + "\u91D1\u5E01" : "") + "\u53D1\u8D77\u62FC\u624B\u6C14\u7EA2\u5305\uFF0C\u624B\u6C14\u6700\u597D\u7684\u89D2\u8272\u4ECE\u4E09\u4E2A\u751F\u8096\u517D\u6280\u80FD\u4E2D\u9009\u62E9\u4E00\u4E2A\u4EE4\u4F60\u83B7\u5F97",
          ai: () => true
        }).forResult();
      } else {
        event.result = {
          bool: true
        };
      }
    },
    async content(event, trigger, player) {
      var _a;
      const targets = game.filterPlayer().sortBySeat(player);
      let coin = Math.max(10, game.countPlayer() + 1);
      const cost = !_status.connectMode && game.changeCoin;
      if (cost) {
        game.changeCoin(-coin);
      }
      let humans = targets.filter((current) => current === game.me || current.isOnline());
      let locals = targets.slice().removeArray(humans).randomSort(), coinMap = /* @__PURE__ */ new Map([]);
      event._global_waiting = true;
      let time = 1e4, eventId = get.id();
      const send = (current, eventId2) => {
        get.info("olsuichong").chooseOk(current, eventId2);
        game.resume();
      };
      if (lib.configOL && lib.configOL.choose_timeout) {
        time = parseInt(lib.configOL.choose_timeout) * 1e3;
      }
      for (let i of targets) {
        i.showTimer(time);
      }
      if (humans.length > 0) {
        const solve = function(resolve, reject) {
          return function(result2, player2) {
            coinMap.set(player2, get.info("olsuichong").getNum(coin, coinMap, targets.length));
            resolve();
          };
        };
        await Promise.all(
          humans.map((current) => {
            return new Promise((resolve, reject) => {
              if (current.isOnline()) {
                current.send(send, current, eventId);
                current.wait(solve(resolve, reject));
              } else {
                const next = get.info("olsuichong").chooseOk(current, eventId);
                const solver = solve(resolve, reject);
                if (_status.connectMode) {
                  game.me.wait(solver);
                }
                return next.forResult().then((result2) => {
                  if (_status.connectMode) {
                    game.me.unwait(result2, current);
                  } else {
                    solver(result2, current);
                  }
                });
              }
            });
          })
        ).catch(() => {
        });
        game.broadcastAll("cancel", eventId);
      }
      if (locals.length > 0) {
        for (let current of locals) {
          coinMap.set(current, get.info("olsuichong").getNum(coin, coinMap, targets.length));
        }
      }
      delete event._global_waiting;
      for (let i of targets) {
        i.hideTimer();
      }
      const videoId = lib.status.videoId++, list = Array.from(coinMap.entries()).sort((a, b) => b[1] - a[1]), winner = list[0][0];
      if (cost) {
        game.changeCoin(coinMap.get(player));
      }
      game.log(winner, "\u4E3A\u672C\u6B21", "#y\u62FC\u624B\u6C14", "\u4E2D\u624B\u6C14\u6700\u597D\u7684\u89D2\u8272");
      game.broadcastAll(
        (player2, id, list2, cost2) => {
          const dialog = ui.create.dialog(get.translation(player2) + "\u53D1\u8D77\u4E86\u62FC\u624B\u6C14\u7EA2\u5305");
          dialog.videoId = id;
          dialog.classList.add("fullheight");
          const double = list2.length > 4;
          for (let index = 0; index < list2.length; index++) {
            let newRow = [
              {
                item: [[list2[index][0]]],
                ratio: 2
              },
              {
                item: (index === 0 ? "<font color=#FFA500>" : "") + "\u62A2\u5230" + list2[index][1] + (cost2 ? "\u91D1\u5E01" : "\u6B22\u4E50\u8C46") + (index === 0 ? "" : "</font>"),
                ratio: 5
              }
            ];
            if (double && index < list2.length - 1) {
              index++;
              newRow.addArray([
                {
                  item: [[list2[index][0]]],
                  ratio: 2
                },
                {
                  item: "\u62A2\u5230" + list2[index][1] + (cost2 ? "\u91D1\u5E01" : "\u6B22\u4E50\u8C46"),
                  ratio: 5
                }
              ]);
            }
            dialog.addNewRow(...newRow);
          }
        },
        player,
        videoId,
        list,
        cost
      );
      await game.delay(3);
      game.broadcastAll("closeDialog", videoId);
      const skills2 = get.info("olsuichong").derivation.filter((skill2) => !player.hasSkill(skill2, null, false, false)).randomGets(3);
      const result = skills2.length > 1 ? await winner.chooseButton(["\u5C81\u5D07\uFF1A\u8BF7\u9009\u62E9\u4E00\u4E2A\u751F\u8096\u517D\u6280\u80FD\u4EE4" + get.translation(player) + "\u83B7\u5F97", [skills2.map((skill2) => [skill2, '<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div class="skill">\u3010' + get.translation(skill2) + "\u3011</div><div>" + lib.translate[skill2 + "_info"] + "</div></div>"]), "textbutton"]], true).set("ai", () => 1 + Math.random()).forResult() : { bool: true, links: skills2 };
      const skill = (_a = result == null ? void 0 : result.links) == null ? void 0 : _a[0];
      if (skill) {
        winner.line(player);
        await player.addAdditionalSkills("olsuichong", [skill]);
      }
    },
    derivation: ["olzishu", "olchouniu", "olyinhu", "olmaotu", "olchenlong", "olsishe", "olwuma", "olweiyang", "olshenhou", "olyouji", "olxugou", "olhaizhu"],
    /*
    模拟随机抢红包的过程，同时尽量保证公平性。具体思路如下：
    基础分配：每个人至少分配1元，确保每个人都能抢到红包。
    剩余金额分配：将剩余金额随机分配，但尽量保证分配的随机性不会导致先抢的人优势过大。
    随机性与公平性平衡：通过随机分配剩余金额，但限制每次分配的最大值，避免某一个人抢到过多金额。
    */
    getNum(coin, coinMap, max) {
      const remainingCoin = coin - Array.from(coinMap.values()).reduce((sum, num) => sum + num, 0), remainingPeople = max - coinMap.size;
      if (remainingCoin === remainingPeople) {
        return 1;
      }
      if (remainingPeople === 1) {
        return remainingCoin;
      }
      const maxAllocatable = Math.min(remainingCoin - remainingPeople + 1, Math.floor(remainingCoin / remainingPeople) + 1);
      return Math.floor(Math.random() * maxAllocatable) + 1;
    },
    chooseOk(player, eventId) {
      return player.chooseControl("ok").set("prompt", "\u65B0\u5E74\u65B0\u6C14\u8C61\uFF0C\u6765\u62FC\u4E2A\u624B\u6C14\u5427\uFF01").set("prompt2", "\u70B9\u51FB\u201C\u786E\u5B9A\u201D\u8FDB\u884C\u62A2\u7EA2\u5305").set("id", eventId).set("_global_waiting", true);
    }
  },
  olshouhun: {
    trigger: {
      global: "phaseBefore",
      player: ["phaseDrawBegin2", "damageBegin4", "enterGame"]
    },
    filter(event, player) {
      var _a;
      const storage = (_a = player.storage) == null ? void 0 : _a["olshouhun"];
      if (!storage) {
        return false;
      }
      if (event.name === "damage") {
        return storage.some((num) => num < 4);
      }
      if (event.name === "phaseDraw") {
        return !event.numFixed && storage[0] > 0;
      }
      return storage[2] > 0 && (event.name !== "phase" || game.phaseNumber === 0);
    },
    forced: true,
    async content(event, trigger, player) {
      var _a;
      const skill = event.name, storage = player.getStorage(skill, [0, 1, 2]);
      switch (trigger.name) {
        case "damage": {
          if (!((_a = player.storage) == null ? void 0 : _a[skill])) {
            return;
          }
          const list = ["\u6478\u724C\u6570", "\u624B\u724C\u4E0A\u9650", "\u4F53\u529B\u4E0A\u9650"];
          const choices = [0, 1, 2].filter((num) => storage[num] === Math.min(...storage));
          const result = choices.length > 1 ? await player.chooseControl(choices.map((num) => list[num])).set("ai", () => {
            const list2 = ["\u6478\u724C\u6570", "\u4F53\u529B\u4E0A\u9650", "\u624B\u724C\u4E0A\u9650"];
            return get.event().controls.sort((a, b) => list2.indexOf(a) - list2.indexOf(b))[0];
          }).set("prompt", "\u517D\u9B42\uFF1A\u8BF7\u9009\u62E9\u4E00\u4E2A\u6570\u503C\u9879\u6700\u5C0F\u7684\u9009\u9879\uFF0C\u4EE4\u5176\u6570\u503C+1").forResult() : { control: list[choices[0]] };
          const choice = result == null ? void 0 : result.control;
          if (choice) {
            const index = list.indexOf(choice);
            player.popup(choice);
            game.log(player, "\u4EE4", "#g\u3010" + get.translation(skill) + "\u3011", "\u7684", "#y" + choice + "+1");
            player.storage[skill][index]++;
            player.markSkill(skill);
            player.addTip(skill, [get.translation(skill)].concat(player.storage[skill]).join(" "));
            if (index === 2) {
              await player.gainMaxHp();
            }
          }
          break;
        }
        case "phaseDraw":
          trigger.num += storage[0];
          break;
        default:
          await player.gainMaxHp(storage[2]);
          break;
      }
    },
    init(player, skill) {
      player.storage[skill] = player.storage[skill] || [0, 1, 2];
      player.markSkill(skill);
      player.addTip(skill, [get.translation(skill)].concat(player.storage[skill]).join(" "));
    },
    onremove(player, skill) {
      delete player.storage[skill];
      player.removeTip(skill);
    },
    mark: true,
    intro: {
      markcount: (storage) => (storage || [0, 1, 2]).map((num) => num.toString()).join(""),
      content(storage = [0, 1, 2]) {
        return ["\u6478\u724C\u9636\u6BB5\u989D\u5916\u6478" + storage[0] + "\u5F20\u724C", "\u624B\u724C\u4E0A\u9650+" + storage[1], "\u4F53\u529B\u4E0A\u9650+" + storage[2]].map((str) => "<li>" + str).join("<br>");
      }
    },
    mod: { maxHandcard: (player, num) => num + (player.getStorage("olshouhun", [0, 1, 2])[1] || 0) }
  },
  //十二生肖
  olzishu: {
    audio: true,
    enable: "phaseUse",
    usable: 1,
    selectTarget: 1,
    filter(event, player) {
      return game.hasPlayer((target) => get.info("olzishu").filterTarget(null, player, target));
    },
    filterTarget(card, player, target) {
      return target !== player && target.countCards("h") > player.countCards("h");
    },
    async content(event, trigger, player) {
      await player.gainPlayerCard(event.target, "h", true);
      while (game.hasPlayer((target) => get.info(event.name).filterTarget(null, player, target)) && !player.isMaxHandcard()) {
        const result = await player.chooseTarget("\u662F\u5426\u7EE7\u7EED\u83B7\u5F97\u624B\u724C\u6570\u5927\u4E8E\u4F60\u7684\u4E00\u540D\u89D2\u8272\u7684\u4E00\u5F20\u624B\u724C\uFF1F", get.info(event.name).filterTarget).set("ai", function(target) {
          const player2 = get.player();
          return get.effect(target, { name: "shunshou_copy", position: "h" }, player2, player2);
        }).forResult();
        if (result.bool) {
          player.line(result.targets[0]);
          await player.gainPlayerCard(result.targets[0], "h", true);
        } else {
          break;
        }
      }
    },
    ai: {
      order: 0.01,
      result: {
        player(player, target) {
          return get.effect(target, { name: "shunshou_copy", position: "h" }, player, player);
        }
      }
    }
  },
  olchouniu: {
    audio: true,
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      return player.isMinHp();
    },
    forced: true,
    async content(event, trigger, player) {
      await player.recover();
    }
  },
  olyinhu: {
    audio: true,
    enable: "phaseUse",
    filter(event, player) {
      return player.hasCard((card) => get.info("olyinhu").filterCard(card, player), "he");
    },
    filterCard(card, player) {
      if (!lib.filter.cardDiscardable(card, player)) {
        return false;
      }
      return !player.getStorage("olyinhu_used").some((cardx) => get.type2(cardx[2]) === get.type2(card));
    },
    filterTarget: lib.filter.notMe,
    check(card) {
      return 8 - get.value(card);
    },
    position: "he",
    async content(event, trigger, player) {
      const [card] = event.cards;
      player.addTempSkill("olyinhu_used", "phaseUseAfter");
      player.markAuto("olyinhu_used", [[get.translation(get.type2(card)), "", card.name]]);
      const next = event.target.damage();
      await next;
      if (game.getGlobalHistory("everything", (evt) => {
        return evt.name === "dying" && evt.getParent(next.name) === next;
      }).length > 0) {
        player.tempBanSkill("olyinhu");
      }
    },
    ai: {
      order: 7,
      result: {
        player(player, target) {
          return get.damageEffect(target, player, player);
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true,
        intro: {
          name: "\u5F03\u7F6E\u8FC7\u7684\u724C",
          mark(dialog, content = []) {
            if (content.length) {
              dialog.addSmall([content, "vcard"]);
            }
          }
        }
      }
    }
  },
  olmaotu: {
    audio: true,
    trigger: { global: "dyingAfter" },
    filter(event, player) {
      return !player.hasSkill("olmaotu_effect", null, false, false);
    },
    forced: true,
    async content(event, trigger, player) {
      player.addTempSkill("olmaotu_effect", { player: "phaseBegin" });
    },
    subSkill: {
      effect: {
        charlotte: true,
        mod: {
          targetEnabled(card, player, target) {
            if (player !== target && player.getHp() >= target.getHp()) {
              return false;
            }
          }
        },
        mark: true,
        intro: { content: "\u4E0D\u80FD\u6210\u4E3A\u4F53\u529B\u503C\u5927\u4E8E\u7B49\u4E8E\u4F60\u7684\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u7684\u76EE\u6807" }
      }
    }
  },
  olchenlong: {
    audio: true,
    enable: "phaseUse",
    filterTarget: lib.filter.notMe,
    usable: 1,
    async content(event, trigger, player) {
      var _a;
      player.addTempSkill("olchenlong_temp");
      const result = await player.chooseNumbers(get.translation(event.name), [{ prompt: "\u8BF7\u9009\u62E9\u4F60\u8981\u5931\u53BB\u7684\u4F53\u529B\u503C", min: 1, max: 2 }], true).set("processAI", () => {
        const player2 = get.player();
        let num2 = Math.min(2, player2.getHp() - 1);
        if (!player2.hasCard((card) => player2.canSaveCard(card, player2), "hs")) {
          num2 = Math.min(2, player2.getHp());
        }
        return [num2];
      }).forResult(), num = (_a = result.numbers) == null ? void 0 : _a[0];
      if (num) {
        await player.loseHp(num);
        await event.target.damage(num);
      }
    },
    ai: {
      order: 1,
      result: {
        player(player, target) {
          if (player.getHp() + player.countCards("hs", (card) => player.canSaveCard(card, player)) <= 1) {
            return 0;
          }
          return get.damageEffect(target, player, player);
        }
      }
    },
    subSkill: {
      temp: {
        audio: "olchenlong",
        charlotte: true,
        trigger: { player: "dying" },
        filter(event, player) {
          return event.getParent("loseHp").name === "olchenlong";
        },
        async content(event, trigger, player) {
          await player.loseMaxHp();
        }
      }
    }
  },
  olsishe: {
    audio: true,
    trigger: { player: "damageEnd" },
    filter(event, player) {
      var _a;
      return (_a = event.source) == null ? void 0 : _a.isIn();
    },
    check(event, player) {
      return get.damageEffect(event.source, player, player) > 0;
    },
    logTarget: "source",
    async content(event, trigger, player) {
      await trigger.source.damage(trigger.num);
    },
    ai: {
      threaten: 0.6,
      maixie: true,
      effect: {
        target(card, player, target) {
          if (player.hasSkillTag("jueqing", false, target)) {
            return [1, -1.5];
          }
          if (target.hasFriend() && get.tag(card, "damage")) {
            return [1, 0, 0, -0.7];
          }
        }
      }
    }
  },
  olwuma: {
    audio: true,
    trigger: { target: "useCardToTargeted" },
    filter(event, player) {
      return event.player !== player && get.type2(event.card) === "trick";
    },
    forced: true,
    async content(event, trigger, player) {
      await player.draw();
    },
    group: ["olwuma_turn", "olwuma_skip"],
    subSkill: {
      turn: {
        audio: "olwuma",
        trigger: { player: "turnOverBefore" },
        filter(event, player) {
          return !player.isTurnedOver();
        },
        forced: true,
        async content(event, trigger, player) {
          trigger.cancel();
        }
      },
      skip: {
        audio: "olwuma",
        trigger: {
          player: ["phaseAnySkipped", "phaseAnyCancelled"]
        },
        forced: true,
        async content(event, trigger, player) {
          game.log(player, "\u6062\u590D\u4E86", trigger.name);
          player[trigger.name]();
        }
      }
    }
  },
  olweiyang: {
    audio: true,
    enable: "phaseUse",
    filter(event, player) {
      if (!player.hasCard((card) => lib.filter.cardDiscardable(card, player), "he")) {
        return false;
      }
      return game.hasPlayer((target) => target.isDamaged());
    },
    filterCard(card, player) {
      var _a;
      if (!lib.filter.cardDiscardable(card, player)) {
        return false;
      }
      return !((_a = ui.selected.cards) == null ? void 0 : _a.some((cardx) => get.type2(card) === get.type2(cardx)));
    },
    selectCard: [1, Infinity],
    position: "he",
    complexCard: true,
    check(card) {
      var player = _status.event.player;
      var count = game.filterPlayer(function(current) {
        return current.isDamaged() && get.attitude(player, current) > 2;
      }).length;
      if (ui.selected.cards.length >= count) {
        return -1;
      }
      return 8 - get.value(card);
    },
    filterTarget(card, player, target) {
      return target.isDamaged();
    },
    selectTarget() {
      return ui.selected.cards.length;
    },
    usable: 1,
    async content(event, trigger, player) {
      const { target } = event;
      await target.recover();
    },
    ai: {
      order: 6,
      result: {
        player(player, target) {
          return get.recoverEffect(target, player, player);
        }
      }
    }
  },
  olshenhou: {
    audio: true,
    trigger: { target: "useCardToTargeted" },
    filter(event, player) {
      return event.player !== player && event.card.name === "sha";
    },
    check(event, player) {
      return get.effect(player, event.card, event.player, player) <= 0;
    },
    async content(event, trigger, player) {
      const result = await player.judge((card) => get.color(card) === "red" ? 2 : -2).forResult();
      if (result.bool) {
        trigger.getParent().excluded.add(player);
      }
    },
    ai: {
      effect: {
        target(card) {
          if (card.name === "sha") {
            return [1, 0.4];
          }
        }
      }
    }
  },
  olyouji: {
    audio: true,
    trigger: { player: "phaseDrawBegin2" },
    filter(event, player) {
      return game.roundNumber > 0 && !event.numFixed;
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.num += Math.min(5, game.roundNumber);
    }
  },
  olxugou: {
    mod: {
      targetInRange(card, player, target) {
        if (card.name === "sha" && ["unsure", "red"].includes(get.color(card))) {
          return true;
        }
      }
    },
    audio: true,
    trigger: { player: "useCard" },
    filter(event, player) {
      return event.card.name === "sha" && get.color(event.card) === "red";
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.baseDamage++;
    },
    ai: {
      effect: {
        player(card, player, target) {
          if (card.name === "sha" && get.color(card) === "red") {
            if (get.attitude(player, target) > 0) {
              return [1, -0.5];
            }
            return [1, 0.8];
          }
        }
      }
    },
    group: "olxugou_buff",
    subSkill: {
      buff: {
        audio: "olxugou",
        trigger: { target: "shaBefore" },
        filter(event, player) {
          return get.color(event.card) == "red";
        },
        forced: true,
        async content(event, trigger, player) {
          trigger.cancel();
        },
        ai: {
          effect: {
            target(card, player, target) {
              if (card.name === "sha" && get.color(card) === "red") {
                return "zerotarget";
              }
            }
          }
        }
      }
    }
  },
  olhaizhu: {
    audio: true,
    trigger: {
      player: "phaseZhunbeiBegin",
      global: ["loseAfter", "loseAsyncAfter"]
    },
    filter(event, player) {
      if (event.name === "phaseZhunbei") {
        return player.isMaxHandcard();
      }
      if (event.type !== "discard" || event.getlx === false) {
        return false;
      }
      return game.hasPlayer((target) => {
        var _a, _b, _c;
        if (target === player) {
          return false;
        }
        return (_c = (_b = (_a = event.getl) == null ? void 0 : _a.call(event, target)) == null ? void 0 : _b.cards2) == null ? void 0 : _c.some((card) => get.color(card) === "black" && get.position(card, true) === "d");
      });
    },
    forced: true,
    async content(event, trigger, player) {
      if (trigger.name === "phaseZhunbei") {
        await player.loseHp();
        return event.finish();
      }
      if (trigger.delay === false) {
        await game.delay();
      }
      await player.gain(
        game.filterPlayer((target) => {
          var _a, _b, _c;
          if (target === player) {
            return false;
          }
          return (_c = (_b = (_a = trigger.getl) == null ? void 0 : _a.call(trigger, target)) == null ? void 0 : _b.cards2) == null ? void 0 : _c.some((card) => get.color(card) === "black" && get.position(card, true) === "d");
        }).reduce((list, target) => {
          return list.addArray(trigger.getl(target).cards2.filter((card) => get.color(card) === "black" && get.position(card, true) === "d"));
        }, []),
        "gain2"
      );
    }
  },
  //战神吕布
  olfengzhu: {
    audio: 1,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => player != current && current.hasSex("male") && !player.getStorage("olfengzhu").includes(current));
    },
    locked: true,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(
        (card, player2, target) => {
          return player2 != target && target.hasSex("male") && !player2.getStorage("olfengzhu").includes(target);
        },
        "\u9022\u4E3B\uFF1A\u4E49\u7236\u4F60\u5728\u54EA\u513F\uFF1F",
        lib.translate.olfengzhu_info,
        true
      ).set("ai", (target) => {
        const player2 = get.player();
        const att = get.attitude(player2, target), num = target.getHp();
        return (-att + 0.1) * get.effect(player2, { name: "draw" }, player2, player2) * num;
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0], num = target.getHp();
      player.markAuto(event.name, [target]);
      await player.draw(num);
      const [surname] = get.characterSurname(target.name)[0];
      if (surname) {
        game.broadcastAll(
          (player2, surname2) => {
            if (player2.name == "ol_jsrg_lvbu" || player2.name1 == "ol_jsrg_lvbu") {
              player2.node.name.innerHTML = `\u6218\u795E${surname2}\u5E03`;
            }
            if (player2.name2 == "ol_jsrg_lvbu") {
              player2.node.name2.innerHTML = `\u6218\u795E${surname2}\u5E03`;
            }
            lib.character.ol_jsrg_lvbu.names = lib.character.ol_jsrg_lvbu.names + `-${surname2}|\u5E03`;
          },
          player,
          surname
        );
      } else {
        player.chat("\u4E0D\u662F\uFF0C\u8FDE\u59D3\u4E5F\u6CA1\u6709\uFF1F\u4EC0\u4E48\u7F50\u5934\u6211\u8BF4\uFF01");
      }
    },
    intro: { content: "\u5F53\u524D\u7684\u4E49\u7236\u6709\uFF1A$" }
  },
  olyuyu: {
    audio: 1,
    trigger: { player: "phaseEnd" },
    filter(event, player) {
      return game.hasPlayer((current) => player.getStorage("olfengzhu").includes(current));
    },
    locked: true,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(
        get.prompt(event.name.slice(0, -5)),
        (card, player2, target) => {
          return player2.getStorage("olfengzhu").includes(target);
        },
        "\u9009\u62E9\u4E00\u540D\u4E49\u7236\uFF0C\u4EE4\u5176\u996E\u6068",
        true
      ).set("ai", (target) => {
        const player2 = get.player();
        return -get.attitude(player2, target);
      }).forResult();
    },
    async content(event, trigger, player) {
      const {
        targets: [target],
        name
      } = event;
      target.addMark(name);
      player.addSkill(name + "_effect");
      player.markAuto(name + "_effect", [target]);
    },
    marktext: "\u6068",
    intro: {
      name: "\u6068(\u7389\u7389)",
      name2: "\u6068",
      content: "mark"
    },
    ai: { combo: "olfengzhu" },
    subSkill: {
      effect: {
        audio: "olyuyu",
        charlotte: true,
        onremove: true,
        intro: { content: "\u4E8E$\u56DE\u5408\u5185\u53D7\u52301\u70B9\u4F24\u5BB3\u6216\u5931\u53BB\u4E00\u5F20\u724C\u540E\uFF0C\u5176\u83B7\u5F971\u679A\u201C\u6068\u201C\u6807\u8BB0" },
        trigger: {
          player: ["loseAfter", "damageEnd"],
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        filter(event, player) {
          var _a;
          const target = _status.currentPhase;
          if (!target || !player.getStorage("olfengzhu").includes(target) || !target.isIn()) {
            return false;
          }
          if (event.name == "damage") {
            return event.num > 0;
          }
          const evt = event.getl(player);
          return (_a = evt == null ? void 0 : evt.cards2) == null ? void 0 : _a.length;
        },
        forced: true,
        logTarget: () => _status.currentPhase,
        async content(event, trigger, player) {
          const num = trigger.name == "damage" ? trigger.num : trigger.getl(player).cards2.length;
          _status.currentPhase.addMark("olyuyu", num);
        }
      }
    }
  },
  ollbzhiji: {
    audio: 2,
    trigger: { player: "useCardToPlayer" },
    filter(event, player) {
      return player.getStorage("olfengzhu").includes(event.target) && event.target.hasMark("olyuyu");
    },
    forced: true,
    logTarget: "target",
    async content(event, trigger, player) {
      const { card, target } = trigger;
      let num = target.countMark("olyuyu");
      if (get.is.damageCard(card)) {
        const evt = trigger.getParent();
        if (typeof evt.baseDamage != "number") {
          evt.baseDamage = 1;
        }
        evt.baseDamage += num;
        game.log(card, "\u4F24\u5BB3", `#g+${num}`);
        target.clearMark("olyuyu");
      } else {
        while (num--) {
          const judgeEvent = player.judge((card2) => {
            return get.type(card2) == "equip" || ["sha", "juedou"].includes(get.name(card2)) ? 1.5 : -1.5;
          });
          judgeEvent.judge2 = (result) => result.bool;
          judgeEvent.set("callback", async (event2) => {
            const { card: card2 } = event2;
            if (get.type(card2) == "equip" && !player.hasSkill("shenji")) {
              await player.addSkills("shenji");
            }
            if (["sha", "juedou"].includes(get.name(card2))) {
              if (!player.hasSkill("wushuang")) {
                await player.addSkills("wushuang");
              }
              if (get.position(card2, true) == "o") {
                await player.gain(card2, "gain2");
              }
            }
          });
          await judgeEvent;
        }
      }
    },
    derivation: ["shenji", "wushuang"],
    ai: { combo: "olfengzhu" }
  },
  oljiejiu: {
    audio: 1,
    mod: {
      cardEnabled(card, player) {
        if (card.name == "jiu") {
          return false;
        }
      },
      cardSavable(card, player) {
        if (card.name == "jiu") {
          return false;
        }
      }
    },
    enable: "chooseToUse",
    filter(event, player) {
      if (event.type == "wuxie") {
        return false;
      }
      if (!player.hasCard((card) => {
        return _status.connectMode || get.name(card) == "jiu";
      }, "hes")) {
        return false;
      }
      return get.inpileVCardList((info) => {
        if (info[0] != "basic") {
          return false;
        }
        return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
      }).length;
    },
    chooseButton: {
      dialog(event, player) {
        const vcards = get.inpileVCardList((info) => {
          if (info[0] != "basic") {
            return false;
          }
          return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
        });
        return ui.create.dialog("\u6212\u9152", [vcards, "vcard"]);
      },
      check(button) {
        if (get.event().getParent().type != "phase") {
          return 1;
        }
        return get.player().getUseValue({ name: button.link[2], nature: button.link[3] });
      },
      backup(links, player) {
        return {
          audio: "oljiejiu",
          popname: true,
          viewAs: { name: links[0][2], nature: links[0][3] },
          filterCard(card, player2) {
            return get.name(card) == "jiu";
          },
          check(card) {
            return 7 - get.value(card);
          },
          position: "hes"
        };
      },
      prompt(links, player) {
        return "\u5C06\u4E00\u5F20\u3010\u9152\u3011\u5F53" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "\u4F7F\u7528";
      }
    },
    hiddenCard(player, name) {
      if (get.type(name) !== "basic") {
        return false;
      }
      return lib.inpile.includes(name) && player.hasCard((card) => {
        return _status.connectMode || get.name(card) == "jiu";
      }, "hes");
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player) {
        if (!player.hasCard((card) => {
          return _status.connectMode || get.name(card) == "jiu";
        }, "hes")) {
          return false;
        }
      },
      order: 3,
      result: {
        player(player) {
          return get.event().dying ? get.attitude(player, get.event().dying) : 1;
        }
      }
    },
    derivation: "lijian",
    group: "oljiejiu_jiese",
    subSkill: {
      backup: {},
      jiese: {
        audio: "oljiejiu",
        trigger: {
          global: "phaseBefore",
          player: "enterGame"
        },
        filter(event, player) {
          if (!get.info("oljiejiu_jiese").logTarget(event, player).length) {
            return false;
          }
          return event.name != "phase" || game.phaseNumber == 0;
        },
        forced: true,
        logTarget: (event, player) => game.filterPlayer((current) => {
          if (!current.hasSex("female") || player == current) {
            return false;
          }
          return current.getStockSkills(true, true).length;
        }),
        async content(event, trigger, player) {
          for (const target of event.targets.sortBySeat()) {
            const skills2 = target.getStockSkills(true, true);
            if (!skills2.length) {
              continue;
            }
            const skill = skills2.randomRemove();
            await target.changeSkills(["lijian"], [skill]);
            game.broadcastAll(
              (target2, skill2) => {
                for (const name of get.nameList(target2)) {
                  if (get.character(name, 3).includes(skill2)) {
                    get.character(name, 3).add("lijian");
                    get.character(name, 3).remove(skill2);
                  }
                }
              },
              target,
              skill
            );
          }
        }
      }
    }
  },
  //卫青
  dcbeijin: {
    enable: "phaseUse",
    manualConfirm: true,
    async content(event, trigger, player) {
      player.addSkill("dcbeijin_effect");
      player.addSkill("dcbeijin_effect2");
      player.addTempSkill("dcbeijin_buff");
      await player.draw({ gaintag: ["dcbeijin_effect"] });
    },
    ai: {
      order: 20,
      result: {
        player(player) {
          return player.hasCard((card) => card.hasGaintag("dcbeijin_effect"), "h") ? 0 : 1;
        }
      }
    },
    locked: false,
    mod: {
      aiValue(player, card, num) {
        if (card.name === "zhangba") {
          return num + 1145141919810;
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        mod: {
          cardUsable(card) {
            var _a;
            if (get.number(card) === "unsure" || ((_a = card.cards) == null ? void 0 : _a.some((card2) => card2.hasGaintag("dcbeijin_effect")))) {
              return Infinity;
            }
          },
          aiOrder(player, card, num) {
            var _a;
            const cards = (_a = get.itemtype(card) === "card" ? [card] : card.cards) != null ? _a : [];
            if (player.getHp() === 1 && player.hasSkill("dcbeijin_buff")) {
              if (player.hasCard((card2) => card2.hasGaintag("dcbeijin_effect") && !cards.includes(card2), "h") && !player.hasCard((card2) => player.canSaveCard(card2, player) && !cards.includes(card2), "hs")) {
                return 0;
              }
            }
            if (cards.some((card2) => card2.hasGaintag("dcbeijin_effect"))) {
              return num + 100;
            }
            return num / (get.tag(card, "recover") ? 1 : 1145141919810);
          }
        },
        trigger: { player: "useCard1" },
        filter(event, player) {
          return event.addCount !== false && player.hasHistory("lose", (evt) => {
            const evtx = evt.relatedEvent || evt.getParent();
            if (evtx !== event) {
              return false;
            }
            return Object.values(evt.gaintag_map).flat().includes("dcbeijin_effect");
          });
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          trigger.addCount = false;
          const stat = player.getStat().card;
          const name = trigger.card.name;
          if (typeof stat[name] === "number") {
            stat[name]--;
          }
        }
      },
      //这是一个永久效果
      effect2: {
        forced: true,
        popup: false,
        charlotte: true,
        trigger: { player: "dcbeijinBegin" },
        filter(event, player) {
          return player.hasCard((card) => card.hasGaintag("dcbeijin_effect"));
        },
        async content(event, trigger, player) {
          await player.loseHp();
        }
      },
      buff: {
        charlotte: true,
        trigger: { player: ["useCard"] },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          player.removeSkill(event.name);
          if (player.hasCard((card) => card.hasGaintag("dcbeijin_effect"))) {
            await player.loseHp();
          }
        },
        mark: true,
        intro: { content: "\u672C\u56DE\u5408\u4E0B\u6B21\u4F7F\u7528\u724C\u65F6\uFF0C\u82E5\u624B\u724C\u4E2D\u6709\u56E0\u3010\u5317\u8FDB\u3011\u5F97\u5230\u7684\u724C\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B" }
      }
    }
  },
  //姜子牙
  xingzhou: {
    usable: 1,
    trigger: {
      global: "damageEnd"
    },
    filter(event, player) {
      if (!event.source || !event.source.isIn()) {
        return false;
      }
      if (!player.canUse({ name: "sha" }, event.source, false)) {
        return false;
      }
      return player.countCards("h") > 1 && event.player.isMinHandcard();
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard("h", 2, get.prompt2(event.skill, trigger.source)).set("chooseonly", true).set("ai", (card) => {
        const player2 = get.player(), target = get.event().getTrigger().source;
        if (!player2.canUse({ name: "sha" }, target, false)) {
          return 0;
        }
        if (get.effect(target, { name: "sha" }, player2, player2) <= 0) {
          return 0;
        }
        return 6 - get.value(card);
      }).forResult();
      event.result.targets = [trigger.source];
    },
    async content(event, trigger, player) {
      const { cards, targets } = event;
      await player.discard(cards);
      const card = { name: "sha", isCard: true };
      if (player.canUse(card, targets[0], false)) {
        await player.useCard(card, targets, false);
      }
      if (game.getGlobalHistory("everything", (evt) => {
        var _a;
        if (evt.name != "die" || evt.player != targets[0]) {
          return false;
        }
        return ((_a = evt.reason) == null ? void 0 : _a.getParent(event.name)) == event;
      }).length > 0) {
        player.restoreSkill("lieshen");
      }
    }
  },
  lieshen: {
    init(player) {
      player.addSkill("lieshen_init");
    },
    onremove(player) {
      player.removeSkill("lieshen_init");
    },
    enable: "phaseUse",
    mark: true,
    skillAnimation: true,
    animationColor: "gray",
    limited: true,
    onChooseToUse(event) {
      if (game.online) {
        return;
      }
      let list = [];
      if (_status.lieshen_map) {
        let map = _status.lieshen_map;
        for (let key in map) {
          let target = game.findPlayer((current) => current.playerid == key);
          if (target) {
            list.add([target, ...map[key]]);
          }
        }
      }
      event.set("lieshen_list", list);
    },
    filter(event, player) {
      const list = event.lieshen_list;
      if (!list || !list.length) {
        return false;
      }
      return list.some((map) => {
        return map[0].hp != map[1] || map[0].countCards("h") != map[2];
      });
    },
    filterTarget(card, player, target) {
      const list = _status.event.lieshen_list;
      return list.some((map) => {
        if (map[0] != target) {
          return false;
        }
        return map[0].hp != map[1] || map[0].countCards("h") != map[2];
      });
    },
    async content(event, trigger, player) {
      const target = event.target;
      player.awakenSkill(event.name);
      const map = _status.lieshen_map[target.playerid];
      if (map) {
        if (target.hp > map[0]) {
          await target.loseHp(target.hp - map[0]);
        } else if (target.hp < map[0]) {
          await target.recoverTo(map[0]);
        }
        const num = target.countCards("h");
        if (num > map[1]) {
          await target.chooseToDiscard("h", num - map[1], true);
        } else if (num < map[1]) {
          await target.drawTo(map[1]);
        }
      }
    },
    ai: {
      order: 2,
      result: {
        target(player, target) {
          const list = _status.event.lieshen_list;
          if (!list || !list.length) {
            return 0;
          }
          const map = list.find((key) => key[0] == target);
          if (!map) {
            return 0;
          }
          let eff = 0, num1 = target.hp - map[1], num2 = target.countCards("h") - map[2];
          if (num1 > 0) {
            eff += get.effect(target, { name: "losehp" }, target, target) * num1;
          } else if (num1 < 0) {
            eff -= get.recoverEffect(target, target, target) * num1;
          }
          if (num2 > 0) {
            eff += get.effect(target, { name: "guohe_copy2" }, target, target) * num2;
          } else if (num2 < 0) {
            eff -= get.effect(target, { name: "draw" }, target, target) * num2;
          }
          if (Math.abs(eff) <= 5) {
            return 0;
          }
          return eff;
        }
      }
    },
    subSkill: {
      init: {
        trigger: {
          global: ["phaseBefore", "enterGame"]
        },
        filter(event, player) {
          return event.name != "phase" || game.phaseNumber == 0;
        },
        charlotte: true,
        lastDo: true,
        async cost(event, trigger, player) {
          let targets = game.players;
          if (trigger.name != "phase" && trigger.player != player) {
            targets = [trigger.player];
          }
          let bool = targets.some((target) => {
            if (!_status.lieshen_map) {
              return true;
            }
            return !_status.lieshen_map[target.playerid];
          });
          event.result = {
            bool,
            targets,
            skill_popup: false
          };
        },
        async content(event, trigger, player) {
          if (!_status.lieshen_map) {
            _status.lieshen_map = {};
          }
          for (let target of event.targets) {
            if (_status.lieshen_map[target.playerid]) {
              continue;
            }
            _status.lieshen_map[target.playerid] = [target.hp, target.countCards("h")];
          }
        }
      }
    }
  },
  //申公豹
  zhuzhou: {
    usable: 1,
    trigger: {
      global: "damageSource"
    },
    filter(event, player) {
      if (!event.source || event.source == event.player) {
        return false;
      }
      if (!event.source.isIn() || !event.player.isIn()) {
        return false;
      }
      return event.source.isMaxHandcard() && event.player.countCards("h");
    },
    check(event, player) {
      return get.effect(event.player, { name: "shunshou_copy2" }, event.source, player) > 0;
    },
    logTarget: "source",
    prompt2: "\u4EE4\u5176\u83B7\u5F97\u53D7\u4F24\u89D2\u8272\u7684\u4E00\u5F20\u624B\u724C",
    async content(event, trigger, player) {
      await trigger.source.gainPlayerCard(trigger.player, "h", true);
    }
  },
  yaoxian: {
    enable: "phaseUse",
    usable: 1,
    selectTarget: 2,
    multitarget: true,
    targetprompt: ["\u6478\u724C", "\u51FA\u6740\u76EE\u6807"],
    filterTarget(card, player, target) {
      if (ui.selected.targets.length == 0) {
        return true;
      } else {
        return target != player;
      }
    },
    delay: false,
    async content(event, trigger, player) {
      const drawer = event.targets[0], target = event.targets[1];
      await drawer.draw(2);
      const result = await drawer.chooseToUse(
        function(card, player2, event2) {
          if (get.name(card) != "sha") {
            return false;
          }
          return lib.filter.filterCard.apply(this, arguments);
        },
        "\u9080\u4ED9\uFF1A\u5BF9" + get.translation(target) + "\u4F7F\u7528\u4E00\u5F20\u6740\uFF0C\u5426\u5219\u5931\u53BB1\u70B9\u4F53\u529B"
      ).set("targetRequired", true).set("complexTarget", true).set("complexSelect", true).set("filterTarget", function(card, player2, target2) {
        if (target2 != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
          return false;
        }
        return lib.filter.targetEnabled.apply(this, arguments);
      }).set("sourcex", target).forResult();
      if (!result.bool) {
        await drawer.loseHp();
      }
    },
    ai: {
      result: {
        player(player) {
          var players = game.filterPlayer();
          for (var i = 0; i < players.length; i++) {
            if (players[i] != player && get.attitude(player, players[i]) > 1 && get.attitude(players[i], player) > 1) {
              return 1;
            }
          }
          return 0;
        },
        target(player, target) {
          if (ui.selected.targets.length) {
            return -0.1;
          }
          if (target.hp <= 1) {
            return 0;
          }
          return 1;
        }
      },
      order: 8.5,
      expose: 0.2
    }
  },
  //寿星
  xwshoufa: {
    enable: "phaseUse",
    filter(event, player) {
      return player.countCards("h", (card) => lib.suit.includes(get.suit(card, player)));
    },
    chooseButton: {
      dialog(event, player) {
        const dialog = ui.create.dialog("###\u6388\u6CD5###\u8BF7\u9009\u62E9\u8981\u7ED9\u51FA\u7684\u82B1\u8272");
        return dialog;
      },
      chooseControl(event, player) {
        var list = player.getCards("h").reduce((arr, card) => arr.add(get.suit(card, player)), []);
        list.push("cancel2");
        return list;
      },
      check(event, player) {
        return 1 + Math.random();
      },
      backup(result, player) {
        return {
          audio: "xwshoufa",
          filterCard(card, player2) {
            return get.suit(card, player2) == result.control;
          },
          selectCard: -1,
          position: "h",
          suit: result.control,
          filterTarget: lib.filter.notMe,
          discard: false,
          lose: false,
          async content(event, trigger, player2) {
            const { cards, target } = event;
            await player2.give(cards, target);
            let suit = get.info(event.name).suit;
            if (suit) {
              let skill = lib.skill.xwshoufa.derivation[["spade", "heart", "club", "diamond"].indexOf(suit)];
              player2.addSkill("xwshoufa_clear");
              target.addAdditionalSkills(`xwshoufa_${player2.playerid}`, skill, true);
            }
          },
          ai: {
            result: {
              target(player2, target) {
                var _a;
                if (target.hasSkillTag("nogain")) {
                  return 0;
                }
                if (!((_a = ui.selected.cards) == null ? void 0 : _a.length)) {
                  return 0;
                }
                return ui.selected.cards.reduce((sum, card) => sum += get.value(card, target), 0);
              }
            }
          }
        };
      },
      prompt(result, player) {
        let skill = lib.skill.xwshoufa.derivation[["spade", "heart", "club", "diamond"].indexOf(result.control)];
        return `\u5C06\u6240\u6709${get.translation(result.control)}\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5E76\u4EE4\u5176\u83B7\u5F97\u3010${get.translation(skill)}\u3011`;
      }
    },
    ai: {
      order: 2,
      result: { player: 1 }
    },
    derivation: ["tiandu", "retianxiang", "reqingguo", "new_rewusheng"],
    subSkill: {
      clear: {
        trigger: {
          player: "phaseBegin"
        },
        direct: true,
        firstDo: true,
        charlotte: true,
        async content(event, trigger, player) {
          const func = async (current) => {
            await current.removeAdditionalSkills(`xwshoufa_${player.playerid}`);
          };
          await game.doAsyncInOrder(game.players, func);
        }
      },
      backup: {}
    }
  },
  fuzhao: {
    trigger: {
      global: "dying"
    },
    logTarget: "player",
    filter(event, player) {
      return event.player.hp < 1;
    },
    check(event, player) {
      return get.attitude(player, event.player) > 0;
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const result = await target.judge(function(card) {
        if (get.suit(card) == "heart") {
          return 2;
        }
        return 0;
      }).forResult();
      if (result == null ? void 0 : result.suit) {
        if (result.suit == "heart") {
          await target.recover();
        }
      }
    }
  },
  //汉曹操
  //江山如故二代目
  oldingxi: {
    audio: 2,
    trigger: { global: "cardsDiscardAfter" },
    filter(event, player) {
      if (!player.getPrevious() || !event.cards.filterInD("d").some((card) => {
        return get.is.damageCard(card) && player.canUse(card, player.getPrevious());
      })) {
        return false;
      }
      const evt = event.getParent();
      if (evt.name != "orderingDiscard") {
        return false;
      }
      const evtx = evt.relatedEvent || evt.getParent();
      return player.hasHistory("useCard", (evtxx) => {
        if (evtxx.getParent().name === "oldingxi") {
          return false;
        }
        return evtx.getParent() == (evtxx.relatedEvent || evtxx.getParent()) && get.is.damageCard(evtxx.card);
      });
    },
    async cost(event, trigger, player) {
      const target = player.getPrevious();
      const cards = trigger.cards.filterInD("d").filter((card) => get.is.damageCard(card));
      event.result = await player.chooseButton([get.prompt2(event.skill, target), cards]).set("filterButton", (button) => {
        const player2 = get.player(), target2 = get.event().target;
        return player2.canUse(button.link, target2);
      }).set("target", target).set("ai", (button) => {
        const player2 = get.player(), target2 = get.event().target;
        return get.effect(target2, button.link, player2, player2);
      }).forResult();
      if (event.result.bool) {
        event.result.cards = event.result.links;
      }
    },
    logTarget(event, player) {
      return player.getPrevious();
    },
    async content(event, trigger, player) {
      player.$gain2(event.cards, false);
      await game.delayx();
      const useCardEvent = player.useCard(event.cards[0], event.targets[0], false);
      await useCardEvent;
      const cards = useCardEvent.cards.filterInD("d");
      if (cards.length) {
        const next = player.addToExpansion(cards, "gain2");
        next.gaintag.add("oldingxi");
        await next;
      }
    },
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      const cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile(cards);
      }
    },
    group: "oldingxi_biyue",
    subSkill: {
      biyue: {
        audio: "oldingxi",
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        locked: false,
        filter(event, player) {
          return player.countExpansions("oldingxi") > 0;
        },
        async content(event, trigger, player) {
          await player.draw(player.countExpansions("oldingxi"));
        }
      }
    }
  },
  olnengchen: {
    audio: 2,
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return event.card && player.getExpansions("oldingxi").some((card) => card.name === event.card.name);
    },
    forced: true,
    async content(event, trigger, player) {
      const cards = player.getExpansions("oldingxi").filter((card2) => card2.name === trigger.card.name);
      const card = cards.randomGet();
      if (card) {
        await player.gain(card, player, "give");
      }
    },
    ai: { combo: "oldingxi" }
  },
  olhuojie: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return player.countExpansions("oldingxi") > game.players.length + game.dead.length;
    },
    forced: true,
    async content(event, trigger, player) {
      let num = player.getExpansions("oldingxi").length;
      while (num > 0) {
        num--;
        const next = player.executeDelayCardEffect("shandian");
        await next;
        if (player.hasHistory("damage", (evt) => evt.getParent(2) == next)) {
          const cards = player.getExpansions("oldingxi");
          if (cards.length) {
            await player.gain(cards, player, "give");
          }
          break;
        }
      }
    },
    ai: {
      combo: "oldingxi",
      neg: true
    }
  },
  //刘协曹节
  //我们意念合一×2
  dcjuanlv: {
    audio: false,
    equipSkill: false,
    inherit: "cixiong_skill",
    filter(event, player) {
      return player.differentSexFrom(event.target);
    }
  },
  dcqixin: {
    enable: "phaseUse",
    filter(event, player) {
      return !player.storage.dcqixin_die;
    },
    manualConfirm: true,
    prompt() {
      const player = get.player();
      return "\u5C06\u6027\u522B\u53D8\u66F4\u4E3A" + (player.storage["dcqixin"] ? "\u5218\u534F--\u7537" : "\u66F9\u8282--\u5973");
    },
    async content(event, trigger, player) {
      player.changeZhuanhuanji("dcqixin");
      player.storage.dcqixin_hp[1 - Boolean(player.storage["dcqixin"])] = player.hp;
      const hp = player.storage.dcqixin_hp[0 + Boolean(player.storage["dcqixin"])];
      if (player.hp != hp) {
        await player.changeHp(hp - player.hp);
      }
      player.tempBanSkill(
        "dcqixin",
        {
          player: ["useCard1", "useSkillBegin", "phaseUseEnd"],
          global: ["phaseAfter", "phaseBeforeStart"]
        },
        false
      );
      const sex = player.storage["dcqixin"] ? "female" : "male";
      game.broadcastAll(
        (player2, sex2) => {
          player2.sex = sex2;
        },
        player,
        sex
      );
      game.log(player, "\u5C06\u6027\u522B\u53D8\u4E3A\u4E86", "#y" + get.translation(sex) + "\u6027");
    },
    mark: true,
    zhuanhuanji: true,
    markimage: "image/character/liuxie.jpg",
    init(player) {
      if (_status.gameStarted && !player.storage.dcqixin_hp) {
        player.storage.dcqixin_hp = [player.maxHp, player.maxHp];
      }
    },
    $zhuanhuanji(skill, player) {
      const image = player.storage[skill] ? "caojie" : "liuxie";
      const mark = player.marks[skill];
      if (mark) {
        mark.setBackground(image, "character");
      }
      player.changeSkin({ characterName: "liuxiecaojie" }, "liuxiecaojie" + (player.storage[skill] ? "_shadow" : ""));
    },
    intro: {
      content(storage, player) {
        const str = "\u5F53\u524D\u6027\u522B\uFF1A" + (!storage ? "\u5218\u534F--\u7537" : "\u66F9\u8282--\u5973");
        const hp = player.storage.dcqixin_hp || [player.maxHp, player.maxHp];
        return player.storage.dcqixin_die ? str : "<li>" + str + "<br><li>" + (storage ? "\u5218\u534F" : "\u66F9\u8282") + "\u4F53\u529B\u503C\uFF1A" + hp[1 - Boolean(storage)];
      }
    },
    ai: {
      order: 10,
      result: {
        player(player) {
          const cards = player.getCards("hs");
          const target = game.filterPlayer((i) => i != player).sort((a, b) => {
            return cards.filter((j) => player.canUse(j, b, true, true) && get.effect(b, j, player, player) > 0).reduce((sum, card) => {
              return sum + get.effect(b, card, player, player);
            }, 0) - cards.filter((j) => player.canUse(j, a, true, true) && get.effect(a, j, player, player) > 0).reduce((sum, card) => {
              return sum + get.effect(a, card, player, player);
            }, 0);
          })[0];
          return player.differentSexFrom(target) ? 0 : 1;
        }
      }
    },
    derivation: "dcqixin_faq",
    group: ["dcqixin_die", "dcqixin_mark"],
    subSkill: {
      die: {
        audio: "dcqixin",
        trigger: { player: "dieBefore" },
        filter(event, player) {
          return !player.storage.dcqixin_die && player.maxHp > 0;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          trigger.cancel();
          player.storage.dcqixin_die = true;
          player.changeZhuanhuanji("dcqixin");
          const sex = player.storage["dcqixin"] ? "female" : "male";
          game.broadcastAll(
            (player2, sex2) => {
              player2.sex = sex2;
            },
            player,
            sex
          );
          game.log(player, "\u5C06\u6027\u522B\u53D8\u4E3A\u4E86", "#y" + get.translation(sex) + "\u6027");
          player.storage.dcqixin_hp[1 - Boolean(player.storage["dcqixin"])] = player.hp;
          const hp = player.storage.dcqixin_hp[0 + Boolean(player.storage["dcqixin"])];
          if (player.hp != hp) {
            await player.changeHp(hp - player.hp);
          }
        }
      },
      //双武将牌--梦回橙续缘双面武将
      mark: {
        charlotte: true,
        trigger: { global: "gameStart" },
        filter(event, player) {
          return !player.storage.dcqixin_hp;
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          player.storage.dcqixin_hp = [player.maxHp, player.maxHp];
        }
      }
    }
  },
  //五虎将
  //是的孩子们，我们意念合一
  olhuyi: {
    audio: 5,
    getList() {
      let list, skills2 = [];
      if (get.mode() == "guozhan") {
        list = [];
        for (const i in lib.characterPack.mode_guozhan) {
          if (lib.character[i]) {
            list.push(i);
          }
        }
      } else if (_status.connectMode) {
        list = get.charactersOL();
      } else {
        list = [];
        for (const i in lib.character) {
          if (lib.filter.characterDisabled2(i) || lib.filter.characterDisabled(i)) {
            continue;
          }
          list.push(i);
        }
      }
      const wuhu = ["\u5173\u7FBD", "\u5F20\u98DE", "\u8D75\u4E91", "\u9A6C\u8D85", "\u9EC4\u5FE0"], wuhuList = list.filter((character) => {
        const names = get.characterSurname(character).map((name) => name.join(""));
        return names.containsSome(...wuhu);
      });
      for (const i of wuhuList) {
        skills2.addArray(
          (lib.character[i][3] || []).filter((skill) => {
            const info = get.info(skill);
            return info && !info.zhuSkill && !info.hiddenSkill && !info.charlotte && !info.groupSkill && !info.limited && !info.juexingji;
          })
        );
      }
      return skills2;
    },
    getBasic(event, player) {
      const name = event.card.name;
      return get.info("olhuyi").getList().filter((skill) => {
        const translation = get.skillInfoTranslation(skill, player);
        if (!translation) {
          return false;
        }
        const info = get.plainText(translation);
        const reg = `\u3010${get.translation(name)}\u3011`;
        if (name == "sha") {
          for (let nature of lib.inpile_nature) {
            const reg1 = `\u3010${get.translation(nature) + get.translation(name)}\u3011`, reg2 = `${get.translation(nature)}\u3010${get.translation(name)}\u3011`;
            if (info.includes(reg1) || info.includes(reg2)) {
              return true;
            }
          }
        }
        return info.includes(reg);
      });
    },
    prioritySkills: ["boss_juejing", "xinlonghun", "relonghun", "sbwusheng", "jsrgnianen", "jsrgguanjue", "shencai", "sbpaoxiao", "sbliegong", "pshengwu"],
    trigger: {
      global: "phaseBefore",
      player: ["enterGame", "useCardAfter", "respondAfter"]
    },
    keepSkill: true,
    filter(event, player) {
      if (["useCard", "respond"].includes(event.name)) {
        if (get.type(event.card) != "basic") {
          return false;
        }
        if (!get.info("olhuyi").getBasic(event, player).some((skill) => !player.hasSkill(skill, null, null, false))) {
          return false;
        }
        return !player.additionalSkills.olhuyi || player.additionalSkills.olhuyi && player.additionalSkills.olhuyi.length < 5;
      }
      const skills2 = get.info("olhuyi").getList();
      return (event.name != "phase" || game.phaseNumber == 0) && skills2.some((skill) => !player.hasSkill(skill, null, null, false));
    },
    locked: false,
    async cost(event, trigger, player) {
      if (["useCard", "respond"].includes(trigger.name)) {
        event.result = { bool: true };
      } else {
        const skills2 = get.info(event.skill).getList().filter((skill) => !player.hasSkill(skill, null, null, false)).randomGets(3);
        const list = [];
        for (const skill of skills2) {
          list.push([skill, '<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div class="skill">\u3010' + get.translation(skill) + "\u3011</div><div>" + lib.translate[skill + "_info"] + "</div></div>"]);
        }
        const next = player.chooseButton(["\u864E\u7FFC\uFF1A\u8BF7\u9009\u62E9\u83B7\u5F97\u5176\u4E2D\u4E00\u4E2A\u6280\u80FD", [list, "textbutton"]]);
        next.set("forced", true);
        next.set("ai", (button) => {
          const skill = button.link, choice = get.event().choice;
          if (get.info("olhuyi").prioritySkills.includes(skill)) {
            return 3;
          }
          if (skill == choice) {
            return 2;
          }
          return 1;
        });
        next.set(
          "choice",
          skills2.sort((a, b) => {
            return get.skillRank(b, "in") - get.skillRank(a, "in");
          })[0]
        );
        const { links } = await next.forResult();
        event.result = { bool: true, cost_data: links };
      }
    },
    async content(event, trigger, player) {
      const skill = ["useCard", "respond"].includes(trigger.name) ? get.info("olhuyi").getBasic(trigger, player).filter((skill2) => !player.hasSkill(skill2, null, null, false)).randomGets(1) : event.cost_data;
      player.addAdditionalSkills("olhuyi", skill, true);
    },
    group: "olhuyi_remove",
    subSkill: {
      remove: {
        audio: "olhuyi",
        trigger: { player: "phaseEnd" },
        filter(event, player) {
          var _a, _b;
          return (_b = (_a = player.additionalSkills) == null ? void 0 : _a.olhuyi) == null ? void 0 : _b.length;
        },
        async cost(event, trigger, player) {
          const skills2 = player.additionalSkills.olhuyi;
          const list = [];
          for (const skill of skills2) {
            list.push([skill, '<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div class="skill">\u3010' + get.translation(skill) + "\u3011</div><div>" + lib.translate[skill + "_info"] + "</div></div>"]);
          }
          const next = player.chooseButton(['###\u864E\u7FFC###<div class="text center">\u4F60\u53EF\u4EE5\u5931\u53BB\u5176\u4E2D\u4E00\u4E2A\u6280\u80FD\uFF0C\u7136\u540E\u89C2\u770B\u4E00\u540D\u724C\u5806\u9876\u4E09\u5F20\u724C\u5E76\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20</div>', [list, "textbutton"]]);
          next.set("ai", (button) => {
            const player2 = get.player();
            const skill = button.link;
            let skills3 = get.event().skills.slice(0);
            skills3.removeArray(get.info("olhuyi").prioritySkills);
            if (skills3.length < 4) {
              return 0;
            }
            if (skills3.includes(skill)) {
              return 2;
            }
            return Math.random();
          });
          next.set("skills", skills2);
          const { bool, links } = await next.forResult();
          event.result = {
            bool,
            cost_data: links
          };
        },
        async content(event, trigger, player) {
          player.changeSkills([], event.cost_data).set("$handle", (player2, addSkills, removeSkills) => {
            game.log(
              player2,
              "\u5931\u53BB\u4E86\u6280\u80FD",
              ...removeSkills.map((i) => {
                return "#g\u3010" + get.translation(i) + "\u3011";
              })
            );
            player2.removeSkill(removeSkills);
            const additionalSkills = player2.additionalSkills.olhuyi;
            additionalSkills.removeArray(removeSkills);
            if (!additionalSkills.length) {
              delete player2.additionalSkills.olhuyi;
            }
          });
          const cards = get.cards(3, true);
          const { links: gains } = await player.chooseButton(["\u864E\u7FFC\uFF1A\u9009\u62E9\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u724C", cards], true).set("ai", (button) => get.value(button.link)).forResult();
          if (gains == null ? void 0 : gains.length) {
            await player.gain(gains, "draw");
          }
        }
      }
    }
  },
  //无名
  dcchushan: {
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    forced: true,
    async content(event, trigger, player) {
      if (!_status.characterlist) {
        game.initCharacterList();
      }
      _status.characterlist.randomSort();
      let characters = [];
      for (let i = 0; i < _status.characterlist.length; i++) {
        if (get.character(_status.characterlist[i], 3).some((skill) => {
          return lib.skill[skill] && !lib.skill[skill].charlotte;
        })) {
          characters.push(_status.characterlist[i]);
          if (characters.length >= 6) {
            break;
          }
        }
      }
      if (characters.length < 2) {
        return;
      }
      const first = characters.slice(0, characters.length / 2), last = characters.slice(characters.length / 2, 6);
      const skills1 = [], skills2 = [];
      for (let i of first) {
        skills1.push(
          get.character(i, 3).filter((skill) => {
            return lib.skill[skill] && !lib.skill[skill].charlotte;
          }).randomGet()
        );
      }
      for (let i of last) {
        skills2.push(
          get.character(i, 3).filter((skill) => {
            return lib.skill[skill] && !lib.skill[skill].charlotte;
          }).randomGet()
        );
      }
      const result1 = await player.chooseControl(skills1).set("dialog", ["\u65E0\u540D\uFF1A\u8BF7\u9009\u62E9\u59D3\u6C0F", [first, "character"]]).forResult();
      const gains = [];
      let surname = first[skills1.indexOf(result1.control)];
      gains.add(result1.control);
      const result2 = await player.chooseControl(skills2).set("dialog", ["\u65E0\u540D\uFF1A\u8BF7\u9009\u62E9\u540D\u5B57", [last, "character"]]).forResult();
      let name = last[skills2.indexOf(result2.control)];
      gains.add(result2.control);
      let newname = get.characterSurname(surname).randomGet()[0] + get.characterSurname(name).randomGet()[1];
      if (newname === "\u67D0") {
        newname = "\u65E0\u540D\u6C0F";
        player.chat("\u7EC8\u7A76\u8FD8\u662F\u843D\u5F97\u85C9\u85C9\u65E0\u540D...");
      }
      game.broadcastAll(
        (player2, name2, list) => {
          if (player2.name == "dc_noname" || player2.name1 == "dc_noname") {
            player2.node.name.innerHTML = name2;
          }
          if (player2.name2 == "dc_noname") {
            player2.node.name2.innerHTML = name2;
          }
          player2.tempname.addArray(
            list.map((name3) => {
              while (get.character(name3).tempname.length > 0) {
                name3 = get.character(name3).tempname[0];
              }
              return name3;
            })
          );
        },
        player,
        newname,
        [surname, name]
      );
      await player.addSkills(gains);
    }
  },
  //会玩孙权
  dchuiwan: {
    audio: 2,
    trigger: { player: "drawBegin" },
    filter(event, player) {
      var _a;
      return (_a = lib.skill.dchuiwan.gainCards(player)) == null ? void 0 : _a.length;
    },
    gainCards(player) {
      const cards = Array.from(ui.cardPile.childNodes).slice(0);
      const list = [];
      for (const card of cards) {
        const name = get.name(card);
        const type = get.type(card);
        if (type != "basic" && type != "trick") {
          continue;
        }
        if (!player.getStorage("dchuiwan_used").includes(name)) {
          list.add(name);
        }
      }
      return list;
    },
    async cost(event, trigger, player) {
      let result = await player.chooseButton([get.prompt2(event.skill), [get.info(event.skill).gainCards(player), "vcard"]], [1, trigger.num]).set("ai", (button) => {
        if (!get.cardPile2(button.link[2])) {
          return 0;
        }
        return get.value({ name: button.link[2] }, get.event().player);
      }).forResult();
      if (result.bool) {
        result.cost_data = result.links;
      }
      event.result = result;
    },
    async content(event, trigger, player) {
      trigger.num -= event.cost_data.length;
      if (!player.storage.dchuiwan_used) {
        player.when({ global: "phaseAfter" }).step(async () => delete player.storage.dchuiwan_used);
      }
      player.markAuto(
        "dchuiwan_used",
        event.cost_data.map((name) => name[2])
      );
      let list = [];
      for (const name of event.cost_data) {
        const card = get.cardPile2(name[2]);
        if (card) {
          list.push(card);
        }
      }
      if (list.length) {
        await player.gain({ cards: list, animate: "draw" });
      } else {
        player.chat("\u65E0\u724C\u53EF\u5F97\uFF1F\uFF01");
      }
    }
  },
  dchuanli: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return player.getHistory("useCard", (evt) => {
        return (evt.targets || []).includes(player);
      }).length >= 3 || game.hasPlayer((target) => {
        if (target == player) {
          return false;
        }
        return player.getHistory("useCard", (evt) => {
          return (evt.targets || []).includes(target);
        }).length >= 3;
      });
    },
    direct: true,
    async content(event, trigger, player) {
      let zhangzhang = false, zhouyu = false;
      if (player.getHistory("useCard", (evt) => {
        return (evt.targets || []).includes(player);
      }).length >= 3) {
        const result = await player.chooseTarget(get.prompt("dchuanli"), "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u6240\u6709\u6280\u80FD\u5931\u6548\uFF0C\u7136\u540E\u4EE4\u5176\u83B7\u5F97\u3016\u76F4\u8C0F\u3017\u548C\u3016\u56FA\u653F\u3017\u76F4\u5230\u5176\u56DE\u5408\u7ED3\u675F", (card, player2, target) => {
          return target != player2 && !target.hasSkill("dchuanli_zhangzhang");
        }).set("ai", (target) => {
          const player2 = get.event().player;
          return get.rank("zhangzhang", true) - ["name", "name1", "name2"].reduce((sum, name) => {
            if (!target[name] || !lib.character[target[name]] || name == "name1" && target.name1 == target.name) {
              return sum;
            }
            return sum + get.rank(target[name], true);
          }, 0);
        }).forResult();
        if (result.bool) {
          zhangzhang = true;
          const target = result.targets[0];
          await player.logSkill("dchuanli", target);
          target.addTempSkill("dchuanli_zhangzhang", { player: "phaseAfter" });
          target.markSkillCharacter("dchuanli_zhangzhang", "zhangzhang", "\u5524\u7406-\u5185\u4E8B", "\u5185\u4E8B\u4E0D\u51B3\u95EE\u5F20\u662D");
          await target.addAdditionalSkills("dchuanli_zhangzhang", ["zhijian", "guzheng"]);
        }
      }
      const targets = game.filterPlayer((target) => {
        if (target == player || target.hasSkill("dchuanli_zhouyu")) {
          return false;
        }
        return player.getHistory("useCard", (evt) => {
          return (evt.targets || []).includes(target);
        }).length >= 3;
      });
      if (targets.length) {
        const result = await player.chooseTarget(get.prompt("dchuanli"), "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u6240\u6709\u6280\u80FD\u5931\u6548\uFF0C\u7136\u540E\u4EE4\u5176\u83B7\u5F97\u3016\u82F1\u59FF\u3017\u548C\u3016\u53CD\u95F4\u3017\u76F4\u5230\u5176\u56DE\u5408\u7ED3\u675F", (card, player2, target) => {
          return get.event().targets.includes(target);
        }).set("ai", (target) => {
          const player2 = get.event().player;
          return get.rank("re_zhouyu", true) - ["name", "name1", "name2"].reduce((sum, name) => {
            if (!target[name] || !lib.character[target[name]] || name == "name1" && target.name1 == target.name) {
              return sum;
            }
            return sum + get.rank(target[name], true);
          }, 0);
        }).set("targets", targets).forResult();
        if (result.bool) {
          zhouyu = true;
          const target = result.targets[0];
          await player.logSkill("dchuanli", target);
          target.addTempSkill("dchuanli_zhouyu", { player: "phaseAfter" });
          target.markSkillCharacter("dchuanli_zhouyu", "re_zhouyu", "\u5524\u7406-\u5916\u4E8B", "\u5916\u4E8B\u4E0D\u51B3\u95EE\u5468\u745C");
          await target.addAdditionalSkills("dchuanli_zhouyu", ["reyingzi", "refanjian"]);
        }
      }
      if (zhangzhang && zhouyu) {
        await player.logSkill("dchuanli");
        if (player.storage.dchuanli_sunquan) {
          delete player.storage.dchuanli_sunquan;
        }
        await player.addAdditionalSkills("dchuanli_sunquan", "rezhiheng");
        player.addSkill("dchuanli_sunquan");
      }
    },
    subSkill: {
      zhangzhang: {
        init(player, skill) {
          player.addSkillBlocker(skill);
        },
        onremove(player, skill) {
          player.removeSkillBlocker(skill);
          player.removeAdditionalSkills(skill);
        },
        charlotte: true,
        skillBlocker(skill) {
          if (lib.skill[skill].persevereSkill) {
            return false;
          }
          return !["zhijian", "guzheng"].includes(skill) && skill != "dchuanli_zhangzhang" && !lib.skill[skill].charlotte;
        }
      },
      zhouyu: {
        init(player, skill) {
          player.addSkillBlocker(skill);
        },
        onremove(player, skill) {
          player.removeSkillBlocker(skill);
          player.removeAdditionalSkills(skill);
        },
        charlotte: true,
        skillBlocker(skill) {
          if (lib.skill[skill].persevereSkill) {
            return false;
          }
          return !["reyingzi", "refanjian"].includes(skill) && skill != "dchuanli_zhouyu" && !lib.skill[skill].charlotte;
        }
      },
      sunquan: {
        charlotte: true,
        onremove(player, skill) {
          delete player.storage[skill];
        },
        trigger: { player: "phaseAfter" },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          if (!player.storage.dchuanli_sunquan) {
            player.storage.dchuanli_sunquan = true;
          } else {
            await player.removeAdditionalSkills("dchuanli_sunquan");
            player.removeSkill("dchuanli_sunquan");
          }
        }
      }
    },
    derivation: ["zhijian", "guzheng", "reyingzi", "refanjian", "rezhiheng"]
  },
  //屈原
  dcqiusuo: {
    audio: 2,
    trigger: {
      source: "damageSource",
      player: "damageEnd"
    },
    frequent: true,
    async content(event, trigger, player) {
      const tiesuo = get.cardPile("tiesuo");
      if (tiesuo) {
        await player.gain(tiesuo, "gain2");
      }
    }
  },
  dclisao: {
    audio: 2,
    enable: "phaseUse",
    filterTarget: true,
    selectTarget: [1, 2],
    usable: 1,
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      let targets = event.targets.sortBySeat();
      let answer_ok = void 0, answered = targets.slice(), gaifa = targets.slice();
      let question = [];
      const sentences = _status.lisao_text.randomGets(2).randomSort();
      const goon = Math.round(Math.random());
      question.addArray(["\u8BF7\u56DE\u7B54\u300A\u79BB\u9A9A\u300B\u4E2D\u201C" + sentences[0].split("\uFF0C")[goon] + "\u201D\u7684" + (goon ? "\u4E0A" : "\u4E0B") + "\u53E5", [sentences[0].split("\uFF0C")[1 - goon], sentences[1].split("\uFF0C")[1 - goon]].randomSort()]);
      let humans = targets.filter((current) => current === game.me || current.isOnline());
      let locals = targets.slice(0).randomSort();
      locals.removeArray(humans);
      const eventId = get.id();
      const send = (question2, current, eventId2) => {
        lib.skill.dclisao.chooseControl(question2, current, eventId2);
        game.resume();
      };
      event._global_waiting = true;
      let time = 1e4;
      if (lib.configOL && lib.configOL.choose_timeout) {
        time = parseInt(lib.configOL.choose_timeout) * 1e3;
      }
      targets.forEach((current) => current.showTimer(time));
      if (humans.length > 0) {
        const solve = function(resolve, reject) {
          return function(result, player2) {
            if (result && result.control && !answer_ok) {
              answered.remove(player2);
              if (result.control == sentences[0].split("\uFF0C")[1 - goon]) {
                resolve();
                player2.popup("\u56DE\u7B54\u6B63\u786E", "wood");
                game.log(player2, "\u56DE\u7B54\u6B63\u786E");
                answer_ok = player2;
                gaifa.remove(player2);
              } else {
                reject();
                player2.popup("\u56DE\u7B54\u9519\u8BEF", "fire");
                game.log(player2, "\u56DE\u7B54\u9519\u8BEF");
              }
            } else {
              reject();
            }
          };
        };
        await Promise.any(
          humans.map((current) => {
            return new Promise((resolve, reject) => {
              if (current.isOnline()) {
                current.send(send, question, current, eventId);
                current.wait(solve(resolve, reject));
              } else {
                const next = lib.skill.dclisao.chooseControl(question, current, eventId);
                const solver = solve(resolve, reject);
                if (_status.connectMode) {
                  game.me.wait(solver);
                }
                return next.forResult().then((result) => {
                  if (_status.connectMode && !answer_ok) {
                    game.me.unwait(result, current);
                  } else {
                    solver(result, current);
                  }
                });
              }
            });
          })
        ).catch(() => {
        });
        game.broadcastAll("cancel", eventId);
      }
      if (!answer_ok && locals.length > 0) {
        for (const current of locals) {
          const result = await lib.skill.dclisao.chooseControl(question, current).forResult();
          if (result && result.control) {
            answered.remove(current);
            if (result.control == sentences[0].split("\uFF0C")[1 - goon]) {
              current.popup("\u56DE\u7B54\u6B63\u786E", "wood");
              game.log(current, "\u56DE\u7B54\u6B63\u786E");
              answer_ok = current;
              gaifa.remove(current);
              break;
            } else {
              current.popup("\u56DE\u7B54\u9519\u8BEF", "fire");
              game.log(current, "\u56DE\u7B54\u9519\u8BEF");
            }
          }
        }
      }
      delete event._global_waiting;
      for (const i of targets) {
        i.hideTimer();
        if (answered.includes(i)) {
          i.popup("\u672A\u56DE\u7B54");
          game.log(i, "\u672A\u8FDB\u884C\u56DE\u7B54");
        }
      }
      await game.delay();
      if (answer_ok && answer_ok.countCards("h")) {
        await answer_ok.showHandcards();
      }
      if (gaifa.length) {
        for (const i of gaifa) {
          i.addTempSkill("dclisao_gaifa");
          i.markAuto("dclisao_gaifa", [player]);
        }
        await game.delay();
      }
    },
    chooseControl(question, current, eventId) {
      const next = current.chooseControl(question[1]);
      next.set("prompt", question[0]);
      next.set("id", eventId);
      next.set("_global_waiting", true);
      next.set("ai", () => Math.round(Math.random()));
      return next;
    },
    init() {
      if (!_status.lisao_text) {
        let text = "\u957F\u592A\u606F\u4EE5\u63A9\u6D95\u516E\uFF0C\u54C0\u6C11\u751F\u4E4B\u591A\u8270\u3002\u4F59\u867D\u597D\u4FEE\u59F1\u4EE5\u97BF\u7F81\u516E\uFF0C\u8B07\u671D\u8C07\u800C\u5915\u66FF\u3002\u65E2\u66FF\u4F59\u4EE5\u8559\u7E95\u516E\uFF0C\u53C8\u7533\u4E4B\u4EE5\u63FD\u831D\u3002\u4EA6\u4F59\u5FC3\u4E4B\u6240\u5584\u516E\uFF0C\u867D\u4E5D\u6B7B\u5176\u72B9\u672A\u6094\u3002\u6028\u7075\u4FEE\u4E4B\u6D69\u8361\u516E\uFF0C\u7EC8\u4E0D\u5BDF\u592B\u6C11\u5FC3\u3002\u4F17\u5973\u5AC9\u4F59\u4E4B\u86FE\u7709\u516E\uFF0C\u8C23\u8BFC\u8C13\u4F59\u4EE5\u5584\u6DEB\u3002\u56FA\u65F6\u4FD7\u4E4B\u5DE5\u5DE7\u516E\uFF0C\u506D\u89C4\u77E9\u800C\u6539\u9519\u3002\u80CC\u7EF3\u58A8\u4EE5\u8FFD\u66F2\u516E\uFF0C\u7ADE\u5468\u5BB9\u4EE5\u4E3A\u5EA6\u3002\u5FF3\u90C1\u9091\u4F59\u4F98\u50BA\u516E\uFF0C\u543E\u72EC\u7A77\u56F0\u4E4E\u6B64\u65F6\u4E5F\u3002\u5B81\u6E98\u6B7B\u4EE5\u6D41\u4EA1\u516E\uFF0C\u4F59\u4E0D\u5FCD\u4E3A\u6B64\u6001\u4E5F\u3002\u9E37\u9E1F\u4E4B\u4E0D\u7FA4\u516E\uFF0C\u81EA\u524D\u4E16\u800C\u56FA\u7136\u3002\u4F55\u65B9\u571C\u4E4B\u80FD\u5468\u516E\uFF0C\u592B\u5B70\u5F02\u9053\u800C\u76F8\u5B89\u3002\u5C48\u5FC3\u800C\u6291\u5FD7\u516E\uFF0C\u5FCD\u5C24\u800C\u6518\u8BDF\u3002\u4F0F\u6E05\u767D\u4EE5\u6B7B\u76F4\u516E\uFF0C\u56FA\u524D\u5723\u4E4B\u6240\u539A\u3002\u6094\u76F8\u9053\u4E4B\u4E0D\u5BDF\u516E\uFF0C\u5EF6\u4F2B\u4E4E\u543E\u5C06\u53CD\u3002\u56DE\u6715\u8F66\u4EE5\u590D\u8DEF\u516E\uFF0C\u53CA\u884C\u8FF7\u4E4B\u672A\u8FDC\u3002\u6B65\u4F59\u9A6C\u4E8E\u5170\u768B\u516E\uFF0C\u9A70\u6912\u4E18\u4E14\u7109\u6B62\u606F\u3002\u8FDB\u4E0D\u5165\u4EE5\u79BB\u5C24\u516E\uFF0C\u9000\u5C06\u590D\u4FEE\u543E\u521D\u670D\u3002\u5236\u82B0\u8377\u4EE5\u4E3A\u8863\u516E\uFF0C\u96C6\u8299\u84C9\u4EE5\u4E3A\u88F3\u3002\u4E0D\u543E\u77E5\u5176\u4EA6\u5DF2\u516E\uFF0C\u82DF\u4F59\u60C5\u5176\u4FE1\u82B3\u3002\u9AD8\u4F59\u51A0\u4E4B\u5C8C\u5C8C\u516E\uFF0C\u957F\u4F59\u4F69\u4E4B\u9646\u79BB\u3002\u82B3\u4E0E\u6CFD\u5176\u6742\u7CC5\u516E\uFF0C\u552F\u662D\u8D28\u5176\u72B9\u672A\u4E8F\u3002\u5FFD\u53CD\u987E\u4EE5\u6E38\u76EE\u516E\uFF0C\u5C06\u5F80\u89C2\u4E4E\u56DB\u8352\u3002\u4F69\u7F24\u7EB7\u5176\u7E41\u9970\u516E\uFF0C\u82B3\u83F2\u83F2\u5176\u5F25\u7AE0\u3002\u6C11\u751F\u5404\u6709\u6240\u4E50\u516E\uFF0C\u4F59\u72EC\u597D\u4FEE\u4EE5\u4E3A\u5E38\u3002\u867D\u4F53\u89E3\u543E\u72B9\u672A\u53D8\u516E\uFF0C\u5C82\u4F59\u5FC3\u4E4B\u53EF\u60E9\u3002";
        _status.lisao_text = text.slice(0, -1).split("\u3002");
      }
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          if (player === target) {
            if (ui.selected.targets.length) {
              return 8;
            }
            return 0;
          }
          if (target.getStorage("dclisao_gaifa").includes(player)) {
            return 0;
          }
          if (get.damageEffect(target, player, player) < 0 && get.attitude(player, target) > 0) {
            return 0;
          }
          let cards = player.getCards("hs", (card) => get.tag(card, "damage") && get.effect(target, card, player, player) > 0);
          if (!cards.length) {
            return 0;
          }
          let cardx = cards.filter((card) => get.name(card) == "sha");
          cardx.sort((a, b) => get.effect(target, b, player, player) - get.effect(target, a, player, player));
          cardx = cardx.slice(Math.min(cardx.length, player.getCardUsable("sha")), cardx.length);
          cards.removeArray(cardx);
          return cards.reduce((sum, card) => {
            if (player.canUse(card, target)) {
              return sum + get.effect(target, card, player, target);
            }
            if (player.canUse(card, target, false)) {
              return sum + get.effect(target, card, player, target) / 10;
            }
            return 0;
          }, 0) - 10;
        }
      }
    },
    subSkill: {
      gaifa: {
        charlotte: true,
        onremove: true,
        trigger: {
          global: "useCard",
          player: "damageBegin3"
        },
        filter(event, player) {
          const targets = player.getStorage("dclisao_gaifa");
          return event.name != "useCard" || targets.includes(event.player);
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const targets = player.getStorage("dclisao_gaifa");
          if (trigger.name == "useCard") {
            trigger.directHit.add(player);
          } else {
            trigger.num = trigger.num * (targets.length + 1);
          }
        },
        mark: true,
        marktext: "\u6C5F",
        intro: {
          markcount: () => 0,
          content(storage) {
            return "<li>\u65E0\u6CD5\u54CD\u5E94" + get.translation(storage) + "\u4F7F\u7528\u7684\u724C<br><li>\u53D7\u5230\u7684\u4F24\u5BB3\u7FFB" + storage.length + "\u500D";
          }
        }
      }
    }
  },
  //名将吴懿
  dcbenxi: {
    trigger: {
      player: ["loseAfter"],
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    forced: true,
    zhuanhuanji: true,
    filter(event, player) {
      const evt = event.getl(player);
      return evt && evt.hs && evt.hs.length > 0;
    },
    async content(event, trigger, player) {
      player.changeZhuanhuanji("dcbenxi");
      if (player.storage.dcbenxi) {
        const map = lib.skill.dcbenxi.getMap(), list = Object.keys(map);
        if (list.length > 0) {
          const skill = list.randomGet(), voiceMap = get.Audio.skill({ skill, player: map[skill] }).audioList;
          player.storage.dcbenxi_pending = skill;
          findaudio: for (let data of voiceMap) {
            if (!data.text) {
              continue;
            }
            const pinyins = get.pinyin(data.text, false);
            for (let i = 0; i < pinyins.length - 1; i++) {
              if (pinyins[i] === "wu" && pinyins[i + 1] === "yi") {
                player.chat(data.text);
                game.broadcastAll((file) => game.playAudio(file), data.file);
                break findaudio;
              }
            }
          }
        }
      } else {
        const skill = player.storage.dcbenxi_pending;
        if (skill) {
          if (player.hasSkill(skill, null, false)) {
            const targets = game.filterPlayer((current) => current != player).sortBySeat();
            player.line(targets, "fire");
            for (let target of targets) {
              if (target.isIn()) {
                await target.damage();
              }
            }
          } else {
            await player.addTempSkills([skill], { player: "phaseBegin" });
          }
          delete player.storage.dcbenxi_pending;
        }
      }
      player.markSkill(event.name);
    },
    onremove(player) {
      delete player.storage.dcbenxi;
      delete player.storage.dcbenxi_pending;
    },
    mark: true,
    marktext: "\u262F",
    intro: {
      mark(dialog, storage, player) {
        if (storage) {
          const skill = player.storage.dcbenxi_pending;
          if (skill) {
            dialog.addText(`\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4E0B\u6B21\u5931\u53BB\u624B\u724C\u540E\uFF0C\u4F60\u83B7\u5F97\u6280\u80FD\u3016${get.translation(skill)}\u3017\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u3002\u82E5\u5DF2\u83B7\u5F97\u8BE5\u6280\u80FD\uFF0C\u5219\u6539\u4E3A\u5BF9\u6240\u6709\u5176\u4ED6\u89D2\u8272\u5404\u9020\u62101\u70B9\u4F24\u5BB3\u3002`, false);
            dialog.add('<div><div class="skill">\u3010' + get.translation(lib.translate[skill + "_ab"] || get.translation(skill).slice(0, 2)) + "\u3011</div><div>" + get.skillInfoTranslation(skill, player, false) + "</div></div>");
          }
        } else {
          return "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u4E0B\u6B21\u5931\u53BB\u624B\u724C\u540E\uFF0C\u4F60\u968F\u673A\u5FF5\u51FA\u4E00\u53E5\u62FC\u97F3\u4E2D\u542B\u6709\u201Cwu,yi\u201D\u7684\u53F0\u8BCD\u3002";
        }
      }
    },
    getMap() {
      if (!_status.dcbenxi_map) {
        _status.dcbenxi_map = {};
        let list;
        if (_status.connectMode) {
          list = get.charactersOL();
        } else {
          list = get.gainableCharacters();
        }
        list.forEach((name) => {
          if (name !== "dc_wuyi") {
            const skills2 = get.character(name, 3);
            skills2.forEach((skill) => {
              const info = get.info(skill);
              if (!info || info.ai && info.ai.combo) {
                return;
              }
              if (skill in _status.dcbenxi_map) {
                return;
              }
              const voices = get.Audio.skill({ skill, name }).textList;
              if (voices.some((text) => {
                const pinyins = get.pinyin(text, false);
                for (let i = 0; i < pinyins.length - 1; i++) {
                  if (pinyins[i] === "wu" && pinyins[i + 1] === "yi") {
                    return true;
                  }
                }
                return false;
              })) {
                _status.dcbenxi_map[skill] = name;
              }
            });
          }
        });
      }
      return _status.dcbenxi_map;
    }
  },
  //新InitFilter测试高达一号
  //打赢复活赛的牢达[哭]
  dclonghun: {
    audio: 2,
    mod: {
      aiOrder(player, card, num) {
        if (num <= 0 || !player.isPhaseUsing() || player.needsToDiscard() < 2) {
          return num;
        }
        let suit = get.suit(card, player);
        if (suit === "heart") {
          return num - 3.6;
        }
      },
      aiValue(player, card, num) {
        if (num <= 0) {
          return num;
        }
        let suit = get.suit(card, player);
        if (suit === "heart") {
          return num + 3.6;
        }
        if (suit === "club") {
          return num + 1;
        }
        if (suit === "spade") {
          return num + 1.8;
        }
      },
      aiUseful(player, card, num) {
        if (num <= 0) {
          return num;
        }
        let suit = get.suit(card, player);
        if (suit === "heart") {
          return num + 3;
        }
        if (suit === "club") {
          return num + 1;
        }
        if (suit === "spade") {
          return num + 1;
        }
      }
    },
    locked: false,
    enable: ["chooseToUse", "chooseToRespond"],
    prompt: "\u5C06\u2666\u724C\u5F53\u505A\u706B\u3010\u6740\u3011\uFF0C\u2665\u724C\u5F53\u505A\u3010\u6843\u3011\uFF0C\u2663\u724C\u5F53\u505A\u3010\u95EA\u3011\uFF0C\u2660\u724C\u5F53\u505A\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u4F7F\u7528\u6216\u6253\u51FA",
    viewAs(cards, player) {
      var name;
      var nature = null;
      switch (get.suit(cards[0], player)) {
        case "club":
          name = "shan";
          break;
        case "diamond":
          name = "sha";
          nature = "fire";
          break;
        case "spade":
          name = "wuxie";
          break;
        case "heart":
          name = "tao";
          break;
      }
      if (name) {
        return { name, nature };
      }
      return null;
    },
    check(card) {
      var player = _status.event.player;
      if (_status.event.type == "phase") {
        var max = 0;
        var name2;
        var list = ["sha", "tao"];
        var map = { sha: "diamond", tao: "heart" };
        for (var i = 0; i < list.length; i++) {
          var name = list[i];
          if (player.countCards("hes", function(card2) {
            return (name != "sha" || get.value(card2) < 5) && get.suit(card2, player) == map[name];
          }) > 0 && player.getUseValue({
            name,
            nature: name == "sha" ? "fire" : null
          }) > 0) {
            var temp = get.order({
              name,
              nature: name == "sha" ? "fire" : null
            });
            if (temp > max) {
              max = temp;
              name2 = map[name];
            }
          }
        }
        if (name2 == get.suit(card, player)) {
          return name2 == "diamond" ? 5 - get.value(card) : 20 - get.value(card);
        }
        return 0;
      }
      return 1;
    },
    position: "hes",
    filterCard(card, player, event) {
      event = event || _status.event;
      var filter = event._backup.filterCard;
      var name = get.suit(card, player);
      if (name == "club" && filter({ name: "shan", cards: [card] }, player, event)) {
        return true;
      }
      if (name == "diamond" && filter({ name: "sha", cards: [card], nature: "fire" }, player, event)) {
        return true;
      }
      if (name == "spade" && filter({ name: "wuxie", cards: [card] }, player, event)) {
        return true;
      }
      if (name == "heart" && filter({ name: "tao", cards: [card] }, player, event)) {
        return true;
      }
      return false;
    },
    filter(event, player) {
      var filter = event.filterCard;
      if (filter(get.autoViewAs({ name: "sha", nature: "fire" }, "unsure"), player, event) && player.countCards("hes", { suit: "diamond" })) {
        return true;
      }
      if (filter(get.autoViewAs({ name: "shan" }, "unsure"), player, event) && player.countCards("hes", { suit: "club" })) {
        return true;
      }
      if (filter(get.autoViewAs({ name: "tao" }, "unsure"), player, event) && player.countCards("hes", { suit: "heart" })) {
        return true;
      }
      if (filter(get.autoViewAs({ name: "wuxie" }, "unsure"), player, event) && player.countCards("hes", { suit: "spade" })) {
        return true;
      }
      return false;
    },
    usable: 20,
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag) {
        if ((player.getStat("skill").dclonghun || 0) >= 20) {
          return false;
        }
        var name;
        switch (tag) {
          case "respondSha":
            name = "diamond";
            break;
          case "respondShan":
            name = "club";
            break;
          case "save":
            name = "heart";
            break;
        }
        if (!player.countCards("hes", { suit: name })) {
          return false;
        }
      },
      order(item, player) {
        if (player && _status.event.type == "phase") {
          var max = 0;
          var list = ["sha", "tao"];
          var map = { sha: "diamond", tao: "heart" };
          for (var i = 0; i < list.length; i++) {
            var name = list[i];
            if (player.countCards("hes", function(card) {
              return (name != "sha" || get.value(card) < 5) && get.suit(card, player) == map[name];
            }) > 0 && player.getUseValue({
              name,
              nature: name == "sha" ? "fire" : null
            }) > 0) {
              var temp = get.order({
                name,
                nature: name == "sha" ? "fire" : null
              });
              if (temp > max) {
                max = temp;
              }
            }
          }
          max /= 1.1;
          return max;
        }
        return 2;
      }
    },
    hiddenCard(player, name) {
      if ((player.getStat("skill").dclonghun || 0) >= 20) {
        return false;
      }
      if (name == "wuxie" && _status.connectMode && player.countCards("hes") > 0) {
        return true;
      }
      if (name == "wuxie") {
        return player.countCards("hes", { suit: "spade" }) > 0;
      }
      if (name == "tao") {
        return player.countCards("hes", { suit: "heart" }) > 0;
      }
    }
  },
  dczhanjiang: {
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.hasPlayer((target) => {
        return target.countCards("ej", (card) => get.name(card, false) == "qinggang" || get.name(card, get.owner(card)) == "qinggang");
      });
    },
    async content(event, trigger, player) {
      const cards = [];
      const targets = game.filterPlayer((target) => {
        return target.countCards("ej", (card) => get.name(card, false) == "qinggang" || get.name(card, get.owner(card)) == "qinggang");
      });
      for (const target of targets) {
        cards.addArray(target.getCards("ej", (card) => get.name(card, false) == "qinggang" || get.name(card, get.owner(card)) == "qinggang"));
      }
      await player.gain(cards, "give");
    }
  },
  //孙策
  //双壁=100%技能周瑜+100%原画孙策
  dcshuangbi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    async content(event, trigger, player) {
      var _a;
      var num = game.countPlayer();
      var result = await player.chooseControl().set("choiceList", ["\u6478" + get.cnNumber(num) + "\u5F20\u724C\uFF0C\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+" + parseFloat(num), "\u5F03\u7F6E\u81F3\u591A" + get.cnNumber(num) + "\u5F20\u724C\uFF0C\u968F\u673A\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7B49\u91CF\u706B\u7130\u4F24\u5BB3", "\u89C6\u4E3A\u4F7F\u7528\u81F3\u591A" + get.cnNumber(num) + "\u5F20\u706B\u3010\u6740\u3011\u6216\u3010\u706B\u653B\u3011"]).set("ai", () => {
        var player2 = _status.event.player, card2 = { name: "sha", nature: "fire" };
        if (!game.hasPlayer((target2) => player2.canUse(card2, target2) && get.effect(target2, card2, player2, player2) > 0)) {
          return 0;
        }
        return 2;
      }).forResult();
      player.flashAvatar("dcshuangbi", ["re_zhouyu", "shen_zhouyu", "dc_sb_zhouyu"][result.index]);
      switch (result.index) {
        case 0:
          player.draw(num);
          player.addTempSkill("dcshuangbi_effect");
          player.addMark("dcshuangbi_effect", num, false);
          break;
        case 1:
          var result2 = await player.chooseToDiscard("\u53CC\u58C1\uFF1A\u5F03\u7F6E\u81F3\u591A" + get.cnNumber(num) + "\u5F20\u724C\uFF0C\u968F\u673A\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7B49\u91CF\u706B\u7130\u4F24\u5BB3", [1, num], "he").set("ai", (card2) => 1 / (get.value(card2) || 0.5)).forResult();
          if (result2.bool) {
            var map = {}, sum = result2.cards.length;
            var targets = game.filterPlayer((target2) => target2 != player);
            if (targets.length) {
              while (sum) {
                sum--;
                var target = targets.randomGet();
                player.line(target);
                target.damage(1, "fire");
                game.delayx();
              }
            }
          }
          break;
        case 2:
          while (num && game.hasPlayer((target2) => player.canUse({ name: "sha", nature: "fire" }, target2) || player.canUse({ name: "huogong" }, target2))) {
            num--;
            var list = [];
            if (game.hasPlayer((target2) => player.canUse({ name: "sha", nature: "fire" }, target2))) {
              list.push(["\u57FA\u672C", "", "sha", "fire"]);
            }
            if (game.hasPlayer((target2) => player.canUse({ name: "huogong" }, target2))) {
              list.push(["\u9526\u56CA", "", "huogong"]);
            }
            var result2 = await player.chooseButton(["\u53CC\u58C1\uFF1A\u8BF7\u9009\u62E9\u4F60\u8981\u4F7F\u7528\u7684\u724C", [list, "vcard"]]).set("ai", (button) => button.link[2] == "sha" ? 1 : 0).forResult();
            if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.links) == null ? void 0 : _a.length)) {
              var card = {
                name: result2.links[0][2],
                nature: result2.links[0][3]
              };
              await player.chooseUseTarget(true, card, false);
            } else {
              break;
            }
          }
          break;
      }
    },
    ai: {
      order: 9,
      result: { player: 1 }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u624B\u724C\u4E0A\u9650+#" },
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("dcshuangbi_effect");
          }
        }
      }
    }
  },
  //哪吒
  dcsantou: {
    audio: 2,
    trigger: { player: "damageBegin4" },
    forced: true,
    async content(event, trigger, player) {
      var source = trigger.source;
      trigger.cancel();
      var hp = player.getHp();
      var lose = false;
      if (hp >= 3) {
        if (player.hasHistory("useSkill", (evt) => {
          var evtx = evt.event;
          return evt.skill == "dcsantou" && evtx.getTrigger().source == source && evtx.getParent(2) != trigger;
        })) {
          lose = true;
        }
      } else if (hp == 2) {
        if (trigger.hasNature()) {
          lose = true;
        }
      } else if (hp == 1) {
        if (trigger.card && get.color(trigger.card) == "red") {
          lose = true;
        }
      }
      if (lose) {
        player.loseHp();
      }
    },
    ai: {
      filterDamage: true,
      skillTagFilter(player, tag, arg) {
        if (arg && arg.player && arg.player.hasSkillTag("jueqing", false, player)) {
          return false;
        }
      },
      effect: {
        target(card, player, target) {
          if (player.hasSkillTag("jueqing", false, target)) {
            return;
          }
          if (player._dcsantou_temp) {
            return;
          }
          if (get.tag(card, "damage")) {
            const hp = target.getHp();
            player._dcsantou_temp = true;
            const losehp = get.effect(target, { name: "losehp" }, target, target) / get.attitude(target, target);
            delete player._dcsantou_temp;
            if (hp >= 3) {
              if (target.hasHistory("useSkill", (evt) => evt.skill == "dcsantou" && evt.event.getTrigger().source == player)) {
                return [0, losehp, 0, 0];
              } else if (get.attitude(player, target) < 0) {
                let hs = player.getCards("hs", (i) => {
                  return i !== card && (!card.cards || !card.cards.includes(i));
                }), num = player.getCardUsable("sha");
                if (card.name === "sha") {
                  num--;
                }
                hs = hs.filter((i) => {
                  if (!player.canUse(i, target)) {
                    return false;
                  }
                  if (get.tag(card, "damage") && get.name(i, player) !== "sha") {
                    return true;
                  }
                  if (num) {
                    num--;
                    return true;
                  }
                  return false;
                }).length;
                if (player.hasSkillTag("damage", null, {
                  target
                })) {
                  hs++;
                }
                if (!hs) {
                  return "zeroplayertarget";
                }
                num = 1 - 2 / 3 / hs;
                return [num, 0, num, 0];
              }
            }
            if (hp == 2 && get.tag(card, "natureDamage") || hp == 1 && typeof card == "object" && get.color(card) == "red") {
              return [0, losehp, 0, 0];
            }
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  dcfaqi: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      if (get.type(event.card) != "equip") {
        return false;
      }
      if (!player.isPhaseUsing()) {
        return false;
      }
      for (const name of lib.inpile) {
        if (get.type(name) != "trick") {
          continue;
        }
        if (!player.hasStorage("dcfaqi", name) && player.hasUseTarget({ name, isCard: true })) {
          return true;
        }
      }
      return false;
    },
    direct: true,
    async content(event, trigger, player) {
      var list = get.inpileVCardList((info) => {
        if (info[0] != "trick") {
          return false;
        }
        var name2 = info[2];
        return !player.hasStorage("dcfaqi", name2) && player.hasUseTarget({ name: name2, isCard: true });
      });
      if (list.length) {
        var result = await player.chooseButton(["\u6CD5\u5668\uFF1A\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u666E\u901A\u9526\u56CA\u724C", [list, "vcard"]]).set("ai", (button) => {
          return get.player().getUseValue({ name: button.link[2] });
        }).forResult();
        if (result.bool) {
          var name = result.links[0][2];
          if (!player.storage.dcfaqi) {
            player.when({ global: "phaseAfter" }).step(async () => delete player.storage.dcfaqi);
          }
          player.markAuto("dcfaqi", name);
          player.chooseUseTarget({ name, isCard: true }, true, false).logSkill = "dcfaqi";
        }
      } else {
        event.finish();
      }
    },
    ai: {
      reverseEquip: true
    }
  },
  //隅泣曹操
  dcjianxiong: {
    audio: "rejianxiong",
    trigger: {
      player: "damageEnd"
    },
    async content(event, trigger, player) {
      if (get.itemtype(trigger.cards) == "cards" && get.position(trigger.cards[0], true) == "o") {
        await player.gain(trigger.cards, "gain2");
      }
      await player.draw(player.countMark("dcjianxiong") + 1, "nodelay");
      if (player.countMark("dcjianxiong") < 4) {
        player.addMark("dcjianxiong", 1, false);
      }
    },
    mark: true,
    marktext: "\u96C4",
    intro: {
      markcount(storage, player) {
        return player.countMark("dcjianxiong") + 1;
      },
      content(storage, player) {
        return "\u6478\u724C\u6570\u4E3A" + (player.countMark("dcjianxiong") + 1);
      }
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage") && player != target) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return [1, -1];
            }
            var cards = card.cards, evt = _status.event;
            if (evt.player == target && card.name == "damage" && evt.getParent().type == "card") {
              cards = evt.getParent().cards.filterInD();
            }
            if (target.hp <= 1) {
              return;
            }
            if (get.itemtype(cards) != "cards") {
              return;
            }
            for (var i of cards) {
              if (get.name(i, target) == "tao") {
                return [1, 2.5 + player.countMark("dcjianxiong") / 2];
              }
            }
            if (get.value(cards, target) >= 7 - player.countMark("dcjianxiong") / 2 + target.getDamagedHp()) {
              return [1, 1.5 + player.countMark("dcjianxiong") / 2];
            }
            return [1, 0.6 + player.countMark("dcjianxiong") / 2];
          }
        }
      }
    }
  },
  //缺德刘备
  dcrende: {
    audio: "rerende",
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((current) => {
        return lib.skill.dcrende.filterTarget(null, player, current);
      });
    },
    discard: false,
    lose: false,
    delay: false,
    filterTarget(card, player, target) {
      if (player.getStorage("dcrende_targeted").includes(target)) {
        return false;
      }
      return player != target && target.countGainableCards(player, "h") > 1;
    },
    async content(event, trigger, player) {
      var _a;
      player.addTempSkill("dcrende_targeted", "phaseUseAfter");
      player.markAuto("dcrende_targeted", [event.target]);
      await player.gainPlayerCard(event.target, "h", true, 2);
      const list = get.inpileVCardList((info) => {
        return info[0] == "basic" && player.hasUseTarget(new lib.element.VCard({ name: info[2], nature: info[3], isCard: true }), null, true);
      });
      if (list.length) {
        const result = await player.chooseButton(["\u4EC1\u5FB7\uFF1A\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u57FA\u672C\u724C", [list, "vcard"]]).set("ai", (button) => {
          return get.player().getUseValue({ name: button.link[2], nature: button.link[3], isCard: true });
        }).forResult();
        if (!((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
          return;
        }
        await player.chooseUseTarget(get.autoViewAs({ name: result.links[0][2], nature: result.links[0][3], isCard: true }), true);
      }
    },
    subSkill: {
      targeted: {
        onremove: true,
        charlotte: true
      }
    },
    ai: {
      fireAttack: true,
      order(skill, player) {
        return 10;
      },
      result: {
        player: 1,
        target(player, target) {
          if (target.hasSkillTag("noh")) {
            return -0.1;
          }
          return -2;
        }
      },
      threaten: 3
    }
  },
  //会玩孙权
  dczhiheng: {
    audio: "rezhiheng",
    init: (player) => {
      player.storage.dczhiheng_hit = [];
    },
    enable: "phaseUse",
    usable(skill, player) {
      return 1 + player.getStorage("dczhiheng_hit").length;
    },
    position: "he",
    filterCard: lib.filter.cardDiscardable,
    discard: false,
    lose: false,
    delay: false,
    selectCard: [1, Infinity],
    allowChooseAll: true,
    check(card) {
      let player = _status.event.player;
      if (get.position(card) == "h" && !player.countCards("h", "du") && (player.hp > 2 || !player.countCards("h", (i) => {
        return get.value(i) >= 8;
      }))) {
        return 1;
      }
      if (get.position(card) == "e") {
        let subs = get.subtypes(card);
        if (subs.includes("equip2") || subs.includes("equip3")) {
          return player.getHp() - get.value(card);
        }
      }
      return 6 - get.value(card);
    },
    group: "dczhiheng_add",
    async content(event, trigger, player) {
      let num = 1;
      var hs = player.getCards("h");
      if (!hs.length) {
        num = 0;
      } else {
        for (var i = 0; i < hs.length; i++) {
          if (!event.cards.includes(hs[i])) {
            num = 0;
            break;
          }
        }
      }
      await player.discard(event.cards);
      await player.draw(num + event.cards.length);
    },
    subSkill: {
      add: {
        audio: "dczhiheng",
        trigger: {
          source: "damageSource"
        },
        forced: true,
        locked: false,
        filter(event, player) {
          if (event.player == player) {
            return false;
          }
          return !player.getStorage("dczhiheng_hit").includes(event.player);
        },
        logTarget: "player",
        async content(event, trigger, player) {
          player.addTempSkill("dczhiheng_hit");
          player.markAuto("dczhiheng_hit", [trigger.player]);
          game.log(player, "#g\u3010\u5236\u8861\u3011", "\u53EF\u53D1\u52A8\u6B21\u6570", "#y+1");
        }
      },
      hit: {
        charlotte: true,
        onremove: (player) => {
          player.storage.dczhiheng_hit = [];
        },
        mark: true,
        marktext: "\u8861",
        intro: {
          markcount(storage) {
            if (storage) {
              return storage.length;
            }
            return 0;
          },
          content: "\u672C\u56DE\u5408\u5DF2\u5BF9$\u9020\u6210\u8FC7\u4F24\u5BB3"
        }
      }
    },
    ai: {
      order(item, player) {
        if (player.hasCard((i) => {
          return get.value(i) > Math.max(6, 9 - player.hp);
        }, "he")) {
          return 1;
        }
        return 10;
      },
      result: {
        player: 1
      },
      nokeep: true,
      skillTagFilter(player, tag, arg) {
        if (tag === "nokeep") {
          return (!arg || arg && arg.card && get.name(arg.card) === "tao") && player.isPhaseUsing() && player.countSkill("dczhiheng") < 1 + player.getStorage("dczhiheng_hit").length && player.hasCard((card) => {
            return get.name(card) !== "tao";
          }, "h");
        }
      },
      threaten: 1.55
    }
  },
  //朱铁雄
  dcbianzhuang: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    async content(event, trigger, player) {
      var list = [];
      for (var i in lib.skill.dcbianzhuang.characterMap) {
        if (lib.character[i] && get.is.object(lib.skill[lib.skill.dcbianzhuang.characterMap[i]])) {
          list.push(i);
        }
      }
      var characters = list.randomGets(player.storage.dcbianzhuang_inited ? 3 : 2);
      if (!characters.length) {
        event.finish();
        return;
      }
      var skills2 = characters.map((i2) => lib.skill.dcbianzhuang.characterMap[i2]);
      const result = await player.chooseControl(skills2).set("dialog", ["\u9009\u62E9\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD\u5E76\u201C\u53D8\u88C5\u201D", [characters, "character"]]).forResult();
      var skill = result.control;
      await player.addTempSkills(skill, "dcbianzhuangAfter");
      for (var i in lib.skill.dcbianzhuang.characterMap) {
        if (lib.skill.dcbianzhuang.characterMap[i] == skill) {
          player.flashAvatar("dcbianzhuang", i);
          game.log(player, "\u201C\u53D8\u88C5\u201D\u4E3A\u4E86", "#b" + get.translation(i));
          break;
        }
      }
      const card = new lib.element.VCard({ name: "sha", isCard: true });
      if (!player.hasUseTarget(card, false)) {
        return;
      }
      const result2 = await player.chooseUseTarget(card, true, false, "nodistance").forResult();
      if (result2.bool && !player.storage.dcbianzhuang_inited) {
        player.addMark("dcbianzhuang", 1, false);
        if (player.countMark("dcbianzhuang") > 2) {
          player.storage.dcbianzhuang_inited = true;
          player.changeSkin({ characterName: "zhutiexiong" }, "wu_zhutiexiong");
        }
      }
    },
    group: "dcbianzhuang_refresh",
    ai: {
      order: 16,
      result: {
        player(player) {
          if (player.hasValueTarget("sha", false)) {
            return 1;
          }
          return 0;
        }
      },
      effect: {
        target_use(card, player, target, current) {
          if (player == target && player.isPhaseUsing() && get.type(card) == "equip") {
            if (player.hasValueTarget("sha", false) && typeof player.getStat("skill").dcbianzhuang == "number") {
              return [1, 3];
            }
          }
        }
      }
    },
    subSkill: {
      refresh: {
        audio: "dcbianzhuang",
        trigger: { player: "useCardAfter" },
        forced: true,
        filter(event, player) {
          return get.type2(event.card, false) == "equip" && typeof player.getStat("skill").dcbianzhuang == "number";
        },
        async content(event, trigger, player) {
          const stat = player.getStat("skill");
          delete stat.dcbianzhuang;
          game.log(player, "\u91CD\u7F6E\u4E86\u6280\u80FD", "#g\u3010\u53D8\u88C5\u3011");
        }
      }
    },
    characterMap: {
      re_zhangchunhua: "rejueqing",
      wangshuang: "spzhuilie",
      re_machao: "retieji",
      ol_weiyan: "xinkuanggu",
      re_lvbu: "wushuang",
      re_huangzhong: "xinliegong",
      ol_pangde: "rejianchu",
      ol_zhurong: "lieren",
      re_masu: "rezhiman",
      re_panzhangmazhong: "reanjian",
      mayunlu: "fengpo",
      re_quyi: "refuqi"
    }
  },
  //小约翰可汗
  dctongliao: {
    audio: 3,
    trigger: { player: "phaseDrawAfter" },
    direct: true,
    locked: false,
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    async content(event, trigger, player) {
      const result = await player.chooseCard("h", get.prompt("dctongliao"), "\u9009\u62E9\u4E00\u5F20\u724C\u6807\u8BB0\u4E3A\u201C\u901A\u8FBD\u201D", function(card, player2) {
        if (card.hasGaintag("dctongliao")) {
          return false;
        }
        var num = get.number(card, player2);
        return !player2.hasCard((card2) => {
          return card != card2 && get.number(card2, player2) < num;
        });
      }).set("ai", function(card) {
        var player2 = _status.event.player;
        return 1 + Math.max(0, player2.getUseValue(card, null, true));
      }).forResult();
      if (result.bool) {
        await player.logSkill("dctongliao");
        player.addGaintag(result.cards, "dctongliao");
        await game.delayx();
      }
    },
    mod: {
      aiOrder(player, card, num) {
        if (get.itemtype(card) == "card" && card.hasGaintag("dctongliao")) {
          return num + 0.6;
        }
      }
    },
    group: "dctongliao_draw",
    subSkill: {
      draw: {
        audio: "dctongliao",
        trigger: {
          player: ["loseAfter"],
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        filter(event, player) {
          var evt = event.getl(player);
          if (!evt || !evt.hs || !evt.hs.length) {
            return false;
          }
          if (event.name == "lose") {
            for (var i in event.gaintag_map) {
              if (event.gaintag_map[i].includes("dctongliao")) {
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
              if (evt2.gaintag_map[i2].includes("dctongliao")) {
                return true;
              }
            }
            return false;
          });
        },
        forced: true,
        async content(event, trigger, player) {
          let num = 0;
          const cards = trigger.getl(player).hs;
          const ids = [];
          if (trigger.name === "lose") {
            for (const key of Object.keys(trigger.gaintag_map)) {
              if (trigger.gaintag_map[key].includes("dctongliao")) {
                ids.push(key);
              }
            }
          } else {
            player.getHistory("lose", (evt) => {
              if (trigger != evt.getParent()) {
                return false;
              }
              for (const key of Object.keys(evt.gaintag_map)) {
                if (evt.gaintag_map[key].includes("dctongliao")) {
                  ids.push(key);
                }
              }
            });
          }
          for (const card of cards) {
            if (ids.includes(card.cardid)) {
              num += get.number(card, player);
            }
          }
          if (num > 0) {
            await player.draw(num);
          }
        }
      }
    }
  },
  dcwudao: {
    audio: 3,
    trigger: { player: "useCardAfter" },
    frequent: true,
    filter(event, player) {
      if (player.getStorage("dcwudao_effect").includes(get.type2(event.card, false))) {
        return false;
      }
      var history = player.getHistory("useCard"), index = history.indexOf(event);
      if (index < 1) {
        return false;
      }
      var evt = history[index - 1];
      return get.type2(event.card, false) == get.type2(evt.card, false);
    },
    prompt2(event) {
      return "\u4EE4\u4F60\u672C\u56DE\u5408\u4F7F\u7528" + get.translation(get.type2(event.card, false)) + "\u724C\u65F6\u4E0D\u53EF\u88AB\u54CD\u5E94\u4E14\u4F24\u5BB3+1";
    },
    async content(event, trigger, player) {
      player.addTempSkill("dcwudao_effect");
      player.markAuto("dcwudao_effect", [get.type2(trigger.card, false)]);
    },
    subSkill: {
      effect: {
        trigger: { player: "useCard" },
        forced: true,
        popup: false,
        onremove: true,
        filter(event, player) {
          return player.getStorage("dcwudao_effect").includes(get.type2(event.card, false));
        },
        async content(event, trigger, player) {
          if (get.tag(trigger.card, "damage") > 0) {
            trigger.baseDamage++;
          }
          trigger.directHit.addArray(game.filterPlayer());
        },
        intro: { content: "\u5DF2\u7ECF\u609F\u5230\u4E86$\u724C" },
        ai: {
          directHit_ai: true,
          skillTagFilter(player, tag, arg) {
            if (arg && arg.card && player.getStorage("dcwudao_effect").includes(get.type2(arg.card))) {
              return true;
            }
            return false;
          }
        }
      }
    }
  },
  //叶诗文
  clbjisu: {
    trigger: { player: "phaseJudgeBefore" },
    direct: true,
    async content(event, trigger, player) {
      var check = player.countCards("h") > 2;
      const result = await player.chooseTarget(get.prompt("clbjisu"), "\u8DF3\u8FC7\u5224\u5B9A\u9636\u6BB5\u548C\u6478\u724C\u9636\u6BB5\uFF0C\u89C6\u4E3A\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011", function(card, player2, target) {
        if (player2 == target) {
          return false;
        }
        return player2.canUse({ name: "sha" }, target, false);
      }).set("check", check).set("ai", function(target) {
        if (!_status.event.check) {
          return 0;
        }
        return get.effect(target, { name: "sha" }, _status.event.player);
      }).setHiddenSkill("clbjisu").forResult();
      if (result.bool) {
        await player.useCard({ name: "sha", isCard: true }, result.targets[0], false, "clbjisu");
        trigger.cancel();
        player.skip("phaseDraw");
      }
    }
  },
  clbshuiyong: {
    trigger: { player: "damageBegin4" },
    filter(event) {
      return event.hasNature("fire");
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.cancel();
    },
    ai: {
      nofire: true,
      effect: {
        target(card, player, target, current) {
          if (get.tag(card, "fireDamage")) {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  //孙杨
  clbshuijian: {
    trigger: { player: "phaseDrawBegin2" },
    frequent: true,
    filter(event, player) {
      return !event.numFixed;
    },
    async content(event, trigger, player) {
      const num = 1 + Math.floor(player.countCards("e") / 2);
      trigger.num += num;
    }
  },
  //李白
  dclbjiuxian: {
    audio: 2,
    enable: "chooseToUse",
    locked: false,
    viewAs: { name: "jiu" },
    check: (card) => 6.5 - get.value(card),
    filterCard(card) {
      var info = get.info(card);
      if (!info || info.type != "trick" && info.type != "delay") {
        return false;
      }
      if (info.notarget) {
        return false;
      }
      if (info.selectTarget != void 0) {
        if (Array.isArray(info.selectTarget)) {
          if (info.selectTarget[0] < 0) {
            return !info.toself;
          }
          return info.selectTarget[0] != 1 || info.selectTarget[1] != 1;
        } else {
          if (info.selectTarget < 0) {
            return !info.toself;
          }
          return info.selectTarget != 1;
        }
      }
      return false;
    },
    viewAsFilter(player) {
      if (_status.connectMode && player.countCards("hs") > 0) {
        return true;
      }
      return player.hasCard(lib.skill.dclbjiuxian.filterCard, "hs");
    },
    ai: {
      order: (item, player) => get.order({ name: "jiu" }, player)
    },
    mod: {
      cardUsable(card) {
        if (card.name == "jiu") {
          return Infinity;
        }
      }
    }
  },
  dcshixian: {
    audio: 2,
    trigger: { player: "useCard" },
    //frequent:true,
    //direct:true,
    locked: false,
    filter(event, player) {
      var history = player.getAllHistory("useCard"), index = history.indexOf(event);
      if (index < 1) {
        return false;
      }
      var evt = history[index - 1];
      return get.is.yayun(get.translation(event.card.name), get.translation(evt.card.name));
    },
    filterx(event) {
      if (event.targets.length == 0) {
        return false;
      }
      var type = get.type(event.card);
      if (type != "basic" && type != "trick") {
        return false;
      }
      return true;
    },
    prompt2(event, player) {
      if (lib.skill.dcshixian.filterx(event)) {
        return "\u6478\u4E00\u5F20\u724C\u5E76\u4EE4" + get.translation(event.card) + "\u989D\u5916\u7ED3\u7B97\u4E00\u6B21\uFF1F";
      }
      return "\u6478\u4E00\u5F20\u724C\u3002";
    },
    check(event, player) {
      if (lib.skill.dcshixian.filterx(event)) {
        return !get.tag(event.card, "norepeat");
      }
      return true;
    },
    async content(event, trigger, player) {
      await player.draw();
      if (lib.skill.dcshixian.filterx(trigger)) {
        trigger.effectCount++;
        game.log(trigger.card, "\u989D\u5916\u7ED3\u7B97\u4E00\u6B21");
      }
    },
    mod: {
      aiOrder(player, card, num) {
        if (typeof card == "object" && !get.tag(card, "norepeat")) {
          var history = player.getAllHistory("useCard");
          if (history.length > 0) {
            var cardx = history[history.length - 1].card;
            if (get.is.yayun(get.translation(cardx.name), get.translation(card.name))) {
              return num + 20;
            }
          }
        }
      }
    },
    init(player) {
      player.addSkill("dcshixian_yayun");
      var history = player.getAllHistory("useCard");
      if (history.length) {
        player.addGaintag(
          player.getCards("h", (card) => {
            return get.is.yayun(get.translation(card.name), get.translation(history[history.length - 1].card.name));
          }),
          "dcshixian_yayun"
        );
      }
    },
    onremove(player) {
      player.removeSkill("dcshixian_yayun");
      player.removeGaintag("dcshixian_yayun");
    },
    subSkill: {
      yayun: {
        charlotte: true,
        trigger: { player: "useCard1" },
        filter(event, player) {
          return player.countCards("h") > 0;
        },
        direct: true,
        priority: 11 + 45 + 14 + 19 + 19 + 810,
        async content(event, trigger, player) {
          player.removeGaintag("dcshixian_yayun");
          player.addGaintag(
            player.getCards("h", (card) => {
              return get.is.yayun(get.translation(card.name), get.translation(trigger.card.name));
            }),
            "dcshixian_yayun"
          );
        }
      }
    }
  },
  //龙王
  dclonggong: {
    audio: 2,
    trigger: { player: "damageBegin4" },
    usable: 1,
    filter(event, player) {
      return event.source && event.source.isIn();
    },
    logTarget: "source",
    check(event, player) {
      return get.attitude(player, event.source) >= 0 || player.hp <= Math.max(2, event.num);
    },
    async content(event, trigger, player) {
      trigger.cancel();
      var card = get.cardPile2(function(card2) {
        return get.type(card2, null, false) == "equip";
      }), source = trigger.source;
      if (card && source && source.isIn()) {
        await source.gain(card, "gain2");
      }
    },
    ai: {
      filterDamage: true,
      skillTagFilter(player) {
        return !player.storage.counttrigger || !player.storage.counttrigger.dclonggong;
      }
    }
  },
  dcsitian: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      let colorx = false, hs = player.getCards("he");
      if (hs.length < 2) {
        return false;
      }
      for (const card of hs) {
        if (!lib.filter.cardDiscardable(card, player)) {
          continue;
        }
        const color = get.color(card, player);
        if (color == "none") {
          continue;
        }
        if (!colorx) {
          colorx = color;
        } else if (colorx != color) {
          return true;
        }
      }
      return false;
    },
    filterCard(card, player) {
      const color = get.color(card, player);
      if (color == "none") {
        return false;
      }
      return !ui.selected.cards.length || get.color(ui.selected.cards[0]) != color;
    },
    selectCard: 2,
    complexCard: true,
    prompt: "\u5F03\u7F6E\u4E24\u5F20\u989C\u8272\u4E0D\u540C\u7684\u724C\u5E76\u6539\u53D8\u5929\u6C14",
    check: (card) => 4.5 - get.value(card),
    async content(event, trigger, player) {
      const list = ["\u70C8\u65E5", "\u96F7\u7535", "\u5927\u6D6A", "\u66B4\u96E8", "\u5927\u96FE"].randomGets(2);
      const result = await player.chooseButton(true, ["\u8BF7\u9009\u62E9\u6267\u884C\u4E00\u4E2A\u5929\u6C14", [list.map((i) => [i, '<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div class="skill">\u3010' + i + "\u3011</div><div>" + lib.skill.dcsitian.weathers[i].description + "</div></div>"]), "textbutton"]]).set("ai", (button) => {
        return lib.skill.dcsitian.weathers[button.link].ai(_status.event.player);
      }).forResult();
      if (result == null ? void 0 : result.bool) {
        const choice = result.links[0];
        game.log(player, "\u5C06\u5F53\u524D\u5929\u6C14\u53D8\u66F4\u4E3A", "#g" + choice);
        const next = game.createEvent("dcsitian_weather", false);
        next.player = player;
        next.setContent(lib.skill.dcsitian.weathers[choice].content);
        await next;
      }
    },
    ai: {
      order: 8,
      result: {
        player(player) {
          let num1 = 0, num2 = 0;
          game.countPlayer((current) => {
            if (player == current) {
              return;
            }
            const att = get.attitude(player, current);
            if (att > 0) {
              num1++;
            } else {
              num2++;
            }
          });
          return num2 - num1;
        }
      }
    },
    subSkill: {
      dawu: {
        trigger: { player: "useCard" },
        forced: true,
        charlotte: true,
        filter(event, player) {
          return get.type2(event.card, false) == "basic";
        },
        async content(event, trigger, player) {
          trigger.targets.length = 0;
          trigger.all_excluded = true;
          player.removeSkill(event.name);
        },
        mark: true,
        marktext: "\u96FE",
        intro: {
          name: "\u53F8\u5929 - \u5927\u96FE",
          content: "\u4F7F\u7528\u7684\u4E0B\u4E00\u5F20\u57FA\u672C\u724C\u65E0\u6548"
        }
      }
    },
    weathers: {
      \u70C8\u65E5: {
        description: "\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u706B\u5C5E\u6027\u4F24\u5BB3\u3002",
        async content(event, trigger, player) {
          const targets = game.filterPlayer((current) => current != player).sortBySeat();
          player.line(targets, "fire");
          for (const target of targets) {
            await target.damage("fire");
          }
        },
        ai(player) {
          let effect = 0;
          game.countPlayer(function(current) {
            if (current == player) {
              return;
            }
            effect += get.damageEffect(current, player, player, "fire");
          });
          return effect;
        }
      },
      \u96F7\u7535: {
        description: "\u4F60\u4EE4\u5176\u4ED6\u89D2\u8272\u5404\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\u3002\u82E5\u7ED3\u679C\u4E3A\u26602~9\uFF0C\u5219\u5176\u53D7\u52303\u70B9\u65E0\u6765\u6E90\u96F7\u5C5E\u6027\u4F24\u5BB3\u3002",
        async content(event, trigger, player) {
          const targets = game.filterPlayer((current) => current != player).sortBySeat();
          player.line(targets, "thunder");
          for (const target of targets) {
            if (!target.isIn()) {
              continue;
            }
            const result = await target.judge(lib.card.shandian.judge, "\u53F8\u5929\xB7\u96F7\u7535").set("judge2", lib.card.shandian.judge2).forResult();
            if ((result == null ? void 0 : result.bool) == false) {
              await target.damage(3, "thunder", "nosource");
            }
          }
        },
        ai(player) {
          let effect = 0;
          game.countPlayer(function(current) {
            if (current == player) {
              return;
            }
            effect += get.damageEffect(current, current, player, "thunder") / 5;
          });
          return effect;
        }
      },
      \u5927\u6D6A: {
        description: "\u4F60\u5F03\u7F6E\u5176\u4ED6\u89D2\u8272\u88C5\u5907\u533A\u5185\u7684\u6240\u6709\u724C\uFF08\u88C5\u5907\u533A\u5185\u6CA1\u6709\u724C\u7684\u89D2\u8272\u6539\u4E3A\u5931\u53BB1\u70B9\u4F53\u529B\uFF09\u3002",
        async content(event, trigger, player) {
          const targets = game.filterPlayer((current) => current != player).sortBySeat();
          player.line(targets, "green");
          for (const target of targets) {
            if (target.isIn()) {
              let num = target.countCards("e");
              if (num > 0) {
                await player.discardPlayerCard(target, true, "e", num);
              } else {
                await target.loseHp();
                await game.delayx();
              }
            }
          }
        },
        ai(player) {
          let effect = 0;
          game.countPlayer(function(current) {
            if (current == player) {
              return;
            }
            const es = current.getCards("e");
            if (es.length > 0) {
              const att = get.attitude(player, current), val = get.value(es, current);
              effect -= Math.sqrt(att) * val;
            } else {
              effect += get.effect(current, { name: "losehp" }, player, player);
            }
          });
          return effect;
        }
      },
      \u66B4\u96E8: {
        description: "\u4F60\u5F03\u7F6E\u4E00\u540D\u89D2\u8272\u7684\u6240\u6709\u624B\u724C\u3002\u82E5\u5176\u6CA1\u6709\u624B\u724C\uFF0C\u5219\u6539\u4E3A\u4EE4\u5176\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
        async content(event, trigger, player) {
          const result = await player.chooseTarget("\u8BF7\u9009\u62E9\u3010\u66B4\u96E8\u3011\u7684\u76EE\u6807", "\u4EE4\u76EE\u6807\u89D2\u8272\u5F03\u7F6E\u6240\u6709\u624B\u724C\u3002\u82E5\u5176\u6CA1\u6709\u624B\u724C\uFF0C\u5219\u5176\u6539\u4E3A\u5931\u53BB1\u70B9\u4F53\u529B\u3002").set("ai", (current) => {
            const es = current.getCards("h"), player2 = get.player();
            if (es.length > 0) {
              const att = get.attitude(player2, current), val = get.value(es, current);
              return -Math.sqrt(att) * val;
            }
            return get.effect(current, { name: "losehp" }, player2, player2);
          }).forResult();
          if (result == null ? void 0 : result.bool) {
            const target = result.targets[0];
            player.line(target, "green");
            const num = target.countCards("h");
            if (num > 0) {
              await player.discardPlayerCard(target, true, "h", num);
            } else {
              await target.loseHp();
              await game.delayex();
            }
          }
        },
        ai(player) {
          return Math.max.apply(
            Math,
            game.filterPlayer(function(current) {
              return current != player;
            }).map(function(current) {
              const es = current.getCards("h");
              if (es.length > 0) {
                const att = get.attitude(player, current), val = get.value(es, current);
                return -Math.sqrt(att) * val;
              }
              return get.effect(current, { name: "losehp" }, player, player);
            })
          );
        }
      },
      \u5927\u96FE: {
        description: "\u4F60\u4EE4\u6240\u6709\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u5982\u4E0B\u6548\u679C\uFF1A\u5F53\u5176\u4F7F\u7528\u4E0B\u4E00\u5F20\u57FA\u672C\u724C\u65F6\uFF0C\u53D6\u6D88\u4E4B\u3002",
        async content(event, trigger, player) {
          const targets = game.filterPlayer((current) => current != player).sortBySeat();
          player.line(targets);
          for (const target of targets) {
            target.addSkill("dcsitian_dawu");
          }
        },
        ai(player) {
          let effect = 0;
          game.countPlayer(function(current) {
            if (current == player || current.hasSkill("dcsitian_dawu")) {
              return;
            }
            effect -= 0.5 * get.attitude(player, current);
          });
          return effect;
        }
      }
    }
  },
  //美猴王
  dcjinjing: {
    audio: 2,
    locked: true,
    ai: {
      viewHandcard: true,
      skillTagFilter(player, tag, arg) {
        if (player == arg) {
          return false;
        }
      }
    }
  },
  dccibei: {
    audio: 2,
    trigger: { source: "damageBegin2" },
    logTarget: "player",
    filter(event, player) {
      return player != event.player && !player.hasHistory("useSkill", function(evt) {
        return evt.skill == "dccibei" && evt.targets.includes(event.player);
      });
    },
    check(event, player) {
      var target = event.player;
      if (get.attitude(player, target) >= 0) {
        return true;
      }
      return !player.getStat("skill").ruyijingubang_skill || player.storage.ruyijingubang_skill == 1;
    },
    async content(event, trigger, player) {
      trigger.cancel();
      await player.draw(5);
    },
    ai: {
      threaten: 4.5
    }
  },
  dcruyi: {
    audio: 2,
    derivation: "ruyijingubang_skill",
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      return (event.name != "phase" || game.phaseNumber == 0) && player.hasEquipableSlot(1) && !player.getEquips("ruyijingubang").length;
    },
    async content(event, trigger, player) {
      const card = game.createCard2("ruyijingubang", "heart", 9);
      player.$gain2(card, false);
      await game.delayx();
      await player.equip(card);
    },
    mod: {
      canBeGained(card, source, player) {
        if (player.getEquips("ruyijingubang").includes(card)) {
          return false;
        }
      },
      canBeDiscarded(card, source, player) {
        if (player.getEquips("ruyijingubang").includes(card)) {
          return false;
        }
      },
      canBeReplaced(card, player) {
        if (player.getVEquips("ruyijingubang").includes(card)) {
          return false;
        }
      },
      cardname(card) {
        if (get.subtype(card, false) == "equip1") {
          return "sha";
        }
      },
      cardnature(card) {
        if (get.subtypes(card, false).includes("equip1")) {
          return false;
        }
      },
      cardDiscardable(card, player) {
        if (player.getEquips("ruyijingubang").includes(card)) {
          return false;
        }
      },
      cardEnabled2(card, player) {
        if (player.getEquips("ruyijingubang").includes(card)) {
          return false;
        }
      }
    },
    group: "dcruyi_blocker",
    subSkill: {
      blocker: {
        audio: "dcruyi",
        trigger: {
          player: ["loseBefore", "disableEquipBefore"]
        },
        forced: true,
        filter(event, player) {
          if (event.name == "disableEquip") {
            return event.slots.includes("equip1");
          }
          var cards = player.getEquips("ruyijingubang");
          return event.cards.some((card) => cards.includes(card));
        },
        async content(event, trigger, player) {
          if (trigger.name == "lose") {
            trigger.cards.removeArray(player.getEquips("ruyijingubang"));
          } else {
            while (trigger.slots.includes("equip1")) {
              trigger.slots.remove("equip1");
            }
          }
        }
      }
    }
  },
  ruyijingubang_skill: {
    equipSkill: true,
    enable: "phaseUse",
    usable: 1,
    chooseButton: {
      dialog() {
        var dialog = ui.create.dialog(
          "\u5982\u610F\u91D1\u7B8D\u68D2\uFF1A\u9009\u62E9\u53D8\u5316\u653B\u51FB\u8303\u56F4",
          [
            [
              [1, "\u3000\u3000\u3000\u2488\u3010\u6740\u3011\u65E0\u6B21\u6570\u9650\u5236\u3000\u3000\u3000"],
              [2, "\u3000\u3000\u3000\u2489\u3010\u6740\u3011\u7684\u4F24\u5BB3\u503C+1\u3000\u3000\u3000"]
            ],
            "tdnodes"
          ],
          [
            [
              [3, "\u3000\u3000\u3000\u248A\u3010\u6740\u3011\u4E0D\u53EF\u88AB\u54CD\u5E94\u3000\u3000\u3000"],
              [4, "\u3000\u3000\u3000\u248B\u3010\u6740\u3011\u7684\u76EE\u6807\u6570+1\u3000\u3000\u3000"]
            ],
            "tdnodes"
          ]
        );
        return dialog;
      },
      filter(button, player) {
        return button.link != player.storage.ruyijingubang_skill;
      },
      check(button) {
        if (button.link == 1 || button.link == 3) {
          return 1;
        }
        return 0;
      },
      backup(links, player) {
        return {
          audio: "dcruyi",
          num: links[0],
          popup: "\u5982\u610F\u91D1\u7B8D\u68D2",
          async content(event, trigger, player2) {
            const num = lib.skill.ruyijingubang_skill_backup.num;
            player2.storage.ruyijingubang_skill = num;
            const cards = player2.getEquips(1);
            for (const card of cards) {
              if (card && card.name == "ruyijingubang") {
                card.storage.ruyijingubang_skill = num;
                game.log(player2, "\u5C06", card, "\u7684\u653B\u51FB\u8303\u56F4\u6539\u4E3A" + num);
              }
            }
            player2.markSkill("ruyijingubang_skill");
          }
        };
      }
    },
    mod: {
      cardUsable(card, player, num) {
        if (player.storage.ruyijingubang_skill == 1 && card.name == "sha") {
          return Infinity;
        }
      }
    },
    ai: {
      order: 1,
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        return player.storage.ruyijingubang_skill == 3;
      },
      effect: {
        player(card, player, target, current) {
          if (get.tag(card, "damage") > 0 && player != target) {
            if (player.getStat("skill").ruyijingubang_skill && player.storage.ruyijingubang_skill != 1) {
              return;
            }
            if (player.hasSkill("dccibei") && !player.hasHistory("useSkill", function(evt) {
              return evt.skill == "dccibei" && evt.targets.includes(target);
            })) {
              return [1, 3];
            }
          }
        }
      },
      result: {
        player(player) {
          if (player.storage.ruyijingubang_skill == 1) {
            if (!player.hasSha()) {
              return 1;
            }
            return 0;
          } else {
            if (player.hasSha() && player.getCardUsable("sha") <= 0) {
              return 1;
            }
            return 0;
          }
        }
      }
    },
    intro: {
      name: "\u5982\u610F\u91D1\u7B8D\u68D2",
      content(storage) {
        if (!storage) {
          storage = 3;
        }
        return "<li>\u653B\u51FB\u8303\u56F4\uFF1A" + storage + "<br><li>" + ["\u4F60\u4F7F\u7528\u3010\u6740\u3011\u65E0\u6B21\u6570\u9650\u5236\u3002", "\u4F60\u4F7F\u7528\u7684\u3010\u6740\u3011\u4F24\u5BB3+1\u3002", "\u4F60\u4F7F\u7528\u7684\u3010\u6740\u3011\u4E0D\u53EF\u88AB\u54CD\u5E94\u3002", "\u4F60\u4F7F\u7528\u3010\u6740\u3011\u9009\u62E9\u76EE\u6807\u540E\uFF0C\u53EF\u4EE5\u589E\u52A0\u4E00\u4E2A\u989D\u5916\u76EE\u6807\u3002"][storage - 1];
      }
    },
    subSkill: {
      backup: {}
    }
  },
  ruyijingubang_effect: {
    equipSkill: true,
    trigger: { player: "useCard2" },
    direct: true,
    locked: true,
    filter(event, player) {
      if (event.card.name != "sha") {
        return false;
      }
      var num = player.storage.ruyijingubang_skill;
      if (!num || num == 1) {
        return false;
      }
      if (num != 4) {
        return true;
      }
      var card = event.card;
      if (game.hasPlayer(function(current) {
        return !event.targets.includes(current) && lib.filter.targetEnabled2(card, player, current) && lib.filter.targetInRange(card, player, current);
      })) {
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      var num = player.storage.ruyijingubang_skill;
      if (num == 4) {
        const result = await player.chooseTarget(get.prompt("ruyijingubang_effect"), "\u4E3A" + get.translation(trigger.card) + "\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807", function(card, player2, target) {
          return !_status.event.sourcex.includes(target) && player2.canUse(_status.event.card, target, false);
        }).set("sourcex", trigger.targets).set("ai", function(target) {
          var player2 = _status.event.player;
          return get.effect(target, _status.event.card, player2, player2);
        }).set("card", trigger.card).forResult();
        if (result.bool) {
          if (!event.isMine() && !event.isOnline()) {
            await game.delayx();
          }
          await player.logSkill("ruyijingubang_effect", result.targets);
          trigger.targets.addArray(result.targets);
        }
      } else {
        await player.logSkill("ruyijingubang_effect");
        if (num == 2) {
          trigger.baseDamage++;
          game.log(trigger.card, "\u7684\u4F24\u5BB3+1");
        } else if (num == 3) {
          trigger.directHit.addArray(game.filterPlayer());
          game.log(trigger.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
        }
        return;
      }
    }
  },
  //涛神
  dcnutao: {
    audio: 4,
    trigger: { player: "useCardToPlayer" },
    forced: true,
    group: "dcnutao_add",
    filter(event, player) {
      if (get.type2(event.card) != "trick") {
        return false;
      }
      return event.isFirstTarget && event.targets.some((i) => i != player);
    },
    async content(event, trigger, player) {
      const target = trigger.targets.filter((i) => i != player).randomGet();
      player.line(target, "thunder");
      await target.damage("thunder");
    },
    ai: {
      effect: {
        player_use(card, player, target) {
          if (player !== target && get.type2(card) === "trick") {
            let tars = [target];
            if (ui.selected.targets.length) {
              tars.addArray(ui.selected.targets.filter((i) => i !== player && i !== target));
            }
            if (tars.length < 2) {
              return [1, 0, 1, -2];
            }
            return [1, 0, 1, -2 / tars.length];
          }
        }
      }
    },
    subSkill: {
      add: {
        audio: "dcnutao",
        trigger: { source: "damageSource" },
        filter(event, player) {
          return event.nature == "thunder" && player.isPhaseUsing();
        },
        forced: true,
        async content(event, trigger, player) {
          player.addTempSkill("dcnutao_sha", "phaseUseAfter");
          player.addMark("dcnutao_sha", 1, false);
        }
      },
      sha: {
        charlotte: true,
        onremove: true,
        marktext: "\u6D9B",
        intro: {
          content: "\u6B64\u9636\u6BB5\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+#"
        },
        mod: {
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + player.countMark("dcnutao_sha");
            }
          }
        }
      }
    }
  },
  //铜雀台
  spduanzhi: {
    trigger: { target: "useCardToTargeted" },
    logTarget: "player",
    check(event, player) {
      var target = event.player;
      if (get.attitude(player, target) >= -2 || target.countCards("he", function(card) {
        return get.value(card, target) > 5;
      }) < 2) {
        return false;
      }
      if (player.hp > 2) {
        return true;
      }
      if (player.hp == 1) {
        if (get.tag(event.card, "respondSha")) {
          if (player.countCards("h", { name: "sha" }) == 0) {
            return true;
          }
        } else if (get.tag(event.card, "respondShan")) {
          if (player.countCards("h", { name: "shan" }) == 0) {
            return true;
          }
        } else if (get.tag(event.card, "damage")) {
          if (event.card.name == "shuiyanqijunx") {
            return player.countCards("e") == 0;
          }
          return true;
        }
      }
      return false;
    },
    filter(event, player) {
      return player != event.player && event.player.hasDiscardableCards(player, "he");
    },
    async content(event, trigger, player) {
      await player.discardPlayerCard(trigger.player, true, "he", [1, 2]);
      await player.loseHp();
    }
  },
  spduyi: {
    enable: "phaseUse",
    usable: 1,
    async content(event, trigger, player) {
      const card = get.cards()[0];
      await game.cardsGotoOrdering(card);
      await player.showCards(card);
      const result = await player.chooseTarget("\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97" + get.translation(card), true).set("ai", function(target2) {
        var att = get.attitude(_status.event.player, target2);
        if (_status.event.du) {
          if (target2.hasSkillTag("nodu")) {
            return 0;
          }
          return -att;
        }
        if (att > 0) {
          if (target2 == player) {
            att *= 0.6;
          }
          return att + Math.sqrt(Math.max(0, 5 - target2.countCards("h")));
        }
        return att;
      }).set("du", card.name == "du").forResult();
      if (result.bool) {
        var target = result.targets[0];
        target.gain(card, "gain2");
        if (get.color(card, false) == "black") {
          target.addTempSkill("spduyi2");
        }
      }
    },
    ai: {
      order: 0.1,
      result: {
        player: 1
      }
    }
  },
  spduyi2: {
    mod: {
      cardEnabled2(card) {
        if (get.position(card) == "h") {
          return false;
        }
      }
    },
    mark: true,
    intro: {
      content: "\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u624B\u724C"
    }
  },
  spcangni: {
    audio: "zhuikong",
    trigger: { player: "phaseDiscardBegin" },
    direct: true,
    async content(event, trigger, player) {
      const result = await player.chooseDrawRecover("###" + get.prompt("spcangni") + "###\u6478\u4E24\u5F20\u724C\u6216\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u5C06\u6B66\u5C06\u724C\u7FFB\u9762", 2).set("logSkill", "spcangni").forResult();
      if (result.control != "cancel2") {
        await player.turnOver();
      }
    },
    group: ["spcangni_gain", "spcangni_lose"],
    subSkill: {
      gain: {
        audio: "zhuikong",
        trigger: {
          player: "gainAfter",
          global: "loseAsyncAfter"
        },
        usable: 1,
        filter(event, player) {
          var _a, _b, _c;
          if (!((_a = _status.currentPhase) == null ? void 0 : _a.isIn())) {
            return false;
          }
          return player.isTurnedOver() && player != _status.currentPhase && ((_c = (_b = event.getg) == null ? void 0 : _b.call(event, player)) == null ? void 0 : _c.length) > 0;
        },
        check(event, player) {
          return get.attitude(player, _status.currentPhase) > 0;
        },
        logTarget() {
          return _status.currentPhase;
        },
        prompt2: "\u4EE4\u8BE5\u89D2\u8272\u6478\u4E00\u5F20\u724C",
        async content(event, trigger, player) {
          _status.currentPhase.draw();
        }
      },
      lose: {
        audio: "zhuikong",
        trigger: {
          player: "loseAfter",
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        filter(event, player) {
          var _a, _b, _c, _d;
          if (!((_a = _status.currentPhase) == null ? void 0 : _a.isIn())) {
            return false;
          }
          if (event.name == "gain" && player == event.player) {
            return false;
          }
          if (!((_d = (_c = (_b = event.getl) == null ? void 0 : _b.call(event, player)) == null ? void 0 : _c.cards2) == null ? void 0 : _d.length)) {
            return false;
          }
          return player.isTurnedOver() && player != _status.currentPhase && _status.currentPhase.countCards("he") > 0;
        },
        check(event, player) {
          const target = _status.currentPhase;
          const att = get.attitude(player, target);
          if (target.countCards("e", (card) => get.value(card, target) <= 0)) {
            return att > 0;
          }
          return att < 0;
        },
        logTarget() {
          return _status.currentPhase;
        },
        prompt2: "\u4EE4\u8BE5\u89D2\u8272\u5F03\u7F6E\u4E00\u5F20\u724C",
        async content(event, trigger, player) {
          _status.currentPhase.chooseToDiscard("he", true);
        }
      }
    }
  },
  spmixin: {
    audio: "qiuyuan",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h") > 0 && game.countPlayer() > 2;
    },
    filterCard: true,
    filterTarget: lib.filter.notMe,
    position: "h",
    selectTarget: 2,
    targetprompt: ["\u62FF\u724C\u6253\u4EBA", "\u88AB\u6253"],
    multitarget: true,
    delay: false,
    discard: false,
    lose: false,
    check(card) {
      if (card.name == "sha") {
        return 4;
      }
      return 4 - get.value(card);
    },
    async content(event, trigger, player) {
      const targets = event.targets;
      await player.give(event.cards, targets[0]);
      if (!targets[0].isIn() || !targets[1].isIn()) {
        return;
      }
      const result = await targets[0].chooseToUse(
        function(card, player2, event2) {
          if (get.name(card) != "sha") {
            return false;
          }
          return lib.filter.filterCard.apply(this, arguments);
        },
        "\u5BC6\u4FE1\uFF1A\u5BF9" + get.translation(targets[1]) + "\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u6216\u4EE4\u5176\u89C2\u770B\u5E76\u83B7\u5F97\u4F60\u7684\u4E00\u5F20\u624B\u724C"
      ).set("complexSelect", true).set("filterTarget", function(card, player2, target) {
        if (target != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
          return false;
        }
        return lib.filter.targetEnabled.apply(this, arguments);
      }).set("sourcex", targets[1]).forResult();
      if (!result.bool && targets[0].countCards("h")) {
        await targets[1].gainPlayerCard(targets[0], "visible", "h", true);
      }
    },
    ai: {
      order: 1,
      expose: 0.1,
      result: {
        target(player, target) {
          var card = ui.selected.cards[0];
          if (!card) {
            return 0;
          }
          if (ui.selected.targets.length == 0) {
            if (card.name == "sha" || target.hasSha()) {
              return 2;
            }
            if (get.value(card, target) < 0) {
              return -2;
            }
            return 0;
          }
          var target1 = ui.selected.targets[0];
          if ((card.name == "sha" || target1.hasSha()) && get.effect(target, { name: "sha" }, target1, target1) > 0) {
            return get.effect(target, { name: "sha" }, target1, target);
          }
          return 1.5;
        }
      }
    }
  },
  spfengyin: {
    audio: "moukui",
    trigger: { global: "phaseZhunbeiBegin" },
    direct: true,
    filter(event, player) {
      return player != event.player && event.player.hp >= player.hp && player.countCards("h", function(card) {
        if (_status.connectMode) {
          return true;
        }
        return get.name(card, player) == "sha";
      }) > 0;
    },
    async content(event, trigger, player) {
      const result = await player.chooseCard("h", get.prompt("spfengyin", trigger.player), "\u4EA4\u7ED9\u8BE5\u89D2\u8272\u4E00\u5F20\u3010\u6740\u3011\u5E76\u4EE4\u5176\u8DF3\u8FC7\u51FA\u724C\u9636\u6BB5\u548C\u5F03\u724C\u9636\u6BB5", function(card, player2) {
        return get.name(card, player2) == "sha";
      }).set("ai", function(card) {
        if (_status.event.goon) {
          return 5 - get.value(card);
        }
        return 0;
      }).set(
        "goon",
        (function() {
          if (get.attitude(player, trigger.player) >= 0) {
            return false;
          }
          if (trigger.player.countCards("hs") < trigger.player.hp) {
            return false;
          }
          return true;
        })()
      ).forResult();
      if (result.bool) {
        var target = trigger.player;
        player.logSkill("spfengyin", target);
        player.give(result.cards, target, "give");
        target.skip("phaseUse");
        target.skip("phaseDiscard");
      }
    }
  },
  spchizhong: {
    mod: {
      maxHandcardBase(player, num) {
        return player.maxHp;
      }
    },
    trigger: { global: "dieAfter" },
    forced: true,
    async content(event, trigger, player) {
      await player.gainMaxHp();
    }
  },
  fenxin_old: {
    mode: ["identity"],
    trigger: { source: "dieBegin" },
    init(player) {
      player.storage.fenxin = false;
    },
    intro: {
      content: "limited"
    },
    skillAnimation: "epic",
    animationColor: "fire",
    unique: true,
    limited: true,
    audio: "fenxin",
    mark: true,
    filter(event, player) {
      if (player.storage.fenxin) {
        return false;
      }
      return event.player.identity != "zhu" && player.identity != "zhu" && player.identity != "mingzhong" && event.player.identity != "mingzhong";
    },
    check(event, player) {
      if (player.identity == event.player.identity) {
        return Math.random() < 0.5;
      }
      var stat = get.situation();
      switch (player.identity) {
        case "fan":
          if (stat < 0) {
            return false;
          }
          if (stat == 0) {
            return Math.random() < 0.6;
          }
          return true;
        case "zhong":
          if (stat > 0) {
            return false;
          }
          if (stat == 0) {
            return Math.random() < 0.6;
          }
          return true;
        case "nei":
          if (event.player.identity == "fan" && stat < 0) {
            return true;
          }
          if (event.player.identity == "zhong" && stat > 0) {
            return true;
          }
          if (stat == 0) {
            return Math.random() < 0.7;
          }
          return false;
      }
      return false;
    },
    prompt(event, player) {
      return "\u711A\u5FC3\uFF1A\u662F\u5426\u4E0E" + get.translation(event.player) + "\u4EA4\u6362\u8EAB\u4EFD\uFF1F";
    },
    async content(event, trigger, player) {
      game.broadcastAll(
        function(player2, target, shown) {
          const identity = player2.identity;
          player2.identity = target.identity;
          if (shown || player2 == game.me) {
            player2.setIdentity();
          }
          target.identity = identity;
        },
        player,
        trigger.player,
        trigger.player.identityShown
      );
      player.line(trigger.player, "green");
      player.storage.fenxin = true;
      player.awakenSkill(event.name);
    }
  },
  //波仔
  quanjia: {
    audio: 2,
    intro: {
      markcount(storage, player) {
        return storage || 0;
      },
      content(storage) {
        return `\u4E0B\u6B21\u591A\u770B${storage || 0}\u5F20\u724C`;
      }
    },
    trigger: {
      global: "damageSource"
    },
    filter(event, player) {
      if (!event.source || event.source == player || !event.player || event.player == event.source || _status.currentPhase != event.source) {
        return false;
      }
      if (!event.source.isIn()) {
        return false;
      }
      return event.source.countCards("h") > 0;
    },
    logTarget: "source",
    prompt2(event, player) {
      return `\u968F\u673A\u89C2\u770B\u5176${2 + player.countMark("quanjia")}\u5F20\u624B\u724C\uFF0C\u82E5\u6CA1\u6709\u3010\u6740\u3011\uFF0C\u4E0B\u6B21\u591A\u770B\u4E00\u5F20`;
    },
    check(event, player) {
      return get.attitude(player, event.source) < 0;
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      const skill = event.name;
      const num = 2 + player.countMark(skill);
      const cards = target.getCards("h").randomGets(num);
      player.clearMark(skill, false);
      if (cards.length) {
        await player.viewCards(get.translation(target) + "\u7684\u624B\u724C", cards);
        const shaCards = cards.filter((card) => {
          return get.name(card, target) == "sha";
        });
        if (shaCards.length) {
          while (shaCards.length) {
            const card = shaCards.shift();
            if (player.canUse(card, target, false, false)) {
              await player.useCard(card, target, false);
            }
          }
          return;
        }
      }
      player.chat("(\u5C0F\u732B\u9A82\u9A82\u54A7\u54A7)");
      player.addMark(skill, 1, false);
    }
  },
  //香蕉端午
  xiaomian: {
    trigger: { player: "useCard" },
    filter(event, player) {
      const suit = get.suit(event.card);
      return player.countCards("e", { suit }) > 0;
    },
    check: () => true,
    async content(event, trigger, player) {
      const suit = get.suit(trigger.card);
      const num = player.countCards("e", { suit });
      if (!num) {
        return;
      }
      await player.draw(num);
      await player.chooseToDiscard(true, "e");
    }
  },
  xuyuan: {
    trigger: { player: "phaseUseBegin" },
    async cost(event, trigger, player) {
      var _a;
      const result = await player.chooseButton([get.prompt2(event.skill), [lib.suit.map((i) => [i, get.translation(i)]), "tdnodes"], [Array.from({ length: 5 }).map((val, i) => [`equip${i + 1}`, get.translation(`equip${i + 1}`)]), "tdnodes"]], 2).set("filterButton", (button) => {
        const { buttons } = ui.selected;
        if (!(buttons == null ? void 0 : buttons.length)) {
          return true;
        }
        return lib.suit.includes(button.link) != lib.suit.includes(buttons[0].link);
      }).set("ai", (button) => Math.random()).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
        const { links } = result;
        if (!lib.suit.includes(links[0])) {
          links.reverse();
        }
        event.result = {
          bool: true,
          cost_data: links
        };
      }
    },
    async content(event, trigger, player) {
      const {
        cost_data: [suit, subtype]
      } = event;
      const card = get.cardPile2((card2) => {
        return get.suit(card2) == suit && get.subtype(card2) == subtype && player.canEquip(card2, true);
      }, "random");
      if (card) {
        player.chat("Happy Happy Happy");
        await player.equip(card);
      } else {
        player.chat("\u545C\u545C\u545C...");
      }
    }
  }
};
var skill_default = skills;
export {
  skill_default as default
};
