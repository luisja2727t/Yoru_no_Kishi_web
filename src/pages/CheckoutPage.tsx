import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Info, Lock, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SimulatedOrder } from '../types/store';
import { formatPrice } from '../utils/format';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    subtotal,
    discountAmount,
    shippingCost,
    total,
    promoCode,
    preferences,
    createSimulatedOrder,
  } = useStore();

  const [form, setForm] = useState({
    fullName: preferences.displayName || '',
    email: preferences.email || '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'España',
  });

  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<SimulatedOrder | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.fullName.trim() ||
      !form.email.trim() ||
      !form.address.trim() ||
      !form.city.trim() ||
      !form.postalCode.trim()
    ) {
      setError('Por favor, completa todos los campos obligatorios de envío.');
      return;
    }
    setError('');
    const order = createSimulatedOrder(form);
    setConfirmedOrder(order);
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="w-16 h-16 bg-emerald-50 border border-emerald-200 mx-auto flex items-center justify-center mb-5">
          <CheckCircle2 className="w-8 h-8 text-emerald-700" />
        </div>
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700">
          Pedido registrado localmente (v1.0)
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight mt-2">
          ¡Gracias, {confirmedOrder.customer.fullName}!
        </h1>
        <p className="text-sm text-neutral-600 mt-3 max-w-lg mx-auto">
          Tu simulación de pedido <strong>#{confirmedOrder.id}</strong> ha sido guardada en
          el almacenamiento local del navegador. No se ha realizado ningún cobro real.
        </p>

        <div className="mt-8 bg-brand-surface border border-neutral-200 p-6 text-left space-y-4">
          <div className="flex justify-between text-xs uppercase tracking-wider text-neutral-500 border-b border-neutral-200 pb-3">
            <span>Referencia</span>
            <span className="font-bold text-brand-black">{confirmedOrder.id}</span>
          </div>
          <ul className="divide-y divide-neutral-200 text-sm">
            {confirmedOrder.items.map((item) => (
              <li key={item.key} className="py-2.5 flex justify-between gap-4">
                <span>
                  {item.quantity}x {item.name}{' '}
                  <span className="text-neutral-500">
                    ({item.size}, {item.color.name})
                  </span>
                </span>
                <span className="font-semibold">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
          <div className="border-t border-neutral-300 pt-3 flex justify-between font-bold text-base">
            <span>Total</span>
            <span>{formatPrice(confirmedOrder.total)}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/cuenta"
            className="px-7 py-3.5 bg-brand-black text-white text-xs font-bold uppercase tracking-[0.18em]"
          >
            Ver historial en Mi Cuenta
          </Link>
          <Link
            to="/catalogo"
            className="px-7 py-3.5 border border-brand-black text-brand-black text-xs font-bold uppercase tracking-[0.18em]"
          >
            Seguir explorando
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-4xl font-bold uppercase">
          No hay artículos en tu carrito
        </h1>
        <p className="text-sm text-neutral-500 mt-2">
          Añade productos antes de acceder al proceso de compra.
        </p>
        <Link
          to="/catalogo"
          className="inline-block mt-6 px-8 py-3.5 bg-brand-black text-white text-xs font-bold uppercase tracking-[0.18em]"
        >
          Ir al catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        to="/carrito"
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-neutral-500 hover:text-brand-black mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Volver al carrito
      </Link>

      <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight mb-3">
        Finalizar Compra
      </h1>

      {/* Transparency banner for v1.0 frontend-only architecture */}
      <div className="mb-8 p-4 bg-brand-surface border-l-4 border-brand-black flex items-start gap-3 text-sm text-neutral-700">
        <Info className="w-5 h-5 text-brand-black shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-brand-black">
            Entorno Frontend v1.0 — Preparado para pasarela de pago
          </p>
          <p className="text-xs text-neutral-600 mt-0.5">
            En esta primera versión no se procesan pagos reales ni existe backend. Al
            confirmar, el pedido se registra en <code>localStorage</code> para demostrar el
            flujo completo de compra.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-6">
          <div className="border border-neutral-200 p-6 space-y-4">
            <h2 className="font-display text-2xl font-bold uppercase tracking-wide">
              1. Datos de Envío
            </h2>

            {error && (
              <p className="p-3 bg-red-50 border border-red-200 text-xs text-brand-crimson font-medium">
                {error}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Ej: Carlos Mendoza"
                  className="w-full px-3.5 py-2.5 border border-neutral-300 text-sm focus:outline-none focus:border-brand-black"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="atleta@dojo.es"
                  className="w-full px-3.5 py-2.5 border border-neutral-300 text-sm focus:outline-none focus:border-brand-black"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
                  Teléfono
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+34 600 000 000"
                  className="w-full px-3.5 py-2.5 border border-neutral-300 text-sm focus:outline-none focus:border-brand-black"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
                  Dirección de entrega *
                </label>
                <input
                  type="text"
                  required
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="Calle, número, piso"
                  className="w-full px-3.5 py-2.5 border border-neutral-300 text-sm focus:outline-none focus:border-brand-black"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
                  Ciudad *
                </label>
                <input
                  type="text"
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Madrid"
                  className="w-full px-3.5 py-2.5 border border-neutral-300 text-sm focus:outline-none focus:border-brand-black"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
                  Código Postal *
                </label>
                <input
                  type="text"
                  required
                  value={form.postalCode}
                  onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                  placeholder="28010"
                  className="w-full px-3.5 py-2.5 border border-neutral-300 text-sm focus:outline-none focus:border-brand-black"
                />
              </div>
            </div>
          </div>

          <div className="border border-neutral-200 p-6 space-y-3 bg-brand-surface">
            <h2 className="font-display text-2xl font-bold uppercase tracking-wide flex items-center gap-2">
              <Lock className="w-4 h-4" />
              2. Pasarela de Pago (Integración Fase 2)
            </h2>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Módulo reservado para integración futura con Stripe / Redsys / PayPal y
              backend de gestión de pedidos. Pulsa el botón inferior para validar el flujo y
              guardar este pedido de prueba localmente.
            </p>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-brand-black text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-neutral-800 transition-colors"
          >
            Confirmar pedido de demostración ({formatPrice(total)})
          </button>
        </form>

        {/* Order Summary */}
        <aside className="lg:col-span-5">
          <div className="border border-neutral-200 bg-brand-surface p-6 space-y-5 sticky top-24">
            <h2 className="font-display text-2xl font-bold uppercase tracking-wide">
              Tu Pedido ({cart.length})
            </h2>

            <ul className="divide-y divide-neutral-200 max-h-80 overflow-y-auto pr-1">
              {cart.map((item) => (
                <li key={item.key} className="py-3 flex gap-3.5 items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-16 object-cover bg-neutral-950 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-base font-semibold uppercase truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-neutral-500">
                      Talla {item.size} · {item.color.name} · Cant. {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-semibold">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="space-y-2 text-sm border-t border-neutral-200 pt-4">
              <div className="flex justify-between text-neutral-600">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Descuento ({promoCode})</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-neutral-600">
                <span>Envío</span>
                <span>{shippingCost === 0 ? 'GRATIS' : formatPrice(shippingCost)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-brand-black pt-3 border-t border-neutral-300">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-neutral-500 pt-2">
              <ShieldCheck className="w-4 h-4 text-brand-black shrink-0" />
              <span>Cambios de talla gratuitos durante 30 días.</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
