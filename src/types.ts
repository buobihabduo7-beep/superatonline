export interface Category {
  id: string;
  name: string;
  icon: string; // Lucide icon name or emoji
  description: string;
  image?: string;
}

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  price: number; // in DZD (د.ج)
  image: string;
  unit: string; // e.g. "1 كغ", "1.5 لتر", "علبة 400غ"
  isAvailable: boolean; // توفر المنتج
  description?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderLocation {
  lat: number;
  lng: number;
  address: string;
  wilaya: string;
  commune: string;
}

export type OrderStatus = 'pending' | 'delivering' | 'completed' | 'cancelled';

export interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  location: OrderLocation;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number; // Fixed 400 DZD
  total: number;
  status: OrderStatus;
  notes?: string;
}

export type ViewMode = 'welcome' | 'store' | 'admin';
