import React from 'react';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 left-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto bg-brand-black text-white border border-neutral-800 shadow-2xl p-3.5 flex items-center gap-3 animate-fade-in-up"
        >
          {toast.image ? (
            <img
              src={toast.image}
              alt=""
              className="w-11 h-12 object-cover bg-neutral-900 shrink-0"
            />
          ) : (
            <span className="shrink-0">
              {toast.type === 'success' && (
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              )}
              {toast.type === 'info' && <Info className="w-5 h-5 text-neutral-300" />}
              {(toast.type === 'warning' || toast.type === 'error') && (
                <AlertTriangle className="w-5 h-5 text-amber-400" />
              )}
            </span>
          )}

          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-white">
              {toast.title}
            </p>
            {toast.description && (
              <p className="text-xs text-neutral-300 truncate mt-0.5">
                {toast.description}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            className="text-neutral-400 hover:text-white p-1 transition-colors"
            aria-label="Cerrar notificación"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
