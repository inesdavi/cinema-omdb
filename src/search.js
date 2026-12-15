import { chercherFilms, creerElementFilm } from "./omdb.js";

const form = document.querySelector("#recherche-form");
const inputTitre = document.querySelector("#recherche-input");
const inputAnnee = document.querySelector("#annee-input");
const listeFilms = document.querySelector("#liste-films");
const statusEl = document.querySelector("#recherche-status");
const resultatEl = document.querySelector("#recherche-resultat");

// Bouton "Charger plus" créé dynamiquement s'il n'est pas déjà dans search.html
const btnChargerPlus = document.createElement("button");
btnChargerPlus.type = "button";
btnChargerPlus.textContent = "Charger plus de résultats";
btnChargerPlus.style.display = "none";
if (resultatEl) {
    resultatEl.append(btnChargerPlus);
}

let requeteCourante = "";
let anneeCourante = "";
let pageCourante = 1;
let totalResultats = 0;
let timerRecherche = null;

async function lancerRecherche({ reset = true } = {}) {
    const titre = inputTitre ? inputTitre.value.trim() : "";
    const annee = inputAnnee ? inputAnnee.value.trim() : "";

    if (!titre) {
        requeteCourante = "";
        pageCourante = 1;
        totalResultats = 0;
        if (listeFilms) listeFilms.innerHTML = "";
        if (statusEl) statusEl.textContent = "Tape un titre de film pour lancer la recherche.";
        btnChargerPlus.style.display = "none";
        return;
    }

    if (reset) {
        requeteCourante = titre;
        anneeCourante = annee;
        pageCourante = 1;
        if (listeFilms) listeFilms.innerHTML = "";
    }

    if (statusEl) {
        statusEl.textContent = "Recherche en cours...";
    }

    const { films, total } = await chercherFilms(requeteCourante, {
        page: pageCourante,
        annee: anneeCourante
    });
    totalResultats = total;

    if (films.length === 0 && pageCourante === 1) {
        if (statusEl) statusEl.textContent = `Aucun résultat pour "${requeteCourante}".`;
        btnChargerPlus.style.display = "none";
        return;
    }

    for (const film of films) {
        const li = creerElementFilm(film, { tag: "li" });
        listeFilms.append(li);
    }

    const nbAffiches = listeFilms.querySelectorAll("li").length;
    if (statusEl) {
        statusEl.textContent = `${nbAffiches} résultat(s) affiché(s) sur ${totalResultats}.`;
    }

    btnChargerPlus.style.display = nbAffiches < totalResultats ? "inline-block" : "none";
}

// Empêche strictement le rechargement de la page à la soumission
if (form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        lancerRecherche({ reset: true });
    });
}

// Recherche en temps réel avec un léger délai (debounce) pour éviter trop d'appels API
if (inputTitre) {
    inputTitre.addEventListener("input", () => {
        clearTimeout(timerRecherche);
        timerRecherche = setTimeout(() => {
            lancerRecherche({ reset: true });
        }, 350);
    });
}

if (inputAnnee) {
    inputAnnee.addEventListener("input", () => {
        clearTimeout(timerRecherche);
        timerRecherche = setTimeout(() => {
            lancerRecherche({ reset: true });
        }, 350);
    });
}

btnChargerPlus.addEventListener("click", () => {
    pageCourante += 1;
    lancerRecherche({ reset: false });
});