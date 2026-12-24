const toggle = document.querySelector(".toggle");
const nav = document.querySelector("#nav");

toggle.addEventListener("click", () => {
  toggle.setAttribute("aria-expanded", toggle.getAttribute("aria-expanded") !== "true");
});

nav.addEventListener("click", event => {
  if (event.target.closest("a")) toggle.setAttribute("aria-expanded", "false");
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    toggle.setAttribute("aria-expanded", "false");
    toggle.focus();
  }
});

document.querySelector("#line").addEventListener("click", () => {
  document.querySelector("#message").textContent = "此為範例，不會送出預約。";
});
