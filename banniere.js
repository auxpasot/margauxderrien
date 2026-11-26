
(() => {
    const COULEUR_FOND = "#ECE6DF";

    function initialiserBanniere() {
        const grille = document.getElementById("motif-pixels");
        const motif = window.motifPixels;

        // Vérifier que la bannière et son motif existent
        if (!grille || !Array.isArray(motif)) {
            return;
        }

        // Vérifier les dimensions du motif : 18 lignes × 23 colonnes
        if (
            motif.length !== 18 ||
            !motif.every(ligne =>
                typeof ligne === "string" &&
                ligne.length === 23 &&
                /^[01]+$/.test(ligne)
            )
        ) {
            console.error(
                "Motif invalide : il faut 18 lignes de 23 caractères, composées de 0 et de 1."
            );
            return;
        }

        // Construire la grille de pixels
        grille.replaceChildren();

        motif.forEach(ligne => {
            [...ligne].forEach(casePixel => {
                const pixel = document.createElement("div");

                pixel.classList.add("pixel");

                if (casePixel === "1") {
                    pixel.classList.add("transparent");
                }

                grille.appendChild(pixel);
            });
        });

        // Fonction d'animation réutilisable
        window.animerMotif = function () {
            grille.classList.remove("animating");

            grille.querySelectorAll(".pixel.transparent").forEach(pixel => {
                pixel.style.backgroundColor = COULEUR_FOND;

                const delai = Math.random() * 0.65;
                pixel.style.setProperty("--delai", `${delai}s`);
            });

            // Relancer correctement l'animation
            void grille.offsetWidth;

            grille.classList.add("animating");
        };

        // Animation au chargement de la bannière
        window.animerMotif();
    }

    // Fonctionne que le script soit chargé avant ou après
    // la construction du document HTML
    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initialiserBanniere,
            { once: true }
        );
    } else {
        initialiserBanniere();
    }
})();
    // Bouton de retour à l'accueil
    const boutonAccueil = document.createElement("a");

    boutonAccueil.href = "index.html";
    boutonAccueil.className = "bouton-accueil";
    boutonAccueil.setAttribute("aria-label", "Retour à l'accueil");

    boutonAccueil.innerHTML = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 10L12 3L21 10"></path>
        <path d="M5 9V21H19V9"></path>
        <path d="M10 21V14H14V21"></path>
    </svg>
    `;

    document.body.appendChild(boutonAccueil);
