import { AlertTriangle, TrendingDown, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function RiskRatio() {
  return (
    <Card className="border-gray-200 shadow-sm bg-white">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-600">
            <AlertTriangle className="h-5 w-5 text-white" />
          </div>
          <CardTitle className="text-base font-bold">Risk Assessment</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-3xl font-bold text-amber-600">Medium</p>
            <p className="text-sm text-gray-600">Overall Risk Level</p>
          </div>
          <div className="h-16 w-16 rounded-full border-4 border-amber-500 flex items-center justify-center">
            <span className="text-lg font-bold text-amber-600">5.2</span>
          </div>
        </div>

        <div className="space-y-2 pt-3 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-red-500" />
              <span className="text-xs text-gray-600">Disease Risk</span>
            </div>
            <span className="text-sm font-bold text-red-600">High</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingDown className="h-4 w-4 text-green-500" />
              <span className="text-xs text-gray-600">Weather Risk</span>
            </div>
            <span className="text-sm font-bold text-green-600">Low</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-amber-500" />
              <span className="text-xs text-gray-600">Market Risk</span>
            </div>
            <span className="text-sm font-bold text-amber-600">Medium</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
