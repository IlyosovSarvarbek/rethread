import entries from "@/data/products.json";
import categoriesData from "@/data/categories.json";
import servicesData from "@/data/services.json";
import workshopsData from "@/data/workshops.json";
import transformationsData from "@/data/transformations.json";
import campaignData from "@/data/campaign.json";

export interface ProductImage {
  src: string;
  alt: string;
  caption: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  currency: string;
  available: boolean;
  badge: string;
  featured: boolean;
  description: string;
  materials: string;
  size: string;
  previousLife: string;
  story: string;
  care: string;
  personalization: string;
  beforeImage: string | null;
  images: ProductImage[];
}

export const products: readonly Product[] = entries;
export const categories = categoriesData;
export const services = servicesData;
export const workshops = workshopsData;
export const transformations = transformationsData;
export const campaign = campaignData;

const featuredIds = ["RT-006", "RT-003", "RT-002", "RT-004", "RT-005", "RT-008"];
export const featuredProducts = [...products].filter(({ featured }) => featured).sort((a, b) => {
  const order = (id: string) => featuredIds.includes(id) ? featuredIds.indexOf(id) : featuredIds.length;
  return order(a.id) - order(b.id);
});

export function findBySlug<T extends { slug: string }>(items: readonly T[], slug: string) {
  return items.find((item) => item.slug === slug);
}
