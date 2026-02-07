import React from "react";

function CurrentWeather ({weather}){
    return(
        <div className="card">
            <h2>{weather.name}</h2>

            <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt="weather"
            />
            <h1>{weather.main.temp}°C</h1>
            <p>{weather.weather[0].description}</p>
        </div>
    );
}
export default CurrentWeather;