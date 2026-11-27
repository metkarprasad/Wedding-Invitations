import { templateAudioConfig } from './audioConfig';

/**
 * Separate Configuration Object — Template 4: Maharashtrian Heritage Wedding
 * --------------------------------------------------------------------------
 * Replace any field below (names, photos, parents, venue, events, audio)
 * to personalize this template for a customer without touching UI components.
 */

export const heritageData = {
  templateId: 'heritage',
  couple: {
    bride: {
      honorific: 'चि. सौ. कां.',
      firstName: 'प्रिया',
      fullName: 'चि. सौ. कां. प्रिया राजेश देशमुख',
      shortIntro: 'माहेरच्या अंगणातून सासरच्या दारात...',
      familyLine: 'श्री. राजेश वसंतराव देशमुख व सौ. सुनंदा देशमुख यांची सुकन्या',
    },
    groom: {
      honorific: 'चि.',
      firstName: 'आदित्य',
      fullName: 'चि. आदित्य प्रकाश कुलकर्णी',
      shortIntro: 'परंपरा, संस्कार आणि विश्वासाचे पावन नाते...',
      familyLine: 'श्री. प्रकाश दत्तात्रय कुलकर्णी व सौ. वैशाली कुलकर्णी यांचे सुपुत्र',
    },
    togetherHeading: 'प्रिया आणि आदित्य',
    togetherCaption: 'पैठणीच्या जरतारी काठांसारखे अखंड, तेजस्वी आणि मंगलमय सहजीवन.',
  },

  photos: {
    bride: {
      src: '/images/bride-maharashtrian.jpg',
      alt: 'नववधू चि. सौ. कां. प्रिया पारंपारिक नथ, मुंडावळ्या व आरती थाळीसह',
      objectPosition: 'center 16%',
    },
    groom: {
      src: '/images/groom-sherwani.jpg',
      alt: 'वर चि. आदित्य पारंपारिक शेरवानीत',
      objectPosition: 'center 15%',
    },
    couple: {
      src: '/images/couple-ceremony.jpg',
      alt: 'प्रिया आणि आदित्य — शुभविवाह मंगल प्रसंग',
      objectPosition: 'center 16%',
    },
    heritageWada: {
      src: '/images/peshwa-wada.jpg',
      alt: 'पेशवेकालीन ऐतिहासिक वास्तुशिल्प — शनिवारवाडा, पुणे',
      objectPosition: 'center center',
    },
    templePalace: {
      src: '/images/palace-udaipur.jpg',
      alt: 'पारंपारिक दगडी कमानी व झरोखे',
      objectPosition: 'center center',
    },
    ritualAccent: {
      src: '/images/ritual-hands.jpg',
      alt: 'मंगल अक्षता व विधी',
      objectPosition: 'center center',
    },
  },

  invitation: {
    ganeshInvocation: '॥ श्री गणेशाय नमः ॥',
    coverTagline: 'पेशवाई परंपरा आणि मराठमोळा मंगल परिणय',
    openButtonLabel: 'निमंत्रण उघडा',
    heading: 'सस्नेह निमंत्रण',
    message:
      'आमच्या लाडक्या कन्येच्या शुभविवाह सोहळ्यास आपण सहकुटुंब उपस्थित राहून वधू-वरांस शुभाशीर्वाद द्यावेत, ही नम्र विनंती.',
    closingMessage:
      'आपली मंगल उपस्थिती आणि आशीर्वाद हीच आमच्यासाठी सर्वात मोठी भेट आहे.',
    closingSignOff: 'आपले स्नेहाभिलाषी — समस्त देशमुख व कुलकर्णी परिवार',
  },

  weddingDate: {
    iso: '2026-12-18T11:35:00+05:30',
    dayMarathi: 'शुक्रवार',
    dateMarathi: '१८ डिसेंबर २०२६',
    tithiMarathi: 'मार्गशीर्ष शुक्ल नवमी, शके १९४८',
    muhurtLabel: 'शुभ मुहूर्त',
    muhurtTime: 'सकाळी ११ वा. ३५ मि.',
  },

  venue: {
    name: 'पेशवा हेरिटेज वाडा व मंगल कार्यालय',
    address: 'शनिवार पेठ, टिळक रोड जवळ, पुणे - ४११०३०',
    city: 'पुणे, महाराष्ट्र',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Shaniwar+Peth+Pune+Maharashtra',
    mapButtonLabel: 'विवाह स्थळाचा नकाशा पहा',
  },

  events: [
    {
      id: 'haldi',
      numberMarathi: '०१',
      title: 'हळदी समारंभ',
      subtitle: 'सौभाग्याच्या हळदीचा मंगल सडा आणि पारंपारिक गीते',
      date: 'गुरुवार, १७ डिसेंबर २०२६',
      time: 'सकाळी १०:०० वाजता',
      venue: 'देशमुख वाडा (आंगण मंडप), कोथरूड, पुणे',
      accentTag: 'सकाळचा विधी',
    },
    {
      id: 'mehndi',
      numberMarathi: '०२',
      title: 'मेहंदी समारंभ',
      subtitle: 'हिरव्या मेंदीचा गहिरा रंग आणि सखींचा आनंदोत्सव',
      date: 'गुरुवार, १७ डिसेंबर २०२६',
      time: 'दुपारी ४:०० वाजता',
      venue: 'तुळशीबाग लॉन्स, पुणे',
      accentTag: 'दुपारचा सोहळा',
    },
    {
      id: 'vivah',
      numberMarathi: '०३',
      title: 'विवाह सोहळा',
      subtitle: 'मंगलाष्टके, अंतरपाट आणि सप्तपदीचा पावन क्षण',
      date: 'शुक्रवार, १८ डिसेंबर २०२६',
      time: 'सकाळी ११:३५ वाजता (अभिजित मुहूर्त)',
      venue: 'पेशवा हेरिटेज वाडा, शनिवार पेठ, पुणे',
      accentTag: 'मुख्य मुहूर्त',
    },
    {
      id: 'reception',
      numberMarathi: '०४',
      title: 'स्वागत समारंभ',
      subtitle: 'स्नेहभोजन आणि नवदांपत्य शुभाशीर्वाद',
      date: 'शुक्रवार, १८ डिसेंबर २०२६',
      time: 'सायंकाळी ७:०० वाजता',
      venue: 'पेशवा हेरिटेज वाडा (दरबार प्रांगण), पुणे',
      accentTag: 'सायंकाळचे स्वागत',
    },
  ],

  families: {
    brideSide: {
      heading: 'वधू परिवार',
      familyName: 'देशमुख घराणे, पुणे',
      parents: ['श्री. राजेश वसंतराव देशमुख', 'सौ. सुनंदा राजेश देशमुख'],
      relatives: 'समस्त देशमुख व आप्तस्वकीय मंडळी',
    },
    groomSide: {
      heading: 'वर परिवार',
      familyName: 'कुलकर्णी घराणे, सातारा',
      parents: ['श्री. प्रकाश दत्तात्रय कुलकर्णी', 'सौ. वैशाली प्रकाश कुलकर्णी'],
      relatives: 'समस्त कुलकर्णी व स्नेही परिवारातर्फे स्वागत',
    },
  },

  // Configurable instrumental audio path (replaceable in audioConfig.js or here)
  backgroundMusic: templateAudioConfig.heritage,
};
