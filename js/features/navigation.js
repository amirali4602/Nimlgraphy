export function initNavigation() {
  const menu = document.getElementById("mm"), button = document.getElementById("bgb");
  if (!menu || !button) return () => {};
  function setMenuOpen(open) {
    menu.classList.toggle("on", open);
    menu.setAttribute("aria-hidden", String(!open));
    menu.inert = !open;
    button.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }
  button.addEventListener("click", () => setMenuOpen(!menu.classList.contains("on")));
  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenuOpen(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("on")) { setMenuOpen(false); button.focus(); }
  });
  return () => setMenuOpen(false);
}
