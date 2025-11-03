"use client"

import { Droplet, Leaf, AlertCircle, Activity } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const sensorData = [
  {
    label: "Soil Moisture",
    value: "10",
    unit: "%",
    status: "Critical",
    icon: Droplet,
    statusColor: "text-red-600",
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
  },
  {
    label: "pH Level",
    value: "6.0",
    unit: "",
    status: "Optimal",
    icon: Activity,
    statusColor: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
  },
  {
    label: "Nitrogen",
    value: "45",
    unit: "mg/kg",
    status: "Optimal",
    icon: Leaf,
    statusColor: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
  },
  {
    label: "Phosphorus",
    value: "38",
    unit: "mg/kg",
    status: "Warning",
    icon: Leaf,
    statusColor: "text-yellow-600",
    bgColor: "bg-yellow-50",
    borderColor: "border-yellow-200",
  },
  {
    label: "Potassium",
    value: "18",
    unit: "mg/kg",
    status: "Critical",
    icon: Leaf,
    statusColor: "text-red-600",
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
  },
]

export function SensorData() {
  return (
    <Card className="border-gray-200 shadow-sm">
      <CardHeader className="border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-green-500 to-emerald-600">
              <Activity className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-lg font-semibold">Real-time Sensor Data</CardTitle>
              <p className="text-sm text-gray-600">Firebase Realtime Database</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-green-50 rounded-full px-3 py-1.5">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-sm font-semibold text-green-700">Live</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5 mb-6">
          {sensorData.map((sensor) => (
            <div key={sensor.label} className={`rounded-lg border-2 ${sensor.borderColor} ${sensor.bgColor} p-4`}>
              <div className="flex items-center gap-2 mb-3">
                <sensor.icon className={`h-5 w-5 ${sensor.statusColor}`} />
                <span className="text-sm font-semibold text-gray-900">{sensor.label}</span>
              </div>

              <div className="mb-2">
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-gray-900">{sensor.value}</span>
                  {sensor.unit && <span className="text-sm font-medium text-gray-600">{sensor.unit}</span>}
                </div>
              </div>

              <span className={`inline-block text-xs font-bold ${sensor.statusColor}`}>{sensor.status}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3 rounded-lg bg-red-50 border border-red-200 p-4">
          <AlertCircle className="h-5 w-5 text-red-600 shrink-0" />
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-900">Farm Status:</span>
            <span className="text-sm font-bold text-red-600">Attention Required</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
