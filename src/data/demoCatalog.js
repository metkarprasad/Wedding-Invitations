/**
 * Marketing Demo Catalog
 * ----------------------
 * Maps each of the five existing wedding invitation templates to its
 * independent marketing demo route (`/demo/<id>`).
 */

export const demoCatalog = [
  {
    id: 'royal',
    demoPath: '/demo/royal',
    englishName: 'Royal Marathi Wedding',
    marathiName: 'शाही मराठमोळा विवाह',
    description:
      'Deep burgundy, antique gold, and palace architecture with Peshwai arch reveals and traditional Patrika styling.',
    sampleCouple: 'चि. सौ. कां. प्रिया & चि. आदित्य',
    previewImage: '/images/bride-maharashtrian.jpg',
    qrFilename: 'qr-demo-royal-marathi.png',
    palette: ['#3E0A14', '#D4AF37', '#FAF3E4'],
  },
  {
    id: 'minimal',
    demoPath: '/demo/minimal',
    englishName: 'Minimal Luxury Editorial',
    marathiName: 'आधुनिक अभिजात निमंत्रण',
    description:
      'Ivory, champagne, and sage green luxury magazine layout with asymmetric editorial spreads and macro craft details.',
    sampleCouple: 'चि. सौ. कां. प्रिया & चि. आदित्य',
    previewImage: '/images/bride-editorial.jpg',
    qrFilename: 'qr-demo-minimal-luxury.png',
    palette: ['#FAF8F3', '#4F6352', '#EFE7D8'],
  },
  {
    id: 'romantic',
    demoPath: '/demo/romantic',
    englishName: 'Romantic Cinematic',
    marathiName: 'रोमँटिक सिनेमॅटिक निमंत्रण',
    description:
      'Dusty rose, peach, and warm dusk photography styled like an interactive romantic wedding film.',
    sampleCouple: 'चि. सौ. कां. प्रिया & चि. आदित्य',
    previewImage: '/images/couple-maharashtrian.jpg',
    qrFilename: 'qr-demo-romantic-cinematic.png',
    palette: ['#FDF4F5', '#C87A82', '#FCE7DC'],
  },
  {
    id: 'heritage',
    demoPath: '/demo/heritage',
    englishName: 'Maharashtrian Heritage',
    marathiName: 'मराठमोळा पेशवाई वारसा',
    description:
      'Royal red, maroon, saffron, Paithani borders, animated Ganesh motif, and Shaniwar Wada Peshwa heritage.',
    sampleCouple: 'चि. सौ. कां. प्रिया & चि. आदित्य',
    previewImage: '/images/peshwa-wada.jpg',
    qrFilename: 'qr-demo-maharashtrian-heritage.png',
    palette: ['#6B0F1A', '#E68A1E', '#FAF3E4'],
  },
  {
    id: 'destination',
    demoPath: '/demo/destination',
    englishName: 'Luxury Destination',
    marathiName: 'लक्झरी डेस्टिनेशन विवाह',
    description:
      'Champagne, ivory, and dusty rose resort wedding experience featuring lakeside sunset venue and photo gallery.',
    sampleCouple: 'चि. सौ. कां. अनन्या & चि. रोहन',
    previewImage: '/images/lake-palace-sunset.jpg',
    qrFilename: 'qr-demo-luxury-destination.png',
    palette: ['#F3ECE1', '#C98C90', '#FCF9F4'],
  },
];
