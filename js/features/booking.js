export function initBooking() {
  const type = document.getElementById("t"), send = document.getElementById("send"), error = document.getElementById("er");
  if (!type || !send || !error) return;
  type.addEventListener("change", () => {
    const age = document.getElementById("ageW");
    if (age) age.style.display = type.value === "کودک" ? "" : "none";
  });
  send.addEventListener("click", () => {
    const value = (id) => document.getElementById(id)?.value.trim() ?? "";
    if (!value("n") || !value("ph")) { error.textContent = "لطفاً نام و راه ارتباطی را وارد کنید."; return; }
    error.textContent = "";
    const lines = ["سلام، درخواست رزرو عکاسی:", "نام: " + value("n"), "تماس: " + value("ph"), "نوع عکاسی: " + value("t")];
    if (value("t") === "کودک" && value("age")) lines.push("سن کودک: " + value("age"));
    lines.push("مدت عکاسی: " + value("pk"), "تاریخ تقریبی: " + (value("d") || "-"), "مکان: " + value("lc"));
    if (value("m")) lines.push("توضیحات: " + value("m"));
    window.open("https://t.me/nimolgraphi?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
  });
}
