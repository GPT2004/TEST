// lib/types.ts

export interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice: number;
  category: string[];
  emoji: string;
  image?: string;
  description: string;
}

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}
