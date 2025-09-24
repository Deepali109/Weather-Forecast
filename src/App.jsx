import { useState, useEffect } from "react";
import CurrentWeather from "./components/CurrentWeather";
import HourlyForecast from "./components/HourlyForecast";
import DailyForecast from "./components/DailyForecast";

const API_KEY = import.meta.env.VITE_OPENWEATHER_KEY;

function App() {
  const [city, setCity] = useState("New Delhi");
  const [weather, setWeather] = useState(null);
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchByCity(city);
  }, []);

  const fetchByCity = async (cityName) => {
    setLoading(true);
    setError(null);
    try {
      // 1️⃣ Geo API
      const geoRes = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
          cityName
        )}&limit=1&appid=${API_KEY}`
      );
      if (!geoRes.ok) throw new Error(`Geo API failed: ${geoRes.status}`);
      const geoJson = await geoRes.json();
      if (!geoJson || geoJson.length === 0) throw new Error("City not found");

      const g = geoJson[0];
      const loc = {
        name: g.name,
        country: g.country,
        lat: Number(g.lat),
        lon: Number(g.lon),
      };
      setLocation(loc);

      // 2️⃣ Current Weather
      const currentUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${loc.lat}&lon=${loc.lon}&units=metric&appid=${API_KEY}`;
      const currentRes = await fetch(currentUrl);
      if (!currentRes.ok)
        throw new Error(`Current weather API failed: ${currentRes.status}`);
      const currentJson = await currentRes.json();

      // 3️⃣ 5-Day Forecast
      const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${loc.lat}&lon=${loc.lon}&units=metric&appid=${API_KEY}`;
      const forecastRes = await fetch(forecastUrl);
      if (!forecastRes.ok)
        throw new Error(`Forecast API failed: ${forecastRes.status}`);
      const forecastJson = await forecastRes.json();

      setWeather({ current: currentJson, forecast: forecastJson });
      setCity(loc.name + (loc.country ? ", " + loc.country : ""));
    } catch (err) {
      setError(err.message);
      setWeather(null);
      setLocation(null);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!city) return;
    fetchByCity(city);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-4 md:p-6">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
            ☀️ Weather App
          </h1>
          <p className="text-blue-200 text-lg">
            Your personal weather companion
          </p>
        </div>

        {/* Search Section */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 mb-8 border border-white/20 shadow-2xl">
          <form
            onSubmit={handleSearch}
            className="flex flex-col sm:flex-row gap-4"
          >
            <div className="relative flex-1">
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Search for any city..."
                className="w-full p-4 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
              />
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                <svg
                  className="w-5 h-5 text-blue-200"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 12.414a6 6 0 1 0-1.414 1.414l4.243 4.243a1 1 0 0 0 1.414-1.414z"
                  />
                </svg>
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-2xl hover:from-blue-600 hover:to-purple-600 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Searching...
                </div>
              ) : (
                "Search"
              )}
            </button>
          </form>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <div className="flex flex-col items-center space-y-4">
                <div className="w-12 h-12 border-4 border-blue-300 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-white text-lg">Loading weather data...</p>
              </div>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-500/20 backdrop-blur-sm border border-red-400/30 rounded-2xl p-6 mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-lg">!</span>
              </div>
              <p className="text-red-100 text-lg">{error}</p>
            </div>
          </div>
        )}

        {/* Weather Content */}
        {weather && (
          <div className="space-y-8 animate-fade-in">
            <CurrentWeather current={weather.current} />
            <HourlyForecast forecast={weather.forecast} />
            <DailyForecast forecast={weather.forecast} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
