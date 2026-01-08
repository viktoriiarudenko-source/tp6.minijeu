// Sélection des éléments
const bouton = document.getElementById("btnCouleur");
const codeCouleur = document.getElementById("codeCouleur");

// Fonction pour générer une couleur aléatoire
function genererCouleur() {
  const lettres = "0123456789ABCDEF";
  let couleur = "#";

  for (let i = 0; i < 6; i++) {
    couleur += lettres[Math.floor(Math.random() * 16)];
  }

  return couleur;
}

// Au clic sur le bouton
bouton.addEventListener("click", function () {

  // Générer une couleur
  const nouvelleCouleur = genererCouleur();

  // Changer le fond
  document.body.style.backgroundColor = nouvelleCouleur;

  // Afficher le code couleur
  codeCouleur.textContent = nouvelleCouleur;
});