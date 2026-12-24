const menu = document.querySelector(".menu");
const nav = document.getElementById("nav");

menu.addEventListener("click", () => {
  menu.setAttribute("aria-expanded", menu.getAttribute("aria-expanded") !== "true");
});

nav.addEventListener("click", event => {
  if (event.target.closest("a")) menu.setAttribute("aria-expanded", "false");
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    menu.setAttribute("aria-expanded", "false");
    menu.focus();
  }
});
