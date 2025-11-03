"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Send,
  ImageIcon,
  Video,
  Paperclip,
  Mic,
  Smile,
  X,
  Users,
  Sprout,
  Bug,
  Droplets,
  TrendingUp,
  MessageSquare,
} from "lucide-react"
import { cn } from "@/lib/utils"

// Mock data for community groups
const communityGroups = [
  { id: "general", name: "General Discussion", icon: MessageSquare, color: "text-blue-500" },
  { id: "crop-help", name: "Crop Help", icon: Sprout, color: "text-green-500" },
  { id: "disease", name: "Disease Diagnosis", icon: Bug, color: "text-red-500" },
  { id: "irrigation", name: "Irrigation Tips", icon: Droplets, color: "text-cyan-500" },
  { id: "market", name: "Market Prices", icon: TrendingUp, color: "text-orange-500" },
]

// Mock messages data
const mockMessages = {
  general: [
    {
      id: 1,
      farmer: "Ranjit Das",
      avatar: "R",
      message: "Good morning everyone! How are your crops doing this season?",
      timestamp: "9:30 AM",
      type: "text",
    },
    {
      id: 2,
      farmer: "Priya Sharma",
      avatar: "P",
      message: "My rice crop is doing well. Got good rain last week.",
      timestamp: "9:45 AM",
      type: "text",
    },
    {
      id: 3,
      farmer: "Kumar Singh",
      avatar: "K",
      message: "I'm facing some issues with pests. Anyone has suggestions?",
      timestamp: "10:15 AM",
      type: "text",
    },
    {
      id: 4,
      farmer: "Lakshmi Reddy",
      avatar: "L",
      message: "Try neem oil spray. It works well for most pests.",
      timestamp: "10:30 AM",
      type: "text",
    },
  ],
  "crop-help": [
    {
      id: 1,
      farmer: "Arjun Patel",
      avatar: "A",
      message: "What's the best time to plant wheat in North India?",
      timestamp: "8:00 AM",
      type: "text",
    },
    {
      id: 2,
      farmer: "Meena Devi",
      avatar: "M",
      message: "November is ideal. Make sure soil temperature is around 20-25°C.",
      timestamp: "8:15 AM",
      type: "text",
    },
  ],
  disease: [
    {
      id: 1,
      farmer: "Suresh Kumar",
      avatar: "S",
      message: "My tomato plants have yellow leaves. What could be the problem?",
      timestamp: "7:30 AM",
      type: "text",
    },
    {
      id: 2,
      farmer: "Dr. Ramesh",
      avatar: "D",
      message: "Could be nitrogen deficiency or early blight. Check for brown spots on leaves.",
      timestamp: "7:45 AM",
      type: "text",
    },
  ],
  irrigation: [
    {
      id: 1,
      farmer: "Vijay Reddy",
      avatar: "V",
      message: "How much water does rice need during flowering stage?",
      timestamp: "6:00 AM",
      type: "text",
    },
    {
      id: 2,
      farmer: "Irrigation Expert",
      avatar: "I",
      message: "Rice needs 5-7 cm standing water during flowering. Very critical stage!",
      timestamp: "6:20 AM",
      type: "text",
    },
  ],
  market: [
    {
      id: 1,
      farmer: "Rajesh Gupta",
      avatar: "R",
      message: "Wheat prices are up to ₹2,200 per quintal in our mandi today!",
      timestamp: "5:30 AM",
      type: "text",
    },
    {
      id: 2,
      farmer: "Anita Singh",
      avatar: "A",
      message: "That's good news! Cotton prices are also stable at ₹6,500.",
      timestamp: "5:45 AM",
      type: "text",
    },
  ],
}

export default function FarmerCommunityPage() {
  const [activeGroup, setActiveGroup] = useState("general")
  const [messages, setMessages] = useState(mockMessages)
  const [newMessage, setNewMessage] = useState("")
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, activeGroup])

  const handleSendMessage = () => {
    if (!newMessage.trim() && !selectedFile) return

    const newMsg = {
      id: messages[activeGroup as keyof typeof messages].length + 1,
      farmer: "You",
      avatar: "Y",
      message: newMessage,
      timestamp: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
      type: selectedFile ? (selectedFile.type.startsWith("image/") ? "image" : "video") : "text",
      media: previewUrl || undefined,
    }

    setMessages({
      ...messages,
      [activeGroup]: [...messages[activeGroup as keyof typeof messages], newMsg as any],
    })

    setNewMessage("")
    setSelectedFile(null)
    setPreviewUrl(null)
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      const url = URL.createObjectURL(file)
      setPreviewUrl(url)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const clearPreview = () => {
    setSelectedFile(null)
    setPreviewUrl(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-gradient-to-br from-green-50 via-white to-teal-50">
      {/* Community Sidebar */}
      <div className="hidden md:flex w-72 border-r border-border bg-white/80 backdrop-blur-sm flex-col">
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500">
              <Users className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">Community</h2>
              <p className="text-sm text-muted-foreground">Connect with farmers</p>
            </div>
          </div>
        </div>

        <ScrollArea className="flex-1 p-4">
          <div className="space-y-2">
            {communityGroups.map((group) => (
              <button
                key={group.id}
                onClick={() => setActiveGroup(group.id)}
                className={cn(
                  "w-full flex items-center gap-3 rounded-xl px-4 py-3 text-left transition-all",
                  activeGroup === group.id
                    ? "bg-primary/10 text-primary shadow-sm"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                )}
              >
                <group.icon className={cn("h-5 w-5", activeGroup === group.id ? group.color : "")} />
                <span className="font-medium">{group.name}</span>
              </button>
            ))}
          </div>
        </ScrollArea>

        <div className="p-4 border-t border-border">
          <Card className="p-3 bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200">
            <p className="text-sm font-medium text-emerald-900">Active Farmers</p>
            <p className="text-2xl font-bold text-emerald-600">1,247</p>
            <p className="text-xs text-emerald-700 mt-1">Online now</p>
          </Card>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="bg-white/80 backdrop-blur-sm border-b border-border p-4">
          <div className="flex items-center gap-3">
            {communityGroups.find((g) => g.id === activeGroup) && (
              <>
                {(() => {
                  const group = communityGroups.find((g) => g.id === activeGroup)!
                  return (
                    <>
                      <div
                        className={cn(
                          "flex h-10 w-10 items-center justify-center rounded-full",
                          "bg-gradient-to-br from-emerald-400 to-teal-500",
                        )}
                      >
                        <group.icon className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{group.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {messages[activeGroup as keyof typeof messages].length} messages
                        </p>
                      </div>
                    </>
                  )
                })()}
              </>
            )}
          </div>
        </div>

        {/* Messages Area */}
        <ScrollArea className="flex-1 p-4" ref={scrollRef}>
          <div className="space-y-4 max-w-4xl mx-auto">
            {messages[activeGroup as keyof typeof messages].map((msg) => (
              <div key={msg.id} className={cn("flex gap-3", msg.farmer === "You" ? "flex-row-reverse" : "")}>
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full flex-shrink-0",
                    msg.farmer === "You"
                      ? "bg-gradient-to-br from-blue-400 to-indigo-500"
                      : "bg-gradient-to-br from-emerald-400 to-teal-500",
                  )}
                >
                  <span className="text-sm font-semibold text-white">{msg.avatar}</span>
                </div>

                <div className={cn("flex flex-col", msg.farmer === "You" ? "items-end" : "items-start")}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-foreground">{msg.farmer}</span>
                    <span className="text-xs text-muted-foreground">{msg.timestamp}</span>
                  </div>

                  <div
                    className={cn(
                      "rounded-2xl px-4 py-2 max-w-md shadow-sm",
                      msg.farmer === "You"
                        ? "bg-gradient-to-br from-blue-500 to-indigo-500 text-white"
                        : "bg-white text-foreground border border-border",
                    )}
                  >
                    {msg.type === "image" && msg.media && (
                      <img src={msg.media || "/placeholder.svg"} alt="Shared" className="rounded-lg mb-2 max-w-full" />
                    )}
                    {msg.type === "video" && msg.media && (
                      <video src={msg.media} controls className="rounded-lg mb-2 max-w-full" />
                    )}
                    <p className="text-sm leading-relaxed">{msg.message}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Media Preview */}
        {previewUrl && (
          <div className="border-t border-border bg-white/80 backdrop-blur-sm p-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 bg-accent rounded-lg p-3">
                <div className="relative">
                  {selectedFile?.type.startsWith("image/") ? (
                    <img
                      src={previewUrl || "/placeholder.svg"}
                      alt="Preview"
                      className="h-20 w-20 rounded-lg object-cover"
                    />
                  ) : (
                    <video src={previewUrl} className="h-20 w-20 rounded-lg object-cover" />
                  )}
                  <button
                    onClick={clearPreview}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{selectedFile?.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {selectedFile && (selectedFile.size / 1024).toFixed(2)} KB
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Message Input */}
        <div className="border-t border-border bg-white/80 backdrop-blur-sm p-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-end gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*"
                onChange={handleFileSelect}
                className="hidden"
              />

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => fileInputRef.current?.click()}
                  className="h-10 w-10 rounded-full"
                  title="Upload Image"
                >
                  <ImageIcon className="h-5 w-5" />
                </Button>

                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => fileInputRef.current?.click()}
                  className="h-10 w-10 rounded-full"
                  title="Upload Video"
                >
                  <Video className="h-5 w-5" />
                </Button>

                <Button
                  variant="outline"
                  size="icon"
                  className="h-10 w-10 rounded-full bg-transparent"
                  title="Attach File"
                >
                  <Paperclip className="h-5 w-5" />
                </Button>

                <Button
                  variant="outline"
                  size="icon"
                  className="h-10 w-10 rounded-full bg-transparent"
                  title="Voice Message"
                >
                  <Mic className="h-5 w-5" />
                </Button>

                <Button variant="outline" size="icon" className="h-10 w-10 rounded-full bg-transparent" title="Emoji">
                  <Smile className="h-5 w-5" />
                </Button>
              </div>

              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 rounded-full px-6 py-6 text-base"
              />

              <Button
                onClick={handleSendMessage}
                size="icon"
                className="h-12 w-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700"
                title="Send Message"
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>

            <p className="text-xs text-muted-foreground text-center mt-2">
              Press Enter to send • Shift + Enter for new line
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
