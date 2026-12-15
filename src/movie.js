import { recupererDetailFilm, posterParDefault } from "./omdb.js";

const detailEl = document.querySelector("#film-detail");

function formaterDateDVDFr(dvdStr) {
    if (!dvdStr || dvdStr === "N/A") {
        return "Non disponible";
    }
    const date = new Date(dvdStr);
    if (Number.isNaN(date.getTime())) {
        return dvdStr;
    }
    const jour = String(date.getDate()).padStart(2, "0");
    const mois = String(date.getMonth() + 1).padStart(2, "0");
    const annee = date.getFullYear();
    return `${jour}/${mois}/${annee}`;
}

async function afficherDetail() {
    if (!detailEl) return
    const params = new URL(window.location.href)
    const imdbID = params.searchParams.get("i")

    if (!imdbID) {
        detailEl.textContent = "Aucun film sélectionné. Passe par l'accueil ou la recherche.";
        return;
    }

    const film = await recupererDetailFilm(imdbID)
    if (!film) {
        detailEl.textContent = "Impossible de charger les détails de ce film.";
        return
    }

    detailEl.innerHTML = "";

    const titre = document.createElement("h2");
    titre.textContent = `${film.Title} (${film.Year})`;

    const img = document.createElement("img");
    img.src = film.Poster && film.Poster !== "N/A" ? film.Poster : posterParDefault;
    img.alt = `Poster de ${film.Title}`;
    img.width = 220;

    const resume = document.createElement("p");
    resume.innerHTML = `<strong>Résumé :</strong> ${film.Plot && film.Plot !== "N/A" ? film.Plot : "Non disponible"}`;

    const genre = document.createElement("p");
    genre.innerHTML = `<strong>Genre :</strong> ${film.Genre && film.Genre !== "N/A" ? film.Genre : "Non disponible"}`;

    const acteurs = document.createElement("p");
    acteurs.innerHTML = `<strong>Acteurs :</strong> ${film.Actors && film.Actors !== "N/A" ? film.Actors : "Non disponible"}`;

    // Bonus : notes obtenues
    const notesTitre = document.createElement("h3");
    notesTitre.textContent = "Notes";
    const notesListe = document.createElement("ul");

    if (Array.isArray(film.Ratings) && film.Ratings.length > 0) {
        for (const r of film.Ratings) {
            const li = document.createElement("li");
            li.textContent = `${r.Source} : ${r.Value}`;
            notesListe.append(li);
        }
    } else {
        const li = document.createElement("li");
        li.textContent = "Aucune note disponible";
        notesListe.append(li);
    }

    // Bonus : date de sortie DVD au format jj/mm/aaaa
    const dvd = document.createElement("p");
    dvd.innerHTML = `<strong>Sortie DVD :</strong> ${formaterDateDVDFr(film.DVD)}`;

    detailEl.append(titre, img, resume, genre, acteurs, dvd, notesTitre, notesListe);
}

afficherDetail();