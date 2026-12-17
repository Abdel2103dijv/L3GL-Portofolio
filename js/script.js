"use strict";
// Configuration : collez ici l'URL du dépôt, ex. https://github.com/compte/depot
const CONFIG = { repoUrl: "" };

const $ = (s) => document.querySelector(s);
const texte = (v) => (typeof v === "string" ? v.trim() : "");
const sansAccents = (v) =>
  v
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
const webUrl = (v) => (/^https?:\/\//i.test(texte(v)) ? texte(v) : "");

function el(tag, contenu, attrs = {}) {
  const n = document.createElement(tag); // textContent : aucune injection HTML depuis le JSON
  if (contenu) n.textContent = contenu;
  Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
  return n;
}

let etudiants = [];
let filtre = "";

function avatar(s) {
  const initiales = () =>
    el(
      "div",
      s.name
        .split(/\s+/)
        .map((m) => m[0])
        .join("")
        .slice(0, 2),
      { class: "avatar", "aria-hidden": "true" },
    );
  if (!texte(s.photo)) return initiales();
  const img = el("img", "", {
    class: "avatar",
    src: s.photo,
    alt: `Photo de ${s.name}`,
    loading: "lazy",
  });
  img.onerror = () => img.replaceWith(initiales());
  return img;
}

function carte(s) {
  const c = el("article", "", {
    class: "dossier",
    "data-dossier": texte(s.folder) || "portfolio",
  });
  c.append(avatar(s), el("h3", s.name));
  if (texte(s.description)) c.append(el("p", s.description));
  if (s.skills.length) {
    const ul = el("ul", "", { class: "skills", "aria-label": "Compétences" });
    ul.append(...s.skills.map((k) => el("li", k)));
    c.append(ul);
  }
  const liens = el("div", "", { class: "liens" });
  const chemin = texte(s.portfolio);
  if (/^students\/[\w-]+\//.test(chemin) && !chemin.includes("..")) {
    liens.append(
      el("a", "Voir le portfolio", {
        class: "btn",
        href: chemin,
        target: "_blank",
        rel: "noopener",
        "aria-label": `Voir le portfolio de ${s.name} (nouvel onglet)`,
      }),
    );
  }
  [
    ["GitHub", s.github],
    ["LinkedIn", s.linkedin],
  ].forEach(([nom, url]) => {
    if (webUrl(url))
      liens.append(
        el("a", nom, {
          href: webUrl(url),
          target: "_blank",
          rel: "noopener",
          "aria-label": `${nom} de ${s.name}`,
        }),
      );
  });
  c.append(liens);
  return c;
}

function afficher() {
  const q = sansAccents($("#recherche").value.trim());
  const liste = etudiants.filter(
    (s) =>
      q.split(/\s+/).every((m) => sansAccents(s.name).includes(m)) &&
      (!filtre || s.skills.includes(filtre)),
  );
  $("#grille").replaceChildren(...liste.map(carte));
  $("#statut").textContent = !etudiants.length
    ? "Aucun portfolio pour le moment. Ajoutez le vôtre."
    : !liste.length
      ? "Aucun étudiant ne correspond à cette recherche."
      : `${liste.length} portfolio${liste.length > 1 ? "s" : ""}`;
}

function creerFiltres() {
  const skills = [...new Set(etudiants.flatMap((s) => s.skills))].sort();
  if (!skills.length) return;
  const zone = $("#filtres");
  ["", ...skills].forEach((k) => {
    const b = el("button", k || "Toutes", {
      class: "btn ghost",
      type: "button",
      "aria-pressed": String(!k),
    });
    b.onclick = () => {
      filtre = k;
      zone
        .querySelectorAll("button")
        .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      afficher();
    };
    zone.append(b);
  });
  zone.hidden = false;
}

async function charger() {
  try {
    const r = await fetch("data/students.json", { cache: "no-cache" });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const data = await r.json();
    if (!Array.isArray(data)) throw new Error("Le JSON doit être un tableau");
    etudiants = data
      .filter((s) => s && texte(s.name))
      .map((s) => ({
        ...s,
        name: texte(s.name),
        skills: Array.isArray(s.skills)
          ? s.skills.map(texte).filter(Boolean)
          : [],
      }));
    creerFiltres();
    afficher();
    $("#recherche").addEventListener("input", afficher);
  } catch (e) {
    console.error(e);
    $("#statut").textContent =
      "Impossible de charger la liste. Vérifiez data/students.json et ouvrez le site via un serveur web (pas en double-cliquant sur le fichier).";
  }
}

// Menu mobile
const menu = $("#menu"),
  nav = $("#liens");
function ouvrir(etat) {
  nav.classList.toggle("ouvert", etat);
  menu.setAttribute("aria-expanded", String(etat));
}
menu.onclick = () => ouvrir(!nav.classList.contains("ouvert"));
nav.onclick = (e) => {
  if (e.target.closest("a")) ouvrir(false);
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("ouvert")) {
    ouvrir(false);
    menu.focus();
  }
});

// Thème clair / sombre
const bouton = $("#theme");
const sombre = () =>
  (document.documentElement.dataset.theme ||
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) ===
  "dark";
const libelle = () => {
  bouton.textContent = sombre() ? "Mode clair" : "Mode sombre";
};
bouton.onclick = () => {
  const t = sombre() ? "light" : "dark";
  document.documentElement.dataset.theme = t;
  try {
    localStorage.setItem("theme", t);
  } catch (e) {
    /* stockage indisponible */
  }
  libelle();
};

if (webUrl(CONFIG.repoUrl)) {
  document.querySelectorAll(".repo").forEach((a) => {
    a.href = CONFIG.repoUrl;
    a.hidden = false;
  });
  $(".repo-absent").hidden = true;
}
$("#annee").textContent = new Date().getFullYear();
libelle();
charger();
