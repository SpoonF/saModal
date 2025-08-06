var home;
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/SaModal.ts":
/*!************************!*\
  !*** ./src/SaModal.ts ***!
  \************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SaModal: () => (/* binding */ SaModal)
/* harmony export */ });
/* harmony import */ var _SaModalBackground__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./SaModalBackground */ "./src/SaModalBackground.ts");
var __assign = (undefined && undefined.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};

var ModalStatus;
(function (ModalStatus) {
    ModalStatus[ModalStatus["CLOSE"] = 0] = "CLOSE";
    ModalStatus[ModalStatus["OPEN"] = 1] = "OPEN";
})(ModalStatus || (ModalStatus = {}));
var SaModal = /** @class */ (function () {
    function SaModal(element, settings) {
        if (settings === void 0) { settings = {}; }
        this.DEFAULT_SETTINGS = {
            speed: 300,
            position: "center",
            autoClose: false,
            background: {
                close: false,
            },
            openElement: null,
            closeElement: null,
            level: 0,
            overflowHidden: false,
        };
        this.events = {
            open: [],
            close: [],
        };
        this.element = this.getElement(element);
        this.settings = __assign(__assign({}, this.DEFAULT_SETTINGS), settings);
        this.status = ModalStatus.CLOSE;
        this.openElement = this.settings.openElement != undefined ? this.getElement(this.settings.openElement) : null;
        this.closeElement = this.settings.closeElement != undefined ? this.getElement(this.settings.openElement) : null;
        this.init();
        this.injectEvents();
    }
    SaModal.prototype.getElement = function (element) {
        if (element instanceof HTMLElement) {
            return element;
        }
        else {
            var el = document.querySelector(element);
            if (el) {
                return el;
            }
            else {
                throw Error("element " + element + " not defined");
            }
        }
    };
    SaModal.prototype.init = function () {
        var _this = this;
        this.element.removeAttribute("close");
        this.element.classList.add("sa-modal");
        this.element.setAttribute("data-modal-position", this.settings.position);
        this.element.setAttribute("level", this.settings.level.toString());
        this.element.style.setProperty(this.settings.position.toString(), "-100%");
        if (this.settings.autoClose) {
            window.addEventListener("resize", function () {
                if (window.innerWidth >= 720 && _this.status === ModalStatus.OPEN) {
                    _this.close();
                }
            });
        }
    };
    SaModal.prototype.injectEvents = function () {
        var _this = this;
        var _a, _b;
        (_a = this.closeElement) === null || _a === void 0 ? void 0 : _a.addEventListener("click", this.close.bind(this));
        (_b = this.openElement) === null || _b === void 0 ? void 0 : _b.addEventListener("click", this.open.bind(this));
        SaModal.background.on("click", this.close, this);
        document.addEventListener("keydown", function (_a) {
            var key = _a.key;
            if (key === "Escape") {
                _this.close();
            }
        });
    };
    SaModal.prototype.setStatus = function (status) {
        switch (status) {
            case ModalStatus.CLOSE:
                this.element.setAttribute("close", "");
                break;
            case ModalStatus.OPEN:
                this.element.removeAttribute("close");
                break;
        }
    };
    SaModal.prototype.backgroundOpen = function () {
        SaModal.background.open();
    };
    SaModal.prototype.backgroundClose = function () {
        SaModal.background.close();
    };
    SaModal.prototype.on = function (eventName, func) {
        this.events[eventName].push(func);
    };
    SaModal.prototype.getEventBuffer = function () {
        return this.events;
    };
    SaModal.prototype.open = function () {
        var _this = this;
        if (this.status === ModalStatus.OPEN) {
            return;
        }
        if (this.settings.overflowHidden) {
            if (this.settings.level === 0) {
                document.body.style.overflow = "hidden";
            }
        }
        SaModal.background.open();
        if (this.settings.position === "center") {
            this.element.animate([
                { display: "block", opacity: ".5" },
                { display: "block", opacity: "1" },
            ], this.settings.speed);
            this.element.style.setProperty("display", "block");
            this.status = ModalStatus.OPEN;
        }
        this.events.open.forEach(function (action) {
            action(_this.element);
        });
    };
    SaModal.prototype.close = function () {
        var _this = this;
        var _a;
        if (this.status === ModalStatus.CLOSE) {
            return;
        }
        if (this.settings.overflowHidden) {
            if (this.settings.level === 0) {
                document.body.style.overflow = "";
            }
        }
        SaModal.background.close();
        if (this.settings.position === "center") {
            this.element.animate([{ opacity: "1" }, { opacity: ".1" }], this.settings.speed).finished.then(function () {
                _this.element.style.removeProperty("display");
                _this.status = ModalStatus.CLOSE;
            });
        }
        (_a = this.events.close) === null || _a === void 0 ? void 0 : _a.forEach(function (element) {
            element(_this.element);
        });
    };
    SaModal.background = new _SaModalBackground__WEBPACK_IMPORTED_MODULE_0__.ModalBackground();
    return SaModal;
}());



/***/ }),

/***/ "./src/SaModalBackground.ts":
/*!**********************************!*\
  !*** ./src/SaModalBackground.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ModalBackground: () => (/* binding */ ModalBackground)
/* harmony export */ });
var ModalBackground = /** @class */ (function () {
    function ModalBackground(speed) {
        if (speed === void 0) { speed = 100; }
        this.initBackgroundElement();
        this.numDependencies = 0;
        this.speed = speed;
    }
    ModalBackground.prototype.initBackgroundElement = function () {
        this.element = document.createElement("div");
        this.element.classList.add("background_main");
        document.body.appendChild(this.element);
    };
    ModalBackground.prototype.on = function (eventName, func, object) {
        this.element.addEventListener(eventName, func.bind(object));
    };
    ModalBackground.prototype.open = function () {
        if (this.numDependencies === 0) {
            this.element.animate([
                { display: "block", opacity: 0 },
                { display: "block", opacity: 0.5 },
            ], { duration: this.speed, iterations: 1 });
            this.element.style.setProperty("display", "block");
            this.element.style.setProperty("opacity", "0.5");
        }
        this.numDependencies++;
    };
    ModalBackground.prototype.close = function () {
        var _this = this;
        if (this.numDependencies == 1) {
            this.element.animate([{ opacity: 0.5 }, { opacity: 0 }], { duration: this.speed, iterations: 1 }).finished.then(function () {
                _this.element.style.removeProperty("display");
            });
        }
        this.numDependencies--;
    };
    ModalBackground.prototype.closeForce = function () {
        this.numDependencies = 1;
        this.close();
    };
    return ModalBackground;
}());



/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!**********************!*\
  !*** ./src/index.ts ***!
  \**********************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _SaModal__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./SaModal */ "./src/SaModal.ts");

var element = document.getElementById("element");
var modal = new _SaModal__WEBPACK_IMPORTED_MODULE_0__.SaModal(element);
var button = document.createElement("button");
button.onclick = function () {
    modal.open();
};
button.textContent = "Открыть";
document.body.append(button);

})();

home = __webpack_exports__;
/******/ })()
;
//# sourceMappingURL=bundle.js.map