const page = document.body.dataset.page;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const header = document.querySelector("header");
const menu = document.querySelector("#menu");
const toggle = menu.querySelector("summary");
const timing = (token) =>
  parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue("--" + token),
  );

function plainClick(e) {
  return !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.button;
}

// Finish pending dismissals immediately when the motion preference changes.
function dismiss(element, token, close) {
  if (element.dataset.closing) return;
  if (reduced.matches || !element.animate) return close();
  element.dataset.closing = "true";
  const fade = element.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: timing(token),
    easing: "ease-in",
  });
  fade.finished.then(() => {
    delete element.dataset.closing;
    close();
  });
}
reduced.addEventListener("change", () => {
  if (reduced.matches)
    for (const effect of document.getAnimations()) {
      if (
        effect.playState === "running" &&
        effect.effect.getTiming().iterations !== Infinity
      )
        effect.finish();
    }
});
function closeMenu() {
  if (menu.open)
    dismiss(menu.querySelector("nav"), "menu-exit", () => (menu.open = false));
}
toggle.onclick = (e) => {
  if (menu.open) {
    e.preventDefault();
    closeMenu();
  }
};
document.addEventListener("click", (e) => {
  if (!toggle.contains(e.target)) closeMenu();
});
document.addEventListener("focusin", (e) => {
  if (!menu.contains(e.target)) closeMenu();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.open) {
    toggle.focus();
    closeMenu();
  }
});
matchMedia("(max-width:1220px)").addEventListener(
  "change",
  () => (menu.open = false),
);

function setupDialog(dialog, pause = () => {}) {
  let trigger;
  function close() {
    pause();
    dismiss(dialog, "dialog-exit", () => {
      dialog.close();
      trigger.focus({ preventScroll: true });
    });
  }
  dialog.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  dialog.onclick = (e) => {
    if (e.target === dialog || e.target.closest("[data-close]")) close();
  };
  return (e) => {
    if (!plainClick(e) || !dialog.showModal) return false;
    e.preventDefault();
    trigger = e.currentTarget;
    dialog.showModal();
    return true;
  };
}
const trailer = document.querySelector("#trailer");
if (trailer) {
  const video = trailer.querySelector("video");
  const openTrailer = setupDialog(trailer, () => video.pause());
  document.querySelector(".trailer").onclick = (e) => {
    if (!openTrailer(e)) return;
    document.querySelector(".hero video")?.pause();
    if (!video.src) video.src = video.dataset.src;
    video.play().catch(() => {
      /* The native controls and YouTube link remain available. */
    });
  };
}

if (!page) {
  const redirects = new Map([
    ["features", "gameplay/"],
    ["launcher", "get-started/"],
    ["gallery", "gallery/"],
    ["races", "races/"],
    ["roadmap", "roadmap/"],
    ["partners", "community/#partners"],
  ]);
  function route() {
    const destination = redirects.get(location.hash.slice(1));
    if (destination) location.replace(destination);
  }
  route();
  window.addEventListener("hashchange", route);
  const loop = document.querySelector(".hero video");
  const motion = document.querySelector("#motion");
  let enabled = !reduced.matches,
    inView = true;
  function control() {
    motion.textContent = loop.paused ? "▶" : "Ⅱ";
    motion.title = (loop.paused ? "Play" : "Pause") + " background video";
    motion.setAttribute("aria-label", motion.title);
  }
  function sync() {
    if (!enabled || !inView || document.hidden || trailer.open)
      return loop.pause();
    loop.play().catch((e) => {
      if (e.name !== "AbortError") {
        enabled = false;
        control();
      }
    });
  }
  motion.hidden = false;
  motion.onclick = () => {
    enabled = loop.paused;
    sync();
  };
  loop.onplaying = () => {
    loop.classList.add("visible");
    control();
  };
  loop.onpause = control;
  loop.onerror = () => {
    loop.classList.remove("visible");
    motion.hidden = true;
    enabled = false;
  };
  trailer.addEventListener("close", sync);
  reduced.addEventListener("change", () => {
    if (reduced.matches) {
      enabled = false;
      loop.classList.remove("visible");
      sync();
    }
  });
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("pageshow", sync);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    }).observe(loop);
  } else {
    window.addEventListener(
      "scroll",
      () => {
        const visible = loop.getBoundingClientRect().bottom > 0;
        if (inView !== visible) {
          inView = visible;
          sync();
        }
      },
      { passive: true },
    );
  }
  sync();
}

if (
  "IntersectionObserver" in window &&
  !reduced.matches &&
  !location.hash &&
  performance.getEntriesByType("navigation")[0]?.type === "navigate"
) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.intersectionRatio >= 0.15) {
          observer.unobserve(entry.target);
          if (!location.hash) entry.target.classList.add("reveal");
        }
    },
    { threshold: 0.15 },
  );
  document.querySelectorAll("figure").forEach((el) => observer.observe(el));
  for (const event of ["hashchange", "pagehide"])
    window.addEventListener(event, () => observer.disconnect(), { once: true });
  reduced.addEventListener("change", () => observer.disconnect(), {
    once: true,
  });
}

const search = document.querySelector("#search");
if (search) {
  const entries = [
    ...document.querySelectorAll(".register a, .questions details"),
  ];
  function filter() {
    let count = 0;
    const terms = search.value.toLowerCase().trim().split(/\s+/);
    for (const entry of entries) {
      const content = entry.textContent.toLowerCase().replace(/\s+/g, " ");
      entry.hidden = !terms.every((term) => content.includes(term));
      if (!entry.hidden) count++;
    }
    search.nextElementSibling.textContent = count
      ? count + " of " + entries.length + " shown"
      : "No matches. Try another search.";
  }
  search.oninput = filter;
  window.addEventListener("pageshow", filter);
  filter();
  search.parentElement.hidden = false;
}
if (page === "get-started") {
  const steps = [...document.querySelectorAll(".guide input")];
  const note = document.querySelector("#saving");
  const key = "chronicle-setup";
  const temporary = "Progress is available for this visit only.";
  function update() {
    const done = steps.filter((s) => s.checked);
    document.querySelector("#progress").value = done.length;
    document.querySelector("[for=progress]").textContent =
      done.length + " of " + steps.length + " complete";
    document
      .querySelector(".track")
      .style.setProperty("--fraction", done.length / steps.length);
    return done.map((s) => s.value);
  }
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    steps.forEach((s) => (s.checked = saved.includes(s.value)));
    note.textContent = "Your checklist is saved in this browser.";
  } catch {
    note.textContent = temporary;
  }
  document.querySelector("#completion").hidden = false;
  update();
  steps.forEach(
    (s) =>
      (s.onchange = () => {
        const done = update();
        try {
          localStorage.setItem(key, JSON.stringify(done));
        } catch {
          note.textContent = temporary;
        }
      }),
  );
}
if (page === "community") {
  const button = document.querySelector("#copy");
  button.hidden = false;
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText("VENGEFUL");
      button.textContent = "Copied!";
    } catch {
      button.textContent = "Copy manually: VENGEFUL";
    }
  };
}

// Keep the previous image underneath the incoming one until it has decoded and faded in.
function imageLoader(container, token) {
  let request = 0;
  return async function load(src, alt, srcset = "") {
    const id = ++request;
    const image = new Image();
    image.alt = alt;
    if (srcset) image.srcset = srcset;
    image.src = src;
    try {
      await image.decode();
    } catch {
      if (id === request) container.textContent = "Image unavailable";
      return;
    }
    if (id !== request) return;
    const previous = container.lastElementChild;
    container.replaceChildren(...(previous ? [previous] : []));
    container.append(image);
    if (!reduced.matches && image.animate) {
      const fade = image.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: timing(token),
        easing: "linear",
      });
      await fade.finished;
    }
    previous?.remove();
  };
}

if (page === "world") {
  const links = [...document.querySelectorAll(".locations a")];
  const landscape = document.querySelector(".landscape");
  const load = imageLoader(landscape, "landscape");
  const fallback = links.find(
    (a) => a.dataset.image === landscape.firstElementChild.getAttribute("src"),
  );
  // Fragments target full articles without JS. In the atlas, keep the selector in place.
  const articles = links.map((a) => document.getElementById(a.hash.slice(1)));
  articles.forEach((article) => article.removeAttribute("id"));
  let active;
  function showHold() {
    const chosen = links.find((a) => a.hash === location.hash) || fallback;
    if (active === chosen) return;
    links.forEach((a, i) => {
      a.setAttribute("aria-current", String(a === chosen));
      articles[i].hidden = a !== chosen;
    });
    if (active || chosen !== fallback)
      load(chosen.dataset.image, "", chosen.dataset.srcset);
    active = chosen;
  }
  links.forEach(
    (a) =>
      (a.onclick = (e) => {
        if (!plainClick(e)) return;
        e.preventDefault();
        if (a.hash !== location.hash) history.pushState(null, "", a.hash);
        showHold();
      }),
  );
  window.addEventListener("popstate", showHold);
  window.addEventListener("hashchange", showHold);
  showHold();
}
