export type CategoryId =
  | "anillos"
  | "alianzas"
  | "cadenas"
  | "pulseras"
  | "relojes"
  | "reparaciones";

export interface Category {
  id: CategoryId;
  name: string;
  icon: string;
}

export interface Jewelry {
  id: string;
  name: string;
  description: string;
  image: string;
  address: string;
  shortAddress: string;
  distance: number;
  rating: number;
  reviewsCount: number;
  isOpen: boolean;
  hours: string;
  phone: string;
  whatsapp: string;
  instagram: string;
  specialties: string[];
  latitude: number;
  longitude: number;
}

export interface Product {
  id: string;
  jewelryId: string;
  name: string;
  description: string;
  image: string;
  gallery: string[];
  price?: number | null;
  material: string;
  availability: "disponible" | "pausado" | "vendido";
  isFeatured: boolean;
  category: CategoryId;
  jewelry?: Pick<Jewelry, "id" | "name" | "image"> | null;
}

export interface Review {
  id: string;
  jewelryId: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
}

export type FavoriteType = "product" | "jewelry";

export type LeadCatalogSize = "pocos" | "medio" | "muchos" | "no_se";

export interface LeadInput {
  ownerName: string;
  email: string;
  whatsapp: string;
  jewelryName: string;
  city: string;
  catalogSize: LeadCatalogSize;
  message?: string;
  source?: string;
}

export interface Lead extends LeadInput {
  id: string;
  status: "nuevo" | "contactado" | "convertido" | "descartado";
  createdAt: string;
  updatedAt: string;
}
