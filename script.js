const apiKey = "4476f8b0a242a4811af4247e081d8b88";

function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            if (data.cod !== 200) {
                alert("City not found!");
                return;
            }

            document.getElementById("city").innerText =
                `${data.name}, ${data.sys.country}`;

            document.getElementById("condition").innerText =
                data.weather[0].main;

            document.getElementById("temp").innerText =
                `🌡 Temperature: ${data.main.temp} °C`;

            document.getElementById("feels").innerText =
                `🤍 Feels like: ${data.main.feels_like} °C`;

            document.getElementById("humidity").innerText =
                `💧 Humidity: ${data.main.humidity}%`;

            document.getElementById("icon").src =
                `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

            document.getElementById("minmax").innerText =
                `⬇ Min: ${data.main.temp_min}°C | ⬆ Max: ${data.main.temp_max}°C`;

            document.getElementById("wind").innerText =
                `🌬 Wind: ${data.wind.speed} m/s`;

            document.getElementById("pressure").innerText =
                ` Pressure: ${data.main.pressure} hPa`;

            const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString();
            const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString();

            document.getElementById("sun").innerText =
                `🌅 ${sunrise} | 🌇 ${sunset}`;
        })
        .catch(err => {
            alert("Something went wrong");
            console.error(err);
        });
}

/* ENTER KEY SUPPORT */
document.getElementById("cityInput").addEventListener("keyup", function (e) {
    if (e.key === "Enter") {
        getWeather();
    }
});