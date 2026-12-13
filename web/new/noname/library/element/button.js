function _defineProperty(e, r, t) {return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e;}function _toPropertyKey(t) {var i = _toPrimitive(t, "string");return "symbol" == typeof i ? i : i + "";}function _toPrimitive(t, e) {if ("object" != typeof t && "function" != typeof t || !t) return t;for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");}import "../../../noname.js";
import { ui } from "../../ui/index.js";
import { lib } from "../index.js";
import { get } from "../../get/index.js";
import { _status } from "../../status/index.js";
class Button extends HTMLDivElement {









  /**
   * @param {{}} item
   * @param {keyof typeof ui.create.buttonPresets | ((item: {}, type: Function, position?: HTMLDivElement | DocumentFragment, noClick?: true, button?: Button) => Button)} type
   * @param {HTMLDivElement|DocumentFragment} [position]
   * @param {true} [noClick]
   * @param { Button } [button]
   */
  // @ts-expect-error ignore
  constructor(item, type, position, noClick, button) {
    if (item instanceof Button) {
      const other = item;
      [item, type, position, noClick, button] = other._args;
    }
    if (typeof type == "function") {
      button = type(item, type, position, noClick, button);
    } else if (ui.create.buttonPresets[type]) {
      button = ui.create.buttonPresets[type](item, type, position, noClick, button);
    }
    if (button) {
      Object.setPrototypeOf(button, (lib.element.Button || Button).prototype);
      if (!noClick) {
        button.addEventListener(lib.config.touchscreen ? "touchend" : "click", ui.click.button);
      } else {
        button.classList.add("noclick");
        const intro = button.querySelector(".intro");
        if (intro) {
          intro.remove();
        }
      }
      if (!button.buttonid) {
        button.buttonid = get.id();
      }
      button._args = [item, type, position, noClick, button];
      return button;
    } else {
      console.error([item, type, position, noClick, button]);
      throw new Error("button不合法");
    }
  }
  exclude() {
    if (_status.event.excludeButton == void 0) {
      _status.event.excludeButton = [];
    }
    _status.event.excludeButton.add(this);
  }
  get updateTransform() {
    return lib.element.Card.prototype.updateTransform;
  }
}
export {
  Button };