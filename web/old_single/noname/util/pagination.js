import dedent from "../../node_modules/.pnpm/dedent@1.7.1/node_modules/dedent/dist/dedent.js";
import "../../noname.js";
import { lib } from "../library/index.js";
class Pagination {
  /** 是否加载了分页类对应的css文件 */
  static loaded = false;
  /** @type { HTMLUListElement } 渲染的dom元素 */
  element;
  /**
   * @type { PaginationState }
   */
  state = {
    data: [],
    pageNumber: 1,
    totalPageCount: 1,
    container: "body",
    maxShowBtnCount: 3,
    pCName: "page-li",
    activeCName: "page-active",
    dataNumberAttr: "data-number",
    prevCName: "page-prev",
    nextCName: "page-next",
    disbalePrevCName: "no-prev",
    disbaleNextCName: "no-next",
    pageNumberCName: "page-number",
    changePageEvent: "click",
    /** @type { Required<PaginationState> } */
    insertAfter: void 0,
    /** @type { Required<PaginationState> } */
    activePosition: void 0,
    /** @type { Required<PaginationState> } */
    pageNumberForCN: void 0,
    /** @type { Required<PaginationState> } */
    pageLimitForCN: void 0,
    /** @type { Required<PaginationState> } */
    pageRefuseChanged: void 0,
    /** @type { Required<PaginationState> } */
    pageElement: void 0
  };
  /**
   * @param { Partial<PaginationState> } paramsObj
   */
  constructor(paramsObj = {}) {
    if (!Pagination.loaded) {
      Pagination.loaded = true;
      lib.init.css(lib.assetURL + "layout/default/pagination.css");
    }
    let { state } = this;
    for (const [key, value] of Object.entries(paramsObj)) {
      state[key] = value;
    }
    if (state.totalPageCount > state.maxShowBtnCount + 2) {
      state.activePosition = Math.ceil(state.maxShowBtnCount / 2);
    }
  }
  /** 切换页码并设置按钮点击事件 */
  switchPage() {
    let { state } = this;
    let pCNameList = this.selectorEle("." + state.pCName, true);
    let pageNumber;
    if (!pCNameList) {
      console.error(`\u672A\u627E\u5230\u7C7B\u540D\u4E3A${"." + state.pCName}\u7684\u5143\u7D20`);
      return;
    }
    pCNameList.forEach((item) => {
      item.addEventListener(state.changePageEvent, (e) => {
        const currentPageEle = e.target;
        if (this.hasClass(currentPageEle, state.activeCName)) {
          return;
        }
        let dataNumberAttr = currentPageEle.getAttribute(state.dataNumberAttr);
        if (dataNumberAttr) {
          pageNumber = +dataNumberAttr;
        } else if (this.hasClass(currentPageEle, state.prevCName)) {
          state.pageNumber > 1 && (pageNumber = state.pageNumber - 1);
        } else if (this.hasClass(currentPageEle, state.nextCName)) {
          state.pageNumber < state.totalPageCount && (pageNumber = state.pageNumber + 1);
        }
        if (pageNumber) {
          this.gotoPage(pageNumber);
        }
      });
    });
  }
  /**
   * 跳转页数
   * @param { number } pageNumber
   */
  gotoPage(pageNumber) {
    var _a, _b, _c, _d, _e, _f;
    let { state } = this;
    let evaNumberLi = this.selectorEle("." + state.pageNumberCName, true);
    if (!evaNumberLi) {
      console.error(`\u672A\u627E\u5230\u7C7B\u540D\u4E3A${"." + state.pageNumberCName}\u7684\u5143\u7D20`);
      return;
    }
    let len = evaNumberLi.length;
    if (len === 0 || this.isIllegal(pageNumber)) {
      return;
    }
    if (state.pageNumber !== pageNumber) {
      const active = this.selectorEle(`.${state.pCName}.${state.activeCName}`);
      if (active) {
        this.removeClass(active, state.activeCName);
      }
      if (state.activePosition) {
        let rEllipseSign = state.totalPageCount - (state.maxShowBtnCount - state.activePosition) - 1;
        if (pageNumber <= state.maxShowBtnCount && pageNumber < rEllipseSign) {
          if (+(evaNumberLi[1].getAttribute(state.dataNumberAttr) || 0) > 2) {
            for (let i = 1; i < state.maxShowBtnCount + 1; i++) {
              let value = String(i + 1);
              evaNumberLi[i].innerText = (_b = (_a = state.pageNumberForCN) == null ? void 0 : _a[parseInt(value) - 1]) != null ? _b : value;
              evaNumberLi[i].setAttribute(state.dataNumberAttr, value);
            }
          }
          this.hiddenEllipse(".ellipsis-head");
          this.hiddenEllipse(".ellipsis-tail", false);
          this.addClass(evaNumberLi[pageNumber - 1], state.activeCName);
        }
        if (pageNumber > state.maxShowBtnCount && pageNumber < rEllipseSign) {
          this.hiddenEllipse(".ellipsis-head", pageNumber === 2 && state.maxShowBtnCount === 1);
          this.hiddenEllipse(".ellipsis-tail", false);
          for (let i = 1; i < state.maxShowBtnCount + 1; i++) {
            let value = String(pageNumber + (i - state.activePosition));
            evaNumberLi[i].innerText = (_d = (_c = state.pageNumberForCN) == null ? void 0 : _c[parseInt(value) - 1]) != null ? _d : value;
            evaNumberLi[i].setAttribute(state.dataNumberAttr, value);
          }
          this.addClass(evaNumberLi[state.activePosition], state.activeCName);
        }
        if (pageNumber >= rEllipseSign) {
          this.hiddenEllipse(".ellipsis-tail");
          this.hiddenEllipse(".ellipsis-head", false);
          if (+(evaNumberLi[len - 2].getAttribute(state.dataNumberAttr) || 0) < state.totalPageCount - 1) {
            for (let i = 1; i < state.maxShowBtnCount + 1; i++) {
              let value = String(state.totalPageCount - (state.maxShowBtnCount - i) - 1);
              evaNumberLi[i].innerText = (_f = (_e = state.pageNumberForCN) == null ? void 0 : _e[parseInt(value) - 1]) != null ? _f : value;
              evaNumberLi[i].setAttribute(state.dataNumberAttr, value);
            }
          }
          const active2 = Array.from(evaNumberLi).find((item) => item.getAttribute(state.dataNumberAttr) === String(pageNumber));
          if (active2) {
            this.addClass(active2, state.activeCName);
          }
        }
      } else {
        this.addClass(evaNumberLi[pageNumber - 1], state.activeCName);
      }
      state.pageNumber = pageNumber;
    }
    state.onPageChange && state.onPageChange(state);
    this.switchPrevNextAble();
  }
  /** 设置上一页下一页按钮合法性 */
  switchPrevNextAble() {
    let { state } = this;
    let prevBtn = this.selectorEle("." + state.prevCName);
    let nextBtn = this.selectorEle("." + state.nextCName);
    if (!prevBtn) {
      console.error(`\u672A\u627E\u5230\u4E0A\u4E00\u9875\u6309\u94AE\u7684\u5143\u7D20`);
      return;
    }
    if (!nextBtn) {
      console.error(`\u672A\u627E\u5230\u4E0B\u4E00\u9875\u6309\u94AE\u7684\u5143\u7D20`);
      return;
    }
    state.pageNumber > 1 ? this.hasClass(prevBtn, state.disbalePrevCName) && this.removeClass(prevBtn, state.disbalePrevCName) : !this.hasClass(prevBtn, state.disbalePrevCName) && this.addClass(prevBtn, state.disbalePrevCName);
    state.pageNumber >= state.totalPageCount ? !this.hasClass(nextBtn, state.disbaleNextCName) && this.addClass(nextBtn, state.disbaleNextCName) : this.hasClass(nextBtn, state.disbaleNextCName) && this.removeClass(nextBtn, state.disbaleNextCName);
  }
  /** 渲染Dom */
  renderPageDOM() {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
    let { state } = this;
    let pageContainer = state.container instanceof Element ? state.container : document.querySelector(state.container);
    if (!pageContainer) {
      console.error(`\u672A\u6839\u636E\u914D\u7F6E\u627E\u5230\u7236\u5143\u7D20`);
      return;
    }
    if (this.element instanceof HTMLElement && pageContainer.contains(this.element)) {
      pageContainer.removeChild(this.element);
      this.element = void 0;
    }
    let { totalPageCount, pCName, prevCName, disbalePrevCName, pageNumber, pageNumberCName, activeCName, dataNumberAttr, maxShowBtnCount, nextCName, disbaleNextCName } = state;
    let paginationStr = dedent`
				<ul class="pagination">
					<li class="${pCName} ${prevCName} ${disbalePrevCName}">${(_b = (_a = state.pageLimitForCN) == null ? void 0 : _a[0]) != null ? _b : "\u4E0A\u4E00\u9875"}</li>
					<li class="${pCName} ${pageNumberCName} ${activeCName}" ${dataNumberAttr}='1'>${(_d = (_c = state.pageNumberForCN) == null ? void 0 : _c[0]) != null ? _d : "1"}</li>
			`;
    if (totalPageCount - 2 > maxShowBtnCount) {
      paginationStr += `<li class="${pCName} number-ellipsis ellipsis-head" style="display: none;">...</li>`;
      for (let i = 2; i < maxShowBtnCount + 2; i++) {
        paginationStr += `<li class="${pCName} ${pageNumberCName} ${i === 1 ? activeCName : ""}" ${dataNumberAttr}='${i}'>${(_f = (_e = state.pageNumberForCN) == null ? void 0 : _e[i - 1]) != null ? _f : i}</li>`;
      }
      paginationStr += dedent`
				<li class="${pCName} number-ellipsis ellipsis-tail">...</li>
				<li class="${pCName} ${pageNumberCName}" ${dataNumberAttr}='${totalPageCount}'>${(_h = (_g = state.pageNumberForCN) == null ? void 0 : _g[totalPageCount - 1]) != null ? _h : totalPageCount}</li>
			`;
    } else {
      for (let i = 2; i <= totalPageCount; i++) {
        paginationStr += `<li class="${pCName} ${pageNumberCName}" ${dataNumberAttr}='${i}'>${(_j = (_i = state.pageNumberForCN) == null ? void 0 : _i[i - 1]) != null ? _j : i}</li>`;
      }
    }
    paginationStr += `<li class="${pCName} ${nextCName}${totalPageCount === 1 ? " " + disbaleNextCName : ""}">${(_l = (_k = state.pageLimitForCN) == null ? void 0 : _k[1]) != null ? _l : "\u4E0B\u4E00\u9875"}</li></ul>`;
    if (state.insertAfter) {
      let afterElement = state.insertAfter instanceof Element ? state.insertAfter : document.querySelector(state.insertAfter);
      if (!afterElement || !pageContainer.contains(afterElement)) {
        console.error(`\u672A\u6839\u636E\u914D\u7F6E\u627E\u5230\u5144\u5F1F\u5143\u7D20\uFF0C\u5143\u7D20\u5C06\u6DFB\u52A0\u5230\u7236\u5143\u7D20\u7ED3\u5C3E`);
        pageContainer.insertAdjacentHTML("beforeend", paginationStr);
        this.element = pageContainer.lastElementChild;
      } else {
        afterElement.insertAdjacentHTML("afterend", paginationStr);
        this.element = afterElement.nextElementSibling;
        this.element.style.position = "static";
      }
    } else {
      pageContainer.insertAdjacentHTML("beforeend", paginationStr);
      this.element = pageContainer.lastElementChild;
    }
    let ele = this.element;
    while (ele !== null) {
      if (ele.classList.contains("dialog")) {
        Array.from(this.element.children).forEach((item) => {
          if (item.classList.contains("number-ellipsis") || item.classList.contains("ellipsis-tail")) {
            return;
          }
          item.classList.add("shadowed");
        });
        break;
      }
      if (ele === document.body) {
        break;
      }
      ele = ele.parentNode;
    }
    this.switchPage();
    this.gotoPage(pageNumber);
  }
  /**
   * 判断按钮合法性
   * @param { number } pageNumber
   */
  isIllegal(pageNumber) {
    let { state } = this;
    if (state.pageRefuseChanged) {
      return true;
    }
    return (
      /*state.pageNumber === pageNumber || */
      Math.ceil(pageNumber) !== pageNumber || pageNumber > state.totalPageCount || pageNumber < 1 || typeof pageNumber !== "number" || pageNumber !== pageNumber
    );
  }
  /**
   * 隐藏/显示省略符号占位
   * @param { string } selector
   **/
  hiddenEllipse(selector, shouldHidden = true) {
    const element = this.selectorEle(selector);
    if (element) {
      element.style.display = shouldHidden ? "none" : "";
    }
  }
  /**
   * @overload
   * @param { string } selector
   * @returns { ReturnType<typeof document['querySelector']> }
   */
  /**
   * @overload
   * @param { string } selector
   * @param { boolean } [all]
   * @returns { ReturnType<typeof document['querySelectorAll']> }
   */
  selectorEle(selector, all = false) {
    const dom = this.element || document;
    return all ? dom.querySelectorAll(selector) : dom.querySelector(selector);
  }
  /**
   * @param { Element } eleObj
   * @param { string } className
   */
  hasClass(eleObj, className) {
    return eleObj.classList.contains(className);
  }
  /**
   * @param { Element } eleObj
   * @param { string } className
   */
  addClass(eleObj, className) {
    eleObj.classList.add(className);
  }
  /**
   * @param { Element } eleObj
   * @param { string } className
   */
  removeClass(eleObj, className) {
    if (this.hasClass(eleObj, className)) {
      eleObj.classList.remove(className);
    }
  }
  /**
   * 自行添加的修改总页数的方法
   *
   * @param { number } totalPageCount
   */
  setTotalPageCount(totalPageCount) {
    let { state } = this;
    state.pageNumber = 1;
    state.totalPageCount = totalPageCount;
    if (state.totalPageCount > state.maxShowBtnCount + 2) {
      state.activePosition = Math.ceil(state.maxShowBtnCount / 2);
    }
    this.renderPageDOM();
  }
}
export {
  Pagination
};
