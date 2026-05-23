import { api } from "./client";
import type { Jewelry, Lead, LeadInput, Product, Review } from "../types";

export interface JewelryWithRelations extends Jewelry {
  products?: Product[];
  reviews?: Review[];
}

export const JewelriesAPI = {
  list: (params?: { q?: string; category?: string }) => {
    const search = new URLSearchParams();
    if (params?.q) search.set("q", params.q);
    if (params?.category) search.set("category", params.category);
    const qs = search.toString();
    return api.get<Jewelry[]>(`/jewelries${qs ? `?${qs}` : ""}`);
  },
  get: (id: string) => api.get<JewelryWithRelations>(`/jewelries/${id}`),
  create: (data: Partial<Jewelry>) => api.post<Jewelry>("/jewelries", data),
  update: (id: string, data: Partial<Jewelry>) =>
    api.put<Jewelry>(`/jewelries/${id}`, data),
  remove: (id: string) => api.delete<void>(`/jewelries/${id}`),
};

export const ProductsAPI = {
  list: (params?: {
    q?: string;
    category?: string;
    jewelryId?: string;
    featured?: boolean;
  }) => {
    const search = new URLSearchParams();
    if (params?.q) search.set("q", params.q);
    if (params?.category) search.set("category", params.category);
    if (params?.jewelryId) search.set("jewelryId", params.jewelryId);
    if (params?.featured) search.set("featured", "true");
    const qs = search.toString();
    return api.get<Product[]>(`/products${qs ? `?${qs}` : ""}`);
  },
  get: (id: string) =>
    api.get<Product & { jewelry: Jewelry }>(`/products/${id}`),
  similar: (id: string) => api.get<Product[]>(`/products/${id}/similar`),
  create: (data: Partial<Product>) => api.post<Product>("/products", data),
  update: (id: string, data: Partial<Product>) =>
    api.put<Product>(`/products/${id}`, data),
  remove: (id: string) => api.delete<void>(`/products/${id}`),
};

export const ReviewsAPI = {
  list: (jewelryId?: string) =>
    api.get<Review[]>(
      `/reviews${jewelryId ? `?jewelryId=${jewelryId}` : ""}`
    ),
  create: (data: Omit<Review, "id">) => api.post<Review>("/reviews", data),
  remove: (id: string) => api.delete<void>(`/reviews/${id}`),
};

export const LeadsAPI = {
  create: (data: LeadInput) => api.post<Lead>("/leads", data),
  list: () => api.get<Lead[]>("/leads"),
};

export const UploadAPI = {
  image: (file: File, folder?: string) =>
    api.upload<{ url: string; path: string }>("/upload", file, folder),
  remove: (path: string) =>
    api.delete<void>(`/upload?path=${encodeURIComponent(path)}`),
};
