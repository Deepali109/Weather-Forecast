export default function CurrentWeather({ current }) {
  const iconUrl = `https://openweathermap.org/img/wn/${current.weather[0].icon}@4x.png`;

  const formatTime = (timestamp, timezone) => {
    const date = new Date((timestamp + timezone) * 1000);
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "UTC",
    });
  };

  const getVisibilityText = (visibility) => {
    const km = visibility / 1000;
    if (km >= 10) return "Excellent";
    if (km >= 5) return "Good";
    if (km >= 2) return "Moderate";
    return "Poor";
  };

  const getWindDirection = (degrees) => {
    const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    return directions[Math.round(degrees / 45) % 8];
  };

  return (
    <div className="bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/30 shadow-2xl">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
            {current.name}
          </h2>
          <p className="text-blue-200 text-lg capitalize">
            {current.weather[0].description}
          </p>
          <p className="text-blue-300 text-sm mt-1">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>

        <div className="flex flex-col items-center bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
          <img
            src={iconUrl}
            alt={current.weather[0].description}
            className="w-24 h-24 drop-shadow-lg"
          />
        </div>
      </div>

      {/* Main Temperature */}
      <div className="text-center mb-8">
        <div className="text-7xl md:text-8xl font-light text-white mb-2 bg-gradient-to-br from-white to-blue-200 bg-clip-text text-transparent">
          {Math.round(current.main.temp)}°
        </div>
        <p className="text-2xl text-blue-200">
          Feels like {Math.round(current.main.feels_like)}°C
        </p>
        <div className="flex justify-center items-center space-x-4 mt-4">
          <span className="text-blue-200">
            ↑ {Math.round(current.main.temp_max)}°C
          </span>
          <span className="text-blue-300">•</span>
          <span className="text-blue-200">
            ↓ {Math.round(current.main.temp_min)}°C
          </span>
        </div>
      </div>

      {/* Weather Details Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Humidity */}
        <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 group">
          <div className="flex items-center justify-between mb-2">
            <span className="text-blue-200 text-sm font-medium">Humidity</span>
            <span className="text-2xl group-hover:animate-bounce">💧</span>
          </div>
          <div className="text-white text-2xl font-bold">
            {current.main.humidity}%
          </div>
        </div>

        {/* Wind */}
        <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 group">
          <div className="flex items-center justify-between mb-2">
            <span className="text-blue-200 text-sm font-medium">Wind</span>
            <span className="text-2xl group-hover:animate-spin">🌬️</span>
          </div>
          <div className="text-white text-lg font-bold">
            {Math.round(current.wind.speed * 3.6)} km/h
          </div>
          <div className="text-blue-200 text-sm">
            {getWindDirection(current.wind.deg)} {current.wind.deg}°
          </div>
        </div>

        {/* Pressure */}
        <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 group">
          <div className="flex items-center justify-between mb-2">
            <span className="text-blue-200 text-sm font-medium">Pressure</span>
            <span className="text-2xl group-hover:animate-pulse">📊</span>
          </div>
          <div className="text-white text-lg font-bold">
            {current.main.pressure}
          </div>
          <div className="text-blue-200 text-sm">hPa</div>
        </div>

        {/* Visibility */}
        <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 group">
          <div className="flex items-center justify-between mb-2">
            <span className="text-blue-200 text-sm font-medium">
              Visibility
            </span>
            <span className="text-2xl group-hover:animate-bounce">👁️</span>
          </div>
          <div className="text-white text-lg font-bold">
            {(current.visibility / 1000).toFixed(1)} km
          </div>
          <div className="text-blue-200 text-sm">
            {getVisibilityText(current.visibility)}
          </div>
        </div>
      </div>

      {/* Sun Times */}
      {current.sys && (
        <div className="mt-6 bg-white/5 rounded-2xl p-4 border border-white/10">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-3">
              <span className="text-3xl">🌅</span>
              <div>
                <p className="text-blue-200 text-sm">Sunrise</p>
                <p className="text-white text-lg font-semibold">
                  {formatTime(current.sys.sunrise, current.timezone)}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-3xl">🌇</span>
              <div>
                <p className="text-blue-200 text-sm">Sunset</p>
                <p className="text-white text-lg font-semibold">
                  {formatTime(current.sys.sunset, current.timezone)}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
