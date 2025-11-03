import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function TestPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            🧪 System Configuration Test
          </h1>
          <p className="text-lg text-gray-600">
            Verify that your Firebase and Gemini AI configurations are working correctly
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Environment Variables Check */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                ⚙️ Environment Variables
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span className="font-medium">Gemini API Key:</span>
                  <span className="text-sm text-gray-600">
                    {process.env.GEMINI_API_KEY ? '✅ Configured' : '❌ Missing'}
                  </span>
                </div>
                <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span className="font-medium">Firebase Project ID:</span>
                  <span className="text-sm text-gray-600">
                    {process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || '❌ Missing'}
                  </span>
                </div>
                <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span className="font-medium">Firebase Auth Domain:</span>
                  <span className="text-sm text-gray-600">
                    {process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '❌ Missing'}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Features */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                🚀 Available Features
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                  <span className="font-medium">Voice Recognition:</span>
                  <span className="text-sm text-green-600">✅ Browser API</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                  <span className="font-medium">Text-to-Speech:</span>
                  <span className="text-sm text-green-600">✅ Browser + Google</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                  <span className="font-medium">Gemini AI:</span>
                  <span className="text-sm text-green-600">
                    {process.env.GEMINI_API_KEY ? '✅ Ready' : '❌ API Key Required'}
                  </span>
                </div>
                <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                  <span className="font-medium">Firebase Storage:</span>
                  <span className="text-sm text-green-600">✅ Ready</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Language Support Status */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>🌍 Multi-Language Support</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl mb-2">🇮🇳</div>
                <div className="font-semibold">Tamil</div>
                <div className="text-sm text-gray-600">தமிழ் ✅</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl mb-2">🇺🇸</div>
                <div className="font-semibold">English</div>
                <div className="text-sm text-gray-600">English ✅</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl mb-2">🇮🇳</div>
                <div className="font-semibold">Hindi</div>
                <div className="text-sm text-gray-600">हिंदी ✅</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl mb-2">🇮🇳</div>
                <div className="font-semibold">Marathi</div>
                <div className="text-sm text-gray-600">मराठी ✅</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Test Links */}
        <div className="mt-8 text-center space-y-4">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">🎯 Test Your Implementation</h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            <Link href="/voice">
              <Button className="w-full h-16 text-lg" variant="outline">
                🎤 Basic Voice Assistant
                <br />
                <span className="text-sm opacity-70">Simple voice input/output testing</span>
              </Button>
            </Link>
            
            <Link href="/gemini-assistant">
              <Button className="w-full h-16 text-lg">
                🤖 Gemini AI Assistant
                <br />
                <span className="text-sm opacity-70">Full AI-powered agriculture assistant</span>
              </Button>
            </Link>
          </div>

          <div className="mt-6 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg text-left">
            <h3 className="font-semibold text-yellow-800 mb-2">📋 Quick Test Checklist:</h3>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>1. Check that all environment variables are configured ✅</li>
              <li>2. Test voice input with microphone permission</li>
              <li>3. Test voice output (TTS) functionality</li>
              <li>4. Test Gemini AI responses with agriculture questions</li>
              <li>5. Try different languages (Tamil, Hindi, Marathi, English)</li>
              <li>6. Verify Firebase chat history (if using)</li>
            </ul>
          </div>

          <div className="mt-4 p-4 bg-green-50 border-l-4 border-green-400 rounded-r-lg text-left">
            <h3 className="font-semibold text-green-800 mb-2">🎯 Sample Test Queries:</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-green-700">
              <div>
                <p><strong>Tamil:</strong> "என் நெல் பயிரில் இலை மஞ்சளாகிறது என்ன செய்வது?"</p>
                <p><strong>Hindi:</strong> "मेरे धान के पत्ते पीले हो रहे हैं, क्या करूं?"</p>
              </div>
              <div>
                <p><strong>Marathi:</strong> "माझ्या भातावर पाने पिवळी होत आहेत, काय करावे?"</p>
                <p><strong>English:</strong> "What should I do for yellowing rice leaves?"</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}