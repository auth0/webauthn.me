import { scrollTo } from "./utils.js";
import { showStep, stepperCard } from "./stepper.js";

export function trigger() {
  showStep("login", 3);
  scrollTo(stepperCard("login"));
}
