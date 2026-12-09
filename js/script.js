// ===== Fenêtres latérales (Formation, Expériences, Divers) =====
function ouvrir(id) {
  const fenetre = document.getElementById(id);
  if (fenetre) fenetre.showModal();
}

function fermer(id) {
  const fenetre = document.getElementById(id);
  if (!fenetre) return;

  // Pause toute vidéo ouverte dans la fenêtre avant fermeture
  fenetre.querySelectorAll("video").forEach((v) => v.pause());

  // Animation de sortie vers la droite puis fermeture
  fenetre.classList.add("fermeture");
  setTimeout(function () {
    fenetre.close();
    fenetre.classList.remove("fermeture");
  }, 280);
}

document.querySelectorAll("dialog").forEach(function (fenetre) {
  // Fermer en cliquant sur le fond sombre à gauche du tiroir
  fenetre.addEventListener("click", function (e) {
    const zone = fenetre.getBoundingClientRect();
    if (e.clientX < zone.left) {
      fermer(fenetre.id);
    }
  });

  // Fermer avec la touche Échap en gardant l'animation
  fenetre.addEventListener("cancel", function (e) {
    e.preventDefault();
    fermer(fenetre.id);
  });
});

// ===== Onglets Compétences (Humaines / Techniques) =====
function afficherOnglet(id, bouton) {
  document.getElementById("humaines").classList.add("cache");
  document.getElementById("techniques").classList.add("cache");

  const cible = document.getElementById(id);
  cible.classList.remove("cache", "fade-in");
  void cible.offsetWidth;
  cible.classList.add("fade-in");

  document.querySelectorAll(".onglet").forEach(function (b) {
    b.classList.remove("actif");
  });
  bouton.classList.add("actif");
}

// ===== Catégories des compétences techniques =====
function afficherCategorie(id, bouton) {
  document.querySelectorAll(".categorie-bloc").forEach(function (bloc) {
    bloc.classList.add("cache");
  });

  const cible = document.getElementById(id);
  cible.classList.remove("cache", "fade-in");
  void cible.offsetWidth;
  cible.classList.add("fade-in");

  document.querySelectorAll(".categorie").forEach(function (b) {
    b.classList.remove("actif");
  });
  bouton.classList.add("actif");
}

// ===== Carrousel Expériences =====
function defiler(sens) {
  const piste = document.getElementById("piste");
  const carte = piste.querySelector(".experience");
  const largeur = carte.offsetWidth + 20;
  piste.scrollBy({ left: sens * largeur, behavior: "smooth" });
}

// ===== Projets (flèches haut / bas) =====
let projetActuel = 0;

function changerProjet(sens) {
  const projets = document.querySelectorAll(".projet");
  projets[projetActuel].classList.add("cache");

  projetActuel = (projetActuel + sens + projets.length) % projets.length;

  const actif = projets[projetActuel];
  actif.classList.remove("cache", "fade-in");
  void actif.offsetWidth;
  actif.classList.add("fade-in");
}

// ===== Ouverture / fermeture fluide des menus déroulants (<details>) =====
document.querySelectorAll("details").forEach(function (details) {
  const summary = details.querySelector("summary");
  if (!summary) return;

  summary.addEventListener("click", function (e) {
    e.preventDefault();

    if (details.open) {
      const debut = details.offsetHeight + "px";
      const fin = summary.offsetHeight + 28 + "px";
      const anim = details.animate(
        { height: [debut, fin] },
        { duration: 200, easing: "ease-out" }
      );
      anim.onfinish = function () {
        details.open = false;
      };
    } else {
      const debut = details.offsetHeight + "px";
      details.open = true;
      const fin = details.offsetHeight + "px";
      details.animate(
        { height: [debut, fin] },
        { duration: 240, easing: "ease-out" }
      );
    }
  });
});

// ===== Animations au défilement, barre de lecture et menu actif =====
document.addEventListener("DOMContentLoaded", function () {
  const elements = document.querySelectorAll("section, .carte");
  elements.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  elements.forEach((el) => observer.observe(el));

  const progressBar = document.querySelector(".scroll-progress");
  const nav = document.querySelector("nav");
  const sections = document.querySelectorAll("main section[id]");
  const liens = document.querySelectorAll("nav ul a");

  window.addEventListener("scroll", function () {
    // Barre de progression en haut
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      progressBar.style.width = pct + "%";
    }

    // Ombre renforcée sur le menu au scroll
    if (nav) {
      nav.classList.toggle("scrolled", window.scrollY > 20);
    }

    // Lien actif selon la section affichée
    let courante = "";
    sections.forEach(function (sec) {
      if (window.scrollY >= sec.offsetTop - 160) {
        courante = sec.getAttribute("id");
      }
    });

    liens.forEach(function (lien) {
      lien.classList.toggle("active-link", lien.getAttribute("href") === "#" + courante);
    });
  });

  // Menu burger mobile
  const burger = document.querySelector(".menu-burger");
  const menu = document.querySelector("nav ul");
  if (burger && menu) {
    burger.addEventListener("click", function () {
      menu.classList.toggle("ouvert");
    });

    liens.forEach(function (lien) {
      lien.addEventListener("click", function () {
        menu.classList.remove("ouvert");
      });
    });
  }
});
