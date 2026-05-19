<script>

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function () {

    // Récupère le texte saisi
    let input = searchInput.value.toLowerCase().trim();

    // Sélectionne toutes les cartes
    let cards = document.querySelectorAll(".card");

    // Variable pour vérifier si un résultat existe
    let found = false;

    cards.forEach(card => {

        // Nom de l'image en minuscule
        let name = card
            .getAttribute("data-name")
            .toLowerCase();

        /* 
        Vérifie si le texte saisi
        existe dans le nom
        */

        if(name.includes(input)){

            // Affiche l'image
            card.style.display = "block";

            found = true;

        } else {

            // Cache l'image
            card.style.display = "none";

        }

    });

    // Message aucun résultat
    let message = document.getElementById("message");

    if(found){

        message.style.display = "none";

    } else {

        message.style.display = "block"

    }

    /*
    Si le champ est vide,
    tout réapparaît
    */

    if(input === ""){

        cards.forEach(card => {
            card.style.display = "block";
        });

        message.style.display = "none";
    }

});

</script>