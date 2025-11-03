"use client"

import {
  Cloud,
  Home,
  Leaf,
  LineChart,
  ShoppingCart,
  TrendingUp,
  Users,
  Bot,
  Shield,
  Sprout,
  X,
  PhoneCall,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useLanguage } from "@/lib/language-context"

const navigation = [
  { key: "dashboard", href: "/", icon: Home },
  { key: "allCrops", href: "/all-crops", icon: Sprout },
  { key: "cropRecommendation", href: "/recommendation", icon: TrendingUp },
  { key: "diseaseD iagnosis", href: "/diagnosis", icon: Leaf },
  { key: "weatherForecast", href: "/weather", icon: Cloud },
  { key: "marketPrices", href: "/market", icon: LineChart },
  { key: "governmentSchemes", href: "/schemes", icon: Shield },
  { key: "fertilizerShops", href: "/shops", icon: ShoppingCart },
  { key: "farmerCommunity", href: "/community", icon: Users, badge: "NEW" },
  { key: "aiAssistant", href: "/assistant", icon: Bot },
  { key: "contactOfficer", href: "/contact-officer", icon: PhoneCall },
]

interface AppSidebarProps {
  isOpen?: boolean
  onClose?: () => void
}

export function AppSidebar({ isOpen = true, onClose }: AppSidebarProps) {
  const pathname = usePathname()
  const { t } = useLanguage()

  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />}

      <div
        className={cn(
          "fixed lg:static inset-y-0 left-0 z-50 flex h-full w-64 flex-col bg-white border-r border-border transition-transform duration-300 ease-in-out lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between gap-3 p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500">
              <Sprout className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">AgriAssist</h1>
            </div>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-2 hover:bg-accent rounded-lg transition-colors"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-4 overflow-y-auto">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.key}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors relative",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                )}
              >
                <item.icon className="h-5 w-5" />
                {t(`nav.${item.key}`)}
                {item.badge && (
                  <span className="ml-auto rounded-full bg-pink-500 px-2 py-0.5 text-xs font-semibold text-white">
                    {item.badge}
                  </span>
                )}
              </Link>
            )
          })}
        </nav>

        <div className="border-t border-border p-4">
          <div className="flex items-center gap-3 rounded-xl bg-accent p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
              N
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">Farmer</p>
              <p className="text-xs text-muted-foreground truncate">View Profile</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
