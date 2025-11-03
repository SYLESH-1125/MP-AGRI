@echo off
REM Setup and start gTTS server for AgriAssist (Windows)

echo 🌾 Setting up AgriAssist gTTS Server...

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed. Please install Python 3.8 or higher.
    pause
    exit /b 1
)

echo ✅ Python found
python --version

REM Check if pip is installed
pip --version >nul 2>&1
if errorlevel 1 (
    echo ❌ pip is not installed. Please install pip.
    pause
    exit /b 1
)

REM Install dependencies
echo 📦 Installing Python dependencies...
pip install -r requirements.txt

if errorlevel 1 (
    echo ❌ Failed to install dependencies.
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully!

REM Start the gTTS server
echo 🚀 Starting gTTS server...
echo 📡 Server will be available at: http://localhost:5000
echo 🌐 Supported languages: hi, ta, te, mr, gu, en
echo.
echo 🔄 To stop the server, press Ctrl+C
echo.

python gtts_server.py

pause