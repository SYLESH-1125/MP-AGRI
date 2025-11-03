"use client"

import { useState } from 'react'
import { HeroSection } from "@/components/hero-section"
import { StatsCards } from "@/components/stats-cards"
import { CompactCalendar } from "@/components/compact-calendar"
import { DailyWeather } from "@/components/daily-weather"
import { RiskRatio } from "@/components/risk-ratio"
import { MarketAnalysis } from "@/components/market-analysis"
import { RecentActivity } from "@/components/recent-activity"
import { EnhancedDynamicChecklist } from "@/components/enhanced-dynamic-checklist"
import { DynamicChecklist } from "@/components/dynamic-checklist"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { CalendarIcon, ListIcon, SettingsIcon, TrendingUpIcon } from 'lucide-react'

export default function Home() {
  const [activeChecklistView, setActiveChecklistView] = useState('enhanced')

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto">
          <HeroSection />

          <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-4 md:space-y-6">
            {/* Stats cards row */}
            <StatsCards />

            {/* Tabbed Checklist Section */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl flex items-center gap-2">
                      <ListIcon className="w-6 h-6 text-green-600" />
                      Smart Farming Checklist
                    </CardTitle>
                    <CardDescription>
                      AI-powered farming tasks with sequential completion system
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="default" className="bg-green-500">
                      <CalendarIcon className="w-3 h-3 mr-1" />
                      Today's Focus
                    </Badge>
                    <Badge variant="outline">
                      <TrendingUpIcon className="w-3 h-3 mr-1" />
                      Sequential Tasks
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs value={activeChecklistView} onValueChange={setActiveChecklistView} suppressHydrationWarning={true}>
                  <TabsList className="grid w-full grid-cols-2 mb-6" suppressHydrationWarning={true}>
                    <TabsTrigger value="enhanced" className="flex items-center gap-2" suppressHydrationWarning={true}>
                      <SettingsIcon className="w-4 h-4" />
                      Enhanced Checklist
                    </TabsTrigger>
                    <TabsTrigger value="standard" className="flex items-center gap-2" suppressHydrationWarning={true}>
                      <ListIcon className="w-4 h-4" />
                      Standard Checklist
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="enhanced" className="mt-0" suppressHydrationWarning={true}>
                    <div className="mb-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Enhanced AI Checklist</h3>
                      <p className="text-sm text-gray-600">
                        Adaptive farming checklist with sequential task completion. Today's tasks appear at the top and must be completed in order.
                      </p>
                    </div>
                    <EnhancedDynamicChecklist />
                  </TabsContent>

                  <TabsContent value="standard" className="mt-0" suppressHydrationWarning={true}>
                    <div className="mb-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Standard Checklist with Sequential Tasks</h3>
                      <p className="text-sm text-gray-600">
                        Traditional farming phases with sequential task completion. Tasks must be completed in order within each phase.
                      </p>
                    </div>
                    <DynamicChecklist />
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Grid Layout for Other Components */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
              {/* Left column - Calendar and Market Analysis */}
              <div className="lg:col-span-2 space-y-4 md:space-y-6">
                <CompactCalendar />
                <MarketAnalysis />
              </div>

              {/* Right column - Weather, Risk, and Activity */}
              <div className="space-y-4 md:space-y-6">
                <DailyWeather />
                <RiskRatio />
                <RecentActivity />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}