import { createClient } from '@supabase/supabase-js';
import {
  initialCategories,
  initialProducts,
  initialGallery,
  initialOffers,
  initialReviews,
  initialSettings,
  Category,
  Product,
  GalleryItem,
  Offer,
  Review,
  BusinessSettings,
} from './seedData';

export type {
  Category,
  Product,
  GalleryItem,
  Offer,
  Review,
  BusinessSettings,
};

// Resolved gallery item — product data joined with gallery reference
export interface ResolvedGalleryItem {
  id: string;
  productId: string;
  showcaseNote?: string;
  product: Product;
}

// Supabase client initialization (optional)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

// LocalStorage Keys
const KEYS = {
  PRODUCTS: 'sa_products',
  CATEGORIES: 'sa_categories',
  GALLERY: 'sa_gallery',
  OFFERS: 'sa_offers',
  REVIEWS: 'sa_reviews',
  SETTINGS: 'sa_settings',
};

// Check if we are running in the browser
const isClient = typeof window !== 'undefined';

// Safe LocalStorage helper
const getLocalData = <T>(key: string, defaultValue: T): T => {
  if (!isClient) return defaultValue;
  try {
    const item = localStorage.getItem(key);
    if (!item) {
      localStorage.setItem(key, JSON.stringify(defaultValue));
      return defaultValue;
    }
    return JSON.parse(item) as T;
  } catch (error) {
    console.error(`Error reading key ${key} from localStorage:`, error);
    return defaultValue;
  }
};

const setLocalData = <T>(key: string, data: T): void => {
  if (!isClient) return;
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error writing key ${key} to localStorage:`, error);
  }
};

// --- DATA METHODS (CRUD) ---

// Products (MASTER RECORD — single source of truth)
export async function getProducts(): Promise<Product[]> {
  if (supabase) {
    const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    if (data) return data as Product[];
  }
  return getLocalData<Product[]>(KEYS.PRODUCTS, initialProducts);
}

export async function getProductById(id: string): Promise<Product | null> {
  const products = await getProducts();
  return products.find((p) => p.id === id) || null;
}

export async function saveProduct(product: Product): Promise<Product> {
  if (supabase) {
    const { data, error } = await supabase.from('products').upsert(product).select().single();
    if (error) throw error;
    if (data) return data as Product;
  }
  const products = await getProducts();
  const index = products.findIndex((p) => p.id === product.id);
  if (index >= 0) {
    products[index] = product;
  } else {
    products.unshift(product); // Add new to start
  }
  setLocalData(KEYS.PRODUCTS, products);
  return product;
}

export async function deleteProduct(id: string): Promise<boolean> {
  if (supabase) {
    // Cascade: remove gallery references first
    await supabase.from('gallery').delete().eq('productId', id);
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) throw error;
    return true;
  }
  // Local storage: delete product and cascade gallery references
  const products = await getProducts();
  const filtered = products.filter((p) => p.id !== id);
  setLocalData(KEYS.PRODUCTS, filtered);

  // Cascade: remove any gallery items referencing this product
  const gallery = await getGalleryItems();
  const filteredGallery = gallery.filter((g) => g.productId !== id);
  setLocalData(KEYS.GALLERY, filteredGallery);

  return true;
}

// Categories (metadata only — no images stored)
export async function getCategories(): Promise<Category[]> {
  if (supabase) {
    const { data, error } = await supabase.from('categories').select('*').order('name');
    if (error) throw error;
    if (data) return data as Category[];
  }
  return getLocalData<Category[]>(KEYS.CATEGORIES, initialCategories);
}

export async function saveCategory(category: Category): Promise<Category> {
  if (supabase) {
    const { data, error } = await supabase.from('categories').upsert(category).select().single();
    if (error) throw error;
    if (data) return data as Category;
  }
  const categories = await getCategories();
  const index = categories.findIndex((c) => c.id === category.id);
  if (index >= 0) {
    categories[index] = category;
  } else {
    categories.push(category);
  }
  setLocalData(KEYS.CATEGORIES, categories);
  return category;
}

export async function deleteCategory(id: string): Promise<boolean> {
  if (supabase) {
    const { error } = await supabase.from('categories').delete().eq('id', id);
    if (error) throw error;
    return true;
  }
  const categories = await getCategories();
  const filtered = categories.filter((c) => c.id !== id);
  setLocalData(KEYS.CATEGORIES, filtered);
  return true;
}

// Gallery Items (references to products — no duplicate data)
export async function getGalleryItems(): Promise<GalleryItem[]> {
  if (supabase) {
    const { data, error } = await supabase.from('gallery').select('*').order('id', { ascending: false });
    if (error) throw error;
    if (data) return data as GalleryItem[];
  }
  return getLocalData<GalleryItem[]>(KEYS.GALLERY, initialGallery);
}

// Resolve gallery items by joining with product data
export async function getResolvedGalleryItems(): Promise<ResolvedGalleryItem[]> {
  const galleryItems = await getGalleryItems();
  const products = await getProducts();

  const productMap = new Map(products.map((p) => [p.id, p]));

  return galleryItems
    .map((item) => {
      const product = productMap.get(item.productId);
      if (!product || !product.visible) return null; // Skip if product deleted or hidden
      return {
        id: item.id,
        productId: item.productId,
        showcaseNote: item.showcaseNote,
        product,
      };
    })
    .filter(Boolean) as ResolvedGalleryItem[];
}

export async function saveGalleryItem(item: GalleryItem): Promise<GalleryItem> {
  if (supabase) {
    const { data, error } = await supabase.from('gallery').upsert(item).select().single();
    if (error) throw error;
    if (data) return data as GalleryItem;
  }
  const gallery = await getGalleryItems();
  const index = gallery.findIndex((g) => g.id === item.id);
  if (index >= 0) {
    gallery[index] = item;
  } else {
    gallery.unshift(item);
  }
  setLocalData(KEYS.GALLERY, gallery);
  return item;
}

export async function deleteGalleryItem(id: string): Promise<boolean> {
  if (supabase) {
    const { error } = await supabase.from('gallery').delete().eq('id', id);
    if (error) throw error;
    return true;
  }
  const gallery = await getGalleryItems();
  const filtered = gallery.filter((g) => g.id !== id);
  setLocalData(KEYS.GALLERY, filtered);
  return true;
}

// Helper: get the cover image for a category (first visible product image)
export async function getCategoryImage(categorySlug: string): Promise<string> {
  const products = await getProducts();
  const product = products.find((p) => p.category === categorySlug && p.visible && p.images.length > 0);
  return product?.images[0] || '';
}

// Offers
export async function getOffers(): Promise<Offer[]> {
  if (supabase) {
    const { data, error } = await supabase.from('offers').select('*').order('expiryDate');
    if (error) throw error;
    if (data) return data as Offer[];
  }
  return getLocalData<Offer[]>(KEYS.OFFERS, initialOffers);
}

export async function saveOffer(offer: Offer): Promise<Offer> {
  if (supabase) {
    const { data, error } = await supabase.from('offers').upsert(offer).select().single();
    if (error) throw error;
    if (data) return data as Offer;
  }
  const offers = await getOffers();
  const index = offers.findIndex((o) => o.id === offer.id);
  if (index >= 0) {
    offers[index] = offer;
  } else {
    offers.push(offer);
  }
  setLocalData(KEYS.OFFERS, offers);
  return offer;
}

export async function deleteOffer(id: string): Promise<boolean> {
  if (supabase) {
    const { error } = await supabase.from('offers').delete().eq('id', id);
    if (error) throw error;
    return true;
  }
  const offers = await getOffers();
  const filtered = offers.filter((o) => o.id !== id);
  setLocalData(KEYS.OFFERS, filtered);
  return true;
}

// Reviews
export async function getReviews(): Promise<Review[]> {
  if (supabase) {
    const { data, error } = await supabase.from('reviews').select('*').order('createdAt', { ascending: false });
    if (error) throw error;
    if (data) return data as Review[];
  }
  return getLocalData<Review[]>(KEYS.REVIEWS, initialReviews);
}

export async function addReview(review: Review): Promise<Review> {
  if (supabase) {
    const { data, error } = await supabase.from('reviews').insert(review).select().single();
    if (error) throw error;
    if (data) return data as Review;
  }
  const reviews = await getReviews();
  reviews.unshift(review);
  setLocalData(KEYS.REVIEWS, reviews);
  return review;
}

export async function approveReview(id: string): Promise<boolean> {
  if (supabase) {
    const { error } = await supabase.from('reviews').update({ approved: true }).eq('id', id);
    if (error) throw error;
    return true;
  }
  const reviews = await getReviews();
  const index = reviews.findIndex((r) => r.id === id);
  if (index >= 0) {
    reviews[index].approved = true;
    setLocalData(KEYS.REVIEWS, reviews);
    return true;
  }
  return false;
}

export async function deleteReview(id: string): Promise<boolean> {
  if (supabase) {
    const { error } = await supabase.from('reviews').delete().eq('id', id);
    if (error) throw error;
    return true;
  }
  const reviews = await getReviews();
  const filtered = reviews.filter((r) => r.id !== id);
  setLocalData(KEYS.REVIEWS, filtered);
  return true;
}

// Business Settings
export async function getSettings(): Promise<BusinessSettings> {
  if (supabase) {
    const { data, error } = await supabase.from('settings').select('*').single();
    if (error) throw error;
    if (data) return data as BusinessSettings;
  }
  return getLocalData<BusinessSettings>(KEYS.SETTINGS, initialSettings);
}

export async function saveSettings(settings: BusinessSettings): Promise<BusinessSettings> {
  if (supabase) {
    const { data, error } = await supabase.from('settings').upsert({...settings,id:'global_settings'}).select().single();
    if (error) throw error;
    if (data) return data as BusinessSettings;
  }
  setLocalData(KEYS.SETTINGS, settings);
  return settings;
}
