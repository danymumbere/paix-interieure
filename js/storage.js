export const getFavoris = () => {
  try {
    return JSON.parse(localStorage.getItem("favoris")) || [];
  } catch (e) {
    return [];
  }
};

export const toggleFavori = (meditation) => {
  let favoris = getFavoris();
  const index = favoris.findIndex(f => f.id === meditation.id);
  if (index > -1) {
    favoris.splice(index, 1);
  } else {
    favoris.push(meditation);
  }
  localStorage.setItem("favoris", JSON.stringify(favoris));
  return favoris;
};
