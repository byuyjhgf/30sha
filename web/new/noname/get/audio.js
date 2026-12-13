function _defineProperty(e, r, t) {return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e;}function _toPropertyKey(t) {var i = _toPrimitive(t, "string");return "symbol" == typeof i ? i : i + "";}function _toPrimitive(t, e) {if ("object" != typeof t && "function" != typeof t || !t) return t;for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");}function _classPrivateFieldInitSpec(e, t, a) {_checkPrivateRedeclaration(e, t), t.set(e, a);}function _checkPrivateRedeclaration(e, t) {if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");}function _classPrivateFieldSet(s, a, r) {return s.set(_assertClassBrand(s, a), r), r;}function _classPrivateFieldGet(s, a) {return s.get(_assertClassBrand(s, a));}function _assertClassBrand(e, t, n) {if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n;throw new TypeError("Private element is not present on this object");}import "../../noname.js";
import { get } from "./index.js";
import { lib } from "../library/index.js";var _Audio = /*#__PURE__*/new WeakMap();var _history = /*#__PURE__*/new WeakMap();var _audioInfo = /*#__PURE__*/new WeakMap();var _audioList = /*#__PURE__*/new WeakMap();
class Audio {

  /**
   * 根据skill中的audio,audioname,audioname2和player来获取技能台词列表及其对应的源文件名
   * @param skill 技能名
   * @param player 角色/角色名
   * @param info 使用指定的skillInfo/audioInfo
   * @param args
   */
  static skill({ skill, player, info, args }) {
    if (skill == void 0) {
      throw new ReferenceError(`skill is not defined`);
    }
    const formatedPlayer = player != void 0 ? this.formatPlayer(player) : void 0;
    let formatedInfo;
    if (info != void 0 && (typeof info !== "object" || Array.isArray(info))) {
      formatedInfo = { audio: info };
    } else {
      formatedInfo = info;
    }
    return new Audio(new SkillAudio(skill, formatedPlayer, formatedInfo), args);
  }
  /**
   * 获取角色死亡时能播放的所有阵亡台词列表及其对应的源文件名
   * @param player 角色/角色名
   * @param info 使用指定的audioInfo
   * @param args
   */
  static die({ player, info, args }) {
    if (player == void 0) {
      throw new ReferenceError(`player is not defined`);
    }
    let formatedInfo;
    if (info != void 0 && (typeof info !== "object" || Array.isArray(info))) {
      formatedInfo = { dieAudios: info };
    } else {
      formatedInfo = info;
    }
    return new Audio(new DieAudio(this.formatPlayer(player), formatedInfo), args);
  }
  static formatPlayer(player) {
    const formatedPlayer = { name: "", sex: "male", tempname: [], skin: {} };
    if (typeof player === "string") {
      formatedPlayer.name = player;
      const sex = get.character(player).sex;
      if (sex) {
        formatedPlayer.sex = sex;
      }
    } else if (typeof player === "object" && player !== null) {
      ({
        name: formatedPlayer.name,
        // @ts-expect-error ignore
        sex: formatedPlayer.sex,
        name1: formatedPlayer.name1,
        name2: formatedPlayer.name2,
        tempname: formatedPlayer.tempname = [],
        skin: formatedPlayer.skin = {}
      } = player);
    }
    return formatedPlayer;
  }
  static toFile(list) {
    return list.map((data) => data.file);
  }
  static toText(list) {
    return list.map((data) => data.text).filter((text) => text != void 0);
  }

  get name() {
    return _classPrivateFieldGet(_Audio, this).name;
  }
  get type() {
    return _classPrivateFieldGet(_Audio, this).type;
  }



  get audioList() {
    this.initAudioList();
    return JSON.parse(JSON.stringify(_classPrivateFieldGet(_audioList, this)));
  }
  get fileList() {
    return Audio.toFile(this.audioList);
  }
  get textList() {
    return Audio.toText(this.audioList);
  }
  initAudioList() {
    if (_classPrivateFieldGet(_audioList, this)) {
      return;
    }
    if (!_classPrivateFieldGet(_Audio, this).useCache) {
      _classPrivateFieldSet(_audioList, this, this.parseAudio(this.name, _classPrivateFieldGet(_audioInfo, this)));
      return;
    }
    const key = _classPrivateFieldGet(_Audio, this).getCacheKey();
    const result = _audioCache._[key];
    if (result != void 0) {
      _classPrivateFieldSet(_audioList, this, JSON.parse(JSON.stringify(result)));
    } else {
      const result2 = this.parseAudio(this.name, _classPrivateFieldGet(_audioInfo, this));
      _audioCache._[key] = result2;
      _classPrivateFieldSet(_audioList, this, JSON.parse(JSON.stringify(result2)));
    }
  }
  constructor(audio, args, history = []) {_classPrivateFieldInitSpec(this, _Audio, void 0);_classPrivateFieldInitSpec(this, _history, []);_classPrivateFieldInitSpec(this, _audioInfo, void 0);_classPrivateFieldInitSpec(this, _audioList, void 0);
    _classPrivateFieldSet(_history, this, history.slice());
    _classPrivateFieldSet(_Audio, this, audio);
    const useDefaultInfo = !this.checkHistory();
    _classPrivateFieldSet(_audioInfo, this, _classPrivateFieldGet(_Audio, this).getAudioInfo(useDefaultInfo, args));
  }
  getReferenceAudio(name, info) {
    const audio = _classPrivateFieldGet(_Audio, this).getReferenceAudio(name, info);
    return new Audio(audio, void 0, _classPrivateFieldGet(_history, this)).audioList;
  }
  checkHistory() {
    if (!_classPrivateFieldGet(_Audio, this).useCache) {
      return true;
    }
    if (!_classPrivateFieldGet(_history, this).includes(_classPrivateFieldGet(_Audio, this).name)) {
      _classPrivateFieldGet(_history, this).unshift(_classPrivateFieldGet(_Audio, this).name);
      return true;
    }
    if (_classPrivateFieldGet(_history, this)[0] === _classPrivateFieldGet(_Audio, this).name) {
      return false;
    }
    throw new RangeError(`${_classPrivateFieldGet(_Audio, this).name} in ${_classPrivateFieldGet(_history, this)} forms a infinite recursion`);
  }
  parseAudio(name, audioInfo) {
    if (Array.isArray(audioInfo)) {
      if (this.type === "skill") {
        if (audioInfo.length === 2 && typeof audioInfo[0] === "string" && typeof audioInfo[1] === "number") {
          const [newName, number] = audioInfo;
          if (_classPrivateFieldGet(_Audio, this).isExist(newName)) {
            return this.getReferenceAudio(newName).slice(0, number);
          }
          return this.getReferenceAudio(newName, number);
        }
      }
      const map = {};
      audioInfo.forEach((info) => {
        this.parseAudio(name, info).forEach((i) => map[i.name] = i);
      });
      return Object.values(map);
    }
    if (audioInfo === null) {
      return [];
    }
    let audioInfoString = String(audioInfo);
    if (audioInfoString === "false") {
      return [];
    }
    if (["data:", "blob:"].some((prefix) => audioInfoString.startsWith(prefix))) {
      return [_classPrivateFieldGet(_Audio, this).textMap("", "", audioInfoString)];
    }
    const list = audioInfoString.match(/(?:(.*):|^)(true|\d+)(?::(.*)|$)/);
    if (list) {
      let [, path2, audioNum, ext2] = list;
      if (path2 == void 0) {
        path2 = _classPrivateFieldGet(_Audio, this).defaultPath;
      } else {
        path2 = path2 + "/";
      }
      if (ext2 == void 0) {
        ext2 = ".mp3";
      } else {
        ext2 = "." + ext2;
      }
      if (audioNum === "true") {
        return [_classPrivateFieldGet(_Audio, this).textMapWithIndex(path2, ext2)];
      }
      const audioList = [];
      for (let i = 1; i <= parseInt(audioNum); i++) {
        audioList.push(_classPrivateFieldGet(_Audio, this).textMapWithIndex(path2, ext2, i));
      }
      return audioList;
    }
    let path = _classPrivateFieldGet(_Audio, this).defaultPath;
    const pathIndex = audioInfoString.lastIndexOf("/");
    if (pathIndex !== -1) {
      path = audioInfoString.slice(0, pathIndex + 1);
      audioInfoString = audioInfoString.slice(pathIndex + 1);
    }
    let ext = ".mp3";
    const extIndex = audioInfoString.lastIndexOf(".");
    if (extIndex !== -1) {
      ext = audioInfoString.slice(extIndex);
      audioInfoString = audioInfoString.slice(0, extIndex);
    }
    if (pathIndex === -1 && extIndex === -1) {
      return this.getReferenceAudio(audioInfoString);
    }
    return [_classPrivateFieldGet(_Audio, this).textMap(path, ext, audioInfoString)];
  }
}var _audioCache = { _: {} };
class SkillAudio {



  isExist(name) {
    return !!get.info(name);
  }








  getCacheKey() {
    if (!this.useCache) {
      throw new ReferenceError("Cannot get cache key when not using cache.");
    }
    const result = {
      type: this.type,
      name: this.name,
      filteredAudioName: this.filteredAudioName || void 0,
      player: this.filteredAudioName2 != void 0 ? this.player : void 0
    };
    return JSON.stringify(result);
  }
  constructor(name, player, info, audioname) {_defineProperty(this, "type", "skill");_defineProperty(this, "defaultPath", "skill/");_defineProperty(this, "defaultInfo", false);_defineProperty(this, "name", void 0);_defineProperty(this, "info", void 0);_defineProperty(this, "player", void 0);_defineProperty(this, "audioname", []);_defineProperty(this, "filteredAudioName", void 0);_defineProperty(this, "filteredAudioName2", void 0);_defineProperty(this, "filteredLogAudio2", void 0);_defineProperty(this, "useCache", true);
    this.name = name;
    if (info != void 0) {
      this.info = info;
      this.useCache = false;
    } else if (this.isExist(this.name)) {
      this.info = get.info(this.name);
    } else {
      console.error(new ReferenceError(`Cannot find ${this.name} when parsing ${this.type} audio.`));
      this.info = {};
    }
    this.player = player;
    if (this.player) {var _lib$characterSubstit;
      const rawName = this.player.name;
      const skinName = this.player.skin.name;
      if (skinName && (_lib$characterSubstit = lib.characterSubstitute[rawName]) !== null && _lib$characterSubstit !== void 0 && _lib$characterSubstit.find((i) => i[0] === skinName)) {
        const skin = lib.characterSubstitute[rawName].find((i) => i[0] === skinName);
        const tempCharacter = get.convertedCharacter(["", "", 0, [], skin[1]]);
        if (tempCharacter.tempname.length) {
          this.player.tempname = tempCharacter.tempname;
        }
      }
    }
    if (!audioname) {
      this.audioname = [];
    } else {
      this.audioname = audioname.slice();
    }
    if (Array.isArray(this.info.audioname)) {
      this.audioname.addArray(this.info.audioname);
    }
    this.filteredAudioName = this.getName((i) => this.audioname.includes(i));
    if (this.info.logAudio2) {
      const key = this.getName((name2) => {var _this$info$logAudio;return !!((_this$info$logAudio = this.info.logAudio2) !== null && _this$info$logAudio !== void 0 && _this$info$logAudio[name2]);});
      const logAudio2 = this.info.logAudio2[key];
      if (logAudio2 != void 0) {
        this.filteredLogAudio2 = logAudio2;
        this.useCache = false;
      }
    }
    if (this.info.audioname2) {
      const key = this.getName((name2) => {var _this$info$audioname;return !!((_this$info$audioname = this.info.audioname2) !== null && _this$info$audioname !== void 0 && _this$info$audioname[name2]);});
      const audioname2 = this.info.audioname2[key];
      if (audioname2 != void 0) {
        this.filteredAudioName2 = audioname2;
      }
    }
    if (this.info.logAudio) {
      this.useCache = false;
    }
  }
  getAudioInfo(useDefaultInfo, args) {
    if (useDefaultInfo) {
      return this.defaultInfo;
    }
    if (this.filteredLogAudio2 && args) {
      return this.filteredLogAudio2(...args);
    } else if (this.filteredAudioName2 != void 0) {
      return this.filteredAudioName2;
    } else if (this.info.logAudio && args) {
      const result = this.info.logAudio(...args);
      if (typeof result === "number" && typeof this.info.audio === "string") {
        return Array.from({ length: result }, (_, i) => `${this.info.audio}${i + 1}.mp3`);
      }
      return result;
    } else if (this.info.audio != void 0) {
      return this.info.audio;
    }
    return this.defaultInfo;
  }
  getReferenceAudio(name, info) {
    return new SkillAudio(name, this.player, info != void 0 ? { audio: info } : void 0, this.audioname);
  }
  getName(filter) {
    if (!this.player) {
      return "";
    }
    const tempname = this.player.tempname.find((i) => filter(i));
    if (tempname) {
      return tempname;
    }
    for (const name of [this.player.name, this.player.name1, this.player.name2]) {
      if (!name) {
        continue;
      }
      if (filter(name)) {
        return name;
      }
      const tempname2 = get.character(name).tempname.find((i) => filter(i));
      if (tempname2) {
        return tempname2;
      }
    }
    return "";
  }
  textMap(path, ext, name) {
    const translatedPath = path.startsWith(this.defaultPath) ? path.slice(this.defaultPath.length) : path;
    return {
      name: translatedPath + name,
      file: path + name + ext,
      text: lib.translate[`#${translatedPath}${name}`],
      type: "skill"
    };
  }
  textMapWithIndex(path, ext, index) {
    let name = this.name;
    if (this.filteredAudioName) {
      name += "_" + this.filteredAudioName;
    }
    if (typeof index === "number") {
      name += index;
    }
    return this.textMap(path, ext, name);
  }
}
class DieAudio {



  isExist(name) {
    return !get.character(name).isNull;
  }




  getCacheKey() {
    if (!this.useCache) {
      throw new ReferenceError("Cannot get cache key when not using cache.");
    }
    const result = {
      type: this.type,
      name: this.name,
      skin: this.name !== this.player.name ? this.player.skin : void 0
    };
    return JSON.stringify(result);
  }
  constructor(player, info) {_defineProperty(this, "type", "die");_defineProperty(this, "defaultPath", "die/");_defineProperty(this, "defaultInfo", true);_defineProperty(this, "player", void 0);_defineProperty(this, "name", void 0);_defineProperty(this, "info", void 0);_defineProperty(this, "useCache", true);
    this.player = player;
    if (info != void 0) {
      this.useCache = false;
      this.name = player.name;
      this.info = info;
    } else {
      const useDefaultInfo = () => {
        this.name = player.name;
        if (this.isExist(this.name)) {
          this.info = get.character(this.name);
        } else {
          console.error(new ReferenceError(`Cannot find ${this.name} when parsing ${this.type} audio.`));
          this.info = {};
        }
      };
      const rawName = player.name;
      const skinName = player.skin.name;
      if (!skinName || skinName === rawName) {
        useDefaultInfo();
      } else if (!lib.characterSubstitute[rawName]) {
        useDefaultInfo();
      } else {
        const skin = lib.characterSubstitute[rawName].find((i) => i[0] === skinName);
        if (!skin) {
          useDefaultInfo();
        } else {
          this.name = skinName;
          this.info = get.convertedCharacter(["", "", 0, [], skin[1]]);
        }
      }
    }
  }
  getAudioInfo(useDefaultInfo, args) {
    if (useDefaultInfo) {
      return this.defaultInfo;
    }
    const audioInfo = this.info.dieAudios;
    if (audioInfo == void 0) {
      return this.defaultInfo;
    }
    if (Array.isArray(audioInfo) && audioInfo.length === 0) {
      return this.defaultInfo;
    }
    return audioInfo;
  }
  getReferenceAudio(name, info) {
    return new DieAudio(Audio.formatPlayer(name), info != void 0 ? { dieAudios: info } : void 0);
  }
  textMap(path, ext, name) {
    const translatedPath = path.startsWith(this.defaultPath) ? path.slice(this.defaultPath.length) : path;
    return {
      name: translatedPath + name,
      file: path + name + ext,
      text: lib.translate[`#${translatedPath}${name}:die`],
      type: "die"
    };
  }
  textMapWithIndex(path, ext, index) {
    let name = this.name;
    if (typeof index === "number") {
      name += index;
    }
    return this.textMap(path, ext, name);
  }
}
export {
  Audio };