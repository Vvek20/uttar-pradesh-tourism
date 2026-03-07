export type LanguageText = {
  en: string;
  hi: string;
};

export type CategoryKey =
  | "beaches"
  | "hill-stations"
  | "forts"
  | "wildlife"
  | "religious"
  | "culture";

export type Place = {
  name: LanguageText;
  location: LanguageText;
  shortDescription: LanguageText;
  image: string;
};

export type Category = {
  id: CategoryKey;
  label: LanguageText;
  icon: string;
  count: number;
  updatedOn: LanguageText;
  heroTitle: LanguageText;
  heroSubtitle: LanguageText;
  places: Place[];
};

export const categoryOrder: CategoryKey[] = [
  "beaches",
  "hill-stations",
  "forts",
  "wildlife",
  "religious",
  "culture"
];

export const categories: Record<CategoryKey, Category> = {
  beaches: {
    id: "beaches",
    label: { en: "Beaches", hi: "समुद्र तट" },
    icon: "🏖️",
    count: 22,
    updatedOn: { en: "Updated 02 Mar", hi: "अपडेट 02 मार्च" },
    heroTitle: { en: "Water Escapes", hi: "जल पर्यटन" },
    heroSubtitle: {
      en: "Ghats, riversides, and serene waterfront moments",
      hi: "घाट, नदी किनारे और शांत जल दृश्य"
    },
    places: [
      {
        name: { en: "Varanasi Ghats", hi: "वाराणसी घाट" },
        location: { en: "Varanasi", hi: "वाराणसी" },
        shortDescription: {
          en: "Sunrise boat rides and timeless riverside rituals.",
          hi: "सूर्योदय नाव यात्रा और कालातीत नदी किनारे की परंपराएं।"
        },
        image:
          "https://images.unsplash.com/photo-1561361058-c24cecae35ca?auto=format&fit=crop&w=1200&q=80"
      }
    ]
  },
  "hill-stations": {
    id: "hill-stations",
    label: { en: "Hill Stations", hi: "हिल स्टेशन" },
    icon: "⛰️",
    count: 19,
    updatedOn: { en: "Updated 02 Mar", hi: "अपडेट 02 मार्च" },
    heroTitle: { en: "Cool Escapes", hi: "ठंडी वादियां" },
    heroSubtitle: {
      en: "Forest ridges, viewpoints, and quiet trails",
      hi: "वन पहाड़ियां, व्यू-पॉइंट और शांत पगडंडियां"
    },
    places: [
      {
        name: { en: "Vindham Fall Ridge", hi: "विंधम फॉल रिज" },
        location: { en: "Mirzapur", hi: "मिर्जापुर" },
        shortDescription: {
          en: "Green valleys, waterfalls, and scenic hill outlooks.",
          hi: "हरी घाटियां, झरने और सुंदर पहाड़ी नजारे।"
        },
        image:
          "https://images.unsplash.com/photo-1508261303786-588f63f8a4b2?auto=format&fit=crop&w=1200&q=80"
      }
    ]
  },
  forts: {
    id: "forts",
    label: { en: "Forts", hi: "किले" },
    icon: "🏰",
    count: 25,
    updatedOn: { en: "Updated 02 Mar", hi: "अपडेट 02 मार्च" },
    heroTitle: { en: "Royal Heritage", hi: "शाही विरासत" },
    heroSubtitle: {
      en: "Mighty walls and stories from dynasties past",
      hi: "मजबूत दीवारें और प्राचीन राजवंशों की कहानियां"
    },
    places: [
      {
        name: { en: "Agra Fort", hi: "आगरा किला" },
        location: { en: "Agra", hi: "आगरा" },
        shortDescription: {
          en: "Red sandstone grandeur and imperial architecture.",
          hi: "लाल बलुआ पत्थर की भव्यता और शाही स्थापत्य।"
        },
        image:
          "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80"
      }
    ]
  },
  wildlife: {
    id: "wildlife",
    label: { en: "Wildlife", hi: "वन्यजीव" },
    icon: "🐾",
    count: 24,
    updatedOn: { en: "Updated 02 Mar", hi: "अपडेट 02 मार्च" },
    heroTitle: { en: "Into The Wild", hi: "जंगल सफर" },
    heroSubtitle: {
      en: "National parks, rare birds, and jungle landscapes",
      hi: "राष्ट्रीय उद्यान, दुर्लभ पक्षी और जंगल के नजारे"
    },
    places: [
      {
        name: { en: "Dudhwa National Park", hi: "दुधवा राष्ट्रीय उद्यान" },
        location: { en: "Lakhimpur Kheri", hi: "लखीमपुर खीरी" },
        shortDescription: {
          en: "Tiger reserve with rich biodiversity and wetlands.",
          hi: "टाइगर रिजर्व, समृद्ध जैव विविधता और वेटलैंड्स।"
        },
        image:
          "https://images.unsplash.com/photo-1516939884455-1445c8652f83?auto=format&fit=crop&w=1200&q=80"
      }
    ]
  },
  religious: {
    id: "religious",
    label: { en: "Religious", hi: "धार्मिक" },
    icon: "🛕",
    count: 42,
    updatedOn: { en: "Updated 02 Mar", hi: "अपडेट 02 मार्च" },
    heroTitle: { en: "Spiritual Trail", hi: "आध्यात्मिक यात्रा" },
    heroSubtitle: {
      en: "Temples, sacred towns, and devotional energy",
      hi: "मंदिर, पवित्र नगर और भक्ति की ऊर्जा"
    },
    places: [
      {
        name: { en: "Kashi Vishwanath", hi: "काशी विश्वनाथ" },
        location: { en: "Varanasi", hi: "वाराणसी" },
        shortDescription: {
          en: "One of India’s most revered Shiva pilgrimage sites.",
          hi: "भारत के सबसे प्रतिष्ठित शिव तीर्थ स्थलों में से एक।"
        },
        image:
          "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80"
      }
    ]
  },
  culture: {
    id: "culture",
    label: { en: "Culture", hi: "संस्कृति" },
    icon: "🎭",
    count: 15,
    updatedOn: { en: "Updated 02 Mar", hi: "अपडेट 02 मार्च" },
    heroTitle: { en: "Art & Culture", hi: "कला और संस्कृति" },
    heroSubtitle: {
      en: "Crafts, festivals, cuisine, and heritage streets",
      hi: "हस्तशिल्प, त्योहार, व्यंजन और विरासत की गलियां"
    },
    places: [
      {
        name: { en: "Lucknow Heritage Walk", hi: "लखनऊ हेरिटेज वॉक" },
        location: { en: "Lucknow", hi: "लखनऊ" },
        shortDescription: {
          en: "Awadhi elegance, markets, and architecture.",
          hi: "अवधी शान, बाजार और बेहतरीन स्थापत्य।"
        },
        image:
          "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=1200&q=80"
      }
    ]
  }
};
