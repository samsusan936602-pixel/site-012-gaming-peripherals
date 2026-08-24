export interface Product {
  id: string;
  title: string;
  handle: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  categorySlug: string;
  description: string;
  vendor: string;
  variants: ProductVariant[];
  reviewCount: number;
  reviews: never[];
  sku: string;
  materials: string;
  specs: ProductSpec[];
}

export interface ProductVariant {
  id: string;
  title: string;
  price: number;
  available: boolean;
  material: string;
  size: string;
  image?: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}