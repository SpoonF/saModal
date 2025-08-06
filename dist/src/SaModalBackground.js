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
export { ModalBackground };
