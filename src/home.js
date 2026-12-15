import { chercherFilms, recupererDetailFilm, creerElementFilm } from "./omdb.js";

const tendanceEl = document.querySelector("#tendance");
const films2024El = document.querySelector("#films-2024");
const btnPlus = document.querySelector("#plus");

// Sélection de films mis en avant ("tendance")
const titresTendance = ["Dune", "Oppenheimer", "Barbie", "Inception"];
let page2024 = 1;

async function afficherTendance() {
    tendanceEl.textContent = "Chargement...";
    tendanceEl.innerHTML = "";

    for (const titre of titresTendance) {
        const { films } = await chercherFilms(titre);
        if (films.length > 0) {
            const premierFilm = films[0];
            const details = await recupererDetailFilm(premierFilm.imdbID);
            const petitResume = details && details.Plot && details.Plot !== "N/A"
                ? `${details.Plot.slice(0, 120)}...`
                : "";

            const carte = creerElementFilm(premierFilm, {
                tag: "article",
                resume: petitResume
            });
            tendanceEl.append(carte);
        }
    }
}

async function chargerFilms2024() {
    if (btnPlus) {
        btnPlus.disabled = true;
    }

    const { films } = await chercherFilms("movie", { page: page2024, annee: "2024" });

    if (films.length === 0 && page2024 === 1) {
        films2024El.textContent = "Aucun film de 2024 trouvé.";
    } else {
        for (const film of films) {
            const carte = creerElementFilm(film, { tag: "article" });
            films2024El.append(carte);
        }
        page2024 += 1;
    }

    if (btnPlus) {
        btnPlus.disabled = false;
    }
}

if (btnPlus) {
    btnPlus.addEventListener("click", chargerFilms2024);
}

afficherTendance();
chargerFilms2024();