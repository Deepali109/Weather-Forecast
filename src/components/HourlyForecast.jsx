import dayjs from "dayjs";

export default function HourlyForecast({ forecast }) {
  const next24Hours = forecast.list.slice(0, 8); // Next 8 time slots (24 hours)

  const getTimeDisplay = (dateTime) => {
    const hour = dayjs(dateTime).hour();
    if (hour === 0) return "12 AM";
    if (hour === 12) return "12 PM";
    if (hour < 12) return `${hour} AM`;
    return `${hour - 12} PM`;
  };

  const getRainProbability = (item) => {
    return item.pop ? Math.round(item.pop * 100) : 0;
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/20 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-white flex items-center">
          <span className="mr-3 text-3xl">🕐</span>
          24-Hour Forecast
        </h3>
        <div className="text-blue-200 text-sm bg-white/10 px-3 py-1 rounded-full">
          Next 24 hours
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="flex space-x-4 pb-4 min-w-max">
          {next24Hours.map((item, index) => {
            const iconUrl = `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`;
            const isNow = index === 0;
            const rainChance = getRainProbability(item);

            return (
              <div
                key={item.dt}
                className={`min-w-[130px] bg-white/10 backdrop-blur-sm rounded-2xl p-4 border transition-all duration-300 hover:bg-white/20 hover:transform hover:scale-105 ${
                  isNow
                    ? "border-blue-400 bg-white/20 ring-2 ring-blue-400/50"
                    : "border-white/20"
                }`}
              >
                {/* Time */}
                <div className="text-center mb-3">
                  <p
                    className={`font-semibold ${
                      isNow ? "text-blue-200" : "text-white"
                    }`}
                  >
                    {isNow ? "Now" : getTimeDisplay(item.dt_txt)}
                  </p>
                </div>

                {/* Weather Icon */}
                <div className="flex justify-center mb-3">
                  <img
                    src={iconUrl}
                    alt={item.weather[0].main}
                    className="w-12 h-12 drop-shadow-lg"
                  />
                </div>

                {/* Temperature */}
                <div className="text-center mb-3">
                  <p className="text-2xl font-bold text-white">
                    {Math.round(item.main.temp)}°
                  </p>
                  <p className="text-blue-200 text-sm">
                    {item.weather[0].main}
                  </p>
                </div>

                {/* Additional Info */}
                <div className="space-y-2">
                  {/* Rain Probability */}
                  {rainChance > 0 && (
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-blue-300">💧</span>
                      <span className="text-blue-200">{rainChance}%</span>
                    </div>
                  )}

                  {/* Wind Speed */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-blue-300">🌬️</span>
                    <span className="text-blue-200">
                      {Math.round(item.wind.speed * 3.6)} km/h
                    </span>
                  </div>

                  {/* Feels Like */}
                  <div className="text-center">
                    <span className="text-blue-200 text-xs">
                      Feels {Math.round(item.main.feels_like)}°
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="flex justify-center mt-4">
        <div className="flex space-x-1">
          {next24Hours.map((_, index) => (
            <div key={index} className="w-2 h-2 rounded-full bg-white/30"></div>
          ))}
        </div>
      </div>
    </div>
  );
}
