export interface Product {
  id: number;
  image: string;
  title: string;
  rating: number;
  price: number;
  originalPrice?: number;
  brand: string;
  category: string;
  dressStyle: string;
  colors: string[];
  sizes: string[];
  description: string;
  short_description: string;
}

export interface ProductCardProps {
  items: Product;
}

export interface CartProduct {
  id: number;
  title: string;
  price: number;
  image: string;
  count: number;
  color: string;
  size: string;
}

export interface CartItem extends CartProduct {
  key: string; // id + color + size, so each variant is its own line
}

export interface Order {
  id: string;
  placedAt: string;
  items: CartItem[];
  total: number;
  name: string;
  address: string;
}

export interface BrandInfo {
  name: string;
  tagline: string;
  image: string;
  description: string;
}
