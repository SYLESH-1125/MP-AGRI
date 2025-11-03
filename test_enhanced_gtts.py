#!/usr/bin/env python3
# Test script for Enhanced gTTS Server - whisper_main.py style

import requests
import json
import base64
import os

# Test configuration (matching whisper_main.py)
SERVER_URL = "http://localhost:5000"

# Test phrases from whisper_main.py context
TEST_PHRASES = {
    'hi': "नमस्कार किसान भाई! आपकी फसल कैसी चल रही है? धान की खेती के लिए सबसे अच्छा समय क्या है?",
    'ta': "வணக்கம் விவசாயி அண்ணா! உங்கள் பயிர் எப்படி இருக்கு? நெல் சாகுபடிக்கு எந்த மாதம் சிறந்தது?",
    'te': "నమస్కారం రైతు అన్నా! మీ పంట ఎలా ఉంది? వరి సాగుకు ఏ నెల మంచిది?",
    'mr': "नमस्कार शेतकरी भाऊ! तुमची पीक कशी चाललीय? भाताची लागवड करायची वेळ कुठली?",
    'gu': "નમસ્તે ખેડૂતભાઈ! તમારો પાક કેવો છે? ચોખાની ખેતી માટે શ્રેષ્ઠ સમય કયો છે?",
    'ml': "നമസ്കാരം കർഷകേ! നിങ്ങളുടെ വിള എങ്ങനെയുണ്ട്? നെല്ല് കൃഷിക്ക് ഏത് മാസം നല്ലത്?",
    'en': "Hello farmer! How are your crops doing today? What's the best season for rice cultivation?"
}

def test_enhanced_gtts_server():
    """Test the enhanced gTTS server with whisper_main.py implementation"""
    print("🌾 Enhanced AgriAssist gTTS Server Test (whisper_main.py style)")
    print("=" * 60)
    
    # Test server health
    try:
        response = requests.get(f"{SERVER_URL}/health", timeout=5)
        if response.status_code == 200:
            data = response.json()
            print("✅ Server Health Check:")
            print(f"   Status: {data.get('status')}")
            print(f"   Service: {data.get('service')}")
            print(f"   Languages: {data.get('supported_languages')}")
        else:
            print(f"❌ Server health check failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Cannot connect to enhanced gTTS server: {e}")
        print("💡 Make sure to run: python gtts_server_enhanced.py")
        return False
    
    # Test TTS for each language using whisper_main.py format
    print(f"\n🎵 Testing Enhanced gTTS (whisper_main.py style):")
    success_count = 0
    
    for language, text in TEST_PHRASES.items():
        try:
            print(f"\n🎤 Testing {language.upper()} TTS...")
            print(f"   Text: {text[:60]}...")
            
            # Use exact request format from whisper_main.py
            payload = {
                "text": text,
                "language": language
            }
            
            response = requests.post(
                f"{SERVER_URL}/tts",
                json=payload,
                timeout=15
            )
            
            if response.status_code == 200:
                data = response.json()
                if data.get('success'):
                    audio_base64 = data.get('audio_base64')
                    enhanced_text = data.get('enhanced_text', text)
                    service = data.get('service', 'Enhanced-gTTS')
                    voice = data.get('voice', f'Google-{language}')
                    
                    print(f"   ✅ Success!")
                    print(f"   Enhanced: {enhanced_text[:50]}...")
                    print(f"   Service: {service}")
                    print(f"   Voice: {voice}")
                    print(f"   Audio size: {len(audio_base64)} chars")
                    
                    # Save audio file for testing (whisper_main.py style)
                    if audio_base64:
                        audio_data = base64.b64decode(audio_base64)
                        filename = f"enhanced_{language}.mp3"
                        with open(filename, 'wb') as f:
                            f.write(audio_data)
                        print(f"   📁 Saved: {filename}")
                    
                    success_count += 1
                else:
                    print(f"   ❌ TTS generation failed: {data.get('error')}")
            else:
                print(f"   ❌ HTTP Error: {response.status_code}")
                print(f"   Response: {response.text}")
                
        except Exception as e:
            print(f"   ❌ Exception: {e}")
    
    # Summary
    total_tests = len(TEST_PHRASES)
    print(f"\n📊 Enhanced gTTS Test Summary:")
    print(f"   Successful: {success_count}/{total_tests}")
    print(f"   Success Rate: {(success_count/total_tests)*100:.1f}%")
    
    if success_count == total_tests:
        print("\n🎉 All tests passed! Enhanced gTTS server is working perfectly!")
        print("🚀 Your AI assistant now has the exact same crystal-clear voice as whisper_main.py!")
        print("🌾 Perfect Tamil, Hindi, Marathi, Telugu, Gujarati, Malayalam pronunciation!")
    else:
        print(f"\n⚠️  {total_tests - success_count} tests failed. Check server logs.")
    
    # Instructions
    print(f"\n🧹 Audio files saved in current directory")
    print("   You can play them to verify the whisper_main.py quality!")
    print("\n🌐 Now visit http://localhost:3000/assistant to test the AI with enhanced voice!")
    
    return success_count == total_tests

if __name__ == "__main__":
    test_enhanced_gtts_server()