"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  CalendarIcon,
  Video,
  Phone,
  Clock,
  CheckCircle2,
  AlertCircle,
  Sprout,
  Languages,
  Star,
  Send,
} from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

interface Officer {
  id: string
  name: string
  designation: string
  specialization: string
  availability: "high" | "medium" | "low"
  rating: number
  languages: string[]
}

const officers: Officer[] = [
  {
    id: "1",
    name: "Dr. Rajesh Kumar",
    designation: "Agricultural Officer",
    specialization: "Crop Management & Pest Control",
    availability: "high",
    rating: 4.8,
    languages: ["English", "Hindi", "Tamil"],
  },
  {
    id: "2",
    name: "Dr. Priya Sharma",
    designation: "Horticulture Expert",
    specialization: "Irrigation & Soil Health",
    availability: "medium",
    rating: 4.9,
    languages: ["English", "Hindi", "Gujarati"],
  },
  {
    id: "3",
    name: "Mr. Suresh Patel",
    designation: "Extension Officer",
    specialization: "Disease Diagnosis & Treatment",
    availability: "high",
    rating: 4.7,
    languages: ["English", "Marathi", "Hindi"],
  },
]

export default function ContactOfficerPage() {
  const [selectedOfficer, setSelectedOfficer] = useState<Officer | null>(null)
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [showVideoCall, setShowVideoCall] = useState(false)
  const [date, setDate] = useState<Date>()
  const [showTicket, setShowTicket] = useState(false)
  const [showFeedback, setShowFeedback] = useState(false)
  const [rating, setRating] = useState(0)

  // Form state
  const [formData, setFormData] = useState({
    cropType: "",
    area: "",
    farmingPhase: "",
    irrigationSource: "",
    waterAvailability: "",
    soilHealth: "",
    issue: "",
    language: "English",
    timeSlot: "",
  })

  const [aiSuggestion, setAiSuggestion] = useState("")
  const [cropScore, setCropScore] = useState(0)

  const calculateCropScore = () => {
    let score = 70
    if (formData.waterAvailability === "adequate") score += 10
    if (formData.soilHealth === "good") score += 10
    if (formData.irrigationSource === "drip") score += 10
    setCropScore(Math.min(score, 100))
  }

  const generateAISuggestion = () => {
    if (formData.waterAvailability === "low") {
      setAiSuggestion(
        "⚠️ Your irrigation level seems low for current crop phase. Discuss water management strategies with your officer.",
      )
    } else if (formData.soilHealth === "poor") {
      setAiSuggestion(
        "💡 Soil health needs attention. Ask your officer about organic fertilizers and soil enrichment techniques.",
      )
    } else if (formData.issue) {
      setAiSuggestion(
        "🔍 Your reported issue requires expert attention. The officer will provide specific solutions during consultation.",
      )
    } else {
      setAiSuggestion(
        "✅ Your farm parameters look good! Use this consultation to optimize yield and learn best practices.",
      )
    }
  }

  const handleBookAppointment = (officer: Officer) => {
    setSelectedOfficer(officer)
    setShowBookingForm(true)
  }

  const handleStartVideoCall = (officer: Officer) => {
    setSelectedOfficer(officer)
    setShowVideoCall(true)
  }

  const handleSubmitBooking = () => {
    calculateCropScore()
    generateAISuggestion()
    setShowBookingForm(false)
    setShowTicket(true)
  }

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "high":
        return "bg-green-500"
      case "medium":
        return "bg-yellow-500"
      case "low":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-green-800">Contact Agricultural Officer</h1>
          <p className="text-lg text-muted-foreground">Get expert guidance for your farming needs</p>
        </div>

        {/* Officer Availability Heatmap */}
        <Card className="border-2 border-green-200 bg-white/80 backdrop-blur">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-green-600" />
              Officer Availability Heatmap
            </CardTitle>
            <CardDescription>Best consultation times based on officer availability</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2 text-center text-sm">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                <div key={day} className="font-semibold text-muted-foreground">
                  {day}
                </div>
              ))}
              {Array.from({ length: 7 }).map((_, i) => {
                const availability = i % 3 === 0 ? "high" : i % 3 === 1 ? "medium" : "low"
                return (
                  <div
                    key={i}
                    className={cn(
                      "h-12 rounded-lg flex items-center justify-center text-white font-medium",
                      availability === "high" && "bg-green-500",
                      availability === "medium" && "bg-yellow-500",
                      availability === "low" && "bg-red-500",
                    )}
                  >
                    {availability === "high" ? "High" : availability === "medium" ? "Med" : "Low"}
                  </div>
                )
              })}
            </div>
            <div className="flex items-center justify-center gap-4 mt-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded bg-green-500" />
                <span>High Availability</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded bg-yellow-500" />
                <span>Medium</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded bg-red-500" />
                <span>Low</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Officers List */}
        <div className="grid md:grid-cols-3 gap-6">
          {officers.map((officer) => (
            <Card
              key={officer.id}
              className="border-2 border-green-200 bg-white/80 backdrop-blur hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-white font-bold text-lg">
                      {officer.name.charAt(0)}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{officer.name}</CardTitle>
                      <CardDescription className="text-sm">{officer.designation}</CardDescription>
                    </div>
                  </div>
                  <div
                    className={cn("h-3 w-3 rounded-full animate-pulse", getAvailabilityColor(officer.availability))}
                  />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Sprout className="h-4 w-4 text-green-600" />
                    <span className="text-muted-foreground">{officer.specialization}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-semibold">{officer.rating}</span>
                    <span className="text-muted-foreground">rating</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Languages className="h-4 w-4 text-green-600" />
                    <span className="text-muted-foreground">{officer.languages.join(", ")}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={() => handleBookAppointment(officer)}
                    className="flex-1 bg-green-600 hover:bg-green-700"
                  >
                    <CalendarIcon className="h-4 w-4 mr-2" />
                    Book
                  </Button>
                  <Button
                    onClick={() => handleStartVideoCall(officer)}
                    variant="outline"
                    className="flex-1 border-green-600 text-green-600 hover:bg-green-50"
                  >
                    <Video className="h-4 w-4 mr-2" />
                    Call
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Booking Form Dialog */}
        <Dialog open={showBookingForm} onOpenChange={setShowBookingForm}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Book Appointment with {selectedOfficer?.name}</DialogTitle>
              <DialogDescription>Fill in your farm details for a personalized consultation</DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cropType">Crop Type(s)</Label>
                  <Input
                    id="cropType"
                    placeholder="e.g., Rice, Wheat"
                    value={formData.cropType}
                    onChange={(e) => setFormData({ ...formData, cropType: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="area">Area Under Cultivation (acres)</Label>
                  <Input
                    id="area"
                    type="number"
                    placeholder="e.g., 3.5"
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="farmingPhase">Current Farming Phase</Label>
                <Select
                  value={formData.farmingPhase}
                  onValueChange={(value) => setFormData({ ...formData, farmingPhase: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select phase" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sowing">Sowing</SelectItem>
                    <SelectItem value="growing">Growing</SelectItem>
                    <SelectItem value="harvesting">Harvesting</SelectItem>
                    <SelectItem value="post-harvest">Post-Harvest</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="irrigationSource">Irrigation Source</Label>
                  <Select
                    value={formData.irrigationSource}
                    onValueChange={(value) => setFormData({ ...formData, irrigationSource: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select source" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="drip">Drip Irrigation</SelectItem>
                      <SelectItem value="sprinkler">Sprinkler</SelectItem>
                      <SelectItem value="canal">Canal</SelectItem>
                      <SelectItem value="borewell">Borewell</SelectItem>
                      <SelectItem value="rainwater">Rainwater Harvesting</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="waterAvailability">Water Availability</Label>
                  <Select
                    value={formData.waterAvailability}
                    onValueChange={(value) => setFormData({ ...formData, waterAvailability: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select availability" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="adequate">Adequate</SelectItem>
                      <SelectItem value="moderate">Moderate</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="soilHealth">Soil Health Report Summary</Label>
                <Select
                  value={formData.soilHealth}
                  onValueChange={(value) => setFormData({ ...formData, soilHealth: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select soil health" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="good">Good (pH 6-7, Rich nutrients)</SelectItem>
                    <SelectItem value="moderate">Moderate (Needs improvement)</SelectItem>
                    <SelectItem value="poor">Poor (Requires treatment)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="issue">Any Ongoing Issue</Label>
                <Textarea
                  id="issue"
                  placeholder="Describe any pest, disease, low yield, or other issues..."
                  value={formData.issue}
                  onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="language">Preferred Language</Label>
                  <Select
                    value={formData.language}
                    onValueChange={(value) => setFormData({ ...formData, language: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="English">English</SelectItem>
                      <SelectItem value="Hindi">Hindi</SelectItem>
                      <SelectItem value="Tamil">Tamil</SelectItem>
                      <SelectItem value="Telugu">Telugu</SelectItem>
                      <SelectItem value="Gujarati">Gujarati</SelectItem>
                      <SelectItem value="Marathi">Marathi</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Select Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="timeSlot">Preferred Time Slot</Label>
                <Select
                  value={formData.timeSlot}
                  onValueChange={(value) => setFormData({ ...formData, timeSlot: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select time slot" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="09:00-10:00">09:00 AM - 10:00 AM</SelectItem>
                    <SelectItem value="10:00-11:00">10:00 AM - 11:00 AM</SelectItem>
                    <SelectItem value="11:00-12:00">11:00 AM - 12:00 PM</SelectItem>
                    <SelectItem value="14:00-15:00">02:00 PM - 03:00 PM</SelectItem>
                    <SelectItem value="15:00-16:00">03:00 PM - 04:00 PM</SelectItem>
                    <SelectItem value="16:00-17:00">04:00 PM - 05:00 PM</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={handleSubmitBooking}
                className="w-full bg-green-600 hover:bg-green-700"
                disabled={!date || !formData.timeSlot || !formData.cropType}
              >
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Confirm Booking
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Session Ticket Dialog */}
        <Dialog open={showTicket} onOpenChange={setShowTicket}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <CheckCircle2 className="h-6 w-6 text-green-600" />
                Appointment Confirmed!
              </DialogTitle>
              <DialogDescription>Your session ticket has been generated</DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <Card className="border-2 border-green-200 bg-green-50">
                <CardHeader>
                  <CardTitle className="text-lg">Session Ticket #{Math.floor(Math.random() * 10000)}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Officer</p>
                      <p className="font-semibold">{selectedOfficer?.name}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Date & Time</p>
                      <p className="font-semibold">
                        {date && format(date, "PPP")} at {formData.timeSlot}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Crop Type</p>
                      <p className="font-semibold">{formData.cropType}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Area</p>
                      <p className="font-semibold">{formData.area} acres</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Farming Phase</p>
                      <p className="font-semibold capitalize">{formData.farmingPhase}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Language</p>
                      <p className="font-semibold">{formData.language}</p>
                    </div>
                  </div>

                  <div className="pt-3 border-t">
                    <p className="text-muted-foreground text-sm mb-2">Crop Effectiveness Score</p>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-green-500 to-emerald-600 transition-all duration-500"
                          style={{ width: `${cropScore}%` }}
                        />
                      </div>
                      <span className="font-bold text-lg text-green-600">{cropScore}%</span>
                    </div>
                  </div>

                  {aiSuggestion && (
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                      <p className="text-sm font-medium text-amber-900">AI Suggestion</p>
                      <p className="text-sm text-amber-800 mt-1">{aiSuggestion}</p>
                    </div>
                  )}

                  {formData.issue && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                      <p className="text-sm font-medium text-red-900">Reported Issue</p>
                      <p className="text-sm text-red-800 mt-1">{formData.issue}</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <div className="flex items-center gap-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <AlertCircle className="h-5 w-5 text-blue-600" />
                <p className="text-sm text-blue-900">
                  A reminder has been added to your calendar. You'll receive a notification 1 hour before the
                  appointment.
                </p>
              </div>

              <Button
                onClick={() => {
                  setShowTicket(false)
                  setShowFeedback(true)
                }}
                className="w-full bg-green-600 hover:bg-green-700"
              >
                Close
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Video Call Dialog */}
        <Dialog open={showVideoCall} onOpenChange={setShowVideoCall}>
          <DialogContent className="max-w-4xl h-[600px]">
            <DialogHeader>
              <DialogTitle>Video Consultation with {selectedOfficer?.name}</DialogTitle>
            </DialogHeader>

            <div className="flex-1 bg-gray-900 rounded-lg flex items-center justify-center relative">
              <div className="text-center text-white space-y-4">
                <div className="h-24 w-24 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-white font-bold text-4xl mx-auto">
                  {selectedOfficer?.name.charAt(0)}
                </div>
                <p className="text-xl font-semibold">{selectedOfficer?.name}</p>
                <p className="text-gray-400">Connecting to video call...</p>
                <div className="flex items-center justify-center gap-4 mt-8">
                  <Button
                    size="lg"
                    variant="destructive"
                    className="rounded-full h-14 w-14"
                    onClick={() => {
                      setShowVideoCall(false)
                      setShowFeedback(true)
                    }}
                  >
                    <Phone className="h-6 w-6" />
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Feedback Dialog */}
        <Dialog open={showFeedback} onOpenChange={setShowFeedback}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Rate Your Consultation</DialogTitle>
              <DialogDescription>Help us improve by sharing your experience</DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button key={star} onClick={() => setRating(star)} className="transition-transform hover:scale-110">
                    <Star
                      className={cn("h-10 w-10", star <= rating ? "fill-yellow-500 text-yellow-500" : "text-gray-300")}
                    />
                  </button>
                ))}
              </div>

              <Textarea placeholder="Share your feedback (optional)..." rows={4} />

              <Button onClick={() => setShowFeedback(false)} className="w-full bg-green-600 hover:bg-green-700">
                <Send className="h-4 w-4 mr-2" />
                Submit Feedback
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
