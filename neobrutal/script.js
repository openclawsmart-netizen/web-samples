const menu = document.querySelector(".menu");
const nav = document.getElementById("nav");
const pause = document.getElementById("pause");
const ticker = document.getElementById("ticker");

function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "收合" : "選單";
}

menu.addEventListener("click", () => toggleMenu(menu.ariaExpanded !== "true"));
nav.addEventListener("click", event => {
  if (event.target.closest("a")) toggleMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.ariaExpanded === "true") {
    toggleMenu(false);
    menu.focus();
  }
});
matchMedia("(max-width: 719px)").addEventListener("change", () => toggleMenu(false));

pause.addEventListener("click", () => {
  const paused = ticker.classList.toggle("paused");
  pause.setAttribute("aria-label", paused ? "播放跑馬燈" : "暫停跑馬燈");
  pause.querySelector("span").textContent = paused ? "播放" : "暫停";
});
