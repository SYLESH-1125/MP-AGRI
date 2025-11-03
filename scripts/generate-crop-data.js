// Data generation script for AgriAssist All Crops feature
// Generates 24 months of realistic crop data for 10 Indian crops

const fs = require("fs")
const path = require("path")

// Crop configurations with realistic ranges
const CROPS_CONFIG = {
  "rice-01": {
    name: "Rice",
    region: "Assam",
    inputCostRange: [15000, 40000],
    profitRange: [-5000, 50000],
    waterRange: [20000, 120000],
    yieldRange: [800, 2000],
    pricePerKg: 25,
    irrigationMethods: ["drip", "flood"],
    seasonalPeak: [6, 7, 8, 9, 10, 11], // Kharif season
  },
  "wheat-01": {
    name: "Wheat",
    region: "Punjab",
    inputCostRange: [10000, 25000],
    profitRange: [-2000, 30000],
    waterRange: [10000, 40000],
    yieldRange: [400, 1200],
    pricePerKg: 22,
    irrigationMethods: ["sprinkler", "drip"],
    seasonalPeak: [11, 12, 1, 2, 3], // Rabi season
  },
  "maize-01": {
    name: "Maize",
    region: "Karnataka",
    inputCostRange: [8000, 20000],
    profitRange: [-1000, 18000],
    waterRange: [8000, 30000],
    yieldRange: [600, 1500],
    pricePerKg: 18,
    irrigationMethods: ["sprinkler", "drip"],
    seasonalPeak: [6, 7, 8, 9],
  },
  "sugarcane-01": {
    name: "Sugarcane",
    region: "Maharashtra",
    inputCostRange: [30000, 60000],
    profitRange: [5000, 80000],
    waterRange: [50000, 150000],
    yieldRange: [3000, 8000],
    pricePerKg: 12,
    irrigationMethods: ["drip", "flood"],
    seasonalPeak: [1, 2, 3, 10, 11, 12],
  },
  "cotton-01": {
    name: "Cotton",
    region: "Gujarat",
    inputCostRange: [20000, 45000],
    profitRange: [0, 60000],
    waterRange: [15000, 50000],
    yieldRange: [400, 1200],
    pricePerKg: 55,
    irrigationMethods: ["drip", "sprinkler"],
    seasonalPeak: [6, 7, 8, 9, 10],
  },
  "tomato-01": {
    name: "Tomato",
    region: "Tamil Nadu",
    inputCostRange: [5000, 18000],
    profitRange: [-3000, 20000],
    waterRange: [2000, 18000],
    yieldRange: [300, 1000],
    pricePerKg: 20,
    irrigationMethods: ["drip", "flood"],
    seasonalPeak: [10, 11, 12, 1, 2, 3],
  },
  "potato-01": {
    name: "Potato",
    region: "Uttar Pradesh",
    inputCostRange: [8000, 22000],
    profitRange: [-2000, 25000],
    waterRange: [5000, 20000],
    yieldRange: [800, 2500],
    pricePerKg: 12,
    irrigationMethods: ["sprinkler", "drip"],
    seasonalPeak: [10, 11, 12, 1, 2],
  },
  "onion-01": {
    name: "Onion",
    region: "Maharashtra",
    inputCostRange: [6000, 18000],
    profitRange: [-2000, 22000],
    waterRange: [3000, 15000],
    yieldRange: [500, 1800],
    pricePerKg: 15,
    irrigationMethods: ["drip", "sprinkler"],
    seasonalPeak: [11, 12, 1, 2, 3, 4],
  },
  "chillies-01": {
    name: "Chillies",
    region: "Andhra Pradesh",
    inputCostRange: [7000, 20000],
    profitRange: [-1000, 28000],
    waterRange: [4000, 18000],
    yieldRange: [200, 800],
    pricePerKg: 45,
    irrigationMethods: ["drip", "sprinkler"],
    seasonalPeak: [6, 7, 8, 9, 10],
  },
  "banana-01": {
    name: "Banana",
    region: "Kerala",
    inputCostRange: [20000, 40000],
    profitRange: [5000, 60000],
    waterRange: [15000, 80000],
    yieldRange: [1500, 4000],
    pricePerKg: 18,
    irrigationMethods: ["drip", "flood"],
    seasonalPeak: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], // Year-round
  },
}

// Helper functions
function randomInRange(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function getSeasonMultiplier(crop, month) {
  const monthNum = new Date(month + "-01").getMonth() + 1
  const isPeakSeason = crop.seasonalPeak.includes(monthNum)

  if (isPeakSeason) {
    return 1.0 + Math.random() * 0.4 // 1.0 to 1.4
  } else {
    return 0.7 + Math.random() * 0.3 // 0.7 to 1.0
  }
}

function generateMonthString(monthsAgo) {
  const date = new Date()
  date.setMonth(date.getMonth() - monthsAgo)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  return `${year}-${month}`
}

function generatePlantedDate(monthStr) {
  const [year, month] = monthStr.split("-")
  const day = randomInRange(1, 15)
  return `${year}-${month}-${String(day).padStart(2, "0")}`
}

function generateHarvestDate(plantedDate, durationDays) {
  const date = new Date(plantedDate)
  date.setDate(date.getDate() + durationDays)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

const notes = [
  "Good season, moderate pests",
  "Excellent weather conditions",
  "Heatwave impacted yield",
  "Heavy rainfall affected harvest",
  "High market price spike",
  "Pest infestation controlled",
  "Optimal irrigation maintained",
  "Drought conditions",
  "Above average yield",
  "Market demand was low",
  "Premium quality produce",
  "Early harvest due to weather",
]

// Generate data
function generateCropData() {
  const records = []

  Object.entries(CROPS_CONFIG).forEach(([cropId, crop]) => {
    for (let i = 0; i < 24; i++) {
      const monthStr = generateMonthString(i)
      const seasonMultiplier = getSeasonMultiplier(crop, monthStr)
      const noise = 0.85 + Math.random() * 0.3 // 0.85 to 1.15

      const inputCost = Math.round(
        randomInRange(crop.inputCostRange[0], crop.inputCostRange[1]) * seasonMultiplier * noise,
      )

      const yieldKg = Math.round(randomInRange(crop.yieldRange[0], crop.yieldRange[1]) * seasonMultiplier * noise)

      const waterUsedLiters = Math.round(
        randomInRange(crop.waterRange[0], crop.waterRange[1]) * seasonMultiplier * noise,
      )

      const revenue = yieldKg * crop.pricePerKg
      const randomNoise = -2000 + Math.random() * 4000
      const profit = Math.round(revenue - inputCost + randomNoise)

      const timeDurationDays = randomInRange(45, 120)
      const plantedDate = generatePlantedDate(monthStr)
      const harvestDate = generateHarvestDate(plantedDate, timeDurationDays)

      const irrigationMethod = crop.irrigationMethods[Math.floor(Math.random() * crop.irrigationMethods.length)]

      const note = notes[Math.floor(Math.random() * notes.length)]

      records.push({
        cropId,
        cropName: crop.name,
        region: crop.region,
        month: monthStr,
        plantedDate,
        harvestDate,
        timeDurationDays,
        inputCost,
        profit,
        waterUsedLiters,
        yieldKg,
        irrigationMethod,
        notes: note,
      })
    }
  })

  return records
}

// Generate and save data
const cropData = generateCropData()

// Save as JSON
const jsonOutput = {
  generated: new Date().toISOString(),
  totalRecords: cropData.length,
  crops: Object.keys(CROPS_CONFIG).map((cropId) => ({
    cropId,
    cropName: CROPS_CONFIG[cropId].name,
    region: CROPS_CONFIG[cropId].region,
  })),
  records: cropData,
}

fs.writeFileSync(path.join(__dirname, "../public/data/crops-history.json"), JSON.stringify(jsonOutput, null, 2))

// Save as CSV
const csvHeader =
  "cropId,cropName,region,month,plantedDate,harvestDate,timeDurationDays,inputCost,profit,waterUsedLiters,yieldKg,irrigationMethod,notes\n"
const csvRows = cropData
  .map(
    (record) =>
      `${record.cropId},${record.cropName},${record.region},${record.month},${record.plantedDate},${record.harvestDate},${record.timeDurationDays},${record.inputCost},${record.profit},${record.waterUsedLiters},${record.yieldKg},${record.irrigationMethod},"${record.notes}"`,
  )
  .join("\n")

fs.writeFileSync(path.join(__dirname, "../public/data/crops-history.csv"), csvHeader + csvRows)

console.log("✓ Generated crop data successfully!")
console.log(`  - Total records: ${cropData.length}`)
console.log(`  - JSON: public/data/crops-history.json`)
console.log(`  - CSV: public/data/crops-history.csv`)
