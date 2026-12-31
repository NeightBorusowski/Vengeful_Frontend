function readingEdition(sheets) {
  const race = location.pathname.split("/").pop().split("_")[0];
  const volumes = [
    "Nord",
    "Dunmer",
    "Imperial",
    "Breton",
    "Redguard",
    "Altmer",
    "Bosmer",
    "Orsimer",
    "Khajiit",
    "Argonian",
  ];
  const current = volumes.findIndex((r) => r.toLowerCase() === race);
  const next = volumes[(current + 1) % volumes.length];
  if (location.search === "?view=book") {
    document.body.insertAdjacentHTML(
      "beforeend",
      '<a style="position:fixed;z-index:9999;background:#12110e;color:#eedaba;top:10px;left:10px;font:17px Georgia;padding:14px" href="?view=read">← Reading edition</a>',
    );
    return false;
  }
  document.head.querySelectorAll("style").forEach((el) => el.remove());
  document.head.insertAdjacentHTML(
    "beforeend",
    '<link rel="stylesheet" href="../../style.css"><link rel="stylesheet" href="../reader.css">',
  );
  document.body.className = "reading";
  document.body.innerHTML = `<header><a href="../index.html">← Lore Library</a><a href="?view=book">Animated book ↗</a><progress max="1" value="0" aria-label="Reading progress"></progress></header><main class="wrap"><aside><h2>Contents</h2></aside><article id="volume"></article></main><footer><a href="../index.html">All volumes</a> &nbsp; / &nbsp; <a href="${next.toLowerCase()}_race_book.html">Next · ${next} →</a></footer>`;
  const article = document.querySelector("article");
  const surface = document.createElement("div");
  surface.className = "paper";
  const main = article.closest("main");
  main.before(surface);
  surface.append(main);
  for (const sheet of sheets)
    article.insertAdjacentHTML("beforeend", sheet.front + sheet.back);
  article.querySelectorAll(".folio").forEach((el) => el.remove());
  article.querySelectorAll("h2").forEach((heading, i) => {
    const link = document.createElement("a");
    heading.id = "part-" + i;
    link.href = "#" + heading.id;
    link.textContent = i ? heading.textContent : "At a glance";
    document.querySelector("aside").append(link);
  });
  function progress() {
    document.querySelector("progress").value =
      scrollY /
      Math.max(1, document.documentElement.scrollHeight - innerHeight);
  }
  window.addEventListener("scroll", progress, { passive: true });
  window.addEventListener("load", progress);
  return true;
}
