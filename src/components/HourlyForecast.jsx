import React from "react";

function HourlyForecast({forecast}){
    if (!forecast) return null;
    
    const hours = forecast.list.slice(0,6);

    return(
        <div className="card">
            <h3>Today's Forecast</h3>

            <div className="hourly">
                {hours.map((item, index) => (
                    <div key= {index}>
                        <p>{item.dt_txt.slice(11,16)}</p>
                        <img
                            src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
                            alt=""
                        />

                        <p>{Math.round(item.main.temp)}°C</p>
                        </div>
                ))}
            </div>
        </div>
    );
}
export default HourlyForecast;