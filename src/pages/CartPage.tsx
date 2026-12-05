import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice, FREE_SHIPPING_THRESHOLD } from '../utils/format';

export const CartPage: React.FC = () => {
  const {
    cart,
    cartCount,
    subtotal,
    discountAmount,
    shippingCost,
    total,
    freeShippingRemaining,
    promoCode,
    promoDescription,
    updateQuantity,
    removeFromCart,
    clearCart,
    applyPromoCode,
    removePromoCode,
  } = useStore();

  const [codeInput, setCodeInput] = useState('');
  const [codeFeedback, setCodeFeedback] = useState<{ ok: boolean; text: string } | null>(
    null
  );
  const navigate = useNavigate();

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(codeInput);
    setCodeFeedback({ ok: res.ok, text: res.message });
    if (res.ok) setCodeInput('');
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <div className="w-20 h-20 bg-brand-surface mx-auto flex items-center justify-center mb-6">
          <ShoppingBag className="w-9 h-9 text-neutral-400" strokeWidth={1.5} />
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight">
          Tu carrito está vacío
        </h1>
        <p className="text-sm text-neutral-500 mt-3 max-w-md mx-auto">
          Aún no has añadido equipamiento de BJJ o Judo. Descubre nuestros kimonos de
          competición, rashguards y judogis 750 GSM.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/catalogo"
            className="px-8 py-3.5 bg-brand-black text-white text-xs font-bold uppercase tracking-[0.18em] hover:bg-neutral-800 transition-colors"
          >
            Explorar tienda
          </Link>
          <Link
            to="/catalogo?ofertas=true"
            className="px-8 py-3.5 border border-brand-black text-brand-black text-xs font-bold uppercase tracking-[0.18em] hover:bg-brand-black hover:text-white transition-colors"
          >
            Ver ofertas
          </Link>
        </div>
      </div>
    );
  }

  const progressPercent = Math.min(
    100,
    Math.round(
      ((FREE_SHIPPING_THRESHOLD - freeShippingRemaining) / FREE_SHIPPING_THRESHOLD) * 100
    )
  );

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-neutral-200 mb-8">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-400">
            Resumen de compra
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight mt-1">
            Carrito ({cartCount})
          </h1>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-xs font-semibold uppercase tracking-wider text-neutral-500 hover:text-brand-crimson underline"
        >
          Vaciar carrito
        </button>
      </div>

      {/* Free shipping bar */}
      <div className="mb-8 p-4 bg-brand-surface border border-neutral-200">
        <div className="flex items-center gap-2.5 text-sm font-medium text-brand-black">
          <Truck className="w-4 h-4 shrink-0" />
          {freeShippingRemaining === 0 ? (
            <span>¡Enhorabuena! Tu pedido incluye envío estándar gratuito en Europa.</span>
          ) : (
            <span>
              Añade <strong>{formatPrice(freeShippingRemaining)}</strong> más para conseguir
              envío gratuito.
            </span>
          )}
        </div>
        <div className="mt-2.5 h-1.5 w-full bg-neutral-200 overflow-hidden">
          <div
            className="h-full bg-brand-black transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Items list */}
        <div className="lg:col-span-8">
          <ul className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
            {cart.map((item) => (
              <li
                key={item.key}
                className="py-6 flex flex-col sm:flex-row gap-5 items-start sm:items-center"
              >
                <Link
                  to={`/producto/${item.slug}`}
                  className="w-24 h-28 bg-neutral-950 shrink-0 overflow-hidden"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">
                    {item.discipline.toUpperCase()} · {item.categoryLabel}
                  </p>
                  <Link
                    to={`/producto/${item.slug}`}
                    className="font-display text-xl font-bold uppercase tracking-wide text-brand-black hover:underline"
                  >
                    {item.name}
                  </Link>

                  <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-neutral-600">
                    <span>
                      Talla: <strong className="text-brand-black">{item.size}</strong>
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="w-3 h-3 rounded-full border border-neutral-300"
                        style={{ backgroundColor: item.color.hex }}
                      />
                      {item.color.name}
                    </span>
                    <span>·</span>
                    <span>{formatPrice(item.price)} / ud.</span>
                  </div>
                </div>

                {/* Controls & Line total */}
                <div className="flex items-center justify-between sm:justify-end gap-5 w-full sm:w-auto">
                  <div className="inline-flex items-center border border-neutral-300">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, item.quantity - 1)}
                      className="w-9 h-9 flex items-center justify-center hover:bg-neutral-100"
                      aria-label="Reducir cantidad"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-9 text-center text-sm font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, item.quantity + 1)}
                      className="w-9 h-9 flex items-center justify-center hover:bg-neutral-100"
                      aria-label="Aumentar cantidad"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <span className="text-base font-bold text-brand-black min-w-[82px] text-right">
                    {formatPrice(item.price * item.quantity)}
                  </span>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.key)}
                    className="p-2 text-neutral-400 hover:text-brand-crimson transition-colors"
                    aria-label={`Eliminar ${item.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <Link
              to="/catalogo"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-black hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              Continuar comprando
            </Link>
          </div>
        </div>

        {/* Summary Card */}
        <aside className="lg:col-span-4">
          <div className="bg-brand-surface border border-neutral-200 p-6 space-y-6 sticky top-24">
            <h2 className="font-display text-2xl font-bold uppercase tracking-wider">
              Resumen del pedido
            </h2>

            {/* Promo code */}
            <div>
              <label
                htmlFor="promo-code"
                className="block text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-500 mb-2"
              >
                Código promocional
              </label>

              {promoCode ? (
                <div className="flex items-center justify-between bg-white border border-emerald-600 px-3.5 py-2.5">
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-emerald-700" />
                    <div>
                      <p className="text-xs font-bold uppercase text-emerald-800">
                        {promoCode}
                      </p>
                      {promoDescription && (
                        <p className="text-[11px] text-neutral-500">{promoDescription}</p>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={removePromoCode}
                    className="text-neutral-400 hover:text-brand-black"
                    aria-label="Quitar código promocional"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <input
                    id="promo-code"
                    type="text"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder="Ej: KISHILL10"
                    className="flex-1 px-3 py-2.5 bg-white border border-neutral-300 text-xs uppercase tracking-wider focus:outline-none focus:border-brand-black"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-brand-black text-white text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 transition-colors"
                  >
                    Aplicar
                  </button>
                </form>
              )}

              {codeFeedback && !promoCode && (
                <p
                  className={`text-xs mt-1.5 ${
                    codeFeedback.ok ? 'text-emerald-700' : 'text-brand-crimson'
                  }`}
                >
                  {codeFeedback.text}
                </p>
              )}
            </div>

            {/* Totals */}
            <div className="space-y-2.5 text-sm border-t border-neutral-200 pt-4">
              <div className="flex justify-between text-neutral-600">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Descuento ({promoCode})</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-neutral-600">
                <span>Envío estándar UE</span>
                <span>{shippingCost === 0 ? 'GRATIS' : formatPrice(shippingCost)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-brand-black pt-3 border-t border-neutral-300">
                <span>Total (IVA incl.)</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/checkout')}
              className="w-full py-4 bg-brand-black text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
            >
              Proceder al checkout
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-[11px] text-neutral-500 text-center leading-relaxed">
              Tu carrito se guarda automáticamente en este navegador aunque recargues o
              cierres la pestaña.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};
