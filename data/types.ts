export type PlaceSchemaType =
  | "Restaurant"
  | "CafeOrCoffeeShop"
  | "BarOrPub"
  | "Bakery"
  | "FastFoodRestaurant"
  | "IceCreamShop"
  | "SportsActivityLocation"
  | "ExerciseGym"
  | "LodgingBusiness"
  | "Hotel"
  | "Store"
  | "ClothingStore"
  | "HardwareStore"
  | "GroceryStore"
  | "AutoRepair"
  | "BeautySalon"
  | "HairSalon"
  | "Pharmacy"
  | "MedicalClinic"
  | "Dentist"
  | "Park"
  | "TouristAttraction"
  | "LocalBusiness";

export type PlacePost = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  city: PlaceCity;
  coverImage: { src: string; alt: string };
  gallery: { src: string; alt: string }[];
  business: {
    name: string;
    schemaType: PlaceSchemaType;
    address: string;
    phone?: string;
    hours?: string;
    priceRange?: string;
    googleRating?: { value: number; reviewCount?: number };
    products?: string[];
    services?: string[];
    paymentMethods?: string[];
    googleMapsUrl: string;
    websiteUrl?: string;
    instagramUrl?: string;
    geo?: { lat: number; lng: number };
  };
  paragraphs: string[];
  highlights: string[];
  faq?: { question: string; answer: string }[];
};

export type PlaceCity = {
  name: string;
  slug: string;
  region: string;
  country: string;
};

export type GuideSection = {
  heading: string;
  paragraphs: string[];
  relatedSlugs?: string[];
};

export type GuidePost = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  locality: string;
  publishedAt: string;
  updatedAt: string;
  coverImage?: { src: string; alt: string };
  intro: string[];
  sections: GuideSection[];
  faq?: { question: string; answer: string }[];
};
