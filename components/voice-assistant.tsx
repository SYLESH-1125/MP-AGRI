'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Mic, MicOff, Volume2, VolumeX } from 'lucide-react';
import { voiceSystem, SAMPLE_PHRASES, type STTConfig, type TTSRequest } from '@/lib/voice-system';

type SupportedLanguage = 'ta' | 'en' | 'hi' | 'mr';

const LANGUAGE_OPTIONS = [
  { value: 'ta', label: '🇮🇳 தமிழ் (Tamil)', name: 'Tamil' },
  { value: 'en', label: '🇺🇸 English', name: 'English' },
  { value: 'hi', label: '🇮🇳 हिंदी (Hindi)', name: 'Hindi' },
  { value: 'mr', label: '🇮🇳 मराठी (Marathi)', name: 'Marathi' }
] as const;

export default function VoiceAssistant() {
  const [selectedLanguage, setSelectedLanguage] = useState<SupportedLanguage>('en');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [interimText, setInterimText] = useState('');
  const [status, setStatus] = useState('Ready');
  const [error, setError] = useState<string | null>(null);

  // Initialize voice system
  useEffect(() => {
    // Set up interim result handler
    voiceSystem.onInterimResult = (text: string) => {
      setInterimText(text);
    };

    // Check for voice support
    const checkSupport = () => {
      const hasSTT = 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window;
      const hasTTS = 'speechSynthesis' in window;
      
      if (!hasSTT) {
        setError('Speech recognition not supported in this browser');
      } else if (!hasTTS) {
        setError('Speech synthesis not supported in this browser');
      } else {
        setStatus(`Ready - ${LANGUAGE_OPTIONS.find(l => l.value === selectedLanguage)?.name}`);
      }
    };

    checkSupport();
  }, [selectedLanguage]);

  // Handle language change
  const handleLanguageChange = (language: SupportedLanguage) => {
    setSelectedLanguage(language);
    setStatus(`Ready - ${LANGUAGE_OPTIONS.find(l => l.value === language)?.name}`);
    setError(null);
  };

  // Start voice input (STT)
  const startListening = async () => {
    if (isListening) return;

    try {
      setIsListening(true);
      setInterimText('');
      setError(null);
      setStatus(`🎤 Listening in ${LANGUAGE_OPTIONS.find(l => l.value === selectedLanguage)?.name}...`);

      const config: STTConfig = {
        language: selectedLanguage,
        continuous: false,
        interimResults: true
      };

      const result = await voiceSystem.startListening(config);
      setInputText(result);
      setStatus('Voice input successful');
      
      // Auto-process the recognized text (simulate AI response)
      await processQuery(result);

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Voice recognition failed';
      setError(errorMessage);
      setStatus('Voice input failed');
    } finally {
      setIsListening(false);
      setInterimText('');
    }
  };

  // Stop listening
  const stopListening = () => {
    voiceSystem.stopListening();
    setIsListening(false);
    setInterimText('');
    setStatus('Stopped listening');
  };

  // Process query and generate response using Gemini API
  const processQuery = async (query: string) => {
    try {
      setStatus('🤖 Processing with Gemini AI...');
      setOutputText('Processing your question...');

      // Get user details for context
      const details = getUserDetails();

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: query,
          language: selectedLanguage,
          userType: 'farmer',
          cropType: details.cropType,
          landSize: details.landSize,
          soilType: details.soilType
        })
      });

      const data = await response.json();

      if (data.success) {
        setOutputText(data.answer);
        setStatus(`✅ Response from ${data.model} (${data.processing_time_ms}ms)`);
        
        // Auto-speak the response
        await speakText(data.answer);
      } else {
        // Use fallback response
        setOutputText(data.answer || 'Sorry, I could not process your question.');
        setStatus('⚠️ Using fallback response');
        setError(data.error || 'API temporarily unavailable');
      }

    } catch (error) {
      console.error('Query processing failed:', error);
      
      // Enhanced fallback responses
      const fallbackResponses = {
        'ta': "மன்னிக்கவும், தற்போது நான் உங்கள் கேள்விக்கு பதிலளிக்க முடியவில்லை. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.",
        'hi': "माफ़ करें, अभी मैं आपके प्रश्न का उत्तर नहीं दे सकता। कृपया फिर से कोशिश करें।",
        'mr': "माफ करा, सध्या मी तुमच्या प्रश्नाचे उत्तर देऊ शकत नाही. कृपया पुन्हा प्रयत्न करा।",
        'en': "Sorry, I cannot process your question right now. Please try again."
      };
      
      setOutputText(fallbackResponses[selectedLanguage]);
      setStatus('❌ Query processing failed');
      setError(error instanceof Error ? error.message : 'Unknown error');
    }
  };

  // Helper function to get user details
  const getUserDetails = () => {
    // For now, return empty details. In a real app, this would come from form inputs
    return {
      cropType: '',
      landSize: '',
      soilType: ''
    };
  };

  // Speak text (TTS)
  const speakText = async (text?: string) => {
    const textToSpeak = text || outputText;
    if (!textToSpeak || isSpeaking) return;

    try {
      setIsSpeaking(true);
      setStatus(`🔊 Speaking in ${LANGUAGE_OPTIONS.find(l => l.value === selectedLanguage)?.name}...`);

      await voiceSystem.speak(textToSpeak, selectedLanguage);
      setStatus('Speech completed');

    } catch (error) {
      // Fallback to Google TTS API
      try {
        const request: TTSRequest = {
          text: textToSpeak,
          language: selectedLanguage
        };

        const audioBase64 = await voiceSystem.generateGoogleTTS(request);
        
        if (audioBase64) {
          // Play the generated audio
          const audio = new Audio(`data:audio/mp3;base64,${audioBase64}`);
          await new Promise((resolve, reject) => {
            audio.onended = resolve;
            audio.onerror = reject;
            audio.play();
          });
        }
      } catch (ttsError) {
        const errorMessage = error instanceof Error ? error.message : 'Speech synthesis failed';
        setError(errorMessage);
        setStatus('Speech failed');
      }
    } finally {
      setIsSpeaking(false);
    }
  };

  // Test voice system
  const testVoiceSystem = async () => {
    try {
      setStatus('Testing voice system...');
      const result = await voiceSystem.testVoiceSystem(selectedLanguage);
      
      if (result.success) {
        setStatus(result.message);
        setOutputText(result.sampleGreeting || '');
      } else {
        setError(result.message);
      }
    } catch (error) {
      setError('Voice system test failed');
    }
  };

  // Manual query processing
  const handleManualQuery = async () => {
    if (!inputText.trim()) return;
    await processQuery(inputText);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mic className="w-6 h-6" />
            Multi-Language Voice Assistant
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Language Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Select Language:</label>
            <Select value={selectedLanguage} onValueChange={handleLanguageChange}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {LANGUAGE_OPTIONS.map((lang) => (
                  <SelectItem key={lang.value} value={lang.value}>
                    {lang.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Status Display */}
          <div className={`p-3 rounded-lg text-sm ${
            error ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
          }`}>
            {error || status}
            {interimText && (
              <div className="mt-1 italic">
                Hearing: "{interimText}"
              </div>
            )}
          </div>

          {/* Voice Controls */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Voice Input (STT):</label>
              <div className="flex gap-2">
                <Button
                  onClick={startListening}
                  disabled={isListening || isSpeaking}
                  variant={isListening ? "destructive" : "default"}
                  className="flex-1"
                >
                  {isListening ? (
                    <>
                      <MicOff className="w-4 h-4 mr-2" />
                      Listening...
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4 mr-2" />
                      Start Recording
                    </>
                  )}
                </Button>
                {isListening && (
                  <Button onClick={stopListening} variant="outline">
                    Stop
                  </Button>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Voice Output (TTS):</label>
              <Button
                onClick={() => speakText()}
                disabled={!outputText || isSpeaking || isListening}
                variant="outline"
                className="w-full"
              >
                {isSpeaking ? (
                  <>
                    <VolumeX className="w-4 h-4 mr-2" />
                    Speaking...
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4 mr-2" />
                    Speak Response
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Text Input/Output */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Input Text:</label>
              <Textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={`Type or speak your question in ${LANGUAGE_OPTIONS.find(l => l.value === selectedLanguage)?.name}...`}
                className="min-h-[120px]"
              />
              <Button onClick={handleManualQuery} className="w-full" variant="outline">
                Process Query
              </Button>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Response:</label>
              <Textarea
                value={outputText}
                onChange={(e) => setOutputText(e.target.value)}
                placeholder="AI response will appear here..."
                className="min-h-[120px]"
              />
            </div>
          </div>

          {/* Sample Phrases */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Sample Phrases for {LANGUAGE_OPTIONS.find(l => l.value === selectedLanguage)?.name}:</label>
            <div className="p-3 bg-gray-50 rounded-lg space-y-1 text-sm">
              <div><strong>Greeting:</strong> {SAMPLE_PHRASES[selectedLanguage].greeting}</div>
              <div><strong>Question:</strong> {SAMPLE_PHRASES[selectedLanguage].question}</div>
              <div><strong>Response:</strong> {SAMPLE_PHRASES[selectedLanguage].response}</div>
            </div>
          </div>

          {/* Test Button */}
          <Button onClick={testVoiceSystem} variant="secondary" className="w-full">
            🧪 Test Voice System for {LANGUAGE_OPTIONS.find(l => l.value === selectedLanguage)?.name}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}