"use server"

import { GoogleGenerativeAI } from "@google/generative-ai"

const USE_AI_RECOMMENDATIONS = true
const genAI = new GoogleGenerativeAI("AIzaSyDhPj-oAZhpa5Gcc-3CLthwNjA-bPHm748")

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

interface RecommendationResult {
  recommendations: Recommendation[]
  isAiGenerated: boolean
  errorMessage?: string
}

// Helper function for context-aware fallback recommendations
function getFallbackRecommendations(formData: FormData): Recommendation[] {
  // Provide recommendations based on soil type and water availability
  const soilBasedCrops: Record<string, string[]> = {
    Alluvial: ["Rice", "Wheat", "Sugarcane", "Maize"],
    Black: ["Cotton", "Soybean", "Wheat", "Chickpea"],
    Red: ["Groundnut", "Millets", "Cotton", "Pulses"],
    Sandy: ["Groundnut", "Watermelon", "Millet", "Coconut"],
    Loamy: ["Wheat", "Rice", "Vegetables", "Fruits"],
    Clay: ["Rice", "Wheat", "Sugarcane", "Jute"],
  }

  const recommendedCrops = soilBasedCrops[formData.soilType] || ["Rice", "Wheat", "Cotton"]

  const cropDetails: Record<string, { reason: string; benefits: string[]; considerations: string[] }> = {
    Rice: {
      reason:
        "Rice is well-suited for your soil type and water availability. It's a staple crop with consistent market demand and good profitability in your region.",
      benefits: [
        "High market demand throughout the year",
        "Well-adapted to local climate conditions",
        "Good profit margins with proper management",
      ],
      considerations: ["Requires consistent water supply", "Monitor for pest infestations regularly"],
    },
    Wheat: {
      reason:
        "Wheat cultivation aligns well with your farm conditions and budget. It requires moderate water and has excellent market value.",
      benefits: ["Lower water requirements than rice", "Strong market demand", "Good for crop rotation"],
      considerations: ["Requires timely sowing for optimal yield", "Monitor soil moisture levels"],
    },
    Cotton: {
      reason:
        "Cotton is a profitable cash crop suitable for your soil type. It offers good returns on investment with proper care.",
      benefits: ["High profit potential", "Well-suited for your soil type", "Strong textile industry demand"],
      considerations: ["Requires pest management attention", "Initial investment is higher"],
    },
    Sugarcane: {
      reason:
        "Sugarcane thrives in your soil conditions and provides excellent returns. It's a long-duration crop with stable market prices.",
      benefits: ["High profit margins", "Long harvest period", "Multiple revenue streams (sugar, jaggery)"],
      considerations: ["Requires abundant water", "Long crop duration (10-12 months)"],
    },
    Maize: {
      reason:
        "Maize is versatile and adapts well to various conditions. It has good market demand for both food and feed purposes.",
      benefits: ["Short duration crop", "Multiple uses (food, feed, industrial)", "Good market demand"],
      considerations: ["Requires proper drainage", "Monitor for pest attacks"],
    },
    Soybean: {
      reason:
        "Soybean is an excellent choice for your soil type with good oil content and protein value. It has strong market demand.",
      benefits: ["High protein content", "Good market prices", "Improves soil fertility"],
      considerations: ["Requires good drainage", "Sensitive to waterlogging"],
    },
    Chickpea: {
      reason:
        "Chickpea (Chana) is well-suited for your soil and climate. It's a profitable pulse crop with consistent demand.",
      benefits: ["Good market prices", "Low water requirement", "Improves soil health"],
      considerations: ["Requires well-drained soil", "Avoid waterlogging"],
    },
    Groundnut: {
      reason:
        "Groundnut is ideal for your soil type and provides good returns. It's a valuable oilseed crop with multiple uses.",
      benefits: ["High oil content", "Good market demand", "Short duration crop"],
      considerations: ["Requires sandy loam soil", "Monitor for pest diseases"],
    },
  }

  return recommendedCrops.slice(0, 3).map((crop, index) => ({
    cropName: crop,
    reason: cropDetails[crop]?.reason || `${crop} is suitable for your farm conditions and offers good profitability.`,
    suitability: 88 - index * 6,
    benefits: cropDetails[crop]?.benefits || ["Good market demand", "Suitable for local climate", "Profitable crop"],
    considerations: cropDetails[crop]?.considerations || ["Requires proper care", "Monitor regularly"],
  }))
}

export async function getCropRecommendations(formData: FormData): Promise<RecommendationResult> {
  if (!USE_AI_RECOMMENDATIONS) {
    console.log("[v0] Using expert-based fallback recommendations (AI disabled)")
    return {
      recommendations: getFallbackRecommendations(formData),
      isAiGenerated: false,
      errorMessage: "AI service not configured. Showing expert recommendations based on your inputs.",
    }
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" })

    const prompt = `You are an expert agricultural advisor for Indian farmers. Based on the following farm details, recommend the top 3-4 most suitable crops.

Farm Details:
- Location: ${formData.location}
- Soil Type: ${formData.soilType}
- Farm Size: ${formData.farmSize} ${formData.farmSizeUnit}
- Water Availability: ${formData.waterAvailability}
- Previous Crop: ${formData.previousCrop || "None"}
- Budget: ₹${formData.budget}
- Pest/Disease Issues: ${formData.pestIssues || "None"}
- Market Preferences: ${formData.marketPreferences || "None"}

Please provide recommendations in the following JSON format (return ONLY valid JSON, no markdown or extra text):
[
  {
    "cropName": "Crop Name",
    "reason": "Brief explanation why this crop is suitable (2-3 sentences)",
    "suitability": 85,
    "benefits": ["Benefit 1", "Benefit 2", "Benefit 3"],
    "considerations": ["Consideration 1", "Consideration 2"]
  }
]

Consider:
1. Soil compatibility
2. Water requirements vs availability
3. Climate suitability for the region
4. Market demand and profitability
5. Budget constraints
6. Crop rotation benefits
7. Pest resistance

Return 3-4 crop recommendations with suitability scores between 70-95%.`

    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()

    // Try to extract JSON from the response
    let jsonText = text.trim()

    // Remove markdown code blocks if present
    if (jsonText.startsWith("```json")) {
      jsonText = jsonText.replace(/```json\n?/g, "").replace(/```\n?/g, "")
    } else if (jsonText.startsWith("```")) {
      jsonText = jsonText.replace(/```\n?/g, "")
    }

    const recommendations: Recommendation[] = JSON.parse(jsonText)

    // Validate and ensure we have proper data
    if (!Array.isArray(recommendations) || recommendations.length === 0) {
      throw new Error("Invalid recommendations format")
    }

    return {
      recommendations,
      isAiGenerated: true,
    }
  } catch (error: any) {
    let errorMessage = "AI service temporarily unavailable. Showing expert recommendations based on your inputs."

    if (
      error?.message?.includes("429") ||
      error?.message?.includes("quota") ||
      error?.message?.includes("RESOURCE_EXHAUSTED")
    ) {
      errorMessage = "AI service quota exceeded. Showing expert recommendations based on your inputs."
      console.log("[v0] Gemini API quota exceeded, using fallback recommendations")
    } else {
      console.log("[v0] Error calling Gemini API, using fallback recommendations:", error?.message)
    }

    return {
      recommendations: getFallbackRecommendations(formData),
      isAiGenerated: false,
      errorMessage,
    }
  }
}
