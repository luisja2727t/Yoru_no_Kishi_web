import { useMemo } from 'react';
import { FilterState, Product } from '../types/store';
import { getDiscountPercentage } from '../utils/format';

export const DEFAULT_FILTERS: FilterState = {
  discipline: 'all',
  category: 'all',
  size: 'all',
  color: 'all',
  minPrice: 0,
  maxPrice: 250,
  onlySale: false,
  onlyAvailable: false,
  searchQuery: '',
  sortBy: 'featured',
};

export function useProductFilters(products: Product[], filters: FilterState) {
  const filteredProducts = useMemo(() => {
    const query = filters.searchQuery.trim().toLowerCase();

    const matches = products.filter((product) => {
      if (filters.discipline !== 'all' && product.discipline !== filters.discipline) {
        return false;
      }

      if (filters.category !== 'all') {
        if (filters.category === 'kimonos') {
          if (product.category !== 'kimonos-bjj' && product.category !== 'judogis') {
            return false;
          }
        } else if (filters.category === 'accesorios') {
          if (
            product.category !== 'accesorios-bjj' &&
            product.category !== 'accesorios-judo'
          ) {
            return false;
          }
        } else if (filters.category === 'cinturones') {
          if (
            product.category !== 'cinturones-bjj' &&
            product.category !== 'cinturones-judo'
          ) {
            return false;
          }
        } else if (product.category !== filters.category) {
          return false;
        }
      }

      if (filters.size !== 'all' && !product.sizes.includes(filters.size)) {
        return false;
      }

      if (
        filters.color !== 'all' &&
        !product.colors.some((c) => c.name.toLowerCase() === filters.color.toLowerCase())
      ) {
        return false;
      }

      if (product.price < filters.minPrice || product.price > filters.maxPrice) {
        return false;
      }

      if (filters.onlySale && !product.isOnSale && !product.originalPrice) {
        return false;
      }

      if (filters.onlyAvailable && product.availability === 'agotado') {
        return false;
      }

      if (query) {
        const haystack = [
          product.name,
          product.subtitle,
          product.description,
          product.categoryLabel,
          product.collection ?? '',
          product.discipline,
          ...product.colors.map((c) => c.name),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });

    const sorted = [...matches];
    switch (filters.sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
        break;
      case 'discount':
        sorted.sort(
          (a, b) =>
            (getDiscountPercentage(b.price, b.originalPrice) ?? 0) -
            (getDiscountPercentage(a.price, a.originalPrice) ?? 0)
        );
        break;
      case 'featured':
      default:
        sorted.sort(
          (a, b) =>
            Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)) ||
            Number(Boolean(b.isNew)) - Number(Boolean(a.isNew))
        );
        break;
    }

    return sorted;
  }, [products, filters]);

  const availableSizes = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (filters.discipline === 'all' || p.discipline === filters.discipline) {
        p.sizes.forEach((s) => set.add(s));
      }
    });
    return Array.from(set);
  }, [products, filters.discipline]);

  const availableColors = useMemo(() => {
    const map = new Map<string, string>();
    products.forEach((p) => {
      if (filters.discipline === 'all' || p.discipline === filters.discipline) {
        p.colors.forEach((c) => {
          if (!map.has(c.name)) map.set(c.name, c.hex);
        });
      }
    });
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, [products, filters.discipline]);

  return { filteredProducts, availableSizes, availableColors };
}
