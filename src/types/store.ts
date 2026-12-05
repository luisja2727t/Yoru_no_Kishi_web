export type Discipline = 'bjj' | 'judo';

export type ProductCategory =
  | 'kimonos-bjj'
  | 'rashguards'
  | 'shorts'
  | 'leggings'
  | 'cinturones-bjj'
  | 'accesorios-bjj'
  | 'judogis'
  | 'cinturones-judo'
  | 'accesorios-judo';

export type AvailabilityStatus = 'disponible' | 'ultimas_unidades' | 'agotado';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  discipline: Discipline;
  category: ProductCategory;
  categoryLabel: string;
  collection?: string;
  sizes: string[];
  colors: ProductColor[];
  availability: AvailabilityStatus;
  stockCount: number;
  isFeatured?: boolean;
  isNew?: boolean;
  isOnSale?: boolean;
  badge?: string;
  specs: ProductSpec[];
  sizeType: 'bjj-gi' | 'nogi' | 'judo-gi' | 'belt' | 'one-size';
}

export interface CartItem {
  key: string; // productId::size::colorName
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  originalPrice?: number;
  size: string;
  color: ProductColor;
  quantity: number;
  discipline: Discipline;
  categoryLabel: string;
}

export interface UserPreferences {
  displayName: string;
  email: string;
  favoriteDiscipline: Discipline | 'ambas';
  preferredGiSize: string;
  preferredNoGiSize: string;
  preferredJudoSize: string;
  newsletterSubscribed: boolean;
}

export interface SimulatedOrder {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  promoCode?: string;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  status: 'confirmado_local';
}

export type SortOption =
  | 'featured'
  | 'newest'
  | 'price-asc'
  | 'price-desc'
  | 'discount';

export interface FilterState {
  discipline: Discipline | 'all';
  category: ProductCategory | 'all' | 'kimonos' | 'accesorios' | 'cinturones';
  size: string | 'all';
  color: string | 'all';
  minPrice: number;
  maxPrice: number;
  onlySale: boolean;
  onlyAvailable: boolean;
  searchQuery: string;
  sortBy: SortOption;
}
