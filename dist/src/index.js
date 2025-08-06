import { SaModal } from "./SaModal";
var element = document.getElementById("element");
var modal = new SaModal(element);
var button = document.createElement("button");
button.onclick = function () {
    modal.open();
};
button.textContent = "Открыть";
document.body.append(button);
