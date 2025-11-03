"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Cloud,
  CloudRain,
  Sun,
  Wind,
  Droplets,
  MapPin,
  RefreshCw,
  AlertTriangle,
  Sprout,
  CloudSnow,
  CloudLightning,
  Navigation,
} from "lucide-react"
import { getWeatherForecast, getCurrentWeather } from "./actions"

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

interface FarmerAdvice {
  type: "info" | "warning" | "danger"
  title: string
  message: string
}

export default function WeatherForecastPage() {
  const [location, setLocation] = useState("Chennai")
  const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null)
  const [forecast, setForecast] = useState<WeatherData[]>([])
  const [loading, setLoading] = useState(false)
  const [advice, setAdvice] = useState<FarmerAdvice[]>([])
  const [locationInput, setLocationInput] = useState("Chennai")

  useEffect(() => {
    loadWeather("Chennai")
  }, [])

  const loadWeather = async (city: string) => {
    setLoading(true)
    try {
      const [current, forecastData] = await Promise.all([getCurrentWeather(city), getWeatherForecast(city)])

      setCurrentWeather(current)
      setForecast(forecastData)
      setLocation(city)
      generateFarmerAdvice(current, forecastData)
    } catch (error) {
      console.error("[v0] Error loading weather:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleGetLocation = () => {
    if ("geolocation" in navigator) {
      setLoading(true)
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords
          try {
            const cityName = `${latitude},${longitude}`
            setLocationInput(cityName)
            loadWeather(cityName)
          } catch (error) {
            console.error("[v0] Error getting location:", error)
            setLoading(false)
          }
        },
        (error) => {
          console.error("[v0] Geolocation error:", error)
          setLoading(false)
        },
      )
    }
  }

  const generateFarmerAdvice = (current: WeatherData, forecast: WeatherData[]) => {
    const adviceList: FarmerAdvice[] = []

    const upcomingRain = forecast.slice(0, 3).some((day) => day.rainChance > 50)
    if (upcomingRain) {
      adviceList.push({
        type: "warning",
        title: "Rain Expected",
        message:
          "Rain predicted in the next 3 days. Postpone pesticide application and ensure proper drainage in fields.",
      })
    }

    if (current.temp > 35) {
      adviceList.push({
        type: "danger",
        title: "High Temperature Alert",
        message:
          "Extreme heat conditions. Increase irrigation frequency and provide shade for sensitive crops. Avoid working during peak afternoon hours.",
      })
    }

    const dryDays = forecast.slice(0, 5).filter((day) => day.rainChance < 20).length
    if (dryDays >= 4) {
      adviceList.push({
        type: "info",
        title: "Dry Weather Ahead",
        message:
          "No significant rain expected for the next 5 days. Plan irrigation schedule accordingly. Good time for harvesting and field preparation.",
      })
    }

    if (current.windSpeed > 25) {
      adviceList.push({
        type: "warning",
        title: "Strong Winds",
        message:
          "High wind speeds detected. Secure greenhouse structures and avoid spraying operations. Provide support to tall crops.",
      })
    }

    const thunderstorm = forecast.slice(0, 2).some((day) => day.condition.toLowerCase().includes("thunder"))
    if (thunderstorm) {
      adviceList.push({
        type: "danger",
        title: "Thunderstorm Warning",
        message: "Thunderstorms expected. Avoid field work during storms. Protect livestock and secure farm equipment.",
      })
    }

    if (current.temp >= 20 && current.temp <= 30 && current.rainChance < 30 && current.windSpeed < 15) {
      adviceList.push({
        type: "info",
        title: "Ideal Farming Conditions",
        message:
          "Excellent weather for most farming activities. Good time for planting, weeding, and applying fertilizers.",
      })
    }

    setAdvice(adviceList)
  }

  const getWeatherIcon = (condition: string, size = 24) => {
    const iconClass = `h-${size} w-${size}`
    const lower = condition.toLowerCase()

    if (lower.includes("clear") || lower.includes("sunny")) {
      return <Sun className={`${iconClass} text-amber-500`} />
    } else if (lower.includes("rain") || lower.includes("drizzle")) {
      return <CloudRain className={`${iconClass} text-blue-500`} />
    } else if (lower.includes("thunder")) {
      return <CloudLightning className={`${iconClass} text-purple-500`} />
    } else if (lower.includes("snow")) {
      return <CloudSnow className={`${iconClass} text-cyan-300`} />
    } else if (lower.includes("cloud")) {
      return <Cloud className={`${iconClass} text-gray-500`} />
    }
    return <Cloud className={`${iconClass} text-gray-500`} />
  }

  const getWindDirection = (degrees: number) => {
    const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"]
    const index = Math.round(degrees / 45) % 8
    return directions[index]
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50">
      <div className="relative bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-8 md:py-12 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
              <Cloud className="h-6 w-6 md:h-7 md:w-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">Weather Forecast for Farmers</h1>
              <p className="text-sm md:text-base text-blue-100">
                Helping you plan farming activities with reliable weather predictions
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 mt-6">
            <div className="flex-1 flex gap-2">
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  value={locationInput}
                  onChange={(e) => setLocationInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && loadWeather(locationInput)}
                  placeholder="Enter city name..."
                  className="pl-10 bg-white/90 backdrop-blur-sm border-white/20"
                />
              </div>
              <Button
                onClick={handleGetLocation}
                variant="secondary"
                size="icon"
                className="bg-white/90 hover:bg-white"
                title="Use my location"
              >
                <Navigation className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => loadWeather(locationInput)}
                disabled={loading}
                className="bg-white text-blue-600 hover:bg-blue-50 flex-1 sm:flex-none"
              >
                {loading ? "Loading..." : "Search"}
              </Button>
              <Button
                onClick={() => loadWeather(location)}
                disabled={loading}
                variant="secondary"
                size="icon"
                className="bg-white/90 hover:bg-white"
                title="Refresh forecast"
              >
                <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8 space-y-6">
        {currentWeather && (
          <Card className="border-blue-200 shadow-lg bg-gradient-to-br from-white to-blue-50">
            <CardHeader>
              <CardTitle className="text-xl md:text-2xl flex items-center gap-2">
                <MapPin className="h-5 w-5 md:h-6 md:w-6 text-blue-600" />
                {location} - Today's Weather
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center justify-between md:justify-start md:gap-8">
                  <div>
                    <p className="text-5xl md:text-6xl font-bold text-gray-900">{Math.round(currentWeather.temp)}°C</p>
                    <p className="text-lg md:text-xl text-gray-600 mt-2">{currentWeather.condition}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      H: {Math.round(currentWeather.tempMax)}° L: {Math.round(currentWeather.tempMin)}°
                    </p>
                  </div>
                  <div className="scale-150 md:scale-[2]">{getWeatherIcon(currentWeather.condition, 16)}</div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="flex items-center gap-2 mb-2">
                      <Droplets className="h-5 w-5 text-blue-500" />
                      <p className="text-sm text-gray-600">Rain Chance</p>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{currentWeather.rainChance}%</p>
                    {currentWeather.rainfall > 0 && (
                      <p className="text-xs text-gray-500 mt-1">{currentWeather.rainfall}mm expected</p>
                    )}
                  </div>

                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="flex items-center gap-2 mb-2">
                      <Wind className="h-5 w-5 text-gray-500" />
                      <p className="text-sm text-gray-600">Wind</p>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{Math.round(currentWeather.windSpeed)} km/h</p>
                    <p className="text-xs text-gray-500 mt-1">{getWindDirection(currentWeather.windDirection)}</p>
                  </div>

                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="flex items-center gap-2 mb-2">
                      <Droplets className="h-5 w-5 text-cyan-500" />
                      <p className="text-sm text-gray-600">Humidity</p>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{currentWeather.humidity}%</p>
                  </div>

                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="flex items-center gap-2 mb-2">
                      <Sun className="h-5 w-5 text-amber-500" />
                      <p className="text-sm text-gray-600">Feels Like</p>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{Math.round(currentWeather.temp)}°C</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {advice.length > 0 && (
          <Card className="border-emerald-200 shadow-lg bg-gradient-to-br from-white to-emerald-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-emerald-700">
                <Sprout className="h-5 w-5" />
                Advice for Farmers
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {advice.map((item, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border-l-4 ${
                    item.type === "danger"
                      ? "bg-red-50 border-red-500"
                      : item.type === "warning"
                        ? "bg-amber-50 border-amber-500"
                        : "bg-blue-50 border-blue-500"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <AlertTriangle
                      className={`h-5 w-5 mt-0.5 flex-shrink-0 ${
                        item.type === "danger"
                          ? "text-red-600"
                          : item.type === "warning"
                            ? "text-amber-600"
                            : "text-blue-600"
                      }`}
                    />
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">{item.title}</p>
                      <p className="text-sm text-gray-700 leading-relaxed">{item.message}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        <Card className="border-gray-200 shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl">7-Day Forecast</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {forecast.map((day, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-4 border border-gray-200 hover:shadow-md transition-shadow"
                >
                  <p className="font-semibold text-gray-900 mb-3">{day.date}</p>

                  <div className="flex items-center justify-between mb-4">
                    <div className="scale-125">{getWeatherIcon(day.condition, 12)}</div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gray-900">{Math.round(day.temp)}°</p>
                      <p className="text-xs text-gray-500">
                        {Math.round(day.tempMax)}° / {Math.round(day.tempMin)}°
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-gray-700 mb-3 font-medium">{day.condition}</p>

                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 flex items-center gap-1">
                        <Droplets className="h-3 w-3" />
                        Rain
                      </span>
                      <span className="font-semibold text-gray-900">{day.rainChance}%</span>
                    </div>
                    {day.rainfall > 0 && (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Rainfall</span>
                        <span className="font-semibold text-gray-900">{day.rainfall}mm</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 flex items-center gap-1">
                        <Wind className="h-3 w-3" />
                        Wind
                      </span>
                      <span className="font-semibold text-gray-900">{Math.round(day.windSpeed)} km/h</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 flex items-center gap-1">
                        <Droplets className="h-3 w-3" />
                        Humidity
                      </span>
                      <span className="font-semibold text-gray-900">{day.humidity}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
