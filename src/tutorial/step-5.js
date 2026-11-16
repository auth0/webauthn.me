import * as webauthn from "./webauthn.js";
import { TIMEOUT_SECONDS } from "./constants.js";
import error from "./error.js";
import * as step6 from "./step-6.js";
import { scrollTo } from "./utils.js";
import { showStep, startCountdown, stepperCard } from "./stepper.js";

export async function trigger(rawId) {
  showStep("login", 2);
  scrollTo(stepperCard("login"));

  const stopCountdown = startCountdown("login", TIMEOUT_SECONDS);

  try {
    const credentials = await webauthn.login(rawId, TIMEOUT_SECONDS * 1000);
    stopCountdown();
    step6.trigger(credentials);
  } catch (e) {
    stopCountdown();
    error(e);
  }
}
