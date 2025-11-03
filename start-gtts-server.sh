#!/bin/bash
# Setup and start gTTS server for AgriAssist

echo "🌾 Setting up AgriAssist gTTS Server..."

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.8 or higher."
    exit 1
fi

# Check if pip is installed
if ! command -v pip3 &> /dev/null; then
    echo "❌ pip3 is not installed. Please install pip3."
    exit 1
fi

echo "✅ Python 3 found: $(python3 --version)"

# Install dependencies
echo "📦 Installing Python dependencies..."
pip3 install -r requirements.txt

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully!"
else
    echo "❌ Failed to install dependencies."
    exit 1
fi

# Start the gTTS server
echo "🚀 Starting gTTS server..."
echo "📡 Server will be available at: http://localhost:5000"
echo "🌐 Supported languages: hi, ta, te, mr, gu, en"
echo ""
echo "🔄 To stop the server, press Ctrl+C"
echo ""

python3 gtts_server.py