import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { PROMO_CODES } from '../data/products';
import { DEFAULT_USER_PREFERENCES, storeRepository } from '../services/storeRepository';
import {
  CartItem,
  Product,
  ProductColor,
  SimulatedOrder,
  UserPreferences,
} from '../types/store';
import {
  buildCartItemKey,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_COST,
} from '../utils/format';
import { useToast } from './ToastContext';

interface StoreContextValue {
  // Carrito
  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  discountAmount: number;
  shippingCost: number;
  total: number;
  freeShippingRemaining: number;
  promoCode: string;
  promoDescription: string | null;
  addToCart: (product: Product, size: string, color: ProductColor, quantity?: number) => void;
  removeFromCart: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;

  // Favoritos
  favorites: string[];
  isFavorite: (productId: string) => boolean;
  toggleFavorite: (product: Product) => void;

  // Preferencias y actividad
  preferences: UserPreferences;
  updatePreferences: (partial: Partial<UserPreferences>) => void;
  recentlyViewed: string[];
  trackProductView: (productId: string) => void;
  recentSearches: string[];
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;

  // Pedidos simulados locales
  orders: SimulatedOrder[];
  createSimulatedOrder: (customer: SimulatedOrder['customer']) => SimulatedOrder;

  // UI Drawers/Modals
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  resetAllLocalData: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { showToast } = useToast();

  const [cart, setCart] = useState<CartItem[]>(() => storeRepository.getCart());
  const [favorites, setFavorites] = useState<string[]>(() => storeRepository.getFavorites());
  const [preferences, setPreferences] = useState<UserPreferences>(() =>
    storeRepository.getPreferences()
  );
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() =>
    storeRepository.getRecentlyViewed()
  );
  const [recentSearches, setRecentSearches] = useState<string[]>(() =>
    storeRepository.getRecentSearches()
  );
  const [promoCode, setPromoCode] = useState<string>(() => storeRepository.getPromoCode());
  const [orders, setOrders] = useState<SimulatedOrder[]>(() => storeRepository.getOrders());

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Sincronización automática con localStorage
  useEffect(() => {
    storeRepository.saveCart(cart);
  }, [cart]);

  useEffect(() => {
    storeRepository.saveFavorites(favorites);
  }, [favorites]);

  useEffect(() => {
    storeRepository.savePreferences(preferences);
  }, [preferences]);

  useEffect(() => {
    storeRepository.savePromoCode(promoCode);
  }, [promoCode]);

  const addToCart = useCallback(
    (product: Product, size: string, color: ProductColor, quantity = 1) => {
      if (product.availability === 'agotado') {
        showToast({
          type: 'warning',
          title: 'Producto agotado',
          description: 'Este artículo no está disponible actualmente.',
        });
        return;
      }

      const key = buildCartItemKey(product.id, size, color.name);
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key
              ? { ...item, quantity: Math.min(item.quantity + quantity, 20) }
              : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            image: product.images[0],
            price: product.price,
            originalPrice: product.originalPrice,
            size,
            color,
            quantity,
            discipline: product.discipline,
            categoryLabel: product.categoryLabel,
          },
        ];
      });

      showToast({
        type: 'success',
        title: 'Añadido al carrito',
        description: `${product.name} · Talla ${size} (${color.name})`,
        image: product.images[0],
      });
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (key: string) => {
      setCart((prev) => prev.filter((item) => item.key !== key));
      showToast({
        type: 'info',
        title: 'Producto eliminado del carrito',
      });
    },
    [showToast]
  );

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, quantity: Math.min(quantity, 20) } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode('');
    storeRepository.clearCart();
  }, []);

  const applyPromoCode = useCallback(
    (rawCode: string): { ok: boolean; message: string } => {
      const normalized = rawCode.trim().toUpperCase();
      if (!normalized) {
        return { ok: false, message: 'Introduce un código promocional.' };
      }
      const promo = PROMO_CODES[normalized];
      if (!promo) {
        return {
          ok: false,
          message: 'Código no válido. Prueba con KISHILL10 o TATAMI15.',
        };
      }
      setPromoCode(normalized);
      showToast({
        type: 'success',
        title: `Código ${normalized} aplicado`,
        description: promo.description,
      });
      return { ok: true, message: promo.description };
    },
    [showToast]
  );

  const removePromoCode = useCallback(() => {
    setPromoCode('');
    showToast({ type: 'info', title: 'Código promocional eliminado' });
  }, [showToast]);

  const isFavorite = useCallback(
    (productId: string) => favorites.includes(productId),
    [favorites]
  );

  const toggleFavorite = useCallback(
    (product: Product) => {
      setFavorites((prev) => {
        const exists = prev.includes(product.id);
        if (exists) {
          showToast({
            type: 'info',
            title: 'Eliminado de favoritos',
            description: product.name,
          });
          return prev.filter((id) => id !== product.id);
        }
        showToast({
          type: 'success',
          title: 'Guardado en favoritos',
          description: product.name,
          image: product.images[0],
        });
        return [product.id, ...prev];
      });
    },
    [showToast]
  );

  const updatePreferences = useCallback((partial: Partial<UserPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...partial }));
  }, []);

  const trackProductView = useCallback((productId: string) => {
    const next = storeRepository.addRecentlyViewed(productId);
    setRecentlyViewed(next);
  }, []);

  const addRecentSearch = useCallback((query: string) => {
    const next = storeRepository.addRecentSearch(query);
    setRecentSearches(next);
  }, []);

  const clearRecentSearches = useCallback(() => {
    storeRepository.clearRecentSearches();
    setRecentSearches([]);
  }, []);

  // Cálculos del carrito
  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [cart]
  );

  const activePromo = promoCode ? PROMO_CODES[promoCode] : undefined;

  const discountAmount = useMemo(() => {
    if (!activePromo || subtotal <= 0) return 0;
    return Number(((subtotal * activePromo.discountPercent) / 100).toFixed(2));
  }, [activePromo, subtotal]);

  const discountedSubtotal = Math.max(0, subtotal - discountAmount);

  const shippingCost = useMemo(() => {
    if (cart.length === 0) return 0;
    return discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_COST;
  }, [cart.length, discountedSubtotal]);

  const total = Number((discountedSubtotal + shippingCost).toFixed(2));

  const freeShippingRemaining = Math.max(
    0,
    Number((FREE_SHIPPING_THRESHOLD - discountedSubtotal).toFixed(2))
  );

  const createSimulatedOrder = useCallback(
    (customer: SimulatedOrder['customer']): SimulatedOrder => {
      const order: SimulatedOrder = {
        id: `YNK-${Date.now().toString().slice(-6)}`,
        createdAt: new Date().toISOString(),
        items: [...cart],
        subtotal,
        discount: discountAmount,
        shipping: shippingCost,
        total,
        promoCode: promoCode || undefined,
        customer,
        status: 'confirmado_local',
      };
      const updatedOrders = storeRepository.saveOrder(order);
      setOrders(updatedOrders);
      clearCart();
      return order;
    },
    [cart, subtotal, discountAmount, shippingCost, total, promoCode, clearCart]
  );

  const resetAllLocalData = useCallback(() => {
    storeRepository.resetAll();
    setCart([]);
    setFavorites([]);
    setPreferences(DEFAULT_USER_PREFERENCES);
    setRecentlyViewed([]);
    setRecentSearches([]);
    setPromoCode('');
    setOrders([]);
    showToast({
      type: 'info',
      title: 'Datos locales restablecidos',
      description: 'Se ha limpiado el almacenamiento local de la tienda.',
    });
  }, [showToast]);

  const value: StoreContextValue = {
    cart,
    cartCount,
    subtotal,
    discountAmount,
    shippingCost,
    total,
    freeShippingRemaining,
    promoCode,
    promoDescription: activePromo?.description ?? null,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    applyPromoCode,
    removePromoCode,
    favorites,
    isFavorite,
    toggleFavorite,
    preferences,
    updatePreferences,
    recentlyViewed,
    trackProductView,
    recentSearches,
    addRecentSearch,
    clearRecentSearches,
    orders,
    createSimulatedOrder,
    isCartOpen,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
    isSearchOpen,
    openSearch: () => setIsSearchOpen(true),
    closeSearch: () => setIsSearchOpen(false),
    resetAllLocalData,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore debe utilizarse dentro de StoreProvider');
  return ctx;
}
