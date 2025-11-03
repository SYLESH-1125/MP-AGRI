"use server"

import { GoogleGenerativeAI } from "@google/generative-ai"
import { enhancedSystemPrompts, enhancedTranslations } from "@/lib/enhanced-translations"

const genAI = new GoogleGenerativeAI("AIzaSyA5lEi4URZNpgX9V77payFL75wnh4Z1fyg")

const languageNames: Record<string, string> = {
  en: "English",
  ta: "Tamil",
  hi: "Hindi", 
  te: "Telugu",
  gu: "Gujarati",
  mr: "Marathi",
}

// Enhanced regional farming context
const regionalContext = {
  en: `Consider Indian farming conditions: monsoon patterns (June-September), Rabi (winter) and Kharif (summer) seasons, 
       traditional knowledge, organic methods, crop diversity, and local markets. Use farmer-friendly language.`,
  
  hi: `भारतीय खेती की परिस्थितियों को ध्यान में रखें: मानसून (जून-सितंबर), रबी-खरीफ फसलें, पारंपरिक ज्ञान, 
       जैविक तरीके, फसल विविधता। आसान हिंदी में बात करें जैसे गांव का कोई अनुभवी किसान बात करता है।`,
  
  ta: `இந்திய விவசாய நிலைமைகளை கவனத்தில் கொள்ளுங்கள்: மழைக்காலம் (ஜூன்-செப்டம்பர்), ரபி-கரீப் பருவங்கள், 
       பாரம்பரிய அறிவு, இயற்கை முறைகள். எளிய தமிழில் ஊர் பெரியவர் பேசுவது போல பேசுங்கள்।`,
  
  te: `భారతీయ వ్యవసాయ పరిస్థితులను పరిగణించండి: వర్షాకాలం (జూన్-సెప్టెంబర్), రబీ-ఖరీఫ్ పంటలు, 
       సాంప్రదాయ జ్ఞానం, సేంద్రీయ పద్ధతులు. అనుభవజ్ఞుడైన రైతు మాట్లాడినట్లు మాట్లాడండి।`,
  
  mr: `भारतीय शेतीची परिस्थिती लक्षात ठेवा: पावसाळा (जून-सप्टेंबर), रब्बी-खरीप हंगाम, पारंपरिक ज्ञान, 
       नैसर्गिक पद्धती. अनुभवी शेतकरी बोलतो तसे सोप्या मराठीत बोला।`,
  
  gu: `ભારતીય ખેતીની પરિસ્થિતિઓને ધ્યાનમાં રાખો: વરસાદ (જૂન-સપ્ટેમ્બર), રબી-ખરીફ પાકો, પરંપરાગત જ્ઞાન, 
       કુદરતી પદ્ધતિઓ. અનુભવી ખેડૂત બોલે તેવી સરળ ગુજરાતીમાં બોલો।`
}

// Function to detect farming context and get appropriate greeting
function getFarmingContext(message: string, language: string): string {
  const msg = message.toLowerCase();
  const terms = enhancedTranslations.agriculturalTerms[language as keyof typeof enhancedTranslations.agriculturalTerms];
  
  if (msg.includes('crop') || msg.includes('plant') || msg.includes('पौध') || msg.includes('பயிர்') || msg.includes('పంట')) {
    return terms?.cropIssue || terms?.greeting || '';
  }
  if (msg.includes('weather') || msg.includes('rain') || msg.includes('मौसम') || msg.includes('வானிலை') || msg.includes('వాతావరణం')) {
    return terms?.weatherConcern || '';
  }
  if (msg.includes('pest') || msg.includes('bug') || msg.includes('कीड़') || msg.includes('பூச்சி') || msg.includes('చీడ')) {
    return terms?.pestProblem || '';
  }
  
  return terms?.greeting || '';
}

export async function chatWithAI(message: string, language = "en"): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" })
    
    const languageName = languageNames[language] || "English"
    const systemPrompt = enhancedSystemPrompts[language as keyof typeof enhancedSystemPrompts] || enhancedSystemPrompts.en
    const context = regionalContext[language as keyof typeof regionalContext] || regionalContext.en
    const farmingGreeting = getFarmingContext(message, language)
    
    const enhancedPrompt = `${systemPrompt}

AGRICULTURAL CONTEXT: ${context}

CRITICAL LANGUAGE INSTRUCTION: Respond ONLY in ${languageName}. Do NOT use English or any other language. Every word must be in pure ${languageName}.

CONVERSATION STYLE GUIDELINES:
- Start responses with contextual greetings like: "${farmingGreeting}"
- Use local farming terminology and slang in ${languageName}
- Reference seasonal patterns, traditional knowledge in ${languageName}
- Give practical, field-tested advice in ${languageName}
- Speak like an experienced farmer neighbor in ${languageName}
- Use examples from Indian agriculture in ${languageName}
- Mention specific crops, farming practices common in India in ${languageName}

USER MESSAGE: ${message}

IMPORTANT: Your entire response must be in ${languageName} language only. NO English words at all!`

    const result = await model.generateContent(enhancedPrompt)
    const response = result.response
    let text = response.text()

    // Add contextual follow-up suggestions based on language
    const followUpSuggestions = {
      en: "\n\nNeed more help with crops, weather, or pests? Just ask, buddy!",
      hi: "\n\nऔर कुछ चाहिए फसल, मौसम या कीड़ों के बारे में? बस पूछो भाई!",
      ta: "\n\nபயிர், வானிலை या பூச்சி பத்தி ஏதாவது கேள்வி இருக்கா? கேளுங்க அண்ணா!",
      te: "\n\nపంట, వాతావరణం లేదా చీడపురుగుల గురించి ఇంకా ఏదైనా కావాలా? అడగండి అన్నా!",
      mr: "\n\nपीक, हवामान किंवा किड्यांबद्दल आणखी काही हवं का? विचारा भाऊ!",
      gu: "\n\nપાક, હવામાન કે કીડા વિશે વધુ મદદ જોઈએ? પૂછો ભાઈ!"
    }

    text += followUpSuggestions[language as keyof typeof followUpSuggestions] || followUpSuggestions.en

    return text
  } catch (error) {
    console.error("[v0] Error calling Gemini API:", error)

    // Enhanced fallback responses with local slang
    const fallbackResponses: Record<string, string> = {
      en: "Hey farmer! I'm having trouble connecting right now, but don't worry! Check your internet and try again. I'm here to help with your crops, irrigation, pest problems, or any farming questions you have!",
      ta: "அண்ணா! தற்போது கொஞ்சம் connection problem ஆ இருக்கு, ஆனா பரவாயில்லை! Internet check பண்ணி மீண்டும் try பண்ணுங்க. நான் இங்கதான் இருக்கேன் உங்க பயிர், நீர், பூச்சி எல்லாம் சொல்லிக்கொடுக்க!",
      hi: "अरे भाई! अभी connection में दिक्कत हो रही है, लेकिन चिंता मत करो! Internet देख के फिर से try करो। मैं यहीं हूं तुम्हारी फसल, पानी, कीड़े-मकोड़े सब कुछ के लिए!",
      te: "అన్నా! ప్రస్తుతం కనెక్షన్‌లో కొంచెం ప్రాబ్లెం ఉంది, కానీ టెన్షన్ అవ్వొద్దు! Internet చెక్ చేసి మళ్లీ ట్రై చేయండి. మీ పంట, నీళ్లు, చీడపురుగులు అన్నింటికీ నేను ఇక్కడే ఉన్నాను!",
      gu: "ભાઈ! હમણાં connection માં થોડી સમસ્યા છે, પણ ચિંતા ન કરો! Internet check કરીને ફરીથી try કરો. તમારા પાક, પાણી, કીડા બધાં માટે હું અહીં છું!",
      mr: "भाऊ! सध्या connection मध्ये थोडी अडचण आहे, पण काळजी करू नकोस! Internet बघून पुन्हा try कर. तुझ्या पिकां, पाण्या, किड्यां सगळ्यासाठी मी इथेच आहे!",
    }

    return fallbackResponses[language] || fallbackResponses.en
  }
}