"use client"
import { Calendar, ChevronLeft, ChevronRight, Droplets, Sprout, Bug, Scissors } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const calendarDays = [
  { date: 26, month: "Oct", activity: false, type: null },
  { date: 27, month: "Oct", activity: false, type: null },
  { date: 28, month: "Oct", activity: false, type: null },
  { date: 29, month: "Oct", activity: false, type: null },
  { date: 30, month: "Oct", activity: false, type: null },
  { date: 31, month: "Oct", activity: false, type: null },
  { date: 1, month: "Nov", activity: true, type: "weeding", current: true },
  { date: 2, month: "Nov", activity: false, type: null },
  { date: 3, month: "Nov", activity: false, type: null },
  { date: 4, month: "Nov", activity: false, type: null },
  { date: 5, month: "Nov", activity: false, type: null },
  { date: 6, month: "Nov", activity: true, type: "watering" },
  { date: 7, month: "Nov", activity: false, type: null },
  { date: 8, month: "Nov", activity: false, type: null },
  { date: 9, month: "Nov", activity: false, type: null },
  { date: 10, month: "Nov", activity: false, type: null },
  { date: 11, month: "Nov", activity: false, type: null },
  { date: 12, month: "Nov", activity: false, type: null },
  { date: 13, month: "Nov", activity: true, type: "fertilizer" },
  { date: 14, month: "Nov", activity: false, type: null },
  { date: 15, month: "Nov", activity: false, type: null },
  { date: 16, month: "Nov", activity: false, type: null },
  { date: 17, month: "Nov", activity: false, type: null },
  { date: 18, month: "Nov", activity: false, type: null },
  { date: 19, month: "Nov", activity: false, type: null },
  { date: 20, month: "Nov", activity: false, type: null },
  { date: 21, month: "Nov", activity: true, type: "pesticide" },
  { date: 22, month: "Nov", activity: false, type: null },
  { date: 23, month: "Nov", activity: false, type: null },
  { date: 24, month: "Nov", activity: false, type: null },
  { date: 25, month: "Nov", activity: false, type: null },
  { date: 26, month: "Nov", activity: false, type: null },
  { date: 27, month: "Nov", activity: false, type: null },
  { date: 28, month: "Nov", activity: false, type: null },
  { date: 29, month: "Nov", activity: true, type: "fertilizer" },
  { date: 30, month: "Nov", activity: false, type: null },
]

const activityConfig = {
  weeding: { icon: Scissors, color: "bg-red-500" },
  watering: { icon: Droplets, color: "bg-blue-500" },
  fertilizer: { icon: Sprout, color: "bg-green-500" },
  pesticide: { icon: Bug, color: "bg-amber-500" },
}

export function CompactCalendar() {
  return (
    <Card className="border-gray-200 shadow-sm bg-white">
      <CardHeader className="pb-2 md:pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-lg bg-gradient-to-br from-green-500 to-emerald-600">
              <Calendar className="h-4 w-4 md:h-5 md:w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-sm md:text-base font-bold">November 2025</CardTitle>
              <p className="text-[10px] md:text-xs text-gray-600">Ranjit Das • 3.5 acres</p>
            </div>
          </div>
          <div className="flex gap-1">
            <Button variant="outline" size="icon" className="h-7 w-7 md:h-8 md:w-8 bg-transparent">
              <ChevronLeft className="h-3.5 w-3.5 md:h-4 md:w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-7 w-7 md:h-8 md:w-8 bg-transparent">
              <ChevronRight className="h-3.5 w-3.5 md:h-4 md:w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-3 md:p-6">
        <div className="grid grid-cols-7 gap-0.5 md:gap-1 mb-2">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day, idx) => (
            <div key={`day-${idx}`} className="text-center text-[10px] md:text-xs font-semibold text-gray-600 py-1">
              {day.charAt(0)}
            </div>
          ))}

          {calendarDays.map((day, index) => {
            const dayConfig = day.type ? activityConfig[day.type as keyof typeof activityConfig] : null
            const Icon = dayConfig?.icon

            return (
              <button
                key={index}
                className={`
                  relative aspect-square rounded-md md:rounded-lg p-0.5 md:p-1 text-center transition-all text-[10px] md:text-xs font-medium
                  ${day.current ? "bg-blue-600 text-white font-bold shadow-md" : ""}
                  ${!day.current && day.activity ? "bg-gray-50 hover:bg-gray-100" : ""}
                  ${!day.current && !day.activity ? "hover:bg-gray-50" : ""}
                  ${day.month === "Oct" && !day.current ? "opacity-30" : ""}
                `}
              >
                <span className={day.current ? "text-white" : "text-gray-900"}>{day.date}</span>
                {day.activity && Icon && !day.current && (
                  <div className="absolute bottom-0.5 left-1/2 -translate-x-1/2">
                    <div className={`${dayConfig?.color} rounded-full p-0.5`}>
                      <Icon className="h-1.5 w-1.5 md:h-2 md:w-2 text-white" />
                    </div>
                  </div>
                )}
              </button>
            )
          })}
        </div>

        <div className="flex flex-wrap gap-2 p-2 bg-gray-50 rounded-lg border border-gray-200 text-[10px] md:text-xs">
          <div className="flex items-center gap-1">
            <div className="bg-red-500 rounded-full p-0.5">
              <Scissors className="h-1.5 w-1.5 md:h-2 md:w-2 text-white" />
            </div>
            <span className="text-gray-700">Weed</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="bg-blue-500 rounded-full p-0.5">
              <Droplets className="h-1.5 w-1.5 md:h-2 md:w-2 text-white" />
            </div>
            <span className="text-gray-700">Water</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="bg-green-500 rounded-full p-0.5">
              <Sprout className="h-1.5 w-1.5 md:h-2 md:w-2 text-white" />
            </div>
            <span className="text-gray-700">Fertilize</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="bg-amber-500 rounded-full p-0.5">
              <Bug className="h-1.5 w-1.5 md:h-2 md:w-2 text-white" />
            </div>
            <span className="text-gray-700">Pesticide</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
