"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Checkbox } from "@/components/ui/checkbox"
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
  FlowerIcon,
  TreePine,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { generateCropChecklist } from "@/app/checklist/actions"
import { useLanguage } from "@/lib/language-context"

interface Task {
  id: string
  name: string
  description: string
  dueDate: string
  completed: boolean
  priority: "high" | "medium" | "low"
  category: string
  materials: string[]
  cost: number
  why: string
  impact: string
  instructions: string[]
}

interface Phase {
  id: string
  name: string
  description: string
  startDate: string
  endDate: string
  duration: number
  icon: any
  color: string
  tasks: Task[]
  progress: number
}

// Icon mapping function to convert string names to React components
const getIconComponent = (iconName: string | any) => {
  if (typeof iconName !== 'string') {
    return iconName // Already a component
  }
  
  const iconMap: Record<string, any> = {
    Sprout,
    Seedling: Sprout, // Use Sprout as fallback for Seedling
    Leaf,
    Flower: FlowerIcon,
    Grain: Wheat, // Use Wheat for Grain
    Harvest: Package, // Use Package for Harvest
    Droplets,
    TrendingUp,
    Package,
    Clock,
    Wheat,
    TreePine,
  }
  
  return iconMap[iconName] || Sprout // Default to Sprout if not found
}

// Function to assign appropriate icons based on phase names
const getPhaseIcon = (phaseName: string, index: number) => {
  const name = phaseName.toLowerCase()
  
  if (name.includes('soil') || name.includes('prep') || name.includes('land')) {
    return Sprout
  } else if (name.includes('sow') || name.includes('seed') || name.includes('plant')) {
    return Sprout
  } else if (name.includes('vegetat') || name.includes('growth')) {
    return Leaf
  } else if (name.includes('flower') || name.includes('bloom')) {
    return FlowerIcon
  } else if (name.includes('grain') || name.includes('filling') || name.includes('matur')) {
    return Wheat
  } else if (name.includes('harvest') || name.includes('post')) {
    return Package
  } else if (name.includes('irrigat') || name.includes('water')) {
    return Droplets
  } else if (name.includes('pest') || name.includes('disease')) {
    return AlertTriangle
  } else {
    // Default icons based on phase order
    const defaultIcons = [Sprout, Leaf, TrendingUp, FlowerIcon, Wheat, Package]
    return defaultIcons[index % defaultIcons.length] || Sprout
  }
}

export function DynamicChecklist() {
  const { t } = useLanguage()
  const [mounted, setMounted] = useState(false)
  const [phases, setPhases] = useState<Phase[]>([])
  const [expandedPhases, setExpandedPhases] = useState<Set<string>>(new Set(["phase-1"]))
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [loading, setLoading] = useState(true)
  const [overallProgress, setOverallProgress] = useState(0)

  // Farmer profile data (in real app, this would come from user context)
  const farmerProfile = {
    crop: "Rice",
    variety: "Sali variety",
    sowingDate: "2024-11-15",
    fieldSize: 3.5,
    location: "Assam",
    soilType: "Loamy",
    irrigationType: "Borewell + Rainwater harvesting",
  }

  // Hydration safety
  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted) {
      loadChecklist()
    }
  }, [mounted])

  const loadChecklist = async () => {
    setLoading(true)
    try {
      // Use default checklist for better performance
      const defaultPhases = getDefaultChecklist()
      setPhases(defaultPhases)
      calculateOverallProgress(defaultPhases)
    } catch (error) {
      console.error("[v0] Error loading checklist:", error)
      const defaultPhases = getDefaultChecklist()
      setPhases(defaultPhases)
      calculateOverallProgress(defaultPhases)
    } finally {
      setLoading(false)
    }
  }

  const getDefaultChecklist = (): Phase[] => {
    // Use consistent dates for SSR/client hydration
    const today = mounted ? new Date() : new Date('2024-11-01')
    const sowingDate = new Date(farmerProfile.sowingDate)

    return [
      {
        id: "phase-1",
        name: "Pre-Sowing Preparation",
        description: "Prepare field and materials before sowing",
        startDate: new Date(sowingDate.getTime() - 14 * 24 * 60 * 60 * 1000).toISOString(),
        endDate: sowingDate.toISOString(),
        duration: 14,
        icon: Sprout,
        color: "bg-amber-500",
        progress: 60,
        tasks: [
          {
            id: "task-1-1",
            name: "Soil Testing",
            description: "Get soil tested for NPK levels and pH",
            dueDate: new Date(sowingDate.getTime() - 12 * 24 * 60 * 60 * 1000).toISOString(),
            completed: true,
            priority: "high",
            category: "Soil Management",
            materials: ["Soil sample bag", "Testing kit"],
            cost: 500,
            why: "Understanding soil health helps optimize fertilizer use and improve yield",
            impact: "Can increase yield by 15-20% with proper nutrient management",
            instructions: [
              "Collect soil samples from 5-6 spots in the field",
              "Mix samples and take 500g to testing center",
              "Get report within 3-5 days",
            ],
          },
          {
            id: "task-1-2",
            name: "Land Plowing",
            description: "Deep plowing to 15-20 cm depth",
            dueDate: new Date(sowingDate.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(),
            completed: true,
            priority: "high",
            category: "Land Preparation",
            materials: ["Tractor", "Plow"],
            cost: 2000,
            why: "Proper plowing improves soil aeration and water retention",
            impact: "Essential for root development and water management",
            instructions: [
              "Plow when soil moisture is optimal (not too wet or dry)",
              "Ensure uniform depth across the field",
              "Remove any large clods or debris",
            ],
          },
          {
            id: "task-1-3",
            name: "Seed Procurement",
            description: "Purchase certified Sali variety seeds",
            dueDate: new Date(sowingDate.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString(),
            completed: false,
            priority: "high",
            category: "Input Procurement",
            materials: ["Certified seeds - 40 kg"],
            cost: 3200,
            why: "Certified seeds ensure better germination and disease resistance",
            impact: "Can improve yield by 10-15% compared to farm-saved seeds",
            instructions: [
              "Buy from authorized dealer only",
              "Check seed certification tag",
              "Store in cool, dry place until sowing",
            ],
          },
          {
            id: "task-1-4",
            name: "Seed Treatment",
            description: "Treat seeds with fungicide and bio-fertilizer",
            dueDate: new Date(sowingDate.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
            completed: false,
            priority: "medium",
            category: "Seed Management",
            materials: ["Carbendazim 50g", "Azospirillum 200g"],
            cost: 400,
            why: "Protects seeds from soil-borne diseases and improves germination",
            impact: "Reduces seedling mortality by 30-40%",
            instructions: [
              "Mix fungicide with water as per label",
              "Soak seeds for 30 minutes",
              "Dry in shade before sowing",
            ],
          },
        ],
      },
      {
        id: "phase-2",
        name: "Sowing Phase",
        description: "Sowing and initial establishment",
        startDate: sowingDate.toISOString(),
        endDate: new Date(sowingDate.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        duration: 7,
        icon: Leaf,
        color: "bg-green-500",
        progress: 0,
        tasks: [
          {
            id: "task-2-1",
            name: "Sowing",
            description: "Sow seeds at recommended spacing and depth",
            dueDate: sowingDate.toISOString(),
            completed: false,
            priority: "high",
            category: "Sowing",
            materials: ["Seeds 40kg", "Seed drill or manual labor"],
            cost: 1500,
            why: "Proper sowing ensures uniform germination and plant stand",
            impact: "Critical for achieving target plant population",
            instructions: ["Sow at 20cm row spacing", "Depth: 2-3 cm", "Seed rate: 40 kg/acre for Sali variety"],
          },
          {
            id: "task-2-2",
            name: "First Irrigation",
            description: "Light irrigation immediately after sowing",
            dueDate: new Date(sowingDate.getTime() + 1 * 24 * 60 * 60 * 1000).toISOString(),
            completed: false,
            priority: "high",
            category: "Irrigation",
            materials: ["Water pump", "Irrigation pipes"],
            cost: 500,
            why: "Ensures seed-soil contact and triggers germination",
            impact: "Essential for germination within 3-5 days",
            instructions: [
              "Apply light irrigation (2-3 cm water)",
              "Ensure uniform water distribution",
              "Avoid waterlogging",
            ],
          },
        ],
      },
      {
        id: "phase-3",
        name: "Vegetative Phase",
        description: "Growth and development of plant structure",
        startDate: new Date(sowingDate.getTime() + 8 * 24 * 60 * 60 * 1000).toISOString(),
        endDate: new Date(sowingDate.getTime() + 40 * 24 * 60 * 60 * 1000).toISOString(),
        duration: 32,
        icon: TrendingUp,
        color: "bg-emerald-500",
        progress: 0,
        tasks: [
          {
            id: "task-3-1",
            name: "First Weeding",
            description: "Remove weeds manually or with herbicide",
            dueDate: new Date(sowingDate.getTime() + 15 * 24 * 60 * 60 * 1000).toISOString(),
            completed: false,
            priority: "high",
            category: "Weed Management",
            materials: ["Manual labor or herbicide"],
            cost: 2000,
            why: "Early weed control prevents competition for nutrients and light",
            impact: "Can prevent 20-30% yield loss",
            instructions: [
              "Weed when plants are 15-20 days old",
              "Use cono weeder or manual weeding",
              "If using herbicide, follow safety guidelines",
            ],
          },
          {
            id: "task-3-2",
            name: "First Top Dressing",
            description: "Apply nitrogen fertilizer (Urea 50 kg/acre)",
            dueDate: new Date(sowingDate.getTime() + 20 * 24 * 60 * 60 * 1000).toISOString(),
            completed: false,
            priority: "high",
            category: "Fertilizer Application",
            materials: ["Urea 50 kg"],
            cost: 1500,
            why: "Nitrogen boosts vegetative growth and tillering",
            impact: "Critical for achieving optimal plant height and tiller count",
            instructions: ["Apply when soil has moisture", "Broadcast uniformly", "Irrigate within 24 hours"],
          },
          {
            id: "task-3-3",
            name: "Pest Scouting",
            description: "Check for stem borer, leaf folder, and other pests",
            dueDate: new Date(sowingDate.getTime() + 25 * 24 * 60 * 60 * 1000).toISOString(),
            completed: false,
            priority: "medium",
            category: "Pest Management",
            materials: ["Pheromone traps", "Magnifying glass"],
            cost: 300,
            why: "Early detection prevents pest population buildup",
            impact: "Can prevent 15-25% yield loss from pest damage",
            instructions: [
              "Walk through field in zigzag pattern",
              "Check 10 plants per spot at 5 locations",
              "Note any pest damage or eggs",
            ],
          },
        ],
      },
      {
        id: "phase-4",
        name: "Flowering Phase",
        description: "Panicle initiation and flowering",
        startDate: new Date(sowingDate.getTime() + 41 * 24 * 60 * 60 * 1000).toISOString(),
        endDate: new Date(sowingDate.getTime() + 70 * 24 * 60 * 60 * 1000).toISOString(),
        duration: 29,
        icon: Droplets,
        color: "bg-blue-500",
        progress: 0,
        tasks: [
          {
            id: "task-4-1",
            name: "Second Top Dressing",
            description: "Apply nitrogen and potash fertilizer",
            dueDate: new Date(sowingDate.getTime() + 45 * 24 * 60 * 60 * 1000).toISOString(),
            completed: false,
            priority: "high",
            category: "Fertilizer Application",
            materials: ["Urea 30 kg", "MOP 20 kg"],
            cost: 1800,
            why: "Supports panicle development and grain filling",
            impact: "Critical for grain number and weight",
            instructions: [
              "Apply at panicle initiation stage",
              "Ensure adequate soil moisture",
              "Avoid application during flowering",
            ],
          },
          {
            id: "task-4-2",
            name: "Disease Monitoring",
            description: "Check for blast, sheath blight, and bacterial leaf blight",
            dueDate: new Date(sowingDate.getTime() + 50 * 24 * 60 * 60 * 1000).toISOString(),
            completed: false,
            priority: "high",
            category: "Disease Management",
            materials: ["Fungicide (if needed)"],
            cost: 1000,
            why: "Flowering stage is critical for disease management",
            impact: "Can prevent 30-50% yield loss from diseases",
            instructions: [
              "Scout field every 3-4 days",
              "Look for lesions, spots, or wilting",
              "Apply fungicide only if threshold crossed",
            ],
          },
        ],
      },
      {
        id: "phase-5",
        name: "Maturity Phase",
        description: "Grain filling and maturation",
        startDate: new Date(sowingDate.getTime() + 71 * 24 * 60 * 60 * 1000).toISOString(),
        endDate: new Date(sowingDate.getTime() + 85 * 24 * 60 * 60 * 1000).toISOString(),
        duration: 14,
        icon: Clock,
        color: "bg-orange-500",
        progress: 0,
        tasks: [
          {
            id: "task-5-1",
            name: "Stop Irrigation",
            description: "Stop irrigation 10-12 days before harvest",
            dueDate: new Date(sowingDate.getTime() + 75 * 24 * 60 * 60 * 1000).toISOString(),
            completed: false,
            priority: "high",
            category: "Irrigation",
            materials: [],
            cost: 0,
            why: "Allows field to dry for easy harvesting",
            impact: "Improves grain quality and reduces harvesting losses",
            instructions: [
              "Check grain moisture (should be 20-22%)",
              "Ensure field drains properly",
              "Monitor weather forecast",
            ],
          },
          {
            id: "task-5-2",
            name: "Harvest Preparation",
            description: "Arrange labor and machinery for harvest",
            dueDate: new Date(sowingDate.getTime() + 80 * 24 * 60 * 60 * 1000).toISOString(),
            completed: false,
            priority: "high",
            category: "Harvest Planning",
            materials: ["Harvester or manual labor", "Bags for grain"],
            cost: 3000,
            why: "Timely harvest prevents grain shattering and quality loss",
            impact: "Can prevent 5-10% post-harvest losses",
            instructions: [
              "Book harvester in advance",
              "Arrange 10-12 laborers if manual harvest",
              "Prepare storage area",
            ],
          },
        ],
      },
      {
        id: "phase-6",
        name: "Harvest & Post-Harvest",
        description: "Harvesting, threshing, and storage",
        startDate: new Date(sowingDate.getTime() + 86 * 24 * 60 * 60 * 1000).toISOString(),
        endDate: new Date(sowingDate.getTime() + 95 * 24 * 60 * 60 * 1000).toISOString(),
        duration: 9,
        icon: Package,
        color: "bg-purple-500",
        progress: 0,
        tasks: [
          {
            id: "task-6-1",
            name: "Harvesting",
            description: "Cut and collect paddy at optimal maturity",
            dueDate: new Date(sowingDate.getTime() + 87 * 24 * 60 * 60 * 1000).toISOString(),
            completed: false,
            priority: "high",
            category: "Harvest",
            materials: ["Harvester or sickles", "Labor"],
            cost: 3500,
            why: "Harvest at 80% grain maturity for best quality",
            impact: "Optimal timing ensures maximum yield and quality",
            instructions: [
              "Harvest when 80% grains are golden yellow",
              "Cut at 15-20 cm above ground",
              "Bundle and stack for drying if manual harvest",
            ],
          },
          {
            id: "task-6-2",
            name: "Threshing & Cleaning",
            description: "Separate grain from straw and clean",
            dueDate: new Date(sowingDate.getTime() + 90 * 24 * 60 * 60 * 1000).toISOString(),
            completed: false,
            priority: "high",
            category: "Post-Harvest",
            materials: ["Thresher", "Winnower"],
            cost: 2000,
            why: "Proper threshing minimizes grain damage",
            impact: "Affects grain quality and market price",
            instructions: [
              "Thresh within 2-3 days of harvest",
              "Clean grain to remove chaff and stones",
              "Check moisture content (should be 12-14%)",
            ],
          },
          {
            id: "task-6-3",
            name: "Storage & Marketing",
            description: "Store grain properly and plan selling",
            dueDate: new Date(sowingDate.getTime() + 93 * 24 * 60 * 60 * 1000).toISOString(),
            completed: false,
            priority: "medium",
            category: "Marketing",
            materials: ["Storage bags", "Pesticide for storage"],
            cost: 1000,
            why: "Proper storage prevents pest and moisture damage",
            impact: "Can prevent 5-15% post-harvest losses",
            instructions: [
              "Store in clean, dry place",
              "Use proper storage bags",
              "Check market prices before selling",
            ],
          },
        ],
      },
    ]
  }

  const calculateOverallProgress = (phasesData: Phase[]) => {
    const totalTasks = phasesData.reduce((sum, phase) => sum + phase.tasks.length, 0)
    const completedTasks = phasesData.reduce((sum, phase) => sum + phase.tasks.filter((t) => t.completed).length, 0)
    setOverallProgress(totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0)
  }

  const togglePhase = (phaseId: string) => {
    const newExpanded = new Set(expandedPhases)
    if (newExpanded.has(phaseId)) {
      newExpanded.delete(phaseId)
    } else {
      newExpanded.add(phaseId)
    }
    setExpandedPhases(newExpanded)
  }

  // Function to check if a task can be completed (sequential completion)
  const canCompleteTask = (phaseId: string, taskId: string): boolean => {
    const phase = phases.find(p => p.id === phaseId);
    if (!phase) return false;
    
    const taskIndex = phase.tasks.findIndex(t => t.id === taskId);
    if (taskIndex === -1) return false;
    
    // If it's the first task in the phase, check if previous phases are completed
    if (taskIndex === 0) {
      const phaseIndex = phases.findIndex(p => p.id === phaseId);
      if (phaseIndex === 0) return true; // First phase, first task is always available
      
      // Check if all previous phases are completed
      for (let i = 0; i < phaseIndex; i++) {
        const allCompleted = phases[i].tasks.every(t => t.completed);
        if (!allCompleted) return false;
      }
      return true;
    }
    
    // For other tasks, check if previous task is completed
    return phase.tasks[taskIndex - 1].completed;
  };

  const toggleTask = (phaseId: string, taskId: string) => {
    // Check if task can be completed
    const task = phases.find(p => p.id === phaseId)?.tasks.find(t => t.id === taskId);
    if (!task) return;
    
    // If trying to complete a task, check if it's allowed
    if (!task.completed && !canCompleteTask(phaseId, taskId)) {
      return; // Prevent completion if not sequential
    }
    
    setPhases((prevPhases) => {
      const newPhases = prevPhases.map((phase) => {
        if (phase.id === phaseId) {
          const newTasks = phase.tasks.map((task) => {
            if (task.id === taskId) {
              return { ...task, completed: !task.completed }
            }
            return task
          })
          const completedCount = newTasks.filter((t) => t.completed).length
          const progress = (completedCount / newTasks.length) * 100
          return { ...phase, tasks: newTasks, progress }
        }
        return phase
      })
      calculateOverallProgress(newPhases)
      return newPhases
    })
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500"
      case "medium":
        return "bg-yellow-500"
      case "low":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const getCurrentPhase = () => {
    const today = mounted ? new Date() : new Date('2024-11-01')
    return phases.find((phase) => {
      const start = new Date(phase.startDate)
      const end = new Date(phase.endDate)
      return today >= start && today <= end
    })
  }

  const currentPhase = getCurrentPhase()

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted || loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Loading Checklist...</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {/* Overall Progress Card */}
      <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">
                {farmerProfile.crop} - {farmerProfile.variety}
              </CardTitle>
              <CardDescription className="text-base mt-1">
                {farmerProfile.fieldSize} acres • {farmerProfile.location}
              </CardDescription>
            </div>
            <Badge variant="outline" className="text-lg px-4 py-2">
              {Math.round(overallProgress)}% Complete
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <Progress value={overallProgress} className="h-3" />
          {currentPhase && (
            <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              {(() => {
                const CurrentIcon = getIconComponent(currentPhase.icon)
                return <CurrentIcon className="h-4 w-4" />
              })()}
              <span>Current Phase: {currentPhase.name}</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Phase Cards */}
      {phases.map((phase, index) => {
        const isExpanded = expandedPhases.has(phase.id)
        const isCurrent = currentPhase?.id === phase.id
        const PhaseIcon = getIconComponent(phase.icon)

        return (
          <Card
            key={phase.id}
            className={cn("transition-all duration-200", isCurrent && "ring-2 ring-primary shadow-lg")}
          >
            <CardHeader
              className="cursor-pointer hover:bg-accent/50 transition-colors"
              onClick={() => togglePhase(phase.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn("p-2 rounded-lg", phase.color)}>
                    <PhaseIcon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg flex items-center gap-2">
                      {phase.name}
                      {isCurrent && (
                        <Badge variant="default" className="text-xs">
                          Active
                        </Badge>
                      )}
                    </CardTitle>
                    <CardDescription>{phase.description}</CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm font-medium">
                      {phase.tasks.filter((t) => t.completed).length}/{phase.tasks.length} tasks
                    </div>
                    <Progress value={phase.progress} className="w-24 h-2 mt-1" />
                  </div>
                  {isExpanded ? (
                    <ChevronDown className="h-5 w-5 text-muted-foreground" />
                  ) : (
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>
              </div>
            </CardHeader>

            {isExpanded && (
              <CardContent className="space-y-3 animate-slide-in-up">
                <div className="flex items-center gap-4 text-sm text-muted-foreground pb-3 border-b">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>
                      {new Date(phase.startDate).toLocaleDateString()} - {new Date(phase.endDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div>Duration: {phase.duration} days</div>
                </div>

                {phase.tasks.map((task, taskIndex) => {
                  const currentDate = mounted ? new Date() : new Date('2024-11-01')
                  const isOverdue = !task.completed && new Date(task.dueDate) < currentDate
                  const isDueToday =
                    !task.completed && new Date(task.dueDate).toDateString() === currentDate.toDateString()
                  const canComplete = canCompleteTask(phase.id, task.id)
                  const isLocked = !task.completed && !canComplete

                  return (
                    <div
                      key={task.id}
                      className={cn(
                        "flex items-start gap-3 p-3 rounded-lg border transition-colors",
                        task.completed && "bg-muted/50",
                        isOverdue && "border-red-500 bg-red-50 dark:bg-red-950/20",
                        isDueToday && "border-yellow-500 bg-yellow-50 dark:bg-yellow-950/20",
                        isLocked && "bg-gray-50 border-gray-200 opacity-60 dark:bg-gray-900/20",
                        canComplete && !task.completed && "border-green-200 bg-green-50/50 dark:bg-green-950/20"
                      )}
                    >
                      <div className="relative">
                        <Checkbox
                          checked={task.completed}
                          onCheckedChange={() => toggleTask(phase.id, task.id)}
                          className="mt-1"
                          disabled={isLocked}
                        />
                        {isLocked && (
                          <div className="absolute -top-1 -right-1 w-4 h-4 bg-gray-400 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs">🔒</span>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <span className={cn(
                            "font-medium", 
                            task.completed && "line-through text-muted-foreground",
                            isLocked && "text-gray-400"
                          )}>
                            {task.name}
                          </span>
                          <Badge variant="outline" className={cn("text-xs", getPriorityColor(task.priority))}>
                            {task.priority}
                          </Badge>
                          {canComplete && !task.completed && (
                            <Badge variant="default" className="text-xs bg-green-500">
                              ✓ Next Task
                            </Badge>
                          )}
                          {isLocked && (
                            <Badge variant="outline" className="text-xs border-gray-300 text-gray-500">
                              🔒 Locked
                            </Badge>
                          )}
                          {isOverdue && !isLocked && (
                            <Badge variant="destructive" className="text-xs">
                              <AlertTriangle className="h-3 w-3 mr-1" />
                              Overdue
                            </Badge>
                          )}
                          {isDueToday && !isLocked && (
                            <Badge variant="default" className="text-xs">
                              <Clock className="h-3 w-3 mr-1" />
                              Due Today
                            </Badge>
                          )}
                        </div>
                        <p className={cn("text-sm text-muted-foreground", isLocked && "text-gray-400")}>
                          {task.description}
                        </p>
                        {isLocked && (
                          <p className="text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded border border-amber-200">
                            ⚠️ Complete previous tasks to unlock this one
                          </p>
                        )}
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                          <span>Cost: ₹{task.cost}</span>
                          <span>{task.category}</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => setSelectedTask(task)}>
                        <Info className="h-4 w-4" />
                      </Button>
                    </div>
                  )
                })}
              </CardContent>
            )}
          </Card>
        )
      })}

      {/* Task Details Dialog */}
      <Dialog open={!!selectedTask} onOpenChange={() => setSelectedTask(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          {selectedTask && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">{selectedTask.name}</DialogTitle>
                <DialogDescription>{selectedTask.description}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Info className="h-4 w-4" />
                    Why This Task Matters
                  </h4>
                  <p className="text-sm text-muted-foreground">{selectedTask.why}</p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4" />
                    Impact
                  </h4>
                  <p className="text-sm text-muted-foreground">{selectedTask.impact}</p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Step-by-Step Instructions</h4>
                  <ol className="list-decimal list-inside space-y-2">
                    {selectedTask.instructions.map((instruction, index) => (
                      <li key={index} className="text-sm text-muted-foreground">
                        {instruction}
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Materials Needed</h4>
                  <ul className="list-disc list-inside space-y-1">
                    {selectedTask.materials.map((material, index) => (
                      <li key={index} className="text-sm text-muted-foreground">
                        {material}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <div className="text-sm text-muted-foreground">Estimated Cost</div>
                    <div className="text-2xl font-bold">₹{selectedTask.cost}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Due Date</div>
                    <div className="text-lg font-semibold">{new Date(selectedTask.dueDate).toLocaleDateString()}</div>
                  </div>
                </div>

                <Button
                  className="w-full"
                  onClick={() => {
                    // Mark task as complete
                    const phase = phases.find((p) => p.tasks.some((t) => t.id === selectedTask.id))
                    if (phase) {
                      toggleTask(phase.id, selectedTask.id)
                    }
                    setSelectedTask(null)
                  }}
                >
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Mark as Complete
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
