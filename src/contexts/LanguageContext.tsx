import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 
  | 'en' | 'hi' | 'te' | 'ta' | 'kn' | 'ml' | 'mr' | 'gu' | 'pa' | 'bn'
  | 'or' | 'as' | 'ur' | 'ne' | 'si' | 'es' | 'fr' | 'ar' | 'zh';

export const languages: { code: Language; name: string; nativeName: string }[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ' },
  { code: 'as', name: 'Assamese', nativeName: 'অসমীয়া' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو' },
  { code: 'ne', name: 'Nepali', nativeName: 'नेपाली' },
  { code: 'si', name: 'Sinhala', nativeName: 'සිංහල' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
  { code: 'zh', name: 'Chinese', nativeName: '中文' },
];

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('app_language');
    return (saved as Language) || 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('app_language', lang);
  };

  const t = (key: string): string => {
    const keys = key.split('.');
    let value: any = translations[language] || translations.en;
    
    for (const k of keys) {
      value = value?.[k];
    }
    
    return value || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

const translations: Record<Language, Record<string, any>> = {
  en: {
    nav: { home: 'Home', marketplace: 'Marketplace', rentals: 'Rentals', weather: 'Weather', prices: 'Prices', login: 'Login', getStarted: 'Get Started', experts: 'Experts', dashboard: 'Dashboard' },
    hero: { title: 'Smart Farming', subtitle: 'Starts Here', description: 'AI-powered crop analysis, real-time weather updates, and expert advice - all in one platform.', cta: 'Start Free Analysis', secondary: 'Watch Demo' },
    home: { 
      badge: 'AI-Powered Agriculture Support', heroTitle: 'The Right Advice.', heroSubtitle: 'At the Right Time.', heroDesc: 'Empowering farmers with AI crop analysis, expert consultation, marketplace access, and real-time insights — all in one platform.', scanCrop: 'Scan Your Crop',
      card: { aiAnalysis: 'AI Analysis', aiAnalysisDesc: 'Instant crop diagnosis', expertChat: 'Expert Chat', expertChatDesc: 'Connect with specialists', solutions: 'Smart Solutions', solutionsDesc: 'Buy recommended products' },
      problemsTitle: 'Problems Farmers Face Daily', problemsDesc: 'Traditional farming lacks access to technology and timely information. We\'re here to change that.',
      problems: { expertAdvice: 'Lack of timely expert advice', diseaseId: 'Difficulty identifying crop diseases', marketPrices: 'No access to fair market prices', equipment: 'Equipment rental challenges', weatherAlerts: 'Missing weather alerts', govSchemes: 'Unaware of government schemes' },
      howItWorksTitle: 'How It Works', howItWorksDesc: 'Simple 4-step process to solve your farming challenges',
      steps: { step1: 'Describe Your Problem', step1Desc: 'Text, voice, or image upload', step2: 'AI Analysis', step2Desc: 'Get instant diagnosis & report', step3: 'Expert Connection', step3Desc: 'Chat with specialists', step4: 'Take Action', step4Desc: 'Buy solutions or rent equipment' },
      featuresTitle: 'Everything You Need', featuresDesc: 'Comprehensive tools for modern farming',
      features: { aiAnalysis: 'AI Crop Analysis', aiAnalysisDesc: 'Upload images or describe issues for instant AI diagnosis', expertConnect: 'Expert Connect', expertConnectDesc: 'Chat with certified agricultural experts anytime', marketplace: 'Marketplace', marketplaceDesc: 'Buy seeds, fertilizers, and sell your produce', rentals: 'Equipment Rentals', rentalsDesc: 'Rent tractors and machinery near you', weather: 'Weather Alerts', weatherDesc: 'Real-time forecasts and crop recommendations', prices: 'Price Insights', pricesDesc: 'Track daily market prices by location' },
      trustTitle: 'Trusted by Farmers Across India', activeFarmers: 'Active Farmers', expertAdvisors: 'Expert Advisors', problemsSolved: 'Problems Solved', joinNow: 'Join Now',
      ctaTitle: 'Stay Updated with Government Schemes', ctaDesc: 'Get instant notifications about Rythu Bharosa, subsidies, and agricultural announcements directly in your dashboard.', viewNotifications: 'View Notifications'
    },
    marketplace: { title: 'Marketplace', subtitle: 'Buy quality products & sell your harvest', cart: 'Cart', search: 'Search products...', add: 'Add', checkout: 'Checkout', emptyCart: 'Your cart is empty' },
    checkout: { title: 'Checkout', orderSummary: 'Order Summary', subtotal: 'Subtotal', tax: 'Tax (5%)', delivery: 'Delivery Fee', total: 'Total', deliveryAddress: 'Delivery Address', fullName: 'Full Name', phone: 'Phone Number', address: 'Full Address', city: 'City', pincode: 'PIN Code', paymentMethod: 'Payment Method', cod: 'Cash on Delivery', upi: 'UPI Payment', card: 'Card Payment', placeOrder: 'Place Order', orderPlaced: 'Order Placed Successfully!', orderConfirm: 'Your order has been confirmed', continueShopping: 'Continue Shopping' },
    experts: { title: 'Connect with Experts', subtitle: 'Get personalized advice from agricultural specialists', available: 'Available', busy: 'Busy', startChat: 'Start Chat', startCall: 'Call', videoCall: 'Video Call', typeMessage: 'Type your message...', describeIssue: 'Describe Your Issue', issueCategory: 'Issue Category', selectCategory: 'Select category', describeProblem: 'Describe the Problem', problemPlaceholder: 'e.g., Leaves turning yellow on my tomato plants...', startConversation: 'Start Conversation', starting: 'Starting...', conversationStarted: 'Conversation started!', previousChats: 'Previous Chats', continueChat: 'Continue', newChat: 'New Chat', calling: 'Calling...', endCall: 'End Call', inCall: 'In Call', experience: 'experience', rating: 'Rating' },
    issueCategories: { pestInfestation: 'Pest Infestation', diseaseInfection: 'Disease/Infection', nutrientDeficiency: 'Nutrient Deficiency', soilProblems: 'Soil Problems', waterManagement: 'Water Management', weatherDamage: 'Weather Damage', other: 'Other' },
    notifications: { title: 'Notifications', all: 'All', unread: 'Unread', weather: 'Weather', schemes: 'Schemes', orders: 'Orders', markRead: 'Mark read', noNotifications: 'No notifications found' },
    problemInput: { 
      title: 'Describe Your Crop Problem', subtitle: 'Use text, voice, or upload an image for AI analysis',
      text: 'Text', voice: 'Voice', image: 'Image', commonIssues: 'Common Issues',
      placeholder: 'Describe your crop problem in detail... (e.g., My rice plants have brown spots on leaves)',
      recording: 'Recording... Tap to stop', tapToRecord: 'Tap to start recording', transcribed: 'Transcribed',
      uploadImage: 'Upload crop image', photoTip: 'Take a clear photo of the affected plant part',
      selectCommon: 'Select a common problem (for quick help)', analyzing: 'Analyzing with AI...',
      analyze: 'Analyze Problem', imageUploaded: 'Image uploaded', recordingStarted: 'Recording started',
      speakNow: 'Speak about your crop problem...', recordingComplete: 'Recording complete',
      voiceConverted: 'Voice converted to text', provideInput: 'Please provide input',
      analysisError: 'Failed to analyze. Please try again.',
      problems: { yellowLeaves: 'Yellow leaves on my crop', insects: 'Insects eating my plants', wilting: 'Plants are wilting', whitePowder: 'White powder on leaves', notGrowing: 'Crop not growing properly', notGerminating: 'Seeds not germinating' }
    },
    expertResults: {
      analysisComplete: 'AI Analysis Complete', severity: 'severity', diagnosis: 'Diagnosis',
      identifiedSymptoms: 'Identified Symptoms', recommendations: 'Quick Recommendations',
      available: 'Available', expertsReady: 'experts ready to help', online: 'online',
      clickToSelect: 'Click to select', selectExpert: 'Select an Expert to Continue',
      startChatWith: 'Start Chat with'
    },
    common: { loading: 'Loading...', error: 'Error', success: 'Success', cancel: 'Cancel', save: 'Save', delete: 'Delete', edit: 'Edit', close: 'Close', back: 'Back', send: 'Send', loginRequired: 'Please log in', farmer: 'Farmer' }
  },
  hi: {
    nav: { home: 'होम', marketplace: 'बाज़ार', rentals: 'किराया', weather: 'मौसम', prices: 'मूल्य', login: 'लॉगिन', getStarted: 'शुरू करें', experts: 'विशेषज्ञ', dashboard: 'डैशबोर्ड' },
    hero: { title: 'स्मार्ट खेती', subtitle: 'यहाँ से शुरू', description: 'एआई-संचालित फसल विश्लेषण, रीयल-टाइम मौसम अपडेट और विशेषज्ञ सलाह - सब एक प्लेटफॉर्म पर।', cta: 'मुफ्त विश्लेषण शुरू करें', secondary: 'डेमो देखें' },
    marketplace: { title: 'बाज़ार', subtitle: 'गुणवत्ता उत्पाद खरीदें और अपनी फसल बेचें', cart: 'कार्ट', search: 'उत्पाद खोजें...', add: 'जोड़ें', checkout: 'चेकआउट', emptyCart: 'आपका कार्ट खाली है' },
    checkout: { title: 'चेकआउट', orderSummary: 'ऑर्डर सारांश', subtotal: 'उप-योग', tax: 'कर (5%)', delivery: 'डिलीवरी शुल्क', total: 'कुल', deliveryAddress: 'डिलीवरी पता', fullName: 'पूरा नाम', phone: 'फ़ोन नंबर', address: 'पूरा पता', city: 'शहर', pincode: 'पिन कोड', paymentMethod: 'भुगतान विधि', cod: 'कैश ऑन डिलीवरी', upi: 'यूपीआई पेमेंट', card: 'कार्ड पेमेंट', placeOrder: 'ऑर्डर करें', orderPlaced: 'ऑर्डर सफलतापूर्वक दिया गया!', orderConfirm: 'आपका ऑर्डर पुष्टि हो गया है', continueShopping: 'खरीदारी जारी रखें' },
    experts: { title: 'विशेषज्ञों से जुड़ें', subtitle: 'कृषि विशेषज्ञों से व्यक्तिगत सलाह प्राप्त करें', available: 'उपलब्ध', busy: 'व्यस्त', startChat: 'चैट शुरू करें', startCall: 'कॉल करें', videoCall: 'वीडियो कॉल', typeMessage: 'अपना संदेश लिखें...', describeIssue: 'अपनी समस्या बताएं', issueCategory: 'समस्या श्रेणी', selectCategory: 'श्रेणी चुनें', describeProblem: 'समस्या का वर्णन करें', problemPlaceholder: 'जैसे, मेरे टमाटर के पौधों की पत्तियां पीली हो रही हैं...', startConversation: 'बातचीत शुरू करें', starting: 'शुरू हो रहा है...', conversationStarted: 'बातचीत शुरू हुई!', previousChats: 'पिछली चैट', continueChat: 'जारी रखें', newChat: 'नई चैट', calling: 'कॉल हो रही है...', endCall: 'कॉल समाप्त करें', inCall: 'कॉल में', experience: 'अनुभव', rating: 'रेटिंग' },
    issueCategories: { pestInfestation: 'कीट संक्रमण', diseaseInfection: 'रोग/संक्रमण', nutrientDeficiency: 'पोषक तत्वों की कमी', soilProblems: 'मिट्टी की समस्याएं', waterManagement: 'जल प्रबंधन', weatherDamage: 'मौसम से नुकसान', other: 'अन्य' },
    notifications: { title: 'सूचनाएं', all: 'सभी', unread: 'अपठित', weather: 'मौसम', schemes: 'योजनाएं', orders: 'ऑर्डर', markRead: 'पढ़ा हुआ', noNotifications: 'कोई सूचना नहीं मिली' },
    problemInput: { 
      title: 'अपनी फसल समस्या बताएं', subtitle: 'एआई विश्लेषण के लिए टेक्स्ट, वॉयस या इमेज अपलोड करें',
      text: 'टेक्स्ट', voice: 'वॉयस', image: 'इमेज', commonIssues: 'आम समस्याएं',
      placeholder: 'अपनी फसल की समस्या विस्तार से बताएं... (जैसे, मेरे धान के पौधों पर भूरे धब्बे हैं)',
      recording: 'रिकॉर्डिंग... रोकने के लिए टैप करें', tapToRecord: 'रिकॉर्डिंग शुरू करने के लिए टैप करें', transcribed: 'लिखित',
      uploadImage: 'फसल की तस्वीर अपलोड करें', photoTip: 'प्रभावित पौधे का स्पष्ट फोटो लें',
      selectCommon: 'एक आम समस्या चुनें (त्वरित सहायता के लिए)', analyzing: 'एआई से विश्लेषण हो रहा है...',
      analyze: 'समस्या का विश्लेषण करें', imageUploaded: 'तस्वीर अपलोड हुई', recordingStarted: 'रिकॉर्डिंग शुरू',
      speakNow: 'अपनी फसल की समस्या बोलें...', recordingComplete: 'रिकॉर्डिंग पूर्ण',
      voiceConverted: 'आवाज को टेक्स्ट में बदला गया', provideInput: 'कृपया इनपुट दें',
      analysisError: 'विश्लेषण विफल। कृपया पुनः प्रयास करें।',
      problems: { yellowLeaves: 'मेरी फसल पर पीली पत्तियां', insects: 'कीट मेरे पौधे खा रहे हैं', wilting: 'पौधे मुरझा रहे हैं', whitePowder: 'पत्तियों पर सफेद पाउडर', notGrowing: 'फसल ठीक से नहीं बढ़ रही', notGerminating: 'बीज अंकुरित नहीं हो रहे' }
    },
    expertResults: {
      analysisComplete: 'एआई विश्लेषण पूर्ण', severity: 'गंभीरता', diagnosis: 'निदान',
      identifiedSymptoms: 'पहचाने गए लक्षण', recommendations: 'त्वरित सिफारिशें',
      available: 'उपलब्ध', expertsReady: 'विशेषज्ञ मदद के लिए तैयार', online: 'ऑनलाइन',
      clickToSelect: 'चुनने के लिए क्लिक करें', selectExpert: 'जारी रखने के लिए विशेषज्ञ चुनें',
      startChatWith: 'चैट शुरू करें'
    },
    common: { loading: 'लोड हो रहा है...', error: 'त्रुटि', success: 'सफलता', cancel: 'रद्द करें', save: 'सहेजें', delete: 'हटाएं', edit: 'संपादित करें', close: 'बंद करें', back: 'वापस', send: 'भेजें', loginRequired: 'कृपया लॉग इन करें', farmer: 'किसान' }
  },
  te: {
    nav: { home: 'హోమ్', marketplace: 'మార్కెట్', rentals: 'అద్దెలు', weather: 'వాతావరణం', prices: 'ధరలు', login: 'లాగిన్', getStarted: 'ప్రారంభించండి' },
    hero: { title: 'స్మార్ట్ వ్యవసాయం', subtitle: 'ఇక్కడ మొదలు', description: 'AI-ఆధారిత పంట విశ్లేషణ, రియల్-టైమ్ వాతావరణ అప్‌డేట్‌లు మరియు నిపుణుల సలహా.', cta: 'ఉచిత విశ్లేషణ ప్రారంభించండి', secondary: 'డెమో చూడండి' },
    marketplace: { title: 'మార్కెట్', subtitle: 'నాణ్యమైన ఉత్పత్తులను కొనండి', cart: 'కార్ట్', search: 'ఉత్పత్తులు వెతకండి...', add: 'జోడించు', checkout: 'చెక్అవుట్', emptyCart: 'మీ కార్ట్ ఖాళీగా ఉంది' },
    checkout: { title: 'చెక్అవుట్', orderSummary: 'ఆర్డర్ సారాంశం', subtotal: 'ఉప మొత్తం', tax: 'పన్ను (5%)', delivery: 'డెలివరీ ఫీజు', total: 'మొత్తం', deliveryAddress: 'డెలివరీ చిరునామా', fullName: 'పూర్తి పేరు', phone: 'ఫోన్ నంబర్', address: 'పూర్తి చిరునామా', city: 'నగరం', pincode: 'పిన్ కోడ్', paymentMethod: 'చెల్లింపు పద్ధతి', cod: 'క్యాష్ ఆన్ డెలివరీ', upi: 'UPI పేమెంట్', card: 'కార్డ్ పేమెంట్', placeOrder: 'ఆర్డర్ ఇవ్వండి', orderPlaced: 'ఆర్డర్ విజయవంతంగా ఇవ్వబడింది!', orderConfirm: 'మీ ఆర్డర్ నిర్ధారించబడింది', continueShopping: 'షాపింగ్ కొనసాగించండి' },
    experts: { title: 'నిపుణులతో కనెక్ట్ అవ్వండి', subtitle: 'వ్యవసాయ నిపుణుల నుండి వ్యక్తిగత సలహా పొందండి', available: 'అందుబాటులో', busy: 'బిజీ', startChat: 'చాట్ ప్రారంభించండి', typeMessage: 'మీ సందేశం టైప్ చేయండి...' },
    notifications: { title: 'నోటిఫికేషన్లు', all: 'అన్నీ', unread: 'చదవనివి', weather: 'వాతావరణం', schemes: 'పథకాలు', orders: 'ఆర్డర్లు', markRead: 'చదివినట్లు మార్కు', noNotifications: 'నోటిఫికేషన్లు కనుగొనబడలేదు' },
    common: { loading: 'లోడ్ అవుతోంది...', error: 'లోపం', success: 'విజయం', cancel: 'రద్దు చేయి', save: 'సేవ్ చేయి', delete: 'తొలగించు', edit: 'సవరించు', close: 'మూసివేయి' }
  },
  ta: {
    nav: { home: 'முகப்பு', marketplace: 'சந்தை', rentals: 'வாடகை', weather: 'வானிலை', prices: 'விலைகள்', login: 'உள்நுழை', getStarted: 'தொடங்கு' },
    hero: { title: 'ஸ்மார்ட் விவசாயம்', subtitle: 'இங்கே தொடங்குங்கள்', description: 'AI-இயக்கப்படும் பயிர் பகுப்பாய்வு, நிகழ்நேர வானிலை புதுப்பிப்புகள் மற்றும் நிபுணர் ஆலோசனை.', cta: 'இலவச பகுப்பாய்வைத் தொடங்கு', secondary: 'டெமோ பாருங்கள்' },
    marketplace: { title: 'சந்தை', subtitle: 'தரமான பொருட்களை வாங்கவும்', cart: 'கார்ட்', search: 'பொருட்களைத் தேடுங்கள்...', add: 'சேர்', checkout: 'செக்அவுட்', emptyCart: 'உங்கள் கார்ட் காலியாக உள்ளது' },
    checkout: { title: 'செக்அவுட்', orderSummary: 'ஆர்டர் சுருக்கம்', subtotal: 'துணை மொத்தம்', tax: 'வரி (5%)', delivery: 'டெலிவரி கட்டணம்', total: 'மொத்தம்', deliveryAddress: 'டெலிவரி முகவரி', fullName: 'முழு பெயர்', phone: 'தொலைபேசி எண்', address: 'முழு முகவரி', city: 'நகரம்', pincode: 'பின் குறியீடு', paymentMethod: 'கட்டண முறை', cod: 'காசு ஆன் டெலிவரி', upi: 'UPI கட்டணம்', card: 'கார்டு கட்டணம்', placeOrder: 'ஆர்டர் செய்', orderPlaced: 'ஆர்டர் வெற்றிகரமாக வழங்கப்பட்டது!', orderConfirm: 'உங்கள் ஆர்டர் உறுதி செய்யப்பட்டது', continueShopping: 'ஷாப்பிங் தொடரவும்' },
    experts: { title: 'நிபுணர்களுடன் இணையுங்கள்', subtitle: 'விவசாய நிபுணர்களிடமிருந்து தனிப்பயன் ஆலோசனை பெறுங்கள்', available: 'கிடைக்கும்', busy: 'பிஸி', startChat: 'அரட்டை தொடங்கு', typeMessage: 'உங்கள் செய்தியை தட்டச்சு செய்யுங்கள்...' },
    notifications: { title: 'அறிவிப்புகள்', all: 'அனைத்தும்', unread: 'படிக்காதவை', weather: 'வானிலை', schemes: 'திட்டங்கள்', orders: 'ஆர்டர்கள்', markRead: 'படித்ததாக குறி', noNotifications: 'அறிவிப்புகள் இல்லை' },
    common: { loading: 'ஏற்றுகிறது...', error: 'பிழை', success: 'வெற்றி', cancel: 'ரத்து', save: 'சேமி', delete: 'நீக்கு', edit: 'திருத்து', close: 'மூடு' }
  },
  kn: {
    nav: { home: 'ಮುಖಪುಟ', marketplace: 'ಮಾರುಕಟ್ಟೆ', rentals: 'ಬಾಡಿಗೆ', weather: 'ಹವಾಮಾನ', prices: 'ಬೆಲೆಗಳು', login: 'ಲಾಗಿನ್', getStarted: 'ಪ್ರಾರಂಭಿಸಿ' },
    hero: { title: 'ಸ್ಮಾರ್ಟ್ ಕೃಷಿ', subtitle: 'ಇಲ್ಲಿ ಆರಂಭ', description: 'AI-ಚಾಲಿತ ಬೆಳೆ ವಿಶ್ಲೇಷಣೆ, ನೈಜ-ಸಮಯದ ಹವಾಮಾನ ಅಪ್‌ಡೇಟ್‌ಗಳು ಮತ್ತು ತಜ್ಞರ ಸಲಹೆ.', cta: 'ಉಚಿತ ವಿಶ್ಲೇಷಣೆ ಪ್ರಾರಂಭಿಸಿ', secondary: 'ಡೆಮೊ ನೋಡಿ' },
    marketplace: { title: 'ಮಾರುಕಟ್ಟೆ', subtitle: 'ಗುಣಮಟ್ಟದ ಉತ್ಪನ್ನಗಳನ್ನು ಖರೀದಿಸಿ', cart: 'ಕಾರ್ಟ್', search: 'ಉತ್ಪನ್ನಗಳನ್ನು ಹುಡುಕಿ...', add: 'ಸೇರಿಸಿ', checkout: 'ಚೆಕ್ಔಟ್', emptyCart: 'ನಿಮ್ಮ ಕಾರ್ಟ್ ಖಾಲಿಯಾಗಿದೆ' },
    checkout: { title: 'ಚೆಕ್ಔಟ್', orderSummary: 'ಆರ್ಡರ್ ಸಾರಾಂಶ', subtotal: 'ಉಪಮೊತ್ತ', tax: 'ತೆರಿಗೆ (5%)', delivery: 'ವಿತರಣಾ ಶುಲ್ಕ', total: 'ಒಟ್ಟು', deliveryAddress: 'ವಿತರಣಾ ವಿಳಾಸ', fullName: 'ಪೂರ್ಣ ಹೆಸರು', phone: 'ಫೋನ್ ಸಂಖ್ಯೆ', address: 'ಪೂರ್ಣ ವಿಳಾಸ', city: 'ನಗರ', pincode: 'ಪಿನ್ ಕೋಡ್', paymentMethod: 'ಪಾವತಿ ವಿಧಾನ', cod: 'ಕ್ಯಾಶ್ ಆನ್ ಡೆಲಿವರಿ', upi: 'UPI ಪಾವತಿ', card: 'ಕಾರ್ಡ್ ಪಾವತಿ', placeOrder: 'ಆರ್ಡರ್ ಮಾಡಿ', orderPlaced: 'ಆರ್ಡರ್ ಯಶಸ್ವಿಯಾಗಿ ಇರಿಸಲಾಗಿದೆ!', orderConfirm: 'ನಿಮ್ಮ ಆರ್ಡರ್ ದೃಢೀಕರಿಸಲಾಗಿದೆ', continueShopping: 'ಶಾಪಿಂಗ್ ಮುಂದುವರಿಸಿ' },
    experts: { title: 'ತಜ್ಞರೊಂದಿಗೆ ಸಂಪರ್ಕಿಸಿ', subtitle: 'ಕೃಷಿ ತಜ್ಞರಿಂದ ವೈಯಕ್ತಿಕ ಸಲಹೆ ಪಡೆಯಿರಿ', available: 'ಲಭ್ಯವಿದೆ', busy: 'ಬಿಜಿ', startChat: 'ಚಾಟ್ ಪ್ರಾರಂಭಿಸಿ', typeMessage: 'ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಟೈಪ್ ಮಾಡಿ...' },
    notifications: { title: 'ಅಧಿಸೂಚನೆಗಳು', all: 'ಎಲ್ಲಾ', unread: 'ಓದದವು', weather: 'ಹವಾಮಾನ', schemes: 'ಯೋಜನೆಗಳು', orders: 'ಆರ್ಡರ್‌ಗಳು', markRead: 'ಓದಿದಂತೆ ಗುರುತಿಸಿ', noNotifications: 'ಅಧಿಸೂಚನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ' },
    common: { loading: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...', error: 'ದೋಷ', success: 'ಯಶಸ್ಸು', cancel: 'ರದ್ದುಮಾಡಿ', save: 'ಉಳಿಸಿ', delete: 'ಅಳಿಸಿ', edit: 'ಸಂಪಾದಿಸಿ', close: 'ಮುಚ್ಚಿ' }
  },
  ml: {
    nav: { home: 'ഹോം', marketplace: 'മാർക്കറ്റ്', rentals: 'വാടക', weather: 'കാലാവസ്ഥ', prices: 'വിലകൾ', login: 'ലോഗിൻ', getStarted: 'ആരംഭിക്കുക' },
    hero: { title: 'സ്മാർട്ട് കൃഷി', subtitle: 'ഇവിടെ ആരംഭിക്കുക', description: 'AI-പവർഡ് വിള വിശകലനം, തത്സമയ കാലാവസ്ഥ അപ്‌ഡേറ്റുകൾ, വിദഗ്ധ ഉപദേശം.', cta: 'സൗജന്യ വിശകലനം ആരംഭിക്കുക', secondary: 'ഡെമോ കാണുക' },
    marketplace: { title: 'മാർക്കറ്റ്', subtitle: 'ഗുണനിലവാരമുള്ള ഉൽപ്പന്നങ്ങൾ വാങ്ങുക', cart: 'കാർട്ട്', search: 'ഉൽപ്പന്നങ്ങൾ തിരയുക...', add: 'ചേർക്കുക', checkout: 'ചെക്ക്ഔട്ട്', emptyCart: 'നിങ്ങളുടെ കാർട്ട് ശൂന്യമാണ്' },
    checkout: { title: 'ചെക്ക്ഔട്ട്', orderSummary: 'ഓർഡർ സംഗ്രഹം', subtotal: 'ഉപമൊത്തം', tax: 'നികുതി (5%)', delivery: 'ഡെലിവറി ഫീസ്', total: 'ആകെ', deliveryAddress: 'ഡെലിവറി വിലാസം', fullName: 'പൂർണ്ണ പേര്', phone: 'ഫോൺ നമ്പർ', address: 'പൂർണ്ണ വിലാസം', city: 'നഗരം', pincode: 'പിൻ കോഡ്', paymentMethod: 'പേയ്‌മെന്റ് രീതി', cod: 'ക്യാഷ് ഓൺ ഡെലിവറി', upi: 'UPI പേയ്‌മെന്റ്', card: 'കാർഡ് പേയ്‌മെന്റ്', placeOrder: 'ഓർഡർ ചെയ്യുക', orderPlaced: 'ഓർഡർ വിജയകരമായി നൽകി!', orderConfirm: 'നിങ്ങളുടെ ഓർഡർ സ്ഥിരീകരിച്ചു', continueShopping: 'ഷോപ്പിംഗ് തുടരുക' },
    experts: { title: 'വിദഗ്ധരുമായി ബന്ധപ്പെടുക', subtitle: 'കാർഷിക വിദഗ്ധരിൽ നിന്ന് വ്യക്തിഗത ഉപദേശം നേടുക', available: 'ലഭ്യമാണ്', busy: 'തിരക്ക്', startChat: 'ചാറ്റ് ആരംഭിക്കുക', typeMessage: 'നിങ്ങളുടെ സന്ദേശം ടൈപ്പ് ചെയ്യുക...' },
    notifications: { title: 'അറിയിപ്പുകൾ', all: 'എല്ലാം', unread: 'വായിക്കാത്തത്', weather: 'കാലാവസ്ഥ', schemes: 'പദ്ധതികൾ', orders: 'ഓർഡറുകൾ', markRead: 'വായിച്ചതായി അടയാളപ്പെടുത്തുക', noNotifications: 'അറിയിപ്പുകൾ കണ്ടെത്തിയില്ല' },
    common: { loading: 'ലോഡ് ചെയ്യുന്നു...', error: 'പിശക്', success: 'വിജയം', cancel: 'റദ്ദാക്കുക', save: 'സേവ് ചെയ്യുക', delete: 'ഇല്ലാതാക്കുക', edit: 'എഡിറ്റ് ചെയ്യുക', close: 'അടയ്ക്കുക' }
  },
  mr: {
    nav: { home: 'मुख्यपृष्ठ', marketplace: 'बाजार', rentals: 'भाडे', weather: 'हवामान', prices: 'किंमती', login: 'लॉगिन', getStarted: 'सुरू करा' },
    hero: { title: 'स्मार्ट शेती', subtitle: 'येथून सुरू करा', description: 'AI-चालित पीक विश्लेषण, रिअल-टाइम हवामान अपडेट्स आणि तज्ञ सल्ला.', cta: 'मोफत विश्लेषण सुरू करा', secondary: 'डेमो पहा' },
    marketplace: { title: 'बाजार', subtitle: 'दर्जेदार उत्पादने खरेदी करा', cart: 'कार्ट', search: 'उत्पादने शोधा...', add: 'जोडा', checkout: 'चेकआउट', emptyCart: 'तुमची कार्ट रिकामी आहे' },
    checkout: { title: 'चेकआउट', orderSummary: 'ऑर्डर सारांश', subtotal: 'उप-एकूण', tax: 'कर (5%)', delivery: 'डिलिव्हरी शुल्क', total: 'एकूण', deliveryAddress: 'डिलिव्हरी पत्ता', fullName: 'पूर्ण नाव', phone: 'फोन नंबर', address: 'पूर्ण पत्ता', city: 'शहर', pincode: 'पिन कोड', paymentMethod: 'पेमेंट पद्धत', cod: 'कॅश ऑन डिलिव्हरी', upi: 'UPI पेमेंट', card: 'कार्ड पेमेंट', placeOrder: 'ऑर्डर द्या', orderPlaced: 'ऑर्डर यशस्वीरित्या दिली!', orderConfirm: 'तुमची ऑर्डर पुष्टी झाली', continueShopping: 'खरेदी सुरू ठेवा' },
    experts: { title: 'तज्ञांशी संपर्क साधा', subtitle: 'कृषी तज्ञांकडून वैयक्तिक सल्ला घ्या', available: 'उपलब्ध', busy: 'व्यस्त', startChat: 'चॅट सुरू करा', typeMessage: 'तुमचा संदेश टाइप करा...' },
    notifications: { title: 'सूचना', all: 'सर्व', unread: 'न वाचलेले', weather: 'हवामान', schemes: 'योजना', orders: 'ऑर्डर', markRead: 'वाचले म्हणून चिन्हांकित करा', noNotifications: 'कोणत्याही सूचना आढळल्या नाहीत' },
    common: { loading: 'लोड होत आहे...', error: 'त्रुटी', success: 'यश', cancel: 'रद्द करा', save: 'जतन करा', delete: 'हटवा', edit: 'संपादित करा', close: 'बंद करा' }
  },
  gu: {
    nav: { home: 'હોમ', marketplace: 'બજાર', rentals: 'ભાડું', weather: 'હવામાન', prices: 'ભાવ', login: 'લોગિન', getStarted: 'શરૂ કરો' },
    hero: { title: 'સ્માર્ટ ખેતી', subtitle: 'અહીંથી શરૂ કરો', description: 'AI-સંચાલિત પાક વિશ્લેષણ, રીયલ-ટાઇમ હવામાન અપડેટ્સ અને નિષ્ણાત સલાહ.', cta: 'મફત વિશ્લેષણ શરૂ કરો', secondary: 'ડેમો જુઓ' },
    marketplace: { title: 'બજાર', subtitle: 'ગુણવત્તાયુક્ત ઉત્પાદનો ખરીદો', cart: 'કાર્ટ', search: 'ઉત્પાદનો શોધો...', add: 'ઉમેરો', checkout: 'ચેકઆઉટ', emptyCart: 'તમારી કાર્ટ ખાલી છે' },
    checkout: { title: 'ચેકઆઉટ', orderSummary: 'ઓર્ડર સારાંશ', subtotal: 'પેટા-કુલ', tax: 'કર (5%)', delivery: 'ડિલિવરી ફી', total: 'કુલ', deliveryAddress: 'ડિલિવરી સરનામું', fullName: 'પૂરું નામ', phone: 'ફોન નંબર', address: 'પૂરું સરનામું', city: 'શહેર', pincode: 'પિન કોડ', paymentMethod: 'ચુકવણી પદ્ધતિ', cod: 'કેશ ઓન ડિલિવરી', upi: 'UPI ચુકવણી', card: 'કાર્ડ ચુકવણી', placeOrder: 'ઓર્ડર આપો', orderPlaced: 'ઓર્ડર સફળતાપૂર્વક આપ્યો!', orderConfirm: 'તમારો ઓર્ડર પુષ્ટિ થયો', continueShopping: 'ખરીદી ચાલુ રાખો' },
    experts: { title: 'નિષ્ણાતો સાથે જોડાઓ', subtitle: 'કૃષિ નિષ્ણાતો પાસેથી વ્યક્તિગત સલાહ મેળવો', available: 'ઉપલબ્ધ', busy: 'વ્યસ્ત', startChat: 'ચેટ શરૂ કરો', typeMessage: 'તમારો સંદેશ ટાઇપ કરો...' },
    notifications: { title: 'સૂચનાઓ', all: 'બધા', unread: 'ન વાંચેલું', weather: 'હવામાન', schemes: 'યોજનાઓ', orders: 'ઓર્ડર', markRead: 'વાંચ્યું તરીકે ચિહ્નિત કરો', noNotifications: 'કોઈ સૂચનાઓ મળી નથી' },
    common: { loading: 'લોડ થઈ રહ્યું છે...', error: 'ભૂલ', success: 'સફળતા', cancel: 'રદ કરો', save: 'સાચવો', delete: 'કાઢી નાખો', edit: 'સંપાદિત કરો', close: 'બંધ કરો' }
  },
  pa: {
    nav: { home: 'ਹੋਮ', marketplace: 'ਬਾਜ਼ਾਰ', rentals: 'ਕਿਰਾਇਆ', weather: 'ਮੌਸਮ', prices: 'ਕੀਮਤਾਂ', login: 'ਲੌਗਇਨ', getStarted: 'ਸ਼ੁਰੂ ਕਰੋ' },
    hero: { title: 'ਸਮਾਰਟ ਖੇਤੀ', subtitle: 'ਇੱਥੋਂ ਸ਼ੁਰੂ ਕਰੋ', description: 'AI-ਸੰਚਾਲਿਤ ਫਸਲ ਵਿਸ਼ਲੇਸ਼ਣ, ਰੀਅਲ-ਟਾਈਮ ਮੌਸਮ ਅੱਪਡੇਟ ਅਤੇ ਮਾਹਿਰ ਸਲਾਹ।', cta: 'ਮੁਫ਼ਤ ਵਿਸ਼ਲੇਸ਼ਣ ਸ਼ੁਰੂ ਕਰੋ', secondary: 'ਡੈਮੋ ਦੇਖੋ' },
    marketplace: { title: 'ਬਾਜ਼ਾਰ', subtitle: 'ਗੁਣਵੱਤਾ ਉਤਪਾਦ ਖਰੀਦੋ', cart: 'ਕਾਰਟ', search: 'ਉਤਪਾਦ ਖੋਜੋ...', add: 'ਜੋੜੋ', checkout: 'ਚੈੱਕਆਊਟ', emptyCart: 'ਤੁਹਾਡੀ ਕਾਰਟ ਖਾਲੀ ਹੈ' },
    checkout: { title: 'ਚੈੱਕਆਊਟ', orderSummary: 'ਆਰਡਰ ਸਾਰ', subtotal: 'ਉਪ-ਕੁੱਲ', tax: 'ਟੈਕਸ (5%)', delivery: 'ਡਿਲੀਵਰੀ ਫੀਸ', total: 'ਕੁੱਲ', deliveryAddress: 'ਡਿਲੀਵਰੀ ਪਤਾ', fullName: 'ਪੂਰਾ ਨਾਮ', phone: 'ਫ਼ੋਨ ਨੰਬਰ', address: 'ਪੂਰਾ ਪਤਾ', city: 'ਸ਼ਹਿਰ', pincode: 'ਪਿੰਨ ਕੋਡ', paymentMethod: 'ਭੁਗਤਾਨ ਢੰਗ', cod: 'ਕੈਸ਼ ਆਨ ਡਿਲੀਵਰੀ', upi: 'UPI ਭੁਗਤਾਨ', card: 'ਕਾਰਡ ਭੁਗਤਾਨ', placeOrder: 'ਆਰਡਰ ਦਿਓ', orderPlaced: 'ਆਰਡਰ ਸਫਲਤਾਪੂਰਵਕ ਦਿੱਤਾ ਗਿਆ!', orderConfirm: 'ਤੁਹਾਡਾ ਆਰਡਰ ਪੁਸ਼ਟੀ ਹੋ ਗਿਆ', continueShopping: 'ਖਰੀਦਦਾਰੀ ਜਾਰੀ ਰੱਖੋ' },
    experts: { title: 'ਮਾਹਿਰਾਂ ਨਾਲ ਜੁੜੋ', subtitle: 'ਖੇਤੀ ਮਾਹਿਰਾਂ ਤੋਂ ਨਿੱਜੀ ਸਲਾਹ ਲਵੋ', available: 'ਉਪਲਬਧ', busy: 'ਵਿਅਸਤ', startChat: 'ਚੈਟ ਸ਼ੁਰੂ ਕਰੋ', typeMessage: 'ਆਪਣਾ ਸੁਨੇਹਾ ਟਾਈਪ ਕਰੋ...' },
    notifications: { title: 'ਸੂਚਨਾਵਾਂ', all: 'ਸਾਰੇ', unread: 'ਨਹੀਂ ਪੜ੍ਹੇ', weather: 'ਮੌਸਮ', schemes: 'ਯੋਜਨਾਵਾਂ', orders: 'ਆਰਡਰ', markRead: 'ਪੜ੍ਹਿਆ ਵਜੋਂ ਮਾਰਕ ਕਰੋ', noNotifications: 'ਕੋਈ ਸੂਚਨਾ ਨਹੀਂ ਮਿਲੀ' },
    common: { loading: 'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...', error: 'ਗਲਤੀ', success: 'ਸਫਲਤਾ', cancel: 'ਰੱਦ ਕਰੋ', save: 'ਸੇਵ ਕਰੋ', delete: 'ਮਿਟਾਓ', edit: 'ਸੋਧੋ', close: 'ਬੰਦ ਕਰੋ' }
  },
  bn: {
    nav: { home: 'হোম', marketplace: 'বাজার', rentals: 'ভাড়া', weather: 'আবহাওয়া', prices: 'দাম', login: 'লগইন', getStarted: 'শুরু করুন' },
    hero: { title: 'স্মার্ট কৃষি', subtitle: 'এখানে শুরু করুন', description: 'AI-চালিত ফসল বিশ্লেষণ, রিয়েল-টাইম আবহাওয়া আপডেট এবং বিশেষজ্ঞ পরামর্শ।', cta: 'বিনামূল্যে বিশ্লেষণ শুরু করুন', secondary: 'ডেমো দেখুন' },
    marketplace: { title: 'বাজার', subtitle: 'মানসম্পন্ন পণ্য কিনুন', cart: 'কার্ট', search: 'পণ্য খুঁজুন...', add: 'যোগ করুন', checkout: 'চেকআউট', emptyCart: 'আপনার কার্ট খালি' },
    checkout: { title: 'চেকআউট', orderSummary: 'অর্ডার সারসংক্ষেপ', subtotal: 'উপ-মোট', tax: 'কর (5%)', delivery: 'ডেলিভারি ফি', total: 'মোট', deliveryAddress: 'ডেলিভারি ঠিকানা', fullName: 'পুরো নাম', phone: 'ফোন নম্বর', address: 'পূর্ণ ঠিকানা', city: 'শহর', pincode: 'পিন কোড', paymentMethod: 'পেমেন্ট পদ্ধতি', cod: 'ক্যাশ অন ডেলিভারি', upi: 'UPI পেমেন্ট', card: 'কার্ড পেমেন্ট', placeOrder: 'অর্ডার করুন', orderPlaced: 'অর্ডার সফলভাবে দেওয়া হয়েছে!', orderConfirm: 'আপনার অর্ডার নিশ্চিত হয়েছে', continueShopping: 'শপিং চালিয়ে যান' },
    experts: { title: 'বিশেষজ্ঞদের সাথে সংযোগ করুন', subtitle: 'কৃষি বিশেষজ্ঞদের কাছ থেকে ব্যক্তিগত পরামর্শ নিন', available: 'উপলব্ধ', busy: 'ব্যস্ত', startChat: 'চ্যাট শুরু করুন', typeMessage: 'আপনার বার্তা টাইপ করুন...' },
    notifications: { title: 'বিজ্ঞপ্তি', all: 'সব', unread: 'অপঠিত', weather: 'আবহাওয়া', schemes: 'প্রকল্প', orders: 'অর্ডার', markRead: 'পড়া হিসাবে চিহ্নিত করুন', noNotifications: 'কোনো বিজ্ঞপ্তি পাওয়া যায়নি' },
    common: { loading: 'লোড হচ্ছে...', error: 'ত্রুটি', success: 'সফল', cancel: 'বাতিল', save: 'সংরক্ষণ', delete: 'মুছুন', edit: 'সম্পাদনা', close: 'বন্ধ করুন' }
  },
  or: {
    nav: { home: 'ମୂଳପୃଷ୍ଠା', marketplace: 'ବଜାର', rentals: 'ଭଡ଼ା', weather: 'ପାଣିପାଗ', prices: 'ମୂଲ୍ୟ', login: 'ଲଗଇନ', getStarted: 'ଆରମ୍ଭ କରନ୍ତୁ' },
    hero: { title: 'ସ୍ମାର୍ଟ ଚାଷ', subtitle: 'ଏଠାରୁ ଆରମ୍ଭ', description: 'AI-ଚାଳିତ ଫସଲ ବିଶ୍ଳେଷଣ, ରିଅଲ-ଟାଇମ ପାଣିପାଗ ଅପଡେଟ ଏବଂ ବିଶେଷଜ୍ଞ ପରାମର୍ଶ।', cta: 'ମାଗଣା ବିଶ୍ଳେଷଣ ଆରମ୍ଭ କରନ୍ତୁ', secondary: 'ଡେମୋ ଦେଖନ୍ତୁ' },
    marketplace: { title: 'ବଜାର', subtitle: 'ଗୁଣବତ୍ତା ଉତ୍ପାଦ କିଣନ୍ତୁ', cart: 'କାର୍ଟ', search: 'ଉତ୍ପାଦ ଖୋଜନ୍ତୁ...', add: 'ଯୋଡ଼ନ୍ତୁ', checkout: 'ଚେକଆଉଟ', emptyCart: 'ଆପଣଙ୍କ କାର୍ଟ ଖାଲି' },
    checkout: { title: 'ଚେକଆଉଟ', orderSummary: 'ଅର୍ଡର ସାରାଂଶ', subtotal: 'ଉପ-ମୋଟ', tax: 'କର (5%)', delivery: 'ଡେଲିଭରି ଫି', total: 'ମୋଟ', deliveryAddress: 'ଡେଲିଭରି ଠିକଣା', fullName: 'ପୂର୍ଣ୍ଣ ନାମ', phone: 'ଫୋନ ନମ୍ବର', address: 'ପୂର୍ଣ୍ଣ ଠିକଣା', city: 'ସହର', pincode: 'ପିନ କୋଡ', paymentMethod: 'ପେମେଣ୍ଟ ପଦ୍ଧତି', cod: 'କ୍ୟାଶ ଅନ ଡେଲିଭରି', upi: 'UPI ପେମେଣ୍ଟ', card: 'କାର୍ଡ ପେମେଣ୍ଟ', placeOrder: 'ଅର୍ଡର ଦିଅନ୍ତୁ', orderPlaced: 'ଅର୍ଡର ସଫଳତାର ସହ ଦିଆଗଲା!', orderConfirm: 'ଆପଣଙ୍କ ଅର୍ଡର ନିଶ୍ଚିତ ହେଲା', continueShopping: 'ଖରିଦ ଜାରି ରଖନ୍ତୁ' },
    experts: { title: 'ବିଶେଷଜ୍ଞଙ୍କ ସହ ସଂଯୋଗ କରନ୍ତୁ', subtitle: 'କୃଷି ବିଶେଷଜ୍ଞଙ୍କଠାରୁ ବ୍ୟକ୍ତିଗତ ପରାମର୍ଶ ନିଅନ୍ତୁ', available: 'ଉପಲବ୍ଧ', busy: 'ବ୍ୟସ୍ତ', startChat: 'ଚାଟ ଆରମ୍ଭ କରନ୍ତୁ', typeMessage: 'ଆପଣଙ୍କ ବାର୍ତ୍ତା ଟାଇପ କରନ୍ତୁ...' },
    notifications: { title: 'ବିଜ୍ଞପ୍ତି', all: 'ସମସ୍ତ', unread: 'ନପଢ଼ା', weather: 'ପାଣିପାଗ', schemes: 'ଯୋଜନା', orders: 'ଅର୍ଡର', markRead: 'ପଢ଼ିଛନ୍ତି ବୋଲି ଚିହ୍ନିତ କରନ୍ତୁ', noNotifications: 'କୌଣସି ବିଜ୍ଞପ୍ତି ମିଳିଲା ନାହିଁ' },
    common: { loading: 'ଲୋଡ ହେଉଛି...', error: 'ତ୍ରୁଟି', success: 'ସଫଳ', cancel: 'ବାତିଲ', save: 'ସେଭ', delete: 'ବିଲୋପ', edit: 'ସମ୍ପାଦନା', close: 'ବନ୍ଦ' }
  },
  as: {
    nav: { home: 'হোম', marketplace: 'বজাৰ', rentals: 'ভাড়া', weather: 'বতৰ', prices: 'মূল্য', login: 'লগইন', getStarted: 'আৰম্ভ কৰক' },
    hero: { title: 'স্মাৰ্ট কৃষি', subtitle: 'ইয়াৰ পৰা আৰম্ভ কৰক', description: 'AI-চালিত শস্য বিশ্লেষণ, ৰিয়েল-টাইম বতৰ আপডেট আৰু বিশেষজ্ঞ পৰামৰ্শ।', cta: 'বিনামূলীয়া বিশ্লেষণ আৰম্ভ কৰক', secondary: 'ডেমো চাওক' },
    marketplace: { title: 'বজাৰ', subtitle: 'মানসম্পন্ন সামগ্ৰী কিনক', cart: 'কাৰ্ট', search: 'সামগ্ৰী বিচাৰক...', add: 'যোগ কৰক', checkout: 'চেকআউট', emptyCart: 'আপোনাৰ কাৰ্ট খালী' },
    checkout: { title: 'চেকআউট', orderSummary: 'অৰ্ডাৰ সাৰাংশ', subtotal: 'উপ-মুঠ', tax: 'কৰ (5%)', delivery: 'ডেলিভাৰি মাচুল', total: 'মুঠ', deliveryAddress: 'ডেলিভাৰি ঠিকনা', fullName: 'সম্পূৰ্ণ নাম', phone: 'ফোন নম্বৰ', address: 'সম্পূৰ্ণ ঠিকনা', city: 'চহৰ', pincode: 'পিন ক\'ড', paymentMethod: 'পেমেণ্ট পদ্ধতি', cod: 'কেছ অন ডেলিভাৰি', upi: 'UPI পেমেণ্ট', card: 'কাৰ্ড পেমেণ্ট', placeOrder: 'অৰ্ডাৰ দিয়ক', orderPlaced: 'অৰ্ডাৰ সফলতাৰে দিয়া হ\'ল!', orderConfirm: 'আপোনাৰ অৰ্ডাৰ নিশ্চিত হৈছে', continueShopping: 'শ্বপিং অব্যাহত ৰাখক' },
    experts: { title: 'বিশেষজ্ঞসকলৰ সৈতে সংযোগ কৰক', subtitle: 'কৃষি বিশেষজ্ঞৰ পৰা ব্যক্তিগত পৰামৰ্শ লওক', available: 'উপলব্ধ', busy: 'ব্যস্ত', startChat: 'চেট আৰম্ভ কৰক', typeMessage: 'আপোনাৰ বাৰ্তা টাইপ কৰক...' },
    notifications: { title: 'জাননী', all: 'সকলো', unread: 'অপঠিত', weather: 'বতৰ', schemes: 'আঁচনি', orders: 'অৰ্ডাৰ', markRead: 'পঢ়া বুলি চিহ্নিত কৰক', noNotifications: 'কোনো জাননী পোৱা নগ\'ল' },
    common: { loading: 'ল\'ড হৈ আছে...', error: 'ত্ৰুটি', success: 'সফল', cancel: 'বাতিল', save: 'সংৰক্ষণ', delete: 'মচি পেলাওক', edit: 'সম্পাদনা', close: 'বন্ধ কৰক' }
  },
  ur: {
    nav: { home: 'ہوم', marketplace: 'مارکیٹ', rentals: 'کرایہ', weather: 'موسم', prices: 'قیمتیں', login: 'لاگ ان', getStarted: 'شروع کریں' },
    hero: { title: 'سمارٹ کھیتی', subtitle: 'یہاں سے شروع کریں', description: 'AI سے چلنے والا فصل تجزیہ، ریئل ٹائم موسم اپڈیٹس اور ماہر مشورہ۔', cta: 'مفت تجزیہ شروع کریں', secondary: 'ڈیمو دیکھیں' },
    marketplace: { title: 'مارکیٹ', subtitle: 'معیاری مصنوعات خریدیں', cart: 'کارٹ', search: 'مصنوعات تلاش کریں...', add: 'شامل کریں', checkout: 'چیک آؤٹ', emptyCart: 'آپ کا کارٹ خالی ہے' },
    checkout: { title: 'چیک آؤٹ', orderSummary: 'آرڈر کا خلاصہ', subtotal: 'ذیلی کل', tax: 'ٹیکس (5%)', delivery: 'ڈیلیوری فیس', total: 'کل', deliveryAddress: 'ڈیلیوری پتہ', fullName: 'پورا نام', phone: 'فون نمبر', address: 'مکمل پتہ', city: 'شہر', pincode: 'پن کوڈ', paymentMethod: 'ادائیگی کا طریقہ', cod: 'کیش آن ڈیلیوری', upi: 'UPI ادائیگی', card: 'کارڈ ادائیگی', placeOrder: 'آرڈر دیں', orderPlaced: 'آرڈر کامیابی سے دیا گیا!', orderConfirm: 'آپ کا آرڈر تصدیق ہو گیا', continueShopping: 'خریداری جاری رکھیں' },
    experts: { title: 'ماہرین سے رابطہ کریں', subtitle: 'زراعت کے ماہرین سے ذاتی مشورہ حاصل کریں', available: 'دستیاب', busy: 'مصروف', startChat: 'چیٹ شروع کریں', typeMessage: 'اپنا پیغام ٹائپ کریں...' },
    notifications: { title: 'اطلاعات', all: 'سب', unread: 'نہیں پڑھا', weather: 'موسم', schemes: 'اسکیمیں', orders: 'آرڈرز', markRead: 'پڑھا ہوا نشان لگائیں', noNotifications: 'کوئی اطلاع نہیں ملی' },
    common: { loading: 'لوڈ ہو رہا ہے...', error: 'خرابی', success: 'کامیابی', cancel: 'منسوخ', save: 'محفوظ کریں', delete: 'حذف کریں', edit: 'ترمیم', close: 'بند کریں' }
  },
  ne: {
    nav: { home: 'गृहपृष्ठ', marketplace: 'बजार', rentals: 'भाडा', weather: 'मौसम', prices: 'मूल्य', login: 'लगइन', getStarted: 'सुरु गर्नुहोस्' },
    hero: { title: 'स्मार्ट खेती', subtitle: 'यहाँबाट सुरु गर्नुहोस्', description: 'AI-संचालित बाली विश्लेषण, रियल-टाइम मौसम अपडेट र विशेषज्ञ सल्लाह।', cta: 'निःशुल्क विश्लेषण सुरु गर्नुहोस्', secondary: 'डेमो हेर्नुहोस्' },
    marketplace: { title: 'बजार', subtitle: 'गुणस्तरीय उत्पादनहरू किन्नुहोस्', cart: 'कार्ट', search: 'उत्पादनहरू खोज्नुहोस्...', add: 'थप्नुहोस्', checkout: 'चेकआउट', emptyCart: 'तपाईंको कार्ट खाली छ' },
    checkout: { title: 'चेकआउट', orderSummary: 'अर्डर सारांश', subtotal: 'उप-जम्मा', tax: 'कर (5%)', delivery: 'डेलिभरी शुल्क', total: 'जम्मा', deliveryAddress: 'डेलिभरी ठेगाना', fullName: 'पूरा नाम', phone: 'फोन नम्बर', address: 'पूरा ठेगाना', city: 'शहर', pincode: 'पिन कोड', paymentMethod: 'भुक्तानी विधि', cod: 'क्याश अन डेलिभरी', upi: 'UPI भुक्तानी', card: 'कार्ड भुक्तानी', placeOrder: 'अर्डर दिनुहोस्', orderPlaced: 'अर्डर सफलतापूर्वक दिइयो!', orderConfirm: 'तपाईंको अर्डर पुष्टि भयो', continueShopping: 'किनमेल जारी राख्नुहोस्' },
    experts: { title: 'विशेषज्ञहरूसँग जोडिनुहोस्', subtitle: 'कृषि विशेषज्ञहरूबाट व्यक्तिगत सल्लाह लिनुहोस्', available: 'उपलब्ध', busy: 'व्यस्त', startChat: 'च्याट सुरु गर्नुहोस्', typeMessage: 'तपाईंको सन्देश टाइप गर्नुहोस्...' },
    notifications: { title: 'सूचनाहरू', all: 'सबै', unread: 'नपढेको', weather: 'मौसम', schemes: 'योजनाहरू', orders: 'अर्डरहरू', markRead: 'पढेको चिन्ह लगाउनुहोस्', noNotifications: 'कुनै सूचना फेला परेन' },
    common: { loading: 'लोड हुँदैछ...', error: 'त्रुटि', success: 'सफलता', cancel: 'रद्द गर्नुहोस्', save: 'सेभ गर्नुहोस्', delete: 'मेट्नुहोस्', edit: 'सम्पादन', close: 'बन्द गर्नुहोस्' }
  },
  si: {
    nav: { home: 'මුල් පිටුව', marketplace: 'වෙළඳපොළ', rentals: 'කුලිය', weather: 'කාලගුණය', prices: 'මිල', login: 'පිවිසුම', getStarted: 'ආරම්භ කරන්න' },
    hero: { title: 'ස්මාර්ට් ගොවිතැන', subtitle: 'මෙතැනින් ආරම්භ කරන්න', description: 'AI-බලගැන්වූ බෝග විශ්ලේෂණය, තත්‍ය-කාලීන කාලගුණ යාවත්කාලීන සහ විශේෂඥ උපදෙස්.', cta: 'නොමිලේ විශ්ලේෂණය ආරම්භ කරන්න', secondary: 'ආදර්ශනය බලන්න' },
    marketplace: { title: 'වෙළඳපොළ', subtitle: 'ගුණාත්මක නිෂ්පාදන මිලදී ගන්න', cart: 'කරත්තය', search: 'නිෂ්පාදන සොයන්න...', add: 'එක් කරන්න', checkout: 'පිටවීම', emptyCart: 'ඔබේ කරත්තය හිස්ය' },
    checkout: { title: 'පිටවීම', orderSummary: 'ඇණවුම් සාරාංශය', subtotal: 'උප එකතුව', tax: 'බදු (5%)', delivery: 'බෙදාහැරීම් ගාස්තුව', total: 'එකතුව', deliveryAddress: 'බෙදාහැරීම් ලිපිනය', fullName: 'සම්පූර්ණ නම', phone: 'දුරකථන අංකය', address: 'සම්පූර්ණ ලිපිනය', city: 'නගරය', pincode: 'PIN කේතය', paymentMethod: 'ගෙවීම් ක්‍රමය', cod: 'බෙදාහැරීමේදී මුදල්', upi: 'UPI ගෙවීම', card: 'කාඩ්පත් ගෙවීම', placeOrder: 'ඇණවුම් කරන්න', orderPlaced: 'ඇණවුම සාර්ථකව ලබා දුන්නා!', orderConfirm: 'ඔබේ ඇණවුම තහවුරු විය', continueShopping: 'සාප්පු සවාරිය දිගටම කරගෙන යන්න' },
    experts: { title: 'විශේෂඥයින් සමඟ සම්බන්ධ වන්න', subtitle: 'කෘෂිකාර්මික විශේෂඥයින්ගෙන් පුද්ගලික උපදෙස් ලබා ගන්න', available: 'ලබාගත හැක', busy: 'කාර්යබහුල', startChat: 'චැට් ආරම්භ කරන්න', typeMessage: 'ඔබේ පණිවිඩය ටයිප් කරන්න...' },
    notifications: { title: 'දැනුම්දීම්', all: 'සියල්ල', unread: 'නොකියවූ', weather: 'කාලගුණය', schemes: 'යෝජනා', orders: 'ඇණවුම්', markRead: 'කියවූ ලෙස සලකුණු කරන්න', noNotifications: 'දැනුම්දීම් හමු නොවීය' },
    common: { loading: 'පූරණය වෙමින්...', error: 'දෝෂය', success: 'සාර්ථකයි', cancel: 'අවලංගු කරන්න', save: 'සුරකින්න', delete: 'මකන්න', edit: 'සංස්කරණය', close: 'වසන්න' }
  },
  es: {
    nav: { home: 'Inicio', marketplace: 'Mercado', rentals: 'Alquileres', weather: 'Clima', prices: 'Precios', login: 'Iniciar sesión', getStarted: 'Comenzar' },
    hero: { title: 'Agricultura Inteligente', subtitle: 'Comienza Aquí', description: 'Análisis de cultivos con IA, actualizaciones meteorológicas en tiempo real y asesoramiento experto.', cta: 'Iniciar Análisis Gratuito', secondary: 'Ver Demo' },
    marketplace: { title: 'Mercado', subtitle: 'Compra productos de calidad', cart: 'Carrito', search: 'Buscar productos...', add: 'Agregar', checkout: 'Pagar', emptyCart: 'Tu carrito está vacío' },
    checkout: { title: 'Pagar', orderSummary: 'Resumen del Pedido', subtotal: 'Subtotal', tax: 'Impuesto (5%)', delivery: 'Envío', total: 'Total', deliveryAddress: 'Dirección de Entrega', fullName: 'Nombre Completo', phone: 'Teléfono', address: 'Dirección Completa', city: 'Ciudad', pincode: 'Código Postal', paymentMethod: 'Método de Pago', cod: 'Pago Contra Entrega', upi: 'Pago UPI', card: 'Pago con Tarjeta', placeOrder: 'Realizar Pedido', orderPlaced: '¡Pedido Realizado!', orderConfirm: 'Tu pedido ha sido confirmado', continueShopping: 'Seguir Comprando' },
    experts: { title: 'Conecta con Expertos', subtitle: 'Obtén asesoramiento personalizado de especialistas agrícolas', available: 'Disponible', busy: 'Ocupado', startChat: 'Iniciar Chat', typeMessage: 'Escribe tu mensaje...' },
    notifications: { title: 'Notificaciones', all: 'Todas', unread: 'No leídas', weather: 'Clima', schemes: 'Programas', orders: 'Pedidos', markRead: 'Marcar como leído', noNotifications: 'No se encontraron notificaciones' },
    common: { loading: 'Cargando...', error: 'Error', success: 'Éxito', cancel: 'Cancelar', save: 'Guardar', delete: 'Eliminar', edit: 'Editar', close: 'Cerrar' }
  },
  fr: {
    nav: { home: 'Accueil', marketplace: 'Marché', rentals: 'Locations', weather: 'Météo', prices: 'Prix', login: 'Connexion', getStarted: 'Commencer' },
    hero: { title: 'Agriculture Intelligente', subtitle: 'Commence Ici', description: 'Analyse des cultures par IA, mises à jour météo en temps réel et conseils d\'experts.', cta: 'Commencer l\'Analyse Gratuite', secondary: 'Voir la Démo' },
    marketplace: { title: 'Marché', subtitle: 'Achetez des produits de qualité', cart: 'Panier', search: 'Rechercher des produits...', add: 'Ajouter', checkout: 'Commander', emptyCart: 'Votre panier est vide' },
    checkout: { title: 'Commander', orderSummary: 'Résumé de la Commande', subtotal: 'Sous-total', tax: 'Taxe (5%)', delivery: 'Livraison', total: 'Total', deliveryAddress: 'Adresse de Livraison', fullName: 'Nom Complet', phone: 'Téléphone', address: 'Adresse Complète', city: 'Ville', pincode: 'Code Postal', paymentMethod: 'Mode de Paiement', cod: 'Paiement à la Livraison', upi: 'Paiement UPI', card: 'Paiement par Carte', placeOrder: 'Passer la Commande', orderPlaced: 'Commande Passée!', orderConfirm: 'Votre commande a été confirmée', continueShopping: 'Continuer les Achats' },
    experts: { title: 'Connectez-vous aux Experts', subtitle: 'Obtenez des conseils personnalisés de spécialistes agricoles', available: 'Disponible', busy: 'Occupé', startChat: 'Démarrer le Chat', typeMessage: 'Tapez votre message...' },
    notifications: { title: 'Notifications', all: 'Toutes', unread: 'Non lues', weather: 'Météo', schemes: 'Programmes', orders: 'Commandes', markRead: 'Marquer comme lu', noNotifications: 'Aucune notification trouvée' },
    common: { loading: 'Chargement...', error: 'Erreur', success: 'Succès', cancel: 'Annuler', save: 'Sauvegarder', delete: 'Supprimer', edit: 'Modifier', close: 'Fermer' }
  },
  ar: {
    nav: { home: 'الرئيسية', marketplace: 'السوق', rentals: 'الإيجارات', weather: 'الطقس', prices: 'الأسعار', login: 'تسجيل الدخول', getStarted: 'ابدأ' },
    hero: { title: 'الزراعة الذكية', subtitle: 'تبدأ هنا', description: 'تحليل المحاصيل بالذكاء الاصطناعي، تحديثات الطقس الفورية ونصائح الخبراء.', cta: 'ابدأ التحليل المجاني', secondary: 'شاهد العرض' },
    marketplace: { title: 'السوق', subtitle: 'اشترِ منتجات عالية الجودة', cart: 'السلة', search: 'ابحث عن المنتجات...', add: 'أضف', checkout: 'الدفع', emptyCart: 'سلتك فارغة' },
    checkout: { title: 'الدفع', orderSummary: 'ملخص الطلب', subtotal: 'المجموع الفرعي', tax: 'الضريبة (5%)', delivery: 'رسوم التوصيل', total: 'المجموع', deliveryAddress: 'عنوان التوصيل', fullName: 'الاسم الكامل', phone: 'رقم الهاتف', address: 'العنوان الكامل', city: 'المدينة', pincode: 'الرمز البريدي', paymentMethod: 'طريقة الدفع', cod: 'الدفع عند الاستلام', upi: 'دفع UPI', card: 'الدفع بالبطاقة', placeOrder: 'تأكيد الطلب', orderPlaced: 'تم تقديم الطلب بنجاح!', orderConfirm: 'تم تأكيد طلبك', continueShopping: 'متابعة التسوق' },
    experts: { title: 'تواصل مع الخبراء', subtitle: 'احصل على نصائح شخصية من المتخصصين الزراعيين', available: 'متاح', busy: 'مشغول', startChat: 'ابدأ المحادثة', typeMessage: 'اكتب رسالتك...' },
    notifications: { title: 'الإشعارات', all: 'الكل', unread: 'غير مقروء', weather: 'الطقس', schemes: 'البرامج', orders: 'الطلبات', markRead: 'تحديد كمقروء', noNotifications: 'لا توجد إشعارات' },
    common: { loading: 'جاري التحميل...', error: 'خطأ', success: 'نجاح', cancel: 'إلغاء', save: 'حفظ', delete: 'حذف', edit: 'تعديل', close: 'إغلاق' }
  },
  zh: {
    nav: { home: '首页', marketplace: '市场', rentals: '租赁', weather: '天气', prices: '价格', login: '登录', getStarted: '开始' },
    hero: { title: '智慧农业', subtitle: '从这里开始', description: 'AI驱动的作物分析、实时天气更新和专家建议。', cta: '开始免费分析', secondary: '观看演示' },
    marketplace: { title: '市场', subtitle: '购买优质产品', cart: '购物车', search: '搜索产品...', add: '添加', checkout: '结账', emptyCart: '您的购物车是空的' },
    checkout: { title: '结账', orderSummary: '订单摘要', subtotal: '小计', tax: '税费 (5%)', delivery: '配送费', total: '总计', deliveryAddress: '配送地址', fullName: '全名', phone: '电话号码', address: '完整地址', city: '城市', pincode: '邮编', paymentMethod: '支付方式', cod: '货到付款', upi: 'UPI支付', card: '卡支付', placeOrder: '下单', orderPlaced: '订单成功！', orderConfirm: '您的订单已确认', continueShopping: '继续购物' },
    experts: { title: '联系专家', subtitle: '获取农业专家的个性化建议', available: '可用', busy: '忙碌', startChat: '开始聊天', typeMessage: '输入您的消息...' },
    notifications: { title: '通知', all: '全部', unread: '未读', weather: '天气', schemes: '计划', orders: '订单', markRead: '标记为已读', noNotifications: '未找到通知' },
    common: { loading: '加载中...', error: '错误', success: '成功', cancel: '取消', save: '保存', delete: '删除', edit: '编辑', close: '关闭' }
  }
};
