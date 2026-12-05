import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Package, RotateCcw, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';
import { formatDate, formatPrice } from '../utils/format';

export const AccountPage: React.FC = () => {
  const {
    preferences,
    updatePreferences,
    recentlyViewed,
    orders,
    favorites,
    resetAllLocalData,
  } = useStore();
  const { showToast } = useToast();

  const [form, setForm] = useState(preferences);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updatePreferences(form);
    showToast({
      type: 'success',
      title: 'Preferencias guardadas',
      description: 'Tu perfil de atleta se ha almacenado localmente.',
    });
  };

  const viewedProducts = recentlyViewed
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 4);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      <div className="pb-6 border-b border-neutral-200 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-400">
            Área de Atleta · Almacenamiento Local
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight mt-1">
            Mi Cuenta &amp; Preferencias
          </h1>
        </div>
        <button
          type="button"
          onClick={resetAllLocalData}
          className="inline-flex items-center gap-2 px-4 py-2 border border-neutral-300 text-xs font-semibold uppercase tracking-wider text-neutral-600 hover:border-brand-crimson hover:text-brand-crimson transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Restablecer datos locales
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Preferences Form */}
        <form
          onSubmit={handleSave}
          className="lg:col-span-6 border border-neutral-200 p-6 sm:p-8 space-y-5"
        >
          <div className="flex items-center gap-2.5 border-b border-neutral-200 pb-4">
            <User className="w-5 h-5 text-brand-black" />
            <h2 className="font-display text-2xl font-bold uppercase tracking-wide">
              Perfil &amp; Tallas Habituales
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
                Nombre de atleta
              </label>
              <input
                type="text"
                value={form.displayName}
                onChange={(e) => setForm({ ...form, displayName: e.target.value })}
                placeholder="Tu nombre"
                className="w-full px-3.5 py-2.5 border border-neutral-300 text-sm focus:outline-none focus:border-brand-black"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="atleta@email.com"
                className="w-full px-3.5 py-2.5 border border-neutral-300 text-sm focus:outline-none focus:border-brand-black"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
                Disciplina principal
              </label>
              <select
                value={form.favoriteDiscipline}
                onChange={(e) =>
                  setForm({
                    ...form,
                    favoriteDiscipline: e.target.value as 'bjj' | 'judo' | 'ambas',
                  })
                }
                className="w-full px-3.5 py-2.5 border border-neutral-300 text-sm bg-white focus:outline-none focus:border-brand-black"
              >
                <option value="ambas">BJJ y Judo</option>
                <option value="bjj">Brazilian Jiu-Jitsu (BJJ)</option>
                <option value="judo">Judo</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
                Talla habitual Kimono BJJ
              </label>
              <select
                value={form.preferredGiSize}
                onChange={(e) => setForm({ ...form, preferredGiSize: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-neutral-300 text-sm bg-white focus:outline-none focus:border-brand-black"
              >
                {['A0', 'A1', 'A1L', 'A2', 'A2L', 'A3', 'A4'].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
                Talla habitual No-Gi
              </label>
              <select
                value={form.preferredNoGiSize}
                onChange={(e) => setForm({ ...form, preferredNoGiSize: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-neutral-300 text-sm bg-white focus:outline-none focus:border-brand-black"
              >
                {['S', 'M', 'L', 'XL', 'XXL'].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
                Talla habitual Judogi
              </label>
              <select
                value={form.preferredJudoSize}
                onChange={(e) => setForm({ ...form, preferredJudoSize: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-neutral-300 text-sm bg-white focus:outline-none focus:border-brand-black"
              >
                {['160 cm', '165 cm', '170 cm', '175 cm', '180 cm', '185 cm', '190 cm'].map(
                  (s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3.5 bg-brand-black text-white text-xs font-bold uppercase tracking-[0.18em] hover:bg-neutral-800 transition-colors inline-flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4" />
            Guardar preferencias
          </button>
        </form>

        {/* Simulated Orders & Quick Stats */}
        <div className="lg:col-span-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <Link
              to="/favoritos"
              className="p-5 border border-neutral-200 bg-brand-surface hover:border-brand-black transition-colors"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-500">
                Favoritos guardados
              </p>
              <p className="font-display text-4xl font-bold mt-1">{favorites.length}</p>
            </Link>
            <div className="p-5 border border-neutral-200 bg-brand-surface">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-500">
                Pedidos simulados
              </p>
              <p className="font-display text-4xl font-bold mt-1">{orders.length}</p>
            </div>
          </div>

          <div className="border border-neutral-200 p-6">
            <div className="flex items-center gap-2 border-b border-neutral-200 pb-3 mb-4">
              <Package className="w-5 h-5 text-brand-black" />
              <h2 className="font-display text-2xl font-bold uppercase tracking-wide">
                Historial de Pedidos (Local)
              </h2>
            </div>

            {orders.length === 0 ? (
              <p className="text-sm text-neutral-500 py-4">
                Todavía no has completado ningún pedido de prueba. Tus pedidos confirmados
                desde el checkout aparecerán aquí.
              </p>
            ) : (
              <ul className="space-y-4">
                {orders.map((order) => (
                  <li
                    key={order.id}
                    className="p-4 bg-brand-surface border border-neutral-200 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold uppercase tracking-wider text-brand-black">
                        Pedido #{order.id}
                      </span>
                      <span className="text-neutral-500">{formatDate(order.createdAt)}</span>
                    </div>
                    <p className="text-xs text-neutral-600">
                      {order.items.reduce((acc, i) => acc + i.quantity, 0)} artículo(s) · Envío
                      a {order.customer.city}
                    </p>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2 py-0.5">
                        Registrado localmente
                      </span>
                      <span className="text-sm font-bold">{formatPrice(order.total)}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Recently viewed */}
      {viewedProducts.length > 0 && (
        <section className="pt-4 border-t border-neutral-200">
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight mb-6">
            Vistos recientemente
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">
            {viewedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
