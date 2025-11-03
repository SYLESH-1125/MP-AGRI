import { Sprout, MapPin, TrendingUp, Heart } from "lucide-react"

const stats = [
  {
    label: "Total Crops",
    value: "12",
    subtitle: "+2 this season",
    icon: Sprout,
    color: "from-green-500 to-emerald-600",
  },
  {
    label: "Field Area",
    value: "25",
    unit: "Acres",
    subtitle: "95% utilized",
    icon: MapPin,
    color: "from-blue-500 to-cyan-600",
  },
  {
    label: "Yield Rate",
    value: "92",
    unit: "%",
    subtitle: "Above average",
    icon: TrendingUp,
    color: "from-purple-500 to-pink-600",
  },
  {
    label: "Health Score",
    value: "8.7",
    unit: "/10",
    subtitle: "Excellent",
    icon: Heart,
    color: "from-orange-500 to-red-600",
  },
]

export function StatsCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-start justify-between mb-4">
            <div className={`flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${stat.color}`}>
              <stat.icon className="h-6 w-6 text-white" />
            </div>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </div>

          <p className="text-sm font-medium text-gray-600 mb-2">{stat.label}</p>
          <div className="flex items-baseline gap-1 mb-1">
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            {stat.unit && <span className="text-lg font-semibold text-gray-500">{stat.unit}</span>}
          </div>
          <p className="text-xs font-medium text-green-600">{stat.subtitle}</p>
        </div>
      ))}
    </div>
  )
}
