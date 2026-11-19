import { detect } from "detect-browser";

const SUPPORT_LABEL = { true: "Support", false: "Not available" };

const setSupport = (selector, supported) => {
    const card = document.querySelector(`[data-support-card="${selector}"]`);
    const status = card.querySelector("[data-support-status]");
    status.classList.toggle("status--yes", supported);
    status.classList.toggle("status--no", !supported);
    status.classList.remove("status--na");
    status.lastChild.textContent = SUPPORT_LABEL[supported];
};

const hasPlatformAuthenticator = async (hasCredentials) =>
    hasCredentials &&
    (await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().catch(
        () => false
    ));

(async () => {
    const browser = detect();
    document.querySelector("[data-browser-name]").textContent = browser.name;
    document.querySelector("[data-browser-version]").textContent = browser.version;

    const hasCredentials = !!window.PublicKeyCredential;
    setSupport("roaming", hasCredentials);
    setSupport("platform", await hasPlatformAuthenticator(hasCredentials));
})();
