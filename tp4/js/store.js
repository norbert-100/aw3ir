/*
store.js
Gestion de la liste des contacts en JSON
*/

var contactStore = (function () {

    // Récupérer les contacts déjà enregistrés
    let contactListString = localStorage.getItem("contactList");

    // Transformer le JSON en tableau
    var contactList = contactListString
        ? JSON.parse(contactListString)
        : [];

    return {

        // Ajouter un contact
        add: function (_name, _firstname, _date, _address, _mail) {

            var contact = {
                name: _name,
                firstname: _firstname,
                date: _date,
                address: _address,
                mail: _mail
            };

            contactList.push(contact);

            // Sauvegarder dans le navigateur
            localStorage.setItem(
                "contactList",
                JSON.stringify(contactList)
            );

            return contactList;
        },

        // Supprimer tous les contacts
        reset: function () {

            localStorage.removeItem("contactList");

            contactList = [];

            return contactList;
        },

        // Récupérer la liste
        getList: function () {

            return contactList;
        }
    };

})();