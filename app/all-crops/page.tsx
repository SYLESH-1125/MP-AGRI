"use client"

import { useState, useEffect } from "react"
import { Download, Filter, TrendingUp, TrendingDown, Droplet, Calendar, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import CropDetailModal from "@/components/crop-detail-modal"

interface CropData {
  cropId: string
  cropName: string
  region: string
  image: string
  category: string
  season: string
  totalProfit: number
  totalInputCost: number
  totalWaterUsed: number
  totalYield: number
  averageROI: number
  recordCount: number
  latest: {
    month: string
    inputCost: number
    profit: number
    waterUsedLiters: number
    yieldKg: number
    harvestDate: string
    timeDurationDays: number
    ROI: number
  } | null
}

interface Summary {
  totalCrops: number
  totalProfit: number
  averageROI: number
  totalWaterUsedLiters: number
}

const MOCK_CROPS_DATA = [
  {
    cropId: "rice-001",
    cropName: "Rice",
    region: "Assam",
    image: "/lush-rice-paddy.png",
    category: "Cereal",
    season: "Kharif",
    totalProfit: 125000,
    totalInputCost: 85000,
    totalWaterUsed: 450000,
    totalYield: 5200,
    averageROI: 0.47,
    recordCount: 12,
    latest: {
      month: "2024-10",
      inputCost: 8500,
      profit: 12500,
      waterUsedLiters: 45000,
      yieldKg: 520,
      harvestDate: "2024-10-15",
      timeDurationDays: 120,
      ROI: 0.47,
    },
  },
  {
    cropId: "wheat-001",
    cropName: "Wheat",
    region: "Punjab",
    image: "/wheat-field-golden.jpg",
    category: "Cereal",
    season: "Rabi",
    totalProfit: 98000,
    totalInputCost: 72000,
    totalWaterUsed: 320000,
    totalYield: 4800,
    averageROI: 0.36,
    recordCount: 10,
    latest: {
      month: "2024-09",
      inputCost: 7200,
      profit: 9800,
      waterUsedLiters: 32000,
      yieldKg: 480,
      harvestDate: "2024-09-20",
      timeDurationDays: 110,
      ROI: 0.36,
    },
  },
  {
    cropId: "cotton-001",
    cropName: "Cotton",
    region: "Gujarat",
    image: "/cotton-field-white.jpg",
    category: "Cash Crop",
    season: "Kharif",
    totalProfit: 185000,
    totalInputCost: 125000,
    totalWaterUsed: 580000,
    totalYield: 3200,
    averageROI: 0.48,
    recordCount: 14,
    latest: {
      month: "2024-10",
      inputCost: 12500,
      profit: 18500,
      waterUsedLiters: 58000,
      yieldKg: 320,
      harvestDate: "2024-10-25",
      timeDurationDays: 150,
      ROI: 0.48,
    },
  },
  {
    cropId: "tomato-001",
    cropName: "Tomatoes",
    region: "Karnataka",
    image: "/tomato-farm-red.jpg",
    category: "Vegetable",
    season: "Year-round",
    totalProfit: 145000,
    totalInputCost: 95000,
    totalWaterUsed: 280000,
    totalYield: 8500,
    averageROI: 0.53,
    recordCount: 18,
    latest: {
      month: "2024-10",
      inputCost: 9500,
      profit: 14500,
      waterUsedLiters: 28000,
      yieldKg: 850,
      harvestDate: "2024-10-10",
      timeDurationDays: 75,
      ROI: 0.53,
    },
  },
  {
    cropId: "sugarcane-001",
    cropName: "Sugarcane",
    region: "Maharashtra",
    image: "/sugarcane-field-green.jpg",
    category: "Cash Crop",
    season: "Year-round",
    totalProfit: 225000,
    totalInputCost: 165000,
    totalWaterUsed: 950000,
    totalYield: 45000,
    averageROI: 0.36,
    recordCount: 8,
    latest: {
      month: "2024-09",
      inputCost: 16500,
      profit: 22500,
      waterUsedLiters: 95000,
      yieldKg: 4500,
      harvestDate: "2024-09-15",
      timeDurationDays: 365,
      ROI: 0.36,
    },
  },
  {
    cropId: "potato-001",
    cropName: "Potato",
    region: "Uttar Pradesh",
    image: "/potato-farm-field.png",
    category: "Vegetable",
    season: "Rabi",
    totalProfit: 112000,
    totalInputCost: 78000,
    totalWaterUsed: 195000,
    totalYield: 6200,
    averageROI: 0.44,
    recordCount: 11,
    latest: {
      month: "2024-08",
      inputCost: 7800,
      profit: 11200,
      waterUsedLiters: 19500,
      yieldKg: 620,
      harvestDate: "2024-08-20",
      timeDurationDays: 90,
      ROI: 0.44,
    },
  },
  {
    cropId: "maize-001",
    cropName: "Maize",
    region: "Karnataka",
    image: "/golden-maize-corn-field.jpg",
    category: "Cereal",
    season: "Kharif",
    totalProfit: 89000,
    totalInputCost: 62000,
    totalWaterUsed: 285000,
    totalYield: 4100,
    averageROI: 0.43,
    recordCount: 12,
    latest: {
      month: "2024-09",
      inputCost: 6200,
      profit: 8900,
      waterUsedLiters: 28500,
      yieldKg: 410,
      harvestDate: "2024-09-18",
      timeDurationDays: 100,
      ROI: 0.43,
    },
  },
  {
    cropId: "onion-001",
    cropName: "Onion",
    region: "Maharashtra",
    image: "/onion-farm-field-harvest.jpg",
    category: "Vegetable",
    season: "Rabi",
    totalProfit: 135000,
    totalInputCost: 88000,
    totalWaterUsed: 220000,
    totalYield: 7800,
    averageROI: 0.53,
    recordCount: 15,
    latest: {
      month: "2024-10",
      inputCost: 8800,
      profit: 13500,
      waterUsedLiters: 22000,
      yieldKg: 780,
      harvestDate: "2024-10-05",
      timeDurationDays: 120,
      ROI: 0.53,
    },
  },
  {
    cropId: "chickpea-001",
    cropName: "Chickpea",
    region: "Madhya Pradesh",
    image: "/chickpea-gram-field.jpg",
    category: "Pulse",
    season: "Rabi",
    totalProfit: 78000,
    totalInputCost: 52000,
    totalWaterUsed: 165000,
    totalYield: 2800,
    averageROI: 0.5,
    recordCount: 10,
    latest: {
      month: "2024-08",
      inputCost: 5200,
      profit: 7800,
      waterUsedLiters: 16500,
      yieldKg: 280,
      harvestDate: "2024-08-25",
      timeDurationDays: 130,
      ROI: 0.5,
    },
  },
  {
    cropId: "mustard-001",
    cropName: "Mustard",
    region: "Rajasthan",
    image: "/yellow-mustard-flower-field.jpg",
    category: "Oilseed",
    season: "Rabi",
    totalProfit: 92000,
    totalInputCost: 65000,
    totalWaterUsed: 175000,
    totalYield: 3200,
    averageROI: 0.42,
    recordCount: 11,
    latest: {
      month: "2024-09",
      inputCost: 6500,
      profit: 9200,
      waterUsedLiters: 17500,
      yieldKg: 320,
      harvestDate: "2024-09-10",
      timeDurationDays: 115,
      ROI: 0.42,
    },
  },
  {
    cropId: "groundnut-001",
    cropName: "Groundnut",
    region: "Gujarat",
    image: "/groundnut-peanut-farm-field.jpg",
    category: "Oilseed",
    season: "Kharif",
    totalProfit: 105000,
    totalInputCost: 72000,
    totalWaterUsed: 245000,
    totalYield: 3800,
    averageROI: 0.46,
    recordCount: 13,
    latest: {
      month: "2024-10",
      inputCost: 7200,
      profit: 10500,
      waterUsedLiters: 24500,
      yieldKg: 380,
      harvestDate: "2024-10-12",
      timeDurationDays: 125,
      ROI: 0.46,
    },
  },
  {
    cropId: "soybean-001",
    cropName: "Soybean",
    region: "Madhya Pradesh",
    image: "/soybean-field-green.jpg",
    category: "Oilseed",
    season: "Kharif",
    totalProfit: 88000,
    totalInputCost: 61000,
    totalWaterUsed: 210000,
    totalYield: 3500,
    averageROI: 0.44,
    recordCount: 12,
    latest: {
      month: "2024-09",
      inputCost: 6100,
      profit: 8800,
      waterUsedLiters: 21000,
      yieldKg: 350,
      harvestDate: "2024-09-22",
      timeDurationDays: 110,
      ROI: 0.44,
    },
  },
  {
    cropId: "turmeric-001",
    cropName: "Turmeric",
    region: "Andhra Pradesh",
    image: "/turmeric-plant-farm.jpg",
    category: "Spice",
    season: "Year-round",
    totalProfit: 195000,
    totalInputCost: 125000,
    totalWaterUsed: 380000,
    totalYield: 4200,
    averageROI: 0.56,
    recordCount: 9,
    latest: {
      month: "2024-08",
      inputCost: 12500,
      profit: 19500,
      waterUsedLiters: 38000,
      yieldKg: 420,
      harvestDate: "2024-08-30",
      timeDurationDays: 270,
      ROI: 0.56,
    },
  },
  {
    cropId: "chili-001",
    cropName: "Chili",
    region: "Andhra Pradesh",
    image: "/red-chili-pepper-farm.jpg",
    category: "Spice",
    season: "Kharif",
    totalProfit: 165000,
    totalInputCost: 105000,
    totalWaterUsed: 295000,
    totalYield: 3800,
    averageROI: 0.57,
    recordCount: 14,
    latest: {
      month: "2024-10",
      inputCost: 10500,
      profit: 16500,
      waterUsedLiters: 29500,
      yieldKg: 380,
      harvestDate: "2024-10-08",
      timeDurationDays: 140,
      ROI: 0.57,
    },
  },
  {
    cropId: "banana-001",
    cropName: "Banana",
    region: "Tamil Nadu",
    image: "/banana-plantation-farm.jpg",
    category: "Fruit",
    season: "Year-round",
    totalProfit: 215000,
    totalInputCost: 145000,
    totalWaterUsed: 520000,
    totalYield: 12000,
    averageROI: 0.48,
    recordCount: 16,
    latest: {
      month: "2024-09",
      inputCost: 14500,
      profit: 21500,
      waterUsedLiters: 52000,
      yieldKg: 1200,
      harvestDate: "2024-09-25",
      timeDurationDays: 365,
      ROI: 0.48,
    },
  },
  {
    cropId: "mango-001",
    cropName: "Mango",
    region: "Uttar Pradesh",
    image: "/mango-orchard-farm.jpg",
    category: "Fruit",
    season: "Year-round",
    totalProfit: 285000,
    totalInputCost: 185000,
    totalWaterUsed: 620000,
    totalYield: 8500,
    averageROI: 0.54,
    recordCount: 8,
    latest: {
      month: "2024-07",
      inputCost: 18500,
      profit: 28500,
      waterUsedLiters: 62000,
      yieldKg: 850,
      harvestDate: "2024-07-15",
      timeDurationDays: 365,
      ROI: 0.54,
    },
  },
  {
    cropId: "grapes-001",
    cropName: "Grapes",
    region: "Maharashtra",
    image: "/grape-vineyard-farm.jpg",
    category: "Fruit",
    season: "Year-round",
    totalProfit: 325000,
    totalInputCost: 215000,
    totalWaterUsed: 485000,
    totalYield: 7200,
    averageROI: 0.51,
    recordCount: 12,
    latest: {
      month: "2024-09",
      inputCost: 21500,
      profit: 32500,
      waterUsedLiters: 48500,
      yieldKg: 720,
      harvestDate: "2024-09-12",
      timeDurationDays: 180,
      ROI: 0.51,
    },
  },
  {
    cropId: "cabbage-001",
    cropName: "Cabbage",
    region: "West Bengal",
    image: "/cabbage-farm-field.jpg",
    category: "Vegetable",
    season: "Rabi",
    totalProfit: 95000,
    totalInputCost: 65000,
    totalWaterUsed: 185000,
    totalYield: 5800,
    averageROI: 0.46,
    recordCount: 13,
    latest: {
      month: "2024-08",
      inputCost: 6500,
      profit: 9500,
      waterUsedLiters: 18500,
      yieldKg: 580,
      harvestDate: "2024-08-18",
      timeDurationDays: 85,
      ROI: 0.46,
    },
  },
  {
    cropId: "cauliflower-001",
    cropName: "Cauliflower",
    region: "Bihar",
    image: "/cauliflower-farm-field.jpg",
    category: "Vegetable",
    season: "Rabi",
    totalProfit: 88000,
    totalInputCost: 62000,
    totalWaterUsed: 175000,
    totalYield: 5200,
    averageROI: 0.42,
    recordCount: 12,
    latest: {
      month: "2024-09",
      inputCost: 6200,
      profit: 8800,
      waterUsedLiters: 17500,
      yieldKg: 520,
      harvestDate: "2024-09-05",
      timeDurationDays: 80,
      ROI: 0.42,
    },
  },
  {
    cropId: "carrot-001",
    cropName: "Carrot",
    region: "Haryana",
    image: "/carrot-farm-field-orange.jpg",
    category: "Vegetable",
    season: "Rabi",
    totalProfit: 78000,
    totalInputCost: 54000,
    totalWaterUsed: 165000,
    totalYield: 4800,
    averageROI: 0.44,
    recordCount: 11,
    latest: {
      month: "2024-08",
      inputCost: 5400,
      profit: 7800,
      waterUsedLiters: 16500,
      yieldKg: 480,
      harvestDate: "2024-08-22",
      timeDurationDays: 75,
      ROI: 0.44,
    },
  },
  {
    cropId: "barley-001",
    cropName: "Barley",
    region: "Rajasthan",
    image: "/barley-field-golden-harvest.jpg",
    category: "Cereal",
    season: "Rabi",
    totalProfit: 72000,
    totalInputCost: 52000,
    totalWaterUsed: 195000,
    totalYield: 3600,
    averageROI: 0.38,
    recordCount: 10,
    latest: {
      month: "2024-09",
      inputCost: 5200,
      profit: 7200,
      waterUsedLiters: 19500,
      yieldKg: 360,
      harvestDate: "2024-09-15",
      timeDurationDays: 120,
      ROI: 0.38,
    },
  },
  {
    cropId: "pearl-millet-001",
    cropName: "Pearl Millet",
    region: "Rajasthan",
    image: "/placeholder.svg?height=400&width=600",
    category: "Cereal",
    season: "Kharif",
    totalProfit: 65000,
    totalInputCost: 48000,
    totalWaterUsed: 155000,
    totalYield: 3200,
    averageROI: 0.35,
    recordCount: 11,
    latest: {
      month: "2024-10",
      inputCost: 4800,
      profit: 6500,
      waterUsedLiters: 15500,
      yieldKg: 320,
      harvestDate: "2024-10-18",
      timeDurationDays: 95,
      ROI: 0.35,
    },
  },
  {
    cropId: "lentil-001",
    cropName: "Lentil",
    region: "Uttar Pradesh",
    image: "/placeholder.svg?height=400&width=600",
    category: "Pulse",
    season: "Rabi",
    totalProfit: 82000,
    totalInputCost: 56000,
    totalWaterUsed: 145000,
    totalYield: 2600,
    averageROI: 0.46,
    recordCount: 10,
    latest: {
      month: "2024-08",
      inputCost: 5600,
      profit: 8200,
      waterUsedLiters: 14500,
      yieldKg: 260,
      harvestDate: "2024-08-28",
      timeDurationDays: 125,
      ROI: 0.46,
    },
  },
  {
    cropId: "pigeon-pea-001",
    cropName: "Pigeon Pea",
    region: "Karnataka",
    image: "/placeholder.svg?height=400&width=600",
    category: "Pulse",
    season: "Kharif",
    totalProfit: 95000,
    totalInputCost: 64000,
    totalWaterUsed: 185000,
    totalYield: 2900,
    averageROI: 0.48,
    recordCount: 12,
    latest: {
      month: "2024-09",
      inputCost: 6400,
      profit: 9500,
      waterUsedLiters: 18500,
      yieldKg: 290,
      harvestDate: "2024-09-20",
      timeDurationDays: 150,
      ROI: 0.48,
    },
  },
  {
    cropId: "sunflower-001",
    cropName: "Sunflower",
    region: "Karnataka",
    image: "/placeholder.svg?height=400&width=600",
    category: "Oilseed",
    season: "Kharif",
    totalProfit: 98000,
    totalInputCost: 68000,
    totalWaterUsed: 225000,
    totalYield: 3400,
    averageROI: 0.44,
    recordCount: 11,
    latest: {
      month: "2024-10",
      inputCost: 6800,
      profit: 9800,
      waterUsedLiters: 22500,
      yieldKg: 340,
      harvestDate: "2024-10-15",
      timeDurationDays: 105,
      ROI: 0.44,
    },
  },
  {
    cropId: "coriander-001",
    cropName: "Coriander",
    region: "Rajasthan",
    image: "/placeholder.svg?height=400&width=600",
    category: "Spice",
    season: "Rabi",
    totalProfit: 72000,
    totalInputCost: 48000,
    totalWaterUsed: 125000,
    totalYield: 2200,
    averageROI: 0.5,
    recordCount: 13,
    latest: {
      month: "2024-08",
      inputCost: 4800,
      profit: 7200,
      waterUsedLiters: 12500,
      yieldKg: 220,
      harvestDate: "2024-08-15",
      timeDurationDays: 90,
      ROI: 0.5,
    },
  },
  {
    cropId: "ginger-001",
    cropName: "Ginger",
    region: "Kerala",
    image: "/placeholder.svg?height=400&width=600",
    category: "Spice",
    season: "Year-round",
    totalProfit: 185000,
    totalInputCost: 118000,
    totalWaterUsed: 345000,
    totalYield: 4500,
    averageROI: 0.57,
    recordCount: 10,
    latest: {
      month: "2024-09",
      inputCost: 11800,
      profit: 18500,
      waterUsedLiters: 34500,
      yieldKg: 450,
      harvestDate: "2024-09-10",
      timeDurationDays: 240,
      ROI: 0.57,
    },
  },
  {
    cropId: "papaya-001",
    cropName: "Papaya",
    region: "Andhra Pradesh",
    image: "/placeholder.svg?height=400&width=600",
    category: "Fruit",
    season: "Year-round",
    totalProfit: 155000,
    totalInputCost: 98000,
    totalWaterUsed: 385000,
    totalYield: 9200,
    averageROI: 0.58,
    recordCount: 15,
    latest: {
      month: "2024-10",
      inputCost: 9800,
      profit: 15500,
      waterUsedLiters: 38500,
      yieldKg: 920,
      harvestDate: "2024-10-05",
      timeDurationDays: 300,
      ROI: 0.58,
    },
  },
  {
    cropId: "guava-001",
    cropName: "Guava",
    region: "Uttar Pradesh",
    image: "/placeholder.svg?height=400&width=600",
    category: "Fruit",
    season: "Year-round",
    totalProfit: 142000,
    totalInputCost: 92000,
    totalWaterUsed: 295000,
    totalYield: 6800,
    averageROI: 0.54,
    recordCount: 14,
    latest: {
      month: "2024-09",
      inputCost: 9200,
      profit: 14200,
      waterUsedLiters: 29500,
      yieldKg: 680,
      harvestDate: "2024-09-18",
      timeDurationDays: 180,
      ROI: 0.54,
    },
  },
  {
    cropId: "jute-001",
    cropName: "Jute",
    region: "West Bengal",
    image: "/placeholder.svg?height=400&width=600",
    category: "Cash Crop",
    season: "Kharif",
    totalProfit: 125000,
    totalInputCost: 85000,
    totalWaterUsed: 425000,
    totalYield: 3800,
    averageROI: 0.47,
    recordCount: 11,
    latest: {
      month: "2024-10",
      inputCost: 8500,
      profit: 12500,
      waterUsedLiters: 42500,
      yieldKg: 380,
      harvestDate: "2024-10-20",
      timeDurationDays: 120,
      ROI: 0.47,
    },
  },
]

export default function AllCropsPage() {
  const [crops, setCrops] = useState<CropData[]>([])
  const [summary, setSummary] = useState<Summary | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedCrop, setSelectedCrop] = useState<CropData | null>(null)

  // Filters
  const [dateRange, setDateRange] = useState("12")
  const [cropType, setCropType] = useState("")
  const [region, setRegion] = useState("")
  const [season, setSeason] = useState("")
  const [sortBy, setSortBy] = useState("profit")

  useEffect(() => {
    fetchCrops()
  }, [dateRange, cropType, region, season])

  const fetchCrops = async () => {
    setLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))

      let filteredCrops = [...MOCK_CROPS_DATA]

      // Apply filters
      if (cropType) {
        filteredCrops = filteredCrops.filter((c) => c.category === cropType)
      }
      if (region) {
        filteredCrops = filteredCrops.filter((c) => c.region === region)
      }
      if (season) {
        filteredCrops = filteredCrops.filter((c) => c.season === season)
      }

      // Calculate summary
      const summaryData = {
        totalCrops: filteredCrops.length,
        totalProfit: filteredCrops.reduce((sum, c) => sum + c.totalProfit, 0),
        averageROI: filteredCrops.reduce((sum, c) => sum + c.averageROI, 0) / filteredCrops.length,
        totalWaterUsedLiters: filteredCrops.reduce((sum, c) => sum + c.totalWaterUsed, 0),
      }

      setCrops(filteredCrops)
      setSummary(summaryData)
    } catch (error) {
      console.error("[v0] Error fetching crops:", error)
    } finally {
      setLoading(false)
    }
  }

  const sortedCrops = [...crops].sort((a, b) => {
    switch (sortBy) {
      case "profit":
        return b.totalProfit - a.totalProfit
      case "water":
        return b.totalWaterUsed - a.totalWaterUsed
      case "roi":
        return b.averageROI - a.averageROI
      default:
        return 0
    }
  })

  const exportToCSV = () => {
    const headers = [
      "Crop Name",
      "Region",
      "Season",
      "Total Profit (₹)",
      "Total Input Cost (₹)",
      "ROI (%)",
      "Water Used (L)",
      "Total Yield (kg)",
    ]
    const rows = sortedCrops.map((crop) => [
      crop.cropName,
      crop.region,
      crop.season,
      crop.totalProfit,
      crop.totalInputCost,
      (crop.averageROI * 100).toFixed(2),
      crop.totalWaterUsed,
      crop.totalYield,
    ])

    const csvContent = [headers.join(","), ...rows.map((row) => row.join(","))].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `crops-export-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
  }

  const getROIColor = (roi: number) => {
    if (roi > 0.2) return "border-green-500 bg-green-50"
    if (roi > 0.05) return "border-amber-500 bg-amber-50"
    return "border-red-500 bg-red-50"
  }

  return (
    <div className="bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-700 text-white px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2">All Crops</h1>
              <p className="text-green-100 text-base sm:text-lg">Complete farming records and analytics</p>
              <div className="flex items-center gap-2 mt-3">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Multiple Regions</span>
              </div>
            </div>
            <div className="flex gap-3">
              <Button onClick={exportToCSV} className="bg-white text-green-700 hover:bg-green-50">
                <Download className="w-4 h-4 mr-2" />
                Export CSV
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Tiles */}
      {summary && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
              <div className="text-sm text-gray-600 mb-1">Total Crops</div>
              <div className="text-3xl font-bold text-gray-900">{summary.totalCrops}</div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
              <div className="text-sm text-gray-600 mb-1">Total Profit</div>
              <div className="text-3xl font-bold text-gray-900">₹{(summary.totalProfit / 1000).toFixed(0)}k</div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
              <div className="text-sm text-gray-600 mb-1">Avg ROI</div>
              <div className="text-3xl font-bold text-gray-900">{(summary.averageROI * 100).toFixed(1)}%</div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-cyan-500">
              <div className="text-sm text-gray-600 mb-1">Total Water Used</div>
              <div className="text-3xl font-bold text-gray-900">
                {(summary.totalWaterUsedLiters / 1000).toFixed(0)}k L
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">Filters & Sort</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="6">Last 6 Months</option>
                <option value="12">Last 12 Months</option>
                <option value="24">Last 24 Months</option>
                <option value="all">All Time</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Crop Type</label>
              <select
                value={cropType}
                onChange={(e) => setCropType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">All Types</option>
                <option value="Cereal">Cereal</option>
                <option value="Cash Crop">Cash Crop</option>
                <option value="Vegetable">Vegetable</option>
                <option value="Fruit">Fruit</option>
                <option value="Spice">Spice</option>
                <option value="Pulse">Pulse</option>
                <option value="Oilseed">Oilseed</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Season</label>
              <select
                value={season}
                onChange={(e) => setSeason(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">All Seasons</option>
                <option value="Kharif">Kharif</option>
                <option value="Rabi">Rabi</option>
                <option value="Year-round">Year-round</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Region</label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">All Regions</option>
                <option value="Assam">Assam</option>
                <option value="Punjab">Punjab</option>
                <option value="Maharashtra">Maharashtra</option>
                <option value="Gujarat">Gujarat</option>
                <option value="Karnataka">Karnataka</option>
                <option value="Tamil Nadu">Tamil Nadu</option>
                <option value="Uttar Pradesh">Uttar Pradesh</option>
                <option value="Andhra Pradesh">Andhra Pradesh</option>
                <option value="Kerala">Kerala</option>
                <option value="Madhya Pradesh">Madhya Pradesh</option>
                <option value="Bihar">Bihar</option>
                <option value="Haryana">Haryana</option>
                <option value="West Bengal">West Bengal</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="profit">Profit (High to Low)</option>
                <option value="water">Water Used</option>
                <option value="roi">ROI %</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Crops Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
            <p className="mt-4 text-gray-600">Loading crops...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedCrops.map((crop) => (
              <div
                key={crop.cropId}
                onClick={() => setSelectedCrop(crop)}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden border-2 ${getROIColor(crop.averageROI)} cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
              >
                <div className="relative h-48 bg-gradient-to-br from-green-100 to-emerald-50">
                  <img
                    src={crop.image || "/placeholder.svg"}
                    alt={crop.cropName}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-xs font-semibold text-gray-700">
                    {crop.season}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{crop.cropName}</h3>
                      <p className="text-sm text-gray-600 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {crop.region}
                      </p>
                    </div>
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">
                      {crop.category}
                    </span>
                  </div>

                  {crop.latest && (
                    <>
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <div className="text-xs text-gray-500 mb-1">Last Harvest</div>
                          <div className="flex items-center gap-1 text-sm font-medium text-gray-900">
                            <Calendar className="w-3 h-3" />
                            {new Date(crop.latest.harvestDate).toLocaleDateString("en-IN", {
                              month: "short",
                              day: "numeric",
                            })}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-500 mb-1">Duration</div>
                          <div className="text-sm font-medium text-gray-900">{crop.latest.timeDurationDays} days</div>
                        </div>
                      </div>

                      <div className="space-y-3 pt-3 border-t border-gray-100">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Input Cost</span>
                          <span className="text-sm font-semibold text-gray-900">
                            ₹{crop.latest.inputCost.toLocaleString("en-IN")}
                          </span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Profit</span>
                          <span
                            className={`text-sm font-semibold flex items-center gap-1 ${crop.latest.profit >= 0 ? "text-green-600" : "text-red-600"}`}
                          >
                            {crop.latest.profit >= 0 ? (
                              <TrendingUp className="w-4 h-4" />
                            ) : (
                              <TrendingDown className="w-4 h-4" />
                            )}
                            ₹{Math.abs(crop.latest.profit).toLocaleString("en-IN")}
                          </span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600 flex items-center gap-1">
                            <Droplet className="w-3 h-3" />
                            Water Used
                          </span>
                          <span className="text-sm font-semibold text-gray-900">
                            {(crop.latest.waterUsedLiters / 1000).toFixed(1)}k L
                          </span>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                          <span className="text-sm font-medium text-gray-700">ROI</span>
                          <span
                            className={`text-lg font-bold ${crop.latest.ROI >= 0.2 ? "text-green-600" : crop.latest.ROI >= 0.05 ? "text-amber-600" : "text-red-600"}`}
                          >
                            {(crop.latest.ROI * 100).toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && sortedCrops.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">No crops found matching your filters.</p>
          </div>
        )}
      </div>

      {/* Crop Detail Modal */}
      {selectedCrop && <CropDetailModal crop={selectedCrop} onClose={() => setSelectedCrop(null)} />}
    </div>
  )
}
