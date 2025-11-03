import { Sprout } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const sensors = [
  { label: "Soil Moisture", value: "10", unit: "%", status: "Critical", color: "text-red-600", bg: "bg-red-50" },
  { label: "pH Level", value: "6.0", unit: "", status: "Optimal", color: "text-green-600", bg: "bg-green-50" },
  { label: "Nitrogen", value: "45", unit: "mg/kg", status: "Optimal", color: "text-green-600", bg: "bg-green-50" },
  { label: "Phosphorus", value: "38", unit: "mg/kg", status: "Warning", color: "text-amber-600", bg: "bg-amber-50" },
  { label: "Potassium", value: "18", unit: "mg/kg", status: "Critical", color: "text-red-600", bg: "bg-red-50" },
]

export function CompactSensorData() {
  return (
    <Card className="border-gray-200 shadow-sm bg-white">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-green-500 to-emerald-600">
              <Sprout className="h-5 w-5 text-white" />
            </div>
            <CardTitle className="text-base font-bold">Sensor Data</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-xs font-medium text-green-600">Live</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-5 gap-2">
          {sensors.map((sensor) => (
            <div key={sensor.label} className={`${sensor.bg} rounded-lg p-3 border border-gray-200`}>
              <p className="text-xs text-gray-600 mb-1">{sensor.label}</p>
              <p className="text-lg font-bold text-gray-900">
                {sensor.value}
                <span className="text-xs font-normal text-gray-600 ml-0.5">{sensor.unit}</span>
              </p>
              <p className={`text-xs font-semibold ${sensor.color}`}>{sensor.status}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
