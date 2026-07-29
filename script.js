const language = document.getElementById("language");

language.addEventListener("change", function () {

    if (language.value === "en") {

        document.getElementById("nav-home").innerHTML = "Home";
        document.getElementById("nav-weather").innerHTML = "Weather";
        document.getElementById("nav-market").innerHTML = "Market Prices";
        document.getElementById("nav-schemes").innerHTML = "Government Schemes";
        document.getElementById("nav-fertilizer").innerHTML = "Fertilizer & Seeds";
        document.getElementById("nav-guide").innerHTML = "Farming Guide";
        document.getElementById("nav-contact").innerHTML = "Contact";


        document.getElementById("hero-title").innerHTML = "🌾 Raita Mitra";

        document.getElementById("hero-tagline").innerHTML =
            "Technology for Farming, Support for Farmers";


        document.getElementById("hero-description").innerHTML =
            "Raita Mitra provides weather information, market prices, government schemes, fertilizer guidance and farming resources in one place.";


        document.getElementById("selection-title").innerHTML =
            "📍 Select Your District and Crop";


        document.getElementById("selection-subtitle").innerHTML =
            "Choose details to get correct farming information.";

    }


    else {


        document.getElementById("nav-home").innerHTML = "ಮುಖಪುಟ";
        document.getElementById("nav-weather").innerHTML = "ಹವಾಮಾನ";
        document.getElementById("nav-market").innerHTML = "ಮಾರುಕಟ್ಟೆ ಬೆಲೆ";
        document.getElementById("nav-schemes").innerHTML = "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು";
        document.getElementById("nav-fertilizer").innerHTML = "ರಸಗೊಬ್ಬರ & ಬೀಜಗಳು";
        document.getElementById("nav-guide").innerHTML = "ಕೃಷಿ ಮಾರ್ಗದರ್ಶಿ";
        document.getElementById("nav-contact").innerHTML = "ಸಂಪರ್ಕ";


        document.getElementById("hero-title").innerHTML =
            "🌾 ರೈತ ಮಿತ್ರ";


        document.getElementById("hero-tagline").innerHTML =
            "ಕೃಷಿಗೆ ತಂತ್ರಜ್ಞಾನ, ರೈತನಿಗೆ ಬೆಂಬಲ";


        document.getElementById("hero-description").innerHTML =
            "ರೈತ ಮಿತ್ರವು ಹವಾಮಾನ ಮಾಹಿತಿ, ಮಾರುಕಟ್ಟೆ ಬೆಲೆ, ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು, ರಸಗೊಬ್ಬರ ಮಾಹಿತಿ ಮತ್ತು ಕೃಷಿ ಮಾರ್ಗದರ್ಶನವನ್ನು ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ ನೀಡುತ್ತದೆ.";


        document.getElementById("selection-title").innerHTML =
            "📍 ನಿಮ್ಮ ಜಿಲ್ಲೆ ಮತ್ತು ಬೆಳೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ";


        document.getElementById("selection-subtitle").innerHTML =
            "ಸರಿಯಾದ ಕೃಷಿ ಮಾಹಿತಿಯನ್ನು ಪಡೆಯಲು ಕೆಳಗಿನ ವಿವರಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.";

    }

});
async function loadWeather() {

    const city = "Shivamogga";

    const url =
        `https://api.open-meteo.com/v1/forecast?latitude=13.9299&longitude=75.5681&current=temperature_2m,relative_humidity_2m,weather_code`;


    try {

        const response = await fetch(url);

        const data = await response.json();


        document.getElementById("temp").innerHTML =
            "🌡️ Temperature: " +
            data.current.temperature_2m + " °C";


        document.getElementById("humidity").innerHTML =
            "💧 Humidity: " +
            data.current.relative_humidity_2m + "%";


        document.getElementById("condition").innerHTML =
            "☁️ Condition: Live Weather";


    }

    catch (error) {

        console.log(error);

    }

}


loadWeather();
function openReport() {

    window.location.href = "result.html";

}