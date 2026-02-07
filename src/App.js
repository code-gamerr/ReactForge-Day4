import React, {useState} from "react";
import "./App.css";
import CurrentWeather from "./components/CurrentWeather";
import AirCondition from "./components/AirCondition";
import HourlyForecast from "./components/HourlyForecast";
import WeeklyForecast from "./components/WeeklyForecast";
import SearchBar from "./components/SearchBar";


function App(){
  const[forecast, setForecast] = useState(null);
  const[weather, setWeather] = useState(null);
  // const[error, setError] = useState("");
  const API_KEY = "2a6c782de813a759ac1e2cc710b1e8ce";


  const fetchWeather = async(city) => {
    
    try {
      const current = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=2a6c782de813a759ac1e2cc710b1e8ce&units=metric`
      );
      const CurrentData = await current.json();
      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=2a6c782de813a759ac1e2cc710b1e8ce&units=metric`
      );
      const forecastData = await forecastRes.json();

      setWeather(CurrentData);
      setForecast(forecastData);
    }

    catch (err){
      console.log(err);
    } 
  };

  return(
    <div className="app">
      <SearchBar fetchWeather = {fetchWeather}/>

      {
        weather && (
          <div className="dashboard">
            <div>
              <CurrentWeather weather = {weather} />
              <AirCondition weather = {weather} />
              <HourlyForecast forecast = {forecast} />
            </div>

            <WeeklyForecast forecast ={forecast} />
            </div>
        )
      }
    </div>
  );
}
export default App;
