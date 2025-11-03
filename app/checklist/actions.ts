"use server"

import { GoogleGenerativeAI } from "@google/generative-ai"

const genAI = new GoogleGenerativeAI("AIzaSyA5lEi4URZNpgX9V77payFL75wnh4Z1fyg")

export async function generateChecklist(
  cropType: string,
  soilType: string,
  location: string,
  season: string,
  language: string,
) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" })

    const prompt = `Generate a detailed farming checklist for ${cropType} crop in ${location} during ${season} season with ${soilType} soil.

Create a phase-wise checklist with the following phases:
1. Soil Preparation
2. Sowing
3. Irrigation & Fertilization
4. Pest & Disease Management
5. Harvesting & Post-Harvest Care

For each phase, provide 3-5 specific, actionable tasks with brief descriptions.
Format the response as a structured list.
${language !== "en" ? `Translate all content to ${language} language.` : ""}`

    const result = await model.generateContent(prompt)
    const response = result.response
    const text = response.text()

    return text
  } catch (error) {
    console.error("[v0] Error generating checklist:", error)
    throw new Error("Failed to generate checklist")
  }
}

export async function explainTask(taskTitle: string, taskDescription: string, language: string) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" })

    const prompt = `Explain this farming task in simple, farmer-friendly language:

Task: ${taskTitle}
Description: ${taskDescription}

Provide:
1. Why this task is important
2. Best time to do it
3. Step-by-step instructions
4. Common mistakes to avoid
5. Expected results

Keep the explanation practical and easy to understand for farmers.
${language !== "en" ? `Translate all content to ${language} language.` : ""}`

    const result = await model.generateContent(prompt)
    const response = result.response
    const text = response.text()

    return text
  } catch (error) {
    console.error("[v0] Error explaining task:", error)
    return "Unable to generate explanation. Please try again later."
  }
}

export async function generateCropChecklist(cropType: string, variety: string, location: string, sowingDate: string) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" })

    const prompt = `Generate a comprehensive, phase-wise farming checklist for ${cropType} (${variety}) in ${location} with sowing date ${sowingDate}.

Create a detailed checklist with these phases:
1. Pre-Sowing Preparation (14 days before sowing)
2. Sowing Phase (Days 0-7)
3. Vegetative Phase (Days 8-40)
4. Flowering Phase (Days 41-70)
5. Maturity Phase (Days 71-85)
6. Harvest & Post-Harvest (Days 86-95)

For each phase, provide:
- Phase name, description, start date, end date, duration
- 3-5 specific tasks with:
  - Task name and description
  - Due date (relative to sowing date)
  - Priority (high/medium/low)
  - Category (Soil Management, Irrigation, Fertilizer Application, Pest Management, etc.)
  - Materials needed
  - Estimated cost in INR
  - Why it matters (impact on yield)
  - Step-by-step instructions

Return the response as a JSON object with this structure (do not include icon field, it will be added programmatically):
{
  "success": true,
  "phases": [
    {
      "id": "phase-1",
      "name": "Pre-Sowing Preparation",
      "description": "...",
      "startDate": "ISO date string",
      "endDate": "ISO date string",
      "duration": 14,
      "color": "bg-amber-500",
      "progress": 0,
      "tasks": [
        {
          "id": "task-1-1",
          "name": "...",
          "description": "...",
          "dueDate": "ISO date string",
          "completed": false,
          "priority": "high",
          "category": "Soil Management",
          "materials": ["..."],
          "cost": 500,
          "why": "...",
          "impact": "...",
          "instructions": ["step 1", "step 2", "step 3"]
        }
      ]
    }
  ]
}

Make it specific to ${location} climate and ${cropType} cultivation practices.`

    const result = await model.generateContent(prompt)
    const response = result.response
    const text = response.text()

    // Try to parse JSON response
    try {
      // Remove markdown code blocks if present
      const cleanText = text
        .replace(/```json\n?/g, "")
        .replace(/```\n?/g, "")
        .trim()
      const parsed = JSON.parse(cleanText)
      return parsed
    } catch (parseError) {
      console.error("[v0] Error parsing JSON response:", parseError)
      return {
        success: false,
        error: "Failed to parse checklist data",
        rawResponse: text,
      }
    }
  } catch (error) {
    console.error("[v0] Error generating crop checklist:", error)
    return {
      success: false,
      error: "Failed to generate checklist",
    }
  }
}
