/* =========================================================
   ALLES WAT JE KUNT AANPASSEN STAAT HIER
   Let op: laat de aanhalingstekens en komma's staan.
   ========================================================= */

const SITE = {

  naam: "MENEER ROOS",

  // Namen in het menu onderaan
  menu: {
    fotos: "Photographs",
    projecten: "Projects",
    film: "Films",
    info: "Info",
  },

  // Woorden die je ziet als je over een foto beweegt
  shuffleWoord: "Shuffle",
  volgendeWoord: "Next",
  speelWoord: "Play",
  sluitWoord: "Close",
  vorigeWoord: "Previous",
  datumWoord: "Date",
  plaatsWoord: "Location",

  /* ---------- INFO ---------- */
  // Elke regel tussen aanhalingstekens is een alinea
  info: [
    "Een roos in pak.",
    "Videografie, fotografie.",
  ],
  email: "info@meneerroos.com",
  instagram: "meneerroos",   // alleen je gebruikersnaam, zonder @

  /* ---------- FOTO'S ---------- */
  // Losse foto's. Op de startpagina zie je er steeds één.
  // Klik op de foto voor een willekeurige andere.
  // Vervang door je eigen foto's, bijvoorbeeld "fotos/trap.jpg"
   fotos: [
    "Fotos github/fotogit1.png",
    "Fotos github/fotogit2.png",
    "Fotos github/fotogit3.png",
  ],

  /* ---------- FILM ---------- */
  // Drie Vimeo-video's. Plak de link van je video bij "vimeo".
  // Bijvoorbeeld "https://vimeo.com/76979871"
  // Een verborgen video werkt ook: "https://vimeo.com/123456789/abc123def4"
  // De vorm (16:9 of 4:3) wordt vanzelf bij Vimeo opgehaald.
  // Klopt die niet? Zet er dan zelf achter: formaat: "4 / 3"
  films: [
    { titel: "Ndinyika, Tanzania",  vimeo: "https://vimeo.com/1254409744?fl=ip&fe=ec&share=copy" },
    { titel: "Ouw, Maluku", vimeo: "https://vimeo.com/1254419138?fl=ip&fe=ec&share=copy" },
    { titel: "Barcelona, España", vimeo: "https://vimeo.com/1254419137?fl=ip&fe=ec&share=copy" },
  ],

  /* ---------- PROJECTEN ---------- */
  // Elk project heeft een titel en een lijst met foto's.
  // Een project met soort: "collage" wordt een wand met polaroids.
  projecten: [
    {
      titel: "Kastland",
      soort: "collage",

      // true = voorbeeldfoto's van internet.
      // Zet op false zodra je eigen foto's online staan.
      voorbeeld: true,

      // Waar je foto's staan en hoe ze heten.
      // # wordt het nummer: "kast-#.jpg" wordt kast-1.jpg, kast-2.jpg ...
      // Met nullen ervoor? Gebruik ###: "kast-###.jpg" wordt kast-001.jpg
      map: "kastland/",
      bestand: "kast-#.jpg",
      aantal: 200,

      // Kleine versies voor het raster (sneller). Laat leeg als je die niet hebt.
      mapKlein: "",

      // Naam onder elke polaroid als je zelf geen titel geeft: KAST 001, KAST 002 ...
      naamPerFoto: "Kast",

      // Wat er in het infovak staat als je per foto niets invult
      standaard: {
        datum: "2026",
        plaats: "Nederland",
        tekst: "",
      },

      // Info per foto. Het getal is het nummer van de foto.
      // Je hoeft niet alles in te vullen. Wat leeg is, komt uit "standaard".
      info: {
        1: {
          titel: "Kast 001",
          datum: "12/03/2026",
          plaats: "Amsterdam-Noord",
          tekst: "Naast de bushalte. Iemand heeft er een sticker op geplakt.",
        },
        2: { plaats: "Utrecht", datum: "14/03/2026" },
      },
    },
    {
      titel: "Project Een",
      fotos: [
        "https://picsum.photos/seed/pa1/1400/1050",
        "https://picsum.photos/seed/pa2/1050/1400",
        "https://picsum.photos/seed/pa3/1400/1000",
      ],
    },
    {
      titel: "Project Twee",
      fotos: [
        "https://picsum.photos/seed/pb1/1400/1100",
        "https://picsum.photos/seed/pb2/1400/950",
      ],
    },
    {
      titel: "Project Drie",
      fotos: [
        "https://picsum.photos/seed/pc1/1100/1400",
        "https://picsum.photos/seed/pc2/1400/1050",
        "https://picsum.photos/seed/pc3/1400/1100",
        "https://picsum.photos/seed/pc4/1050/1400",
      ],
    },
  ],
};


/* =========================================================
   Hieronder hoef je niets aan te passen
   ========================================================= */

const podium = document.querySelector(".podium");
const balk = document.querySelector(".balk");

// ---------- Menubalk ----------
function bouwBalk(actief) {
  balk.innerHTML = `
    <a href="#" class="naam">${SITE.naam}</a>
    <a href="#film" class="${actief === "film" ? "actief" : ""}">${SITE.menu.film}</a>
    <a href="#" class="${actief === "fotos" ? "actief" : ""}">
      ${SITE.menu.fotos}<span class="aantal">${SITE.fotos.length}</span>
    </a>
    <a href="#projecten" class="${actief === "projecten" ? "actief" : ""}">
      ${SITE.menu.projecten}<span class="aantal">${SITE.projecten.length}</span>
    </a>
    <a href="#info" class="${actief === "info" ? "actief" : ""}">${SITE.menu.info}</a>
  `;
}

// ---------- Foto wisselen met een zachte overgang ----------
function wisselFoto(img, src) {
  img.classList.add("weg");
  setTimeout(() => {
    img.onload = () => img.classList.remove("weg");
    img.src = src;
  }, 250);
}

function laadVooruit(src) {
  const i = new Image();
  i.src = src;
}

// ---------- Pagina: losse foto's (shuffle) ----------
let laatsteFoto = -1;

function willekeurigeFoto() {
  if (SITE.fotos.length < 2) return 0;
  let n;
  do { n = Math.floor(Math.random() * SITE.fotos.length); } while (n === laatsteFoto);
  laatsteFoto = n;
  return n;
}

function toonFotos() {
  bouwBalk("fotos");
  const eerste = willekeurigeFoto();
  podium.innerHTML = `
    <figure class="foto">
      <img src="${SITE.fotos[eerste]}" alt="${SITE.naam}">
      <span class="label">${SITE.shuffleWoord}</span>
    </figure>
  `;
  const img = podium.querySelector("img");
  let volgende = willekeurigeFoto();
  laadVooruit(SITE.fotos[volgende]);

  podium.querySelector(".foto").addEventListener("click", () => {
    wisselFoto(img, SITE.fotos[volgende]);
    volgende = willekeurigeFoto();
    laadVooruit(SITE.fotos[volgende]);
  });
}

// ---------- Pagina: lijst met projecten ----------
function toonProjecten() {
  bouwBalk("projecten");
  const items = SITE.projecten.map((p, i) => `
    <li><a href="#project/${i + 1}">
      <span>${p.titel}</span><span class="aantal">${p.soort === "collage" ? p.aantal : p.fotos.length}</span>
    </a></li>
  `).join("");
  podium.innerHTML = `
    <div class="kader"><div class="kader-inhoud">
      <ul class="lijst">${items}</ul>
    </div></div>
  `;
}

// ---------- Pagina: één project ----------
let fotoNummer = 0;

function toonProject(index) {
  const project = SITE.projecten[index];
  if (!project) { location.hash = "#projecten"; return; }
  bouwBalk("projecten");
  if (project.soort === "collage") { toonCollage(project); return; }
  fotoNummer = 0;

  podium.innerHTML = `
    <figure class="foto">
      <img src="${project.fotos[0]}" alt="${project.titel}">
      <span class="label">${SITE.volgendeWoord}</span>
    </figure>
    <div class="onderschrift">
      <a href="#projecten">← ${SITE.menu.projecten}</a>
      <span>${project.titel}</span>
      <span class="teller">1 / ${project.fotos.length}</span>
    </div>
  `;
  const img = podium.querySelector("img");
  const teller = podium.querySelector(".teller");

  function ga(stap) {
    const aantal = project.fotos.length;
    fotoNummer = (fotoNummer + stap + aantal) % aantal;
    wisselFoto(img, project.fotos[fotoNummer]);
    teller.textContent = `${fotoNummer + 1} / ${aantal}`;
    laadVooruit(project.fotos[(fotoNummer + 1) % aantal]);
  }

  laadVooruit(project.fotos[1 % project.fotos.length]);
  podium.querySelector(".foto").addEventListener("click", () => ga(1));
  projectStap = ga;
}

let projectStap = null;

// ---------- Pagina: collage (polaroids) ----------
const PER_PAGINA = 16;
let collageToets = null;

function vulNummerIn(patroon, n) {
  return patroon.replace(/#+/, (m) => (m.length > 1 ? String(n).padStart(m.length, "0") : String(n)));
}

function collageFotos(p) {
  if (p._lijst) return p._lijst;
  const st = p.standaard || {};
  const lijst = [];
  for (let n = 1; n <= p.aantal; n++) {
    const info = (p.info && p.info[n]) || {};
    const groot = p.voorbeeld
      ? `https://picsum.photos/seed/kast${n}/1000/1250`
      : p.map + vulNummerIn(p.bestand, n);
    const klein = p.voorbeeld
      ? `https://picsum.photos/seed/kast${n}/400/500`
      : p.mapKlein ? p.mapKlein + vulNummerIn(p.bestand, n) : groot;
    lijst.push({
      nr: n,
      groot,
      klein,
      titel: info.titel || `${p.naamPerFoto || ""} ${String(n).padStart(3, "0")}`.trim(),
      datum: info.datum || st.datum || "",
      plaats: info.plaats || st.plaats || "",
      tekst: info.tekst || st.tekst || "",
    });
  }
  p._lijst = lijst;
  return lijst;
}

function toonCollage(project) {
  const fotos = collageFotos(project);
  const paginas = Math.ceil(fotos.length / PER_PAGINA);
  let pagina = 0;
  let open = -1;   // nummer van de grote foto, -1 = dicht

  podium.innerHTML = `
    <div class="collage-wand">
      <div class="collage"></div>
      <div class="collage-balk">
        <a href="#projecten">← ${SITE.menu.projecten}</a>
        <span class="collage-titel">${project.titel}</span>
        <span class="collage-blader">
          <button class="c-vorige" aria-label="${SITE.vorigeWoord}">‹</button>
          <span class="c-pagina"></span>
          <button class="c-volgende" aria-label="${SITE.volgendeWoord}">›</button>
        </span>
      </div>
    </div>
  `;
  const grid = podium.querySelector(".collage");
  const paginaTekst = podium.querySelector(".c-pagina");

  // Groot scherm met infovak
  const groot = document.createElement("div");
  groot.className = "kast-groot";
  groot.innerHTML = `
    <div class="kast-groot-inhoud">
      <figure class="kast-foto"><img alt=""></figure>
      <aside class="kast-info">
        <p class="ki-nr"></p>
        <h2 class="ki-titel"></h2>
        <dl>
          <dt>${SITE.datumWoord}</dt><dd class="ki-datum"></dd>
          <dt>${SITE.plaatsWoord}</dt><dd class="ki-plaats"></dd>
        </dl>
        <p class="ki-tekst"></p>
        <div class="ki-knoppen">
          <button class="ki-vorige">‹ ${SITE.vorigeWoord}</button>
          <button class="ki-volgende">${SITE.volgendeWoord} ›</button>
        </div>
        <button class="ki-sluit">${SITE.sluitWoord}</button>
      </aside>
    </div>
  `;
  podium.appendChild(groot);
  const gImg = groot.querySelector("img");

  function tekenPagina() {
    const start = pagina * PER_PAGINA;
    grid.classList.add("weg");
    setTimeout(() => {
      grid.innerHTML = fotos.slice(start, start + PER_PAGINA).map((f, i) => `
        <button class="polaroid" data-i="${start + i}" style="--draai:${((f.nr * 37) % 7) - 3}">
          <span class="pol-foto"><img src="${f.klein}" alt="${f.titel}" loading="lazy"></span>
          <span class="pol-tekst"><span>${f.titel}</span><span>${f.datum}</span></span>
        </button>
      `).join("");
      grid.querySelectorAll(".polaroid").forEach((k) =>
        k.addEventListener("click", () => openGroot(Number(k.dataset.i))));
      paginaTekst.textContent = `${pagina + 1} / ${paginas}`;
      grid.classList.remove("weg");
    }, grid.children.length ? 200 : 0);
  }

  function bladeren(stap) {
    pagina = (pagina + stap + paginas) % paginas;
    tekenPagina();
  }

  function openGroot(i) {
    open = (i + fotos.length) % fotos.length;
    const f = fotos[open];
    gImg.classList.add("weg");
    gImg.onload = () => gImg.classList.remove("weg");
    gImg.src = f.groot;
    gImg.alt = f.titel;
    groot.querySelector(".ki-nr").textContent =
      `${String(f.nr).padStart(3, "0")} / ${String(fotos.length).padStart(3, "0")}`;
    groot.querySelector(".ki-titel").textContent = f.titel;
    groot.querySelector(".ki-datum").textContent = f.datum || "–";
    groot.querySelector(".ki-plaats").textContent = f.plaats || "–";
    groot.querySelector(".ki-tekst").textContent = f.tekst;
    groot.classList.add("open");
    laadVooruit(fotos[(open + 1) % fotos.length].groot);
  }

  function sluitGroot() {
    groot.classList.remove("open");
    // Spring naar de pagina van de laatste foto die je bekeek
    const p = Math.floor(open / PER_PAGINA);
    open = -1;
    if (p !== pagina) { pagina = p; tekenPagina(); }
  }

  podium.querySelector(".c-vorige").addEventListener("click", () => bladeren(-1));
  podium.querySelector(".c-volgende").addEventListener("click", () => bladeren(1));
  groot.querySelector(".ki-vorige").addEventListener("click", () => openGroot(open - 1));
  groot.querySelector(".ki-volgende").addEventListener("click", () => openGroot(open + 1));
  groot.querySelector(".ki-sluit").addEventListener("click", sluitGroot);
  groot.addEventListener("click", (e) => {
    if (e.target === groot || e.target.classList.contains("kast-groot-inhoud")) sluitGroot();
  });

  // Vegen op de telefoon
  let startX = 0;
  const veeg = (doel, links, rechts) => {
    doel.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
    doel.addEventListener("touchend", (e) => {
      const d = e.changedTouches[0].clientX - startX;
      if (Math.abs(d) > 50) (d < 0 ? links : rechts)();
    });
  };
  veeg(groot, () => openGroot(open + 1), () => openGroot(open - 1));

  collageToets = (e) => {
    if (open >= 0) {
      if (e.key === "ArrowRight") openGroot(open + 1);
      if (e.key === "ArrowLeft") openGroot(open - 1);
      if (e.key === "Escape") sluitGroot();
    } else {
      if (e.key === "ArrowRight") bladeren(1);
      if (e.key === "ArrowLeft") bladeren(-1);
      if (e.key === "Escape") location.hash = "#projecten";
    }
  };

  tekenPagina();
}

// ---------- Pagina: film ----------
function vimeoAdres(link) {
  // Haalt het nummer (en de geheime code van een verborgen video) uit de link
  const m = String(link).match(/(\d{5,})(?:\/([a-zA-Z0-9]+))?/);
  if (!m) return "";
  let adres = `https://player.vimeo.com/video/${m[1]}?title=0&byline=0&portrait=0&dnt=1`;
  if (m[2]) adres += `&h=${m[2]}`;
  return adres;
}

// Vraagt bij Vimeo op hoe breed en hoog een video is (16:9, 4:3, ...)
const filmFormaat = {};

function haalFormaat(f) {
  if (f.formaat) return Promise.resolve(f.formaat);
  if (filmFormaat[f.vimeo]) return Promise.resolve(filmFormaat[f.vimeo]);
  const url = "https://vimeo.com/api/oembed.json?url=" + encodeURIComponent(f.vimeo);
  return fetch(url)
    .then((r) => r.json())
    .then((d) => {
      const formaat = d.width && d.height ? `${d.width} / ${d.height}` : "16 / 9";
      filmFormaat[f.vimeo] = formaat;
      return formaat;
    })
    .catch(() => "16 / 9");
}

function zetFormaat(scherm, formaat) {
  scherm.style.aspectRatio = formaat;
}

// Alle blokken even hoog. Een 4:3-blok houdt zijn oude maat
// (een derde van het kader), bredere video's worden breder.
function maatFilms(formaten) {
  const films = podium.querySelector(".films");
  if (!films) return;
  const vw = window.innerWidth;
  const tussen = 24;
  const kader = Math.min(vw * 0.62, 900);
  const gewoon = ((kader - tussen * 2) / 3) * (3 / 4);
  const verhoudingen = formaten.map((f) => { const [b, h] = f.split("/").map(Number); return b / h; });
  const totaal = verhoudingen.reduce((x, y) => x + y, 0);
  const maxHoog = (vw * 0.94 - tussen * (formaten.length - 1)) / totaal;
  films.style.setProperty("--film-hoog", Math.min(gewoon, maxHoog) + "px");
}

let filmFormaten = [];
window.addEventListener("resize", () => { if (filmFormaten.length) maatFilms(filmFormaten); });

function toonFilm() {
  bouwBalk("film");
  const blokken = SITE.films.map((f, i) => `
    <figure class="film" data-nr="${i}">
      <div class="film-scherm">
        <iframe src="${vimeoAdres(f.vimeo)}" title="${f.titel}" tabindex="-1"
          allow="autoplay; fullscreen; picture-in-picture" loading="lazy"></iframe>
        <button class="film-klik" aria-label="${SITE.speelWoord} ${f.titel}">
          <span class="label">${SITE.speelWoord}</span>
        </button>
      </div>
      <figcaption>${f.titel}</figcaption>
    </figure>
  `).join("");
  podium.innerHTML = `<div class="films">${blokken}</div>`;
  filmFormaten = SITE.films.map(() => "16 / 9");
  maatFilms(filmFormaten);
  Promise.all(SITE.films.map(haalFormaat)).then((formaten) => {
    filmFormaten = formaten;
    maatFilms(formaten);
  });

  podium.querySelectorAll(".film").forEach((blok) => {
    const f = SITE.films[blok.dataset.nr];
    haalFormaat(f).then((formaat) => zetFormaat(blok.querySelector(".film-scherm"), formaat));
    blok.querySelector(".film-klik").addEventListener("click", () => {
      openFilm(SITE.films[blok.dataset.nr]);
    });
  });
}

// Groot scherm voor één film
const filmGroot = document.createElement("div");
filmGroot.className = "film-groot";
document.body.appendChild(filmGroot);

function openFilm(f) {
  filmGroot.innerHTML = `
    <div class="film-groot-inhoud">
      <div class="film-scherm">
        <iframe src="${vimeoAdres(f.vimeo)}&autoplay=1" title="${f.titel}"
          allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>
      </div>
      <div class="onderschrift">
        <span>${f.titel}</span>
        <button class="film-sluit">${SITE.sluitWoord}</button>
      </div>
    </div>
  `;
  filmGroot.classList.add("open");
  filmGroot.querySelector(".film-sluit").addEventListener("click", sluitFilm);
  haalFormaat(f).then((formaat) => {
    const inhoud = filmGroot.querySelector(".film-groot-inhoud");
    if (!inhoud) return;
    zetFormaat(inhoud.querySelector(".film-scherm"), formaat);
    // Breedte zo kiezen dat de video ook in de hoogte op het scherm past
    inhoud.style.width = `min(86vw, calc(78vh * ${formaat}))`;
  });
}

function sluitFilm() {
  filmGroot.classList.remove("open");
  // Even wachten tot hij weg is, dan de video stoppen
  setTimeout(() => { if (!filmGroot.classList.contains("open")) filmGroot.innerHTML = ""; }, 300);
}

// Klik naast de video om te sluiten
filmGroot.addEventListener("click", (e) => {
  if (e.target === filmGroot) sluitFilm();
});

// ---------- Pagina: info ----------
function toonInfo() {
  bouwBalk("info");
  const alineas = SITE.info.map((t) => `<p>${t}</p>`).join("");
  podium.innerHTML = `
    <div class="kader"><div class="kader-inhoud info">
      ${alineas}
      <div class="links">
        <a href="mailto:${SITE.email}">${SITE.email}</a>
        <a href="https://instagram.com/${SITE.instagram}" target="_blank" rel="noopener">Instagram</a>
      </div>
    </div></div>
  `;
}

// ---------- Welke pagina laten we zien? ----------
function route() {
  projectStap = null;
  collageToets = null;
  filmFormaten = [];
  sluitFilm();
  const hash = location.hash.replace("#", "");
  if (hash === "info") toonInfo();
  else if (hash === "film") toonFilm();
  else if (hash === "projecten") toonProjecten();
  else if (hash.startsWith("project/")) toonProject(parseInt(hash.split("/")[1], 10) - 1);
  else toonFotos();
}

window.addEventListener("hashchange", route);

// Pijltjestoetsen in een project, Escape terug naar de lijst
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && filmGroot.classList.contains("open")) { sluitFilm(); return; }
  if (collageToets) { collageToets(e); return; }
  if (!projectStap) return;
  if (e.key === "ArrowRight") projectStap(1);
  if (e.key === "ArrowLeft") projectStap(-1);
  if (e.key === "Escape") location.hash = "#projecten";
});

route();
