import { posts } from "../data/posts.js";

export function initPosts() {
  const grid = document.querySelector("#posts-grid");
  const moreButton = document.querySelector("#posts-more");
  const dialog = document.querySelector("#post-dialog");
  const dialogGallery = document.querySelector("#post-dialog-gallery");
  const dialogCaption = document.querySelector("#post-dialog-caption");
  const dialogDate = document.querySelector("#post-dialog-date");
  if (!grid || !moreButton || !dialog || !dialogGallery || !dialogCaption || !dialogDate) return;
  const channelUrl = "https://t.me/NimolGraphy";
  const batchSize = 6;
  let visibleCount = 0;
  
  function toISO(value) {
    const match = value.match(/^(\d{2})\.(\d{2})\.(\d{4}) (\d{2}):(\d{2}):(\d{2}) UTC\+03:30$/);
    if (!match) return "";
    return `${match[3]}-${match[2]}-${match[1]}T${match[4]}:${match[5]}:${match[6]}+03:30`;
  }
  
  function formatDate(value) {
    return new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "long" }).format(new Date(toISO(value)));
  }
  
  function renderPost(post, index) {
    const article = document.createElement("article");
    article.className = "post-card";
    const cover = document.createElement("button");
    cover.type = "button";
    cover.className = "post-cover";
    cover.dataset.postIndex = String(index);
    cover.setAttribute("aria-label", `نمایش ${post.photos.length} تصویر از پست کانال`);
    const image = document.createElement("img");
    image.src = post.photos[0].asset;
    image.alt = post.photos[0].alt;
    image.width = post.photos[0].width;
    image.height = post.photos[0].height;
    image.loading = "lazy";
    image.decoding = "async";
    cover.append(image);
    if (post.photos.length > 1) {
      const count = document.createElement("span");
      count.className = "post-count";
      count.textContent = `+ ${post.photos.length} قاب`;
      cover.append(count);
    }
    const meta = document.createElement("div");
    meta.className = "post-meta";
    const date = document.createElement("time");
    date.dateTime = toISO(post.date);
    date.textContent = formatDate(post.date);
    const source = document.createElement("span");
    source.textContent = "از کانال تلگرام";
    meta.append(date, source);
    article.append(cover, meta);
    if (post.caption) {
      const caption = document.createElement("p");
      caption.className = "post-caption";
      caption.textContent = post.caption;
      article.append(caption);
    }
    const link = document.createElement("a");
    link.className = "post-channel-link";
    link.href = channelUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "مشاهده کانال";
    article.append(link);
    return article;
  }
  
  function renderNextBatch() {
    const next = posts.slice(visibleCount, visibleCount + batchSize);
    next.forEach((post, offset) => grid.append(renderPost(post, visibleCount + offset)));
    visibleCount += next.length;
    moreButton.hidden = visibleCount >= posts.length;
    moreButton.textContent = visibleCount >= posts.length ? "همه پست‌ها نمایش داده شد" : "نمایش پست‌های بیشتر";
  }
  
  function openPost(index) {
    const post = posts[index];
    if (!post) return;
    dialogGallery.replaceChildren();
    post.photos.forEach((photo) => {
      const figure = document.createElement("figure");
      const image = document.createElement("img");
      image.src = photo.asset;
      image.alt = photo.alt;
      image.width = photo.width;
      image.height = photo.height;
      image.loading = "eager";
      image.decoding = "async";
      figure.append(image);
      dialogGallery.append(figure);
    });
    dialogCaption.textContent = post.caption;
    dialogCaption.hidden = !post.caption;
    dialogDate.textContent = formatDate(post.date);
    if (typeof dialog.showModal === "function") dialog.showModal();
  }
  
  grid.addEventListener("click", (event) => {
    const cover = event.target.closest("[data-post-index]");
    if (cover) openPost(Number(cover.dataset.postIndex));
  });
  moreButton.addEventListener("click", renderNextBatch);
  dialog.querySelector("[data-dialog-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  renderNextBatch();
  
}
