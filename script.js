const page = document.body.dataset.page;
const base = page ? "../" : "";
const pages = [
  ["", "Home"],
  ["gameplay", "Gameplay"],
  ["world", "The World"],
  ["races", "Lore Library"],
  ["roadmap", "Roadmap"],
  ["gallery", "Gallery"],
  ["resources", "Player Resources"],
  ["community", "Community"],
  ["get-started", "Getting Started"],
];
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const header = document.querySelector("header");
const menuLink = ([slug, title]) =>
  `<a href="${base}${slug ? slug + "/" : ""}index.html" ${page === slug ? 'aria-current="page"' : ""}>${title}</a>`;
const brand = `<a class="brand" href="${base}index.html"><img src="${base}assets/optimized/vengeful-logo-mark-108-e4f258badde7.webp" alt="Vengeful Realms home"></a>`;
header.innerHTML =
  brand +
  `<button id="menu" aria-controls="nav" aria-expanded="false">Menu</button><nav id="nav" aria-label="Main">${pages.slice(0, -1).map(menuLink).join("")}</nav><a class="seal" href="${base}get-started/index.html" ${page === "get-started" ? 'aria-current="page"' : ""}>Get Started</a>`;
document.body.insertAdjacentHTML(
  "beforeend",
  `<footer><div class="wrap"><div class="columns"><div>${brand}<strong>Vengeful Realms</strong></div><div><strong>The chronicle</strong>${pages.slice(1, 5).map(menuLink).join("")}</div><div><strong>Player guide</strong>${menuLink(pages[8])}${menuLink(pages[6])}<a href="https://mrvexer.github.io/PlayerRules/">Player rules</a><a href="https://api.vengefulrealms.com/api/launcher/download?source=website">Windows launcher</a></div><div><strong>Community</strong>${menuLink(pages[7])}${menuLink(pages[5])}<a href="https://discord.gg/d9Ntg77WRs">Discord</a><a href="https://www.patreon.com/cw/VengefulRealmsRP/membership">Patreon</a></div></div><a href="${base}community/index.html#partners">Official partner · ExitLag · Code VENGEFUL</a><p>Vengeful Realms is a community roleplay project and is not affiliated with Bethesda Softworks or ZeniMax Media. © 2026 Vengeful Realms. All rights reserved.</p></div></footer>`,
);
const menu = document.querySelector("#menu");
function setMenu(open) {
  header.classList.toggle("expanded", open);
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "Close" : "Menu";
}
menu.onclick = () => setMenu(!header.classList.contains("expanded"));
document.addEventListener("click", (e) => {
  if (e.target !== menu) setMenu(false);
});
document.addEventListener("focusin", (e) => {
  if (!header.contains(e.target)) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && header.classList.contains("expanded")) {
    setMenu(false);
    menu.focus();
  }
});
const trailer = document.querySelector("#trailer");
if (trailer) {
  const video = trailer.querySelector("video");
  document.querySelector(".trailer").onclick = (e) => {
    if (!trailer.showModal) return;
    e.preventDefault();
    trailer.showModal();
    video.play().catch(() => {
      /* Playback controls remain available. */
    });
  };
  trailer.onclick = (e) => {
    if (e.target === trailer || e.target.closest("[data-close]"))
      trailer.close();
  };
  trailer.onclose = () => video.pause();
}
if (!page) {
  const redirects = new Map([
    ["features", "gameplay"],
    ["launcher", "get-started"],
    ["gallery", "gallery"],
    ["races", "races"],
    ["roadmap", "roadmap"],
    ["partners", "community"],
  ]);
  function route() {
    const key = location.hash.slice(1);
    if (redirects.has(key))
      location.replace(
        redirects.get(key) +
          "/index.html" +
          (key === "partners" ? "#partners" : ""),
      );
  }
  route();
  window.addEventListener("hashchange", route);
  const entry = document.querySelector("#entrance");
  function finish() {
    document.body.classList.remove("opening");
    entry.hidden = true;
  }
  let first = !location.hash && !reduced.matches;
  try {
    first = first && !sessionStorage.getItem("chronicle-seen");
    sessionStorage.setItem("chronicle-seen", "yes");
  } catch {
    first = false;
  }
  if (first) {
    entry.hidden = false;
    document.body.classList.add("opening");
    entry.querySelector("button").onclick = finish;
    window.addEventListener("keydown", finish, { once: true });
    window.addEventListener("scroll", finish, { once: true });
    setTimeout(finish, 2200);
  }
  const loop = document.querySelector(".hero video"),
    motion = document.querySelector("#motion");
  let enabled = !reduced.matches,
    inView = true;
  function control() {
    const name = loop.paused
      ? "Play background video"
      : "Pause background video";
    motion.setAttribute("aria-label", name);
    motion.title = name;
    motion.textContent = loop.paused ? "▶" : "Ⅱ";
  }
  function sync() {
    if (!enabled || !inView || document.hidden || trailer.open) {
      loop.pause();
      return;
    }
    loop.play().catch((e) => {
      if (e.name !== "AbortError") {
        enabled = false;
        control();
      }
    });
  }
  loop.onplaying = () => {
    loop.classList.add("visible");
    control();
  };
  loop.onpause = control;
  loop.onerror = () => {
    loop.classList.remove("visible");
    motion.hidden = true;
  };
  motion.onclick = () => {
    enabled = loop.paused;
    sync();
  };
  trailer.addEventListener("close", sync);
  trailer.addEventListener("toggle", sync);
  document
    .querySelector(".trailer")
    .addEventListener("click", () => loop.pause());
  reduced.addEventListener("change", () => {
    if (reduced.matches) {
      finish();
      enabled = false;
      sync();
    }
  });
  document.addEventListener("visibilitychange", sync);
  if ("IntersectionObserver" in window)
    new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      sync();
    }).observe(loop);
  sync();
}
if (page === "world") {
  const links = [...document.querySelectorAll(".locations a")];
  const image = document.querySelector(".atlas img");
  function showHold() {
    const chosen = links.find((a) => a.hash === location.hash) || links[0];
    for (const a of links) {
      const selected = a === chosen;
      a.setAttribute("aria-current", String(selected));
      document.getElementById(a.hash.slice(1)).hidden = !selected;
    }
    image.src = chosen.dataset.image;
    if (!reduced.matches)
      image.animate(
        [
          { opacity: 0.4, transform: "scale(1.035)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 700, easing: "ease-out" },
      );
  }
  links.forEach(
    (a) =>
      (a.onclick = (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        history.pushState(null, "", a.hash);
        showHold();
      }),
  );
  window.addEventListener("popstate", showHold);
  showHold();
}
const search = document.querySelector("#search");
if (search) {
  const entries = [...document.querySelectorAll(".register a,.hub details")];
  search.oninput = () => {
    let count = 0;
    const terms = search.value.toLowerCase().trim().split(/\s+/);
    for (const entry of entries) {
      const content = entry.textContent.toLowerCase().replace(/\s+/g, " ");
      entry.hidden = !terms.every((t) => content.includes(t));
      if (!entry.hidden) count++;
    }
    search.nextElementSibling.textContent = !search.value
      ? ""
      : count
        ? count + " found"
        : "No matches. Try another search.";
  };
}
if (page === "get-started") {
  const steps = [...document.querySelectorAll(".guide input")],
    note = document.querySelector("#saving");
  const key = "chronicle-setup";
  function update() {
    const done = steps.filter((s) => s.checked);
    document.querySelector("#progress").value = done.length;
    document.querySelector("[for=progress]").textContent =
      done.length + " of " + steps.length + " complete";
    return done.map((s) => s.value);
  }
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    steps.forEach((s) => (s.checked = saved.includes(s.value)));
    note.textContent = "Your checklist is saved in this browser.";
  } catch {
    note.textContent = "Progress is available for this visit only.";
  }
  update();
  steps.forEach(
    (s) =>
      (s.onchange = () => {
        const done = update();
        try {
          localStorage.setItem(key, JSON.stringify(done));
        } catch {
          note.textContent = "Progress is available for this visit only.";
        }
      }),
  );
}
if (page === "community") {
  const button = document.querySelector("#copy");
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText("VENGEFUL");
      button.textContent = "Copied!";
    } catch {
      button.textContent = "Copy manually: VENGEFUL";
    }
  };
}
if (page === "roadmap") {
  const phases = [
    [
      "Completed",
      "Open beta",
      "The server is open for play and the core player community is established.",
    ],
    [
      "Completed · December 2026",
      "GM kit overhaul",
      "Ready for players. Game Masters can create and manage sophisticated encounters, customize loot with d20 rolls and build boss fights.",
    ],
    [
      "In development · January 2027",
      "Staff menu and professions",
      "Work includes controllable NPCs for staff, profession fixes and a full rebalancing of professions and the economy.",
    ],
    [
      "Planned · Q1 and later",
      "Community priorities",
      "Vote in Discord polls to help choose what comes next. The scope and timing of future work are still to be determined.",
    ],
  ];
  document.querySelector("#milestones").innerHTML = phases
    .map(
      ([status, title, copy]) =>
        `<li><small>${status}</small><h2>${title}</h2><p>${copy}</p></li>`,
    )
    .join("");
}
if ("IntersectionObserver" in window) {
  const reveal = new IntersectionObserver((entries) => {
    for (const e of entries)
      if (e.isIntersecting) {
        if (!reduced.matches)
          e.target.animate(
            [
              { opacity: 0.5, translate: "0 14px" },
              { opacity: 1, translate: "0 0" },
            ],
            { duration: 600, easing: "ease-out" },
          );
        reveal.unobserve(e.target);
      }
  });
  document
    .querySelectorAll("figure,.triptych,.timeline li")
    .forEach((el) => reveal.observe(el));
}
