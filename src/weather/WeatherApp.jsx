import React, { useState } from "react";
import humidityIcon from "../assets/humidity.png";
import windIcon from "../assets/wind.png";

const WeatherApp = () => {
  const Api_Key = "94763e157261b9b083e782cdd5bb12f2";

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");  

  const searchWeather = async () => {
    if (!city) {
      setError("Enter the city name");
      setWeather(null);
      return;
    }

    try {
      const res = await fetch(
        `https:api.openweathermap.org/data/2.5/weather?q=${city}&appid=${Api_Key}&units=metric`
      );

      const data = await res.json();

      if (data.cod === "404") {
        setError("City not found");
        setWeather(null);
      } else {
        setWeather(data);
        setError("");
      }
    } catch (err) {
      setError("Something went wrong");
      setWeather(null);
    }
  };

  const getDayName = () => {
    const day = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    return day[new Date().getDay()];
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-t from-blue-200 to-blue-500 p-4">
      <div className="rounded-2xl p-6 flex flex-col bg-transparent w-full sm:w-96 max-w-sm shadow-xl h-[550px] justify-around">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Enter city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-1 p-2 rounded-2xl bg-white outline-none text-sm sm:text-base"
          />
          <button
            onClick={searchWeather}
            type="button"
            className="bg-yellow-200 px-4 py-2 rounded-2xl cursor-pointer hover:bg-yellow-300 hover:scale-105 transition-all duration-200 text-sm sm:text-base"
          >
            Search
          </button>
        </div>

        {error && <p className="text-red-500 text-xl mt-2">{error}</p>}
        

        {weather && (
          <>
            <div className="text-center mt-6">
              <p className="text-lg font-semibold">{getDayName()}</p>
              <p className="text-sm opacity-80">
                {new Date(weather.dt * 1000).toLocaleDateString()}
              </p>
              <p className="text-md font-bold mt-1">{weather.name}</p>
            </div>

            <div className="flex flex-col items-center mt-3">
              <div className="w-20 h-20">
                   <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="Weather Icon"
            className="mx-auto"
          />
              </div>
              <p className="text-3xl font-bold mt-2 drop-shadow-md">
                {weather.main.temp}°C
              </p>
              {/* {console.log(weather.main.temp)} */}
              <p className="text-xl">{weather.weather[0].description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="flex items-center gap-2  p-3 rounded-lg">
                <img src={humidityIcon} alt="humidity" className="w-6 h-6" />
                <p>{weather.main.humidity}%</p>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-lg">
                <img src={windIcon} alt="wind" className="w-6 h-6 " />
                <p>{weather.wind.speed} Km/h</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default WeatherApp