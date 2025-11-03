'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { EnhancedDynamicChecklist } from '@/components/enhanced-dynamic-checklist';
import { DynamicChecklist } from '@/components/dynamic-checklist';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CalendarIcon, ListIcon, SettingsIcon, TrendingUpIcon } from 'lucide-react';

export default function ChecklistPage() {
  const [activeView, setActiveView] = useState('enhanced');

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Smart Farming Checklist
              </h1>
              <p className="text-gray-600">
                AI-powered farming tasks with sequential completion system
              </p>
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
        </div>

        {/* Feature Tabs */}
        <Tabs value={activeView} onValueChange={setActiveView} className="mb-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="enhanced" className="flex items-center gap-2">
              <SettingsIcon className="w-4 h-4" />
              Enhanced Checklist
            </TabsTrigger>
            <TabsTrigger value="standard" className="flex items-center gap-2">
              <ListIcon className="w-4 h-4" />
              Standard Checklist
            </TabsTrigger>
          </TabsList>

          <TabsContent value="enhanced" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <SettingsIcon className="w-5 h-5 text-green-600" />
                  Enhanced Dynamic Checklist
                </CardTitle>
                <CardDescription>
                  AI-powered adaptive farming checklist with sequential task completion. 
                  Today's tasks appear at the top and must be completed in order.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <EnhancedDynamicChecklist />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="standard" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ListIcon className="w-5 h-5 text-blue-600" />
                  Standard Dynamic Checklist
                </CardTitle>
                <CardDescription>
                  Basic dynamic checklist with farming phases and tasks.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <DynamicChecklist />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Information Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Sequential Completion</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Tasks must be completed in order. Only the current task can be marked as complete.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Today's Priority</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Current day's tasks are automatically moved to the top of the list.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Adaptive Intelligence</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                AI analyzes weather, soil, and crop conditions to adapt recommendations.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}