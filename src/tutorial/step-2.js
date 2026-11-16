import * as step3 from "./step-3.js";
import { TIMEOUT_SECONDS } from "./constants.js";
import error from "./error.js";
import * as webauthn from "./webauthn.js";
import { scrollTo } from "./utils.js";
import { showStep, startCountdown, stepperCard } from "./stepper.js";

export async function trigger(username) {
  showStep("register", 2);
  scrollTo(stepperCard("register"));

  const stopCountdown = startCountdown("register", TIMEOUT_SECONDS);

  try {
    const credentials = await webauthn.register(username, TIMEOUT_SECONDS * 1000);
    stopCountdown();
    step3.trigger(credentials);
  } catch (e) {
    stopCountdown();
    error(e);
  }
}
