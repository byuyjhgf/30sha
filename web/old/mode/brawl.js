import { lib, game, ui, get, ai, _status } from "noname";
const type = "mode";
var brawl_default = () => {
  return {
    name: "brawl",
    game: {
      syncMenu: true
    },
    start() {
      ui.auto.hide();
      if (!lib.storage.scene) {
        lib.storage.scene = {};
      }
      if (!lib.storage.stage) {
        lib.storage.stage = {};
      }
      if (!_status.extensionmade) {
        _status.extensionmade = [];
      }
      if (_status.extensionscene) {
        game.save("scene", lib.storage.scene);
      }
      if (_status.extensionstage) {
        game.save("stage", lib.storage.stage);
      }
      var dialog = ui.create.dialog("hidden");
      dialog.classList.add("fixed");
      dialog.classList.add("scroll1");
      dialog.classList.add("scroll2");
      dialog.classList.add("fullwidth");
      dialog.classList.add("fullheight");
      dialog.classList.add("noupdate");
      dialog.classList.add("character");
      dialog.contentContainer.style.overflow = "visible";
      dialog.style.overflow = "hidden";
      dialog.content.style.height = "100%";
      dialog.contentContainer.style.transition = "all 0s";
      if (!lib.storage.directStage) {
        dialog.open();
      }
      var packnode = ui.create.div(".packnode", dialog);
      lib.setScroll(packnode);
      var clickCapt = function() {
        var active = this.parentNode.querySelector(".active");
        if (this.link == "stage") {
          if (get.is.empty(lib.storage.scene)) {
            alert("\u8BF7\u521B\u5EFA\u81F3\u5C111\u4E2A\u573A\u666F");
            return;
          }
        }
        if (active) {
          if (active == this) {
            return;
          }
          for (var i2 = 0; i2 < active.nodes.length; i2++) {
            active.nodes[i2].remove();
            if (active.nodes[i2].showcaseinterval) {
              clearInterval(active.nodes[i2].showcaseinterval);
              delete active.nodes[i2].showcaseinterval;
            }
          }
          active.classList.remove("active");
        }
        this.classList.add("active");
        for (var i2 = 0; i2 < this.nodes.length; i2++) {
          dialog.content.appendChild(this.nodes[i2]);
        }
        var showcase = this.nodes[this.nodes.length - 1];
        showcase.style.height = dialog.content.offsetHeight - showcase.offsetTop + "px";
        if (typeof showcase.action == "function") {
          if (showcase.action(showcase._showcased ? false : true) !== false) {
            showcase._showcased = true;
          }
        }
        if (this._nostart) {
          start.style.display = "none";
        } else {
          start.style.display = "";
        }
        game.save("currentBrawl", this.link);
      };
      var createNode = function(name) {
        var info = lib.brawl[name];
        var node = ui.create.div(".dialogbutton.menubutton.large", info.name, packnode, clickCapt);
        node.style.transition = "all 0s";
        var caption = info.name;
        var modeinfo = "";
        if (info.mode) {
          modeinfo = get.translation(info.mode) + "\u6A21\u5F0F";
        }
        if (info.submode) {
          if (modeinfo) {
            modeinfo += " - ";
          }
          modeinfo += info.submode;
        }
        var intro;
        if (Array.isArray(info.intro)) {
          intro = '<ul style="text-align:left;margin-top:0;width:450px">';
          if (modeinfo) {
            intro += "<li>" + modeinfo;
          }
          for (var i2 = 0; i2 < info.intro.length; i2++) {
            intro += "<li>" + info.intro[i2];
          }
        } else {
          intro = "";
          if (modeinfo) {
            intro += "\uFF08" + modeinfo + "\uFF09";
          }
          intro += info.intro;
        }
        var showcase = ui.create.div();
        showcase.style.margin = "0px";
        showcase.style.padding = "0px";
        showcase.style.width = "100%";
        showcase.style.display = "block";
        showcase.action = info.showcase;
        showcase.link = name;
        if (info.fullshow) {
          node.nodes = [showcase];
          showcase.style.height = "100%";
        } else {
          node.nodes = [ui.create.div(".caption", caption), ui.create.div(".text center", intro), showcase];
        }
        node.link = name;
        node._nostart = info.nostart;
        if (lib.storage.currentBrawl == name) {
          clickCapt.call(node);
        }
        return node;
      };
      var clickStart = function() {
        var active = packnode.querySelector(".active");
        if (active) {
          for (var i2 = 0; i2 < active.nodes.length; i2++) {
            if (active.nodes[i2].showcaseinterval) {
              clearInterval(active.nodes[i2].showcaseinterval);
              delete active.nodes[i2].showcaseinterval;
            }
          }
          var info;
          if (active.link.indexOf("stage_") == 0) {
            var level;
            if (Array.isArray(arguments[0])) {
              level = { index: arguments[0][1] };
            } else {
              level = dialog.content.querySelector(".menubutton.large.active");
            }
            if (level) {
              var stagesave = lib.storage.stage;
              var stage = stagesave[active.link.slice(6)];
              game.save("lastStage", level.index);
              if (stage.mode == "loopTest") {
                var SSS = localStorage.getItem("SSS");
                if (!SSS) {
                  SSS = 1;
                }
                var NNN = ui.create.system("LV" + (level.index + 1) + "/" + SSS, null, true);
              }
              lib.onover.push(function(bool) {
                _status.createControl = ui.controls[0];
                if (stage.mode == "loopTest") {
                  game.delay(1, 1500);
                  if (level.index + 1 < stage.scenes.length) {
                    game.save("directStage", [stage.name, level.index + 1], "brawl");
                  } else {
                    game.save("directStage", [stage.name, 0], "brawl");
                    var SSS2 = localStorage.getItem("SSS");
                    if (!SSS2) {
                      SSS2 = 1;
                    } else {
                      SSS2 = Number(SSS2) + 1;
                    }
                    localStorage.setItem("SSS", SSS2);
                  }
                  localStorage.setItem(lib.configprefix + "directstart", true);
                  game.reload();
                }
                if (bool && level.index + 1 < stage.scenes.length) {
                  ui.create.control("\u4E0B\u4E00\u5173", function() {
                    game.save("directStage", [stage.name, level.index + 1], "brawl");
                    localStorage.setItem(lib.configprefix + "directstart", true);
                    game.reload();
                  });
                  if (level.index + 1 > stage.level) {
                    stage.level = level.index + 1;
                    game.save("stage", stagesave, "brawl");
                  }
                  if (stage.mode != "sequal") {
                    game.save("lastStage", level.index + 1, "brawl");
                  }
                } else {
                  ui.create.control("\u91CD\u65B0\u5F00\u59CB", function() {
                    if (stage.mode == "sequal" && bool && level.index == stage.scenes.length - 1) {
                      game.save("directStage", [stage.name, 0], "brawl");
                    } else {
                      game.save("directStage", [stage.name, level.index], "brawl");
                    }
                    localStorage.setItem(lib.configprefix + "directstart", true);
                    game.reload();
                  });
                  if (stage.mode == "sequal" && level.index == stage.scenes.length - 1) {
                    stage.level = 0;
                    game.save("stage", stagesave, "brawl");
                  }
                  if (stage.mode != "sequal") {
                    game.save("lastStage", level.index, "brawl");
                  }
                }
                delete _status.createControl;
              });
              var scene = stage.scenes[level.index];
              info = {
                name: scene.name,
                intro: scene.intro
              };
              for (var i2 in lib.brawl.scene.template) {
                info[i2] = get.copy(lib.brawl.scene.template[i2]);
              }
              if (!scene.gameDraw) {
                info.content.noGameDraw = true;
              }
              info.content.scene = scene;
            } else {
              return;
            }
          } else {
            info = lib.brawl[active.link];
          }
          lib.translate.restart = "\u8FD4\u56DE";
          dialog.delete();
          ui.brawlinfo = ui.create.system("\u4E71\u6597", null, true);
          lib.setPopped(
            ui.brawlinfo,
            function() {
              var uiintro = ui.create.dialog("hidden");
              uiintro.add(info.name);
              var intro;
              if (Array.isArray(info.intro)) {
                intro = '<ul style="text-align:left;margin-top:0;width:450px">';
                for (var i3 = 0; i3 < info.intro.length; i3++) {
                  intro += "<li>" + info.intro[i3];
                }
                intro += "</ul>";
              } else {
                intro = info.intro;
              }
              uiintro.add('<div class="text center">' + intro + "</div>");
              var ul = uiintro.querySelector("ul");
              if (ul) {
                ul.style.width = "180px";
              }
              uiintro.add(ui.create.div(".placeholder"));
              return uiintro;
            },
            250
          );
          ui.auto.show();
          _status.brawl = info.content;
          game.switchMode(info.mode);
          if (info.init) {
            info.init();
          }
          if (stage && stage.mode == "loopTest") {
            ui.click.auto();
          }
        }
      };
      var start = ui.create.div(".menubutton.round.highlight", "\u6597", dialog.content, clickStart);
      start.style.position = "absolute";
      start.style.left = "auto";
      start.style.right = "10px";
      start.style.top = "auto";
      start.style.bottom = "10px";
      start.style.width = "80px";
      start.style.height = "80px";
      start.style.lineHeight = "80px";
      start.style.margin = "0";
      start.style.padding = "5px";
      start.style.fontSize = "72px";
      start.style.zIndex = 3;
      start.style.transition = "all 0s";
      game.addScene = function(name, clear) {
        var scene = lib.storage.scene[name];
        var brawl = {
          name,
          intro: scene.intro
        };
        for (var i2 in lib.brawl.scene.template) {
          brawl[i2] = get.copy(lib.brawl.scene.template[i2]);
        }
        if (!scene.gameDraw) {
          brawl.content.noGameDraw = true;
        }
        brawl.content.scene = scene;
        lib.brawl["scene_" + name] = brawl;
        var node = createNode("scene_" + name);
        if (clear) {
          game.addSceneClear();
          clickCapt.call(node);
          _status.sceneChanged = true;
        }
      };
      game.addStage = function(name, clear) {
        var stage = lib.storage.stage[name];
        var brawl = {
          name,
          intro: stage.intro,
          content: {}
        };
        for (var i2 in lib.brawl.stage.template) {
          brawl[i2] = get.copy(lib.brawl.stage.template[i2]);
        }
        brawl.content.stage = stage;
        lib.brawl["stage_" + name] = brawl;
        var node = createNode("stage_" + name);
        if (clear) {
          game.addStageClear();
          clickCapt.call(node);
        }
      };
      game.removeScene = function(name) {
        delete lib.storage.scene[name];
        game.save("scene", lib.storage.scene);
        _status.sceneChanged = true;
        for (var i2 = 0; i2 < packnode.childElementCount; i2++) {
          if (packnode.childNodes[i2].link == "scene_" + name) {
            if (packnode.childNodes[i2].classList.contains("active")) {
              for (var j = 0; j < packnode.childElementCount; j++) {
                if (packnode.childNodes[j].link == "scene") {
                  clickCapt.call(packnode.childNodes[j]);
                }
              }
            }
            packnode.childNodes[i2].remove();
            break;
          }
        }
      };
      game.removeStage = function(name) {
        delete lib.storage.stage[name];
        game.save("stage", lib.storage.stage);
        for (var i2 = 0; i2 < packnode.childElementCount; i2++) {
          if (packnode.childNodes[i2].link == "stage_" + name) {
            if (packnode.childNodes[i2].classList.contains("active")) {
              for (var j = 0; j < packnode.childElementCount; j++) {
                if (get.is.empty(lib.storage.scene)) {
                  if (packnode.childNodes[j].link == "scene") {
                    clickCapt.call(packnode.childNodes[j]);
                  }
                } else {
                  if (packnode.childNodes[j].link == "stage") {
                    clickCapt.call(packnode.childNodes[j]);
                  }
                }
              }
            }
            packnode.childNodes[i2].remove();
            break;
          }
        }
      };
      var sceneNode;
      for (var i in lib.brawl) {
        if (get.config(i) === false) {
          continue;
        }
        if (i == "scene") {
          sceneNode = createNode(i);
        } else {
          createNode(i);
        }
      }
      if (sceneNode) {
        game.switchScene = function() {
          clickCapt.call(sceneNode);
        };
      }
      for (var i in lib.storage.scene) {
        game.addScene(i);
      }
      for (var i in lib.storage.stage) {
        game.addStage(i);
      }
      if (!lib.storage.currentBrawl) {
        clickCapt.call(packnode.firstChild);
      }
      game.save("lastStage");
      if (lib.storage.directStage) {
        var directStage = lib.storage.directStage;
        game.save("directStage");
        clickStart(directStage);
      }
      lib.init.onfree();
    },
    brawl: {
      huanhuazhizhan: {
        name: "\u5E7B\u5316\u4E4B\u6218",
        mode: "identity",
        intro: ["\u6740\u6B7B\u6240\u6709\u5176\u4ED6\u89D2\u8272\uFF0C\u6210\u4E3A\u6700\u540E\u7684\u5B58\u6D3B\u8005", "\u6240\u6709\u89D2\u8272\u6539\u4E3A\u56DB\u8840\u767D\u677F\uFF0C\u4F9D\u9760\u7075\u529B\u503C\u83B7\u5F97\u6280\u80FD\u3002\u7075\u529B\u503C\u53EF\u4EE5\u901A\u8FC7\u5404\u79CD\u65B9\u5F0F\u83B7\u5F97"],
        showcase: function(init) {
          if (init) {
            this.nodes = [];
          } else {
            while (this.nodes.length) {
              this.nodes.shift().remove();
            }
          }
          var lx = this.offsetWidth / 2 - 120;
          var ly = Math.min(lx, this.offsetHeight / 2 - 60);
          var setPos = function(node2) {
            var i2 = node2.index;
            var deg = Math.PI / 4 * i2;
            var dx = Math.round(lx * Math.cos(deg));
            var dy = Math.round(ly * Math.sin(deg));
            node2.style.transform = "translate(" + dx + "px," + dy + "px)";
          };
          var characterz = ["guyong", "litong", "mazhong", "fuwan", "chengpu", "liaohua", "xinxianying", "liuyu"];
          for (var i = 0; i < 8; i++) {
            var node = ui.create.player(null, true);
            this.nodes.push(node);
            node.init(characterz[i]);
            node.classList.add("minskin");
            node.node.marks.remove();
            node.node.hp.remove();
            node.node.count.remove();
            node.style.left = "calc(50% - 60px)";
            node.style.top = "calc(50% - 60px)";
            node.index = i;
            node.style.borderRadius = "100%";
            node.node.avatar.style.borderRadius = "100%";
            node.node.name.remove();
            setPos(node);
            this.appendChild(node);
          }
          var nodes = this.nodes;
          this.showcaseinterval = setInterval(function() {
            for (var i2 = 0; i2 < nodes.length; i2++) {
              nodes[i2].index++;
              if (nodes[i2].index > 7) {
                nodes[i2].index = 0;
              }
              setPos(nodes[i2]);
            }
          }, 1e3);
        },
        init: function() {
        },
        content: {
          submode: "normal",
          chooseCharacterBefore: function() {
            game.identityVideoName = "\u5E7B\u5316\u4E4B\u6218";
            var skills = [];
            var banned = ["xinfu_guhuo", "reguhuo", "jixi", "duanchang", "huashen", "xinsheng", "rehuashen", "rexinsheng", "jinqu", "nzry_binglve", "nzry_huaiju", "nzry_yili", "nzry_zhenglun", "nzry_mingren", "nzry_zhenliang", "drlt_qingce", "new_wuhun", "qixing", "kuangfeng", "dawu", "baonu", "wumou", "ol_wuqian", "ol_shenfen", "renjie", "jilue", "nzry_junlve", "nzry_dinghuo", "drlt_duorui", "chuanxin", "cunsi", "jueqing", "huilei", "paiyi", "fuhun", "zhuiyi", "olddanshou", "yanzhu", "juexiang", "jiexun", "bizhuan", "tongbo", "xinfu_zhanji", "xinfu_jijun", "xinfu_fangtong", "xinfu_qianchong", "pdgyinshi", "shuliang", "zongkui", "guju", "bmcanshi", "dingpan", "xinfu_lingren", "new_luoyan", "junwei", "gxlianhua", "qizhou", "fenyue", "dianhu", "linglong", "fenxin", "mouduan", "cuorui", "xinmanjuan", "xinfu_jianjie", "jianjie_faq", "new_meibu", "xinfu_xingzhao", "jici", "xianfu", "fenyong", "xuehen", "midao", "yishe", "yinbing", "juedi", "bushi", "xinfu_dianhua", "xinfu_falu", "xinfu_zhenyi", "lskuizhu", "pingjian", "xjshijian", "fentian", "zhiri", "xindan", "xinzhengnan", "xinfu_xiaode", "komari_xueshang", "qiaosi_map"];
            var characters = [];
            for (var name in lib.character) {
              if (!lib.character[name]) {
                continue;
              }
              if (lib.filter.characterDisabled(name)) {
                continue;
              }
              if (name.indexOf("old_") == 0) {
                continue;
              }
              var skillsx = lib.character[name][3].slice(0);
              lib.character[name].hp = 4;
              lib.character[name].maxHp = 4;
              lib.character[name].hujia = 0;
              lib.character[name].skills = [];
              lib.character[name].hasHiddenSkill = false;
              characters.push(name);
              var list = skillsx.slice(0);
              for (var j = 0; j < skillsx.length; j++) {
                var info = get.info(skillsx[j]);
                if (!info) {
                  skillsx.splice(j, 1);
                  list.splice(j--, 1);
                  continue;
                }
                if (typeof info.derivation == "string") {
                  list.push(info.derivation);
                } else if (Array.isArray(info.derivation)) {
                  list.addArray(info.derivation);
                }
              }
              for (var j = 0; j < list.length; j++) {
                if (skills.includes(list[j]) || banned.includes(list[j])) {
                  continue;
                }
                var info = get.info(list[j]);
                if (!info || info.zhuSkill || info.juexingji || info.charlotte || info.limited || info.hiddenSkill || info.dutySkill || info.groupSkill || info.ai && info.ai.combo) {
                  continue;
                }
                skills.push(list[j]);
              }
            }
            _status.characterlist = characters;
            var pack = {
              skills,
              pack: {
                card: {
                  hhzz_toulianghuanzhu: {
                    enable: true,
                    fullskin: true,
                    recastable: true,
                    type: "trick",
                    filterTarget: function(card, player2, target2) {
                      return target2.skillH.length > 0;
                    },
                    content: function() {
                      target.removeSkillH(target.skillH.randomGet());
                      var skills2 = lib.huanhuazhizhan.skills;
                      skills2.randomSort();
                      for (var i = 0; i < skills2.length; i++) {
                        if (!target.skillH.includes(skills2[i])) {
                          target.addSkillH(skills2[i]);
                          break;
                        }
                      }
                    },
                    ai: {
                      order: 10,
                      result: {
                        target: function() {
                          return 0.5 - Math.random();
                        }
                      }
                    }
                  },
                  hhzz_fudichouxin: {
                    enable: true,
                    fullskin: true,
                    type: "trick",
                    filterTarget: function(card, player2, target2) {
                      return target2.skillH.length > 0;
                    },
                    content: function() {
                      target.removeSkillH(target.skillH.randomGet());
                    },
                    ai: {
                      order: 10,
                      result: { target: -1 }
                    }
                  }
                },
                character: {
                  hhzz_shiona: {
                    sex: "female",
                    group: "key",
                    hp: 1,
                    skills: ["hhzz_huilei"]
                  },
                  hhzz_kanade: {
                    sex: "female",
                    group: "key",
                    hp: 2,
                    skills: ["hhzz_youlian"]
                  },
                  hhzz_takaramono1: {
                    sex: "male",
                    group: "qun",
                    hp: 5,
                    skills: ["hhzz_jubao", "hhzz_huizhen"]
                  },
                  hhzz_takaramono2: {
                    sex: "male",
                    group: "qun",
                    hp: 3,
                    skills: ["hhzz_jubao", "hhzz_zhencang"]
                  }
                },
                skill: {
                  _lingli_damage: {
                    trigger: { source: "damage" },
                    forced: true,
                    popup: false,
                    filter: function(event2, player2) {
                      return event2.player == player2._toKill;
                    },
                    content: function() {
                      game.log(player, "\u5BF9\u51FB\u6740\u76EE\u6807\u9020\u6210\u4E86\u4F24\u5BB3");
                      player.changeLingli(trigger.num);
                    }
                  },
                  _lingli: {
                    mark: true,
                    marktext: "\u7075",
                    popup: "\u805A\u7075",
                    intro: {
                      name: "\u7075\u529B",
                      content: "\u5F53\u524D\u7075\u529B\u70B9\u6570\uFF1A# / 5"
                    },
                    trigger: {
                      player: "phaseBeginStart"
                    },
                    prompt: "\u662F\u5426\u6D88\u80172\u70B9\u7075\u529B\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD\uFF1F",
                    filter: function(event2, player2) {
                      return player2.storage._lingli > 1;
                    },
                    check: function(event2, player2) {
                      return player2.skillH.length < 3;
                    },
                    content: function() {
                      "step 0";
                      player.changeLingli(-2);
                      "step 1";
                      event.skills = lib.huanhuazhizhan.skills;
                      var skills2 = event.skills;
                      skills2.randomSort();
                      var list2 = [];
                      for (var i = 0; i < skills2[i].length; i++) {
                        if (!player.skillH.includes(skills2[i])) {
                          list2.push(skills2[i]);
                        }
                        if (list2.length == 3) {
                          break;
                        }
                      }
                      if (!list2.length) {
                        event.finish();
                        return;
                      }
                      if (player.storage._lingli > 0) {
                        list2.push("\u5237\u65B0");
                      }
                      event.list = list2;
                      var dialog = game.getSkillDialog(event.list, "\u9009\u62E9\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD");
                      player.chooseControl(event.list).set("ai", function() {
                        return 0;
                      }).dialog = dialog;
                      "step 2";
                      if (result.control == "\u5237\u65B0") {
                        player.changeLingli(-1);
                        event.goto(1);
                        return;
                      }
                      event.skill = result.control;
                      if (player.skillH.length == 3) {
                        event.lose = true;
                        player.chooseControl(player.skillH).prompt = "\u9009\u62E9\u5931\u53BB1\u4E2A\u5DF2\u6709\u6280\u80FD";
                      }
                      "step 3";
                      if (event.lose) {
                        player.removeSkillH(result.control);
                      }
                      player.addSkillH(event.skill);
                    }
                  },
                  _lingli_round: {
                    trigger: { global: "roundStart" },
                    forced: true,
                    popup: false,
                    filter: function(event2, player2) {
                      return _status._aozhan != true && game.roundNumber > 1;
                    },
                    content: function() {
                      player.changeLingli(1);
                    }
                  },
                  _lingli_draw: {
                    enable: "phaseUse",
                    filter: function(event2, player2) {
                      return player2.storage._lingli > 0;
                    },
                    content: function() {
                      player.changeLingli(-1);
                      player.draw();
                    },
                    delay: 0,
                    ai: {
                      order: 10,
                      result: {
                        player: function(player2) {
                          return player2.storage._lingli - 2 * (3 - player2.skillH.length) > 0 ? 1 : 0;
                        }
                      }
                    }
                  },
                  _lingli_save: {
                    trigger: { target: "useCardToTargeted" },
                    forced: true,
                    popup: false,
                    filter: function(event2, player2) {
                      return event2.card.name == "tao" && player2 == event2.player._toSave;
                    },
                    content: function() {
                      game.log(trigger.player, "\u5E2E\u52A9\u4E86\u4FDD\u62A4\u76EE\u6807");
                      trigger.player.changeLingli(1);
                    }
                  },
                  _hhzz_qiankunbagua: {
                    trigger: { player: "phaseAfter" },
                    forced: true,
                    forceDie: true,
                    popup: false,
                    filter: function(event2, player2) {
                      return _status._aozhan && !player2.getStat("damage") && player2.isAlive() || event2._lastDead != void 0;
                    },
                    content: function() {
                      "step 0";
                      if (_status._aozhan && !player.getStat("damage")) {
                        player.loseHp();
                        player.changeLingli(1);
                        game.log(player, "\u672C\u56DE\u5408\u5185\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u89E6\u53D1\u6B7B\u6218\u6A21\u5F0F\u60E9\u7F5A");
                      }
                      if (trigger._lastDead == void 0) {
                        event.goto(2);
                      }
                      "step 1";
                      var type2 = get.rand(1, 8);
                      event.type = type2;
                      trigger._lastDead.playerfocus(1200);
                      player.$fullscreenpop("\u4E7E\u5764\u516B\u5366\xB7" + ["\u79BB", "\u574E", "\u4E7E", "\u9707", "\u5151", "\u826E", "\u5DFD", "\u5764"][type2 - 1], get.groupnature(trigger._lastDead.group, "raw"));
                      game.delay(1.5);
                      "step 2";
                      var type2 = event.type;
                      switch (type2) {
                        case 1: {
                          game.countPlayer(function(current) {
                            current.loseHp();
                          });
                          break;
                        }
                        case 2: {
                          game.countPlayer(function(current) {
                            current.draw(2, "nodelay");
                          });
                          break;
                        }
                        case 3: {
                          trigger._lastDead.revive(3);
                          trigger._lastDead.draw(3);
                          break;
                        }
                        case 4: {
                          game.countPlayer(function(current) {
                            var he = current.getCards("he");
                            if (he.length) {
                              current.discard(he.randomGet()).delay = false;
                            }
                          });
                          break;
                        }
                        case 5: {
                          game.countPlayer(function(current) {
                            current.changeLingli(1);
                          });
                          break;
                        }
                        case 6: {
                          var cards = [];
                          game.countPlayer(function(current) {
                            var card = get.cardPile(function(card2) {
                              return !cards.includes(card2) && get.type(card2) == "equip";
                            });
                            if (card) {
                              cards.push(card);
                              current.$gain(card, "gain2");
                              current.gain(card);
                            }
                          });
                          break;
                        }
                        case 7: {
                          game.countPlayer(function(current) {
                            if (current.skillH.length < 3) {
                              var skills2 = lib.huanhuazhizhan.skills;
                              skills2.randomSort();
                              for (var i = 0; i < skills2.length; i++) {
                                if (!current.skillH.includes(skills2[i])) {
                                  current.addSkillH(skills2[i]);
                                  break;
                                }
                              }
                            }
                          });
                          break;
                        }
                        case 8: {
                          trigger._lastDead.revive(null, false);
                          trigger._lastDead.uninit();
                          trigger._lastDead.init(["hhzz_shiona", "hhzz_kanade", "hhzz_takaramono1", "hhzz_takaramono2"].randomGet());
                          trigger._lastDead.skillH = lib.character[trigger._lastDead.name][3].slice(0);
                          trigger._lastDead.addSkill("hhzz_noCard");
                          break;
                        }
                      }
                      "step 3";
                      if (game.playerx().length <= 4 && !_status._aozhan) {
                        game.countPlayer2(function(current) {
                          delete current._toKill;
                          delete current._toSave;
                        });
                        ui.huanhuazhizhan.innerHTML = "\u6B7B\u6218\u6A21\u5F0F";
                        _status._aozhan = true;
                        game.playBackgroundMusic();
                        trigger._lastDead.$fullscreenpop("\u6B7B\u6218\u6A21\u5F0F", get.groupnature(trigger._lastDead.group, "raw") || "fire");
                      } else {
                        game.randomMission();
                      }
                    }
                  },
                  hhzz_noCard: {
                    mod: {
                      cardEnabled: function() {
                        return false;
                      },
                      cardSavable: function() {
                        return false;
                      },
                      cardRespondable: function() {
                        return false;
                      }
                    }
                  },
                  hhzz_huilei: {
                    trigger: { player: "die" },
                    forced: true,
                    forceDie: true,
                    skillAnimation: true,
                    logTarget: "source",
                    filter: function(event2, player2) {
                      return event2.source != void 0;
                    },
                    content: function() {
                      var source = trigger.source;
                      var cards = source.getCards("he");
                      if (cards.length) {
                        source.discard(cards);
                      }
                    },
                    ai: {
                      effect: {
                        target: function(card, player2, target2) {
                          if (get.tag(card, "damage")) {
                            return [-5, 0];
                          }
                        }
                      }
                    }
                  },
                  hhzz_youlian: {
                    trigger: { player: "die" },
                    forced: true,
                    forceDie: true,
                    skillAnimation: true,
                    logTarget: "source",
                    filter: function(event2, player2) {
                      return event2.source != void 0;
                    },
                    content: function() {
                      var source = trigger.source;
                      var cards = source.getCards("he");
                      if (cards.length) {
                        source.discard(cards);
                      }
                      var skills2 = source.skillH;
                      if (skills2.length) {
                        source.removeSkillH(skills2.randomGet());
                      }
                    },
                    ai: {
                      effect: {
                        target: function(card, player2, target2) {
                          if (get.tag(card, "damage")) {
                            return [-5, 0];
                          }
                        }
                      }
                    }
                  },
                  hhzz_zhencang: {
                    trigger: { player: "die" },
                    forced: true,
                    filter: function(event2, player2) {
                      return event2.source != void 0;
                    },
                    forceDie: true,
                    logTarget: "source",
                    content: function() {
                      var source = trigger.source;
                      source.draw();
                      if (source.skillH.length == 3) {
                        source.removeSkillH(source.skillH.randomGet());
                      }
                      var skills2 = lib.huanhuazhizhan.skills;
                      skills2.randomSort();
                      for (var i = 0; i < skills2.length; i++) {
                        if (!source.skillH.includes(skills2[i])) {
                          source.addSkillH(skills2[i]);
                          break;
                        }
                      }
                    }
                  },
                  hhzz_huizhen: {
                    trigger: { player: "die" },
                    forced: true,
                    forceDie: true,
                    logTarget: "source",
                    filter: function(event2, player2) {
                      return event2.source != void 0;
                    },
                    content: function() {
                      var source = trigger.source;
                      source.draw(3);
                      if (source.skillH.length == 3) {
                        source.removeSkillH(source.skillH.randomGet());
                      }
                      var skills2 = lib.huanhuazhizhan.skills;
                      skills2.randomSort();
                      for (var i = 0; i < skills2.length; i++) {
                        if (!source.skillH.includes(skills2[i])) {
                          source.addSkillH(skills2[i]);
                          break;
                        }
                      }
                    }
                  },
                  hhzz_jubao: {
                    trigger: { player: "damage" },
                    forced: true,
                    logTarget: "source",
                    filter: function(event2, player2) {
                      return event2.source != void 0 && player2.countCards("he") > 0;
                    },
                    content: function() {
                      var cards = player.getCards("he");
                      cards.randomSort();
                      cards = cards.slice(0, trigger.num);
                      trigger.source.gain("give", cards, player);
                    },
                    ai: {
                      effect: {
                        target: function(card, player2, target2) {
                          if (get.tag(card, "damage")) {
                            return [15, 0];
                          }
                        }
                      }
                    }
                  }
                },
                translate: {
                  _lingli: "\u805A\u7075",
                  _lingli_bg: "\u7075",
                  _lingli_draw: "\u805A\u7075",
                  hhzz_huilei: "\u6325\u6CEA",
                  hhzz_youlian: "\u72B9\u601C",
                  hhzz_zhencang: "\u73CD\u85CF",
                  hhzz_huizhen: "\u6C47\u73CD",
                  hhzz_jubao: "\u805A\u5B9D",
                  hhzz_huilei_info: "\u9501\u5B9A\u6280\uFF0C\u6740\u6B7B\u4F60\u7684\u89D2\u8272\u5F03\u7F6E\u6240\u6709\u7684\u724C\u3002",
                  hhzz_youlian_info: "\u9501\u5B9A\u6280\uFF0C\u6740\u6B7B\u4F60\u7684\u89D2\u8272\u5F03\u7F6E\u6240\u6709\u724C\u5E76\u968F\u673A\u5931\u53BB\u4E00\u4E2A\u6280\u80FD\u3002",
                  hhzz_zhencang_info: "\u9501\u5B9A\u6280\uFF0C\u6740\u6B7B\u4F60\u7684\u89D2\u8272\u6478\u4E00\u5F20\u724C\u5E76\u968F\u673A\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD(\u5DF2\u6EE1\u5219\u5148\u968F\u673A\u79FB\u9664\u4E00\u4E2A)\u3002",
                  hhzz_huizhen_info: "\u9501\u5B9A\u6280\uFF0C\u6740\u6B7B\u4F60\u7684\u89D2\u8272\u6478\u4E09\u5F20\u724C\u5E76\u968F\u673A\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD(\u5DF2\u6EE1\u5219\u5148\u968F\u673A\u79FB\u9664\u4E00\u4E2A)\u3002",
                  hhzz_jubao_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u7684\u70B9\u6570\u786E\u5B9A\u65F6\uFF0C\u4F24\u5BB3\u6765\u6E90\u968F\u673A\u83B7\u5F97\u4F60\u533A\u57DF\u5185\u7684X\u5F20\u724C\uFF08X\u4E3A\u4F24\u5BB3\u70B9\u6570\uFF09\u3002",
                  hhzz_shiona: "\u6C50\u5948",
                  hhzz_kanade: "\u7ACB\u534E\u594F",
                  hhzz_takaramono1: "\u575A\u5B9E\u5B9D\u7BB1",
                  hhzz_takaramono2: "\u666E\u901A\u5B9D\u7BB1",
                  hhzz_toulianghuanzhu: "\u5077\u6881\u6362\u67F1",
                  hhzz_fudichouxin: "\u91DC\u5E95\u62BD\u85AA",
                  hhzz_toulianghuanzhu_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u89D2\u8272\u4F7F\u7528\uFF0C\u968F\u673A\u66F4\u6362\u5176\u4E00\u4E2A\u6280\u80FD\u3002\u53EF\u91CD\u94F8\u3002",
                  hhzz_fudichouxin_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u89D2\u8272\u4F7F\u7528\uFF0C\u968F\u673A\u5F03\u7F6E\u5176\u4E00\u4E2A\u6280\u80FD\u3002",
                  nei: " ",
                  nei2: " ",
                  \u5237\u65B0_info: "\u6D88\u80171\u70B9\u7075\u529B\u503C\uFF0C\u5237\u65B0\u4E0A\u8FF0\u6280\u80FD\u3002"
                }
              },
              get: {
                rawAttitude: function(from, to) {
                  if (from == to || to == from._toSave) {
                    return 10;
                  }
                  if (to == from._toKill) {
                    return -30;
                  }
                  return -10;
                }
              },
              eltc: {
                gameDraw: function() {
                  var end = player;
                  var numx;
                  var num = function(player2) {
                    return player2._hSeat > 5 ? 5 : 4;
                  };
                  do {
                    if (typeof num == "function") {
                      numx = num(player);
                    }
                    if (player._hSeat > 6) {
                      player.changeLingli(1);
                    }
                    let cards = get.cards(numx);
                    player.directgain(cards);
                    player._start_cards = cards;
                    player = player.next;
                  } while (player != end);
                }
              },
              eltp: {
                addSkillH: function(skill) {
                  this.skillH.add(skill);
                  this.addSkillLog.apply(this, arguments);
                },
                removeSkillH: function(skill) {
                  this.skillH.remove(skill);
                  game.log(this, "\u5931\u53BB\u4E86\u6280\u80FD", "#g\u3010" + get.translation(skill) + "\u3011");
                  this.removeSkill(skill);
                },
                dieAfter: function() {
                  var evt = _status.event.getParent("phase");
                  if (evt) {
                    evt._lastDead = this;
                  }
                  if (game.playerx().length == 1) {
                    game.over(game.me.isAlive());
                  }
                },
                $dieAfter: function() {
                },
                hasUnknown: function() {
                  return false;
                },
                isUnknown: function() {
                  return false;
                },
                getEnemies: function() {
                  var list2 = game.playerx();
                  list2.remove(this);
                  return list2;
                },
                dieAfter2: function(source) {
                  if (source && this.name.indexOf("hhzz_") != 0) {
                    if (source._toKill == this) {
                      game.log(source, "\u51FB\u6740\u76EE\u6807\u6210\u529F");
                    }
                    source.draw(this == source._toKill ? 2 : 1);
                    source.changeLingli(this == source._toKill ? 3 : 2);
                  }
                  if (!_status._aozhan) {
                    var that = this;
                    game.countPlayer(function(current) {
                      if (current._toSave == that) {
                        game.log(current, "\u4FDD\u62A4\u5931\u8D25");
                        var cards = current.getCards("he");
                        if (cards.length) {
                          current.discard(cards.randomGets(4));
                        }
                      }
                    });
                  }
                },
                logAi: function() {
                },
                changeLingli: function(num) {
                  if (typeof num != "number") {
                    num = 1;
                  }
                  if (typeof this.storage._lingli != "number") {
                    this.storage._lingli = 0;
                  }
                  if (num > 0) {
                    num = Math.min(num, 5 - this.storage._lingli);
                    if (num < 1) {
                      return;
                    }
                    game.log(this, "\u83B7\u5F97\u4E86", "#y" + get.cnNumber(num) + "\u70B9", "\u7075\u529B");
                  } else {
                    if (-num > this.storage._lingli) {
                      num = -this.storage._lingli;
                    }
                    if (num == 0) {
                      return;
                    }
                    game.log(this, "\u5931\u53BB\u4E86", "#y" + get.cnNumber(-num) + "\u70B9", "\u7075\u529B");
                  }
                  this.storage._lingli += num;
                  this.markSkill("_lingli");
                }
              },
              game: {
                playerx: function() {
                  return game.filterPlayer(function(current) {
                    if (current.name.indexOf("hhzz_") == 0) {
                      return;
                    }
                    return true;
                  });
                },
                randomMission: function() {
                  if (_status._aozhan) {
                    return;
                  }
                  if (!ui.huanhuazhizhan) {
                    ui.huanhuazhizhan = ui.create.div(".touchinfo.left", ui.window);
                    if (ui.time3) {
                      ui.time3.style.display = "none";
                    }
                  }
                  var players = game.playerx();
                  for (var i = 0; i < players.length; i++) {
                    var player2 = players[i];
                    var list2 = players.slice(0).randomSort();
                    list2.remove(player2);
                    player2._toKill = list2[0];
                    player2._toSave = list2[1];
                  }
                  ui.huanhuazhizhan.innerHTML = "\u51FB\u6740" + get.translation(game.me._toKill) + "\uFF0C\u4FDD\u62A4" + get.translation(game.me._toSave);
                },
                getSkillDialog: function(skills2, prompt) {
                  var dialog = ui.create.dialog("hidden", "forcebutton");
                  if (prompt) {
                    dialog.addText(prompt);
                  }
                  for (var i = 0; i < skills2.length; i++) {
                    dialog.add('<div class="popup pointerdiv" style="width:80%;display:inline-block"><div class="skill">\u3010' + get.translation(skills2[i]) + "\u3011</div><div>" + lib.translate[skills2[i] + "_info"] + "</div></div>");
                  }
                  dialog.addText(" <br> ");
                  return dialog;
                },
                chooseCharacter: function() {
                  var next = game.createEvent("chooseCharacter");
                  next.showConfig = true;
                  next.setContent(function() {
                    "step 0";
                    game.zhu = game.players.randomGet();
                    var i = 1;
                    var current = game.zhu;
                    while (true) {
                      current.skillH = [];
                      current._hSeat = i;
                      current.identity = "nei";
                      current.setNickname(get.cnNumber(i, true) + "\u53F7\u4F4D");
                      for (var ii in lib.huanhuazhizhan.eltp) {
                        current[ii] = lib.huanhuazhizhan.eltp[ii];
                      }
                      current = current.next;
                      i++;
                      if (current == game.zhu) {
                        break;
                      }
                    }
                    ui.arena.classList.add("choose-character");
                    game.me.chooseButton(["\u8BF7\u9009\u62E9\u89D2\u8272\u5F62\u8C61", [_status.characterlist.randomRemove(5), "character"]], true).onfree = true;
                    "step 1";
                    game.me.init(result.links[0]);
                    var list2 = ["xiandeng", "shulv", "xisheng"];
                    game.me.chooseControl(list2).dialog = game.getSkillDialog(list2, "\u9009\u62E9\u8981\u83B7\u5F97\u7684\u521D\u59CB\u6280\u80FD");
                    "step 2";
                    var list2 = ["_lingli", "_lingli_round", "_lingli_draw", "_lingli_save", "_hhzz_qiankunbagua", "_lingli_damage"];
                    for (var i = 0; i < list2.length; i++) {
                      game.addGlobalSkill(list2[i]);
                    }
                    game.me.addSkillH(result.control);
                    game.countPlayer(function(current2) {
                      if (!current2.name) {
                        current2.init(_status.characterlist.randomRemove(1)[0]);
                        current2.addSkillH(["xiandeng", "shulv", "xisheng"].randomGet());
                      }
                      current2.storage._lingli = 0;
                      current2.markSkill("_lingli");
                    });
                    game.showIdentity(true);
                    "step 3";
                    game.randomMission();
                    var list2 = [game.createCard("hhzz_fudichouxin"), game.createCard("hhzz_toulianghuanzhu"), game.createCard("hhzz_toulianghuanzhu"), game.createCard("hhzz_toulianghuanzhu")];
                    for (var i = 0; i < list2.length; i++) {
                      ui.cardPile.insertBefore(list2[i], ui.cardPile.childNodes[get.rand(ui.cardPile.childElementCount)]);
                    }
                    game.updateRoundNumber();
                    "step 4";
                    setTimeout(function() {
                      ui.arena.classList.remove("choose-character");
                    }, 500);
                    _status.videoInited = true;
                    game.addVideo("arrangeLib", null, {
                      skill: {
                        _lingli_damage: {},
                        _lingli: {
                          mark: true,
                          marktext: "\u7075",
                          popup: "\u805A\u7075",
                          intro: {
                            name: "\u7075\u529B",
                            content: "\u5F53\u524D\u7075\u529B\u70B9\u6570\uFF1A# / 5"
                          }
                        },
                        _lingli_round: {},
                        _lingli_draw: {},
                        _lingli_save: {},
                        hhzz_noCard: {},
                        hhzz_huilei: {
                          skillAnimation: true
                        },
                        hhzz_youlian: {
                          skillAnimation: true
                        },
                        hhzz_zhencang: {},
                        hhzz_huizhen: {},
                        hhzz_jubao: {}
                      },
                      card: {
                        hhzz_toulianghuanzhu: {
                          fullskin: true
                        },
                        hhzz_fudichouxin: {
                          fullskin: true
                        }
                      },
                      character: {
                        hhzz_shiona: {
                          sex: "female",
                          group: "key",
                          hp: 1,
                          skills: ["hhzz_huilei"]
                        },
                        hhzz_kanade: {
                          sex: "female",
                          group: "key",
                          hp: 2,
                          skills: ["hhzz_youlian"]
                        },
                        hhzz_takaramono1: {
                          sex: "male",
                          group: "qun",
                          hp: 5,
                          skills: ["hhzz_jubao", "hhzz_huizhen"]
                        },
                        hhzz_takaramono2: {
                          sex: "male",
                          group: "qun",
                          hp: 3,
                          skills: ["hhzz_jubao", "hhzz_zhencang"]
                        }
                      },
                      translate: {
                        _lingli: "\u805A\u7075",
                        _lingli_bg: "\u7075",
                        _lingli_draw: "\u805A\u7075",
                        hhzz_huilei: "\u6325\u6CEA",
                        hhzz_youlian: "\u72B9\u601C",
                        hhzz_zhencang: "\u73CD\u85CF",
                        hhzz_huizhen: "\u6C47\u73CD",
                        hhzz_jubao: "\u805A\u5B9D",
                        hhzz_huilei_info: "\u9501\u5B9A\u6280\uFF0C\u6740\u6B7B\u4F60\u7684\u89D2\u8272\u5F03\u7F6E\u6240\u6709\u7684\u724C\u3002",
                        hhzz_youlian_info: "\u9501\u5B9A\u6280\uFF0C\u6740\u6B7B\u4F60\u7684\u89D2\u8272\u5F03\u7F6E\u6240\u6709\u724C\u5E76\u968F\u673A\u5931\u53BB\u4E00\u4E2A\u6280\u80FD\u3002",
                        hhzz_zhencang_info: "\u9501\u5B9A\u6280\uFF0C\u6740\u6B7B\u4F60\u7684\u89D2\u8272\u6478\u4E00\u5F20\u724C\u5E76\u968F\u673A\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD(\u5DF2\u6EE1\u5219\u5148\u968F\u673A\u79FB\u9664\u4E00\u4E2A)\u3002",
                        hhzz_huizhen_info: "\u9501\u5B9A\u6280\uFF0C\u6740\u6B7B\u4F60\u7684\u89D2\u8272\u6478\u4E09\u5F20\u724C\u5E76\u968F\u673A\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD(\u5DF2\u6EE1\u5219\u5148\u968F\u673A\u79FB\u9664\u4E00\u4E2A)\u3002",
                        hhzz_jubao_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u7684\u70B9\u6570\u786E\u5B9A\u65F6\uFF0C\u4F24\u5BB3\u6765\u6E90\u968F\u673A\u83B7\u5F97\u4F60\u533A\u57DF\u5185\u7684X\u5F20\u724C\uFF08X\u4E3A\u4F24\u5BB3\u70B9\u6570\uFF09\u3002",
                        nei: " ",
                        nei2: " ",
                        hhzz_shiona: "\u6C50\u5948",
                        hhzz_kanade: "\u7ACB\u534E\u594F",
                        hhzz_takaramono1: "\u575A\u5B9E\u5B9D\u7BB1",
                        hhzz_takaramono2: "\u666E\u901A\u5B9D\u7BB1",
                        hhzz_toulianghuanzhu: "\u5077\u6881\u6362\u67F1",
                        hhzz_fudichouxin: "\u91DC\u5E95\u62BD\u85AA",
                        hhzz_toulianghuanzhu_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u89D2\u8272\u4F7F\u7528\uFF0C\u968F\u673A\u66F4\u6362\u5176\u4E00\u4E2A\u6280\u80FD\u3002\u53EF\u91CD\u94F8\u3002",
                        hhzz_fudichouxin_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u89D2\u8272\u4F7F\u7528\uFF0C\u968F\u673A\u5F03\u7F6E\u5176\u4E00\u4E2A\u6280\u80FD\u3002"
                      }
                    });
                  });
                }
              }
            };
            var func = function(pack2) {
              for (var i in pack2.pack) {
                for (var j2 in pack2.pack[i]) {
                  lib[i][j2] = pack2.pack[i][j2];
                }
              }
              for (var i in pack2.eltc) {
                lib.element.content[i] = pack2.eltc[i];
              }
              for (var i in pack2.eltp) {
                lib.element.player[i] = pack2.eltp[i];
              }
              for (var i in pack2.game) {
                game[i] = pack2.game[i];
              }
              for (var i in pack2.get) {
                get[i] = pack2.get[i];
              }
              lib.huanhuazhizhan = pack2;
            };
            func(pack);
          }
        }
      },
      new_huanhuazhizhan: {
        name: "\u5E7B\u5316\u4E09\u56FD",
        mode: "identity",
        intro: ["\u6240\u6709\u89D2\u8272\u53D7\u52301\u70B9\u4F24\u5BB3\u65F6\uFF0C\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u672A\u52A0\u5165\u6E38\u620F\u7684\u6B66\u5C06\u724C\uFF0C\u79F0\u4E3A\u201C\u526F\u5C06\u201D", "\u4E00\u540D\u89D2\u8272\u81F3\u591A\u6301\u67093\u4E2A\u201C\u526F\u5C06\u201D\uFF0C\u8D85\u8FC7\u6570\u91CF\u4E0A\u9650\u65F6\u987B\u5C06\u76F8\u5E94\u6570\u91CF\u7684\u201C\u526F\u5C06\u201D\u653E\u56DE\u6B66\u5C06\u724C\u5806", "\u73A9\u5BB6\u6301\u6709\u201C\u526F\u5C06\u201D\u7684\u6240\u6709\u6280\u80FD"],
        showcase: function(init) {
          const node = this;
          let player2;
          const initPlayer = (name) => {
            let player3 = ui.create.player(null, true);
            player3.node.avatar.style.backgroundSize = "cover";
            player3.node.avatar.setBackground(name, "character");
            player3.node.avatar.show();
            player3.node.count.remove();
            player3.node.hp.remove();
            player3.style.transition = "all 0.5s";
            return player3;
          };
          if (init) {
            player2 = initPlayer("pot_yuji");
            player2.style.left = "calc(50% - 75px)";
            player2.style.top = "20px";
            player2.nowName = "pot_yuji";
            node.appendChild(player2);
            node.playernode = player2;
          } else {
            player2 = node.playernode;
          }
          let num = 0, num2 = 0, nameList = ["pot_yuji", "ol_nanhualaoxian", "pot_yuji_shadow", "re_zuoci"], names = game.initCharacterList();
          this.showcaseinterval = setInterval(function() {
            let dx, dy;
            if (num2 % 5 == 0) {
              player2.classList.add("zoomin3");
              player2.hide();
              player2.style.transitionDuration = "0.7s";
              setTimeout(function() {
                player2.style.transitionProperty = "none";
                player2.classList.remove("zoomin3");
                player2.classList.add("zoomout2");
                setTimeout(function() {
                  player2.style.transitionProperty = "";
                  player2.classList.remove("zoomout2");
                  num++;
                  let nowName = nameList[num % 4];
                  player2.node.avatar.setBackground(nowName, "character");
                  player2.show();
                }, 500);
              }, 700);
              for (var i = 0; i < 5; i++) {
                switch (i) {
                  case 0:
                    dx = -180;
                    dy = 0;
                    break;
                  case 1:
                    dx = -140;
                    dy = -100;
                    break;
                  case 2:
                    dx = 0;
                    dy = 155;
                    break;
                  case 3:
                    dx = 140;
                    dy = -100;
                    break;
                  case 4:
                    dx = 180;
                    dy = 0;
                    break;
                }
                let card = initPlayer(names.randomGet());
                card.style.left = "calc(50% - 52px)";
                card.style.top = "68px";
                card.style.position = "absolute";
                card.style.margin = 0;
                card.style.zIndex = 2;
                card.style.opacity = 0;
                node.appendChild(card);
                ui.refresh(card);
                card.style.opacity = 1;
                card.style.transform = "translate(" + dx + "px," + dy + "px)";
                setTimeout(
                  /* @__PURE__ */ (function(card2) {
                    return function() {
                      card2.delete();
                    };
                  })(card),
                  700
                );
              }
            }
            num2++;
          }, 700);
        },
        init: function() {
          game.identityVideoName = "\u4E09\u56FD\u6740\xB7\u5E7B";
          var pack = {
            pack: {
              card: {
                hhsg_tianshu: {
                  cardcolor: "diamond",
                  type: "equip",
                  subtype: "equip5",
                  ai: {
                    basic: {
                      equipValue: 6.5
                    }
                  },
                  skills: ["hhsg_tianshu_skill"],
                  fullskin: true
                },
                hhsg_sadou: {
                  audio: true,
                  fullskin: true,
                  type: "trick",
                  enable: true,
                  selectTarget: -1,
                  cardcolor: "red",
                  toself: true,
                  filterTarget(card, player2, target2) {
                    return target2 === player2;
                  },
                  modTarget: true,
                  async content(event2, trigger2, player2) {
                    await event2.target.chooseToGainVice();
                  },
                  ai: {
                    wuxie(target2, card, player2, viewer) {
                      var _a;
                      if (((_a = get.viceCharacter(target2)) == null ? void 0 : _a.length) >= 3) {
                        return 0;
                      }
                    },
                    basic: {
                      order: 7,
                      useful: 4.5,
                      value: 5
                    },
                    result: {
                      target: 1
                    }
                  }
                }
              },
              character: {
                hhsg_zuoci: {
                  sex: "male",
                  group: "qun",
                  hp: 3,
                  skills: ["hhsg_huashen", "hhsg_xinsheng"]
                },
                hhsg_yuji: {
                  sex: "male",
                  group: "qun",
                  hp: 3,
                  skills: ["hhsg_qianhuan", "hhsg_chanyuan"]
                },
                hhsg_nanhualaoxian: {
                  sex: "male",
                  group: "qun",
                  hp: 3,
                  skills: ["hhsg_jidao", "hhsg_feisheng", "hhsg_jinghe"]
                }
              },
              skill: {
                _gainViceCharacter: {
                  trigger: {
                    player: "damageBegin4"
                  },
                  markimage2: "image/character/shibing1.jpg",
                  intro: {
                    name: "\u526F\u5C06",
                    name2: "\u526F\u5C06",
                    markcount(_, player2) {
                      var _a;
                      return ((_a = player2 == null ? void 0 : player2.viceCharacters) == null ? void 0 : _a.length) || 0;
                    },
                    mark(dialog, _, player2) {
                      var _a;
                      const list = (_a = player2 == null ? void 0 : player2.viceCharacters) != null ? _a : [];
                      if (list.length) {
                        dialog.addText("\u5F53\u524D\u526F\u5C06");
                        dialog.add([list, "character"]);
                      } else {
                        dialog.addText("\u65E0\u526F\u5C06");
                      }
                    }
                  },
                  getIndex(event2, player2) {
                    return event2.num;
                  },
                  filter(event2, player2) {
                    return event2.num > 0;
                  },
                  forced: true,
                  popup: false,
                  async content(event2, trigger2, player2) {
                    await player2.chooseToGainVice();
                  }
                },
                hhsg_tianshu_skill: {
                  enable: "phaseUse",
                  usable: 1,
                  equipSkill: true,
                  filter(event2, player2) {
                    return player2.hp > 1;
                  },
                  manualConfirm: true,
                  async content(event2, trigger2, player2) {
                    await player2.damage();
                    await player2.draw(2);
                  },
                  ai: {
                    order: 6,
                    result: {
                      player(player2, target2) {
                        return get.damageEffect(player2) + (player2.hp > 1 ? 2 : 1);
                      }
                    }
                  }
                },
                hhsg_huashen: {
                  enable: "phaseUse",
                  usable: 1,
                  filterTarget(card, player2, target2) {
                    return player2 !== target2 && target2.getStockSkills("\u5343\u65E9\u7231\u97F3", "\u957F\u5D0E\u7D20\u4E16").filter((skill) => {
                      if (player2.hasSkill(skill, null, null, false)) {
                        return false;
                      }
                      const info = get.info(skill);
                      return info && !info.charlotte;
                    }).length;
                  },
                  async content(event2, trigger2, player2) {
                    const skills = event2.target.getStockSkills("\u5343\u65E9\u7231\u97F3", "\u957F\u5D0E\u7D20\u4E16").filter((skill) => {
                      if (player2.hasSkill(skill, null, null, false)) {
                        return false;
                      }
                      const info = get.info(skill);
                      return info && !info.charlotte;
                    });
                    if (!skills.length) {
                      return;
                    }
                    const result2 = await player2.chooseButton(["\u58F0\u660E\u4E00\u4E2A\u6280\u80FD", [skills, "skill"]], true).set("ai", () => Math.random()).forResult();
                    if (result2.bool) {
                      await player2.addTempSkills(result2.links);
                    }
                  },
                  ai: {
                    order: 13,
                    result: {
                      player: 1
                    }
                  }
                },
                hhsg_xinsheng: {
                  trigger: {
                    player: "phaseZhunbeiBegin"
                  },
                  init(player2, skill) {
                    player2.checkMainSkill(skill);
                  },
                  mainSkill: true,
                  filter(event2, player2) {
                    var _a;
                    return (_a = get.viceCharacter(player2)) == null ? void 0 : _a.some((name) => {
                      var _a2;
                      return (_a2 = get.character(name, 3)) == null ? void 0 : _a2.every((skill) => {
                        var _a3;
                        return !((_a3 = get.info(skill)) == null ? void 0 : _a3.noRemoveVice);
                      });
                    });
                  },
                  async cost(event2, trigger2, player2) {
                    const result2 = await player2.chooseButton([get.prompt(event2.skill), "\u79FB\u9664\u4E00\u5F20\u526F\u5C06\uFF0C\u7136\u540E\u83B7\u5F97\u4E00\u4E2A\u65B0\u7684\u526F\u5C06", [get.viceCharacter(player2), "character"]]).set("filterButton", (button) => {
                      const { canRemove } = get.event();
                      return canRemove(button);
                    }).set("canRemove", (button) => {
                      var _a;
                      return (_a = get.character(button.link, 3)) == null ? void 0 : _a.every((skill) => {
                        var _a2;
                        return !((_a2 = get.info(skill)) == null ? void 0 : _a2.noRemoveVice);
                      });
                    }).forResult();
                    if (result2.bool) {
                      event2.result = {
                        bool: true,
                        cost_data: result2.links[0]
                      };
                    }
                  },
                  async content(event2, trigger2, player2) {
                    await player2.removeNewVice(event2.cost_data);
                    await player2.chooseToGainVice();
                  }
                },
                hhsg_qianhuan: {
                  trigger: {
                    player: "damageEnd",
                    target: "useCardToTarget"
                  },
                  filter(event2, player2) {
                    var _a;
                    const cards = player2.getExpansions("hhsg_qianhuan");
                    if (event2.name == "damage") {
                      return player2.countCards("he", (card) => {
                        return cards.every((cardx) => {
                          return get.suit(cardx) != get.suit(card);
                        });
                      });
                    }
                    if (!["basic", "trick"].includes(get.type(event2.card))) {
                      return false;
                    }
                    if (((_a = event2.targets) == null ? void 0 : _a.length) != 1) {
                      return false;
                    }
                    return cards.length;
                  },
                  async cost(event2, trigger2, player2) {
                    const cards = player2.getExpansions(event2.skill);
                    if (trigger2.name == "damage") {
                      event2.result = await player2.chooseCard(
                        get.prompt(event2.skill),
                        "\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A",
                        (card) => {
                          var _a;
                          return !((_a = get.event().suits) == null ? void 0 : _a.includes(get.suit(card)));
                        },
                        "he"
                      ).set(
                        "suits",
                        cards.map((card) => get.suit(card))
                      ).set("ai", (card) => 5 - get.value(card)).forResult();
                    } else {
                      const result2 = await player2.chooseButton([`###${get.prompt(event2.skill)}###\u79FB\u53BB\u4E00\u5F20\u724C\u5E76\u4EE4${get.translation(trigger2.card)}\u5BF9\u4F60\u65E0\u6548`, cards]).set("ai", (button) => {
                        if (get.event().eff < 0) {
                          return 1;
                        }
                        return 0;
                      }).set("eff", get.effect(player2, trigger2.card, trigger2.player, player2)).forResult();
                      if (result2.bool) {
                        event2.result = {
                          bool: true,
                          cost_data: result2.links
                        };
                      }
                    }
                  },
                  intro: {
                    mark(dialog, storage, player2) {
                      const cards = player2.getExpansions("hhsg_qianhuan");
                      if (player2.isUnderControl(true)) {
                        dialog.addAuto(cards);
                      } else {
                        return "\u5171\u6709" + get.cnNumber(cards.length) + "\u5F20\u724C";
                      }
                    },
                    markcount: "expansion"
                  },
                  onremove(player2, skill) {
                    const cards = player2.getExpansions(skill);
                    if (cards == null ? void 0 : cards.length) {
                      player2.loseToDiscardpile(cards);
                    }
                  },
                  async content(event2, trigger2, player2) {
                    if (trigger2.name == "damage") {
                      const next = player2.addToExpansion(event2.cards, "giveAuto", player2);
                      next.gaintag.add(event2.name);
                      await next;
                    } else {
                      await player2.loseToDiscardpile(event2.cost_data);
                      trigger2.getParent().excluded.add(player2);
                    }
                  }
                },
                hhsg_chanyuan: {
                  viceSkill: true,
                  init(player2, skill) {
                    player2.checkViceSkill(skill);
                  },
                  noRemoveVice: true
                },
                hhsg_jidao: {
                  mainSkill: true,
                  init(player2, skill) {
                    player2.checkMainSkill(skill);
                  },
                  trigger: {
                    global: "removeViceAfter"
                  },
                  getIndex(event2) {
                    return event2.vices;
                  },
                  logTarget: "player",
                  frequent: true,
                  async content(event2, trigger2, player2) {
                    await player2.draw();
                  }
                },
                hhsg_feisheng: {
                  viceSkill: true,
                  init(player2, skill) {
                    player2.checkViceSkill(skill);
                  },
                  trigger: {
                    player: "removeViceBegin"
                  },
                  getIndex(event2) {
                    return event2.vices;
                  },
                  filter(event2, player2, _3, name) {
                    var _a;
                    return (_a = get.character(name, 3)) == null ? void 0 : _a.includes("hhsg_feisheng");
                  },
                  frequent: true,
                  async content(event2, trigger2, player2) {
                    await player2.chooseDrawRecover(`###${get.translation(event2.name)}###\u6478\u4E24\u5F20\u724C\u6216\u56DE\u590D1\u70B9\u4F53\u529B`, 2, true);
                  }
                },
                hhsg_jinghe: {
                  trigger: {
                    global: "chooseToGainViceBegin"
                  },
                  filter(event2, player2) {
                    return event2.player != player2 && !event2.fromJinghe;
                  },
                  logTarget: "player",
                  async content(event2, trigger2, player2) {
                    trigger2.set("formJinghe", true);
                    trigger2.setContent(async (event3, trigger3, player3) => {
                      const list = get.viceCharacterList();
                      if (!list.length) {
                        game.log("\u6B66\u5C06\u724C\u5806\u5DF2\u7ECF\u7A7A\u4E86\uFF01");
                        return;
                      }
                      const gains = list.randomGets(2);
                      const result2 = await player3.chooseButton(["###\u7ECF\u5408###\u9009\u62E9\u4F5C\u4E3A\u526F\u5C06\u7684\u6B66\u5C06\u724C", [gains, "character"]], true).forResult();
                      if (!result2.bool) {
                        return;
                      }
                      await player3.gainNewVice(result2.links);
                      let num = player3.viceCharacters.length - 3;
                      if (num > 0) {
                        await player3.chooseToRemoveVice(num);
                      }
                    });
                  }
                }
              },
              translate: {
                _gainViceCharacter: "\u526F\u5C06",
                hhsg_tianshu: "\u5929\u4E66\u6B8B\u5377",
                hhsg_tianshu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u503C\u5927\u4E8E1\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u81EA\u5DF1\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u6478\u4E24\u5F20\u724C\u3002",
                hhsg_sadou: "\u6492\u8C46\u6210\u5175",
                hhsg_sadou_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4F60\u4F7F\u7528\u3002\u4F60\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u672A\u52A0\u5165\u6E38\u620F\u7684\u6B66\u5C06\u724C\u4F5C\u4E3A\u526F\u5C06\u3002",
                hhsg_tianshu_skill: "\u5929\u4E66\u6B8B\u5377",
                hhsg_tianshu_skill_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u503C\u5927\u4E8E1\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u81EA\u5DF1\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u6478\u4E24\u5F20\u724C\u3002",
                hhsg_zuoci: "\u5E7B\u5DE6\u6148",
                hhsg_zuoci_prefix: "\u5E7B",
                hhsg_huashen: "\u5316\u8EAB",
                hhsg_huashen_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5E76\u58F0\u660E\u5176\u6B66\u5C06\u724C\u4E0A\u7684\u4E00\u4E2A\u6280\u80FD\uFF0C\u7136\u540E\u4F60\u83B7\u5F97\u6B64\u6280\u80FD\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002",
                hhsg_xinsheng: "\u65B0\u751F",
                hhsg_xinsheng_info: "\u4E3B\u5C06\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u79FB\u53BB\u4E00\u5F20\u526F\u5C06\uFF0C\u7136\u540E\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u672A\u52A0\u5165\u6E38\u620F\u7684\u6B66\u5C06\u724C\u4F5C\u4E3A\u526F\u5C06\u3002",
                hhsg_yuji: "\u5E7B\u4E8E\u5409",
                hhsg_yuji_prefix: "\u5E7B",
                hhsg_qianhuan: "\u5343\u5E7B",
                hhsg_qianhuan_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u53EF\u4EE5\u5C06\u4E00\u5F20\u4E0E\u201C\u5343\u5E7B\u201D\u724C\u82B1\u8272\u5747\u4E0D\u540C\u7684\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u3002\u5F53\u4F60\u6210\u4E3A\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u7684\u552F\u4E00\u76EE\u6807\u65F6\uFF0C\u53EF\u4EE5\u79FB\u53BB\u4E00\u5F20\u201C\u5343\u5E7B\u201D\u724C\uFF0C\u4EE4\u6B64\u724C\u5BF9\u4F60\u65E0\u6548\u3002",
                hhsg_chanyuan: "\u7F20\u6028",
                hhsg_chanyuan_info: "\u526F\u5C06\u6280\uFF0C\u6B64\u6B66\u5C06\u724C\u4E0D\u53EF\u88AB\u79FB\u9664\u3002",
                hhsg_nanhualaoxian: "\u5E7B\u5357\u534E\u8001\u4ED9",
                hhsg_nanhualaoxian_prefix: "\u5E7B",
                hhsg_jidao: "\u796D\u7977",
                hhsg_jidao_info: "\u4E3B\u5C06\u6280\uFF0C\u4E00\u540D\u89D2\u8272\u79FB\u9664\u6B66\u5C06\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u3002",
                hhsg_feisheng: "\u98DE\u5347",
                hhsg_feisheng_info: "\u526F\u5C06\u6280\uFF0C\u6B64\u6B66\u5C06\u724C\u88AB\u79FB\u9664\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1.\u6062\u590D1\u70B9\u4F53\u529B\uFF1B2.\u6478\u4E24\u5F20\u724C\u3002",
                hhsg_jinghe: "\u7ECF\u5408",
                hhsg_jinghe_info: "\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5373\u5C06\u83B7\u5F97\u526F\u5C06\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u6539\u4E3A\u968F\u673A\u89C2\u770B\u4E24\u5F20\u672A\u52A0\u5165\u6E38\u620F\u7684\u6B66\u5C06\u724C\uFF0C\u7136\u540E\u5176\u9009\u62E9\u4E00\u5F20\u4F5C\u4E3A\u83B7\u5F97\u7684\u526F\u5C06\u3002"
              }
            },
            get: {
              viceCharacterList() {
                var _a;
                let list = ((_a = _status.characterlist) != null ? _a : game.initCharacterList()).slice(0);
                game.filterPlayer2().forEach((current) => {
                  list.removeArray(get.nameList(current));
                  list.removeArray(get.viceCharacter(current));
                });
                return list;
              },
              viceCharacter(player2) {
                var _a;
                if (!player2) {
                  return [];
                }
                (_a = player2.viceCharacters) != null ? _a : player2.viceCharacters = [];
                return player2.viceCharacters;
              }
            },
            eltc: {
              async chooseToRemoveVice(event2, trigger2, player2) {
                var _a, _b;
                (_a = player2.viceCharacters) != null ? _a : player2.viceCharacters = [];
                const num = Math.min(event2.num, player2.viceCharacters.length);
                if (num <= 0) {
                  return;
                }
                const result2 = await player2.chooseButton([`\u9009\u62E9\u79FB\u9664${get.cnNumber(num)}\u540D\u526F\u5C06`, [player2.viceCharacters, "character"]], num, true).set("filterButton", (button) => {
                  const { canRemove } = get.event();
                  return canRemove(button);
                }).set("canRemove", (button) => {
                  var _a2;
                  return (_a2 = get.character(button.link, 3)) == null ? void 0 : _a2.every((skill) => {
                    var _a3;
                    return !((_a3 = get.info(skill)) == null ? void 0 : _a3.noRemoveVice);
                  });
                }).forResult();
                if ((result2 == null ? void 0 : result2.bool) && ((_b = result2.links) == null ? void 0 : _b.length)) {
                  await player2.removeNewVice(result2.links);
                }
              },
              async chooseToGainVice(event2, trigger2, player2) {
                const list = get.viceCharacterList();
                if (!list.length) {
                  game.log("\u6B66\u5C06\u724C\u5806\u5DF2\u7ECF\u7A7A\u4E86\uFF01");
                  return;
                }
                const gains = list.randomGets(event2.num);
                await player2.gainNewVice(gains);
                let num = player2.viceCharacters.length - 3;
                if (num > 0) {
                  await player2.chooseToRemoveVice(num);
                }
              }
            },
            eltp: {
              updateVices() {
                var _a;
                (_a = this.viceCharacters) != null ? _a : this.viceCharacters = [];
                if (this.viceCharacters.length) {
                  this.markSkill("_gainViceCharacter");
                } else {
                  this.unmarkSkill("_gainViceCharacter");
                }
              },
              checkViceSkill(skill, disable) {
                if (this.hasSkillTag("alwaysViceSkill")) {
                  return true;
                }
                if (get.viceCharacter(this).some((name) => {
                  return game.expandSkills(get.character(name, 3).slice(0)).includes(skill);
                })) {
                  return true;
                }
                if (disable !== false) {
                  this.awakenSkill(skill);
                }
                return false;
              },
              checkMainSkill(skill, disable) {
                if (this.hasSkillTag("alwaysMainSkill")) {
                  return true;
                }
                if (get.nameList(this).some((name) => {
                  return game.expandSkills(get.character(name, 3).slice(0)).includes(skill);
                })) {
                  return true;
                }
                if (disable !== false) {
                  this.awakenSkill(skill);
                }
                return false;
              },
              chooseToGainVice(num = 1) {
                const next = game.createEvent("chooseToGainVice");
                next.player = this;
                next.num = num;
                next.setContent("chooseToGainVice");
                return next;
              },
              chooseToRemoveVice(num = 1) {
                const next = game.createEvent("chooseToRemoveVice");
                next.player = this;
                next.num = num;
                next.setContent("chooseToRemoveVice");
                return next;
              },
              gainNewVice(vices) {
                var _a;
                if (!Array.isArray(vices)) {
                  vices = [vices];
                }
                const player2 = this;
                (_a = player2.viceCharacters) != null ? _a : player2.viceCharacters = [];
                player2.viceCharacters.addArray(vices);
                game.broadcastAll(
                  function(player3, list) {
                    const cards = [];
                    for (let i = 0; i < list.length; i++) {
                      const cardname = "huashen_card_" + list[i];
                      lib.card[cardname] = {
                        fullimage: true,
                        image: "character/" + list[i]
                      };
                      lib.translate[cardname] = get.rawName2(list[i]);
                      const card = game.createCard(cardname, "", "");
                      card.setBackground(list[i], "character");
                      cards.push(card);
                    }
                    player3.$draw(cards, "nobroadcast");
                  },
                  player2,
                  vices
                );
                game.log(player2, "\u83B7\u5F97\u4E86", "#g\u526F\u5C06", `#y${get.translation(vices)}`);
                vices.forEach((name) => player2.flashAvatar(null, name));
                const next = game.createEvent("gainVice");
                next.player = this;
                next.vices = vices;
                next.setContent(async (event2, trigger2, player3) => {
                  game.broadcastAll((player4, list) => {
                    player4.viceCharacters = list;
                  }, player3.viceCharacters);
                  const skills = player3.viceCharacters.reduce((list, name) => {
                    return list.addArray(get.character(name, 3));
                  }, []);
                  player3.updateVices();
                  await player3.addAdditionalSkills("_gainViceCharacter", skills);
                  await game.delayx(2);
                });
                return next;
              },
              removeNewVice(vices) {
                var _a;
                if (!Array.isArray(vices)) {
                  vices = [vices];
                }
                const player2 = this;
                (_a = player2.viceCharacters) != null ? _a : player2.viceCharacters = [];
                player2.viceCharacters.removeArray(vices);
                game.broadcastAll(
                  function(player3, list) {
                    const cards = [];
                    for (let i = 0; i < list.length; i++) {
                      const cardname = "huashen_card_" + list[i];
                      lib.card[cardname] = {
                        fullimage: true,
                        image: "character/" + list[i]
                      };
                      lib.translate[cardname] = get.rawName2(list[i]);
                      const card = game.createCard(cardname, "", "");
                      card.setBackground(list[i], "character");
                      cards.push(card);
                    }
                    player3.$throw(cards, 1e3, "nobroadcast");
                  },
                  player2,
                  vices
                );
                game.log(player2, "\u79FB\u53BB\u4E86", "#g\u526F\u5C06", `#y${get.translation(vices)}`);
                const next = game.createEvent("removeVice");
                next.player = this;
                next.vices = vices;
                next.setContent(async (event2, trigger2, player3) => {
                  game.broadcastAll((player4, list) => {
                    player4.viceCharacters = list;
                  }, player3.viceCharacters);
                  const skills = player3.viceCharacters.reduce((list, name) => {
                    return list.addArray(get.character(name, 3));
                  }, []);
                  player3.updateVices();
                  await player3.addAdditionalSkills("_gainViceCharacter", skills);
                  await game.delayx(2);
                });
                return next;
              }
            },
            game: {}
          };
          var func = function(pack2) {
            for (var i in pack2.pack) {
              for (var j in pack2.pack[i]) {
                lib[i][j] = pack2.pack[i][j];
              }
            }
            for (var i in pack2.eltc) {
              lib.element.content[i] = pack2.eltc[i];
            }
            for (var i in pack2.eltp) {
              lib.element.player[i] = pack2.eltp[i];
            }
            for (var i in pack2.game) {
              game[i] = pack2.game[i];
            }
            for (var i in pack2.get) {
              get[i] = pack2.get[i];
            }
            lib.new_huanhuazhizhan = pack2;
          };
          func(pack);
        },
        content: {
          cardPile: function(list) {
            for (let i = 0; i < list.length; i++) {
              if (list[i][2] == "muniu") {
                list[i][2] = "hhsg_tianshu";
              }
              if (list[i].containsAll("lebu", 6, "heart") || list[i].containsAll("wuxie", "diamond", 12)) {
                list[i][2] = "hhsg_sadou";
              }
            }
            return list;
          }
        }
      },
      duzhansanguo: {
        name: "\u6BD2\u6218\u4E09\u56FD",
        mode: "identity",
        intro: "\u724C\u5806\u4E2D\u989D\u5916\u6DFB\u52A010%\u7684\u6BD2",
        showcase: function(init) {
          var node = this;
          var func = function() {
            var card = game.createCard("du", "noclick");
            node.nodes.push(card);
            card.style.position = "absolute";
            var rand1 = Math.round(Math.random() * 100);
            var rand2 = Math.round(Math.random() * 100);
            var rand3 = Math.round(Math.random() * 40) - 20;
            card.style.left = "calc(" + rand1 + "% - " + rand1 + "px)";
            card.style.top = "calc(" + rand2 + "% - " + rand2 + "px)";
            card.style.transform = "scale(0.8) rotate(" + rand3 + "deg)";
            card.style.opacity = 0;
            node.appendChild(card);
            ui.refresh(card);
            card.style.opacity = 1;
            card.style.transform = "scale(1) rotate(" + rand3 + "deg)";
            if (node.nodes.length > 7) {
              setTimeout(function() {
                while (node.nodes.length > 5) {
                  node.nodes.shift().delete();
                }
              }, 500);
            }
          };
          if (init) {
            node.nodes = [];
            for (var i = 0; i < 5; i++) {
              func();
            }
          }
          node.showcaseinterval = setInterval(func, 1e3);
        },
        content: {
          cardPile: function(list) {
            game.identityVideoName = "\u6BD2\u6218\u4E09\u56FD\u6740";
            lib.config.bannedcards.remove("du");
            if (game.bannedcards) {
              game.bannedcards.remove("du");
            }
            var num = Math.ceil(list.length / 10);
            while (num--) {
              list.push([["heart", "diamond", "club", "spade"].randomGet(), Math.ceil(Math.random() * 13), "du"]);
            }
            return list;
          }
        }
      },
      daozhiyueying: {
        name: "\u5BFC\u5E08\u6708\u82F1",
        mode: "identity",
        intro: "\u724C\u5806\u4E2D\u6240\u6709\u666E\u901A\u9526\u56CA\u724C\u6570\u91CF\u7FFB\u500D\uFF1B\u79FB\u9664\u62E5\u6709\u96C6\u667A\u6280\u80FD\u7684\u89D2\u8272",
        showcase: function(init) {
          var node = this;
          var player1, player2;
          if (init) {
            player1 = ui.create.player(null, true).init("huangyueying");
            player2 = ui.create.player(null, true);
            if (lib.character.jsp_huangyueying) {
              player2.init("jsp_huangyueying");
            } else if (lib.character.re_huangyueying) {
              player2.init("re_huangyueying");
            } else {
              player2.init("huangyueying");
            }
            player1.style.left = "20px";
            player1.style.top = "20px";
            player1.style.transform = "scale(0.9)";
            player1.node.count.innerHTML = "2";
            player1.node.count.dataset.condition = "mid";
            player2.style.left = "auto";
            player2.style.right = "20px";
            player2.style.top = "20px";
            player2.style.transform = "scale(0.9)";
            player2.node.count.innerHTML = "2";
            player2.node.count.dataset.condition = "mid";
            this.appendChild(player1);
            this.appendChild(player2);
            this.player1 = player1;
            this.player2 = player2;
          } else {
            player1 = this.player1;
            player2 = this.player2;
          }
          var createCard = function(wuxie) {
            var card;
            if (wuxie) {
              card = game.createCard("wuxie", "noclick");
              card.style.transform = "scale(0.9)";
            } else {
              card = ui.create.card(null, "noclick", true);
            }
            card.style.opacity = 0;
            card.style.position = "absolute";
            card.style.zIndex = 2;
            card.style.margin = 0;
            return card;
          };
          var func = function() {
            game.linexy([player1.getLeft() + player1.offsetWidth / 2, player1.getTop() + player1.offsetHeight / 2, player2.getLeft() + player2.offsetWidth / 2, player2.getTop() + player2.offsetHeight / 2], node);
            var card = createCard(true);
            card.style.left = "43px";
            card.style.top = "58px";
            node.appendChild(card);
            ui.refresh(card);
            card.style.opacity = 1;
            card.style.transform = "scale(0.9) translate(137px,152px)";
            setTimeout(function() {
              card.delete();
            }, 1e3);
            player1.node.count.innerHTML = "1";
            setTimeout(function() {
              if (!node.showcaseinterval) {
                return;
              }
              player1.node.count.innerHTML = "2";
              var card2 = createCard();
              card2.style.left = "43px";
              card2.style.top = "58px";
              card2.style.transform = "scale(0.9) translate(137px,152px)";
              node.appendChild(card2);
              ui.refresh(card2);
              card2.style.opacity = 1;
              card2.style.transform = "scale(0.9)";
              setTimeout(function() {
                card2.delete();
              }, 1e3);
            }, 300);
            setTimeout(function() {
              if (!node.showcaseinterval) {
                return;
              }
              player2.node.count.innerHTML = "1";
              game.linexy([player2.getLeft() + player2.offsetWidth / 2, player2.getTop() + player2.offsetHeight / 2, player1.getLeft() + player1.offsetWidth / 2, player1.getTop() + player1.offsetHeight / 2], node);
              var card2 = createCard(true);
              card2.style.left = "auto";
              card2.style.right = "43px";
              card2.style.top = "58px";
              node.appendChild(card2);
              ui.refresh(card2);
              card2.style.opacity = 1;
              card2.style.transform = "scale(0.9) translate(-137px,152px)";
              setTimeout(function() {
                card2.delete();
              }, 700);
              setTimeout(function() {
                if (!node.showcaseinterval) {
                  return;
                }
                player2.node.count.innerHTML = "2";
                var card3 = createCard();
                card3.style.left = "auto";
                card3.style.right = "43px";
                card3.style.top = "58px";
                card3.style.transform = "scale(0.9) translate(-137px,152px)";
                node.appendChild(card3);
                ui.refresh(card3);
                card3.style.opacity = 1;
                card3.style.transform = "scale(0.9)";
                setTimeout(function() {
                  card3.delete();
                }, 700);
              }, 300);
            }, 1e3);
          };
          node.showcaseinterval = setInterval(func, 2200);
          func();
        },
        init: function() {
          for (const i in lib.character) {
            const { skills } = get.character(i), checked = [];
            const check = (skill) => {
              if (checked.includes(skill)) {
                return false;
              }
              checked.add(skill);
              if (lib.translate[skill] == "\u96C6\u667A") {
                return true;
              }
              let { derivation } = get.info(skill);
              if (!derivation) {
                return false;
              }
              if (!Array.isArray(derivation)) {
                derivation = [derivation];
              }
              return derivation.some(check);
            };
            if (skills.some(check)) {
              get.character(i).isUnseen = true;
            }
          }
        },
        content: {
          cardPile: function(list) {
            game.identityVideoName = "\u5BFC\u5E08\u6708\u82F1";
            var list2 = [];
            for (var i = 0; i < list.length; i++) {
              list2.push(list[i]);
              if (get.type(list[i][2]) == "trick") {
                list2.push(list[i]);
              }
            }
            return list2;
          }
        }
      },
      weiwoduzun: {
        name: "\u552F\u6211\u72EC\u5C0A",
        mode: "identity",
        intro: ["\u724C\u5806\u4E2D\u6740\u7684\u6570\u91CF\u589E\u52A030%", "\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4E3B\u516C\u83B7\u5F97\u4E00\u679A\u6218\u795E\u6807\u8BB0", "\u62E5\u6709\u6218\u795E\u6807\u8BB0\u7684\u89D2\u8272\u6740\u9020\u6210\u7684\u4F24\u5BB3+1", "\u53D7\u5230\u6740\u9020\u6210\u7684\u4F24\u5BB3\u540E\u6218\u795E\u5370\u8BB0\u5C06\u79FB\u5230\u4F24\u5BB3\u6765\u6E90\u7684\u6B66\u5C06\u724C\u4E0A"],
        showcase: function(init) {
          var node = this;
          var player2;
          if (init) {
            player2 = ui.create.player(null, true);
            player2.node.avatar.style.backgroundSize = "cover";
            player2.node.avatar.setBackgroundImage("image/mode/boss/character/boss_lvbu2.jpg");
            player2.node.avatar.show();
            player2.style.left = "calc(50% - 75px)";
            player2.style.top = "20px";
            player2.node.count.remove();
            player2.node.hp.remove();
            player2.style.transition = "all 0.5s";
            node.appendChild(player2);
            node.playernode = player2;
          } else {
            player2 = node.playernode;
          }
          var num = 0;
          var num2 = 0;
          this.showcaseinterval = setInterval(function() {
            var dx, dy;
            if (num2 % 5 == 0) {
              player2.classList.add("zoomin3");
              player2.hide();
              player2.style.transitionDuration = "0.7s";
              setTimeout(function() {
                player2.style.transitionProperty = "none";
                player2.classList.remove("zoomin3");
                player2.classList.add("zoomout2");
                setTimeout(function() {
                  player2.style.transitionProperty = "";
                  player2.classList.remove("zoomout2");
                  player2.show();
                }, 500);
              }, 700);
              for (var i = 0; i < 5; i++) {
                switch (i) {
                  case 0:
                    dx = -180;
                    dy = 0;
                    break;
                  case 1:
                    dx = -140;
                    dy = 100;
                    break;
                  case 2:
                    dx = 0;
                    dy = 155;
                    break;
                  case 3:
                    dx = 140;
                    dy = 100;
                    break;
                  case 4:
                    dx = 180;
                    dy = 0;
                    break;
                }
                var card = game.createCard("sha", "noclick");
                card.style.left = "calc(50% - 52px)";
                card.style.top = "68px";
                card.style.position = "absolute";
                card.style.margin = 0;
                card.style.zIndex = 2;
                card.style.opacity = 0;
                node.appendChild(card);
                ui.refresh(card);
                card.style.opacity = 1;
                card.style.transform = "translate(" + dx + "px," + dy + "px)";
                setTimeout(
                  /* @__PURE__ */ (function(card2) {
                    return function() {
                      card2.delete();
                    };
                  })(card),
                  700
                );
              }
            }
            num2++;
            if (num >= 5) {
              num = 0;
            }
          }, 700);
        },
        init: function() {
          game.identityVideoName = "\u552F\u6211\u72EC\u5C0A";
          lib.skill.weiwoduzun = {
            mark: true,
            intro: {
              content: "\u6740\u9020\u6210\u7684\u4F24\u5BB3+1"
            },
            group: ["weiwoduzun_damage", "weiwoduzun_lose"],
            subSkill: {
              damage: {
                trigger: { source: "damageBegin" },
                forced: true,
                filter: function(event2) {
                  return event2.card && event2.card.name == "sha" && event2.notLink();
                },
                content: function() {
                  trigger.num++;
                }
              },
              lose: {
                trigger: { player: "damageEnd" },
                forced: true,
                filter: function(event2) {
                  return event2.source && event2.source.isAlive();
                },
                content: function() {
                  player.removeSkill("weiwoduzun");
                  trigger.source.addSkill("weiwoduzun");
                }
              }
            }
          };
          lib.translate.weiwoduzun = "\u6218\u795E";
          lib.translate.weiwoduzun_bg = "\u5C0A";
        },
        content: {
          cardPile: function(list) {
            var num = 0;
            for (var i = 0; i < list.length; i++) {
              if (list[i][2] == "sha") {
                num++;
              }
            }
            num = Math.round(num * 0.3);
            if (num <= 0) {
              return list;
            }
            while (num--) {
              var nature = "";
              var rand = Math.random();
              if (rand < 0.15) {
                nature = "fire";
              } else if (rand < 0.3) {
                nature = "thunder";
              }
              var suit = ["heart", "spade", "club", "diamond"].randomGet();
              var number = Math.ceil(Math.random() * 13);
              if (nature) {
                list.push([suit, number, "sha", nature]);
              } else {
                list.push([suit, number, "sha"]);
              }
            }
            return list;
          },
          gameStart: function() {
            if (_status.mode == "zhong") {
              game.zhong.addSkill("weiwoduzun");
            } else {
              game.zhu.addSkill("weiwoduzun");
            }
          }
        }
      },
      tongxingzhizheng: {
        name: "\u540C\u59D3\u4E4B\u4E89",
        mode: "versus",
        submode: "2v2",
        intro: "\u59D3\u6C0F\u76F8\u540C\u7684\u6B66\u5C06\u7EC4\u5408\u4E00\u961F",
        showcase: function(init) {
          var node = this;
          var getList = function() {
            var list = [
              ["guanyu", "guanping", "guansuo", "guanyinping"],
              ["caocao", "caopi", "caozhi", "caorui"],
              ["liubei", "liushan", "liuchen"],
              ["re_xiahouyuan", "xiahouba", "xiahoushi"],
              ["sunjian", "sunquan", "sunce"],
              ["sp_zhangjiao", "re_zhangliang", "zhangbao"],
              ["zhugeliang", "zhugeguo", "zhugejin", "zhugeke"],
              ["mateng", "machao", "old_madai", "mayunlu"]
            ];
            list.randomSort();
            var list2 = [];
            for (var i2 = 0; i2 < list.length; i2++) {
              list2 = list2.concat(list[i2]);
            }
            node.list = list2;
          };
          var func = function() {
            if (!node.list.length) {
              getList();
            }
            var card = ui.create.player(null, true);
            card.init(node.list.shift());
            card.node.marks.remove();
            card.node.count.remove();
            card.node.hp.remove();
            node.nodes.push(card);
            card.style.position = "absolute";
            var rand1 = Math.round(Math.random() * 100);
            var rand2 = Math.round(Math.random() * 100);
            var rand3 = Math.round(Math.random() * 40) - 20;
            card.style.left = "calc(" + rand1 + "% - " + rand1 * 1.5 + "px)";
            card.style.top = "calc(" + rand2 + "% - " + rand2 * 1.8 + "px)";
            card.style.transform = "scale(1.2) rotate(" + rand3 + "deg)";
            card.style.opacity = 0;
            ui.refresh(card);
            node.appendChild(card);
            ui.refresh(card);
            card.style.transform = "scale(0.9) rotate(" + rand3 + "deg)";
            card.style.opacity = 1;
            if (node.nodes.length > 4) {
              setTimeout(function() {
                while (node.nodes.length > 3) {
                  node.nodes.shift().delete();
                }
              }, 500);
            }
          };
          node.list = [];
          if (init) {
            node.nodes = [];
            for (var i = 0; i < 3; i++) {
              func();
            }
          }
          node.showcaseinterval = setInterval(func, 1e3);
        },
        init: function() {
          var map = {};
          var map3 = [];
          for (var i in lib.character) {
            if (lib.filter.characterDisabled(i)) {
              continue;
            }
            if (lib.character[i][1] == "key") {
              continue;
            }
            var list = get.characterSurname(i);
            for (var j of list) {
              var surname = j[0];
              if (!surname) {
                continue;
              }
              if (!map[surname]) {
                map[surname] = [];
              }
              map[surname].push(i);
            }
          }
          for (var i in map) {
            if (map[i].length < 6) {
              delete map[i];
            } else {
              map3.push(i);
            }
          }
          _status.brawl.map = map;
          _status.brawl.map3 = map3;
        },
        content: {
          submode: "two",
          chooseCharacterFixed: true,
          chooseCharacter: function(list, player2) {
            game.versusVideoName = "\u540C\u59D3\u4E4B\u4E89";
            _status.noReplaceCharacter = true;
            if (player2.side == game.me.side) {
              if (_status.brawl.mylist) {
                return _status.brawl.mylist.randomGets(2);
              }
            } else {
              if (_status.brawl.enemylist) {
                return _status.brawl.enemylist.randomGets(2);
              }
            }
            var surname = _status.brawl.map3.randomRemove();
            var list = _status.brawl.map[surname];
            if (player2 == game.me) {
              _status.brawl.mylist = list;
            } else {
              _status.brawl.enemylist = list;
            }
            return list.randomRemove(3);
          }
        }
      },
      tongqueduopao: {
        name: "\u94DC\u96C0\u593A\u888D",
        mode: "identity",
        intro: ["\u4E3B\u516C\u5FC5\u9009\u66F9\u64CD", "\u5176\u4F59\u73A9\u5BB6\u4ECE\u66F9\u4F11\u3001\u6587\u8058\u3001\u66F9\u6D2A\u3001\u5F20\u90C3\u3001\u590F\u4FAF\u6E0A\u3001\u5F90\u6643\u3001\u8BB8\u891A\u8FD9\u4E9B\u6B66\u5C06\u4E2D\u968F\u673A\u9009\u4E2D\u4E00\u4E2A", "\u6E38\u620F\u5F00\u59CB\u65F6\u5C06\u9E92\u9E9F\u5F13\u548C\u722A\u9EC4\u98DE\u7535\u5404\u7F6E\u4E8E\u6BCF\u540D\u89D2\u8272\u7684\u88C5\u5907\u533A\u5185\uFF0C\u5927\u5B9B\u9A6C\u6D17\u5165\u724C\u5806\uFF0C\u79FB\u9664\u5176\u4ED6\u7684\u6B66\u5668\u724C\u548C\u5750\u9A91\u724C"],
        init: function() {
          game.saveConfig("player_number", "8", "identity");
          game.saveConfig("double_character", false, "identity");
        },
        showcase: function(init) {
          var node = this;
          var list = ["re_caoxiu", "re_wenpin", "tw_re_caohong", "re_zhanghe", "ol_xiahouyuan", "ol_xuhuang", "re_xuzhu"];
          list.randomSort();
          list.push("re_caocao");
          var func = function() {
            var card = ui.create.player(null, true);
            card.init(list.shift());
            card.node.marks.remove();
            card.node.count.remove();
            card.node.hp.remove();
            node.nodes.push(card);
            card.style.position = "absolute";
            card.style.zIndex = 2;
            card.style.transition = "all 2s";
            var rand1 = Math.round(Math.random() * 100);
            var rand2 = Math.round(Math.random() * 100);
            var rand3 = Math.round(Math.random() * 40) - 20;
            card.style.left = "calc(" + rand1 + "% - " + rand1 * 1.5 + "px)";
            card.style.top = "calc(" + rand2 + "% - " + rand2 * 1.8 + "px)";
            card.style.transform = "scale(0.8) rotate(" + rand3 + "deg)";
            node.appendChild(card);
            ui.refresh(card);
          };
          var list2 = ["qilin", "dawan", "zhuahuang"];
          var func2 = function() {
            var card = game.createCard(list2.shift(), "noclick");
            node.nodes.push(card);
            card.style.position = "absolute";
            card.style.zIndex = 2;
            card.style.transition = "all 2s";
            var rand1 = Math.round(Math.random() * 100);
            var rand2 = Math.round(Math.random() * 100);
            var rand3 = Math.round(Math.random() * 40) - 20;
            card.style.left = "calc(" + rand1 + "% - " + rand1 + "px)";
            card.style.top = "calc(" + rand2 + "% - " + rand2 + "px)";
            card.style.transform = "rotate(" + rand3 + "deg)";
            node.appendChild(card);
            ui.refresh(card);
          };
          if (init) {
            node.nodes = [];
          } else {
            while (node.nodes.length) {
              node.nodes.shift().remove();
            }
          }
          for (var i = 0; i < 5; i++) {
            func();
          }
          for (var i = 0; i < 3; i++) {
            func2();
            func();
          }
          var func3 = function() {
            for (var i2 = 0; i2 < node.nodes.length; i2++) {
              var card = node.nodes[i2];
              if (card.classList.contains("player")) {
                var rand1 = Math.round(Math.random() * 100);
                var rand2 = Math.round(Math.random() * 100);
                var rand3 = Math.round(Math.random() * 40) - 20;
                card.style.left = "calc(" + rand1 + "% - " + rand1 * 1.5 + "px)";
                card.style.top = "calc(" + rand2 + "% - " + rand2 * 1.8 + "px)";
                card.style.transform = "scale(0.8) rotate(" + rand3 + "deg)";
              } else {
                var rand1 = Math.round(Math.random() * 100);
                var rand2 = Math.round(Math.random() * 100);
                var rand3 = Math.round(Math.random() * 40) - 20;
                card.style.left = "calc(" + rand1 + "% - " + rand1 + "px)";
                card.style.top = "calc(" + rand2 + "% - " + rand2 + "px)";
                card.style.transform = "rotate(" + rand3 + "deg)";
              }
            }
          };
        },
        content: {
          cardPile: function(list) {
            for (var i = 0; i < list.length; i++) {
              var subtype = get.subtype(list[i][2]);
              if (subtype == "equip1" || subtype == "equip3" || subtype == "equip4") {
                list.splice(i--, 1);
              }
            }
            for (var i = 0; i < 8; i++) {
              list.push([["heart", "diamond", "club", "spade"].randomGet(), Math.ceil(Math.random() * 13), "dawan"]);
            }
            return list;
          },
          gameStart: function() {
            game.identityVideoName = "\u94DC\u96C0\u593A\u888D";
            for (var i = 0; i < game.players.length; i++) {
              game.players[i].$equip(game.createCard("qilin"));
              game.players[i].$equip(game.createCard("zhuahuang"));
            }
          },
          submode: "normal",
          list: ["re_caoxiu", "re_wenpin", "tw_re_caohong", "re_zhanghe", "ol_xiahouyuan", "ol_xuhuang", "re_xuzhu"],
          chooseCharacterFixed: true,
          chooseCharacterAi: function(player2) {
            if (player2 == game.zhu) {
              player2.init("re_caocao");
            } else {
              _status.brawl.list.remove(game.me.name);
              player2.init(_status.brawl.list.randomRemove());
            }
          },
          chooseCharacter: function() {
            _status.noReplaceCharacter = true;
            if (game.me == game.zhu) {
              return ["re_caocao"];
            } else {
              _status.brawl.list.randomSort();
              return _status.brawl.list;
            }
          }
        }
      },
      // shenrudihou:{
      //	 name:'深入敌后',
      //	 mode:'versus',
      //	 submode:'1v1',
      //	 intro:'选将阶段选择武将和对战阶段选择上场的武将都由对手替你选择，而且你不知道对手为你选择了什么武将'
      // },
      tongjiangmoshi: {
        name: "\u540C\u5C06\u6A21\u5F0F",
        mode: "identity",
        intro: "\u73A9\u5BB6\u9009\u62E9\u4E00\u4E2A\u6B66\u5C06\uFF0C\u6240\u6709\u89D2\u8272\u5747\u4F7F\u7528\u6B64\u6B66\u5C06",
        showcase: function(init) {
          if (init) {
            this.nodes = [];
          } else {
            while (this.nodes.length) {
              this.nodes.shift().remove();
            }
          }
          var lx = this.offsetWidth / 2 - 120;
          var ly = Math.min(lx, this.offsetHeight / 2 - 60);
          var setPos = function(node2) {
            var i2 = node2.index;
            var deg = Math.PI / 4 * i2;
            var dx = Math.round(lx * Math.cos(deg));
            var dy = Math.round(ly * Math.sin(deg));
            node2.style.transform = "translate(" + dx + "px," + dy + "px)";
          };
          for (var i = 0; i < 8; i++) {
            var node = ui.create.player(null, true);
            this.nodes.push(node);
            node.init("zuoci");
            node.classList.add("minskin");
            node.node.marks.remove();
            node.node.hp.remove();
            node.node.count.remove();
            node.style.left = "calc(50% - 60px)";
            node.style.top = "calc(50% - 60px)";
            node.index = i;
            node.style.borderRadius = "100%";
            node.node.avatar.style.borderRadius = "100%";
            node.node.name.remove();
            setPos(node);
            this.appendChild(node);
          }
          var nodes = this.nodes;
          this.showcaseinterval = setInterval(function() {
            for (var i2 = 0; i2 < nodes.length; i2++) {
              nodes[i2].index++;
              if (nodes[i2].index > 7) {
                nodes[i2].index = 0;
              }
              setPos(nodes[i2]);
            }
          }, 1e3);
        },
        content: {
          gameStart: function() {
            game.identityVideoName = "\u540C\u5C06\u6A21\u5F0F";
            var target2 = _status.mode == "zhong" ? game.zhong : game.zhu;
            if (get.config("double_character")) {
              target2.init(game.me.name1, game.me.name2);
            } else {
              target2.init(game.me.name1);
            }
            target2.hp++;
            target2.maxHp++;
            target2.update();
            if (get.config("choose_group")) {
              var list = lib.group.slice(0);
              list.remove("shen");
              game.players.forEach((i) => {
                if (i.group == "shen" && i != game.me) {
                  var group = list.randomGet();
                  i.group = group;
                  i.node.name.dataset.nature = get.groupnature(group);
                  i.update();
                }
              });
            }
          },
          chooseCharacterAi: function(player2, list, list2, back) {
            if (player2 == game.zhu) {
              return;
            } else {
              if (get.config("double_character")) {
                player2.init(game.me.name1, game.me.name2);
              } else {
                player2.init(game.me.name1);
              }
            }
          },
          chooseCharacter: function(list, list2, num) {
            if (game.me != game.zhu) {
              return list.slice(0, list2);
            } else {
              if (_status.event.zhongmode) {
                return list.slice(0, 6);
              } else {
                return list.concat(list2.slice(0, num));
              }
            }
          },
          chooseCharacterBefore: function() {
            if (_status.mode == "purple") {
              _status.mode = "normal";
            }
          }
        }
      },
      jiazuzhizheng: {
        name: "\u5BB6\u65CF\u4E4B\u4E89",
        mode: "versus",
        submode: "2v2",
        intro: "\u52BF\u529B\u76F8\u540C\u7684\u6B66\u5C06\u7EC4\u5408\u4E00\u961F\uFF0C\u83B7\u5F97\u4E13\u5C5E\u52BF\u529B\u6280\u80FD",
        showcase: function(init) {
          var node = this;
          var getList = function() {
            var list = [
              ["liubei", "guanyu", "zhangfei"],
              ["caocao", "guojia", "xunyu"],
              ["sunquan", "zhangzhang", "zhouyu"],
              ["re_yuanshao", "guotufengji", "yj_jushou"],
              ["jin_simayi", "jin_simazhao", "jin_wangyuanji"]
            ];
            if (_status.keyVerified) {
              list.push(["key_yuri", "key_yuzuru", "sp_key_kanade"]);
            }
            list.randomSort();
            var list2 = [];
            for (var i2 = 0; i2 < list.length; i2++) {
              list2 = list2.concat(list[i2]);
            }
            node.list = list2;
          };
          var func = function() {
            if (!node.list.length) {
              getList();
            }
            var card = ui.create.player(null, true);
            card.init(node.list.shift());
            card.node.marks.remove();
            card.node.count.remove();
            card.node.hp.remove();
            node.nodes.push(card);
            card.style.position = "absolute";
            var rand1 = Math.round(Math.random() * 100);
            var rand2 = Math.round(Math.random() * 100);
            var rand3 = Math.round(Math.random() * 40) - 20;
            card.style.left = "calc(" + rand1 + "% - " + rand1 * 1.5 + "px)";
            card.style.top = "calc(" + rand2 + "% - " + rand2 * 1.8 + "px)";
            card.style.transform = "scale(1.2) rotate(" + rand3 + "deg)";
            card.style.opacity = 0;
            ui.refresh(card);
            node.appendChild(card);
            ui.refresh(card);
            card.style.transform = "scale(0.9) rotate(" + rand3 + "deg)";
            card.style.opacity = 1;
            if (node.nodes.length > 4) {
              setTimeout(function() {
                while (node.nodes.length > 3) {
                  node.nodes.shift().delete();
                }
              }, 500);
            }
          };
          node.list = [];
          if (init) {
            node.nodes = [];
            for (var i = 0; i < 3; i++) {
              func();
            }
          }
          node.showcaseinterval = setInterval(func, 1e3);
        },
        init: function() {
        },
        content: {
          submode: "two",
          chooseCharacterFixed: true,
          chooseCharacterBefore: function() {
            _status.noReplaceCharacter = true;
            game.versusVideoName = "\u5BB6\u65CF\u4E4B\u4E89";
            var map = {
              wei: [],
              shu: [],
              wu: [],
              qun: [],
              jin: [],
              key: []
            };
            var map3 = [];
            var banned = ["zuoci", "re_zuoci", "tw_xiahouba"];
            for (var i in lib.character) {
              if (lib.filter.characterDisabled2(i) || lib.filter.characterDisabled(i) || banned.includes(i)) {
                continue;
              }
              var group = lib.character[i][1];
              if (group && map[group]) {
                map[group].push(i);
              }
            }
            for (var i in map) {
              if (map[i].length < 8 || i == "key" && !_status.keyVerified) {
                delete map[i];
              } else {
                map3.push(i);
              }
            }
            _status.brawl.map = map;
            _status.brawl.map3 = map3;
            var skill = {
              _jiazu_wei: {
                trigger: { player: "phaseBegin" },
                direct: true,
                popup: "\u9B4F\u4E1A",
                prompt2: "\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u6307\u5B9A\u4E00\u540D\u654C\u65B9\u89D2\u8272\uFF0C\u8BE5\u89D2\u8272\u987B\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u5426\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002",
                filter: function(event2, player2) {
                  return player2.group == "wei" && player2.countCards("he") > 0;
                },
                content: function() {
                  "step 0";
                  player.chooseCardTarget({
                    prompt: get.prompt2(event.name),
                    filterCard: lib.filter.cardDiscardable,
                    filterTarget: function(card, player2, target2) {
                      return player2.side != target2.side;
                    },
                    position: "he",
                    ai1: function(card) {
                      return 6 - get.value(card);
                    },
                    ai2: function(target2) {
                      return 1 / (1 + target2.countCards("he"));
                    }
                  });
                  "step 1";
                  if (result.bool) {
                    player.logSkill(event.name, result.targets);
                    player.discard(result.cards);
                    result.targets[0].chooseToDiscard("\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u6216\u4EE4" + get.translation(player) + "\u6478\u4E00\u5F20\u724C", "he").ai = lib.skill.zhiheng.check;
                  } else {
                    event.finish();
                  }
                  "step 2";
                  if (!result.bool) {
                    player.draw();
                  }
                }
              },
              _jiazu_shu: {
                popup: "\u8700\u4E49",
                prompt2: "\u4F60\u4F7F\u7528\u3010\u6740\u3011\u4E0A\u9650+1\uFF1B\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u4E8E\u6B64\u9636\u6BB5\u4F7F\u7528\u3010\u6740\u3011\u6B21\u6570\u4E0D\u5C11\u4E8E2\uFF0C\u6478\u4E00\u5F20\u724C\u3002",
                mod: {
                  cardUsable: function(card, player2, num) {
                    if (card.name == "sha" && player2.group == "shu") {
                      return num + 1;
                    }
                  }
                },
                trigger: { player: "phaseUseEnd" },
                forced: true,
                filter: function(event2, player2) {
                  return player2.group == "shu" && player2.getHistory("useCard", function(evt) {
                    return evt.card && evt.card.name == "sha" && evt.getParent("phaseUse") == event2;
                  }).length > 1;
                },
                content: function() {
                  player.draw();
                }
              },
              _jiazu_wu: {
                trigger: { player: "phaseEnd" },
                forced: true,
                popup: "\u5434\u8000",
                prompt2: "\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u4E0D\u7B49\u4E8E\u4F60\u7684\u4F53\u529B\u503C\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002",
                filter: function(event2, player2) {
                  return player2.group == "wu" && player2.countCards("h") != player2.hp;
                },
                content: function() {
                  player.draw();
                }
              },
              _jiazu_qun: {
                popup: "\u7FA4\u5FC3",
                prompt2: "\u9501\u5B9A\u6280\uFF0C\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u6BD4\u4F53\u529B\u503C\u591A2\u6216\u66F4\u591A\uFF0C\u4F60\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+1\uFF1B\u82E5\u4F60\u5DF2\u635F\u5931\u4F53\u529B\u503C\u5927\u4E8E1\uFF0C\u4F60\u624B\u724C\u4E0A\u9650+1",
                trigger: { player: "phaseDiscardBegin" },
                forced: true,
                filter: function(event2, player2) {
                  return player2.group == "qun" && (player2.isDamaged() || player2.countCards("h") - player2.hp > 1);
                },
                content: function() {
                  var num = 0;
                  if (player.isDamaged()) {
                    num++;
                  }
                  if (player.countCards("h") - player.hp > 1) {
                    num++;
                  }
                  player.addMark("qunxin_temp", num, false);
                  player.addTempSkill("qunxin_temp", "phaseDiscardEnd");
                }
              },
              _jiazu_jin: {
                trigger: { player: "phaseDrawEnd" },
                popup: "\u664B\u52BF",
                prompt2: "\u6478\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u4F60\u4E8E\u6B64\u9636\u6BB5\u5185\u56E0\u6478\u724C\u800C\u5F97\u5230\u7684\u724C\u3002\u82E5\u8FD9\u4E9B\u724C\u7684\u82B1\u8272\u5747\u4E0D\u540C\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002",
                filter: function(event2, player2) {
                  var hs = player2.getCards("h");
                  return player2.group == "jin" && hs.length > 0 && player2.getHistory("gain", function(evt) {
                    if (evt.getParent().name != "draw" || evt.getParent("phaseDraw") != event2) {
                      return false;
                    }
                    for (var i2 of evt.cards) {
                      if (hs.includes(i2)) {
                        return true;
                      }
                    }
                    return false;
                  }).length > 0;
                },
                check: function(event2, player2) {
                  var hs = player2.getCards("h"), cards = [], suits = [];
                  player2.getHistory("gain", function(evt) {
                    if (evt.getParent().name != "draw" || evt.getParent("phaseDraw") != event2) {
                      return false;
                    }
                    for (var i2 of evt.cards) {
                      if (hs.includes(i2)) {
                        cards.add(i2);
                        suits.add(get.suit(i2, player2));
                      }
                    }
                  });
                  return cards.length == suits.length;
                },
                content: function() {
                  var hs = player.getCards("h"), cards = [], suits = [];
                  player.getHistory("gain", function(evt) {
                    if (evt.getParent().name != "draw" || evt.getParent("phaseDraw") != trigger) {
                      return false;
                    }
                    for (var i2 of evt.cards) {
                      if (hs.includes(i2)) {
                        cards.add(i2);
                        suits.add(get.suit(i2, player));
                      }
                    }
                  });
                  player.showCards(cards, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u664B\u52BF\u3011");
                  if (cards.length == suits.length) {
                    player.draw();
                  }
                }
              },
              _jiazu_key: {
                enable: "phaseUse",
                usable: 1,
                popup: "\u952E\u9B42",
                filter: function(event2, player2) {
                  return player2.group == "key";
                },
                prompt2: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u5E76\u83B7\u5F971\u70B9\u62A4\u7532\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u4E8E\u5F53\u524D\u56DE\u5408\u7ED3\u675F\u65F6\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
                content: function() {
                  "step 0";
                  player.draw();
                  "step 1";
                  player.changeHujia(1);
                  "step 2";
                  var evt = event.getParent("phase");
                  if (evt && evt.after) {
                    var next = player.loseHp();
                    event.next.remove(next);
                    evt.after.push(next);
                  }
                },
                ai: {
                  order: 10,
                  result: {
                    player: function(player2) {
                      return player2.hp - 1;
                    }
                  }
                }
              },
              qunxin_temp: {
                noGlobal: true,
                onremove: true,
                mod: {
                  maxHandcard: function(player2, num) {
                    return num + player2.countMark("qunxin_temp");
                  }
                }
              },
              _jiazu_awaken_wei: {
                popup: "\u8BB8\u660C",
                intro: {
                  content: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002"
                },
                trigger: { player: "damageEnd" },
                forced: true,
                filter: function(event2, player2) {
                  return player2._jiazuAwaken && player2.group == "wei";
                },
                content: function() {
                  player.draw();
                }
              },
              _jiazu_awaken_shu: {
                popup: "\u6210\u90FD",
                intro: {
                  content: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002"
                },
                trigger: { source: "damageEnd" },
                forced: true,
                filter: function(event2, player2) {
                  return player2._jiazuAwaken && player2.group == "shu" && event2.card && event2.card.name == "sha";
                },
                content: function() {
                  player.draw();
                }
              },
              _jiazu_awaken_wu: {
                popup: "\u6B66\u660C",
                intro: {
                  content: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4F7F\u7528\u88C5\u5907\u724C\u65F6\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002"
                },
                trigger: { player: "useCard" },
                forced: true,
                filter: function(event2, player2) {
                  return player2._jiazuAwaken && player2.group == "wu" && get.type(event2.card) == "equip";
                },
                content: function() {
                  player.draw();
                }
              },
              _jiazu_awaken_qun: {
                popup: "\u90BA\u57CE",
                intro: {
                  content: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4F7F\u7528\u9526\u56CA\u724C\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002"
                },
                trigger: { player: "useCardToPlayered" },
                forced: true,
                filter: function(event2, player2) {
                  if (!player2._jiazuAwaken || player2.group != "qun" || !event2.isFirstTarget || get.type(event2.card, "trick") != "trick") {
                    return false;
                  }
                  for (var i2 = 0; i2 < event2.targets.length; i2++) {
                    if (event2.targets[i2] != player2) {
                      return true;
                    }
                  }
                  return false;
                },
                content: function() {
                  player.draw();
                }
              },
              _jiazu_awaken_key: {
                popup: "\u5149\u5742",
                intro: {
                  content: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u56DE\u590D/\u5931\u53BB\u4F53\u529B\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002"
                },
                trigger: { player: ["loseHpEnd", "recoverEnd"] },
                forced: true,
                filter: function(event2, player2) {
                  return player2._jiazuAwaken && player2.group == "key";
                },
                content: function() {
                  player.draw();
                }
              },
              _jiazu_awaken_jin: {
                popup: "\u6D1B\u9633",
                intro: {
                  content: "\u9501\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u624B\u724C\u4E2D\u7684\u82B1\u8272\u6570\u5C0F\u4E8E3\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002"
                },
                trigger: { player: "phaseJieshuBegin" },
                forced: true,
                filter: function(event2, player2) {
                  if (!player2._jiazuAwaken || player2.group != "jin") {
                    return false;
                  }
                  var hs = player2.getCards("h"), suits = [];
                  if (hs.length < 3) {
                    return true;
                  }
                  for (var i2 of hs) {
                    suits.add(get.suit(i2, player2));
                    if (suits.length > 2) {
                      return false;
                    }
                  }
                  return true;
                },
                content: function() {
                  player.draw();
                }
              },
              _jiazu_awaken: {
                trigger: { global: "die" },
                forced: true,
                filter: function(event2, player2) {
                  return !player2._jiazuAwaken && event2.player.side == player2.side;
                },
                content: function() {
                  player._jiazuAwaken = true;
                  var name = "_jiazu_awaken_" + player.group;
                  if (lib.skill[name]) {
                    player.markSkill(name);
                  }
                }
              }
            };
            var translate = {};
            for (var i in skill) {
              lib.skill[i] = skill[i];
              if (skill[i].popup) {
                lib.translate[i] = skill[i].popup;
                translate[i] = skill[i].popup;
              }
              if (skill[i].prompt2) {
                lib.translate[i + "_info"] = skill[i].prompt2;
                translate[i + "_info"] = skill[i].prompt2;
              }
              if (!skill[i].noGlobal) {
                game.addGlobalSkill(i);
              }
            }
            game.addVideo("arrangeLib", null, {
              skill: {
                _jiazu_wei: {
                  popup: "\u9B4F\u4E1A",
                  prompt2: "\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u6307\u5B9A\u4E00\u540D\u654C\u65B9\u89D2\u8272\uFF0C\u8BE5\u89D2\u8272\u987B\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u5426\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002"
                },
                _jiazu_shu: {
                  popup: "\u8700\u4E49",
                  prompt2: "\u4F60\u4F7F\u7528\u3010\u6740\u3011\u4E0A\u9650+1\uFF1B\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u4E8E\u6B64\u9636\u6BB5\u4F7F\u7528\u3010\u6740\u3011\u6B21\u6570\u4E0D\u5C11\u4E8E2\uFF0C\u6478\u4E00\u5F20\u724C\u3002"
                },
                _jiazu_wu: {
                  popup: "\u5434\u8000",
                  prompt2: "\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u4E0D\u7B49\u4E8E\u4F60\u7684\u4F53\u529B\u503C\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002"
                },
                _jiazu_qun: {
                  popup: "\u7FA4\u5FC3",
                  prompt2: "\u9501\u5B9A\u6280\uFF0C\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u6BD4\u4F53\u529B\u503C\u591A2\u6216\u66F4\u591A\uFF0C\u4F60\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+1\uFF1B\u82E5\u4F60\u5DF2\u635F\u5931\u4F53\u529B\u503C\u5927\u4E8E1\uFF0C\u4F60\u624B\u724C\u4E0A\u9650+1"
                },
                _jiazu_jin: {
                  popup: "\u664B\u52BF",
                  prompt2: "\u6478\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u4F60\u4E8E\u6B64\u9636\u6BB5\u5185\u56E0\u6478\u724C\u800C\u5F97\u5230\u7684\u724C\u3002\u82E5\u8FD9\u4E9B\u724C\u7684\u82B1\u8272\u5747\u4E0D\u540C\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002"
                },
                _jiazu_key: {
                  popup: "\u952E\u9B42",
                  prompt2: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u5E76\u83B7\u5F971\u70B9\u62A4\u7532\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u4E8E\u5F53\u524D\u56DE\u5408\u7ED3\u675F\u65F6\u5931\u53BB1\u70B9\u4F53\u529B\u3002"
                },
                _jiazu_awaken_wei: {
                  popup: "\u8BB8\u660C",
                  intro: {
                    content: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002"
                  }
                },
                _jiazu_awaken_shu: {
                  popup: "\u6210\u90FD",
                  intro: {
                    content: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002"
                  }
                },
                _jiazu_awaken_wu: {
                  popup: "\u6B66\u660C",
                  intro: {
                    content: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4F7F\u7528\u88C5\u5907\u724C\u65F6\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002"
                  }
                },
                _jiazu_awaken_qun: {
                  popup: "\u90BA\u57CE",
                  intro: {
                    content: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4F7F\u7528\u9526\u56CA\u724C\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002"
                  }
                },
                _jiazu_awaken_jin: {
                  popup: "\u6D1B\u9633",
                  intro: {
                    content: "\u9501\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u624B\u724C\u4E2D\u7684\u82B1\u8272\u6570\u5C0F\u4E8E3\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002"
                  }
                },
                _jiazu_awaken_key: {
                  popup: "\u5149\u5742",
                  intro: {
                    content: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u56DE\u590D/\u5931\u53BB\u4F53\u529B\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002"
                  }
                },
                _jiazu_awaken: {}
              },
              translate
            });
          },
          chooseCharacter: function(list, player2) {
            if (player2.side == game.me.side) {
              if (_status.brawl.mylist) {
                return _status.brawl.mylist.randomGets(player2 == game.me ? 5 : 3);
              }
            } else {
              if (_status.brawl.enemylist) {
                return _status.brawl.enemylist.randomGets(player2 == game.me ? 5 : 3);
              }
            }
            var surname = _status.brawl.map3.randomRemove();
            var list = _status.brawl.map[surname];
            if (player2 == game.me) {
              _status.brawl.mylist = list;
            } else {
              _status.brawl.enemylist = list;
            }
            return list.randomRemove(player2 == game.me ? 5 : 3);
          }
        }
      },
      baiyidujiang: {
        name: "\u767D\u8863\u6E21\u6C5F",
        mode: "versus",
        submode: "2v2",
        showcase: function(init) {
          var node = this;
          var player1, player2;
          if (init) {
            player1 = ui.create.player(null, true);
            player1.classList.add("fullskin");
            player1.node.avatar.show();
            player1.node.avatar.setBackground("lvmeng", "character");
            player2 = ui.create.player(null, true);
            player2.classList.add("fullskin");
            player2.node.avatar.show();
            player2.node.avatar.setBackground("guanyu", "character");
            player1.node.marks.remove();
            player1.node.hp.remove();
            player2.node.marks.remove();
            player2.node.hp.remove();
            player1.style.left = "20px";
            player1.style.top = "20px";
            player1.style.transform = "scale(0.9)";
            player1.node.count.remove();
            player2.style.left = "auto";
            player2.style.right = "20px";
            player2.style.top = "20px";
            player2.style.transform = "scale(0.9)";
            player2.node.count.remove();
            this.appendChild(player1);
            this.appendChild(player2);
            this.player1 = player1;
            this.player2 = player2;
          } else {
            player1 = this.player1;
            player2 = this.player2;
          }
          var func = function() {
            setTimeout(function() {
              player1.smoothAvatar();
              player2.smoothAvatar();
              player1.node.avatar.setBackground("re_lvmeng", "character");
              player2.node.avatar.setBackground("re_guanyu", "character");
            }, 1500);
            setTimeout(function() {
              player1.smoothAvatar();
              player2.smoothAvatar();
              player1.node.avatar.setBackground("sp_lvmeng", "character");
              player2.node.avatar.setBackground("jsp_guanyu", "character");
            }, 3e3);
            setTimeout(function() {
              player1.smoothAvatar();
              player2.smoothAvatar();
              player1.node.avatar.setBackground("shen_lvmeng", "character");
              player2.node.avatar.setBackground("shen_guanyu", "character");
            }, 4500);
            setTimeout(function() {
              player1.smoothAvatar();
              player2.smoothAvatar();
              player1.node.avatar.setBackground("lvmeng", "character");
              player2.node.avatar.setBackground("guanyu", "character");
            }, 6e3);
          };
          node.showcaseinterval = setInterval(func, 6e3);
          func();
        },
        intro: ["\u73A9\u5BB6\u5728\u9009\u5C06\u65F6\u53EF\u4ECE8\u5F20\u6B66\u5C06\u724C\u91CC\u9009\u62E9\u4E24\u5F20\u6B66\u5C06\u724C\uFF0C\u4E00\u5F20\u9762\u5411\u5927\u5BB6\u53EF\u89C1\uFF08\u52A0\u5165\u6E38\u620F\uFF09\uFF0C\u53E6\u4E00\u5F20\u662F\u9690\u85CF\u9762\u5B54\uFF08\u6697\u7F6E\uFF09", "\u9009\u62E9\u7684\u4E24\u5F20\u6B66\u5C06\u724C\u9700\u6EE1\u8DB3\u4EE5\u4E0B\u81F3\u5C11\u4E24\u4E2A\u6761\u4EF6\uFF1A1.\u6027\u522B\u76F8\u540C\uFF1B2.\u4F53\u529B\u4E0A\u9650\u76F8\u540C\uFF1B3.\u6280\u80FD\u6570\u91CF\u76F8\u540C", "\u6BCF\u540D\u73A9\u5BB6\u5728\u5176\u56DE\u5408\u5F00\u59CB\u6216\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u53EF\u4EE5\u9009\u62E9\u5C06\u81EA\u5DF1\u7684\u6B66\u5C06\u724C\u5F03\u7F6E\uFF0C\u7136\u540E\u4F7F\u7528\u6697\u7F6E\u7684\u6B66\u5C06\u724C\u8FDB\u884C\u5269\u4F59\u7684\u6E38\u620F"],
        content: {
          submode: "two",
          chooseCharacterBefore: function() {
            game.versusVideoName = "\u767D\u8863\u6E21\u6C5F";
            lib.skill._changeCharacter = {
              trigger: { player: ["phaseBefore", "phaseAfter"] },
              forced: true,
              silent: true,
              popup: false,
              filter: function(event2, player2) {
                return player2._backupCharacter != void 0;
              },
              content: function() {
                "step 0";
                player.chooseControl("\u786E\u5B9A", "\u53D6\u6D88").set("dialog", ["\u662F\u5426\u66FF\u6362\u81EA\u5DF1\u7684\u6B66\u5C06\u724C\uFF1F", [[player._backupCharacter], "character"]]).set("ai", function() {
                  return Math.random() < 0.15 ? "\u786E\u5B9A" : "\u53D6\u6D88";
                });
                "step 1";
                if (result.control == "\u786E\u5B9A") {
                  game.log(player, "\u5C06", player.name, "\u66FF\u6362\u4E3A\u4E86", player._backupCharacter);
                  player.reinit(player.name, player._backupCharacter);
                  player.changeGroup(lib.character[player._backupCharacter][1], false);
                  delete player._backupCharacter;
                }
              }
            }, game.addGlobalSkill("_changeCharacter");
            game.chooseCharacterTwo = function() {
              var next = game.createEvent("chooseCharacter");
              next.setContent(function() {
                "step 0";
                ui.arena.classList.add("choose-character");
                var bool = Math.random() < 0.5;
                var bool2 = Math.random() < 0.5;
                var ref = game.players[0];
                ref.side = bool;
                ref.next.side = bool2;
                ref.next.next.side = !bool;
                ref.previous.side = !bool2;
                var firstChoose = game.players.randomGet();
                if (firstChoose.next.side == firstChoose.side) {
                  firstChoose = firstChoose.next;
                }
                _status.firstAct = firstChoose;
                for (var i = 0; i < 4; i++) {
                  firstChoose.node.name.innerHTML = get.verticalStr(get.cnNumber(i + 1, true) + "\u53F7\u4F4D");
                  firstChoose = firstChoose.next;
                }
                for (var i = 0; i < game.players.length; i++) {
                  if (game.players[i].side == game.me.side) {
                    game.players[i].node.identity.firstChild.innerHTML = "\u53CB";
                  } else {
                    game.players[i].node.identity.firstChild.innerHTML = "\u654C";
                  }
                  game.players[i].node.identity.dataset.color = game.players[i].side + "zhu";
                }
                var list = [];
                for (i in lib.character) {
                  if (!lib.filter.characterDisabled(i)) {
                    list.push(i);
                  }
                }
                var choose = [];
                _status.characterlist = list;
                event.filterChoice = function(name1, name2) {
                  var info1 = lib.character[name1];
                  var info2 = lib.character[name2];
                  if (!info1 || !info2) {
                    return;
                  }
                  var num = 0;
                  if (info1[0] == info2[0]) {
                    num++;
                  }
                  if (get.infoMaxHp(info1[2]) == get.infoMaxHp(info2[2])) {
                    num++;
                  }
                  if (info1[3].length == info2[3].length) {
                    num++;
                  }
                  return num > 1;
                };
                var list2 = list.randomGets(8);
                var next2 = game.me.chooseButton(2, true, ["\u8BF7\u9009\u62E9\u60A8\u7684\u6B66\u5C06\u724C", [list2, "character"]]);
                next2.set("onfree", true);
                next2.set("filterButton", function(button) {
                  if (!ui.selected.buttons.length) {
                    for (var i2 = 0; i2 < list2.length; i2++) {
                      if (list2[i2] != button.link && event.filterChoice(button.link, list2[i2])) {
                        return true;
                      }
                    }
                    return false;
                  }
                  return event.filterChoice(button.link, ui.selected.buttons[0].link);
                });
                "step 1";
                game.me.init(result.links[0]);
                game.me._backupCharacter = result.links[1];
                _status.characterlist.removeArray(result.links);
                var list = _status.characterlist;
                for (var i = 0; i < game.players.length; i++) {
                  if (game.players[i] != game.me) {
                    list.randomSort();
                    var bool = false;
                    for (var k = 0; k < list.length; k++) {
                      for (var j = i + 1; j < list.length; j++) {
                        if (event.filterChoice(list[k], list[j])) {
                          bool = true;
                          game.players[i].init(list[k]);
                          game.players[i]._backupCharacter = list[j];
                          break;
                        }
                      }
                      if (bool) {
                        break;
                      }
                    }
                  }
                }
                setTimeout(function() {
                  ui.arena.classList.remove("choose-character");
                }, 500);
                if (get.config("two_phaseswap")) {
                  game.addGlobalSkill("autoswap");
                  if (lib.config.show_handcardbutton) {
                    ui.versushs = ui.create.system("\u624B\u724C", null, true);
                    lib.setPopped(ui.versushs, game.versusHoverHandcards, 220);
                  }
                }
              });
            };
          }
        }
      },
      qianlidanji: {
        name: "\u5343\u91CC\u5355\u9A91",
        mode: "identity",
        showcase: function(init) {
          var node = this;
          var player1;
          if (init) {
            player1 = ui.create.player(null, true).init("jsp_guanyu");
            player1.node.marks.remove();
            player1.node.hp.remove();
            player1.style.left = "20px";
            player1.style.top = "20px";
            player1.style.transform = "scale(0.9)";
            player1.node.count.remove();
            this.appendChild(player1);
            this.player1 = player1;
          } else {
            player1 = this.player1;
          }
          var func = function() {
            var player2 = ui.create.player(null, true).init("caiyang");
            player2.node.marks.remove();
            player2.node.hp.remove();
            player2.style.left = "auto";
            player2.style.right = "20px";
            player2.style.top = "20px";
            player2.node.count.remove();
            player2.style.transform = "scale(0.7)";
            player2.style.opacity = 0;
            node.appendChild(player2);
            ui.refresh(player2);
            player2.style.opacity = 1;
            player2.style.transform = "scale(0.9)";
            setTimeout(function() {
              if (!player2) {
                return;
              }
              game.linexy([player1.getLeft() + player1.offsetWidth / 2, player1.getTop() + player1.offsetHeight / 2, player2.getLeft() + player2.offsetWidth / 2, player2.getTop() + player2.offsetHeight / 2], node);
              setTimeout(function() {
                var popup = ui.create.div(".damage");
                popup.innerHTML = "-1";
                popup.dataset.nature = "soil";
                player2.appendChild(popup);
                ui.refresh(popup);
                popup.classList.add("damageadded");
                popup.listenTransition(function() {
                  setTimeout(function() {
                    popup.delete();
                  }, 300);
                });
              }, 250);
            }, 600);
            setTimeout(function() {
              if (!player2) {
                return;
              }
              player2.style.transition = "all 0.5s";
              player2.style.transform = "scale(1.2)";
              player2.delete();
            }, 1200);
          };
          node.showcaseinterval = setInterval(func, 2600);
          func();
        },
        intro: ["\u65E0\u5C3D\u800C\u6F2B\u957F\u7684\u5355\u6311\u8BD5\u70BC", lib.config.qianlidanji_level ? "\u4F60\u7684\u6700\u9AD8\u7EAA\u5F55\u662F\u8FDE\u7EED\u901A\u8FC7" + lib.config.qianlidanji_level + "\u5173\uFF0C\u662F\u5426\u80FD\u591F\u7A81\u7834\u8FD9\u4E00\u8BB0\u5F55\u5462\uFF1F" : "\u4F60\u80FD\u5426\u8FC7\u4E94\u5173\u65A9\u516D\u5C06\uFF0C\u51FB\u8D25\u53E4\u57CE\u6218\u795E\u8521\u9633\u5462\uFF1F"],
        init: function() {
          if (!_status.qianlidanji) {
            _status.qianlidanji = {
              completeNumber: 0,
              used: ["pujing", "huban", "caiyang"],
              addFellow: function(name) {
                var _a, _b;
                game.fan.dataset.position = 2;
                ui.arena.setNumber(3);
                game.fellow = game.addFellow(1, name);
                game.fellow.gain(get.cards(4));
                game.fellow.identity = "zhong";
                game.fellow.setIdentity();
                game.fellow.identityShown = true;
                game.fellow.node.identity.classList.remove("guessing");
                _status.event.getParent("phaseLoop").player = game.fellow;
                (_b = (_a = game.fellow).actionHistory) != null ? _b : _a.actionHistory = [];
                while (game.fellow.actionHistory.length < game.zhu.actionHistory.length) {
                  game.fellow.actionHistory.push({
                    useCard: [],
                    respond: [],
                    skipped: [],
                    lose: [],
                    gain: [],
                    sourceDamage: [],
                    damage: [],
                    custom: [],
                    useSkill: []
                  });
                  game.fellow.stat.push({ card: {}, skill: {} });
                }
              },
              completeReward: [
                [
                  "\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u6478\u4E00\u5F20\u724C",
                  function() {
                    game.zhu.recover();
                    game.zhu.draw();
                  }
                ],
                [
                  "\u6478\u4E09\u5F20\u724C",
                  function() {
                    game.zhu.draw(3);
                  }
                ],
                [
                  "\u5C06\u4E00\u5F20\u9632\u5177\u724C\u7F6E\u5165\u88C5\u5907\u533A\u5E76\u6478\u4E00\u5F20\u724C",
                  function() {
                    var card = get.cardPile(function(card2) {
                      return get.subtype(card2) == "equip2" && !get.cardtag(card2, "gifts");
                    });
                    if (card) {
                      game.zhu.equip(card);
                    }
                    game.zhu.draw();
                  }
                ],
                [
                  "\u5C06\u4E00\u5F20\u6B66\u5668\u724C\u7F6E\u5165\u88C5\u5907\u533A\u5E76\u6478\u4E00\u5F20\u724C",
                  function() {
                    var card = get.cardPile(function(card2) {
                      return get.subtype(card2) == "equip1" && !get.cardtag(card2, "gifts");
                    });
                    if (card) {
                      game.zhu.equip(card);
                    }
                    game.zhu.draw();
                  }
                ],
                [
                  "\u56DE\u590D2\u70B9\u4F53\u529B\u5E76\u5F03\u7F6E\u4E00\u5F20\u724C",
                  function() {
                    game.zhu.recover(2);
                    game.zhu.chooseToDiscard("he", true);
                  }
                ],
                [
                  "\u6478\u4E94\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u4E09\u5F20\u724C",
                  function() {
                    game.zhu.draw(5);
                    game.zhu.chooseToDiscard(3, "he", true);
                  }
                ],
                [
                  "\u6478\u4E94\u5F20\u724C\uFF0C\u7136\u540E\u5BF9\u624B\u6478\u4E24\u5F20\u724C",
                  function() {
                    game.zhu.draw(5);
                    game.fan.draw(2);
                  }
                ],
                [
                  "\u5C06\u4E00\u5F20\u6B66\u5668\u724C\u548C\u4E00\u5F20\u9632\u5177\u724C\u7F6E\u5165\u88C5\u5907\u533A",
                  function() {
                    var card = get.cardPile(function(card3) {
                      return get.subtype(card3) == "equip1" && !get.cardtag(card3, "gifts");
                    });
                    if (card) {
                      game.zhu.equip(card);
                    }
                    var card2 = get.cardPile(function(card3) {
                      return get.subtype(card3) == "equip2" && !get.cardtag(card3, "gifts");
                    });
                    if (card2) {
                      game.zhu.equip(card2);
                    }
                  }
                ],
                [
                  "\u5C06\u4E00\u5F20\u6B66\u5668\u724C\u548C\u4E00\u5F20\u9632\u5FA1\u5750\u9A91\u724C\u7F6E\u5165\u88C5\u5907\u533A",
                  function() {
                    var card = get.cardPile(function(card3) {
                      return get.subtype(card3) == "equip1" && !get.cardtag(card3, "gifts");
                    });
                    if (card) {
                      game.zhu.equip(card);
                    }
                    var card2 = get.cardPile(function(card3) {
                      return get.subtype(card3) == "equip3" && !get.cardtag(card3, "gifts");
                    });
                    if (card2) {
                      game.zhu.equip(card2);
                    }
                  }
                ],
                [
                  "\u5F03\u7F6E\u6240\u6709\u624B\u724C\u5E76\u4E8E\u4E0B\u4E00\u5173\u83B7\u5F97\u3010\u6D85\u69C3\u3011(\u6807)",
                  function() {
                    var hs = game.zhu.getCards("h");
                    if (hs.length) {
                      game.zhu.discard(hs);
                    }
                    game.zhu.addSkill("oldniepan");
                    game.zhu.restoreSkill("oldniepan");
                    game.zhu._oldniepan = true;
                  }
                ],
                [
                  "\u83B7\u5F97\u4E24\u5F20\u9526\u56CA\u724C",
                  function() {
                    var list = [];
                    while (list.length < 2) {
                      var card = get.cardPile(function(card2) {
                        return !list.includes(card2) && get.type(card2, "trick") == "trick";
                      });
                      if (!card) {
                        break;
                      }
                      list.push(card);
                    }
                    if (list.length) {
                      game.zhu.gain(list, "gain2", "log");
                    }
                  }
                ],
                [
                  "\u5C06\u4F53\u529B\u56DE\u590D\u81F3\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u5F03\u7F6E\u4E00\u5F20\u724C",
                  function() {
                    var num = game.zhu.maxHp - game.zhu.hp;
                    if (num) {
                      game.zhu.recover(num);
                    }
                    game.zhu.chooseToDiscard("he", true);
                  }
                ],
                [
                  "\u5F03\u7F6E\u4E24\u5F20\u724C\uFF0C\u5728\u4E0B\u4E00\u5173\u7684\u7B2C\u4E00\u4E2A\u56DE\u5408\u540E\u8FDB\u884C\u4E00\u4E2A\u989D\u5916\u7684\u56DE\u5408",
                  function() {
                    game.zhu.chooseToDiscard(2, true, "he");
                    game.zhu.addSkill("qianlidanji_phase");
                  }
                ],
                [
                  "\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u5BF9\u624B\u7FFB\u9762",
                  function() {
                    game.zhu.draw();
                    game.fan.turnOver(true);
                  }
                ],
                [
                  "\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4\u5BF9\u624B\u53D7\u52301\u70B9\u4F24\u5BB3",
                  function() {
                    game.zhu.draw();
                    game.fan.damage(game.zhu);
                  }
                ],
                [
                  "\u83B7\u5F97\u4E94\u5F20\u57FA\u672C\u724C",
                  function() {
                    var list = [];
                    while (list.length < 5) {
                      var card = get.cardPile(function(card2) {
                        return !list.includes(card2) && get.type(card2) == "basic";
                      });
                      if (!card) {
                        break;
                      }
                      list.push(card);
                    }
                    if (list.length) {
                      game.zhu.gain(list, "gain2", "log");
                    }
                  }
                ],
                [
                  "\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u6478\u4E94\u5F20\u724C",
                  function() {
                    game.zhu.loseHp();
                    game.zhu.draw(5);
                  }
                ],
                [
                  "\u5931\u53BB\u4F53\u529B\u81F31\u70B9\uFF0C\u7136\u540E\u6478\u4E03\u5F20\u724C",
                  function() {
                    var num = game.zhu.hp - 1;
                    if (num) {
                      game.zhu.loseHp(num);
                    }
                    game.zhu.draw(7);
                  }
                ],
                [
                  "\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4\u5BF9\u624B\u53D7\u52302\u70B9\u4F24\u5BB3",
                  function() {
                    game.zhu.chooseToDiscard("he", true);
                    game.fan.damage(game.zhu, 2);
                  }
                ],
                [
                  "\u5728\u4E0B\u4E00\u5173\u4E2D\u53EC\u5524\u666E\u51C0\u4E00\u540C\u6218\u6597",
                  function() {
                    _status.qianlidanji.addFellow("pujing");
                  }
                ],
                [
                  "\u5728\u4E0B\u4E00\u5173\u4E2D\u53EC\u5524\u80E1\u73ED\u4E00\u540C\u6218\u6597",
                  function() {
                    _status.qianlidanji.addFellow("huban");
                  }
                ],
                [
                  "\u5C06\u4E00\u5F20\u5B9D\u7269\u724C\u7F6E\u5165\u88C5\u5907\u533A\u5E76\u6478\u4E00\u5F20\u724C",
                  function() {
                    var card = get.cardPile(function(card2) {
                      return get.subtype(card2) == "equip5" && !get.cardtag(card2, "gifts");
                    });
                    if (card) {
                      game.zhu.equip(card);
                    }
                    game.zhu.draw();
                  }
                ],
                [
                  "\u6478\u4E94\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u81EA\u5DF1\u7FFB\u9762",
                  function() {
                    game.zhu.draw(5);
                    game.zhu.turnOver(true);
                  }
                ],
                [
                  "\u83B7\u5F97\u4E00\u5F20\u3010\u9152\u3011\u548C\u4E00\u5F20\u3010\u6740\u3011",
                  function() {
                    var list = [];
                    var card = get.cardPile(function(card2) {
                      return card2.name == "sha";
                    });
                    if (card) {
                      list.push(card);
                    }
                    var card = get.cardPile(function(card2) {
                      return card2.name == "jiu";
                    });
                    if (card) {
                      list.push(card);
                    }
                    if (list.length) {
                      game.zhu.gain(list, "gain2", "log");
                    }
                  }
                ]
              ],
              replace_character: function() {
                "step 0";
                if (game.zhu._oldniepan) {
                  game.zhu.removeSkill("oldniepan");
                  delete game.zhu._oldniepan;
                }
                _status.qianlidanji.completeNumber++;
                if (!lib.config.qianlidanji_level || lib.config.qianlidanji_level < _status.qianlidanji.completeNumber) {
                  lib.config.qianlidanji_level = _status.qianlidanji.completeNumber;
                  game.saveConfig("qianlidanji_level", lib.config.qianlidanji_level);
                }
                if (game.fellow && game.fellow.isAlive()) {
                  if (ui.land && ui.land.player == game.fellow) {
                    game.addVideo("destroyLand");
                    ui.land.destroy();
                  }
                  game.zhu.next = game.fan;
                  game.fan.next = game.zhu;
                  game.zhu.nextSeat = game.fan;
                  game.fan.nextSeat = game.zhu;
                  game.players.remove(game.fellow);
                  _status.dying.remove(game.fellow);
                  game.fellow.out();
                  for (var mark in game.fellow.marks) {
                    game.fellow.unmarkSkill(mark);
                  }
                  while (game.fellow.node.marks.childNodes.length > 1) {
                    game.fellow.node.marks.lastChild.remove();
                  }
                  for (var i in game.fellow.tempSkills) {
                    game.fellow.removeSkill(i);
                  }
                  var skills = game.fellow.getSkills();
                  for (var i = 0; i < skills.length; i++) {
                    if (lib.skill[skills[i]].temp) {
                      game.fellow.removeSkill(skills[i]);
                    }
                  }
                  var cards = game.fellow.getCards("hej");
                  while (cards.length) {
                    ui.discardPile.appendChild(cards.shift());
                  }
                }
                "step 1";
                if (game.fellow) {
                  game.dead.remove(game.fellow);
                  game.fellow.remove();
                  game.fan.dataset.position = 1;
                  ui.arena.setNumber(2);
                  game.zhu.next = game.fan;
                  game.fan.next = game.zhu;
                  game.zhu.nextSeat = game.fan;
                  game.fan.nextSeat = game.zhu;
                }
                if (_status.qianlidanji.completeNumber != 5) {
                  var list = _status.qianlidanji.completeReward.randomGets(3);
                  var list2 = [];
                  for (var i = 0; i < list.length; i++) {
                    list2.push(list[i][1]);
                    list[i] = list[i][0];
                  }
                  if (_status.qianlidanji.completeNumber >= 6) {
                    list.push("\u6211\u4E0D\u60F3\u518D\u6253\u4E86\uFF0C\u76F4\u63A5\u5728\u8FD9\u91CC\u7ED3\u675F\u5427\uFF01");
                    list2.push(function() {
                      game.over(true);
                    });
                  }
                  event.list = list2;
                  game.zhu.chooseControl().set("choiceList", list).set("prompt", "\u8BF7\u9009\u62E9\u4E00\u9879\u5956\u52B1\uFF08\u5F53\u524D\u5DF2\u901A\u8FC7" + _status.qianlidanji.completeNumber + "\u5173\uFF09");
                }
                "step 2";
                if (_status.qianlidanji.completeNumber != 5) {
                  if (result.index == 3) {
                    game.over(true);
                    return;
                  }
                  event.reward = event.list[result.index];
                }
                _status.characterlist.removeArray(_status.qianlidanji.used);
                if (_status.qianlidanji.completeNumber == 5) {
                  event._result = { links: ["caiyang"] };
                } else {
                  game.zhu.chooseButton(["\u9009\u62E9\u4E0B\u4E00\u5173\u51FA\u6218\u7684\u5BF9\u624B", [_status.characterlist.randomGets(3), "character"]], true);
                }
                "step 3";
                _status.event.getParent("phaseLoop").player = game.zhu;
                var source = game.fan;
                var name = result.links[0];
                source.revive(null, false);
                _status.characterlist.remove(name);
                _status.qianlidanji.used.push(name);
                source.uninit();
                source.init(name);
                game.addVideo("reinit", source, [name]);
                source.lose(source.getCards("hej"))._triggered = null;
                var gain = 4;
                var add = 0;
                switch (_status.qianlidanji.completeNumber) {
                  case 5:
                    break;
                  case 1:
                    gain = 5;
                    break;
                  case 2:
                    gain = 5;
                    add = 1;
                    break;
                  case 3:
                    gain = 6;
                    add = 1;
                    break;
                  default:
                    gain = 6;
                    add = 2;
                    break;
                }
                source.hp += add;
                source.maxHp += add;
                source.update();
                source.gain(get.cards(gain))._triggered = null;
                game.triggerEnter(source);
                if (event.reward) {
                  event.reward();
                }
                "step 4";
                var cards = Array.from(ui.ordering.childNodes);
                while (cards.length) {
                  cards.shift().discard();
                }
                var evt = _status.event.getParent("phase");
                if (evt) {
                  game.resetSkills();
                  let evtx = _status.event;
                  while (evtx != evt) {
                    evtx.finish();
                    evtx.untrigger(true);
                    evtx = evtx.getParent();
                  }
                  evtx.finish();
                  evtx.untrigger(true);
                }
              }
            };
          }
          _status.qianlidanji.player_number = get.config("player_number");
          game.saveConfig("player_number", "2", "identity");
        },
        content: {
          submode: "normal",
          chooseCharacterBefore: function() {
            game.identityVideoName = "\u5343\u91CC\u5355\u9A91";
            game.saveConfig("player_number", _status.qianlidanji.player_number, "identity");
            game.chooseCharacter = function() {
              var next = game.createEvent("chooseCharacter");
              next.showConfig = true;
              next.setContent(function() {
                "step 0";
                ui.arena.classList.add("choose-character");
                game.me.identity = "zhu";
                game.zhu = game.me;
                game.fan = game.me.next;
                game.fan.identity = "fan";
                game.zhu.setIdentity();
                game.zhu.identityShown = true;
                game.zhu.node.identity.classList.remove("guessing");
                game.fan.setIdentity();
                game.fan.identityShown = true;
                game.fan.node.identity.classList.remove("guessing");
                event.list = [];
                for (var i in lib.character) {
                  if (lib.filter.characterDisabled(i)) {
                    continue;
                  }
                  event.list.push(i);
                }
                event.list.randomSort();
                _status.characterlist = event.list.slice(0);
                var list = event.list.slice(0, 5);
                delete event.swapnochoose;
                var dialog;
                if (event.swapnodialog) {
                  dialog = ui.dialog;
                  event.swapnodialog(dialog, list);
                  delete event.swapnodialog;
                } else {
                  var str = "\u9009\u62E9\u89D2\u8272";
                  dialog = ui.create.dialog(str, "hidden", [list, "character"]);
                }
                dialog.setCaption("\u9009\u62E9\u89D2\u8272");
                game.me.chooseButton(dialog, true).set("onfree", true);
                ui.create.cheat = function() {
                  _status.createControl = ui.cheat2;
                  ui.cheat = ui.create.control("\u66F4\u6362", function() {
                    if (ui.cheat2 && ui.cheat2.dialog == _status.event.dialog) {
                      return;
                    }
                    if (game.changeCoin) {
                      game.changeCoin(-3);
                    }
                    event.list.randomSort();
                    list = event.list.slice(0, 5);
                    var buttons = ui.create.div(".buttons");
                    var node = _status.event.dialog.buttons[0].parentNode;
                    _status.event.dialog.buttons = ui.create.buttons(list, "character", buttons);
                    _status.event.dialog.content.insertBefore(buttons, node);
                    buttons.addTempClass("start");
                    node.remove();
                    game.uncheck();
                    game.check();
                  });
                  delete _status.createControl;
                };
                if (lib.onfree) {
                  lib.onfree.push(function() {
                    event.dialogxx = ui.create.characterDialog("heightset");
                    if (ui.cheat2) {
                      ui.cheat2.addTempClass("controlpressdownx", 500);
                      ui.cheat2.classList.remove("disabled");
                    }
                  });
                } else {
                  event.dialogxx = ui.create.characterDialog("heightset");
                }
                ui.create.cheat2 = function() {
                  ui.cheat2 = ui.create.control("\u81EA\u7531\u9009\u5C06", function() {
                    if (this.dialog == _status.event.dialog) {
                      if (game.changeCoin) {
                        game.changeCoin(10);
                      }
                      this.dialog.close();
                      _status.event.dialog = this.backup;
                      this.backup.open();
                      delete this.backup;
                      game.uncheck();
                      game.check();
                      if (ui.cheat) {
                        ui.cheat.addTempClass("controlpressdownx", 500);
                        ui.cheat.classList.remove("disabled");
                      }
                    } else {
                      if (game.changeCoin) {
                        game.changeCoin(-10);
                      }
                      this.backup = _status.event.dialog;
                      _status.event.dialog.close();
                      _status.event.dialog = _status.event.parent.dialogxx;
                      this.dialog = _status.event.dialog;
                      this.dialog.open();
                      game.uncheck();
                      game.check();
                      if (ui.cheat) {
                        ui.cheat.classList.add("disabled");
                      }
                    }
                  });
                  if (lib.onfree) {
                    ui.cheat2.classList.add("disabled");
                  }
                };
                if (!_status.brawl || !_status.brawl.chooseCharacterFixed) {
                  if (!ui.cheat && get.config("change_choice")) {
                    ui.create.cheat();
                  }
                  if (!ui.cheat2 && get.config("free_choose")) {
                    ui.create.cheat2();
                  }
                }
                "step 1";
                if (ui.cheat) {
                  ui.cheat.close();
                  delete ui.cheat;
                }
                if (ui.cheat2) {
                  ui.cheat2.close();
                  delete ui.cheat2;
                }
                game.addRecentCharacter(result.buttons[0].link);
                game.zhu.init(result.buttons[0].link);
                _status.characterlist.remove(result.buttons[0].link);
                _status.qianlidanji.used.add(result.buttons[0].link);
                game.zhu.chooseControl("\u5730\u72F1", "\u56F0\u96BE", "\u666E\u901A", "\u7B80\u5355", "\u65E0\u53CC").set("prompt", "\u8BF7\u9009\u62E9\u6E38\u620F\u96BE\u5EA6");
                "step 2";
                var hp = Math.floor(result.index / 2);
                event.draw = Math.floor((result.index + 1) / 2);
                if (hp) {
                  game.zhu.hp += hp;
                  game.zhu.maxHp += hp;
                  game.zhu.update();
                }
                game.zhu.chooseButton(["\u8BF7\u9009\u62E9\u5BF9\u624B\u7684\u767B\u573A\u6B66\u5C06", [_status.characterlist.randomGets(3), "character"]], true);
                "step 3";
                game.fan.init(result.links[0]);
                _status.characterlist.remove(result.links[0]);
                _status.qianlidanji.used.add(result.links[0]);
                if (event.draw) {
                  game.zhu.directgain(get.cards(event.draw));
                }
                setTimeout(function() {
                  ui.arena.classList.remove("choose-character");
                }, 500);
                var pack = {
                  character: {
                    pujing: {
                      sex: "male",
                      group: "qun",
                      hp: 1
                    },
                    huban: {
                      sex: "male",
                      group: "qun",
                      hp: 2
                    },
                    caiyang: {
                      sex: "male",
                      group: "qun",
                      hp: 1,
                      skills: ["zhuishe"]
                    }
                  },
                  translate: {
                    pujing: "\u666E\u51C0",
                    huban: "\u80E1\u73ED"
                  },
                  skill: {
                    qianlidanji_phase: {
                      trigger: { global: "phaseBefore" },
                      forced: true,
                      silent: true,
                      firstDo: true,
                      content: function() {
                        player.removeSkill("qianlidanji_phase");
                        player.insertPhase();
                      }
                    }
                  }
                };
                for (var i in pack) {
                  for (var j in pack[i]) {
                    lib[i][j] = pack[i][j];
                  }
                }
                delete pack.skill;
                game.addVideo("arrangeLib", null, pack);
                game.addOverDialog = function(dialog2) {
                  dialog2.addText("\u5171\u8BA1\u901A\u8FC7" + _status.qianlidanji.completeNumber + "\u5173");
                };
                lib.element.player.dieAfter2 = function() {
                  if (this == game.fellow) {
                    return;
                  }
                  _status.characterlist.removeArray(_status.qianlidanji.used);
                  if (game.zhu == this || !_status.characterlist.length) {
                    var bool = false;
                    if (_status.qianlidanji.completeNumber > 5) {
                      bool = true;
                    }
                    game.over(bool);
                  } else {
                    var next2 = game.createEvent("qianlidanji_replace", false);
                    next2.setContent(_status.qianlidanji.replace_character);
                  }
                };
                lib.element.player.dieAfter = function(source) {
                  _status.characterlist.removeArray(_status.qianlidanji.used);
                  let next2 = game.createEvent("dieAfter", false);
                  next2.player = this;
                  next2.forceDie = true;
                  next2.source = source;
                  next2.setContent("emptyEvent");
                };
                game.zhu.dieAfter = lib.element.player.dieAfter;
                game.fan.dieAfter = lib.element.player.dieAfter;
                game.zhu.dieAfter2 = lib.element.player.dieAfter2;
                game.fan.dieAfter2 = lib.element.player.dieAfter2;
              });
            };
          }
        }
      },
      liangjunduilei: {
        name: "\u4E24\u519B\u5BF9\u5792",
        mode: "versus",
        submode: "2v2",
        showcase: function(init) {
          var node = this;
          var player1, player2;
          var list = [
            ["re_sp_zhugeliang", "yujin_yujin", "re_zhangliao", "re_lusu"],
            ["re_huangzhong", "re_xiahouyuan", "zhanghe", "xin_fazheng"],
            ["re_caocao", "xin_yuanshao", "guotufengji", "re_guojia"],
            ["chunyuqiong", "sp_xuyou", "re_xuhuang", "gaolan"],
            ["re_sp_zhugeliang", "re_zhangzhang", "guyong", "re_lusu"],
            ["yj_jushou", "re_caocao", "jsp_guanyu", "re_yanwen"],
            ["re_lingtong", "re_lidian", "re_zhangliao", "re_ganning"],
            ["re_guanyu", "caoren", "re_lvmeng", "guanping"]
          ].randomGet();
          if (_status.keyVerified) {
            list = [["caozhen", "key_hisako", "key_iwasawa", "sp_key_kanade"]].randomGet();
          }
          if (init) {
            player1 = ui.create.player(null, true);
            player2 = ui.create.player(null, true);
            player1.node.marks.remove();
            player1.node.hp.remove();
            player2.node.marks.remove();
            player2.node.hp.remove();
            player1.style.left = "20px";
            player1.style.top = "20px";
            player1.style.transform = "scale(0.9)";
            player1.node.count.remove();
            player2.style.left = "auto";
            player2.style.right = "20px";
            player2.style.top = "20px";
            player2.style.transform = "scale(0.9)";
            player2.node.count.remove();
            this.appendChild(player1);
            this.appendChild(player2);
            this.player1 = player1;
            this.player2 = player2;
          } else {
            player1 = this.player1;
            player2 = this.player2;
          }
          var player3, player4;
          if (init) {
            player3 = ui.create.player(null, true);
            player4 = ui.create.player(null, true);
            player3.node.marks.remove();
            player3.node.hp.remove();
            player4.node.marks.remove();
            player4.node.hp.remove();
            player3.style.left = "60px";
            player3.style.top = "120px";
            player3.style.transform = "scale(0.9)";
            player3.node.count.remove();
            player4.style.left = "auto";
            player4.style.right = "60px";
            player4.style.top = "120px";
            player4.style.transform = "scale(0.9)";
            player4.node.count.remove();
            this.appendChild(player3);
            this.appendChild(player4);
            this.player3 = player3;
            this.player4 = player4;
          } else {
            player3 = this.player3;
            player4 = this.player4;
          }
          player1.init(list[0]);
          player2.init(list[1]);
          player3.init(list[3]);
          player4.init(list[2]);
        },
        intro: ["\u53CC\u65B9\u4F7F\u7528\u7279\u5B9A\u7684\u6B66\u5C06\uFF0C\u642D\u914D\u7279\u5B9A\u7684\u6280\u80FD\uFF0C\u8FD8\u539F\u7279\u5B9A\u7684\u7ECF\u5178\u573A\u666F"],
        content: {
          submode: "two",
          chooseCharacterBefore: function() {
            var list = [
              {
                name: "\u8349\u8239\u501F\u7BAD",
                place: [true, false, false, true],
                character: ["re_sp_zhugeliang", "yujin_yujin", "re_zhangliao", "re_lusu"],
                lib: {
                  character: {
                    re_sp_zhugeliang: {
                      sex: "male",
                      group: "shu",
                      hp: 3,
                      skills: ["tiaoxin", "bazhen", "feiying"],
                      names: "\u8BF8\u845B|\u4EAE"
                    },
                    yujin_yujin: {
                      sex: "male",
                      group: "wei",
                      hp: 4,
                      skills: ["jiangchi", "danshou"],
                      dieAudios: ["xin_yujin.mp3"]
                    },
                    re_zhangliao: {
                      sex: "male",
                      group: "wei",
                      hp: 4,
                      skills: ["benxi", "tuifeng", "qingxi"]
                    },
                    re_lusu: {
                      sex: "male",
                      group: "wu",
                      hp: 3,
                      skills: ["kaikang", "shenxian"]
                    }
                  },
                  translate: {
                    re_sp_zhugeliang: "\u8BF8\u845B\u5367\u9F99",
                    yujin_yujin: "\u4E8E\u6587\u5219",
                    re_zhangliao: "\u5F20\u6587\u8FDC",
                    re_lusu: "\u9C81\u5B50\u656C"
                  }
                }
              },
              {
                name: "\u5B9A\u519B\u5C71\u4E4B\u6218",
                place: [true, false, false, true],
                character: ["re_huangzhong", "re_xiahouyuan", "zhanghe", "xin_fazheng"],
                lib: {
                  character: {
                    re_huangzhong: {
                      sex: "male",
                      group: "shu",
                      hp: 4,
                      skills: ["yingjian", "weikui", "gzyinghun"]
                    },
                    re_xiahouyuan: {
                      sex: "male",
                      group: "wei",
                      hp: 4,
                      skills: ["benxi", "yaowu", "dujin", "juesi"],
                      names: "\u590F\u4FAF|\u6E0A"
                    },
                    zhanghe: {
                      sex: "male",
                      group: "wei",
                      hp: 4,
                      skills: ["kaikang", "xingshang", "zhiheng"]
                    },
                    xin_fazheng: {
                      sex: "male",
                      group: "shu",
                      hp: 4,
                      skills: ["xinfu_zhanji", "nzry_chenglve", "yiji"]
                    }
                  },
                  translate: {
                    re_huangzhong: "\u5B9A\u519B\u9EC4\u5FE0",
                    re_xiahouyuan: "\u5B9A\u519B\u5999\u624D",
                    zhanghe: "\u5B9A\u519B\u5F20\u90C3",
                    xin_fazheng: "\u5B9A\u519B\u6CD5\u6B63"
                  }
                }
              },
              {
                name: "\u5B98\u6E21\u8FFD\u51FB\u6218",
                place: [false, true, true, false],
                character: ["re_caocao", "xin_yuanshao", "guotufengji", "re_guojia"],
                lib: {
                  character: {
                    re_caocao: {
                      sex: "male",
                      group: "wei",
                      hp: 4,
                      skills: ["fankui", "zhuiji", "duanbing"]
                    },
                    xin_yuanshao: {
                      sex: "male",
                      group: "qun",
                      hp: 3,
                      maxHp: 6,
                      skills: ["reluanji", "kuanggu", "benghuai", "weizhong"]
                    },
                    guotufengji: {
                      sex: "male",
                      group: "qun",
                      hp: 2,
                      skills: ["sijian", "jigong", "shifei", "jianying"],
                      names: "null|null"
                    },
                    re_guojia: {
                      sex: "male",
                      group: "wei",
                      hp: 3,
                      skills: ["yiji", "sanyao", "gongxin"]
                    }
                  },
                  translate: {
                    re_caocao: "\u5B98\u6E21\u66F9\u64CD",
                    xin_yuanshao: "\u5B98\u6E21\u8881\u7ECD",
                    guotufengji: "\u8881\u519B\u667A\u56CA",
                    re_guojia: "\u5B98\u6E21\u90ED\u5609"
                  }
                }
              },
              {
                name: "\u5947\u88AD\u4E4C\u5DE2",
                place: [true, false, false, true],
                character: ["chunyuqiong", "sp_xuyou", "re_xuhuang", "gaolan"],
                lib: {
                  character: {
                    chunyuqiong: {
                      sex: "male",
                      group: "qun",
                      hp: 8,
                      skills: ["ranshang", "duliang", "jiuchi"],
                      names: "\u6DF3\u4E8E|\u743C"
                    },
                    sp_xuyou: {
                      sex: "male",
                      group: "qun",
                      hp: 3,
                      skills: ["qice", "lianying", "nzry_jianxiang"]
                    },
                    re_xuhuang: {
                      sex: "male",
                      group: "wei",
                      hp: 4,
                      skills: ["shenduan", "xiaoguo", "nzry_juzhan"]
                    },
                    gaolan: {
                      sex: "male",
                      group: "qun",
                      hp: 4,
                      skills: ["yuanhu", "shensu", "benyu", "suishi"]
                    }
                  },
                  translate: {
                    chunyuqiong: "\u4E4C\u5DE2\u6DF3\u4E8E\u743C",
                    sp_xuyou: "\u4E4C\u5DE2\u8BB8\u6538",
                    re_xuhuang: "\u4E4C\u5DE2\u5F90\u6643",
                    gaolan: "\u4E4C\u5DE2\u9AD8\u89C8"
                  }
                }
              },
              {
                name: "\u820C\u6218\u7FA4\u5112",
                place: [false, true, false, true],
                character: ["re_zhangzhang", "re_sp_zhugeliang", "guyong", "re_lusu"],
                lib: {
                  character: {
                    re_sp_zhugeliang: {
                      sex: "male",
                      group: "shu",
                      hp: 3,
                      skills: ["tianbian", "jyzongshi", "xinfu_guolun"],
                      names: "\u8BF8\u845B|\u4EAE"
                    },
                    re_zhangzhang: {
                      sex: "male",
                      group: "wu",
                      hp: 3,
                      skills: ["zhuandui", "tiaoxin", "guzheng"],
                      names: "\u5F20|\u662D-\u5F20|\u7EAE"
                    },
                    guyong: {
                      sex: "male",
                      group: "wu",
                      hp: 3,
                      skills: ["qiaoshui", "qicai", "bingyi"]
                    },
                    re_lusu: {
                      sex: "male",
                      group: "wu",
                      hp: 3,
                      skills: ["qingzhongx", "shuimeng"]
                    }
                  },
                  translate: {
                    re_sp_zhugeliang: "\u8BF8\u845B\u5367\u9F99",
                    re_zhangzhang: "\u5F20\u5B50\u5E03",
                    guyong: "\u987E\u5143\u53F9",
                    re_lusu: "\u9C81\u5B50\u656C"
                  }
                }
              },
              {
                name: "\u6B66\u5723\u6218\u53CC\u96C4",
                place: [true, false, false, true],
                character: ["yj_jushou", "re_caocao", "jsp_guanyu", "re_yanwen"],
                lib: {
                  character: {
                    yj_jushou: {
                      sex: "male",
                      group: "qun",
                      hp: 3,
                      skills: ["mingce", "jianyan", "shibei"]
                    },
                    re_caocao: {
                      sex: "male",
                      group: "wei",
                      hp: 4,
                      skills: ["miji", "beige", "feiying"]
                    },
                    jsp_guanyu: {
                      sex: "male",
                      group: "wei",
                      hp: 4,
                      skills: ["nuzhan", "jianchu", "new_rewusheng"]
                    },
                    re_yanwen: {
                      sex: "male",
                      group: "qun",
                      hp: 4,
                      skills: ["shuangxiong", "zhanyi", "zhichi"],
                      names: "\u989C|\u826F-\u6587|\u4E11"
                    }
                  },
                  translate: {
                    yj_jushou: "\u767D\u9A6C\u6CAE\u6388",
                    re_caocao: "\u767D\u9A6C\u66F9\u64CD",
                    jsp_guanyu: "\u6B66\u5723\u5173\u7FBD",
                    re_yanwen: "\u989C\u6587\u53CC\u96C4"
                  }
                }
              },
              {
                name: "\u5408\u80A5\u4E4B\u6218",
                place: [true, false, false, true],
                character: ["re_lingtong", "re_lidian", "re_zhangliao", "re_ganning"],
                lib: {
                  character: {
                    re_lingtong: {
                      sex: "male",
                      group: "wu",
                      hp: 4,
                      skills: ["xuanfeng", "zishou", "tiaoxin"]
                    },
                    re_lidian: {
                      sex: "male",
                      group: "wei",
                      hp: 3,
                      skills: ["weijing", "wangxi", "zhuandui"],
                      dieAudios: ["lidian"]
                    },
                    re_zhangliao: {
                      sex: "male",
                      group: "wei",
                      hp: 3,
                      skills: ["retuxi", "mashu", "reyingzi", "xinpojun"]
                    },
                    re_ganning: {
                      sex: "male",
                      group: "wu",
                      hp: 5,
                      skills: ["lizhan", "jiang", "zhenwei"]
                    }
                  },
                  translate: {
                    re_lingtong: "\u5408\u80A5\u51CC\u7EDF",
                    re_lidian: "\u5408\u80A5\u674E\u5178",
                    re_zhangliao: "\u5408\u80A5\u5F20\u8FBD",
                    re_ganning: "\u5408\u80A5\u7518\u5B81"
                  }
                }
              },
              {
                name: "\u8346\u5DDE\u4E4B\u6218",
                place: [true, false, false, true],
                character: ["re_guanyu", "caoren", "re_lvmeng", "guanping"],
                lib: {
                  character: {
                    re_guanyu: {
                      sex: "male",
                      group: "shu",
                      hp: 5,
                      skills: ["wusheng", "zishou", "zhongyong"]
                    },
                    caoren: {
                      sex: "male",
                      group: "wei",
                      hp: 1,
                      skills: ["xinjiewei", "qiuyuan", "gzbuqu", "xinjushou"]
                    },
                    re_lvmeng: {
                      sex: "male",
                      group: "wu",
                      hp: 4,
                      skills: ["gongxin", "duodao", "dujin", "huituo"]
                    },
                    guanping: {
                      sex: "male",
                      group: "shu",
                      hp: 5,
                      skills: ["longyin", "suishi"]
                    }
                  },
                  translate: {
                    re_guanyu: "\u8346\u5DDE\u5173\u7FBD",
                    caoren: "\u6A0A\u57CE\u66F9\u4EC1",
                    re_lvmeng: "\u6C5F\u4E1C\u5415\u8499",
                    guanping: "\u8346\u5DDE\u5173\u5E73"
                  }
                }
              },
              {
                name: "\u96D2\u57CE\u4E4B\u6218",
                place: [true, false, false, true],
                character: ["liubei", "re_wuyi", "zhangren", "pangtong"],
                lib: {
                  character: {
                    liubei: {
                      sex: "male",
                      group: "shu",
                      hp: 4,
                      skills: ["rezhijian", "jijiu", "reyingzi"]
                    },
                    re_wuyi: {
                      sex: "male",
                      group: "qun",
                      hp: 4,
                      skills: ["weijing", "rerende"],
                      clans: ["\u9648\u7559\u5434\u6C0F"]
                    },
                    zhangren: {
                      sex: "male",
                      group: "qun",
                      hp: 4,
                      skills: ["shefu", "gnsheque"]
                    },
                    pangtong: {
                      sex: "male",
                      group: "shu",
                      hp: 3,
                      skills: ["dujin"]
                    }
                  },
                  translate: {
                    liubei: "\u96D2\u57CE\u5218\u5907",
                    re_wuyi: "\u96D2\u57CE\u5434\u61FF",
                    zhangren: "\u96D2\u57CE\u5F20\u4EFB",
                    pangtong: "\u96D2\u57CE\u5E9E\u7EDF",
                    rezhijian: "\u539A\u6069",
                    zhijian: "\u539A\u6069",
                    jijiu: "\u9A70\u63F4",
                    reyingzi: "\u5F81\u4EE4",
                    rerende: "\u9063\u519B"
                  }
                }
              }
            ];
            if (_status.keyVerified) {
              list = [
                {
                  name: "My Song",
                  place: [false, true, true, false],
                  character: ["caozhen", "key_hisako", "key_iwasawa", "sp_key_kanade"],
                  lib: {
                    character: {
                      caozhen: {
                        sex: "male",
                        group: "wei",
                        hp: 4,
                        skills: ["xinsidi", "tuxi"]
                      },
                      key_hisako: {
                        sex: "female",
                        group: "key",
                        hp: 2,
                        maxHp: 3,
                        skills: ["hisako_yinbao", "shenzhi", "shiorimiyuki_banyin", "hisako_zhuanyun"]
                      },
                      key_iwasawa: {
                        sex: "female",
                        group: "key",
                        hp: "-999/3",
                        skills: ["iwasawa_yinhang", "iwasawa_mysong", "hisako_zhuanyun"]
                      },
                      sp_key_kanade: {
                        sex: "female",
                        group: "key",
                        hp: 3,
                        skills: ["xinwuyan", "xinbenxi"]
                      }
                    },
                    translate: {
                      caozhen: "\u7A81\u88AD\u6559\u5E08",
                      key_hisako: "\u7EDD\u671B\u6076\u9B54",
                      key_iwasawa: "\u5F15\u542D\u5B64\u9E26",
                      sp_key_kanade: "\u5B66\u751F\u4F1A\u957F"
                    }
                  }
                },
                {
                  name: "Day Game",
                  place: [false, true, true, false],
                  character: ["key_yuzuru", "sp_key_kanade", "key_ayato", "key_hinata"],
                  lib: {
                    character: {
                      key_yuzuru: {
                        sex: "male",
                        group: "key",
                        hp: 4,
                        skills: ["hinata_qiulve", "kurou"]
                      },
                      sp_key_kanade: {
                        sex: "female",
                        group: "key",
                        hp: 3,
                        skills: ["hinata_qiulve", "benxi"]
                      },
                      key_ayato: {
                        sex: "male",
                        group: "key",
                        hp: 3,
                        skills: ["hinata_qiulve", "retieji"]
                      },
                      key_hinata: {
                        sex: "female",
                        group: "key",
                        hp: 4,
                        skills: ["hinata_qiulve", "hinata_ehou"]
                      }
                    },
                    translate: {
                      key_yuzuru: "\u65B0\u79C0\u7403\u738B",
                      sp_key_kanade: "\u5B66\u751F\u4F1A\u957F",
                      key_ayato: "\u526F\u4F1A\u957F",
                      key_hinata: "\u7403\u961F\u9886\u8896"
                    }
                  }
                }
              ];
            }
            game.liangjunduilei = list;
            game.chooseCharacterTwo = function() {
              var next = game.createEvent("chooseCharacter");
              next.setContent(function() {
                "step 0";
                ui.arena.classList.add("choose-character");
                var list2 = game.liangjunduilei;
                var id = lib.status.videoId++;
                var choiceList = ui.create.dialog("\u8BF7\u9009\u62E9\u8981\u6E38\u73A9\u7684\u5267\u60C5", "forcebutton");
                choiceList.videoId = id;
                choiceList.add([
                  list2.map((item, i2) => {
                    return [i2, `<div class="popup text center" style="width:calc(100% - 10px);display:inline-block">${item.name}</div>`];
                  }),
                  "textbutton"
                ]);
                game.me.chooseButton(true).set("dialog", id).set("onfree", true);
                "step 1";
                var pack = game.liangjunduilei[result.links[0]];
                game.versusVideoName = pack.name;
                if (get.is.phoneLayout()) {
                  ui.duileiInfo = ui.create.div(".touchinfo.left", ui.window);
                } else {
                  ui.duileiInfo = ui.create.div(ui.gameinfo);
                }
                ui.duileiInfo.innerHTML = "\u5F53\u524D\u5267\u60C5\uFF1A" + pack.name;
                for (var i in pack.lib) {
                  for (var j in pack.lib[i]) {
                    lib[i][j] = pack.lib[i][j];
                  }
                }
                var player2 = game.players.randomGet();
                _status.firstAct = player2;
                for (var i = 0; i < 4; i++) {
                  player2.init(pack.character[i]);
                  player2.side = pack.place[i];
                  player2 = player2.next;
                }
                for (var i = 0; i < game.players.length; i++) {
                  if (game.players[i].side == game.me.side) {
                    game.players[i].node.identity.firstChild.innerHTML = "\u53CB";
                  } else {
                    game.players[i].node.identity.firstChild.innerHTML = "\u654C";
                  }
                  game.players[i].node.identity.dataset.color = game.players[i].side + "zhu";
                }
                game.addVideo("arrangeLib", null, pack.lib);
                setTimeout(function() {
                  ui.arena.classList.remove("choose-character");
                }, 500);
                if (get.config("two_phaseswap")) {
                  game.addGlobalSkill("autoswap");
                  if (lib.config.show_handcardbutton) {
                    ui.versushs = ui.create.system("\u624B\u724C", null, true);
                    lib.setPopped(ui.versushs, game.versusHoverHandcards, 220);
                  }
                }
              });
            };
          }
        }
      },
      scene: {
        name: "\u521B\u5EFA\u573A\u666F",
        content: {
          submode: "normal"
        },
        nostart: true,
        fullshow: true,
        template: {
          mode: "identity",
          init: function() {
            game.saveConfig("double_character", false, "identity");
            _status.brawl.playerNumber = _status.brawl.scene.players.length;
          },
          showcase: function(init) {
            if (init) {
              var name = lib.brawl[this.link].name;
              var scene = lib.storage.scene[name];
              ui.create.node("button", "\u7F16\u8F91\u573A\u666F", this, function() {
                _status.sceneToLoad = scene;
                game.switchScene();
              });
              if (_status.extensionmade.includes(name)) {
                ui.create.node(
                  "button",
                  "\u7BA1\u7406\u6269\u5C55",
                  this,
                  function() {
                    ui.click.configMenu();
                    ui.click.extensionTab(name);
                  },
                  { marginLeft: "6px" }
                );
              } else {
                ui.create.node(
                  "button",
                  "\u5220\u9664\u573A\u666F",
                  this,
                  function() {
                    if (confirm("\u786E\u5B9A\u5220\u9664" + name + "\uFF1F")) {
                      game.removeScene(name);
                    }
                  },
                  { marginLeft: "6px" }
                );
              }
              ui.create.node(
                "button",
                "\u5BFC\u51FA\u6269\u5C55",
                this,
                function() {
                  var str = '{name:"' + name + '",content:function(){\nif(lib.config.mode=="brawl"){\nif(!lib.storage.scene) lib.storage.scene={};\nif(!lib.storage.scene["' + name + '"]){\nlib.storage.scene["' + name + '"]=' + get.stringify(scene) + ';\n_status.extensionscene=true;}\nif(!_status.extensionmade) _status.extensionmade=[];\n_status.extensionmade.push("' + name + '");\n}}\n}';
                  var extension = {
                    "extension.js": 'game.import("extension",function(lib,game,ui,get,ai,_status){return ' + str + "})"
                  };
                  game.importExtension(extension, null, name);
                },
                { marginLeft: "6px" }
              );
            }
          },
          content: {
            submode: "normal",
            noAddSetting: true,
            identityShown: true,
            orderedPile: true,
            cardPile: function(list) {
              list.randomSort();
              var scene = _status.brawl.scene;
              var inpile = [];
              for (var i = 0; i < list.length; i++) {
                if (lib.card[list[i][2]]) {
                  if (lib.config.bannedcards.includes(list[i][2])) {
                    continue;
                  }
                  if (game.bannedcards && game.bannedcards.includes(list[i][2])) {
                    continue;
                  }
                  inpile.add(list[i][2]);
                }
              }
              var parseInfo = function(info) {
                var info2 = [];
                if (info[1] == "random") {
                  info2.push(["club", "spade", "heart", "diamond"].randomGet());
                } else {
                  info2.push(info[1]);
                }
                if (info[2] == "random") {
                  info2.push(Math.ceil(Math.random() * 13));
                } else {
                  info2.push(info[2]);
                }
                if (info[0] == "random") {
                  info2.push(inpile.randomGet());
                } else {
                  info2.push(info[0]);
                }
                return info2;
              };
              if (scene.replacepile) {
                list.length = 0;
              }
              for (var i = scene.cardPileTop.length - 1; i >= 0; i--) {
                list.unshift(parseInfo(scene.cardPileTop[i]));
              }
              for (var i = 0; i < scene.cardPileBottom.length; i++) {
                list.push(parseInfo(scene.cardPileBottom[i]));
              }
              for (var i = 0; i < scene.discardPile.length; i++) {
                ui.create.card(ui.discardPile).init(parseInfo(scene.discardPile[i]));
              }
              return list;
            },
            gameStart: function() {
              for (var i = 0; i < game.players.length; i++) {
                game.players[i].node.marks.show();
                game.players[i].node.name.show();
                game.players[i].node.name2.show();
                var info = game.players[i].brawlinfo;
                if (info.maxHp) {
                  game.players[i].maxHp = info.maxHp;
                  if (game.players[i].hp > game.players[i].maxHp) {
                    game.players[i].hp = game.players[i].maxHp;
                  }
                }
                if (info.hp) {
                  game.players[i].hp = info.hp;
                  if (game.players[i].hp > game.players[i].maxHp) {
                    game.players[i].maxHp = game.players[i].hp;
                  }
                }
                game.players[i].update();
              }
              var scene = _status.brawl.scene;
              var over = function(str) {
                switch (str) {
                  case "win":
                    game.over(true);
                    break;
                  case "lose":
                    game.over(false);
                    break;
                  case "tie":
                    game.over("\u5E73\u5C40");
                    break;
                }
              };
              if (scene.turns) {
                var turns = scene.turns[0];
                lib.onphase.push(function() {
                  turns--;
                  if (turns < 0) {
                    over(scene.turns[1]);
                  }
                });
              }
              if (scene.washes) {
                var washes = scene.washes[0];
                lib.onwash.push(function() {
                  washes--;
                  if (washes <= 0) {
                    over(scene.washes[1]);
                  }
                });
              }
            },
            chooseCharacterBefore: function() {
              var scene = _status.brawl.scene;
              var playercontrol = [];
              var maxpos = 0;
              for (var i = 0; i < scene.players.length; i++) {
                if (scene.players[i].playercontrol) {
                  playercontrol.push(scene.players[i]);
                }
                maxpos = Math.max(maxpos, scene.players[i].position);
              }
              if (maxpos < scene.players.length) {
                maxpos = scene.players.length;
              }
              var posmap = [];
              for (var i = 1; i <= maxpos; i++) {
                posmap.push(i);
              }
              for (var i = 0; i < scene.players.length; i++) {
                if (scene.players[i].position) {
                  posmap.remove(scene.players[i].position);
                }
              }
              for (var i = 0; i < scene.players.length; i++) {
                if (!scene.players[i].position) {
                  scene.players[i].position = posmap.randomRemove();
                }
              }
              if (playercontrol.length) {
                game.me.brawlinfo = playercontrol.randomGet();
              } else {
                game.me.brawlinfo = scene.players.randomGet();
              }
              var getpos = function(info2) {
                var dp = info2.position - game.me.brawlinfo.position;
                if (dp < 0) {
                  dp += maxpos;
                }
                return dp;
              };
              scene.players.sort(function(a, b) {
                return getpos(a) - getpos(b);
              });
              var target2 = game.me;
              var createCard = function(info2) {
                var info22 = [];
                if (info2[1] == "random") {
                  info22.push(["club", "spade", "heart", "diamond"].randomGet());
                } else {
                  info22.push(info2[1]);
                }
                if (info2[2] == "random") {
                  info22.push(Math.ceil(Math.random() * 13));
                } else {
                  info22.push(info2[2]);
                }
                if (info2[0] == "random") {
                  info22.push(lib.inpile.randomGet());
                } else {
                  info22.push(info2[0]);
                }
                return ui.create.card().init(info22);
              };
              _status.firstAct = game.me;
              for (var i = 0; i < scene.players.length; i++) {
                var info = scene.players[i];
                target2.brawlinfo = info;
                target2.identity = info.identity;
                if (target2.identity == "zhu") {
                  target2.isZhu = true;
                }
                target2.setIdentity(info.identity);
                target2.node.marks.hide();
                if (info.name2 != "none" && info.name2 != "random") {
                  if (info.name == "random") {
                    target2.init(info.name2, info.name2);
                    target2.node.name.hide();
                    target2.node.avatar.hide();
                  } else {
                    target2.init(info.name, info.name2);
                  }
                } else {
                  if (info.name != "random") {
                    if (info.name2 == "random") {
                      target2.init(info.name, info.name);
                      target2.node.name2.hide();
                      target2.node.avatar2.hide();
                    } else {
                      target2.init(info.name);
                    }
                  }
                }
                if (info.linked) {
                  target2.classList.add("linked" + (get.is.linked2(target2) ? "2" : ""));
                }
                if (info.turnedover) {
                  target2.classList.add("turnedover");
                }
                if (info.position < _status.firstAct.brawlinfo.position) {
                  _status.firstAct = target2;
                }
                var hs = [];
                for (var j = 0; j < info.handcards.length; j++) {
                  hs.push(createCard(info.handcards[j]));
                }
                if (hs.length) {
                  target2.directgain(hs);
                }
                for (var j = 0; j < info.equips.length; j++) {
                  let card = createCard(info.equips[j]);
                  target2.addVirtualEquip(get.autoViewAs(card, void 0, false), [card]);
                }
                for (var j = 0; j < info.judges.length; j++) {
                  let card = createCard(info.judges[j]);
                  target2.addVirtualJudge(get.autoViewAs(card, void 0, false), [card]);
                }
                target2 = target2.next;
              }
            },
            chooseCharacterAi: function(player2, list, list2) {
              let info = player2.brawlinfo;
              list = list.slice().map((name) => {
                var _a, _b;
                return [name, ...(_b = (_a = lib.characterReplace) == null ? void 0 : _a[name]) != null ? _b : []];
              }).unique().flat();
              if (info.name2 != "none") {
                if (info.name == "random" && info.name2 == "random") {
                  player2.init(list.randomRemove(), list.randomRemove());
                } else if (info.name == "random") {
                  player2.init(list.randomGet(), info.name2);
                } else if (info.name2 == "random") {
                  player2.init(info.name, list.randomGet());
                }
              } else {
                if (info.name == "random") {
                  player2.init(list.randomGet());
                }
              }
            },
            chooseCharacter: function(list) {
              var info = game.me.brawlinfo;
              var event2 = _status.event;
              if (info.name2 == "none") {
                if (info.name != "random") {
                  event2.chosen = [info.name];
                }
              } else {
                if (info.name2 == "random" && info.name == "random") {
                  _status.brawl.doubleCharacter = true;
                } else if (info.name == "random") {
                  game.me.init(info.name2, info.name2);
                  game.me.node.avatar.hide();
                  game.me.node.name.hide();
                  _status.brawl.chooseCharacterStr = "\u9009\u62E9\u4E3B\u5C06";
                  event2.modchosen = [info.name, info.name2];
                } else if (info.name2 == "random") {
                  game.me.init(info.name, info.name);
                  game.me.node.avatar2.hide();
                  game.me.node.name2.hide();
                  _status.brawl.chooseCharacterStr = "\u9009\u62E9\u526F\u5C06";
                  event2.modchosen = [info.name, info.name2];
                } else {
                  event2.chosen = [info.name, info.name2];
                }
              }
              if (game.me.identity == "zhu") {
                return false;
              }
              return "nozhu";
            }
          }
        },
        showcase: function(init) {
          if (init) {
            lib.translate.zhu = lib.translate.zhu || "\u4E3B";
            lib.translate.zhong = lib.translate.zhong || "\u5FE0";
            lib.translate.nei = lib.translate.nei || "\u5185";
            lib.translate.fan = lib.translate.fan || "\u53CD";
            this.style.transition = "all 0s";
            this.style.height = this.offsetHeight - 10 + "px";
            this.style.overflow = "scroll";
            lib.setScroll(this);
            var style = { marginLeft: "3px", marginRight: "3px" };
            var style2 = {
              position: "relative",
              display: "block",
              left: 0,
              top: 0,
              marginBottom: "6px",
              padding: 0,
              width: "100%"
            };
            var style3 = { marginLeft: "4px", marginRight: "4px", position: "relative" };
            var scenename = ui.create.node("input", ui.create.div(style2, "", "\u573A\u666F\u540D\u79F0\uFF1A", this), { width: "120px" });
            scenename.type = "text";
            scenename.style.marginTop = "20px";
            var sceneintro = ui.create.node("input", ui.create.div(style2, "", "\u573A\u666F\u63CF\u8FF0\uFF1A", this), { width: "120px" });
            sceneintro.type = "text";
            sceneintro.style.marginBottom = "10px";
            var line1 = ui.create.div(style2, this);
            var addCharacter = ui.create.node(
              "button",
              "\u6DFB\u52A0\u89D2\u8272",
              line1,
              function() {
                resetStatus();
                editPile.disabled = true;
                saveButton.disabled = true;
                line7.style.display = "none";
                line2.style.display = "block";
                line2_t.style.display = "block";
                line3.style.display = "block";
                line4.style.display = "block";
                line5.style.display = "block";
                line6_h.style.display = "block";
                line6_e.style.display = "block";
                line6_j.style.display = "block";
                capt1.style.display = "block";
                capt2.style.display = "block";
                if (line6_h.childElementCount) {
                  capt_h.style.display = "block";
                }
                if (line6_e.childElementCount) {
                  capt_e.style.display = "block";
                }
                if (line6_j.childElementCount) {
                  capt_j.style.display = "block";
                }
              },
              style
            );
            var editPile = ui.create.node(
              "button",
              "\u573A\u666F\u9009\u9879",
              line1,
              function() {
                resetCharacter();
                saveButton.disabled = true;
                line7.style.display = "none";
                line8.style.display = "block";
                capt8.style.display = "block";
                line9.style.display = "block";
                line10.style.display = "block";
                line11.style.display = "block";
                capt9.style.display = "block";
                line3.style.display = "block";
                line6_t.style.display = "block";
                line6_b.style.display = "block";
                line6_d.style.display = "block";
                if (line6_t.childElementCount) {
                  capt_t.style.display = "block";
                }
                if (line6_b.childElementCount) {
                  capt_b.style.display = "block";
                }
                if (line6_d.childElementCount) {
                  capt_d.style.display = "block";
                }
              },
              style
            );
            var saveButton = ui.create.node(
              "button",
              "\u4FDD\u5B58\u573A\u666F",
              line1,
              function() {
                if (!scenename.value) {
                  alert("\u8BF7\u586B\u5199\u573A\u666F\u540D\u79F0");
                  return;
                }
                var scene2 = {
                  name: scenename.value,
                  intro: sceneintro.value,
                  players: [],
                  cardPileTop: [],
                  cardPileBottom: [],
                  discardPile: []
                };
                for (var i2 = 0; i2 < line7.childElementCount; i2++) {
                  scene2.players.push(line7.childNodes[i2].info);
                }
                if (scene2.players.length < 2) {
                  alert("\u8BF7\u6DFB\u52A0\u81F3\u5C11\u4E24\u540D\u89D2\u8272");
                  return;
                }
                if (lib.storage.scene[scenename.value]) {
                  if (_status.currentScene != scenename.value) {
                    if (!confirm("\u573A\u666F\u540D\u4E0E\u73B0\u6709\u573A\u666F\u91CD\u590D\uFF0C\u662F\u5426\u8986\u76D6\uFF1F")) {
                      return;
                    }
                  }
                  game.removeScene(scenename.value);
                }
                for (var i2 = 0; i2 < line6_t.childElementCount; i2++) {
                  scene2.cardPileTop.push(line6_t.childNodes[i2].info);
                }
                for (var i2 = 0; i2 < line6_b.childElementCount; i2++) {
                  scene2.cardPileBottom.push(line6_b.childNodes[i2].info);
                }
                for (var i2 = 0; i2 < line6_d.childElementCount; i2++) {
                  scene2.discardPile.push(line6_d.childNodes[i2].info);
                }
                if (replacepile.checked) {
                  scene2.replacepile = true;
                }
                if (gameDraw.checked) {
                  scene2.gameDraw = true;
                }
                if (turnsresult.value != "none") {
                  scene2.turns = [parseInt(turns.value), turnsresult.value];
                }
                if (washesresult.value != "none") {
                  scene2.washes = [parseInt(washes.value), washesresult.value];
                }
                lib.storage.scene[scene2.name] = scene2;
                game.save("scene", lib.storage.scene);
                game.addScene(scene2.name, true);
              },
              style
            );
            var capt1 = ui.create.div(style2, "", "\u89D2\u8272\u4FE1\u606F", this);
            var line2 = ui.create.div(style2, this);
            line2.style.display = "none";
            var identity = ui.create.selectlist(
              [
                ["zhu", "\u4E3B\u516C"],
                ["zhong", "\u5FE0\u81E3"],
                ["nei", "\u5185\u5978"],
                ["fan", "\u53CD\u8D3C"]
              ],
              "zhu",
              line2
            );
            identity.value = "fan";
            identity.style.marginLeft = "3px";
            identity.style.marginRight = "3px";
            var position = ui.create.selectlist(
              [
                ["0", "\u968F\u673A\u4F4D\u7F6E"],
                ["1", "\u4E00\u53F7\u4F4D"],
                ["2", "\u4E8C\u53F7\u4F4D"],
                ["3", "\u4E09\u53F7\u4F4D"],
                ["4", "\u56DB\u53F7\u4F4D"],
                ["5", "\u4E94\u53F7\u4F4D"],
                ["6", "\u516D\u53F7\u4F4D"],
                ["7", "\u4E03\u53F7\u4F4D"],
                ["8", "\u516B\u53F7\u4F4D"]
              ],
              "1",
              line2
            );
            position.style.marginLeft = "3px";
            position.style.marginRight = "3px";
            var line2_t = ui.create.div(style2, this);
            line2_t.style.display = "none";
            ui.create.node("span", "\u4F53\u529B\uFF1A", line2_t);
            var hp = ui.create.node("input", line2_t, { width: "40px" });
            hp.type = "text";
            ui.create.node("span", "\u4F53\u529B\u4E0A\u9650\uFF1A", line2_t, { marginLeft: "10px" });
            var maxHp = ui.create.node("input", line2_t, { width: "40px" });
            maxHp.type = "text";
            ui.create.node("span", "\u6A2A\u7F6E ", line2_t, { marginLeft: "20px" });
            var linked = ui.create.node("input", line2_t);
            linked.type = "checkbox";
            ui.create.node("span", "\u7FFB\u9762 ", line2_t, { marginLeft: "10px" });
            var turnedover = ui.create.node("input", line2_t);
            turnedover.type = "checkbox";
            ui.create.node("span", "\u73A9\u5BB6 ", line2_t, { marginLeft: "10px" });
            var playercontrol = ui.create.node("input", line2_t);
            playercontrol.type = "checkbox";
            var list = [];
            for (var i in lib.character) {
              list.push([i, lib.translate[i]]);
            }
            list.sort(function(a, b) {
              a = a[0];
              b = b[0];
              var aa = a, bb = b;
              if (aa.indexOf("_") != -1) {
                aa = aa.slice(aa.lastIndexOf("_") + 1);
              }
              if (bb.indexOf("_") != -1) {
                bb = bb.slice(bb.lastIndexOf("_") + 1);
              }
              if (aa != bb) {
                return aa > bb ? 1 : -1;
              }
              return a > b ? 1 : -1;
            });
            list.unshift(["random", "\u81EA\u9009\u4E3B\u5C06"]);
            var name1 = ui.create.selectlist(list, list[0], line2);
            name1.style.marginLeft = "3px";
            name1.style.marginRight = "3px";
            name1.style.maxWidth = "80px";
            list[0][1] = "\u81EA\u9009\u526F\u5C06";
            list.unshift(["none", "\u65E0\u526F\u5C06"]);
            var name2 = ui.create.selectlist(list, list[0], line2);
            name2.style.marginLeft = "3px";
            name2.style.marginRight = "3px";
            name2.style.maxWidth = "80px";
            var capt9 = ui.create.div(style2, "", "\u7F16\u8F91\u724C\u5806", this);
            capt9.style.display = "none";
            var capt2 = ui.create.div(style2, "", "\u6DFB\u52A0\u5361\u724C", this);
            var line3 = ui.create.div(style2, this);
            line3.style.display = "none";
            capt1.style.display = "none";
            capt2.style.display = "none";
            var line5 = ui.create.div(style2, this);
            line5.style.display = "none";
            var pileaddlist = [];
            for (var i = 0; i < lib.config.cards.length; i++) {
              if (!lib.cardPack[lib.config.cards[i]]) {
                continue;
              }
              for (var j = 0; j < lib.cardPack[lib.config.cards[i]].length; j++) {
                var cname = lib.cardPack[lib.config.cards[i]][j];
                pileaddlist.push([cname, get.translation(cname)]);
                if (cname == "sha") {
                  pileaddlist.push(["huosha", "\u706B\u6740"]);
                  pileaddlist.push(["leisha", "\u96F7\u6740"]);
                  pileaddlist.push(["icesha", "\u51B0\u6740"]);
                  pileaddlist.push(["kamisha", "\u795E\u6740"]);
                  pileaddlist.push(["cisha", "\u523A\u6740"]);
                }
              }
            }
            for (var i in lib.cardPack) {
              if (lib.config.all.cards.includes(i)) {
                continue;
              }
              for (var j = 0; j < lib.cardPack[i].length; j++) {
                var cname = lib.cardPack[i][j];
                pileaddlist.push([cname, get.translation(cname)]);
              }
            }
            pileaddlist.unshift(["random", ["\u968F\u673A\u5361\u724C"]]);
            var cardpileaddname = ui.create.selectlist(pileaddlist, null, line3);
            cardpileaddname.style.marginLeft = "3px";
            cardpileaddname.style.marginRight = "3px";
            cardpileaddname.style.width = "85px";
            var cardpileaddsuit = ui.create.selectlist(
              [
                ["random", "\u968F\u673A\u82B1\u8272"],
                ["heart", "\u7EA2\u6843"],
                ["diamond", "\u65B9\u7247"],
                ["club", "\u6885\u82B1"],
                ["spade", "\u9ED1\u6843"]
              ],
              null,
              line3
            );
            cardpileaddsuit.style.marginLeft = "3px";
            cardpileaddsuit.style.marginRight = "3px";
            cardpileaddsuit.style.width = "85px";
            var cardpileaddnumber = ui.create.selectlist([["random", "\u968F\u673A\u70B9\u6570"], 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], null, line3);
            cardpileaddnumber.style.marginLeft = "3px";
            cardpileaddnumber.style.marginRight = "3px";
            cardpileaddnumber.style.width = "85px";
            var fakecard = function(info, position2, capt) {
              var name = info[0], suit = info[1], number = info[2];
              var card = ui.create.card(null, "noclick", true);
              card.style.zoom = 0.6;
              number = parseInt(cardpileaddnumber.value);
              var name22 = name;
              var suit2 = suit;
              var number2 = number;
              if (name22 == "random") {
                name22 = "sha";
              }
              if (suit2 == "random") {
                suit2 = "?";
              }
              if (!number2) {
                number = "random";
                number2 = "?";
              }
              card.init([suit2, number2, name22]);
              card.info = info;
              if (name == "random") {
                card.node.name.innerHTML = get.verticalStr("\u968F\u673A\u5361\u724C");
              }
              if (position2 && capt) {
                card.listen(function() {
                  this.remove();
                  if (!position2.childElementCount) {
                    capt.style.display = "none";
                  }
                });
                position2.appendChild(card);
              }
              return card;
            };
            var cc_h = ui.create.node("button", "\u52A0\u5165\u624B\u724C\u533A", line5, function() {
              fakecard([cardpileaddname.value, cardpileaddsuit.value, cardpileaddnumber.value], line6_h, capt_h);
              capt_h.style.display = "block";
            });
            var cc_e = ui.create.node("button", "\u52A0\u5165\u88C5\u5907\u533A", line5, function() {
              if (get.type(cardpileaddname.value) != "equip") {
                return;
              }
              var subtype = get.subtype(cardpileaddname.value);
              for (var i2 = 0; i2 < line6_e.childElementCount; i2++) {
                if (get.subtype(line6_e.childNodes[i2].name) == subtype) {
                  line6_e.childNodes[i2].remove();
                  break;
                }
              }
              fakecard([cardpileaddname.value, cardpileaddsuit.value, cardpileaddnumber.value], line6_e, capt_e);
              capt_e.style.display = "block";
            });
            var cc_j = ui.create.node("button", "\u52A0\u5165\u5224\u5B9A\u533A", line5, function() {
              if (get.type(cardpileaddname.value) != "delay") {
                return;
              }
              for (var i2 = 0; i2 < line6_j.childElementCount; i2++) {
                if (line6_j.childNodes[i2].name == cardpileaddname.value) {
                  line6_j.childNodes[i2].remove();
                  break;
                }
              }
              fakecard([cardpileaddname.value, cardpileaddsuit.value, cardpileaddnumber.value], line6_j, capt_j);
              capt_j.style.display = "block";
            });
            cc_h.style.marginLeft = "3px";
            cc_h.style.marginRight = "3px";
            cc_h.style.width = "85px";
            cc_e.style.marginLeft = "3px";
            cc_e.style.marginRight = "3px";
            cc_e.style.width = "85px";
            cc_j.style.marginLeft = "3px";
            cc_j.style.marginRight = "3px";
            cc_j.style.width = "85px";
            var capt_h = ui.create.div(style2, "", "\u624B\u724C\u533A", this);
            var line6_h = ui.create.div(style2, this);
            var capt_e = ui.create.div(style2, "", "\u88C5\u5907\u533A", this);
            var line6_e = ui.create.div(style2, this);
            var capt_j = ui.create.div(style2, "", "\u5224\u5B9A\u533A", this);
            var line6_j = ui.create.div(style2, this);
            line6_j.style.marginBottom = "10px";
            capt_h.style.display = "none";
            capt_e.style.display = "none";
            capt_j.style.display = "none";
            var line10 = ui.create.div(style2, this);
            line10.style.display = "none";
            var ac_h = ui.create.node("button", "\u52A0\u5165\u724C\u5806\u9876", line10, function() {
              fakecard([cardpileaddname.value, cardpileaddsuit.value, cardpileaddnumber.value], line6_t, capt_t);
              capt_t.style.display = "block";
            });
            var ac_e = ui.create.node("button", "\u52A0\u5165\u724C\u5806\u5E95", line10, function() {
              fakecard([cardpileaddname.value, cardpileaddsuit.value, cardpileaddnumber.value], line6_b, capt_b);
              capt_b.style.display = "block";
            });
            var ac_j = ui.create.node("button", "\u52A0\u5165\u5F03\u724C\u5806", line10, function() {
              fakecard([cardpileaddname.value, cardpileaddsuit.value, cardpileaddnumber.value], line6_d, capt_d);
              capt_d.style.display = "block";
            });
            ac_h.style.marginLeft = "3px";
            ac_h.style.marginRight = "3px";
            ac_h.style.width = "85px";
            ac_e.style.marginLeft = "3px";
            ac_e.style.marginRight = "3px";
            ac_e.style.width = "85px";
            ac_j.style.marginLeft = "3px";
            ac_j.style.marginRight = "3px";
            ac_j.style.width = "85px";
            var line11 = ui.create.div(style2, this, "", "<span>\u66FF\u6362\u724C\u5806</span>");
            line11.style.display = "none";
            var replacepile = ui.create.node("input", line11);
            replacepile.type = "checkbox";
            ui.create.node("span", line11, "\u5F00\u5C40\u6478\u724C", { marginLeft: "10px" });
            var gameDraw = ui.create.node("input", line11);
            gameDraw.type = "checkbox";
            gameDraw.checked = true;
            var capt_t = ui.create.div(style2, "", "\u724C\u5806\u9876", this);
            var line6_t = ui.create.div(style2, this);
            var capt_b = ui.create.div(style2, "", "\u724C\u5806\u5E95", this);
            var line6_b = ui.create.div(style2, this);
            var capt_d = ui.create.div(style2, "", "\u5F03\u724C\u5806", this);
            var line6_d = ui.create.div(style2, this);
            line6_d.style.marginBottom = "10px";
            capt_t.style.display = "none";
            capt_b.style.display = "none";
            capt_d.style.display = "none";
            var line4 = ui.create.div(style2, this);
            line4.style.display = "none";
            line4.style.marginTop = "20px";
            var resetCharacter = function() {
              editPile.disabled = false;
              saveButton.disabled = false;
              line7.style.display = "block";
              line2.style.display = "none";
              line2_t.style.display = "none";
              line3.style.display = "none";
              line4.style.display = "none";
              line5.style.display = "none";
              line6_h.style.display = "none";
              line6_e.style.display = "none";
              line6_j.style.display = "none";
              capt1.style.display = "none";
              capt2.style.display = "none";
              capt_h.style.display = "none";
              capt_e.style.display = "none";
              capt_j.style.display = "none";
              name1.value = "random";
              name2.value = "none";
              identity.value = "fan";
              position.value = "0";
              hp.value = "";
              maxHp.value = "";
              line6_h.innerHTML = "";
              line6_e.innerHTML = "";
              line6_j.innerHTML = "";
              cardpileaddname.value = "random";
              cardpileaddsuit.value = "random";
              cardpileaddnumber.value = "random";
              linked.checked = false;
              turnedover.checked = false;
              playercontrol.checked = false;
            };
            var createCharacter = function(info) {
              var player2 = ui.create.player(null, true);
              player2._customintro = function(uiintro) {
                if (info.handcards.length) {
                  uiintro.addText("\u624B\u724C", true);
                  var hs = ui.create.div(".buttons");
                  for (var i3 = 0; i3 < info.handcards.length; i3++) {
                    hs.appendChild(fakecard(info.handcards[i3]));
                  }
                  uiintro.add(hs);
                } else {
                  return false;
                }
              };
              player2.info = info;
              var name = info.name, name3 = info.name2;
              if (name == "random") {
                name = "re_caocao";
              }
              if (name3 != "none") {
                if (name3 == "random") {
                  name3 = "liubei";
                }
                player2.init(name, name3);
                if (info.name2 == "random") {
                  player2.node.name2.innerHTML = get.verticalStr("\u81EA\u9009\u526F\u5C06");
                }
              } else {
                player2.init(name);
              }
              if (info.name == "random") {
                player2.node.name.innerHTML = get.verticalStr("\u81EA\u9009\u4E3B\u5C06");
              }
              if (info.maxHp) {
                player2.maxHp = info.maxHp;
              }
              if (info.hp) {
                player2.hp = Math.min(info.hp, player2.maxHp);
              }
              for (var i2 = 0; i2 < info.handcards.length; i2++) {
                player2.node.handcards1.appendChild(ui.create.card());
              }
              for (var i2 = 0; i2 < info.equips.length; i2++) {
                let card = fakecard(info.equips[i2]);
                player2.addVirtualEquip(get.autoViewAs(card, void 0, false), [card]);
              }
              for (var i2 = 0; i2 < info.judges.length; i2++) {
                let card = fakecard(info.judges[i2]);
                player2.addVirtualJudge(get.autoViewAs(card, void 0, false), [card]);
              }
              player2.setIdentity(info.identity);
              var pos = info.position;
              if (pos == 0) {
                pos = "\u968F\u673A\u4F4D\u7F6E";
              } else {
                pos = get.cnNumber(pos, true) + "\u53F7\u4F4D";
              }
              if (info.linked && info.turnedover) {
                pos += "<br>\u6A2A\u7F6E - \u7FFB\u9762";
              } else {
                if (info.linked) {
                  pos += " - \u6A2A\u7F6E";
                }
                if (info.turnedover) {
                  pos += " - \u7FFB\u9762";
                }
              }
              player2.setNickname(pos);
              player2.update();
              player2.style.transform = "scale(0.7)";
              player2.style.position = "relative";
              player2.style.left = 0;
              player2.style.top = 0;
              player2.style.margin = "-18px";
              player2.node.marks.remove();
              line7.appendChild(player2);
              player2.listen(function() {
                if (confirm("\u662F\u5426\u5220\u9664\u6B64\u89D2\u8272\uFF1F")) {
                  this.remove();
                }
              });
              return player2;
            };
            ui.create.div(".menubutton.large", "\u786E\u5B9A", line4, style3, function() {
              var info = {
                name: name1.value,
                name2: name2.value,
                identity: identity.value,
                position: parseInt(position.value),
                hp: parseInt(hp.value),
                maxHp: parseInt(maxHp.value),
                linked: linked.checked,
                turnedover: turnedover.checked,
                playercontrol: playercontrol.checked,
                handcards: [],
                equips: [],
                judges: []
              };
              for (var i2 = 0; i2 < line7.childElementCount; i2++) {
                if (info.identity == "zhu" && line7.childNodes[i2].info.identity == "zhu") {
                  alert("\u4E0D\u80FD\u6709\u4E24\u4E2A\u4E3B\u516C");
                  return;
                }
                if (info.position != 0 && info.position == line7.childNodes[i2].info.position) {
                  alert("\u5EA7\u4F4D\u4E0E\u73B0\u5728\u89D2\u8272\u76F8\u540C");
                  return;
                }
              }
              for (var i2 = 0; i2 < line6_h.childElementCount; i2++) {
                info.handcards.push(line6_h.childNodes[i2].info);
              }
              for (var i2 = 0; i2 < line6_e.childElementCount; i2++) {
                info.equips.push(line6_e.childNodes[i2].info);
              }
              for (var i2 = 0; i2 < line6_j.childElementCount; i2++) {
                info.judges.push(line6_j.childNodes[i2].info);
              }
              createCharacter(info);
              resetCharacter();
            });
            ui.create.div(".menubutton.large", "\u53D6\u6D88", line4, style3, resetCharacter);
            var line7 = ui.create.div(style2, this);
            line7.style.marginTop = "12px";
            var capt8 = ui.create.div(style2, "", "\u80DC\u8D1F\u6761\u4EF6", this);
            capt8.style.display = "none";
            var line8 = ui.create.div(style2, this);
            line8.style.display = "none";
            line8.style.marginTop = "10px";
            line8.style.marginBottom = "10px";
            var turnslist = [...Array.from({ length: 10 }).map((_, i2) => [(i2 + 1).toString(), get.cnNumber(i2 + 1)])];
            var results = [
              ["none", "\u65E0"],
              ["win", "\u80DC\u5229"],
              ["lose", "\u5931\u8D25"],
              ["tie", "\u5E73\u5C40"]
            ];
            var turns = ui.create.selectlist(turnslist, "1", line8);
            ui.create.node("span", "\u4E2A\u56DE\u5408\u540E", line8, style);
            var turnsresult = ui.create.selectlist(results, "none", line8);
            var washes = ui.create.selectlist(turnslist, "1", line8);
            washes.style.marginLeft = "20px";
            ui.create.node("span", "\u6B21\u6D17\u724C\u540E", line8, style);
            var washesresult = ui.create.selectlist(results, "none", line8);
            var line9 = ui.create.div(style2, this);
            line9.style.display = "none";
            line9.style.marginTop = "20px";
            var resetStatus = function(all) {
              saveButton.disabled = false;
              cardpileaddname.value = "random";
              cardpileaddsuit.value = "random";
              cardpileaddnumber.value = "random";
              line8.style.display = "none";
              capt8.style.display = "none";
              capt9.style.display = "none";
              line9.style.display = "none";
              line10.style.display = "none";
              line11.style.display = "none";
              line3.style.display = "none";
              line7.style.display = "block";
              line6_t.style.display = "none";
              line6_b.style.display = "none";
              line6_d.style.display = "none";
              capt_t.style.display = "none";
              capt_b.style.display = "none";
              capt_d.style.display = "none";
              if (all === true) {
                replacepile.checked = false;
                gameDraw.checked = true;
                turns.value = "1";
                turnsresult.value = "none";
                washes.value = "1";
                washesresult.value = "none";
                line6_t.innerHTML = "";
                line6_b.innerHTML = "";
                line6_d.innerHTML = "";
              }
            };
            ui.create.div(".menubutton.large", "\u786E\u5B9A", line9, style3, resetStatus);
            game.addSceneClear = function() {
              resetCharacter();
              resetStatus(true);
              scenename.value = "";
              sceneintro.value = "";
              line7.innerHTML = "";
              delete _status.currentScene;
            };
            game.loadScene = function(scene2) {
              resetCharacter();
              resetStatus(true);
              scenename.value = scene2.name;
              sceneintro.value = scene2.intro;
              _status.currentScene = scene2.name;
              line7.innerHTML = "";
              if (scene2.replacepile) {
                replacepile.checked = true;
              }
              if (scene2.gameDraw) {
                gameDraw.checked = true;
              } else {
                gameDraw.checked = false;
              }
              if (scene2.turns) {
                turns.value = scene2.turns[0].toString();
                turnsresult.value = scene2.turns[1];
              }
              if (scene2.washes) {
                washes.value = scene2.washes[0].toString();
                washesresult.value = scene2.washes[1];
              }
              for (var i2 = 0; i2 < scene2.cardPileTop.length; i2++) {
                fakecard(scene2.cardPileTop[i2], line6_t, capt_t);
              }
              for (var i2 = 0; i2 < scene2.cardPileBottom.length; i2++) {
                fakecard(scene2.cardPileBottom[i2], line6_b, capt_b);
              }
              for (var i2 = 0; i2 < scene2.discardPile.length; i2++) {
                fakecard(scene2.discardPile[i2], line6_d, capt_d);
              }
              for (var i2 = 0; i2 < scene2.players.length; i2++) {
                createCharacter(scene2.players[i2]);
              }
            };
          }
          if (_status.sceneToLoad) {
            var scene = _status.sceneToLoad;
            delete _status.sceneToLoad;
            game.loadScene(scene);
          }
        }
      },
      stage: {
        name: "\u521B\u5EFA\u5173\u5361",
        content: {
          submode: "normal"
        },
        nostart: true,
        fullshow: true,
        template: {
          showcase: function(init) {
            if (init) {
              var name = lib.brawl[this.link].name;
              var stage = lib.storage.stage[name];
              var style2 = {
                position: "relative",
                display: "block",
                left: 0,
                top: 0,
                marginBottom: "10px",
                padding: 0,
                width: "100%"
              };
              var style3 = { marginLeft: "4px", marginRight: "4px", position: "relative" };
              var line1 = ui.create.div(style2, this);
              var line2 = ui.create.div(style2, this);
              line2.style.lineHeight = "50px";
              line2.style.overflow = "scroll";
              lib.setScroll(line2);
              var container = this.parentNode.parentNode;
              setTimeout(function() {
                var rect1 = container.getBoundingClientRect();
                var rect2 = line2.getBoundingClientRect();
                line2.style.height = rect1.height - (rect2.top - rect1.top) + "px";
              }, 1e3);
              if (_status.extensionmade.includes(name)) {
                ui.create.node(
                  "button",
                  "\u7BA1\u7406\u6269\u5C55",
                  line1,
                  function() {
                    ui.click.configMenu();
                    ui.click.extensionTab(name);
                  },
                  { marginLeft: "6px" }
                );
              } else {
                ui.create.node(
                  "button",
                  "\u5220\u9664\u5173\u5361",
                  line1,
                  function() {
                    if (confirm("\u786E\u5B9A\u5220\u9664" + name + "\uFF1F")) {
                      game.removeStage(name);
                    }
                  },
                  { marginLeft: "6px" }
                );
              }
              ui.create.node(
                "button",
                "\u5BFC\u51FA\u6269\u5C55",
                line1,
                function() {
                  var level = stage.level;
                  stage.level = 0;
                  var str = '{name:"' + name + '",content:function(){\nif(lib.config.mode=="brawl"){\nif(!lib.storage.stage) lib.storage.stage={};\nif(!lib.storage.stage["' + name + '"]){\nlib.storage.stage["' + name + '"]=' + get.stringify(stage) + ';\n_status.extensionstage=true;}\nif(!_status.extensionmade) _status.extensionmade=[];\n_status.extensionmade.push("' + name + '");\n}}\n}';
                  stage.level = level;
                  var extension = {
                    "extension.js": 'game.import("extension",function(lib,game,ui,get,ai,_status){return ' + str + "})"
                  };
                  game.importExtension(extension, null, name);
                },
                { marginLeft: "6px" }
              );
              var noactive = true;
              var clickNode = function() {
                if (this.classList.contains("unselectable")) {
                  return;
                }
                if (!this.classList.contains("active")) {
                  var active = this.parentNode.querySelector(".menubutton.large.active");
                  if (active) {
                    active.classList.remove("active");
                  }
                  this.classList.add("active");
                }
              };
              for (var i = 0; i < stage.scenes.length; i++) {
                var node = ui.create.div(".menubutton.large", line2, stage.scenes[i].name, style3, clickNode);
                node.index = i;
                if (stage.mode == "sequal") {
                  if (i == stage.level) {
                    node.classList.add("active");
                    noactive = false;
                  } else {
                    node.classList.add("unselectable");
                  }
                } else if (stage.mode == "normal") {
                  if (i > stage.level) {
                    node.classList.add("unselectable");
                  }
                }
                if (lib.storage.lastStage == i && !node.classList.contains("unselectable")) {
                  node.classList.add("active");
                  noactive = false;
                } else if (lib.storage.lastStage == void 0 && noactive && !node.classList.contains("unselectable")) {
                  node.classList.add("active");
                  noactive = false;
                }
              }
            }
          }
        },
        showcase: function(init) {
          if (_status.sceneChanged) {
            init = true;
            this.innerHTML = "";
            delete _status.sceneChanged;
          }
          if (init) {
            this.style.transition = "all 0s";
            this.style.height = this.offsetHeight - 10 + "px";
            var style2 = {
              position: "relative",
              display: "block",
              left: 0,
              top: 0,
              marginBottom: "6px",
              padding: 0,
              width: "100%"
            };
            var style3 = { marginLeft: "4px", marginRight: "4px", position: "relative" };
            var scenename = ui.create.node("input", ui.create.div(style2, "", "\u5173\u5361\u540D\u79F0\uFF1A", this), { width: "120px" });
            scenename.type = "text";
            scenename.style.marginTop = "20px";
            var sceneintro = ui.create.node("input", ui.create.div(style2, "", "\u5173\u5361\u63CF\u8FF0\uFF1A", this), { width: "120px" });
            sceneintro.type = "text";
            sceneintro.style.marginBottom = "10px";
            var line1 = ui.create.div(style2, this);
            var line2 = ui.create.div(style2, this);
            line1.style.marginBottom = "10px";
            line2.style.lineHeight = "50px";
            line2.style.overflow = "scroll";
            lib.setScroll(line2);
            var container = this.parentNode.parentNode;
            setTimeout(function() {
              var rect1 = container.getBoundingClientRect();
              var rect2 = line2.getBoundingClientRect();
              line2.style.height = rect1.height - (rect2.top - rect1.top) + "px";
            }, 1e3);
            var scenes = [];
            for (var i in lib.storage.scene) {
              scenes.push([i, i]);
            }
            if (!scenes.length) {
              alert("\u8BF7\u521B\u5EFA\u81F3\u5C111\u4E2A\u573A\u666F");
              return;
            }
            var scenelist = ui.create.selectlist(scenes, null, line1);
            var e1 = function() {
              if (this.nextSibling) {
                this.parentNode.insertBefore(this, this.nextSibling.nextSibling);
              }
            };
            var e2 = function() {
              var that = this;
              this.movetimeout = setTimeout(function() {
                e1.call(that);
              }, 500);
            };
            var e3 = function() {
              clearTimeout(this.movetimeout);
              delete this.movetimeout;
            };
            var e4 = function(value) {
              var node = ui.create.div(".menubutton.large", value, line2, style3, function() {
                if (confirm("\u662F\u5426\u79FB\u9664" + this.innerHTML + "\uFF1F")) {
                  this.remove();
                }
              });
              if (lib.config.touchscreen) {
                node.ontouchstart = e2;
                node.ontouchend = e3;
                node.ontouchmove = e3;
              } else {
                node.oncontextmenu = e1;
                node.onmousedown = e2;
                node.onmouseup = e3;
                node.onmouseleave = e3;
              }
            };
            var addButton = ui.create.node(
              "button",
              "\u6DFB\u52A0\u573A\u666F",
              line1,
              function() {
                e4(scenelist.value);
              },
              { marginLeft: "6px", marginRight: "12px" }
            );
            var sceneconfig = ui.create.selectlist(
              [
                ["normal", "\u9ED8\u8BA4\u6A21\u5F0F"],
                ["sequal", "\u8FDE\u7EED\u95EF\u5173"],
                ["free", "\u81EA\u7531\u9009\u5173"],
                ["loopTest", "\u5FAA\u73AF\u6D4B\u8BD5"]
              ],
              null,
              line1
            );
            var saveButton = ui.create.node(
              "button",
              "\u4FDD\u5B58\u5173\u5361",
              line1,
              function() {
                if (!scenename.value) {
                  alert("\u8BF7\u586B\u5199\u5173\u5361\u540D\u79F0");
                  return;
                }
                if (line2.childElementCount < 2) {
                  alert("\u8BF7\u6DFB\u52A0\u81F3\u5C112\u4E2A\u573A\u666F");
                  return;
                }
                var stage = {
                  name: scenename.value,
                  intro: sceneintro.value,
                  scenes: [],
                  mode: sceneconfig.value,
                  level: 0
                };
                for (var i2 = 0; i2 < line2.childElementCount; i2++) {
                  stage.scenes.push(lib.storage.scene[line2.childNodes[i2].innerHTML]);
                }
                if (lib.storage.stage[scenename.value]) {
                  if (!confirm("\u5173\u5361\u540D\u4E0E\u73B0\u6709\u5173\u5361\u91CD\u590D\uFF0C\u662F\u5426\u8986\u76D6\uFF1F")) {
                    return;
                  }
                  game.removeStage(scenename.value);
                }
                lib.storage.stage[stage.name] = stage;
                game.save("stage", lib.storage.stage);
                game.addStage(stage.name, true);
              },
              { marginLeft: "6px" }
            );
            game.addStageClear = function() {
              scenelist.value = scenes[0][0];
              sceneconfig.value = "normal";
              scenename.value = "";
              sceneintro.value = "";
              line2.innerHTML = "";
            };
          }
        }
      }
    }
  };
};
export {
  brawl_default as default,
  type
};
