"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const testPhrases = {
  hi: "अरे भाई किसान! आपकी फसल कैसी चल रही है? मैं आपकी मदद करने के लिए यहाँ हूँ।",
  ta: "அண்ணா விவசாயி! உங்க பயிர் எப்படி இருக்கு? நான் உங்களுக்கு உதவ இங்க இருக்கேன்।",
  te: "అన్నా రైతు! మీ పంట ఎలా ఉంది? నేను మీకు సహాయం చేయడానికి ఇక్కడ ఉన్నాను।",
  mr: "भाऊ शेतकरी! तुमची पीक कशी चाललीय? मी तुमची मदत करण्यासाठी इथे आहे।",
  gu: "ભાઈ ખેડૂત! તમારો પાક કેવો છે? હું તમારી મદદ કરવા માટે અહીં છું।",
  en: "Hey farmer buddy! How are your crops doing? I'm here to help you with all your farming questions!"
}

export default function TTSTestPage() {
  const [selectedLanguage, setSelectedLanguage] = useState("hi")
  const [isTesting, setIsTesting] = useState(false)

  const testTTS = async () => {
    setIsTesting(true)
    
    try {
      const testText = testPhrases[selectedLanguage as keyof typeof testPhrases]
      
      // Get enhanced TTS processing
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: testText, language: selectedLanguage })
      })
      
      const result = await response.json()
      console.log('TTS Enhancement Result:', result)
      
      // Use enhanced text for speech
      const utterance = new SpeechSynthesisUtterance(result.processedText || testText)
      
      // Apply pronunciation hints
      if (result.pronunciationHints) {
        utterance.rate = result.pronunciationHints.rate || 0.8
        utterance.pitch = result.pronunciationHints.pitch || 1.0
        utterance.volume = result.pronunciationHints.volume || 1.0
      }
      
      // Find best voice for the language
      const voices = window.speechSynthesis.getVoices()
      const langCode = selectedLanguage === 'en' ? 'en-IN' : `${selectedLanguage}-IN`
      
      const bestVoice = voices.find(voice => 
        voice.lang === langCode || voice.lang.startsWith(selectedLanguage)
      )
      
      if (bestVoice) {
        utterance.voice = bestVoice
        console.log(`Using voice: ${bestVoice.name} (${bestVoice.lang})`)
      }
      
      utterance.onend = () => setIsTesting(false)
      utterance.onerror = () => setIsTesting(false)
      
      window.speechSynthesis.speak(utterance)
      
    } catch (error) {
      console.error('TTS Test failed:', error)
      setIsTesting(false)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-8">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold text-center mb-6 text-green-800">
          🗣️ Native Language TTS Test
        </h1>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Language:
            </label>
            <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hi">हिंदी (Hindi)</SelectItem>
                <SelectItem value="ta">தமிழ் (Tamil)</SelectItem>
                <SelectItem value="te">తెలుగు (Telugu)</SelectItem>
                <SelectItem value="mr">मराठी (Marathi)</SelectItem>
                <SelectItem value="gu">ગુજરાતી (Gujarati)</SelectItem>
                <SelectItem value="en">English (Indian)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Test Phrase:</p>
            <p className="text-sm">
              {testPhrases[selectedLanguage as keyof typeof testPhrases]}
            </p>
          </div>
          
          <Button 
            onClick={testTTS} 
            disabled={isTesting}
            className="w-full bg-green-600 hover:bg-green-700"
          >
            {isTesting ? "🔊 Speaking..." : "🎤 Test Native Voice"}
          </Button>
          
          <p className="text-xs text-gray-500 text-center">
            This tests the enhanced native language TTS system with proper pronunciation and pacing.
          </p>
        </div>
      </div>
    </div>
  )
}