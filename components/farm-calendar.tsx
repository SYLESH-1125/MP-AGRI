"use client"

import { useState } from "react"
import { Calendar, ChevronLeft, ChevronRight, Droplets, Sprout, Bug, Scissors } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const calendarDays = [
  { date: 26, month: "Oct", activity: false, type: null, activityName: null },
  { date: 27, month: "Oct", activity: false, type: null, activityName: null },
  { date: 28, month: "Oct", activity: false, type: null, activityName: null },
  { date: 29, month: "Oct", activity: false, type: null, activityName: null },
  { date: 30, month: "Oct", activity: false, type: null, activityName: null },
  { date: 31, month: "Oct", activity: false, type: null, activityName: null },
  { date: 1, month: "Nov", activity: true, type: "weeding", activityName: "Weed Removal", current: true },
  { date: 2, month: "Nov", activity: false, type: null, activityName: null },
  { date: 3, month: "Nov", activity: false, type: null, activityName: null },
  { date: 4, month: "Nov", activity: false, type: null, activityName: null },
  { date: 5, month: "Nov", activity: false, type: null, activityName: null },
  { date: 6, month: "Nov", activity: true, type: "watering", activityName: "Irrigation" },
  { date: 7, month: "Nov", activity: false, type: null, activityName: null },
  { date: 8, month: "Nov", activity: false, type: null, activityName: null },
  { date: 9, month: "Nov", activity: false, type: null, activityName: null },
  { date: 10, month: "Nov", activity: false, type: null, activityName: null },
  { date: 11, month: "Nov", activity: false, type: null, activityName: null },
  { date: 12, month: "Nov", activity: false, type: null, activityName: null },
  { date: 13, month: "Nov", activity: true, type: "fertilizer", activityName: "Fertilizer Application" },
  { date: 14, month: "Nov", activity: false, type: null, activityName: null },
  { date: 15, month: "Nov", activity: false, type: null, activityName: null },
  { date: 16, month: "Nov", activity: false, type: null, activityName: null },
  { date: 17, month: "Nov", activity: false, type: null, activityName: null },
  { date: 18, month: "Nov", activity: false, type: null, activityName: null },
  { date: 19, month: "Nov", activity: false, type: null, activityName: null },
  { date: 20, month: "Nov", activity: false, type: null, activityName: null },
  { date: 21, month: "Nov", activity: true, type: "pesticide", activityName: "Pest Control" },
  { date: 22, month: "Nov", activity: false, type: null, activityName: null },
  { date: 23, month: "Nov", activity: false, type: null, activityName: null },
  { date: 24, month: "Nov", activity: false, type: null, activityName: null },
  { date: 25, month: "Nov", activity: false, type: null, activityName: null },
  { date: 26, month: "Nov", activity: false, type: null, activityName: null },
  { date: 27, month: "Nov", activity: false, type: null, activityName: null },
  { date: 28, month: "Nov", activity: false, type: null, activityName: null },
  { date: 29, month: "Nov", activity: true, type: "fertilizer", activityName: "Fertilizer Application" },
  { date: 30, month: "Nov", activity: false, type: null, activityName: null },
]

const activityConfig = {
  weeding: {
    icon: Scissors,
    color: "bg-red-500",
    lightColor: "bg-red-50",
    borderColor: "border-red-200",
    textColor: "text-red-700",
  },
  watering: {
    icon: Droplets,
    color: "bg-blue-500",
    lightColor: "bg-blue-50",
    borderColor: "border-blue-200",
    textColor: "text-blue-700",
  },
  fertilizer: {
    icon: Sprout,
    color: "bg-green-500",
    lightColor: "bg-green-50",
    borderColor: "border-green-200",
    textColor: "text-green-700",
  },
  pesticide: {
    icon: Bug,
    color: "bg-amber-500",
    lightColor: "bg-amber-50",
    borderColor: "border-amber-200",
    textColor: "text-amber-700",
  },
}

export function FarmCalendar() {
  const [selectedDay, setSelectedDay] = useState(calendarDays.find((d) => d.current))

  const ActivityIcon = selectedDay?.type
    ? activityConfig[selectedDay.type as keyof typeof activityConfig]?.icon
    : Scissors

  const config = selectedDay?.type
    ? activityConfig[selectedDay.type as keyof typeof activityConfig]
    : activityConfig.weeding

  return (
    <div className="grid gap-6 lg:grid-cols-[500px_1fr]">
      <Card className="border-gray-200 shadow-sm bg-white">
        <CardHeader className="border-b border-gray-100 pb-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 shadow-md">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl font-bold">Farm Calendar</CardTitle>
                <p className="text-sm text-gray-600 mt-0.5">Ranjit Das • 3.5 acres</p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="text-sm font-medium bg-transparent">
              6 Months View
            </Button>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-900">November 2025</h3>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" className="h-10 w-10 bg-transparent">
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon" className="h-10 w-10 bg-transparent">
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 mb-4">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="text-center text-sm font-semibold text-gray-600 py-2">
                {day}
              </div>
            ))}

            {calendarDays.map((day, index) => {
              const dayConfig = day.type ? activityConfig[day.type as keyof typeof activityConfig] : null
              const Icon = dayConfig?.icon

              return (
                <button
                  key={index}
                  onClick={() => day.activity && setSelectedDay(day)}
                  className={`
                    relative aspect-square rounded-xl p-2 text-center transition-all font-medium
                    ${day.current ? "bg-blue-600 text-white font-bold shadow-lg scale-105" : ""}
                    ${!day.current && day.activity ? `${dayConfig?.lightColor} ${dayConfig?.borderColor} border-2 hover:shadow-md hover:scale-105` : ""}
                    ${!day.current && !day.activity ? "hover:bg-gray-100" : ""}
                    ${day.month === "Oct" && !day.current ? "opacity-30" : ""}
                  `}
                >
                  <span className={`text-base ${day.current ? "text-white" : "text-gray-900"}`}>{day.date}</span>
                  {day.activity && Icon && !day.current && (
                    <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2">
                      <div className={`${dayConfig?.color} rounded-full p-1.5 shadow-sm`}>
                        <Icon className="h-3 w-3 text-white" />
                      </div>
                    </div>
                  )}
                  {day.current && (
                    <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2">
                      <div className="bg-white rounded-full p-1.5 shadow-sm">
                        <Scissors className="h-3 w-3 text-blue-600" />
                      </div>
                    </div>
                  )}
                </button>
              )
            })}
          </div>

          <div className="flex flex-wrap gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
            <div className="flex items-center gap-2">
              <div className="bg-red-500 rounded-full p-1.5 shadow-sm">
                <Scissors className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-700">Weeding</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-blue-500 rounded-full p-1.5 shadow-sm">
                <Droplets className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-700">Irrigation</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-green-500 rounded-full p-1.5 shadow-sm">
                <Sprout className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-700">Fertilizer</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-amber-500 rounded-full p-1.5 shadow-sm">
                <Bug className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-700">Pest Control</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-gray-200 shadow-sm bg-gradient-to-br from-red-50 to-orange-50">
        <CardHeader className="border-b border-gray-200 bg-white">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl ${config?.color || "bg-red-500"} shadow-md`}
            >
              {ActivityIcon && <ActivityIcon className="h-6 w-6 text-white" />}
            </div>
            <div>
              <CardTitle className="text-lg font-bold">{selectedDay?.activityName || "Weed Removal Alert"}</CardTitle>
              <p className="text-sm text-gray-600">Next scheduled activity</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-6 space-y-5">
          <div className={`rounded-2xl ${config?.color || "bg-red-500"} p-8 text-center text-white shadow-lg`}>
            {ActivityIcon && <ActivityIcon className="mx-auto h-14 w-14 mb-4" />}
            <h3 className="text-xl font-bold mb-3">{selectedDay?.activityName || "Weed Removal"} Required</h3>
            <p className="text-5xl font-bold mb-1">0 days</p>
            <p className="text-base opacity-90">remaining</p>
          </div>

          <div className="rounded-xl bg-white border-2 border-gray-200 p-5 shadow-sm">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">NEXT DATE:</p>
            <p className="text-xl font-bold text-gray-900">Saturday, November 1</p>
          </div>

          <div className="rounded-xl bg-white border border-gray-200 p-5 shadow-sm">
            <div className="flex items-start gap-3">
              {ActivityIcon && (
                <ActivityIcon className={`h-5 w-5 shrink-0 mt-1 ${config?.textColor || "text-red-600"}`} />
              )}
              <div>
                <p className={`text-sm font-bold mb-2 ${config?.textColor || "text-red-900"}`}>Why it's important:</p>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {selectedDay?.type === "weeding" &&
                    "Regular weed removal prevents competition for nutrients and water, ensuring optimal crop growth and maximizing your harvest yield."}
                  {selectedDay?.type === "watering" &&
                    "Proper irrigation ensures your crops receive adequate water for healthy growth and development."}
                  {selectedDay?.type === "fertilizer" &&
                    "Timely fertilizer application provides essential nutrients for robust plant growth and higher yields."}
                  {selectedDay?.type === "pesticide" &&
                    "Regular pest control protects your crops from damage and disease, ensuring healthy harvest."}
                  {!selectedDay?.type &&
                    "Regular weed removal prevents competition for nutrients and water, ensuring optimal crop growth and maximizing your harvest yield."}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-gray-700">Time until next activity</span>
              <span className="font-bold text-red-600 text-base">0 days</span>
            </div>
            <div className="h-3 rounded-full bg-gray-200 overflow-hidden shadow-inner">
              <div className={`h-full w-full ${config?.color || "bg-red-500"} shadow-sm`}></div>
            </div>
            <p className="text-center text-base font-bold text-red-600">Due today!</p>
          </div>

          <Button
            className={`w-full h-12 text-base font-semibold ${config?.color || "bg-red-500"} hover:opacity-90 text-white shadow-md`}
          >
            <Calendar className="mr-2 h-5 w-5" />
            View Full Schedule
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
