export const cle_API = 'df99e5e7'
export const base_url = "https://www.omdbapi.com/"
export const posterParDefault = "https://via.placeholder.com/180x270?text=Pas+de+poster"
export async function chercherFilms (titre, {page = 1, annee =""} = {}){
    let url = `${base_url}?apikey=${cle_API}&s=${encodeURIComponent(titre)}&page=${page}`
    if (annee) {
        url += `&y=${encodeURIComponent(annee)}`
    }
    try{
        const reponse = await fetch(url)
        const donnees = await reponse.json()
        if(donnees.Reponse === "False"){
            console.log("Aucun film trouvé")
            return { films: [], total: 0 }
        }
        return {
            films: donnees.Search || [],
            total: Number(donnees.totalResults) || 0
        }
    }catch (erreur){
        console.log("Erreur : ", erreur)
        return { films: [], total: 0 }
    }
}
export async function recupererDetailFilm(imdbID) {
    const url = `${base_url}?apikey=${cle_API}&i=${encodeURIComponent(imdbID)}&plot=full`;

    try {
        const reponse = await fetch(url);
        const donnees = await reponse.json();
        if (donnees.Response === "False") {
            return null;
        }
        return donnees;
    } catch (erreur) {
        console.log("Erreur détail :", erreur);
        return null;
    }
}
export function creerElementFilm(film, { tag = "div", resume = "" } = {}) {
    const carte = document.createElement(tag);

    const img = document.createElement("img");
    img.src = film.Poster && film.Poster !== "N/A" ? film.Poster : posterParDefault;
    img.alt = `Poster de ${film.Title}`;
    img.width = 150;

    const titre = document.createElement("p");
    titre.textContent = `${film.Title} (${film.Year})`;

    const lien = document.createElement("a");
    lien.href = `movie.html?i=${encodeURIComponent(film.imdbID)}`;
    lien.textContent = "En savoir plus";

    carte.append(img, titre);

    if (resume) {
        const pResume = document.createElement("p");
        pResume.textContent = resume;
        carte.append(pResume);
    }

    carte.append(lien);
    return carte;
}

