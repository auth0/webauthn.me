export function scrollTo(selector) {
  const pos =
    document.querySelector(selector).getBoundingClientRect().top +
    window.scrollY -
    130;

  window.scrollTo({
    top: pos,
    behavior: "smooth"
  });
}
