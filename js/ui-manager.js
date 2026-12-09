export const afficherSection = (idSection) => {
  document.querySelectorAll("section").forEach(s => s.classList.remove("active"));
  const section = document.getElementById(idSection);
  if (section) section.classList.add("active");
};

export const rendreListe = (meditations, conteneurId) => {
  const conteneur = document.getElementById(conteneurId);
  conteneur.innerHTML = "";
  meditations.forEach(m => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${m.titre}</strong> - ${m.ref} <button data-id="${m.id}">Lire</button>`;
    conteneur.appendChild(li);
  });
};
