const volume = document.querySelector("#volume");
const bookURL = new URL(location.href);
if (bookURL.searchParams.get("view") === "read") {
  bookURL.searchParams.set("view", "book");
  history.replaceState(history.state, "", bookURL);
}
function bookEdition() {
  const pages = [...volume.children];
  const wide = matchMedia("(min-width: 960px)");
  const controls = document.querySelector(".turns");
  const prev = controls.querySelector("#prev");
  const next = controls.querySelector("#next");
  const status = controls.querySelector("[role=status]");
  const target = pages.findIndex(
    (page) => page.querySelector("h2")?.id === location.hash.slice(1),
  );
  let start = Math.max(0, target);
  if (wide.matches) start -= start % 2;
  let turn = null;
  const count = () => (wide.matches ? 2 : 1);

  function render() {
    const end = Math.min(start + count(), pages.length);
    pages.forEach((page, i) => {
      page.hidden = i < start || i >= end;
      page.tabIndex = 0;
      page.scrollTop = 0;
    });
    prev.setAttribute("aria-disabled", String(start === 0));
    next.setAttribute("aria-disabled", String(end === pages.length));
    status.textContent =
      (end === start + 1 ? end : start + 1 + "–" + end) + " / " + pages.length;
  }

  function move(direction) {
    const target = start + direction * count();
    if (turn || target < 0 || target >= pages.length) return;
    const retainFocus = volume.contains(document.activeElement);
    const forward = direction > 0;
    const outgoing =
      pages[forward ? Math.min(start + count() - 1, pages.length - 1) : start];
    start = target;
    if (!reduced.matches && volume.animate) {
      const leaf = outgoing.cloneNode(true);
      leaf.inert = true;
      leaf.setAttribute("aria-hidden", "true");
      leaf.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
      leaf.classList.add("leaf", forward ? "forward" : "backward");
      volume.append(leaf);
      leaf.scrollTop = outgoing.scrollTop;
      turn = leaf.animate(
        [
          { transform: "rotateY(0deg)" },
          { transform: "rotateY(" + (forward ? -100 : 100) + "deg)" },
        ],
        {
          duration: timing("turn"),
          easing: getComputedStyle(volume).getPropertyValue("--ease").trim(),
        },
      );
      turn.finished.then(() => {
        leaf.remove();
        turn = null;
      });
    }
    render();
    if (retainFocus) pages[start].focus({ preventScroll: true });
  }
  wide.addEventListener("change", () => {
    turn?.finish();
    start -= start % count();
    render();
  });
  prev.onclick = () => move(-1);
  next.onclick = () => move(1);
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.altKey || e.metaKey || menu.open) return;
    if (e.key === "Escape") return location.assign("../");
    if (e.key.toLowerCase() === "l") return location.assign("../");
    if (
      [
        "ArrowLeft",
        "PageUp",
        "a",
        "A",
        "ArrowRight",
        "PageDown",
        "d",
        "D",
      ].includes(e.key)
    ) {
      e.preventDefault();
      if (!e.repeat)
        move(["ArrowLeft", "PageUp", "a", "A"].includes(e.key) ? -1 : 1);
    }
  });
  controls.hidden = false;
  volume.classList.add("ready");
  render();
}
bookEdition();
