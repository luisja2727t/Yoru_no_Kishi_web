import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  RefreshCw,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { getProductBySlug, getRelatedProducts } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatPrice, getDiscountPercentage } from '../utils/format';
import { ProductCard } from '../components/product/ProductCard';
import { SizeGuideModal } from '../components/product/SizeGuideModal';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;

  const { addToCart, isFavorite, toggleFavorite, trackProductView, openCart } = useStore();

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<'specs' | 'shipping' | 'care' | null>('specs');
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (!product) return;
    setActiveImage(0);
    setSelectedColorIdx(0);
    setQuantity(1);
    setSizeError(false);
    setSelectedSize(product.sizes.length === 1 ? product.sizes[0] : '');
    trackProductView(product.id);
  }, [product, trackProductView]);

  if (!product) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-4xl font-bold uppercase">Producto no encontrado</h1>
        <p className="text-sm text-neutral-500 mt-3">
          El artículo que buscas no existe o ha sido retirado del catálogo actual.
        </p>
        <Link
          to="/catalogo"
          className="inline-block mt-7 px-8 py-3.5 bg-brand-black text-white text-xs font-bold uppercase tracking-[0.18em]"
        >
          Volver al catálogo
        </Link>
      </div>
    );
  }

  const discount = getDiscountPercentage(product.price, product.originalPrice);
  const favorite = isFavorite(product.id);
  const related = getRelatedProducts(product, 4);
  const selectedColor = product.colors[selectedColorIdx] ?? product.colors[0];

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addToCart(product, selectedSize, selectedColor, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
    openCart();
  };

  return (
    <div className="bg-white">
      {/* Breadcrumbs */}
      <div className="border-b border-neutral-200 bg-brand-surface">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 text-[11px] uppercase tracking-[0.16em] text-neutral-500 flex flex-wrap items-center gap-2">
          <Link to="/" className="hover:text-brand-black">
            Inicio
          </Link>
          <span>/</span>
          <Link to={`/catalogo/${product.discipline}`} className="hover:text-brand-black">
            {product.discipline.toUpperCase()}
          </Link>
          <span>/</span>
          <Link
            to={`/catalogo/${product.discipline}?categoria=${product.category}`}
            className="hover:text-brand-black"
          >
            {product.categoryLabel}
          </Link>
          <span>/</span>
          <span className="text-brand-black font-semibold truncate">{product.name}</span>
        </div>
      </div>

      {/* Main Product Section */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14">
          {/* Left: Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/5] bg-neutral-950 overflow-hidden group">
              <img
                src={product.images[activeImage]}
                alt={`${product.name} — vista ${activeImage + 1}`}
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                {discount && (
                  <span className="bg-brand-crimson text-white text-xs font-bold tracking-[0.16em] uppercase px-3 py-1">
                    -{discount}% OFERTA
                  </span>
                )}
                {product.isNew && (
                  <span className="bg-brand-black text-white text-xs font-bold tracking-[0.16em] uppercase px-3 py-1">
                    {product.badge ?? 'NUEVO'}
                  </span>
                )}
              </div>

              {/* Gallery Prev/Next */}
              {product.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImage(
                        (prev) => (prev - 1 + product.images.length) % product.images.length
                      )
                    }
                    aria-label="Imagen anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 text-brand-black flex items-center justify-center hover:bg-brand-black hover:text-white transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImage((prev) => (prev + 1) % product.images.length)
                    }
                    aria-label="Imagen siguiente"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 text-brand-black flex items-center justify-center hover:bg-brand-black hover:text-white transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={`aspect-[4/5] bg-neutral-950 overflow-hidden border-2 transition-all ${
                      activeImage === idx
                        ? 'border-brand-black opacity-100'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} miniatura ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Purchase Panel */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24 space-y-6">
              {/* Meta & Title */}
              <div>
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                  <span>
                    {product.discipline.toUpperCase()} · {product.collection ?? product.categoryLabel}
                  </span>
                  <span>SKU: {product.sku}</span>
                </div>
                <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-brand-black mt-2 leading-[0.98]">
                  {product.name}
                </h1>
                <p className="text-sm text-neutral-500 mt-1.5">{product.subtitle}</p>
              </div>

              {/* Price & Availability */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-neutral-200">
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl font-bold text-brand-black">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-base text-neutral-400 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>

                {/* Availability status */}
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      product.availability === 'disponible'
                        ? 'bg-emerald-500'
                        : product.availability === 'ultimas_unidades'
                        ? 'bg-amber-500'
                        : 'bg-red-500'
                    }`}
                  />
                  {product.availability === 'disponible' && (
                    <span className="text-emerald-700">En stock ({product.stockCount} uds.)</span>
                  )}
                  {product.availability === 'ultimas_unidades' && (
                    <span className="text-amber-700">
                      Últimas unidades ({product.stockCount} disponibles)
                    </span>
                  )}
                  {product.availability === 'agotado' && (
                    <span className="text-brand-crimson">Agotado temporalmente</span>
                  )}
                </div>
              </div>

              {/* Color Selector */}
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-black mb-2.5">
                  Color: <span className="font-normal text-neutral-600">{selectedColor?.name}</span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.colors.map((color, idx) => (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColorIdx(idx)}
                      className={`inline-flex items-center gap-2 px-3 py-2 border text-xs font-medium transition-colors ${
                        selectedColorIdx === idx
                          ? 'border-brand-black bg-brand-surface text-brand-black'
                          : 'border-neutral-200 text-neutral-600 hover:border-neutral-400'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-neutral-300"
                        style={{ backgroundColor: color.hex }}
                      />
                      {color.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-black">
                    Seleccionar talla{' '}
                    {selectedSize && (
                      <span className="font-normal text-neutral-600">— {selectedSize}</span>
                    )}
                  </p>
                  {product.sizeType !== 'one-size' && (
                    <button
                      type="button"
                      onClick={() => setSizeGuideOpen(true)}
                      className="inline-flex items-center gap-1.5 text-xs text-neutral-600 hover:text-brand-black underline"
                    >
                      <Ruler className="w-3.5 h-3.5" />
                      Guía de tallas
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => {
                          setSelectedSize(size);
                          setSizeError(false);
                        }}
                        className={`py-2.5 px-2 text-xs font-semibold border transition-all ${
                          active
                            ? 'bg-brand-black text-white border-brand-black'
                            : 'bg-white text-brand-black border-neutral-300 hover:border-brand-black'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>

                {sizeError && (
                  <p className="text-xs text-brand-crimson font-medium mt-2">
                    Por favor, selecciona una talla antes de añadir al carrito.
                  </p>
                )}
              </div>

              {/* Quantity & CTA */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                {/* Quantity */}
                <div className="inline-flex items-center justify-between border border-neutral-300 sm:w-32">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-11 h-12 flex items-center justify-center text-brand-black hover:bg-neutral-100"
                    aria-label="Disminuir cantidad"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-sm font-bold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    className="w-11 h-12 flex items-center justify-center text-brand-black hover:bg-neutral-100"
                    aria-label="Aumentar cantidad"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={product.availability === 'agotado'}
                  className={`flex-1 h-12 px-6 text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2.5 transition-all ${
                    product.availability === 'agotado'
                      ? 'bg-neutral-200 text-neutral-500 cursor-not-allowed'
                      : addedFeedback
                      ? 'bg-emerald-700 text-white'
                      : 'bg-brand-black text-white hover:bg-neutral-800'
                  }`}
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-4 h-4" />
                      AÑADIDO AL CARRITO
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      AÑADIR AL CARRITO
                    </>
                  )}
                </button>

                {/* Favorite */}
                <button
                  type="button"
                  onClick={() => toggleFavorite(product)}
                  aria-label={favorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}
                  className={`h-12 w-full sm:w-12 border flex items-center justify-center transition-colors ${
                    favorite
                      ? 'bg-brand-black text-white border-brand-black'
                      : 'border-neutral-300 text-brand-black hover:border-brand-black'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${favorite ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Description */}
              <p className="text-sm text-neutral-600 leading-relaxed pt-2">
                {product.description}
              </p>

              {/* Micro Value Props */}
              <div className="grid grid-cols-3 gap-3 py-4 border-y border-neutral-200 text-center">
                <div className="space-y-1">
                  <Truck className="w-4 h-4 mx-auto text-brand-black" />
                  <p className="text-[11px] font-medium text-neutral-600">Envío gratis +120€</p>
                </div>
                <div className="space-y-1">
                  <RefreshCw className="w-4 h-4 mx-auto text-brand-black" />
                  <p className="text-[11px] font-medium text-neutral-600">Cambios 30 días</p>
                </div>
                <div className="space-y-1">
                  <ShieldCheck className="w-4 h-4 mx-auto text-brand-black" />
                  <p className="text-[11px] font-medium text-neutral-600">Garantía Yoru</p>
                </div>
              </div>

              {/* Technical Accordions */}
              <div className="divide-y divide-neutral-200 border-b border-neutral-200">
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAccordion(openAccordion === 'specs' ? null : 'specs')
                    }
                    className="w-full py-4 flex items-center justify-between text-xs font-bold uppercase tracking-[0.18em]"
                  >
                    <span>Especificaciones Técnicas</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        openAccordion === 'specs' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openAccordion === 'specs' && (
                    <dl className="pb-4 space-y-2 text-sm">
                      {product.specs.map((spec) => (
                        <div
                          key={spec.label}
                          className="flex justify-between gap-4 py-1 border-b border-neutral-100 last:border-0"
                        >
                          <dt className="text-neutral-500 font-medium">{spec.label}</dt>
                          <dd className="text-brand-black text-right">{spec.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAccordion(openAccordion === 'care' ? null : 'care')
                    }
                    className="w-full py-4 flex items-center justify-between text-xs font-bold uppercase tracking-[0.18em]"
                  >
                    <span>Cuidado y Lavado</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        openAccordion === 'care' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openAccordion === 'care' && (
                    <ul className="pb-4 space-y-1.5 text-sm text-neutral-600 list-disc pl-5">
                      <li>Lavar siempre en agua fría (máximo 30°C) del revés.</li>
                      <li>No utilizar lejía ni suavizantes que dañen las fibras técnicas.</li>
                      <li>Secar al aire libre a la sombra; evitar secadora para prevenir encogimiento.</li>
                    </ul>
                  )}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAccordion(openAccordion === 'shipping' ? null : 'shipping')
                    }
                    className="w-full py-4 flex items-center justify-between text-xs font-bold uppercase tracking-[0.18em]"
                  >
                    <span>Envíos y Devoluciones</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        openAccordion === 'shipping' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openAccordion === 'shipping' && (
                    <p className="pb-4 text-sm text-neutral-600 leading-relaxed">
                      Envíos a toda España y Unión Europea en 24–48 horas laborables. Gratis
                      en pedidos superiores a 120€. Dispones de 30 días naturales para
                      cambios de talla o devolución sin coste si la prenda está sin lavar y
                      con sus etiquetas originales.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="bg-brand-surface border-t border-neutral-200 py-16">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight mb-8">
              Productos Relacionados
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <SizeGuideModal
        isOpen={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        defaultTab={
          product.sizeType === 'judo-gi'
            ? 'judo-gi'
            : product.sizeType === 'nogi'
            ? 'nogi'
            : 'bjj-gi'
        }
      />
    </div>
  );
};
