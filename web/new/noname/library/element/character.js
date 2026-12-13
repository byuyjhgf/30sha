function _defineProperty(e, r, t) {return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e;}function _toPropertyKey(t) {var i = _toPrimitive(t, "string");return "symbol" == typeof i ? i : i + "";}function _toPrimitive(t, e) {if ("object" != typeof t && "function" != typeof t || !t) return t;for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");}import "../../../noname.js";
import { get } from "../../get/index.js";
import { lib } from "../index.js";
class Character {




















































































































































































  /**
   * @param { [Sex | "", string, string|number, string[], any[]|undefined, any[]|undefined] | Partial<{ [key in keyof Character]: Character[key] }> } [data]
   */
  constructor(data) {/**
     * 武将牌的性别
     * @type { Sex | "" }
     **/_defineProperty(this, "sex", void 0); /**
     * 武将牌的体力值
     * @type { number }
     **/_defineProperty(this, "hp", void 0); /**
     * 武将牌的体力上限
     * @type { number }
     **/_defineProperty(this, "maxHp", void 0); /**
     * 武将牌的护甲值
     * @type { number }
     **/_defineProperty(this, "hujia", 0); /**
     * 武将姓名
     * @type { string|undefined }
     */_defineProperty(this, "names", void 0); /**
     * 武将牌的势力
     * @type { string }
     **/_defineProperty(this, "group", void 0); /**
     * 武将牌的势力边框颜色（如徐庶“身在曹营心在汉”）
     * @type { string|undefined }
     **/_defineProperty(this, "groupBorder", void 0); /**
     * 神武将牌在国战模式下的势力
     * @type { string|undefined }
     **/_defineProperty(this, "groupInGuozhan", void 0); /**
     * 武将牌拥有的技能
     * @type { string[] }
     **/_defineProperty(this, "skills", []); /**
     * 武将牌是否为常备主公
     * @type { boolean }
     **/_defineProperty(this, "isZhugong", false); /**
     * 武将牌是否为隐藏武将
     * @type { boolean }
     **/_defineProperty(this, "isUnseen", false); /**
     * 武将牌是否拥有隐匿技能
     * @type { boolean }
     **/_defineProperty(this, "hasHiddenSkill", false); /**
     * 垃圾桶，用于存储原本Character[4]的垃圾数据
     * @type { any[] }
     **/_defineProperty(this, "trashBin", []); /**
     * 武将牌对应的另一半双面武将牌
     * @type { string|undefined }
     **/_defineProperty(this, "dualSideCharacter", void 0); /**
     * 多势力武将牌的全部势力
     * @type { string[] }
     **/_defineProperty(this, "doubleGroup", []); /**
     * 武将牌是否为minskin
     * @type { boolean }
     **/_defineProperty(this, "isMinskin", false); /**
     * 武将牌是否为挑战模式下的BOSS
     * @type { boolean }
     **/_defineProperty(this, "isBoss", false); /**
     * 武将牌是否为隐藏BOSS
     * @type { boolean }
     **/_defineProperty(this, "isHiddenBoss", false); /**
     * 武将牌是否“仅点将可用”
     * @type { boolean }
     **/_defineProperty(this, "isAiForbidden", false); /**
     * 武将牌在炉石模式/挑战模式下的特殊信息
     * @type { any[]|undefined }
     **/_defineProperty(this, "extraModeData", void 0); /**
     * 武将牌是否为炉石模式下的随从
     * @type { boolean }
     **/_defineProperty(this, "isFellowInStoneMode", false); /**
     * 武将牌是否为炉石模式下的隐藏武将
     * @type { boolean }
     **/_defineProperty(this, "isHiddenInStoneMode", false); /**
     * 武将牌是否为炉石模式下的特殊随从（可以使用装备和法术）
     * @type { boolean }
     **/_defineProperty(this, "isSpecialInStoneMode", false); /**
     * 武将牌是否为bossallowed
     * @type { boolean }
     **/_defineProperty(this, "isBossAllowed", false); /**
     * 武将牌是否为战旗模式下的BOSS
     * @type { boolean }
     **/_defineProperty(this, "isChessBoss", false); /**
     * 武将牌是否为剑阁模式下的BOSS
     * @type { boolean }
     **/_defineProperty(this, "isJiangeBoss", false); /**
     * 武将牌是否为剑阁模式下的机械
     * @type { boolean }
     **/_defineProperty(this, "isJiangeMech", false); /**
     * 武将牌是否在国战模式下拥有独立的皮肤
     * @type { boolean }
     **/_defineProperty(this, "hasSkinInGuozhan", false); /**
     * 武将牌对应的全部宗族
     * @type { string[] }
     **/_defineProperty(this, "clans", []); /**
     * 武将牌的图片信息
     * @type {string | undefined}
     */_defineProperty(this, "img", void 0); /**
     * 武将牌拥有的全部阵亡语音
     * @type { string[] }
     **/_defineProperty(this, "dieAudios", []); /**
     * 武将牌“无法享受到的主公/地主红利”
     * @type { string[] }
     **/_defineProperty(this, "initFilters", []); /**
     * 武将牌的“临时名称”
     * @type { string[] }
     */_defineProperty(this, "tempname", []); /**
     * 武将牌在国战下对应的君主武将id
     * @type {string | undefined}
     */_defineProperty(this, "junName", void 0); /**
     * 武将牌的使用的皮肤路径
     * @type {string | undefined}
     */_defineProperty(this, "skinPath", void 0); /**
     * 武将牌是否存在(get.character未找到武将使用)
     * @type { boolean }
     */_defineProperty(this, "isNull", false);if (Array.isArray(data)) {this.sex = data[0];this.group = data[1];this.hp = get.infoHp(data[2]);this.maxHp = get.infoMaxHp(data[2]);this.hujia = get.infoHujia(data[2]);this.skills = get.copy(data[3] || []);if (data[4]) {this.setPropertiesFromTrash(data[4]);}if (data.length > 5) {this.extraModeData = data[5];}} else if (get.is.object(data)) {Object.assign(this, data);if (typeof this.maxHp !== "number") {this.maxHp = this.hp;}}}initializeTrashProperties() {this.groupInGuozhan = void 0;this.isZhugong = false;this.isUnseen = false;this.isMinskin = false;this.hasSkinInGuozhan = false;this.isBoss = false;this.isChessBoss = false;this.isJiangeBoss = false;this.isJiangeMech = false;this.isBossAllowed = false;this.isHiddenBoss = false;this.isAiForbidden = false;this.isFellowInStoneMode = false;this.isHiddenInStoneMode = false;this.isSpecialInStoneMode = false;this.hasHiddenSkill = false;this.groupBorder = void 0;this.dualSideCharacter = void 0;this.img = void 0;this.doubleGroup = [];this.clans = [];this.initFilters = [];this.trashBin = [];this.dieAudios = [];this.tempname = [];} /**
   * @param { any[] } trash
   */setPropertiesFromTrash(trash) {const keptTrashes = [],clans = [],dieAudios = [];for (let i = 0; i < trash.length; i++) {const item = trash[i];if (typeof item !== "string") {keptTrashes.push(item);continue;}if (i === 0 && (lib.group.includes(item) || item === "key")) {this.groupInGuozhan = item;} else if (item === "zhu") {this.isZhugong = true;} else if (item === "unseen") {this.isUnseen = true;} else if (item === "minskin") {this.isMinskin = true;} else if (item === "gzskin") {this.hasSkinInGuozhan = true;} else if (item === "boss") {this.isBoss = true;} else if (item === "chessboss") {this.isChessBoss = true;} else if (item === "jiangeboss") {this.isJiangeBoss = true;} else if (item === "jiangemech") {this.isJiangeMech = true;} else if (item === "bossallowed") {this.isBossAllowed = true;} else if (item === "hiddenboss") {this.isHiddenBoss = true;} else if (item === "forbidai") {this.isAiForbidden = true;} else if (item === "stone") {this.isFellowInStoneMode = true;} else if (item === "stonehidden") {this.isHiddenInStoneMode = true;} else if (item === "stonespecial") {this.isSpecialInStoneMode = true;} else if (item === "hiddenSkill") {this.hasHiddenSkill = true;} else if (item.startsWith("name:")) {this.names = item.slice(5);} else if (item.startsWith("border:")) {this.groupBorder = item.slice(7);} else if (item.startsWith("dualside:")) {this.dualSideCharacter = item.slice(9);} else if (item.startsWith("gzgroup:")) {this.groupInGuozhan = item.slice(8);} else if (item.startsWith("doublegroup:")) {this.doubleGroup = item.slice(12).split(":");} else if (item.startsWith("clan:")) {clans.addArray(item.slice(5).split("|"));} else if (item.startsWith("InitFilter:")) {this.initFilters = item.slice(11).split(":");} else if (item.startsWith("img:")) {this.img = item.slice(4);} else if (item.startsWith("die:")) {dieAudios.add(item.slice(4));} else if (item.startsWith("die_audio:")) {console.warn(`die_audio参数已废弃，请使用多个die参数。`);
        dieAudios.addArray(item.slice(10).split(":"));
      } else if (item.startsWith("tempname:")) {
        this.tempname = item.slice(9).split(":");
      } else if (item.startsWith("junName:")) {
        this.junName = item.slice(8);
      } else if (item.startsWith("skinPath:")) {
        this.skinPath = item.slice(9);
      } else {
        keptTrashes.push(item);
      }
    }
    this.clans = clans;
    this.dieAudios = dieAudios;
    this.trashBin = keptTrashes;
  }
  /**
   * @deprecated
   */
  get 0() {
    return this.sex;
  }
  set 0(sex) {
    this.sex = sex;
  }
  /**
   * @deprecated
   */
  get 1() {
    return this.group;
  }
  set 1(group) {
    this.group = group;
  }
  /**
   * @deprecated
   */
  get 2() {
    if (this.hujia > 0) {
      return `${this.hp}/${this.maxHp}/${this.hujia}`;
    } else if (this.hp !== this.maxHp) {
      return `${this.hp}/${this.maxHp}`;
    }
    return this.hp;
  }
  set 2(hp) {
    this.hp = get.infoHp(hp);
    this.maxHp = get.infoMaxHp(hp);
    this.hujia = get.infoHujia(hp);
  }
  /**
   * @deprecated
   */
  get 3() {
    return this.skills;
  }
  set 3(skills) {
    this.skills = skills;
  }
  /**
   * 把新格式下的数据转换回传统的屎山
   * @deprecated
   */
  get 4() {
    const trashes = [],character = this;
    if (character.groupInGuozhan && lib.group.includes(character.groupInGuozhan)) {
      trashes.push(`gzgroup:${character.groupInGuozhan}`);
    }
    if (character.junName) {
      trashes.push(`junName:${character.junName}`);
    }
    if (character.skinPath) {
      trashes.push(`skinPath:${character.skinPath}`);
    }
    if (character.isZhugong) {
      trashes.push("zhu");
    }
    if (character.isUnseen) {
      trashes.push("unseen");
    }
    if (character.isMinskin) {
      trashes.push("minskin");
    }
    if (character.hasSkinInGuozhan) {
      trashes.push("gzskin");
    }
    if (character.isBoss) {
      trashes.push("boss");
    }
    if (character.isChessBoss) {
      trashes.push("chessboss");
    }
    if (character.isJiangeBoss) {
      trashes.push("jiangeboss");
    }
    if (character.isJiangeMech) {
      trashes.push("jiangemech");
    }
    if (character.isBossAllowed) {
      trashes.push("bossallowed");
    }
    if (character.isHiddenBoss) {
      trashes.push("hiddenboss");
    }
    if (character.isAiForbidden) {
      trashes.push("forbidai");
    }
    if (character.isFellowInStoneMode) {
      trashes.push("stone");
    }
    if (character.isHiddenInStoneMode) {
      trashes.push("stonehidden");
    }
    if (character.isSpecialInStoneMode) {
      trashes.push("stonespecial");
    }
    if (character.hasHiddenSkill) {
      trashes.push("hiddenSkill");
    }
    if (character.groupBorder) {
      trashes.push(`border:${character.groupBorder}`);
    }
    if (character.dualSideCharacter) {
      trashes.push(`dualside:${character.dualSideCharacter}`);
    }
    if (character.doubleGroup.length > 0) {
      trashes.push(`doublegroup:${character.doubleGroup.join(":")}`);
    }
    if (character.clans.length > 0) {
      character.clans.forEach((item) => trashes.push(`clan:${item}`));
    }
    if (character.initFilters.length > 0) {
      trashes.push(`InitFilters:${character.initFilters.join(":")}`);
    }
    if (character.img) {
      trashes.push(`img:${character.img}`);
    }
    if (character.dieAudios.length > 0) {
      character.dieAudios.forEach((item) => trashes.push(`die:${item}`));
    }
    if (character.tempname.length > 0) {
      trashes.push(`tempname:${character.tempname.join(":")}`);
    }
    return new Proxy(trashes.concat(character.trashBin), {
      set(target, prop, newValue) {
        const result = Reflect.set(target, prop, newValue);
        character.initializeTrashProperties();
        character.setPropertiesFromTrash(target);
        return result;
      },
      deleteProperty(target, prop) {
        const result = Reflect.deleteProperty(target, prop);
        character.initializeTrashProperties();
        character.setPropertiesFromTrash(target);
        return result;
      }
    });
  }
  set 4(trashBin) {
    this.initializeTrashProperties();
    this.setPropertiesFromTrash(trashBin);
  }
  get 5() {
    return this.extraModeData;
  }
  set 5(stoneData) {
    this.extraModeData = stoneData;
  }
}
export {
  Character };