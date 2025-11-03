"use client"

import { Bell, CalendarIcon, Settings, Globe, Menu, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { useLanguage, type Language } from "@/lib/language-context"

interface TopNavProps {
  onMenuClick?: () => void
}

export function TopNav({ onMenuClick }: TopNavProps) {
  const [calendarOpen, setCalendarOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const { language, setLanguage, t } = useLanguage()

  const languageNames: Record<Language, string> = {
    en: "English",
    hi: "हिंदी",
    ta: "தமிழ்",
    te: "తెలుగు",
    gu: "ગુજરાતી",
    mr: "मराठी",
  }

  return (
    <div className="flex items-center justify-between border-b border-border bg-white px-4 lg:px-6 py-3">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={onMenuClick} aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild suppressHydrationWarning={true}>
            <Button variant="outline" size="sm" className="gap-2 bg-transparent" suppressHydrationWarning={true}>
              <Globe className="h-4 w-4" />
              <span className="hidden sm:inline">{languageNames[language]}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => setLanguage("en")}>{t("topNav.english")}</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setLanguage("hi")}>{t("topNav.hindi")}</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setLanguage("ta")}>{t("topNav.tamil")}</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setLanguage("te")}>{t("topNav.telugu")}</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setLanguage("gu")}>{t("topNav.gujarati")}</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setLanguage("mr")}>{t("topNav.marathi")}</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex items-center gap-1 sm:gap-2">
        <Dialog open={calendarOpen} onOpenChange={setCalendarOpen}>
          <DialogTrigger asChild suppressHydrationWarning={true}>
            <Button variant="ghost" size="icon" className="relative" suppressHydrationWarning={true}>
              <CalendarIcon className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-green-500 text-xs font-semibold text-white">
                W
              </span>
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500">
                  <CalendarIcon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <DialogTitle className="text-xl">Weed Advisory Calendar</DialogTitle>
                  <p className="text-sm text-muted-foreground">Complete weed removal schedule</p>
                </div>
              </div>
            </DialogHeader>

            <div className="mt-6">
              <h3 className="text-lg font-semibold text-green-600 text-center mb-2">Complete Weed Removal Schedule</h3>
              <p className="text-sm text-muted-foreground text-center mb-6">
                Optimized schedule for maximum crop protection and yield
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { date: "Tue, Nov 4", daysLeft: "3 days left", status: "Prepare Soon", color: "red" },
                  { date: "Thu, Nov 6", status: "Scheduled", color: "orange" },
                  { date: "Sat, Nov 8", status: "Scheduled", color: "orange" },
                  { date: "Tue, Nov 11", status: "Scheduled", color: "orange" },
                  { date: "Fri, Nov 14", status: "Scheduled", color: "orange" },
                  { date: "Mon, Nov 17", status: "Scheduled", color: "orange" },
                  { date: "Thu, Nov 20", status: "Scheduled", color: "orange" },
                  { date: "Sun, Nov 23", status: "Scheduled", color: "orange" },
                  { date: "Tue, Nov 25", status: "Scheduled", color: "orange" },
                ].map((task, idx) => (
                  <div
                    key={idx}
                    className={`rounded-lg border p-4 ${task.color === "red" ? "bg-red-50 border-red-200" : "bg-orange-50 border-orange-200"}`}
                  >
                    <div className="flex items-start gap-2 mb-3">
                      <CalendarIcon
                        className={`h-5 w-5 mt-0.5 ${task.color === "red" ? "text-red-600" : "text-orange-600"}`}
                      />
                      <div>
                        <div className={`font-semibold ${task.color === "red" ? "text-red-700" : "text-orange-700"}`}>
                          {task.date}
                        </div>
                        {task.daysLeft && <div className="text-sm text-muted-foreground">{task.daysLeft}</div>}
                      </div>
                    </div>
                    <Badge
                      variant="secondary"
                      className={`${task.color === "red" ? "bg-red-100 text-red-700" : "bg-orange-100 text-orange-700"}`}
                    >
                      {task.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <DropdownMenu open={notificationsOpen} onOpenChange={setNotificationsOpen}>
          <DropdownMenuTrigger asChild suppressHydrationWarning={true}>
            <Button variant="ghost" size="icon" className="relative" suppressHydrationWarning={true}>
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs font-semibold text-white">
                3
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <div className="p-2">
              <h3 className="font-semibold mb-2">Notifications</h3>
              <div className="space-y-2">
                <div className="rounded-lg bg-blue-50 p-3 border border-blue-200">
                  <div className="flex items-start gap-2">
                    <div className="text-blue-600">🌧️</div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">Rain Alert</p>
                      <p className="text-xs text-muted-foreground">
                        Heavy rainfall expected tomorrow. Postpone irrigation.
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg bg-green-50 p-3 border border-green-200">
                  <div className="flex items-start gap-2">
                    <div className="text-green-600">📈</div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">Market Update</p>
                      <p className="text-xs text-muted-foreground">Rice prices increased by 8%. Good time to sell.</p>
                      <p className="text-xs text-muted-foreground mt-1">5 hours ago</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg bg-amber-50 p-3 border border-amber-200">
                  <div className="flex items-start gap-2">
                    <div className="text-amber-600">⚠️</div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">Weather Advisory</p>
                      <p className="text-xs text-muted-foreground">
                        Temperature drop expected. Protect sensitive crops.
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">1 day ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild suppressHydrationWarning={true}>
            <Button variant="ghost" size="icon" className="hidden sm:flex" suppressHydrationWarning={true}>
              <Settings className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>{t("topNav.accountSettings")}</DropdownMenuItem>
            <DropdownMenuItem>{t("topNav.notificationPreferences")}</DropdownMenuItem>
            <DropdownMenuItem>{t("topNav.languageRegion")}</DropdownMenuItem>
            <DropdownMenuItem>{t("topNav.privacySecurity")}</DropdownMenuItem>
            <DropdownMenuItem className="text-red-600">{t("topNav.logout")}</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Dialog open={profileOpen} onOpenChange={setProfileOpen}>
          <DialogTrigger asChild suppressHydrationWarning={true}>
            <Button className="ml-2 rounded-full h-10 w-10 bg-green-600 hover:bg-green-700" suppressHydrationWarning={true}>
              <User className="h-5 w-5 text-white" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-green-600">
                  <User className="h-6 w-6 text-white" />
                </div>
                <DialogTitle className="text-xl">Farmer Profile</DialogTitle>
              </div>
            </DialogHeader>

            <div className="mt-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1 flex flex-col items-center text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border">
                  <div className="h-24 w-24 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center mb-4 ring-4 ring-green-100">
                    <User className="h-12 w-12 text-white" />
                  </div>
                  <h3 className="text-xl font-bold">Ranjit Das</h3>
                  <p className="text-muted-foreground">Age: 42</p>
                  <Badge className="mt-3 bg-green-600">ID: FMR-GHY-1024</Badge>
                </div>

                <div className="md:col-span-2 space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                      <span>📍</span> Contact & Location
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <p className="text-muted-foreground">Phone</p>
                        <p className="font-medium">+91 94351 67892</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Location (City, State)</p>
                        <p className="font-medium">Chandrapur Village, near Guwahati, Assam</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <h4 className="font-semibold text-green-900 mb-3 flex items-center gap-2">
                    <span>🌾</span> Farm Details
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="text-muted-foreground">Land Size</p>
                      <p className="font-medium">3.5 acres</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Primary Crops</p>
                      <p className="font-medium">Rice (Sali variety), Mustard, Vegetables (Brinjal, Tomato, Chili)</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Farming Type</p>
                      <p className="font-medium">
                        Traditional + Semi-modern (uses irrigation pump & soil testing occasionally)
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-cyan-50 rounded-lg border border-cyan-200">
                  <h4 className="font-semibold text-cyan-900 mb-3 flex items-center gap-2">
                    <span>💧</span> Irrigation & Yield
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="text-muted-foreground">Irrigation Source</p>
                      <p className="font-medium">Borewell + Rainwater harvesting</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Annual Yield</p>
                      <p className="font-medium">18–20 quintals of rice, 8 quintals of mustard, seasonal vegetables</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
