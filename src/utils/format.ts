export const FREE_SHIPPING_THRESHOLD = 120;
export const STANDARD_SHIPPING_COST = 7.95;

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function getDiscountPercentage(price: number, originalPrice?: number): number | null {
  if (!originalPrice || originalPrice <= price) return null;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function buildCartItemKey(productId: string, size: string, colorName: string): string {
  return `${productId}::${size}::${colorName.toLowerCase()}`;
}

export function formatDate(isoString: string): string {
  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(isoString));
}
