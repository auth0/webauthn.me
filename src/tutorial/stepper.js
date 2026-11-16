// Steppers on the tutorial page ("register" = steps 1-3, "login" = steps 4-6). In each one only
// the active step's panel is open, the other steps show just their header.
const stepperElement = (stepper) =>
  document.querySelector(`.tutorial-stepper[data-stepper="${stepper}"]`);

const setState = (stepper, step, active) => {
  const element = stepperElement(stepper).querySelector(
    `.tutorial-step[data-step="${step}"]`
  );
  element.dataset.state = active ? "active" : "idle";
  element.querySelector(".tutorial-step__panel").hidden = !active;

  const header = element.querySelector(".tutorial-step__header");
  if (active) {
    header.setAttribute("aria-current", "step");
  } else {
    header.removeAttribute("aria-current");
  }
};

const stepNumbers = (stepper) =>
  [...stepperElement(stepper).querySelectorAll(".tutorial-step")].map((element) =>
    Number(element.dataset.step)
  );

export const showStep = (stepper, activeStep) =>
  stepNumbers(stepper).forEach((step) => setState(stepper, step, step === activeStep));

export const stepperCard = (stepper) =>
  `.tutorial-stepper[data-stepper="${stepper}"] .tutorial-stepper__card`;

// Shows the seconds left in the stepper's countdown, counting down once per second.
// Returns a function that stops it.
export function startCountdown(stepper, seconds) {
  const element = stepperElement(stepper).querySelector("[data-countdown]");
  let remaining = seconds;
  element.textContent = remaining;

  const interval = window.setInterval(() => {
    remaining = Math.max(remaining - 1, 0);
    element.textContent = remaining;
    if (remaining === 0) window.clearInterval(interval);
  }, 1000);

  return () => window.clearInterval(interval);
}
