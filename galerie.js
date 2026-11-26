const lightbox = document.getElementById("lightbox");
const imageAgrandie = document.getElementById("image-agrandie");
const boutonFermer = document.querySelector(".fermer-lightbox");

const boutonPrecedent = document.querySelector(".fleche-lightbox.precedente");
const boutonSuivant = document.querySelector(".fleche-lightbox.suivante");

const photos = document.querySelectorAll(".galerie-huppe img");

let photoActuelle = 0;


// Afficher une photo
function afficherPhoto(index) {
    photoActuelle = (index + photos.length) % photos.length;

    imageAgrandie.src = photos[photoActuelle].src;
    imageAgrandie.alt = photos[photoActuelle].alt;

    lightbox.style.display = "flex";
}


// Cliquer sur une photo de la galerie
photos.forEach((photo, index) => {
    photo.addEventListener("click", function() {
        afficherPhoto(index);
    });
});


// Photo suivante
boutonSuivant.addEventListener("click", function() {
    afficherPhoto(photoActuelle + 1);
});


// Photo précédente
boutonPrecedent.addEventListener("click", function() {
    afficherPhoto(photoActuelle - 1);
});


// Fermer la visionneuse
function fermerLightbox() {
    lightbox.style.display = "none";
}

boutonFermer.addEventListener("click", fermerLightbox);


// Fermer en cliquant à côté de la photo
lightbox.addEventListener("click", function(e) {
    if (e.target === lightbox) {
        fermerLightbox();
    }
});


// Navigation au clavier
document.addEventListener("keydown", function(e) {
    if (lightbox.style.display === "flex") {

        if (e.key === "Escape") {
            fermerLightbox();
        }

        if (e.key === "ArrowRight") {
            afficherPhoto(photoActuelle + 1);
        }

        if (e.key === "ArrowLeft") {
            afficherPhoto(photoActuelle - 1);
        }
    }
});
const videoHuppe = document.querySelector(".video-huppe");
const boutonSon = document.querySelector(".bouton-son");

const barreSon = boutonSon.querySelector(".barre-son");
const ondesSon = boutonSon.querySelector(".ondes-son");

boutonSon.addEventListener("click", function() {

    videoHuppe.muted = !videoHuppe.muted;

    if (videoHuppe.muted) {
        barreSon.style.display = "block";
        ondesSon.style.display = "none";
        boutonSon.setAttribute("aria-label", "Activer le son");
    } else {
        barreSon.style.display = "none";
        ondesSon.style.display = "block";
        boutonSon.setAttribute("aria-label", "Couper le son");
    }

});