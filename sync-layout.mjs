// Run from the repository root after editing shared links.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const pages = [
  ["", "Home"],
  ["gameplay", "Gameplay"],
  ["world", "The World"],
  ["races", "Lore Library"],
  ["roadmap", "Roadmap"],
  ["gallery", "Gallery"],
  ["resources", "Player Resources"],
  ["community", "Community"],
  ["get-started", "Get Started"],
];
const files = pages.map(([slug]) => (slug ? slug + "/" : "") + "index.html");
for (const name of readdirSync("races/books"))
  if (name.endsWith(".html")) files.push("races/books/" + name);
for (const file of files) {
  const page = file === "index.html" ? "" : file.split("/")[0];
  const base = "../".repeat(file.split("/").length - 1) || "./";
  const menuLink = ([slug, title]) =>
    `<a href="${base}${slug ? slug + "/" : ""}"${page === slug ? ' aria-current="page"' : ""}>${title}</a>`;
  const brand = `<a class="brand" href="${base}"><img src="${base}assets/optimized/vengeful-logo-mark-108-e4f258badde7.webp" width="65" height="65" alt="Vengeful Realms home"></a>`;
  const nav = `<nav aria-label="Main">\n        ${pages.slice(0, -1).map(menuLink).join("\n        ")}\n      </nav>`;
  const header = `<header>
      ${brand}
      ${nav}
      ${menuLink(pages[8]).replace("<a ", '<a class="seal" ')}
      <details id="menu">
        <summary>Menu</summary>
        ${nav}
      </details>
    </header>`;
  const footer = `<footer>
      <div class="wrap">
        <div class="columns">
          <div>${brand}<strong>Vengeful Realms</strong></div>
          <div><strong>The chronicle</strong>
            ${pages.slice(1, 5).map(menuLink).join("\n            ")}</div>
          <div><strong>Player guide</strong>
            ${menuLink(pages[8])}
            ${menuLink(pages[6])}
            <a href="https://mrvexer.github.io/PlayerRules/">Player rules</a>
            <a href="https://api.vengefulrealms.com/api/launcher/download?source=website">Windows launcher</a></div>
          <div><strong>Community</strong>
            ${menuLink(pages[7])}
            ${menuLink(pages[5])}
            <a href="https://discord.gg/d9Ntg77WRs">Discord</a>
            <a href="https://www.patreon.com/cw/VengefulRealmsRP/membership">Patreon</a></div>
        </div>
        <a href="${base}community/#partners">Official partner · ExitLag · Code VENGEFUL</a>
        <p>Vengeful Realms is a community roleplay project and is not affiliated with Bethesda Softworks or ZeniMax Media. © 2026 Vengeful Realms. All rights reserved.</p>
      </div>
    </footer>`;
  const html = readFileSync(file, "utf8")
    .replace(/<header>[^]*?<\/header>/, header)
    .replace(/(?:<footer>[^]*?<\/footer>\s*)?<\/body>/, footer + "\n  </body>");
  writeFileSync(file, html);
}
