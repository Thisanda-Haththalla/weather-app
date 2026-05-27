const apiKey = "1cdc786dd7cb412990779c8edf0e54cf";

async function getWeather() {
  const city = document.getElementById("cityInput").value;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  const response = await fetch(url);
  const data = await response.json();

  document.getElementById("weatherResult").innerHTML = `
    <h3>${data.name}</h3>
    <p>Temperature: ${data.main.temp}°C</p>
    <p>Weather: ${data.weather[0].description}</p>
    <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
  `;

  // Load forecast
  getForecast(city);
}


async function getForecast(city) {
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

  const response = await fetch(url);
  const data = await response.json();

  // Filter forecast to one reading per day (12:00)
  const daily = data.list.filter(item => item.dt_txt.includes("12:00:00"));

  let forecastHTML = "<h3>5 Day Forecast</h3><div class='forecast-container'>";

  daily.forEach(day => {
    const date = new Date(day.dt_txt);
    const weekday = date.toLocaleDateString("en-US", { weekday: "short" });

    forecastHTML += `
      <div class="forecast-card">
        <p>${weekday}</p>
        <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">
        <p>${Math.round(day.main.temp)}°C</p>
      </div>
    `;
  });

  forecastHTML += "</div>";

  document.getElementById("forecast").innerHTML = forecastHTML;
}

