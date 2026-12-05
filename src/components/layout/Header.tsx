import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { BrandLogo } from '../ui/BrandLogo';
import { MobileMenu } from './MobileMenu';

const BJJ_LINKS = [
  { label: 'Todo BJJ', to: '/catalogo/bjj' },
  { label: 'Kimonos de BJJ', to: '/catalogo/bjj?categoria=kimonos-bjj' },
  { label: 'Rashguards', to: '/catalogo/bjj?categoria=rashguards' },
  { label: 'Shorts de Grappling', to: '/catalogo/bjj?categoria=shorts' },
  { label: 'Leggings / Spats', to: '/catalogo/bjj?categoria=leggings' },
  { label: 'Cinturones BJJ', to: '/catalogo/bjj?categoria=cinturones-bjj' },
  { label: 'Accesorios BJJ', to: '/catalogo/bjj?categoria=accesorios-bjj' },
];

const JUDO_LINKS = [
  { label: 'Todo Judo', to: '/catalogo/judo' },
  { label: 'Judogis Competición', to: '/catalogo/judo?categoria=judogis' },
  { label: 'Cinturones de Judo', to: '/catalogo/judo?categoria=cinturones-judo' },
  { label: 'Accesorios de Entrenamiento', to: '/catalogo/judo?categoria=accesorios-judo' },
];

export const Header: React.FC = () => {
  const { cartCount, favorites, openCart, openSearch } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'bjj' | 'judo' | null>(null);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-brand-black text-white text-[11px] tracking-[0.16em] uppercase py-2 px-4 text-center border-b border-neutral-800">
        <span className="hidden sm:inline">
          Envío gratuito en pedidos superiores a 120€ &nbsp;·&nbsp; Código{' '}
          <strong className="text-brand-gold font-semibold">KISHILL10</strong> (-10%) &nbsp;·&nbsp;
          Devoluciones 30 días
        </span>
        <span className="sm:hidden">
          Envío gratis +120€ · Código <strong className="text-brand-gold">KISHILL10</strong>
        </span>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 lg:h-[74px] flex items-center justify-between gap-4">
            {/* Left: Mobile menu + Brand Logo */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-2 -ml-2 text-brand-black hover:bg-neutral-100 transition-colors"
                aria-label="Abrir menú de navegación"
              >
                <Menu className="w-5 h-5" />
              </button>

              <Link to="/" aria-label="Yoru no Kishill — Inicio">
                <BrandLogo variant="dark" />
              </Link>
            </div>

            {/* Center: Desktop Navigation */}
            <nav
              className="hidden lg:flex items-center gap-6 xl:gap-7 h-full"
              aria-label="Navegación principal"
            >
              <Link
                to="/"
                className={`text-xs font-semibold uppercase tracking-[0.16em] transition-colors py-2 ${
                  isActive('/')
                    ? 'text-brand-black border-b-2 border-brand-black'
                    : 'text-neutral-700 hover:text-brand-black'
                }`}
              >
                Inicio
              </Link>

              {/* BJJ Dropdown */}
              <div
                className="relative h-full flex items-center"
                onMouseEnter={() => setActiveDropdown('bjj')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  to="/catalogo/bjj"
                  className={`inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.16em] transition-colors py-2 ${
                    location.pathname.startsWith('/catalogo/bjj')
                      ? 'text-brand-black'
                      : 'text-neutral-700 hover:text-brand-black'
                  }`}
                >
                  BJJ
                  <ChevronDown className="w-3.5 h-3.5" />
                </Link>

                {activeDropdown === 'bjj' && (
                  <div className="absolute left-0 top-full w-64 bg-white border border-neutral-200 shadow-xl py-3 animate-fade-in-up">
                    <p className="px-5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                      Brazilian Jiu-Jitsu
                    </p>
                    {BJJ_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setActiveDropdown(null)}
                        className="block px-5 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 hover:text-brand-black transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Judo Dropdown */}
              <div
                className="relative h-full flex items-center"
                onMouseEnter={() => setActiveDropdown('judo')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  to="/catalogo/judo"
                  className={`inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.16em] transition-colors py-2 ${
                    location.pathname.startsWith('/catalogo/judo')
                      ? 'text-brand-black'
                      : 'text-neutral-700 hover:text-brand-black'
                  }`}
                >
                  Judo
                  <ChevronDown className="w-3.5 h-3.5" />
                </Link>

                {activeDropdown === 'judo' && (
                  <div className="absolute left-0 top-full w-64 bg-white border border-neutral-200 shadow-xl py-3 animate-fade-in-up">
                    <p className="px-5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                      Judo Competición &amp; Randori
                    </p>
                    {JUDO_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setActiveDropdown(null)}
                        className="block px-5 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 hover:text-brand-black transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/catalogo?categoria=rashguards"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-700 hover:text-brand-black transition-colors py-2"
              >
                Rashguards
              </Link>

              <Link
                to="/catalogo?categoria=kimonos"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-700 hover:text-brand-black transition-colors py-2"
              >
                Gis / Kimonos
              </Link>

              <Link
                to="/catalogo?categoria=accesorios"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-700 hover:text-brand-black transition-colors py-2"
              >
                Accesorios
              </Link>

              <Link
                to="/catalogo?ofertas=true"
                className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson hover:text-brand-crimsonHover transition-colors py-2"
              >
                Ofertas
              </Link>
            </nav>

            {/* Right: Utility Icons */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                type="button"
                onClick={openSearch}
                className="p-2 text-brand-black hover:bg-neutral-100 transition-colors"
                aria-label="Buscar productos"
              >
                <Search className="w-5 h-5" strokeWidth={1.8} />
              </button>

              <Link
                to="/favoritos"
                className="relative p-2 text-brand-black hover:bg-neutral-100 transition-colors"
                aria-label="Favoritos"
              >
                <Heart className="w-5 h-5" strokeWidth={1.8} />
                {favorites.length > 0 && (
                  <span className="absolute top-1 right-0.5 min-w-[16px] h-4 px-1 bg-brand-black text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                    {favorites.length}
                  </span>
                )}
              </Link>

              <Link
                to="/cuenta"
                className="p-2 text-brand-black hover:bg-neutral-100 transition-colors"
                aria-label="Mi cuenta y preferencias"
              >
                <User className="w-5 h-5" strokeWidth={1.8} />
              </Link>

              <button
                type="button"
                onClick={openCart}
                className="relative p-2 text-brand-black hover:bg-neutral-100 transition-colors"
                aria-label="Abrir carrito de compra"
              >
                <ShoppingBag className="w-5 h-5" strokeWidth={1.8} />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-0.5 min-w-[17px] h-[17px] px-1 bg-brand-crimson text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        bjjLinks={BJJ_LINKS}
        judoLinks={JUDO_LINKS}
      />
    </>
  );
};
