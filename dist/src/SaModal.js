var __assign = (this && this.__assign) || function () {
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
import { ModalBackground } from "./SaModalBackground";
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
    SaModal.background = new ModalBackground();
    return SaModal;
}());
export { SaModal };
