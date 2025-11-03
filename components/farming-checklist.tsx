"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import {
  Sprout,
  Droplets,
  Bug,
  Wheat,
  ChevronDown,
  ChevronUp,
  Info,
  Volume2,
  Sparkles,
  Loader2,
  CheckCircle2,
  Tractor,
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { generateChecklist, explainTask } from "@/app/checklist/actions"
import { cn } from "@/lib/utils"

interface Task {
  id: string
  title: string
  description: string
  completed: boolean
}

interface Phase {
  id: string
  name: string
  icon: any
  color: string
  tasks: Task[]
  progress: number
}

const LANGUAGES = [
  { code: "en", name: "English", voice: "en-US" },
  { code: "ta", name: "Tamil", voice: "ta-IN" },
  { code: "hi", name: "Hindi", voice: "hi-IN" },
  { code: "te", name: "Telugu", voice: "te-IN" },
  { code: "gu", name: "Gujarati", voice: "gu-IN" },
  { code: "mr", name: "Marathi", voice: "mr-IN" },
]

export function FarmingChecklist() {
  const [language, setLanguage] = useState("en")
  const [expandedPhase, setExpandedPhase] = useState<string | null>(null)
  const [phases, setPhases] = useState<Phase[]>([
    {
      id: "soil-prep",
      name: "Soil Preparation",
      icon: Tractor,
      color: "bg-amber-500",
      progress: 40,
      tasks: [
        { id: "1", title: "Plough the field", description: "Deep ploughing to loosen soil", completed: true },
        { id: "2", title: "Add compost", description: "Apply organic compost evenly", completed: true },
        { id: "3", title: "Test soil pH", description: "Check soil acidity levels", completed: false },
        {
          id: "4",
          title: "Apply base fertilizer",
          description: "Add NPK fertilizer as per soil test",
          completed: false,
        },
        { id: "5", title: "Level the field", description: "Ensure proper water drainage", completed: false },
      ],
    },
    {
      id: "sowing",
      name: "Sowing",
      icon: Sprout,
      color: "bg-green-500",
      progress: 0,
      tasks: [
        { id: "6", title: "Select quality seeds", description: "Choose certified seeds", completed: false },
        { id: "7", title: "Seed treatment", description: "Treat seeds with fungicide", completed: false },
        { id: "8", title: "Prepare seed beds", description: "Create raised beds for sowing", completed: false },
        { id: "9", title: "Sow seeds", description: "Plant seeds at proper depth and spacing", completed: false },
      ],
    },
    {
      id: "irrigation",
      name: "Irrigation & Fertilization",
      icon: Droplets,
      color: "bg-blue-500",
      progress: 0,
      tasks: [
        { id: "10", title: "Install drip system", description: "Set up efficient irrigation", completed: false },
        { id: "11", title: "Water regularly", description: "Maintain soil moisture", completed: false },
        { id: "12", title: "Apply top dressing", description: "Add fertilizer during growth", completed: false },
      ],
    },
    {
      id: "pest-management",
      name: "Pest & Disease Management",
      icon: Bug,
      color: "bg-red-500",
      progress: 0,
      tasks: [
        { id: "13", title: "Monitor for pests", description: "Regular field inspection", completed: false },
        { id: "14", title: "Apply pesticides", description: "Use organic pest control", completed: false },
        { id: "15", title: "Disease prevention", description: "Spray fungicides if needed", completed: false },
      ],
    },
    {
      id: "harvesting",
      name: "Harvesting & Post-Harvest",
      icon: Wheat,
      color: "bg-yellow-500",
      progress: 0,
      tasks: [
        { id: "16", title: "Check crop maturity", description: "Ensure crops are ready", completed: false },
        { id: "17", title: "Harvest crops", description: "Use proper harvesting techniques", completed: false },
        { id: "18", title: "Dry and store", description: "Proper storage to prevent spoilage", completed: false },
      ],
    },
  ])

  const [showGenerateDialog, setShowGenerateDialog] = useState(false)
  const [showInfoDialog, setShowInfoDialog] = useState(false)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [taskExplanation, setTaskExplanation] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [isExplaining, setIsExplaining] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [generateForm, setGenerateForm] = useState({
    cropType: "",
    soilType: "",
    location: "Assam",
    season: "Kharif",
  })

  // Calculate overall progress
  const overallProgress = Math.round(phases.reduce((acc, phase) => acc + phase.progress, 0) / phases.length)

  // Get current active phase (first incomplete phase)
  const currentPhase = phases.find((p) => p.progress < 100) || phases[0]

  // Toggle phase expansion
  const togglePhase = (phaseId: string) => {
    setExpandedPhase(expandedPhase === phaseId ? null : phaseId)
  }

  // Toggle task completion
  const toggleTask = (phaseId: string, taskId: string) => {
    setPhases((prev) =>
      prev.map((phase) => {
        if (phase.id === phaseId) {
          const updatedTasks = phase.tasks.map((task) =>
            task.id === taskId ? { ...task, completed: !task.completed } : task,
          )
          const completedCount = updatedTasks.filter((t) => t.completed).length
          const progress = Math.round((completedCount / updatedTasks.length) * 100)
          return { ...phase, tasks: updatedTasks, progress }
        }
        return phase
      }),
    )
  }

  // Speak text in selected language
  const speak = (text: string) => {
    if (isSpeaking) {
      window.speechSynthesis.cancel()
      setIsSpeaking(false)
      return
    }

    const utterance = new SpeechSynthesisUtterance(text)
    const selectedLang = LANGUAGES.find((l) => l.code === language)
    utterance.lang = selectedLang?.voice || "en-US"
    utterance.rate = 0.9
    utterance.pitch = 1

    utterance.onend = () => setIsSpeaking(false)
    utterance.onerror = () => setIsSpeaking(false)

    window.speechSynthesis.speak(utterance)
    setIsSpeaking(true)
  }

  // Show task info
  const showTaskInfo = async (task: Task) => {
    setSelectedTask(task)
    setShowInfoDialog(true)
    setIsExplaining(true)
    setTaskExplanation("")

    try {
      const explanation = await explainTask(task.title, task.description, language)
      setTaskExplanation(explanation)
    } catch (error) {
      setTaskExplanation("Unable to generate explanation. Please try again.")
    } finally {
      setIsExplaining(false)
    }
  }

  // Generate checklist using AI
  const handleGenerateChecklist = async () => {
    if (!generateForm.cropType) return

    setIsGenerating(true)
    try {
      const result = await generateChecklist(
        generateForm.cropType,
        generateForm.soilType,
        generateForm.location,
        generateForm.season,
        language,
      )

      // Parse the AI response and update phases
      // For now, we'll just show a success message
      // In production, you'd parse the AI response and update the phases state
      setShowGenerateDialog(false)
      // Reset form
      setGenerateForm({
        cropType: "",
        soilType: "",
        location: "Assam",
        season: "Kharif",
      })
    } catch (error) {
      console.error("Error generating checklist:", error)
    } finally {
      setIsGenerating(false)
    }
  }

  // Check if phase is complete and suggest next phase
  useEffect(() => {
    const completedPhases = phases.filter((p) => p.progress === 100)
    const nextPhase = phases.find((p) => p.progress === 0 && p.id !== phases[0].id)

    if (completedPhases.length > 0 && nextPhase && expandedPhase === completedPhases[completedPhases.length - 1].id) {
      // Auto-expand next phase after a delay
      setTimeout(() => {
        setExpandedPhase(nextPhase.id)
      }, 1000)
    }
  }, [phases, expandedPhase])

  return (
    <div className="space-y-4">
      {/* Overall Progress Card */}
      <Card className="border-2 border-green-200 bg-gradient-to-br from-green-50 to-emerald-50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-bold text-green-800">Farm Progress</CardTitle>
              <CardDescription className="text-green-600">Track your farming journey</CardDescription>
            </div>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {LANGUAGES.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code}>
                    {lang.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-green-700">Overall Progress</span>
              <span className="font-bold text-green-800">{overallProgress}%</span>
            </div>
            <Progress value={overallProgress} className="h-3" />
          </div>

          <Button
            onClick={() => setShowGenerateDialog(true)}
            className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
            size="lg"
          >
            <Sparkles className="mr-2 h-5 w-5" />
            Generate AI Checklist
          </Button>
        </CardContent>
      </Card>

      {/* Current Phase Highlight */}
      <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-cyan-50">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className={cn("p-3 rounded-full", currentPhase.color)}>
              <currentPhase.icon className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <CardTitle className="text-xl">Current Phase</CardTitle>
              <CardDescription className="text-lg font-semibold text-blue-700">{currentPhase.name}</CardDescription>
            </div>
            <Badge variant="secondary" className="text-lg px-3 py-1">
              {currentPhase.progress}%
            </Badge>
          </div>
        </CardHeader>
      </Card>

      {/* Phase Cards */}
      <div className="space-y-3">
        {phases.map((phase) => (
          <Card
            key={phase.id}
            className={cn(
              "border-2 transition-all duration-300 cursor-pointer hover:shadow-lg",
              expandedPhase === phase.id ? "border-green-400 shadow-md" : "border-gray-200",
            )}
            onClick={() => togglePhase(phase.id)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn("p-2 rounded-full", phase.color)}>
                    <phase.icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{phase.name}</CardTitle>
                    <CardDescription className="text-sm">
                      {phase.tasks.filter((t) => t.completed).length} of {phase.tasks.length} tasks
                    </CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {phase.progress === 100 && <CheckCircle2 className="h-6 w-6 text-green-600" />}
                  <Badge variant={phase.progress === 100 ? "default" : "secondary"}>{phase.progress}%</Badge>
                  {expandedPhase === phase.id ? (
                    <ChevronUp className="h-5 w-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-500" />
                  )}
                </div>
              </div>
              <Progress value={phase.progress} className="h-2 mt-3" />
            </CardHeader>

            <AnimatePresence>
              {expandedPhase === phase.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <CardContent className="pt-0 space-y-2">
                    {phase.tasks.map((task) => (
                      <div
                        key={task.id}
                        className={cn(
                          "flex items-start gap-3 p-3 rounded-lg border-2 transition-all",
                          task.completed
                            ? "bg-green-50 border-green-200"
                            : "bg-white border-gray-200 hover:border-green-300",
                        )}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Checkbox
                          checked={task.completed}
                          onCheckedChange={() => toggleTask(phase.id, task.id)}
                          className="mt-1"
                        />
                        <div className="flex-1 min-w-0">
                          <p className={cn("font-medium", task.completed && "line-through text-gray-500")}>
                            {task.title}
                          </p>
                          <p className="text-sm text-gray-600">{task.description}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost" onClick={() => showTaskInfo(task)} className="h-8 w-8 p-0">
                            <Info className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => speak(task.title + ". " + task.description)}
                            className="h-8 w-8 p-0"
                          >
                            <Volume2 className={cn("h-4 w-4", isSpeaking && "text-green-600")} />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        ))}
      </div>

      {/* Generate Checklist Dialog */}
      <Dialog open={showGenerateDialog} onOpenChange={setShowGenerateDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-green-600" />
              Generate AI Checklist
            </DialogTitle>
            <DialogDescription>
              Tell us about your crop and we'll create a personalized farming checklist
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Crop Type *</label>
              <Input
                placeholder="e.g., Rice, Tomato, Wheat"
                value={generateForm.cropType}
                onChange={(e) => setGenerateForm({ ...generateForm, cropType: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Soil Type</label>
              <Input
                placeholder="e.g., Loamy, Clay, Sandy"
                value={generateForm.soilType}
                onChange={(e) => setGenerateForm({ ...generateForm, soilType: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Location</label>
              <Input
                placeholder="e.g., Assam, Tamil Nadu"
                value={generateForm.location}
                onChange={(e) => setGenerateForm({ ...generateForm, location: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Season</label>
              <Select
                value={generateForm.season}
                onValueChange={(value) => setGenerateForm({ ...generateForm, season: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Kharif">Kharif (Monsoon)</SelectItem>
                  <SelectItem value="Rabi">Rabi (Winter)</SelectItem>
                  <SelectItem value="Zaid">Zaid (Summer)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button
              onClick={handleGenerateChecklist}
              disabled={!generateForm.cropType || isGenerating}
              className="w-full"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Checklist
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Task Info Dialog */}
      <Dialog open={showInfoDialog} onOpenChange={setShowInfoDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Info className="h-5 w-5 text-blue-600" />
              {selectedTask?.title}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-gray-600">{selectedTask?.description}</p>
            {isExplaining ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-green-600" />
              </div>
            ) : (
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                <p className="text-sm text-gray-700 whitespace-pre-wrap">{taskExplanation}</p>
              </div>
            )}
            <Button onClick={() => speak(taskExplanation)} variant="outline" className="w-full" disabled={isExplaining}>
              <Volume2 className="mr-2 h-4 w-4" />
              Read Aloud
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
