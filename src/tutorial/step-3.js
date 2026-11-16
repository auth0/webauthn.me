import { scrollTo } from "./utils.js";
import { showStep, stepperCard } from "./stepper.js";
import * as step4 from "./step-4.js";
import { credentialsGetPublicKeyJWK, isUserPresent } from "./webauthn.js";
import { binToHex } from "../debugger/transformations.js";

let rawId;

const dom = {
  rawId: document.getElementById("tutorial-step-3-data-raw-id"),
  publicKey: document.getElementById("tutorial-step-3-data-public-key"),
  warning: document.querySelector(".tutorial-step-3-up-warning"),
  next: document.querySelector("[data-next-button]"),
};

export function trigger(credentials) {
  rawId = credentials.rawId;

  dom.rawId.textContent = binToHex(rawId);
  dom.publicKey.textContent = JSON.stringify(
    credentialsGetPublicKeyJWK(credentials),
    null,
    2
  ).replace(/\{\n|\n\}|  /g, "");

  if (!isUserPresent(credentials)) {
    dom.warning.classList.remove("hidden");
  }

  showStep("register", 3);
  scrollTo(stepperCard("register"));
}

function next(event) {
  if (!rawId) return;

  step4.trigger(rawId);
  event.currentTarget.disabled = true;
}

export function init() {
  dom.next.addEventListener("click", next);
}
