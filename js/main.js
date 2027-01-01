import { galleryItems, categoryLabels } from "./gallery-data.js";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

function closeMenu({ restoreFocus = false } = {}) {
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "باز کردن منو");
  navigation?.classList.remove("is-open");
  if (restoreFocus) menuButton?.focus();
}

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "باز کردن منو" : "بستن منو");
  navigation?.classList.toggle("is-open", !isOpen);
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => closeMenu());
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton?.getAttribute("aria-expanded") === "true") {
    closeMenu({ restoreFocus: true });
  }
});

const desktopNavigation = window.matchMedia("(min-width: 621px)");
desktopNavigation.addEventListener?.("change", (event) => {
  if (event.matches) closeMenu();
});

const gallery = document.querySelector("#gallery");
const filters = document.querySelectorAll("[data-filter]");
const fallbackImage = "assets/image-unavailable.svg";

function attachThumbnailHandlers(image, item) {
  image.addEventListener("load", () => image.classList.remove("is-loading"), { once: true });
  image.addEventListener("error", () => {
    if (image.dataset.fallbackApplied === "true") return;
    image.dataset.fallbackApplied = "true";
    image.classList.remove("is-loading");
    image.classList.add("is-fallback");
    image.alt = `تصویر در دسترس نیست: ${item.title}`;
    image.src = fallbackImage;
  }, { once: true });
}

function createGalleryCard(item) {
  const article = document.createElement("article");
  article.className = item.featured ? "gallery-card gallery-card-large" : "gallery-card";
  article.dataset.category = item.category;
  article.dataset.imageId = item.id;

  const button = document.createElement("button");
  button.className = "photo-button";
  button.type = "button";
  button.setAttribute("aria-label", `نمایش تصویر بزرگ: ${item.title}`);

  const image = document.createElement("img");
  image.className = "is-loading";
  image.width = 1200;
  image.height = 900;
  image.alt = item.alt;
  image.loading = item.id === galleryItems[0]?.id ? "eager" : "lazy";
  image.decoding = "async";
  image.fetchPriority = item.id === galleryItems[0]?.id ? "high" : "auto";
  attachThumbnailHandlers(image, item);
  image.src = item.thumbnail;

  const openIcon = document.createElement("span");
  openIcon.className = "photo-open";
  openIcon.setAttribute("aria-hidden", "true");
  openIcon.textContent = "↗";

  button.append(image, openIcon);

  const meta = document.createElement("div");
  meta.className = "photo-meta";
  const title = document.createElement("h3");
  title.textContent = item.title;
  const detail = document.createElement("span");
  detail.textContent = `${categoryLabels[item.category]} · تصویر نمونه`;
  meta.append(title, detail);
  article.append(button, meta);
  return article;
}

if (gallery) {
  const fragment = document.createDocumentFragment();
  galleryItems.forEach((item) => fragment.append(createGalleryCard(item)));
  gallery.append(fragment);
}

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const category = filter.dataset.filter;
    filters.forEach((button) => {
      const active = button === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    gallery?.querySelectorAll(".gallery-card").forEach((card) => {
      card.hidden = category !== "all" && card.dataset.category !== category;
    });
  });
});

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox?.querySelector("img");
const lightboxCaption = lightbox?.querySelector("figcaption");
const lightboxClose = lightbox?.querySelector(".lightbox-close");
let lastFocusedPhoto = null;
let activeLightboxItem = null;

lightboxImage?.addEventListener("error", () => {
  if (!activeLightboxItem || lightboxImage.dataset.fallbackApplied === "true") return;
  lightboxImage.dataset.fallbackApplied = "true";
  lightboxImage.classList.add("is-fallback");
  lightboxImage.alt = `تصویر در دسترس نیست: ${activeLightboxItem.title}`;
  lightboxImage.src = fallbackImage;
});

lightboxImage?.addEventListener("load", () => {
  lightboxImage.classList.remove("is-loading");
});

gallery?.addEventListener("click", (event) => {
  const button = event.target.closest(".photo-button");
  if (!button || !lightbox || !lightboxImage) return;

  const card = button.closest(".gallery-card");
  const item = galleryItems.find((entry) => entry.id === card?.dataset.imageId);
  if (!item) return;

  lastFocusedPhoto = button;
  activeLightboxItem = item;
  lightboxImage.dataset.fallbackApplied = "false";
  lightboxImage.classList.remove("is-fallback");
  lightboxImage.classList.add("is-loading");
  lightboxImage.alt = item.alt;
  lightboxImage.src = item.full;
  if (lightboxCaption) lightboxCaption.textContent = item.title;
  lightbox.showModal();
  lightboxClose?.focus();
});

lightboxClose?.addEventListener("click", () => lightbox.close());
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox?.addEventListener("close", () => {
  activeLightboxItem = null;
  lightboxImage?.removeAttribute("src");
  lastFocusedPhoto?.focus();
});

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());


// Keep keyboard focus inside the modal dialog while it is open.
lightbox?.addEventListener("keydown", (event) => {
  if (event.key !== "Tab") return;
  const focusable = [...lightbox.querySelectorAll(
    'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )].filter((element) => !element.hidden && element.getClientRects().length > 0);
  if (focusable.length === 0) {
    event.preventDefault();
    return;
  }
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});
