export type Lang = "ar" | "en";

export interface SocialLink {
  id: string;
  nameAr: string;
  nameEn: string;
  handle: string;
  url: string;
  brandBg: string;
  cartoonBg: string;
  type: "instagram" | "facebook" | "imdb" | "youtube" | "wikipedia";
}

export interface VideoAppearance {
  id: string;
  youtubeId: string;
  titleAr: string;
  titleEn: string;
  channelAr: string;
  channelEn: string;
  duration: string;
}

export interface CareerMilestone {
  id: string;
  year: string;
  titleAr: string;
  titleEn: string;
  detailAr: string;
  detailEn: string;
  highlightsAr: string;
  highlightsEn: string;
}

export interface VoiceSample {
  id: string;
  audioSrc: string;
  durationSec: number;
  channelAr: string;
  channelEn: string;
  tagAr: string;
  tagEn: string;
  quoteAr: string;
  quoteEn: string;
  logo: string;
  fullBleed?: boolean;
  accent: string;
  glowRgb: string;
}

export interface DubbingCharacterItem {
  id: string;
  characterAr: string;
  characterEn: string;
  cartoonAr: string;
  cartoonEn: string;
  year: number;
  studio: string;
  image: string;
  moviePoster: string;
  summaryAr: string;
  summaryEn: string;
  accent: string;
  glowRgb: string;
}

export const HESHAM_HERO_PHOTO = "/src/assets/photos/hesham_1.jpg";
export const HESHAM_STICKER_PHOTO = "/photos/hesham_sticker.png";
export const HESHAM_CARTOON_IMAGE = "/src/assets/images/hesham_dubbing_cartoon_1796726268889.jpg";
export const QUENEU_LOGO = "/logos/queneu.png";

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "instagram",
    nameAr: "إنستجرام",
    nameEn: "Instagram",
    handle: "@heshamalshazly",
    url: "https://www.instagram.com/heshamalshazly",
    brandBg: "linear-gradient(135deg, #F58529 0%, #DD2A7B 55%, #8134AF 100%)",
    cartoonBg: "#FF4D8D",
    type: "instagram",
  },
  {
    id: "facebook",
    nameAr: "فيسبوك",
    nameEn: "Facebook",
    handle: "/hshazly",
    url: "https://www.facebook.com/hshazly",
    brandBg: "#1877F2",
    cartoonBg: "#38BDF8",
    type: "facebook",
  },
  {
    id: "imdb",
    nameAr: "IMDb",
    nameEn: "IMDb",
    handle: "nm12674812",
    url: "https://www.imdb.com/name/nm12674812/",
    brandBg: "#F5C518",
    cartoonBg: "#FFD166",
    type: "imdb",
  },
  {
    id: "wikipedia",
    nameAr: "ويكيبيديا",
    nameEn: "Wikipedia",
    handle: "Wikipedia",
    url: "https://ar.wikipedia.org/wiki/%D9%87%D8%B4%D8%A7%D9%85_%D8%A7%D9%84%D8%B4%D8%A7%D8%B0%D9%84%D9%8A",
    brandBg: "#2B2D3A",
    cartoonBg: "#06D6A0",
    type: "wikipedia",
  },
];

export const VIDEO_APPEARANCES: VideoAppearance[] = [
  {
    id: "v1",
    youtubeId: "05HCDETgePU",
    titleAr: "أصعب شخصية في الدوبلاج «الصيني»",
    titleEn: "The Hardest Character in Dubbing",
    channelAr: "نجوم إف إم — عيش صباحك",
    channelEn: "Nogoum FM",
    duration: "06:14",
  },
  {
    id: "v2",
    youtubeId: "HHw_aSxpR7Y",
    titleAr: "سر لقب أهم وأغلى فويس أوفر",
    titleEn: "Behind the Iconic Voiceover Craft",
    channelAr: "القاهرة والناس",
    channelEn: "Al Kahera Wal Nas",
    duration: "04:52",
  },
  {
    id: "v3",
    youtubeId: "2iv2abDDmnY",
    titleAr: "أغرب الشخصيات التي سجلها بصوته",
    titleEn: "The Wildest Characters He Voiced",
    channelAr: "القاهرة والناس",
    channelEn: "Al Kahera Wal Nas",
    duration: "05:38",
  },
  {
    id: "v4",
    youtubeId: "3CNzrHLzjgI",
    titleAr: "أهمية الصوت ومخارج الألفاظ للممثل",
    titleEn: "Voice Mastery & Diction for Actors",
    channelAr: "نجوم إف إم",
    channelEn: "Nogoum FM",
    duration: "04:19",
  },
  {
    id: "v5",
    youtubeId: "gJvPasrvY7Q",
    titleAr: "انبهار عمرو الليثي بأدائه الصوتي الحي",
    titleEn: "Live Voice Performance on Bewoduh",
    channelAr: "برنامج بوضوح",
    channelEn: "Bewoduh TV",
    duration: "08:05",
  },
];

/** 3 authentic solo Voice Over MP3 samples featuring Hesham El-Shazly */
export const VOICE_SAMPLES: VoiceSample[] = [
  {
    id: "mbc-masr-promo",
    audioSrc: "/assets/aistudio/mbc__1__music_vocals__33aec25b.mp3",
    durationSec: 9,
    channelAr: "MBC مصر",
    channelEn: "MBC Masr",
    tagAr: "برومو القناة",
    tagEn: "Channel Promo",
    quoteAr: "«الساعة ٨.. ساعة الزعيم عادل إمام.. قريباً على MBC مصر»",
    quoteEn: "“At 8 PM.. Adel Imam Hour — Coming Soon on MBC Masr”",
    logo: "/logos/mbc_masr.svg",
    accent: "#E11D48",
    glowRgb: "225, 29, 72",
  },
  {
    id: "top20-funniest",
    audioSrc: "/assets/aistudio/top20_3a252b8d.mp3",
    durationSec: 29,
    channelAr: "Top 20 Funniest",
    channelEn: "Top 20 Funniest",
    tagAr: "تعليق كوميدي",
    tagEn: "Comedy Narration",
    quoteAr: "«ورجعنالكم في Top 20 Funniest — فشل ذريع!»",
    quoteEn: "“We're back on Top 20 Funniest — Total Wipeout!”",
    logo: "/logos/top20_real_logo.png",
    accent: "#FFB703",
    glowRgb: "255, 183, 3",
  },
  {
    id: "knock-out",
    audioSrc: "/assets/aistudio/knock2_1d3c19c5.mp3",
    durationSec: 19,
    channelAr: "Knock Out",
    channelEn: "Knock Out",
    tagAr: "MBC Action",
    tagEn: "MBC Action",
    quoteAr: "«احنا رجعنا لعالم الضربات القاضية.. ومفيش حلاوة من غير نار!»",
    quoteEn: "“Back to the world of Knock Outs — No glory without fire!”",
    logo: "/logos/knockout_real_logo.jpg",
    fullBleed: true,
    accent: "#FF6B35",
    glowRgb: "255, 107, 53",
  },
];

/** 24 visually verified real cartoon characters voiced by Hesham El-Shazly */
export const DUBBING_CHARACTERS: DubbingCharacterItem[] = [
  {
    id: "duke-caboom",
    characterAr: "ديوك كابووم",
    characterEn: "Duke Caboom",
    cartoonAr: "Toy Story 4 & 5",
    cartoonEn: "Toy Story 4 & 5",
    year: 2026,
    studio: "Pixar",
    image: "/characters/duke_caboom.jpg",
    moviePoster:
      "https://media0110.elcinema.com/uploads/_315x420_c55f84bdf3de370979a0860666eb565a9737a46569ab84a223a5d4b6b464ffec.jpg",
    summaryAr: "المغامر الكندي الاستعراضي الجريء في سلسلتي «حكاية لعبة 4» و«حكاية لعبة 5» من إنتاج بيكسار.",
    summaryEn: "The flamboyant Canadian stuntman toy featured across Pixar's Toy Story 4 and Toy Story 5.",
    accent: "#FFD166",
    glowRgb: "255, 209, 102",
  },
  {
    id: "chief-bogo",
    characterAr: "الرئيس بوجو",
    characterEn: "Chief Bogo",
    cartoonAr: "Zootopia 1 & 2",
    cartoonEn: "Zootopia 1 & 2",
    year: 2025,
    studio: "Disney",
    image: "/characters/chief_bogo.jpg",
    moviePoster:
      "https://media0110.elcinema.com/uploads/_315x420_c67a8ff72899dc5306e83df606cac659224c79a122fe25e5aa5a73c3dd3584f6.jpg",
    summaryAr: "قائد شرطة مدينة زوتوبيا الصارم ذو الصوت الجهوري المميز في جزئي الفيلم من ديزني.",
    summaryEn: "The stern, booming-voiced Cape buffalo chief of the Zootopia Police Department.",
    accent: "#38BDF8",
    glowRgb: "56, 189, 248",
  },
  {
    id: "general-kai",
    characterAr: "الجنرال كاي",
    characterEn: "General Kai",
    cartoonAr: "Kung Fu Panda 3",
    cartoonEn: "Kung Fu Panda 3",
    year: 2016,
    studio: "DreamWorks",
    image: "/characters/kai.jpg",
    moviePoster:
      "https://media0110.elcinema.com/uploads/_315x420_fd4281e4bc89e61ede5e05bf754cc2bca95efb0f48a243fc91f649670fc710b8.jpg",
    summaryAr: "المحارب الخارق جامع الأرواح والخصم الرئيسي في فيلم «كونغ فو باندا 3» من دريم ووركس.",
    summaryEn: "The formidable spirit warrior and main antagonist in DreamWorks' Kung Fu Panda 3.",
    accent: "#06D6A0",
    glowRgb: "6, 214, 160",
  },
  {
    id: "cobra-bubbles",
    characterAr: "كوبرا بابل",
    characterEn: "Cobra Bubbles",
    cartoonAr: "Lilo & Stitch",
    cartoonEn: "Lilo & Stitch",
    year: 2025,
    studio: "Disney",
    image: "/characters/cobra_bubbles.jpg",
    moviePoster:
      "https://media0110.elcinema.com/uploads/_315x420_46a55971df4d7b7dbe260904a4ade026cd6bc63cd4156d3c5f74aa44a232fb37.jpg",
    summaryAr: "العميل السابق الجاد صاحب الحضور المهيب والصوت العميق في «ليلو وستيتش».",
    summaryEn: "The imposing former CIA agent turned social worker in Disney's Lilo & Stitch.",
    accent: "#FF6B35",
    glowRgb: "255, 107, 53",
  },
  {
    id: "alpha-trion",
    characterAr: "ألفا تريون",
    characterEn: "Alpha Trion",
    cartoonAr: "Transformers One",
    cartoonEn: "Transformers One",
    year: 2024,
    studio: "Paramount",
    image: "/characters/alpha_trion.jpg",
    moviePoster:
      "https://media0110.elcinema.com/uploads/_315x420_7a22cd376157b4a4664431f244020c26f70894d2f3f5d0173bdb5777a74e55c2.jpg",
    summaryAr: "أحد القادة الحكماء الأسطوريين في كوكب سايبرترون بفيلم «ترانسفورمرز ون».",
    summaryEn: "The wise ancient Prime who awakens the heroes' true powers in Transformers One.",
    accent: "#F43F5E",
    glowRgb: "244, 63, 94",
  },
  {
    id: "hawkmoth",
    characterAr: "هوك موث / غابريل أغريست",
    characterEn: "Hawk Moth / Gabriel Agreste",
    cartoonAr: "Miraculous: Ladybug & Cat Noir",
    cartoonEn: "Miraculous: Ladybug & Cat Noir",
    year: 2023,
    studio: "Zag",
    image: "/characters/hawkmoth.jpg",
    moviePoster:
      "https://media0110.elcinema.com/uploads/_315x420_178bf3c92dec464b14f417135dfe700e8eb9a828c785d778959c21e18aae9deb.jpg",
    summaryAr: "العقل المدبّر الغامض والشرير الأشهر في عالم «ميراكولوس: الدعسوقة والقط الأسود».",
    summaryEn: "The shadowy mastermind villain across the Miraculous series and feature film.",
    accent: "#C084FC",
    glowRgb: "192, 132, 252",
  },
  {
    id: "vic-garfield",
    characterAr: "فيك",
    characterEn: "Vic",
    cartoonAr: "The Garfield Movie",
    cartoonEn: "The Garfield Movie",
    year: 2024,
    studio: "Sony",
    image: "/characters/vic_garfield.jpg",
    moviePoster:
      "https://media0110.elcinema.com/uploads/_315x420_28fa6d6996d04fc3fbe9fd2b24d5db868caf335194e4d6672517711882a51137.jpg",
    summaryAr: "والد غارفيلد المشاكس وخفيف الظل الذي يقوده في مغامرة غير متوقعة.",
    summaryEn: "Garfield's rugged, quick-witted street-cat father in The Garfield Movie.",
    accent: "#FB923C",
    glowRgb: "251, 146, 60",
  },
  {
    id: "krypto",
    characterAr: "كريبتو الكلب الخارق",
    characterEn: "Krypto the Superdog",
    cartoonAr: "DC League of Super-Pets",
    cartoonEn: "DC League of Super-Pets",
    year: 2022,
    studio: "Warner Bros.",
    image: "/characters/krypto.jpg",
    moviePoster:
      "https://media0110.elcinema.com/uploads/_315x420_c1637e19c8e99d6fd44bd426707c4f413f47e6fb6269e8e9bb4b6984d3d4a3a7.jpg",
    summaryAr: "رفيق سوبرمان الوفي الذي يتصدّر بطولة فيلم «تحالف الحيوانات الخارقة».",
    summaryEn: "Superman's fiercely loyal super-powered best friend in DC League of Super-Pets.",
    accent: "#FACC15",
    glowRgb: "250, 204, 21",
  },
  {
    id: "massimo",
    characterAr: "ماسيمو ماركوفالدو",
    characterEn: "Massimo Marcovaldo",
    cartoonAr: "Luca",
    cartoonEn: "Luca",
    year: 2021,
    studio: "Pixar",
    image: "/characters/massimo.jpg",
    moviePoster:
      "https://media0110.elcinema.com/uploads/_315x420_32891513fc7a8f6f2cc3a44a62796a1c8eb48b2efbe501c31f92de8913a0e7ef.jpg",
    summaryAr: "الصياد الإيطالي القوي ذو القلب الكبير ووالد جوليا في فيلم بيكسار «لوكا».",
    summaryEn: "The tough yet big-hearted Italian fisherman father in Pixar's Luca.",
    accent: "#2DD4BF",
    glowRgb: "45, 212, 191",
  },
  {
    id: "prowler",
    characterAr: "آرون دافيس (براولر)",
    characterEn: "Aaron Davis / Prowler",
    cartoonAr: "Spider-Man: Into the Spider-Verse",
    cartoonEn: "Spider-Man: Into the Spider-Verse",
    year: 2018,
    studio: "Sony",
    image: "/characters/prowler.jpg",
    moviePoster:
      "https://media0110.elcinema.com/uploads/_315x420_2aa72b73b06cb69d03e74f6bb3f17d8a811675b6a3b973b2789304d1f3a8d8e6.jpg",
    summaryAr: "عم مايلز موراليس ذو الشخصية المزدوجة المؤثرة في فيلم «عالم العنكبوت».",
    summaryEn: "Miles Morales' charismatic uncle harboring a dramatic secret identity as the Prowler.",
    accent: "#A855F7",
    glowRgb: "168, 85, 247",
  },
  {
    id: "king-runeard",
    characterAr: "الملك رونارد",
    characterEn: "King Runeard",
    cartoonAr: "Frozen II",
    cartoonEn: "Frozen II",
    year: 2019,
    studio: "Disney",
    image: "/characters/king_runeard.jpg",
    moviePoster:
      "https://media0110.elcinema.com/uploads/_315x420_48096410b9e95a0c4e985d172e66b968e23f4444a2a0b580d5bf37b6376e7f7c.jpg",
    summaryAr: "مؤسس مملكة آرينديل والملك الغامض في الجزء الثاني من «فروزن».",
    summaryEn: "The former King of Arendelle whose hidden past shapes the mystery of Frozen II.",
    accent: "#60A5FA",
    glowRgb: "96, 165, 250",
  },
  {
    id: "shan-yu",
    characterAr: "شان يو",
    characterEn: "Shan Yu",
    cartoonAr: "Mulan",
    cartoonEn: "Mulan",
    year: 1998,
    studio: "Disney",
    image: "/characters/shan_yu.jpg",
    moviePoster:
      "https://media0110.elcinema.com/uploads/_315x420_8976a9f657e508286f5656df930bb9c3e2e3622164761c5a8a78212f8ffcf060.jpg",
    summaryAr: "القائد المهيب وخصم مولان الأشهر في كلاسيكية ديزني الخالدة عام 1998.",
    summaryEn: "The ruthless Hun leader and iconic villain from Disney's 1998 classic Mulan.",
    accent: "#EF4444",
    glowRgb: "239, 68, 68",
  },
  {
    id: "francis",
    characterAr: "فرانسيس",
    characterEn: "Francis",
    cartoonAr: "A Bug's Life",
    cartoonEn: "A Bug's Life",
    year: 1998,
    studio: "Pixar",
    image: "/characters/francis_bug.jpg",
    moviePoster:
      "https://media0110.elcinema.com/uploads/_315x420_a890089821f6cc041be98fb18d6ef7fb7212ff49f2a1521a1a946552100d484d.jpg",
    summaryAr: "الدعسوقة سريعة الانفعال وصاحبة المواقف الكوميدية في «حياة حشرة» من بيكسار.",
    summaryEn: "The fiery, big-hearted circus ladybug in Pixar's beloved A Bug's Life.",
    accent: "#FB7185",
    glowRgb: "251, 113, 133",
  },
  {
    id: "the-fox",
    characterAr: "الثعلب",
    characterEn: "The Fox",
    cartoonAr: "The Boy, the Mole, the Fox and the Horse",
    cartoonEn: "The Boy, the Mole, the Fox and the Horse",
    year: 2022,
    studio: "Apple TV+",
    image: "/characters/the_fox.jpg",
    moviePoster:
      "https://media0110.elcinema.com/uploads/_315x420_9d2d75403a56bde1e3d287358abd61e20f3f0b906cb297d02f90b29df188cb73.jpg",
    summaryAr: "شخصية الثعلب الهادئ الحكيم في الفيلم القصير الحائز على جائزة الأوسكار.",
    summaryEn: "The quiet, deeply moving Fox in the Academy Award-winning animated short.",
    accent: "#F59E0B",
    glowRgb: "245, 158, 11",
  },
  {
    id: "pumbaa",
    characterAr: "بومبا / بوب / مانتيس",
    characterEn: "Pumbaa / Bob / Mantis",
    cartoonAr: "Chip 'n' Dale: Rescue Rangers",
    cartoonEn: "Chip 'n' Dale: Rescue Rangers",
    year: 2022,
    studio: "Disney",
    image: "/characters/pumbaa.jpg",
    moviePoster:
      "https://media0110.elcinema.com/uploads/_315x420_119fa2456640694bd10ac26527d978f2d5979bade00f216744a12f0f16441867.jpg",
    summaryAr: "أداء صوتي لعدة شخصيات كوميدية محبوبة في فيلم ديزني «شيب آند ديل».",
    summaryEn: "Multiple beloved cameo voice performances in Disney's Chip 'n' Dale: Rescue Rangers.",
    accent: "#F97316",
    glowRgb: "249, 115, 22",
  },
  {
    id: "sykes",
    characterAr: "سايكس",
    characterEn: "Sykes",
    cartoonAr: "Oliver & Company",
    cartoonEn: "Oliver & Company",
    year: 1988,
    studio: "Disney",
    image: "/characters/sykes.jpg",
    moviePoster:
      "https://media0110.elcinema.com/uploads/_315x420_23143866c51c5f3f7b9e6c453402ff0b857e9e4c36a3c030a32102935eb58c17.jpg",
    summaryAr: "رجل العصابات الماكر في فيلم ديزني الكلاسيكي «أوليفر وشركاه».",
    summaryEn: "The menacing loan shark antagonist in Disney's classic Oliver & Company.",
    accent: "#E879F9",
    glowRgb: "232, 121, 249",
  },
  {
    id: "lord-grigon",
    characterAr: "اللورد غرايجون",
    characterEn: "Lord Grigon",
    cartoonAr: "Elio",
    cartoonEn: "Elio",
    year: 2025,
    studio: "Pixar",
    image: "/characters/lord_grigon.jpg",
    moviePoster:
      "https://media0110.elcinema.com/uploads/_315x420_b97eefe473a18486e2d6eb6d5c49dddfe1ac60ee49acb37309bc55ed51458a11.jpg",
    summaryAr: "القائد الفضائي المهيب ذو الصوت الرنان في فيلم بيكسار «إيليو».",
    summaryEn: "The towering alien warlord with a commanding presence in Pixar's Elio.",
    accent: "#F43F5E",
    glowRgb: "244, 63, 94",
  },
  {
    id: "buzz-woody",
    characterAr: "باز الصقر",
    characterEn: "Buzz Buzzard",
    cartoonAr: "Woody Woodpecker Goes to Camp",
    cartoonEn: "Woody Woodpecker Goes to Camp",
    year: 2024,
    studio: "Universal",
    image: "/characters/buzz_woody.jpg",
    moviePoster:
      "https://media0110.elcinema.com/uploads/_315x420_0f3e7b80e326e9ab77bfc5c57b3f24e2113526f89ca2c3b07ea96dde2370d440.jpg",
    summaryAr: "الخصم المشاكس الماكر في مغامرة «وودي نقار الخشب يذهب إلى المخيم».",
    summaryEn: "The scheming, wisecracking rival in Woody Woodpecker Goes to Camp.",
    accent: "#FB923C",
    glowRgb: "251, 146, 60",
  },
  {
    id: "krang-one",
    characterAr: "كرانغ ون",
    characterEn: "Krang One",
    cartoonAr: "Rise of the TMNT: The Movie",
    cartoonEn: "Rise of the TMNT: The Movie",
    year: 2022,
    studio: "Nickelodeon",
    image: "/characters/krang_tmnt.jpg",
    moviePoster:
      "https://media0110.elcinema.com/uploads/_315x420_24104fc6b8e4046ab486127db107311cc427e712274c7056d729b10eab0b51b0.jpg",
    summaryAr: "القائد الفضائي الشرس والخصم الأكبر لسلاحف النينجا في فيلم نيكلوديون.",
    summaryEn: "The ruthless alien leader and ultimate threat in Rise of the TMNT: The Movie.",
    accent: "#EC4899",
    glowRgb: "236, 72, 153",
  },
  {
    id: "lebron-james",
    characterAr: "ليبرون جيمس",
    characterEn: "LeBron James",
    cartoonAr: "Space Jam: A New Legacy",
    cartoonEn: "Space Jam: A New Legacy",
    year: 2021,
    studio: "Warner Bros.",
    image: "/characters/lebron_sj.jpg",
    moviePoster:
      "https://media0110.elcinema.com/uploads/_315x420_fe83c77d1d195a5276688a990f702722ae6672590228f7f6d37b8eef8391b4ca.jpg",
    summaryAr: "نجم كرة السلة الأسطوري في مغامرة لوني تونز «سبيس جام: إرث جديد».",
    summaryEn: "The iconic basketball superstar teaming up with the Tune Squad in Space Jam.",
    accent: "#38BDF8",
    glowRgb: "56, 189, 248",
  },
  {
    id: "sheriff-cars",
    characterAr: "المأمور",
    characterEn: "Sheriff",
    cartoonAr: "Cars 2 & 3",
    cartoonEn: "Cars 2 & 3",
    year: 2017,
    studio: "Pixar",
    image: "/characters/sheriff_cars.jpg",
    moviePoster:
      "https://media0110.elcinema.com/uploads/_315x420_a1842e9e1c9ea70c64ee74872883286eeb3766425a15446b8454bfd8a739e195.jpg",
    summaryAr: "حارس بلدة رادييتر سبرينغز الوفي وصاحب الصوت الرصين في سلسلة «سيارات».",
    summaryEn: "Radiator Springs' loyal, straight-talking town Sheriff in Pixar's Cars.",
    accent: "#FACC15",
    glowRgb: "250, 204, 21",
  },
  {
    id: "neil-weasel",
    characterAr: "نيل ديبوك ويزل",
    characterEn: "Neil deBuck Weasel",
    cartoonAr: "Ice Age: Collision Course",
    cartoonEn: "Ice Age: Collision Course",
    year: 2016,
    studio: "Blue Sky",
    image: "/characters/neil_weasel.jpg",
    moviePoster:
      "https://media0110.elcinema.com/uploads/_315x420_130ffaf8a3a452a371df5ce21cdeb742a513d87101d709a89a34e6d8baecf95f.jpg",
    summaryAr: "العالِم الفلكي الطريف في عقل «باك» بفيلم «العصر الجليدي: مسار التصادم».",
    summaryEn: "The charismatic cosmic scientist guiding Buck in Ice Age: Collision Course.",
    accent: "#818CF8",
    glowRgb: "129, 140, 248",
  },
  {
    id: "whiplash",
    characterAr: "ويبلاش",
    characterEn: "Whiplash",
    cartoonAr: "Turbo",
    cartoonEn: "Turbo",
    year: 2013,
    studio: "DreamWorks",
    image: "/characters/whiplash_snail.jpg",
    moviePoster:
      "https://media0110.elcinema.com/uploads/_315x420_6e975bdeccbc7c029f5e18a41cbc9e53fe7fbbf17866fe449ae361043d8e8e78.jpg",
    summaryAr: "قائد فريق حلزونات السباق القوي والحكيم في فيلم «توربو» من دريم ووركس.",
    summaryEn: "The fearless, tough-talking leader of the racing snail crew in DreamWorks' Turbo.",
    accent: "#34D399",
    glowRgb: "52, 211, 153",
  },
  {
    id: "chichiyaku",
    characterAr: "تشيتشياكو",
    characterEn: "Chichiyaku",
    cartoonAr: "Spirited Away",
    cartoonEn: "Spirited Away",
    year: 2001,
    studio: "Studio Ghibli",
    image: "/characters/chichiyaku.jpg",
    moviePoster:
      "https://media0110.elcinema.com/uploads/_315x420_aed0a6725f34e31ee3ed818009c1a1d1dea5630141af959d97ce7946d32b6527.jpg",
    summaryAr: "المشرف الصارم في حمام الأرواح بالتحفة اليابانية الخالدة «المخطوفة».",
    summaryEn: "The strict bathhouse foreman in Studio Ghibli's Academy Award-winning Spirited Away.",
    accent: "#F59E0B",
    glowRgb: "245, 158, 11",
  },
];

export const CAREER_MILESTONES: CareerMilestone[] = [
  {
    id: "m1969",
    year: "1969",
    titleAr: "النشأة والبدايات",
    titleEn: "Early Life & Roots",
    detailAr: "وُلد هشام الشاذلي في 19 أكتوبر 1969 بالقاهرة، وتخرّج في كلية الزراعة بجامعة القاهرة حيث تشكّل شغفه المبكر بالمسرح والتمثيل.",
    detailEn: "Born October 19, 1969 in Cairo; graduated from Cairo University's Faculty of Agriculture where his passion for theatre took root.",
    highlightsAr: "القاهرة · مسرح الجامعة",
    highlightsEn: "Cairo · University Theatre",
  },
  {
    id: "m1994",
    year: "1994",
    titleAr: "خشبة المسرح مع محمد صبحي",
    titleEn: "Stage Debut with Mohamed Sobhi",
    detailAr: "انطلق احترافياً على خشبة المسرح عام 1994 مع الفنان والمخرج محمد صبحي، وعمل كممثل ومخرج مسرحي صقل أدواته الصوتية والأدائية.",
    detailEn: "Made his professional stage debut in 1994 alongside Mohamed Sobhi as both actor and theatre director.",
    highlightsAr: "تمثيل وإخراج مسرحي",
    highlightsEn: "Stage Acting & Directing",
  },
  {
    id: "m1998",
    year: "1998",
    titleAr: "بصمة ديزني وبيكسار",
    titleEn: "Disney & Pixar Voice Era",
    detailAr: "أصبح أحد أبرز أصوات الدوبلاج العربي في أفلام ديزني وبيكسار ودريم ووركس ونيكلوديون، من «مولان» و«حياة حشرة» إلى «زوتوبيا» و«حكاية لعبة 4 و5» و«إيليو».",
    detailEn: "Became one of the Arab world's signature voices across Disney, Pixar, DreamWorks, and Nickelodeon — from Mulan to Zootopia, Toy Story 4 & 5, and Elio.",
    highlightsAr: "37 عمل دوبلاج عالمي",
    highlightsEn: "37 Global Animation Credits",
  },
  {
    id: "m2009",
    year: "2009",
    titleAr: "التأليف وصوت MBC مصر",
    titleEn: "Screenwriting & Voice of MBC Masr",
    detailAr: "خاض تجربة التأليف في سيت كوم «6 ميدان التحرير»، كما ارتبط صوته الرخيم المميز ببروموهات وفواصل قناة MBC مصر وبرامج الكوميديا الشهيرة مثل Top 20 وKnock Out.",
    detailEn: "Wrote sitcom 6 Midan Al Tahrir and became the unmistakable voice of MBC Masr promos and hit comedy shows like Top 20 Funniest and Knock Out.",
    highlightsAr: "MBC مصر · Top 20 · Knock Out",
    highlightsEn: "MBC Masr · Top 20 · Knock Out",
  },
  {
    id: "m2017",
    year: "2017–2026",
    titleAr: "السينما والدراما",
    titleEn: "Cinema & TV Drama Run",
    detailAr: "عاد بقوة إلى الشاشة منذ «30 يوم» و«تراب الماس»، وتوالت أدواره المؤثرة في «الغرفة 207» و«ريفو» و«سوتس» و«مفترق طرق» و«درويش» و«المصيدة».",
    detailEn: "Returned powerfully to screen with 30 Youm and Diamond Dust, followed by standout roles in Room 207, Rivo, Suits, Darwish, and El Masyada.",
    highlightsAr: "39 عملاً سينمائياً ودرامياً",
    highlightsEn: "39 Film & TV Credits",
  },
];

export const UI_COPY = {
  ar: {
    brand: "هشام الشاذلي",
    nav: {
      about: "عن هشام",
      works: "الأعمال",
      dubbing: "الدوبلاج",
      voiceover: "التعليق الصوتي",
      media: "اللقاءات",
    },
    langToggle: "EN",
    hero: {
      kicker: "ممثل · مؤدي أصوات · مخرج مسرحي",
      headlineLine1: "صوتٌ يُرى",
      headlineLine2: "وحضورٌ لا يُنسى",
      lead: "بين خشبة المسرح، شاشة السينما، وعالم الدوبلاج وصوت MBC مصر.",
    },
    about: {
      title: "عن هشام الشاذلي",
      subtitle: "مسيرة بين المسرح، الصوت، والكاميرا",
    },
    stats: {
      acting: "عمل درامي وسينمائي",
      dubbing: "عمل دوبلاج",
      decades: "عاماً من الفن",
    },
    dubbing: {
      titleBefore: "دوبل",
      titleAfter: "ج",
      viewAllDubbing: "كل أعمال الدوبلاج",
      characterLabel: "الشخصية",
      cartoonLabel: "العمل الكرتوني",
      studioLabel: "الاستوديو",
      yearLabel: "السنة",
    },
    voiceover: {
      title: "التعليق الصوتي",
      subtitle: "صوتٌ واحد.. وألف نبرة بين هيبة البرومو، خفّة الكوميديا، وحماس الأكشن",
      onAir: "ON AIR",
      play: "تشغيل الصوت",
      stop: "إيقاف",
      soloBadge: "بصوته فقط",
    },
    works: {
      title: "السينما والدراما",
      viewAllWorks: "كل الأعمال",
      archiveTitle: "جميع الأعمال",
      backHome: "الرئيسية",
      searchPlaceholder: "ابحث باسم العمل أو الشخصية...",
      tabs: {
        all: "الكل",
        actor: "تمثيل",
        movie: "سينما",
        series: "مسلسلات",
        dubbing: "دوبلاج",
        voiceover: "فويس أوفر",
        other: "تأليف وبرامج",
      },
      empty: "لا توجد نتائج.",
      roleLabel: "الدور",
      yearLabel: "السنة",
      typeLabel: "التصنيف",
      close: "إغلاق",
    },
    media: {
      title: "اللقاءات",
      watchOnYoutube: "يوتيوب",
    },
    footer: {
      sectionsTitle: "أقسام الموقع",
      home: "الرئيسية",
      subtitle: "ممثل، مؤدي أصوات ومخرج مسرحي.",
      backTop: "ارجع لفوق",
      poweredBy: "Powered by",
      queneu: "Queneu",
    },
  },
  en: {
    brand: "Hesham El-Shazly",
    nav: {
      about: "About",
      works: "Works",
      dubbing: "Dubbing",
      voiceover: "Voice Over",
      media: "Interviews",
    },
    langToggle: "عربي",
    hero: {
      kicker: "Actor · Voice Artist · Theatre Director",
      headlineLine1: "A Voice You See,",
      headlineLine2: "A Presence That Stays",
      lead: "Across stage, cinema, animation, and the iconic voice of MBC Masr.",
    },
    about: {
      title: "About Hesham El-Shazly",
      subtitle: "A Journey Across Stage, Voice & Screen",
    },
    stats: {
      acting: "Film & TV Credits",
      dubbing: "Dubbing Credits",
      decades: "Years of Craft",
    },
    dubbing: {
      titleBefore: "DUBB",
      titleAfter: "NG",
      viewAllDubbing: "All Dubbing Works",
      characterLabel: "Character",
      cartoonLabel: "Cartoon / Film",
      studioLabel: "Studio",
      yearLabel: "Year",
    },
    voiceover: {
      title: "Voice Over",
      subtitle: "One Voice, Endless Range — From Iconic TV Promos to Comedy & Action",
      onAir: "ON AIR",
      play: "Play Voice",
      stop: "Stop",
      soloBadge: "Solo Voice",
    },
    works: {
      title: "Cinema & Drama",
      viewAllWorks: "All Works",
      archiveTitle: "Complete Works",
      backHome: "Home",
      searchPlaceholder: "Search title or character...",
      tabs: {
        all: "All",
        actor: "Acting",
        movie: "Cinema",
        series: "Series",
        dubbing: "Dubbing",
        voiceover: "Voice Over",
        other: "Writing & TV",
      },
      empty: "No matching works.",
      roleLabel: "Role",
      yearLabel: "Year",
      typeLabel: "Format",
      close: "Close",
    },
    media: {
      title: "Interviews",
      watchOnYoutube: "YouTube",
    },
    footer: {
      sectionsTitle: "Site Sections",
      home: "Home",
      subtitle: "Actor, Voice Artist & Theatre Director.",
      backTop: "Back to top",
      poweredBy: "Powered by",
      queneu: "Queneu",
    },
  },
} as const;
