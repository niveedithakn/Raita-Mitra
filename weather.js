
alert("Weather JS connected");

async function getWeather() {
    async function getWeather() {

        const url =
            "https://api.open-meteo.com/v1/forecast?latitude=13.9299&longitude=75.5681&current=temperature_2m,relative_humidity_2m,weather_code";


        try {

            const response = await fetch(url);

            const data = await response.json();


            document.getElementById("temp").innerHTML =
                "🌡️ Temperature: " +
                data.current.temperature_2m +
                " °C";


            document.getElementById("humidity").innerHTML =
                "💧 Humidity: " +
                data.current.relative_humidity_2m +
                "%";


            document.getElementById("condition").innerHTML =
                "☁️ Condition: Live Weather";


        }


        catch (error) {

            console.log(error);

        }

    }


    getWeather();