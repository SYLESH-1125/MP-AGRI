"use client"

import { useState } from "react"
import {
  LineChart,
  TrendingUp,
  TrendingDown,
  IndianRupee,
  BarChart3,
  Calendar,
  MapPin,
  AlertCircle,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  Line,
  Bar,
  LineChart as RechartsLine,
  BarChart as RechartsBar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

const marketData = {
  rice: {
    current: 2150,
    change: 5.2,
    trend: "up",
    prediction: 2280,
    history: [
      { month: "Jan", price: 2050, volume: 1200 },
      { month: "Feb", price: 2080, volume: 1350 },
      { month: "Mar", price: 2100, volume: 1400 },
      { month: "Apr", price: 2120, volume: 1300 },
      { month: "May", price: 2150, volume: 1450 },
      { month: "Jun", price: 2150, volume: 1500 },
    ],
    states: [
      { state: "Punjab", price: 2200, change: 6.1 },
      { state: "Haryana", price: 2180, change: 5.8 },
      { state: "Assam", price: 2150, change: 5.2 },
      { state: "West Bengal", price: 2120, change: 4.5 },
      { state: "Tamil Nadu", price: 2100, change: 4.2 },
    ],
  },
  wheat: {
    current: 1890,
    change: -2.1,
    trend: "down",
    prediction: 1850,
    history: [
      { month: "Jan", price: 1950, volume: 1800 },
      { month: "Feb", price: 1930, volume: 1750 },
      { month: "Mar", price: 1920, volume: 1700 },
      { month: "Apr", price: 1900, volume: 1650 },
      { month: "May", price: 1890, volume: 1600 },
      { month: "Jun", price: 1890, volume: 1550 },
    ],
    states: [
      { state: "Punjab", price: 1920, change: -1.5 },
      { state: "Haryana", price: 1900, change: -1.8 },
      { state: "Uttar Pradesh", price: 1890, change: -2.1 },
      { state: "Madhya Pradesh", price: 1870, change: -2.5 },
      { state: "Rajasthan", price: 1850, change: -2.8 },
    ],
  },
  cotton: {
    current: 5670,
    change: 8.7,
    trend: "up",
    prediction: 5950,
    history: [
      { month: "Jan", price: 5200, volume: 800 },
      { month: "Feb", price: 5300, volume: 850 },
      { month: "Mar", price: 5450, volume: 900 },
      { month: "Apr", price: 5550, volume: 920 },
      { month: "May", price: 5670, volume: 950 },
      { month: "Jun", price: 5670, volume: 980 },
    ],
    states: [
      { state: "Gujarat", price: 5750, change: 9.5 },
      { state: "Maharashtra", price: 5700, change: 9.0 },
      { state: "Telangana", price: 5670, change: 8.7 },
      { state: "Karnataka", price: 5620, change: 8.2 },
      { state: "Andhra Pradesh", price: 5580, change: 7.8 },
    ],
  },
  sugarcane: {
    current: 310,
    change: 1.5,
    trend: "up",
    prediction: 315,
    history: [
      { month: "Jan", price: 305, volume: 2500 },
      { month: "Feb", price: 306, volume: 2600 },
      { month: "Mar", price: 307, volume: 2700 },
      { month: "Apr", price: 308, volume: 2750 },
      { month: "May", price: 310, volume: 2800 },
      { month: "Jun", price: 310, volume: 2850 },
    ],
    states: [
      { state: "Uttar Pradesh", price: 315, change: 2.0 },
      { state: "Maharashtra", price: 312, change: 1.8 },
      { state: "Karnataka", price: 310, change: 1.5 },
      { state: "Tamil Nadu", price: 308, change: 1.2 },
      { state: "Andhra Pradesh", price: 305, change: 1.0 },
    ],
  },
}

const crops = [
  { id: "rice", name: "Rice", icon: "🌾", unit: "per quintal" },
  { id: "wheat", name: "Wheat", icon: "🌾", unit: "per quintal" },
  { id: "cotton", name: "Cotton", icon: "🌿", unit: "per quintal" },
  { id: "sugarcane", name: "Sugarcane", icon: "🎋", unit: "per quintal" },
]

export default function MarketPricesPage() {
  const [selectedCrop, setSelectedCrop] = useState<keyof typeof marketData>("rice")
  const data = marketData[selectedCrop]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-orange-500 to-amber-600 shadow-lg">
            <IndianRupee className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Market Price Analysis</h1>
            <p className="text-lg text-gray-600 mt-1">Real-time crop prices and market insights</p>
          </div>
        </div>

        {/* Crop Selector */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {crops.map((crop) => {
            const cropData = marketData[crop.id as keyof typeof marketData]
            const isSelected = selectedCrop === crop.id
            return (
              <Card
                key={crop.id}
                className={`cursor-pointer transition-all hover:scale-105 border-2 ${
                  isSelected ? "border-orange-500 shadow-xl" : "border-transparent shadow-lg"
                }`}
                onClick={() => setSelectedCrop(crop.id as keyof typeof marketData)}
              >
                <CardContent className="p-6">
                  <div className="text-4xl mb-3">{crop.icon}</div>
                  <h3 className="font-bold text-lg text-gray-900">{crop.name}</h3>
                  <p className="text-2xl font-bold text-gray-900 mt-2">₹{cropData.current}</p>
                  <div
                    className={`flex items-center gap-1 text-sm font-semibold mt-1 ${
                      cropData.change > 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {cropData.change > 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                    {cropData.change > 0 ? "+" : ""}
                    {cropData.change}%
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Main Analysis */}
        <Tabs defaultValue="trends" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 h-12">
            <TabsTrigger value="trends" className="text-base">
              Price Trends
            </TabsTrigger>
            <TabsTrigger value="states" className="text-base">
              State Comparison
            </TabsTrigger>
            <TabsTrigger value="insights" className="text-base">
              Market Insights
            </TabsTrigger>
          </TabsList>

          <TabsContent value="trends" className="space-y-6">
            {/* Price Trend Chart */}
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <LineChart className="h-5 w-5 text-orange-600" />
                  6-Month Price Trend
                </CardTitle>
                <CardDescription>
                  Historical price movement for {crops.find((c) => c.id === selectedCrop)?.name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsLine data={data.history}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="price" stroke="#f97316" strokeWidth={3} name="Price (₹)" />
                  </RechartsLine>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Volume Chart */}
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-orange-600" />
                  Trading Volume
                </CardTitle>
                <CardDescription>Market activity over the past 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsBar data={data.history}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="volume" fill="#fb923c" name="Volume (Quintals)" />
                  </RechartsBar>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Price Prediction */}
            <Card className="border-0 shadow-xl bg-gradient-to-r from-orange-50 to-amber-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-orange-600" />
                  Price Prediction
                </CardTitle>
                <CardDescription>AI-powered forecast for next month</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Predicted Price</p>
                    <p className="text-4xl font-bold text-gray-900">₹{data.prediction}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600 mb-1">Expected Change</p>
                    <p
                      className={`text-2xl font-bold ${
                        data.prediction > data.current ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {data.prediction > data.current ? "+" : ""}
                      {(((data.prediction - data.current) / data.current) * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-white rounded-lg">
                  <p className="text-sm text-gray-700">
                    {data.trend === "up"
                      ? "📈 Market analysis suggests prices will continue to rise due to increased demand and favorable market conditions."
                      : "📉 Prices are expected to stabilize or decrease slightly due to increased supply and seasonal factors."}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="states" className="space-y-6">
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-orange-600" />
                  State-wise Price Comparison
                </CardTitle>
                <CardDescription>
                  Top 5 states by price for {crops.find((c) => c.id === selectedCrop)?.name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <RechartsBar data={data.states} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="state" type="category" width={120} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="price" fill="#f97316" name="Price (₹)" />
                  </RechartsBar>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.states.map((state, index) => (
                <Card key={state.state} className="border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <Badge variant="secondary" className="mb-2">
                          #{index + 1}
                        </Badge>
                        <h3 className="font-bold text-lg text-gray-900">{state.state}</h3>
                      </div>
                      <MapPin className="h-5 w-5 text-gray-400" />
                    </div>
                    <p className="text-3xl font-bold text-gray-900">₹{state.price}</p>
                    <div
                      className={`flex items-center gap-1 text-sm font-semibold mt-2 ${
                        state.change > 0 ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {state.change > 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                      {state.change > 0 ? "+" : ""}
                      {state.change}%
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-0 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                    Market Opportunities
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-2 h-2 rounded-full bg-green-500 mt-2" />
                    <div>
                      <p className="font-semibold text-gray-900">High Demand Period</p>
                      <p className="text-sm text-gray-600">
                        Current market shows strong buying interest. Good time to sell.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-2 h-2 rounded-full bg-green-500 mt-2" />
                    <div>
                      <p className="font-semibold text-gray-900">Price Premium</p>
                      <p className="text-sm text-gray-600">
                        Quality produce can fetch 10-15% premium in current market.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-2 h-2 rounded-full bg-green-500 mt-2" />
                    <div>
                      <p className="font-semibold text-gray-900">Export Potential</p>
                      <p className="text-sm text-gray-600">
                        International demand is rising, explore export opportunities.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-amber-50 to-orange-50">
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-amber-600" />
                    Market Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-2 h-2 rounded-full bg-amber-500 mt-2" />
                    <div>
                      <p className="font-semibold text-gray-900">Seasonal Impact</p>
                      <p className="text-sm text-gray-600">
                        Monsoon season may affect supply and prices in coming weeks.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-2 h-2 rounded-full bg-amber-500 mt-2" />
                    <div>
                      <p className="font-semibold text-gray-900">Storage Costs</p>
                      <p className="text-sm text-gray-600">
                        Consider storage costs if planning to hold produce for better prices.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-2 h-2 rounded-full bg-amber-500 mt-2" />
                    <div>
                      <p className="font-semibold text-gray-900">Competition</p>
                      <p className="text-sm text-gray-600">
                        Increased supply from neighboring states may impact local prices.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-0 shadow-xl bg-gradient-to-r from-blue-50 to-cyan-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  Best Time to Sell
                </CardTitle>
                <CardDescription>Optimal selling strategy based on market analysis</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-white rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Current Week</p>
                    <p className="text-2xl font-bold text-gray-900">Good</p>
                    <p className="text-sm text-gray-600 mt-2">Prices are stable and demand is steady</p>
                  </div>
                  <div className="p-4 bg-white rounded-lg border-2 border-green-500">
                    <p className="text-sm text-gray-600 mb-1">Next 2 Weeks</p>
                    <p className="text-2xl font-bold text-green-600">Excellent</p>
                    <p className="text-sm text-gray-600 mt-2">Peak demand expected, best time to sell</p>
                  </div>
                  <div className="p-4 bg-white rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Next Month</p>
                    <p className="text-2xl font-bold text-gray-900">Moderate</p>
                    <p className="text-sm text-gray-600 mt-2">Prices may stabilize or dip slightly</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
