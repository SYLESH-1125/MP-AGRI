'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Mic, MicOff, Volume2, VolumeX, Send, Settings, Brain } from 'lucide-react';
import { voiceSystem, SAMPLE_PHRASES, type STTConfig, type TTSRequest } from '@/lib/voice-system';

type SupportedLanguage = 'ta' | 'en' | 'hi' | 'mr';

const LANGUAGE_OPTIONS = [
  { value: 'ta', label: '🇮🇳 தமிழ் (Tamil)', name: 'Tamil' },
  { value: 'en', label: '🇺🇸 English', name: 'English' },
  { value: 'hi', label: '🇮🇳 हिंदी (Hindi)', name: 'Hindi' },
  { value: 'mr', label: '🇮🇳 मराठी (Marathi)', name: 'Marathi' }
] as const;

const CROP_OPTIONS = [
  { value: '', label: 'Select Crop' },
  { value: 'rice', label: '🌾 Rice/Paddy' },
  { value: 'wheat', label: '🌾 Wheat' },
  { value: 'corn', label: '🌽 Corn/Maize' },
  { value: 'tomatoes', label: '🍅 Tomatoes' },
  { value: 'potatoes', label: '🥔 Potatoes' },
  { value: 'onions', label: '🧅 Onions' },
  { value: 'cotton', label: '🌿 Cotton' },
  { value: 'sugarcane', label: '🎋 Sugarcane' },
  { value: 'other', label: '🌱 Other' }
];

const SOIL_OPTIONS = [
  { value: '', label: 'Select Soil Type' },
  { value: 'clay', label: '🟤 Clay Soil' },
  { value: 'sandy', label: '🟨 Sandy Soil' },
  { value: 'loamy', label: '🟫 Loamy Soil' },
  { value: 'other', label: '❓ Other' }
];

const LAND_SIZE_OPTIONS = [
  { value: '', label: 'Select Land Size' },
  { value: 'small', label: '🏠 Small (< 2 acres)' },
  { value: 'medium', label: '🏡 Medium (2-10 acres)' },
  { value: 'large', label: '🏭 Large (> 10 acres)' }
];

export default function GeminiVoiceAssistant() {
  // Language and Voice States
  const [selectedLanguage, setSelectedLanguage] = useState<SupportedLanguage>('en');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [interimText, setInterimText] = useState('');
  const [status, setStatus] = useState('Ready');
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // User Context States
  const [cropType, setCropType] = useState('');
  const [soilType, setSoilType] = useState('');
  const [landSize, setLandSize] = useState('');
  const [userType, setUserType] = useState('farmer');

  // Chat History
  const [chatHistory, setChatHistory] = useState<Array<{
    type: 'user' | 'assistant';
    message: string;
    timestamp: Date;
    language: string;
  }>>([]);

  // Initialize voice system
  useEffect(() => {
    voiceSystem.onInterimResult = (text: string) => {
      setInterimText(text);
    };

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
      
      // Add to chat history
      setChatHistory(prev => [...prev, {
        type: 'user',
        message: result,
        timestamp: new Date(),
        language: selectedLanguage
      }]);
      
      // Auto-process the recognized text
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

  // Process query using Gemini API
  const processQuery = async (query: string) => {
    if (!query.trim()) return;

    try {
      setIsProcessing(true);
      setStatus('🤖 Processing with Gemini AI...');
      setOutputText('Thinking...');

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: query,
          language: selectedLanguage,
          userType: userType,
          cropType: cropType,
          landSize: landSize,
          soilType: soilType
        })
      });

      const data = await response.json();

      if (data.success) {
        setOutputText(data.answer);
        setStatus(`✅ Response from ${data.model} (${data.processing_time_ms}ms)`);
        
        // Add to chat history
        setChatHistory(prev => [...prev, {
          type: 'assistant',
          message: data.answer,
          timestamp: new Date(),
          language: selectedLanguage
        }]);
        
        // Auto-speak the response
        await speakText(data.answer);
      } else {
        setOutputText(data.answer || 'Sorry, I could not process your question.');
        setStatus('⚠️ Using fallback response');
        setError(data.error || 'API temporarily unavailable');
      }

    } catch (error) {
      console.error('Query processing failed:', error);
      
      const fallbackResponses = {
        'ta': "மன்னிக்கவும், தற்போது நான் உங்கள் கேள்விக்கு பதிலளிக்க முடியவில்லை। தயவுசெய்து மீண்டும் முயற்சிக்கவும்.",
        'hi': "माफ़ करें, अभी मैं आपके प्रश्न का उत्तर नहीं दे सकता। कृपया फिर से कोशिश करें।",
        'mr': "माफ करा, सध्या मी तुमच्या प्रश्नाचे उत्तर देऊ शकत नाही. कृपया पुन्हा प्रयत्न करा।",
        'en': "Sorry, I cannot process your question right now. Please try again."
      };
      
      setOutputText(fallbackResponses[selectedLanguage]);
      setStatus('❌ Query processing failed');
      setError(error instanceof Error ? error.message : 'Unknown error');
    } finally {
      setIsProcessing(false);
    }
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
      try {
        const request: TTSRequest = {
          text: textToSpeak,
          language: selectedLanguage
        };

        const audioBase64 = await voiceSystem.generateGoogleTTS(request);
        
        if (audioBase64) {
          const audio = new Audio(`data:audio/mp3;base64,${audioBase64}`);
          await new Promise<void>((resolve, reject) => {
            audio.onended = () => resolve();
            audio.onerror = () => reject(new Error('Audio playback failed'));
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

  // Manual query processing
  const handleManualQuery = async () => {
    if (!inputText.trim()) return;
    
    setChatHistory(prev => [...prev, {
      type: 'user',
      message: inputText,
      timestamp: new Date(),
      language: selectedLanguage
    }]);
    
    await processQuery(inputText);
  };

  // Clear chat history
  const clearHistory = () => {
    setChatHistory([]);
    setOutputText('');
    setInputText('');
    setError(null);
    setStatus(`Ready - ${LANGUAGE_OPTIONS.find(l => l.value === selectedLanguage)?.name}`);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-6 h-6 text-blue-600" />
            Gemini-Powered Agriculture Assistant
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="chat" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="chat">💬 Chat</TabsTrigger>
              <TabsTrigger value="voice">🎤 Voice</TabsTrigger>
              <TabsTrigger value="settings">⚙️ Settings</TabsTrigger>
            </TabsList>

            {/* Settings Tab */}
            <TabsContent value="settings" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Language & Profile</h3>
                  
                  <div className="space-y-2">
                    <Label>Language</Label>
                    <Select value={selectedLanguage} onValueChange={handleLanguageChange}>
                      <SelectTrigger>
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

                  <div className="space-y-2">
                    <Label>User Type</Label>
                    <Select value={userType} onValueChange={setUserType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="farmer">👨‍🌾 Farmer</SelectItem>
                        <SelectItem value="expert">🔬 Agriculture Expert</SelectItem>
                        <SelectItem value="student">🎓 Student</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Farm Details</h3>
                  
                  <div className="space-y-2">
                    <Label>Primary Crop</Label>
                    <Select value={cropType} onValueChange={setCropType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {CROP_OPTIONS.map((crop) => (
                          <SelectItem key={crop.value} value={crop.value}>
                            {crop.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Soil Type</Label>
                    <Select value={soilType} onValueChange={setSoilType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {SOIL_OPTIONS.map((soil) => (
                          <SelectItem key={soil.value} value={soil.value}>
                            {soil.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Land Size</Label>
                    <Select value={landSize} onValueChange={setLandSize}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {LAND_SIZE_OPTIONS.map((size) => (
                          <SelectItem key={size.value} value={size.value}>
                            {size.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Sample Phrases */}
              <div className="space-y-2">
                <Label>Sample Phrases for {LANGUAGE_OPTIONS.find(l => l.value === selectedLanguage)?.name}</Label>
                <div className="p-3 bg-gray-50 rounded-lg space-y-1 text-sm">
                  <div><strong>Greeting:</strong> {SAMPLE_PHRASES[selectedLanguage].greeting}</div>
                  <div><strong>Question:</strong> {SAMPLE_PHRASES[selectedLanguage].question}</div>
                  <div><strong>Response:</strong> {SAMPLE_PHRASES[selectedLanguage].response}</div>
                </div>
              </div>
            </TabsContent>

            {/* Voice Tab */}
            <TabsContent value="voice" className="space-y-6">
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
                  <Label>Voice Input (STT):</Label>
                  <div className="flex gap-2">
                    <Button
                      onClick={startListening}
                      disabled={isListening || isSpeaking || isProcessing}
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
                  <Label>Voice Output (TTS):</Label>
                  <Button
                    onClick={() => speakText()}
                    disabled={!outputText || isSpeaking || isListening || isProcessing}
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

              {/* Current Response Display */}
              {outputText && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <Label className="text-green-800 font-medium">Latest Response:</Label>
                  <p className="mt-2 text-green-700">{outputText}</p>
                </div>
              )}
            </TabsContent>

            {/* Chat Tab */}
            <TabsContent value="chat" className="space-y-4">
              {/* Chat History */}
              <div className="h-96 border rounded-lg p-4 overflow-y-auto bg-gray-50">
                {chatHistory.length === 0 ? (
                  <div className="text-center text-gray-500 mt-20">
                    <Brain className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <p>Start a conversation with your AI agriculture assistant!</p>
                    <p className="text-sm mt-2">Ask about crops, soil, pests, fertilizers, or any farming question.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {chatHistory.map((message, index) => (
                      <div
                        key={index}
                        className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-lg p-3 ${
                            message.type === 'user'
                              ? 'bg-blue-600 text-white'
                              : 'bg-white border border-gray-200'
                          }`}
                        >
                          <p className="whitespace-pre-wrap">{message.message}</p>
                          <p className="text-xs opacity-70 mt-1">
                            {typeof window !== 'undefined' ? message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }) : '00:00'} • {message.language.toUpperCase()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Input Area */}
              <div className="flex gap-2">
                <Textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={`Ask your farming question in ${LANGUAGE_OPTIONS.find(l => l.value === selectedLanguage)?.name}...`}
                  className="flex-1 min-h-[60px] max-h-[120px]"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleManualQuery();
                    }
                  }}
                />
                <div className="flex flex-col gap-2">
                  <Button
                    onClick={handleManualQuery}
                    disabled={!inputText.trim() || isProcessing}
                    size="sm"
                  >
                    {isProcessing ? (
                      <>
                        <Brain className="w-4 h-4 mr-2 animate-spin" />
                        Thinking...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send
                      </>
                    )}
                  </Button>
                  <Button
                    onClick={startListening}
                    disabled={isListening || isProcessing}
                    variant="outline"
                    size="sm"
                  >
                    <Mic className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button onClick={clearHistory} variant="outline" size="sm">
                  Clear Chat
                </Button>
                <Button
                  onClick={() => speakText()}
                  disabled={!outputText || isSpeaking}
                  variant="outline"
                  size="sm"
                >
                  <Volume2 className="w-4 h-4 mr-2" />
                  Speak Last Response
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}