export class ModalBackground {
    private element: HTMLElement;
    private numDependencies: number;
    private speed: number;

    constructor(speed = 100) {
        this.initBackgroundElement();
        this.numDependencies = 0;

        this.speed = speed;
    }
    private initBackgroundElement() {
        this.element = document.createElement("div");
        this.element.classList.add("background_main");

        document.body.appendChild(this.element);
    }
    public on(eventName: string, func: Function, object: object) {
        this.element.addEventListener(eventName, func.bind(object));
    }
    public open() {
        if (this.numDependencies === 0) {
            this.element.animate(
                [
                    { display: "block", opacity: 0 },
                    { display: "block", opacity: 0.5 },
                ],
                { duration: this.speed, iterations: 1 }
            );
            this.element.style.setProperty("display", "block");
            this.element.style.setProperty("opacity", "0.5");
        }
        this.numDependencies++;
    }
    public close() {
        if (this.numDependencies == 1) {
            this.element.animate([{ opacity: 0.5 }, { opacity: 0 }], { duration: this.speed, iterations: 1 }).finished.then(() => {
                this.element.style.removeProperty("display");
            });
        }
        this.numDependencies--;
    }
    public closeForce() {
        this.numDependencies = 1;
        this.close();
    }
}
