"use strict";

const tabs = Array.from(document.querySelectorAll('[role="tab"]'));

function selectTab(current) {
  for (const tab of tabs) {
    const selected = tab === current;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
  }
  current.focus({ preventScroll: true });
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : -1;
    selectTab(tabs[(index + step + tabs.length) % tabs.length]);
  });
});

const command = document.getElementById("command");
const output = document.getElementById("output");

function reply(value) {
  switch (value) {
    case "help":
      return "help      列出指令\nservices  服務項目\ncontact   聯絡資料\nclear     清除輸出";
    case "services":
      return Array.from(document.querySelectorAll("#services li span"), item => item.textContent).join("\n");
    case "contact":
      return Array.from(document.querySelectorAll("#contact dl div"), row =>
        row.querySelector("dt").textContent + "：" + row.querySelector("dd").textContent
      ).join("\n");
    case "clear":
      return "";
    default:
      return "找不到指令：" + Array.from(value).slice(0, 40).join("");
  }
}

document.getElementById("shell").addEventListener("submit", event => {
  event.preventDefault();
  const result = reply(command.value);
  command.value = "";
  const previous = output.textContent;
  const lines = previous ? previous + "\n" + result : result;
  output.textContent = result ? lines.split("\n").slice(-50).join("\n") : "";
  output.scrollTop = output.scrollHeight;
  command.focus({ preventScroll: true });
  command.scrollIntoView({ block: "nearest" });
});
