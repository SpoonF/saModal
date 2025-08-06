import { ModalBackground } from "./SaModalBackground";

enum ModalStatus {
    CLOSE = 0,
    OPEN = 1,
}

type Settings = {
    speed: number;
    position: "center" | "left" | "right" | "top" | "bottom";
    autoClose: boolean;
    background: {
        close: boolean;
    };
    openElement: HTMLElement | string | undefined;
    closeElement: HTMLElement | string | undefined;
    level: number;
    overflowHidden: boolean;
};

export class SaModal {
    private element: HTMLElement;
    private status: ModalStatus;
    private openElement: HTMLElement | null;
    private closeElement: HTMLElement | null;
    private settings: Settings;

    private static background = new ModalBackground();

    private DEFAULT_SETTINGS: Settings = {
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
    private events: { open: Function[]; close: Function[] } = {
        open: [],
        close: [],
    };

    constructor(element: HTMLElement | string, settings: Settings | {} = {}) {
        this.element = this.getElement(element);

        this.settings = { ...this.DEFAULT_SETTINGS, ...settings };
        this.status = ModalStatus.CLOSE;
        this.openElement = this.settings.openElement != undefined ? this.getElement(this.settings.openElement) : null;
        this.closeElement = this.settings.closeElement != undefined ? this.getElement(this.settings.openElement) : null;

        this.init();
        this.injectEvents();
    }
    private getElement(element: HTMLElement | string): HTMLElement {
        if (element instanceof HTMLElement) {
            return element;
        } else {
            const el = document.querySelector<HTMLElement>(element);

            if (el) {
                return el;
            } else {
                throw Error("element " + element + " not defined");
            }
        }
    }

    private init(): void {
        this.element.removeAttribute("close");
        this.element.classList.add("sa-modal");

        this.element.setAttribute("data-modal-position", this.settings.position);

        this.element.setAttribute("level", this.settings.level.toString());

        this.element.style.setProperty(this.settings.position.toString(), "-100%");

        if (this.settings.autoClose) {
            window.addEventListener("resize", () => {
                if (window.innerWidth >= 720 && this.status === ModalStatus.OPEN) {
                    this.close();
                }
            });
        }
    }

    private injectEvents(): void {
        this.closeElement?.addEventListener("click", this.close.bind(this));

        this.openElement?.addEventListener("click", this.open.bind(this));

        SaModal.background.on("click", this.close, this);

        document.addEventListener("keydown", ({ key }) => {
            if (key === "Escape") {
                this.close();
            }
        });
    }

    public setStatus(status: ModalStatus): void {
        switch (status) {
            case ModalStatus.CLOSE:
                this.element.setAttribute("close", "");
                break;
            case ModalStatus.OPEN:
                this.element.removeAttribute("close");
                break;
        }
    }

    public backgroundOpen(): void {
        SaModal.background.open();
    }
    public backgroundClose(): void {
        SaModal.background.close();
    }
    public on(eventName: "open" | "close", func: Function): void {
        this.events[eventName].push(func);
    }
    public getEventBuffer() {
        return this.events;
    }
    public open() {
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
            this.element.animate(
                [
                    { display: "block", opacity: ".5" },
                    { display: "block", opacity: "1" },
                ],
                this.settings.speed
            );
            this.element.style.setProperty("display", "block");

            this.status = ModalStatus.OPEN;
        }

        this.events.open.forEach((action) => {
            action(this.element);
        });
    }
    public close() {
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
            this.element.animate([{ opacity: "1" }, { opacity: ".1" }], this.settings.speed).finished.then(() => {
                this.element.style.removeProperty("display");

                this.status = ModalStatus.CLOSE;
            });
        }
        this.events.close?.forEach((element) => {
            element(this.element);
        });
    }
}
