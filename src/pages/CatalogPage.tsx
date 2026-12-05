import React, { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { DEFAULT_FILTERS, useProductFilters } from '../hooks/useProductFilters';
import { Discipline, FilterState, SortOption } from '../types/store';
import { ProductCard } from '../components/product/ProductCard';
import { formatPrice } from '../utils/format';

const CATEGORY_OPTIONS: { value: FilterState['category']; label: string; discipline?: Discipline }[] = [
  { value: 'all', label: 'Todas las categorías' },
  { value: 'kimonos-bjj', label: 'Kimonos de BJJ', discipline: 'bjj' },
  { value: 'rashguards', label: 'Rashguards', discipline: 'bjj' },
  { value: 'shorts', label: 'Shorts de Grappling', discipline: 'bjj' },
  { value: 'leggings', label: 'Leggings / Spats', discipline: 'bjj' },
  { value: 'cinturones-bjj', label: 'Cinturones BJJ', discipline: 'bjj' },
  { value: 'accesorios-bjj', label: 'Accesorios BJJ', discipline: 'bjj' },
  { value: 'judogis', label: 'Judogis', discipline: 'judo' },
  { value: 'cinturones-judo', label: 'Cinturones de Judo', discipline: 'judo' },
  { value: 'accesorios-judo', label: 'Accesorios de Judo', discipline: 'judo' },
];

export const CatalogPage: React.FC = () => {
  const { discipline: disciplineParam } = useParams<{ discipline?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const [filters, setFilters] = useState<FilterState>(() => {
    const initialDiscipline: FilterState['discipline'] =
      disciplineParam === 'bjj' || disciplineParam === 'judo' ? disciplineParam : 'all';
    const catParam = (searchParams.get('categoria') as FilterState['category']) || 'all';
    const onlySale = searchParams.get('ofertas') === 'true';
    const q = searchParams.get('q') || '';
    const sortParam = (searchParams.get('orden') as SortOption) || 'featured';

    return {
      ...DEFAULT_FILTERS,
      discipline: initialDiscipline,
      category: catParam,
      onlySale,
      searchQuery: q,
      sortBy: sortParam,
    };
  });

  // Sync when route or URL search params change (e.g. clicking navbar links)
  useEffect(() => {
    setIsTransitioning(true);
    const nextDiscipline: FilterState['discipline'] =
      disciplineParam === 'bjj' || disciplineParam === 'judo' ? disciplineParam : 'all';
    const catParam = (searchParams.get('categoria') as FilterState['category']) || 'all';
    const onlySale = searchParams.get('ofertas') === 'true';
    const q = searchParams.get('q') || '';
    const sortParam = (searchParams.get('orden') as SortOption) || 'featured';

    setFilters((prev) => ({
      ...DEFAULT_FILTERS,
      discipline: nextDiscipline,
      category: catParam,
      onlySale,
      searchQuery: q,
      sortBy: sortParam,
      // Keep price/size/color cleared on top-level navigation switch
      maxPrice: prev.maxPrice,
    }));

    const t = window.setTimeout(() => setIsTransitioning(false), 180);
    return () => window.clearTimeout(t);
  }, [disciplineParam, searchParams]);

  const { filteredProducts, availableSizes, availableColors } = useProductFilters(
    PRODUCTS,
    filters
  );

  const visibleCategories = CATEGORY_OPTIONS.filter(
    (c) => !c.discipline || filters.discipline === 'all' || c.discipline === filters.discipline
  );

  const resetAllFilters = () => {
    setFilters({
      ...DEFAULT_FILTERS,
      discipline:
        disciplineParam === 'bjj' || disciplineParam === 'judo' ? disciplineParam : 'all',
    });
    if (searchParams.toString()) {
      setSearchParams({});
    }
  };

  const activeFilterCount =
    (filters.category !== 'all' ? 1 : 0) +
    (filters.size !== 'all' ? 1 : 0) +
    (filters.color !== 'all' ? 1 : 0) +
    (filters.maxPrice < 250 ? 1 : 0) +
    (filters.onlySale ? 1 : 0) +
    (filters.onlyAvailable ? 1 : 0) +
    (filters.searchQuery ? 1 : 0);

  const pageTitle = (() => {
    if (filters.onlySale) return 'Ofertas & Promociones';
    if (filters.searchQuery) return `Resultados: "${filters.searchQuery}"`;
    if (filters.category === 'kimonos') return 'Gis & Kimonos';
    if (filters.category === 'rashguards') return 'Rashguards No-Gi';
    if (filters.category === 'accesorios') return 'Accesorios & Ropa Técnica';
    if (filters.discipline === 'bjj') return 'Brazilian Jiu-Jitsu (BJJ)';
    if (filters.discipline === 'judo') return 'Judo Competición & Randori';
    return 'Catálogo Completo';
  })();

  const filterSidebarContent = (
    <div className="space-y-7">
      {/* Disciplina */}
      <div>
        <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-black mb-3">
          Disciplina
        </h3>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { value: 'all' as const, label: 'Todas' },
            { value: 'bjj' as const, label: 'BJJ' },
            { value: 'judo' as const, label: 'Judo' },
          ].map((d) => (
            <button
              key={d.value}
              type="button"
              onClick={() =>
                setFilters((prev) => ({
                  ...prev,
                  discipline: d.value,
                  category: 'all',
                  size: 'all',
                }))
              }
              className={`py-2 text-xs font-semibold uppercase tracking-wider border transition-colors ${
                filters.discipline === d.value
                  ? 'bg-brand-black text-white border-brand-black'
                  : 'bg-white text-neutral-700 border-neutral-200 hover:border-brand-black'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Categoría */}
      <div>
        <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-black mb-3">
          Categoría
        </h3>
        <ul className="space-y-1">
          {visibleCategories.map((cat) => {
            const active = filters.category === cat.value;
            return (
              <li key={cat.value}>
                <button
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, category: cat.value }))}
                  className={`w-full text-left px-2.5 py-1.5 text-sm transition-colors flex items-center justify-between ${
                    active
                      ? 'bg-brand-black text-white font-medium'
                      : 'text-neutral-600 hover:bg-brand-surface hover:text-brand-black'
                  }`}
                >
                  <span>{cat.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Talla */}
      <div>
        <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-black mb-3">
          Talla
        </h3>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setFilters((prev) => ({ ...prev, size: 'all' }))}
            className={`px-2.5 py-1.5 text-xs font-medium border transition-colors ${
              filters.size === 'all'
                ? 'bg-brand-black text-white border-brand-black'
                : 'border-neutral-200 text-neutral-700 hover:border-brand-black'
            }`}
          >
            Todas
          </button>
          {availableSizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() =>
                setFilters((prev) => ({
                  ...prev,
                  size: prev.size === size ? 'all' : size,
                }))
              }
              className={`px-2.5 py-1.5 text-xs font-medium border transition-colors ${
                filters.size === size
                  ? 'bg-brand-black text-white border-brand-black'
                  : 'border-neutral-200 text-neutral-700 hover:border-brand-black'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Color */}
      <div>
        <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-black mb-3">
          Color
        </h3>
        <div className="flex flex-wrap gap-2">
          {availableColors.map((c) => {
            const active = filters.color === c.name;
            return (
              <button
                key={c.name}
                type="button"
                title={c.name}
                onClick={() =>
                  setFilters((prev) => ({
                    ...prev,
                    color: prev.color === c.name ? 'all' : c.name,
                  }))
                }
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs border transition-colors ${
                  active
                    ? 'border-brand-black bg-brand-black text-white'
                    : 'border-neutral-200 text-neutral-700 hover:border-brand-black'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full border border-neutral-300 shrink-0"
                  style={{ backgroundColor: c.hex }}
                />
                <span>{c.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Precio */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-black">
            Precio máximo
          </h3>
          <span className="text-xs font-semibold text-brand-black">
            {formatPrice(filters.maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={25}
          max={250}
          step={5}
          value={filters.maxPrice}
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, maxPrice: Number(e.target.value) }))
          }
          className="w-full accent-brand-black cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-neutral-400 mt-1">
          <span>25€</span>
          <span>125€</span>
          <span>250€</span>
        </div>
      </div>

      {/* Switches */}
      <div className="space-y-2.5 pt-2 border-t border-neutral-200">
        <label className="flex items-center gap-2.5 text-sm text-neutral-700 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={filters.onlySale}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, onlySale: e.target.checked }))
            }
            className="w-4 h-4 accent-brand-black"
          />
          <span>Solo productos en oferta</span>
        </label>
        <label className="flex items-center gap-2.5 text-sm text-neutral-700 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={filters.onlyAvailable}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, onlyAvailable: e.target.checked }))
            }
            className="w-4 h-4 accent-brand-black"
          />
          <span>Solo disponibles en stock</span>
        </label>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetAllFilters}
          className="w-full py-2.5 border border-brand-black text-xs font-bold uppercase tracking-[0.16em] text-brand-black hover:bg-brand-black hover:text-white transition-colors"
        >
          Limpiar filtros ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div>
      {/* Editorial Banner Header */}
      <div className="bg-brand-black text-white border-b border-neutral-800">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <nav className="text-[11px] uppercase tracking-[0.18em] text-neutral-400 mb-3 flex items-center gap-2">
            <Link to="/" className="hover:text-white">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-white">{pageTitle}</span>
          </nav>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight">
                {pageTitle}
              </h1>
              <p className="text-sm text-neutral-400 mt-2 max-w-2xl">
                {filters.discipline === 'judo'
                  ? 'Judogis de competición de 750 GSM, cinturones master de 12 costuras y accesorios pensados para la intensidad del randori.'
                  : filters.discipline === 'bjj'
                  ? 'Kimonos Pearl Weave homologados IBJJF, rashguards sublimados, shorts de grappling y leggings técnicos de la firma Yoru no Kishill.'
                  : 'Descubre toda la colección técnica de Yoru no Kishill para Brazilian Jiu-Jitsu y Judo.'}
              </p>
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'producto' : 'productos'}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-neutral-200">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 border border-brand-black text-xs font-bold uppercase tracking-[0.15em]"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filtros {activeFilterCount > 0 && `(${activeFilterCount})`}
            </button>

            {/* Active Filter Chips */}
            <div className="hidden sm:flex flex-wrap items-center gap-2">
              {filters.searchQuery && (
                <button
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))}
                  className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-black text-white text-xs"
                >
                  Búsqueda: {filters.searchQuery}
                  <X className="w-3 h-3" />
                </button>
              )}
              {filters.size !== 'all' && (
                <button
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, size: 'all' }))}
                  className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-surface border border-neutral-300 text-xs"
                >
                  Talla: {filters.size}
                  <X className="w-3 h-3" />
                </button>
              )}
              {filters.color !== 'all' && (
                <button
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, color: 'all' }))}
                  className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-surface border border-neutral-300 text-xs"
                >
                  Color: {filters.color}
                  <X className="w-3 h-3" />
                </button>
              )}
              {filters.onlySale && (
                <button
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, onlySale: false }))}
                  className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-crimson text-white text-xs"
                >
                  En oferta
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {/* Sort dropdown */}
          <div className="flex items-center gap-2.5 ml-auto">
            <label
              htmlFor="catalog-sort"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500"
            >
              Ordenar:
            </label>
            <select
              id="catalog-sort"
              value={filters.sortBy}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, sortBy: e.target.value as SortOption }))
              }
              className="border border-neutral-300 bg-white px-3 py-2 text-xs font-medium text-brand-black focus:outline-none focus:border-brand-black"
            >
              <option value="featured">Destacados</option>
              <option value="newest">Novedades</option>
              <option value="price-asc">Precio: menor a mayor</option>
              <option value="price-desc">Precio: mayor a menor</option>
              <option value="discount">Mayor descuento</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24">{filterSidebarContent}</div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {isTransitioning ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="aspect-[4/5] bg-neutral-200" />
                    <div className="h-4 bg-neutral-200 mt-4 w-3/4" />
                    <div className="h-3 bg-neutral-200 mt-2 w-1/3" />
                  </div>
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="border border-neutral-200 bg-brand-surface py-16 px-6 text-center">
                <h2 className="font-display text-3xl font-bold uppercase tracking-wide">
                  Sin resultados con los filtros actuales
                </h2>
                <p className="text-sm text-neutral-500 mt-2 max-w-md mx-auto">
                  Prueba a ampliar el rango de precio, cambiar la talla seleccionada o
                  limpiar los filtros para ver todo nuestro equipamiento.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-6 px-7 py-3 bg-brand-black text-white text-xs font-bold uppercase tracking-[0.18em] hover:bg-neutral-800 transition-colors"
                >
                  Restablecer filtros
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-5 gap-y-10">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Filtros del catálogo"
        >
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative w-full max-w-sm bg-white h-full flex flex-col shadow-2xl animate-slide-in-left">
            <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold uppercase tracking-wider">
                Filtrar catálogo
              </h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1.5 text-neutral-500 hover:text-brand-black"
                aria-label="Cerrar filtros"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{filterSidebarContent}</div>
            <div className="p-4 border-t border-neutral-200 bg-brand-surface">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full py-3 bg-brand-black text-white text-xs font-bold uppercase tracking-[0.18em]"
              >
                Ver {filteredProducts.length} resultados
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
