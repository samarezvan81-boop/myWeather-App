import { useState } from "react";
import Lottie from "lottie-react";
import { getCurrentweather } from "./api/api";
import type { weatherData } from "./types/server";

// import Toast from "./Toast";

import { FaTemperatureLow } from "react-icons/fa";
import { WiHumidity, WiStrongWind, WiBarometer } from "react-icons/wi";
import sunnyAnimation from "./animations/Sunny.json";
import windyAnimation from "./animations/windy icon.json";
import cloudyAnimation from "./animations/Clouds.json";
import snowyAnimation from "./animations/snowy.json";

interface City {
  id: number;
  name: string;
  lat: string;
  lon: string;
}

const cities: City[] = [
  { id: 1, name: "Baku", lat: "40.4093", lon: "49.8671" },
  { id: 3, name: "Mashhad", lat: "36.2972", lon: "59.6067" },
  { id: 4, name: "Isfahan", lat: "32.6539", lon: "51.6660" },
  { id: 5, name: "Chicago", lat: "41.8832", lon: "87.6324" },
  { id: 6, name: "Seattle", lat: "47.6062", lon: "-122.3321" },
  { id: 7, name: "Khuzestan", lat: "31.4360", lon: "49.0413" },
  { id: 8, name: "NewYork", lat: "40.7128", lon: "-74.0060" },
  { id: 9, name: "NewZleand", lat: "40.9006", lon: "174.8860" },
  { id: 10, name: "Alaska", lat: "63.5888", lon: "154.4931" },
];

function App() {
  const [weather, setWeather] = useState<weatherData | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    if (!e.target.value) return;

    const selectedCity: City = JSON.parse(e.target.value);

    getCurrentweather({
      lat: selectedCity.lat,
      lon: selectedCity.lon,
    }).then((res) => setWeather(res));
  };

  const kelvinToCelsius = (k: number): string => (k - 273.15).toFixed(1);

  const getWeatherAnimation = (main: string, tempc: number) => {
    if (tempc <= 0) return snowyAnimation;

    switch (main.toLowerCase()) {
      case "clear":
        return sunnyAnimation;
      case "rain":
      case "drizzle":
      case "thunderstorm":
        return windyAnimation;
      case "clouds":
        return cloudyAnimation;
      default:
        return sunnyAnimation;
    }
  };

  const getBackground = (main: string, tempc: number) => {
    if (tempc <= 0) return "from-white to-blue-300";
    switch (main.toLowerCase()) {
      case "clear":
        return "from-yellow-400 to-orange-500";
      case "clouds":
        return "from-gray-400 to-gray-600";
      case "rain":
      case "drizzle":
        return "from-blue-500 to-blue-700";
      case "thunderstorm":
        return "from-gray-700 to-gray-900";
      case "mist":
      case "fog":
        return "from-gray-300 to-gray-500";
      default:
        return "from-blue-400 to-purple-500";
    }
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-4 bg-gradient-to-r ${
        weather
          ? getBackground(
              weather.weather[0].main,
              parseFloat(kelvinToCelsius(weather.main.temp)),
            )
          : "from-blue-300 to-purple-100"
      }`}
    >
      <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-xl p-6 w-full max-w-md shadow-lg text-gray-900">
        <h1 className="text-3xl font-bold text-center mb-4 text-black ">
          Weather App
        </h1>

        <h2 className="text-xl font-semibold mb-4 text-center  text-black">
          {weather ? weather.name : "Select a city"}
        </h2>

        {weather && (
          <div className="flex flex-col items-center gap-4 mb-4">
            <Lottie
              animationData={getWeatherAnimation(
                weather.weather[0].main,
                parseFloat(kelvinToCelsius(weather.main.temp)),
              )}
              style={{ width: 140, height: 140 }}
              loop
            />

            <p className="text-4xl font-bold text-black">
              {kelvinToCelsius(weather.main.temp)}°C
            </p>

            <div className="w-full grid grid-cols-2 gap-3 mt-4  text-black">
              <div className="bg-white/5 backdrop-blur-md rounded-xl p-3 flex items-center gap-3 shadow hover:bg-white/10 transition">
                <FaTemperatureLow className="text-red-300 text-2xl" />
                <div>
                  <p className="text-xs text-black">Temperature</p>
                  <p className="font-semibold">
                    {kelvinToCelsius(weather.main.temp)}°C
                  </p>
                </div>
              </div>

              <div className="bg-white/20 backdrop-blur-md rounded-xl p-3 flex items-center gap-3 shadow hover:bg-white/30 transition">
                <WiHumidity className="text-blue-300 text-3xl" />
                <div>
                  <p className="text-xs  text-black">Humidity</p>
                  <p className="font-semibold">{weather.main.humidity}%</p>
                </div>
              </div>

              <div className="bg-white/20 backdrop-blur-md rounded-xl p-3 flex items-center gap-3 shadow hover:bg-white/30 transition">
                <WiStrongWind className="text-green-300 text-3xl" />
                <div>
                  <p className="text-xs text-black">Wind</p>
                  <p className="font-semibold">{weather.wind.speed} m/s</p>
                </div>
              </div>

              <div className="bg-white/20 backdrop-blur-md rounded-xl p-3 flex items-center gap-3 shadow hover:bg-white/30 transition">
                <WiBarometer className="text-yellow-300 text-3xl" />
                <div>
                  <p className="text-xs text-black">Pressure</p>
                  <p className="font-semibold">{weather.main.pressure} hPa</p>
                </div>
              </div>
            </div>
          </div>
        )}

        <select
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-white text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-purple-300 mt-3"
          defaultValue=""
        >
          <option>Select a city</option>
          {cities.map((city) => (
            <option key={city.id} value={JSON.stringify(city)}>
              {city.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default App;
