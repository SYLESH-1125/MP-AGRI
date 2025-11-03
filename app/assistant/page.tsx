"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mic, MicOff, Send, Pause, Play, Volume2, VolumeX, Loader2 } from "lucide-react"
import { chatWithAI } from "./actions"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

const languages = [
  { code: "en", name: "English", voice: "en-IN" }, // Changed to Indian English for better recognition
  { code: "ta", name: "தமிழ் (Tamil)", voice: "ta-IN" },
  { code: "hi", name: "हिंदी (Hindi)", voice: "hi-IN" },
  { code: "te", name: "తెలుగు (Telugu)", voice: "te-IN" },
  { code: "gu", name: "ગુજરાતી (Gujarati)", voice: "gu-IN" },
  { code: "mr", name: "मराठी (Marathi)", voice: "mr-IN" },
]

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm your AgriAssist AI. How can I help you with your farming today?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState("en")
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [autoSpeechMode, setAutoSpeechMode] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isClient, setIsClient] = useState(false)

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const recognitionRef = useRef<any>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  // Safe time formatter to prevent hydration errors
  const formatTime = (date: Date) => {
    if (!isClient) {
      // Return consistent format during SSR
      return '00:00'
    }
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false })
  }

  // Enhanced TTS helper function with gTTS support
  const enhanceTextForTTS = async (text: string) => {
    try {
      console.log(`🎤 Requesting TTS for: "${text.substring(0, 50)}..." in ${selectedLanguage}`)
      
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, language: selectedLanguage })
      })
      
      if (response.ok) {
        const result = await response.json()
        console.log(`📡 TTS Response:`, {
          service: result.service,
          hasAudio: !!result.audio_base64,
          useGtts: result.use_gtts,
          useBrowserTts: result.use_browser_tts
        })
        
        return {
          processedText: result.processedText || result.enhanced_text || text,
          hints: result.pronunciationHints || result.voice_config || {},
          audioBase64: result.audio_base64,
          useGtts: result.use_gtts,
          service: result.service
        }
      }
    } catch (error) {
      console.error('❌ TTS enhancement failed:', error)
    }
    
    return { processedText: text, hints: {}, audioBase64: null, useGtts: false }
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition()
        recognitionRef.current.continuous = false
        recognitionRef.current.interimResults = false

        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript
          setInput(transcript)
          setIsListening(false)

          if (autoSpeechMode) {
            handleSendMessage(transcript)
          }
        }

        recognitionRef.current.onerror = () => {
          setIsListening(false)
        }

        recognitionRef.current.onend = () => {
          setIsListening(false)
          if (autoSpeechMode && !isPaused) {
            setTimeout(() => startListening(), 1000)
          }
        }
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
      window.speechSynthesis.cancel()
    }
  }, [autoSpeechMode, isPaused])

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      const lang = languages.find((l) => l.code === selectedLanguage)
      recognitionRef.current.lang = lang?.voice || "en-US"
      recognitionRef.current.start()
      setIsListening(true)
    }
  }

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop()
      setIsListening(false)
    }
  }

  // Enhanced gTTS function using Next.js API route (whisper_main.py style)
  const speakWithPyttsx3 = async (text: string, language: string): Promise<boolean> => {
    console.log(`🔊 Using enhanced gTTS via API route for ${language}`)
    
    try {
      // Use the existing /api/tts endpoint which handles gTTS
      const ttsResponse = await fetch('/api/tts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: text,
          language: language
        })
      })
      
      if (!ttsResponse.ok) {
        throw new Error(`API responded with ${ttsResponse.status}`)
      }
      
      const ttsData = await ttsResponse.json()
      
      if (ttsData.success && ttsData.audioBase64) {
        console.log(`✅ Using ${ttsData.service || 'gTTS'} for crystal-clear ${language} voice`)
        
        // Create audio element and play (exact whisper_main.py style)
        const audio = new Audio()
        audio.src = `data:audio/mp3;base64,${ttsData.audioBase64}`
        
        return new Promise((resolve) => {
          audio.onended = () => {
            console.log('✅ Crystal-clear gTTS completed successfully')
            setIsSpeaking(false)
            setIsPaused(false)
            if (autoSpeechMode && !isPaused) {
              setTimeout(() => startListening(), 500)
            }
            resolve(true)
          }
          
          audio.onerror = (error) => {
            console.error('❌ Audio playback error:', error)
            setIsSpeaking(false)
            setIsPaused(false)
            resolve(false)
          }
          
          audio.play().catch(error => {
            console.error('❌ Audio play error:', error)
            setIsSpeaking(false)
            setIsPaused(false)
            resolve(false)
          })
        })
      } else {
        console.log('🔄 gTTS not available, using browser TTS fallback')
        return false // Indicate fallback needed
      }
      
    } catch (error) {
      console.error('❌ gTTS API request failed:', error)
      return false // Indicate fallback needed
    }
  }

  const speak = async (text: string) => {
    if (isMuted) return

    try {
      setIsSpeaking(true)

      // Cancel any ongoing speech
      window.speechSynthesis.cancel()
      
      // Wait a bit for cancel to complete
      await new Promise(resolve => setTimeout(resolve, 100))

      // Try enhanced gTTS first (exact whisper_main.py implementation)
      console.log(`🔊 Starting enhanced gTTS: "${text.substring(0, 50)}..."`)
      const gttsResult = await speakWithPyttsx3(text, selectedLanguage)
      
      // If enhanced gTTS succeeded, we're done
      if (gttsResult === true) {
        return
      }

      // Fallback to enhanced browser TTS if gTTS failed
      console.log(`🔄 Enhanced gTTS failed, falling back to browser TTS`)
      
      // Enhance text and check for gTTS audio
      const { processedText, hints, audioBase64, useGtts, service } = await enhanceTextForTTS(text)
      
      console.log(`🔊 TTS Method: ${useGtts ? 'gTTS Audio' : 'Browser Speech'} via ${service}`)

      // If we have gTTS audio, use it instead of browser TTS
      if (useGtts && audioBase64) {
        console.log(`🎵 Playing gTTS audio for ${selectedLanguage}`)
        
        // Create audio from base64 data  
        const audioBlob = new Blob([
          new Uint8Array(
            atob(audioBase64)
              .split('')
              .map(char => char.charCodeAt(0))
          )
        ], { type: 'audio/mp3' })
        
        const audioUrl = URL.createObjectURL(audioBlob)
        const audio = new Audio(audioUrl)
        
        audio.onloadeddata = () => {
          console.log(`✅ gTTS audio loaded successfully`)
        }
        
        audio.onended = () => {
          console.log(`🏁 gTTS audio playback completed`)
          URL.revokeObjectURL(audioUrl) // Clean up
          setIsSpeaking(false)
          setIsPaused(false)
          if (autoSpeechMode && !isPaused) {
            setTimeout(() => startListening(), 500)
          }
        }
        
        audio.onerror = (error) => {
          console.error(`❌ gTTS audio playback failed:`, error)
          URL.revokeObjectURL(audioUrl)
          setIsSpeaking(false)
          setIsPaused(false)
          // Could fallback to browser TTS here
        }
        
        audio.play().catch(err => {
          console.error(`❌ gTTS audio play failed:`, err)
          setIsSpeaking(false)
          setIsPaused(false)
        })
        
        return // Exit early, we're using gTTS audio
      }

      // Fallback to enhanced browser TTS
      console.log(`🔊 Using enhanced browser TTS for ${selectedLanguage}`)
      const utterance = new SpeechSynthesisUtterance(processedText)
      const lang = languages.find((l) => l.code === selectedLanguage)
      const targetLang = lang?.voice || "en-IN"

      // Get voices and ensure they're loaded
      let voices = window.speechSynthesis.getVoices()
      
      // If voices aren't loaded yet, wait for them
      if (voices.length === 0) {
        await new Promise<void>((resolve) => {
          const loadVoices = () => {
            voices = window.speechSynthesis.getVoices()
            if (voices.length > 0) {
              window.speechSynthesis.removeEventListener('voiceschanged', loadVoices)
              resolve()
            }
          }
          window.speechSynthesis.addEventListener('voiceschanged', loadVoices)
          // Fallback timeout
          setTimeout(resolve, 1000)
        })
      }

      // Find the best native voice for the selected language
      const findBestVoice = (targetLang: string) => {
        const langCode = targetLang.split('-')[0] // Extract language code (hi, ta, te, etc.)
        
        // Priority 1: Exact language match with native/local service
        let voice = voices.find(v => 
          v.lang === targetLang && v.localService
        )
        
        if (voice) return voice
        
        // Priority 2: Exact language match with quality indicators
        voice = voices.find(v => 
          v.lang === targetLang && 
          (v.name.includes('Google') || v.name.includes('Enhanced') || v.name.includes('Premium'))
        )
        
        if (voice) return voice
        
        // Priority 3: Language family match (hi-IN, hi, etc.)
        voice = voices.find(v => 
          v.lang.startsWith(langCode) && v.localService
        )
        
        if (voice) return voice
        
        // Priority 4: Any voice in the language family
        voice = voices.find(v => v.lang.startsWith(langCode))
        
        if (voice) return voice
        
        // Priority 5: English fallback
        voice = voices.find(v => v.lang.startsWith('en') && v.localService)
        
        return voice || voices[0] || null
      }

      const selectedVoice = findBestVoice(targetLang)
      
      if (selectedVoice) {
        utterance.voice = selectedVoice
        utterance.lang = selectedVoice.lang
        console.log(`[TTS] Using voice: ${selectedVoice.name} (${selectedVoice.lang})`)
      } else {
        utterance.lang = targetLang
        console.log(`[TTS] No specific voice found, using language: ${targetLang}`)
      }

      // Configure speech parameters using hints from enhanced TTS
      utterance.rate = hints.rate || (selectedLanguage === 'en' ? 0.9 : 0.75)
      utterance.pitch = hints.pitch || 1.0
      utterance.volume = hints.volume || 1.0

      // Enhanced error handling
      utterance.onend = () => {
        console.log("[TTS] Speech ended successfully")
        setIsSpeaking(false)
        setIsPaused(false)
        if (autoSpeechMode && !isPaused) {
          setTimeout(() => startListening(), 500)
        }
      }

      utterance.onerror = (event) => {
        console.error("[TTS] Speech synthesis error:", {
          error: event.error,
          voice: selectedVoice?.name || 'none',
          lang: targetLang,
          text: text.substring(0, 50) + '...'
        })
        
        setIsSpeaking(false)
        setIsPaused(false)
        
        // Try fallback to English if it was a non-English language
        if (selectedLanguage !== 'en' && event.error === 'synthesis-failed') {
          console.log("[TTS] Trying English fallback...")
          setTimeout(() => {
            const englishUtterance = new SpeechSynthesisUtterance("Sorry, having trouble with native language speech. Switching to English.")
            englishUtterance.lang = "en-US"
            englishUtterance.rate = 0.9
            window.speechSynthesis.speak(englishUtterance)
          }, 500)
        }
      }

      utterance.onstart = () => {
        console.log("[TTS] Speech started")
      }

      // Speak with retry mechanism
      const speakWithRetry = () => {
        try {
          window.speechSynthesis.speak(utterance)
        } catch (err) {
          console.error("[TTS] Speak failed, retrying:", err)
          setTimeout(() => {
            try {
              window.speechSynthesis.speak(utterance)
            } catch (retryErr) {
              console.error("[TTS] Retry failed:", retryErr)
              setIsSpeaking(false)
              setIsPaused(false)
            }
          }, 200)
        }
      }

      speakWithRetry()

    } catch (error) {
      console.error("[TTS] Error in speak function:", error)
      setIsSpeaking(false)
      setIsPaused(false)
    }
  }

  const pauseSpeech = () => {
    if (isSpeaking) {
      window.speechSynthesis.pause()
      setIsPaused(true)
    }
  }

  const resumeSpeech = () => {
    if (isPaused) {
      window.speechSynthesis.resume()
      setIsPaused(false)
    }
  }

  const stopSpeech = () => {
    window.speechSynthesis.cancel()
    setIsSpeaking(false)
    setIsPaused(false)
  }

  const handleSendMessage = async (messageText?: string) => {
    const text = messageText || input.trim()
    if (!text || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      const response = await chatWithAI(text, selectedLanguage)

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])

      if (!isMuted) {
        speak(response)
      }
    } catch (error) {
      console.error("[v0] Error sending message:", error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Sorry, I encountered an error. Please try again.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const toggleAutoSpeechMode = () => {
    const newMode = !autoSpeechMode
    setAutoSpeechMode(newMode)

    if (newMode) {
      startListening()
    } else {
      stopListening()
      stopSpeech()
    }
  }

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-white/80 backdrop-blur-sm border-b border-emerald-200">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500">
            <span className="text-2xl">🤖</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-emerald-900">AgriAssist AI</h1>
            <p className="text-sm text-emerald-600">Your Farming Assistant</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
            <SelectTrigger className="w-[180px]" suppressHydrationWarning={true}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {languages.map((lang) => (
                <SelectItem key={lang.code} value={lang.code}>
                  {lang.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            variant={isMuted ? "outline" : "ghost"}
            size="icon"
            onClick={() => setIsMuted(!isMuted)}
            title={isMuted ? "Unmute" : "Mute"}
            suppressHydrationWarning={true}
          >
            {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}>
            <div
              className={cn(
                "max-w-[80%] rounded-2xl px-4 py-3 shadow-sm",
                message.role === "user"
                  ? "bg-gradient-to-br from-emerald-500 to-teal-600 text-white"
                  : "bg-white text-gray-800 border border-emerald-200",
              )}
            >
              <p className="text-sm leading-relaxed">{message.content}</p>
              <p className={cn("text-xs mt-1", message.role === "user" ? "text-emerald-100" : "text-gray-500")}>
                {formatTime(message.timestamp)}
              </p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white rounded-2xl px-4 py-3 shadow-sm border border-emerald-200">
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-emerald-600" />
                <p className="text-sm text-gray-600">AgriAssist is thinking...</p>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Voice Controls */}
      {(isListening || isSpeaking || autoSpeechMode) && (
        <div className="px-4 py-2 bg-emerald-100/50 border-t border-emerald-200">
          <div className="flex items-center justify-center gap-4">
            {isListening && (
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1 bg-emerald-500 rounded-full animate-pulse"
                      style={{
                        height: `${Math.random() * 20 + 10}px`,
                        animationDelay: `${i * 0.1}s`,
                      }}
                    />
                  ))}
                </div>
                <span className="text-sm font-medium text-emerald-700">Listening...</span>
              </div>
            )}

            {isSpeaking && (
              <div className="flex items-center gap-2">
                <Volume2 className="h-5 w-5 text-emerald-600 animate-pulse" />
                <span className="text-sm font-medium text-emerald-700">Speaking...</span>
                <Button variant="outline" size="sm" onClick={isPaused ? resumeSpeech : pauseSpeech}>
                  {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                </Button>
                <Button variant="outline" size="sm" onClick={stopSpeech}>
                  Stop
                </Button>
              </div>
            )}

            {autoSpeechMode && (
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-red-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-emerald-700">Auto Speech Mode Active</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="p-4 bg-white/80 backdrop-blur-sm border-t border-emerald-200">
        <div className="flex items-center gap-2">
          <Button
            variant={autoSpeechMode ? "default" : "outline"}
            size="icon"
            onClick={toggleAutoSpeechMode}
            className={cn("h-12 w-12 rounded-full", autoSpeechMode && "bg-red-500 hover:bg-red-600 animate-pulse")}
            title="Auto Speech Mode"
            suppressHydrationWarning={true}
          >
            {autoSpeechMode ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={isListening ? stopListening : startListening}
            disabled={autoSpeechMode}
            className="h-12 w-12 rounded-full bg-transparent"
            title="Push to Talk"
            suppressHydrationWarning={true}
          >
            {isListening ? <MicOff className="h-5 w-5 text-red-500" /> : <Mic className="h-5 w-5" />}
          </Button>

          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
            placeholder="Type your question or use voice..."
            className="flex-1 h-12 text-base"
            disabled={isLoading || autoSpeechMode}
            suppressHydrationWarning={true}
          />

          <Button
            onClick={() => handleSendMessage()}
            disabled={!input.trim() || isLoading || autoSpeechMode}
            suppressHydrationWarning={true}
            className="h-12 w-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700"
            size="icon"
          >
            <Send className="h-5 w-5" />
          </Button>
        </div>

        <div className="mt-2 flex items-center justify-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <span className="text-emerald-600">🌾</span> Crop advice
          </span>
          <span className="flex items-center gap-1">
            <span className="text-emerald-600">💧</span> Irrigation tips
          </span>
          <span className="flex items-center gap-1">
            <span className="text-emerald-600">🌦</span> Weather insights
          </span>
          <span className="flex items-center gap-1">
            <span className="text-emerald-600">🐛</span> Pest control
          </span>
        </div>
      </div>
    </div>
  )
}
