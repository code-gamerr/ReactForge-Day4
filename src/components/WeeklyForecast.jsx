import React  from "react";

function WeeklyForecast({ forecast}){
    if (!forecast) return null;

    const daily = forecast.list.filter((item) =>
        item.dt_txt.includes("12:00:00")
    );
    return ( 
        <div className="card weekly">
            <h3>Weekly Forecast</h3>

            {daily.map((day,index) => (
                <div key={index} className="week-item">
                    <p>{new Date(day.dt_txt).toLocaleDateString()}</p>

                    <img 
                        src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
                        alt=""
                    />
                    <p> {Math.round(day.main.temp)}°C</p>
                    </div>
            ))}

        </div>
    );
}   

export default WeeklyForecast;
