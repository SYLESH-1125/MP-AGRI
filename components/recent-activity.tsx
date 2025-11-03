import { Clock, Sprout, Cloud, AlertCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const activities = [
  {
    title: "Crop recommendation received",
    description: "For tomatoes in your region",
    time: "2 hours ago",
    icon: Sprout,
    color: "from-teal-400 to-emerald-500",
  },
  {
    title: "Weather alert",
    description: "Rain expected in 2 days",
    time: "5 hours ago",
    icon: Cloud,
    color: "from-blue-400 to-cyan-500",
  },
  {
    title: "Disease diagnosis completed",
    description: "Leaf spot detected in tomatoes",
    time: "1 day ago",
    icon: AlertCircle,
    color: "from-red-400 to-rose-500",
  },
]

export function RecentActivity() {
  return (
    <Card className="border-gray-200 shadow-sm bg-white">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-pink-600">
            <Clock className="h-5 w-5 text-white" />
          </div>
          <div>
            <CardTitle className="text-base font-bold">Recent Activity</CardTitle>
            <CardDescription className="text-xs">Your farming timeline</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        {activities.map((activity, index) => (
          <div
            key={index}
            className="flex items-start gap-3 rounded-lg bg-gray-50 p-3 border border-gray-100 hover:bg-gray-100 transition-colors"
          >
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${activity.color}`}
            >
              <activity.icon className="h-4 w-4 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm text-gray-900">{activity.title}</p>
              <p className="text-xs text-gray-600">{activity.description}</p>
              <p className="mt-1 text-xs text-gray-500">{activity.time}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
