import { lib, game, get, ui, _status } from "noname";
const characters = {
  sb_chentai: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["sbdengxian", "sbzhejian"],
    clans: ["\u988D\u5DDD\u9648\u6C0F"]
  },
  sb_zhuran: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["sbzhenwei", "sbheyuan"]
  },
  sb_lvbu: {
    sex: "male",
    group: "qun",
    hp: 5,
    skills: ["sbwushuang", "sbliyu"]
  },
  sb_xiahouyuan: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["sbshensu", "sbzhengzi"],
    names: "\u590F\u4FAF|\u6E0A"
  },
  sb_guohuai: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["sbjingce"]
  },
  sb_zhangliao: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["sbtuxi", "sbdengfeng"]
  },
  sb_guojia: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["sbtiandu", "sbyiji"]
  },
  sb_zhugejin: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["sbhuanshi", "sbhongyuan", "sbmingzhe"],
    names: "\u8BF8\u845B|\u747E",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  sb_jiaxu: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["sbwansha", "sbluanwu", "sbweimu"]
  },
  sb_handang: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["sbgongqi", "sbjiefan"]
  },
  sb_gongsunzan: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["sbyicong", "sbqiaomeng"],
    names: "\u516C\u5B59|\u74D2"
  },
  sb_gaoshun: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["sbxianzhen", "sbjinjiu"]
  },
  sb_xiahoudun: {
    sex: "male",
    group: "wei",
    hp: 4,
    maxHp: 4,
    skills: ["sbganglie", "sbqingjian"],
    names: "\u590F\u4FAF|\u60C7"
  },
  sb_xunyu: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["sbquhu", "sbjieming"],
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  },
  sb_caopi: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["sbxingshang", "sbfangzhu", "sbsongwei"],
    isZhugong: true
  },
  sb_guanyu: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["sbwusheng", "sbyijue"]
  },
  sb_huangyueying: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["sbjizhi", "sbqicai"]
  },
  sb_sp_zhugeliang: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["sbhuoji", "sbkanpo"],
    names: "\u8BF8\u845B|\u4EAE",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  sb_zhanghe: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["sbqiaobian", "sbliaoshi"]
  },
  sb_yujin: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["sbxiayuan", "sbjieyue"]
  },
  sb_huaxiong: {
    sex: "male",
    group: "qun",
    hp: 3,
    maxHp: 4,
    hujia: 1,
    skills: ["new_reyaowu", "sbyangwei"]
  },
  liucheng: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["splveying", "spyingwu"]
  },
  sp_yangwan: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["spmingxuan", "new_spxianchou"]
  },
  sb_huangzhong: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["sbliegong"]
  },
  sb_lvmeng: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["sbkeji", "sbdujiang"]
  },
  sb_sunshangxiang: {
    sex: "female",
    group: "shu",
    hp: 4,
    skills: ["sbjieyin", "sbliangzhu", "sbxiaoji"],
    doubleGroup: ["shu", "wu"]
  },
  sb_sunquan: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["sbzhiheng", "sbtongye", "sbjiuyuan"],
    isZhugong: true
  },
  sb_huanggai: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["sbkurou", "sbzhaxiang"]
  },
  sb_zhouyu: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["sbyingzi", "sbfanjian"]
  },
  sb_caoren: {
    sex: "male",
    group: "wei",
    hp: 4,
    maxHp: 4,
    hujia: 2,
    skills: ["sbjushou", "sbjiewei"]
  },
  sb_xiahoushi: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["sbqiaoshi", "sbyanyu"],
    names: "\u590F\u4FAF|null"
  },
  sb_zhangjiao: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["sbleiji", "sbguidao", "sbhuangtian"],
    isZhugong: true
  },
  sb_caocao: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["sbjianxiong", "sbqingzheng", "sbhujia"],
    isZhugong: true
  },
  sb_zhenji: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["sbluoshen", "qingguo"]
  },
  sb_ganning: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["sbqixi", "sbfenwei"]
  },
  sb_machao: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["mashu", "sbtieji"]
  },
  sb_xuhuang: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["sbduanliang", "sbshipo"]
  },
  sb_zhangfei: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["sbpaoxiao", "sbxieji"]
  },
  sb_zhaoyun: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["sblongdan", "sbjizhu"]
  },
  sb_liubei: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["sbrende", "sbzhangwu", "sbjijiang"],
    isZhugong: true
  },
  sb_jiangwei: {
    sex: "male",
    group: "shu",
    hp: 4,
    maxHp: 4,
    hujia: 1,
    skills: ["sbtiaoxin", "sbzhiji"]
  },
  sb_fazheng: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["sbxuanhuo", "sbenyuan"]
  },
  sb_chengong: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["twmingce", "sbzhichi"]
  },
  sb_diaochan: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["sblijian", "sbbiyue"],
    names: "null|null"
  },
  sb_yuanshao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["sbluanji", "sbxueyi"],
    isZhugong: true
  },
  sb_pangtong: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["sblianhuan", "sbniepan"]
  },
  sb_sunce: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["sbjiang", "sbhunzi", "sbzhiba"],
    isZhugong: true
  },
  sb_daqiao: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["sbguose", "sbliuli"],
    names: "\u6865|null"
  },
  sb_liubiao: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["sbzishou", "sbzongshi"]
  },
  sb_zhurong: {
    sex: "female",
    group: "shu",
    hp: 4,
    skills: ["sblieren", "sbjuxiang"],
    doubleGroup: ["shu", "qun"],
    names: "null|null"
  },
  sb_menghuo: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["sbhuoshou", "sbzaiqi"],
    doubleGroup: ["shu", "qun"]
  },
  sb_yl_luzhi: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["sbmingren", "sbweiliu"]
  },
  sb_xiaoqiao: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["sbtianxiang", "xinhongyan"],
    names: "\u6865|null"
  },
  sb_luxun: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["sbqianxun", "sblianying"],
    clans: ["\u5434\u90E1\u9646\u6C0F"]
  }
};
const cards = {};
const pinyins = {};
const skills = {
  //谋陈泰
  sbdengxian: {
    audio: 2,
    enable: "chooseToUse",
    usable(skill, player) {
      return 1 + player.countMark("sbdengxian_count");
    },
    filter(event, player) {
      if (!player.countCards("e")) {
        return false;
      }
      return get.inpileVCardList((info) => {
        if (info[0] !== "basic" || player.getStorage("sbdengxian_round").includes(info[2])) {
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
      }).length;
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          if (info[0] !== "basic" || player.getStorage("sbdengxian_round").includes(info[2])) {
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
        return ui.create.dialog("\u767B\u9669", [list, "vcard"]);
      },
      filter(button, player) {
        return _status.event.getParent().filterCard(
          {
            name: button.link[2],
            nature: button.link[3]
          },
          player,
          _status.event.getParent()
        );
      },
      check(button) {
        if (_status.event.getParent().type !== "phase") {
          return 1;
        }
        const player = get.player();
        return player.getUseValue({
          name: button.link[2],
          nature: button.link[3]
        });
      },
      backup(links, player) {
        return {
          filterCard: true,
          audio: "sbdengxian",
          popname: true,
          check(card) {
            return 10 - get.value(card);
          },
          position: "e",
          viewAs: {
            name: links[0][2],
            nature: links[0][3]
          },
          log: false,
          async precontent(event, trigger, player2) {
            event.getParent().addCount = false;
            player2.when({
              player: ["useCardAfter"]
            }).filter((evt) => evt.getParent() === event.getParent()).then(async (event2, trigger2, player3) => {
              var _a;
              const bool1 = player3.isDamaged();
              const bool2 = (_a = trigger2.targets) == null ? void 0 : _a.some((target) => !target.isDamaged());
              if (bool1) {
                player3.line(trigger2.targets);
                await player3.gainMultiple(trigger2.targets.sortBySeat(), "he");
              }
              if (bool2) {
                player3.addTempSkill("sbdengxian_count");
                player3.addMark("sbdengxian_count", 1, false);
              }
              if (bool1 && bool2) {
                player3.popup("\u4E58\u52BF");
                const cards2 = [];
                game.checkGlobalHistory("cardMove", (evt) => {
                  if (evt.name === "lose" && evt.position === ui.discardPile) {
                    cards2.addArray(evt.cards.filterInD("d"));
                  }
                  if (evt.name === "cardsDiscard" && !get.info("dcfuxue").isUse(evt)) {
                    cards2.addArray(evt.cards.filterInD("d"));
                  }
                });
                if (cards2.some((card) => player3.canEquip(card, true))) {
                  const card = cards2.filter((card2) => player3.canEquip(card2, true)).randomGet();
                  await player3.gain({ cards: [card], animate: "gain2" });
                  if (player3.getCards("h").includes(card)) {
                    await player3.chooseUseTarget({ card, forced: true });
                  }
                } else {
                  player3.popup("\u676F\u5177");
                }
              }
            });
            player2.logSkill("sbdengxian");
            player2.addTempSkill("sbdengxian_round", "roundStart");
            player2.markAuto("sbdengxian_round", [event.result.card.name]);
          }
        };
      },
      prompt(links, player) {
        return `\u5C06\u4E00\u5F20\u88C5\u5907\u533A\u5185\u7684\u724C\u5F53\u505A${get.translation(links[0][3]) || ""}${get.translation(links[0][2])}\u4F7F\u7528`;
      }
    },
    hiddenCard(player, name) {
      if (!lib.inpile.includes(name) || player.getStorage("sbdengxian_round").includes(name)) {
        return false;
      }
      const type = get.type(name);
      return type === "basic" && player.countCards("e");
    },
    ai: {
      fireAttack: true,
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        if (!player.countCards("e")) {
          return false;
        }
        if (tag === "respondSha" && player.getStorage("sbdengxian_round").includes("sha")) {
          return false;
        }
        if (tag === "respondShan" && player.getStorage("sbdengxian_round").includes("shan")) {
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
      count: { charlotte: true, onremove: true },
      round: { charlotte: true, onremove: true }
    }
  },
  sbzhejian: {
    audio: 2,
    limited: true,
    skillAnimation: true,
    animationColor: "watar",
    enable: "phaseUse",
    filter(event, player) {
      return player.countDiscardableCards(player, "h", (card) => get.type(card) === "basic");
    },
    filterCard(card, player) {
      return get.type(card) === "basic" && lib.filter.cardDiscardable(card, player, "sbzhejian");
    },
    selectCard: -1,
    filterTarget: true,
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.addSkill(`${event.name}_effect`);
      player.markAuto(`${event.name}_effect`, [event.target]);
    },
    ai: {
      order: 5,
      result: {
        player: 1,
        target: -1
      }
    },
    subSkill: {
      used: { charlotte: true },
      effect: {
        mark: true,
        charlotte: true,
        intro: {
          content: "\u5DF2\u6807\u8BB0$"
        },
        trigger: {
          global: ["useCardToPlayered", "dying"]
        },
        filter(event, player) {
          var _a, _b, _c, _d;
          if (event.name === "dying") {
            return player.getStorage("sbzhejian_effect").includes(event.player) && ((_a = event.reason.getParent()) == null ? void 0 : _a.name) === "sbzhejian_effect";
          }
          if (!player.getStorage("sbzhejian_effect").includes(event.target) || player.hasSkill("sbzhejian_used")) {
            return false;
          }
          const target = game.findPlayer((current) => current.getSeatNum() === 1);
          if (!(target == null ? void 0 : target.isIn()) || !((_b = event.target) == null ? void 0 : _b.isIn())) {
            return false;
          }
          const history = event.player.getHistory("useCard");
          const index = history.indexOf(event.getParent());
          if (index > 0) {
            return (_d = (_c = history[index - 1]) == null ? void 0 : _c.targets) == null ? void 0 : _d.includes(event.target);
          }
          return false;
        },
        async cost(event, trigger, player) {
          if (trigger.name === "dying") {
            event.result = {
              bool: true
            };
          } else {
            const player2 = trigger.player;
            const target = trigger.target;
            const one = game.findPlayer((current) => current.getSeatNum() === 1);
            const list = [];
            const choiceList = [`\u5BF9${get.translation(target)}\u9020\u62101\u70B9\u4F24\u5BB3`, `\u4EE4${get.translation(one)}\u6478\u4E24\u5F20\u724C`];
            if (target == null ? void 0 : target.isIn()) {
              list.push("\u9009\u9879\u4E00");
            } else {
              choiceList[0] = `<span style="opacity:0.5">${choiceList[0]}</span>`;
            }
            if (one == null ? void 0 : one.isIn()) {
              list.push("\u9009\u9879\u4E8C");
            } else {
              choiceList[1] = `<span style="opacity:0.5">${choiceList[1]}</span>`;
            }
            if (!list.length) {
              return;
            }
            const result = list.length > 1 ? await player2.chooseControl({
              controls: list,
              choiceList,
              prompt: "\u8C2A\u4ED9\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879",
              ai() {
                const { player: player3, target: target2, one: one2, controls } = get.event();
                if (get.attitude(player3, target2) > 0) {
                  controls.remove("\u9009\u9879\u4E00");
                }
                return controls.slice(0).randomGet();
              }
            }).set("one", one).set("target", target).forResult() : { control: list[0] };
            if (typeof (result == null ? void 0 : result.control) === "string") {
              event.result = {
                bool: true,
                cost_data: result.control,
                targets: [player2]
              };
            }
          }
        },
        popup: false,
        async content(event, trigger, player) {
          if (trigger.name === "dying") {
            player.line(trigger.player);
            player.unmarkAuto(event.name, [trigger.player]);
          } else {
            player.addTempSkill("sbzhejian_used");
            const {
              cost_data: link,
              targets: [player2]
            } = event;
            if (link === "\u9009\u9879\u4E00") {
              player.line([player2, trigger.target]);
              await trigger.target.damage({ source: player2 });
            } else {
              const one = game.findPlayer((current) => current.getSeatNum() === 1);
              player.line([player2, one]);
              await one.draw(2);
            }
          }
        }
      }
    }
  },
  //谋朱然
  sbzhenwei: {
    audio: 2,
    chooseToDiscard(player, source, target, eventId) {
      const next = player.chooseToDiscard({
        prompt: "\u9547\u56F4\uFF1A\u662F\u5426\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C",
        selectCard: [1, Infinity],
        position: "he",
        chooseonly: true
      });
      next.set("ai", (card) => {
        var _a;
        const { sourcex, targetx, player: player2 } = get.event();
        if (!targetx.hasCards("he") || get.attitude(player2, sourcex) < 0 && player2 != targetx) {
          return 0;
        }
        if (get.attitude(sourcex, targetx) > 0 || ((_a = ui.selected.cards) == null ? void 0 : _a.length) >= Math.min(3, targetx.countCards("he"))) {
          return 0;
        }
        if (player2 == targetx && player2.countCards("he") < 3) {
          return 0;
        }
        return 5.5 - get.value(card);
      });
      next.set("sourcex", source);
      next.set("targetx", target);
      next.set("id", eventId);
      next.set("_global_waiting", true);
      return next;
    },
    enable: "phaseUse",
    usable: 1,
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      var _a, _b;
      const {
        targets: [target]
      } = event;
      const others = player.getStorage(event.name).filter((i) => ![player, target].includes(i));
      const map = await game.chooseAnyOL([player, target, ...others], get.info(event.name).chooseToDiscard, [player, target]).forResult();
      const cards1 = [];
      const cards2 = [];
      let n = 0;
      for (const targetx of Array.from(map.keys()).sortBySeat()) {
        const result = map.get(targetx);
        if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
          const { cards: cards3 } = result;
          await targetx.modedDiscard(cards3);
          if (targetx === target) {
            cards2.push(...cards3);
          } else {
            if (targetx === player) {
              const storage2 = player.getStorage(`${event.name}_last`, []);
              n = cards3.length;
              player.setStorage(`${event.name}_last`, storage2);
            }
            cards1.push(...cards3);
          }
        }
      }
      const storage = player.getStorage(`${event.name}_last`, []);
      storage[0] = n;
      player.setStorage(`${event.name}_last`, storage);
      let num = 0;
      ["suit", "length", "type2"].forEach((method) => {
        let num1;
        let num2;
        if (method === "length") {
          num1 = cards1.length;
          num2 = cards2.length;
        } else {
          num1 = cards1.map((card) => get[method](card)).unique().length;
          num2 = cards2.map((card) => get[method](card)).unique().length;
        }
        if (num1 >= num2) {
          num++;
        }
      });
      if (num > 0) {
        const result = await player.chooseButton({
          createDialog: [
            `\u9547\u56F4\uFF1A\u6267\u884C\u81F3\u591A${num}\u9879`,
            [
              [
                ["hujia", "\u83B7\u5F971\u70B9\u62A4\u7532"],
                ["draw", "\u6478\u56DB\u5F20\u724C"],
                ["damage", `\u5BF9${get.translation(target)}\u9020\u62101\u70B9\u4F24\u5BB3`]
              ],
              "textbutton"
            ]
          ],
          selectButton: [1, num]
        }).set("targetx", target).set("ai", (button) => {
          const { targetx, player: player2 } = get.event();
          switch (button.link) {
            case "damage":
              return get.damageEffect(targetx, player2, player2);
            case "draw":
              return get.effect(player2, { name: "draw" }, player2, player2) * 4;
            case "hujia":
              return 1;
          }
        }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_b = result.links) == null ? void 0 : _b.length)) {
          const { links } = result;
          const storage2 = player.getStorage(`${event.name}_last`, []);
          const list = ["hujia", "draw", "damage"];
          links.sort((a, b) => list.indexOf(a) - list.indexOf(b));
          const map2 = get.info(event.name).map;
          for (const link of links) {
            const func = map2[link][2];
            storage2[1] = link;
            player.setStorage(`${event.name}_last`, storage2);
            if (link === "damage") {
              await func(target);
            } else {
              await func(player);
            }
          }
        }
      }
    },
    map: {
      damage: ["\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3", (player, target) => get.damageEffect(target, player, player), (player) => player.damage()],
      draw: ["\u6478\u56DB\u5F20\u724C", (player, target) => get.effect(target, { name: "draw" }, player, player), (player) => player.draw(4)],
      hujia: ["\u83B7\u5F971\u70B9\u62A4\u7532", (player, target) => get.recoverEffect(target, player, player), (player) => player.changeHujia(1, void 0, true)]
    },
    ai: {
      order: 6,
      result: {
        target: -1
      }
    },
    intro: {
      content: "$\u4E0E\u4F60\u5408\u52BF\u800C\u51FB\u4E4B"
    }
  },
  sbheyuan: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      const storage = player.getStorage("sbzhenwei_last", []);
      const num = storage[0] || 0;
      return player.countCards("he") > num && (storage == null ? void 0 : storage[1]);
    },
    async cost(event, trigger, player) {
      var _a;
      const storage = player.getStorage("sbzhenwei_last", []);
      const map = get.info("sbzhenwei").map;
      event.result = await player.chooseCardTarget({
        prompt: `${get.prompt2(event.skill)}<br><span class=bluetext>\u4E0A\u6B21\u5F03\u724C\u6570\uFF1A${storage[0] || 0}<br>\u6700\u540E\u6267\u884C\u9009\u9879\uFF1A${((_a = map[storage[1]]) == null ? void 0 : _a[0]) || "\u65E0"}</span>`,
        filterTarget: (card, player2, target) => {
          return true;
        },
        filterCard: lib.filter.cardDiscardable,
        selectCard: storage[0] || 0,
        position: "he",
        ai1(card) {
          return 7 - get.value(card);
        },
        ai2(target) {
          const { map: map2, player: player2 } = get.event();
          const storage2 = player2.getStorage("sbzhenwei_last", []);
          const num = storage2[0] || 0;
          const choice = storage2[1];
          let eff = 1;
          if (choice) {
            eff = map2[choice][1](player2, target);
          }
          if (!num || num < 3 && player2.hasCard((card) => 6 - get.value(card), "he")) {
            return eff;
          }
          return 0;
        }
      }).set("map", map).forResult();
    },
    async content(event, trigger, player) {
      const {
        cards: cards2,
        targets: [target]
      } = event;
      player.markAuto(event.name, target);
      const storage = player.getStorage("sbzhenwei_last", []);
      await player.discard({ cards: cards2 });
      player.markAuto("sbzhenwei", target);
      const map = get.info("sbzhenwei").map;
      const choice = storage[1];
      if (choice) {
        await map[choice][2](target);
      }
    },
    ai: { combo: "sbzhenwei" }
  },
  //谋张郃·重做
  sbqiaobian: {
    getNum(player) {
      let num = 0;
      for (const position of ["h", "e", "j"]) {
        const cards2 = player.getDiscardableCards(player, position);
        if (position === "j") {
          num += cards2.filter((card) => {
            const cardj = card.viewAs ? { name: card.viewAs } : card;
            if (cardj.name === "xumou_jsrg") {
              return false;
            }
            return get.effect(player, cardj, player, player) < 0;
          }).length;
        } else if (position === "e") {
          num += cards2.filter((card) => {
            if (get.value(card, player) < 7) {
              return true;
            }
            if (player.isDamaged() && card.name === "baiyin" && get.recoverEffect(player, player, player) > 0) {
              return player.hp === 1 && !player.hujia;
            }
            return false;
          }).length;
        } else {
          num += cards2.filter((card) => get.value(card, player) < 6.5).length;
        }
      }
      return Math.min(3, num);
    },
    choice: {
      phaseDraw(player, bool = false, numx = 0) {
        let i;
        let num = 0;
        let num2 = 0;
        const players = game.players;
        for (i = 0; i < players.length; i++) {
          if (player !== players[i] && players[i].countCards("h")) {
            const att = get.attitude(player, players[i]);
            if (att <= 0) {
              num++;
            }
            if (att < 0) {
              num2++;
            }
          }
        }
        if (num >= 2 && num2 > 0) {
          if (bool) {
            const max = get.info("sbqiaobian").getNum(player);
            if (max === 1 && !player.needsToDiscard()) {
              return 4.5;
            }
          } else {
            if (numx === 1 && !player.needsToDiscard()) {
              return 4.5;
            }
          }
          return !player.needsToDiscard() ? 3 : 2;
        }
        if (!num2) {
          return 0;
        }
        return 1.5;
      },
      phaseUse(player, bool = false, numx = 0) {
        if (player.canMoveCard(true)) {
          if (bool) {
            const max = get.info("sbqiaobian").getNum(player);
            if (max === 1 && player.countCards("h", (card) => player.hasValueTarget(card)) > 2) {
              return 0;
            }
            return player.countCards("h") >= game.players.length - 1 ? 2 : 1;
          } else {
            if (numx === 1 && player.countCards("h", (card) => player.hasValueTarget(card)) > 2) {
              return 0;
            }
            return 1.5;
          }
        }
        return 0;
      },
      phaseDiscard(player, bool = false, numx = 0) {
        if (player.countCards("h") >= game.players.length - 1 || player.needsToDiscard() >= 3) {
          return 4;
        }
        return 3.5;
      }
    },
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.hasDiscardableCards(player, "hej");
    },
    async cost(event, trigger, player) {
      const num1 = ["phaseDraw", "phaseUse", "phaseDiscard"].filter((phase) => get.info(event.skill).choice[phase](player, true) > 0).length;
      const num2 = get.info(event.skill).getNum(player);
      event.result = await player.discardPlayerCard({
        prompt: get.prompt2(event.skill),
        target: player,
        position: "hej",
        selectButton: [1, 3]
      }).set("chooseonly", true).set("filterButton", (button) => {
        const card = button.link;
        const player2 = get.player();
        return lib.filter.cardDiscardable(card, player2);
      }).set("ai", (button) => {
        const { player: player2, numx } = get.event();
        const card = button.link;
        if (ui.selected.buttons.length >= numx) {
          return 0;
        }
        if (get.position(card) === "j") {
          const cardj = card.viewAs ? { name: card.viewAs } : card;
          if (cardj.name === "xumou_jsrg") {
            return 0;
          }
          return -get.effect(player2, cardj, player2, player2);
        }
        return 7 - get.value(card);
      }).set("numx", Math.min(num1, num2)).forResult();
    },
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      await player.discard({ cards: cards2 });
      const num = cards2.length;
      const list = ["phaseDraw", "phaseUse", "phaseDiscard"];
      const result = await player.chooseButton({
        createDialog: [`###\u5DE7\u53D8###<div class='text center'>\u8BF7\u9009\u62E9\u8981\u8DF3\u8FC7\u7684${get.cnNumber(num)}\u4E2A\u9636\u6BB5</div>`, [list.map((phase) => [phase, get.translation(phase)]), "tdnodes"]],
        forced: true,
        selectButton: num
      }).set("direct", true).set("ai", (button) => {
        const { player: player2, numx } = get.event();
        const link = button.link;
        return get.info("sbqiaobian").choice[link](player2, true, numx);
      }).set("numx", num).forResult();
      for (const phase of list.filter((phase2) => {
        var _a;
        return (_a = result.links) == null ? void 0 : _a.includes(phase2);
      })) {
        player.skip(phase);
        game.log(player, "\u8DF3\u8FC7\u4E86", `#y${get.translation(phase)}`);
        player.addTempSkill(`${event.name}_${phase}`);
      }
    },
    subSkill: {
      phaseDraw: {
        audio: "sbqiaobian",
        charlotte: true,
        trigger: { player: ["Skipped", "Cancelled"].map((i) => `phaseDraw${i}`) },
        filter(event, player) {
          return game.hasPlayer((target) => target !== player && target.hasGainableCards(player, "h"));
        },
        async cost(event, trigger, player) {
          event.result = await player.chooseTarget({
            prompt: get.prompt(event.skill),
            prompt2: "\u83B7\u5F97\u81F3\u591A\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u5404\u4E00\u5F20\u624B\u724C",
            selectTarget: [1, 2],
            filterTarget: (card, player2, target) => target !== player2 && target.hasGainableCards(player2, "h"),
            ai: (target) => get.effect(target, { name: "shunshou_copy2", position: "h" }, get.player(), get.player())
          }).forResult();
        },
        async content(event, trigger, player) {
          const next = player.gainMultiple(event.targets);
          next.gaintag.add("sbqiaobian");
          await next;
        }
      },
      phaseUse: {
        audio: "sbqiaobian",
        charlotte: true,
        trigger: { player: ["Skipped", "Cancelled"].map((i) => `phaseUse${i}`) },
        filter(event, player) {
          return player.canMoveCard();
        },
        prompt2: "\u79FB\u52A8\u573A\u4E0A\u4E00\u5F20\u724C",
        check(event, player) {
          return player.canMoveCard(true);
        },
        async content(event, trigger, player) {
          var _a;
          const num = player.countCards("he");
          const result = await player.moveCard({ forced: true }).forResult();
          if ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length) {
            const target = result.targets[1];
            if (target === player) {
              const { card } = result;
              player.addGaintag(card, "sbqiaobian");
            }
            if (num === player.countCards("he")) {
              const result2 = await player.chooseBool({
                prompt: `\u5DE7\u53D8\uFF1A\u4F60\u53EF\u4EE5\u4EE4${get.translation(target)}\u6478\u4E24\u5F20\u724C`,
                choice: get.effect(target, { name: "draw" }, player, player) > 0
              }).forResult();
              if (result2 == null ? void 0 : result2.bool) {
                const next = target.draw(2);
                next.gaintag.add("sbqiaobian");
                await next;
              }
            }
          }
        }
      },
      phaseDiscard: {
        audio: "sbqiaobian",
        charlotte: true,
        trigger: { player: ["Skipped", "Cancelled"].map((i) => `phaseDiscard${i}`) },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          const next = player.draw(2);
          next.gaintag.add("sbqiaobian");
          await next;
          player.addTempSkill("sbqiaobian_phaseJieshu");
        }
      },
      phaseJieshu: {
        audio: "sbqiaobian",
        charlotte: true,
        forced: true,
        locked: false,
        trigger: { player: "phaseJieshuBegin" },
        filter(event, player) {
          return player.countCards("h") >= game.players.length;
        },
        async content(event, trigger, player) {
          player.removeSkill(event.name);
          const evt = trigger.getParent("phase", true);
          if (evt) {
            evt.phaseList.splice(evt.num + 1, 0, `phaseUse|${event.name}`);
          }
        }
      }
    }
  },
  sbliaoshi: {
    audio: 2,
    enable: ["chooseToUse", "chooseToRespond"],
    hiddenCard(player, name) {
      return (
        /*get.type(name) === "basic" &&
        lib.inpile.includes(name) &&*/
        ["sha", "shan"].includes(name) && player.hasCards("he", (card) => card.hasGaintag("sbqiaobian")) && !player.getStat().skill.sbliaoshi
      );
    },
    getList(event, player) {
      return get.inpileVCardList((info) => {
        if (!["sha", "shan"].includes(info[2])) {
          return false;
        }
        const card = get.autoViewAs({ name: info[2], nature: info[3] }, "unsure");
        return event.filterCard(card, player, event);
      });
    },
    usable: 1,
    filter(event, player) {
      return get.info("sbliaoshi").getList(event, player).length && player.hasCards("he", (card) => card.hasGaintag("sbqiaobian"));
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.info("sbliaoshi").getList(event, player);
        const dialog = ui.create.dialog("\u6599\u52BF", [list, "vcard"], "hidden");
        dialog.direct = true;
        return dialog;
      },
      check(button) {
        if (_status.event.getParent().type !== "phase") {
          return 1;
        }
        if (button.link[2] === "shan") {
          return 3;
        }
        const player = get.player();
        if (button.link[2] === "jiu") {
          if (player.getUseValue({ name: "jiu" }) <= 0) {
            return 0;
          }
          if (player.countCards("h", "sha")) {
            return player.getUseValue({ name: "jiu" });
          }
        }
        return player.getUseValue({ name: button.link[2], nature: button.link[3] }) / 4;
      },
      backup(links, player) {
        return {
          audio: "sbliaoshi",
          filterCard(card, player2) {
            return card.hasGaintag("sbqiaobian");
          },
          position: "he",
          viewAs: {
            name: links[0][2],
            nature: links[0][3]
          },
          popname: true
        };
      },
      prompt(links, player) {
        return `\u5C06\u4E00\u5F20\u201C\u5DE7\u53D8\u201D\u724C\u5F53\u4F5C${get.translation(links[0][3]) || ""}\u3010${get.translation(links[0][2])}\u3011\u4F7F\u7528\u6216\u6253\u51FA`;
      }
    },
    ai: {
      order: 6,
      combo: "sbqiaobian",
      respondShan: true,
      respondSha: true,
      skillTagFilter(player) {
        if (!player.hasCards("he", (card) => card.hasGaintag("sbqiaobian"))) {
          return false;
        }
      },
      /*tag: {
      	recover: 1,
      	save: 1,
      },*/
      result: {
        player(player) {
          if (_status.event.dying) {
            return get.attitude(player, _status.event.dying);
          }
          return 1;
        }
      }
    }
  },
  //谋吕布
  sbwushuang: {
    audio: 6,
    trigger: { source: "damageBegin1" },
    filter(event, player) {
      const target = event.player;
      const evtx = event.getParent(2);
      const card = event.card;
      const name = card == null ? void 0 : card.name;
      if (!card || !["sha", "juedou"].includes(name)) {
        return false;
      }
      if (name === "sha") {
        return !target.hasHistory("useCard", (evt) => {
          return evt.card.name === "shan" && evt.respondTo && evt.getParent(3) === evtx;
        });
      }
      return !target.hasHistory("respond", (evt) => {
        return evt.card.name === "sha" && evt.respondTo && evt.getParent(3) === evtx;
      });
    },
    forced: true,
    logTarget: "player",
    usable: 2,
    logAudio: () => ["sbwushuang4.mp3", "sbwushuang5.mp3"],
    async content(event, trigger, player) {
      trigger.num++;
    },
    group: ["sbwushuang_1", "sbwushuang_2"],
    preHidden: ["sbwushuang_1", "sbwushuang_2"],
    subSkill: {
      1: {
        audio: "sbwushuang",
        sourceSkill: "sbwushuang",
        logAudio: () => ["sbwushuang1.mp3", "sbwushuang6.mp3"],
        inherit: "wushuang1",
        audioname: [],
        audioname2: {}
      },
      2: {
        audio: "sbwushuang",
        sourceSkill: "sbwushuang",
        logAudio: () => ["sbwushuang1.mp3", "sbwushuang6.mp3"],
        inherit: "wushuang2",
        audioname: [],
        audioname2: {}
      }
    }
  },
  sbliyu: {
    audio: 5,
    logAudio: (index) => typeof index === "number" ? `sbliyu${index}.mp3` : 2,
    trigger: { source: "damageSource" },
    filter(event, player) {
      var _a;
      return event.player !== player && ((_a = event == null ? void 0 : event.card) == null ? void 0 : _a.name) === "sha" && event.player.countGainableCards(player, "hej") > 0 && event.player.isIn();
    },
    async cost(event, trigger, player) {
      const target = trigger.player;
      event.result = await player.gainPlayerCard({
        prompt: get.prompt2(event.skill),
        target: trigger.player,
        position: "hej",
        selectButton: [1, trigger.num]
      }).set("logSkill", [event.skill, [target], null, null, [get.rand(1, 2)]]).forResult();
    },
    popup: false,
    async content(event, trigger, player) {
      var _a;
      const cards2 = event.cards;
      const target = trigger.player;
      const draw = (await target.draw(cards2.length).forResult()).cards;
      if (Array.isArray(cards2) && Array.isArray(draw)) {
        const types = [cards2, draw].map((list) => list.map((card) => get.type2(card))).flat().unique();
        if (types.length >= 3) {
          const list = [`${get.translation(player)}\u89C6\u4E3A\u5BF9\u4F60\u6307\u5B9A\u7684\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011`, `\u4F60\u83B7\u5F97\u6280\u80FD\u3016\u65E0\u53CC\u3017\u76F4\u81F3\u4F60\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F`];
          let result;
          const juedou = game.hasPlayer((current) => current !== player && current !== target && player.canUse(new lib.element.VCard({ name: "juedou", isCard: true }), current, false));
          const wushuang = !target.hasSkill("wushuang", null, false, false);
          if (juedou || wushuang) {
            if (!juedou) {
              result = { control: "\u9009\u9879\u4E8C" };
            } else if (!wushuang) {
              result = { control: "\u9009\u9879\u4E00" };
            } else {
              result = await target.chooseControl({
                prompt: `${get.translation(event.name)}\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879`,
                choiceList: list,
                ai: () => {
                  const player2 = get.player();
                  const source = get.event().getParent().player;
                  const juedou2 = new lib.element.VCard({ name: "juedou", isCard: true });
                  return game.hasPlayer((target2) => {
                    return ![player2, source].includes(target2) && source.canUse(juedou2, target2, false) && get.effect(target2, juedou2, source, player2) > 0;
                  }) ? "\u9009\u9879\u4E00" : "\u9009\u9879\u4E8C";
                }
              }).forResult();
            }
            player.logSkill("sbliyu", null, null, null, [result.control === "\u9009\u9879\u4E00" ? get.rand(3, 4) : 5]);
            if (result.control === "\u9009\u9879\u4E00") {
              const result2 = await target.chooseTarget({
                forced: true,
                filterTarget: (card, player2, target2) => {
                  const evt = get.event().getParent();
                  return evt.player.canUse({ name: "juedou" }, target2) && target2 !== get.player();
                },
                prompt: `\u5229\u9A6D\uFF1A\u8BF7\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u89C6\u4E3A${get.translation(player)}\u5BF9\u5176\u4F7F\u7528\u3010\u51B3\u6597\u3011`,
                ai: (target2) => {
                  const evt = get.event().getParent();
                  return get.effect(target2, { name: "juedou" }, evt.player, get.player());
                }
              }).set("animate", false).forResult();
              if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.targets) == null ? void 0 : _a.length)) {
                target.line2([player, result2.targets[0]]);
                await game.delayx();
                await player.useCard({
                  card: new lib.element.VCard({ name: "juedou", isCard: true }),
                  targets: [result2.targets[0]],
                  addCount: false,
                  noai: true
                }).set("animate", false);
              }
            } else {
              const skill = `${event.name}_effect`;
              await target.addAdditionalSkills(skill, "wushuang");
              target.addTempSkill(skill, { player: "phaseAfter" });
            }
          }
        }
      }
    },
    derivation: "wushuang",
    subSkill: {
      effect: {
        charlotte: true,
        init(player) {
          game.broadcastAll((player2) => Array.isArray(player2.tempname) && player2.tempname.add("sb_lvbu"), player);
        },
        onremove(player) {
          game.broadcastAll((player2) => Array.isArray(player2.tempname) && player2.tempname.remove("sb_lvbu"), player);
        },
        mark: true,
        audio: ["sbwushuang2.mp3", "sbwushuang3.mp3"],
        intro: { content: "\u8FD9\u719F\u6089\u7684\u529B\u91CF\uFF01\uFF01\uFF01" }
      }
    }
  },
  //谋夏侯渊
  sbshensu: {
    audio: 2,
    trigger: { player: "phaseBegin" },
    filter(event, player) {
      return ["phaseJudge|phaseDraw", "phaseDraw|phaseUse", "phaseUse|phaseDiscard"].some((item) => {
        return item.split("|").every((i) => !player.skipList.includes(i));
      });
    },
    async cost(event, trigger, player) {
      const list = ["phaseJudge|phaseDraw", "phaseDraw|phaseUse", "phaseUse|phaseDiscard"];
      const result = await player.chooseButton({
        createDialog: [
          get.prompt2(event.skill),
          [
            list.map((item) => {
              return [
                item,
                `\u8DF3\u8FC7${item.split("|").map((i) => get.translation(i)).join("\u548C")}`
              ];
            }),
            "textbutton"
          ]
        ],
        selectButton: [1, 3]
      }).set("filterButton", (button) => {
        const player2 = get.player();
        return button.link.split("|").every((i) => !player2.skipList.includes(i));
      }).set("ai", (button) => {
        const player2 = get.player();
        const item = button.link;
        const skipList = item.split("|");
        const effectMap = /* @__PURE__ */ new Map([
          ["phaseJudge", -player2.getVCards("j").reduce((sum, card) => sum + get.effect(player2, { name: card.name }, player2, player2), 0)],
          ["phaseDraw", -get.effect(player2, { name: "wuzhong" }, player2, player2)],
          ["phaseUse", -player2.getCards("hs", (card) => player2.hasValueTarget(card)).reduce((sum, card) => sum + player2.getUseValue(card), 0)],
          ["phaseDiscard", player2.needsToDiscard()]
        ]);
        const goon = skipList.includes("phaseUse");
        const vcard = get.inpileVCardList((info) => info[2] === "sha").filter((info) => {
          const card = new lib.element.VCard({ name: "sha", nature: info[3], storage: { sbshensu: goon }, isCard: true });
          return player2.hasValueTarget(card, false);
        });
        return (() => {
          if (!vcard.length) {
            return 0;
          }
          return Math.max(
            ...vcard.map((info) => {
              const card = new lib.element.VCard({ name: "sha", nature: info[3], storage: { sbshensu: goon }, isCard: true });
              return player2.getUseValue(card, false);
            })
          );
        })() + skipList.reduce((sum, name) => sum + effectMap.get(name), 0);
      }).forResult();
      event.result = { bool: result == null ? void 0 : result.bool, cost_data: list.filter((item) => {
        var _a;
        return ((_a = result == null ? void 0 : result.links) != null ? _a : []).includes(item);
      }) };
    },
    async content(event, trigger, player) {
      var _a;
      const cost_data = event.cost_data.map((item) => item.split("|")).flat();
      const skipList = cost_data.toUniqued();
      for (const i of skipList) {
        player.skip(i);
      }
      game.log(player, "\u8DF3\u8FC7\u4E86", `#y${get.translation(skipList)}`);
      let num = 0;
      let targets = [];
      while (num < event.cost_data.length) {
        num++;
        const goon = event.cost_data[num - 1].includes("phaseUse");
        const vcard = get.inpileVCardList((info) => info[2] === "sha").filter((info) => {
          const card = new lib.element.VCard({
            name: "sha",
            nature: info[3],
            storage: { sbshensu: goon, sbshensu_targets: targets },
            isCard: true
          });
          return player.hasUseTarget(card, false);
        });
        if (vcard.length > 0) {
          const [link] = vcard.length > 1 ? (await player.chooseButton({
            createDialog: ["\u795E\u901F\uFF1A\u8BF7\u9009\u62E9\u4F60\u8981\u89C6\u4E3A\u4F7F\u7528\u7684\u3010\u6740\u3011", `<div class="text center">\u65E0\u8DDD\u79BB\u9650\u5236${goon ? "\u4E14\u4E0D\u53EF\u88AB\u54CD\u5E94" : ""}</div>`, [vcard, "vcard"]],
            forced: true
          }).set("ai", (button) => {
            const {
              player: player2,
              infoMap: [goon2, targets2]
            } = get.event();
            const card = new lib.element.VCard({
              name: "sha",
              nature: button.link[3],
              storage: { sbshensu: goon2, sbshensu_targets: targets2 },
              isCard: true
            });
            return Math.max(...game.filterPlayer((target) => player2.canUse(card, target, false)).map((target) => get.effect(target, card, player2, player2)));
          }).set("infoMap", [goon, targets]).forResult()).links : vcard;
          if (link) {
            const card = new lib.element.VCard({
              name: "sha",
              nature: link[3],
              storage: { sbshensu: goon, sbshensu_targets: targets },
              isCard: true
            });
            const aims = (_a = (await player.chooseUseTarget({
              card,
              forced: true,
              addCount: false,
              nodistance: true
            }).set("oncard", () => {
              const event2 = get.event();
              if (event2.card.storage.sbshensu) {
                event2.directHit.addArray(game.players);
                game.log(event2.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
              }
            }).forResult()).targets) != null ? _a : [];
            targets = aims || [];
            continue;
          }
        }
      }
      if (cost_data.length !== skipList.length) {
        await player.turnOver();
      }
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(playe, tag, arg) {
        var _a, _b;
        return (_b = (_a = arg == null ? void 0 : arg.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.sbshensu;
      }
    },
    locked: false,
    mod: {
      playerEnabled(card, player, target) {
        var _a;
        const targets = (_a = card.storage) == null ? void 0 : _a.sbshensu_targets;
        if (Array.isArray(targets) && targets.includes(target)) {
          return false;
        }
      }
    }
  },
  sbzhengzi: {
    audio: 2,
    trigger: { player: "phaseEnd" },
    filter(event, player) {
      if (player.isHealthy()) {
        return false;
      }
      return player.getHistory("sourceDamage").reduce((sum, evt) => sum + evt.num, 0) >= player.getHp();
    },
    frequent: true,
    async content(event, trigger, player) {
      const recoverEvent = player.recover();
      const linkEvent = player.link(false);
      const turnOverEvent = player.turnOver(false);
      await recoverEvent;
      await linkEvent;
      await turnOverEvent;
    }
  },
  //谋郭淮
  sbjingce: {
    init(player) {
      player.storage.sbjingceCount = 0;
    },
    audio: 9,
    trigger: { player: "phaseEnd" },
    filter(event, player) {
      return player.countExpansions("sbjingce_expansions");
    },
    locked: true,
    logAudio: (index) => typeof index === "number" ? `sbjingce${index}.mp3` : 2,
    async cost(event, trigger, player) {
      const cards2 = player.getExpansions("sbjingce_expansions");
      const gainMap = /* @__PURE__ */ new Map();
      let i = 0;
      while (true) {
        if (gainMap.size >= 3) {
          break;
        }
        const dialog = ["\u8BF7\u9009\u62E9\u4E00\u5F20\u724C\u9884\u6D4B\uFF08\u6309\u53D6\u6D88\u91CD\u7F6E\u9884\u6D4B\uFF09", [cards2, "card"]];
        const next = player.chooseButton({
          createDialog: dialog,
          filterButton(button) {
            return !get.event().gainMap.has(button.link);
          }
        }).set("gainMap", gainMap);
        const { links, bool } = await next.forResult();
        if (bool) {
          const { control } = await player.chooseControl({ controls: ["\u88AB\u4E00\u540D\u89D2\u8272\u83B7\u5F97", "\u4E0D\u88AB\u4EFB\u4F55\u89D2\u8272\u83B7\u5F97"] }).set("prompt", `\u9884\u6D4B${get.translation(links[0])}\u7684\u53BB\u5411`).set("ai", () => {
            const { controls } = get.event();
            return controls.randomGet();
          }).forResult();
          i++;
          if (control === "\u88AB\u4E00\u540D\u89D2\u8272\u83B7\u5F97") {
            const {
              targets: [target]
            } = await player.chooseTarget({ prompt: `\u9884\u6D4B${get.translation(links[0])}\u88AB\u8C01\u83B7\u5F97`, forced: true }).set("ai", (target2) => {
              return Math.random();
            }).forResult();
            gainMap.set(links[0], [target, i]);
          } else {
            gainMap.set(links[0], ["none", i]);
          }
        } else {
          gainMap.clear();
        }
      }
      event.result = {
        bool: true,
        cost_data: gainMap
      };
    },
    async content(event, trigger, player) {
      const { cost_data: gainMap } = event;
      player.storage[event.name] = gainMap;
      const cards2 = Array.from(gainMap.keys());
      const cardPile = ui.cardPile.childNodes;
      for (const [index, card] of cards2.entries()) {
        const next = player.lose({ cards: [card], position: ui.cardPile });
        next.insert_index = () => {
          const { length } = cardPile;
          const num = Math.min(3 * (index + 1) - 1, length);
          return ui.cardPile.childNodes[num];
        };
        await next;
      }
    },
    group: ["sbjingce_expansions", "sbjingce_check"],
    subSkill: {
      expansions: {
        audio: ["sbjingce1.mp3", "sbjingce2.mp3"],
        trigger: { player: "phaseBegin" },
        mark: true,
        intro: {
          content: "expansion",
          markcount: "expansion"
        },
        filter(event, player) {
          return !player.countExpansions("sbjingce_expansions");
        },
        forced: true,
        async content(event, trigger, player) {
          const { sbjingce: storage } = player.storage;
          if (storage) {
            delete player.storage.sbjingce;
            while (true) {
              if (storage.size === 0) {
                break;
              }
              const index = Array.from(storage.keys())[0];
              const arr = storage.get(index);
              if (arr[0] === "none") {
                player.storage.sbjingceCount++;
                player.logSkill("sbjingce", null, null, null, player.storage.sbjingceCount >= 6 ? [get.rand(7, 8)] : [get.rand(3, 4)]);
                await player.draw(arr[1]);
              }
              storage.delete(index);
            }
          }
          const cards2 = get.cards(3);
          const next = player.addToExpansion({ cards: cards2, source: player, animate: "draw" });
          next.gaintag.add("sbjingce_expansions");
          await next;
        }
      },
      check: {
        trigger: { global: ["equipAfter", "addJudgeAfter", "gainAfter", "addToExpansionAfter"] },
        forced: true,
        popup: false,
        filter(event, player) {
          const { sbjingce: storage } = player.storage;
          if (!storage) {
            return false;
          }
          const cards2 = [];
          cards2.addArray(event.cards);
          for (const card of cards2) {
            if (storage.has(card)) {
              return true;
            }
          }
        },
        async content(event, trigger, player) {
          const { sbjingce: storage } = player.storage;
          const cards2 = [];
          cards2.addArray(trigger.cards);
          for (const card of cards2) {
            if (storage.has(card)) {
              if (storage.get(card)[0] === trigger.player) {
                player.storage.sbjingceCount++;
                player.logSkill("sbjingce", null, null, null, player.storage.sbjingceCount >= 6 ? [get.rand(7, 8)] : [get.rand(3, 4)]);
                await player.draw(storage.get(card)[1]);
              } else {
                player.logSkill("sbjingce", null, null, null, player.storage.sbjingceCount >= 7 ? [9] : [get.rand(5, 6)]);
                player.storage.sbjingceCount = 0;
              }
              storage.delete(card);
            }
          }
        }
      }
    }
  },
  // 谋张辽
  sbtuxi: {
    audio: 2,
    trigger: {
      player: "gainAfter",
      global: "loseAsyncAfter"
    },
    filter(event, player) {
      if (player !== _status.currentPhase || event.getParent("sbtuxi").player === player) {
        return false;
      }
      return event.getg(player).length;
    },
    get usable() {
      return 2;
    },
    async cost(event, trigger, player) {
      const cards2 = trigger.getg(player).filter((i) => get.owner(i) === player);
      event.result = await player.chooseCard({
        prompt: get.prompt(event.name.slice(0, -5)),
        prompt2: "\u5C06\u672C\u6B21\u83B7\u5F97\u7684\u4EFB\u610F\u5F20\u724C\u7F6E\u4E8E\u5F03\u724C\u5806\uFF0C\u7136\u540E\u83B7\u5F97\u81F3\u591A\u7B49\u91CF\u540D\u5176\u4ED6\u89D2\u8272\u7684\u5404\u4E00\u5F20\u624B\u724C",
        filterCard: (card) => get.event().cards.includes(card),
        selectCard: [1, cards2.length],
        allowChooseAll: true
      }).set("ai", (card) => {
        const player2 = get.player();
        const targets = game.filterPlayer((current) => player2 !== current && current.countGainableCards(player2, "h") && get.effect(current, { name: "shunshou_copy2" }, player2, player2) > 0);
        if (ui.selected.cards.length > targets.length) {
          return 0;
        }
        return 6.5 - get.value(card);
      }).set("cards", cards2).forResult();
    },
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      const num = cards2.length;
      await player.loseToDiscardpile({ cards: cards2 });
      if (!game.hasPlayer((current) => player !== current && current.countGainableCards(player, "h"))) {
        return;
      }
      const { bool, targets } = await player.chooseTarget({
        prompt: `\u83B7\u5F97\u81F3\u591A${get.cnNumber(num)}\u540D\u5176\u4ED6\u89D2\u8272\u7684\u5404\u4E00\u5F20\u624B\u724C`,
        filterTarget: (card, player2, target) => player2 !== target && target.countGainableCards(player2, "h"),
        selectTarget: [1, num],
        forced: true
      }).set("ai", (target) => {
        const player2 = get.player();
        return get.effect(target, { name: "shunshou_copy2" }, player2, player2);
      }).forResult();
      if (bool) {
        await player.gainMultiple(targets.sortBySeat());
      }
    }
  },
  sbdengfeng: {
    audio: 2,
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    filter(event, player) {
      return game.hasPlayer((current) => player !== current);
    },
    async cost(event, trigger, player) {
      const { bool, targets, links } = await player.chooseButtonTarget({
        createDialog: [
          `###${get.prompt(event.skill)}###\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5E76\u6267\u884C\u4E00\u9879`,
          [
            [
              ["equip", "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u5176\u88C5\u5907\u533A\u91CC\u7684\u81F3\u591A\u4E24\u5F20\u724C"],
              ["sha", "\u83B7\u5F97\u724C\u5806\u91CC\u7684\u4E00\u5F20\u3010\u6740\u3011"],
              ["all", "\u80CC\u6C34\uFF01\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u6267\u884C\u6240\u6709\u9009\u9879"]
            ],
            "textbutton"
          ]
        ],
        complexSelect: true,
        filterButton(button) {
          if (button.link === "equip" && !game.hasPlayer((current) => {
            return current !== get.player() && current.countCards("e");
          })) {
            return false;
          }
          return true;
        },
        filterTarget(card, player2, target) {
          var _a;
          if (((_a = ui.selected.buttons[0]) == null ? void 0 : _a.link) === "equip") {
            return target.countCards("e") && target !== player2;
          }
          return target !== player2;
        },
        ai1(button) {
          const { player: player2 } = get.event();
          const bool1 = game.hasPlayer((current) => {
            const es = current.getCards("e");
            const att = get.attitude(player2, current);
            return current !== player2 && es.some((card) => {
              if (att > 0) {
                return get.equipValue(card, current) <= 4;
              }
              return get.equipValue(card, current) > 7;
            });
          });
          let num = 0;
          if (bool1 && ["all", "equip"].includes(button.link)) {
            num++;
          }
          const bool2 = !player2.countCards("hs", { name: "sha" }) || player2.hasSkill("sbtuxi");
          if (bool2 && ["all", "sha"].includes(button.link)) {
            num++;
          }
          if (player2.getHp() <= 2 && get.effect(player2, { name: "losehp" }, player2, player2) <= 0) {
            if (button.link === "all") {
              num = 0;
            }
          }
          return num;
        },
        ai2(target) {
          const player2 = get.player();
          const att = get.attitude(player2, target);
          const es = target.getCards("e");
          if (es.some((card) => get.equipValue(card, target) <= 4) && att > 0 || es.some((card) => get.equipValue(card, target) > 7) && att < 0) {
            return 10;
          }
          return 1;
        }
      }).forResult();
      event.result = {
        bool,
        targets,
        cost_data: links
      };
    },
    async content(event, trigger, player) {
      const {
        cost_data: [control],
        targets: [target]
      } = event;
      if (["equip", "all"].includes(control) && target.countCards("e")) {
        const { cards: cards2 } = await player.choosePlayerCard({ target, forced: true, position: "e", prompt: `\u9009\u62E9${get.translation(target)}\u7684\u81F3\u591A\u4E24\u5F20\u88C5\u5907\u724C\u4EE4\u5176\u83B7\u5F97\u4E4B`, selectButton: [1, 2] }).forResult();
        if (cards2 == null ? void 0 : cards2.length) {
          await target.gain({ cards: cards2, animate: "gain2" });
        }
      }
      if (["sha", "all"].includes(control)) {
        const card = get.cardPile2((card2) => card2.name === "sha");
        if (card) {
          await player.gain({ cards: [card], animate: "gain2" });
        }
      }
      if (control === "all") {
        await player.loseHp();
      }
    }
  },
  // 谋郭嘉
  sbtiandu: {
    zhuanhuanji: true,
    mark: true,
    marktext: "\u262F",
    intro: {
      content(storage) {
        return `\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C${storage ? "\u4F60\u8FDB\u884C\u5224\u5B9A\u5E76\u83B7\u5F97\u5224\u5B9A\u724C\uFF0C\u7136\u540E\u82E5\u5224\u5B9A\u7ED3\u679C\u4E0E\u4F60\u672C\u5C40\u6E38\u620F\u56E0\u3016\u5929\u5992\u3017\u5F03\u7F6E\u7684\u724C\u82B1\u8272\u76F8\u540C\uFF0C\u4F60\u53D7\u52301\u70B9\u65E0\u6765\u6E90\u4F24\u5BB3\u3002" : "\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E24\u5F20\u624B\u724C\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u666E\u901A\u9526\u56CA\u724C"}`;
      }
    },
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player, name) {
      const storage = player.storage.sbtiandu;
      if (storage) {
        return true;
      }
      return player.countCards("h", (card) => _status.connectMode || lib.filter.cardDiscardable(card, player)) > 1;
    },
    async cost(event, trigger, player) {
      const skillName = event.name.slice(0, -5);
      const storage = player.storage[skillName];
      if (storage) {
        event.result = {
          bool: true
        };
      } else {
        event.result = await player.chooseToDiscard({ prompt: get.prompt(skillName), prompt2: "\u5F03\u7F6E\u4E24\u5F20\u624B\u724C\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u666E\u901A\u9526\u56CA\u724C", position: "h", selectCard: 2, chooseonly: true }).set("ai", (card) => {
          const player2 = get.player();
          const list = get.inpileVCardList((info) => {
            if (info[0] !== "trick") {
              return false;
            }
            const cardx = { name: info[2], nature: info[3], isCard: true };
            return player2.hasUseTarget(cardx) || get.info(cardx).notarget && lib.filter.cardEnabled(cardx, player2);
          });
          if (!list.length) {
            return 0;
          }
          if (player2.getStorage("sbtiandu_record").includes(get.suit(card, player2))) {
            return 1;
          }
          return 6 - get.value(card);
        }).forResult();
      }
    },
    async content(event, trigger, player) {
      const { name: skillName, cards: cards2 } = event;
      player.changeZhuanhuanji(skillName);
      if (cards2 == null ? void 0 : cards2.length) {
        await player.discard({ cards: cards2 });
      }
      const storage = player.storage[skillName];
      const record = player.getStorage(`${skillName}_record`);
      if (storage) {
        const suits = cards2.map((card) => get.suit(card, player)).toUniqued();
        if (suits.some((suit) => !record.includes(suit))) {
          player.addSkill(`${skillName}_record`);
          player.markAuto(
            `${skillName}_record`,
            suits.filter((suit) => !record.includes(suit))
          );
          lib.skill[skillName].subSkill.record.init(player, `${skillName}_record`);
        }
        const list = get.inpileVCardList((info) => {
          if (info[0] !== "trick") {
            return false;
          }
          const card = { name: info[2], nature: info[3], isCard: true };
          return player.hasUseTarget(card) || get.info(card).notarget && lib.filter.cardEnabled(card, player);
        });
        if (!list.length) {
          return;
        }
        const { bool, links } = await player.chooseButton({ createDialog: ["\u5929\u5992\uFF1A\u89C6\u4E3A\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u9526\u56CA\u724C", [list, "vcard"]] }).set("ai", (button) => {
          const player2 = get.player();
          const { link } = button;
          return player2.getUseValue({ name: link[2], nature: link[3] });
        }).forResult();
        if (bool) {
          await player.chooseUseTarget({ card: { name: links[0][2], nature: links[0][3], isCard: true }, forced: true });
        }
      } else {
        const judgeEvent = player.judge({ judge: (card) => 1 });
        judgeEvent.judge2 = (result) => result.bool;
        judgeEvent.set("callback", async (event2) => {
          if (get.position(event2.card, true) === "o") {
            await player.gain({ cards: [event2.card], animate: "gain2" });
          }
          if (record.includes(event2.judgeResult.suit)) {
            await player.damage("nosource");
          }
        });
        await judgeEvent;
      }
    },
    getSuits(player) {
      const cards2 = player.getAllHistory("lose", (evt) => evt.getParent(2).name === "sbtiandu").map((evt) => evt.cards2).flat();
      return cards2.map((card) => get.suit(card, player)).toUniqued();
    },
    init(player, skill) {
      const info = get.info(skill).getSuits(player);
      if (info.length) {
        player.addSkill(`${skill}_record`);
        player.markAuto(`${skill}_record`, info);
      }
    },
    onremove(player, skill) {
      player.removeSkill(`${skill}_record`);
    },
    subSkill: {
      record: {
        charlotte: true,
        init(player, skill) {
          const info = get.info("sbtiandu").getSuits(player);
          player.addTip(skill, get.translation(skill) + info.reduce((str, suit) => str + get.translation(suit), ""));
        },
        onremove(player, skill) {
          delete player.storage[skill];
          player.removeTip(skill);
        },
        intro: { content: "\u672C\u5C40\u6E38\u620F\u5DF2\u56E0\u3010\u5929\u5992\u3011\u5F03\u7F6E\u8FC7$\u82B1\u8272" }
      }
    }
  },
  sbyiji: {
    audio: 2,
    trigger: { player: ["damageEnd", "dying"] },
    filter(event, player, name) {
      if (event.name === "damage") {
        return event.num > 0;
      }
      return game.getRoundHistory("everything", (evt) => evt.name === "dying" && evt.player === player).indexOf(event) === 0;
    },
    frequent: true,
    async content(event, trigger, player) {
      var _a, _b;
      const mode = get.mode();
      const name = trigger.name;
      const yiji = mode === "identity" || mode === "doudizhu" && name === "dying";
      let num = name === "damage" || !["identity", "doudizhu"].includes(mode) ? 2 : 1;
      const next = player.draw(num);
      if (yiji) {
        next.gaintag = ["sbyiji"];
      }
      await next;
      if (!game.hasPlayer((target) => target !== player) || !player.hasCard((card) => !yiji || card.hasGaintag("sbyiji"), "h")) {
        return;
      }
      if (_status.connectMode) {
        game.broadcastAll(() => _status.noclearcountdown = true);
      }
      const given_map = [];
      while (num > 0 && player.hasCard((card) => {
        if (card.hasGaintag("olsujian_given")) {
          return false;
        }
        return !yiji || card.hasGaintag("sbyiji");
      }, "h") && game.hasPlayer((target) => target !== player)) {
        const result = await player.chooseCardTarget({
          filterCard(card, player2) {
            if (card.hasGaintag("olsujian_given")) {
              return false;
            }
            return !get.event().yiji || card.hasGaintag("sbyiji");
          },
          selectCard: [1, num],
          filterTarget: lib.filter.notMe,
          prompt: "\u9057\u8BA1\uFF1A\u8BF7\u9009\u62E9\u8981\u5206\u914D\u7684\u5361\u724C\u548C\u76EE\u6807",
          prompt2: `\uFF08\u8FD8\u53EF\u5206\u914D${num}\u5F20\uFF09`,
          ai1(card) {
            return !ui.selected.cards.length && card.name === "du" ? 1 : 0;
          },
          ai2(target) {
            const player2 = get.event().player;
            const card = ui.selected.cards[0];
            if (card) {
              return get.value(card, target) * get.attitude(player2, target);
            }
            return 0;
          },
          yiji,
          position: "eh".slice(-1 + (!["identity", "doudizhu"].includes(mode) && name === "dying"))
          //三若为，怎么若都为构思
        }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) && ((_b = result == null ? void 0 : result.targets) == null ? void 0 : _b.length)) {
          const { cards: cards2 } = result;
          num -= cards2.length;
          const target = result.targets[0];
          if (given_map.some((i) => i[0] === target)) {
            given_map[given_map.indexOf(given_map.find((i) => i[0] === target))][1].addArray(cards2);
          } else {
            given_map.push([target, cards2]);
          }
          player.addGaintag(cards2, "olsujian_given");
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
      if (yiji) {
        player.removeGaintag("sbyiji");
      }
      if (given_map.length) {
        await game.loseAsync({
          gain_list: given_map,
          player,
          cards: given_map.slice().flatMap((list) => list[1]),
          giver: player,
          animate: "giveAuto"
        }).setContent("gaincardMultiple");
      }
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
            if (target.hp >= 4) {
              return [1, 2];
            }
            if (target.hp === 3) {
              return [1, 1.5];
            }
            if (target.hp === 2) {
              return [1, 0.5];
            }
          }
        }
      }
    }
  },
  //诸葛瑾
  sbhuanshi: {
    audio: 2,
    trigger: { global: "judge" },
    check: () => true,
    async content(event, trigger, player) {
      var _a, _b;
      let cardsx = get.cards(1, true).map((card) => {
        const cardx = game.createFakeCards(card)[0];
        cardx.preCard = card;
        return cardx;
      });
      if (cardsx.length) {
        player.directgains(cardsx, null, "sbhuanshi_tag");
      }
      const result = await player.chooseCard({
        prompt: `\u7F13\u91CA\uFF1A${get.translation(trigger.player)}\u7684${trigger.judgestr || ""}\u5224\u5B9A\u4E3A${get.translation(trigger.player.judging[0])}\uFF0C\u662F\u5426\u6253\u51FA\u724C\u5806\u9876\u7684\u724C\u66FF\u4EE3\u4E4B\u6216\u6253\u51FA\u4E00\u5F20\u624B\u724C\u66FF\u6362\u4E4B\uFF1F`,
        position: "hs",
        filterCard: (card) => {
          const player2 = get.player();
          const mod2 = game.checkMod(card, player2, "unchanged", "cardEnabled2", player2);
          if (mod2 !== "unchanged") {
            return mod2;
          }
          const mod = game.checkMod(card, player2, "unchanged", "cardRespondable", player2);
          if (mod !== "unchanged") {
            return mod;
          }
          return true;
        }
      }).set("ai", (card) => {
        const trigger2 = _status.event.getTrigger();
        const player2 = _status.event.player;
        const judging = _status.event.judging;
        const result2 = trigger2.judge(card) - trigger2.judge(judging);
        const attitude = get.attitude(player2, trigger2.player);
        if (attitude === 0 || result2 === 0) {
          return 0;
        }
        if (get.event().pile.includes(card)) {
          return attitude > 0 ? result2 : -result2;
        }
        if (attitude > 0) {
          return result2 - get.value(card) * 0.3;
        } else {
          return -result2 - get.value(card) * 0.3;
        }
      }).set("judging", trigger.player.judging[0]).set("pile", cardsx).forResult();
      let cards2 = [];
      if ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) {
        cards2 = result.cards;
        cardsx = player.getCards("s", (card) => card.hasGaintag("sbhuanshi_tag"));
        if (cardsx.length) {
          if (cards2) {
            cards2 = cards2.map((card) => {
              if (cardsx.includes(card)) {
                return card.preCard;
              }
              return card;
            });
          }
        }
      } else {
        game.deleteFakeCards(cardsx);
        return;
      }
      game.deleteFakeCards(cardsx);
      const bool = ((_b = result == null ? void 0 : result.cards) == null ? void 0 : _b.length) && !result.cards[0].hasGaintag("sbhuanshi_tag");
      const next = player.respond({ cards: cards2, skill: event.name, highlight: true, noOrdering: true });
      await next;
      cards2 = next.cards;
      if (!(cards2 == null ? void 0 : cards2.length)) {
        return;
      }
      if (trigger.player.judging[0].clone) {
        trigger.player.judging[0].clone.classList.remove("thrownhighlight");
        game.broadcast((card) => {
          if (card.clone) {
            card.clone.classList.remove("thrownhighlight");
          }
        }, trigger.player.judging[0]);
        game.addVideo("deletenode", player, get.cardsInfo([trigger.player.judging[0].clone]));
      }
      if (bool) {
        await player.gain({ cards: trigger.player.judging, animate: "gain2" });
      } else {
        await game.cardsDiscard(trigger.player.judging);
      }
      trigger.player.judging[0] = cards2[0];
      trigger.orderingCards.addArray(cards2);
      game.log(trigger.player, "\u7684\u5224\u5B9A\u724C\u6539\u4E3A", cards2[0]);
      await game.delay(2);
    },
    locked: false,
    mod: {
      cardRespondable(card, player) {
        var _a, _b;
        if (!card.preCard) {
          return;
        }
        return ((_b = (_a = _status.event) == null ? void 0 : _a.getParent()) == null ? void 0 : _b.name) === "sbhuanshi";
      }
    },
    ai: {
      rejudge: true,
      tag: { rejudge: 1 }
    }
  },
  sbhongyuan: {
    audio: 2,
    trigger: {
      global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    chargeSkill: 3,
    init(player) {
      player.addCharge(1, false);
    },
    getIndex(event, player) {
      var _a;
      if (!player.countCharge()) {
        return [];
      }
      const list = [];
      if (event.getg && ((_a = event.getg(player)) == null ? void 0 : _a.length) > 1) {
        list.push([player, "gain"]);
      }
      if (!event.getl) {
        return list;
      }
      for (const target of game.players) {
        const evt = event.getl(target);
        if (!evt || !evt.cards2 || !evt.cards2.length) {
          continue;
        }
      }
      return game.filterPlayer((current) => {
        var _a2;
        if (current === player) {
          return event.getg && ((_a2 = event.getg(player)) == null ? void 0 : _a2.length) > 1;
        }
        if (!event.getl) {
          return false;
        }
        const evt = event.getl(current);
        if (!evt || !evt.cards2) {
          return false;
        }
        return evt.cards2.length > 1;
      }).sortBySeat();
    },
    filter(event, player) {
      return player.countCharge();
    },
    async cost(event, trigger, player) {
      const target = event.indexedData;
      if (target === player) {
        event.result = await player.chooseTarget({ selectTarget: [1, 2], prompt: get.prompt(event.skill), prompt2: "\u4EE4\u81F3\u591A\u4E24\u540D\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C" }).set("ai", (target2) => {
          const player2 = get.player();
          return get.effect(target2, { name: "draw" }, player2, player2);
        }).forResult();
        event.result.cost_data = "gain";
      } else {
        event.result = await player.chooseBool({ prompt: get.prompt(event.skill, target), prompt2: "\u4EE4\u5176\u6478\u4E24\u5F20\u724C" }).set("choice", get.effect(target, { name: "draw" }, player, player) > 0).forResult();
        event.result.targets = [target];
        event.result.cost_data = "lose";
      }
    },
    async content(event, trigger, player) {
      player.removeCharge();
      if (event.cost_data === "gain") {
        const targets = event.targets;
        await game.asyncDraw(targets);
      } else {
        const target = event.targets[0];
        await target.draw(2);
      }
    },
    subSkill: {
      init: {
        audio: "sbhongyuan",
        trigger: {
          player: "enterGame",
          global: "phaseBefore"
        },
        filter(event, player) {
          if (!player.countCharge(true)) {
            return false;
          }
          return event.name !== "phase" || game.phaseNumber === 0;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          player.addCharge();
        }
      }
    },
    ai: {
      combo: "sbmingzhe"
    }
  },
  sbmingzhe: {
    audio: 2,
    trigger: {
      player: "loseAfter",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    locked: true,
    filter(event, player) {
      var _a;
      if (player === _status.currentPhase) {
        return false;
      }
      if (player.countMark("sbmingzhe_used") >= 2) {
        return false;
      }
      const evt = event.getl(player);
      return (_a = evt.cards2) == null ? void 0 : _a.length;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({ prompt: get.prompt2(event.skill), forced: true }).set("ai", (target) => {
        const player2 = get.player();
        let eff = get.effect(target, { name: "draw" }, player2, player2);
        if (target.countCharge(true) > 0) {
          eff *= 2.1;
        }
        return eff;
      }).forResult();
    },
    async content(event, trigger, player) {
      player.addTempSkill("sbmingzhe_used", "roundStart");
      player.addMark("sbmingzhe_used", 1, false);
      const target = event.targets[0];
      const cards2 = trigger.getl(player).cards2;
      if (target.countCharge(true)) {
        target.addCharge();
      }
      if (cards2.some((card) => get.type(card) !== "basic")) {
        await target.draw(2);
      }
    },
    ai: {
      effect: {
        player(card, player, target) {
          if (player === _status.currentPhase || player.countMark("sbmingzhe_used") >= 2) {
            return;
          }
          if (typeof card === "object" && get.position(card) === "h") {
            return [1, 1];
          }
        },
        target(card, player, target) {
          if (target === _status.currentPhase || target.countMark("sbmingzhe_used") >= 2) {
            return;
          }
          if (get.tag(card, "lose") || get.tag(card, "discard")) {
            return [1, 1];
          }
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
  //贾诩
  sbwansha: {
    audio: 2,
    trigger: { global: "dying" },
    filter(event, player) {
      const position = player.storage.sbwansha ? "hej" : "h";
      return event.player.countCards(position) && player.countMark("sbwansha_used") < 2;
    },
    check(event, player) {
      return get.attitude(player, event.player) <= 0;
    },
    logTarget: "player",
    //round: 1,
    async content(event, trigger, player) {
      var _a, _b;
      player.addTempSkill(`${event.name}_used`, "roundStart");
      player.addMark(`${event.name}_used`, 1, false);
      const target = trigger.player;
      const position = player.storage.sbwansha ? "hej" : "h";
      const num = 3;
      const prompt = `\u9009\u62E9\u5176\u4E2D\u3007\u81F3${get.cnNumber(num)}\u5F20\u724C`;
      let result;
      result = await player.choosePlayerCard({ target, position, selectButton: [0, num], forced: true, prompt, visible: true }).forResult();
      const { cards: cards2 } = result;
      if (game.hasPlayer((current) => current !== target)) {
        result = await target.chooseControl().set("choiceList", [`\u4EE4${get.translation(player)}\u5C06${player === target ? get.translation(cards2) : "\u5176\u9009\u62E9\u7684\u724C"}\u5206\u914D\u7ED9\u5176\u4ED6\u89D2\u8272`, `\u5F03\u7F6E\u6240\u6709\u672A\u88AB${get.translation(player)}\u9009\u62E9\u7684\u724C`]).set("ai", () => {
          return get.event().goon ? 0 : 1;
        }).set(
          "goon",
          (() => {
            const att = get.sgnAttitude(target, player);
            const hs = target.countCards(position);
            if (att > 0 || hs > 5) {
              return true;
            }
            if (hs < 2) {
              return false;
            }
            let num2;
            if (att === 0) {
              num2 = Math.min(hs, 2);
              return hs > 2 * num2;
            }
            num2 = Math.min(hs, 0.5 + 1.2 * Math.random());
            return hs > 3 * num2;
          })()
        ).forResult();
      } else {
        result = { index: 1 };
      }
      if ((result == null ? void 0 : result.index) === 0 && cards2.length) {
        if (_status.connectMode) {
          game.broadcastAll(() => _status.noclearcountdown = true);
        }
        const given_map = {};
        while (cards2.length && game.hasPlayer((current) => current !== target)) {
          let result2;
          if (cards2.length === 1) {
            result2 = { bool: true, links: cards2.slice() };
          } else {
            result2 = await player.chooseCardButton("\u5B8C\u6740\uFF1A\u8BF7\u9009\u62E9\u8981\u5206\u914D\u7684\u724C", cards2, [1, cards2.length], true).set("ai", (button) => {
              if (!ui.selected.buttons.length) {
                return get.buttonValue(button);
              }
              return 0;
            }).forResult();
          }
          if ((_a = result2 == null ? void 0 : result2.links) == null ? void 0 : _a.length) {
            const gives = result2.links;
            result2 = await player.chooseTarget({
              prompt: `\u9009\u62E9\u83B7\u5F97${get.translation(gives)}\u7684\u89D2\u8272`,
              forced: true,
              filterTarget: (card, player2, target2) => target2 !== get.event().getTrigger().player
            }).set("ai", (target2) => {
              return get.attitude(get.event().player, target2) * get.sgn(get.sgn(get.event().goon) + 0.5);
            }).set(
              "goon",
              gives.reduce((sum, card) => sum + get.value(card), 0)
            ).forResult();
            if ((result2 == null ? void 0 : result2.bool) && ((_b = result2 == null ? void 0 : result2.targets) == null ? void 0 : _b.length)) {
              cards2.removeArray(gives);
              const id = result2.targets[0].playerid;
              if (!given_map[id]) {
                given_map[id] = [];
              }
              given_map[id].addArray(gives);
            } else {
              break;
            }
          } else {
            break;
          }
        }
        if (_status.connectMode) {
          game.broadcastAll(() => delete _status.noclearcountdown);
        }
        const list = [];
        for (const i in given_map) {
          const source = (_status.connectMode ? lib.playerOL : game.playerMap)[i];
          player.line(source, "green");
          game.log(source, "\u83B7\u5F97\u4E86", given_map[i]);
          list.push([source, given_map[i]]);
        }
        await game.loseAsync({
          gain_list: list,
          giver: player,
          animate: "draw"
        }).setContent("gaincardMultiple");
      } else if ((result == null ? void 0 : result.index) === 1) {
        const discard = target.getCards(position).removeArray(cards2);
        if (discard.length) {
          await target.discard({ cards: discard });
        }
      }
    },
    global: "sbwansha_global",
    subSkill: {
      used: {
        onremove: true,
        charlotte: true,
        intro: {
          content: "\u672C\u8F6E\u5DF2\u53D1\u52A8#\u6B21"
        }
      },
      global: {
        mod: {
          cardEnabled(card, player) {
            const source = _status.currentPhase;
            if (card.name === "tao" && (source == null ? void 0 : source.isIn()) && source !== player && source.hasSkill("sbwansha") && !player.isDying()) {
              return false;
            }
          },
          cardSavable(card, player) {
            const source = _status.currentPhase;
            if (card.name === "tao" && (source == null ? void 0 : source.isIn()) && source !== player && source.hasSkill("sbwansha") && !player.isDying()) {
              return false;
            }
          }
        }
      }
    }
  },
  sbluanwu: {
    audio: 4,
    logAudio: () => 2,
    inherit: "luanwu",
    async contentBefore(event, trigger, player) {
      player.addTempSkill(`${event.skill}_add`);
      player.awakenSkill(event.skill);
    },
    async content(event, trigger, player) {
      const { target } = event;
      const result = await target.chooseToUse({
        prompt: "\u4E71\u6B66\uFF1A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u6216\u5931\u53BB1\u70B9\u4F53\u529B",
        filterCard: (card, player2, event2) => {
          if (get.name(card) !== "sha") {
            return false;
          }
          return lib.filter.filterCard(card, player2, event2);
        },
        filterTarget: (card, player2, target2) => {
          if (player2 === target2 || target2 === get.event().targetx) {
            return false;
          }
          const dist = get.distance(player2, target2);
          if (dist > 1) {
            if (game.hasPlayer((current) => current !== player2 && get.distance(player2, current) < dist)) {
              return false;
            }
          }
          return lib.filter.filterTarget(card, player2, target2);
        }
      }).set("ai2", (...args) => get.effect_use(...args) - get.event().effect).set("effect", get.effect(target, { name: "losehp" }, target, target)).set("addCount", false).set("targetx", player).forResult();
      if (!(result == null ? void 0 : result.bool)) {
        await target.loseHp();
      }
    },
    subSkill: {
      add: {
        audio: ["sbluanwu3.mp3", "sbluanwu4.mp3"],
        trigger: { global: "loseHpEnd" },
        filter(event, player) {
          if (event.getParent().name !== "sbluanwu") {
            return false;
          }
          return ["sbwansha", "sbweimu"].some((skill) => player.hasSkill(skill, null, null, false) && !player.storage[skill]);
        },
        async cost(event, trigger, player) {
          const choices = [];
          const list = ["sbwansha", "sbweimu"];
          const choiceList = ["\u4FEE\u6539\u3010\u5B8C\u6740\u3011", "\u4FEE\u6539\u3010\u5E37\u5E55\u3011"];
          for (let i = 0; i < 2; i++) {
            if (!player.hasSkill(list[i], null, null, false) || player.storage[list[i]]) {
              choiceList[i] = `<span style="opacity:0.5;">${choiceList[i]}</span>`;
            } else {
              choices.push(`\u9009\u9879${get.cnNumber(i + 1, true)}`);
            }
          }
          const { control } = await player.chooseControl({ controls: [...choices, "cancel2"] }).set("choiceList", choiceList).set("prompt", get.prompt(event.name.slice(0, -5))).set("ai", () => {
            const choices2 = get.event().controls.slice().remove("cancel2");
            return choices2.randomGet();
          }).forResult();
          event.result = {
            bool: control !== "cancel2",
            cost_data: control
          };
        },
        async content(event, trigger, player) {
          const list = ["sbwansha", "sbweimu"];
          const index = ["\u9009\u9879\u4E00", "\u9009\u9879\u4E8C"].indexOf(event.cost_data);
          player.storage[list[index]] = true;
        }
      }
    },
    derivation: ["sbwansha_rewrite", "sbweimu_rewrite"]
  },
  sbwansha_rewrite: { nopop: true },
  sbweimu_rewrite: {
    locked: true,
    nopop: true
  },
  sbweimu: {
    audio: 4,
    trigger: {
      player: "addJudgeBefore",
      target: "useCardToTarget",
      global: "roundStart"
    },
    logAudio: (index) => typeof index === "number" ? `sbweimu${index}.mp3` : 4,
    filter(event, player) {
      if (event.name === "useCardToTarget") {
        return get.type(event.card, null, false) === "trick" && get.color(event.card) === "black";
      }
      if (event.name === "addJudge") {
        return get.color(event.card) === "black";
      }
      if (!player.storage.sbweimu) {
        return false;
      }
      return Array.from(ui.discardPile.childNodes).some((card) => get.info("sbweimu").filterCardx(card));
    },
    filterCardx(card) {
      return get.subtype(card) === "equip2" || get.type(card) === "trick" && get.color(card) === "black";
    },
    forced: true,
    popup: false,
    async content(event, trigger, player) {
      if (trigger.name === "useCardToTarget" || trigger.name === "addJudge") {
        player.logSkill("sbweimu", null, null, null, [get.rand(1, 2)]);
      } else {
        player.logSkill("sbweimu", null, null, null, [get.rand(3, 4)]);
      }
      if (trigger.name === "useCardToTarget") {
        trigger.targets.remove(player);
        trigger.getParent().triggeredTargets2.remove(player);
        trigger.untrigger();
      } else if (trigger.name === "addJudge") {
        trigger.cancel();
        const owner = get.owner(trigger.card);
        if (owner == null ? void 0 : owner.getCards("hej").includes(trigger.card)) {
          await owner.lose({ cards: [trigger.card], position: ui.discardPile });
        } else {
          await game.cardsDiscard(trigger.card);
        }
        game.log(trigger.card, "\u8FDB\u5165\u4E86\u5F03\u724C\u5806");
      } else {
        const cards2 = Array.from(ui.discardPile.childNodes).filter((card) => get.info("sbweimu").filterCardx(card));
        await player.gain({ cards: [cards2.randomGet()], animate: "gain2" });
      }
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          if (get.type(card, "trick") === "trick" && get.color(card) === "black") {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  //韩当
  sbgongqi: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard({
        prompt: get.prompt(event.skill),
        prompt2: "\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u4EE4\u4F60\u672C\u9636\u6BB5\u4F7F\u7528\u724C\u65F6\uFF0C\u5176\u4ED6\u89D2\u8272\u53EA\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u4E0E\u4F60\u5F03\u7F6E\u7684\u724C\u989C\u8272\u76F8\u540C\u7684\u624B\u724C\u8FDB\u884C\u54CD\u5E94\u3002",
        position: "he",
        chooseonly: true
      }).set("ai", (card) => {
        const ind = get.event().colors.indexOf(get.color(card)) + 1;
        if (ind <= 0) {
          return 0;
        }
        return 1.5 + 2 * ind - get.value(card);
      }).set(
        "colors",
        (() => {
          if (!player.countCards("hs", (card) => player.hasValueTarget(card))) {
            return [];
          }
          const colors = Object.keys(lib.color);
          const infos = colors.map((color) => {
            return [
              color,
              game.filterPlayer().map((current) => {
                const att = get.attitude(player, current);
                return current.getCards("hes", (card) => {
                  if (get.color(card) !== color) {
                    return false;
                  }
                  if (current.hasUseTarget(card, false, false)) {
                    return false;
                  }
                  if (!lib.filter.cardEnabled(card, current, "forceEnable")) {
                    return false;
                  }
                  return true;
                }).map((card) => {
                  return get.value(card) * (att > 0 ? -0.2 : 1);
                }).reduce((p, c) => p + c, 0);
              })
            ];
          });
          infos.sort((a, b) => {
            return a[1] - b[1];
          });
          return infos.map((info) => info[0]);
        })()
      ).forResult();
    },
    locked: false,
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      await player.discard({ cards: cards2 });
      await game.delayx();
      player.addTempSkill("sbgongqi_effect", "phaseChange");
      player.markAuto("sbgongqi_effect", [get.color(cards2[0], player)]);
      player.line(game.filterPlayer());
      await game.delayx();
    },
    updateBlocker(player) {
      const list = [];
      const storage = player.storage.sbgongqi_block;
      if (storage == null ? void 0 : storage.length) {
        list.addArray(...storage.map((i) => i[1]));
      }
      player.storage.sbgongqi_blocker = list;
    },
    mod: {
      attackRange(player, num) {
        return num + 4;
      }
    },
    subSkill: {
      effect: {
        audio: "sbgongqi",
        trigger: {
          player: "useCard"
        },
        onremove: true,
        charlotte: true,
        forced: true,
        async content(event, trigger, player) {
          game.countPlayer((current) => {
            if (current === player) {
              return;
            }
            current.addTempSkill("sbgongqi_block", "phaseChange");
            if (!current.storage.sbgongqi_block) {
              current.storage.sbgongqi_block = [];
            }
            current.storage.sbgongqi_block.push([trigger.card, player.getStorage("sbgongqi_effect")]);
            lib.skill.sbgongqi.updateBlocker(current);
          });
        },
        intro: {
          content: "\u6240\u6709\u5176\u4ED6\u89D2\u8272\u53EA\u80FD\u4F7F\u7528\u6216\u6253\u51FA$\u7684\u624B\u724C\u54CD\u5E94\u4F60\u4F7F\u7528\u7684\u724C"
        }
      },
      block: {
        trigger: {
          player: ["damageBefore", "damageCancelled", "damageZero"],
          target: ["shaMiss", "useCardToExcluded", "useCardToEnd"],
          global: ["useCardEnd"]
        },
        forced: true,
        firstDo: true,
        popup: false,
        charlotte: true,
        onremove: ["sbgongqi_block", "sbgongqi_blocker"],
        filter(event, player) {
          const evt = event.getParent("useCard", true, true);
          if (evt && evt.effectedCount < evt.effectCount) {
            return false;
          }
          if (!event.card || !player.storage.sbgongqi_block) {
            return false;
          }
          return player.getStorage("sbgongqi_block").some((info) => {
            return info[0] === event.card;
          });
        },
        async content(event, trigger, player) {
          const storage = player.storage.sbgongqi_block;
          for (const item of storage.slice()) {
            if (item[0] === trigger.card) {
              storage.remove(item);
            }
          }
          if (!storage.length) {
            player.removeSkill("sbgongqi_block");
          } else {
            lib.skill.sbgongqi.updateBlocker(player);
          }
        },
        mod: {
          cardEnabled(card, player) {
            if (!player.storage.sbgongqi_blocker) {
              return;
            }
            const color = get.color(card);
            if (color === "none") {
              return;
            }
            const hs = player.getCards("h");
            const cards2 = [card];
            if (Array.isArray(card.cards)) {
              cards2.addArray(card.cards);
            }
            if (cards2.containsSome(...hs) && !player.storage.sbgongqi_blocker.includes(color)) {
              return false;
            }
          },
          cardRespondable(card, player) {
            if (!player.storage.sbgongqi_blocker) {
              return;
            }
            const color = get.color(card);
            if (color === "none") {
              return;
            }
            const hs = player.getCards("h");
            const cards2 = [card];
            if (Array.isArray(card.cards)) {
              cards2.addArray(card.cards);
            }
            const evt = _status.event;
            if (evt.name === "chooseToRespond" && cards2.containsSome(...hs) && !player.storage.sbgongqi_blocker.includes(color)) {
              return false;
            }
          }
        }
      }
    }
  },
  sbjiefan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget: true,
    async content(event, trigger, player) {
      const { target } = event;
      const targets = game.filterPlayer((current) => {
        return current.inRange(target);
      });
      const count = targets.length;
      if (!count) {
        target.chat("\u6CA1\u4EBA\u6253\u5F97\u5230\u6211\u5594\uFF01");
        return;
      }
      const controls = ["\u9009\u9879\u4E00", "\u9009\u9879\u4E8C", "\u80CC\u6C34\uFF01"];
      const { control } = await target.chooseControl({ controls }).set("choiceList", [`\u4EE4\u6240\u6709\u653B\u51FB\u8303\u56F4\u5185\u542B\u6709\u4F60\u7684\u89D2\u8272\u4F9D\u6B21\u5F03\u7F6E\u4E00\u5F20\u724C\uFF08${get.translation(targets)}\uFF09`, `\u4F60\u6478\u7B49\u540C\u4E8E\u653B\u51FB\u8303\u56F4\u5185\u542B\u6709\u4F60\u7684\u89D2\u8272\u6570\u7684\u724C\uFF08${get.cnNumber(count)}\u5F20\u724C\uFF09`, `\u80CC\u6C34\uFF01\u4EE4${get.translation(player)}\u7684\u3016\u89E3\u70E6\u3017\u5931\u6548\u76F4\u5230\u5176\u6740\u6B7B\u4E00\u540D\u89D2\u8272\uFF0C\u7136\u540E\u4F60\u4F9D\u6B21\u6267\u884C\u4E0A\u8FF0\u6240\u6709\u9009\u9879`]).set("ai", () => {
        return get.event().choice;
      }).set(
        "choice",
        (() => {
          const eff1 = targets.map((current) => {
            let position = "h";
            if (!current.countCards("h")) {
              position += "e";
            }
            return get.effect(current, { name: "guohe_copy", position }, target, target);
          }).reduce((p, c) => p + c, 0);
          const eff2 = get.effect(target, { name: "wuzhong" }, target) * count / 2;
          if (game.hasPlayer((current) => {
            const att1 = get.attitude(player, current);
            const att2 = get.attitude(target, current);
            if (att1 < 0 && att2 < 0) {
              return current.getHp() <= 1;
            }
            return false;
          }) && eff1 > 15 && eff2 > 0) {
            return "\u80CC\u6C34\uFF01";
          }
          if (eff1 > 3 * eff2) {
            return "\u9009\u9879\u4E00";
          }
          return "\u9009\u9879\u4E8C";
        })()
      ).forResult();
      game.log(target, "\u9009\u62E9\u4E86", `#g${control}`);
      if (control !== "\u9009\u9879\u4E8C") {
        for (const current of targets) {
          target.line(current, "thunder");
          await current.chooseToDiscard({ prompt: "\u89E3\u70E6\uFF1A\u8BF7\u5F03\u7F6E\u4E00\u5F20\u724C", position: "he", forced: true });
        }
      }
      if (control !== "\u9009\u9879\u4E00") {
        await target.draw(count);
      }
      if (control === "\u80CC\u6C34\uFF01") {
        player.tempBanSkill("sbjiefan", { source: "die" });
      }
    },
    ai: {
      order: 8,
      result: {
        target(player, target) {
          const targets = game.filterPlayer((current) => {
            return current.inRange(target);
          });
          return Math.min(2, targets.length) / 2;
        }
      }
    }
  },
  //公孙瓒
  sbyicong: {
    audio: 2,
    trigger: {
      global: "roundStart"
    },
    filter(event, player) {
      return player.countCharge();
    },
    chargeSkill: 4,
    init(player) {
      player.addCharge(2, false);
    },
    async cost(event, trigger, player) {
      const len = player.countCharge();
      const numbers = Array.from({ length: len }, (_, i) => get.cnNumber(i + 1, true));
      if (_status.connectMode) {
        game.broadcastAll(() => {
          _status.noclearcountdown = true;
        });
      }
      let result;
      let result2;
      while (true) {
        result = await player.chooseControl({ controls: [...numbers, "cancel2"] }).set("prompt", get.prompt(event.skill)).set("prompt2", "\u4F60\u53EF\u4EE5\u6D88\u8017\u4EFB\u610F\u70B9\u84C4\u529B\u503C\u5E76\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u4F60\u4E8E\u672C\u8F6E\u5185\u81F3\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB-1\uFF0C\u4EE4\u7CFB\u7EDF\u9009\u62E9\u724C\u5806\u4E2D\u7684X\u5F20\u3010\u6740\u3011\uFF1B\u2489\u5176\u4ED6\u89D2\u8272\u4E8E\u672C\u8F6E\u5185\u81F3\u4F60\u7684\u8DDD\u79BB+1\uFF0C\u4EE4\u7CFB\u7EDF\u9009\u62E9\u724C\u5806\u4E2D\u7684X\u5F20\u3010\u95EA\u3011\uFF08X\u4E3A\u4F60\u6D88\u8017\u7684\u84C4\u529B\u503C\uFF09\u3002\u7136\u540E\u82E5\u4F60\u7684\u201C\u6248\u201D\u6570\u5C0F\u4E8E4\uFF0C\u4F60\u5C06\u7CFB\u7EDF\u9009\u62E9\u7684\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u6248\u201D\u3002").set("ai", () => {
          return get.event().choice;
        }).set(
          "choice",
          (() => {
            if (!game.hasPlayer((current) => {
              return get.distance(player, current) >= 2 && player.countCards("hs", (card) => {
                const list = ["shunshou", "bingliang", "zhujinqiyuan"];
                if (!player.inRange(current)) {
                  list.add("sha");
                }
                return list.includes(get.name(card)) && get.effect(current, card, player, player) > 0;
              }) > 0;
            })) {
              return 0;
            }
            return Math.ceil(len / 2) - 1;
          })()
        ).forResult();
        if (result.control === "cancel2") {
          return;
        }
        const num = result.index + 1;
        result2 = await player.chooseControl({ controls: ["\u9009\u9879\u4E00", "\u9009\u9879\u4E8C", "\u8FD4\u56DE"] }).set("prompt", "\u4E49\u4ECE\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("choiceList", [
          `\u4F60\u4E8E\u672C\u8F6E\u5185\u81F3\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB-1${player.countCards("s", (card) => {
            return card.hasGaintag("sbyicong");
          }) >= 4 ? "" : `\uFF0C\u5C06\u724C\u5806\u4E2D\u7684${get.cnNumber(
            Math.min(
              num,
              4 - player.countCards("s", (card) => {
                return card.hasGaintag("sbyicong");
              })
            )
          )}\u5F20\u3010\u6740\u3011\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u6248\u201D`}`,
          `\u5176\u4ED6\u89D2\u8272\u4E8E\u672C\u8F6E\u5185\u81F3\u4F60\u7684\u8DDD\u79BB+1${player.countCards("s", (card) => {
            return card.hasGaintag("sbyicong");
          }) >= 4 ? "" : `\uFF0C\u5C06\u724C\u5806\u4E2D\u7684${get.cnNumber(
            Math.min(
              num,
              4 - player.countCards("s", (card) => {
                return card.hasGaintag("sbyicong");
              })
            )
          )}\u5F20\u3010\u95EA\u3011\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u6248\u201D`}`
        ]).set("ai", () => {
          const player2 = get.player();
          if (player2.getHp() > 2 || player2.countCards("hsx", ["shan", "caochuan"]) >= 3) {
            return 0;
          }
          return 1;
        }).forResult();
        if (result2.control !== "\u8FD4\u56DE") {
          break;
        }
      }
      if (_status.connectMode) {
        game.broadcastAll(() => {
          delete _status.noclearcountdown;
          game.stopCountChoose();
        });
      }
      event.result = {
        bool: true,
        cost_data: {
          num: result.index + 1,
          choice: result2.index
        }
      };
    },
    async content(event, trigger, player) {
      const { num, choice } = event.cost_data;
      const skill = choice === 0 ? "sbyicong_to" : "sbyicong_from";
      player.removeCharge(num);
      player.addTempSkill(skill, "roundStart");
      player.addMark(skill, 1, false);
      const cards2 = [];
      while (cards2.length < num && cards2.length + player.countCards("s", (card) => card.hasGaintag("sbyicong")) < 4) {
        const name = choice === 0 ? "sha" : "shan";
        const card = get.cardPile2((card2) => card2.name === name && !cards2.includes(card2));
        if (card) {
          cards2.push(card);
        } else {
          break;
        }
      }
      if (cards2.length) {
        player.$gain2(cards2, false);
        game.log(player, "\u5C06", cards2, "\u7F6E\u4E8E\u4E86\u6B66\u5C06\u724C\u4E0A");
        await player.loseToSpecial(cards2, "sbyicong");
        player.markSkill("sbyicong");
      }
    },
    marktext: "\u6248",
    intro: {
      name: "\u6248(\u4E49\u4ECE)",
      mark(dialog, storage, player) {
        const cards2 = player.getCards("s", (card) => {
          return card.hasGaintag("sbyicong");
        });
        if (cards2.length) {
          dialog.addAuto(cards2);
        } else {
          dialog.addText("\u6682\u65E0\u5361\u724C");
        }
      },
      markcount(storage, player) {
        return player.countCards("s", (card) => {
          return card.hasGaintag("sbyicong");
        });
      },
      onunmark(storage, player) {
        const cards2 = player.getCards("s", (card) => {
          return card.hasGaintag("sbyicong");
        });
        if (cards2.length) {
          player.loseToDiscardpile({ cards: cards2 });
        }
      }
    },
    subSkill: {
      init: {
        audio: "sbyicong",
        trigger: {
          player: "enterGame",
          global: "phaseBefore"
        },
        filter(event, player) {
          return event.name !== "phase" || game.phaseNumber === 0;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          player.addCharge(2);
        }
      },
      to: {
        charlotte: true,
        mod: {
          globalFrom(from, to, distance) {
            return distance - from.countMark("sbyicong_to");
          }
        },
        onremove: true,
        marktext: "\u4ECE",
        intro: {
          content: "\u672C\u8F6E\u4F60\u81F3\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB-#"
        }
      },
      from: {
        charlotte: true,
        mod: {
          globalTo(from, to, distance) {
            return distance + to.countMark("sbyicong_from");
          }
        },
        onremove: true,
        marktext: "\u4ECE",
        intro: {
          content: "\u672C\u8F6E\u5176\u4ED6\u89D2\u8272\u81F3\u4F60\u7684\u8DDD\u79BB+#"
        }
      }
    },
    ai: {
      notemp: true
    }
  },
  sbqiaomeng: {
    audio: 2,
    trigger: {
      source: "damageSource"
    },
    filter(event, player) {
      if (!event.card || event.card.name !== "sha") {
        return false;
      }
      if (!player.hasSkill("sbyicong", null, false, false)) {
        return false;
      }
      if (player.countCharge(true)) {
        return true;
      }
      if (event.player.isIn() && event.player.countDiscardableCards(player, "hej")) {
        return true;
      }
      return false;
    },
    async cost(event, trigger, player) {
      const list = ["cancel2"];
      const choiceList = [`\u5F03\u7F6E${get.translation(trigger.player)}\u533A\u57DF\u91CC\u7684\u4E00\u5F20\u724C\uFF0C\u4F60\u6478\u4E00\u5F20\u724C`, `\u83B7\u5F973\u70B9\u84C4\u529B\u503C`];
      if (player.countCharge(true)) {
        list.unshift("\u84C4\u529B");
      } else {
        choiceList[1] = `<span style="opacity:0.5">${choiceList[1]}</span>`;
      }
      if (trigger.player.isIn() && trigger.player.countDiscardableCards(player, "hej")) {
        list.unshift("\u5F03\u724C");
      } else {
        choiceList[0] = `<span style="opacity:0.5">${choiceList[0]}</span>`;
      }
      const result = await player.chooseControl({ controls: list }).set("prompt", get.prompt(event.skill)).set("choiceList", choiceList).set("ai", () => {
        return get.event().choice;
      }).set(
        "choice",
        (() => {
          const eff = get.effect(trigger.player, { name: "guohe" }, player, player);
          if (list.length === 2) {
            if (!list.includes("\u5F03\u724C")) {
              return "\u84C4\u529B";
            }
            if (eff >= 0) {
              return "\u5F03\u724C";
            }
            return "cancel2";
          }
          if (player.countCharge() >= 2 && eff >= 0) {
            return "\u5F03\u724C";
          }
          return "\u84C4\u529B";
        })()
      ).forResult();
      if (result.control !== "cancel2") {
        event.result = {
          bool: true,
          cost_data: {
            control: result.control
          }
        };
      }
    },
    async content(event, trigger, player) {
      const { control } = event.cost_data;
      if (control === "\u5F03\u724C") {
        player.line(trigger.player);
        await player.discardPlayerCard({ target: trigger.player, position: "hej", forced: true });
        await player.draw();
      } else {
        player.addCharge(3);
      }
    },
    ai: {
      combo: "sbyicong"
    }
  },
  //高顺
  sbxianzhen: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      if (get.mode() === "identity" && target.getHp() >= player.getHp()) {
        return false;
      }
      return target !== player;
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.addTempSkill("sbxianzhen_attack", "phaseUseAfter");
      player.markAuto("sbxianzhen_attack", target);
    },
    ai: {
      expose: 0.2,
      order(item, player) {
        return get.order({ name: "sha" }) + 1;
      },
      result: {
        target(player, target) {
          if (!player.countCards("hs", (card) => {
            return get.name(card) === "sha" && player.canUse(card, target, false);
          })) {
            return -0.1;
          }
          if (target.countCards("h") === 1 && player.canCompare(target)) {
            return -2;
          }
          return -1.5;
        }
      }
    },
    subSkill: {
      attack: {
        audio: "sbxianzhen",
        trigger: { player: "useCardToPlayered" },
        filter(event, player) {
          if (event.card.name !== "sha") {
            return false;
          }
          return player.getStorage("sbxianzhen_attack").includes(event.target) && event.target.isIn() && player.canCompare(event.target);
        },
        charlotte: true,
        onremove: true,
        logTarget: "target",
        check(event, player) {
          return get.attitude(player, event.target) < 0;
        },
        prompt(event, player) {
          return `\u9677\u9635\uFF1A\u662F\u5426\u4E0E${get.translation(event.target)}\u62FC\u70B9\uFF1F`;
        },
        prompt2(event, player) {
          event.target;
          const card = event.card;
          return `\u82E5\u4F60\u8D62\uFF0C${get.translation(card)}\u65E0\u89C6\u9632\u5177\u4E14\u4E0D\u8BA1\u5165\u6B21\u6570\uFF0C\u4E14\u82E5\u4F60\u672C\u56DE\u5408\u4EE5\u6B64\u6CD5\u5BF9\u5176\u9020\u6210\u7684\u4F24\u5BB3\u5C0F\u4E8E2\uFF0C\u4F60\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B<br>\u82E5\u5176\u62FC\u70B9\u724C\u4E3A\u3010\u6740\u3011\uFF0C\u5219\u4F60\u83B7\u5F97\u4E4B\uFF1B<br>\u82E5\u5176\u62FC\u70B9\u724C\u4E3A\u5176\u6700\u540E\u7684\u624B\u724C\uFF0C\u5219${get.translation(card)}\u5BF9\u5176\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+1\u3002`;
        },
        //group: "sbxianzhen_record",
        async content(event, trigger, player) {
          const target = trigger.target;
          const card = trigger.card;
          const next = player.chooseToCompare(target);
          const result = await next.forResult();
          if (result.bool) {
            target.addTempSkill("qinggang2");
            target.storage.qinggang2.add(card);
            if (trigger.addCount !== false) {
              trigger.addCount = false;
              const stat = player.getStat("card");
              if (stat[card.name] && stat[card.name] > 0) {
                stat[card.name]--;
              }
            }
            game.log(card, "\u65E0\u89C6\u9632\u5177\u4E14\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236");
            if (!player.storage.sbxianzhen_damaged) {
              player.storage.sbxianzhen_damaged = (player.storage.sbxianzhen_damaged || 0) + 1;
              player.when("phaseAfter").step(async () => {
                delete player.storage.sbxianzhen_damaged;
              });
            } else {
              player.storage.sbxianzhen_damaged++;
            }
            if (player.storage.sbxianzhen_damaged <= 1) {
              await target.damage();
              await game.delayx();
            }
          }
          const toGain = [];
          for (const lose_list of next.lose_list) {
            const comparer = lose_list[0];
            let cards2 = lose_list[1];
            if (!Array.isArray(cards2)) {
              cards2 = [cards2];
            }
            if (comparer === player) {
              continue;
            }
            for (const card2 of cards2) {
              if (get.name(card2, comparer) === "sha" && get.position(card2, true) === "d") {
                toGain.push(card2);
              }
            }
          }
          if (toGain.length) {
            await player.gain({ cards: toGain, animate: "gain2" });
          }
          if (player.getStorage("sbxianzhen_recorded").includes(target)) {
            const id = target.playerid;
            const map = trigger.getParent().customArgs;
            if (!map[id]) {
              map[id] = {};
            }
            if (typeof map[id].extraDamage !== "number") {
              map[id].extraDamage = 0;
            }
            map[id].extraDamage++;
            game.log(card, "\u5BF9", target, "\u9020\u6210\u7684\u4F24\u5BB3+1");
          }
        },
        intro: {
          content: "\u672C\u9636\u6BB5\u5BF9$\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u9650\u5236\uFF0C\u4E14\u4F7F\u7528\u6740\u6307\u5B9A\u5176\u4E3A\u76EE\u6807\u540E\u53EF\u4EE5\u4E0E\u5176\u62FC\u70B9"
        },
        mod: {
          targetInRange(card, player, target) {
            if (player.getStorage("sbxianzhen_attack").includes(target)) {
              return true;
            }
          }
        }
      },
      record: {
        trigger: {
          global: "loseAsyncEnd"
        },
        charlotte: true,
        silent: true,
        filter(event, player) {
          if (event.getParent(2).name !== "sbxianzhen_attack") {
            return false;
          }
          return game.hasPlayer((current) => {
            if (current.countCards("h")) {
              return false;
            }
            const evt = event.getl(current);
            return evt && evt.hs && evt.hs.length;
          });
        },
        async content(event, trigger, player) {
          const targets = [];
          game.countPlayer((current) => {
            if (current.countCards("h")) {
              return false;
            }
            const evt = trigger.getl(current);
            if (evt && evt.hs && evt.hs.length) {
              targets.add(current);
            }
          });
          if (!player.storage.sbxianzhen_recorded) {
            player.when("sbxianzhen_attackAfter").step(async () => {
              delete player.storage.sbxianzhen_recorded;
            });
          }
          player.markAuto("sbxianzhen_recorded", targets);
        }
      }
    }
  },
  sbjinjiu: {
    audio: 2,
    inherit: "rejinjiu",
    group: ["sbjinjiu_decrease", "sbjinjiu_compare"],
    global: "sbjinjiu_global",
    subSkill: {
      decrease: {
        audio: "sbjinjiu",
        forced: true,
        trigger: { player: "damageBegin3" },
        filter(event, player) {
          return event.getParent((evt) => evt.name === "useCard" && evt.card === event.card).jiu;
        },
        async content(event, trigger, player) {
          trigger.num = 1;
        },
        ai: {
          filterDamage: true,
          skillTagFilter(player, tag, arg) {
            return arg && arg.jiu;
          }
        }
      },
      global: {
        mod: {
          cardEnabled(card, player) {
            if (card.name === "jiu" && _status.currentPhase && _status.currentPhase !== player && _status.currentPhase.hasSkill("sbjinjiu")) {
              return false;
            }
          },
          cardSavable(card, player) {
            if (card.name === "jiu" && _status.currentPhase && _status.currentPhase !== player && _status.currentPhase.hasSkill("sbjinjiu")) {
              return false;
            }
          }
        }
      },
      compare: {
        trigger: {
          global: "compare"
        },
        filter(event, player) {
          const participant = [event.player];
          if (event.targets) {
            participant.addArray(event.targets);
          } else {
            participant.add(event.target);
          }
          if (!participant.includes(player)) {
            return false;
          }
          if (event.player !== player && event.card1 && event.card1.name === "jiu") {
            return true;
          }
          if (event.target !== player && event.card2 && event.card2.name === "jiu") {
            return true;
          }
          return false;
        },
        forced: true,
        direct: true,
        async content(event, trigger, player) {
          for (const [role, ind] of [
            ["player", 1],
            ["target", 2]
          ]) {
            const current = trigger[role];
            const card = trigger[`card${ind}`];
            if (current !== player && card && card.name === "jiu") {
              await player.logSkill("sbjinjiu_compare", current);
              game.log(current, "\u62FC\u70B9\u724C\u70B9\u6570\u89C6\u4E3A", "#yA");
              trigger[`num${ind}`] = 1;
            }
          }
        }
      }
    }
  },
  //夏侯惇
  sbganglie: {
    audio: 2,
    trigger: { player: "damageEnd" },
    filter(event, player) {
      var _a;
      return (_a = event.source) == null ? void 0 : _a.isIn();
    },
    async cost(event, trigger, player) {
      const target = trigger.source;
      const list = [];
      const choiceList = [`\u5F03\u7F6E\u4F60\u6216${get.translation(target)}\u7684\u4E00\u5F20\u724C`, `\u5BF9${get.translation(target)}\u9020\u62101\u70B9\u4F24\u5BB3`];
      if (player.countDiscardableCards(player, "he") + target.countDiscardableCards(player, "he")) {
        list.push("\u9009\u9879\u4E00");
      } else {
        choiceList[0] = `<span style="opacity:0.5">${choiceList[0]}</span>`;
      }
      list.push("\u9009\u9879\u4E8C");
      list.push("cancel2");
      const result = await player.chooseControl({
        controls: list,
        prompt: get.prompt(event.skill, target),
        choiceList,
        ai() {
          const { player: player2, source, controls } = get.event();
          if (get.attitude(player2, source) > 0) {
            return "cancel2";
          }
          if (player2.countCards("h") === source.countCards("h")) {
            return "\u9009\u9879\u4E8C";
          }
          return controls.slice(0).remove("cancel2").randomGet();
        }
      }).set("source", target).forResult();
      if (typeof (result == null ? void 0 : result.control) === "string") {
        event.result = {
          bool: true,
          cost_data: result.control
        };
      }
    },
    logTarget: "source",
    async content(event, trigger, player) {
      const {
        cost_data: link,
        targets: [target]
      } = event;
      const fun1 = async (target2) => {
        var _a;
        let prompt = "\u521A\u70C8\uFF1A\u5F03\u7F6E";
        let bool;
        if (player.countDiscardableCards(player, "he")) {
          bool = true;
          prompt += "\u4F60";
        }
        if (target2.countDiscardableCards(player, "he")) {
          if (bool) {
            prompt += "\u6216";
          }
          prompt += get.translation(target2);
        }
        prompt += "\u7684\u4E00\u5F20\u724C\uFF0C\u82E5\u6B64\u724C\u4E3A\u9ED1\u8272\uFF0C\u6267\u884C\u53E6\u4E00\u9879";
        const dialog = [`\u521A\u70C8\uFF1A${prompt}`];
        if (player.countDiscardableCards(player, "h")) {
          dialog.push(`<div class="text center">\u4F60\u7684\u624B\u724C</div>`);
          dialog.push(player.getDiscardableCards(player, "h"));
        }
        if (player.countDiscardableCards(player, "e")) {
          dialog.push(`<div class="text center">\u4F60\u7684\u88C5\u5907\u724C</div>`);
          dialog.push(player.getDiscardableCards(player, "e"));
        }
        if (target2.countDiscardableCards(player, "h")) {
          const cards2 = target2.getDiscardableCards(player, "h");
          dialog.push(`<div class="text center">${get.translation(target2)}\u7684\u624B\u724C</div>`);
          if (player.hasSkillTag("viewHandcard", null, target2, true)) {
            dialog.push(cards2);
          } else {
            dialog.push([cards2.slice(0).randomSort(), "blank"]);
          }
        }
        if (target2.countDiscardableCards(player, "e")) {
          dialog.push(`<div class="text center">${get.translation(target2)}\u7684\u88C5\u5907\u724C</div>`);
          dialog.push(target2.getDiscardableCards(player, "e"));
        }
        const result = await player.chooseButton({ createDialog: dialog }).set("ai", (button) => {
          const card = button.link;
          const { player: player2, source } = get.event();
          get.owner(button.link);
          if (get.attitude(player2, source) > 0) {
            return -get.value(card);
          }
          return get.value(button.link, get.owner(source)) * Math.sign(-get.attitude(player2, source));
        }).set("source", target2).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
          const cards2 = result.links;
          player.line(target2);
          const owners = cards2.map((i) => get.owner(i)).unique();
          await owners[0].discard({
            cards: cards2,
            discarder: player
          });
          if (get.color(cards2[0]) === "black") {
            await game.doAsyncInOrder(event.targets, fun2);
          }
        }
      };
      const fun2 = async (target2) => {
        await target2.damage();
        if (player.countCards("h") === target2.countCards("h") && player.countDiscardableCards(player, "he") + target2.countDiscardableCards(player, "h")) {
          await game.doAsyncInOrder(event.targets, fun1);
        }
      };
      await game.doAsyncInOrder(event.targets, link === "\u9009\u9879\u4E00" ? fun1 : fun2);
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
  sbqingjian: {
    audio: 2,
    trigger: {
      global: ["loseAsyncAfter", "loseAfter"]
    },
    getIndex(event, player) {
      return game.filterPlayer((current) => {
        var _a, _b, _c;
        if (player.getStorage("sbqingjian_round").includes(current)) {
          return false;
        }
        return event.type === "discard" && ((_c = (_b = (_a = event.getl) == null ? void 0 : _a.call(event, current)) == null ? void 0 : _b.cards2) == null ? void 0 : _c.length) === 1;
      }).sortBySeat();
    },
    logTarget(event, player, name, target) {
      return target;
    },
    check(event, player, name, target) {
      return get.attitude(player, target) > 0;
    },
    async content(event, trigger, player) {
      const target = event.indexedData;
      player.addTempSkill(`${event.name}_round`, "roundStart");
      player.markAuto(`${event.name}_round`, [target]);
      const cards2 = trigger.getl(target).cards2;
      if (cards2 == null ? void 0 : cards2.length) {
        await target.gain({
          cards: cards2,
          animate: "gain2"
        });
        await player.draw({ num: 1 });
      }
    },
    subSkill: {
      round: { charlotte: true, onremove: true }
    }
  },
  //荀彧
  sbquhu: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.countPlayer((current) => lib.skill.sbquhu.filterTarget(null, player, current)) > 1;
    },
    filterTarget(card, player, target) {
      return player !== target && target.countCards("he") > 0;
    },
    selectTarget: 2,
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      const targets = [player].addArray(event.targets);
      targets.sortBySeat();
      const result = await player.chooseCardOL({
        list: targets,
        position: "he",
        selectCard: [1, Infinity],
        forced: true,
        prompt: "\u9A71\u864E\uFF1A\u8BF7\u5C06\u4EFB\u610F\u5F20\u724C\u6263\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A",
        allowChooseAll: true
      }).set("ai", (card) => {
        const player2 = get.event().getParent(2).player;
        let value = 5;
        if (get.player() === player2) {
          value -= 0.5;
        }
        return value - get.useful(card);
      }).forResult();
      const lose_list = [];
      const map = /* @__PURE__ */ new Map();
      let myCards;
      let minLength = Infinity;
      for (const [i, item] of result.entries()) {
        const current = targets[i];
        const cards2 = item.cards;
        if (current === player) {
          myCards = cards2;
        } else if (cards2.length < minLength) {
          minLength = cards2.length;
        }
        lose_list.push([current, cards2]);
        map.set(current.playerid, cards2);
      }
      await game.loseAsync({
        lose_list,
        log: true,
        animate: "giveAuto",
        gaintag: ["sbquhu"]
      }).setContent("addToExpansionMultiple");
      await game.delay(1.5);
      const isMin = minLength > myCards.length;
      const sortedList = lose_list.filter((list) => list[0] !== player).sort((a, b) => {
        return 1e3 * (b[1].length - a[1].length) + (get.distance(player, a[0], "absolute") - get.distance(player, b[0], "absolute"));
      });
      const mostPlayer = sortedList[0][0];
      const secondPlayer = sortedList[1][0];
      await new Promise((resolve) => {
        game.broadcastAll((lose_list2) => {
          lose_list2.forEach((list) => list[0].prompt(`${get.cnNumber(list[1].length)}\u5F20`, "wood"));
        }, lose_list);
        setTimeout(
          () => {
            game.broadcastAll((lose_list2) => {
              lose_list2.forEach((list) => list[0].unprompt());
            }, lose_list);
            resolve();
          },
          2e3 / (lib.config.game_speed === "vvfast" ? 3 : 1)
        );
      });
      if (isMin) {
        await mostPlayer.gain({ cards: myCards, source: player, animate: "give" });
        await game.delay();
        const gain_list = lose_list.filter((list) => list[0] !== player);
        game.loseAsync({
          gain_list,
          animate: "draw"
        }).setContent("gaincardMultiple");
      } else {
        mostPlayer.line(secondPlayer, "thunder");
        await secondPlayer.damage(mostPlayer);
        await game.delay();
        await mostPlayer.gain({ cards: myCards, source: player, animate: "give" });
        await game.delay();
        await game.loseAsync({
          lose_list: sortedList
        }).setContent(() => {
          for (const [current, cards2] of event.lose_list) {
            const next = current.lose({ cards: cards2, position: ui.discardPile });
            current.$throw(cards2);
            game.log(current, "\u5C06", cards2, "\u7F6E\u5165\u4E86\u5F03\u724C\u5806");
            next.set("relatedEvent", event.getParent());
            next.set("getlx", false);
          }
        });
        await game.delayx();
      }
    },
    intro: {
      markcount: "expansion",
      mark(dialog, storage, player) {
        const cards2 = player.getExpansions("sbquhu");
        if (player.isUnderControl(true)) {
          dialog.addAuto(cards2);
        } else {
          return `\u5171\u6709${get.cnNumber(cards2.length)}\u5F20\u724C`;
        }
      }
    },
    ai: {
      order: 3.5,
      result: {
        target(player, target) {
          let sgn = 1;
          let preAtt = 0;
          if (ui.selected.targets.length) {
            const selected = ui.selected.targets[0];
            preAtt = get.attitude(player, selected);
            if (preAtt > 0) {
              sgn = -1;
            }
          }
          let eff = 0.4 * target.countCards("h", (card) => {
            return 5 - get.useful(card);
          }) - 1;
          if (get.attitude(player, target) > 0 && sgn < 0 || get.attitude(player, target) < 0 && preAtt < 0) {
            eff = -Math.abs(eff);
          }
          return eff;
        }
      }
    }
  },
  sbjieming: {
    audio: 2,
    trigger: { player: "damageEnd" },
    async cost(event, trigger, player) {
      const num = Math.max(1, player.getDamagedHp());
      event.result = await player.chooseTarget({ prompt: get.prompt(event.skill), prompt2: `\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u56DB\u5F20\u724C\uFF0C\u7136\u540E\u5176\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\u3002\u82E5\u5176\u5F03\u7F6E\u7684\u724C\u6570\u5C0F\u4E8E${get.cnNumber(num)}\u5F20\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002` }).set("ai", (target) => {
        if (get.event().nope) {
          return 0;
        }
        const player2 = get.player();
        const att = get.attitude(player2, target);
        if (att > 2) {
          const num2 = Math.sqrt(
            Math.min(
              5,
              Math.max(
                1,
                target.countCards("he", (card) => get.value(card) < 5.5)
              )
            )
          );
          return num2 * att;
        }
        return att / 3;
      }).set("nope", player.getHp() + player.countCards("hs", (card) => player.canSaveCard(card, player)) <= 1 && num > 2).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await target.draw(4);
      const num = Math.max(1, player.getDamagedHp());
      const { bool, cards: cards2 } = await target.chooseToDiscard({
        prompt: "\u8282\u547D\uFF1A\u662F\u5426\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\uFF1F",
        prompt2: `\u82E5\u4F60\u672C\u6B21\u5F03\u7F6E\u7684\u724C\u6570\u5C0F\u4E8E${get.cnNumber(num)}\u5F20\uFF0C${get.translation(player)}\u5931\u53BB1\u70B9\u4F53\u529B\u3002`,
        selectCard: [1, Infinity],
        position: "he",
        allowChooseAll: true
      }).set("ai", (card) => {
        if (get.event().nope) {
          return 0;
        }
        if (ui.selected.cards.length >= get.event().num) {
          return 0;
        }
        return 9 - get.value(card);
      }).set("nope", get.effect(player, { name: "losehp" }, player, target) >= 0).set("num", num).forResult();
      if (!bool || cards2.length < num) {
        player.loseHp();
      }
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      effect: {
        target(card, player, target, current) {
          if (get.tag(card, "damage") && target.hp > 1) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return [1, -2];
            }
            if (!target.hasFriend()) {
              return;
            }
            return [1, 0.6 * (4 - 0.9 * Math.max(1, player.getDamagedHp()))];
          }
        }
      }
    }
  },
  //曹丕
  sbxingshang: {
    getLimit: 9,
    getList: [
      {
        cost: 2,
        prompt: () => "\u4EE4\u4E00\u540D\u89D2\u8272\u590D\u539F\u6B66\u5C06\u724C",
        filter: () => game.hasPlayer((target) => target.isLinked() || target.isTurnedOver()),
        filterTarget: {
          filterTarget: (card, player, target) => target.isLinked() || target.isTurnedOver()
        },
        async content(player, target) {
          if (target.isLinked()) {
            await target.link(false);
          }
          if (target.isTurnedOver()) {
            await target.turnOver(false);
          }
        },
        ai: {
          result: {
            target(player, target) {
              let res = 0;
              if (target.isLinked()) {
                res = 0.3;
              }
              if (target.isTurnedOver()) {
                res += 3.5 * get.threaten(target, player);
              }
              return res;
            }
          }
        }
      },
      {
        cost: 2,
        prompt: () => "\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E09\u5F20\u724C",
        filter: () => true,
        filterTarget: {
          filterTarget: true
        },
        async content(player, target) {
          await target.draw(3);
        },
        ai: {
          result: {
            player(player, target) {
              return get.effect(target, { name: "draw" }, player, player) * 3;
            }
          }
        }
      },
      {
        cost: 3,
        prompt: () => "\u4EE4\u4E00\u540D\u4F53\u529B\u4E0A\u9650\u5C0F\u4E8E10\u7684\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u968F\u673A\u6062\u590D\u4E00\u4E2A\u5E9F\u9664\u7684\u88C5\u5907\u680F",
        filter: () => game.hasPlayer((target) => target.maxHp < 10),
        filterTarget: {
          filterTarget: (card, player, target) => target.maxHp < 10
        },
        async content(player, target) {
          await target.recover();
          await target.gainMaxHp();
          let list = Array.from({ length: 13 }).map((_, i) => `equip${parseFloat(i + 1)}`);
          list = list.filter((i) => target.hasDisabledSlot(i));
          if (list.length) {
            await target.enableEquip(list.randomGet());
          }
        },
        ai: {
          result: {
            target(player, target) {
              let res = 0.2;
              if (target.isHealthy()) {
                res += 0.4;
              }
              if (Array.from({ length: 5 }).map((_, i) => `equip${parseFloat(i + 1)}`).some((i) => target.hasDisabledSlot(i))) {
                res += 0.3;
              }
              return res + get.recoverEffect(target, target, target) / 16;
            }
          }
        }
      },
      {
        cost: 4,
        prompt: () => "\u83B7\u5F97\u4E00\u540D\u5DF2\u9635\u4EA1\u89D2\u8272\u7684\u6B66\u5C06\u724C\u4E0A\u9664\u4E3B\u516C\u6280\u5916\u7684\u6240\u6709\u6280\u80FD\uFF0C\u7136\u540E\u5931\u53BB\u3016\u884C\u6B87\u3017\u3016\u653E\u9010\u3017\u3016\u9882\u5A01\u3017",
        filter: () => game.dead.some((target) => target.getStockSkills(true, true).some((i) => get.info(i) && !get.info(i).charlotte && !get.info(i).zhuSkill)),
        filterTarget: {
          filterTarget(card, player, target) {
            if (!target.isDead()) {
              return false;
            }
            return target.getStockSkills(true, true).some((i) => get.info(i) && !get.info(i).charlotte && !get.info(i).zhuSkill);
          },
          deadTarget: true
        },
        async content(player, target) {
          await player.changeSkills(
            target.getStockSkills(true, true).filter((i) => get.info(i) && !get.info(i).charlotte && !get.info(i).zhuSkill),
            ["sbxingshang", "sbfangzhu", "sbsongwei"]
          );
        },
        ai: {
          result: {
            player(player, target) {
              return ["name", "name1", "name2"].reduce((sum, name) => {
                if (!target[name] || !lib.character[target[name]] || name === "name1" && target.name1 === target.name) {
                  return sum;
                }
                return sum + get.rank(target[name], true);
              }, 0);
            }
          }
        }
      }
    ],
    marktext: "\u9882",
    intro: {
      name: "\u9882",
      content: "mark"
    },
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return get.info("sbxingshang").getList.some((effect) => {
        return player.countMark("sbxingshang") >= effect.cost && effect.filter(player);
      });
    },
    usable: 2,
    chooseButton: {
      dialog() {
        const dialog = ui.create.dialog("\u884C\u6B87\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879", "hidden");
        const list = get.info("sbxingshang").getList.slice();
        dialog.add([
          list.map((effect) => {
            return [effect, `\u79FB\u53BB${effect.cost}\u4E2A\u201C\u9882\u201D\u6807\u8BB0\uFF0C${effect.prompt()}`];
          }),
          "textbutton"
        ]);
        return dialog;
      },
      filter(button, player) {
        const effect = button.link;
        return player.countMark("sbxingshang") >= effect.cost && effect.filter(player);
      },
      check(button) {
        const player = get.event().player;
        const effect = button.link;
        return Math.max(
          ...game.filterPlayer((target) => {
            const filterTarget = effect.filterTarget.filterTarget;
            if (!filterTarget) {
              return target === player;
            }
            if (typeof filterTarget === "function") {
              return filterTarget(null, player, target);
            }
            return true;
          }).map((target) => {
            game.broadcastAll((effect2) => lib.skill["sbxingshang_aiSkill"].ai = effect2.ai, effect);
            return get.effect(target, "sbxingshang_aiSkill", player, player);
          })
        );
      },
      backup(links, player) {
        const effect = links[0];
        return {
          effect,
          audio: "sbxingshang",
          filterCard: () => false,
          selectCard: -1,
          ...effect.filterTarget,
          async content(event, trigger, player2) {
            const effect2 = lib.skill.sbxingshang_backup.effect;
            player2.removeMark("sbxingshang", effect2.cost);
            await effect2.content(player2, ...event.targets);
          },
          ai: effect.ai
        };
      },
      prompt(links, player) {
        const effect = links[0];
        const str = "###\u884C\u6B87###";
        return `${str}<div class="text center">\u79FB\u53BB${effect.cost}\u4E2A\u201C\u9882\u201D\u6807\u8BB0\uFF0C${effect.prompt()}</div>`;
      }
    },
    ai: {
      order: 6.5,
      result: {
        player(player) {
          const list = get.info("sbxingshang").getList.filter((effect) => {
            return player.countMark("sbxingshang") >= effect.cost && effect.filter(player);
          });
          return Math.max(
            ...list.map((effect) => {
              return Math.max(
                ...game.filterPlayer((target) => {
                  const filterTarget = effect.filterTarget.filterTarget;
                  if (!filterTarget) {
                    return target === player;
                  }
                  if (typeof filterTarget === "function") {
                    return filterTarget(null, player, target);
                  }
                  return true;
                }).map((target) => {
                  game.broadcastAll((effect2) => lib.skill["sbxingshang_aiSkill"].ai = effect2.ai || {}, effect);
                  return get.effect(target, "sbxingshang_aiSkill", player, player);
                })
              );
            })
          );
        }
      }
    },
    group: "sbxingshang_gain",
    subSkill: {
      aiSkill: {},
      backup: {},
      gain: {
        audio: "sbxingshang",
        trigger: { global: ["die", "damageEnd"] },
        filter(event, player) {
          if (player.countMark("sbxingshang") >= get.info("sbxingshang").getLimit) {
            return false;
          }
          return event.name === "die" || !player.getHistory("custom", (evt) => evt.sbxingshang).length;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          player.addMark("sbxingshang", Math.min(2, get.info("sbxingshang").getLimit - player.countMark("sbxingshang")));
          if (trigger.name === "damage") {
            player.getHistory("custom").push({ sbxingshang: true });
          }
        }
      }
    }
  },
  sbfangzhu: {
    getList: [
      {
        cost: 2,
        prompt: () => "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E8E\u624B\u724C\u4E2D\u53EA\u80FD\u4F7F\u7528\u57FA\u672C\u724C\u76F4\u5230\u5176\u56DE\u5408\u7ED3\u675F",
        filter: (player) => game.hasPlayer((target) => target !== player && !target.getStorage("sbfangzhu_ban").includes("basic")),
        filterTarget: {
          filterTarget: (card, player, target) => target !== player && !target.getStorage("sbfangzhu_ban").includes("basic")
        },
        async content(player, target) {
          target.addTempSkill("sbfangzhu_ban", { player: "phaseEnd" });
          target.markAuto("sbfangzhu_ban", ["basic"]);
          lib.skill.sbfangzhu_ban.init(target, "sbfangzhu_ban");
        },
        ai: {
          result: {
            target(player, target) {
              return -(target.countCards("hs") + 2) / 3;
            }
          }
        }
      },
      {
        cost: 6,
        prompt: () => "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E8E\u624B\u724C\u4E2D\u53EA\u80FD\u4F7F\u7528\u9526\u56CA\u724C\u76F4\u5230\u5176\u56DE\u5408\u7ED3\u675F",
        filter: (player) => game.hasPlayer((target) => target !== player && !target.getStorage("sbfangzhu_ban").includes("trick")),
        filterTarget: {
          filterTarget: (card, player, target) => target !== player && !target.getStorage("sbfangzhu_ban").includes("trick")
        },
        async content(player, target) {
          target.addTempSkill("sbfangzhu_ban", { player: "phaseEnd" });
          target.markAuto("sbfangzhu_ban", ["trick"]);
          lib.skill.sbfangzhu_ban.init(target, "sbfangzhu_ban");
        },
        ai: {
          result: {
            target(player, target) {
              return -(target.countCards("hs") + 2) / 2;
            }
          }
        }
      },
      {
        cost: 8,
        prompt: () => "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E8E\u624B\u724C\u4E2D\u53EA\u80FD\u4F7F\u7528\u88C5\u5907\u724C\u76F4\u5230\u5176\u56DE\u5408\u7ED3\u675F",
        filter: (player) => get.mode() !== "doudizhu" && game.hasPlayer((target) => target !== player && !target.getStorage("sbfangzhu_ban").includes("equip")),
        filterTarget: {
          filterTarget: (card, player, target) => target !== player && !target.getStorage("sbfangzhu_ban").includes("equip")
        },
        async content(player, target) {
          target.addTempSkill("sbfangzhu_ban", { player: "phaseEnd" });
          target.markAuto("sbfangzhu_ban", ["equip"]);
          lib.skill.sbfangzhu_ban.init(target, "sbfangzhu_ban");
        },
        ai: {
          result: {
            target(player, target) {
              return -target.countCards("hs") - 2;
            }
          }
        }
      },
      {
        cost: 6,
        prompt: () => "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u975ECharlotte\u6280\u80FD\u5931\u6548\u76F4\u5230\u5176\u56DE\u5408\u7ED3\u675F",
        filter: (player) => get.mode() !== "doudizhu" && game.hasPlayer((target) => target !== player),
        filterTarget: {
          filterTarget: lib.filter.notMe
        },
        async content(player, target) {
          target.addTempSkill("sbfangzhu_baiban", { player: "phaseEnd" });
        },
        ai: {
          result: {
            target(player, target) {
              return -target.getSkills(null, false).filter((i) => get.info(i) && !get.info(i).charlotte).length * get.threaten(target, player);
            }
          }
        }
      },
      {
        cost: 4,
        prompt: () => "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E0D\u80FD\u54CD\u5E94\u53E6\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u7684\u724C\u76F4\u5230\u5176\u56DE\u5408\u7ED3\u675F",
        filter(player) {
          return game.hasPlayer((target) => {
            if (target !== player) {
              return game.hasPlayer((current) => {
                if (current !== target) {
                  return !current.getStorage("sbfangzhu_kill").includes(target);
                }
                return false;
              });
            }
            return false;
          });
        },
        filterTarget: {
          filterTarget(card, player, target) {
            return ui.selected.targets.length > 0 || target !== player;
          },
          selectTarget: 2,
          targetprompt: ["\u88AB\u54CD\u5E94", "\u54CD\u5E94\u6E90"],
          multitarget: true
        },
        async content(player, target, source) {
          source.addTempSkill("sbfangzhu_kill", { player: "phaseEnd" });
          source.markAuto("sbfangzhu_kill", [target]);
        }
      },
      {
        cost: 8,
        prompt: () => "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5C06\u6B66\u5C06\u724C\u7FFB\u9762",
        filter: (player) => get.mode() !== "doudizhu" && game.hasPlayer((target) => target !== player),
        filterTarget: {
          filterTarget: lib.filter.notMe
        },
        async content(player, target) {
          await target.turnOver();
        },
        ai: {
          result: {
            target(player, target) {
              return target.isTurnedOver() ? 3.5 : -3.5;
            }
          }
        }
      }
    ],
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return get.info("sbfangzhu").getList.some((effect) => {
        return player.countMark("sbxingshang") >= effect.cost && effect.filter(player);
      });
    },
    usable: 1,
    chooseButton: {
      dialog() {
        const dialog = ui.create.dialog("\u653E\u9010\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879", "hidden");
        const list = get.info("sbfangzhu").getList.slice();
        dialog.add([
          list.map((effect) => {
            return [effect, `\u79FB\u53BB${effect.cost}\u4E2A\u201C\u9882\u201D\u6807\u8BB0\uFF0C${effect.prompt()}`];
          }),
          "textbutton"
        ]);
        return dialog;
      },
      filter(button, player) {
        const effect = button.link;
        return player.countMark("sbxingshang") >= effect.cost && effect.filter(player);
      },
      check(button) {
        const player = get.event().player;
        const effect = button.link;
        return Math.max(
          ...game.filterPlayer((target) => {
            const filterTarget = effect.filterTarget.filterTarget;
            if (!filterTarget) {
              return target === player;
            }
            if (typeof filterTarget === "function") {
              return filterTarget(null, player, target);
            }
            return true;
          }).map((target) => {
            game.broadcastAll((effect2) => lib.skill["sbxingshang_aiSkill"].ai = effect2.ai || {}, effect);
            return get.effect(target, "sbxingshang_aiSkill", player, player);
          })
        );
      },
      backup(links, player) {
        const effect = links[0];
        return {
          effect,
          audio: "sbfangzhu",
          audioname: ["mb_caomao"],
          filterCard: () => false,
          selectCard: -1,
          ...effect.filterTarget,
          async content(event, trigger, player2) {
            const effect2 = lib.skill.sbfangzhu_backup.effect;
            player2.removeMark("sbxingshang", effect2.cost);
            await effect2.content(player2, ...event.targets);
          },
          ai: effect.ai
        };
      },
      prompt(links, player) {
        const effect = links[0];
        const str = "###\u653E\u9010###";
        return `${str}<div class="text center">\u79FB\u53BB${effect.cost}\u4E2A\u201C\u9882\u201D\u6807\u8BB0\uFF0C${effect.prompt()}</div>`;
      }
    },
    ai: {
      combo: "sbxingshang",
      order: 7,
      result: {
        player(player) {
          const list = get.info("sbfangzhu").getList.filter((effect) => {
            return player.countMark("sbxingshang") >= effect.cost && effect.filter(player);
          });
          return Math.max(
            ...list.map((effect) => {
              return Math.max(
                ...game.filterPlayer((target) => {
                  const filterTarget = effect.filterTarget.filterTarget;
                  if (!filterTarget) {
                    return target === player;
                  }
                  if (typeof filterTarget === "function") {
                    return filterTarget(null, player, target);
                  }
                  return true;
                }).map((target) => {
                  game.broadcastAll((effect2) => lib.skill["sbxingshang_aiSkill"].ai = effect2.ai, effect);
                  return get.effect(target, "sbxingshang_aiSkill", player, player);
                })
              );
            })
          );
        }
      }
    },
    subSkill: {
      backup: {},
      baiban: {
        init(player, skill) {
          player.addSkillBlocker(skill);
          player.addTip(skill, "\u653E\u9010 \u6280\u80FD\u5931\u6548");
        },
        onremove(player, skill) {
          player.removeSkillBlocker(skill);
          player.removeTip(skill);
        },
        inherit: "baiban",
        marktext: "\u9010"
      },
      kill: {
        charlotte: true,
        onremove: true,
        marktext: "\u653E",
        intro: { content: "$\u4E0D\u80FD\u54CD\u5E94\u4F60\u4F7F\u7528\u7684\u724C" },
        trigger: { player: "useCard1" },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          trigger.directHit.addArray(player.getStorage(event.name));
        },
        ai: {
          directHit_ai: true,
          skillTagFilter(player, tag, arg) {
            return player.getStorage("sbfangzhu_kill").includes(arg == null ? void 0 : arg.target);
          }
        }
      },
      ban: {
        charlotte: true,
        mark: true,
        marktext: "\u7981",
        intro: {
          markcount: () => 0,
          content(storage) {
            if (storage.length > 1) {
              return "\u4E0D\u80FD\u4F7F\u7528\u624B\u724C";
            }
            return `\u4E8E\u624B\u724C\u4E2D\u53EA\u80FD\u4F7F\u7528${get.translation(storage[0])}\u724C`;
          }
        },
        init(player, skill) {
          const storage = player.getStorage(skill);
          if (storage.length) {
            player.addTip(skill, `\u653E\u9010 \u9650${storage.length === 1 ? get.translation(storage[0])[0] : "\u624B\u724C"}`);
          }
        },
        onremove(player, skill) {
          player.removeTip(skill);
          delete player.storage[skill];
        },
        mod: {
          cardEnabled(card, player) {
            const storage = player.getStorage("sbfangzhu_ban");
            const hs = player.getCards("h");
            const cards2 = [card];
            if (Array.isArray(card.cards)) {
              cards2.addArray(card.cards);
            }
            if (cards2.containsSome(...hs) && (storage.length > 1 || !storage.includes(get.type2(card)))) {
              return false;
            }
          },
          cardSavable(card, player) {
            const storage = player.getStorage("sbfangzhu_ban");
            const hs = player.getCards("h");
            const cards2 = [card];
            if (Array.isArray(card.cards)) {
              cards2.addArray(card.cards);
            }
            if (cards2.containsSome(...hs) && (storage.length > 1 || !storage.includes(get.type2(card)))) {
              return false;
            }
          }
        }
      }
    }
  },
  sbsongwei: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      if (player.countMark("sbxingshang") >= get.info("sbxingshang").getLimit) {
        return false;
      }
      return game.hasPlayer((target) => target.group === "wei" && target !== player);
    },
    zhuSkill: true,
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      player.addMark("sbxingshang", Math.min(get.info("sbxingshang").getLimit - player.countMark("sbxingshang"), 2 * game.countPlayer((target) => target.group === "wei" && target !== player)));
    },
    //group: "sbsongwei_delete",
    subSkill: {
      delete: {
        audio: "sbsongwei",
        enable: "phaseUse",
        filter(event, player) {
          if (player.storage.sbsongwei_delete) {
            return false;
          }
          return game.hasPlayer((target) => lib.skill.sbsongwei.subSkill.delete.filterTarget(null, player, target));
        },
        filterTarget(card, player, target) {
          return target !== player && target.group === "wei" && target.getStockSkills(false, true).length;
        },
        skillAnimation: true,
        animationColor: "thunder",
        async content(event, trigger, player) {
          player.storage.sbsongwei_delete = true;
          player.awakenSkill(event.name);
          event.target.removeSkills(event.target.getStockSkills(false, true));
        },
        ai: {
          order: 13,
          result: {
            target(player, target) {
              return -target.getStockSkills(false, true).length;
            }
          }
        }
      }
    }
  },
  //关羽
  //矢
  sbwusheng: {
    audio: 3,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return game.hasPlayer((target) => target !== player && !target.isZhu2());
    },
    direct: true,
    async content(event, trigger, player) {
      const result = await player.chooseTarget({
        prompt: get.prompt("sbwusheng"),
        prompt2: `\u9009\u62E9\u4E00\u540D\u975E\u4E3B\u516C\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u672C\u9636\u6BB5\u5BF9\u5176\u4F7F\u7528\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\uFF0C\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u5176\u4E3A\u76EE\u6807\u540E\u6478${get.mode() === "identity" ? "\u4E24" : "\u4E00"}\u5F20\u724C\uFF0C\u5BF9\u5176\u4F7F\u7528\u4E09\u5F20\u3010\u6740\u3011\u540E\u4E0D\u80FD\u5BF9\u5176\u4F7F\u7528\u3010\u6740\u3011`,
        filterTarget: (card, player2, target) => target !== player2 && !target.isZhu2()
      }).set("ai", (target) => {
        const player2 = _status.event.player;
        return get.effect(target, { name: "sha" }, player2, player2);
      }).forResult();
      if (result.bool) {
        const target = result.targets[0];
        player.logSkill("sbwusheng", target);
        if (get.mode() !== "identity" || player.identity !== "nei") {
          player.addExpose(0.25);
        }
        player.addTempSkill("sbwusheng_effect", { player: "phaseUseAfter" });
        player.storage.sbwusheng_effect[target.playerid] = 0;
      }
    },
    group: "sbwusheng_wusheng",
    subSkill: {
      wusheng: {
        audio: "sbwusheng",
        enable: ["chooseToUse", "chooseToRespond"],
        hiddenCard(player, name) {
          return name === "sha" && player.countCards("hs");
        },
        filter(event, player) {
          return event.filterCard(get.autoViewAs({ name: "sha" }, "unsure"), player, event) || lib.inpile_nature.some((nature) => event.filterCard(get.autoViewAs({ name: "sha", nature }, "unsure"), player, event));
        },
        chooseButton: {
          dialog(event, player) {
            const list = [];
            if (event.filterCard(get.autoViewAs({ name: "sha" }, "unsure"), player, event)) {
              list.push(["\u57FA\u672C", "", "sha"]);
            }
            for (const j of lib.inpile_nature) {
              if (event.filterCard(get.autoViewAs({ name: "sha", nature: j }, "unsure"), player, event)) {
                list.push(["\u57FA\u672C", "", "sha", j]);
              }
            }
            const dialog = ui.create.dialog("\u6B66\u5723", [list, "vcard"], "hidden");
            dialog.direct = true;
            return dialog;
          },
          check(button) {
            const player = _status.event.player;
            const card = { name: button.link[2], nature: button.link[3] };
            if (_status.event.getParent().type === "phase" && game.hasPlayer((current) => {
              return player.canUse(card, current) && get.effect(current, card, player, player) > 0;
            })) {
              switch (button.link[2]) {
                case "sha":
                  if (button.link[3] === "fire") {
                    return 2.95;
                  } else if (button.link[3] === "thunder" || button.link[3] === "ice") {
                    return 2.92;
                  } else {
                    return 2.9;
                  }
              }
            }
            return 1 + Math.random();
          },
          backup(links, player) {
            return {
              audio: "sbwusheng",
              filterCard: true,
              check(card) {
                return 6 - get.value(card);
              },
              viewAs: { name: links[0][2], nature: links[0][3] },
              position: "hs",
              popname: true
            };
          },
          prompt(links, player) {
            return `\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u4F5C${get.translation(links[0][3] || "")}\u3010${get.translation(links[0][2])}\u3011${_status.event.name === "chooseToUse" ? "\u4F7F\u7528" : "\u6253\u51FA"}`;
          }
        },
        ai: {
          respondSha: true,
          fireAttack: true,
          skillTagFilter(player, tag) {
            if (!player.countCards("hs")) {
              return false;
            }
          },
          order(item, player) {
            if (player && _status.event.type === "phase") {
              let max = 0;
              if (lib.inpile_nature.some((i) => player.getUseValue({ name: "sha", nature: i }) > 0)) {
                const temp = get.order({ name: "sha" });
                if (temp > max) {
                  max = temp;
                }
              }
              if (max > 0) {
                max += 0.3;
              }
              return max;
            }
            return 4;
          },
          result: { player: 1 }
        }
      },
      effect: {
        charlotte: true,
        onremove: true,
        init(player) {
          if (!player.storage.sbwusheng_effect) {
            player.storage.sbwusheng_effect = {};
          }
        },
        mod: {
          targetInRange(card, player, target) {
            if (card.name === "sha" && typeof player.storage.sbwusheng_effect[target.playerid] === "number") {
              return true;
            }
          },
          cardUsableTarget(card, player, target) {
            if (card.name !== "sha" || typeof player.storage.sbwusheng_effect[target.playerid] !== "number") {
              return;
            }
            return player.storage.sbwusheng_effect[target.playerid] < 3;
          },
          playerEnabled(card, player, target) {
            if (card.name !== "sha" || typeof player.storage.sbwusheng_effect[target.playerid] !== "number") {
              return;
            }
            if (player.storage.sbwusheng_effect[target.playerid] >= 3) {
              return false;
            }
          }
        },
        audio: "sbwusheng",
        trigger: { player: ["useCardToPlayered", "useCardAfter"] },
        filter(event, player) {
          if (event.card.name !== "sha") {
            return false;
          }
          if (event.name === "useCard") {
            return event.targets.some((target) => typeof player.storage.sbwusheng_effect[target.playerid] === "number");
          }
          return typeof player.storage.sbwusheng_effect[event.target.playerid] === "number";
        },
        direct: true,
        async content(event, trigger, player) {
          if (trigger.name === "useCard") {
            const targets = trigger.targets.filter((target) => typeof player.storage.sbwusheng_effect[target.playerid] === "number");
            targets.forEach((target) => player.storage.sbwusheng_effect[target.playerid]++);
          } else {
            player.logSkill("sbwusheng_effect", trigger.target);
            await player.draw(get.mode() === "identity" ? 2 : 1);
          }
        }
      }
    },
    ai: { threaten: 114514 }
  },
  sbyijue: {
    audio: 2,
    trigger: { global: "damageBegin4" },
    filter(event, player) {
      if (!event.source || event.source !== player || event.player === player) {
        return false;
      }
      return event.num >= event.player.hp && !player.getStorage("sbyijue").includes(event.player);
    },
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      trigger.cancel();
      player.addTempSkill("sbyijue_effect");
      player.markAuto("sbyijue", [trigger.player]);
      player.markAuto("sbyijue_effect", [trigger.player]);
    },
    ai: {
      neg: true
    },
    marktext: "\u7EDD",
    intro: { content: "\u5DF2\u653E$\u4E00\u9A6C" },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        audio: "sbyijue",
        trigger: { player: "useCardToPlayer" },
        filter(event, player) {
          return player.getStorage("sbyijue_effect").includes(event.target);
        },
        forced: true,
        logTarget: "target",
        async content(event, trigger, player) {
          trigger.getParent().excluded.add(trigger.target);
        },
        ai: {
          effect: {
            player(card, player, target) {
              if (player.getStorage("sbyijue_effect").includes(target)) {
                return "zeroplayertarget";
              }
            }
          }
        },
        marktext: "\u4E49",
        intro: { content: "\u672C\u56DE\u5408\u653E$\u4E00\u9A6C" }
      }
    }
  },
  //黄月英
  sbqicai: {
    mod: {
      targetInRange(card, player, target) {
        if (get.type2(card) === "trick") {
          return true;
        }
      }
    },
    locked: false,
    getLimit: 3,
    audio: 2,
    enable: "phaseUse",
    onChooseToUse(event) {
      if (!event.sbqicai && !game.online) {
        const player = get.player();
        const cards2 = Array.from(ui.discardPile.childNodes).filter((card) => lib.skill.sbqicai.filterCardx(card, player));
        event.set("sbqicai", cards2);
      }
    },
    filter(event, player) {
      return player.hasCards("h", (card) => lib.skill.sbqicai.filterCardx(card, player)) || event.sbqicai && event.sbqicai.length;
    },
    filterCardx(card, player) {
      if (player.getStorage("sbqicai").includes(card.name)) {
        return false;
      }
      return get.type(card) === "equip" && game.hasPlayer((target) => target !== player && target.hasEmptySlot(get.subtype(card)));
    },
    usable: 1,
    chooseButton: {
      dialog(event, player) {
        const list1 = player.getCards("h", (card) => lib.skill.sbqicai.filterCardx(card, player));
        const list2 = event.sbqicai;
        const dialog = ui.create.dialog('###\u5947\u624D###<div class="text center">\u8BF7\u9009\u62E9\u4E00\u5F20\u88C5\u5907\u724C\u7F6E\u5165\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u88C5\u5907\u533A</div>');
        if (list1.length) {
          dialog.add('<div class="text center">\u624B\u724C\u533A</div>');
          dialog.add(list1);
        }
        if (list2.length) {
          dialog.add('<div class="text center">\u5F03\u724C\u5806</div>');
          dialog.add(list2);
          if (list1.length) {
            dialog.classList.add("fullheight");
          }
        }
        return dialog;
      },
      check(button) {
        const player = _status.event.player;
        let num = get.value(button.link);
        if (!game.hasPlayer((target) => target !== player && target.hasEmptySlot(get.subtype(button.link)) && get.attitude(player, target) > 0)) {
          num = 1 / (get.value(button.link) || 0.5);
        }
        if (get.owner(button.link)) {
          return num;
        }
        return num * 5;
      },
      backup(links, player) {
        return {
          audio: "sbqicai",
          card: links[0],
          filterCard(card, player2) {
            const cardx = lib.skill.sbqicai_backup.card;
            if (get.owner(cardx)) {
              return card === cardx;
            }
            return false;
          },
          selectCard: -1,
          filterTarget(card, player2, target) {
            return target !== player2 && target.canEquip(lib.skill.sbqicai_backup.card);
          },
          check: () => 1,
          discard: false,
          lose: false,
          prepare(cards2, player2, targets) {
            if (cards2 && cards2.length) {
              player2.$give(cards2, targets[0], false);
            }
          },
          async content(event, trigger, player2) {
            const { target } = event;
            let { cards: cards2 } = event;
            let delayEvent;
            if (!cards2 || !cards2.length) {
              cards2 = [lib.skill.sbqicai_backup.card];
              target.$gain2(cards2);
              delayEvent = game.delayx();
            }
            const equipEvent = target.equip(cards2[0]);
            player2.addSkill("sbqicai_gain");
            lib.skill.sbqicai.updateCounter(player2, target, 0);
            if (delayEvent) {
              await delayEvent;
            }
            await equipEvent;
          },
          ai: {
            result: {
              target(player2, target) {
                const att = get.attitude(player2, target);
                if (att > 0) {
                  return 1;
                }
                if (att < 0) {
                  return -3;
                }
                return 0;
              }
            }
          }
        };
      },
      prompt(links, player) {
        return `\u8BF7\u9009\u62E9\u7F6E\u5165${get.translation(links)}\u7684\u89D2\u8272`;
      }
    },
    updateCounter(player, target, num) {
      const skill = `sbqicai_${player.playerid}`;
      game.broadcastAll(lib.skill.sbqicai.initSkill, skill);
      if (!target.hasSkill(skill)) {
        target.addSkill(skill);
      }
      if (num === 0) {
        target.clearMark(skill, false);
      } else if (num > 0) {
        target.addMark(skill, num, false);
      }
      if (target.countMark(skill) >= lib.skill.sbqicai.getLimit) {
        target.removeSkill(skill);
      }
      if (!_status.postReconnect.sbqicai) {
        _status.postReconnect.sbqicai = [lib.skill.sbqicai.initSkill, []];
      }
      _status.postReconnect.sbqicai[1].add(skill);
    },
    initSkill: (skill) => {
      if (!lib.skill[skill]) {
        lib.skill[skill] = {
          onremove: true,
          mark: true,
          marktext: "\u5947",
          intro: {
            markcount(storage) {
              return (storage || 0).toString();
            },
            content(storage) {
              return `\u5DF2\u88AB\u63A0\u593A${get.cnNumber(storage || 0)}\u5F20\u666E\u901A\u9526\u56CA\u724C`;
            }
          }
        };
        lib.translate[skill] = "\u5947\u624D";
        lib.translate[`${skill}_bg`] = "\u5947";
      }
    },
    ai: {
      order: 7,
      result: {
        player(player) {
          if (!game.hasPlayer((target) => target !== player && target.hasEmptySlot(2) && get.attitude(player, target) !== 0)) {
            return 0;
          }
          return 1;
        }
      }
    },
    marktext: "\u624D",
    intro: { content: "\u5DF2\u4F7F\u7528$\u53D1\u52A8\u8FC7\u6B64\u6280\u80FD" },
    subSkill: {
      gain: {
        audio: "sbqicai",
        trigger: { global: ["gainAfter", "loseAsyncAfter"] },
        filter(event, player) {
          return game.hasPlayer((current) => {
            const skill = `sbqicai_${player.playerid}`;
            if (!event.getg(current).length || !current.hasSkill(skill)) {
              return false;
            }
            if (current.countMark(skill) >= lib.skill.sbqicai.getLimit) {
              return false;
            }
            return event.getg(current).some((card) => get.type(card) === "trick" && lib.filter.canBeGained(card, current, player));
          });
        },
        forced: true,
        direct: true,
        charlotte: true,
        async content(event, trigger, player) {
          const skill = `sbqicai_${player.playerid}`;
          const checkedTargets = [];
          while (true) {
            const target = game.findPlayer((current) => {
              if (!trigger.getg(current).length || !current.hasSkill(skill)) {
                return false;
              }
              if (checkedTargets.includes(current) || current.countMark(skill) >= lib.skill.sbqicai.getLimit) {
                return false;
              }
              return trigger.getg(current).some((card) => get.type(card) === "trick" && lib.filter.canBeGained(card, current, player));
            });
            if (!target) {
              break;
            }
            checkedTargets.push(target);
            player.logSkill("sbqicai_gain", target);
            let cards2 = trigger.getg(target).filter((card) => get.type(card) === "trick" && lib.filter.canBeGained(card, target, player));
            const num = lib.skill.sbqicai.getLimit - target.countMark(skill);
            cards2 = cards2.randomGets(num);
            const delayEvent = game.delaye(0.5);
            const giveEvent = target.give(cards2, player);
            lib.skill.sbqicai.updateCounter(player, target, cards2.length);
            await delayEvent;
            await giveEvent;
          }
        }
      }
    }
  },
  sbjizhi: {
    audio: 2,
    trigger: { player: "useCard" },
    filter(event, player) {
      return get.type(event.card) === "trick";
    },
    forced: true,
    async content(event, trigger, player) {
      const next = player.draw("nodelay");
      next.gaintag.add("sbjizhi");
      await next;
      player.addTempSkill("sbjizhi_mark");
    },
    subSkill: {
      mark: {
        charlotte: true,
        onremove(player) {
          player.removeGaintag("sbjizhi");
        },
        mod: {
          ignoredHandcard(card, player) {
            if (card.hasGaintag("sbjizhi")) {
              return true;
            }
          },
          cardDiscardable(card, player, name) {
            if (name === "phaseDiscard" && card.hasGaintag("sbjizhi")) {
              return false;
            }
          }
        }
      }
    }
  },
  //诸葛亮
  sbhuoji: {
    audio: 3,
    dutySkill: true,
    onremove(player, skill) {
      player.removeSkill("sbhuoji_count");
    },
    derivation: ["sbguanxing", "sbkongcheng"],
    group: ["sbhuoji_fire", "sbhuoji_achieve", "sbhuoji_fail", "sbhuoji_mark"],
    subSkill: {
      fire: {
        audio: "sbhuoji1.mp3",
        enable: "phaseUse",
        filterTarget: lib.filter.notMe,
        prompt: "\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u5BF9\u5176\u4E0E\u5176\u52BF\u529B\u76F8\u540C\u7684\u6240\u6709\u5176\u4ED6\u89D2\u8272\u5404\u9020\u62101\u70B9\u706B\u5C5E\u6027\u4F24\u5BB3",
        usable: 1,
        line: "fire",
        async content(event, trigger, player) {
          const { target } = event;
          await target.damage({ nature: "fire" });
          const targets = game.filterPlayer((current) => current !== player && current !== target && current.group === target.group);
          if (!targets.length) {
            return;
          }
          player.line(targets, "fire");
          await game.delayx();
          await game.doAsyncInOrder(targets, (current) => current.damage({ nature: "fire" }));
        },
        ai: {
          order: 7,
          fireAttack: true,
          result: {
            target(player, target) {
              const att = get.attitude(player, target);
              return get.sgn(att) * game.filterPlayer((current) => current !== player && current.group === target.group).reduce((num, current) => num + get.damageEffect(current, player, player, "fire"), 0);
            }
          }
        }
      },
      achieve: {
        audio: "sbhuoji2.mp3",
        trigger: { player: "phaseZhunbeiBegin" },
        filter(event, player) {
          return player.getAllHistory("sourceDamage", (evt) => evt.hasNature("fire") && evt.player !== player).reduce((num, evt) => num + evt.num, 0) >= game.players.length + game.dead.length;
        },
        forced: true,
        locked: false,
        skillAnimation: true,
        animationColor: "fire",
        async content(event, trigger, player) {
          player.awakenSkill("sbhuoji");
          game.log(player, "\u6210\u529F\u5B8C\u6210\u4F7F\u547D");
          player.changeSkin("sbhuoji", "sb_zhugeliang");
          player.changeSkills(["sbguanxing", "sbkongcheng"], ["sbhuoji", "sbkanpo", "twkanpo"]);
        }
      },
      fail: {
        audio: "sbhuoji3.mp3",
        trigger: { player: "dying" },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          player.awakenSkill("sbhuoji");
          game.log(player, "\u4F7F\u547D\u5931\u8D25");
        }
      },
      mark: {
        charlotte: true,
        trigger: { source: "damage" },
        filter(event, player) {
          return event.hasNature("fire");
        },
        firstDo: true,
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          player.addTempSkill("sbhuoji_count", {
            player: ["sbhuoji_achieveBegin", "sbhuoji_failBegin"]
          });
          player.storage.sbhuoji_count = player.getAllHistory("sourceDamage", (evt) => evt.hasNature("fire") && evt.player !== player).reduce((num, evt) => num + evt.num, 0);
          player.markSkill("sbhuoji_count");
        }
      },
      count: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u672C\u5C40\u6E38\u620F\u5DF2\u9020\u6210\u8FC7#\u70B9\u706B\u5C5E\u6027\u4F24\u5BB3" }
      }
    }
  },
  sbkanpo: {
    audio: 2,
    trigger: { global: "roundStart" },
    filter(event, player) {
      const storage = player.storage.sbkanpo;
      return storage[0] || storage[1].length;
    },
    forced: true,
    locked: false,
    init(player) {
      if (!player.storage.sbkanpo) {
        player.storage.sbkanpo = [get.mode() !== "identity" ? 2 : 4, [], []];
        player.markSkill("sbkanpo");
      }
    },
    async content(event, trigger, player) {
      const storage = player.storage.sbkanpo;
      const sum = storage[0];
      storage[1] = [];
      player.markSkill("sbkanpo");
      if (!sum) {
        return;
      }
      const list = get.inpileVCardList((info) => {
        if (info[2] === "sha" && info[3]) {
          return false;
        }
        return info[0] !== "equip";
      });
      const func = () => {
        const event2 = get.event();
        const controls = [
          (link) => {
            const evt = get.event();
            if (evt.dialog && evt.dialog.buttons) {
              for (const button of evt.dialog.buttons) {
                button.classList.remove("selectable");
                button.classList.remove("selected");
                const counterNode = button.querySelector(".caption");
                if (counterNode) {
                  counterNode.childNodes[0].innerHTML = ``;
                }
              }
              ui.selected.buttons.length = 0;
              game.check();
            }
          }
        ];
        event2.controls = [ui.create.control(controls.concat(["\u6E05\u9664\u9009\u62E9", "stayleft"]))];
      };
      const closeFunc = () => {
        const event2 = get.event();
        if (!(event2 == null ? void 0 : event2.controls)) {
          return;
        }
        event2.controls[0].close();
      };
      if (event.isMine()) {
        func();
      } else if (event.isOnline()) {
        event.player.send(func);
      }
      const result = await player.chooseButton({
        createDialog: [`\u770B\u7834\uFF1A\u662F\u5426\u8BB0\u5F55\u81F3\u591A${get.cnNumber(sum)}\u4E2A\u724C\u540D\uFF1F`, [list, "vcard"]],
        selectButton: [1, sum],
        forced: false,
        ai: (button) => {
          if (ui.selected.buttons.length >= Math.max(3, game.countPlayer() / 2)) {
            return 0;
          }
          switch (button.link[2]) {
            case "wuxie":
              return 5 + Math.random();
            case "sha":
              return 5 + Math.random();
            case "tao":
              return 4 + Math.random();
            case "jiu":
              return 3 + Math.random();
            case "lebu":
              return 3 + Math.random();
            case "shan":
              return 4.5 + Math.random();
            case "wuzhong":
              return 4 + Math.random();
            case "shunshou":
              return 2.7 + Math.random();
            case "nanman":
              return 2 + Math.random();
            case "wanjian":
              return 1.6 + Math.random();
            default:
              return 1.5 + Math.random();
          }
        },
        filterButton: (button) => !_status.event.names.includes(button.link[2])
      }).set("names", storage[2]).set("custom", {
        add: {
          confirm(bool) {
            if (bool !== true) {
              return;
            }
            const event2 = get.event().parent;
            if (event2.controls) {
              for (const control of event2.controls) {
                control.close();
              }
            }
            if (ui.confirm) {
              ui.confirm.close();
            }
            game.uncheck();
          },
          button() {
            if (ui.selected.buttons.length) {
              return;
            }
            const event2 = get.event();
            if (event2.dialog && event2.dialog.buttons) {
              for (const button of event2.dialog.buttons) {
                const counterNode = button.querySelector(".caption");
                if (counterNode) {
                  counterNode.childNodes[0].innerHTML = ``;
                }
              }
            }
            const evt = event2.parent;
            if (evt.controls) {
              evt.controls[0].classList.add("disabled");
            }
          }
        },
        replace: {
          button(button) {
            const event2 = get.event();
            const sum2 = event2.sum;
            if (!event2.isMine()) {
              return;
            }
            if (!button.classList.contains("selectable")) {
              return;
            }
            if (ui.selected.buttons.length >= sum2) {
              return false;
            }
            button.classList.add("selected");
            ui.selected.buttons.push(button);
            let counterNode = button.querySelector(".caption");
            const count = ui.selected.buttons.filter((current) => current === button).length;
            if (counterNode) {
              counterNode = counterNode.childNodes[0];
              counterNode.innerHTML = `\xD7${count}`;
            } else {
              counterNode = ui.create.caption(`<span style="font-size:24px; font-family:xinwei; text-shadow:#FFF 0 0 4px, #FFF 0 0 4px, rgba(74,29,1,1) 0 0 3px;">\xD7${count}</span>`, button);
              counterNode.style.right = "5px";
              counterNode.style.bottom = "2px";
            }
            const evt = event2.parent;
            if (evt.controls) {
              evt.controls[0].classList.remove("disabled");
            }
            game.check();
          }
        }
      }).set("sum", sum).forResult();
      if (result.bool) {
        const names = result.links.map((link) => link[2]);
        storage[0] -= names.length;
        storage[1] = names;
        storage[2] = names;
      } else {
        storage[2] = [];
        if (event.isMine()) {
          closeFunc();
        } else if (event.isOnline()) {
          event.player.send(closeFunc);
        }
      }
      player.markSkill("sbkanpo");
    },
    marktext: "\u7834",
    intro: {
      markcount(storage) {
        return storage[1].length;
      },
      mark(dialog, content, player) {
        const storage = player.getStorage("sbkanpo");
        const sum = storage[0];
        const names = storage[1];
        dialog.addText(`\u5269\u4F59\u53EF\u8BB0\u5F55${sum}\u6B21\u724C\u540D`);
        if (player.isUnderControl(true) && names.length) {
          dialog.addText("\u5F53\u524D\u8BB0\u5F55\u724C\u540D\uFF1A");
          dialog.addSmall([names, "vcard"]);
        }
      }
    },
    group: "sbkanpo_kanpo",
    subSkill: {
      kanpo: {
        audio: "sbkanpo",
        trigger: { global: "useCard" },
        filter(event, player) {
          return event.player !== player && player.storage.sbkanpo[1].includes(event.card.name);
        },
        prompt2(event, player) {
          return `\u79FB\u9664${get.translation(event.card.name)}\u7684\u8BB0\u5F55\uFF0C\u4EE4${get.translation(event.card)}\u65E0\u6548`;
        },
        check(event, player) {
          let effect = 0;
          if (["wuxie", "shan"].includes(event.card.name)) {
            if (get.attitude(player, event.player) < -1) {
              effect = -1;
            }
          } else if (event.targets && event.targets.length) {
            for (const target2 of event.targets) {
              effect += get.effect(target2, event.card, event.player, player);
            }
          }
          if (effect >= 0) {
            return false;
          }
          if (event.card.name !== "sha") {
            return true;
          }
          const target = event.targets[0];
          if (target === player) {
            return !player.countCards("h", "shan");
          }
          return target.hp === 1 || target.countCards("h") <= 2 && target.hp <= 2;
        },
        logTarget: "player",
        async content(event, trigger, player) {
          player.storage.sbkanpo[1].remove(trigger.card.name);
          player.markSkill("sbkanpo");
          trigger.targets.length = 0;
          trigger.all_excluded = true;
          await player.draw();
        }
      }
    }
  },
  sbguanxing: {
    audio: 2,
    trigger: { player: ["phaseZhunbeiBegin", "phaseJieshuBegin"] },
    filter(event, player) {
      const hasStars = player.hasCard((card) => card.hasGaintag("sbguanxing"), "s");
      if (event.name === "phaseZhunbei") {
        return hasStars || 7 - lib.skill.sbguanxing.getNum * player.countMark("sbguanxingx") > 0;
      }
      return hasStars && player.hasSkill("sbguanxing_on");
    },
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      if (trigger.name === "phaseZhunbei") {
        player.addMark("sbguanxingx", 1, false);
        const oldCards = player.getCards("s", (card) => card.hasGaintag("sbguanxing"));
        const markCount = player.countMark("sbguanxingx") - 1;
        const num = Math.max(0, 7 - lib.skill.sbguanxing.getNum * markCount);
        if (oldCards.length) {
          await player.loseToDiscardpile({ cards: oldCards });
        }
        if (num) {
          const newCards = get.cards(num);
          player.$gain2(newCards, false);
          game.log(player, "\u5C06", newCards, "\u7F6E\u4E8E\u4E86\u6B66\u5C06\u724C\u4E0A");
          const loseEvent2 = player.loseToSpecial(newCards, "sbguanxing");
          loseEvent2.visible = true;
          player.markSkill("sbguanxing");
          await loseEvent2;
        }
      }
      const cards2 = player.getCards("s", (card) => card.hasGaintag("sbguanxing"));
      if (!cards2.length) {
        if (trigger.name === "phaseZhunbei") {
          player.addTempSkill("sbguanxing_on");
        }
        return;
      }
      const result = await player.chooseToMove({
        allowChooseAll: true,
        list: [["\u4F60\u7684\u201C\u661F\u201D", cards2], ["\u724C\u5806\u9876"]],
        prompt: "\u89C2\u661F\uFF1A\u70B9\u51FB\u6216\u62D6\u52A8\u5C06\u724C\u79FB\u52A8\u5230\u724C\u5806\u9876",
        processAI: (list) => {
          const cards3 = list[0][1].slice();
          const player2 = _status.event.player;
          const name = _status.event.getTrigger().name;
          const target = name === "phaseZhunbei" ? player2 : player2.getNext();
          const judges = target.getCards("j");
          const top = [];
          const att = get.sgn(get.attitude(player2, target));
          if (judges.length && att !== 0 && (target !== player2 || !player2.hasWuxie())) {
            for (const _judgeCard of judges) {
              const judge = (card, num) => get.judge(card) * num;
              cards3.sort((a, b) => judge(b, att) - judge(a, att));
              if (judge(cards3[0], att) < 0) {
                break;
              }
              top.unshift(cards3.shift());
            }
          }
          return [cards3, top];
        }
      }).forResult();
      if (!result.bool) {
        if (trigger.name === "phaseZhunbei") {
          player.addTempSkill("sbguanxing_on");
        }
        return;
      }
      const topCards = result.moved[1];
      const loseEvent = player.loseToDiscardpile({
        cards: topCards,
        position: ui.cardPile,
        insert_card: true
      });
      loseEvent.log = false;
      game.log(player, "\u5C06", topCards, "\u7F6E\u4E8E\u4E86\u724C\u5806\u9876");
      await loseEvent;
    },
    getNum: 3,
    group: "sbguanxing_unmark",
    subSkill: {
      on: { charlotte: true },
      unmark: {
        trigger: { player: "loseAfter" },
        filter(event, player) {
          if (!event.ss || !event.ss.length) {
            return false;
          }
          return !player.countCards("s", (card) => card.hasGaintag("sbguanxing"));
        },
        charlotte: true,
        forced: true,
        silent: true,
        async content(event, trigger, player) {
          player.unmarkSkill("sbguanxing");
        }
      }
    },
    marktext: "\u661F",
    intro: {
      mark(dialog, storage, player) {
        const cards2 = player.getCards("s", (card) => card.hasGaintag("sbguanxing"));
        if (!cards2.length) {
          return;
        }
        dialog.addAuto(cards2);
      },
      markcount(storage, player) {
        return player.countCards("s", (card) => card.hasGaintag("sbguanxing"));
      },
      onunmark(storage, player) {
        const cards2 = player.getCards("s", (card) => card.hasGaintag("sbguanxing"));
        if (cards2.length) {
          player.loseToDiscardpile({ cards: cards2 });
        }
      }
    },
    mod: {
      aiOrder(player, card, num) {
        const cards2 = player.getCards("s", (card2) => card2.hasGaintag("sbguanxing"));
        if (get.itemtype(card) === "card" && card.hasGaintag("sbguanxing")) {
          return num + (cards2.length > 1 ? 0.5 : -1e-4);
        }
      }
    }
  },
  sbkongcheng: {
    audio: 2,
    trigger: { player: ["damageBegin3", "damageBegin4"] },
    filter(event, player, name) {
      if (!player.hasSkill("sbguanxing") && !player.hasSkill("jdguanxing")) {
        return false;
      }
      const num = player.countCards("s", (card) => card.hasGaintag("sbguanxing"));
      if (name === "damageBegin3" && !num) {
        return true;
      }
      if (name === "damageBegin4" && num) {
        return true;
      }
      return false;
    },
    forced: true,
    async content(event, trigger, player) {
      const num = player.countCards("s", (card) => card.hasGaintag("sbguanxing"));
      if (!num && event.triggername === "damageBegin3") {
        trigger.num++;
      } else if (num && event.triggername === "damageBegin4") {
        await player.judge({
          judge: (result) => get.number(result) <= get.player().countCards("s", (card) => card.hasGaintag("sbguanxing")) ? 2 : -1,
          judge2: (result) => result.bool
        }).set("callback", async (event2, trigger2, player2) => {
          if (event2.judgeResult.number <= player2.countCards("s", (card) => card.hasGaintag("sbguanxing"))) {
            event2.getParent("sbkongcheng").getTrigger().num--;
          }
        });
      }
    },
    ai: {
      combo: "sbguanxing"
    }
  },
  //卢植
  sbmingren: {
    audio: 2,
    trigger: {
      player: "enterGame",
      global: ["phaseBefore", "loseAfter"]
    },
    filter(event, player) {
      var _a;
      if (event.name === "lose") {
        const evt = event.getl(event.player);
        return event.position === ui.discardPile && event.getlx !== false && ((_a = evt.xs) == null ? void 0 : _a.some((card) => {
          var _a2;
          return (_a2 = evt.gaintag_map[card.cardid]) == null ? void 0 : _a2.includes("sbmingren");
        }));
      }
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    intro: {
      content: "expansion"
    },
    forced: true,
    async content(event, trigger, player) {
      await player.draw(2);
      if (player.hasCards("h") && game.hasPlayer((target) => !target.hasExpansions(event.name))) {
        const result = await player.chooseCardTarget({
          prompt: "\u660E\u4EFB\uFF1A\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u4E00\u540D\u89D2\u8272\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u4EFB\u201D",
          filterCard: true,
          position: "h",
          filterTarget(card, player2, target) {
            return !target.hasExpansions("sbmingren");
          },
          ai1(card) {
            return 6 - get.value(card);
          },
          ai2(target) {
            return Math.random();
          },
          forced: true
        }).forResult();
        const { cards: cards2, targets } = result;
        if ((cards2 == null ? void 0 : cards2.length) && (targets == null ? void 0 : targets.length)) {
          player.line(targets);
          await targets[0].addToExpansion({ cards: cards2, source: player, animate: "giveAuto", gaintag: [event.name] });
        }
      }
    }
  },
  sbweiliu: {
    audio: "sbzhenliang",
    trigger: {
      global: "phaseBegin"
    },
    filter(event, player) {
      const cards2 = event.player.getExpansions("sbmingren");
      if (!cards2.length) {
        return false;
      }
      const choices = ["gain", "damage"].removeArray(player.getStorage("sbweiliu_used"));
      return choices.length > 0;
    },
    async cost(event, trigger, player) {
      const controls = ["\u9009\u9879\u4E00", "\u9009\u9879\u4E8C", "cancel2"];
      const target = trigger.player;
      const card = target.getExpansions("sbmingren")[0];
      const color = get.color(card);
      const num = player.getAllHistory("useSkill", (evt) => evt.skill === event.skill).length + 1;
      const choiceList = [`\u5F03\u7F6E${get.cnNumber(num)}\u5F20${get.translation(color)}\u724C\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3`, `\u4ECE\u724C\u5806\u83B7\u5F97${get.cnNumber(num)}\u5F20${get.translation(color)}\u724C`];
      const choices = ["gain", "damage"].removeArray(player.getStorage("sbweiliu_used"));
      if (!choices.includes("damage")) {
        controls.remove("\u9009\u9879\u4E00");
        choiceList[0] = `<span style="text-decoration: line-through;">${choiceList[0]}</span>`;
      }
      if (!choices.includes("gain")) {
        controls.remove("\u9009\u9879\u4E8C");
        choiceList[1] = `<span style="text-decoration: line-through;">${choiceList[1]}</span>`;
      }
      const result = await player.chooseControl({
        prompt: get.prompt2(event.skill, target),
        controls,
        choiceList,
        choice: get.rand(0, choices.length)
      }).forResult();
      if (result.control !== "cancel2") {
        event.result = {
          bool: true,
          cost_data: {
            control: ["damage", "gain"][["\u9009\u9879\u4E00", "\u9009\u9879\u4E8C"].indexOf(result.control)],
            num,
            color
          }
        };
      }
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const {
        cost_data: { control, num, color },
        targets: [target],
        name
      } = event;
      player.addTempSkill(`${name}_used`, "roundStart");
      player.markAuto(`${name}_used`, control);
      if (control === "damage") {
        const hs = player.getDiscardableCards(player, "he", { color });
        const result = await player.chooseCardTarget({
          prompt: `\u536B\u65D2\uFF1A\u5F03\u7F6E${get.cnNumber(num)}\u5F20${get.translation(color)}\u724C\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3`,
          filterCard(card, player2) {
            return get.color(card) === get.event().color && lib.filter.cardDiscardable(card, player2, "sbweiliu");
          },
          selectCard: hs.length <= num ? -1 : num,
          filterTarget: lib.filter.all,
          ai1(card) {
            return 6.5 - get.value(card);
          },
          ai2(target2) {
            return get.damageEffect(target2, get.player(), get.player());
          },
          forced: true
        }).set("color", color).forResult();
        const { cards: cards2, targets } = result;
        if ((cards2 == null ? void 0 : cards2.length) && (targets == null ? void 0 : targets.length)) {
          player.line(targets);
          await player.modedDiscard({ cards: cards2 });
          await targets[0].damage();
        }
      } else {
        const cards2 = [];
        while (cards2.length < num) {
          const card = get.cardPile2((card2) => get.color(card2) === color && !cards2.includes(card2));
          if (card) {
            cards2.push(card);
          } else {
            break;
          }
        }
        if (cards2.length) {
          await player.gain({ cards: cards2, animate: "gain2" });
        }
      }
      player.addTempSkill(`${name}_effect`);
      player.setStorage(`${name}_effect`, [control, num, color, target]);
      player.addTip(`${name}_effect`, `\u536B\u65D2 ${control === "damage" ? "\u6478" : "\u5F03"}${num}${get.translation(color).slice(0, 1)}`);
    },
    ai: {
      combo: "sbmingren"
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      },
      effect: {
        charlotte: true,
        onremove(player, skill) {
          delete player.storage[skill];
          player.removeTip(skill);
        },
        trigger: {
          global: "phaseEnd"
        },
        forced: true,
        popup: false,
        filter(event, player) {
          var _a;
          return event.player === player.getStorage("sbweiliu_effect")[3] && ((_a = event.player) == null ? void 0 : _a.isIn());
        },
        logTarget: "player",
        async content(event, trigger, player) {
          const target = event.targets[0];
          const [name, num, color] = player.getStorage(event.name).slice();
          player.removeSkill(event.name);
          let numx = 0;
          target.checkHistory(name === "damage" ? "gain" : "lose", (evt) => {
            if (name === "damage") {
              numx += evt.cards.filter((card) => get.color(card) === color).length;
            } else if (evt.type === "discard") {
              numx += evt.cards2.filter((card) => get.color(card) === color).length;
            }
          });
          if (numx >= num) {
            player.popup("\u8FBE\u6210\u6761\u4EF6", "blue");
            if (target.hasExpansions("sbmingren")) {
              await target.loseToDiscardpile({ cards: target.getExpansions("sbmingren") });
            }
          }
        }
      }
    }
  },
  old_sbmingren: {
    inherit: "nzry_mingren",
    drawNum: 3
  },
  sbzhenliang: {
    inherit: "nzry_zhenliang",
    audio: 2,
    drawNum: 2,
    intro: {
      content(storage, player) {
        if (storage) {
          return "\u4F60\u7684\u56DE\u5408\u5916\uFF0C\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u6216\u6253\u51FA\u724C\u7ED3\u7B97\u5B8C\u6210\u540E\uFF0C\u82E5\u6B64\u724C\u4E0E\u201C\u4EFB\u201D\u7C7B\u522B\u76F8\u540C\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u81F3\u591A\u4E24\u540D\u89D2\u8272\u5404\u6478\u4E24\u5F20\u724C\u3002";
        }
        return "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E0E\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u89D2\u8272\u4F53\u529B\u503C\u4E4B\u5DEE\u5F20\u4E0E\u201C\u4EFB\u201D\u989C\u8272\u76F8\u540C\u7684\u724C\uFF08\u81F3\u5C11\u4E00\u5F20\uFF09\uFF0C\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002";
      }
    },
    trigger: { global: ["useCardAfter", "respondAfter"] },
    filter(event, player) {
      const cards2 = player.getExpansions("nzry_mingren");
      if (!cards2.length) {
        return false;
      }
      if (event.name === "chooseToUse") {
        if (player.storage.sbzhenliang || player.hasSkill("sbzhenliang_used", null, null, false)) {
          return false;
        }
        const color = get.color(cards2[0]);
        if (!player.countCards("he", (card) => get.color(card) === color)) {
          return false;
        }
        return game.hasPlayer((current) => {
          return player.inRange(current) && player.countCards("he", (card) => {
            return get.color(card) === color;
          }) >= Math.max(1, Math.abs(player.getHp() - current.getHp()));
        });
      } else {
        if (_status.currentPhase === player || !player.storage.sbzhenliang) {
          return false;
        }
        return get.type2(event.card) === get.type2(cards2[0]);
      }
    },
    selectCard: [1, Infinity],
    complexSelect: true,
    complexCard: true,
    filterTarget(card, player, target) {
      return player.inRange(target) && ui.selected.cards.length === Math.max(1, Math.abs(player.getHp() - target.getHp()));
    },
    prompt: "\u5F03\u7F6E\u4E0E\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u89D2\u8272\u4F53\u529B\u503C\u4E4B\u5DEE\u5F20\u4E0E\u201C\u4EFB\u201D\u989C\u8272\u76F8\u540C\u7684\u724C\uFF08\u81F3\u5C11\u4E00\u5F20\uFF09\uFF0C\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3",
    subSkill: { used: { charlotte: true } }
  },
  //小乔
  sbtianxiang: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.countCards("h", (card) => lib.skill.sbtianxiang.filterCard(card, player)) && game.hasPlayer((target) => lib.skill.sbtianxiang.filterTarget(null, player, target));
    },
    filterCard(card, player) {
      return get.color(card, player) === "red";
    },
    filterTarget(card, player, target) {
      return target !== player && !target.getSkills().some((skill) => skill.indexOf("sbtianxiang_") === 0);
    },
    position: "h",
    discard: false,
    lose: false,
    delay: 0,
    usable: 3,
    prompt: "\u5C06\u4E00\u5F20\u7EA2\u8272\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u89D2\u8272\u5E76\u4EE4\u5176\u83B7\u5F97\u6B64\u82B1\u8272\u7684\u201C\u5929\u9999\u201D\u6807\u8BB0",
    async content(event, trigger, player) {
      const { cards: cards2, target } = event;
      const giveEvent = player.give(cards2, target);
      const suit = get.suit(cards2[0], player);
      target.addSkill(`sbtianxiang_${suit}`);
      await giveEvent;
    },
    ai: {
      order: 5,
      result: { target: -1 }
    },
    group: ["sbtianxiang_draw", "sbtianxiang_effect"],
    subSkill: {
      heart: {
        charlotte: true,
        mark: true,
        marktext: "\u2665\uFE0E",
        intro: { content: "\u4F24\u5BB3\u8F6C\u79FB\u672F" }
      },
      diamond: {
        charlotte: true,
        mark: true,
        marktext: "\u2666\uFE0E",
        intro: { content: "\u63B3\u63A0\u5927\u6CD5" }
      },
      draw: {
        audio: "sbtianxiang",
        trigger: { player: "phaseZhunbeiBegin" },
        filter(event, player) {
          return game.hasPlayer((target) => target.getSkills().some((skill) => skill.indexOf("sbtianxiang_") === 0));
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          let num = 0;
          game.countPlayer((target) => {
            const skills2 = target.getSkills().filter((skill) => skill.indexOf("sbtianxiang_") === 0);
            target.removeSkill(skills2);
            num += skills2.length;
          });
          if (get.mode() === "versus" && _status.mode === "two") {
            num += 2;
          }
          await player.draw(num);
        }
      },
      effect: {
        trigger: { player: "damageBegin3" },
        filter(event, player) {
          return game.hasPlayer((target) => target.getSkills().some((skill) => skill.indexOf("sbtianxiang_") === 0));
        },
        async cost(event, trigger, player) {
          event.result = await player.chooseTarget({
            prompt: get.prompt("sbtianxiang"),
            prompt2: "\u79FB\u53BB\u4E00\u540D\u89D2\u8272\u7684\u201C\u5929\u9999\u201D\u6807\u8BB0\u5E76\u6267\u884C\u76F8\u5E94\u6548\u679C",
            filterTarget: (card, player2, target) => target.getSkills().some((skill) => skill.indexOf("sbtianxiang_") === 0)
          }).set("ai", (target) => {
            const player2 = _status.event.player;
            return -get.attitude(player2, target) * target.getSkills().filter((skill) => skill.indexOf("sbtianxiang_") === 0).length;
          }).forResult();
        },
        async content(event, trigger, player) {
          const target = event.targets[0];
          const skills2 = target.getSkills().filter((skill) => skill.indexOf("sbtianxiang_") === 0);
          target.removeSkill(skills2);
          if (skills2.includes("sbtianxiang_heart")) {
            target.damage(trigger.source ? trigger.source : "nosource");
            trigger.cancel();
          }
          if (skills2.includes("sbtianxiang_diamond")) {
            const cards2 = target.getCards("he");
            if (!cards2.length) {
              return;
            }
            await target.chooseToGive({ target: player, position: "he", selectCard: 2, prompt: `\u5929\u9999\uFF1A\u4EA4\u7ED9${get.translation(player)}\u4E24\u5F20\u724C`, forced: true });
          } else {
            return;
          }
        }
      }
    }
  },
  //牢张郃
  old_sbqiaobian: {
    audio: 2,
    trigger: { player: ["phaseJudgeBefore", "phaseDrawBefore", "phaseUseBefore"] },
    usable: 1,
    async cost(event, trigger, player) {
      const skillName = event.name.slice(0, -5);
      switch (trigger.name) {
        case "phaseJudge":
          event.result = await player.chooseTarget({ prompt: get.prompt(skillName), prompt2: "\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u8DF3\u8FC7\u5224\u5B9A\u9636\u6BB5\uFF0C\u5C06\u5224\u5B9A\u533A\u91CC\u7684\u724C\u79FB\u52A8\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272", filterTarget: lib.filter.notMe }).set("ai", (target) => {
            const player2 = get.player();
            if (player2.hp + player2.countCards("h", (card) => {
              const mod2 = game.checkMod(card, player2, "unchanged", "cardEnabled2", player2);
              if (mod2 !== "unchanged") {
                return mod2;
              }
              const mod = game.checkMod(card, player2, player2, "unchanged", "cardSavable", player2);
              if (mod !== "unchanged") {
                return mod;
              }
              let savable = get.info(card).savable;
              if (typeof savable === "function") {
                savable = savable(card, player2, player2);
              }
              return savable;
            }) <= 1) {
              return 0;
            }
            let eff = 0;
            for (const card of player2.getCards("j")) {
              const cardx = card.viewAs ? get.autoViewAs({ name: card.viewAs }, [card]) : card;
              if (target.canAddJudge(cardx)) {
                eff += get.effect(target, cardx, player2, player2);
              } else {
                eff -= get.attitude(player2, target) / 114514;
              }
            }
            return eff;
          }).setHiddenSkill(skillName).forResult();
          break;
        case "phaseDraw":
          event.result = await player.chooseBool({ prompt: get.prompt(skillName), prompt2: "\u8DF3\u8FC7\u6478\u724C\u9636\u6BB5\uFF0C\u4E8E\u4E0B\u4E2A\u51C6\u5907\u9636\u6BB5\u6478\u4E94\u5F20\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B" }).setHiddenSkill(skillName).forResult();
          break;
        case "phaseUse": {
          let next;
          const num = player.countCards("h") - 6;
          if (num <= 0) {
            next = player.chooseBool({ prompt: get.prompt(skillName), prompt2: "\u8DF3\u8FC7\u51FA\u724C\u9636\u6BB5\u548C\u5F03\u724C\u9636\u6BB5\uFF0C\u7136\u540E\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C", choice: player.canMoveCard(true) }).setHiddenSkill(skillName);
          } else {
            next = player.chooseToDiscard({
              prompt: get.prompt(skillName),
              prompt2: `\u5F03\u7F6E${get.cnNumber(num)}\u5F20\u624B\u724C\u5E76\u8DF3\u8FC7\u51FA\u724C\u9636\u6BB5\u548C\u5F03\u724C\u9636\u6BB5\uFF0C\u7136\u540E\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C`,
              selectCard: num,
              allowChooseAll: true
            }).set("ai", (card) => {
              const player2 = get.player();
              if (!player2.canMoveCard(true) || player2.countCards("hs", (card2) => player2.hasValueTarget(card2)) >= 9) {
                return 0;
              }
              return 7 - get.value(card);
            }).setHiddenSkill(skillName);
          }
          event.result = await next.forResult();
          break;
        }
      }
    },
    async content(event, trigger, player) {
      trigger.cancel();
      switch (trigger.name) {
        case "phaseJudge": {
          const {
            targets: [target]
          } = event;
          await player.loseHp();
          game.log(player, "\u8DF3\u8FC7\u4E86\u5224\u5B9A\u9636\u6BB5");
          for (const card of player.getCards("j")) {
            if (target.canAddJudge(card)) {
              player.$give(card, target, false);
              if (card.viewAs) {
                await target.addJudge({ name: card.viewAs }, [card]);
              } else {
                await target.addJudge(card);
              }
            } else {
              await player.discard({ cards: [card] });
            }
          }
          break;
        }
        case "phaseDraw":
          game.log(player, "\u8DF3\u8FC7\u4E86\u6478\u724C\u9636\u6BB5");
          player.addSkill("old_sbqiaobian_draw");
          break;
        case "phaseUse":
          player.skip("phaseDiscard");
          game.log(player, "\u8DF3\u8FC7\u4E86\u51FA\u724C\u9636\u6BB5");
          game.log(player, "\u8DF3\u8FC7\u4E86\u5F03\u724C\u9636\u6BB5");
          await player.moveCard();
          break;
      }
    },
    subSkill: {
      draw: {
        charlotte: true,
        mark: true,
        intro: { content: "\u51C6\u5907\u9636\u6BB5\u6478\u4E94\u5F20\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B" },
        audio: "old_sbqiaobian",
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        async content(event, trigger, player) {
          player.removeSkill(event.name);
          const drawEvent = player.draw(5);
          const recoverEvent = player.recover();
          await drawEvent;
          await recoverEvent;
        }
      }
    }
  },
  //萌货
  sbhuoshou: {
    audio: 2,
    trigger: {
      player: "phaseUseBegin"
    },
    filter(event, player) {
      return true;
    },
    forced: true,
    onremove: true,
    group: ["sbhuoshou_cancel", "sbhuoshou_source", "sbhuoshou_nanmaned"],
    async content(event, trigger, player) {
      const card = get.discardPile((card2) => card2.name === "nanman", "random");
      if (card) {
        await player.gain({ cards: [card], animate: "gain2" });
      } else {
        game.log("\u4F46\u662F\u5F03\u724C\u5806\u91CC\u5E76\u6CA1\u6709", "#y\u5357\u86EE\u5165\u4FB5", "\uFF01");
        player.addMark("sbhuoshou", 1, false);
        if (player.countMark("sbhuoshou") >= 5 && Math.random() < 0.25) {
          player.chat("\u6211\u5357\u86EE\u5462");
        }
      }
    },
    subSkill: {
      cancel: {
        audio: "sbhuoshou",
        trigger: { target: "useCardToBefore" },
        forced: true,
        priority: 15,
        filter(event, player) {
          return event.card.name === "nanman";
        },
        async content(event, trigger, player) {
          trigger.cancel();
        }
      },
      source: {
        audio: "sbhuoshou",
        trigger: { global: "useCardToPlayered" },
        forced: true,
        filter(event, player) {
          return event.isFirstTarget && event.card && event.card.name === "nanman" && event.player !== player;
        },
        async content(event, trigger, player) {
          trigger.getParent().customArgs.default.customSource = player;
        },
        ai: {
          halfneg: true
        }
      },
      nanmaned: {
        trigger: {
          player: "useCard1"
        },
        filter(event, player) {
          return event.card.name === "nanman";
        },
        forced: true,
        popup: false,
        charlotte: true,
        async content(event, trigger, player) {
          player.addTempSkill("sbhuoshou_ban", "phaseUseAfter");
        }
      },
      ban: {
        charlotte: true,
        intro: {
          content: "\u6B64\u9636\u6BB5\u4E0D\u80FD\u518D\u4F7F\u7528\u3010\u5357\u86EE\u5165\u4FB5\u3011"
        }
      }
    },
    mod: {
      cardEnabled(card, player) {
        if (player.hasSkill("sbhuoshou_ban") && card.name === "nanman") {
          return false;
        }
      }
    },
    ai: {
      threaten: 1.9
    }
  },
  sbzaiqi: {
    audio: 2,
    trigger: {
      player: "phaseDiscardEnd"
    },
    chargeSkill: 7,
    filter(event, player) {
      return player.countCharge() > 0;
    },
    group: "sbzaiqi_backflow",
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt("sbzaiqi"),
        prompt2: "\u9009\u62E9\u4EFB\u610F\u540D\u89D2\u8272\u5E76\u6D88\u8017\u7B49\u91CF\u84C4\u529B\u503C\uFF0C\u4EE4\u8FD9\u4E9B\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1.\u4EE4\u4F60\u6478\u4E00\u5F20\u724C\uFF1B2.\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u56DE\u590D1\u70B9\u4F53\u529B",
        selectTarget: [1, player.countMark("charge")],
        ai: (target) => {
          const player2 = _status.event.player;
          const att = get.attitude(player2, target);
          return 3 - get.sgn(att) + Math.abs(att / 1e3);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const targets = event.targets.sortBySeat();
      player.removeCharge(targets.length);
      for (const target of targets) {
        let discarded = false;
        if (target.hasCards("he")) {
          const result = await target.chooseToDiscard({
            prompt: `${get.translation(player)}\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u518D\u8D77\u3011`,
            prompt2: "\u662F\u5426\u5F03\u7F6E\u4E00\u5F20\u724C\u4EE4\u5176\u56DE\u590D1\u70B9\u4F53\u529B\uFF1F\u6216\u8005\u70B9\u51FB\u201C\u53D6\u6D88\u201D\uFF0C\u4EE4\u8BE5\u89D2\u8272\u6478\u4E00\u5F20\u724C\u3002",
            position: "he",
            ai: (card) => {
              const eff = _status.event.eff;
              const att = _status.event.att;
              if (eff > 0 && att > 0 || eff <= 0 && att < 0) {
                return 5.5 - get.value(card);
              }
              return 0;
            }
          }).set("eff", get.recoverEffect(player, player, target)).set("att", get.attitude(target, player)).forResult();
          discarded = result.bool;
        }
        target.line(player);
        if (discarded) {
          await player.recover({ source: target });
        } else {
          await player.draw();
        }
        await game.delayex();
      }
    },
    subSkill: {
      backflow: {
        audio: "sbzaiqi",
        trigger: {
          source: "damageSource"
        },
        usable: 1,
        filter(event, player) {
          if (!player.countCharge(true)) {
            return false;
          }
          if (event.name === "damage") {
            return true;
          }
          return event.name !== "phase" || game.phaseNumber === 0;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          player.addCharge(trigger.name === "damage" ? 1 : 3);
        }
      }
    }
  },
  //祝融
  sblieren: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return event.targets.length === 1 && event.card.name === "sha" && player.canCompare(event.target);
    },
    check(event, player) {
      return get.attitude(player, event.target) <= 0 || game.hasPlayer((current) => get.damageEffect(current, player, player) > 0);
    },
    logTarget: "target",
    async content(event, trigger, player) {
      const result = await player.chooseToCompare(trigger.target).forResult();
      if (result == null ? void 0 : result.bool) {
        player.addTempSkill("sblieren_damage");
        if (!trigger.card.storage) {
          trigger.card.storage = {};
        }
        trigger.card.storage.sblieren = [player, trigger.target];
      }
    },
    subSkill: {
      damage: {
        audio: "sblieren",
        trigger: { global: "useCardAfter" },
        filter(event, player) {
          return event.card.name === "sha" && event.card.storage && event.card.storage.sblieren && event.card.storage.sblieren[0] === player && game.hasPlayer((current) => {
            return !event.card.storage.sblieren.includes(current);
          });
        },
        charlotte: true,
        async cost(event, trigger, player) {
          const target = trigger.card.storage.sblieren[1];
          event.result = await player.chooseTarget({
            prompt: `\u70C8\u5203\uFF1A\u662F\u5426\u5BF9\u9664${get.translation(target)}\u5916\u7684\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF1F`,
            filterTarget: (card, player2, target2) => target2 !== _status.event.targeted && target2 !== player2
          }).set("targeted", target).set("ai", (targetx) => get.damageEffect(targetx, _status.event.player, _status.event.player)).forResult();
        },
        async content(event, trigger, player) {
          const target = event.targets[0];
          await target.damage();
        }
      }
    }
  },
  sbjuxiang: {
    audio: 2,
    trigger: {
      player: "phaseJieshuBegin"
    },
    forced: true,
    direct: true,
    filter(event, player) {
      return !player.hasHistory("useCard", (evt) => evt.card.name === "nanman") && (!_status.sbjuxiang_nanman || _status.sbjuxiang_nanman.length);
    },
    group: ["sbjuxiang_cancel", "sbjuxiang_gain"],
    async content(event, trigger, player) {
      if (!_status.sbjuxiang_nanman) {
        _status.sbjuxiang_nanman = [
          { name: "nanman", number: 7, suit: "spade" },
          { name: "nanman", number: 7, suit: "club" }
        ];
        game.broadcastAll(() => {
          if (!lib.inpile.includes("nanman")) {
            lib.inpile.add("nanman");
          }
        });
      }
      const result = await player.chooseTarget({
        prompt: "\u8BF7\u9009\u62E9\u3010\u5DE8\u8C61\u3011\u7684\u76EE\u6807",
        prompt2: `\u5C06\u6E38\u620F\u5916\u7684\u968F\u673A\u4E00\u5F20\u3010\u5357\u86EE\u5165\u4FB5\u3011\u4EA4\u7ED9\u4E00\u540D\u89D2\u8272\uFF08\u5269\u4F59${get.cnNumber(_status.sbjuxiang_nanman.length)}\u5F20\uFF09`,
        forced: true,
        ai: (target2) => {
          const player2 = _status.event.player;
          return Math.max(0, target2.getUseValue({ name: "nanman" })) * get.attitude(player2, target2) * (target2 === player2 ? 0.5 : 1);
        }
      }).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      player.logSkill("sbjuxiang", target);
      if (!_status.sbjuxiang_nanman.length) {
        return;
      }
      const info = _status.sbjuxiang_nanman.randomRemove();
      const card = game.createCard2(info);
      const gainEvent = target.gain({ cards: [card], animate: "gain2" });
      gainEvent.giver = player;
      await gainEvent;
    },
    ai: {
      expose: 0.05,
      effect: {
        target(card) {
          if (card.name === "nanman") {
            return [0, 1, 0, 0];
          }
        }
      }
    },
    subSkill: {
      cancel: {
        audio: "sbjuxiang",
        trigger: { target: "useCardToBefore" },
        forced: true,
        priority: 15,
        filter(event, player) {
          return event.card.name === "nanman";
        },
        async content(event, trigger, player) {
          trigger.cancel();
        }
      },
      gain: {
        audio: "sbjuxiang",
        trigger: { global: "useCardAfter" },
        forced: true,
        filter(event, player) {
          return event.card.name === "nanman" && event.player !== player && event.cards.filterInD().length > 0;
        },
        async content(event, trigger, player) {
          await player.gain({ cards: trigger.cards.filterInD(), animate: "gain2" });
        }
      }
    }
  },
  //阿笨
  sbjiang: {
    audio: 2,
    trigger: {
      player: "useCardToPlayered",
      target: "useCardToTargeted"
    },
    filter(event, player) {
      return event.card.name === "juedou" || event.card.name === "sha" && get.color(event.card) === "red";
    },
    frequent: true,
    onremove: true,
    group: ["sbjiang_add", "sbjiang_qiben"],
    async content(event, trigger, player) {
      await player.draw();
    },
    ai: {
      effect: {
        target_use(card, player, target) {
          if (card.name === "sha" && get.color(card) === "red") {
            return [1, 0.6];
          }
        },
        player_use(card, player, target) {
          if (card.name === "sha" && get.color(card) === "red") {
            return [1, 1];
          }
        }
      }
    },
    subSkill: {
      add: {
        audio: "sbjiang",
        trigger: { player: "useCard2" },
        direct: true,
        filter(event, player) {
          if (event.card.name !== "juedou") {
            return false;
          }
          const info = get.info(event.card);
          if (info.allowMultiple === false) {
            return false;
          }
          if (!event.targets || info.multitarget) {
            return false;
          }
          return game.hasPlayer((current) => !event.targets.includes(current) && lib.filter.targetEnabled2(event.card, player, current) && lib.filter.targetInRange(event.card, player, current));
        },
        async content(event, trigger, player) {
          const result = await player.chooseTarget({
            prompt: get.prompt("sbjiang_add"),
            prompt2: `\u4E3A${get.translation(trigger.card)}\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807\uFF0C\u7136\u540E\u5931\u53BB1\u70B9\u4F53\u529B`,
            filterTarget: (_card, player2, target) => {
              if (_status.event.targets.includes(target)) {
                return false;
              }
              return lib.filter.targetEnabled2(_status.event.card, player2, target);
            },
            ai: (target) => {
              const trigger2 = _status.event.getTrigger();
              const player2 = _status.event.player;
              const eff = get.effect(target, trigger2.card, player2, player2);
              if (player2.hasZhuSkill("sbzhiba") && !player2.hasMark("sbjiang")) {
                return eff;
              }
              if (eff + get.effect(player2, { name: "losehp" }, player2) / 8 > 0) {
                return eff;
              }
              return 0;
            }
          }).set("targets", trigger.targets).set("card", trigger.card).forResult();
          if (!result.bool) {
            return;
          }
          if (!event.isMine() && !event.isOnline()) {
            await game.delayx();
          }
          player.logSkill("sbjiang_add", result.targets);
          trigger.targets.addArray(result.targets);
          await player.loseHp();
        }
      },
      qiben: {
        audio: "sbjiang",
        enable: "phaseUse",
        usable(skill, player) {
          return player.hasMark("sbjiang") ? game.countPlayer((current) => current.group === "wu" && current !== player) + 1 : 1;
        },
        viewAs: { name: "juedou" },
        filterCard: true,
        position: "h",
        selectCard: -1,
        prompt() {
          const player = _status.event.player;
          const limit = player.hasMark("sbjiang") ? game.countPlayer((current) => current.group === "wu" && current !== player) + 1 : 1;
          return `\u51FA\u724C\u9636\u6BB5\u9650${get.cnNumber(limit)}\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u6240\u6709\u624B\u724C\u5F53\u3010\u51B3\u6597\u3011\u4F7F\u7528`;
        },
        filter(event, player) {
          const hs = player.getCards("h");
          if (!hs.length) {
            return false;
          }
          for (const card of hs) {
            const mod2 = game.checkMod(card, player, "unchanged", "cardEnabled2", player);
            if (mod2 === false) {
              return false;
            }
          }
          return event.filterCard(get.autoViewAs({ name: "juedou" }, hs));
        },
        ai: {
          order: 1e-3,
          result: {
            player(player, target) {
              const cards2 = player.getCards("h");
              return get.value(cards2, player) * Math.sqrt(cards2.length) <= 12;
            }
          },
          nokeep: true,
          skillTagFilter(player, tag, arg) {
            if (tag !== "nokeep") {
              return;
            }
            if (arg && (!arg.card || get.name(arg.card) !== "tao")) {
              return false;
            }
            const limit = player.hasMark("sbjiang") ? game.countPlayer((current) => current.group === "wu" && current !== player) + 1 : 1;
            return player.isPhaseUsing() && (player.getStat("skill").sbjiang_qiben || 0) < limit && player.hasCard((card) => get.name(card) !== "tao", "h");
          }
        }
      }
    }
  },
  sbhunzi: {
    audio: 2,
    trigger: { player: "dyingAfter" },
    juexingji: true,
    forced: true,
    skillAnimation: true,
    animationColor: "wood",
    derivation: ["sbyingzi", "gzyinghun"],
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.loseMaxHp();
      await player.changeHujia(1, null, true);
      await player.draw(3);
      await player.addSkills(["sbyingzi", "gzyinghun"]);
    },
    ai: {
      threaten(player, target) {
        if (target.hp === 1) {
          return 2;
        }
        return 0.5;
      },
      maixie: true,
      effect: {
        target(card, player, target) {
          if (!target.hasFriend() || target.hp > 1) {
            return;
          }
          if (get.tag(card, "damage") === 1 && (target.hasZhuSkill("sbzhiba") && game.countPlayer((current) => current !== target && current.group === "wu") || player.countCards("hs", (card2) => player.canSaveCard(card2, target)) + target.countCards("hs", (card2) => target.canSaveCard(card2, target)) > 0) && !target.isTurnedOver() && _status.currentPhase !== target && get.distance(_status.currentPhase, target, "absolute") <= 3) {
            return [0.5, 1];
          }
        }
      }
    }
  },
  sbzhiba: {
    audio: 2,
    trigger: { player: "dying" },
    filter(event, player) {
      if (!player.hasZhuSkill("sbzhiba")) {
        return false;
      }
      return player.hp <= 0;
    },
    zhuSkill: true,
    limited: true,
    skillAnimation: true,
    animationColor: "wood",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const targets = game.filterPlayer((current) => current.group === "wu" && current !== player).sortBySeat(_status.currentPhase);
      const num = targets.length;
      let recoverEvent;
      if (num > 0) {
        recoverEvent = player.recover(num);
      }
      player.addMark("sbjiang", 1, false);
      player.addTempSkill("sbzhiba_draw");
      if (recoverEvent) {
        await recoverEvent;
      }
      for (const target of targets) {
        await target.damage({ nosource: true });
      }
    },
    subSkill: {
      draw: {
        trigger: { global: "dieAfter" },
        filter(event, player) {
          return event.getParent(3).name === "sbzhiba";
        },
        forced: true,
        charlotte: true,
        async content(event, trigger, player) {
          await player.draw(3);
        }
      }
    }
  },
  //大乔
  sbguose: {
    audio: 2,
    enable: "phaseUse",
    usable: 4,
    discard: false,
    lose: false,
    delay: false,
    filter(event, player) {
      return player.hasCard((card) => get.suit(card) === "diamond", "hes") || game.hasPlayer((current) => current.hasJudge("lebu"));
    },
    position: "hes",
    filterCard(card, player) {
      if (get.suit(card) !== "diamond") {
        return false;
      }
      if (game.checkMod(card, player, "unchanged", "cardEnabled2", player) === false) {
        return false;
      }
      return true;
    },
    selectCard: [0, 1],
    filterTarget(card, player, target) {
      if (!ui.selected.cards.length) {
        if (target.hasJudge("lebu")) {
          return true;
        }
        return false;
      }
      if (player === target) {
        return false;
      }
      return player.canUse(get.autoViewAs({ name: "lebu" }, ui.selected.cards), target);
    },
    complexSelect: true,
    check(card) {
      return 7 - get.value(card);
    },
    async content(event, trigger, player) {
      const [target] = event.targets;
      if (target.hasJudge("lebu")) {
        await target.discard({ cards: [target.getJudge("lebu")] });
      } else {
        const next = player.useCard({ card: { name: "lebu" }, targets: [target], cards: event.cards });
        next.audio = false;
        await next;
      }
      await player.draw();
    },
    ai: {
      result: {
        target(player, target) {
          if (target.hasJudge("lebu")) {
            return -get.effect(target, { name: "lebu" }, player, target);
          }
          return get.effect(target, { name: "lebu" }, player, target);
        }
      },
      order: 9
    }
  },
  sbliuli: {
    audio: 2,
    inherit: "liuli",
    group: "sbliuli_heart",
    subSkill: {
      heart: {
        trigger: { player: "discardAfter" },
        filter(event, player) {
          var _a;
          const evt = event.getParent("sbliuli", true);
          if (!((_a = evt == null ? void 0 : evt.cards) == null ? void 0 : _a.length)) {
            return false;
          }
          return get.suit(evt.cards[0]) === "heart";
        },
        usable: 1,
        popup: false,
        async cost(event, trigger, player) {
          const sourcex = trigger.getParent("sbliuli", true).getTrigger().player;
          event.result = await player.chooseTarget({
            prompt: `\u6D41\u79BB\uFF1A\u662F\u5426\u4EE4\u4E00\u540D\u4E0D\u4E3A${get.translation(sourcex)}\u7684\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u201C\u6D41\u79BB\u201D\u6807\u8BB0\uFF1F`,
            filterTarget: (card, player2, target) => target !== player2 && target !== get.event().sourcex
          }).set("ai", (target) => {
            return get.attitude(get.player(), target);
          }).set("sourcex", sourcex).forResult();
        },
        async content(event, trigger, player) {
          const target = event.targets[0];
          player.line(target, "green");
          game.countPlayer((current) => current.removeSkill("sbliuli_dangxian"));
          target.addSkill("sbliuli_dangxian");
        }
      },
      dangxian: {
        audio: "sbliuli",
        trigger: { player: "phaseBegin" },
        forced: true,
        charlotte: true,
        mark: true,
        marktext: "\u6D41",
        intro: { content: "\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u6267\u884C\u4E00\u4E2A\u989D\u5916\u7684\u51FA\u724C\u9636\u6BB5" },
        async content(event, trigger, player) {
          player.removeSkill(event.name);
          trigger.phaseList.splice(trigger.num, 0, `phaseUse|${event.name}`);
        }
      }
    }
  },
  //刘表
  sbzishou: {
    audio: 2,
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      if (player === event.player) {
        return false;
      }
      if (!event.player.hasCards("he")) {
        return false;
      }
      return !event.player.hasAllHistory("sourceDamage", (evt) => evt.player === player) && !event.player.hasAllHistory("damage", (evt) => evt.source === player);
    },
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      var _a;
      const result = await trigger.player.chooseCard({
        forced: true,
        prompt: `${get.translation(player)}\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u81EA\u5B88\u3011`,
        prompt2: "\u4EA4\u7ED9\u5176\u4E00\u5F20\u724C",
        position: "he"
      }).forResult();
      if (!result.bool || !((_a = result.cards) == null ? void 0 : _a.length)) {
        return;
      }
      await trigger.player.give(result.cards, player);
    },
    ai: {
      threaten: 3
    }
  },
  sbzongshi: {
    audio: 2,
    trigger: { player: "damageEnd" },
    filter(event, player) {
      if (!event.source || !event.source.isIn()) {
        return false;
      }
      return !player.getStorage("sbzongshi").includes(event.source);
    },
    forced: true,
    onremove: true,
    logTarget: "source",
    async content(event, trigger, player) {
      const discardEvent = trigger.source.chooseToDiscard({
        selectCard: trigger.source.countCards("h"),
        forced: true
      });
      player.markAuto("sbzongshi", [trigger.source]);
      await discardEvent;
    },
    intro: {
      content: "\u5DF2\u6252\u8FC7\u76EE\u6807\uFF1A$"
    },
    ai: {
      threaten: 0.5,
      effect: {
        target(card, player, target, current) {
          if (player._sbzongshi_aiChecking) {
            return;
          }
          if (!get.tag(card, "damage")) {
            return;
          }
          const cards2 = player.getCards("h");
          if (!target.hasFriend()) {
            return;
          }
          player._sbzongshi_aiChecking = true;
          const value = cards2.reduce((p, c) => {
            return p + get.value(c);
          }, 0);
          delete player._sbzongshi_aiChecking;
          if (cards2.length > 5 || value > 5 * cards2.length) {
            return [1, 0, 0, -cards2.length / 2];
          }
          return [1, 0, 0, -0.5];
        }
      }
    }
  },
  //貂蝉
  sblijian: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.countPlayer((current) => current !== player) > 1;
    },
    filterCard: true,
    selectCard: [1, Infinity],
    position: "he",
    filterTarget: lib.filter.notMe,
    selectTarget() {
      return ui.selected.cards.length + 1;
    },
    filterOk() {
      return ui.selected.targets.length === ui.selected.cards.length + 1;
    },
    check(card) {
      const player = get.owner(card);
      const targets = lib.skill.sblijian.selectTargetAi(_status.event, player);
      if (ui.selected.cards.length < targets - 1) {
        if (player.hasSkill("sbbiyue")) {
          return 4 * targets - get.value(card);
        }
        return 6 + targets - get.value(card);
      }
      return 0;
    },
    selectTargetAi: (event, player) => {
      const cache = _status.event.getTempCache("sblijian", "targets");
      if (Array.isArray(cache)) {
        return cache.length;
      }
      let targets = [];
      const cards2 = [0];
      const sbbiyue = player.hasSkill("sbbiyue") ? Math.max(0, 3 - game.countPlayer2((current) => current.hasHistory("damage"))) : 0;
      let alter = [null, 1, 1];
      let temp;
      for (const i of game.players) {
        if (player === i) {
          continue;
        }
        temp = get.effect(i, new lib.element.VCard({ name: "juedou", isCard: true }), i, i);
        if (temp) {
          const att = get.attitude(event.player, i);
          if (!att && sbbiyue || att * temp > 0) {
            targets.push([i, temp, att]);
          } else if (!alter[2]) {
            continue;
          } else if (!att || att > 0 && temp > -15 && i.hp > 2 || att < 0 && temp < 15) {
            alter = [i, temp, att];
          }
        }
      }
      targets.sort((a, b) => {
        if (Boolean(a[2]) !== Boolean(b[2])) {
          return Math.abs(b[2]) - Math.abs(a[2]);
        }
        return Math.abs(b[1]) - Math.abs(a[1]);
      });
      if (targets.length < 2 && alter[0]) {
        targets.push(alter);
      }
      targets = targets.slice(
        0,
        1 + player.countCards("he", (card) => {
          if (lib.filter.cardDiscardable(card, player, "sblijian")) {
            cards2.push(get.value(card));
            return true;
          }
          return false;
        })
      );
      cards2.sort((a, b) => a - b);
      for (const [i, target] of targets.entries()) {
        if (Math.abs(target[1]) < cards2[i] / (1 + sbbiyue)) {
          targets.splice(i, targets.length - i);
          break;
        }
      }
      if (targets.length < 2) {
        event.putTempCache("sblijian", "targets", []);
        return 0;
      }
      event.putTempCache("sblijian", "targets", targets);
      return targets.length;
    },
    multiline: true,
    async content(event, trigger, player) {
      const { targets, target } = event;
      const targetx = targets.slice().sortBySeat(target)[1];
      const card = { name: "juedou", isCard: true };
      if (target.canUse(card, targetx)) {
        await target.useCard({ card, targets: [targetx] });
      }
    },
    ai: {
      threaten: 3,
      order: 7,
      result: {
        player(player, target) {
          const targets = _status.event.getTempCache("sblijian", "targets");
          if (Array.isArray(targets)) {
            for (const arr of targets) {
              if (target === arr[0] && !arr[2]) {
                return 1;
              }
            }
          }
          return 0;
        },
        target(player, target) {
          const targets = _status.event.getTempCache("sblijian", "targets");
          if (Array.isArray(targets)) {
            for (const arr of targets) {
              if (target === arr[0]) {
                if (arr[1] * arr[2] < 0) {
                  return get.sgn(arr[2]);
                }
                return arr[1];
              }
            }
          }
          return 0;
        }
      }
    }
  },
  sbbiyue: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    async content(event, trigger, player) {
      await player.draw(Math.min(4, game.countPlayer2((current) => current.hasHistory("damage")) + 1));
    }
  },
  //陈宫
  sbmingce: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    position: "he",
    filter(event, player) {
      return player.countCards("he") > 0;
    },
    filterCard: true,
    check(card) {
      return 8 - get.value(card);
    },
    filterTarget: lib.filter.notMe,
    selectTarget: 1,
    discard: false,
    lose: false,
    delay: false,
    onremove: true,
    group: "sbmingce_hit",
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      const { target } = event;
      await player.give(cards2, target);
      const choices = ["\u9009\u9879\u4E8C"];
      const choiceList = [`\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u4EE4${get.translation(player)}\u6478\u4E24\u5F20\u724C\u5E76\u83B7\u5F971\u679A\u201C\u7B56\u201D`, "\u6478\u4E00\u5F20\u724C"];
      if (target.hp > 0) {
        choices.unshift("\u9009\u9879\u4E00");
      } else {
        choiceList[0] = `<span style="opacity:0.5">${choiceList[0]}</span>`;
      }
      const result = await target.chooseControl({ controls: choices }).set("choiceList", choiceList).set("prompt", `${get.translation(player)}\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u660E\u7B56\u3011\uFF0C\u8BF7\u9009\u62E9\u4E00\u9879`).set("ai", () => {
        return _status.event.choice;
      }).set("choice", target.hp <= 0 || (target.hp + target.countCards("hs", "tao") > 2 && get.attitude(target, player) > 0 || get.effect(target, { name: "losehp" }, target, target) > 0) && target.hp > 0 ? 0 : 1).forResult();
      if (!result) {
        return;
      }
      if (result.control === "\u9009\u9879\u4E00") {
        await target.loseHp();
        await player.draw(2);
        player.addMark("sbmingce", 1);
      } else {
        await target.draw();
      }
    },
    marktext: "\u7B28",
    intro: {
      name: "\u7B56(\u660E\u7B56)",
      name2: "\u7B56",
      content: "mark"
    },
    ai: {
      result: {
        player: 0.5,
        target: 1
      },
      order: 8.5,
      expose: 0.2
    },
    subSkill: {
      hit: {
        audio: "sbmingce",
        trigger: { player: "phaseUseBegin" },
        filter(event, player) {
          return player.hasMark("sbmingce");
        },
        async cost(event, trigger, player) {
          const num = player.countMark("sbmingce");
          event.result = await player.chooseTarget({ prompt: get.prompt("sbmingce"), prompt2: `\u79FB\u53BB\u6240\u6709\u201C\u7B56\u201D\uFF0C\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u6210${num}\u70B9\u4F24\u5BB3`, filterTarget: lib.filter.notMe }).set("ai", (target) => {
            const player2 = _status.event.player;
            const eff = get.damageEffect(target, player2, player2);
            let num2 = player2.countMark("sbmingce");
            if (target.hasSkillTag("filterDamage", null, { player: player2 })) {
              num2 = 1;
            }
            return eff * num2;
          }).forResult();
        },
        async content(event, trigger, player) {
          const target = event.targets[0];
          const num = player.countMark("sbmingce");
          player.removeMark("sbmingce", num);
          await target.damage(num);
        }
      }
    }
  },
  sbzhichi: {
    audio: 2,
    trigger: { player: "damageEnd" },
    forced: true,
    async content(event, trigger, player) {
      player.addTempSkill("sbzhichi_muteki");
    },
    subSkill: {
      muteki: {
        audio: "sbzhichi",
        trigger: { player: "damageBegin4" },
        charlotte: true,
        forced: true,
        group: "sbzhichi_egg",
        async content(event, trigger, player) {
          trigger.cancel();
        },
        mark: true,
        intro: { content: "\u6211\u65E0\u654C\u5566\uFF01" },
        ai: {
          maixie: true,
          maixie_hp: true,
          nofire: true,
          nothunder: true,
          nodamage: true,
          effect: {
            target(card, player, target, current) {
              if (get.tag(card, "damage")) {
                return "zeroplayertarget";
              }
            }
          }
        }
      },
      egg: {
        trigger: { player: "die" },
        charlotte: true,
        forced: true,
        silent: true,
        forceDie: true,
        async content(event, trigger, player) {
          player.chat("\u4F60\u662F\u771F\u6EF4\u725B\u6279");
        }
      }
    }
  },
  //袁绍
  sbluanji: {
    audio: 2,
    enable: "phaseUse",
    trigger: { global: "respond" },
    viewAs: { name: "wanjian" },
    forced: true,
    locked: false,
    filter(event, player) {
      if (event.name === "chooseToUse") {
        return player.countCards("hs") > 1 && !player.hasSkill("sbluanji_used");
      }
      const evt = event.getParent(2);
      return evt.name === "wanjian" && evt.getParent().player === player && event.player !== player && player.getHistory("gain", (evt2) => {
        return evt2.getParent(2).name === "sbluanji";
      }).length < 3;
    },
    filterCard: true,
    selectCard: 2,
    position: "hs",
    prompt: "\u5C06\u4E24\u5F20\u624B\u724C\u5F53\u3010\u4E07\u7BAD\u9F50\u53D1\u3011\u4F7F\u7528",
    check(card) {
      const player = _status.event.player;
      const targets = game.filterPlayer((current) => {
        return player.canUse("wanjian", current);
      });
      let num = 0;
      for (const target of targets) {
        let eff = get.sgn(get.effect(target, { name: "wanjian" }, player, player));
        if (target.hp === 1) {
          eff *= 1.5;
        }
        if (get.attitude(player, target) === 0 || target.group === "qun") {
          eff += 0.5;
        }
        num += eff;
      }
      if (!player.needsToDiscard(-1)) {
        if (targets.length >= 7) {
          if (num < 1) {
            return 0;
          }
        } else if (targets.length >= 5) {
          if (num < 0.5) {
            return 0;
          }
        }
      }
      return 6 - get.value(card);
    },
    async content(event, trigger, player) {
      await player.draw();
    },
    async precontent(event, trigger, player) {
      player.addTempSkill("sbluanji_used", "phaseUseAfter");
    },
    ai: {
      threaten: 1.6
    },
    subSkill: { used: { charlotte: true } }
  },
  sbxueyi: {
    audio: 2,
    trigger: { player: "useCardToTargeted" },
    filter(event, player) {
      return player.hasZhuSkill("sbxueyi") && event.target !== player && event.target.group === "qun";
    },
    zhuSkill: true,
    forced: true,
    usable: 2,
    logTarget: "target",
    async content(event, trigger, player) {
      await player.draw();
    },
    mod: {
      maxHandcard(player, num) {
        if (player.hasZhuSkill("sbxueyi")) {
          return num + 2 * game.countPlayer((current) => player !== current && current.group === "qun");
        }
      }
    },
    ai: {
      effect: {
        player_use(card, player, target) {
          if (player !== target && target && target.group === "qun" && player.hasZhuSkill("sbxueyi") && player.countSkill("sbxueyi") < 2) {
            return [1, 0.6];
          }
        }
      }
    }
  },
  //庞统
  sblianhuan: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      const filterCard = lib.skill.sblianhuan.filterCard;
      if (typeof filterCard !== "function") {
        return false;
      }
      return player.hasCards(lib.skill.sblianhuan.position, (card) => filterCard(card, player));
    },
    filterTarget(card, player, target) {
      if (player.hasSkill("sblianhuan_blocker")) {
        return false;
      }
      if (!ui.selected.cards.length) {
        return false;
      }
      const vcard = get.autoViewAs({ name: "tiesuo" }, [ui.selected.cards[0]]);
      return player.canUse(vcard, target);
    },
    filterCard: (card, player) => get.suit(card) === "club" && (!player.hasSkill("sblianhuan_blocker") || player.canRecast(card)),
    selectCard: 1,
    position: "hs",
    derivation: "sblianhuan_lv2",
    selectTarget() {
      const card = get.card();
      const player = get.player();
      if (player.hasSkill("sblianhuan_blocker")) {
        return 0;
      }
      if (card === void 0) {
        return 0;
      }
      const range = [0, 2];
      game.checkMod(card, player, range, "selectTarget", player);
      return range;
    },
    filterOk() {
      const card = ui.selected.cards[0];
      if (!card) {
        return false;
      }
      if (get.position(card) === "s" && !ui.selected.targets.length) {
        return false;
      }
      return true;
    },
    check(card) {
      return 6 - get.value(card);
    },
    prompt() {
      const player = _status.event.player;
      const use = !player.hasSkill("sblianhuan_blocker");
      return `\u91CD\u94F8\u4E00\u5F20\u2663\u624B\u724C${use ? "\uFF1B\u6216\u5C06\u4E00\u5F20\u2663\u624B\u724C\u5F53\u3010\u94C1\u7D22\u8FDE\u73AF\u3011\u4F7F\u7528" : ""}`;
    },
    group: ["sblianhuan_use", "sblianhuan_add", "sblianhuan_discard2"],
    multitarget: true,
    multiline: true,
    discard: false,
    lose: false,
    delay: false,
    viewAs: {
      name: "tiesuo"
    },
    prepare: () => void 0,
    async precontent(event, trigger, player) {
      var _a;
      const result = event.result;
      if (!((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length)) {
        delete result.card;
        return;
      }
      player.addTempSkill("sblianhuan_blocker", "phaseUseAfter");
    },
    async content(event, trigger, player) {
      await player.recast(event.cards);
    },
    ai: {
      order: 7,
      result: {
        player: 1,
        target(player, target) {
          if (player.hasSkill("sblianhuan_blocker")) {
            return 0;
          }
          return lib.card.tiesuo.ai.result.target(player, target);
        }
      }
    },
    subSkill: {
      blocker: { charlotte: true },
      use: {
        audio: "sblianhuan",
        trigger: { player: "useCard" },
        filter(event, player) {
          return event.card.name === "tiesuo" && !player.storage.sblianhuan;
        },
        check(event, player) {
          let eff = 0;
          const targets = event.targets.filter((target) => !target.isLinked());
          for (const target of targets) {
            eff += get.attitude(player, target);
          }
          return eff < -1;
        },
        prompt2: "\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u5F53\u6B64\u724C\u6307\u5B9A\u7B2C\u4E00\u4E2A\u76EE\u6807\u540E\uFF0C\u4F60\u968F\u673A\u5F03\u7F6E\u6240\u6709\u4E0D\u5904\u4E8E\u8FDE\u73AF\u72B6\u6001\u7684\u76EE\u6807\u89D2\u8272\u5404\u4E00\u5F20\u624B\u724C",
        async content(event, trigger, player) {
          await player.loseHp();
          if (!trigger.card.storage) {
            trigger.card.storage = {};
          }
          trigger.card.storage.sblianhuan = true;
          trigger._sblianhuan = true;
          player.addTempSkill("sblianhuan_discard", "phaseUseAfter");
        }
      },
      discard: {
        trigger: { global: "useCardToPlayered" },
        forced: true,
        locked: false,
        popup: false,
        charlotte: true,
        filter(event, player) {
          return event.isFirstTarget && event.card.storage && event.card.storage.sblianhuan;
        },
        async content(event, trigger, player) {
          const targets = trigger.targets.filter((target) => !target.isLinked());
          if (!targets.length) {
            return;
          }
          player.logSkill("sblianhuan_discard", targets);
          for (const target of targets) {
            const cards2 = target.getCards("h", (card) => lib.filter.cardDiscardable(card, player, "sblianhuan"));
            if (!cards2.length) {
              continue;
            }
            player.line(target);
            await target.discard({ cards: [cards2.randomGet()] });
          }
        }
      },
      add: {
        trigger: { player: "useCard2" },
        filter(event, player) {
          return event.card.name === "tiesuo" && player.storage.sblianhuan && game.hasPlayer((current) => !event.targets.includes(current) && player.canUse(event.card, current));
        },
        async cost(event, trigger, player) {
          event.result = await player.chooseTarget({
            prompt: get.prompt("sblianhuan_add"),
            prompt2: `\u4E3A${get.translation(trigger.card)}\u989D\u5916\u6307\u5B9A\u4EFB\u610F\u4E2A\u76EE\u6807`,
            selectTarget: [1, Infinity],
            filterTarget: (card, player2, target) => !_status.event.sourcex.includes(target) && player2.canUse(_status.event.card, target),
            ai: (target) => get.effect(target, _status.event.card, _status.event.player, _status.event.player)
          }).set("sourcex", trigger.targets).set("card", trigger.card).forResult();
        },
        async content(event, trigger, player) {
          if (!event.isMine() && !event.isOnline()) {
            await game.delayx();
          }
          trigger.targets.addArray(event.targets);
        }
      },
      discard2: {
        trigger: { player: "useCardToPlayered" },
        forced: true,
        locked: false,
        popup: false,
        filter(event, player) {
          return event.isFirstTarget && event.card.name === "tiesuo" && player.storage.sblianhuan && !event.getParent()._sblianhuan;
        },
        async content(event, trigger, player) {
          const targets = trigger.targets.filter((target) => !target.isLinked());
          if (!targets.length) {
            return;
          }
          player.logSkill("sblianhuan_discard2", targets);
          for (const target of targets) {
            const cards2 = target.getCards("h", (card) => lib.filter.cardDiscardable(card, player, "sblianhuan"));
            if (!cards2.length) {
              continue;
            }
            player.line(target);
            await target.discard({ cards: [cards2.randomGet()] });
          }
        }
      }
    }
  },
  sbniepan: {
    audio: 2,
    enable: "chooseToUse",
    mark: true,
    skillAnimation: true,
    limited: true,
    animationColor: "orange",
    filter(event, player) {
      return event.type === "dying" && player === event.dying;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.discard({ cards: player.getCards("hej") });
      await player.draw(2);
      if (player.hp < 2) {
        await player.recover(2 - player.hp);
      }
      await player.turnOver(false);
      await player.link(false);
      player.storage.sblianhuan = true;
      game.log(player, "\u4FEE\u6539\u4E86", "#g\u3010\u8FDE\u73AF\u3011");
    },
    ai: {
      order: 1,
      skillTagFilter(player, arg, target) {
        if (player !== target || player.storage.sbniepan) {
          return false;
        }
      },
      save: true,
      result: {
        player(player) {
          if (player.hp <= 0) {
            return 10;
          }
          return 0;
        }
      },
      threaten(player, target) {
        if (!target.storage.sbniepan) {
          return 0.6;
        }
      }
    }
  },
  //法正
  sbxuanhuo: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    group: "sbxuanhuo_rob",
    filterTarget(card, player, target) {
      return !target.hasMark("sbxuanhuo_mark") && player !== target;
    },
    filterCard: true,
    position: "he",
    discard: false,
    lose: false,
    delay: false,
    onremove(player) {
      delete player.storage.sbxuanhuo;
      player.unmarkSkill("sbxuanhuo");
    },
    check(card) {
      return 6.5 - get.value(card);
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const cards2 = event.cards;
      await player.give(cards2, target);
      if (player.storage[event.name] && player.storage[event.name][target.playerid]) {
        delete player.storage[event.name][target.playerid];
      }
      target.addMark(`${event.name}_mark`);
      const history = target.getAllHistory("lose");
      if (history.length) {
        history[history.length - 1][`${event.name}_mark`] = true;
      }
    },
    getNum(current, skill, mark) {
      let num = 0;
      const history = current.getAllHistory("lose");
      if (history.length) {
        for (const evt of history.slice().reverse()) {
          if (evt[mark]) {
            break;
          }
          if (typeof skill === "string") {
            if (evt.getParent(2).name === skill || evt.getParent(3).name === skill) {
              num += evt.cards2.length;
            }
          } else {
            const evtx = evt.getParent();
            const player = skill;
            if (evtx.name === "gain") {
              const cards2 = evtx.cards;
              if (evtx.player === player && cards2.length > 0) {
                num += cards2.length;
              }
            } else if (evtx.name === "loseAsync") {
              if (evtx.type !== "gain" || evtx.giver) {
                return false;
              }
              evtx.getl(current).cards2;
              const cardsx = evtx.getg(player);
              if (cardsx.length > 0) {
                num += cardsx.length;
              }
            }
          }
        }
      }
      return num;
    },
    ai: {
      order: 9,
      result: {
        target(player, target) {
          return -Math.sqrt(Math.max(target.hp, 1));
        }
      }
    },
    marktext: "\u60D1",
    intro: {
      content(storage, player) {
        if (!storage || get.is.empty(storage)) {
          return "\u672A\u5F97\u5230\u8FC7\u724C";
        }
        const map = _status.connectMode ? lib.playerOL : game.playerMap;
        let str = "\u5DF2\u5F97\u5230";
        for (const i in storage) {
          str += `${get.translation(map[i])}\u7684${get.cnNumber(storage[i])}\u5F20\u724C\u3001`;
        }
        return str.slice(0, -1);
      }
    },
    subSkill: {
      mark: {
        marktext: "\u7729",
        intro: {
          name: "\u7729\u60D1",
          name2: "\u7729",
          markcount: () => 0,
          content: "\u5DF2\u83B7\u5F97\u201C\u7729\u201D\u6807\u8BB0"
        }
      },
      rob: {
        audio: "sbxuanhuo",
        trigger: {
          global: ["gainAfter", "loseAsyncAfter"]
        },
        filter(event, player, name, target) {
          return target == null ? void 0 : target.isIn();
        },
        getIndex(event, player) {
          const evt = event.getParent("phaseDraw");
          if ((evt == null ? void 0 : evt.name) === "phaseDraw") {
            return false;
          }
          return game.filterPlayer((current) => {
            if (!event.getg(current).length || !current.hasMark("sbxuanhuo_mark")) {
              return false;
            }
            if ((evt == null ? void 0 : evt.player) === current) {
              return false;
            }
            if (lib.skill.sbxuanhuo.getNum(current, "sbxuanhuo_rob", "sbxuanhuo_mark") >= 5) {
              return false;
            }
            return current.hasCard((card) => lib.filter.canBeGained(card, current, player), "he");
          }).sortBySeat();
        },
        logTarget(event, player, triggername, target) {
          return target;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          const target = event.targets[0];
          const hs = target.getCards("h", (card) => lib.filter.canBeGained(card, target, player));
          if (hs.length) {
            await player.gain({ cards: [hs.randomGet()], source: target, animate: "giveAuto" });
            if (!player.storage.sbxuanhuo) {
              player.storage.sbxuanhuo = {};
            }
            player.storage.sbxuanhuo[target.playerid] = lib.skill.sbxuanhuo.getNum(target, "sbxuanhuo_rob", "sbxuanhuo_mark");
            player.markSkill("sbxuanhuo");
          }
        }
      }
    }
  },
  sbenyuan: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player, name, target) {
      return target == null ? void 0 : target.isIn();
    },
    getIndex(event, player) {
      return game.filterPlayer((target) => target.hasMark("sbxuanhuo_mark")).sortBySeat();
    },
    logTarget(event, player, triggername, target) {
      return target;
    },
    logAudio: (index) => typeof index === "number" ? `sbenyuan${index}.mp3` : 2,
    direct: true,
    locked: true,
    async content(event, trigger, player) {
      const target = event.targets[0];
      target.clearMark("sbxuanhuo_mark");
      for (const current of game.players) {
        const storage = current.storage.sbxuanhuo;
        if (storage && storage[target.playerid]) {
          delete storage[target.playerid];
        }
        if (storage && get.is.empty(storage)) {
          delete current.storage.sbxuanhuo;
          current.unmarkSkill("sbxuanhuo");
        }
      }
      const num = lib.skill.sbxuanhuo.getNum(target, player, "sbxuanhuo_mark");
      player.logSkill("sbenyuan", target, null, null, [num >= 3 ? 1 : 2]);
      if (num >= 3) {
        const num2 = Math.min(player.countCards("he"), 3);
        if (num2) {
          await player.chooseToGive({ target, prompt: `\u6069\u6028\uFF1A\u4EA4\u7ED9${get.translation(target)}${get.cnNumber(num2)}\u5F20\u724C`, forced: true, selectCard: num2, position: "he" });
        }
      } else {
        await target.loseHp();
        await player.recover();
      }
    },
    ai: {
      combo: "sbxuanhuo"
    }
  },
  //姜维
  sbtiaoxin: {
    audio: 4,
    enable: "phaseUse",
    usable: 1,
    logAudio: (index) => typeof index === "number" ? `sbtiaoxin${index}.mp3` : 2,
    filter(event, player) {
      return game.hasPlayer((current) => current !== player);
    },
    chooseButton: {
      dialog(event, player) {
        const choiceList = [
          ["juedou", "\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u4F5C\u3010\u51B3\u6597\u3011\u5BF9\u4F60\u4F7F\u7528\uFF0C\u5426\u5219\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u724C"],
          ["sha", "\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u5426\u5219\u4F60\u5F03\u7F6E\u5176\u4E00\u5F20\u724C"],
          ["all", "\u80CC\u6C34\uFF1A\u672C\u56DE\u5408\u4F60\u4E0E\u5176\u53D7\u5230\u7684\u4F24\u5BB3+1"]
        ];
        return ui.create.dialog("\u6311\u8845\uFF1A\u9009\u62E9\u4E00\u9879\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6267\u884C", [choiceList, "textbutton"], "hidden");
      },
      check(button) {
        const event = get.event();
        const player = get.player();
        const effect = get.info("sbtiaoxin").getEffect(event, player);
        return effect.indexOf(button.link);
      },
      backup(links, player) {
        return {
          audio: "sbtiaoxin",
          control: links[0],
          filterTarget: lib.filter.notMe,
          logAudio: (event, player2) => {
            var _a;
            const control = (_a = get.info("sbtiaoxin_backup")) == null ? void 0 : _a.control;
            return control === "all" ? ["sbtiaoxin3.mp3", "sbtiaoxin4.mp3"] : 2;
          },
          async content(event, trigger, player2) {
            const { control } = get.info(event.name);
            const { target } = event;
            if (control === "all") {
              player2.popup("\u80CC\u6C34", "fire");
              player2.addTempSkill("sbtiaoxin_damage");
              player2.addMark("sbtiaoxin_damage", 1, false);
              target.addTempSkill("sbtiaoxin_damage");
              target.addMark("sbtiaoxin_damage", 1, false);
            }
            if (control !== "sha") {
              const next = target.chooseToUse();
              next.set("openskilldialog", `\u6311\u8845\uFF1A\u662F\u5426\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A\u51B3\u6597\u5BF9${get.translation(player2)}\u4F7F\u7528\uFF1F`);
              next.set("norestore", true);
              next.set("_backupevent", "sbtiaoxin_backupx");
              next.set("targetRequired", true);
              next.set("complexTarget", true);
              next.set("sourcex", player2);
              next.set("custom", {
                add: {},
                replace: { window() {
                } }
              });
              next.set("filterTarget", (card, player3, target2) => {
                const { sourcex } = get.event();
                if (target2 !== sourcex && !ui.selected.targets.includes(sourcex)) {
                  return false;
                }
                return lib.filter.targetEnabled(card, player3, target2);
              });
              next.backup("sbtiaoxin_backupx");
              const result = await next.forResult();
              if (!(result == null ? void 0 : result.bool)) {
                target.addTempSkill("sbtiaoxin_xiongluan");
              }
            }
            if (control !== "juedou") {
              const result = await target.chooseToUse({
                filterCard: (card, player3, event2) => {
                  if (get.name(card) !== "sha") {
                    return false;
                  }
                  return lib.filter.filterCard(card, player3, event2);
                },
                prompt: `\u6311\u8845\uFF1A\u5BF9${get.translation(player2)}\u4F7F\u7528\u4E00\u5F20\u6740\uFF0C\u6216\u88AB\u5176\u5F03\u7F6E\u4E00\u5F20\u724C`
              }).set("targetRequired", true).set("complexTarget", true).set("filterTarget", (card, player3, target2) => {
                const { sourcex } = get.event();
                if (target2 !== sourcex && !ui.selected.targets.includes(sourcex)) {
                  return false;
                }
                return lib.filter.targetEnabled(card, player3, target2);
              }).set("sourcex", player2).forResult();
              if (!(result == null ? void 0 : result.bool)) {
                await player2.discardPlayerCard({ target, position: "he", forced: true });
              }
            }
          },
          ai1: () => 1,
          ai2(target) {
            const player2 = get.player();
            const { control } = get.info("sbtiaoxin_backup");
            const val = get.info("sbtiaoxin").ai.result.player(player2, target) + 1;
            let eff = get.effect(target, { name: "juedou" }, player2, player2) - target.countCards("h") / 4;
            if (control === "sha") {
              eff = 0;
            }
            if (control !== "juedou") {
              eff += val;
            }
            return eff;
          }
        };
      },
      prompt(links, player) {
        const list = ["1.\u5176\u9700\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u4F5C\u3010\u51B3\u6597\u3011\u5BF9\u4F60\u4F7F\u7528\uFF0C\u5426\u5219\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u724C", "2.\u5176\u9700\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u5426\u5219\u4F60\u5F03\u7F6E\u5176\u4E00\u5F20\u724C", "3.\u672C\u56DE\u5408\u4F60\u4E0E\u5176\u53D7\u5230\u7684\u4F24\u5BB3+1"];
        const control = links[0];
        return `###\u6311\u8845\uFF1A\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272###${control === "all" ? list.join("<br>") : list[control === "sha" ? 1 : 0].slice(2)}`;
      }
    },
    getEffect(event, player) {
      if (!event.tiaoxinEffect) {
        const targets1 = game.filterPlayer((current) => {
          if (get.attitude(player, current) >= 0) {
            return false;
          }
          return get.effect(current, { name: "juedou" }, player, player) > 0 || current.countCards("h") <= player.countCards("hs", "sha");
        });
        const targets2 = game.filterPlayer((current) => {
          return get.info("sbtiaoxin").ai.result.player(player, current) > -1;
        });
        const result = ["sha"];
        result[targets1.length > targets2.length ? "push" : "unshift"]("juedou");
        const bool = targets1.length && targets2.length && targets1.containsSome(...targets2);
        result[bool ? "push" : "unshift"]("all");
        event.tiaoxinEffect = result;
        return result;
      }
      return event.tiaoxinEffect;
    },
    ai: {
      threaten: 1.2,
      order: 4,
      expose: 0.2,
      result: {
        player(player, target) {
          if (!target) {
            return game.countPlayer((current) => {
              if (get.attitude(player, current) >= 0) {
                return false;
              }
              if (!current.countCards("h")) {
                return true;
              }
              return get.info("sbtiaoxin").ai.result.player(player, current) > -1;
            });
          }
          if (!target.canUse("sha", player)) {
            return 0;
          }
          if (target.countCards("h") === 0) {
            return 0;
          }
          if (target.countCards("h") === 1) {
            return -0.1;
          }
          if (player.hp <= 2) {
            return -2;
          }
          if (player.countCards("h", "shan") === 0) {
            return -1;
          }
          return -0.5;
        }
      }
    },
    subSkill: {
      backup: {},
      damage: {
        trigger: {
          player: "damageBegin3"
        },
        charlotte: true,
        filter(event, player) {
          return player.countMark("sbtiaoxin_damage");
        },
        async cost(event) {
          event.result = {
            bool: true,
            skill_popup: false
          };
        },
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
        },
        mark: true,
        onremove: true,
        intro: {
          content: "\u672C\u56DE\u5408\u53D7\u5230\u7684\u4F24\u5BB3+$"
        }
      },
      backupx: {
        filterCard(card) {
          return get.itemtype(card) === "card";
        },
        viewAs: {
          name: "juedou"
        },
        selectCard: 1,
        position: "hs",
        ai1(card) {
          return 7 - get.value(card);
        },
        log: false
      },
      xiongluan: {
        charlotte: true,
        mark: true,
        marktext: "\u8845",
        mod: {
          cardEnabled2(card) {
            if (get.position(card) === "h") {
              return false;
            }
          }
        },
        intro: {
          content: "\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u624B\u724C"
        }
      }
    }
  },
  sbzhiji: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    juexingji: true,
    forced: true,
    skillAnimation: true,
    animationColor: "fire",
    filter(event, player) {
      return player.countCards("h") <= player.hp;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.loseMaxHp();
      await player.recover();
      await player.draw(2);
      await player.addSkills("sbbeifa");
    },
    derivation: "sbbeifa"
  },
  sbbeifa: {
    audio: 5,
    chargeSkill: 9,
    logAudio: (index) => typeof index === "number" ? `sbbeifa${index}.mp3` : 2,
    init(player, skill) {
      player.addCharge(3, false);
    },
    onremove: true,
    intro: {
      content: "\u5DF2\u8BB0\u5F55\u724C\u540D\uFF1A$"
    },
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      const cards2 = event.sbbeifa;
      return (cards2 == null ? void 0 : cards2.length) > 0 && player.countCards("hs") > 0;
    },
    onChooseToUse(event) {
      if (game.online || event.sbbeifa) {
        return;
      }
      const player = event.player;
      const list = get.inpileVCardList((list2) => {
        if (!["basic", "trick", "delay"].includes(list2[0])) {
          return false;
        }
        if (player.getStorage("sbbeifa").includes(list2[2])) {
          return false;
        }
        const info = lib.card[list2[2]];
        if (!info || info.notarget) {
          return false;
        }
        if (get.cardNameLength(list2[2]) > player.countCharge()) {
          return false;
        }
        return !player.canUse(list2[2], player, null, event) && game.hasPlayer((current) => {
          return player.canUse(list2[2], current, null, event);
        });
      });
      event.set("sbbeifa", list);
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u5317\u4F10", [event.sbbeifa, "vcard"], "hidden");
      },
      check(button) {
        const player = _status.event.player;
        const card = { name: button.link[2] };
        return player.getUseValue(card);
      },
      backup(links, player) {
        return {
          audio: "sbbeifa",
          logAudio: () => "sbbeifa",
          viewAs: {
            name: links[0][2],
            nature: links[0][3]
          },
          ai1: (card) => 7 - get.value(card),
          async precontent(event, trigger, player2) {
            const name = event.result.card.name;
            player2.logSkill("sbbeifa", null, null, null, [get.rand(3, 4)]);
            player2.addSkill("sbbeifa_used");
            player2.markAuto("sbbeifa", name);
            player2.removeCharge(get.cardNameLength(name));
            await event.trigger("sbbeifaRecord");
          },
          filterCard: true,
          position: "hs",
          popname: true,
          log: false
        };
      },
      prompt(links, player) {
        return `\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A${get.translation(links[0][3]) || ""}${get.translation(links[0][2])}\u4F7F\u7528`;
      }
    },
    ai: {
      order: 6,
      result: { player: 1 }
    },
    group: ["sbbeifa_backflow", "sbbeifa_benghuai"],
    subSkill: {
      used: {
        charlotte: true,
        onremove(player, skill) {
          player.setStorage("sbbeifa", [], true);
        }
      },
      backup: {},
      benghuai: {
        audio: ["sbbeifa5.mp3"],
        trigger: {
          player: ["damageEnd", "sbbeifaRecord"]
        },
        forced: true,
        locked: false,
        filter(event, player) {
          var _a;
          if (event.name === "damage") {
            return player === _status.currentPhase;
          }
          return ((_a = player.getStorage("sbbeifa")) == null ? void 0 : _a.length) === 9 - player.countMark("sbbeifa_benghuai");
        },
        async content(event, trigger, player) {
          player.removeSkill("sbbeifa_used");
          if (player.countMark(event.name) < 8) {
            player.addMark(event.name, 1, false);
            game.log(player, "\u56E0", "#g\u3010\u5317\u4F10\u3011", "\u63D0\u4F9B\u7684\u84C4\u529B\u503C\u4E0A\u9650-1");
            if (player.countCharge(true) < 0) {
              player.removeCharge(-player.countCharge(true));
            }
          }
        },
        mod: {
          maxCharge(player, max) {
            return max - player.countMark("sbbeifa_benghuai");
          }
        }
      },
      backflow: {
        audio: ["sbbeifa1.mp3", "sbbeifa2.mp3"],
        trigger: {
          global: ["loseAfter", "loseAsyncAfter", "useCard", "respond"]
        },
        forced: true,
        locked: false,
        filter(event, player) {
          var _a;
          if (player !== _status.currentPhase) {
            return false;
          }
          if (event.name.indexOf("lose") === 0) {
            return event.type === "discard" && game.hasPlayer2((current) => {
              var _a2, _b;
              return (_b = (_a2 = event.getl(current)) == null ? void 0 : _a2.cards2) == null ? void 0 : _b.length;
            });
          }
          return get.is.convertedCard(event.card) && ((_a = event.cards) == null ? void 0 : _a.length);
        },
        async content(event, trigger, player) {
          let num = 0;
          if (trigger.name.indexOf("lose") === 0) {
            game.filterPlayer2(
              (current) => {
                num += trigger.getl(current).cards2.length;
              },
              null,
              true
            );
          } else {
            num += trigger.cards.length;
          }
          player.addCharge(num);
        }
      }
    }
  },
  //刘备
  sbrende: {
    audio: 2,
    enable: ["chooseToUse", "chooseToRespond"],
    chargeSkill: 8,
    init(player, skill) {
      player.markSkill("charge");
    },
    filter(event, player) {
      if (event.type === "wuxie") {
        return false;
      }
      const storage = player.getStorage("sbrende_used");
      if (event.type === "phase" && player.hasCards("he") && game.hasPlayer((current) => {
        return !storage.includes(current) && current !== player;
      })) {
        return true;
      }
      if (player.countCharge() < 2 || storage.includes("card")) {
        return false;
      }
      return get.inpileVCardList((info) => {
        if (!["basic", "trick"].includes(info[0])) {
          return false;
        }
        return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
      }).length;
    },
    group: ["sbrende_gain"],
    chooseButton: {
      dialog(event, player) {
        const dialog = ui.create.dialog("\u4EC1\u5FB7");
        const storage = player.getStorage("sbrende_used");
        const cards2 = [];
        dialog.direct = true;
        if (event.type === "phase" && player.hasCards("he") && game.hasPlayer((current) => !storage.includes(current) && current !== player)) {
          dialog.add([[["give", "\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272\u724C"]], "tdnodes"]);
        }
        if (player.countCharge() > 1 && !storage.includes("card")) {
          cards2.addArray(
            get.inpileVCardList((info) => {
              if (info[0] !== "basic") {
                return false;
              }
              const card = { name: info[2], nature: info[3], isCard: true };
              return event.filterCard(card, player, event);
            })
          );
          if (cards2.length) {
            dialog.addText("\u89C6\u4E3A\u4F7F\u7528\u57FA\u672C\u724C");
            dialog.add([cards2, "vcard"]);
          }
        }
        return dialog;
      },
      check(button, player) {
        if (typeof button.link === "string") {
          return 0.1;
        }
        if (_status.event.getParent().type !== "phase") {
          return 1;
        }
        return _status.event.player.getUseValue({
          name: button.link[2],
          nature: button.link[3]
        });
      },
      backup(links, player) {
        const isUse = links[0] !== "give";
        const backup = get.copy(lib.skill[`sbrende_${isUse ? "use" : "give"}`]);
        if (isUse) {
          const card = links[0];
          backup.viewAs = { name: card[2], nature: card[3], isCard: true };
        }
        return backup;
      },
      prompt(links, player) {
        const isUse = links[0] !== "give";
        return isUse ? `\u79FB\u53BB2\u70B9\u84C4\u529B\u70B9\uFF0C\u89C6\u4E3A\u4F7F\u7528\u6216\u6253\u51FA${get.translation(links[0][3]) || ""}${get.translation(links[0][2])}` : `###\u4EC1\u5FB7###\u51FA\u724C\u9636\u6BB5\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4EFB\u610F\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u4F60\u83B7\u5F97\u7B49\u91CF\u84C4\u529B\u70B9`;
      }
    },
    hiddenCard(player, name) {
      return get.type(name) === "basic" && player.countCharge() > 1 && !player.hasSkill("sbrende_used");
    },
    marktext: "\u4EC1",
    intro: {
      name: "\u4EC1\u671B",
      name2: "\u4EC1\u671B",
      content: "mark"
    },
    ai: {
      respondSha: true,
      respondShan: true,
      save: true,
      skillTagFilter(player) {
        return player.countCharge() > 1 && !player.getStorage("sbrende_used").includes("card");
      },
      order(item, player) {
        if (_status.event.type === "phase") {
          return 7.1;
        }
        return 4;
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
      mark: { mark: true, intro: { content: "\u56E0\u4EC1\u5FB7\u83B7\u5F97\u8FC7\u724C" }, charlotte: true },
      backup: {},
      used: { charlotte: true, onremove: true },
      use: {
        audio: "sbrende",
        filterCard: () => false,
        selectCard: -1,
        popname: true,
        log: false,
        async precontent(event, trigger, player) {
          player.logSkill("sbrende");
          player.removeCharge(2);
          player.addTempSkill("sbrende_used");
          player.markAuto("sbrende_used", "card");
        }
      },
      give: {
        audio: "sbrende",
        filterCard: true,
        selectCard: [1, Infinity],
        allowChooseAll: true,
        position: "he",
        discard: false,
        lose: false,
        delay: false,
        filterTarget(card, player, target) {
          if (player.getStorage("sbrende_used").includes(target)) {
            return false;
          }
          return player !== target;
        },
        selectTarget: 1,
        prompt(event) {
          return `\u51FA\u724C\u9636\u6BB5\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4EFB\u610F\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u4F60\u83B7\u5F97\u7B49\u91CF\u84C4\u529B\u70B9`;
        },
        ai1(card) {
          const player = get.owner(card);
          if (ui.selected.cards.length && ui.selected.cards[0].name === "du") {
            return 0;
          }
          if (ui.selected.cards.length + player.countCharge() > player.getMaxCharge()) {
            return 0;
          }
          if (!ui.selected.cards.length && card.name === "du") {
            return 20;
          }
          if (ui.selected.cards.length >= Math.max(2, player.countCards("he") - player.hp)) {
            return 0;
          }
          if (player.countCards("he") <= 1) {
            const players = game.filterPlayer();
            for (const current of players) {
              if (current.hasSkill("haoshi") && !current.isTurnedOver() && !current.hasJudge("lebu") && get.attitude(player, current) >= 3 && get.attitude(current, player) >= 3) {
                return 11 - get.value(card);
              }
            }
            if (player.countCards("he") > player.hp) {
              return 10 - get.value(card);
            }
            if (player.countCards("he") > 2) {
              return 6 - get.value(card);
            }
            return -1;
          }
          return 18 - (ui.selected.cards.length + player.countCharge()) - get.value(card);
        },
        async content(event, trigger, player) {
          const { cards: cards2, target } = event;
          player.addTempSkill("sbrende_used");
          player.markAuto("sbrende_used", [target]);
          target.addSkill("sbrende_mark");
          player.markAuto("sbrende_givenx", [target]);
          player.when({
            global: "phaseUseAfter"
          }).step(async (event2, trigger2, player2) => {
            player2.unmarkAuto("sbrende_used", [target]);
          });
          await player.give(cards2, target);
          await player.addCharge(cards2.length);
        },
        ai2(target) {
          if (target.hasSkillTag("nogain")) {
            return 0;
          }
          if (ui.selected.cards.length && ui.selected.cards[0].name === "du") {
            if (target.hasSkillTag("nodu")) {
              return 0;
            }
            return -10;
          }
          if (target.hasJudge("lebu")) {
            return 0;
          }
          const nh = target.countCards("h");
          return Math.max(1, 5 - nh) * get.attitude(get.player(), target);
        }
      },
      gain: {
        audio: "sbrende",
        trigger: { player: "phaseUseBegin" },
        forced: true,
        locked: false,
        filter(event, player) {
          return player.countCharge(true);
        },
        async content(event, trigger, player) {
          player.addCharge(2);
        }
      }
    }
  },
  sbzhangwu: {
    audio: 2,
    forced: true,
    trigger: { global: "die" },
    filter(event, player) {
      return player.getStorage("sbrende_givenx").concat([player]).includes(event.source);
    },
    async content(event, trigger, player) {
      await player.draw(3);
    },
    group: "sbzhangwu_longnu",
    subSkill: {
      longnu: {
        audio: "sbzhangwu",
        forced: true,
        trigger: { global: "dieAfter" },
        intro: {
          markcount: (storage, player) => player.countMark("sbzhangwu_longnu2"),
          content(storage, player) {
            return `\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570/\u653B\u51FB\u8303\u56F4+${player.countMark("sbzhangwu_longnu2")}`;
          }
        },
        mod: {
          maxCharge(player, num) {
            return num - player.countMark("sbzhangwu_longnu");
          },
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + player.countMark("sbzhangwu_longnu2");
            }
          },
          attackRange(player, num) {
            return num + player.countMark("sbzhangwu_longnu2");
          },
          cardname(card, player) {
            const colors = player.getStorage("sbzhangwu");
            if (colors.includes(get.color(card))) {
              return "sha";
            }
          },
          cardnature(card, player) {
            const colors = player.getStorage("sbzhangwu");
            if (get.color(card) === "red" && colors.includes("red")) {
              return "fire";
            }
            if (get.color(card) === "black" && colors.includes("black")) {
              return "thunder";
            }
          }
        },
        filter(event, player) {
          return player.getStorage("sbrende_givenx").includes(event.player) && player.getMaxCharge() > 0;
        },
        async content(event, trigger, player) {
          const num = Math.floor(player.getMaxCharge() / 2);
          player.addMark(event.name, num, false);
          if (player.countCharge() > player.getMaxCharge()) {
            player.removeCharge(player.countCharge() - player.getMaxCharge(), false);
          }
          player.markSkill("charge");
          game.log(player, "\u7684\u84C4\u529B\u503C\u4E0A\u9650\u51CF\u534A");
          player.addMark(event.name + "2", 1, false);
          player.markSkill(event.name);
          const list = ["red", "black"];
          const result = await player.chooseControl({
            prompt: "\u5F70\u6B66\uFF1A\u9009\u62E9\u4E00\u79CD\u989C\u8272\u7684\u624B\u724C\u89C6\u4E3A\u6740\uFF08\u7EA2\u8272\u89C6\u4E3A\u706B\u3010\u6740\u3011\uFF0C\u9ED1\u8272\u89C6\u4E3A\u96F7\u3010\u6740\u3011\uFF09",
            controls: list,
            ai() {
              return get.event().controls.randomGet();
            }
          }).forResult();
          if (typeof result.control == "string") {
            player.markAuto("sbzhangwu", [result.control]);
          }
        }
      }
    }
  },
  sbjijiang: {
    audio: 2,
    trigger: { player: "phaseUseEnd" },
    zhuSkill: true,
    popup: false,
    filter(event, player) {
      if (!player.hasZhuSkill("sbjijiang")) {
        return false;
      }
      return game.hasPlayer((current) => {
        if (current.group !== "shu" || player === current || current.hp < player.hp) {
          return false;
        }
        return game.hasPlayer((currentx) => current.inRange(currentx));
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({ prompt: get.prompt2(event.skill), selectTarget: 2 }).set("filterTarget", (card, player2, target) => {
        if (!ui.selected.targets.length) {
          return target.group === "shu" && target.hp >= player2.hp && target !== player2;
        }
        const current = ui.selected.targets[0];
        return current.inRange(target);
      }).set("targetprompt", ["\u8FDB\u884C\u9009\u62E9", "\u51FA\u6740\u5BF9\u8C61"]).set("multitarget", true).set("ai", (target) => {
        const player2 = _status.event.player;
        if (ui.selected.targets.length) {
          const current = ui.selected.targets[0];
          return get.effect(target, new lib.element.VCard({ name: "sha", isCard: true }), current, player2);
        }
        const curs = game.filterPlayer((current) => {
          return target !== current && target.inRange(current) && target.canUse({ name: "sha", isCard: true }, current, false);
        });
        if (!curs.length) {
          const att = get.attitude(player2, target);
          if (att >= 0) {
            return 0;
          }
          return -att * get.threaten(target, player2);
        }
        return curs.reduce((max, i) => Math.max(max, get.effect(i, new lib.element.VCard({ name: "sha", isCard: true }), target, player2)), -1);
      }).forResult();
    },
    async content(event, trigger, player) {
      const targets = event.targets;
      player.logSkill("sbjijiang", targets, false);
      player.line2(targets);
      const choiceList = [`\u89C6\u4E3A\u5BF9${get.translation(targets[1])}\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011`, "\u4F60\u7684\u4E0B\u4E00\u4E2A\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u524D\uFF0C\u8DF3\u8FC7\u6B64\u9636\u6BB5"];
      let result;
      if (!targets[0].canUse({ name: "sha", isCard: true }, targets[1], false)) {
        result = { index: 1 };
      } else {
        result = await targets[0].chooseControl().set("choiceList", choiceList).set("ai", () => {
          return _status.event.choice;
        }).set("choice", get.effect(targets[1], { name: "sha" }, targets[0], targets[0]) > get.effect(targets[0], { name: "lebu" }, targets[0], targets[0]) ? 0 : 1).forResult();
      }
      if (result.index === 0) {
        await targets[0].useCard({ card: { name: "sha", isCard: true }, targets: [targets[1]], addCount: false });
      } else {
        targets[0].addSkill("sbjijiang_skip");
      }
    },
    subSkill: {
      skip: {
        trigger: { player: "phaseUseBefore" },
        charlotte: true,
        forced: true,
        async content(event, trigger, player) {
          trigger.cancel();
          player.removeSkill("sbjijiang_skip");
        }
      }
    }
  },
  //赵云
  sblongdan: {
    audio: 2,
    enable: ["chooseToUse", "chooseToRespond"],
    chargeSkill: 3,
    init(player) {
      player.addCharge(1, false);
    },
    filter(event, player) {
      if (event.type === "wuxie" || !player.countCharge()) {
        return false;
      }
      const marked = player.hasSkill("sblongdan_mark", null, null, false);
      for (const name of lib.inpile) {
        if (!marked && name !== "sha" && name !== "shan") {
          continue;
        }
        if (get.type(name) !== "basic") {
          continue;
        }
        if (player.hasCard(lib.skill.sblongdan.getFilter(name, player), "hs")) {
          if (event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) {
            return true;
          }
          if (marked && name === "sha") {
            for (const nature of lib.inpile_nature) {
              if (event.filterCard(get.autoViewAs({ name, nature }, "unsure"), player, event)) {
                return true;
              }
            }
          }
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        const list = [];
        const marked = player.hasSkill("sblongdan_mark", null, null, false);
        for (const name of lib.inpile) {
          if (!marked && name !== "sha" && name !== "shan") {
            continue;
          }
          if (get.type(name) !== "basic") {
            continue;
          }
          if (player.hasCard(lib.skill.sblongdan.getFilter(name, player), "hs")) {
            if (event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) {
              list.push(["\u57FA\u672C", "", name]);
            }
            if (marked && name === "sha") {
              for (const nature of lib.inpile_nature) {
                if (event.filterCard(get.autoViewAs({ name, nature }, "unsure"), player, event)) {
                  list.push(["\u57FA\u672C", "", name, nature]);
                }
              }
            }
          }
        }
        const dialog = ui.create.dialog("\u9F99\u80C6", [list, "vcard"], "hidden");
        dialog.direct = true;
        return dialog;
      },
      check(button) {
        if (_status.event.getParent().type !== "phase") {
          return 1;
        }
        const player = _status.event.player;
        const card = { name: button.link[2], nature: button.link[3] };
        if (card.name === "jiu" && Math.min(player.countMark("charge"), player.countCards("h", { type: "basic" })) < 2) {
          return 0;
        }
        return player.getUseValue(card, null, true);
      },
      backup(links, player) {
        return {
          audio: "sblongdan",
          viewAs: {
            name: links[0][2],
            nature: links[0][3]
          },
          filterCard: lib.skill.sblongdan.getFilter(links[0][2], player),
          position: "he",
          popname: true,
          check(card) {
            return 6 / Math.max(1, get.value(card));
          },
          async precontent(event, trigger, player2) {
            player2.removeCharge();
            player2.addTempSkill("sblongdan_draw");
          }
        };
      },
      prompt(links, player) {
        const marked = player.hasSkill("sblongdan_mark", null, null, false);
        const card = {
          name: links[0][2],
          nature: links[0][3],
          isCard: true
        };
        if (marked) {
          return `\u5C06\u4E00\u5F20\u57FA\u672C\u724C\u5F53\u505A${get.translation(card)}\u4F7F\u7528`;
        }
        return `\u5C06\u4E00\u5F20${card.name === "sha" ? "\u95EA" : "\u6740"}\u5F53\u505A${get.translation(card)}\u4F7F\u7528`;
      }
    },
    hiddenCard(player, name) {
      if (get.type(name) !== "basic" || !player.countCharge()) {
        return false;
      }
      const marked = player.hasSkill("sblongdan_mark", null, null, false);
      if (!marked && name !== "sha" && name !== "shan") {
        return false;
      }
      return player.hasCard(lib.skill.sblongdan.getFilter(name, player), "hs");
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag) {
        return lib.skill.sblongdan.hiddenCard(player, tag === "respondSha" ? "sha" : "shan");
      },
      order: 9,
      result: {
        player(player) {
          if (_status.event.dying) {
            return get.attitude(player, _status.event.dying);
          }
          return 1;
        }
      }
    },
    getFilter(name, player) {
      if (!player.hasSkill("sblongdan_mark", null, null, false)) {
        if (name === "sha") {
          return { name: "shan" };
        }
        if (name === "shan") {
          return { name: "sha" };
        }
        return () => false;
      }
      return { type: "basic" };
    },
    group: "sblongdan_charge",
    derivation: "sblongdan_shabi",
    onremove(player) {
      player.removeSkill("sblongdan_mark");
    },
    subSkill: {
      backup: {},
      mark: { charlotte: true },
      draw: {
        charlotte: true,
        trigger: { player: ["useCardAfter", "respondAfter"] },
        forced: true,
        popup: false,
        filter(event, player) {
          return event.skill === "sblongdan_backup";
        },
        async content(event, trigger, player) {
          await player.draw();
        }
      },
      charge: {
        audio: "sblongdan",
        trigger: {
          global: "phaseEnd"
        },
        forced: true,
        filter(event, player) {
          return player.countCharge(true);
        },
        async content(event, trigger, player) {
          player.addCharge();
        }
      }
    }
  },
  sbjizhu: {
    audio: 3,
    logAudio: () => 2,
    trigger: { player: "phaseZhunbeiBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({ filterTarget: lib.filter.notMe, prompt: get.prompt(event.skill), prompt2: "\u548C\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C\u201C\u534F\u529B\u201D" }).set("ai", (target) => {
        return get.threaten(target) * Math.sqrt(1 + target.countCards("h")) * (target.isTurnedOver() || target.hasJudge("lebu") ? 0.1 : 1);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await player.chooseCooperationFor(target, "sbjizhu").set("ai", (button) => {
        let base = 0;
        switch (button.link) {
          case "cooperation_damage":
            base = 0.1;
            break;
          case "cooperation_draw":
            base = 0.6;
            break;
          case "cooperation_discard":
            base = 0.1;
            break;
          case "cooperation_use":
            base = 0.6;
            break;
        }
        return base + Math.random();
      }).forResult();
      player.addAdditionalSkill("cooperation", "sbjizhu_effect");
      await game.delayx();
    },
    subSkill: {
      effect: {
        audio: "sbjizhu3.mp3",
        charlotte: true,
        trigger: { global: "phaseJieshuBegin" },
        forced: true,
        logTarget: "player",
        filter(event, player) {
          return player.checkCooperationStatus(event.player, "sbjizhu") && ["sblongdan", "jdlongdan"].some((skill) => player.hasSkill(skill, null, null, false));
        },
        async content(event, trigger, player) {
          game.log(player, "\u548C", trigger.player, "\u7684\u534F\u529B\u6210\u529F");
          player.addTempSkill("sblongdan_mark", { player: "phaseAfter" });
          await game.delayx();
        }
      }
    },
    ai: {
      combo: "sblongdan"
    }
  },
  //张飞
  sbpaoxiao: {
    audio: 2,
    mod: {
      cardUsable(card) {
        if (card.name === "sha") {
          return Infinity;
        }
      },
      targetInRange(card, player, target) {
        if (card.name === "sha" && player.getEquips(1).length > 0) {
          return true;
        }
      }
    },
    trigger: { player: "useCard" },
    forced: true,
    filter(event, player) {
      if (event.card.name !== "sha") {
        return false;
      }
      const evt = event.getParent("phaseUse");
      if (!evt || evt.player !== player) {
        return false;
      }
      return player.hasHistory("useCard", (evtx) => evtx !== event && evtx.card.name === "sha" && evtx.getParent("phaseUse") === evt, event);
    },
    async content(event, trigger, player) {
      if (!trigger.card.storage) {
        trigger.card.storage = {};
      }
      trigger.card.storage.sbpaoxiao = true;
      trigger.baseDamage++;
      trigger.directHit.addArray(game.players);
      player.addTempSkill("sbpaoxiao_effect", "phaseUseAfter");
    },
    subSkill: {
      effect: {
        charlotte: true,
        trigger: { player: "useCardToPlayered" },
        forced: true,
        popup: false,
        filter(event, player) {
          return event.card.storage && event.card.storage.sbpaoxiao && event.target.isIn();
        },
        async content(event, trigger, player) {
          trigger.target.addTempSkill("fengyin");
        },
        group: "sbpaoxiao_recoil"
      },
      recoil: {
        audio: "sbpaoxiao",
        charlotte: true,
        trigger: { source: "damageSource" },
        forced: true,
        filter(event, player) {
          return event.card && event.card.storage && event.card.storage.sbpaoxiao && event.player.isIn();
        },
        async content(event, trigger, player) {
          await player.loseHp();
          const hs = player.getCards("h", (card) => lib.filter.cardDiscardable(card, player, "sbpaoxiao_recoil"));
          if (!hs.length) {
            return;
          }
          await player.discard({ cards: [hs.randomGet()] });
        }
      }
    }
  },
  sbxieji: {
    audio: 3,
    trigger: { player: "phaseZhunbeiBegin" },
    logAudio: () => 2,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        filterTarget: lib.filter.notMe,
        prompt: get.prompt(event.skill),
        prompt2: "\u548C\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C\u201C\u534F\u529B\u201D",
        ai: (target) => get.threaten(target) * Math.sqrt(1 + target.countCards("h")) * (target.isTurnedOver() || target.hasJudge("lebu") ? 0.1 : 1)
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.addAdditionalSkill("cooperation", "sbxieji_effect");
      await player.chooseCooperationFor({ target, reason: "sbxieji" }).set("ai", (button) => {
        let base = 0;
        switch (button.link) {
          case "cooperation_damage":
            base = 0.8;
            break;
          case "cooperation_draw":
            base = 0.1;
            break;
          case "cooperation_discard":
            base = 0.1;
            break;
          case "cooperation_use":
            base = 0.1;
            break;
        }
        return base + Math.random();
      });
      await game.delayx();
    },
    subSkill: {
      effect: {
        audio: "sbxieji3.mp3",
        charlotte: true,
        trigger: { global: "phaseJieshuBegin" },
        direct: true,
        filter(event, player) {
          return player.checkCooperationStatus(event.player, "sbxieji");
        },
        async content(event, trigger, player) {
          var _a;
          game.log(player, "\u548C", trigger.player, "\u7684\u534F\u529B\u6210\u529F");
          const result = await player.chooseTarget({
            prompt: "\u534F\u51FB\uFF1A\u8BF7\u9009\u62E9\u3010\u6740\u3011\u7684\u76EE\u6807",
            prompt2: `\u4F60\u548C${get.translation(trigger.player)}\u534F\u529B\u6210\u529F\uFF0C\u53EF\u4EE5\u89C6\u4E3A\u5BF9\u81F3\u591A\u4E09\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u4E14\u6B64\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u4F60\u6478\u7B49\u540C\u4E8E\u4F24\u5BB3\u503C\u7684\u724C`,
            selectTarget: [1, 3],
            filterTarget: (card, player2, target) => player2.canUse("sha", target),
            ai: (target) => {
              const player2 = _status.event.player;
              return get.effect(target, { name: "sha" }, player2, player2);
            }
          }).forResult();
          if (!result.bool || !((_a = result.targets) == null ? void 0 : _a.length)) {
            return;
          }
          player.addTempSkill("sbxieji_reward", "sbxieji_effectAfter");
          await player.useCard({
            card: get.autoViewAs({
              name: "sha",
              isCard: true,
              storage: { sbxieji: true }
            }),
            skill: "sbxieji_effect",
            targets: result.targets
          });
        }
      },
      reward: {
        charlotte: true,
        trigger: { source: "damageSource" },
        forced: true,
        popup: false,
        filter(event, player) {
          return event.card && event.card.storage && event.card.storage.sbxieji && event.getParent().type === "card";
        },
        async content(event, trigger, player) {
          await player.draw(trigger.num);
        }
      }
    }
  },
  //徐晃
  sbduanliang: {
    audio: 4,
    enable: "phaseUse",
    usable: 1,
    logAudio: () => 1,
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const { target } = event;
      const result = await player.chooseToDuiben(target).set("title", "\u8C0B\u5F08").set("namelist", ["\u56FA\u5B88\u57CE\u6C60", "\u7A81\u51FA\u91CD\u56F4", "\u56F4\u57CE\u65AD\u7CAE", "\u64C2\u9F13\u8FDB\u519B"]).set("translationList", [`\u4EE5\u9632\u6B62${get.translation(player)}\u901A\u8FC7\u6B64\u6280\u80FD\u5BF9\u4F60\u4F7F\u7528\u3010\u51B3\u6597\u3011`, `\u4EE5\u9632\u6B62${get.translation(player)}\u901A\u8FC7\u6B64\u6280\u80FD\u5BF9\u4F60\u4F7F\u7528\u3010\u5175\u7CAE\u5BF8\u65AD\u3011`, `\u82E5\u6210\u529F\uFF0C\u5C06\u724C\u5806\u9876\u7684\u724C\u5F53\u505A\u3010\u5175\u7CAE\u5BF8\u65AD\u3011\u5BF9${get.translation(target)}\u4F7F\u7528`, `\u82E5\u6210\u529F\uFF0C\u89C6\u4E3A\u5BF9${get.translation(target)}\u4F7F\u7528\u3010\u51B3\u6597\u3011`]).set("ai", (button) => {
        const source = _status.event.getParent().player;
        const target2 = _status.event.getParent().target;
        if (get.effect(target2, { name: "juedou" }, source, source) >= 10 && button.link[2] === "db_def2" && Math.random() < 0.5) {
          return 10;
        }
        return 1 + Math.random();
      }).forResult();
      if (!result.bool) {
        return;
      }
      if (result.player !== "db_def1") {
        const card2 = get.autoViewAs({ name: "juedou", isCard: true });
        if (player.canUse(card2, target)) {
          await player.useCard({ card: card2, targets: [target] });
        }
        return;
      }
      if (target.hasJudge("bingliang")) {
        await player.gainPlayerCard({ target, position: "he", forced: true });
        return;
      }
      if (!ui.cardPile.childNodes.length) {
        return;
      }
      const card = get.autoViewAs({ name: "bingliang" }, [ui.cardPile.firstChild]);
      if (!player.canUse(card, target, false)) {
        return;
      }
      await player.useCard({
        card: get.autoViewAs({
          name: "bingliang"
        }),
        cards: get.cards(),
        targets: [target]
      });
    },
    ai: {
      threaten: 1.2,
      order: 5.5,
      result: {
        player: 1,
        target: -1
      }
    },
    subSkill: {
      true1: {
        audio: "sbduanliang2.mp3"
      },
      true2: {
        audio: "sbduanliang3.mp3"
      },
      false: {
        audio: "sbduanliang4.mp3"
      }
    }
  },
  sbshipo: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => current.hp < player.hp || current.hasJudge("bingliang"));
    },
    async cost(event, trigger, player) {
      const controls = [];
      const choiceList = ["\u9009\u62E9\u4E00\u540D\u4F53\u529B\u5C11\u4E8E\u4F60\u7684\u89D2\u8272", "\u9009\u62E9\u6240\u6709\u5224\u5B9A\u533A\u6709\u5175\u7CAE\u5BF8\u65AD\u7684\u5176\u4ED6\u89D2\u8272"];
      const bool = game.hasPlayer((current) => current.hp < player.hp);
      const bool2 = game.hasPlayer((current) => current.hasJudge("bingliang"));
      if (bool) {
        controls.push("\u9009\u9879\u4E00");
      } else {
        choiceList[0] = `<span style="opacity:0.5">${choiceList[0]}</span>`;
      }
      if (bool2) {
        controls.push("\u9009\u9879\u4E8C");
      } else {
        choiceList[1] = `<span style="opacity:0.5">${choiceList[1]}</span>`;
      }
      if (_status.connectMode) {
        game.broadcastAll(() => {
          _status.noclearcountdown = true;
        });
      }
      let eff = controls.includes("\u9009\u9879\u4E00") ? 0 : Infinity;
      let eff2 = controls.includes("\u9009\u9879\u4E8C") ? 0 : Infinity;
      for (const current of game.filterPlayer()) {
        if (current.hp < player.hp) {
          const effx = get.attitude(player, current) / Math.sqrt(Math.max(0.1, 2 * current.hp + current.countCards("h")));
          if (effx < eff) {
            eff = effx;
          }
        }
        if (current.hasJudge("bingliang")) {
          eff2 += get.attitude(player, current) / Math.sqrt(Math.max(0.1, 2 * current.hp + current.countCards("h")));
        }
      }
      const choice = eff >= 0 && eff2 >= 0 ? "cancel2" : eff < eff2 ? "\u9009\u9879\u4E00" : "\u9009\u9879\u4E8C";
      const { control } = await player.chooseControl({
        controls: [...controls, "cancel2"],
        prompt: get.prompt2("sbshipo"),
        choiceList,
        ai: () => _status.event.choice,
        choice
      }).forResult();
      switch (control) {
        case "\u9009\u9879\u4E00":
          event.result = await player.chooseTarget({
            prompt: "\u9009\u62E9\u4E00\u540D\u4F53\u529B\u5C11\u4E8E\u4F60\u7684\u89D2\u8272",
            filterTarget: (card, player2, target) => target.hp < player2.hp,
            forced: true,
            ai: (target) => -get.attitude(get.player(), target) / Math.sqrt(Math.max(0.1, 2 * target.hp + target.countCards("h")))
          }).forResult();
          break;
        case "\u9009\u9879\u4E8C":
          event.result = {
            bool: true,
            targets: game.filterPlayer((current) => current.hasJudge("bingliang"))
          };
          break;
      }
      game.broadcastAll(() => {
        delete _status.noclearcountdown;
        game.stopCountChoose();
      });
    },
    async content(event, trigger, player) {
      const targets = event.targets.sortBySeat();
      const gainedCards = [];
      for (const target of targets) {
        const result2 = await target.chooseCard({
          prompt: `\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u624B\u724C\uFF0C\u6216\u53D7\u52301\u70B9\u4F24\u5BB3`,
          ai: (card) => {
            const target2 = _status.event.player;
            const source = _status.event.getParent().player;
            if (get.damageEffect(target2, source, target2) > 0) {
              return 0;
            }
            if (get.attitude(target2, source) > 0) {
              return 1;
            }
            if (get.tag(card, "recover") > 0) {
              return 0;
            }
            return (target2.hp < 2 ? 7 : 5.5) - get.value(card);
          }
        }).forResult();
        if (!result2.bool) {
          await target.damage();
          continue;
        }
        gainedCards.addArray(result2.cards);
        await target.give(result2.cards, player);
      }
      const cards2 = gainedCards.filter((card) => get.owner(card) === player && get.position(card) === "h");
      if (!cards2.length) {
        return;
      }
      const result = await player.chooseCardTarget({
        filterCard: (card) => _status.event.cards.includes(card),
        filterTarget: lib.filter.notMe,
        selectCard: [1, cards2.length],
        prompt: "\u662F\u5426\u5C06\u4EFB\u610F\u5F20\u5F97\u5230\u7684\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF1F",
        cards: cards2,
        ai1(card) {
          const player2 = _status.event.player;
          const val = player2.getUseValue(card);
          if (val > 0) {
            return 2;
          }
          if (player2.hp <= 2 && val === 0 && get.value(card) > 5) {
            return 0;
          }
          return Math.random() > 0.5 ? 1 : 0;
        },
        ai2(target) {
          const player2 = _status.event.player;
          const cards3 = ui.selected.cards;
          const val = cards3.reduce((sum, card) => sum + target.getUseValue(card), 0);
          if (val > 0) {
            return val * get.attitude(player2, target) * 2;
          }
          const lastCard = cards3[cards3.length - 1];
          return get.value(lastCard, target) * get.attitude(player2, target);
        },
        allowChooseAll: true
      }).forResult();
      if (!result.bool) {
        return;
      }
      await player.give(result.cards, result.targets[0]);
    }
  },
  //马超
  sbtieji: {
    audio: 4,
    trigger: { player: "useCardToPlayered" },
    logTarget: "target",
    logAudio: () => 1,
    filter(event, player) {
      return player !== event.target && event.card.name === "sha" && event.target.isIn();
    },
    check(event, player) {
      return get.attitude(player, event.target) < 0;
    },
    async content(event, trigger, player) {
      const target = trigger.target;
      event.target = target;
      target.addTempSkill("fengyin");
      trigger.directHit.add(target);
      const result = await player.chooseToDuiben(target).set("title", "\u8C0B\u5F08").set("namelist", ["\u51FA\u9635\u8FCE\u6218", "\u62F1\u536B\u4E2D\u519B", "\u76F4\u53D6\u654C\u8425", "\u6270\u9635\u75B2\u654C"]).set("translationList", [`\u4EE5\u9632\u6B62${get.translation(player)}\u6478\u4E24\u5F20\u724C`, `\u4EE5\u9632\u6B62${get.translation(player)}\u83B7\u5F97\u4F60\u4E00\u5F20\u724C`, `\u82E5\u6210\u529F\uFF0C\u4F60\u83B7\u5F97${get.translation(target)}\u4E00\u5F20\u724C`, `\u82E5\u6210\u529F\uFF0C\u4F60\u6478\u4E24\u5F20\u724C`]).set("ai", (button) => {
        const source = get.event().getParent().player;
        const target2 = get.event().getParent().target;
        if (!target2.countCards("he") && button.link[2] === "db_def2") {
          return 10;
        }
        if (!target2.countCards("he") && get.attitude(target2, source) <= 0 && button.link[2] === "db_atk1") {
          return 10;
        }
        return 1 + Math.random();
      }).forResult();
      if (!result.bool) {
        return;
      }
      if (result.player === "db_def1") {
        await player.gainPlayerCard({ target, position: "he", forced: true });
        return;
      }
      await player.draw(2);
    },
    ai: {
      ignoreSkill: true,
      skillTagFilter(player, tag, arg) {
        if (tag === "directHit_ai") {
          return (arg == null ? void 0 : arg.target) && get.attitude(player, arg.target) <= 0;
        }
        if (!arg || arg.isLink || !arg.card || arg.card.name !== "sha") {
          return false;
        }
        if (!arg.target || get.attitude(player, arg.target) >= 0) {
          return false;
        }
        if (!arg.skill || !lib.skill[arg.skill] || lib.skill[arg.skill].charlotte || lib.skill[arg.skill].persevereSkill || get.is.locked(arg.skill) || !arg.target.getSkills(true, false).includes(arg.skill)) {
          return false;
        }
      },
      directHit_ai: true
    },
    subSkill: {
      true1: {
        audio: "sbtieji2.mp3"
      },
      true2: {
        audio: "sbtieji3.mp3"
      },
      false: {
        audio: "sbtieji4.mp3"
      }
    }
  },
  //甘宁
  sbqixi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasCards("h");
    },
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const target = event.target;
      const allSuits = lib.suit.slice();
      const cards2 = player.iterableGetCards("h");
      const map = /* @__PURE__ */ new Map();
      let max = -Infinity;
      for (const card of cards2) {
        const suit = get.suit(card, player);
        if (!map.has(suit)) {
          map.set(suit, 0);
        }
        let num2 = map.get(suit);
        ++num2;
        if (num2 > max) {
          max = num2;
        }
        map.set(suit, num2);
      }
      const suits = [];
      for (const [suit, count] of map) {
        if (count === max) {
          suits.push(suit);
        }
      }
      let num = 0;
      while (allSuits.length) {
        const { control } = await target.chooseControl({
          controls: [...allSuits],
          prompt: `\u5947\u88AD\uFF1A\u731C\u6D4B${get.translation(player)}\u624B\u724C\u4E2D\u6700\u591A\u7684\u82B1\u8272`,
          ai() {
            const event2 = get.event();
            const controls = event2.controls;
            const parent = event2.getParent();
            if (parent != null) {
              const player2 = parent.player;
              if (player2.countCards("h") <= 3 && controls.includes("diamond") && Math.random() < 0.3) {
                return "diamond";
              }
            }
            return controls.randomGet();
          }
        }).forResult();
        target.chat(`\u6211\u731C\u662F${get.translation(control)}\uFF01`);
        game.log(target, "\u731C\u6D4B\u4E3A", `#y${control}`);
        if (!event.isMine() && !event.isOnline()) {
          await game.delayx();
        }
        if (suits.includes(control)) {
          player.chat(num === 0 ? "\u8FD9\u4E48\u51C6\uFF1F" : "\u731C\u5BF9\u4E86\uFF01");
          game.log(target, "\u731C\u6D4B", "#g\u6B63\u786E");
          await player.showHandcards();
          break;
        }
        player.chat("\u731C\u9519\u4E86\uFF01");
        game.log(target, "\u731C\u6D4B", "#y\u9519\u8BEF");
        num++;
        allSuits.remove(control);
        const { bool } = await player.chooseBool({
          prompt: "\u662F\u5426\u4EE4\u5176\u91CD\u65B0\u9009\u62E9\u4E00\u4E2A\u82B1\u8272\u7EE7\u7EED\u731C\u6D4B\uFF1F",
          ai: () => true
        }).forResult();
        if (!bool) {
          break;
        }
      }
      if (num > 0 && target.hasDiscardableCards(player, "hej")) {
        const max2 = Math.min(num, target.countDiscardableCards(player, "hej"));
        player.line(target);
        await player.discardPlayerCard({
          target,
          selectButton: max2,
          forced: true,
          position: "hej"
        });
      }
    },
    ai: {
      order: 10,
      result: {
        player: 1,
        target(player, target) {
          return get.effect(target, { name: "guohe" }, player, target) * (5 - get.attitude(player, target) / 2);
        }
      }
    }
  },
  sbfenwei: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.hasCards("he");
    },
    skillAnimation: true,
    animationColor: "wood",
    limited: true,
    position: "he",
    filterCard: true,
    selectCard: [1, 3],
    filterTarget: true,
    selectTarget() {
      return ui.selected.cards.length;
    },
    delay: false,
    discard: false,
    lose: false,
    complexSelect: true,
    filterOk() {
      return ui.selected.targets.length === ui.selected.cards.length;
    },
    multitarget: true,
    multiline: true,
    check(card) {
      return 7 - get.value(card);
    },
    async content(event, trigger, player) {
      const { cards: cards2, targets } = event;
      player.awakenSkill(event.name);
      for (const [index, card] of cards2.entries()) {
        await targets[index].addToExpansion({
          cards: [card],
          source: player,
          animate: "give",
          gaintag: ["sbfenwei_effect"]
        });
      }
      player.addSkill("sbfenwei_effect");
      await player.draw(cards2.length);
    },
    intro: {
      content: "limited"
    },
    ai: {
      order: 6.9,
      result: {
        target(player, target) {
          if (game.hasPlayer((current) => (!get.rawAttitude || get.rawAttitude(player, current) > 0) && current !== player && get.attitude(player, current) <= 0) && game.countPlayer((current) => get.attitude(player, current) > 0) <= 2) {
            return 0;
          }
          return 1;
        }
      }
    },
    subSkill: {
      effect: {
        audio: "sbfenwei",
        trigger: {
          global: "useCardToTarget"
        },
        charlotte: true,
        forced: true,
        filter(event, player) {
          return event.target.getExpansions("sbfenwei_effect").length > 0 && get.type2(event.card) === "trick";
        },
        async content(event, trigger, player) {
          const choiceList = [`\u4EE4${get.translation(trigger.target)}\u83B7\u5F97\u5176\u201C\u5A01\u201D`, `\u79FB\u53BB${get.translation(trigger.target)}\u7684\u201C\u5A01\u201D\uFF0C\u53D6\u6D88${get.translation(trigger.card)}\u5BF9\u5176\u7684\u76EE\u6807`];
          const { index } = await player.chooseControl({
            choiceList,
            prompt: "\u594B\u5A01\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879",
            ai: () => {
              const player2 = _status.event.player;
              const evt = _status.event.getTrigger();
              if (get.effect(evt.target, evt.card, evt.player, player2) < -10) {
                return 1;
              }
              return 0;
            }
          }).forResult();
          const cards2 = trigger.target.getExpansions("sbfenwei_effect");
          if (index === 0) {
            await trigger.target.gain({ cards: cards2, animate: "gain2", fromStorage: true });
            return;
          }
          const loseEvent = trigger.target.loseToDiscardpile({ cards: cards2 });
          trigger.targets.remove(trigger.target);
          trigger.getParent().triggeredTargets2.remove(trigger.target);
          trigger.untrigger();
          await loseEvent;
        },
        marktext: "\u5A01",
        intro: {
          name: "\u5A01",
          markcount: "expansion",
          content: "expansion"
        }
      }
    }
  },
  //甄宓
  sbluoshen: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2("sbluoshen"),
        ai: (target) => {
          let eff = 0;
          const num = Math.ceil(game.countPlayer() / 2);
          const players = game.filterPlayer((current) => current !== player).sortBySeat(target).slice(0, num);
          for (const targetx of players) {
            eff += get.attitude(player, targetx) * Math.sqrt(targetx.countCards("h"));
          }
          return 1 - eff;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const firstTarget = event.targets[0];
      player.addTempSkill("sbluoshen_add");
      const targets = game.filterPlayer((current) => current !== player).sortBySeat(firstTarget).slice(0, Math.ceil(game.countPlayer() / 2));
      for (const target of targets) {
        player.line(target);
        if (!target.hasCards("h")) {
          continue;
        }
        const result = await target.chooseCard({
          prompt: "\u5C55\u793A\u4E00\u5F20\u624B\u724C",
          forced: true,
          ai: (card2) => {
            const val = _status.event.goon ? 15 : 5;
            if (get.color(card2) === "black") {
              return val - get.value(card2);
            }
            return 7 - get.value(card2);
          }
        }).set("goon", get.attitude(target, player) > 0).forResult();
        if (!result.bool) {
          continue;
        }
        const card = result.cards[0];
        await target.showCards(card, `${get.translation(target)}\u3010\u6D1B\u795E\u3011\u5C55\u793A`);
        const color = get.color(card);
        if (color === "black") {
          await player.gain({
            cards: [card],
            source: target,
            animate: "give",
            bySelf: true,
            gaintag: ["sbluoshen"]
          });
        } else if (color === "red") {
          await target.discard({ cards: [card] });
        }
      }
    },
    subSkill: {
      add: {
        mod: {
          ignoredHandcard(card, player) {
            if (card.hasGaintag("sbluoshen")) {
              return true;
            }
          },
          cardDiscardable(card, player, name) {
            if (name === "phaseDiscard" && card.hasGaintag("sbluoshen")) {
              return false;
            }
          }
        },
        onremove(player) {
          player.removeGaintag("sbluoshen");
        }
      }
    }
  },
  //曹操
  sbjianxiong: {
    audio: 2,
    trigger: { player: "damageEnd" },
    frequent: true,
    group: "sbjianxiong_mark",
    filter(event, player) {
      return get.itemtype(event.cards) === "cards" && event.cards.some((i) => get.position(i, true) === "o") || 3 - player.countMark("sbjianxiong") > 0;
    },
    prompt2(event, player) {
      const gain = get.itemtype(event.cards) === "cards" && event.cards.some((i) => get.position(i, true) === "o");
      const draw = 3 - player.countMark("sbjianxiong");
      let str = "";
      if (gain) {
        str += `\u83B7\u5F97${get.translation(event.cards)}`;
      }
      if (gain && draw > 0) {
        str += "\u5E76";
      }
      if (draw > 0) {
        str += `\u6478${get.cnNumber(3 - player.countMark("sbjianxiong"))}\u5F20\u724C`;
      }
      if (player.countMark("sbjianxiong")) {
        str += "\uFF0C\u7136\u540E\u53EF\u4EE5\u5F031\u679A\u201C\u6CBB\u4E16\u201D";
      }
      return str;
    },
    async content(event, trigger, player) {
      const { cards: cards2 } = trigger;
      if (get.itemtype(cards2) === "cards" && cards2.someInD()) {
        await player.gain({ cards: cards2.filterInD(), animate: "gain2" });
      }
      const num = player.countMark(event.name);
      if (3 - num > 0) {
        await player.draw({ num: 3 - num, nodelay: true });
      }
      if (num) {
        const result = await player.chooseBool({ prompt: "\u5978\u96C4\uFF1A\u662F\u5426\u5F031\u679A\u201C\u6CBB\u4E16\u201D\uFF1F" }).set("ai", () => {
          const player2 = _status.event.player;
          const current = _status.currentPhase;
          if (get.distance(current, player2, "absolute") > 3 && player2.hp <= 2) {
            return true;
          }
          return false;
        }).forResult();
        if (result.bool) {
          player.removeMark(event.name, 1);
        }
      }
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      effect: {
        target(card, player, target) {
          if (player.hasSkillTag("jueqing", false, target)) {
            return [1, -1];
          }
          if (get.tag(card, "damage") && player !== target) {
            let cards2 = card.cards;
            const evt = _status.event;
            if (evt.player === target && card.name === "damage" && evt.getParent().type === "card") {
              cards2 = evt.getParent().cards.filterInD();
            }
            if (target.hp <= 1) {
              return;
            }
            if (get.itemtype(cards2) !== "cards") {
              return;
            }
            for (const i of cards2) {
              if (get.name(i, target) === "tao") {
                return [1, 4.5];
              }
            }
            if (get.value(cards2, target) >= 7 + target.getDamagedHp()) {
              return [1, 2];
            }
            return [1, 0.55 + 0.05 * Math.max(0, 1 - target.countMark("sbjianxiong"))];
          }
        }
      }
    },
    marktext: "\u6CBB",
    intro: {
      name: "\u6CBB\u4E16",
      name2: "\u6CBB\u4E16",
      content: "mark"
    },
    subSkill: {
      mark: {
        audio: "sbjianxiong",
        trigger: { global: "phaseBefore", player: "enterGame" },
        forced: true,
        filter(event, player) {
          return event.name !== "phase" || game.phaseNumber === 0;
        },
        async content(event, trigger, player) {
          const map = {};
          const list = [];
          for (let i = 1; i <= 2; i++) {
            const cn = get.cnNumber(i, true);
            map[cn] = i;
            list.push(cn);
          }
          list.push("cancel2");
          const result = await player.chooseControl({ controls: list, ai: () => get.cnNumber(2, true) }).set("prompt", "\u5978\u96C4\uFF1A\u83B7\u5F97\u4EFB\u610F\u679A\u201C\u6CBB\u4E16\u201D\u6807\u8BB0").forResult();
          if (result.control !== "cancel2") {
            player.addMark("sbjianxiong", map[result.control]);
          }
        }
      }
    }
  },
  sbqingzheng: {
    audio: 2,
    inherit: "mbcmqingzheng",
    persevereSkill: false,
    ai: { combo: "sbjianxiong" }
  },
  sbhujia: {
    audio: 2,
    trigger: { player: "damageBegin4" },
    zhuSkill: true,
    direct: true,
    filter(event, player) {
      return !player.hasSkill("sbhujia_used") && game.hasPlayer((current) => current !== player && current.group === "wei" && player.hasZhuSkill("sbhujia", current));
    },
    async content(event, trigger, player) {
      const result = await player.chooseTarget({
        prompt: get.prompt("sbhujia"),
        prompt2: `\u5C06${get.translation(trigger.source)}\u5373\u5C06\u5BF9\u4F60\u9020\u6210\u7684${trigger.num}\u70B9\u4F24\u5BB3\u8F6C\u79FB\u7ED9\u4E00\u540D\u5176\u4ED6\u9B4F\u52BF\u529B\u89D2\u8272`,
        filterTarget: (card, player2, target2) => target2 !== player2 && target2.group === "wei" && player2.hasZhuSkill("sbhujia", target2),
        ai: (target2) => {
          const player2 = _status.event.player;
          const evt = _status.event.getTrigger();
          return get.damageEffect(target2, evt.source, player2, evt.nature) - _status.event.eff;
        }
      }).set("eff", get.damageEffect(player, trigger.source, player, trigger.nature)).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      player.logSkill("sbhujia", target);
      player.addTempSkill("sbhujia_used", "roundStart");
      trigger.cancel();
      if (trigger.source) {
        await target.damage({
          source: trigger.source,
          nature: trigger.nature,
          num: trigger.num,
          card: trigger.card,
          cards: trigger.cards
        });
        return;
      }
      await target.damage({
        nosource: true,
        nature: trigger.nature,
        num: trigger.num,
        card: trigger.card,
        cards: trigger.cards
      });
    },
    ai: {
      maixie_defend: true,
      effect: {
        target(card, player, target) {
          if (player.hasSkillTag("jueqing", false, target)) {
            return;
          }
          if (get.tag(card, "damage") && !target.hasSkill("sbhujia_used") && game.hasPlayer((current) => current !== target && current.group === "wei" && target.hasZhuSkill("sbhujia", current))) {
            return 0.8;
          }
        }
      },
      threaten(player, target) {
        if (target.countCards("h") === 0) {
          return 2;
        }
      }
    },
    subSkill: {
      used: { charlotte: true }
    }
  },
  //张角
  sbleiji: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.countMark("sbguidao") >= 4;
    },
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      player.removeMark("sbguidao", 4);
      await event.target.damage({ nature: "thunder" });
    },
    ai: {
      combo: "sbguidao",
      order: 9,
      result: {
        target(player, target) {
          return get.damageEffect(target, player, target, "thunder");
        }
      }
    }
  },
  sbguidao: {
    audio: 2,
    trigger: {
      global: ["phaseBefore", "damageEnd"],
      player: "enterGame"
    },
    forced: true,
    locked: false,
    group: "sbguidao_defend",
    filter(event, player) {
      if (player.hasSkill("sbguidao_banned") || player.countMark("sbguidao") >= 8) {
        return false;
      }
      if (event.name === "damage") {
        return event.hasNature();
      }
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    async content(event, trigger, player) {
      const gain = trigger.name === "damage" ? 2 : 6;
      const num = Math.min(8 - player.countMark("sbguidao"), gain);
      player.addMark("sbguidao", num);
    },
    marktext: "\u5175",
    intro: {
      name: "\u9053\u5175",
      name2: "\u9053\u5175",
      content: "\u5171\u6709$\u679A\u201C\u9053\u5175\u201D"
    },
    subSkill: {
      defend: {
        audio: "sbguidao",
        trigger: { player: "damageBegin4" },
        filter(event, player) {
          return player.countMark("sbguidao") >= 2;
        },
        prompt2: "\u5F032\u679A\u201C\u9053\u5175\u201D\uFF0C\u9632\u6B62\u4F24\u5BB3",
        check(event, player) {
          return event.num >= 2 || player.hp <= event.num;
        },
        async content(event, trigger, player) {
          trigger.cancel();
          player.removeMark("sbguidao", 2);
          if (player !== _status.currentPhase) {
            player.addTempSkill("sbguidao_banned", { player: "phaseBegin" });
          }
        }
      },
      banned: {
        charlotte: true,
        mark: true,
        marktext: '<span style="text-decoration: line-through;">\u9053</span>',
        intro: { content: "\u5B69\u5B50\u4EEC\uFF0C\u6211\u4E0D\u80FD\u83B7\u5F97\u9053\u5175\u4E86" }
      }
    }
  },
  sbhuangtian: {
    audio: 2,
    trigger: {
      player: "phaseBegin"
    },
    forced: true,
    zhuSkill: true,
    group: "sbhuangtian_mark",
    filter(event, player) {
      if (player.phaseNumber > 1 || game.phaseNumber > 1) {
        return false;
      }
      if (!player.hasZhuSkill("sbhuangtian")) {
        return false;
      }
      return !game.hasPlayer((current) => current.hasCards("hej", "taipingyaoshu")) && !Array.from(ui.cardPile.childNodes).concat(Array.from(ui.discardPile.childNodes)).concat(Array.from(ui.ordering.childNodes)).map((i) => i.name).includes("taipingyaoshu");
    },
    async content(event, trigger, player) {
      if (!lib.inpile.includes("taipingyaoshu")) {
        lib.inpile.push("taipingyaoshu");
      }
      const card = game.createCard2("taipingyaoshu", "heart", 3);
      if (!card) {
        return;
      }
      await player.equip(card);
    },
    subSkill: {
      mark: {
        audio: "sbhuangtiang",
        trigger: { global: "damageSource" },
        forced: true,
        zhuSkill: true,
        filter(event, player) {
          if (!player.hasZhuSkill("sbhuangtian") || !player.hasSkill("sbguidao", null, false, false)) {
            return false;
          }
          if (!event.source || player === event.source || event.source.group !== "qun") {
            return false;
          }
          if (player.hasSkill("sbguidao") && player.countMark("sbguidao") >= 8) {
            return false;
          }
          if (player.countMark("sbhuangtian_count") >= 4) {
            return false;
          }
          return true;
        },
        async content(event, trigger, player) {
          const num = Math.min(8 - player.countMark("sbhuangtian_count"), 2);
          player.addMark("sbguidao", num);
          player.addTempSkill("sbhuangtian_count", "roundStart");
          player.addMark("sbhuangtian_count", num, false);
        }
      },
      count: { onremove: true }
    }
  },
  //夏侯氏
  sbqiaoshi: {
    audio: 2,
    trigger: { player: "damageEnd" },
    usable: 1,
    filter(event, player) {
      return event.source && event.source !== player && event.source.isIn();
    },
    async cost(event, trigger, player) {
      const { source, num } = trigger;
      event.result = await source.chooseBool({ prompt: `\u6A35\u62FE\uFF1A\u662F\u5426\u4EE4${get.translation(player)}\u56DE\u590D${num}\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u4F60\u6478\u4E24\u5F20\u724C\uFF1F` }).set("ai", () => {
        return _status.event.bool;
      }).set("bool", get.recoverEffect(player, source, source) + 2 * get.effect(source, { name: "draw" }, source) > 5).forResult();
    },
    async content(event, trigger, player) {
      const { source, num } = trigger;
      source.line(player, "green");
      await player.recover({ num, source });
      await source.draw(2);
    },
    ai: {
      effect: {
        target(card, player, target) {
          var _a;
          if (get.tag(card, "damage")) {
            if (get.attitude(target, player) <= 0 || target === player) {
              return;
            }
            if ((_a = target.storage.counttrigger) == null ? void 0 : _a.sbqiaoshi) {
              return;
            }
            if (target.hp <= 1 && !player.canSave(target)) {
              return;
            }
            return [0, 0.5, 0, 0.5];
          }
        }
      }
    }
  },
  sbyanyu: {
    audio: 2,
    enable: "phaseUse",
    usable: 2,
    filterCard: { name: "sha" },
    selectCard: 1,
    group: "sbyanyu_draw",
    check: () => 1,
    async content(event, trigger, player) {
      await player.draw();
    },
    subSkill: {
      draw: {
        trigger: { player: "phaseUseEnd" },
        filter(event, player) {
          const phaseUse = _status.event.getParent("phaseUse");
          return player.getHistory("useSkill", (evt) => {
            const evtPhaseUse = evt.event.getParent("phaseUse");
            return evt.skill === "sbyanyu" && Boolean(evtPhaseUse) && evtPhaseUse === phaseUse;
          }).length > 0;
        },
        direct: true,
        async content(event, trigger, player) {
          const phaseUse = _status.event.getParent("phaseUse");
          const num = 3 * player.getHistory("useSkill", (evt) => {
            const evtPhaseUse = evt.event.getParent("phaseUse");
            return evt.skill === "sbyanyu" && Boolean(evtPhaseUse) && evtPhaseUse === phaseUse;
          }).length;
          const result = await player.chooseTarget({
            prompt: get.prompt("sbyanyu"),
            prompt2: `\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6478${get.cnNumber(num)}\u5F20\u724C`,
            filterTarget: lib.filter.notMe,
            ai: (target2) => get.effect(target2, { name: "draw" }, player, player)
          }).forResult();
          if (!result.bool) {
            return;
          }
          const target = result.targets[0];
          player.logSkill("sbyanyu_draw", target);
          await target.draw(num);
        }
      }
    },
    ai: {
      order(obj, player) {
        const hasFriendlyTarget = game.hasPlayer((current) => current !== player && get.attitude(player, current) > 0);
        const phaseUse = _status.event.getParent("phaseUse");
        const useCount = player.getHistory("useSkill", (evt) => {
          const evtPhaseUse = evt.event.getParent("phaseUse");
          return evt.skill === "sbyanyu" && Boolean(evtPhaseUse) && evtPhaseUse === phaseUse;
        }).length;
        return hasFriendlyTarget && useCount < 2 ? 9 : 2;
      },
      result: {
        player: 1
      }
    }
  },
  //曹仁
  sbjushou: {
    audio: 3,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return !player.isTurnedOver();
    },
    filterCard: true,
    selectCard: [1, 2],
    check(card) {
      if (ui.selected.cards.length + _status.event.player.hujia >= 5) {
        return 0;
      }
      return 6.5 - get.value(card);
    },
    position: "he",
    logAudio: () => 1,
    group: ["sbjushou_damage", "sbjushou_draw"],
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      await player.turnOver();
      await player.changeHujia(cards2.length, null, true);
    },
    ai: {
      order: 5,
      result: {
        player: 1
      }
    },
    subSkill: {
      damage: {
        audio: "sbjushou2.mp3",
        trigger: {
          player: "damageEnd"
        },
        filter(event, player) {
          return player.isTurnedOver();
        },
        direct: true,
        async content(event, trigger, player) {
          const { control } = await player.chooseControl({
            controls: ["\u7FFB\u9762", "\u83B7\u5F971\u70B9\u62A4\u7532", "cancel2"],
            prompt: get.prompt("sbjushou"),
            prompt2: "\u9009\u62E9\u4E00\u9879",
            ai: () => player.hujia >= 3 ? 0 : 1
          }).forResult();
          if (control === "cancel2") {
            return;
          }
          player.logSkill("sbjushou_damage");
          if (control === "\u7FFB\u9762") {
            await player.turnOver();
          } else {
            await player.changeHujia(1, null, true);
          }
        },
        ai: {
          effect: {
            target(card, player, target) {
              if (!target.isTurnedOver()) {
                return;
              }
              if (!get.tag(card, "damage")) {
                return;
              }
              if (player.hasSkillTag("jueqing", false, target)) {
                return [1, -2];
              }
              if (card.name === "sha" && !player.hasSkill("jiu") || target.hasSkillTag("filterDamage", null, {
                player,
                card
              })) {
                return 0.1;
              }
            }
          }
        }
      },
      draw: {
        audio: "sbjushou3.mp3",
        trigger: { player: "turnOverAfter" },
        forced: true,
        locked: false,
        filter(event, player) {
          return !player.isTurnedOver() && player.hujia > 0;
        },
        async content(event, trigger, player) {
          await player.draw(player.hujia);
        }
      }
    }
  },
  sbjiewei: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hujia > 0;
    },
    filterTarget(card, player, target) {
      return target !== player && target.countCards("h");
    },
    async content(event, trigger, player) {
      const { target } = event;
      const changeHujiaEvent = player.changeHujia(-1);
      const gainEvent = player.gainPlayerCard({
        target,
        position: "h",
        visible: true,
        forced: true,
        ai: (button) => get.value(button.link, _status.event.target)
      });
      await changeHujiaEvent;
      await gainEvent;
    },
    ai: {
      combo: "sbjushou",
      order: 8,
      result: {
        player(player, target) {
          return player.hujia - 3.6;
        },
        target: -1
      }
    }
  },
  //周瑜
  sbyingzi: {
    audio: 2,
    audioname: ["sb_sunce"],
    trigger: { player: "phaseDrawBegin2" },
    forced: true,
    getNum(player) {
      return (player.countCards("h") >= 2) + (player.hp >= 2) + (player.countCards("e") >= 1);
    },
    filter(event, player) {
      return !event.numFixed && lib.skill.sbyingzi.getNum(player) > 0;
    },
    async content(event, trigger, player) {
      const num = lib.skill.sbyingzi.getNum(player);
      trigger.num += num;
      player.addTempSkill("sbyingzi_limit");
      player.addMark("sbyingzi_limit", num, false);
    },
    ai: {
      threaten: 2
    },
    subSkill: {
      limit: {
        charlotte: true,
        forced: true,
        onremove: true,
        marktext: "\u82F1",
        intro: {
          content: "\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+#"
        },
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("sbyingzi_limit");
          }
        }
      }
    }
  },
  sbfanjian: {
    audio: 2,
    enable: "phaseUse",
    usable: 5,
    chooseButton: {
      dialog() {
        return ui.create.dialog(`###\u53CD\u95F4###${get.translation("sbfanjian_info")}`);
      },
      chooseControl(event, player) {
        return [...lib.suit, "cancel2"];
      },
      check(event, player) {
        const suits = lib.suit.filter((suit) => !player.getStorage("sbfanjian_guessed").includes(suit));
        return suits.randomGet();
      },
      backup(result, player) {
        return {
          audio: "sbfanjian",
          filterCard(card, player2) {
            return !player2.getStorage("sbfanjian_guessed").includes(get.suit(card, player2));
          },
          suit: result.control,
          position: "h",
          filterTarget: lib.filter.notMe,
          check(card) {
            return 6 - get.value(card);
          },
          discard: false,
          lose: false,
          delay: false,
          async content(event, trigger, player2) {
            const cards2 = event.cards;
            const target = event.targets[0];
            const claimSuit = lib.skill.sbfanjian_backup.suit;
            const cardSuit = get.suit(cards2, player2);
            event.claimSuit = claimSuit;
            event.cardSuit = cardSuit;
            player2.addTempSkill("sbfanjian_guessed");
            const claim = get.translation(`${claimSuit}2`);
            player2.chat(`\u6211\u58F0\u660E${claim}`);
            game.log(player2, "\u58F0\u660E\u4E86", `#y${claim}`);
            const choiceList = [`\u731C\u6D4B\u6B64\u724C\u82B1\u8272\u4E3A${claim}`, `\u731C\u6D4B\u6B64\u724C\u82B1\u8272\u4E0D\u4E3A${claim}`, "\u4E0D\u731C\u6D4B\uFF0C\u4F60\u7FFB\u9762\u5E76\u4EE4\u5176\u3016\u53CD\u95F4\u3017\u5931\u6548"];
            const { index } = await target.chooseControl({
              choiceList,
              prompt: `${get.translation(player2)}\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u53CD\u95F4\u3011\u5E76\u9009\u62E9\u4E86\u4E00\u5F20\u724C\uFF0C\u8BF7\u9009\u62E9\u4E00\u9879`,
              ai: () => {
                const player3 = _status.event.player;
                const user = _status.event.getParent().player;
                const claim2 = _status.event.getParent().claimSuit;
                const suit = _status.event.getParent().cardSuit;
                if (player3.isTurnedOver()) {
                  return 2;
                }
                const lose = get.effect(player3, { name: "losehp" }, user, player3);
                if (user.getStorage("sbfanjian_guessed").includes(claim2) && claim2 === suit) {
                  return lose <= 0 ? 0 : 1;
                }
                if (get.attitude(player3, user) > 0) {
                  return 0;
                }
                const list = [0, 1];
                if (player3.hp <= 1 && player3.getFriends().length > 0) {
                  list.push(2);
                }
                return list.randomGet();
              }
            }).forResult();
            const skill = "sbfanjian_guessed";
            player2.markAuto(skill, [cardSuit]);
            const suits = player2.getStorage(skill).map((suit) => get.translation(suit)).join("");
            player2.addTip(skill, `${get.translation(skill)} ${suits}`);
            if (index === 2) {
              game.log(target, "\u9009\u62E9", "#y\u4E0D\u731C\u6D4B");
              target.chat("\u4E0D\u731C\uFF01");
              await target.turnOver();
            } else {
              target.chat(`\u6211\u731C\u82B1\u8272${index === 1 ? "\u4E0D" : ""}\u4E3A${claim}`);
              game.log(target, "\u731C\u6D4B\u82B1\u8272", `#g${index === 1 ? "\u4E0D" : ""}\u4E3A${claim}`);
            }
            if (event.isMine() && !event.isOnline()) {
              await game.delayx();
            }
            await target.gain({
              cards: cards2,
              source: player2,
              animate: "giveAuto",
              bySelf: true
            });
            if (index === 0 && claimSuit !== cardSuit || index === 1 && claimSuit === cardSuit) {
              game.log(target, "\u731C\u6D4B", "#y\u9519\u8BEF");
              await target.loseHp();
              return;
            }
            if (index !== 2) {
              game.log(target, "\u731C\u6D4B", "#g\u6B63\u786E");
            }
            player2.tempBanSkill("sbfanjian");
          },
          ai: {
            result: {
              target(player2, target) {
                if (!ui.selected.cards.length) {
                  return 0;
                }
                const val = get.value(ui.selected.cards, target);
                if (val < 0) {
                  return val + get.effect(target, { name: "losehp" }, player2, target);
                }
                if (val > 5 || get.value(ui.selected.cards, player2) > 5) {
                  return target.isTurnedOver() ? 5 : 0;
                }
                if (target.isTurnedOver()) {
                  return 1;
                }
                return get.effect(target, { name: "losehp" }, player2, target);
              }
            }
          }
        };
      },
      prompt(result) {
        return `\u4F60\u9009\u62E9\u4E86${get.translation(result.control)}\uFF0C\u8BF7\u9009\u62E9\u4E00\u5F20\u624B\u724C\u548C\u3010\u53CD\u95F4\u3011\u7684\u76EE\u6807`;
      }
    },
    subSkill: {
      guessed: {
        onremove(player, skill) {
          delete player.storage[skill];
          player.removeTip(skill);
        },
        charlotte: true
      },
      backup: {}
    },
    ai: {
      order: 4,
      result: { player: 1 }
    }
  },
  //黄盖
  sbkurou: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        prompt: get.prompt(event.skill),
        prompt2: "\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C\uFF0C\u82E5\u6B64\u724C\u4E3A\u3010\u6843\u3011\u6216\u3010\u9152\u3011\uFF0C\u4F60\u5931\u53BB2\u70B9\u4F53\u529B\uFF0C\u5426\u5219\u4F60\u5931\u53BB1\u70B9\u4F53\u529B",
        filterCard: true,
        position: "he",
        filterTarget: lib.filter.notMe,
        ai1(card) {
          const player2 = get.player();
          if (player2.hp <= 1 && !player2.canSave(player2) || player2.hujia >= 5) {
            return 0;
          }
          if (get.value(card, player2) > 6 && !game.hasPlayer((current) => {
            return current !== player2 && get.attitude(current, player2) > 0 && !current.hasSkillTag("nogain");
          })) {
            return 0;
          }
          if (player2.hp >= 2 && (card.name === "tao" || card.name === "jiu" && player2.countCards("hs", (cardx) => {
            return cardx !== card && get.tag(cardx, "save");
          })) && player2.hujia <= 1) {
            return 10;
          }
          if (player2.hp <= 1 && !player2.canSave(player2)) {
            return 0;
          }
          return 1 / Math.max(0.1, get.value(card));
        },
        ai2(target) {
          const player2 = get.player();
          let att = get.attitude(player2, target);
          if (ui.selected.cards.length) {
            const val = get.value(ui.selected.cards[0]);
            att *= val >= 0 ? 1 : -1;
          }
          if (target.hasSkillTag("nogain")) {
            att /= 9;
          }
          return 15 + att;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const {
        cards: cards2,
        targets: [target]
      } = event;
      if (get.mode() !== "identity" || player.identity !== "nei") {
        player.addExpose(0.15);
      }
      await player.give(cards2, target);
      await player.loseHp(["tao", "jiu"].includes(get.name(cards2[0], false)) ? 2 : 1);
    },
    group: "sbkurou_gain",
    ai: {
      nokeep: true,
      skillTagFilter(player, tag, arg) {
        if (tag === "nokeep") {
          return (!arg || arg.card && get.name(arg.card) === "tao") && player.hp <= 0 && player.isPhaseUsing();
        }
      }
    },
    subSkill: {
      gain: {
        audio: "sbkurou",
        trigger: { player: "loseHpEnd" },
        forced: true,
        locked: false,
        filter(event, player) {
          return player.isIn() && player.hujia < 5 && event.num > 0;
        },
        getIndex: (event) => event.num,
        async content(event, trigger, player) {
          await player.changeHujia(2, null, true);
        },
        ai: {
          maihp: true,
          effect: {
            target(card, player, target) {
              if (get.tag(card, "damage")) {
                if (player.hasSkillTag("jueqing", false, target)) {
                  return [1, 1];
                }
                return 1.2;
              }
              if (get.tag(card, "loseHp")) {
                if (target.hp <= 1 || target.hujia >= 5) {
                  return;
                }
                return [1, 1];
              }
            }
          }
        }
      }
    }
  },
  sbzhaxiang: {
    audio: 2,
    trigger: { player: "useCard1" },
    forced: true,
    group: ["sbzhaxiang_draw", "sbzhaxiang_mark"],
    filter(event, player) {
      return player.getHistory("useCard").length <= player.getDamagedHp() && player === _status.currentPhase;
    },
    async content(event, trigger, player) {
      trigger.directHit.addArray(game.filterPlayer());
      game.log(trigger.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
    },
    ai: {
      threaten: 1.5,
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        return player.countUsed() < player.getDamagedHp();
      }
    },
    mod: {
      targetInRange(card, player) {
        if (player.countUsed() < player.getDamagedHp()) {
          return true;
        }
      },
      cardUsable(card, player) {
        if (player.countUsed() < player.getDamagedHp()) {
          return Infinity;
        }
      },
      aiOrder(player, card, num) {
        if (player.countUsed() >= player.getDamagedHp()) {
          return;
        }
        const numx = get.info(card).usable;
        if (typeof numx === "function") {
          return numx(card, player) + 10;
        }
        if (typeof numx === "number") {
          return num + 10;
        }
      }
    },
    subSkill: {
      mark: {
        charlotte: true,
        silent: true,
        firstDo: true,
        trigger: {
          player: ["changeHp", "useCard"],
          global: ["phaseBegin", "phaseAfter"]
        },
        filter(event, player) {
          return player === _status.currentPhase;
        },
        async content(event, trigger, player) {
          const skill = event.name;
          if (event.triggername !== "phaseAfter") {
            const num = Math.max(0, player.getDamagedHp() - player.getHistory("useCard").length);
            if (player.countMark(skill) !== num) {
              player.setMark(skill, num, false);
            }
            player.addTip(skill, `${get.translation(skill)}\u5269\u4F59${num}`);
          } else {
            player.clearMark(skill, false);
            player.removeTip(skill);
          }
        },
        intro: {
          content: "\u8FD8\u5269 # \u5F20\u724C\u65E0\u8DDD\u79BB\u6B21\u6570\u9650\u5236\u4E14\u4E0D\u53EF\u88AB\u54CD\u5E94"
        }
      },
      draw: {
        audio: "sbzhaxiang",
        mod: {
          aiOrder(player, card, num) {
            if (num > 0 && _status.event && _status.event.type === "phase" && get.tag(card, "recover")) {
              return num / 5;
            }
          }
        },
        trigger: { player: "phaseDrawBegin2" },
        forced: true,
        filter(event, player) {
          return !event.numFixed && player.getDamagedHp() > 0;
        },
        async content(event, trigger, player) {
          trigger.num += player.getDamagedHp();
        },
        ai: {
          effect: {
            target(card, player, target) {
              if (get.tag(card, "recover") && target.hp > 0 && target.needsToDiscard() < 1) {
                return [0, 0];
              }
            }
          }
        }
      }
    }
  },
  //孙权
  sbzhiheng: {
    audio: 2,
    audioname: ["shen_caopi"],
    locked: false,
    mod: {
      aiOrder(player, card, num) {
        if (num <= 0 || get.itemtype(card) !== "card" || get.type(card) !== "equip") {
          return num;
        }
        const eq = player.getEquip(get.subtype(card));
        if (eq && get.equipValue(card) - get.equipValue(eq) < Math.max(1.2, 6 - player.hp)) {
          return 0;
        }
      }
    },
    enable: "phaseUse",
    usable: 1,
    position: "he",
    filterCard: lib.filter.cardDiscardable,
    discard: false,
    lose: false,
    delay: false,
    selectCard: [1, Infinity],
    allowChooseAll: true,
    check(card) {
      const player = _status.event.player;
      if (get.position(card) === "h" && !player.countCards("h", "du") && (player.hp > 2 || !player.countCards("h", (i) => {
        return get.value(i) >= 8;
      }))) {
        return 1;
      }
      if (get.position(card) === "e") {
        const subs = get.subtypes(card);
        if (subs.includes("equip2") || subs.includes("equip3")) {
          return player.getHp() - get.value(card);
        }
      }
      return 6 - get.value(card);
    },
    async content(event, trigger, player) {
      const discard = player.modedDiscard({ cards: event.cards });
      await discard;
      const { cards: cards2 } = discard;
      let num = cards2.length;
      const nums = ["h", "e", "j"].map((p) => player.countCards(p));
      const count = {};
      for (const i of nums) {
        count[i] = (count[i] || 0) + 1;
      }
      if (Math.max(...Object.values(count)) > 1) {
        num += Math.max(...Object.values(count));
      }
      await player.draw({ num });
    },
    ai: {
      order(item, player) {
        player != null ? player : player = get.player();
        if (player.hasCard((i) => get.value(i) > Math.max(6, 9 - player.hp), "he")) {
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
          return (!arg || arg && arg.card && get.name(arg.card) === "tao") && player.isPhaseUsing() && !player.getStat().skill.sbzhiheng && player.hasCard((card) => get.name(card) !== "tao", "h");
        }
      },
      threaten: 1.56
    }
  },
  sbtongye: {
    audio: 2,
    trigger: { player: "phaseEnd" },
    forced: true,
    filter(event, player) {
      return ["h", "e", "j"].every((pos) => {
        return game.hasPlayer((current) => {
          return current !== player && current.countCards(pos) === player.countCards(pos);
        });
      });
    },
    async content(event, trigger, player) {
      const card = get.cardPile((card2) => !player.getStorage(`${event.name}_used`).includes(card2.name));
      if (card) {
        await player.gain({ cards: [card], animate: "gain2" });
        player.addSkill(`${event.name}_used`);
        player.markAuto(`${event.name}_used`, [card.name]);
      } else {
        player.chat("\u65E0\u724C\u53EF\u5F97");
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  sbjiuyuan: {
    audio: 2,
    trigger: { global: "useCard" },
    forced: true,
    zhuSkill: true,
    group: "sbjiuyuan_recover",
    filter(event, player) {
      return event.card.name === "tao" && player !== event.player && event.player.group === "wu" && event.player.isIn() && player.hasZhuSkill("sbjiuyuan", event.player);
    },
    async content(event, trigger, player) {
      await player.draw();
    },
    subSkill: {
      recover: {
        audio: "sbjiuyuan",
        trigger: { target: "taoBegin" },
        zhuSkill: true,
        forced: true,
        filter(event, player) {
          if (event.player === player) {
            return false;
          }
          if (!player.hasZhuSkill("sbjiuyuan", event.player)) {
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
      }
    }
  },
  //孙尚香
  sbjieyin: {
    audio: 4,
    dutySkill: true,
    initGroup: "shu",
    trigger: { global: "phaseUseBegin" },
    filter(event, player) {
      return player.getStorage("sbjieyin").includes(event.player);
    },
    logAudio: () => 1,
    async cost(event, trigger, player) {
      const target = trigger.player;
      const num = Math.min(3, game.roundNumber);
      const list = [];
      const choiceList = [`\u4EE4${get.translation(target)}\u83B7\u5F971\u70B9\u62A4\u7532`, `\u83B7\u5F97${get.translation(target)}\u81F3\u591A${get.cnNumber(num)}\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u52BF\u529B\u53D8\u66F4\u4E3A\u5434`];
      if (target.hujia < 5) {
        list.push("\u9009\u9879\u4E00");
      } else {
        choiceList[0] = `<span style="opacity:0.5">${choiceList[0]}</span>`;
      }
      list.push("\u9009\u9879\u4E8C");
      const result = list.length > 1 ? await player.chooseControl({
        controls: list,
        choiceList,
        prompt: `\u7ED3\u59FB\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879`,
        ai() {
          const { player: player2, controls, target: target2 } = get.event();
          if (get.attitude(player2, target2) < 0) {
            return "\u9009\u9879\u4E8C";
          }
          if (controls.includes("\u9009\u9879\u4E00")) {
            return "\u9009\u9879\u4E00";
          }
          return controls.randomGet();
        }
      }).set("target", target).forResult() : { control: list[0] };
      if (typeof (result == null ? void 0 : result.control) === "string") {
        event.result = {
          bool: true,
          cost_data: result.control
        };
      }
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const link = event.cost_data;
      const target = event.targets[0];
      if (link === "\u9009\u9879\u4E00") {
        await target.changeHujia(1, null, true);
      } else {
        const num = Math.min(3, game.roundNumber);
        if (target.countGainableCards(player, "he")) {
          await player.gainPlayerCard({ target, forced: true, position: "he", selectButton: [1, num], allowChooseAll: true });
        }
        await player.changeGroup("wu");
      }
    },
    onremove: true,
    intro: { content: "\u7ED3\u59FB\u89D2\u8272\uFF1A$" },
    group: ["sbjieyin_init", "sbjieyin_fail", "sbjieyin_achieve"],
    subSkill: {
      fail: {
        audio: "sbjieyin2.mp3",
        trigger: {
          global: "dieAfter",
          player: "changeGroupAfter"
        },
        filter(event, player) {
          if (event.name === "die") {
            return player.getStorage("sbjieyin").includes(event.player);
          }
          return player.group === "wu";
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          if (trigger.name === "die") {
            await player.loseMaxHp();
          }
          player.awakenSkill("sbjieyin");
          game.log(player, "\u4F7F\u547D\u5931\u8D25");
          player.setStorage("sbjieyin", [], true);
          const cards2 = player.getCards("h", (card) => get.suit(card) === "heart" && player.canRecast(card));
          if (cards2.length) {
            await player.recast(cards2);
          }
          await player.draw({ num: 2 });
        }
      },
      achieve: {
        audio: "sbjieyin",
        logAudio: (event) => event.player.hujia >= 5 ? "sbjieyin3.mp3" : "sbjieyin4.mp3",
        trigger: { global: ["changeHujiaEnd", "loseEnd", "equipEnd", "addJudgeEnd", "gainEnd", "loseAsyncEnd", "addToExpansionEnd"] },
        skillAnimation: true,
        animationColor: "metal",
        filter(event, player) {
          if (event.name === "changeHujia") {
            return player.getStorage("sbjieyin").includes(event.player) && (event.player.hujia === 5 || event.player.countCards("e") === 4);
          }
          return game.hasPlayer((current) => {
            var _a;
            if (!player.getStorage("sbjieyin").includes(current)) {
              return false;
            }
            const evt = event.getl(current);
            if (event.name === "equip" && event.player === current && (!evt || evt.cards.length !== 1)) {
              return current.hujia === 5 || current.countCards("e") === 4;
            }
            return ((_a = evt == null ? void 0 : evt.es) == null ? void 0 : _a.length) && (current.hujia === 5 || current.countCards("e") === 4);
          });
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          player.awakenSkill("sbjieyin");
          game.log(player, "\u4F7F\u547D\u6210\u529F");
          player.addSkill("sbjieyin_effect");
          const map = { hujia: false, equip: false };
          if (trigger.name === "changeHujia") {
            const target = trigger.player;
            if (target.hujia === 5) {
              map.hujia = true;
            }
            if (target.countCards("e") === 4) {
              map.equip = true;
            }
          } else {
            const bool1 = game.hasPlayer((current) => {
              var _a;
              if (!player.getStorage("sbjieyin").includes(current)) {
                return false;
              }
              const evt = trigger.getl(current);
              if (trigger.name === "equip" && trigger.player === current && (!evt || evt.cards.length !== 1)) {
                return current.hujia === 5;
              }
              return ((_a = evt == null ? void 0 : evt.es) == null ? void 0 : _a.length) && current.hujia === 5;
            });
            const bool2 = game.hasPlayer((current) => {
              var _a;
              if (!player.getStorage("sbjieyin").includes(current)) {
                return false;
              }
              const evt = trigger.getl(current);
              if (trigger.name === "equip" && trigger.player === current && (!evt || evt.cards.length !== 1)) {
                return current.countCards("e") === 4;
              }
              return ((_a = evt == null ? void 0 : evt.es) == null ? void 0 : _a.length) && current.countCards("e") === 4;
            });
            if (bool1) {
              map.hujia = true;
            }
            if (bool2) {
              map.equip = true;
            }
          }
          player.setStorage("sbjieyin_effect", map, true);
        }
      },
      init: {
        audio: "sbjieyin1.mp3",
        trigger: {
          global: "phaseBefore",
          player: "enterGame"
        },
        filter(event, player) {
          return game.hasPlayer((current) => current !== player && !player.getStorage("sbjieyin").includes(current)) && (event.name !== "phase" || game.phaseNumber === 0);
        },
        async cost(event, trigger, player) {
          event.result = await player.chooseTarget({
            forced: true,
            prompt: "\u8BF7\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E3A\u201C\u7ED3\u59FB\u201D\u89D2\u8272",
            filterTarget(card, player2, target) {
              return player2 !== target && !player2.getStorage("sbjieyin").includes(target);
            },
            ai(target) {
              const player2 = get.player();
              return get.attitude(player2, target);
            }
          }).forResult();
        },
        async content(event, trigger, player) {
          const target = event.targets[0];
          player.markAuto("sbjieyin", target);
          if (target.identityShown && (get.mode() !== "identity" || player.identity !== "nei")) {
            player.addExpose(0.3);
          }
          await game.delayx();
        }
      },
      effect: {
        audio: "sbjieyin",
        charlotte: true,
        onremove: true,
        intro: {
          content(storage = { hujia: false, equip: false }, player) {
            if (!storage.hujia && !storage.equip) {
              return "\u65E0\u52A0\u6210";
            }
            let str = "";
            if (storage.equip) {
              str += "\u53D1\u52A8\u3010\u67AD\u59EC\u3011\u540E\uFF0C\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1";
            }
            if (storage.hujia) {
              if (storage.equip) {
                str += "\uFF0C\u4E14\u82E5\u4E3A\u672C\u8F6E\u9996\u6B21\u53D1\u52A8\uFF0C\u5219\u4F60\u83B7\u5F971\u70B9\u62A4\u7532";
              } else {
                str += "\u6BCF\u8F6E\u9996\u6B21\u53D1\u52A8\u3010\u67AD\u59EC\u3011\u540E\uFF0C\u83B7\u5F971\u70B9\u62A4\u7532";
              }
            }
            return str;
          }
        },
        trigger: { player: "logSkill" },
        filter(event, player) {
          if (event.skill !== "sbxiaoji") {
            return false;
          }
          if (player.getStorage("sbjieyin_effect", {}).hujia && player.getRoundHistory("useSkill", (evt) => evt.skill === "sbxiaoji").map((evt) => evt.event).indexOf(event.log_event) === 0) {
            return true;
          }
          if (player.getStorage("sbjieyin_effect", {}).equip) {
            return true;
          }
          return false;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          if (player.getStorage(event.name, {}).hujia && player.getRoundHistory("useSkill", (evt) => evt.skill === "sbxiaoji").map((evt) => evt.event).indexOf(trigger.log_event) === 0) {
            await player.changeHujia(1, null, true);
          }
          if (player.getStorage(event.name, {}).equip) {
            player.addTempSkill("sbjieyin_sha");
            player.addMark("sbjieyin_sha", 1, false);
          }
        }
      },
      sha: {
        charlotte: true,
        onremove: true,
        marktext: "\u67AD",
        intro: { content: "\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570+#" },
        mod: {
          cardUsable(card, player, num) {
            if (card.name === "sha") {
              return num + player.countMark("sbjieyin_sha");
            }
          }
        }
      }
    },
    derivation: "sbxiaoji"
  },
  sbliangzhu: {
    audio: 2,
    groupSkill: "shu",
    trigger: { global: "recoverAfter" },
    filter(event, player) {
      if (player.group !== "shu") {
        return false;
      }
      const targets = game.filterPlayer((current) => player.getStorage("sbjieyin").includes(current));
      if (targets.includes(event.player)) {
        return true;
      }
      return player === event.player && targets.length > 0;
    },
    forced: true,
    logTarget(event, player) {
      const targets = game.filterPlayer((current) => player.getStorage("sbjieyin").includes(current));
      if (event.player === player) {
        return targets.sortBySeat();
      }
      return player;
    },
    async content(event, trigger, player) {
      await game.asyncDraw(event.targets);
    },
    group: "sbliangzhu_effect",
    subSkill: {
      effect: {
        audio: "sbliangzhu",
        trigger: { player: "phaseUseEnd" },
        filter(event, player) {
          if (player.group !== "shu") {
            return false;
          }
          return player.isDamaged() || game.hasPlayer((current) => player.getStorage("sbjieyin").includes(current));
        },
        forced: true,
        async content(event, trigger, player) {
          var _a, _b;
          if (player.isHealthy()) {
            const targets = game.filterPlayer((current) => player.getStorage("sbjieyin").includes(current));
            if (!targets.length) {
              return;
            }
            const cards2 = ["cardPile", "discardPile"].map((pos) => Array.from(ui[pos].childNodes)).flat().filter((card) => get.type(card) === "equip").randomGets(3);
            if (cards2.length) {
              const result = await player.chooseButtonTarget({
                createDialog: [`\u826F\u52A9\uFF1A\u4EE4\u4E00\u540D\u201C\u7ED3\u59FB\u201D\u89D2\u8272\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u88C5\u5907\u724C`, cards2],
                filterTarget(card, player2, target) {
                  var _a2;
                  return (_a2 = get.event().targets) == null ? void 0 : _a2.includes(target);
                },
                forced: true,
                ai1(button) {
                  return get.value(button.link);
                },
                ai2(target) {
                  return get.attitude(get.player(), target);
                },
                targets
              }).forResult();
              if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length) && ((_b = result.targets) == null ? void 0 : _b.length)) {
                const card = result.links[0];
                const target = result.targets[0];
                await target.gain({ cards: [card], giver: player, animate: "draw" });
                if (target.hasUseTarget(card) && target.getCards("h").includes(card) && get.type(card, target) === "equip" && target.hasEmptySlot(get.equiptype(card))) {
                  await target.chooseUseTarget({ card, forced: true, addCount: false });
                }
              }
            } else {
              player.chat("\u6CA1\u6709\u88C5\u5907\uFF1F");
            }
          } else {
            await player.recover();
          }
        }
      }
    }
  },
  sbxiaoji: {
    //玩家是否有成功/失败的使命技
    hasAchievedDutySkill(player, achieved = true) {
      const branch = achieved ? "_achieve" : "_fail";
      return player.hasAllHistory("useSkill", (evt) => {
        const skills2 = [evt.skill];
        game.expandSkills(skills2, true);
        for (const skill of skills2) {
          const sourceSkill = get.sourceSkillFor(skill);
          const info = get.info(sourceSkill);
          return skill.endsWith(branch) && player.awakenedSkills.includes(sourceSkill) && (info == null ? void 0 : info.dutySkill);
        }
      });
    },
    audio: 2,
    trigger: { global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"] },
    forced: true,
    locked: false,
    getIndex(event, player) {
      const bool = get.info("sbxiaoji").hasAchievedDutySkill(player);
      const targets = game.filterPlayer((current) => {
        return current === player || bool && player.getStorage("sbjieyin").includes(current);
      });
      return targets.reduce((num, current) => {
        var _a, _b;
        const evt = (_a = event.getl) == null ? void 0 : _a.call(event, current);
        return num + (((_b = evt == null ? void 0 : evt.es) == null ? void 0 : _b.length) || 0);
      }, 0);
    },
    async content(event, trigger, player) {
      var _a;
      await player.draw({ num: 2 });
      const bool = get.info(event.name).hasAchievedDutySkill(player, false);
      if (game.hasPlayer((current) => current.hasDiscardableCards(player, "ej")) && bool) {
        const result = await player.chooseTarget({
          prompt: "\u67AD\u59EC\uFF1A\u4F60\u53EF\u4EE5\u5F03\u7F6E\u573A\u4E0A\u7684\u4E00\u5F20\u724C",
          filterTarget(card, player2, target) {
            return target.hasDiscardableCards(player2, "ej");
          },
          ai(target) {
            const player2 = get.player();
            return get.effect(target, { name: "guohe_copy", position: "ej" }, player2, player2);
          }
        }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length)) {
          await player.discardPlayerCard({ target: result.targets[0], position: "ej", forced: true });
        }
      }
    },
    ai: {
      noe: true,
      reverseEquip: true,
      effect: {
        target(card, player, target, current) {
          if (get.type(card) === "equip" && !get.cardtag(card, "gifts")) {
            return [1, 3];
          }
        }
      }
    }
  },
  //吕蒙
  sbkeji: {
    audio: 2,
    enable: "phaseUse",
    filterCard: true,
    selectCard() {
      const player = _status.event.player;
      const list = player.getStorage("sbkeji_used");
      if (list.includes("discard")) {
        return [0, 0];
      }
      if (list.includes("losehp")) {
        return [1, 1];
      }
      return [0, 1];
    },
    locked: false,
    usable: 2,
    prompt(event) {
      const player = _status.event.player;
      const discard = player.getStorage("sbkeji_used").includes("discard");
      const losehp = player.getStorage("sbkeji_used").includes("losehp");
      const options = [];
      if (!discard) {
        options.push("\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u83B7\u5F971\u70B9\u62A4\u7532");
      }
      if (!losehp) {
        options.push("\u70B9\u51FB\u201C\u786E\u5B9A\u201D\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u83B7\u5F972\u70B9\u62A4\u7532");
      }
      return `\u51FA\u724C\u9636\u6BB5${player.storage.sbkeji ? "" : "\u5404"}\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5${options.join("\uFF0C\u6216")}`;
    },
    filter(event, player) {
      return (player.getStat("skill").sbkeji || 0) < (player.storage.sbkeji ? 1 : 2);
    },
    check(card) {
      const player = _status.event.player;
      if (player.hp === 1 && player.canSave(player) && player.hujia <= 3) {
        return 0;
      }
      return 6 - get.value(card);
    },
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      player.addTempSkill("sbkeji_used", "phaseUseAfter");
      if (cards2.length) {
        const changeHujiaEvent2 = player.changeHujia(1, null, true);
        player.markAuto("sbkeji_used", "discard");
        await changeHujiaEvent2;
        return;
      }
      await player.loseHp();
      const changeHujiaEvent = player.changeHujia(2, null, true);
      player.markAuto("sbkeji_used", "losehp");
      await changeHujiaEvent;
    },
    mod: {
      maxHandcard(player, num) {
        return num + player.hujia;
      },
      cardEnabled(card, player) {
        if (player !== _status.event.dying && card.name === "tao") {
          return false;
        }
      },
      cardSavable(card, player) {
        if (player !== _status.event.dying && card.name === "tao") {
          return false;
        }
      }
    },
    ai: {
      order: 1,
      result: {
        player(player, target) {
          if (player.hujia >= 5) {
            return 0;
          }
          if (player.hp === 1 && !player.canSave(player) && !player.hasCard((card) => lib.filter.cardDiscardable(card, player, "sbkeji") && get.value(card) < 6, "h")) {
            return 0;
          }
          return 1;
        }
      }
    },
    subSkill: {
      used: { charlotte: true, onremove: true }
    }
  },
  sbdujiang: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    derivation: "sbduojing",
    juexingji: true,
    forced: true,
    skillAnimation: true,
    animationColor: "wood",
    filter(event, player) {
      return player.hujia >= 3;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const addSkillsEvent = player.addSkills("sbduojing");
      player.storage.sbkeji = true;
      await addSkillsEvent;
    },
    ai: {
      combo: "sbkeji"
    }
  },
  sbduojing: {
    audio: 2,
    trigger: { player: "useCardToPlayer" },
    filter(event, player) {
      return player.hujia > 0 && event.card.name === "sha";
    },
    check(event, player) {
      return get.attitude(player, event.target) <= 0 && event.target.countGainableCards(player, "h") > 0 || player.getCardUsable("sha") === 0 && player.countCards("hs", (card) => {
        if (get.name(card) !== "sha") {
          return false;
        }
        return player.hasValueTarget(card, true, true);
      }) > 0;
    },
    logTarget: "target",
    async content(event, trigger, player) {
      var _a, _b;
      await player.changeHujia(-1);
      (_b = (_a = trigger.card).storage) != null ? _b : _a.storage = {};
      trigger.card.storage.sbduojing = true;
      const { target } = trigger;
      if (target.countGainableCards(player, "h") > 0) {
        await player.gainPlayerCard({ target, position: "h", forced: true });
      }
      player.addTempSkill("sbduojing_add", "phaseUseAfter");
      player.addMark("sbduojing_add", 1, false);
    },
    subSkill: {
      add: {
        charlotte: true,
        marktext: "\u593A",
        onremove: true,
        intro: { content: "\u672C\u9636\u6BB5\u4F7F\u7528\u6740\u6B21\u6570\u4E0A\u9650+$" },
        mod: {
          cardUsable(card, player, num) {
            if (card.name === "sha") {
              return num + player.countMark("sbduojing_add");
            }
          }
        }
      }
    },
    ai: {
      unequip: true,
      unequip_ai: true,
      skillTagFilter(player, tag, arg) {
        var _a, _b;
        if (tag === "unequip" && !((_b = (_a = arg == null ? void 0 : arg.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.sbduojing)) {
          return false;
        }
        if (tag === "unequip_ai" && (!arg || arg.name !== "sha" || player.hujia <= 0)) {
          return false;
        }
      }
    }
  },
  //于禁
  sbxiayuan: {
    audio: 2,
    trigger: { global: "damageEnd" },
    filter(event, player) {
      return event.hujia && !event.player.hujia && event.player.isIn() && player.countCards("h") > 1 && !player.hasSkill("sbxiayuan_round", null, false, false);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard({
        selectCard: 2,
        position: "h",
        prompt: get.prompt("sbxiayuan", trigger.player),
        prompt2: `\u5F03\u7F6E\u4E24\u5F20\u624B\u724C\uFF0C\u4EE4\u5176\u83B7\u5F97${get.cnNumber(trigger.hujia)}\u70B9\u62A4\u7532`,
        chooseonly: true,
        ai: (card) => _status.event.goon ? 5 - get.value(card) : 0
      }).set("goon", get.attitude(player, trigger.player) > 0).forResult();
    },
    logTarget: "player",
    async content(event, trigger, player) {
      player.addTempSkill("sbxiayuan_round", "roundStart");
      player.discard({ cards: event.cards });
      const target = trigger.player;
      await target.changeHujia(trigger.hujia, null, true);
      await game.delayx();
    },
    subSkill: { round: { charlotte: true } },
    ai: {
      combo: "sbjieyue",
      expose: 0.2
    }
  },
  sbjieyue: {
    audio: 4,
    trigger: { player: "phaseJieshuBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt("sbjieyue"),
        prompt2: "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F971\u70B9\u62A4\u7532\uFF0C\u7136\u540E\u8BE5\u89D2\u8272\u53EF\u4EE5\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\u3002",
        filterTarget: lib.filter.notMe,
        ai(target) {
          return get.attitude(_status.event.player, target) / Math.sqrt(Math.min(1, target.hp + target.hujia));
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0];
      await target.changeHujia(1, null, true);
      const result = await target.chooseCard({
        prompt: `\u662F\u5426\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C\uFF1F`,
        position: "he",
        ai(card) {
          return 0.1 - get.value(card);
        }
      }).forResult();
      if (result.bool && ((_a = result.cards) == null ? void 0 : _a.length)) {
        target.give(result.cards, player);
      }
    },
    ai: {
      threaten: 2.7,
      expose: 0.2
    }
  },
  //华雄
  sbyangwei: {
    audio: 2,
    enable: "phaseUse",
    async content(event, trigger, player) {
      const drawEvent = player.draw(2);
      player.tempBanSkill("sbyangwei", "forever");
      player.addTempSkill("sbyangwei_effect");
      player.addSkill("sbyangwei_counter");
      await drawEvent;
    },
    ai: {
      order: 9,
      result: { player: 1 }
    },
    subSkill: {
      effect: {
        audio: "sbyangwei",
        equipSkill: false,
        inherit: "qinggang_skill",
        charlotte: true,
        nopop: true,
        mod: {
          targetInRange(card) {
            if (card.name === "sha") {
              return true;
            }
          },
          cardUsable(card, player, num) {
            if (card.name === "sha") {
              return num + 1;
            }
          }
        },
        mark: true,
        marktext: "\u5A01",
        intro: { content: "\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\u4E14\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u65E0\u89C6\u9632\u5177" }
      },
      counter: {
        trigger: { player: "phaseJieshu" },
        silent: true,
        popup: false,
        forced: true,
        charlotte: true,
        onremove: true,
        async content(event, trigger, player) {
          if (!player.storage.sbyangwei_counter) {
            player.storage.sbyangwei_counter = true;
          } else {
            player.removeSkill("sbyangwei_counter");
            delete player.storage[`temp_ban_sbyangwei`];
          }
        }
      }
    }
  },
  //黄忠
  sbliegong: {
    audio: 2,
    mod: {
      cardnature(card, player) {
        if (!player.getVEquip(1) && get.name(card, player) === "sha") {
          return false;
        }
      }
    },
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return !event.getParent()._sbliegong_player && event.targets.length === 1 && event.card.name === "sha" && player.getStorage("sbliegong").length > 0;
    },
    prompt2(event, player) {
      const storage = player.getStorage("sbliegong");
      const prefix = storage.length > 1 ? `\u4EAE\u51FA\u724C\u5806\u9876\u7684${get.cnNumber(storage.length - 1)}\u5F20\u724C\u5E76\u589E\u52A0\u4F24\u5BB3\uFF1B\u4E14` : "";
      const suits = storage.map((suit) => get.translation(suit)).join("");
      return `${prefix}\u4EE4${get.translation(event.target)}\u4E0D\u80FD\u4F7F\u7528\u82B1\u8272\u4E3A${suits}\u7684\u724C\u54CD\u5E94${get.translation(event.card)}`;
    },
    logTarget: "target",
    locked: false,
    check(event, player) {
      const target = event.target;
      if (get.attitude(player, target) > 0) {
        return false;
      }
      if (target.hasSkillTag("filterDamage", null, {
        player,
        card: event.card
      })) {
        return false;
      }
      const storage = player.getStorage("sbliegong");
      if (storage.length >= 4) {
        return true;
      }
      if (storage.length < 3) {
        return false;
      }
      if (target.hasShan()) {
        return storage.includes("heart") && storage.includes("diamond");
      }
      return true;
    },
    async content(event, trigger, player) {
      const storage = player.getStorage("sbliegong").slice(0);
      const num = storage.length - 1;
      const evt = trigger.getParent();
      if (num > 0) {
        if (typeof evt.baseDamage !== "number") {
          evt.baseDamage = 1;
        }
        const cards2 = get.cards(num);
        await game.cardsGotoOrdering(cards2);
        await player.showCards(cards2.slice(0), `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u70C8\u5F13\u3011`);
        while (cards2.length > 0) {
          const card = cards2.pop();
          if (storage.includes(get.suit(card, false))) {
            evt.baseDamage++;
          }
        }
      }
      evt._sbliegong_player = player;
      player.addTempSkill("sbliegong_clear");
      const target = trigger.target;
      target.addTempSkill("sbliegong_block");
      if (!target.storage.sbliegong_block) {
        target.storage.sbliegong_block = [];
      }
      target.storage.sbliegong_block.push([evt.card, storage]);
      lib.skill.sbliegong.updateBlocker(target);
    },
    updateBlocker(player) {
      const list = [];
      const storage = player.storage.sbliegong_block;
      if (storage == null ? void 0 : storage.length) {
        for (const i of storage) {
          list.addArray(i[1]);
        }
      }
      player.storage.sbliegong_blocker = list;
    },
    ai: {
      threaten: 3.5,
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        var _a;
        if (((_a = arg == null ? void 0 : arg.card) == null ? void 0 : _a.name) === "sha") {
          const storage = player.getStorage("sbliegong");
          if (storage.length < 3 || !storage.includes("heart") || !storage.includes("diamond")) {
            return false;
          }
          const target = arg.target;
          if (target.hasSkill("bagua_skill") || target.hasSkill("bazhen") || target.hasSkill("rw_bagua_skill")) {
            return false;
          }
          return true;
        }
        return false;
      }
    },
    intro: {
      content: "\u5DF2\u8BB0\u5F55\u82B1\u8272\uFF1A$",
      onunmark: true
    },
    onremove(player, skill) {
      delete player.storage[skill];
      player.removeTip(skill);
    },
    group: "sbliegong_count",
    subSkill: {
      clear: {
        trigger: { player: "useCardAfter" },
        forced: true,
        charlotte: true,
        popup: false,
        filter(event, player) {
          return event._sbliegong_player === player;
        },
        async content(event, trigger, player) {
          player.unmarkSkill("sbliegong");
          player.removeTip("sbliegong");
        }
      },
      block: {
        mod: {
          cardEnabled(card, player) {
            if (!player.storage.sbliegong_blocker) {
              return;
            }
            const suit = get.suit(card);
            if (suit === "none") {
              return;
            }
            let evt = _status.event;
            if (evt.name !== "chooseToUse") {
              evt = evt.getParent("chooseToUse");
            }
            const cards2 = player.storage.sbliegong_block.map((i) => i[0]);
            if (!evt || !evt.respondTo || !cards2.includes(evt.respondTo[1])) {
              return;
            }
            if (player.storage.sbliegong_blocker.includes(suit)) {
              return false;
            }
          }
        },
        trigger: {
          player: ["damageBefore", "damageCancelled", "damageZero"],
          target: ["shaMiss", "useCardToExcluded", "useCardToEnd"],
          global: ["useCardEnd"]
        },
        forced: true,
        firstDo: true,
        charlotte: true,
        popup: false,
        onremove(player) {
          delete player.storage.sbliegong_block;
          delete player.storage.sbliegong_blocker;
        },
        filter(event, player) {
          const evt = event.getParent("useCard", true, true);
          if (evt && evt.effectedCount < evt.effectCount) {
            return false;
          }
          if (!event.card || !player.storage.sbliegong_block) {
            return false;
          }
          return player.storage.sbliegong_block.some((i) => i[0] === event.card);
        },
        async content(event, trigger, player) {
          const storage = player.storage.sbliegong_block;
          for (const item of storage.slice()) {
            if (item[0] === trigger.card) {
              storage.remove(item);
            }
          }
          if (!storage.length) {
            player.removeSkill(event.name);
          } else {
            lib.skill.sbliegong.updateBlocker(player);
          }
        }
      },
      count: {
        trigger: {
          player: "useCard",
          target: "useCardToTargeted"
        },
        forced: true,
        locked: false,
        popup: false,
        filter(event, player, name) {
          var _a;
          if (name !== "useCard" && player === event.player) {
            return false;
          }
          const suit = get.suit(event.card);
          if (!lib.suit.includes(suit)) {
            return false;
          }
          if ((_a = player.storage.sbliegong) == null ? void 0 : _a.includes(suit)) {
            return false;
          }
          return true;
        },
        async content(event, trigger, player) {
          player.markAuto("sbliegong", [get.suit(trigger.card)]);
          player.storage.sbliegong.sort((a, b) => lib.suit.indexOf(b) - lib.suit.indexOf(a));
          const suits = player.getStorage("sbliegong").map((suit) => get.translation(suit)).join("");
          player.addTip("sbliegong", `${get.translation("sbliegong")}${suits}`);
        }
      }
    }
  },
  //刘赪
  splveying: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    forced: true,
    locked: false,
    filter(event, player) {
      return event.card.name === "sha" && player.countMark("splveying") > 1;
    },
    async content(event, trigger, player) {
      player.removeMark("splveying", 2);
      await player.draw();
      await player.chooseUseTarget({ card: { name: "guohe", isCard: true } });
    },
    marktext: "\u690E",
    intro: {
      name: "\u690E(\u63A0\u5F71/\u83BA\u821E)",
      name2: "\u690E",
      content: "mark"
    },
    group: "splveying_add",
    subSkill: {
      add: {
        audio: "splveying",
        trigger: { player: "useCardToPlayered" },
        forced: true,
        locked: false,
        filter(event, player) {
          return event.card.name === "sha" && player.isPhaseUsing() && player.countMark("splveying_used") < 2 && player != event.target;
        },
        async content(event, trigger, player) {
          player.addMark("splveying", 1);
          player.addTempSkill("splveying_used", "phaseUseEnd");
          player.addMark("splveying_used", 1);
        }
      },
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  spyingwu: {
    group: "spyingwu_add",
    audio: 2,
    trigger: { player: "useCardAfter" },
    forced: true,
    locked: false,
    filter(event, player) {
      return player.hasSkill("splveying", null, null, false) && get.type(event.card) === "trick" && !get.tag(event.card, "damage") && player.countMark("splveying") > 1;
    },
    async content(event, trigger, player) {
      player.removeMark("splveying", 2);
      await player.draw();
      await player.chooseUseTarget({ card: { name: "sha", isCard: true }, addCount: false });
    },
    ai: { combo: "splveying" },
    subSkill: {
      add: {
        audio: "spyingwu",
        trigger: { player: "useCardToPlayered" },
        forced: true,
        locked: false,
        filter(event, player) {
          return player.hasSkill("splveying") && get.type(event.card) === "trick" && !get.tag(event.card, "damage") && player.isPhaseUsing() && player.countMark("spyingwu_used") < 2;
        },
        async content(event, trigger, player) {
          player.addMark("splveying", 1);
          player.addTempSkill("spyingwu_used", "phaseUseEnd");
          player.addMark("spyingwu_used", 1);
        }
      },
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  //手杀杨婉
  spmingxuan: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    forced: true,
    filter(event, player) {
      const list = player.getStorage("spmingxuan");
      return player.countCards("h") > 0 && game.hasPlayer((current) => {
        return current !== player && !list.includes(current);
      });
    },
    async content(event, trigger, player) {
      var _a;
      const suits = player.getCards("h").map((card) => get.suit(card, player)).toUniqued();
      const targets = game.filterPlayer((current) => {
        return current !== player && !player.getStorage(event.name).includes(current);
      });
      const numx = Math.min(suits.length, targets.length);
      const result = await player.chooseCard({
        position: "h",
        forced: true,
        selectCard: [1, numx],
        prompt: `\u7791\u6621\uFF1A\u8BF7\u9009\u62E9\u81F3\u591A${get.cnNumber(numx)}\u5F20\u82B1\u8272\u5404\u4E0D\u76F8\u540C\u7684\u624B\u724C`,
        filterCard: (card, player2) => ui.selected.cards.every((cardx) => get.suit(cardx, player2) !== get.suit(card, player2))
      }).set("complexCard", true).set("ai", (card) => 6 - get.value(card)).forResult();
      if (!(result == null ? void 0 : result.bool) || !((_a = result.cards) == null ? void 0 : _a.length)) {
        return;
      }
      const cards2 = result.cards.randomSort();
      const targets2 = targets.randomGets(cards2.length).sortBySeat();
      player.line(targets2, "green");
      const gain_list = targets2.map((target, index) => {
        return [target, cards2[index]];
      });
      await game.loseAsync({
        gain_list,
        player,
        cards: cards2,
        giver: player,
        animate: "giveAuto"
      }).setContent("gaincardMultiple");
      await game.delayx();
      let num = 0;
      for (const target of targets2) {
        if (!target.isIn()) {
          continue;
        }
        const result2 = await target.chooseToUse({
          filterCard: (card, player2, event2) => {
            if (get.name(card) !== "sha") {
              return false;
            }
            return lib.filter.filterCard(card, player2, event2);
          },
          prompt: `\u5BF9${get.translation(player)}\u4F7F\u7528\u4E00\u5F20\u6740\uFF0C\u5426\u5219\u4EA4\u7ED9\u5176\u4E00\u5F20\u724C\uFF0C\u4E14\u5176\u6478\u4E00\u5F20\u724C`
        }).set("targetRequired", true).set("complexSelect", true).set("complexTarget", true).set("filterTarget", (card, player2, target2) => {
          if (target2 !== _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
            return false;
          }
          return lib.filter.filterTarget(card, player2, target2);
        }).set("sourcex", player).set("addCount", false).forResult();
        if (result2 == null ? void 0 : result2.bool) {
          num++;
          player.markAuto(event.name, target);
        } else {
          num--;
          const hs = target.getCards("he");
          if (!hs.length) {
            continue;
          }
          await target.chooseToGive({ target: player, position: "he", forced: true }).forResult();
          await player.draw();
        }
        if (Math.abs(num) === targets2.length) {
          const result22 = await player.chooseTarget({ prompt: "\u662F\u5426\u4EE4\u4E00\u540D\u672A\u88AB\u8BB0\u5F55\u7684\u89D2\u8272\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u6740\uFF1F", filterTarget: (card, player2, target2) => get.event().targetx.includes(target2) }).set(
            "targetx",
            game.filterPlayer((current) => {
              return !player.getStorage(event.name).includes(current);
            })
          ).set("ai", (target2) => {
            const player2 = get.player();
            const card = new lib.element.VCard({ name: "sha", isCard: true });
            return target2.getUseValue(card) * get.attitude(player2, target2);
          }).forResult();
          if (result22 == null ? void 0 : result22.bool) {
            const target2 = result22.targets[0];
            const card = new lib.element.VCard({ name: "sha", isCard: true });
            if (target2.hasUseTarget(card)) {
              await target2.chooseUseTarget({ card, forced: true, addCount: false });
            }
          }
        }
      }
    },
    intro: { content: "\u5DF2\u88AB$\u4F7F\u7528\u8FC7\u6740" }
  },
  spxianchou: {
    audio: 2,
    trigger: { player: "damageEnd" },
    filter(event, player) {
      var _a;
      return ((_a = event.source) == null ? void 0 : _a.isIn()) && event.source !== player && game.hasPlayer((current) => {
        return current !== player && current !== event.source;
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget: (card, player2, target) => {
          const { source } = get.event().getTrigger();
          return target !== player2 && target !== source;
        }
      }).set("ai", (target) => {
        const card = new lib.element.VCard({ name: "sha", isCard: true });
        const { source } = get.event().getTrigger();
        if (get.attitude(target, get.player()) <= 0) {
          return 0;
        }
        return get.effect(source, card, target, get.player()) * Math.sqrt(target.countCards("he"));
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const card = new lib.element.VCard({ name: "sha", isCard: true });
      const result = await target.chooseToDiscard({ position: "he", prompt: `\u662F\u5426\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u89C6\u4E3A\u5BF9${get.translation(trigger.source)}\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1F` }).set("ai", (card2) => {
        return get.event().goon - get.value(card2);
      }).set(
        "goon",
        (() => {
          let eff = get.recoverEffect(player, target, target);
          if (target.canUse(card, trigger.source, false)) {
            eff += get.effect(trigger.source, card, target, target);
          }
          return eff;
        })()
      ).forResult();
      if (!(result == null ? void 0 : result.bool) || !target.canUse(card, trigger.source, false)) {
        return;
      }
      const next = target.useCard({ card, targets: [trigger.source], addCount: false });
      await next;
      if (target.hasHistory("sourceDamage", (evt) => {
        return evt.card === next.card && evt.getParent("useCard") === next;
      })) {
        await target.draw();
        await player.recover();
      }
    }
  },
  new_spxianchou: {
    audio: "spxianchou",
    trigger: { player: "damageEnd" },
    filter(event, player) {
      var _a;
      return ((_a = event.source) == null ? void 0 : _a.isIn()) && event.source !== player && game.hasPlayer((current) => {
        return current !== player && current !== event.source;
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget: (card, player2, target) => {
          const { source } = get.event().getTrigger();
          return target !== player2 && target !== source;
        }
      }).set("ai", (target) => {
        const card = new lib.element.VCard({ name: "sha", isCard: true });
        const { source } = get.event().getTrigger();
        if (get.attitude(target, get.player()) <= 0) {
          return 0;
        }
        return get.effect(source, card, target, get.player());
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const card = new lib.element.VCard({ name: "sha", isCard: true });
      if (!target.canUse(card, trigger.source, false)) {
        return;
      }
      const result = await target.chooseBool({ prompt: `\u662F\u5426\u89C6\u4E3A\u5BF9${get.translation(trigger.source)}\u4F7F\u7528\u4E00\u5F20\u6740\uFF1F` }).set("choice", get.effect(trigger.source, card, target, target) + get.recoverEffect(player, player, target) > 0).forResult();
      if (!(result == null ? void 0 : result.bool)) {
        return;
      }
      const next = target.useCard({ card, targets: [trigger.source], addCount: false });
      await next;
      if (target.hasHistory("sourceDamage", (evt) => {
        return evt.card === next.card && evt.getParent("useCard") === next;
      })) {
        await player.recover();
        await target.draw();
      }
    }
  },
  //陆逊
  sbqianxun: {
    audio: 2,
    trigger: {
      target: "useCardToBegin",
      player: "judgeBefore"
    },
    filter(event, player) {
      if (!event.card || player.getStorage("sbqianxun").includes(event.card.viewAs || event.card.name)) {
        return false;
      }
      if (event.getParent().name === "phaseJudge") {
        return true;
      }
      if (event.name === "judge") {
        return false;
      }
      if (get.type(event.card) === "trick" && event.player !== player) {
        return true;
      }
    },
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      player.markAuto("sbqianxun", [trigger.card.viewAs || trigger.card.name]);
      if (player.countCards("he")) {
        const num = Math.min(5, player.getStorage("sbqianxun").length);
        const result = await player.chooseCard({ prompt: get.prompt(event.name), prompt2: `\u5C06\u81F3\u591A${get.cnNumber(num)}\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A`, position: "he", selectCard: [1, num] }).set("ai", (card) => {
          return 4 - get.value(card);
        }).forResult();
        if (result.bool) {
          player.addToExpansion({
            cards: result.cards,
            source: player,
            animate: "giveAuto",
            gaintag: ["sbqianxun_gain"]
          });
          player.addSkill("sbqianxun_gain");
        }
      }
    },
    onremove: true,
    intro: {
      content: "\u5DF2\u8BB0\u5F55\u724C\u540D\uFF1A$"
    },
    group: "sbqianxun_use",
    subSkill: {
      use: {
        audio: "sbqianxun",
        trigger: {
          player: "phaseUseBegin"
        },
        filter(event, player) {
          return player.getStorage("sbqianxun").some((name) => {
            if (get.type(name) !== "trick") {
              return false;
            }
            return player.hasUseTarget(name);
          });
        },
        async cost(event, trigger, player) {
          const list = player.getStorage("sbqianxun").map((name) => ["\u9526\u56CA", "", name]);
          const result = await player.chooseButton({ createDialog: [get.prompt(event.skill), "\u79FB\u53BB\u4E00\u4E2A\u8BB0\u5F55\u7684\u724C\u540D\uFF0C\u82E5\u4E3A\u666E\u901A\u9526\u56CA\u724C\u5219\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E4B", [list, "vcard"]] }).set("ai", (button) => {
            const player2 = get.player();
            const card = { name: button.link[2], isCard: true };
            return player2.getUseValue(card);
          }).set("filterButton", (button) => {
            return true;
          }).forResult();
          event.result = {
            bool: result.bool,
            cost_data: result.bool ? result.links[0][2] : []
          };
        },
        async content(event, trigger, player) {
          const name = event.cost_data;
          player.unmarkAuto("sbqianxun", [name]);
          const card = { name, isCard: true };
          if (get.type(card) === "trick" && player.hasUseTarget(card)) {
            await player.chooseUseTarget({ card, prompt: `\u662F\u5426\u89C6\u4E3A\u4F7F\u7528\u3010${get.translation(name)}\u3011\uFF1F` });
          }
        }
      },
      gain: {
        trigger: {
          global: "phaseEnd"
        },
        forced: true,
        charlotte: true,
        async content(event, trigger, player) {
          const cards2 = player.getExpansions("sbqianxun_gain");
          if (cards2.length) {
            await player.gain({ cards: cards2, animate: "draw" });
          }
          player.removeSkill("sbqianxun_gain");
        },
        intro: {
          mark(dialog, storage, player) {
            const cards2 = player.getExpansions("sbqianxun_gain");
            if (player.isUnderControl(true)) {
              dialog.addAuto(cards2);
            } else {
              return `\u5171\u6709${get.cnNumber(cards2.length)}\u5F20\u724C`;
            }
          },
          markcount: "expansion"
        }
      }
    }
  },
  sblianying: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      return event.player !== player;
    },
    frequent: true,
    async content(event, trigger, player) {
      var _a;
      let num = 1;
      player.getHistory("lose", (evt) => {
        if (evt.cards2) {
          num += evt.cards2.length;
        }
      });
      num = Math.min(5, num);
      const cards2 = get.cards(num);
      await game.cardsGotoOrdering(cards2);
      if (!cards2.length) {
        return;
      }
      do {
        const result = cards2.length > 1 ? await player.chooseButtonTarget({
          createDialog: [`\u8FDE\u8425\uFF1A\u8BF7\u9009\u62E9\u8981\u5206\u914D\u7684\u724C\u548C\u76EE\u6807`, cards2],
          forced: true,
          allowChooseAll: true,
          selectButton: [1, Infinity],
          cardsx: cards2,
          ai1(button) {
            return get.value(button.link);
          },
          ai2(target) {
            const player2 = get.player();
            const card = ui.selected.buttons[0].link;
            if (card) {
              return get.value(card, target) * get.attitude(player2, target);
            }
            return 1;
          }
        }).forResult() : await player.chooseTarget({ prompt: `\u9009\u62E9\u4E00\u540D\u89D2\u8272\u83B7\u5F97${get.translation(cards2)}`, forced: true }).set("ai", (target) => {
          const att = get.attitude(_status.event.player, target);
          if (_status.event.enemy) {
            return -att;
          } else if (att > 0) {
            return att / (1 + target.countCards("h"));
          } else {
            return att / 100;
          }
        }).set("enemy", get.value(cards2[0], player, "raw") < 0).forResult();
        if (result == null ? void 0 : result.bool) {
          if (!((_a = result.links) == null ? void 0 : _a.length)) {
            result.links = cards2.slice(0);
          }
          cards2.removeArray(result.links);
          player.line(result.targets, "green");
          const gainEvent = result.targets[0].gain({ cards: result.links, animate: "draw" });
          gainEvent.giver = player;
          await gainEvent;
        }
      } while (cards2.length > 0);
    }
  }
};
const translates = {
  sb_zhanghe_prefix: "\u8C0B",
  sb_yujin_prefix: "\u8C0B",
  sb_huaxiong_prefix: "\u8C0B",
  liucheng_prefix: "\u8C0B",
  sp_yangwan_prefix: "\u8C0B",
  sb_huangzhong_prefix: "\u8C0B",
  sb_lvmeng_prefix: "\u8C0B",
  sb_sunshangxiang_prefix: "\u8C0B",
  sb_sunquan_prefix: "\u8C0B",
  sb_huanggai_prefix: "\u8C0B",
  sb_zhouyu_prefix: "\u8C0B",
  sb_caoren_prefix: "\u8C0B",
  sb_xiahoushi_prefix: "\u8C0B",
  sb_zhangjiao_prefix: "\u8C0B",
  sb_caocao_prefix: "\u8C0B",
  sb_zhenji_prefix: "\u8C0B",
  sb_ganning_prefix: "\u8C0B",
  sb_machao_prefix: "\u8C0B",
  sb_xuhuang_prefix: "\u8C0B",
  sb_zhangfei_prefix: "\u8C0B",
  sb_zhaoyun_prefix: "\u8C0B",
  sb_liubei_prefix: "\u8C0B",
  sb_jiangwei_prefix: "\u8C0B",
  sb_fazheng_prefix: "\u8C0B",
  sb_chengong_prefix: "\u8C0B",
  sb_diaochan_prefix: "\u8C0B",
  sb_yuanshao_prefix: "\u8C0B",
  sb_pangtong_prefix: "\u8C0B",
  sb_sunce_prefix: "\u8C0B",
  sb_daqiao_prefix: "\u8C0B",
  sb_liubiao_prefix: "\u8C0B",
  sb_zhurong_prefix: "\u8C0B",
  sb_menghuo_prefix: "\u8C0B",
  sb_luxun_prefix: "\u8C0B",
  sb_chentai: "\u8C0B\u9648\u6CF0",
  sb_chentai_prefix: "\u8C0B",
  sbdengxian: "\u767B\u9669",
  sbdengxian_info: `\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5C06\u88C5\u5907\u533A\u5185\u7684\u4E00\u5F20\u724C\u5F53\u505A\u4EFB\u610F\u4E0D\u8BA1\u5165\u6B21\u6570\u4E14\u672C\u8F6E\u672A\u4EE5\u6B64\u6CD5\u4F7F\u7528\u8FC7\u7684\u57FA\u672C\u724C\u4F7F\u7528\uFF0C\u6B64\u724C\u7ED3\u7B97\u540E\uFF1A\u82E5\u4F60\u5DF2\u53D7\u4F24\uFF0C\u4F60\u83B7\u5F97\u76EE\u6807\u4E00\u5F20\u724C\uFF1B\u82E5\u76EE\u6807\u672A\u53D7\u4F24\uFF0C\u6B64\u6280\u80FD\u672C\u56DE\u5408\u53EF\u53D1\u52A8\u6B21\u6570+1\u3002${get.poptip("rule_chengshi")}\uFF1A\u4F60\u968F\u673A\u83B7\u5F97\u5E76\u4F7F\u7528\u4E00\u5F20\u672C\u56DE\u5408\u4E0D\u56E0\u4F7F\u7528\u800C\u8FDB\u5165\u5F03\u724C\u5806\u7684\u88C5\u5907\u724C\u3002`,
  sbzhejian: "\u8C2A\u5978",
  sbzhejian_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u5F03\u7F6E\u6240\u6709\u57FA\u672C\u724C\u5E76\u9009\u62E9\u4E00\u540D\u89D2\u8272\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u6BCF\u56DE\u5408\u9996\u6B21\u6709\u89D2\u8272\u8FDE\u7EED\u4F7F\u7528\u724C\u6307\u5B9A\u5176\u4E3A\u76EE\u6807\u540E\uFF0C\u4F7F\u7528\u8005\u9700\u9009\u62E9\u4E00\u9879\uFF1A1.\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B2.\u4EE41\u53F7\u4F4D\u6478\u4E24\u5F20\u724C\u3002\u76F4\u5230\u5176\u56E0\u6B64\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u3002",
  sp_yangwan: "\u8C0B\u6768\u5A49",
  spmingxuan: "\u7791\u7729",
  spmingxuan_info: "\u9501\u5B9A\u6280\u3002\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u987B\u9009\u62E9\u81F3\u591AX\u5F20\u82B1\u8272\u5404\u4E0D\u76F8\u540C\u7684\u624B\u724C\uFF08X\u4E3A\u672A\u88AB\u6B64\u6280\u80FD\u8BB0\u5F55\u7684\u5176\u4ED6\u89D2\u8272\u6570\uFF09\uFF0C\u5C06\u8FD9\u4E9B\u724C\u968F\u673A\u4EA4\u7ED9\u8FD9\u4E9B\u89D2\u8272\u4E2D\u7684\u7B49\u91CF\u89D2\u8272\u3002\u7136\u540E\u8FD9\u4E9B\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u4E00\u9879\uFF1A1.\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u7136\u540E\u4F60\u8BB0\u5F55\u5176\uFF1B2.\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u6478\u4E00\u5F20\u724C\u3002\u82E5\u8FD9\u4E9B\u89D2\u8272\u5747\u9009\u62E9\u4E86\u540C\u4E00\u9879\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u672A\u88AB\u8BB0\u5F55\u7684\u89D2\u8272\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
  spxianchou: "\u9677\u4EC7",
  spxianchou_info: "\u5F53\u4F60\u53D7\u5230\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u4E0D\u4E3A\u4F24\u5BB3\u6765\u6E90\u7684\u5176\u4ED6\u89D2\u8272\u3002\u8BE5\u89D2\u8272\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u89C6\u4E3A\u5BF9\u4F24\u5BB3\u6765\u6E90\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\uFF09\u3002\u82E5\u5176\u56E0\u6B64\u3010\u6740\u3011\u9020\u6210\u4E86\u4F24\u5BB3\uFF0C\u5176\u6478\u4E00\u5F20\u724C\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  new_spxianchou: "\u9677\u4EC7",
  new_spxianchou_info: "\u5F53\u4F60\u53D7\u5230\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u4E0D\u4E3A\u4F24\u5BB3\u6765\u6E90\u7684\u5176\u4ED6\u89D2\u8272\u3002\u8BE5\u89D2\u8272\u53EF\u4EE5\u89C6\u4E3A\u5BF9\u4F24\u5BB3\u6765\u6E90\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\uFF09\u3002\u82E5\u5176\u56E0\u6B64\u3010\u6740\u3011\u9020\u6210\u4E86\u4F24\u5BB3\uFF0C\u5219\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u5176\u6478\u4E00\u5F20\u724C\u3002",
  liucheng: "\u8C0B\u5218\u8D6A",
  splveying: "\u63A0\u5F71",
  splveying_info: "\u2460\u51FA\u724C\u9636\u6BB5\u9650\u4E24\u6B21\uFF0C\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u83B7\u5F97\u4E00\u4E2A\u201C\u690E\u201D\u3002\u2461\u5F53\u4F60\u4F7F\u7528\u7684\u3010\u6740\u3011\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u82E5\u4F60\u7684\u201C\u690E\u201D\u6570\u5927\u4E8E1\uFF0C\u5219\u4F60\u5F03\u7F6E\u4E24\u4E2A\u201C\u690E\u201D\u5E76\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u8FC7\u6CB3\u62C6\u6865\u3011\u3002",
  spyingwu: "\u83BA\u821E",
  spyingwu_info: "\u82E5\u4F60\u62E5\u6709\u3016\u63A0\u5F71\u3017\uFF0C\u5219\uFF1A\u2460\u51FA\u724C\u9636\u6BB5\u9650\u4E24\u6B21\uFF0C\u5F53\u4F60\u4F7F\u7528\u975E\u4F24\u5BB3\u7C7B\u666E\u901A\u9526\u56CA\u724C\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u4F60\u83B7\u5F97\u4E00\u4E2A\u201C\u690E\u201D\u3002\u2461\u5F53\u4F60\u4F7F\u7528\u7684\u975E\u4F24\u5BB3\u7C7B\u666E\u901A\u9526\u56CA\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u82E5\u4F60\u7684\u201C\u690E\u201D\u6570\u5927\u4E8E1\uFF0C\u5219\u4F60\u5F03\u7F6E\u4E24\u4E2A\u201C\u690E\u201D\u5E76\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
  sb_huangzhong: "\u8C0B\u9EC4\u5FE0",
  sbliegong: "\u70C8\u5F13",
  sbliegong_info: "\u2460\u82E5\u4F60\u7684\u88C5\u5907\u533A\u5185\u6CA1\u6709\u6B66\u5668\u724C\uFF0C\u5219\u4F60\u624B\u724C\u533A\u5185\u6240\u6709\u3010\u6740\u3011\u7684\u5C5E\u6027\u89C6\u4E3A\u65E0\u5C5E\u6027\u3002\u2461\u5F53\u4F60\u4F7F\u7528\u724C\u65F6\uFF0C\u6216\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u8BB0\u5F55\u6B64\u724C\u7684\u82B1\u8272\u3002\u2462\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u82E5\u4F60\u3016\u70C8\u5F13\u2461\u3017\u7684\u8BB0\u5F55\u4E0D\u4E3A\u7A7A\uFF0C\u5219\u4F60\u53EF\u4EAE\u51FA\u724C\u5806\u9876\u7684X\u5F20\u724C\uFF08X\u4E3A\u4F60\u3016\u70C8\u5F13\u2461\u3017\u8BB0\u5F55\u8FC7\u7684\u82B1\u8272\u6570-1\uFF09\uFF0C\u4EE4\u6B64\u3010\u6740\u3011\u7684\u4F24\u5BB3\u503C\u57FA\u6570+Y\uFF08Y\u4E3A\u4EAE\u51FA\u724C\u4E2D\u88AB\u3016\u70C8\u5F13\u2461\u3017\u8BB0\u5F55\u8FC7\u82B1\u8272\u7684\u724C\u7684\u6570\u91CF\uFF09\uFF0C\u4E14\u76EE\u6807\u89D2\u8272\u4E0D\u80FD\u4F7F\u7528\u3016\u70C8\u5F13\u2461\u3017\u8BB0\u5F55\u8FC7\u82B1\u8272\u7684\u724C\u54CD\u5E94\u6B64\u3010\u6740\u3011\u3002\u6B64\u3010\u6740\u3011\u4F7F\u7528\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u6E05\u9664\u3016\u70C8\u5F13\u2461\u3017\u7684\u8BB0\u5F55\u3002",
  sb_huaxiong: "\u8C0B\u534E\u96C4",
  sbyangwei: "\u626C\u5A01",
  sbyangwei_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E24\u5F20\u724C\uFF0C\u4EE4\u6B64\u6280\u80FD\u4E8E\u4F60\u7684\u4E0B\u4E0B\u4E2A\u7ED3\u675F\u9636\u6BB5\u524D\u5931\u6548\uFF0C\u4E14\u4F60\u83B7\u5F97\u5982\u4E0B\u6548\u679C\u76F4\u5230\u56DE\u5408\u7ED3\u675F\uFF1A\u4F7F\u7528\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u9650\u5236\uFF0C\u6B21\u6570\u4E0A\u9650+1\u4E14\u65E0\u89C6\u9632\u5177\u3002",
  sb_yujin: "\u8C0B\u4E8E\u7981",
  sbxiayuan: "\u72ED\u63F4",
  sbxiayuan_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\u3002\u5176\u4ED6\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u82E5\u5176\u56E0\u6B64\u4F24\u5BB3\u89E6\u53D1\u8FC7\u62A4\u7532\u6548\u679C\u4E14\u5176\u6CA1\u6709\u62A4\u7532\uFF0C\u5219\u4F60\u53EF\u5F03\u7F6E\u4E24\u5F20\u624B\u724C\uFF0C\u4EE4\u5176\u83B7\u5F97X\u70B9\u62A4\u7532\uFF08X\u4E3A\u5176\u56E0\u6B64\u4F24\u5BB3\u89E6\u53D1\u62A4\u7532\u6548\u679C\u800C\u5931\u53BB\u7684\u62A4\u7532\u6570\u91CF\uFF09\u3002",
  sbjieyue: "\u8282\u94BA",
  sbjieyue_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F971\u70B9\u62A4\u7532\u3002\u7136\u540E\u5176\u53EF\u4EE5\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\u3002",
  sb_lvmeng: "\u8C0B\u5415\u8499",
  sbkeji: "\u514B\u5DF1",
  sbkeji_info: "\u2460\u51FA\u724C\u9636\u6BB5\u5404\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1.\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u83B7\u5F971\u70B9\u62A4\u7532\uFF1B2.\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u83B7\u5F972\u70B9\u62A4\u7532\u3002\u2461\u4F60\u7684\u624B\u724C\u4E0A\u9650+X\uFF08X\u4E3A\u4F60\u7684\u62A4\u7532\u6570\uFF09\u3002\u2462\u82E5\u4F60\u4E0D\u4E3A\u6B63\u5728\u7ED3\u7B97\u6FD2\u6B7B\u6D41\u7A0B\u7684\u89D2\u8272\uFF0C\u4F60\u4E0D\u80FD\u4F7F\u7528\u3010\u6843\u3011\u3002",
  sbdujiang: "\u6E21\u6C5F",
  sbdujiang_info: `\u89C9\u9192\u6280\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u62A4\u7532\u6570\u4E0D\u5C11\u4E8E3\uFF0C\u4F60\u83B7\u5F97${get.poptip("sbduojing")}\uFF0C\u4FEE\u6539\u3016\u514B\u5DF1\u2460\u3017\u4E3A\u201C\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u201D\u3002`,
  sbduojing: "\u593A\u8346",
  sbduojing_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB1\u70B9\u62A4\u7532\u3002\u7136\u540E\u4EE4\u6B64\u3010\u6740\u3011\u65E0\u89C6\u9632\u5177\uFF0C\u4F60\u83B7\u5F97\u76EE\u6807\u89D2\u8272\u4E00\u5F20\u624B\u724C\uFF0C\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\u3002",
  sb_sunshangxiang: "\u8C0B\u5B59\u5C1A\u9999",
  sbjieyin: "\u7ED3\u59FB",
  sbjieyin_info: `\u4F7F\u547D\u6280\u3002\u2460\u4F60\u7684\u767B\u573A\u52BF\u529B\u4E3A\u8700\u3002\u2461\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u9009\u62E9\u5E76\u8BB0\u5F55\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u79F0\u4E3A\u201C\u7ED3\u59FB\u201D\u89D2\u8272\u3002\u2462\u201C\u7ED3\u59FB\u201D\u89D2\u8272\u6B7B\u4EA1\u540E\uFF0C\u4F60\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650\uFF1B\u201C\u7ED3\u59FB\u201D\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u9879\uFF1A1.\u4EE4\u5176\u83B7\u5F971\u70B9\u62A4\u7532\uFF1B2.\u4F60\u83B7\u5F97\u5176\u81F3\u591AX\u5F20\u724C\uFF08X\u4E3A\u6E38\u620F\u8F6E\u6570\u4E14\u81F3\u591A\u4E3A3\uFF09\uFF0C\u7136\u540E\u5C06\u52BF\u529B\u53D8\u66F4\u4E3A\u5434\u3002\u2463\u6210\u529F\uFF1A\u82E5\u201C\u7ED3\u59FB\u201D\u89D2\u8272\u62A4\u7532\u503C\u4E3A5\uFF0C\u4F60\u6BCF\u8F6E\u9996\u6B21\u53D1\u52A8${get.poptip("sbxiaoji")}\u540E\u83B7\u5F971\u70B9\u62A4\u7532\u3002\u2464\u6210\u529F\uFF1A\u82E5\u201C\u7ED3\u59FB\u201D\u89D2\u8272\u88C5\u5907\u533A\u724C\u6570\u4E3A4\uFF0C\u4F60\u53D1\u52A8${get.poptip("sbxiaoji")}\u540E\uFF0C\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\u3002\u2465\u5931\u8D25\uFF1A\u82E5\u201C\u7ED3\u59FB\u201D\u89D2\u8272\u6B7B\u4EA1\u6216\u4F60\u7684\u52BF\u529B\u4E3A\u5434\uFF0C\u4F60\u6E05\u9664\u201C\u7ED3\u59FB\u201D\u8BB0\u5F55\uFF0C\u91CD\u94F8\u6240\u6709\u7EA2\u6843\u624B\u724C\uFF0C\u7136\u540E\u6478\u4E24\u5F20\u724C\u3002`,
  sbliangzhu: "\u826F\u52A9",
  sbliangzhu_info: "\u8700\u52BF\u529B\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u2460\u4F60\u6216\u201C\u7ED3\u59FB\u201D\u89D2\u8272\u56DE\u590D\u4F53\u529B\u540E\uFF0C\u5BF9\u65B9\u6478\u4E00\u5F20\u724C\u3002\u2461\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u5DF2\u53D7\u4F24\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u5426\u5219\u4F60\u89C2\u770B\u4E09\u5F20\u88C5\u5907\u724C\uFF0C\u7136\u540E\u9009\u62E9\u4EA4\u7ED9\u4E00\u540D\u201C\u7ED3\u59FB\u201D\u89D2\u8272\uFF08\u82E5\u5176\u5BF9\u5E94\u88C5\u5907\u680F\u4E3A\u7A7A\u7F6E\u5219\u5176\u4F7F\u7528\u4E4B\uFF09\u3002",
  sbxiaoji: "\u67AD\u59EC",
  sbxiaoji_info: "\u2460\u4F60\u5931\u53BB\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u724C\u540E\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u3002\u2461\u82E5\u4F60\uFF1A\u6709\u5931\u8D25\u7684\u4F7F\u547D\u6280\uFF0C\u4F60\u56E0\u3016\u67AD\u59EC\u2460\u3017\u6267\u884C\u6478\u724C\u540E\u53EF\u4EE5\u5F03\u7F6E\u573A\u4E0A\u4E00\u5F20\u724C\uFF1B\u6709\u6210\u529F\u7684\u4F7F\u547D\u6280\uFF0C\u4F60\u53EF\u4EE5\u4E8E\u201C\u7ED3\u59FB\u201D\u89D2\u8272\u5931\u53BB\u88C5\u5907\u540E\u53D1\u52A8\u3016\u67AD\u59EC\u2460\u3017\u3002",
  sb_sunquan: "\u8C0B\u5B59\u6743",
  sbzhiheng: "\u5236\u8861",
  sbzhiheng_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\u5E76\u6478\u7B49\u91CF+X\u5F20\u724C\uFF08X\u4E3A\u4F60\u56E0\u6B64\u5F03\u7F6E\u724C\u540E\u724C\u6570\u76F8\u7B49\u7684\u533A\u57DF\u6570\u4E14\u4E0D\u53EF\u4E3A1\uFF09\u3002",
  sbtongye: "\u7EDF\u4E1A",
  sbtongye_info: "\u9501\u5B9A\u6280\uFF0C\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u6BCF\u4E2A\u533A\u57DF\u5747\u6709\u4E0E\u4F60\u6B64\u533A\u57DF\u724C\u6570\u76F8\u540C\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u4E2D\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u672A\u4EE5\u6B64\u6CD5\u83B7\u5F97\u8FC7\u7684\u724C\u540D\u7684\u724C\u3002",
  sbjiuyuan: "\u6551\u63F4",
  sbjiuyuan_info: "\u4E3B\u516C\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u2460\u5176\u4ED6\u5434\u52BF\u529B\u89D2\u8272\u4F7F\u7528\u3010\u6843\u3011\u65F6\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002\u2461\u5176\u4ED6\u5434\u52BF\u529B\u89D2\u8272\u5BF9\u4F60\u4F7F\u7528\u7684\u3010\u6843\u3011\u7684\u56DE\u590D\u91CF+1\u3002",
  sb_huanggai: "\u8C0B\u9EC4\u76D6",
  sbkurou: "\u82E6\u8089",
  sbkurou_info: "\u2460\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C\uFF0C\u82E5\u6B64\u724C\u4E3A\u3010\u6843\u3011\u6216\u3010\u9152\u3011\uFF0C\u4F60\u5931\u53BB2\u70B9\u4F53\u529B\uFF0C\u5426\u5219\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002\u2461\u5F53\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u540E\uFF0C\u4F60\u83B7\u5F972\u70B9\u62A4\u7532\u3002",
  sbzhaxiang: "\u8BC8\u964D",
  sbzhaxiang_info: "\u9501\u5B9A\u6280\u3002\u2460\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u591A\u6478X\u5F20\u724C\u3002\u2461\u4F60\u4E8E\u56DE\u5408\u5185\u4F7F\u7528\u7684\u524DX\u5F20\u724C\u65E0\u8DDD\u79BB\u4E0E\u6B21\u6570\u9650\u5236\u4E14\u4E0D\u80FD\u88AB\u54CD\u5E94\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF09\u3002",
  sb_zhouyu: "\u8C0B\u5468\u745C",
  sbyingzi: "\u82F1\u59FF",
  sbyingzi_info: "\u9501\u5B9A\u6280\u3002\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u591A\u6478X\u5F20\u724C\uFF0C\u4E14\u4EE4\u4F60\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+X\uFF08X\u4E3A\u4EE5\u4E0B\u6761\u4EF6\u4E2D\u4F60\u6EE1\u8DB3\u7684\u9879\u6570\uFF1A\u624B\u724C\u6570\u4E0D\u5C0F\u4E8E2\u3001\u4F53\u529B\u503C\u4E0D\u5C0F\u4E8E2\u3001\u88C5\u5907\u533A\u91CC\u7684\u724C\u6570\u4E0D\u5C0F\u4E8E1\uFF09\u3002",
  sbfanjian: "\u53CD\u95F4",
  sbfanjian_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u58F0\u660E\u4E00\u4E2A\u82B1\u8272\u5E76\u9009\u62E9\u4E00\u5F20\u624B\u724C\u548C\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF08\u6BCF\u79CD\u82B1\u8272\u7684\u724C\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF09\u3002\u5176\u987B\u9009\u62E9\u4E00\u9879\uFF1A1.\u731C\u6D4B\u6B64\u724C\u82B1\u8272\u4E0E\u4F60\u6240\u58F0\u660E\u82B1\u8272\u662F\u5426\u76F8\u540C\uFF1B2.\u7FFB\u9762\u3002\u7136\u540E\u5176\u6B63\u9762\u5411\u4E0A\u83B7\u5F97\u6B64\u724C\u3002\u82E5\u5176\u9009\u62E9\u731C\u6D4B\u4E14\u731C\u6D4B\u9519\u8BEF\uFF0C\u5176\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u5426\u5219\u5176\u4EE4\u4F60\u3016\u53CD\u95F4\u3017\u4E8E\u672C\u56DE\u5408\u5931\u6548\u3002",
  sb_caoren: "\u8C0B\u66F9\u4EC1",
  sbjushou: "\u636E\u5B88",
  sbjushou_info: "\u2460\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u6B63\u9762\u671D\u4E0A\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u81F3\u591A\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u7FFB\u9762\u5E76\u83B7\u5F97\u7B49\u91CF\u62A4\u7532\u3002\u2461\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u80CC\u9762\u671D\u4E0A\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1.\u7FFB\u9762\uFF1B2.\u83B7\u5F971\u70B9\u62A4\u7532\u3002\u2462\u5F53\u4F60\u7FFB\u9762\u540E\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u6B63\u9762\u671D\u4E0A\uFF0C\u4F60\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u7684\u62A4\u7532\u6570\uFF09\u3002",
  sbjiewei: "\u89E3\u56F4",
  sbjiewei_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5931\u53BB1\u70B9\u62A4\u7532\u5E76\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u4F60\u89C2\u770B\u5176\u624B\u724C\u5E76\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u3002",
  sb_xiahoushi: "\u8C0B\u590F\u4FAF\u6C0F",
  sbqiaoshi: "\u6A35\u62FE",
  sbqiaoshi_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u53D7\u5230\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3\u540E\uFF0C\u5176\u53EF\u4EE5\u4EE4\u4F60\u56DE\u590D\u7B49\u540C\u4E8E\u6B64\u6B21\u4F24\u5BB3\u503C\u7684\u4F53\u529B\uFF0C\u7136\u540E\u5176\u6478\u4E24\u5F20\u724C\u3002",
  sbyanyu: "\u71D5\u8BED",
  sbyanyu_info: "\u2460\u51FA\u724C\u9636\u6BB5\u9650\u4E24\u6B21\u3002\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C\u3002\u2461\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u64783X\u5F20\u724C\uFF08X\u4E3A\u4F60\u4E8E\u6B64\u9636\u6BB5\u53D1\u52A8\u3016\u71D5\u8BED\u2460\u3017\u7684\u6B21\u6570\uFF09\u3002",
  sb_zhangjiao: "\u8C0B\u5F20\u89D2",
  sbleiji: "\u96F7\u51FB",
  sbleiji_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5E76\u5F034\u679A\u201C\u9053\u5175\u201D\uFF0C\u5BF9\u5176\u9020\u62101\u70B9\u96F7\u7535\u4F24\u5BB3\u3002",
  sbguidao: "\u9B3C\u9053",
  sbguidao_info: "\u2460\u6E38\u620F\u5F00\u59CB\u65F6/\u4E00\u540D\u89D2\u8272\u53D7\u5230\u5C5E\u6027\u4F24\u5BB3\u540E\uFF0C\u4F60\u83B7\u5F976/2\u679A\u201C\u9053\u5175\u201D\uFF08\u6807\u8BB0\u4E0A\u9650\u4E3A8\uFF09\u3002\u2461\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F032\u679A\u201C\u9053\u5175\u201D\u5E76\u9632\u6B62\u6B64\u4F24\u5BB3\u3002\u7136\u540E\u82E5\u5F53\u524D\u56DE\u5408\u89D2\u8272\u4E0D\u4E3A\u4F60\uFF0C\u3016\u9B3C\u9053\u2460\u3017\u4E8E\u4F60\u4E0B\u56DE\u5408\u5F00\u59CB\u524D\u65E0\u6548\u3002",
  sbhuangtian: "\u9EC4\u5929",
  sbhuangtian_info: "\u4E3B\u516C\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u2460\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u82E5\u672C\u56DE\u5408\u4E3A\u4F60\u7684\u7B2C\u4E00\u4E2A\u56DE\u5408\u4E14\u6E38\u620F\u8F6E\u6570\u4E3A1\uFF0C\u4E14\u6E38\u620F\u5185\u6CA1\u6709\u3010\u592A\u5E73\u8981\u672F\u3011\uFF0C\u4F60\u88C5\u5907\u3010\u592A\u5E73\u8981\u672F\u3011\u3002\u2461\u5176\u4ED6\u7FA4\u52BF\u529B\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u62E5\u6709\u3016\u9B3C\u9053\u3017\uFF0C\u4F60\u83B7\u5F972\u679A\u201C\u9053\u5175\u201D\uFF08\u6BCF\u8F6E\u4F60\u81F3\u591A\u4EE5\u6B64\u6CD5\u83B7\u5F974\u679A\u201C\u9053\u5175\u201D\uFF09\u3002",
  sb_caocao: "\u8C0B\u66F9\u64CD",
  sbjianxiong: "\u5978\u96C4",
  sbjianxiong_info: "\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u83B7\u5F97\u81F3\u591A2\u679A\u201C\u6CBB\u4E16\u201D\u6807\u8BB0\u3002\u2461\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u83B7\u5F97\u4F24\u5BB3\u724C\uFF0C\u64783-X\u5F20\u724C\uFF08X\u4E3A\u201C\u6CBB\u4E16\u201D\u6570\uFF09\uFF0C\u7136\u540E\u4F60\u53EF\u5F031\u679A\u201C\u6CBB\u4E16\u201D\u3002",
  sbqingzheng: "\u6E05\u6B63",
  sbqingzheng_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E3-X\u79CD\u82B1\u8272\u7684\u6240\u6709\u624B\u724C\uFF08X\u4E3A\u201C\u6CBB\u4E16\u201D\u6570\uFF09\uFF0C\u5E76\u89C2\u770B\u4E00\u540D\u6709\u624B\u724C\u7684\u5176\u4ED6\u89D2\u8272\u7684\u624B\u724C\uFF0C\u4F60\u5F03\u7F6E\u5176\u4E2D\u4E00\u79CD\u82B1\u8272\u7684\u6240\u6709\u724C\u3002\u82E5\u5176\u88AB\u5F03\u7F6E\u7684\u724C\u6570\u5C0F\u4E8E\u4F60\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u6570\uFF0C\u4F60\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002\u7136\u540E\u82E5X\u5C0F\u4E8E2\u4E14\u4F60\u62E5\u6709\u6280\u80FD\u3016\u5978\u96C4\u3017\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F971\u679A\u201C\u6CBB\u4E16\u201D\u3002",
  sbhujia: "\u62A4\u9A7E",
  sbhujia_info: "\u4E3B\u516C\u6280\uFF0C\u6BCF\u8F6E\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u6B64\u4F24\u5BB3\u8F6C\u79FB\u7ED9\u4E00\u540D\u5176\u4ED6\u9B4F\u52BF\u529B\u89D2\u8272\u3002",
  sb_zhenji: "\u8C0B\u7504\u5B93",
  sbluoshen: "\u6D1B\u795E",
  sbluoshen_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u89D2\u8272\u3002\u4ECE\u5176\u5F00\u59CB\u6309\u9006\u65F6\u9488\u65B9\u5411\u7684X\u540D\u5176\u4ED6\u89D2\u8272\u4F9D\u6B21\u6267\u884C\uFF08X\u4E3A\u89D2\u8272\u6570\u7684\u4E00\u534A\uFF0C\u5411\u4E0A\u53D6\u6574\uFF09\uFF1A\u5C55\u793A\u4E00\u5F20\u624B\u724C\uFF0C\u82E5\u6B64\u724C\u4E3A\u9ED1\u8272\uFF0C\u4F60\u83B7\u5F97\u4E4B\u4E14\u6B64\u724C\u4E0D\u8BA1\u5165\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650\uFF1B\u82E5\u6B64\u724C\u4E3A\u7EA2\u8272\uFF0C\u5176\u5F03\u7F6E\u4E4B\u3002",
  sb_ganning: "\u8C0B\u7518\u5B81",
  sbqixi: "\u5947\u88AD",
  sbqixi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u82E5\u4F60\u6709\u624B\u724C\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u731C\u6D4B\u4F60\u624B\u724C\u4E2D\u6700\u591A\u7684\u82B1\u8272\u3002\u82E5\u5176\u731C\u5BF9\uFF0C\u4F60\u5C55\u793A\u6240\u6709\u624B\u724C\uFF1B\u82E5\u5176\u731C\u9519\uFF0C\u4F60\u53EF\u4EE4\u5176\u4ECE\u5176\u672A\u9009\u62E9\u8FC7\u7684\u82B1\u8272\u4E2D\u518D\u6B21\u731C\u6D4B\uFF0C\u91CD\u590D\u6B64\u6D41\u7A0B\u3002\u7136\u540E\u4F60\u5F03\u7F6E\u5176\u533A\u57DF\u5185\u7684X\u5F20\u724C\uFF08X\u4E3A\u5176\u4E8E\u672C\u6B21\u3016\u5947\u88AD\u3017\u4E2D\u731C\u9519\u7684\u6B21\u6570\uFF09\u3002",
  sbfenwei: "\u594B\u5A01",
  sbfenwei_info: "\u9650\u5B9A\u6280\u3002\u2460\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u81F3\u591A\u4E09\u5F20\u724C\u5206\u522B\u7F6E\u4E8E\u7B49\u91CF\u540D\u89D2\u8272\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u5A01\u201D\uFF0C\u7136\u540E\u4F60\u6478\u7B49\u91CF\u724C\u3002\u2461\u5F53\u4E00\u540D\u89D2\u8272\u6210\u4E3A\u9526\u56CA\u724C\u7684\u76EE\u6807\u65F6\uFF0C\u82E5\u5176\u6709\u201C\u5A01\u201D\uFF0C\u4F60\u987B\u9009\u62E9\uFF1A1.\u4EE4\u5176\u83B7\u5F97\u5176\u201C\u5A01\u201D\uFF1B2.\u4EE4\u5176\u79FB\u53BB\u201C\u5A01\u201D\uFF0C\u5E76\u53D6\u6D88\u6B64\u76EE\u6807\u3002",
  sb_machao: "\u8C0B\u9A6C\u8D85",
  sbtieji: "\u94C1\u9A91",
  sbtieji_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u76EE\u6807\u89D2\u8272\u4E0D\u80FD\u54CD\u5E94\u6B64\u3010\u6740\u3011\uFF0C\u4E14\u5176\u6240\u6709\u975E\u9501\u5B9A\u6280\u5931\u6548\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002\u7136\u540E\u4F60\u4E0E\u5176\u8FDB\u884C\u8C0B\u5F08\u3002\u82E5\u4F60\u8D62\uFF0C\u4E14\u4F60\u9009\u62E9\u7684\u9009\u9879\u4E3A\uFF1A\u201C\u76F4\u53D6\u654C\u8425\u201D\uFF0C\u5219\u4F60\u83B7\u5F97\u5176\u4E00\u5F20\u724C\uFF1B\u201C\u6270\u9635\u75B2\u654C\u201D\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u3002",
  sb_xuhuang: "\u8C0B\u5F90\u6643",
  sbduanliang: "\u65AD\u7CAE",
  sbduanliang_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C\u8C0B\u5F08\u3002\u82E5\u4F60\u8D62\uFF0C\u4E14\u4F60\u9009\u62E9\u7684\u9009\u9879\u4E3A\uFF1A\u201C\u56F4\u57CE\u65AD\u7CAE\u201D\uFF0C\u82E5\u5176\u5224\u5B9A\u533A\u6CA1\u6709\u3010\u5175\u7CAE\u5BF8\u65AD\u3011\uFF0C\u4F60\u5C06\u724C\u5806\u9876\u724C\u5F53\u3010\u5175\u7CAE\u5BF8\u65AD\u3011\u5BF9\u5176\u4F7F\u7528\uFF0C\u5426\u5219\u4F60\u83B7\u5F97\u5176\u4E00\u5F20\u724C\uFF1B\u201C\u64C2\u9F13\u8FDB\u519B\u201D\uFF0C\u4F60\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011\u3002",
  sbshipo: "\u52BF\u8FEB",
  sbshipo_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u4F53\u529B\u5C11\u4E8E\u4F60\u7684\u89D2\u8272\u6216\u6240\u6709\u5224\u5B9A\u533A\u6709\u3010\u5175\u7CAE\u5BF8\u65AD\u3011\u7684\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1.\u4EA4\u7ED9\u4F60\u4E00\u5F20\u624B\u724C\uFF1B2.\u53D7\u52301\u70B9\u4F24\u5BB3\u3002\u6240\u6709\u76EE\u6807\u89D2\u8272\u9009\u62E9\u5B8C\u6210\u540E\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4EFB\u610F\u5F20\u4F60\u4EE5\u6B64\u6CD5\u5F97\u5230\u7684\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002",
  sb_zhangfei: "\u8C0B\u5F20\u98DE",
  sbpaoxiao: "\u5486\u54EE",
  sbpaoxiao_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u4F7F\u7528\u3010\u6740\u3011\u65E0\u6B21\u6570\u9650\u5236\u3002\u2461\u82E5\u4F60\u7684\u88C5\u5907\u533A\u5185\u6709\u6B66\u5668\u724C\uFF0C\u5219\u4F60\u4F7F\u7528\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u9650\u5236\u3002\u2462\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u7B2C\u4E8C\u5F20\u53CA\u4EE5\u540E\u3010\u6740\u3011\u65F6\uFF0C\u4F60\u83B7\u5F97\u5982\u4E0B\u6548\u679C\uFF1A{\u6B64\u3010\u6740\u3011\u4E0D\u53EF\u88AB\u54CD\u5E94\u4E14\u4F24\u5BB3\u503C\u57FA\u6570+1\uFF1B\u6B64\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u76EE\u6807\u89D2\u8272\u7684\u975E\u9501\u5B9A\u6280\u4E8E\u672C\u56DE\u5408\u5185\u5931\u6548\uFF1B\u6B64\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u82E5\u76EE\u6807\u89D2\u8272\u5B58\u6D3B\uFF0C\u5219\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u968F\u673A\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u3002}",
  sbxieji: "\u534F\u51FB",
  sbxieji_info: `\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u548C\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C${get.poptip("rule_xieli")}\u3002\u5176\u7684\u4E0B\u4E2A\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u4E0E\u5176\u534F\u529B\u6210\u529F\uFF0C\u5219\u4F60\u53EF\u4EE5\u9009\u62E9\u81F3\u591A\u4E09\u540D\u5176\u4ED6\u89D2\u8272\u3002\u4F60\u5BF9\u8FD9\u4E9B\u89D2\u8272\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u4E14\u5F53\u6B64\u3010\u6740\u3011\u56E0\u6267\u884C\u724C\u9762\u6548\u679C\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F24\u5BB3\u503C\uFF09\u3002`,
  sb_zhaoyun: "\u8C0B\u8D75\u4E91",
  sblongdan: "\u9F99\u80C6",
  sblongdan_info: "\u84C4\u529B\u6280\uFF081/3\uFF09\u3002\u2460\u4F60\u53EF\u4EE5\u6D88\u80171\u70B9\u84C4\u529B\u503C\uFF0C\u5C06\u3010\u6740\u3011\u5F53\u505A\u3010\u95EA\u3011\u6216\u5C06\u3010\u95EA\u3011\u5F53\u505A\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA\uFF0C\u7136\u540E\u4F60\u6478\u4E00\u5F20\u724C\u3002\u2461\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u83B7\u5F971\u70B9\u84C4\u529B\u503C\u3002",
  sbjizhu: "\u79EF\u8457",
  sbjizhu_info: `\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u548C\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C${get.poptip("rule_xieli")}\u3002\u5176\u7684\u4E0B\u4E2A\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u4E0E\u5176\u534F\u529B\u6210\u529F\uFF0C\u5219\u4F60\u4FEE\u6539${get.poptip("sblongdan")}\u4E3A${get.poptip("sblongdan_shabi")}\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F\u540E\u3002`,
  sblongdan_shabi: "\u9F99\u80C6\xB7\u6539",
  sblongdan_shabi_info: "\u84C4\u529B\u6280\uFF081/3\uFF09\u3002\u2460\u4F60\u53EF\u4EE5\u6D88\u80171\u70B9\u84C4\u529B\u503C\uFF0C\u5C06\u4E00\u5F20\u57FA\u672C\u724C\u5F53\u505A\u4EFB\u610F\u57FA\u672C\u724C\u4F7F\u7528\u6216\u6253\u51FA\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C\u3002\u2461\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u83B7\u5F971\u70B9\u84C4\u529B\u503C\u3002",
  sb_liubei: "\u8C0B\u5218\u5907",
  sbrende: "\u4EC1\u5FB7",
  sbrende_info: "\u84C4\u529B\u6280\uFF080/8\uFF09\u3002\u2460\u51FA\u724C\u9636\u6BB5\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4EFB\u610F\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u4F60\u83B7\u5F97\u7B49\u91CF\u84C4\u529B\u70B9\u3002\u2461\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u79FB\u53BB2\u70B9\u84C4\u529B\u70B9\uFF0C\u89C6\u4E3A\u4F7F\u7528\u6216\u6253\u51FA\u4E00\u5F20\u57FA\u672C\u724C\u3002\u2462\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F972\u70B9\u84C4\u529B\u70B9\u3002",
  sbzhangwu: "\u7AE0\u6B66",
  sbzhangwu_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u6216\u4E00\u540D\u56E0\u201C\u4EC1\u5FB7\u201D\u83B7\u5F97\u8FC7\u724C\u7684\u89D2\u8272\u6740\u6B7B\u89D2\u8272\u540E\uFF0C\u4F60\u6478\u4E09\u5F20\u724C\uFF1B\u4E00\u540D\u56E0\u201C\u4EC1\u5FB7\u201D\u83B7\u5F97\u8FC7\u724C\u7684\u89D2\u8272\u6B7B\u4EA1\u540E\uFF0C\u4F60\u7684\u84C4\u529B\u6280\u4E0A\u9650\u51CF\u534A\uFF08\u5411\u4E0A\u53D6\u6574\uFF09\u4E14\u51FA\u3010\u6740\u3011\u6B21\u6570\u4E0E\u653B\u51FB\u8303\u56F4+1\uFF0C\u7136\u540E\u4F60\u9009\u62E9\u4E00\u79CD\u989C\u8272\uFF0C\u672C\u5C40\u6E38\u620F\u4F60\u6B64\u989C\u8272\u7684\u624B\u724C\u53EA\u80FD\u5F53\u3010\u6740\u3011\uFF08\u9ED1\u8272\u4E3A\u96F7\u3010\u6740\u3011\uFF0C\u7EA2\u8272\u4E3A\u706B\u3010\u6740\u3011\uFF09\u4F7F\u7528\u6216\u6253\u51FA\u3002",
  sbjijiang: "\u6FC0\u5C06",
  sbjijiang_info: "\u4E3B\u516C\u6280\u3002\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u4F53\u529B\u503C\u4E0D\u5C0F\u4E8E\u4F60\u7684\u5176\u4ED6\u8700\u52BF\u529B\u89D2\u8272A\u548C\u4E00\u540D\u5728A\u653B\u51FB\u8303\u56F4\u5185\u7684\u89D2\u8272B\u3002A\u9009\u62E9\u4E00\u9879\uFF1A1.\u89C6\u4E3A\u5BF9B\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1B2.\u4E0B\u4E00\u4E2A\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u524D\uFF0C\u8DF3\u8FC7\u6B64\u9636\u6BB5\u3002",
  sb_jiangwei: "\u8C0B\u59DC\u7EF4",
  sbtiaoxin: "\u6311\u8845",
  sbtiaoxin_info: `\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\u5E76\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6267\u884C\uFF1A1.\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u4F5C\u3010\u51B3\u6597\u3011\u5BF9\u4F60\u4F7F\u7528\uFF0C\u5426\u5219\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u724C\uFF1B2.\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u5426\u5219\u4F60\u5F03\u7F6E\u5176\u4E00\u5F20\u724C\u3002${get.poptip("rule_beishui")}\uFF1A\u672C\u56DE\u5408\u4F60\u4E0E\u5176\u53D7\u5230\u7684\u4F24\u5BB3+1\u3002`,
  sbzhiji: "\u5FD7\u7EE7",
  sbzhiji_info: `\u89C9\u9192\u6280\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u4E0D\u5927\u4E8E\u4F53\u529B\u503C\uFF0C\u4F60\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u6478\u4E24\u5F20\u724C\uFF0C\u83B7\u5F97${get.poptip("sbbeifa")}\u3002`,
  sbbeifa: "\u5317\u4F10",
  sbbeifa_info: "\u84C4\u529B\u6280\uFF083/9\uFF09\u3002\u2460\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u6D88\u8017\u4EFB\u610F\u70B9\u84C4\u529B\u503C\uFF0C\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A\u7B49\u5B57\u6570\u4E14\u672A\u88AB\u8BB0\u5F55\u7684\u4EC5\u80FD\u5BF9\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u7684\u724C\u4F7F\u7528\u6216\u6253\u51FA\uFF0C\u7136\u540E\u8BB0\u5F55\u4E4B\u3002\u2461\u4F60\u4E8E\u56DE\u5408\u5185\u53D7\u5230\u4F24\u5BB3\u6216\u3016\u5317\u4F10\u3017\u8BB0\u5F55\u724C\u540D\u6570\u8FBE\u5230X\u65F6\uFF0C\u6E05\u9664\u6240\u6709\u8BB0\u5F55\uFF0C\u7136\u540E\u82E5X\u5927\u4E8E1\uFF0C\u84C4\u529B\u503C\u4E0A\u9650-1\uFF08X\u4E3A\u6B64\u6280\u80FD\u63D0\u4F9B\u7684\u84C4\u529B\u503C\u4E0A\u9650\uFF09\u3002\u2462\u4F60\u7684\u56DE\u5408\u5185\uFF0C\u6709\u8F6C\u5316\u724C\u88AB\u4F7F\u7528\u6216\u6253\u51FA\u65F6\u6216\u6709\u724C\u88AB\u5F03\u7F6E\u65F6\uFF0C\u4F60\u83B7\u5F97\u5BF9\u5E94\u5B9E\u4F53\u724C\u6570\u70B9\u84C4\u529B\u503C\u3002",
  sb_fazheng: "\u8C0B\u6CD5\u6B63",
  sbxuanhuo: "\u7729\u60D1",
  sbxuanhuo_info: "\u2460\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u6CA1\u6709\u201C\u7729\u201D\u6807\u8BB0\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u4EE4\u5176\u83B7\u5F97\u201C\u7729\u201D\u6807\u8BB0\u3002\u2461\u5F53\u6709\u201C\u7729\u201D\u7684\u5176\u4ED6\u89D2\u8272\u4E8E\u6478\u724C\u9636\u6BB5\u5916\u5F97\u5230\u724C\u540E\uFF0C\u82E5\u4F60\u4EE5\u6B64\u6CD5\u4E8E\u5176\u672C\u6B21\u83B7\u5F97\u201C\u7729\u201D\u7684\u671F\u95F4\u5185\u5F97\u5230\u5176\u7684\u724C\u6570\u5C0F\u4E8E5\uFF0C\u4F60\u968F\u673A\u83B7\u5F97\u5176\u4E00\u5F20\u624B\u724C\u3002",
  sbenyuan: "\u6069\u6028",
  sbenyuan_info: "\u9501\u5B9A\u6280\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u573A\u4E0A\u5B58\u5728\u6709\u201C\u7729\u201D\u7684\u89D2\u8272\uFF0C\u4F60\u79FB\u53BB\u8BE5\u89D2\u8272\u7684\u201C\u7729\u201D\uFF0C\u4E14\u4F60\u4E8E\u5176\u672C\u6B21\u83B7\u5F97\u201C\u7729\u201D\u7684\u671F\u95F4\u5185\u5F97\u5230\u5176\u7684\u724C\u6570\uFF1A\u4E0D\u5C0F\u4E8E3\uFF0C\u4F60\u4EA4\u7ED9\u5176\u4E09\u5F20\u724C\uFF1B\u5C0F\u4E8E3\uFF0C\u5176\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  sb_chengong: "\u8C0B\u9648\u5BAB",
  sbmingce: "\u660E\u7B56",
  sbmingce_info: "\u2460\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u5176\u9009\u62E9\u4E00\u9879\uFF1A1.\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u4EE4\u4F60\u6478\u4E24\u5F20\u724C\u5E76\u83B7\u5F971\u679A\u201C\u7B56\u201D\uFF1B2.\u6478\u4E00\u5F20\u724C\u3002\u2461\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u79FB\u53BB\u6240\u6709\u201C\u7B56\u201D\u5E76\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7B49\u91CF\u4F24\u5BB3\u3002",
  sbzhichi: "\u667A\u8FDF",
  sbzhichi_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u9632\u6B62\u4F60\u672C\u56DE\u5408\u53D7\u5230\u7684\u4F24\u5BB3\u3002",
  sb_yuanshao: "\u8C0B\u8881\u7ECD",
  sbluanji: "\u4E71\u51FB",
  sbluanji_info: "\u2460\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E24\u5F20\u624B\u724C\u5F53\u3010\u4E07\u7BAD\u9F50\u53D1\u3011\u4F7F\u7528\u3002\u2461\u6BCF\u56DE\u5408\u9650\u4E09\u6B21\uFF0C\u5F53\u5176\u4ED6\u89D2\u8272\u56E0\u54CD\u5E94\u4F60\u4F7F\u7528\u7684\u3010\u4E07\u7BAD\u9F50\u53D1\u3011\u800C\u6253\u51FA\u3010\u95EA\u3011\u65F6\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  sbxueyi: "\u8840\u88D4",
  sbxueyi_info: "\u4E3B\u516C\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u2460\u4F60\u7684\u624B\u724C\u4E0A\u9650+2X\uFF08X\u4E3A\u573A\u4E0A\u5176\u4ED6\u7FA4\u52BF\u529B\u89D2\u8272\u6570\uFF09\u3002\u2461\u6BCF\u56DE\u5408\u9650\u4E24\u6B21\uFF0C\u5F53\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u5176\u4ED6\u7FA4\u52BF\u529B\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  sb_diaochan: "\u8C0B\u8C82\u8749",
  sblijian: "\u79BB\u95F4",
  sblijian_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u9009\u62E9\u81F3\u5C11\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u5E76\u5F03\u7F6EX\u5F20\u724C\uFF08X\u4E3A\u4F60\u9009\u62E9\u7684\u89D2\u8272\u6570-1\uFF09\u3002\u7136\u540E\u6BCF\u540D\u4F60\u9009\u62E9\u7684\u89D2\u8272\u4F9D\u6B21\u89C6\u4E3A\u5BF9\u8FD9\u4E9B\u89D2\u8272\u4E2D\u4E0E\u5176\u9006\u65F6\u9488\u5EA7\u6B21\u6700\u8FD1\u7684\u53E6\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011\u3002",
  sbbiyue: "\u95ED\u6708",
  sbbiyue_info: "\u9501\u5B9A\u6280\u3002\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u6478Y\u5F20\u724C\uFF08Y\u4E3A\u672C\u56DE\u5408\u5305\u62EC\u5DF2\u6B7B\u4EA1\u89D2\u8272\u5728\u5185\u53D7\u5230\u8FC7\u4F24\u5BB3\u7684\u89D2\u8272\u6570+1\u4E14\u81F3\u591A\u4E3A4\uFF09\u3002",
  sb_pangtong: "\u8C0B\u5E9E\u7EDF",
  sblianhuan: "\u8FDE\u73AF",
  sblianhuan_info: "\u2460\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u91CD\u94F8\u4E00\u5F20\u2663\u624B\u724C\u3002\u2461\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u2663\u624B\u724C\u5F53\u3010\u94C1\u7D22\u8FDE\u73AF\u3011\u4F7F\u7528\u3002\u2462\u5F53\u4F60\u4F7F\u7528\u3010\u94C1\u7D22\u8FDE\u73AF\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u5F53\u6B64\u724C\u6307\u5B9A\u7B2C\u4E00\u4E2A\u76EE\u6807\u540E\uFF0C\u4F60\u968F\u673A\u5F03\u7F6E\u6BCF\u540D\u4E0D\u5904\u4E8E\u8FDE\u73AF\u72B6\u6001\u7684\u76EE\u6807\u89D2\u8272\u4E00\u5F20\u624B\u724C\u3002",
  sblianhuan_lv2: "\u8FDE\u73AF\xB7\u6539",
  sblianhuan_lv2_info: "\u2460\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u91CD\u94F8\u4E00\u5F20\u2663\u624B\u724C\u3002\u2461\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u2663\u624B\u724C\u5F53\u3010\u94C1\u7D22\u8FDE\u73AF\u3011\u4F7F\u7528\u3002\u2462\u5F53\u4F60\u4F7F\u7528\u3010\u94C1\u7D22\u8FDE\u73AF\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u989D\u5916\u6307\u5B9A\u4EFB\u610F\u540D\u89D2\u8272\u4E3A\u76EE\u6807\u3002\u2463\u5F53\u4F60\u4F7F\u7528\u3010\u94C1\u7D22\u8FDE\u73AF\u3011\u6307\u5B9A\u7B2C\u4E00\u4E2A\u76EE\u6807\u540E\uFF0C\u4F60\u968F\u673A\u5F03\u7F6E\u6BCF\u540D\u4E0D\u5904\u4E8E\u8FDE\u73AF\u72B6\u6001\u7684\u76EE\u6807\u89D2\u8272\u4E00\u5F20\u624B\u724C\u3002",
  sbniepan: "\u6D85\u69C3",
  sbniepan_info: "\u9650\u5B9A\u6280\u3002\u5F53\u4F60\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u533A\u57DF\u91CC\u7684\u6240\u6709\u724C\uFF0C\u6478\u4E24\u5F20\u724C\uFF0C\u5C06\u4F53\u529B\u56DE\u590D\u81F32\u70B9\uFF0C\u590D\u539F\u6B66\u5C06\u724C\uFF0C\u7136\u540E\u4FEE\u6539\u3016\u8FDE\u73AF\u3017\u3002",
  sb_sunce: "\u8C0B\u5B59\u7B56",
  sbjiang: "\u6FC0\u6602",
  sbjiang_info: "\u2460\u5F53\u4F60\u4F7F\u7528\u3010\u51B3\u6597\u3011\u6216\u7EA2\u8272\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u6216\u5F53\u4F60\u6210\u4E3A\u3010\u51B3\u6597\u3011\u6216\u7EA2\u8272\u3010\u6740\u3011\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002\u2461\u5F53\u4F60\u4F7F\u7528\u3010\u51B3\u6597\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u989D\u5916\u6307\u5B9A\u4E00\u540D\u76EE\u6807\uFF0C\u7136\u540E\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002\u2462\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u6240\u6709\u624B\u724C\u5F53\u3010\u51B3\u6597\u3011\u4F7F\u7528\u3002",
  sbhunzi: "\u9B42\u59FF",
  sbhunzi_info: `\u89C9\u9192\u6280\u3002\u5F53\u4F60\u8131\u79BB\u6FD2\u6B7B\u72B6\u6001\u540E\uFF0C\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u83B7\u5F971\u70B9\u62A4\u7532\uFF0C\u6478\u4E09\u5F20\u724C\u3002\u7136\u540E\u4F60\u83B7\u5F97${get.poptip("sbyingzi")}\u548C${get.poptip("gzyinghun")}\u3002`,
  sbzhiba: "\u5236\u9738",
  sbzhiba_info: "\u4E3B\u516C\u6280\uFF0C\u9650\u5B9A\u6280\u3002\u5F53\u4F60\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u56DE\u590DX-1\u70B9\u4F53\u529B\u5E76\u4FEE\u6539\u3016\u6FC0\u6602\u2462\u3017\u4E3A\u201C\u51FA\u724C\u9636\u6BB5\u9650X\u6B21\u201D\uFF08X\u4E3A\u573A\u4E0A\u5176\u4ED6\u5434\u52BF\u529B\u89D2\u8272\u6570+1\uFF09\u3002\u7136\u540E\u5176\u4ED6\u5434\u52BF\u529B\u89D2\u8272\u4F9D\u6B21\u53D7\u52301\u70B9\u65E0\u6765\u6E90\u4F24\u5BB3\uFF0C\u4E14\u5F53\u6709\u89D2\u8272\u56E0\u6B64\u6B7B\u4EA1\u540E\uFF0C\u4F60\u6478\u4E09\u5F20\u724C\u3002",
  sb_daqiao: "\u8C0B\u5927\u4E54",
  sbguose: "\u56FD\u8272",
  sbguose_info: "\u51FA\u724C\u9636\u6BB5\u9650\u56DB\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u2666\u724C\u5F53\u3010\u4E50\u4E0D\u601D\u8700\u3011\u4F7F\u7528\u6216\u5F03\u7F6E\u573A\u4E0A\u4E00\u5F20\u3010\u4E50\u4E0D\u601D\u8700\u3011\uFF0C\u7136\u540E\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  sbliuli: "\u6D41\u79BB",
  sbliuli_info: "\u5F53\u4F60\u6210\u4E3A\u3010\u6740\u3011\u7684\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u9009\u62E9\u4F60\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u4E0D\u4E3A\u6B64\u3010\u6740\u3011\u4F7F\u7528\u8005\u7684\u89D2\u8272\uFF0C\u5C06\u6B64\u3010\u6740\u3011\u8F6C\u79FB\u7ED9\u8BE5\u89D2\u8272\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u4E86\u2665\u724C\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u4E0D\u4E3A\u6B64\u3010\u6740\u3011\u4F7F\u7528\u8005\u7684\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u201C\u6D41\u79BB\u201D\u6807\u8BB0\uFF0C\u4E14\u79FB\u53BB\u573A\u4E0A\u6240\u6709\u5176\u4ED6\u7684\u201C\u6D41\u79BB\u201D\uFF08\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF09\u3002\u6709\u201C\u6D41\u79BB\u201D\u7684\u89D2\u8272\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u5176\u79FB\u53BB\u5176\u201C\u6D41\u79BB\u201D\u5E76\u6267\u884C\u4E00\u4E2A\u989D\u5916\u7684\u51FA\u724C\u9636\u6BB5\u3002",
  sb_liubiao: "\u8C0B\u5218\u8868",
  sbzishou: "\u81EA\u5B88",
  sbzishou_info: "\u9501\u5B9A\u6280\u3002\u5176\u4ED6\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u5176\u4E0E\u4F60\u4E8E\u672C\u5C40\u6E38\u620F\u5185\u5747\u672A\u5BF9\u5BF9\u65B9\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u5176\u987B\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\u3002",
  sbzongshi: "\u5B97\u5BA4",
  sbzongshi_info: "\u9501\u5B9A\u6280\u3002\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u4EE4\u4F24\u5BB3\u6765\u6E90\u5F03\u7F6E\u6240\u6709\u624B\u724C\u3002",
  sb_zhurong: "\u8C0B\u795D\u878D",
  sblieren: "\u70C8\u5203",
  sblieren_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u5176\u62FC\u70B9\u3002\u82E5\u4F60\u8D62\uFF0C\u6B64\u3010\u6740\u3011\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  sbjuxiang: "\u5DE8\u8C61",
  sbjuxiang_info: "\u9501\u5B9A\u6280\u3002\u2460\u3010\u5357\u86EE\u5165\u4FB5\u3011\u5BF9\u4F60\u65E0\u6548\u3002\u2461\u5F53\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3010\u5357\u86EE\u5165\u4FB5\u3011\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u83B7\u5F97\u6B64\u724C\u5BF9\u5E94\u7684\u6240\u6709\u5B9E\u4F53\u724C\u3002\u2462\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u672A\u4E8E\u672C\u56DE\u5408\u4F7F\u7528\u8FC7\u3010\u5357\u86EE\u5165\u4FB5\u3011\uFF0C\u4F60\u5C06\u4E00\u5F20\u6E38\u620F\u5916\u7684\u968F\u673A\u3010\u5357\u86EE\u5165\u4FB5\u3011\uFF08\u5171\u4E24\u5F20\uFF09\u4EA4\u7ED9\u4E00\u540D\u89D2\u8272\u3002",
  sb_menghuo: "\u8C0B\u5B5F\u83B7",
  sbhuoshou: "\u7978\u9996",
  sbhuoshou_info: "\u9501\u5B9A\u6280\u3002\u2460\u3010\u5357\u86EE\u5165\u4FB5\u3011\u5BF9\u4F60\u65E0\u6548\u3002\u2461\u5F53\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3010\u5357\u86EE\u5165\u4FB5\u3011\u6307\u5B9A\u7B2C\u4E00\u4E2A\u76EE\u6807\u540E\uFF0C\u4F60\u4EE3\u66FF\u5176\u6210\u4E3A\u6B64\u724C\u7684\u4F24\u5BB3\u6765\u6E90\u3002\u2462\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u968F\u673A\u83B7\u5F97\u5F03\u724C\u5806\u4E2D\u7684\u4E00\u5F20\u3010\u5357\u86EE\u5165\u4FB5\u3011\u3002\u2463\u51FA\u724C\u9636\u6BB5\uFF0C\u82E5\u4F60\u4E8E\u6B64\u9636\u6BB5\u4F7F\u7528\u8FC7\u3010\u5357\u86EE\u5165\u4FB5\u3011\uFF0C\u4F60\u4E0D\u80FD\u4F7F\u7528\u3010\u5357\u86EE\u5165\u4FB5\u3011\u3002",
  sbzaiqi: "\u518D\u8D77",
  sbzaiqi_info: "\u84C4\u529B\u6280\uFF080/7\uFF09\u3002\u2460\u5F03\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6D88\u8017\u4EFB\u610F\u70B9\u84C4\u529B\u503C\u5E76\u9009\u62E9\u7B49\u91CF\u540D\u89D2\u8272\uFF0C\u7136\u540E\u4EE4\u8FD9\u4E9B\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1.\u4EE4\u4F60\u6478\u4E00\u5F20\u724C\uFF1B2.\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002\u2461\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u83B7\u5F971\u70B9\u84C4\u529B\u503C\u3002",
  sb_zhanghe: "\u8C0B\u5F20\u90C3",
  sbqiaobian: "\u5DE7\u53D8",
  sbqiaobian_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4F60\u533A\u57DF\u91CC\u7684\u81F3\u591A\u4E09\u5F20\u724C\uFF0C\u8DF3\u8FC7\u7B49\u91CF\u4E2A\u9636\u6BB5\uFF08\u5224\u5B9A\u9636\u6BB5\u548C\u7ED3\u675F\u9636\u6BB5\u9664\u5916\uFF09\uFF0C\u5E76\u4E8E\u8DF3\u8FC7\u5BF9\u5E94\u9636\u6BB5\u540E\u6267\u884C\u5BF9\u5E94\u6548\u679C\u3002\u82E5\u4EE5\u6B64\u6CD5\u8DF3\u8FC7\uFF1A\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u81F3\u591A\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u5404\u4E00\u5F20\u624B\u724C\uFF1B\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u82E5\u4F60\u7684\u724C\u6570\u672A\u589E\u52A0\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u724C\u6570\u56E0\u6B64\u589E\u52A0\u7684\u89D2\u8272\u6478\u4E24\u5F20\u724C\uFF1B\u5F03\u724C\u9636\u6BB5\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u4E0D\u5C0F\u4E8E\u573A\u4E0A\u89D2\u8272\u6570\uFF0C\u4F60\u6267\u884C\u4E00\u4E2A\u989D\u5916\u7684\u51FA\u724C\u9636\u6BB5\uFF08\u4F60\u56E0\u6B64\u83B7\u5F97\u7684\u724C\u6216\u79FB\u52A8\u81F3\u4F60\u88C5\u5907\u533A\u7684\u724C\u79F0\u4E3A\u201C\u5DE7\u53D8\u201D\u724C\uFF09\u3002",
  sbliaoshi: "\u6599\u52BF",
  sbliaoshi_info: `\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u201C\u5DE7\u53D8\u201D\u724C\u5F53\u3010\u6740\u3011\u6216\u3010\u95EA\u3011\u4F7F\u7528\u6216\u6253\u51FA\u3002`,
  old_sbqiaobian: "\u5DE7\u53D8",
  old_sbqiaobian_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u2460\u4F60\u53EF\u4EE5\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u8DF3\u8FC7\u5224\u5B9A\u9636\u6BB5\uFF0C\u5C06\u5224\u5B9A\u533A\u7684\u6240\u6709\u724C\u79FB\u52A8\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF08\u65E0\u6CD5\u7F6E\u5165\u5176\u5224\u5B9A\u533A\u7684\u724C\u6539\u4E3A\u5F03\u7F6E\u4E4B\uFF09\u3002\u2461\u4F60\u53EF\u4EE5\u8DF3\u8FC7\u6478\u724C\u9636\u6BB5\uFF0C\u4E8E\u4E0B\u4E2A\u51C6\u5907\u9636\u6BB5\u6478\u4E94\u5F20\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\u3002\u2462\u4F60\u53EF\u4EE5\u5C06\u624B\u724C\u6570\u5F03\u7F6E\u81F3\u516D\u5F20\uFF08\u82E5\u624B\u724C\u6570\u5C11\u4E8E\u516D\u5F20\u5219\u8DF3\u8FC7\u4E4B\uFF09\u5E76\u8DF3\u8FC7\u51FA\u724C\u9636\u6BB5\u548C\u5F03\u724C\u9636\u6BB5\uFF0C\u7136\u540E\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C\u3002",
  sb_yl_luzhi: "\u8C0B\u5362\u690D",
  sb_yl_luzhi_prefix: "\u8C0B",
  sbmingren: "\u660E\u4EFB",
  sbmingren_info: "\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\u6216\u8005\u201C\u4EFB\u201D\u724C\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u4E00\u5F20\u624B\u724C\u6263\u7F6E\u4E8E\u4E00\u540D\u89D2\u8272\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u4EFB\u201D\u3002",
  sbweiliu: "\u536B\u65D2",
  sbweiliu_info: "\u6BCF\u8F6E\u6BCF\u9879\u9650\u4E00\u6B21\uFF0C\u6709\u201C\u4EFB\u201D\u7684\u89D2\u8272\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\u6267\u884C\uFF1A1.\u5F03\u7F6EX\u5F20\u4E0E\u201C\u4EFB\u201D\u989C\u8272\u76F8\u540C\u7684\u724C\uFF0C\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B2.\u4ECE\u724C\u5806\u83B7\u5F97X\u5F20\u4E0E\u201C\u4EFB\u201D\u989C\u8272\u76F8\u540C\u7684\u724C\u3002\uFF08X\u4E3A\u4F60\u672C\u5C40\u6E38\u620F\u201C\u660E\u4EFB\u201D\u7684\u53D1\u52A8\u6B21\u6570\uFF09\u8BE5\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u5176\u672C\u56DE\u5408\u8FBE\u6210\u4E86\u4F60\u672A\u6267\u884C\u7684\u4E00\u9879\uFF0C\u4F60\u5C06\u5176\u201C\u4EFB\u201D\u7F6E\u5165\u5F03\u724C\u5806\u3002",
  old_sbmingren: "\u660E\u4EFB",
  old_sbmingren_info: "\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u6478\u4E09\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u4E00\u5F20\u624B\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u4EFB\u201D\u3002\u2461\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u7528\u4E00\u5F20\u624B\u724C\u66FF\u6362\u201C\u4EFB\u201D\u3002",
  sbzhenliang: "\u8D1E\u826F",
  sbzhenliang_info: "\u8F6C\u6362\u6280\u3002\u9633\uFF1A\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6EX\u5F20\u4E0E\u201C\u4EFB\u201D\u989C\u8272\u76F8\u540C\u7684\u724C\u5E76\u5BF9\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF08X\u4E3A\u4F60\u4E0E\u5176\u4F53\u529B\u503C\u4E4B\u5DEE\u4E14X\u81F3\u5C11\u4E3A1\uFF09\u3002\u9634\uFF1A\u4F60\u7684\u56DE\u5408\u5916\uFF0C\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u6216\u6253\u51FA\u724C\u7ED3\u7B97\u5B8C\u6210\u540E\uFF0C\u82E5\u6B64\u724C\u4E0E\u201C\u4EFB\u201D\u7C7B\u522B\u76F8\u540C\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u81F3\u591A\u4E24\u540D\u89D2\u8272\u5404\u6478\u4E24\u5F20\u724C\u3002",
  sb_xiaoqiao: "\u8C0B\u5C0F\u4E54",
  sb_xiaoqiao_prefix: "\u8C0B",
  sbtianxiang: "\u5929\u9999",
  sbtianxiang_info: "\u2460\u51FA\u724C\u9636\u6BB5\u9650\u4E09\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EA4\u7ED9\u4E00\u540D\u6CA1\u6709\u201C\u5929\u9999\u201D\u6807\u8BB0\u7684\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u7EA2\u8272\u624B\u724C\uFF0C\u7136\u540E\u4EE4\u5176\u83B7\u5F97\u6B64\u724C\u82B1\u8272\u7684\u201C\u5929\u9999\u201D\u6807\u8BB0\u3002\u2461\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u79FB\u53BB\u4E00\u540D\u89D2\u8272\u7684\u201C\u5929\u9999\u201D\u6807\u8BB0\uFF0C\u82E5\u6B64\u201C\u5929\u9999\u201D\u6807\u8BB0\u4E3A\uFF1A\u7EA2\u6843\uFF0C\u4F60\u9632\u6B62\u6B64\u4F24\u5BB3\uFF0C\u5176\u53D7\u5230\u4F24\u5BB3\u6765\u6E90\u5BF9\u5176\u9020\u6210\u76841\u70B9\u4F24\u5BB3\uFF08\u82E5\u6CA1\u6709\u4F24\u5BB3\u6765\u6E90\u5219\u6539\u4E3A\u65E0\u6765\u6E90\u4F24\u5BB3\uFF09\uFF1B\u65B9\u7247\uFF0C\u5176\u4EA4\u7ED9\u4F60\u4E24\u5F20\u724C\u3002\u2462\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u79FB\u53BB\u573A\u4E0A\u6240\u6709\u7684\u201C\u5929\u9999\u201D\u6807\u8BB0\uFF0C\u7136\u540E\u6478\u7B49\u91CF\u7684\u724C\u3002",
  sbtianxiang_info_versus_two: "\u2460\u51FA\u724C\u9636\u6BB5\u9650\u4E09\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EA4\u7ED9\u4E00\u540D\u6CA1\u6709\u201C\u5929\u9999\u201D\u6807\u8BB0\u7684\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u7EA2\u8272\u624B\u724C\uFF0C\u7136\u540E\u4EE4\u5176\u83B7\u5F97\u6B64\u724C\u82B1\u8272\u7684\u201C\u5929\u9999\u201D\u6807\u8BB0\u3002\u2461\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u79FB\u53BB\u4E00\u540D\u89D2\u8272\u7684\u201C\u5929\u9999\u201D\u6807\u8BB0\uFF0C\u82E5\u6B64\u201C\u5929\u9999\u201D\u6807\u8BB0\u4E3A\uFF1A\u7EA2\u6843\uFF0C\u4F60\u9632\u6B62\u6B64\u4F24\u5BB3\uFF0C\u5176\u53D7\u5230\u4F24\u5BB3\u6765\u6E90\u5BF9\u5176\u9020\u6210\u76841\u70B9\u4F24\u5BB3\uFF08\u82E5\u6CA1\u6709\u4F24\u5BB3\u6765\u6E90\u5219\u6539\u4E3A\u65E0\u6765\u6E90\u4F24\u5BB3\uFF09\uFF1B\u65B9\u7247\uFF0C\u5176\u4EA4\u7ED9\u4F60\u4E24\u5F20\u724C\u3002\u2462\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u79FB\u53BB\u573A\u4E0A\u6240\u6709\u7684\u201C\u5929\u9999\u201D\u6807\u8BB0\uFF0C\u7136\u540E\u6478X\u5F20\u724C\uFF08X\u4E3A\u79FB\u53BB\u7684\u201C\u5929\u9999\u201D\u6807\u8BB0\u6570+2\uFF09\u3002",
  sb_sp_zhugeliang: "\u8C0B\u8BF8\u845B\u4EAE",
  sb_sp_zhugeliang_prefix: "\u8C0B",
  sbhuoji: "\u706B\u8BA1",
  sbhuoji_info: `\u4F7F\u547D\u6280\u3002\u2460\u4F7F\u547D\uFF1A\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\uFF0C\u7136\u540E\u4F60\u5BF9\u6240\u6709\u4E0E\u5176\u52BF\u529B\u76F8\u540C\u7684\u4E0D\u4E3A\u5176\u7684\u5176\u4ED6\u89D2\u8272\u5404\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\u3002\u2461\u6210\u529F\uFF1A\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u672C\u5C40\u6E38\u620F\u5DF2\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7684\u706B\u7130\u4F24\u5BB3\u4E0D\u5C0F\u4E8E\u672C\u5C40\u6E38\u620F\u603B\u89D2\u8272\u6570\uFF0C\u5219\u4F60\u5931\u53BB\u3016\u706B\u8BA1\u3017\u548C\u3016\u770B\u7834\u3017\uFF0C\u7136\u540E\u83B7\u5F97${get.poptip("sbguanxing")}\u548C${get.poptip("sbkongcheng")}\u3002\u2462\u5931\u8D25\uFF1A\u4F7F\u547D\u6210\u529F\u524D\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u3002`,
  sbkanpo: "\u770B\u7834",
  sbkanpo_info: "\u2460\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u6E05\u9664\u3016\u770B\u7834\u2460\u3017\u8BB0\u5F55\u7684\u724C\u540D\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u4F9D\u6B21\u8BB0\u5F55\u4EFB\u610F\u4E2A\u672A\u4E8E\u4E0A\u6B21\u53D1\u52A8\u3016\u770B\u7834\u2460\u3017\u8BB0\u5F55\u6E05\u9664\u8FC7\u7684\u975E\u88C5\u5907\u724C\u724C\u540D\uFF08\u5BF9\u5176\u4ED6\u89D2\u8272\u4E0D\u53EF\u89C1\uFF0C\u6BCF\u5C40\u6E38\u620F\u81F3\u591A\u8BB0\u5F552\u4E2A\u724C\u540D\uFF09\u3002\u2461\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4F60\u3016\u770B\u7834\u2460\u3017\u8BB0\u5F55\u8FC7\u7684\u724C\u540D\u7684\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u79FB\u53BB\u4E00\u4E2A\u3016\u770B\u7834\u2460\u3017\u4E2D\u7684\u6B64\u724C\u540D\u7684\u8BB0\u5F55\u4EE4\u6B64\u724C\u65E0\u6548\uFF0C\u7136\u540E\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  sbkanpo_info_identity: "\u2460\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u6E05\u9664\u3016\u770B\u7834\u2460\u3017\u8BB0\u5F55\u7684\u724C\u540D\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u4F9D\u6B21\u8BB0\u5F55\u4EFB\u610F\u4E2A\u672A\u4E8E\u4E0A\u6B21\u53D1\u52A8\u3016\u770B\u7834\u2460\u3017\u8BB0\u5F55\u6E05\u9664\u8FC7\u7684\u975E\u88C5\u5907\u724C\u724C\u540D\uFF08\u5BF9\u5176\u4ED6\u89D2\u8272\u4E0D\u53EF\u89C1\uFF0C\u6BCF\u5C40\u6E38\u620F\u81F3\u591A\u8BB0\u5F554\u4E2A\u724C\u540D\uFF09\u3002\u2461\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4F60\u3016\u770B\u7834\u2460\u3017\u8BB0\u5F55\u8FC7\u7684\u724C\u540D\u7684\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u79FB\u53BB\u4E00\u4E2A\u3016\u770B\u7834\u2460\u3017\u4E2D\u7684\u6B64\u724C\u540D\u7684\u8BB0\u5F55\u4EE4\u6B64\u724C\u65E0\u6548\uFF0C\u7136\u540E\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  sbguanxing: "\u89C2\u661F",
  sbguanxing_info: "\u2460\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u5C06\u6240\u6709\u201C\u661F\u201D\u7F6E\u5165\u5F03\u724C\u5806\uFF0C\u5C06\u724C\u5806\u9876\u7684X\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u661F\u201D\uFF08X\u4E3A7-\u6B64\u524D\u53D1\u52A8\u3016\u89C2\u661F\u2460\u3017\u6B21\u6570\u7684\u4E09\u500D\uFF0C\u4E14X\u81F3\u5C11\u4E3A0\uFF09\u3002\u7136\u540E\u4F60\u53EF\u4EE5\u5C06\u4EFB\u610F\u5F20\u201C\u661F\u201D\u7F6E\u4E8E\u724C\u5806\u9876\u3002\u2461\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u672A\u4E8E\u672C\u56DE\u5408\u7684\u51C6\u5907\u9636\u6BB5\u5C06\u201C\u661F\u201D\u7F6E\u4E8E\u8FC7\u724C\u5806\u9876\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4EFB\u610F\u5F20\u201C\u661F\u201D\u7F6E\u4E8E\u724C\u5806\u9876\u3002\u2462\u4F60\u53EF\u4EE5\u5982\u624B\u724C\u822C\u4F7F\u7528\u6216\u6253\u51FA\u201C\u661F\u201D\u3002",
  sbkongcheng: "\u7A7A\u57CE",
  sbkongcheng_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F60\u62E5\u6709\u6280\u80FD\u3016\u89C2\u661F\u3017\uFF0C\u4E14\u82E5\u4F60\uFF1A\u6709\u201C\u661F\u201D\uFF0C\u4F60\u5224\u5B9A\uFF0C\u82E5\u7ED3\u679C\u70B9\u6570\u4E0D\u5927\u4E8E\u4F60\u7684\u201C\u661F\u201D\u6570\uFF0C\u6B64\u4F24\u5BB3-1\uFF1B\u6CA1\u6709\u201C\u661F\u201D\uFF0C\u6B64\u4F24\u5BB3+1\u3002",
  sb_huangyueying: "\u8C0B\u9EC4\u6708\u82F1",
  sb_huangyueying_prefix: "\u8C0B",
  sbqicai: "\u5947\u624D",
  sbqicai_backup: "\u5947\u624D",
  sbqicai_info: "\u2460\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u624B\u724C\u4E2D\u6216\u5F03\u724C\u5806\u4E2D\u7684\u4E00\u5F20\u88C5\u5907\u724C\u7F6E\u4E8E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u5BF9\u5E94\u88C5\u5907\u680F\uFF0C\u7136\u540E\u5176\u83B7\u5F97\u5982\u4E0B\u6548\u679C\uFF1A\u5F53\u5176\u5F97\u5230\u666E\u901A\u9526\u56CA\u724C\u540E\uFF0C\u5176\u5C06\u6B64\u724C\u4EA4\u7ED9\u4F60\uFF08\u9650\u4E09\u5F20\uFF09\u3002\u2461\u4F60\u4F7F\u7528\u9526\u56CA\u724C\u65E0\u8DDD\u79BB\u9650\u5236\u3002",
  sbjizhi: "\u96C6\u667A",
  sbjizhi_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4F7F\u7528\u4E00\u5F20\u666E\u901A\u9526\u56CA\u724C\u65F6\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF0C\u4E14\u6B64\u724C\u672C\u56DE\u5408\u4E0D\u8BA1\u5165\u4F60\u7684\u624B\u724C\u4E0A\u9650\u3002",
  sb_guanyu: "\u8C0B\u5173\u7FBD",
  sb_guanyu_prefix: "\u8C0B",
  sbwusheng: "\u6B66\u5723",
  sbwusheng_wusheng_backup: "\u6B66\u5723",
  sbwusheng_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u4F5C\u4EFB\u610F\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA\u3002\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u975E\u4E3B\u516C\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u672C\u9636\u6BB5\u5BF9\u5176\u4F7F\u7528\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\uFF0C\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u5176\u4E3A\u76EE\u6807\u540E\u6478\u4E00\u5F20\u724C\uFF0C\u5BF9\u5176\u4F7F\u7528\u4E09\u5F20\u3010\u6740\u3011\u540E\u4E0D\u80FD\u5BF9\u5176\u4F7F\u7528\u3010\u6740\u3011\u3002",
  sbwusheng_info_identity: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u4F5C\u4EFB\u610F\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA\u3002\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u975E\u4E3B\u516C\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u672C\u9636\u6BB5\u5BF9\u5176\u4F7F\u7528\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\uFF0C\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u5176\u4E3A\u76EE\u6807\u540E\u6478\u4E24\u5F20\u724C\uFF0C\u5BF9\u5176\u4F7F\u7528\u4E09\u5F20\u3010\u6740\u3011\u540E\u4E0D\u80FD\u5BF9\u5176\u4F7F\u7528\u3010\u6740\u3011\u3002",
  sbyijue: "\u4E49\u7EDD",
  sbyijue_info: "\u9501\u5B9A\u6280\uFF0C\u6BCF\u540D\u89D2\u8272\u6BCF\u5C40\u6E38\u620F\u9650\u4E00\u6B21\uFF0C\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u53D7\u5230\u4F60\u5BF9\u5176\u9020\u6210\u7684\u5927\u4E8E\u7B49\u4E8E\u5176\u4F53\u529B\u503C\u7684\u4F24\u5BB3\u65F6\uFF0C\u4F60\u9632\u6B62\u6B64\u4F24\u5BB3\uFF0C\u4E14\u672C\u56DE\u5408\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u5176\u4E3A\u76EE\u6807\u65F6\uFF0C\u6B64\u724C\u5BF9\u5176\u65E0\u6548\u3002",
  sb_caopi: "\u8C0B\u66F9\u4E15",
  sb_caopi_prefix: "\u8C0B",
  sbxingshang: "\u884C\u6B87",
  sbxingshang_info: "\u2460\u5F53\u4E00\u540D\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u540E\uFF08\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF09\u6216\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u83B7\u5F972\u4E2A\u201C\u9882\u201D\u6807\u8BB0\uFF08\u4F60\u81F3\u591A\u62E5\u67099\u4E2A\u201C\u9882\u201D\u6807\u8BB0\uFF09\u3002\u2461\u51FA\u724C\u9636\u6BB5\u9650\u4E24\u6B21\uFF0C\u4F60\u53EF\u4EE5\uFF1A" + ["\u79FB\u53BB2\u4E2A\u201C\u9882\u201D\u6807\u8BB0\uFF0C\u4EE4\u4E00\u540D\u89D2\u8272\u590D\u539F\u6B66\u5C06\u724C", "\u79FB\u53BB2\u4E2A\u201C\u9882\u201D\u6807\u8BB0\uFF0C\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E09\u5F20\u724C", "\u79FB\u53BB3\u4E2A\u201C\u9882\u201D\u6807\u8BB0\uFF0C\u4EE4\u4E00\u540D\u4F53\u529B\u4E0A\u9650\u5C0F\u4E8E10\u7684\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u968F\u673A\u6062\u590D\u4E00\u4E2A\u5DF2\u5E9F\u9664\u7684\u88C5\u5907\u680F", `\u79FB\u53BB4\u4E2A\u201C\u9882\u201D\u6807\u8BB0\uFF0C\u83B7\u5F97\u4E00\u540D\u9635\u4EA1\u89D2\u8272\u6B66\u5C06\u724C\u4E0A\u9664\u4E3B\u516C\u6280\u5916\u7684\u6240\u6709\u6280\u80FD\uFF0C\u7136\u540E\u4F60\u5931\u53BB${get.poptip("sbxingshang")}}\u3001${get.poptip("sbfangzhu")}}\u548C${get.poptip("sbsongwei")}}`].map((str, index) => `${index + 1}.${str}`).join("\uFF1B") + "\u3002",
  sbfangzhu: "\u653E\u9010",
  sbfangzhu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\uFF1A" + ["\u79FB\u53BB2\u4E2A\u201C\u9882\u201D\u6807\u8BB0\uFF0C\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E8E\u624B\u724C\u4E2D\u53EA\u80FD\u4F7F\u7528\u57FA\u672C\u724C\u76F4\u5230\u5176\u56DE\u5408\u7ED3\u675F", "\u79FB\u53BB6\u4E2A\u201C\u9882\u201D\u6807\u8BB0\uFF0C\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E8E\u624B\u724C\u4E2D\u53EA\u80FD\u4F7F\u7528\u9526\u56CA\u724C\u76F4\u5230\u5176\u56DE\u5408\u7ED3\u675F", "\u79FB\u53BB8\u4E2A\u201C\u9882\u201D\u6807\u8BB0\uFF0C\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E8E\u624B\u724C\u4E2D\u53EA\u80FD\u4F7F\u7528\u88C5\u5907\u724C\u76F4\u5230\u5176\u56DE\u5408\u7ED3\u675F", "\u79FB\u53BB6\u4E2A\u201C\u9882\u201D\u6807\u8BB0\uFF0C\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u975ECharlotte\u6280\u80FD\u5931\u6548\u76F4\u5230\u5176\u56DE\u5408\u7ED3\u675F", "\u79FB\u53BB4\u4E2A\u201C\u9882\u201D\u6807\u8BB0\uFF0C\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E0D\u80FD\u54CD\u5E94\u53E6\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u7684\u724C\u76F4\u5230\u5176\u56DE\u5408\u7ED3\u675F", "\u79FB\u53BB8\u4E2A\u201C\u9882\u201D\u6807\u8BB0\uFF0C\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5C06\u6B66\u5C06\u724C\u7FFB\u9762"].map((str, index) => `${index + 1}.${str}`).join("\uFF1B") + "\u3002",
  sbfangzhu_info_doudizhu: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\uFF1A" + ["\u79FB\u53BB2\u4E2A\u201C\u9882\u201D\u6807\u8BB0\uFF0C\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E8E\u624B\u724C\u4E2D\u53EA\u80FD\u4F7F\u7528\u57FA\u672C\u724C\u76F4\u5230\u5176\u56DE\u5408\u7ED3\u675F", "\u79FB\u53BB6\u4E2A\u201C\u9882\u201D\u6807\u8BB0\uFF0C\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E8E\u624B\u724C\u4E2D\u53EA\u80FD\u4F7F\u7528\u9526\u56CA\u724C\u76F4\u5230\u5176\u56DE\u5408\u7ED3\u675F", "\u79FB\u53BB4\u4E2A\u201C\u9882\u201D\u6807\u8BB0\uFF0C\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E0D\u80FD\u54CD\u5E94\u53E6\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u7684\u724C\u76F4\u5230\u5176\u56DE\u5408\u7ED3\u675F"].map((str, index) => `${index + 1}.${str}`).join("\uFF1B") + "\u3002",
  sbsongwei: "\u9882\u5A01",
  sbsongwei_info: "\u4E3B\u516C\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F97Y\u4E2A\u201C\u9882\u201D\u6807\u8BB0\uFF08Y\u4E3A\u573A\u4E0A\u5176\u4ED6\u9B4F\u52BF\u529B\u89D2\u8272\u6570\u7684\u4E24\u500D\uFF09\u3002",
  sb_xunyu: "\u8C0B\u8340\u5F67",
  sb_xunyu_prefix: "\u8C0B",
  sbquhu: "\u9A71\u864E",
  sbquhu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u9009\u62E9\u4E24\u540D\u6709\u724C\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u4E0E\u8FD9\u4E9B\u89D2\u8272\u540C\u65F6\u5C06\u4EFB\u610F\u5F20\u724C\u6263\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u6263\u7F6E\u7684\u724C\u552F\u4E00\u6700\u5C11\uFF0C\u5219\u6263\u7F6E\u724C\u6700\u591A\u7684\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u4F60\u6263\u7F6E\u7684\u724C\uFF0C\u4E14\u8FD9\u4E9B\u89D2\u8272\u83B7\u5F97\u5404\u81EA\u6263\u7F6E\u7684\u724C\uFF1B\u5426\u5219\u8FD9\u4E24\u540D\u89D2\u8272\u4E2D\u6263\u7F6E\u724C\u8F83\u591A\u7684\u89D2\u8272\u5BF9\u8F83\u5C11\u7684\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u83B7\u5F97\u4F60\u6263\u7F6E\u7684\u724C\uFF0C\u7136\u540E\u8FD9\u4E9B\u89D2\u8272\u5C06\u5404\u81EA\u6263\u7F6E\u7684\u724C\u7F6E\u5165\u5F03\u724C\u5806\uFF08\u82E5\u8FD9\u4E24\u540D\u89D2\u8272\u6263\u7F6E\u7684\u724C\u6570\u76F8\u540C\uFF0C\u89C6\u4E3A\u4E0E\u4F60\u9006\u65F6\u9488\u6700\u8FD1\u5EA7\u6B21\u7684\u89D2\u8272\u6263\u7F6E\u724C\u8F83\u591A\uFF09\u3002",
  sbjieming: "\u8282\u547D",
  sbjieming_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u56DB\u5F20\u724C\uFF0C\u7136\u540E\u5176\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\u3002\u82E5\u5176\u5F03\u7F6E\u7684\u724C\u6570\u5C0F\u4E8EX\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF0C\u81F3\u5C11\u4E3A1\uFF09\u3002",
  sb_xiahoudun: "\u8C0B\u590F\u4FAF\u60C7",
  sb_xiahoudun_prefix: "\u8C0B",
  sbganglie: "\u521A\u70C8",
  sbganglie_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u9879\uFF1A1.\u5F03\u7F6E\u4F60\u6216\u4F24\u5BB3\u6765\u6E90\u7684\u4E00\u5F20\u724C\uFF0C\u82E5\u6B64\u724C\u4E3A\u9ED1\u8272\uFF0C\u6267\u884C\u9009\u98792\uFF1B2.\u5BF9\u4F24\u5BB3\u6765\u6E90\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u82E5\u4F60\u4E0E\u5176\u624B\u724C\u6570\u76F8\u540C\uFF0C\u6267\u884C\u9009\u98791\u3002",
  sbqingjian: "\u6E05\u4FED",
  sbqingjian_info: "\u6BCF\u8F6E\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\uFF0C\u4E00\u540D\u89D2\u8272\u7684\u4EC5\u4E00\u5F20\u724C\u88AB\u5F03\u7F6E\u540E\uFF0C\u4F60\u53EF\u4EE4\u5176\u83B7\u5F97\u4E4B\uFF0C\u7136\u540E\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  sb_gaoshun: "\u8C0B\u9AD8\u987A",
  sb_gaoshun_prefix: "\u8C0B",
  sbxianzhen: "\u9677\u9635",
  sbxianzhen_info_identity: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u4F53\u529B\u503C\u5C0F\u4E8E\u4F60\u7684\u89D2\u8272\uFF0C\u4F60\u4E8E\u672C\u9636\u6BB5\u83B7\u5F97\u5982\u4E0B\u6548\u679C\uFF1A\u2488\u4F60\u5BF9\u5176\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u9650\u5236\uFF1B\u2489\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u5176\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u5176\u62FC\u70B9\uFF1A\u82E5\u4F60\u8D62\uFF0C\u6B64\u3010\u6740\u3011\u65E0\u89C6\u9632\u5177\u4E14\u4E0D\u8BA1\u5165\u6B21\u6570\uFF0C\u4E14\u82E5\u4F60\u672C\u56DE\u5408\u4EE5\u6B64\u6CD5\u5BF9\u5176\u9020\u6210\u7684\u4F24\u5BB3\u5C0F\u4E8E1\uFF0C\u4F60\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B\u82E5\u5176\u62FC\u70B9\u724C\u4E3A\u3010\u6740\u3011\uFF0C\u5219\u4F60\u83B7\u5F97\u4E4B\u3002",
  sbxianzhen_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u4E8E\u672C\u9636\u6BB5\u83B7\u5F97\u5982\u4E0B\u6548\u679C\uFF1A\u2488\u4F60\u5BF9\u5176\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u9650\u5236\uFF1B\u2489\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u5176\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u5176\u62FC\u70B9\uFF1A\u82E5\u4F60\u8D62\uFF0C\u6B64\u3010\u6740\u3011\u65E0\u89C6\u9632\u5177\u4E14\u4E0D\u8BA1\u5165\u6B21\u6570\uFF0C\u4E14\u82E5\u4F60\u672C\u56DE\u5408\u4EE5\u6B64\u6CD5\u5BF9\u5176\u9020\u6210\u7684\u4F24\u5BB3\u5C0F\u4E8E1\uFF0C\u4F60\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B\u82E5\u5176\u62FC\u70B9\u724C\u4E3A\u3010\u6740\u3011\uFF0C\u5219\u4F60\u83B7\u5F97\u4E4B\u3002",
  sbjinjiu: "\u7981\u9152",
  sbjinjiu_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u7684\u3010\u9152\u3011\u5747\u89C6\u4E3A\u3010\u6740\u3011\u3002\u2461\u5F53\u4F60\u53D7\u5230\u9152\u3010\u6740\u3011\u7684\u4F24\u5BB3\u65F6\uFF0C\u4F60\u4EE4\u6B64\u4F24\u5BB3\u51CF\u81F31\u3002\u2462\u5176\u4ED6\u89D2\u8272\u4E0D\u80FD\u4E8E\u4F60\u7684\u56DE\u5408\u5185\u4F7F\u7528\u3010\u9152\u3011\u3002\u2463\u5F53\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u62FC\u70B9\u724C\u4EAE\u51FA\u540E\uFF0C\u82E5\u4F60\u4E3A\u53D1\u8D77\u8005\u6216\u53C2\u4E0E\u8005\u4E14\u6B64\u724C\u4E3A\u3010\u9152\u3011\uFF0C\u5219\u6B64\u724C\u7684\u70B9\u6570\u89C6\u4E3AA\u3002",
  sb_handang: "\u8C0B\u97E9\u5F53",
  sb_handang_prefix: "\u8C0B",
  sbgongqi: "\u5F13\u9A91",
  sbgongqi_info: "\u2460\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u672C\u9636\u6BB5\u4F60\u83B7\u5F97\u5982\u4E0B\u6548\u679C\uFF1A\u5F53\u4F60\u4F7F\u7528\u724C\u65F6\uFF0C\u4F60\u4EE4\u6240\u6709\u5176\u4ED6\u89D2\u8272\u53EA\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u4E0E\u4F60\u5F03\u7F6E\u724C\u989C\u8272\u76F8\u540C\u7684\u624B\u724C\u54CD\u5E94\u6B64\u724C\u3002\u2461\u4F60\u7684\u653B\u51FB\u8303\u56F4+4\u3002",
  sbjiefan: "\u89E3\u70E6",
  sbjiefan_info: `\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u4EE4\u6240\u6709\u653B\u51FB\u8303\u56F4\u5185\u542B\u6709\u5176\u7684\u89D2\u8272\u4F9D\u6B21\u5F03\u7F6E\u4E00\u5F20\u724C\uFF1B\u2489\u5176\u6478\u7B49\u540C\u4E8E\u653B\u51FB\u8303\u56F4\u5185\u542B\u6709\u5176\u7684\u89D2\u8272\u6570\u7684\u724C\uFF1B\u248A${get.poptip("rule_beishui")}\uFF1A\u6B64\u6280\u80FD\u5931\u6548\u76F4\u5230\u4F60\u6740\u6B7B\u4E00\u540D\u89D2\u8272\u3002`,
  sb_gongsunzan: "\u8C0B\u516C\u5B59\u74D2",
  sb_gongsunzan_prefix: "\u8C0B",
  sbyicong: "\u4E49\u4ECE",
  sbyicong_info: "\u84C4\u529B\u6280\uFF082/4\uFF09\u3002\u2460\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6D88\u8017\u4EFB\u610F\u70B9\u84C4\u529B\u503C\u5E76\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u4F60\u4E8E\u672C\u8F6E\u5185\u81F3\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB-1\uFF0C\u4EE4\u7CFB\u7EDF\u9009\u62E9\u724C\u5806\u4E2D\u7684X\u5F20\u3010\u6740\u3011\uFF1B\u2489\u5176\u4ED6\u89D2\u8272\u4E8E\u672C\u8F6E\u5185\u81F3\u4F60\u7684\u8DDD\u79BB+1\uFF0C\u4EE4\u7CFB\u7EDF\u9009\u62E9\u724C\u5806\u4E2D\u7684X\u5F20\u3010\u95EA\u3011\uFF08X\u4E3A\u4F60\u6D88\u8017\u7684\u84C4\u529B\u503C\uFF09\u3002\u7136\u540E\u4F60\u5C06\u7CFB\u7EDF\u9009\u62E9\u7684\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u6248\u201D\uFF08\u81F3\u591A\u4E3A4\uFF09\u3002\u2461\u4F60\u53EF\u4EE5\u5C06\u201C\u6248\u201D\u5982\u624B\u724C\u822C\u4F7F\u7528\u6216\u6253\u51FA\u3002",
  sbqiaomeng: "\u8DAB\u731B",
  sbqiaomeng_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u6709\u3016\u4E49\u4ECE\u3017\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u5F03\u7F6E\u53D7\u4F24\u89D2\u8272\u533A\u57DF\u91CC\u7684\u4E00\u5F20\u724C\u5E76\u6478\u4E00\u5F20\u724C\uFF1B\u2489\u83B7\u5F973\u70B9\u84C4\u529B\u503C\u3002",
  sb_luxun: "\u8C0B\u9646\u900A",
  sbqianxun: "\u8C26\u900A",
  sbqianxun_info: "\u5F53\u4E00\u5F20\u9526\u56CA\u724C\u5BF9\u4F60\u751F\u6548\u65F6\uFF0C\u82E5\u6B64\u724C\u540D\u672A\u8BB0\u5F55\u4E14\u4F60\u4E0D\u662F\u4F7F\u7528\u8005\uFF0C\u5219\u4F60\u8BB0\u5F55\u4E4B\uFF0C\u7136\u540E\u53EF\u5C06\u81F3\u591AX\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u6B64\u56DE\u5408\u7ED3\u675F\u65F6\u83B7\u5F97\uFF08X\u4E3A\u201C\u8C26\u900A\u201D\u8BB0\u5F55\u7684\u724C\u540D\u6570\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u79FB\u53BB\u4E00\u4E2A\u8BB0\u5F55\u7684\u724C\u540D\uFF0C\u82E5\u4E3A\u666E\u901A\u9526\u56CA\u724C\u5219\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u6B64\u724C\u3002",
  sblianying: "\u8FDE\u8425",
  sblianying_info: "\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u724C\u5806\u9876\u7684X\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u8FD9\u4E9B\u724C\u4EA4\u7ED9\u4EFB\u610F\u89D2\u8272\uFF08X\u4E3A\u4F60\u672C\u56DE\u5408\u5931\u53BB\u7684\u724C\u6570+1\uFF0C\u81F3\u591A\u4E3A5\uFF09\u3002",
  sb_jiaxu: "\u8C0B\u8D3E\u8BE9",
  sb_jiaxu_prefix: "\u8C0B",
  sbwansha: "\u5B8C\u6740",
  sbwansha_info: "\u2460\u4F60\u7684\u56DE\u5408\u5185\uFF0C\u4E0D\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\u7684\u5176\u4ED6\u89D2\u8272\u4E0D\u80FD\u4F7F\u7528\u3010\u6843\u3011\u3002\u2461\u6BCF\u8F6E\u9650\u4E24\u6B21\uFF0C\u4E00\u540D\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u5176\u624B\u724C\u5E76\u9009\u62E9\u5176\u4E2D\u96F6\u81F3\u4E09\u5F20\u724C\uFF08\u5176\u4ED6\u4EBA\u4E0D\u53EF\u89C1\uFF09\uFF0C\u7136\u540E\u5176\u9009\u62E9\u4E00\u9879\uFF1A1.\u4F60\u5C06\u8FD9\u4E9B\u724C\u5206\u914D\u7ED9\u4EFB\u610F\u540D\u4E0D\u4E3A\u5176\u7684\u89D2\u8272\uFF1B2.\u5176\u5F03\u7F6E\u9664\u8FD9\u4E9B\u724C\u4EE5\u5916\u7684\u724C\u3002",
  sbwansha_rewrite: "\u5B8C\u6740\xB7\u6539",
  sbwansha_rewrite_info: "\u2460\u4F60\u7684\u56DE\u5408\u5185\uFF0C\u4E0D\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\u7684\u5176\u4ED6\u89D2\u8272\u4E0D\u80FD\u4F7F\u7528\u3010\u6843\u3011\u3002\u2461\u6BCF\u8F6E\u9650\u4E24\u6B21\uFF0C\u4E00\u540D\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u5176\u624B\u724C\u5E76\u9009\u62E9\u5176\u533A\u57DF\u5185\u7684\u96F6\u81F3\u4E09\u5F20\u724C\uFF08\u5176\u4ED6\u4EBA\u4E0D\u53EF\u89C1\uFF09\uFF0C\u7136\u540E\u5176\u9009\u62E9\u4E00\u9879\uFF1A1.\u4F60\u5C06\u8FD9\u4E9B\u724C\u5206\u914D\u7ED9\u4EFB\u610F\u540D\u4E0D\u4E3A\u5176\u7684\u89D2\u8272\uFF1B2.\u5176\u5F03\u7F6E\u9664\u8FD9\u4E9B\u724C\u4EE5\u5916\u7684\u724C\u3002",
  sbluanwu: "\u4E71\u6B66",
  sbluanwu_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE4\u6240\u6709\u5176\u4ED6\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u5BF9\u8DDD\u79BB\u6700\u8FD1\uFF08\u6216\u4E4B\u4E00\uFF09\u7684\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1B\u2461\u5931\u53BB1\u70B9\u4F53\u529B\u3002\u4E00\u540D\u89D2\u8272\u56E0\u6B64\u5931\u53BB\u4F53\u529B\u540E\uFF0C\u4F60\u53EF\u4EE5\u4FEE\u6539\u3016\u5B8C\u6740\u3017\u6216\u8005\u3016\u5E37\u5E55\u3017\u3002",
  sbweimu: "\u5E37\u5E55",
  sbweimu_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u6210\u4E3A\u9ED1\u8272\u9526\u56CA\u724C\u7684\u76EE\u6807\u65F6\uFF0C\u53D6\u6D88\u4E4B\u3002",
  sbweimu_rewrite: "\u5E37\u5E55\xB7\u6539",
  sbweimu_rewrite_info: "\u9501\u5B9A\u6280\u3002\u2460\u5F53\u4F60\u6210\u4E3A\u9ED1\u8272\u9526\u56CA\u724C\u7684\u76EE\u6807\u65F6\uFF0C\u53D6\u6D88\u4E4B\u3002\u2461\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u4ECE\u5F03\u724C\u5806\u4E2D\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u9ED1\u8272\u9526\u56CA\u724C\u6216\u9632\u5177\u724C\u3002",
  sb_zhugejin: "\u8C0B\u8BF8\u845B\u747E",
  sb_zhugejin_prefix: "\u8C0B",
  sbhuanshi: "\u7F13\u91CA",
  sbhuanshi_info: "\u4E00\u540D\u89D2\u8272\u7684\u5224\u5B9A\u724C\u751F\u6548\u524D\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u53EF\u4EE5\u7528\u6B64\u724C\u4EE3\u66FF\u4E4B\u6216\u7528\u4E00\u5F20\u624B\u724C\u66FF\u6362\u4E4B\u3002",
  sbhuanshi_tag: "\u724C\u5806\u9876",
  sbhongyuan: "\u5F18\u63F4",
  sbhongyuan_info: "\u84C4\u529B\u6280\uFF081/3\uFF09\u3002\u4F60\u4E00\u6B21\u6027\u83B7\u5F97\u81F3\u5C11\u4E24\u5F20\u724C\u65F6\uFF0C\u53EF\u4EE5\u6D88\u80171\u70B9\u84C4\u529B\u503C\u5E76\u4EE4\u81F3\u591A\u4E24\u540D\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\uFF1B\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E00\u6B21\u6027\u5931\u53BB\u81F3\u5C11\u4E24\u5F20\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6D88\u80171\u70B9\u84C4\u529B\u503C\u4EE4\u5176\u6478\u4E24\u5F20\u724C\u3002",
  sbmingzhe: "\u660E\u54F2",
  sbmingzhe_info: "\u9501\u5B9A\u6280\uFF0C\u6BCF\u8F6E\u9650\u4E24\u6B21\uFF0C\u4F60\u4E8E\u56DE\u5408\u5916\u5931\u53BB\u724C\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF1A\u82E5\u5176\u6709\u84C4\u529B\u6280\uFF0C\u5176\u83B7\u5F971\u70B9\u84C4\u529B\u503C\uFF1B\u82E5\u4F60\u5931\u53BB\u7684\u724C\u4E2D\u6709\u975E\u57FA\u672C\u724C\uFF0C\u5176\u6478\u4E24\u5F20\u724C\u3002",
  sb_guojia: "\u8C0B\u90ED\u5609",
  sb_guojia_prefix: "\u8C0B",
  sbtiandu: "\u5929\u5992",
  sbtiandu_info: "\u8F6C\u6362\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u9633\uFF1A\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E24\u5F20\u624B\u724C\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u666E\u901A\u9526\u56CA\u724C\uFF1B\u9634\uFF1A\u4F60\u8FDB\u884C\u5224\u5B9A\u5E76\u83B7\u5F97\u5224\u5B9A\u724C\uFF0C\u7136\u540E\u82E5\u5224\u5B9A\u7ED3\u679C\u4E0E\u4F60\u672C\u5C40\u6E38\u620F\u56E0\u3016\u5929\u5992\u3017\u5F03\u7F6E\u7684\u724C\u82B1\u8272\u76F8\u540C\uFF0C\u4F60\u53D7\u52301\u70B9\u65E0\u6765\u6E90\u4F24\u5BB3\u3002",
  sbyiji: "\u9057\u8BA1",
  sbyiji_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u5C06\u81F3\u591A\u7B49\u91CF\u5F20\u624B\u724C\u4EA4\u7ED9\u4EFB\u610F\u540D\u5176\u4ED6\u89D2\u8272\u3002\u5F53\u4F60\u6BCF\u8F6E\u9996\u6B21\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u5C06\u81F3\u591A\u7B49\u91CF\u5F20\u724C\u4EA4\u7ED9\u4EFB\u610F\u540D\u5176\u4ED6\u89D2\u8272\u3002",
  sbyiji_info_identity: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u5C06\u8FD9\u4E9B\u724C\u4EA4\u7ED9\u4EFB\u610F\u540D\u5176\u4ED6\u89D2\u8272\u3002\u5F53\u4F60\u6BCF\u8F6E\u9996\u6B21\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u5C06\u8FD9\u4E9B\u724C\u4EA4\u7ED9\u4EFB\u610F\u540D\u5176\u4ED6\u89D2\u8272\u3002",
  sbyiji_info_doudizhu: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u5C06\u81F3\u591A\u7B49\u91CF\u5F20\u624B\u724C\u4EA4\u7ED9\u4EFB\u610F\u540D\u5176\u4ED6\u89D2\u8272\u3002\u5F53\u4F60\u6BCF\u8F6E\u9996\u6B21\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u5C06\u8FD9\u4E9B\u724C\u4EA4\u7ED9\u4EFB\u610F\u540D\u5176\u4ED6\u89D2\u8272\u3002",
  sb_zhangliao: "\u8C0B\u5F20\u8FBD",
  sb_zhangliao_prefix: "\u8C0B",
  sbtuxi: "\u7A81\u88AD",
  sbtuxi_info: "\u4F60\u7684\u56DE\u5408\u9650\u4E24\u6B21\uFF0C\u5F53\u4F60\u4E0D\u56E0\u6B64\u6280\u80FD\u83B7\u5F97\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u5C06\u5176\u4E2D\u4EFB\u610F\u5F20\u724C\u7F6E\u5165\u5F03\u724C\u5806\uFF0C\u7136\u540E\u83B7\u5F97\u81F3\u591AX\u540D\u5176\u4ED6\u89D2\u8272\u5404\u4E00\u5F20\u624B\u724C\uFF08X\u4E3A\u4F60\u4EE5\u6B64\u6CD5\u7F6E\u5165\u5F03\u724C\u5806\u7684\u724C\u6570\uFF09\u3002",
  //sbtuxi_info_identity: "你的回合限两次，当你不因此技能获得牌后，你可以将其中任意张牌置入弃牌堆，然后获得至多X名其他角色各一张手牌（X为你以此法置入弃牌堆的牌数）。",
  sbdengfeng: "\u767B\u950B",
  sbdengfeng_info: `\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5E76\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u4EE4\u5176\u83B7\u5F97\u5176\u88C5\u5907\u533A\u7684\u81F3\u591A\u4E24\u5F20\u724C\u3002\u2461\u4F60\u83B7\u5F97\u724C\u5806\u4E2D\u7684\u4E00\u5F20\u3010\u6740\u3011\u3002\u2462${get.poptip("rule_beishui")}\uFF1A\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002`,
  sb_guohuai: "\u8C0B\u90ED\u6DEE",
  sb_guohuai_prefix: "\u8C0B",
  sbjingce: "\u7CBE\u7B56",
  sbjingce_info: "\u9501\u5B9A\u6280\uFF0C\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\u6CA1\u6709\u201C\u7CBE\u7B56\u201D\u724C\uFF0C\u5219\u4F60\u6E05\u9664\u672A\u9A8C\u8BC1\u7684\u9884\u6D4B\u8BB0\u5F55\uFF0C\u7136\u540E\u5C06\u724C\u5806\u9876\u7684\u4E09\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u7CBE\u7B56\u201D\u724C\u3002\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u9884\u6D4B\u5C06\u83B7\u5F97\u8FD9\u4E9B\u201C\u7CBE\u7B56\u201D\u724C\u7684\u89D2\u8272\uFF08\u6216\u9884\u6D4B\u8FD9\u4E9B\u201C\u7CBE\u7B56\u201D\u724C\u4E0D\u88AB\u4EFB\u4F55\u89D2\u8272\u83B7\u5F97\uFF09\uFF0C\u7136\u540E\u6839\u636E\u9884\u6D4B\u987A\u5E8F\u5C06\u8FD9\u4E9B\u724C\u5206\u522B\u7F6E\u4E3A\u724C\u5806\u9876\u7684\u7B2C\u4E09/\u516D/\u4E5D\u5F20\u724C\uFF08\u82E5\u724C\u5806\u5269\u4F59\u724C\u6570\u4E0D\u8DB3\uFF0C\u5219\u5C06\u65E0\u6CD5\u8FBE\u5230\u7684\u724C\u6309\u9884\u6D4B\u987A\u5E8F\u7F6E\u4E8E\u724C\u5806\u5E95\uFF09\u3002\u82E5\u4F60\u9884\u6D4B\u6B63\u786E\uFF0C\u5219\u4F60\u5206\u522B\u64781/2/3\u5F20\u724C\u3002",
  sb_xiahouyuan: "\u8C0B\u590F\u4FAF\u6E0A",
  sb_xiahouyuan_prefix: "\u8C0B",
  sbshensu: "\u795E\u901F",
  sbshensu_info: "\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u5E76\u6267\u884C\u4EE5\u4E0B\u4EFB\u610F\u9879\uFF1A\u2460\u8DF3\u8FC7\u5224\u5B9A\u9636\u6BB5\u548C\u6478\u724C\u9636\u6BB5\uFF1B\u2461\u8DF3\u8FC7\u6478\u724C\u9636\u6BB5\u548C\u51FA\u724C\u9636\u6BB5\uFF1B\u2462\u8DF3\u8FC7\u51FA\u724C\u9636\u6BB5\u548C\u5F03\u724C\u9636\u6BB5\u3002\u4F60\u6BCF\u9009\u62E9\u4E00\u9879\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\uFF08\u8FDE\u7EED\u4F7F\u7528\u7684\u3010\u6740\u3011\u4E0D\u53EF\u6307\u5B9A\u76F8\u540C\u76EE\u6807\uFF1B\u82E5\u5BF9\u5E94\u9009\u9879\u5305\u542B\u51FA\u724C\u9636\u6BB5\uFF0C\u5219\u6B64\u3010\u6740\u3011\u4E0D\u53EF\u88AB\u54CD\u5E94\uFF09\u3002\u82E5\u4F60\u9009\u62E9\u7684\u9879\u4E2D\u5305\u542B\u91CD\u590D\u9636\u6BB5\uFF0C\u5219\u4F60\u5C06\u6B66\u5C06\u724C\u7FFB\u9762\u3002",
  sbzhengzi: "\u6574\u8F8E",
  sbzhengzi_info: "\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u9020\u6210\u7684\u4F24\u5BB3\u4E0D\u5C11\u4E8E\u4F60\u7684\u4F53\u529B\u503C\uFF0C\u5219\u4F60\u53EF\u4EE5\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u590D\u539F\u6B66\u5C06\u724C\u3002",
  sb_lvbu: "\u8C0B\u5415\u5E03",
  sb_lvbu_prefix: "\u8C0B",
  sbwushuang: "\u65E0\u53CC",
  sbwushuang_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u4F7F\u7528\u7684\u3010\u6740\u3011\u9700\u4E24\u5F20\u3010\u95EA\u3011\u624D\u80FD\u62B5\u6D88\uFF1B\u4E0E\u4F60\u8FDB\u884C\u3010\u51B3\u6597\u3011\u7684\u89D2\u8272\u6BCF\u6B21\u9700\u8981\u6253\u51FA\u4E24\u5F20\u3010\u6740\u3011\u3002\u2461\u6BCF\u56DE\u5408\u9650\u4E24\u6B21\uFF0C\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6216\u3010\u51B3\u6597\u3011\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u82E5\u53D7\u4F24\u89D2\u8272\u6CA1\u6709\u4F7F\u7528\u6216\u6253\u51FA\u8FC7\u3010\u6740\u3011\u6216\u3010\u95EA\u3011\u54CD\u5E94\u6B64\u724C\uFF0C\u5219\u6B64\u4F24\u5BB3+1\u3002",
  sbliyu: "\u5229\u9A6D",
  sbliyu_info: `\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u83B7\u5F97\u5176\u533A\u57DF\u5185\u81F3\u591A\u7B49\u540C\u4E8E\u4F24\u5BB3\u503C\u5F20\u724C\uFF0C\u7136\u540E\u5176\u6478\u7B49\u91CF\u5F20\u724C\u3002\u82E5\u4F60\u4E0E\u5176\u56E0\u6B64\u83B7\u5F97\u4E86\u5168\u90E8\u7C7B\u578B\u7684\u724C\uFF0C\u5176\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u4F60\u89C6\u4E3A\u5BF9\u5176\u6307\u5B9A\u7684\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011\uFF1B\u2461\u5176\u83B7\u5F97${get.poptip("wushuang")}\u76F4\u81F3\u5176\u56DE\u5408\u7ED3\u675F\u3002`,
  sb_zhuran: "\u8C0B\u6731\u7136",
  sb_zhuran_prefix: "\u8C0B",
  sbzhenwei: "\u9547\u56F4",
  sbzhenwei_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4E0E\u5176\u540C\u65F6\u9009\u62E9\u662F\u5426\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\u3002\u7136\u540E\u4F60\u53EF\u4EE5\u9009\u62E9\u81F3\u591AX\u9879\u6267\u884C\uFF08X\u4E3A\u4F60\u5F03\u7F6E\u724C\u5BF9\u6BD4\u5176\u5F03\u7F6E\u724C\u4E0D\u5C0F\u4E8E\u7684\u6761\u4EF6\u6570\uFF1A1.\u724C\u6570\uFF1B2.\u82B1\u8272\u6570\uFF1B3.\u7C7B\u522B\u6570\uFF09\uFF1A1.\u83B7\u5F971\u70B9\u62A4\u7532\uFF1B2.\u6478\u56DB\u5F20\u724C\uFF1B3.\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  sbheyuan: "\u5408\u63F4",
  sbheyuan_info: `\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u89D2\u8272\u5E76\u5F03\u7F6EX\u5F20\u724C\uFF08X\u4E3A\u4F60\u4E0A\u6B21\u53D1\u52A8${get.poptip("sbzhenwei")}\u65F6\u5F03\u7F6E\u7684\u724C\u6570\uFF09\uFF0C\u4EE4\u5176\u6267\u884C${get.poptip("sbzhenwei")}\u6700\u540E\u6267\u884C\u7684\u4E00\u9879\uFF0C\u4E14\u6B64\u540E\u4F60\u5BF9\u9664\u5176\u4EE5\u5916\u7684\u89D2\u8272\u53D1\u52A8${get.poptip("sbzhenwei")}\u65F6\uFF0C\u8BE5\u89D2\u8272\u53EF\u4EE5\u540C\u65F6\u5F03\u7F6E\u724C\uFF08\u8FD9\u4E9B\u724C\u5728\u201C\u9547\u56F4\u201D\u6BD4\u8F83\u6761\u4EF6\u65F6\u7B97\u4F5C\u4F60\u5F03\u7F6E\u7684\u724C\uFF09\u3002`
};
const characterTitles = {
  //sb_chentai: "",
  sb_zhuran: "\u4E34\u5371\u80C6\u5B9A",
  sp_yangwan: "\u8FF7\u8BA1\u60D1\u5FC3",
  liucheng: "\u6CE3\u68A7\u7684\u6E58\u5973",
  sb_huangzhong: "\u6CA1\u91D1\u94E9\u7FBD",
  sb_huaxiong: "\u8DCB\u6248\u96C4\u72EE",
  sb_yujin: "\u5A01\u4E25\u6BC5\u91CD",
  sb_lvmeng: "\u82CD\u6C5F\u4E00\u7B20",
  sb_sunshangxiang: "\u9A84\u8C6A\u660E\u4FCF",
  sb_sunquan: "\u6C5F\u4E1C\u5927\u5E1D",
  sb_huanggai: "\u8F7B\u8EAB\u4E3A\u56FD",
  sb_zhouyu: "\u6C5F\u6DEE\u4E4B\u6770",
  sb_caoren: "\u56FA\u82E5\u91D1\u6C64",
  sb_xiahoushi: "\u71D5\u8BED\u5462\u5583",
  sb_zhangjiao: "\u9A71\u96F7\u63A3\u7535",
  sb_caocao: "\u9B4F\u6B66\u5927\u5E1D",
  sb_zhenji: "\u8584\u5E78\u5E7D\u5170",
  sb_ganning: "\u5174\u738B\u5B9A\u9738",
  sb_machao: "\u963B\u620E\u8D1F\u52C7",
  sb_xuhuang: "\u5F84\u884C\u8F7D\u8F8E",
  sb_zhangfei: "\u4E49\u4ED8\u6843\u56ED",
  sb_zhaoyun: "\u4E03\u8FDB\u4E03\u51FA",
  sb_liubei: "\u96C4\u624D\u76D6\u4E16",
  sb_jiangwei: "\u89C1\u5371\u6388\u547D",
  sb_fazheng: "\u7ECF\u5B66\u601D\u8C0B",
  sb_chengong: "\u521A\u76F4\u58EE\u70C8",
  sb_yuanshao: "\u9AD8\u8D35\u7684\u540D\u95E8",
  sb_diaochan: "\u79BB\u95F4\u8BA1",
  sb_pangtong: "\u94C1\u7D22\u8FDE\u821F",
  sb_sunce: "\u6C5F\u4E1C\u7684\u5C0F\u9738\u738B",
  sb_daqiao: "\u56FD\u8272\u82B3\u534E",
  sb_liubiao: "\u8346\u8944\u9738\u4E3B",
  sb_zhurong: "\u91CE\u6027\u7684\u5973\u738B",
  sb_menghuo: "\u5357\u86EE\u738B",
  sb_zhanghe: "\u6599\u654C\u673A\u5148",
  sb_yl_luzhi: "\u56FD\u4E4B\u6862\u5E72",
  sb_xiaoqiao: "\u77EB\u60C5\u4E4B\u82B1",
  sb_sp_zhugeliang: "\u5FE0\u6B66\u4FAF",
  sb_huangyueying: "\u8DB3\u667A\u591A\u8C0B",
  sb_guanyu: "\u5173\u5723\u5E1D\u541B",
  sb_caopi: "\u9B4F\u6587\u5E1D",
  sb_xunyu: "\u738B\u4F50\u4E4B\u624D",
  sb_xiahoudun: "\u72EC\u773C\u7684\u7F57\u5239",
  sb_gaoshun: "\u653B\u65E0\u4E0D\u514B",
  sb_handang: "\u77F3\u57CE\u4FAF",
  sb_gongsunzan: "\u52B2\u9547\u5E7D\u571F",
  sb_luxun: "\u5112\u751F\u96C4\u624D",
  sb_jiaxu: "\u8BA1\u6DF1\u4F3C\u6D77",
  sb_zhugejin: "\u624D\u7337\u8574\u501F",
  sb_guojia: "\u5949\u5DF1\u4F50\u541B",
  sb_zhangliao: "\u53E4\u4E4B\u53EC\u864E",
  sb_guohuai: "\u5782\u95EE\u79E6\u96CD",
  sb_xiahouyuan: "\u864E\u6B65\u5173\u53F3",
  sb_lvbu: "\u5B87\u5185\u65E0\u53CC"
};
const characterIntro = {};
const characterFilters = {};
const dynamicTranslates = {
  sbkeji(player) {
    return "\u2460\u51FA\u724C\u9636\u6BB5" + (player.storage.sbkeji ? "" : "\u5404") + "\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1.\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u83B7\u5F971\u70B9\u62A4\u7532\uFF1B2.\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u83B7\u5F972\u70B9\u62A4\u7532\u3002\u2461\u4F60\u7684\u624B\u724C\u4E0A\u9650+X\uFF08X\u4E3A\u4F60\u7684\u62A4\u7532\u6570\uFF09\u3002\u2462\u82E5\u4F60\u4E0D\u4E3A\u6B63\u5728\u7ED3\u7B97\u6FD2\u6B7B\u6D41\u7A0B\u7684\u89D2\u8272\uFF0C\u4F60\u4E0D\u80FD\u4F7F\u7528\u3010\u6843\u3011\u3002";
  },
  sblongdan(player) {
    if (player.hasSkill("sblongdan_mark", null, null, false)) {
      return "\u84C4\u529B\u6280\uFF081/3\uFF09\u3002\u2460\u4F60\u53EF\u4EE5\u6D88\u80171\u70B9\u84C4\u529B\u503C\uFF0C\u5C06\u4E00\u5F20\u57FA\u672C\u724C\u5F53\u505A\u4EFB\u610F\u57FA\u672C\u724C\u4F7F\u7528\u6216\u6253\u51FA\uFF0C\u7136\u540E\u82E5\u4F60\u4EE5\u6B64\u6CD5\u4F7F\u7528\u724C\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002\u2461\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u83B7\u5F971\u70B9\u84C4\u529B\u503C\u3002";
    }
    return "\u84C4\u529B\u6280\uFF081/3\uFF09\u3002\u2460\u4F60\u53EF\u4EE5\u6D88\u80171\u70B9\u84C4\u529B\u503C\uFF0C\u5C06\u3010\u6740\u3011\u5F53\u505A\u3010\u95EA\u3011\u6216\u5C06\u3010\u95EA\u3011\u5F53\u505A\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA\uFF0C\u7136\u540E\u82E5\u4F60\u4EE5\u6B64\u6CD5\u4F7F\u7528\u724C\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002\u2461\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u83B7\u5F971\u70B9\u84C4\u529B\u503C\u3002";
  },
  sblianhuan(player) {
    var str = "\u2460\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u91CD\u94F8\u4E00\u5F20\u2663\u624B\u724C\u3002\u2461\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u2663\u624B\u724C\u5F53\u3010\u94C1\u7D22\u8FDE\u73AF\u3011\u4F7F\u7528\u3002";
    if (!player.storage.sblianhuan) {
      str += "\u2462\u5F53\u4F60\u4F7F\u7528\u3010\u94C1\u7D22\u8FDE\u73AF\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u5F53\u6B64\u724C\u6307\u5B9A\u7B2C\u4E00\u4E2A\u76EE\u6807\u540E\uFF0C\u4F60\u968F\u673A\u5F03\u7F6E\u6BCF\u540D\u4E0D\u5904\u4E8E\u8FDE\u73AF\u72B6\u6001\u7684\u76EE\u6807\u89D2\u8272\u4E00\u5F20\u624B\u724C\u3002";
    } else {
      str += "\u2462\u5F53\u4F60\u4F7F\u7528\u3010\u94C1\u7D22\u8FDE\u73AF\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u989D\u5916\u6307\u5B9A\u4EFB\u610F\u540D\u89D2\u8272\u4E3A\u76EE\u6807\u3002\u2463\u5F53\u4F60\u4F7F\u7528\u3010\u94C1\u7D22\u8FDE\u73AF\u3011\u6307\u5B9A\u7B2C\u4E00\u4E2A\u76EE\u6807\u540E\uFF0C\u4F60\u968F\u673A\u5F03\u7F6E\u6BCF\u540D\u4E0D\u5904\u4E8E\u8FDE\u73AF\u72B6\u6001\u7684\u76EE\u6807\u89D2\u8272\u4E00\u5F20\u624B\u724C\u3002";
    }
    return str;
  },
  sbjiang(player) {
    var str = "\u2460\u5F53\u4F60\u4F7F\u7528\u3010\u51B3\u6597\u3011\u6216\u7EA2\u8272\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u6216\u5F53\u4F60\u6210\u4E3A\u3010\u51B3\u6597\u3011\u6216\u7EA2\u8272\u3010\u6740\u3011\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002\u2461\u5F53\u4F60\u4F7F\u7528\u3010\u51B3\u6597\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u989D\u5916\u6307\u5B9A\u4E00\u540D\u76EE\u6807\uFF0C\u7136\u540E\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002\u2462\u51FA\u724C\u9636\u6BB5\u9650";
    if (player.countMark("sbjiang")) {
      str += "X\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u6240\u6709\u624B\u724C\u5F53\u3010\u51B3\u6597\u3011\u4F7F\u7528\uFF08X\u4E3A\u573A\u4E0A\u5176\u4ED6\u5434\u52BF\u529B\u89D2\u8272\u6570+1\uFF09\u3002";
    } else {
      str += "\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u6240\u6709\u624B\u724C\u5F53\u3010\u51B3\u6597\u3011\u4F7F\u7528\u3002";
    }
    return str;
  },
  sbzhenliang(player) {
    const bool = player.storage.sbzhenliang;
    let yang = "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6EX\u5F20\u4E0E\u201C\u4EFB\u201D\u989C\u8272\u76F8\u540C\u7684\u724C\u5E76\u5BF9\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF08X\u4E3A\u4F60\u4E0E\u5176\u4F53\u529B\u503C\u4E4B\u5DEE\u4E14X\u81F3\u5C11\u4E3A1\uFF09", yin = "\u4F60\u7684\u56DE\u5408\u5916\uFF0C\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u6216\u6253\u51FA\u724C\u7ED3\u7B97\u5B8C\u6210\u540E\uFF0C\u82E5\u6B64\u724C\u4E0E\u201C\u4EFB\u201D\u7C7B\u522B\u76F8\u540C\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u81F3\u591A\u4E24\u540D\u89D2\u8272\u5404\u6478\u4E24\u5F20\u724C";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\u3002", end = "\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  sbwansha(player) {
    const storage = player.storage.sbwansha;
    var str = "\u2460\u4F60\u7684\u56DE\u5408\u5185\uFF0C\u4E0D\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\u7684\u5176\u4ED6\u89D2\u8272\u4E0D\u80FD\u4F7F\u7528\u3010\u6843\u3011\u3002\u2461\u6BCF\u8F6E\u9650\u4E24\u6B21\uFF0C\u4E00\u540D\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u5176\u624B\u724C\u5E76\u9009\u62E9\u5176";
    str += storage ? "\u533A\u57DF\u5185\u7684" : "\u4E2D";
    str += "\u96F6\u81F3\u4E09\u5F20\u724C\uFF08\u5176\u4ED6\u89D2\u8272\u4E0D\u53EF\u89C1\uFF09\uFF0C\u7136\u540E\u5176\u9009\u62E9\u4E00\u9879\uFF1A1.\u4F60\u5C06\u8FD9\u4E9B\u724C\u5206\u914D\u7ED9\u4EFB\u610F\u540D\u4E0D\u4E3A\u5176\u7684\u89D2\u8272\uFF1B2.\u5176\u5F03\u7F6E\u9664\u8FD9\u4E9B\u724C\u4EE5\u5916\u7684\u724C\u3002";
    return str;
  },
  sbweimu(player) {
    const storage = player.storage.sbweimu;
    var str = "\u9501\u5B9A\u6280\u3002";
    str += storage ? "\u2460" : "";
    str += "\u5F53\u4F60\u6210\u4E3A\u9ED1\u8272\u9526\u56CA\u724C\u7684\u76EE\u6807\u65F6\uFF0C\u53D6\u6D88\u4E4B\u3002";
    if (storage) {
      str += "\u2461\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u4ECE\u5F03\u724C\u5806\u4E2D\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u9ED1\u8272\u9526\u56CA\u724C\u6216\u9632\u5177\u724C\u3002";
    }
    return str;
  },
  sbtiandu(player) {
    const bool = player.storage.sbtiandu;
    let yang = "\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E24\u5F20\u624B\u724C\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u666E\u901A\u9526\u56CA\u724C", yin = "\u4F60\u8FDB\u884C\u5224\u5B9A\u5E76\u83B7\u5F97\u5224\u5B9A\u724C\uFF0C\u7136\u540E\u82E5\u5224\u5B9A\u7ED3\u679C\u4E0E\u4F60\u672C\u5C40\u6E38\u620F\u56E0\u3016\u5929\u5992\u3017\u5F03\u7F6E\u7684\u724C\u82B1\u8272\u76F8\u540C\uFF0C\u4F60\u53D7\u52301\u70B9\u65E0\u6765\u6E90\u4F24\u5BB3";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\u3002\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C", end = "\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  }
};
const voices = {
  "#sbzhenwei1": "\u543E\u5203\u672A\u6298\uFF0C\u5BB6\u56FD\u4E0D\u5815\uFF01",
  "#sbzhenwei2": "\u7EB5\u9B4F\u519B\u767E\u4E07\uFF0C\u96BE\u64BC\u543E\u5BF8\u571F\uFF01",
  "#sbheyuan1": "\u627C\u5B88\u6DBF\u4E61\u8981\u9053\uFF0C\u4F11\u6559\u5218\u5907\u897F\u9041\u3002",
  "#sbheyuan2": "\u6614\u64D2\u5173\u7FBD\u4E8E\u4E34\u6CAE\uFF0C\u4ECA\u5F53\u7F1A\u5218\u5907\u4E8E\u5937\u9675\u3002",
  "#sb_zhuran:die": "\u7CAE\u5C3D\u6740\u9A6C\uFF0C\u9A6C\u5C3D\u98DF\u9769\uFF0C\u4F46\u6709\u6B7B\u65E0\u964D\u8033\u3002",
  "#sbwushuang1": "\u5C0F\u513F\u4F55\u5F80\uFF1F\u4E0E\u67D0\u518D\u6218\u4E00\u573A\uFF01",
  "#sbwushuang2": "\u8FD9\u719F\u6089\u7684\u529B\u91CF\uFF0C\u672C\u8BE5\u7531\u6211\u638C\u63A7\u3002",
  "#sbwushuang3": "\u9EC4\u53E3\u7AD6\u5B50\uFF0C\u4F55\u6562\u6311\u8845\u4E8E\u6211\u3002",
  "#sbwushuang4": "\u54FC\uFF0C\u6559\u6C5D\u6467\u8EAB\u88C2\u80C6\uFF0C\u9B42\u98DE\u9B44\u8361\uFF01",
  "#sbwushuang5": "\u54C8\u54C8\u54C8\u54C8\uFF0C\u6211\u8FD9\u753B\u621F\u6ECB\u5473\u5982\u4F55\uFF1F",
  "#sbwushuang6": "\u65E0\u53CC\u4E4B\u529B\uFF0C\u5C82\u662F\u5C14\u7B49\u53EF\u6321\uFF1F",
  "#sbliyu1": "\u67D0\u5C82\u4E3A\u6B64\u7B49\u5C0F\u5229\u6240\u52A8\u3002",
  "#sbliyu2": "\u65E0\u5229\u4E0D\u4E89\uFF0C\u6709\u5229\u4E43\u884C\u3002",
  "#sbliyu3": "\u6C5D\u547D\u4EF7\u503C\u5343\u91D1\uFF0C\u6B64\u4E8B\u4E0D\u5F97\u4E0D\u884C\u3002",
  "#sbliyu4": "\u4ECA\u65E5\uFF0C\u5F53\u4E0E\u6C5D\u4E00\u51B3\u751F\u6B7B\u3002",
  "#sbliyu5": "\u543E\u5929\u4E0B\u65E0\u654C\uFF0C\u4ECA\u65E5\u600E\u4F1A\u5982\u6B64\uFF1F",
  "#sb_lvbu:die": "\u5E03\u4E3A\u9636\u4E0B\u56DA\uFF0C\u5144\u4E3A\u6BBF\u4E0A\u5BA2\uFF0C\u4F55\u4E0D\u4E00\u8A00\u76F8\u6551\uFF1F",
  "#sbshensu1": "\u5175\u8D35\u51FA\u5947\uFF0C\u5148\u593A\u8005\u80DC\u3002",
  "#sbshensu2": "\u8BF8\u5C06\u5C82\u4E0D\u95FB\u5175\u8D35\u795E\u901F\u4E4E\uFF1F",
  "#sbzhengzi1": "\u6574\u519B\u6DF1\u5792\uFF0C\u5907\u4EE5\u5F85\u654C\u3002",
  "#sbzhengzi2": "\u6574\u7532\u7F2E\u5175\uFF0C\u4EE5\u4E58\u5176\u655D\u3002",
  "#sb_xiahouyuan:die": "\u82E5\u975E\u4E2D\u5176\u5978\u8BA1\uFF0C\u543E\u5C82\u4F1A\u547D\u4E27\u8D3C\u624B\uFF1F",
  "#sbtuxi1": "\u6210\u8D25\u4E4B\u673A\uFF0C\u5728\u6B64\u4E00\u6218\uFF0C\u8BF8\u541B\u4F55\u7591\uFF01",
  "#sbtuxi2": "\u53CA\u654C\u672A\u5408\uFF0C\u6298\u5176\u76DB\u52BF\uFF0C\u4EE5\u5B89\u4F17\u5FC3\uFF01",
  "#sbdengfeng1": "\u64D2\u6743\u8986\u5434\uFF0C\u4ECA\u4FBF\u5F97\u6210\u6240\u613F\uFF0C\u4F17\u5C06\u4E14\u594B\u529B\u4E00\u6218\uFF01",
  "#sbdengfeng2": "\u7518\u51CC\u4E4B\u6D41\uFF0C\u4F55\u53EF\u963B\u6211\u4E4B\u653B\u52BF\uFF01",
  "#sb_zhangliao:die": "\u965B\u4E0B\u4EB2\u4E34\u95EE\u75BE\uFF0C\u81E3\u8BDA\u60F6\u8BDA\u6050\u3002",
  "#sbtiandu1": "\u987A\u5E94\u5929\u547D\uFF0C\u5373\u4E3A\u5927\u9053\u6240\u5F52\u3002",
  "#sbtiandu2": "\u8BA1\u9AD8\u4E8E\u4EBA\uFF0C\u4E3A\u5929\u6240\u5992\u2026\u2026",
  "#sbyiji1": "\u8EAB\u4E0D\u80FD\u5F81\u4F10\uFF0C\u6B64\u8BA1\u6216\u53EF\u8944\u541B\u592A\u5E73\uFF01",
  "#sbyiji2": "\u6B64\u8EAB\u8D74\u9EC4\u6CC9\uFF0C\u671B\u660E\u516C\u89C1\u8BA1\u5982\u6664\u3002",
  "#sb_guojia:die": "\u8499\u5929\u6240\u53EC\uFF0C\u5609\u5148\u53BB\u77E3\uFF0C\u54B3\u54B3\u54B3\u2026\u2026",
  "#sbhuanshi1": "\u6D4E\u5371\u4EE5\u4EC1\uFF0C\u6CFD\u56FD\u751F\u6625\u3002",
  "#sbhuanshi2": "\u8C0F\u800C\u4E0D\u72AF\uFF0C\u6B63\u800C\u4E0D\u6BC5\u3002",
  "#sbhongyuan1": "\u820D\u5DF1\u4EE5\u79C1\uFF0C\u63F4\u541B\u4E4B\u5371\u6025\uFF01",
  "#sbhongyuan2": "\u8EAB\u4E3A\u8424\u706B\u4E4B\u5149\uFF0C\u4EA6\u5F53\u7167\u4E8E\u5929\u4E0B\uFF01",
  "#sbmingzhe1": "\u4E8B\u4E8B\u4E0D\u6C42\u6210\u529F\uFF0C\u4F46\u6C42\u5C3D\u5584\u5C3D\u5168\u3002",
  "#sbmingzhe2": "\u660E\u53EF\u67E5\u5192\u8FDB\u4E4B\u5931\uFF0C\u54F2\u4EE5\u907F\u9669\u8E81\u4E4B\u6027\u3002",
  "#sb_zhugejin:die": "\u541B\u81E3\u76F8\u6258\uFF0C\u751F\u6B7B\u4E0D\u6E1D\u2026\u2026",
  "#sbgongqi1": "\u654C\u5BC7\u9996\u7EA7\uFF0C\u4E14\u770B\u543E\u4E00\u7BAD\u53D6\u4E4B\u3002",
  "#sbgongqi2": "\u672B\u5C06\u5C24\u5584\u9A91\u5C04\uFF0C\u4ECA\u793A\u4E8E\u4E3B\u516C\u4E00\u89C2\u3002",
  "#sbjiefan1": "\u4E00\u7BAD\u53EF\u89E3\u4E4B\u4E8B\uFF0C\u4F55\u4F7F\u516C\u5FE7\u70E6\u81F3\u6B64\u3002",
  "#sbjiefan2": "\u8D3C\u76DB\u4E0D\u754F\u60E7\uFF0C\u6709\u543E\u89E3\u70E6\u8425\u3002",
  "#sb_handang:die": "\u543E\u5B50\u96BE\u582A\u5927\u7528\uFF0C\u4E3B\u516C\uFF0C\u52FF\u4EE5\u91CD\u4EFB\u76F8\u6258\u2026\u2026",
  "#sbqiaomeng1": "\u89C2\u4ECA\u5929\u4E0B\uFF0C\u4F55\u6709\u6211\u4E49\u4ECE\u4E4B\u654C\u3002",
  "#sbqiaomeng2": "\u4F17\u5C06\u5F81\u6218\u6240\u5F97\uFF0C\u7686\u4E3A\u6C5D\u7B49\u6240\u6709\u3002",
  "#sbyicong1": "\u5C14\u7B49\u6027\u547D\uFF0C\u7686\u5728\u543E\u7532\u9A91\u4E4B\u95F4\u3002",
  "#sbyicong2": "\u56F4\u4EE5\u75B2\u654C\uFF0C\u4E0D\u505A\u65E0\u8C13\u4E4B\u6218\u3002",
  "#sb_gongsunzan:die": "\u79F0\u96C4\u534A\u751F\uFF0C\u5C82\u53EF\u4E3A\u4ED6\u4EBA\u4FD8\u864F\uFF0C\u554A\u554A\u554A\u2026\u2026",
  "#sbwansha1": "\u4E16\u4EBA\u7686\u884C\u6B8A\u9014\uFF0C\u4E8E\u6B7B\u4EA6\u6709\u540C\u5F52\uFF01",
  "#sbwansha2": "\u4E5D\u5E7D\u6CC9\u4E0B\uFF0C\u662F\u4F60\u6700\u597D\u7684\u5F52\u5BBF\u3002",
  "#sbluanwu1": "\u964D\u5219\u4EFB\u4EBA\u9C7C\u8089\uFF0C\u7AED\u6218\u6216\u53EF\u4FDD\u751F\uFF01",
  "#sbluanwu2": "\u4E00\u5C06\u529F\u6210\u9700\u4E07\u9AA8\uFF0C\u4F55\u59A8\u591A\u6DFB\u6B64\u4E00\u57CE\uFF01",
  "#sbluanwu3": "\u4EBA\u4E4B\u9053\uFF0C\u635F\u4E0D\u8DB3\u4EE5\u5949\u6709\u4F59\uFF01",
  "#sbluanwu4": "\u5BD2\u70DF\u8D77\u4E8E\u673D\u6728\uFF0C\u767D\u9AA8\u4EA6\u53EF\u751F\u82B1\uFF01",
  "#sbweimu1": "\u6267\u68CB\u4E4B\u4EBA\uFF0C\u4E0D\u53EF\u5165\u5C40\u8005\u5171\u8BBA\uFF01",
  "#sbweimu2": "\u4E16\u6709\u5343\u4E07\u95E8\u6CD5\uFF0C\u4E0E\u6211\u5747\u65E0\u7EA0\u845B\u3002",
  "#sbweimu3": "\u65B9\u5706\u4E4B\u95F4\uFF0C\u53C2\u900F\u5929\u5730\u4E07\u7269\u5FC3\uFF01",
  "#sbweimu4": "\u5E10\u524D\u72EC\u77E5\u5F62\u8868\uFF0C\u5E55\u540E\u53EF\u89C1\u4EBA\u5FC3\uFF01",
  "#sb_jiaxu:die": "\u8E3D\u8E3D\u9EC4\u6CC9\uFF0C\u4E0E\u543E\u884C\u4E16\u53C8\u6709\u4F55\u5F02\uFF1F",
  "#sbqianxun1": "\u867D\u6709\u6208\u77DB\u4E4B\u523A\uFF0C\u4E0D\u5982\u606D\u4FED\u4E4B\u5229\u4E5F\u3002",
  "#sbqianxun2": "\u8D24\u8005\u4EFB\u91CD\u800C\u884C\u606D\uFF0C\u77E5\u8005\u529F\u5927\u800C\u8F9E\u987A\u3002",
  "#sblianying1": "\u8700\u8425\u8FDE\u7EF5\u767E\u91CC\uFF0C\u6B63\u5F85\u543E\u71CE\u539F\u4E00\u70AC\uFF01",
  "#sblianying2": "\u8700\u519B\u865A\u5B9E\u5DF2\u77E5\uFF0C\u543E\u7B49\u4E0D\u65E5\u4FBF\u7834\u4E5F\u3002",
  "#sb_luxun:die": "\u5FC3\u6DE4\u5C82\u5BB9\u6709\u6C61\uFF0C\u4ECA\u552F\u4EE5\u6B7B\u81EA\u8BC1\u2026\u2026",
  "#sbxianzhen1": "\u9677\u9635\u8425\u4E2D\uFF0C\u7686\u662F\u4EE5\u4E00\u654C\u767E\u4E4B\u58EB\uFF01",
  "#sbxianzhen2": "\u519B\u4EE4\u65E2\u51FA\uFF0C\u4F7F\u547D\u5FC5\u5B8C\uFF01",
  "#sbjinjiu1": "\u519B\u89C4\u4E25\u6212\uFF0C\u4E0D\u5BB9\u7A0D\u7EB5\u5F62\u9AB8\uFF01",
  "#sbjinjiu2": "\u9EC4\u6C64\u4E71\u519B\u8BEF\u4E8B\uFF0C\u4E0D\u53EF\u4E0D\u7981\uFF01",
  "#sb_gaoshun:die": "\u5B81\u4E3A\u65AD\u5934\u9B3C\uFF0C\u4E0D\u5F53\u53D7\u964D\u864F\u2026\u2026",
  "#sbganglie1": "\u4E00\u519B\u4E4B\u5E05\uFF0C\u5C82\u60E7\u6697\u7BAD\u4E4B\u4F24\u3002",
  "#sbganglie2": "\u5B81\u9668\u6C99\u573A\uFF0C\u4E0D\u5BB9\u6298\u6094\u3002",
  "#sbqingjian1": "\u5982\u4ECA\u4E71\u4E16\uFF0C\u8FD8\u662F\u5F53\u4EE5\u4FED\u6CBB\u519B\u3002",
  "#sbqingjian2": "\u6D6E\u5962\u4E4B\u4E3E\uFF0C\u975E\u662F\u6B63\u9053\u3002",
  "#sb_xiahoudun:die": "\u6025\u653B\u76F2\u8FDB\uFF0C\u5B9E\u662F\u6709\u6127\u4E1E\u76F8\u2026\u2026",
  "#sbquhu1": "\u9A71\u4ED6\u5C71\u4E4B\u864E\uFF0C\u6297\u8FD1\u8EAB\u4E4B\u8C7A\u3002",
  "#sbquhu2": "\u5F15\u72FC\u55B0\u864E\uFF0C\u5F85\u864E\u541E\u72FC\u3002",
  "#sbjieming1": "\u5B88\u8A93\u5FC3\u4E4B\u8282\uFF0C\u8FBE\u767E\u91CC\u4E4B\u547D\u3002",
  "#sbjieming2": "\u6210\u4F50\u738B\u5B9A\u7B56\u4E4B\u529F\uFF0C\u5B88\u6B89\u56FD\u5FD8\u8EAB\u4E4B\u8282\u3002",
  "#sb_xunyu:die": "\u5317\u98CE\u5316\u738B\u5883\uFF0C\u7A7A\u8426\u8340\u4EE4\u9999\u2026\u2026",
  "#sbxingshang1": "\u7EB5\u662F\u8EAB\u6B7B\uFF0C\u4ECD\u8981\u4E3A\u6211\u6240\u7528\u3002",
  "#sbxingshang2": "\u6C5D\u4E5D\u6CC9\u4E4B\u4E0B\uFF0C\u5B9A\u4F1A\u611F\u6715\u4E4B\u60C5\u3002",
  "#sbfangzhu1": "\u6218\u8D25\u800C\u964D\uFF0C\u8FB1\u6211\u56FD\u5A01\uFF0C\u5C82\u80FD\u8F7B\u9976\uFF01",
  "#sbfangzhu2": "\u6B64\u7B49\u8FC7\u9519\uFF0C\u4E0D\u6740\u5DF2\u662F\u627F\u4E86\u6715\u6069\u3002",
  "#sbsongwei1": "\u6C5F\u5C71\u9526\u7EE3\uFF0C\u5C3D\u5728\u6715\u624B\u3002",
  "#sbsongwei2": "\u6210\u529F\u5EFA\u4E1A\uFF0C\u626C\u6211\u9B4F\u5A01\u3002",
  "#sb_caopi:die": "\u5927\u9B4F\u5982\u4F55\u8E0F\u7834\u5434\u8700\uFF0C\u5C31\u5168\u770B\u53E1\u513F\u4E86\u2026\u2026",
  "#sbwusheng1": "\u5343\u519B\u65A9\u5C06\u800C\u56DE\uFF0C\u4E8E\u67D0\u53C8\u6709\u4F55\u96BE\uFF1F",
  "#sbwusheng2": "\u5173\u67D0\u65E2\u51FA\uFF0C\u654C\u5C06\u5B9A\u7686\u62AB\u9761\u3002",
  "#sbwusheng3": "\u5BF9\u654C\u5C82\u9075\u4E00\u62DB\u4E00\u5F0F\uFF01",
  "#sbyijue1": "\u627F\u541B\u4E4B\u6069\uFF0C\u4ECA\u65E5\u5C3D\u62A5\u3002",
  "#sbyijue2": "\u4E0B\u6B21\u6C99\u573A\u76F8\u89C1\uFF0C\u5173\u67D0\u5B9A\u4E0D\u7559\u60C5\u3002",
  "#sb_guanyu:die": "\u5927\u54E5\uFF0C\u7FFC\u5FB7\uFF0C\u6765\u751F\u518D\u4E8E\u6843\u56ED\uFF0C\u8BBA\u8C6A\u60C5\u58EE\u5FD7\u2026\u2026",
  "#sbjizhi1": "\u89E3\u4E4B\u6709\u4E07\u6CD5\uFF0C\u543E\u72EC\u5F97\u5343\u8BA1\u3002",
  "#sbjizhi2": "\u6167\u601D\u4E07\u5343\uFF0C\u4EE5\u6210\u6211\u4E4B\u6240\u60F3\u3002",
  "#sbqicai1": "\u4F9D\u6211\u6B64\u8BA1\uFF0C\u4FBF\u53EF\u7834\u4E4B\u3002",
  "#sbqicai2": "\u4EE5\u6B64\u65E0\u7528\u4E4B\u7269\uFF0C\u6362\u5F97\u9526\u56CA\u5999\u8BA1\u3002",
  "#sb_huangyueying:die": "\u4F55\u65E5\u5317\u5E73\u4E2D\u539F\uFF0C\u592B\u541B\u518D\u8FD4\u9686\u4E2D\u2026\u2026",
  "#sbhuoji1": "\u533A\u533A\u6C49\u8D3C\uFF0C\u600E\u6321\u5929\u706B\u4E4B\u5A01\uFF1F",
  "#sbhuoji2": "\u5C31\u8BA9\u6B64\u706B\uFF0C\u518D\u5174\u708E\u6C49\u56FD\u795A\u3002",
  "#sbhuoji3": "\u543E\u867D\u6709\u529F\uFF0C\u7136\u7EC8\u9006\u5929\u547D\u554A\u3002",
  "#sbkanpo1": "\u77E5\u6C5D\u6B32\u884C\u6B64\u8BA1\uFF0C\u6545\u5DF2\u5F85\u4E4B\u4E45\u77E3\u3002",
  "#sbkanpo2": "\u9759\u601D\u654C\u8C0B\uFF0C\u4EE5\u51FA\u5E94\u5BF9\u4E4B\u7B56\u3002",
  "#sb_sp_zhugeliang:die": "\u7EB5\u5177\u5730\u5229\uFF0C\u4E0D\u5F97\u5929\u65F6\u4EA6\u96BE\u80DC\u4E5F\u2026\u2026",
  "#sbqiaobian1": "\u5C06\u8BA1\u5C31\u8BA1\uFF0C\u53D8\u593A\u80DC\u673A\u3002",
  "#sbqiaobian2": "\u56E0\u52BF\u800C\u53D8\uFF0C\u5219\u53EF\u5F15\u52BF\u800C\u4E3A\u3002",
  "#sbliaoshi1": "\u80FD\u800C\u793A\u4E4B\u4E0D\u80FD\uFF0C\u7528\u800C\u793A\u4E4B\u4E0D\u7528\u3002",
  "#sbliaoshi2": "\u6B32\u653B\u5176\u4E1C\uFF0C\u5148\u51FB\u5176\u897F\uFF0C\u654C\u5FC5\u5206\u5175\u6551\u4E4B\u3002",
  "#sb_zhanghe:die": "\u672A\u6599\u7ADF\u4E2D\u5B54\u660E\u4E4B\u8BA1\u2026\u2026",
  "#sbxiayuan1": "\u901F\u7F6E\u7CAE\u8349\uFF0C\u9A70\u63F4\u5929\u67F1\u5C71\u3002",
  "#sbxiayuan2": "\u63F4\u519B\u65E2\u81F3\uFF0C\u5B9A\u653B\u514B\u6B64\u5730\uFF01",
  "#sbjieyue1": "\u5C14\u7B49\u5C0F\u513F\uFF0C\u5F92\u8D39\u5175\u529B\uFF01",
  "#sbjieyue2": "\u4FA7\u7FFC\u8FCE\u654C\uFF0C\u62F1\u536B\u4E2D\u519B\uFF01",
  "#sbjieyue3": "\u8C03\u5175\u9063\u5C06\uFF0C\u4EE5\u5FA1\u654C\u52BF\uFF01",
  "#sbjieyue4": "\u96D5\u866B\u5C0F\u6280\uFF0C\u9759\u5F85\u5219\u5DF2\uFF01",
  "#sb_yujin:die": "\u7981\u2026\u2026\u6127\u4E8E\u4E1E\u76F8\u2026\u2026",
  "#new_reyaowu_sb_huaxiong1": "\u4FDE\u6D89\u5C0F\u513F\uFF0C\u5C82\u662F\u6211\u7684\u5BF9\u624B\uFF01",
  "#new_reyaowu_sb_huaxiong2": "\u4E0A\u5C06\u6F58\u51E4\uFF1F\u54FC\uFF01\u8FD8\u4E0D\u662F\u6B7B\u5728\u6211\u5200\u4E0B\uFF01",
  "#sbyangwei1": "\u54C8\u54C8\u54C8\u54C8\uFF01\u73B0\u5728\u8C01\u4E0D\u77E5\u6211\u534E\u96C4\uFF1F",
  "#sbyangwei2": "\u5B9A\u8981\u5173\u5916\u8BF8\u4FAF\uFF0C\u77E5\u6211\u5A01\u540D\uFF01",
  "#sb_huaxiong:die": "\u5C0F\u5C0F\u9A6C\u5F13\u624B\uFF0C\u7ADF\u7136\u2026\u2026\u554A\u2026\u2026",
  "#splveying1": "\u907F\u5B9E\u51FB\u865A\uFF0C\u543E\u53EF\u4E0D\u60EE\u5C14\u7B49\u86EE\u529B\uFF01",
  "#splveying2": "\u75BE\u6B65\u5982\u98CE\uFF0C\u8C01\u4EBA\u53EF\u89C6\u543E\u5F71\uFF1F",
  "#spyingwu1": "\u83BA\u821E\u66FC\u5999\uFF0C\u6740\u673A\u4EA6\u85CF\u5176\u4E2D\uFF01",
  "#spyingwu2": "\u83BA\u7FFC\u4E4B\u7FBD\uFF0C\u4FBF\u662F\u8BDB\u6C5D\u4E4B\u950B\uFF01",
  "#liucheng:die": "\u6B64\u756A\u5BFB\u836F\u672A\u679C\uFF0C\u600E\u533B\u53D9\u513F\u4E4B\u75BE\u2026\u2026",
  "#spmingxuan1": "\u95FB\u6C5D\u8282\u884C\u4FF1\u4F73\uFF0C\u4ECA\u7279\u8BBE\u5BB4\u76F8\u8BF7\u3002",
  "#spmingxuan2": "\u767E\u95FB\u4E0D\u5982\u4E00\u89C1\uFF0C\u592B\u4EBA\u679C\u771F\u975E\u51E1\u3002",
  "#spxianchou1": "\u592B\u541B\u52FF\u5FD8\uFF0C\u6740\u59BB\u5BB3\u5B50\u4E4B\u4EC7\uFF01",
  "#spxianchou2": "\u543E\u6BCD\u5B50\u4E4B\u4EC7\uFF0C\u4FBF\u5168\u9760\u592B\u541B\u6765\u62A5\u4E86\uFF01",
  "#sp_yangwan:die": "\u5F15\u72D7\u5165\u5BE8\uFF0C\u6094\u6068\u4EA4\u52A0\u2026\u2026",
  "#sbliegong1": "\u77E2\u8D2F\u575A\u77F3\uFF0C\u52B2\u51A0\u4E09\u519B\uFF01",
  "#sbliegong2": "\u543E\u867D\u5E74\u8FC8\uFF0C\u7BAD\u77E2\u72B9\u950B\uFF01",
  "#sb_huangzhong:die": "\u5F26\u65AD\u5F13\u85CF\uFF0C\u5C06\u8001\u5B64\u4EA1\u2026\u2026",
  "#sbkeji1": "\u4E8B\u4E8B\u514B\u5DF1\uFF0C\u6B65\u6B65\u865A\u5FC3\uFF01",
  "#sbkeji2": "\u52E4\u5B66\u6F5C\u4E60\uFF0C\u59CB\u89C9\u81EA\u65B0\uFF01",
  "#sbdujiang1": "\u5927\u519B\u6E21\u6C5F\uFF0C\u663C\u591C\u9A70\u4E0A\uFF01",
  "#sbdujiang2": "\u767D\u8863\u6447\u6A79\uFF0C\u663C\u591C\u517C\u884C\uFF01",
  "#sb_lvmeng:die": "\u4E49\u5C01\u80C6\u7565\u8FC7\u4EBA\uFF0C\u4E3B\u516C\u53EF\u4EFB\u4E4B\u2026\u2026",
  "#sbjieyin1": "\u541B\u82E5\u4E0D\u8D1F\u543E\u5FC3\uFF0C\u59BE\u81EA\u968F\u541B\u5343\u91CC\u3002",
  "#sbjieyin2": "\u592B\u59BB\u4E4B\u60C5\u65E2\u65AD\uFF0C\u4F55\u5FC5\u518D\u95EE\u5F52\u671F\uFF01",
  "#sbjieyin3": "\u6B64\u751F\u5F97\u9047\u592B\u541B\uFF0C\u5B9E\u4E43\u59BE\u8EAB\u5E78\u4E8B\u3002",
  "#sbjieyin4": "\u4ECA\u65E5\u826F\u59FB\u5373\u7ED3\uFF0C\u4F60\u6211\u6C38\u4E3A\u592B\u5987\u3002",
  "#sbliangzhu1": "\u52A9\u541B\u5F97\u80DC\u6218\uFF0C\u8DC3\u9A6C\u63D0\u7F28\u67AA\uFF01",
  "#sbliangzhu2": "\u5E73\u8D3C\u6210\u541B\u4E1A\uFF0C\u4F55\u60DC\u4E0A\u6C99\u573A\uFF01",
  "#sbxiaoji1": "\u543E\u4E4B\u6240\u901A\uFF0C\u4F55\u6B62\u5341\u516B\u822C\u5175\u5203\uFF01",
  "#sbxiaoji2": "\u65E2\u5982\u6B64\uFF0C\u5C31\u8BA9\u5C14\u7B49\u89C1\u8BC6\u4E00\u756A\uFF01",
  "#sb_sunshangxiang:die": "\u6B64\u53BB\u4E00\u522B\uFF0C\u7ADF\u65E0\u518D\u89C1\u4E4B\u65E5\u2026\u2026",
  "#sbzhiheng1": "\u5F85\u5B64\u719F\u8651\u4E00\u756A\uFF0C\u518D\u884C\u5B9A\u593A\u5427\u3002",
  "#sbzhiheng2": "\u6C5F\u4E1C\u5174\u4EA1\uFF0C\u5C3D\u5728\u5B64\u7684\u6B64\u756A\u8003\u91CF\u4E4B\u4E2D\u3002",
  "#sbtongye1": "\u6709\u4F17\u537F\u76F8\u4F50\uFF0C\u4F55\u5FE7\u66F9\u8D3C\u4E07\u4F17\uFF01",
  "#sbtongye2": "\u5E7F\u7EB3\u8D24\u624D\uFF0C\u4E0D\u8FB1\u7236\u5144\u57FA\u4E1A\uFF01",
  "#sbjiuyuan1": "\u6709\u7231\u537F\u8FD9\u7B49\u826F\u5C06\uFF0C\u5B64\u6709\u4F55\u6240\u60E7\u3002",
  "#sbjiuyuan2": "\u5E78\u6709\u7231\u537F\u76F8\u52A9\u554A\u3002",
  "#sb_sunquan:die": "\u4EF2\u8C0B\u7ADF\u7136\u8F9C\u8D1F\u4E86\u2026\u2026\u7236\u5144\u6240\u6258\u2026\u2026",
  "#sbkurou1": "\u65E2\u4E0D\u80FD\u7834\uFF0C\u4E0D\u5982\u4F9D\u5F20\u5B50\u5E03\u4E4B\u8A00\uFF0C\u6295\u964D\u4FBF\u7F62\uFF01",
  "#sbkurou2": "\u5468\u745C\u5C0F\u513F\uFF01\u7834\u66F9\u4E0D\u5F97\uFF0C\u4FBF\u6B3A\u543E\u4E09\u4E16\u8001\u81E3\u4E4E\uFF1F",
  "#sbzhaxiang1": "\u6C5F\u4E1C\u516D\u90E1\u4E4B\u5352\uFF0C\u600E\u654C\u4E1E\u76F8\u767E\u4E07\u96C4\u5E08\uFF01",
  "#sbzhaxiang2": "\u95FB\u4E1E\u76F8\u865A\u5FC3\u7EB3\u58EB\uFF0C\u76D6\u613F\u7387\u4F17\u5F52\u964D\uFF01",
  "#sb_huanggai:die": "\u54C8\u54C8\u54C8\u54C8\uFF0C\u516C\u747E\u8BA1\u6210\uFF0C\u8001\u592B\u6B7B\u4E5F\u65E0\u61BE\u4E86\u2026\u2026",
  "#sbyingzi1": "\u4EA4\u4E4B\u603B\u89D2\uFF0C\u4ED8\u4E4B\u4E5D\u5DDE\uFF01",
  "#sbyingzi2": "\u5B9A\u7B56\u5206\u4E24\u6CBB\uFF0C\u7EB5\u9A6C\u996E\u4E09\u6C5F\uFF01",
  "#sbfanjian1": "\u82E5\u4E0D\u5FF5\u6C5D\u4E09\u4E16\u4E4B\u529F\uFF0C\u4ECA\u65E5\u5B9A\u65A9\u4E0D\u8D66\uFF01",
  "#sbfanjian2": "\u6BD4\u4E4B\u81EA\u5185\uFF0C\u4E0D\u81EA\u5931\u4E5F\uFF01",
  "#sb_zhouyu:die": "\u745C\u867D\u4E0D\u60E7\u66F9\u519B\uFF0C\u4F46\u60E7\u767D\u9A79\u8FC7\u9699\u2026\u2026",
  "#sbjushou1": "\u767D\u9A6C\u6C89\u6CB3\u5171\u6B43\u8A93\uFF0C\u6012\u6D9B\u6CA1\u57CE\u4EA6\u4E0D\u6094\uFF01",
  "#sbjushou2": "\u6C49\u6C34\u6EA2\u6D41\u65AD\u5F52\u8DEF\uFF0C\u5B88\u57CE\u4E4B\u5FD7\u7A77\u4E14\u575A\uFF01",
  "#sbjushou3": "\u5C71\u6C34\u901F\u75BE\u6765\u53BB\u6613\uFF0C\u8944\u6A0A\u9547\u56FA\u6C38\u96BE\u5F00\uFF01",
  "#sbjiewei1": "\u540C\u888D\u4E4B\u8C0A\uFF0C\u65AD\u4E0D\u53EF\u5F03\u4E4B\uFF01",
  "#sbjiewei2": "\u8D3C\u867D\u52BF\u76DB\uFF0C\u82E5\u543E\u51FA\u9A6C\uFF0C\u4EA6\u53EF\u89E3\u4E4B\u3002",
  "#sb_caoren:die": "\u543E\u8EAB\u53EF\u6B89\uFF0C\u7136\u8944\u6A0A\u4E4B\u5730\u4E07\u4E0D\u53EF\u843D\u4E8E\u5434\u8700\u4E4B\u624B\u2026\u2026",
  "#sbqiaoshi1": "\u62FE\u6A35\u57CE\u90ED\u8FB9\uFF0C\u4F3C\u6709\u82D4\u82B1\u5F00\u3002",
  "#sbqiaoshi2": "\u62FE\u6A35\u91C7\u8587\uFF0C\u6021\u7136\u81EA\u8DB3\u3002",
  "#sbyanyu1": "\u71D5\u8BED\u5462\u5583\u5524\u541B\u5F52\uFF01",
  "#sbyanyu2": "\u71D5\u71D5\u4E8E\u98DE\uFF0C\u5DEE\u6C60\u5176\u7FBD\u3002",
  "#sb_xiahoushi:die": "\u7384\u9E1F\u4E0D\u66FE\u5F52\uFF0C\u541B\u4EA6\u4E0D\u518D\u6765\u2026\u2026",
  "#sbleiji1": "\u4E91\u6D8C\u98CE\u8D77\uFF0C\u96F7\u7535\u805A\u96C6\uFF01",
  "#sbleiji2": "\u4E7E\u5764\u65E0\u6781\uFF0C\u98CE\u96F7\u53D7\u547D\uFF01",
  "#sbguidao1": "\u4E16\u95F4\u4E07\u6CD5\uFF0C\u6B8A\u9014\u540C\u5F52\uFF01",
  "#sbguidao2": "\u4ECE\u65E0\u90AA\u6076\u4E4B\u6CD5\uFF0C\u552F\u6709\u4F5C\u6076\u4E4B\u4EBA\uFF01",
  "#sbhuangtian1": "\u6C5D\u7B49\u65E2\u987A\u9EC4\u5929\uFF0C\u5F53\u5E94\u5929\u516C\u4E4B\u547D\uFF01",
  "#sbhuangtian2": "\u9EC4\u5929\u4F51\u6211\uFF0C\u9053\u5175\u663E\u5A01\uFF01",
  "#sb_zhangjiao:die": "\u53EA\u53F9\u672A\u80FD\u8986\u6C49\uFF0C\u5F92\u5931\u5929\u65F6\u2026\u2026",
  "#sbjianxiong1": "\u53E4\u4ECA\u82F1\u96C4\u76DB\u4E16\uFF0C\u5C3D\u8D74\u6CA7\u6D77\u4E1C\u6D41\u3002",
  "#sbjianxiong2": "\u9A96\u516D\u9F99\u884C\u5FA1\u4E5D\u5DDE\uFF0C\u884C\u56DB\u6D77\u8DEF\u4E0B\u516B\u90A6\uFF01",
  "#sbqingzheng1": "\u7ACB\u5A01\u884C\u4E25\u6CD5\uFF0C\u8083\u4F5E\u6B63\u56FD\u7EB2\uFF01",
  "#sbqingzheng2": "\u60AC\u6756\u5206\u4E94\u8272\uFF0C\u6CBB\u6CD5\u626C\u6E05\u540D\u3002",
  "#sbhujia1": "\u864E\u8D32\u4E09\u5343\uFF0C\u582A\u5F53\u654C\u4E07\u4F59\uFF01",
  "#sbhujia2": "\u58EE\u58EB\u516B\u767E\uFF0C\u8DB3\u62A4\u536B\u543E\u8EAB\uFF01",
  "#sb_caocao:die": "\u72D0\u6B7B\u5F52\u9996\u4E18\uFF0C\u6545\u4E61\u5B89\u53EF\u5FD8\u2026\u2026",
  "#sbluoshen1": "\u51CC\u6CE2\u8361\u516E\u5FAE\u6B65\uFF0C\u9999\u7F57\u889C\u516E\u751F\u5C18\u3002",
  "#sbluoshen2": "\u8F9B\u5937\u5C55\u516E\u4FEE\u88D9\uFF0C\u7D2B\u85E4\u8212\u516E\u7EE3\u88F3\u3002",
  "#qingguo_sb_zhenji1": "\u5546\u7075\u7F24\u516E\u606D\u8FCE\uFF0C\u4F1E\u76D6\u7EB7\u516E\u82E5\u4E91\u3002",
  "#qingguo_sb_zhenji2": "\u6668\u5F20\u516E\u7EC6\u5E37\uFF0C\u5915\u8338\u516E\u5170\u6ACB\u3002",
  "#sb_zhenji:die": "\u79C0\u76EE\u56DE\u516E\u96BE\u5F97\uFF0C\u5F92\u900D\u9065\u516E\u83AB\u79BB\u2026\u2026",
  "#sbqixi1": "\u51FB\u654C\u4E0D\u5907\uFF0C\u5947\u88AD\u62D4\u5BE8\uFF01",
  "#sbqixi2": "\u8F7B\u7FBD\u900F\u91CD\u94E0\uFF0C\u5947\u88AD\u6E83\u575A\u57CE\uFF01",
  "#sbfenwei1": "\u820D\u8EAB\u62A4\u4E3B\uFF0C\u626C\u5434\u5C06\u4E4B\u98CE\uFF01",
  "#sbfenwei2": "\u88AD\u519B\u632B\u9635\uFF0C\u594B\u6C5F\u4E1C\u4E4B\u5A01\uFF01",
  "#sb_ganning:die": "\u86EE\u5C06\u4F11\u5F97\u7316\u72C2\uFF01\u5443\u554A\uFF01",
  "#sbtieji1": "\u5389\u9A6C\u79E3\u5175\uFF0C\u53EA\u5F85\u4ECA\u65E5\uFF01",
  "#sbtieji2": "\u654C\u519B\u9632\u5907\u7A7A\u865A\uFF0C\u51FA\u51FB\u76F4\u53D6\u654C\u8425\uFF01",
  "#sbtieji3": "\u654C\u519B\u65E9\u6709\u9632\u5907\uFF0C\u5148\u884C\u6270\u9635\u75B2\u654C\uFF01",
  "#sbtieji4": "\u5168\u519B\u901F\u64A4\u56DE\u8425\uFF0C\u4EE5\u671F\u518D\u89C5\u826F\u673A\uFF01",
  "#sb_machao:die": "\u7236\u4EB2\uFF01\u4E0D\u80FD\u4E3A\u6C5D\u62A5\u4EC7\u96EA\u6068\u77E3\u2026\u2026",
  "#sbduanliang1": "\u5E38\u8BFB\u5175\u6CD5\uFF0C\u7EC8\u6709\u826F\u7B56\u4E5F\uFF01",
  "#sbduanliang2": "\u70E7\u654C\u7CAE\u8349\uFF0C\u6551\u4E3B\u4E8E\u5371\u6025\uFF01",
  "#sbduanliang3": "\u654C\u73B0\u6DF7\u4E71\u4E4B\u673A\uFF0C\u6211\u519B\u53EF\u957F\u9A71\u76F4\u5165\uFF01",
  "#sbduanliang4": "\u654C\u5373\u8BC6\u7834\u543E\u8BA1\uFF0C\u5219\u65AD\u4E0D\u53EF\u884C\u77E3\u3002",
  "#sbshipo1": "\u5DF2\u5411\u5C14\u7B49\u9648\u660E\u5229\u5BB3\uFF0C\u5949\u529D\u5C14\u7B49\u65E9\u65E5\u5F52\u964D\uFF01",
  "#sbshipo2": "\u6B64\u65F6\u5F52\u964D\u6216\u53EF\u5C01\u8D4F\uFF0C\u5373\u81F3\u57CE\u7834\u5FC5\u65A9\u65E0\u8D66\uFF01",
  "#sb_xuhuang:die": "\u4E3A\u4E3B\u6548\u52B3\uFF0C\u4F55\u754F\u751F\u6B7B\u2026\u2026",
  "#sbpaoxiao1": "\u6211\u4E43\u71D5\u4EBA\u5F20\u98DE\uFF0C\u5C14\u7B49\u4F11\u8D70\uFF01",
  "#sbpaoxiao2": "\u6218\u53C8\u4E0D\u6218\uFF0C\u9000\u53C8\u4E0D\u9000\uFF0C\u5374\u662F\u4F55\u6545\uFF01",
  "#sbxieji1": "\u5144\u5F1F\u4E09\u4EBA\u534F\u529B\uFF0C\u7834\u654C\u53EA\u5728\u987B\u81FE\uFF01",
  "#sbxieji2": "\u4E8C\u54E5\uFF0C\u4FFA\u6765\u52A9\u4F60\uFF01",
  "#sbxieji3": "\u5434\u8D3C\u5BB3\u6211\u624B\u8DB3\uFF0C\u6B64\u4EC7\u4ECA\u65E5\u5F53\u62A5\uFF01",
  "#sb_zhangfei:die": "\u4E0D\u6064\u58EB\u5352\uFF0C\u7EC8\u4E3A\u5C0F\u4EBA\u6240\u5BB3\uFF01",
  "#sblongdan1": "\u957F\u5742\u6CA5\u8D64\u80C6\uFF0C\u4F51\u4E3B\u6210\u5FE0\u540D\uFF01",
  "#sblongdan2": "\u9F99\u9A79\u67D3\u78A7\u8840\uFF0C\u94F6\u67AA\u7167\u4E39\u5FC3\uFF01",
  "#sbjizhu1": "\u4E49\u8D2F\u91D1\u77F3\uFF0C\u5FE0\u4EE5\u536B\u4E0A\uFF01",
  "#sbjizhu2": "\u9075\u5949\u6CD5\u5EA6\uFF0C\u529F\u6548\u53EF\u4E66\uFF01",
  "#sbjizhu3": "\u5174\u6C49\u4F1F\u529F\uFF0C\u4ECE\u4ECA\u59CB\u6210\uFF01",
  "#sb_zhaoyun:die": "\u6C49\u5BA4\u672A\u5174\uFF0C\u529F\u4E1A\u672A\u6210\u2026\u2026",
  "#sbrende1": "\u4EC1\u5FB7\u4E3A\u653F\uFF0C\u81EA\u5F97\u6C11\u5FC3\uFF01",
  "#sbrende2": "\u6C11\u5FC3\u6240\u671B\uFF0C\u4E43\u543E\u653F\u6240\u5411\uFF01",
  "#sbzhangwu1": "\u6C49\u8D3C\u4E0D\u4E24\u7ACB\uFF0C\u738B\u4E1A\u4E0D\u504F\u5B89\uFF01",
  "#sbzhangwu2": "\u543E\u5174\u4E43\u4EC1\u4E49\u4E4B\u5175\uFF0C\u6240\u5F70\u4E43\u6C49\u5BA4\u4E4B\u8363\uFF01",
  "#sbjijiang1": "\u5927\u6C49\u5C06\u58EB\uFF0C\u4F55\u4EBA\u6562\u6218\uFF1F",
  "#sbjijiang2": "\u5321\u6276\u6C49\u5BA4\uFF0C\u5C82\u80FD\u65E0\u8BF8\u5C06\u4E4B\u52A9\uFF01",
  "#sb_liubei:die": "\u6C49\u5BA4\u4E4B\u5174\uFF0C\u7686\u4EF0\u671B\u4E1E\u76F8\u4E86\u2026\u2026",
  "#sbtiaoxin1": "\u6C5D\u7B49\u5C0F\u513F\uFF0C\u8FD8\u4E0D\u5FEB\u8DE8\u9A6C\u6765\u6218\uFF01",
  "#sbtiaoxin2": "\u54FC\uFF01\u65E2\u5339\u592B\u4E0D\u6218\uFF0C\u4E0D\u5982\u5F52\u8015\u9647\u4EA9\uFF01",
  "#sbtiaoxin3": "\u672A\u60F3\u6C5D\u77ED\u667A\u5219\u5DF2\uFF0C\u8FD8\u662F\u4E00\u4ECB\u9F20\u8F88\u3002",
  "#sbtiaoxin4": "\u4E3B\u5C06\u5C1A\u602F\u800C\u4E0D\u6218\uFF0C\u7AD6\u5B50\u4F55\u6765\u9001\u6B7B\uFF1F",
  "#sbzhiji1": "\u4E1E\u76F8\u4E4B\u5FD7\uFF0C\u7EF4\u5C82\u6562\u5FD8\u4E4B\uFF01",
  "#sbzhiji2": "\u5317\u5B9A\u4E2D\u539F\u7EC8\u6709\u65E5\uFF01",
  "#sbbeifa1": "\u7EF4\u53D7\u4E1E\u76F8\u539A\u6069\uFF0C\u5FC5\u4EE5\u5317\u4F10\u4E3A\u5DF2\u4EFB\u3002",
  "#sbbeifa2": "\u6C38\u76F8\u4E4B\u5FD7\uFF0C\u5373\u4E3A\u7EF4\u4E4B\u5FD7\u4E5F\u3002",
  "#sbbeifa3": "\u8BF8\u4F4D\u5C06\u519B\uFF0C\u53EF\u613F\u968F\u6211\u5EFA\u529F\uFF1F",
  "#sbbeifa4": "\u8BA8\u8D3C\u5174\u6C49\uFF0C\u8A93\u8FD8\u65E7\u90FD\uFF01",
  "#sbbeifa5": "\u800C\u4ECA\u8BA8\u8D3C\u672A\u5DF2\uFF0C\u5B89\u53EF\u5317\u671B\u7A7A\u5750\u3002",
  "#sb_jiangwei:die": "\u5E02\u4E95\u9C7C\u9F99\u6613\u4E00\u7EDF\uFF0C\u62A4\u56FD\u9E92\u9E9F\u96BE\u64CE\u5929\u2026\u2026",
  "#sbxuanhuo1": "\u865A\u540D\u867D\u7136\u65E0\u7528\uFF0C\u53EF\u6CBD\u4E07\u4EBA\u4E4B\u5FC3\u3002",
  "#sbxuanhuo2": "\u6548\u91D1\u53F0\u78A3\u9986\u4E4B\u4E8B\uFF0C\u5E03\u793C\u8D24\u4EC1\u5FB7\u4E4B\u540D\u3002",
  "#sbenyuan1": "\u6069\u5982\u6CF0\u5C71\uFF0C\u5F53\u8FD8\u4EE5\u4E1C\u6D77\u3002",
  "#sbenyuan2": "\u6C5D\u65E2\u8D1F\u6211\uFF0C\u54FC\u54FC\uFF0C\u4F11\u602A\u519B\u6CD5\u65E0\u60C5\uFF01",
  "#sb_fazheng:die": "\u8700\u7FFC\u53CC\u6298\uFF0C\u543E\u4E3B\u738B\u4E1A\uFF0C\u5C31\u9760\u5B54\u660E\u4E86\u2026\u2026",
  "#sbmingce1": "\u5206\u5175\u9A7B\u624E\uFF0C\u53EF\u4E92\u4E3A\u638E\u89D2\u4E4B\u52BF\u3002",
  "#sbmingce2": "\u884C\u543E\u6B64\u8BA1\uFF0C\u53EF\u4F7F\u5C06\u519B\u5316\u9669\u4E3A\u5937\u3002",
  "#sbzhichi1": "\u5C06\u519B\u52FF\u6025\uFF0C\u6211\u7B49\u53EF\u5982\u6B64\u884C\u4E8B\u3002",
  "#sbzhichi2": "\u54CE\uFF01\u602A\u6211\u667A\u8FDF\uFF0C\u7ADF\u5C11\u7B97\u4E00\u6B65\u3002",
  "#sb_chengong:die": "\u4F55\u5FC5\u591A\u8A00\uFF01\u5BAB\u552F\u6C42\u4E00\u6B7B\u2026\u2026",
  "#sblijian1": "\u592A\u5E08\u82E5\u732E\u59BE\u4E8E\u5415\u5E03\uFF0C\u59BE\u5B81\u6B7B\u4E0D\u53D7\u6B64\u8FB1\u3002",
  "#sblijian2": "\u8D31\u59BE\u6C61\u6D4A\u4E4B\u8EAB\uFF0C\u5C82\u53EF\u590D\u4F8D\u5C06\u519B\u3002",
  "#sbbiyue1": "\u8584\u9152\u9189\u7EA2\u989C\uFF0C\u5E7F\u8882\u7F9E\u63A9\u9762\u3002",
  "#sbbiyue2": "\u82B3\u8349\u66F4\u828A\u828A\uFF0C\u8377\u6C60\u6620\u7389\u989C\u3002",
  "#sb_diaochan:die": "\u7EC8\u4E0D\u8D1F\u963F\u7236\u4E4B\u6258\u2026\u2026",
  "#sbluanji1": "\u4E0E\u6211\u8881\u672C\u521D\u4E3A\u654C\uFF0C\u4E0B\u573A\u53EA\u6709\u4E00\u4E2A\uFF01",
  "#sbluanji2": "\u5F13\u5F29\u624B\uFF0C\u4E71\u7BAD\u9F50\u4E0B\uFF0C\u5C04\u6740\u6B64\u8D3C\uFF01",
  "#sbxueyi1": "\u56DB\u4E16\u4E09\u516C\u4E4B\u8D35\uFF0C\u5C82\u662F\u5C14\u7B49\u5BD2\u95E8\u53EF\u53CA\uFF1F",
  "#sbxueyi2": "\u543E\u8881\u95E8\u540D\u51A0\u5929\u4E0B\uFF0C\u4F55\u987B\u5949\u5929\u5B50\u4E3A\u5080\uFF1F",
  "#sb_yuanshao:die": "\u6211\u4E0D\u53EF\u80FD\u8F93\u7ED9\u66F9\u963F\u7792\uFF0C\u4E0D\u53EF\u80FD\uFF01",
  "#sblianhuan1": "\u4EFB\u51ED\u6F6E\u6D8C\uFF0C\u8FDE\u73AF\u65E0\u60E7\uFF01",
  "#sblianhuan2": "\u5E76\u6392\u6A2A\u6C5F\uFF0C\u53EF\u5229\u6C34\u6218\uFF01",
  "#sbniepan1": "\u51E4\u96CF\u6D85\u69C3\uFF0C\u53EA\u4E3A\u518D\u751F\uFF01",
  "#sbniepan2": "\u70C8\u706B\u711A\u8EAB\uFF0C\u51E4\u7FBD\u66F4\u4E30\uFF01",
  "#sb_pangtong:die": "\u843D\u51E4\u5761\uFF0C\u679C\u771F\u4E3A\u6211\u846C\u8EAB\u4E4B\u5730\u2026\u2026",
  "#sbjiang1": "\u4E49\u6B66\u594B\u626C\uFF0C\u8361\u5C3D\u72AF\u6211\u4E4B\u5BC7\uFF01",
  "#sbjiang2": "\u9526\u7EE3\u6C5F\u4E1C\uFF0C\u5C82\u5BB9\u5C0F\u4E11\u6A2A\u884C\uFF01",
  "#sbhunzi1": "\u7FA4\u96C4\u9010\u9E7F\u4E4B\u65F6\uFF0C\u6B63\u662F\u543E\u7B49\u5D2D\u9732\u5934\u89D2\u4E4B\u65E5\uFF01",
  "#sbhunzi2": "\u80F8\u4E2D\u8FDC\u5FD7\u51E0\u65F6\u7ACB\uFF0C\u6B63\u9022\u5EFA\u529F\u7ACB\u4E1A\u65F6\uFF01",
  "#sbzhiba1": "\u77E5\u541B\u82F1\u8C6A\uFF0C\u671B\u6765\u5F52\u6548\uFF01",
  "#sbzhiba2": "\u5B70\u80DC\u5B70\u8D1F\uFF0C\u72B9\u672A\u53EF\u77E5\uFF01",
  "#sb_sunce:die": "\u5927\u5FD7\u672A\u5C55\uFF0C\u6743\u5F1F\u5F53\u7EE7\u2026\u2026",
  "#sbguose1": "\u8FD8\u671B\u5C06\u519B\uFF0C\u7A0D\u7B49\u7247\u523B\u3002",
  "#sbguose2": "\u5C06\u519B\uFF0C\u8BF7\u7559\u6B65\u3002",
  "#sbliuli1": "\u65E0\u8BBA\u4F55\u65F6\u4F55\u5730\uFF0C\u6211\u90FD\u5728\u4F60\u8EAB\u8FB9\u3002",
  "#sbliuli2": "\u8F97\u8F6C\u6D41\u79BB\uFF0C\u53EA\u4E3A\u6B64\u523B\u4E0E\u541B\u76F8\u9047\u3002",
  "#sb_daqiao:die": "\u6B64\u5FC3\u65E0\u53EF\u4F9D\uFF0C\u60DF\u6709\u6CE3\u522B\u79BB\u2026\u2026",
  "#sbzishou1": "\u8346\u8944\u901A\u8FDE\u5929\u4E0B\uFF0C\u6211\u6709\u4F55\u60E7\uFF1F",
  "#sbzishou2": "\u636E\u6B64\u4EBA\u6770\u5730\u7075\u4E4B\u5730\uFF0C\u4F55\u5FC5\u518D\u884C\u5F81\u6218\uFF1F",
  "#sbzongshi1": "\u662F\u65F6\u5019\u8BA8\u4F10\u6096\u9006\u4E4B\u4EBA\u4E86\u3002",
  "#sbzongshi2": "\u5F3A\u6C49\u4E4B\u5A01\uFF0C\u8D3C\u5BC7\u5C82\u6709\u4E0D\u8D25\u4E4B\u7406\uFF1F",
  "#sb_liubiao:die": "\u6211\u6B7B\u4E4B\u540E\uFF0C\u53EA\u671B\u8346\u5DDE\u4ECD\u7136\u5B89\u5B9A\u2026\u2026",
  "#sblieren1": "\u54FC\uFF01\u53EF\u77E5\u672C\u592B\u4EBA\u5389\u5BB3\uFF1F",
  "#sblieren2": "\u6211\u7684\u98DE\u5200\uFF0C\u8C01\u6562\u5C0F\u77A7\uFF1F",
  "#sbjuxiang1": "\u54FC\uFF01\u4F55\u987B\u6211\u4EB2\u81EA\u51FA\u9A6C\uFF01",
  "#sbjuxiang2": "\u90FD\u7ED9\u6211\u7559\u4E0B\u5427\uFF01",
  "#sb_zhurong:die": "\u5927\u738B\u2026\u2026\u8FD9\u8BF8\u845B\u4EAE\u679C\u7136\u5389\u5BB3\u2026\u2026",
  "#sbhuoshou1": "\u6211\u624D\u662F\u5357\u4E2D\u4E4B\u4E3B\uFF01",
  "#sbhuoshou2": "\u6574\u4E2A\u5357\u4E2D\u90FD\u8981\u542C\u6211\u7684\uFF01",
  "#sbzaiqi1": "\u4E14\u8D25\u4E14\u6218\uFF0C\u6108\u6218\u6108\u52C7\uFF01",
  "#sbzaiqi2": "\u82E5\u6709\u6765\u65E5\uFF0C\u5FC5\u5C06\u6C5D\u7B49\u62FF\u4E0B\uFF01",
  "#sb_menghuo:die": "\u543E\u7B49\u8C28\u9075\u4E1E\u76F8\u6559\u8BF2\uFF0C\u6C38\u4E0D\u590D\u53DB\u2026\u2026",
  "#sbmingren1": "\u8001\u592B\u8499\u56FD\u91CD\u6069\uFF0C\u6562\u4E0D\u6350\u8EAF\u4EE5\u62A5\uFF01",
  "#sbmingren2": "\u7236\u4E0D\u7231\u65E0\u76CA\u4E4B\u5B50\uFF0C\u541B\u4E0D\u84C4\u65E0\u7528\u4E4B\u81E3\uFF01",
  "#sbzhenliang1": "\u6C49\u5BA4\u8270\u7978\u7E41\u5174\uFF0C\u8001\u592B\u5C82\u5FCD\u5BB8\u6781\u5931\u5FA1\uFF01",
  "#sbzhenliang2": "\u72B9\u601D\u4E2D\u5174\u4E4B\u7F8E\uFF0C\u5C1A\u6000\u6765\u82CF\u4E4B\u671B\uFF01",
  "#sb_yl_luzhi:die": "\u5386\u6570\u6709\u5C3D\uFF0C\u5929\u547D\u6709\u5F52\u2026\u2026",
  "#sbtianxiang1": "\u51E4\u7738\u6D41\u76FC\uFF0C\u7F8E\u76EE\u542B\u60C5\u3002",
  "#sbtianxiang2": "\u707F\u5982\u6625\u534E\uFF0C\u768E\u5982\u79CB\u6708\u3002",
  "#sb_xiaoqiao:die": "\u6731\u989C\u6613\u6539\uFF0C\u521D\u5FC3\u6C38\u5728\u2026\u2026",
  "#sbguanxing1": "\u660E\u661F\u7693\u6708\uFF0C\u524D\u8DEF\u901A\u8FBE\u3002",
  "#sbguanxing2": "\u51B7\u591C\u5B64\u661F\uFF0C\u6B63\u5982\u65F6\u5C40\u554A\u3002",
  "#sbkongcheng1": "\u57CE\u4E0B\u5343\u519B\u4E07\u9A6C\uFF0C\u6211\u4EA6\u8C08\u7B11\u81EA\u82E5\u3002",
  "#sbkongcheng2": "\u4EF2\u8FBE\u53EF\u613F\u4E0E\u6211\u57CE\u4E2D\u4E00\u53D9\uFF1F",
  "#sb_zhugeliang:die": "\u7434\u711A\u8EAB\u9668\uFF0C\u529F\u8D25\u5782\u6210\u554A\uFF01",
  "#sbduojing1": "\u5FEB\u821F\u8F7B\u7532\uFF0C\u901F\u88AD\u5176\u540E\uFF01",
  "#sbduojing2": "\u590D\u53D6\u8346\u5DDE\uFF0C\u5C3D\u5728\u638C\u63E1\uFF01",
  "#sbyingzi_sb_sunce1": "\u4ECA\u4E0E\u516C\u747E\u76F8\u7EA6\uFF0C\u5171\u56FE\u5929\u4E0B\u9738\u4E1A\uFF01",
  "#sbyingzi_sb_sunce2": "\u7A7A\u8A00\u5C82\u5C3D\u610F\uFF0C\u8DE8\u9A6C\u6218\u6C99\u573A\uFF01",
  "#yinghun_sb_sunce1": "\u7236\u4EB2\u82F1\u9B42\u72B9\u5728\uFF0C\u52A9\u6211\u5B9A\u4E71\u5E73\u8D3C\uFF01",
  "#yinghun_sb_sunce2": "\u626B\u5C3D\u95E8\u5EAD\u4E4B\u5BC7\uFF0C\u8D3C\u81EA\u754F\u6211\u4E4B\u5A01\uFF01",
  "#sbjingce1": "\u6599\u654C\u53D6\u80DC\uFF0C\u4E8E\u543E\u4E0D\u8FC7\u6613\u4E8B\u3002",
  "#sbjingce2": "\u601D\u6211\u4E4B\u8584\u5F31\uFF0C\u77E5\u654C\u4E4B\u8BA1\u8C0B\u3002",
  "#sbjingce3": "\u6B64\u5730\u5FC5\u53D7\u5F3A\u653B\uFF0C\u5F53\u518D\u52A0\u4EE5\u9632\u5FA1\u3002",
  "#sbjingce4": "\u5E78\u543E\u65E9\u6709\u9632\u5907\uFF0C\u4E0D\u81F4\u6B64\u6218\u6709\u5931\u3002",
  "#sbjingce5": "\u8BF8\u845B\u4EAE\u795E\u673A\u5999\u7B97\uFF0C\u543E\u4E0D\u53CA\u4E5F\u3002",
  "#sbjingce6": "\u5927\u5C40\u672A\u5B9A\uFF0C\u4F55\u56F0\u4E8E\u4E00\u65F6\u80DC\u8D1F\u3002",
  "#sbjingce7": "\u54FC\uFF0C\u8700\u519B\u60EF\u7528\u6B64\u8BA1\uFF0C\u543E\u7B49\u5B89\u5EA7\u5219\u5DF2\u3002",
  "#sbjingce8": "\u54C8\u54C8\u54C8\uFF0C\u82E5\u957F\u6B64\u4EE5\u5F80\uFF0C\u8700\u8D3C\u53EF\u5E73\u3002",
  "#sbjingce9": "\u53EF\u6076\uFF0C\u8001\u8D3C\u574F\u6211\u5927\u4E8B\u3002",
  "#sb_guohuai:die": "\u4E94\u5B50\u54C0\u6BCD\uFF0C\u4E0D\u60DC\u5176\u8EAB\uFF0C\u6DEE\u53C8\u5B89\u80FD\u5750\u89C6\u3002"
};
const characterSort = {
  sb_zhi: ["sb_sunquan", "sb_zhouyu", "sb_zhangjiao", "sb_caocao", "sb_zhenji", "sb_liubei", "sb_daqiao", "sb_liubiao", "sb_sp_zhugeliang", "sb_xunyu", "sb_jiaxu", "sb_chentai"],
  sb_shi: ["sb_xuhuang", "sb_machao", "sb_fazheng", "sb_chengong", "sb_diaochan", "sb_pangtong", "sb_zhanghe", "sb_caopi", "sb_ganning", "sb_handang", "sb_guojia"],
  sb_tong: ["sb_zhuran", "liucheng", "sp_yangwan", "sb_xiahoushi", "sb_zhangfei", "sb_zhaoyun", "sb_sunce", "sb_zhurong", "sb_xiaoqiao", "sb_xiahoudun", "sb_xiahouyuan"],
  sb_yu: ["sb_yujin", "sb_lvmeng", "sb_huangzhong", "sb_huanggai", "sb_zhouyu", "sb_caoren", "sb_yl_luzhi", "sb_huangyueying", "sb_luxun", "sb_gaoshun", "sb_guohuai"],
  sb_neng: ["sb_zhugejin", "sb_huaxiong", "sb_sunshangxiang", "sb_jiangwei", "sb_yuanshao", "sb_menghuo", "sb_guanyu", "sb_gongsunzan", "sb_zhangliao", "sb_lvbu"],
  sb_waitforsort: []
};
const characterSortTranslate = {
  sb_zhi: "\u8C0B\u653B\u7BC7\xB7\u77E5",
  sb_shi: "\u8C0B\u653B\u7BC7\xB7\u8BC6",
  sb_tong: "\u8C0B\u653B\u7BC7\xB7\u540C",
  sb_yu: "\u8C0B\u653B\u7BC7\xB7\u865E",
  sb_neng: "\u8C0B\u653B\u7BC7\xB7\u80FD",
  sb_waitforsort: "\u7B49\u5F85\u5206\u5305"
};
game.import("character", function() {
  return {
    name: "sb",
    connect: true,
    character: { ...characters },
    characterSort: {
      sb: characterSort
    },
    characterFilter: { ...characterFilters },
    characterTitle: { ...characterTitles },
    characterSubstitute: {
      sb_sp_zhugeliang: [["sb_zhugeliang", []]]
    },
    dynamicTranslate: { ...dynamicTranslates },
    characterIntro: { ...characterIntro },
    card: { ...cards },
    skill: { ...skills },
    translate: { ...translates, ...voices, ...characterSortTranslate },
    pinyins: { ...pinyins }
  };
});
