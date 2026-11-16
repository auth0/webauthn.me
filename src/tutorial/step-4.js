import { scrollTo } from "./utils.js";
import { showStep, stepperCard } from "./stepper.js";
import { binToHex } from "../debugger/transformations.js";
import * as step5 from "./step-5.js";

let rawId;

const dom = {
  id: document.querySelector("[data-raw-id]"),
  button: document.querySelector("[data-login-button]"),
};

// Called once the credential exists: shows its rawId and enables the login.
export function trigger(rawId_) {
  rawId = rawId_;

  dom.id.textContent = binToHex(rawId);
  dom.button.disabled = false;

  showStep("login", 1);
  scrollTo(stepperCard("login"));
}

function login(event) {
  event.currentTarget.disabled = true;
  step5.trigger(rawId);
}

export function init() {
  dom.button.addEventListener("click", login);
}
