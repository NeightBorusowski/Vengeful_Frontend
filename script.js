(() => {
  const root = document.body.id === "home" ? "" : "../";
  const pages = [
    ["", "Home"],
    ["discover", "Discover"],
    ["world", "World &amp; Lore"],
    ["resources", "Player Resources"],
    ["roadmap", "Roadmap"],
    ["community", "Community"],
  ];
  const page = document.body.dataset.page;
  const brand = `<a class="brand" href="${root}index.html"><img src="${root}assets/optimized/vengeful-logo-mark-108-e4f258badde7.webp" alt=""> <span>Vengeful<br><b>Realms</b></span></a>`;
  const header = document.querySelector("header");
  header.innerHTML =
    brand +
    `<button class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main">${pages.map(([slug, title]) => `<a href="${root}${slug ? slug + "/" : ""}index.html" ${page === slug ? 'aria-current="page"' : ""}>${title}</a>`).join("")}</nav>
<a class="btn" href="${root}get-started/index.html" ${page === "get-started" ? 'aria-current="page"' : ""}>Play Now</a>`;
  document.querySelector("main").insertAdjacentHTML(
    "afterend",
    `<footer class="wrap">
      <div class="links">
        ${brand}<div><strong>Discover</strong><a href="${root}discover/index.html#features">Gameplay</a><a href="${root}world/index.html">World &amp; Lore</a><a href="${root}races/index.html">Races of Tamriel</a><a href="${root}roadmap/index.html">Roadmap</a></div>
        <div>
          <strong>Player Resources</strong
          ><a href="${root}get-started/index.html">Getting started</a
          ><a href="https://mrvexer.github.io/PlayerRules/">Player rules</a
          ><a
            href="https://api.vengefulrealms.com/api/launcher/download?source=website"
            >Launcher</a
          >
        </div>
        <div>
          <strong>Community</strong><a href="${root}community/index.html">Community hub</a
          ><a href="https://discord.gg/d9Ntg77WRs">Discord</a
          ><a href="${root}gallery/index.html">Image library</a
          ><a href="https://www.youtube.com/watch?v=xEo5Vp6os1k&amp;t=2s"
            >Official trailer</a
          >
        </div>
        <div>
          <strong>Support</strong><a href="${root}resources/index.html">Player resources</a><a href="https://discord.gg/d9Ntg77WRs">Discord help</a
          ><a href="https://www.patreon.com/cw/VengefulRealmsRP/membership"
            >Patreon</a
          ><a href="#partners">ExitLag</a>
        </div>
      </div>
      <div id="partners">
        <a href="https://www.exitlag.com/"
          ><img
            loading="lazy"
            src="${root}assets/optimized/exitlag-logo-320-773cd151bf84.webp"
            alt="ExitLag"
        /></a>
        Official connectivity partner · Use code VENGEFUL at checkout.
        <button aria-live="polite">Copy code</button>
        <p>
          Promotion availability, pricing and eligibility are determined by
          ExitLag and may change. Vengeful Realms does not control ExitLag
          subscription terms.
        </p>
      </div>
      Vengeful Realms is a community roleplay project and is not affiliated with
      Bethesda Softworks or ZeniMax Media. © 2026 Vengeful Realms. All rights
      reserved.
    </footer>`,
  );
  const menu = header.querySelector(".menu"),
    nav = header.querySelector("nav");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.textContent = open ? "Close" : "Menu";
  }
  menu.onclick = () => setMenu(!nav.classList.contains("open"));
  document.addEventListener("click", (e) => {
    if (e.target !== menu) setMenu(false);
  });
  document.addEventListener("focusin", (e) => {
    if (!nav.contains(e.target) && e.target !== menu) setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      menu.focus();
    }
  });
  if (!page) {
    const redirects = new Map([
      ["paths", "discover"],
      ["features", "discover"],
      ["races", "world"],
      ["launcher", "get-started"],
      ["community", "community"],
      ["roadmap", "roadmap"],
    ]);
    function followOldLink() {
      const id = location.hash.slice(1);
      if (redirects.has(id))
        location.replace(redirects.get(id) + "/index.html#" + id);
    }
    followOldLink();
    window.addEventListener("hashchange", followOldLink);
  }
  const paths = document.querySelectorAll(".paths button"),
    towns = [...document.querySelectorAll(".towns button")];
  function select(items, item) {
    for (const other of items)
      other.setAttribute("aria-pressed", String(other === item));
  }
  paths.forEach((path) => (path.onclick = () => select(paths, path)));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  function changeScene(section, town) {
    const img = document.querySelector(section + " img.back");
    img.src = town.dataset.src;
    if (!reduced.matches)
      img.animate([{ opacity: 0.55 }, { opacity: 1 }], { duration: 500 });
  }
  towns.forEach(
    (town) =>
      (town.onclick = () => {
        select(towns, town);
        changeScene(".world", town);
        document.querySelector(".world h2").textContent = town.textContent;
        document.querySelector(".world p").textContent = town.dataset.hold;
      }),
  );
  const loop = document.querySelector(".hero-loop");
  if (loop) {
    const motion = document.querySelector(".motion");
    const place = document.querySelector(".place");
    const trailer = document.querySelector("#officialTrailer");
    let current = 0;
    let enabled = !reduced.matches;
    let inView = !("IntersectionObserver" in window);

    function updateControl() {
      const playing = !loop.paused;
      motion.classList.toggle("playing", playing);
      const label = playing ? "Pause background video" : "Play background video";
      motion.setAttribute("aria-label", label);
      motion.title = label;
    }

    function syncPlayback() {
      if (!enabled || !inView || document.hidden || trailer.open) {
        loop.pause();
        return;
      }
      loop.play().catch((error) => {
        if (error.name === "AbortError") return;
        // Keep the still image and let visitors retry after blocked autoplay.
        enabled = false;
        updateControl();
      });
    }

    loop.onplaying = () => {
      loop.classList.add("visible");
      place.textContent = "Skyrim";
      updateControl();
    };
    loop.onpause = updateControl;
    motion.onclick = () => {
      enabled = loop.paused;
      syncPlayback();
    };
    for (const button of document.querySelectorAll(".controls [data-step]")) {
      button.onclick = () => {
        enabled = false;
        syncPlayback();
        loop.classList.remove("visible");
        current = (current + Number(button.dataset.step) + towns.length) % towns.length;
        changeScene(".hero", towns[current]);
        place.textContent = towns[current].textContent.trim();
      };
    }
    reduced.addEventListener("change", () => {
      if (reduced.matches) {
        enabled = false;
        syncPlayback();
      }
    });
    document.addEventListener("visibilitychange", syncPlayback);
    trailer.addEventListener("close", syncPlayback);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        syncPlayback();
      }).observe(loop);
    } else syncPlayback();
  }

  if (document.querySelector("#officialTrailer")) {
    const dialog = document.querySelector("dialog"),
      video = dialog.querySelector("video");
    for (const link of document.querySelectorAll(".trailer"))
      link.onclick = (e) => {
        if (!dialog.showModal) return;
        e.preventDefault();
        dialog.showModal();
        loop?.pause();
        video.play().catch(() => {
          /* Native controls and YouTube remain available. */
        });
      };
    dialog.onclick = (e) => {
      if (e.target === dialog || e.target.closest("button")) dialog.close();
    };
    dialog.onclose = () => video.pause();
  }
  const copy = document.querySelector("#partners button");
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText("VENGEFUL");
      copy.textContent = "Copied!";
    } catch {
      copy.textContent = "Copy manually: VENGEFUL";
    }
  };
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries)
        if (isIntersecting) {
          if (!reduced.matches)
            target.animate(
              [
                { opacity: 0.55, transform: "translateY(14px)" },
                { opacity: 1, transform: "none" },
              ],
              { duration: 650, easing: "ease-out" },
            );
          observer.unobserve(target);
        }
    });
    document
      .querySelectorAll(".split>img,.paths,.books")
      .forEach((el) => observer.observe(el));
  }
})();
const search = document.querySelector("#query");
if (search) {
  const questions = [...document.querySelectorAll(".help details")];
  search.oninput = () => {
    const terms = search.value.trim().toLowerCase().split(/\s+/);
    let count = 0;
    for (const item of questions) {
      const content = item.textContent.toLowerCase().replace(/\s+/g, " ");
      item.hidden = !terms.every((term) => content.includes(term));
      if (!item.hidden) count++;
    }
    document.querySelector("#results").textContent = count
      ? count + " matching " + (count === 1 ? "question" : "questions")
      : "No matches. Try a different term or ask on Discord.";
  };
}
const steps = [...document.querySelectorAll(".guide input")];
if (steps.length) {
  const key = "vr-setup-v1";
  const note = document.querySelector("#save-note");
  function update() {
    const completed = steps.filter((el) => el.checked);
    document.querySelector("#count").textContent =
      completed.length + " of " + steps.length + " complete";
    document.querySelector("progress").value = completed.length;
    return completed.map((el) => el.value);
  }
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    steps.forEach((step) => (step.checked = saved.includes(step.value)));
    note.textContent =
      "Your checklist is saved in this browser. Uncheck a step to revisit it.";
  } catch {
    note.textContent = "Progress is available for this visit only.";
  }
  update();
  for (const step of steps)
    step.onchange = () => {
      const completed = update();
      try {
        localStorage.setItem(key, JSON.stringify(completed));
      } catch {
        note.textContent = "Progress is available for this visit only.";
      }
    };
}
