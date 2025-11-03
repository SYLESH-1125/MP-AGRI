"use server"

const WEATHER_API_KEY = "3fc08e89bb4d47d99b063623250111"

interface WeatherData {
  date: string
  temp: number
  tempMin: number
  tempMax: number
  condition: string
  icon: string
  rainChance: number
  rainfall: number
  windSpeed: number
  windDirection: number
  humidity: number
}

export async function getCurrentWeather(city: string): Promise<WeatherData> {
  const response = await fetch(
    `https://api.weatherapi.com/v1/current.json?key=${WEATHER_API_KEY}&q=${encodeURIComponent(city)}&aqi=no`,
  )

  if (!response.ok) {
    throw new Error("Failed to fetch weather data")
  }

  const data = await response.json()

  return {
    date: "Today",
    temp: data.current.temp_c,
    tempMin: data.current.temp_c - 3, // WeatherAPI doesn't provide min/max for current, estimate
    tempMax: data.current.temp_c + 3,
    condition: data.current.condition.text,
    icon: data.current.condition.icon,
    rainChance: data.current.precip_mm > 0 ? 80 : data.current.cloud,
    rainfall: data.current.precip_mm,
    windSpeed: data.current.wind_kph,
    windDirection: data.current.wind_degree,
    humidity: data.current.humidity,
  }
}

export async function getWeatherForecast(city: string): Promise<WeatherData[]> {
  const response = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=${WEATHER_API_KEY}&q=${encodeURIComponent(city)}&days=7&aqi=no&alerts=no`,
  )

  if (!response.ok) {
    throw new Error("Failed to fetch forecast data")
  }

  const data = await response.json()

  // Map WeatherAPI forecast to our format
  const dailyForecasts: WeatherData[] = data.forecast.forecastday.map((day: any) => {
    const date = new Date(day.date)
    const dateStr = date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })

    return {
      date: dateStr,
      temp: day.day.avgtemp_c,
      tempMin: day.day.mintemp_c,
      tempMax: day.day.maxtemp_c,
      condition: day.day.condition.text,
      icon: day.day.condition.icon,
      rainChance: day.day.daily_chance_of_rain,
      rainfall: day.day.totalprecip_mm,
      windSpeed: day.day.maxwind_kph,
      windDirection: 180, // WeatherAPI doesn't provide daily wind direction
      humidity: day.day.avghumidity,
    }
  })

  return dailyForecasts
}
