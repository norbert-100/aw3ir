
const API_KEY ="f015daa163fad2b53cdaea6c81ca10e0";
var app;

window.onload = function () {

  app = new Vue({

    el: "#weatherApp",

    // DONNEES
    data: {

      loaded: false,

      formCityName: "",

      message: "",

      messageForm: "",

      cityList: [
        {
          name: "Paris"
        }
      ],

      cityWeather: null,

      cityWeatherLoading: false

    },

    // PROPRIETES CALCULEES
    computed: {

      cityWheaterDate: function () {

        if (this.cityWeather !== null) {

          var date = new Date(this.cityWeather.dt * 1000);

          var minutes = date.getMinutes() < 10
            ? "0" + date.getMinutes()
            : date.getMinutes();

          return date.getHours() + ":" + minutes;

        } else {
          return "";
        }

      },

      cityWheaterSunrise: function () {

        if (this.cityWeather !== null) {

          var date = new Date(this.cityWeather.sys.sunrise * 1000);

          var minutes = date.getMinutes() < 10
            ? "0" + date.getMinutes()
            : date.getMinutes();

          return date.getHours() + ":" + minutes;

        } else {
          return "";
        }

      },

      cityWheaterSunset: function () {

        if (this.cityWeather !== null) {

          var date = new Date(this.cityWeather.sys.sunset * 1000);

          var minutes = date.getMinutes() < 10
            ? "0" + date.getMinutes()
            : date.getMinutes();

          return date.getHours() + ":" + minutes;

        } else {
          return "";
        }

      },

      // Calcul de la zone d'affichage OpenStreetMap
      openStreetMapArea: function () {

        if (this.cityWeather !== null) {

          const zoom = 8;
          const delta = 0.05 / Math.pow(2, zoom - 10);

          const bboxEdges = {

            south: this.cityWeather.coord.lat - delta,
            north: this.cityWeather.coord.lat + delta,
            west: this.cityWeather.coord.lon - delta,
            east: this.cityWeather.coord.lon + delta

          };

          return `${bboxEdges.west}%2C${bboxEdges.south}%2C${bboxEdges.east}%2C${bboxEdges.north}`;

        } else {
          return "";
        }

      }

    },

    // INITIALISATION
    mounted: function () {

      this.loaded = true;

      this.readData();

    },

    // METHODES
    methods: {

      // Lecture des données
      readData: function () {

        console.log(
          "JSON.stringify(this.cityList):",
          JSON.stringify(this.cityList)
        );

        console.log(
          "this.loaded:",
          this.loaded
        );

      },

      // Vérifier si une ville existe déjà
      isCityExist: function (_cityName) {

        if (
          this.cityList.filter(item =>
            item.name.toUpperCase() == _cityName.toUpperCase()
          ).length > 0
        ) {
          return true;
        } else {
          return false;
        }

      },

      // Ajouter une ville
      addCity: function (event) {

        event.preventDefault();

        var cityName = this.formCityName.trim();

        if (cityName === "") {
          return;
        }

        if (this.isCityExist(cityName)) {

          this.messageForm = "Cette ville existe déjà.";

        } else {

          this.cityList.push({
            name: cityName
          });

          this.messageForm = "";

          this.formCityName = "";

        }

      },

      // Supprimer une ville
      remove: function (_city) {

        this.cityList = this.cityList.filter(
          item => item.name != _city.name
        );

      },

      // Récupérer la météo
      meteo: function (_city) {

        var self = this;

        self.cityWeatherLoading = true;

        self.cityWeather = null;

        self.message = "";

        var url =
          "https://api.openweathermap.org/data/2.5/weather?q=" +
          encodeURIComponent(_city.name) +
          "&units=metric&lang=fr&appid=" +
          API_KEY;

        console.log(
          "Appel météo :",
          url.replace(API_KEY, "CLE_MASQUEE")
        );

        fetch(url)

          .then(function (response) {
            return response.json();
          })

          .then(function (json) {

            console.log("Réponse API :", json);

            self.cityWeatherLoading = false;

            if (json.cod == 200) {

              self.cityWeather = json;

              self.message = "";

            } else {

              self.cityWeather = null;

              self.message =
                "Météo introuvable pour " +
                _city.name +
                " : " +
                json.message;

            }

          })

          .catch(function (error) {

            self.cityWeatherLoading = false;

            self.cityWeather = null;

            self.message =
              "Erreur de connexion à OpenWeatherMap.";

            console.error("Erreur fetch :", error);

          });

      }

    }

  });

};
