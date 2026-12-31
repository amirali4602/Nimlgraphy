const allowedCategories = new Set(["nature", "people", "places"]);

function isSafeImageSource(value) {
  if (typeof value !== "string" || value.trim() === "") return false;
  if (/^(?!\/\/)(?:\.\/|\/|assets\/)/.test(value)) return true;
  if (!/^https:\/\//i.test(value)) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname !== "" && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function getGalleryDataErrors(items) {
  const errors = [];
  if (!Array.isArray(items)) return ["داده گالری باید آرایه باشد."];

  const ids = new Set();
  items.forEach((item, index) => {
    const label = `آیتم شماره ${index + 1}`;
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      errors.push(`${label}: ساختار آیتم معتبر نیست.`);
      return;
    }

    if (typeof item.id !== "string" || item.id.trim() === "") {
      errors.push(`${label}: شناسه معتبر نیست.`);
    } else if (ids.has(item.id)) {
      errors.push(`${label}: شناسه «${item.id}» تکراری است.`);
    } else {
      ids.add(item.id);
    }

    if (!allowedCategories.has(item.category)) errors.push(`${label}: دسته‌بندی ناشناخته است.`);
    if (Object.hasOwn(item, "year")) errors.push(`${label}: metadata سال بدون منبع مجاز نیست.`);
    for (const field of ["title", "alt"]) {
      if (typeof item[field] !== "string" || item[field].trim() === "") {
        errors.push(`${label}: فیلد «${field}» نباید خالی باشد.`);
      }
    }
    for (const field of ["thumbnail", "full"]) {
      if (!isSafeImageSource(item[field])) {
        errors.push(`${label}: منبع تصویر «${field}» معتبر یا امن نیست.`);
      }
    }
    if (item.featured !== undefined && typeof item.featured !== "boolean") {
      errors.push(`${label}: مقدار featured باید بولی باشد.`);
    }
  });

  return errors;
}
