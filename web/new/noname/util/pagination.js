function _defineProperty(e, r, t) {return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e;}function _toPropertyKey(t) {var i = _toPrimitive(t, "string");return "symbol" == typeof i ? i : i + "";}function _toPrimitive(t, e) {if ("object" != typeof t && "function" != typeof t || !t) return t;for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");}import dedent from "../../node_modules/.pnpm/dedent@1.7.1/node_modules/dedent/dist/dedent.js";
import "../../noname.js";
import { lib } from "../library/index.js";
class Pagination {



































    /**
    * @param { Partial<PaginationState> } paramsObj
    */
    constructor(paramsObj = {}) {/** @type { HTMLUListElement } 渲染的dom元素 */_defineProperty(this, "element", void 0); /**
        * @type { PaginationState }
        */_defineProperty(this, "state", { data: [], pageNumber: 1, totalPageCount: 1, container: "body", maxShowBtnCount: 3, pCName: "page-li", activeCName: "page-active", dataNumberAttr: "data-number", prevCName: "page-prev", nextCName: "page-next", disbalePrevCName: "no-prev", disbaleNextCName: "no-next", pageNumberCName: "page-number", changePageEvent: "click", /** @type { Required<PaginationState> } */insertAfter: void 0, /** @type { Required<PaginationState> } */activePosition: void 0, /** @type { Required<PaginationState> } */pageNumberForCN: void 0, /** @type { Required<PaginationState> } */pageLimitForCN: void 0, /** @type { Required<PaginationState> } */pageRefuseChanged: void 0, /** @type { Required<PaginationState> } */pageElement: void 0 });if (!Pagination.loaded) {Pagination.loaded = true;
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
            console.error(`未找到类名为${"." + state.pCName}的元素`);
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
        let { state } = this;
        let evaNumberLi = this.selectorEle("." + state.pageNumberCName, true);
        if (!evaNumberLi) {
            console.error(`未找到类名为${"." + state.pageNumberCName}的元素`);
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
                        for (let i = 1; i < state.maxShowBtnCount + 1; i++) {var _state$pageNumberForC, _state$pageNumberForC2;
                            let value = String(i + 1);
                            evaNumberLi[i].innerText = (_state$pageNumberForC = (_state$pageNumberForC2 = state.pageNumberForCN) === null || _state$pageNumberForC2 === void 0 ? void 0 : _state$pageNumberForC2[parseInt(value) - 1]) !== null && _state$pageNumberForC !== void 0 ? _state$pageNumberForC : value;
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
                    for (let i = 1; i < state.maxShowBtnCount + 1; i++) {var _state$pageNumberForC3, _state$pageNumberForC4;
                        let value = String(pageNumber + (i - state.activePosition));
                        evaNumberLi[i].innerText = (_state$pageNumberForC3 = (_state$pageNumberForC4 = state.pageNumberForCN) === null || _state$pageNumberForC4 === void 0 ? void 0 : _state$pageNumberForC4[parseInt(value) - 1]) !== null && _state$pageNumberForC3 !== void 0 ? _state$pageNumberForC3 : value;
                        evaNumberLi[i].setAttribute(state.dataNumberAttr, value);
                    }
                    this.addClass(evaNumberLi[state.activePosition], state.activeCName);
                }
                if (pageNumber >= rEllipseSign) {
                    this.hiddenEllipse(".ellipsis-tail");
                    this.hiddenEllipse(".ellipsis-head", false);
                    if (+(evaNumberLi[len - 2].getAttribute(state.dataNumberAttr) || 0) < state.totalPageCount - 1) {
                        for (let i = 1; i < state.maxShowBtnCount + 1; i++) {var _state$pageNumberForC5, _state$pageNumberForC6;
                            let value = String(state.totalPageCount - (state.maxShowBtnCount - i) - 1);
                            evaNumberLi[i].innerText = (_state$pageNumberForC5 = (_state$pageNumberForC6 = state.pageNumberForCN) === null || _state$pageNumberForC6 === void 0 ? void 0 : _state$pageNumberForC6[parseInt(value) - 1]) !== null && _state$pageNumberForC5 !== void 0 ? _state$pageNumberForC5 : value;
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
            console.error(`未找到上一页按钮的元素`);
            return;
        }
        if (!nextBtn) {
            console.error(`未找到下一页按钮的元素`);
            return;
        }
        state.pageNumber > 1 ? this.hasClass(prevBtn, state.disbalePrevCName) && this.removeClass(prevBtn, state.disbalePrevCName) : !this.hasClass(prevBtn, state.disbalePrevCName) && this.addClass(prevBtn, state.disbalePrevCName);
        state.pageNumber >= state.totalPageCount ? !this.hasClass(nextBtn, state.disbaleNextCName) && this.addClass(nextBtn, state.disbaleNextCName) : this.hasClass(nextBtn, state.disbaleNextCName) && this.removeClass(nextBtn, state.disbaleNextCName);
    }
    /** 渲染Dom */
    renderPageDOM() {var _state$pageLimitForCN, _state$pageLimitForCN2, _state$pageNumberForC7, _state$pageNumberForC8, _state$pageLimitForCN3, _state$pageLimitForCN4;
        let { state } = this;
        let pageContainer = state.container instanceof Element ? state.container : document.querySelector(state.container);
        if (!pageContainer) {
            console.error(`未根据配置找到父元素`);
            return;
        }
        if (this.element instanceof HTMLElement && pageContainer.contains(this.element)) {
            pageContainer.removeChild(this.element);
            this.element = void 0;
        }
        let { totalPageCount, pCName, prevCName, disbalePrevCName, pageNumber, pageNumberCName, activeCName, dataNumberAttr, maxShowBtnCount, nextCName, disbaleNextCName } = state;
        let paginationStr = dedent`
				<ul class="pagination">
					<li class="${pCName} ${prevCName} ${disbalePrevCName}">${(_state$pageLimitForCN = (_state$pageLimitForCN2 = state.pageLimitForCN) === null || _state$pageLimitForCN2 === void 0 ? void 0 : _state$pageLimitForCN2[0]) !== null && _state$pageLimitForCN !== void 0 ? _state$pageLimitForCN : "上一页"}</li>
					<li class="${pCName} ${pageNumberCName} ${activeCName}" ${dataNumberAttr}='1'>${(_state$pageNumberForC7 = (_state$pageNumberForC8 = state.pageNumberForCN) === null || _state$pageNumberForC8 === void 0 ? void 0 : _state$pageNumberForC8[0]) !== null && _state$pageNumberForC7 !== void 0 ? _state$pageNumberForC7 : "1"}</li>
			`;
        if (totalPageCount - 2 > maxShowBtnCount) {var _state$pageNumberForC1, _state$pageNumberForC10;
            paginationStr += `<li class="${pCName} number-ellipsis ellipsis-head" style="display: none;">...</li>`;
            for (let i = 2; i < maxShowBtnCount + 2; i++) {var _state$pageNumberForC9, _state$pageNumberForC0;
                paginationStr += `<li class="${pCName} ${pageNumberCName} ${i === 1 ? activeCName : ""}" ${dataNumberAttr}='${i}'>${(_state$pageNumberForC9 = (_state$pageNumberForC0 = state.pageNumberForCN) === null || _state$pageNumberForC0 === void 0 ? void 0 : _state$pageNumberForC0[i - 1]) !== null && _state$pageNumberForC9 !== void 0 ? _state$pageNumberForC9 : i}</li>`;
            }
            paginationStr += dedent`
				<li class="${pCName} number-ellipsis ellipsis-tail">...</li>
				<li class="${pCName} ${pageNumberCName}" ${dataNumberAttr}='${totalPageCount}'>${(_state$pageNumberForC1 = (_state$pageNumberForC10 = state.pageNumberForCN) === null || _state$pageNumberForC10 === void 0 ? void 0 : _state$pageNumberForC10[totalPageCount - 1]) !== null && _state$pageNumberForC1 !== void 0 ? _state$pageNumberForC1 : totalPageCount}</li>
			`;
        } else {
            for (let i = 2; i <= totalPageCount; i++) {var _state$pageNumberForC11, _state$pageNumberForC12;
                paginationStr += `<li class="${pCName} ${pageNumberCName}" ${dataNumberAttr}='${i}'>${(_state$pageNumberForC11 = (_state$pageNumberForC12 = state.pageNumberForCN) === null || _state$pageNumberForC12 === void 0 ? void 0 : _state$pageNumberForC12[i - 1]) !== null && _state$pageNumberForC11 !== void 0 ? _state$pageNumberForC11 : i}</li>`;
            }
        }
        paginationStr += `<li class="${pCName} ${nextCName}${totalPageCount === 1 ? " " + disbaleNextCName : ""}">${(_state$pageLimitForCN3 = (_state$pageLimitForCN4 = state.pageLimitForCN) === null || _state$pageLimitForCN4 === void 0 ? void 0 : _state$pageLimitForCN4[1]) !== null && _state$pageLimitForCN3 !== void 0 ? _state$pageLimitForCN3 : "下一页"}</li></ul>`;
        if (state.insertAfter) {
            let afterElement = state.insertAfter instanceof Element ? state.insertAfter : document.querySelector(state.insertAfter);
            if (!afterElement || !pageContainer.contains(afterElement)) {
                console.error(`未根据配置找到兄弟元素，元素将添加到父元素结尾`);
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
            Math.ceil(pageNumber) !== pageNumber || pageNumber > state.totalPageCount || pageNumber < 1 || typeof pageNumber !== "number" || pageNumber !== pageNumber);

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
} /** 是否加载了分页类对应的css文件 */_defineProperty(Pagination, "loaded", false);
export {
    Pagination };