import React, {useState} from "react";

function SearchBar({fetchWeather }){
    const [city , setCity] = useState("");

    return(
        <div className="search">
            <input
                type="text"
                placeholder="Enter CityName"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && fetchWeather(city)}
            />
            <button onClick={() => fetchWeather(city)} >Search</button>

        </div>
    );
}

export default SearchBar;