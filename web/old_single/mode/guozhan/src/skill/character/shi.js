import { lib, game, ui, get, ai, _status } from "noname";
var shi_default = {
  // gz_zangba
  gz_hengjiang: {
    audio: "hengjiang",
    trigger: {
      player: "damageEnd"
    },
    preHidden: true,
    check(event, player) {
      return get.attitude(player, _status.currentPhase) < 0 || !_status.currentPhase.needsToDiscard(2);
    },
    filter(event) {
      return _status.currentPhase && _status.currentPhase.isIn() && event.num > 0;
    },
    logTarget() {
      return _status.currentPhase;
    },
    async content(event, trigger, player) {
      const source = _status.currentPhase;
      const num = Math.max(source.countVCards("e"), 1);
      if (source.hasSkill("gz_hengjiang_effect")) {
        source.storage.gz_hengjiang_effect += num;
        source.storage.gz_hengjiang3.add(player);
        source.updateMarks();
      } else {
        source.storage.gz_hengjiang3 = [player];
        source.storage.gz_hengjiang_effect = num;
        source.addTempSkill("gz_hengjiang_effect");
      }
    },
    ai: {
      maixie_defend: true
    },
    subSkill: {
      effect: {
        trigger: {
          player: "phaseDiscardEnd"
        },
        filter(event, player) {
          var _a;
          if ((_a = event.cards) == null ? void 0 : _a.length) {
            return false;
          }
          return player.storage.gz_hengjiang3.some((target) => (target == null ? void 0 : target.isIn()) && target.countCards("h") < target.maxHp);
        },
        onremove(player) {
          delete player.storage.gz_hengjiang_effect;
          delete player.storage.gz_hengjiang3;
        },
        mark: true,
        charlotte: true,
        silent: true,
        async content(event, trigger, player) {
          const players = player.storage.gz_hengjiang3;
          for (var i = 0; i < players.length; i++) {
            const target = players[i];
            if (target.isIn() && target.countCards("h") < target.maxHp) {
              target.logSkill("gz_hengjiang", player);
              await target.drawTo(target.maxHp);
            }
          }
        },
        intro: {
          content: "\u624B\u724C\u4E0A\u9650-#"
        },
        mod: {
          maxHandcard(player, num) {
            return num - player.storage.gz_hengjiang_effect;
          }
        }
      }
    }
  },
  // gz_mifuren
  gz_guixiu: {
    audio: "guixiu",
    trigger: {
      player: ["showCharacterAfter", "removeCharacterBefore"]
    },
    unique: true,
    filter(event, player) {
      if (event.name == "removeCharacter" || event.name == "changeVice") {
        return get.character(event.toRemove, 3).includes("gz_guixiu") && player.isDamaged();
      }
      return event.toShow.some((name) => get.character(name, 3).includes("gz_guixiu"));
    },
    async content(_event, trigger, player) {
      if (trigger.name == "showCharacter") {
        await player.draw(2);
      } else {
        await player.recover();
      }
    }
  },
  gz_cunsi: {
    audio: "cunsi",
    enable: "phaseUse",
    filter(_event, player) {
      return player.checkMainSkill("gz_cunsi", false) || player.checkViceSkill("gz_cunsi", false);
    },
    unique: true,
    forceunique: true,
    filterTarget: true,
    skillAnimation: true,
    animationColor: "orange",
    derivation: "gzyongjue",
    async content(event, _trigger, player) {
      const { target } = event;
      if (player.checkMainSkill("gz_cunsi", false)) {
        await player.removeCharacter(0);
      } else {
        await player.removeCharacter(1);
      }
      target.addSkills("gzyongjue");
      if (target != player) {
        await target.draw(2);
      }
    },
    ai: {
      order: 9,
      result: {
        player(player, target) {
          var num = 0;
          if (player.isDamaged() && target.isFriendOf(player)) {
            num++;
            if (target.hasSkill("kanpo")) {
              num += 0.5;
            }
            if (target.hasSkill("liegong")) {
              num += 0.5;
            }
            if (target.hasSkill("tieji")) {
              num += 0.5;
            }
            if (target.hasSkill("gzrende")) {
              num += 1.2;
            }
            if (target.hasSkill("longdan")) {
              num += 1.2;
            }
            if (target.hasSkill("paoxiao")) {
              num += 1.2;
            }
            if (target.hasSkill("zhangwu")) {
              num += 1.5;
            }
            if (target != player) {
              num += 0.5;
            }
          }
          return num;
        }
      }
    }
  },
  // gz_sunce
  yingyang: {
    audio: 2,
    trigger: {
      player: "compare",
      target: "compare"
    },
    filter(event) {
      return !event.iwhile;
    },
    preHidden: true,
    async cost(event, trigger, player) {
      const next = player.chooseControl("\u70B9\u6570+3", "\u70B9\u6570-3", "cancel2");
      next.set("prompt", get.prompt2("yingyang"));
      next.set("ai", check);
      next.set("small", Reflect.get(trigger, "small"));
      const result = await next.forResult();
      event.result = {
        bool: result.index != 2,
        cost_data: {
          index: result.index
        }
      };
      return;
      function check() {
        const event2 = get.event();
        const small = Reflect.get(event2, "small");
        return small ? 1 : 0;
      }
    },
    async content(event, trigger, player) {
      var _a;
      const index = (_a = event.cost_data) == null ? void 0 : _a.index;
      if (index == 0) {
        game.log(player, "\u62FC\u70B9\u724C\u70B9\u6570+3");
        if (player == trigger.player) {
          trigger.num1 += 3;
          if (trigger.num1 > 13) {
            trigger.num1 = 13;
          }
        } else {
          trigger.num2 += 3;
          if (trigger.num2 > 13) {
            trigger.num2 = 13;
          }
        }
      } else {
        game.log(player, "\u62FC\u70B9\u724C\u70B9\u6570-3");
        if (player == trigger.player) {
          trigger.num1 -= 3;
          if (trigger.num1 < 1) {
            trigger.num1 = 1;
          }
        } else {
          trigger.num2 -= 3;
          if (trigger.num2 < 1) {
            trigger.num2 = 1;
          }
        }
      }
    }
  },
  baka_hunshang: {
    audio: "hunzi",
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    init(player) {
      if (player.checkViceSkill("baka_hunshang") && !player.viceChanged) {
        player.removeMaxHp();
      }
    },
    filter(_event, player) {
      return player.hp <= 1;
    },
    locked: false,
    forced: true,
    preHidden: true,
    viceSkill: true,
    skillAnimation: true,
    animationColor: "wood",
    derivation: ["baka_yingzi", "baka_yinghun"],
    async content(_event, _trigger, player) {
      await player.addTempSkills(["baka_yingzi", "baka_yinghun"]);
    },
    ai: {
      threaten(_player, target) {
        if (target.hp == 1) {
          return 2;
        }
        return 0.5;
      },
      maixie: true,
      effect: {
        target(card, player, target) {
          if (!target.hasFriend()) {
            return;
          }
          if (get.tag(card, "damage") == 1 && target.hp == 2 && !target.isTurnedOver() && _status.currentPhase != target && get.distance(_status.currentPhase, target, "absolute") <= 3) {
            return [0.5, 1];
          }
        }
      }
    }
  },
  baka_yinghun: {
    audio: "yinghun_sunce",
    inherit: "yinghun"
  },
  baka_yingzi: {
    audio: "reyingzi_sunce",
    trigger: {
      player: "phaseDrawBegin2"
    },
    frequent: true,
    filter(event) {
      return !event.numFixed;
    },
    async content(_event, trigger, _player) {
      trigger.num++;
    },
    mod: {
      maxHandcardBase(player, _num) {
        return player.maxHp;
      }
    },
    ai: {
      threaten: 1.3
    }
  },
  // gz_chendong
  fake_fenming: {
    audio: "fenming",
    usable: 1,
    enable: "phaseUse",
    filter(event, player) {
      return player.isLinked();
    },
    filterTarget(card, player, target) {
      return target.isLinked();
    },
    selectTarget: -1,
    multiline: true,
    multitarget: true,
    async content(event, trigger, player) {
      for (const target of event.targets) {
        if (player == target) {
          await player.chooseToDiscard(true, "he");
        } else {
          await player.discardPlayerCard(true, "he", target);
        }
      }
    },
    ai: {
      order(item, player) {
        return get.order({ name: "sha" }, player) + 0.1;
      },
      result: {
        target(player, target) {
          return get.sgn(get.attitude(player, target)) * get.effect(target, { name: "guohe_copy2" }, player, player);
        }
      }
    }
  },
  // gz_sp_dongzhuo
  fake_baoling: {
    audio: "baoling",
    inherit: "baoling",
    init(player) {
      player.checkMainSkill("fake_baoling");
    },
    derivation: "fake_benghuai",
    async content(_event, _trigger, player) {
      await player.removeCharacter(1);
      await player.gainMaxHp(3);
      await player.recover(3);
      await player.addSkills("fake_benghuai");
    }
  },
  fake_benghuai: {
    audio: "benghuai",
    inherit: "benghuai",
    async content(event, trigger, player) {
      const { control } = await player.chooseControl("\u4F53\u529B", "\u4E0A\u9650", "\u80CC\u6C34\uFF01").set("prompt", "\u5D29\u574F\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("choiceList", ["\u5931\u53BB1\u70B9\u4F53\u529B", "\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650", "\u80CC\u6C34\uFF01\u4F9D\u6B21\u6267\u884C\u524D\u4E24\u9879\uFF0C\u7136\u540E\u6267\u884C\u4E00\u4E2A\u989D\u5916\u7684\u6478\u724C\u9636\u6BB5"]).set("ai", () => {
        const player2 = get.event().player;
        if (player2.maxHp > 1 && (player2.getHp() == 2 || !player2.countCards("h"))) {
          return "\u80CC\u6C34\uFF01";
        }
        return player2.isDamaged() ? "\u4E0A\u9650" : "\u4F53\u529B";
      }).forResult();
      player.popup(control);
      game.log(player, "\u9009\u62E9\u4E86", "#g" + control);
      if (control != "\u4E0A\u9650") {
        await player.loseHp();
      }
      if (control != "\u4F53\u529B") {
        await player.loseMaxHp();
      }
      if (control == "\u80CC\u6C34\uFF01") {
        let num = trigger.getParent().num + 1;
        trigger.getParent().phaseList.splice(num, 0, `phaseDraw|${event.name}`);
      }
    }
  },
  // gz_zhangren
  gz_fengshi: {
    audio: "zfengshi",
    trigger: {
      global: "useCardToPlayered"
    },
    filter(event, player) {
      if (event.card.name != "sha" || game.countPlayer() < 4) {
        return false;
      }
      return player.siege(event.target) && event.player.siege(event.target) && event.target.countCards("e");
    },
    zhenfa: "siege",
    logTarget: "target",
    async content(_event, trigger, _player) {
      await trigger.target.chooseToDiscard("e", true);
    }
  }
};
export {
  shi_default as default
};
