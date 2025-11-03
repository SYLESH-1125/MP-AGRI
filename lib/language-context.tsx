"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type Language = "en" | "ta" | "hi" | "te" | "gu" | "mr"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en")

  useEffect(() => {
    // Load saved language from localStorage
    const savedLang = localStorage.getItem("agriassist-language") as Language
    if (savedLang) {
      setLanguageState(savedLang)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("agriassist-language", lang)
  }

  const t = (key: string): string => {
    const keys = key.split(".")
    let value: any = translations[language]

    for (const k of keys) {
      value = value?.[k]
    }

    return value || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider")
  }
  return context
}

// Translation dictionaries
const translations: Record<Language, any> = {
  en: {
    nav: {
      dashboard: "Dashboard",
      allCrops: "All Crops",
      cropRecommendation: "Crop Recommendation",
      diseaseDiagnosis: "Disease Diagnosis",
      weatherForecast: "Weather Forecast",
      marketPrices: "Market Prices",
      governmentSchemes: "Government Schemes",
      fertilizerShops: "Fertilizer Shops",
      farmerCommunity: "Farmer Community",
      aiAssistant: "AI Assistant",
      adminPanel: "Admin Panel",
      contactOfficer: "Contact Officer",
    },
    topNav: {
      english: "English",
      hindi: "हिंदी (Hindi)",
      tamil: "தமிழ் (Tamil)",
      telugu: "తెలుగు (Telugu)",
      gujarati: "ગુજરાતી (Gujarati)",
      marathi: "मराठी (Marathi)",
      notifications: "Notifications",
      settings: "Settings",
      accountSettings: "Account Settings",
      notificationPreferences: "Notification Preferences",
      languageRegion: "Language & Region",
      privacySecurity: "Privacy & Security",
      logout: "Logout",
    },
    dashboard: {
      welcome: "Welcome back",
      farmingChecklist: "Farming Checklist",
      todaysWeather: "Today's Weather",
      marketPrices: "Market Prices",
      quickActions: "Quick Actions",
      cropHealth: "Crop Health",
      upcomingTasks: "Upcoming Tasks",
    },
  },
  ta: {
    nav: {
      dashboard: "முகப்பு",
      allCrops: "அனைத்து பயிர்கள்",
      cropRecommendation: "பயிர் பரிந்துரை",
      diseaseDiagnosis: "நோய் கண்டறிதல்",
      weatherForecast: "வானிலை முன்னறிவிப்பு",
      marketPrices: "சந்தை விலைகள்",
      governmentSchemes: "அரசு திட்டங்கள்",
      fertilizerShops: "உர கடைகள்",
      farmerCommunity: "விவசாயி சமூகம்",
      aiAssistant: "AI உதவியாளர்",
      adminPanel: "நிர்வாக பேனல்",
      contactOfficer: "அதிகாரியை தொடர்பு கொள்ளுங்கள்",
    },
    topNav: {
      english: "English",
      hindi: "हिंदी (Hindi)",
      tamil: "தமிழ் (Tamil)",
      telugu: "తెలుగు (Telugu)",
      gujarati: "ગુજરાતી (Gujarati)",
      marathi: "मराठी (Marathi)",
      notifications: "அறிவிப்புகள்",
      settings: "அமைப்புகள்",
      accountSettings: "கணக்கு அமைப்புகள்",
      notificationPreferences: "அறிவிப்பு விருப்பத்தேர்வுகள்",
      languageRegion: "மொழி மற்றும் பகுதி",
      privacySecurity: "தனியுரிமை மற்றும் பாதுகாப்பு",
      logout: "வெளியேறு",
    },
    dashboard: {
      welcome: "மீண்டும் வரவேற்கிறோம்",
      farmingChecklist: "விவசாய சரிபார்ப்பு பட்டியல்",
      todaysWeather: "இன்றைய வானிலை",
      marketPrices: "சந்தை விலைகள்",
      quickActions: "விரைவு செயல்கள்",
      cropHealth: "பயிர் ஆரோக்கியம்",
      upcomingTasks: "வரவிருக்கும் பணிகள்",
    },
  },
  hi: {
    nav: {
      dashboard: "डैशबोर्ड",
      allCrops: "सभी फसलें",
      cropRecommendation: "फसल सिफारिश",
      diseaseDiagnosis: "रोग निदान",
      weatherForecast: "मौसम पूर्वानुमान",
      marketPrices: "बाजार मूल्य",
      governmentSchemes: "सरकारी योजनाएं",
      fertilizerShops: "उर्वरक दुकानें",
      farmerCommunity: "किसान समुदाय",
      aiAssistant: "AI सहायक",
      adminPanel: "व्यवस्थापक पैनल",
      contactOfficer: "अधिकारी से संपर्क करें",
    },
    topNav: {
      english: "English",
      hindi: "हिंदी (Hindi)",
      tamil: "தமிழ் (Tamil)",
      telugu: "తెలుగు (Telugu)",
      gujarati: "ગુજરાતી (Gujarati)",
      marathi: "मराठी (Marathi)",
      notifications: "सूचनाएं",
      settings: "सेटिंग्स",
      accountSettings: "खाता सेटिंग्स",
      notificationPreferences: "सूचना प्राथमिकताएं",
      languageRegion: "भाषा और क्षेत्र",
      privacySecurity: "गोपनीयता और सुरक्षा",
      logout: "लॉग आउट",
    },
    dashboard: {
      welcome: "वापसी पर स्वागत है",
      farmingChecklist: "खेती चेकलिस्ट",
      todaysWeather: "आज का मौसम",
      marketPrices: "बाजार मूल्य",
      quickActions: "त्वरित कार्य",
      cropHealth: "फसल स्वास्थ्य",
      upcomingTasks: "आगामी कार्य",
    },
  },
  te: {
    nav: {
      dashboard: "డాష్‌బోర్డ్",
      allCrops: "అన్ని పంటలు",
      cropRecommendation: "పంట సిఫార్సు",
      diseaseDiagnosis: "వ్యాధి నిర్ధారణ",
      weatherForecast: "వాతావరణ సూచన",
      marketPrices: "మార్కెట్ ధరలు",
      governmentSchemes: "ప్రభుత్వ పథకాలు",
      fertilizerShops: "ఎరువుల దుకాణాలు",
      farmerCommunity: "రైతు సంఘం",
      aiAssistant: "AI సహాయకుడు",
      adminPanel: "నిర్వాహక ప్యానెల్",
      contactOfficer: "అధికారిని సంప్రదించండి",
    },
    topNav: {
      english: "English",
      hindi: "हिंदी (Hindi)",
      tamil: "தமிழ் (Tamil)",
      telugu: "తెలుగు (Telugu)",
      gujarati: "ગુજરાતી (Gujarati)",
      marathi: "मराठी (Marathi)",
      notifications: "నోటిఫికేషన్లు",
      settings: "సెట్టింగ్‌లు",
      accountSettings: "ఖాతా సెట్టింగ్‌లు",
      notificationPreferences: "నోటిఫికేషన్ ప్రాధాన్యతలు",
      languageRegion: "భాష మరియు ప్రాంతం",
      privacySecurity: "గోప్యత మరియు భద్రత",
      logout: "లాగ్ అవుట్",
    },
    dashboard: {
      welcome: "తిరిగి స్వాగతం",
      farmingChecklist: "వ్యవసాయ తనిఖీ జాబితా",
      todaysWeather: "నేటి వాతావరణం",
      marketPrices: "మార్కెట్ ధరలు",
      quickActions: "త్వరిత చర్యలు",
      cropHealth: "పంట ఆరోగ్యం",
      upcomingTasks: "రాబోయే పనులు",
    },
  },
  gu: {
    nav: {
      dashboard: "ડેશબોર્ડ",
      allCrops: "બધા પાકો",
      cropRecommendation: "પાક ભલામણ",
      diseaseDiagnosis: "રોગ નિદાન",
      weatherForecast: "હવામાન આગાહી",
      marketPrices: "બજાર ભાવ",
      governmentSchemes: "સરકારી યોજનાઓ",
      fertilizerShops: "ખાતર દુકાનો",
      farmerCommunity: "ખેડૂત સમુદાય",
      aiAssistant: "AI સહાયક",
      adminPanel: "એડમિન પેનલ",
      contactOfficer: "અધિકારીનો સંપર્ક કરો",
    },
    topNav: {
      english: "English",
      hindi: "हिंदी (Hindi)",
      tamil: "தமிழ் (Tamil)",
      telugu: "తెలుగు (Telugu)",
      gujarati: "ગુજરાતી (Gujarati)",
      marathi: "मराठी (Marathi)",
      notifications: "સૂચનાઓ",
      settings: "સેટિંગ્સ",
      accountSettings: "એકાઉન્ટ સેટિંગ્સ",
      notificationPreferences: "સૂચના પસંદગીઓ",
      languageRegion: "ભાષા અને પ્રદેશ",
      privacySecurity: "ગોપનીયતા અને સુરક્ષા",
      logout: "લૉગ આઉટ",
    },
    dashboard: {
      welcome: "પાછા સ્વાગત છે",
      farmingChecklist: "ખેતી ચેકલિસ્ટ",
      todaysWeather: "આજનું હવામાન",
      marketPrices: "બજાર ભાવ",
      quickActions: "ઝડપી ક્રિયાઓ",
      cropHealth: "પાક આરોગ્ય",
      upcomingTasks: "આગામી કાર્યો",
    },
  },
  mr: {
    nav: {
      dashboard: "डॅशबोर्ड",
      allCrops: "सर्व पिके",
      cropRecommendation: "पीक शिफारस",
      diseaseDiagnosis: "रोग निदान",
      weatherForecast: "हवामान अंदाज",
      marketPrices: "बाजार भाव",
      governmentSchemes: "सरकारी योजना",
      fertilizerShops: "खत दुकाने",
      farmerCommunity: "शेतकरी समुदाय",
      aiAssistant: "AI सहाय्यक",
      adminPanel: "प्रशासक पॅनेल",
      contactOfficer: "अधिकाऱ्याशी संपर्क साधा",
    },
    topNav: {
      english: "English",
      hindi: "हिंदी (Hindi)",
      tamil: "தமிழ் (Tamil)",
      telugu: "తెలుగు (Telugu)",
      gujarati: "ગુજરાતી (Gujarati)",
      marathi: "मराठी (Marathi)",
      notifications: "सूचना",
      settings: "सेटिंग्ज",
      accountSettings: "खाते सेटिंग्ज",
      notificationPreferences: "सूचना प्राधान्ये",
      languageRegion: "भाषा आणि प्रदेश",
      privacySecurity: "गोपनीयता आणि सुरक्षा",
      logout: "लॉग आउट",
    },
    dashboard: {
      welcome: "परत स्वागत आहे",
      farmingChecklist: "शेती चेकलिस्ट",
      todaysWeather: "आजचे हवामान",
      marketPrices: "बाजार भाव",
      quickActions: "जलद क्रिया",
      cropHealth: "पीक आरोग्य",
      upcomingTasks: "आगामी कार्ये",
    },
  },
}