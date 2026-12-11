const dialog = document.querySelector(".screenshot-dialog");
const title = document.querySelector("#screenshot-title");
const image = dialog.querySelector(".screenshot-full");
const viewport = dialog.querySelector(".screenshot-viewport");
const zoom = dialog.querySelector(".screenshot-zoom");
let opener;

for (const link of document.querySelectorAll("[data-screenshot]")) {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || typeof dialog.showModal !== "function") return;
    event.preventDefault();
    opener = link;
    title.textContent = link.dataset.screenshot;
    image.alt = link.querySelector("img").alt;
    image.src = link.href;
    dialog.showModal();
  });
}

zoom.addEventListener("click", () => {
  zoom.setAttribute("aria-pressed", String(viewport.classList.toggle("zoomed")));
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

dialog.addEventListener("close", () => {
  viewport.classList.remove("zoomed");
  zoom.setAttribute("aria-pressed", "false");
  viewport.scrollTo(0, 0);
  opener?.focus();
});
