"use client"

import { useState, useMemo } from "react"
import { Search, Filter, ExternalLink, CheckCircle2, AlertCircle, Star, Sprout, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

interface Scheme {
  id: number
  state: string
  scheme_name: string
  about: string
  eligibility: string
  link: string
  relevant_crops: string[]
}

const schemes: Scheme[] = [
  // HARYANA
  {
    id: 1,
    state: "HARYANA",
    scheme_name: "Meri Fasal Mera Byora (MFMB)",
    about:
      "The scheme aims to provide affordable and reliable electricity connections to farmers for irrigation purposes. It helps reduce their reliance on diesel pumps, lowers irrigation costs, and increases agricultural productivity.",
    eligibility: "farmers in Haryana; mandatory for accessing various state and central schemes",
    link: "https://mfmb.haryana.gov.in",
    relevant_crops: ["All Crops"],
  },
  {
    id: 2,
    state: "HARYANA",
    scheme_name: "Krishi Yantra Anudan Yojana (Farm Mechanization)",
    about:
      "The primary goal of this scheme is to enhance agricultural productivity and efficiency by facilitating access to advanced machinery, thereby reducing labor costs and improving crop yields.",
    eligibility: "Farmers registered on MFMB; subsidy for purchasing farm machinery",
    link: "https://agriharyana.gov.in/MechCRMScheme",
    relevant_crops: ["All Crops"],
  },
  {
    id: 3,
    state: "HARYANA",
    scheme_name: "Crop Residue Management (CRM) Scheme",
    about:
      "The CRM Scheme aims to reduce crop residue burning by promoting sustainable and eco-friendly management of agricultural residues. This helps in controlling air pollution and improves soil health.",
    eligibility: "Farmers; subsidy for machinery to manage crop residue",
    link: "https://agriharyana.gov.in/MechCRMScheme",
    relevant_crops: ["Rice", "Wheat", "All Crops"],
  },
  {
    id: 4,
    state: "HARYANA",
    scheme_name: "Haryana State Seed Development Corporation (HSDC)",
    about:
      "The Haryana State Seed Development Corporation (HSDC) is to produce, procure, and supply high-quality certified seeds to farmers in Haryana to improve crop yield and ensure food security.",
    eligibility: "Farmers; subsidy for purchasing certified seeds",
    link: "https://hsdc.haryana.gov.in",
    relevant_crops: ["Rice", "Wheat", "Vegetables", "All Crops"],
  },
  {
    id: 5,
    state: "HARYANA",
    scheme_name: "Haryana State Agricultural Marketing Board (HSAMB)",
    about:
      "The main objective of the Haryana State Agricultural Marketing Board (HSAMB) is to develop and manage modern agricultural markets for efficient, transparent, and regulated trading of farmers' produce.",
    eligibility: "Farmers; provides marketing support and infrastructure",
    link: "https://hsamb.org.in",
    relevant_crops: ["All Crops"],
  },
  {
    id: 6,
    state: "HARYANA",
    scheme_name: "Haryana State Horticulture Development Agency (HSDA)",
    about:
      "The primary objective of the Haryana State Horticulture Development Agency (HSDA) is to promote and develop horticulture in the state by implementing various schemes and programs aimed at enhancing the production and productivity of horticultural crops.",
    eligibility: "Horticulture farmers; subsidy for horticultural development",
    link: "https://hortharyana.gov.in",
    relevant_crops: ["Vegetables", "Fruits"],
  },
  // BIHAR
  {
    id: 7,
    state: "BIHAR",
    scheme_name: "Krishi Input Subsidy Scheme",
    about:
      "To provide financial relief to farmers for crop losses caused by natural calamities such as droughts, floods, or unseasonal rain to compensate for input costs and support their economic stability.",
    eligibility: "Farmers affected by natural calamities; requires registration on the Bihar Agriculture Portal",
    link: "https://agriculture.vikaspedia.in",
    relevant_crops: ["All Crops"],
  },
  {
    id: 8,
    state: "BIHAR",
    scheme_name: "Mukhyamantri Bagwani Mission",
    about:
      "The main objective of the Mukhyamantri Bagwani Mission is to promote integrated horticultural development across the state by providing farmers with substantial subsidies (up to 50%), as well as inputs like free nursery plants, seeds, and organic fertilizer kits.",
    eligibility: "Farmers cultivating anjeer (fig); subsidies for up to 10 acres",
    link: "https://myscheme.gov.in",
    relevant_crops: ["Fruits", "Vegetables"],
  },
  {
    id: 9,
    state: "BIHAR",
    scheme_name: "Bihar Rajya Fasal Sahayata Yojna (BRFSY)",
    about:
      "The main objective of the Bihar Rajya Fasal Sahayata Yojana (BRFSY) is to provide financial assistance to farmers who suffer crop losses due to natural calamities, ensuring their economic stability and encouraging continued agricultural activities.",
    eligibility: "Farmers cultivating notified crops; provides assistance for crop loss due to natural calamities",
    link: "https://myscheme.gov.in",
    relevant_crops: ["Rice", "Wheat", "Pulses", "All Crops"],
  },
  {
    id: 10,
    state: "BIHAR",
    scheme_name: "Bihar Agri Investment Promotion Policy (BAIPP)",
    about:
      "The primary goal of BAIPP is to promote investment in agro-processing and value addition in Bihar, focusing on sectors such as makhana, honey, fruits and vegetables, maize, seeds, medicinal plants, and tea.",
    eligibility:
      "Entrepreneurs and farmer-based companies investing in agriculture and allied sectors; capital subsidies available",
    link: "https://horticulture.bihar.gov.in",
    relevant_crops: ["Vegetables", "Fruits", "Maize"],
  },
  {
    id: 11,
    state: "BIHAR",
    scheme_name: "Seed Spices Scheme",
    about:
      "The Seed Spices Scheme is an initiative by the Government of India to enhance the production and quality of seed spices. This scheme focuses on crops like coriander, cumin, fennel, fenugreek, and dill.",
    eligibility: "Farmers cultivating seed spices; aims to promote quality seed production",
    link: "https://khetivyapar.com",
    relevant_crops: ["Spices"],
  },
  {
    id: 12,
    state: "BIHAR",
    scheme_name: "Mukhyamantri Krishi Vidyut Sambandh Yojana",
    about: "Farmers in North Bihar; offers free electricity connections and up to 92% subsidies on tariffs",
    eligibility: "Farmers in North Bihar; offers free electricity connections and up to 92% subsidies on tariffs",
    link: "https://timesofindia.indiatimes.com",
    relevant_crops: ["All Crops"],
  },
  // UTTAR PRADESH
  {
    id: 13,
    state: "UTTAR PRADESH",
    scheme_name: "Zero Budget Natural Farming (ZBNF)",
    about:
      "To minimize dependency on external agricultural inputs (like synthetic fertilizers and pesticides) by using on-farm, natural resources thereby reducing costs, breaking the cycle of farmer indebtedness, improving soil health, and promoting sustainable, eco-friendly farming",
    eligibility: "Farmers willing to adopt natural, chemical-free farming. Supported by UP government and NGOs",
    link: "https://www.myscheme.gov.in/schemes/zbnf",
    relevant_crops: ["All Crops"],
  },
  {
    id: 14,
    state: "UTTAR PRADESH",
    scheme_name: "UP State Agriculture Department - Organic Farming Promotion",
    about:
      "The primary goal of the Uttar Pradesh State Agriculture Department is to accelerate agricultural growth and enhance crop production and productivity, thereby improving the economic status and quality of life for farmers.",
    eligibility: "Farmers opting for organic agriculture. Supported through subsidies and training",
    link: "https://upagriculture.com",
    relevant_crops: ["All Crops"],
  },
  // MADHYA PRADESH
  {
    id: 15,
    state: "MADHYA PRADESH",
    scheme_name: "Mukhyamantri Krishak Kalyan Yojana",
    about:
      "The Mukhyamantri Krishak Kalyan Yojana is a welfare initiative launched by the Government of Madhya Pradesh to provide financial assistance to farmers and their families in the event of accidents during agricultural activities.",
    eligibility: "Farmers in MP; provides direct financial assistance to supplement income",
    link: "https://agriportal.mp.gov.in",
    relevant_crops: ["All Crops"],
  },
  {
    id: 16,
    state: "MADHYA PRADESH",
    scheme_name: "Mukhya Mantri Krishak Unnati Yojana",
    about:
      "The Mukhyamantri Krishak Unnati Yojana is a flagship agricultural welfare initiative to enhance farmers' income, promote crop diversification, and support sustainable farming practices",
    eligibility: "Farmers adopting crop diversification; incentives provided",
    link: "https://prsindia.org",
    relevant_crops: ["All Crops"],
  },
  {
    id: 17,
    state: "MADHYA PRADESH",
    scheme_name: "Bhavantar Bhugtan Yojana",
    about:
      "The Bhavantar Bhugtan Yojana (Price Difference Payment Scheme) aims to protect farmers from market price fluctuations by compensating them when the sale price of their crops falls below the Minimum Support Price (MSP).",
    eligibility: "Farmers facing price fluctuations; compensates difference between MSP and market price",
    link: "https://en.wikipedia.org/wiki/Bhavantar_Bhugtan_Yojana",
    relevant_crops: ["All Crops"],
  },
  {
    id: 18,
    state: "MADHYA PRADESH",
    scheme_name: "Fal Podharopan Yojana",
    about:
      "The Fal Podharopan Yojana (Fruit Plantation Scheme) is an initiative by the Government of Madhya Pradesh, aiming to promote fruit cultivation and enhance farmers' income through subsidies on fruit sapling plantation.",
    eligibility: "Farmers planting fruit saplings; 40-50% subsidy over 3 years",
    link: "https://myscheme.gov.in",
    relevant_crops: ["Fruits"],
  },
  {
    id: 19,
    state: "MADHYA PRADESH",
    scheme_name: "Surya Mitra Krishi Feeder Scheme",
    about:
      "The Surya Mitra Krishi Feeder Yojana is a transformative initiative by the Government of Madhya Pradesh, aiming to solarize agricultural feeders and empower farmers as energy producers.",
    eligibility: "Farmers with land near substations; setting up solar power plants",
    link: "https://energy.economictimes.indiatimes.com",
    relevant_crops: ["All Crops"],
  },
  {
    id: 20,
    state: "MADHYA PRADESH",
    scheme_name: "Mukhya Mantri Krishi Sinchai Yojana",
    about:
      "The Mukhya Mantri Krishi Sinchai Yojana is a state-level initiative designed to enhance irrigation facilities for farmers through subsidies on various irrigation equipment.",
    eligibility: "Farmers; expanding irrigation facilities",
    link: "https://agriportal.mp.gov.in",
    relevant_crops: ["All Crops"],
  },
  {
    id: 21,
    state: "MADHYA PRADESH",
    scheme_name: "Gomukh Reservoir Irrigation Project",
    about:
      "The Gomukh Reservoir Irrigation Project is a significant water infrastructure initiative to enhance irrigation facilities in the Jabalpur and Mandla districts.",
    eligibility: "Farmers in Jabalpur and Mandla; irrigation facility expansion",
    link: "https://timesofindia.indiatimes.com",
    relevant_crops: ["All Crops"],
  },
  {
    id: 22,
    state: "MADHYA PRADESH",
    scheme_name: "Jal Ganga Samvardhan Abhiyan",
    about:
      "The Jal Ganga Samvardhan Abhiyan is a water conservation and management initiative aimed at improving water resources, promoting sustainable water use, and enhancing irrigation facilities in rural areas.",
    eligibility: "Farmers and communities involved in water conservation",
    link: "https://timesofindia.indiatimes.com",
    relevant_crops: ["All Crops"],
  },
  // WEST BENGAL
  {
    id: 23,
    state: "WEST BENGAL",
    scheme_name: "West Bengal Krishak Bandhu Scheme",
    about:
      "The West Bengal Krishak Bandhu Scheme is a comprehensive welfare initiative launched by the state government to support farmers through financial assistance and social security measures.",
    eligibility: "Small and marginal farmers; financial assistance for crop production",
    link: "https://krishakbandhu.net",
    relevant_crops: ["All Crops"],
  },
  {
    id: 24,
    state: "WEST BENGAL",
    scheme_name: "West Bengal Organic Farming Scheme",
    about:
      "The West Bengal Organic Farming Scheme is a comprehensive initiative by the state government aimed at promoting sustainable agriculture through organic practices, enhancing farmers' income, and ensuring food security.",
    eligibility: "Farmers opting for organic farming; subsidies and training provided",
    link: "https://wbagrimarketingboard.in",
    relevant_crops: ["All Crops"],
  },
  {
    id: 25,
    state: "WEST BENGAL",
    scheme_name: "Fishery Development Scheme",
    about:
      "The Fishery Development Scheme primarily implemented through the Pradhan Mantri Matsya Sampada Yojana (PMMSY) aims to sustainably boost fish production, modernize the value chain with improved infrastructure and technology.",
    eligibility: "Fish farmers; subsidies and infrastructure support",
    link: "https://wbfisheries.gov.in",
    relevant_crops: ["Fisheries"],
  },
  // PUNJAB
  {
    id: 26,
    state: "PUNJAB",
    scheme_name: "Chief Minister Kisan Card",
    about:
      "Provide financial support to small and marginal farmers, especially those not covered by PM-Kisan. Enhance agricultural productivity and livelihood security.",
    eligibility: "All farmers in Punjab",
    link: "https://agripunjab.gov.pk",
    relevant_crops: ["All Crops"],
  },
  {
    id: 27,
    state: "PUNJAB",
    scheme_name: "Chief Minister Green Tractor Scheme",
    about:
      "The Chief Minister Green Tractor Scheme is a flagship initiative by the Punjab government aimed at modernizing agriculture by providing subsidized tractors to farmers",
    eligibility: "Farmers owning 65 HP or more tractors; provides subsidies for purchasing new tractors",
    link: "https://agripunjab.gov.pk",
    relevant_crops: ["All Crops"],
  },
  {
    id: 28,
    state: "PUNJAB",
    scheme_name: "Solarization of Agricultural Tubewells",
    about:
      "The solarization of agricultural tubewells is a transformative initiative aimed at reducing farmers' dependence on conventional energy sources, thereby lowering operational costs and promoting sustainable farming practices.",
    eligibility:
      "Farmers owning a minimum of 1 acre of land in Punjab; aims to reduce electricity consumption by promoting solar-powered tubewells",
    link: "https://punjab.gov.pk",
    relevant_crops: ["All Crops"],
  },
  {
    id: 29,
    state: "PUNJAB",
    scheme_name: "Farm-Level Implements Subsidy Scheme",
    about:
      "The Farm-Level Implements Subsidy Scheme is a government initiative aimed at promoting agricultural mechanization by providing financial assistance to farmers for purchasing modern farming equipment.",
    eligibility: "Farmers owning tractors of 65 HP or more; provides subsidies for purchasing farm implements",
    link: "https://agripunjab.gov.pk",
    relevant_crops: ["All Crops"],
  },
  {
    id: 30,
    state: "PUNJAB",
    scheme_name: "Internship Scheme for Agricultural Graduates",
    about:
      "The Internship Scheme for Agricultural Graduates in India encompasses various programs designed to provide practical experience, enhance employability, and foster entrepreneurship among young professionals in the agriculture sector",
    eligibility: "Agricultural graduates; offers practical training and exposure in the agriculture sector",
    link: "https://agripunjab.gov.pk",
    relevant_crops: ["All Crops"],
  },
  {
    id: 31,
    state: "PUNJAB",
    scheme_name: "Interest-Free Loan Scheme for Modern Agriculture",
    about:
      "The Interest-Free Loan Scheme for Modern Agriculture is a government initiative aimed at providing farmers with financial support to adopt advanced agricultural practices, thereby enhancing productivity and sustainability.",
    eligibility:
      "Small and medium-scale farmers; provides interest-free loans up to ₹30 lakh for purchasing modern agricultural machinery",
    link: "https://balochistan.org.pk",
    relevant_crops: ["All Crops"],
  },
  {
    id: 32,
    state: "PUNJAB",
    scheme_name: "Dairy Development Scheme",
    about:
      "The Dairy Development Scheme in India encompasses initiatives like the National Programme for Dairy Development (NPDD), Dairy Entrepreneurship Development Scheme (DEDS), and Dairy Processing & Infrastructure Development Fund (DIDF).",
    eligibility:
      "Farmers in Punjab; aims to develop the dairy sector by providing financial assistance for dairy farming",
    link: "https://apnikheti.com",
    relevant_crops: ["Dairy"],
  },
  {
    id: 33,
    state: "PUNJAB",
    scheme_name: "Farm Tourism Scheme",
    about:
      "The Farm Tourism Scheme is an initiative by the Government of India to promote rural and agro-tourism by encouraging farm owners to offer their properties as tourist destinations.",
    eligibility:
      "Owners of agricultural properties in Punjab; promotes farm tourism as an alternative source of income",
    link: "https://myscheme.gov.in",
    relevant_crops: ["All Crops"],
  },
  // CENTRAL GOVERNMENT SCHEMES
  {
    id: 34,
    state: "CENTRAL GOVERNMENT",
    scheme_name: "PM-KISAN Samman Nidhi",
    about:
      "The Pradhan Mantri Kisan Samman Nidhi (PM-KISAN) is a central government scheme in India that provides direct income support to small and marginal farmers to help them with agricultural needs and household expenses.",
    eligibility:
      "Indian citizen; Land-owning farmer with cultivable land; Aadhaar-linked bank account; Excludes high-income earners and institutional landholders.",
    link: "https://pmkisan.gov.in/",
    relevant_crops: ["All Crops"],
  },
  {
    id: 35,
    state: "CENTRAL GOVERNMENT",
    scheme_name: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    about:
      "To provide affordable crop insurance so that farmers are financially protected against natural calamities (drought, flood, cyclone, hailstorm, etc.), pests and diseases, and other unforeseen events that reduce yield",
    eligibility:
      "Cultivating notified crops in a notified area; Enrollment before cut-off date; Aadhaar & bank account required",
    link: "https://pmfby.gov.in/",
    relevant_crops: ["Rice", "Wheat", "Cotton", "Sugarcane", "All Crops"],
  },
  {
    id: 36,
    state: "CENTRAL GOVERNMENT",
    scheme_name: "Kisan Credit Card (KCC)",
    about:
      "To provide farmers with timely and affordable credit for their cultivation needs, post-harvest expenses, and other agricultural requirements, without depending on costly informal loans.",
    eligibility:
      "Indian farmer engaged in agriculture, fisheries, or animal husbandry; Cultivable land or proof of farming activity; Aadhaar & bank account required.",
    link: "https://pmkisan.gov.in/",
    relevant_crops: ["All Crops"],
  },
  {
    id: 37,
    state: "CENTRAL GOVERNMENT",
    scheme_name: "Soil Health Card Scheme",
    about:
      "The objective of the Soil Health Card (SHC) Scheme is to promote soil management practices that increase agricultural productivity in a sustainable way by providing farmers with a detailed report on the health of their soil.",
    eligibility:
      "Any farmer cultivating crops in India; Must submit soil samples; Aadhaar & land ownership/tenancy proof.",
    link: "https://soilhealth.dac.gov.in",
    relevant_crops: ["All Crops"],
  },
  {
    id: 38,
    state: "CENTRAL GOVERNMENT",
    scheme_name: "PM Krishi Sinchai Yojana (PMKSY)",
    about:
      "The objective of the Pradhan Mantri Krishi Sinchai Yojana (PMKSY) is to improve water use efficiency in agriculture and ensure Har Khet Ko Pani (water to every farm).",
    eligibility:
      "Indian farmer; Land ownership proof; Area must be under notified irrigation project; Aadhaar required.",
    link: "https://pmksy.gov.in/",
    relevant_crops: ["All Crops"],
  },
  {
    id: 39,
    state: "CENTRAL GOVERNMENT",
    scheme_name: "National Agriculture Market (e-NAM)",
    about:
      "The objective of the National Agriculture Market (e-NAM) is to create a unified online trading platform for agricultural commodities across India.",
    eligibility: "Farmer/trader/FPO; Aadhaar, bank account, and proof of agricultural produce for sale.",
    link: "https://enam.gov.in/",
    relevant_crops: ["All Crops"],
  },
  {
    id: 40,
    state: "CENTRAL GOVERNMENT",
    scheme_name: "Rashtriya Krishi Vikas Yojana (RKVY)",
    about:
      "The objective of the Rashtriya Krishi Vikas Yojana (RKVY) is to promote holistic agricultural development by providing states with flexible funds to plan and implement need-based agricultural projects.",
    eligibility:
      "Farmer involved in agriculture or allied activities; Selection through state nodal agency; Aadhaar required.",
    link: "https://rkvy.nic.in/",
    relevant_crops: ["All Crops"],
  },
  {
    id: 41,
    state: "CENTRAL GOVERNMENT",
    scheme_name: "Dairy Entrepreneurship Development Scheme (DEDS)",
    about:
      "The objective of the Dairy Entrepreneurship Development Scheme (DEDS) is to promote self-employment in the dairy sector and modernize dairy farming.",
    eligibility: "Farmer/entrepreneur; Engaged or planning to engage in dairy farming; Land & shed proof.",
    link: "https://www.nabard.org",
    relevant_crops: ["Dairy"],
  },
  {
    id: 42,
    state: "CENTRAL GOVERNMENT",
    scheme_name: "PM Formalisation of Micro Food Processing Enterprises (PM-FME)",
    about:
      "The objective of the PM Formalisation of Micro Food Processing Enterprises (PM-FME) Scheme is to support unorganized micro food processing units in becoming competitive, sustainable, and formally registered businesses.",
    eligibility: "Farmer/entrepreneur; Involved in food processing; Aadhaar & business plan required.",
    link: "https://www.india.gov.in/pm-formalisation-micro-food-processing-enterprises-pmfme-scheme",
    relevant_crops: ["All Crops"],
  },
  // TAMIL NADU
  {
    id: 43,
    state: "TAMIL NADU",
    scheme_name: "Uzhavar Sandhai",
    about:
      "The objective of the Uzhavar Sandhai (Farmers Market) Scheme is to provide a direct marketing platform for farmers to sell their produce to consumers without middlemen.",
    eligibility:
      "Tamil Nadu resident; Registered farmer; Proof of agricultural produce for direct sale; Aadhaar required.",
    link: "https://grains.tn.gov.in/",
    relevant_crops: ["All Crops"],
  },
  {
    id: 44,
    state: "TAMIL NADU",
    scheme_name: "Free Electricity for Farmers",
    about:
      "The objective of the Free Electricity for Farmers Scheme is to reduce irrigation costs and support farmers livelihoods by providing free or subsidized power for agricultural pump sets.",
    eligibility:
      "Tamil Nadu resident; Land ownership/tenancy proof; Agricultural electricity connection in farmers name.",
    link: "https://www.tnebltd.gov.in/",
    relevant_crops: ["All Crops"],
  },
  {
    id: 45,
    state: "TAMIL NADU",
    scheme_name: "Kuruvai Cultivation Package",
    about:
      "The objective of the Kuruvai Cultivation Package is to support paddy farmers during the short-term Kuruvai season by providing inputs, irrigation assistance, and subsidies.",
    eligibility:
      "TN resident; Landholding in delta districts; Engaged in Kuruvai paddy cultivation; Aadhaar & bank account.",
    link: "https://tnagrisnet.tn.gov.in",
    relevant_crops: ["Rice"],
  },
  {
    id: 46,
    state: "TAMIL NADU",
    scheme_name: "Tamil Nadu Chief Ministers Solar Powered Pump Set Scheme",
    about:
      "The scheme aims to ensure that farmers have reliable electricity for irrigation by installing standalone (off-grid) solar-powered pump sets, thereby reducing their dependency on conventional power or diesel-driven irrigation systems",
    eligibility: "TN resident; Farmer with cultivable land; Existing well or borewell; Aadhaar required.",
    link: "https://aed.tn.gov.in",
    relevant_crops: ["All Crops"],
  },
  {
    id: 47,
    state: "TAMIL NADU",
    scheme_name: "Micro Irrigation Scheme (State Component)",
    about:
      "The main objective of the Micro Irrigation Scheme (State Component) is to promote efficient water use in agriculture by encouraging farmers to adopt drip and sprinkler irrigation systems.",
    eligibility:
      "TN farmer; Landholding proof; Cultivating horticulture or cash crops; Aadhaar & bank account required.",
    link: "https://pmksy.nic.in/pmksysub/PMKSY/Login-tn.aspx",
    relevant_crops: ["Vegetables", "Fruits", "All Crops"],
  },
  {
    id: 48,
    state: "TAMIL NADU",
    scheme_name: "Special Subsidy for Millets Cultivation",
    about:
      "The main objective of the Special Subsidy for Millets Cultivation is to encourage farmers to grow millets by providing financial assistance for seeds, inputs, and other cultivation needs.",
    eligibility: "TN farmer; Landholding proof; Engaged in millet farming; Aadhaar required.",
    link: "https://www.tnagrisnet.tn.gov.in/esevai/",
    relevant_crops: ["Millets"],
  },
  {
    id: 49,
    state: "TAMIL NADU",
    scheme_name: "State Crop Insurance Scheme",
    about:
      "The main objective of the State Crop Insurance Scheme is to provide financial protection to farmers against crop loss or damage caused by natural calamities, pests, and diseases.",
    eligibility:
      "TN farmer (owner/tenant/sharecropper); Cultivating notified crops in notified area; Aadhaar & bank account.",
    link: "https://www.tnagrisnet.tn.gov.in/people_app_demo/bene",
    relevant_crops: ["All Crops"],
  },
  {
    id: 50,
    state: "TAMIL NADU",
    scheme_name: "TN Integrated Farming System Scheme",
    about:
      "The main objective of the Tamil Nadu Integrated Farming System (IFS) Scheme is to increase farmers income and ensure year-round livelihood security by integrating crop cultivation with allied activities.",
    eligibility:
      "TN resident; Small or marginal farmer; Willingness to adopt integrated farming practices; Aadhaar required.",
    link: "https://agri.tn.gov.in",
    relevant_crops: ["All Crops"],
  },
  {
    id: 51,
    state: "TAMIL NADU",
    scheme_name: "Summer Ploughing Scheme",
    about:
      "The main objective of the Summer Ploughing Scheme is to prepare agricultural land before the monsoon by controlling weeds, pests, and diseases, improving soil aeration, and conserving soil moisture.",
    eligibility:
      "Rainfed farmers; Soil-deepening ploughing subsidized at ₹2,000/hectare covering 3 lakh acres to boost soil health",
    link: "https://agri.tn.gov.in",
    relevant_crops: ["All Crops"],
  },
  {
    id: 52,
    state: "TAMIL NADU",
    scheme_name: "Kalaingar All Village Integrated Agriculture Development Programme (KAVIADP)",
    about:
      "The main objective of the Chief Ministers Dryland Development Mission (CMDDM) is to improve the productivity and profitability of dryland farming by promoting drought-resilient crops.",
    eligibility:
      "Farmers in dryland clusters (100 ha); subsidized biofertilizers, quality seeds, organic amendments, gypsum",
    link: "https://agri.tn.gov.in",
    relevant_crops: ["All Crops"],
  },
  {
    id: 53,
    state: "TAMIL NADU",
    scheme_name: "PMKSY - Micro Irrigation (MI)",
    about:
      "The main objective of PMKSY - Micro Irrigation (MI) is to enhance water-use efficiency in agriculture by promoting drip and sprinkler irrigation systems.",
    eligibility: "Small and marginal farmers 100% subsidy on micro-irrigation systems; other farmers 75% subsidy",
    link: "https://pmksy.gov.in/microirrigation/MI_Login.aspx",
    relevant_crops: ["All Crops"],
  },
  {
    id: 54,
    state: "TAMIL NADU",
    scheme_name: "Agricultural Mechanisation & Soil-Water Conservation Schemes",
    about:
      "The main objective is to increase farm productivity and sustainability by promoting the use of modern agricultural machinery while conserving soil and water resources.",
    eligibility: "All Tamil Nadu farmers: 25% subsidy on machinery (tractors, power tillers, rotavators, etc.)",
    link: "https://aed.tn.gov.in",
    relevant_crops: ["All Crops"],
  },
  {
    id: 55,
    state: "TAMIL NADU",
    scheme_name: "Nutrient Farming Mission",
    about:
      "The main objective of the Nutrient Farming Mission is to improve soil fertility and crop productivity by promoting balanced and efficient use of organic and inorganic nutrients.",
    eligibility: "Farmers engaged in sandalwood/mahogany (agroforestry), oilseeds, or millet cultivation",
    link: "https://agri.tn.gov.in",
    relevant_crops: ["Oilseeds", "Millets", "All Crops"],
  },
  {
    id: 56,
    state: "TAMIL NADU",
    scheme_name: "Micro-Irrigation & Solar Pumps Subsidy",
    about:
      "The main objective is to promote efficient water management in agriculture by encouraging the use of drip/sprinkler irrigation systems and solar-powered pumps.",
    eligibility:
      "Small/marginal farmers up to 55% subsidy on drip and sprinkler systems; ₹24 cr fund for solar pump support",
    link: "https://pmksy.gov.in/microirrigation/MI_Login.aspx",
    relevant_crops: ["All Crops"],
  },
  {
    id: 57,
    state: "TAMIL NADU",
    scheme_name: "Malaivazh Uzhavar Munnetra Thittam (Hill Farmers Scheme)",
    about:
      "The main objective is to improve the livelihoods of hill farmers by promoting suitable crops, providing necessary inputs and infrastructure.",
    eligibility: "Hill region farmers; supports millet cultivation, micro-irrigation, value addition, mechanization",
    link: "https://aed.tn.gov.in",
    relevant_crops: ["Millets", "All Crops"],
  },
  {
    id: 58,
    state: "TAMIL NADU",
    scheme_name: "Agroforestry, Oilseed & Millet Missions",
    about:
      "The main objective is to promote sustainable agriculture by integrating tree cultivation with crops, increasing the production of oilseeds and millets.",
    eligibility: "Farmers engaged in sandalwood/mahogany (agroforestry), oilseeds, or millet cultivation",
    link: "https://aed.tn.gov.in",
    relevant_crops: ["Oilseeds", "Millets"],
  },
  {
    id: 59,
    state: "TAMIL NADU",
    scheme_name: "Sugarcane Incentive Scheme",
    about:
      "The main objective of the Sugarcane Incentive Scheme is to encourage sugarcane cultivation and timely supply to sugar mills by providing financial incentives to farmers.",
    eligibility: "Sugarcane farmers who supplied to mills; receive ₹349/MT bonus on top of FRP",
    link: "https://sugarcane.dac.gov.in/MIS/Login.aspx",
    relevant_crops: ["Sugarcane"],
  },
  {
    id: 60,
    state: "TAMIL NADU",
    scheme_name: "Kudimaramathu Scheme",
    about:
      "The main objective of the Kudimaramathu Scheme is to restore and maintain water bodies like tanks, canals, and ponds through community participation.",
    eligibility: "Farmers owning or cultivating land near tanks/lakes; benefits from restoration works",
    link: "https://www.tn.gov.in/ta/scheme/data_view/6802",
    relevant_crops: ["All Crops"],
  },
  // ASSAM
  {
    id: 61,
    state: "ASSAM",
    scheme_name: "Mukhyamantri Krishi Sa Sajuli Yojana (MMKSSY)",
    about:
      "The main objective of the Mukhyamantri Krishi Sa Sajuli Yojana (MMKSSY) is to provide financial assistance to farmers for purchasing essential farm tools and equipment.",
    eligibility: "Resident farmers of Assam aged ≥21, engaged in farming for ≥3 consecutive years, KCC holders",
    link: "https://agri.assam.gov.in/",
    relevant_crops: ["All Crops"],
  },
  {
    id: 62,
    state: "ASSAM",
    scheme_name: "Price Support Scheme (PSS)",
    about:
      "The main objective of the Price Support Scheme (PSS) is to ensure farmers get remunerative prices for their produce by procuring crops at the Minimum Support Price (MSP).",
    eligibility: "Farmers of Assam producing crops like Mustard, Urad, Millet, etc.",
    link: "https://fci.gov.in/",
    relevant_crops: ["Mustard", "Pulses", "Millets", "All Crops"],
  },
  {
    id: 63,
    state: "ASSAM",
    scheme_name: "SCOPE - Poultry Entrepreneurs Scheme",
    about:
      "The main objective of the SCOPE - Poultry Entrepreneurs Scheme is to promote poultry farming as a profitable enterprise by providing financial and technical support.",
    eligibility: "New/existing mini to micro poultry or layer farming enterprises",
    link: "https://mofpi.nic.in/",
    relevant_crops: ["Poultry"],
  },
  {
    id: 64,
    state: "ASSAM",
    scheme_name: "Dairy Milk Subsidy Scheme",
    about:
      "The main objective of the Dairy Milk Subsidy Scheme is to support dairy farmers by providing financial incentives for milk production.",
    eligibility: "Dairy farmers in Assam receive ₹5 per litre subsidy for milk",
    link: "https://www.tn.gov.in/department/animal-husbandry",
    relevant_crops: ["Dairy"],
  },
  {
    id: 65,
    state: "ASSAM",
    scheme_name: "MOVCD-NER (Organic Value Chain)",
    about:
      "The main objective of the Mission Organic Value Chain Development for North Eastern Region (MOVCD-NER) is to promote certified organic farming in the North Eastern states.",
    eligibility:
      "Assam farmers under this North-East organic scheme must be part of FPOs/FPCs for organic certification",
    link: "https://apeda.gov.in/",
    relevant_crops: ["All Crops"],
  },
  {
    id: 66,
    state: "ASSAM",
    scheme_name: "NFSM (National Food Security Mission)",
    about:
      "The main objective of the National Food Security Mission (NFSM) is to increase the production of rice, wheat, pulses, coarse cereals, and commercial crops.",
    eligibility:
      "Assam farmers across categories (rice, pulses, cereals, commercial crops) receive seeds, fertilizers, tools at 50% subsidy",
    link: "https://agri.assam.gov.in/",
    relevant_crops: ["Rice", "Wheat", "Pulses", "All Crops"],
  },
  {
    id: 67,
    state: "ASSAM",
    scheme_name: "PM-KISAN Samman Nidhi",
    about:
      "The main objective of the PM-KISAN Samman Nidhi scheme is to provide assured income support to small and marginal farmers.",
    eligibility: "Indian farmers; Assam beneficiaries receive ₹6,000/year through Direct Benefit Transfer",
    link: "https://pmkisan.gov.in",
    relevant_crops: ["All Crops"],
  },
  {
    id: 68,
    state: "ASSAM",
    scheme_name: "PMKSY / RKVY / SMAM & Related Schemes",
    about:
      "PMKSY ensures water to every farm, RKVY promotes holistic agricultural development, and SMAM increases the reach of modern farm machinery.",
    eligibility:
      "Farmers gain from schemes enhancing water access (PMKSY), agricultural growth (RKVY), and mechanization (SMAM)",
    link: "https://pmksy.gov.in",
    relevant_crops: ["All Crops"],
  },
  {
    id: 69,
    state: "ASSAM",
    scheme_name: "Beekeeping & Apiculture (MIDH)",
    about:
      "The main objective of Beekeeping & Apiculture under MIDH is to promote beekeeping as an income-generating activity.",
    eligibility:
      "Farmers involved in bee-keeping under Integrated Horticulture receive equipment, training, and colony support",
    link: "https://horticulture.nic.in/",
    relevant_crops: ["All Crops"],
  },
  // DELHI
  {
    id: 70,
    state: "DELHI",
    scheme_name: "Soil Health Card Scheme",
    about:
      "The main objective of the Soil Health Card Scheme is to assess the nutrient status of farmers soil and provide crop-specific fertilizer recommendations.",
    eligibility: "All farmers with cultivated land",
    link: "https://soilhealth.dac.gov.in/",
    relevant_crops: ["All Crops"],
  },
  {
    id: 71,
    state: "DELHI",
    scheme_name: "Viksit Krishi Sankalp Abhiyan",
    about:
      "The main objective of the Viksit Krishi Sankalp Abhiyan is to bridge the gap between agricultural research and the farming community.",
    eligibility: "Farmers in targeted villages covered during May-June 2025",
    link: "https://kvk.icar.gov.in/kvk_web_list.php?state_name=ASSAM",
    relevant_crops: ["All Crops"],
  },
  {
    id: 72,
    state: "DELHI",
    scheme_name: "Agri Infrastructure Fund (AIF)",
    about:
      "The main objective of the Agriculture Infrastructure Fund (AIF) is to provide financial support through medium- to long-term loan facilities for building post-harvest management infrastructure.",
    eligibility: "Farmers, FPOs, agri-entrepreneurs, cooperatives, etc.",
    link: "https://agricoop.nic.in/",
    relevant_crops: ["All Crops"],
  },
  {
    id: 73,
    state: "DELHI",
    scheme_name: "Formation & Promotion of Farmer Producer Organizations (FPO)",
    about:
      "The main objective is to empower small and marginal farmers by enabling them to form collective organizations.",
    eligibility: "Small and marginal farmers forming FPOs",
    link: "https://fpo.dac.gov.in",
    relevant_crops: ["All Crops"],
  },
  {
    id: 74,
    state: "DELHI",
    scheme_name: "Farmer Registry / Digital Farmer ID (AgriStack)",
    about:
      "The main objective is to provide every farmer with a unique, authenticated digital identity linked to their land, Aadhaar, and banking details.",
    eligibility: "All farmers with cultivable land in Delhi",
    link: "https://digitalfarmer.tn.gov.in",
    relevant_crops: ["All Crops"],
  },
  {
    id: 75,
    state: "DELHI",
    scheme_name: "PM KUSUM Scheme (Solar Irrigation Subsidy)",
    about:
      "The main objective of the PM-KUSUM scheme is to boost farmers income and water-energy security by promoting solar-powered irrigation.",
    eligibility:
      "Individual farmers or collectives (like panchayats/cooperatives) in Delhi seeking solar pump installation",
    link: "https://www.tnpmkusum.com/",
    relevant_crops: ["All Crops"],
  },
  {
    id: 76,
    state: "DELHI",
    scheme_name: "e-National Agriculture Market (e-NAM)",
    about: "To create a unified national digital marketplace by integrating traditional APMC mandis across India.",
    eligibility: "Registered farmers with produce to trade via participating APMCs",
    link: "https://enam.gov.in",
    relevant_crops: ["All Crops"],
  },
  // GUJARAT
  {
    id: 77,
    state: "GUJARAT",
    scheme_name: "iKhedut Portal",
    about:
      "The portal provides a unified and free access point for farmers to apply for various government schemes and access agricultural services online.",
    eligibility: "All farmers, cattle rearers, fishermen, and gardeners in Gujarat",
    link: "https://khedut.gujarat.gov.in",
    relevant_crops: ["All Crops"],
  },
  {
    id: 78,
    state: "GUJARAT",
    scheme_name: "Gujarat Farmer Registration (GJFR)",
    about:
      "Aims to create a centralized and authenticated database of farmers in Gujarat. Once registered, each farmer receives a unique Digital Farmer ID.",
    eligibility: "Farmers seeking access to government schemes, subsidies, and services",
    link: "https://gjfr.agristack.gov.in",
    relevant_crops: ["All Crops"],
  },
  {
    id: 79,
    state: "GUJARAT",
    scheme_name: "AGR2 Farm Mechanization Scheme",
    about:
      "The scheme aims to enhance agricultural productivity and reduce production costs by encouraging mechanization.",
    eligibility: "Farmers other than SC/ST for purchasing agricultural equipment to increase production",
    link: "https://myscheme.gov.in",
    relevant_crops: ["All Crops"],
  },
  {
    id: 80,
    state: "GUJARAT",
    scheme_name: "Beekeeping Financial Aid",
    about:
      "Beekeeping in Gujarat is supported both at state and national levels, through programs like Mission Bee and the Mukhya Mantri Yojana.",
    eligibility: "Farmers and entrepreneurs; Rs 8.76 crore allocated for beekeeping training and equipment",
    link: "https://timesofindia.indiatimes.com",
    relevant_crops: ["All Crops"],
  },
  {
    id: 81,
    state: "GUJARAT",
    scheme_name: "Matsya Sampada Yojana (PMMSY)",
    about:
      "Its primary objective is to promote sustainable and inclusive development of the fisheries sector, thereby enhancing fish production.",
    eligibility: "Fishermen and fish farmers; Rs 50 crore allocated for 2025-26 to enhance fisheries infrastructure",
    link: "https://timesofindia.indiatimes.com",
    relevant_crops: ["Fisheries"],
  },
  {
    id: 82,
    state: "GUJARAT",
    scheme_name: "Atal Bhujal Yojana",
    about:
      "The Atal Bhujal Yojana (ATAL JAL) is a central government initiative aimed at ensuring sustainable groundwater management in India.",
    eligibility:
      "Farmers in priority districts; aims to improve groundwater management through community participation",
    link: "https://en.wikipedia.org",
    relevant_crops: ["All Crops"],
  },
  // KERALA
  {
    id: 83,
    state: "KERALA",
    scheme_name: "Kerala State Horticulture Mission (NHM - State)",
    about:
      "The Kerala State Horticulture Mission (SHM Kerala) aims to enhance horticulture through region-specific strategies.",
    eligibility: "Farmers, horticulture enterprises for production to marketing of horticultural crops",
    link: "https://khedut.gujarat.gov.in",
    relevant_crops: ["Vegetables", "Fruits"],
  },
  {
    id: 84,
    state: "KERALA",
    scheme_name: "National Horticulture Mission (NHM - Central)",
    about:
      "The National Horticulture Mission (NHM) is a centrally sponsored scheme launched by the Government of India to promote the holistic growth of the horticulture sector.",
    eligibility: "Farmers across India, Kerala included; horticulture-based enterprises",
    link: "https://gjfr.agristack.gov.in",
    relevant_crops: ["Vegetables", "Fruits"],
  },
  {
    id: 85,
    state: "KERALA",
    scheme_name: "Vegetable and Fruit Promotion Council, Keralam (VFPCK)",
    about:
      "VFPCK's mission is to enhance the livelihoods of fruit and vegetable farmers in Kerala by promoting sustainable production, value addition, and marketing.",
    eligibility: "Vegetable & fruit farmers supported via marketing, MSP, and procurement schemes",
    link: "https://vfpck.org/",
    relevant_crops: ["Vegetables", "Fruits"],
  },
  {
    id: 86,
    state: "KERALA",
    scheme_name: "Karshaka Pension Scheme (Farmers Pension)",
    about:
      "The Karshaka Pension Scheme is a welfare initiative by the Kerala Government aimed at providing financial support to small and marginal farmers upon reaching the age of 60.",
    eligibility: "Elderly ensuring pension support; age and landholding criteria apply",
    link: "https://kfwfb.kerala.gov.in/",
    relevant_crops: ["All Crops"],
  },
  {
    id: 87,
    state: "KERALA",
    scheme_name: "Kerala Chicken Project",
    about:
      "The Kerala Chicken Project envisions a self-reliant poultry sector within the state supporting small-scale farmers.",
    eligibility: "Poultry farmers producing safe, wholesome broiler chicken",
    link: "https://pms.rebuild.kerala.gov.in/",
    relevant_crops: ["Poultry"],
  },
  // KARNATAKA
  {
    id: 88,
    state: "KARNATAKA",
    scheme_name: "Karnataka Raitha Samruddhi Yojane",
    about:
      "Promote integrated, sustainable agriculture combining crops, livestock, horticulture, and dairy by offering scientific guidance.",
    eligibility:
      "Farmers across sectors agriculture, dairy, horticulture; especially those in drought-prone/rainfed areas",
    link: "https://raitamitra.karnataka.gov.in/english",
    relevant_crops: ["All Crops"],
  },
  {
    id: 89,
    state: "KARNATAKA",
    scheme_name: "Krishi Bhagya Scheme",
    about:
      "The Karnataka Krishi Bhagya Scheme aims to promote sustainable rainfed agriculture by supporting farmers with construction of farm ponds.",
    eligibility: "Small/marginal, dryland farmers; focuses on water conservation",
    link: "https://kkisan.karnataka.gov.in/",
    relevant_crops: ["All Crops"],
  },
  {
    id: 90,
    state: "KARNATAKA",
    scheme_name: "Tractor & Farm Mechanization Subsidy",
    about:
      "Promoting modern equipment adoption such as tractors, rotavators, power tillers, seed drills, and transplanters to boost productivity.",
    eligibility: "All farmers; SC/ST (up to 90% subsidy), general category (up to 50%)",
    link: "https://kkisan.karnataka.gov.in/",
    relevant_crops: ["All Crops"],
  },
  {
    id: 91,
    state: "KARNATAKA",
    scheme_name: "Raitha Siri Scheme",
    about: "Provide ₹10,000 per hectare via direct benefit transfer to millet farmers to expand cultivation.",
    eligibility: "Millet growers; per hectare financial incentive (₹10,000) for drought-resistant cropping",
    link: "https://raithasiri.karnataka.gov.in",
    relevant_crops: ["Millets"],
  },
  {
    id: 92,
    state: "KARNATAKA",
    scheme_name: "Bhoo Siri Scheme",
    about:
      "The Karnataka Bhoo Siri Scheme offers an additional ₹10,000 subsidy to Kisan Credit Card (KCC) holders to help purchase seeds, fertilizers, pesticides.",
    eligibility: "Small/marginal farmers; receives ₹10,000/year for seeds, fertilizers, pesticides",
    link: "https://agri.karnataka.gov.in",
    relevant_crops: ["All Crops"],
  },
  {
    id: 93,
    state: "KARNATAKA",
    scheme_name: "APMC / Rashtriya e-Market Service (ReMS)",
    about:
      "APMCs are state-regulated market bodies established under the APMC Acts to safeguard farmers from exploitation.",
    eligibility: "Farmers looking to sell produce at fair prices and access online markets",
    link: "https://www.enam.gov.in/",
    relevant_crops: ["All Crops"],
  },
  {
    id: 94,
    state: "KARNATAKA",
    scheme_name: "Market Intervention Scheme (Mango Relief)",
    about:
      "The Market Intervention Scheme (Mango Relief) is a targeted action under PM-AASHA designed to shield mango farmers from distress due to sharp price falls.",
    eligibility: "Mango growers affected by price crash. Ongoing compensation or procurement via State & Centre",
    link: "https://vishwakarmayojana.co.in/karnataka-price-deficiency-payment-scheme/",
    relevant_crops: ["Fruits"],
  },
]

const crops = [
  "All Crops",
  "Rice",
  "Wheat",
  "Mustard",
  "Vegetables",
  "Fruits",
  "Cotton",
  "Sugarcane",
  "Pulses",
  "Oilseeds",
  "Tea",
  "Millets",
  "Spices",
  "Dairy",
  "Poultry",
  "Fisheries",
]

const states = [
  "All",
  "CENTRAL GOVERNMENT",
  "HARYANA",
  "BIHAR",
  "UTTAR PRADESH",
  "MADHYA PRADESH",
  "WEST BENGAL",
  "PUNJAB",
  "TAMIL NADU",
  "ASSAM",
  "DELHI",
  "GUJARAT",
  "KERALA",
  "KARNATAKA",
]

const farmerProfile = {
  name: "Ranjit Das",
  age: 42,
  state: "ASSAM",
  landSize: 3.5, // acres
  crops: ["Rice", "Mustard", "Vegetables"],
  farmingType: "Traditional + Semi-modern",
  category: "Small Farmer", // Based on land size < 5 acres
}

export default function GovernmentSchemesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCrop, setSelectedCrop] = useState("All Crops")
  const [selectedState, setSelectedState] = useState("All")
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null)
  const [showOnlyEligible, setShowOnlyEligible] = useState(false)

  const isEligibleForScheme = (scheme: Scheme): boolean => {
    const stateMatch = scheme.state === "CENTRAL GOVERNMENT" || scheme.state === farmerProfile.state

    const cropMatch = scheme.relevant_crops.some(
      (crop) => crop === "All Crops" || farmerProfile.crops.some((farmerCrop) => crop.includes(farmerCrop)),
    )

    return stateMatch && cropMatch
  }

  const filteredSchemes = useMemo(() => {
    return schemes.filter((scheme) => {
      const matchesSearch =
        scheme.scheme_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        scheme.about.toLowerCase().includes(searchQuery.toLowerCase()) ||
        scheme.eligibility.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesCrop =
        selectedCrop === "All Crops" ||
        scheme.relevant_crops.includes(selectedCrop) ||
        scheme.relevant_crops.includes("All Crops")

      const matchesState = selectedState === "All" || scheme.state === selectedState
      const matchesEligibility = !showOnlyEligible || isEligibleForScheme(scheme)

      return matchesSearch && matchesCrop && matchesState && matchesEligibility
    })
  }, [searchQuery, selectedCrop, selectedState, showOnlyEligible])

  const eligibleSchemesCount = useMemo(() => {
    return schemes.filter((scheme) => isEligibleForScheme(scheme)).length
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      <div className="container mx-auto p-4 md:p-6 lg:p-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Government Schemes for Farmers</h1>
          <p className="text-gray-600 text-lg">
            Explore {schemes.length} government schemes and financial assistance programs for agriculture
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="md:col-span-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  placeholder="Search schemes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12"
                />
              </div>
            </div>

            {/* Crop Filter */}
            <div>
              <Select value={selectedCrop} onValueChange={setSelectedCrop}>
                <SelectTrigger className="h-12">
                  <Sprout className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Select crop" />
                </SelectTrigger>
                <SelectContent>
                  {crops.map((crop) => (
                    <SelectItem key={crop} value={crop}>
                      {crop}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* State Filter */}
            <div>
              <Select value={selectedState} onValueChange={setSelectedState}>
                <SelectTrigger className="h-12">
                  <MapPin className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Select state" />
                </SelectTrigger>
                <SelectContent>
                  {states.map((state) => (
                    <SelectItem key={state} value={state}>
                      {state}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4 flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Filter className="h-4 w-4" />
              <span>
                Showing {filteredSchemes.length} of {schemes.length} schemes
              </span>
            </div>

            <Button
              variant={showOnlyEligible ? "default" : "outline"}
              className={
                showOnlyEligible
                  ? "bg-green-600 hover:bg-green-700 text-white"
                  : "border-green-600 text-green-600 hover:bg-green-50"
              }
              onClick={() => setShowOnlyEligible(!showOnlyEligible)}
            >
              <Star className={`h-4 w-4 mr-2 ${showOnlyEligible ? "fill-white" : ""}`} />
              Eligible for Me ({eligibleSchemesCount})
            </Button>
          </div>

          {/* Eligibility Info Banner */}
          {showOnlyEligible && (
            <div className="mt-4 bg-green-50 border border-green-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-green-900 mb-1">Showing schemes eligible for you</p>
                  <p className="text-sm text-green-700">
                    Based on your profile: {farmerProfile.name}, {farmerProfile.state}, {farmerProfile.landSize} acres,
                    Crops: {farmerProfile.crops.join(", ")}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Schemes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSchemes.map((scheme) => (
            <div
              key={scheme.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group"
              onClick={() => setSelectedScheme(scheme)}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-green-600 transition-colors line-clamp-2">
                    {scheme.scheme_name}
                  </h3>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                      <MapPin className="h-3 w-3 mr-1" />
                      {scheme.state}
                    </Badge>
                    {isEligibleForScheme(scheme) && (
                      <Badge className="bg-green-600 text-white border-green-600">
                        <Star className="h-3 w-3 mr-1 fill-white" />
                        Eligible
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              {/* Relevant Crops */}
              <div className="mb-4">
                <p className="text-xs text-gray-500 mb-2">Relevant for:</p>
                <div className="flex flex-wrap gap-1">
                  {scheme.relevant_crops.slice(0, 3).map((crop, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="text-xs bg-emerald-50 text-emerald-700 border-emerald-200"
                    >
                      <Sprout className="h-3 w-3 mr-1" />
                      {crop}
                    </Badge>
                  ))}
                  {scheme.relevant_crops.length > 3 && (
                    <Badge variant="outline" className="text-xs bg-gray-50 text-gray-600">
                      +{scheme.relevant_crops.length - 3} more
                    </Badge>
                  )}
                </div>
              </div>

              {/* Explanation */}
              <p className="text-sm text-gray-600 mb-4 line-clamp-4">{scheme.about}</p>

              {/* Eligibility */}
              <div className="bg-gray-50 rounded-xl p-3 mb-4">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Eligibility</p>
                    <p className="text-sm text-gray-700 line-clamp-2">{scheme.eligibility}</p>
                  </div>
                </div>
              </div>

              {/* View Details Button */}
              <Button
                className="w-full bg-green-600 hover:bg-green-700 text-white"
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedScheme(scheme)
                }}
              >
                View Details
                <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredSchemes.length === 0 && (
          <div className="text-center py-12">
            <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No schemes found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {/* Scheme Details Dialog */}
      <Dialog open={!!selectedScheme} onOpenChange={() => setSelectedScheme(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selectedScheme && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-gray-900 pr-8">
                  {selectedScheme.scheme_name}
                </DialogTitle>
                <DialogDescription className="text-base">{selectedScheme.about}</DialogDescription>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* State Badge */}
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 text-base px-3 py-1">
                    <MapPin className="h-4 w-4 mr-1" />
                    {selectedScheme.state}
                  </Badge>
                  {isEligibleForScheme(selectedScheme) && (
                    <Badge className="bg-green-600 text-white border-green-600 text-base px-3 py-1">
                      <Star className="h-4 w-4 mr-1 fill-white" />
                      You are Eligible
                    </Badge>
                  )}
                </div>

                {/* Relevant Crops */}
                <div className="bg-emerald-50 rounded-xl p-4">
                  <div className="flex items-start gap-2 mb-2">
                    <Sprout className="h-5 w-5 text-emerald-600 mt-0.5" />
                    <h4 className="font-semibold text-gray-900">Relevant Crops</h4>
                  </div>
                  <div className="flex flex-wrap gap-2 ml-7">
                    {selectedScheme.relevant_crops.map((crop, index) => (
                      <Badge key={index} className="bg-emerald-100 text-emerald-700 border-emerald-200">
                        {crop}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Eligibility */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-start gap-2 mb-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                    <h4 className="font-semibold text-gray-900">Eligibility Criteria</h4>
                  </div>
                  <p className="text-gray-700 ml-7">{selectedScheme.eligibility}</p>
                </div>

                {/* Apply Button */}
                <div className="flex gap-3">
                  <Button
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white h-12"
                    onClick={() => window.open(selectedScheme.link, "_blank")}
                  >
                    Visit Official Website
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
