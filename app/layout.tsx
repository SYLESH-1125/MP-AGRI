import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { AppLayout } from "@/components/app-layout"
import { LanguageProvider } from "@/lib/language-context"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "AgriAssist - Smart Farming Platform",
  description: "AI-powered farming assistance platform for modern agriculture",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} font-sans antialiased`}>
        <LanguageProvider>
          <AppLayout>{children}</AppLayout>
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
