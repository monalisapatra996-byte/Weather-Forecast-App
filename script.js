// Weather Data Object

const weatherData = {

    Delhi:{

        temp:"32°C",

        humidity:"70%",

        wind:"10 km/h",

        condition:"Sunny"

    },

    Mumbai:{

        temp:"29°C",

        humidity:"80%",

        wind:"12 km/h",

        condition:"Cloudy"

    },

    Odisha:{

        temp:"18°C",

        humidity:"65%",

        wind:"8 km/h",

        condition:"Rainy"

    }

};


// Search Weather Function

function getWeather(){

    const city =
    document.getElementById(
    "cityInput"
    ).value;


    if(weatherData[city]){

        document
        .getElementById("city")
        .innerText =
        city;


        document
        .getElementById("temperature")
        .innerText =
        weatherData[city].temp;


        document
        .getElementById("humidity")
        .innerText =
        weatherData[city].humidity;


        document
        .getElementById("wind")
        .innerText =
        weatherData[city].wind;


        document
        .getElementById("condition")
        .innerText =
        weatherData[city].condition;

    }

    else{

        alert(
        "City not found!"
        );

    }

}