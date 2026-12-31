function setupReader(sheets) {
  const reading = new URLSearchParams(location.search).get("view");
  if (
    reading === "text" ||
    (!reading &&
      matchMedia("(max-width: 900px), (prefers-reduced-motion: reduce)")
        .matches)
  ) {
    document.head.querySelectorAll("style").forEach((style) => style.remove());
    document.head.insertAdjacentHTML(
      "beforeend",
      '<link rel="stylesheet" href="../../style.css"><link rel="stylesheet" href="../reader.css">',
    );
    document.body.innerHTML =
      '<header><a href="../index.html">← Library</a><a href="?view=book">Animated book</a></header><main class="wrap"></main>';
    const main = document.querySelector("main");
    for (const sheet of sheets)
      main.insertAdjacentHTML("beforeend", sheet.front + sheet.back);
    main.querySelectorAll(".folio,.orn").forEach((el) => el.remove());
    return true;
  }
  document.body.insertAdjacentHTML(
    "beforeend",
    '<div style="position:fixed;top:12px;left:12px;background:#0b0d0f;z-index:9999;padding:12px;font:16px system-ui"><a style="color:#dfbb80" href="../index.html">← Library</a> &nbsp; <a style="color:white" href="?view=text">Text view</a></div>',
  );
  return false;
}
