import React, { useState } from "react";

function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);

  const API_KEY = "155736d1b20d9dd42a3d1890593fac98";

  const getWeather = async () => {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    const result = await res.json();
    setData(result);
  };

  return (
    <div>
      <input
        placeholder="Enter city"
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>Search</button>

      {data && data.main && (
        <div>
          <h2>{data.name}</h2>
          <p>Temp: {data.main.temp} °C</p>
          <p>{data.weather[0].main}</p>
        </div>
      )}
    </div>
  );
}

export default Weather;
