import { TrendingUp, TrendingDown, IndianRupee } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const crops = [
  { name: "Rice", price: 2150, unit: "per quintal", change: 5.2, icon: "🌾" },
  { name: "Wheat", price: 1890, unit: "per quintal", change: -2.1, icon: "🌾" },
  { name: "Cotton", price: 5670, unit: "per quintal", change: 8.7, icon: "🌿" },
  { name: "Sugarcane", price: 310, unit: "per quintal", change: 1.5, icon: "🎋" },
]

export function MarketPrices() {
  return (
    <Card className="neomorph border-0 shadow-xl">
      <CardHeader className="flex flex-row items-center justify-between pb-6 bg-gradient-to-r from-orange-50 to-amber-50 rounded-t-3xl">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-orange-500 to-amber-600 shadow-lg">
            <IndianRupee className="h-8 w-8 text-white" />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold">Market Prices</CardTitle>
            <CardDescription className="text-base mt-1">Latest crop rates</CardDescription>
          </div>
        </div>
        <Button
          size="lg"
          variant="outline"
          className="rounded-2xl bg-white shadow-md hover:shadow-lg transition-shadow font-semibold"
        >
          View All
        </Button>
      </CardHeader>
      <CardContent className="space-y-4 pt-6">
        {crops.map((crop) => (
          <div
            key={crop.name}
            className="flex items-center justify-between rounded-3xl bg-gradient-to-r from-white to-gray-50 p-6 shadow-md border-2 border-border/50 hover:shadow-lg transition-all hover:scale-[1.02]"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-green-100 to-emerald-100 text-3xl">
                {crop.icon}
              </div>
              <div>
                <p className="text-xl font-bold text-foreground">{crop.name}</p>
                <p className="text-sm font-medium text-muted-foreground">{crop.unit}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-foreground">₹{crop.price.toLocaleString()}</p>
              <div
                className={`flex items-center justify-end gap-2 text-base font-bold mt-1 ${crop.change > 0 ? "text-green-600" : "text-red-600"}`}
              >
                {crop.change > 0 ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
                {crop.change > 0 ? "+" : ""}
                {crop.change}%
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
