export interface Dish {
  id: string;
  name: string;
  description: string;
  price: string;
  category: "Amuse-Bouche" | "First" | "Main" | "Dessert" | "Wine Pairing";
  image: string;
  signature?: boolean;
}

export interface Award {
  year: string;
  title: string;
  issuer: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  span?: "tall" | "wide" | "normal";
}

export interface NavLink {
  label: string;
  href: string;
}
