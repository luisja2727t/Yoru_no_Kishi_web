import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Heart, Search, User, X } from 'lucide-react';
import { BrandLogo } from '../ui/BrandLogo';
import { useStore } from '../../context/StoreContext';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  bjjLinks: { label: string; to: string }[];
  judoLinks: { label: string; to: string }[];
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  bjjLinks,
  judoLinks,
}) => {
  const [openSection, setOpenSection] = useState<'bjj' | 'judo' | null>('bjj');
  const { openSearch, favorites } = useStore();

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex"
      role="dialog"
      aria-modal="true"
      aria-label="Menú móvil"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative w-full max-w-xs bg-white h-full flex flex-col shadow-2xl animate-slide-in-left">
        <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-200">
          <BrandLogo variant="dark" compact />
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-neutral-600 hover:text-brand-black"
            aria-label="Cerrar menú"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-1">
          <button
            type="button"
            onClick={() => {
              onClose();
              openSearch();
            }}
            className="w-full flex items-center gap-3 px-3 py-2.5 mb-3 bg-brand-surface text-neutral-600 text-xs uppercase tracking-wider"
          >
            <Search className="w-4 h-4" />
            Buscar kimonos, rashguards...
          </button>

          <Link
            to="/"
            onClick={onClose}
            className="block py-3 text-sm font-semibold uppercase tracking-[0.14em] border-b border-neutral-100"
          >
            Inicio
          </Link>

          {/* BJJ Accordion */}
          <div className="border-b border-neutral-100">
            <button
              type="button"
              onClick={() => setOpenSection(openSection === 'bjj' ? null : 'bjj')}
              className="w-full py-3 flex items-center justify-between text-sm font-semibold uppercase tracking-[0.14em]"
            >
              <span>BJJ</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  openSection === 'bjj' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openSection === 'bjj' && (
              <div className="pb-3 pl-3 space-y-2">
                {bjjLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={onClose}
                    className="block py-1 text-sm text-neutral-600 hover:text-brand-black"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Judo Accordion */}
          <div className="border-b border-neutral-100">
            <button
              type="button"
              onClick={() => setOpenSection(openSection === 'judo' ? null : 'judo')}
              className="w-full py-3 flex items-center justify-between text-sm font-semibold uppercase tracking-[0.14em]"
            >
              <span>Judo</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  openSection === 'judo' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openSection === 'judo' && (
              <div className="pb-3 pl-3 space-y-2">
                {judoLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={onClose}
                    className="block py-1 text-sm text-neutral-600 hover:text-brand-black"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/catalogo?categoria=rashguards"
            onClick={onClose}
            className="block py-3 text-sm font-semibold uppercase tracking-[0.14em] border-b border-neutral-100"
          >
            Rashguards
          </Link>
          <Link
            to="/catalogo?categoria=kimonos"
            onClick={onClose}
            className="block py-3 text-sm font-semibold uppercase tracking-[0.14em] border-b border-neutral-100"
          >
            Gis / Kimonos
          </Link>
          <Link
            to="/catalogo?categoria=accesorios"
            onClick={onClose}
            className="block py-3 text-sm font-semibold uppercase tracking-[0.14em] border-b border-neutral-100"
          >
            Accesorios
          </Link>
          <Link
            to="/catalogo?ofertas=true"
            onClick={onClose}
            className="block py-3 text-sm font-bold uppercase tracking-[0.14em] text-brand-crimson border-b border-neutral-100"
          >
            Ofertas
          </Link>
        </div>

        <div className="border-t border-neutral-200 p-5 bg-brand-surface space-y-3">
          <Link
            to="/favoritos"
            onClick={onClose}
            className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-brand-black"
          >
            <span className="flex items-center gap-2">
              <Heart className="w-4 h-4" /> Favoritos
            </span>
            <span className="bg-brand-black text-white px-2 py-0.5 text-[10px]">
              {favorites.length}
            </span>
          </Link>
          <Link
            to="/cuenta"
            onClick={onClose}
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-black"
          >
            <User className="w-4 h-4" /> Mi Cuenta &amp; Preferencias
          </Link>
        </div>
      </div>
    </div>
  );
};
