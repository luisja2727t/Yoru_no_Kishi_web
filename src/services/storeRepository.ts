import { CartItem, SimulatedOrder, UserPreferences } from '../types/store';
import {
  clearAllStoreData,
  getStorageItem,
  removeStorageItem,
  setStorageItem,
  updateStorageItem,
} from './storage';

/**
 * Repositorio desacoplado de estado de la tienda.
 * Actualmente persiste en localStorage; en una fase futura puede sustituirse
 * por llamadas a una API REST/GraphQL manteniendo intacta esta interfaz.
 */

export const STORAGE_KEYS = {
  CART: 'cart_items',
  FAVORITES: 'favorite_ids',
  PREFERENCES: 'user_preferences',
  RECENTLY_VIEWED: 'recently_viewed',
  RECENT_SEARCHES: 'recent_searches',
  PROMO_CODE: 'active_promo_code',
  ORDERS: 'simulated_orders',
} as const;

export const DEFAULT_USER_PREFERENCES: UserPreferences = {
  displayName: '',
  email: '',
  favoriteDiscipline: 'ambas',
  preferredGiSize: 'A2',
  preferredNoGiSize: 'L',
  preferredJudoSize: '175 cm',
  newsletterSubscribed: false,
};

export const storeRepository = {
  // Carrito
  getCart(): CartItem[] {
    return getStorageItem<CartItem[]>(STORAGE_KEYS.CART, []);
  },
  saveCart(items: CartItem[]): void {
    setStorageItem<CartItem[]>(STORAGE_KEYS.CART, items);
  },
  clearCart(): void {
    removeStorageItem(STORAGE_KEYS.CART);
  },

  // Favoritos
  getFavorites(): string[] {
    return getStorageItem<string[]>(STORAGE_KEYS.FAVORITES, []);
  },
  saveFavorites(ids: string[]): void {
    setStorageItem<string[]>(STORAGE_KEYS.FAVORITES, ids);
  },

  // Preferencias del usuario
  getPreferences(): UserPreferences {
    const saved = getStorageItem<Partial<UserPreferences>>(
      STORAGE_KEYS.PREFERENCES,
      DEFAULT_USER_PREFERENCES
    );
    return { ...DEFAULT_USER_PREFERENCES, ...saved };
  },
  savePreferences(prefs: UserPreferences): void {
    setStorageItem<UserPreferences>(STORAGE_KEYS.PREFERENCES, prefs);
  },

  // Vistos recientemente
  getRecentlyViewed(): string[] {
    return getStorageItem<string[]>(STORAGE_KEYS.RECENTLY_VIEWED, []);
  },
  addRecentlyViewed(productId: string): string[] {
    return updateStorageItem<string[]>(STORAGE_KEYS.RECENTLY_VIEWED, [], (list) => {
      const filtered = list.filter((id) => id !== productId);
      return [productId, ...filtered].slice(0, 8);
    });
  },

  // Búsquedas recientes
  getRecentSearches(): string[] {
    return getStorageItem<string[]>(STORAGE_KEYS.RECENT_SEARCHES, []);
  },
  addRecentSearch(query: string): string[] {
    const clean = query.trim();
    if (!clean) return this.getRecentSearches();
    return updateStorageItem<string[]>(STORAGE_KEYS.RECENT_SEARCHES, [], (list) => {
      const filtered = list.filter((q) => q.toLowerCase() !== clean.toLowerCase());
      return [clean, ...filtered].slice(0, 5);
    });
  },
  clearRecentSearches(): void {
    removeStorageItem(STORAGE_KEYS.RECENT_SEARCHES);
  },

  // Código promocional activo
  getPromoCode(): string {
    return getStorageItem<string>(STORAGE_KEYS.PROMO_CODE, '');
  },
  savePromoCode(code: string): void {
    if (!code) {
      removeStorageItem(STORAGE_KEYS.PROMO_CODE);
    } else {
      setStorageItem<string>(STORAGE_KEYS.PROMO_CODE, code);
    }
  },

  // Pedidos simulados locales
  getOrders(): SimulatedOrder[] {
    return getStorageItem<SimulatedOrder[]>(STORAGE_KEYS.ORDERS, []);
  },
  saveOrder(order: SimulatedOrder): SimulatedOrder[] {
    return updateStorageItem<SimulatedOrder[]>(STORAGE_KEYS.ORDERS, [], (orders) => [
      order,
      ...orders,
    ]);
  },

  // Restablecer todos los datos locales
  resetAll(): void {
    clearAllStoreData();
  },
};
