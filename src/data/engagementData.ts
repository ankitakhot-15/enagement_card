export const REEL_ASSETS = {
  archFrame: '/src/assets/images/reel_marble_arch_frame_1796652665411.jpg',
  slide1Hands: '/src/assets/images/reel_slide1_hands_rings_1796652666178.png',
  slide2Ganesha: '/src/assets/images/reel_slide2_ganesha_1796652667288.png',
  slide3CoupleSofa: '/src/assets/images/reel_slide3_couple_sofa_1796652665514.png',
  slide4CoupleStanding: '/src/assets/images/reel_slide4_couple_standing_1796653231269.png',
  slide5CoupleGreen: '/src/assets/images/reel_slide5_couple_green_1796652667974.png',
  slide6CoupleRings: '/src/assets/images/reel_slide6_couple_rings_1796653237184.png',
  slide7CoupleSwing: '/src/assets/images/reel_slide7_couple_swing_1796652667625.png',
  iconNamaskar: '/src/assets/images/reel_icon_namaskar_hands_1796654227829.png',
  iconRingsJasmine: '/src/assets/images/reel_icon_rings_jasmine_1796654229066.png',
  iconGoldRings: '/src/assets/images/reel_icon_gold_rings_1796654228745.png',
  iconDovesRings: '/src/assets/images/reel_icon_doves_rings_1796654236048.png',
  iconVelvetRingBox: '/src/assets/images/reel_icon_velvet_ringbox_1796654229742.png',
  iconRingsLaurel: '/src/assets/images/reel_icon_rings_laurel_1796654229896.png',
  couplePhoto1: '/assets/aistudio/1_f60c50c1.jpg',
  couplePhoto2: '/assets/aistudio/2_f5e1ae59.jpg',
  couplePhoto3: '/assets/aistudio/3_237273ab.jpg',
  couplePhoto4: '/assets/aistudio/4_24c1fb02.jpg',
  backgroundAudio: '/assets/aistudio/nilesh-moharir_julun-yeti-reshimgaathi_6bf31de4.mp3',
} as const;

export const ENGAGEMENT_DATA = {
  bride: {
    firstMarathi: 'पूजा',
    fullMarathi: 'पूजा जाधव',
    honorificMarathi: 'चि. सौ. कां. पूजा',
    familyMarathi: 'जाधव परिवार यांची सुकन्या · कोल्हापूर',
    fullEnglish: 'Pooja Jadhav',
  },
  groom: {
    firstMarathi: 'अक्षय',
    fullMarathi: 'अक्षय पाटील',
    honorificMarathi: 'चि. अक्षय',
    familyMarathi: 'पाटील परिवार यांचे सुपुत्र · कोल्हापूर',
    fullEnglish: 'Akshay Patil',
  },
  date: {
    marathiLine: 'रविवार दि. २७ डिसेंबर २०२६ रोजी',
    timeLine: 'दुपारी १:१५ वाजता',
    closingLine: 'या शुभ मुहूर्तावर करायचे योजिले आहे.',
    englishDisplay: 'Sunday, 27 December 2026 · 1:15 PM',
    isoDateTime: '2026-12-27T13:15:00+05:30',
  },
  venue: {
    headingMarathi: 'शुभ कार्यस्थळ',
    hallMarathi: 'यशवंत हॉल,',
    areaMarathi: 'गड मुडशिंगी, कोल्हापूर',
    stateMarathi: '(महाराष्ट्र)',
    fullEnglish: 'Yashwant Hall, Gad Mudshingi, Kolhapur',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Yashwant+Hall+Gad+Mudshingi+Kolhapur+Maharashtra',
  },
  hosts: {
    headingMarathi: 'निमंत्रक',
    familyMarathi: 'समस्त जाधव आणि पाटील परिवार',
    closingMarathi: 'शुभकार्यास आपली उपस्थिती प्रार्थनीय.',
  },
} as const;

export interface ReelSlideMeta {
  id: string;
  labelMarathi: string;
  labelEnglish: string;
  durationMs: number;
}

export const REEL_SLIDES: ReelSlideMeta[] = [
  { id: 'title', labelMarathi: 'साखरपुडा समारंभ', labelEnglish: 'Engagement', durationMs: 4000 },
  { id: 'ganesha', labelMarathi: 'श्री गणेशाय नमः', labelEnglish: 'Invocation', durationMs: 4200 },
  { id: 'invite', labelMarathi: 'सस्नेह निमंत्रण', labelEnglish: 'Invitation', durationMs: 4400 },
  { id: 'couple', labelMarathi: 'वधू - वर परिचय', labelEnglish: 'Bride & Groom', durationMs: 4800 },
  { id: 'moment-1', labelMarathi: 'सप्तपदीची चाहूल', labelEnglish: 'Moment I', durationMs: 3600 },
  { id: 'moment-2', labelMarathi: 'स्नेह बंधन', labelEnglish: 'Moment II', durationMs: 3600 },
  { id: 'moment-3', labelMarathi: 'नव्या प्रवासाकडे', labelEnglish: 'Moment III', durationMs: 3600 },
  { id: 'moment-4', labelMarathi: 'शुभ आशीर्वाद', labelEnglish: 'Moment IV', durationMs: 3600 },
  { id: 'muhurat', labelMarathi: 'शुभ मुहूर्त', labelEnglish: 'Date & Time', durationMs: 4600 },
  { id: 'venue', labelMarathi: 'शुभ कार्यस्थळ', labelEnglish: 'Venue', durationMs: 4800 },
  { id: 'hosts', labelMarathi: 'निमंत्रक', labelEnglish: 'Hosts', durationMs: 4600 },
];
