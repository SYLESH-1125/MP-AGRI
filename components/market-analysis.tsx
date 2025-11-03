import { TrendingUp, TrendingDown, AlertCircle, CheckCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const cropAnalysis = [
  {
    crop: "Rice",
    currentPrice: "₹2,150",
    trend: "up",
    change: "+5.2%",
    recommendation: "Good time to sell",
    status: "optimal",
    demand: "High",
  },
  {
    crop: "Wheat",
    currentPrice: "₹1,890",
    trend: "down",
    change: "-2.1%",
    recommendation: "Hold for better price",
    status: "warning",
    demand: "Medium",
  },
  {
    crop: "Cotton",
    currentPrice: "₹5,670",
    trend: "up",
    change: "+8.7%",
    recommendation: "Excellent selling opportunity",
    status: "optimal",
    demand: "Very High",
  },
  {
    crop: "Tomatoes",
    currentPrice: "₹45/kg",
    trend: "up",
    change: "+12.3%",
    recommendation: "Peak season pricing",
    status: "optimal",
    demand: "High",
  },
]

export function MarketAnalysis() {
  return (
    <Card className="border-gray-200 shadow-sm bg-white">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-green-600">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-base font-bold">Market Analysis</CardTitle>
              <p className="text-xs text-gray-500 mt-0.5">Your crops market insights</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></div>
            <span className="text-xs font-medium text-blue-600">Live</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {cropAnalysis.map((item) => (
            <div
              key={item.crop}
              className={`rounded-lg p-4 border-2 transition-all hover:shadow-md ${
                item.status === "optimal" ? "bg-green-50 border-green-200" : "bg-amber-50 border-amber-200"
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <p className="text-sm font-bold text-gray-900">{item.crop}</p>
                {item.status === "optimal" ? (
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-amber-600 flex-shrink-0" />
                )}
              </div>

              <div className="space-y-2">
                <div>
                  <p className="text-xl font-bold text-gray-900 break-words">{item.currentPrice}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {item.trend === "up" ? (
                      <TrendingUp className="h-3 w-3 text-green-600 flex-shrink-0" />
                    ) : (
                      <TrendingDown className="h-3 w-3 text-red-600 flex-shrink-0" />
                    )}
                    <span
                      className={`text-xs font-semibold ${item.trend === "up" ? "text-green-600" : "text-red-600"}`}
                    >
                      {item.change}
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-gray-200">
                  <p className="text-xs text-gray-600 mb-1">Demand</p>
                  <p className="text-xs font-semibold text-gray-900 break-words">{item.demand}</p>
                </div>

                <div className="pt-2">
                  <p
                    className={`text-xs font-medium leading-relaxed break-words ${
                      item.status === "optimal" ? "text-green-700" : "text-amber-700"
                    }`}
                  >
                    {item.recommendation}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
