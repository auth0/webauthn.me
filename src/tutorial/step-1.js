import * as step2 from "./step-2.js";
import { showStep } from "./stepper.js";

function register(event) {
  event.preventDefault();

  const username = document.querySelector("[data-register-form] input").value;
  document.querySelector("[data-register-button]").disabled = true;

  step2.trigger(username);
}

export function init() {
  showStep("register", 1);
  document
    .querySelector("[data-register-form]")
    .addEventListener("submit", register);
}
