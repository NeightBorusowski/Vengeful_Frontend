const viewer = document.querySelector("#viewer"),
  picture = viewer.querySelector("img"),
  shots = [...document.querySelectorAll(".shots a")];
let index = 0;
function show(i) {
  index = (i + shots.length) % shots.length;
  const shot = shots[index];
  picture.src = shot.href;
  picture.alt = shot.querySelector("img").alt;
  viewer.querySelector("span").textContent =
    index + 1 + " / " + shots.length + " · " + picture.alt;
}
shots.forEach(
  (shot, i) =>
    (shot.onclick = (e) => {
      if (!viewer.showModal) return;
      e.preventDefault();
      show(i);
      viewer.showModal();
    }),
);
const [prev, next, exit] = viewer.querySelectorAll("button");
prev.onclick = () => show(index - 1);
next.onclick = () => show(index + 1);
function dismiss() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    viewer.close();
    return;
  }
  const fade = viewer.animate([{ opacity: 1 }, { opacity: 0 }], 150);
  fade.onfinish = () => viewer.close();
}
exit.onclick = dismiss;
viewer.oncancel = (event) => {
  event.preventDefault();
  dismiss();
};
viewer.onclick = (e) => {
  if (e.target === viewer) dismiss();
};
viewer.onkeydown = (e) => {
  if (e.key === "ArrowLeft") prev.click();
  if (e.key === "ArrowRight") next.click();
};
