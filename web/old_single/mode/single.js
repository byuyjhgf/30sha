import { lib, game, ui, get, ai, _status } from "noname";
const type = "mode";
var single_default = () => {
  return {
    name: "single",
    changbanCharacter: ["key_rei", "key_yoshino", "key_noda", "key_nagisa", "re_caocao", "re_caozhang", "re_diaochan", "re_ganning", "re_gongsunzan", "re_guojia", "re_huangyueying", "re_lidian", "re_lvbu", "re_simayi", "sunquan", "re_xiahoudun", "re_xushu", "yuanshu", "xf_yiji", "re_zhangfei", "re_zhangliao", "re_xuzhu", "re_zhaoyun", "re_zhouyu", "re_zhugeliang", "ol_xiahouyuan", "re_huangzhong", "re_weiyan", "dianwei", "te_yanwen", "re_pangde", "re_zhurong", "re_sunjian", "jiaxu", "dengai", "re_jiangwei", "re_sunben", "wangji", "wangping", "guanqiujian", "chendao", "ol_yujin", "re_caozhi", "xin_masu", "re_lingtong", "xusheng", "re_gaoshun", "xunyou", "guanzhang", "madai", "handang", "caochong", "re_guohuai", "guanping", "liufeng", "re_zhuran", "xin_liru", "hanhaoshihuan", "guyong", "zhuhuan", "caoxiu", "liuchen", "re_zhangyi", "re_quancong", "sunxiu", "sundeng", "guohuanghou", "re_jikang", "xuezong", "qinmi", "lvdai", "re_zhangliang", "lingcao", "sunru", "zhuling", "sp_caoren", "fanchou", "fuwan", "sp_ganning", "guanyinping", "guosi", "heqi", "sp_jiangwei", "litong", "re_panfeng", "sp_pangde", "xf_sufei", "xf_tangzi", "xiahouba", "xujing", "yuejin", "sp_zhangfei", "zhangji", "zhangy\xEC", "dongcheng"],
    singlePile: [
      ["spade", 5, "sha"],
      ["spade", 7, "sha"],
      ["spade", 8, "sha"],
      ["spade", 10, "sha"],
      ["heart", 10, "sha"],
      ["heart", 11, "sha"],
      ["club", 4, "sha"],
      ["club", 5, "sha"],
      ["club", 6, "sha"],
      ["club", 8, "sha"],
      ["club", 9, "sha"],
      ["club", 10, "sha"],
      ["club", 11, "sha"],
      ["diamond", 6, "sha"],
      ["diamond", 9, "sha"],
      ["diamond", 11, "sha"],
      ["heart", 2, "shan"],
      ["heart", 5, "shan"],
      ["diamond", 2, "shan"],
      ["diamond", 3, "shan"],
      ["diamond", 7, "shan"],
      ["diamond", 8, "shan"],
      ["diamond", 10, "shan"],
      ["diamond", 11, "shan"],
      ["heart", 3, "tao"],
      ["heart", 4, "tao"],
      ["heart", 9, "tao"],
      ["diamond", 12, "tao"],
      ["club", 12, "bingliang"],
      ["spade", 3, "guohe"],
      ["diamond", 12, "guohe"],
      ["club", 3, "guohe"],
      ["club", 1, "juedou"],
      ["spade", 1, "juedou"],
      ["heart", 6, "lebu"],
      ["spade", 1, "nanman"],
      ["club", 7, "shuiyanqijunx"],
      ["spade", 4, "shunshou"],
      ["spade", 11, "shunshou"],
      ["diamond", 4, "shunshou"],
      ["heart", 1, "wanjian"],
      ["heart", 5, "wuxie"],
      ["club", 5, "wuxie"],
      ["heart", 7, "wuzhong"],
      ["heart", 8, "wuzhong"],
      ["diamond", 5, "guanshi"],
      ["spade", 9, "hanbing"],
      ["spade", 6, "qinggang"],
      ["spade", 12, "zhangba"],
      ["diamond", 1, "zhuge"],
      ["spade", 2, "bagua"],
      ["club", 2, "renwang"]
    ],
    singlePile_wuxianhuoli: [
      ["heart", 1, "wanjian"],
      ["heart", 2, "shan"],
      ["heart", 2, "huogong"],
      ["heart", 3, "tao"],
      ["heart", 3, "huogong"],
      ["heart", 4, "tao"],
      ["heart", 4, "sha", "fire"],
      ["heart", 6, "tao"],
      ["heart", 7, "sha", "fire"],
      ["heart", 7, "wuzhong"],
      ["heart", 8, "wuzhong"],
      ["heart", 9, "wuzhong"],
      ["heart", 10, "sha"],
      ["heart", 10, "sha"],
      ["heart", 10, "sha", "fire"],
      ["heart", 12, "guohe"],
      ["heart", 12, "shandian"],
      ["heart", 13, "shan"],
      ["diamond", 1, "juedou"],
      ["diamond", 1, "zhuge"],
      ["diamond", 1, "zhuque"],
      ["diamond", 3, "shunshou"],
      ["diamond", 4, "shunshou"],
      ["diamond", 5, "guanshi"],
      ["diamond", 6, "sha"],
      ["diamond", 6, "shan"],
      ["diamond", 7, "sha"],
      ["diamond", 7, "shan"],
      ["diamond", 8, "sha"],
      ["diamond", 8, "shan"],
      ["diamond", 9, "sha"],
      ["diamond", 9, "shan"],
      ["diamond", 9, "jiu"],
      ["diamond", 10, "shan"],
      ["diamond", 11, "shan"],
      ["diamond", 12, "tao"],
      ["diamond", 12, "wuxie"],
      ["diamond", 12, "huogong"],
      ["club", 1, "juedou"],
      ["club", 1, "baiyin"],
      ["club", 2, "sha"],
      ["club", 2, "bagua"],
      ["club", 2, "renwang"],
      ["club", 3, "sha"],
      ["club", 3, "guohe"],
      ["club", 4, "sha"],
      ["club", 5, "sha"],
      ["club", 5, "sha", "thunder"],
      ["club", 6, "sha"],
      ["club", 6, "sha", "thunder"],
      ["club", 7, "sha"],
      ["club", 7, "sha", "thunder"],
      ["club", 7, "nanman"],
      ["club", 8, "sha"],
      ["club", 9, "sha"],
      ["club", 9, "jiu"],
      ["club", 12, "wuxie"],
      ["club", 13, "wuxie"],
      ["spade", 1, "juedou"],
      ["spade", 1, "guding"],
      ["spade", 2, "cixiong"],
      ["spade", 2, "hanbing"],
      ["spade", 2, "tengjia"],
      ["spade", 3, "shunshou"],
      ["spade", 4, "sha", "thunder"],
      ["spade", 4, "guohe"],
      ["spade", 4, "shunshou"],
      ["spade", 5, "sha", "thunder"],
      ["spade", 5, "qinglong"],
      ["spade", 6, "sha", "thunder"],
      ["spade", 6, "qinggang"],
      ["spade", 7, "sha"],
      ["spade", 7, "sha", "thunder"],
      ["spade", 8, "sha"],
      ["spade", 8, "sha"],
      ["spade", 8, "sha", "thunder"],
      ["spade", 9, "sha"],
      ["spade", 9, "jiu"],
      ["spade", 10, "sha"],
      ["spade", 10, "bingliang"],
      ["spade", 11, "wuxie"],
      ["spade", 12, "guohe"],
      ["spade", 12, "zhangba"],
      ["spade", 13, "nanman"]
    ],
    characterSingle: Object.assign(
      new Proxy(
        {},
        {
          set(target2, prop, newValue) {
            return Reflect.set(target2, prop, get.convertedCharacter(newValue));
          }
        }
      ),
      {
        caocao: {
          sex: "male",
          group: "wei",
          hp: 4,
          skills: ["jianxiong"],
          isZhugong: true
        },
        simayi: {
          sex: "male",
          group: "wei",
          hp: 3,
          skills: ["fankui", "guicai"],
          names: "\u53F8\u9A6C|\u61FF"
        },
        xiahoudun: {
          sex: "male",
          group: "wei",
          hp: 4,
          skills: ["ganglie"],
          names: "\u590F\u4FAF|\u60C7"
        },
        zhangliao: {
          sex: "male",
          group: "wei",
          hp: 4,
          skills: ["retuxi"]
        },
        xuzhu: {
          sex: "male",
          group: "wei",
          hp: 4,
          skills: ["luoyi", "xiechan"]
        },
        guojia: {
          sex: "male",
          group: "wei",
          hp: 3,
          skills: ["tiandu", "yiji"]
        },
        zhenji: {
          sex: "female",
          group: "wei",
          hp: 3,
          skills: ["luoshen", "sgqingguo"]
        },
        liubei: {
          sex: "male",
          group: "shu",
          hp: 4,
          skills: ["sgrenwang"],
          isZhugong: true
        },
        guanyu: {
          sex: "male",
          group: "shu",
          hp: 4,
          skills: ["wusheng", "huwei"]
        },
        zhangfei: {
          sex: "male",
          group: "shu",
          hp: 4,
          skills: ["paoxiao"]
        },
        zhugeliang: {
          sex: "male",
          group: "shu",
          hp: 3,
          skills: ["guanxing", "kongcheng"],
          names: "\u8BF8\u845B|\u4EAE"
        },
        zhaoyun: {
          sex: "male",
          group: "shu",
          hp: 4,
          skills: ["longdan"]
        },
        machao: {
          sex: "male",
          group: "shu",
          hp: 4,
          skills: ["xiaoxi", "tieji"]
        },
        huangyueying: {
          sex: "female",
          group: "shu",
          hp: 3,
          skills: ["jizhi", "cangji"]
        },
        sunquan: {
          sex: "male",
          group: "wu",
          hp: 4,
          skills: ["sgzhiheng"],
          isZhugong: true
        },
        ganning: {
          sex: "male",
          group: "wu",
          hp: 4,
          skills: ["qixi"]
        },
        lvmeng: {
          sex: "male",
          group: "wu",
          hp: 4,
          skills: ["shenju", "botu"]
        },
        huanggai: {
          sex: "male",
          group: "wu",
          hp: 4,
          skills: ["kurou"]
        },
        zhouyu: {
          sex: "male",
          group: "wu",
          hp: 3,
          skills: ["yingzi", "fanjian"]
        },
        daqiao: {
          sex: "female",
          group: "wu",
          hp: 3,
          skills: ["guose", "wanrong"]
        },
        luxun: {
          sex: "male",
          group: "wu",
          hp: 3,
          skills: ["qianxun", "lianying"],
          clans: ["\u5434\u90E1\u9646\u6C0F"]
        },
        sunshangxiang: {
          sex: "female",
          group: "wu",
          hp: 3,
          skills: ["sgxiaoji", "yinli"]
        },
        huatuo: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["jijiu", "puji"]
        },
        lvbu: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["wushuang"]
        },
        diaochan: {
          sex: "female",
          group: "qun",
          hp: 3,
          skills: ["pianyi", "biyue"],
          names: "null|null"
        },
        xiahouyuan: {
          sex: "male",
          group: "wei",
          hp: 4,
          skills: ["shensu", "suzi"],
          names: "\u590F\u4FAF|\u6E0A"
        },
        old_caoren: {
          sex: "male",
          group: "wei",
          hp: 4,
          skills: ["jushou"]
        },
        huangzhong: {
          sex: "male",
          group: "shu",
          hp: 4,
          skills: ["sgliegong"]
        },
        weiyan: {
          sex: "male",
          group: "shu",
          hp: 4,
          skills: ["sgkuanggu"]
        },
        xiaoqiao: {
          sex: "female",
          group: "wu",
          hp: 3,
          skills: ["tianxiang", "hongyan"]
        },
        old_zhoutai: {
          sex: "male",
          group: "wu",
          hp: 4,
          skills: ["gzbuqu"]
        },
        zhangjiao: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["leiji", "guidao"],
          isZhugong: true
        },
        dianwei: {
          sex: "male",
          group: "wei",
          hp: 4,
          skills: ["qiangxi"]
        },
        yanwen: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["shuangxiong"]
        },
        pangde: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["xiaoxi", "mengjin"]
        },
        menghuo: {
          sex: "male",
          group: "shu",
          hp: 4,
          skills: ["manyi", "zaiqi"]
        },
        zhurong: {
          sex: "female",
          group: "shu",
          hp: 4,
          skills: ["manyi", "lieren"],
          names: "null|null"
        },
        xuhuang: {
          sex: "male",
          group: "wei",
          hp: 4,
          skills: ["sgduanliang"]
        },
        sunjian: {
          sex: "male",
          group: "wu",
          hp: 4,
          skills: ["gzyinghun"]
        },
        jiangwei: {
          sex: "male",
          group: "shu",
          hp: 4,
          skills: ["tiaoxin"]
        },
        hejin: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["mouzhu", "yanhuo"]
        },
        hansui: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["xiaoxi", "niluan"]
        },
        niujin: {
          sex: "male",
          group: "wei",
          hp: 4,
          skills: ["cuorui", "liewei"]
        },
        jin_zhangchunhua: {
          sex: "female",
          group: "jin",
          hp: 3,
          skills: ["huishi", "qingleng"]
        },
        jin_simayi: {
          sex: "male",
          group: "jin",
          hp: 3,
          skills: ["smyyingshi", "xiongzhi", "quanbian"],
          names: "\u53F8\u9A6C|\u5E08"
        },
        jin_wangyuanji: {
          sex: "female",
          group: "jin",
          hp: 3,
          skills: ["yanxi"]
        },
        jin_simazhao: {
          sex: "male",
          group: "jin",
          hp: 3,
          skills: ["choufa", "zhaoran"],
          names: "\u53F8\u9A6C|\u662D"
        },
        jin_xiahouhui: {
          sex: "female",
          group: "jin",
          hp: 3,
          skills: ["jyishi", "shiduo"],
          names: "\u590F\u4FAF|\u5FBD"
        },
        jin_simashi: {
          sex: "male",
          group: "jin",
          hp: 3,
          maxHp: 4,
          skills: ["yimie", "tairan"],
          names: "\u53F8\u9A6C|\u5E08"
        },
        zhanghuyuechen: {
          sex: "male",
          group: "jin",
          hp: 4,
          skills: ["xijue"],
          names: "\u5F20|\u864E-\u4E50|\u7D9D"
        },
        duyu: {
          sex: "male",
          group: "jin",
          hp: 4,
          skills: ["sanchen", "zhaotao"]
        }
      }
    ),
    startBefore() {
    },
    onreinit() {
      _status.mode = _status.connectMode ? lib.configOL.single_mode : get.config("single_mode");
      if (_status.mode != "normal") {
        return;
      }
      for (var i in lib.characterSingle) {
        lib.character[i] = lib.characterSingle[i];
      }
      for (var j in lib.singleTranslate) {
        lib.translate[j] = lib.singleTranslate[j];
      }
    },
    start() {
      "step 0";
      _status.mode = _status.connectMode ? lib.configOL.single_mode : get.config("single_mode");
      var playback = localStorage.getItem(lib.configprefix + "playback");
      if (playback) {
        ui.create.me();
        ui.arena.style.display = "none";
        ui.system.style.display = "none";
        _status.playback = playback;
        localStorage.removeItem(lib.configprefix + "playback");
        var store = lib.db.transaction(["video"], "readwrite").objectStore("video");
        store.get(parseInt(playback)).onsuccess = function(e) {
          if (e.target.result) {
            game.playVideoContent(e.target.result.video);
          } else {
            alert("\u64AD\u653E\u5931\u8D25\uFF1A\u627E\u4E0D\u5230\u5F55\u50CF");
            game.reload();
          }
        };
        event.finish();
      } else if (!_status.connectMode) {
        game.prepareArena(2);
      }
      "step 1";
      if (_status.connectMode) {
        game.waitForPlayer(function() {
          lib.configOL.number = 2;
        });
      }
      "step 2";
      if (_status.mode == "normal") {
        lib.card.list = lib.singlePile.slice(0);
        game.fixedPile = true;
        var initNormalSingleCharacters = function(singleTranslate, characterSingle, jin) {
          _status.mode = "normal";
          for (var j in singleTranslate) {
            lib.translate[j] = singleTranslate[j];
          }
          _status.characterlist = [];
          for (var i2 in characterSingle) {
            if (!jin && characterSingle[i2].group === "jin") {
              continue;
            }
            lib.character[i2] = characterSingle[i2];
            _status.characterlist.push(i2);
          }
        };
        if (_status.connectMode) {
          game.broadcastAll(
            initNormalSingleCharacters,
            lib.singleTranslate,
            lib.characterSingle,
            lib.configOL.enable_jin
          );
        } else {
          initNormalSingleCharacters(
            lib.singleTranslate,
            lib.characterSingle,
            get.config("enable_jin")
          );
        }
      } else if (_status.mode == "changban") {
        _status.characterlist = [];
        for (var i = 0; i < lib.changbanCharacter.length; i++) {
          var name = lib.changbanCharacter[i];
          if (lib.character[name] && !lib.filter.characterDisabled(name)) {
            _status.characterlist.push(name);
          }
        }
        game.broadcastAll(function() {
          _status.mode = "changban";
          lib.translate.bingliang_info = "\u76EE\u6807\u89D2\u8272\u5224\u5B9A\u9636\u6BB5\u8FDB\u884C\u5224\u5B9A\uFF1A\u82E5\u5224\u5B9A\u7ED3\u679C\u4E0D\u4E3A\u6885\u82B1\uFF0C\u5219\u8DF3\u8FC7\u8BE5\u89D2\u8272\u7684\u6478\u724C\u9636\u6BB5\u3002";
          lib.translate.zhuge_info = "\u9501\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u4F7F\u7528\u6740\u7684\u6B21\u6570\u4E0A\u9650+3";
        });
        for (var i = 0; i < lib.card.list.length; i++) {
          var card = lib.card.list[i];
          if (card[2] == "muniu" || card[2] == "shandian" || card[2] == "tengjia" && card[0] == "club" || card[2] == "wuxie" && card[0] == "diamond" && card[1] == 12) {
            lib.card.list.splice(i--, 1);
          }
        }
      } else if (_status.mode == "wuxianhuoli") {
        var list = [];
        lib.card.list = lib.singlePile_wuxianhuoli.slice(0);
        game.fixedPile = true;
        if (_status.connectMode) {
          list = get.charactersOL();
        } else {
          var list = [];
          for (var i in lib.character) {
            if (!lib.filter.characterDisabled2(i) && !lib.filter.characterDisabled(i)) {
              list.push(i);
            }
          }
        }
        game.countPlayer2(function(current) {
          list.remove(current.name);
          list.remove(current.name1);
          list.remove(current.name2);
        });
        _status.characterlist = list;
        game.broadcast((list2) => _status.characterlist = list2, list);
      }
      if (_status.connectMode) {
        lib.configOL.number = 2;
        game.randomMapOL();
      } else {
        for (var i = 0; i < game.players.length; i++) {
          game.players[i].getId();
        }
        if (_status.brawl && _status.brawl.chooseCharacterBefore) {
          _status.brawl.chooseCharacterBefore();
        }
        game.chooseCharacter();
      }
      "step 3";
      if (ui.coin) {
        _status.coinCoeff = get.coinCoeff([game.me.name]);
      }
      game.syncState();
      event.trigger("gameStart");
      var players = get.players(lib.sort.position);
      var info = [];
      for (var i = 0; i < players.length; i++) {
        info.push({
          name: players[i].name1,
          name2: players[i].name2,
          identity: players[i].identity,
          nickname: players[i].node.nameol.innerHTML
        });
      }
      _status.videoInited = true;
      game.addVideo("init", null, info);
      game.gameDraw(game.zhu, function(player2) {
        if (_status.mode == "dianjiang") {
          return 4;
        }
        if (_status.mode == "wuxianhuoli") {
          return 4;
        }
        if (_status.mode == "normal") {
          if (player2.hasSkill("cuorui")) {
            player2.logSkill("cuorui");
            return 2 + _status.characterChoice[player2.identity].length;
          }
          return player2 == game.zhu ? 3 : 4;
        }
        if (_status.mode == "changban") {
          return player2 == game.fan ? 5 : 4;
        }
        return player2.maxHp;
      });
      if (_status.connectMode && lib.configOL.change_card) {
        game.replaceHandcards(game.players.slice(0));
      }
      "step 4";
      game.phaseLoop(game.zhu);
      game.countPlayer((current) => current.showGiveup(), true);
    },
    game: {
      canReplaceViewpoint: () => true,
      addRecord(bool) {
        if (typeof bool == "boolean") {
          var mode = _status.mode;
          var data = lib.config.gameRecord.single.data;
          if (!get.is.object(data[mode])) {
            data[mode] = {};
          }
          var data2 = data[mode];
          var identity = game.me.identity;
          if (!data2[identity]) {
            data2[identity] = [0, 0];
          }
          if (bool) {
            data2[identity][0]++;
          } else {
            data2[identity][1]++;
          }
          var list = ["zhu", "fan"];
          var str = "";
          for (var j in data) {
            str += get.translation(j + 2) + "\uFF1A<br>";
            for (var i = 0; i < list.length; i++) {
              if (data[j][list[i]]) {
                str += lib.translate[list[i] + "2"] + "\uFF1A" + data[j][list[i]][0] + "\u80DC " + data[j][list[i]][1] + "\u8D1F<br>";
              }
            }
          }
          lib.config.gameRecord.single.str = str;
          game.saveConfig("gameRecord", lib.config.gameRecord);
        }
      },
      getState() {
        var state = {};
        for (var i in lib.playerOL) {
          var player2 = lib.playerOL[i];
          state[i] = { identity: player2.identity };
        }
        return state;
      },
      updateState(state) {
        for (var i in state) {
          var player2 = lib.playerOL[i];
          if (player2) {
            player2.identity = state[i].identity;
          }
        }
      },
      getRoomInfo(uiintro) {
        if (lib.configOL.single_mode == "normal") {
          uiintro.add('<div class="text chat">\u664B\u52BF\u529B\u6B66\u5C06\uFF1A' + (lib.configOL.enable_jin ? "\u5F00\u542F" : "\u5173\u95ED"));
        }
        if (lib.configOL.bannedcards.length) {
          uiintro.add('<div class="text chat">\u7981\u7528\u5361\u724C\uFF1A' + get.translation(lib.configOL.bannedcards));
        }
        uiintro.style.paddingBottom = "8px";
      },
      getVideoName() {
        var str = get.translation(game.me.name);
        if (game.me.name2) {
          str += "/" + get.translation(game.me.name2);
        }
        var name = [str, get.translation(_status.mode + 2) + " - " + lib.translate[game.me.identity + "2"]];
        return name;
      },
      showIdentity() {
      },
      checkResult() {
        game.over((game.me._trueMe || game.me).isAlive());
      },
      checkOnlineResult(player2) {
        return player2.isAlive();
      },
      chooseCharacterDianjiang() {
        var next = game.createEvent("chooseCharacter");
        next.showConfig = true;
        next.setContent(function() {
          "step 0";
          ui.arena.classList.add("choose-character");
          lib.init.onfree();
          "step 1";
          game.me.chooseControl("\u5148\u624B", "\u540E\u624B").prompt = "\u8BF7\u9009\u62E9\u81EA\u5DF1\u7684\u884C\u52A8\u987A\u5E8F";
          "step 2";
          var map = result.control == "\u5148\u624B" ? ["zhu", "fan"] : ["fan", "zhu"];
          game.me.identity = map[0];
          game.me.next.identity = map[1];
          game.me.showIdentity();
          game.me.next.showIdentity();
          "step 3";
          event.flipassign = true;
          event.videoId = lib.status.videoId++;
          var list = [];
          for (var i in lib.character) {
            if (lib.filter.characterDisabled2(i, "ignoreForibidden")) {
              continue;
            }
            list.push(i);
          }
          _status.characterlist = list;
          var filter = function(name) {
            return !_status.characterlist.includes(name);
          };
          var dialog = ui.create.characterDialog("heightset", filter).open();
          dialog.videoId = event.videoId;
          game.me.chooseButton(true).set("ai", function(button) {
            return Math.random();
          }).set(
            "selectButton",
            (function(choice) {
              if (choice == "singble") {
                return [1, 2];
              }
              if (choice == "double") {
                return 2;
              }
              return 1;
            })(get.config("double_character"))
          ).set("dialog", event.videoId);
          "step 4";
          game.addRecentCharacter(result.links[0]);
          _status.characterlist.removeArray(result.links);
          if (result.links.length == 2) {
            game.me.init(result.links[0], result.links[1]);
            game.addRecentCharacter(result.links[1]);
          } else {
            game.me.init(result.links[0]);
          }
          game.me.chooseButton(true).set("ai", function(button) {
            return Math.random();
          }).set(
            "selectButton",
            (function(choice) {
              if (choice == "singble") {
                return [1, 2];
              }
              if (choice == "double") {
                return 2;
              }
              return 1;
            })(get.config("double_character"))
          ).set("dialog", event.videoId);
          "step 5";
          game.broadcastAll("closeDialog", event.videoId);
          game.addRecentCharacter(result.links[0]);
          _status.characterlist.removeArray(result.links);
          if (result.links.length == 2) {
            game.me.next.init(result.links[0], result.links[1]);
            game.addRecentCharacter(result.links[1]);
          } else {
            game.me.next.init(result.links[0]);
          }
          setTimeout(function() {
            ui.arena.classList.remove("choose-character");
          }, 500);
          if (get.config("single_control")) {
            game.checkResult = () => game.over(true);
            game.addGlobalSkill("autoswap");
            game.me.next._trueMe = game.me;
          }
        });
      },
      chooseCharacterWuxianhuoli() {
        const next = game.createEvent("chooseCharacter");
        next.showConfig = true;
        next.setContent(function() {
          "step 0";
          ui.arena.classList.add("choose-character");
          lib.init.onfree();
          var num = [0, 1].randomGet();
          game.players[num].identity = "zhu";
          game.players[1 - num].identity = "fan";
          game.broadcastAll(
            function(p, t) {
              p.enemy = t;
              t.enemy = p;
            },
            game.players[0],
            game.players[1]
          );
          for (var i = 0; i < game.players.length; i++) {
            game.players[i].showIdentity();
          }
          game.globalBuff = ["wuxianhuoli_weisuoyuwei"];
          const randomBuff = ["liuanhuaming", "duoduoyishan", "xushidaifa", "mianmianjudao"].randomGet();
          game.globalBuff.add(`wuxianhuoli_${randomBuff}`);
          "step 1";
          if (!_status.connectMode) {
            game.ensureSingleCharacterList();
          }
          _status.characterChoice = {
            zhu: _status.characterlist.randomRemove(6),
            fan: _status.characterlist.randomRemove(6)
          };
          const createCharacterDialog = function() {
            if (get.config("free_choose")) {
              event.dialogxx = ui.create.characterDialog("heightset");
            } else {
              event.dialogxx = ui.create.characterDialog("heightset");
            }
          };
          if (lib.onfree) {
            lib.onfree.push(createCharacterDialog);
          } else {
            createCharacterDialog();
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
              }
            });
            if (lib.onfree) {
              ui.cheat2.classList.add("disabled");
            }
          };
          if (!ui.cheat2 && get.config("free_choose")) {
            ui.create.cheat2();
          }
          const dialog = ["\u8BF7\u9009\u62E9\u51FA\u573A\u6B66\u5C06", '<div class="text center">\u672C\u5C40\u6E38\u620FBuff</div>'];
          game.globalBuff.forEach((buff, ind) => {
            dialog.add(`<div class="text">\u300C${ind === 0 ? "\u56FA\u5B9A" : "\u968F\u673A"}\u300D ${get.translation(buff)}\uFF1A${get.skillInfoTranslation(buff, null, false)}</div>`);
          });
          dialog.add([_status.characterChoice[game.me.identity], "character"]);
          game.me.chooseButton(true, dialog);
          "step 2";
          if (ui.cheat2) {
            ui.cheat2.close();
            delete ui.cheat2;
          }
          game.me.init(result.links[0]);
          game.addRecentCharacter(result.links[0]);
          _status.characterChoice[game.me.identity].removeArray(result.links);
          var list = _status.characterChoice[game.me.enemy.identity].randomRemove(1);
          game.me.enemy.init(list[0]);
          [game.me, game.me.enemy].forEach((current) => {
            if (current.storage.nohp || lib.character[current.name1].hasHiddenSkill && !current.noclick) {
              current.storage.rawHp = 1;
              current.storage.rawMaxHp = 1;
            }
            current.hp = 10;
            current.maxHp = 10;
            current.hujia = 0;
            current.update();
          });
          game.globalBuff.forEach((buff) => {
            game.addGlobalSkill(buff);
          });
          game.addGlobalSkill("wuxianhuoli_task");
          _status.wuxianhuoliProgress = 0;
          _status.wuxianhuoliLevel = 0;
          const func = () => {
            ui.wuxianhuoliProgress = get.is.phoneLayout() ? ui.create.div(".touchinfo.left", ui.window) : ui.create.div(ui.gameinfo);
            ui.wuxianhuoliProgress.innerHTML = "\u4EFB\u52A1\u8FDB\u5EA6(0/3)";
            const showTasks = () => {
              if (ui.wuxianhuoliInfo) {
                return;
              }
              ui.wuxianhuoliInfo = ui.create.system("\u65E0\u9650\u706B\u529B", null, true);
              ui.wuxianhuoliInfo.currentProgress = 0;
              ui.wuxianhuoliInfo.currentLevel = 0;
              lib.setPopped(
                ui.wuxianhuoliInfo,
                () => {
                  var uiintro = ui.create.dialog("hidden");
                  uiintro.add(`<div class="text center" style="font-size:18px"><b>\u4EFB\u52A1\u5217\u8868</b></div>`);
                  if (typeof _status.wuxianhuoliLevel !== "number") {
                    uiintro.add(`<div class="text center" style="font-size:12px">\u672A\u83B7\u53D6\u5F53\u524D\u8FDB\u5EA6\uFF0C\u8BF7\u4E8E\u4E00\u540D\u89D2\u8272\u53D7\u4F24\u540E\u518D\u67E5\u770B</div>`);
                  } else if (_status.wuxianhuoliLevel < 2) {
                    uiintro.add(`<div class="text center">\u5168\u573A\u89D2\u8272\u9020\u6210${_status.wuxianhuoliLevel === 0 ? 3 : 5}\u70B9\u4F24\u5BB3(\u5F53\u524D${_status.wuxianhuoliProgress}\u70B9)</div>										<div class="text center">\u5956\u52B1\uFF1A\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD\uFF0C\u6478\u4E24\u5F20\u724C</div>`);
                  } else {
                    uiintro.add(`<div class="text center">\u6240\u6709\u4EFB\u52A1\u5DF2\u5B8C\u6210\uFF0C\u65E0\u540E\u7EED\u4EFB\u52A1</div>`);
                  }
                  uiintro.add(`<div class="text center" style="font-size:18px"><b>\u5168\u5C40Buff</b></div>`);
                  uiintro.add(
                    `<div class="text">${game.globalBuff.map((buff, ind) => {
                      return get.translation(buff) + "\uFF1A" + get.skillInfoTranslation(buff, null, false);
                    }).join("<br>")}</div>`
                  );
                  var ul = uiintro.querySelector("ul");
                  if (ul) {
                    ul.style.width = "180px";
                  }
                  uiintro.add(ui.create.div(".placeholder"));
                  return uiintro;
                },
                250
              );
            };
            showTasks();
            var dialog2 = ui.create.dialog("hidden", "forcebutton");
            dialog2.add(`\u4EFB\u52A1\u4E00`);
            dialog2.addText(`\u4EFB\u52A1\uFF1A\u5168\u573A\u89D2\u8272\u5171\u8BA1\u9020\u62103\u70B9\u4F24\u5BB3<br>\u5956\u52B1\uFF1A\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD\uFF0C\u6478\u4E24\u5F20\u724C`);
            dialog2.add(`\u4EFB\u52A1\u4E8C<div class="text center" style="font-size:10px">(\u5B8C\u6210\u4EFB\u52A1\u4E00\u540E\u89E3\u9501)</div>							<div class="text center">\u4EFB\u52A1\uFF1A\u5168\u573A\u89D2\u8272\u5171\u8BA1\u9020\u62105\u70B9\u4F24\u5BB3<br>\u5956\u52B1\uFF1A\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD\uFF0C\u6478\u4E24\u5F20\u724C</div>`);
            dialog2.open();
            setTimeout(() => {
              dialog2.close();
            }, 3e3);
          };
          game.broadcastAll(func);
          game.delay(0, 3e3);
          "step 3";
          _status.characterlist.addArray(Object.values(_status.characterChoice).flat());
          setTimeout(function() {
            ui.arena.classList.remove("choose-character");
          }, 500);
        });
      },
      ensureSingleCharacterList() {
        if (Array.isArray(_status.characterlist)) {
          return _status.characterlist;
        }
        var list = [];
        var jin = get.config("enable_jin");
        if (_status.mode == "changban" && Array.isArray(lib.changbanCharacter)) {
          for (var i = 0; i < lib.changbanCharacter.length; i++) {
            var changbanName = lib.changbanCharacter[i];
            if (lib.character[changbanName] && !lib.filter.characterDisabled(changbanName)) {
              list.push(changbanName);
            }
          }
        } else if (lib.characterSingle) {
          for (var singleName in lib.characterSingle) {
            if (!jin && lib.characterSingle[singleName].group === "jin") {
              continue;
            }
            lib.character[singleName] = lib.characterSingle[singleName];
            list.push(singleName);
          }
        }
        if (!list.length) {
          for (var name in lib.character) {
            var disabled = false;
            try {
              disabled = lib.filter.characterDisabled(name) || lib.filter.characterDisabled2(name);
            } catch (e) {
              disabled = false;
            }
            if (!disabled) {
              list.push(name);
            }
          }
        }
        _status.characterlist = list;
        try {
          console.warn("[single] rebuilt missing characterlist", _status.mode, list.length);
        } catch (e) {}
        return list;
      },
      chooseCharacter() {
        if (_status.mode == "dianjiang") {
          game.chooseCharacterDianjiang();
          return;
        }
        if (_status.mode == "wuxianhuoli") {
          game.chooseCharacterWuxianhuoli();
          return;
        }
        var next = game.createEvent("chooseCharacter");
        next.showConfig = true;
        next.setContent(function() {
          "step 0";
          ui.arena.classList.add("choose-character");
          var num = [0, 1].randomGet();
          game.players[num].identity = "zhu";
          game.players[1 - num].identity = "fan";
          game.broadcastAll(
            function(p, t) {
              p.enemy = t;
              t.enemy = p;
            },
            game.players[0],
            game.players[1]
          );
          for (var i = 0; i < game.players.length; i++) {
            game.players[i].showIdentity();
          }
          "step 1";
          if (!_status.connectMode) {
            game.ensureSingleCharacterList();
          }
          _status.characterChoice = {
            zhu: _status.characterlist.randomRemove(3),
            fan: _status.characterlist.randomRemove(3),
            all: _status.characterlist.randomRemove(6)
          };
          event.videoIdx = lib.status.videoId++;
          game.broadcastAll(
            function(id, list2) {
              var dialog = ui.create.dialog("\u9009\u62E9\u6B66\u5C06", [list2.all, "character"], "\u8D77\u59CB\u6B66\u5C06", [list2[game.me.identity], "character"]);
              dialog.videoId = id;
            },
            event.videoIdx,
            _status.characterChoice
          );
          "step 2";
          var next2 = game.fan.chooseButton(true, 1);
          next2.filterButton = function(button) {
            return _status.event.canChoose.includes(button.link);
          };
          next2.set("onfree", true);
          next2.dialog = event.videoIdx;
          next2.canChoose = _status.characterChoice.all;
          next2.ai = function() {
            return Math.random();
          };
          "step 3";
          _status.characterChoice.fan.addArray(result.links);
          _status.characterChoice.all.removeArray(result.links);
          game.broadcastAll(
            function(link, choosing, first, id) {
              var dialog = get.idDialog(id);
              if (dialog) {
                if (choosing == game.me) {
                  choosing = "\u4F60";
                } else {
                  choosing = "\u5BF9\u624B";
                }
                dialog.content.firstChild.innerHTML = choosing + "\u9009\u62E9\u4E86" + get.translation(link);
                for (var i2 = 0; i2 < dialog.buttons.length; i2++) {
                  if (link.includes(dialog.buttons[i2].link)) {
                    if (first) {
                      dialog.buttons[i2].classList.add("selectedx");
                    } else {
                      dialog.buttons[i2].classList.add("glow");
                    }
                  }
                }
              }
            },
            result.links,
            game.fan,
            true,
            event.videoIdx
          );
          var next2 = game.zhu.chooseButton(true, 2);
          next2.filterButton = function(button) {
            return _status.event.canChoose.includes(button.link);
          };
          next2.dialog = event.videoIdx;
          next2.canChoose = _status.characterChoice.all;
          next2.ai = function() {
            return Math.random();
          };
          "step 4";
          _status.characterChoice.zhu.addArray(result.links);
          _status.characterChoice.all.removeArray(result.links);
          game.broadcastAll(
            function(link, choosing, first, id) {
              var dialog = get.idDialog(id);
              if (dialog) {
                if (choosing == game.me) {
                  choosing = "\u4F60";
                } else {
                  choosing = "\u5BF9\u624B";
                }
                dialog.content.firstChild.innerHTML = choosing + "\u9009\u62E9\u4E86" + get.translation(link);
                for (var i2 = 0; i2 < dialog.buttons.length; i2++) {
                  if (link.includes(dialog.buttons[i2].link)) {
                    if (first) {
                      dialog.buttons[i2].classList.add("selectedx");
                    } else {
                      dialog.buttons[i2].classList.add("glow");
                    }
                  }
                }
              }
            },
            result.links,
            game.zhu,
            false,
            event.videoIdx
          );
          var next2 = game.fan.chooseButton(true, 2);
          next2.filterButton = function(button) {
            return _status.event.canChoose.includes(button.link);
          };
          next2.dialog = event.videoIdx;
          next2.canChoose = _status.characterChoice.all;
          next2.ai = function() {
            return Math.random();
          };
          "step 5";
          _status.characterChoice.fan.addArray(result.links);
          _status.characterChoice.all.removeArray(result.links);
          game.broadcastAll(
            function(link, choosing, first, id) {
              var dialog = get.idDialog(id);
              if (dialog) {
                if (choosing == game.me) {
                  choosing = "\u4F60";
                } else {
                  choosing = "\u5BF9\u624B";
                }
                dialog.content.firstChild.innerHTML = choosing + "\u9009\u62E9\u4E86" + get.translation(link);
                for (var i2 = 0; i2 < dialog.buttons.length; i2++) {
                  if (link.includes(dialog.buttons[i2].link)) {
                    if (first) {
                      dialog.buttons[i2].classList.add("selectedx");
                    } else {
                      dialog.buttons[i2].classList.add("glow");
                    }
                  }
                }
              }
            },
            result.links,
            game.fan,
            true,
            event.videoIdx
          );
          var next2 = game.zhu.chooseButton(true);
          next2.filterButton = function(button) {
            return _status.event.canChoose.includes(button.link);
          };
          next2.dialog = event.videoIdx;
          next2.canChoose = _status.characterChoice.all;
          next2.ai = function() {
            return Math.random();
          };
          "step 6";
          _status.characterChoice.zhu.addArray(result.links);
          _status.characterChoice.all.removeArray(result.links);
          game.broadcastAll(
            function(link, choosing, first, id) {
              var dialog = get.idDialog(id);
              if (dialog) {
                if (choosing == game.me) {
                  choosing = "\u4F60";
                } else {
                  choosing = "\u5BF9\u624B";
                }
                dialog.content.firstChild.innerHTML = choosing + "\u9009\u62E9\u4E86" + get.translation(link);
                for (var i2 = 0; i2 < dialog.buttons.length; i2++) {
                  if (link.includes(dialog.buttons[i2].link)) {
                    if (first) {
                      dialog.buttons[i2].classList.add("selectedx");
                    } else {
                      dialog.buttons[i2].classList.add("glow");
                    }
                  }
                }
              }
            },
            result.links,
            game.zhu,
            false,
            event.videoIdx
          );
          "step 7";
          game.broadcastAll("closeDialog", event.videoIdx);
          "step 8";
          game.me.chooseButton(true, ["\u8BF7\u9009\u62E9\u51FA\u573A\u6B66\u5C06", [_status.characterChoice[game.me.identity], "character"]], _status.mode == "changban" ? 2 : 1);
          "step 9";
          game.me.init(result.links[0], _status.mode == "changban" ? result.links[1] : null);
          _status.characterChoice[game.me.identity].removeArray(result.links);
          var list = _status.characterChoice[game.me.enemy.identity].randomRemove(_status.mode == "changban" ? 2 : 1);
          game.me.enemy.init(list[0], list[1]);
          "step 10";
          setTimeout(function() {
            ui.arena.classList.remove("choose-character");
          }, 500);
        });
      },
      chooseCharacterDianjiangOL() {
        var next = game.createEvent("chooseCharacter");
        next.showConfig = true;
        next.setContent(function() {
          "step 0";
          var map = Math.random() < 0.5 ? ["zhu", "fan"] : ["fan", "zhu"];
          game.me.identity = map[0];
          game.me.next.identity = map[1];
          game.me.showIdentity();
          game.me.next.showIdentity();
          "step 1";
          event.videoId = lib.status.videoId++;
          var list = [];
          var libCharacter = {};
          for (var i = 0; i < lib.configOL.characterPack.length; i++) {
            var pack = lib.characterPack[lib.configOL.characterPack[i]];
            for (var j in pack) {
              if (lib.character[j]) {
                libCharacter[j] = pack[j];
              }
            }
          }
          for (i in libCharacter) {
            if (lib.filter.characterDisabled(i, libCharacter)) {
              continue;
            }
            list.push(i);
          }
          game.broadcastAll(
            function(list2, id) {
              _status.characterlist = list2;
              var filter = function(name) {
                return !_status.characterlist.includes(name);
              };
              var dialog = ui.create.characterDialog("heightset", filter).open();
              dialog.videoId = id;
              ui.arena.classList.add("choose-character");
            },
            list,
            event.videoId
          );
          game.zhu.chooseButton(true).set("ai", function(button) {
            return Math.random();
          }).set(
            "selectButton",
            (function(choice) {
              if (choice == "singble") {
                return [1, 2];
              }
              if (choice == "double") {
                return 2;
              }
              return 1;
            })(lib.configOL.double_character)
          ).set("dialog", event.videoId);
          "step 2";
          game.broadcastAll(
            function(player2, character, id) {
              if (player2 == game.me) {
                game.addRecentCharacter(character[0]);
              }
              if (character.length !== 2) {
                player2.init(character[0]);
              } else {
                player2.init(character[0], character[1]);
                if (player2 == game.me) {
                  game.addRecentCharacter(character[1]);
                }
              }
              _status.characterlist.removeArray(character);
            },
            game.zhu,
            result.links
          );
          game.fan.chooseButton(true).set("ai", function(button) {
            return Math.random();
          }).set(
            "selectButton",
            (function(choice) {
              if (choice == "singble") {
                return [1, 2];
              }
              if (choice == "double") {
                return 2;
              }
              return 1;
            })(lib.configOL.double_character)
          ).set("dialog", event.videoId);
          "step 3";
          game.broadcastAll("closeDialog", event.videoId);
          game.broadcastAll(
            function(player2, character, id) {
              var dialog = get.idDialog(id);
              if (dialog) {
                dialog.close();
              }
              if (player2 == game.me) {
                game.addRecentCharacter(character[0]);
              }
              if (character.length !== 2) {
                player2.init(character[0]);
              } else {
                player2.init(character[0], character[1]);
                if (player2 == game.me) {
                  game.addRecentCharacter(character[1]);
                }
              }
              _status.characterlist.removeArray(character);
              setTimeout(function() {
                ui.arena.classList.remove("choose-character");
              }, 500);
            },
            game.fan,
            result.links,
            event.videoId
          );
        });
      },
      chooseCharacterWuxianhuoliOL() {
        var next = game.createEvent("chooseCharacter");
        next.showConfig = true;
        next.setContent(function() {
          "step 0";
          ui.arena.classList.add("choose-character");
          var num = [0, 1].randomGet();
          game.players[num].identity = "zhu";
          game.players[1 - num].identity = "fan";
          game.broadcastAll(
            function(p, t) {
              p.enemy = t;
              t.enemy = p;
            },
            game.players[0],
            game.players[1]
          );
          for (var i = 0; i < game.players.length; i++) {
            game.players[i].showIdentity();
          }
          game.globalBuff = ["wuxianhuoli_weisuoyuwei"];
          const randomBuff = ["liuanhuaming", "duoduoyishan", "xushidaifa", "mianmianjudao"].randomGet();
          game.globalBuff.add(`wuxianhuoli_${randomBuff}`);
          const setBuff = (buff) => {
            game.globalBuff = buff;
          };
          game.broadcast(setBuff, game.globalBuff);
          if (!_status.postReconnect.wuxianhuoliBuff) {
            _status.postReconnect.wuxianhuoliBuff = [setBuff, []];
          }
          _status.postReconnect.wuxianhuoliBuff[1].addArray(game.globalBuff);
          "step 1";
          if (!_status.connectMode) {
            game.ensureSingleCharacterList();
          }
          _status.characterChoice = {
            zhu: _status.characterlist.randomRemove(6),
            fan: _status.characterlist.randomRemove(6)
          };
          const createCharacterDialog = function() {
            if (get.config("free_choose")) {
              event.dialogxx = ui.create.characterDialog("heightset");
            } else {
              event.dialogxx = ui.create.characterDialog("heightset");
            }
          };
          if (lib.onfree) {
            lib.onfree.push(createCharacterDialog);
          } else {
            createCharacterDialog();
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
              }
            });
            if (lib.onfree) {
              ui.cheat2.classList.add("disabled");
            }
          };
          if (!ui.cheat2 && get.config("free_choose")) {
            ui.create.cheat2();
          }
          const list = ["zhu", "fan"].map((identity) => {
            const dialog = ["\u8BF7\u9009\u62E9\u51FA\u573A\u6B66\u5C06", '<div class="text center">\u672C\u5C40\u6E38\u620FBuff</div>'];
            game.globalBuff.forEach((buff, ind) => {
              dialog.add(`<div class="text">\u300C${ind === 0 ? "\u56FA\u5B9A" : "\u968F\u673A"}\u300D ${get.translation(buff)}\uFF1A${get.skillInfoTranslation(buff, null, false)}</div>`);
            });
            dialog.add([_status.characterChoice[identity], "character"]);
            return [game[identity], true, dialog];
          });
          game.me.chooseButtonOL(list, function(player2, result2) {
            if (game.online || player2 == game.me) {
              player2.init(result2.links[0]);
              if (player2 == game.me) {
                game.addRecentCharacter(result2.links[0]);
              }
              player2.hp = 10;
              player2.maxHp = 10;
              player2.hujia = 0;
              player2.update();
            }
          });
          "step 2";
          if (ui.cheat2) {
            ui.cheat2.close();
            delete ui.cheat2;
          }
          for (var i in result) {
            var current = lib.playerOL[i];
            if (result[i] == "ai") {
              result[i] = _status.characterChoice[current.identity].randomGets(1);
            } else {
              result[i] = result[i].links;
            }
            _status.characterChoice[current.identity].removeArray(result[i]);
            if (!current.name) {
              current.init(result[i][0]);
              if (current.storage.nohp || lib.character[current.name1].hasHiddenSkill && !current.noclick) {
                current.storage.rawHp = 1;
                current.storage.rawMaxHp = 1;
              }
              current.hp = 10;
              current.maxHp = 10;
              current.hujia = 0;
              current.update();
            }
          }
          game.broadcast(function(result2) {
            for (var i2 in result2) {
              const current2 = lib.playerOL[i2];
              if (!current2.name) {
                current2.init(result2[i2][0]);
                if (current2.storage.nohp || lib.character[current2.name1].hasHiddenSkill && !current2.noclick) {
                  current2.storage.rawHp = 1;
                  current2.storage.rawMaxHp = 1;
                }
                current2.hp = 10;
                current2.maxHp = 10;
                current2.hujia = 0;
                current2.update();
              }
            }
            setTimeout(function() {
              ui.arena.classList.remove("choose-character");
            }, 500);
          }, result);
          game.globalBuff.forEach((buff) => {
            game.addGlobalSkill(buff);
          });
          game.addGlobalSkill("wuxianhuoli_task");
          game.broadcastAll(() => {
            _status.wuxianhuoliProgress = 0;
            _status.wuxianhuoliLevel = 0;
          });
          const func = () => {
            ui.wuxianhuoliProgress = get.is.phoneLayout() ? ui.create.div(".touchinfo.left", ui.window) : ui.create.div(ui.gameinfo);
            ui.wuxianhuoliProgress.innerHTML = "\u4EFB\u52A1\u8FDB\u5EA6(0/3)";
            const showTasks = () => {
              if (ui.wuxianhuoliInfo) {
                return;
              }
              ui.wuxianhuoliInfo = ui.create.system("\u65E0\u9650\u706B\u529B", null, true);
              ui.wuxianhuoliInfo.currentProgress = 0;
              ui.wuxianhuoliInfo.currentLevel = 0;
              lib.setPopped(
                ui.wuxianhuoliInfo,
                () => {
                  var uiintro = ui.create.dialog("hidden");
                  uiintro.add(`<div class="text center" style="font-size:18px"><b>\u4EFB\u52A1\u5217\u8868</b></div>`);
                  if (typeof _status.wuxianhuoliLevel !== "number") {
                    uiintro.add(`<div class="text center" style="font-size:12px">\u672A\u83B7\u53D6\u5F53\u524D\u8FDB\u5EA6\uFF0C\u8BF7\u4E8E\u4E00\u540D\u89D2\u8272\u53D7\u4F24\u540E\u518D\u67E5\u770B</div>`);
                  } else if (_status.wuxianhuoliLevel < 2) {
                    uiintro.add(`<div class="text center">\u5168\u573A\u89D2\u8272\u9020\u6210${_status.wuxianhuoliLevel === 0 ? 3 : 5}\u70B9\u4F24\u5BB3(\u5F53\u524D${_status.wuxianhuoliProgress}\u70B9)</div>										<div class="text center">\u5956\u52B1\uFF1A\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD\uFF0C\u6478\u4E24\u5F20\u724C</div>`);
                  } else {
                    uiintro.add(`<div class="text center">\u6240\u6709\u4EFB\u52A1\u5DF2\u5B8C\u6210\uFF0C\u65E0\u540E\u7EED\u4EFB\u52A1</div>`);
                  }
                  uiintro.add(`<div class="text center" style="font-size:18px"><b>\u5168\u5C40Buff</b></div>`);
                  uiintro.add(
                    `<div class="text">${game.globalBuff.map((buff, ind) => {
                      return get.translation(buff) + "\uFF1A" + get.skillInfoTranslation(buff, null, false);
                    }).join("<br>")}</div>`
                  );
                  var ul = uiintro.querySelector("ul");
                  if (ul) {
                    ul.style.width = "180px";
                  }
                  uiintro.add(ui.create.div(".placeholder"));
                  return uiintro;
                },
                250
              );
            };
            showTasks();
            if (!_status.postReconnect.wuxianhuoliShowTasks) {
              _status.postReconnect.wuxianhuoliShowTasks = [showTasks, []];
            }
            const dialog = ui.create.dialog("hidden", "forcebutton");
            dialog.add(`\u4EFB\u52A1\u4E00`);
            dialog.addText(`\u4EFB\u52A1\uFF1A\u5168\u573A\u89D2\u8272\u5171\u8BA1\u9020\u62103\u70B9\u4F24\u5BB3<br>\u5956\u52B1\uFF1A\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD\uFF0C\u6478\u4E24\u5F20\u724C`);
            dialog.add(`\u4EFB\u52A1\u4E8C<div class="text center" style="font-size:10px">(\u5B8C\u6210\u4EFB\u52A1\u4E00\u540E\u89E3\u9501)</div>							<div class="text center">\u4EFB\u52A1\uFF1A\u5168\u573A\u89D2\u8272\u5171\u8BA1\u9020\u62105\u70B9\u4F24\u5BB3<br>\u5956\u52B1\uFF1A\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD\uFF0C\u6478\u4E24\u5F20\u724C</div>`);
            dialog.open();
            setTimeout(() => {
              dialog.close();
            }, 3e3);
          };
          game.broadcastAll(func);
          game.delay(0, 3e3);
          "step 3";
          _status.characterlist.addArray(Object.values(_status.characterChoice).flat());
          setTimeout(function() {
            ui.arena.classList.remove("choose-character");
          }, 500);
        });
      },
      chooseCharacterOL() {
        if (_status.mode == "dianjiang") {
          game.chooseCharacterDianjiangOL();
          return;
        }
        if (_status.mode == "wuxianhuoli") {
          game.chooseCharacterWuxianhuoliOL();
          return;
        }
        var next = game.createEvent("chooseCharacter");
        next.setContent(function() {
          "step 0";
          ui.arena.classList.add("choose-character");
          var num = [0, 1].randomGet();
          game.players[num].identity = "zhu";
          game.players[1 - num].identity = "fan";
          game.broadcastAll(
            function(p, t) {
              p.enemy = t;
              t.enemy = p;
            },
            game.players[0],
            game.players[1]
          );
          for (var i = 0; i < game.players.length; i++) {
            game.players[i].showIdentity();
          }
          "step 1";
          if (!_status.connectMode) {
            game.ensureSingleCharacterList();
          }
          _status.characterChoice = {
            zhu: _status.characterlist.randomRemove(3),
            fan: _status.characterlist.randomRemove(3),
            all: _status.characterlist.randomRemove(6)
          };
          event.videoIdx = lib.status.videoId++;
          game.broadcastAll(
            function(id, list2) {
              var dialog = ui.create.dialog(game.me.identity == "fan" ? "\u9009\u62E9\u6B66\u5C06" : "\u8BF7\u7B49\u5F85\u5BF9\u624B\u9009\u62E9\u6B66\u5C06", [list2.all, "character"], "\u8D77\u59CB\u6B66\u5C06", [list2[game.me.identity], "character"]);
              dialog.videoId = id;
            },
            event.videoIdx,
            _status.characterChoice
          );
          "step 2";
          var next2 = game.fan.chooseButton(true, 1);
          next2.set("filterButton", function(button) {
            return _status.event.canChoose.includes(button.link);
          });
          next2.set("dialog", event.videoIdx);
          next2.set("canChoose", _status.characterChoice.all);
          next2.ai = function() {
            return Math.random();
          };
          "step 3";
          _status.characterChoice.fan.addArray(result.links);
          _status.characterChoice.all.removeArray(result.links);
          game.broadcastAll(
            function(link, choosing, first, id) {
              var dialog = get.idDialog(id);
              if (dialog) {
                if (choosing == game.me) {
                  choosing = "\u4F60";
                } else {
                  choosing = "\u5BF9\u624B";
                }
                dialog.content.firstChild.innerHTML = choosing + "\u9009\u62E9\u4E86" + get.translation(link);
                for (var i2 = 0; i2 < dialog.buttons.length; i2++) {
                  if (link.includes(dialog.buttons[i2].link)) {
                    if (first) {
                      dialog.buttons[i2].classList.add("selectedx");
                    } else {
                      dialog.buttons[i2].classList.add("glow");
                    }
                  }
                }
              }
            },
            result.links,
            game.fan,
            true,
            event.videoIdx
          );
          var next2 = game.zhu.chooseButton(true, 2);
          next2.set("filterButton", function(button) {
            return _status.event.canChoose.includes(button.link);
          });
          next2.set("dialog", event.videoIdx);
          next2.set("canChoose", _status.characterChoice.all);
          next2.ai = function() {
            return Math.random();
          };
          "step 4";
          _status.characterChoice.zhu.addArray(result.links);
          _status.characterChoice.all.removeArray(result.links);
          game.broadcastAll(
            function(link, choosing, first, id) {
              var dialog = get.idDialog(id);
              if (dialog) {
                if (choosing == game.me) {
                  choosing = "\u4F60";
                } else {
                  choosing = "\u5BF9\u624B";
                }
                dialog.content.firstChild.innerHTML = choosing + "\u9009\u62E9\u4E86" + get.translation(link);
                for (var i2 = 0; i2 < dialog.buttons.length; i2++) {
                  if (link.includes(dialog.buttons[i2].link)) {
                    if (first) {
                      dialog.buttons[i2].classList.add("selectedx");
                    } else {
                      dialog.buttons[i2].classList.add("glow");
                    }
                  }
                }
              }
            },
            result.links,
            game.zhu,
            false,
            event.videoIdx
          );
          var next2 = game.fan.chooseButton(true, 2);
          next2.set("filterButton", function(button) {
            return _status.event.canChoose.includes(button.link);
          });
          next2.set("dialog", event.videoIdx);
          next2.set("canChoose", _status.characterChoice.all);
          next2.ai = function() {
            return Math.random();
          };
          "step 5";
          _status.characterChoice.fan.addArray(result.links);
          _status.characterChoice.all.removeArray(result.links);
          game.broadcastAll(
            function(link, choosing, first, id) {
              var dialog = get.idDialog(id);
              if (dialog) {
                if (choosing == game.me) {
                  choosing = "\u4F60";
                } else {
                  choosing = "\u5BF9\u624B";
                }
                dialog.content.firstChild.innerHTML = choosing + "\u9009\u62E9\u4E86" + get.translation(link);
                for (var i2 = 0; i2 < dialog.buttons.length; i2++) {
                  if (link.includes(dialog.buttons[i2].link)) {
                    if (first) {
                      dialog.buttons[i2].classList.add("selectedx");
                    } else {
                      dialog.buttons[i2].classList.add("glow");
                    }
                  }
                }
              }
            },
            result.links,
            game.fan,
            true,
            event.videoIdx
          );
          var next2 = game.zhu.chooseButton(true);
          next2.set("filterButton", function(button) {
            return _status.event.canChoose.includes(button.link);
          });
          next2.set("dialog", event.videoIdx);
          next2.set("canChoose", _status.characterChoice.all);
          next2.ai = function() {
            return Math.random();
          };
          "step 6";
          _status.characterChoice.zhu.addArray(result.links);
          _status.characterChoice.all.removeArray(result.links);
          game.broadcastAll(
            function(link, choosing, first, id) {
              var dialog = get.idDialog(id);
              if (dialog) {
                if (choosing == game.me) {
                  choosing = "\u4F60";
                } else {
                  choosing = "\u5BF9\u624B";
                }
                dialog.content.firstChild.innerHTML = choosing + "\u9009\u62E9\u4E86" + get.translation(link);
                for (var i2 = 0; i2 < dialog.buttons.length; i2++) {
                  if (link.includes(dialog.buttons[i2].link)) {
                    if (first) {
                      dialog.buttons[i2].classList.add("selectedx");
                    } else {
                      dialog.buttons[i2].classList.add("glow");
                    }
                  }
                }
              }
            },
            result.links,
            game.zhu,
            false,
            event.videoIdx
          );
          "step 7";
          game.broadcastAll("closeDialog", event.videoIdx);
          "step 8";
          var num = _status.mode == "changban" ? 2 : 1;
          var list = [
            [game.zhu, num, true, ["\u9009\u62E9\u51FA\u573A\u89D2\u8272", [_status.characterChoice.zhu, "character"]]],
            [game.fan, num, true, ["\u9009\u62E9\u51FA\u573A\u89D2\u8272", [_status.characterChoice.fan, "character"]]]
          ];
          game.me.chooseButtonOL(list, function(player2, result2) {
            if (game.online || player2 == game.me) {
              player2.init(result2.links[0], result2.links[1]);
            }
          });
          "step 9";
          for (var i in result) {
            var current = lib.playerOL[i];
            if (result[i] == "ai") {
              result[i] = _status.characterChoice[current.identity].randomGets(_status.mode == "changban" ? 2 : 1);
            } else {
              result[i] = result[i].links;
            }
            _status.characterChoice[current.identity].removeArray(result[i]);
            if (!current.name) {
              current.init(result[i][0], result[i][1]);
            }
          }
          game.broadcast(function(result2) {
            for (var i2 in result2) {
              if (!lib.playerOL[i2].name) {
                lib.playerOL[i2].init(result2[i2][0], result2[i2][1]);
              }
            }
            setTimeout(function() {
              ui.arena.classList.remove("choose-character");
            }, 500);
          }, result);
          setTimeout(function() {
            ui.arena.classList.remove("choose-character");
          }, 500);
        });
      }
    },
    element: {
      player: {
        dieAfter() {
          if (_status.mode != "normal" || _status.characterChoice[this.identity].length <= 3) {
            game.checkResult();
          }
        },
        dieAfter2() {
          if (_status.mode != "normal") {
            return;
          }
          var next = game.createEvent("replacePlayerSingle", false, _status.event.getParent());
          next.player = this;
          next.forceDie = true;
          next.setContent(function() {
            "step 0";
            game.delay();
            "step 1";
            player.chooseButton(true, ["\u8BF7\u9009\u62E9\u4E00\u540D\u51FA\u573A\u6B66\u5C06", [_status.characterChoice[player.identity].slice(0), "character"]]).set("forceDie", true);
            "step 2";
            var source = player;
            var name = result.links[0];
            var color = source.node.identity.dataset.color;
            game.broadcastAll(
              function(source2, name2, color2) {
                source2.revive(null, false);
                source2.uninit();
                source2.init(name2);
                source2.node.identity.dataset.color = color2;
              },
              source,
              name,
              color
            );
            game.log(source, "\u51FA\u573A");
            var num = _status.mode == "normal" ? 4 : source.maxHp;
            if (player.hasSkill("cuorui")) {
              player.logSkill("cuorui");
              num = 2 + _status.characterChoice[player.identity].length;
            }
            source.draw(num);
            var evt = event.getParent("dying");
            if (evt && evt.parent) {
              evt.parent.untrigger(false, source);
            }
            game.addVideo("reinit", source, [name, color]);
            game.triggerEnter(source);
            _status.characterChoice[player.identity].remove(name);
          });
        },
        logAi(targets, card) {
        },
        showIdentity() {
          game.broadcastAll(
            function(player2, identity) {
              player2.identity = identity;
              game[identity] = player2;
              player2.side = identity == "zhu";
              player2.node.identity.classList.remove("guessing");
              player2.identityShown = true;
              player2.ai.shown = 1;
              player2.setIdentity();
              if (player2.identity == "zhu") {
                player2.isZhu = true;
              }
              if (_status.clickingidentity) {
                for (var i = 0; i < _status.clickingidentity[1].length; i++) {
                  _status.clickingidentity[1][i].delete();
                  _status.clickingidentity[1][i].style.transform = "";
                }
                delete _status.clickingidentity;
              }
            },
            this,
            this.identity
          );
        }
      }
    },
    get: {
      attitude(from, to) {
        if (!from || !to) {
          return 0;
        }
        from = from._trueMe || from;
        let att = from.identity == to.identity ? 10 : -10;
        if (!_status.tempnofake) {
          _status.tempnofake = true;
          if (from.ai.modAttitudeFrom) {
            att = from.ai.modAttitudeFrom(from, to, att);
          }
          if (to.ai.modAttitudeTo) {
            att = to.ai.modAttitudeTo(from, to, att);
          }
          delete _status.tempnofake;
        }
        return att;
      }
    },
    skill: {
      wanrong: {
        audio: 2,
        trigger: { target: "useCardToTargeted" },
        frequent: true,
        filter(event2, player2) {
          return event2.card.name == "sha";
        },
        content() {
          player.draw();
        }
      },
      sgzhiheng: {
        audio: "zhiheng",
        inherit: "zhiheng",
        selectCard: [1, 2],
        prompt: "\u5F03\u7F6E\u81F3\u591A\u4E24\u5F20\u724C\u5E76\u6478\u7B49\u91CF\u7684\u724C"
      },
      xiechan: {
        audio: 2,
        limited: true,
        enable: "phaseUse",
        skillAnimation: true,
        animationColor: "water",
        filterTarget(card, player2, target2) {
          return target2 != player2 && player2.canCompare(target2);
        },
        content() {
          "step 0";
          player.awakenSkill(event.name);
          player.chooseToCompare(target);
          "step 1";
          if (result.bool) {
            player.useCard({ name: "juedou" }, target, "noai");
          } else {
            target.useCard({ name: "juedou" }, player, "noai");
          }
        },
        ai: {
          order: 1,
          result: {
            target(player2, target2) {
              if (player2.countCards("h", function(card) {
                return get.value(card) <= 5 && get.number(card) >= 12;
              }) && get.effect(target2, { name: "juedou" }, player2, player2) > 0) {
                return -1;
              }
              return 0;
            }
          }
        }
      },
      huwei: {
        audio: 2,
        trigger: {
          player: "enterGame",
          global: "gameDrawAfter"
        },
        direct: true,
        content() {
          player.chooseUseTarget("shuiyanqijunx", get.prompt("huwei"), "\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6C34\u6DF9\u4E03\u519B\u3011").logSkill = "huwei";
        }
      },
      sgliegong: {
        audio: "liegong",
        audioname: ["re_huangzhong"],
        trigger: { player: "useCardToPlayered" },
        filter(event2, player2) {
          if (event2.card.name != "sha" || !player2.enemy) {
            return false;
          }
          return player2.enemy.countCards("h") >= player2.hp;
        },
        check(event2, player2) {
          return get.attitude(player2, event2.target) <= 0;
        },
        logTarget: "target",
        async content(event2, trigger2, player2) {
          trigger2.getParent().directHit.push(trigger2.target);
        },
        ai: {
          directHit_ai: true,
          skillTagFilter(player2, tag, arg) {
            if (get.attitude(player2, arg.target) > 0 || arg.card.name != "sha") {
              return false;
            }
            return player2.enemy && player2.enemy.countCards("h") >= player2.hp;
          }
        }
      },
      sgkuanggu: {
        audio: "kuanggu",
        trigger: { source: "damageSource" },
        frequent: true,
        filter(event2, player2) {
          return player2.isDamaged();
        },
        content() {
          "step 0";
          player.judge(function(result2) {
            return get.color(result2) == "black" ? 2 : -2;
          });
          "step 1";
          if (result.bool == true) {
            player.recover();
          }
        }
      },
      suzi: {
        inherit: "xingshang"
      },
      cangji: {
        audio: 2,
        trigger: { player: "die" },
        filter(event2, player2) {
          return player2.countCards("e") > 0;
        },
        forceDie: true,
        skillAnimation: true,
        animationColor: "orange",
        content() {
          var cards = player.getCards("e");
          player.cangji_yozuru = cards;
          player.lose(cards, ui.special);
          player.addSkill("cangji_yozuru");
        },
        subSkill: {
          yozuru: {
            sub: true,
            charlotte: true,
            superCharlotte: true,
            trigger: { player: "enterGame" },
            forced: true,
            popup: false,
            //onremove:true,
            content() {
              var cards = player.cangji_yozuru.slice(0);
              for (var i = 0; i < cards.length; i++) {
                player.equip(cards[i]);
              }
              player.removeSkill("cangji_yozuru");
              delete player.cangji_yozuru;
            }
          }
        }
      },
      sgrenwang: {
        audio: 2,
        trigger: { target: "useCardToTargeted" },
        direct: true,
        filter(event2, player2) {
          return event2.player != player2 && event2.player.isPhaseUsing() && (event2.card.name == "sha" || get.type(event2.card) == "trick");
        },
        content() {
          if (!player.hasSkill("sgrenwang_one")) {
            player.addTempSkill("sgrenwang_one", "phaseUseEnd");
          } else if (trigger.player.countDiscardableCards(player, "he")) {
            player.discardPlayerCard(trigger.player, "he", get.prompt("sgrenwang")).logSkill = ["sgrenwang", trigger.player];
          }
        }
      },
      sgrenwang_one: {},
      sgduanliang: {
        group: "sgduanliang_gdm",
        audio: "duanliang1",
        enable: "chooseToUse",
        filterCard(card) {
          if (get.type(card) != "basic" && get.type(card) != "equip") {
            return false;
          }
          return get.color(card) == "black";
        },
        filter(event2, player2) {
          return player2.hasSkill("sgduanliang_sss") && player2.countCards("he", { type: ["basic", "equip"], color: "black" });
        },
        position: "he",
        viewAs: { name: "bingliang" },
        prompt: "\u5C06\u4E00\u9ED1\u8272\u7684\u57FA\u672C\u724C\u6216\u88C5\u5907\u724C\u5F53\u5175\u7CAE\u5BF8\u65AD\u4F7F\u7528",
        check(card) {
          return 6 - get.value(card);
        },
        ai: {
          order: 9
        },
        subSkill: {
          gdm: {
            trigger: { player: "useCardToPlayered" },
            forced: true,
            silent: true,
            popup: false,
            content() {
              if (trigger.target != player) {
                player.addTempSkill("sgduanliang_sss");
              }
            }
          },
          sss: {}
        }
      },
      sgqingguo: {
        audio: "qingguo",
        enable: ["chooseToRespond", "chooseToUse"],
        filterCard: true,
        viewAs: { name: "shan" },
        viewAsFilter(player2) {
          if (!player2.countCards("e")) {
            return false;
          }
        },
        prompt: "\u5C06\u4E00\u5F20\u88C5\u5907\u533A\u4E2D\u7684\u724C\u5F53\u95EA\u4F7F\u7528\u6216\u6253\u51FA",
        position: "e",
        check() {
          return 1;
        },
        ai: {
          order: 0.5,
          respondShan: true,
          skillTagFilter(player2) {
            if (!player2.countCards("e")) {
              return false;
            }
          },
          effect: {
            target(card, player2, target2, current) {
              if (target2.countCards("e") && get.tag(card, "respondShan") && current < 0) {
                return 0.6;
              }
            }
          }
        }
      },
      pianyi: {
        audio: 2,
        trigger: { player: "enterGame" },
        forced: true,
        filter(event2, player2) {
          return event2.getParent("phase").player == player2.enemy;
        },
        async content(event2, trigger2, player2) {
          const evt = event2.getParent("phase", true);
          if (evt) {
            game.log(player2, "\u7ED3\u675F\u4E86\u56DE\u5408");
            evt.num = evt.phaseList.length;
            evt.goto(11);
          }
          const evtx = event2.getParent("phaseUse", true);
          if (evtx) {
            evtx.skipped = true;
          }
        }
      },
      sgxiaoji: {
        audio: 2,
        trigger: {
          player: "loseAfter",
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        frequent: true,
        getIndex(event2, player2) {
          const evt = event2.getl(player2);
          if (evt && evt.player === player2 && evt.es) {
            return evt.es.length;
          }
          return false;
        },
        async content(event2, trigger2, player2) {
          await player2.chooseDrawRecover(2, true);
        },
        ai: {
          noe: true,
          reverseEquip: true,
          effect: {
            target(card, player2, target2, current) {
              if (get.type(card) == "equip" && !get.cardtag(card, "gifts")) {
                return [1, 3];
              }
            }
          }
        }
      },
      yinli: {
        audio: 2,
        trigger: { global: "loseEnd" },
        filter(event2, player2) {
          if (event2.player == player2 || event2.player != _status.currentPhase || event2.getParent().name == "useCard") {
            return false;
          }
          for (var i = 0; i < event2.cards.length; i++) {
            if (get.type(event2.cards[i]) == "equip" && get.position(event2.cards[i]) == "d") {
              return true;
            }
          }
          return false;
        },
        frequent: true,
        content() {
          var list = [];
          for (var i = 0; i < trigger.cards.length; i++) {
            if (get.type(trigger.cards[i]) == "equip" && get.position(trigger.cards[i]) == "d") {
              list.push(trigger.cards[i]);
            }
          }
          if (list.length) {
            player.gain(list, "gain2");
          }
        }
      },
      shenju: {
        audio: 2,
        mod: {
          maxHandcard: function(player2, num) {
            if (player2.enemy) {
              return num + player2.enemy.getHp();
            }
          }
        },
        trigger: { player: "phaseDiscardBefore" },
        forced: true,
        async content(event2, trigger2, player2) {
        }
      },
      puji: {
        audio: 2,
        enable: "phaseUse",
        filter(event2, player2) {
          return player2.countCards("he") > 0 && player2.enemy && player2.enemy.countCards("he") > 0;
        },
        filterTarget(card, player2, target2) {
          return target2 === player2.enemy && target2.countCards("he") > 0;
        },
        filterCard: true,
        position: "he",
        check(card) {
          if (get.suit(card) == "spade") {
            return 8 - get.value(card);
          }
          return 5 - get.value(card);
        },
        usable: 1,
        async content(event2, trigger2, player2) {
          const target2 = event2.targets[0];
          const result2 = await player2.discardPlayerCard(target2, "he", true).set("ai", (button) => {
            let val = get.buttonValue(button);
            if (get.suit(button.link) === "spade") {
              val -= 2;
            }
            return val;
          }).forResult();
          if (get.suit(event2.cards[0]) === "spade") {
            await player2.draw();
          }
          if (result2.bool && get.suit(result2.cards[0]) === "spade") {
            await target2.draw();
          }
        },
        ai: {
          order: 3,
          result: {
            player(player2, target2) {
              if (!ui.selected.cards.length) {
                return 0;
              }
              const card = ui.selected.cards[0];
              let val = get.value(card) / 6;
              if (get.suit(card) === "spade") {
                val--;
              }
              return -val;
            },
            target: -1
          },
          threaten: 1.2
        }
      },
      _changeHandcard: {
        trigger: { global: "gameDrawAfter" },
        silent: true,
        popup: false,
        filter(event2, player2) {
          return _status.mode == "changban" && player2.maxHp <= 3;
        },
        content() {
          "step 0";
          player.chooseBool("\u662F\u5426\u66F4\u6362\u624B\u724C\uFF1F").ai = function() {
            var hs2 = player.getCards("h");
            return get.value(hs2, "raw") < 6 * hs2;
          };
          "step 1";
          if (result.bool) {
            var hs = player.getCards("h");
            player.lose(hs, ui.special);
            event.hs = hs;
          } else {
            event.finish();
          }
          "step 2";
          var hs = event.hs;
          player.draw(hs.length, "nodelay");
          for (var i = 0; i < hs.length; i++) {
            hs[i].fix();
            ui.cardPile.insertBefore(hs[i], ui.cardPile.childNodes[get.rand(ui.cardPile.childElementCount)]);
          }
        }
      },
      wuxianhuoli_weisuoyuwei: {
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        silent: true,
        popup: true,
        charlotte: true,
        async content(_, __, player2) {
          player2.draw();
        },
        mod: {
          cardUsable(card, player2, num) {
            if (card.name == "sha") {
              return num + 1;
            }
          }
        }
      },
      wuxianhuoli_duoduoyishan: {
        trigger: { global: "phaseEnd" },
        forced: true,
        silent: true,
        popup: true,
        charlotte: true,
        async content(_, __, player2) {
          player2.draw();
        }
      },
      wuxianhuoli_xushidaifa: {
        trigger: { source: "damageBegin1" },
        filter(event2, player2) {
          if (!event2.card || event2.card.name !== "sha") {
            return false;
          }
          return game.getGlobalHistory("everything", (evt) => {
            if (evt.name !== "damage") {
              return false;
            }
            return evt.card && evt.card.name === "sha";
          }).indexOf(event2) === 0;
        },
        forced: true,
        silent: true,
        popup: true,
        charlotte: true,
        async content(_, trigger2) {
          trigger2.num++;
        }
      },
      wuxianhuoli_liuanhuaming: {
        trigger: {
          player: "loseAfter",
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        filter(event2, player2) {
          if (player2 === _status.currentPhase) {
            return false;
          }
          const evt = event2.getl(player2);
          return evt.cards2 && evt.cards2.length > 0;
        },
        forced: true,
        silent: true,
        popup: true,
        charlotte: true,
        usable: 2,
        async content(_, __, player2) {
          player2.draw();
        }
      },
      wuxianhuoli_mianmianjudao: {
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        silent: true,
        popup: true,
        charlotte: true,
        async content(_, __, player2) {
          const cards = [];
          for (const type2 of ["basic", "trick"]) {
            const card = get.cardPile((card2) => {
              const typex = get.type2(card2, false);
              return type2 === typex;
            });
            if (card) {
              cards.add(card);
            }
          }
          if (cards.length) {
            player2.gain(cards, "gain2");
          }
        }
      },
      wuxianhuoli_task: {
        trigger: { source: "damageAfter" },
        forced: true,
        popup: false,
        silent: true,
        charlotte: true,
        async content(event2, trigger2, player2) {
          if (!_status.wuxianhuoliProgress) {
            _status.wuxianhuoliProgress = 0;
          }
          if (!_status.wuxianhuoliLevel) {
            _status.wuxianhuoliLevel = 0;
          }
          if (_status.wuxianhuoliLevel > 1) {
            return;
          }
          _status.wuxianhuoliProgress += trigger2.num;
          game.broadcastAll(
            (num, level) => {
              _status.wuxianhuoliProgress = num;
              _status.wuxianhuoliLevel = level;
              if (!ui.wuxianhuoliProgress) {
                ui.wuxianhuoliProgress = get.is.phoneLayout() ? ui.create.div(".touchinfo.left", ui.window) : ui.create.div(ui.gameinfo);
              }
              ui.wuxianhuoliProgress.innerHTML = "\u4EFB\u52A1\u8FDB\u5EA6(" + num + "/" + (level === 0 ? 3 : 5) + ")";
            },
            _status.wuxianhuoliProgress,
            _status.wuxianhuoliLevel
          );
          if (_status.wuxianhuoliProgress < (_status.wuxianhuoliLevel === 0 ? 3 : 5)) {
            return;
          }
          game.broadcastAll(() => {
            _status.wuxianhuoliProgress = 0;
            _status.wuxianhuoliLevel++;
          });
          let next;
          const send = (skills, refreshable, stop = false) => {
            let next2 = game.createEvent("wuxianhuoli_reward", false);
            next2.setContent(lib.skill.wuxianhuoli_task.contentx);
            next2.set("skills", skills);
            next2.set("refreshable", refreshable);
            next2.set("includeOut", true);
            if (!stop) {
              game.resume();
            }
            return next2;
          };
          const sendback = (result2, player3) => {
            if (!result2) {
              result2 = {};
            }
            if (!result2.control && (typeof result2.index !== "number" || result2.index < 0)) {
              result2.index = 0;
            }
            results.push([player3, result2]);
          };
          const ai_targets = [], results = [], players = game.players.slice(), skillsMap = {};
          let withme = false, withol = false, withai = false;
          for (const current of players) {
            if (_status.connectMode) {
              current.showTimer();
            }
            const skills = get.info("wuxianhuoli_task").getSkills();
            const refreshable = !current.storage.wuxianhuoli_refreshed;
            skillsMap[current.playerid] = skills;
            if (current.isOnline()) {
              withol = true;
              current.send(send, skills, refreshable);
              current.wait(sendback);
            } else if (current == game.me) {
              withme = true;
              next = send(skills, refreshable, true);
              if (_status.connectMode) {
                game.me.wait(sendback);
              }
            } else {
              ai_targets.push(current);
            }
          }
          if (ai_targets.length) {
            for (let i2 = 0; i2 < ai_targets.length; i2++) {
              const current = ai_targets[i2];
              if (players.includes(current)) {
                sendback({ index: 0 }, current);
                ai_targets.splice(i2--, 1);
              }
            }
            if (ai_targets.length) {
              ai_targets.randomSort();
              setTimeout(function() {
                event2.interval = setInterval(
                  function() {
                    const current = ai_targets.shift();
                    if (players.includes(current)) {
                      sendback({ index: 0 }, current);
                    }
                    if (!ai_targets.length) {
                      clearInterval(event2.interval);
                      if (withai) {
                        game.resume();
                      }
                    }
                  },
                  _status.connectMode ? 750 : 75
                );
              }, 500);
            }
          }
          if (withme) {
            let result2 = await next.forResult();
            if (_status.connectMode) {
              game.me.unwait(result2, game.me);
            } else {
              if (!result2) {
                result2 = {};
              }
              if (!result2.control && (typeof result2.index !== "number" || result2.index < 0)) {
                result2.index = 0;
              }
              results.push([game.me, result2]);
            }
          }
          if (withol && !event2.resultOL) {
            await new Promise((resolve) => {
              const interval = setInterval(() => {
                if (results.length === players.length) {
                  resolve();
                  clearInterval(interval);
                }
              }, 4);
            });
          }
          if (ai_targets.length > 0) {
            withai = true;
            await new Promise((resolve) => {
              const interval = setInterval(() => {
                if (results.length === players.length) {
                  resolve();
                  clearInterval(interval);
                }
              }, 4);
            });
          }
          if (_status.connectMode) {
            for (var i of players) {
              i.hideTimer();
            }
          }
          const entries = [];
          for (const res of results) {
            const target2 = res[0], result2 = res[1];
            if (!target2 || !result2) {
              continue;
            }
            let skill = result2.control;
            if (!skill) {
              skill = skillsMap[target2.playerid][result2.index];
            }
            if (result2.refreshed) {
              target2.storage.wuxianhuoli_refreshed = true;
            }
            entries.push([target2, skill]);
          }
          entries.sort((a, b) => lib.sort.seat(a[0], b[0]));
          for (const entry of entries) {
            entry[0].popup(entry[1]);
            await entry[0].addSkills(entry[1]);
          }
          for (const entry of entries) {
            await entry[0].draw(2, "nodelay");
          }
          game.broadcastAll(
            (num, level) => {
              if (level === 2 && ui.wuxianhuoliProgress) {
                ui.wuxianhuoliProgress.innerHTML = "";
                return;
              }
              if (!ui.wuxianhuoliProgress) {
                ui.wuxianhuoliProgress = get.is.phoneLayout() ? ui.create.div(".touchinfo.left", ui.window) : ui.create.div(ui.gameinfo);
              }
              ui.wuxianhuoliProgress.innerHTML = "\u4EFB\u52A1\u8FDB\u5EA6(" + num + "/" + (level === 0 ? 3 : 5) + ")";
            },
            _status.wuxianhuoliProgress,
            _status.wuxianhuoliLevel
          );
          await game.delay();
        },
        getSkills(num = 6) {
          let allList = _status.characterlist.slice(0);
          let list = [];
          let skills = [];
          let map = [];
          let entries = [];
          allList.randomSort();
          for (let i = 0; i < allList.length; i++) {
            let name = allList[i];
            let skills2 = lib.character[name][3].slice();
            skills2.randomSort();
            outer: for (let j = 0; j < skills2.length; j++) {
              let list2 = [skills2[j]];
              game.expandSkills(list2);
              for (let k = 0; k < list2.length; k++) {
                let info = lib.skill[list2[k]];
                if (!info || info.silent || info.juexingji || info.hiddenSkill || info.dutySkill || info.zhuSkill || info.unique || info.groupSkill) {
                  continue;
                }
                if (info.ai && (info.ai.combo || info.ai.neg)) {
                  continue;
                }
                list.add(name);
                if (!map[name]) {
                  map[name] = [];
                }
                map[name].push(skills2[j]);
                skills.add(skills2[j]);
                entries.push([name, skills2[j]]);
                break outer;
              }
            }
            if (list.length >= num) {
              break;
            }
          }
          return skills;
        },
        async contentx(event2) {
          _status.noclearcountdown = true;
          const controls = [
            (link) => {
              const evt = get.event();
              evt.result = { refresh: true };
              event2.control.classList.add("disabled");
              event2.control.firstChild.innerText = "\u5237\u65B0(1/1)";
              game.resume();
            }
          ];
          event2.control = ui.create.control(controls.concat(["\u5237\u65B0(0/1)", "stayleft"]));
          if (!event2.refreshable) {
            event2.control.classList.add("disabled");
            event2.control.firstChild.innerText = "\u5237\u65B0(1/1)";
          }
          let refreshed = false, result2;
          while (true) {
            const skills = event2.skills.slice(3 * refreshed, 3 * (refreshed + 1));
            const next = game.me.chooseControl(skills).set(
              "choiceList",
              skills.map((skill) => {
                return '<div class="skill">\u3010' + get.translation(lib.translate[skill + "_ab"] || get.translation(skill).slice(0, 2)) + "\u3011</div><div>" + get.skillInfoTranslation(skill, game.me, false) + "</div>";
              })
            ).set("displayIndex", false).set("prompt", "\u9009\u62E9\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD");
            result2 = await next.forResult();
            if (!result2.refresh) {
              break;
            }
            refreshed = true;
          }
          if (event2.control) {
            event2.control.close();
          }
          delete _status.noclearcountdown;
          game.stopCountChoose();
          event2.result = { control: result2.control, refreshed };
        }
      }
    },
    singleTranslate: {
      xiahouyuan: "\u590F\u4FAF\u6E0A",
      huangzhong: "\u9EC4\u5FE0",
      weiyan: "\u9B4F\u5EF6",
      xiaoqiao: "\u5C0F\u4E54",
      xuhuang: "\u5F90\u6643",
      pangde: "\u5E9E\u5FB7",
      zhangjiao: "\u5F20\u89D2",
      old_caoren: "\u66F9\u4EC1",
      old_zhoutai: "\u5468\u6CF0",
      shuiyanqijunx_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3002\u76EE\u6807\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1\u3001\u5F03\u7F6E\u88C5\u5907\u533A\u91CC\u7684\u6240\u6709\u724C\uFF1B2\u3001\u53D7\u5230\u4F60\u9020\u6210\u76841\u70B9\u4F24\u5BB3\u3002",
      guohe_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u6709\u724C\u7684\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3002\u4F60\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u5F03\u7F6E\u5176\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u724C\u3002\u2461\u89C2\u770B\u5176\u624B\u724C\u5E76\u5F03\u7F6E\u5176\u4E2D\u7684\u4E00\u5F20\u3002",
      shunshou_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u8DDD\u79BB\u4E3A1\u4E14\u6709\u724C\u7684\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3002\u4F60\u83B7\u5F97\u5176\u7684\u4E00\u5F20\u724C\u3002"
    },
    translate: {
      zhu: "\u5148",
      fan: "\u540E",
      zhu2: "\u5148\u624B",
      fan2: "\u540E\u624B",
      normal2: "\u65B01v1",
      changban2: "\u8840\u6218\u957F\u5742\u5761",
      dianjiang2: "\u70B9\u5C06\u5355\u6311",
      wuxianhuoli2: "\u65E0\u9650\u706B\u529B",
      wuxianhuoli_weisuoyuwei: "\u4E3A\u6240\u6B32\u4E3A",
      wuxianhuoli_weisuoyuwei_info: "\u2460\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002\u2461\u4F60\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\u3002",
      wuxianhuoli_duoduoyishan: "\u591A\u591A\u76CA\u5584",
      wuxianhuoli_duoduoyishan_info: "\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
      wuxianhuoli_xushidaifa: "\u84C4\u52BF\u5F85\u53D1",
      wuxianhuoli_xushidaifa_info: "\u5F53\u4F60\u4E8E\u4E00\u56DE\u5408\u9996\u6B21\u9020\u6210\u6E20\u9053\u4E3A\u3010\u6740\u3011\u7684\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+1\u3002",
      wuxianhuoli_liuanhuaming: "\u67F3\u6697\u82B1\u660E",
      wuxianhuoli_liuanhuaming_info: "\u6BCF\u56DE\u5408\u9650\u4E24\u6B21\u3002\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u5931\u53BB\u724C\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
      wuxianhuoli_mianmianjudao: "\u9762\u9762\u4FF1\u5230",
      wuxianhuoli_mianmianjudao_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u57FA\u672C\u724C\u548C\u9526\u56CA\u724C\u5404\u4E00\u5F20\u3002",
      wanrong: "\u5A49\u5BB9",
      wanrong_info: "\u5F53\u4F60\u6210\u4E3A\u3010\u6740\u3011\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u3002",
      "#wanrong1": "\u72C2\u8702\u6D6A\u8776\uFF0C\u4F11\u60F3\u5F97\u901E\uFF01",
      "#wanrong2": "\u65E0\u793C\u4E4B\u5F92\uFF0C\u901F\u901F\u9000\u4E0B\u3002",
      sgzhiheng: "\u5236\u8861",
      sgzhiheng_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u81F3\u591A\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u6478\u7B49\u91CF\u7684\u724C\u3002",
      xiechan: "\u631F\u7F20",
      xiechan_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u548C\u5BF9\u624B\u62FC\u70B9\u3002\u7136\u540E\u8D62\u7684\u89D2\u8272\u89C6\u4E3A\u5BF9\u6CA1\u8D62\u7684\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011\u3002",
      "#xiechan1": "\u4F11\u8D70\uFF01\u4F60\u6211\u4ECA\u65E5\u5B9A\u8981\u5206\u4E2A\u80DC\u8D1F\uFF01",
      "#xiechan2": "\u4E0D\u662F\u4F60\u6B7B\uFF0C\u4FBF\u662F\u6211\u4EA1\uFF01",
      huwei: "\u864E\u5A01",
      huwei_info: "\u5F53\u4F60\u767B\u573A\u65F6\uFF0C\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6C34\u6DF9\u4E03\u519B\u3011\u3002",
      "#huwei1": "\u4F20\u4EE4\uFF0C\u53D1\u52A8\u6C34\u8BA1\uFF01",
      "#huwei2": "\u6765\u4EBA\uFF0C\u5F15\u6C34\u5BF9\u654C\uFF01",
      sgliegong: "\u70C8\u5F13",
      sgliegong_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u82E5\u5BF9\u624B\u7684\u624B\u724C\u6570\u5927\u4E8E\u7B49\u4E8E\u4F60\u7684\u4F53\u529B\u503C\uFF0C\u4F60\u53EF\u4EE4\u6B64\u3010\u6740\u3011\u4E0D\u53EF\u88AB\u3010\u95EA\u3011\u54CD\u5E94\u3002",
      sgkuanggu: "\u72C2\u9AA8",
      sgkuanggu_info: "\u5F53\u4F60\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u5DF2\u53D7\u4F24\uFF0C\u4F60\u53EF\u4EE5\u8FDB\u884C\u5224\u5B9A\uFF1A\u82E5\u7ED3\u679C\u4E3A\u9ED1\u8272\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      suzi: "\u8083\u8D44",
      "#suzi1": "\u6765\u6765\u6765\uFF01\u6E05\u70B9\u7F34\u83B7\uFF01\u54C8\u54C8\u54C8\uFF01",
      "#suzi2": "\u62A2\u593A\u8D44\u6750\uFF0C\u5FEB\uFF0C\u5FEB\uFF0C\u5FEB\uFF01",
      cangji: "\u85CF\u673A",
      cangji_info: "\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u88C5\u5907\u533A\u5185\u7684\u6240\u6709\u724C\u79FB\u52A8\u5230\u6E38\u620F\u5916\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u7684\u4E0B\u4E00\u540D\u89D2\u8272\u767B\u573A\u65F6\uFF0C\u4F60\u5C06\u8FD9\u4E9B\u724C\u7F6E\u5165\u4F60\u7684\u88C5\u5907\u533A\u3002",
      "#cangji1": "\u4E7E\u5764\u4E4B\u9053\uFF0C\u6211\u4E5F\u7565\u77E5\u4E00\u4E8C\u3002",
      "#cangji2": "\u806A\u6167\u4E4B\u4EBA\uFF0C\u81EA\u6709\u85CF\u5DE7\u4E4B\u8BA1\u3002",
      sgrenwang: "\u4EC1\u671B",
      sgrenwang_info: "\u5F53\u4F60\u4E8E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u5185\u6210\u4E3A\u8BE5\u89D2\u8272\u4F7F\u7528\u7684\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u7684\u76EE\u6807\u540E\uFF0C\u82E5\u6B64\u724C\u4E0D\u662F\u5176\u672C\u9636\u6BB5\u5185\u5BF9\u4F60\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\uFF0C\u5219\u4F60\u53EF\u4EE5\u5F03\u7F6E\u8BE5\u89D2\u8272\u7684\u4E00\u5F20\u724C\u3002",
      "#sgrenwang1": "\u6C11\u5FC3\uFF0C\u5C31\u662F\u6700\u597D\u7684\u6B66\u5668\uFF01",
      "#sgrenwang2": "\u4EC1\u5FB7\u4E4B\u4E16\uFF0C\u5C82\u80FD\u6BC1\u4E8E\u4F60\u624B\uFF01",
      sgduanliang: "\u65AD\u7CAE",
      sgduanliang_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u5185\u4F7F\u7528\u724C\u6307\u5B9A\u8FC7\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\uFF0C\u5219\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u57FA\u672C\u724C\u6216\u88C5\u5907\u724C\u5F53\u505A\u3010\u5175\u7CAE\u5BF8\u65AD\u3011\u4F7F\u7528\u3002",
      sgqingguo: "\u503E\u56FD",
      sgqingguo_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u88C5\u5907\u533A\u5185\u7684\u724C\u5F53\u505A\u3010\u95EA\u3011\u4F7F\u7528\u6216\u6253\u51FA\u3002",
      pianyi: "\u7FE9\u4EEA",
      pianyi_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4E8E\u5BF9\u624B\u7684\u56DE\u5408\u5185\u767B\u573A\u65F6\uFF0C\u4F60\u7ED3\u675F\u6B64\u56DE\u5408\u3002",
      "#pianyi1": "\u5475\u5475\uFF0C\u4E0D\u80FD\u52A8\u4E86\u5427~",
      "#pianyi2": "\u5C06\u519B\uFF0C\u770B\u5446\u4E86\u4E48~",
      sgxiaoji: "\u67AD\u59EC",
      sgxiaoji_info: "\u5F53\u4F60\u5931\u53BB\u4E00\u5F20\u88C5\u5907\u533A\u5185\u7684\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E24\u5F20\u724C\u6216\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      "#sgxiaoji1": "\u4F60\u53EF\u8981\u770B\u597D\u4E86\uFF01",
      "#sgxiaoji2": "\u8C01\u8BF4\u5973\u5B50\u4E0D\u5982\u7537\uFF01",
      yinli: "\u59FB\u793C",
      yinli_info: "\u5176\u4ED6\u89D2\u8272\u7684\u88C5\u5907\u724C\u4E8E\u5176\u56DE\u5408\u5185\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E4B\u3002",
      shenju: "\u614E\u62D2",
      shenju_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u624B\u724C\u4E0A\u9650+X\uFF08X\u4E3A\u4F60\u5BF9\u624B\u7684\u4F53\u529B\u503C\uFF09\u3002",
      "#shenju1": "\u8C28\u614E\u4E3A\u5999\u3002",
      "#shenju2": "\u65F6\u673A\u672A\u5230\u3002",
      puji: "\u666E\u6D4E",
      puji_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4F60\u4E0E\u5BF9\u624B\u5404\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u88AB\u5F03\u7F6E\u9ED1\u6843\u724C\u7684\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\u3002"
    },
    help: {
      \u8840\u6218\u957F\u5742: '<div style="margin:10px">\u6E38\u620F\u89C4\u5219</div><ul style="margin-top:0"><li>\u9009\u5C06\u9636\u6BB5<br>\u53CC\u65B9\u5728\u6E38\u620F\u5F00\u59CB\u65F6\u7531\u7CFB\u7EDF\u968F\u673A\u5206\u914D\u8EAB\u4EFD\u3002\u5206\u914D\u5230\u5148\u624B\u8EAB\u4EFD\u7684\u73A9\u5BB6\u4F18\u5148\u51FA\u724C\uFF0C\u5206\u914D\u5230\u540E\u624B\u8EAB\u4EFD\u7684\u73A9\u5BB6\u4F18\u5148\u9009\u5C06\u3002<br>\u53CC\u65B9\u5404\u81EA\u968F\u673A\u83B7\u5F973\u540D\u6697\u7F6E\u6B66\u5C06\uFF0C\u540C\u65F6\u4ECE\u5C06\u6C60\u4E2D\u968F\u673A\u9009\u51FA6\u540D\u660E\u7F6E\u6B66\u5C06\uFF0C\u7531\u540E\u624B\u73A9\u5BB6\u5F00\u59CB\uFF0C\u6309\u7167\u4E00\u6B211\u5F20-2\u5F20-2\u5F20-1\u5F20\u7684\u987A\u5E8F\uFF0C\u8F6E\u6D41\u9009\u62E9\u83B7\u5F97\u660E\u7F6E\u6B66\u5C06\u3002\u4E4B\u540E\u53CC\u65B9\u5404\u4ECE\u81EA\u5DF1\u76846\u540D\u6B66\u5C06\u4E2D\u9009\u62E92\u540D\u5206\u522B\u4F5C\u4E3A\u4E3B\u5C06\u548C\u526F\u5C06\u8FDB\u884C\u6E38\u620F\u3002<li>\u80DC\u5229\u6761\u4EF6<br>\u5BF9\u65B9\u6B7B\u4EA1\u3002<li>\u53CC\u5C06\u89C4\u5219<br>\u53CC\u5C06\u4E3B\u5C06\u51B3\u5B9A\u89D2\u8272\u7684\u6027\u522B\u548C\u52BF\u529B\uFF0C\u4F53\u529B\u4E0A\u9650\u4E3A\u4E3B\u526F\u5C06\u4F53\u529B\u4E0A\u9650\u7684\u5E73\u5747\u503C\uFF0C\u5411\u4E0B\u53D6\u6574\u3002\u4F53\u529B\u4E0A\u9650\u4E3A3\u7684\u89D2\u8272\u53EF\u5728\u6E38\u620F\u5F00\u59CB\u540E\u66F4\u6362\u4E00\u6B21\u8D77\u59CB\u624B\u724C\u3002<li>\u724C\u5806<br>\u724C\u5806\u4E2D\u79FB\u9664\u3010\u6728\u725B\u6D41\u9A6C\u3011\u3010\u95EA\u7535\u3011\uFF0C\u2663\u82B1\u8272\u7684\u3010\u85E4\u7532\u3011\u548C\u3010\u65E0\u61C8\u53EF\u51FB \u2666\uFE0FQ\u3011\uFE0F</ul>',
      \u65E0\u9650\u706B\u529B: '<div style="margin:10px">1\uFF561\u706B\u529B\u5168\u5F00\u6A21\u5F0F</div><ul style="margin-top:0">\uFF08\u6765\u81EA\u4E09\u56FD\u6740\u56FD\u9645\u670D\uFF09<li>\u6240\u6709\u89D2\u8272\u7684\u521D\u59CB\u4F53\u529B\u503C\u548C\u4F53\u529B\u4E0A\u9650\u5747\u4E3A10\uFF0C\u62A4\u7532\u5747\u4E3A0<li>\u6BCF\u5C40\u6E38\u620F\u4F1A\u6709\u4E00\u4E2A\u56FA\u5B9A\u7684Buff\u548C\u4E00\u4E2A\u968F\u673A\u7684Buff\uFF0C\u5BF9\u6240\u6709\u89D2\u8272\u751F\u6548<li>\u6E38\u620F\u5168\u7A0B\u4F1A\u6709\u4E24\u4E2A\u4EFB\u52A1\uFF0C\u5206\u522B\u4E3A\u201C\u6240\u6709\u89D2\u8272\u9020\u62103\u70B9\u4F24\u5BB3\u201D\u548C\u201C\u6240\u6709\u89D2\u8272\u9020\u62105\u70B9\u4F24\u5BB3\u201D\uFF0C\u5728\u4EFB\u52A1\u4E00\u5B8C\u6210\u540E\u624D\u4F1A\u89E3\u9501\u4EFB\u52A1\u4E8C\u3002<br>\u6BCF\u5F53\u4EFB\u52A1\u5B8C\u6210\u65F6\uFF0C\u7CFB\u7EDF\u4F1A\u53D1\u653E\u5956\u52B1\uFF1A\u6240\u6709\u89D2\u8272\u89C2\u770B\u4E09\u4E2A\u968F\u673A\u7684\u6280\u80FD\u5E76\u83B7\u5F97\u5176\u4E2D\u4E00\u4E2A\uFF08\u6BCF\u540D\u89D2\u8272\u6BCF\u5C40\u6709\u4E00\u6B21\u5237\u65B0\u7684\u673A\u4F1A\uFF09\uFF0C\u7136\u540E\u6478\u4E24\u5F20\u724C\u3002'
    }
  };
};
export {
  single_default as default,
  type
};
