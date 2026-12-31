import test from "node:test";
import assert from "node:assert/strict";
import { getGalleryDataErrors } from "../js/gallery-validation.js";

const validItem = {
  id: "sample",
  category: "nature",
  title: "نمونه",
  year: "۱۴۰۴",
  alt: "توصیف دقیق تصویر نمونه",
  thumbnail: "https://example.com/thumb.webp",
  full: "assets/images/full.webp",
  featured: false
};

test("داده معتبر گالری بدون خطا پذیرفته می‌شود", () => {
  assert.deepEqual(getGalleryDataErrors([validItem]), []);
});

test("شناسه تکراری و دسته‌بندی ناشناخته گزارش می‌شوند", () => {
  const second = { ...validItem, category: "unknown" };
  assert.ok(getGalleryDataErrors([validItem, second]).some((error) => error.includes("تکراری")));
  assert.ok(getGalleryDataErrors([second]).some((error) => error.includes("دسته‌بندی")));
});

test("متن جایگزین خالی و URL ناامن رد می‌شوند", () => {
  for (const full of ["javascript:alert(1)", "//example.com/image.webp", "../private/image.webp", "https:missing-host"]) {
    const errors = getGalleryDataErrors([{ ...validItem, alt: " ", full }]);
    assert.ok(errors.some((error) => error.includes("alt")));
    assert.ok(errors.some((error) => error.includes("full")));
  }
});

test("ساختار غیرآرایه و آیتم نامعتبر گزارش می‌شوند", () => {
  assert.equal(getGalleryDataErrors(null).length, 1);
  assert.ok(getGalleryDataErrors([null]).length > 0);
});
