"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ChevronDown,
  ChevronRight,
  Info,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Sprout,
  Droplets,
  Leaf,
  TrendingUp,
  Package,
  Wheat,
  Settings,
  MapPin,
  Thermometer,
  CloudRain,
  Users,
  DollarSign,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

interface AdaptiveSettings {
  farmSize: number
  soilType: string
  climateZone: string
  waterSource: string
  experienceLevel: "beginner" | "intermediate" | "expert"
  budget: "low" | "medium" | "high"
  laborAvailability: "limited" | "adequate" | "abundant"
  machinerAccess: boolean
}

interface WeatherData {
  temperature: number
  humidity: number
  rainfall: number
  forecast: string[]
}

interface DynamicTask {
  id: string
  name: string
  description: string
  dueDate: string
  completed: boolean
  priority: "high" | "medium" | "low"
  category: string
  materials: string[]
  cost: number
  laborHours: number
  weatherDependent: boolean
  skillLevel: "basic" | "intermediate" | "advanced"
  adaptiveReasons: string[]
  alternatives: string[]
}

interface AdaptivePhase {
  id: string
  name: string
  description: string
  startDate: string
  endDate: string
  duration: number
  icon: any
  color: string
  tasks: DynamicTask[]
  progress: number
  adaptations: string[]
  criticalFactors: string[]
}

export function EnhancedDynamicChecklist() {
  const [mounted, setMounted] = useState(false)
  const [phases, setPhases] = useState<AdaptivePhase[]>([])
  const [adaptiveSettings, setAdaptiveSettings] = useState<AdaptiveSettings>({
    farmSize: 2.5,
    soilType: "loamy",
    climateZone: "tropical",
    waterSource: "borewell",
    experienceLevel: "intermediate",
    budget: "medium",
    laborAvailability: "adequate",
    machinerAccess: true,
  })
  const [weatherData, setWeatherData] = useState<WeatherData>({
    temperature: 28,
    humidity: 65,
    rainfall: 0,
    forecast: ["sunny", "cloudy", "rainy"],
  })
  const [expandedPhases, setExpandedPhases] = useState<Set<string>>(new Set())
  const [selectedTask, setSelectedTask] = useState<DynamicTask | null>(null)
  const [showSettings, setShowSettings] = useState(false)
  const [showTaskDetails, setShowTaskDetails] = useState(false)
  const [adaptationMode, setAdaptationMode] = useState<"auto" | "manual">("auto")
  const [todaysTasks, setTodaysTasks] = useState<DynamicTask[]>([])
  const [nextAvailableTaskId, setNextAvailableTaskId] = useState<string | null>(null)

  // Dynamic adaptation engine
  const adaptChecklistToConditions = () => {
    const basePhases = getBaseChecklistPhases()
    
    return basePhases.map(phase => {
      const adaptedTasks = phase.tasks.map(task => adaptTask(task, adaptiveSettings, weatherData))
      const adaptations = generateAdaptations(phase, adaptiveSettings, weatherData)
      
      return {
        ...phase,
        tasks: adaptedTasks,
        adaptations,
        criticalFactors: getCriticalFactors(phase, adaptiveSettings)
      }
    })
  }

  const adaptTask = (task: DynamicTask, settings: AdaptiveSettings, weather: WeatherData): DynamicTask => {
    let adaptedTask = { ...task }
    let adaptiveReasons: string[] = []
    let alternatives: string[] = []

    // Soil type adaptations
    if (settings.soilType === "clay" && task.category === "Irrigation") {
      adaptedTask.description += " (Reduce frequency for clay soil)"
      adaptiveReasons.push("Clay soil retains water longer")
    }

    // Farm size adaptations
    if (settings.farmSize > 5 && task.category === "Pest Management") {
      adaptedTask.materials.push("Tractor-mounted sprayer")
      adaptiveReasons.push("Large farm requires efficient pest control")
    }

    // Budget adaptations
    if (settings.budget === "low" && task.cost > 2000) {
      alternatives.push("Use organic alternatives", "Rent equipment instead of buying")
      adaptiveReasons.push("Budget optimization suggested")
    }

    // Experience level adaptations
    if (settings.experienceLevel === "beginner" && task.skillLevel === "advanced") {
      adaptedTask.description += " (Consider hiring expert help)"
      alternatives.push("Hire agricultural consultant", "Attend training session")
    }

    // Weather adaptations
    if (task.weatherDependent && weather.rainfall > 50) {
      adaptedTask.description += " (Postpone if heavy rain expected)"
      adaptiveReasons.push("Weather conditions affect timing")
    }

    return {
      ...adaptedTask,
      adaptiveReasons,
      alternatives
    }
  }

  const generateAdaptations = (phase: AdaptivePhase, settings: AdaptiveSettings, weather: WeatherData): string[] => {
    const adaptations: string[] = []

    if (phase.name.includes("Sowing") && weather.rainfall < 20) {
      adaptations.push("Ensure adequate irrigation before sowing")
    }

    if (phase.name.includes("Pest") && settings.experienceLevel === "beginner") {
      adaptations.push("Focus on preventive measures rather than reactive treatments")
    }

    if (settings.budget === "low") {
      adaptations.push("Prioritize high-impact, low-cost activities in this phase")
    }

    return adaptations
  }

  const getCriticalFactors = (phase: AdaptivePhase, settings: AdaptiveSettings): string[] => {
    const factors: string[] = []

    if (phase.name.includes("Irrigation")) {
      factors.push(`Water source: ${settings.waterSource}`, `Farm size: ${settings.farmSize} acres`)
    }

    if (phase.name.includes("Harvest")) {
      factors.push(`Labor: ${settings.laborAvailability}`, `Machinery: ${settings.machinerAccess ? "Available" : "Not available"}`)
    }

    return factors
  }

  const getBaseChecklistPhases = (): AdaptivePhase[] => {
    // Use a fixed date for SSR consistency, then hydrate on client
    const baseDate = mounted ? new Date() : new Date('2024-11-01')
    const today = new Date(baseDate)
    const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000)
    const dayAfter = new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000)
    
    return [
      {
        id: "adaptive-prep",
        name: "Today's Land Preparation",
        description: "Soil preparation tasks for today",
        startDate: today.toISOString(),
        endDate: tomorrow.toISOString(),
        duration: 1,
        icon: Sprout,
        color: "bg-amber-500",
        progress: 0,
        adaptations: [],
        criticalFactors: [],
        tasks: [
          {
            id: "morning-soil-check",
            name: "Morning Soil Moisture Check",
            description: "Check soil moisture levels in different field sections",
            dueDate: today.toISOString(),
            completed: false,
            priority: "high",
            category: "Soil Management",
            materials: ["Soil moisture meter", "Notebook"],
            cost: 200,
            laborHours: 1,
            weatherDependent: false,
            skillLevel: "basic",
            adaptiveReasons: [],
            alternatives: []
          },
          {
            id: "fertilizer-prep",
            name: "Prepare Fertilizer Mix",
            description: "Mix fertilizers according to soil test recommendations",
            dueDate: today.toISOString(),
            completed: false,
            priority: "high",
            category: "Fertilizer Application",
            materials: ["NPK fertilizer", "Mixing equipment", "Measuring tools"],
            cost: 1500,
            laborHours: 2,
            weatherDependent: false,
            skillLevel: "intermediate",
            adaptiveReasons: [],
            alternatives: []
          },
          {
            id: "irrigation-system-check",
            name: "Check Irrigation System",
            description: "Inspect and test all irrigation equipment",
            dueDate: today.toISOString(),
            completed: false,
            priority: "medium",
            category: "Irrigation",
            materials: ["Tools", "Spare parts"],
            cost: 300,
            laborHours: 1.5,
            weatherDependent: false,
            skillLevel: "intermediate",
            adaptiveReasons: [],
            alternatives: []
          }
        ]
      },
      {
        id: "smart-sowing",
        name: "Tomorrow's Sowing Tasks",
        description: "Precision sowing activities",
        startDate: tomorrow.toISOString(),
        endDate: dayAfter.toISOString(),
        duration: 1,
        icon: Leaf,
        color: "bg-green-500",
        progress: 0,
        adaptations: [],
        criticalFactors: [],
        tasks: [
          {
            id: "seed-treatment-tomorrow",
            name: "Seed Treatment Process",
            description: "Treat seeds with fungicide and bio-fertilizers",
            dueDate: tomorrow.toISOString(),
            completed: false,
            priority: "high",
            category: "Seed Management",
            materials: ["Seeds", "Fungicide", "Bio-fertilizers"],
            cost: 800,
            laborHours: 3,
            weatherDependent: false,
            skillLevel: "intermediate",
            adaptiveReasons: [],
            alternatives: []
          }
        ]
      },
      {
        id: "water-nutrient",
        name: "Upcoming Water Management",
        description: "Future irrigation and fertilization tasks",
        startDate: dayAfter.toISOString(),
        endDate: new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        duration: 5,
        icon: Droplets,
        color: "bg-blue-500",
        progress: 0,
        adaptations: [],
        criticalFactors: [],
        tasks: [
          {
            id: "weekly-irrigation-plan",
            name: "Weekly Irrigation Planning",
            description: "Plan irrigation schedule for the week",
            dueDate: dayAfter.toISOString(),
            completed: false,
            priority: "medium",
            category: "Irrigation",
            materials: ["Weather data", "Moisture sensors"],
            cost: 500,
            laborHours: 2,
            weatherDependent: true,
            skillLevel: "intermediate",
            adaptiveReasons: [],
            alternatives: []
          }
        ]
      }
    ]
  }

  // Get today's tasks based on due dates
  const getTodaysTasks = (phases: AdaptivePhase[]): DynamicTask[] => {
    // Use consistent date for SSR/client hydration
    const today = mounted ? new Date() : new Date('2024-11-01')
    const todayStr = today.toDateString()
    
    const allTasks: DynamicTask[] = []
    phases.forEach(phase => {
      phase.tasks.forEach(task => {
        const taskDate = new Date(task.dueDate)
        if (taskDate.toDateString() === todayStr) {
          allTasks.push({ ...task, phaseId: phase.id } as DynamicTask & { phaseId: string })
        }
      })
    })
    
    // Sort by priority (high -> medium -> low) and then by time
    return allTasks.sort((a, b) => {
      const priorityOrder = { high: 0, medium: 1, low: 2 }
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[a.priority] - priorityOrder[b.priority]
      }
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
    })
  }

  // Get the next available task that can be completed
  const getNextAvailableTask = (tasks: DynamicTask[]): string | null => {
    // Find the first incomplete task
    const nextTask = tasks.find(task => !task.completed)
    return nextTask?.id || null
  }

  // Check if a task can be completed (sequential completion logic)
  const canCompleteTask = (taskId: string, tasks: DynamicTask[]): boolean => {
    const taskIndex = tasks.findIndex(task => task.id === taskId)
    if (taskIndex === -1) return false
    
    // Check if all previous tasks are completed
    for (let i = 0; i < taskIndex; i++) {
      if (!tasks[i].completed) {
        return false
      }
    }
    return true
  }

  // Handle task completion with sequential logic
  const handleTaskCompletion = (taskId: string, checked: boolean) => {
    const todaysTasksList = getTodaysTasks(phases)
    
    if (checked && !canCompleteTask(taskId, todaysTasksList)) {
      // Show warning that previous tasks must be completed first
      alert("Please complete the previous tasks in order before marking this one as complete!")
      return
    }

    // Update task completion in phases
    setPhases(prev => prev.map(phase => ({
      ...phase,
      tasks: phase.tasks.map(task => 
        task.id === taskId ? { ...task, completed: !!checked } : task
      )
    })))
  }

  // Hydration safety
  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    
    const adaptedPhases = adaptChecklistToConditions()
    setPhases(adaptedPhases)
    
    // Update today's tasks and next available task
    const todaysTasksList = getTodaysTasks(adaptedPhases)
    setTodaysTasks(todaysTasksList)
    setNextAvailableTaskId(getNextAvailableTask(todaysTasksList))
  }, [adaptiveSettings, weatherData, mounted])

  // Update today's tasks when phases change
  useEffect(() => {
    if (!mounted) return
    
    const todaysTasksList = getTodaysTasks(phases)
    setTodaysTasks(todaysTasksList)
    setNextAvailableTaskId(getNextAvailableTask(todaysTasksList))
  }, [phases, mounted])

  const overallProgress = Math.round(
    phases.reduce((sum, phase) => {
      const completed = phase.tasks.filter(t => t.completed).length
      const total = phase.tasks.length
      return sum + (total > 0 ? (completed / total) * 100 : 0)
    }, 0) / Math.max(phases.length, 1)
  )

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted) {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Loading Smart Checklist...</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Today's Tasks - Priority Section */}
      {todaysTasks.length > 0 && (
        <Card className="border-2 border-green-400 bg-gradient-to-r from-green-50 to-emerald-50">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-green-500">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl text-green-800">Today's Tasks</CardTitle>
                <CardDescription className="text-green-600">
                  Complete tasks in order - {todaysTasks.filter(t => t.completed).length} of {todaysTasks.length} completed
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todaysTasks.map((task, index) => {
                const canComplete = canCompleteTask(task.id, todaysTasks)
                const isNext = task.id === nextAvailableTaskId
                
                return (
                  <div 
                    key={task.id} 
                    className={cn(
                      "flex items-start gap-3 p-4 rounded-lg border-2 transition-all duration-200",
                      task.completed && "bg-green-100 border-green-300",
                      isNext && !task.completed && "bg-yellow-50 border-yellow-400 shadow-md",
                      !canComplete && !task.completed && "bg-gray-50 border-gray-200 opacity-60",
                      canComplete && !task.completed && "bg-white border-green-200 hover:border-green-300"
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-gray-500 min-w-[24px]">
                        {index + 1}.
                      </span>
                      <Checkbox 
                        checked={task.completed}
                        disabled={!canComplete && !task.completed}
                        onCheckedChange={(checked) => handleTaskCompletion(task.id, !!checked)}
                        className={cn(
                          canComplete && !task.completed && "border-green-400",
                          isNext && "border-yellow-500"
                        )}
                      />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className={cn(
                          "font-semibold",
                          task.completed && "line-through text-gray-500",
                          isNext && "text-yellow-700",
                          canComplete && !task.completed && "text-green-700"
                        )}>
                          {task.name}
                        </h4>
                        <Badge variant="outline" className={cn(
                          "text-xs",
                          task.priority === "high" && "bg-red-100 text-red-700 border-red-300",
                          task.priority === "medium" && "bg-yellow-100 text-yellow-700 border-yellow-300",
                          task.priority === "low" && "bg-green-100 text-green-700 border-green-300"
                        )}>
                          {task.priority}
                        </Badge>
                        {isNext && (
                          <Badge className="bg-yellow-500 text-white text-xs animate-pulse">
                            Next Task
                          </Badge>
                        )}
                        {!canComplete && !task.completed && (
                          <Badge variant="outline" className="text-xs bg-gray-100 text-gray-600">
                            Locked
                          </Badge>
                        )}
                      </div>
                      
                      <p className={cn(
                        "text-sm mb-2",
                        task.completed && "text-gray-500",
                        !canComplete && !task.completed && "text-gray-400"
                      )}>
                        {task.description}
                      </p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                        <span className="flex items-center gap-1">
                          <DollarSign className="h-3 w-3" />
                          ₹{task.cost}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {task.laborHours}h
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          Today
                        </span>
                        <span className="capitalize">{task.skillLevel}</span>
                      </div>

                      {/* Sequential completion message */}
                      {!canComplete && !task.completed && (
                        <div className="mt-2 p-2 bg-gray-100 rounded text-xs text-gray-600">
                          <AlertTriangle className="h-3 w-3 inline mr-1" />
                          Complete previous tasks to unlock this one
                        </div>
                      )}

                      {/* Next task guidance */}
                      {isNext && (
                        <div className="mt-2 p-2 bg-yellow-100 rounded text-xs text-yellow-800">
                          <CheckCircle2 className="h-3 w-3 inline mr-1" />
                          This is your next task to complete
                        </div>
                      )}

                      {/* Adaptive information */}
                      {task.adaptiveReasons.length > 0 && (
                        <div className="mt-2 p-2 bg-blue-50 rounded border-l-2 border-l-blue-400">
                          <p className="text-xs font-semibold text-blue-800">Adapted for you:</p>
                          {task.adaptiveReasons.map((reason, reasonIndex) => (
                            <p key={reasonIndex} className="text-xs text-blue-700">• {reason}</p>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <Button 
                      size="sm" 
                      variant="ghost"
                      onClick={() => {
                        setSelectedTask(task)
                        setShowTaskDetails(true)
                      }}
                      disabled={!canComplete && !task.completed}
                    >
                      <Info className="h-4 w-4" />
                    </Button>
                  </div>
                )
              })}
            </div>
            
            {/* Progress for today's tasks */}
            <div className="mt-4 p-3 bg-white rounded-lg border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Today's Progress</span>
                <span className="text-sm text-muted-foreground">
                  {todaysTasks.filter(t => t.completed).length}/{todaysTasks.length} completed
                </span>
              </div>
              <Progress 
                value={(todaysTasks.filter(t => t.completed).length / todaysTasks.length) * 100} 
                className="h-2"
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Adaptive Dashboard Header */}
      <Card className="bg-gradient-to-r from-blue-50 via-green-50 to-yellow-50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl text-green-800">Smart Adaptive Checklist</CardTitle>
              <CardDescription className="text-green-600">
                Dynamically adapted to your farm conditions
              </CardDescription>
            </div>
            <Button onClick={() => setShowSettings(true)} variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Adapt Settings
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-blue-600" />
              <span className="text-sm">{adaptiveSettings.farmSize} acres</span>
            </div>
            <div className="flex items-center gap-2">
              <Thermometer className="h-4 w-4 text-orange-600" />
              <span className="text-sm">{weatherData.temperature}°C</span>
            </div>
            <div className="flex items-center gap-2">
              <CloudRain className="h-4 w-4 text-blue-600" />
              <span className="text-sm">{weatherData.rainfall}mm</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-purple-600" />
              <span className="text-sm capitalize">{adaptiveSettings.experienceLevel}</span>
            </div>
          </div>
          <Progress value={overallProgress} className="h-3" />
          <p className="text-sm text-muted-foreground mt-2">{overallProgress}% Complete</p>
        </CardContent>
      </Card>

      {/* Adaptive Phases */}
      {phases.map((phase) => (
        <Card key={phase.id} className="border-l-4 border-l-green-500">
          <CardHeader 
            className="cursor-pointer hover:bg-accent/50"
            onClick={() => {
              const newExpanded = new Set(expandedPhases)
              if (newExpanded.has(phase.id)) {
                newExpanded.delete(phase.id)
              } else {
                newExpanded.add(phase.id)
              }
              setExpandedPhases(newExpanded)
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={cn("p-2 rounded-lg", phase.color)}>
                  <phase.icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <CardTitle className="text-lg">{phase.name}</CardTitle>
                  <CardDescription>{phase.description}</CardDescription>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Badge variant="secondary">{phase.tasks.length} tasks</Badge>
                {expandedPhases.has(phase.id) ? <ChevronDown /> : <ChevronRight />}
              </div>
            </div>
            
            {/* Adaptations */}
            {phase.adaptations.length > 0 && (
              <div className="mt-3 space-y-1">
                {phase.adaptations.map((adaptation, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-blue-700">
                    <Info className="h-3 w-3" />
                    {adaptation}
                  </div>
                ))}
              </div>
            )}
          </CardHeader>

          {expandedPhases.has(phase.id) && (
            <CardContent>
              {/* Critical Factors */}
              {phase.criticalFactors.length > 0 && (
                <div className="mb-4 p-3 bg-yellow-50 rounded-lg border-l-4 border-l-yellow-400">
                  <h4 className="font-semibold text-sm mb-2">Critical Factors:</h4>
                  <div className="space-y-1">
                    {phase.criticalFactors.map((factor, index) => (
                      <p key={index} className="text-xs text-yellow-800">{factor}</p>
                    ))}
                  </div>
                </div>
              )}

              {/* Tasks */}
              <div className="space-y-3">
                {phase.tasks.map((task) => (
                  <div key={task.id} className="border rounded-lg p-3 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-3">
                      <Checkbox 
                        checked={task.completed}
                        onCheckedChange={(checked) => handleTaskCompletion(task.id, !!checked)}
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold">{task.name}</h4>
                          <Badge variant="outline" className={cn(
                            "text-xs",
                            task.priority === "high" && "bg-red-100 text-red-700",
                            task.priority === "medium" && "bg-yellow-100 text-yellow-700",
                            task.priority === "low" && "bg-green-100 text-green-700"
                          )}>
                            {task.priority}
                          </Badge>
                          {task.weatherDependent && (
                            <Badge variant="outline" className="text-xs bg-blue-100 text-blue-700">
                              Weather Dependent
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{task.description}</p>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                          <span>Cost: ₹{task.cost}</span>
                          <span>Labor: {task.laborHours}h</span>
                          <span>Due: {typeof window !== 'undefined' ? new Date(task.dueDate).toLocaleDateString() : task.dueDate}</span>
                          <span>Level: {task.skillLevel}</span>
                        </div>

                        {/* Adaptive Reasons */}
                        {task.adaptiveReasons.length > 0 && (
                          <div className="mt-2 p-2 bg-blue-50 rounded border-l-2 border-l-blue-400">
                            <p className="text-xs font-semibold text-blue-800">Adapted because:</p>
                            {task.adaptiveReasons.map((reason, index) => (
                              <p key={index} className="text-xs text-blue-700">• {reason}</p>
                            ))}
                          </div>
                        )}

                        {/* Alternatives */}
                        {task.alternatives.length > 0 && (
                          <div className="mt-2 p-2 bg-green-50 rounded border-l-2 border-l-green-400">
                            <p className="text-xs font-semibold text-green-800">Alternatives:</p>
                            {task.alternatives.map((alt, index) => (
                              <p key={index} className="text-xs text-green-700">• {alt}</p>
                            ))}
                          </div>
                        )}
                      </div>
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={() => {
                          setSelectedTask(task)
                          setShowTaskDetails(true)
                        }}
                      >
                        <Info className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          )}
        </Card>
      ))}

      {/* Settings Dialog */}
      <Dialog open={showSettings} onOpenChange={setShowSettings}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Adaptive Settings</DialogTitle>
            <DialogDescription>
              Configure your farm conditions for personalized recommendations
            </DialogDescription>
          </DialogHeader>
          
          <Tabs defaultValue="farm" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="farm">Farm Details</TabsTrigger>
              <TabsTrigger value="resources">Resources</TabsTrigger>
              <TabsTrigger value="preferences">Preferences</TabsTrigger>
            </TabsList>
            
            <TabsContent value="farm" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="farmSize">Farm Size (acres)</Label>
                  <Input 
                    id="farmSize" 
                    type="number" 
                    value={adaptiveSettings.farmSize}
                    onChange={(e) => setAdaptiveSettings({
                      ...adaptiveSettings,
                      farmSize: parseFloat(e.target.value)
                    })}
                  />
                </div>
                <div>
                  <Label htmlFor="soilType">Soil Type</Label>
                  <Select value={adaptiveSettings.soilType} onValueChange={(value) => 
                    setAdaptiveSettings({...adaptiveSettings, soilType: value})
                  }>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="clay">Clay</SelectItem>
                      <SelectItem value="loamy">Loamy</SelectItem>
                      <SelectItem value="sandy">Sandy</SelectItem>
                      <SelectItem value="silt">Silt</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="resources" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Budget Level</Label>
                  <Select value={adaptiveSettings.budget} onValueChange={(value: "low" | "medium" | "high") => 
                    setAdaptiveSettings({...adaptiveSettings, budget: value})
                  }>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low Budget</SelectItem>
                      <SelectItem value="medium">Medium Budget</SelectItem>
                      <SelectItem value="high">High Budget</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Labor Availability</Label>
                  <Select value={adaptiveSettings.laborAvailability} onValueChange={(value: "limited" | "adequate" | "abundant") => 
                    setAdaptiveSettings({...adaptiveSettings, laborAvailability: value})
                  }>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="limited">Limited</SelectItem>
                      <SelectItem value="adequate">Adequate</SelectItem>
                      <SelectItem value="abundant">Abundant</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="preferences" className="space-y-4">
              <div>
                <Label>Experience Level</Label>
                <Select value={adaptiveSettings.experienceLevel} onValueChange={(value: "beginner" | "intermediate" | "expert") => 
                  setAdaptiveSettings({...adaptiveSettings, experienceLevel: value})
                }>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="expert">Expert</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
    </div>
  )
}