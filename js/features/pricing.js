const packages = [
  { hours:"۱", photos:"۳۰", clip:"۱", price:"۳,۹۰۰,۰۰۰" },
  { hours:"۲", photos:"۷۰", clip:"۳", price:"۵,۰۰۰,۰۰۰" },
  { hours:"۳", photos:"۹۰", clip:"۵", price:"۶,۱۰۰,۰۰۰" },
  { hours:"۴", photos:"۱۵۰", clip:"۷", price:"۶,۳۰۰,۰۰۰" },
  { hours:"۵", photos:"۲۰۰", clip:"۱۰", price:"۷,۵۰۰,۰۰۰" }
];
export function initPricing() {
  const group = document.getElementById("hrs");
  if (!group) return;
  let selected = 2;
  function show(index) {
    selected = index;
    const item = packages[index];
    [...group.children].forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
    document.getElementById("pt").textContent = "عکس و فیلم " + item.hours + " ساعته";
    document.getElementById("pcl").textContent = "تحویل یک کلیپ " + item.clip + " دقیقه‌ای";
    document.getElementById("pn").textContent = "میانگین حدود " + item.photos + " عکس و کلیپ " + item.clip + " دقیقه‌ای";
    document.getElementById("pp").textContent = "از " + item.price + " تومان";
  }
  packages.forEach((item, index) => {
    const button = document.createElement("button");
    button.className = "hch"; button.type = "button"; button.textContent = item.hours + " ساعت";
    button.addEventListener("click", () => show(index)); group.append(button);
  });
  document.getElementById("pb")?.addEventListener("click", () => {
    const duration = document.getElementById("pk");
    if (duration) duration.value = packages[selected].hours + " ساعت";
  });
  show(selected);
}
