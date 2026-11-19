// On small screens the tabs live in a dropdown. The trigger mirrors the active tab, and the menu
// closes after a choice, on Escape or when clicking elsewhere.
const query = (root, selector) => root.querySelector(selector);

const activeTab = (list) => query(list, "a.active");

const syncTrigger = (menu, list) => {
  const tab = activeTab(list);
  if (!tab) return;

  query(menu, "[data-tab-menu-label]").textContent = query(
    tab,
    ".debugger-tabs__label"
  ).textContent;
  query(menu, "[data-tab-menu-icon]").className = query(
    tab,
    ".debugger-tabs__icon"
  ).className;
};

export function initTabMenu() {
  const menu = document.querySelector("[data-tab-menu]");
  if (!menu) return;

  const toggle = query(menu, "[data-tab-menu-toggle]");
  const list = query(menu, ".debugger-tabs");

  const setOpen = (open) => {
    menu.dataset.open = String(open);
    toggle.setAttribute("aria-expanded", String(open));
  };

  toggle.addEventListener("click", () => setOpen(menu.dataset.open !== "true"));

  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target)) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.dataset.open === "true") {
      setOpen(false);
      toggle.focus();
    }
  });

  // The tab script changes the active link's class; mirror that in the trigger and close the menu
  new MutationObserver(() => {
    syncTrigger(menu, list);
    setOpen(false);
  }).observe(list, { attributes: true, attributeFilter: ["class"], subtree: true });

  syncTrigger(menu, list);
}
