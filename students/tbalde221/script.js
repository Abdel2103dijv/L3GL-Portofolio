"use strict";

/* ===== À CONFIGURER ===== */
const CONFIG = {
  linkedin: "https://www.linkedin.com/in/thierno-balde-8ab8b63b1",
  github: "https://github.com/tbalde221",
  email: "maildebalde@gmail.com",
  repos: { daara: "", ecommerce: "" }, // URL GitHub de chaque projet
};

const root = document.documentElement;
root.classList.add("js");
const isSet = (value) => Boolean(value) && !value.startsWith("[");
const $ = (selector) => document.querySelector(selector);

/* Liens : actifs seulement une fois renseignés */
function setLink(element, value, prefix = "") {
  if (!isSet(value)) {
    element.setAttribute("aria-disabled", "true");
    element.title = "Lien pas encore configuré";
    return;
  }
  element.href = prefix + value;
  if (!prefix) {
    element.target = "_blank";
    element.rel = "noopener noreferrer";
  }
}
document.querySelectorAll("[data-link]").forEach((el) => {
  const key = el.dataset.link;
  setLink(el, CONFIG[key], key === "email" ? "mailto:" : "");
});
document
  .querySelectorAll("[data-repo]")
  .forEach((el) => setLink(el, CONFIG.repos[el.dataset.repo]));

/* Thème : choix mémorisé, sinon préférence du système */
const themeBtn = $("#theme-btn");
function setTheme(theme) {
  root.dataset.theme = theme;
  themeBtn.textContent = theme === "dark" ? "Thème clair" : "Thème sombre";
}
let saved = null;
try {
  saved = localStorage.getItem("theme");
} catch {
  /* stockage indisponible */
}
setTheme(
  saved ||
    (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"),
);
themeBtn.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  try {
    localStorage.setItem("theme", next);
  } catch {
    /* ignoré */
  }
});

/* Menu mobile */
const menu = $("#menu");
const menuBtn = $("#menu-btn");
function toggleMenu(open) {
  menu.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.textContent = open ? "Fermer" : "Menu";
}
menuBtn.addEventListener("click", () =>
  toggleMenu(!menu.classList.contains("open")),
);
menu.addEventListener("click", (e) => {
  if (e.target.closest("a")) toggleMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("open")) {
    toggleMenu(false);
    menuBtn.focus();
  }
});

/* Apparitions et section active */
if ("IntersectionObserver" in window) {
  const reveal = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          reveal.unobserve(entry.target);
        }
      }),
    { threshold: 0.15 },
  );
  document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));

  const spy = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        menu.querySelectorAll("a").forEach((a) => {
          if (a.hash === "#" + entry.target.id)
            a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      }),
    { rootMargin: "-40% 0px -55% 0px" },
  );
  document.querySelectorAll("main section").forEach((s) => spy.observe(s));
} else {
  document
    .querySelectorAll(".reveal")
    .forEach((el) => el.classList.add("visible"));
}

/* Photo absente : les initiales restent visibles */
const photo = $("#photo");
const hidePhoto = () => {
  photo.hidden = true;
};
photo.addEventListener("error", hidePhoto);
if (photo.complete && !photo.naturalWidth) hidePhoto();

/* Formulaire : ouvre la messagerie, n’envoie rien lui-même */
$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const status = $("#status");
  if (!isSet(CONFIG.email)) {
    status.textContent =
      "Envoi impossible : aucune adresse e-mail n’est encore configurée.";
    return;
  }
  const data = new FormData(e.target);
  const body = `${data.get("message")}\n\n${data.get("nom")} (${data.get("email")})`;
  location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(data.get("sujet"))}&body=${encodeURIComponent(body)}`;
  status.textContent =
    "Votre messagerie devrait s’ouvrir. Il reste à envoyer le message.";
});

$("#year").textContent = new Date().getFullYear();
