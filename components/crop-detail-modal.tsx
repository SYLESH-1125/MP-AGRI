"use client"

import { useState, useEffect } from "react"
import { X, TrendingUp, Droplet, Calendar, DollarSign, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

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

interface HistoryRecord {
  month: string
  profit: number
  waterUsedLiters: number
  inputCost: number
  yieldKg: number
  ROI: number
  irrigationMethod: string
  notes: string
}

interface CropDetailModalProps {
  crop: CropData
  onClose: () => void
}

const generateMockHistory = (cropId: string, recordCount: number): HistoryRecord[] => {
  const history: HistoryRecord[] = []
  const startDate = new Date()
  startDate.setMonth(startDate.getMonth() - recordCount)

  for (let i = 0; i < recordCount; i++) {
    const date = new Date(startDate)
    date.setMonth(date.getMonth() + i)

    const baseInputCost = cropId.includes("rice")
      ? 8500
      : cropId.includes("wheat")
        ? 7200
        : cropId.includes("cotton")
          ? 12500
          : cropId.includes("tomato")
            ? 9500
            : cropId.includes("sugarcane")
              ? 16500
              : 7800

    const variation = 0.8 + Math.random() * 0.4
    const inputCost = Math.round(baseInputCost * variation)
    const roi = 0.3 + Math.random() * 0.3
    const profit = Math.round(inputCost * roi)

    history.push({
      month: date.toISOString().slice(0, 7),
      profit: profit,
      waterUsedLiters: Math.round(inputCost * (3 + Math.random() * 2)),
      inputCost: inputCost,
      yieldKg: Math.round(inputCost * (0.05 + Math.random() * 0.03)),
      ROI: roi,
      irrigationMethod: ["drip", "sprinkler", "flood"][Math.floor(Math.random() * 3)],
      notes: `Regular harvest cycle ${i + 1}`,
    })
  }

  return history.reverse()
}

export default function CropDetailModal({ crop, onClose }: CropDetailModalProps) {
  const [history, setHistory] = useState<HistoryRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<"charts" | "table">("charts")

  useEffect(() => {
    fetchHistory()
  }, [crop.cropId])

  const fetchHistory = async () => {
    setLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))
      const mockHistory = generateMockHistory(crop.cropId, crop.recordCount)
      setHistory(mockHistory)
    } catch (error) {
      console.error("[v0] Error fetching crop history:", error)
    } finally {
      setLoading(false)
    }
  }

  const exportHistoryCSV = () => {
    const headers = [
      "Month",
      "Input Cost (₹)",
      "Profit (₹)",
      "Water Used (L)",
      "Yield (kg)",
      "ROI (%)",
      "Irrigation",
      "Notes",
    ]
    const rows = history.map((record) => [
      record.month,
      record.inputCost,
      record.profit,
      record.waterUsedLiters,
      record.yieldKg,
      (record.ROI * 100).toFixed(2),
      record.irrigationMethod,
      `"${record.notes}"`,
    ])

    const csvContent = [headers.join(","), ...rows.map((row) => row.join(","))].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${crop.cropName}-history-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
  }

  // Prepare chart data (reverse to show oldest to newest)
  const chartData = [...history].reverse().map((record) => ({
    month: new Date(record.month + "-01").toLocaleDateString("en-IN", { month: "short", year: "2-digit" }),
    profit: record.profit,
    water: Math.round(record.waterUsedLiters / 1000), // Convert to thousands
    inputCost: record.inputCost,
    roi: (record.ROI * 100).toFixed(1),
  }))

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-green-600 to-emerald-700 text-white p-6 rounded-t-2xl flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div className="w-20 h-20 rounded-xl overflow-hidden bg-white">
              <img src={crop.image || "/placeholder.svg"} alt={crop.cropName} className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-1">{crop.cropName}</h2>
              <p className="text-green-100 mb-2">
                {crop.region} • {crop.season}
              </p>
              <span className="inline-block px-3 py-1 bg-white bg-opacity-20 rounded-full text-sm">
                {crop.category}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-2 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-gray-50">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 text-gray-600 mb-1">
              <DollarSign className="w-4 h-4" />
              <span className="text-xs">Total Profit</span>
            </div>
            <div className="text-2xl font-bold text-green-600">₹{(crop.totalProfit / 1000).toFixed(1)}k</div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 text-gray-600 mb-1">
              <TrendingUp className="w-4 h-4" />
              <span className="text-xs">Avg ROI</span>
            </div>
            <div className="text-2xl font-bold text-purple-600">{(crop.averageROI * 100).toFixed(1)}%</div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 text-gray-600 mb-1">
              <Droplet className="w-4 h-4" />
              <span className="text-xs">Total Water</span>
            </div>
            <div className="text-2xl font-bold text-blue-600">{(crop.totalWaterUsed / 1000).toFixed(0)}k L</div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 text-gray-600 mb-1">
              <Calendar className="w-4 h-4" />
              <span className="text-xs">Records</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{crop.recordCount}</div>
          </div>
        </div>

        {/* View Toggle */}
        <div className="px-6 pt-6 flex items-center justify-between">
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode("charts")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                viewMode === "charts" ? "bg-green-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Charts
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                viewMode === "table" ? "bg-green-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Table
            </button>
          </div>

          <Button onClick={exportHistoryCSV} variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export History
          </Button>
        </div>

        {/* Content */}
        <div className="p-6">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
              <p className="mt-4 text-gray-600">Loading history...</p>
            </div>
          ) : viewMode === "charts" ? (
            <div className="space-y-8">
              {/* Profit Chart */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Profit Trend (Last 24 Months)</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: "12px" }} />
                    <YAxis
                      stroke="#6b7280"
                      style={{ fontSize: "12px" }}
                      tickFormatter={(value) => `₹${value / 1000}k`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "1px solid #e5e7eb",
                        borderRadius: "8px",
                      }}
                      formatter={(value: any) => [`₹${value.toLocaleString("en-IN")}`, "Profit"]}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="profit"
                      stroke="#10b981"
                      strokeWidth={3}
                      dot={{ fill: "#10b981", r: 4 }}
                      activeDot={{ r: 6 }}
                      name="Profit (₹)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Water Usage Chart */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Water Usage (Last 24 Months)</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: "12px" }} />
                    <YAxis stroke="#6b7280" style={{ fontSize: "12px" }} tickFormatter={(value) => `${value}k L`} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "1px solid #e5e7eb",
                        borderRadius: "8px",
                      }}
                      formatter={(value: any) => [`${value}k Liters`, "Water Used"]}
                    />
                    <Legend />
                    <Bar dataKey="water" fill="#3b82f6" radius={[8, 8, 0, 0]} name="Water Used (k L)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Month</th>
                      <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase">Input Cost</th>
                      <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase">Profit</th>
                      <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase">ROI %</th>
                      <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase">Water (L)</th>
                      <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase">Yield (kg)</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Irrigation</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {history.map((record, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm text-gray-900 font-medium">
                          {typeof window !== 'undefined' ? new Date(record.month + "-01").toLocaleDateString("en-IN", {
                            month: "short",
                            year: "numeric",
                          }) : record.month}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900 text-right">
                          ₹{record.inputCost.toLocaleString("en-IN")}
                        </td>
                        <td
                          className={`px-4 py-3 text-sm font-semibold text-right ${record.profit >= 0 ? "text-green-600" : "text-red-600"}`}
                        >
                          ₹{record.profit.toLocaleString("en-IN")}
                        </td>
                        <td
                          className={`px-4 py-3 text-sm font-semibold text-right ${record.ROI >= 0.2 ? "text-green-600" : record.ROI >= 0.05 ? "text-amber-600" : "text-red-600"}`}
                        >
                          {(record.ROI * 100).toFixed(1)}%
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900 text-right">
                          {record.waterUsedLiters.toLocaleString("en-IN")}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900 text-right">
                          {record.yieldKg.toLocaleString("en-IN")}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-700 capitalize">{record.irrigationMethod}</td>
                        <td className="px-4 py-3 text-sm text-gray-600 max-w-xs truncate">{record.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
