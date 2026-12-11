// Highlights the table-of-contents link of the section being read.
const ACTIVE_ATTRIBUTE = "aria-current";

// The active section is the last one whose top has passed the reading line.
export const pickActiveId = (sections, readingLine) =>
  sections.reduce(
    (activeId, { id, top }) => (top <= readingLine ? id : activeId),
    sections[0] && sections[0].id
  );

const measure = (element) => ({
  id: element.id,
  top: element.getBoundingClientRect().top,
});

const readingLine = () =>
  parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-height")) *
    parseFloat(getComputedStyle(document.documentElement).fontSize) +
  32;

const markActive = (links, activeId) =>
  links.forEach((link) => {
    const isActive = link.hash === `#${activeId}`;
    if (isActive) {
      link.setAttribute(ACTIVE_ATTRIBUTE, "true");
    } else {
      link.removeAttribute(ACTIVE_ATTRIBUTE);
    }
  });

export function initTableOfContents() {
  const sections = [...document.querySelectorAll("[data-toc-section]")];
  const links = [...document.querySelectorAll("[data-toc-link]")];
  if (!sections.length || !links.length) return;

  let scheduled = false;
  const update = () => {
    scheduled = false;
    markActive(links, pickActiveId(sections.map(measure), readingLine()));
  };
  const schedule = () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(update);
  };

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  update();
}
