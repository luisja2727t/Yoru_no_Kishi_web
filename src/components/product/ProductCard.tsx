import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../../types/store';
import { useStore } from '../../context/StoreContext';
import { formatPrice, getDiscountPercentage } from '../../utils/format';

interface ProductCardProps {
  product: Product;
  showQuickSizes?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  showQuickSizes = true,
}) => {
  const { addToCart, isFavorite, toggleFavorite } = useStore();
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes.includes('A2')
      ? 'A2'
      : product.sizes.includes('L')
      ? 'L'
      : product.sizes.includes('175 cm')
      ? '175 cm'
      : product.sizes[0]
  );
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const favorite = isFavorite(product.id);
  const discount = getDiscountPercentage(product.price, product.originalPrice);
  const secondaryImage = product.images[1];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const color = product.colors[selectedColorIndex] ?? product.colors[0];
    addToCart(product, selectedSize, color, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col bg-white border border-transparent hover:border-neutral-200 transition-all duration-300">
      {/* Image container */}
      <div className="relative aspect-[4/5] bg-neutral-950 overflow-hidden">
        <Link
          to={`/producto/${product.slug}`}
          className="block w-full h-full relative"
          aria-label={product.name}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className={`w-full h-full object-cover object-center transition-all duration-700 ease-out ${
              secondaryImage
                ? 'group-hover:opacity-0 group-hover:scale-105'
                : 'group-hover:scale-105'
            }`}
          />
          {secondaryImage && (
            <img
              src={secondaryImage}
              alt={`${product.name} — vista alternativa`}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-0 scale-105 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-100"
            />
          )}
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col items-start gap-1.5 pointer-events-none">
          {discount && (
            <span className="bg-brand-crimson text-white text-[10px] font-bold tracking-[0.14em] uppercase px-2 py-0.5">
              -{discount}%
            </span>
          )}
          {product.isNew && !discount && (
            <span className="bg-brand-black text-white text-[10px] font-bold tracking-[0.14em] uppercase px-2 py-0.5">
              {product.badge ?? 'NUEVO'}
            </span>
          )}
          {product.availability === 'ultimas_unidades' && (
            <span className="bg-white/95 text-brand-black text-[10px] font-semibold tracking-[0.1em] uppercase px-2 py-0.5">
              Últimas uds.
            </span>
          )}
        </div>

        {/* Favorite button */}
        <button
          type="button"
          onClick={() => toggleFavorite(product)}
          aria-label={favorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
          className={`absolute top-3 right-3 w-9 h-9 flex items-center justify-center transition-all duration-200 ${
            favorite
              ? 'bg-brand-black text-white'
              : 'bg-white/90 text-brand-black hover:bg-brand-black hover:text-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${favorite ? 'fill-current' : ''}`} />
        </button>

        {/* Discipline Pill */}
        <span className="absolute bottom-3 left-3 bg-black/75 backdrop-blur-sm text-white text-[10px] font-medium tracking-[0.16em] uppercase px-2 py-0.5">
          {product.discipline.toUpperCase()} · {product.categoryLabel}
        </span>
      </div>

      {/* Product Info */}
      <div className="flex flex-col flex-1 pt-4 pb-3 px-1 sm:px-2">
        {/* Colors */}
        {product.colors.length > 0 && (
          <div className="flex items-center gap-1.5 mb-2">
            {product.colors.map((color, idx) => (
              <button
                key={color.name}
                type="button"
                title={color.name}
                aria-label={`Color ${color.name}`}
                onClick={() => setSelectedColorIndex(idx)}
                className={`w-3.5 h-3.5 rounded-full border transition-transform ${
                  selectedColorIndex === idx
                    ? 'border-brand-black ring-1 ring-brand-black ring-offset-1 scale-110'
                    : 'border-neutral-300 hover:scale-110'
                }`}
                style={{ backgroundColor: color.hex }}
              />
            ))}
            <span className="text-[11px] text-neutral-500 ml-1 truncate">
              {product.colors[selectedColorIndex]?.name}
            </span>
          </div>
        )}

        <Link
          to={`/producto/${product.slug}`}
          className="font-display text-lg font-semibold uppercase tracking-wide text-brand-black hover:text-neutral-600 transition-colors leading-snug line-clamp-2"
        >
          {product.name}
        </Link>

        {/* Price */}
        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="text-sm font-semibold text-brand-black">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-neutral-400 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Inline Size Selector */}
        {showQuickSizes && product.sizes.length > 0 && (
          <div className="mt-3 pt-3 border-t border-neutral-100">
            <div className="flex flex-wrap gap-1">
              {product.sizes.slice(0, 6).map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-2 py-1 text-[11px] font-medium border transition-colors ${
                      active
                        ? 'bg-brand-black text-white border-brand-black'
                        : 'bg-white text-neutral-700 border-neutral-200 hover:border-brand-black'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
              {product.sizes.length > 6 && (
                <Link
                  to={`/producto/${product.slug}`}
                  className="px-1.5 py-1 text-[11px] text-neutral-500 hover:text-brand-black"
                >
                  +{product.sizes.length - 6}
                </Link>
              )}
            </div>
          </div>
        )}

        {/* Add to cart CTA */}
        <button
          type="button"
          onClick={handleQuickAdd}
          disabled={product.availability === 'agotado'}
          className={`mt-3 w-full py-2.5 px-3 text-xs font-semibold uppercase tracking-[0.16em] flex items-center justify-center gap-2 transition-all duration-200 ${
            product.availability === 'agotado'
              ? 'bg-neutral-200 text-neutral-500 cursor-not-allowed'
              : justAdded
              ? 'bg-emerald-700 text-white'
              : 'bg-brand-black text-white hover:bg-neutral-800 active:scale-[0.99]'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-3.5 h-3.5" />
              AÑADIDO
            </>
          ) : product.availability === 'agotado' ? (
            'AGOTADO'
          ) : (
            <>
              <ShoppingBag className="w-3.5 h-3.5" />
              AÑADIR AL CARRITO
            </>
          )}
        </button>
      </div>
    </article>
  );
};
