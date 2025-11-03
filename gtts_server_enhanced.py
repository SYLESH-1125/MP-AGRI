# Enhanced Google Text-to-Speech Server - Based on whisper_main.py
# Provides high-quality native language TTS using gTTS with exact implementation

from gtts import gTTS
import io
import base64
import tempfile
import os
import re
from flask import Flask, request, jsonify
from flask_cors import CORS
import logging

app = Flask(__name__)
CORS(app)  # Enable CORS for Next.js frontend

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@app.route('/generate-tts', methods=['POST'])
def generate_tts():
    """Generate TTS using gTTS (Google Text-to-Speech) - Perfect for Indian languages"""
    try:
        data = request.get_json()
        text = data.get("text", "")
        language = data.get("language", "en")
        
        if not text:
            return jsonify({'success': False, 'error': 'Text is required'}), 400
        
        logger.info(f"🔊 gTTS Request: {text[:50]}... in {language}")
        
        # Clean and prepare text
        text = re.sub(r'\s+', ' ', text.strip())
        text = text[:500]  # Limit length for gTTS
        
        # Map language codes for gTTS
        gtts_language_map = {
            'en': 'en',
            'ta': 'ta',
            'te': 'te', 
            'ml': 'ml',
            'hi': 'hi',
            'kn': 'kn',  # Kannada
            'bn': 'bn',  # Bengali
            'gu': 'gu',  # Gujarati
            'mr': 'mr',  # Marathi
            'pa': 'pa'   # Punjabi
        }
        
        gtts_lang = gtts_language_map.get(language, 'en')
        logger.info(f"🌐 Using gTTS language: {gtts_lang}")
        
        # Create gTTS object with Indian TLD for better pronunciation
        tld = 'co.in' if gtts_lang in ['ta', 'te', 'hi', 'ml', 'gu', 'mr', 'kn', 'bn', 'pa'] else 'com'
        
        tts = gTTS(
            text=text,
            lang=gtts_lang,
            tld=tld,  # Use Indian TLD for authentic accent
            slow=True  # Slower for better clarity
        )
        
        # Generate audio to temporary file
        temp_audio = tempfile.mktemp(suffix='.mp3')
        tts.save(temp_audio)
        
        # Convert to base64
        if os.path.exists(temp_audio):
            with open(temp_audio, 'rb') as audio_file:
                audio_base64 = base64.b64encode(audio_file.read()).decode('utf-8')
            
            # Clean up temporary file
            os.unlink(temp_audio)
            
            logger.info(f"✅ gTTS generated successfully for {language}")
            
            return jsonify({
                "success": True,
                "audio_base64": audio_base64,
                "service": f"gTTS-{gtts_lang}",
                "voice": f"Google-{language}",
                "language": language,
                "audio_format": "mp3",
                "message": f"Generated high-quality gTTS for {language}"
            })
        else:
            raise Exception("gTTS failed to generate audio file")
            
    except Exception as e:
        logger.error(f"❌ gTTS generation failed: {e}")
        
        # Fallback to browser TTS
        return jsonify({
            "success": False,
            "use_browser_tts": True,
            "message": f"gTTS failed: {str(e)}. Using browser TTS fallback."
        }), 500

# Original Flask endpoints for compatibility
@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'service': 'AgriAssist Enhanced gTTS Server (whisper_main.py style)',
        'supported_languages': ['hi', 'ta', 'te', 'mr', 'gu', 'ml', 'kn', 'bn', 'pa', 'en']
    })

@app.route('/tts', methods=['POST'])
def generate_tts_flask():
    """Enhanced TTS generation using exact whisper_main.py implementation"""
    try:
        data = request.get_json()
        text = data.get('text', '')
        language = data.get('language', 'en')
        
        if not text:
            return jsonify({'success': False, 'error': 'Text is required'}), 400
        
        logger.info(f"🔊 Enhanced gTTS Request: {text[:50]}... in {language}")
        
        # Clean and prepare text (from whisper_main.py)
        text = re.sub(r'\s+', ' ', text.strip())
        text = text[:500]  # Limit length for gTTS
        
        # Map language codes for gTTS (from whisper_main.py)
        gtts_language_map = {
            'en': 'en',
            'ta': 'ta',
            'te': 'te', 
            'ml': 'ml',
            'hi': 'hi',
            'kn': 'kn',  # Kannada
            'bn': 'bn',  # Bengali
            'gu': 'gu',  # Gujarati
            'mr': 'mr',  # Marathi
            'pa': 'pa'   # Punjabi
        }
        
        gtts_lang = gtts_language_map.get(language, 'en')
        logger.info(f"🌐 Using gTTS language: {gtts_lang}")
        
        # Create gTTS object with Indian TLD for better pronunciation (from whisper_main.py)
        tld = 'co.in' if gtts_lang in ['ta', 'te', 'hi', 'ml', 'gu', 'mr', 'kn', 'bn', 'pa'] else 'com'
        
        tts = gTTS(
            text=text,
            lang=gtts_lang,
            tld=tld,  # Use Indian TLD for authentic accent
            slow=True  # Slower for better clarity
        )
        
        # Generate audio to temporary file
        temp_audio = tempfile.mktemp(suffix='.mp3')
        tts.save(temp_audio)
        
        # Convert to base64
        if os.path.exists(temp_audio):
            with open(temp_audio, 'rb') as audio_file:
                audio_base64 = base64.b64encode(audio_file.read()).decode('utf-8')
            
            # Clean up temporary file
            try:
                os.unlink(temp_audio)
            except:
                pass  # Ignore cleanup errors
            
            logger.info(f"✅ Enhanced gTTS generated successfully for {language}")
            
            return jsonify({
                "success": True,
                "audio_base64": audio_base64,
                "service": f"Enhanced-gTTS-{gtts_lang}",
                "voice": f"Google-{language}-Indian-Accent",
                "language": language,
                "audio_format": "mp3",
                "enhanced_text": text,
                "message": f"Generated crystal-clear gTTS for {language} with Indian pronunciation"
            })
        else:
            raise Exception("gTTS failed to generate audio file")
            
    except Exception as e:
        logger.error(f"❌ Enhanced gTTS generation failed: {e}")
        return jsonify({
            "success": False,
            "error": str(e),
            "service": "enhanced-gtts-failed",
            "message": f"Enhanced gTTS failed: {str(e)}"
        }), 500

if __name__ == "__main__":
    print("🎤 Starting Enhanced AgriAssist gTTS Server (whisper_main.py style)...")
    print("📡 Server will run on http://localhost:5000")
    print("🌾 Supported languages with Indian accents: ['hi', 'ta', 'te', 'mr', 'gu', 'ml', 'kn', 'bn', 'pa', 'en']")
    
    # Run the server
    app.run(host='0.0.0.0', port=5000, debug=True)