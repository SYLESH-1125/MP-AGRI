import { Sprout, AlertCircle, Cloud, Shield, LineChart, Users, Bot, Package } from "lucide-react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const features = [
  {
    title: "Crop Recommendation",
    description: "Get AI-powered crop suggestions based on your soil and location",
    icon: Sprout,
    href: "/recommendation",
    color: "from-purple-400 to-indigo-500",
  },
  {
    title: "Disease Diagnosis",
    description: "Upload plant images for instant disease detection and treatment",
    icon: AlertCircle,
    href: "/diagnosis",
    color: "from-red-400 to-rose-500",
  },
  {
    title: "Weather Forecast",
    description: "7-day detailed weather predictions for better farming decisions",
    icon: Cloud,
    href: "/weather",
    color: "from-blue-400 to-cyan-500",
  },
  {
    title: "Government Schemes",
    description: "Access latest farming subsidies and government support programs",
    icon: Shield,
    href: "/schemes",
    color: "from-indigo-400 to-purple-500",
  },
  {
    title: "Market Prices",
    description: "Real-time crop prices and market trends for better selling decisions",
    icon: LineChart,
    href: "/market",
    color: "from-amber-400 to-orange-500",
  },
  {
    title: "Farmer Community",
    description: "Connect with fellow farmers, share experiences and get advice",
    icon: Users,
    href: "/community",
    color: "from-teal-400 to-emerald-500",
  },
  {
    title: "AI Assistant",
    description: "Chat with our smart farming AI for instant help and guidance",
    icon: Bot,
    href: "/assistant",
    color: "from-pink-400 to-rose-500",
    highlight: true,
  },
  {
    title: "All Crops",
    description: "View and manage your complete crop database and records",
    icon: Package,
    href: "/crops",
    color: "from-green-400 to-emerald-500",
  },
]

export function FeaturesGrid() {
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-3">Explore Features</h2>
        <p className="text-lg text-muted-foreground">Access all the tools you need for smart farming</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <Link key={feature.title} href={feature.href}>
            <Card
              className={`neomorph border-0 h-full transition-all hover:scale-105 cursor-pointer shadow-lg ${feature.highlight ? "bg-gradient-to-br from-pink-50 to-purple-50 ring-2 ring-pink-200" : ""}`}
            >
              <CardHeader className="pb-4">
                <div className="relative">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br ${feature.color} mb-4 shadow-lg`}
                  >
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  {feature.highlight && (
                    <Badge className="absolute -top-2 -right-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold">
                      NEW
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-xl font-bold">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed mb-4">{feature.description}</CardDescription>
                <Button
                  variant="link"
                  className="p-0 h-auto text-base font-bold text-primary hover:gap-2 transition-all"
                >
                  Learn More →
                </Button>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Card className="neomorph border-0 bg-gradient-to-br from-blue-50 to-cyan-50 shadow-xl">
          <CardContent className="p-8">
            <div className="flex items-center gap-6">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 to-cyan-600 shadow-lg">
                <Cloud className="h-10 w-10 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-foreground mb-2">5-Day Weather Forecast</h3>
                <p className="text-base text-muted-foreground mb-4">Plan your farming activities</p>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white shadow-md hover:shadow-lg transition-shadow font-semibold"
                >
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="neomorph border-0 bg-gradient-to-br from-purple-50 to-indigo-50 shadow-xl">
          <CardContent className="p-8">
            <div className="flex items-center gap-6">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-purple-500 to-indigo-600 shadow-lg">
                <Shield className="h-10 w-10 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-foreground mb-2">Farm Health</h3>
                <p className="text-base text-muted-foreground mb-4">Overall status</p>
                <div className="flex items-center gap-3">
                  <div className="h-3 flex-1 rounded-full bg-white overflow-hidden shadow-inner">
                    <div className="h-full w-[87%] bg-gradient-to-r from-purple-500 to-indigo-500 shadow-lg"></div>
                  </div>
                  <span className="text-xl font-bold text-foreground">87%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
