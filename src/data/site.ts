import { Award, Testimonial, GalleryImage, NavLink } from "@/types";
import { IMAGES } from "@/lib/images";

export const navLinks: NavLink[] = [
  { label: "Menu", href: "/menu" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const awards: Award[] = [
  { year: "2024", title: "Two Michelin Stars", issuer: "Michelin Guide" },
  { year: "2023", title: "Best Fine Dining", issuer: "James Beard Foundation" },
  { year: "2022", title: "One Michelin Star", issuer: "Michelin Guide" },
  { year: "2021", title: "Chef of the Year", issuer: "World Culinary Awards" },
  { year: "2019", title: "Savoré Founded", issuer: "Est. by Chef Elias Moreau" },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Every course arrived like a small revelation — precise, generous, and unmistakably composed by someone who has nothing left to prove.",
    author: "Condé Nast Traveler",
    role: "Editorial Review",
  },
  {
    id: "t2",
    quote:
      "The dining room breathes. Service is attentive without hovering, and the tasting menu reads like a chef's memoir.",
    author: "The Michelin Guide",
    role: "Inspector's Note",
  },
  {
    id: "t3",
    quote:
      "Savoré doesn't chase trends — it sets a quiet standard the rest of the city measures itself against.",
    author: "Eater",
    role: "Critics' Pick",
  },
];

export const galleryImages: GalleryImage[] = [
  { id: "g1", src: IMAGES.gallery1, alt: "Plated tasting course with gold garnish", span: "tall" },
  { id: "g2", src: IMAGES.interior1, alt: "Dining room at golden hour", span: "wide" },
  { id: "g3", src: IMAGES.dish2, alt: "Truffle tagliolini close-up" },
  { id: "g4", src: IMAGES.gallery3, alt: "Chef plating in the kitchen", span: "tall" },
  { id: "g5", src: IMAGES.gallery4, alt: "Wine cellar reserve" },
  { id: "g6", src: IMAGES.interior2, alt: "Private dining table setting", span: "wide" },
  { id: "g7", src: IMAGES.dish1, alt: "Dry-aged wagyu plated" },
  { id: "g8", src: IMAGES.gallery5, alt: "Dessert course detail", span: "tall" },
  { id: "g9", src: IMAGES.gallery6, alt: "Bar and lounge seating" },
];

export const restaurantInfo = {
  name: "Savoré",
  tagline: "A Culinary Experience Beyond Expectations",
  phone: "+1 (212) 555-0198",
  email: "reservations@savore.com",
  address: "412 Hudson Terrace, New York, NY 10014",
  hours: [
    { day: "Tuesday – Thursday", time: "5:30 PM – 10:00 PM" },
    { day: "Friday – Saturday", time: "5:30 PM – 11:00 PM" },
    { day: "Sunday", time: "5:00 PM – 9:00 PM" },
    { day: "Monday", time: "Closed" },
  ],
};
