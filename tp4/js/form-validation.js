window.onload = function () {

    // Afficher les contacts déjà enregistrés
    displayContactList();


    // Compter les caractères
    window.calcNbChar = function (id) {

        const input = document.querySelector("#" + id);

        const countElement = input
            .parentElement
            .parentElement
            .querySelector("[data-count]");

        countElement.textContent =
            input.value.length + " car.";
    };


    // Bouton GPS
    document.querySelector("#gps").addEventListener("click", function (event) {

        event.preventDefault();

        getLocation();

    });


    // Validation du formulaire
    document.querySelector("#contactForm").addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.querySelector("#name").value;
        const firstname = document.querySelector("#firstname").value;
        const birthday = document.querySelector("#birthday").value;
        const address = document.querySelector("#address").value;
        const email = document.querySelector("#email").value;


        // Vérification du nombre de caractères
        if (name.length < 5) {
            alert("Le nom doit contenir au moins 5 caractères.");
            return;
        }

        if (firstname.length < 5) {
            alert("Le prénom doit contenir au moins 5 caractères.");
            return;
        }

        if (address.length < 5) {
            alert("L'adresse doit contenir au moins 5 caractères.");
            return;
        }


        // Vérification de l'adresse mail
        const emailRegex =
            /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        if (!emailRegex.test(email)) {
            alert("Veuillez entrer une adresse mail valide.");
            return;
        }


        // Vérification de la date de naissance
        const birthDate = new Date(birthday);
        const today = new Date();

        if (birthDate.getTime() > today.getTime()) {
            alert("La date de naissance ne peut pas être dans le futur.");
            return;
        }


        // Ajouter le contact
        contactStore.add(
            name,
            firstname,
            birthday,
            address,
            email
        );


        // Afficher la liste
        displayContactList();


        // Réinitialiser le formulaire
        document.querySelector("#contactForm").reset();


        // Remettre les compteurs à zéro
        document.querySelectorAll("[data-count]").forEach(function (element) {
            element.textContent = "0 car.";
        });

        alert("Contact ajouté avec succès.");

    });


    // Bouton Reset
    document.querySelector("#reset").addEventListener("click", function () {

        contactStore.reset();

        displayContactList();

        alert("La liste des contacts a été supprimée.");

    });

};


// Afficher les contacts
function displayContactList() {

    const contactList = contactStore.getList();

    const tbody = document.querySelector("table tbody");

    tbody.innerHTML = "";


    for (const contact of contactList) {

       tbody.innerHTML += `
    <tr>
        <td>${contact.name}</td>
        <td>${contact.firstname}</td>
        <td>${contact.date}</td>

        <td>
            <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}"
               target="_blank">
                ${contact.address}
            </a>
        </td>

        <td>
            <a href="mailto:${contact.mail}">
                ${contact.mail}
            </a>
        </td>
    </tr>
`;
    }
}