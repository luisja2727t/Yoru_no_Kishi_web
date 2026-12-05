import React, { useState } from 'react';
import { Ruler, X } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'bjj-gi' | 'nogi' | 'judo-gi';
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({
  isOpen,
  onClose,
  defaultTab = 'bjj-gi',
}) => {
  const [tab, setTab] = useState<'bjj-gi' | 'nogi' | 'judo-gi'>(defaultTab);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Guía de tallas"
    >
      <div
        className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl border border-neutral-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200">
          <div className="flex items-center gap-2.5">
            <Ruler className="w-5 h-5 text-brand-black" />
            <h2 className="font-display text-2xl font-bold uppercase tracking-wider">
              Guía de Tallas Oficial
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-neutral-500 hover:text-brand-black transition-colors"
            aria-label="Cerrar guía de tallas"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-neutral-200 px-6">
          {[
            { id: 'bjj-gi' as const, label: 'Kimonos BJJ' },
            { id: 'nogi' as const, label: 'No-Gi / Rashguards' },
            { id: 'judo-gi' as const, label: 'Judogis IJF' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`py-3.5 px-4 text-xs font-semibold uppercase tracking-[0.14em] border-b-2 transition-colors ${
                tab === item.id
                  ? 'border-brand-black text-brand-black'
                  : 'border-transparent text-neutral-500 hover:text-brand-black'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {tab === 'bjj-gi' && (
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-300 text-xs uppercase tracking-wider text-neutral-500">
                  <th className="py-2.5">Talla</th>
                  <th className="py-2.5">Altura (cm)</th>
                  <th className="py-2.5">Peso (kg)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {[
                  ['A0', '152 – 162 cm', '48 – 60 kg'],
                  ['A1', '162 – 172 cm', '60 – 72 kg'],
                  ['A1L', '172 – 180 cm', '62 – 74 kg'],
                  ['A2', '172 – 181 cm', '72 – 84 kg'],
                  ['A2L', '181 – 189 cm', '74 – 86 kg'],
                  ['A3', '180 – 190 cm', '84 – 98 kg'],
                  ['A4', '188 – 198 cm', '98 – 115 kg'],
                ].map(([size, h, w]) => (
                  <tr key={size}>
                    <td className="py-2.5 font-semibold">{size}</td>
                    <td className="py-2.5 text-neutral-600">{h}</td>
                    <td className="py-2.5 text-neutral-600">{w}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {tab === 'nogi' && (
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-300 text-xs uppercase tracking-wider text-neutral-500">
                  <th className="py-2.5">Talla</th>
                  <th className="py-2.5">Pecho (cm)</th>
                  <th className="py-2.5">Cintura (cm)</th>
                  <th className="py-2.5">Peso aprox.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {[
                  ['S', '88 – 94', '74 – 80', '58 – 68 kg'],
                  ['M', '95 – 101', '81 – 86', '68 – 78 kg'],
                  ['L', '102 – 108', '87 – 93', '78 – 89 kg'],
                  ['XL', '109 – 116', '94 – 101', '89 – 102 kg'],
                  ['XXL', '117 – 125', '102 – 110', '102+ kg'],
                ].map(([size, c, waist, w]) => (
                  <tr key={size}>
                    <td className="py-2.5 font-semibold">{size}</td>
                    <td className="py-2.5 text-neutral-600">{c}</td>
                    <td className="py-2.5 text-neutral-600">{waist}</td>
                    <td className="py-2.5 text-neutral-600">{w}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {tab === 'judo-gi' && (
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-300 text-xs uppercase tracking-wider text-neutral-500">
                  <th className="py-2.5">Talla Judogi</th>
                  <th className="py-2.5">Estatura del Judoka</th>
                  <th className="py-2.5">Recomendación</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {[
                  ['160 cm', '156 – 162 cm', 'Ajuste competición'],
                  ['165 cm', '163 – 167 cm', 'Ajuste competición'],
                  ['170 cm', '168 – 172 cm', 'Ajuste competición'],
                  ['175 cm', '173 – 177 cm', 'Ajuste competición'],
                  ['180 cm', '178 – 182 cm', 'Ajuste competición'],
                  ['185 cm', '183 – 187 cm', 'Ajuste competición'],
                  ['190 cm', '188 – 195 cm', 'Ajuste competición'],
                ].map(([size, h, note]) => (
                  <tr key={size}>
                    <td className="py-2.5 font-semibold">{size}</td>
                    <td className="py-2.5 text-neutral-600">{h}</td>
                    <td className="py-2.5 text-neutral-600">{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <p className="mt-5 text-xs text-neutral-500 leading-relaxed bg-brand-surface p-3.5">
            <strong>Consejo Yoru no Kishill:</strong> Todos nuestros kimonos de BJJ y
            judogis se lavan en agua fría (máx. 30°C) y secado al aire. Si estás entre dos
            tallas y prefieres un ajuste más holgado, elige la talla superior.
          </p>
        </div>
      </div>
    </div>
  );
};
