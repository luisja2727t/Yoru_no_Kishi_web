import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { BrandLogo } from '../ui/BrandLogo';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';

export const Footer: React.FC = () => {
  const { preferences, updatePreferences } = useStore();
  const { showToast } = useToast();
  const [email, setEmail] = useState(preferences.email || '');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast({
        type: 'warning',
        title: 'Correo electrónico inválido',
        description: 'Introduce un email válido para unirte al club.',
      });
      return;
    }
    updatePreferences({ email: email.trim(), newsletterSubscribed: true });
    showToast({
      type: 'success',
      title: 'Suscripción confirmada',
      description: 'Usa el código KISHILL10 para un 10% de descuento.',
    });
  };

  return (
    <footer className="bg-brand-black text-white border-t border-neutral-800">
      {/* Newsletter Band */}
      <div className="border-b border-neutral-800">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold">
              Club Yoru no Kishill
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-wide mt-1">
              Acceso anticipado a colecciones limitadas
            </h2>
            <p className="text-sm text-neutral-400 mt-1.5">
              Recibe lanzamientos exclusivos de BJJ &amp; Judo y obtén un 10% en tu primer
              pedido con <strong className="text-white">KISHILL10</strong>.
            </p>
          </div>

          {preferences.newsletterSubscribed ? (
            <div className="inline-flex items-center gap-2.5 bg-neutral-900 border border-neutral-700 px-5 py-3.5 text-sm text-emerald-400">
              <Check className="w-4 h-4" />
              <span>Ya formas parte del club ({preferences.email})</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="w-full lg:w-auto flex flex-col sm:flex-row gap-2.5"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                required
                className="w-full sm:w-72 px-4 py-3 bg-neutral-900 border border-neutral-700 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-white"
              />
              <button
                type="submit"
                className="px-7 py-3 bg-white text-brand-black text-xs font-bold uppercase tracking-[0.18em] hover:bg-neutral-200 transition-colors"
              >
                Unirme ahora
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand Column */}
        <div className="lg:col-span-4 space-y-4">
          <BrandLogo variant="light" layout="emblem" />
          <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
            Equipamiento técnico de alto rendimiento para practicantes y competidores de
            Brazilian Jiu-Jitsu y Judo. Diseñado con precisión, disciplina y estética
            marcial contemporánea.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram de Yoru no Kishill"
              className="w-9 h-9 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:border-white hover:text-white transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube de Yoru no Kishill"
              className="w-9 h-9 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:border-white hover:text-white transition-colors"
            >
              <Youtube className="w-4 h-4" />
            </a>
            <a
              href="mailto:contacto@yorunokishill.eu"
              aria-label="Correo de contacto"
              className="w-9 h-9 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:border-white hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Tienda */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
            Tienda
          </h3>
          <ul className="space-y-2.5 text-sm text-neutral-400">
            <li>
              <Link to="/catalogo/bjj" className="hover:text-white transition-colors">
                Colección BJJ
              </Link>
            </li>
            <li>
              <Link to="/catalogo/judo" className="hover:text-white transition-colors">
                Colección Judo
              </Link>
            </li>
            <li>
              <Link to="/catalogo?categoria=kimonos" className="hover:text-white transition-colors">
                Gis &amp; Kimonos
              </Link>
            </li>
            <li>
              <Link to="/catalogo?categoria=rashguards" className="hover:text-white transition-colors">
                Rashguards No-Gi
              </Link>
            </li>
            <li>
              <Link to="/catalogo?categoria=accesorios" className="hover:text-white transition-colors">
                Accesorios
              </Link>
            </li>
            <li>
              <Link to="/catalogo?ofertas=true" className="text-red-400 hover:text-red-300 transition-colors">
                Ofertas
              </Link>
            </li>
          </ul>
        </div>

        {/* Políticas */}
        <div className="lg:col-span-3 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
            Ayuda y Políticas
          </h3>
          <ul className="space-y-2.5 text-sm text-neutral-400">
            <li>
              <Link to="/politicas/envios-y-devoluciones" className="hover:text-white transition-colors">
                Envíos y Devoluciones (30 días)
              </Link>
            </li>
            <li>
              <Link to="/politicas/privacidad" className="hover:text-white transition-colors">
                Política de Privacidad
              </Link>
            </li>
            <li>
              <Link to="/politicas/terminos" className="hover:text-white transition-colors">
                Términos y Condiciones
              </Link>
            </li>
            <li>
              <Link to="/cuenta" className="hover:text-white transition-colors">
                Mi Cuenta y Preferencias
              </Link>
            </li>
            <li>
              <Link to="/favoritos" className="hover:text-white transition-colors">
                Lista de Favoritos
              </Link>
            </li>
          </ul>
        </div>

        {/* Contacto */}
        <div className="lg:col-span-3 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
            Contacto Europa
          </h3>
          <ul className="space-y-3 text-sm text-neutral-400">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
              <span>Dojo &amp; Showroom · Calle del Tatami 24, 28010 Madrid, España</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-neutral-500 shrink-0" />
              <span>+34 910 842 190 (Lun–Vie 9:00–19:00)</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-neutral-500 shrink-0" />
              <span>soporte@yorunokishill.eu</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-neutral-900">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} YORU NO KISHILL. Todos los derechos reservados.</p>
          <p className="tracking-wider uppercase text-[10px]">
            Precios en EUR (€) · Persistencia local activa (Frontend v1.0)
          </p>
        </div>
      </div>
    </footer>
  );
};
