import { NextResponse } from "next/server"
import cropsHistory from "@/public/data/crops-history.json"

export async function GET(request: Request, { params }: { params: { cropId: string } }) {
  const { searchParams } = new URL(request.url)
  const start = searchParams.get("start")
  const end = searchParams.get("end")

  let records = cropsHistory.records.filter((r) => r.cropId === params.cropId)

  // Apply date filters
  if (start) {
    records = records.filter((r) => r.month >= start.substring(0, 7))
  }

  if (end) {
    records = records.filter((r) => r.month <= end.substring(0, 7))
  }

  // Sort by month
  records.sort((a, b) => a.month.localeCompare(b.month))

  // Calculate ROI for each record
  const recordsWithROI = records.map((r) => ({
    ...r,
    ROI: r.inputCost > 0 ? r.profit / r.inputCost : 0,
  }))

  return NextResponse.json({
    cropId: params.cropId,
    recordCount: recordsWithROI.length,
    records: recordsWithROI,
  })
}
