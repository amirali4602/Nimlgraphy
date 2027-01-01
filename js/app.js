import { initImages } from "./features/images.js";
import { initNavigation } from "./features/navigation.js";
import { initRouter } from "./features/router.js";
import { initReveal } from "./features/reveal.js";
import { initGallery } from "./features/gallery.js";
import { initBooking } from "./features/booking.js";
import { initPricing } from "./features/pricing.js";
import { initPosts } from "./features/posts.js";

document.documentElement.classList.add("js");
initImages();
const closeMenu = initNavigation();
const reveal = initReveal();
initRouter({ closeMenu, reveal });
initGallery();
initBooking();
initPricing();
initPosts();
