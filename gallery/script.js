const viewer = document.querySelector("#viewer");
const frame = viewer.querySelector(".frame");
const shots = [...document.querySelectorAll(".shots a")];
const openViewer = setupDialog(viewer);
const loadPhoto = imageLoader(frame, "photo");
let index = 0;
function show(i) {
  index = (i + shots.length) % shots.length;
  const shot = shots[index];
  const caption = shot.querySelector("img").alt;
  viewer.querySelector("span").textContent =
    index + 1 + " / " + shots.length + " · " + caption;
  viewer.querySelector("a").href = shot.href;
  loadPhoto(shot.href, caption);
}
shots.forEach(
  (shot, i) =>
    (shot.onclick = (e) => {
      if (openViewer(e)) {
        const preview = shot.querySelector("img").cloneNode();
        preview.loading = "eager";
        frame.replaceChildren(preview);
        show(i);
      }
    }),
);
const [prev, next] = viewer.querySelectorAll("button");
prev.onclick = () => show(index - 1);
next.onclick = () => show(index + 1);
viewer.onkeydown = (e) => {
  if (e.key === "ArrowLeft") prev.click();
  if (e.key === "ArrowRight") next.click();
};
