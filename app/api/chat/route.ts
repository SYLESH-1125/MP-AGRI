import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

interface QueryRequest {
  query: string;
  language: 'ta' | 'en' | 'hi' | 'mr';
  userType?: string;
  cropType?: string;
  landSize?: string;
  soilType?: string;
}

// Agriculture-focused system prompts for different languages
const AGRICULTURE_PROMPTS = {
  'en': `You are an expert agriculture assistant. Provide practical, actionable farming advice. 
Focus on: crop management, soil health, pest control, fertilizers, irrigation, and seasonal planning.
Always give specific, implementable solutions. Keep responses concise and farmer-friendly.`,
  
  'ta': `நீங்கள் ஒரு வேளாண் நிபுணர். நடைமுறை விவசாய ஆலோசனைகளை வழங்கவும்.
கவனம் செலுத்துங்கள்: பயிர் மேலாண்மை, மண் ஆரோக்கியம், பூச்சி கட்டுப்பாடு, உரங்கள், நீர்ப்பாசனம், பருவகால திட்டமிடல்.
எப்போதும் குறிப்பிட்ட, செயல்படுத்தக்கூடிய தீர்வுகளை கொடுங்கள். பதில்களை சுருக்கமாகவும் விவசாயிகளுக்கு ஏற்றதாகவும் வைத்திருங்கள்.`,
  
  'hi': `आप एक कृषि विशेषज्ञ हैं। व्यावहारिक, कार्यान्वित करने योग्य कृषि सलाह प्रदान करें।
फोकस करें: फसल प्रबंधन, मिट्टी स्वास्थ्य, कीट नियंत्रण, उर्वरक, सिंचाई, और मौसमी योजना पर।
हमेशा विशिष्ट, लागू करने योग्य समाधान दें। जवाब संक्षिप्त और किसान-अनुकूल रखें।`,
  
  'mr': `तुम्ही एक कृषी तज्ञ आहात. व्यावहारिक, कृती करण्यायोग्य शेती सल्ला द्या.
लक्ष केंद्रित करा: पीक व्यवस्थापन, माती आरोग्य, कीड नियंत्रण, खते, सिंचन, आणि हंगामी नियोजन.
नेहमी विशिष्ट, अंमलबजावणी करण्यायोग्य उपाय द्या. उत्तरे संक्षिप्त आणि शेतकरी-अनुकूल ठेवा।`
};

// Agriculture knowledge base for context
const AGRICULTURE_CONTEXT = {
  'crops': {
    'rice': {
      'en': 'Rice requires flooded fields, 4-6 months growing season. Plant during monsoon, harvest when golden.',
      'ta': 'நெல்லுக்கு வெள்ளம் நிறைந்த வயல்கள் தேவை, 4-6 மாத வளர்ச்சி காலம். பருவமழையில் நடவு, தங்க நிறமாக மாறும்போது அறுவடை.',
      'hi': 'चावल के लिए बाढ़ वाले खेत चाहिए, 4-6 महीने की बढ़ने की अवधि। मानसून में बुआई, सुनहरा होने पर कटाई।',
      'mr': 'भातासाठी पाण्याने भरलेली शेते लागतात, ४-६ महिन्यांचा वाढीचा काळ. पावसाळ्यात लागवड, सोनेरी होताना कापणी.'
    },
    'wheat': {
      'en': 'Wheat grows in temperate climates. Sow in October-November, harvest in March-April. Needs well-drained soil.',
      'ta': 'கோதுமை மிதமான காலநிலையில் வளரும். அக்டோபர்-நவம்பரில் விதைக்கவும், மார்ச்-ஏப்ரலில் அறுவடை. நல்ல வடிகால் மண் தேவை.',
      'hi': 'गेहूं समशीतोष्ण जलवायु में उगता है। अक्टूबर-नवंबर में बुआई, मार्च-अप्रैल में कटाई। अच्छी जल निकासी वाली मिट्टी चाहिए।',
      'mr': 'गहू समशीतोष्ण हवामानात वाढतो. ऑक्टोबर-नोव्हेंबरमध्ये पेरणी, मार्च-एप्रिलमध्ये कापणी. चांगला निचरा असणारी माती लागते.'
    }
  },
  'fertilizers': {
    'en': 'NPK ratio: Use 4:2:1 for most crops. Apply half at sowing, rest after 30-45 days.',
    'ta': 'NPK விகितम்: பெரும்பாலான பயிர்களுக்கு 4:2:1. பாதி விதைக்கும்போது, மீதம் 30-45 நாட்களுக்குப் பிறகு.',
    'hi': 'NPK अनुपात: अधिकांश फसलों के लिए 4:2:1। आधा बुआई के समय, बाकी 30-45 दिन बाद।',
    'mr': 'NPK गुणोत्तर: बहुतेक पिकांसाठी ४:२:१. अर्धे बियाण्याच्या वेळी, उर्वरित ३०-४५ दिवसांनंतर.'
  }
};

export async function POST(request: NextRequest) {
  try {
    const { query, language, userType, cropType, landSize, soilType }: QueryRequest = await request.json();

    if (!query) {
      return NextResponse.json(
        { success: false, error: 'Query is required' },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { success: false, error: 'Gemini API key not configured' },
        { status: 500 }
      );
    }

    // Get the model
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Build context-aware prompt
    const systemPrompt = AGRICULTURE_PROMPTS[language] || AGRICULTURE_PROMPTS['en'];
    
    // Add user context
    let contextInfo = '';
    if (cropType) contextInfo += `Crop: ${cropType}. `;
    if (soilType) contextInfo += `Soil: ${soilType}. `;
    if (landSize) contextInfo += `Land size: ${landSize}. `;
    if (userType) contextInfo += `User type: ${userType}. `;

    // Add relevant agriculture knowledge
    let knowledgeContext = '';
    if (cropType && AGRICULTURE_CONTEXT.crops[cropType as keyof typeof AGRICULTURE_CONTEXT.crops]) {
      const cropInfo = AGRICULTURE_CONTEXT.crops[cropType as keyof typeof AGRICULTURE_CONTEXT.crops];
      knowledgeContext += `Crop Info: ${cropInfo[language] || cropInfo['en']}. `;
    }

    // Build the complete prompt
    const fullPrompt = `${systemPrompt}

User Context: ${contextInfo}
Knowledge Base: ${knowledgeContext}${AGRICULTURE_CONTEXT.fertilizers[language] || AGRICULTURE_CONTEXT.fertilizers['en']}

User Question: ${query}

Please respond in ${language === 'en' ? 'English' : language === 'ta' ? 'Tamil' : language === 'hi' ? 'Hindi' : 'Marathi'} with practical, actionable farming advice. Keep it concise and farmer-friendly.`;

    const startTime = Date.now();
    
    // Generate response using Gemini
    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    const answer = response.text();

    const processingTime = Date.now() - startTime;

    // Format response similar to SIH structure
    return NextResponse.json({
      success: true,
      answer: answer,
      confidence: 0.95,
      processing_time_ms: processingTime,
      language: language,
      mode: "gemini_agriculture_assistant",
      model: "gemini-1.5-flash",
      user_context: {
        profile: userType,
        crop: cropType,
        land_size: landSize,
        soil_type: soilType
      },
      supported_crops: "All global crops supported including cereals, legumes, vegetables, fruits, cash crops"
    });

  } catch (error) {
    console.error('Gemini API error:', error);

    // Get the request body again for fallback
    const requestBody = await request.clone().json();
    const fallbackLanguage = requestBody.language || 'en';

    // Enhanced fallback with agriculture focus (similar to SIH)
    const practicalFallbacks: Record<string, string> = {
      'en': "I'm your comprehensive agriculture assistant for ALL crops worldwide. Ask me about: Cereals (rice, wheat, corn, barley), Legumes (soybeans, chickpeas, lentils), Vegetables (tomatoes, potatoes, onions), Fruits (apples, oranges, bananas), Cash crops (cotton, sugarcane, coffee). I provide soil, pest, fertilizer, and growing advice!",
      'ta': "நான் உலகளாவிய அனைத்து பயிர்களுக்கும் விரிவான வேளாண் உதவியாளர். என்னிடம் கேளுங்கள்: தானியங்கள், பருப்பு வகைகள், காய்கறிகள், பழங்கள், பணப்பயிர்கள் பற்றி.",
      'hi': "मैं दुनिया भर की सभी फसलों के लिए व्यापक कृषि सहायक हूं। मुझसे पूछें: अनाज, दालें, सब्जियां, फल, नकदी फसलों के बारे में।",
      'mr': "मी जगभरातील सर्व पिकांसाठी व्यापक कृषी सहाय्यक आहे. मला विचारा: धान्य, डाळी, भाज्या, फळे, नगदी पिकांबद्दल."
    };

    return NextResponse.json({
      success: false,
      answer: practicalFallbacks[fallbackLanguage] || practicalFallbacks['en'],
      confidence: 0.8,
      processing_time_ms: 0,
      language: fallbackLanguage,
      mode: "enhanced_fallback",
      model: "fallback_assistant",
      error: "Gemini API temporarily unavailable",
      fallback_used: true
    });
  }
}