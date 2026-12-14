import { lib, game, ui, get, ai, _status } from "noname";
var yingbian_default = {
  //手杀杜预
  gz_wuku: {
    audio: "spwuku",
    trigger: { global: "useCard" },
    forced: true,
    preHidden: true,
    filter(event2, player2) {
      if (get.type(event2.card) != "equip") {
        return false;
      }
      if (player2.isFriendOf(event2.player)) {
        return false;
      }
      return player2.countMark("gz_wuku") < 2;
    },
    async content(event2, trigger2, player2) {
      player2.addMark("gz_wuku", 1);
    },
    marktext: "\u5E93",
    intro: {
      content: "mark"
    },
    ai: {
      combo: "gz_miewu"
    }
  },
  gz_miewu: {
    audio: "spmiewu",
    enable: ["chooseToUse", "chooseToRespond"],
    filter(event2, player2) {
      if (!player2.countMark("gz_wuku") || !player2.countCards("hse") || player2.hasSkill("gz_miewu_used")) {
        return false;
      }
      for (let i of lib.inpile) {
        let type = get.type2(i);
        if ((type == "basic" || type == "trick") && event2.filterCard(get.autoViewAs({ name: i }, "unsure"), player2, event2)) {
          return true;
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event2, player2) {
        let list = [];
        for (let i = 0; i < lib.inpile.length; i++) {
          let name = lib.inpile[i];
          if (name == "sha") {
            if (event2.filterCard(get.autoViewAs({ name }, "unsure"), player2, event2)) {
              list.push(["\u57FA\u672C", "", "sha"]);
            }
            for (let nature of lib.inpile_nature) {
              if (event2.filterCard(get.autoViewAs({ name, nature }, "unsure"), player2, event2)) {
                list.push(["\u57FA\u672C", "", "sha", nature]);
              }
            }
          } else if (get.type2(name) == "trick" && event2.filterCard(get.autoViewAs({ name }, "unsure"), player2, event2)) {
            list.push(["\u9526\u56CA", "", name]);
          } else if (get.type(name) == "basic" && event2.filterCard(get.autoViewAs({ name }, "unsure"), player2, event2)) {
            list.push(["\u57FA\u672C", "", name]);
          }
        }
        return ui.create.dialog("\u706D\u5434", [list, "vcard"]);
      },
      check(button) {
        if (_status.event.getParent().type != "phase") {
          return 1;
        }
        let player2 = _status.event.player;
        if (["wugu", "zhulu_card", "yiyi", "lulitongxin", "lianjunshengyan", "diaohulishan"].includes(button.link[2])) {
          return 0;
        }
        return player2.getUseValue({
          name: button.link[2],
          nature: button.link[3]
        });
      },
      backup(links, player2) {
        return {
          filterCard: true,
          audio: "gz_miewu",
          popname: true,
          check(card2) {
            return 8 - get.value(card2);
          },
          position: "hse",
          viewAs: { name: links[0][2], nature: links[0][3] },
          onuse(result2, player3) {
            const next = game.createEvent("miewuDraw", false, _status.event.getParent());
            next.player = player3;
            next.setContent(async (event2, trigger2, player4) => {
              await player4.draw();
            });
          },
          onrespond(result2, player3) {
            const next = game.createEvent("miewuDraw", false, _status.event.getParent());
            next.player = player3;
            next.setContent(async (event2, trigger2, player4) => {
              await player4.draw();
            });
          },
          precontent() {
            player2.addTempSkill("gz_miewu_used");
            player2.removeMark("gz_wuku", 1);
          }
        };
      },
      prompt(links, player2) {
        return "\u5C06\u4E00\u5F20\u724C\u5F53\u505A" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "\u4F7F\u7528";
      }
    },
    hiddenCard(player2, name) {
      if (!lib.inpile.includes(name)) {
        return false;
      }
      var type = get.type2(name);
      return (type == "basic" || type == "trick") && player2.countMark("gz_wuku") > 0 && player2.countCards("she") > 0 && !player2.hasSkill("gz_miewu_used");
    },
    ai: {
      combo: "gz_wuku",
      fireAttack: true,
      respondSha: true,
      respondShan: true,
      skillTagFilter(player2) {
        if (!player2.countMark("gz_wuku") || !player2.countCards("hse") || player2.hasSkill("gz_miewu_used")) {
          return false;
        }
      },
      order: 1,
      result: {
        player(player2) {
          if (_status.event.dying) {
            return get.attitude(player2, _status.event.dying);
          }
          return 1;
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true
      },
      backup: {
        audio: "gz_miewu"
      }
    }
  },
  //紫气东来
  gz_yingshi: {
    audio: "smyyingshi",
    trigger: {
      player: "phaseUseBegin"
    },
    filter(event2, player2) {
      const card2 = new lib.element.VCard({ name: "zhibi", isCard: true });
      return game.hasPlayer((current) => current.hasUseTarget(card2));
    },
    preHidden: true,
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseTarget(get.prompt2(event2.skill), 2).set("filterTarget", (cardx, player3, target2) => {
        const card2 = new lib.element.VCard({ name: "zhibi", isCard: true });
        if (ui.selected.targets.length) {
          const user = ui.selected.targets[0];
          return user.canUse(card2, target2);
        }
        return target2.hasUseTarget(card2);
      }).set("ai", (target2) => {
        const att = get.attitude(get.player(), target2);
        if (att <= 0) {
          return 0;
        }
        const card2 = new lib.element.VCard({ name: "zhibi", isCard: true });
        return target2 != get.player() ? target2.getUseValue(card2) : 0.2;
      }).set("targetprompt", ["\u4F7F\u7528\u8005", "\u76EE\u6807"]).set("complexTarget", true).setHiddenSkill(event2.skill).forResult();
    },
    async content(event2, trigger2, player2) {
      const card2 = new lib.element.VCard({ name: "zhibi", isCard: true });
      await event2.targets[0].useCard(card2, event2.targets[1], "noai");
      if (event2.targets[0] != player2) {
        await player2.draw();
      }
    }
  },
  gz_ejue: {
    audio: "oljianmie",
    trigger: {
      source: "damageBegin1"
    },
    filter(event2, player2) {
      var _a;
      return ((_a = event2 == null ? void 0 : event2.card) == null ? void 0 : _a.name) == "sha" && event2.player.isUnseen();
    },
    preHidden: true,
    forced: true,
    logTarget: "player",
    async content(event2, trigger2, player2) {
      trigger2.num++;
    }
  },
  gz_shangshi: {
    audio: "reshangshi",
    trigger: {
      global: "phaseEnd"
    },
    filter(event2, player2) {
      return player2.countCards("h") < player2.getDamagedHp();
    },
    preHidden: true,
    frequent: true,
    async content(event2, trigger2, player2) {
      await player2.drawTo(player2.getDamagedHp());
    }
  },
  gz_yimie: {
    locked: true,
    audio: "yimie",
    global: "gz_yimie_effect",
    trigger: { global: "dying" },
    priority: 16,
    forced: true,
    preHidden: true,
    filter(event2, player2, name) {
      return _status.currentPhase == player2;
    },
    logTarget: "player",
    async content() {
    },
    subSkill: {
      effect: {
        enable: "chooseToUse",
        viewAsFilter(player2) {
          if (!_status.currentPhase || !_status.currentPhase.hasSkill("gz_yimie")) {
            return false;
          }
          const target2 = _status.event.dying;
          if (!target2 || target2.isUnseen()) {
            return false;
          }
          return !player2.isFriendOf(target2) && player2.countCards("hs", { suit: "heart" });
        },
        filterCard(card2) {
          return get.suit(card2) == "heart";
        },
        locked: true,
        position: "hs",
        viewAs: { name: "tao" },
        prompt: "\u5C06\u4E00\u5F20\u2665\u624B\u724C\u5F53\u6843\u4F7F\u7528",
        check(card2) {
          return 15 - get.value(card2);
        },
        mod: {
          cardSavable(card2, player2) {
            var _a;
            if (card2.name == "tao" && ((_a = _status.currentPhase) == null ? void 0 : _a.isIn()) && _status.currentPhase.hasSkill("gz_yimie")) {
              if (_status.event.dying && player2.isFriendOf(_status.event.dying)) {
                return false;
              }
            }
          },
          cardEnabled(card2, player2) {
            var _a;
            if (card2.name == "tao" && ((_a = _status.currentPhase) == null ? void 0 : _a.isIn()) && _status.currentPhase.hasSkill("gz_yimie")) {
              if (_status.event.dying && player2.isFriendOf(_status.event.dying)) {
                return false;
              }
            }
          }
        }
      }
    }
  },
  gz_ruilve: {
    audio: "ruilve",
    global: "gz_ruilve_give",
    subSkill: {
      used: {
        charlotte: true
      },
      give: {
        enable: "phaseUse",
        discard: false,
        lose: false,
        delay: false,
        line: true,
        log: false,
        prepare(cards, player2, targets) {
          targets[0].logSkill("gz_ruilve");
        },
        prompt() {
          let player2 = _status.event.player;
          let list = game.filterPlayer(function(target2) {
            return target2 != player2 && target2.hasSkill("gz_ruilve");
          });
          let str = "\u5C06\u4E00\u5F20\u5177\u6709\u4F24\u5BB3\u6807\u7B7E\u7684\u724C\u4EA4\u7ED9" + get.translation(list);
          if (list.length > 1) {
            str += "\u4E2D\u7684\u4E00\u4EBA";
          }
          return str;
        },
        filter(event2, player2) {
          if (!player2.isUnseen()) {
            return false;
          }
          if (player2.countCards("h", lib.skill.gz_ruilve_give.filterCard) == 0) {
            return false;
          }
          return game.hasPlayer(function(target2) {
            return target2 != player2 && target2.hasSkill("gz_ruilve") && !target2.hasSkill("gz_ruilve_used");
          });
        },
        filterCard(card2) {
          if (!get.is.damageCard(card2)) {
            return false;
          }
          return true;
        },
        visible: true,
        filterTarget(card2, player2, target2) {
          return target2 != player2 && target2.hasSkill("gz_ruilve") && !target2.hasSkill("gz_ruilve_used");
        },
        async content(event2, trigger2, player2) {
          await player2.showCards(event2.cards);
          await player2.give(event2.cards, event2.target);
          event2.target.addTempSkill("gz_ruilve_used", "phaseUseEnd");
          await player2.draw();
        },
        ai: {
          expose: 0.3,
          order: 1,
          result: {
            target: 5
          }
        }
      }
    }
  },
  gz_zhaoran: {
    audio: "zhaoran",
    trigger: {
      player: "phaseUseBefore"
    },
    filter(event2, player2) {
      return game.countGroup() < 4;
    },
    preHidden: true,
    async content(event2, trigger2, player2) {
      const num = 4 - game.countGroup();
      if (num > 0) {
        await player2.draw(num);
      }
      let target2 = player2.getNext();
      while (target2 != player2) {
        if (!target2.isUnseen()) {
          target2 = target2.getNext();
        } else {
          player2.line(target2, "green");
          const result2 = await target2.chooseControl("\u660E\u7F6E\u4E3B\u5C06", "\u660E\u7F6E\u526F\u5C06", "cancel2").set("ai", () => {
            return get.event().value;
          }).set(
            "value",
            (() => {
              const att = get.attitude(target2, player2), num2 = player2.countCards("h") - player2.hp;
              if (num2 < 3) {
                return 2;
              }
              if (att > 0) {
                return player2.hp > 2 ? [1, 0].randomGet() : 2;
              }
              return player2.hp <= 2 ? [1, 0].randomGet() : 2;
            })()
          ).set("prompt", `\u662D\u7136\uFF1A\u662F\u5426\u660E\u7F6E\u4E00\u5F20\u6B66\u5C06\u724C\u4EE4${get.translation(player2)}\u7ED3\u675F\u56DE\u5408\uFF1F`).forResult();
          if (result2.control != "cancel2") {
            await target2.showCharacter(result2.index);
            trigger2.cancel();
            let evt = trigger2.getParent("phase");
            if (evt && evt.player == player2) {
              game.log(player2, "\u7ED3\u675F\u4E86\u56DE\u5408");
              evt.num = evt.phaseList.length;
              evt.goto(11);
            }
            break;
          }
          target2 = target2.getNext();
        }
      }
    }
  },
  gz_beiluan: {
    audio: "choufa",
    trigger: {
      player: "damageEnd"
    },
    logTarget: "source",
    preHidden: true,
    filter(event2, player2) {
      return event2.source;
    },
    async content(event2, trigger2, player2) {
      trigger2.source.addTempSkill("gz_beiluan_viewas");
    },
    ai: {
      maixie_defend: true,
      effect: {
        target(card2, player2, target2) {
          if (player2.countCards("he", (cardx) => cardx.name != "sha" && get.tag(cardx, "damage")) > 1 && get.tag(card2, "damage")) {
            if (player2.hasSkillTag("jueqing", false, target2)) {
              return [1, -1.5];
            }
            if (get.attitude(target2, player2) < 0) {
              return [1, 0, 1, -1];
            }
          }
        }
      }
    },
    subSkill: {
      viewas: {
        onremove: true,
        charlotte: true,
        mark: true,
        intro: {
          content: "\u624B\u724C\u4E2D\u7684\u975E\u88C5\u5907\u724C\u5747\u89C6\u4E3A\u6740"
        },
        mod: {
          cardname(card2, player2) {
            if (get.type2(card2, false) != "equip") {
              return "sha";
            }
          },
          cardnature(card2, player2) {
            if (get.type2(card2, false) != "equip") {
              return false;
            }
          }
        }
      }
    }
  },
  gz_pojing: {
    enable: "phaseUse",
    usable: 1,
    audio: "naxiang",
    filterTarget: lib.filter.notMe,
    async content(event2, trigger2, player2) {
      const target2 = event2.target;
      const result2 = await target2.chooseControl().set("prompt", "\u8FEB\u5883\uFF1A\u9009\u62E9\u4E00\u9879").set("choiceList", [`\u4EE4${get.translation(player2)}\u83B7\u5F97\u4F60\u533A\u57DF\u91CC\u7684\u4E00\u5F20\u724C`, `\u4EE4\u4E0E${get.translation(player2)}\u52BF\u529B\u76F8\u540C\u7684\u89D2\u8272\u53EF\u4EE5\u660E\u7F6E\u6B66\u5C06\u724C\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3`]).set("ai", () => get.event().value).set(
        "value",
        (() => {
          const targets = game.filterPlayer((current) => current != target2 && current.isUnseen()), jins = game.filterPlayer((current) => current.identity == player2.identity && current.isUnseen(2));
          if (Math.random() * 10 < targets.length || jins.length) {
            return get.damageEffect(target2, player2, target2) > 0 ? 1 : 0;
          }
          return 1;
        })()
      ).forResult();
      if (result2.index == 0) {
        await player2.gainPlayerCard(target2, "hej", true);
      } else {
        const players = game.filterPlayer(function(current) {
          return current.isUnseen() || current.identity == player2.identity;
        }).sort(lib.sort.seat);
        let num = 0, count = 0;
        const filterName = (name) => {
          return lib.character[name][1] == player2.identity && !get.is.double(name);
        };
        while (num < players.length) {
          let targetx = players[num];
          if (targetx.isUnseen(0) && filterName(targetx.name1) || targetx.isUnseen(1) && filterName(targetx.name2)) {
            let list = [];
            const bool1 = targetx.isUnseen(0) && filterName(targetx.name1), bool2 = targetx.isUnseen(1) && filterName(targetx.name2);
            if (bool1) {
              list.push("\u660E\u7F6E\u4E3B\u5C06");
            }
            if (bool2) {
              list.push("\u660E\u7F6E\u526F\u5C06");
            }
            if (bool1 && bool2) {
              list.push("\u5168\u90E8\u660E\u7F6E");
            }
            list.push("cancel2");
            const result22 = await targetx.chooseControl(list).set("prompt", `\u662F\u5426\u54CD\u5E94${get.translation(player2)}\u7684\u53F7\u53EC\uFF1F`).set("prompt2", `\u660E\u7F6E\u4EFB\u610F\u5F20\u6B66\u5C06\u724C\u5E76\u5BF9${get.translation(target2)}\u9020\u6210\u7B49\u91CF\u4F24\u5BB3`).set("ai", () => {
              if (get.event().eff > 0) {
                return list.filter((i) => i != "cancel2").randomGet();
              }
              return "cancel2";
            }).set("eff", get.damageEffect(target2, targetx, targetx)).forResult();
            if (result22.control != "cancel2") {
              count++;
              const map = {
                \u660E\u7F6E\u4E3B\u5C06: 0,
                \u660E\u7F6E\u526F\u5C06: 1,
                \u5168\u90E8\u660E\u7F6E: 2
              };
              await targetx.showCharacter(map[result22.control]);
              targetx.line(target2, "green");
              const numx = map[result22.control] == 2 ? 2 : 1;
              await target2.damage(targetx, numx);
            }
          } else {
            await targetx.chooseControl("ok").set("prompt", `${get.translation(player2)}\u6B63\u5728\u5C1D\u8BD5\u53EC\u96C6\u4ED6\u7684\u5C0F\u4F19\u4F34`).set("prompt2", "\u6CA1\u4EC0\u4E48\uFF0C\u53EA\u662F\u60F3\u8BA9\u4F60\u77E5\u9053");
          }
          num++;
        }
        if (!count) {
          player2.chat("\u6B3A\u6211\u519B\u65E0\u4EBA\u4E4E\uFF1F");
        }
      }
    },
    ai: {
      order: 7,
      result: {
        target(player2, target2) {
          const targets = game.filterPlayer((current) => current != target2 && current.isUnseen());
          if (Math.random() * 7 < targets.length) {
            return get.damageEffect(target2, player2, target2);
          }
          return get.effect(target2, { name: "shunshou" }, player2, target2);
        }
      }
    }
  },
  gz_gongzhi: {
    trigger: {
      player: "phaseDrawBefore"
    },
    async content(event2, trigger2, player2) {
      trigger2.cancel();
      let num = 0, target2 = player2;
      while (num < 4) {
        await target2.draw();
        num++;
        target2 = target2.getNext();
        while (!player2.isFriendOf(target2)) {
          target2 = target2.getNext();
        }
      }
    }
  },
  gz_sheju: {
    trigger: {
      global: "showCharacterEnd"
    },
    filter(event2, player2) {
      return event2.player != player2 && event2.player.isFriendOf(player2) && player2.isDamaged();
    },
    forced: true,
    async content(event2, trigger2, player2) {
      await player2.recover();
      const cards = player2.getDiscardableCards(player2, "h");
      if (cards.length) {
        await player2.discard(cards);
      }
    }
  },
  gz_zhulan: {
    trigger: {
      global: "damageBegin3"
    },
    filter(event2, player2) {
      var _a;
      return event2.player != player2 && ((_a = event2.source) == null ? void 0 : _a.isFriendOf(event2.player)) && player2.countCards("he");
    },
    preHidden: true,
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseToDiscard("he", get.prompt2(event2.skill, trigger2.player)).set("ai", (card2) => {
        if (get.event().eff > 0) {
          return 0;
        }
        return 7 - get.value(card2);
      }).set("eff", get.attitude(player2, trigger2.player)).set("chooseonly", true).setHiddenSkill(event2.skill).forResult();
      event2.result.targets = [trigger2.player];
    },
    async content(event2, trigger2, player2) {
      await player2.discard(event2.cards);
      trigger2.num++;
    }
  },
  gz_luanchang: {
    trigger: {
      global: "phaseEnd"
    },
    limited: true,
    skillAnimation: true,
    animationColor: "thunder",
    filter(event2, player2) {
      const card2 = new lib.element.VCard({ name: "wanjian" }, event2.player.getCards("h"));
      return event2.player.countCards("h") && event2.player.hasUseTarget(card2) && game.hasPlayer2((current) => {
        if (!player2.isFriendOf(current)) {
          return false;
        }
        return current.getHistory("damage").length;
      });
    },
    logTarget: "player",
    check(event2, player2) {
      const card2 = new lib.element.VCard({ name: "wanjian" }, event2.player.getCards("h"));
      let eff = event2.player.countCards("h");
      game.filterPlayer((current) => {
        if (event2.player.canUse(card2, current)) {
          eff += get.effect(current, card2, event2.player, player2);
        }
      });
      return eff > 0;
    },
    async content(event2, trigger2, player2) {
      player2.awakenSkill(event2.name);
      const card2 = new lib.element.VCard({ name: "wanjian" }, trigger2.player.getCards("h"));
      await trigger2.player.chooseUseTarget(card2, trigger2.player.getCards("h"), true);
    }
  },
  gz_zhuosheng: {
    audio: "zhuosheng",
    trigger: {
      player: "gainAfter"
    },
    frequent: true,
    filter(event2, player2) {
      var _a;
      return ((_a = event2.getg(player2)) == null ? void 0 : _a.length) && !player2.hasSkill("gz_zhuosheng_up");
    },
    async content(event2, trigger2, player2) {
      player2.addTempSkill("gz_zhuosheng_up");
    },
    subSkill: {
      up: {
        audio: "gz_zhuosheng",
        charlotte: true,
        mark: true,
        intro: {
          content: "\u672C\u56DE\u5408\u4F7F\u7528\u7684\u4E0B\u4E00\u5F20\u724C\u4F24\u5BB3+1"
        },
        trigger: {
          player: "useCard1"
        },
        firstDo: true,
        forced: true,
        locked: false,
        async content(event2, trigger2, player2) {
          if (get.tag(trigger2.card, "damage")) {
            if (typeof trigger2.baseDamage != "number") {
              trigger2.baseDamage = 1;
            }
            trigger2.baseDamage++;
          }
          player2.removeSkill(event2.name);
        },
        ai: {
          presha: true
        }
      }
    }
  },
  gz_ciwei: {
    audio: "ciwei",
    trigger: {
      global: "useCard"
    },
    filter(event2, player2) {
      if (event2.all_excluded || event2.player == player2 || !player2.countCards("he") || player2 != _status.currentPhase) {
        return false;
      }
      return game.hasPlayer((current) => {
        if (current == player2 || current.isFriendOf(event2.player)) {
          return false;
        }
        return current.getHistory("useCard").length || current.getHistory("respond").length;
      });
    },
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseToDiscard(get.prompt2(event2.skill, trigger2.player), "he").set("ai", (card2) => {
        return _status.event.goon / 1.4 - get.value(card2);
      }).set(
        "goon",
        (function() {
          if (!trigger2.targets.length) {
            return -get.attitude(player2, trigger2.player);
          }
          var num = 0;
          for (var i of trigger2.targets) {
            num -= get.effect(i, trigger2.card, trigger2.player, player2);
          }
          return num;
        })()
      ).setHiddenSkill(event2.skill).set("logSkill", [event2.skill, trigger2.player]).forResult();
    },
    preHidden: true,
    popup: false,
    async content(event2, trigger2, player2) {
      trigger2.targets.length = 0;
      trigger2.all_excluded = true;
    }
  },
  gz_caiyuan: {
    audio: "caiyuan",
    trigger: {
      player: ["phaseBeginStart", "damageEnd"]
    },
    forced: true,
    filter(event2, player2) {
      return !player2.isUnseen(2);
    },
    async content(event2, trigger2, player2) {
      if (trigger2.name == "phase") {
        await player2.draw(2);
      } else {
        if (!player2.isUnseen(0) && get.character(player2.name1, 3).includes("gz_caiyuan")) {
          await player2.hideCharacter(0);
        }
        if (!player2.isUnseen(1) && get.character(player2.name2, 3).includes("gz_caiyuan")) {
          await player2.hideCharacter(1);
        }
      }
    }
  },
  gz_yanxi: {
    audio: "yanxi",
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    filter(event2, player2) {
      return game.hasPlayer((current) => !player2.isFriendOf(current) && current.countCards("h"));
    },
    preHidden: true,
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseTarget(get.prompt2(event2.skill), [1, 3], (card2, player3, target2) => {
        return !player3.isFriendOf(target2) && target2.countCards("h");
      }).set("ai", (target2) => {
        const att = get.attitude(get.player(), target2);
        return -att;
      }).setHiddenSkill(event2.skill).forResult();
    },
    async content(event2, trigger2, player2) {
      var _a, _b;
      const cards = [], targets = event2.targets.sortBySeat();
      for (const target2 of targets) {
        const result3 = await player2.choosePlayerCard(target2, "h", true).forResult();
        if ((result3 == null ? void 0 : result3.bool) && ((_a = result3.cards) == null ? void 0 : _a.length)) {
          cards.addArray(result3.cards);
        }
      }
      const names = [];
      for (const target2 of targets) {
        const prompt = `\u5BB4\u620F\uFF1A\u58F0\u660E\u4E00\u4E2A\u724C\u540D\uFF08\u4F60\u88AB\u9009\u62E9\u7684\u724C\u4E3A${get.translation(cards[targets.indexOf(target2)])}\uFF09`;
        const result3 = await target2.chooseButton([prompt, [get.inpileVCardList((i) => !i[3]), "vcard"]], true).set("ai", (button) => {
          const { player: player3, chosenCard: card2 } = get.event();
          if (Math.random() > 0.5 && button.link[2] == card2.name) {
            return 24;
          }
          return player3.countCards("h", button.link[2]);
        }).set("chosenCard", cards[targets.indexOf(target2)]).forResult();
        if ((result3 == null ? void 0 : result3.bool) && ((_b = result3.links) == null ? void 0 : _b.length)) {
          names.push(result3.links[0][2]);
          target2.chat(get.translation(result3.links[0][2]));
          game.log(target2, "\u58F0\u660E\u4E86", `#y${get.translation(result3.links[0][2])}`);
        }
      }
      const result2 = await player2.chooseTarget(
        "\u5BB4\u620F\uFF1A\u5C55\u793A\u5E76\u83B7\u5F97\u4E00\u540D\u89D2\u8272\u88AB\u4F60\u9009\u62E9\u7684\u724C",
        (card2, player3, target2) => {
          return get.event().targetx.includes(target2);
        },
        true
      ).set("targetx", targets).set("ai", (target2) => Math.random()).forResult();
      if (result2 == null ? void 0 : result2.bool) {
        const target2 = result2.targets[0], index = targets.indexOf(target2), card2 = cards[index], name = names[index];
        await target2.showCards([card2]);
        await target2.give(card2, player2, true);
        if (name != card2.name) {
          await player2.gain(
            cards.filter((cardx) => cardx != card2),
            "giveAuto"
          );
        }
      }
    }
  },
  gz_shiren: {
    audio: "shiren",
    trigger: {
      global: "damageEnd"
    },
    filter(event2, player2) {
      return event2.player != player2 && event2.player.isUnseen() && event2.player.isIn() && player2.countCards("he") > 1;
    },
    usable: 1,
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseCardTarget({
        filterCard: true,
        prompt: get.prompt2(event2.skill, trigger2.player),
        position: "he",
        selectCard: 2,
        filterTarget(card2, player3, target2) {
          return target2 == get.event().targetx;
        },
        targetx: trigger2.player,
        selectTarget: -1,
        ai1(card2) {
          const { player: player3, targetx: target2 } = get.event();
          if (get.attitude(player3, target2) <= 0) {
            return 0;
          }
          return 8 - get.value(card2);
        },
        ai2() {
          return 1;
        }
      }).setHiddenSkill(event2.skill).forResult();
    },
    preHidden: true,
    async content(event2, trigger2, player2) {
      await player2.give(event2.cards, event2.targets[0]);
      await player2.draw(2);
    }
  },
  gz_chengxi: {
    audio: 2,
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    preHidden: true,
    filter(event2, player2) {
      const card2 = new lib.element.VCard({ name: "yiyi", isCard: true });
      return game.hasPlayer((current) => current.hasUseTarget(card2));
    },
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseTarget(get.prompt2(event2.skill), (cardx, player3, target2) => {
        const card2 = new lib.element.VCard({ name: "yiyi", isCard: true });
        return target2.hasUseTarget(card2);
      }).set("ai", (target2) => {
        const card2 = new lib.element.VCard({ name: "yiyi", isCard: true });
        return -get.attitude(get.player(), target2) * target2.getUseValue(card2);
      }).setHiddenSkill(event2.skill).forResult();
    },
    async content(event2, trigger2, player2) {
      var _a;
      const card2 = new lib.element.VCard({ name: "yiyi", isCard: true }), target2 = event2.targets[0];
      game.addGlobalSkill("gz_chengxi_ai");
      const result2 = await target2.chooseUseTarget(card2, true).forResult();
      game.removeGlobalSkill("gz_chengxi_ai");
      if (((_a = result2 == null ? void 0 : result2.targets) == null ? void 0 : _a.length) && game.hasPlayer2((current) => {
        return current.hasHistory("lose", (evt) => {
          var _a2;
          return evt.getParent(6) == event2 && ((_a2 = evt.cards2) == null ? void 0 : _a2.some((card3) => get.type(card3) != "basic"));
        });
      })) {
        target2.line(result2.targets, "green");
        for (const targetx of result2.targets) {
          await targetx.damage(target2);
        }
      }
    },
    subSkill: {
      ai: {
        mod: {
          aiValue(player2, card2, num) {
            if (get.type(card2) != "basic" || (card2 == null ? void 0 : card2.name) == "tao") {
              return;
            }
            return 0.2;
          },
          aiUseful(player2, card2, num) {
            if (get.type(card2) != "basic" || (card2 == null ? void 0 : card2.name) == "tao") {
              return;
            }
            return 0.2;
          }
        },
        locked: false
      }
    }
  },
  gz_jiantong: {
    audio: 2,
    trigger: {
      player: "damageEnd"
    },
    preHidden: true,
    filter(event2, player2) {
      return game.hasPlayer((current) => current.countCards("h"));
    },
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseTarget(get.prompt2(event2.skill), (card2, player3, target2) => {
        return target2.countCards("h");
      }).set("ai", (target2) => {
        return -get.attitude(get.player(), target2) * target2.countCards("h");
      }).setHiddenSkill(event2.skill).forResult();
    },
    async content(event2, trigger2, player2) {
      const target2 = event2.targets[0];
      if (player2.countCards("e")) {
        const result2 = await player2.chooseButton(["\u76D1\u7EDF\uFF1A\u662F\u5426\u7528\u88C5\u5907\u533A\u4E00\u5F20\u724C\u4EA4\u6362\u81F3\u591A\u4E24\u5F20\u724C\uFF1F", `${get.translation(player2)}\u7684\u88C5\u5907\u533A`, player2.getCards("e"), `${get.translation(target2)}\u7684\u624B\u724C`, target2.getCards("h")], [2, 3]).set("filterButton", (button) => {
          const cards = get.player().getCards("e");
          if (ui.selected.buttons.length) {
            return !cards.includes(button.link);
          }
          return cards.includes(button.link);
        }).set("complexSelect", true).set("ai", (button) => {
          if (ui.selected.buttons.length) {
            return 6 - get.buttonValue(button);
          }
          return get.buttonValue(button);
        }).forResult();
        if (result2 == null ? void 0 : result2.bool) {
          const cards1 = result2.links.slice(0, 1), cards2 = result2.links.slice(1);
          await player2.swapHandcards(target2, cards1, cards2);
        }
      } else {
        await player2.viewHandcards(target2);
      }
    }
  },
  gz_chujue: {
    audio: "dcbeini",
    trigger: {
      player: "useCard"
    },
    filter(event2, player2) {
      var _a;
      return (_a = event2.targets) == null ? void 0 : _a.some((target2) => {
        return game.hasPlayer2((current) => current.isDead() && current.isFriendOf(target2));
      });
    },
    forced: true,
    async content(event2, trigger2, player2) {
      const targets = [];
      trigger2.targets.filter((target2) => {
        if (game.hasPlayer2((current) => current.isDead() && current.isFriendOf(target2))) {
          targets.addArray(game.filterPlayer((current) => current.isFriendOf(target2)));
        }
      });
      trigger2.directHit.addArray(targets);
    },
    mod: {
      cardUsableTarget(card2, player2, target2) {
        if (game.hasPlayer2((current) => current.isDead() && current.isFriendOf(target2))) {
          return Infinity;
        }
      }
    }
  },
  gz_jianzhi: {
    audio: "jianhui",
    trigger: {
      source: "damageBegin4"
    },
    filter(event2, player2) {
      return event2.num >= event2.player.hp && player2.countDiscardableCards(player2, "h");
    },
    check(event2, player2) {
      return player2.countCards("h") <= 2;
    },
    preHidden: true,
    async content(event2, trigger2, player2) {
      const cards = player2.getDiscardableCards(player2, "h");
      if (cards.length) {
        await player2.discard(cards);
      }
      player2.addTempSkill("gz_jianzhi_draw");
      player2.addMark("gz_jianzhi_draw", 1, false);
    },
    subSkill: {
      draw: {
        onremove: true,
        charlotte: true,
        forceDie: true,
        trigger: {
          global: "drawBegin"
        },
        forced: true,
        direct: true,
        filter(event2, player2) {
          var _a;
          return ((_a = event2.getParent()) == null ? void 0 : _a.name) == "die";
        },
        async content(event2, trigger2, player2) {
          let num = 0;
          while (num < player2.countMark(event2.name)) {
            trigger2.num *= 3;
            num++;
          }
          player2.removeSkill(event2.name);
        }
      }
    }
  },
  gz_zhefu: {
    audio: "zhefu",
    trigger: {
      player: ["useCardAfter", "respondAfter"]
    },
    filter(event2, player2) {
      return player2 != _status.currentPhase && get.type(event2.card) == "basic" && game.hasPlayer((current) => {
        const num1 = game.countPlayer((target2) => target2.identity == current.identity), num2 = game.countPlayer((target2) => target2.identity == player2.identity);
        return num1 >= num2 && current.countCards("h");
      });
    },
    preHidden: true,
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseTarget(get.prompt2(event2.skill), (card2, player3, target2) => {
        const num = game.countPlayer((current) => target2.identity == current.identity), num2 = get.event().numx;
        return num >= num2 && target2.countCards("h");
      }).set(
        "numx",
        game.countPlayer((target2) => target2.identity == player2.identity)
      ).set("ai", (target2) => {
        const player3 = get.player();
        return get.effect(target2, { name: "guohe_copy2" }, player3, player3);
      }).setHiddenSkill(event2.skill).forResult();
    },
    async content(event2, trigger2, player2) {
      await player2.discardPlayerCard(event2.targets[0], "h", "visible").set("filterButton", (button) => {
        return get.type(button.link) == "basic";
      }).forResult();
    }
  },
  gz_yidu: {
    audio: "yidu",
    trigger: { player: "useCardAfter" },
    filter(event2, player2) {
      return get.is.damageCard(event2.card) && event2.targets.some((target2) => {
        return target2.countCards("h") > 0 && !target2.hasHistory("damage", (evt) => evt.card == event2.card);
      });
    },
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseTarget(get.prompt2(event2.skill), (card2, player3, target2) => {
        return get.event().targets.includes(target2);
      }).set(
        "targets",
        trigger2.targets.filter((target2) => {
          return target2.countCards("h") > 0 && !target2.hasHistory("damage", (evt) => evt.card == trigger2.card);
        })
      ).set("ai", (target2) => {
        const player3 = get.player();
        if (target2.hasSkillTag("noh")) {
          return 0;
        }
        return -get.attitude(player3, target2);
      }).setHiddenSkill(event2.skill).forResult();
    },
    preHidden: true,
    async content(event2, trigger2, player2) {
      const {
        targets: [target2]
      } = event2;
      if (!target2.countCards("h")) {
        return;
      }
      const { cards } = await player2.choosePlayerCard(target2, "\u9057\u6BD2\uFF1A\u5C55\u793A" + get.translation(target2) + "\u7684\u81F3\u591A\u4E24\u5F20\u624B\u724C", true, "h", [1, Math.min(2, target2.countCards("h"))]).set("forceAuto", true).set("ai", (button) => {
        if (ui.selected.buttons.length) {
          return 0;
        }
        return 1 + Math.random();
      }).forResult();
      if (!(cards == null ? void 0 : cards.length)) {
        return;
      }
      await player2.showCards(cards, get.translation(player2) + "\u5BF9" + get.translation(target2) + "\u53D1\u52A8\u4E86\u3010\u9057\u6BD2\u3011");
      const color = get.color(cards[0], target2);
      if (cards.every((card2) => get.color(card2, target2) == color)) {
        await target2.modedDiscard(cards, player2);
      }
    }
  },
  gz_chengliu: {
    audio: "jsrgchengliu",
    enable: "phaseUse",
    usable: 1,
    filter(event2, player2) {
      return game.hasPlayer((current) => {
        return current.countCards("e") < player2.countCards("e");
      });
    },
    filterTarget(card2, player2, target2) {
      return target2.countCards("e") < player2.countCards("e");
    },
    async content(event2, trigger2, player2) {
      let target2 = event2.target;
      while (true) {
        await target2.damage();
        if (!target2.isIn()) {
          return;
        }
        const result2 = await player2.chooseBool(`\u662F\u5426\u4E0E${get.translation(target2)}\u4EA4\u6362\u88C5\u5907\u533A\u91CC\u7684\u724C\u5E76\u91CD\u590D\u6B64\u6D41\u7A0B\uFF1F`).set("choice", false).forResult();
        if (result2.bool) {
          await player2.swapEquip(target2);
          if (!game.hasPlayer((current) => {
            return current.countCards("e") < player2.countCards("e");
          })) {
            break;
          }
          const result22 = await player2.chooseTarget("\u4E58\u6D41\uFF1A\u5BF9\u4E00\u540D\u88C5\u5907\u533A\u724C\u6570\u5C11\u4E8E\u4F60\u7684\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3", (card2, player3, target3) => {
            return target3.countCards("e") < player3.countCards("e");
          }).forResult();
          if (result22.bool) {
            target2 = result22.targets[0];
            player2.line(target2, "green");
          } else {
            break;
          }
        } else {
          break;
        }
      }
    },
    ai: {
      order: 7,
      result: {
        target: -2
      }
    }
  },
  gz_zhuanzhan: {
    locked: true,
    mod: {
      targetInRange(card2, player2) {
        if (game.hasPlayer((current) => current.isUnseen()) && card2.name == "sha") {
          return true;
        }
      },
      playerEnabled(card2, player2, target2) {
        if (game.hasPlayer((current) => current.isUnseen()) && card2.name == "sha" && !target2.isUnseen()) {
          return false;
        }
      }
    }
  },
  gz_xunji: {
    audio: "jsrgxunji",
    trigger: {
      player: ["useCard1", "useCardAfter"]
    },
    forced: true,
    locked: false,
    filter(event2, player2, name) {
      var _a;
      if (event2.card.name != "sha") {
        return false;
      }
      if (name == "useCardAfter") {
        return ((_a = event2.targets) == null ? void 0 : _a.every((target2) => {
          return target2.hasHistory("damage", (evt) => evt.card == event2.card);
        })) && event2.addCount !== false;
      }
      let card2 = event2.card;
      let range;
      let select = get.copy(get.info(card2).selectTarget);
      if (select == void 0) {
        if (get.info(card2).filterTarget == void 0) {
          return false;
        }
        range = [1, 1];
      } else if (typeof select == "number") {
        range = [select, select];
      } else if (get.itemtype(select) == "select") {
        range = select;
      } else if (typeof select == "function") {
        range = select(card2, player2);
        if (typeof range == "number") {
          range = [range, range];
        }
      }
      player2._checkXunji = true;
      game.checkMod(card2, player2, range, "selectTarget", player2);
      delete player2._checkXunji;
      return range[1] != -1 && event2.targets.length > range[1];
    },
    async content(event2, trigger2, player2) {
      if (event2.triggername == "useCardAfter") {
        trigger2.addCount = false;
        let stat = player2.getStat().card, name = trigger2.card.name;
        if (typeof stat[name] == "number") {
          stat[name]--;
        }
      }
    },
    mod: {
      selectTarget(card2, player2, range) {
        if (card2.name != "sha" || range[1] == -1 || player2._checkXunji) {
          return;
        }
        range[1] += 2;
      }
    }
  },
  //受命于天
  gz_sanchen: {
    audio: "sanchen",
    enable: "phaseUse",
    filter(event2, player2) {
      let stat = player2.getStat("spsanchen");
      return game.hasPlayer(function(current) {
        return !stat || !stat.includes(current);
      }) && !player2.isUnseen(2);
    },
    filterTarget(card2, player2, target2) {
      let stat = player2.getStat("spsanchen");
      return !stat || !stat.includes(target2);
    },
    async content(event2, trigger2, player2) {
      var _a;
      const target2 = event2.target;
      let stat = player2.getStat();
      if (!stat.spsanchen) {
        stat.spsanchen = [];
      }
      stat.spsanchen.push(target2);
      await target2.draw(3);
      if (!target2.countCards("he")) {
        return;
      } else {
        const result2 = await target2.chooseToDiscard("he", true, 3).set("ai", (card2) => {
          let list = ui.selected.cards.map(function(i) {
            return get.type2(i);
          });
          if (!list.includes(get.type2(card2))) {
            return 7 - get.value(card2);
          }
          return -get.value(card2);
        }).forResult();
        if ((result2 == null ? void 0 : result2.bool) && ((_a = result2 == null ? void 0 : result2.cards) == null ? void 0 : _a.length)) {
          let list = [];
          for (let i of result2.cards) {
            list.add(get.type2(i));
          }
          if (list.length < result2.cards.length) {
            if (get.character(player2.name1, 3).includes("gz_sanchen")) {
              player2.hideCharacter(0);
            }
            if (get.character(player2.name2, 3).includes("gz_sanchen")) {
              player2.hideCharacter(1);
            }
          }
        }
      }
    },
    ai: {
      order: 9,
      threaten: 1.7,
      result: {
        target(player2, target2) {
          if (target2.hasSkillTag("nogain")) {
            return 0.1;
          }
          return Math.sqrt(target2.countCards("he"));
        }
      }
    }
  },
  gz_pozhu: {
    mainSkill: true,
    init(player2) {
      if (player2.checkMainSkill("gz_pozhu")) {
        player2.removeMaxHp();
      }
    },
    audio: "pozhu",
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    direct: true,
    preHidden: true,
    filter(event2, player2) {
      return player2.countCards("hes");
    },
    async content(event2, trigger2, player2) {
      var _a, _b;
      while (true) {
        const next = player2.chooseToUse();
        next.set("openskilldialog", `###${get.prompt(event2.name)}###\u662F\u5426\u5C06\u4E00\u5F20\u724C\u5F53\u4F5C\u3010\u6740\u3011\u4F7F\u7528\uFF1F`);
        next.set("norestore", true);
        next.set("_backupevent", "gz_pozhu_backup");
        next.set("custom", {
          add: {},
          replace: { window() {
          } }
        });
        next.backup("gz_pozhu_backup");
        next.set("targetRequired", true);
        next.set("complexSelect", true);
        next.set("addCount", false);
        const result2 = await next.forResult();
        if (result2.bool && ((_a = result2 == null ? void 0 : result2.targets) == null ? void 0 : _a.length) == 1) {
          const target2 = result2.targets[0];
          if (!target2.isIn() || !target2.countCards("h")) {
            break;
          }
          const result22 = await player2.choosePlayerCard(target2, "h", true).forResult();
          if (result22.bool && ((_b = result22.cards) == null ? void 0 : _b.length)) {
            await player2.showCards(result22.cards);
            const card2 = result22.cards[0];
            if (get.suit(card2, target2) == get.suit(result2.card)) {
              break;
            }
          }
        } else {
          break;
        }
      }
    },
    subSkill: {
      backup: {
        audio: "gz_pozhu",
        filterCard(card2, player2) {
          return get.itemtype(card2) === "card";
        },
        viewAs: {
          name: "sha"
        },
        position: "hes",
        ai1(card2) {
          return 8 - get.value(card2);
        }
      }
    }
  },
  gz_huaiyuan: {
    audio: "huaiyuan",
    trigger: {
      global: "phaseZhunbeiBegin"
    },
    filter(event2, player2) {
      return event2.player.isFriendOf(player2);
    },
    async cost(event2, trigger2, player2) {
      const result2 = await player2.chooseControl("\u653B\u51FB\u8303\u56F4", "\u624B\u724C\u4E0A\u9650", "\u51FA\u6740\u6B21\u6570", "cancel2").set("prompt", get.prompt(event2.skill, trigger2.player)).set("prompt2", "\u4EE4\u5176\u672C\u56DE\u5408\u4E00\u9879\u6570\u503C+1").set("ai", () => {
        return [1, 2].randomGet();
      }).forResult();
      event2.result = {
        bool: result2.index != 3,
        targets: [trigger2.player],
        cost_data: result2.index
      };
    },
    async content(event2, trigger2, player2) {
      const {
        targets: [target2],
        cost_data: index
      } = event2;
      const result2 = ["range", "limit", "useCard"][index];
      target2.addTempSkill(`${event2.name}_${result2}`);
      target2.addMark(`${event2.name}_${result2}`, 1, false);
    },
    subSkill: {
      range: {
        charlotte: true,
        onremove: true,
        marktext: "\u6000",
        intro: {
          content: "\u653B\u51FB\u8303\u56F4+#"
        },
        mod: {
          attackRange(player2, num) {
            return num + player2.countMark("gz_huaiyuan_range");
          }
        }
      },
      limit: {
        charlotte: true,
        onremove: true,
        marktext: "\u8FDC",
        intro: {
          content: "\u624B\u724C\u4E0A\u9650+#"
        },
        mod: {
          maxHandcard(player2, num) {
            return num + player2.countMark("gz_huaiyuan_limit");
          }
        }
      },
      useCard: {
        charlotte: true,
        onremove: true,
        marktext: "\u620D",
        intro: {
          content: "\u51FA\u6740\u6B21\u6570+#"
        },
        mod: {
          cardUsable(card2, player2, num) {
            if (card2.name == "sha") {
              return num + player2.countMark("gz_huaiyuan_useCard");
            }
          }
        }
      }
    }
  },
  gz_fushou: {
    audio: "dezhang",
    trigger: {
      player: "hideCharacterBegin",
      global: "showCharacterEnd"
    },
    filter(event2, player2) {
      var _a;
      const targets = (_a = get.info("gz_fushou")) == null ? void 0 : _a.logTarget(event2, player2);
      if (!(targets == null ? void 0 : targets.length)) {
        return false;
      }
      const evt = event2.getParent("showCharacter", true);
      if ((evt == null ? void 0 : evt.player) && !targets.some((target2) => target2 != evt.player)) {
        return false;
      }
      if (event2.name == "hideCharacter" && game.hasPlayer((current) => {
        return current != player2 && current.hasSkill("gz_fushou");
      })) {
        return false;
      }
      return true;
    },
    onremove(player2) {
      var _a, _b, _c;
      const filter = (_a = get.info("gz_fushou")) == null ? void 0 : _a.filterCheck;
      const targets = game.filterPlayer((current) => current.isFriendOf(player2) && filter(current).length);
      if (!game.hasPlayer((current) => {
        return current != player2 && current.hasSkill("gz_fushou");
      }) && targets.length) {
        for (let target2 of targets) {
          const skills = [];
          if (!target2.isUnseen(0)) {
            skills.addArray(
              (_b = get.character(target2.name1, 3)) == null ? void 0 : _b.filter((skill) => {
                const info = get.info(skill);
                return info == null ? void 0 : info.viceSkill;
              })
            );
          }
          if (!target2.isUnseen(1)) {
            skills.addArray(
              (_c = get.character(target2.name2, 3)) == null ? void 0 : _c.filter((skill) => {
                const info = get.info(skill);
                return info == null ? void 0 : info.mainSkill;
              })
            );
          }
          if (skills.length) {
            for (const skill of skills) {
              target2.awakenSkill(skill);
            }
            player2.line(target2, "green");
            game.log(target2, "\u5931\u53BB\u4E86", skills.map((i) => `#g\u3010${get.translation(i)}\u3011`).join(""));
          }
        }
      }
    },
    preHidden: true,
    forced: true,
    filterCheck(current, name) {
      var _a, _b;
      let skills = [];
      if (name !== void 0) {
        if (!Array.isArray(name)) {
          name = [name];
        }
        skills.addArray(
          name.reduce(
            (arr, namex) => {
              var _a2;
              return (_a2 = get.character(namex, 3)) == null ? void 0 : _a2.filter((skill) => {
                const info = get.info(skill);
                const bool = name == current.name1;
                return info == null ? void 0 : info[bool ? "viceSkill" : "mainSkill"];
              });
            },
            []
          )
        );
      } else if (get.itemtype(current) == "player") {
        if (!current.isUnseen(0)) {
          skills.addArray(
            (_a = get.character(current.name1, 3)) == null ? void 0 : _a.filter((skill) => {
              const info = get.info(skill);
              return info == null ? void 0 : info.viceSkill;
            })
          );
        }
        if (!current.isUnseen(1)) {
          skills.addArray(
            (_b = get.character(current.name2, 3)) == null ? void 0 : _b.filter((skill) => {
              const info = get.info(skill);
              return info == null ? void 0 : info.mainSkill;
            })
          );
        }
      }
      return skills;
    },
    logTarget(event2, player2) {
      var _a;
      const filter = (_a = get.info("gz_fushou")) == null ? void 0 : _a.filterCheck;
      let names = event2[event2.name == "hideCharacter" ? "toHide" : "toShow"];
      if (!Array.isArray(names)) {
        names = [names];
      }
      const skills = names.reduce((arr, name) => arr.addArray(get.character(name, 3)), []);
      if (event2.name == "showCharacter" && !skills.includes("gz_fushou")) {
        if (event2.player.isFriendOf(player2) && filter(event2.player, event2.toShow).length) {
          return [event2.player];
        }
        return [];
      }
      if (skills.includes("gz_fushou")) {
        return game.filterPlayer((current) => current.isFriendOf(player2) && filter(current).length);
      }
      return [];
    },
    async content(event2, trigger2, player2) {
      var _a, _b;
      let names = trigger2[trigger2.name == "hideCharacter" ? "toHide" : "toShow"];
      if (!Array.isArray(names)) {
        names = [names];
      }
      const skillsx = names.reduce((arr, name) => arr.addArray(get.character(name, 3)), []);
      if (trigger2.name == "showCharacter" && !skillsx.includes("gz_fushou")) {
        const skills = skillsx == null ? void 0 : skillsx.filter((skill) => {
          const info = get.info(skill);
          return info == null ? void 0 : info[trigger2.toShow == trigger2.player.name1 ? "viceSkill" : "mainSkill"];
        });
        if (skills.length) {
          for (const skill of skills) {
            trigger2.player.restoreSkill(skill);
          }
          game.log(trigger2.player, "\u62E5\u6709\u4E86", skills.map((i) => `#g\u3010${get.translation(i)}\u3011`).join(""));
        }
      } else {
        for (const target2 of event2.targets) {
          const skills = [];
          if (!target2.isUnseen(0)) {
            skills.addArray(
              (_a = get.character(target2.name1, 3)) == null ? void 0 : _a.filter((skill) => {
                const info = get.info(skill);
                return info == null ? void 0 : info.viceSkill;
              })
            );
          }
          if (!target2.isUnseen(1)) {
            skills.addArray(
              (_b = get.character(target2.name2, 3)) == null ? void 0 : _b.filter((skill) => {
                const info = get.info(skill);
                return info == null ? void 0 : info.mainSkill;
              })
            );
          }
          if (skills.length) {
            for (const skill of skills) {
              target2[trigger2.name == "hideCharacter" ? "awakenSkill" : "restoreSkill"](skill);
            }
            const str = trigger2.name == "hideCharacter" ? "\u5931\u53BB\u4E86" : "\u62E5\u6709\u4E86";
            game.log(target2, str, skills.map((i) => `#g\u3010${get.translation(i)}\u3011`).join(""));
          }
        }
      }
    },
    global: "gz_fushou_global",
    subSkill: {
      global: {
        ai: {
          alwaysViceSkill: true,
          alwaysMainSkill: true,
          skillTagFilter(player2, tag, arg) {
            if (!game.hasPlayer((current) => current.isFriendOf(player2) && current.hasSkill("gz_fushou"))) {
              return false;
            }
          }
        }
      }
    }
  },
  gz_xijue: {
    audio: "xijue",
    trigger: {
      global: "phaseJieshuBegin"
    },
    preHidden: true,
    filter(event2, player2) {
      return event2.player != player2 && player2.countCards("he") > 1 && player2.countCards("he", (card2) => {
        return get.type(card2) == "basic";
      });
    },
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseToDiscard(get.prompt("gz_xijue", trigger2.player), "\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u5BF9\u5176\u53D1\u52A8\u3010\u9A81\u679C\u3011", "he").set("ai", (card2) => {
        const player3 = get.player(), target2 = get.event().getTrigger().player;
        if (get.damageEffect(target2, player3, player3) > 2) {
          if (get.type(card2) == "basic") {
            return 4 - get.value(card2);
          }
          return 8 - get.value(card2);
        }
        return 0;
      }).set("chooseonly", true).setHiddenSkill(event2.skill).forResult();
      event2.result.targets = [trigger2.player];
    },
    async content(event2, trigger2, player2) {
      await player2.discard(event2.cards);
      const result2 = await player2.chooseToDiscard(get.prompt2("gz_xijue_xiaoguo", trigger2.player), "he", { type: "basic" }).set("logSkill", ["gz_xijue_xiaoguo", trigger2.player]).set("ai", (card2) => 9 - get.value(card2)).forResult();
      if (result2.bool) {
        let nono = get.damageEffect(trigger2.player, player2, trigger2.player) >= 0;
        const result22 = await trigger2.player.chooseToDiscard("\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C\uFF0C\u6216\u53D7\u52301\u70B9\u4F24\u5BB3", "he", { type: "equip" }).set("ai", function(card2) {
          if (_status.event.nono) {
            return 0;
          }
          if (_status.event.player.hp == 1) {
            return 10 - get.value(card2);
          }
          return 9 - get.value(card2);
        }).set("nono", nono).forResult();
        if (!(result22 == null ? void 0 : result22.bool)) {
          await trigger2.player.damage();
        }
      }
    },
    derivation: ["gz_xijue_tuxi", "gz_xijue_xiaoguo"],
    group: "gz_xijue_tuxi",
    subSkill: {
      tuxi: {
        audio: "xijue_tuxi",
        trigger: {
          player: "phaseDrawBegin2"
        },
        preHidden: true,
        filter(event2, player2) {
          return event2.num > 0 && !event2.numFixed && game.hasPlayer((target2) => {
            return target2.countCards("h") > 0 && player2 != target2;
          }) && player2.countCards("he");
        },
        async cost(event2, trigger2, player2) {
          let num = get.copy(trigger2.num);
          event2.result = await player2.chooseCardTarget({
            prompt: get.prompt(event2.skill),
            prompt2: "\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u83B7\u5F97\u81F3\u591A" + get.translation(num) + "\u540D\u89D2\u8272\u7684\u5404\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u5C11\u6478\u7B49\u91CF\u7684\u724C",
            filterCard: true,
            position: "he",
            selectTarget: [1, num],
            filterTarget(card2, player3, target2) {
              return target2.countCards("h") > 0 && player3 != target2;
            },
            ai1(card2) {
              return 5 - get.value(card2);
            },
            ai2(target2) {
              const att = get.attitude(get.player(), target2);
              if (target2.hasSkill("tuntian")) {
                return att / 10;
              }
              return 1 - att;
            }
          }).setHiddenSkill("gz_xijue").forResult();
          if (event2.result.bool) {
            player2.logSkill("gz_xijue");
          }
        },
        async content(event2, trigger2, player2) {
          await player2.discard(event2.cards);
          event2.targets.sortBySeat();
          await player2.gainMultiple(event2.targets);
          trigger2.num -= event2.targets.length;
          if (trigger2.num <= 0) {
            await game.delay();
          }
        },
        ai: {
          threaten: 1.6,
          expose: 0.2
        }
      },
      xiaoguo: {
        audio: "xijue_xiaoguo"
      }
    }
  },
  gz_lvxian: {
    mainSkill: true,
    init(player2, skill) {
      player2.checkMainSkill(skill);
    },
    trigger: {
      player: "damageEnd"
    },
    filter(event2, player2) {
      var _a;
      if (game.getGlobalHistory(
        "everything",
        (evt) => {
          return evt.name == "damage" && evt.player == player2;
        },
        event2
      ).indexOf(event2) !== 0) {
        return false;
      }
      let num = _status.globalHistory.length;
      if (num < 2) {
        return false;
      }
      num -= 2;
      let history = player2.actionHistory[num];
      while (history.isSkipped && num >= 0) {
        num--;
        history = player2.actionHistory[num];
      }
      if (history.isMe) {
        return false;
      }
      return (_a = history == null ? void 0 : history.lose) == null ? void 0 : _a.some((evt) => {
        var _a2;
        return (_a2 = evt == null ? void 0 : evt.cards2) == null ? void 0 : _a2.length;
      });
    },
    preHidden: true,
    async content(event2, trigger2, player2) {
      let num = _status.globalHistory.length - 2, history = player2.actionHistory[num];
      while (history.isSkipped && num >= 0) {
        num--;
        history = player2.actionHistory[num];
      }
      let numx = history.lose.reduce((sum, evt) => {
        return sum + (evt.cards2.length || 0);
      }, 0);
      if (numx > 0) {
        await player2.draw(numx);
      }
    }
  },
  gz_yingwei: {
    viceSkill: true,
    init(player2, skill) {
      player2.checkViceSkill(skill);
    },
    trigger: {
      player: "phaseJieshuBegin"
    },
    filter(event2, player2) {
      const num1 = player2.getHistory("gain", (evt) => {
        var _a;
        return ((_a = evt.getParent()) == null ? void 0 : _a.name) == "draw";
      }).reduce((num, evt) => {
        var _a;
        return num + ((_a = evt == null ? void 0 : evt.cards) == null ? void 0 : _a.length);
      }, 0), num2 = player2.getHistory("sourceDamage").reduce((num, evt) => {
        return num + ((evt == null ? void 0 : evt.num) || 0);
      }, 0);
      return num1 == num2 && player2.countCards("he");
    },
    preHidden: true,
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseCard(get.prompt2(event2.skill), [1, 2], "he").set("filterCard", (card2, player3) => {
        return lib.filter.cardRecastable(card2, player3);
      }).set("ai", (card2) => {
        return 5 - get.value(card2);
      }).setHiddenSkill(event2.skill).forResult();
    },
    async content(event2, trigger2, player2) {
      await player2.recast(event2.cards);
    }
  },
  gz_jiaping: {
    audio: 2,
    unique: true,
    forceunique: true,
    derivation: ["bahuangsishiling", "gz_shunfu", "luanwu", "jianglue", "yongjin", "gz_fengying"],
    lordSkill: true,
    global: ["bahuangsishiling", "gz_jiaping_use"],
    init(player2) {
      player2.markSkill("bahuangsishiling");
    },
    subSkill: {
      use: {
        audio: "gz_jiaping",
        enable: "phaseUse",
        filter(event2, player2) {
          const target2 = game.findPlayer((current) => {
            return current.hasSkill("gz_jiaping");
          });
          if (target2 && target2.hasSkill("gz_jiaping_round")) {
            return false;
          }
          let list = ["gz_shunfu", "luanwu", "jianglue", "yongjin", "gz_fengying"].filter((i) => {
            var _a;
            if ((_a = _status.jiapingUsed) == null ? void 0 : _a.includes(i)) {
              return false;
            }
            const info = get.info(i);
            if (info == null ? void 0 : info.filter) {
              return info.filter(event2, player2);
            }
            return true;
          });
          return event2.jiapingCanUse && player2.identity == "jin" && list.length;
        },
        onChooseToUse(event2) {
          var _a;
          if (game.online) {
            return;
          }
          const player2 = event2.player, history = _status.globalHistory;
          for (let i = history.length - 1; i >= 0; i--) {
            const evts = (_a = history[i]) == null ? void 0 : _a.everything;
            if (evts.some((evt) => evt.name == "showCharacter" && evt.player == player2)) {
              event2.set("jiapingCanUse", true);
            }
            if (history[i].isRound) {
              break;
            }
          }
        },
        chooseButton: {
          dialog(event2, player2) {
            let list = [
              ["gz_shunfu", "gz_new_jin_simayi"],
              ["luanwu", "gz_jiaxu"],
              ["jianglue", "gz_wangping"],
              ["yongjin", "gz_lingtong"],
              ["gz_fengying", "gz_cuimao"]
            ].filter((i) => {
              return !_status.jiapingUsed || !_status.jiapingUsed.includes(i[0]);
            });
            return ui.create.dialog("\u5609\u5E73", [list, "skill"]);
          },
          check(button) {
            var _a, _b, _c;
            const info = get.info(button.link);
            return ((_c = (_b = (_a = info == null ? void 0 : info.ai) == null ? void 0 : _a.result) == null ? void 0 : _b.player) == null ? void 0 : _c.call(_b, get.player())) || 0;
          },
          filter(button) {
            const info = get.info(button.link);
            if (info == null ? void 0 : info.filter) {
              return info.filter(get.event().getParent(), get.player());
            }
            return true;
          },
          backup(links, player2) {
            const info = get.copy(get.info(links[0]));
            game.broadcastAll(
              (skill, name, info2) => {
                var _a, _b;
                lib.translate[skill] = get.translation(name);
                (_b = (_a = _status).jiapingUsed) != null ? _b : _a.jiapingUsed = [];
                info2.preName = name;
                info2.precontent = async (event2, trigger2, player3) => {
                  player3.logSkill("bahuangsishiling");
                  const skill2 = get.info("gz_jiaping_use_backup").preName;
                  game.broadcastAll(
                    (list) => {
                      _status.jiapingUsed = list;
                    },
                    _status.jiapingUsed.concat([skill2])
                  );
                  const target2 = game.findPlayer((current) => {
                    return current.hasSkill("gz_jiaping");
                  });
                  if (target2) {
                    target2.addTempSkill("gz_jiaping_round", { global: ["roundStart", "roundEnd"] });
                  }
                  if (player3.hasViceCharacter()) {
                    await player3.removeCharacter(1);
                  }
                };
              },
              "gz_jiaping_use_backup",
              links[0],
              info
            );
            return info;
          },
          prompt(links, player2) {
            return get.prompt2(links[0]);
          }
        },
        ai: {
          order: 8,
          result: {
            player: 1
          }
        }
      },
      round: {
        charlotte: true
      }
    }
  },
  bahuangsishiling: {
    audio: 2,
    nopop: true,
    unique: true,
    forceunique: true,
    mark: true,
    intro: {
      content() {
        var _a;
        let str = "\u6BCF\u8F6E\u5171\u8BA1\u9650\u4E00\u6B21\uFF0C\u672C\u8F6E\u660E\u7F6E\u8FC7\u6B66\u5C06\u724C\u7684\u664B\u52BF\u529B\u89D2\u8272\u53EF\u4EE5\u4E8E\u5BF9\u5E94\u65F6\u673A\u79FB\u9664\u526F\u5C06\u5E76\u53D1\u52A8\u4E00\u4E2A\u672A\u4EE5\u6B64\u6CD5\u53D1\u52A8\u8FC7\u7684\u6280\u80FD\uFF1A", skills = ["gz_shunfu", "luanwu", "jianglue", "yongjin", "gz_fengying"], groups = ["jin", "qun", "shu", "wu", "wei"];
        for (let i = 0; i < skills.length; i++) {
          let skill = skills[i], group = groups[i], border = get.groupnature(group, "raw"), name = `<span data-nature="${border}">\u3016${get.translation(skill)}\u3017</span>`;
          if ((_a = _status.jiapingUsed) == null ? void 0 : _a.includes(skill)) {
            name = `<span style="text-decoration:line-through;">${name}</span>`;
          }
          str += name;
        }
        return str;
      }
    }
  },
  gz_shunfu: {
    skillAnimation: true,
    animationColor: "thunder",
    unique: true,
    enable: "phaseUse",
    audio: "xiongzhi",
    limited: true,
    selectTarget: [1, 3],
    filterTarget(card2, player2, target2) {
      return player2 != target2 && target2.isUnseen();
    },
    multitarget: true,
    multiline: true,
    async content(event2, trigger2, player2) {
      event2.targets.sortBySeat(_status.currentPhase);
      player2.awakenSkill(event2.name);
      await game.asyncDraw(event2.targets, 2);
      for (const target2 of event2.targets) {
        await target2.chooseToUse(function(card2, player3, event3) {
          if (get.name(card2) != "sha") {
            return false;
          }
          return lib.filter.filterCard.apply(this, arguments);
        }, "\u77AC\u8986\uFF1A\u662F\u5426\u4F7F\u7528\u4E00\u5F20\u4E0D\u53EF\u88AB\u54CD\u5E94\u7684\u3010\u6740\u3011\uFF1F").set("oncard", (card2) => {
          _status.event.directHit.addArray(game.players);
        }).set("filterTarget", function(card2, player3, target3) {
          return lib.filter.targetEnabled.apply(this, arguments);
        });
      }
    },
    ai: {
      order: 1,
      result: {
        target: 1
      }
    }
  },
  gz_guikuang: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card2, player2, target2) {
      if (ui.selected.targets.length) {
        const source = ui.selected.targets[0];
        return !source.isFriendOf(target2) && source.canCompare(target2);
      }
      return target2.countCards("h");
    },
    selectTarget: 2,
    complexTarget: true,
    multitarget: true,
    async content(event2, trigger2, player2) {
      const {
        targets: [target1, target2]
      } = event2;
      const result2 = await target1.chooseToCompare(target2).forResult();
      let bool1 = target1 != result2.winner, bool2 = target2 != result2.winner;
      if (result2.player && get.color(result2.player) == "red") {
        if (bool1) {
          await target1.damage(target1);
        }
        if (bool2) {
          target1.line(target2, "green");
          await target2.damage(target1);
        }
      }
      if (result2.target && get.color(result2.target) == "red") {
        if (bool1) {
          target2.line(target1, "green");
          await target1.damage(target2);
        }
        if (bool2) {
          await target2.damage(target2);
        }
      }
    },
    ai: {
      order: 6,
      result: {
        target: -1
      }
    }
  },
  gz_shujuan: {
    audio: 2,
    derivation: "jilinqianyi",
    unique: true,
    forceunique: true,
    ai: {
      threaten: 2
    },
    trigger: {
      global: ["loseAfter", "cardsDiscardAfter", "equipAfter", "loseAsyncAfter"]
    },
    forced: true,
    filter(event2, player2) {
      var _a;
      const history = _status.globalHistory[_status.globalHistory.length - 1];
      if (event2.name == "equip" && event2.card.name == "jilinqianyi") {
        if (player2 == event2.player) {
          return false;
        }
        if (((_a = history == null ? void 0 : history.everything) == null ? void 0 : _a.filter((evt) => {
          return evt.name == "equip" && evt.card.name == "jilinqianyi" && evt.player != player2;
        }).indexOf(event2)) != 0) {
          return false;
        }
        return event2.player.getVCards("e").includes(event2.card);
      }
      let entered = false;
      game.getGlobalHistory("cardMove", function(evt) {
        var _a2;
        if (evt.name != "lose" && evt.name != "cardsDiscard") {
          return false;
        }
        if (evt.name == "lose" && evt.position != ui.discardPile) {
          return false;
        }
        if (evt == event2 || evt.getParent() == event2) {
          return false;
        }
        if ((_a2 = evt.cards) == null ? void 0 : _a2.some((card2) => card2.name == "jilinqianyi")) {
          entered = true;
        }
      });
      return !entered && event2.getd().some((card2) => card2.name == "jilinqianyi" && get.position(card2) == "d");
    },
    logTarget(event2, player2) {
      if (event2.name == "equip" && event2.card.name == "jilinqianyi" && event2.player.getVCards("e").includes(event2.card)) {
        return event2.player;
      }
      return [];
    },
    async content(event2, trigger2, player2) {
      await game.delayx();
      let cards = [];
      if (trigger2.name == "equip") {
        if (trigger2.card.name == "jilinqianyi" && trigger2.player.getVCards("e").includes(trigger2.card)) {
          cards.addArray(trigger2.player.getCards("e", { name: "jilinqianyi" }));
        }
      }
      cards.addArray(trigger2.getd().filter((card2) => card2.name == "jilinqianyi" && get.position(card2) == "d"));
      let owner = get.owner(cards[0]);
      if (owner) {
        await player2.gain(cards, "give", owner, "bySelf");
      } else {
        await player2.gain(cards, "gain2");
      }
      for (let card2 of cards) {
        if (get.position(card2) == "h") {
          await player2.equip(card2);
        }
      }
    }
  },
  gz_duanqiu: {
    audio: "jsrgfuzhen",
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    preHidden: true,
    filter(event2, player2) {
      const card2 = new lib.element.VCard({ name: "juedou", isCard: true });
      return game.hasPlayer((current) => {
        if (current.isUnseen()) {
          return false;
        }
        return player2.isEnemyOf(current) && player2.canUse(card2, current) && player2 != current;
      });
    },
    async cost(event2, trigger2, player2) {
      const result2 = await player2.chooseTarget(get.prompt2(event2.skill), (cardx, player3, target2) => {
        if (target2.isUnseen()) {
          return false;
        }
        const card2 = new lib.element.VCard({ name: "juedou", isCard: true });
        return player3.isEnemyOf(target2) && player3.canUse(card2, target2) && target2 != player3;
      }).set("ai", (target2) => {
        const card2 = new lib.element.VCard({ name: "juedou", isCard: true });
        let eff = 0, limit = player2.getHandcardLimit();
        for (let current of game.filterPlayer((i) => target2.isFriendOf(i))) {
          if (player2.canUse(card2, current)) {
            limit++;
            eff += get.effect(current, card2, player2, player2);
          }
        }
        if (player2.countCards("h") > limit) {
          eff -= 2 * (player2.countCards("h") - limit);
        }
        return eff;
      }).setHiddenSkill(event2.skill).forResult();
      if (result2.bool) {
        event2.result = {
          bool: true,
          targets: game.filterPlayer((i) => result2.targets[0].isFriendOf(i) && i != player2)
        };
      }
    },
    async content(event2, trigger2, player2) {
      const card2 = new lib.element.VCard({ name: "juedou", isCard: true }), targets = event2.targets.filter((target2) => player2.canUse(card2, target2));
      await player2.useCard(card2, targets);
      if (!player2.isIn()) {
        return;
      }
      let num = 0;
      game.filterPlayer((current) => {
        current.checkHistory("respond", (evt) => {
          if (evt.getParent(4) == event2) {
            num++;
          }
        });
      });
      player2.addTempSkill("gz_duanqiu_count");
      if (num > 0) {
        player2.addMark("gz_duanqiu_count", num, 0);
      }
    },
    global: "gz_duanqiu_zhixi",
    subSkill: {
      count: {
        charlotte: true,
        init(player2, skill) {
          player2.storage[skill] = 0;
        },
        onremove: true,
        mark: true,
        intro: {
          content: "\u672C\u56DE\u5408\u6240\u6709\u89D2\u8272\u5408\u8BA1\u8FD8\u53EF\u4F7F\u7528#\u5F20\u624B\u724C"
        },
        trigger: {
          global: "useCard"
        },
        firstDo: true,
        filter(event2, player2) {
          return event2.player.hasHistory("lose", (evt) => {
            return evt.hs.length > 0 && (evt.relatedEvent || evt.getParent()) == event2;
          });
        },
        direct: true,
        async content(event2, trigger2, player2) {
          player2.removeMark(event2.name, 1, false);
        },
        ai: {
          presha: true,
          pretao: true
        }
      },
      zhixi: {
        mod: {
          cardEnabled(card2) {
            if (get.position(card2) != "h" || !_status.currentPhase) {
              return;
            }
            const target2 = _status.currentPhase;
            if (target2.hasSkill("gz_duanqiu_count") && !target2.hasMark("gz_duanqiu_count")) {
              return false;
            }
          },
          cardSavable(card2) {
            if (get.position(card2) != "h" || !_status.currentPhase) {
              return;
            }
            const target2 = _status.currentPhase;
            if (target2.hasSkill("gz_duanqiu_count") && !target2.hasMark("gz_duanqiu_count")) {
              return false;
            }
          }
        }
      }
    }
  },
  gz_xiace: {
    audio: "dcxiace",
    enable: "chooseToUse",
    filterCard: true,
    viewAsFilter(player2) {
      if (!_status.currentPhase || !player2.countCards("hes")) {
        return false;
      }
      const target2 = _status.currentPhase, num = target2.getCardUsable("sha", true);
      if (num <= 0) {
        return false;
      }
      const event2 = get.event().getParent("phaseUse", true, true);
      if (event2) {
        return num > target2.getHistory("useCard", (evt) => {
          return evt.getParent("phaseUse") == event2 && evt.card.name == "sha" && evt.addCount !== false;
        }).length;
      }
      return true;
    },
    viewAs: {
      name: "wuxie"
    },
    async precontent(event2, trigger2, player2) {
      const target2 = _status.currentPhase;
      if (target2) {
        target2.addTempSkill("gz_xiace_limit");
        target2.addMark("gz_xiace_limit", 1, false);
      }
    },
    position: "hes",
    prompt: "\u5C06\u4E00\u5F20\u724C\u5F53\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u4F7F\u7528",
    check(card2) {
      const tri = _status.event.getTrigger();
      if (tri && tri.card && tri.card.name == "chiling") {
        return -1;
      }
      return 8 - get.value(card2);
    },
    group: "gz_xiace_change",
    subSkill: {
      change: {
        trigger: {
          player: "useCardAfter"
        },
        filter(event2, player2) {
          return event2.skill == "gz_xiace";
        },
        silent: true,
        async content(event2, _trigger, player2) {
          await player2.mayChangeVice(void 0, void 0);
          event2.skill = "gz_xiace";
          await event2.trigger("skillAfter");
        }
      },
      limit: {
        charlotte: true,
        onremove: true,
        intro: {
          markcount(storage) {
            return -(storage || 0);
          },
          content: "\u51FA\u6740\u6B21\u6570-#"
        },
        mod: {
          cardUsable(card2, player2, num) {
            if (card2.name == "sha") {
              return num - player2.countMark("gz_xiace_limit");
            }
          }
        }
      }
    }
  },
  gz_limeng: {
    audio: 2,
    trigger: {
      player: "phaseJieshuBegin"
    },
    filter(event2, player2) {
      if (!player2.countCards("he", (card2) => {
        if (_status.connectMode) {
          return true;
        }
        return get.type(card2) != "basic";
      })) {
        return false;
      }
      return game.hasPlayer((current) => {
        return game.hasPlayer((current2) => {
          var _a, _b;
          return (_b = (_a = get.info("gz_limeng")) == null ? void 0 : _a.isPerfectPair) == null ? void 0 : _b.call(_a, current, current2);
        });
      });
    },
    isPerfectPair(player2, target2) {
      let list1 = [], list2 = [];
      for (let i = 0; i < 2; i++) {
        if (!player2.isUnseen(i)) {
          list1.push(player2[`name${i + 1}`]);
        }
        if (!target2.isUnseen(1)) {
          list2.push(target2[`name${i + 1}`]);
        }
      }
      if (!list1.length || !list2.length) {
        return false;
      }
      return list1.some((name) => {
        return list2.some((name2) => {
          const tempPlayer = {
            name1: name,
            name2
          };
          return lib.element.player.perfectPair.call(tempPlayer);
        });
      });
    },
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseCardTarget({
        prompt: get.prompt2(event2.skill),
        filterCard(card2, player3) {
          return get.type(card2) != "basic" && lib.filter.cardDiscardable(card2, player3, "gz_limeng");
        },
        filterTarget(card2, player3, target2) {
          var _a;
          const filter = (_a = get.info("gz_limeng")) == null ? void 0 : _a.isPerfectPair;
          if (ui.selected.targets.length) {
            const targetx = ui.selected.targets[0];
            return filter && filter(target2, targetx);
          }
          return game.hasPlayer((current) => filter && filter(target2, current));
        },
        selectTarget() {
          var _a;
          if (ui.selected.targets.length && ((_a = ui.selected.targets[0]) == null ? void 0 : _a.perfectPair())) {
            return [1, 2];
          }
          return 2;
        },
        complexTarget: true,
        complexSelect: true,
        ai1(card2) {
          return 7 - get.value(card2);
        },
        ai2(target2) {
          var _a;
          const filter = (_a = get.info("gz_limeng")) == null ? void 0 : _a.isPerfectPair;
          if (!game.hasPlayer((current) => {
            return current != target2 && (filter == null ? void 0 : filter(target2, current));
          })) {
            return 0;
          }
          return get.damageEffect(target2, target2, player2);
        }
      }).forResult();
    },
    async content(event2, trigger2, player2) {
      const {
        cards,
        targets: [target1, target2]
      } = event2;
      await player2.discard(cards);
      if (target2) {
        if (target1.isIn() && target2.isIn()) {
          target1.line(target2, "thunder");
          await target2.damage(target1);
        }
        if (target1.isIn() && target2.isIn()) {
          target2.line(target1, "thunder");
          await target1.damage(target2);
        }
      }
    }
  },
  gz_xiejian: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget: lib.filter.notMe,
    async content(event2, trigger2, player2) {
      const target2 = event2.target;
      const { junling, targets: junlingTargets, unchosenJunling: junling2 } = await player2.chooseJunlingFor(target2).forResult();
      const choiceList = [];
      choiceList.push("\u6267\u884C\u8BE5\u519B\u4EE4");
      choiceList.push(`\u6267\u884C\u672A\u88AB${get.translation(player2)}\u9009\u62E9\u7684\u519B\u4EE4`);
      const result2 = await target2.chooseJunlingControl(player2, junling, junlingTargets).set("prompt", "\u631F\u5978").set("choiceList", choiceList).set("ai", chooseJunlingCheck).forResult();
      if (result2.index == 0) {
        await target2.carryOutJunling(player2, junling, junlingTargets);
      } else {
        let targets = [];
        if (junling2[0] == "junling1") {
          const result22 = await player2.chooseTarget("\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u505A\u4E3A\u56E0\u8BE5\u519B\u4EE4\u88AB\u6267\u884C\u800C\u53D7\u5230\u4F24\u5BB3\u7684\u89D2\u8272", true).set("ai", (other) => get.damageEffect(other, target2, player2)).forResult();
          if (result22.bool) {
            player2.line(result22.targets, "green");
            targets = result22.targets;
          }
        }
        await target2.carryOutJunling(player2, junling2[0], targets);
      }
      function chooseJunlingCheck() {
        return get.junlingEffect(player2, junling, target2, junlingTargets, target2) > 1 ? 0 : 1;
      }
    },
    ai: {
      order: 3,
      result: {
        target: -1
      }
    }
  },
  gz_yinsha: {
    audio: 2,
    enable: "chooseToUse",
    filterCard: true,
    selectCard: -1,
    position: "h",
    viewAs: {
      name: "jiedao"
    },
    filter(event2, player2) {
      return player2.countCards("h") > 0;
    },
    viewAsFilter(player2) {
      return player2.countCards("h") > 0;
    },
    prompt: "\u5C06\u6240\u6709\u624B\u724C\u5F53\u501F\u5200\u6740\u4EBA\u4F7F\u7528",
    check(card2) {
      const val = get.value(card2);
      return 5 - val;
    },
    ai: {
      result: {
        player(player2, target2) {
          if (!target2.hasSkillTag("noe") && get.attitude(player2, target2) > 0) {
            return 0;
          }
          if (player2.countCards("h") >= Math.max(3, player2.hp)) {
            return 0;
          }
          return (player2.hasSkillTag("noe") ? 0.32 : 0.15) * target2.getEquips(1).reduce((num, i) => {
            return num + get.value(i, player2);
          }, 0);
        }
      }
    },
    group: "gz_yinsha_effect",
    subSkill: {
      effect: {
        trigger: {
          global: "chooseToUseBegin"
        },
        filter(event2, player2) {
          if (event2.getParent().name !== "jiedao") {
            return false;
          }
          const evt = event2.getParent(2);
          return (evt == null ? void 0 : evt.name) === "useCard" && evt.player === player2 && evt.skill == "gz_yinsha";
        },
        async cost(event2, trigger2, player2) {
          const target2 = trigger2.player;
          if (target2.countCards("h", "sha")) {
            const backup = _status.event;
            _status.event = trigger2;
            const bool = target2.countCards("h", (card2) => {
              return trigger2.filterCard(card2, player2, trigger2) && game.hasPlayer((current) => {
                return current !== target2 && trigger2.filterTarget(card2, target2, current);
              });
            }) > 0;
            _status.event = backup;
            trigger2.set("forced", bool);
          } else if (target2.countCards("h")) {
            const card2 = get.autoViewAs({ name: "sha" }, target2.getCards("h"));
            const backup = _status.event;
            _status.event = trigger2;
            const bool = trigger2.filterCard(card2, player2, trigger2);
            const targets = game.filterPlayer((current) => {
              return current !== target2 && trigger2.filterTarget(card2, target2, current);
            });
            _status.event = backup;
            if (bool && targets.length) {
              trigger2.result = {
                bool: true,
                card: card2,
                cards: target2.getCards("h"),
                targets
              };
              trigger2.untrigger();
              trigger2.set("responded", true);
            }
          }
        }
      }
    }
  },
  gz_neiji: {
    audio: 2,
    trigger: {
      player: "phaseUseBegin"
    },
    preHidden: true,
    filter(event2, player2) {
      return game.hasPlayer((current) => {
        if (current == player2) {
          return false;
        }
        if (player2.isUnseen()) {
          return current.isUnseen();
        }
        return !current.isFriendOf(player2);
      });
    },
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseTarget(get.prompt2(event2.skill), (card2, player3, target2) => {
        if (target2 == player3) {
          return false;
        }
        if (player3.isUnseen()) {
          return target2.isUnseen();
        }
        return !target2.isFriendOf(player3);
      }).setHiddenSkill(event2.skill).set("ai", (target2) => {
        const player3 = get.player(), num = player3.countCards("h", "sha");
        if (num >= 2) {
          return get.attitude(player3, target2);
        }
        if (num == 1) {
          return -get.attitude(player3, target2);
        }
        return 0;
      }).forResult();
    },
    async content(event2, trigger2, player2) {
      const target2 = event2.targets[0];
      const next = player2.chooseCardOL([player2, target2], "\u5185\u5FCC\uFF1A\u8BF7\u9009\u62E9\u8981\u5C55\u793A\u7684\u724C", true, 2).set("ai", (card2) => {
        if (card2.name == "sha") {
          return 7 - get.value(card2);
        }
        return -get.value(card2);
      }).set("source", player2);
      next.aiCard = function(target3) {
        let hs = target3.getCards("h");
        if (hs.length > 2) {
          hs = hs.randomGets(2);
        }
        return { bool: true, cards: hs };
      };
      next._args.remove("glow_result");
      const result2 = await next.forResult();
      let cards1 = result2[0].cards, cards2 = result2[1].cards;
      await player2.showCards(cards1);
      await target2.showCards(cards2);
      player2.$throw(cards1, 1e3);
      target2.$throw(cards2, 1e3);
      let lose_list = [], num = 0, discards = [];
      if (cards1.some((card2) => card2.name == "sha")) {
        const cards = cards1.filter((card2) => card2.name == "sha");
        lose_list.push([player2, cards]);
        num += cards.length;
        discards.push(player2);
      }
      if (cards2.some((card2) => card2.name == "sha")) {
        const cards = cards2.filter((card2) => card2.name == "sha");
        lose_list.push([target2, cards]);
        num += cards.length;
        discards.push(target2);
      }
      await game.loseAsync({
        lose_list,
        discarder: player2
      }).setContent("discardMultiple");
      if (num > 1) {
        await game.asyncDraw([player2, target2], 3);
      } else {
        if (discards.length == 1) {
          const targetx = discards[0], user = [player2, target2].find((i) => i != targetx), card2 = new lib.element.VCard({ name: "juedou", isCard: true });
          if (user.canUse(card2, targetx)) {
            await user.useCard(card2, targetx, "noai");
          }
        }
      }
    }
  },
  gz_bingxin: {
    audio: "bingxin",
    enable: "chooseToUse",
    hiddenCard(player2, name) {
      if (get.type(name) == "basic" && lib.inpile.includes(name) && !player2.getStorage("gz_bingxin_count").includes(name)) {
        return true;
      }
    },
    filter(event2, player2) {
      if (event2.type == "wuxie") {
        return false;
      }
      var hs = player2.getCards("h");
      if (hs.length != Math.max(0, player2.hp)) {
        return false;
      }
      if (hs.length > 1) {
        var color = get.color(hs[0], player2);
        for (var i = 1; i < hs.length; i++) {
          if (get.color(hs[i], player2) != color) {
            return false;
          }
        }
      }
      var storage = player2.storage.gz_bingxin_count;
      for (var i of lib.inpile) {
        if (get.type(i) != "basic") {
          continue;
        }
        if (storage && storage.includes(i)) {
          continue;
        }
        var card2 = { name: i, isCard: true };
        if (event2.filterCard(card2, player2, event2)) {
          return true;
        }
        if (i == "sha") {
          for (var j of lib.inpile_nature) {
            card2.nature = j;
            if (event2.filterCard(card2, player2, event2)) {
              return true;
            }
          }
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event2, player2) {
        var list = [];
        var storage = player2.storage.gz_bingxin_count;
        for (var i of lib.inpile) {
          if (get.type(i) != "basic") {
            continue;
          }
          if (storage && storage.includes(i)) {
            continue;
          }
          var card2 = { name: i, isCard: true };
          if (event2.filterCard(card2, player2, event2)) {
            list.push(["\u57FA\u672C", "", i]);
          }
          if (i == "sha") {
            for (var j of lib.inpile_nature) {
              card2.nature = j;
              if (event2.filterCard(card2, player2, event2)) {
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
        var player2 = _status.event.player;
        if (button.link[2] == "jiu") {
          if (player2.getUseValue({ name: "jiu" }) <= 0) {
            return 0;
          }
          if (player2.countCards("h", "sha")) {
            return player2.getUseValue({ name: "jiu" });
          }
          return 0;
        }
        return player2.getUseValue({ name: button.link[2], nature: button.link[3] }) / 4;
      },
      backup(links, player2) {
        return {
          selectCard: -1,
          filterCard: () => false,
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            isCard: true
          },
          log: false,
          precontent() {
            player2.logSkill("gz_bingxin");
            player2.draw();
            var name = event.result.card.name;
            player2.addTempSkill("gz_bingxin_count");
            player2.markAuto("gz_bingxin_count", [name]);
          }
        };
      },
      prompt(links, player2) {
        var name = links[0][2];
        var nature = links[0][3];
        return "\u6478\u4E00\u5F20\u5E76\u89C6\u4E3A\u4F7F\u7528" + (get.translation(nature) || "") + get.translation(name);
      }
    },
    ai: {
      order: 10,
      respondShan: true,
      respondSha: true,
      skillTagFilter(player2, tag, arg) {
        if (arg == "respond") {
          return false;
        }
        var hs = player2.getCards("h");
        if (hs.length != Math.max(0, hs.length)) {
          return false;
        }
        if (hs.length > 1) {
          var color = get.color(hs[0], player2);
          for (var i = 1; i < hs.length; i++) {
            if (get.color(hs[i], player2) != color) {
              return false;
            }
          }
        }
        var storage = player2.storage.gz_bingxin_count;
        if (storage && storage.includes("s" + tag.slice(8))) {
          return false;
        }
      },
      result: {
        player(player2) {
          if (_status.event.dying) {
            return get.attitude(player2, _status.event.dying);
          }
          return 1;
        }
      }
    },
    subSkill: { count: { charlotte: true, onremove: true } }
  },
  fakexiongshu: {
    audio: "xiongshu",
    trigger: { global: "useCardToPlayered" },
    filter(event2, player2) {
      if (!event2.isFirstTarget) {
        return false;
      }
      if (event2.player == player2 && game.countPlayer() < 2) {
        return false;
      }
      if (event2.player != player2 && !player2.countDiscardableCards(player2, "he")) {
        return false;
      }
      return event2.card.name == "sha" || get.type(event2.card) == "trick" && get.tag(event2.card, "damage");
    },
    check(event2, player2) {
      if (event2.player == player2) {
        if (event2.targets.some((i) => i.hasSkill("gzduanchang"))) {
          return true;
        }
        return !event2.targets.some((i) => i.getHp() == 1 && !i.hasSkill("gzbuqu") && i.isEnemyOf(player2));
      }
      if (event2.targets.some((i) => i.hasSkill("gzduanchang"))) {
        return false;
      }
      return event2.targets.some((i) => i.getHp() == 1 && !i.hasSkill("gzbuqu") && i.isEnemyOf(player2));
    },
    usable: 1,
    async content(event2, trigger2, player2) {
      if (trigger2.player == player2) {
        await player2.draw();
        const { bool, targets } = await player2.chooseTarget("\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6210\u4E3A" + get.translation(trigger2.card) + "\u7684\u4F24\u5BB3\u6765\u6E90", true, lib.filter.notMe).set("ai", (target2) => {
          const player3 = get.event().player, targets2 = get.event().getTrigger().targets;
          const goon = player3.hasSkill("fakejianhui") && targets2.some((i) => i != target2 && i.isFriendOf(target2));
          return targets2.reduce((sum, i) => sum + get.damageEffect(i, target2, player3), 0) * (goon ? 3 : 1);
        }).forResult();
        if (bool) {
          const target2 = targets[0];
          player2.line(target2);
          game.log(target2, "\u6210\u4E3A\u4E86", trigger2.card, "\u7684\u4F24\u5BB3\u6765\u6E90");
          trigger2.getParent().customArgs.default.customSource = target2;
        }
      } else {
        await player2.chooseToDiscard("he", true);
        game.log(player2, "\u6210\u4E3A\u4E86", trigger2.card, "\u7684\u4F24\u5BB3\u6765\u6E90");
        trigger2.getParent().customArgs.default.customSource = player2;
      }
    }
  },
  fakejianhui: {
    audio: "jianhui",
    trigger: { global: "damageSource" },
    filter(event2, player2) {
      if (!event2.source || !event2.player || !event2.source.isIn() || !event2.player.isIn() || event2.source == event2.player) {
        return false;
      }
      return event2.source.isFriendOf(event2.player) && [event2.source, event2.player].some((target2) => target2.countCards("he"));
    },
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseTarget(
        get.prompt2("fakejianhui"),
        (card2, player3, target2) => {
          const trigger3 = get.event().getTrigger();
          if (!(trigger3.source == target2 || trigger3.player == target2)) {
            return false;
          }
          if (!ui.selected.targets.length) {
            return true;
          }
          return target2.countCards("he");
        },
        2
      ).set("targetprompt", ["\u6478\u724C", "\u62C6\u724C"]).set("ai", (target2) => {
        const player3 = get.event().player, trigger3 = get.event().getTrigger();
        const source = trigger3.source, playerx = trigger3.player;
        const min = -Math.min(get.effect(source, { name: "draw" }, player3, player3), get.effect(playerx, { name: "draw" }, player3, player3));
        const max = Math.max(get.effect(source, { name: "guohe_copy" }, player3, player3), get.effect(playerx, { name: "guohe_copy" }, player3, player3));
        if (min > max) {
          return 0;
        }
        if (!ui.selected.targets.length) {
          return -1 / Math.min(get.effect(target2, { name: "draw" }, player3, player3), -1e-3);
        }
        return get.effect(target2, { name: "guohe_copy" }, player3, player3);
      }).set("complexSelect", true).set("complexTarget", true).forResult();
    },
    popup: false,
    async content(event2, trigger2, player2) {
      player2.logSkill("fakejianhui", event2.targets, false);
      player2.line2(event2.targets);
      await event2.targets[0].draw();
      await player2.discardPlayerCard(event2.targets[1], "he", true);
    }
  },
  fakechongxin: {
    audio: "chongxin",
    enable: "phaseUse",
    viewAs: {
      name: "yiyi",
      isCard: true
    },
    usable: 1,
    filter(event2, player2) {
      const card2 = new lib.element.VCard({ name: "yiyi", isCard: true });
      return lib.filter.targetEnabled2(card2, player2, player2) && game.hasPlayer((target2) => lib.skill.fakechongxin.filterTarget(card2, player2, target2));
    },
    selectTarget: 1,
    filterTarget(card2, player2, target2) {
      if (game.checkMod(card2, player2, target2, "unchanged", "playerEnabled", player2) == false) {
        return false;
      }
      if (game.checkMod(card2, player2, target2, "unchanged", "targetEnabled", target2) == false) {
        return false;
      }
      return target2.isEnemyOf(player2);
    },
    filterCard: () => false,
    selectCard: -1,
    precontent() {
      event.result.targets.add(player);
    },
    ai: {
      order(item, player2) {
        return get.order({ name: "yiyi" }, player2) + 0.1;
      },
      result: {
        target(player2, target2) {
          const card2 = new lib.element.VCard({ name: "yiyi", isCard: true });
          const num = get.sgn(get.attitude(player2, target2));
          return num * (get.effect(player2, card2, player2, player2) - get.effect(target2, card2, player2, player2));
        }
      }
    }
  },
  fakeweirong: {
    zhuanhuanji: true,
    locked: false,
    marktext: "\u262F",
    intro: {
      content(storage) {
        if (storage) {
          return "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u6478X\u5F20\u724C\uFF0C\u7136\u540E\u5F53\u4F60\u4E8E\u672C\u8F6E\u4E0D\u56E0\u6B64\u6CD5\u5931\u53BB\u724C\u540E\uFF0C\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C\u3002\uFF08X\u4E3A\u4F60\u4E0A\u4E00\u8F6E\u4EE5\u6B64\u6CD5\u6478\u548C\u5F03\u7F6E\u7684\u724C\u6570\u4E4B\u548C\uFF0C\u4E14X\u81F3\u5C11\u4E3A1\uFF0C\u81F3\u591A\u4E3A\u4F60\u7684\u4F53\u529B\u4E0A\u9650\uFF09";
        }
        return "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6EX\u5F20\u724C\uFF0C\u7136\u540E\u5F53\u4F60\u4E8E\u672C\u8F6E\u4E0D\u56E0\u6B64\u6CD5\u5F97\u5230\u724C\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002\uFF08X\u4E3A\u4F60\u4E0A\u4E00\u8F6E\u4EE5\u6B64\u6CD5\u6478\u548C\u5F03\u7F6E\u7684\u724C\u6570\u4E4B\u548C\uFF0C\u4E14X\u81F3\u5C11\u4E3A1\uFF0C\u81F3\u591A\u4E3A\u4F60\u7684\u4F53\u529B\u4E0A\u9650\uFF09";
      }
    },
    audio: "weishu",
    enable: "phaseUse",
    filter(event2, player2) {
      if (!get.info("fakeweirong").getNum(player2)) {
        return false;
      }
      const storage = player2.storage.fakeweirong;
      return storage || player2.countCards("he", (card2) => lib.filter.cardDiscardable) >= get.info("fakeweirong").getNum(player2);
    },
    filterCard(card2, player2) {
      return !player2.storage.fakeweirong && lib.filter.cardDiscardable(card2, player2);
    },
    selectCard() {
      const player2 = get.event().player;
      return player2.storage.fakeweirong ? -1 : get.info("fakeweirong").getNum(player2);
    },
    check(card2) {
      return 7.5 - get.value(card2);
    },
    prompt() {
      const player2 = get.event().player;
      const num = get.info("fakeweirong").getNum(player2);
      if (player2.storage.fakeweirong) {
        return "\u6478" + get.cnNumber(num) + "\u5F20\u724C\uFF0C\u7136\u540E\u5F53\u4F60\u4E8E\u672C\u8F6E\u4E0D\u56E0\u6B64\u6CD5\u5931\u53BB\u724C\u540E\uFF0C\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C";
      }
      return "\u5F03\u7F6E" + get.cnNumber(num) + "\u5F20\u724C\uFF0C\u7136\u540E\u5F53\u4F60\u4E8E\u672C\u8F6E\u4E0D\u56E0\u6B64\u6CD5\u5F97\u5230\u724C\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C";
    },
    round: 1,
    async content(event2, trigger2, player2) {
      const storage = player2.storage.fakeweirong;
      player2.changeZhuanhuanji("fakeweirong");
      if (storage) {
        await player2.draw(get.info("fakeweirong").getNum(player2));
      }
      player2.addTempSkill("fakeweirong_" + (storage ? "lose" : "gain"), "roundStart");
    },
    ai: {
      order(item, player2) {
        const storage = player2.storage.fakeweirong;
        return storage ? 0.01 : 9;
      },
      result: { player: 1 }
    },
    group: "fakeweirong_mark",
    subSkill: {
      mark: {
        charlotte: true,
        trigger: { player: ["hideCharacterBegin", "showCharacterEnd"] },
        filter(event2, player2) {
          var _a;
          if (event2.name == "hideCharacter") {
            return get.character(event2.toHide, 3).includes("fakeweirong");
          }
          return (_a = event2.toShow) == null ? void 0 : _a.some((name) => {
            return get.character(name, 3).includes("fakeweirong");
          });
        },
        forced: true,
        popup: false,
        firstDo: true,
        content() {
          player[(trigger.name == "hideCharacter" ? "un" : "") + "markSkill"]("fakeweirong");
        }
      },
      gain: {
        charlotte: true,
        mark: true,
        marktext: "\u2191",
        intro: { content: "\u4E0D\u56E0\u6B64\u6CD5\u5F97\u5230\u724C\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C" },
        audio: "weishu",
        trigger: { player: "gainAfter", global: "loseAsyncAfter" },
        filter(event2, player2) {
          if (!event2.getg || !event2.getg(player2).length) {
            return false;
          }
          return event2.getParent(2).name != "fakeweirong_gain";
        },
        forced: true,
        content() {
          player.draw();
        }
      },
      lose: {
        charlotte: true,
        mark: true,
        marktext: "\u2193",
        intro: { content: "\u4E0D\u56E0\u6B64\u6CD5\u5931\u53BB\u724C\u540E\uFF0C\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C" },
        audio: "weishu",
        trigger: { player: "loseAfter", global: "loseAsyncAfter" },
        filter(event2, player2) {
          if (!player2.countCards("he")) {
            return false;
          }
          const evt = event2.getl(player2);
          if (!evt || !evt.cards2 || !evt.cards2.length) {
            return false;
          }
          return event2.getParent(3).name != "fakeweirong_lose";
        },
        forced: true,
        content() {
          player.chooseToDiscard("he", true);
        }
      }
    },
    getNum(player2) {
      let num = 0, count = false;
      const history = player2.actionHistory;
      for (let i = history.length - 1; i >= 0; i--) {
        if (history[i].isRound) {
          if (!count) {
            count = true;
            continue;
          } else {
            break;
          }
        }
        if (!count) {
          continue;
        }
        const allHistory = history[i].gain.filter((evt) => {
          return evt.getParent(2).name == "fakeweirong" || evt.getParent(2).name == "fakeweirong_gain";
        }).slice().concat(
          history[i].lose.filter((evt) => {
            return evt.getParent(2).skill == "fakeweirong" || evt.getParent(3).name == "fakeweirong_lose";
          })
        );
        for (const evt of allHistory) {
          num += evt.cards.length;
        }
      }
      return Math.max(1, Math.min(player2.maxHp, num));
    }
  },
  fakequanbian: {
    audio: "quanbian",
    trigger: { player: ["useCard", "respond"] },
    filter(event2, player2) {
      if (!Array.from(ui.cardPile.childNodes).length) {
        return false;
      }
      return player2.countCards("h") && _status.currentPhase == player2;
    },
    async cost(event2, trigger2, player2) {
      const cards = Array.from(ui.cardPile.childNodes);
      const { bool, moved } = await player2.chooseToMove(get.prompt2("fakequanbian")).set("list", [
        ["\u724C\u5806\u9876", cards.slice(0, Math.min(player2.maxHp, cards.length)), "fakequanbian_tag"],
        ["\u624B\u724C", player2.getCards("h")]
      ]).set("filterOk", (moved2) => moved2[1].filter((i) => !get.owner(i)).length == 1).set("filterMove", (from, to) => typeof to != "number").set("processAI", (list) => {
        const player3 = get.event().player, goon = player3.hasSkill("fakezhouting");
        let cards1 = list[0][1].slice(), cards2 = list[1][1].slice();
        let card1 = cards1.slice().sort((a, b) => get[goon ? "useful" : "value"](goon ? a : b) - get[goon ? "useful" : "value"](goon ? b : a))[0];
        let card2 = cards2.slice().sort((a, b) => get[goon ? "useful" : "value"](goon ? b : a) - get[goon ? "useful" : "value"](goon ? a : b))[0];
        if (get[goon ? "useful" : "value"](card1) * (goon ? -1 : 1) < get[goon ? "useful" : "value"](card2) * (goon ? -1 : 1)) {
          cards1.remove(card1);
          cards2.remove(card2);
          return [cards1.concat(card2), cards2.concat(card1)];
        }
      }).forResult();
      if (bool) {
        event2.result = {
          bool: true,
          cost_data: [moved[0].filter((i) => get.owner(i))[0], moved[1].filter((i) => !get.owner(i))[0]]
        };
      } else {
        event2.result = { bool: false };
      }
    },
    async content(event2, trigger2, player2) {
      await player2.lose(event2.cost_data[0], ui.cardPile).set("insert_index", () => {
        return ui.cardPile.childNodes[Array.from(ui.cardPile.childNodes).indexOf(get.event().card2)];
      }).set("card2", event2.cost_data[1]);
      await player2.gain(event2.cost_data[1], "gain2");
    }
  },
  fakezhouting: {
    unique: true,
    limited: true,
    audio: "xiongzhi",
    enable: "phaseUse",
    skillAnimation: true,
    animationColor: "thunder",
    async content(event2, trigger2, player2) {
      player2.awakenSkill("fakezhouting");
      let gains = [];
      const cards = Array.from(ui.cardPile.childNodes).slice(0, Math.min(player2.maxHp, Array.from(ui.cardPile.childNodes).length));
      await game.cardsGotoOrdering(cards);
      for (const card2 of cards) {
        if (player2.hasUseTarget(card2, false, false) || get.info(card2).notarget && lib.filter.cardEnabled(card2, player2)) {
          await player2.chooseUseTarget(card2, true, false, "nodistance");
        } else {
          gains.push(card2);
        }
      }
      if (gains.length) {
        await player2.gain(gains, "gain2");
      }
      if (game.getGlobalHistory("everything", (evt) => {
        return evt.name == "die" && evt.getParent(6) == event2 && evt.getParent(6).player == player2;
      }).length) {
        player2.restoreSkill("fakezhouting");
      }
    },
    ai: {
      order: 1,
      result: {
        player(player2) {
          return player2.hasUnknown() ? 0 : 1;
        }
      }
    }
  },
  fakexuanbei: {
    audio: "xuanbei",
    trigger: { player: "showCharacterEnd" },
    filter(event2, player2) {
      return game.getAllGlobalHistory(
        "everything",
        (evt) => {
          return evt.name == "showCharacter" && evt.player == player2 && evt.toShow.some((i) => get.character(i, 3).includes("fakexuanbei"));
        },
        event2
      ).indexOf(event2) == 0;
    },
    forced: true,
    locked: false,
    async content(event2, trigger2, player2) {
      await player2.draw(2);
      player2.addTempSkill("fakexuanbei_effect");
    },
    group: ["fakexuanbei_change", "fakexuanbei_give"],
    subSkill: {
      effect: {
        charlotte: true,
        mark: true,
        intro: { content: "\u4F7F\u7528\u5E94\u53D8\u724C\u65F6\u76F4\u63A5\u83B7\u5F97\u5F3A\u5316" }
      },
      give: {
        audio: "xuanbei",
        trigger: { player: "useCardAfter" },
        filter(event2, player2) {
          return (event2.card.yingbian || get.is.yingbian(event2.card)) && event2.cards.filterInD().length;
        },
        usable: 1,
        async cost(event2, trigger2, player2) {
          const cards = trigger2.cards.filterInD();
          const { bool, targets } = await player2.chooseTarget(get.prompt("fakexuanbei"), "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97" + get.translation(event2.cards), lib.filter.notMe).set("ai", (target2) => {
            let att = get.attitude(get.event().player, target2);
            if (att < 0) {
              return 0;
            }
            if (target2.hasJudge("lebu")) {
              att /= 2;
            }
            if (target2.hasSkillTag("nogain")) {
              att /= 10;
            }
            return att / (1 + get.distance(player2, target2, "absolute"));
          }).forResult();
          event2.result = { bool, targets, cards };
        },
        async content(event2, trigger2, player2) {
          await event2.targets[0].gain(event2.cards, "gain2").set("giver", player2);
        }
      },
      change: {
        audio: "xuanbei",
        trigger: { player: "die" },
        direct: true,
        forceDie: true,
        skillAnimation: true,
        animationColor: "thunder",
        async cost(event2, trigger2, player2) {
          const { bool, targets } = await player2.chooseTarget(get.prompt("fakexuanbei"), "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u53D8\u66F4\u526F\u5C06", lib.filter.notMe).set("ai", (target2) => {
            const player3 = get.event().player;
            const rank = get.guozhanRank(target2.name2, target2) <= 3;
            const att = get.attitude(player3, target2);
            if (att > 0) {
              return (4 - rank) * att;
            }
            return -(rank - 6) * att;
          }).set("forceDie", true).forResult();
          event2.result = { bool, targets };
        },
        async content(event2, trigger2, player2) {
          await event2.targets[0].changeVice();
        }
      }
    }
  },
  fakeqingleng: {
    audio: "qingleng",
    trigger: { global: "phaseEnd" },
    filter(event2, player2) {
      var target2 = event2.player;
      return target2 != player2 && target2.isIn() && !target2.isUnseen(2) && player2.countCards("he") && player2.canUse({ name: "sha", nature: "ice" }, target2, false);
    },
    direct: true,
    preHidden: true,
    async content(event2, trigger2, player2) {
      const target2 = trigger2.player;
      const { bool } = await player2.chooseToUse().set("openskilldialog", get.prompt2("fakeqingleng", target2)).set("norestore", true).set("_backupevent", "fakeqingleng_backup").set("custom", {
        add: {},
        replace: { window() {
        } }
      }).set("targetRequired", true).set("complexSelect", true).set("complexTarget", true).set("filterTarget", function(card2, player3, target3) {
        if (target3 != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
          return false;
        }
        return lib.filter.targetEnabled.apply(this, arguments);
      }).set("sourcex", target2).set("addCount", false).setHiddenSkill("fakeqingleng").backup("fakeqingleng_backup").set("logSkill", ["fakeqingleng", target2]).forResult();
      if (bool && !player2.getHistory("sourceDamage", (evt) => {
        return evt.getParent(4) == event2;
      }).length) {
        const { bool: bool2, links } = await player2.chooseButton(["\u6E05\u51B7\uFF1A\u6697\u7F6E" + get.translation(target2) + "\u7684\u4E00\u5F20\u6B66\u5C06\u724C", '<div class="text center">' + get.translation(target2) + "\u7684\u6B66\u5C06\u724C</div>", [[target2.name1, target2.name2], "character"]], true).set("filterButton", (button) => !get.is.jun(button.link)).forResult();
        if (bool2) {
          player2.line(target2);
          player2.addSkill("fakeqingleng_effect");
          if (player2.getStorage("fakeqingleng_effect").some((list) => list[0] == target2)) {
            player2.storage.fakeqingleng_effect.indexOf(player2.getStorage("fakeqingleng_effect").find((list) => list[0] == target2))[1].addArray(links);
          } else {
            player2.markAuto("fakeqingleng_effect", [[target2, links[0]]]);
          }
          target2.when(["phaseBegin", "die"]).step(async () => {
            const removes = player2.getStorage("fakeqingleng_effect").filter((list) => list[0] == target2);
            player2.unmarkAuto("fakeqingleng_effect", removes);
            if (!player2.getStorage("fakeqingleng_effect").length) {
              player2.removeSkill("fakeqingleng_effect");
            }
          });
          await target2.hideCharacter(target2.name1 == links[0] ? 0 : 1);
        }
      }
    },
    subSkill: {
      backup: {
        filterCard(card2) {
          return get.itemtype(card2) == "card";
        },
        check(card2) {
          return 7.5 - get.value(card2);
        },
        position: "he",
        popname: true,
        viewAs: { name: "sha", nature: "ice" },
        log: false
      },
      effect: {
        charlotte: true,
        onremove: true,
        intro: {
          content(storage) {
            return "\u2022" + storage.map((list) => {
              return get.translation(list[0]) + "\u660E\u7F6E" + get.translation(list[1]) + "\u540E\uFF0C\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3";
            }).join("<br>\u2022");
          }
        },
        audio: "qingleng",
        trigger: { global: "showCharacterEnd" },
        filter(event2, player2) {
          const list = player2.getStorage("fakeqingleng_effect").find((list2) => list2[0] == event2.player);
          return list && list[1].includes(event2.toShow);
        },
        forced: true,
        logTarget: "player",
        content() {
          trigger.player.damage();
        }
      }
    }
  },
  fakexijue: {
    audio: "xijue",
    trigger: { player: "showCharacterEnd" },
    filter(event2, player2) {
      return game.getAllGlobalHistory(
        "everything",
        (evt) => {
          return evt.name == "showCharacter" && evt.player == player2 && evt.toShow.some((i) => get.character(i, 3).includes("fakexijue"));
        },
        event2
      ).indexOf(event2) == 0;
    },
    forced: true,
    locked: false,
    popup: false,
    preHidden: ["xijue_tuxi", "fakexijue_xiaoguo"],
    content() {
      player.addMark("xijue", 2);
    },
    derivation: ["xijue_tuxi", "fakexijue_xiaoguo"],
    group: ["fakexijue_effect", "xijue_tuxi", "fakexijue_xiaoguo"],
    subSkill: {
      effect: {
        audio: "xijue",
        trigger: { player: ["phaseDrawBegin2", "phaseEnd"] },
        filter(event2, player2) {
          if (event2.name == "phaseDraw") {
            return !event2.numFixed;
          }
          return player2.getHistory("sourceDamage").length;
        },
        forced: true,
        popup: false,
        content() {
          if (trigger.name == "phaseDraw") {
            trigger.num = Math.min(player.countMark("xijue"), player.maxHp);
          } else {
            player.addMark("xijue", 1);
          }
        }
      },
      xiaoguo: {
        audio: "xijue_xiaoguo",
        trigger: { global: "phaseZhunbeiBegin" },
        filter(event2, player2) {
          if (!player2.hasMark("xijue")) {
            return false;
          }
          return event2.player != player2 && player2.countCards("h", (card2) => {
            if (_status.connectMode) {
              return true;
            }
            return get.type(card2) == "basic" && lib.filter.cardDiscardable(card2, player2);
          });
        },
        async cost(event2, trigger2, player2) {
          event2.result = await player2.chooseToDiscard(
            get.prompt2("fakexijue_xiaoguo", trigger2.player),
            (card2, player3) => {
              return get.type(card2) == "basic";
            },
            [1, Math.min(player2.countMark("xijue"), player2.maxHp)]
          ).set("complexSelect", true).set("ai", (card2) => {
            const player3 = get.event().player, target2 = get.event().getTrigger().player;
            const effect = get.damageEffect(target2, player3, player3);
            const cards = target2.getCards("e", (card3) => get.attitude(player3, target2) * get.value(card3, target2) < 0);
            if (effect <= 0 && !cards.length) {
              return 0;
            }
            if (ui.selected.cards.length > cards.length - (effect <= 0 ? 1 : 0)) {
              return 0;
            }
            return 1 / (get.value(card2) || 0.5);
          }).set("logSkill", ["fakexijue_xiaoguo", trigger2.player]).setHiddenSkill("fakexijue_xiaoguo").forResult();
        },
        preHidden: true,
        popup: false,
        async content(event2, trigger2, player2) {
          const num = trigger2.player.countCards("e"), num2 = event2.cards.length;
          await player2.discardPlayerCard(trigger2.player, "e", num2, true);
          if (num2 > num) {
            await trigger2.player.damage();
          }
          player2.removeMark("xijue", 1);
        }
      }
    }
  },
  fakeqimei: {
    audio: "qimei",
    trigger: { player: "phaseZhunbeiBegin" },
    direct: true,
    preHidden: true,
    content() {
      "step 0";
      player.chooseTarget(get.prompt("fakeqimei"), "\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5E76\u83B7\u5F97\u201C\u9F50\u7709\u201D\u6548\u679C", lib.filter.notMe).set("ai", (target3) => {
        var player2 = _status.event.player;
        return get.attitude(player2, target3) / (Math.abs(player2.countCards("h") + 2 - target3.countCards("h")) + 1);
      }).setHiddenSkill("fakeqimei");
      "step 1";
      if (result.bool) {
        var target2 = result.targets[0];
        player.logSkill("fakeqimei", target2);
        player.addTempSkill("fakeqimei_draw");
        player.storage.fakeqimei_draw = target2;
        game.delayx();
      }
    },
    subSkill: {
      draw: {
        audio: "qimei",
        charlotte: true,
        forced: true,
        popup: false,
        trigger: {
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "loseAfter", "addToExpansionAfter"]
        },
        filter(event2, player2) {
          var target2 = player2.storage.fakeqimei_draw;
          if (!target2 || !target2.isIn()) {
            return false;
          }
          if (player2.countCards("h") != target2.countCards("h")) {
            return false;
          }
          var hasChange = function(event3, player3) {
            var gain = 0, lose = 0;
            if (event3.getg) {
              gain = event3.getg(player3).length;
            }
            if (event3.getl) {
              lose = event3.getl(player3).hs.length;
            }
            return gain != lose;
          };
          return hasChange(event2, player2) && target2.isDamaged() || hasChange(event2, target2) && player2.isDamaged();
        },
        content() {
          "step 0";
          if (trigger.delay === false) {
            game.delayx();
          }
          "step 1";
          var target2 = player.storage.fakeqimei_draw;
          player.logSkill("fakeqimei_draw", target2);
          var drawer = [];
          var hasChange = function(event2, player2) {
            var gain = 0, lose = 0;
            if (event2.getg) {
              gain = event2.getg(player2).length;
            }
            if (event2.getl) {
              lose = event2.getl(player2).hs.length;
            }
            return gain != lose;
          };
          if (hasChange(trigger, player)) {
            drawer.push(target2);
          }
          if (hasChange(trigger, target2)) {
            drawer.push(player);
          }
          for (const i of drawer) {
            if (i.isDamaged()) {
              i.recover();
            }
          }
        },
        group: "fakeqimei_hp",
        onremove: true,
        mark: true,
        intro: { content: "\u5DF2\u548C$\u7EC4\u6210\u9F50\u7709\u7EC4\u5408" }
      },
      hp: {
        audio: "qimei",
        trigger: { global: "changeHp" },
        charlotte: true,
        forced: true,
        logTarget(event2, player2) {
          return player2.storage.fakeqimei_draw;
        },
        filter(event2, player2) {
          if (event2.changedHp == 0) {
            return false;
          }
          var target2 = player2.storage.fakeqimei_draw;
          if (!target2 || !target2.isIn()) {
            return false;
          }
          if (player2 != event2.player && target2 != event2.player) {
            return false;
          }
          return player2.hp == target2.hp;
        },
        async content(event2, trigger2, player2) {
          await game.delayx();
          await (player2 == trigger2.player ? player2.storage.fakeqimei_draw : player2).draw();
        }
      }
    }
  },
  fakebaoqie: {
    unique: true,
    audio: "baoqie",
    trigger: { player: "showCharacterEnd" },
    filter(event2, player2) {
      if (!game.hasPlayer((target2) => {
        return target2.getGainableCards(player2, "e").some((card2) => get.subtype(card2) == "equip5");
      })) {
        return false;
      }
      return game.getAllGlobalHistory(
        "everything",
        (evt) => {
          return evt.name == "showCharacter" && evt.player == player2 && evt.toShow.some((i) => get.character(i, 3).includes("fakebaoqie"));
        },
        event2
      ).indexOf(event2) == 0;
    },
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseTarget(get.prompt("fakebaoqie"), "\u83B7\u5F97\u4E00\u540D\u89D2\u8272\u88C5\u5907\u533A\u91CC\u6240\u6709\u7684\u5B9D\u7269\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u4F7F\u7528\u5176\u4E2D\u7684\u4E00\u5F20\u724C", (card2, player3, target2) => {
        return target2.getGainableCards(player3, "e").some((card3) => get.subtype(card3) == "equip5");
      }).set("ai", (target2) => {
        const player3 = get.event().player;
        return -get.sgn(get.attitude(player3, target2)) * target2.getGainableCards(player3, "e").filter((card2) => {
          return get.subtype(card2) == "equip5";
        }).reduce((sum, card2) => sum + get.value(card2, target2), 0);
      }).forResult();
    },
    async content(event2, trigger2, player2) {
      const target2 = event2.targets[0];
      let cards = target2.getGainableCards(player2, "e").filter((card2) => get.subtype(card2) == "equip5");
      await player2.gain(cards, target2, "giveAuto");
      cards = cards.filter((i) => get.owner(i) == player2 && get.position(i) == "h" && player2.hasUseTarget(i));
      if (cards.length) {
        const { bool, links } = await player2.chooseButton(["\u5B9D\u7BA7\uFF1A\u662F\u5426\u4F7F\u7528\u5176\u4E2D\u7684\u4E00\u5F20\u5B9D\u7269\u724C\uFF1F", cards]).set("ai", (button) => {
          return get.equipValue(button.link, get.event().player);
        }).forResult();
        if (bool) {
          await player2.chooseUseTarget(links[0], true);
        }
      }
    },
    ai: { mingzhi_no: true },
    group: "fakebaoqie_damage",
    subSkill: {
      damage: {
        audio: "baoqie",
        trigger: { player: "damageBegin4" },
        filter(event2, player2) {
          if (!player2.getStockSkills(true, true, true).includes("fakebaoqie")) {
            return false;
          }
          const bool = get.character(player2.name1, 3).includes("fakebaoqie") ? player2.isUnseen(0) : player2.isUnseen(1);
          if (!bool) {
            return false;
          }
          return !game.getAllGlobalHistory("everything", (evt) => {
            return evt.name == "showCharacter" && evt.player == player2 && evt.toShow.some((i) => get.character(i, 3).includes("fakebaoqie"));
          }).length;
        },
        check(event2, player2) {
          return !event2.source || get.damageEffect(player2, event2.source, player2) < 0;
        },
        prompt: "\u5B9D\u7BA7\uFF1A\u662F\u5426\u660E\u7F6E\u6B64\u6B66\u5C06\u724C\u5E76\u9632\u6B62\u6B64\u4F24\u5BB3\uFF1F",
        content() {
          trigger.cancel();
        }
      }
    }
  },
  fakeciwei: {
    audio: "ciwei",
    trigger: { global: "useCard" },
    filter(event2, player2) {
      if (event2.all_excluded || event2.player == player2 || !player2.countCards("he")) {
        return false;
      }
      return event2.player.getHistory("useCard").indexOf(event2) % 2 == 1;
    },
    async cost(event2, trigger2, player2) {
      let str = "\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u53D6\u6D88" + get.translation(trigger2.card) + "\u7684\u6240\u6709\u76EE\u6807";
      if (get.type(trigger2.card) == "equip") {
        str += "\uFF0C\u7136\u540E\u4F60\u83B7\u5F97\u6B64\u724C\u4E14\u4F60\u53EF\u4EE5\u4F7F\u7528\u4E4B";
      }
      event2.result = await player2.chooseToDiscard(get.prompt("fakeciwei", trigger2.player), str, "he").set("ai", (card2) => {
        return _status.event.goon / 1.4 - get.value(card2);
      }).set(
        "goon",
        (function() {
          if (!trigger2.targets.length) {
            return -get.attitude(player2, trigger2.player);
          }
          var num = 0;
          for (var i of trigger2.targets) {
            num -= get.effect(i, trigger2.card, trigger2.player, player2);
          }
          return num;
        })()
      ).setHiddenSkill("fakeciwei").set("logSkill", ["fakeciwei", trigger2.player]).forResult();
    },
    preHidden: true,
    popup: false,
    async content(event2, trigger2, player2) {
      trigger2.targets.length = 0;
      trigger2.all_excluded = true;
      const cards = trigger2.cards.filterInD();
      if (cards.length && get.type(trigger2.card) == "equip") {
        await player2.gain(cards, "gain2");
        for (let i of cards) {
          if (player2.getCards("h").includes(i) && player2.hasUseTarget(i)) {
            await player2.chooseUseTarget(i);
          }
        }
      }
    },
    global: "fakeciwei_ai",
    subSkill: {
      ai: {
        mod: {
          aiOrder(player2, card2, num) {
            if (!player2.getHistory("useCard").length % 2 || !game.hasPlayer((current) => {
              return current != player2 && (get.realAttitude || get.attitude)(current, player2) < 0 && current.hasSkill("fakeciwei") && current.countCards("he") > 0;
            })) {
              return;
            }
            if (!player2._fakeciwei_temp) {
              player2._fakeciwei_temp = true;
              num /= Math.max(1, player2.getUseValue(card2));
            }
            delete player2._fakeciwei_temp;
            return num;
          }
        }
      }
    }
  },
  fakehuirong: {
    unique: true,
    audio: "huirong",
    trigger: { player: "showCharacterEnd" },
    filter(event2, player2) {
      if (!game.hasPlayer((target2) => {
        return target2.countCards("h") != target2.getHp();
      })) {
        return false;
      }
      return game.getAllGlobalHistory(
        "everything",
        (evt) => {
          return evt.name == "showCharacter" && evt.player == player2 && evt.toShow.some((i) => get.character(i, 3).includes("fakehuirong"));
        },
        event2
      ).indexOf(event2) == 0;
    },
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseTarget(get.prompt("fakehuirong"), "\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u624B\u724C\u6570\u6478\u81F3/\u5F03\u7F6E\u81F3\u4E0E\u5176\u4F53\u529B\u503C\u76F8\u540C", (card2, player3, target2) => {
        return target2.countCards("h") != target2.getHp();
      }).set("ai", (target2) => {
        const att = get.attitude(get.event().player, target2);
        const num = target2.countCards("h");
        if (num > target2.hp) {
          return -att * (num - target2.getHp());
        }
        return att * Math.max(0, target2.getHp() - target2.countCards("h"));
      }).forResult();
    },
    preHidden: true,
    content() {
      const target2 = event.targets[0];
      if (target2.countCards("h") < target2.getHp()) {
        target2.drawTo(target2.getHp());
      } else {
        target2.chooseToDiscard("h", true, target2.countCards("h") - target2.getHp(), "allowChooseAll");
      }
    },
    ai: { mingzhi_no: true },
    group: "fakehuirong_damage",
    subSkill: {
      damage: {
        audio: "huirong",
        trigger: { player: "damageBegin4" },
        filter(event2, player2) {
          if (!player2.getStockSkills(true, true, true).includes("fakehuirong")) {
            return false;
          }
          const bool = get.character(player2.name1, 3).includes("fakehuirong") ? player2.isUnseen(0) : player2.isUnseen(1);
          if (!bool) {
            return false;
          }
          return !game.getAllGlobalHistory("everything", (evt) => {
            return evt.name == "showCharacter" && evt.player == player2 && evt.toShow.some((i) => get.character(i, 3).includes("fakehuirong"));
          }).length;
        },
        check(event2, player2) {
          return !event2.source || get.damageEffect(player2, event2.source, player2) < 0;
        },
        prompt: "\u6167\u5BB9\uFF1A\u662F\u5426\u660E\u7F6E\u6B64\u6B66\u5C06\u724C\u5E76\u9632\u6B62\u6B64\u4F24\u5BB3\uFF1F",
        content() {
          trigger.cancel();
        }
      }
    }
  },
  fakeyanxi: {
    audio: "yanxi",
    enable: "phaseUse",
    filter(event2, player2) {
      return game.hasPlayer((target2) => {
        return get.info("fakeyanxi").filterTarget(null, player2, target2);
      });
    },
    filterTarget(card2, player2, target2) {
      return target2 != player2 && target2.countCards("h");
    },
    usable: 1,
    async content(event2, trigger2, player2) {
      const target2 = event2.target, str = get.translation(target2);
      const { bool, links } = await player2.choosePlayerCard(target2, "\u5BB4\u620F\uFF1A\u5C55\u793A" + str + "\u7684\u4E00\u5F20\u624B\u724C", "h", true).forResult();
      if (bool) {
        let cards = get.cards(2), gains = [];
        await game.cardsGotoOrdering(cards);
        cards = links.slice().concat(cards);
        await player2.showCards(cards, get.translation(player2) + "\u53D1\u52A8\u4E86\u3010\u5BB4\u620F\u3011");
        for (const card2 of cards) {
          gains.unshift(get.color(card2));
          gains.add(get.type2(card2));
        }
        gains = gains.unique().map((i) => i == "none" ? "none2" : i);
        const { control } = await player2.chooseControl(gains).set("cards", cards).set("ai", () => {
          const player3 = get.event().player, cards2 = get.event().cards, getNum = function(cards3, control2, player4) {
            cards3 = cards3.filter((i) => get.type2(i) == control2 || get.color(i) == control2);
            return cards3.reduce((sum, card2) => sum + get.value(card2, player4), 0);
          };
          let controls = get.event().controls.slice().map((i) => i == "none2" ? "none" : i);
          controls.sort((a, b) => getNum(cards2, b, player3) - getNum(cards2, a, player3));
          return controls[0] == "none" ? "none2" : controls[0];
        }).set("dialog", ["\u83B7\u5F97\u5176\u4E2D\u4E00\u79CD\u989C\u8272\u6216\u7C7B\u522B\u7684\u6240\u6709\u724C\uFF0C\u7136\u540E" + str + "\u83B7\u5F97\u5269\u4F59\u724C", "hidden", cards]).forResult();
        if (control) {
          const choice = control == "none2" ? "none" : control;
          gains = cards.filter((i) => get.type2(i) == choice || get.color(i) == choice);
          const num = gains.length;
          cards.removeArray(gains);
          if (gains.includes(links[0])) {
            gains.removeArray(links);
            await player2.gain(links, target2, "give", "bySelf");
          }
          if (gains.length) {
            await player2.gain(gains, "gain2");
          }
          player2.addTempSkill("fakeyanxi_maxHand");
          player2.addMark("fakeyanxi_maxHand", num, false);
          cards = cards.filter((i) => !links.includes(i));
          if (cards.length) {
            await target2.gain(cards, "gain2");
          }
        }
      }
    },
    ai: {
      order: 9,
      result: {
        target(player2, target2) {
          return [-1, 1, 2][get.sgn(get.attitude(player2, target2)) + 1] / target2.countCards("h");
        }
      }
    },
    subSkill: {
      maxHand: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u624B\u724C\u4E0A\u9650+#" },
        mod: {
          maxHandcard(player2, num) {
            return num + player2.countMark("fakeyanxi_maxHand");
          }
        }
      }
    }
  },
  fakeshiren: {
    unique: true,
    audio: "shiren",
    trigger: { player: "showCharacterEnd" },
    filter(event2, player2) {
      if (!game.hasPlayer((target2) => {
        return get.info("fakeyanxi").filterTarget(null, player2, target2);
      })) {
        return false;
      }
      return game.getAllGlobalHistory(
        "everything",
        (evt) => {
          return evt.name == "showCharacter" && evt.player == player2 && evt.toShow.some((i) => get.character(i, 3).includes("fakeshiren"));
        },
        event2
      ).indexOf(event2) == 0;
    },
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseTarget(get.prompt("fakeshiren"), "\u53D1\u52A8\u4E00\u6B21\u3010\u5BB4\u620F\u3011", (card2, player3, target2) => {
        return get.info("fakeyanxi").filterTarget(null, player3, target2);
      }).set("ai", (target2) => {
        const player3 = get.event().player;
        return -get.sgn(get.attitude(player3, target2)) * get.info("fakeyanxi").ai.result.target(player3, target2);
      }).forResult();
    },
    async content(event2, trigger2, player2) {
      const target2 = event2.targets[0];
      player2.useResult({ skill: "fakeyanxi", target: target2, targets: [target2] }, event2);
    },
    ai: { mingzhi_no: true },
    group: "fakeshiren_damage",
    subSkill: {
      damage: {
        audio: "shiren",
        trigger: { player: "damageBegin4" },
        filter(event2, player2) {
          if (!player2.getStockSkills(true, true, true).includes("fakeshiren")) {
            return false;
          }
          const bool = get.character(player2.name1, 3).includes("fakeshiren") ? player2.isUnseen(0) : player2.isUnseen(1);
          if (!bool) {
            return false;
          }
          return !game.getAllGlobalHistory("everything", (evt) => {
            return evt.name == "showCharacter" && evt.player == player2 && evt.toShow.some((i) => get.character(i, 3).includes("fakeshiren"));
          }).length;
        },
        check(event2, player2) {
          return !event2.source || get.damageEffect(player2, event2.source, player2) < 0;
        },
        prompt: "\u8BC6\u4EBA\uFF1A\u662F\u5426\u660E\u7F6E\u6B64\u6B66\u5C06\u724C\u5E76\u9632\u6B62\u6B64\u4F24\u5BB3\uFF1F",
        content() {
          trigger.cancel();
        }
      }
    }
  },
  fakecanmou: {
    audio: "canmou",
    trigger: { global: "useCardToPlayer" },
    filter(event2, player2) {
      if (!event2.player.isMaxHandcard(true) || !event2.isFirstTarget || get.type(event2.card) != "trick") {
        return false;
      }
      if (event2.targets.length > 1 && !player2.getStorage("fakecanmou_used").includes("-")) {
        return true;
      }
      return get.info("fakecanmou").filter_add(event2, player2);
    },
    filter_add(event2, player2) {
      const info = get.info(event2.card);
      if (info.allowMultiple == false) {
        return false;
      }
      if (event2.targets && !info.multitarget && !player2.getStorage("fakecanmou_used").includes("+")) {
        if (game.hasPlayer((current) => {
          return !event2.targets.includes(current) && lib.filter.targetEnabled2(event2.card, event2.player, current);
        })) {
          return true;
        }
      }
      return false;
    },
    async cost(event2, trigger2, player2) {
      let str = "", goon = get.info("fakecanmou").filter_add(trigger2, player2), bool = trigger2.targets.length > 1 && !player2.getStorage("fakecanmou_used").includes("-");
      if (goon) {
        str += "\u589E\u52A0";
      }
      if (goon && bool) {
        str = "\u6216";
      }
      if (bool) {
        str += "\u51CF\u5C11";
      }
      event2.result = await player2.chooseTarget(get.prompt("fakecanmou"), (card2, player3, target2) => {
        const trigger3 = get.event().getTrigger();
        if (trigger3.targets.length > 1 && !player3.getStorage("fakecanmou_used").includes("-") && trigger3.targets.includes(target2)) {
          return true;
        }
        return !player3.getStorage("fakecanmou_used").includes("+") && !trigger3.targets.includes(target2) && lib.filter.targetEnabled2(trigger3.card, trigger3.player, target2);
      }).set("prompt2", "\u4E3A" + get.translation(trigger2.card) + str + "\u4E00\u4E2A\u76EE\u6807").set("ai", (target2) => {
        const player3 = get.event().player, trigger3 = get.event().getTrigger();
        return get.effect(target2, trigger3.card, trigger3.player, player3) * (trigger3.targets.includes(target2) ? -1 : 1);
      }).setHiddenSkill("fakecanmou").forResult();
    },
    preHidden: true,
    async content(event2, trigger2, player2) {
      const target2 = event2.targets[0], goon = trigger2.targets.includes(target2);
      player2.addTempSkill("fakecanmou_used");
      player2.markAuto("fakecanmou_used", [goon ? "-" : "+"]);
      if (goon) {
        trigger2.targets.remove(target2);
        game.log(target2, "\u88AB", player2, "\u79FB\u9664\u4E86\u76EE\u6807");
      } else {
        trigger2.targets.add(target2);
        game.log(target2, "\u6210\u4E3A\u4E86", trigger2.card, "\u7684\u76EE\u6807");
      }
    },
    subSkill: { used: { charlotte: true, onremove: true } }
  },
  fakezhuosheng: {
    hiddenCard(player2, name) {
      return player2.countCards("hs") > 1 && get.type(name) == "basic" && lib.inpile.includes(name) && !player2.getStorage("fakezhuosheng_count").includes(name);
    },
    audio: "zhuosheng",
    enable: "chooseToUse",
    filter(event2, player2) {
      if (event2.type == "wuxie") {
        return false;
      }
      if (player2.countCards("hs") < 2) {
        return false;
      }
      return get.inpileVCardList((info) => {
        const name = info[2];
        return !player2.getStorage("fakezhuosheng_count").includes(name) && get.type(name) == "basic";
      }).some((card2) => event2.filterCard({ name: card2[2], nature: card2[3] }, player2, event2));
    },
    chooseButton: {
      dialog(event2, player2) {
        var list = get.inpileVCardList((info) => {
          const name = info[2];
          return !player2.getStorage("fakezhuosheng_count").includes(name) && get.type(name) == "basic";
        }).filter((card2) => event2.filterCard({ name: card2[2], nature: card2[3] }, player2, event2));
        return ui.create.dialog("\u64E2\u5347", [list, "vcard"], "hidden");
      },
      check(button) {
        var player2 = _status.event.player;
        var evt = _status.event.getParent();
        var name = button.link[2], card2 = { name, nature: button.link[3] };
        if (name == "shan") {
          return 2;
        }
        if (evt.type == "dying") {
          if (get.attitude(player2, evt.dying) < 2) {
            return 0;
          }
          if (name == "jiu") {
            return 2.1;
          }
          return 1.9;
        }
        if (evt.type == "phase") {
          if (button.link[2] == "jiu") {
            if (player2.getUseValue({ name: "jiu" }) <= 0) {
              return 0;
            }
            var cards = player2.getCards("hs", (cardx) => get.value(cardx) < 8);
            cards.sort((a, b) => get.value(a) - get.value(b));
            if (cards.some((cardx) => get.name(cardx) == "sha" && !cards.slice(0, 2).includes(cardx))) {
              return player2.getUseValue({ name: "jiu" });
            }
            return 0;
          }
          return player2.getUseValue(card2) / 4;
        }
        return 1;
      },
      backup(links, player2) {
        return {
          audio: "zhuosheng",
          filterCard: true,
          selectCard: [2, Infinity],
          position: "hs",
          complexCard: true,
          check(card2) {
            if (ui.selected.cards.length >= 2) {
              return 0;
            }
            return 8 - get.value(card2);
          },
          popname: true,
          viewAs: {
            name: links[0][2],
            nature: links[0][3]
          },
          precontent() {
            var name = event.result.card.name;
            player2.addTempSkill("fakezhuosheng_count");
            player2.markAuto("fakezhuosheng_count", [name]);
            player2.when("yingbian").filter((evt) => evt.skill == "fakezhuosheng_backup").step(async (event2, trigger2, player3) => {
              if (trigger2.cards && trigger2.cards.length) {
                let cards = trigger2.cards.slice();
                cards = cards.filter((i) => get.is.yingbian(i));
                if (cards.length) {
                  if (!Array.isArray(trigger2.temporaryYingbian)) {
                    trigger2.temporaryYingbian = [];
                  }
                  trigger2.temporaryYingbian.add("force");
                  trigger2.temporaryYingbian.addArray(
                    Array.from(lib.yingbian.effect.keys()).filter((value) => {
                      return cards.some((card2) => get.cardtag(card2, `yingbian_${value}`));
                    })
                  );
                }
              }
            });
          }
        };
      },
      prompt(links, player2) {
        var name = links[0][2];
        var nature = links[0][3];
        return "\u5C06\u81F3\u5C11\u4E24\u5F20\u624B\u724C\u5F53\u4F5C" + (get.translation(nature) || "") + get.translation(name) + "\u4F7F\u7528";
      }
    },
    ai: {
      order(item, player2) {
        if (player2 && _status.event.type == "phase") {
          var add = false, max = 0;
          var names = lib.inpile.filter((name) => get.type(name) == "basic" && !player2.getStorage("fakezhuosheng_count").includes(name));
          if (names.includes("sha")) {
            add = true;
          }
          names = names.map((namex) => {
            return { name: namex };
          });
          if (add) {
            lib.inpile_nature.forEach((nature) => names.push({ name: "sha", nature }));
          }
          names.forEach((card2) => {
            if (player2.getUseValue(card2) > 0) {
              var temp = get.order(card2);
              if (card2.name == "jiu") {
                var cards = player2.getCards("hs", (cardx) => get.value(cardx) < 8);
                cards.sort((a, b) => get.value(a) - get.value(b));
                if (!cards.some((cardx) => get.name(cardx) == "sha" && !cards.slice(0, 2).includes(cardx))) {
                  temp = 0;
                }
              }
              if (temp > max) {
                max = temp;
              }
            }
          });
          if (max > 0) {
            max -= 1e-3;
          }
          return max;
        }
        return 0.5;
      },
      respondShan: true,
      respondSha: true,
      fireAttack: true,
      skillTagFilter(player2, tag, arg) {
        if (arg == "respond") {
          return false;
        }
        const name = tag == "respondShan" ? "shan" : "sha";
        return get.info("fakezhuosheng").hiddenCard(player2, name);
      },
      result: {
        player(player2) {
          if (_status.event.dying) {
            return get.attitude(player2, _status.event.dying);
          }
          return 1;
        }
      }
    },
    subSkill: {
      count: { charlotte: true, onremove: true },
      backup: {}
    }
  },
  fakejuhou: {
    zhenfa: "inline",
    trigger: { global: "useCardToTargeted" },
    filter(event2, player2) {
      return (event2.card.name == "sha" || get.type(event2.card) == "trick") && event2.target.inline(player2);
    },
    logTarget: "target",
    async content(event2, trigger2, player2) {
      const target2 = trigger2.target;
      const { bool, cards } = await target2.chooseCard("he", [1, Infinity], "\u662F\u5426\u5C06\u4EFB\u610F\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF1F", "allowChooseAll").set("ai", (card2) => {
        const trigger3 = get.event().getTrigger(), player3 = trigger3.target;
        if (card2.name == "baiyin" && get.position(card2) == "e" && player3.isDamaged() && get.recoverEffect(player3, player3, player3) > 0) {
          return 1;
        }
        if (["guohe", "shunshou", "zhujinqiyuan", "chuqibuyi", "huogong"].includes(trigger3.card.name) && get.effect(player3, trigger3.card, trigger3.player, player3) < 0) {
          return 1;
        }
        return 0;
      }).forResult();
      if (bool) {
        const next = target2.addToExpansion(cards, "giveAuto", target2);
        next.gaintag.add("fakejuhou");
        await next;
        target2.addSkill("fakejuhou");
        target2.when({ global: "useCardAfter" }).filter((evt) => evt == trigger2.getParent()).step(async () => {
          const cards2 = target2.getExpansions("fakejuhou");
          if (cards2.length) {
            await target2.gain(cards2, "gain2");
          }
        });
      }
    },
    intro: {
      content: "expansion",
      markcount: "expansion"
    }
  },
  gznaxiang: {
    audio: "naxiang",
    inherit: "naxiang"
  },
  fakecaiwang: {
    audio: "caiwang",
    trigger: { player: "loseAfter" },
    filter(event2, player2) {
      const evt = event2.getParent(2);
      if (evt.name != "yingbianZhuzhan") {
        return false;
      }
      const color = (get.color(evt.card) == get.color(event2.cards[0])).toString();
      if (color == "true" && !game.hasPlayer((target2) => {
        return target2 != player2 && target2.countCards("he");
      })) {
        return false;
      }
      return !player2.getStorage("fakecaiwang_used").includes(color);
    },
    async cost(event2, trigger2, player2) {
      const color = (get.color(trigger2.getParent(2).card) == get.color(trigger2.cards[0])).toString();
      if (color == "false") {
        event2.result = { bool: true };
      } else {
        event2.result = await player2.chooseTarget(get.prompt("fakecaiwang"), "\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C", (card2, player3, target2) => {
          return target2 != player3 && target2.countCards("he");
        }).set("ai", (target2) => {
          const player3 = get.event().player;
          return get.effect(target2, { name: "guohe_copy2" }, player3, player3);
        }).forResult();
      }
    },
    async content(event2, trigger2, player2) {
      const color = (get.color(trigger2.getParent(2).card) == get.color(trigger2.cards[0])).toString();
      player2.addTempSkill("fakecaiwang_used");
      player2.markAuto("fakecaiwang_used", [color]);
      if (color == "false") {
        await player2.draw();
      } else {
        await player2.discardPlayerCard(event2.targets[0], "he", true);
      }
    },
    group: "fakecaiwang_zhuzhan",
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      },
      zhuzhan: {
        trigger: { player: "yingbianZhuzhanBegin" },
        forced: true,
        locked: false,
        popup: false,
        firstDo: true,
        content() {
          trigger.setContent(get.info("fakecaiwang").yingbian);
        }
      }
    },
    yingbian() {
      "step 0";
      event._global_waiting = true;
      event.send = (player2, card2, source, targets, id2, id22, yingbianZhuzhanAI, skillState) => {
        if (skillState) {
          player2.applySkills(skillState);
        }
        var type2 = get.type2(card2), str = get.translation(source);
        if (targets && targets.length) {
          str += `\u5BF9${get.translation(targets)}`;
        }
        str += `\u4F7F\u7528\u4E86${get.translation(card2)}\uFF0C\u662F\u5426\u5F03\u7F6E\u4E00\u5F20${get.translation(type2)}\u4E3A\u5176\u52A9\u6218\uFF1F`;
        player2.chooseCard({
          filterCard: (card3, player3) => get.type2(card3) == type2 && lib.filter.cardDiscardable(card3, player3),
          prompt: str,
          position: "h",
          _global_waiting: true,
          id: id2,
          id2: id22,
          ai: typeof yingbianZhuzhanAI == "function" ? yingbianZhuzhanAI(player2, card2, source, targets) : (cardx) => {
            var info = get.info(card2);
            if (info && info.ai && info.ai.yingbian) {
              var ai2 = info.ai.yingbian(card2, source, targets, player2);
              if (!ai2) {
                return 0;
              }
              return ai2 - get.value(cardx);
            } else if (get.attitude(player2, source) <= 0) {
              return 0;
            }
            return 5 - get.value(cardx);
          }
        });
        if (!game.online) {
          return;
        }
        _status.event._resultid = id2;
        game.resume();
      };
      "step 1";
      var type = get.type2(card);
      event.list = game.filterPlayer((current2) => current2.countCards("h") && (_status.connectMode || current2.hasCard((cardx) => get.type2(cardx) == type, "h"))).sortBySeat(_status.currentPhase || player);
      event.id = get.id();
      "step 2";
      if (!event.list.length) {
        event.finish();
      } else if (_status.connectMode && (event.list[0].isOnline() || event.list[0] == game.me)) {
        event.goto(4);
      } else {
        event.send(event.current = event.list.shift(), event.card, player, trigger.targets, event.id, trigger.parent.id, trigger.yingbianZhuzhanAI);
      }
      "step 3";
      if (result.bool) {
        event.zhuzhanresult = event.current;
        event.zhuzhanresult2 = result;
        if (event.current != game.me) {
          game.delayx();
        }
        event.goto(8);
      } else {
        event.goto(2);
      }
      "step 4";
      var id = event.id, sendback = (result2, player2) => {
        if (result2 && result2.id == id && !event.zhuzhanresult && result2.bool) {
          event.zhuzhanresult = player2;
          event.zhuzhanresult2 = result2;
          game.broadcast("cancel", id);
          if (_status.event.id == id && _status.event.name == "chooseCard" && _status.paused) {
            return () => {
              event.resultOL = _status.event.resultOL;
              ui.click.cancel();
              if (ui.confirm) {
                ui.confirm.close();
              }
            };
          }
        } else if (_status.event.id == id && _status.event.name == "chooseCard" && _status.paused) {
          return () => event.resultOL = _status.event.resultOL;
        }
      }, withme = false, withol = false, list = event.list;
      for (var i = 0; i < list.length; i++) {
        var current = list[i];
        if (current.isOnline()) {
          withol = true;
          current.wait(sendback);
          current.send(event.send, current, event.card, player, trigger.targets, event.id, trigger.parent.id, trigger.yingbianZhuzhanAI, get.skillState(current));
          list.splice(i--, 1);
        } else if (current == game.me) {
          withme = true;
          event.send(current, event.card, player, trigger.targets, event.id, trigger.parent.id, trigger.yingbianZhuzhanAI);
          list.splice(i--, 1);
        }
      }
      if (!withme) {
        event.goto(6);
      }
      if (_status.connectMode && (withme || withol)) {
        game.players.forEach((value) => {
          if (value != player) {
            value.showTimer();
          }
        });
      }
      event.withol = withol;
      "step 5";
      if (!result || !result.bool || event.zhuzhanresult) {
        return;
      }
      game.broadcast("cancel", event.id);
      event.zhuzhanresult = game.me;
      event.zhuzhanresult2 = result;
      "step 6";
      if (event.withol && !event.resultOL) {
        game.pause();
      }
      "step 7";
      game.players.forEach((value) => value.hideTimer());
      "step 8";
      if (event.zhuzhanresult) {
        var target2 = event.zhuzhanresult;
        if (target2 == player && player.hasSkill("fakecaiwang")) {
          player.logSkill("fakecaiwang");
        }
        target2.line(player, "green");
        target2.modedDiscard(event.zhuzhanresult2.cards);
        if (typeof event.afterYingbianZhuzhan == "function") {
          event.afterYingbianZhuzhan(event, trigger);
        }
        var yingbianCondition = event.name.slice(8).toLowerCase(), yingbianConditionTag = `yingbian_${yingbianCondition}_tag`;
        target2.popup(yingbianConditionTag, lib.yingbian.condition.color.get(yingbianCondition));
        game.log(target2, "\u54CD\u5E94\u4E86", '<span class="bluetext">' + (target2 == player ? "\u81EA\u5DF1" : get.translation(player)) + "</span>", "\u53D1\u8D77\u7684", yingbianConditionTag);
        target2.addExpose(0.2);
        event.result = {
          bool: true
        };
      } else {
        event.result = {
          bool: false
        };
      }
    }
  },
  fakenaxiang: {
    audio: "naxiang",
    trigger: {
      source: "damageSource",
      player: "damageEnd"
    },
    filter(event2, player2) {
      if (!event2.source || !event2.player || !event2.source.isIn() || !event2.player.isIn() || !event2.source.isEnemyOf(event2.player)) {
        return false;
      }
      return !player2.getStorage("fakenaxiang").includes(get.info("fakenaxiang").logTarget(event2, player2));
    },
    logTarget(event2, player2) {
      return event2.source == player2 ? event2.player : event2.source;
    },
    forced: true,
    async content(event2, trigger2, player2) {
      const target2 = get.info("fakenaxiang").logTarget(trigger2, player2);
      const { junling, targets } = await player2.chooseJunlingFor(target2).forResult();
      const { index } = await target2.chooseJunlingControl(player2, junling, targets).set("prompt", "\u7EB3\u964D\uFF1A\u662F\u5426\u6267\u884C\u519B\u4EE4\uFF1F").forResult();
      if (index == 0) {
        await target2.carryOutJunling(player2, junling, targets);
      } else {
        if (!player2.storage.fakenaxiang) {
          player2.when(["phaseBegin", "die"]).step(async () => {
            player2.unmarkSkill("fakenaxiang");
            delete player2.storage.fakenaxiang;
          });
        }
        player2.markAuto("fakenaxiang", [target2]);
      }
    },
    onremove: true,
    marktext: '<span style="text-decoration: line-through;">\u964D</span>',
    intro: { content: "\u65E0\u6CD5\u5BF9$\u53D1\u52A8\u3010\u7EB3\u964D\u3011" },
    group: ["fakenaxiang_discard", "fakenaxiang_yingbian"],
    subSkill: {
      discard: {
        trigger: { player: "chooseCardBegin" },
        filter(event2, player2) {
          return event2.getParent().name == "yingbianZhuzhan";
        },
        forced: true,
        popup: false,
        firstDo: true,
        content() {
          trigger.filterCard = lib.filter.cardDiscardable;
        }
      },
      yingbian: {
        trigger: { player: "yingbian" },
        filter(event2, player2) {
          if (event2.card.yingbian) {
            return false;
          }
          const temporaryYingbian = event2.temporaryYingbian || [], card2 = event2.card;
          if (temporaryYingbian.includes("force") || get.cardtag(card2, "yingbian_force")) {
            return true;
          }
          return get.yingbianConditions(event2.card).length;
        },
        forced: true,
        popup: false,
        firstDo: true,
        content() {
          "step 0";
          trigger.card.yingbian = true;
          event.card = trigger.card;
          event.temporaryYingbian = trigger.temporaryYingbian || [];
          if (event.temporaryYingbian.includes("force") || get.cardtag(event.card, "yingbian_force") || trigger.forceYingbian || player.hasSkillTag("forceYingbian")) {
            player.popup("yingbian_force_tag", lib.yingbian.condition.color.get("force"));
            game.log(player, "\u89E6\u53D1\u4E86", event.card, "\u7684\u5E94\u53D8\u6761\u4EF6");
            event._result = { bool: true };
          } else {
            trigger.yingbianZhuzhanAI = (player2, card2, source, targets) => (cardx) => {
              if (get.attitude(player2, source) <= 0) {
                return 0;
              }
              var info = get.info(card2), num = 0;
              if (info && info.ai && info.ai.yingbian) {
                var ai2 = info.ai.yingbian(card2, source, targets, player2);
                if (ai2) {
                  num = ai2;
                }
              }
              return Math.max(num, 6) - get.value(cardx);
            };
            lib.yingbian.condition.complex.get("zhuzhan")(trigger);
          }
          "step 1";
          if (!result.bool) {
            return;
          }
          var yingbianEffectExecuted = false;
          lib.yingbian.effect.forEach((value, key) => {
            if (!event.temporaryYingbian.includes(key) && !get.cardtag(card, `yingbian_${key}`)) {
              return;
            }
            game.yingbianEffect(trigger, value);
            if (!yingbianEffectExecuted) {
              yingbianEffectExecuted = true;
            }
          });
          if (!yingbianEffectExecuted) {
            var defaultYingbianEffect = get.defaultYingbianEffect(card);
            if (lib.yingbian.effect.has(defaultYingbianEffect)) {
              game.yingbianEffect(trigger, lib.yingbian.effect.get(defaultYingbianEffect));
              if (!yingbianEffectExecuted) {
                yingbianEffectExecuted = true;
              }
            }
          }
          if (yingbianEffectExecuted) {
            player.addTempSkill("yingbian_changeTarget");
          }
        }
      }
    }
  },
  //杨芷
  gzwanyi: {
    audio: "wanyi",
    enable: "phaseUse",
    filter(event2, player2) {
      if (player2.getStorage("gzwanyi2").length >= 4) {
        return false;
      }
      if (_status.mode == "yingbian") {
        return player2.hasCard(function(i) {
          return get.is.yingbian(i);
        }, "hs");
      }
      return player2.hasCard(function(card2) {
        return card2.hasTag("lianheng");
      }, "hs");
    },
    chooseButton: {
      dialog(event2, player2) {
        var list = ["lianjunshengyan", "huoshaolianying", "xietianzi", "lulitongxin"];
        if (_status.mode == "yingbian") {
          list = ["zhujinqiyuan", "chuqibuyi", "shuiyanqijunx", "dongzhuxianji"];
        }
        list.removeArray(player2.getStorage("gzwanyi2"));
        return ui.create.dialog("\u5A49\u5AD5", [list, "vcard"], "hidden");
      },
      filter(button, player2) {
        return lib.filter.filterCard({ name: button.link[2] }, player2, _status.event.getParent());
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
          filterCard(card2) {
            if (_status.mode == "yingbian") {
              return get.is.yingbian(card2);
            }
            return card2.hasTag("lianheng");
          },
          check(card2) {
            return 1 / Math.max(1, get.value(card2));
          },
          position: "hs",
          onuse(links2, player2) {
            if (!player2.storage.gzwanyi2) {
              player2.storage.gzwanyi2 = [];
            }
            player2.storage.gzwanyi2.add(links2.card.name);
            player2.addTempSkill("gzwanyi2");
          }
        };
      },
      prompt(links) {
        if (_status.mode == "yingbian") {
          return "\u5C06\u4E00\u5F20\u5E94\u53D8\u724C\u5F53\u505A" + get.translation(links[0][2]) + "\u4F7F\u7528";
        }
        return "\u5C06\u4E00\u5F20\u5408\u7EB5\u724C\u5F53\u505A" + get.translation(links[0][2]) + "\u4F7F\u7528";
      }
    },
    subSkill: { backup: {} },
    ai: { order: 8, result: { player: 1 } }
  },
  gzwanyi2: { onremove: true },
  gzmaihuo: {
    audio: "maihuo",
    limited: true,
    trigger: { global: "useCardToTarget" },
    logTarget: "player",
    filter(event2, player2) {
      return event2.card.name == "sha" && event2.target.isIn() && event2.target.isFriendOf(player2);
    },
    preHidden: true,
    skillAnimation: true,
    animationColor: "thunder",
    check(event2, player2) {
      var source = event2.player, targets = event2.targets, card2 = event2.card;
      for (var target2 of targets) {
        if (target2.hasShan() || get.effect(target2, card2, source, player2) >= 0) {
          continue;
        }
        if (player2.hp <= 1 || target2.hp <= (event2.getParent().baseDamage || 1)) {
          return true;
        }
      }
      return false;
    },
    content() {
      player.awakenSkill("gzmaihuo");
      trigger.targets.length = 0;
      trigger.getParent().triggeredTargets2.length = 0;
      player.addSkill("gzmaihuo_effect");
      player.markAuto("gzmaihuo_effect", [trigger.player]);
      trigger.player.addMark("gzmaihuo_mark", 1, false);
    },
    subSkill: {
      effect: {
        audio: "maihuo",
        trigger: { global: "phaseBegin" },
        forced: true,
        charlotte: true,
        popup: false,
        filter(event2, player2) {
          return player2.getStorage("gzmaihuo_effect").includes(event2.player) && event2.player.canUse("sha", player2, false);
        },
        content() {
          "step 0";
          var target2 = trigger.player;
          player.unmarkAuto("gzmaihuo_effect", [target2]);
          target2.removeMark("gzmaihuo_mark", 1, false);
          target2.useCard({ name: "sha", isCard: true }, player, "gzmaihuo_effect", false);
          "step 1";
          if (!player.getStorage("gzmaihuo_effect").length) {
            player.removeSkill("gzmaihuo_effect");
          }
        },
        group: "gzmaihuo_remove"
      },
      remove: {
        trigger: { player: "damageBegin2" },
        forced: true,
        filter(event2, player2) {
          return event2.card && event2.card.name == "sha" && event2.getParent().skill == "gzmaihuo_effect";
        },
        content() {
          trigger.cancel();
          player.draw(2);
          if (player.checkMainSkill("gzmaihuo", false)) {
            player.removeCharacter(0);
          } else if (player.checkViceSkill("gzmaihuo", false)) {
            player.changeVice();
          }
        }
      },
      mark: {
        marktext: "\u7978",
        intro: {
          content: "mark",
          onunmark: true
        }
      }
    }
  },
  //羊徽瑜
  gzcaiyuan: {
    audio: "caiyuan",
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    preHidden: true,
    filter(event2, player2) {
      var num1 = player2.countCards("h"), num2 = num1;
      player2.getHistory("gain", function(evt) {
        num2 -= evt.cards.length;
      });
      player2.getHistory("lose", function(evt) {
        if (evt.hs) {
          num2 += evt.hs.length;
        }
      });
      return num1 >= num2;
    },
    content() {
      player.chooseDrawRecover(2, true);
    }
  },
  //左棻
  gzzhaosong: {
    audio: "zhaosong",
    enable: "phaseUse",
    preHidden: ["gzzhaosong_dying", "gzzhaosong_sha"],
    filter(event2, player2) {
      return !player2.getStorage("gzzhaosong").includes("\u6548\u679C\u2461") && game.hasPlayer((current) => lib.skill.gzzhaosong.filterTarget(null, player2, current));
    },
    filterTarget(card2, player2, target2) {
      return target2 != player2 && (target2.isUnseen(2) || target2.countCards("h") > 0);
    },
    promptfunc: () => "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u89C2\u770B\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u6240\u6709\u6697\u7F6E\u6B66\u5C06\u724C\u548C\u624B\u724C\uFF0C\u7136\u540E\u53EF\u4EE5\u83B7\u5F97\u5176\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C\u3002",
    content() {
      player.markAuto("gzzhaosong", ["\u6548\u679C\u2461"]);
      if (target.isUnseen(2)) {
        player.viewCharacter(target, 2);
      }
      if (target.countCards("hej") > 0) {
        player.gainPlayerCard(target, "hej", "visible");
      }
    },
    ai: {
      order: 11,
      result: {
        player(player2, target2) {
          return get.effect(target2, { name: "zhibi" }, player2, player2) + get.effect(target2, { name: "shunshou_copy" }, player2, player2);
        }
      }
    },
    group: ["gzzhaosong_dying", "gzzhaosong_sha"],
    subSkill: {
      dying: {
        audio: "zhaosong",
        trigger: { global: "dying" },
        logTarget: "player",
        filter(event2, player2) {
          return !player2.getStorage("gzzhaosong").includes("\u6548\u679C\u2460") && event2.player.isDying() && event2.player.hp <= 0;
        },
        prompt2: "\u4EE4\u8BE5\u89D2\u8272\u56DE\u590D\u81F32\u70B9\u4F53\u529B\u5E76\u6478\u4E00\u5F20\u724C",
        check(event2, player2) {
          return event2.player.isFriendOf(player2) && get.attitude(player2, event2.player) > 0;
        },
        content() {
          player.markAuto("gzzhaosong", ["\u6548\u679C\u2460"]);
          var target2 = trigger.player, num = 2 - target2.hp;
          if (num > 0) {
            target2.recover(num);
          }
          target2.draw();
        }
      },
      sha: {
        audio: "zhaosong",
        trigger: { global: "useCard2" },
        direct: true,
        filter(event2, player2) {
          if (event2.card.name != "sha" || player2.getStorage("gzzhaosong").includes("\u6548\u679C\u2462")) {
            return false;
          }
          return game.hasPlayer(function(current) {
            return !event2.targets.includes(current) && lib.filter.filterTarget(event2.card, event2.player, current);
          });
        },
        content() {
          "step 0";
          player.chooseTarget([1, 2], get.prompt("gzzhaosong"), "\u4E3A" + get.translation(trigger.card) + "\u589E\u52A0\u81F3\u591A\u4E24\u4E2A\u76EE\u6807", function(card2, player2, target2) {
            var event2 = _status.event.getTrigger();
            return !event2.targets.includes(target2) && lib.filter.filterTarget(event2.card, event2.player, target2);
          }).set("ai", function(target2) {
            var event2 = _status.event.getTrigger();
            return get.effect(target2, event2.card, event2.player, _status.event.player);
          }).set(
            "goon",
            game.countPlayer(function(current) {
              return !trigger.targets.includes(current) && lib.filter.filterTarget(trigger.card, trigger.player, current) && get.effect(current, trigger.card, trigger.player, player) > 0;
            }) >= Math.min(
              2,
              game.countPlayer(function(current) {
                return !trigger.targets.includes(current) && lib.filter.filterTarget(trigger.card, trigger.player, current);
              })
            )
          ).setHiddenSkill("gzzhaosong_sha");
          "step 1";
          if (result.bool) {
            if (!event.isMine() && !event.isOnline()) {
              game.delayx();
            }
          } else {
            event.finish();
          }
          "step 2";
          var targets = result.targets;
          player.markAuto("gzzhaosong", ["\u6548\u679C\u2462"]);
          player.logSkill("gzzhaosong_sha", targets);
          trigger.targets.addArray(targets);
        }
      }
    }
  },
  gzlisi: {
    audio: "lisi",
    trigger: { global: "dieAfter" },
    filter(event2, player2) {
      return event2.player.isFriendOf(player2) && player2.getStorage("gzzhaosong").length > 0;
    },
    direct: true,
    content() {
      "step 0";
      var list = player.getStorage("gzzhaosong").slice(0);
      list.push("cancel2");
      player.chooseControl(list).set("prompt", get.prompt("gzlisi")).set("prompt2", "\u6062\u590D\u3016\u8BCF\u9882\u3017\u7684\u4E00\u4E2A\u5DF2\u53D1\u52A8\u7684\u9009\u9879");
      "step 1";
      if (result.control != "cancel2") {
        player.logSkill("gzlisi");
        player.unmarkAuto("gzzhaosong", [result.control]);
      }
    }
  },
  //杨艳
  gzxuanbei: {
    audio: "xuanbei",
    trigger: { player: "showCharacterAfter" },
    filter(event2, player2) {
      return !player2.storage.gzxuanbei && event2.toShow.some((name) => {
        return get.character(name, 3).includes("gzxuanbei");
      });
    },
    forced: true,
    locked: false,
    content() {
      "step 0";
      player.storage.gzxuanbei = true;
      var cards = [];
      while (cards.length < 2) {
        var card2 = get.cardPile2(function(card3) {
          if (cards.includes(card3)) {
            return false;
          }
          return card3.hasTag("lianheng") || get.is.yingbian(card3);
        });
        if (!card2) {
          break;
        } else {
          cards.push(card2);
        }
      }
      if (cards.length) {
        player.gain(cards, "gain2");
      }
      if (cards.length < 2) {
        player.draw(2 - cards.length);
      }
      "step 1";
      player.addTempSkill("gzxuanbei_effect");
    },
    group: "gzxuanbei_change",
    subSkill: {
      effect: {
        trigger: { player: "useCard" },
        forced: true,
        popup: false,
        charlotte: true,
        filter(event2, player2) {
          return get.cardtag(event2.card, "lianheng");
        },
        content() {
          player.draw();
        },
        ai: { forceYingbian: true },
        mark: true,
        intro: { content: "\u4F7F\u7528\u5E94\u53D8\u724C\u65F6\u76F4\u63A5\u83B7\u5F97\u5F3A\u5316\uFF0C\u4F7F\u7528\u5408\u7EB5\u724C\u65F6\u6478\u4E00\u5F20\u724C\u3002" }
      },
      change: {
        audio: "xuanbei",
        trigger: { player: "die" },
        direct: true,
        forceDie: true,
        skillAnimation: true,
        animationColor: "thunder",
        content() {
          "step 0";
          player.chooseTarget(get.prompt("gzxuanbei"), "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u53D8\u66F4\u526F\u5C06", lib.filter.notMe).set("forceDie", true).set("ai", function(target3) {
            var player2 = _status.event.player;
            var rank = get.guozhanRank(target3.name2, target3) <= 3;
            var att = get.attitude(player2, target3);
            if (att > 0) {
              return (4 - rank) * att;
            }
            return -(rank - 6) * att;
          });
          "step 1";
          if (result.bool) {
            var target2 = result.targets[0];
            player.logSkill("gzxuanbei_change", target2);
            game.delayx();
            target2.changeVice();
          }
        }
      }
    }
  },
  //司马师
  gzyimie: {
    audio: "yimie",
    inherit: "yimie",
    mainSkill: true,
    init(player2) {
      if (player2.checkMainSkill("gzyimie")) {
        player2.removeMaxHp(2);
      }
    }
  },
  gztairan: {
    audio: "tairan",
    trigger: { player: "phaseUseBegin" },
    check(event2, player2) {
      return player2.isDamaged() && player2.hasCard(function(card2) {
        return 5.5 - get.value(card2);
      }, "he");
    },
    content() {
      "step 0";
      var list = [], num = 0;
      if (player.isHealthy() || !player.hasCard(function(card2) {
        return lib.filter.cardDiscardable(card2, player, "gztairan");
      }, "he")) {
        num = 1;
      }
      event.num = num;
      for (var i = num; i <= player.hp; i++) {
        list.push(i + "\u70B9");
      }
      player.chooseControl(list).set("prompt", "###\u8BF7\u5148\u5931\u53BB\u4EFB\u610F\u70B9\u4F53\u529B###\u6B64\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u5C06\u6062\u590D\u7B49\u91CF\u7684\u4F53\u529B");
      "step 1";
      var num1 = result.index + num;
      event.num1 = num1;
      if (num1 > 0) {
        player.loseHp(num1);
      }
      "step 2";
      if (player.isDamaged() && player.hasCard(function(card2) {
        return lib.filter.cardDiscardable(card2, player, "gztairan");
      }, "he")) {
        var next = player.chooseToDiscard("he", [1, player.getDamagedHp()], "\u7136\u540E\u8BF7\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C", "\u6B64\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u5C06\u6478\u7B49\u91CF\u7684\u724C\u3002", "allowChooseAll").set("ai", function(card2) {
          return 5.5 - get.value(card2);
        });
        if (event.num1 == 0) {
          next.set("forced", true);
        }
      }
      "step 3";
      var num2 = 0;
      if (result.bool) {
        num2 = result.cards.length;
      }
      var storage = [event.num1, num2];
      player.addTempSkill("gztairan_effect");
      player.storage.gztairan_effect = storage;
    },
    subSkill: {
      effect: {
        audio: "tairan",
        trigger: { player: "phaseEnd" },
        filter(event2, player2) {
          var storage = player2.storage.gztairan_effect;
          return storage && storage.length == 2 && (storage[1] > 0 || player2.isDamaged());
        },
        forced: true,
        charlotte: true,
        onremove: true,
        content() {
          var storage = player.storage.gztairan_effect;
          if (storage[0] > 0) {
            player.recover(storage[0]);
          }
          if (storage[1] > 0) {
            player.draw(storage[1]);
          }
        }
      }
    }
  },
  //杜预
  gzsanchen: {
    audio: "sanchen",
    enable: "phaseUse",
    filter(event2, player2) {
      var stat = player2.getStat("sanchen");
      return game.hasPlayer(function(current) {
        return !stat || !stat.includes(current);
      });
    },
    filterTarget(card2, player2, target2) {
      var stat = player2.getStat("sanchen");
      return !stat || !stat.includes(target2);
    },
    usable: 1,
    content() {
      "step 0";
      if (!player._fakesanchen) {
        player._fakesanchen = true;
        player.when({ global: "phaseAfter" }).step(async () => {
          delete player._fakesanchen;
          if (player.hasMark("gzsanchen")) {
            player.removeMark("gzsanchen", player.countMark("gzsanchen"), false);
          }
        });
      }
      var stat = player.getStat();
      if (!stat.sanchen) {
        stat.sanchen = [];
      }
      stat.sanchen.push(target);
      target.draw(3);
      "step 1";
      if (!target.countCards("he")) {
        event.finish();
      } else {
        target.chooseToDiscard("he", true, 3).set("ai", function(card2) {
          var list2 = ui.selected.cards.map(function(i2) {
            return get.type2(i2);
          });
          if (!list2.includes(get.type2(card2))) {
            return 7 - get.value(card2);
          }
          return -get.value(card2);
        });
      }
      "step 2";
      if (result.bool && result.cards && result.cards.length) {
        var list = [];
        for (var i of result.cards) {
          list.add(get.type2(i));
        }
        if (list.length == result.cards.length) {
          target.draw();
          player.getStat("skill").gzsanchen--;
          player.addMark("gzsanchen", 1, false);
        }
      } else {
        target.draw();
        player.getStat("skill").gzsanchen--;
        player.addMark("gzsanchen", 1, false);
      }
    },
    ai: {
      order: 9,
      threaten: 1.7,
      result: {
        target(player2, target2) {
          if (target2.hasSkillTag("nogain")) {
            return 0.1;
          }
          return Math.sqrt(target2.countCards("he"));
        }
      }
    },
    marktext: "\u9648",
    intro: {
      name2: "\u9648",
      content: "mark"
    }
  },
  gzpozhu: {
    audio: "pozhu",
    enable: "phaseUse",
    mainSkill: true,
    init(player2) {
      if (player2.checkMainSkill("gzpozhu")) {
        player2.removeMaxHp();
      }
    },
    viewAsFilter(player2) {
      return player2.countMark("gzsanchen") > 0 && player2.countCards("hs") > 0;
    },
    viewAs: { name: "chuqibuyi" },
    filterCard: true,
    position: "hs",
    check(card2) {
      return 7 - get.value(card2);
    },
    onuse(result2, player2) {
      player2.removeMark("gzsanchen", 1, false);
    }
  },
  //钟琰
  gzbolan: {
    audio: "bolan",
    global: "gzbolan_global",
    enable: "phaseUse",
    usable: 1,
    content() {
      "step 0";
      if (event.num && event.num > 0 || !_status.characterlist.length) {
        event.finish();
        return;
      }
      var character = _status.characterlist.randomGet();
      var groups, double = get.is.double(character, true);
      if (double) {
        groups = double.slice(0);
      } else {
        groups = [lib.character[character][1]];
      }
      event.groups = groups;
      event.videoId = lib.status.videoId++;
      game.broadcastAll(
        function(player2, id, character2) {
          ui.create.dialog(get.translation(player2) + "\u53D1\u52A8\u4E86\u3010\u535A\u89C8\u3011", [[character2], "character"]).videoId = id;
        },
        player,
        event.videoId,
        character
      );
      game.delay(3);
      "step 1";
      game.broadcastAll("closeDialog", event.videoId);
      var list1 = ["wei", "shu", "wu", "qun", "jin"], list2 = ["gz_qice", "tiaoxin", "gz_zhiheng", "new_chuli", "gzsanchen"];
      var skills = [];
      for (var i = 0; i < list1.length; i++) {
        if (event.groups.includes(list1[i])) {
          skills.push(list2[i]);
        }
      }
      if (!skills.length) {
        event.finish();
      } else if (skills.length == 1) {
        event._result = { control: skills[0] };
      } else {
        player.chooseControl(skills).set("prompt", "\u9009\u62E9\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD\u76F4\u5230\u56DE\u5408\u7ED3\u675F");
      }
      "step 2";
      var skill = result.control;
      player.addTempSkills(skill);
      player.popup(skill);
    },
    derivation: ["gz_qice", "tiaoxin", "gz_zhiheng", "new_chuli", "gzsanchen"],
    ai: {
      order: 10,
      result: { player: 1 }
    },
    subSkill: {
      global: {
        inherit: "gzbolan",
        filter(event2, player2) {
          return !player2.hasSkill("gzbolan", true) && game.hasPlayer(function(current) {
            return current != player2 && current.hasSkill("gzbolan");
          });
        },
        selectTarget: -1,
        filterTarget(card2, player2, target2) {
          return target2 != player2 && target2.hasSkill("gzbolan");
        },
        contentAfter() {
          player.loseHp();
        },
        ai: {
          order: 10,
          result: {
            player(player2, target2) {
              if (get.effect(player2, { name: "losehp" }, player2, player2) > 0) {
                return 3;
              }
              if (player2.isHealthy()) {
                return 1;
              }
              return -1;
            }
          }
        }
      }
    }
  },
  //司马昭
  gzchoufa: {
    audio: "choufa",
    inherit: "choufa",
    content() {
      "step 0";
      var _a;
      player.choosePlayerCard(target, "h", true);
      "step 1";
      if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
        player.showCards(result.cards, get.translation(player) + "\u5BF9" + get.translation(target) + "\u53D1\u52A8\u4E86\u3010\u7B79\u4F10\u3011");
        var type = get.type2(result.cards[0], target), hs = target.getCards("h", function(card2) {
          return card2 != result.cards[0] && get.type2(card2, target) != type;
        });
        if (hs.length) {
          target.addGaintag(hs, "xinchoufa");
          target.addTempSkill("xinchoufa2");
        }
      }
    }
  },
  //张春华
  gzhuishi: {
    audio: "huishi",
    trigger: { player: "phaseDrawBegin1" },
    filter(event2, player2) {
      return ui.discardPile.childNodes.length > 0;
    },
    preHidden: true,
    prompt() {
      return get.prompt("huishi") + "\uFF08\u53EF\u89C2\u770B\u724C\u6570\uFF1A" + lib.skill.gzhuishi.getNum() + "\uFF09";
    },
    check(event2, player2) {
      return lib.skill.gzhuishi.getNum() > 3;
    },
    getNum() {
      var list = [];
      list.push(ui.discardPile.lastChild);
      if (list[0].previousSibling) {
        list.push(list[0].previousSibling);
      }
      var num = 0;
      for (var i of list) {
        var name = get.translation(i.name);
        if (name == "\u631F\u4EE4") {
          name = "\u631F\u5929\u5B50\u4EE5\u4EE4\u8BF8\u4FAF";
        }
        num += name.length;
      }
      return num;
    },
    async content(event2, trigger2, player2) {
      trigger2.changeToZero();
      var cards = get.cards(lib.skill.gzhuishi.getNum(), true);
      await game.cardsGotoOrdering(cards);
      var num = Math.ceil(cards.length / 2);
      var next = player2.chooseToMove("\u6167\u8BC6\uFF1A\u5C06" + get.cnNumber(num) + "\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u5E95\u5E76\u83B7\u5F97\u5176\u4F59\u7684\u724C", true);
      next.set("list", [["\u724C\u5806\u9876\u7684\u5C55\u793A\u724C", cards], ["\u724C\u5806\u5E95"]]);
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
      next.set("processAI", function(list2) {
        var cards2 = list2[0][1].slice(0).sort(function(a, b) {
          return get.value(b) - get.useful(a);
        });
        return [cards2, cards2.splice(cards2.length - _status.event.num)];
      });
      const result2 = await next.forResult();
      if (result2.bool) {
        var list = result2.moved;
        if (list[0].length) {
          await player2.gain(list[0], "gain2");
        }
        if (list[1].length) {
          await game.cardsGotoPile(list[1]);
        }
      }
    }
  },
  gzqingleng: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    direct: true,
    preHidden: true,
    filter(event2, player2) {
      var target2 = event2.player;
      return target2 != player2 && target2.isIn() && target2.isUnseen(2) && player2.countCards("he") > 0 && player2.canUse({ name: "sha", nature: "ice" }, target2, false);
    },
    content() {
      "step 0";
      player.chooseCard("he", get.prompt("gzqingleng", trigger.player), "\u5C06\u4E00\u5F20\u724C\u5F53\u505A\u51B0\u3010\u6740\u3011\u5BF9\u5176\u4F7F\u7528", function(card2, player2) {
        return player2.canUse(get.autoViewAs({ name: "sha", nature: "ice" }, [card2]), _status.event.target, false);
      }).set("target", trigger.player).set("ai", function(card2) {
        if (get.effect(_status.event.target, get.autoViewAs({ name: "sha", nature: "ice" }, [card2]), player) <= 0) {
          return false;
        }
        return 6 - get.value(card2);
      }).setHiddenSkill(event.name);
      "step 1";
      if (result.bool) {
        player.useCard(get.autoViewAs({ name: "sha", nature: "ice" }, result.cards), result.cards, false, trigger.player, "gzqingleng");
        if (trigger.player.isUnseen()) {
          player.draw();
        }
      }
    }
  },
  //司马懿
  gzquanbian: {
    audio: "quanbian",
    preHidden: true,
    trigger: { player: ["useCard", "respond"] },
    filter(event2, player2) {
      if (player2.hasSkill("gzquanbian_blocker")) {
        return false;
      }
      var phase = event2.getParent("phaseUse");
      if (!phase || phase.player != player2) {
        return false;
      }
      var suit = get.suit(event2.card);
      if (!lib.suit.includes(suit) || !lib.skill.quanbian.hasHand(event2)) {
        return false;
      }
      return player2.getHistory("useCard", function(evt) {
        return evt != event2 && get.suit(evt.card) == suit && lib.skill.quanbian.hasHand(evt) && evt.getParent("phaseUse") == phase;
      }).length + player2.getHistory("respond", function(evt) {
        return evt != event2 && get.suit(evt.card) == suit && lib.skill.quanbian.hasHand(evt) && evt.getParent("phaseUse") == phase;
      }).length == 0;
    },
    content() {
      "step 0";
      var cards = get.cards(player.maxHp);
      for (var i = cards.length - 1; i >= 0; i--) {
        ui.cardPile.insertBefore(cards[i], ui.cardPile.firstChild);
      }
      game.updateRoundNumber();
      player.chooseButton(["\u6743\u53D8\uFF1A\u9009\u62E9\u83B7\u5F97\u4E00\u5F20\u724C", cards], true).set("ai", function(button) {
        var player2 = _status.event.player, card3 = button.link;
        var suit2 = get.suit(card3, false), val = get.value(card3);
        if (player2.hasHistory("useCard", function(evt) {
          return get.suit(evt.card, false) == suit2;
        }) || player2.hasHistory("respond", function(evt) {
          return get.suit(evt.card, false) == suit2;
        })) {
          return val;
        }
        return val + 8;
      });
      "step 1";
      if (result.bool) {
        var card2 = result.links[0];
        player.gain(card2, "gain2");
        var suit = get.suit(card2, false);
        if (player.hasHistory("useCard", function(evt) {
          return get.suit(evt.card, false) == suit;
        }) || player.hasHistory("respond", function(evt) {
          return get.suit(evt.card, false) == suit;
        })) {
          player.addTempSkill("gzquanbian_blocker");
        }
      }
    },
    subSkill: { blocker: { charlotte: true } }
  },
  gzzhuosheng: {
    audio: "zhuosheng",
    trigger: { global: "damageEnd" },
    logTarget: "player",
    filter(event2, player2) {
      return event2.player.isFriendOf(player2);
    },
    preHidden: true,
    content() {
      var target2 = trigger.player;
      target2.addTempSkill("gzzhuosheng2", { player: "phaseJieshuBegin" });
      target2.draw().gaintag = ["gzzhuosheng2"];
    }
  },
  gzzhuosheng2: {
    onremove(player2, skill) {
      player2.removeGaintag(skill);
    },
    mod: {
      targetInRange(card2, player2, target2) {
        if (!card2.cards || get.type(card2) != "basic") {
          return;
        }
        for (var i of card2.cards) {
          if (i.hasGaintag("gzzhuosheng2")) {
            return game.online ? player2 == _status.currentPhase : player2.isPhaseUsing();
          }
        }
      },
      cardUsable(card2, player2, target2) {
        if (!card2.cards || get.type(card2) != "basic" || !(game.online ? player2 == _status.currentPhase : player2.isPhaseUsing())) {
          return;
        }
        for (var i of card2.cards) {
          if (i.hasGaintag("gzzhuosheng2")) {
            return Infinity;
          }
        }
      },
      aiOrder(player2, card2, num) {
        if (get.itemtype(card2) == "card" && card2.hasGaintag("gzzhuosheng2") && get.type(card2) == "basic") {
          return num - 0.1;
        }
      }
    },
    audio: "zhuosheng",
    trigger: { player: "useCard2" },
    direct: true,
    filterx(event2, player2) {
      if (!player2.isPhaseUsing()) {
        return false;
      }
      return player2.getHistory("lose", function(evt) {
        if ((evt.relatedEvent || evt.getParent()) != event2) {
          return false;
        }
        for (var i in evt.gaintag_map) {
          if (evt.gaintag_map[i].includes("gzzhuosheng2")) {
            return true;
          }
        }
        return false;
      }).length > 0;
    },
    filter(event2, player2) {
      if (!lib.skill.gzzhuosheng2.filterx(event2, player2)) {
        return false;
      }
      if (get.type(event2.card) != "trick") {
        return false;
      }
      if (event2.targets && event2.targets.length > 0) {
        return true;
      }
      var info = get.info(event2.card);
      if (info.allowMultiple == false) {
        return false;
      }
      if (event2.targets && !info.multitarget) {
        if (game.hasPlayer(function(current) {
          return !event2.targets.includes(current) && lib.filter.targetEnabled2(event2.card, player2, current) && lib.filter.targetInRange(event2.card, player2, current);
        })) {
          return true;
        }
      }
      return false;
    },
    content() {
      "step 0";
      var prompt2 = "\u4E3A" + get.translation(trigger.card) + "\u589E\u52A0\u6216\u51CF\u5C11\u4E00\u4E2A\u76EE\u6807";
      player.chooseTarget(get.prompt("gzzhuosheng2"), function(card2, player2, target2) {
        var player2 = _status.event.player;
        if (_status.event.targets.includes(target2)) {
          return true;
        }
        return lib.filter.targetEnabled2(_status.event.card, player2, target2) && lib.filter.targetInRange(_status.event.card, player2, target2);
      }).set("prompt2", prompt2).set("ai", function(target2) {
        var trigger2 = _status.event.getTrigger();
        var player2 = _status.event.player;
        return get.effect(target2, trigger2.card, player2, player2) * (_status.event.targets.includes(target2) ? -1 : 1);
      }).set("targets", trigger.targets).set("card", trigger.card);
      "step 1";
      if (result.bool) {
        if (!event.isMine() && !event.isOnline()) {
          game.delayx();
        }
        event.targets = result.targets;
      } else {
        event.finish();
      }
      "step 2";
      if (event.targets) {
        player.logSkill("gzzhuosheng2", event.targets);
        if (trigger.targets.includes(event.targets[0])) {
          trigger.targets.removeArray(event.targets);
        } else {
          trigger.targets.addArray(event.targets);
        }
      }
    },
    group: ["gzzhuosheng2_equip", "gzzhuosheng2_silent"],
    subSkill: {
      equip: {
        audio: "zhuosheng",
        trigger: { player: "useCard" },
        filter(event2, player2) {
          return get.type(event2.card) == "equip" && lib.skill.gzzhuosheng2.filterx(event2, player2);
        },
        prompt: "\u662F\u5426\u53D1\u52A8\u3010\u64E2\u5347\u3011\u6478\u4E00\u5F20\u724C\uFF1F",
        content() {
          player.draw();
        }
      },
      silent: {
        trigger: {
          player: "useCard1"
        },
        silent: true,
        firstDo: true,
        filter(event2, player2) {
          return get.type(event2.card) == "basic" && lib.skill.gzzhuosheng2.filterx(event2, player2) && event2.addCount !== false;
        },
        content() {
          trigger.addCount = false;
          var stat = player.getStat();
          if (stat && stat.card && stat.card[trigger.card.name]) {
            stat.card[trigger.card.name]--;
          }
        }
      }
    }
  }
};
export {
  yingbian_default as default
};
