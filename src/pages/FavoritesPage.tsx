import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/product/ProductCard';

export const FavoritesPage: React.FC = () => {
  const { favorites } = useStore();
  const favoriteProducts = PRODUCTS.filter((p) => favorites.includes(p.id));

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="pb-6 border-b border-neutral-200 mb-10 flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-400">
            Selección personal guardada
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight mt-1">
            Favoritos ({favoriteProducts.length})
          </h1>
        </div>
      </div>

      {favoriteProducts.length === 0 ? (
        <div className="max-w-lg mx-auto py-16 text-center">
          <div className="w-16 h-16 bg-brand-surface mx-auto flex items-center justify-center mb-5">
            <Heart className="w-7 h-7 text-neutral-400" strokeWidth={1.5} />
          </div>
          <h2 className="font-display text-3xl font-bold uppercase tracking-wide">
            Aún no tienes favoritos
          </h2>
          <p className="text-sm text-neutral-500 mt-2">
            Pulsa el icono del corazón en cualquier kimono, judogi o rashguard para
            guardarlo aquí y recuperarlo cuando vuelvas.
          </p>
          <Link
            to="/catalogo"
            className="inline-block mt-7 px-8 py-3.5 bg-brand-black text-white text-xs font-bold uppercase tracking-[0.18em] hover:bg-neutral-800 transition-colors"
          >
            Explorar catálogo
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">
          {favoriteProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
