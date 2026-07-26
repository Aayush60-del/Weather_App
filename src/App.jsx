import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [place, setPlace] = useState("");
  const [show, setShow] = useState(false);

  const [data, setData] = useState({
    temperature: 0,
    humidity: 0,
    wind: 0
  });

  const [temp, setTemp] = useState(true);
  const [searchPlace, setSearchPlace] = useState("");

  useEffect(() => {
    if (searchPlace === "") {
      return;
    }


    async function weather() {
      try {
        const response = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${searchPlace}&count=1`
        );

        const info = await response.json();

        if (!info.results || info.results.length === 0) {
          console.log("City not found");
          return;
        }

        console.log(info);


        const latitude = info.results[0].latitude;
        const longitude = info.results[0].longitude;

        const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`);

        const weatherData = await weatherRes.json();

        const temperature = weatherData.current.temperature_2m;
        const humidity = weatherData.current.relative_humidity_2m;
        const wind = weatherData.current.wind_speed_10m;

        setData({
          temperature: temperature,
          humidity: humidity,
          wind: wind
        });


        if (temperature < 20) {
          setTemp(false);
        } else {
          setTemp(true);
        }
        setShow(true);

      } catch (error) {
        console.log(error);
      }
    }

    weather();

  }, [searchPlace]);


  return (
    <>
      <div className="app">
        <h1>🌤️ Weather App</h1>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city..."
            value={place}
            onChange={(event) => {
              setPlace(event.target.value);
            }}
          />

          <button
            className="click"
            onClick={() => {
              if (place.trim() === "") {
                return;
              }
              setSearchPlace(place);
            }}
          >
            Search
          </button>
        </div>
        {show && (
          <div className="weather-card">
            <p>📍 {searchPlace}</p>

            <p className="temperature">
              {temp ? "☀️" : "❄️"}
              {data.temperature}°C
            </p>

            <p>💧 Humidity: {data.humidity}%</p>
            <p>💨 Wind: {data.wind} km/h</p>
          </div>
        )}
      </div>
    </>
  );
}

export default App;