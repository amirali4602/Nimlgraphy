const sectionNames = ["home", "gallery", "posts", "about", "services", "booking"];
export function initRouter({ closeMenu, reveal }) {
  const header = document.getElementById("hd"), menu = document.getElementById("mm"), button = document.getElementById("bgb");
  function updateHeader() {
    header?.classList.toggle("solid", window.scrollY > 30 || (location.hash !== "" && location.hash !== "#home"));
  }
  function route() {
    const wasOpen = Boolean(menu?.classList.contains("on"));
    let section = (location.hash || "#home").slice(1);
    if (!sectionNames.includes(section)) section = "home";
    sectionNames.forEach((name) => document.getElementById(name)?.classList.toggle("on", name === section));
    document.querySelectorAll("nav.d a, #mm a").forEach((link) => link.classList.toggle("on", link.getAttribute("href") === `#${section}`));
    closeMenu?.();
    if (wasOpen) button?.focus();
    window.scrollTo(0, 0);
    updateHeader();
    reveal?.();
  }
  window.addEventListener("scroll", updateHeader, { passive: true });
  window.addEventListener("hashchange", route);
  route();
}
