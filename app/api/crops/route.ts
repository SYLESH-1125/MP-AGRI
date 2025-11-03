import { NextResponse } from "next/server"
import cropsHistory from "@/public/data/crops-history.json"
import cropsMetadata from "@/public/data/crops-metadata.json"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const year = searchParams.get("year")
  const cropType = searchParams.get("cropType")
  const region = searchParams.get("region")
  const season = searchParams.get("season")

  let filteredRecords = cropsHistory.records

  // Apply filters
  if (year) {
    filteredRecords = filteredRecords.filter((r) => r.month.startsWith(year))
  }

  if (cropType) {
    const cropIds = cropsMetadata.crops.filter((c) => c.category === cropType).map((c) => c.cropId)
    filteredRecords = filteredRecords.filter((r) => cropIds.includes(r.cropId))
  }

  if (region) {
    filteredRecords = filteredRecords.filter((r) => r.region === region)
  }

  if (season) {
    const cropIds = cropsMetadata.crops.filter((c) => c.season === season).map((c) => c.cropId)
    filteredRecords = filteredRecords.filter((r) => cropIds.includes(r.cropId))
  }

  // Calculate aggregates per crop
  const cropAggregates = new Map()

  filteredRecords.forEach((record) => {
    if (!cropAggregates.has(record.cropId)) {
      cropAggregates.set(record.cropId, {
        cropId: record.cropId,
        cropName: record.cropName,
        region: record.region,
        totalProfit: 0,
        totalInputCost: 0,
        totalWaterUsed: 0,
        totalYield: 0,
        recordCount: 0,
        latestRecord: null,
      })
    }

    const agg = cropAggregates.get(record.cropId)
    agg.totalProfit += record.profit
    agg.totalInputCost += record.inputCost
    agg.totalWaterUsed += record.waterUsedLiters
    agg.totalYield += record.yieldKg
    agg.recordCount += 1

    if (!agg.latestRecord || record.month > agg.latestRecord.month) {
      agg.latestRecord = record
    }
  })

  // Calculate summary
  const totalProfit = filteredRecords.reduce((sum, r) => sum + r.profit, 0)
  const totalInputCost = filteredRecords.reduce((sum, r) => sum + r.inputCost, 0)
  const totalWaterUsed = filteredRecords.reduce((sum, r) => sum + r.waterUsedLiters, 0)
  const averageROI = totalInputCost > 0 ? totalProfit / totalInputCost : 0

  // Format crops data
  const crops = Array.from(cropAggregates.values()).map((agg) => {
    const metadata = cropsMetadata.crops.find((c) => c.cropId === agg.cropId)
    const roi = agg.totalInputCost > 0 ? agg.totalProfit / agg.totalInputCost : 0

    return {
      cropId: agg.cropId,
      cropName: agg.cropName,
      region: agg.region,
      image: metadata?.image || "/placeholder.svg?height=200&width=300",
      category: metadata?.category || "Unknown",
      season: metadata?.season || "Unknown",
      totalProfit: agg.totalProfit,
      totalInputCost: agg.totalInputCost,
      totalWaterUsed: agg.totalWaterUsed,
      totalYield: agg.totalYield,
      averageROI: roi,
      recordCount: agg.recordCount,
      latest: agg.latestRecord
        ? {
            month: agg.latestRecord.month,
            inputCost: agg.latestRecord.inputCost,
            profit: agg.latestRecord.profit,
            waterUsedLiters: agg.latestRecord.waterUsedLiters,
            yieldKg: agg.latestRecord.yieldKg,
            harvestDate: agg.latestRecord.harvestDate,
            timeDurationDays: agg.latestRecord.timeDurationDays,
            ROI: agg.latestRecord.inputCost > 0 ? agg.latestRecord.profit / agg.latestRecord.inputCost : 0,
          }
        : null,
    }
  })

  return NextResponse.json({
    summary: {
      totalCrops: crops.length,
      totalProfit,
      totalInputCost,
      averageROI,
      totalWaterUsedLiters: totalWaterUsed,
      recordCount: filteredRecords.length,
    },
    crops: crops.sort((a, b) => b.totalProfit - a.totalProfit),
  })
}
