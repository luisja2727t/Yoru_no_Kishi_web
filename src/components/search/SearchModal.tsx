import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Clock, Search, X } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/format';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, closeSearch, recentSearches, addRecentSearch, clearRecentSearches } =
    useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) closeSearch();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, closeSearch]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.filter((p) => p.isFeatured).slice(0, 6);
    return PRODUCTS.filter((p) =>
      [p.name, p.subtitle, p.categoryLabel, p.discipline, p.collection ?? '']
        .join(' ')
        .toLowerCase()
        .includes(q)
    ).slice(0, 6);
  }, [query]);

  if (!isSearchOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    addRecentSearch(query);
    closeSearch();
    navigate(`/catalogo?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-10 sm:pt-20 px-4"
      onClick={closeSearch}
      role="dialog"
      aria-modal="true"
      aria-label="Buscador de productos"
    >
      <div
        className="bg-white w-full max-w-3xl shadow-2xl border border-neutral-200 overflow-hidden animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 px-6 py-4 border-b border-neutral-200"
        >
          <Search className="w-5 h-5 text-neutral-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar kimonos BJJ, judogis 750 GSM, rashguards Oni, cinturones..."
            className="flex-1 text-base text-brand-black placeholder:text-neutral-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs text-neutral-500 hover:text-brand-black uppercase tracking-wider"
            >
              Limpiar
            </button>
          )}
          <button
            type="button"
            onClick={closeSearch}
            className="p-1.5 text-neutral-500 hover:text-brand-black"
            aria-label="Cerrar búsqueda"
          >
            <X className="w-5 h-5" />
          </button>
        </form>

        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-6">
          {/* Recent Searches */}
          {!query && recentSearches.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-400">
                  Búsquedas recientes
                </p>
                <button
                  type="button"
                  onClick={clearRecentSearches}
                  className="text-[11px] text-neutral-500 hover:text-brand-black underline"
                >
                  Borrar
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-brand-surface text-xs text-neutral-700 hover:bg-brand-black hover:text-white transition-colors"
                  >
                    <Clock className="w-3 h-3" />
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quick suggestions */}
          {!query && (
            <div className="flex flex-wrap gap-2">
              {['Kimono BJJ', 'Judogi 750', 'Rashguard Oni', 'Jade Ronin', 'Shorts', 'Cinturón'].map(
                (tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setQuery(tag)}
                    className="px-3 py-1 border border-neutral-200 text-xs text-neutral-700 hover:border-brand-black hover:text-brand-black transition-colors"
                  >
                    {tag}
                  </button>
                )
              )}
            </div>
          )}

          {/* Product Results */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-400">
                {query ? `Resultados para "${query}"` : 'Productos destacados'}
              </p>
              {query && results.length > 0 && (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-brand-black hover:underline"
                >
                  Ver todos <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {results.length === 0 ? (
              <div className="py-10 text-center">
                <p className="text-sm text-neutral-600">
                  No encontramos productos para <strong>"{query}"</strong>.
                </p>
                <p className="text-xs text-neutral-400 mt-1">
                  Prueba con términos como "Kimono", "Judogi", "Oni", "Spats" o "Cinturón".
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {results.map((product) => (
                  <Link
                    key={product.id}
                    to={`/producto/${product.slug}`}
                    onClick={() => {
                      if (query.trim()) addRecentSearch(query);
                      closeSearch();
                    }}
                    className="flex items-center gap-3.5 p-2 hover:bg-brand-surface transition-colors border border-transparent hover:border-neutral-200"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-14 h-16 object-cover bg-neutral-950 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] uppercase tracking-[0.15em] text-neutral-400">
                        {product.discipline.toUpperCase()} · {product.categoryLabel}
                      </p>
                      <p className="font-display text-base font-semibold uppercase truncate text-brand-black">
                        {product.name}
                      </p>
                      <p className="text-xs font-semibold text-brand-black mt-0.5">
                        {formatPrice(product.price)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
