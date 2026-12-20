const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

async function getWeather() {
  const city = cityInput.value.trim();

  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  cityName.textContent = "Loading...";

  try {
    // Step 1: Sheher ke naam se uski location lo
    const geoRes = await fetch(
      "https://geocoding-api.open-meteo.com/v1/search?name=" + city + "&count=1"
    );
    const geoData = await geoRes.json();

    if (!geoData.results) {
      cityName.textContent = "City not found";
      return;
    }

    const place = geoData.results[0];

    // Step 2: Us location ka weather lo
    const weatherRes = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=" + place.latitude +
      "&longitude=" + place.longitude +
      "&current=temperature_2m,relative_humidity_2m,wind_speed_10m"
    );
    const weatherData = await weatherRes.json();
    const current = weatherData.current;

    // Step 3: Weather screen pe dikhao
    cityName.textContent = place.name + ", " + place.country;
    temperature.textContent = Math.round(current.temperature_2m) + "°C";
    description.textContent = "Current weather conditions";
    humidity.textContent = current.relative_humidity_2m + "%";
    wind.textContent = current.wind_speed_10m + " km/h";

  } catch (error) {
    cityName.textContent = "Something went wrong";
  }
}

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    getWeather();
  }
});