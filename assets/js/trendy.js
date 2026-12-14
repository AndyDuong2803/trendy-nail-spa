const menu = document.querySelector(".menu-trigger");
const syncMenu = () => menu.setAttribute("aria-expanded", String(menu.classList.contains("active")));

new MutationObserver(syncMenu).observe(menu, { attributes: true, attributeFilter: ["class"] });
menu.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    menu.click();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("active")) {
    menu.click();
    menu.focus();
  }
});
