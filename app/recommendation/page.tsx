"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Loader2, MapPin, Droplets, Globe, Compass, Sprout, IndianRupee, Bug, Store, Sparkles } from "lucide-react"
import { getCropRecommendations } from "./actions"

interface FormData {
  location: string
  soilType: string
  language: string
  farmSize: string
  farmSizeUnit: string
  waterAvailability: string
  previousCrop: string
  budget: string
  pestIssues: string
  marketPreferences: string
}

interface Recommendation {
  cropName: string
  reason: string
  suitability: number
  benefits: string[]
  considerations: string[]
}

export default function CropRecommendationPage() {
  const [formData, setFormData] = useState<FormData>({
    location: "",
    soilType: "",
    language: "English",
    farmSize: "",
    farmSizeUnit: "acres",
    waterAvailability: "",
    previousCrop: "",
    budget: "",
    pestIssues: "",
    marketPreferences: "",
  })

  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [gpsLoading, setGpsLoading] = useState(false)
  const [isAiGenerated, setIsAiGenerated] = useState(true)

  const getGPSLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser")
      return
    }

    setGpsLoading(true)
    setError("")

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
          )
          const data = await response.json()

          const locationName =
            data.address?.city ||
            data.address?.town ||
            data.address?.village ||
            data.address?.state ||
            `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`

          setFormData({ ...formData, location: locationName })
        } catch (err) {
          setFormData({ ...formData, location: `${latitude.toFixed(4)}, ${longitude.toFixed(4)}` })
        } finally {
          setGpsLoading(false)
        }
      },
      (error) => {
        setGpsLoading(false)
        setError(`Unable to get location: ${error.message}`)
      },
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const result = await getCropRecommendations(formData)
      setRecommendations(result.recommendations)
      setIsAiGenerated(result.isAiGenerated)
      if (result.errorMessage) {
        setError(result.errorMessage)
      }
    } catch (err) {
      setError("Unable to get recommendations. Please try again later.")
      console.error("[v0] Error getting recommendations:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setFormData({
      location: "",
      soilType: "",
      language: "English",
      farmSize: "",
      farmSizeUnit: "acres",
      waterAvailability: "",
      previousCrop: "",
      budget: "",
      pestIssues: "",
      marketPreferences: "",
    })
    setRecommendations([])
    setError("")
    setIsAiGenerated(true)
  }

  const cropImages: Record<string, string> = {
    Rice: "/lush-rice-paddy.png",
    Wheat: "/wheat-field-golden.jpg",
    Cotton: "/cotton-field-white.jpg",
    Tomato: "/tomato-farm-red.jpg",
    Sugarcane: "/sugarcane-field-green.jpg",
    Potato: "/potato-farm-field.png",
    Maize: "/golden-maize-corn-field.jpg",
    Onion: "/onion-farm-field-harvest.jpg",
    Chickpea: "/chickpea-gram-field.jpg",
    Mustard: "/yellow-mustard-flower-field.jpg",
    Groundnut: "/groundnut-peanut-farm-field.jpg",
    Soybean: "/soybean-field-green.jpg",
    Turmeric: "/turmeric-plant-farm.jpg",
    Chili: "/red-chili-pepper-farm.jpg",
    Banana: "/banana-plantation-farm.jpg",
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-teal-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-3">
            <Sparkles className="h-8 w-8 text-emerald-500" />
            AI Crop Recommendation
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our AI analyzes soil type, climate, and water availability to suggest the most profitable crops for your
            region
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Input Form Section */}
          <Card className="bg-white/60 backdrop-blur-lg shadow-xl rounded-2xl p-6 border-0">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Sprout className="h-6 w-6 text-emerald-500" />
              Enter Your Farm Details
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Location */}
              <div className="space-y-2">
                <Label htmlFor="location" className="text-sm font-medium flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-emerald-500" />
                  Location
                </Label>
                <div className="flex gap-2">
                  <Input
                    id="location"
                    placeholder="e.g., Coimbatore, Tamil Nadu"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="rounded-lg focus:border-emerald-500 focus:ring-emerald-500"
                    required
                  />
                  <Button
                    type="button"
                    onClick={getGPSLocation}
                    disabled={gpsLoading}
                    variant="outline"
                    className="rounded-lg px-3 flex-shrink-0 bg-transparent"
                    title="Use my current location"
                  >
                    {gpsLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <MapPin className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              {/* Soil Type */}
              <div className="space-y-2">
                <Label htmlFor="soilType" className="text-sm font-medium flex items-center gap-2">
                  <Globe className="h-4 w-4 text-amber-600" />
                  Soil Type
                </Label>
                <Select
                  value={formData.soilType}
                  onValueChange={(value) => setFormData({ ...formData, soilType: value })}
                  required
                >
                  <SelectTrigger className="rounded-lg focus:border-emerald-500 focus:ring-emerald-500">
                    <SelectValue placeholder="Select soil type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Alluvial">Alluvial</SelectItem>
                    <SelectItem value="Black">Black</SelectItem>
                    <SelectItem value="Red">Red</SelectItem>
                    <SelectItem value="Sandy">Sandy</SelectItem>
                    <SelectItem value="Loamy">Loamy</SelectItem>
                    <SelectItem value="Clay">Clay</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Preferred Language */}
              <div className="space-y-2">
                <Label htmlFor="language" className="text-sm font-medium flex items-center gap-2">
                  <Globe className="h-4 w-4 text-blue-500" />
                  Preferred Language
                </Label>
                <Select
                  value={formData.language}
                  onValueChange={(value) => setFormData({ ...formData, language: value })}
                >
                  <SelectTrigger className="rounded-lg focus:border-emerald-500 focus:ring-emerald-500">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Hindi">Hindi</SelectItem>
                    <SelectItem value="Tamil">Tamil</SelectItem>
                    <SelectItem value="Telugu">Telugu</SelectItem>
                    <SelectItem value="Kannada">Kannada</SelectItem>
                    <SelectItem value="Malayalam">Malayalam</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Farm Size */}
              <div className="space-y-2">
                <Label htmlFor="farmSize" className="text-sm font-medium flex items-center gap-2">
                  <Compass className="h-4 w-4 text-purple-500" />
                  Farm Size / Area
                </Label>
                <div className="flex gap-2">
                  <Input
                    id="farmSize"
                    type="number"
                    placeholder="e.g., 3"
                    value={formData.farmSize}
                    onChange={(e) => setFormData({ ...formData, farmSize: e.target.value })}
                    className="rounded-lg focus:border-emerald-500 focus:ring-emerald-500"
                    required
                  />
                  <Select
                    value={formData.farmSizeUnit}
                    onValueChange={(value) => setFormData({ ...formData, farmSizeUnit: value })}
                  >
                    <SelectTrigger className="w-32 rounded-lg">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="acres">Acres</SelectItem>
                      <SelectItem value="hectares">Hectares</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Water Availability */}
              <div className="space-y-2">
                <Label htmlFor="waterAvailability" className="text-sm font-medium flex items-center gap-2">
                  <Droplets className="h-4 w-4 text-blue-500" />
                  Water Availability / Irrigation Type
                </Label>
                <Select
                  value={formData.waterAvailability}
                  onValueChange={(value) => setFormData({ ...formData, waterAvailability: value })}
                  required
                >
                  <SelectTrigger className="rounded-lg focus:border-emerald-500 focus:ring-emerald-500">
                    <SelectValue placeholder="Select irrigation type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Drip">Drip Irrigation</SelectItem>
                    <SelectItem value="Sprinkler">Sprinkler</SelectItem>
                    <SelectItem value="Rainfed">Rainfed</SelectItem>
                    <SelectItem value="Canal">Canal</SelectItem>
                    <SelectItem value="Borewell">Borewell</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Previous Crop */}
              <div className="space-y-2">
                <Label htmlFor="previousCrop" className="text-sm font-medium flex items-center gap-2">
                  <Sprout className="h-4 w-4 text-green-500" />
                  Previous Crop / Rotation
                </Label>
                <Input
                  id="previousCrop"
                  placeholder="e.g., Rice"
                  value={formData.previousCrop}
                  onChange={(e) => setFormData({ ...formData, previousCrop: e.target.value })}
                  className="rounded-lg focus:border-emerald-500 focus:ring-emerald-500"
                />
              </div>

              {/* Budget */}
              <div className="space-y-2">
                <Label htmlFor="budget" className="text-sm font-medium flex items-center gap-2">
                  <IndianRupee className="h-4 w-4 text-yellow-600" />
                  Budget for Seeds & Fertilizer
                </Label>
                <Input
                  id="budget"
                  type="number"
                  placeholder="e.g., 15000"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="rounded-lg focus:border-emerald-500 focus:ring-emerald-500"
                  required
                />
              </div>

              {/* Pest Issues */}
              <div className="space-y-2">
                <Label htmlFor="pestIssues" className="text-sm font-medium flex items-center gap-2">
                  <Bug className="h-4 w-4 text-red-500" />
                  Pest / Disease Issues
                </Label>
                <Textarea
                  id="pestIssues"
                  placeholder="e.g., Leaf spot or fungal infection"
                  value={formData.pestIssues}
                  onChange={(e) => setFormData({ ...formData, pestIssues: e.target.value })}
                  className="rounded-lg focus:border-emerald-500 focus:ring-emerald-500 min-h-20"
                />
              </div>

              {/* Market Preferences */}
              <div className="space-y-2">
                <Label htmlFor="marketPreferences" className="text-sm font-medium flex items-center gap-2">
                  <Store className="h-4 w-4 text-orange-500" />
                  Market Preferences / Local Demand
                </Label>
                <Textarea
                  id="marketPreferences"
                  placeholder="e.g., High demand for turmeric and groundnut"
                  value={formData.marketPreferences}
                  onChange={(e) => setFormData({ ...formData, marketPreferences: e.target.value })}
                  className="rounded-lg focus:border-emerald-500 focus:ring-emerald-500 min-h-20"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-500 hover:to-teal-600 text-white font-semibold rounded-xl px-6 py-6 text-base"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Sprout className="mr-2 h-5 w-5" />
                      Get AI Crop Recommendations
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  onClick={handleReset}
                  variant="outline"
                  className="rounded-xl px-6 py-6 bg-transparent"
                >
                  Reset
                </Button>
              </div>
            </form>
          </Card>

          {/* Recommendation Output Section */}
          <div className="space-y-6">
            <Card className="bg-white/60 backdrop-blur-lg shadow-xl rounded-2xl p-6 border-0">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-emerald-500" />
                Recommended Crops for Your Farm
              </h2>

              {error && (
                <div className="bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-lg mb-4 flex items-start gap-2">
                  <span className="text-amber-500 mt-0.5 text-lg">ℹ️</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{error}</p>
                    {!isAiGenerated && (
                      <p className="text-xs mt-1 text-amber-700">
                        These recommendations are based on agricultural best practices for your soil type and
                        conditions.
                      </p>
                    )}
                  </div>
                </div>
              )}

              {recommendations.length > 0 && !loading && (
                <div className="mb-4 flex items-center gap-2">
                  <div
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
                      isAiGenerated ? "bg-emerald-100 text-emerald-700" : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {isAiGenerated ? (
                      <>
                        <Sparkles className="h-3 w-3" />
                        AI-Powered Recommendations
                      </>
                    ) : (
                      <>
                        <Sprout className="h-3 w-3" />
                        Expert-Based Recommendations
                      </>
                    )}
                  </div>
                </div>
              )}

              {recommendations.length === 0 && !loading && (
                <div className="text-center py-12">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center">
                    <Sprout className="h-10 w-10 text-emerald-500" />
                  </div>
                  <p className="text-gray-500 text-lg">
                    Fill in your farm details and click "Get AI Crop Recommendations" to see personalized suggestions
                  </p>
                </div>
              )}

              {loading && (
                <div className="text-center py-12">
                  <Loader2 className="h-12 w-12 animate-spin text-emerald-500 mx-auto mb-4" />
                  <p className="text-gray-600">Analyzing your farm conditions...</p>
                </div>
              )}

              <div className="space-y-4">
                {recommendations.map((rec, index) => (
                  <Card
                    key={index}
                    className="bg-white/80 backdrop-blur-sm border-0 shadow-lg rounded-xl p-5 hover:scale-105 transition-transform duration-300 animate-in fade-in slide-in-from-bottom-4"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex gap-4">
                      <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-gradient-to-br from-emerald-100 to-teal-100">
                        {cropImages[rec.cropName] ? (
                          <img
                            src={cropImages[rec.cropName] || "/placeholder.svg"}
                            alt={rec.cropName}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Sprout className="h-10 w-10 text-emerald-500" />
                          </div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="text-xl font-bold text-gray-900">{rec.cropName}</h3>
                          <div className="flex items-center gap-2 bg-emerald-100 px-3 py-1 rounded-full flex-shrink-0">
                            <span className="text-sm font-semibold text-emerald-700">{rec.suitability}% Match</span>
                          </div>
                        </div>

                        <p className="text-gray-600 text-sm mb-3 leading-relaxed">{rec.reason}</p>

                        {rec.benefits && rec.benefits.length > 0 && (
                          <div className="mb-2">
                            <p className="text-xs font-semibold text-emerald-700 mb-1">Benefits:</p>
                            <ul className="text-xs text-gray-600 space-y-1">
                              {rec.benefits.map((benefit, i) => (
                                <li key={i} className="flex items-start gap-1">
                                  <span className="text-emerald-500 mt-0.5">✓</span>
                                  <span>{benefit}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {rec.considerations && rec.considerations.length > 0 && (
                          <div>
                            <p className="text-xs font-semibold text-amber-700 mb-1">Considerations:</p>
                            <ul className="text-xs text-gray-600 space-y-1">
                              {rec.considerations.map((consideration, i) => (
                                <li key={i} className="flex items-start gap-1">
                                  <span className="text-amber-500 mt-0.5">!</span>
                                  <span>{consideration}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        <div className="flex gap-2 mt-4">
                          <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg">
                            View Details
                          </Button>
                          <Button size="sm" variant="outline" className="rounded-lg bg-transparent">
                            Save
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                        <span>Suitability Score</span>
                        <span className="font-semibold">{rec.suitability}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-emerald-400 to-teal-500 h-full rounded-full transition-all duration-1000"
                          style={{ width: `${rec.suitability}%` }}
                        />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
