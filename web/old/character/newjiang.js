import { ui, game, get, lib, _status } from "noname";
const characters = {
  yj_wanglang: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["fuyu", "zhanshi"]
  },
  yj_x_xunxu: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["diyin", "boqia"]
  },
  yj_fazheng: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["youtan", "ciren", "zhancai"]
  },
  yj_hanbing: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["bingling"],
    names: "null|null"
  },
  yj_tengjia: {
    sex: "male",
    group: "qun",
    hp: 1,
    maxHp: 4,
    skills: ["tenggu", "dunyong"],
    names: "null|null"
  },
  yj_puyuan: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["biancai", "cuiren", "shenfeng"]
  },
  v_sunce: {
    sex: "male",
    group: "wu",
    hp: 5,
    skills: ["dczhifeng", "dcweijing"]
  },
  yao_yuanshu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dcwangyao", "dczengua", "dckanghui"]
  },
  yj_zhanghuan: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dcyiju", "dcshuguo"]
  },
  yj_zhangyan: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dcqiaolve", "dchanjie"]
  },
  wufu: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dczhonge", "dcjuekai"]
  },
  yj_sb_guojia: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["xianmou", "lunshi"]
  },
  xunyuxunyou: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["zhinang", "gouzhu"],
    names: "\u8340|\u5F67-\u8340|\u6538",
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  },
  xiahoumao: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["tongwei", "cuguo"],
    names: "\u590F\u4FAF|\u6959"
  },
  chenshi: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["qingbei"]
  },
  sunli: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["kangli"]
  },
  feiyao: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["zhenfeng"]
  },
  wuanguo: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["diezhang", "duanwan"]
  },
  hanlong: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["duwang", "cibei"]
  },
  yj_qiaozhou: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["shiming", "jiangxi"]
  },
  yj_sufei: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["shuojian"]
  },
  liwan: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["liandui", "biejun"]
  },
  zhugeshang: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["sangu", "yizu"],
    names: "\u8BF8\u845B|\u5C1A",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  kebineng: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["kousheng"],
    names: "\u79D1\u6BD4|\u7F50\u5934"
  },
  lukai: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["lkbushi", "lkzhongzhuang"],
    clans: ["\u5434\u90E1\u9646\u6C0F"]
  },
  linghuyu: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["xvzhi"],
    names: "\u4EE4\u72D0|\u611A"
  },
  yj_simafu: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["beiyu", "duchi"],
    names: "\u53F8\u9A6C|\u5B5A",
    groupBorder: "jin"
  },
  yj_xuangongzhu: {
    sex: "female",
    group: "wei",
    hp: 4,
    skills: ["yjqimei", "yjzhuiji"],
    names: "\u53F8\u9A6C|null",
    groupBorder: "jin"
  },
  xukun: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["fazhu"]
  },
  yj_zhangliao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["weifeng"]
  },
  yj_zhanghe: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["xinzhilve"]
  },
  yj_xuhuang: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["xinxhzhiyan"]
  },
  yj_ganning: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["gnjinfan", "gnsheque"]
  },
  yj_huangzhong: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["spshidi", "spyishi", "spqishe"]
  },
  yj_weiyan: {
    sex: "male",
    group: "qun",
    hp: 4,
    maxHp: 4,
    hujia: 1,
    skills: ["mbguli", "mbaosi"]
  },
  yj_zhoubuyi: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["mbhuiyao", "mbquesong"]
  },
  mp_wangrong: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["mpjianlin", "mpsixiao"]
  },
  mp_liuling: {
    sex: "male",
    group: "jin",
    hp: 3,
    skills: ["mpjiusong", "mpmaotao", "mpbishi"],
    doubleGroup: ["wei", "qun", "jin"]
  },
  mp_xiangxiu: {
    sex: "male",
    group: "jin",
    hp: 3,
    skills: ["mpmiaoxi", "mpsijiu"],
    doubleGroup: ["wei", "jin"]
  },
  yj_majun: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["gongqiao", "jingyi"],
    names: "\u9A6C|\u94A7"
  },
  new_yj_dongzhuo: {
    sex: "male",
    group: "qun",
    hp: 3,
    maxHp: 5,
    skills: ["xiongjin", "zhenbian", "baoxi"]
  },
  fj_peixiu: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["fjzhitu", "dcfujue"],
    names: "\u88F4|\u79C0"
  }
};
const cards = {
  gongqiao_equip: {
    type: "equip",
    derivation: "yj_majun",
    fullskin: true,
    image: "image/card/majun_gongqiao.png",
    cardPrompt(card) {
      let str = `\u539F\u672C\u662F\u4E00\u5F20\u88C5\u5907\u724C\u3002`, subtypes = get.subtypes(card);
      if (subtypes == null ? void 0 : subtypes.length) {
        str = `${str.slice(0, -1)}\uFF0C\u88AB\u7F6E\u5165\u4E86${subtypes.map((i) => `${get.translation(i)}\u680F`).join("\u3001")}\u3002`;
      }
      return str;
    },
    ai: { basic: { equipValue: 0.1 } },
    async onLose(event, trigger, player) {
      event.cards.forEach((card) => {
        card.fix();
        ui.discardPile.appendChild(card);
        game.log(card, "\u88AB\u7F6E\u5165\u4E86\u5F03\u724C\u5806");
      });
      if (event.getParent(2).name == "gain") {
        const remove = event.getParent(2).cards.filter((card) => card[card.cardSymbol] == event.card);
        event.getParent(2).cards.removeArray(remove);
      }
    }
  },
  gongqiao_trick: {
    type: "trick",
    derivation: "yj_majun",
    fullskin: true,
    image: "image/card/majun_gongqiao.png",
    cardPrompt(card) {
      let str = `\u539F\u672C\u662F\u4E00\u5F20\u9526\u56CA\u724C\u3002`, subtypes = get.subtypes(card);
      if (subtypes == null ? void 0 : subtypes.length) {
        str = `${str.slice(0, -1)}\uFF0C\u88AB\u7F6E\u5165\u4E86${subtypes.map((i) => `${get.translation(i)}\u680F`).join("\u3001")}\u3002`;
      }
      return str;
    },
    ai: { basic: { equipValue: 4 } },
    async onLose(event, trigger, player) {
      event.cards.forEach((card) => {
        card.fix();
        ui.discardPile.appendChild(card);
        game.log(card, "\u88AB\u7F6E\u5165\u4E86\u5F03\u724C\u5806");
      });
      if (event.getParent(2).name == "gain") {
        const remove = event.getParent(2).cards.filter((card) => card[card.cardSymbol] == event.card);
        event.getParent(2).cards.removeArray(remove);
      }
    }
  },
  gongqiao_basic: {
    type: "basic",
    derivation: "yj_majun",
    fullskin: true,
    image: "image/card/majun_gongqiao.png",
    cardPrompt(card) {
      let str = `\u539F\u672C\u662F\u4E00\u5F20\u57FA\u672C\u724C\u3002`, subtypes = get.subtypes(card);
      if (subtypes == null ? void 0 : subtypes.length) {
        str = `${str.slice(0, -1)}\uFF0C\u88AB\u7F6E\u5165\u4E86${subtypes.map((i) => `${get.translation(i)}\u680F`).join("\u3001")}\u3002`;
      }
      return str;
    },
    ai: { basic: { equipValue: 3 } },
    async onLose(event, trigger, player) {
      event.cards.forEach((card) => {
        card.fix();
        ui.discardPile.appendChild(card);
        game.log(card, "\u88AB\u7F6E\u5165\u4E86\u5F03\u724C\u5806");
      });
      if (event.getParent(2).name == "gain") {
        const remove = event.getParent(2).cards.filter((card) => card[card.cardSymbol] == event.card);
        event.getParent(2).cards.removeArray(remove);
      }
    }
  },
  lukai_spade: {
    fullskin: true,
    noname: true
  },
  lukai_heart: {
    fullskin: true,
    noname: true
  },
  lukai_diamond: {
    fullskin: true,
    noname: true
  },
  lukai_club: {
    fullskin: true,
    noname: true
  }
};
const pinyins = {};
const skills = {
  //☆王朗
  fuyu: {
    audio: 4,
    logAudio: (index) => typeof index === "number" ? "fuyu" + index + ".mp3" : 2,
    trigger: {
      player: "useCardToPlayer",
      target: "useCardToTarget"
    },
    usable: 2,
    filter(event, player, name) {
      var _a;
      if (((_a = event.targets) == null ? void 0 : _a.length) !== 1 || !event.isFirstTarget) {
        return false;
      }
      if (!["basic", "trick"].includes(get.type(event.card))) {
        return false;
      }
      const target = name === "useCardToTarget" ? event.player : event.targets[0];
      if (!player.canCompare(target) || target == player) {
        return false;
      }
      const storage = player.getStorage("fuyu_used", {});
      return !storage[name];
    },
    logTarget(event, player, name) {
      return name === "useCardToTarget" ? event == null ? void 0 : event.player : event == null ? void 0 : event.targets[0];
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      const result = await player.chooseToCompare(target).forResult();
      const cardUserWon = !result.tie && result.winner === trigger.player;
      if (cardUserWon) {
        game.log(trigger.card, "\u989D\u5916\u7ED3\u7B97\u4E00\u6B21");
        trigger.getParent().effectCount++;
      } else {
        game.log(trigger.card, "\u88AB\u65E0\u6548\u4E86");
        trigger.getParent().all_excluded = true;
      }
      const playerResult = result.bool;
      const lastResult = player.storage[event.name + "_last"];
      if (playerResult === lastResult) {
        player.logSkill(event.name, null, null, null, [get.rand(3, 4)]);
        await player.draw(2);
      }
      player.setStorage(event.name + "_last", playerResult);
      const storage = player.getStorage(event.name + "_used", {});
      storage[event.triggername] = true;
      player.setStorage(event.name + "_used", storage);
      player.addTempSkill(event.name + "_used");
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  zhanshi: {
    audio: 4,
    logAudio: (index) => typeof index === "number" ? "zhanshi" + index + ".mp3" : 2,
    trigger: { global: "compareCardShowBefore" },
    filter(event, player) {
      return player.hasDiscardableCards(player, "he");
    },
    async cost(event, trigger, player) {
      var _a;
      const participants = [trigger.player, ...((_a = trigger.targets) == null ? void 0 : _a.length) ? trigger.targets : [trigger.target]];
      event.result = await player.chooseCardTarget({
        prompt: get.prompt2(event.skill),
        filterTarget(card, player2, target) {
          return get.event().targets.includes(target);
        },
        selectTarget() {
          return ui.selected.cards.length;
        },
        filterCard: lib.filter.cardDiscardable,
        position: "he",
        selectCard: [1, participants.length]
      }).set("targets", participants).forResult();
    },
    async content(event, trigger, player) {
      const { cards: cards2, targets } = event;
      await player.discard({ cards: cards2 });
      player.addTempSkill(event.name + "_draw");
      player.markAuto(event.name + "_draw", [[trigger, targets]]);
    },
    subSkill: {
      draw: {
        charlotte: true,
        forced: true,
        popup: false,
        onremove: true,
        trigger: { global: ["chooseToCompareAfter", "compareMultipleAfter"] },
        filter(event, player) {
          if (event.preserve || event.compareMultiple) {
            return false;
          }
          const bool = event.name == "compareMultiple";
          return player.getStorage("zhanshi_draw").find((arr) => !bool ? event == arr[0] : event.getParent() == arr[0]);
        },
        async content(event, trigger, player) {
          var _a;
          const bool = trigger.name == "compareMultiple";
          const list = player.getStorage("zhanshi_draw").find((arr) => !bool ? trigger == arr[0] : trigger.getParent() == arr[0]);
          const targets = list[1];
          const winner = trigger.winner || ((_a = trigger.result) == null ? void 0 : _a.winner);
          const winCount = targets.filter((t) => t === winner).length;
          if (winCount > 0) {
            player.logSkill("zhanshi", null, null, null, [get.rand(3, 4)]);
            await player.draw(winCount * 3);
          }
        }
      }
    }
  },
  //威孙策
  dczhifeng: {
    audio: 2,
    locked: false,
    mod: {
      cardUsable(card, player, num) {
        var _a;
        if (((_a = card.storage) == null ? void 0 : _a.dczhifeng) && card.name == "jiu") {
          return Infinity;
        }
      },
      targetInRange(card, player) {
        var _a;
        if (((_a = card.storage) == null ? void 0 : _a.dczhifeng) && card.name == "sha") {
          return true;
        }
      }
    },
    hiddenCard(player, name) {
      if ((player.getStat().skill.dczhifeng || 0) >= game.players.length + game.dead.length) {
        return false;
      }
      const [cards2, bool] = get.info("dczhifeng").getFilter(player);
      if (_status.event.name == "chooseToRespond" && !["sha"].includes(name)) {
        return false;
      }
      return cards2.some((namex) => namex == name) && bool;
    },
    onChooseToUse(event) {
      if (game.online) {
        return;
      }
      event.set("dczhifeng", get.info("dczhifeng").getFilter(event.player));
    },
    onChooseToRespond(event) {
      if (game.online) {
        return;
      }
      event.set("dczhifeng", get.info("dczhifeng").getFilter(event.player));
    },
    enable: ["chooseToUse", "chooseToRespond"],
    usable() {
      return game.players.length + game.dead.length;
    },
    filter(event, player) {
      var _a;
      if (!((_a = event.dczhifeng) == null ? void 0 : _a.length)) {
        return false;
      }
      const [cards2, bool] = event.dczhifeng;
      if (!bool || event.name == "chooseToRespond" && cards2.some((name) => !["sha"].includes(name))) {
        return false;
      }
      return get.inpileVCardList(([_, __, name, nature]) => {
        if (!cards2.some((namex) => namex == name)) {
          return false;
        }
        const card = get.autoViewAs({ name, nature, storage: { dczhifeng: true } }, "unsure");
        return event.filterCard(card, player, event);
      }).length > 0;
    },
    chooseButton: {
      dialog(event, player) {
        const [cards2] = event.dczhifeng;
        const vcards = get.inpileVCardList(([_, __, name, nature]) => {
          if (!cards2.some((namex) => namex == name)) {
            return false;
          }
          const card = get.autoViewAs({ name, nature, storage: { dczhifeng: true } }, "unsure");
          return event.filterCard(card, player, event);
        });
        const dialog = ui.create.dialog("\u7318\u950B", [vcards, "vcard"]);
        dialog.direct = true;
        return dialog;
      },
      check({ link: [_, __, name] }) {
        return get.order({ name }, get.player());
      },
      backup(links) {
        const backup = get.info("dczhifeng_backup");
        backup.audio = "dczhifeng";
        backup.viewAs = { name: links[0][2], nature: links[0][3], storage: { dczhifeng: true } };
        return backup;
      },
      prompt(links) {
        let str;
        if (["sha"].includes(links[0][2])) {
          str = "\u4E00\u5F20\u7EA2\u8272";
        } else if (links[0][2] == "jiu") {
          str = "\u81F3\u5C11\u4E00\u5F20\u9ED1\u8272";
        } else {
          str = "\u4EFB\u610F\u5F20";
        }
        return `###\u7318\u950B###\u5C06${str}\u724C\u5F53\u505A${get.translation(links[0][3]) || ""}${get.translation(links[0][2])}\u4F7F\u7528`;
      }
    },
    getFilter(player, toOther) {
      const hp = player.getHp(), num = player.countCards("h") - (toOther ? 1 : 0);
      if (num > hp) {
        return [["jiu"], player.countCards("hes", { color: "black" }) >= 1];
      } else if (num == hp) {
        return [["juedou"], player.countCards("hes")];
      }
      return [["sha"], player.countCards("hes", { color: "red" })];
    },
    ai: {
      //respondShan: true,
      respondSha: true,
      skillTagFilter(player) {
        if ((player.getStat().skill.dczhifeng || 0) >= game.players.length + game.dead.length) {
          return false;
        }
        return player.getHp() > player.countCards("h") && player.hasCard((card) => {
          if (get.position(card) === "h" && _status.connectMode) {
            return true;
          }
          return get.color(card) === "red";
        }, "hes");
      },
      order(item, player) {
        player = player || get.player();
        const cards2 = get.info("dczhifeng").getFilter(player)[0].map((name) => get.order({ name }, player));
        return Math.max(...cards2) + 0.5;
      },
      result: {
        player: 1
      }
    },
    subSkill: {
      backup: {
        position: "hes",
        selectCard() {
          const choice = get.info("dczhifeng_backup").viewAs.name;
          if (["sha"].includes(choice)) {
            return [1, 1];
          } else if (choice == "jiu") {
            return [1, Infinity];
          }
          return [1, Infinity];
        },
        filterCard(card, player) {
          const choice = get.info("dczhifeng_backup").viewAs.name;
          if (["sha"].includes(choice)) {
            return get.color(card, player) == "red";
          } else if (choice == "jiu") {
            return get.color(card, player) == "black";
          }
          return true;
        },
        selectTarget() {
          const card = get.card();
          if (card.name == "juedou") {
            return [1, 2];
          }
          const info = get.info(card);
          return get.select(get.copy(info.selectTarget));
        },
        popname: true,
        allowChooseAll: true,
        log: false,
        async precontent(event, trigger, player) {
          player.logSkill("dczhifeng");
          const name = event.result.card.name;
          if (["sha"].includes(name)) {
            player.addTempSkill("dczhifeng_draw");
          } else if (name == "jiu") {
            event.getParent().addCount = false;
          }
        },
        ai1(card) {
          const player = get.player(), name = get.info("dczhifeng_backup").viewAs.name, num = ui.selected.cards.length;
          if (num) {
            if (name == "jiu" && num > 1) {
              return 0;
            } else if (name == "juedou") {
              return 0;
            }
          }
          return 7 - get.value(card, player);
        }
      },
      draw: {
        charlotte: true,
        trigger: { player: ["useCard", "respond"] },
        filter(event) {
          return ["sha"].includes(event.card.name) && event.skill == "dczhifeng_backup";
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          await player.drawTo(player.maxHp);
          player.removeSkill(event.name);
        }
      }
    }
  },
  dcweijing: {
    audio: 2,
    trigger: { global: "phaseBegin" },
    derivation: "dczhifeng",
    filter(event, player) {
      return event.player != player && event.player.group === "wu" && event.player.isIn();
    },
    async cost(event, trigger, player) {
      const choiceList = [`\u5BF9${get.translation(trigger.player)}\u9020\u62101\u70B9\u4F24\u5BB3`, `\u4EE4${get.translation(trigger.player)}\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\u7136\u540E\u5176\u53EF\u53D1\u52A8\u4E00\u6B21\u3016\u7318\u950B\u3017`], choice = ["\u9009\u9879\u4E00", "\u9009\u9879\u4E8C"];
      if (!trigger.player.countGainableCards(player, "he")) {
        choiceList[1] = `<span style="opacity:0.5">${choiceList[1]}</span>`;
        choice.remove("\u9009\u9879\u4E8C");
      }
      const { control } = await player.chooseControl(choice, "cancel2").set("choiceList", choiceList).set("ai", (event2, player2) => {
        const target = event2.getTrigger().player;
        if (get.damageEffect(target, player2, player2) > 0) {
          return 0;
        } else if (get.event().controls.includes("\u9009\u9879\u4E8C")) {
          const cards2 = get.info("dczhifeng").getFilter(player2, target != player2)[0].flatMap((name) => {
            const card = get.autoViewAs({ name, storage: { dczhifeng: name == "jiu" } }, "unsure");
            return target.hasUseTarget(card) ? [card] : [];
          });
          if (cards2.some((card) => target.getUseValue(card) * get.sgnAttitude(player2, target) > 0)) {
            return 1;
          } else if (get.attitude(player2, target) < 0 && !cards2.length) {
            return 1;
          }
        }
        return "cancel2";
      }).forResult();
      event.result = {
        bool: control != "cancel2",
        targets: [trigger.player],
        cost_data: control
      };
    },
    async content(event, trigger, player) {
      const {
        targets: [target],
        cost_data: control
      } = event;
      if (control == "\u9009\u9879\u4E00") {
        await target.damage();
      } else {
        if (player !== target) {
          await target.chooseToGive(`\u5A01\u9756\uFF1A\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C\u7136\u540E\u53EF\u53D1\u52A8\u4E00\u6B21\u3010\u7318\u950B\u3011`, player, "he", true);
        }
        const info = get.info("dczhifeng");
        const [cards2, bool] = info.getFilter(target);
        const vcards = get.inpileVCardList(([_, __, name, nature]) => {
          if (nature || !cards2.some((namex) => namex == name)) {
            return false;
          }
          return target.hasUseTarget(get.autoViewAs({ name }, "unsure"));
        });
        if (!bool || !vcards.length) {
          return;
        }
        const choice = vcards[0][2];
        game.broadcastAll(
          function(skill, name) {
            lib.skill[skill].viewAs = { name };
            lib.skill[skill].prompt = lib.skill.dczhifeng.chooseButton.prompt([[null, null, name]]);
          },
          "dczhifeng_backup",
          choice
        );
        await target.chooseToUse().set("openskilldialog", info.chooseButton.prompt([[null, null, choice]])).set("norestore", true).set("_backupevent", "dczhifeng_backup").set("custom", {
          add: {},
          replace: { window() {
          } }
        }).set("filterTarget", (card, player2, target2) => {
          if (card.name == "sha") {
            return lib.filter.targetEnabled.call(this, card, player2, target2);
          }
          return lib.filter.filterTarget.call(this, card, player2, target2);
        }).set("addCount", choice != "jiu").backup("dczhifeng_backup");
      }
    }
  },
  //笛音荀勖
  diyin: {
    audio: 2,
    forced: true,
    trigger: {
      global: ["loseAfter", "loseAsyncAfter", "cardsDiscardAfter"]
    },
    filter(event, player) {
      var _a, _b;
      return player.countMark("diyin") >= 7 && ((_b = (_a = event.getd()) == null ? void 0 : _a.filterInD("d")) == null ? void 0 : _b.length) > 0;
    },
    async content(event, trigger, player) {
      const cards2 = trigger.getd().filterInD("d");
      player.setMark(event.name, 0, false);
      await player.gain({ cards: cards2, animate: "gain2" });
    },
    init(player, skill) {
      player.addSkill(`${skill}_mark`);
    },
    onremove(player, skill) {
      delete player.storage[skill];
      player.removeSkill(`${skill}_mark`);
    },
    intro: {
      markcount: "mark",
      content: "\u5F53\u524D\u5DF2\u5931\u53BB\uFF1A#/7"
    },
    group: ["diyin_damage"],
    subSkill: {
      mark: {
        charlotte: true,
        forced: true,
        popup: false,
        trigger: {
          global: ["loseEnd", "loseAsyncEnd", "equipEnd", "gainEnd", "addJudgeEnd", "addToExpansionEnd"]
        },
        filter(event, player) {
          var _a, _b, _c;
          return ((_c = (_b = (_a = event.getl) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.cards2) == null ? void 0 : _c.length) > 0 && player.countMark("diyin") < 7;
        },
        async content(event, trigger, player) {
          const skill = "diyin";
          player.addMark(skill, 1, false);
        }
      },
      damage: {
        audio: "diyin",
        forced: true,
        trigger: {
          player: "damageEnd"
        },
        logTarget(event, player) {
          return game.filterPlayer((target) => target.hp == (player == null ? void 0 : player.hp)).sortBySeat();
        },
        async content(event, trigger, player) {
          const { targets } = event;
          await game.asyncDraw(targets);
        }
      }
    }
  },
  boqia: {
    audio: 2,
    usable: 1,
    hiddenCard(player, name) {
      var _a;
      if (((_a = player.getStat().skill) == null ? void 0 : _a.boqia) >= 0 || player.countCards("hes") < 3 || player.getStorage("boqia_used").includes(name)) {
        return false;
      }
      return get.type(name) == "basic" || get.type(name) == "trick" && !get.tag({ name }, "damage");
    },
    enable: "chooseToUse",
    getList(event, player) {
      return get.inpileVCardList((info) => {
        if (player.getStorage("boqia_used").includes(info[2])) {
          return false;
        }
        return (info[0] == "basic" || info[0] == "trick" && !get.tag({ name: info[2] }, "damage")) && event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
      });
    },
    filter(event, player) {
      return player.countCards("hes") >= 3 && get.info("boqia").getList(event, player).length > 0;
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u535A\u6D3D", [get.info("boqia").getList(event, player), "vcard"], "hidden");
      },
      check(button) {
        const event = get.event().getParent();
        if (event.type !== "phase") {
          return 1;
        }
        return get.player().getUseValue(get.autoViewAs({ name: button.link[2], nature: button.link[3] }, "unsure"));
      },
      prompt(links) {
        return '###\u535A\u6D3D###<div class="text center">\u5C06\u4E09\u5F20\u724C\u5F53\u4F5C' + (get.translation(links[0][3]) || "") + "\u3010" + get.translation(links[0][2]) + "\u3011\u4F7F\u7528</div>";
      },
      backup(links) {
        return {
          audio: "boqia",
          filterCard: true,
          selectCard: 3,
          position: "hes",
          popname: true,
          log: false,
          viewAs: { name: links[0][2], nature: links[0][3] },
          check(card) {
            const selected = ui.selected.cards.slice();
            if (selected.length) {
              const types = selected.concat([card]).map((card2) => get.type2(card2)).unique();
              const suits = selected.concat([card]).map((card2) => get.suit(card2)).unique();
              if (types.length == selected.length + 1 || suits.length == selected.length + 1) {
                return 8 - get.value(card);
              }
              return 6 - get.value(card);
            }
            return 6.5 - get.value(card);
          },
          async precontent(event, trigger, player) {
            player.logSkill("boqia");
            player.addTempSkill("boqia_used");
            player.markAuto("boqia_used", [event.result.card.name]);
            const { cards: cards2 } = event.result;
            if (["type2", "suit"].some((key) => (cards2 == null ? void 0 : cards2.map((card) => get[key](card)).unique().length) == 3)) {
              event.getParent().oncard = () => {
                const { card } = get.event();
                player.when("useCardAfter").filter((evt) => evt.card == card).then(async (event2, trigger2, player2) => {
                  var _a;
                  const result = await player2.chooseTarget({
                    prompt: `\u535A\u6D3D\uFF1A\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u624B\u724C\u8C03\u6574\u81F3\u4F53\u529B\u4E0A\u9650`,
                    filterTarget: lib.filter.all,
                    ai(target) {
                      const player3 = get.player();
                      const num = target.maxHp - target.countCards("h");
                      if (num > 0) {
                        return get.effect(target, { name: "draw" }, player3, player3) * num;
                      } else if (num < 0) {
                        return get.effect(target, { name: "guohe_copy2", position: "h" }, target, player3) * -num;
                      }
                      return 0;
                    },
                    forced: true
                  }).forResult();
                  if ((_a = result.targets) == null ? void 0 : _a.length) {
                    const {
                      targets: [target]
                    } = result;
                    player2.line(target);
                    const num = target.maxHp - target.countCards("h");
                    if (num > 0) {
                      await target.draw({ num });
                    } else if (num < 0) {
                      await target.chooseToDiscard({ position: "h", selectCard: -num, forced: true });
                    }
                  }
                  const stat = player2.getStat().skill;
                  if (typeof stat.boqia == "number") {
                    delete stat.boqia;
                  }
                });
              };
            }
          }
        };
      }
    },
    ai: {
      fireAttack: true,
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        if (arg === "respond") {
          return false;
        }
        return (() => {
          switch (tag) {
            case "fireAttack":
              return ["sha"];
            default:
              return [tag.slice("respond".length).toLowerCase()];
          }
        })().some((name) => get.info("boqia").hiddenCard(player, name));
      },
      order() {
        const player = get.player();
        if (player.hasSkill("diyin")) {
          const mark = player.countMark("boqia_mark");
          if (mark + 3 >= 7) {
            return 8;
          }
          return 6;
        }
        return 5;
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
      used: { charlotte: true, onremove: true }
    }
  },
  //☆法正
  youtan: {
    audio: 4,
    trigger: {
      player: "gainAfter",
      global: "loseAsyncAfter"
    },
    filter(event, player, name) {
      const evt = event.getParent("phaseUse", true);
      if (evt && evt.player == player) {
        return false;
      }
      const cards2 = event.getg(player);
      return (cards2 == null ? void 0 : cards2.length) && cards2.some((card) => !player.getStorage("youtan").includes(get.suit(card)));
    },
    intro: { content: "\u5DF2\u8BB0\u5F55\u82B1\u8272\uFF1A$" },
    forced: true,
    onremove(player, skill) {
      player.removeTip(skill);
      player.setStorage(skill, []);
    },
    async content(event, trigger, player) {
      const suits = trigger.getg(player).map((card) => get.suit(card)).removeArray(player.getStorage(event.name));
      if (suits == null ? void 0 : suits.length) {
        player.markAuto(event.name, suits);
        player.addTip(
          event.name,
          `\u85CF\u94D7${player.getStorage(event.name).sort((a, b) => lib.suit.indexOf(b) - lib.suit.indexOf(a)).map((i) => get.translation(i)).join("")}`
        );
      }
    },
    mod: {
      cardEnabled(card, player) {
        if (!player.isPhaseUsing() || get.suit(card) == "unsure") {
          return;
        }
        if (!player.getStorage("youtan").includes(get.suit(card))) {
          return false;
        }
      },
      cardSavable(card, player) {
        if (!player.isPhaseUsing() || get.suit(card) == "unsure") {
          return;
        }
        if (!player.getStorage("youtan").includes(get.suit(card))) {
          return false;
        }
      }
    }
  },
  ciren: {
    audio: 2,
    global: "ciren_global",
    subSkill: {
      global: {
        trigger: {
          player: "phaseZhunbeiBegin"
        },
        filter(event, player) {
          if (!player.countCards("he")) {
            return false;
          }
          return game.hasPlayer((current) => {
            return current != player && current.hasSkill("ciren");
          });
        },
        async cost(event, trigger, player) {
          const targets = game.filterPlayer((current) => current != player && current.hasSkill("ciren"));
          event.result = await player.chooseCardTarget({
            prompt: get.prompt("ciren"),
            prompt2: `\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9${get.translation(targets)}${targets.length > 1 ? "\u4E2D\u7684\u4E00\u4EBA" : ""}\uFF0C\u4EE4\u5176\u4EA4\u7ED9\u4F60\u53E6\u4E00\u5F20\u540C\u82B1\u8272\u724C\uFF0C\u6216\u4F60\u6478\u4E00\u5F20\u724C`,
            position: "he",
            filterCard: true,
            filterTarget(card, player2, target) {
              return get.event().targetx.includes(target);
            },
            targetx: targets,
            ai1(card) {
              return 6 - get.value(card);
            },
            ai2(target) {
              const player2 = get.player();
              return get.attitude(player2, target);
            }
          }).forResult();
          event.result.skill_popup = false;
        },
        async content(event, trigger, player) {
          const {
            cards: cards2,
            targets: [target]
          } = event, suit = get.suit(cards2[0]);
          await target.logSkill("ciren", player);
          await player.give(cards2, target);
          const result = await target.chooseToGive(player, `\u4EA4\u7ED9${get.translation(player)}\u53E6\u4E00\u5F20${get.translation(suit)}\u724C\uFF0C\u5426\u5219\u5176\u6478\u4E00\u5F20\u724C`, "he").set("filterCard", (card) => {
            const { player: player2, preCards, suit: suit2 } = get.event();
            return !preCards.includes(card) && get.suit(card) == suit2;
          }).set("ai", (card) => {
            const { player: player2, att } = get.event(), value = get.value(card);
            if (value <= 0 && att <= 0) {
              return 10;
            }
            if (value > 15 && att > 0) {
              return 10;
            }
            return 0;
          }).set("att", get.attitude(target, player)).set("preCards", cards2).set("suit", suit).forResult();
          if (!(result == null ? void 0 : result.bool)) {
            await player.draw();
          }
        }
      }
    }
  },
  zhancai: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.getStorage("youtan").length;
    },
    prompt() {
      const num = get.player().getStorage("youtan").length;
      return `\u6478${get.cnNumber(num)}\u5F20\u724C\uFF0C\u7136\u540E\u79FB\u53BB\u4E00\u4E2A\u8BB0\u5F55\u7684\u82B1\u8272`;
    },
    manualConfirm: true,
    async content(event, trigger, player) {
      var _a;
      const skill = "youtan";
      await player.draw(player.getStorage(skill).length);
      const list = player.getStorage(skill);
      if (!(list == null ? void 0 : list.length)) {
        return;
      }
      const result = await player.chooseButton(["\u8DC3\u6E0A\uFF1A\u79FB\u53BB\u4E00\u4E2A\u82B1\u8272", [list.map((suit) => ["", "", `lukai_${suit}`]), "vcard"]], true).set("ai", (button) => {
        const player2 = get.player(), suit = button.link[2].slice(6);
        const num = player2.countCards("hs", (card) => {
          return get.suit(card) == suit && player2.hasValueTarget(card);
        });
        if (num > 0) {
          return 1 / num;
        }
        return 2;
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
        player.unmarkAuto(
          skill,
          result.links.map((i) => i[2].slice(6))
        );
        player.addTip(
          skill,
          `\u85CF\u94D7${player.getStorage(skill).map((i) => get.translation(i)).join("")}`
        );
      }
    },
    ai: {
      order: 9,
      combo: "youtan",
      result: {
        player(player) {
          return player.getStorage("youtan").filter((suit) => {
            return player.countCards("hs", (card) => {
              return get.suit(card) == suit && player.hasValueTarget(card);
            }) === 0;
          }).length;
        }
      }
    }
  },
  tenggu: {
    audio: 2,
    trigger: {
      player: "dying"
    },
    init(player, skill) {
      player.addExtraEquip(skill, "tengjia", true, (player2) => lib.card.tengjia);
    },
    onremove(player, skill) {
      player.removeExtraEquip(skill);
    },
    filter(event, player) {
      if (!event.reason || player.maxHp < 2) {
        return false;
      }
      const reason = event.reason;
      return reason.name == "damage" && !reason.hasNature("fire");
    },
    forced: true,
    async content(event, trigger, player) {
      await player.loseMaxHp();
      await player.recoverTo(player.maxHp);
    },
    mod: {
      targetEnabled(card, player, target) {
        var _a;
        if ((_a = get.subtypes(card)) == null ? void 0 : _a.includes("equip2")) {
          return false;
        }
      }
    },
    group: ["tenggu_tengjia", "tenggu_noequip"],
    subSkill: {
      noequip: {
        audio: "tenggu",
        trigger: {
          player: "equipBefore"
        },
        filter(event, player) {
          var _a;
          return (_a = get.subtypes(event.card)) == null ? void 0 : _a.includes("equip2");
        },
        forced: true,
        async content(event, trigger, player) {
          var _a, _b;
          trigger.cancel();
          if ((_a = trigger.cards) == null ? void 0 : _a.length) {
            const map = /* @__PURE__ */ new Map(), targets = [];
            for (const card of trigger.cards) {
              const owner = get.owner(card);
              if (owner) {
                targets.add(owner);
                map.set(owner, ((_b = map.get(owner)) != null ? _b : []).concat([card]));
              }
            }
            if (targets.length) {
              await game.loseAsync({
                map,
                targets,
                cards: trigger.cards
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
        }
      },
      tengjia: {
        trigger: {
          target: ["useCardToBefore", "shaBefore"],
          player: "damageBegin3"
        },
        equipSkill: true,
        forced: true,
        priority: 6,
        audio: "tenggu",
        logAudio(event) {
          return `tengjia${event.name == "damage" ? 2 : 1}.mp3`;
        },
        filter(event, player, name) {
          if (player.hasSkillTag("unequip2")) {
            return false;
          }
          const owner = event[event.name == "damage" ? "source" : "player"];
          if (owner == null ? void 0 : owner.hasSkillTag("unequip", false, {
            name: event.card ? event.card.name : null,
            target: player,
            card: event.card
          })) {
            return false;
          }
          if (name == "shaBefore") {
            return event.card.name == "sha" && !game.hasNature(event.card);
          }
          if (event.name == "damage") {
            return game.hasNature(event, "fire");
          }
          return ["wanjian", "nanman"].includes(event.card.name);
        },
        async content(event, trigger, player) {
          if (trigger.name == "damage") {
            trigger.num++;
          } else {
            trigger.cancel();
          }
        },
        ai: {
          effect: {
            target(card, player, target, current) {
              if (target.hasSkillTag("unequip2")) {
                return;
              }
              if (player.hasSkillTag("unequip", false, {
                name: card ? card.name : null,
                target,
                card
              }) || player.hasSkillTag("unequip_ai", false, {
                name: card ? card.name : null,
                target,
                card
              })) {
                return;
              }
              if (card.name == "nanman" || card.name == "wanjian") {
                return "zeroplayertarget";
              }
              if (card.name == "sha") {
                if (game.hasNature(card, "fire")) {
                  return 2;
                }
                if (player.hasSkill("zhuque_skill")) {
                  return 1.9;
                }
                if (!game.hasNature(card)) {
                  return "zeroplayertarget";
                }
              }
              if (get.tag(card, "fireDamage") && current < 0) {
                return 2;
              }
            }
          }
        }
      }
    }
  },
  dunyong: {
    audio: 2,
    trigger: {
      source: "damageBegin4",
      global: "dying"
    },
    filter(event, player) {
      if (event.name == "damage") {
        if (event.player == player || player.isMinMaxHp(true)) {
          return false;
        }
        return true;
      }
      return event.player.maxHp > 0;
    },
    priority: 1,
    forced: true,
    locked: false,
    logTarget: "player",
    async content(event, trigger, player) {
      const name = event.name;
      if (trigger.name == "damage") {
        await player.damage(trigger.num, "nosource", "nocard");
      } else {
        await player.draw(trigger.player.maxHp);
        player.addTip(name, "\u949D\u52C7 \u65E0\u9650\u5236");
        player.when({
          global: ["phaseBefore", "phaseAfter"]
        }).step(async (event2, trigger2, player2) => {
          player2.removeTip(name);
        }).assign({
          mod: {
            cardUsable: () => Infinity,
            targetInRange: () => true
          }
        });
      }
    }
  },
  bingling: {
    audio: 2,
    trigger: { player: ["useCardToPlayer"] },
    filter(event, player) {
      return event.card.name == "sha" && event.target.countDiscardableCards(player, "he") >= 2;
    },
    logTarget: "target",
    async cost(event, trigger, player) {
      const target = trigger.target;
      event.result = await player.discardPlayerCard(target, "he", get.prompt2(event.skill), 2).set("chooseonly", true).forResult();
    },
    async content(event, trigger, player) {
      await trigger.target.modedDiscard(event.cards, player);
      if (event.cards.length > 1) {
        const card = event.cards[0], cardx = event.cards[1];
        let num = 0;
        if (get.type2(card, false) == get.type2(cardx, false)) {
          await player.gain(event.cards, "gain2");
          num++;
        }
        if (get.suit(card, false) == get.suit(cardx, false)) {
          await player.recover();
          num++;
        }
        if (get.cardNameLength(card, false) == get.cardNameLength(cardx, false)) {
          await player.draw(get.cardNameLength(card));
          num++;
        }
        if (get.number(card, false) == get.number(cardx, false)) {
          await trigger.target.loseHp(trigger.target.getHp());
          num++;
        }
        if (num == 0) {
          await player.damage(1, "fire", "nosource");
        }
      }
    }
  },
  renjia: {
    trigger: {
      player: ["damageBegin3", "damageAfter"],
      source: ["damageSource"]
    },
    forced: true,
    filter(event, player, triggername) {
      if (triggername == "damageBegin3") {
        if (!event.hasNature()) {
          return game.getRoundHistory(
            "everything",
            (evt) => {
              return evt.name == "damage" && evt.player == player && !evt.hasNature();
            },
            0,
            false,
            event
          ).indexOf(event) < 2;
        }
        return event.hasNature("fire");
      }
      return event.hasNature();
    },
    async content(event, trigger, player) {
      if (event.triggername == "damageBegin3") {
        if (trigger.hasNature("fire")) {
          trigger.num++;
        } else {
          trigger.num--;
        }
      } else if (trigger.hasNature()) {
        await player.draw();
      }
    },
    group: ["renjia_gain"],
    subSkill: {
      gain: {
        trigger: { player: ["expandEquipBegin", "enableEquipBegin"] },
        forced: true,
        init(player, skill) {
          player.disableEquip(2);
        },
        onremove(player, skill) {
          player.enableEquip(2);
        },
        filter(event, player) {
          return event.slots.includes("equip2");
        },
        async content(event, trigger, player) {
          trigger.slots.remove("equip2");
          if (trigger.slots.length == 0) {
            trigger.cancel();
          }
        }
      }
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (get.tag(card, "fireDamage")) {
            return [1, 0, 1, -3];
          }
          if (!get.natureList(card).length && target.getRoundHistory("damage", (evt) => evt.hasNature()).length < 2) {
            return [1, -1];
          }
        }
      }
    }
  },
  yj_yanyu: {
    enable: ["phaseUse"],
    limited: true,
    lose: false,
    discard: false,
    selectCard: 2,
    check(card) {
      if (ui.selected.cards.some((cardx) => get.suit(cardx) == get.suit(card))) {
        return 0;
      }
      return 1;
    },
    filterCard: () => true,
    filter(event, player) {
      return player.countCards("h") >= 2;
    },
    filterTarget(card, player, target) {
      return target != player;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.showCards(event.cards);
      const card = get.cardPile2("tengjia"), suits = event.cards.map((card2) => get.suit(card2));
      if (card && event.targets[0].canEquip("tengjia", true)) {
        await event.targets[0].equip(card);
      } else {
        player.popup("\u676F\u5177");
      }
      player.addSkill("yj_yanyu_use");
      const targets = game.filterPlayer((curr) => curr != event.targets[0]);
      targets.forEach((curr) => {
        curr.markAuto("yj_yanyu_fire", suits);
        const list = curr.getStorage("yj_yanyu_source");
        list.add(player);
        curr.setStorage("yj_yanyu_source", list);
        curr.addSkill("yj_yanyu_fire");
      });
    },
    subSkill: {
      use: {
        forced: true,
        charlotte: true,
        trigger: { global: ["useCardAfter"] },
        filter(event, player) {
          if (!event.player.getStorage("yj_yanyu_source").includes(player)) {
            return false;
          }
          const suits = event.cards.map((card) => get.suit(card, false));
          return event.player.getStorage("yj_yanyu_fire").some((suit) => suits.includes(suit)) && ["basic", "trick", "equip"].includes(get.type2(event.card, false));
        },
        async content(event, trigger, player) {
          await player.draw();
        }
      },
      fire: {
        marktext: "\u7130",
        charlotte: true,
        intro: {
          name: "\u7130\u72F1",
          mark(dialog, storage, player) {
            const str = get.translation(storage).split("\u3001"), sources = get.translation(player.getStorage("yj_yanyu_source")).split("\u3001");
            dialog.addText(`${str}\u82B1\u8272\u7684\u624B\u724C\u9075\u5FAA:\u57FA\u672C\u724C:\u706B\u3010\u6740\u3011,\u9526\u56CA\u724C:\u706B\u653B,\u88C5\u5907\u724C:\u94C1\u7D22\u8FDE\u73AF\u4E14\u4F7F\u7528\u540E${sources}\u6478\u4E00\u5F20\u724C`);
          }
        },
        mod: {
          cardname(card, player, name) {
            const suits = player.getStorage("yj_yanyu_fire"), suit = get.suit(card);
            if (!suits.includes(suit)) {
              return;
            }
            if (get.type(name, null, false) == "basic") {
              return "sha";
            } else if (get.type2(name, false) == "trick") {
              return "huogong";
            } else if (get.type(name, null, false) == "equip") {
              return "tiesuo";
            }
          },
          cardnature(card, player) {
            const suits = player.getStorage("yj_yanyu_fire"), suit = get.suit(card, false);
            if (suits.includes(suit) && get.type(card, null, false) == "basic") {
              return "fire";
            }
          }
        }
      }
    },
    ai: {
      order: 10,
      result: {
        player: 1,
        target: -1
      }
    }
  },
  biancai: {
    trigger: { global: "phaseBegin" },
    async content(event, trigger, player) {
      const result = await player.judge().forResult();
      if (get.position(result == null ? void 0 : result.card, true) == "d") {
        await player.gain(result.card, "gain2");
      }
      if ((result == null ? void 0 : result.color) == "red") {
        const card = get.cardPile((card2) => get.type(card2) == "equip", "cardPile");
        await player.gain(card, "gain2");
      } else if ((result == null ? void 0 : result.color) == "black") {
        const card = get.cardPile((card2) => get.type(card2) == "equip", "discardPile");
        await player.gain(card, "gain2");
      } else {
        player.popup("\u676F\u5177");
      }
    }
  },
  cuiren: {
    enable: "phaseUse",
    usable: 1,
    position: "he",
    filterCard(card, player) {
      return get.type(card) == "equip" && lib.filter.cardDiscardable(card, player, "cuiren");
    },
    filter(event, player) {
      return player.hasCards("he", (card) => get.type(card) == "equip");
    },
    check(card) {
      if (["equip1", "equip2", "equip3", "equip4"].every((subtype) => get.subtypes(card).includes(subtype))) {
        return 0;
      }
      return 20 - get.value(card);
    },
    async content(event, trigger, player) {
      const types = get.subtypes(event.cards[0]);
      if (types.includes("equip1")) {
        player.addTempSkill("cuiren_effect1");
      }
      if (types.includes("equip2")) {
        player.addTempSkill("cuiren_effect2");
      }
      if (["equip3", "equip4"].some((subtype) => types.includes(subtype))) {
        player.addTempSkill("cuiren_effect3");
      }
    },
    ai: {
      order: 10,
      result: { player: 1 }
    },
    subSkill: {
      effect1: {
        charlotte: true,
        mark: true,
        intro: { content: "\u672C\u56DE\u5408\u4F60\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236" },
        mod: {
          targetInRange(card, player) {
            return true;
          },
          cardUsable(card, player) {
            return Infinity;
          }
        }
      },
      effect2: {
        charlotte: true,
        mark: true,
        intro: { content: "\u672C\u56DE\u5408\u4F60\u4F7F\u7528\u724C\u65E0\u6CD5\u88AB\u54CD\u5E94" },
        targetprompt2: (target) => {
          get.player();
          const card = get.card();
          if (get.type(card) == "trick" || get.type(card) == "basic" && !["shan", "tao", "jiu", "du"].includes(card.name)) {
            return "\u4E0D\u53EF\u54CD\u5E94";
          }
        },
        onChooseToUse(event) {
          event.targetprompt2.add(lib.skill.cuiren_effect2.targetprompt2);
        },
        onChooseTarget(event) {
          event.targetprompt2.add(lib.skill.cuiren_effect2.targetprompt2);
        },
        trigger: { player: "useCard" },
        forced: true,
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.players);
        },
        ai: {
          directHit_ai: true
        }
      },
      effect3: {
        intro: { content: "\u672C\u56DE\u5408\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u76EE\u6807\u65F6\uFF0C\u53EF\u4EE5\u591A\u6307\u5B9A\u4EFB\u610F\u4E2A\u76EE\u6807" },
        trigger: { player: "useCard2" },
        filter(event, player) {
          var _a;
          if (!["basic", "trick"].includes(get.type(event.card)) || !((_a = event.targets) == null ? void 0 : _a.length)) {
            return false;
          }
          return game.hasPlayer((current) => {
            if (event.targets.includes(current)) {
              return false;
            }
            return lib.filter.targetEnabled2(event.card, player, current) && lib.filter.targetInRange(event.card, player, current);
          });
        },
        async cost(event, trigger, player) {
          const targets = game.filterPlayer((current) => {
            if (trigger.targets.includes(current)) {
              return false;
            }
            return lib.filter.targetEnabled2(trigger.card, player, current) && lib.filter.targetInRange(trigger.card, player, current);
          });
          if (!(targets == null ? void 0 : targets.length)) {
            return;
          }
          event.result = await player.chooseTarget(`\u4E3A${get.translation(trigger.card)}\u989D\u5916\u6307\u5B9A\u4EFB\u610F\u76EE\u6807`).set("ai", (target) => {
            const player2 = get.player(), trigger2 = get.event().getTrigger();
            return get.effect(target, trigger2.card, player2, player2);
          }).set("targetx", targets).set("filterTarget", (card, player2, target) => {
            return get.event().targetx.includes(target);
          }).set("selectTarget", [1, Infinity]).forResult();
        },
        async content(event, trigger, player) {
          trigger.targets.addArray(event.targets);
        }
      }
    }
  },
  shenfeng: {
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return get.name(event.card) == "sha" && player.hasCards("he", (card) => get.type(card) == "equip") && event.target.isIn();
    },
    async cost(event, trigger, player) {
      const { target } = trigger;
      event.result = await player.chooseToDiscard(get.prompt2(event.skill, target), "he", (card) => {
        return get.type(card) == "equip";
      }).set("ai", (card) => {
        const { player: player2, goon } = get.event();
        if (!goon) {
          return 0;
        }
        if (get.name(card) == "muniu" && player2.countCards("h") > 3) {
          return 0;
        }
        return 6 - get.value(card);
      }).set("chooseonly", true).set("goon", get.attitude(player, target) <= 0).forResult();
    },
    logTarget: "target",
    async content(event, trigger, player) {
      var _a, _b, _c, _d;
      await player.discard(event.cards);
      const target = event.targets[0];
      const { card } = trigger;
      const result = await player.chooseButton([
        "\u795E\u950B\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879",
        [
          [
            ["damage", `\u4EE4${get.translation(card)}\u5BF9${get.translation(target)}\u4F24\u5BB3+1`],
            ["losehp", `\u4EE4${get.translation(card)}\u5BF9${get.translation(target)}\u9020\u6210\u7684\u4F24\u5BB3\u89C6\u4E3A\u5931\u53BB\u4F53\u529B`],
            ["discard", `\u4EE4${get.translation(target)}\u5F03\u7F6E\u4E24\u5F20\u724C`]
          ],
          "textbutton"
        ]
      ]).set("forced", true).set("filterButton", (button) => {
        const { target: target2 } = get.event();
        if (button.link == "discard") {
          return target2.hasCards("he");
        }
        return true;
      }).set("target", target).set("ai", (button) => {
        const { player: player2, target: target2 } = get.event();
        if (button.link == "discard") {
          return target2.hasCards("he") ? 2 : 0;
        }
        if (button.link == "damage") {
          return !target2.hasCards("he") ? 2.5 : 0.5;
        }
        return 1;
      }).forResult();
      if (!((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
        return;
      }
      if (result.links[0] == "damage") {
        const id = target.playerid;
        const map = trigger.customArgs;
        (_b = map[id]) != null ? _b : map[id] = {};
        (_d = (_c = map[id]).extraDamage) != null ? _d : _c.extraDamage = 0;
        map[id].extraDamage++;
      } else if (result.links[0] == "losehp") {
        player.addTempSkill(event.name + "_effect");
        player.markAuto(event.name + "_effect", [[card, target]]);
      } else {
        await target.chooseToDiscard(2, "he", true);
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        trigger: { source: "damageBefore" },
        forced: true,
        popup: false,
        filter(event, player) {
          if (!event.card) {
            return false;
          }
          return player.getStorage("shenfeng_effect").some(([card, target]) => event.card == card && target == event.player);
        },
        async content(event, trigger, player) {
          let list = player.getStorage(event.name).filter(([card, target]) => trigger.card == card && target == trigger.player);
          player.unmarkAuto(event.name, list);
          if (!player.getStorage(event.name).length) {
            player.removeSkill(event.name);
          }
          trigger.cancel();
          await trigger.player.loseHp(trigger.num);
        }
      }
    }
  },
  pyhuanling: {
    trigger: { player: ["phaseUseBegin", "damageEnd"] },
    filter(event, player) {
      return player.countCards("hes") > 0;
    },
    check(event, player) {
      return true;
    },
    init(player, skill) {
      if (!_status.bingzhuSkill) {
        const bingzhuSkill = {};
        Object.keys(lib.card).filter((name) => get.type(name) == "equip" && get.bingzhu(name).length).map((name) => get.bingzhu(name)).flat().forEach((name) => bingzhuSkill[name] = []);
        if (!_status.characterlist) {
          game.initCharacterList();
        }
        _status.characterlist.map((character) => {
          const names = get.characterSurname(character).map((info) => info.join("")).concat([get.rawName(character)]), skills2 = get.character(character, 3);
          names.forEach((name) => {
            if (bingzhuSkill[name]) {
              bingzhuSkill[name].addArray(skills2);
            }
          });
        });
        for (let name in bingzhuSkill) {
          bingzhuSkill[name] = bingzhuSkill[name].randomSort();
        }
        game.broadcastAll((bingzhuSkill2) => _status.bingzhuSkill = bingzhuSkill2, new Map(Object.entries(bingzhuSkill)));
      }
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard(get.prompt2(event.skill), lib.filter.cardRecastable, "he").set("ai", (card) => 10 - get.value(card)).forResult();
    },
    async content(event, trigger, player) {
      var _a, _b;
      await player.recast(event.cards);
      const suitx = get.suit(event.cards[0]);
      const card = get.cardPile((card2) => get.suit(card2) == suitx && get.type(card2) == "equip", "field");
      if (!card) {
        player.chat("\u8C01\u5077\u8D70\u4E86\u6211\u7684\u88C5\u5907\u724C\uFF01");
        return;
      }
      await player.gain(card, "gain2");
      const result = await player.chooseTarget("\u9009\u62E9\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u6280\u80FD").set("ai", (target2) => {
        const player2 = get.player();
        return get.attitude(player2, target2);
      }).set("forced", true).forResult();
      get.bingzhu(card).randomGet();
      if (!((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length)) {
        return;
      }
      const [target] = result.targets;
      const skills2 = get.bingzhu(card).map((name) => _status.bingzhuSkill.get(name)).flat().filter((skill) => !target.hasSkill(skill, null, false, false)).randomGets(3);
      if (!skills2.length) {
        player.chat("\u6CA1\u6709\u6280\u80FD\u55B5");
      } else {
        const result2 = await player.chooseButton([`\u9009\u62E9\u4E00\u4E2A\u6280\u80FD\u4EE4${get.translation(target)}\u83B7\u5F97`, [skills2, "skill"]]).set("ai", (button) => {
          return get.priority(button.link);
        }).set("forced", true).forResult();
        if ((_b = result2 == null ? void 0 : result2.links) == null ? void 0 : _b.length) {
          await target.addSkills(result2.links[0]);
        }
      }
      if (target != player) {
        await player.draw(
          target.getSkills(null, false, false).filter((skill) => {
            const info = get.info(skill);
            return info && !info.charlotte && get.skillInfoTranslation(skill, target).length;
          }).length
        );
      }
    }
  },
  pyshenduan: {
    trigger: {
      player: "useCardAfter"
    },
    init(player, skill) {
      player.storage.pyshenduan_effect = /* @__PURE__ */ new Map([
        [
          "equip1",
          async (player2) => {
            const card = get.autoViewAs({
              name: "sha",
              isCard: true
            });
            await player2.chooseUseTarget(card, false);
          }
        ],
        [
          "equip2",
          async (player2) => {
            await player2.gainMaxHp();
            await player2.recover();
          }
        ],
        [
          "equip3",
          async (player2) => {
            await player2.draw();
            player2.addMark("pyshenduan_max", 1, false);
          }
        ],
        [
          "equip4",
          async (player2) => {
            const targets = game.filterPlayer((curr) => curr != player2);
            await game.doAsyncInOrder(targets, async (target) => {
              await player2.discardPlayerCard(target, true, "he");
            });
          }
        ]
      ]);
      player.addSkill("pyshenduan_max");
    },
    check(event, player) {
      var _a;
      if (((_a = get.subtypes(event.card)) == null ? void 0 : _a.includes("equip4")) && game.countPlayer((curr) => curr != player && get.attitude(player, curr) > 0) - game.countPlayer((curr) => get.attitude(player, curr) < 0) > 0) {
        return false;
      }
      return true;
    },
    filter(event, player) {
      if (get.type(event.card) != "equip" || get.subtype(event.card) == "equip5") {
        return false;
      }
      const subtypes = player.getStorage("pyshenduan_used");
      return !get.subtypes(event.card).every((type) => subtypes.includes(type));
    },
    forced: true,
    async content(event, trigger, player) {
      const types = get.subtypes(trigger.card);
      const subtypes = (player.getStorage("pyshenduan_used") || []).addArray(types);
      player.markAuto("pyshenduan_used", subtypes);
      if (!player.hasSkill("pyshenduan_used", null, false, false)) {
        player.addTempSkill("pyshenduan_used");
      }
      for (let type of types) {
        await player.storage.pyshenduan_effect.get(type)(player);
      }
    },
    subSkill: {
      max: {
        charlotte: true,
        marktext: "\u795E\u953B",
        mark: true,
        intro: {
          name: "\u795E\u953B",
          mark(dialog, storage) {
            if (!storage) {
              dialog.addText("\u624B\u724C\u4E0A\u9650+0");
            } else {
              dialog.addText(`\u624B\u724C\u4E0A\u9650+${storage}`);
            }
          }
        },
        mod: {
          maxHandcard: function(player, num) {
            return num + player.countMark("pyshenduan_max");
          }
        }
      },
      used: {
        charlotte: true,
        marktext: "\u795E\u953B",
        onremove: true,
        intro: {
          name: "\u795E\u953B",
          mark(dialog, storage) {
            const text = storage.map((type) => `${get.translation(type)}`).join("\u3001");
            dialog.addText("\u795E\u953B\u4F7F\u7528\u8FC7\u7684\u7C7B\u578B:<br>");
            dialog.addText(text);
          }
        }
      }
    }
  },
  //爻袁术
  dcwangyao: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame",
      target: "useCardToTargeted"
    },
    filter(event, player) {
      var _a;
      if (event.name.startsWith("useCard")) {
        if (event.player == player) {
          return false;
        }
        if (((_a = event.card) == null ? void 0 : _a.name) != "sha" && get.type(event.card) != "trick") {
          return false;
        }
        return ["dcwangyao_marka", "dcwangyao_markb"].every((mark) => player.hasSkill(mark));
      }
      return event.name != "phase" || game.phaseNumber == 0;
    },
    async cost(event, trigger, player) {
      if (trigger.name.startsWith("useCard")) {
        const list = ["dcwangyao_marka", "dcwangyao_markb"].map((mark) => {
          const type = player.getStorage(mark, false);
          return [mark, "", type ? "\u9633" : "\u9634"];
        });
        const result = await player.chooseButton([
          "\u5984\u723B\uFF1A\u662F\u5426\u7FFB\u8F6C\u4E00\u679A\u723B\uFF1F",
          [
            list,
            (item, type, position, noclick, node) => {
              node = ui.create.buttonPresets.vcard(item, "vcard", position, noclick, node);
              node.owner = get.player();
              node._customintro = function(uiintro, evt) {
                var _a;
                const yao = (_a = node.owner) == null ? void 0 : _a.getStorage(node.link[2], false);
                uiintro.add(`${yao ? "\u9633" : "\u9634"}\u723B`);
              };
              return node;
            }
          ]
        ]).set("ai", (button) => {
          if (button.link[2] == true) {
            return 1;
          }
          return 2;
        }).forResult();
        if (result.bool) {
          event.result = {
            bool: true,
            cost_data: result.links[0]
          };
        }
      } else {
        event.result = {
          bool: true
        };
      }
    },
    async content(event, trigger, player) {
      if (trigger.name.startsWith("useCard")) {
        const [mark, trash, type] = event.cost_data;
        game.log(player, "\u7FFB\u8F6C\u4E86\u4E00\u679A", type, "\u723B");
        get.info(event.name).setType(player, mark, type != "\u9633");
        const list = ["dcwangyao_marka", "dcwangyao_markb"];
        if (player.getStorage(list[0], false) == player.getStorage(list[1], false)) {
          await player.draw();
        }
        return;
      }
      player.addSkill("dcwangyao_marka");
      player.addSkill("dcwangyao_markb");
    },
    setType(player, skill, type) {
      player.setStorage(skill, type);
      player.markSkill(skill);
      game.broadcastAll(
        (player2, skill2, type2) => {
          const color = type2 ? "black" : "white", bgColor = type2 ? "rgb(255, 255, 255)" : "rgba(1, 1, 1, 0.9)";
          const text = `<span style="color: ${color}">\u723B</span>`;
          if (player2.marks[skill2]) {
            player2.marks[skill2].firstChild.style.backgroundColor = bgColor;
            player2.marks[skill2].firstChild.innerHTML = text;
          }
        },
        player,
        skill,
        type
      );
    },
    subSkill: {
      marka: {
        init(player, skill) {
          get.info("dcwangyao").setType(player, skill, true);
        },
        mark: true,
        marktext: "\u723B",
        intro: {
          content(storage, player) {
            const color = storage ? "gold" : "gray", name = storage ? "\u9633" : "\u9634";
            return `\u6B64\u723B\u4E3A<span style="color: ${color}">${name}\u723B</span>`;
          }
        },
        onremove: true
      },
      markb: {
        init(player, skill) {
          get.info("dcwangyao").setType(player, skill, false);
        },
        mark: true,
        marktext: "\u723B",
        intro: {
          content(storage, player) {
            const color = storage ? "gold" : "gray", name = storage ? "\u9633" : "\u9634";
            return `\u6B64\u723B\u4E3A<span style="color:${color}">${name}\u723B</span>`;
          }
        },
        onremove: true
      }
    }
  },
  dczengua: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget: lib.filter.notMe,
    filterCard: true,
    async content(event, trigger, player) {
      const target = event.target;
      const result = await player.chooseButton(
        [
          `\u731C\u6D4B${get.translation(target)}\u624B\u724C\u4E2D\u67D0\u79CD\u7C7B\u578B\u7684\u724C\u662F\u5426\u4E3A\u5168\u573A\u6700\u591A`,
          [
            ["basic", "trick", "equip"].map((type2) => {
              return ["", "", `caoying_${type2}`];
            }),
            "vcard"
          ],
          [
            [
              ["isMax", "\u5168\u573A\u6700\u591A"],
              ["notMax", "\u4E0D\u4E3A\u6700\u591A"]
            ],
            "tdnodes"
          ]
        ],
        2,
        true
      ).set("filterButton", (button) => {
        var _a;
        if ((_a = ui.selected.buttons) == null ? void 0 : _a.length) {
          return typeof button.link == "string";
        }
        return typeof button.link != "string";
      }).set("complexSelect", true).set("ai", (button) => {
        return Math.random();
      }).forResult();
      if (!result.bool) {
        return;
      }
      const type = result.links[0][2].slice(8), isMax = result.links[1] == "isMax";
      const count = (current) => current.countCards("h", (card) => get.type2(card) == type), bool = !game.hasPlayer((current) => {
        return count(current) > count(target);
      });
      if (isMax == bool) {
        player.popup("\u6D17\u5177", "wood");
        if (!target.countGainableCards(player, "h", (card) => get.type2(card) == type)) {
          return;
        }
        await player.gainPlayerCard(target, "h", true).set("filterButton", (button) => {
          return get.type2(button.link) == get.event().cardType;
        }).set("cardType", type);
      } else {
        player.popup("\u676F\u5177", "fire");
        await target.draw();
        const list = ["dcwangyao_marka", "dcwangyao_markb"].map((mark) => {
          const type2 = player.getStorage(mark, false);
          return [mark, "", type2 ? "\u9633" : "\u9634"];
        });
        if (!list.every((info) => {
          return typeof player.storage[info[0]] == "boolean";
        })) {
          return;
        }
        const result2 = await player.chooseButton(
          [
            "\u8C2E\u5366\uFF1A\u7FFB\u8F6C\u4E00\u679A\u723B",
            [
              list,
              (item, type2, position, noclick, node) => {
                node = ui.create.buttonPresets.vcard(item, "vcard", position, noclick, node);
                node.owner = get.player();
                node._customintro = function(uiintro, evt) {
                  var _a;
                  const yao = (_a = node.owner) == null ? void 0 : _a.getStorage(node.link[2], false);
                  uiintro.add(`${yao ? "\u9633" : "\u9634"}\u723B`);
                };
                return node;
              }
            ]
          ],
          true
        ).set("ai", (button) => {
          if (button.link[2] == true) {
            return 1;
          }
          return 2;
        }).forResult();
        if (result2.bool) {
          const [mark, trash, type2] = result2.links[0];
          game.log(player, "\u7FFB\u8F6C\u4E86\u4E00\u679A", type2, "\u723B");
          get.info("dcwangyao").setType(player, mark, type2 != "\u9633");
        }
      }
    },
    ai: {
      order: 5,
      result: {
        target(player, target) {
          if (target.countCards("h") < 2 || !game.hasPlayer((current) => {
            return current != target && current.countCards("h") > target.countCards("h") / 2;
          })) {
            return 2 * get.sgnAttitude(player, target);
          }
          return 0;
        },
        player: -1
      }
    }
  },
  dckanghui: {
    audio: 2,
    forced: true,
    trigger: {
      player: "damageBegin3"
    },
    filter(event, player) {
      if (event.source == player) {
        return false;
      }
      const list = ["dcwangyao_marka", "dcwangyao_markb"];
      return list.every((mark) => {
        if (typeof player.storage[mark] != "boolean") {
          return false;
        }
        return player.getStorage(mark, false) == false;
      });
    },
    async content(event, trigger, player) {
      trigger.num++;
    },
    mod: {
      maxHandcard(player, num) {
        const list = ["dcwangyao_marka", "dcwangyao_markb"];
        if (list.every((mark) => player.getStorage(mark, false))) {
          return num + 2;
        }
      }
    },
    ai: {
      combo: "dcwangyao"
    }
  },
  //张奂
  dcyiju: {
    audio: 2,
    trigger: { target: "useCardToPlayered" },
    forced: true,
    filter(event, player) {
      return event.player != player && event.targets.length == 1 && player.countDiscardableCards(player, "he");
    },
    async content(event, trigger, player) {
      await player.chooseToDiscard(`\u4E49\u62D2\uFF1A\u8BF7\u5F03\u7F6E\u4E00\u5F20\u724C`, "he", true).set("ai", (card) => {
        const player2 = get.player();
        if (player2.hasSkill("dcshuguo", null, false, false)) {
          return Math.max(...game.filterPlayer2((target) => player2.canUse(card, target, true, false)).map((target) => get.effect_use(target, card, player2, player2)));
        }
        return 6 - get.value(card);
      });
    },
    ai: {
      neg: true,
      combo: "dcshuguo"
    }
  },
  dcshuguo: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      return game.hasGlobalHistory("cardMove", (evt) => {
        if (evt.type !== "discard") {
          return false;
        }
        return evt.cards2.someInD("d");
      });
    },
    async content(event, trigger, player) {
      var _a;
      const cards2 = [], cards22 = [];
      game.checkGlobalHistory("cardMove", (evt) => {
        if (evt.type !== "discard") {
          return false;
        }
        const cardsx = evt.cards2.filterInD("d");
        if (cardsx.length) {
          cards2.addArray(cardsx);
          if (evt.player !== player) {
            cards22.addArray(cardsx);
          }
        }
      });
      const goon = () => cards2.some((card) => player.hasUseTarget(card) && get.position(card) == "d");
      while (goon()) {
        const result = await player.chooseButton([
          "\u620D\u56FD\uFF1A\u8BF7\u9009\u62E9\u8981\u4F7F\u7528\u7684\u724C",
          [
            cards2.map((card) => [
              card,
              (() => {
                return cards22.includes(card) ? "\u5176\u4ED6\u89D2\u8272" : "";
              })()
            ]),
            (item, type, position, noclick, node) => {
              node = ui.create.buttonPresets.card(item[0], type, position, noclick);
              game.createButtonCardsetion(item[1], node);
              return node;
            }
          ]
        ]).set("filterButton", (button) => {
          return get.event().canUse.includes(button.link);
        }).set("ai", (button) => {
          return get.player().getUseValue(button.link);
        }).set(
          "canUse",
          cards2.filter((card) => player.hasUseTarget(card) && get.position(card) == "d")
        ).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
          const card = result.links[0];
          cards2.remove(card);
          await player.chooseUseTarget(card, true);
          if (cards22.includes(card)) {
            break;
          }
        } else {
          break;
        }
      }
      if (!player.isMaxHandcard(true)) {
        await player.draw(Math.min(cards2.length, 5));
      }
    }
  },
  //张燕
  dcqiaolve: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      var _a;
      if (!((_a = event.targets) == null ? void 0 : _a.length) || !event.isFirstTarget) {
        return false;
      }
      return event.targets.some((target) => {
        if (target == player || !target.countGainableCards(player, "he")) {
          return false;
        }
        return game.getAllGlobalHistory("useCard", (evt) => evt.targets.includes(target) && evt.card.name == event.card.name).indexOf(event.getParent()) == 0;
      });
    },
    async cost(event, trigger, player) {
      const targets = trigger.targets.filter((target) => {
        if (target == player || !target.countGainableCards(player, "he")) {
          return false;
        }
        return game.getAllGlobalHistory("useCard", (evt) => evt.targets.includes(target) && evt.card.name == trigger.card.name).indexOf(trigger.getParent()) == 0;
      });
      if (targets.length > 1) {
        event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
          const { targets: targets2 } = get.event();
          return targets2 == null ? void 0 : targets2.includes(target);
        }).set("targets", targets).set("ai", (target) => {
          const player2 = get.player();
          return get.effect(target, { name: "shunshou_copy2" }, player2, player2);
        }).forResult();
      } else {
        event.result = await player.chooseBool(get.prompt2(event.skill, targets)).set("choice", get.effect(targets[0], { name: "shunshou_copy2" }, player, player) > 0).forResult();
        event.result.targets = targets;
      }
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      await player.gainPlayerCard(target, "he", true);
    }
  },
  dchanjie: {
    audio: 2,
    trigger: { global: "phaseBegin" },
    filter(event, player) {
      return player != event.player && event.player.hp >= player.hp && player.countCards("hs", { color: "black" });
    },
    direct: true,
    clearTime: true,
    async content(event, trigger, player) {
      var _a;
      const list = get.inpileVCardList((info) => {
        if (info[0] == "delay") {
          return false;
        }
        return get.tag({ name: info[2] }, "damage") && player.countCards("hs", (card2) => {
          if (get.color(card2) != "black") {
            return false;
          }
          const vcard = get.autoViewAs({ name: info[2], nature: info[3] }, [card2]);
          return player.canUse(vcard, trigger.player, false);
        }) > 0;
      });
      if (!list.length) {
        return;
      }
      const result = await player.chooseButton([get.prompt2(event.name, trigger.player), [list, "vcard"]]).set("ai", (button) => {
        const { player: player2, sourcex: target } = get.event();
        const card2 = player2.getCards("hs", { color: "black" }).maxBy((card3) => {
          const vcard = get.autoViewAs({ name: button.link[2], nature: button.link[3] }, [card3]);
          if (player2.canUse(vcard, target, false)) {
            return get.effect_use(target, vcard, player2, player2);
          }
          return 0;
        });
        if (!card2) {
          return 0;
        }
        return get.effect_use(target, card2, player2, player2);
      }).set("sourcex", trigger.player).forResult();
      if (!((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
        return;
      }
      const card = {
        name: result.links[0][2],
        nature: result.links[0][3]
      };
      const prompt = `\u64BC\u6377\uFF1A\u662F\u5426\u5C06\u4E00\u5F20\u9ED1\u8272\u624B\u724C\u5F53\u505A${get.translation(card)}\u5BF9${get.translation(trigger.player)}\u4F7F\u7528\uFF1F`;
      game.broadcastAll(
        (card2, prompt2) => {
          lib.skill.dchanjie_backup.viewAs = card2;
          lib.skill.dchanjie_backup.prompt = prompt2;
        },
        card,
        prompt
      );
      const next = player.chooseToUse();
      next.set("openskilldialog", prompt);
      next.set("norestore", true);
      next.set("addCount", false);
      next.set("onlyTarget", trigger.player);
      next.set("_backupevent", "dchanjie_backup");
      next.set("custom", {
        add: {},
        replace: { window() {
        } }
      });
      next.set("logSkill", event.name);
      next.backup("dchanjie_backup");
      event.result = await next.forResult();
    },
    subSkill: {
      backup: {
        filterCard(card) {
          return get.itemtype(card) == "card" && get.color(card) == "black";
        },
        position: "hs",
        selectCard: 1,
        check: (card) => 7 - get.value(card),
        filterTarget(card, player, target) {
          const { onlyTarget } = get.event();
          return target == onlyTarget && lib.filter.targetEnabled.apply(this, arguments);
        },
        async precontent(event) {
          delete event.result.skill;
        },
        log: false,
        popname: true
      }
    }
  },
  //伍孚
  dchuairen: {
    audio: 2,
    enable: "chooseToUse",
    filter(event, player) {
      return get.inpileVCardList((info) => {
        return get.type(info[2]) == "basic";
      }).some((card) => {
        return player.hasCard((cardx) => {
          if (get.type(cardx) !== "equip") {
            return false;
          }
          return event.filterCard({ name: card[2], nature: card[3], storage: { dchuairen: true }, cards: [cardx] }, player, event);
        }, "e");
      });
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          return get.type(info[2]) == "basic";
        }).filter((card) => {
          return player.hasCard((cardx) => {
            if (get.type(cardx) !== "equip") {
              return false;
            }
            return event.filterCard({ name: card[2], nature: card[3], storage: { dchuairen: true }, cards: [cardx] }, player, event);
          }, "e");
        });
        return ui.create.dialog("\u6000\u5203", [list, "vcard"]);
      },
      filter(button, player) {
        const evt = get.event().getParent();
        return evt.filterCard({ name: button.link[2], nature: button.link[3], storage: { dchuairen: true } }, player, evt);
      },
      check(button) {
        if (get.event().type != "phase") {
          return 1;
        }
        return _status.event.player.getUseValue({ name: button.link[2], nature: button.link[3], storage: { dchuairen: true } });
      },
      backup(links, player) {
        return {
          audio: "dchuairen",
          filterCard: { type: "equip" },
          popname: true,
          check(card) {
            return 6 - get.value(card);
          },
          position: "e",
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            storage: { dchuairen: true }
          },
          async precontent(event, trigger, player2) {
            const cards2 = event.result.cards, card = event.result.card, strs = cards2.map((i) => get.cardDescription(i, player2));
            event.getParent().addCount = false;
            if (strs.some((str) => str.includes(`\u3010${get.translation(card.name)}\u3011`))) {
              await player2.draw(2);
            }
            if (!player2.countCards("e", (card2) => !cards2.includes(card2))) {
              event.getParent().set("oncard", () => {
                _status.event.baseDamage++;
              });
            }
          }
        };
      },
      prompt(links, player) {
        return "###\u6000\u5203###\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u5F53\u4F5C" + (get.translation(links[0][3]) || "") + "\u3010" + get.translation(links[0][2]) + "\u3011\u4F7F\u7528";
      }
    },
    mod: {
      cardUsable(card, player, num) {
        var _a;
        if ((_a = card.storage) == null ? void 0 : _a.dchuairen) {
          return Infinity;
        }
      }
    },
    locked: false,
    hiddenCard(player, name) {
      return lib.inpile.includes(name) && get.type(name) == "basic" && player.countCards("e");
    },
    ai: {
      fireAttack: true,
      respondSha: true,
      skillTagFilter(player, tag, arg) {
        if (arg == "respond" || !player.countCards("e")) {
          return false;
        }
      },
      order(item, player = _status.event.player) {
        if (player && get.event().type == "phase") {
          let max = 0, names = get.inpileVCardList((info) => {
            return get.type(info[2]) == "basic";
          });
          names = names.map((namex) => {
            return { name: namex[2], nature: namex[3], storage: { dchuairen: true } };
          });
          names.forEach((card) => {
            if (player.getUseValue(card) > 0) {
              let temp = get.order(card);
              max = temp > max ? temp : max;
            }
          });
          if (max > 0) {
            max *= 0.9;
          }
          return max;
        }
        return 0.5;
      },
      result: {
        player(player) {
          if (get.event().dying) {
            return get.attitude(player, get.event().dying);
          }
          return 1;
        }
      }
    },
    subSkill: {
      backup: {}
    }
  },
  dcchizei: {
    audio: 2,
    trigger: {
      player: "damageBegin3"
    },
    filter(event, player) {
      var _a;
      return ((_a = event.source) == null ? void 0 : _a.isIn()) && player.canCompare(event.source, true);
    },
    logTarget: "source",
    check(event, player) {
      return get.attitude(player, event.source) < 0;
    },
    async content(event, trigger, player) {
      let num = 0;
      while (true) {
        const next = player.chooseToCompare(trigger.source);
        if (!next.fixedResult) {
          next.fixedResult = {};
        }
        next.fixedResult[player.playerid] = get.cards()[0];
        const result = await next.forResult();
        if (result.bool) {
          if (!player.canCompare(trigger.source, true)) {
            return;
          }
          num++;
          const result2 = await player.chooseBool(`\u662F\u5426\u7EE7\u7EED\u4E0E${get.translation(trigger.source)}\u62FC\u70B9\uFF1F\uFF08\u5DF2\u8D62${num}\u6B21\uFF09`).set("choice", Math.random() > 0.7).forResult();
          if (!result2.bool) {
            return;
          }
        } else {
          if (num > 0) {
            await player.chooseToDiscard("he", num, true);
          }
          return;
        }
      }
    }
  },
  dczhonge: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget: lib.filter.notMe,
    filterCard(card, player) {
      return player.countCards("h") > player.maxHp;
    },
    selectCard() {
      const player = get.player();
      if (player.countCards("h") <= player.maxHp) {
        return [0, 1];
      }
      return player.countCards("h") - player.maxHp;
    },
    allowChooseAll: true,
    async content(event, trigger, player) {
      var _a;
      if (!((_a = event.cards) == null ? void 0 : _a.length)) {
        await player.drawTo(player.maxHp);
      }
      const target = event.target, targets = [player, target];
      const map = await game.chooseAnyOL(targets, get.info(event.name).chooseControl, [targets]).forResult();
      let list = [];
      for (const i of targets) {
        const result = map.get(i);
        i.popup(result.control);
        list.push(result.control);
      }
      list.sort((a, b) => a === "\u6478\u724C" ? -1 : 1);
      const bool = list[0] != list[1];
      for (const i of list) {
        for (const current of targets) {
          if (i == "\u6478\u724C") {
            await current.draw();
            if (bool && current == player) {
              await current.draw();
            }
          } else {
            const sha = new lib.element.VCard({ name: "sha", isCard: true }), aim = current === player ? target : player;
            if (current.isIn() && current.canUse(sha, aim, false)) {
              current.line(aim);
              await current.useCard(sha, aim, false, "noai");
            }
            if (bool && current == player) {
              const sha2 = new lib.element.VCard({ name: "sha", isCard: true });
              if (current.isIn() && current.canUse(sha2, aim, false)) {
                current.line(aim);
                await current.useCard(sha2, aim, false, "noai");
              }
            }
          }
        }
      }
    },
    chooseControl(player, targets, eventId) {
      const str = get.translation(targets[0] == player ? targets[1] : targets[0]);
      return player.chooseControl("\u6478\u724C", "\u51FA\u6740").set("prompt", `\u5FE0\u9537\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879\u4E0E${str}\u4F9D\u6B21\u6267\u884C`).set("prompt2", `\u82E5\u4F60\u4E0E\u5176\u9009\u62E9\u7684\u9009\u9879\u4E0D\u540C\uFF0C${get.translation(targets[0])}\u6267\u884C\u65F6\u989D\u5916\u6267\u884C\u4E00\u904D`).set("ai", () => {
        if (get.event().att > 0) {
          return "\u6478\u724C";
        }
        return Math.random() > 0.3 ? "\u51FA\u6740" : "\u6478\u724C";
      }).set("att", Math.max(get.attitude(targets[0], targets[1]), get.attitude(targets[1], targets[0]))).set("id", eventId).set("_global_waiting", true);
    },
    ai: {
      order: 3,
      result: {
        target(player, target) {
          return get.effect(target, { name: "sha" }, player, target) + 1;
        },
        player(player, target) {
          return player.maxHp - player.countCards("h");
        }
      }
    }
  },
  dcjuekai: {
    audio: 2,
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "fire",
    manualConfirm: true,
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      if (typeof get.skillCount("dczhonge") == "number" && get.skillCount("dczhonge") >= 1) {
        delete player.getStat("skill")["dczhonge"];
        game.log(player, "\u91CD\u7F6E\u4E86\u6280\u80FD", "#g\u3010\u5FE0\u9537\u3011");
      }
      player.addTempSkill("dcjuekai_effect", "phaseChange");
      for (const target of game.players) {
        if (target.getHistory("gain", (evt) => {
          return evt.getParent("phaseUse") == event.getParent("phaseUse", true);
        }).length) {
          player.line(target, "green");
          target.addTempSkill("dcjuekai_fengyin", "phaseChange");
        }
      }
    },
    ai: {
      combo: "dczhonge",
      order: 1,
      result: {
        player(player) {
          var _a;
          if (!((_a = player.getStat("skill")) == null ? void 0 : _a["dczhonge"])) {
            return 0;
          }
          return 1;
        }
      }
    },
    subSkill: {
      effect: {
        trigger: {
          global: ["gainAfter", "loseAsyncAfter"]
        },
        charlotte: true,
        direct: true,
        async content(event, trigger, player) {
          var _a;
          for (const target of game.players) {
            if (!target.hasSkill("dcjuekai_fengyin") && trigger.getg && ((_a = trigger.getg(target)) == null ? void 0 : _a.length)) {
              player.line(target, "green");
              target.addTempSkill("dcjuekai_fengyin", "phaseChange");
            }
          }
        }
      },
      fengyin: {
        charlotte: true,
        onremove: true,
        mark: true,
        marktext: "\u5FFE",
        intro: {
          content: "\u672C\u9636\u6BB5\u65E0\u6CD5\u4F7F\u7528\u624B\u724C"
        },
        mod: {
          cardEnabled2(card) {
            if (get.position(card) == "h") {
              return false;
            }
          }
        }
      }
    }
  },
  //修爵裴秀
  xjzhitu: {
    mod: {
      targetInRange(card, player, target) {
        if (player.getStorage("xjzhitu").includes(get.number(card))) {
          return true;
        }
      }
    },
    trigger: {
      target: "useCardToTarget",
      player: "useCard"
    },
    forced: true,
    locked: false,
    filter(event, player) {
      const number = get.number(event.card);
      if (typeof number !== "number") {
        return false;
      }
      const storage = player.getStorage("xjzhitu"), bool = !storage.includes(number);
      if (event.name == "useCard") {
        return bool || storage.filter((num) => num > 0).length >= 13;
      }
      return bool;
    },
    async content(event, trigger, player) {
      const storage = player.getStorage(event.name), { card } = trigger, number = get.number(card);
      if (trigger.name == "useCard" && storage.filter((num) => num > 0).length >= 13) {
        trigger.directHit.addArray(game.players);
        game.log(card, "\u4E0D\u80FD\u88AB\u54CD\u5E94");
      }
      if (!storage.includes(number)) {
        player.markAuto(event.name, [number]);
        player.storage[event.name].sort((a, b) => a - b);
        player.markSkill(event.name);
        await player.draw();
      }
    },
    onremove: true,
    intro: { content: "\u5DF2\u8BB0\u5F55\u70B9\u6570\uFF1A$" }
  },
  dcxiujue: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => get.info("dcxiujue").filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return player.canCompare(target);
    },
    async content(event, trigger, player) {
      const { target } = event;
      const result = await player.chooseToCompare(target).forResult();
      const { winner } = result;
      if (winner) {
        const cards2 = [result.player, result.target].filterInD("d").filter((card) => winner.hasUseTarget(card));
        while (cards2.length) {
          const card = cards2.shift();
          await game.delayx();
          const { bool } = await winner.chooseUseTarget(true, card, false).set("filterTarget", function(card2, player2, target2) {
            let evt = _status.event;
            if (_status.event.name == "chooseTarget") {
              evt = evt.getParent();
            }
            if (!evt.dcxiujue_target.includes(target2)) {
              return false;
            }
            return lib.filter.targetEnabledx(card2, player2, target2);
          }).set("dcxiujue_target", [player, target]).forResult();
          if (!bool) {
            break;
          }
        }
      } else {
        await game.asyncDraw([player, target]);
      }
    },
    ai: {
      order: 6.5,
      result: {
        target(player, target) {
          const hs = player.getCards("h").sort((a, b) => {
            return get.number(b) - get.number(a);
          });
          const ts = target.getCards("h").sort((a, b) => {
            return get.number(b) - get.number(a);
          });
          if (!hs.length || !ts.length) {
            return 0;
          }
          if (get.number(hs[0]) > get.number(ts[0]) || get.number(hs[0]) - ts.length >= 9 + Math.min(2, player.hp / 2)) {
            return get.sgnAttitude(player, target);
          }
          return 0;
        }
      }
    }
  },
  //复爵裴秀
  fjzhitu: {
    audio: 2,
    trigger: {
      player: "useCard2"
    },
    filter(event, player) {
      const { card, targets } = event;
      if (!["basic", "trick"].includes(get.type(card)) || lib.skill.xunshi.isXunshi(card)) {
        return false;
      }
      const info = get.info(card);
      if (info.allowMultiple == false) {
        return false;
      }
      if (targets && targets.length == 1) {
        return game.hasPlayer((current) => !targets.includes(current) && lib.filter.targetEnabled2(card, player, current) && (get.distance(player, current) == get.distance(player, targets[0]) || get.distance(player, current) <= 1 && targets.includes(player)));
      }
      return false;
    },
    async cost(event, trigger, player) {
      const { card, targets } = trigger;
      const prompt2 = `\u4E3A${get.translation(card)}\u589E\u52A0\u4EFB\u610F\u4E2A\u4F60\u4E0E\u5176\u8DDD\u79BB\u4E3A${!targets.includes(player) ? get.distance(player, targets[0]) : 1}\u7684\u76EE\u6807`;
      event.result = await player.chooseTarget(
        get.prompt(event.skill),
        (card2, player2, target) => {
          const { card: cardx, targets: targets2 } = get.event();
          return !targets2.includes(target) && lib.filter.targetEnabled2(cardx, player2, target) && (get.distance(player2, target) == get.distance(player2, targets2[0]) || get.distance(player2, target) <= 1 && targets2.includes(player2));
        },
        [1, Infinity]
      ).set("prompt2", prompt2).set("ai", (target) => {
        const { card: card2, player: player2 } = get.event();
        return get.effect(target, card2, player2, player2);
      }).set("card", card).set("targets", targets).forResult();
    },
    async content(event, trigger, player) {
      trigger.targets.addArray(event.targets);
      game.log(event.targets, "\u4E5F\u6210\u4E3A\u4E86", trigger.card, "\u7684\u76EE\u6807");
    }
  },
  dcfujue: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return true;
    },
    manualConfirm: true,
    async content(event, trigger, player) {
      const num = player.countCards("h") - 5;
      if (num > 0) {
        await player.chooseToDiscard({ position: "h", selectCard: num, forced: true, allowChooseAll: true });
      } else if (num < 0) {
        await player.draw({ num: -num });
      }
      if (player.canMoveCard()) {
        await player.moveCard();
      }
      const lose = player.hasHistory("lose", (evt) => evt.getParent(3) == event);
      const bool1 = lose && player.hasHistory("gain", (evt) => evt.getParent(2) == event);
      const bool2 = game.getGlobalHistory("everything", (evt) => evt.name == "equip" && evt.player == player && evt.getParent(2) == event).length && lose;
      if (bool1 || bool2) {
        player.addTempSkill(event.name + "_effect");
        player.addMark(event.name + "_effect", 1, false);
        player.addTempSkill(event.name + "_effect2");
      }
    },
    ai: {
      expose: 0.2,
      order(item, player) {
        if (player.countCards("he") > 4) {
          return 0.5;
        }
        return 9;
      },
      result: {
        player: 1
      }
    },
    subSkill: {
      effect2: {
        charlotte: true,
        mark: true,
        forced: true,
        trigger: { player: "useCard" },
        intro: { content: "\u4F7F\u7528\u4E0B\u4E00\u5F20\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94" },
        async content(event, trigger, player) {
          player.removeSkill(event.name);
          trigger.directHit.addArray(game.players);
          game.log(trigger.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
        }
      },
      effect: {
        charlotte: true,
        onremove: true,
        intro: {
          content: `\u672C\u56DE\u5408\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB-#`
        },
        mod: {
          globalFrom(from, to, current) {
            return current - from.countMark("dcfujue_effect");
          }
        }
      }
    }
  },
  //传械马钧
  chuanxie: {
    trigger: { global: "useCard" },
    filter(event, player) {
      return player.getStorage("chuanxie")[0] === get.suit(event.card);
    },
    forced: true,
    async content(event, trigger, player) {
      const [suit, current, gain] = Array.from({ length: 3 }).map((_, num) => player.getStorage("chuanxie")[num]);
      player.unmarkAuto("chuanxie", [suit]);
      player.markAuto("chuanxie", [suit]);
      player.popup(current);
      game.log(player, "\u5C06", "#g\u3010\u4F20\u68B0\u3011", "\u7684\u9996\u4E2A\u82B1\u8272\u6539\u4E3A\u4E86", "#y" + get.translation(current));
      const card = get.cardPile2((card2) => get.suit(card2) === gain);
      if (gain) {
        player.gain(card, "gain2");
      }
    },
    mod: {
      aiOrder(player, card, num) {
        if (get.suit(card) === player.getStorage("chuanxie")[0]) {
          return num + 10;
        }
      }
    },
    group: "chuanxie_init",
    subSkill: {
      init: {
        audio: "chuanxie",
        trigger: {
          global: "phaseBefore",
          player: "enterGame"
        },
        filter(event, player) {
          return event.name !== "phase" || game.phaseNumber === 0;
        },
        forced: true,
        async content(event, trigger, player) {
          let suits = ["spade", "heart", "diamond", "club"];
          const result = await player.chooseButton(
            [
              '###\u4F20\u68B0\uFF1A\u8BF7\u9009\u62E9\u4E00\u4E2A\u82B1\u8272###<div class="text center">\u4F20\u68B0\u82B1\u8272\u987A\u5E8F\uFF1A' + suits.slice().map((suit) => get.translation(suit)).join("|") + "</div>",
              [suits.map((i) => ["", "", "lukai_" + i]), "vcard"]
            ],
            true
          ).set("ai", () => 1 + Math.random()).forResult();
          if (result.bool) {
            const suitx = result.links[0][2].slice("lukai_".length);
            player.popup(suitx);
            game.log(player, "\u5C06", "#g\u3010\u4F20\u68B0\u3011", "\u7684\u9996\u4E2A\u82B1\u8272\u6539\u4E3A\u4E86", "#y" + get.translation(suitx));
            while (suits[0] !== suitx) {
              const suit = suits[0];
              suits.remove(suit);
              suits.push(suit);
            }
            player.markAuto("chuanxie", suits);
          }
        }
      }
    },
    intro: {
      markcount: (suits) => get.translation(suits[0]),
      content: (suits) => "\u5F53\u524D\u987A\u5E8F\uFF1A" + suits.map((suit) => get.translation(suit)).join("|")
    }
  },
  yjqiaosi: {
    trigger: {
      source: "damageSource",
      player: "damageEnd"
    },
    filter(event, player) {
      return player.getStorage("chuanxie").length > 2;
    },
    usable: 1,
    async cost(event, trigger, player) {
      const result = await player.chooseButton([get.prompt2(event.skill), [[3, 1].map((i) => ["", "", "lukai_" + player.getStorage("chuanxie")[i]]), "vcard"]]).set("ai", () => 1 + Math.random()).forResult();
      if (result.bool) {
        result.cost_data = result.links[0][2].slice("lukai_".length);
      }
      event.result = result;
    },
    async content(event, trigger, player) {
      player.popup(event.cost_data);
      game.log(player, "\u5C06", "#g\u3010\u4F20\u68B0\u3011", "\u7684\u9996\u4E2A\u82B1\u8272\u6539\u4E3A\u4E86", "#y" + get.translation(event.cost_data));
      while (player.getStorage("chuanxie").indexOf(event.cost_data) !== 0) {
        const suit = player.getStorage("chuanxie")[0];
        player.unmarkAuto("chuanxie", [suit]);
        player.markAuto("chuanxie", [suit]);
      }
    },
    ai: { combo: "chuanxie" }
  },
  //奇巧马钧
  yuliao: {
    trigger: { global: ["loseAfter", "loseAsyncAfter", "cardsDiscardAfter"] },
    filter(event, player) {
      var _a;
      if (player.hasSkill("yuliao_used") || player.getExpansions("yuliao").length >= 8) {
        return false;
      }
      return (_a = event.getd()) == null ? void 0 : _a.someInD("od");
    },
    async cost(event, trigger, player) {
      const result = await player.chooseButton(["###" + get.prompt(event.skill) + '###<div class="text center">\u5C06\u5176\u4E2D\u4E00\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A', trigger.getd().filterInD("od")]).set("ai", (button) => get.value(button.link)).forResult();
      if (result.bool) {
        result.cards = result.links;
      }
      event.result = result;
    },
    async content(event, trigger, player) {
      player.addTempSkill("yuliao_used", ["phaseBefore", "phaseChange", "phaseAfter"]);
      const next = player.addToExpansion(event.cards, "gain2");
      next.gaintag.add("yuliao");
      await next;
    },
    marktext: "\u6750",
    intro: {
      name2: "\u6750",
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      var cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile(cards2);
      }
    },
    group: "yuliao_dying",
    subSkill: {
      used: { charlotte: true },
      dying: {
        audio: "yuliao",
        trigger: { player: "dying" },
        filter(event, player) {
          return player.getExpansions("yuliao").length > 0;
        },
        prompt2(event, player) {
          const cards2 = player.getExpansions("yuliao");
          return "\u5C06" + get.translation(cards2) + "\u7F6E\u5165\u5F03\u724C\u5806\uFF0C\u7136\u540E\u6478" + get.cnNumber(cards2.length) + "\u5F20\u724C";
        },
        async content(event, trigger, player) {
          const cards2 = player.getExpansions("yuliao");
          await player.loseToDiscardpile({ cards: cards2 });
          await player.draw(cards2.length);
        }
      }
    }
  },
  qiqiao: {
    enable: "phaseUse",
    filter(event, player) {
      if (player.getExpansions("yuliao").filter((card) => ["basic", "trick", "equip"].includes(get.type2(card))).length < 2) {
        return false;
      }
      return game.hasPlayer((target) => lib.skill.qiqiao.filterTarget(null, player, target));
    },
    filterTarget(card, player, target) {
      return target.getVCards("e").length;
    },
    chooseButton: {
      dialog(event, player) {
        const [target] = event.result.targets;
        const dialog = ui.create.dialog("\u5947\u5DE7\uFF1A\u8BF7\u9009\u62E9" + get.translation(target) + "\u88C5\u5907\u533A\u7684\u4E00\u5F20\u724C\u548C\u4F60\u8981\u79FB\u53BB\u7684\u201C\u6750\u201D");
        dialog.add('<div class="text center">' + get.translation(target) + "\u7684\u88C5\u5907\u533A</div>");
        dialog.add([target.getVCards("e"), "vcard"]);
        dialog.add('<div class="text center">\u4F60\u7684\u201C\u6750\u201D</div>');
        dialog.add(player.getExpansions("yuliao"));
        return dialog;
      },
      filter(button, player) {
        const bool = Boolean(ui.selected.buttons.length);
        if (bool !== player.getExpansions("yuliao").includes(button.link)) {
          return false;
        }
        return !bool || ["basic", "trick", "equip"].includes(get.type2(button.link));
      },
      check(button) {
        const player = get.player(), [target] = get.event().getParent().result.targets;
        return 114514 + get.attitude(player, target) * get.value(button.link.cards || [], target);
      },
      select: 3,
      backup(links, player) {
        return {
          audio: "qiqiao",
          target: get.event().result.targets[0],
          filterTarget(card, player2, target) {
            return target === lib.skill.qiqiao_backup.target;
          },
          delay: 0,
          effect: links,
          selectTarget: -1,
          async content(event, trigger, player2) {
            const [card, ...lose] = lib.skill.qiqiao_backup.effect;
            await player2.loseToDiscardpile(lose);
            const target = event.target, types = lose.slice().map((i) => get.type2(i)), typeList = ["basic", "trick", "equip"];
            target.addSkill("qiqiao_effect");
            const listx = target.storage["qiqiao_effect"].find((list) => list[0] === card);
            if (listx) {
              for (let i = 0; i < typeList.length; i++) {
                if (types.includes(typeList[i])) {
                  listx[1][i] += lose.filter((j) => get.type2(j) === typeList[i]).length;
                }
              }
            } else {
              let list = [0, 0, 0];
              for (let i = 0; i < typeList.length; i++) {
                if (types.includes(typeList[i])) {
                  list[i] += lose.filter((j) => get.type2(j) === typeList[i]).length;
                }
              }
              target.storage["qiqiao_effect"].push([card, list]);
            }
            target.markSkill("qiqiao_effect");
          }
        };
      },
      prompt(links) {
        const [card, ...lose] = links, str = get.translation(get.event().result.targets[0]);
        return "###\u5947\u5DE7\uFF1A\u4EE4" + str + "\u76F4\u5230" + get.translation(card) + '\u79BB\u5F00\u88C5\u5907\u533A\u524D###<span class="text left">' + [
          ["basic", "\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1"],
          ["trick", "\u4F7F\u7528\u9526\u56CA\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94"],
          ["equip", get.translation(card) + "\u79BB\u5F00\u88C5\u5907\u533A\u540E\u6478\u4E24\u5F20\u724C"]
        ].filter((list) => {
          return lose.map((i) => get.type2(i)).includes(list[0]);
        }).map((list) => "\u203B" + list[1]) + "</span>";
      }
    },
    ai: {
      combo: "yuliao",
      order: 10,
      result: {
        player(player, target) {
          if (target.hasSkill("qiqiao_effect")) {
            return 0;
          }
          return get.attitude(player, target) * Math.max(0, ...target.getVCards("e").map((card) => (card.cards || []).reduce((sum, i) => sum + get.value(i))));
        }
      }
    },
    subSkill: {
      backup: {},
      effect: {
        charlotte: true,
        onremove: true,
        init: (player, skill) => player.storage[skill] = player.storage[skill] || [],
        intro: {
          content(storage) {
            return storage.map((map) => {
              const [card, list] = map;
              return "\u203B" + get.translation(card) + "\u79BB\u5F00\u88C5\u5907\u533A\u524D\uFF1A<br>" + [
                [list[0], "\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+" + list[0]],
                [list[1], "\u4F7F\u7528\u9526\u56CA\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94"],
                [list[2], get.translation(card) + "\u79BB\u5F00\u88C5\u5907\u533A\u540E\u6478" + get.cnNumber(list[2] * 2) + "\u5F20\u724C"]
              ].filter((listx) => listx[0] > 0).map((listx) => "<li>" + listx[1]).join("<br>");
            }).join("<br>");
          }
        },
        audio: "qiqiao",
        trigger: {
          player: ["useCard", "loseAfter"],
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        filter(event, player) {
          var _a;
          const storage = player.storage["qiqiao_effect"];
          if (!(storage == null ? void 0 : storage.length)) {
            return false;
          }
          if (event.name === "useCard") {
            return get.type2(event.card) === "trick" && storage.some((list) => list[1][1] > 0);
          }
          const evt = event.getl(player);
          return (_a = evt == null ? void 0 : evt.es) == null ? void 0 : _a.some((card) => storage.some((list) => {
            var _a2;
            return ((_a2 = evt.vcard_map.get(card)) == null ? void 0 : _a2.cardid) === list[0].cardid;
          }));
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          if (trigger.name === "useCard") {
            player.logSkill(event.name);
            game.log(trigger.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
            trigger.directHit.addArray(game.players);
          } else {
            const storage = player.storage[event.name], evt = trigger.getl(player);
            const lists = storage.filter((list) => evt.es.some((card) => {
              var _a;
              return ((_a = evt.vcard_map.get(card)) == null ? void 0 : _a.cardid) === list[0].cardid;
            }));
            const sum = lists.reduce((sum2, list) => sum2 + list[1][2] * 2, 0);
            if (sum > 0) {
              player.logSkill(event.name);
              await player.draw(sum);
            }
            player.unmarkAuto(event.name, lists);
            if (!player.storage[event.name].length) {
              player.removeSkill(event.name);
            }
          }
        },
        mod: {
          cardUsable(card, player, num) {
            if (card.name === "sha") {
              return num += player.storage["qiqiao_effect"].reduce((sum, list) => sum + list[1][0], 0);
            }
          }
        },
        ai: {
          directHit_ai: true,
          skillTagFilter(player, tag, arg) {
            const storage = player.storage["qiqiao_effect"];
            return (arg == null ? void 0 : arg.card) && get.type2(arg.card) === "trick" && (storage == null ? void 0 : storage.some((list) => list[1][1] > 0));
          }
        }
      }
    }
  },
  yanxie: {
    enable: "phaseUse",
    filter(event, player) {
      const cards2 = player.getExpansions("yuliao").map((i) => get.type2(i));
      return cards2.length > 1 && cards2.length !== cards2.unique().length;
    },
    chooseButton: {
      dialog(event, player) {
        const [target] = event.result.targets;
        const dialog = ui.create.dialog("\u7814\u68B0\uFF1A\u8BF7\u9009\u62E9\u8981\u91CD\u94F8\u7684\u201C\u6599\u201D");
        dialog.add(player.getExpansions("yuliao"));
        return dialog;
      },
      filter(button) {
        return !ui.selected.buttons.length || get.type2(button.link) === get.type2(ui.selected.buttons[0].link);
      },
      check(button) {
        return 1 + Math.random();
      },
      select: 2,
      backup(links, player) {
        return {
          audio: "yanxie",
          delay: 0,
          effect: links,
          async content(event, trigger, player2) {
            const cards2 = lib.skill.yanxie_backup.effect;
            await player2.loseToDiscardpile(cards2);
            await player2.draw(cards2.length);
            const card = get.cardPile2((card2) => get.type(card2) === "equip", "random");
            if (card) {
              await player2.gain(card, "gain2");
            }
          }
        };
      },
      prompt(links) {
        return '###\u7814\u68B0###<div class="text center">\u91CD\u94F8' + get.translation(links) + "\uFF0C\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u88C5\u5907\u724C</div>";
      }
    },
    ai: {
      combo: "yuliao",
      order: 7,
      result: { player: 1 }
    },
    group: "yanxie_zhijian",
    subSkill: {
      backup: {},
      zhijian: {
        audio: "yanxie",
        inherit: "zhijian",
        prompt: "\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u7F6E\u5165\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u88C5\u5907\u533A",
        async content(event, trigger, player) {
          event.target.equip(event.cards[0]);
        },
        filter(event, player) {
          return player.hasCards("he", { type: "equip" });
        },
        position: "he"
      }
    }
  },
  //星董卓
  xiongjin: {
    audio: 2,
    trigger: { global: "phaseUseBegin" },
    filter(event, player) {
      return !player.getStorage("xiongjin_used").includes((event.player === player).toString());
    },
    logTarget: "player",
    prompt2(event, player) {
      const goon = event.player === player;
      return (goon ? "" : "\u4EE4\u5176") + "\u6478" + get.cnNumber(Math.min(4, Math.max(1, player.getDamagedHp()))) + "\u5F20\u724C\uFF0C\u672C\u56DE\u5408\u7684\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C" + (goon ? "\u5F03\u7F6E\u6240\u6709\u975E\u57FA\u672C\u724C" : "\u5176\u5F03\u7F6E\u6240\u6709\u57FA\u672C\u724C");
    },
    async content(event, trigger, player) {
      var _a, _b;
      const target = trigger.player;
      const goon = target === player;
      player.addTempSkill("xiongjin_used", "roundStart");
      player.markAuto("xiongjin_used", [goon.toString()]);
      player.addTempSkill("xiongjin_effect");
      (_b = (_a = player.storage).xiongjin_effect_target) != null ? _b : _a.xiongjin_effect_target = [];
      player.storage.xiongjin_effect_target.add(target);
      target.markAuto("xiongjin_effect", [goon ? "nobasic" : "basic"]);
      target.draw(Math.min(4, Math.max(1, player.getDamagedHp())));
      if (target != player) {
        player.addExpose(0.2);
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      },
      effect: {
        charlotte: true,
        onremove(player, skill) {
          player.storage.xiongjin_effect_target.forEach((target) => {
            target.unmarkAuto(skill, target.storage[skill]);
          });
          delete player.storage.xiongjin_effect_target;
        },
        intro: {
          markcount: () => 0,
          content(storage) {
            if (storage.length > 1) {
              return "\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u5F03\u7F6E\u6240\u6709\u724C";
            }
            return "\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u5F03\u7F6E\u6240\u6709" + (storage[0] === "basic" ? "\u57FA\u672C" : "\u975E\u57FA\u672C") + "\u724C";
          }
        },
        trigger: { global: "phaseDiscardBegin" },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const targets = player.storage.xiongjin_effect_target;
          if (targets == null ? void 0 : targets.length) {
            for (const target of targets.sortBySeat()) {
              const storage = target.getStorage("xiongjin_effect");
              const cards2 = target.getCards("he", (card) => {
                if (!lib.filter.cardDiscardable(card, target)) {
                  return false;
                }
                const type = get.type(card);
                return type === "basic" && storage.includes("basic") || type !== "basic" && storage.includes("nobasic");
              });
              if (cards2.length) {
                target.discard(cards2);
              }
            }
          }
        }
      }
    }
  },
  zhenbian: {
    audio: 2,
    trigger: { global: ["loseAfter", "cardsDiscardAfter", "loseAsyncAfter"] },
    filter(event, player) {
      var _a, _b;
      if (event.name.indexOf("lose") === 0) {
        if (event.getlx === false || event.position !== ui.discardPile) {
          return false;
        }
      } else if (((_b = (_a = event.getParent()) == null ? void 0 : _a.relatedEvent) == null ? void 0 : _b.name) == "useCard") {
        return false;
      }
      return event.cards.length;
    },
    forced: true,
    async content(event, trigger, player) {
      if (trigger.cards.some((card) => !player.getStorage("zhenbian").includes(get.suit(card, false)))) {
        player.markAuto(
          "zhenbian",
          trigger.cards.reduce((list, card) => list.add(get.suit(card, false)), [])
        );
        player.storage.zhenbian.sort((a, b) => lib.suit.indexOf(b) - lib.suit.indexOf(a));
        player.addTip("zhenbian", get.translation("zhenbian") + player.getStorage("zhenbian").reduce((str, suit) => str + get.translation(suit), ""));
      }
      if (player.getStorage("zhenbian").length >= 4 && player.maxHp < 8) {
        player.unmarkSkill("zhenbian");
        await player.gainMaxHp();
        await player.draw();
      }
    },
    intro: {
      content: "\u5DF2\u8BB0\u5F55\u82B1\u8272$",
      onunmark(storage, player) {
        delete player.storage.zhenbian;
        player.removeTip("zhenbian");
      }
    },
    mod: { maxHandcardBase: (player) => player.maxHp },
    onremove: (player, skill) => player.removeTip(skill)
  },
  baoxi: {
    audio: 2,
    group: ["baoxi_juedou", "baoxi_sha"],
    //同时机沟槽技能改个翻译方便区分
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      },
      backup: {
        filterCard: (card) => get.itemtype(card) === "card",
        filterTarget: lib.filter.targetEnabled,
        check(card) {
          const player = get.player();
          if (player.maxHp <= 1) {
            return 0;
          }
          return player.getUseValue(get.autoViewAs(get.info("baoxi_backup").viewAs, [card]), false) - get.value(card);
        },
        log: false,
        async precontent(event, trigger, player) {
          player.logSkill("baoxi");
          player.loseMaxHp();
          player.addTempSkill("baoxi_used", "roundStart");
          player.markAuto("baoxi_used", [event.result.card.name]);
        }
      },
      juedou: {
        trigger: { global: ["loseAfter", "cardsDiscardAfter", "loseAsyncAfter"] },
        filter(event, player) {
          if (player.getStorage("baoxi_used").includes("juedou")) {
            return false;
          }
          if (event.name.indexOf("lose") === 0 && (event.getlx === false || event.position !== ui.discardPile)) {
            return false;
          }
          return event.cards.filter((card) => get.type(card) === "basic").length > 1 && player.hasCard((card) => {
            return _status.connectMode || player.hasUseTarget(get.autoViewAs({ name: "juedou" }, [card]), false);
          }, "h");
        },
        direct: true,
        async content(event, trigger, player) {
          game.broadcastAll(() => lib.skill.baoxi_backup.viewAs = { name: "juedou" });
          const next = player.chooseToUse();
          next.set("openskilldialog", "\u66B4\u88AD\uFF1A\u662F\u5426\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u4F5C\u3010\u51B3\u6597\u3011\u4F7F\u7528\uFF1F");
          next.set("norestore", true);
          next.set("_backupevent", "baoxi_backup");
          next.set("custom", {
            add: {},
            replace: { window: function() {
            } }
          });
          next.backup("baoxi_backup");
          next.set("addCount", false);
        }
      },
      sha: {
        trigger: { global: ["loseAfter", "cardsDiscardAfter", "loseAsyncAfter"] },
        filter(event, player) {
          if (player.getStorage("baoxi_used").includes("sha")) {
            return false;
          }
          if (event.name.indexOf("lose") === 0 && (event.getlx === false || event.position !== ui.discardPile)) {
            return false;
          }
          return event.cards.filter((card) => get.type(card) !== "basic").length > 1 && player.hasCard((card) => {
            return _status.connectMode || player.hasUseTarget(get.autoViewAs({ name: "sha" }, [card]), false);
          }, "h");
        },
        direct: true,
        async content(event, trigger, player) {
          game.broadcastAll(() => lib.skill.baoxi_backup.viewAs = { name: "sha" });
          const next = player.chooseToUse();
          next.set("openskilldialog", "\u66B4\u88AD\uFF1A\u662F\u5426\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u4F5C\u3010\u6740\u3011\u4F7F\u7528\uFF1F");
          next.set("norestore", true);
          next.set("_backupevent", "baoxi_backup");
          next.set("custom", {
            add: {},
            replace: { window: function() {
            } }
          });
          next.backup("baoxi_backup");
          next.set("addCount", false);
        }
      }
    }
  },
  //向秀
  mpmiaoxi: {
    audio: 2,
    enable: "phaseUse",
    usable(skill, player) {
      return 1 + (player.hasSkill(skill + "_rewrite", null, null, false) ? 1 : 0);
    },
    filterCard: true,
    position: "h",
    filterTarget(card, player, target) {
      return target.countCards("h") && target != player;
    },
    discard: false,
    lose: false,
    delay: false,
    async content(event, trigger, player) {
      const target = event.target;
      const carda = event.cards[0];
      const result = await player.choosePlayerCard(target, "h", true).forResult();
      if (result.bool) {
        const cardb = result.cards[0];
        player.$throw(carda);
        target.$throw(cardb);
        game.log(player, "\u5C55\u793A\u4E86", player, "\u7684", carda, "\u548C", target, "\u7684", cardb);
        await player.showCards([carda, cardb], get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u5999\u6790\u3011");
        if (get.color(carda) == get.color(cardb)) {
          await player.gain(cardb, "gain2");
        }
        if (get.suit(carda) == get.suit(cardb)) {
          await target.loseHp();
        }
        if (get.number(carda) == get.number(cardb) && !player.hasSkill("mpmiaoxi_rewrite", null, null, false)) {
          player.addTempSkill("mpmiaoxi_rewrite");
        }
      }
    },
    ai: {
      order: 5,
      result: {
        target: -1
      }
    },
    subSkill: { rewrite: { charlotte: true } }
  },
  mpsijiu: {
    audio: 2,
    trigger: {
      player: "phaseEnd"
    },
    filter(event, player) {
      return game.hasPlayer((current) => {
        if (current == player) {
          return false;
        }
        return current.getHistory("lose", (evt) => {
          let evtx = evt.getParent();
          if (!evtx.getg) {
            return false;
          }
          var cards2 = evtx.getg(player);
          if (!cards2.length) {
            return false;
          }
          var cards22 = evt.cards2;
          for (var card of cards22) {
            if (cards2.includes(card)) {
              return true;
            }
          }
          return false;
        }).length > 0;
      });
    },
    frequent: true,
    async content(event, trigger, player) {
      await player.draw();
      const result = await player.chooseTarget("\u662F\u5426\u89C2\u770B\u4E00\u540D\u89D2\u8272\u7684\u624B\u724C\uFF1F", function(card, player2, target) {
        return target != player2 && target.countCards("h");
      }).set("ai", (target) => {
        return 11 - get.attitude(get.player(), target);
      }).forResult();
      if (result.bool) {
        const target = result.targets[0];
        await player.viewHandcards(target);
      }
    }
  },
  //马钧
  gongqiao: {
    createCard(type) {
      if (!_status.postReconnect.gongqiao) {
        _status.postReconnect.gongqiao = [
          function(list) {
            for (const type2 of list) {
              lib.skill.gongqiao.createCard(type2);
            }
          },
          []
        ];
      }
      _status.postReconnect.gongqiao[1].add(type);
      if (!lib.card[`gongqiao_${type}`]) {
        lib.translate[`gongqiao_${type}`] = "\u5DE5\u5DE7";
        const card = {
          derivation: "yj_majun",
          fullskin: true,
          image: "image/card/majun_gongqiao.png",
          type,
          ai: { basic: { equipValue: 2 } },
          originalType: type,
          cardPrompt(card2) {
            let str = `\u539F\u672C\u662F\u4E00\u5F20${get.translation(this.originalType)}\u724C\u3002`, subtypes = get.subtypes(card2);
            if (subtypes == null ? void 0 : subtypes.length) {
              str = `${str.slice(0, -1)}\uFF0C\u88AB\u7F6E\u5165\u4E86${subtypes.map((i) => `${get.translation(i)}\u680F`).join("\u3001")}\u3002`;
            }
            return str;
          },
          async onLose(event, trigger, player) {
            event.cards.forEach((card2) => {
              card2.fix();
              ui.discardPile.appendChild(card2);
              game.log(card2, "\u88AB\u7F6E\u5165\u4E86\u5F03\u724C\u5806");
            });
            if (event.getParent(2).name == "gain") {
              const remove = event.getParent(2).cards.filter((card2) => card2[card2.cardSymbol] == event.card);
              event.getParent(2).cards.removeArray(remove);
            }
          }
        };
        lib.translate[`gongqiao_${type}_info`] = `\u539F\u672C\u662F\u4E00\u5F20${get.translation(type)}\u724C\u3002`;
        lib.card[`gongqiao_${type}`] = card;
        game.finishCard(`gongqiao_${type}`);
      }
    },
    video(player, info) {
      for (const type of info[0]) {
        lib.skill.gongqiao.createCard(type);
      }
    },
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    locked: false,
    filter(event, player) {
      if (!player.countCards("h")) {
        return false;
      }
      for (let i = 0; i <= 5; i++) {
        if (player.hasEquipableSlot(i)) {
          return true;
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("###\u5DE5\u5DE7###\u4F60\u53EF\u5C06\u4E00\u5F20\u624B\u724C\u7F6E\u4E8E\u4F60\u7684\u4EFB\u610F\u88C5\u5907\u680F\u5185\uFF08\u53EF\u66FF\u6362\u539F\u88C5\u5907\u724C\uFF09");
      },
      chooseControl(event, player) {
        const choices = [];
        for (let i = 0; i <= 5; i++) {
          if (player.hasEquipableSlot(i)) {
            choices.push(`equip${i}`);
          }
        }
        choices.push("cancel2");
        return choices;
      },
      check() {
        const player = get.player(), num = [5, 3, 4, 1, 2].find((index) => player.hasEmptySlot(index));
        if (num) {
          return `equip${num}`;
        }
        return "cancel2";
      },
      backup(result, player) {
        return {
          audio: "gongqiao",
          slot: result.control,
          filterCard: true,
          position: "h",
          discard: false,
          lose: false,
          delay: false,
          prepare: "throw",
          async content(event, trigger, player2) {
            const type = get.type2(event.cards[0]);
            const list = [type];
            game.addVideo("skill", player2, ["gongqiao", [list]]);
            game.broadcastAll(
              (player3, list2) => {
                for (const type2 of list2) {
                  lib.skill.gongqiao.createCard(type2);
                }
              },
              player2,
              list
            );
            const card = get.autoViewAs({ name: `gongqiao_${type}` }, event.cards);
            card.subtypes = [lib.skill.gongqiao_backup.slot];
            await player2.equip(card);
          },
          ai1(card) {
            const player2 = get.player();
            if (player2.hasCard((cardx) => {
              return get.type2(cardx, false) === get.type2(card, false);
            }, "e")) {
              return 7 - get.value(card);
            }
            return 15 - get.value(card);
          },
          ai2: () => 1
        };
      },
      prompt(result, player) {
        return `\u9009\u62E9\u4E00\u5F20\u624B\u724C\u7F6E\u5165${get.translation(result.control)}\u680F`;
      }
    },
    mod: {
      maxHandcard(player, num) {
        if (player.hasCard((card) => {
          return get.type2(card, false) === "equip";
        }, "e")) {
          return num + 3;
        }
      }
    },
    ai: {
      order: 10,
      result: {
        player: 1
      }
    },
    group: ["gongqiao_basic", "gongqiao_trick"],
    subSkill: {
      backup: {},
      basic: {
        trigger: { player: "useCard1" },
        forced: true,
        popup: false,
        filter(event, player) {
          return get.type2(event.card, false) === "basic" && player.hasCard((card) => {
            return get.type2(card, false) === "basic";
          }, "e");
        },
        async content(event, trigger, player) {
          trigger.baseDamage++;
          game.log(player, "\u4F7F\u7528\u7684", trigger.card, "\u724C\u9762\u6570\u503C+1");
        }
      },
      trick: {
        audio: "gongqiao",
        trigger: { player: "useCardAfter" },
        forced: true,
        filter(event, player) {
          const type = get.type2(event.card, false);
          if (player.hasHistory(
            "useCard",
            (evt) => {
              return evt !== event && get.type2(evt.card, false) === type;
            },
            event
          )) {
            return false;
          }
          return player.hasCard((card) => {
            return get.type2(card, false) === "trick";
          }, "e");
        },
        async content(event, trigger, player) {
          await player.draw();
        }
      }
    }
  },
  jingyi: {
    audio: 2,
    trigger: { player: "equipAfter" },
    forced: true,
    filter(event, player, name, card) {
      const subtypes = get.subtypes(card);
      return !player.getStorage("jingyi_used").some((i) => subtypes.includes(i));
    },
    getIndex(event, player) {
      var _a;
      return (_a = event.cards) != null ? _a : [];
    },
    async content(event, trigger, player) {
      const card = event.indexedData, subtypes = get.subtypes(card);
      player.addTempSkill(event.name + "_used");
      if (subtypes == null ? void 0 : subtypes.length) {
        player.markAuto(event.name + "_used", subtypes);
      }
      const num = player.getCards("e").reduce((sum, card2) => {
        const num2 = card2.viewAs ? card2.cards.length : 1;
        return sum + num2;
      }, 0);
      if (num > 0) {
        await player.draw(num);
      }
      if (player.countCards("he") > 0) {
        await player.chooseToDiscard(2, "he", true);
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  //新谋郭嘉
  xianmou: {
    mark: true,
    marktext: "\u262F",
    zhuanhuanji(player, skill) {
      player.storage[skill] = !player.storage[skill];
      player.changeSkin({ characterName: "yj_sb_guojia" }, "yj_sb_guojia" + (player.storage[skill] ? "_shadow" : ""));
    },
    intro: {
      content(storage) {
        if (!storage) {
          return "\u4F60\u5931\u53BB\u8FC7\u724C\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u724C\u5806\u9876\u4E94\u5F20\u724C\u5E76\u83B7\u5F97\u81F3\u591AX\u5F20\u724C\uFF0C\u82E5\u672A\u83B7\u5F97X\u5F20\u724C\u5219\u83B7\u5F97\u3016\u9057\u8BA1\u3017\u76F4\u5230\u518D\u53D1\u52A8\u6B64\u9879\uFF08X\u4E3A\u4F60\u672C\u56DE\u5408\u5931\u53BB\u724C\u6570\uFF09";
        }
        return "\u4F60\u5931\u53BB\u8FC7\u724C\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u4E00\u540D\u89D2\u8272\u624B\u724C\u5E76\u5F03\u7F6E\u5176\u4E2D\u81F3\u591AX\u5F20\u724C\uFF0C\u82E5\u5F03\u7F6EX\u5F20\u724C\u5219\u4F60\u8FDB\u884C\u4E00\u6B21\u3010\u95EA\u7535\u3011\u5224\u5B9A\uFF08X\u4E3A\u4F60\u672C\u56DE\u5408\u5931\u53BB\u724C\u6570\uFF09";
      }
    },
    audio: 2,
    audioname: ["yj_sb_guojia_shadow"],
    trigger: {
      global: "phaseEnd"
    },
    filter(event, player) {
      return player.getHistory("lose", (evt) => evt.cards2 && evt.cards2.length).length;
    },
    getNum(player) {
      let num = 0;
      player.getHistory("lose", (evt) => {
        if (evt.cards2) {
          num += evt.cards2.length;
        }
      });
      return num;
    },
    async cost(event, trigger, player) {
      var _a;
      let num = (_a = get.info(event.skill)) == null ? void 0 : _a.getNum(player);
      if (player.storage[event.skill]) {
        event.result = await player.chooseTarget(get.prompt(event.skill), `\u89C2\u770B\u4E00\u540D\u89D2\u8272\u624B\u724C\u5E76\u5F03\u7F6E\u5176\u4E2D\u81F3\u591A${num}\u5F20\u724C`, function(card, player2, target) {
          return target.countCards("h");
        }).set("ai", function(target) {
          const player2 = _status.event.player;
          return get.effect(target, { name: "guohe_copy2" }, player2, player2);
        }).forResult();
      } else {
        event.result = await player.chooseBool(get.prompt(event.skill), `\u89C2\u770B\u724C\u5806\u9876\u4E94\u5F20\u724C\u5E76\u83B7\u5F97\u81F3\u591A${num}\u5F20\u724C`).forResult();
      }
      event.result.cost_data = num;
    },
    async content(event, trigger, player) {
      var _a, _b;
      let num = event.cost_data;
      player.changeZhuanhuanji(event.name);
      if (player.storage[event.name]) {
        player.addAdditionalSkills(event.name, []);
        let cards2 = game.cardsGotoOrdering(get.cards(5)).cards;
        const result = await player.chooseButton([`\u662F\u5426\u83B7\u5F97\u81F3\u591A${num}\u5F20\u724C\uFF1F`, cards2], [1, num]).set("ai", function(button) {
          if (ui.selected.buttons.length + 1 >= _status.event.maxNum) {
            return 0;
          }
          return get.value(button.link);
        }).set("maxNum", num).forResult();
        if (result.bool) {
          await player.gain(result.links, "gain2");
          cards2.removeArray(result.links);
        }
        await game.cardsGotoPile(cards2.reverse(), "insert");
        if (!result.bool || result.links.length < num) {
          await player.addAdditionalSkills(event.name, (_a = get.info(event.name)) == null ? void 0 : _a.derivation);
        }
      } else {
        const target = event.targets[0];
        const result = await player.discardPlayerCard(target, "h", `\u662F\u5426\u5F03\u7F6E${get.translation(target)}\u81F3\u591A${num}\u5F20\u724C?`, [1, num], "visible").set("ai", function(button) {
          if (ui.selected.buttons.length + 1 >= _status.event.maxNum) {
            return 5 - get.value(button.link);
          }
          return get.value(button.link);
        }).set("maxNum", num).forResult();
        if ((result == null ? void 0 : result.bool) && ((_b = result.links) == null ? void 0 : _b.length) >= num) {
          await player.executeDelayCardEffect("shandian");
        }
      }
    },
    derivation: "new_reyiji",
    group: "xianmou_change",
    subSkill: {
      change: {
        audio: "xianmou",
        audioname: ["yj_sb_guojia_shadow"],
        trigger: {
          global: "phaseBefore",
          player: "enterGame"
        },
        filter(event, player) {
          return event.name != "phase" || game.phaseNumber == 0;
        },
        prompt2(event, player) {
          return "\u5207\u6362\u3010\u5148\u8C0B\u3011\u4E3A\u72B6\u6001" + (player.storage.xianmou ? "\u9633" : "\u9634");
        },
        check: () => Math.random() > 0.5,
        async content(event, trigger, player) {
          player.changeZhuanhuanji("xianmou");
        }
      }
    }
  },
  lunshi: {
    audio: 2,
    audioname: ["yj_sb_guojia_shadow"],
    position: "hs",
    enable: "chooseToUse",
    filter(event, player) {
      if (!player.countCards("hs")) {
        return false;
      }
      if (player.countCards("h", { color: "black" }) != player.countCards("h", { color: "red" })) {
        return false;
      }
      if (event.type != "wuxie") {
        return false;
      }
      let info = event.info_map;
      if (!info || get.type(info.card) != "trick") {
        return false;
      }
      return info.player != info.target;
    },
    filterCard: true,
    viewAs: {
      name: "wuxie"
    },
    viewAsFilter(player) {
      if (!player.countCards("hs")) {
        return false;
      }
      if (player.countCards("h", { color: "black" }) != player.countCards("h", { color: "red" })) {
        return false;
      }
      return true;
    },
    prompt: "\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u65E0\u61C8\u53EF\u51FB\u4F7F\u7528",
    check(card) {
      return 8 - get.value(card);
    },
    group: "lunshi_nowuxie",
    subSkill: {
      nowuxie: {
        trigger: {
          player: "useCard"
        },
        forced: true,
        locked: false,
        popup: false,
        filter(event, player) {
          return event.card.name == "wuxie" && event.skill == "lunshi";
        },
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.players);
        }
      }
    }
  },
  //荀彧荀攸 - 想你了
  zhinang: {
    getMap() {
      if (!_status.zhinang_map) {
        _status.zhinang_map = {
          name: {},
          info: {}
        };
        let list;
        if (_status.connectMode) {
          list = get.charactersOL();
        } else {
          list = get.gainableCharacters();
        }
        list.forEach((name) => {
          if (name !== "xunyuxunyou") {
            const skills2 = get.character(name, 3);
            skills2.forEach((skill) => {
              const info = get.info(skill);
              if (!info || info.ai && info.ai.combo) {
                return;
              }
              if (skill in _status.zhinang_map) {
                return;
              }
              if (get.translation(skill).includes("\u8C0B")) {
                _status.zhinang_map.name[skill] = name;
              }
              const voices2 = get.Audio.skill({ skill, name }).textList;
              if (voices2.some((data) => data.includes("\u8C0B"))) {
                _status.zhinang_map.info[skill] = name;
              }
            });
          }
        });
      }
      return _status.zhinang_map;
    },
    trigger: {
      player: "useCardAfter"
    },
    filter(event, player) {
      return ["trick", "equip"].includes(get.type2(event.card));
    },
    prompt2(event, player) {
      const type = get.type2(event.card), name = `zhinang_${type}`, skills2 = player.getRemovableAdditionalSkills(name);
      let str = `\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD${type == "trick" ? "\u53F0\u8BCD" : "\u540D"}\u5305\u542B\u201C\u8C0B\u201D\u7684\u6280\u80FD`;
      if (skills2.length) {
        str = `\u5931\u53BB${skills2.map((skill) => `\u3010${get.translation(skill)}\u3011`)}\u5E76${str}`;
      }
      return str;
    },
    keepSkill: true,
    async content(event, trigger, player) {
      const map = lib.skill.zhinang.getMap(), type = get.type2(trigger.card) == "equip" ? "name" : "info", list = Object.keys(map[type]);
      if (list.length > 0) {
        const skill = list.randomGet(), voiceMap = get.Audio.skill({ skill, player: map[type][skill] }).audioList;
        if (type == "info") {
          findaudio: for (let data of voiceMap) {
            if (!data.text) {
              continue;
            }
            if (data.text.includes("\u8C0B")) {
              player.chat(data.text);
              game.broadcastAll((file) => game.playAudio(file), data.file);
              break findaudio;
            }
          }
        } else {
          player.flashAvatar("zhinang", map[type][skill]);
        }
        await player.addAdditionalSkills(`zhinang_${get.type2(trigger.card)}`, skill);
      }
    },
    init(player, skill) {
      player.addSkill(["zhinang_equip", "zhinang_trick"]);
    },
    onremove(player, skill) {
      player.removeSkill(["zhinang_equip", "zhinang_trick"]);
    },
    subSkill: {
      equip: {},
      trick: {}
    }
  },
  gouzhu: {
    trigger: {
      player: "changeSkillsAfter"
    },
    filter(_1, player, _3, skill) {
      let list = get.skillCategoriesOf(skill, player);
      return list.length && list.some((item) => item in lib.skill.gouzhu.effectMap);
    },
    getIndex(event, player) {
      if (!event.removeSkill.length) {
        return false;
      }
      return event.removeSkill;
    },
    prompt(_1, _2, _3, skill) {
      return `\u5931\u53BB\u4E86\u6280\u80FD\u3010${get.translation(skill)}\u3011\uFF0C\u662F\u5426\u53D1\u52A8\u3010\u82DF\u6E1A\u3011\uFF1F`;
    },
    frequent: true,
    effectMap: {
      \u9501\u5B9A\u6280: async function() {
        let player = _status.event.player;
        if (player.isDamaged()) {
          await player.recover();
        }
      },
      \u89C9\u9192\u6280: async function() {
        let player = _status.event.player;
        let card = get.cardPile((card2) => get.type(card2) == "basic");
        if (card) {
          await player.gain(card, "gain2");
        }
      },
      \u9650\u5B9A\u6280: async function() {
        let player = _status.event.player;
        let target = game.filterPlayer((current) => current != player).randomGet();
        if (target) {
          player.line(target, "green");
          await target.damage(player);
        }
      },
      \u8F6C\u6362\u6280: async function() {
        let player = _status.event.player;
        player.addMark("gouzhu", 1, false);
        game.log(player, "\u624B\u724C\u4E0A\u9650+1");
        await game.delay();
      },
      \u4E3B\u516C\u6280: async function() {
        let player = _status.event.player;
        await player.gainMaxHp();
      }
    },
    mod: {
      maxHandcard(player, num) {
        return num + player.countMark("gouzhu");
      }
    },
    intro: {
      content: "\u624B\u724C\u4E0A\u9650+#"
    },
    locked: false,
    onremove: true,
    async content(event, trigger, player) {
      let skill = event.indexedData;
      let list = get.skillCategoriesOf(skill, player);
      for (const item of list) {
        if (item in lib.skill.gouzhu.effectMap) {
          const next = game.createEvent("gouzhu_effect", false);
          next.player = player;
          next.setContent(lib.skill.gouzhu.effectMap[item]);
          await next;
        }
      }
    }
  },
  //一将2024
  //令狐愚
  xvzhi: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return game.countPlayer((target) => {
        return lib.skill.xvzhi.filterTarget(null, player, target);
      }) > 1;
    },
    filterTarget(card, player, target) {
      const stat = player.getStat("xvzhi");
      return target.countCards("h") && (!stat || !stat.includes(target));
    },
    selectTarget: 2,
    usable: 1,
    multiline: true,
    multitarget: true,
    async content(event, trigger, player) {
      const targets = event.targets;
      if (!player.getStat().xvzhi) {
        player.getStat().xvzhi = [];
      }
      player.getStat().xvzhi.addArray(targets);
      if (targets.some((i) => !i.countCards("h"))) {
        return;
      }
      const next = player.chooseCardOL(targets, "h", true, [1, Infinity], "\u84C4\u5FD7\uFF1A\u9009\u62E9\u4EFB\u610F\u5F20\u624B\u724C\u5E76\u4E0E\u5BF9\u65B9\u4EA4\u6362", "allowChooseAll").set("ai", (card) => {
        const player2 = get.event().player, target = get.event().getParent(2).targets.find((i) => i != player2);
        const sha = new lib.element.VCard({ name: "sha", isCard: true });
        const playerEffect = player2.hasUseTarget(sha, false) ? Math.max(
          ...game.filterPlayer((current) => player2.canUse(sha, current, false)).map((current) => {
            return get.effect(current, sha, player2, player2);
          })
        ) : 0;
        const targetEffect = target.hasUseTarget(sha, false) ? Math.max(
          ...game.filterPlayer((current) => target.canUse(sha, current, false)).map((current) => {
            return get.effect(current, sha, player2, player2);
          })
        ) : 0;
        return 5 + 2 * get.sgn(playerEffect - targetEffect) - get.value(card);
      });
      next._args.remove("glow_result");
      const result = await next.forResult();
      await targets[0].swapHandcards(targets[1], result[0].cards, result[1].cards);
      if (result[0].cards.length == result[1].cards.length) {
        await player.draw(2);
        player.getStat("skill").xvzhi--;
      } else {
        const aim = targets[result[0].cards.length > result[1].cards.length ? 0 : 1];
        const sha = new lib.element.VCard({ name: "sha", isCard: true });
        if (aim.hasUseTarget(sha, false)) {
          await aim.chooseUseTarget(sha, true, false, "nodistance");
        }
      }
    },
    ai: {
      order: 5,
      result: {
        target(player, target) {
          return get.sgn(get.attitude(player, target)) * target.countCards("h");
        }
      }
    }
  },
  //司马孚
  beiyu: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    manualConfirm: true,
    async content(event, trigger, player) {
      var _a;
      await player.drawTo(player.maxHp);
      if (!player.countCards("h")) {
        return;
      }
      const list = get.addNewRowList(player.getCards("h"), "suit", player);
      const result = await player.chooseButton(
        [
          [
            [[`\u5907\u9884\uFF1A\u5C06\u4E00\u79CD\u82B1\u8272\u7684\u624B\u724C\u7F6E\u4E8E\u724C\u5806\u5E95`], "addNewRow"],
            [
              (dialog) => {
                dialog.classList.add("fullheight");
                dialog.forcebutton = false;
                dialog._scrollset = false;
              },
              "handle"
            ],
            list.map((item) => [Array.isArray(item) ? item : [item], "addNewRow"])
          ]
        ],
        true
      ).set("filterButton", (button) => {
        return button.links.length > 0;
      }).set("ai", (button) => {
        get.player();
        const { links } = button;
        return Math.max(1, 5 - links.length);
      }).forResult();
      if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
        const [suit] = result.links, cards2 = player.getCards("h", (card) => get.suit(card, player) == suit).randomSort();
        if (cards2.length) {
          game.log(player, "\u5C06", cards2, "\u7F6E\u4E8E\u724C\u5806\u5E95");
          await player.lose(cards2, ui.cardPile);
        }
      }
    },
    ai: {
      order(item, player) {
        if (player.maxHp - player.countCards("h") >= 2 && player.countCards("h") <= 2) {
          return 10;
        }
        return 1;
      },
      result: { player: 1 }
    }
  },
  duchi: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    filter(event, player) {
      return event.player != player;
    },
    usable: 1,
    logTarget: "player",
    check(event, player) {
      return get.effect(player, event.card, event.player, player) <= 0;
    },
    async content(event, trigger, player) {
      await player.draw().set("bottom", true);
      if (player.countCards("h")) {
        await player.showHandcards(get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u7763\u6301\u3011");
        const colors = player.getCards("h").reduce((list, card) => list.add(get.color(card)), []);
        if (colors.length == 1) {
          player.popup("\u6D17\u5177");
          trigger.getParent().excluded.add(player);
          return;
        }
      }
      player.popup("\u676F\u5177");
    },
    ai: { threaten: 0.8 }
  },
  //宣公主
  yjqimei: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      var _a;
      const { target } = event;
      await player.draw({ num: 2, nodelay: true });
      await target.draw(2);
      const targets = [player, target].filter((current) => current.hasCards("h"));
      if (targets.length) {
        const cards2 = [];
        for (const current of targets) {
          const result = await current.chooseCard({
            prompt: "\u9F50\u7709\uFF1A\u8BF7\u5C55\u793A\u81F3\u591A\u4E09\u5F20\u624B\u724C",
            selectCard: [1, 3],
            forced: true
          }).forResult();
          if ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) {
            cards2.addArray(result.cards);
            await current.showCards(result.cards);
          }
        }
        const suits = cards2.reduce((list, card) => list.add(get.suit(card)), []);
        switch (suits.length) {
          case 1:
            while (cards2.length) {
              const card = cards2.shift();
              if (player.hasUseTarget(card)) {
                player.$gain2(card, false);
                await game.delayx();
                await player.chooseUseTarget(true, card, false);
              }
            }
            break;
          case 2:
            for (const current of [player, target]) {
              if (!current.isIn()) {
                continue;
              }
              if (current.isLinked()) {
                await current.link(false);
              }
              if (current.isTurnedOver()) {
                await current.turnOver(false);
              }
              await current.recover();
            }
            break;
          case 3:
            for (const current of [player, target]) {
              const cardx = cards2.filter((card) => {
                return get.owner(card) === current && current.canRecast(card);
              });
              if (cardx.length) {
                await current.recast(cardx);
              }
            }
            break;
          case 4:
            await player.draw({ num: 1, nodelay: true });
            await target.draw();
            break;
        }
      }
    },
    ai: {
      order: 9,
      result: {
        target: 1
      }
    }
  },
  yjzhuiji: {
    audio: 2,
    trigger: { player: "die" },
    filter(event, player) {
      return game.hasPlayer((target) => {
        return target != player && Array.from({ length: 5 }).map((_, i) => i + 1).some((i) => target.hasEmptySlot(i));
      });
    },
    forceDie: true,
    skillAnimation: true,
    animationColor: "water",
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return target != player2 && Array.from({ length: 5 }).map((_, i) => i + 1).some((i) => target.hasEmptySlot(i));
      }).set("ai", (target) => {
        const player2 = get.event().player;
        return get.sgn(get.attitude(player2, target)) * Array.from({ length: 5 }).map((_, i) => i + 1).reduce((sum, i) => sum + target.countEmptySlot(i), 0);
      }).set("forceDie", true).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      let num = 1, cards2 = [];
      while (num <= 5) {
        while (target.hasEmptySlot(num)) {
          const card = get.cardPile((card2) => {
            return !cards2.includes(card2) && get.subtype(card2) == "equip" + num && target.canUse(card2, target);
          }, "random");
          if (card) {
            cards2.push(card);
            target.$gain2(card, false);
            await game.delayx();
            await target.chooseUseTarget(card, true, "nopopup");
          } else {
            break;
          }
        }
        num++;
      }
      if (cards2.length) {
        target.addSkill("yjzhuiji_buff");
        target.markAuto("yjzhuiji_buff", cards2);
      }
    },
    subSkill: {
      buff: {
        charlotte: true,
        mod: {
          aiValue(player, card, num) {
            if (player.getStorage("yjzhuiji_buff").includes(card)) {
              return num + 100;
            }
          },
          aiUseful(player, card, num) {
            if (player.getStorage("yjzhuiji_buff").includes(card)) {
              return num / 114514;
            }
          }
        },
        trigger: {
          player: "loseAfter",
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        filter(event, player) {
          const evt = event.getl(player);
          return evt && evt.es && evt.es.some((i) => player.getStorage("yjzhuiji_buff").includes(i));
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          const evt = trigger.getl(player);
          const cards2 = evt.es.filter((i) => player.getStorage("yjzhuiji_buff").includes(i));
          player.unmarkAuto("yjzhuiji_buff", cards2);
          for (const card of cards2) {
            player.disableEquip({ slots: [get.subtype(card)] });
          }
        },
        intro: {
          mark(dialog, storage) {
            if (storage && storage.length) {
              dialog.addSmall([storage, "vcard"]);
            } else {
              return "\u6682\u65E0\u88C5\u5907";
            }
          }
        }
      }
    }
  },
  //徐琨（菜不菜我不知道）
  fazhu: {
    audio: 3,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.hasCard((card) => !get.is.damageCard(card) && player.canRecast(card), "hej");
    },
    async cost(event, trigger, player) {
      event.result = await player.choosePlayerCard(get.prompt(event.name.slice(0, -5)), player, "hej", [1, Infinity], "allowChooseAll").set("ai", (button) => {
        const card = button.link;
        if (get.position(card) == "j") {
          return 10;
        }
        return 6 - get.value(card);
      }).set("filterButton", (button) => {
        const card = button.link, player2 = get.player();
        return !get.is.damageCard(card) && player2.canRecast(card);
      }).forResult();
    },
    async content(event, trigger, player) {
      await player.recast(event.cards);
      const cards2 = player.getHistory("gain", (evt) => evt.getParent(3) == event).reduce((list2, evt) => {
        list2.addArray(evt.cards);
        return list2;
      }, []);
      let num = Math.min(cards2.length, game.countPlayer()), list = [];
      if (!num) {
        return;
      }
      if (_status.connectMode) {
        game.broadcastAll(() => _status.noclearcountdown = true);
      }
      while (num - list.length > 0 && cards2.some((i) => get.owner(i) == player && get.position(i) == "h" && !i.hasGaintag("olsujian_given"))) {
        const result = await player.chooseCardTarget({
          prompt: "\u7B4F\u94F8\uFF1A\u5C06\u4EE5\u6B64\u6CD5\u83B7\u5F97\u7684\u724C\u4EA4\u7ED9\u4EFB\u610F\u89D2\u8272\u5404\u4E00\u5F20",
          position: "he",
          animate: false,
          filterCard(card, player2) {
            if (!get.event().cards.includes(card)) {
              return false;
            }
            return !get.event().list.some((list2) => list2[1] == card);
          },
          filterTarget(card, player2, target) {
            return !get.event().list.some((list2) => list2[0] == target);
          },
          ai1(card) {
            if (card.name == "sha") {
              return 2.5;
            }
            return 1 + Math.random();
          },
          ai2(target) {
            return get.attitude(get.event().player, target);
          }
        }).set("forced", !list.length).set("list", list).set("cards", cards2).forResult();
        if (result.bool) {
          list.push([result.targets[0], result.cards[0]]);
          player.addGaintag(result.cards, "olsujian_given");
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
        const targets = list.slice().map((list2) => list2[0]);
        await game.loseAsync({
          gain_list: list,
          player,
          cards: list.slice().flatMap((list2) => list2[1]),
          giver: player,
          animate: "giveAuto"
        }).setContent("gaincardMultiple");
        for (const target of targets) {
          await target.chooseToUse(function(card, player2, event2) {
            if (get.name(card) != "sha") {
              return false;
            }
            return lib.filter.cardEnabled.apply(this, arguments);
          }).set("openskilldialog", "\u7B4F\u94F8\uFF1A\u662F\u5426\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\uFF09\uFF1F").set("norestore", true).set("custom", {
            add: {},
            replace: { window() {
            } }
          }).set("targetRequired", true).set("complexSelect", true).set("filterTarget", function(card, player2, target2) {
            return lib.filter.targetEnabled.apply(this, arguments);
          }).set("addCount", false);
        }
      }
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (!card || get.type(card) != "delay") {
            return;
          }
          if (!get.tag(card, "damage") && target.canRecast(card)) {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  //一将2023
  //孙礼
  kangli: {
    audio: 2,
    trigger: {
      player: "damageEnd",
      source: "damageSource"
    },
    frequent: true,
    async content(event, trigger, player) {
      await player.draw({ num: 2, gaintag: ["kangli"] });
      player.when({ source: "damageBegin1" }).step(async (event2, trigger2, player2) => {
        const cards2 = player2.getCards("h", (card) => card.hasGaintag("kangli") && lib.filter.cardDiscardable(card, player2, "kangli"));
        if (cards2.length) {
          await player2.discard({ cards: cards2 });
        }
      });
    },
    ai: {
      maixie: true
    }
  },
  //夏侯楙
  tongwei: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("he", (card) => lib.skill.tongwei.filterCard(card, player)) > 1 && game.hasPlayer((i) => i !== player);
    },
    filterTarget: lib.filter.notMe,
    filterCard: lib.filter.cardRecastable,
    selectCard: 2,
    position: "he",
    discard: false,
    lose: false,
    delay: false,
    popname: true,
    check(card) {
      let num = 6.5;
      if (ui.selected.cards.length) {
        const cardx = ui.selected.cards[0];
        num = get.number(cardx);
      }
      const del = Math.abs(get.number(card) - num);
      return 5 + del / 5 - get.value(card);
    },
    async content(event, trigger, player) {
      const { cards: cards2, target } = event;
      await player.recast(cards2);
      const numbers = cards2.map((c) => get.number(c, player)).sort((a, b) => a - b);
      target.when("useCard1").step(async (event2, trigger2, player2) => {
        trigger2._tongwei_checked = true;
      });
      const playerx = player;
      target.when("useCardAfter").assign({
        mod: {
          aiOrder(player2, card, num) {
            const number = get.number(card);
            if (typeof number !== "number" || number < numbers[0] || number > numbers[1]) {
              return num + 10;
            }
          }
        }
      }).filter((event2, player2) => event2._tongwei_checked).step(async (event2, trigger2, player2) => {
        const number = get.number(trigger2.card);
        if (typeof number !== "number" || number < numbers[0] || number > numbers[1]) {
          return;
        }
        const names = ["sha", "guohe"].filter((name2) => playerx.canUse({ name: name2, isCard: true }, player2, false));
        let result;
        if (!names.length) {
          return;
        }
        if (names.length === 1) {
          result = { links: [[null, null, names[0]]] };
        } else {
          const choice = names.map((name2) => [name2, get.effect(player2, { name: name2, isCard: true }, playerx, playerx)]).sort((a, b) => b[1] - a[1])[0][0];
          result = await playerx.chooseButton({
            createDialog: [`\u8BF7\u9009\u62E9\u8981\u89C6\u4E3A\u5BF9${get.translation(player2)}\u4F7F\u7528\u7684\u724C`, [names, "vcard"]],
            forced: true,
            ai(button) {
              return button.link[0][2] === _status.event.choice;
            }
          }).set("choice", choice).forResult();
        }
        const name = result.links[0][2];
        const card = { name, isCard: true };
        if (playerx.canUse(card, player2, false)) {
          await playerx.useCard(card, player2, "tongwei");
        }
      });
    },
    ai: {
      expose: 0.2,
      order: 7,
      threaten: 2.2,
      result: {
        target: -1
      }
    }
  },
  cuguo: {
    audio: 2,
    trigger: { player: ["shaMiss", "eventNeutralized"] },
    filter(event, player) {
      if (event.type != "card" && event.name != "_wuxie") {
        return false;
      }
      if (!event.target || !event.target.isIn() || !player.canUse(
        {
          name: event.card.name,
          nature: event.card.nature,
          isCard: true
        },
        event.target,
        false
      )) {
        return false;
      }
      if (!player.hasCard((card) => lib.filter.cardDiscardable(card, player), "he")) {
        return false;
      }
      const history = game.getGlobalHistory("everything", (evt) => {
        if (evt._neutralized || evt.responded && (!evt.result || !evt.result.bool)) {
          var evtx = evt.getParent();
          return evtx.name == "useCard" && evtx.player == player;
        }
      });
      return history.length == 1;
    },
    locked: true,
    async cost(event, trigger, player) {
      const card = {
        name: trigger.card.name,
        nature: trigger.card.nature
      };
      event.result = await player.chooseToDiscard("\u8E59\u56FD\uFF1A\u8BF7\u5F03\u7F6E\u4E00\u5F20\u724C", `\u89C6\u4E3A\u4F60\u5BF9${get.translation(trigger.target)}\u4F7F\u7528\u4E00\u5F20${get.translation(card.nature || "")}\u3010${get.translation(card.name)}\u3011`, "he", true).set("logSkill", [event.skill, trigger.target]).forResult();
    },
    async content(event, trigger, player) {
      const card = {
        name: trigger.card.name,
        nature: trigger.card.nature,
        isCard: true,
        storage: { cuguo: true }
      };
      if (player.canUse(card, trigger.target, false)) {
        const next = player.useCard(card, trigger.target);
        player.when("useCardAfter").filter((event2) => {
          var _a;
          return ((_a = event2.card.storage) == null ? void 0 : _a.cuguo) && event2 == next;
        }).step(async (event2, trigger2, player2) => {
          if (game.hasGlobalHistory("everything", (evt) => {
            if (evt._neutralized || evt.responded && (!evt.result || !evt.result.bool)) {
              if (evt.getParent() == trigger2) {
                return true;
              }
            }
            return false;
          })) {
            await player2.loseHp();
          }
        });
        await next;
      }
    }
  },
  //陈式
  qingbei: {
    audio: 2,
    trigger: {
      global: "roundStart",
      player: "useCardAfter"
    },
    filter(event, player) {
      if (event.name != "useCard") {
        return true;
      }
      if (!player.getStorage("qingbei_effect").length) {
        return false;
      }
      const suit = get.suit(event.card);
      if (!suit) {
        return false;
      }
      return suit !== "none";
    },
    async cost(event, trigger, player) {
      var _a;
      if (trigger.name == "useCard") {
        event.result = {
          bool: true
        };
        return;
      }
      const result = await player.chooseButton([`###${get.prompt(event.skill)}###<div class='text center'>\u9009\u62E9\u4EFB\u610F\u4E2A\u82B1\u8272\uFF0C\u4EE4\u4F60\u672C\u8F6E\u4E0D\u80FD\u4F7F\u7528\u8FD9\u4E9B\u82B1\u8272\u7684\u724C</div>`, [lib.suit.map((i) => ["", "", "lukai_" + i]), "vcard"]], [1, 4]).set("ai", (button) => {
        const player2 = get.player(), suit = button.link[2].slice(6), val = player2.getCards("hs", { suit }).map((card) => {
          return get.value(card) + player2.getUseValue(card) / 3;
        }).reduce((sum, value) => {
          return sum + value;
        }, 0);
        if (val > 10 && ui.selected.buttons.length > 0) {
          return -1;
        }
        if (val > 6 && ui.selected.buttons.length == 2) {
          return -1;
        }
        if (ui.selected.buttons.length == 3) {
          return -1;
        }
        return 1 + 1 / val;
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
        event.result = {
          bool: true,
          cost_data: result.links
        };
      }
    },
    async content(event, trigger, player) {
      if (trigger.name == "useCard") {
        await player.draw(player.getStorage("qingbei_effect").length, "nodelay");
        return;
      }
      const { name, cost_data: links } = event;
      const suits = links.map((i) => i[2].slice(6)).sort((a, b) => lib.suit.indexOf(b) - lib.suit.indexOf(a));
      const skill = `${name}_effect`;
      player.addTempSkill(skill, "roundStart");
      player.setStorage(skill, suits, true);
      player.addTip(skill, `${get.translation(skill)}${suits.map((i) => get.translation(i)).join("")}`);
    },
    ai: {
      threaten: 2.3
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove(player, skill) {
          delete player.storage[skill];
          player.removeTip(skill);
        },
        mark: true,
        intro: {
          content: `\u672C\u8F6E\u5185\u4E0D\u80FD\u4F7F\u7528$\u82B1\u8272\u7684\u724C`
        },
        mod: {
          cardEnabled(card, player) {
            if (player.getStorage("qingbei_effect").includes(get.suit(card))) {
              return false;
            }
          },
          cardSavable(card, player) {
            if (player.getStorage("qingbei_effect").includes(get.suit(card))) {
              return false;
            }
          }
        }
      }
    }
  },
  //费曜
  zhenfeng: {
    audio: 2,
    trigger: { global: "useCard" },
    usable: 1,
    filter(event, player) {
      return event.player != player && event.player == _status.currentPhase && event.player.countCards("h") <= event.player.getHp();
    },
    check(event, player) {
      const target = event.player;
      get.type2(event.card, target);
      const att = get.attitude(player, target);
      if (att <= 0) {
        return true;
      }
      if (target.isAllCardsKnown(player) && (target.getHp() >= 3 || get.effect(target, { name: "sha" }, player, player) > 0 || target.hasShan())) {
        return true;
      }
      if (1.5 * target.getHp() + 0.8 * target.countCards("h") > 6 - player.countMark("zhenfeng")) {
        return true;
      }
      return false;
    },
    async cost(event, trigger, player) {
      const target = trigger.player;
      const choices = Array.from({ length: target.countCards("h") + 1 }).map((_, i) => get.cnNumber(i, true));
      const type = get.type2(trigger.card, target);
      const result = await player.chooseControl(choices, "cancel2").set("prompt", `\u9547\u950B\uFF1A\u731C\u6D4B\u5176\u624B\u724C\u4E2D\u7684${get.translation(type)}\u724C\u6570`).set("ai", () => {
        return _status.event.choice;
      }).set(
        "choice",
        (function() {
          if (!get.info("zhenfeng").check(trigger, player)) {
            return "cancel2";
          }
          const num = target.countCards("h");
          const knownNum = target.countKnownCards(player, (card) => get.type2(card) == type);
          if (target.isAllCardsKnown(player)) {
            return knownNum;
          }
          const restNum = num - knownNum;
          let numx;
          if (type == "basic") {
            numx = knownNum + Math.floor(Math.random() * (restNum + 1));
          } else if (type == "trick") {
            if (num > 2) {
              numx = 2;
            } else {
              numx = 1;
            }
            if (Math.random() < 0.5) {
              numx += Math.random() > 0.5 ? 1 : -1;
            }
          } else {
            numx = Math.random() < 0.4 ? 1 : 0;
          }
          if (numx < knownNum) {
            numx = knownNum;
          } else if (numx >= choices.length) {
            numx = choices.length - 1;
          }
          return numx;
        })()
      ).forResult();
      event.result = {
        bool: (result == null ? void 0 : result.control) != "cancel2",
        cost_data: result.index
      };
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const target = event.targets[0];
      const guessedNum = event.cost_data;
      const type = get.type2(trigger.card, target);
      player.chat("\u6211\u731C" + get.cnNumber(guessedNum) + "\u5F20");
      game.log(player, "\u731C\u6D4B", target, "\u6709", get.cnNumber(guessedNum) + "\u5F20" + get.translation(type) + "\u724C");
      await game.delay();
      const count = target.countCards("h", (card) => get.type2(card) == type);
      if (count == guessedNum) {
        player.popup("\u6D17\u5177");
        game.log(player, "\u731C\u6D4B", "#g\u6B63\u786E");
        if (player.countMark("zhenfeng") < 5) {
          player.addMark("zhenfeng", 1, false);
        }
        await player.draw(player.countMark("zhenfeng"));
        if (player.canUse("sha", target, false)) {
          await player.useCard({ name: "sha", isCard: true }, target);
        }
      } else {
        player.popup("\u676F\u5177");
        game.log(player, "\u731C\u6D4B", "#y\u9519\u8BEF");
        player.clearMark("zhenfeng");
        if (Math.abs(count - guessedNum) > 1 && target.canUse("sha", player, false)) {
          await target.useCard({ name: "sha", isCard: true }, player, false, "noai");
        }
      }
    },
    onremove: true,
    intro: { content: "\u5DF2\u8FDE\u7EED\u731C\u5BF9#\u6B21" }
  },
  //新杀小加强 李严
  dcduliang: {
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return player != target && target.countCards("he") > 0;
    },
    audio: "duliang",
    async content(event, trigger, player) {
      var _a;
      const { target } = event;
      await player.gainPlayerCard(target, "he", true);
      const name = get.translation(target);
      const result = await player.chooseControl(function() {
        return Math.random() < 0.5 ? "\u9009\u9879\u4E00" : "\u9009\u9879\u4E8C";
      }).set("prompt", "\u7763\u7CAE\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("choiceList", ["\u4F60\u89C2\u770B\u724C\u5806\u9876\u7684\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u4EE4" + name + "\u83B7\u5F97\u5176\u4E2D\u7684\u4E00\u6216\u4E24\u5F20\u57FA\u672C\u724C", "\u4EE4" + name + "\u4E8E\u4E0B\u56DE\u5408\u7684\u6478\u724C\u9636\u6BB5\u989D\u5916\u6478\u4E00\u5F20\u724C"]).forResult();
      if (result.control == "\u9009\u9879\u4E00") {
        const cards2 = get.cards(2, true);
        let bool = false;
        await game.cardsGotoOrdering(cards2);
        for (const card of cards2) {
          if (get.type(card) == "basic") {
            bool = true;
            break;
          }
        }
        const result2 = await player.chooseButton(["\u7763\u7CAE\uFF1A\u9009\u62E9\u4EE4" + get.translation(target) + "\u83B7\u5F97\u7684\u724C", cards2], [1, 2], bool).set("filterButton", (button) => {
          return get.type(button.link) == "basic";
        }).set("ai", (button) => {
          return _status.event.sgn * get.value(button.link);
        }).set("sgn", get.sgnAttitude(player, target) > 0).forResult();
        if ((_a = result2.links) == null ? void 0 : _a.length) {
          const cardsx = result2.links;
          await target.gain(cardsx, "draw");
          game.log(target, "\u83B7\u5F97\u4E86" + get.cnNumber(cardsx.length) + "\u5F20\u724C");
          cards2.removeArray(cardsx);
          await game.cardsGotoPile(cards2.reverse(), "insert");
        }
      } else {
        target.addTempSkill("dcduliang2", { player: "phaseAfter" });
        target.addMark("dcduliang2", 1, false);
      }
    },
    ai: {
      order: 4,
      result: {
        target: -1,
        player: 0.1
      }
    }
  },
  dcduliang2: {
    trigger: { player: "phaseDrawBegin" },
    forced: true,
    mark: true,
    audio: false,
    onremove: true,
    charlotte: true,
    intro: {
      content: "\u4E0B\u56DE\u5408\u7684\u6478\u724C\u9636\u6BB5\u989D\u5916\u6478#\u5F20\u724C"
    },
    sourceSkill: "dcduliang",
    async content(event, trigger, player) {
      trigger.num += player.countMark("dcduliang2");
    }
  },
  //苏飞
  shuojian: {
    audio: 2,
    enable: "phaseUse",
    usable: 3,
    filterTarget: lib.filter.notMe,
    filterCard: true,
    position: "he",
    discard: false,
    lose: false,
    delay: false,
    check(card, player) {
      return 6 - get.value(card);
    },
    async content(event, trigger, player) {
      const cards2 = event.cards;
      const target = event.target;
      await player.give(cards2, target);
      const num = 3 - get.skillCount("shuojian") + 1;
      if (num === 0) {
        return;
      }
      const playerName = get.translation(player);
      const numText = get.cnNumber(num);
      for (let num2 = num; num2 > 0; num2--) {
        const forced = num !== num2;
        const prompt = `###${playerName}\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u6570\u8C0F\u3011###\u89C6\u4E3A\u4F7F\u7528${numText}\u5F20\u3010\u8FC7\u6CB3\u62C6\u6865\u3011${forced ? "" : `\u4E14${playerName}\u6B64\u6280\u80FD\u672C\u56DE\u5408\u5931\u6548\uFF0C\u6216\u70B9\u51FB\u201C\u53D6\u6D88\u201D\u4EE4\u5176\u6478${numText}\u5F20\u724C`}`;
        const result = target.hasUseTarget({ name: "guohe" }) ? await target.chooseUseTarget({
          prompt,
          card: get.autoViewAs({ name: "guohe", isCard: true }),
          forced,
          ai(...args) {
            let evt = _status.event;
            if (evt.name === "chooseTarget") {
              const parent = evt.getParent();
              if (parent == null) {
                return 0;
              }
              evt = parent;
            }
            if (!evt.goon) {
              return 0;
            }
            return get.effect_use(...args);
          }
        }).set("goon", target.getUseValue({ name: "guohe" }) > get.sgnAttitude(target, player) * player.getUseValue({ name: "wuzhong" }) / (2 - num * 0.4)).forResult() : { bool: false };
        if (result.bool) {
          continue;
        }
        await player.draw(num);
        if (num > 1) {
          await player.chooseToDiscard({
            selectCard: num - 1,
            position: "he",
            forced: true
          });
        }
        return;
      }
      player.tempBanSkill("shuojian");
    },
    ai: {
      expose: 0.15,
      order: 8,
      result: { target: 1 }
    }
  },
  //谯周
  shiming: {
    audio: 2,
    trigger: { global: "phaseDrawBegin1" },
    round: 1,
    check(event, player) {
      return true;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      var _a;
      const {
        targets: [target]
      } = event;
      const cards2 = get.cards(3, true);
      let result = await player.chooseButton(["\u8BC6\u547D\uFF1A\u662F\u5426\u5C06\u5176\u4E2D\u4E00\u5F20\u7F6E\u4E8E\u724C\u5806\u5E95\uFF1F", cards2.slice(0)]).set("ai", (button) => {
        const { att, damage, player: player2 } = get.event();
        const val = get.value(button.link, player2);
        if (att > 0 && damage < 0 || att <= 0 && damage > 0) {
          return 6 - val;
        }
        return val - 5.99;
      }).set("att", get.attitude(player, target)).set("damage", get.damageEffect(target, target, player) > 0 && target.hp <= 3 ? 1 : -1).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
        const { links: cards3 } = result;
        player.popup("\u4E00\u4E0B", "wood");
        game.log(player, "\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u4E86\u724C\u5806\u5E95");
        await game.cardsGotoPile(cards3);
      }
      result = await target.chooseBool("\u662F\u5426\u8DF3\u8FC7\u6478\u724C\u9636\u6BB5\u5E76\u5BF9\u81EA\u5DF1\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u4ECE\u724C\u5806\u5E95\u6478\u4E09\u5F20\u724C\uFF1F").set("ai", () => _status.event.bool).set("bool", get.damageEffect(target, target) >= -6 || target.hp > 3).forResult();
      if (result == null ? void 0 : result.bool) {
        trigger.cancel();
        await target.damage(target);
        await target.draw(3, "bottom");
      }
    }
  },
  jiangxi: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      const zhu = game.findPlayer((current) => current.getSeatNum() == 1);
      return zhu && player.storage["shiming_roundcount"] && (game.getGlobalHistory("changeHp", (evt) => {
        return evt.player == zhu && evt._dyinged;
      }).length > 0 || zhu.getHistory("damage").length == 0) || !game.hasPlayer2((current) => current.getHistory("damage").length > 0);
    },
    direct: true,
    seatRelated: true,
    async content(event, trigger, player) {
      const zhu = game.findPlayer((current) => current.getSeatNum() == 1);
      if (zhu && player.storage["shiming_roundcount"]) {
        if (game.getGlobalHistory("changeHp", (evt) => {
          return evt.player == zhu && evt._dyinged;
        }).length > 0 || zhu.getHistory("damage").length == 0) {
          const result = await player.chooseBool(get.prompt(event.name), "\u91CD\u7F6E\u3016\u8BC6\u547D\u3017").forResult();
          if (result == null ? void 0 : result.bool) {
            player.logSkill(event.name);
            event.logged = true;
            player.refreshSkill("shiming");
            await player.draw();
          }
        }
      }
      if (!game.hasPlayer2((current) => current.getHistory("damage").length > 0)) {
        const result = await player.chooseBool(get.prompt(event.name), `\u4E0E${get.translation(trigger.player)}\u5404\u6478\u4E00\u5F20\u724C`).set(
          "choice",
          (() => {
            let eff = (current) => get.effect(current, { name: "draw" }, player, player);
            return eff(trigger.player) + eff(player) > 0;
          })()
        ).forResult();
        if (result == null ? void 0 : result.bool) {
          if (!event.logged) {
            player.logSkill(event.name);
          }
          await trigger.player.draw("nodelay");
          await player.draw();
        }
      }
    }
  },
  //韩龙
  duwang: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    async content(event, trigger, player) {
      const cards2 = [];
      for (const card of ui.cardPile.childNodes) {
        if (card.name === "sha") {
          continue;
        }
        cards2.push(card);
        if (cards2.length >= 5) {
          break;
        }
      }
      if (!cards2.length) {
        return;
      }
      const next = player.addToExpansion(cards2, "gain2");
      next.gaintag.add("duwang");
      await next;
    },
    marktext: "\u523A",
    intro: {
      name: "\u523A",
      name2: "\u523A",
      content: "expansion",
      markcount: "expansion"
    },
    mod: {
      globalFrom(from, to, distance) {
        return distance + Math.min(1, from.getExpansions("duwang").filter((i) => i.name !== "sha").length);
      },
      globalTo(from, to, distance) {
        return distance + Math.min(1, to.getExpansions("duwang").filter((i) => i.name !== "sha").length);
      }
    }
  },
  cibei: {
    audio: 2,
    trigger: { global: "cardsDiscardAfter" },
    filter(event, player) {
      if (!player.getExpansions("duwang").filter((card) => card.name !== "sha").length) {
        return false;
      }
      const evt = event.getParent();
      if (evt.name !== "orderingDiscard") {
        return false;
      }
      const evtx = evt.relatedEvent || evt.getParent();
      return evtx.name === "useCard" && evtx.card.name === "sha" && evtx.card.isCard && event.cards.filterInD("d").length && game.hasPlayer2((current) => current.hasHistory("sourceDamage", (evtxx) => evtxx.card === evtx.card));
    },
    group: "cibei_fullyReady",
    async cost(event, trigger, player) {
      event.result = await player.chooseButton({
        createDialog: [`###${get.prompt(event.skill)}###<div class="text center">\u5C06\u4E00\u5F20\u201C\u523A\u201D\u7F6E\u5165\u5F03\u724C\u5806\uFF0C\u5E76\u5C06${get.translation(trigger.cards.filterInD("d"))}\u7F6E\u5165\u201C\u523A\u201D</div>`, player.getExpansions("duwang")],
        filterButton(button) {
          return button.link.name !== "sha";
        }
      }).set("filterButton", (button) => button.link.name !== "sha").forResult();
      event.result.cards = event.result.links;
    },
    async content(event, trigger, player) {
      var _a;
      const cards2 = event.cards;
      const loseEvent = player.loseToDiscardpile({ cards: cards2 });
      const expansionEvent = player.addToExpansion({
        cards: trigger.cards.filterInD("d"),
        animate: "gain2",
        gaintag: ["duwang"]
      });
      await loseEvent;
      await expansionEvent;
      if (!game.hasPlayer((current) => current.hasDiscardableCards(player, "hej"))) {
        return;
      }
      const result = await player.chooseTarget({
        prompt: "\u523A\u5317\uFF1A\u5F03\u7F6E\u4E00\u540D\u89D2\u8272\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C",
        filterTarget(card, player2, target2) {
          return target2.hasDiscardableCards(player2, "hej");
        },
        forced: true,
        ai(target2) {
          return get.effect(target2, { name: "guohe" }, get.player());
        }
      }).forResult();
      if (!result.bool || !((_a = result.targets) == null ? void 0 : _a.length)) {
        return;
      }
      const target = result.targets[0];
      player.line(target);
      const discardEvent = player.discardPlayerCard({
        target,
        position: "hej",
        forced: true
      });
      player.addExpose(0.1);
      await discardEvent;
    },
    ai: {
      combo: "duwang"
    },
    subSkill: {
      fullyReady: {
        audio: "cibei",
        trigger: { global: "phaseEnd" },
        forced: true,
        locked: false,
        filter(event, player) {
          const storage = player.getExpansions("duwang");
          return storage.length > 0 && storage.every((i) => i.name === "sha");
        },
        async content(event, trigger, player) {
          const next = player.gain({
            cards: player.getExpansions("duwang"),
            animate: "gain2",
            gaintag: ["cibei_mark"]
          });
          player.addSkill("cibei_mark");
          await next;
        }
      },
      mark: {
        trigger: { player: "useCard1" },
        onremove: true,
        charlotte: true,
        silent: true,
        firstDo: true,
        filter(event, player) {
          return player.hasHistory("lose", (evt) => {
            const evtx = evt.relatedEvent || evt.getParent();
            if (evtx !== event) {
              return false;
            }
            return Object.values(evt.gaintag_map).some((tags) => tags.includes("cibei_mark"));
          });
        },
        async content(event, trigger, player) {
          if (trigger.addCount !== false) {
            trigger.addCount = false;
            const stat = player.getStat().card;
            const name = trigger.card.name;
            if (typeof stat[name] === "number") {
              stat[name]--;
            }
          }
        },
        mod: {
          ignoredHandcard(card, player) {
            if (card.hasGaintag("cibei_mark")) {
              return true;
            }
          },
          cardDiscardable(card, player, name) {
            if (card.hasGaintag("cibei_mark")) {
              return false;
            }
          },
          canBeDiscarded(card) {
            if (card.hasGaintag("cibei_mark")) {
              return false;
            }
          },
          targetInRange(card, player, target) {
            if (!card.cards) {
              return;
            }
            if (card.cards.some((i) => i.hasGaintag("cibei_mark"))) {
              return true;
            }
          },
          cardUsable(card, player) {
            if (!card.cards) {
              return;
            }
            if (card.cards.some((i) => i.hasGaintag("cibei_mark"))) {
              return true;
            }
          }
        }
      }
    }
  },
  //武安国
  diezhang: {
    audio: 2,
    locked: false,
    zhuanhuanji(player, skill) {
      if (!player.storage.duanwan) {
        player.storage[skill] = !player.storage[skill];
      }
    },
    trigger: { global: ["eventNeutralized", "shaMiss"] },
    filter(event, player) {
      if (player.hasSkill("diezhang_used")) {
        return false;
      }
      if (event.type !== "card") {
        return false;
      }
      const evt = event._neutralize_event;
      const user = event.player;
      let responder;
      if (event.name === "sha") {
        responder = event.target;
      } else {
        if (evt.type !== "card") {
          return false;
        }
        responder = evt.player;
      }
      if (!player.storage.diezhang) {
        if (user !== player || responder === player) {
          return false;
        }
        return player.countDiscardableCards(player, "he") > 0 && player.canUse("sha", responder, false);
      }
      if (user === player || responder !== player) {
        return false;
      }
      return player.canUse("sha", user, false);
    },
    async cost(event, trigger, player) {
      const evt = trigger._neutralize_event;
      const user = trigger.player;
      const responder = trigger.name === "sha" ? trigger.target : evt.player;
      const num = player.storage.duanwan ? 2 : 1;
      const target = player.storage.diezhang ? user : responder;
      const next = player.storage.diezhang ? player.chooseBool({
        prompt: get.prompt("diezhang", target),
        prompt2: `\u6478${get.cnNumber(num)}\u5F20\u724C\uFF0C\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011`,
        ai() {
          return get.event().goon;
        }
      }) : player.chooseToDiscard({
        prompt: get.prompt("diezhang", target),
        prompt2: `\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528${get.cnNumber(num)}\u5F20\u3010\u6740\u3011`,
        position: "he",
        ai(card) {
          return get.event().goon ? 6 - get.value(card) : 0;
        }
      }).set("chooseonly", true);
      next.set("goon", get.effect(target, { name: "sha" }, player, player) > 0);
      event.result = await next.forResult();
      event.result.targets = [target];
      event.result.cost_data = {
        num
      };
    },
    logTarget: "targets",
    async content(event, trigger, player) {
      var _a;
      if (player.storage.duanwan) {
        player.addTempSkill("diezhang_used");
      }
      player.changeZhuanhuanji("diezhang");
      const target = event.targets[0];
      const num = event.cost_data.num;
      if (!((_a = event.cards) == null ? void 0 : _a.length)) {
        await player.draw({
          num,
          nodelay: true
        });
        await player.useCard({
          card: get.autoViewAs({ name: "sha", isCard: true }),
          targets: [target],
          addCount: false
        });
        return;
      }
      await player.discard({ cards: event.cards });
      for (let i = 0; i < num; ++i) {
        await player.useCard({
          card: get.autoViewAs({ name: "sha", isCard: true }),
          targets: [target],
          addCount: false
        });
      }
    },
    marktext: "\u262F",
    mark: true,
    intro: {
      content(storage, player) {
        const cnNum = get.cnNumber(player.storage.duanwan ? 2 : 1);
        if (storage) {
          return `\u5F53\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u88AB\u4F60\u62B5\u6D88\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478${cnNum}\u5F20\u724C\uFF0C\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002`;
        }
        return `\u5F53\u4F60\u4F7F\u7528\u724C\u88AB\u5176\u4ED6\u89D2\u8272\u62B5\u6D88\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528${cnNum}\u5F20\u3010\u6740\u3011\u3002`;
      }
    },
    mod: {
      cardUsable(card, player, num) {
        if (!player.storage.duanwan && card.name === "sha") {
          return num + 1;
        }
      }
    },
    subSkill: { used: { charlotte: true } }
  },
  duanwan: {
    audio: 2,
    enable: "chooseToUse",
    skillAnimation: true,
    animationColor: "soil",
    limited: true,
    filter(event, player) {
      return event.type === "dying" && player === event.dying;
    },
    async content(event, trigger, player) {
      player.changeZhuanhuanji("diezhang");
      player.awakenSkill(event.name);
      const num = 2 - player.hp;
      if (num > 0) {
        await player.recover({ num });
      }
    },
    ai: {
      save: true,
      skillTagFilter(player, tag, target) {
        return player === target;
      },
      result: { player: 1 }
    }
  },
  //李婉
  liandui: {
    audio: 2,
    trigger: { global: "useCard" },
    filter(event, player) {
      const history = game.getAllGlobalHistory("useCard");
      const index = history.indexOf(event);
      if (index <= 0) {
        return false;
      }
      const previous = history[index - 1].player;
      if (event.player == player && previous != player && previous.isIn()) {
        return true;
      }
      if (event.player != player && previous == player) {
        return true;
      }
      return false;
    },
    async cost(event, trigger, player) {
      if (!trigger.player) {
        return;
      }
      const history = game.getAllGlobalHistory("useCard");
      const index = history.indexOf(trigger);
      const previous = history[index - 1].player;
      const result = await trigger.player.chooseBool("\u662F\u5426\u5BF9" + get.translation(previous) + "\u53D1\u52A8\u3010\u8054\u5BF9\u3011\uFF1F", "\u4EE4" + get.translation(previous) + "\u6478\u4E24\u5F20\u724C").set("ai", () => _status.event.bool).set("bool", get.effect(previous, { name: "draw" }, trigger.player, trigger.player) > 0).forResult();
      if (result.bool) {
        event.result = { bool: true, cost_data: previous };
      }
    },
    async content(event, trigger, player) {
      const { cost_data: previous } = event;
      previous.draw(2);
    }
  },
  biejun: {
    audio: 2,
    global: "biejun_give",
    trigger: { player: "damageBegin4" },
    filter(event, player) {
      return !player.hasSkill("biejun_used") && player.countCards("h", (card) => {
        return card.hasGaintag("biejun");
      }) == 0;
    },
    prompt2: "\u7FFB\u9762\u5E76\u9632\u6B62\u6B64\u4F24\u5BB3",
    check(event, player) {
      return player.isTurnedOver() || event.num >= player.hp || get.distance(_status.currentPhase, player, "absolute") >= 3;
    },
    async content(event, trigger, player) {
      player.addTempSkill("biejun_used");
      player.turnOver();
      trigger.cancel();
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (player.hasSkillTag("jueqing", false, target)) {
            return [1, -2];
          }
          if (get.tag(card, "damage")) {
            if (lib.skill.biejun.filter(null, target) && target.isTurnedOver()) {
              return [0, 1];
            }
          }
        }
      }
    },
    subSkill: {
      used: { charlotte: true },
      give: {
        audio: 2,
        enable: "phaseUse",
        usable: 1,
        filter(event, player) {
          if (!player.countCards("h")) {
            return false;
          }
          var targets = game.filterPlayer(function(current) {
            return current != player && current.hasSkill("biejun");
          });
          if (!targets.length) {
            return false;
          }
          return true;
        },
        selectCard: 1,
        filterCard: true,
        chessForceAll: true,
        filterTarget(card, player, target) {
          return target.hasSkill("biejun");
        },
        selectTarget() {
          var player = _status.event.player;
          var targets = game.filterPlayer(function(current) {
            return current != player && current.hasSkill("biejun");
          });
          return targets.length > 1 ? 1 : -1;
        },
        complexSelect: true,
        prompt() {
          var player = _status.event.player;
          var targets = game.filterPlayer(function(current) {
            return current != player && current.hasSkill("biejun");
          });
          return "\u5C06\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9" + get.translation(targets) + (targets.length > 1 ? "\u4E2D\u7684\u4E00\u4EBA" : "");
        },
        position: "h",
        discard: false,
        lose: false,
        delay: false,
        check(card) {
          const player = _status.event.player;
          if (game.hasPlayer((current) => lib.skill.biejun_give.filterTarget(null, player, current) && get.attitude(player, current) > 0)) {
            return 5 - get.value(card);
          }
          return -get.value(card);
        },
        async content(event, trigger, player) {
          game.trySkillAudio("biejun", event.target);
          player.give(event.cards, event.target).gaintag.add("biejun");
          event.target.addTempSkill("biejun_tag");
        },
        ai: {
          order: 2,
          result: { target: 1 }
        }
      },
      tag: {
        charlotte: true,
        forced: true,
        onremove(player) {
          player.removeGaintag("biejun");
        }
      }
    }
  },
  //诸葛尚
  sangu: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    direct: true,
    getEffect(player, target, event, list1, list2) {
      const att = get.attitude(player, target);
      if (att === 0) {
        return 0;
      }
      const getv = (name, player2, arg) => {
        let v = event.getTempCache("sangu", `${player2.playerid}${name}`);
        if (typeof v === "number") {
          return v;
        }
        v = player2.getUseValue({ name, storage: { sangu: true } }, arg);
        event.putTempCache("sangu", `${player2.playerid}${name}`, v);
        return v;
      };
      if (att < 0) {
        for (const name of list1) {
          if (getv(name, target) <= 0) {
            return -att * Math.sqrt(get.threaten(target)) * 2;
          }
        }
        return 0;
      }
      let list = list1.concat(player.hp > 1 ? list2 : []);
      let eff = 0;
      list.sort((a, b) => getv(b, target) - getv(a, target));
      list = list.slice(3);
      for (const name of list) {
        const res = getv(name, target);
        if (res <= 5) {
          break;
        }
        eff += res;
      }
      return Math.sqrt(eff / 1.5) * att;
    },
    async content(event, trigger, player) {
      var _a, _b;
      const list1 = [];
      const list2 = [];
      const used = player.iterHistory("useCard").map((evt) => evt.card.name).toArray();
      for (const name of lib.inpile) {
        if (name !== "sha") {
          const type = get.type(name);
          if (type !== "trick") {
            continue;
          }
          const info = lib.card[name];
          if (!info || info.singleCard || info.notarget) {
            continue;
          }
        }
        if (used.includes(name)) {
          list1.push(name);
        } else {
          list2.push(name);
        }
      }
      if (!list1.length && !list2.length) {
        return;
      }
      const targetResult = await player.chooseTarget({
        prompt: get.prompt2("sangu"),
        filterTarget: lib.filter.notMe,
        ai(target2) {
          return lib.skill.sangu.getEffect(_status.event.player, target2, _status.event.getTrigger(), _status.event.list1, _status.event.list2);
        }
      }).set("list1", list1).set("list2", list2).forResult();
      if (!targetResult.bool || !((_a = targetResult.targets) == null ? void 0 : _a.length)) {
        return;
      }
      const target = targetResult.targets[0];
      player.logSkill("sangu", target);
      event.target = target;
      const dialog = [`\u4E3A${get.translation(target)}\u9009\u62E9\u81F3\u591A\u4E09\u4E2A\u724C\u540D`];
      if (list1.length) {
        dialog.push('<div class="text center">\u672C\u56DE\u5408\u5DF2\u4F7F\u7528\u8FC7\u7684\u724C</div>');
        dialog.push([list1.map((i) => [get.type(i), "", i]), "vcard"]);
      }
      if (list2.length) {
        dialog.push('<div class="text center">\u672C\u56DE\u5408\u672A\u4F7F\u7528\u8FC7\u7684\u724C</div>');
        dialog.push([list2.map((i) => [get.type(i), "", i]), "vcard"]);
      }
      const buttonResult = await player.chooseButton({
        createDialog: dialog,
        selectButton: [1, 3],
        forced: true,
        ai(button) {
          var _a2;
          const name = button.link[2];
          const list = _status.event.list;
          const player2 = _status.event.player;
          const target2 = (_a2 = _status.event.getParent()) == null ? void 0 : _a2.target;
          const triggerEvent = _status.event.getTrigger();
          const getv = (name2, player3) => {
            let v = triggerEvent.getTempCache("sangu", `${player3.playerid}${name2}`);
            if (typeof v === "number") {
              return v;
            }
            v = player3.getUseValue({ name: name2, storage: { sangu: true } });
            triggerEvent.putTempCache("sangu", `${player3.playerid}${name2}`, v);
            return v;
          };
          if (get.attitude(player2, target2) < 0) {
            if (!list.includes(name)) {
              return 0;
            }
            return -getv(name, target2);
          }
          if (player2.hp < 2 && !list.includes(name)) {
            return 0;
          }
          let val = getv(name, target2);
          const base = 5;
          val = Math.min(15, val - base);
          if (name === "wuzhong" || name === "dongzhuxianji") {
            val += 15;
          } else if (name === "shunshou") {
            val += 6;
          }
          return val;
        }
      }).set("list", list1).forResult();
      if (!buttonResult.bool || !((_b = buttonResult.links) == null ? void 0 : _b.length)) {
        return;
      }
      const names = buttonResult.links.map((i) => i[2]);
      if (!target.storage.sangu_effect) {
        target.storage.sangu_effect = [];
      }
      target.storage.sangu_effect = target.storage.sangu_effect.concat(names);
      game.log(player, "\u4E3A", target, "\u9009\u62E9\u4E86", `#y${get.translation(names)}`);
      target.addTempSkill("sangu_effect", { player: "phaseUseAfter" });
      target.markSkill("sangu_effect");
      const allUsed = names.every((name) => used.includes(name));
      if (allUsed) {
        target.addTempSkill("sangu_prevent", { player: "phaseUseAfter" });
        target.markAuto("sangu_prevent", [player]);
      }
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          if (get.tag(card, "damage") && card.storage && card.storage.sangu) {
            return "zeroplayertarget";
          }
        }
      }
    },
    subSkill: {
      effect: {
        trigger: { player: "phaseUseBegin" },
        charlotte: true,
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          player.addTempSkill("sangu_viewas");
        },
        onremove: true,
        intro: {
          mark(dialog, storage, player) {
            if (!storage || !storage.length) {
              return "\u5F53\u524D\u65E0\u53EF\u7528\u724C";
            }
            dialog.add([[storage[0]], "vcard"]);
            if (storage.length > 1) {
              dialog.addSmall([storage.slice(1), "vcard"]);
            }
          },
          content: "$"
        }
      },
      viewas: {
        hiddenCard(player, name) {
          const storage = player.getStorage("sangu_effect");
          if (!storage.length) {
            return;
          }
          return name === storage[0];
        },
        mod: {
          cardname(card, player) {
            if (_status.event.name !== "chooseToUse" || _status.event.skill) {
              return;
            }
            const storage = player.getStorage("sangu_effect");
            if (!storage.length) {
              return;
            }
            return storage[0];
          },
          cardnature(card, player) {
            if (_status.event.name !== "chooseToUse" || _status.event.skill) {
              return;
            }
            const storage = player.getStorage("sangu_effect");
            if (!storage.length) {
              return;
            }
            return false;
          }
        },
        trigger: { player: ["useCard", "respond"] },
        forced: true,
        charlotte: true,
        filter(event, player) {
          return event.cards.length > 0 && player.getStorage("sangu_effect").length > 0;
        },
        async content(event, trigger, player) {
          if (!trigger.card.storage) {
            trigger.card.storage = {};
          }
          trigger.card.storage.sangu = true;
          player.unmarkAuto("sangu_effect", [player.getStorage("sangu_effect")[0]]);
        }
      },
      prevent: {
        trigger: { source: "damageBegin2" },
        forced: true,
        charlotte: true,
        onremove: true,
        filter(event, player) {
          return event.card && event.card.storage && event.card.storage.sangu && player.getStorage("sangu_prevent").includes(event.player);
        },
        async content(event, trigger, player) {
          trigger.cancel();
        }
      }
    }
  },
  yizu: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    forced: true,
    usable: 1,
    filter(event, player) {
      return player.isDamaged() && player.hp <= event.player.hp && (event.card.name == "sha" || event.card.name == "juedou");
    },
    async content(event, trigger, player) {
      await player.recover();
    },
    ai: {
      effect: {
        target_use(card, player, target, current) {
          if (target.isHealthy() || card.name != "sha" && card.name != "juedou") {
            return;
          }
          if (target.storage.counttrigger && target.storage.counttrigger.yizu && current < 0) {
            return 5;
          }
          if (player.hp < target.hp) {
            return;
          }
          if (current > 0) {
            return 1.2;
          }
          if (get.attitude(player, target) >= 0) {
            return;
          }
          var copy = get.effect(target, { name: "shacopy" }, player, player);
          if (copy > 0 && player.isPhaseUsing() && Math.min(
            player.getCardUsable("sha"),
            player.countCards("hs", function(card2) {
              return get.name(card2) == "sha" && player.canUse(card2, target, null, true);
            })
          ) >= 2) {
            return;
          }
          return [0, 2];
        }
      }
    }
  },
  //轲比能
  kousheng: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return player.hasCards("h");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard({
        prompt: get.prompt("kousheng"),
        prompt2: "\u4F60\u53EF\u4EE5\u9009\u62E9\u4EFB\u610F\u5F20\u624B\u724C\uFF0C\u8FD9\u4E9B\u624B\u724C\u4E8E\u672C\u56DE\u5408\u5185\u89C6\u4E3A\u65E0\u6B21\u6570\u9650\u5236\u7684\u3010\u6740\u3011\u3002\u4F46\u5F53\u6709\u89D2\u8272\u53D7\u5230\u8FD9\u4E9B\u3010\u6740\u3011\u7684\u4F24\u5BB3\u540E\uFF0C\u5176\u53EF\u4EE5\u7528\u6240\u6709\u624B\u724C\u4EA4\u6362\u5269\u4F59\u7684\u724C\u3002",
        selectCard: [1, player.countCards("h")],
        position: "h",
        allowChooseAll: true,
        ai(card) {
          const player2 = _status.event.player;
          const standard = _status.event.standard;
          if (standard <= 0) {
            return 0;
          }
          const eff = player2.getUseValue(card, null, true);
          if (eff <= standard) {
            return standard - eff + 0.1;
          }
          return 0;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      player.addGaintag(event.cards, "kousheng");
      player.addTempSkill("kousheng_effect");
      await game.delayx();
    },
    subSkill: {
      effect: {
        audio: "kousheng",
        trigger: { player: "useCard1" },
        forced: true,
        charlotte: true,
        firstDo: true,
        filter(event, player) {
          if (event.card.name !== "sha") {
            return false;
          }
          return player.hasHistory("lose", (evt) => {
            const evtx = evt.relatedEvent || evt.getParent();
            if (evtx !== event) {
              return false;
            }
            return Object.values(evt.gaintag_map).some((tags) => tags.includes("kousheng"));
          });
        },
        async content(event, trigger, player) {
          if (!trigger.card.storage) {
            trigger.card.storage = {};
          }
          trigger.card.storage.kousheng = true;
          if (trigger.addCount !== false) {
            trigger.addCount = false;
            const stat = player.getStat().card;
            const name = trigger.card.name;
            if (typeof stat[name] === "number") {
              stat[name]--;
            }
          }
        },
        onremove(player) {
          player.removeGaintag("kousheng");
        },
        mod: {
          cardUsable(card, player, target) {
            if (card.name !== "sha" || !card.cards) {
              return;
            }
            if (card.cards.some((i) => i.hasGaintag("kousheng"))) {
              return Infinity;
            }
          },
          cardname(card) {
            if (get.itemtype(card) === "card" && card.hasGaintag("kousheng")) {
              return "sha";
            }
          },
          cardnature(card) {
            if (get.itemtype(card) === "card" && card.hasGaintag("kousheng")) {
              return false;
            }
          }
        },
        group: "kousheng_damage"
      },
      damage: {
        audio: "kousheng",
        trigger: { source: "damageSource" },
        forced: true,
        filter(event, player) {
          var _a;
          if (!event.card || !event.card.storage || !event.card.storage.kousheng || ((_a = event.getParent()) == null ? void 0 : _a.type) !== "card") {
            return false;
          }
          const target = event.player;
          return target.isIn() && player.hasCard((card) => card.hasGaintag("kousheng"), "h");
        },
        async content(event, trigger, player) {
          const target = trigger.player;
          const cards2 = player.getCards("h", (card) => card.hasGaintag("kousheng"));
          event.cards = cards2;
          const str = get.translation(player);
          await player.showCards(cards2, `${str}\u7684\u3010\u5BC7\u65CC\u3011\u724C`);
          if (!target.hasCards("h")) {
            return;
          }
          const result = await target.chooseBool({
            prompt: "\u662F\u5426\u4EA4\u6362\u201C\u5BC7\u65CC\u201D\u724C\uFF1F",
            prompt2: `\u7528\u4F60\u7684\u6240\u6709\u624B\u724C\u4EA4\u6362${str}\u7684\u4E0B\u5217\u201C\u5BC7\u65CC\u201D\u724C\uFF1A${get.translation(cards2)}`,
            ai() {
              var _a, _b;
              const player2 = _status.event.player;
              const target2 = (_a = _status.event.getParent()) == null ? void 0 : _a.player;
              if (player2.hasShan() || player2.hasCards("hs", { name: ["tao", "jiu"] }) || get.attitude(player2, target2) >= 0) {
                return false;
              }
              const hs1 = player2.getCards("h");
              const hs2 = ((_b = _status.event.getParent()) == null ? void 0 : _b.cards) || [];
              if ((hs2 == null ? void 0 : hs2.length) >= player2.hp) {
                return true;
              }
              if (get.value(hs1, player2) >= get.value(hs2, target2)) {
                return false;
              }
              return true;
            }
          }).forResult();
          if (!result.bool) {
            return;
          }
          await player.swapHandcards(target, cards2, target.getCards("h"));
        }
      }
    }
  },
  //陆凯
  lkbushi: {
    audio: 2,
    getBushi(player) {
      if (!player.storage.lkbushi) {
        return ["spade", "heart", "club", "diamond"];
      }
      return player.storage.lkbushi;
    },
    init(player, skill) {
      player.addTip(
        skill,
        `${get.translation(skill)}${lib.skill.lkbushi.getBushi(player).map((i) => get.translation(i)).join("")}`
      );
    },
    onremove(player, skill) {
      delete player.storage[skill];
      player.removeTip(skill);
    },
    trigger: { player: "phaseZhunbeiBegin" },
    direct: true,
    locked: false,
    async content(event, trigger, player) {
      const list = lib.skill.lkbushi.getBushi(player).map((i) => ["", "", `lukai_${i}`]);
      const result = await player.chooseToMove({
        prompt: "\u535C\u7B6E\uFF1A\u662F\u5426\u8C03\u6574\u3016\u535C\u7B6E\u3017\u7684\u82B1\u8272\u987A\u5E8F\uFF1F",
        list: [
          [
            "\u65E0\u6B21\u6570\u9650\u5236/\u4F7F\u7528\u6253\u51FA\u6478\u724C<br>\u53EF\u5F03\u724C\u65E0\u6548/\u7ED3\u675F\u9636\u6BB5\u83B7\u5F97",
            [list, "vcard"],
            (list3) => {
              const list22 = list3.map((i) => get.translation(i[2].slice(6)));
              return `\u4F60\u4F7F\u7528${list22[0]}\u724C\u65F6\u65E0\u6B21\u6570\u9650\u5236\uFF1B\u4F7F\u7528\u6216\u6253\u51FA${list22[1]}\u65F6\uFF0C\u6478\u4E00\u5F20\u724C\uFF1B<br>\u6210\u4E3A${list22[2]}\u724C\u76EE\u6807\u540E\u53EF\u5F03\u4E00\u5F20\u724C\u65E0\u6548\uFF1B\u7ED3\u675F\u9636\u6BB5\u4ECE\u724C\u5806\u83B7\u5F97\u4E00\u5F20${list22[3]}\u724C`;
            }
          ]
        ],
        processAI() {
          const player2 = _status.event.player;
          const list3 = lib.skill.lkbushi.getBushi(player2);
          const list22 = [];
          let hs = player2.getCards("hs", (card) => player2.hasValueTarget(card));
          list3.sort((a, b) => hs.filter((i) => get.suit(i) === b).length - hs.filter((i) => get.suit(i) === a).length);
          list22.push(list3.shift());
          hs = player2.getCards("hs", "sha");
          list3.sort((a, b) => hs.filter((i) => get.suit(i) === b).length - hs.filter((i) => get.suit(i) === a).length);
          list22.unshift(list3.shift());
          list3.randomSort();
          list22.addArray(list3);
          return [list22.map((i) => ["", "", `lukai_${i}`])];
        }
      }).forResult();
      if (!result.bool) {
        return;
      }
      const oldList = lib.skill.lkbushi.getBushi(player);
      const list2 = result.moved[0].map((i) => i[2].slice(6));
      if (oldList.every((suit, index) => suit === list2[index])) {
        return;
      }
      player.logSkill("lkbushi");
      player.storage.lkbushi = list2;
      player.addTip(
        "lkbushi",
        `${get.translation("lkbushi")}${lib.skill.lkbushi.getBushi(player).map((i) => get.translation(i)).join("")}`
      );
      const str = `#g${list2.map((i) => get.translation(i)).join("/")}`;
      game.log(player, "\u5C06", "#g\u3010\u535C\u7B6E\u3011", "\u7684\u82B1\u8272\u5E8F\u5217\u6539\u4E3A", str);
      await game.delayx();
    },
    mark: true,
    marktext: "\u7B6E",
    intro: {
      content(storage, player) {
        const list = lib.skill.lkbushi.getBushi(player).map((i) => get.translation(i));
        return `\u2460\u4F60\u4F7F\u7528${list[0]}\u724C\u65E0\u6B21\u6570\u9650\u5236\u3002\u2461\u5F53\u4F60\u4F7F\u7528\u6216\u6253\u51FA${list[1]}\u724C\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002\u2462\u5F53\u4F60\u6210\u4E3A${list[2]}\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u4EE4\u6B64\u724C\u5BF9\u4F60\u65E0\u6548\u3002\u2463\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u4ECE\u724C\u5806\u83B7\u5F97\u4E00\u5F20${list[3]}\u724C\u3002\u2464\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u8C03\u6574\u6B64\u6280\u80FD\u4E2D\u56DB\u79CD\u82B1\u8272\u7684\u5BF9\u5E94\u987A\u5E8F\u3002`;
      }
    },
    group: ["lkbushi_unlimit", "lkbushi_draw", "lkbushi_defend", "lkbushi_gain"],
    subSkill: {
      unlimit: {
        mod: {
          cardUsable(card, player) {
            const list = lib.skill.lkbushi.getBushi(player);
            const suit = get.suit(card);
            if (suit === "unsure" || list[0] === suit) {
              return Infinity;
            }
          }
        },
        trigger: { player: "useCard1" },
        forced: true,
        popup: false,
        silent: true,
        firstDo: true,
        filter(event, player) {
          if (event.addCount === false) {
            return false;
          }
          const list = lib.skill.lkbushi.getBushi(player);
          return list[0] === get.suit(event.card);
        },
        async content(event, trigger, player) {
          trigger.addCount = false;
          const stat = player.getStat().card;
          const name = trigger.card.name;
          if (stat[name] && typeof stat[name] === "number") {
            stat[name]--;
          }
        }
      },
      draw: {
        audio: "lkbushi",
        trigger: { player: ["useCardAfter", "respondAfter"] },
        forced: true,
        locked: false,
        filter(event, player) {
          const list = lib.skill.lkbushi.getBushi(player);
          return list[1] === get.suit(event.card);
        },
        async content(event, trigger, player) {
          await player.draw();
        }
      },
      defend: {
        audio: "lkbushi",
        trigger: { target: "useCardToTargeted" },
        direct: true,
        filter(event, player) {
          const list = lib.skill.lkbushi.getBushi(player);
          return list[2] === get.suit(event.card) && !event.excluded.includes(player) && player.countCards("he") > 0;
        },
        async content(event, trigger, player) {
          const next = player.chooseToDiscard({
            prompt: get.prompt("lkbushi"),
            prompt2: `\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u4EE4${get.translation(trigger.card)}\u5BF9\u4F60\u65E0\u6548`,
            position: "he",
            ai(card) {
              if (_status.event.eff >= 0) {
                return 0;
              }
              return -_status.event.eff * 1.1 - get.value(card);
            }
          }).set("eff", get.effect(player, trigger.card, trigger.player, player));
          next.logSkill = ["lkbushi_defend", trigger.player];
          const result = await next.forResult();
          if (result.bool) {
            trigger.excluded.add(player);
          }
        }
      },
      gain: {
        audio: "lkbushi",
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          const list = lib.skill.lkbushi.getBushi(player);
          const card = get.cardPile2((card2) => get.suit(card2, false) === list[3]);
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
  lkzhongzhuang: {
    audio: 2,
    trigger: { source: ["damageBegin1", "damageBegin4"] },
    forced: true,
    filter(event, player, name) {
      if (!event.card || event.card.name !== "sha" || event.getParent().type !== "card") {
        return false;
      }
      const range = player.getAttackRange();
      if (name === "damageBegin1") {
        return range > 3;
      }
      return range < 3 && event.num > 1;
    },
    async content(event, trigger, player) {
      if (event.triggername === "damageBegin1") {
        trigger.num++;
      } else {
        trigger.num = 1;
      }
    },
    global: "lkzhongzhuang_ai",
    subSkill: {
      ai: {
        ai: {
          filterDamage: true,
          skillTagFilter(player, tag, arg) {
            if (!arg || !arg.card || arg.card.name !== "sha") {
              return false;
            }
            return Boolean(arg.player && arg.player.hasSkill("lkzhongzhuang") && arg.player.getAttackRange() < 3);
          }
        }
      }
    }
  },
  //将星独具
  xinzhilve: {
    enable: "phaseUse",
    audio: "zhilve",
    usable: 1,
    chooseButton: {
      dialog(event, player) {
        const list = ["\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C", "\u6478\u4E00\u5F20\u724C\u5E76\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011"];
        const choiceList = ui.create.dialog("\u77E5\u7565\uFF1A\u5931\u53BB1\u70B9\u4F53\u529B\u5E76...", "forcebutton", "hidden");
        choiceList.add([
          list.map((item, i) => {
            return [i, item];
          }),
          "textbutton"
        ]);
        return choiceList;
      },
      filter(button, player) {
        if (button.link == 0) {
          return player.canMoveCard();
        }
        return player.hasUseTarget({ name: "sha", isCard: true }, false);
      },
      check(button) {
        const player = get.player();
        const link = button.link;
        if (link == 0) {
          return player.canMoveCard(true);
        }
        return player.hasValueTarget({ name: "sha", isCard: true }, false);
      },
      backup(links) {
        return lib.skill["xinzhilve_" + ["move", "use"][links[0]]];
      },
      prompt(links, player) {
        return links[0] == 0 ? "\u70B9\u51FB\u201C\u786E\u5B9A\u201D\u4EE5\u79FB\u52A8\u573A\u4E0A\u4E00\u5F20\u724C" : "\u8BF7\u9009\u62E9\u3010\u6740\u3011\u7684\u76EE\u6807";
      }
    },
    ai: {
      order(item, player) {
        return get.order({ name: "sha" }) + 0.1;
      },
      result: {
        player(player) {
          if (player.hp > 2 && (player.hasValueTarget({ name: "sha", isCard: true }, false) || player.canMoveCard(true))) {
            return 1;
          }
          return 0;
        }
      }
    },
    subSkill: {
      backup: {},
      move: {
        audio: "zhilve",
        filterCard: () => false,
        selectCard: -1,
        delay: false,
        async content(event, trigger, player) {
          await player.loseHp();
          if (player.canMoveCard()) {
            await player.moveCard(true);
          }
          player.addTempSkill("xinzhilve_mark");
          player.addMark("xinzhilve_mark", 1, false);
        }
      },
      use: {
        audio: "zhilve",
        filterCard: () => false,
        selectCard: -1,
        delay: false,
        filterTarget(card, player, target) {
          return player.canUse({ name: "sha", isCard: true }, target, false);
        },
        async content(event, trigger, player) {
          await player.loseHp();
          await player.draw();
          const next = player.useCard({ name: "sha", isCard: true }, false, event.target);
          next.forceDie = true;
          await next;
          player.addTempSkill("xinzhilve_mark");
          player.addMark("xinzhilve_mark", 1, false);
        },
        ai: {
          result: {
            target(player, target) {
              return get.effect(target, { name: "sha" }, player, target);
            }
          }
        }
      },
      mark: {
        markimage: "image/card/handcard.png",
        charlotte: true,
        onremove: true,
        intro: { content: "\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+#" },
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("xinzhilve_mark");
          }
        }
      }
    }
  },
  xinxhzhiyan: {
    audio: "xhzhiyan",
    enable: "phaseUse",
    filter(event, player) {
      const list = player.getStorage("xinxhzhiyan_used");
      return !list.includes("give") && player.countCards("h") > player.hp || !list.includes("draw") && player.countCards("h") < player.maxHp;
    },
    filterCard: true,
    selectCard() {
      var player = _status.event.player;
      const list = player.getStorage("xinxhzhiyan_used");
      if (list.includes("give")) {
        return 0;
      }
      var num = Math.max(0, player.countCards("h") - player.hp);
      if (ui.selected.cards.length || !list.includes("draw") || player.countCards("h") >= player.maxHp) {
        return [num, num];
      }
      return [0, num];
    },
    filterTarget: lib.filter.notMe,
    selectTarget() {
      if (ui.selected.cards.length) {
        return [1, 1];
      }
      return [0, 0];
    },
    check(card) {
      var player = _status.event.player;
      var checkx = function(card2) {
        if (player.getUseValue(card2, null, true) <= 0 && game.hasPlayer(function(current) {
          return current != player && get.value(card2, current) > 0 && get.attitude(player, current) > 0;
        })) {
          return 2;
        }
        return 1;
      };
      if (player.countCards("h", function(card2) {
        return checkx(card2) > 0;
      }) < player.countCards("h") - player.hp) {
        return 0;
      }
      return checkx(card);
    },
    delay: false,
    discard: false,
    lose: false,
    allowChooseAll: true,
    async content(event, trigger, player) {
      var _a;
      const bool = ((_a = event.cards) == null ? void 0 : _a.length) > 0;
      player.addTempSkill("xinxhzhiyan_used", "phaseUseEnd");
      if (!bool) {
        player.markAuto("xinxhzhiyan_used", "draw");
        player.addTempSkill("xinxhzhiyan_false", "phaseUseEnd");
        player.draw(player.maxHp - player.countCards("h"));
      } else {
        player.markAuto("xinxhzhiyan_used", "give");
        player.give(event.cards, event.target);
      }
    },
    ai: {
      order(obj, player) {
        if (player.countCards("h") > player.hp) {
          return 10;
        }
        return 0.5;
      },
      result: {
        player(player, target) {
          if (!ui.selected.cards.length && player.countCards("h") < player.maxHp) {
            return 1;
          }
          return 0;
        },
        target: 1
      }
    }
  },
  xinxhzhiyan_used: {
    charlotte: true,
    onremove: true
  },
  xinxhzhiyan_false: {
    mod: {
      playerEnabled(card, player, target) {
        if (player != target && (!get.info(card) || !get.info(card).singleCard || !ui.selected.targets.length)) {
          return false;
        }
      }
    },
    charlotte: true,
    mark: true,
    intro: {
      content: "\u4E0D\u80FD\u5BF9\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C"
    }
  },
  weifeng: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    forced: true,
    filter(event, player) {
      var _a;
      if (!((_a = event.targets) == null ? void 0 : _a.some((target) => target !== player && !target.storage.weifeng2))) {
        return false;
      }
      const evt = event.getParent("phaseUse");
      if ((evt == null ? void 0 : evt.player) !== player) {
        return false;
      }
      if (!get.tag(event.card, "damage")) {
        return false;
      }
      if (!["basic", "trick"].includes(get.type(event.card))) {
        return false;
      }
      return player.getHistory("useCard", (ev) => ev.getParent("phaseUse") === evt && get.tag(ev.card, "damage") && ["basic", "trick"].includes(get.type(ev.card))).indexOf(event) === 0 && game.hasPlayer((current) => current !== player && !current.storage.weifeng2 && event.targets.includes(current));
    },
    async content(event, trigger, player) {
      var _a;
      const result = await player.chooseTarget({
        prompt: `\u5A01\u98CE\uFF1A\u8BF7\u9009\u62E9\u4E00\u4E2A\u76EE\u6807\uFF0C\u4EE4\u5176\u83B7\u5F97\u4E00\u4E2A\u3010\u60E7(${get.translation(trigger.card.name)})\u3011\u6807\u8BB0`,
        filterTarget(_card, player2, target2) {
          return player2 !== target2 && !target2.storage.weifeng2 && _status.event.getTrigger().targets.includes(target2);
        },
        forced: true,
        ai(target2) {
          return -get.attitude(_status.event.player, target2);
        }
      }).forResult();
      if (!result.bool || !((_a = result.targets) == null ? void 0 : _a.length)) {
        return;
      }
      const target = result.targets[0];
      target.storage.weifeng2 = trigger.card.name;
      player.line(target, "green");
      game.log(target, "\u83B7\u5F97\u4E86\u4E00\u4E2A", `#g\u3010\u60E7(${get.translation(trigger.card.name)})\u3011`, "\u6807\u8BB0");
      target.markSkill("weifeng2");
      player.addSkill("weifeng3");
    }
  },
  weifeng2: {
    intro: {
      content: "\u5F53\u524D\u201C\u60E7\u201D\u6807\u8BB0\u540D\u79F0\uFF1A$",
      onunmark(storage, player) {
        if (!player.storage.weifeng2) {
          return;
        }
        game.log(player, "\u79FB\u53BB\u4E86\u4E00\u4E2A", `#g\u3010\u60E7(${get.translation(player.storage.weifeng2)})\u3011`, "\u6807\u8BB0");
        delete player.storage.weifeng2;
      }
    },
    marktext: "\u60E7"
  },
  weifeng3: {
    trigger: {
      global: "damageBegin3",
      player: ["phaseZhunbeiBegin", "dieBegin"]
    },
    forced: true,
    popup: false,
    sourceSkill: "weifeng",
    filter(event, player) {
      if (event.name !== "damage") {
        return true;
      }
      return event.player !== player && typeof event.player.storage.weifeng2 === "string";
    },
    async content(event, trigger, player) {
      if (trigger.name !== "damage") {
        for (const current of game.filterPlayer((current2) => current2.storage.weifeng2)) {
          current.unmarkSkill("weifeng2");
        }
        player.removeSkill("weifeng3");
        return;
      }
      player.logSkill("weifeng", trigger.player);
      let gainEvent;
      if (trigger.card && trigger.card.name === trigger.player.storage.weifeng2) {
        trigger.num++;
      } else if (trigger.player.countGainableCards(player, "he") > 0) {
        gainEvent = player.gainPlayerCard({
          target: trigger.player,
          position: "he",
          forced: true
        });
      }
      trigger.player.unmarkSkill("weifeng2");
      if (gainEvent) {
        await gainEvent;
      }
    }
  },
  gnjinfan: {
    trigger: { player: "phaseDiscardBegin" },
    locked: false,
    audio: 2,
    filter(event, player) {
      const list = player.iterableGetCards("s", (card) => card.hasGaintag("gnjinfan")).map((card) => get.suit(card)).toArray();
      if (list.length >= lib.suit.length) {
        return false;
      }
      return _status.connectMode || player.hasCards("h", (card) => !list.includes(get.suit(card)));
    },
    async cost(event, trigger, player) {
      const max = (() => {
        const list = new Set(player.iterableGetCards("s", (card) => card.hasGaintag("gnjinfan")).map((card) => get.suit(card)));
        const list2 = new Set(player.iterableGetCards("h").map((card) => get.suit(card)));
        return Math.max(1, list2.difference(list).size);
      })();
      event.result = await player.chooseCard({
        prompt: get.prompt("gnjinfan"),
        prompt2: "\u5C06\u4EFB\u610F\u5F20\u624B\u724C\u5F53\u505A\u201C\u94C3\u201D\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A",
        filterCard(card, player2) {
          const suit = get.suit(card, player2);
          return !player2.countCards("s", (cardx) => cardx.hasGaintag("gnjinfan") && get.suit(cardx, false) === suit) && !ui.selected.cards.some((cardx) => get.suit(cardx, player2) === suit);
        },
        selectCard: [1, max],
        position: "h",
        complexCard: true,
        ai(card) {
          const player2 = _status.event.player;
          if (player2.hasUseTarget(card) && !player2.hasValueTarget(card)) {
            return 0;
          }
          if (["sha", "shan", "wuxie", "caochuan"].includes(card.name)) {
            return 2 + Math.random();
          }
          return 1 + Math.random();
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      game.log(player, "\u5C06", event.cards, "\u653E\u5230\u4E86\u6B66\u5C06\u724C\u4E0A");
      const next = player.loseToSpecial(event.cards, "gnjinfan");
      next.visible = true;
      await next;
      player.markSkill("gnjinfan");
    },
    group: ["gnjinfan_gain"],
    marktext: "\u94C3",
    intro: {
      mark(dialog, storage, player) {
        dialog.addAuto(player.getCards("s", (card) => card.hasGaintag("gnjinfan")));
      },
      markcount(storage, player) {
        return player.getCards("s", (card) => card.hasGaintag("gnjinfan")).length;
      },
      onunmark(storage, player) {
        const cards2 = player.getCards("s", (card) => card.hasGaintag("gnjinfan"));
        if (cards2.length) {
          player.lose({
            cards: cards2,
            position: ui.discardPile
          });
          player.$throw(cards2, 1e3);
          game.log(cards2, "\u8FDB\u5165\u4E86\u5F03\u724C\u5806");
        }
      }
    },
    mod: {
      aiOrder(player, card, num) {
        if (get.itemtype(card) === "card" && card.hasGaintag("gnjinfan")) {
          return num + 0.5;
        }
      }
    },
    init(player, skill) {
      player.addSkill("gnjinfan_nouse");
    },
    onremove(player, skill) {
      player.removeSkill("gnjinfan_nouse");
    },
    subSkill: {
      nouse: {
        charlotte: true,
        locked: true,
        mod: {
          cardEnabled2(card, player) {
            if (get.itemtype(card) !== "card" || !card.hasGaintag("gnjinfan")) {
              return;
            }
            if (!player.hasSkill("gnjinfan")) {
              return false;
            }
          }
        }
      }
    }
  },
  gnjinfan_gain: {
    audio: "gnjinfan",
    trigger: { player: "loseAfter" },
    forced: true,
    sourceSkill: "gnjinfan",
    filter(event, player) {
      if (!event.ss || !event.ss.length) {
        return false;
      }
      for (const i in event.gaintag_map) {
        if (event.gaintag_map[i].includes("gnjinfan")) {
          return true;
        }
        return false;
      }
    },
    async content(event, trigger, player) {
      const cards2 = [];
      for (const i of trigger.ss) {
        if (!trigger.gaintag_map[i.cardid] || !trigger.gaintag_map[i.cardid].includes("gnjinfan")) {
          continue;
        }
        const suit = get.suit(i, false);
        const card = get.cardPile2((card2) => !cards2.includes(card2) && get.suit(card2, false) === suit);
        if (card) {
          cards2.push(card);
        }
      }
      const next = cards2.length ? player.gain({ cards: cards2, animate: "gain2" }) : null;
      const num = player.countCards("s", (card) => card.hasGaintag("gnjinfan"));
      if (num) {
        player.markSkill("gnjinfan");
      } else {
        player.unmarkSkill("gnjinfan");
      }
      if (cards2.length) {
        await next;
      }
      game.updateRoundNumber();
    }
  },
  gnsheque: {
    audio: 2,
    trigger: { global: "phaseZhunbeiBegin" },
    direct: true,
    filter(event, player) {
      return event.player.isIn() && event.player.countCards("e") > 0 && lib.filter.targetEnabled({ name: "sha" }, player, event.player) && (player.hasSha() || _status.connectMode && player.countCards("h") > 0);
    },
    clearTime: true,
    async content(event, trigger, player) {
      await player.chooseToUse({
        prompt: "\u5C04\u5374\uFF1A\u662F\u5426\u5BF9" + get.translation(trigger.player) + "\u4F7F\u7528\u4E00\u5F20\u6740\uFF1F",
        filterCard(card, player2, event2) {
          if (get.name(card) != "sha") {
            return false;
          }
          return lib.filter.filterCard.call(this, card, player2, event2);
        },
        filterTarget(card, player2, target) {
          var _a;
          if (target != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
            return false;
          }
          return (_a = lib.filter.targetEnabled.call(this, card, player2, target)) != null ? _a : false;
        }
      }).set("logSkill", "gnsheque").set("complexSelect", true).set("sourcex", trigger.player).set("oncard", (card) => {
        try {
          card.gnsheque_tag = true;
        } catch (e) {
          alert("\u53D1\u751F\u4E86\u4E00\u4E2A\u5BFC\u81F4\u3010\u5C04\u5374\u3011\u65E0\u6CD5\u6B63\u5E38\u89E6\u53D1\u65E0\u89C6\u9632\u5177\u6548\u679C\u7684\u9519\u8BEF\u3002\u8BF7\u5173\u95ED\u5341\u5468\u5E74UI/\u624B\u6740ui\u7B49\u6269\u5C55\u4EE5\u89E3\u51B3");
        }
      });
    },
    ai: {
      unequip: true,
      unequip_ai: true,
      skillTagFilter(player, tag, arg) {
        if (tag == "unequip_ai") {
          if (_status.event.getParent().name != "gnsheque") {
            return false;
          }
        } else if (!arg || !arg.card || !arg.card.gnsheque_tag) {
          return false;
        }
      }
    }
  },
  //猩黄忠
  spshidi: {
    audio: 2,
    trigger: { player: ["phaseZhunbeiBegin", "phaseJieshuBegin"] },
    zhuanhuanji: "number",
    filter(event, player) {
      return player.countMark("spshidi") % 2 == ["phaseJieshu", "phaseZhunbei"].indexOf(event.name);
    },
    logAudio(event, player) {
      return "spshidi" + (2 - player.countMark("spshidi") % 2) + ".mp3";
    },
    forced: true,
    async content(event, trigger, player) {
      player.changeZhuanhuanji("spshidi");
    },
    mod: {
      globalFrom(from, to, distance) {
        if (from.countMark("spshidi") % 2 == 0) {
          return distance - 1;
        }
      },
      globalTo(from, to, distance) {
        if (to.countMark("spshidi") % 2 == 1) {
          return distance + 1;
        }
      },
      aiOrder(player, card, num) {
        if (player.countMark("spshidi") % 2 == 0 && card.name == "sha" && get.color(card) == "black") {
          return num + 0.1;
        }
      }
    },
    mark: true,
    marktext: "\u262F",
    intro: {
      content(storage, player) {
        return "\u5DF2\u8F6C\u6362\u8FC7" + (storage || 0) + "\u6B21";
      }
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if (!arg || !arg.card || !arg.target || arg.card.name != "sha") {
          return false;
        }
        return player.countMark("spshidi") % 2 == 0 && get.color(arg.card) == "black";
      }
    },
    group: ["spshidi_use", "spshidi_beused"],
    subSkill: {
      use: {
        audio: "spshidi1.mp3",
        trigger: { player: "useCard" },
        forced: true,
        filter(event, player) {
          return event.card.name == "sha" && player.countMark("spshidi") % 2 == 0 && get.color(event.card, false) == "black";
        },
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.players);
        }
      },
      beused: {
        audio: "spshidi2.mp3",
        trigger: { target: "useCardToTargeted" },
        forced: true,
        filter(event, player) {
          return event.card.name == "sha" && player.countMark("spshidi") % 2 == 1 && get.color(event.card, false) == "red";
        },
        async content(event, trigger, player) {
          trigger.directHit.add(player);
        }
      }
    }
  },
  spyishi: {
    audio: 2,
    trigger: { source: "damageBegin2" },
    filter(event, player) {
      return player != event.player && event.player.countCards("e") > 0;
    },
    check(event, player) {
      return get.damageEffect(event.player, player, player) <= 0 || get.attitude(player, event.player) <= 0 && !event.player.hasSkillTag("noe") && event.player.hasCard(function(card) {
        return get.value(card) > 9 - event.player.hp;
      }, "e");
    },
    logTarget: "player",
    async content(event, trigger, player) {
      trigger.num--;
      await player.gainPlayerCard({
        target: trigger.player,
        position: "e",
        forced: true
      });
    }
  },
  spqishe: {
    audio: 2,
    enable: "chooseToUse",
    viewAs: { name: "jiu" },
    filterCard: { type: "equip" },
    position: "hes",
    viewAsFilter(player) {
      return player.hasCard({ type: "equip" }, "ehs");
    },
    check(card) {
      if (_status.event.type == "dying") {
        return 1 / (get.value(card) || 0.5);
      }
      return 5 - get.value(card);
    },
    locked: false,
    mod: {
      maxHandcard(player, num) {
        return num + player.countCards("e");
      }
    }
  },
  //☆胃炎
  mbguli: {
    audio: 2,
    enable: "phaseUse",
    filterCard: true,
    selectCard: -1,
    position: "h",
    usable: 1,
    filter(event, player) {
      var hs = player.getCards("h");
      if (!hs.length) {
        return false;
      }
      for (var card of hs) {
        var mod2 = game.checkMod(card, player, "unchanged", "cardEnabled2", player);
        if (mod2 === false) {
          return false;
        }
      }
      return event.filterCard(get.autoViewAs({ name: "sha" }, hs));
    },
    viewAs: {
      name: "sha",
      storage: { mbguli: true }
    },
    onuse(links, player) {
      player.addTempSkill("mbguli_effect", "phaseUseAfter");
    },
    locked: false,
    mod: {
      cardUsable(card, player) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.mbguli) {
          return Infinity;
        }
      }
    },
    ai: {
      order(item, player) {
        player != null ? player : player = get.player();
        if ((player == null ? void 0 : player.countCards("h")) == 1) {
          return 114514;
        }
        return 1;
      },
      threaten: 1.14514,
      unequip_ai: true,
      skillTagFilter(player, tag, arg) {
        if (arg && arg.name == "sha" && arg.card && arg.card.storage && arg.card.storage.mbguli) {
          return true;
        }
        return false;
      }
    },
    subSkill: {
      effect: {
        audio: "mbguli",
        trigger: { global: "useCardAfter" },
        charlotte: true,
        prompt2: "\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u82E5\u6B64\u724C\u672A\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B",
        check(event, player) {
          const bool = game.hasPlayer2((current) => {
            return current.hasHistory("damage", (evt) => evt.card == event.card);
          }, true);
          if (bool) {
            return true;
          }
          const num = player.maxHp - player.countCards("h");
          return num >= 3 && player.hp >= 2 || num >= 2 && player.hp >= 3;
        },
        filter(event, player) {
          var _a;
          return (_a = event.card.storage) == null ? void 0 : _a.mbguli;
        },
        async content(event, trigger, player) {
          await player.drawTo(player.maxHp);
          if (game.hasPlayer2((current) => {
            return current.hasHistory("damage", (evt) => evt.card == trigger.card);
          }, true)) {
            return;
          }
          await player.loseHp();
        },
        group: "mbguli_unequip"
      },
      unequip: {
        trigger: {
          player: "useCardToPlayered"
        },
        filter({ card }) {
          return card.name == "sha" && card.storage && card.storage.mbguli;
        },
        forced: true,
        popup: false,
        logTarget: "target",
        async content(event, trigger, player) {
          trigger.target.addTempSkill("qinggang2");
          trigger.target.storage.qinggang2.add(trigger.card);
          trigger.target.markSkill("qinggang2");
        }
      }
    }
  },
  mbaosi: {
    audio: 2,
    trigger: { source: "damageSource" },
    forced: true,
    filter(event, player) {
      return player.inRange(event.player) && player.isPhaseUsing() && event.player.isIn() && !player.getStorage("mbaosi_inf").includes(event.player);
    },
    logTarget: "player",
    async content(event, trigger, player) {
      player.addTempSkill("mbaosi_inf", "phaseUseAfter");
      player.markAuto("mbaosi_inf", [trigger.player]);
    },
    group: ["mbaosi_directHit"],
    subSkill: {
      directHit: {
        forced: true,
        trigger: { player: "useCard" },
        filter(event, player) {
          const evt = event.getParent("phaseUse");
          return (evt == null ? void 0 : evt.player) == player && player.getHistory("useCard", (evtx) => evtx.getParent("phaseUse") == evt).indexOf(event) == game.roundNumber - 1;
        },
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.players);
          game.log(trigger.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
        }
      },
      inf: {
        charlotte: true,
        onremove: true,
        forced: true,
        intro: { content: "\u5BF9$\u4F7F\u7528\u724C\u65E0\u6B21\u6570\u9650\u5236" },
        mod: {
          cardUsableTarget(card, player, target) {
            if (player.getStorage("mbaosi_inf").includes(target)) {
              return true;
            }
          }
        }
      }
    }
  },
  //☆周不疑
  mbhuiyao: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    // filterTarget:lib.filter.notMe,
    async content(event, trigger, player) {
      var _a;
      await player.damage("nosource");
      const players = game.filterPlayer((current) => current !== player);
      if (players.length < 1) {
        return;
      }
      const result = players.length === 1 ? { bool: true, targets: [players[0], player] } : await player.chooseTarget({
        prompt: `\u6167\u592D\uFF1A\u8BF7\u9009\u62E9\u4E24\u540D\u89D2\u8272`,
        prompt2: `\u4EE4\u4E0D\u4E3A\u4F60\u7684\u7B2C\u4E00\u540D\u89D2\u8272\u89C6\u4E3A\u5BF9\u7B2C\u4E8C\u540D\u89D2\u8272\u9020\u6210\u8FC71\u70B9\u4F24\u5BB3\u3002`,
        filterTarget(card, player2, target) {
          return ui.selected.targets.length > 0 || player2 !== target;
        },
        selectTarget: 2,
        forced: true,
        ai(target) {
          return target === get.event().aiTargets[ui.selected.targets.length] ? 10 : 0;
        }
      }).set("multitarget", true).set("targetprompt", ["\u4F24\u5BB3\u6765\u6E90", "\u53D7\u4F24\u89D2\u8272"]).set("aiTargets", lib.skill.mbhuiyao.getUnrealDamageTargets(player, [players, [...players, player]], true)).forResult();
      if (!result.bool || !((_a = result.targets) == null ? void 0 : _a.length)) {
        return;
      }
      const targets = result.targets;
      player.line2(targets, "green");
      await game.delaye();
      await targets[1].damage({
        source: targets[0],
        unreal: true
      });
    },
    getUnrealDamageTargets(player, lists, forced) {
      const targets = [null, null];
      let sourceList;
      let targetList;
      if (lists.length === 2 && lists.every((l) => Array.isArray(l))) {
        sourceList = lists[0];
        targetList = lists[1];
      } else {
        sourceList = lists.slice();
        targetList = lists.slice();
      }
      const list = targetList.map((current) => {
        const hp = current.hp;
        const maxHp = current.maxHp;
        current.hp = 100;
        current.maxHp = 100;
        const att = -get.sgnAttitude(player, current);
        let val = get.damageEffect(current, player, current) * att;
        current.getSkills(null, false, false).forEach((skill) => {
          const info = get.info(skill);
          if (info && info.ai && (info.ai.maixie || info.ai.maixie_hp || info.ai.maixie_defend)) {
            val = Math[val > 0 ? "max" : "min"](val > 0 ? 0.1 : -0.1, val + 2 * att);
          }
        });
        const eff = 100 / val + 15;
        current.hp = hp;
        current.maxHp = maxHp;
        return [current, eff];
      }).sort((a, b) => b[1] - a[1])[0];
      if (list[1] < 0 && !forced) {
        return targets;
      }
      const targetx = list[0];
      targets[1] = targetx;
      const list2 = sourceList.filter((i) => i !== targetx).map((current) => {
        const hp = targetx.hp;
        const maxHp = targetx.maxHp;
        targetx.hp = 100;
        targetx.maxHp = 100;
        const att = -get.sgnAttitude(player, current);
        const eff = get.damageEffect(targetx, current, current) * att;
        targetx.hp = hp;
        targetx.maxHp = maxHp;
        return [current, eff];
      }).sort((a, b) => b[1] - a[1])[0];
      if (!list2) {
        return targets;
      }
      targets[0] = list2[0];
      return targets;
    },
    ai: {
      order: 6,
      result: {
        player(player) {
          if (player.getHp() + player.countCards("hs", (card) => player.canSaveCard(card, player)) <= 1) {
            return 0;
          }
          let limit = 25;
          const quesong = player.hasSkill("mbquesong") && !player.getStat().damaged;
          if (quesong) {
            limit -= 7.5;
          }
          if (quesong && game.hasPlayer((target) => {
            const att = get.attitude(player, target);
            if (att < 0) {
              return false;
            }
            return att * Math.sqrt(
              Math.max(
                1,
                [1, 2, 3, 4].reduce((p, c) => p + target.countEmptySlot(c), 0)
              )
            ) >= 10 || target.getHp() <= 2;
          })) {
            return 1;
          }
          if (!quesong && game.hasPlayer((target) => {
            if (target === player) {
              return false;
            }
            const hp = target.hp;
            const maxHp = target.maxHp;
            target.hp = 100;
            target.maxHp = 100;
            const att = -get.sgnAttitude(player, target);
            let val = get.damageEffect(target, player, target) * att;
            target.getSkills(null, false, false).forEach((skill) => {
              const info = get.info(skill);
              if (info && info.ai && (info.ai.maixie || info.ai.maixie_hp || info.ai.maixie_defend)) {
                val = Math[val > 0 ? "max" : "min"](val > 0 ? 0.1 : -0.1, val + 2 * att);
              }
            });
            const eff = 100 / val;
            target.hp = hp;
            target.maxHp = maxHp;
            if (eff < limit) {
              return false;
            }
            return true;
          })) {
            return 1;
          }
          return 0;
        }
      },
      combo: "mbquesong",
      halfneg: true
    }
  },
  mbquesong: {
    audio: 2,
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      return player.hasHistory("damage");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), [1, 3]).set("ai", (target) => {
        const player2 = get.player();
        if (get.attitude(player2, target) <= 0) {
          return 0;
        }
        var len = 4 - (ui.selected.targets.length + 1), hp = target.getHp();
        return len + target.isTurnedOver() * 2 + 1.5 * Math.min(4, target.getDamagedHp()) / (hp + 1);
      }).forResult();
    },
    async content(event, trigger, player) {
      const { targets } = event;
      const num = targets.length;
      await game.doAsyncInOrder(targets, async (target) => {
        const bool = num > 1 ? target.countDiscardableCards(target, "he") >= num - 1 : target.isDamaged();
        const list = [`\u6478${get.cnNumber(4 - num)}\u5F20\u724C\u5E76\u590D\u539F\u6B66\u5C06\u724C`];
        if (bool) {
          list.push(`${num > 1 ? `\u5F03\u7F6E${get.cnNumber(num - 1)}\u5F20\u724C\uFF0C\u7136\u540E` : ""}\u56DE\u590D1\u70B9\u4F53\u529B`);
          if (player.getHistory("damage").length > num) {
            list.push(`\u4F9D\u6B21\u6267\u884C\u4EE5\u4E0A\u4E24\u9879\uFF0C\u7136\u540E\u975E\u9501\u5B9A\u5931\u6548\u76F4\u5230\u4F60\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB`);
          }
        }
        const result = list.length == 1 ? { index: 0 } : await target.chooseControl().set("choiceList", list).set("prompt", "\u96C0\u9882\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("ai", () => {
          const { num: num2, player: player2 } = get.event();
          return get.effect(player2, { name: "draw" }, player2, player2) * (4 - num2) >= get.effect(player2, { name: "guohe_copy2" }, player2, player2) + get.recoverEffect(player2, player2, player2) ? 0 : 1;
        }).set("num", num).forResult();
        if (typeof (result == null ? void 0 : result.index) == "number") {
          const { index } = result;
          if (index % 2 == 0) {
            await target.draw(4 - num);
            await target.link(false);
            await target.turnOver(false);
          }
          if (index > 0) {
            if (num > 1) {
              await target.chooseToDiscard(num - 1, "he", true);
            }
            await target.recover();
          }
          if (index == 2) {
            target.addTempSkill("fengyin", { player: "phaseBeforeStart" });
          }
        }
      });
    },
    ai: {
      expose: 0.2,
      maixie: true,
      skillTagFilter(player, tag) {
        if (player.getStat().damaged) {
          return false;
        }
      }
    }
  },
  old_mbquesong: {
    audio: "mbquesong",
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      return player.hasHistory("damage");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2("mbquesong"),
        ai(target) {
          const player2 = get.player();
          if (get.attitude(player2, target) <= 0) {
            return 0;
          }
          const len = lib.skill.old_mbquesong.getNum(target);
          const hp = target.getHp();
          return len + target.isTurnedOver() * 2 + 1.5 * Math.min(4, target.getDamagedHp()) / (hp + 1);
        }
      }).forResult();
    },
    logTarget: "targets",
    async content(event, trigger, player) {
      const target = event.targets[0];
      const len = lib.skill.old_mbquesong.getNum(target);
      const choice = target.isHealthy() ? { index: 0 } : await target.chooseControl({
        prompt: "\u96C0\u9882\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879",
        choiceList: [`\u6478${get.cnNumber(len)}\u5F20\u724C\u5E76\u590D\u539F\u6B66\u5C06\u724C`, "\u56DE\u590D1\u70B9\u4F53\u529B"],
        ai() {
          const { player: player2, len: len2 } = get.event();
          return get.effect(player2, { name: "draw" }, player2, player2) * len2 >= get.recoverEffect(player2, player2, player2) ? 0 : 1;
        }
      }).set("len", len).forResult();
      if (choice.index == 1) {
        await target.recover();
        return;
      }
      await target.draw(lib.skill.old_mbquesong.getNum(target));
      await target.link(false);
      await target.turnOver(false);
    },
    getNum(player) {
      return player.countCards("e", (card) => get.subtype(card) !== "equip5") >= 3 ? 2 : 3;
    },
    ai: {
      expose: 0.2,
      maixie: true,
      skillTagFilter(player, tag) {
        if (player.getStat().damaged) {
          return false;
        }
      }
    }
  },
  //王戎
  mpjianlin: {
    audio: 2,
    trigger: {
      global: "phaseAfter"
    },
    getCards(player) {
      const cards2 = [];
      game.checkGlobalHistory("cardMove", (evt) => {
        if (evt.name == "lose") {
          if (evt.position !== ui.discardPile) {
            return false;
          }
        } else if (evt.name !== "cardsDiscard") {
          return false;
        }
        if (get.info("mpjianlin").isUseOrRespond(evt, player)) {
          cards2.addArray(
            evt.cards.filter((card) => {
              return get.type(card) == "basic" && get.position(card) === "d";
            })
          );
        }
      });
      player.checkHistory("lose", (evt) => {
        if (evt.type == "discard") {
          cards2.addArray(
            evt.cards2.filter((card) => {
              return get.type(card) == "basic" && get.position(card) === "d";
            })
          );
        }
      });
      return cards2;
    },
    isUseOrRespond(event, player) {
      if (event.name !== "cardsDiscard") {
        return false;
      }
      const evtx = event.getParent();
      if (evtx.name !== "orderingDiscard") {
        return false;
      }
      const evt2 = evtx.relatedEvent || evtx.getParent();
      return ["useCard", "respond"].includes(evt2.name) && evt2.player == player;
    },
    filter(event, player) {
      return get.info("mpjianlin").getCards(player).length;
    },
    async cost(event, trigger, player) {
      const cards2 = get.info(event.skill).getCards(player);
      const { bool, links } = await player.chooseButton(["\u4FED\u541D\uFF1A\u4F60\u53EF\u4EE5\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u724C", cards2]).set("ai", get.buttonValue).forResult();
      event.result = {
        bool,
        cost_data: links
      };
    },
    async content(event, trigger, player) {
      player.gain(event.cost_data, "gain2");
    }
  },
  mpsixiao: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    locked: true,
    filter(event, player) {
      return (event.name != "phase" || game.phaseNumber == 0) && game.hasPlayer((current) => current != player);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(true, lib.filter.notMe, "\u6B7B\u5B5D\uFF1A\u8BF7\u9009\u62E9\u4E00\u540D\u89D2\u8272\u5F53\u5176\u5B5D\u5B50", lib.translate.mpsixiao_info).set("ai", (target) => {
        return get.attitude(get.player(), target);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      game.log(player, "\u6210\u4E3A\u4E86", target, "\u7684\u5B5D\u5B50");
      target.storage.mpsixiao_use = player;
      target.addSkill("mpsixiao_use");
    },
    subSkill: {
      use: {
        charlotte: true,
        mark: "character",
        intro: {
          content: "\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u6216\u6253\u51FA\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B$\u7684\u624B\u724C\u5E76\u53EF\u4EE5\u4F7F\u7528\u6216\u6253\u51FA\u5176\u4E2D\u4E00\u5F20\u724C\uFF0C\u7136\u540E$\u6478\u4E00\u5F20\u724C"
        },
        hiddenCard(player, name) {
          if (!lib.inpile.includes(name) || player.hasSkill("mpsixiao_used", null, null, false)) {
            return false;
          }
          const target = player.storage.mpsixiao_use;
          const cards2 = target.getCards("h");
          for (var i of cards2) {
            if (get.name(i, target) == name) {
              return true;
            }
          }
          return false;
        },
        enable: ["chooseToUse", "chooseToRespond"],
        filter(event, player) {
          const target = player.storage.mpsixiao_use;
          const cards2 = target.getCards("h");
          if (player.hasSkill("mpsixiao_used", null, null, false)) {
            return false;
          }
          return cards2.some(
            (i) => event.filterCard(
              {
                name: get.name(i, target),
                nature: get.nature(i, target),
                isCard: true
              },
              player,
              event
            )
          );
        },
        chooseButton: {
          dialog(event, player) {
            const target = player.storage.mpsixiao_use;
            const cards2 = target.getCards("h");
            return ui.create.dialog("\u6B7B\u5B5D", cards2);
          },
          filter(button, player) {
            const evt = _status.event.getParent();
            const target = player.storage.mpsixiao_use;
            return evt.filterCard(
              {
                name: get.name(button.link, target),
                nature: get.nature(button.link, target),
                isCard: true
              },
              player,
              evt
            );
          },
          check(button) {
            const player = get.player();
            const evt = _status.event.getParent();
            if (evt.dying) {
              return get.attitude(player, evt.dying);
            }
            if (_status.event.getParent().type != "phase") {
              return 1;
            }
            return player.getUseValue(get.autoViewAs(button.link), null, true);
          },
          backup(links, player) {
            const target = player.storage.mpsixiao_use;
            return {
              viewAs: {
                name: get.name(links[0], target),
                nature: get.nature(links[0], target),
                isCard: true
              },
              card: links[0],
              filterCard: () => false,
              selectCard: -1,
              log: false,
              async precontent(event, trigger, player2) {
                const card = lib.skill.mpsixiao_use_backup.card, target2 = player2.storage.mpsixiao_use;
                event.result.card = card;
                event.result.cards = [card];
                player2.logSkill("mpsixiao_use", target2);
                player2.addTempSkill("mpsixiao_used");
                target2.when({ global: ["useCardAfter", "respondAfter"] }).filter((evt) => evt.player == player2 && evt.skill == "mpsixiao_use_backup").step(async () => {
                  await target2.draw();
                });
              }
            };
          },
          ai: {
            respondSha: true,
            respondShan: true,
            skillTagFilter(player, tag) {
              const name = "s" + tag.slice("respondS".length);
              return lib.skill.mpsixiao_use.hiddenCard(player, name);
            }
          }
        },
        ai: {
          order: 8,
          result: {
            player: 1
          }
        }
      },
      used: {}
    }
  },
  //小程序刘伶
  mpjiusong: {
    audio: 2,
    enable: "chooseToUse",
    trigger: { global: "useCard" },
    filterCard(card) {
      return get.type2(card) == "trick";
    },
    viewAs: { name: "jiu" },
    position: "hs",
    viewAsFilter(player) {
      return player.hasCard((card) => get.type2(card) == "trick", "hs");
    },
    check(card) {
      if (get.itemtype(card) !== "card") {
        return true;
      }
      if (get.event().type == "dying") {
        return 1 / Math.max(0.1, get.value(card));
      }
      return 4 - get.value(card);
    },
    prompt: "\u5C06\u4E00\u5F20\u9526\u56CA\u724C\u5F53\u3010\u9152\u3011\u4F7F\u7528",
    filter(event, player) {
      var _a;
      if (event.name == "chooseToUse") {
        return player.hasCard((card) => get.type2(card) == "trick", "hs");
      }
      return ((_a = event.card) == null ? void 0 : _a.name) == "jiu" && player.countMark("mpjiusong") < 3;
    },
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      player.addMark("mpjiusong");
    },
    marktext: "\u9189",
    intro: {
      name: "\u9189(\u9152\u9882/\u9155\u9184)",
      name2: "\u9189",
      content: "mark"
    }
  },
  mpmaotao: {
    audio: 2,
    trigger: { global: "useCardToPlayer" },
    filter(event, player) {
      if (event.targets.length != 1 || !event.isFirstTarget) {
        return false;
      }
      if (!["basic", "trick"].includes(get.type(event.card))) {
        return false;
      }
      return event.player != player && player.hasMark("mpjiusong");
    },
    prompt2(event, player) {
      event.target;
      const card = event.card;
      const source = event.player;
      let list;
      if (get.type(card) != "delay") {
        list = game.filterPlayer((current) => {
          return lib.filter.targetEnabled2(card, source, current);
        });
      } else {
        list = game.filterPlayer((current) => lib.filter.judge(card, source, current));
      }
      const gainText = `${list.length > 1 && !player.storage.mpmaotao_gained ? `\u82E5\u65B0\u76EE\u6807\u4E0E\u539F\u76EE\u6807\u76F8\u540C\uFF0C\u4F60` : ""}${!player.storage.mpmaotao_gained ? "\u83B7\u5F97\u724C\u5806\u4E2D\u7684\u4E00\u5F20\u9526\u56CA\u724C\u3002" : ""}`;
      return `\u79FB\u53BB1\u679A\u201C\u9189\u201D${list.length > 1 ? `\uFF0C\u4EE4${get.translation(card)}\u76EE\u6807\u6539\u4E3A${get.translation(list)}\u4E2D\u7684\u4E00\u540D\u968F\u673A\u89D2\u8272` : ""}\u3002${gainText}`;
    },
    check(event, player) {
      const target = event.target;
      const card = event.card;
      const source = event.player;
      const eff = get.effect(target, card, source, player);
      let list;
      if (get.type(card) != "delay") {
        list = game.filterPlayer((current) => {
          return lib.filter.targetEnabled2(card, source, current);
        });
      } else {
        list = game.filterPlayer((current) => lib.filter.judge(card, source, current));
      }
      if (list.length == 1 && !player.storage.mpmaotao_gained) {
        return true;
      }
      if (eff > 0) {
        return false;
      }
      let list2 = list.filter((current) => get.effect(current, card, source, player) > eff);
      let list3 = list.filter((current) => get.effect(current, card, source, player) > 0);
      return list2.length >= list.length / 2 || player.countMark("mpjiusong") >= 2 && list3.length >= list.length / 2;
    },
    async content(event, trigger, player) {
      player.removeMark("mpjiusong", 1);
      const card = trigger.card;
      const source = trigger.player;
      let target = trigger.target;
      let list, oriTarget = trigger.target;
      trigger.targets.remove(oriTarget);
      trigger.getParent().triggeredTargets1.remove(oriTarget);
      trigger.untrigger();
      await game.delayx();
      if (get.type(trigger.card) != "delay") {
        list = game.filterPlayer((current) => {
          return lib.filter.targetEnabled2(card, source, current);
        });
      } else {
        list = game.filterPlayer((current) => lib.filter.judge(card, source, current));
      }
      if (list.length) {
        target = list.randomGet();
      }
      trigger.targets.push(target);
      source.line(target, "thunder");
      game.log(card, "\u7684\u76EE\u6807\u88AB\u6539\u4E3A", target);
      if (target == oriTarget && !player.storage.mpmaotao_gained) {
        const card2 = get.cardPile2((card3) => get.type2(card3) == "trick");
        if (card2) {
          player.addTempSkill("mpmaotao_gained");
          await player.gain(card2, "gain2");
        } else {
          player.chat("\u6CA1\u724C\u4E86\uFF01");
          game.log("\u4F46\u662F\u724C\u5806\u4E2D\u5DF2\u7ECF\u6CA1\u6709", "#y\u9526\u56CA\u724C", "\u4E86!");
        }
      }
    },
    ai: { combo: "mpjiusong" },
    subSkill: {
      gained: {
        charlotte: true,
        init(player, skill) {
          var _a, _b;
          (_b = (_a = player.storage)[skill]) != null ? _b : _a[skill] = true;
        },
        onremove: true,
        mark: true,
        intro: { content: "\u672C\u56DE\u5408\u5DF2\u56E0\u3010\u9155\u9184\u3011\u83B7\u5F97\u8FC7\u9526\u56CA\u724C" }
      }
    }
  },
  mpbishi: {
    audio: 2,
    forced: true,
    trigger: { global: "useCard1" },
    filter(event, player) {
      if (get.type2(event.card) != "trick" || !get.tag(event.card, "damage")) {
        return false;
      }
      if (!lib.skill.xunshi.isXunshi(event.card)) {
        return false;
      }
      const targets = event.targets.slice();
      targets.remove(event.player);
      return targets.length == game.countPlayer() - 2;
    },
    async content(event, trigger, player) {
    },
    mod: {
      targetEnabled(card) {
        if (get.type2(card) == "trick" && get.tag(card, "damage") > 0) {
          return false;
        }
      }
    }
  }
};
const translates = {
  yj_wanglang: "\u2606\u738B\u6717",
  yj_wanglang_prefix: "\u2606",
  fuyu: "\u8D1F\u9685",
  fuyu_info: "\u6BCF\u56DE\u5408\u6BCF\u9879\u5404\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u7684\u552F\u4E00\u76EE\u6807\u65F6\uFF0C\u6216\u4F60\u4F7F\u7528\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u552F\u4E00\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4E0E\u5176\u62FC\u70B9\uFF1A\u82E5\u6B64\u724C\u7684\u4F7F\u7528\u8005\u8D62\uFF0C\u6B64\u724C\u989D\u5916\u7ED3\u7B97\u4E00\u6B21\uFF1B\u82E5\u6B64\u724C\u7684\u4F7F\u7528\u8005\u6CA1\u8D62\uFF0C\u6B64\u724C\u65E0\u6548\u3002\u82E5\u4F60\u7684\u62FC\u70B9\u7ED3\u679C\u4E0E\u4E0A\u4E00\u6B21\u53D1\u52A8\u6B64\u6280\u80FD\u65F6\u76F8\u540C\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u3002",
  zhanshi: "\u77BB\u52BF",
  zhanshi_info: "\u5F53\u6709\u89D2\u8272\u8FDB\u884C\u62FC\u70B9\u65F6\uFF0C\u4F60\u53EF\u9009\u62E9\u6B64\u6B21\u62FC\u70B9\u4E2D\u7684\u4EFB\u610F\u540D\u89D2\u8272\u5E76\u5F03\u7F6E\u7B49\u91CF\u5F20\u724C\uFF0C\u6B64\u6B21\u62FC\u70B9\u7ED3\u7B97\u540E\uFF0C\u4F60\u9009\u62E9\u7684\u89D2\u8272\u4E2D\u6BCF\u6709\u4E00\u540D\u89D2\u8272\u8D62\uFF0C\u4F60\u6478\u4E09\u5F20\u724C\u3002",
  v_sunce: "\u5A01\u5B59\u7B56",
  v_sunce_prefix: "\u5A01",
  dczhifeng: "\u7318\u950B",
  dczhifeng_info: "\u6BCF\u56DE\u5408\u9650X\u6B21\uFF08X\u4E3A\u6E38\u620F\u4EBA\u6570\uFF09\u3002\u5F53\u4F60\u7684\u624B\u724C\u6570\uFF1A\u5927\u4E8E\u4F53\u529B\u503C\u65F6\uFF0C\u4F60\u53EF\u5C06\u81F3\u5C11\u4E00\u5F20\u9ED1\u8272\u724C\u5F53\u4F5C\u4E0D\u8BA1\u5165\u6B21\u6570\u7684\u3010\u9152\u3011\u4F7F\u7528\uFF1B\u5C0F\u4E8E\u4F53\u529B\u503C\u65F6\uFF0C\u4F60\u53EF\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u4F5C\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u4EFB\u610F\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA\uFF0C\u7136\u540E\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\uFF1B\u7B49\u4E8E\u4F53\u529B\u503C\u65F6\uFF0C\u4F60\u53EF\u5C06\u4EFB\u610F\u5F20\u724C\u5F53\u4F5C\u3010\u51B3\u6597\u3011\u5BF9\u81F3\u591A\u4E24\u540D\u89D2\u8272\u4F7F\u7528\u3002",
  dcweijing: "\u5A01\u9756",
  dcweijing_info: `\u5176\u4ED6\u5434\u52BF\u529B\u89D2\u8272\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE4\u5176\u6267\u884C\u4E00\u9879\uFF1A1\u3001\u53D7\u5230\u4F60\u9020\u6210\u76841\u70B9\u4F24\u5BB3\uFF1B2\u3001\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5176\u53EF\u53D1\u52A8\u4E00\u6B21\u5BF9\u5E94\u6761\u4EF6\u7684${get.poptip("dczhifeng")}\u3002`,
  yj_zhanghe: "\u2606\u5F20\u90C3",
  yj_zhanghe_prefix: "\u2606",
  yj_zhangliao: "\u2606\u5F20\u8FBD",
  yj_zhangliao_prefix: "\u2606",
  yj_xuhuang: "\u2606\u5F90\u6643",
  yj_xuhuang_prefix: "\u2606",
  yj_ganning: "\u2606\u7518\u5B81",
  yj_ganning_prefix: "\u2606",
  xhzhiyan: "\u6CBB\u4E25",
  xhzhiyan_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u4E0D\u7B49\u4E8E\u4F53\u529B\u4E0A\u9650\uFF0C\u5219\u4F60\u53EF\u4EE5\u5C06\u624B\u724C\u6478\u81F3/\u5F03\u81F3\u624B\u724C\u4E0A\u9650\uFF0C\u7136\u540E\u672C\u56DE\u5408\u4E0D\u80FD\u5BF9\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C/\u53EF\u4EE5\u5C06\u5F03\u7F6E\u7684\u4E00\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002",
  zhilve: "\u77E5\u7565",
  zhilve_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u9009\u62E9\u4E00\u9879\uFF1A1.\u79FB\u52A8\u573A\u4E0A\u88C5\u5907\u533A\u7684\u4E00\u5F20\u724C\u5E76\u5931\u53BB1\u70B9\u4F53\u529B\u30022.\u79FB\u52A8\u573A\u4E0A\u5224\u5B9A\u533A\u7684\u4E00\u5F20\u724C\u5E76\u4EE4\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650-1\u30023.\u672C\u56DE\u5408\u6478\u724C\u9636\u6BB5\u591A\u6478\u4E00\u5F20\u724C\u4E14\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236\u3002",
  xinzhilve: "\u77E5\u7565",
  xinzhilve_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u9009\u62E9\u4E00\u9879\uFF1A1.\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C\uFF1B2.\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236\u7684\u3010\u6740\u3011\u5E76\u6478\u4E00\u5F20\u724C\u3002\u7136\u540E\u4F60\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650+1\u3002",
  xinxhzhiyan: "\u6CBB\u4E25",
  xinxhzhiyan_false: "\u6CBB\u4E25",
  xinxhzhiyan_info: "\u51FA\u724C\u9636\u6BB5\u6BCF\u9879\u5404\u9650\u4E00\u6B21\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\uFF1A\u5927\u4E8E\u4F53\u529B\u503C\uFF0C\u5219\u4F60\u53EF\u4EE5\u5C06X\u5F20\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF08X\u4E3A\u4F60\u7684\u624B\u724C\u6570\u4E0E\u4F53\u529B\u503C\u4E4B\u5DEE\uFF09\uFF1B\u5C0F\u4E8E\u4F53\u529B\u4E0A\u9650\uFF0C\u5219\u4F60\u53EF\u4EE5\u6478X\u5F20\u724C\u4E14\u672C\u9636\u6BB5\u5185\u4E0D\u80FD\u518D\u5BF9\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u3002\uFF08X\u4E3A\u4F60\u7684\u624B\u724C\u6570\u4E0E\u4F53\u529B\u4E0A\u9650\u4E4B\u5DEE\uFF09",
  weifeng: "\u5A01\u98CE",
  weifeng2: "\u5A01\u98CE",
  weifeng3: "\u5A01\u98CE",
  weifeng_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u7B2C\u4E00\u5F20\u4F24\u5BB3\u6027\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u540E\uFF0C\u4F60\u4EE4\u6B64\u724C\u7684\u4E00\u540D\u6CA1\u6709\u201C\u60E7\u201D\u7684\u5176\u4ED6\u76EE\u6807\u89D2\u8272\u83B7\u5F97\u4E00\u679A\u540D\u79F0\u4E3A\u6B64\u724C\u724C\u540D\u7684\u201C\u60E7\u201D\u3002\u6709\u201C\u60E7\u201D\u7684\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u5176\u79FB\u53BB\u201C\u60E7\u201D\uFF0C\u7136\u540E\u82E5\u9020\u6210\u4F24\u5BB3\u7684\u724C\u540D\u79F0\u548C\u201C\u60E7\u201D\uFF1A\u76F8\u540C\uFF0C\u6B64\u4F24\u5BB3+1\uFF1B\u4E0D\u540C\uFF0C\u4F60\u83B7\u5F97\u8BE5\u89D2\u8272\u7684\u4E00\u5F20\u724C\u3002\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\u6216\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u79FB\u53BB\u573A\u4E0A\u7684\u6240\u6709\u201C\u60E7\u201D\u3002",
  gnjinfan: "\u9526\u5E06",
  gnjinfan_gain: "\u9526\u5E06",
  gnjinfan_info: "\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u5C06\u4EFB\u610F\u5F20\u624B\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u94C3\u201D\uFF08\u6BCF\u79CD\u82B1\u8272\u7684\u201C\u94C3\u201D\u9650\u4E00\u5F20\uFF09\u3002\u4F60\u53EF\u4EE5\u5982\u624B\u724C\u822C\u4F7F\u7528\u6216\u6253\u51FA\u201C\u94C3\u201D\u3002\u5F53\u6709\u201C\u94C3\u201D\u79FB\u52A8\u5230\u5904\u7406\u533A\u540E\uFF0C\u4F60\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E0E\u201C\u94C3\u201D\u82B1\u8272\u76F8\u540C\u7684\u4E00\u5F20\u724C\u3002",
  gnsheque: "\u5C04\u5374",
  gnsheque_info: "\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u5176\u88C5\u5907\u533A\u5185\u6709\u724C\uFF0C\u5219\u4F60\u53EF\u4EE5\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF08\u65E0\u8DDD\u79BB\u5173\u7CFB\u7684\u9650\u5236\u4E14\u65E0\u89C6\u9632\u5177\uFF09\u3002",
  yj_huangzhong: "\u2606\u9EC4\u5FE0",
  yj_huangzhong_prefix: "\u2606",
  spshidi: "\u52BF\u654C",
  spshidi_info: "\u8F6C\u6362\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u2460\u51C6\u5907\u9636\u6BB5/\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u53D1\u52A8\u6B64\u5206\u652F\u7684\u7D2F\u8BA1\u6B21\u6570\u4E3A\u5947\u6570/\u5076\u6570\uFF0C\u5219\u4F60\u83B7\u5F97\u4E00\u4E2A\u201C\u262F\u201D\u3002\u2461\u82E5\u4F60\u7684\u201C\u262F\u201D\u6570\u4E3A\u5076\u6570\uFF0C\u5219\u4F60\u81F3\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB-1\uFF0C\u4E14\u4F60\u4F7F\u7528\u7684\u9ED1\u8272\u3010\u6740\u3011\u4E0D\u53EF\u88AB\u54CD\u5E94\u3002\u2462\u82E5\u4F60\u7684\u201C\u262F\u201D\u6570\u4E3A\u5947\u6570\uFF0C\u5219\u5176\u4ED6\u89D2\u8272\u81F3\u4F60\u7684\u8DDD\u79BB+1\uFF0C\u4E14\u4F60\u4E0D\u53EF\u54CD\u5E94\u7EA2\u8272\u3010\u6740\u3011\u3002",
  spyishi: "\u4E49\u91CA",
  spyishi_info: "\u5F53\u4F60\u5BF9\u88C5\u5907\u533A\u6709\u724C\u7684\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE4\u6B64\u4F24\u5BB3-1\uFF0C\u7136\u540E\u83B7\u5F97\u5176\u88C5\u5907\u533A\u5185\u7684\u4E00\u5F20\u724C\u3002",
  spqishe: "\u9A91\u5C04",
  spqishe_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u5F53\u505A\u3010\u9152\u3011\u4F7F\u7528\u3002\u4F60\u7684\u624B\u724C\u4E0A\u9650+X\uFF08X\u4E3A\u4F60\u88C5\u5907\u533A\u5185\u7684\u724C\u6570\uFF09\u3002",
  yj_weiyan: "\u2606\u9B4F\u5EF6",
  yj_weiyan_prefix: "\u2606",
  mbguli: "\u5B64\u5389",
  mbguli_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u6240\u6709\u624B\u724C\u5F53\u505A\u4E00\u5F20\u65E0\u89C6\u9632\u5177\u4E14\u65E0\u6B21\u6570\u9650\u5236\u7684\u3010\u6740\u3011\u4F7F\u7528\u3002\u6B64\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u53EF\u4EE5\u5C06\u624B\u724C\u6478\u81F3X\u5F20\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u4E0A\u9650\uFF09\uFF0C\u7136\u540E\u82E5\u6B64\u724C\u672A\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  mbaosi: "\u9A9C\u8086",
  mbaosi_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5BF9\u4E00\u540D\u653B\u51FB\u8303\u56F4\u5185\u7684\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u4E8E\u6B64\u9636\u6BB5\u5BF9\u5176\u4F7F\u7528\u724C\u65E0\u6B21\u6570\u9650\u5236\u3002\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u4F7F\u7528\u7684\u7B2CX\u5F20\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94\uFF08X\u4E3A\u6E38\u620F\u8F6E\u6570\uFF09\u3002",
  yj_zhoubuyi: "\u2606\u5468\u4E0D\u7591",
  yj_zhoubuyi_prefix: "\u2606",
  mbhuiyao: "\u6167\u592D",
  mbhuiyao_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u53D7\u52301\u70B9\u65E0\u6765\u6E90\u4F24\u5BB3\uFF0C\u7136\u540E\u4F60\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4EE4\u5176\u89C6\u4E3A\u5BF9\u53E6\u4E00\u540D\u89D2\u8272\u9020\u6210\u8FC71\u70B9\u4F24\u5BB3\u3002",
  mbquesong: "\u96C0\u9882",
  mbquesong_info: "\u4E00\u540D\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u4E8E\u672C\u56DE\u5408\u53D7\u5230\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u81F3\u591A\u4E09\u540D\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1.\u64784-X\u5F20\u724C\u5E76\u590D\u539F\u6B66\u5C06\u724C\uFF1B2.\u5F03\u7F6EX-1\u5F20\u724C\u7136\u540E\u56DE\u590D1\u70B9\u4F53\u529B\uFF08X\u4E3A\u6B64\u6B21\u9009\u62E9\u7684\u89D2\u8272\u6570\uFF09\u3002\u82E5\u4F60\u672C\u56DE\u5408\u53D7\u5230\u8FC7\u4F24\u5BB3\u7684\u6B21\u6570\u5927\u4E8EX\uFF0C\u88AB\u9009\u62E9\u7684\u89D2\u8272\u53EF\u4EE5\u4F9D\u6B21\u6267\u884C\u4E24\u9879\uFF0C\u7136\u540E\u5176\u975E\u9501\u5B9A\u6280\u5931\u6548\u76F4\u5230\u5176\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\u3002",
  old_mbquesong: "\u96C0\u9882",
  old_mbquesong_info: "\u4E00\u540D\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u4E8E\u672C\u56DE\u5408\u53D7\u5230\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1.\u6478X\u5F20\u724C\u5E76\u590D\u539F\u6B66\u5C06\u724C\uFF08X\u4E3A3\uFF0C\u82E5\u5176\u88C5\u5907\u533A\u975E\u5B9D\u7269\u724C\u724C\u6570\u4E0D\u5C0F\u4E8E\u4E09\u5F20\u5219X\u4E3A2\uFF09\uFF1B2.\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  lukai: "\u9646\u51EF",
  lukai_spade: "\u2660",
  lukai_spade_bg: "\u2660\uFE0F",
  lukai_heart: "\u2665",
  lukai_heart_bg: "\u2665\uFE0F",
  lukai_club: "\u2663",
  lukai_club_bg: "\u2663",
  lukai_diamond: "\u2666",
  lukai_diamond_bg: "\u2666\uFE0F\uFE0F",
  lkbushi: "\u535C\u7B6E",
  lkbushi_info: "\u2460\u4F60\u4F7F\u7528\u2660\u724C\u65E0\u6B21\u6570\u9650\u5236\u3002\u2461\u5F53\u4F60\u4F7F\u7528\u6216\u6253\u51FA\u2665\u724C\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002\u2462\u5F53\u4F60\u6210\u4E3A\u2663\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u4EE4\u6B64\u724C\u5BF9\u4F60\u65E0\u6548\u3002\u2463\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u4ECE\u724C\u5806\u83B7\u5F97\u4E00\u5F20\u2666\u724C\u3002\u2464\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u8C03\u6574\u6B64\u6280\u80FD\u4E2D\u56DB\u79CD\u82B1\u8272\u7684\u5BF9\u5E94\u987A\u5E8F\u3002",
  lkzhongzhuang: "\u5FE0\u58EE",
  lkzhongzhuang_info: "\u9501\u5B9A\u6280\u3002\u2460\u5F53\u4F60\u56E0\u6267\u884C\u3010\u6740\u3011\u7684\u6548\u679C\u800C\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F60\u7684\u653B\u51FB\u8303\u56F4\u5927\u4E8E3\uFF0C\u5219\u6B64\u4F24\u5BB3+1\u3002\u2461\u5F53\u4E00\u540D\u89D2\u8272\u53D7\u5230\u4F60\u56E0\u6267\u884C\u3010\u6740\u3011\u7684\u6548\u679C\u800C\u9020\u6210\u7684\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F60\u7684\u653B\u51FB\u8303\u56F4\u5C0F\u4E8E3\uFF0C\u5219\u6B64\u4F24\u5BB3\u6539\u4E3A1\u3002",
  kebineng: "\u8F72\u6BD4\u80FD",
  kousheng: "\u5BC7\u65CC",
  kousheng_info: "\u2460\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4EFB\u610F\u5F20\u624B\u724C\uFF0C\u8FD9\u4E9B\u724C\u79F0\u4E3A\u201C\u5BC7\u65CC\u201D\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002\u2461\u4F60\u7684\u201C\u5BC7\u65CC\u201D\u5747\u89C6\u4E3A\u3010\u6740\u3011\u4E14\u65E0\u6B21\u6570\u9650\u5236\u3002\u2462\u5F53\u4F60\u56E0\u6267\u884C\u5BF9\u5E94\u5B9E\u4F53\u724C\u5305\u542B\u201C\u5BC7\u65CC\u201D\u7684\u3010\u6740\u3011\u7684\u6548\u679C\u800C\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u5C55\u793A\u6240\u6709\u201C\u5BC7\u65CC\u201D\u724C\uFF0C\u7136\u540E\u76EE\u6807\u89D2\u8272\u53EF\u4EE5\u7528\u6240\u6709\u624B\u724C\u4EA4\u6362\u8FD9\u4E9B\u724C\u3002",
  zhugeshang: "\u8BF8\u845B\u5C1A",
  sangu: "\u4E09\u987E",
  sangu_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u81F3\u591A\u4E09\u4E2A{\u3010\u6740\u3011\u6216\u4E0D\u4E3Anotarget\u6216singleCard\u7684\u666E\u901A\u9526\u56CA\u724C}\u4E2D\u7684\u724C\u540D\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8BB0\u5F55\u8FD9\u4E9B\u724C\u540D\u3002\u8BE5\u89D2\u8272\u7684\u4E0B\u4E2A\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u5176\u7684\u624B\u724C\u4E8E\u5176\u9700\u8981\u4F7F\u7528\u724C\u65F6\u5747\u89C6\u4E3A\u5176\u8BB0\u5F55\u4E2D\u7684\u7B2C\u4E00\u5F20\u724C\u76F4\u5230\u6B64\u9636\u6BB5\u7ED3\u675F\uFF0C\u4E14\u5F53\u5176\u4F7F\u7528\u6216\u6253\u51FA\u6709\u5BF9\u5E94\u5B9E\u4F53\u724C\u7684\u724C\u65F6\uFF0C\u79FB\u9664\u8FD9\u4E9B\u724C\u4E2D\u7684\u7B2C\u4E00\u5F20\u724C\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u9009\u62E9\u8FC7\u7684\u724C\u540D\u5747\u4E3A\u4F60\u672C\u56DE\u5408\u5185\u4F7F\u7528\u8FC7\u7684\u724C\u540D\uFF0C\u5219\u9632\u6B62\u4F60\u56E0\u5176\u4EE5\u6B64\u6CD5\u4F7F\u7528\u724C\u9020\u6210\u7684\u4F24\u5BB3\u3002",
  yizu: "\u8F76\u7956",
  yizu_info: "\u9501\u5B9A\u6280\u3002\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u6210\u4E3A\u3010\u6740\u3011\u6216\u3010\u51B3\u6597\u3011\u7684\u76EE\u6807\u540E\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E0D\u5927\u4E8E\u4F7F\u7528\u8005\u7684\u4F53\u529B\u503C\uFF0C\u5219\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  liwan: "\u674E\u5A49",
  liandui: "\u8054\u5BF9",
  liandui_info: "\u2460\u5F53\u4F60\u4F7F\u7528\u724C\u65F6\uFF0C\u82E5\u672C\u5C40\u6E38\u620F\u5185\u4E0A\u4E00\u5F20\u88AB\u4F7F\u7528\u7684\u724C\u7684\u4F7F\u7528\u8005\u4E0D\u4E3A\u4F60\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u6478\u4E24\u5F20\u724C\u3002\u2461\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u65F6\uFF0C\u82E5\u672C\u5C40\u6E38\u620F\u5185\u4E0A\u4E00\u5F20\u88AB\u4F7F\u7528\u7684\u724C\u7684\u4F7F\u7528\u8005\u4E3A\u4F60\uFF0C\u5176\u53EF\u4EE5\u4EE4\u4F60\u6478\u4E24\u5F20\u724C\u3002",
  biejun: "\u522B\u541B",
  biejun_info: "\u2460\u5176\u4ED6\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u5176\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9\u4F60\u3002\u2461\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F60\u624B\u724C\u4E2D\u6CA1\u6709\u672C\u56DE\u5408\u56E0\u3016\u522B\u541B\u2460\u3017\u5F97\u5230\u7684\u724C\uFF0C\u4F60\u53EF\u4EE5\u7FFB\u9762\u5E76\u9632\u6B62\u6B64\u4F24\u5BB3\u3002",
  yj_sufei: "\u82CF\u98DE",
  shuojian: "\u6570\u8350",
  shuojian_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E09\u6B21\u3002\u4F60\u53EF\u4EE5\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C\uFF0C\u5176\u9009\u62E9\u4E00\u9879\uFF1A1.\u4EE4\u4F60\u6478X\u5F20\u724C\u5E76\u5F03\u7F6EX-1\u5F20\u724C\uFF1B2.\u89C6\u4E3A\u4F7F\u7528X\u5F20\u3010\u8FC7\u6CB3\u62C6\u6865\u3011\uFF0C\u7136\u540E\u6B64\u6280\u80FD\u672C\u56DE\u5408\u5931\u6548\uFF08X\u4E3A\u6B64\u6280\u80FD\u672C\u9636\u6BB5\u5269\u4F59\u53D1\u52A8\u6B21\u6570+1\uFF09\u3002",
  yj_qiaozhou: "\u8C2F\u5468",
  shiming: "\u8BC6\u547D",
  shiming_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\u3002\u4E00\u540D\u89D2\u8272\u7684\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u724C\u5806\u9876\u7684\u4E09\u5F20\u724C\uFF0C\u5E76\u53EF\u4EE5\u5C06\u5176\u4E2D\u4E00\u5F20\u7F6E\u4E8E\u724C\u5806\u5E95\u3002\u7136\u540E\u8BE5\u89D2\u8272\u53EF\u4EE5\u6539\u4E3A\u5BF9\u81EA\u5DF1\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u4ECE\u724C\u5806\u5E95\u6478\u4E09\u5F20\u724C\u3002",
  jiangxi: "\u5C06\u606F",
  jiangxi_info: `\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4E00\u53F7\u4F4D\u4E8E\u6B64\u56DE\u5408\u5185\u8FDB\u5165\u8FC7\u6FD2\u6B7B\u72B6\u6001\u6216\u672A\u53D7\u5230\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4EE5\u91CD\u7F6E${get.poptip("shiming")}\u5E76\u6478\u4E00\u5F20\u724C\uFF1B\u82E5\u6240\u6709\u89D2\u8272\u5747\u672A\u53D7\u5230\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u5F53\u524D\u56DE\u5408\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\u3002`,
  hanlong: "\u97E9\u9F99",
  duwang: "\u72EC\u5F80",
  duwang_info: "\u9501\u5B9A\u6280\u3002\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u4ECE\u724C\u5806\u9876\u5C06\u4E94\u5F20\u4E0D\u4E3A\u3010\u6740\u3011\u7684\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u523A\u201D\u3002\u2461\u82E5\u4F60\u6709\u724C\u540D\u4E0D\u4E3A\u3010\u6740\u3011\u7684\u201C\u523A\u201D\uFF0C\u4F60\u81F3\u5176\u4ED6\u89D2\u8272\u6216\u5176\u4ED6\u89D2\u8272\u81F3\u4F60\u7684\u8DDD\u79BB+1\u3002",
  cibei: "\u523A\u5317",
  cibei_info: "\u2460\u5F53\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u975E\u8F6C\u5316\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u4E14\u6B64\u724C\u5BF9\u5E94\u7684\u5B9E\u4F53\u724C\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u4E0D\u4E3A\u3010\u6740\u3011\u7684\u201C\u523A\u201D\u7F6E\u5165\u5F03\u724C\u5806\uFF0C\u5E76\u5C06\u8FD9\u4E9B\u724C\u7F6E\u5165\u201C\u523A\u201D\uFF0C\u7136\u540E\u5F03\u7F6E\u4E00\u540D\u89D2\u8272\u533A\u57DF\u91CC\u7684\u4E00\u5F20\u724C\u3002\u2461\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u7684\u201C\u523A\u201D\u5747\u4E3A\u3010\u6740\u3011\uFF0C\u4F60\u83B7\u5F97\u6240\u6709\u201C\u523A\u201D\uFF0C\u4E14\u8FD9\u4E9B\u724C\u4E0D\u80FD\u88AB\u5F03\u7F6E\uFF0C\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\uFF0C\u4E14\u5F53\u4F60\u4F7F\u7528\u5BF9\u5E94\u5B9E\u4F53\u724C\u5305\u542B\u8FD9\u4E9B\u724C\u7684\u724C\u65F6\u65E0\u6B21\u6570\u548C\u8DDD\u79BB\u9650\u5236\u3002",
  wuanguo: "\u6B66\u5B89\u56FD",
  diezhang: "\u53E0\u5D82",
  diezhang_info: "\u8F6C\u6362\u6280\u3002\u2460\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\u3002\u2461\u9633\uFF1A\u5F53\u4F60\u4F7F\u7528\u724C\u88AB\u5176\u4ED6\u89D2\u8272\u62B5\u6D88\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528X\u5F20\u3010\u6740\u3011\uFF1B\u9634\uFF1A\u5F53\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u88AB\u4F60\u62B5\u6D88\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478X\u5F20\u724C\uFF0C\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF08X\u4E3A1\uFF09\u3002",
  duanwan: "\u65AD\u8155",
  duanwan_info: "\u9650\u5B9A\u6280\u3002\u5F53\u4F60\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4F53\u529B\u56DE\u590D\u81F32\u70B9\uFF0C\u7136\u540E\u5220\u9664\u3016\u53E0\u5D82\u2460\u3017\u548C\u5F53\u524D\u8F6C\u6362\u6280\u72B6\u6001\u7684\u3016\u53E0\u5D82\u2461\u3017\u5206\u652F\uFF0C\u5E76\u5C06\u3016\u53E0\u5D82\u3017\u4FEE\u6539\u4E3A\u201C\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u201D\u4E14\u5C06X\u4FEE\u6539\u4E3A2\u3002",
  dcduliang: "\u7763\u7CAE",
  dcduliang2: "\u7763\u7CAE",
  dcduliang_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u9009\u62E9\u4E00\u9879\uFF1A1.\u4F60\u89C2\u770B\u724C\u5806\u9876\u7684\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u4EE4\u5176\u83B7\u5F97\u5176\u4E2D\u7684\u4E00\u6216\u4E24\u5F20\u57FA\u672C\u724C\uFF1B2.\u4EE4\u5176\u4E8E\u4E0B\u56DE\u5408\u7684\u6478\u724C\u9636\u6BB5\u989D\u5916\u6478\u4E00\u5F20\u724C\u3002",
  sunli: "\u5B59\u793C",
  kangli: "\u4F09\u5389",
  kangli_info: "\u5F53\u4F60\u9020\u6210\u6216\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E24\u5F20\u724C\u3002\u7136\u540E\u4F60\u4E0B\u6B21\u9020\u6210\u4F24\u5BB3\u65F6\u5F03\u7F6E\u8FD9\u4E9B\u724C\u3002",
  xiahoumao: "\u590F\u4FAF\u6959",
  tongwei: "\u7EDF\u56F4",
  tongwei_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u91CD\u94F8\u4E24\u5F20\u724C\u5E76\u6307\u5B9A\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u5F53\u5176\u4F7F\u7528\u7684\u4E0B\u4E00\u5F20\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u82E5\u6B64\u724C\u70B9\u6570\u5728\u4F60\u4E0A\u6B21\u4EE5\u6B64\u6CD5\u91CD\u94F8\u7684\u724C\u7684\u70B9\u6570\u4E4B\u95F4\uFF0C\u4F60\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u6216\u3010\u8FC7\u6CB3\u62C6\u6865\u3011\u3002",
  cuguo: "\u8E59\u56FD",
  cuguo_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u4E8E\u4E00\u56DE\u5408\u4F7F\u7528\u724C\u9996\u6B21\u88AB\u62B5\u6D88\u540E\uFF0C\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u89C6\u4E3A\u5BF9\u6B64\u724C\u7684\u76EE\u6807\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u8BE5\u88AB\u62B5\u6D88\u7684\u724C\u3002\u6B64\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u82E5\u6B64\u724C\u88AB\u62B5\u6D88\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  chenshi: "\u9648\u5F0F",
  qingbei: "\u64CE\u5317",
  qingbei_info: "\u2460\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4EFB\u610F\u79CD\u82B1\u8272\uFF0C\u4F60\u4E0D\u80FD\u4E8E\u672C\u8F6E\u5185\u4F7F\u7528\u8FD9\u4E9B\u82B1\u8272\u7684\u724C\u3002\u2461\u4F60\u4F7F\u7528\u6709\u82B1\u8272\u7684\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u672C\u8F6E\u3016\u64CE\u5317\u2460\u3017\u9009\u62E9\u7684\u82B1\u8272\u6570\uFF09\u3002",
  feiyao: "\u8D39\u66DC",
  zhenfeng: "\u9547\u950B",
  zhenfeng_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u5176\u4ED6\u89D2\u8272\u4E8E\u5176\u56DE\u5408\u5185\u4F7F\u7528\u724C\u65F6\uFF0C\u82E5\u5176\u624B\u724C\u6570\u4E0D\u5927\u4E8E\u5176\u4F53\u529B\u503C\uFF0C\u4F60\u53EF\u4EE5\u731C\u6D4B\u5176\u624B\u724C\u4E2D\u4E0E\u6B64\u724C\u7C7B\u522B\u76F8\u540C\u7684\u724C\u6570\u3002\u82E5\u4F60\u731C\u5BF9\uFF0C\u4F60\u6478X\u5F20\u724C\u5E76\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF08X\u4E3A\u4F60\u8FDE\u7EED\u731C\u5BF9\u7684\u6B21\u6570\u4E14\u81F3\u591A\u4E3A5\uFF09\uFF1B\u82E5\u4F60\u731C\u9519\u4E14\u5DEE\u503C\u5927\u4E8E1\uFF0C\u5176\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
  linghuyu: "\u4EE4\u72D0\u611A",
  yj_simafu: "\u53F8\u9A6C\u5B5A",
  yj_xuangongzhu: "\u5BA3\u516C\u4E3B",
  xukun: "\u5F90\u7428",
  xvzhi: "\u84C4\u5FD7",
  xvzhi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE4\u4E24\u540D\u89D2\u8272\u5404\u9009\u62E9\u4EFB\u610F\u5F20\u624B\u724C\u5E76\u4EA4\u6362\u8FD9\u4E9B\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u724C\u6570\u8F83\u5C11\u7684\u89D2\u8272\u89C6\u4E3A\u4F7F\u7528\u65E0\u89C6\u8DDD\u79BB\u7684\u3010\u6740\u3011\uFF1B\u82E5\u83B7\u5F97\u724C\u6570\u76F8\u7B49\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u4E14\u53EF\u4EE5\u5BF9\u6B64\u9636\u6BB5\u672A\u4EE5\u6B64\u6CD5\u9009\u62E9\u8FC7\u7684\u89D2\u8272\u518D\u53D1\u52A8\u4E00\u6B21\u3016\u84C4\u5FD7\u3017\u3002",
  beiyu: "\u5907\u9884",
  beiyu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\u5E76\u5C06\u4E00\u79CD\u82B1\u8272\u7684\u6240\u6709\u624B\u724C\u7F6E\u4E8E\u724C\u5806\u5E95\u3002",
  duchi: "\u7763\u6301",
  duchi_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4ECE\u724C\u5806\u5E95\u6478\u4E00\u5F20\u724C\u5E76\u5C55\u793A\u6240\u6709\u624B\u724C\uFF0C\u82E5\u989C\u8272\u5747\u76F8\u540C\uFF0C\u5219\u6B64\u724C\u5BF9\u4F60\u65E0\u6548\u3002",
  yjqimei: "\u9F50\u7709",
  yjqimei_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u4E0E\u5176\u5404\u6478\u4E24\u5F20\u724C\u5E76\u4F9D\u6B21\u5C55\u793A\u81F3\u591A\u4E09\u5F20\u624B\u724C\uFF0C\u7136\u540E\u4F60\u6839\u636E\u4F60\u4E0E\u5176\u5C55\u793A\u724C\u7684\u82B1\u8272\u603B\u6570\u6267\u884C\u4EE5\u4E0B\u6548\u679C\uFF1A1.\u4F60\u4F9D\u6B21\u4F7F\u7528\u8FD9\u4E9B\u5C55\u793A\u7684\u724C\u4E2D\u53EF\u4EE5\u4F7F\u7528\u7684\u724C\uFF1B2.\u4F60\u4E0E\u5176\u590D\u539F\u6B66\u5C06\u724C\u5E76\u5404\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B3.\u4F60\u4E0E\u5176\u91CD\u94F8\u5C55\u793A\u724C\uFF1B4.\u4F60\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C\u3002",
  yjzhuiji: "\u8FFD\u59EC",
  yjzhuiji_info: "\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u4ECE\u724C\u5806\u548C\u5F03\u724C\u5806\u4E2D\u7684\u968F\u673A\u4F7F\u7528\u4EFB\u610F\u88C5\u5907\u724C\u76F4\u81F3\u5176\u6CA1\u6709\u7A7A\u7F6E\u7684\u88C5\u5907\u680F\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u5F53\u5176\u5931\u53BB\u4EE5\u6B64\u6CD5\u4F7F\u7528\u7684\u88C5\u5907\u724C\u540E\uFF0C\u5176\u5E9F\u9664\u5BF9\u5E94\u7684\u88C5\u5907\u680F\u3002",
  fazhu: "\u7B4F\u94F8",
  fazhu_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u91CD\u94F8\u4F60\u7684\u533A\u57DF\u5185\u4EFB\u610F\u5F20\u975E\u4F24\u5BB3\u724C\uFF0C\u7136\u540E\u5C06\u4EE5\u6B64\u6CD5\u83B7\u5F97\u7684\u724C\u4EA4\u7ED9\u81F3\u591A\u7B49\u91CF\u540D\u89D2\u8272\u5404\u4E00\u5F20\uFF0C\u8FD9\u4E9B\u89D2\u8272\u53EF\u4EE5\u4F9D\u6B21\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\u3002",
  xunyuxunyou: "\u8340\u5F67\u8340\u6538",
  zhinang: "\u667A\u56CA",
  zhinang_info: "\u2460\u5F53\u4F60\u4F7F\u7528\u9526\u56CA\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD\u53F0\u8BCD\u5305\u542B\u201C\u8C0B\u201D\u7684\u6280\u80FD\u76F4\u5230\u518D\u53D1\u52A8\u6B64\u9879\uFF1B\u2461\u5F53\u4F60\u4F7F\u7528\u88C5\u5907\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD\u540D\u5305\u542B\u201C\u8C0B\u201D\u7684\u6280\u80FD\u76F4\u5230\u518D\u53D1\u52A8\u6B64\u9879\u3002",
  gouzhu: "\u82DF\u6E1A",
  gouzhu_info: "\u4F60\u5931\u53BB\u6280\u80FD\u540E\uFF0C\u82E5\u6B64\u6280\u80FD\u4E3A\uFF1A\u9501\u5B9A\u6280\uFF0C\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u89C9\u9192\u6280\uFF0C\u83B7\u5F97\u4E00\u5F20\u57FA\u672C\u724C\uFF1B\u9650\u5B9A\u6280\uFF0C\u5BF9\u968F\u673A\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B\u8F6C\u6362\u6280\uFF0C\u624B\u724C\u4E0A\u9650+1\uFF1B\u4E3B\u516C\u6280\uFF0C\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u3002",
  yj_sb_guojia: "\u65B0\u6740\u8C0B\u90ED\u5609",
  yj_sb_guojia_prefix: "\u65B0\u6740\u8C0B",
  xianmou: "\u5148\u8C0B",
  xianmou_info: "\u8F6C\u6362\u6280\u3002\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u8F6C\u6362\u6B64\u6280\u80FD\u72B6\u6001\uFF1B\u2461\u4F60\u5931\u53BB\u8FC7\u724C\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\uFF1A\u9633\uFF0C\u89C2\u770B\u724C\u5806\u9876\u4E94\u5F20\u724C\u5E76\u83B7\u5F97\u81F3\u591AX\u5F20\u724C\uFF0C\u82E5\u672A\u83B7\u5F97X\u5F20\u724C\u5219\u83B7\u5F97\u3016\u9057\u8BA1\u3017\u76F4\u5230\u518D\u53D1\u52A8\u6B64\u9879\uFF1B\u9634\uFF0C\u89C2\u770B\u4E00\u540D\u89D2\u8272\u624B\u724C\u5E76\u5F03\u7F6E\u5176\u4E2D\u81F3\u591AX\u5F20\u724C\uFF0C\u82E5\u5F03\u7F6EX\u5F20\u724C\u5219\u4F60\u8FDB\u884C\u4E00\u6B21\u3010\u95EA\u7535\u3011\u5224\u5B9A\u3002\uFF08X\u4E3A\u4F60\u672C\u56DE\u5408\u5931\u53BB\u724C\u6570\uFF09",
  lunshi: "\u8BBA\u52BF",
  lunshi_info: "\u5176\u4ED6\u89D2\u8272\u5BF9\u5176\u4EE5\u5916\u7684\u89D2\u8272\u4F7F\u7528\u666E\u901A\u9526\u56CA\u724C\u7684\u7ED3\u7B97\u4E2D\uFF0C\u82E5\u4F60\u624B\u724C\u4E2D\u4E24\u79CD\u989C\u8272\u7684\u724C\u6570\u91CF\u76F8\u540C\uFF0C\u4F60\u53EF\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u4F5C\u4E0D\u53EF\u88AB\u54CD\u5E94\u7684\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u4F7F\u7528\u3002",
  mp_liuling: "\u5218\u4F36",
  mpjiusong: "\u9152\u9882",
  mpjiusong_info: "\u2460\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9526\u56CA\u724C\u5F53\u3010\u9152\u3011\u4F7F\u7528\u3002\u2461\u5F53\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u3010\u9152\u3011\u65F6\uFF0C\u4F60\u83B7\u5F971\u679A\u201C\u9189\u201D\u6807\u8BB0\uFF08\u201C\u9189\u201D\u6570\u81F3\u591A\u4E3A3\uFF09\u3002",
  mpmaotao: "\u9155\u9184",
  mpmaotao_info: "\u5F53\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u79FB\u53BB1\u679A\u201C\u9189\u201D\uFF0C\u4EE4\u6B64\u724C\u7684\u76EE\u6807\u6539\u4E3A\u968F\u673A\u4E00\u540D\u5408\u6CD5\u89D2\u8272\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\uFF09\u3002\u82E5\u76EE\u6807\u89D2\u8272\u4E0E\u539F\u76EE\u6807\u76F8\u540C\u4E14\u4F60\u672C\u56DE\u5408\u672A\u4EE5\u6B64\u6CD5\u83B7\u5F97\u8FC7\u724C\uFF0C\u4F60\u4ECE\u724C\u5806\u4E2D\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u9526\u56CA\u724C\u3002",
  mpbishi: "\u907F\u4E16",
  mpbishi_info: "\u9501\u5B9A\u6280\u3002\u4F60\u4E0D\u80FD\u6210\u4E3A\u4F24\u5BB3\u7C7B\u9526\u56CA\u724C\u7684\u76EE\u6807\u3002",
  mp_wangrong: "\u738B\u620E",
  mpjianlin: "\u4FED\u541D",
  mpjianlin_info: "\u6BCF\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u82E5\u672C\u56DE\u5408\u4F60\u6709\u57FA\u672C\u724C\u56E0\u4F7F\u7528\u3001\u6253\u51FA\u6216\u5F03\u7F6E\u800C\u8FDB\u5165\u5F03\u724C\u5806\uFF0C\u5219\u4F60\u53EF\u4EE5\u9009\u62E9\u5176\u4E2D\u4E00\u5F20\u724C\u83B7\u5F97\u4E4B\u3002",
  mpsixiao: "\u6B7B\u5B5D",
  mpsixiao_info: "\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u8BE5\u89D2\u8272\u9700\u8981\u4F7F\u7528\u6216\u6253\u51FA\u724C\u65F6\uFF0C\u5176\u53EF\u4EE5\u89C2\u770B\u4F60\u7684\u624B\u724C\u5E76\u53EF\u4EE5\u4F7F\u7528\u6216\u6253\u51FA\u5176\u4E2D\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  yj_majun: "\u9A6C\u94A7",
  gongqiao: "\u5DE5\u5DE7",
  gongqiao_info: "\u2460\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u7F6E\u4E8E\u4F60\u7684\u4EFB\u610F\u88C5\u5907\u680F\u5185\uFF08\u53EF\u66FF\u6362\u539F\u88C5\u5907\u724C\uFF09\u3002\u2461\u82E5\u4F60\u88C5\u5907\u533A\u5185\u7684\u5B9E\u4F53\u724C\u6709\uFF1A\u2488\u57FA\u672C\u724C\uFF0C\u5F53\u4F60\u4F7F\u7528\u57FA\u672C\u724C\u65F6\uFF0C\u4F60\u4EE4\u6B64\u724C\u7684\u724C\u9762\u6570\u503C+1\uFF1B\u2489\u9526\u56CA\u724C\uFF0C\u5F53\u4F60\u4E8E\u4E00\u56DE\u5408\u5185\u9996\u6B21\u4F7F\u7528\u4E00\u79CD\u7C7B\u578B\u7684\u724C\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF1B\u248A\u88C5\u5907\u724C\uFF0C\u4F60\u7684\u624B\u724C\u4E0A\u9650+3\u3002",
  gongqiao_equip: "\u5DE5\u5DE7",
  gongqiao_equip_info: "\u539F\u672C\u662F\u4E00\u5F20\u88C5\u5907\u724C\u3002",
  gongqiao_trick: "\u5DE5\u5DE7",
  gongqiao_trick_info: "\u539F\u672C\u662F\u4E00\u5F20\u9526\u56CA\u724C\u3002",
  gongqiao_basic: "\u5DE5\u5DE7",
  gongqiao_basic_info: "\u539F\u672C\u662F\u4E00\u5F20\u57FA\u672C\u724C\u3002",
  jingyi: "\u7CBE\u76CA",
  jingyi_info: "\u9501\u5B9A\u6280\u3002\u6BCF\u56DE\u5408\u6BCF\u4E2A\u526F\u7C7B\u522B\u9650\u4E00\u6B21\uFF0C\u5F53\u6709\u5B9E\u4F53\u724C\u8FDB\u5165\u4F60\u7684\u88C5\u5907\u533A\u540E\uFF0C\u4F60\u6478X\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u4E24\u5F20\u724C\uFF08X\u4E3A\u4F60\u88C5\u5907\u533A\u5185\u5B9E\u4F53\u724C\u7684\u6570\u91CF\uFF09\u3002",
  chuanxie: "\u4F20\u68B0",
  chuanxie_info: "\u9501\u5B9A\u6280\u3002\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u4E2A\u82B1\u8272\u3002\u2461\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u3016\u4F20\u68B0\u2460\u3017\u82B1\u8272\u65F6\uFF0C\u4F60\u5C06\u3016\u4F20\u68B0\u2460\u3017\u8BB0\u5F55\u7684\u82B1\u8272\u6539\u4E3A\u4E0B\u4E00\u4E2A\u82B1\u8272\uFF0C\u7136\u540E\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u518D\u4E0B\u4E00\u4E2A\u82B1\u8272\u7684\u724C\uFF08\u987A\u5E8F\uFF1A\u2660/\u2665/\u2663/\u2666\uFF09\u3002",
  yjqiaosi: "\u5DE7\u601D",
  yjqiaosi_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u9020\u6210\u6216\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u5C06\u3016\u4F20\u68B0\u2460\u3017\u8BB0\u5F55\u7684\u82B1\u8272\u6539\u4E3A\u4E0A\u4E00\u4E2A\u6216\u4E0B\u4E00\u4E2A\u82B1\u8272\u3002",
  yuliao: "\u4F59\u6599",
  yuliao_info: "\u2460\u6BCF\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u6709\u724C\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u53EF\u4EE5\u5C06\u5176\u4E2D\u4E00\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u6750\u201D\uFF08\u81F3\u591A\u516B\u5F20\uFF09\u3002\u2461\u5F53\u4F60\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u6240\u6709\u201C\u6750\u201D\u7F6E\u5165\u5F03\u724C\u5806\uFF0C\u7136\u540E\u6478\u7B49\u91CF\u7684\u724C\u3002",
  qiqiao: "\u5947\u5DE7",
  qiqiao_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E24\u5F20\u201C\u6750\u201D\u7F6E\u5165\u5F03\u724C\u5806\u5E76\u9009\u62E9\u4E00\u540D\u89D2\u8272\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u724C\uFF0C\u5176\u6839\u636E\u4F60\u79FB\u53BB\u7684\u201C\u6750\u201D\u83B7\u5F97\u4EE5\u4E0B\u6548\u679C\u76F4\u5230\u6B64\u724C\u79BB\u5F00\u5176\u88C5\u5907\u533A\uFF1A\u57FA\u672C\u724C\uFF1A\u5176\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\uFF1B\u9526\u56CA\u724C\uFF0C\u5176\u4F7F\u7528\u9526\u56CA\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94\uFF1B\u88C5\u5907\u724C\uFF0C\u6B64\u724C\u79BB\u5F00\u5176\u88C5\u5907\u533A\u65F6\u5176\u6478\u4E24\u5F20\u724C\u3002",
  yanxie: "\u7814\u68B0",
  yanxie_info: "\u51FA\u724C\u9636\u6BB5\u3002\u2460\u4F60\u53EF\u4EE5\u5C06\u4E24\u5F20\u7C7B\u522B\u76F8\u540C\u7684\u201C\u6750\u201D\u7F6E\u5165\u5F03\u724C\u5806\u5E76\u6478\u7B49\u91CF\u7684\u724C\uFF0C\u7136\u540E\u968F\u673A\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u88C5\u5907\u724C\u3002\u2461\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u7F6E\u5165\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u88C5\u5907\u533A\u4E2D\u3002",
  mp_xiangxiu: "\u5411\u79C0",
  mpmiaoxi: "\u5999\u6790",
  mpmiaoxi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u540C\u65F6\u5C55\u793A\u4F60\u548C\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u624B\u724C\uFF0C\u82E5\u8FD9\u4E24\u5F20\u724C\uFF1A\u989C\u8272\u76F8\u540C\uFF0C\u83B7\u5F97\u5BF9\u65B9\u7684\u5C55\u793A\u724C\uFF1B\u82B1\u8272\u76F8\u540C\uFF0C\u4EE4\u5176\u5931\u53BB1\u70B9\u4F53\u529B\uFF1B\u70B9\u6570\u76F8\u540C\uFF0C\u672C\u56DE\u5408\u3016\u5999\u6790\u3017\u53D1\u52A8\u6B21\u6570+1\uFF0C\u7136\u540E\u6B64\u9879\u672C\u56DE\u5408\u5931\u6548\u3002",
  mpsijiu: "\u601D\u65E7",
  mpsijiu_info: "\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u83B7\u5F97\u8FC7\u5176\u4ED6\u89D2\u8272\u7684\u724C\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u5E76\u89C2\u770B\u4E00\u540D\u89D2\u8272\u7684\u624B\u724C\u3002",
  new_yj_dongzhuo: "\u2606\u8463\u5353",
  new_yj_dongzhuo_prefix: "\u2606",
  xiongjin: "\u96C4\u8FDB",
  xiongjin_info: "\u6BCF\u8F6E\u6BCF\u9879\u5404\u9650\u4E00\u6B21\u3002\u2460\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478X\u5F20\u724C\uFF0C\u7136\u540E\u672C\u56DE\u5408\u7684\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u5F03\u7F6E\u6240\u6709\u975E\u57FA\u672C\u724C\u3002\u2461\u5176\u4ED6\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u6478X\u5F20\u724C\uFF0C\u7136\u540E\u672C\u56DE\u5408\u7684\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u5176\u5F03\u7F6E\u6240\u6709\u57FA\u672C\u724C\u3002\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF0C\u81F3\u5C11\u4E3A1\uFF0C\u81F3\u591A\u4E3A4\uFF09",
  zhenbian: "\u9547\u8FB9",
  zhenbian_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u7684\u624B\u724C\u4E0A\u9650\u7B49\u4E8E\u4F53\u529B\u4E0A\u9650\u3002\u2461\u6709\u724C\u975E\u56E0\u4F7F\u7528\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u8BB0\u5F55\u8FD9\u4E9B\u724C\u7684\u82B1\u8272\uFF0C\u7136\u540E\u82E5\u4F60\u56E0\u6B64\u8BB0\u5F55\u4E86\u81F3\u5C11\u56DB\u79CD\u82B1\u8272\u4E14\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u5C0F\u4E8E8\uFF0C\u5219\u4F60\u6E05\u9664\u8BB0\u5F55\uFF0C\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u6478\u4E00\u5F20\u724C\u3002",
  baoxi: "\u66B4\u88AD",
  baoxi_sha: "\u66B4\u88AD-\u6740",
  baoxi_juedou: "\u66B4\u88AD-\u51B3\u6597",
  baoxi_info: "\u6BCF\u8F6E\u6BCF\u9879\u5404\u9650\u4E00\u6B21\uFF0C\u5F53\u4E00\u6B21\u6027\u81F3\u5C11\u6709\u4E24\u5F20\u57FA\u672C\u724C/\u975E\u57FA\u672C\u724C\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u53EF\u4EE5\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u4F5C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\u7684\u3010\u51B3\u6597\u3011/\u3010\u6740\u3011\u4F7F\u7528\u3002",
  fj_peixiu: "\u88F4\u79C0",
  fjzhitu: "\u5236\u56FE",
  fjzhitu_info: "\u5F53\u4F60\u4F7F\u7528\u57FA\u672C\u724C\u6216\u5355\u76EE\u6807\u666E\u901A\u9526\u56CA\u724C\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4EFB\u610F\u540D\u4F60\u4E0E\u5176\u8DDD\u79BB\u7B49\u4E8E\u4F60\u4E0E\u76EE\u6807\u89D2\u8272\u8DDD\u79BB\u7684\u89D2\u8272\u4E5F\u6210\u4E3A\u6B64\u724C\u7684\u76EE\u6807\uFF0C\u82E5\u76EE\u6807\u89D2\u8272\u4E3A\u4F60\uFF0C\u5219\u6539\u4E3A\u4F60\u53EF\u4EE5\u4EE4\u4EFB\u610F\u4F60\u4E0E\u5176\u8DDD\u79BB\u4E3A1\u7684\u89D2\u8272\u4E5F\u6210\u4E3A\u6B64\u724C\u7684\u76EE\u6807\u3002",
  dcfujue: "\u590D\u7235",
  dcfujue_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4F60\u7684\u624B\u724C\u8C03\u6574\u81F3\u4E94\u5F20\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u79FB\u52A8\u573A\u4E0A\u4E00\u5F20\u724C\u3002\u82E5\u4F60\u4E8E\u6B64\u6D41\u7A0B\u4E2D\u83B7\u5F97\u4E14\u5931\u53BB\u8FC7\u724C\uFF0C\u672C\u56DE\u5408\u4F60\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB-1\u4E14\u4F60\u4E0B\u6B21\u4F7F\u7528\u7684\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94\u3002",
  xjzhitu: "\u5236\u56FE",
  xjzhitu_info: "\u2460\u5F53\u4F60\u4F7F\u7528\u724C\u6216\u6210\u4E3A\u724C\u7684\u76EE\u6807\uFF0C\u82E5\u4F60\u672A\u8BB0\u5F55\u6B64\u724C\u7684\u70B9\u6570\uFF0C\u4F60\u8BB0\u5F55\u4E4B\u5E76\u6478\u4E00\u5F20\u724C\u3002\u2461\u4F60\u4F7F\u7528\u5DF2\u8BB0\u5F55\u70B9\u6570\u7684\u724C\u65E0\u8DDD\u79BB\u9650\u5236\u3002\u2462\u82E5\u4F60\u5DF2\u8BB0\u5F55\u6240\u6709\u70B9\u6570\uFF0C\u4F60\u4F7F\u7528\u724C\u4E0D\u80FD\u88AB\u54CD\u5E94\u3002",
  dcxiujue: "\u4FEE\u7235",
  dcxiujue_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u62FC\u70B9\u3002\u8D62\u7684\u89D2\u8272\u53EF\u4EE5\u4F9D\u6B21\u4F7F\u7528\u53CC\u65B9\u7684\u62FC\u70B9\u724C\uFF08\u62FC\u70B9\u89D2\u8272\u5916\u89D2\u8272\u4E0D\u662F\u6B64\u724C\u7684\u5408\u6CD5\u76EE\u6807\uFF09\u3002\u82E5\u5E73\u5C40\uFF0C\u4F60\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C\u3002",
  dchuairen: "\u6000\u5203",
  dchuairen_info: "\u4F60\u53EF\u4EE5\u5C06\u88C5\u5907\u533A\u91CC\u7684\u724C\u5F53\u65E0\u6B21\u6570\u9650\u5236\u7684\u57FA\u672C\u724C\u4F7F\u7528\u3002\u82E5\u6B64\u724C\uFF1A\u724C\u9762\u4FE1\u606F\u5305\u542B\u6B64\u57FA\u672C\u724C\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\uFF1B\u4E3A\u88C5\u5907\u533A\u6700\u540E\u7684\u724C\uFF0C\u9020\u6210\u4F24\u5BB3\u503C\u6216\u56DE\u590D\u91CF+1\u3002",
  dcchizei: "\u65A5\u8D3C",
  dcchizei_info: "\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u53EF\u4EE5\u7528\u724C\u5806\u9876\u7684\u724C\u4E0E\u4F24\u5BB3\u6765\u6E90\u62FC\u70B9\uFF0C\u82E5\u4F60\uFF1A\u8D62\uFF0C\u4F60\u53EF\u91CD\u590D\u6B64\u6D41\u7A0B\uFF1B\u6CA1\u8D62\uFF0C\u4F60\u5F03\u7F6EX\u5F20\u724C\uFF08X\u4E3A\u4F60\u672C\u6B21\u8D62\u7684\u6B21\u6570\uFF09\u3002",
  wufu: "\u4F0D\u5B5A",
  dczhonge: "\u5FE0\u9537",
  dczhonge_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u624B\u724C\u8C03\u6574\u81F3\u4F53\u529B\u4E0A\u9650\uFF0C\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u540C\u65F6\u9009\u62E9\u4E00\u9879\uFF1A1.\u4F60\u4E0E\u5176\u4F9D\u6B21\u6478\u4E00\u5F20\u724C\uFF1B2.\u4F60\u4E0E\u5176\u4F9D\u6B21\u89C6\u4E3A\u5BF9\u5BF9\u65B9\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002\u82E5\u5176\u9009\u62E9\u7684\u9879\u4E0E\u4F60\u4E0D\u540C\uFF0C\u4F60\u6267\u884C\u6BCF\u9879\u64CD\u4F5C\u65F6\u989D\u5916\u6267\u884C\u4E00\u6B21\u3002",
  dcjuekai: "\u7EDD\u5FFE",
  dcjuekai_info: `\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u91CD\u7F6E${get.poptip("dczhonge")}\uFF0C\u7136\u540E\u76F4\u5230\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\uFF0C\u6B64\u9636\u6BB5\u83B7\u5F97\u8FC7\u724C\u7684\u89D2\u8272\u65E0\u6CD5\u518D\u4F7F\u7528\u624B\u724C\u3002`,
  yj_zhanghuan: "\u65B0\u6740\u5F20\u5942",
  yj_zhanghuan_prefix: "\u65B0\u6740",
  dcyiju: "\u4E49\u62D2",
  dcyiju_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u6307\u5B9A\u4F60\u4E3A\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C\u3002",
  dcshuguo: "\u620D\u56FD",
  dcshuguo_info: "\u6BCF\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4F9D\u6B21\u4F7F\u7528\u672C\u56DE\u5408\u56E0\u5F03\u7F6E\u800C\u7F6E\u5165\u5F03\u724C\u5806\u7684\u724C\u76F4\u5230\u4F60\u4F7F\u7528\u4E86\u5176\u4ED6\u89D2\u8272\u5F03\u7F6E\u7684\u724C\u3002\u82E5\u4F60\u7684\u624B\u724C\u6570\u4E0D\u4E3A\u5168\u573A\u552F\u4E00\u6700\u591A\uFF0C\u6BCF\u6709\u4E00\u5F20\u672C\u56DE\u5408\u5F03\u7F6E\u7684\u724C\u6CA1\u6709\u4F7F\u7528\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF08\u81F3\u591A\u64785\uFF09\u3002",
  yj_zhangyan: "\u65B0\u6740\u5F20\u71D5",
  yj_zhangyan_prefix: "\u65B0\u6740",
  dcqiaolve: "\u8DAB\u63A0",
  dcqiaolve_info: "\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u9996\u4E2A\u76EE\u6807\u540E\uFF0C\u82E5\u5305\u542B\u4E86\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\u4E14\u5176\u672C\u5C40\u6E38\u620F\u7B2C\u4E00\u6B21\u6210\u4E3A\u8BE5\u724C\u540D\u7684\u76EE\u6807\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u5176\u4E00\u5F20\u724C\u3002",
  dchanjie: "\u608D\u6377",
  dchanjie_info: "\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u82E5\u5176\u4F53\u529B\u503C\u4E0D\u5C0F\u4E8E\u4F60\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u624B\u724C\u5F53\u4E00\u5F20\u4F24\u5BB3\u724C\u5BF9\u5176\u4F7F\u7528\u3002",
  yao_yuanshu: "\u723B\u8881\u672F",
  yao_yuanshu_prefix: "\u723B",
  dcwangyao: "\u5984\u723B",
  dcwangyao_info: "\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F97\u9633\u201C\u723B\u201D\u3001\u9634\u201C\u723B\u201D\u5404\u4E00\u679A\u3002\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u7684\u76EE\u6807\u540E\uFF0C\u53EF\u4EE5\u7FFB\u8F6C\u4E00\u679A\u201C\u723B\u201D\uFF0C\u7136\u540E\u82E5\u4E24\u679A\u201C\u723B\u201D\u9634\u9633\u76F8\u540C\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  dczengua: "\u8C2E\u5366",
  dczengua_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u731C\u6D4B\u5176\u624B\u724C\u4E2D\u67D0\u79CD\u7C7B\u578B\u7684\u724C\u662F\u5426\u4E3A\u5168\u573A\u6700\u591A\u3002\u82E5\u731C\u5BF9\uFF0C\u4F60\u83B7\u5F97\u5176\u4E00\u5F20\u6B64\u7C7B\u522B\u7684\u624B\u724C\uFF1B\u5426\u5219\uFF0C\u5176\u6478\u4E00\u5F20\u724C\uFF0C\u4F60\u7FFB\u8F6C\u4E00\u679A\u201C\u723B\u201D\u3002",
  dckanghui: "\u4EA2\u6094",
  dckanghui_info: "\u9501\u5B9A\u6280\uFF0C\u82E5\u4F60\u7684\u201C\u723B\u201D\u5747\u4E3A\uFF1A\u9633\uFF0C\u4F60\u7684\u624B\u724C\u4E0A\u9650+2\uFF1B\u9634\uFF1A\u5176\u4ED6\u89D2\u8272\u5BF9\u4F60\u9020\u6210\u7684\u4F24\u5BB3+1\u3002",
  yj_puyuan_prefix: "SP",
  yj_puyuan: "SP\u84B2\u5143",
  biancai: "\u8FA8\u6750",
  biancai_info: "\u6BCF\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u8FDB\u884C\u5224\u5B9A\u5E76\u83B7\u5F97\u5224\u5B9A\u724C\uFF0C\u82E5\u7ED3\u679C\u4E3A\u7EA2\u8272/\u9ED1\u8272\uFF0C\u4F60\u4ECE\u724C\u5806/\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u88C5\u5907\u724C\u3002",
  cuiren: "\u6DEC\u5203",
  cuiren_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C\uFF0C\u5E76\u6839\u636E\u5F03\u7F6E\u724C\u7684\u7C7B\u522B\u83B7\u5F97\u4EE5\u4E0B\u6548\u679C\u76F4\u5230\u56DE\u5408\u7ED3\u675F\uFF1B\u6B66\u5668\uFF1A\u4F60\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\uFF1B\u9632\u5177\uFF1A\u4F60\u4F7F\u7528\u724C\u65E0\u6CD5\u88AB\u54CD\u5E94\uFF1B\u5750\u9A91\uFF1A\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u76EE\u6807\u65F6\uFF0C\u53EF\u4EE5\u591A\u6307\u5B9A\u4EFB\u610F\u4E2A\u76EE\u6807\u3002",
  shenfeng: "\u795E\u950B",
  shenfeng_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u4E00\u540D\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C\uFF0C\u7136\u540E\u9009\u62E9\u4E00\u9879\uFF1A1.\u4EE4\u6B64\u3010\u6740\u3011\u4F24\u5BB3+1\uFF1B2.\u4EE4\u6B64\u3010\u6740\u3011\u9020\u6210\u7684\u4F24\u5BB3\u89C6\u4E3A\u5931\u53BB\u4F53\u529B\uFF1B3.\u4EE4\u5176\u5F03\u7F6E\u4E24\u5F20\u724C\u3002",
  pyhuanling: "\u5524\u7075",
  pyhuanling_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\u6216\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u91CD\u94F8\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u573A\u4E0A\u3001\u5F03\u724C\u5806\u6216\u724C\u5806\u4E00\u5F20\u82B1\u8272\u76F8\u540C\u7684\u88C5\u5907\u724C\uFF0C\u5E76\u4ECE\u968F\u673A\u51FA\u73B0\u8BE5\u88C5\u5907\u7684\u4E09\u4E2A\u5175\u4E3B\u6280\u80FD\u9009\u62E9\u5176\u4E2D\u4E00\u4E2A\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u3002\u82E5\u8BE5\u89D2\u8272\u4E0D\u4E3A\u4F60\uFF0C\u4F60\u6478X\u5F20\u724C\uFF08X\u4E3A\u5176\u6280\u80FD\u6570\uFF09\u3002",
  pyshenduan: "\u795E\u953B",
  pyshenduan_info: "\u9501\u5B9A\u6280\uFF0C\u6BCF\u4E2A\u526F\u7C7B\u522B\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4F60\u4F7F\u7528\u4E00\u5F20\u88C5\u5907\u724C\u540E\uFF0C\u6839\u636E\u526F\u7C7B\u522B\u6267\u884C\u5BF9\u5E94\u6548\u679C\uFF1A\u6B66\u5668\uFF1A\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1B\u9632\u5177\uFF1A\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u8FDB\u653B\u9A6C\uFF1A\u5F03\u7F6E\u6BCF\u540D\u5176\u4ED6\u89D2\u8272\u5404\u4E00\u5F20\u724C\uFF1B\u9632\u5FA1\u9A6C\uFF1A\u6478\u4E00\u5F20\u724C\u4E14\u672C\u5C40\u624B\u724C\u4E0A\u9650+1\u3002",
  yj_hanbing: "\u5BD2\u51B0\u5251\u5C11\u5973",
  bingling: "\u51B0\u4F36",
  bingling_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u5F03\u7F6E\u76EE\u6807\u89D2\u8272\u4E24\u5F20\u724C\u3002\u82E5\u8FD9\u4E24\u5F20\u724C\u7C7B\u522B/\u82B1\u8272/\u724C\u540D\u5B57\u6570/\u70B9\u6570\u76F8\u540C\uFF0C\u5219\u4F60\u83B7\u5F97\u8FD9\u4E24\u5F20\u724C/\u56DE\u590D1\u70B9\u4F53\u529B/\u6478X\u5F20\u724C/\u4EE4\u5176\u5931\u53BB\u6240\u6709\u4F53\u529B\uFF08X\u4E3A\u5176\u4E2D\u4E00\u5F20\u724C\u7684\u724C\u540D\u5B57\u6570\uFF09\uFF1B\u82E5\u7686\u4E0D\u540C\uFF0C\u5219\u4F60\u53D7\u52301\u70B9\u65E0\u6765\u6E90\u7684\u706B\u7130\u4F24\u5BB3\u3002",
  yj_tengjia: "\u85E4\u7532\u7537\u5B69",
  tenggu: "\u85E4\u56FA",
  tenggu_info: `\u9501\u5B9A\u6280\uFF0C\u4F60\u4E0D\u80FD\u88C5\u5907\u9632\u5177\u724C\uFF0C\u4F60\u89C6\u4E3A\u88C5\u5907\u7740${get.poptip("tengjia")}\uFF1B\u4F60\u56E0\u975E\u706B\u7130\u4F24\u5BB3\u800C\u8FDB\u5165\u6FD2\u6B7B\u65F6\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u5927\u4E8E1\uFF0C\u4F60\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D\u5168\u90E8\u4F53\u529B\u3002`,
  dunyong: "\u949D\u52C7",
  dunyong_info: "\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u4E0D\u4E3A\u5168\u573A\u552F\u4E00\u6700\u4F4E\uFF0C\u4F60\u53D7\u5230\u7B49\u91CF\u4F24\u5BB3\uFF1B\u6709\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u65F6\uFF0C\u4F60\u6478X\u5F20\u724C\uFF0C\u4EE4\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u6B21\u6570\u9650\u5236\uFF08X\u4E3A\u6FD2\u6B7B\u89D2\u8272\u7684\u4F53\u529B\u4E0A\u9650\uFF09\u3002",
  renjia: "\u97E7\u7532",
  renjia_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u6CA1\u6709\u9632\u5177\u533A\uFF1B\u4F60\u6BCF\u8F6E\u524D\u4E24\u6B21\u53D7\u5230\u7684\u975E\u5C5E\u6027\u4F24\u5BB3-1\uFF0C\u53D7\u5230\u7684\u706B\u7130\u4F24\u5BB3+1\uFF0C\u4E14\u4F60\u9020\u6210\u6216\u53D7\u5230\u5C5E\u6027\u4F24\u5BB3\u540E\u6478\u4E00\u5F20\u724C\u3002",
  yj_yanyu: "\u7130\u72F1",
  yj_yanyu_info: "\u9650\u5B9A\u6280\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u4E24\u5F20\u624B\u724C\u7136\u540E\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272A\uFF0C\u5C06\u724C\u5806\u4E2D\u7684\u4E00\u5F20\u3010\u85E4\u7532\u3011\u7F6E\u5165\u5176\u9632\u5177\u533A\u5185\uFF08\u9876\u66FF\u539F\u88C5\u5907\uFF09\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u4E0E\u6240\u6709\u5176\u4ED6\u4E0D\u4E3AA\u7684\u89D2\u8272\u624B\u724C\u4E2D\u4E0E\u8FD9\u4E24\u5F20\u724C\u82B1\u8272\u76F8\u540C\u7684\u57FA\u672C\u724C\u89C6\u4E3A\u706B\u3010\u6740\u3011\u3001\u9526\u56CA\u724C\u89C6\u4E3A\u3010\u706B\u653B\u3011\u3001\u88C5\u5907\u724C\u89C6\u4E3A\u3010\u94C1\u7D22\u8FDE\u73AF\u3011\uFF0C\u4E14\u8FD9\u4E9B\u724C\u88AB\u4F7F\u7528\u540E\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  yj_fazheng: "\u2606\u6CD5\u6B63",
  yj_fazheng_prefix: "\u2606",
  youtan: "\u85CF\u94D7",
  youtan_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5916\u83B7\u5F97\u724C\u65F6\uFF0C\u8BB0\u5F55\u6B64\u724C\u82B1\u8272\uFF1B\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5185\u4E0D\u80FD\u4F7F\u7528\u6B64\u6280\u80FD\u672A\u8BB0\u5F55\u7684\u82B1\u8272\u7684\u724C\u3002",
  ciren: "\u5815\u6D04",
  ciren_info: "\u5176\u4ED6\u89D2\u8272\u7684\u51C6\u5907\u9636\u6BB5\uFF0C\u5176\u53EF\u4EE5\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u987B\u9009\u62E9\u4E00\u9879\uFF1A1.\u4EA4\u7ED9\u5176\u53E6\u4E00\u5F20\u540C\u82B1\u8272\u724C\uFF1B2.\u4EE4\u5176\u6478\u4E00\u5F20\u724C\u3002",
  zhancai: "\u8DC3\u6E0A",
  zhancai_info: `\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u6478${get.poptip("youtan")}\u8BB0\u5F55\u82B1\u8272\u6570\u5F20\u724C\uFF0C\u7136\u540E\u6E05\u9664\u4E00\u4E2A\u8BB0\u5F55\u7684\u82B1\u8272\u3002`,
  yj_x_xunxu: "\u8340\u52D6",
  diyin: "\u7B1B\u97F3",
  diyin_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u6BCF\u5931\u53BB\u4E03\u6B21\u724C\u540E\uFF0C\u4F60\u83B7\u5F97\u4E0B\u4E00\u6B21\u8FDB\u5165\u5F03\u724C\u5806\u7684\u724C\uFF1B\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u6240\u6709\u4F53\u529B\u4E0E\u4F60\u76F8\u540C\u7684\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\u3002",
  boqia: "\u535A\u6D3D",
  boqia_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E09\u5F20\u724C\u5F53\u4E00\u5F20\u57FA\u672C\u724C\u6216\u975E\u4F24\u5BB3\u666E\u901A\u9526\u56CA\u724C\u4F7F\u7528\uFF0C\u82E5\u8FD9\u4E09\u5F20\u724C\u7684\u82B1\u8272\u6216\u7C7B\u578B\u5747\u4E0D\u540C\uFF0C\u6B64\u724C\u7ED3\u7B97\u540E\u4F60\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u624B\u724C\u8C03\u6574\u81F3\u5176\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u6B64\u6280\u80FD\u53EF\u518D\u6B21\u53D1\u52A8\uFF08\u6BCF\u56DE\u5408\u6BCF\u79CD\u724C\u540D\u9650\u4E00\u6B21\uFF09\u3002"
};
const characterIntro = {
  xunxu: "\u8340\u52D6\uFF08\uFF1F\u2014289\u5E74\uFF09\uFF0C\u5B57\u516C\u66FE\uFF0C\u988D\u5DDD\u988D\u9634\uFF08\u4ECA\u6CB3\u5357\u8BB8\u660C\uFF09\u4EBA\uFF0C\u4E09\u56FD\u81F3\u897F\u664B\u65F6\u671F\u97F3\u5F8B\u5B66\u5BB6\u3001\u6587\u5B66\u5BB6\u3001\u85CF\u4E66\u5BB6\uFF0C\u897F\u664B\u5F00\u56FD\u529F\u81E3\u3002\u51FA\u8EAB\u540D\u95E8\uFF0C\u4E3A\u4E1C\u6C49\u53F8\u7A7A\u8340\u723D\u66FE\u5B59\u3002\u5C11\u5E74\u806A\u6167\uFF0C\u535A\u5B66\u591A\u95FB\u3002\u521D\u4ED5\u4E8E\u9B4F\uFF0C\u4E3A\u5927\u5C06\u519B\u66F9\u723D\u63BE\u5C5E\uFF0C\u540E\u8FC1\u4E2D\u4E66\u901A\u4E8B\u90CE\u3002\u66F9\u723D\u8BDB\u540E\uFF0C\u5386\u4EFB\u5B89\u9633\u4EE4\u3001\u9AA0\u9A91\u4ECE\u4E8B\u4E2D\u90CE\u3001\u5EF7\u5C09\u6B63\u7B49\u804C\uFF0C\u6CBB\u7406\u6709\u65B9\uFF0C\u767E\u59D3\u4E3A\u4E4B\u7ACB\u7960\u3002\u540E\u4EFB\u5927\u5C06\u519B\u53F8\u9A6C\u662D\u8BB0\u5BA4\uFF0C\u5C61\u8FDB\u7B56\u8C0B\uFF0C\u6DF1\u89C1\u4FE1\u4EFB\uFF0C\u4E0E\u88F4\u79C0\u3001\u7F8A\u795C\u5171\u638C\u673A\u5BC6\u3002\u897F\u664B\u5EFA\u7ACB\u540E\uFF0C\u5C01\u6D4E\u5317\u90E1\u4FAF\uFF0C\u62DC\u4E2D\u4E66\u76D1\uFF0C\u52A0\u4F8D\u4E2D\uFF0C\u9886\u8457\u4F5C\uFF0C\u4E0E\u8D3E\u5145\u5171\u5B9A\u5F8B\u4EE4\u3002\u540E\u8FDB\u4F4D\u5149\u7984\u5927\u592B\uFF0C\u9886\u79D8\u4E66\u76D1\uFF0C\u4E0E\u5F20\u534E\u4E00\u540C\u6574\u7406\u5178\u7C4D\uFF0C\u5E76\u6309\u300A\u522B\u5F55\u300B\u6821\u7406\u6C72\u90E1\u53E4\u5893\u51FA\u571F\u7684\u300A\u7AF9\u4E66\u7EAA\u5E74\u300B\u7B49\u6587\u732E\uFF0C\u64B0\u6210\u300A\u4E2D\u7ECF\u300B\u3002\u8340\u52D6\u535A\u5B66\u591A\u624D\uFF0C\u5C24\u901A\u97F3\u5F8B\uFF0C\u66FE\u4F9D\u53E4\u5C3A\u94F8\u9020\u94DC\u5F8B\u5415\u4EE5\u6821\u97F3\u5F8B\uFF0C\u6240\u5236\u7B1B\u5F8B\u884C\u4E8E\u5F53\u4E16\u3002\u53C8\u5584\u7ED8\u753B\uFF0C\u65F6\u4EBA\u8BC4\u5176\u753B\u4F5C\u4E0E\u5F20\u58A8\u540C\u54C1\u3002\u7136\u800C\u5176\u4E3A\u4EBA\u4EA6\u5584\u9022\u8FCE\uFF0C\u4E3A\u4FDD\u6743\u52BF\uFF0C\u4F9D\u9644\u5BA0\u81E3\u8D3E\u5145\uFF0C\u66FE\u6781\u529B\u4FC3\u6210\u664B\u592A\u5B50\u53F8\u9A6C\u8877\u5A36\u8D3E\u5357\u98CE\uFF0C\u5E76\u5C61\u4E3A\u8D3E\u6C0F\u8BF4\u60C5\uFF0C\u4E3A\u65F6\u8BBA\u6240\u8BA5\uFF0C\u88AB\u89C6\u4E3A\u503E\u8986\u56FD\u5BB6\u3001\u6405\u4E71\u65F6\u5C40\u7684\u8D30\u81E3\u3002\u4F46\u4ED6\u4E3A\u4EBA\u8C28\u614E\uFF0C\u6BCF\u53C2\u5927\u653F\uFF0C\u7EC8\u4E0D\u8A00\u4E8E\u4EBA\u524D\u3002\u592A\u5EB7\u5341\u5E74\uFF08289\u5E74\uFF09\uFF0C\u8340\u52D6\u53BB\u4E16\uFF0C\u8FFD\u8D60\u53F8\u5F92\uFF0C\u8C25\u53F7\u4E3A\u6210\u3002",
  wufu: "\u4F0D\u5B5A\uFF08\uFF1F-\u7EA6191\u5E74\uFF09\uFF0C\u5B57\u5FB7\u745C\uFF0C\u6C5D\u5357\u5434\u623F\uFF08\u4ECA\u6CB3\u5357\u9042\u5E73\uFF09\u4EBA\uFF0C\u4E1C\u6C49\u672B\u5E74\u4EBA\u7269\u3002\u5C11\u6709\u5927\u8282\uFF0C\u4E3A\u90E1\u95E8\u4E0B\u4E66\u4F50\u3002\u540E\u5927\u5C06\u519B\u4F55\u8FDB\u8F9F\u4E3A\u4E1C\u66F9\u5C5E\uFF0C\u518D\u8FC1\u4F8D\u4E2D\u3001\u6CB3\u5357\u5C39\u3001\u8D8A\u9A91\u6821\u5C09\u3002\u8463\u5353\u4F5C\u4E71\u65F6\uFF0C\u4F0D\u5B5A\u5185\u6000\u4F69\u5200\u89C1\u8463\u5353\uFF0C\u6B32\u56FE\u884C\u523A\uFF0C\u4E0D\u4E2D\uFF0C\u4E3A\u8463\u5353\u6240\u6740\uFF0C\u5E76\u88AB\u65CF\u8BDB\u3002",
  xiangxiu: "\u5411\u79C0\uFF08\u7EA6227\u5E74\uFF0D272\u5E74\uFF09\uFF0C\u5B57\u5B50\u671F\uFF0C\u6CB3\u5185\u6000\u53BF\uFF08\u4ECA\u6CB3\u5357\u6B66\u965F\uFF09\u4EBA\u3002\u9B4F\u664B\u65F6\u671F\u7684\u6587\u5B66\u5BB6\uFF0C\u7AF9\u6797\u4E03\u8D24\u4E4B\u4E00\u3002\u5411\u79C0\u96C5\u597D\u8BFB\u4E66\uFF0C\u4E0E\u5D47\u5EB7\u3001\u5415\u5B89\u7B49\u4EBA\u76F8\u5584\uFF0C\u9690\u5C45\u4E0D\u4ED5\u3002\u666F\u5143\u56DB\u5E74\uFF08263\u5E74\uFF09\u5D47\u5EB7\u3001\u5415\u5B89\u88AB\u53F8\u9A6C\u662D\u5BB3\u6B7B\u540E\uFF0C\u5411\u79C0\u5E94\u672C\u90E1\u7684\u90E1\u4E0A\u8BA1\u5230\u6D1B\u9633\uFF0C\u53D7\u53F8\u9A6C\u662D\u63A5\u89C1\uFF0C\u540E\u5B98\u81F3\u9EC4\u95E8\u4F8D\u90CE\u3001\u6563\u9A91\u5E38\u4F8D\u3002\u6CF0\u59CB\u516B\u5E74\uFF08272\u5E74\uFF09\u53BB\u4E16\u3002",
  liuling: "\u5218\u4F36\uFF08\u7EA6221\u5E74-\u7EA6300\u5E74\uFF09\uFF0C\u5B57\u4F2F\u4F26\uFF0C\u897F\u664B\u6C9B\u56FD\uFF08\u6CBB\u4ECA\u5B89\u5FBD\u6FC9\u6EAA\u53BF\u897F\u5317\uFF09\u4EBA\uFF0C\u7AF9\u6797\u4E03\u8D24\u4E4B\u4E00\uFF0C\u4E2D\u56FD\u9B4F\u664B\u65F6\u671F\u4F5C\u5BB6\uFF0C\u540D\u58EB\u3002<br>\u5218\u4F36\u81EA\u5E7C\u4FBF\u5931\u53BB\u4E86\u7236\u7231\uFF0C\u56E0\u5176\u7236\u4EB2\u8EAB\u6750\u77EE\u5C0F\uFF0C\u53CA\u81F3\u957F\u5927\u6210\u4EBA\u540E\uFF0C\u5218\u4F36\u8EAB\u9AD8\u4E5F\u4E0D\u8FC7\u516D\u5C3A\u3002\u9B4F\u9F50\u738B\u66F9\u82B3\u6B63\u59CB\u4E4B\u672B\uFF08249\u5E74\uFF09\uFF0C\u5218\u4F36\u5DF2\u6210\u4E3A\u5F53\u4E16\u540D\u91CD\u4E00\u65F6\u7684\u540D\u58EB\uFF0C\u5E76\u4E14\u5E38\u4E0E\u5D47\u5EB7\u3001\u962E\u7C4D\u3001\u962E\u54B8\u96C6\u4F1A\u4E8E\u5C71\u9633\u7AF9\u6797\u4E4B\u4E0B\uFF0C\u996E\u9152\u8D4B\u8BD7\uFF0C\u5F39\u7434\u4F5C\u6B4C\u3002\u664B\u6B66\u5E1D\u53F8\u9A6C\u708E\u6CF0\u59CB\u521D\u5E74\uFF08265\u5E74\uFF09\u524D\u540E\uFF0C\u66FE\u505A\u8FC7\u4E00\u6BB5\u65F6\u95F4\u7684\u5EFA\u5A01\u53C2\u519B\uFF0C\u4E0D\u4E45\u671D\u5EF7\u4E0B\u8BCF\uFF0C\u5165\u5BAB\u4E2D\u7B56\u95EE\u3002\u4ED6\u5927\u8C08\u8001\u5E84\uFF0C\u5F3A\u8C03\u65E0\u4E3A\u800C\u6CBB\uFF0C\u975E\u4F46\u6CA1\u6709\u5F97\u5230\u91CD\u7528\uFF0C\u53CD\u800C\u8FDE\u53C2\u519B\u4E4B\u804C\u4E5F\u88AB\u7F62\u514D\u4E86\uFF0C\u4ECE\u6B64\u518D\u65E0\u4ED5\u8FDB\u3002\u664B\u60E0\u5E1D\u53F8\u9A6C\u8877\u6C38\u5EB7\u5143\u5E74\uFF08300\u5E74\uFF09\u524D\u540E\uFF0C\u4EE5\u5BFF\u800C\u7EC8\u3002<br>\u5218\u4F36\u6709\u201C\u54C1\u9152\u7B2C\u4E00\u4EBA\u201D\u7684\u7F8E\u79F0\uFF0C\u4E5F\u88AB\u9152\u884C\u4E1A\u4F20\u9882\u81F3\u4ECA\uFF0C\u540E\u4EBA\u4EE5\u53E4\u7011\u6CB3\u8FB9\u4E0A\u7684\u4E95\u6C34\u917F\u9152\uFF0C\u8FD8\u53D6\u5218\u4F36\u5893\u5730\u7684\u9EC4\u571F\u5792\u6210\u7A96\u6C60\u917F\u9152\uFF0C\u4E3A\u4E86\u7EAA\u5FF5\u5218\u4F36\uFF0C\u5F53\u5730\u767E\u59D3\u4E5F\u5C06\u201C\u6DA6\u6CC9\u6D8C\u201D\u66F4\u540D\u4E3A\u201C\u5218\u4F36\u9189\u201D\u3002\u5176\u4F20\u4E16\u4F5C\u54C1\u4EC5\u6709\u300A\u9152\u5FB7\u9882\u300B\u300A\u5317\u8292\u5BA2\u820D\u300B\u4E24\u7BC7\uFF0C\u5176\u4E2D\u300A\u9152\u5FB7\u9882\u300B\u6240\u8868\u73B0\u51FA\u7684\u85D0\u89C6\u4E00\u5207\u5B58\u5728\u7684\u6C14\u6982\uFF0C\u654C\u89C6\u793C\u6559\u4E4B\u58EB\u7684\u53CD\u6297\u7CBE\u795E\uFF0C\u65E2\u9AD8\u626C\u4E86\u4EBA\u683C\u7684\u529B\u91CF\uFF0C\u6279\u5224\u4E86\u5F53\u65F6\u7684\u9ED1\u6697\u653F\u6CBB\uFF0C\u540C\u65F6\u4E5F\u6292\u53D1\u4E86\u538B\u6291\u7684\u6124\u4E16\u4E4B\u60C5\uFF0C\u5145\u6EE1\u4E86\u6D6A\u6F2B\u8272\u5F69\uFF0C\u6C14\u9B44\u8C6A\u8FC8\uFF0C\u7528\u8F9E\u53C8\u9A88\u5076\u95F4\u884C\uFF0C\u6709\u65E0\u610F\u8FFD\u6C42\u800C\u81EA\u81F3\u7684\u7279\u70B9\uFF0C\u5BF9\u540E\u4EE3\u5F71\u54CD\u6781\u5927\u3002",
  mp_wangrong: "\u738B\u620E\uFF08234\u5E74\uFF0D305\u5E747\u670811\u65E5\uFF09\uFF0C\u5B57\u6FEC\u51B2\u3002\u7405\u73A1\u90E1\u4E34\u6C82\u53BF\uFF08\u4ECA\u5C71\u4E1C\u7701\u4E34\u6C82\u5E02\u767D\u6C99\u57E0\u9547\u8BF8\u845B\u6751\uFF09\u4EBA\u3002\u7956\u7236\u4E3A\u4E09\u56FD\u9B4F\u5E7D\u5DDE\u523A\u53F2\u738B\u96C4\uFF0C\u66F9\u9B4F\u51C9\u5DDE\u523A\u53F2\u738B\u6D51\u7684\u513F\u5B50\u3002\u4E09\u56FD\u81F3\u897F\u664B\u65F6\u671F\u540D\u58EB\u3001\u5B98\u5458\uFF0C\u201C\u7AF9\u6797\u4E03\u8D24\u201D\u4E4B\u4E00\u3002<br>\u738B\u620E\u51FA\u8EAB\u7405\u73A1\u738B\u6C0F\u3002\u81EA\u5C11\u795E\u91C7\u79C0\u7F8E\uFF0C\u957F\u4E8E\u6E05\u8C08\uFF0C\u4EE5\u7CBE\u8F9F\u7684\u54C1\u8BC4\u4E0E\u8BC6\u9274\u800C\u8457\u79F0\uFF0C\u4EE5\u806A\u9896\u77E5\u540D\uFF0C\u4E3A\u7236\u8F88\u597D\u53CB\u3001\u540D\u58EB\u962E\u7C4D\u5668\u91CD\uFF0C\u540E\u4EBA\u89C6\u4E4B\u4E3A\u7384\u5B66\u540D\u58EB\u3002\u521D\u88AD\u7236\u7235\u8D1E\u9675\u4EAD\u4FAF\uFF0C\u88AB\u5927\u5C06\u519B\u53F8\u9A6C\u662D\u8F9F\u4E3A\u63BE\u5C5E\u3002\u7D2F\u5B98\u8C6B\u5DDE\u523A\u53F2\u3001\u5EFA\u5A01\u5C06\u519B\uFF0C\u53C2\u4E0E\u664B\u706D\u5434\u4E4B\u6218\u3002\u6218\u540E\u4EE5\u529F\u8FDB\u5C01\u5B89\u4E30\u53BF\u4FAF\uFF0C\u6545\u4EBA\u79F0\u201C\u738B\u5B89\u4E30\u201D\u3002\u6CBB\u7406\u8346\u5DDE\u65F6\uFF0C\u4ED6\u62C9\u62E2\u58EB\u4EBA\uFF0C\u9887\u6709\u6210\u6548\u3002\u540E\u5386\u4EFB\u4F8D\u4E2D\u3001\u5149\u7984\u52CB\u3001\u540F\u90E8\u5C1A\u4E66\u3001\u592A\u5B50\u592A\u5085\u3001\u4E2D\u4E66\u4EE4\u3001\u5C1A\u4E66\u5DE6\u4EC6\u5C04\u7B49\u804C\u3002\u5143\u5EB7\u4E03\u5E74\uFF08296\u5E74\uFF09\uFF0C\u5347\u4EFB\u53F8\u5F92\uFF0C\u4F4D\u5217\u4E09\u516C\u3002\u738B\u620E\u8BA4\u4E3A\u5929\u4E0B\u5C06\u4E71\uFF0C\u4E8E\u662F\u4E0D\u7406\u4E16\u4E8B\uFF0C\u4EE5\u5C71\u6C34\u6E38\u73A9\u4E3A\u4E50\u3002\u8D75\u738B\u53F8\u9A6C\u4F26\u53D1\u52A8\u653F\u53D8\u65F6\uFF0C\u738B\u620E\u88AB\u7275\u8FDE\u514D\u5B98\u3002\u4E4B\u540E\u88AB\u8D77\u7528\u4E3A\u5C1A\u4E66\u4EE4\uFF0C\u518D\u8FC1\u53F8\u5F92\u3002\u53F3\u5C06\u519B\u5F20\u65B9\u52AB\u6301\u664B\u60E0\u5E1D\u5165\u957F\u5B89\u540E\uFF0C\u738B\u620E\u9003\u5954\u90CF\u53BF\u3002<br>\u6C38\u5174\u4E8C\u5E74\uFF08305\u5E74\uFF09\uFF0C\u738B\u620E\u53BB\u4E16\uFF0C\u65F6\u5E74\u4E03\u5341\u4E8C\uFF0C\u8C25\u53F7\u4E3A\u201C\u5143\u201D\u3002",
  xunyuxunyou: "\u8BF7\u5206\u522B\u67E5\u770B\u300C\u8340\u5F67\u300D\u548C\u300C\u8340\u6538\u300D\u7684\u6B66\u5C06\u4ECB\u7ECD\u3002",
  linghuyu: "\u4EE4\u72D0\u611A\uFF08\uFF1F\uFF0D249\u5E74\uFF09\uFF0C\u5B57\u516C\u6CBB\uFF0C\u592A\u539F\u4EBA\u3002\u66F9\u9B4F\u65F6\u671F\u5C06\u9886\uFF0C \u539F\u540D\u6D5A\u3002\u592A\u5C09\u738B\u51CC\u7684\u5916\u7525\uFF0C\u5F18\u519C\u592A\u5B88\u4EE4\u72D0\u90B5\u4E4B\u4F84\u3002\u9EC4\u521D\u5E74\u95F4\u51FA\u4EFB\u548C\u620E\u62A4\u519B\uFF0C\u540E\u4EFB\u66F9\u723D\u5E9C\u957F\u53F2\u3001\u5156\u5DDE\u523A\u53F2\u3002\u5609\u5E73\u5E74\u95F4\uFF0C\u4E0E\u738B\u51CC\u4E00\u8D77\u5BC6\u8C0B\u5E9F\u9664\u66F9\u82B3\uFF0C\u5171\u7ACB\u695A\u738B\u66F9\u5F6A\uFF0C\u4E8B\u672A\u884C\u800C\u75C5\u5352\u3002\u5609\u5E73\u4E09\u5E74\uFF08251\u5E74\uFF09\uFF0C\u4E8B\u6CC4\uFF0C\u738B\u51CC\u670D\u6BD2\u81EA\u5C3D\uFF0C\u4E0E\u6B64\u4E8B\u76F8\u8FDE\u8005\uFF0C\u7686\u5937\u4E09\u65CF\u3002\u738B\u51CC\u53CA\u4EE4\u72D0\u611A\u88AB\u5F00\u68FA\u66B4\u5C38\u4E09\u65E5\uFF0C \u4EB2\u571F\u57CB\u4E4B\u3002",
  xukun: "\u5F90\u7428\uFF0C\u5B57\u53F7\u4E0D\u8BE6\uFF0C\u5434\u90E1\u5BCC\u6625\u53BF\uFF08\u4ECA\u6D59\u6C5F\u7701\u676D\u5DDE\u5E02\u5BCC\u9633\u533A\uFF09\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u5434\u56FD\u5F00\u56FD\u529F\u81E3\uFF0C\u6B66\u70C8\u7687\u5E1D\u5B59\u575A\u7684\u5916\u7525\uFF0C\u5434\u5927\u5E1D\u5B59\u6743\u7684\u8868\u5144\u5F1F\uFF0C\u5F90\u592B\u4EBA\u7684\u751F\u7236\u3002\u51FA\u8EAB\u5434\u90E1\u8C6A\u95E8\uFF0C\u6700\u521D\u62C5\u4EFB\u90E1\u540F\u3002\u6295\u9760\u8205\u8205\u5B59\u575A\uFF0C\u53C2\u4E0E\u5F81\u4F10\u8463\u5353\u6709\u529F\uFF0C\u62DC\u504F\u5C06\u519B\u3002\u5B59\u575A\u901D\u540E\uFF0C\u8FFD\u968F\u5B59\u7B56\uFF0C\u653B\u8BA8\u626C\u5DDE\u523A\u53F2\u5218\u7E47\uFF0C\u91C7\u53D6\u5947\u88AD\u4F5C\u6218\u65B9\u5F0F\uFF0C\u5360\u9886\u4E39\u9633\u90E1\uFF0C\u4E3A\u5B59\u7B56\u5F00\u62D3\u6C5F\u4E1C\u4E8B\u4E1A\u5960\u5B9A\u57FA\u7840\uFF0C\u9886\u4E39\u6768\u592A\u5B88\u3002\u9002\u9022\u5434\u666F\u5F52\u9644\u6C5F\u4E1C\uFF0C\u6539\u6388\u7763\u519B\u4E2D\u90CE\u5C06\u3002\u5B59\u6743\u55E3\u4F4D\u540E\uFF0C\u5E73\u5B9A\u5E90\u6C5F\u592A\u5B88\u674E\u672F\u53DB\u4E71\uFF0C\u51FB\u7834\u7696\u57CE\uFF0C\u518C\u5C01\u5E7F\u5FB7\u4FAF\uFF0C\u52A0\u53F7\u5E73\u864F\u5C06\u519B\u3002\u540E\u6765\uFF0C\u968F\u5B59\u6743\u5F81\u8BA8\u9EC4\u7956\uFF0C\u8EAB\u4E2D\u6D41\u77E2\uFF0C\u4E0D\u6CBB\u800C\u4EA1\u3002",
  sunli: "\u5B59\u793C\uFF08\uFF1F\u2014250\u5E74\uFF09\uFF0C\u5B57\u5FB7\u8FBE\uFF0C\u6DBF\u90E1\u5BB9\u57CE\u53BF\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u66F9\u9B4F\u540D\u5C06\u3002\u66F9\u64CD\u5E73\u5B9A\u5E7D\u5DDE\u540E\uFF0C\u5B59\u793C\u88AB\u5F81\u53EC\u4E3A\u53F8\u7A7A\u519B\u8C0B\u63BE\u3002\u540E\u88AB\u4EFB\u547D\u4E3A\u6CB3\u95F4\u90E1\u4E1E\uFF0C\u5347\u81F3\u8365\u9633\u90FD\u5C09\u3002\u540E\u5B59\u793C\u88AB\u8C03\u4E3A\u9C81\u56FD\u76F8\u3002\u5386\u4EFB\u5C71\u9633\u3001\u5E73\u539F\u3001\u5E73\u660C\u3001\u7405\u90AA\u90E1\u592A\u5B88\u3002\u4ECE\u5927\u53F8\u9A6C\u66F9\u4F11\u5728\u5939\u77F3\u5F81\u5434\uFF0C\u5B59\u793C\u8C0F\u5176\u4E0D\u53EF\u6DF1\u5165\u4F5C\u6218\uFF0C\u66F9\u4F11\u4E0D\u542C\u9042\u6218\u8D25\u3002\u540E\u5B59\u793C\u8C03\u4EFB\u9633\u5E73\u90E1\u592A\u5B88\u3002\u660E\u5E1D\u65F6\u5165\u4E3A\u5C1A\u4E66\uFF0C\u53D7\u9057\u8BCF\u62DC\u5927\u5C06\u519B\u957F\u53F2\uFF0C\u52A0\u6563\u9A91\u5E38\u4F8D\u3002\u66F9\u723D\u4EE4\u5B59\u793C\u51FA\u4EFB\u626C\u5DDE\u523A\u53F2\uFF0C\u52A0\u7BA1\u4F0F\u6CE2\u5C06\u519B\uFF0C\u8D50\u7235\u5173\u5185\u4FAF\u3002\u5B59\u793C\u7387\u5175\u5FA1\u4E1C\u5434\u519B\u961F\uFF0C\u594B\u4E0D\u987E\u8EAB\uFF0C\u8D3C\u4F17\u4E43\u9000\u3002\u671D\u5EF7\u8D50\u7EE2\u4E03\u767E\u5339\uFF0C\u5B59\u793C\u7686\u4EE5\u7EE2\u4ED8\u4EA1\u8005\u5BB6\uFF0C\u65E0\u4EE5\u5165\u8EAB\u3002\u540E\u5F81\u62DC\u5C11\u5E9C\uFF0C\u51FA\u4E3A\u8346\u5DDE\u523A\u53F2\uFF0C\u8FC1\u5180\u5DDE\u7267\u3002\u723D\u89C1\u793C\u594F\uFF0C\u5927\u6012\uFF0C\u52BE\u793C\u6028\u671B\uFF0C\u7ED3\u5211\u4E94\u5C81\u3002\u5728\u5BB6\u671F\u5E74\uFF0C\u4F17\u4EBA\u591A\u4EE5\u4E3A\u8A00\uFF0C\u9664\u57CE\u95E8\u6821\u5C09\u3002\u51FA\u4E3A\u5E76\u5DDE\u523A\u53F2\uFF0C\u52A0\u632F\u6B66\u5C06\u519B\uFF0C\u4F7F\u6301\u8282\uFF0C\u62A4\u5308\u5974\u4E2D\u90CE\u5C06\u3002\u723D\u8BDB\u540E\uFF0C\u5165\u4E3A\u53F8\u96B6\u6821\u5C09\u3002\u8FC1\u53F8\u7A7A\uFF0C\u5C01\u5927\u5229\u4EAD\u4FAF\uFF0C\u9091\u4E00\u767E\u6237\u3002\u5609\u5E73\u4E8C\u5E74\uFF08250\u5E74\uFF09\uFF0C\u5B59\u793C\u53BB\u4E16\uFF0C\u8C25\u53F7\u666F\u4FAF\u3002\u5176\u5B59\u5B59\u5143\u7EE7\u627F\u7235\u4F4D\u3002\u300A\u5168\u4E09\u56FD\u6587\u300B\u5F55\u6709\u5B59\u793C\u6587\u4E00\u7BC7\u300A\u6E05\u6CB3\u5E73\u539F\u4E89\u754C\u6848\u56FE\u5B9C\u5C5E\u5E73\u539F\u758F\u300B\u3002\u9648\u5BFF\u8BC4\u66F0\u201C\u5B59\u793C\u521A\u65AD\u4F09\u5389\u201D\u3002",
  xiahoumao: "\u590F\u4FAF\u6959\uFF0C\u5B57\u5B50\u6797\uFF0C\u6C9B\u56FD\u8C2F\u53BF\uFF08\u4ECA\u5B89\u5FBD\u7701\u4EB3\u5DDE\u5E02\uFF09\u4EBA\uFF0C\u66F9\u9B4F\u540D\u5C06\u590F\u4FAF\u60C7\u4E4B\u5B50\uFF0C\u4E09\u56FD\u65F6\u671F\u9B4F\u56FD\u5B98\u5458\u3001\u5C06\u9886\uFF0C\u5176\u59BB\u4E3A\u66F9\u64CD\u4E4B\u5973\u6E05\u6CB3\u516C\u4E3B\u3002\u5728\u9B4F\u56FD\u5386\u4EFB\u4F8D\u4E2D\u3001\u5C1A\u4E66\u3001\u5B89\u897F\u5C06\u519B\u3001\u9547\u4E1C\u5C06\u519B\uFF0C\u5047\u8282\uFF0C\u5C01\u5217\u4FAF\u3002\u66FE\u4E00\u5EA6\u9A7B\u5B88\u66F9\u9B4F\u90FD\u57CE\u957F\u5B89\uFF0C\u4F46\u8700\u6C49\u5317\u4F10\u540E\u5C31\u88AB\u8C03\u79BB\u3002",
  chenshi: "\u9648\u5F0F\uFF0C\u751F\u5352\u5E74\u4E0D\u8BE6\uFF0C\u4E09\u56FD\u65F6\u671F\u8700\u6C49\u5C06\u9886\u3002\u6700\u521D\u4E3A\u5218\u5907\u519B\u4E2D\u91CD\u8981\u7684\u57FA\u5C42\u6307\u6325\u5B98\uFF0C\u540E\u6210\u957F\u4E3A\u9AD8\u7EA7\u5C06\u9886\u3002\u5728\u8BF8\u845B\u4EAE\u7B2C\u4E09\u6B21\u5317\u4F10\u671F\u95F4\uFF0C\u5728\u8BF8\u845B\u4EAE\u7684\u519B\u4E8B\u6307\u6325\u4E0B\u653B\u514B\u4E86\u9B4F\u56FD\u7684\u6B66\u90FD\u3001\u9634\u5E73\u4E8C\u90E1\u3002",
  feiyao: "\u8D39\u66DC\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u53C8\u4F5C\u8D39\u7476\u3001\u8D39\u7E47\uFF0C\u4E09\u56FD\u65F6\u671F\u66F9\u9B4F\u5C06\u9886\u3002\u9B4F\u521D\uFF0C\u53C2\u4E0E\u5E73\u6CB3\u897F\u4E4B\u4E71\u3002\u660E\u5E1D\u65F6\u5B98\u4EFB\u540E\u5C06\u519B\uFF0C\u8DDF\u968F\u66F9\u771F\u3001\u53F8\u9A6C\u61FF\u591A\u6B21\u5BF9\u6297\u8700\u6C49\u3002\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\u4F5C\u201C\u8D39\u8000\u201D\uFF0C\u968F\u66F9\u771F\u548C\u8BF8\u845B\u4EAE\u7684\u7B2C\u4E8C\u6B21\u5317\u4F10\u519B\u4F5C\u6218\u3002\u6000\u7591\u59DC\u7EF4\u4F5C\u5185\u5E94\u662F\u5047\uFF0C\u81EA\u544A\u594B\u52C7\u66FF\u66F9\u771F\u51FA\u5F81\uFF0C\u7ED3\u679C\u88AB\u4E8B\u5148\u57CB\u4F0F\u7684\u59DC\u7EF4\u5305\u56F4\uFF0C\u81EA\u5C3D\u800C\u6B7B\u3002",
  wuanguo: "\u6B66\u5B89\u56FD\uFF0C\u5386\u53F2\u5C0F\u8BF4\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\u4EBA\u7269\uFF0C\u662F\u5317\u6D77\u592A\u5B88\u5B54\u878D\u7684\u90E8\u5C06\uFF0C\u5175\u5668\u4E3A\u4E00\u628A\u957F\u67C4\u94C1\u9524\uFF0C\u91CD\u4E94\u5341\u4F59\u65A4\u3002\u8BF8\u4FAF\u4F10\u8463\u65F6\uFF0C\u53CC\u65B9\u4E8E\u864E\u7262\u5173\u76F8\u5CD9\uFF0C\u5415\u5E03\u64B0\u6218\uFF0C\u4E00\u5408\u800C\u65A9\u7A46\u987A\uFF0C\u5173\u4E1C\u519B\u5927\u60CA\u3002\u5317\u6D77\u592A\u5B88\u5B54\u878D\u90E8\u5C06\u6B66\u5B89\u56FD\uFF0C\u4F7F\u94C1\u9524\u98DE\u9A6C\u800C\u51FA\uFF0C\u5415\u5E03\u6325\u621F\u62CD\u9A6C\u6765\u8FCE\uFF0C\u6218\u5230\u5341\u4F59\u5408\uFF0C\u4E00\u621F\u780D\u65AD\u5B89\u56FD\u624B\u8155\uFF0C\u5B89\u56FD\u5F03\u9524\u4E8E\u5730\u800C\u8D70\uFF0C\u516B\u8DEF\u519B\u5175\u9F50\u51FA\uFF0C\u8FD9\u624D\u6551\u4E86\u4ED6\u6027\u547D\u3002",
  hanlong: "\u97E9\u9F99\uFF0C\u6C49\u672B\u4E09\u56FD\u65F6\u671F\u523A\u5BA2\u3002\u97E9\u9F99\u4F7F\u5F97\u9B4F\u56FD\u5317\u65B9\u8FB9\u5F97\u5230\u6570\u5341\u5E74\u7684\u5B89\u5B81\uFF0C\u51CF\u5C11\u9B4F\u56FD\u7684\u519B\u653F\u538B\u529B\uFF0C\u5F97\u4EE5\u4F11\u517B\u751F\u606F\u3002\u592A\u548C\u4E8C\u5E74\uFF0C\u8C6B\u9063\u8BD1\u590F\u820D\u8BE3\u6BD4\u80FD\u5973\u5A7F\u90C1\u7B51\u97AC\u90E8\uFF0C\u820D\u4E3A\u97AC\u6240\u6740\u3002\u5176\u79CB\uFF0C\u8C6B\u5C06\u897F\u90E8\u9C9C\u5351\u84B2\u5934\u3001\u6CC4\u5F52\u6CE5\u51FA\u585E\u8BA8\u90C1\u7B51\u97AC\uFF0C\u5927\u7834\u4E4B\u3002\u8FD8\u81F3\u9A6C\u57CE\uFF0C\u6BD4\u80FD\u81EA\u5C06\u4E09\u4E07\u9A91\u56F4\u8C6B\u4E03\u65E5\u3002\u4E0A\u8C37\u592A\u5B88\u960E\u5FD7\uFF0C\u960E\u67D4\u4E4B\u5F1F\u4E5F\uFF0C\u7D20\u4E3A\u9C9C\u5351\u6240\u4FE1\u3002\u5FD7\u5F80\u89E3\u55BB\uFF0C\u5373\u89E3\u56F4\u53BB\u3002\u540E\u5E7D\u5DDE\u523A\u53F2\u738B\u96C4\u5E76\u9886\u6821\u5C09\uFF0C\u629A\u4EE5\u6069\u4FE1\u3002\u6BD4\u80FD\u6570\u6B3E\u585E\uFF0C\u8BE3\u5DDE\u5949\u8D21\u732E\u3002\u81F3\u9752\u9F99\u5143\u5E74\uFF0C\u6BD4\u80FD\u8BF1\u7EB3\u6B65\u5EA6\u6839\uFF0C\u4F7F\u53DB\u5E76\u5DDE\uFF0C\u4E0E\u7ED3\u548C\u4EB2\uFF0C\u81EA\u52D2\u4E07\u9A91\u8FCE\u5176\u7D2F\u91CD\u65BC\u9649\u5317\u3002\u5E76\u5DDE\u523A\u53F2\u6BD5\u8F68\u9063\u5C06\u519B\u82CF\u5C1A\u3001\u8463\u5F3C\u7B49\u51FB\u4E4B\uFF0C\u6BD4\u80FD\u9063\u5B50\u5C06\u9A91\u4E0E\u5C1A\u7B49\u4F1A\u6218\u65BC\u697C\u70E6\uFF0C\u4E34\u9648\u5BB3\u5C1A\u3001\u5F3C\u3002\u81F3\u4E09\u5E74\u4E2D\uFF0C\u96C4\u9063\u52C7\u58EB\u97E9\u9F99\u523A\u6740\u6BD4\u80FD\uFF0C\u66F4\u7ACB\u5176\u5F1F\u3002",
  liwan: "\u674E\u5A49\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u5B57\u6DD1\u6587\uFF0C\u91CC\u5C45\u4E0D\u8BE6\uFF0C\u8D3E\u5145\u4E4B\u59BB\uFF0C\u9B4F\u664B\u65F6\u671F\u624D\u5973\uFF0C\u7EA6\u666F\u5143\u5E74\u95F4\uFF08260\u5E74\u524D\u540E\uFF09\u5728\u4E16\u3002\u8457\u6709\u300A\u5178\u6212\u300B\u3002\u300A\u968B\u4E66\xB7\u7ECF\u7C4D\u5FD7\u300B\u8F7D\u674E\u5A49\u6709\u6587\u96C6\u4E00\u5377\uFF0C\u4ECA\u5931\u4F20\u3002",
  zhugeshang: "\u8BF8\u845B\u5C1A\uFF08244\u5E742\u6708\uFF0D263\u5E7411\u6708\uFF09\uFF0C\u7405\u740A\u9633\u90FD\uFF08\u4ECA\u5C71\u4E1C\u6C82\u5357\uFF09\u4EBA\uFF0C\u8BF8\u845B\u77BB\u957F\u5B50\uFF0C\u8BF8\u845B\u4EAE\u4E4B\u5B59\u3002\u8BF8\u845B\u5C1A\u535A\u89C8\u5175\u4E66\u4E14\u7CBE\u901A\u6B66\u827A\u3002\u708E\u5174\u5143\u5E74\uFF08\u516C\u5143263\u5E74\uFF09\uFF0C\u51FA\u4EFB\u5148\u950B\uFF0C\u6297\u62D2\u9B4F\u56FD\u5927\u5C06\u9093\u827E\uFF0C\u4E0E\u5176\u7236\u8BF8\u845B\u77BB\u540C\u6218\u6B7B\u4E8E\u7EF5\u7AF9\uFF0C\u65F6\u5E74\u5341\u4E5D\u5C81\u3002",
  kebineng: "\u8F72\u6BD4\u80FD\uFF08\uFF1F\uFF5E235\u5E74\uFF09\uFF0C\u4E3A\u4E2D\u56FD\u4E09\u56FD\u65F6\u671F\u7684\u9C9C\u5351\u9996\u9886\u4E4B\u4E00\u3002\u8F72\u6BD4\u80FD\u51FA\u8EAB\u9C9C\u5351\u652F\u90E8\uFF0C\u56E0\u4ED6\u4F5C\u6218\u52C7\u6562\uFF0C\u6267\u6CD5\u516C\u5E73\uFF0C\u4E0D\u8D2A\u8D22\u7269\uFF0C\u6240\u4EE5\u88AB\u9C9C\u5351\u6C11\u4F17\u63A8\u4E3E\u4E3A\u5927\u4EBA\u3002\u8F72\u6BD4\u80FD\u56E0\u5176\u90E8\u843D\u8FD1\u585E\uFF0C\u6240\u4EE5\u4ED6\u6293\u4F4F\u6709\u5229\u6761\u4EF6\u79EF\u6781\u5B66\u4E60\u6C49\u65CF\u5148\u8FDB\u6280\u672F\u548C\u6587\u5316\uFF0C\u4FC3\u8FDB\u4E86\u9C9C\u5351\u65CF\u7684\u8FDB\u6B65\u548C\u5317\u65B9\u7684\u6C11\u65CF\u878D\u5408\u3002\u8F72\u6BD4\u80FD\u7EDF\u7387\u4E0B\u7684\u90E8\u4F17\uFF0C\u6218\u5B88\u6709\u6CD5\uFF0C\u6218\u6597\u529B\u76F8\u5F53\u5F3A\u5927\u3002\u81EA\u66F9\u64CD\u5317\u5F81\u540E\u5411\u66F9\u6C0F\u8FDB\u8D21\u8868\u793A\u6548\u5FE0\u3002\u9B4F\u6587\u5E1D\u65F6\uFF0C\u8F72\u6BD4\u80FD\u53D7\u5C01\u9644\u4E49\u738B\u3002\u8F72\u6BD4\u80FD\u5728\u8FDB\u884C\u90E8\u843D\u7EDF\u4E00\u6218\u4E89\u65F6\uFF0C\u53D7\u9B4F\u56FD\u5E72\u6D89\uFF0C\u53D7\u6C89\u91CD\u6253\u51FB\uFF0C\u4E8E\u662F\u5BF9\u9B4F\u6000\u8D30\uFF0C\u732E\u4E66\u9B4F\u5E1D\u8868\u5FE0\uFF0C\u4EE5\u9EBB\u75F9\u9B4F\u5EAD\uFF0C\u4F7F\u4E4B\u653E\u677E\u8B66\u60D5\u3002\u6B64\u540E\uFF0C\u8F72\u6BD4\u80FD\u7684\u90E8\u4F17\u53D8\u5F97\u5F3A\u76DB\uFF0C\u63A7\u5F26\u5341\u4F59\u4E07\u9A91\uFF0C\u4E3A\u5BB3\u9B4F\u56FD\u8FB9\u5883\u3002\u6BCF\u6B21\u949E\u7565\u5F97\u8D22\u7269\uFF0C\u8F72\u6BD4\u80FD\u90FD\u516C\u5F00\u900F\u660E\u5730\u5747\u5E73\u5206\u914D\uFF0C\u6240\u4EE5\u5F97\u90E8\u4F17\u6B7B\u529B\uFF0C\u5404\u90E8\u5927\u4EBA\u90FD\u656C\u754F\u4E4B\u3002\u5B9E\u529B\u5F3A\u5927\u540E\uFF0C\u4ED6\u7EE7\u7EED\u90E8\u843D\u7EDF\u4E00\u6218\u4E89\uFF0C\u4E8E\u662F\u5A01\u884C\u8BF8\u90E8\u843D\uFF0C\u5EFA\u7ACB\u8D77\u5F3A\u5927\u7684\u9C9C\u5351\u65CF\u653F\u6743\u3002\u6DF1\u611F\u5A01\u80C1\u7684\u9B4F\u56FD\u5E7D\u5DDE\u523A\u53F2\u738B\u96C4\u6D3E\u523A\u5BA2\u97E9\u9F99\u5C06\u5176\u523A\u6740\uFF0C\u5176\u653F\u6743\u7ACB\u523B\u5D29\u6E83\uFF0C\u9C9C\u5351\u6C11\u65CF\u518D\u6B21\u9677\u5165\u6DF7\u6218\u3002",
  lukai: "\u9646\u51EF\uFF08198\uFF0D269\u5E74\uFF09\uFF0C\u5B57\u656C\u98CE\uFF0C\u5434\u90E1\u5434\u53BF\uFF08\u4ECA\u6C5F\u82CF\u7701\u82CF\u5DDE\u5E02\uFF09\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u5434\u56FD\u91CD\u81E3\uFF0C\u4E1E\u76F8\u9646\u900A\u7684\u65CF\u4F84\uFF0C\u5927\u53F8\u9A6C\u9646\u6297\u7684\u65CF\u5144\u3002\u9EC4\u6B66\u5E74\u95F4\uFF0C\u4E3E\u5B5D\u5EC9\u51FA\u8EAB\uFF0C\u66FE\u4EFB\u6C38\u5174\u53BF\u957F\u3001\u8BF8\u66A8\u53BF\u957F\uFF0C\u9887\u6709\u6CBB\u7EE9\u3002\u62DC\u5EFA\u6B66\u90FD\u5C09\u3001\u510B\u8033\u592A\u5B88\uFF0C\u4E0E\u8042\u53CB\u7387\u519B\u8BA8\u4F10\u6731\u5D16\u548C\u510B\u8033\uFF0C\u8FC1\u5EFA\u6B66\u6821\u5C09\u3002\u4E94\u51E4\u4E8C\u5E74\uFF08255\u5E74\uFF09\uFF0C\u8BA8\u65A9\u96F6\u9675\u5C71\u8D3C\u9648\u6BD6\uFF0C\u62DC\u504F\u5C06\u519B\u3001\u5DF4\u4E18\u7763\uFF0C\u518C\u5C01\u90FD\u4E61\u4FAF\u3002\u8FC1\u6B66\u660C\u53F3\u90E8\u7763\uFF0C\u968F\u519B\u8FDB\u5165\u5BFF\u6625\u3002\u540E\u62DC\u8361\u9B4F\u5C06\u519B\uFF0C\u52A0\u53F7\u7EE5\u8FDC\u5C06\u519B\u3002\u5434\u666F\u5E1D\u5B59\u4F11\u7EE7\u4F4D\uFF0C\u62DC\u5F81\u5317\u5C06\u519B\u3001\u5047\u8282\u3001\u9886\u8C6B\u5DDE\u7267\u3002\u5B59\u7693\u5373\u4F4D\uFF0C\u8FC1\u4EFB\u9547\u897F\u5927\u5C06\u519B\uFF0C\u90FD\u7763\u5DF4\u4E18\uFF0C\u53C8\u9886\u8346\u5DDE\u7267\uFF0C\u8FDB\u5C01\u5609\u5174\u4FAF\u3002\u5B9D\u9F0E\u5143\u5E74\uFF08266\u5E74\uFF09\uFF0C\u8FC1\u5DE6\u4E1E\u76F8\u3002\u4EE5\u6B63\u76F4\u53CA\u5C61\u6B21\u529D\u8C0F\u5B59\u7693\u800C\u95FB\u540D\u3002\u5EFA\u8861\u5143\u5E74\uFF08269\u5E74\uFF09\uFF0C\u53BB\u4E16\uFF0C\u65F6\u5E74\u4E03\u5341\u4E8C\u3002",
  yj_hanbing: "\u8F7B\u6325\u5BD2\u5149\u51B7\uFF0C\u8E3D\u95FB\u53F6\u843D\u58F0\u3002",
  yj_tengjia: "\u7A7F\u5728\u8EAB\u4E0A\uFF0C\u6E21\u6C5F\u4E0D\u6C89\uFF0C\u7ECF\u6C34\u4E0D\u6E7F\uFF0C\u5200\u7BAD\u7686\u4E0D\u80FD\u5165\u3002"
};
const characterFilters = {};
const characterTitles = {
  yj_wanglang: "\u8D1F\u56FA\u4E0D\u670D",
  //yj_puyuan: "",
  //yao_yuanshu: "",
  yj_fazheng: "\u5F39\u94D7\u5F85\u8BD5",
  //yj_hanbing: "",
  //yj_tengjia: "",
  yj_zhanghe: "\u5B81\u56FD\u4E2D\u90CE\u5C06",
  yj_zhangliao: "\u8E48\u950B\u996E\u8840",
  yj_xuhuang: "\u6C89\u8BE6\u6027\u4E25",
  yj_ganning: "\u94C3\u9707\u6CA1\u7FBD",
  kebineng: "\u701A\u6D77\u9CB8\u6CE2",
  zhugeshang: "\u5C1A\u8282\u6B89\u4E49",
  liwan: "\u9050\u96C1\u5F52\u8FE9",
  yj_sufei: "\u4E49\u8350\u6069\u8FD8",
  yj_qiaozhou: "\u8C36\u661F\u6C89\u795A",
  lukai: "\u9752\u8F9E\u5BB0\u8F85",
  yj_zhoubuyi: "\u7A1A\u96C0\u6E05\u58F0",
  yj_weiyan: "\u9A9C\u52C7\u5B64\u6218",
  yj_huangzhong: "\u5F3A\u631A\u70C8\u5F13",
  hanlong: "\u51AF\u6CB3\u6613\u6C34",
  wuanguo: "\u864E\u53E3\u6298\u8155",
  sunli: "\u767E\u70BC\u516C\u624D",
  xiahoumao: "\u675F\u7532\u4E4B\u9E1F",
  chenshi: "\u88E8\u5C06\u53EF\u671F",
  feiyao: "\u540E\u5C06\u519B",
  linghuyu: "\u540D\u611A\u6027\u6D5A",
  yj_simafu: "\u4EC1\u5B5D\u5FE0\u5FB7",
  yj_xuangongzhu: "\u9AD8\u9675\u7FE9\u8776",
  xukun: "\u5E73\u864F\u51FB\u9006",
  xunyuxunyou: "\u8C0B\u5B9A\u5929\u4E0B",
  yj_sb_guojia: "\u7FFC\u8C0B\u5947\u4F50",
  mp_liuling: "\u9189\u4FAF",
  mp_wangrong: "\u95F4\u7AF9\u89C5\u5E7D",
  //暂且未拥有正式称号,本称号取自武将制图作品
  yj_majun: "\u540D\u5DE7\u5929\u4E0B",
  mp_xiangxiu: "\u51FA\u5C18\u7AA5\u51A5",
  //暂且未拥有正式称号,本称号取自武将制图作品
  new_yj_dongzhuo: "\u7834\u7F8C\u5B89\u8FB9",
  fj_peixiu: "\u7384\u9759\u5B88\u771F",
  wufu: "\u5FE0\u8679\u8D2F\u65E5",
  yj_zhanghuan: "\u6B63\u8EAB\u6D01\u5DF1",
  yj_zhangyan: "\u9ED1\u5C71\u98DE\u71D5",
  v_sunce: "\u52C7\u51A0\u4E09\u6C5F\u52BF",
  yj_x_xunxu: "\u535A\u5F8B\u660E\u8BC6"
};
const dynamicTranslates = {
  lkbushi(player) {
    var list = lib.skill.lkbushi.getBushi(player).map((i) => get.translation(i));
    return "\u2460\u4F60\u4F7F\u7528" + list[0] + "\u724C\u65E0\u6B21\u6570\u9650\u5236\u3002\u2461\u5F53\u4F60\u4F7F\u7528\u6216\u6253\u51FA" + list[1] + "\u724C\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002\u2462\u5F53\u4F60\u6210\u4E3A" + list[2] + "\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u4EE4\u6B64\u724C\u5BF9\u4F60\u65E0\u6548\u3002\u2463\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u4ECE\u724C\u5806\u83B7\u5F97\u4E00\u5F20" + list[3] + "\u724C\u3002\u2464\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u8C03\u6574\u6B64\u6280\u80FD\u4E2D\u56DB\u79CD\u82B1\u8272\u7684\u5BF9\u5E94\u987A\u5E8F\u3002";
  },
  diezhang(player) {
    const bool = player.storage.diezhang;
    let cnNum = get.cnNumber(player.storage.duanwan ? 2 : 1);
    let yang = "\u5F53\u4F60\u4F7F\u7528\u724C\u88AB\u5176\u4ED6\u89D2\u8272\u62B5\u6D88\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528" + cnNum + "\u5F20\u3010\u6740\u3011", yin = "\u5F53\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u88AB\u4F60\u62B5\u6D88\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478" + cnNum + "\u5F20\u724C\uFF0C\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011";
    if (bool) {
      if (player.storage.duanwan) {
        yang = `<span style="text-decoration: line-through; ">${yang}</span>`;
      }
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      if (player.storage.duanwan) {
        yin = `<span style="text-decoration: line-through; ">${yin}</span>`;
      }
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = player.storage.duanwan ? "" : "\u2460\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\u3002\u2461", end = "\u3002";
    start += "\u8F6C\u6362\u6280\u3002" + (player.storage.duanwan ? "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C" : "");
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  spshidi(player) {
    const bool = player.countMark("spshidi") % 2 != 0;
    let yang = "\u2461\u82E5\u4F60\u7684\u201C\u262F\u201D\u6570\u4E3A\u5076\u6570\uFF0C\u5219\u4F60\u81F3\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB-1\uFF0C\u4E14\u4F60\u4F7F\u7528\u7684\u9ED1\u8272\u3010\u6740\u3011\u4E0D\u53EF\u88AB\u54CD\u5E94", yin = "\u2462\u82E5\u4F60\u7684\u201C\u262F\u201D\u6570\u4E3A\u5947\u6570\uFF0C\u5219\u5176\u4ED6\u89D2\u8272\u81F3\u4F60\u7684\u8DDD\u79BB+1\uFF0C\u4E14\u4F60\u4E0D\u53EF\u54CD\u5E94\u7EA2\u8272\u3010\u6740\u3011";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u2460\u51C6\u5907\u9636\u6BB5/\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u53D1\u52A8\u6B64\u5206\u652F\u7684\u7D2F\u8BA1\u6B21\u6570\u4E3A\u5947\u6570/\u5076\u6570\uFF0C\u5219\u4F60\u83B7\u5F97\u4E00\u4E2A\u201C\u262F\u201D\u3002", end = "\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  xianmou(player) {
    const bool = player.storage.xianmou;
    let yang = "\u89C2\u770B\u724C\u5806\u9876\u4E94\u5F20\u724C\u5E76\u83B7\u5F97\u81F3\u591AX\u5F20\u724C\uFF0C\u82E5\u672A\u83B7\u5F97X\u5F20\u724C\u5219\u83B7\u5F97\u3016\u9057\u8BA1\u3017\u76F4\u5230\u518D\u53D1\u52A8\u6B64\u9879", yin = "\u89C2\u770B\u4E00\u540D\u89D2\u8272\u624B\u724C\u5E76\u5F03\u7F6E\u5176\u4E2D\u81F3\u591AX\u5F20\u724C\uFF0C\u82E5\u5F03\u7F6EX\u5F20\u724C\u5219\u4F60\u8FDB\u884C\u4E00\u6B21\u3010\u95EA\u7535\u3011\u5224\u5B9A";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\uFF0C\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u8F6C\u6362\u6B64\u6280\u80FD\u72B6\u6001\uFF1B\u2461\u4F60\u5931\u53BB\u8FC7\u724C\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\uFF1A", end = "\uFF08X\u4E3A\u4F60\u672C\u56DE\u5408\u5931\u53BB\u724C\u6570\uFF09\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  }
};
const perfectPairs = {};
const voices = {
  "#fuyu1": "\u543E\u4E3A\u6C49\u540F\uFF0C\u5F53\u4FDD\u57CE\u5B89\u6C11\uFF0C\u5C82\u53EF\u907F\u4E4B",
  "#fuyu2": "\u543E\u4E0A\u80FD\u9A70\u6208\u3001\u4E0B\u53EF\u8D70\u9A6C\uFF0C\u4F55\u8A00\u529B\u4E0D\u80FD\u62D2\uFF1F",
  "#fuyu3": "\u543E\u7B49\u6709\u5730\u52BF\u4E4B\u529B\uFF0C\u91CF\u5B59\u7B56\u653B\u4E4B\u4E0D\u5F97\u3002",
  "#fuyu4": "\u6B64\u4E43\u671D\u5EF7\u7586\u571F\uFF0C\u543E\u5FC5\u4EE5\u6B7B\u5B88\u4E4B\u3002",
  "#zhanshi1": "\u4ECA\u89C2\u5176\u5175\u5BE1\uFF0C\u543E\u7B49\u672A\u5FC5\u65E0\u80DC\u6218\u4E4B\u673A\u3002",
  "#zhanshi2": "\u543E\u7B49\u53EA\u9700\u57CE\u95E8\u4E0D\u5931\uFF0C\u4FBF\u6709\u56DE\u8F6C\u4E4B\u529B\u3002",
  "#zhanshi3": "\u5982\u4ECA\u4F18\u52BF\u5C1A\u5B58\uFF0C\u543E\u7B49\u8FD8\u9700\u6B7B\u5B88\u3002",
  "#zhanshi4": "\u5F85\u5B59\u7B56\u7CAE\u8349\u6709\u7F3A\uFF0C\u5176\u519B\u5FC5\u9000\u3002",
  "#yj_wanglang:die": "\u6717\u4E0D\u80FD\u6B7B\u8282\uFF0C\u6127\u5BF9\u6C49\u5BA4\u82F1\u70C8\uFF01",
  "#diyin1": "\u4E94\u58F0\u5341\u4E8C\u5F8B\uFF0C\u4E00\u7BA1\u7EB3\u4E7E\u5764\u3002",
  "#diyin2": "\u6606\u5C71\u91C7\u84DD\u7389\uFF0C\u88C2\u77F3\u7A7F\u4E91\uFF0C\u4E0D\u82E5\u6B64\u95F4\u7B1B\u54CD\u3002",
  "#boqia1": "\u592B\u91D1\u77F3\u4E1D\u7AF9\u4E4B\u97F3\uFF0C\u53D1\u81EA\u5668\u800C\u901A\u4E8E\u5929\u3002",
  "#boqia2": "\u5929\u4E0B\u4E4B\u7406\uFF0C\u867D\u4E07\u53D8\u800C\u5352\u5F52\u4E4E\u4E2D\u3002",
  "#yj_x_xunxu:die": "\u593A\u6211\u51E4\u7687\u6C60\uFF0C\u8BF8\u541B\u8D3A\u6211\u90AA\uFF01",
  "#bingling1": "\u8EAB\u5982\u51B0\u4E0A\u96EA\uFF0C\u5251\u5982\u96EA\u4E0A\u971C\u3002",
  "#bingling2": "\u4E00\u70B9\u971C\u75D5\uFF0C\u4E07\u91CC\u5BD2\u751F\u3002",
  "#yj_hanbing:die": "\u5C71\u4E2D\u65E0\u7532\u5B50\uFF0C\u5BD2\u5C3D\u4E0D\u77E5\u5E74\u3002",
  "#tenggu1": "\u597D\u4E2A\u65E0\u793C\u86EE\u5C06\uFF0C\u9669\u4E9B\u7ED9\u6211\u85E4\u7532\u8E39\u5F00\u7EBF\uFF01",
  "#tenggu2": "\u6211\u6CA1\u6709\u809A\u5B50\uFF0C\u8FD9\u662F\u80C3\u888B\u3002",
  "#dunyong1": "\u591A\u4E86\u4E0D\u8BF4\u3001\u5C11\u4E86\u4E0D\u5520\uFF0C\u5F00\u9020\uFF01",
  "#dunyong2": "\u4F60\u4E0D\u61C2\u6253\u4EBA\u8FD9\u4E00\u5757\uFF0C\u8981\u4EE5\u5FB7\u670D\u4EBA\u3002",
  "#yj_tengjia:die": "\u6162\uFF01\u6211\u5F53\u4F55\u8F9E\uFF1F",
  "#dczhifeng1": "\u5343\u91CC\u6C5F\u4E1C\u5730\uFF0C\u8C01\u6562\u72EC\u69CA\u76F8\u5411\uFF01",
  "#dczhifeng2": "\u996E\u6C5F\u4E3A\u917F\uFF0C\u770B\u6211\u9189\u6311\u5C71\u6CB3\uFF01",
  "#dcweijing1": "\u65E2\u79F0\u5434\u81E3\uFF0C\u65B9\u53EF\u514D\u6B7B\uFF01",
  "#dcweijing2": "\u5929\u65E0\u4E8C\u65E5\uFF0C\u864E\u72AC\u5B89\u80FD\u5E76\u5217\uFF01",
  "#v_sunce:die": "\u6068\uFF0C\u4E0D\u89C1\u4E5D\u9F0E\uFF0C\u5C3D\u523B\u5434\u7EB9\u3002",
  "#youtan1": "\u6EE1\u8179\u97EC\u7565\uFF0C\u8BF4\u4E0E\u8C01\u95FB\uFF1F",
  "#youtan2": "\u660E\u73E0\u6697\u6295\uFF0C\u4E43\u81F3\u4E8E\u6B64\u3002",
  "#youtan3": "\u5509\uFF0C\u7A7A\u6709\u7ECF\u7EAC\u4E4B\u624D\uFF0C\u5374\u65E0\u65BD\u5C55\u4E4B\u5730\u3002",
  "#youtan4": "\u975E\u543E\u624D\u667A\u4E0D\u8DB3\uFF0C\u5B9E\u4E43\u65F6\u8FD0\u4E0D\u6D4E\u3002",
  "#ciren1": "\u4E3A\u4F7F\u987B\u6709\u8FA9\u624D\uFF0C\u6B63\u5B9E\u975E\u826F\u9009\u3002",
  "#ciren2": "\u613F\u4E3A\u76CA\u5DDE\u5B88\u4E8E\u5185\uFF0C\u4E0D\u6B32\u8FA9\u4E8E\u5916\u3002",
  "#zhancai1": "\u51E4\u975E\u68A7\u4E0D\u6816\uFF0C\u58EB\u975E\u4E3B\u4E0D\u4F9D\u3002",
  "#zhancai2": "\u5218\u748B\u6697\u5F31\uFF0C\u58EB\u6C11\u4E0D\u9644\uFF0C\u6B64\u5C06\u519B\u4E4B\u673A\u4E5F\u3002",
  "#yj_fazheng:die": "\u5C06\u519B\u4ECA\u82E5\u4E0D\u53D6\uFF0C\u5FC5\u4E3A\u4ED6\u4EBA\u6240\u56FE\u3002",
  "#dcqiaolve1": "\u5180\u5DDE\u5343\u91CC\u818F\u8174\uFF0C\u5C3D\u662F\u6211\u9ED1\u5C71\u98DF\u9091\uFF01",
  "#dcqiaolve2": "\u5C0F\u7684\u4EEC\uFF0C\u653E\u5F00\u624B\u811A\uFF0C\u62A2\u4ED6\u4E2A\u4E00\u5E72\u4E8C\u51C0\uFF01",
  "#dchanjie1": "\u67D0\u5BB6\u8BA9\u6C5D\u4E09\u66F4\u6B7B\uFF0C\u8C01\u6562\u7559\u547D\u5230\u4E94\u66F4\uFF01",
  "#dchanjie2": "\u98DE\u71D5\u558B\u8840\u65E0\u6570\uFF0C\u4ECA\u65E5\u4FBF\u518D\u996E\u51E0\u6761\u4EA1\u9B42\uFF01",
  "#yj_zhangyan:die": "\u8981\u6740\u4FBF\u6740\uFF0C\u4F11\u8981\u9976\u820C\uFF01",
  "#dczhonge1": "\u6BBF\u965B\u7FA4\u81E3\u6570\u4E07\uFF0C\u5C82\u65E0\u8BDB\u8D3C\u4E4B\u4EBA\uFF01",
  "#dczhonge2": "\u6C49\u6709\u5FE0\uFF0C\u5929\u4E0D\u7EDD\uFF01",
  "#dcjuekai1": "\u543E\u5F53\u4E0E\u8D3C\u540C\u6B7B\u6B64\u5200\u4E0B\uFF01",
  "#dcjuekai2": "\u543E\u8A93\u4E0D\u4E0E\u8D3C\u540C\u7ACB\u4E8E\u7687\u5929\u540E\u571F\uFF01",
  "#wufu:die": "\u4EBA\u7EC8\u6B7B\uFF0C\u6740\u8D3C\u800C\u4EA1\uFF0C\u53EF\u4E4E\uFF01",
  "#dcyiju1": "\u516C\u6B32\u4EE5\u5B50\u4E4B\u8150\u9F20\u800C\u9972\u6211\u90AA\uFF1F",
  "#dcyiju2": "\u7EE2\u5E1B\u67D3\u4E86\u8102\u8840\uFF0C\u6050\u6C61\u4E86\u6E05\u767D\u3002",
  "#dcshuguo1": "\u5927\u4E08\u592B\u5904\u4E16\uFF0C\u5F53\u4E3A\u56FD\u5BB6\u7ACB\u529F\u8FB9\u5883\u3002",
  "#dcshuguo2": "\u4F46\u6559\u4E00\u606F\u5C1A\u5B58\uFF0C\u5FC5\u6A2A\u957F\u69CA\u4E8E\u9634\u5C71\uFF01",
  "#yj_zhanghuan:die": "\u901A\u585E\u547D\u4E5F\uFF0C\u59CB\u7EC8\u5E38\u4E5F\u3002",
  "#gongqiao1": "\u6000\u517C\u7231\u4E4B\u5FC3\uFF0C\u7422\u4E16\u95F4\u767E\u5668\u3002",
  "#gongqiao2": "\u673A\u5DE7\u7528\u5C3D\uFF0C\u65B9\u5316\u8150\u673D\u4E3A\u795E\u5947\uFF01",
  "#jingyi1": "\u7CBE\u76CA\u6C42\u7CBE\uFF0C\u5DE5\u5982\u9053\uFF0C\u9014\u65E0\u7A77\u3002",
  "#jingyi2": "\u6728\u53EF\u4F10\uFF0C\u77F3\u53EF\u7834\uFF0C\u6280\u4E0D\u53EF\u5931\u3002",
  "#yj_majun:die": "\u9F99\u9AA8\u574D\u591C\u964C\uFF0C\u6C34\u5C3D\u767E\u620F\u67AF\u3002",
  "#yjqimei1": "\u6B64\u751F\u613F\u4F5C\u6BD4\u7FFC\u9E1F\uFF0C\u53CC\u5BBF\u53CC\u98DE\u4E0D\u5206\u79BB\u3002",
  "#yjqimei2": "\u4E0E\u541B\u5171\u5EA6\u6668\u660F\uFF0C\u6B64\u751F\u4E4B\u6240\u613F\u3002",
  "#yjzhuiji1": "\u6B64\u751F\u4E0E\u541B\u76F8\u9047\uFF0C\u8DB3\u4EE5\u542B\u7B11\u4E5D\u6CC9\u3002",
  "#yjzhuiji2": "\u592B\u541B\u73CD\u91CD\uFF0C\u4E07\u671B\u4FDD\u91CD\u8EAB\u4F53\u3002",
  "#yj_xuangongzhu:die": "\u592B\u541B\uFF0C\u59BE\u8EAB\u5148\u884C\u4E00\u6B65\u3002",
  "#beiyu1": "\u5907\u9884\u4E0D\u865E\uFF0C\u5584\u4E4B\u5927\u8005\u4E5F\u3002",
  "#beiyu2": "\u5B9C\u9009\u6B65\u9A91\u4E8C\u4E07\uFF0C\u4E3A\u8BA8\u8D3C\u4E4B\u5907\u3002",
  "#duchi1": "\u4ECA\u7763\u4F17\u5C06\u4E34\u6218\uFF0C\u5F53\u4F7F\u654C\u5165\u5BC7\u65E0\u529F\u3002",
  "#duchi2": "\u5434\u519B\u8FDC\u9053\u800C\u6765\uFF0C\u5F7C\u75B2\u519B\u4E5F\u3002",
  "#yj_simafu:die": "\u81E3\u6B7B\u4E4B\u65E5\uFF0C\u56FA\u5927\u9B4F\u4E4B\u7EAF\u81E3\u4E5F\u3002",
  "#xiongjin1": "\u5C06\u8005\u5F53\u6709\u52C7\u6709\u8C0B\uFF0C\u5C61\u6218\u5C61\u80DC\u3002",
  "#xiongjin2": "\u9006\u8D3C\u9020\u4E71\uFF0C\u6B64\u543E\u7B49\u5EFA\u529F\u4E4B\u65F6\u3002",
  "#zhenbian1": "\u6709\u543E\u5728\u6B64\uFF0C\u80E1\u4EBA\u4F55\u8651\u3002",
  "#zhenbian2": "\u67D0\u529F\u751A\u5927\uFF0C\u5F53\u6709\u6B64\u8D4F\u3002",
  "#baoxi1": "\u54C8\u54C8\u54C8\u54C8\uFF0C\u6211\u8981\u770B\u5230\u904D\u5730\u8840\u6D77\u3002",
  "#baoxi2": "\u5927\u597D\u7684\u519B\u529F\uFF0C\u5C82\u80FD\u653E\u8FC7\u3002",
  "#new_yj_dongzhuo:die": "\u672C\u6B32\u5750\u89C2\u65F6\u53D8\uFF0C\u5948\u4F55\u5929\u4E0D\u9042\u6211\u554A\u3002",
  "#mpmiaoxi1": "\u7269\u5404\u81EA\u9020\u800C\u65E0\u6240\u5F85\u7109\uFF0C\u6B64\u5929\u5730\u4E4B\u6B63\u4E5F\u3002",
  "#mpmiaoxi2": "\u5929\u6027\u6240\u53D7\uFF0C\u5404\u6709\u672C\u5206\uFF0C\u4E0D\u53EF\u9003\uFF0C\u4EA6\u4E0D\u53EF\u52A0\u3002",
  "#mpsijiu1": "\u60BC\u5D47\u751F\u4E4B\u6C38\u8F9E\u516E\uFF0C\u987E\u65E5\u5F71\u800C\u5F39\u7434\u3002",
  "#mpsijiu2": "\u6258\u8FD0\u9047\u4E8E\u9886\u4F1A\u516E\uFF0C\u5BC4\u4F59\u547D\u4E8E\u5BF8\u9634\u3002",
  "#mp_xiangxiu:die": "\u65E0\u4E3A\u6C11\u81EA\u5316\uFF0C\u4E27\u6211\u4E0E\u7269\u9F50\u3002",
  "#fjzhitu1": "\u8FA8\u5E7F\u8F6E\u4E4B\u5EA6\uFF0C\u6B63\u5F7C\u6B64\u4E4B\u4F53\uFF0C\u8FDC\u8FD1\u65E0\u6240\u9690\u5176\u5F62\u3002",
  "#fjzhitu2": "\u5730\u6709\u516D\u5408\uFF0C\u56FE\u6709\u516D\u4F53\uFF0C\u53EF\u6821\u5176\u7ECF\u7EAC\u3002",
  "#dcfujue1": "\u300A\u5468\u793C\u300B\u6709\u8A00\uFF0C\u7235\u5206\u516C\u3001\u4FAF\u3001\u4F2F\u3001\u5B50\u3001\u7537\u3002",
  "#dcfujue2": "\u590D\u4E94\u7B49\u4E4B\u7235\uFF0C\u660E\u5C0A\u5351\u4E4B\u5E8F\u3002",
  "#fj_peixiu:die": "\u8FD9\u9152\uFF0C\u662F\u51B7\u7684\u3002",
  "#xvzhi1": "\u9E7F\u590D\u73B0\u4E8E\u91CE\uFF0C\u5B70\u4E0D\u53EF\u5C04\u4E4E\uFF1F",
  "#xvzhi2": "\u5929\u4E0B\u4E4B\u58EB\u5408\u7EB5\uFF0C\u6B32\u590D\u653B\u4E8E\u79E6\u3002",
  "#linghuyu:die": "\u54B3\u54B3\u2026\u2026\u6211\u6B32\u8C0B\u5927\u4E8B\uFF0C\u5948\u4F55\u547D\u4E0D\u7531\u5DF1\u3002",
  "#xianmou1": "\u7EF8\u7F2A\u4E8E\u672A\u96E8\uFF0C\u624B\u63E1\u80DC\u673A\uFF0C\u96E8\u843D\u4F55\u59A8\u9AD8\u6B4C\uFF1F",
  "#xianmou2": "\u6B64\u5E06\u6D4E\u6CA7\u6D77\uFF0C\u5F7C\u5CB8\u65E5\u8FB9\uFF0C\u4EFB\u4ED6\u98CE\u96E8\u98D8\u6447\u3002",
  "#xianmou_yj_sb_guojia_shadow1": "\u5609\u4E0D\u53D7\u6B64\u52AB\uFF0C\u5B89\u80FD\u4EE5\u51E1\u4EBA\u4E4B\u8EAF\u7AA5\u5F97\u5929\u673A\uFF1F",
  "#xianmou_yj_sb_guojia_shadow2": "\u4E5D\u5DDE\u4E3A\u89DE\uFF0C\u98CE\u96E8\u4E3A\u917F\uFF0C\u8C01\u4E0E\u6211\u5171\u996E\u6B64\u676F\uFF1F",
  "#lunshi1": "\u66F9\u516C\u6D4E\u5929\u4E0B\u5927\u96BE\uFF0C\u5FC5\u5B9A\u9738\u738B\u4E4B\u4E1A\u3002",
  "#lunshi2": "\u667A\u8005\u5BA1\u4E8E\u826F\u4E3B\uFF0C\u8881\u516C\u672A\u77E5\u7528\u4EBA\u4E4B\u673A\u3002",
  "#lunshi_yj_sb_guojia_shadow1": "\u516C\u6709\u6B64\u5341\u80DC\uFF0C\u8D25\u7ECD\u975E\u96BE\u4E8B\u5C14\u3002",
  "#lunshi_yj_sb_guojia_shadow2": "\u5609\u7A83\u6599\u4E4B\uFF0C\u7ECD\u6709\u5341\u8D25\uFF0C\u516C\u6709\u5341\u80DC\u3002",
  "#yj_sb_guojia:die": "\u751F\u5982\u590F\u82B1\uFF0C\u6B7B\u4EA6\u4F55\u61BE\uFF1F",
  "#yj_sb_guojia_shadow:die": "\u6C5F\u6E56\u8DEF\u8FDC\uFF0C\u8BF8\u541B\uFF0C\u67D0\u5148\u884C\u4E00\u6B65\u3002",
  "#zhenfeng1": "\u6CB3\u897F\u8BF8\u8D3C\u4F5C\u4E71\uFF0C\u543E\u5F53\u9A71\u4E07\u91CC\u4E4B\u8FDC\u3002",
  "#zhenfeng2": "\u53EF\u6298\u8BF8\u845B\u4E4B\u950B\u800C\u5FA1\u8005\uFF0C\u72EC\u6211\u5176\u8C01\u3002",
  "#feiyao:die": "\u59DC\u7EF4\uFF0C\u4F60\u679C\u7136\u662F\u8700\u519B\u5185\u5E94\uFF01",
  // 击、逆、泰、每，懂？
  "#fazhu1": "\u51FB\u98CE\u96E8\u4E8E\u5171\u6D4E\uFF0C\u9006\u6D41\u4EA6\u6EAF\u5343\u5E06\u3002",
  "#fazhu2": "\u6CF0\u5C71\u8F7B\u4E8E\u5927\u4E49\uFF0C\u6BCF\u601D\u5FD7\u58EB\u3001\u4F55\u60E7\u4E34\u6E0A\u3002",
  "#fazhu3": "\u5927\u6C5F\u6F6E\u8D77\uFF0C\u4F10\u82C7\u6210\u821F\uFF0C\u8F7D\u6C5F\u5357\u6625\u98CE\u3002",
  "#xukun:die": "\u4F55\u5904\u5C04\u6765\u7684\u6D41\u77E2\uFF1F",
  "#kangli1": "\u5730\u754C\u7EB7\u4E89\u768B\u9676\u96BE\u65AD\uFF0C\u7136\u56FE\u85CF\u5929\u5E9C\uFF0C\u5750\u4E0A\u53EF\u660E\u3002",
  "#kangli2": "\u6B63\u81F3\u6B49\u5C81\uFF0C\u96BE\u5F81\u767E\u59D3\u4E8E\u5F79\uFF0C\u671B\u965B\u4E0B\u660E\u9274\u3002",
  "#sunli:die": "\u56FD\u65E0\u77E9\u4E0D\u7ACB\uFF0C\u4F55\u8C13\u4E4B\u65B9\u5706\uFF1F",
  "#tongwei1": "\u4ECA\u7EDF\u864E\u8D32\u5341\u4E07\uFF0C\u5FC5\u56F0\u91D1\u9F99\u4E8E\u65AF\u3002",
  "#tongwei2": "\u6614\u5E74\u5C06\u519B\u4E03\u51FA\u957F\u5742\uFF0C\u4ECA\u5C1A\u80FD\u996D\u5426\uFF1F",
  "#cuguo1": "\u672C\u6B32\u5F00\u7586\u62D3\u571F\uFF0C\u5948\u4F55\u4E27\u5E08\u8FB1\u56FD\u3002",
  "#cuguo2": "\u5343\u91CC\u9526\u7EE3\u4E4B\u5730\uFF0C\u7686\u4EA1\u9006\u8D3C\u4E4B\u624B\u3002",
  "#xiahoumao:die": "\u5FD7\u5927\u624D\u758F\uFF0C\u4EE5\u81F4\u4ECA\u65E5\u4E4B\u7978\u3002",
  "#qingbei1": "\u5F85\u8FFD\u4E0A\u90A3\u53F8\u9A6C\u61FF\uFF0C\u5B9A\u6559\u4ED6\u6CA1\u597D\u679C\u5B50\u5403\uFF01",
  "#qingbei2": "\u8EAB\u82E5\u4E0D\u5468\uFF0C\u543E\u4E00\u4EBA\u53EF\u4F5C\u64CE\u5317\u4E4B\u67F1\u3002",
  "#chenshi:die": "\u4E1E\u76F8\u3001\u4E1E\u76F8\uFF01\u662F\u9B4F\u5EF6\u6307\u4F7F\u6211\u7684\uFF01",
  "#diezhang1": "\u67D0\u5BB6\u8FD9\u5927\u9524\uFF0C\u821E\u8D77\u6765\u90A3\u53EB\u4E00\u4E2A\u4E07\u592B\u83AB\u654C\u3002",
  "#diezhang2": "\u8D3C\u5415\u5E03\u4F55\u5728\uFF1F\u67D0\u5BB6\u6765\u53D6\u6C5D\u6027\u547D\u4E86\uFF01",
  "#duanwan1": "\u597D\u4F60\u4E2A\u5415\u5949\u5148\uFF0C\u7ADF\u6562\u5378\u6211\u8180\u5B50\uFF01",
  "#duanwan2": "\u6C5D\u8FD9\u5339\u592B\uFF0C\u4E3A\u4F55\u5F80\u624B\u8155\u4E0A\u62DB\u547C\uFF1F",
  "#wuanguo:die": "\u5415\u5949\u5148\uFF0C\u4F60\u7ED9\u67D0\u5BB6\u7B49\u7740\uFF01",
  "#duwang1": "\u6B64\u53BB\uFF0C\u6B32\u8BDB\u654C\u83BD\u3001\u6740\u5355\u4E8E\u3002",
  "#duwang2": "\u98CE\u8427\u8427\u516E\u6613\u6C34\u5BD2\uFF0C\u58EE\u58EB\u4E00\u53BB\u516E\u4E0D\u590D\u8FD8\uFF01",
  "#cibei1": "\u5339\u592B\u4E00\u6012\uFF0C\u6D41\u8840\u4E8C\u4EBA\uFF0C\u5929\u4E0B\u7F1F\u7D20\u3002",
  "#cibei2": "\u6211\u6B32\u6548\u4E13\u8BF8\u3001\u8042\u653F\u4E4B\u65E7\u4E8B\uFF0C\u9010\u5929\u72FC\u4E8E\u897F\u5317\u3002",
  "#hanlong:die": "\u6740\u8F72\u6BD4\u80FD\u8005\uFF0C\u97E9\u9F99\u4E5F\uFF01",
  "#shiming1": "\u4ECA\u5929\u547D\u5728\u5317\uFF0C\u6211\u7B49\u5DF2\u5C3D\u4EBA\u4E8B\u3002",
  "#shiming2": "\u76CA\u5DDE\u56FD\u75B2\u6C11\u655D\uFF0C\u975E\u4EBA\u529B\u53EF\u7EED\u4E4B\u3002",
  "#jiangxi1": "\u5178\u5348\u5FFD\u516E\uFF0C\u6708\u9149\u6CA1\u516E\u3002",
  "#jiangxi2": "\u5468\u6155\u5B54\u5B50\u9057\u98CE\uFF0C\u53EF\u4E0E\u5218\u3001\u626C\u540C\u8F68\u3002",
  "#yj_qiaozhou:die": "\u708E\u6C49\u767E\u5E74\u4E4B\u4E1A\uFF0C\u543E\u4E00\u8A00\u6BC1\u4E4B\u2026\u2026",
  "#shuojian1": "\u6211\u6570\u8350\u537F\u800C\u7956\u4E0D\u7528\uFF0C\u5176\u4E4B\u5931\u4E5F\u3002",
  "#shuojian2": "\u5174\u9738\u4E43\u5F53\u4E16\u8C6A\u6770\uFF0C\u4F55\u60A3\u65E0\u7235\u3002",
  "#yj_sufei:die": "\u5174\u9738\u4F55\u5728\uFF1F\u543E\u547D\u4F11\u77E3\u2026\u2026",
  "#liandui1": "\u4EE5\u53E5\u76F8\u8054\uFF0C\u6292\u79BB\u6563\u4E4B\u82E6\u3002",
  "#liandui2": "\u4EE5\u8BD7\u76F8\u5BF9\uFF0C\u9882\u54C0\u6028\u4E4B\u60C5\u3002",
  "#biejun1": "\u5F7C\u5CB8\u837C\u863C\u8FDC\uFF0C\u843D\u5BDE\u5317\u98CE\u51C9\u3002",
  "#biejun2": "\u6B64\u53BB\u7ECF\u5E74\uFF0C\u4E0D\u77E5\u4F55\u65F6\u80FD\u5F52\uFF1F",
  "#liwan:die": "\u751F\u4E0D\u80FD\u540C\u5BDD\uFF0C\u6B7B\u4EA6\u96BE\u540C\u7A74\u2026\u2026",
  "#sangu1": "\u601D\u62A5\u541B\u6069\uFF0C\u5C3D\u7236\u5B50\u4E4B\u5FE0\u3002",
  "#sangu2": "\u6B32\u916C\u4E09\u987E\uFF0C\u7AED\u4E09\u4EE3\u4E4B\u529B\u3002",
  "#yizu1": "\u4EFF\u7956\u7236\u884C\u4E8B\uFF0C\u53EF\u963B\u654C\u88AD\u3002",
  "#yizu2": "\u4E60\u5148\u4EBA\u6545\u667A\uFF0C\u53EF\u5FA1\u5BC7\u4FB5\u3002",
  "#zhugeshang:die": "\u7236\u5B50\u8377\u56FD\u91CD\u6069\uFF0C\u5F53\u5C3D\u5FE0\u4EE5\u62A5\uFF01",
  "#kousheng1": "\u9A70\u9A6C\u63A0\u91CE\uFF0C\u585E\u5916\u79F0\u96C4\u3002",
  "#kousheng2": "\u63A7\u5F26\u5341\u4E07\uFF0C\u7EB5\u6A2A\u6F20\u5357\u3002",
  "#kebineng:die": "\u8349\u539F\u96C4\u9E70\uFF0C\u6298\u7FFC\u4E8E\u6B64\u2026\u2026",
  "#lkbushi1": "\u8BBA\u6F14\u7384\u610F\uFF0C\u4EE5\u7B6E\u8F84\u9A8C\u3002",
  "#lkbushi2": "\u624B\u4E0D\u91CA\u4E66\uFF0C\u597D\u7814\u7ECF\u5377\u3002",
  "#lkzhongzhuang1": "\u79FD\u5C18\u5929\u542C\uFF0C\u537F\u6709\u4E0D\u6D4B\u4E4B\u7978\uFF01",
  "#lkzhongzhuang2": "\u503E\u4E71\u56FD\u653F\uFF0C\u5B89\u5F97\u5BFF\u7EC8\u6B63\u5BDD\uFF1F",
  "#lukai:die": "\u4E0D\u542C\u5FE0\u8A00\uFF0C\u56FD\u5C06\u4EA1\u77E3\u2026\u2026",
  "#mbhuiyao1": "\u5E78\u6709\u4ED3\u8212\u4E3A\u4F34\uFF0C\u543E\u4E0D\u81F3\u5C45\u9AD8\u5BE1\u5BD2\u3002",
  "#mbhuiyao2": "\u901A\u609F\u800C\u65E0\u7B03\u5B66\u4E4B\u5FF5\uFF0C\u5219\u5FC5\u76C8\u5929\u4E0B\u4E4B\u53F9\u4E5F\u3002",
  "#mbquesong1": "\u627F\u767D\u96C0\u4E4B\u745E\uFF0C\u663E\u5468\u516C\u4E4B\u5FB7\u3002",
  "#mbquesong2": "\u633D\u6C49\u5BA4\u4E8E\u5371\u4EA1\uFF0C\u7EE7\u5149\u6B66\u4E4B\u4E2D\u5174\u3002",
  "#yj_zhoubuyi:die": "\u6167\u7AE5\u4EA1\uFF0C\u5929\u4E0B\u4F24\u2026\u2026",
  "#mbguli1": "\u4ECA\u82E5\u5F11\u6B64\u660F\u8069\u4E3B\uFF0C\u7EB5\u8499\u6076\u540D\u53C8\u5982\u4F55\uFF1F",
  "#mbguli2": "\u97E9\u7384\u5C11\u8C0B\u591A\u5FCC\uFF0C\u543E\u4ECA\u5F53\u8BDB\u4E4B\uFF01",
  "#mbaosi1": "\u51F6\u6162\u9A9C\u8086\uFF0C\u5929\u751F\u72C2\u9AA8\uFF01",
  "#mbaosi2": "\u66B4\u623E\u6063\u7762\uFF0C\u50B2\u89C6\u8BF8\u96C4\uFF01",
  "#yj_weiyan:die": "\u4F7F\u541B\u4E3A\u4F55\u5F03\u6211\u800C\u53BB\u2026\u2026\u5443\u554A\uFF01",
  "#spshidi1": "\u8BC8\u8D25\u4EE5\u5C04\u4E4B\uFF0C\u5176\u5FC5\u6B7B\u77E3\uFF01",
  "#spshidi2": "\u5443\u554A\uFF0C\u4E2D\u5176\u62D6\u5200\u8BA1\u77E3\uFF01",
  "#spyishi1": "\u6628\u65E5\u91CA\u5FE0\u4E4B\u6069\uFF0C\u4ECA\u543E\u865A\u5C04\u4EE5\u62A5\u3002",
  "#spyishi2": "\u541B\u5200\u4E0D\u780D\u5934\u9885\uFF0C\u543E\u7BAD\u53EA\u5C04\u76D4\u7F28\u3002",
  "#spqishe1": "\u8BF1\u654C\u4E4B\u8BA1\u5DF2\u6210\uFF0C\u543E\u4E14\u62C8\u5F13\u642D\u7BAD\uFF01",
  "#spqishe2": "\u5173\u7FBD\u5373\u81F3\u540A\u6865\uFF0C\u65E2\u5DF2\u63A7\u5F26\uFF0C\u5982\u4F55\u662F\u597D\uFF1F",
  "#yj_huangzhong:die": "\u5173\u4E91\u957F\u4E49\u91CA\u9EC4\u67D0\uFF0C\u543E\u53C8\u5B89\u5FCD\u5C04\u4E4B\u2026\u2026",
  "#weifeng1": "\u5E7F\u6563\u60E7\u4E49\uFF0C\u5C3D\u6CC4\u654C\u4E4B\u6597\u5FD7\u3002",
  "#weifeng2": "\u54FC\u54FC\uFF0C\u82E5\u5C14\u7B49\u60E7\u6211\uFF0C\u81EA\u5F53\u5377\u7532\u4EE5\u964D\uFF01",
  "#yj_zhangliao:die": "\u60D1\u4E8E\u5973\u5B50\u800C\u5C3D\u5931\u6218\u673A\uFF0C\u5EB8\u4E3B\u8BEF\u6211\u554A\u2026\u2026",
  "#zhilve1": "\u5C06\u8005\uFF0C\u4E0A\u4E0D\u6CBB\u5929\uFF0C\u4E0B\u4E0D\u6CBB\u5730\uFF0C\u4E2D\u4E0D\u6CBB\u4EBA\u3002",
  "#zhilve2": "\u6599\u654C\u4E4B\u8BA1\uFF0C\u660E\u654C\u4E4B\u610F\uFF0C\u56E0\u51B5\u53CD\u5236\u3002",
  "#yj_zhanghe:die": "\u82E5\u975E\u5C0F\u4EBA\u4F5C\u6897\uFF0C\u4F55\u81F3\u5B98\u6E21\u4E4B\u8D25\u2026\u2026",
  "#xhzhiyan1": "\u6CBB\u519B\u4E25\u8C28\uFF0C\u65B9\u5F97\u7CBE\u9510\u4E4B\u5E08\u3002",
  "#xhzhiyan2": "\u7CBE\u5175\u5F53\u4E25\u4E8E\u5F8B\u5DF1\uFF0C\u675F\u8EAB\u81EA\u4FEE\u3002",
  "#yj_xuhuang:die": "\u5509\uFF0C\u660E\u4E3B\u672A\u9047\uFF0C\u5927\u529F\u672A\u6210\u2026\u2026",
  "#gnjinfan1": "\u626C\u9526\u5E06\uFF0C\u52AB\u56DB\u65B9\uFF0C\u5FEB\u610F\u900D\u9065\uFF01",
  "#gnjinfan2": "\u94C3\u58F0\u6240\u81F3\u4E4B\u5904\uFF0C\u518D\u65E0\u5B89\u5B81\uFF01",
  "#gnsheque1": "\u770B\u6211\u6B64\u7BAD\uFF0C\u53D6\u90A3\u8F7B\u821F\u5192\u8FDB\u4E4B\u4EBA\u6027\u547D\uFF01",
  "#gnsheque2": "\u7EB5\u6709\u52B2\u7532\u826F\u76FE\uFF0C\u4E5F\u96BE\u6321\u6211\u795E\u5C04\u4E4B\u5A01\uFF01",
  "#yj_ganning:die": "\u94DC\u94C3\u58F0\u2026\u2026\u6015\u662F\u542C\u4E0D\u5230\u4E86\u2026\u2026"
};
const characterSort = {
  yijiang_2020: ["yj_zhanghe", "yj_zhangliao", "yj_xuhuang", "yj_ganning"],
  yijiang_2022: ["yj_huangzhong", "lukai", "kebineng", "zhugeshang", "liwan", "wuanguo", "hanlong", "yj_sufei", "yj_qiaozhou"],
  yijiang_2023: ["yj_majun", "mp_liuling", "yj_weiyan", "xiahoumao", "chenshi", "sunli", "feiyao"],
  yijiang_2024: ["fj_peixiu", "new_yj_dongzhuo", "mp_wangrong", "yj_zhoubuyi", "linghuyu", "yj_simafu", "yj_xuangongzhu", "xukun", "xunyuxunyou", "yj_sb_guojia", "mp_xiangxiu"],
  yijiang_2025: ["wufu", "yao_yuanshu", "yj_zhanghuan", "yj_zhangyan", "yj_puyuan", "v_sunce", "yj_hanbing", "yj_tengjia", "yj_fazheng"],
  yijiang_2026: ["yj_x_xunxu", "yj_wanglang"]
};
const characterSortTranslate = {
  yijiang_2020: "\u4E00\u5C06\u6210\u540D2020",
  yijiang_2022: "\u4E00\u5C06\u6210\u540D2022",
  yijiang_2023: "\u4E00\u5C06\u6210\u540D2023",
  yijiang_2024: "\u4E00\u5C06\u6210\u540D2024",
  yijiang_2025: "\u4E00\u5C06\u6210\u540D2025",
  yijiang_2026: "\u4E00\u5C06\u6210\u540D2026"
};
game.import("character", function() {
  return {
    name: "newjiang",
    connect: true,
    character: { ...characters },
    characterSort: {
      newjiang: characterSort
    },
    characterSubstitute: {
      yj_sb_guojia: [["yj_sb_guojia_shadow", []]]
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
