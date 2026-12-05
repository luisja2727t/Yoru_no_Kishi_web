import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';

interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaTo: string;
  secondaryLabel: string;
  secondaryTo: string;
  image: string;
  objectPosition: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'obsidian-gi',
    eyebrow: 'COLECCIÓN COMPETICIÓN 2026 · BJJ & JUDO',
    title: 'DISCIPLINA FORJADA EN LA SOMBRA',
    subtitle:
      'Kimonos Pearl Weave de 450 GSM y Judogis de 750 GSM diseñados para resistir el combate más exigente. Estética minimalista, ingeniería marcial.',
    ctaLabel: 'COMPRAR AHORA',
    ctaTo: '/catalogo',
    secondaryLabel: 'VER KIMONO OBSIDIAN',
    secondaryTo: '/producto/kimono-bjj-obsidian-oni-pro-450',
    image: '/images/editorial/obsidian-gi-hero.jpg',
    objectPosition: 'object-center',
  },
  {
    id: 'oni-nogi',
    eyebrow: 'NO-GI PERFORMANCE · SERIE ONI CRIMSON',
    title: 'PRECISIÓN SIN LÍMITES EN EL TATAMI',
    subtitle:
      'Rashguards de compresión 4-Way Stretch, shorts sin bolsillos homologados IBJJF y spats técnicos con gráficos sublimados permanentes.',
    ctaLabel: 'COMPRAR AHORA',
    ctaTo: '/catalogo?categoria=rashguards',
    secondaryLabel: 'EXPLORAR NO-GI',
    secondaryTo: '/catalogo/bjj',
    image: '/images/editorial/oni-nogi-hero.jpg',
    objectPosition: 'object-center',
  },
  {
    id: 'jade-ronin',
    eyebrow: 'EDICIÓN LIMITADA · JADE RONIN COLLAB',
    title: 'ESPÍRITU RONIN. CALIDAD SIN CONCESIONES.',
    subtitle:
      'Algodón Pearl Weave 425 GSM en verde jade táctico con bordados en hilo dorado mate y parches tejidos de alta definición.',
    ctaLabel: 'COMPRAR AHORA',
    ctaTo: '/producto/kimono-bjj-jade-ronin-collab',
    secondaryLabel: 'VER TODOS LOS GIS',
    secondaryTo: '/catalogo?categoria=kimonos',
    image: '/images/editorial/jade-ronin-banner.jpg',
    objectPosition: 'object-top',
  },
];

const FEATURED_CATEGORIES = [
  {
    name: 'BJJ',
    subtitle: 'Kimonos, No-Gi y Cinturones',
    image: '/images/products/obsidian-gi-front.jpg',
    to: '/catalogo/bjj',
    span: 'lg:col-span-2 lg:row-span-2',
  },
  {
    name: 'Judo',
    subtitle: 'Judogis 750 GSM & Randori',
    image: '/images/products/judogi-white.jpg',
    to: '/catalogo/judo',
    span: '',
  },
  {
    name: 'Kimonos',
    subtitle: 'Pearl Weave & Grano de Arroz',
    image: '/images/products/jade-ronin-studio.jpg',
    to: '/catalogo?categoria=kimonos',
    span: '',
  },
  {
    name: 'Rashguards',
    subtitle: 'Compresión Técnica 4-Way',
    image: '/images/products/golden-oni-set.jpg',
    to: '/catalogo?categoria=rashguards',
    span: '',
  },
  {
    name: 'Accesorios',
    subtitle: 'Mochilas 45L, Hoodies y Tape',
    image: '/images/products/bag-accessories.jpg',
    to: '/catalogo?categoria=accesorios',
    span: '',
  },
];

export const HomePage: React.FC = () => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [featuredTab, setFeaturedTab] = useState<'all' | 'bjj' | 'judo'>('all');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIndex];

  const featuredProducts = PRODUCTS.filter((p) => {
    if (featuredTab !== 'all' && p.discipline !== featuredTab) return false;
    return p.isFeatured || p.isOnSale;
  }).slice(0, 8);

  const newCollectionProducts = PRODUCTS.filter((p) => p.isNew).slice(0, 4);

  return (
    <div>
      {/* 1. HERO PRINCIPAL */}
      <section className="relative bg-brand-black text-white overflow-hidden">
        <div className="relative h-[78vh] min-h-[540px] max-h-[820px] w-full">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                idx === slideIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className={`w-full h-full object-cover ${slide.objectPosition} opacity-75`}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/25" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
            </div>
          ))}

          {/* Hero Content */}
          <div className="relative z-20 h-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
            <div className="max-w-2xl animate-fade-in-up" key={currentSlide.id}>
              <p className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-neutral-300 mb-4">
                <span className="w-6 h-[2px] bg-brand-crimson" />
                {currentSlide.eyebrow}
              </p>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight leading-[0.95] text-white">
                {currentSlide.title}
              </h1>
              <p className="mt-5 text-sm sm:text-base text-neutral-300 max-w-xl leading-relaxed">
                {currentSlide.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to={currentSlide.ctaTo}
                  className="px-8 py-4 bg-white text-brand-black text-xs font-bold uppercase tracking-[0.2em] hover:bg-neutral-200 transition-all inline-flex items-center gap-2.5"
                >
                  {currentSlide.ctaLabel}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to={currentSlide.secondaryTo}
                  className="px-7 py-4 border border-white/40 text-white text-xs font-semibold uppercase tracking-[0.2em] hover:bg-white/10 hover:border-white transition-all"
                >
                  {currentSlide.secondaryLabel}
                </Link>
              </div>
            </div>
          </div>

          {/* Slide Controls */}
          <div className="absolute bottom-6 left-0 right-0 z-20">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    aria-label={`Ver campaña ${idx + 1}`}
                    className={`h-1 transition-all duration-300 ${
                      idx === slideIndex ? 'w-10 bg-white' : 'w-4 bg-white/35 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                  aria-label="Campaña anterior"
                  className="w-10 h-10 border border-white/25 bg-black/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white hover:text-brand-black transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                  aria-label="Siguiente campaña"
                  className="w-10 h-10 border border-white/25 bg-black/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white hover:text-brand-black transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST & QUALITY BAR */}
      <section className="border-b border-neutral-200 bg-brand-surface">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Award,
              title: 'Normativa IBJJF & IJF',
              text: 'Corte y gramajes de competición',
            },
            {
              icon: ShieldCheck,
              title: 'Tejidos de Élite',
              text: 'Pearl Weave 450 GSM & Judo 750 GSM',
            },
            {
              icon: Truck,
              title: 'Envío 24/48h Europa',
              text: 'Gratis en pedidos superiores a 120€',
            },
            {
              icon: RefreshCw,
              title: 'Cambios sin fricción',
              text: '30 días en tallas y devoluciones',
            },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-3">
              <Icon className="w-5 h-5 text-brand-black shrink-0 mt-0.5" strokeWidth={1.6} />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-black">
                  {title}
                </p>
                <p className="text-xs text-neutral-500 mt-0.5">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. CATEGORÍAS DESTACADAS */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-neutral-400">
              Disciplinas &amp; Equipamiento
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight mt-1">
              Categorías Destacadas
            </h2>
          </div>
          <Link
            to="/catalogo"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-black hover:text-neutral-600 transition-colors"
          >
            Ver todo el catálogo <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:auto-rows-[280px]">
          {FEATURED_CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              to={cat.to}
              className={`group relative overflow-hidden bg-neutral-950 min-h-[260px] ${cat.span}`}
            >
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-300">
                    {cat.subtitle}
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-wide text-white mt-0.5">
                    {cat.name}
                  </h3>
                </div>
                <span className="w-10 h-10 bg-white text-brand-black flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. PRODUCTOS DESTACADOS */}
      <section className="bg-brand-surface py-20 border-y border-neutral-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-neutral-400">
                Selección de Alto Rendimiento
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight mt-1">
                Productos Destacados
              </h2>
            </div>

            {/* Discipline Filter Tabs */}
            <div className="inline-flex border border-neutral-300 bg-white self-start md:self-auto">
              {[
                { id: 'all' as const, label: 'Todos' },
                { id: 'bjj' as const, label: 'BJJ' },
                { id: 'judo' as const, label: 'Judo' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setFeaturedTab(t.id)}
                  className={`px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] transition-colors ${
                    featuredTab === t.id
                      ? 'bg-brand-black text-white'
                      : 'text-neutral-600 hover:text-brand-black'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/catalogo"
              className="inline-flex items-center gap-2.5 px-9 py-4 border border-brand-black text-brand-black text-xs font-bold uppercase tracking-[0.2em] hover:bg-brand-black hover:text-white transition-colors"
            >
              Ver catálogo completo ({PRODUCTS.length} productos)
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. BANNER PROMOCIONAL */}
      <section className="relative bg-brand-black text-white overflow-hidden">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 px-6 sm:px-10 lg:px-14 py-16 lg:py-24 space-y-5">
            <span className="inline-block bg-brand-crimson text-white text-[10px] font-bold uppercase tracking-[0.22em] px-3 py-1">
              Promoción de Temporada · Hasta -20%
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[0.95]">
              SERIE CLUB EVOLUTION &amp; OFERTAS ONI
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-lg">
              Renueva tu equipamiento de Gi y No-Gi con descuentos directos en referencias
              seleccionadas. Además, aplica el código{' '}
              <strong className="text-brand-gold">KISHILL10</strong> en tu carrito para un
              10% adicional.
            </p>
            <div className="pt-3 flex flex-wrap gap-3.5">
              <Link
                to="/catalogo?ofertas=true"
                className="px-8 py-4 bg-white text-brand-black text-xs font-bold uppercase tracking-[0.2em] hover:bg-neutral-200 transition-colors inline-flex items-center gap-2"
              >
                Ver ofertas activas <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/producto/kimono-bjj-evolution-navy-gold"
                className="px-7 py-4 border border-neutral-600 text-white text-xs font-semibold uppercase tracking-[0.18em] hover:border-white transition-colors"
              >
                Descubrir Evolution Navy
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 h-80 sm:h-[420px] lg:h-full relative overflow-hidden">
            <img
              src="/images/editorial/evolution-navy-collection.jpg"
              alt="Colección Yoru no Kishill Club Evolution Navy"
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-transparent to-transparent hidden lg:block w-24" />
          </div>
        </div>
      </section>

      {/* 5. NUEVA COLECCIÓN */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-brand-crimson">
              Lanzamiento 2026
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight mt-1">
              Nueva Colección · Signature Trilogy &amp; Shogun Judo
            </h2>
          </div>
          <Link
            to="/catalogo?orden=newest"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-black hover:text-neutral-600 transition-colors"
          >
            Explorar novedades <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Dual Editorial Campaign Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-12">
          <Link
            to="/catalogo?categoria=rashguards"
            className="group relative aspect-[16/9] bg-neutral-950 overflow-hidden"
          >
            <img
              src="/images/editorial/nogi-trilogy-1.jpg"
              alt="Nueva colección No-Gi Golden Oni, Bushido Sand y Sumi-e Ink"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand-gold">
                Golden Oni · Bushido Sand · Sumi-e Ink
              </p>
              <h3 className="font-display text-3xl font-bold uppercase text-white mt-1">
                Trilogía No-Gi Signature
              </h3>
            </div>
          </Link>

          <Link
            to="/catalogo?categoria=rashguards"
            className="group relative aspect-[16/9] bg-neutral-950 overflow-hidden"
          >
            <img
              src="/images/editorial/nogi-trilogy-2.jpg"
              alt="Nueva colección Vintage Sand, Sumi-e Noir y Stealth Grey"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-neutral-300">
                Vintage Sand · Sumi-e Noir · Stealth Grey
              </p>
              <h3 className="font-display text-3xl font-bold uppercase text-white mt-1">
                Cápsula Monochrome Noir
              </h3>
            </div>
          </Link>
        </div>

        {/* New Collection Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">
          {newCollectionProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* FULL SYSTEM LINEUP EDITORIAL */}
      <section className="bg-neutral-950 text-white py-20 border-t border-neutral-800">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 overflow-hidden border border-neutral-800">
            <img
              src="/images/editorial/collection-lineup.jpg"
              alt="Sistema completo de equipamiento Yoru no Kishill"
              loading="lazy"
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="lg:col-span-5 space-y-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-brand-crimson">
              Ecosistema Completo de Entrenamiento
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight leading-none">
              DEL TATAMI A LA CALLE: SISTEMA ONI CORE
            </h2>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Diez piezas diseñadas bajo una misma arquitectura visual y técnica: desde el
              kimono de competición y los spats de compresión hasta hoodies de 380 GSM,
              joggers técnicos y cortavientos repelentes al agua.
            </p>
            <div className="pt-2">
              <Link
                to="/catalogo/bjj"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-white text-brand-black text-xs font-bold uppercase tracking-[0.18em] hover:bg-neutral-200 transition-colors"
              >
                Explorar colección completa <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
