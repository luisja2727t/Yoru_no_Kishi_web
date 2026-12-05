import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice, FREE_SHIPPING_THRESHOLD } from '../../utils/format';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    closeCart,
    cart,
    cartCount,
    subtotal,
    discountAmount,
    shippingCost,
    total,
    freeShippingRemaining,
    updateQuantity,
    removeFromCart,
    promoCode,
  } = useStore();

  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const progressPercent = Math.min(
    100,
    Math.round(((FREE_SHIPPING_THRESHOLD - freeShippingRemaining) / FREE_SHIPPING_THRESHOLD) * 100)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Carrito de compra"
    >
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={closeCart}
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-md bg-white h-full flex flex-col shadow-2xl animate-slide-in-right">
        {/* Header */}
        <div className="px-6 py-5 border-b border-neutral-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-brand-black" />
            <h2 className="font-display text-2xl font-bold uppercase tracking-wider">
              Carrito ({cartCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="p-2 text-neutral-500 hover:text-brand-black transition-colors"
            aria-label="Cerrar carrito"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping progress */}
        {cart.length > 0 && (
          <div className="px-6 py-3 bg-brand-surface border-b border-neutral-200">
            <div className="flex items-center gap-2 text-xs text-brand-black font-medium">
              <Truck className="w-4 h-4 shrink-0" />
              {freeShippingRemaining === 0 ? (
                <span>¡Tienes envío estándar gratuito desbloqueado!</span>
              ) : (
                <span>
                  Te faltan <strong>{formatPrice(freeShippingRemaining)}</strong> para envío
                  gratuito
                </span>
              )}
            </div>
            <div className="mt-2 h-1.5 w-full bg-neutral-200 overflow-hidden">
              <div
                className="h-full bg-brand-black transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 bg-brand-surface flex items-center justify-center mb-4">
                <ShoppingBag className="w-7 h-7 text-neutral-400" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-2xl font-bold uppercase tracking-wide">
                Tu carrito está vacío
              </h3>
              <p className="text-sm text-neutral-500 mt-2 max-w-xs">
                Explora nuestra colección de kimonos de BJJ, judogis 750 GSM y equipamiento
                No-Gi de competición.
              </p>
              <button
                type="button"
                onClick={() => {
                  closeCart();
                  navigate('/catalogo');
                }}
                className="mt-6 px-7 py-3 bg-brand-black text-white text-xs font-semibold uppercase tracking-[0.18em] hover:bg-neutral-800 transition-colors"
              >
                Explorar catálogo
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-neutral-200">
              {cart.map((item) => (
                <li key={item.key} className="py-4 first:pt-0 flex gap-4">
                  <Link
                    to={`/producto/${item.slug}`}
                    onClick={closeCart}
                    className="w-20 h-24 bg-neutral-950 shrink-0 overflow-hidden"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/producto/${item.slug}`}
                          onClick={closeCart}
                          className="font-display text-base font-semibold uppercase tracking-wide text-brand-black hover:underline leading-tight line-clamp-2"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          className="text-neutral-400 hover:text-brand-crimson p-1 transition-colors"
                          aria-label={`Eliminar ${item.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-1 flex items-center gap-2 text-xs text-neutral-500">
                        <span>Talla: <strong className="text-brand-black">{item.size}</strong></span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-neutral-300 inline-block"
                            style={{ backgroundColor: item.color.hex }}
                          />
                          {item.color.name}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      {/* Quantity selector */}
                      <div className="inline-flex items-center border border-neutral-300">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-neutral-700 hover:bg-neutral-100"
                          aria-label="Reducir cantidad"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-neutral-700 hover:bg-neutral-100"
                          aria-label="Aumentar cantidad"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-brand-black">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals */}
        {cart.length > 0 && (
          <div className="border-t border-neutral-200 px-6 py-5 bg-brand-surface space-y-3">
            <div className="space-y-1.5 text-sm">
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
                <span>Envío estimado</span>
                <span>{shippingCost === 0 ? 'GRATIS' : formatPrice(shippingCost)}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-brand-black pt-2 border-t border-neutral-200">
                <span>Total (IVA incl.)</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  closeCart();
                  navigate('/checkout');
                }}
                className="w-full py-3.5 bg-brand-black text-white text-xs font-semibold uppercase tracking-[0.18em] hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
              >
                Finalizar compra
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    closeCart();
                    navigate('/carrito');
                  }}
                  className="py-2.5 border border-brand-black text-brand-black text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-white transition-colors"
                >
                  Ver carrito
                </button>
                <button
                  type="button"
                  onClick={closeCart}
                  className="py-2.5 border border-neutral-300 text-neutral-700 text-[11px] font-semibold uppercase tracking-[0.14em] hover:border-brand-black hover:text-brand-black transition-colors"
                >
                  Seguir comprando
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
