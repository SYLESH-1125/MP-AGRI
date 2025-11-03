# Google Text-to-Speech Server for AgriAssist
# Provides high-quality native language TTS using gTTS

from gtts import gTTS
import io
import base64
import tempfile
import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import logging

app = Flask(__name__)
CORS(app)  # Enable CORS for Next.js frontend

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Language configurations for agricultural context
LANGUAGE_CONFIGS = {
    'hi': {
        'code': 'hi',
        'name': 'Hindi',
        'tld': 'co.in',  # Indian TLD for better accent
        'slow': False,   # Normal speed for better flow
    },
    'ta': {
        'code': 'ta',
        'name': 'Tamil', 
        'tld': 'co.in',
        'slow': False,   # Normal speed for better flow
    },
    'te': {
        'code': 'te',
        'name': 'Telugu',
        'tld': 'co.in', 
        'slow': False,   # Normal speed for better flow
    },
    'mr': {
        'code': 'mr',
        'name': 'Marathi',
        'tld': 'co.in',
        'slow': False,   # Normal speed for better flow
    },
    'gu': {
        'code': 'gu', 
        'name': 'Gujarati',
        'tld': 'co.in',
        'slow': False,   # Normal speed for better flow
    },
    'en': {
        'code': 'en',
        'name': 'English',
        'tld': 'co.in',  # Indian English
        'slow': False,
    }
}

def enhance_text_for_speech(text, language):
    """Enhance text for better pronunciation in native languages"""
    
    if language == 'hi':
        # Hindi enhancements
        text = text.replace('अरे', 'अरे।')
        text = text.replace('भाई', 'भाई साहब')
        text = text.replace('किसान', 'किसान भाई')
        text = text.replace('!', '! ')
        text = text.replace('?', '? ')
        
    elif language == 'ta':
        # Tamil enhancements  
        text = text.replace('அண்ணா', 'அண்ணா।')
        text = text.replace('விவசாயி', 'விவசாயி அண்ணா')
        text = text.replace('!', '! ')
        text = text.replace('?', '? ')
        
    elif language == 'te':
        # Telugu enhancements
        text = text.replace('అన్నా', 'అన్నా।')
        text = text.replace('రైతు', 'రైతు అన్నా')
        text = text.replace('!', '! ')
        text = text.replace('?', '? ')
        
    elif language == 'mr':
        # Marathi enhancements
        text = text.replace('भाऊ', 'भाऊ साहेब')
        text = text.replace('शेतकरी', 'शेतकरी भाऊ')
        text = text.replace('!', '! ')
        text = text.replace('?', '? ')
        
    elif language == 'gu':
        # Gujarati enhancements
        text = text.replace('ભાઈ', 'ભાઈ સાહેબ')
        text = text.replace('ખેડૂત', 'ખેડૂત ભાઈ')
        text = text.replace('!', '! ')
        text = text.replace('?', '? ')
    
    # Add natural pauses for better flow
    text = text.replace('. ', '. ')
    text = text.replace('! ', '! ')  
    text = text.replace('? ', '? ')
    
    return text.strip()

@app.route('/tts', methods=['POST'])
def generate_tts():
    try:
        data = request.get_json()
        text = data.get('text', '')
        language = data.get('language', 'en')
        
        if not text:
            return jsonify({
                'success': False,
                'error': 'Text is required'
            }), 400
            
        # Get language configuration
        lang_config = LANGUAGE_CONFIGS.get(language, LANGUAGE_CONFIGS['en'])
        
        # Enhance text for better pronunciation
        enhanced_text = enhance_text_for_speech(text, language)
        
        logger.info(f"Generating TTS for language: {language}")
        logger.info(f"Original text: {text[:100]}...")
        logger.info(f"Enhanced text: {enhanced_text[:100]}...")
        
        # Generate TTS using gTTS
        tts = gTTS(
            text=enhanced_text,
            lang=lang_config['code'],
            tld=lang_config['tld'],
            slow=lang_config['slow']
        )
        
        # Save to temporary file and convert to base64
        with tempfile.NamedTemporaryFile(delete=False, suffix='.mp3') as temp_file:
            temp_path = temp_file.name
        
        try:
            # Save TTS to the temporary file
            tts.save(temp_path)
            
            # Read the file and encode to base64
            with open(temp_path, 'rb') as audio_file:
                audio_data = audio_file.read()
                audio_base64 = base64.b64encode(audio_data).decode('utf-8')
            
        finally:
            # Clean up temporary file
            try:
                os.unlink(temp_path)
            except:
                pass  # Ignore cleanup errors
        
        return jsonify({
            'success': True,
            'audio_base64': audio_base64,
            'language': language,
            'enhanced_text': enhanced_text,
            'service': 'gTTS',
            'voice_config': lang_config,
            'message': f'High-quality TTS generated for {lang_config["name"]}'
        })
        
    except Exception as e:
        logger.error(f"TTS generation failed: {str(e)}")
        return jsonify({
            'success': False,
            'error': f'TTS generation failed: {str(e)}',
            'fallback_to_browser': True
        }), 500

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'service': 'AgriAssist gTTS Server',
        'supported_languages': list(LANGUAGE_CONFIGS.keys())
    })

@app.route('/languages', methods=['GET']) 
def get_supported_languages():
    return jsonify({
        'supported_languages': {
            lang: config['name'] for lang, config in LANGUAGE_CONFIGS.items()
        }
    })

if __name__ == '__main__':
    print("🎤 Starting AgriAssist gTTS Server...")
    print("📡 Server will run on http://localhost:5000")
    print("🌾 Supported languages:", list(LANGUAGE_CONFIGS.keys()))
    app.run(debug=True, host='0.0.0.0', port=5000)