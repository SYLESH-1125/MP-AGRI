// Voice System for Multi-language Agriculture Assistant
// Supports Tamil, English, Hindi, Marathi

// Extend Window interface for speech recognition
declare global {
  interface Window {
    SpeechRecognition: {
      new(): SpeechRecognition;
    };
    webkitSpeechRecognition: {
      new(): SpeechRecognition;
    };
  }
}

// Speech Recognition types
interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
}

interface SpeechRecognitionEvent {
  results: SpeechRecognitionResultList;
  resultIndex: number;
}

interface SpeechRecognitionResultList {
  length: number;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
  isFinal: boolean;
  [index: number]: SpeechRecognitionAlternative;
}

interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionErrorEvent {
  error: string;
  message: string;
}

export interface VoiceConfig {
  language: string;
  voice?: string;
  rate?: number;
  pitch?: number;
}

export interface TTSRequest {
  text: string;
  language: 'ta' | 'en' | 'hi' | 'mr';
}

export interface STTConfig {
  language: 'ta' | 'en' | 'hi' | 'mr';
  continuous?: boolean;
  interimResults?: boolean;
}

// Language mappings for speech recognition
export const SPEECH_RECOGNITION_LANGS = {
  'ta': 'ta-IN',    // Tamil (India)
  'en': 'en-US',    // English (US)
  'hi': 'hi-IN',    // Hindi (India)
  'mr': 'mr-IN'     // Marathi (India)
} as const;

// Language mappings for TTS
export const TTS_LANGS = {
  'ta': 'ta',       // Tamil
  'en': 'en',       // English
  'hi': 'hi',       // Hindi
  'mr': 'mr'        // Marathi
} as const;

// Sample agriculture phrases for testing
export const SAMPLE_PHRASES = {
  'ta': {
    greeting: "வணக்கம் விவசாயி",
    question: "என் நெல் பயிரில் இலை மஞ்சளாகிறது என்ன செய்வது?",
    response: "நெல் இலைகள் மஞ்சளாக மாறுவது பொதுவாக நைட்ரஜன் குறைபாடு காரணம்"
  },
  'en': {
    greeting: "Hello farmer",
    question: "What should I do for yellowing rice leaves?",
    response: "Yellowing rice leaves usually indicate nitrogen deficiency"
  },
  'hi': {
    greeting: "नमस्कार किसान",
    question: "मेरे धान के पत्ते पीले हो रहे हैं, क्या करूं?",
    response: "धान के पत्ते पीले होना आमतौर पर नाइट्रोजन की कमी दर्शाता है"
  },
  'mr': {
    greeting: "नमस्कार शेतकरी",
    question: "माझ्या भातावर पाने पिवळी होत आहेत, काय करावे?",
    response: "भातावरील पाने पिवळी होणे सामान्यतः नायट्रोजनच्या कमतरतेमुळे होते"
  }
} as const;

export class VoiceSystem {
  private recognition: SpeechRecognition | null = null;
  private synthesis: SpeechSynthesis | null = null;
  private currentLanguage: keyof typeof SPEECH_RECOGNITION_LANGS = 'en';
  
  constructor() {
    if (typeof window !== 'undefined') {
      // Initialize Speech Recognition
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        this.recognition = new SpeechRecognition();
        this.setupRecognition();
      }
      
      // Initialize Speech Synthesis
      if ('speechSynthesis' in window) {
        this.synthesis = window.speechSynthesis;
      }
    }
  }

  private setupRecognition() {
    if (!this.recognition) return;
    
    this.recognition.continuous = false;
    this.recognition.interimResults = true;
    this.recognition.maxAlternatives = 1;
  }

  // Speech-to-Text (STT) - Voice Input
  async startListening(config: STTConfig): Promise<string> {
    return new Promise((resolve, reject) => {
      if (!this.recognition) {
        reject(new Error('Speech recognition not supported'));
        return;
      }

      this.currentLanguage = config.language;
      this.recognition.lang = SPEECH_RECOGNITION_LANGS[config.language];
      
      let finalTranscript = '';
      
      this.recognition.onresult = (event) => {
        let interimTranscript = '';
        
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          
          if (event.results[i].isFinal) {
            finalTranscript = transcript;
          } else {
            interimTranscript = transcript;
          }
        }
        
        // You can emit interim results for real-time feedback
        if (config.interimResults && interimTranscript) {
          // Emit interim result event
          this.onInterimResult?.(interimTranscript);
        }
      };
      
      this.recognition.onend = () => {
        if (finalTranscript) {
          resolve(finalTranscript.trim());
        } else {
          reject(new Error('No speech detected'));
        }
      };
      
      this.recognition.onerror = (event) => {
        reject(new Error(`Speech recognition error: ${event.error}`));
      };
      
      this.recognition.start();
    });
  }

  // Stop listening
  stopListening() {
    if (this.recognition) {
      this.recognition.stop();
    }
  }

  // Text-to-Speech (TTS) - Voice Output using Web Speech API
  async speak(text: string, language: keyof typeof TTS_LANGS): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!this.synthesis) {
        reject(new Error('Speech synthesis not supported'));
        return;
      }

      const utterance = new SpeechSynthesisUtterance(text);
      
      // Try to find a voice for the specific language
      const voices = this.synthesis.getVoices();
      const voice = voices.find(v => v.lang.startsWith(TTS_LANGS[language]));
      
      if (voice) {
        utterance.voice = voice;
      }
      
      // Configure speech parameters
      utterance.rate = 0.9;  // Slightly slower for clarity
      utterance.pitch = 1.0;
      utterance.volume = 1.0;
      
      utterance.onend = () => resolve();
      utterance.onerror = (event) => reject(new Error(`TTS error: ${event.error}`));
      
      this.synthesis.speak(utterance);
    });
  }

  // Google TTS API call (fallback/server-side)
  async generateGoogleTTS(request: TTSRequest): Promise<string> {
    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request)
      });
      
      if (!response.ok) {
        throw new Error('TTS generation failed');
      }
      
      const data = await response.json();
      return data.audio_base64;
    } catch (error) {
      console.error('Google TTS failed:', error);
      throw error;
    }
  }

  // Test voice system with sample phrases
  async testVoiceSystem(language: keyof typeof SAMPLE_PHRASES) {
    const sample = SAMPLE_PHRASES[language];
    
    try {
      // Test TTS
      console.log(`Testing TTS for ${language}...`);
      await this.speak(sample.greeting, language);
      
      // Test STT (you would call this when user clicks record)
      console.log(`Ready for STT test in ${language}. Say: "${sample.question}"`);
      
      return {
        success: true,
        message: `Voice system test completed for ${language}`,
        sampleGreeting: sample.greeting,
        sampleQuestion: sample.question
      };
    } catch (error) {
      return {
        success: false,
        message: `Voice system test failed: ${error}`,
        error: error
      };
    }
  }

  // Event handlers (optional)
  onInterimResult?: (text: string) => void;
  onFinalResult?: (text: string) => void;
  onError?: (error: Error) => void;
  
  // Get available voices for debugging
  getAvailableVoices(): SpeechSynthesisVoice[] {
    if (!this.synthesis) return [];
    return this.synthesis.getVoices();
  }

  // Check if language is supported
  isLanguageSupported(language: string): boolean {
    return language in SPEECH_RECOGNITION_LANGS && language in TTS_LANGS;
  }
}

// Export singleton instance
export const voiceSystem = new VoiceSystem();