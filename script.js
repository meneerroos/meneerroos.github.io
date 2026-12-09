/* =========================================================
   JOUW FOTO'S
   Pas alleen dit lijstje aan.

   - titel:  de naam van de serie
   - omslag: de foto die in het grid staat
   - fotos:  alle foto's die je ziet als je erop klikt
   - lichteTekst: zet op true als de foto donker is,
                  dan wordt de titel wit

   Nu staan er voorbeeldfoto's van internet in.
   Vervang ze door je eigen foto's, bijvoorbeeld:
   "fotos/portret/1.webp"
   ========================================================= */

const series = [
  {
    titel: "Serie Een",
    omslag: "https://picsum.photos/seed/een/800/1100",
    fotos: [
      "https://picsum.photos/seed/een/1600/2200",
      "https://picsum.photos/seed/een-2/1600/1100",
      "https://picsum.photos/seed/een-3/1600/2000",
    ],
    lichteTekst: true,
  },
  {
    titel: "Serie Twee",
    omslag: "https://picsum.photos/seed/twee/800/530",
    fotos: [
      "https://picsum.photos/seed/twee/1600/1060",
      "https://picsum.photos/seed/twee-2/1600/2100",
    ],
    lichteTekst: true,
  },
  {
    titel: "Serie Drie",
    omslag: "https://picsum.photos/seed/drie/800/1000",
    fotos: [
      "https://picsum.photos/seed/drie/1600/2000",
      "https://picsum.photos/seed/drie-2/1600/1100",
    ],
    lichteTekst: true,
  },
  {
    titel: "Serie Vier",
    omslag: "https://picsum.photos/seed/vier/800/1150",
    fotos: [
      "https://picsum.photos/seed/vier/1600/2300",
      "https://picsum.photos/seed/vier-2/1600/1100",
    ],
    lichteTekst: true,
  },
  {
    titel: "Serie Vijf",
    omslag: "https://picsum.photos/seed/vijf/800/650",
    fotos: [
      "https://picsum.photos/seed/vijf/1600/1300",
    ],
    lichteTekst: true,
  },
  {
    titel: "Serie Zes",
    omslag: "https://picsum.photos/seed/zes/800/1050",
    fotos: [
      "https://picsum.photos/seed/zes/1600/2100",
      "https://picsum.photos/seed/zes-2/1600/1100",
    ],
    lichteTekst: true,
  },
];

/* Woord onder elke titel in het grid */
const onderschrift = "Galerij";


/* =========================================================
   Hieronder hoef je niets aan te passen
   ========================================================= */

// Grid vullen
const grid = document.querySelector(".grid");

series.forEach((serie, index) => {
  const kaart = document.createElement("a");
  kaart.className = "kaart" + (serie.lichteTekst ? " licht" : "");
  kaart.href = "#";
  kaart.innerHTML = `
    <img src="${serie.omslag}" alt="${serie.titel}" loading="lazy">
    <div class="kaart-tekst">
      <h3>${serie.titel}</h3>
      <p>${onderschrift}</p>
    </div>
  `;
  kaart.addEventListener("click", (e) => {
    e.preventDefault();
    openLightbox(index);
  });
  grid.appendChild(kaart);
});

// Lightbox
const lightbox = document.querySelector(".lightbox");
const lbFoto = lightbox.querySelector("img");
const lbTitel = lightbox.querySelector(".lb-titel");
const lbTeller = lightbox.querySelector(".lb-teller");

let huidigeSerie = 0;
let huidigeFoto = 0;

function toonFoto() {
  const serie = series[huidigeSerie];
  lbFoto.src = serie.fotos[huidigeFoto];
  lbFoto.alt = serie.titel;
  lbTitel.textContent = serie.titel;
  lbTeller.textContent = `${huidigeFoto + 1} / ${serie.fotos.length}`;
}

function openLightbox(index) {
  huidigeSerie = index;
  huidigeFoto = 0;
  toonFoto();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function sluitLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function volgende() {
  const aantal = series[huidigeSerie].fotos.length;
  huidigeFoto = (huidigeFoto + 1) % aantal;
  toonFoto();
}

function vorige() {
  const aantal = series[huidigeSerie].fotos.length;
  huidigeFoto = (huidigeFoto - 1 + aantal) % aantal;
  toonFoto();
}

lightbox.querySelector(".lb-sluit").addEventListener("click", sluitLightbox);
lightbox.querySelector(".lb-volgende").addEventListener("click", volgende);
lightbox.querySelector(".lb-vorige").addEventListener("click", vorige);

// Klik naast de foto om te sluiten
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) sluitLightbox();
});

// Toetsenbord: pijltjes en Escape
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") sluitLightbox();
  if (e.key === "ArrowRight") volgende();
  if (e.key === "ArrowLeft") vorige();
});

// Vegen op de telefoon
let startX = 0;
lightbox.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
}, { passive: true });

lightbox.addEventListener("touchend", (e) => {
  const verschil = e.changedTouches[0].clientX - startX;
  if (Math.abs(verschil) > 50) {
    verschil < 0 ? volgende() : vorige();
  }
});

// Menu op de telefoon
const menuKnop = document.querySelector(".menu-knop");
const menu = document.querySelector(".menu");

menuKnop.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuKnop.setAttribute("aria-expanded", open);
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuKnop.setAttribute("aria-expanded", "false");
  });
});

// Jaartal in de footer
document.getElementById("jaar").textContent = new Date().getFullYear();
