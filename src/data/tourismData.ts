export type CategoryKey =
  | "beaches"
  | "hill-stations"
  | "forts"
  | "wildlife"
  | "religious"
  | "culture";

export type Place = {
  name: string;
  location: string;
  shortDescription: string;
  image: string;
};

export type Category = {
  id: CategoryKey;
  label: string;
  icon: string;
  count: number;
  updatedOn: string;
  heroTitle: string;
  heroSubtitle: string;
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
    label: "Beaches",
    icon: "🏖️",
    count: 22,
    updatedOn: "Updated 02 Mar",
    heroTitle: "Water Escapes",
    heroSubtitle: "Ghats, riversides, and serene waterfront moments",
    places: [
      {
        name: "Varanasi Ghats",
        location: "Varanasi",
        shortDescription: "Sunrise boat rides and timeless riverside rituals.",
        image:
          "https://images.unsplash.com/photo-1561361058-c24cecae35ca?auto=format&fit=crop&w=1200&q=80"
      }
    ]
  },
  "hill-stations": {
    id: "hill-stations",
    label: "Hill Stations",
    icon: "⛰️",
    count: 19,
    updatedOn: "Updated 02 Mar",
    heroTitle: "Cool Escapes",
    heroSubtitle: "Forest ridges, viewpoints, and quiet trails",
    places: [
      {
        name: "Vindham Fall Ridge",
        location: "Mirzapur",
        shortDescription: "Green valleys, waterfalls, and scenic hill outlooks.",
        image:
          "https://images.unsplash.com/photo-1508261303786-588f63f8a4b2?auto=format&fit=crop&w=1200&q=80"
      }
    ]
  },
  forts: {
    id: "forts",
    label: "Forts",
    icon: "🏰",
    count: 25,
    updatedOn: "Updated 02 Mar",
    heroTitle: "Royal Heritage",
    heroSubtitle: "Mighty walls and stories from dynasties past",
    places: [
      {
        name: "Agra Fort",
        location: "Agra",
        shortDescription: "Red sandstone grandeur and imperial architecture.",
        image:
          "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80"
      }
    ]
  },
  wildlife: {
    id: "wildlife",
    label: "Wildlife",
    icon: "🐾",
    count: 24,
    updatedOn: "Updated 02 Mar",
    heroTitle: "Into The Wild",
    heroSubtitle: "National parks, rare birds, and jungle landscapes",
    places: [
      {
        name: "Dudhwa National Park",
        location: "Lakhimpur Kheri",
        shortDescription: "Tiger reserve with rich biodiversity and wetlands.",
        image:
          "https://images.unsplash.com/photo-1516939884455-1445c8652f83?auto=format&fit=crop&w=1200&q=80"
      }
    ]
  },
  religious: {
    id: "religious",
    label: "Religious",
    icon: "🛕",
    count: 42,
    updatedOn: "Updated 02 Mar",
    heroTitle: "Spiritual Trail",
    heroSubtitle: "Temples, sacred towns, and devotional energy",
    places: [
      {
        name: "Kashi Vishwanath",
        location: "Varanasi",
        shortDescription: "One of India’s most revered Shiva pilgrimage sites.",
        image:
          "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80"
      }
    ]
  },
  culture: {
    id: "culture",
    label: "Culture",
    icon: "🎭",
    count: 15,
    updatedOn: "Updated 02 Mar",
    heroTitle: "Art & Culture",
    heroSubtitle: "Crafts, festivals, cuisine, and heritage streets",
    places: [
      {
        name: "Lucknow Heritage Walk",
        location: "Lucknow",
        shortDescription: "Awadhi elegance, markets, and architecture.",
        image:
          "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=1200&q=80"
      }
    ]
  }
};
