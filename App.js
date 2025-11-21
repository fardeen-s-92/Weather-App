const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const apiKey = "cc3def79b4461d728d7d9e98142f5713";

const searchBtn = document.querySelector(".search button");
const searchInput = document.querySelector(".search input");
const weatherIcon = document.querySelector(".weather_icon");

async function apiCall(city) {
  try {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    const data = await response.json();
    console.log(data);

    document.querySelector(".temp").innerHTML =
      Math.floor(data.main.temp) + "°C";
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";

    if (data.weather[0].main == "Clear") {
      weatherIcon.src = "./Assets/clear.png";
    } else if (data.weather[0].main == "Clouds") {
      weatherIcon.src = "./Assets/clouds.png";
    } else if (data.weather[0].main == "Rain") {
      weatherIcon.src = "./Assets/rain.png";
    } else if (data.weather[0].main == "Drizzle") {
      weatherIcon.src = "./Assets/drizzle.png";
    } else if (data.weather[0].main == "Mist") {
      weatherIcon.src = "./Assets/mist.png";
    } else if (data.weather[0].main == "Snow") {
      weatherIcon.src = "./Assets/snow.png";
    }
  } catch (error) {
    console.log("api not work", error);
    document.querySelector(".temp").innerHTML = "00°C";
    document.querySelector(".city").innerHTML = "Please enter a city name!";
    document.querySelector(".humidity").innerHTML = "0%";
    document.querySelector(".wind").innerHTML = "0km/h";
  }
}
// apiCall();

searchBtn.addEventListener("click", () => {
  apiCall(searchInput.value);
});

searchInput.addEventListener("keydown", (e) => {
  if (e.key == "Enter") {
    apiCall(searchInput.value);
  }
});
