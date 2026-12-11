import * as step1 from "./step-1.js";
import * as step3 from "./step-3.js";
import * as step4 from "./step-4.js";
import { scrollTo } from "./utils.js";

if (
  !navigator.credentials ||
  !navigator.credentials.get ||
  !navigator.credentials.create
) {
  document
    .querySelectorAll("[data-tutorial]")
    .forEach((element) => element.classList.add("hidden"));
  document.querySelector("#tutorial-error-message").classList.remove("hidden");
}

step1.init();
step3.init();
step4.init();

document
  .querySelector("[data-learn-more]")
  .addEventListener("mousedown", () => {
    scrollTo(".tutorial-stepper__card");

    // Without this timeout it does not focus in chrome,
    // The 1000ms is an approximation of the time it takes to scroll to step 1, less results in jank
    window.setTimeout(() => {
      document.querySelector("[data-register-form] input").focus();
    }, 1000);
  });
