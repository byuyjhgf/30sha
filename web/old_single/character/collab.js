import { game, get, _status, lib, ui, ai } from "noname";
const characters = {
  ol_chitu: {
    sex: "female",
    group: "shu",
    hp: 4,
    skills: [],
    names: "null|null",
    isUnseen: true
  },
  ol_le_menghuo: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: [],
    groupBorder: "qun",
    isUnseen: true
  },
  ol_niuma: {
    sex: "male",
    group: "shen",
    hp: 4,
    skills: ["oldianbu", "oljuhun"],
    names: "null|null-null|null"
  },
  xiangxue_liushan: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["xiangxue", "zhiyong"]
  },
  haoxue_lvmeng: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["haoxue", "qiongshe"]
  },
  boxue_caochong: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["boxue", "zhizhong"]
  },
  natu_guanyu: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["natuyi"]
  },
  natu_zhugeliang: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["natuxing", "natufu"],
    names: "\u8BF8\u845B|\u4EAE",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  natu_zhaoyun: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["natulie", "natuheng"]
  },
  ol_le_caopi: {
    sex: "male",
    group: "wei",
    hp: 2,
    maxHp: 4,
    skills: ["olweidai", "olliangzi"]
  },
  tw_dm_zhouyu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["twjuyan", "twlihuo", "yingjian", "yiran"]
  },
  ol_re_nianshou: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olsuizhong", "olnianyi", "dchuace", "olfuyou"]
  },
  ol_le_zhugeliang: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["oljiangwu", "olxinghan"],
    names: "\u8BF8\u845B|\u4EAE",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  meituizhishen: {
    sex: "male",
    group: "shen",
    hp: 3,
    skills: ["dcshentui", "dcxurui"],
    names: "null|null"
  },
  gongbaiwan: {
    sex: "female",
    group: "qun",
    hp: 4,
    skills: ["dchaoshi"]
  },
  nizhuanzhishen: {
    sex: "male",
    group: "shen",
    hp: 4,
    maxHp: 5,
    skills: ["dcfanzhuan", "dcniyun"],
    names: "null|null"
  },
  shuimianzhishen: {
    sex: "male",
    group: "shen",
    hp: 3,
    skills: ["dckeshui"],
    names: "null|null"
  },
  bianhuanzhishen: {
    sex: "male",
    group: "shen",
    hp: 3,
    skills: ["dcbaibian"],
    names: "null|null"
  },
  juezezhishen: {
    sex: "female",
    group: "shen",
    hp: 4,
    skills: ["dchuibian"],
    names: "null|null"
  },
  weiquzhishen: {
    sex: "female",
    group: "shen",
    hp: 3,
    skills: ["dcweiqu"],
    names: "null|null"
  },
  keaizhishen: {
    sex: "female",
    group: "shen",
    hp: 3,
    skills: ["dcmaimeng"],
    names: "null|null"
  },
  tizhongzhishen: {
    sex: "female",
    group: "shen",
    hp: 5,
    skills: ["dcgunyuan", "dczuandai"],
    names: "null|null"
  },
  mb_chitu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["mbjunkui", "mbchiyuan"]
  },
  mb_jueying: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["mbjiguan", "mbzhengpeng"]
  },
  mb_dilu: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["mbjiguan", "mbyuetan"]
  },
  mb_muniu: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["mbshezi", "mbyixing"]
  },
  jm_yuanshu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["mbjimi", "mbmaodie"]
  },
  tw_dm_quyi: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["retieji", "dmchongqi", "dmfanquan"]
  },
  ol_le_caohong: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["olmojin", "oldingbao"]
  },
  ol_le_liushan: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["oltuoquan", "olxianglv", "olanle", "oldianzan"]
  },
  you_zhugeliang: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["dcyingyou"]
  },
  bigsb_dengai: {
    sex: "male",
    group: "wei",
    hp: 3,
    maxHp: 5,
    skills: ["olandu", "olqiqi"]
  },
  wild_liru: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olhuaquan", "olsanou"]
  },
  ren_jiangwei: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["renhuoluan", "renguxing"]
  },
  ren_dengai: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["renneyan", "renqianyao"]
  },
  strong_caochong: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["strongduanti", "stronglianwu", "olchengxiang"]
  },
  taipingsangong: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["oltiangong", "oldigong", "olrengong"],
    names: "\u5F20|\u89D2-\u5F20|\u5B9D-\u5F20|\u6881"
  },
  yuanshaoyuanshu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dclieti", "dcshigong", "dcluankui"],
    names: "\u8881|\u7ECD-\u8881|\u672F"
  },
  tianji: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcweiji", "dcsaima"]
  },
  ol_xiahouen: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["olyinfeng", "olfulu"],
    names: "\u590F\u4FAF|\u6069"
  },
  hanshiwuhu: {
    sex: "male",
    group: "wei",
    hp: 5,
    skills: ["oljuejue", "olpimi"],
    initFilters: ["noZhuHp"],
    names: "\u97E9|\u5FB7\u200C-\u97E9|\u745B-\u97E9|\u7476-\u97E9|\u743C-\u97E9|\u742A"
  },
  shi_cenhun: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["dcxinggong", "dcbaoshi"],
    names: "\u5C91|\u660F"
  },
  ol_zishu: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["olzishu"]
  },
  ol_chouniu: {
    sex: "male",
    group: "qun",
    hp: 1,
    maxHp: 5,
    skills: ["olchouniu"]
  },
  ol_yinhu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olyinhu"]
  },
  ol_maotu: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["olmaotu"]
  },
  ol_chenlong: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olchenlong"]
  },
  ol_sishe: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["olsishe"]
  },
  ol_wuma: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olwuma"]
  },
  ol_weiyang: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["olweiyang"]
  },
  ol_shenhou: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["olshenhou"]
  },
  ol_youji: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["olyouji"]
  },
  ol_xugou: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olxugou"]
  },
  ol_haizhu: {
    sex: "male",
    group: "qun",
    hp: 5,
    skills: ["olhaizhu"]
  },
  ol_nianshou: {
    sex: "male",
    group: "shen",
    hp: 4,
    skills: ["olsuichong", "olshouhun"]
  },
  ol_jsrg_lvbu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olfengzhu", "olyuyu", "ollbzhiji", "oljiejiu"],
    img: "image/character/jsrg_lvbu.jpg",
    names: "\u5415|\u5E03"
  },
  weiqing: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcbeijin"]
  },
  liuxiecaojie: {
    sex: "male",
    group: "qun",
    hp: 2,
    skills: ["dcjuanlv", "dcqixin"],
    names: "\u5218|\u534F-\u66F9|\u8282"
  },
  dc_zhaoyun: {
    sex: "male",
    group: "shen",
    hp: 1,
    skills: ["boss_juejing", "dclonghun", "dczhanjiang"],
    groupInGuozhan: "shu",
    initFilters: ["noZhuHp", "noZhuSkill"]
  },
  dc_sunce: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["dcshuangbi"]
  },
  nezha: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcsantou", "dcfaqi"],
    initFilters: ["noZhuHp"],
    names: "\u674E|\u54EA\u5412"
  },
  dc_caocao: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["dcjianxiong"]
  },
  dc_liubei: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["dcrende"]
  },
  dc_sunquan: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["dczhiheng"]
  },
  zhutiexiong: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcbianzhuang"],
    dieAudios: ["2"]
  },
  xiaoyuehankehan: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dctongliao", "dcwudao"],
    dieAudios: ["3"],
    names: "null|null"
  },
  libai: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dclbjiuxian", "dcshixian"],
    dieAudios: ["2"]
  },
  sunwukong: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcjinjing", "dccibei", "dcruyi"]
  },
  longwang: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dclonggong", "dcsitian"],
    names: "\u6556|\u5E7F"
  },
  taoshen: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcnutao"],
    names: "\u4F0D|\u5B50\u80E5"
  },
  sunyang: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["clbshuijian"]
  },
  yeshiwen: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["clbjisu", "clbshuiyong"]
  },
  sp_jiben: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["spduanzhi", "spduyi"]
  },
  sp_fuhuanghou: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["spcangni", "spmixin"]
  },
  sp_fuwan: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["spfengyin", "spchizhong"]
  },
  old_lingju: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["jieyuan", "fenxin_old"],
    names: "\u5415|null"
  },
  sp_mushun: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["moukui"]
  },
  dc_wuyi: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["dcbenxi"],
    clans: ["\u9648\u7559\u5434\u6C0F"]
  },
  quyuan: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcqiusuo", "dclisao"],
    names: "\u8288|\u539F"
  },
  xin_sunquan: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["dchuiwan", "dchuanli"]
  },
  wuhujiang: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["olhuyi"],
    names: "\u5173|\u7FBD-\u5F20|\u98DE-\u8D75|\u4E91-\u9A6C|\u8D85-\u9EC4|\u5FE0",
    dieAudios: ["5"]
  },
  dc_noname: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcchushan"],
    names: "null|null"
  },
  ol_jsrg_caocao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["oldingxi", "olnengchen", "olhuojie"]
  },
  jiangziya: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["xingzhou", "lieshen"],
    names: "\u59DC|\u5C1A"
  },
  shengongbao: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["zhuzhou", "yaoxian"]
  },
  nanjixianweng: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["xwshoufa", "fuzhao"],
    names: "null|null"
  },
  bozai: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["quanjia"],
    names: "\u8004|\u800B"
  },
  xiangjiaoduanwu: {
    sex: "female",
    group: "qun",
    hp: 4,
    skills: ["xuyuan", "xiaomian"],
    names: "\u8004|\u800B"
  }
};
const cards = {
  bachiqionggouyu: {
    fullskin: true,
    type: "equip",
    subtype: "equip5",
    ai: {
      equipValue(card, player) {
        const lose = player.maxHp - player.getHp();
        if (_status.currentPhase !== player) {
          return 4 - lose * 2;
        }
        if (_status.currentPhase) {
          const phase = get.event().getParent("phase");
          const nexts = phase == null ? void 0 : phase.phaseList.slice(phase.num);
          if (nexts.includes("phaseUse") && !player.isDamaged()) {
            return 2;
          }
        }
        return 0;
      }
    },
    skills: ["bachiqionggouyu_skill"]
  },
  bazhijing: {
    fullskin: true,
    type: "equip",
    subtype: "equip2",
    async onLose({ player }) {
      player.unmarkAuto("bazhing", player.getStorage("bazhijing"));
    },
    ai: {
      equipValue(card, player) {
        return 10 - player.getStorage("bazhijing").length;
      }
    },
    skills: ["bazhijing_skill"]
  },
  luoyangchan: {
    fullskin: true,
    type: "equip",
    subtype: "equip1",
    destroy: true,
    derivation: "ol_le_caohong",
    distance: {
      attackFrom: -1
    },
    skills: ["luoyangchan_skill"]
  },
  real_zhuge: {
    derivation: "you_zhugeliang",
    cardimage: "zhuge",
    fullskin: true,
    type: "equip",
    subtype: "equip1",
    distance: {
      attackFrom: -98
    },
    destroy: true,
    ai: {
      order() {
        return get.order({ name: "sha" }) + 0.1;
      },
      equipValue(card, player) {
        if (player._zhuge_temp) {
          return 1;
        }
        player._zhuge_temp = true;
        const result = (() => {
          if (!game.hasPlayer((current) => get.distance(player, current) <= 1 && player.canUse("sha", current) && get.effect(current, { name: "sha" }, player, player) > 0)) {
            return 1;
          }
          if (player.hasSha() && _status.currentPhase === player) {
            if (player.getEquip("zhuge") && player.countUsed("sha") || player.getCardUsable("sha") === 0) {
              return 10;
            }
          }
          const num = player.countCards("h", "sha");
          if (num > 1) {
            return 6 + num;
          }
          return 3 + num;
        })();
        delete player._zhuge_temp;
        return result;
      },
      basic: {
        equipValue: 5
      },
      tag: {
        valueswap: 1
      }
    },
    skills: ["real_zhuge_skill"]
  },
  olhuaquan_heavy: {
    fullskin: true,
    noname: true
  },
  olhuaquan_light: {
    fullskin: true,
    noname: true
  },
  ruyijingubang: {
    fullskin: true,
    derivation: "sunwukong",
    type: "equip",
    subtype: "equip1",
    cardcolor: "heart",
    skills: ["ruyijingubang_skill", "ruyijingubang_effect"],
    equipDelay: false,
    distance: {
      attackFrom: -2,
      attackRange: (card, player) => player.storage.ruyijingubang_skill || 3
    },
    async onEquip({ card, player }) {
      if (!card.storage.ruyijingubang_skill) {
        card.storage.ruyijingubang_skill = 3;
      }
      player.storage.ruyijingubang_skill = card.storage.ruyijingubang_skill;
      player.markSkill("ruyijingubang_skill");
    },
    async onLose({ player }) {
      if (!player.getStat().skill.ruyijingubang_skill) {
        return;
      }
      delete player.getStat().skill.ruyijingubang_skill;
    }
  },
  oljuhun_poker: {
    type: "special",
    enable: false,
    ai: {
      value: 0,
      useful: 0
    }
  }
};
const pinyins = {
  \u5927\u5B9B: ["d\xE0 yu\u0101n"]
};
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
    getCombo(cards2) {
      if (cards2.length >= 2 && cards2.length <= 4 && cards2.every((card) => lib.skill.oljuhun.getRank(card) === lib.skill.oljuhun.getRank(cards2[0]))) {
        return [null, null, "pair", "triple", "bomb"][cards2.length];
      }
      const numbers = cards2.map(lib.skill.oljuhun.getRank).sort((a, b) => a - b);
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
    paintCards(cards2, owner, restoreAtEnd) {
      const oljuhunSuitMap = {
        heart: "spade",
        diamond: "heart",
        spade: "club",
        club: "diamond"
      };
      const data = cards2.map((card) => [card, oljuhunSuitMap[get.suit(card, false)] || get.suit(card, false), get.number(card)]);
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
          const cards2 = [];
          for (const card of trigger.cards || []) {
            if (lib.skill.oljuhun.isPoker(card) && get.position(card, true) === "d") {
              cards2.push(card);
            }
          }
          for (const owner of [...game.players, ...game.dead]) {
            const lost = ((_b = (_a = trigger.getl) == null ? void 0 : _a.call(trigger, owner)) == null ? void 0 : _b.hs) || (trigger.name === "lose" && trigger.player === owner ? trigger.hs || [] : []);
            for (const card of lost) {
              if (lib.skill.oljuhun.isPoker(card)) {
                cards2.push(card);
              }
            }
            if (trigger.name === "phase" && owner === trigger.player) {
              for (const card of owner.getCards("h")) {
                if (lib.skill.oljuhun.isPoker(card) && card._oljuhunEnd) {
                  cards2.push(card);
                }
              }
            }
          }
          if (cards2.length) {
            game.broadcastAll(
              (cards3) => {
                const displayed = Array.from(document.querySelectorAll(".card.oljuhun"));
                for (const card of cards3) {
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
              [...new Set(cards2)]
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
            const { cards: cards2 } = event.result;
            player2.addTempSkill("boxue_round", "roundStart");
            event.result.cards = [];
            await player2.modedDiscard({ cards: cards2 });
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
          const cards2 = ((_a = ui.selected.buttons) != null ? _a : []).map((button2) => button2.link);
          const card = button.link;
          const numx = cards2.reduce((sum, card2) => {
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
        const cards2 = result.links;
        if (cards2.length) {
          await player.gain({ cards: cards2, animate: "gain2" });
        }
        const numx = cards2.reduce((sum, card) => {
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
      let cards2 = get.cards(8, true);
      await player.showCards(cards2, `${get.translation(player)}\u53D1\u52A8\u4E86\u3016${get.translation(event.name)}\u3017`, true).set("delay_time", 4);
      cards2 = cards2.filter((card) => get.info(event.name).isPrime(get.number(card)));
      if (cards2.length) {
        await player.gain({ cards: cards2, animate: "gain2" });
        player.addMark(event.name, cards2.length, false);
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
      const { cards: cards2 } = event.result;
      const num = (_a = cards2 == null ? void 0 : cards2.length) != null ? _a : 0;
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
        if (cards2 == null ? void 0 : cards2.length) {
          await player.modedDiscard({ cards: cards2 });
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
      Math.min(5, player.countHistory("useSkill", (evt) => evt.skill == "natulie") + 1);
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
        const cards2 = [];
        for (let i = 0; i < ui.cardPile.childNodes.length; i++) {
          const card = ui.cardPile.childNodes[i];
          if (get.info(event.name).isXing(card) && !cards2.map((card2) => get.name(card2)).includes(card.name)) {
            cards2.push(card);
          }
        }
        if (cards2.length) {
          await player.gain({ cards: cards2, animate: "draw", gaintag: [event.name] });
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
        const cards2 = [card];
        if (Array.isArray(card.cards)) {
          cards2.addArray(card.cards);
        }
        if (cards2 == null ? void 0 : cards2.some((card2) => card2.hasGaintag("natuxing"))) {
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
            const cards2 = result2.cards;
            cardx.addArray(cards2);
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
              cards: cards2,
              targets: [target]
            } = result;
            player.addGaintag(cards2, "qiaoli_given");
            const id = target.playerid;
            (_d = given_map[id]) != null ? _d : given_map[id] = [];
            given_map[id].addArray(cards2);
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
            const cards2 = [card];
            if (Array.isArray(card.cards)) {
              cards2.addArray(card.cards);
            }
            if (cards2.length) {
              if (cards2.map((card2) => get.color(card2)).unique().containsSome(...player.getStorage("natuyi_nouse"))) {
                return false;
              }
            }
          },
          cardSavable(card, player) {
            const cards2 = [card];
            if (Array.isArray(card.cards)) {
              cards2.addArray(card.cards);
            }
            if (cards2.length) {
              if (cards2.map((card2) => get.color(card2)).unique().containsSome(...player.getStorage("natuyi_nouse"))) {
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
            const solver = solve(resolve);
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
      const cards2 = player.getExpansions(event.name);
      await player.gain(cards2, "gain2");
      player.insertPhase();
    },
    intro: {
      markcount(storage, player, skill) {
        const cards2 = player.getExpansions(skill);
        return cards2.reduce((num, card) => {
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
          const { cards: cards2 } = await player.chooseCard("he", "\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A", true).forResult();
          const next = player.addToExpansion(cards2, "give", player);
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
      let cards2 = [];
      await game.doAsyncInOrder(
        event.targets,
        async (target, index) => {
          if (index > 0 && cards2.length == 0) {
            return;
          }
          let result = await player.choosePlayerCard("h", target, true).forResult();
          if (result.bool) {
            cards2.push(result.cards[0]);
          }
        },
        () => 0
      );
      if (cards2.length > 1) {
        let bool = get.color(cards2[0]) == get.color(cards2[1]);
        let result = await player.chooseControl(["\u4E00\u6837", "\u4E0D\u4E00\u6837"]).set("prompt", "\u731C\u6D4B\u4E24\u5F20\u724C\u989C\u8272\u662F\u5426\u4E00\u6837").forResult();
        if (result.control == "\u4E00\u6837" && bool || result.control == "\u4E0D\u4E00\u6837" && !bool) {
          (_a = get.owner(cards2[0])) == null ? void 0 : _a.$giveAuto(cards2[0], player);
          (_b = get.owner(cards2[1])) == null ? void 0 : _b.$giveAuto(cards2[1], player);
          await player.gain(cards2);
          await player.showCards(cards2);
        } else {
          player.tempBanSkill(event.name);
          await game.loseAsync({
            lose_list: [
              [event.targets[0], [cards2[0]]],
              [event.targets[1], [cards2[1]]]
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
        let cards2 = player.getCards("e");
        await player.modedDiscard(cards2);
        game.log(trigger.card, "\u88AB\u65E0\u6548\u4E86");
        trigger.getParent().all_excluded = true;
        player.addTempSkill("dcweiqu_e");
      } else {
        let cards2 = player.getCards("h");
        const result = await player.modedDiscard(cards2).forResult();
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
      const cards2 = ["cardPile", "discardPile"].flatMap((pos) => Array.from(ui[pos].childNodes));
      const filter = (card) => ["equip3", "equip4", "equip6"].includes(get.subtype(card));
      const cardx = cards2.filter(filter);
      if (cardx.length) {
        await game.cardsGotoSpecial(cardx);
        game.log(cardx, "\u88AB\u79FB\u51FA\u4E86\u6E38\u620F");
      }
      for (const target of game.filterPlayer()) {
        const cards3 = target.getCards("hej", filter);
        if (cards3.length) {
          target.$throw(cards3, 1e3);
          game.log(cards3, "\u88AB\u79FB\u51FA\u4E86\u6E38\u620F");
          await target.lose(cards3, ui.special);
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
      const cards2 = ["cardPile", "discardPile"].map((pos) => Array.from(ui[pos].childNodes)).flat();
      const filter = (card) => ["equip3", "equip4"].includes(get.subtype(card));
      const cardx = cards2.filter(filter);
      if (cardx.length) {
        await game.cardsGotoSpecial(cardx);
        game.log(cardx, "\u88AB\u79FB\u51FA\u4E86\u6E38\u620F");
      }
      for (const target of game.filterPlayer()) {
        const cards3 = target.getCards("hej", filter);
        if (cards3.length) {
          target.$throw(cards3, 1e3);
          game.log(cards3, "\u88AB\u79FB\u51FA\u4E86\u6E38\u620F");
          await target.lose(cards3, ui.special);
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
        let cards2 = [];
        for (let type of ["basic", "trick", "equip"]) {
          const card = get.discardPile((card2) => get.type2(card2) == type);
          if (card) {
            cards2.push(card);
          }
        }
        if (cards2.length) {
          await player.gain(cards2, "gain2");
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
        cards: cards2
      } = event;
      if (cards2 == null ? void 0 : cards2.length) {
        await player.give(cards2, target);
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
      const cards2 = player.getExpansions(event.name);
      if (cards2 == null ? void 0 : cards2.length) {
        await player.loseToDiscardpile(cards2);
        await player.draw(cards2.length);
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
      const cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile(cards2);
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
          const cards2 = player.getExpansions("mbyixing");
          player.addAdditionalSkill("mbyixing", get.skillsFromEquips(cards2));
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
          const cards2 = [];
          const list = [[], []];
          const hs = map.get(target);
          while (cards2.length < hs.length) {
            const card = get.cardPile((card2) => ["tao", "jiu"].includes(get.name(card2)) && !cards2.includes(card2));
            if (card) {
              cards2.push(card);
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
          if (cards2.length) {
            target._start_cards = target.getCards("h").concat(cards2);
            return target.gain(cards2, "draw").set("delay", false);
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
        const cards2 = lib.cardPack[pack].filter((card) => {
          if (card.destroy) {
            return false;
          }
          return pack != "mode_boss_card" || card.type == "equip";
        });
        list.addArray(cards2);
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
          const cards2 = lib.cardPack[pack].filter((card) => {
            const info = lib.card[card];
            if (info.destroy) {
              return false;
            }
            return pack != "mode_boss_card" || info.type == "equip";
          });
          list2.addArray(cards2);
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
        const cards2 = player.getCards("e", (cardx) => get.name(cardx) == "luoyangchan");
        if (cards2.every((cardx) => cardx == card)) {
          return false;
        }
      }
      return get.color(card, player) == "black" && lib.filter.cardDiscardable(card, player, "luoyangchan_skill");
    },
    filter(event, player) {
      return player.countCards("he", (card) => {
        if (!player.hasSkill("luoyangchan_skill", null, false)) {
          const cards2 = player.getCards("e", (cardx) => get.name(cardx) == "luoyangchan");
          if (cards2.every((cardx) => cardx == card)) {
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
      const cards2 = player.getCards("h");
      await player.loseToDiscardpile(cards2);
      await player.draw(cards2.length);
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
        const cards3 = player.getExpansions(event.name).randomGets(trigger.fuchens.length);
        if (cards3.length) {
          await player.gain(cards3, "gain2");
        }
        return;
      }
      const cards2 = [];
      while (true) {
        const card = get.cardPile2((card2) => get.type(card2) == "basic" && cards2.every((cardx) => cardx.name != card2.name));
        if (card) {
          cards2.add(card);
        } else {
          break;
        }
      }
      const next = player.addToExpansion(cards2, "gain2");
      next.gaintag.add(event.name);
      await next;
    },
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      const cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile(cards2);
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
        var cards2 = player.getCards("e", (card2) => get.name(card2) == "zhuge");
        if (card.name === "sha") {
          if (!cards2.length || player.hasSkill("real_zhuge_skill", null, false) || cards2.some((card2) => card2 !== _status.zhuge_temp && !ui.selected.cards.includes(card2))) {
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
        var cards2 = player.getCards("e", (card2) => get.name(card2) == "real_zhuge");
        if (card && cards2.includes(card)) {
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
      const trueName = actualCardName.has(name) ? actualCardName.get(name) : name, pinyins2 = get.pinyin(trueName);
      if (!pinyins2.length) {
        return false;
      }
      const check = (pinyin) => {
        const yunmu = get.yunmu(pinyin);
        if (!(yunmu == null ? void 0 : yunmu.length)) {
          return false;
        }
        return yunmu.split("").containsSome("\u0101", "\u0113", "\u012B", "\u014D", "\u016B", "\u01D6");
      };
      return check(pinyins2[0]) || check(pinyins2[pinyins2.length - 1]);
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
      const cards2 = game.filterPlayer((current) => current != player).reduce((cards3, current) => {
        return [...cards3, ...current.getCards("h", (card) => get.info(event.skill).isYinping(card))];
      }, []);
      if (cards2 == null ? void 0 : cards2.length) {
        const card = cards2.randomGet();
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
        initTag(player, skill, cards2) {
          cards2 = cards2.filter((card) => {
            return get.info("olandu").isYinping(card) && !card.hasGaintag(skill);
          });
          if (cards2 == null ? void 0 : cards2.length) {
            player.addGaintag(cards2, skill);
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
          const cards2 = trigger.name == "gameDraw" ? player.getCards("h") : trigger.getg(player);
          get.info(event.skill).initTag(player, event.skill, cards2);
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
      const num = game.roundNumber, cards2 = player.getStorage("renhuoluan");
      if (typeof num != "number" || num <= 0) {
        return false;
      }
      return cards2 && get.itemtype(cards2) == "cards";
    },
    prompt2(event, player) {
      const num = Math.min(3, game.roundNumber), cards2 = player.getStorage("renhuoluan");
      let str = "\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\uFF1A";
      if (num >= 1) {
        str += get.translation(cards2);
      }
      if (num >= 2) {
        const list = cards2.map((card) => `${get.translation(get.suit(card))}${get.translation(get.number(card))}`).toUniqued();
        str += `\uFF1B\u70B9\u6570\u82B1\u8272\u7EC4\u5408\u4E3A${list.join("\u3001")}\u7684\u6240\u6709\u724C`;
      }
      if (num >= 3) {
        const list = cards2.map((card) => get.translation(get.name(card))).toUniqued();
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
        (cardx, card, cards3) => {
          if (cards3.includes(cardx) || cards3.filter((cardxx) => get.name(cardxx) == get.name(cardx)).length >= 5) {
            return false;
          }
          return cardx == card;
        },
        (cardx, card, cards3) => {
          if (cards3.includes(cardx) || cards3.filter((cardxx) => get.name(cardxx) == get.name(cardx)).length >= 5) {
            return false;
          }
          return get.number(cardx) == get.number(card) && get.suit(cardx) == get.suit(card);
        },
        (cardx, card, cards3) => {
          if (cards3.includes(cardx) || cards3.filter((cardxx) => get.name(cardxx) == get.name(cardx)).length >= 5) {
            return false;
          }
          return get.name(cardx) == get.name(card);
        }
      ];
      let count = 0;
      const cards2 = [];
      while (count < num) {
        for (let card of cardsx) {
          while (true) {
            const cardx = get.cardPile((cardx2) => filter[count](cardx2, card, cards2), null, "bottom");
            if (cardx) {
              cards2.push(cardx);
            } else {
              break;
            }
          }
        }
        count++;
      }
      if (cards2.length) {
        await player.gain(cards2, "gain2");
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
      trigger.gaintag[me.playerid] = (num, cards2) => {
        const numy = Math.ceil(num / 2);
        return [
          [cards2.slice(0, numy), "yuanshaoyuanshu_shu"],
          [cards2.slice(numy, num), "yuanshaoyuanshu_shao"]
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
      const cards2 = event.cards, name = trigger.name;
      await player.discard(cards2);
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
        const cards2 = (_a = event.getg) == null ? void 0 : _a.call(event, current);
        if (!(cards2 == null ? void 0 : cards2.length)) {
          return false;
        }
        return ((_d = (_c = (_b = event.getl) == null ? void 0 : _b.call(event, player)) == null ? void 0 : _c.hs) == null ? void 0 : _d.some((card) => cards2.includes(card))) && (cards2.some((card) => card.name == "chixueqingfeng") || player.countCards("h", { name: "chixueqingfeng" }));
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
            const cards2 = trigger.getd().filter((card) => card.name == "chixueqingfeng" && get.position(card, true) == "d");
            if (cards2.length) {
              await player.gain(cards2, "gain2");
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
            const cards2 = ui.selected.cards;
            if (!cards2.length) {
              return 0;
            }
            const { name } = cards2[0];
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
      const { cards: cards2, targets } = event;
      if (player == target) {
        const [target2] = targets;
        await player.give(cards2, target2);
        if (target2.countGainableCards(player, "h")) {
          await player.gainPlayerCard(target2, "h", [1, 2], true);
        }
      } else {
        await target.give(cards2, player);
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
      let cards2 = [];
      while (true) {
        const next = game.cardsGotoOrdering(get.cards(cards2.length > 0 ? 1 : 2));
        await next;
        cards2.addArray(next.cards);
        game.log(player, "\u4EAE\u51FA\u4E86", next.cards);
        await player.showCards(get.translation(player) + "\u4EAE\u51FA\u7684\u724C", cards2);
        let numx = cards2.filter((c) => !["tao", "jiu"].includes(get.name(c, player))).reduce((sum, card) => sum + get.cardNameLength(card), 0);
        if (numx > 10) {
          return;
        }
        const result = await player.chooseControlList(get.translation(event.name) + "\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879\uFF08\u5DF2\u4EAE\u51FA\u724C\u540D\u5B57\u6570\u4E4B\u548C\u4E3A" + numx + "\uFF09", ["\u83B7\u5F97" + get.translation(cards2), "\u518D\u4EAE\u51FA\u4E00\u5F20\u724C"], true).set("ai", () => get.event().numx < 7 ? 1 : 0).set("numx", numx).forResult();
        if (result.index == 0) {
          await player.gain(cards2, "gain2");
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
                current.wait(solve(resolve));
              } else {
                const next = get.info("olsuichong").chooseOk(current, eventId);
                const solver = solve(resolve);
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
      const result = skills2.length > 1 ? await winner.chooseButton(["\u5C81\u5D07\uFF1A\u8BF7\u9009\u62E9\u4E00\u4E2A\u751F\u8096\u517D\u6280\u80FD\u4EE4" + get.translation(player) + "\u83B7\u5F97", [skills2.map((skill2) => [skill2, '<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div class="skill">\u3010' + get.translation(skill2) + "\u3011</div><div>" + lib.translate[skill2 + "_info"] + "</div></div>"]), "textbutton"]], true).set("ai", () => 1 + Math.random()).forResult() : { links: skills2 };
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
            const cards2 = (_a = get.itemtype(card) === "card" ? [card] : card.cards) != null ? _a : [];
            if (player.getHp() === 1 && player.hasSkill("dcbeijin_buff")) {
              if (player.hasCard((card2) => card2.hasGaintag("dcbeijin_effect") && !cards2.includes(card2), "h") && !player.hasCard((card2) => player.canSaveCard(card2, player) && !cards2.includes(card2), "hs")) {
                return 0;
              }
            }
            if (cards2.some((card2) => card2.hasGaintag("dcbeijin_effect"))) {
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
      const { cards: cards2, targets } = event;
      await player.discard(cards2);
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
            const { cards: cards2, target } = event;
            await player2.give(cards2, target);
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
      const cards2 = trigger.cards.filterInD("d").filter((card) => get.is.damageCard(card));
      event.result = await player.chooseButton([get.prompt2(event.skill, target), cards2]).set("filterButton", (button) => {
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
      const cards2 = useCardEvent.cards.filterInD("d");
      if (cards2.length) {
        const next = player.addToExpansion(cards2, "gain2");
        next.gaintag.add("oldingxi");
        await next;
      }
    },
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      const cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile(cards2);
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
      const cards2 = player.getExpansions("oldingxi").filter((card2) => card2.name === trigger.card.name);
      const card = cards2.randomGet();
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
          const cards2 = player.getExpansions("oldingxi");
          if (cards2.length) {
            await player.gain(cards2, player, "give");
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
          const cards2 = player.getCards("hs");
          const target = game.filterPlayer((i) => i != player).sort((a, b) => {
            return cards2.filter((j) => player.canUse(j, b, true, true) && get.effect(b, j, player, player) > 0).reduce((sum, card) => {
              return sum + get.effect(b, card, player, player);
            }, 0) - cards2.filter((j) => player.canUse(j, a, true, true) && get.effect(a, j, player, player) > 0).reduce((sum, card) => {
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
            get.player();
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
          const cards2 = get.cards(3, true);
          const { links: gains } = await player.chooseButton(["\u864E\u7FFC\uFF1A\u9009\u62E9\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u724C", cards2], true).set("ai", (button) => get.value(button.link)).forResult();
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
      let characters2 = [];
      for (let i = 0; i < _status.characterlist.length; i++) {
        if (get.character(_status.characterlist[i], 3).some((skill) => {
          return lib.skill[skill] && !lib.skill[skill].charlotte;
        })) {
          characters2.push(_status.characterlist[i]);
          if (characters2.length >= 6) {
            break;
          }
        }
      }
      if (characters2.length < 2) {
        return;
      }
      const first = characters2.slice(0, characters2.length / 2), last = characters2.slice(characters2.length / 2, 6);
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
      const cards2 = Array.from(ui.cardPile.childNodes).slice(0);
      const list = [];
      for (const card of cards2) {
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
          get.event().player;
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
          get.event().player;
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
          let cards2 = player.getCards("hs", (card) => get.tag(card, "damage") && get.effect(target, card, player, player) > 0);
          if (!cards2.length) {
            return 0;
          }
          let cardx = cards2.filter((card) => get.name(card) == "sha");
          cardx.sort((a, b) => get.effect(target, b, player, player) - get.effect(target, a, player, player));
          cardx = cardx.slice(Math.min(cardx.length, player.getCardUsable("sha")), cardx.length);
          cards2.removeArray(cardx);
          return cards2.reduce((sum, card) => {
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
            const pinyins2 = get.pinyin(data.text, false);
            for (let i = 0; i < pinyins2.length - 1; i++) {
              if (pinyins2[i] === "wu" && pinyins2[i + 1] === "yi") {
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
              const voices2 = get.Audio.skill({ skill, name }).textList;
              if (voices2.some((text) => {
                const pinyins2 = get.pinyin(text, false);
                for (let i = 0; i < pinyins2.length - 1; i++) {
                  if (pinyins2[i] === "wu" && pinyins2[i + 1] === "yi") {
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
    viewAs(cards2, player) {
      var name;
      var nature = null;
      switch (get.suit(cards2[0], player)) {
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
      const cards2 = [];
      const targets = game.filterPlayer((target) => {
        return target.countCards("ej", (card) => get.name(card, false) == "qinggang" || get.name(card, get.owner(card)) == "qinggang");
      });
      for (const target of targets) {
        cards2.addArray(target.getCards("ej", (card) => get.name(card, false) == "qinggang" || get.name(card, get.owner(card)) == "qinggang"));
      }
      await player.gain(cards2, "give");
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
            var sum = result2.cards.length;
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
            var cards2 = card.cards, evt = _status.event;
            if (evt.player == target && card.name == "damage" && evt.getParent().type == "card") {
              cards2 = evt.getParent().cards.filterInD();
            }
            if (target.hp <= 1) {
              return;
            }
            if (get.itemtype(cards2) != "cards") {
              return;
            }
            for (var i of cards2) {
              if (get.name(i, target) == "tao") {
                return [1, 2.5 + player.countMark("dcjianxiong") / 2];
              }
            }
            if (get.value(cards2, target) >= 7 - player.countMark("dcjianxiong") / 2 + target.getDamagedHp()) {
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
      var characters2 = list.randomGets(player.storage.dcbianzhuang_inited ? 3 : 2);
      if (!characters2.length) {
        event.finish();
        return;
      }
      var skills2 = characters2.map((i2) => lib.skill.dcbianzhuang.characterMap[i2]);
      const result = await player.chooseControl(skills2).set("dialog", ["\u9009\u62E9\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD\u5E76\u201C\u53D8\u88C5\u201D", [characters2, "character"]]).forResult();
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
          const cards2 = trigger.getl(player).hs;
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
          for (const card of cards2) {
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
          var cards2 = player.getEquips("ruyijingubang");
          return event.cards.some((card) => cards2.includes(card));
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
            const cards2 = player2.getEquips(1);
            for (const card of cards2) {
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
      const cards2 = target.getCards("h").randomGets(num);
      player.clearMark(skill, false);
      if (cards2.length) {
        await player.viewCards(get.translation(target) + "\u7684\u624B\u724C", cards2);
        const shaCards = cards2.filter((card) => {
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
const translates = {
  ol_chitu: "OL\u8D64\u5154",
  ol_chitu_prefix: "OL",
  ol_le_menghuo: "OL\u4E50\u5B5F\u83B7",
  ol_le_menghuo_prefix: "OL\u4E50",
  ol_niuma: "OL\u725B\u5934\u9A6C\u9762",
  ol_niuma_prefix: "OL",
  oldianbu: "\u70B9\u7C3F",
  oldianbu_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u9996\u4E2A\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F97\u5341\u4E09\u5F20\u724C\u3002\u5F53\u4F60\u6BCF\u4E2A\u56DE\u5408\u5185\u9996\u6B21\u6253\u51FA\u4E00\u79CD\u201C\u62D8\u9B42\u201D\u7EC4\u5408\u540E\uFF0C\u4F60\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u65E0\u4E2D\u751F\u6709\u3011\uFF0C\u4E14\u56E0\u6B64\u83B7\u5F97\u7684\u724C\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\u3002\u82E5\u4E3A\u70B8\u5F39\uFF0C\u5237\u65B0\u6B64\u6280\u80FD\u3002",
  oljuhun: "\u62D8\u9B42",
  oljuhun_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u5C06\u4F60\u7684\u624B\u724C\u53D8\u4E3A\u6251\u514B\u724C\uFF08\u4EC5\u70B9\u6570\u53EF\u89C1\uFF0C\u968F\u673A\u8D4B\u4E88\u82B1\u8272\uFF09\uFF0C\u76F4\u5230\u6B64\u56DE\u5408\u7ED3\u675F\u3002\u4F60\u53EF\u6839\u636E\u4EE5\u4E0B\u7EC4\u5408\u6253\u51FA\u6251\u514B\u724C\u5E76\u6267\u884C\u6548\u679C\uFF1A\u5BF9\u5B50\uFF1A\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u57FA\u672C\u724C\uFF08\u4E0D\u8BA1\u5165\u6B21\u6570\uFF09\uFF1B\u4E09\u6761\uFF1A\u83B7\u5F97\u76F8\u90BB\u89D2\u8272\u5404\u4E00\u5F20\u724C\uFF1B\u70B8\u5F39\uFF1A\u9020\u62102\u70B9\u4F24\u5BB3\uFF1B\u987A\u5B50\uFF1A\u4F60\u5C06\u4E00\u540D\u89D2\u8272\u968F\u673A\u4E24\u5F20\u724C\u53D8\u4E3A\u6251\u514B\u724C\u3002",
  xiangxue_liushan: "\u5218\u7985",
  xiangxue_liushan_ab: "\u60F3\u5B66\u5218\u7985",
  xiangxue: "\u60F3\u5B66",
  xiangxue_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u6BCF\u4F7F\u7528\u4E24\u5F20\u672A\u4F7F\u7528\u8FC7\u7684\u724C\u540D\u7684\u724C\uFF0C\u83B7\u5F97\u7B49\u91CF\u4E2A\u201C\u60D8\u201D\u6807\u8BB0\u5E76\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u82E5\u201C\u60D8\u201D\u6570\u4E3A\uFF1A6\uFF0C\u4EA4\u6362\u4E0A\u6587\u4E2D\u7684\u4E24\u4E2A\u6570\u5B57\uFF1B9\uFF0C\u5220\u9664\u4E0A\u6587\u4E2D\u7684\u672A\uFF1B12\uFF0C\u5931\u53BB\u6B64\u6280\u80FD\u3002",
  zhiyong: "\u81F4\u7528",
  zhiyong_info: "\u6BCF\u5C40\u6E38\u620F\u6BCF\u9879\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5F03\u7F6E\u5BF9\u5E94\u6570\u91CF\u5F20\u724C\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u666E\u901A\u3010\u6740\u3011\uFF1A1.\u624B\u724C\u6570\uFF1B2.2\uFF1B3.\u201C\u60D8\u201D\u6570\u3002\u82E5\u5F03\u7F6E\u724C\u6570\u7B49\u4E8E\u5E8F\u53F7\u6570\uFF0C\u6539\u4E3A\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5BF9\u5E94\u6570\u91CF\u5F20\u724C\u6216\u6478\u7B49\u91CF\u5F20\u724C\u3002",
  haoxue_lvmeng: "\u5415\u8499",
  haoxue_lvmeng_ab: "\u597D\u5B66\u5415\u8499",
  haoxue: "\u597D\u5B66",
  haoxue_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4E8E\uFF1A\u51FA\u724C\u9636\u6BB5\u5916\u5F03\u7F6E\u724C\u65F6\uFF0C\u5931\u53BB1\u70B9\u4F53\u529B\uFF1B\u51FA\u724C\u9636\u6BB5\u5185\u83B7\u5F97\u724C\u65F6\uFF0C\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  qiongshe: "\u7A77\u6D89",
  qiongshe_info: "\u82E5\u4EE5\u4E0B\u503C\u4E3A\u8D28\u6570\uFF0C\u4F60\u53EF\u4E8E\u5BF9\u5E94\u65F6\u673A\u4EAE\u51FA\u724C\u5806\u9876\u7684\u516B\u5F20\u724C\uFF0C\u83B7\u5F97\u5176\u4E2D\u70B9\u6570\u4E3A\u8D28\u6570\u7684\u724C\uFF1A\u624B\u724C\u6570\uFF0C\u6478\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF1B\u56E0\u6B64\u83B7\u5F97\u724C\u6570\uFF0C\u51FA\u724C\u9636\u6BB5\uFF1B\u4F53\u529B\u503C\uFF0C\u5F03\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\u3002",
  boxue_caochong: "\u66F9\u51B2",
  boxue_caochong_ab: "\u535A\u5B66\u66F9\u51B2",
  boxue: "\u535A\u5B66",
  boxue_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5F03\u7F6E\u6240\u6709\u5F03\u724C\u5806\u4E2D\u6709\u7684\u724C\u540D\u7684\u624B\u724C\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u5F03\u724C\u5806\u4E2D\u6CA1\u6709\u4E14\u80FD\u6307\u5B9A\u76EE\u6807\u7684\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u3002",
  zhizhong: "\u7F6E\u91CD",
  zhizhong_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u89C2\u770B\u6240\u6709\u5176\u4ED6\u89D2\u8272\u7684\u624B\u724C\uFF0C\u9009\u62E9\u5E76\u83B7\u5F97\u8FD9\u4E9B\u724C\u4E2D\u70B9\u6570\u548C\u5C0F\u4E8E\u7B49\u4E8E\u4F60\u624B\u724C\u7684\u724C\uFF0C\u7136\u540E\u4F60\u5F03\u7F6EX\u5F20\u724C\uFF08X\u4E3A\u672C\u6B21\u83B7\u5F97\u724C\u4E0E\u539F\u624B\u724C\u7684\u70B9\u6570\u548C\u4E4B\u5DEE\uFF09\u3002",
  natu_guanyu: "\u90A3\u5154\u5173\u7FBD",
  natu_guanyu_prefix: "\u90A3\u5154",
  natu_zhugeliang: "\u90A3\u5154\u8BF8\u845B\u4EAE",
  natu_zhugeliang_prefix: "\u90A3\u5154",
  natu_zhaoyun: "\u90A3\u5154\u8D75\u4E91",
  natu_zhaoyun_prefix: "\u90A3\u5154",
  natuyi: "\u4E49",
  natuyi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u81F3\u591A\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u9009\u62E9\u4E00\u9879\uFF1A1.\u5C06\u8FD9\u4E9B\u724C\u5F53\u505A\u65E0\u8DDD\u79BB\u6B21\u6570\u9650\u5236\u7684\u4EFB\u610F\u3010\u6740\u3011\u5BF9\u5176\u4E2D\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u3002\u6B64\u3010\u6740\u3011\u7ED3\u7B97\u4E2D\uFF0C\u5176\u4E0D\u80FD\u4F7F\u7528\u4E0E\u6B64\u3010\u6740\u3011\u8F6C\u5316\u524D\u7684\u724C\u76F8\u540C\u989C\u8272\u7684\u624B\u724C\uFF1B2.\u5C06\u8FD9\u4E9B\u724C\u5206\u914D\u7ED9\u672A\u6210\u4E3A\u76EE\u6807\u7684\u89D2\u8272\uFF0C\u5176\u4F7F\u7528\u56E0\u6B64\u83B7\u5F97\u7684\u9ED1\u8272\u724C\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u76EE\u6807\u672C\u56DE\u5408\u975E\u9501\u5B9A\u6280\u5931\u6548\u3002",
  natuxing: "\u5174",
  natuxing_info: "\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F97\u724C\u5806\u4E2D\u6240\u6709\u724C\u540D\u7684\u80FD\u591F\u6307\u5B9A\u76EE\u6807\u7684\u9526\u56CA\u724C\u5404\u4E00\u5F20\uFF0C\u79F0\u4E3A\u201C\u5174\u201D\uFF08\u4E0D\u53EF\u4F7F\u7528\u6216\u5F03\u7F6E\u4E14\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\uFF09\u3002\u6BCF\u56DE\u5408\u9650X\u6B21\uFF08X\u4E3A\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u4F24\u5BB3\u724C\u6570\uFF09\uFF0C\u4F60\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u968F\u673A\u4EE4\u4E00\u5F20\u201C\u5174\u201D\u53EF\u4F7F\u7528\u3002\u82E5\u4F60\u7684\u624B\u724C\u4E2D\u6CA1\u6709\u4E0D\u53EF\u4F7F\u7528\u7684\u201C\u5174\u201D\uFF0C\u4F60\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u6B21\u6570\u9650\u5236\u4E14\u4E0D\u53EF\u88AB\u54CD\u5E94\u3002",
  natufu: "\u629A",
  natufu_info: `\u4F60\u4F7F\u7528\u9526\u56CA\u724C\u540E\uFF0C\u53EF\u53D1\u52A8\u6B64\u6280\u80FD\u3002\u82E5\u6B64\u724C\uFF1A1.\u4E0E\u4F60\u624B\u724C\u4E2D\u7684\u201C\u5174\u201D\u724C\u540D\u5747\u4E0D\u540C\uFF0C\u4F60\u4EE4\u4F53\u529B\u503C\u552F\u4E00\u6700\u5C0F\u7684\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B2.\u672C\u5C40\u6E38\u620F\u4EC5\u4F60\u4F7F\u7528\u8FC7\u6B64\u724C\u540D\u7684\u724C\uFF0C\u4F60\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u706B\u5C5E\u6027\u4F24\u5BB3\u3002${get.poptip("rule_chengshi")}\uFF1A\u672C\u6B21\u6267\u884C\u6548\u679C\u4E2D\u6240\u6709\u6570\u5B57+1\u3002`,
  natulie: "\u70C8",
  natulie_info: "\u4F60\u4F7F\u7528\u57FA\u672C\u724C\u540E\uFF0C\u4F60\u53EF\u5C06\u624B\u724C\u6570\u8C03\u6574\u81F3X\u5F20\uFF08X\u4E3A\u672C\u56DE\u5408\u672C\u6280\u80FD\u53D1\u52A8\u6B21\u6570+1\u4E14\u81F3\u591A\u4E3A5\uFF09\uFF0C\u82E5\u4F60\u56E0\u6B64\u5F03\u7F6E\u4E86\u724C\uFF0C\u4F60\u53EF\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  natuheng: "\u6052",
  natuheng_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u4E2D\u6CA1\u6709\uFF1A1.\u975E\u4F24\u5BB3\u724C\uFF0C\u4F60\u53EF\u89C6\u4E3A\u4F7F\u7528\u6216\u6253\u51FA\u4E00\u5F20\u3010\u95EA\u3011\uFF1B2.\u4F24\u5BB3\u724C\uFF0C\u4F60\u53EF\u89C6\u4E3A\u4F7F\u7528\u6216\u6253\u51FA\u4E00\u5F20\u65E0\u6B21\u6570\u9650\u5236\u7684\u4EFB\u610F\u3010\u6740\u3011\u3002",
  ol_le_caopi: "OL\u4E50\u66F9\u4E15",
  ol_le_caopi_prefix: "OL\u4E50",
  olweidai: "\u9B4F\u4EE3",
  olweidai_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u9B4F\u52BF\u529B\u89D2\u8272\u5BF9\u4F60\u4F7F\u7528\u724C\u540E\uFF0C\u4F60\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u82E5\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u4E3A\u5168\u573A\u6700\u5927\uFF0C\u4F60\u5C06\u4F53\u529B\u4E0A\u9650\u8C03\u6574\u81F3\u4F53\u529B\u503C\u5E76\u6478\u51CF\u5C11\u4F53\u529B\u4E0A\u9650\u5F20\u724C\uFF1B\u82E5\u6478\u724C\u6570\u5927\u4E8E\u7B49\u4E8E\u5B58\u6D3B\u89D2\u8272\u6570\uFF0C\u4F60\u4EE4\u4E00\u540D\u89D2\u8272\u53D8\u66F4\u52BF\u529B\u4E3A\u9B4F\u3002",
  olliangzi: "\u6881\u59FF",
  olliangzi_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u88C5\u5907\u724C\u53EA\u80FD\u5F53\u3010\u9152\u3011\u4F7F\u7528\u3002\u4F60\u6BCF\u56DE\u5408\u4F7F\u7528\u524DX\u5F20\u3010\u9152\u3011\u65E0\u6B21\u6570\u9650\u5236\uFF08X\u4E3A\u9B4F\u52BF\u529B\u89D2\u8272\u6570\uFF09\u3002",
  bachiqionggouyu: "\u516B\u5C3A\u743C\u52FE\u7389",
  bachiqionggouyu_info: "\u9501\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u6478\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u4E3A\u6EE1\uFF0C\u5219\u6478\u724C\u6570+2\u3002",
  bachiqionggouyu_skill: "\u516B\u5C3A\u743C\u52FE\u7389",
  bachiqionggouyu_skill_info: "\u9501\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u6478\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u4E3A\u6EE1\uFF0C\u5219\u6478\u724C\u6570+2\u3002",
  bazhijing: "\u516B\u54AB\u93E1",
  bazhijing_info: "\u9501\u5B9A\u6280\uFF0C\u5728\u4F60\u53D7\u5230\u4E00\u5F20\u9526\u56CA\u724C\u4F24\u5BB3\u540E\uFF0C\u9632\u6B62\u540C\u540D\u9526\u56CA\u724C\u5BF9\u4F60\u9020\u6210\u7684\u4F24\u5BB3\uFF0C\u5931\u53BB\u6B64\u88C5\u5907\u540E\u6E05\u9664\u8BB0\u5F55\u3002",
  bazhijing_skill: "\u516B\u54AB\u93E1",
  bazhijing_skill_info: "\u9501\u5B9A\u6280\uFF0C\u5728\u4F60\u53D7\u5230\u4E00\u5F20\u9526\u56CA\u724C\u4F24\u5BB3\u540E\uFF0C\u9632\u6B62\u540C\u540D\u9526\u56CA\u724C\u5BF9\u4F60\u9020\u6210\u7684\u4F24\u5BB3\uFF0C\u5931\u53BB\u6B64\u88C5\u5907\u540E\u6E05\u9664\u8BB0\u5F55\u3002",
  ol_le_caohong: "OL\u4E50\u66F9\u6D2A",
  ol_le_caohong_prefix: "OL\u4E50",
  olmojin: "\u6478\u91D1",
  olmojin_info: `\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u8FDB\u884C\u4E00\u6B21${get.poptip({
    id: "olmojin_tip",
    name: "\u6478\u91D1",
    type: "character",
    info: "\u4ECE\u968F\u673A\u7684\u4E09\u4E2A\u64CD\u4F5C\u4E2D\u9009\u62E9\u4E00\u4E2A(\u5BF9\u5176\u4ED6\u89D2\u8272\u53EF\u89C1)\u3002\u6478\u91D1\u6210\u529F\u4F1A\u83B7\u5F97\u5956\u52B1\uFF0C\u7136\u540E\u7EE7\u7EED\u201C\u6478\u91D1\u201D\u3002"
  })}\u3002\u6BCF\u5F53${get.poptip("olmojin_tip")}\u6210\u529F\u540E\uFF0C\u4F60\u83B7\u5F97\u5956\u52B1\u5E76\u91CD\u65B0\u8FDB\u884C\u4E00\u6B21${get.poptip("olmojin_tip")}\u3002\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u5C06${get.poptip("luoyangchan")}\u7F6E\u5165\u4F60\u7684\u6B66\u5668\u680F\u3002`,
  olmojin_directHit: "\u4E0D\u53EF\u54CD\u5E94",
  olmojin_baseDamage: "\u56DE\u590D+1",
  oldingbao: "\u5B9A\u5B9D",
  oldingbao_info: `\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u76F4\u63A5\u5B8C\u6210\u4E00\u6B21${get.poptip("olmojin_tip")}\u5E76\u7ED3\u675F\u6B64\u9636\u6BB5\u3002`,
  luoyangchan: "\u6D1B\u9633\u94F2",
  luoyangchan_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u9ED1\u8272\u724C\uFF0C\u6267\u884C\u4E00\u6B21\u624B\u6C14\u5361\u6548\u679C(\u4E0D\u6D88\u8017\u624B\u6C14\u5361)\u3002",
  luoyangchan_skill: "\u6D1B\u9633\u94F2",
  luoyangchan_skill_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u9ED1\u8272\u724C\uFF0C\u6267\u884C\u4E00\u6B21\u624B\u6C14\u5361\u6548\u679C(\u4E0D\u6D88\u8017\u624B\u6C14\u5361)\u3002",
  old_lingju: "SP\u7075\u96CE",
  old_lingju_prefix: "SP",
  fenxin_old: "\u711A\u5FC3",
  fenxin_old_info: "\u9650\u5B9A\u6280\uFF0C\u5F53\u4F60\u6740\u6B7B\u4E00\u540D\u975E\u4E3B\u516C\u89D2\u8272\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u5176\u4EA4\u6362\u672A\u7FFB\u5F00\u7684\u8EAB\u4EFD\u724C\u3002\uFF08\u4F60\u7684\u8EAB\u4EFD\u4E3A\u4E3B\u516C\u65F6\u4E0D\u80FD\u53D1\u52A8\u6B64\u6280\u80FD\uFF09",
  sp_fuwan: "SP\u4F0F\u5B8C",
  sp_fuwan_prefix: "SP",
  spfengyin: "\u5949\u5370",
  spfengyin_info: "\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u82E5\u5176\u4F53\u529B\u503C\u4E0D\u5C11\u4E8E\u4F60\uFF0C\u4F60\u53EF\u4EE5\u4EA4\u7ED9\u5176\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u4EE4\u5176\u8DF3\u8FC7\u51FA\u724C\u9636\u6BB5\u548C\u5F03\u724C\u9636\u6BB5\u3002",
  spchizhong: "\u6301\u91CD",
  spchizhong_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u624B\u724C\u4E0A\u9650\u7B49\u4E8E\u4F53\u529B\u4E0A\u9650\uFF1B\u5176\u4ED6\u89D2\u8272\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u3002",
  sp_fuhuanghou: "SP\u4F0F\u5BFF",
  sp_fuhuanghou_prefix: "SP",
  spcangni: "\u85CF\u533F",
  spcangni_info: "\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u56DE\u590D1\u70B9\u4F53\u529B\u6216\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u4F60\u7684\u6B66\u5C06\u724C\u7FFB\u9762\uFF1B\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u5185\uFF0C\u5F53\u4F60\u83B7\u5F97\uFF08\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF09/\u5931\u53BB\u4E00\u6B21\u724C\u65F6\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u80CC\u9762\u671D\u4E0A\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u8BE5\u89D2\u8272\u6478/\u5F03\u7F6E\u4E00\u5F20\u724C\u3002",
  spmixin: "\u5BC6\u4FE1",
  spmixin_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u8BE5\u89D2\u8272\u987B\u5BF9\u4F60\u9009\u62E9\u7684\u53E6\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\uFF0C\u5426\u5219\u4F60\u9009\u62E9\u7684\u89D2\u8272\u89C2\u770B\u5176\u624B\u724C\u5E76\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u3002",
  sp_jiben: "SP\u5409\u672C",
  sp_jiben_prefix: "SP",
  spduanzhi: "\u65AD\u6307",
  spduanzhi_info: "\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u7684\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u5176\u81F3\u591A\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  spduyi: "\u6BD2\u533B",
  spduyi2: "\u6BD2\u533B",
  spduyi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EAE\u51FA\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C\u5E76\u4EA4\u7ED9\u4E00\u540D\u89D2\u8272\uFF0C\u82E5\u6B64\u724C\u4E3A\u9ED1\u8272\uFF0C\u8BE5\u89D2\u8272\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u624B\u724C\uFF0C\u76F4\u5230\u56DE\u5230\u7ED3\u675F\u3002",
  sp_mushun: "SP\u7A46\u987A",
  sp_mushun_prefix: "SP",
  libai: "\u674E\u767D",
  dclbjiuxian: "\u9152\u4ED9",
  dclbjiuxian_info: "\u2460\u4F60\u53EF\u4EE5\u5C06\u989D\u5B9A\u76EE\u6807\u6570\u5927\u4E8E1\u7684\u9526\u56CA\u724C\u5F53\u505A\u3010\u9152\u3011\u4F7F\u7528\u3002\u2461\u4F60\u4F7F\u7528\u3010\u9152\u3011\u65E0\u6B21\u6570\u9650\u5236\u3002",
  dcshixian: "\u8BD7\u4ED9",
  dcshixian_yayun: "\u62BC\u97F5",
  dcshixian_info: "\u5F53\u4F60\u4F7F\u7528\u4E00\u5F20\u724C\u65F6\uFF0C\u82E5\u6B64\u724C\u7684\u724C\u540D\u4E0E\u4F60\u4E8E\u672C\u5C40\u6E38\u620F\u4F7F\u7528\u7684\u4E0A\u4E00\u5F20\u724C\u7684\u724C\u540D\u62BC\u97F5\uFF0C\u5219\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF0C\u5E76\u4EE4\u6B64\u724C\u989D\u5916\u7ED3\u7B97\u4E00\u6B21\u3002",
  taoshen: "\u6D9B\u795E",
  dcnutao: "\u6012\u6D9B",
  dcnutao_info: "\u9501\u5B9A\u6280\u3002\u2460\u5F53\u4F60\u4F7F\u7528\u9526\u56CA\u724C\u6307\u5B9A\u7B2C\u4E00\u4E2A\u76EE\u6807\u65F6\uFF0C\u82E5\u76EE\u6807\u89D2\u8272\u5305\u542B\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u968F\u673A\u5BF9\u5176\u4E2D\u4E00\u540D\u5176\u4ED6\u76EE\u6807\u89D2\u8272\u9020\u62101\u70B9\u96F7\u7535\u4F24\u5BB3\u3002\u2461\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u9020\u6210\u96F7\u7535\u4F24\u5BB3\u540E\uFF0C\u4F60\u4E8E\u6B64\u9636\u6BB5\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\u3002",
  sunwukong: "\u5B59\u609F\u7A7A",
  dcjinjing: "\u91D1\u775B",
  dcjinjing_info: "\u9501\u5B9A\u6280\u3002\u5176\u4ED6\u89D2\u8272\u7684\u624B\u724C\u5BF9\u4F60\u53EF\u89C1\u3002",
  dccibei: "\u6148\u60B2",
  dccibei_info: "\u6BCF\u56DE\u5408\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9632\u6B62\u6B64\u4F24\u5BB3\uFF0C\u7136\u540E\u6478\u4E94\u5F20\u724C\u3002",
  dcruyi: "\u5982\u610F",
  dcruyi_info: `\u9501\u5B9A\u6280\u3002\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06${get.poptip("ruyijingubang")}\u7F6E\u5165\u88C5\u5907\u533A\u3002\u2461\u4F60\u624B\u724C\u533A\u5185\u7684\u6B66\u5668\u724C\u5747\u89C6\u4E3A\u3010\u6740\u3011\uFF0C\u4E14\u4F60\u4E0D\u662F\u6B66\u5668\u724C\u7684\u5408\u6CD5\u76EE\u6807\u3002\u2462\u5F53\u4F60\u5373\u5C06\u5931\u53BB${get.poptip("ruyijingubang")}\u6216\u5373\u5C06\u5E9F\u9664\u6B66\u5668\u680F\u65F6\uFF0C\u53D6\u6D88\u4E4B\u3002\u2463\u4F60\u4E0D\u80FD\u5C06\u88C5\u5907\u533A\u5185\u7684${get.poptip("ruyijingubang")}\u5F53\u505A\u5176\u4ED6\u724C\u4F7F\u7528\u6216\u6253\u51FA\u3002`,
  ruyijingubang: "\u5982\u610F\u91D1\u7B8D\u68D2",
  // ruyijingubang_skill:'如意',
  ruyijingubang_skill: "\u91D1\u7B8D\u68D2",
  ruyijingubang_effect: "\u91D1\u7B8D\u68D2",
  ruyijingubang_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u6B64\u724C\u7684\u5B9E\u9645\u653B\u51FB\u8303\u56F4\u8C03\u6574\u4E3A1~4\u5185\u7684\u4EFB\u610F\u6574\u6570\u3002\u4F60\u6839\u636E\u6B64\u724C\u7684\u5B9E\u9645\u653B\u51FB\u8303\u56F4\u62E5\u6709\u5BF9\u5E94\u7684\u6548\u679C\uFF1A<br><li>\u2474\u4F60\u4F7F\u7528\u3010\u6740\u3011\u65E0\u6B21\u6570\u9650\u5236\u3002<br><li>\u2475\u4F60\u4F7F\u7528\u7684\u3010\u6740\u3011\u4F24\u5BB3+1\u3002<br><li>\u2476\u4F60\u4F7F\u7528\u7684\u3010\u6740\u3011\u4E0D\u53EF\u88AB\u54CD\u5E94\u3002<br><li>\u2477\u4F60\u4F7F\u7528\u3010\u6740\u3011\u9009\u62E9\u76EE\u6807\u540E\uFF0C\u53EF\u4EE5\u589E\u52A0\u4E00\u4E2A\u989D\u5916\u76EE\u6807\u3002",
  ruyijingubang_skill_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u6B64\u724C\u7684\u5B9E\u9645\u653B\u51FB\u8303\u56F4\u8C03\u6574\u4E3A1~4\u5185\u7684\u4EFB\u610F\u6574\u6570\u3002\u4F60\u6839\u636E\u6B64\u724C\u7684\u5B9E\u9645\u653B\u51FB\u8303\u56F4\u62E5\u6709\u5BF9\u5E94\u7684\u6548\u679C\uFF1A<br><li>\u2474\u4F60\u4F7F\u7528\u3010\u6740\u3011\u65E0\u6B21\u6570\u9650\u5236\u3002<br><li>\u2475\u4F60\u4F7F\u7528\u7684\u3010\u6740\u3011\u4F24\u5BB3+1\u3002<br><li>\u2476\u4F60\u4F7F\u7528\u7684\u3010\u6740\u3011\u4E0D\u53EF\u88AB\u54CD\u5E94\u3002<br><li>\u2477\u4F60\u4F7F\u7528\u3010\u6740\u3011\u9009\u62E9\u76EE\u6807\u540E\uFF0C\u53EF\u4EE5\u589E\u52A0\u4E00\u4E2A\u989D\u5916\u76EE\u6807\u3002",
  longwang: "\u9F99\u738B",
  dclonggong: "\u9F99\u5BAB",
  dclonggong_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9632\u6B62\u6B64\u4F24\u5BB3\uFF0C\u7136\u540E\u4EE4\u4F24\u5BB3\u6765\u6E90\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u88C5\u5907\u724C\u3002",
  dcsitian: "\u53F8\u5929",
  dcsitian_info: `\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E24\u5F20\u989C\u8272\u4E0D\u540C\u7684\u624B\u724C\u3002\u7CFB\u7EDF\u4ECE\u6240\u6709${get.poptip({
    id: "sitian_tianqi",
    name: "\u5929\u6C14",
    type: "character",
    info: "<li>\u70C8\u65E5\uFF1A\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u4F9D\u6B21\u9020\u62101\u70B9\u706B\u5C5E\u6027\u4F24\u5BB3\u3002<br><li>\u96F7\u7535\uFF1A\u4F60\u4EE4\u5176\u4ED6\u89D2\u8272\u5404\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\u3002\u82E5\u7ED3\u679C\u4E3A\u26602~9\uFF0C\u5219\u5176\u53D7\u52303\u70B9\u65E0\u6765\u6E90\u96F7\u5C5E\u6027\u4F24\u5BB3\u3002<br><li>\u5927\u6D6A\uFF1A\u4F60\u5F03\u7F6E\u5176\u4ED6\u89D2\u8272\u88C5\u5907\u533A\u5185\u7684\u6240\u6709\u724C\uFF08\u88C5\u5907\u533A\u5185\u6CA1\u6709\u724C\u7684\u89D2\u8272\u6539\u4E3A\u5931\u53BB1\u70B9\u4F53\u529B\uFF09\u3002<br><li>\u66B4\u96E8\uFF1A\u4F60\u5F03\u7F6E\u4E00\u540D\u89D2\u8272\u7684\u6240\u6709\u624B\u724C\u3002\u82E5\u5176\u6CA1\u6709\u624B\u724C\uFF0C\u5219\u6539\u4E3A\u4EE4\u5176\u5931\u53BB1\u70B9\u4F53\u529B\u3002<br><li>\u5927\u96FE\uFF1A\u4F60\u4EE4\u6240\u6709\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u5982\u4E0B\u6548\u679C\uFF1A\u5F53\u5176\u4F7F\u7528\u4E0B\u4E00\u5F20\u57FA\u672C\u724C\u65F6\uFF0C\u53D6\u6D88\u4E4B\u3002"
  })}\u4E2D\u968F\u673A\u9009\u62E9\u4E24\u4E2A\uFF0C\u4F60\u89C2\u770B\u8FD9\u4E9B${get.poptip("sitian_tianqi")}\u5E76\u9009\u62E9\u4E00\u4E2A\u6267\u884C\u3002`,
  sunyang: "\u5B59\u6768",
  clbshuijian: "\u6C34\u7BAD",
  clbshuijian_info: "\u6478\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u989D\u5B9A\u6478\u724C\u6570+X\uFF08X\u4E3A\u4F60\u88C5\u5907\u533A\u5185\u724C\u6570\u7684\u4E00\u534A+1\uFF0C\u4E14\u5411\u4E0B\u53D6\u6574\uFF09\u3002",
  yeshiwen: "\u53F6\u8BD7\u6587",
  clbjisu: "\u6025\u901F",
  clbjisu_info: "\u5224\u5B9A\u9636\u6BB5\u5F00\u59CB\u524D\uFF0C\u4F60\u53EF\u4EE5\u8DF3\u8FC7\u672C\u56DE\u5408\u7684\u5224\u5B9A\u9636\u6BB5\u548C\u6478\u724C\u9636\u6BB5\uFF0C\u89C6\u4E3A\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
  clbshuiyong: "\u6C34\u6CF3",
  clbshuiyong_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u53D7\u5230\u706B\u5C5E\u6027\u4F24\u5BB3\u65F6\uFF0C\u53D6\u6D88\u4E4B\u3002",
  xiaoyuehankehan: "\u5C0F\u7EA6\u7FF0\u53EF\u6C57",
  dctongliao: "\u901A\u8FBD",
  dctongliao_info: "\u2460\u6478\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u5F20\u70B9\u6570\u6700\u5C0F\u7684\u624B\u724C\uFF0C\u5C06\u6B64\u724C\u6807\u8BB0\u4E3A\u201C\u901A\u8FBD\u201D\u3002\u2461\u5F53\u4F60\u5931\u53BB\u4E00\u5F20\u5177\u6709\u201C\u901A\u8FBD\u201D\u6807\u7B7E\u7684\u724C\u65F6\uFF0C\u4F60\u6478X\u5F20\u724C\uFF08X\u4E3A\u6B64\u724C\u70B9\u6570\uFF09\u3002",
  dcwudao: "\u609F\u9053",
  dcwudao_info: "\u5F53\u4F60\u4F7F\u7528\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u7684\u4E0A\u4E00\u5F20\u724C\u4E0E\u6B64\u724C\u7C7B\u578B\u76F8\u540C\uFF0C\u5219\u4F60\u53EF\u4EE5\u4E8E\u672C\u56DE\u5408\u5185\u83B7\u5F97\u5982\u4E0B\u6548\u679C\uFF1A\u5F53\u4F60\u4E8E\u56DE\u5408\u5185\u4F7F\u7528\u8BE5\u7C7B\u578B\u7684\u724C\u65F6\uFF0C\u4F60\u4EE4\u6B64\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94\u4E14\u4F24\u5BB3\u503C\u57FA\u6570+1\u3002",
  zhutiexiong: "\u6731\u94C1\u96C4",
  wu_zhutiexiong: "\u6731\u94C1\u96C4",
  dcbianzhuang: "\u53D8\u88C5",
  dcbianzhuang_info: "\u2460\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4ECE\u7CFB\u7EDF\u968F\u673A\u9009\u62E9\u7684\u4E24\u4E2A\u6280\u80FD\u4E2D\u83B7\u5F97\u4E00\u4E2A\uFF0C\u5E76\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF08\u65E0\u8DDD\u79BB\u6B21\u6570\u9650\u5236\uFF09\uFF0C\u7136\u540E\u5931\u53BB\u4EE5\u6B64\u6CD5\u83B7\u5F97\u7684\u6280\u80FD\u3002\u2461\u5F53\u4F60\u4F7F\u7528\u88C5\u5907\u724C\u540E\uFF0C\u4F60\u6E05\u7A7A\u6B64\u6280\u80FD\u7684\u53D1\u52A8\u6B21\u6570\u8BB0\u5F55\u3002\u2462\u5F53\u4F60\u53D1\u52A8\u3016\u53D8\u88C5\u2460\u3017\u540E\uFF0C\u82E5\u4F60\u53D1\u52A8\u3016\u53D8\u88C5\u2460\u3017\u7684\u6B21\u6570\u5927\u4E8E2\uFF0C\u5219\u4F60\u6362\u80A4\u4E3A\u6B66\xB7\u6731\u94C1\u96C4\uFF0C\u5E76\u5C06\u7CFB\u7EDF\u9009\u62E9\u7684\u6280\u80FD\u6570\u6539\u4E3A\u4E09\u4E2A\u3002",
  dc_caocao: "\u7ECF\u5178\u66F9\u64CD",
  dc_caocao_prefix: "\u7ECF\u5178",
  dcjianxiong: "\u5978\u96C4",
  dcjianxiong_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u5E76\u83B7\u5F97\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\u7684\u724C\uFF0C\u7136\u540E\u4F60\u4EE4\u6B64\u6280\u80FD\u6478\u724C\u6570+1\uFF08\u81F3\u591A\u4E3A5\uFF09\u3002",
  dc_liubei: "\u7ECF\u5178\u5218\u5907",
  dc_liubei_prefix: "\u7ECF\u5178",
  dcrende: "\u4EC1\u5FB7",
  dcrende_info: "\u51FA\u724C\u9636\u6BB5\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E24\u5F20\u624B\u724C\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u57FA\u672C\u724C\u3002",
  dc_sunquan: "\u7ECF\u5178\u5B59\u6743",
  dc_sunquan_prefix: "\u7ECF\u5178",
  dczhiheng: "\u5236\u8861",
  dczhiheng_info: "\u2460\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\u5E76\u6478\u7B49\u91CF\u7684\u724C\uFF0C\u82E5\u4F60\u5728\u53D1\u52A8\u3016\u5236\u8861\u3017\u65F6\u5F03\u7F6E\u4E86\u6240\u6709\u624B\u724C\uFF0C\u5219\u4F60\u591A\u6478\u4E00\u5F20\u724C\u3002\u2461\u6BCF\u56DE\u5408\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u4EE4\u3016\u5236\u8861\u2460\u3017\u4E8E\u6B64\u56DE\u5408\u53D1\u52A8\u6B21\u6570\u4E0A\u9650+1\u3002",
  nezha: "\u54EA\u5412",
  dcsantou: "\u4E09\u5934",
  dcsantou_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u9632\u6B62\u4E4B\uFF0C\u7136\u540E\u82E5\u4EE5\u4E0B\u6709\u6761\u4EF6\u6210\u7ACB\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\uFF1A1.\u4F60\u4E8E\u672C\u56DE\u5408\u6B64\u524D\u4EE5\u6B64\u6CD5\u9632\u6B62\u8FC7\u8BE5\u4F24\u5BB3\u6765\u6E90\u7684\u4F24\u5BB3\uFF0C\u4E14\u4F60\u7684\u4F53\u529B\u503C\u4E0D\u5C0F\u4E8E3\uFF1B2.\u672C\u6B21\u4F24\u5BB3\u4E3A\u5C5E\u6027\u4F24\u5BB3\uFF0C\u4E14\u4F60\u7684\u4F53\u529B\u503C\u4E3A2\uFF1B3.\u672C\u6B21\u4F24\u5BB3\u7684\u6E20\u9053\u4E3A\u7EA2\u8272\u7684\u724C\uFF0C\u4E14\u4F60\u7684\u4F53\u529B\u503C\u4E3A1\u3002",
  dcfaqi: "\u6CD5\u5668",
  dcfaqi_info: "\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u4F7F\u7528\u88C5\u5907\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u672C\u56DE\u5408\u672A\u4EE5\u6B64\u6CD5\u4F7F\u7528\u8FC7\u7684\u666E\u901A\u9526\u56CA\u724C\u3002",
  dc_sunce: "\u7ECF\u5178\u5B59\u7B56",
  dc_sunce_prefix: "\u7ECF\u5178",
  dcshuangbi: "\u53CC\u74A7",
  dcshuangbi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u6478X\u5F20\u724C\uFF0C\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+X\uFF1B\u2461\u5F03\u7F6E\u81F3\u591AX\u5F20\u724C\uFF0C\u968F\u673A\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7B49\u91CF\u706B\u7130\u4F24\u5BB3\uFF1B\u2462\u89C6\u4E3A\u4F7F\u7528\u81F3\u591AX\u5F20\u706B\u3010\u6740\u3011\u6216\u3010\u706B\u653B\u3011\uFF08X\u4E3A\u573A\u4E0A\u5B58\u6D3B\u89D2\u8272\u6570\uFF09\u3002",
  dc_zhaoyun: "\u7ECF\u5178\u795E\u8D75\u4E91",
  dc_zhaoyun_prefix: "\u7ECF\u5178\u795E",
  dclonghun: "\u9F99\u9B42",
  dclonghun_info: "\u6BCF\u56DE\u5408\u965020\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4F60\u7684\u724C\u6309\u4E0B\u5217\u89C4\u5219\u4F7F\u7528\u6216\u6253\u51FA\uFF1A\u7EA2\u6843\u5F53\u3010\u6843\u3011\uFF0C\u65B9\u5757\u5F53\u706B\u3010\u6740\u3011\uFF0C\u6885\u82B1\u5F53\u3010\u95EA\u3011\uFF0C\u9ED1\u6843\u5F53\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u3002",
  dczhanjiang: "\u65A9\u5C06",
  dczhanjiang_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u573A\u4E0A\u6709\u3010\u9752\u91ED\u5251\u3011\uFF0C\u5219\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E4B\u3002",
  dc_wuyi: "\u7ECF\u5178\u5434\u61FF",
  dc_wuyi_prefix: "\u7ECF\u5178",
  dcbenxi: "\u5954\u88AD",
  dcbenxi_info: "\u8F6C\u6362\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u5931\u53BB\u624B\u724C\u540E\uFF0C\u9633\uFF1A\u7CFB\u7EDF\u968F\u673A\u68C0\u7D22\u51FA\u4E00\u53E5\u8F6C\u6362\u4E3A\u62FC\u97F3\u540E\u5305\u542B\u201Cwu,yi\u201D\u7684\u6280\u80FD\u53F0\u8BCD\uFF0C\u7136\u540E\u4F60\u5FF5\u51FA\u6B64\u53F0\u8BCD\u3002\u9634\uFF1A\u4F60\u83B7\u5F97\u4E0A\u6B21\u6240\u5FF5\u51FA\u7684\u53F0\u8BCD\u5BF9\u5E94\u7684\u6280\u80FD\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\uFF1B\u82E5\u4F60\u5DF2\u62E5\u6709\u8BE5\u6280\u80FD\uFF0C\u5219\u6539\u4E3A\u5BF9\u5176\u4ED6\u89D2\u8272\u5404\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  quyuan: "\u5C48\u539F",
  dcqiusuo: "\u6C42\u7D22",
  dcqiusuo_info: "\u5F53\u4F60\u9020\u6210\u6216\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u3010\u94C1\u7D22\u8FDE\u73AF\u3011\u3002",
  dclisao: "\u79BB\u9A9A",
  dclisao_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u81F3\u591A\u4E24\u540D\u89D2\u8272\uFF0C\u8FD9\u4E9B\u89D2\u8272\u987B\u540C\u65F6\u56DE\u7B54\u300A\u79BB\u9A9A\u300B\u7684\u53E5\u6BB5\u586B\u7A7A\uFF08\u62A2\u7B54\u9898\uFF0C\u4E00\u540D\u89D2\u8272\u56DE\u7B54\u6B63\u786E\u540E\u7ED3\u675F\u7B54\u9898\uFF09\u3002\u56DE\u7B54\u6B63\u786E\u7684\u89D2\u8272\u5C55\u793A\u6240\u6709\u624B\u724C\uFF0C\u5176\u4F59\u89D2\u8272\u672C\u56DE\u5408\u4E0D\u80FD\u54CD\u5E94\u4F60\u4F7F\u7528\u7684\u724C\u4E14\u53D7\u5230\u7684\u4F24\u5BB3\u7FFB\u500D\u3002",
  xin_sunquan: "\u4F1A\u73A9\u5B59\u6743",
  xin_sunquan_ab: "\u5B59\u6743",
  dchuiwan: "\u4F1A\u73A9",
  dchuiwan_info: "\u6BCF\u56DE\u5408\u6BCF\u79CD\u724C\u540D\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u6478\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u81F3\u591A\u7B49\u540C\u4E8E\u6478\u724C\u6570\u7684\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u7684\u724C\u540D\u5E76\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\uFF0C\u7136\u540E\u4F60\u5C11\u6478\u7B49\u91CF\u5F20\u724C\u3002",
  dchuanli: "\u5524\u7406",
  dchuanli_info: `\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\uFF1A\u4F7F\u7528\u724C\u81F3\u5C11\u6307\u5B9A\u4E09\u6B21\u81EA\u5DF1\u4E3A\u76EE\u6807\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u6240\u6709\u6280\u80FD\u5931\u6548\uFF0C\u7136\u540E\u5176\u83B7\u5F97${get.poptip("zhijian")}\u548C${get.poptip("guzheng")}\uFF0C\u76F4\u5230\u5176\u4E0B\u56DE\u5408\u7ED3\u675F\uFF1B\u4F7F\u7528\u724C\u81F3\u5C11\u6307\u5B9A\u4E09\u6B21\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u5176\u6240\u6709\u6280\u80FD\u5931\u6548\uFF0C\u7136\u540E\u5176\u83B7\u5F97${get.poptip("reyingzi")}\u548C${get.poptip("refanjian")}\uFF0C\u76F4\u5230\u5176\u4E0B\u56DE\u5408\u7ED3\u675F\u3002\u7136\u540E\u82E5\u4F60\u4E24\u9879\u5747\u6267\u884C\uFF0C\u4F60\u83B7\u5F97${get.poptip("rezhiheng")}\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F\u3002`,
  dc_noname: "\u65E0\u540D",
  dcchushan: "\u51FA\u5C71",
  dcchushan_info: "\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F97\u4E24\u4E2A\u6B66\u5C06\u7684\u5404\u4E00\u4E2A\u6280\u80FD\uFF0C\u5E76\u5C06\u4F60\u7684\u6B66\u5C06\u540D\u6539\u4E3A\u8FD9\u4E24\u4E2A\u6B66\u5C06\u7684\u540D\u5B57\u7EC4\u5408\u3002",
  wuhujiang: "\u4E94\u864E",
  wuhujiang_ab: "\u9B42\u4E94\u864E",
  wuhujiang_prefix: "\u9B42",
  olhuyi: "\u864E\u7FFC",
  olhuyi_info: "\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u4ECE\u968F\u673A\u4E09\u4E2A\u4E94\u864E\u5C06\u6280\u80FD\u4E2D\u9009\u62E9\u4E00\u4E2A\u83B7\u5F97\u3002\u2461\u5F53\u4F60\u4F7F\u7528\u6216\u6253\u51FA\u4E00\u5F20\u57FA\u672C\u724C\u540E\uFF0C\u82E5\u4F60\u56E0\u6B64\u6280\u80FD\u83B7\u5F97\u7684\u6280\u80FD\u6570\u5C0F\u4E8E5\uFF0C\u4F60\u968F\u673A\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD\u63CF\u8FF0\u4E2D\u5305\u542B\u6B64\u724C\u540D\u7684\u4E94\u864E\u5C06\u6280\u80FD\u3002\u2462\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB\u4E00\u4E2A\u4EE5\u6B64\u6CD5\u83B7\u5F97\u7684\u6280\u80FD\uFF0C\u7136\u540E\u4F60\u89C2\u770B\u724C\u5806\u9876\u4E09\u5F20\u724C\u5E76\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u3002",
  liuxiecaojie: "\u5218\u534F\u66F9\u8282",
  dcjuanlv: "\u7737\u4FA3",
  dcjuanlv_info: "\u5F53\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u5F02\u6027\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF1B\u2461\u4EE4\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  dcqixin: "\u9F50\u5FC3",
  dcqixin_info: "\u8F6C\u6362\u6280\u3002\u2460\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u6027\u522B\u53D8\u66F4\u4E3A\uFF1A\u9633\uFF0C\u66F9\u8282--\u5973\uFF1B\u9634\uFF0C\u5218\u534F--\u7537\u3002\u2461\u5F53\u4F60\u5373\u5C06\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u53D6\u6D88\u4E4B\u5E76\u5C06\u6027\u522B\u53D8\u66F4\u4E3A\u3016\u9F50\u5FC3\u2460\u3017\u7684\u8F6C\u6362\u72B6\u6001\uFF0C\u5C06\u4F53\u529B\u8C03\u6574\u81F3\u6B64\u72B6\u6001\u7684\u4F53\u529B\uFF0C\u7136\u540E\u4F60\u672C\u5C40\u6E38\u620F\u4E0D\u80FD\u53D1\u52A8\u3016\u9F50\u5FC3\u3017\u3002",
  dcqixin_faq: "\u5173\u4E8E\u9F50\u5FC3",
  dcqixin_faq_info: "<br>\u3016\u9F50\u5FC3\u2460\u3017\u7684\u4E24\u79CD\u72B6\u6001\u5404\u62E5\u6709\u521D\u59CB\u4F53\u529B\u4E0A\u9650\u7684\u4F53\u529B\u503C\uFF0C\u521D\u59CB\u72B6\u6001\u4E3A\u201C\u5218\u534F--\u7537\u201D\uFF0C\u4E14\u4E24\u79CD\u72B6\u6001\u7684\u4F53\u529B\u503C\u5206\u522B\u8BA1\u7B97\u3002",
  ol_jsrg_caocao: "\u6C49\u66F9\u64CD",
  ol_jsrg_caocao_prefix: "\u6C49",
  oldingxi: "\u5B9A\u897F",
  oldingxi_info: "\u5F53\u4F60\u4E0D\u56E0\u3016\u5B9A\u897F\u3017\u4F7F\u7528\u4F24\u5BB3\u724C\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u4E0A\u5BB6\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u4F24\u5BB3\u724C\uFF0C\u7136\u540E\u5C06\u4F7F\u7528\u7684\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u3002\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u7684\u201C\u5B9A\u897F\u201D\u724C\u6570\uFF09\u3002",
  olnengchen: "\u80FD\u81E3",
  olnengchen_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u53D7\u5230\u724C\u9020\u6210\u7684\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u62E5\u6709\u4E0E\u6B64\u724C\u724C\u540D\u76F8\u540C\u7684\u201C\u5B9A\u897F\u201D\u724C\uFF0C\u5219\u4F60\u968F\u673A\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u3002",
  olhuojie: "\u7978\u7ED3",
  olhuojie_info: "\u9501\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5X\u5927\u4E8E\u6E38\u620F\u4EBA\u6570\uFF0C\u5219\u4F60\u8FDB\u884CX\u6B21\u3010\u95EA\u7535\u3011\u5224\u5B9A\u76F4\u5230\u4EE5\u6B64\u6CD5\u53D7\u5230\u4F24\u5BB3\uFF08X\u4E3A\u4F60\u7684\u201C\u5B9A\u897F\u201D\u724C\u6570\uFF09\uFF1B\u7136\u540E\u82E5\u4F60\u56E0\u6B64\u53D7\u5230\u4E86\u4F24\u5BB3\uFF0C\u5219\u4F60\u83B7\u5F97\u6240\u6709\u201C\u5B9A\u897F\u201D\u724C\u3002",
  jiangziya: "\u59DC\u5B50\u7259",
  xingzhou: "\u5174\u5468",
  xingzhou_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u624B\u724C\u6570\u6700\u5C11\u7684\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E24\u5F20\u624B\u724C\uFF0C\u89C6\u4E3A\u5BF9\u4F24\u5BB3\u6765\u6E90\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1B\u82E5\u5176\u56E0\u6B64\u6B7B\u4EA1\uFF0C\u4F60\u4EE4\u3016\u5217\u795E\u3017\u89C6\u4E3A\u672A\u53D1\u52A8\u8FC7\u3002",
  lieshen: "\u5217\u795E",
  lieshen_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u4F53\u529B\u503C\u548C\u624B\u724C\u6570\u8C03\u6574\u81F3\u6E38\u620F\u5F00\u59CB\u65F6\u3002",
  shengongbao: "\u7533\u516C\u8C79",
  zhuzhou: "\u52A9\u7EA3",
  zhuzhou_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u624B\u724C\u6570\u6700\u591A\u7684\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u83B7\u5F97\u53D7\u4F24\u89D2\u8272\u7684\u4E00\u5F20\u624B\u724C\u3002",
  yaoxian: "\u9080\u4ED9",
  yaoxian_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5176\u987B\u5BF9\u4F60\u6307\u5B9A\u7684\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\uFF0C\u5426\u5219\u5176\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  nanjixianweng: "\u5357\u6781\u4ED9\u7FC1",
  xwshoufa: "\u6388\u6CD5",
  xwshoufa_info: `\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u5E76\u5C06\u6240\u6709\u2660/\u2665/\u2663/\u2666\u82B1\u8272\u7684\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4EE4\u5176\u83B7\u5F97${get.poptip("tiandu")}/${get.poptip("retianxiang")}/${get.poptip("reqingguo")}/${get.poptip("new_rewusheng")}\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\u3002`,
  fuzhao: "\u798F\u7167",
  fuzhao_info: "\u4E00\u540D\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u82E5\u7ED3\u679C\u4E3A\u2665\uFF0C\u5176\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  weiqing: "\u536B\u9752",
  dcbeijin: "\u5317\u8FDB",
  dcbeijin_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF08\u6B64\u724C\u4F7F\u7528\u65F6\u65E0\u6B21\u6570\u9650\u5236\uFF09\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u672C\u56DE\u5408\u4F60\u4E0B\u6B21\u4F7F\u7528\u724C\u6216\u53D1\u52A8\u6B64\u6280\u80FD\u65F6\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u4E2D\u6709\u4EE5\u6B64\u6CD5\u5F97\u5230\u7684\u724C\uFF0C\u5219\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  ol_jsrg_lvbu: "\u5415\u5E03",
  ol_jsrg_lvbu_ab: "\u6218\u795E\u5415\u5E03",
  olfengzhu: "\u9022\u4E3B",
  olfengzhu_info: "\u9501\u5B9A\u6280\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u9009\u62E9\u4E00\u540D\u672A\u8BB0\u5F55\u7684\u5176\u4ED6\u7537\u6027\u89D2\u8272\uFF0C\u8BB0\u5F55\u5176\u4E3A\u201C\u4E49\u7236\u201D\u3002\u7136\u540E\u6478\u5176\u4F53\u529B\u503C\u5F20\u724C\u3002",
  olyuyu: "\u90C1\u90C1",
  olyuyu_info: "\u9501\u5B9A\u6280\uFF0C\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u4EE4\u4E00\u540D\u201C\u4E49\u7236\u201D\u89D2\u8272\u83B7\u5F971\u679A\u201C\u6068\u201D\u6807\u8BB0\u3002\u4F60\u4E8E\u5176\u56DE\u5408\u5185\u53D7\u52301\u70B9\u4F24\u5BB3\u6216\u5931\u53BB\u4E00\u5F20\u724C\u540E\uFF0C\u5176\u83B7\u5F971\u679A\u201C\u6068\u201C\u6807\u8BB0\u3002",
  ollbzhiji: "\u63B7\u621F",
  ollbzhiji_info: `\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u201C\u4E49\u7236\u201D\u89D2\u8272\u4E3A\u76EE\u6807\u65F6\uFF0C\u82E5\u6B64\u724C\u4E3A\u975E\u4F24\u5BB3\u724C\uFF0C\u4F60\u8FDB\u884CX\u6B21\u5224\u5B9A\uFF0C\u82E5\u5224\u5B9A\u7ED3\u679C\u4E3A\uFF1A\u88C5\u5907\u724C\uFF0C\u4F60\u83B7\u5F97${get.poptip("shenji")}\uFF1B\u3010\u6740\u3011\u6216\u3010\u51B3\u6597\u3011\uFF0C\u4F60\u83B7\u5F97${get.poptip("wushuang")}\u548C\u5224\u5B9A\u724C\u3002\u5426\u5219\uFF0C\u6B64\u724C\u4F24\u5BB3+X\u5E76\u79FB\u9664\u5176\u6240\u6709\u201C\u6068\u201D\u6807\u8BB0\uFF08X\u4E3A\u5176\u201C\u6068\u201D\u6807\u8BB0\u6570\uFF09\u3002`,
  oljiejiu: "\u6212\u9152",
  oljiejiu_info: `\u9501\u5B9A\u6280\u3002\u2460\u4F60\u4E0D\u80FD\u4F7F\u7528\u3010\u9152\u3011\u3002\u2461\u4F60\u53EF\u4EE5\u5C06\u3010\u9152\u3011\u5F53\u4F5C\u9664\u3010\u9152\u3011\u5916\u7684\u4EFB\u610F\u57FA\u672C\u724C\u4F7F\u7528\u3002\u2462\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u4EE4\u6240\u6709\u5176\u4ED6\u5973\u6027\u89D2\u8272\u5C06\u5176\u6B66\u5C06\u724C\u4E0A\u968F\u673A\u4E00\u4E2A\u6280\u80FD\u66FF\u6362\u4E3A${get.poptip("lijian")}\u3002`,
  shi_cenhun: "\u5C91\u660F",
  shi_cenhun_ab: "\u98DF\u5C91\u660F",
  dcbaoshi: "\u66B4\u98DF",
  dcbaoshi_info: "\u6478\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EAE\u51FA\u724C\u5806\u9876\u7684\u4E24\u5F20\u724C\u3002\u82E5\u4EAE\u51FA\u724C\u7684\u724C\u540D\u5B57\u6570\u4E4B\u548C\u5C0F\u4E8E\u7B49\u4E8E10\uFF08\u3010\u6843\u3011\u6216\u3010\u9152\u3011\u4E0D\u8BA1\u5165\u724C\u540D\u5B57\u6570\u7EDF\u8BA1\uFF09\uFF0C\u4F60\u9009\u62E9\u4E00\u9879: 1\u3001\u83B7\u5F97\u6240\u6709\u4EAE\u51FA\u7684\u724C; 2\u3001\u518D\u4EAE\u51FA\u4E00\u5F20\u3002",
  dcxinggong: "\u5174\u529F",
  dcxinggong_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u672C\u56DE\u5408\u8FDB\u5165\u5F03\u724C\u5806\u7684\u4EFB\u610F\u5F20\u724C\u83B7\u5F97\u3002\u7136\u540E\u82E5X\u5927\u4E8E0\uFF0C\u5219\u4F60\u53D7\u5230X\u70B9\u4F24\u5BB3\uFF08X\u4E3A\u4F60\u672C\u6B21\u83B7\u5F97\u7684\u724C\u6570-\u4F60\u7684\u4F53\u529B\u503C\uFF09\u3002",
  ol_nianshou: "\u666E\u901A\u5E74\u517D",
  ol_nianshou_ab: "\u5E74\u517D",
  ol_zishu: "\u5B50\u9F20",
  ol_chouniu: "\u4E11\u725B",
  ol_yinhu: "\u5BC5\u864E",
  ol_maotu: "\u536F\u5154",
  ol_chenlong: "\u8FB0\u9F99",
  ol_sishe: "\u5DF3\u86C7",
  ol_wuma: "\u5348\u9A6C",
  ol_weiyang: "\u672A\u7F8A",
  ol_shenhou: "\u7533\u7334",
  ol_youji: "\u9149\u9E21",
  ol_xugou: "\u620C\u72D7",
  ol_haizhu: "\u4EA5\u732A",
  olsuichong: "\u5C81\u795F",
  get olsuichong_info() {
    var _a, _b;
    let cost;
    try {
      cost = !((_a = _status) == null ? void 0 : _a.connectMode) && ((_b = game) == null ? void 0 : _b.changeCoin);
    } catch (error) {
      cost = void 0;
    }
    return "\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u53D1\u8D77\u4E00\u6B21\u201C\u62FC\u624B\u6C14\u201D\u7EA2\u5305\uFF1B\u2461\u6BCF\u5C40\u6E38\u620F\u9650\u4E09\u6B21\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5" + (cost ? "\u6D88\u801710\u91D1\u5E01\u5E76" : "") + "\u53D1\u8D77\u4E00\u6B21\u201C\u62FC\u624B\u6C14\u201D\u7EA2\u5305\u3002\u8FD0\u6C14\u6700\u597D\u7684\u89D2\u8272\u4ECE\u4E09\u4E2A\u751F\u8096\u517D\u6280\u80FD\u4E2D\u9009\u62E9\u4E00\u4E2A\u4EE4\u4F60\u83B7\u5F97\uFF08\u8986\u76D6\u4E4B\u524D\u4F60\u4EE5\u6B64\u6CD5\u83B7\u5F97\u7684\u751F\u8096\u517D\u6280\u80FD\uFF09\u3002";
  },
  olshouhun: "\u517D\u9B42",
  olshouhun_info: "\u9501\u5B9A\u6280\u3002\u2460\u6478\u724C\u9636\u6BB5\u4F60\u989D\u5916\u6478[0]\u5F20\u724C\uFF0C\u4F60\u7684\u624B\u724C\u4E0A\u9650+[1]\uFF0C\u4F60\u7684\u4F53\u529B\u4E0A\u9650+[2]\u3002\u2461\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u4EE4\u6B64\u6280\u80FD\u6570\u503C\u6700\u4F4E\u7684\u4E00\u9879\u6570\u503C+1\uFF08\u6BCF\u9879\u6570\u503C\u81F3\u591A\u4E3A4\uFF09\u3002",
  olzishu: "\u5B50\u9F20",
  olzishu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u624B\u724C\u6570\u5927\u4E8E\u4F60\u7684\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u91CD\u590D\u6B64\u6D41\u7A0B\u76F4\u5230\u4F60\u7684\u624B\u724C\u6570\u4E3A\u5168\u573A\u6700\u591A\u3002",
  olchouniu: "\u4E11\u725B",
  olchouniu_info: "\u9501\u5B9A\u6280\uFF0C\u4E00\u540D\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E3A\u5168\u573A\u6700\u4F4E\uFF0C\u5219\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  olyinhu: "\u5BC5\u864E",
  olyinhu_info: "\u51FA\u724C\u9636\u6BB5\u6BCF\u79CD\u7C7B\u522B\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002\u82E5\u6709\u89D2\u8272\u56E0\u6B64\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\uFF0C\u5219\u6B64\u6280\u80FD\u4E8E\u672C\u56DE\u5408\u5931\u6548\u3002",
  olmaotu: "\u536F\u5154",
  olmaotu_info: "\u9501\u5B9A\u6280\uFF0C\u4E00\u540D\u89D2\u8272\u7684\u6FD2\u6B7B\u72B6\u6001\u7ED3\u7B97\u5B8C\u6BD5\u540E\uFF0C\u4F60\u4E0D\u80FD\u6210\u4E3A\u4F53\u529B\u503C\u5927\u4E8E\u7B49\u4E8E\u4F60\u7684\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u7684\u76EE\u6807\u76F4\u5230\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\u3002",
  olchenlong: "\u8FB0\u9F99",
  olchenlong_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB\u81F3\u591A2\u70B9\u4F53\u529B\uFF0C\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7B49\u91CF\u4F24\u5BB3\u3002\u82E5\u4F60\u56E0\u6B64\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\uFF0C\u5219\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u3002",
  olsishe: "\u5DF3\u86C7",
  olsishe_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u4F24\u5BB3\u6765\u6E90\u9020\u6210\u7B49\u91CF\u4F24\u5BB3\u3002",
  olwuma: "\u5348\u9A6C",
  olwuma_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u4E0D\u80FD\u88AB\u7FFB\u9762\u3002\u2461\u4F60\u7684\u9636\u6BB5\u4E0D\u4F1A\u88AB\u8DF3\u8FC7\u3002\u2462\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u9526\u56CA\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  olweiyang: "\u672A\u7F8A",
  olweiyang_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u4E0D\u540C\u7C7B\u578B\u7684\u724C\uFF0C\u7136\u540E\u4EE4\u81F3\u591A\u7B49\u91CF\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  olshenhou: "\u7533\u7334",
  olshenhou_info: "\u5F53\u4F60\u6210\u4E3A\u3010\u6740\u3011\u7684\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u8FDB\u884C\u5224\u5B9A\uFF0C\u82E5\u7ED3\u679C\u4E3A\u7EA2\u8272\uFF0C\u5219\u6B64\u3010\u6740\u3011\u5BF9\u4F60\u65E0\u6548\u3002",
  olyouji: "\u9149\u9E21",
  olyouji_info: "\u9501\u5B9A\u6280\uFF0C\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u591A\u6478X\u5F20\u724C\uFF08X\u4E3A\u6E38\u620F\u8F6E\u6570\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002",
  olxugou: "\u620C\u72D7",
  olxugou_info: "\u9501\u5B9A\u6280\u3002\u2460\u7EA2\u8272\u3010\u6740\u3011\u5BF9\u4F60\u65E0\u6548\u3002\u2461\u4F60\u4F7F\u7528\u7EA2\u8272\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u9020\u6210\u7684\u4F24\u5BB3+1\u3002",
  olhaizhu: "\u4EA5\u732A",
  olhaizhu_info: "\u9501\u5B9A\u6280\u3002\u2460\u5176\u4ED6\u89D2\u8272\u7684\u9ED1\u8272\u724C\u56E0\u5F03\u7F6E\u800C\u7F6E\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u83B7\u5F97\u8FD9\u4E9B\u724C\u3002\u2461\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u4E3A\u5168\u573A\u6700\u591A\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  hanshiwuhu: "\u4E94\u864E",
  hanshiwuhu_ab: "\u97E9\u6C0F\u4E94\u864E",
  hanshiwuhu_prefix: "\u97E9\u6C0F",
  oljuejue: "\u73A8\u73A8",
  oljuejue_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u672C\u5C40\u6E38\u620F\u9996\u6B21\u4F7F\u7528\u3010\u6740\u3011/\u3010\u95EA\u3011/\u3010\u6843\u3011/\u3010\u9152\u3011\u65F6\uFF0C\u6B64\u724C\u4F24\u5BB3\u6216\u56DE\u590D\u503C+1\u4E14\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236\uFF0C\u7ED3\u7B97\u540E\uFF0C\u4F60\u83B7\u5F97\u6B64\u724C\u3002",
  olpimi: "\u62AB\u9761",
  olpimi_info: "\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u6216\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u7684\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4F7F\u7528\u8005\u4E00\u5F20\u724C\uFF0C\u4EE4\u6B64\u724C\u4F24\u5BB3\u6216\u56DE\u590D\u503C+1\u3002\u7136\u540E\u82E5\u4F7F\u7528\u8005\u7684\u624B\u724C\u6700\u591A\u6216\u6700\u5C11\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u4E14\u6B64\u6280\u80FD\u672C\u56DE\u5408\u5931\u6548\u3002",
  ol_xiahouen: "OL\u590F\u4FAF\u6069",
  ol_xiahouen_prefix: "OL",
  olyinfeng: "\u5F15\u950B",
  olyinfeng_info: `\u9501\u5B9A\u6280\u3002\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F97\u4E00\u5F20${get.poptip("chixueqingfeng")}\u3002\u2461\u5F53${get.poptip("chixueqingfeng")}\u56E0\u5F03\u7F6E\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u83B7\u5F97\u4E4B\u3002\u2462\u5F53\u4F60\u7684\u624B\u724C\u88AB\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u540E\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u4E2D\u6709${get.poptip("chixueqingfeng")}\uFF0C\u4F60\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B\u82E5\u5176\u672C\u6B21\u83B7\u5F97\u7684\u724C\u4E2D\u6709${get.poptip("chixueqingfeng")}\uFF0C\u5176\u5BF9\u4F60\u9020\u62101\u70B9\u4F24\u5BB3\u3002`,
  olfulu: "\u8D1F\u63B3",
  olfulu_info: "\u2460\u4F60\u4F7F\u7528\u3010\u6740\u3011\u7ED3\u7B97\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EA4\u7ED9\u5176\u4E2D\u4E00\u540D\u76EE\u6807\u89D2\u8272\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u5176\u81F3\u591A\u4E24\u5F20\u624B\u724C\u3002\u2461\u4F53\u529B\u5C0F\u4E8E\u4F60\u7684\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u7ED3\u7B97\u540E\uFF0C\u82E5\u6B64\u3010\u6740\u3011\u7684\u76EE\u6807\u5305\u62EC\u4F60\uFF0C\u5176\u53EF\u4EE5\u4EA4\u7ED9\u4F60\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u4F60\u81F3\u591A\u4E24\u5F20\u624B\u724C\u3002",
  tianji: "\u7530\u5FCC",
  dcweiji: "\u56F4\u8BA1",
  dcweiji_info: "\u5F53\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u4ECE1-3\u4E2D\u9009\u62E9\u4E00\u4E2A\u6570\u5B57\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u5176\u4ED6\u76EE\u6807\u89D2\u8272\u4ECE1-3\u4E2D\u9009\u62E9\u4E00\u4E2A\u6570\u5B57\uFF0C\u82E5\u4F60\u4E0E\u5176\u9009\u62E9\u7684\u6570\u5B57\u4E0D\u540C\uFF0C\u5219\u4F60\u6478\u4F60\u9009\u62E9\u6570\u5B57\u5F20\u724C\u3002",
  dcsaima: "\u8D5B\u9A6C",
  dcsaima_info: "\u5F53\u4F60\u4F7F\u7528\u5750\u9A91\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4E0E\u5176\u8FDB\u884C\u4E09\u6B21\u62FC\u70B9\uFF0C\u82E5\u4F60\u81F3\u5C11\u8D62\u4E24\u6B21\uFF0C\u5219\u4F60\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  yuanshaoyuanshu: "\u70C8\u8881\u7ECD\u8881\u672F",
  yuanshaoyuanshu_prefix: "\u70C8",
  yuanshaoyuanshu_shao: "\u8881\u7ECD",
  yuanshaoyuanshu_shu: "\u8881\u672F",
  dclieti: "\u70C8\u608C",
  dclieti_info: "\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F97\u4E24\u7EC4\u521D\u59CB\u624B\u724C\u5E76\u589E\u52A0\u6B66\u5C06\u540D\u79F0\u6807\u8BB0\uFF1B\u5F53\u4F60\u83B7\u5F97\u624B\u724C\u65F6\uFF0C\u6839\u636E\u5F53\u524D\u6B66\u5C06\u4E3A\u624B\u724C\u589E\u52A0\u6B66\u5C06\u540D\u6807\u8BB0\u3002\u4F60\u53EA\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u5F53\u524D\u6B66\u5C06\u6807\u8BB0\u7684\u624B\u724C\u3002\u975E\u5F53\u524D\u6B66\u5C06\u6807\u8BB0\u7684\u624B\u724C\u4E0D\u8BA1\u624B\u724C\u4E0A\u9650\u3002",
  dcshigong: "\u4E16\u516C",
  dcshigong_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u6BCF\u56DE\u5408\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u624B\u724C\u4E0D\u53D7\u3016\u70C8\u608C\u3017\u9650\u5236\uFF0C\u7136\u540E\u6B64\u724C\u7ED3\u7B97\u540E\u4F60\u5207\u6362\u4E3A\u5BF9\u5E94\u6807\u8BB0\u7684\u6B66\u5C06\u3002\u82E5\u4F60\u56E0\u6B64\u5207\u6362\u4E3A\u8881\u7ECD\uFF0C\u4F60\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u4E07\u7BAD\u9F50\u53D1\u3011\uFF1B\u82E5\u4F60\u56E0\u6B64\u5207\u6362\u4E3A\u8881\u672F\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u3002",
  dcluankui: "\u4E71\u9B41",
  dcluankui_info: "\u4F60\u6BCF\u56DE\u5408\u7B2C\u4E8C\u6B21\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u300C\u8881\u7ECD\u300D\u724C\u4EE4\u81EA\u5DF1\u672C\u56DE\u5408\u4E0B\u6B21\u9020\u6210\u7684\u4F24\u5BB3\u7FFB\u500D\uFF1B\u4F60\u6BCF\u56DE\u5408\u7B2C\u4E8C\u6B21\u83B7\u5F97\u724C\u540E\uFF0C\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u300C\u8881\u672F\u300D\u724C\u4EE4\u81EA\u5DF1\u672C\u56DE\u5408\u4E0B\u6B21\u6478\u724C\u7FFB\u500D\u3002",
  taipingsangong: "\u5F20\u89D2\u4E09\u5144\u5F1F",
  oltiangong: "\u5929\u516C",
  oltiangong_info: `\u9501\u5B9A\u6280\uFF0C\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20${get.poptip("leigong")}\uFF1B\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20${get.poptip("younan")}\u3002\u4E00\u540D\u89D2\u8272\u5224\u5B9A\u540E\uFF0C\u82E5\u4E3A\u9ED1\u6843\uFF0C\u4F60\u5BF9\u53E6\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u96F7\u7535\u4F24\u5BB3\u3002`,
  oldigong: "\u5730\u516C",
  oldigong_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u6CA1\u6709\u300C\u5730\u516C\u300D\u7684\u724C\u65F6\uFF0C\u82E5\u4E3A\u4F24\u5BB3\u724C\uFF0C\u6B64\u724C\u4F24\u5BB3+1\uFF0C\u82E5\u4E0D\u4E3A\u4F24\u5BB3\u724C\uFF0C\u7ED3\u7B97\u540E\u5F53\u524D\u56DE\u5408\u89D2\u8272\u5224\u5B9A\uFF0C\u82E5\u4E3A\u7EA2\u8272\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002\u4F60\u83B7\u5F97\u724C\u65F6\uFF0C\u6807\u8BB0\u4E3A\u300C\u5730\u516C\u300D\uFF0C\u672C\u8F6E\u7ED3\u675F\u65F6\u79FB\u53BB\u6B64\u6807\u8BB0\u3002",
  olrengong: "\u4EBA\u516C",
  olrengong_info: "\u9501\u5B9A\u6280\uFF0C\u82E5\u4F60\u8FDE\u7EED\u4F7F\u7528\u4E86\u4E24\u5F20\u7C7B\u578B\u4E0D\u540C\u7684\u724C\uFF0C\u6B64\u724C\u7ED3\u7B97\u540E\uFF0C\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4ECE\u724C\u5806\u83B7\u5F97\u4E00\u5F20\u5176\u4F59\u7C7B\u578B\u7684\u724C\u3002",
  strong_caochong: "\u66F9\u51B2",
  strong_caochong_ab: "\u51B2\u513F",
  strongduanti: "\u953B\u4F53",
  strongduanti_info: "\u9501\u5B9A\u6280\uFF0C\u2460\u4F60\u4ECE\u724C\u5806\u6478\u724C\u540E\uFF0C\u53D7\u52301\u70B9\u65E0\u6765\u6E90\u4F24\u5BB3\u3002\u2461\u5F53\u4F60\u53D1\u52A8\u3016\u79F0\u8C61\u3017\u65F6\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E3A\u5168\u573A\u6700\u4F4E\uFF0C\u5FC5\u5B9A\u4EAE\u51FA\u4E00\u5F20\u3010\u6843\u3011\u6216\u3010\u9152\u3011\uFF1B\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E3A\u5168\u573A\u6700\u9AD8\uFF0C\u5FC5\u5B9A\u4EAE\u51FA\u4E00\u5F20\u4F24\u5BB3\u724C\u6216\u6B66\u5668\u724C\u3002",
  strongduanti_append: "<span class='text' style='font-family: yuanli'>\u6211\u8981\u9A8C\u724C\uFF01</span>",
  stronglianwu: "\u7EC3\u6B66",
  stronglianwu_info: "\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u6216\u6210\u4E3A\u3010\u6740\u3011\u7684\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u4F7F\u7528\u8005\u6BCF\u6EE1\u8DB3\u4E00\u9879\u4FBF\u53EF\u5F03\u7F6E\u76EE\u6807\u89D2\u8272\u7684\u4E00\u5F20\u724C\uFF1A1.\u88C5\u5907\u4E86\u6B66\u5668\u724C\uFF1B2.\u6B64\u3010\u6740\u3011\u53D7\u5230\u4E86\u3010\u9152\u3011\u7684\u5F71\u54CD\u3002",
  ren_jiangwei: "\u5FCD\u59DC\u7EF4",
  ren_jiangwei_prefix: "\u5FCD",
  ren_dengai: "\u5FCD\u9093\u827E",
  ren_dengai_prefix: "\u5FCD",
  renneyan: "\u8BB7\u8A00",
  renneyan_info: "\u8F6C\u6362\u6280\uFF0C\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u975E\u88C5\u5907\u724C\u65F6\uFF0C\u9633\uFF1A\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u4EE4\u6B64\u724C\u989D\u5916\u7ED3\u7B97\u4E00\u6B21\uFF0C\u5426\u5219\u6B64\u724C\u65E0\u6548\uFF1B\u9634\uFF1A\u6B64\u724C\u65E0\u6B21\u6570\u9650\u5236\u3002",
  renqianyao: "\u6F5C\u66DC",
  renqianyao_info: "\u9650\u5B9A\u6280\uFF0C\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478X\u5F20\u724C\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u5E76\u4F9D\u6B21\u6267\u884C\u524DX\u9879\uFF1A1.\u6B64\u3010\u6740\u3011\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807\uFF1B2.\u6B64\u3010\u6740\u3011\u4F24\u5BB3+1\uFF1B3.\u6B64\u3010\u6740\u3011\u4E0D\u53EF\u88AB\u54CD\u5E94\u3002\uFF08X\u4E3A\u6E38\u620F\u8F6E\u6570\uFF09",
  renhuoluan: "\u60D1\u4E71",
  renhuoluan_info: `\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u81F3\u591A\u4E24\u540D\u5176\u4ED6\u89D2\u8272${get.poptip("rule_gongtongpindian")}\u5E76\u8BB0\u5F55\u4F60\u7684\u62FC\u70B9\u724C\uFF0C\u4F60\u53EF\u5C06\u62FC\u70B9\u724C\u66F4\u6539\u4E3A\u4EFB\u610F\u70B9\u6570\u3002\u70B9\u6570\u552F\u4E00\u6700\u5C0F\u7684\u89D2\u8272\u89C6\u4E3A\u88AB\u53C2\u4E0E\u62FC\u70B9\u7684\u5176\u4F59\u89D2\u8272\u5404\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u70B9\u6570\u552F\u4E00\u6700\u5927\u7684\u89D2\u8272\u6478\u4F53\u529B\u503C\u5F20\u724C\uFF0C\u82E5\u5747\u4E0D\u4E3A\u4F60\uFF0C\u4F60\u91CD\u7F6E\u3016\u60D1\u4E71\u3017\u3002`,
  renguxing: "\u5B64\u661F",
  renguxing_info: "\u9650\u5B9A\u6280\uFF0C\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4F9D\u6B21\u6267\u884C\u524DX\u9879\uFF0C\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u4E2D\uFF1A1.\u83B7\u5F97\u3016\u60D1\u4E71\u3017\u8BB0\u5F55\u7684\u724C\uFF1B2.\u83B7\u5F97\u4E0E\u3016\u60D1\u4E71\u3017\u8BB0\u5F55\u724C\u70B9\u6570\u82B1\u8272\u5747\u76F8\u540C\u7684\u6240\u6709\u724C\uFF1B3.\u83B7\u5F97\u4E0E\u3016\u60D1\u4E71\u3017\u8BB0\u5F55\u724C\u724C\u540D\u76F8\u540C\u7684\u724C\u3002\uFF08X\u4E3A\u6E38\u620F\u8F6E\u6570\uFF0C\u76F8\u540C\u724C\u540D\u7684\u724C\u81F3\u591A\u83B7\u5F97\u4E94\u5F20\uFF09",
  wild_liru: "\u72C2\u674E\u5112",
  wild_liru_prefix: "\u72C2",
  olhuaquan: "\u82B1\u62F3",
  olhuaquan_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u540E\uFF0C\u4E3A\u6B64\u724C\u79D8\u5BC6\u9009\u62E9\u4E00\u4E2A\u6548\u679C\uFF1A1.\u91CD\u62F3\uFF0C\u9020\u6210\u7684\u4F24\u5BB3+1\uFF1B2.\u8F7B\u62F3\uFF0C\u4F7F\u7528\u540E\u4F60\u6478\u4E00\u5F20\u724C\u3002\u7136\u540E\u5176\u4ED6\u76EE\u6807\u89D2\u8272\u4F9D\u6B21\u731C\u6D4B\u4F60\u9009\u62E9\u7684\u6548\u679C\u3002",
  olhuaquan_heavy: "\u91CD\u62F3",
  olhuaquan_heavy_bg: "\u91CD\u62F3",
  olhuaquan_heavy_info: "\u9020\u6210\u7684\u4F24\u5BB3+1",
  olhuaquan_light: "\u8F7B\u62F3",
  olhuaquan_light_bg: "\u8F7B\u62F3",
  olhuaquan_light_info: "\u4F7F\u7528\u540E\u4F60\u6478\u4E00\u5F20\u724C",
  olsanou: "\u4E09\u6BB4",
  olsanou_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u89D2\u8272\u53D7\u5230\u4F60\u7684\u4F24\u5BB3\u540E\u6216\u731C\u9519\u3016\u82B1\u62F3\u3017\u7684\u6548\u679C\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u5E76\u4EE4\u5176\u83B7\u5F97\u4E00\u4E2A\u300C\u51FB\u5012\u300D\u6807\u8BB0\u3002\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u81F3\u5C113\u4E2A\u300C\u51FB\u5012\u300D\u6807\u8BB0\u540E\u79FB\u9664\u6B64\u6807\u8BB0\u5E76\u8FDB\u5165\u201C\u51FB\u5012\u201D\u72B6\u6001\u3002\u201C\u51FB\u5012\u201D\u72B6\u6001\u7684\u89D2\u8272\u59CB\u7EC8\u8DF3\u8FC7\u51FA\u724C\u9636\u6BB5\u3002\u89D2\u8272\u4E8E\u201C\u51FB\u5012\u201D\u72B6\u6001\u65F6\uFF0C\u670910\u5F20\u724C\u79BB\u5F00\u724C\u5806\u6216\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u5176\u8131\u79BB\u201C\u51FB\u5012\u201D\u72B6\u6001\u3002",
  bigsb_dengai: "OL\u4E50\u9093\u827E",
  bigsb_dengai_prefix: "OL\u4E50",
  olandu: "\u6697\u5EA6",
  olandu_info: `\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u4E00\u5F20\u201C${get.poptip({
    id: "andu_yinping",
    name: "\u9634\u5E73",
    type: "character",
    info: "\u82E5\u4E00\u5F20\u724C\u7684\u724C\u540D\u4E2D\uFF0C\u7B2C\u4E00\u4E2A\u5B57\u6216\u6700\u540E\u4E00\u4E2A\u5B57\u7684\u8BFB\u97F3\u4E3A\u9634\u5E73\uFF08\u4E00\u58F0\uFF0C\u5982\u0101\u3001\u0113\u3001\u012B\uFF09\uFF0C\u6B64\u724C\u79F0\u4E3A\u201C\u9634\u5E73\u201D\u724C"
  })}\u201D\u724C\u7ED3\u7B97\u540E\uFF0C\u968F\u673A\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u624B\u724C\u4E2D\u7684\u201C${get.poptip("andu_yinping")}\u201D\u724C\u3002`,
  olandu_mark: "\u9634\u5E73",
  olqiqi: "\u671F\u671F",
  olqiqi_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\uFF0C\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u76EE\u6807\u65F6\uFF0C\u82E5\u724C\u540D\u5B57\u6570\u4E0D\u5C0F\u4E8E\u4F60\u7684\u4F53\u529B\u503C\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E24\u5F20\u724C\u5E76\u4EE4\u6B64\u724C\u989D\u5916\u7ED3\u7B97\u4E00\u6B21\uFF0C\u7136\u540E\u6B64\u724C\u7ED3\u7B97\u540E\u8FDB\u884C\u5224\u5B9A\uFF1A\u82E5\u7ED3\u679C\u4E3A\u2665\uFF0C\u4F60\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650\u3002",
  you_zhugeliang: "\u6709\u8BF8\u845B\u4EAE",
  you_zhugeliang_prefix: "\u6709",
  dcyingyou: "\u5E94\u6709",
  dcyingyou_info: `\u2460\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\u3001\u7ED3\u675F\u9636\u6BB5\u3001\u53D7\u5230\u4F24\u5BB3\u540E\u53EF\u9009\u62E9\u4E00\u9879\u6267\u884C\u5E76\u6478\u4E00\u5F20\u724C\uFF1A1.\u968F\u673A\u83B7\u5F97\u4E00\u4E2A\u4E94\u864E\u5C06\u6301\u6709\u7684\u6280\u80FD\uFF1B2.\u5C06${get.poptip("real_zhuge")}\u7F6E\u5165\u88C5\u5907\u533A\uFF1B3.\u83B7\u5F9710\u5428\u9992\u5934\u3002\u2461\u4F60\u4F7F\u7528\u624B\u724C\u65F6\uFF0C\u53EF\u6D88\u8017\u6B64\u724C\u70B9\u6570\u5428\u9992\u5934\uFF0C\u4EE4\u6B64\u724C\u989D\u5916\u7ED3\u7B97\u4E00\u6B21\u3002`,
  real_zhuge: "\u771F\xB7\u8BF8\u845B\u8FDE\u5F29",
  real_zhuge_info: "\u4F60\u4F7F\u7528\u3010\u6740\u3011\u65E0\u6B21\u6570\u9650\u5236\uFF0C\u82E5\u6B64\u3010\u6740\u3011\u70B9\u6570\u5C0F\u4E8E7\uFF0C\u4E0D\u53EF\u88AB\u54CD\u5E94\u3002\u6B64\u724C\u79BB\u5F00\u88C5\u5907\u533A\u540E\u9500\u6BC1\u3002",
  real_zhuge_skill: "\u771F\xB7\u8BF8\u845B\u8FDE\u5F29",
  real_zhuge_skill_info: "\u4F60\u4F7F\u7528\u3010\u6740\u3011\u65E0\u6B21\u6570\u9650\u5236\uFF0C\u82E5\u6B64\u3010\u6740\u3011\u70B9\u6570\u5C0F\u4E8E7\uFF0C\u4E0D\u53EF\u88AB\u54CD\u5E94\u3002",
  ol_le_liushan: "OL\u4E50\u5218\u7985",
  ol_le_liushan_prefix: "OL\u4E50",
  oltuoquan: "\u6258\u6743",
  oltuoquan_info: `\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u4EE4\u6240\u6709\u5176\u4ED6\u89D2\u8272\u83B7\u5F97${get.poptip("oldianzan")}\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u6C89\u8FF7\u4EAB\u4E50\uFF0C\u5931\u53BB\u56E0\u3016\u6258\u6743\u3017\u83B7\u5F97\u7684\u6280\u80FD\uFF0C\u7136\u540E\u4ECE\u201C${get.poptip({
    id: "tuoquan_fuchen",
    name: "\u5B63\u6C49\u8F85\u81E3",
    type: "character",
    info: "\u521D\u59CB\u4E3A\u5173\u7FBD\u3001\u5F20\u98DE\u3001\u8D75\u4E91\u3001\u9EC4\u5FE0\u3001\u59DC\u7EF4\u3001\u9B4F\u5EF6\u3001\u9A6C\u8C21\u3001\u5F20\u7FFC\u3002\u5168\u90E8\u79FB\u53BB\u540E\u83B7\u5F97\u848B\u742C\u3001\u8D39\u794E\u3002"
  })}\u201D\u4E2D\u9009\u62E9\u4E24\u4F4D\u4E0A\u9635\uFF0C\u83B7\u5F97\u8FD9\u4E9B\u6B66\u5C06\u724C\u4E0A\u7684\u6240\u6709\u6280\u80FD\uFF08\u89C9\u9192\u6280\u3001\u9650\u5B9A\u6280\u9664\u5916\uFF09\u3002`,
  oltuoquan_info_doudizhu: `\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u4EE4\u6240\u6709\u519C\u6C11\u83B7\u5F97${get.poptip("oldianzan")}\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u6C89\u8FF7\u4EAB\u4E50\uFF0C\u5931\u53BB\u56E0\u3016\u6258\u6743\u3017\u83B7\u5F97\u7684\u6280\u80FD\uFF0C\u7136\u540E\u4ECE\u201C${get.poptip({
    id: "tuoquan_fuchen",
    name: "\u5B63\u6C49\u8F85\u81E3",
    type: "character",
    info: "\u521D\u59CB\u4E3A\u5173\u7FBD\u3001\u5F20\u98DE\u3001\u8D75\u4E91\u3001\u9EC4\u5FE0\u3001\u59DC\u7EF4\u3001\u9B4F\u5EF6\u3001\u9A6C\u8C21\u3001\u5F20\u7FFC\u3002\u5168\u90E8\u79FB\u53BB\u540E\u83B7\u5F97\u848B\u742C\u3001\u8D39\u794E\u3002"
  })}\u201D\u4E2D\u9009\u62E9\u4E24\u4F4D\u4E0A\u9635\uFF0C\u83B7\u5F97\u8FD9\u4E9B\u6B66\u5C06\u724C\u4E0A\u7684\u6240\u6709\u6280\u80FD\uFF08\u89C9\u9192\u6280\u3001\u9650\u5B9A\u6280\u9664\u5916\uFF09\u3002`,
  oldianzan: "\u70B9\u8D5E",
  oldianzan_info: "\u70B9\u51FB\u6B64\u6280\u80FD\u4E3A\u5218\u7985\u52A9\u529B\u3002",
  olxianglv: "\u76F8\u65C5",
  olxianglv_info: `\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06\u724C\u5806\u4E2D\u4E0D\u540C\u724C\u540D\u7684\u57FA\u672C\u724C\u5404\u4E00\u5F20\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u3002\u4F60\u6BCF\u4E0A\u9635\u4E00\u540D\u201C${get.poptip("tuoquan_fuchen")}\u201D\uFF0C\u968F\u673A\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u57FA\u672C\u724C\u3002`,
  olanle: "\u5B89\u4E50",
  olanle_info: `\u9501\u5B9A\u6280\uFF0C\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u79FB\u53BB\u4E0A\u9635\u7684\u201C${get.poptip("tuoquan_fuchen")}\u201D\uFF0C\u7136\u540E\u4E0E\u5F53\u524D\u56DE\u5408\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\u3002\u82E5\u4F60\u6CA1\u6709\u4E0A\u9635\u7684\u201C${get.poptip("tuoquan_fuchen")}\u201D\uFF0C\u4F60\u89C6\u4E3A\u62E5\u6709${get.poptip("xiangle")}\u3002`,
  bozai: "\u6CE2\u4ED4",
  quanjia: "\u529D\u67B6",
  quanjia_info: "\u5176\u4ED6\u89D2\u8272\u4E8E\u5176\u56DE\u5408\u5185\u5BF9\u53E6\u4E00\u540D\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u968F\u673A\u89C2\u770B\u4F24\u5BB3\u6765\u6E90\u4E24\u5F20\u624B\u724C\u3002\u82E5\u5176\u4E2D\u6709\u3010\u6740\u3011\uFF0C\u4F60\u5BF9\u5176\u4F7F\u7528\u4E4B\uFF1B\u82E5\u6CA1\u6709\u3010\u6740\u3011\uFF0C\u5219\u4E0B\u6B21\u53D1\u52A8\u3016\u529D\u67B6\u3017\u65F6\u89C2\u770B\u724C\u6570+1\u3002",
  xiangjiaoduanwu: "\u9999\u8549\u7AEF\u5348",
  xuyuan: "\u8BB8\u613F",
  xuyuan_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u4E2A\u82B1\u8272\u548C\u4E00\u4E2A\u88C5\u5907\u7684\u526F\u7C7B\u522B\uFF0C\u7136\u540E\u4ECE\u724C\u5806\u4E2D\u968F\u673A\u5C06\u4E00\u5F20\u6EE1\u8DB3\u8981\u6C42\u7684\u88C5\u5907\u724C\u7F6E\u5165\u4F60\u7684\u88C5\u5907\u533A\u3002",
  xiaomian: "\u7B11\u9762",
  xiaomian_info: "\u5F53\u4F60\u4F7F\u7528\u724C\u65F6\uFF0C\u53EF\u4EE5\u6478X\u5F20\u724C(X\u4E3A\u4F60\u88C5\u5907\u533A\u91CC\u4E0E\u6B64\u724C\u82B1\u8272\u76F8\u540C\u7684\u724C\u6570\uFF09\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u5F03\u7F6E\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u724C\u3002",
  tw_dm_quyi: "TW\u9B54\u9EB4\u4E49",
  tw_dm_quyi_prefix: "TW|\u9B54",
  dmchongqi: "\u51B2\u9A91",
  dmchongqi_info: `\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u53EF\u4EE5\u5F03\u7F6E\u76EE\u6807\u89D2\u8272\u4E00\u5F20\u724C\u3002${get.poptip("rule_youji")}\uFF1A\u6B64\u3010\u6740\u3011\u4F24\u5BB3+1\u3002`,
  dmfanquan: "\u53CD\u62F3",
  dmfanquan_info: `\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4EE4\u5176\u53D7\u52301\u70B9\u4F24\u5BB3\u3002${get.poptip("rule_boji")}\uFF1A\u5176\u53D7\u5230X\u70B9\u4F24\u5BB3\uFF0C\u672C\u56DE\u5408\u4F60\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u8DDD\u79BB+1\uFF08X\u4E3A\u4F60\u53D7\u5230\u7684\u4F24\u5BB3\u503C\uFF09\u3002`,
  jm_yuanshu: "\u96C6\u871C\u8881\u672F",
  jm_yuanshu_prefix: "\u96C6\u871C",
  mbjimi: "\u96C6\u871C",
  mbjimi_info: "\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u6240\u6709\u89D2\u8272\u5C06\u6240\u6709\u624B\u724C\u66FF\u6362\u4E3A\u7B49\u91CF\u5F20\u3010\u6843\u3011\u6216\u3010\u9152\u3011\u3002\u5F53\u6709\u3010\u6843\u3011\u6216\u3010\u9152\u3011\u4E0D\u56E0\u4F7F\u7528\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u83B7\u5F97\u4E00\u5F20\u5B57\u6570\u4E3AX\u7684\u4F24\u5BB3\u724C(X\u4E3A\u672C\u56DE\u5408\u3010\u6843\u3011\u3001\u3010\u9152\u3011\u8FDB\u5165\u5F03\u724C\u5806\u7684\u5F20\u6570)\u3002",
  mbmaodie: "\u5192\u8FED",
  mbmaodie_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u724C\u540E\uFF0C\u82E5\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u672C\u56DE\u5408\u4E0B\u4E00\u6B21\u4F7F\u7528\u7684\u4F24\u5BB3\u724C\u9700\u5927\u4E8E\u6B64\u724C\u5B57\u6570\uFF1B\u6BCF\u56DE\u5408\u9650\u4E24\u6B21\uFF0C\u82E5\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u83B7\u5F97\u4E00\u5F20\u76EE\u6807\u89D2\u8272\u7684\u521D\u59CB\u624B\u724C\u3002",
  mb_muniu: "\u624B\u6740\u6728\u725B\u6D41\u9A6C",
  mb_muniu_prefix: "\u624B\u6740",
  mbshezi: "\u6444\u6893",
  mbshezi_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u9009\u62E9\u4E00\u540D\u89D2\u8272\u5E76\u9009\u62E9\u5176\u4E00\u4E2A\u533A\u57DF\uFF0C\u82E5\u5176\u6B64\u533A\u57DF\u91CC\u6709\u88C5\u5907\u724C\uFF0C\u4F60\u83B7\u5F97\u5176\u6B64\u533A\u57DF\u91CC\u7684\u6240\u6709\u724C\u3002",
  mbyixing: "\u6613\u578B",
  mbyixing_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5C06\u6240\u6709\u201C\u5668\u201D\u7F6E\u5165\u5F03\u724C\u5806\u5E76\u6478\u7B49\u91CF\u7684\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u5C06\u4EFB\u610F\u5F20\u88C5\u5907\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u5668\u201D\u3002\u4F60\u62E5\u6709\u201C\u5668\u201D\u7684\u6240\u6709\u6548\u679C\u3002",
  mb_dilu_prefix: "\u624B\u6740",
  mb_dilu: "\u624B\u6740\u7684\u5362",
  mbyuetan: "\u8DC3\u6A80",
  mbyuetan_info: "\u4E0E\u4F60\u8DDD\u79BB1\u4EE5\u5185\u7684\u89D2\u8272\u6210\u4E3A\u4F24\u5BB3\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EA4\u7ED9\u5176\u4E00\u5F20\u724C\uFF0C\u6B64\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u82E5\u5176\u672A\u53D7\u5230\u4F24\u5BB3\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002\u4F60\u6BCF\u4EE5\u6B64\u6CD5\u5931\u53BB\u4E24\u5F20\u724C\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  mb_jueying_prefix: "\u624B\u6740",
  mb_jueying: "\u624B\u6740\u7EDD\u5F71",
  mbjiguan: "\u9AA5\u51A0",
  mbjiguan_info: "\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06\u6240\u6709\u5750\u9A91\u724C\u79FB\u51FA\u6E38\u620F\uFF1B\u4F60\u7684\u624B\u724C\u4E0A\u9650+2\u3002",
  mbzhengpeng: "\u5F81\u84EC",
  mbzhengpeng_info: "\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u7B26\u5408\u6761\u4EF6\u7684\u89D2\u8272\u5E76\u5931\u53BBX\u70B9\u4F53\u529B\uFF08X\u4E3A\u6B64\u524D\u672C\u8F6E\u672C\u6280\u80FD\u53D1\u52A8\u6B21\u6570\uFF09\uFF0C\u5176\u4E8E\u672C\u56DE\u5408\u5185\u6BCF\u6EE1\u8DB3\u4E00\u9879\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF1A\u53D7\u5230\u8FC7\u4F24\u5BB3\uFF0C\u5931\u53BB\u8FC7\u88C5\u5907\u724C\uFF0C\u975E\u5F53\u524D\u56DE\u5408\u89D2\u8272\u4E14\u83B7\u5F97\u8FC7\u724C\u3002\u4E58\u52BF\uFF1A\u91CD\u7F6E\u672C\u6280\u80FD\u7684X\uFF0C\u7136\u540E\u4F60\u83B7\u5F97\u5F03\u724C\u5806\u4E2D\u6BCF\u79CD\u7C7B\u578B\u7684\u724C\u5404\u4E00\u5F20\u3002",
  mb_chitu_prefix: "\u624B\u6740",
  mb_chitu: "\u624B\u6740\u8D64\u5154",
  mbjunkui: "\u9A8F\u9B41",
  mbjunkui_info: "\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06\u6240\u6709\u5750\u9A91\u724C\u79FB\u51FA\u6E38\u620F\uFF1B\u4F60\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\u3002",
  mbchiyuan: "\u9A70\u539F",
  mbchiyuan_info: "\u4F60\u6BCF\u56DE\u5408\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u9700\u8981\u989D\u5916\u4F7F\u7528\u4E00\u5F20\u3010\u95EA\u3011\u54CD\u5E94\u3002\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u6478X\u5F20\u724C\uFF08X\u4E3A\u5F53\u524D\u8FDE\u7EED\u88AB\u4F7F\u7528\u7684\u7EA2\u8272\u724C\u6570\uFF09\u3002",
  tizhongzhishen: "\u4F53\u91CD\u4E4B\u795E",
  dcgunyuan: "\u6EDA\u5706",
  dcgunyuan_info: "\u9501\u5B9A\u6280\uFF0C\u2460\u4F60\u6BCF\u8F6E\u9996\u6B21\u8FDB\u5165\u6FD2\u6B7B\u65F6\u5C06\u4F53\u529B\u503C\u56DE\u590D\u81F31\u70B9\u5E76\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\uFF08\u81F3\u591A+3\uFF09\uFF1B\u2461\u4F60\u7684\u624B\u724C\u4E0A\u9650\u7B49\u4E8E\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u3002",
  dczuandai: "\u94BB\u888B",
  dczuandai_info: "\u4F60\u7684\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u968F\u673A\u4F7F\u7528\u4E00\u5F20\u88C5\u5907\u724C\u5E76\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u7ACB\u5373\u7ED3\u675F\u51FA\u724C\u9636\u6BB5\u3002",
  keaizhishen: "\u53EF\u7231\u4E4B\u795E",
  dcmaimeng: "\u5356\u840C",
  dcmaimeng_info: "\u4F60\u7684\u4F53\u529B\u503C\u53D8\u5316\u540E\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u9879\u6267\u884C\uFF1A1.\u6478X\u5F20\u724C\u5E76\u9632\u6B62\u4F60\u672C\u56DE\u5408\u4E0B\u6B21\u53D7\u5230\u7684\u4F24\u5BB3\uFF1B2.\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4EA4\u7ED9\u4F60X\u5F20\u724C\u4E14\u5176\u672C\u56DE\u5408\u4F7F\u7528\u7684\u4E0B\u4E00\u5F20\u724C\u65E0\u6548\uFF08X\u4E3A\u672C\u56DE\u5408\u6B64\u6280\u80FD\u53D1\u52A8\u6B21\u6570\uFF09\u3002",
  weiquzhishen: "\u59D4\u5C48\u4E4B\u795E",
  dcweiqu: "\u59D4\u5C48",
  dcweiqu_info: "\u6BCF\u56DE\u5408\u9650\u4E24\u6B21\uFF0C\u4F60\u6210\u4E3A\u5B9E\u4F53\u724C\u7684\u552F\u4E00\u76EE\u6807\u65F6\uFF0C\u53EF\u9009\u62E9\u4E00\u9879\u6267\u884C\uFF1A1.\u5F03\u7F6E\u88C5\u5907\u533A\u6240\u6709\u724C\u5E76\u4EE4\u6B64\u724C\u65E0\u6548\uFF0C2.\u5F03\u7F6E\u6240\u6709\u624B\u724C\u5E76\u6478\u7B49\u91CF\u724C\u3002\uFF08\u5F53\u4F60\u5728\u4E00\u56DE\u5408\u5185\u6267\u884C\u8FC7\u4E0D\u540C\u7684\u4E24\u9879\u7ED3\u7B97\u5B8C\u6210\u65F6\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\uFF09\u3002",
  juezezhishen: "\u6289\u62E9\u4E4B\u795E",
  dchuibian: "\u6167\u8FA8",
  dchuibian_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u9009\u62E9\u4E24\u540D\u89D2\u8272\u5404\u4E00\u5F20\u624B\u724C\u5E76\u731C\u6D4B\u8FD9\u4E24\u5F20\u724C\u989C\u8272\u662F\u5426\u76F8\u540C\uFF0C\u82E5\u4F60\u731C\u5BF9\uFF0C\u4F60\u83B7\u5F97\u5E76\u5C55\u793A\u8FD9\u4E24\u5F20\u724C\uFF1B\u82E5\u4F60\u731C\u9519\uFF0C\u4F60\u5F03\u7F6E\u8FD9\u4E24\u5F20\u724C\u4E14\u6B64\u6280\u80FD\u5931\u6548\u81F3\u672C\u56DE\u5408\u7ED3\u675F\u3002",
  bianhuanzhishen: "\u53D8\u5E7B\u4E4B\u795E",
  dcbaibian: "\u767E\u53D8",
  dcbaibian_info: "\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u6216\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u968F\u673A\u83B7\u5F97\u4E00\u4E2A\u55B5\u55B5\u6740\u4E2D\u7684\u6B66\u5C06\u6280\u80FD\u76F4\u5230\u4F60\u7684\u56DE\u5408\u7ED3\u675F\u3002",
  shuimianzhishen: "\u7761\u7720\u4E4B\u795E",
  dckeshui: "\u778C\u7761",
  dckeshui_info: "\u4F60\u7684\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4F60\u7684\u6BCF\u4E2A\u9636\u6BB5\u5F00\u59CB\u65F6\u4F60\u53EF\u8DF3\u8FC7\u6B64\u9636\u6BB5\uFF08\u51C6\u5907\u4E0E\u7ED3\u675F\u9636\u6BB5\u9664\u5916\uFF09\uFF0C\u7136\u540E\u4F60\u4F7F\u7528\u724C\u5806\u9876\u4E00\u5F20\u724C\uFF0C\u6B64\u724C\u7ED3\u7B97\u540E\u5BF9\u968F\u673A\u4E00\u4E2A\u76EE\u6807\u989D\u5916\u7ED3\u7B97\u4E00\u6B21\uFF0C\u82E5\u6B64\u724C\u4E0D\u53EF\u4F7F\u7528\uFF0C\u4F60\u83B7\u5F97\u6B64\u724C\u5E76\u8DF3\u8FC7\u672C\u56DE\u5408\u4F60\u7684\u4E0B\u4E2A\u9636\u6BB5\u4E14\u53EF\u518D\u6B21\u53D1\u52A8\u6B64\u6280\u80FD\u3002",
  nizhuanzhishen: "\u9006\u8F6C\u4E4B\u795E",
  dcfanzhuan: "\u53CD\u8F6C",
  dcfanzhuan_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\uFF0C\u6BCF\u4E2A\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4F60\u7684\u4F53\u529B\u503C\u8C03\u6574\u4E3A\u5DF2\u635F\u5931\u4F53\u529B\u503C\u5E76\u6478\u53D8\u5316\u503C\u5F20\u724C\u3002",
  dcniyun: "\u9006\u8FD0",
  dcniyun_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u653B\u51FB\u8303\u56F4\uFF0C\u4F7F\u7528\u6740\u6B21\u6570\u5747+X\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u4F53\u529B\u503C\uFF09\u3002",
  meituizhishen: "\u7F8E\u817F\u4E4B\u795E",
  dcshentui: "\u4F38\u817F",
  dcshentui_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE4\u4F60\u7684\u653B\u51FB\u8303\u56F4+1\u5E76\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u4F60\u4F7F\u7528\u70B9\u6570\u5C0F\u4E8E\u653B\u51FB\u8303\u56F4\u7684\u3010\u6740\u3011\u4E0D\u9650\u6B21\u6570\u4E14\u4E0D\u53EF\u54CD\u5E94\uFF0C\u4F7F\u7528\u70B9\u6570\u5927\u4E8E\u653B\u51FB\u8303\u56F4\u7684\u3010\u6740\u3011\u4E0D\u9650\u8DDD\u79BB\u4E14\u4F24\u5BB3+1\u3002",
  dcxurui: "\u84C4\u9510",
  dcxurui_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u6478\u653B\u51FB\u8303\u56F4\u5F20\u724C\uFF08\u81F3\u591A\u4E3A5\uFF09\u3002",
  gongbaiwan: "\u5BAB\u767E\u4E07",
  dchaoshi: "\u597D\u98DF",
  dchaoshi_info: "\u4F60\u9020\u6210\u6216\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u5E76\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u6BCF\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u6B66\u5C06\u724C\u4E0A\u7684\u724C\u70B9\u6570\u603B\u8BA1\u5927\u4E8E\u7B49\u4E8E100\uFF0C\u4F60\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u56DE\u5408\u5E76\u83B7\u5F97\u8FD9\u4E9B\u724C\u3002",
  ol_le_zhugeliang: "\u4E50\u8BF8\u845B\u4EAE",
  ol_le_zhugeliang_prefix: "\u4E50",
  oljiangwu: "\u8BB2\u6B66",
  oljiangwu_info: "\u9501\u5B9A\u6280\uFF0C\u9996\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u9009\u62E9\u4E09\u4E2A\u4EF7\u503C\u4E0D\u540C\u7684\u201C\u6218\u6CD5\u201D\u83B7\u5F97\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u63A5\u4E0B\u6765\u7684\u6BCF\u8F6E\u7ED3\u675F\u540E\uFF0C\u4F60\u8FDB\u884C\u4E00\u6B21\u6D88\u8017\u201C\u864E\u7B26\u201D\u7684\u201C\u6218\u6CD5\u201D\u9009\u62E9\u3002\u6BCF\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u83B7\u5F971\u679A\u201C\u864E\u7B26\u201D\u3002",
  olxinghan: "\u5174\u6C49",
  olxinghan_info: `\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u5931\u53BB\u4EFB\u610F\u4E2A\u6218\u6CD5\uFF0C\u7136\u540E\u4F60\u8D2D\u4E70\u7684\u4E0B\u7B49\u91CF\u4E2A\u6218\u6CD5\u4E0D\u6D88\u8017\u864E\u7B26\uFF0C\u4E14\u4F60\u6BCF\u4EE5\u6B64\u6CD5\u5931\u53BB\u4E00\u4E2A\u6218\u6CD5\uFF0C\u4F9D\u6B21\u83B7\u5F97\u4EE5\u4E0B\u4E00\u4E2A\u4E13\u5C5E\u6218\u6CD5\uFF1A${get.poptip("zf_dongfeng")}\u3001${get.poptip("zf_qiaoqi")}\u3002`,
  ol_re_nianshou: "\u5E74\u517D",
  olsuizhong: "\u5C81\u7EC8",
  ...(() => {
    const info = "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u6BCF\u56DE\u5408\u9996\u6B21\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u503C\u5C0F\u4E8E\u7B49\u4E8E1\uFF0C\u5219\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u5F03\u7F6E\u6240\u6709\u654C\u65B9\u89D2\u8272\u4E00\u5F20\u724C\u3002";
    return {
      olsuizhong_info: info,
      olsuizhong_info_identity: info.replace("\u654C\u65B9", "\u5176\u4ED6")
    };
  })(),
  olnianyi: "\u5E74\u88D4",
  ...(() => {
    const info = "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u9650\u5236\u3002\u2461\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u968F\u673A\u5F03\u7F6E\u5224\u5B9A\u533A\u7684\u4E24\u5F20\u724C\u3002\u2462\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u5931\u53BB\u8FC7\u81F3\u5C11\u4E09\u5F20\u724C\uFF0C\u5219\u4F60\u5BF9\u6240\u6709\u654C\u65B9\u89D2\u8272\u5404\u9020\u62101\u70B9\u4F24\u5BB3\u3002";
    return {
      olnianyi_info: info,
      olnianyi_info_identity: info.replace("\u654C\u65B9", "\u5176\u4ED6")
    };
  })(),
  olfuyou: "\u798F\u4F51",
  olfuyou_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u4F7F\u7528\u7EA2\u8272\u666E\u901A\u9526\u56CA\u724C\u989D\u5916\u7ED3\u7B97\u4E00\u6B21\u3002\u2461\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4F60\u4F7F\u7528\u7EA2\u8272\u666E\u901A\u9526\u56CA\u724C\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  tw_dm_zhouyu: "TW\u9B54\u5468\u745C",
  tw_dm_zhouyu_prefix: "TW|\u9B54",
  yiran: "\u6613\u71C3",
  yiran_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u53D7\u5230\u7684\u706B\u7130\u4F24\u5BB3+1\u3002"
};
const characterTitles = {
  //注：此包武将称号多取自于线下制图，可能存在版本差异，线上暂无较统一的版本称号或暂缺）
  ol_niuma: "\u5929\u9009\u725B\u9A6C",
  xiangxue_liushan: "\u5B66\u6D77\u65E0\u6DAF",
  haoxue_lvmeng: "\u5B66\u6D77\u65E0\u6DAF",
  boxue_caochong: "\u5B66\u6D77\u65E0\u6DAF",
  natu_guanyu: "\u4E49\u8584\u4E91\u5929",
  natu_zhaoyun: "\u957F\u5742\u6551\u4E3B",
  natu_zhugeliang: "\u97A0\u8EAC\u5C3D\u7601",
  tw_dm_zhouyu: "\u9B54\u6C14\u7EB5\u6A2A",
  jm_yuanshu: "\u57FA\u7C73",
  //我说得有基米精神
  mb_muniu: "\u81EA\u884C\u5947\u7532",
  mb_chitu: "\u70C8\u706B\u6D41\u971E",
  mb_dilu: "\u7EDD\u5883\u98DE\u8679",
  mb_jueying: "\u9010\u7535\u65E0\u75D5",
  ol_le_zhugeliang: "\u5927\u6C49\u8363\u5149",
  ol_le_caopi: "\u5927\u80C3\u888B",
  meituizhishen: "\u6C14\u7403",
  gongbaiwan: "\u5B5F\u52A0\u62C9\u767D\u864E",
  nizhuanzhishen: "\u5976\u7C73",
  shuimianzhishen: "\u4E03\u4E03",
  bianhuanzhishen: "\u4E94\u82B1\u8089",
  juezezhishen: "\u8D85\u7EA7\u65E0\u654C\u5927\u5F00\u95E8",
  weiquzhishen: "\u54A3\u5F53",
  keaizhishen: "\u6CE1\u8299",
  tizhongzhishen: "\u5520\u5520\u53E8\u53E8",
  bozai: "\u54C8\u57FA\u7C73",
  xiangjiaoduanwu: "\u5357\u5317\u7EFF\u8C46",
  tw_dm_quyi: "\u6697\u6708\u9B54\u6F6E",
  old_lingju: "\u8273\u8273\u65E0\u53CC",
  //铜雀台用的皮肤称号
  sp_fuwan: "\u5982\u8E48\u6C64\u706B",
  sp_fuhuanghou: "\u6697\u591C\u5BC6\u89C1",
  sp_jiben: "\u75B4\u9F99\u5982\u9E29",
  sp_mushun: "\u7F79\u5211\u4E0D\u5C48",
  libai: "\u9752\u83B2\u5C45\u58EB",
  sunwukong: "\u6597\u6218\u80DC\u4F5B",
  longwang: "\u7FA4\u9F99\u4E4B\u9996",
  taoshen: "\u6012\u6D9B\u60CA\u5929",
  sunyang: "\u9010\u6D6A\u8FFD\u98CE",
  yeshiwen: "\u51FA\u6C34\u9752\u83B2",
  xiaoyuehankehan: "\u786C\u6838\u72E0\u4EBA",
  zhutiexiong: "\u56FD\u98CE\u53D8\u88C5",
  wu_zhutiexiong: "\u56FD\u98CE\u53D8\u88C5",
  dc_caocao: "\u9B4F\u6B66\u5E1D",
  dc_liubei: "\u4E71\u4E16\u7684\u67AD\u96C4",
  dc_sunquan: "\u5E74\u8F7B\u7684\u8D24\u541B",
  nezha: "\u4E09\u58C7\u6D77\u4F1A\u5927\u795E",
  dc_sunce: "\u53CC\u5251\u5408\u74A7",
  dc_zhaoyun: "\u9AD8\u8FBE\u4E00\u53F7",
  dc_wuyi: "\u5434\u61FF\u4E0D\u5728\u6B64\u5730",
  quyuan: "\u695A\u8F9E\u4E4B\u7956",
  xin_sunquan: "\u724C\u5806\u7684\u638C\u63A7\u8005",
  wuhujiang: "\u8700\u6C49\u4E4B\u9B42",
  liuxiecaojie: "\u7F18\u591C\u540C\u5FC3",
  ol_jsrg_caocao: "\u6C49\u5F81\u897F\u5C06\u519B",
  jiangziya: "\u6B66\u5E99\u4E3B\u796D",
  shengongbao: "\u9053\u53CB\u7559\u6B65",
  nanjixianweng: "\u9610\u6559\u771F\u541B",
  weiqing: "\u51B3\u5317\u950B\u9A70",
  ol_jsrg_lvbu: "\u53CC\u621F\u9547\u6597",
  shi_cenhun: "\u9501\u5317\u522B\u897F",
  ol_nianshou: "\u51F6\u517D",
  ol_re_nianshou: "\u51F6\u517D",
  ol_zishu: "\u5341\u4E8C\u751F\u8096",
  ol_chouniu: "\u5341\u4E8C\u751F\u8096",
  ol_yinhu: "\u5341\u4E8C\u751F\u8096",
  ol_maotu: "\u5341\u4E8C\u751F\u8096",
  ol_chenlong: "\u5341\u4E8C\u751F\u8096",
  ol_sishe: "\u5341\u4E8C\u751F\u8096",
  ol_wuma: "\u5341\u4E8C\u751F\u8096",
  ol_weiyang: "\u5341\u4E8C\u751F\u8096",
  ol_shenhou: "\u5341\u4E8C\u751F\u8096",
  ol_youji: "\u5341\u4E8C\u751F\u8096",
  ol_xugou: "\u5341\u4E8C\u751F\u8096",
  ol_haizhu: "\u5341\u4E8C\u751F\u8096",
  hanshiwuhu: "\u4E0A\u9635\u7236\u5B50\u5175",
  ol_xiahouen: "\u957F\u5742\u5761\u5251\u795E",
  dc_noname: "\u548C\u5149\u540C\u5C18",
  tianji: "\u6842\u9A6C\u4F0F\u67AD",
  yuanshaoyuanshu: "\u540C\u5BA4\u64CD\u6208",
  taipingsangong: "\u592A\u5E73\u9B3C\u9053",
  strong_caochong: "\u7AEF\u9633\u64BC\u8C61",
  ren_jiangwei: "\u5251\u9690\u9E9F\u5FC3",
  ren_dengai: "\u9647\u585E\u8854\u971C",
  wild_liru: "\u6555\u541B\u72C2\u62F3"
};
const characterIntro = {
  boxue_caochong: "\u66F9\u51B2\u751F\u800C\u535A\u5B66\uFF0C\u51E4\u6000\u6167\u6027\uFF1B\u4E34\u4E8B\u6301\u91CD\uFF0C\u4E0D\u7C7B\u5E38\u7AE5\u3002\u5C11\u64C5\u5DE7\u601D\uFF0C\u660E\u4E8E\u4E8B\u7406\uFF1B\u89C2\u7269\u77E5\u53D8\uFF0C\u5904\u4E8B\u5B9C\u7F13\u3002\u4EE5\u821F\u91CF\u8C61\uFF0C\u5999\u89E3\u79F0\u91CD\u4E4B\u96BE\uFF1B\u4ECE\u5BB9\u8BBA\u4E8B\uFF0C\u6DF1\u5408\u66F9\u64CD\u4E4B\u610F\u3002\u535A\u95FB\u5F3A\u8BC6\u800C\u4E0D\u9A84\uFF0C\u667A\u8BA1\u8FC7\u4EBA\u800C\u4E0D\u50B2\u3002\u5904\u7A1A\u5B50\u4E4B\u9F84\uFF0C\u6709\u6210\u4EBA\u4E4B\u91CF\uFF0C\u89C1\u79F0\u4E8E\u65F6\uFF0C\u540D\u52A8\u5DE6\u53F3\u3002",
  haoxue_lvmeng: "\u5415\u8499\u79C9\u6027\u521A\u6BC5\uFF0C\u53D1\u6124\u52E4\u5B66\uFF1B\u7A77\u6D89\u7ECF\u53F2\uFF0C\u7115\u7136\u6539\u89C2\u3002\u5F03\u6B66\u592B\u4E4B\u6D45\u89C1\uFF0C\u6155\u5723\u8D24\u4E4B\u6DF1\u8C0B\uFF1B\u663C\u7406\u519B\u52A1\uFF0C\u591C\u8BF5\u8BD7\u4E66\u3002\u904D\u9605\u53F2\u4F20\uFF0C\u80F8\u85CF\u4E07\u5343\u97EC\u7565\uFF1B\u4E45\u7814\u5175\u7B56\uFF0C\u5C65\u8574\u51B3\u80DC\u673A\u8C0B\u3002\u5411\u5B66\u4EE5\u8BDA\u800C\u4E0D\u61C8\uFF0C\u7A77\u6D89\u4EE5\u5E7F\u800C\u4E0D\u758F\u3002\u6613\u5339\u592B\u4E4B\u521A\u52C7\uFF0C\u6210\u56FD\u58EB\u4E4B\u98CE\u4EEA\uFF0C\u529F\u8457\u8346\u5DDE\uFF0C\u540D\u5782\u4E09\u56FD\u3002",
  xiangxue_liushan: "\u5218\u7985\u51E4\u6000\u5B66\u5FD7\uFF0C\u610F\u6B32\u81F4\u7528\uFF1B\u5C45\u5C0A\u79C9\u653F\uFF0C\u884C\u6B62\u591A\u758F\u3002\u65E9\u8046\u76F8\u8BD5\uFF0C\u5E38\u6000\u6CBB\u56FD\u4E4B\u5FF5\uFF1B\u4E45\u5904\u6DF1\u5BAB\uFF0C\u5C11\u660E\u6D4E\u4E16\u4E4B\u65B9\u3002\u5F92\u8BF5\u5148\u8D24\u4E4B\u8BAD\uFF0C\u672A\u65BD\u6CBB\u4E71\u4E4B\u8C0B\uFF1B\u7A7A\u5B58\u5B88\u4E1A\u4E4B\u5FC3\uFF0C\u7F55\u6709\u5174\u90A6\u4E4B\u4E3E\u3002\u60F3\u5B66\u5B58\u5FD7\u800C\u4E0D\u7B03\uFF0C\u81F4\u7528\u4E4F\u672F\u800C\u96BE\u65BD\u3002\u7EE7\u662D\u70C8\u4E4B\u9057\u7EEA\uFF0C\u5B88\u5DF4\u8700\u4E4B\u65E7\u7586\uFF0C\u8EAB\u6258\u5B89\u4E50\uFF0C\u540D\u7559\u540E\u7AE0\u3002",
  natu_zhaoyun: "\u767D\u9A6C\u94F6\u67AA\uFF0C\u4E00\u8EAB\u662F\u80C6\uFF0C\u8D75\u4E91\u5154\u662F\u8700\u5154\u5BB6\u6700\u9760\u8C31\u7684\u738B\u724C\u3002\u90A3\u5E74\u957F\u5742\u5761\u4E0A\uFF0C\u8D75\u4E91\u5154\u62CE\u7740\u672C\u547D\u957F\u67AA\u5F00\u542F\u5B64\u52C7\u5355\u5237\u6A21\u5F0F\u3002\u4E03\u6B21\u75AF\u72C2\u8D34\u8138\u8F93\u51FA\uFF0C\u6700\u7EC8\u5B8C\u6210\u6781\u9650\u62A4\u9556\u3002\u4E00\u751F\u6267\u7740\u4E8E\u5272\u8349\uFF0C\u7269\u7406\u8D85\u5EA6\u523A\u732C\u5BB6\u65E0\u6570\u9AD8\u624B\u3002\u4ED6\u7528\u6781\u81F4\u7684\u70C8\uFF0C\u634D\u536B\u4E86\u8700\u5154\u5BB6\u7684\u5A01\u4E25\uFF01",
  natu_guanyu: "\u7EA2\u8138\u7F8E\u9AEF\uFF0C\u81EA\u5E26\u50B2\u5A07\u7279\u6548\u3002\u5173\u7FBD\u5154\u4E00\u751F\u6700\u7231\u552F\u4E8C\uFF1A\u98D9\u8F66\u548C\u800D\u5200\u3002\u66FE\u9A91\u7740\u8D64\u5154\u53F7\u5343\u91CC\u72C2\u98D9\uFF0C\u4E00\u4E3E\u8BA9\u4E94\u5173\u5B89\u5168\u5458\u96C6\u4F53\u4E0B\u73ED\uFF1B\u53BB\u9F20\u9171\u5BB6\u5355\u5200\u5403\u5E2D\uFF0C\u8F6C\u5934\u53C8\u7ED9\u523A\u732C\u5BB6\u9001\u4E0A\u6CE1\u6C64\u5168\u5BB6\u6876\u3002\u6218\u529F\u4F1A\u88AB\u5C81\u6708\u78E8\u5E73\uFF0C\u4F46\u6709\u4E9B\u4E1C\u897F\u4E0D\u4F1A\uFF0C\u6BD4\u5982\u90A3\u4EFD\u8BA4\u51C6\u4E86\u5C31\u4E0D\u56DE\u5934\u7684\u4E49\u3002",
  natu_zhugeliang: "\u90A3\u5E74\u4E71\u4E16\uFF0C\u8BF8\u845B\u4EAE\u5154\u624B\u63E1\u6700\u5F31\u5267\u672C\uFF0C\u5374\u73A9\u51FA\u6700\u71C3\u9006\u88AD\u3002\u6447\u7FBD\u6247\uFF0C\u5B9A\u5929\u4E0B\uFF0C\u8054\u5408\u6C5F\u4E1C\u9F20\u9171\uFF0C\u4E00\u4E3E\u51FB\u788E\u523A\u732C\u5BB6\u7684\u91CE\u5FC3\u3002\u8349\u8239\u501F\u7BAD\u662F\u4ED6\u7684\u8179\u9ED1\uFF0C\u516D\u51FA\u7941\u5C71\u662F\u4ED6\u7684\u6267\u5FF5\u3002\u5373\u4FBF\u6700\u540E\u4E00\u523B\u8840\u6761\u89C1\u5E95\uFF0C\u4ED6\u4E5F\u4ECE\u672A\u653E\u5F03\u3002\u8FD9\u53EA\u50B2\u9AA8\u514D\u5B50\uFF0C\u7528\u4E00\u751F\u64E6\u4EAE\u4E86\u8700\u5154\u5BB6\u7684\u62DB\u724C\uFF01",
  mb_chitu: "\u8D64\u5154\uFF0C\u5E76\u5DDE\u4F20\u5947\u6218\u6597\u6A21\u677F\uFF0C\u5415\u5E03\u4EB2\u7B7E\u9650\u5B9A\u6B3E\u201C\u8D64\u7130\u5154\u5154\u201D\uFF01\u864E\u7262\u5173\u5355\u5237\u4E09\u82F1\u540E\u6FC0\u6D3B\u201C\u65E0\u53CC\u8BA4\u8BC1\u534F\u8BAE\u201D\uFF0C\u975E\u6B66\u795E\u7EA7\u6597\u9B42\u65E0\u6CD5\u5F00\u673A\u3002\u5E03\u6B81\u540E\u81EA\u52A8\u8F6C\u5165\u4F20\u5947\u5C01\u5B58\u6A21\u5F0F\uFF0C\u88AB\u5404\u8DEF\u8BF8\u4FAF\u4F9B\u4E3A\u201C\u6B66\u529B\u8BA1\u91CF\u539F\u673A\u201D\u3002\u4E3B\u6253\u4EBA\u4E2D\u9F99\u51E4\uFF0C\u673A\u4E2D\u8D64\u5154\uFF1B\u975E\u795E\u4E0D\u9A6D\uFF0C\u89C1\u9A7E\u5982\u6664\u3002",
  mb_dilu: "\u7684\u5362\uFF0C\u8346\u8944\u91CD\u6C2A\u9876\u914D\u673A\u7532\uFF0C\u8700\u6C49\u989C\u503C\u6218\u529B\u53CC\u5929\u82B1\u677F\uFF01\u81EA\u5E26\u9634\u95F4\u59A8\u4E3BBUG\uFF0C\u5386\u4EFB\u673A\u5E08\u5FC5\u7FFB\u8F66\uFF0C\u5760\u6DA7\u9047\u4F0F\u4E00\u6761\u9F99\uFF0C\u65E0\u4E00\u5E78\u514D\u3002\u5168\u4E09\u56FD\u673A\u7532\u699C\u5E38\u5E74\u9738\u699C\uFF0C\u5374\u8F7B\u6613\u65E0\u4EBA\u6562\u78B0\u7684\u968F\u673A\u5F69\u86CB\u6B3E\u3002\u4E3B\u6253\u5B9E\u529B\u5C01\u795E\uFF0C\u5168\u9760\u547D\u786C\uFF1B\u540D\u58F0\u5728\u5916\uFF0C\u6709\u5E02\u65E0\u9A7E!",
  mb_jueying: "\u7EDD\u5F71\uFF0C\u66F9\u9B4F\u5F71\u7CFBSSS\u7EA7\u673A\u7532\uFF0C\u66F9\u8001\u677F\u79C1\u4EBA\u5B9A\u5236\u6781\u901F\u62A4\u536B\u6B3E\uFF01\u6697\u5F71\u6D82\u5C42+\u95EA\u907F\u6302\u53CC\u5F00\uFF0C\u6781\u9650\u901A\u8FC7\u5B9B\u57CE\u5730\u72F1\u526F\u672C\u6D4B\u8BD5\u7684\u53F2\u8BD7\u7EA7\u7EDD\u7248\u673A\u7532\u3002\u5B9B\u57CE\u4E00\u5F79\uFF0C\u71C3\u547D\u6210\u795E\uFF0C\u540D\u5217\u66F9\u9B4F\u5FE0\u70C8\u699C\u699C\u9996\u3002\u4E3B\u6253\u6B64\u8EAB\u5982\u7535\uFF0C\u5149\u9634\u9006\u65A9\uFF1B\u5F71\u7CFB\u5FEB\u9012\uFF0C\u4F7F\u547D\u5FC5\u8FBE!",
  mb_muniu: "\u6728\u725B\u6D41\u9A6C\uFF0C\u201C\u8BF8\u845B\u77E9\u9635\u201D\u9996\u6B3E\u6982\u5FF5\u673A\u7532\uFF0C\u5317\u4F10\u7279\u4F9B\u9650\u91CF\u6B3E\u3002\u642D\u8F7D\u53CD\u91CD\u529B\u673A\u6838\u4E0E\u81EA\u9002\u5E94\u8D1F\u91CD\u534F\u8BAE\uFF0C\u6500\u5CA9\u6D89\u6C34\u4E0D\u5728\u8BDD\u4E0B\u3002\u53F8\u9A6C\u61FF\u6280\u672F\u7EC4\u62C6\u673A\u516B\u767E\u6B21\uFF0C\u65E0\u4E00\u6210\u529F\uFF0C\u76F4\u63A5\u6CA6\u4E3A\u4E09\u56FD\u519B\u5DE5\u5708\u5E74\u5EA6\u7B11\u67C4\u3002\u4E3B\u6253\u8700\u68B0\u9ED1\u7BB1\uFF0C\u9EC4\u725B\u5669\u68A6\uFF1B\u5B54\u660E\u9020\u7269\uFF0C\u7269\u7406\u8D85\u5EA6\u3002",
  jm_yuanshu: "\u96C6\u871C\u8881\u672F\uFF0C\u6DEE\u5357\u7EAF\u8840\u5E72\u996D\u54C8\u57FA\u7C73\uFF0C\u4E71\u4E16\u9876\u7EA7\u998B\u871C\u663E\u773C\u5305\u3002\u51FA\u8EAB\u56DB\u4E16\u4E09\u516C\u8C6A\u534E\u914D\u7F6E\uFF0C\u624B\u63E1\u7389\u73BA\u738B\u70B8\u5E95\u724C\uFF0C\u5374\u504F\u628A\u4E89\u9738\u5267\u672C\u53D8\u6210\u4E86\u300A\u8D25\u5BB6\u4E00\u767E\u96F6\u4E00\u5F0F\u300B\u3002\u6253\u4ED7\uFF1F\u4E0D\u5B58\u5728\u7684\uFF01\u6B63\u7ECF\u519B\u9600\u8C01\u968F\u8EAB\u5E26\u871C\u7F50\u554A\u5582\uFF01\u6700\u7EC8\u4F17\u53DB\u4EB2\u79BB\u3001\u5BB6\u5E95\u8D25\u5149\uFF0C\u8FD8\u4E0D\u5FD8\u6376\u5E8A\u5927\u53EB: \u201C\u871C\u5462\uFF01\u6211\u7684\u871C\u5462\uFF01\u201D\u4E3B\u6253\u4E00\u4E2A\u4EBA\u83DC\u7626\u8FD8\u5927\uFF0C\u6B7B\u4E86\u90FD\u8981\u751C\u3002",
  taipingsangong: "\u8BF7\u5206\u522B\u67E5\u770B\u300C\u5F20\u89D2\u300D\u3001\u300C\u5F20\u6881\u300D\u548C\u300C\u5F20\u5B9D\u300D\u7684\u6B66\u5C06\u4ECB\u7ECD\u3002",
  yuanshaoyuanshu: "\u8BF7\u5206\u522B\u67E5\u770B\u300C\u8881\u7ECD\u300D\u548C\u300C\u8881\u672F\u300D\u7684\u6B66\u5C06\u4ECB\u7ECD\u3002",
  tianji: "\u7530\u5FCC\uFF0C\u59AB\u59D3\uFF0C\u7530\u6C0F\uFF0C\u540D\u5FCC\uFF0C\u5B57\u5B50\u671F\uFF0C\u9648\u90E1\uFF08\u4ECA\u6CB3\u5357\u6DEE\u9633\u53BF\uFF09\u4EBA\u3002\u6218\u56FD\u65F6\u671F\u9F50\u56FD\u540D\u5C06\uFF0C\u5C01\u5730\u4E8E\u5F90\u5DDE\uFF08\u4ECA\u5C71\u4E1C\u6ED5\u5DDE\u5E02\uFF09\uFF0C\u6545\u53C8\u79F0\u5F90\u5DDE\u5B50\u671F\u3002\u51FA\u8EAB\u8D35\u65CF\uFF0C\u8D4F\u8BC6\u5B59\u8191\u7684\u624D\u80FD\uFF0C\u6536\u4E3A\u95E8\u5BA2\uFF0C\u53C2\u52A0\u8D5B\u9A6C\u6D3B\u52A8\u3002\u53C2\u52A0\u6842\u9675\u4E4B\u6218\uFF0C\u542C\u4ECE\u5B59\u8191\u7684\u53C2\u8C0B\uFF0C\u4EE5\u201C\u56F4\u9B4F\u6551\u8D75\u201D\u5927\u80DC\u9B4F\u519B\u3002\u53C2\u52A0\u9A6C\u9675\u4E4B\u6218\uFF0C\u542C\u4ECE\u5B59\u8191\u8C0B\u7565\uFF0C\u91C7\u7528\u201C\u51CF\u7076\u4E4B\u8BA1\u201D\uFF0C\u8BF1\u6740\u9B4F\u5C06\u5E9E\u6D93\u3002\u5C61\u7ACB\u519B\u529F\uFF0C\u53D7\u5230\u56FD\u76F8\u90B9\u5FCC\u9677\u5BB3\uFF0C\u9003\u4EA1\u4E8E\u695A\u56FD\uFF0C\u53D7\u5C01\u6C5F\u5357\u4E4B\u5730\u3002\u9F50\u5BA3\u738B\u5373\u4F4D\uFF0C\u8FD4\u56DE\u9F50\u56FD\uFF0C\u6062\u590D\u5B98\u804C\u3002",
  hanshiwuhu: "\u97E9\u5FB7\u200C\uFF0C\u97E9\u5BB6\u4E94\u864E\u4E4B\u9996\uFF0C\u897F\u51C9\u5927\u5C06\uFF0C\u5584\u4F7F\u5F00\u5C71\u5927\u65A7\uFF0C\u6709\u4E07\u592B\u4E0D\u5F53\u4E4B\u52C7\u3002\u4ED6\u819D\u4E0B\u6709\u56DB\u5B50\uFF1A\u97E9\u745B\u3001\u97E9\u7476\u3001\u97E9\u743C\u548C\u97E9\u742A\u200C\uFF0C\u4E00\u95E8\u5E76\u79F0\u201C\u97E9\u5BB6\u4E94\u864E\u201D\u3002",
  zishu: "\u5B50\u9F20\uFF0C\u5341\u4E8C\u751F\u8096\u4E4B\u4E00\u3002",
  chouniu: "\u4E11\u725B\uFF0C\u5341\u4E8C\u751F\u8096\u4E4B\u4E00\u3002",
  yinhu: "\u5BC5\u864E\uFF0C\u5341\u4E8C\u751F\u8096\u4E4B\u4E00\u3002",
  maotu: "\u536F\u5154\uFF0C\u5341\u4E8C\u751F\u8096\u4E4B\u4E00\u3002",
  chenlong: "\u8FB0\u9F99\uFF0C\u5341\u4E8C\u751F\u8096\u4E4B\u4E00\u3002",
  sishe: "\u5DF3\u86C7\uFF0C\u5341\u4E8C\u751F\u8096\u4E4B\u4E00\u3002",
  wuma: "\u5348\u9A6C\uFF0C\u5341\u4E8C\u751F\u8096\u4E4B\u4E00\u3002",
  weiyang: "\u672A\u7F8A\uFF0C\u5341\u4E8C\u751F\u8096\u4E4B\u4E00\u3002",
  shenhou: "\u7533\u7334\uFF0C\u5341\u4E8C\u751F\u8096\u4E4B\u4E00\u3002",
  youji: "\u9149\u9E21\uFF0C\u5341\u4E8C\u751F\u8096\u4E4B\u4E00\u3002",
  xugou: "\u620C\u72D7\uFF0C\u5341\u4E8C\u751F\u8096\u4E4B\u4E00\u3002",
  haizhu: "\u4EA5\u732A\uFF0C\u5341\u4E8C\u751F\u8096\u4E4B\u4E00\u3002",
  nianshou: "\u5E74\u517D\uFF0C\u53C8\u540D\u201C\u5E74\u201D\uFF0C\u662F\u4E2D\u56FD\u6C11\u4FD7\u795E\u8BDD\u4F20\u8BF4\u4E2D\u7684\u6076\u517D\uFF0C\u6700\u65E9\u51FA\u81EA\u6E05\u672B\u6C11\u521D\u7684\u62A5\u520A\u6587\u7AE0\u300A\u6CAA\u58D6\u8BDD\u65E7\u5F55\u300B\uFF0C\u4E3A\u5929\u754C\u4E00\u53EA\u88AB\u9501\u5728\u77F3\u67F1\u4E0A\u7684\u52A8\u7269\uFF0C\u7531\u7D2B\u5FAE\u661F\u541B\u770B\u7BA1\u3002\u76F8\u4F20\u53E4\u65F6\u5019\uFF0C\u6BCF\u5230\u65B0\u5E74\u4E4B\u591C\u5C31\u4F1A\u6709\u51F6\u6B8B\u7684\u602A\u517D\u95EF\u5165\u6751\u843D\u5403\u4EBA\uFF0C\u6545\u540D\u5E74\u517D\u3002\u4E4B\u540E\u4EBA\u4EEC\u53D1\u73B0\u5E74\u517D\u6709\u4E09\u6015\uFF0C\u5373\u5DE8\u54CD\u3001\u7EA2\u8272\u4E0E\u706B\u5149\uFF0C\u4E8E\u662F\u5BB6\u5BB6\u6237\u6237\u6BCF\u5E74\u653E\u7206\u7AF9\u3001\u8D34\u6625\u8054\u3001\u70B9\u706F\u706B\u7528\u4EE5\u5413\u8DD1\u5E74\u517D\uFF0C\u8FD9\u4E9B\u4E60\u60EF\u9010\u6E10\u6210\u4E3A\u4E86\u8FC7\u5E74\u7684\u4E60\u4FD7\u3002\u636E\u300A\u91D1\u521A\u94BB\u62A5\xB7\u8BF4\u8FC7\u5E74\u300B\u8BB0\u8F7D\uFF0C\u5E74\u517D\u7684\u5916\u5F62\u50CF\u72EE\u5B50\u548C\u72D7\u7684\u6DF7\u5408\u4F53\uFF0C\u6E90\u4E8E\u7D2B\u5FAE\u9AD8\u7167\u5E74\u753B\u3002\u300A\u94C1\u62A5\xB7\u5E74\u517D\u300B\u4E2D\u6709\u8F7D\u5E74\u517D\u4F53\u578B\u5E9E\u5927\uFF0C\u5934\u751F\u72EC\u89D2\u3002\u300A\u5927\u516C\u62A5\xB7\u5E74\u5173\u8003\u300B\u4E2D\u79F0\u5E74\u517D\u6709\u4E00\u8EAB\u96EA\u767D\u7684\u6BDB\uFF0C\u6240\u5230\u4E4B\u5904\u51FA\u73B0\u7C89\u767D\u8272\u8DB3\u5370\u3002\u300A\u65B0\u6C11\u665A\u62A5\xB7\u5E74\u7684\u6545\u4E8B\u300B\u4E4B\u4E2D\u5219\u79F0\u5E74\u517D\u957F\u7740\u53CC\u5934\u3001\u56DB\u8033\u548C\u516B\u817F\u3002\u300A\u4EBA\u6C11\u65E5\u62A5\xB7\u8FC7\u5E74\u7684\u4F20\u8BF4\u548C\u98CE\u4FD7\u300B\u63D0\u53CA\u5E74\u517D\u957F\u7740\u8840\u76C6\u5927\u53E3\u3002",
  weiqing: "\u536B\u9752\uFF08\uFF1F\uFF0D\u524D106\u5E74\uFF09\uFF0C\u5B57\u4EF2\u537F\u3002\u6CB3\u4E1C\u90E1\u5E73\u9633\u53BF\uFF08\u4ECA\u5C71\u897F\u7701\u4E34\u6C7E\u5E02\uFF09\u4EBA\u3002\u4E2D\u56FD\u897F\u6C49\u65F6\u671F\u519B\u4E8B\u5BB6\uFF0C\u6C11\u65CF\u82F1\u96C4\u3002\u6C49\u6B66\u5E1D\u7687\u540E\u536B\u5B50\u592B\u4E4B\u5F1F\u3001\u5927\u53F8\u9A6C\u9AA0\u9A91\u5C06\u519B\u970D\u53BB\u75C5\u4E4B\u8205\u3002\u536B\u9752\u4ECE\u5C0F\u4E3A\u7267\u7AE5\uFF0C\u53D7\u5C3D\u82E6\u695A\u3002\u6210\u5E74\u540E\uFF0C\u5728\u5E73\u9633\u516C\u4E3B\u5E9C\u4E2D\u4E3A\u9A91\u5974\u3002\u540E\u56E0\u536B\u5B50\u592B\u88AB\u9009\u5165\u5BAB\uFF0C\u800C\u53D7\u5230\u6B66\u5E1D\u9752\u7750\uFF0C\u88AB\u63D0\u4E3A\u5EFA\u7AE0\u76D1\u3001\u4F8D\u4E2D\u3002\u540E\u8FC1\u592A\u4E2D\u5927\u592B\u3002\u5143\u5149\u516D\u5E74\uFF08\u524D129\u5E74\uFF09\uFF0C\u5347\u4EFB\u8F66\u9A91\u5C06\u519B\uFF0C\u5728\u62B5\u6297\u5308\u5974\u5165\u4FB5\u7684\u56DB\u8DEF\u6C49\u519B\u4E09\u8DEF\u5747\u906D\u5931\u5229\u7684\u60C5\u51B5\u4E0B\uFF0C\u4E8E\u9F99\u57CE\u4E4B\u6218\u5927\u80DC\u800C\u5F52\uFF0C\u5F97\u5C01\u5173\u5185\u4FAF\u3002\u5143\u6714\u4E8C\u5E74\uFF08\u524D127\u5E74\uFF09\uFF0C\u7387\u519B\u7A81\u88AD\u5308\u5974\uFF0C\u53D1\u8D77\u6CB3\u5357\u6218\u5F79\uFF0C\u4E00\u4E3E\u6536\u590D\u6CB3\u5957\u5730\u533A\uFF0C\u7F6E\u6714\u65B9\u90E1\u3002\u56E0\u529F\u8FDB\u5C01\u4E3A\u957F\u5E73\u4FAF\u3002\u5143\u6714\u4E94\u5E74\uFF08\u524D124\u5E74\uFF09\uFF0C\u5308\u5974\u5206\u4E09\u8DEF\u5927\u4E3E\u5357\u4E0B\uFF0C\u536B\u9752\u5229\u7528\u5308\u5974\u53F3\u8D24\u738B\u50B2\u6162\u8F7B\u654C\u3001\u9EBB\u75F9\u5927\u610F\u7684\u5F31\u70B9\uFF0C\u4E58\u591C\u5954\u88AD\uFF0C\u56F4\u8FFD\u5835\u6740\uFF0C\u53C8\u83B7\u5927\u80DC\u3002\u6218\u540E\u8FDB\u62DC\u5927\u5C06\u519B\u3002\u6B21\u5E74\uFF0C\u4E24\u5EA6\u7EDF\u9886\u516C\u5B59\u6556\u7B49\u516D\u5C06\u519B\u51FA\u5B9A\u8944\uFF0C\u91CD\u521B\u5308\u5974\u5355\u4E8E\u4E3B\u529B\u3002\u5143\u72E9\u56DB\u5E74\uFF08\u524D119\u5E74\uFF09\uFF0C\u4E0E\u970D\u53BB\u75C5\u5206\u5175\u5317\u4F10\uFF0C\u5728\u5927\u6F20\u906D\u9047\u5355\u4E8E\u4E3B\u529B\uFF0C\u529B\u6218\u7834\u654C\uFF0C\u5E76\u8FFD\u9010\u81F3\u8D75\u4FE1\u57CE\uFF0C\u70E7\u5176\u79EF\u7C9F\u800C\u8FD8\u3002\u6B64\u6218\u540E\uFF0C\u5308\u5974\u8FDC\u9041\uFF0C\u201C\u6F20\u5357\u65E0\u738B\u5EAD\u201D\u3002\u536B\u9752\u56E0\u529F\u52A0\u62DC\u5927\u53F8\u9A6C\u5927\u5C06\u519B\uFF0C\u4E0E\u970D\u53BB\u75C5\u540C\u638C\u519B\u653F\u3002\u5143\u5C01\u4E94\u5E74\uFF08\u524D106\u5E74\uFF09\uFF0C\u536B\u9752\u75C5\u6545\u3002\u6B66\u5E1D\u8D50\u8C25\u53F7\u201C\u70C8\u201D\uFF0C\u5141\u8BB8\u5176\u966A\u846C\u8302\u9675\uFF0C\u5E76\u6309\u7167\u9634\u5C71\u5F62\u72B6\u4E3A\u5176\u4FEE\u7B51\u5893\u51A2\u3002\u536B\u9752\u867D\u6218\u529F\u5353\u8457\uFF0C\u5730\u4F4D\u5C0A\u5D07\uFF0C\u4F46\u4E0D\u4EE5\u6743\u52BF\u6811\u515A\uFF0C\u4E0D\u5E72\u9884\u671D\u653F\u3002\u4ED6\u52E4\u6064\u58EB\u5352\uFF0C\u9887\u5F97\u4EBA\u5FC3\u3002\u4E00\u751F\u4E03\u6B21\u51FA\u51FB\u5308\u5974\uFF0C\u6536\u53D6\u6CB3\u5357\u5730\uFF0C\u4E3A\u6C49\u6B66\u5E1D\u65F6\u671F\u6C49\u671D\u5728\u6C49\u5308\u6218\u4E89\u4E2D\u6240\u53D6\u5F97\u7684\u80DC\u5229\u4F5C\u51FA\u5DE8\u5927\u7684\u8D21\u732E\u3002\u5176\u6307\u6325\u9A91\u5175\u96C6\u56E2\u8FDB\u884C\u6C99\u6F20\u4F5C\u6218\u7684\u519B\u4E8B\u5B9E\u8DF5\u6240\u53CD\u6620\u7684\u519B\u4E8B\u601D\u60F3\uFF0C\u5177\u6709\u521B\u9020\u6027\uFF0C\u53D7\u5230\u540E\u4EBA\u91CD\u89C6\u3002",
  liuxiecaojie: "\u8BF7\u5206\u522B\u67E5\u770B\u300C\u5218\u534F\u300D\u548C\u300C\u66F9\u8282\u300D\u7684\u6B66\u5C06\u4ECB\u7ECD\u3002",
  dc_noname: " ",
  wuhujiang: "\u8BF7\u5206\u522B\u67E5\u770B\u300C\u5173\u7FBD\u300D\u3001\u300C\u5F20\u98DE\u300D\u3001\u300C\u8D75\u4E91\u300D\u3001\u300C\u9A6C\u8D85\u300D\u548C\u300C\u9EC4\u5FE0\u300D\u7684\u6B66\u5C06\u4ECB\u7ECD\u3002",
  quyuan: "\u5C48\u539F\uFF08\u7EA6\u524D340\u5E74\uFF5E\u524D278\u5E74\uFF09\uFF0C\u8288\u59D3\uFF08\u4E00\u4F5C\u5B2D\u59D3\uFF09\uFF0C\u5C48\u6C0F\uFF0C\u540D\u5E73\uFF0C\u5B57\u539F\uFF0C\u53C8\u81EA\u4E91\u540D\u6B63\u5219\uFF0C\u5B57\u7075\u5747\uFF0C\u51FA\u751F\u4E8E\u695A\u56FD\u4E39\u9633\u79ED\u5F52\uFF08\u4ECA\u6E56\u5317\u7701\u5B9C\u660C\u5E02\uFF09\uFF0C\u6218\u56FD\u65F6\u671F\u695A\u56FD\u8BD7\u4EBA\u3001\u653F\u6CBB\u5BB6\u3002\u695A\u6B66\u738B\u718A\u901A\u4E4B\u5B50\u5C48\u7455\u7684\u540E\u4EE3\uFF08\u4E00\u8BF4\u5C48\u6C0F\u7684\u6765\u6E90\u662F\u897F\u5468\u524D\u671F\u7684\u695A\u56FD\u4EBA\u5C48\u7D03\uFF09\u3002\u5C48\u539F\u5C11\u5E74\u65F6\u53D7\u8FC7\u826F\u597D\u7684\u6559\u80B2\uFF0C\u535A\u95FB\u5F3A\u8BC6\uFF0C\u5FD7\u5411\u8FDC\u5927\u3002\u65E9\u5E74\u53D7\u695A\u6000\u738B\u4FE1\u4EFB\uFF0C\u4EFB\u5DE6\u5F92\u3001\u4E09\u95FE\u5927\u592B\uFF0C\u517C\u7BA1\u5185\u653F\u5916\u4EA4\u5927\u4E8B\u3002\u63D0\u5021\u201C\u7F8E\u653F\u201D\uFF0C\u4E3B\u5F20\u5BF9\u5185\u4E3E\u8D24\u4EFB\u80FD\uFF0C\u4FEE\u660E\u6CD5\u5EA6\uFF0C\u5BF9\u5916\u529B\u4E3B\u8054\u9F50\u6297\u79E6\u3002\u56E0\u906D\u8D35\u65CF\u6392\u6324\u8BFD\u8C24\uFF0C\u88AB\u5148\u540E\u6D41\u653E\u81F3\u6C49\u5317\u548C\u6C85\u6E58\u6D41\u57DF\u3002\u524D278\u5E74\uFF0C\u695A\u56FD\u90E2\u90FD\u88AB\u79E6\u519B\u653B\u7834\u540E\uFF0C\u81EA\u6C89\u4E8E\u6C68\u7F57\u6C5F\uFF0C\u4EE5\u8EAB\u6B89\u695A\u56FD\u3002\u5C48\u539F\u662F\u4E2D\u56FD\u5386\u53F2\u4E0A\u4E00\u4F4D\u4F1F\u5927\u7684\u7231\u56FD\u8BD7\u4EBA\uFF0C\u4E2D\u56FD\u6D6A\u6F2B\u4E3B\u4E49\u6587\u5B66\u7684\u5960\u57FA\u4EBA\uFF0C\u201C\u695A\u8F9E\u201D\u7684\u521B\u7ACB\u8005\u548C\u4EE3\u8868\u4F5C\u5BB6\uFF0C\u5F00\u8F9F\u4E86\u201C\u9999\u8349\u7F8E\u4EBA\u201D\u7684\u4F20\u7EDF\uFF0C\u88AB\u8A89\u4E3A\u201C\u695A\u8F9E\u4E4B\u7956\u201D\uFF0C\u695A\u56FD\u6709\u540D\u7684\u8F9E\u8D4B\u5BB6\u5B8B\u7389\u3001\u5510\u52D2\u3001\u666F\u5DEE\u90FD\u53D7\u5230\u5C48\u539F\u7684\u5F71\u54CD\u3002\u5C48\u539F\u4F5C\u54C1\u7684\u51FA\u73B0\uFF0C\u6807\u5FD7\u7740\u4E2D\u56FD\u8BD7\u6B4C\u8FDB\u5165\u4E86\u4E00\u4E2A\u7531\u5927\u96C5\u6B4C\u5531\u5230\u6D6A\u6F2B\u72EC\u521B\u7684\u65B0\u65F6\u4EE3\uFF0C\u5176\u4E3B\u8981\u4F5C\u54C1\u6709\u300A\u79BB\u9A9A\u300B\u300A\u4E5D\u6B4C\u300B\u300A\u4E5D\u7AE0\u300B\u300A\u5929\u95EE\u300B\u7B49\u3002\u4EE5\u5C48\u539F\u4F5C\u54C1\u4E3A\u4E3B\u4F53\u7684\u300A\u695A\u8F9E\u300B\u662F\u4E2D\u56FD\u6D6A\u6F2B\u4E3B\u4E49\u6587\u5B66\u7684\u6E90\u5934\u4E4B\u4E00\uFF0C\u5BF9\u540E\u4E16\u8BD7\u6B4C\u4EA7\u751F\u4E86\u6DF1\u8FDC\u5F71\u54CD\u3002\u6210\u4E3A\u4E2D\u56FD\u6587\u5B66\u53F2\u4E0A\u7684\u7480\u74A8\u660E\u73E0\uFF0C\u201C\u9038\u54CD\u4F1F\u8F9E\uFF0C\u5353\u7EDD\u4E00\u4E16\u201D\u3002\u201C\u8DEF\u6F2B\u6F2B\u5176\u4FEE\u8FDC\u516E\uFF0C\u543E\u5C06\u4E0A\u4E0B\u800C\u6C42\u7D22\u201D\uFF0C\u5C48\u539F\u7684\u201C\u6C42\u7D22\u201D\u7CBE\u795E\uFF0C\u6210\u4E3A\u540E\u4E16\u4EC1\u4EBA\u5FD7\u58EB\u6240\u4FE1\u5949\u548C\u8FFD\u6C42\u7684\u4E00\u79CD\u9AD8\u5C1A\u7CBE\u795E\u3002",
  sunwukong: "\u5B59\u609F\u7A7A\u662F\u4E2D\u56FD\u53E4\u5178\u5C0F\u8BF4\u300A\u897F\u6E38\u8BB0\u300B\u7684\u4E3B\u4EBA\u516C\uFF0C\u4E5F\u662F\u4E2D\u56FD\u795E\u8BDD\u4E2D\u7684\u6C11\u4FD7\u795E\u7947\u4E4B\u4E00\uFF0C\u660E\u4EE3\u767E\u56DE\u672C\u300A\u897F\u6E38\u8BB0\u300B\u4E66\u4E2D\u6700\u4E3A\u6DF1\u5165\u4EBA\u5FC3\u7684\u5F62\u8C61\u4E4B\u4E00\u3002\u300A\u897F\u6E38\u8BB0\u300B\u4E2D\u7684\u5B59\u609F\u7A7A\u672C\u662F\u5929\u5730\u751F\u6210\u7684\u4E00\u4E2A\u77F3\u7334\uFF0C\u7387\u9886\u7FA4\u7334\u5728\u82B1\u679C\u5C71\u6C34\u5E18\u6D1E\u8FC7\u7740\u900D\u9065\u81EA\u5728\u7684\u65E5\u5B50\uFF0C\u540E\u6765\u4E3A\u5B66\u4E60\u957F\u751F\u7684\u6CD5\u672F\u800C\u62DC\u83E9\u63D0\u7956\u5E08\u4E3A\u5E08\uFF0C\u5B66\u4F1A\u4E86\u4E03\u5341\u4E8C\u53D8\u548C\u7B4B\u6597\u4E91\u7B49\u7EDD\u6280\u3002\u540E\u6765\u4ED6\u524D\u5F80\u4E1C\u6D77\u9F99\u5BAB\u593A\u53D6\u5982\u610F\u91D1\u7B8D\u68D2\uFF0C\u53C8\u5927\u95F9\u5730\u5E9C\u52FE\u4E86\u751F\u6B7B\u7C3F\uFF0C\u60CA\u52A8\u5929\u5EAD\uFF0C\u5929\u5EAD\u4E24\u6B21\u6D3E\u5175\u5F81\u8BA8\u82B1\u679C\u5C71\uFF0C\u4ECD\u7136\u964D\u4ED6\u4E0D\u5F97\uFF0C\u53EA\u597D\u8BF7\u897F\u5929\u5982\u6765\u4F5B\u7956\u524D\u6765\u52A9\u9635\u3002\u5982\u6765\u4F5B\u7956\u4EE5\u4E94\u884C\u5C71\u5C06\u609F\u7A7A\u538B\u5728\u5C71\u4E0B\u4E94\u767E\u5E74\u3002\u4E94\u767E\u5E74\u540E\uFF0C\u609F\u7A7A\u5728\u89C2\u97F3\u83E9\u8428\u7684\u6307\u70B9\u4E0B\u62DC\u5510\u50E7\u4E3A\u5E08\uFF0C\u5E76\u8DDF\u968F\u5510\u50E7\u524D\u5F80\u897F\u5929\u6C42\u53D6\u771F\u7ECF\u3002\u8DEF\u4E0A\u5510\u50E7\u53C8\u6536\u4E86\u732A\u516B\u6212\u3001\u6C99\u548C\u5C1A\u4E24\u4E2A\u5F92\u5F1F\uFF0C\u4F17\u4EBA\u5728\u9014\u4E2D\u65A9\u5996\u9664\u9B54\u3001\u5386\u7ECF\u78E8\u96BE\uFF0C\u7EC8\u4E8E\u53D6\u5F97\u771F\u7ECF\uFF0C\u4FEE\u6210\u6B63\u679C\u3002",
  longwang: "\u4E1C\u6D77\u9F99\u738B\uFF0C\u540D\u6556\u5E7F\uFF0C\u662F\u4E2D\u56FD\u53E4\u4EE3\u795E\u8BDD\u4F20\u8BF4\u4E2D\u7684\u9F99\u65CF\u4E4B\u738B\uFF0C\u4E3A\u201C\u56DB\u6D77\u9F99\u738B\u201D\u4E4B\u9996\uFF0C\u4EA6\u4E3A\u6240\u6709\u6C34\u65CF\u4E4B\u738B\u3002\u7EDF\u6CBB\u4E1C\u6D77\u4E4B\u6D0B\uFF0C\u4E3B\u5BB0\u7740\u96E8\u6C34\u3001\u96F7\u9E23\u3001\u6D2A\u707E\u3001\u6D77\u6F6E\u3001\u6D77\u5578\u7B49\u3002\u66FE\u4E0B\u9677\u4E1C\u4EAC\u3001\u6C34\u6DF9\u9648\u5858\u5173\uFF08\u5F71\u89C6\u8BBE\u5B9A\uFF09\u3002\u5728\u4E2D\u56FD\u4EE5\u4E1C\u65B9\u4E3A\u5C0A\u4F4D\uFF0C\u6309\u5468\u6613\u6765\u8BF4\u4E1C\u4E3A\u9633\uFF0C\u6545\u6B64\u4E1C\u6D77\u9F99\u738B\u6392\u7B2C\u4E00\u4FBF\u662F\u7406\u6240\u5E94\u5F53\u3002\u5E38\u8BB0\u8F7D\u4E8E\u300A\u897F\u6E38\u8BB0\u300B\u300A\u5C01\u795E\u6F14\u4E49\u300B\u300A\u4E09\u6559\u641C\u795E\u5927\u5168\u300B\u7B49\u6587\u5B66\u5178\u7C4D\u3002\u4E1C\u6D77\u9F99\u738B\u5C45\u4E8E\u4E1C\u6D77\u7684\u6D77\u5E95\u6C34\u6676\u5BAB\uFF08\u82B1\u679C\u5C71\u7011\u5E03\u987A\u6D41\u53EF\u76F4\u62B5\u9F99\u5BAB\uFF09\u3002\u867D\u4E3A\u53F8\u96E8\u4E4B\u795E\uFF0C\u4F46\u5176\u4FDD\u6301\u7740\u8F83\u5927\u7684\u7279\u6B8A\u81EA\u7531\u6027\uFF0C\u4EBA\u95F4\u964D\u96E8\u7531\u5176\u5B83\u6C5F\u6CB3\u6E56\u4E95\u9F99\u738B\u5B8C\u6210\uFF0C\u5F88\u5C11\u9700\u8981\u4E1C\u6D77\u9F99\u738B\u4EB2\u81EA\u964D\u96E8\u3002\u6D77\u6D0B\u7BA1\u8F96\u4E4B\u6743\u4E3A\u9F99\u738B\u6240\u6709\uFF0C\u5929\u5EAD\u4E00\u822C\u4EFB\u5176\u81EA\u6CBB\u3002",
  taoshen: "\u6D9B\u795E\uFF0C\u662F\u53F8\u638C\u94B1\u5858\u6C5F\u7684\u795E\uFF0C\u4F20\u8BF4\u5176\u539F\u578B\u4E3A\u6625\u79CB\u6218\u56FD\u65F6\u671F\u7684\u5434\u56FD\u5927\u81E3\u4F0D\u5B50\u80E5\u3002\u4F0D\u5B50\u80E5\u4ECE\u695A\u56FD\u6295\u5954\u5434\u56FD\uFF0C\u4E3A\u5434\u56FD\u7ACB\u4E0B\u4E86\u6C57\u9A6C\u529F\u52B3\uFF1B\u4F46\u5434\u738B\u592B\u5DEE\u542C\u4FE1\u592A\u5BB0\u4F2F\u56AD\u7684\u8C17\u8A00\uFF0C\u9010\u6E10\u758F\u8FDC\u4E86\u4F0D\u5B50\u80E5\uFF0C\u6700\u540E\u8FD8\u8D50\u6B7B\u4E86\u4ED6\u3002\u4F0D\u5B50\u80E5\u542B\u51A4\u8EAB\u4EA1\uFF0C\u5341\u5206\u60B2\u6124\uFF0C\u505A\u51FA\u4E86\u5434\u56FD\u706D\u4EA1\u7684\u9884\u8A00\u540E\u81EA\u6740\u3002\u66B4\u6012\u7684\u592B\u5DEE\u4E0B\u4EE4\u7528\u76AE\u9769\u5305\u88F9\u4F4F\u4F0D\u5B50\u80E5\u7684\u5C38\u8EAB\uFF0C\u5728\u4E94\u6708\u4E94\u65E5\u8FD9\u5929\u4E22\u8FDB\u94B1\u5858\u6C5F\u3002\u767E\u59D3\u53EF\u601C\u4F0D\u5B50\u80E5\u5FE0\u4E8E\u5434\u738B\u5374\u906D\u53D7\u60E8\u6B7B\uFF0C\u56E0\u6B64\u5C06\u4E94\u6708\u4E94\u65E5\u8FD9\u4E00\u5929\u5B9A\u4E3A\u8282\u65E5\uFF0C\u4EE5\u6B64\u7EAA\u5FF5\u4F0D\u5B50\u80E5\uFF0C\u8FD9\u4E5F\u662F\u7AEF\u5348\u8282\u7684\u6765\u5386\u4E4B\u4E00\u3002",
  libai: "\u674E\u767D\uFF08701\u5E742\u670828\u65E5\u2014762\u5E7412\u6708\uFF09\uFF0C\u5B57\u592A\u767D\uFF0C\u53F7\u9752\u83B2\u5C45\u58EB\uFF0C\u7956\u7C4D\u9647\u897F\u6210\u7EAA\uFF08\u4ECA\u7518\u8083\u7701\u79E6\u5B89\u53BF\uFF09\uFF0C\u51FA\u751F\u4E8E\u8700\u90E1\u7EF5\u5DDE\u660C\u9686\u53BF\uFF08\u4E00\u8BF4\u51FA\u751F\u4E8E\u897F\u57DF\u788E\u53F6\uFF09\u3002\u5510\u671D\u4F1F\u5927\u7684\u6D6A\u6F2B\u4E3B\u4E49\u8BD7\u4EBA\uFF0C\u51C9\u6B66\u662D\u738B\u674E\u66A0\u4E5D\u4E16\u5B59\u3002<br>\u4E3A\u4EBA\u723D\u6717\u5927\u65B9\uFF0C\u4E50\u4E8E\u4EA4\u53CB\uFF0C\u7231\u597D\u996E\u9152\u4F5C\u8BD7\uFF0C\u540D\u5217\u201C\u9152\u4E2D\u516B\u4ED9\u201D\u3002\u66FE\u7ECF\u5F97\u5230\u5510\u7384\u5B97\u674E\u9686\u57FA\u8D4F\u8BC6\uFF0C\u62C5\u4EFB\u7FF0\u6797\u5B66\u58EB\uFF0C\u8D50\u91D1\u653E\u8FD8\uFF0C\u6E38\u5386\u5168\u56FD\uFF0C\u5148\u540E\u8FCE\u5A36\u5BB0\u76F8\u8BB8\u5709\u5E08\u3001\u5B97\u695A\u5BA2\u7684\u5B59\u5973\u3002\u5510\u8083\u5B97\u5373\u4F4D\u540E\uFF0C\u5377\u5165\u6C38\u738B\u4E4B\u4E71\uFF0C\u6D41\u653E\u591C\u90CE\uFF0C\u8F97\u8F6C\u5230\u8FBE\u5F53\u6D82\u53BF\u4EE4\u674E\u9633\u51B0\u5BB6\u3002\u4E0A\u5143\u4E8C\u5E74\uFF0C\u53BB\u4E16\uFF0C\u65F6\u5E74\u516D\u5341\u4E8C\u3002<br>\u8457\u6709\u300A\u674E\u592A\u767D\u96C6\u300B\uFF0C\u4EE3\u8868\u4F5C\u6709\u300A\u671B\u5E90\u5C71\u7011\u5E03\u300B\u300A\u884C\u8DEF\u96BE\u300B\u300A\u8700\u9053\u96BE\u300B\u300A\u5C06\u8FDB\u9152\u300B\u300A\u65E9\u53D1\u767D\u5E1D\u57CE\u300B\u7B49\u3002\u674E\u767D\u6240\u4F5C\u8BCD\u8D4B\uFF0C\u5C31\u5176\u5F00\u521B\u610F\u4E49\u53CA\u827A\u672F\u6210\u5C31\u800C\u8A00\uFF0C\u4EAB\u6709\u6781\u4E3A\u5D07\u9AD8\u7684\u5730\u4F4D\uFF0C\u540E\u4E16\u8A89\u4E3A\u201C\u8BD7\u4ED9\u201D\uFF0C\u4E0E\u8BD7\u5723\u675C\u752B\u5E76\u79F0\u201C\u674E\u675C\u201D\u3002",
  sunyang: "\u5B59\u6768\uFF0C1991\u5E7412\u67081\u65E5\u751F\u4E8E\u6D59\u6C5F\u676D\u5DDE\uFF0C\u7537\u5B501500\u7C73\u81EA\u7531\u6CF3\u4E16\u754C\u7EAA\u5F55\u4FDD\u6301\u8005\uFF0C\u7537\u5B50400\u7C73\u81EA\u7531\u6CF3\u5965\u8FD0\u4F1A\u7EAA\u5F55\u4FDD\u6301\u8005\u3002\u5E74\u4F26\u6566\u5965\u8FD0\u4F1A\u7537\u5B50400\u7C73\u81EA\u7531\u6CF3\u3001\u7537\u5B501500\u7C73\u81EA\u7531\u6CF3\u51A0\u519B\uFF1B2016\u5E74\u91CC\u7EA6\u5965\u8FD0\u4F1A\u7537\u5B50200\u7C73\u81EA\u7531\u6CF3\u51A0\u519B\u3002\u5B59\u6768\u662F\u4E16\u754C\u6CF3\u575B\u5386\u53F2\u4E0A\u552F\u4E00\u4E00\u4F4D\u7537\u5B50200\u7C73\u81EA\u7531\u6CF3\u3001\u7537\u5B50400\u7C73\u81EA\u7531\u6CF3\u3001\u7537\u5B501500\u7C73\u81EA\u7531\u6CF3\u7684\u5965\u8FD0\u4F1A\u4E16\u9526\u8D5B\u5927\u6EE1\u8D2F\u51A0\u519B\u5F97\u4E3B\uFF0C\u53F2\u4E0A\u552F\u4E00\u4E00\u4F4D\u7537\u5B50400\u7C73\u81EA\u7531\u6CF3\u4E16\u9526\u8D5B\u56DB\u8FDE\u51A0\uFF0C\u552F\u4E00\u4E00\u4F4D\u7537\u5B50800\u7C73\u81EA\u7531\u6CF3\u4E16\u9526\u8D5B\u4E09\u8FDE\u51A0\uFF0C\u7537\u5B50\u81EA\u7531\u6CF3\u4E2A\u4EBA\u5355\u9879\u91D1\u724C\u6570\u5C45\u4E16\u754C\u7B2C\u4E00\u3002",
  yeshiwen: "\u53F6\u8BD7\u6587\uFF0C1996\u5E743\u67081\u65E5\u751F\u4E8E\u6D59\u6C5F\u7701\u676D\u5DDE\u5E02\uFF0C\u4E2D\u56FD\u5973\u5B50\u6E38\u6CF3\u961F\u8FD0\u52A8\u5458\uFF0C\u5973\u5B50200\u7C73\u6DF7\u5408\u6CF3\u5965\u8FD0\u4F1A\u7EAA\u5F55\u4FDD\u6301\u8005\u3002\u53F6\u8BD7\u6587\u662F\u4E2D\u56FD\u6CF3\u575B\u9996\u4F4D\u96C6\u5965\u8FD0\u4F1A\u3001\u957F\u6C60\u4E16\u9526\u8D5B\u3001\u77ED\u6C60\u4E16\u9526\u8D5B\u3001\u6E38\u6CF3\u4E16\u754C\u676F\u3001\u4E9A\u8FD0\u4F1A\u3001\u5168\u8FD0\u4F1A\u51A0\u519B\u4E8E\u4E00\u8EAB\u7684\u8FD0\u52A8\u5458\uFF0C\u6210\u4E3A\u4E2D\u56FD\u6CF3\u575B\u9996\u4E2A\u91D1\u6EE1\u8D2F\u30022010\u5E74\u5E7F\u5DDE\u4E9A\u8FD0\u4F1A\u5973\u5B50200\u7C73\u548C400\u7C73\u4E2A\u4EBA\u6DF7\u5408\u6CF3\u51A0\u519B\u30022011\u5E74\u4E0A\u6D77\u4E16\u754C\u6E38\u6CF3\u9526\u6807\u8D5B\u5973\u5B50200\u7C73\u6DF7\u5408\u6CF3\u51A0\u519B\u30022012\u5E74\u4F26\u6566\u5965\u8FD0\u4F1A\u5973\u5B50200\u7C73\u6DF7\u5408\u6CF3\u3001400\u7C73\u6DF7\u5408\u6CF3\u51A0\u519B\u30022012\u5E74\u4F0A\u65AF\u5766\u5E03\u5C14\u77ED\u6C60\u4E16\u9526\u8D5B\u5973\u5B50200\u7C73\u6DF7\u5408\u6CF3\u51A0\u519B\u30022013\u5E74\u8FBD\u5B81\u5168\u8FD0\u4F1A\u5973\u5B50200\u7C73\u3001400\u7C73\u6DF7\u5408\u6CF3\u51A0\u519B\u30022016\u5E74\u91CC\u7EA6\u5965\u8FD0\u4F1A\u5973\u5B50200\u7C73\u6DF7\u5408\u6CF3\u7B2C\u516B\u540D\u30022017\u5E74\u5929\u6D25\u5168\u8FD0\u4F1A\u5973\u5B50200\u7C73\u6DF7\u5408\u6CF3\u51A0\u519B\u30022019\u5E74\u5149\u5DDE\u4E16\u754C\u6E38\u6CF3\u9526\u6807\u8D5B\u5973\u5B50200\u7C73\u6DF7\u5408\u6CF3\u4E9A\u519B\u3001\u5973\u5B50400\u7C73\u6DF7\u5408\u6CF3\u4E9A\u519B\u30022018\u5E741\u670830\u65E5\uFF0C\u5F53\u9009\u4E3A\u6D59\u6C5F\u7701\u51FA\u5E2D\u7B2C\u5341\u4E09\u5C4A\u5168\u56FD\u4EBA\u6C11\u4EE3\u8868\u5927\u4F1A\u4EE3\u8868\u30022019\u5E747\u670828\u65E5\uFF0C2019\u5E74\u97E9\u56FD\u5149\u5DDE\u6E38\u6CF3\u4E16\u9526\u8D5B\uFF0C\u53F6\u8BD7\u6587\u4EE54\u520632\u79D207\u83B7\u5F97\u4E9A\u519B\u30022021\u5E749\u670819\u65E5\uFF0C\u53F6\u8BD7\u6587\u83B7\u5F97\u7B2C\u5341\u56DB\u5C4A\u5168\u56FD\u8FD0\u52A8\u4F1A\u6E38\u6CF3\u5973\u5B504\xD7200\u7C73\u6DF7\u5408\u6CF3\u63A5\u529B\u91D1\u724C\u30029\u670822\u65E5\uFF0C\u53F6\u8BD7\u6587\u83B7\u5F97\u5168\u8FD0\u4F1A\u5973\u5B50200\u7C73\u4E2A\u4EBA\u6DF7\u5408\u6CF3\u94F6\u724C\u3002",
  jiben: "\u5409\u672C\uFF08\uFF1F\u2014218\u5E74\uFF09\uFF0C\u4E1C\u6C49\u672B\u5E74\u592A\u533B\u4EE4\u3002\u5EFA\u5B89\u4E8C\u5341\u4E09\u5E74\u6625\u6B63\u6708\uFF0C\u65F6\u91D1\u794E\u81EA\u4EE5\u4E16\u4E3A\u6C49\u81E3\uFF0C\u7779\u6C49\u795A\u5C06\u79FB\uFF0C\u8C13\u53EF\u5B63\u5174\uFF0C\u4E43\u559F\u7136\u53D1\u6124\uFF0C\u9042\u4E0E\u592A\u533B\u4EE4\u672C\u3001\u5C11\u5E9C\u803F\u7EAA\u3001\u53F8\u76F4\u97E6\u6643\u3001\u672C\u5B50\u9088\u3001\u9088\u5F1F\u7A46\u7B49\u7ED3\u8C0B\u653B\u8BB8\uFF0C\u6740\u66F9\u516C\u957F\u53F2\u738B\u5FC5\uFF0C\u5357\u63F4\u5218\u5907\u3002\u540E\u5FC5\u8425\uFF0C\u5FC5\u4E0E\u5178\u519C\u4E2D\u90CE\u5C06\u4E25\u5321\u8BA8\u65A9\u4E4B\u3002\u5728\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\uFF0C\u5409\u672C\u5728\u6B64\u4E3A\u5409\u5E73\u6216\u5409\u592A\uFF0C\u56E0\u5B57\u79F0\u5E73\uFF0C\u6545\u53C8\u5524\u4F5C\u5409\u5E73\u3002\u66FE\u53C2\u4E0E\u8463\u627F\u7B49\u4EBA\u523A\u6740\u66F9\u64CD\u7684\u8BA1\u5212\uFF0C\u5E76\u4F01\u56FE\u5728\u4E3A\u66F9\u64CD\u6CBB\u75C5\u65F6\u6BD2\u6B7B\u66F9\u64CD\uFF0C\u4F46\u88AB\u66F9\u64CD\u8BC6\u7834\u800C\u906D\u5904\u5211\u3002\u4E4B\u540E\u5176\u5B50\u5409\u9088\u548C\u5409\u7A46\u90FD\u53C2\u4E0E\u4E86\u7531\u803F\u7EAA\u548C\u97E6\u6643\u7B49\u4EBA\u6240\u53D1\u52A8\u7684\u53CD\u53DB\u66F9\u64CD\u7684\u884C\u52A8\uFF0C\u4F46\u90FD\u5931\u8D25\u88AB\u6740\u3002",
  xiaoyuehankehan: '\u5C0F\u7EA6\u7FF0\u53EF\u6C57\uFF0C\u77E5\u4E4E\u7B54\u4E3B\uFF0C<style type="text/css">#xiaoyuehankehan_bilibili:link, #xiaoyuehankehan_bilibili:visited {color:white;}</style><a id="xiaoyuehankehan_bilibili" href="https://space.bilibili.com/23947287" target="_blank">bilibili\u77E5\u8BC6\u533Aup\u4E3B</a>\uFF0C\u5176\u89C6\u9891\u4EE5\u4ECB\u7ECD\u51B7\u95E8\u56FD\u5BB6\u548C\u540D\u4EBA\u4E3A\u4E3B\uFF0C\u56E0\u5176\u89C6\u9891\u6781\u5177\u7279\u8272\u7684\u5E7D\u9ED8\u98CE\u683C\u800C\u77E5\u540D\u3002\u4EE3\u8868\u4F5C\u5305\u62EC\u300A\u5947\u8469\u5C0F\u56FD\u300B\u7CFB\u5217\u548C\u300A\u786C\u6838\u72E0\u4EBA\u300B\u7CFB\u5217\u3002\u6635\u79F0\u91CC\u7684\u201C\u5C0F\u7EA6\u7FF0\u201D\u6765\u6E90\u4E8E\u300A\u7EB8\u724C\u5C4B\u300B\u91CC\u7684\u4E3B\u89D2\u5F17\u6717\u897F\u65AF\xB7\u5384\u514B\u7279\u7684\u5916\u53F7Little John\u3002\u5BB6\u4E61\u5728\u5185\u8499\u53E4\u901A\u8FBD\u5E02\uFF0C\u5728\u300A\u5947\u8469\u5C0F\u56FD\u300B\u7CFB\u5217\u89C6\u9891\u4E2D\uFF0C\u4ECB\u7ECD\u5C0F\u56FD\u9762\u79EF\u548C\u4EBA\u53E3\u65F6\uFF0C\u5E38\u7528\u901A\u8FBD\u5E02\u7684\u9762\u79EF\u548C\u4EBA\u53E3\u4F5C\u4E3A\u8BA1\u91CF\u5355\u4F4D\uFF0C\u540E\u7B80\u5316\u4E3AT\u30021T=6\u4E07\u5E73\u65B9\u516C\u91CC\u6216287\u4E07\u4EBA\uFF08\u5982\uFF1A\u963F\u5BCC\u6C57\u9762\u79EF\u7EA6\u4E3A64\u4E07\u5E73\u65B9\u516C\u91CC\uFF0C\u8D85\u8FC710T\uFF09\u3002\u6B64\u6897\u6210\u4E3A\u8BE5\u7CFB\u5217\u89C6\u9891\u7684\u7279\u8272\u4E4B\u4E00\uFF0C\u53EF\u6C57\u4E5F\u56E0\u6B64\u88AB\u79F0\u4E3A\u201C\u901A\u8FBD\u53EF\u6C57\u201D\u3002',
  zhutiexiong: "\u6731\u94C1\u96C4\uFF0C\u798F\u5EFA\u8386\u7530\u4EBA\uFF0C1994\u5E74\u51FA\u751F\uFF0C\u77ED\u89C6\u9891\u521B\u4F5C\u8005\u3002\u4E2D\u56FD\u9B54\u6CD5\u5C11\u5E74\u7684\u82F1\u96C4\u68A6\uFF0C\u56FD\u98CE\u53D8\u88C5\u7684\u70ED\u8840\u4E0E\u6D6A\u6F2B\u3002\u6296\u97F3\u5E74\u5EA6\u9AD8\u5149\u65F6\u523B\u4F5C\u8005\uFF0C\u56FD\u98CE\u53D8\u88C5\u73B0\u8C61\u7EA7\u4EBA\u7269\u3002\u521B\u73A9\u8282\u671F\u95F4\u5316\u8EAB\u4E09\u56FD\u6740\u6B66\u5C06\uFF0C\u6765\u4E00\u573A\u70ED\u8840\u53D8\u8EAB\uFF01",
  nezha: "\u54EA\u5412\u662F\u4E2D\u56FD\u795E\u8BDD\u4E2D\u7684\u6C11\u4FD7\u795E\u4E4B\u4E00\uFF0C\u5728\u53E4\u5178\u540D\u8457\u300A\u897F\u6E38\u8BB0\u300B\u300A\u5C01\u795E\u6F14\u4E49\u300B\u7B49\u53CA\u5176\u884D\u751F\u4F5C\u54C1\u4E2D\u4E5F\u591A\u6709\u767B\u573A\u3002\u4F20\u8BF4\u4E2D\uFF0C\u54EA\u5412\u662F\u6258\u5854\u5929\u738B\u674E\u9756\u7684\u7B2C\u4E09\u5B50\u3002\u54EA\u5412\u4E4B\u6BCD\u6000\u80CE\u4E09\u5E74\uFF0C\u800C\u54EA\u5412\u51FA\u751F\u4E4B\u65F6\u662F\u4E00\u4E2A\u8089\u7403\uFF0C\u674E\u9756\u60CA\u6012\u4E4B\u4E0B\uFF0C\u7528\u5251\u5288\u5F00\u4E86\u8089\u7403\uFF0C\u800C\u54EA\u5412\u5C31\u5728\u8089\u7403\u4E2D\u3002\u54EA\u5412\u5E7F\u6CDB\u6D41\u4F20\u4E8E\u9053\u6559\u4EE5\u53CA\u6C11\u95F4\u4F20\u8BF4\u4E2D\uFF0C\u88AB\u79F0\u4E3A\u4E09\u575B\u6D77\u4F1A\u5927\u795E\u3001\u5A01\u7075\u663E\u5723\u5927\u5C06\u519B\u3001\u4E2D\u575B\u5143\u5E05\u7B49\uFF0C\u6C11\u95F4\u4FD7\u79F0\u201C\u4E09\u592A\u5B50\u201D\uFF0C\u53C8\u5E38\u51A0\u5176\u7236\u59D3\uFF0C\u79F0\u4E3A\u201C\u674E\u54EA\u5412\u201D\u3002\u54EA\u5412\u7684\u539F\u578B\u4E3A\u4F5B\u6559\u62A4\u6CD5\u795E\u201C\u90A3\u54A4\u201D\u3002\u5728\u4E0D\u540C\u4F5C\u54C1\u7684\u8BBE\u5B9A\u4E2D\uFF0C\u54EA\u5412\u7684\u5E08\u627F\u5173\u7CFB\u6709\u6240\u4E0D\u540C\uFF0C\u6BD4\u5982\u300A\u5C01\u795E\u6F14\u4E49\u300B\u4E2D\uFF0C\u54EA\u5412\u662F\u592A\u4E59\u771F\u4EBA\u7684\u5F1F\u5B50\u3001\u5143\u59CB\u5929\u5C0A\u7684\u5F92\u5B59\uFF0C\u800C\u300A\u897F\u6E38\u8BB0\u300B\u4E4B\u4E2D\uFF0C\u54EA\u5412\u5219\u662F\u91CA\u8FE6\u725F\u5C3C\uFF08\u5982\u6765\u4F5B\u7956\uFF09\u7684\u5F1F\u5B50\u3002\u5728\u4F20\u8BF4\u4E2D\uFF0C\u54EA\u5412\u7684\u5F62\u8C61\u5E38\u88AB\u5F62\u5BB9\u4E3A\u53EF\u5316\u4F5C\u4E09\u5934\u516D\u81C2\uFF08\u5C01\u795E\u4E4B\u4E2D\u662F\u4E09\u5934\u516B\u81C2\uFF09\uFF0C\u4F7F\u7528\u591A\u79CD\u6B66\u5668\u6218\u6597\u3002\u6BD4\u5982\uFF0C\u300A\u5C01\u795E\u6F14\u4E49\u300B\u4E2D\u54EA\u5412\u4F7F\u7528\u7684\u6B66\u5668\uFF08\u6CD5\u5B9D\uFF09\u4E3A\u4E7E\u5764\u5708\u3001\u6DF7\u5929\u7EEB\u3001\u706B\u5C16\u67AA\u548C\u98CE\u706B\u8F6E\u7B49\uFF0C\u897F\u6E38\u8BB0\u4E2D\u662F\u65A9\u5996\u5251\u3001\u780D\u5996\u5200\u3001\u7F1A\u5996\u7D22\u3001\u964D\u5996\u6775\u3001\u7EE3\u7403\u513F\u3001\u706B\u8F6E\u513F\u3002\u800C\u54EA\u5412\u7B2C\u4E00\u6B21\u6B7B\u540E\u88AB\u5176\u5E08\u7236\uFF08\u592A\u4E59\u771F\u4EBA\u6216\u5982\u6765\u4F5B\u7956\uFF09\u4EE5\u83B2\u82B1\u548C\u83B2\u85D5\u590D\u6D3B\u3002",
  jiangziya: "\u59DC\u592A\u516C\uFF08\uFF1F\uFF0D\u524D1015\u5E74\u6216\u524D1036\u5E74\uFF09\uFF0C\u59DC\u59D3\uFF0C\u5415\u6C0F\uFF0C\u540D\u5C1A\u6216\u671B\uFF0C\u5B57\u5B50\u7259\uFF08\u6216\u5355\u547C\u201C\u7259\u201D\uFF09\uFF0C\u540E\u4E16\u79F0\u59DC\u5B50\u7259\u3001\u9F50\u592A\u516C\u3001\u5E08\u5C1A\u7236\u3001\u592A\u516C\u671B\u3001\u5415\u671B\u3001\u5415\u5C1A\u3001\u59DC\u5C1A\u7B49\u3002\u7C4D\u8D2F\u6709\u201C\u4E1C\u6D77\u4E0A\u201D\uFF08\u4ECA\u5C71\u4E1C\u65E5\u7167\uFF09\u3001\u6CB3\u5185\u6C72\u53BF\uFF08\u4ECA\u6CB3\u5357\u536B\u8F89\uFF09\u7B49\u4E0D\u540C\u8BF4\u6CD5\u3002\u4E2D\u56FD\u5546\u671D\u672B\u5E74\u519B\u4E8B\u5BB6\u3001\u653F\u6CBB\u5BB6\u3001\u97EC\u7565\u5BB6\u3001\u601D\u60F3\u5BB6\uFF0C\u897F\u5468\u5F00\u56FD\u5143\u52CB\u3002",
  shengongbao: "\u7533\u516C\u8C79\u662F\u660E\u4EE3\u795E\u9B54\u5C0F\u8BF4\u300A\u5C01\u795E\u6F14\u4E49\u300B\u4E2D\u7684\u4EBA\u7269\uFF0C\u6606\u4ED1\u5C71\u7389\u865A\u5BAB\u5143\u59CB\u5929\u5C0A\u5F1F\u5B50\uFF0C\u5176\u968F\u8EAB\u4F69\u4E00\u5B9D\u5251\uFF0C\u6709\u6CD5\u5B9D\u5F00\u5929\u73E0\uFF0C\u5750\u9A91\u662F\u767D\u989D\u864E\u3002<br>\u7533\u516C\u8C79\u4E0E\u59DC\u5B50\u7259\u3001\u5357\u6781\u4ED9\u7FC1\u4E3A\u9610\u6559\u540C\u95E8\uFF0C\u7136\u800C\uFF0C\u5176\u672C\u4EBA\u6027\u683C\u72C2\u5984\u81EA\u5927\u3001\u5FC3\u80F8\u72ED\u7A84\uFF0C\u81EA\u8BE9\u6709\u51E0\u5343\u5E74\u7684\u4FEE\u884C\u800C\u8FDD\u80CC\u5143\u59CB\u5929\u5C0A\u5E08\u547D\uFF0C\u9006\u52BF\u800C\u4E3A\uFF0C\u9009\u62E9\u4FDD\u6210\u6C64\u3001\u6276\u7EA3\u738B\uFF0C\u4E0E\u4EE5\u59DC\u5B50\u7259\u4E3A\u4EE3\u8868\u7684\u6276\u5468\u706D\u7EA3\u7ACB\u573A\u76F8\u6096\u3002<br>\u7533\u516C\u8C79\u4F5C\u4E3A\u300A\u5C01\u795E\u6F14\u4E49\u300B\u4E2D\u7684\u53CD\u9762\u4EBA\u7269\uFF0C\u4EE5\u5176\u86CA\u60D1\u4EBA\u5FC3\u3001\u642C\u5F04\u662F\u975E\u7684\u5F62\u8C61\u8BA9\u4EBA\u719F\u77E5\u3002\u79BB\u5F00\u6606\u4ED1\u5C71\u540E\uFF0C\u7533\u516C\u8C79\u56DB\u5904\u6E38\u8BF4\u4E09\u5341\u516D\u8DEF\u4EBA\u9A6C\u4E0E\u59DC\u5B50\u7259\u4E3A\u654C\uFF0C\u52A9\u7EA3\u738B\u653B\u6253\u897F\u5C90\uFF0C\u6700\u7EC8\uFF0C\u7533\u516C\u8C79\u88AB\u5143\u59CB\u5929\u5C0A\u7F5A\u53BB\u4EE5\u8EAB\u4F53\u585E\u4E86\u5317\u6D77\u773C\uFF0C\u5C01\u795E\u65F6\uFF0C\u53D7\u5C01\u4E3A\u4E1C\u6D77\u5206\u6C34\u5C06\u519B\u3002",
  nanjixianweng: "\u5357\u6781\u4ED9\u7FC1\uFF0C\u4E3A\u4E2D\u56FD\u53E4\u4EE3\u795E\u8BDD\u4F20\u8BF4\u4E2D\u7684\u4ED9\u4EBA\uFF0C\u662F\u53E4\u5178\u5C0F\u8BF4\u53CA\u7535\u89C6\u5267\u4E2D\u884D\u751F\u51FA\u6765\u7684\u540D\u79F0\uFF0C\u5728\u9053\u6559\u5178\u7C4D\u4E2D\u6682\u672A\u53D1\u73B0\u6709\u5357\u6781\u4ED9\u7FC1\u79F0\u547C\u7684\u795E\u4ED9\uFF0C\u5176\u539F\u578B\u662F\u9053\u6559\u8457\u540D\u7684\u795E\u4ED9\u201C\u5BFF\u661F\u8001\u4EBA\u201D\u3002\u4EE5\u5C45\u5357\u6781\uFF0C\u6545\u540D\u3002\u5E38\u6709\u9E7F\u3001\u9E64\u4E8C\u7AE5\u4E3A\u5176\u5F79\u4F7F\uFF1B\u9E7F\u3001\u9E64\u3001\u7075\u829D\uFF0C\u4FF1\u5BFF\u4E4B\u5F81\u4E5F\u3002"
};
const characterFilters = {
  old_lingju(mode) {
    return mode == "identity";
  }
};
const characterInitFilters = {
  dc_zhaoyun(tag) {
    if (tag == "noZhuSkill" && (get.mode() != "doudizhu" || _status.mode != "normal")) {
      return false;
    }
  }
};
const dynamicTranslates = {
  xiangxue(player, skill) {
    const bool1 = player.storage.xiangxue1, bool2 = player.storage.xiangxue2;
    return `\u9501\u5B9A\u6280\uFF0C\u4F60\u6BCF\u4F7F\u7528${bool1 ? "\u4E00" : "\u4E24"}\u5F20${bool2 ? "" : "\u672A"}\u4F7F\u7528\u8FC7\u7684\u724C\u540D\u7684\u724C\uFF0C\u83B7\u5F97\u7B49\u91CF\u4E2A\u201C\u60D8\u201D\u6807\u8BB0\u5E76\u6478${bool1 ? "\u4E24" : "\u4E00"}\u5F20\u724C\uFF0C\u7136\u540E\u82E5\u201C\u60D8\u201D\u6570\u4E3A\uFF1A6\uFF0C\u4EA4\u6362\u4E0A\u6587\u4E2D\u7684\u4E24\u4E2A\u6570\u5B57\uFF1B9\uFF0C\u5220\u9664\u4E0A\u6587\u4E2D\u7684\u672A\uFF1B12\uFF0C\u5931\u53BB\u6B64\u6280\u80FD\u3002`;
  },
  oldianzan(player) {
    const targets = player.getStorage("oldianzan").filter((target) => target == null ? void 0 : target.isIn());
    let str = "\u5218\u7985";
    if (targets == null ? void 0 : targets.length) {
      str = targets.map((target) => get.rawName(target.name)).join("\u3001");
      if (targets.length > 1) {
        str += "\u4E2D\u7684\u4E00\u4EBA";
      }
    }
    return `\u70B9\u51FB\u6B64\u6280\u80FD\u4E3A${str}\u52A9\u529B\u3002`;
  },
  renneyan(player) {
    const bool = player.getStorage("renneyan", false);
    let yang = "\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u4EE4\u6B64\u724C\u989D\u5916\u7ED3\u7B97\u4E00\u6B21\uFF0C\u5426\u5219\u6B64\u724C\u65E0\u6548", yin = "\u6B64\u724C\u65E0\u6B21\u6570\u9650\u5236";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\uFF0C\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u975E\u88C5\u5907\u724C\u65F6", end = "\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  dcjianxiong(player) {
    return "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478" + get.cnNumber(player.countMark("dcjianxiong") + 1) + "\u5F20\u724C\u5E76\u83B7\u5F97\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\u7684\u724C\uFF0C\u7136\u540E\u4F60\u4EE4\u6B64\u6280\u80FD\u6478\u724C\u6570+1\uFF08\u81F3\u591A\u4E3A5\uFF09\u3002";
  },
  dcbenxi(player) {
    const bool = player.storage.dcbenxi;
    let yang = "\u7CFB\u7EDF\u968F\u673A\u68C0\u7D22\u51FA\u4E00\u53E5\u8F6C\u6362\u4E3A\u62FC\u97F3\u540E\u5305\u542B\u201Cwu,yi\u201D\u7684\u6280\u80FD\u53F0\u8BCD\uFF0C\u7136\u540E\u4F60\u5FF5\u51FA\u6B64\u53F0\u8BCD", yin = "\u4F60\u83B7\u5F97\u4E0A\u6B21\u6240\u5FF5\u51FA\u7684\u53F0\u8BCD\u5BF9\u5E94\u7684\u6280\u80FD\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\uFF1B\u82E5\u4F60\u5DF2\u62E5\u6709\u8BE5\u6280\u80FD\uFF0C\u5219\u6539\u4E3A\u5BF9\u5176\u4ED6\u89D2\u8272\u5404\u9020\u62101\u70B9\u4F24\u5BB3";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u5931\u53BB\u624B\u724C\u540E\uFF0C", end = "\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  dcqixin(player) {
    const banned = player.storage.dcqixin_die;
    if (banned) {
      return '<span style="opacity:0.5">' + lib.translate.dcqixin_info + "</span>";
    }
    const bool = player.storage.dcqixin;
    let yang = "\u5973\uFF08\u66F9\u8282\uFF09", yin = "\u7537\uFF08\u5218\u534F\uFF09";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\u3002\u2460\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u6027\u522B\u53D8\u66F4\u4E3A\uFF1A", end = "\u3002\u2461\u5F53\u4F60\u5373\u5C06\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u53D6\u6D88\u4E4B\u5E76\u5C06\u6027\u522B\u53D8\u66F4\u4E3A\u3016\u9F50\u5FC3\u2460\u3017\u7684\u8F6C\u6362\u72B6\u6001\uFF0C\u5C06\u4F53\u529B\u8C03\u6574\u81F3\u6B64\u72B6\u6001\u7684\u4F53\u529B\uFF0C\u7136\u540E\u4F60\u672C\u5C40\u6E38\u620F\u4E0D\u80FD\u53D1\u52A8\u3016\u9F50\u5FC3\u3017\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  olshouhun(player) {
    const storage = player.storage.olshouhun;
    const str = lib.translate.olshouhun_info;
    if (!storage) {
      return str;
    }
    const regex = /\[\d+\]/g;
    let match, result = str, index = 0;
    while ((match = regex.exec(str)) !== null) {
      if (index < storage.length) {
        result = result.replace(match[0], `[${storage[index]}]`);
      }
      index++;
    }
    return result;
  }
};
const voices = {
  "#boxue1": "\u4F55\u987B\u7ECF\u96BE\u5386\u9669\uFF0C\u4E66\u4E2D\u81EA\u6709\u5929\u5730\u3002",
  "#boxue2": "\u4E94\u5E74\u8BFB\u4E66\uFF0C\u4E09\u5E74\u52E4\u4E60\uFF0C\u5E74\u5C11\u4EA6\u4E3A\u535A\u58EB\u3002",
  "#zhizhong1": "\u6CBB\u5B66\u4E4B\u8981\uFF0C\u8D35\u5728\u5904\u4E8B\u4E5F\u3002",
  "#zhizhong2": "\u5C1D\u95FB\u53E4\u4EBA\u4EA6\u6709\u6B64\u4E8B\uFF0C\u543E\u53EF\u4F9D\u4E4B\u89E3\u77E3\u3002",
  "#zhizhong3": "\u867D\u6D89\u4E16\u672A\u6DF1\uFF0C\u543E\u4EA6\u6709\u6240\u601D\u4E5F\u3002",
  "#boxue_caochong:die": "\u5B66\u4E60\u771F\u662F\uFF0C\u52B3\u5FC3\u8D39\u795E\u5450\u2026\u2026",
  "#haoxue1": "\u5F00\u5377\u6709\u76CA\uFF0C\u4E3B\u516C\u6240\u8A00\u751A\u662F\u554A\u3002",
  "#haoxue2": "\u4E94\u5E74\u5F81\u6218\uFF0C\u4E09\u5E74\u52E4\u5B66\uFF0C\u65B9\u4E3A\u5927\u5C06\u4E4B\u624D\u3002",
  "#haoxue3": "\u56E0\u516C\u5E9F\u8BFB\uFF0C\u5B9E\u543E\u611A\u949D\u672A\u5F00\u554A\u3002",
  "#haoxue4": "\u6094\u543E\u89C1\u4E8B\u4E4B\u665A\uFF0C\u672A\u77E5\u6CBB\u5B66\u4E4B\u8981\u3002",
  "#qiongshe1": "\u5F97\u65F6\u4FBF\u8BFB\uFF0C\u5F97\u95F2\u4FBF\u601D\uFF0C\u7EC8\u6709\u6240\u83B7\u3002",
  "#qiongshe2": "\u4ECA\u543E\u5B66\u5DF2\u665A\uFF0C\u53C8\u6562\u4E0D\u5C3D\u65F6\uFF1F",
  "#haoxue_lvmeng:die": "\u8FD8\u662F\u5403\u4E86\uFF0C\u6CA1\u6587\u5316\u7684\u4E8F\u2026\u2026",
  "#xiangxue1": "\u5B66\u800C\u601D\u4E4B\uFF0C\u5219\u6715\u5FC5\u4E0D\u7F54\u77E3\u3002",
  "#xiangxue2": "\u4E94\u5E74\u7F54\u6020\uFF0C\u4E09\u5E74\u601D\u5B66\uFF0C\u6715\u5F53\u4E3A\u597D\u5B66\u4E4B\u4EBA\u3002",
  "#xiangxue3": "\u6108\u601D\u5219\u6108\u6E05\uFF0C\u6108\u5B66\u5219\u6108\u660E\u3002",
  "#xiangxue4": "\u6B64\u524D\u6240\u5B66\u4E4B\u4E8B\uFF0C\u518D\u601D\u5F53\u53EF\u884C\u4E4B\u3002",
  "#xiangxue5": "\u6715\u65E9\u6709\u8A00\u5728\u5148\uFF0C\u6B64\u751F\u5FC5\u80FD\u5B66\u4F1A\u3002",
  "#zhiyong1": "\u5982\u4ECA\u5B66\u4E1A\u7EC8\u6210\uFF0C\u6715\u53EF\u5927\u663E\u8EAB\u624B\u3002",
  "#zhiyong2": "\u76F8\u7236\u66FE\u8A00\u5B66\u4EE5\u81F4\u7528\uFF0C\u4ECA\u65E5\u6715\u5F53\u7406\u4E8B\uFF01",
  "#xiangxue_liushan:die": "\u8FD8\u662F\u5148\u7761\u4E00\u89C9\u518D\u5B66\u5427\u2026\u2026",
  "#oldianbu1": "\u5B5F\u5A46\u6C64\uFF0C\u5C3D\u60C5\u5730\u4EAB\u53D7\u5427\uFF0C\u5012\u6EE1\u5427\uFF01",
  "#oldianbu2": "\u751F\u6B7B\u7C3F\u4E00\u7FFB\uFF0C\u725B\u9A6C\u4ECA\u5929\u4E0D\u4E00\u822C\uFF01",
  "#oljuhun1": "\u554A\uFF0C\u6211\u4EEC\u6253\u5F20\u98DE\uFF1F\u771F\u7684\u5047\u7684\uFF1F",
  "#oljuhun2": "\u4E0D\u662F\u6211\u4EEC\u5BB3\u4E86\u4F60\u554A\uFF0C\u662F\u8FD9\u52A0\u73ED\u5BB3\u4E86\u4F60\uFF01",
  "#oljuhun3": "\u54E5\u5440\uFF0C\u8BF4\u4E24\u53E5\u5F97\u4E86\uFF0C\u53CD\u6B63\u960E\u738B\u7237\u4E5F\u542C\u4E0D\u89C1\u3002",
  "#oljuhun4": "\u9A91\u7EA2\u9A6C\u7684\uFF0C\u4F60\u53EF\u79C1\u85CF\u9ED1\u53AE\uFF1F",
  "#oljuhun5": "\u5F20\u7FFC\u5FB7\uFF0C\u4F60\u4E0D\u8981\u7ED9\u6211\u4EEC\u54C7\u54C7\u53EB\uFF01",
  "#ol_niuma:die": "\u505C\uFF01\u4E0D\u6253\u4E86\uFF0C\u4E0B\u73ED\u5148\uFF01",
  "#natuxing1": "\u6BCF\u4E00\u6B21\u8C0B\u5212\uFF0C\u90FD\u662F\u4E3A\u4E86\u66F4\u597D\u7684\u660E\u5929\u3002",
  "#natuxing2": "\u4E3A\u4E86\u6C49\u5BA4\u5174\u590D\uFF0C\u4E3A\u4E86\u5929\u4E0B\u4E5D\u5DDE\u3002",
  "#natufu1": "\u5929\u4E0B\u767E\u59D3\u5B89\u4E50\uFF0C\u79CD\u82B1\u5BB6\u624D\u4F1A\u592A\u5E73\u3002",
  "#natufu2": "\u4E3A\u4E86\u4EB2\u4EEC\u7684\u592A\u5E73\uFF0C\u6211\u613F\u7A77\u5C3D\u6B64\u751F\u3002",
  "#natu_zhugeliang:die": "\u7F8E\u597D\u7684\u660E\u592B\uFF0C\u4EB2\u4EEC\u8FD8\u8981\u66F4\u52AA\u529B\u5440\u3002",
  "#natuyi1": "\u5728\u6211\u79CD\u82B1\u5BB6\uFF0C\u81EA\u53E4\u4EE5\u4E49\u4E3A\u5148\uFF01",
  "#natuyi2": "\u613F\u8FD9\u5927\u4E49\uFF0C\u6D41\u4F20\u5343\u53E4\u3002",
  "#natu_guanyu:die": "\u5B81\u6B7B\u4E0D\u6298\u543E\u5FD7\uFF01",
  "#natulie1": "\u5949\u529D\u4EB2\u4EEC\u4E00\u53E5\uFF0C\u8FD8\u662F\u95EA\u5F00\u70B9\u597D\u3002",
  "#natulie2": "\u60F3\u6253\u8D25\u6211\uFF0C\u4EB2\u4EEC\u8FD8\u662F\u4E00\u8D77\u4E0A\u5427\u3002",
  "#natuheng1": "\u4E00\u751F\u4E3A\u4E86\u6C49\u5BA4\uFF0C\u4E00\u5FC3\u4E3A\u4E86\u4E3B\u516C\u3002",
  "#natuheng2": "\u7EB5\u6709\u5343\u96BE\u4E07\u9669\uFF0C\u8FD9\u9897\u5FC3\u4E5F\u4E0D\u4F1A\u53D8\uFF01",
  "#natu_zhaoyun:die": "\u8EAB\u540E\u7684\u4EB2\u4EEC\uFF0C\u4E3A\u4E86\u6C49\u5BA4\u7EE7\u7EED\u51B2\u554A\uFF01",
  "#olweidai1": "\u4ECA\u53D7\u6C49\u7985\uFF0C\u81EA\u4E3A\u9B4F\u771F\u7956\uFF01",
  "#olweidai2": "\u6715\u6CA1\u7BE1\u6C49\uFF0C\u8FD9\u662F\u9B4F\u4EE3\uFF0C\u5927\u9B4F\u4EE3\uFF01",
  "#olliangzi1": "\u8461\u8404\u7F8E\u9152\u7518\u4E8E\u97A0\uFF0C\u771F\u5B9A\u5FA1\u68A8\u5927\u82E5\u62F3\uFF01",
  "#olliangzi2": "\u5929\u8D44\u6587\u85FB\uFF0C\u6715\u5C82\u975E\u6881\u59FF\uFF1F",
  "#ol_le_caopi:die": "\u54EA\u6709\u516B\u5341\uFF0C\u54EA\u6709\uFF0C\u6211\u5C31\u56DB\u5341\uFF01",
  "#dcfanzhuan1": "\u5F00\uFF01",
  "#dcniyun1": "\u5F00\uFF01",
  "#dchuibian1": "\u841D\u535C\uFF01",
  "#dchuibian2": "\u7EB8\u5DFE\uFF01",
  "#dcweiqu1": "\u55B5~",
  "#dcweiqu2": "\u55B5~",
  "#quanjia1": "&%$#@!~&()",
  "#quanjia2": "&%$#@!~&()",
  "#oljiangwu1": "\u91D1\u6208\u8000\u957F\u5B89\uFF0C\u590D\u5149\u708E\u6C49\uFF0C\u5F53\u4EE5\u6B66\u5FB7\u662D\u65E5\u6708\u3002",
  "#oljiangwu2": "\u94C1\u9A6C\u4E34\u6D1B\u6C34\uFF0C\u6EDA\u6EDA\u70FD\u70DF\uFF0C\u5C3D\u662F\u6C49\u5BB6\u9A7F\u9A6C\u5C18\uFF01",
  "#olxinghan1": "\u4E09\u5174\u4E4B\u4E1A\uFF0C\u8BD5\u95EE\u5929\u4E0B\u8C01\u53EF\u963B\uFF1F",
  "#olxinghan2": "\u5A01\u52A0\u6D77\u5185\u516E\u5F52\u6545\u4E61\uFF0C\u4ECA\u5F97\u731B\u58EB\u516E\u5B88\u56DB\u65B9\uFF01",
  "#ol_le_zhugeliang:die": "\u56DB\u767E\u5E74\u6C49\u795A\u5F97\u7EED\uFF0C\u54C8\u54C8\u54C8\u54C8\u81E3\u53EF\u8D74\u8349\u5E90\u65E7\u7EA6\u3002",
  "#mbjunkui1": "\u51E1\u9A79\uFF0C\u9000\u573A\uFF01",
  "#mbjunkui2": "\u8089\u9AA8\u51E1\u80CE\uFF0C\u600E\u6BD4\u6211\u94A2\u94C1\u4E4B\u8EAF\uFF01",
  "#mbchiyuan1": "\u9A6C\u529B\u5168\u5F00\uFF0C\u7EA2\u9706\u88C2\u7A7A\uFF01",
  "#mbchiyuan2": "\u5343\u91CC\u75BE\u9A70\uFF0C\u77AC\u606F\u4E4B\u95F4\uFF01",
  "#mb_chitu:die": "\u656C\u516C\u4E4B\u9AD8\u4E49\uFF0C\u613F\u4E0E\u5C06\u519B\u540C\u6B7B\uFF01",
  "#mbjiguan1": "\u7EB5\u6A2A\u5B87\u5185\uFF0C\u8FFD\u98CE\u7EDD\u5F71\uFF01",
  "#mbjiguan2": "\u94A2\u7B4B\u94C1\u9AA8\uFF0C\u529B\u8D1F\u5343\u94A7\uFF01",
  "#mbzhengpeng1": "\u94C1\u7532\u5C55\u5F00\uFF0C\u62A4\u5176\u5468\u8EAB\uFF01",
  "#mbzhengpeng2": "\u6211\u6765\u4E3A\u4E3B\u516C\u8361\u5E73\u524D\u8DEF\uFF01",
  "#mb_jueying:die": "\u4E3B\u516C\uFF0C\u5954\u8D74\u7F8E\u597D\u7684\u660E\u5929\u5427\uFF01",
  "#mbjiguan_mb_dilu1": "\u51E1\u95F4\u4E4B\u9A6C\uFF0C\u600E\u80FD\u7FF1\u7FD4\u4E8E\u5929\u9645\u6218\u573A\uFF1F",
  "#mbjiguan_mb_dilu2": "\u5168\u529B\u542F\u52A8\uFF0C\u5FC5\u4E3A\u4E3B\u516C\u62FF\u4E0B\u80DC\u5229\uFF01",
  "#mbyuetan1": "\u4E0A\u8DC3\u4E5D\u5929\u4E4B\u5811\uFF0C\u4E0B\u6E21\u4E07\u4EDE\u4E4B\u6E0A\uFF01",
  "#mbyuetan2": "\u8BA9\u8FD9\u4E00\u8DC3\uFF0C\u9707\u60CA\u5929\u5730\uFF01",
  "#mb_dilu:die": "\u6211\u679C\u7136\uFF0C\u59A8\u4E3B\u4E86\u5417\u2026 ",
  "#mbshezi1": "\u6210\u4E3A\u6211\u7684\u4E00\u90E8\u5206\u5427! ",
  "#mbshezi2": "\u4E00\u5207\u90FD\u56F4\u7740\u6211\u8FD0\u884C! ",
  "#mbyixing1": "\u543E\u5373\u4E07\u7528\u4E4B\u7406! ",
  "#mbyixing2": "\u4E07\u52BF\u7686\u987A\uFF0C\u4E07\u6CD5\u7686\u901A! ",
  "#mb_muniu:die": "\u673A\u80FD\u6709\u635F\uFF0C\u4E0D\u80FD\u4E3A\u4E1E\u76F8\uFF0C\u5317\u4F10\u6548\u529B\u4E86\u2026\u2026 ",
  "#mbjimi1": "\u5F52\u9644\u4E8E\u6715\u4E4B\u4EBA\uFF0C\u90FD\u6709\u871C\u5403\uFF01",
  "#mbjimi2": "\u4E0A\u7B49\u4E4B\u871C\uFF0C\u5F53\u914D\u5357\u5317\u7EFF\u8C46\uFF0C\u5C82\u53EF\u8349\u8349\u98DF\u4E4B\uFF1F",
  "#mbjimi3": "\u554A\uFF0C\u6B64\u871C\u751A\u662F\u7518\u751C\uFF0C\u8BA9\u6715\u7CBE\u529B\u65E0\u9650\u5450\uFF01",
  "#mbjimi4": "\u4E0D\u6C72\u5929\u4E0B\u4E4B\u871C\uFF0C\u4F55\u663E\u6715\u5929\u5B50\u4E4B\u5A01\uFF01",
  "#mbmaodie1": "\u54C8\uFF01\u6715\uFF0C\u8981\u95F9\u5F97\u5929\u7FFB\u5730\u8986\uFF01",
  "#mbmaodie2": "\u6562\u62A2\u6715\u7684\u871C\uFF1F\u6715\u770B\u4F60\u662F\u4E0D\u60F3\u6D3B\u4E86\uFF01",
  "#mbmaodie3": "\u6309\u7406\u6765\u8BF4\uFF0C\u6C5D\u8FD9\u4E2A\u7EA7\u522B\uFF0C\u8FD8\u65E0\u6743\u5BF9\u6715\u54C8\u6C14\u3002",
  "#mbmaodie4": "\u6715\u672A\u5230\u8004\u800B\u4E4B\u5E74\uFF0C\u53C8\u600E\u4F1A\u5192\u8DCC\u884C\u4E8B\uFF1F",
  "#jm_yuanshu:die": "\u6715\u96C6\u7684\u871C\u54EA\u91CC\u53BB\u4E86\uFF1F",
  "#olmojin1": " \u6B64\u5C71\u662F\u6211\u5F00\uFF0C\u6B64\u5B9D\u662F\u6211\u8D22\uFF0C\u4ECA\u65E5\u4ECE\u6B64\u8FC7\uFF0C\u5E26\u7740\u5144\u5F1F\u6765\uFF01\u54C8\u54C8\u54C8\u54C8\u2026\u2026",
  "#olmojin2": " \u5144\u5F1F\u6B64\u6765\uFF0C\u563F\u563F\u2026\u2026\u53EA\u4E3A\u94B1\u8D22\uFF0C\u4E0D\u4F24\u4EBA\u3002",
  "#oldingbao1": " \u597D\u5B9D\u8D1D\uFF0C\u5546\u5468\u7684\uFF0C\u4E5D\u6210\u4E5D\u65B0\u7A00\u7F55\u7269\uFF01",
  "#oldingbao2": " \u6316\u7740\u4E86\uFF01\u6316\u7740\u4E86\uFF01\u4E00\u7B49\u4E00\u7684\u7A00\u4E16\u73CD\u5B9D\uFF01",
  "#ol_le_caohong:die": " \u5F80\u524D\u8D70\u54CE\uFF0C\u83AB\u56DE\u5934\uFF01",
  "#oltuoquan1": "\u537F\u7B49\u65E2\u5C3D\u8FDB\u5FE0\u8A00\uFF0C\u81EA\u884C\u659F\u914C\u635F\u76CA\u4FBF\u662F\u3002",
  "#oltuoquan2": "\u76F8\u7236\u7FBD\u6247\u7EB6\u5DFE\u5728\u4FA7\uFF0C\u6715\u5982\u78D0\u77F3\u9AD8\u6795\u65E0\u5FE7\u3002",
  "#olxianglv1": "\u76F8\u7236\u5317\u4F10\u65F6\u690D\u67CF\u4E8E\u6B64\uFF0C\u4ECA\u679D\u7E41\u53F6\u8302\u6070\u53EF\u853D\u65E5\u3002",
  "#olxianglv2": "\u6715\u95EE\u5782\u62F1\u800C\u6CBB\uFF0C\u8BF8\u537F\u81EA\u51B3\u4FBF\u53EF\u3002",
  "#olanle1": "\u8033\u6709\u4E1D\u7AF9\u4E4B\u4E50\uFF0C\u5FC3\u65E0\u6848\u724D\u4E4B\u52B3\uFF0C\u6B64\u771F\u4E50\u4E8B\u3002",
  "#olanle2": "\u70E6\u607C\u7686\u81EA\u5FE7\uFF0C\u5FC3\u5BBD\u4F53\u81EA\u80D6\uFF0C\u6715\u6DF1\u8C19\u6B64\u9053\u3002",
  "#ol_le_liushan:die": "\u6B64\u95F4\u4E50\uFF0C\u4E0D\u2026\u601D\u8700\u2026\u2026",
  "#olandu1": "\u5173\u5173\u96BE\u8FC7\u5173\u5173\u8FC7\uFF0C\u9633\u5E73\u4ECA\u5DF2\u5EA6\uFF0C\u5F53\u6E21\u9634\u5E73\uFF01",
  "#olandu2": "\u5B66\u6D77\u884C\u821F\u6307\u9634\u5E73\uFF0C\u771F\u65E5\u4E0A\u7AFF\u5934\uFF0C\u5426\u53BB\u6CF0\u6765\u3002",
  "#olqiqi1": "\u51E4\u516E\u51E4\u516E\uFF0C\u6545\u662F\u4E00\u51E4\u3002",
  "#olqiqi2": "\u827E\u867D\u4E0D\u5584\u8A00\u8F9E\uFF0C\u6700\u4FE1\u52E4\u80FD\u8865\u62D9\u3002",
  "#bigsb_dengai:die": "\u8D77\u5BB6\u5BD2\u95E8\u800C\u7ACB\u529F\u7ACB\u4E8B\uFF0C\u6211\u65E0\u61BE\u4E5F\u2026\u2026",
  "#olhuaquan1": "\u907F\u65E0\u53EF\u907F\uFF0C\u62F3\u4ECE\u516B\u65B9\u6765\uFF01",
  "#olhuaquan2": "\u8F7B\u62F3\u6253\u8138\uFF0C\u91CD\u62F3\u53D6\u547D\uFF01",
  "#olsanou1": "\u521D\u5E73\u5143\u5E74\uFF0C\u7B2C\u4E00\u6B21\u5728\u6D1B\u9633\u6253\u81EA\u7531\u640F\u51FB\uFF0C\u4FBF\u4E00\u4E3E\u593A\u9B41\uFF01",
  "#olsanou2": "\u626B\u817F\u76F4\u62F3\u5341\u5B57\u9501\uFF0C\u88F8\u7EDE\u8098\u51FB\u65AD\u5934\u53F0\uFF01",
  "#wild_liru:die": "\u70B9\u5230\u4E3A\u6B62\uFF0C\u4F60\u5DF2\u7ECF\u8F93\u4E86\uFF01",
  "#strongduanti1": "\u996D\u524D\u8E72\u4E00\u8E72\uFF0C\u8182\u529B\u7834\u4E07\u5747\u3002",
  "#strongduanti2": "\u996D\u540E\u7EC3\u4E00\u7EC3\uFF0C\u79F0\u8C61\u4E0D\u6253\u98A4\u3002",
  "#stronglianwu1": "\u7231\u7B11\u7684\u4EBA\uFF0C\u8FD0\u6C14\u90FD\u4E0D\u4F1A\u5DEE\uFF01",
  "#stronglianwu2": "\u8FD9\u662F\uFF0C\u7231\u7B11\u7684\u5927\u54E5\u54E5\uFF01",
  "#strong_caochong:die": "\u54CE\u5440\uFF01\u95EA\u5230\u8170\u4E86\u2026\u2026",
  "#olchengxiang_strong_caochong1": "\u5927\u8C61\uFF0C\u5927\u8C61\uFF0C\u4F60\u8FC7\u6765\u5440\u3002",
  "#olchengxiang_strong_caochong2": "\u90A3\u6211\u95EE\u4F60\uFF0C\u8C61\u91CD\u51E0\u4F55\uFF1F",
  "#oltiangong1": "\u6B64\u756A\u53D7\u5929\u4E66\u6559\u5316\uFF0C\u5F53\u4F60\u6211\u5144\u5F1F\u663E\u540D\u4E4B\u65F6\uFF01",
  "#oltiangong2": "\u5929\u5730\u4EBA\u672C\u540C\u4E00\u5143\u6C14\uFF0C\u5206\u4E3A\u4E09\u4F53\u3002\u4F60\u6211\u5144\u5F1F\u4EA6\u7136\u3002",
  "#oldigong1": "\u592A\u5E73\u6C14\u51FA\uFF0C\u4ECA\u4E3A\u5143\u6C14\u7EAF\u7EAF\u4E4B\u65F6\uFF01",
  "#oldigong2": "\u4E0E\u9053\u53EC\u9053\uFF0C\u4EE5\u9053\u6C42\u9053\uFF0C\u4EE5\u9053\u4E3A\u5144\u5F1F\u3002",
  "#olrengong1": "\u5929\u7236\u5730\u6BCD\uFF0C\u4EBA\u751F\u8C61\u5929\u5C5E\u5929\uFF0C\u4EBA\u5352\u8C61\u5730\u5C5E\u5730\u3002",
  "#olrengong2": "\u4E09\u5F1F\u8C28\u8BB0\uFF0C\u5929\u5C01\u4EBA\u4EE5\u9053\uFF0C\u5730\u5C01\u4EBA\u4EE5\u517B\u5FB7\u3002",
  "#taipingsangong:die": "\u5927\u54E5\u4E8C\u54E5\uFF0C\u4E3A\u4F55\u5F53\u751F\u800C\u4E0D\u751F\uFF0C\u5F53\u517B\u6240\u4E0D\u517B\u2026\u2026",
  "#dcweiji1": "\u54C8\u54C8\u54C8\u54C8\u54C8\uFF01\u5E9E\u6D93\u5F53\u6B7B\u4E8E\u6B64\u6811\u4E4B\u4E0B\uFF01",
  "#dcweiji2": "\u56F4\u9B4F\u6551\u8D75\uFF0C\u6025\u88AD\u5927\u6881\uFF0C\u653B\u654C\u6240\u5FC5\u6551\u3002",
  "#dcsaima1": "\u4FBF\u4F9D\u519B\u5E08\u4E4B\u8A00\uFF0C\u4EE5\u4E0B\u9A77\u53D6\u5F7C\u4E0A\u9A77\u3002",
  "#dcsaima2": "\u9A70\u9A6C\u91CD\u5C04\uFF0C\u4E09\u5C40\u4E24\u80DC\uFF0C\u4E70\u5B9A\u79BB\u624B\uFF01",
  "#olyinfeng1": "\u4E1E\u76F8\u59D4\u6211\u4EE5\u91CD\u4EFB\uFF0C\u6069\u5FC5\u8DF5\u4EE5\u5251\u5728\u4EBA\u5728\uFF01",
  "#olyinfeng2": "\u8FD9\u53EB\u9752\u91ED\u5251\uFF0C\u7B49\u95F2\u4E4B\u8F88\u53EF\u80CC\u4E0D\u8D77\uFF01",
  "#olfulu1": "\u85CF\u4EC0\u4E48\u5462\uFF1F\u5FEB\u62FF\u51FA\u6765\u5B5D\u656C\u672C\u5C06\u519B\uFF01",
  "#olfulu2": "\u597D\u4E2A\u65E0\u793C\u7684\u5BB6\u4F19\uFF0C\u4E0A\u6765\u5C31\u62A2\u4EBA\u5BB6\u5B9D\u5251\uFF01",
  "#ol_xiahouen:die": "\u4E1E\u76F8\uFF01\u5C31\u662F\u4ED6\u62A2\u54B1\u4EEC\u4E1C\u897F\uFF01",
  "#oljuejue1": "\u6253\u864E\u4EB2\u5144\u5F1F\uFF0C\u4E0A\u9635\u7236\u5B50\u5175\uFF01",
  "#oljuejue2": "\u4F60\u4F2A\u6C49\u4E94\u864E\uFF0C\u53EF\u654C\u4E0D\u8FC7\u6211\u97E9\u5BB6\u4E94\u864E\uFF01",
  "#olpimi1": "\u4EC0\u4E48\uFF1F\u8D75\u4E91\u5927\u6012\uFF0C\u5DF2\u7ECF\u6253\u8FC7\u6765\u5566\uFF1F\uFF01",
  "#olpimi2": "\u6211\u97E9\u5BB6\u4E94\u864E\u51FA\u624B\uFF0C\u5FC5\u5B9A\u6240\u5411\u62AB\u9761\uFF01",
  "#hanshiwuhu:die": "\u6211\u7684\u513F\u5440\uFF01\u597D\u4F60\u4E2A\u8001\u5339\u592B\uFF01",
  "#olzishu": "\u8FD9\u4E9B\u724C\u90FD\u5F52\u6211\u5427\uFF01",
  "#ol_zishu:die": "\u6CB9\u7C73\u5168\u6CA1\u4E86\u2026\u2026",
  "#olchouniu": "\u725B\u89D2\u4E4B\u6B4C\uFF0C\u81EA\u4FDD\u8DB3\u77E3\u3002",
  "#ol_chouniu:die": "\u8BF7\u5C06\u6211\u2026\u2026\u57CB\u4E8E\u6B64\u5730\u5427\u2026\u2026",
  "#olyinhu": "\u5C1D\u5C1D\u6211\u7684\u5389\u5BB3\u5427\uFF01",
  "#ol_yinhu:die": "\u767E\u517D\u4E4B\u738B\uFF0C\u4E5F\u6709\u7EC8\u8001\u2026\u2026",
  "#olmaotu": "\u60F3\u6293\u5230\u6211\uFF1F\u4E0D\u53EF\u80FD\uFF01",
  "#ol_maotu:die": "\u8FD9\u707E\u7978\uFF0C\u662F\u8EB2\u4E0D\u8FC7\u4E86\u2026\u2026",
  "#olchenlong": "\u9F99\u6012\u7684\u5A01\u529B\uFF0C\u4E0D\u662F\u4F60\u6240\u80FD\u627F\u53D7\u7684\u3002",
  "#ol_chenlong:die": "\u9F99\u5A01\u4E0D\u5728\uFF0C\u9F99\u9CDE\u5DF2\u843D\u2026\u2026",
  "#olsishe": "\u4F24\u6211\u8005\uFF0C\u4E00\u4E00\u5949\u8FD8\u3002",
  "#ol_sishe:die": "\u6211\u7684\u6BD2\u6DB2\uFF0C\u5931\u6548\u4E86\u2026\u2026",
  "#olwuma": "\u6709\u6211\u5728\uFF0C\u5FC5\u6210\u529F\uFF01",
  "#ol_wuma:die": "\u9A6C\u6709\u5931\u8E44\u554A\u2026\u2026",
  "#olweiyang": "\u5171\u4EAB\u7EF5\u6CFD\uFF0C\u540C\u7518\u5171\u82E6\u3002",
  "#ol_weiyang:die": "\u770B\u4E0D\u5230\u9752\u8349\u7FE0\u7EFF\u65F6\u2026\u2026",
  "#olshenhou": "\u767E\u822C\u53D8\u5316\uFF0C\u771F\u5047\u96BE\u8FA8\uFF01",
  "#ol_shenhou:die": "\u8FD9\u4ED9\u6843\uFF0C\u65E0\u7528\u4E86\u2026\u2026",
  "#olyouji": "\u9E21\u8C5A\u4E4B\u606F\uFF0C\u867D\u5FAE\u6E10\u539A\u3002",
  "#ol_youji:die": "\u6740\u9E21\u53D6\u5375\uFF0C\u4E0D\u53EF\u53D6\u5440\u2026\u2026",
  "#olxugou": "\u9A71\u90AA\u5420\u6076\uFF0C\u9047\u51F6\u65A9\u6740\uFF01",
  "#ol_xugou:die": "\u4E0D\u80FD\u5B88\u62A4\u5BB6\u56ED\u4E86\u2026\u2026",
  "#olhaizhu": "\u8FD9\u4E9B\u90FD\u5F52\u6211\u5427\uFF01",
  "#ol_haizhu:die": "\u554A\uFF0C\u679C\u7136\uFF0C\u8FD8\u662F\u5403\u592A\u591A\u4E86\u2026\u2026",
  "#olfengzhu1": "\u5415\u5E03\u98D8\u96F6\u534A\u751F\uFF0C\u53EA\u6068\u672A\u9022\u660E\u4E3B\uFF0C\u516C\u82E5\u4E0D\u5F03\uFF0C\u5E03\u613F\u62DC\u4E3A\u4E49\u7236\u3002",
  "#olyuyu1": "\u5927\u4E08\u592B\u751F\u5C45\u5929\u5730\u4E4B\u95F4\uFF0C\u5C82\u80FD\u90C1\u90C1\u4E45\u5C45\u4EBA\u4E0B\uFF01",
  "#ollbzhiji1": "\u8001\u8D3C\uFF0C\u6211\u4E0E\u4F60\u52BF\u4E0D\u4E24\u7ACB\uFF01",
  "#ollbzhiji2": "\u6211\u5802\u5802\u5927\u4E08\u592B\uFF0C\u5B89\u80AF\u4E3A\u6C5D\u4E4B\u4E49\u5B50\uFF01",
  "#oljiejiu1": "\u6211\u88AB\u9152\u8272\u6240\u4F24\uFF0C\u7ADF\u7136\u5982\u6B64\u6194\u60B4\u3002\u81EA\u4ECA\u65E5\u59CB\uFF0C\u6212\u9152\uFF01",
  "#ol_jsrg_lvbu:die": "\u5218\u5907\uFF01\u5978\u8D3C\uFF01\u6C5D\u4E43\u5929\u4E0B\u6700\u65E0\u4FE1\u4E49\u4E4B\u4EBA\uFF01",
  "#olhuyi1": "\u9752\u9F99\u5578\u8D64\u6708\uFF0C\u957F\u5200\u884C\u5343\u91CC\u3002",
  "#olhuyi2": "\u8C0B\u53D6\u654C\u5C06\u9996\uFF0C\u58F0\u9707\u5F53\u9633\u6865\u3002",
  "#olhuyi3": "\u6E38\u9F99\u6218\u957F\u5742\uFF0C\u53EF\u590D\u4E03\u8FDB\u4E03\u51FA\u3002",
  "#olhuyi4": "\u8EAB\u8DE8\u767D\u7389\u978D\uFF0C\u94C1\u9A91\u8E0F\u51B0\u6CB3\u3002",
  "#olhuyi5": "\u6EE1\u5F13\u671B\u897F\u5317\uFF0C\u5F26\u60CA\u591C\u884C\u4E4B\u864E\u3002",
  "#wuhujiang1:die": "\u9EA6\u57CE\u6B8B\u9633\u6D17\u957F\u5200\u2026\u2026",
  "#wuhujiang2:die": "\u5F53\u9633\u7A7A\u4F59\u58F0\u2026\u2026",
  "#wuhujiang3:die": "\u4EA2\u9F99\u6709\u6094\u2026\u2026",
  "#wuhujiang4:die": "\u897F\u98CE\u5BD2\uFF0C\u51B7\u94C1\u8863\u2026\u2026",
  "#wuhujiang5:die": "\u5E74\u8001\u529B\u8870\uFF0C\u4E0D\u590D\u5F53\u5E74\u52C7\u2026\u2026",
  "#dcqiusuo1": "\u9A7E\u516B\u9F99\u4E4B\u5A49\u5A49\u516E\uFF0C\u8F7D\u4E91\u65D7\u4E4B\u59D4\u86C7\u3002",
  "#dcqiusuo2": "\u8DEF\u6F2B\u6F2B\u5176\u4FEE\u8FDC\u516E\uFF0C\u543E\u5C06\u4E0A\u4E0B\u800C\u6C42\u7D22\u3002",
  "#dclisao1": "\u671D\u996E\u6728\u5170\u4E4B\u5760\u9732\uFF0C\u5915\u9910\u79CB\u83CA\u4E4B\u843D\u82F1\u3002",
  "#dclisao2": "\u60DF\u8349\u6728\u4E4B\u96F6\u843D\u516E\uFF0C\u6050\u7F8E\u4EBA\u4E4B\u8FDF\u66AE\u3002",
  "#quyuan:die": "\u4F0F\u6E05\u767D\u4EE5\u6B7B\u76F4\u516E\uFF0C\u56FA\u524D\u5723\u4E4B\u6240\u539A\u2026\u2026",
  "#dcjuejing1": "\u9F99\u7FD4\u4E5D\u5929\uFF0C\u66F3\u65E5\u6708\u4E8E\u5929\u5730\uFF0C\u6362\u65E7\u7B26\u4E8E\u65B0\u5C81\u3002",
  "#dcjuejing2": "\u5FA1\u98CE\u4E07\u91CC\uFF0C\u8F9F\u90AA\u795F\u4E8E\u5B87\u5916\uFF0C\u6620\u7965\u745E\u4E8E\u795E\u5DDE\u3002",
  "#dclonghun1": "\u9F99\u8BDE\u65B0\u5C81\uFF0C\u666E\u5929\u540C\u5E86\uFF0C\u9B42\u4F51\u5B87\u5185\uFF0C\u88D4\u6CFD\u708E\u9EC4\u3002",
  "#dclonghun2": "\u9F99\u5410\u606F\u800C\u4E07\u7269\u751F\uFF0C\u4ECA\u9F99\u4E34\u795E\u5DDE\uFF0C\u534E\u590F\u5F53\u5174\u3002",
  "#dc_zhaoyun:die": "\u9152\u8DB3\u9A71\u5E74\u517D\uFF0C\u65B0\u5C81\u8001\u4E00\u4EBA\u2026\u2026",
  "#dcsantou1": "\u4EFB\u5C14\u8BA1\u7B56\u5947\u7565\uFF0C\u6211\u81EA\u968F\u673A\u5E94\u5BF9\u3002",
  "#dcsantou2": "\u4E09\u76F8\u663E\u5723\uFF0C\u4F55\u60E7\u96F7\u52AB\u5730\u706B\uFF1F",
  "#dcfaqi1": "\u811A\u8E0F\u98CE\u706B\u8F6E\uFF0C\u91D1\u5370\u7FFB\u5929\uFF0C\u5251\u8F9F\u9634\u9633\uFF01",
  "#dcfaqi2": "\u624B\u6267\u706B\u5C16\u67AA\uFF0C\u7EA2\u7EEB\u6DF7\u5929\uFF0C\u4E7E\u5764\u96BE\u56F0\u6211\uFF01",
  "#nezha:die": "\u83B2\u85D5\u82B1\u5F00\uFF0C\u59CB\u77E5\u4E09\u6E05\u2026\u2026",
  "#dcbianzhuang1": "\u987B\u77E5\u5C11\u65E5\u51CC\u4E91\u5FD7\uFF0C\u66FE\u8BB8\u4EBA\u95F4\u7B2C\u4E00\u6D41\u3002",
  "#dcbianzhuang2": "\u613F\u5C3D\u7EF5\u8584\u4E4B\u529B\uFF0C\u76FC\u56FD\u98CE\u76DB\u884C\u3002",
  "#zhutiexiong1:die": "\u90A3\u4E9B\u770B\u4F3C\u5F88\u53EF\u7B11\u7684\u68A6\uFF0C\u662F\u6211\u4EEC\u7528\u5C3D\u5168\u529B\u5B88\u62A4\u7684\u5149\u2026\u2026",
  "#zhutiexiong2:die": "\u613F\u5F97\u6B64\u8EAB\u957F\u62A5\u56FD\uFF0C\u4F55\u987B\u751F\u5165\u7389\u95E8\u5173\u2026\u2026",
  "#dctongliao1": "\u53D1\u52A8\u5077\u88AD\u3002",
  "#dctongliao2": "\u4E0D\u591F\u5FC3\u72E0\u624B\u8FA3\uFF0C\u600E\u914D\u6C5F\u5C71\u5982\u753B\u3002",
  "#dctongliao3": "\u5FC5\u987B\u51FA\u91CD\u62F3\uFF0C\u800C\u4E14\u662F\u7269\u7406\u610F\u4E49\u4E0A\u7684\u51FA\u91CD\u62F3\u3002",
  "#dcwudao1": "\u4F17\u6240\u5468\u77E5\uFF0C\u80FD\u529B\u8D8A\u5927\uFF0C\u80FD\u529B\u4E5F\u5C31\u8D8A\u5927\u3002",
  "#dcwudao2": "\u9F99\u4E89\u864E\u6597\u5F7C\u5CB8\u82B1\uFF0C\u7EA6\u7FF0\u7ED9\u4F60\u4E00\u4E2A\u5BB6\u3002",
  "#dcwudao3": "\u552F\u4E00\u80FD\u591F\u6253\u7834\u547D\u8FD0\u7262\u7B3C\u7684\uFF0C\u53EA\u6709\u6211\u4EEC\u81EA\u5DF1\u3002",
  "#xiaoyuehankehan1:die": "\u7559\u5F97\u9752\u5C71\u5728\uFF0C\u8001\u5929\u7237\u997F\u4E0D\u6B7B\u778E\u5BB6\u96C0\u3002",
  "#xiaoyuehankehan2:die": "\u4EBA\u7684\u8089\u4F53\u5FC5\u7136\u4F1A\u6CEF\u706D\uFF0C\u4F46\u7CBE\u795E\u4F1A\u6C38\u8FDC\u5B58\u5728\u3002",
  "#xiaoyuehankehan3:die": "\u6211\u95ED\u4E0A\u773C\u775B\u5C31\u662F\u5929\u9ED1~~",
  "#dclbjiuxian1": "\u5730\u82E5\u4E0D\u7231\u9152\uFF0C\u5730\u5E94\u65E0\u9152\u6CC9\u3002",
  "#dclbjiuxian2": "\u5929\u82E5\u4E0D\u7231\u9152\uFF0C\u9152\u661F\u4E0D\u5728\u5929\u3002",
  "#dcshixian1": "\u9C7C\u6C34\u4E09\u987E\u5408\uFF0C\u98CE\u4E91\u56DB\u6D77\u751F\u3002",
  "#dcshixian2": "\u6B66\u4FAF\u7ACB\u5CB7\u8700\uFF0C\u58EE\u5FD7\u541E\u54B8\u4EAC\u3002",
  "#libai1:die": "\u8C01\u8BC6\u5367\u9F99\u5BA2\uFF0C\u957F\u541F\u6101\u9B13\u6591\u2026\u2026",
  "#libai2:die": "\u518D\u6765\u4E00\u676F\u5427\uFF01",
  "#dcjinjing1": "\u55EF\uFF1F\u6709\u5996\u6C14\uFF01",
  "#dcjinjing2": "\u878D\u77F3\u4E3A\u7532\uFF0C\u62AB\u7130\u6210\u888D\uFF0C\u706B\u773C\u91D1\u775B\uFF0C\u8E0F\u788E\u51CC\u9704\uFF01",
  "#dccibei1": "\u751F\u4EA6\u4F55\u6B22\uFF0C\u6B7B\u4EA6\u4F55\u82E6\u3002",
  "#dccibei2": "\u6211\u6B32\u6210\u4F5B\uFF0C\u5929\u4E0B\u65E0\u9B54\uFF1B\u6211\u6B32\u6210\u9B54\uFF0C\u4F5B\u5948\u6211\u4F55\uFF1F",
  "#dcruyi1": "\u4FFA\u8001\u5B59\u6765\u4E5F\uFF01",
  "#dcruyi2": "\u5403\u4FFA\u8001\u5B59\u4E00\u68D2\uFF01",
  "#sunwukong:die": "\u66FE\u7ECF\u6709\u4E00\u6574\u7247\u87E0\u6843\u56ED\u5728\u6211\u9762\u524D\uFF0C\u5931\u53BB\u540E\u624D\u8FFD\u6094\u83AB\u53CA\u2026\u2026",
  "#dclonggong1": "\u505C\u624B\uFF0C\u5927\u54E5\uFF01\u7ED9\u4E1C\u897F\u80FD\u6362\u6761\u547D\u4E0D\uFF1F",
  "#dclonggong2": "\u51A4\u5BB6\u5B9C\u89E3\u4E0D\u5B9C\u7ED3\uFF0C\u83AB\u8981\u4F24\u4E86\u548C\u6C14\u3002",
  "#dcsitian1": "\u89C2\u4F17\u670B\u53CB\u5927\u5BB6\u597D\uFF0C\u6B22\u8FCE\u6536\u770B\u5929\u6C14\u9884\u62A5\uFF01",
  "#dcsitian2": "\u8FD9\u4E00\u55B7\u568F\uFF0C\u4E0D\u77E5\u8981\u6380\u8D77\u591A\u5C11\u72C2\u98CE\u66B4\u96E8\u3002",
  "#longwang:die": "\u4E09\u5E74\u4E4B\u671F\u5DF2\u5230\uFF0C\u54E5\u4EEC\u8981\u56DE\u5BB6\u5566\u2026\u2026",
  "#dcnutao1": "\u4F0D\u80E5\u6012\u6D9B\uFF0C\u5954\u6D41\u4E0D\u706D\uFF01",
  "#dcnutao2": "\u6CE2\u6F9C\u9006\u8F6C\uFF0C\u653B\u5B88\u7686\u53EF\uFF01",
  "#dcnutao3": "\u667A\u52C7\u6DF1\u6C89\uFF0C\u4E00\u4E16\u4E4B\u96C4\uFF01",
  "#dcnutao4": "\u6CE2\u6D9B\u6012\u5929\uFF0C\u795E\u529B\u65E0\u8FB9\uFF01",
  "#taoshen:die": "\u9A6C\u9769\u88F9\u5C38\uFF0C\u8EAB\u6C89\u6C5F\u5FC3\u2026\u2026",
  "#dchuiwan1": "\u91D1\u73E0\u5F39\u9EC4\u9E42\uFF0C\u7389\u5E26\u505A\u79CB\u5343\uFF0C\u5982\u6B64\u6E38\u620F\u4EBA\u95F4\u3002",
  "#dchuiwan2": "\u5C0F\u7237\u6A2A\u884C\u6C5F\u4E1C\uFF0C\u4ECA\u65E5\u8D70\u9A6C\u3001\u660E\u65E5\u5F04\u9E70\u3002",
  "#dchuanli1": "\u91D1\u4E4C\u5F53\u7A7A\uFF0C\u6C5D\u6B32\u4E0E\u6211\u8FA9\u65E5\u5426\uFF1F",
  "#dchuanli2": "\u7AE5\u8A00\u65E0\u5FCC\uFF0C\u7AE5\u8A00\u6709\u7406\uFF01",
  "#xin_sunquan:die": "\u963F\u5A18\uFF0C\u5927\u54E5\u62A2\u6211\u7CD6\u4EBA\uFF01",
  "#oldingxi1": "\u4ECA\u5929\uFF0C\u6211\u66F9\u64CD\u8A93\u8981\u8E0F\u5E73\u7941\u8FDE\u5C71\uFF01",
  "#oldingxi2": "\u996E\u9A6C\u701A\u6D77\uFF0C\u5C01\u72FC\u5C45\u80E5\uFF0C\u5927\u4E08\u592B\u5F53\u5982\u6B64\uFF01",
  "#olnengchen1": "\u5F53\u4ECA\u56DB\u6D77\u5347\u5E73\uFF0C\u53EF\u4E3A\u6CBB\u4E16\u4E4B\u80FD\u81E3\u3002",
  "#olnengchen2": "\u4E3A\u5927\u6C49\u6C5F\u5C71\u97A0\u8EAC\u5C3D\u7601\uFF0C\u81E3\u6B7B\u72B9\u751F\u3002",
  "#olhuojie1": "\u56FD\u867D\u5927\uFF0C\u5FD8\u6218\u5FC5\u5371\uFF0C\u597D\u6218\u5FC5\u4EA1\u3002",
  "#olhuojie2": "\u8FD9\u7A77\u5175\u9EE9\u6B66\u7684\u7F6A\uFF0C\u8BA9\u6211\u4E00\u4EBA\u53D7\u4FBF\u53EF\u3002",
  "#ol_jsrg_caocao:die": "\u6B64\u5F81\u897F\u5C06\u519B\u66F9\u4FAF\u4E4B\u5893\u2026\u2026"
};
const characterSort = {
  collab_olympic: ["sunyang", "yeshiwen"],
  collab_tongque: ["sp_fuwan", "sp_fuhuanghou", "sp_jiben", "old_lingju", "sp_mushun"],
  collab_duanwu_2023: ["sunwukong", "longwang", "taoshen"],
  collab_decade: ["libai", "xiaoyuehankehan", "zhutiexiong", "wu_zhutiexiong"],
  collab_remake: ["dc_caocao", "dc_liubei", "dc_sunquan", "nezha", "dc_sunce", "dc_zhaoyun", "dc_wuyi", "ren_jiangwei", "ren_dengai"],
  collab_duanwu_2024: ["quyuan"],
  collab_dcdoudizhui: ["you_zhugeliang", "yuanshaoyuanshu", "tianji", "dc_noname", "xin_sunquan", "liuxiecaojie", "weiqing", "shi_cenhun"],
  collab_oldoudizhu: ["ol_le_zhugeliang", "ol_le_caohong", "ol_le_liushan", "bigsb_dengai", "wild_liru", "strong_caochong", "taipingsangong", "wuhujiang", "ol_jsrg_caocao", "ol_jsrg_lvbu", "ol_nianshou", "hanshiwuhu", "ol_xiahouen", "ol_le_caopi", "ol_niuma", "ol_le_menghuo", "ol_chitu"],
  collab_shanhetu: ["ol_re_nianshou"],
  collab_mbdoudizhu: ["tw_dm_zhouyu", "tw_dm_quyi", "jm_yuanshu", "mb_muniu", "mb_chitu", "mb_jueying", "mb_dilu", "natu_zhaoyun", "natu_guanyu", "natu_zhugeliang", "xiangxue_liushan", "haoxue_lvmeng", "boxue_caochong"],
  collab_anime: ["jiangziya", "shengongbao", "nanjixianweng"],
  collab_shengxiao: ["ol_zishu", "ol_chouniu", "ol_yinhu", "ol_maotu", "ol_chenlong", "ol_sishe", "ol_wuma", "ol_weiyang", "ol_shenhou", "ol_youji", "ol_xugou", "ol_haizhu"],
  collab_hajimi: ["bozai", "xiangjiaoduanwu", "tizhongzhishen", "keaizhishen", "nizhuanzhishen", "juezezhishen", "weiquzhishen", "bianhuanzhishen", "gongbaiwan", "shuimianzhishen", "meituizhishen"]
};
const characterSortTranslate = {
  collab_olympic: "OL\xB7\u4F26\u6566\u5965\u8FD0\u4F1A",
  collab_tongque: "OL\xB7\u94DC\u96C0\u53F0",
  collab_duanwu_2023: "\u65B0\u670D\xB7\u7AEF\u5348\u7545\u73A92023",
  collab_decade: "\u65B0\u670D\xB7\u521B\u73A9\u8282",
  collab_remake: "\u65B0\u670D\xB7\u5171\u521B\u6B66\u5C06",
  collab_duanwu_2024: "\u65B0\u670D\xB7\u7AEF\u5348\u7545\u73A92024",
  collab_dcdoudizhui: "\u65B0\u670D\xB7\u9650\u65F6\u5730\u4E3B",
  collab_oldoudizhu: "OL\xB7\u9650\u65F6\u5730\u4E3B",
  collab_shanhetu: "OL\xB7\u5C71\u6CB3\u56FE",
  collab_mbdoudizhu: "\u79FB\u52A8\u7248\xB7\u9650\u65F6\u5730\u4E3B",
  collab_anime: "\u4E09\u56FD\u6740\xB7\u52A8\u753B",
  collab_shengxiao: "\u4E09\u56FD\u6740\xB7\u5341\u4E8C\u751F\u8096",
  collab_hajimi: "\u4E09\u56FD\u6740\xB7\u55B5\u55B5\u6740"
};
game.import("character", function() {
  return {
    name: "collab",
    connect: true,
    character: { ...characters },
    characterSort: {
      collab: characterSort
    },
    characterSubstitute: {
      zhutiexiong: [["wu_zhutiexiong", ["die:zhutiexiong"]]],
      liuxiecaojie: [["liuxiecaojie_shadow", []]],
      yuanshaoyuanshu: [
        ["yuanshaoyuanshu_shao", []],
        ["yuanshaoyuanshu_shu", []]
      ],
      taipingsangong: [["taipingsangong_ultimate", ["die:taipingsangong"]]],
      ol_re_nianshou: [
        ["ol_re_nianshou_level1", []],
        ["ol_re_nianshou_level2", []]
      ]
    },
    characterFilter: { ...characterFilters },
    characterInitFilter: { ...characterInitFilters },
    characterTitle: { ...characterTitles },
    dynamicTranslate: { ...dynamicTranslates },
    characterIntro: { ...characterIntro },
    card: { ...cards },
    skill: { ...skills },
    translate: { ...translates, ...voices, ...characterSortTranslate },
    pinyins: { ...pinyins }
  };
});
