/**
 * Centralized Wedding Data Configuration
 * --------------------------------------
 * Customer-ready data layer for QR-based personalized Marathi wedding invitations.
 * Replace photos, names, family details, dates, events, or venue details here
 * to personalize any of the three invitation templates.
 */

export const weddingData = {
  couple: {
    bride: {
      honorific: 'चि. सौ. कां.',
      firstName: 'प्रिया',
      fullName: 'चि. सौ. कां. प्रिया राजेश देशमुख',
      shortIntro: 'आमच्या घरातील आनंदाचा क्षण...',
      subTitle: 'श्री. राजेश व सौ. सुनंदा देशमुख यांची लाडकी सुकन्या',
    },
    groom: {
      honorific: 'चि.',
      firstName: 'आदित्य',
      fullName: 'चि. आदित्य प्रकाश कुलकर्णी',
      shortIntro: 'संस्कृती, प्रेम आणि विश्वासाची मंगल गाठ...',
      subTitle: 'श्री. प्रकाश व सौ. वैशाली कुलकर्णी यांचे सुपुत्र',
    },
    togetherHeading: 'प्रिया आणि आदित्य',
    togetherMessage:
      'दोन मने, दोन कुटुंबे आणि एका नव्या आयुष्याची मंगलमय सुरुवात. आपल्या स्नेहपूर्ण उपस्थितीने हा सोहळा अधिक अविस्मरणीय करावा.',
    poeticQuote:
      'सप्तपदीच्या सात पावलांनी जुळलेली मने, आयुष्यभराच्या स्नेहाचा मंगल प्रवास...',
  },

  // Centralized replaceable photography paths (local /images/... or external CDN URLs)
  photos: {
    bride: {
      src: '/images/bride-maharashtrian.jpg',
      alt: 'नववधू चि. सौ. कां. प्रिया पारंपारिक मराठमोळ्या वेशभूषेत',
      objectPosition: 'center 18%',
    },
    brideEditorial: {
      src: '/images/bride-editorial.jpg',
      alt: 'नववधू चि. सौ. कां. प्रिया पारंपारिक नथ व पैठणी वेशभूषेत',
      objectPosition: 'center 18%',
    },
    groom: {
      src: '/images/groom-sherwani.jpg',
      alt: 'वर चि. आदित्य पारंपारिक शेरवानीमध्ये',
      objectPosition: 'center 14%',
    },
    couple: {
      src: '/images/couple-maharashtrian.jpg',
      alt: 'प्रिया आणि आदित्य — पारंपारिक मराठमोळे नवदांपत्य',
      objectPosition: 'center 18%',
    },
    coupleCeremony: {
      src: '/images/couple-ceremony.jpg',
      alt: 'नवदांपत्य पारंपारिक विवाह सोहळ्यात',
      objectPosition: 'center 16%',
    },
    coupleMandap: {
      src: '/images/couple-mandap.jpg',
      alt: 'विवाह मंडपात नवदांपत्य',
      objectPosition: 'center 20%',
    },
    ritualAccent: {
      src: '/images/ritual-hands.jpg',
      alt: 'मंगल विधी — मेहंदी व अक्षता',
      objectPosition: 'center center',
    },
    brideMehndi: {
      src: '/images/bride-mehndi.jpg',
      alt: 'सौभाग्याचे सुवर्णालंकार आणि मेंदी',
      objectPosition: 'center 25%',
    },
    mehndiDetail: {
      src: '/images/mehndi-detail.jpg',
      alt: 'वधूच्या हातावरील नाजूक मेंदी नक्षीकाम',
      objectPosition: 'center center',
    },
    venuePalace: {
      src: '/images/palace-jaipur.jpg',
      alt: 'शाही राजवाडा विवाह स्थळ',
      objectPosition: 'center center',
    },
    venueHeritage: {
      src: '/images/palace-udaipur.jpg',
      alt: 'पारंपारिक वास्तूशिल्प व झरोखे',
      objectPosition: 'center center',
    },
    venueSunset: {
      src: '/images/lake-palace-sunset.jpg',
      alt: 'संध्याकाळच्या सोनेरी प्रकाशातील विवाह स्थळ',
      objectPosition: 'center 40%',
    },
  },

  invitation: {
    auspiciousInvocation: '॥ श्री गणेशाय नमः ॥',
    tagline: 'शुभमंगल परिणय सोहळा',
    heading: 'सस्नेह निमंत्रण',
    message:
      'आमच्या प्रिय कन्येच्या शुभविवाह सोहळ्यास आपण सहकुटुंब उपस्थित राहून नवदांपत्यास शुभाशीर्वाद द्यावेत, ही नम्र विनंती.',
    closingBlessing: 'आपली उपस्थिती आणि आशीर्वाद हेच आमच्यासाठी अनमोल भेट आहे.',
    closingSignOff: 'आपले स्नेही — समस्त देशमुख व कुलकर्णी परिवार',
  },

  weddingDate: {
    iso: '2026-12-18T11:35:00+05:30',
    dayMarathi: 'शुक्रवार',
    dateMarathi: '१८ डिसेंबर २०२६',
    shortDate: '१८.१२.२०२६',
    tithiMarathi: 'मार्गशीर्ष शुक्ल नवमी, शके १९४८',
    muhurtLabel: 'शुभ मुहूर्त',
    muhurtTime: 'सकाळी ११ वा. ३५ मि.',
  },

  venue: {
    name: 'राजवाडा मंगल कार्यालय',
    hallDetail: 'मुख्य मयूर मंडप',
    address: 'लक्ष्मी रोड जवळ, कोथरूड, पुणे - ४११०३८',
    city: 'पुणे, महाराष्ट्र',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kothrud+Pune+Maharashtra',
    mapButtonLabel: 'विवाह स्थळाचा नकाशा पहा',
  },

  events: [
    {
      id: 'haldi',
      numberMarathi: '०१',
      title: 'हळदी समारंभ',
      subtitle: 'पिवळ्या रंगाची मंगलमय उधळण',
      date: 'गुरुवार, १७ डिसेंबर २०२६',
      time: 'सकाळी १०:०० वाजता',
      venue: 'देशमुख निवासस्थान (आंगण मंडप), कोथरूड, पुणे',
      accentTag: 'सकाळचा विधी',
    },
    {
      id: 'mehndi',
      numberMarathi: '०२',
      title: 'मेहंदी समारंभ',
      subtitle: 'सौभाग्याच्या मेंदीचा रंग आणि लोकगीते',
      date: 'गुरुवार, १७ डिसेंबर २०२६',
      time: 'दुपारी ४:०० वाजता',
      venue: 'गुलमोहर लॉन्स, कोथरूड, पुणे',
      accentTag: 'सायंकाळचा सोहळा',
    },
    {
      id: 'vivah',
      numberMarathi: '०३',
      title: 'विवाह सोहळा',
      subtitle: 'मंगलाष्टके आणि सप्तपदीचा पावन क्षण',
      date: 'शुक्रवार, १८ डिसेंबर २०२६',
      time: 'सकाळी ११:३५ वाजता (शुभ मुहूर्त)',
      venue: 'राजवाडा मंगल कार्यालय, कोथरूड, पुणे',
      accentTag: 'मुख्य मुहूर्त',
    },
    {
      id: 'reception',
      numberMarathi: '०४',
      title: 'स्वागत समारंभ',
      subtitle: 'स्नेहभोजन आणि नवदांपत्य शुभाशीर्वाद',
      date: 'शुक्रवार, १८ डिसेंबर २०२६',
      time: 'सायंकाळी ७:०० वाजता',
      venue: 'राजवाडा मंगल कार्यालय (भव्य प्रांगण), पुणे',
      accentTag: 'स्नेहभोजन',
    },
  ],

  families: {
    brideSide: {
      heading: 'वधू परिवार',
      familyName: 'देशमुख कुटुंबीय, पुणे',
      parents: ['श्री. राजेश वसंतराव देशमुख', 'सौ. सुनंदा राजेश देशमुख'],
      eldersNote: 'कै. वसंतराव देशमुख यांच्या आशीर्वादाने',
      relatives: 'समस्त देशमुख व आप्तस्वकीय परिवार',
    },
    groomSide: {
      heading: 'वर परिवार',
      familyName: 'कुलकर्णी कुटुंबीय, सातारा',
      parents: ['श्री. प्रकाश दत्तात्रय कुलकर्णी', 'सौ. वैशाली प्रकाश कुलकर्णी'],
      eldersNote: 'श्री. दत्तात्रय कुलकर्णी यांच्या आशीर्वादाने',
      relatives: 'समस्त कुलकर्णी व स्नेही परिवार',
    },
  },
};

export const templateCatalog = [
  {
    id: 'royal',
    route: '/template/royal',
    marathiTitle: 'शाही मराठमोळा विवाह',
    englishLabel: 'Royal Heritage Edition',
    tagline: 'बर्गंडी, पुरातन सुवर्ण नक्षी, राजवाडा छायाचित्रे आणि पेशवाई राजेशाही थाटातील निमंत्रण.',
    palette: ['#3E0A14', '#D4AF37', '#FAF3E4'],
    previewPhoto: '/images/bride-maharashtrian.jpg',
    highlights: ['रेशमी पडदा व सुवर्ण कमान अनावरण', 'राजवाडा पार्श्वभूमी व शाही वेळापत्रक', 'पेशवाई पत्रिका मांडणी'],
  },
  {
    id: 'minimal',
    route: '/template/minimal',
    marathiTitle: 'आधुनिक अभिजात निमंत्रण',
    englishLabel: 'Modern Editorial Edition',
    tagline: 'हस्तिदंती, शॅम्पेन आणि सेज हिरव्या रंगातील लक्झरी वेडिंग मॅगझिन शैलीची मांडणी.',
    palette: ['#FAF8F3', '#4F6352', '#EFE7D8'],
    previewPhoto: '/images/bride-editorial.jpg',
    highlights: ['फुल-ब्लीड संपादकीय मुखपृष्ठ', 'नाजूक वनस्पती व रेषात्मक मांडणी', 'मॅक्रो दागिने व मेंदी छायाचित्रे'],
  },
  {
    id: 'romantic',
    route: '/template/romantic',
    marathiTitle: 'रोमँटिक सिनेमॅटिक निमंत्रण',
    englishLabel: 'Romantic Cinematic Edition',
    tagline: 'डस्टी रोझ, पीच आणि गुलाबी सुवर्ण छटांमधील एका विवाह चित्रपटासारखा अनुभव.',
    palette: ['#FDF4F5', '#C87A82', '#FCE7DC'],
    previewPhoto: '/images/couple-maharashtrian.jpg',
    highlights: ['सिनेमॅटिक फिल्म-स्टील अनावरण', 'हळुवार तरंगणाऱ्या गुलाब पाकळ्या', 'संध्याकाळच्या प्रकाशातील स्थळ दर्शन'],
  },
  {
    id: 'heritage',
    route: '/template/heritage',
    marathiTitle: 'मराठमोळा पेशवाई वारसा',
    englishLabel: 'Maharashtrian Heritage Wedding',
    tagline: 'शाही लाल, गडद मरून, केशरी आणि पैठणी जरतारी काठांमधील सनई व स्वयंचलित निमंत्रण.',
    palette: ['#6B0F1A', '#D4AF37', '#FAF3E4'],
    previewPhoto: '/images/peshwa-wada.jpg',
    highlights: ['गणेश वंदन कव्हर व सनई वादन', 'शनिवारवाडा व पैठणी काठ सजावट', 'स्वयंचलित सादरीकरण प्रवास'],
  },
  {
    id: 'destination',
    route: '/template/destination',
    marathiTitle: 'लक्झरी डेस्टिनेशन विवाह',
    englishLabel: 'Luxury Destination Wedding',
    tagline: 'शॅम्पेन, हस्तिदंती आणि डस्टी रोझ रंगातील रिसॉर्ट छायाचित्रण व बासरी संगीतासह आमंत्रण.',
    palette: ['#F3ECE1', '#C98C90', '#FCF9F4'],
    previewPhoto: '/images/lake-palace-sunset.jpg',
    highlights: ['रिसॉर्ट व सरोवर छायाचित्रण', 'बासरी-संतूर वाद्यसंगीत', 'अधिकृत ६-पृष्ठीय संवादात्मक गॅलरी'],
  },
];
