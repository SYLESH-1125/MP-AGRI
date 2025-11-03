"use client"

import { MapPin, Calendar, Thermometer } from "lucide-react"
import Image from "next/image"

export function HeroSection() {
  return (
    <div className="relative overflow-hidden bg-white border-b border-gray-200">
      <div className="absolute inset-0 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600 opacity-95"></div>
      <div className="absolute inset-0">
        <Image
          src="/lush-green-agricultural-farm-field-with-crops-at-s.jpg"
          alt="Farm field"
          fill
          className="object-cover mix-blend-overlay opacity-30"
          priority
        />
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-4 md:px-6 py-6 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-4 md:gap-6 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-3 md:px-4 py-1.5 mb-3">
              <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-xs md:text-sm font-semibold text-white">Live Farm Monitoring</span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 md:mb-3 text-balance">
              AgriAssist
            </h1>
            <p className="text-base md:text-lg text-white/90 mb-4 md:mb-6 max-w-2xl">
              Smart farming tools and AI-powered insights to maximize your crop yield and farm efficiency.
            </p>

            <div className="flex flex-wrap gap-2 md:gap-3">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg px-2.5 md:px-3 py-1.5 md:py-2 border border-white/20">
                <MapPin className="h-3.5 w-3.5 md:h-4 md:w-4 text-white" />
                <span className="text-xs md:text-sm font-medium text-white">Assam, India</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg px-2.5 md:px-3 py-1.5 md:py-2 border border-white/20">
                <Calendar className="h-3.5 w-3.5 md:h-4 md:w-4 text-white" />
                <span className="text-xs md:text-sm font-medium text-white">August 29, 2025</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 md:p-5 shadow-2xl">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-lg bg-gradient-to-br from-orange-400 to-amber-500">
                <Thermometer className="h-5 w-5 md:h-6 md:w-6 text-white" />
              </div>
              <div>
                <p className="text-xs font-medium text-gray-600">Current Weather</p>
                <p className="text-xl md:text-2xl font-bold text-gray-900">28°C</p>
              </div>
            </div>
            <div className="pt-3 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-gray-600">Condition</span>
                <span className="text-sm font-bold text-amber-600">Sunny</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
