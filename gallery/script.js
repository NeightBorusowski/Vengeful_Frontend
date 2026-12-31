const links = [...document.querySelectorAll(".shots a")],
  viewer = document.querySelector("dialog"),
  image = viewer.querySelector("img");
let current;
function show(index) {
  current = (index + links.length) % links.length;
  image.src = links[current].href;
  image.alt = links[current].firstElementChild.alt;
  viewer.querySelector("span").textContent = current + 1 + " / " + links.length;
}
links.forEach(
  (link, i) =>
    (link.onclick = (e) => {
      if (viewer.showModal) {
        e.preventDefault();
        show(i);
        viewer.showModal();
      }
    }),
);
const [prev, next, closeViewer] = viewer.querySelectorAll("button");
prev.onclick = () => show(current - 1);
next.onclick = () => show(current + 1);
closeViewer.onclick = () => viewer.close();
viewer.onclick = (e) => {
  if (e.target === viewer) viewer.close();
};
viewer.onkeydown = (e) => {
  if (e.key === "ArrowLeft") prev.click();
  if (e.key === "ArrowRight") next.click();
};
