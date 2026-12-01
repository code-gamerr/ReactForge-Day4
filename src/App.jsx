import { useState } from "react";
import "./App.css";
import CurrentWeather from "./components/CurrentWeather";
import AirCondition from "./components/AirCondition";
import HourlyForecast from "./components/HourlyForecast";
import WeeklyForecast from "./components/WeeklyForecast";
import SearchBar from "./components/SearchBar";
import { getWeatherDescription, getWeatherIcon } from "./utils/weatherHelpers";

function App() {
  const [forecast, setForecast] = useState(null);
  const [weather, setWeather] = useState(null);

  const fetchWeather = async (city) => {
    try {
      const geocodingRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
      );
      const geocodingData = await geocodingRes.json();

      if (!geocodingData.results || geocodingData.results.length === 0) {
        console.error("City not found");
        return;
      }

      const { latitude, longitude, name, country } = geocodingData.results[0];

      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,cloud_cover,wind_speed_10m&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
      );
      const weatherData = await weatherRes.json();

      const currentWeather = {
        name: `${name}, ${country}`,
        main: {
          temp: weatherData.current.temperature_2m,
          humidity: weatherData.current.relative_humidity_2m,
          feels_like: weatherData.current.apparent_temperature,
        },
        weather: [
          {
            description: getWeatherDescription(weatherData.current.weather_code),
            icon: getWeatherIcon(weatherData.current.weather_code),
          },
        ],
        wind: {
          speed: weatherData.current.wind_speed_10m,
        },
        clouds: {
          all: weatherData.current.cloud_cover,
        },
      };

      const hourlyForecast = {
        list: weatherData.hourly.time.slice(0, 48).map((time, index) => ({
          dt_txt: time.replace("T", " ").substring(0, 16),
          main: {
            temp: weatherData.hourly.temperature_2m[index],
          },
          weather: [
            {
              icon: getWeatherIcon(weatherData.hourly.weather_code[index]),
            },
          ],
        })),
      };

      setWeather(currentWeather);
      setForecast(hourlyForecast);
    } catch (err) {
      console.error("Error fetching weather:", err);
    }
  };

  return (
    <div className="app">
      <SearchBar fetchWeather={fetchWeather} />

      {weather && (
        <div className="dashboard">
          <div>
            <CurrentWeather weather={weather} />
            <AirCondition weather={weather} />
            <HourlyForecast forecast={forecast} />
          </div>

          <WeeklyForecast forecast={forecast} />
        </div>
      )}
    </div>
  );
}

export default App;
