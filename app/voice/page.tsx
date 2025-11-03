import VoiceAssistant from '@/components/voice-assistant';

export default function VoicePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            🌾 Agriculture Voice Assistant
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Multi-language voice interface supporting Tamil, English, Hindi, and Marathi. 
            Experience clear voice input (STT) and natural voice output (TTS) for agricultural queries.
          </p>
        </div>

        <VoiceAssistant />

        <div className="mt-12 max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              🎯 Voice System Features
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-green-700">
                  🎤 Voice Input (STT)
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Real-time speech recognition</li>
                  <li>• Multi-language support (Tamil, Hindi, Marathi, English)</li>
                  <li>• Interim results for live feedback</li>
                  <li>• Automatic language detection</li>
                  <li>• Browser-based (no server required)</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-blue-700">
                  🔊 Voice Output (TTS)
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Natural pronunciation for Indian languages</li>
                  <li>• Fallback to Google Cloud TTS</li>
                  <li>• Adjustable speed and pitch</li>
                  <li>• Clear agricultural terminology</li>
                  <li>• Cross-browser compatibility</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 p-6 bg-yellow-50 border-l-4 border-yellow-400">
              <h4 className="text-lg font-semibold text-yellow-800 mb-2">
                📝 Example Usage Structure
              </h4>
              <pre className="text-sm text-yellow-700 bg-yellow-100 p-4 rounded overflow-x-auto">
{`// TTS Request Structure
{
  "text": "வணக்கம் விவசாயி",  // Hello farmer in Tamil
  "language": "ta"
}

// STT Response Structure  
{
  "transcript": "என் நெல் பயிரில் இலை மஞ்சளாகிறது",
  "confidence": 0.95,
  "language": "ta"
}

// Supported Languages
{
  "ta": "Tamil (தமிழ்)",
  "en": "English", 
  "hi": "Hindi (हिंदी)",
  "mr": "Marathi (मराठी)"
}`}
              </pre>
            </div>

            <div className="mt-8 grid md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl mb-2">🌾</div>
                <h4 className="font-semibold text-green-800">Agriculture Focus</h4>
                <p className="text-sm text-green-600 mt-2">
                  Optimized for farming terminology and agricultural queries
                </p>
              </div>
              
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl mb-2">🗣️</div>
                <h4 className="font-semibold text-blue-800">Natural Speech</h4>
                <p className="text-sm text-blue-600 mt-2">
                  Clear pronunciation with proper accent for Indian languages
                </p>
              </div>
              
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl mb-2">⚡</div>
                <h4 className="font-semibold text-purple-800">Fast Response</h4>
                <p className="text-sm text-purple-600 mt-2">
                  Real-time processing with minimal latency
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}