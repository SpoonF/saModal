import { SaModal } from "./SaModal";

const element = document.getElementById("element");

const modal = new SaModal(element);

const button = document.createElement("button");
button.onclick = () => {
    modal.open();
};
button.textContent = "Открыть";
document.body.append(button);
