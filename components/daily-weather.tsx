import { Cloud, Droplets, Wind, Sun } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function DailyWeather() {
  return (
    <Card className="border-gray-200 shadow-sm bg-white">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600">
            <Cloud className="h-5 w-5 text-white" />
          </div>
          <CardTitle className="text-base font-bold">Daily Weather</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-3xl font-bold text-gray-900">28°C</p>
            <p className="text-sm text-gray-600">Sunny</p>
          </div>
          <Sun className="h-12 w-12 text-amber-500" />
        </div>

        <div className="grid grid-cols-3 gap-3 pt-3 border-t border-gray-100">
          <div className="text-center">
            <Droplets className="h-4 w-4 text-blue-500 mx-auto mb-1" />
            <p className="text-xs text-gray-600">Humidity</p>
            <p className="text-sm font-bold text-gray-900">65%</p>
          </div>
          <div className="text-center">
            <Wind className="h-4 w-4 text-gray-500 mx-auto mb-1" />
            <p className="text-xs text-gray-600">Wind</p>
            <p className="text-sm font-bold text-gray-900">12 km/h</p>
          </div>
          <div className="text-center">
            <Droplets className="h-4 w-4 text-cyan-500 mx-auto mb-1" />
            <p className="text-xs text-gray-600">Rain</p>
            <p className="text-sm font-bold text-gray-900">0%</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
