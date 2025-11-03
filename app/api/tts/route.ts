import { NextRequest, NextResponse } from 'next/server';

// Enhanced TTS API route using gTTS server
export async function POST(request: NextRequest) {
  try {
    const { text, language } = await request.json();

    if (!text) {
      return NextResponse.json(
        { success: false, error: 'Text is required' },
        { status: 400 }
      );
    }

    // First try gTTS server for high-quality native language TTS
    try {
      const gttsResponse = await fetch('http://localhost:5000/tts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text, language }),
        // Add timeout for gTTS server
        signal: AbortSignal.timeout(10000) // 10 second timeout
      });

      if (gttsResponse.ok) {
        const gttsResult = await gttsResponse.json();
        
        if (gttsResult.success && gttsResult.audio_base64) {
          console.log(`✅ gTTS Success for ${language}: ${text.substring(0, 50)}...`);
          
          return NextResponse.json({
            success: true,
            audio_base64: gttsResult.audio_base64,
            enhanced_text: gttsResult.enhanced_text,
            service: 'gTTS-Server',
            voice: `gTTS-${language}`,
            language: language,
            audio_format: 'mp3',
            use_gtts: true,
            voice_config: gttsResult.voice_config,
            message: `High-quality gTTS generated for ${language}`,
            fallback_available: true
          });
        }
      }
    } catch (gttsError) {
      console.error('❌ gTTS Server unavailable, falling back to enhanced browser TTS:', gttsError);
    }

    // Fallback to enhanced browser TTS
    const processedText = processTextForTTS(text, language);
    const pronunciationHints = getPronunciationHints(language);
    
    console.log(`🔄 Using enhanced browser TTS fallback for ${language}`);
    
    return NextResponse.json({
      success: true,
      processedText,
      audio_base64: "", // Browser TTS doesn't use base64
      service: 'Enhanced-Browser-TTS',
      voice: `Native-${language}`,
      language: language,
      audio_format: 'browser',
      pronunciationHints,
      use_browser_tts: true,
      message: `Enhanced browser TTS for ${language} (gTTS server unavailable)`,
      fallback_available: false
    });

  } catch (error) {
    console.error('❌ TTS processing completely failed:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'TTS processing failed',
        use_browser_tts: true,
        fallback_text: "Sorry, having trouble with speech synthesis."
      },
      { status: 500 }
    );
  }
}

// Enhanced text processing for better native language pronunciation
function processTextForTTS(text: string, language: string): string {
  let processed = text

  // Add natural pauses for better speech flow
  processed = processed.replace(/\. /g, '. ... ')
  processed = processed.replace(/\? /g, '? ... ')
  processed = processed.replace(/! /g, '! ... ')

  // Language-specific processing for better pronunciation
  switch (language) {
    case 'hi':
      // Hindi specific processing - add emphasis to common farming terms
      processed = processed.replace(/नमस्कार/g, 'नमस्कार। ')
      processed = processed.replace(/भाई/g, 'भाई साहब')
      processed = processed.replace(/किसान/g, 'किसान भाई')
      break
    
    case 'ta':
      // Tamil specific processing
      processed = processed.replace(/அண்ணா/g, 'அண்ணா। ')
      processed = processed.replace(/வணக்கம்/g, 'வணக்கம்। ')
      processed = processed.replace(/விவசாயி/g, 'விவசாயி அண்ணா')
      break
    
    case 'te':
      // Telugu specific processing
      processed = processed.replace(/అన్నా/g, 'అన్నా। ')
      processed = processed.replace(/నమస్కారం/g, 'నమస్కారం। ')
      processed = processed.replace(/రైతు/g, 'రైతు అన్నా')
      break
    
    case 'mr':
      // Marathi specific processing
      processed = processed.replace(/भाऊ/g, 'भाऊ साहेब')
      processed = processed.replace(/नमस्कार/g, 'नमस्कार। ')
      processed = processed.replace(/शेतकरी/g, 'शेतकरी भाऊ')
      break
    
    case 'gu':
      // Gujarati specific processing
      processed = processed.replace(/ભાઈ/g, 'ભાઈ સાહેબ')
      processed = processed.replace(/નમસ્તે/g, 'નમસ્તે। ')
      processed = processed.replace(/ખેડૂત/g, 'ખેડૂત ભાઈ')
      break
  }

  return processed
}

// Get pronunciation hints for each language
function getPronunciationHints(language: string) {
  const hints = {
    'hi': {
      rate: 0.75, // Slower for Hindi
      pitch: 1.0,
      volume: 1.0,
      emphasis: ['किसान', 'खेत', 'फसल', 'भाई'],
      voicePreference: ['Google हिन्दी', 'Microsoft Hemant', 'Hindi']
    },
    'ta': {
      rate: 0.7, // Slowest for Tamil
      pitch: 0.9,
      volume: 1.0,
      emphasis: ['அண்ணா', 'விவசாயி', 'வயல்', 'பயிர்'],
      voicePreference: ['Google தமிழ்', 'Microsoft Tamil', 'Tamil']
    },
    'te': {
      rate: 0.75,
      pitch: 1.0,
      volume: 1.0,
      emphasis: ['అన్నా', 'రైతు', 'పొలం', 'పంట'],
      voicePreference: ['Google Telugu', 'Microsoft Telugu', 'Telugu']
    },
    'mr': {
      rate: 0.8,
      pitch: 1.1,
      volume: 1.0,
      emphasis: ['भाऊ', 'शेतकरी', 'शेत', 'पीक'],
      voicePreference: ['Google Marathi', 'Microsoft Marathi', 'Marathi']
    },
    'gu': {
      rate: 0.8,
      pitch: 1.0,
      volume: 1.0,
      emphasis: ['ભાઈ', 'ખેડૂત', 'ખેતર', 'પાક'],
      voicePreference: ['Google Gujarati', 'Microsoft Gujarati', 'Gujarati']
    },
    'en': {
      rate: 0.85,
      pitch: 1.0,
      volume: 1.0,
      emphasis: ['farmer', 'crop', 'field', 'buddy'],
      voicePreference: ['Google English (India)', 'Microsoft English (India)', 'English (India)']
    }
  }

  return hints[language as keyof typeof hints] || hints.en
}

// Mock function - replace with actual TTS service
function generateMockBase64Audio(text: string, language: string): string {
  console.log(`Enhanced TTS Processing: "${text.substring(0, 50)}..." in ${language}`);
  return ""; // Use browser TTS with enhancements
}

// Example of how to integrate with Google Cloud TTS (commented out):
/*
import { TextToSpeechClient } from '@google-cloud/text-to-speech';

const client = new TextToSpeechClient({
  keyFilename: 'path/to/service-account-key.json',
});

async function generateGoogleCloudTTS(text: string, language: string) {
  const request = {
    input: { text: text },
    voice: { 
      languageCode: getLanguageCode(language), 
      ssmlGender: 'NEUTRAL' 
    },
    audioConfig: { audioEncoding: 'MP3' },
  };

  const [response] = await client.synthesizeSpeech(request);
  return response.audioContent?.toString('base64') || '';
}

function getLanguageCode(language: string): string {
  const langMap = {
    'ta': 'ta-IN',
    'en': 'en-US',
    'hi': 'hi-IN',
    'mr': 'mr-IN'
  };
  return langMap[language as keyof typeof langMap] || 'en-US';
}
*/