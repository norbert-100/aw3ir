// Demande la localisation à l'utilisateur
function getLocation() {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(
            showPosition,
            showError
        );

    } else {

        document.querySelector("#map").innerHTML =
            "La géolocalisation n'est pas supportée par ce navigateur.";

    }
}


// Affiche la position sur la carte
function showPosition(position) {

    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;

    const zoom = 5;

    const delta = 0.05 / Math.pow(2, zoom - 10);

    const south = latitude - delta;
    const north = latitude + delta;
    const west = longitude - delta;
    const east = longitude + delta;

    const bbox =
        `${west}%2C${south}%2C${east}%2C${north}`;

    const iframeSrc =
        `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${latitude}%2C${longitude}`;

    document.getElementById("map").innerHTML = `
        <iframe
            width="100%"
            height="300"
            frameborder="0"
            scrolling="no"
            src="${iframeSrc}">
        </iframe>
    `;
}


// Gestion des erreurs
function showError(error) {

    switch (error.code) {

        case error.PERMISSION_DENIED:
            document.querySelector("#map").innerHTML =
                "L'utilisateur a refusé la géolocalisation.";
            break;

        case error.POSITION_UNAVAILABLE:
            document.querySelector("#map").innerHTML =
                "Les informations de localisation sont indisponibles.";
            break;

        case error.TIMEOUT:
            document.querySelector("#map").innerHTML =
                "La demande de localisation a expiré.";
            break;

        case error.UNKNOWN_ERROR:
            document.querySelector("#map").innerHTML =
                "Une erreur inconnue est survenue.";
            break;
    }
}