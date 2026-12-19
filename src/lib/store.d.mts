import type { BusinessSettings, Product, Category, Offer, GalleryItem, Review } from './seedData';
export function storefront(data: {
  settings: BusinessSettings;
  products: Product[];
  defaults?: Product[];
  categories: Category[];
  offers: Offer[];
  gallery: GalleryItem[];
  reviews: Review[];
}, page: string, offline?: boolean): {
  html: string;
  bind(root: HTMLElement): () => void;
};
