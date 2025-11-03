#!/usr/bin/env python3
# Test script to verify gTTS server functionality

import requests
import json
import base64
import os

# Test configuration
SERVER_URL = "http://localhost:5000"
TEST_PHRASES = {
    'hi': "नमस्कार किसान भाई! आपकी फसल कैसी चल रही है?",
    'ta': "வணக்கம் விவசாயி அண்ணா! உங்கள் பயிர் எப்படி இருக்கு?",
    'te': "నమస్కారం రైతు అన్నా! మీ పంట ఎలా ఉంది?",
    'mr': "नमस्कार शेतकरी भाऊ! तुमची पीक कशी चाललीय?",
    'gu': "નમસ્તે ખેડૂત ભાઈ! તમારો પાક કેવો છે?",
    'en': "Hello farmer! How are your crops doing today?"
}

def test_server_health():
    """Test if gTTS server is running"""
    try:
        response = requests.get(f"{SERVER_URL}/health", timeout=5)
        if response.status_code == 200:
            data = response.json()
            print("✅ Server Health Check:")
            print(f"   Status: {data.get('status')}")
            print(f"   Service: {data.get('service')}")
            print(f"   Languages: {data.get('supported_languages')}")
            return True
        else:
            print(f"❌ Server health check failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Cannot connect to gTTS server: {e}")
        print("💡 Make sure to run: python gtts_server.py")
        return False

def test_tts_generation(language, text):
    """Test TTS generation for a specific language"""
    try:
        print(f"\n🎤 Testing {language.upper()} TTS...")
        print(f"   Text: {text}")
        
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
                enhanced_text = data.get('enhanced_text')
                
                print(f"   ✅ Success!")
                print(f"   Enhanced: {enhanced_text}")
                print(f"   Audio size: {len(audio_base64)} chars")
                print(f"   Service: {data.get('service')}")
                
                # Optionally save audio file for testing
                if audio_base64:
                    audio_data = base64.b64decode(audio_base64)
                    filename = f"test_{language}.mp3"
                    with open(filename, 'wb') as f:
                        f.write(audio_data)
                    print(f"   📁 Saved: {filename}")
                
                return True
            else:
                print(f"   ❌ TTS generation failed: {data.get('error')}")
                return False
        else:
            print(f"   ❌ HTTP Error: {response.status_code}")
            return False
            
    except Exception as e:
        print(f"   ❌ Exception: {e}")
        return False

def main():
    """Run all tests"""
    print("🌾 AgriAssist gTTS Server Test")
    print("=" * 40)
    
    # Test server health
    if not test_server_health():
        print("\n💡 To start the server:")
        print("   Windows: .\\start-gtts-server.bat")
        print("   Linux/Mac: ./start-gtts-server.sh")
        return
    
    # Test TTS for each language
    print("\n🎵 Testing TTS Generation:")
    success_count = 0
    
    for language, text in TEST_PHRASES.items():
        if test_tts_generation(language, text):
            success_count += 1
    
    # Summary
    total_tests = len(TEST_PHRASES)
    print(f"\n📊 Test Summary:")
    print(f"   Successful: {success_count}/{total_tests}")
    print(f"   Success Rate: {(success_count/total_tests)*100:.1f}%")
    
    if success_count == total_tests:
        print("\n🎉 All tests passed! gTTS server is working perfectly!")
        print("🚀 Your AI assistant will have crystal-clear native language voice!")
    else:
        print(f"\n⚠️  {total_tests - success_count} tests failed. Check server logs.")
    
    # Cleanup instruction
    print(f"\n🧹 Audio files saved in current directory")
    print("   You can play them to verify quality")

if __name__ == "__main__":
    main()