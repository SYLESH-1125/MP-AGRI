// Enhanced Multi-Language Voice System with Local Slang Support
// Designed for natural, colloquial communication with farmers

import { enhancedTranslations } from "./enhanced-translations"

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

// Enhanced language configurations with regional preferences
export const ENHANCED_LANGUAGE_CONFIGS = {
  'hi': {
    name: 'Hindi',
    nativeName: 'हिन्दी',
    sttLang: 'hi-IN',
    ttsLang: 'hi-IN',
    browserVoices: ['hi-IN'],
    preferredRate: 0.85, // Slower for clarity
    preferredPitch: 1.1, // Slightly higher for friendliness
    localGreeting: 'नमस्कार भाई साहब!',
    farmerTerms: ['किसान', 'खेत', 'फसल', 'बीज', 'खाद', 'पानी', 'मिट्टी']
  },
  'ta': {
    name: 'Tamil',
    nativeName: 'தமிழ்',
    sttLang: 'ta-IN',
    ttsLang: 'ta-IN',
    browserVoices: ['ta-IN'],
    preferredRate: 0.8,
    preferredPitch: 1.0,
    localGreeting: 'வணக்கம் அண்ணா!',
    farmerTerms: ['விவசாயி', 'வயல்', 'பயிர்', 'விதை', 'உரம்', 'தண்ணீர்', 'மண்']
  },
  'te': {
    name: 'Telugu',
    nativeName: 'తెలుగు',
    sttLang: 'te-IN',
    ttsLang: 'te-IN',
    browserVoices: ['te-IN'],
    preferredRate: 0.85,
    preferredPitch: 1.0,
    localGreeting: 'నమస్కారం అన్నా!',
    farmerTerms: ['రైతు', 'పొలం', 'పంట', 'విత్తనం', 'ఎరువు', 'నీళ్లు', 'మట్టి']
  },
  'mr': {
    name: 'Marathi',
    nativeName: 'मराठी',
    sttLang: 'mr-IN',
    ttsLang: 'mr-IN',
    browserVoices: ['mr-IN'],
    preferredRate: 0.85,
    preferredPitch: 1.1,
    localGreeting: 'नमस्कार भाऊ!',
    farmerTerms: ['शेतकरी', 'शेत', 'पीक', 'बीज', 'खत', 'पाणी', 'माती']
  },
  'gu': {
    name: 'Gujarati',
    nativeName: 'ગુજરાતી',
    sttLang: 'gu-IN',
    ttsLang: 'gu-IN',
    browserVoices: ['gu-IN'],
    preferredRate: 0.9,
    preferredPitch: 1.0,
    localGreeting: 'નમસ્તે ભાઈ!',
    farmerTerms: ['ખેડૂત', 'ખેતર', 'પાક', 'બીજ', 'ખાતર', 'પાણી', 'માટી']
  },
  'en': {
    name: 'English',
    nativeName: 'English',
    sttLang: 'en-IN', // Indian English for better recognition
    ttsLang: 'en-IN',
    browserVoices: ['en-IN', 'en-US', 'en-GB'],
    preferredRate: 0.9,
    preferredPitch: 1.0,
    localGreeting: 'Hello farmer friend!',
    farmerTerms: ['farmer', 'field', 'crop', 'seed', 'fertilizer', 'water', 'soil']
  }
};

export interface EnhancedVoiceConfig {
  language: string;
  useLocalSlang?: boolean;
  autoDetectContext?: boolean;
  naturalPacing?: boolean;
  friendlyTone?: boolean;
}

export class EnhancedVoiceSystem {
  private recognition: SpeechRecognition | null = null;
  private synthesis: SpeechSynthesis | null = null;
  private availableVoices: SpeechSynthesisVoice[] = [];
  private currentLanguage: string = 'en';
  private config: EnhancedVoiceConfig;

  constructor(config: EnhancedVoiceConfig = { language: 'en', useLocalSlang: true }) {
    this.config = config;
    this.currentLanguage = config.language;
    this.initializeVoiceSystem();
  }

  private initializeVoiceSystem() {
    if (typeof window !== 'undefined') {
      // Initialize Speech Recognition
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        this.recognition = new SpeechRecognition();
        this.setupEnhancedRecognition();
      }

      // Initialize Speech Synthesis
      if ('speechSynthesis' in window) {
        this.synthesis = window.speechSynthesis;
        this.loadVoices();
        window.speechSynthesis.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  private setupEnhancedRecognition() {
    if (!this.recognition) return;

    const langConfig = ENHANCED_LANGUAGE_CONFIGS[this.currentLanguage as keyof typeof ENHANCED_LANGUAGE_CONFIGS];
    this.recognition.continuous = false;
    this.recognition.interimResults = true;
    this.recognition.lang = langConfig?.sttLang || 'en-IN';
    this.recognition.maxAlternatives = 3;
  }

  private loadVoices() {
    if (this.synthesis) {
      this.availableVoices = this.synthesis.getVoices();
    }
  }

  // Enhanced speech-to-text with context awareness
  async startListening(): Promise<string> {
    return new Promise((resolve, reject) => {
      if (!this.recognition) {
        reject(new Error('Speech recognition not supported'));
        return;
      }

      this.setupEnhancedRecognition();
      let finalTranscript = '';
      let confidenceScore = 0;

      this.recognition.onresult = (event) => {
        let interimTranscript = '';
        
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          confidenceScore = event.results[i][0].confidence;
          
          if (event.results[i].isFinal) {
            finalTranscript = this.enhanceTranscript(transcript);
          } else {
            interimTranscript = transcript;
          }
        }
      };

      this.recognition.onend = () => {
        if (finalTranscript) {
          resolve(finalTranscript);
        } else {
          reject(new Error('No clear speech detected'));
        }
      };

      this.recognition.onerror = (event) => {
        reject(new Error(`Speech recognition error: ${event.error}`));
      };

      this.recognition.start();
    });
  }

  // Enhance transcript with farming context
  private enhanceTranscript(transcript: string): string {
    if (!this.config.autoDetectContext) return transcript;

    const langConfig = ENHANCED_LANGUAGE_CONFIGS[this.currentLanguage as keyof typeof ENHANCED_LANGUAGE_CONFIGS];
    
    // Auto-correct common farming terms
    let enhanced = transcript;
    
    if (langConfig?.farmerTerms) {
      langConfig.farmerTerms.forEach(term => {
        // Simple fuzzy matching for common terms
        const regex = new RegExp(term.split('').join('.*?'), 'gi');
        if (regex.test(enhanced) && !enhanced.includes(term)) {
          // This is a simplified approach - in production, you'd use more sophisticated fuzzy matching
          enhanced = enhanced.replace(regex, term);
        }
      });
    }

    return enhanced.trim();
  }

  // Enhanced text-to-speech with local slang and natural pacing
  async speak(text: string, options: { 
    useNaturalPacing?: boolean, 
    addLocalGreeting?: boolean,
    contextualTone?: 'friendly' | 'professional' | 'encouraging'
  } = {}): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!this.synthesis) {
        reject(new Error('Speech synthesis not supported'));
        return;
      }

      // Pre-process text for natural speech
      let enhancedText = this.preprocessTextForSpeech(text, options);
      
      const utterance = new SpeechSynthesisUtterance(enhancedText);
      const langConfig = ENHANCED_LANGUAGE_CONFIGS[this.currentLanguage as keyof typeof ENHANCED_LANGUAGE_CONFIGS];

      // Find the best voice for the language
      const voice = this.findBestLocalVoice();
      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang;
      } else if (langConfig) {
        utterance.lang = langConfig.ttsLang;
      }

      // Configure speech parameters for natural conversation
      if (this.config.naturalPacing && langConfig) {
        utterance.rate = langConfig.preferredRate || 0.85;
        utterance.pitch = langConfig.preferredPitch || 1.0;
      } else {
        utterance.rate = 0.85; // Slower for clarity
        utterance.pitch = 1.0;
      }
      
      utterance.volume = 1.0;

      utterance.onend = () => resolve();
      utterance.onerror = (event) => reject(new Error(`TTS error: ${event.error}`));

      // Cancel any ongoing speech
      this.synthesis.cancel();
      this.synthesis.speak(utterance);
    });
  }

  private preprocessTextForSpeech(text: string, options: any): string {
    let processed = text;

    // Add local greeting if requested
    if (options.addLocalGreeting) {
      const langConfig = ENHANCED_LANGUAGE_CONFIGS[this.currentLanguage as keyof typeof ENHANCED_LANGUAGE_CONFIGS];
      if (langConfig?.localGreeting) {
        processed = `${langConfig.localGreeting} ${processed}`;
      }
    }

    // Add natural pauses for better comprehension
    if (this.config.naturalPacing) {
      // Add pauses after sentences for better clarity
      processed = processed.replace(/\. /g, '. ... ');
      processed = processed.replace(/\? /g, '? ... ');
      processed = processed.replace(/! /g, '! ... ');
      
      // Add emphasis on important farming terms
      const langConfig = ENHANCED_LANGUAGE_CONFIGS[this.currentLanguage as keyof typeof ENHANCED_LANGUAGE_CONFIGS];
      if (langConfig?.farmerTerms) {
        langConfig.farmerTerms.forEach(term => {
          const regex = new RegExp(`\\b${term}\\b`, 'gi');
          processed = processed.replace(regex, `<emphasis>${term}</emphasis>`);
        });
      }
    }

    return processed;
  }

  private findBestLocalVoice(): SpeechSynthesisVoice | null {
    const langConfig = ENHANCED_LANGUAGE_CONFIGS[this.currentLanguage as keyof typeof ENHANCED_LANGUAGE_CONFIGS];
    
    if (!langConfig || !this.availableVoices.length) return null;

    // Prioritize local voices
    for (const voicePattern of langConfig.browserVoices) {
      const voice = this.availableVoices.find(v => 
        v.lang.startsWith(voicePattern) && 
        (v.name.includes('Google') || v.name.includes('Microsoft') || v.localService)
      );
      if (voice) return voice;
    }

    // Fallback to any voice in the language
    const fallbackVoice = this.availableVoices.find(v => 
      v.lang.startsWith(langConfig.ttsLang.split('-')[0])
    );

    return fallbackVoice || this.availableVoices[0] || null;
  }

  // Get contextual responses based on farming terminology
  getContextualResponse(userInput: string): string {
    const terms = enhancedTranslations.agriculturalTerms[this.currentLanguage as keyof typeof enhancedTranslations.agriculturalTerms];
    
    if (!terms) return 'Hello!';

    const input = userInput.toLowerCase();
    
    if (input.includes('crop') || input.includes('plant') || input.includes('पौध') || input.includes('பயிர்') || input.includes('పంట')) {
      return terms.cropIssue;
    }
    if (input.includes('weather') || input.includes('मौसम') || input.includes('வானிலை') || input.includes('వాతావరణం')) {
      return terms.weatherConcern;
    }
    if (input.includes('pest') || input.includes('कीड़') || input.includes('பூச्சি') || input.includes('చీడ')) {
      return terms.pestProblem;
    }
    
    return terms.greeting;
  }

  // Update configuration
  updateConfig(newConfig: Partial<EnhancedVoiceConfig>) {
    this.config = { ...this.config, ...newConfig };
    if (newConfig.language) {
      this.currentLanguage = newConfig.language;
      this.setupEnhancedRecognition();
    }
  }

  // Get available languages with local names
  getAvailableLanguages() {
    return Object.entries(ENHANCED_LANGUAGE_CONFIGS).map(([code, config]) => ({
      code,
      name: config.name,
      nativeName: config.nativeName,
      greeting: config.localGreeting
    }));
  }

  // Test voice system with local phrases
  async testWithLocalPhrase(): Promise<void> {
    const langConfig = ENHANCED_LANGUAGE_CONFIGS[this.currentLanguage as keyof typeof ENHANCED_LANGUAGE_CONFIGS];
    const terms = enhancedTranslations.agriculturalTerms[this.currentLanguage as keyof typeof enhancedTranslations.agriculturalTerms];
    
    if (terms && langConfig) {
      await this.speak(terms.greeting, { 
        addLocalGreeting: true, 
        useNaturalPacing: true,
        contextualTone: 'friendly' 
      });
    }
  }

  // Stop all voice operations
  stop() {
    if (this.recognition) {
      this.recognition.stop();
    }
    if (this.synthesis) {
      this.synthesis.cancel();
    }
  }
}

// Export singleton instance
export const enhancedVoiceSystem = new EnhancedVoiceSystem();