import { meditations } from "./data.js";
import { getFavoris, toggleFavori } from "./storage.js";
import { afficherSection, rendreListe } from "./ui-manager.js";
import { jouerAudio } from "./audio.js";

document.addEventListener("DOMContentLoaded", () => {
  // Navigation
  document.getElementById("nav-accueil").addEventListener("click", () => afficherSection("accueil-dashboard"));
  document.getElementById("nav-meditations").addEventListener("click", () => {
    afficherSection("bibliotheque-meditations");
    rendreListe(meditations, "list-meditations");
  });
  document.getElementById("nav-favoris").addEventListener("click", () => {
    afficherSection("refuge-favoris");
    rendreListe(getFavoris(), "list-favoris");
  });

  // Filtres
  document.getElementById("btn-anxiete").addEventListener("click", () => rendreListe(meditations.filter(m => m.theme === "anxiete"), "list-meditations"));
  document.getElementById("btn-deuil").addEventListener("click", () => rendreListe(meditations.filter(m => m.theme === "deuil"), "list-meditations"));
  document.getElementById("btn-pression").addEventListener("click", () => rendreListe(meditations.filter(m => m.theme === "pression"), "list-meditations"));
  
  document.getElementById("select-humeur").addEventListener("change", (e) => {
    const theme = e.target.value;
    if (theme) rendreListe(meditations.filter(m => m.theme === theme), "list-meditations");
  });

  // Délégation d'événements pour les boutons dynamiques
  document.addEventListener("click", (e) => {
    if (e.target.dataset.id) {
      const id = parseInt(e.target.dataset.id);
      const med = meditations.find(m => m.id === id);
      if (med) {
        afficherSection("lecteur-audio");
        jouerAudio(med);
      }
    }
    
    if (e.target.id === "btn-add-fav") {
      const id = parseInt(e.target.dataset.id);
      const med = meditations.find(m => m.id === id);
      if (med) toggleFavori(med);
    }

    if (e.target.id === "btn-share-wa") {
      const text = encodeURIComponent("Découvre cette méditation biblique : ");
      window.open(`https://wa.me/?text=${text}`, "_blank");
    }
  });

  // Initialisation
  afficherSection("accueil-dashboard");
});
