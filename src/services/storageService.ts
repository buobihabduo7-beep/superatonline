import { Category, Product, Order } from '../types';
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS, SAMPLE_ORDERS } from '../data/initialData';

const STORAGE_KEYS = {
  CATEGORIES: 'superette_categories_v1',
  PRODUCTS: 'superette_products_v2',
  ORDERS: 'superette_orders_v2',
  CART: 'superette_cart_v1'
};

export class StorageService {
  // Categories
  static getCategories(): Category[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error reading categories from localStorage', e);
    }
    return INITIAL_CATEGORIES;
  }

  static saveCategories(categories: Category[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
    } catch (e) {
      console.error('Error saving categories', e);
    }
  }

  // Products
  static getProducts(): Product[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error reading products from localStorage', e);
    }
    return INITIAL_PRODUCTS;
  }

  static saveProducts(products: Product[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch (e) {
      console.error('Error saving products', e);
    }
  }

  // Orders
  static getOrders(): Order[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error reading orders from localStorage', e);
    }
    return SAMPLE_ORDERS;
  }

  static saveOrders(orders: Order[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch (e) {
      console.error('Error saving orders', e);
    }
  }

  static addOrder(order: Order): Order[] {
    const orders = this.getOrders();
    const updated = [order, ...orders];
    this.saveOrders(updated);
    return updated;
  }

  static updateOrderStatus(orderId: string, status: Order['status']): Order[] {
    const orders = this.getOrders();
    const updated = orders.map(o => o.id === orderId ? { ...o, status } : o);
    this.saveOrders(updated);
    return updated;
  }

  // Reset to defaults
  static resetDefaults(): void {
    localStorage.removeItem(STORAGE_KEYS.CATEGORIES);
    localStorage.removeItem(STORAGE_KEYS.PRODUCTS);
    localStorage.removeItem(STORAGE_KEYS.ORDERS);
  }
}
