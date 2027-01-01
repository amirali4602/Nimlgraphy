import { portfolioImages } from "../data/portfolio-images.js";
export function initImages(root = document) {
  root.querySelectorAll("img[data-k]").forEach((image) => {
    const asset = portfolioImages[image.dataset.k];
    if (!asset) return;
    image.src = asset;
    image.decoding = "async";
    image.loading = image.dataset.k === "logo" || image.closest(".hero") ? "eager" : "lazy";
    if (image.closest(".hero")) image.fetchPriority = "high";
  });
}
