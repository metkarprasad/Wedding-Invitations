import { templateAudioConfig } from './audioConfig';

/**
 * Separate Configuration Object — Template 5: Luxury Destination Wedding
 * ----------------------------------------------------------------------
 * Replace any field below (names, photos, parents, venue, events, audio, gallery)
 * to personalize this template for a customer without touching UI components.
 */

export const destinationData = {
  templateId: 'destination',
  couple: {
    bride: {
      honorific: 'चि. सौ. कां.',
      firstName: 'अनन्या',
      fullName: 'चि. सौ. कां. अनन्या संजय पटवर्धन',
      shortIntro: 'प्रेम, स्वप्ने आणि एका नव्या पहाटेची साद...',
      familyLine: 'श्री. संजय व सौ. मेघा पटवर्धन यांची कन्या',
    },
    groom: {
      honorific: 'चि.',
      firstName: 'रोहन',
      fullName: 'चि. रोहन विवेक जोशी',
      shortIntro: 'साथ आयुष्यभराची, विश्वास अनमोल...',
      familyLine: 'श्री. विवेक व सौ. अश्विनी जोशी यांचे सुपुत्र',
    },
    togetherHeading: 'अनन्या आणि रोहन',
    storyTitle: 'दोन मनांचा सुंदर प्रवास...',
    storyParagraph:
      'सरोवराच्या शांत लाटांसाक्षीने आणि संध्याकाळच्या सोनेरी प्रकाशात आमच्या आयुष्याचा नवा अध्याय सुरू होत आहे.',
  },

  photos: {
    bride: {
      src: '/images/bride-editorial.jpg',
      alt: 'वधू चि. सौ. कां. अनन्या संपादकीय छायाचित्र',
      objectPosition: 'center 18%',
    },
    groom: {
      src: '/images/groom-sherwani.jpg',
      alt: 'वर चि. रोहन पारंपारिक शेरवानीमध्ये',
      objectPosition: 'center 15%',
    },
    coupleHero: {
      src: '/images/couple-maharashtrian.jpg',
      alt: 'अनन्या आणि रोहन — निसर्गसान्निध्यातील क्षण',
      objectPosition: 'center 20%',
    },
    coupleSecondary: {
      src: '/images/couple-mandap.jpg',
      alt: 'अनन्या आणि रोहन विवाह मंडपात',
      objectPosition: 'center 18%',
    },
    destinationVenue: {
      src: '/images/lake-palace-sunset.jpg',
      alt: 'लेक पॅलेस रिसॉर्ट — संध्याकाळचे डेस्टिनेशन विवाह स्थळ',
      objectPosition: 'center 42%',
    },
    gallery: [
      {
        id: 'gal-1',
        src: '/images/couple-maharashtrian.jpg',
        caption: 'मुंडावळ्या आणि स्मितहास्याचा गोड क्षण',
        objectPosition: 'center 20%',
      },
      {
        id: 'gal-2',
        src: '/images/bride-mehndi.jpg',
        caption: 'सौभाग्याचे सुवर्णालंकार आणि रेशमी साज',
        objectPosition: 'center 25%',
      },
      {
        id: 'gal-3',
        src: '/images/mehndi-detail.jpg',
        caption: 'मेंदीच्या नाजूक रेषांत सजलेली स्वप्ने',
        objectPosition: 'center center',
      },
      {
        id: 'gal-4',
        src: '/images/couple-ceremony.jpg',
        caption: 'सप्तपदीच्या वचनांची सोनेरी गाठ',
        objectPosition: 'center 16%',
      },
    ],
  },

  invitation: {
    auspiciousInvocation: '॥ शुभमंगल ॥',
    openButtonLabel: 'निमंत्रण उघडा',
    heading: 'दोन मनांचा सुंदर प्रवास...',
    message:
      'आपल्या प्रेमाच्या आणि आशीर्वादाच्या साक्षीने आमच्या आयुष्यातील नव्या प्रवासाची सुरुवात होत आहे. या आनंदाच्या क्षणी आपली उपस्थिती आम्हाला लाभावी, ही मनापासून इच्छा.',
    closingThankYou:
      'आमच्या या स्वप्नवत प्रवासात सहभागी झाल्याबद्दल मनापासून धन्यवाद. आपला स्नेह सदैव सोबत राहो.',
    closingSignOff: 'सस्नेह — अनन्या, रोहन आणि पटवर्धन व जोशी परिवार',
  },

  weddingDate: {
    iso: '2026-12-27T17:15:00+05:30',
    dayMarathi: 'रविवार',
    dateMarathi: '२७ डिसेंबर २०२६',
    shortDate: '२७.१२.२०२६',
    muhurtLabel: 'सूर्यास्त विवाह मुहूर्त',
    muhurtTime: 'सायंकाळी ५ वा. १५ मि.',
  },

  venue: {
    name: 'सरोवर हेरिटेज लेक रिसॉर्ट',
    resortDetail: 'लवासा-मुळशी तलाव किनारा, मुख्य लॉन मंडप',
    address: 'मुळशी तलाव परिसर, पौड रोड, पुणे - ४१२१०८',
    city: 'मुळशी, पुणे',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Mulshi+Lake+Pune+Maharashtra',
    mapButtonLabel: 'रिसॉर्टचा नकाशा पहा',
  },

  events: [
    {
      id: 'haldi',
      numberMarathi: '०१',
      title: 'हळदी समारंभ',
      subtitle: 'फुलांच्या पाकळ्या आणि पिवळ्या उन्हात बहरलेला सकाळचा सोहळा',
      date: 'शनिवार, २६ डिसेंबर २०२६',
      time: 'सकाळी १०:३० वाजता',
      venue: 'सरोवर पूलसाइड कोर्टयार्ड, मुळशी',
      accentTag: 'फ्लोरल मॉर्निंग',
    },
    {
      id: 'mehndi',
      numberMarathi: '०२',
      title: 'मेहंदी व संगीत संध्या',
      subtitle: 'मेंदीचा सुगंध, सतार-बासरीचे सूर आणि तारकांखालील मेजवानी',
      date: 'शनिवार, २६ डिसेंबर २०२६',
      time: 'सायंकाळी ५:०० वाजता',
      venue: 'बोगनवेलिया गार्डन पॅव्हेलियन, मुळशी',
      accentTag: 'सनसेट संध्या',
    },
    {
      id: 'vivah',
      numberMarathi: '०३',
      title: 'विवाह सोहळा',
      subtitle: 'सरोवराकाठी मावळत्या सूर्याच्या साक्षीने मंगल परिणय',
      date: 'रविवार, २७ डिसेंबर २०२६',
      time: 'सायंकाळी ५:१५ वाजता (गोधूली मुहूर्त)',
      venue: 'सरोवर हेरिटेज लेक रिसॉर्ट, मुळशी, पुणे',
      accentTag: 'मुख्य विवाह',
    },
    {
      id: 'reception',
      numberMarathi: '०४',
      title: 'स्वागत समारंभ',
      subtitle: 'मेणबत्त्यांच्या प्रकाशात स्नेहभोजन आणि शुभेच्छा सोहळा',
      date: 'रविवार, २७ डिसेंबर २०२६',
      time: 'रात्री ८:०० वाजता',
      venue: 'क्रिस्टल लेक बॉलरूम व टेरेस, मुळशी',
      accentTag: 'रॉयल डिनर',
    },
  ],

  families: {
    brideSide: {
      heading: 'वधू परिवार',
      parents: ['श्री. संजय पटवर्धन', 'सौ. मेघा पटवर्धन'],
    },
    groomSide: {
      heading: 'वर परिवार',
      parents: ['श्री. विवेक जोशी', 'सौ. अश्विनी जोशी'],
    },
  },

  // Configurable instrumental audio path (replaceable in audioConfig.js or here)
  backgroundMusic: templateAudioConfig.destination,
};
