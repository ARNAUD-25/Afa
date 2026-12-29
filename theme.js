// Choix du thème : "system" (suit le téléphone), "light" ou "dark".
// Le script placé dans le <head> de index.html applique le choix enregistré avant
// l'affichage : il lit la même clé, à garder identique dans les deux fichiers.
const THEME_KEY = "afa-theme";

function getTheme() {
  const applied = document.documentElement.getAttribute("data-theme");
  return applied === "light" || applied === "dark" ? applied : "system";
}

function setTheme(choice) {
  const explicit = choice === "light" || choice === "dark";
  if (explicit) document.documentElement.setAttribute("data-theme", choice);
  else document.documentElement.removeAttribute("data-theme");
  try {
    if (explicit) localStorage.setItem(THEME_KEY, choice);
    else localStorage.removeItem(THEME_KEY);
  } catch (err) {
    // Stockage indisponible (navigation privée) : le choix vaut pour cette visite seulement.
  }
}
