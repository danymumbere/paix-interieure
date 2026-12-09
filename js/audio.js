export const jouerAudio = (meditation) => {
  const container = document.getElementById("container-lecteur");
  container.innerHTML = `
    <h3>Lecture : ${meditation.titre}</h3>
    <p>${meditation.texte}</p>
    <div class="progress-bar" style="height: 10px; background: #eee; width: 100%;">
      <div id="progress" style="height: 100%; background: green; width: 0%;"></div>
    </div>
    <button id="btn-play">Pause</button>
    <button id="btn-add-fav" data-id="${meditation.id}">Ajouter aux favoris</button>
    <button id="btn-share-wa">Partager sur WhatsApp</button>
  `;
  
  // Simulation de progression
  let progress = 0;
  const interval = setInterval(() => {
    progress += 10;
    const bar = document.getElementById("progress");
    if (bar) bar.style.width = `${progress}%`;
    if (progress >= 100) clearInterval(interval);
  }, 1000);
};
