# 🎤 AgriAssist gTTS Implementation Guide

## 🚀 **Quick Start**

### **1. Start the gTTS Server**
```bash
# Windows
.\start-gtts-server.bat

# Linux/Mac
chmod +x start-gtts-server.sh
./start-gtts-server.sh
```

### **2. Start Next.js App**
```bash
npm run dev
```

### **3. Test Voice Output**
- Visit: `http://localhost:3000/assistant`
- Select any native language (Hindi, Tamil, Telugu, etc.)
- Type a message and listen to crystal-clear native pronunciation!

## 📋 **Prerequisites**

### **Python Setup**
```bash
# Install Python 3.8 or higher
python --version

# Install pip if not available
python -m ensurepip --upgrade
```

### **Node.js Setup**
```bash
# Your existing Next.js app
npm install
```

## 🎯 **How It Works**

### **1. gTTS Server (Python)**
- **High-quality native language TTS** using Google Text-to-Speech
- **Language-specific enhancements** for farming terminology
- **Slower, clearer speech** for better comprehension
- **Indian accent/pronunciation** for all languages

### **2. Enhanced TTS API Route**
- **Automatically tries gTTS first** for best quality
- **Falls back to browser TTS** if gTTS server unavailable
- **Smart error handling** and logging

### **3. AI Assistant Integration**
- **Detects gTTS availability** automatically
- **Plays high-quality audio** when available
- **Seamless fallback** to browser TTS

## 🌍 **Supported Languages**

| Language | Code | Quality | Features |
|----------|------|---------|----------|
| Hindi | `hi` | ⭐⭐⭐⭐⭐ | Natural village-style pronunciation |
| Tamil | `ta` | ⭐⭐⭐⭐⭐ | Authentic Tamil accent |
| Telugu | `te` | ⭐⭐⭐⭐⭐ | Clear Telugu pronunciation |
| Marathi | `mr` | ⭐⭐⭐⭐⭐ | Regional Marathi accent |
| Gujarati | `gu` | ⭐⭐⭐⭐⭐ | Local Gujarati pronunciation |
| English | `en` | ⭐⭐⭐⭐⭐ | Indian English accent |

## 🔧 **Technical Implementation**

### **Language-Specific Enhancements**

#### **Hindi Processing**
```python
# Before: "भाई किसान"  
# After: "भाई साहब किसान भाई"
text = text.replace('भाई', 'भाई साहब')
text = text.replace('किसान', 'किसान भाई')
```

#### **Tamil Processing**
```python
# Before: "அண்ணா விவசாயி"
# After: "அண்ணா। விவசாயி அண்ணா"  
text = text.replace('அண்ணா', 'அண்ணா।')
text = text.replace('விவசாயி', 'விவசாயி அண்ணா')
```

#### **Telugu Processing**
```python  
# Before: "అన్నా రైతు"
# After: "అన్నా। రైతు అన్నా"
text = text.replace('అన్నా', 'అన్నా।')
text = text.replace('రైతు', 'రైతు అన్నా')
```

### **Voice Configuration**
```python
LANGUAGE_CONFIGS = {
    'hi': {
        'code': 'hi',
        'tld': 'co.in',  # Indian TLD for accent
        'slow': True,    # Slower for clarity
    },
    'ta': {
        'code': 'ta', 
        'tld': 'co.in',
        'slow': True,
    }
    # ... more languages
}
```

## 🎵 **Audio Quality Comparison**

### **Before (Browser TTS)**
```
❌ Fast, robotic speech
❌ Generic pronunciation  
❌ No farming context
❌ Unclear for farmers
```

### **After (gTTS)**
```
✅ Natural, slower speech
✅ Authentic local accent
✅ Enhanced farming terms
✅ Crystal clear pronunciation  
```

## 📱 **Usage Examples**

### **Hindi Farmer Chat**
```
Input: "मेरी फसल में कीड़े लग गए हैं"
gTTS Output: "अरे भाई साहब! कीड़े लग गए हैं क्या? चलो ठीक करते हैं!"
```

### **Tamil Farmer Chat**  
```
Input: "என் பயிர்ல இলை மஞ்சள் ஆகுது"
gTTS Output: "அண்ணா விவசாயி அண்ணா! இலை மஞ்சளா ஆகுதா? பரவாயில்லை, சரிபண்ணிடுவோம்!"
```

## 🔍 **Testing & Debugging**

### **Test gTTS Server**
```bash
# Check if server is running
curl http://localhost:5000/health

# Test TTS generation
curl -X POST http://localhost:5000/tts \
  -H "Content-Type: application/json" \
  -d '{"text":"नमस्कार किसान भाई","language":"hi"}'
```

### **Browser Console Logs**
```javascript
// Look for these logs in browser console:
"🎤 Requesting TTS for: ..."  
"📡 TTS Response: {service: 'gTTS-Server'}"
"🔊 TTS Method: gTTS Audio via gTTS-Server" 
"🎵 Playing gTTS audio for hi"
"✅ gTTS audio loaded successfully"
```

## 🚨 **Troubleshooting**

### **gTTS Server Issues**
```bash
# If server won't start:
pip install --upgrade gtts flask flask-cors

# If port 5000 is busy:
# Edit gtts_server.py and change port to 5001
app.run(debug=True, host='0.0.0.0', port=5001)
```

### **Audio Playback Issues**
```javascript
// Browser autoplay policy - user must interact first
// The app handles this automatically with user clicks
```

### **Fallback Behavior**
- gTTS server not running → **Enhanced Browser TTS**
- Network issues → **Standard Browser TTS** 
- Audio errors → **Silent fallback with error logging**

## 🎯 **Performance Optimizations**

### **Server Optimizations**
- **10-second timeout** for TTS generation
- **Automatic cleanup** of temporary audio files
- **Base64 encoding** for efficient audio transfer
- **Error logging** for debugging

### **Client Optimizations**  
- **Smart audio detection** and playback
- **Automatic cleanup** of audio URLs
- **Graceful fallbacks** at every step
- **Minimal memory usage**

## 🌟 **Benefits for Farmers**

1. **🗣️ Natural Communication**: Sounds like talking to a local expert
2. **🎯 Clear Understanding**: Slower, clearer speech for better comprehension  
3. **🌾 Farming Context**: Enhanced agricultural terminology
4. **📱 Reliable Fallbacks**: Always works, even without gTTS server
5. **🌍 Multi-language**: Authentic pronunciation in all Indian languages

## 📦 **Files Created**

- `gtts_server.py` - Python gTTS server
- `requirements.txt` - Python dependencies
- `start-gtts-server.bat/.sh` - Setup scripts
- `app/api/tts/route.ts` - Enhanced TTS API
- `app/assistant/page.tsx` - Updated AI assistant
- `app/test-tts/page.tsx` - TTS testing component

Your AgriAssist AI now has **professional-grade native language voice output** that farmers will love! 🌾