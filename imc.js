// Récupère la section HTML dans laquelle les résultats seront affichés
const sortie = document.querySelector("#sortie");

// Ajoute le contenu HTML dans la section sortie
function afficher(html) {
  sortie.innerHTML += html;
}

// Calcule l'IMC à partir du poids en kg et de la taille en mètres
function calculateIMC(weight, height) {
  // Vérifie que le poids et la taille sont des nombres valides
  if (!Number.isFinite(weight) || !Number.isFinite(height)) {
    return "Erreur : le poids et la taille doivent être des nombres valides.";
  }

  // Vérifie que le poids et la taille sont supérieurs à zéro
  if (weight <= 0 || height <= 0) {
    return "Erreur : le poids et la taille doivent être supérieurs à zéro.";
  }

  // Calcule l'IMC avec la formule : poids / (taille * taille)
  const imc = weight / (height * height);

  // Arrondit l'IMC à deux chiffres après la virgule
  const imcArrondi = Number(imc.toFixed(2));

  // Détermine la catégorie et la classe CSS correspondante
  if (imcArrondi < 18.5) {
    return {
      imc: imcArrondi,
      categorie: "Insuffisance pondérale",
      classe: "maigreur"
    };
  } else if (imcArrondi < 25) {
    return {
      imc: imcArrondi,
      categorie: "Poids normal",
      classe: "normal"
    };
  } else if (imcArrondi < 30) {
    return {
      imc: imcArrondi,
      categorie: "Surpoids",
      classe: "surpoids"
    };
  } else {
    return {
      imc: imcArrondi,
      categorie: "Obésité",
      classe: "obesite"
    };
  }
}

// Affiche le résultat d'un profil dans la page
function afficherResultat(weight, height) {
  const resultat = calculateIMC(weight, height);

  afficher(`
    <p class="resultat ${resultat.classe}">
      Votre IMC est de <strong>${resultat.imc}</strong> : ${resultat.categorie}
    </p>
  `);
}

// Teste les quatre catégories d'IMC
afficherResultat(45, 1.7); // Insuffisance pondérale
afficherResultat(65, 1.7); // Poids normal
afficherResultat(80, 1.7); // Surpoids
afficherResultat(100, 1.7); // Obésité