import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const POLICIES: Record<
  string,
  { title: string; subtitle: string; sections: { heading: string; body: string }[] }
> = {
  'envios-y-devoluciones': {
    title: 'Envíos y Devoluciones',
    subtitle: 'Logística europea 24/48h y cambios de talla garantizados',
    sections: [
      {
        heading: 'Plazos y costes de envío',
        body: 'Todos los pedidos confirmados antes de las 14:00 (CET) se preparan el mismo día laborable. El envío estándar en España y Unión Europea tiene un coste de 7,95€ y es totalmente gratuito en compras superiores a 120€.',
      },
      {
        heading: 'Cambios de talla y devoluciones (30 días)',
        body: 'Si la talla de tu kimono BJJ, judogi o rashguard no encaja como esperabas, dispones de 30 días naturales desde la recepción para solicitar un cambio o reembolso. Las prendas deben conservar sus etiquetas originales y no haber sido lavadas ni usadas en tatami.',
      },
    ],
  },
  privacidad: {
    title: 'Política de Privacidad',
    subtitle: 'Transparencia sobre almacenamiento local en el navegador',
    sections: [
      {
        heading: 'Almacenamiento 100% local (v1.0)',
        body: 'En esta versión de Yoru no Kishill no existe base de datos externa ni transmisión de datos personales a servidores remotos. Tu carrito, lista de favoritos, preferencias de tallas y pedidos simulados se guardan exclusivamente en el almacenamiento local (localStorage) de tu dispositivo.',
      },
      {
        heading: 'Control total de tus datos',
        body: 'Puedes consultar, editar o eliminar permanentemente toda la información almacenada en cualquier momento desde la sección Mi Cuenta utilizando la opción "Restablecer datos locales".',
      },
    ],
  },
  terminos: {
    title: 'Términos y Condiciones',
    subtitle: 'Condiciones generales de uso de la tienda Yoru no Kishill',
    sections: [
      {
        heading: 'Precios e impuestos',
        body: 'Todos los precios mostrados en la tienda están expresados en Euros (€) e incluyen el IVA aplicable en la Unión Europea. Las promociones y códigos de descuento son acumulables únicamente cuando se indique expresamente.',
      },
      {
        heading: 'Garantía de calidad deportiva',
        body: 'Nuestros kimonos, judogis y equipamiento técnico cuentan con garantía legal frente a defectos de fabricación en costuras, tejido o cierres.',
      },
    ],
  },
};

export const PolicyPage: React.FC = () => {
  const { type } = useParams<{ type: string }>();
  const policy = (type && POLICIES[type]) || POLICIES['envios-y-devoluciones'];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-neutral-500 hover:text-brand-black mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Volver al inicio
      </Link>

      <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight">
        {policy.title}
      </h1>
      <p className="text-sm text-neutral-500 mt-2 pb-6 border-b border-neutral-200">
        {policy.subtitle}
      </p>

      <div className="mt-8 space-y-8">
        {policy.sections.map((section) => (
          <section key={section.heading} className="space-y-2.5">
            <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-brand-black">
              {section.heading}
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">{section.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
};
