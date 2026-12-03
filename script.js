// rafiolii — language (English / Dutch)

const NL = {
  "nav.work": "werk",
  "nav.about": "over mij",
  "nav.contact": "contact",
  "hero.eyebrow": "Student Software Development · Firda · NL",
  "hero.lede": "Ik bouw webapps en wil altijd weten hoe iets onder de motorkap werkt. Op dit moment maak ik met mijn team een maquette van het Heerenveen van&nbsp;1830 interactief, zodat museumbezoekers hem zelf kunnen verkennen.",
  "hero.cta": "Bekijk mijn werk",
  "work.title": "Werk",
  "work.intro": "Drie dingen die ik heb gebouwd of nu bouw. Schoolprojecten horen erbij, want daar gebeurt het meeste.",
  "museum.svg": "Schets van de interactieve maquette: een raster van gebouwen waarbij een gebouw oplicht als je eroverheen gaat",
  "museum.cap": "Schets van het idee. Hover of tik op een gebouw.",
  "museum.capOn": "Gebouw <b>#{n}</b> geselecteerd. In het echt opent het verhaal ervan op de kiosk.",
  "museum.status": "Bezig",
  "museum.team": "Teamproject · Scrum",
  "museum.title": "Interactieve maquette<br>voor Museum Heerenveen",
  "museum.p1": "Museum Heerenveen heeft een fysieke maquette van de stad zoals die er in 1830 uitzag. Ons team heeft zelf aan het museum voorgesteld om hem interactief te maken.",
  "museum.p2": "We scannen de maquette zelf in 3D en maken er een webscène van in three.js. Bezoekers tikken op een gebouw op een touchscreen-kiosk om het verhaal ervan te lezen, en een beamer toont het scherm op de muur zodat een groep kan meekijken. Daarachter zit een CMS in CakePHP&nbsp;5 + MySQL, zodat medewerkers van het museum de inhoud zelf kunnen aanpassen.",
  "museum.p3": "De scène heeft ook dag/nacht-belichting en weer die meelopen met de echte tijd buiten.",
  "museum.scan": "3D-scannen",
  "museum.roleK": "Mijn deel",
  "museum.role": "Ik bouw het CMS en de backend in CakePHP. Ik ben ook Product Owner en Scrum Master geweest, omdat we die rollen tijdens het project rouleren.",
  "museum.whyK": "Waarom three.js",
  "museum.why": "We kozen voor een webscène in plaats van Unity of Unreal. Het draait in een browser, dus de kiosk opent gewoon een pagina. Het is dezelfde stack als het CMS. En het team kende webtechniek al, wat veel tijd scheelde met een deadline in januari.",
  "relay.aria": "Hoe de relay werkt",
  "relay.n1": "kaart verandert",
  "relay.n2": "HTTPS-tunnel",
  "relay.n3": "school-VPS · Debian",
  "relay.n4": "webhook → kanaal",
  "relay.chip": "Zijproject",
  "relay.p1": "Een kleine PHP-service die een Discord-bericht stuurt zodra er iets verandert op een Trello-board: een kaart wordt aangemaakt, verplaatst, afgerond, becommentarieerd of gearchiveerd.",
  "relay.p2": "Hij draait op de VPS van school met de ingebouwde server van PHP, die door pm2 draaiende wordt gehouden. Ik heb geen eigen domein, dus in plaats van een vhost en certificaat in te stellen is hij via een vaste ngrok-URL over HTTPS bereikbaar. Eerst heb ik Cloudflare Tunnel geprobeerd.",
  "el.title": "Keuzedelen",
  "el.intro": "Drie keuzedelen, drie verschillende stacks.",
  "el.web": "Een simpele website in pure HTML en CSS.",
  "el.game": "Een simpele 2D-platformer, gebouwd in Unity.",
  "el.mobileK": "Mobiel",
  "el.mobileT": "Opslagcalculator",
  "el.mobile": "Een kleine Flutter-app om opslaggroottes te berekenen.",
  "el.source": "Broncode op GitHub",
  "about.title": "Over mij",
  "about.p1": "Ik raakte hierin geïnteresseerd toen ik vier was. Iemand was mijn Wii aan het modden en ik vroeg me af hoe dat überhaupt kon. Die vraag is nooit meer weggegaan.",
  "about.p2": "Nu studeer ik Software Development aan Firda. Het meeste wat ik bouw is webwerk, met PHP en CakePHP aan de backend en HTML en CSS aan de frontend, maar ik ga waar het probleem zit: een Unity-game, een Flutter-app of een PHP-relay op een VPS.",
  "about.p3": "Buiten school beheer ik Minecraft-servers en modpacks. Dat betekent vooral crashlogs lezen en uitzoeken welke twee mods niet met elkaar overweg kunnen.",
  "stack.title": "Wat ik echt gebruikt heb",
  "stack.back": "Backend",
  "stack.front": "Frontend",
  "stack.other": "Overig",
  "stack.flow": "Werkwijze",
  "contact.intro": "Mail is de snelste manier om me te bereiken.",
  "contact.email": "E-mail",
  "contact.li": "LinkedIn-profiel",
  "contact.cv": "Bekijken of downloaden als PDF",
  "foot.country": "Nederland",
  "meta.desc": "Rafiolii — student Software Development aan Firda. Webapps, een interactieve museuminstallatie en kleine server-side tools.",
};

// English comes from the HTML itself; a few strings only live here
const EN = {
  "museum.cap": "Sketch of the idea. Hover or tap a building.",
  "museum.capOn": "Building <b>#{n}</b> selected. In the real thing, its story opens on the kiosk.",
};
document.querySelectorAll("[data-i18n]").forEach((n) => { EN[n.dataset.i18n] = n.innerHTML; });
document.querySelectorAll("[data-i18n-aria]").forEach((n) => { EN[n.dataset.i18nAria] = n.getAttribute("aria-label"); });
const metaDesc = document.querySelector('meta[name="description"]');
EN["meta.desc"] = metaDesc.content;

let lang = "en";
const t = (k) => (lang === "nl" ? NL : EN)[k] ?? EN[k] ?? k;

function setLang(l) {
  lang = l;
  document.documentElement.lang = l;
  document.querySelectorAll("[data-i18n]").forEach((n) => { n.innerHTML = t(n.dataset.i18n); });
  document.querySelectorAll("[data-i18n-aria]").forEach((n) => n.setAttribute("aria-label", t(n.dataset.i18nAria)));
  metaDesc.content = t("meta.desc");
  const btn = document.getElementById("lang-toggle");
  btn.textContent = l === "nl" ? "EN" : "NL";
  btn.setAttribute("aria-label", l === "nl" ? "English" : "Nederlands");
  document.dispatchEvent(new Event("langchange"));
}

// 1) a choice the visitor made before, 2) the browser language, 3) English
function startLang() {
  try { const saved = localStorage.getItem("lang"); if (saved === "nl" || saved === "en") return saved; } catch (e) {}
  const prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
  for (const p of prefs) {
    const code = String(p).toLowerCase().slice(0, 2);
    if (code === "nl") return "nl";
    if (code === "en") return "en";
  }
  return "en";
}

document.getElementById("lang-toggle").addEventListener("click", () => {
  const next = lang === "nl" ? "en" : "nl";
  try { localStorage.setItem("lang", next); } catch (e) {}
  setLang(next);
});

/* ---------- isometric drawings + small interactions ---------- */

const NS = "http://www.w3.org/2000/svg";
const C = Math.cos(Math.PI / 6), S = 0.5;

// grid units -> screen
const iso = (x, y, z, s) => [(x - y) * C * s, (x + y) * S * s - z * s];
const pts = (arr) => arr.map((p) => p.join(",")).join(" ");

function el(name, attrs = {}, parent) {
  const n = document.createElementNS(NS, name);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(n);
  return n;
}

// draw a box at (x,y) with footprint w*d and height h
function box(parent, x, y, w, d, h, s, cls = "") {
  const g = el("g", { class: cls }, parent);
  const P = (a, b, c) => iso(a, b, c, s);
  const top = [P(x, y, h), P(x + w, y, h), P(x + w, y + d, h), P(x, y + d, h)];
  const left = [P(x, y + d, h), P(x + w, y + d, h), P(x + w, y + d, 0), P(x, y + d, 0)];
  const right = [P(x + w, y, h), P(x + w, y + d, h), P(x + w, y + d, 0), P(x + w, y, 0)];
  el("polygon", { points: pts(left), class: "f-left f-line" }, g);
  el("polygon", { points: pts(right), class: "f-right f-line" }, g);
  el("polygon", { points: pts(top), class: "f-top f-line" }, g);
  return g;
}

// deterministic random so the drawing is the same every load
function rng(seed) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

/* ---------- hero: clean towers, one orange beam ---------- */
(function hero() {
  const svg = document.getElementById("hero-svg");
  if (!svg) return;
  const s = 26;
  // ground slab
  box(svg, -4, -4, 12, 12, 0.35, s);
  // [x, y, w, d, h, cls]
  const blocks = [
    [-3, -3, 2, 2, 7.5, ""],
    [0, -3, 3, 2, 4, ""],
    [-3, 0, 2, 3, 3, ""],
    [4, -3, 2, 3, 9.5, ""],
    [0, 0.5, 3, 3, 5.5, ""],
    [4.5, 1.5, 2.5, 2, 2.5, ""],
    [-3, 4, 4, 2.5, 1.5, ""],
    [2, 4.5, 1.5, 2, 6, "r"],
    [4.5, 4.5, 2, 2, 3.5, ""],
  ];
  // painter's order: back to front
  blocks.sort((a, b) => a[0] + a[1] - (b[0] + b[1]));
  blocks.forEach((b) => box(svg, b[0], b[1], b[2], b[3], b[4], s, b[5]));
  // the orange beam, floating
  const beam = el("g", { class: "float" }, svg);
  box(beam, -5, 1.4, 14, 0.7, 0.7, s, "o").setAttribute("transform", "translate(0,-150)");
})();

/* ---------- maquette sketch ---------- */
(function maquette() {
  const svg = document.getElementById("maquette-svg");
  const cap = document.getElementById("maquette-caption");
  if (!svg) return;
  const s = 22, N = 9;
  const rand = rng(1830);

  el("polygon", {
    class: "ground",
    points: pts([iso(-0.5, -0.5, 0, s), iso(N + 0.5, -0.5, 0, s), iso(N + 0.5, N + 0.5, 0, s), iso(-0.5, N + 0.5, 0, s)]),
  }, svg);
  // a canal/road through the middle
  el("polygon", {
    class: "road",
    points: pts([iso(4.1, -0.5, 0, s), iso(4.9, -0.5, 0, s), iso(4.9, N + 0.5, 0, s), iso(4.1, N + 0.5, 0, s)]),
  }, svg);

  const g = el("g", {}, svg);
  const cells = [];
  for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) {
    if (x === 4) continue;           // keep the road clear
    if (rand() < 0.22) continue;     // open squares
    cells.push([x, y]);
  }
  cells.sort((a, b) => a[0] + a[1] - (b[0] + b[1]));
  let n = 0;
  cells.forEach(([x, y]) => {
    const tall = (x === 2 && y === 3) ? 4.2 : 0.8 + rand() * 1.6; // one church-ish tower
    const b = box(g, x + 0.1, y + 0.1, 0.8, 0.8, tall, s, "bldg");
    n++;
    b.setAttribute("tabindex", "0");
    b.dataset.n = String(n).padStart(2, "0");
  });

  const show = (b) => {
    svg.querySelectorAll(".bldg.on").forEach((o) => o.classList.remove("on"));
    if (!b) { cap.textContent = t("museum.cap"); return; }
    b.classList.add("on");
    cap.innerHTML = t("museum.capOn").replace("{n}", b.dataset.n);
  };
  g.addEventListener("pointerover", (e) => show(e.target.closest(".bldg")));
  g.addEventListener("focusin", (e) => show(e.target.closest(".bldg")));
  g.addEventListener("click", (e) => show(e.target.closest(".bldg")));
  svg.addEventListener("pointerleave", () => show(null));
  document.addEventListener("langchange", () => show(svg.querySelector(".bldg.on")));
})();

/* ---------- relay: a packet travelling down the flow ---------- */
(function relay() {
  const flow = document.querySelector(".flow");
  if (!flow) return;
  const p = document.createElement("span");
  p.className = "pulse";
  p.setAttribute("aria-hidden", "true");
  flow.appendChild(p);
})();

document.getElementById("year").textContent = new Date().getFullYear();

setLang(startLang());
