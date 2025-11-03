import requests
import json
import time

print("🔍 Quick gTTS Server Test")
print("=" * 30)

# Test server health
try:
    print("Testing server connection...")
    response = requests.get("http://localhost:5000/health", timeout=5)
    print(f"✅ Server responded: {response.status_code}")
    print(f"Response: {response.json()}")
    
    # Test TTS
    print("\nTesting Hindi TTS...")
    tts_response = requests.post("http://localhost:5000/tts", 
        json={"text": "नमस्कार", "language": "hi"}, 
        timeout=10)
    print(f"✅ TTS responded: {tts_response.status_code}")
    
    if tts_response.status_code == 200:
        data = tts_response.json()
        print(f"Success: {data.get('success')}")
        print(f"Service: {data.get('service')}")
        print("🎉 gTTS is working!")
    
except Exception as e:
    print(f"❌ Error: {e}")
    print("Server may not be running properly")