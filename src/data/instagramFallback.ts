import declaracionAnual from '../assets/images/service_cumplimiento_1794782017349.jpg';
import deduccionesPersonales from '../assets/images/service_estrategia_1794782017438.jpg';
import regimenResico from '../assets/images/service_contabilidad_1794782017400.jpg';
import type { InstagramPost } from '../types/instagram';

export const INSTAGRAM_PROFILE_URL = 'https://www.instagram.com/contacvs/';

export const FALLBACK_POSTS: InstagramPost[] = [
  {
    id: 'fallback-declaracion-anual',
    mediaType: 'IMAGE',
    mediaUrl: declaracionAnual,
    permalink: INSTAGRAM_PROFILE_URL,
    timestamp: '2026-11-18T15:00:00-06:00',
    caption:
      'Declaración Anual de personas físicas: reúne tus CFDI de ingresos, retenciones y pagos provisionales antes de abril. Un expediente ordenado evita diferencias con el SAT y te deja ver si el ejercicio cierra con saldo a cargo o a favor.',
  },
  {
    id: 'fallback-deducciones-personales',
    mediaType: 'IMAGE',
    mediaUrl: deduccionesPersonales,
    permalink: INSTAGRAM_PROFILE_URL,
    timestamp: '2026-10-22T15:00:00-06:00',
    caption:
      'Deducciones personales en México: gastos médicos, intereses hipotecarios reales, colegiaturas y aportaciones al retiro pueden disminuir tu base, siempre que el comprobante esté a tu nombre, sea deducible y respete los topes de la Ley del ISR.',
  },
  {
    id: 'fallback-regimen-resico',
    mediaType: 'IMAGE',
    mediaUrl: regimenResico,
    permalink: INSTAGRAM_PROFILE_URL,
    timestamp: '2026-09-30T15:00:00-06:00',
    caption:
      'Régimen RESICO: aplica a personas físicas con actividad empresarial o profesional dentro del tope de ingresos. La tasa es progresiva y reducida, pero exige facturar todos los cobros, no tener socios en personas morales y presentar los pagos mensuales en tiempo.',
  },
];
