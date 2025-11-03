"use client"

import { useState } from "react"
import { Calendar, ChevronLeft, ChevronRight, Droplets, Sprout, Bug, Scissors, Package, Leaf } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

interface CalendarTask {
  date: Date
  title: string
  category: string
  priority: "high" | "medium" | "low"
  completed: boolean
}

const activityConfig = {
  "Weed Management": { icon: Scissors, color: "bg-red-500" },
  Irrigation: { icon: Droplets, color: "bg-blue-500" },
  "Fertilizer Application": { icon: Sprout, color: "bg-green-500" },
  "Pest Management": { icon: Bug, color: "bg-amber-500" },
  "Disease Management": { icon: Bug, color: "bg-purple-500" },
  Harvest: { icon: Package, color: "bg-orange-500" },
  Sowing: { icon: Leaf, color: "bg-emerald-500" },
  "Soil Management": { icon: Sprout, color: "bg-amber-700" },
  "Land Preparation": { icon: Sprout, color: "bg-gray-600" },
}

export function DynamicCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [tasks, setTasks] = useState<CalendarTask[]>([])
  const [showTaskDialog, setShowTaskDialog] = useState(false)

  // Generate calendar days for current month
  const generateCalendarDays = () => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()

    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []

    // Add previous month's days
    const prevMonthLastDay = new Date(year, month, 0).getDate()
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      days.push({
        date: prevMonthLastDay - i,
        month: "prev",
        fullDate: new Date(year, month - 1, prevMonthLastDay - i),
      })
    }

    // Add current month's days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({
        date: i,
        month: "current",
        fullDate: new Date(year, month, i),
      })
    }

    // Add next month's days to complete the grid
    const remainingDays = 35 - days.length
    for (let i = 1; i <= remainingDays; i++) {
      days.push({
        date: i,
        month: "next",
        fullDate: new Date(year, month + 1, i),
      })
    }

    return days
  }

  const calendarDays = generateCalendarDays()

  // Get tasks for a specific date
  const getTasksForDate = (date: Date) => {
    return tasks.filter((task) => task.date.toDateString() === date.toDateString())
  }

  // Navigate months
  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
  }

  // Check if date is today
  const isToday = (date: Date) => {
    const today = new Date()
    return date.toDateString() === today.toDateString()
  }

  // Handle date click
  const handleDateClick = (date: Date) => {
    setSelectedDate(date)
    const dateTasks = getTasksForDate(date)
    if (dateTasks.length > 0) {
      setShowTaskDialog(true)
    }
  }

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  return (
    <>
      <Card className="border-gray-200 shadow-sm bg-white">
        <CardHeader className="pb-2 md:pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 md:gap-3">
              <div className="flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-lg bg-gradient-to-br from-green-500 to-emerald-600">
                <Calendar className="h-4 w-4 md:h-5 md:w-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-sm md:text-base font-bold">
                  {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                </CardTitle>
                <p className="text-[10px] md:text-xs text-gray-600">Ranjit Das • 3.5 acres</p>
              </div>
            </div>
            <div className="flex gap-1">
              <Button
                variant="outline"
                size="icon"
                className="h-7 w-7 md:h-8 md:w-8 bg-transparent"
                onClick={previousMonth}
              >
                <ChevronLeft className="h-3.5 w-3.5 md:h-4 md:w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="h-7 w-7 md:h-8 md:w-8 bg-transparent"
                onClick={nextMonth}
              >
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
              const dayTasks = getTasksForDate(day.fullDate)
              const hasActivity = dayTasks.length > 0
              const firstTask = dayTasks[0]
              const taskConfig = firstTask ? activityConfig[firstTask.category as keyof typeof activityConfig] : null
              const Icon = taskConfig?.icon
              const isTodayDate = isToday(day.fullDate)

              return (
                <button
                  key={index}
                  onClick={() => handleDateClick(day.fullDate)}
                  className={cn(
                    "relative aspect-square rounded-md md:rounded-lg p-0.5 md:p-1 text-center transition-all text-[10px] md:text-xs font-medium",
                    isTodayDate && "bg-blue-600 text-white font-bold shadow-md",
                    !isTodayDate && hasActivity && "bg-gray-50 hover:bg-gray-100",
                    !isTodayDate && !hasActivity && "hover:bg-gray-50",
                    day.month !== "current" && !isTodayDate && "opacity-30",
                  )}
                >
                  <span className={isTodayDate ? "text-white" : "text-gray-900"}>{day.date}</span>
                  {hasActivity && Icon && !isTodayDate && (
                    <div className="absolute bottom-0.5 left-1/2 -translate-x-1/2">
                      <div className={cn(taskConfig?.color, "rounded-full p-0.5")}>
                        <Icon className="h-1.5 w-1.5 md:h-2 md:w-2 text-white" />
                      </div>
                    </div>
                  )}
                  {dayTasks.length > 1 && (
                    <Badge
                      variant="secondary"
                      className="absolute -top-1 -right-1 h-4 w-4 p-0 text-[8px] flex items-center justify-center"
                    >
                      {dayTasks.length}
                    </Badge>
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
              <span className="text-gray-700">Pest Control</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="bg-amber-700 rounded-full p-0.5">
                <Sprout className="h-1.5 w-1.5 md:h-2 md:w-2 text-white" />
              </div>
              <span className="text-gray-700">Soil Management</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="bg-gray-600 rounded-full p-0.5">
                <Sprout className="h-1.5 w-1.5 md:h-2 md:w-2 text-white" />
              </div>
              <span className="text-gray-700">Land Preparation</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Task Details Dialog */}
      <Dialog open={showTaskDialog} onOpenChange={setShowTaskDialog}>
        <DialogContent>
          {selectedDate && (
            <>
              <DialogHeader>
                <DialogTitle>
                  Tasks for{" "}
                  {selectedDate.toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </DialogTitle>
                <DialogDescription>{getTasksForDate(selectedDate).length} task(s) scheduled</DialogDescription>
              </DialogHeader>
              <div className="space-y-3">
                {getTasksForDate(selectedDate).map((task, index) => {
                  const taskConfig = activityConfig[task.category as keyof typeof activityConfig]
                  const Icon = taskConfig?.icon

                  return (
                    <div
                      key={index}
                      className={cn(
                        "flex items-start gap-3 p-3 rounded-lg border-2",
                        task.completed ? "bg-green-50 border-green-200" : "bg-white border-gray-200",
                      )}
                    >
                      {Icon && (
                        <div className={cn(taskConfig.color, "p-2 rounded-lg")}>
                          <Icon className="h-4 w-4 text-white" />
                        </div>
                      )}
                      <div className="flex-1">
                        <p className={cn("font-medium", task.completed && "line-through text-gray-500")}>
                          {task.title}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {task.category}
                          </Badge>
                          <Badge variant={task.priority === "high" ? "destructive" : "secondary"} className="text-xs">
                            {task.priority}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
