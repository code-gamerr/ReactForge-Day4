import React from "react";

function AirCondition({weather}){
    return (
        <div className="card">
            <h3>Air Condition</h3>

            <p>Humidity: {weather.main.humidity}%</p>
            <p>Wind: {weather.wind.speed}m/s</p>
            <p>Cloud:{weather.clouds.all}%</p>
            <p>Feels Like: {weather.main.feels_like}°C</p>
        </div>
    );
}

export default AirCondition;