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
    info: "Info",
  },

  // Woorden die je ziet als je over een foto beweegt
  shuffleWoord: "Shuffle",
  volgendeWoord: "Next",

  /* ---------- INFO ---------- */
  // Elke regel tussen aanhalingstekens is een alinea
  info: [
    "Meneer Roos is fotograaf. Schrijf hier een paar zinnen over jezelf.",
    "Wat je fotografeert, waar je werkt en voor wie. Hou het kort.",
  ],
  email: "jouw@email.nl",
  instagram: "meneerroos",   // alleen je gebruikersnaam, zonder @

  /* ---------- FOTO'S ---------- */
  // Losse foto's. Op de startpagina zie je er steeds één.
  // Klik op de foto voor een willekeurige andere.
  // Vervang door je eigen foto's, bijvoorbeeld "fotos/trap.jpg"
  fotos: [
    "https://picsum.photos/seed/roos1/1400/1100",
    "https://picsum.photos/seed/roos2/1100/1400",
    "https://picsum.photos/seed/roos3/1400/1000",
    "https://picsum.photos/seed/roos4/1400/1100",
    "https://picsum.photos/seed/roos5/1000/1300",
    "https://picsum.photos/seed/roos6/1400/950",
  ],

  /* ---------- PROJECTEN ---------- */
  // Elk project heeft een titel en een lijst met foto's
  projecten: [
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
      <span>${p.titel}</span><span class="aantal">${p.fotos.length}</span>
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
  const hash = location.hash.replace("#", "");
  if (hash === "info") toonInfo();
  else if (hash === "projecten") toonProjecten();
  else if (hash.startsWith("project/")) toonProject(parseInt(hash.split("/")[1], 10) - 1);
  else toonFotos();
}

window.addEventListener("hashchange", route);

// Pijltjestoetsen in een project, Escape terug naar de lijst
document.addEventListener("keydown", (e) => {
  if (!projectStap) return;
  if (e.key === "ArrowRight") projectStap(1);
  if (e.key === "ArrowLeft") projectStap(-1);
  if (e.key === "Escape") location.hash = "#projecten";
});

route();
