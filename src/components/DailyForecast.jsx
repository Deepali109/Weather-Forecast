import dayjs from "dayjs";

export default function DailyForecast({ forecast }) {
  const dailyMap = {};

  // Group forecast by day
  forecast.list.forEach((f) => {
    const day = dayjs(f.dt_txt).format("YYYY-MM-DD");
    if (!dailyMap[day]) dailyMap[day] = [];
    dailyMap[day].push(f);
  });

  const dailyArray = Object.keys(dailyMap).map((day) => {
    const temps = dailyMap[day].map((f) => f.main.temp);
    const humidity = dailyMap[day].map((f) => f.main.humidity);
    const winds = dailyMap[day].map((f) => f.wind.speed);
    const rainProbs = dailyMap[day].map((f) => f.pop || 0);

    // Get the weather condition that appears most frequently during the day
    const weatherCounts = {};
    dailyMap[day].forEach((f) => {
      const weather = f.weather[0].main;
      weatherCounts[weather] = (weatherCounts[weather] || 0) + 1;
    });

    const mostCommonWeather = Object.keys(weatherCounts).reduce((a, b) =>
      weatherCounts[a] > weatherCounts[b] ? a : b
    );

    const weatherItem = dailyMap[day].find(
      (f) => f.weather[0].main === mostCommonWeather
    );

    return {
      day,
      tempMin: Math.min(...temps),
      tempMax: Math.max(...temps),
      avgHumidity: Math.round(
        humidity.reduce((a, b) => a + b) / humidity.length
      ),
      maxWind: Math.max(...winds),
      maxRainProb: Math.max(...rainProbs),
      weather: weatherItem.weather[0],
      isToday: dayjs(day).isSame(dayjs(), "day"),
      isTomorrow: dayjs(day).isSame(dayjs().add(1, "day"), "day"),
    };
  });

  const getDayLabel = (dayData) => {
    if (dayData.isToday) return "Today";
    if (dayData.isTomorrow) return "Tomorrow";
    return dayjs(dayData.day).format("ddd");
  };

  const getTemperatureColor = (temp) => {
    if (temp >= 30) return "text-red-300";
    if (temp >= 20) return "text-orange-300";
    if (temp >= 10) return "text-yellow-300";
    if (temp >= 0) return "text-blue-300";
    return "text-cyan-300";
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/20 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-white flex items-center">
          <span className="mr-3 text-3xl">📅</span>
          5-Day Forecast
        </h3>
        <div className="text-blue-200 text-sm bg-white/10 px-3 py-1 rounded-full">
          Extended outlook
        </div>
      </div>

      <div className="space-y-3">
        {dailyArray.map((dayData, index) => {
          const iconUrl = `https://openweathermap.org/img/wn/${dayData.weather.icon}@2x.png`;
          const rainChance = Math.round(dayData.maxRainProb * 100);

          return (
            <div
              key={dayData.day}
              className={`bg-white/10 backdrop-blur-sm rounded-2xl p-5 border transition-all duration-300 hover:bg-white/20 hover:transform hover:scale-[1.02] ${
                dayData.isToday
                  ? "border-blue-400 bg-white/20 ring-2 ring-blue-400/50"
                  : "border-white/20"
              }`}
            >
              <div className="flex items-center justify-between">
                {/* Day and Date */}
                <div className="flex-1">
                  <div
                    className={`font-bold text-lg ${
                      dayData.isToday ? "text-blue-200" : "text-white"
                    }`}
                  >
                    {getDayLabel(dayData)}
                  </div>
                  <div className="text-blue-200 text-sm">
                    {dayjs(dayData.day).format("MMM D")}
                  </div>
                </div>

                {/* Weather Icon and Description */}
                <div className="flex items-center space-x-3 flex-1">
                  <img
                    src={iconUrl}
                    alt={dayData.weather.main}
                    className="w-12 h-12 drop-shadow-lg"
                  />
                  <div className="hidden sm:block">
                    <p className="text-white font-medium">
                      {dayData.weather.main}
                    </p>
                    <p className="text-blue-200 text-sm capitalize">
                      {dayData.weather.description}
                    </p>
                  </div>
                </div>

                {/* Temperature Range */}
                <div className="flex-1 text-center">
                  <div className="flex items-center justify-center space-x-2">
                    <span
                      className={`text-2xl font-bold ${getTemperatureColor(
                        dayData.tempMax
                      )}`}
                    >
                      {Math.round(dayData.tempMax)}°
                    </span>
                    <span className="text-blue-300">/</span>
                    <span className="text-blue-200 text-lg">
                      {Math.round(dayData.tempMin)}°
                    </span>
                  </div>
                </div>

                {/* Additional Weather Info */}
                <div className="flex-1 hidden md:block">
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    {/* Rain Probability */}
                    {rainChance > 0 && (
                      <div className="text-center">
                        <div className="text-blue-300 mb-1">💧</div>
                        <div className="text-blue-200">{rainChance}%</div>
                      </div>
                    )}

                    {/* Humidity */}
                    <div className="text-center">
                      <div className="text-blue-300 mb-1">💨</div>
                      <div className="text-blue-200">
                        {dayData.avgHumidity}%
                      </div>
                    </div>

                    {/* Wind */}
                    <div className="text-center">
                      <div className="text-blue-300 mb-1">🌬️</div>
                      <div className="text-blue-200">
                        {Math.round(dayData.maxWind * 3.6)} km/h
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mobile Additional Info */}
                <div className="md:hidden flex items-center space-x-3">
                  {rainChance > 0 && (
                    <div className="flex items-center space-x-1">
                      <span className="text-blue-300">💧</span>
                      <span className="text-blue-200 text-sm">
                        {rainChance}%
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Mobile Weather Description */}
              <div className="sm:hidden mt-3 pt-3 border-t border-white/10">
                <p className="text-white text-sm font-medium">
                  {dayData.weather.main}
                </p>
                <p className="text-blue-200 text-xs capitalize">
                  {dayData.weather.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="mt-6 bg-white/5 rounded-2xl p-4 border border-white/10">
        <div className="text-center">
          <p className="text-blue-200 text-sm mb-2">5-Day Temperature Range</p>
          <div className="flex items-center justify-center space-x-2">
            <span className="text-red-300 font-bold">
              {Math.max(...dailyArray.map((d) => d.tempMax))}°
            </span>
            <span className="text-blue-300">↔</span>
            <span className="text-cyan-300 font-bold">
              {Math.min(...dailyArray.map((d) => d.tempMin))}°
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
