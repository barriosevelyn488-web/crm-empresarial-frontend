import type { ReactElement } from 'react';
import { cn } from '../utils/cn';

export const ACHIEVEMENT_CODES = [
  'PRIMER_CIERRE',
  'META_DIARIA_100',
  'RACHA_5_VERDE',
  'RESPUESTA_RAPIDA',
  'TOP_SEMANAL',
] as const;

export type AchievementCode = (typeof ACHIEVEMENT_CODES)[number];

export interface AchievementDefinition {
  readonly code: AchievementCode;
  readonly title: string;
  readonly criteria: string;
  readonly defaultAriaLabel: string;
  readonly palette: {
    readonly surface: string;
    readonly border: string;
    readonly accent: string;
    readonly detail: string;
  };
}

export const ACHIEVEMENT_CATALOG: Record<AchievementCode, AchievementDefinition> = {
  PRIMER_CIERRE: {
    code: 'PRIMER_CIERRE',
    title: 'Primer Cierre',
    criteria: 'Primera venta confirmada y conciliada en el sistema comercial.',
    defaultAriaLabel: 'Insignia Primer Cierre: primera venta confirmada',
    palette: {
      surface: '#EFF6FF',
      border: '#1D4ED8',
      accent: '#1E3A8A',
      detail: '#93C5FD',
    },
  },
  META_DIARIA_100: {
    code: 'META_DIARIA_100',
    title: 'Meta Diaria 100%',
    criteria: 'Cumplimiento integro del objetivo de facturacion o cierres del dia.',
    defaultAriaLabel: 'Insignia Meta Diaria 100%: objetivo diario alcanzado al cien por ciento',
    palette: {
      surface: '#ECFDF5',
      border: '#047857',
      accent: '#064E3B',
      detail: '#6EE7B7',
    },
  },
  RACHA_5_VERDE: {
    code: 'RACHA_5_VERDE',
    title: 'Racha 5 en Optimo',
    criteria: 'Cinco jornadas habiles consecutivas en estado Optimo (>= 80%).',
    defaultAriaLabel: 'Insignia Racha 5 en Optimo: cinco dias consecutivos en semaforo optimo',
    palette: {
      surface: '#F0FDFA',
      border: '#0F766E',
      accent: '#134E4A',
      detail: '#5EEAD4',
    },
  },
  RESPUESTA_RAPIDA: {
    code: 'RESPUESTA_RAPIDA',
    title: 'Respuesta Rapida',
    criteria: 'Tiempo mediano de primera atencion a leads menor a 5 minutos.',
    defaultAriaLabel: 'Insignia Respuesta Rapida: atencion agil de primeros contactos',
    palette: {
      surface: '#EEF2FF',
      border: '#4338CA',
      accent: '#312E81',
      detail: '#A5B4FC',
    },
  },
  TOP_SEMANAL: {
    code: 'TOP_SEMANAL',
    title: 'Lider Semanal',
    criteria: 'Mayor volumen comercial verificado al cierre de la semana.',
    defaultAriaLabel: 'Insignia Lider Semanal: maximo desempeno comercial de la semana',
    palette: {
      surface: '#FFFBEB',
      border: '#B45309',
      accent: '#78350F',
      detail: '#FCD34D',
    },
  },
};

const LOCKED_PALETTE = {
  surface: '#F1F5F9',
  border: '#64748B',
  accent: '#475569',
  detail: '#CBD5E1',
} as const;

export interface AchievementCrestProps {
  readonly code: AchievementCode;
  readonly size?: number;
  readonly locked?: boolean;
  readonly ariaLabel?: string;
  readonly className?: string;
}

function renderInnerEmblem(code: AchievementCode, accent: string, detail: string): ReactElement {
  switch (code) {
    case 'PRIMER_CIERRE':
      return (
        <g>
          <polygon
            points="32,16 45,30 32,46 19,30"
            fill={detail}
            fillOpacity={0.35}
            stroke={accent}
            strokeWidth={1.75}
            strokeLinejoin="round"
          />
          <path
            d="M25.5 30.5L30 35L39 25.5"
            fill="none"
            stroke={accent}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );
    case 'META_DIARIA_100':
      return (
        <g>
          <circle
            cx="32"
            cy="31"
            r="12"
            fill={detail}
            fillOpacity={0.3}
            stroke={accent}
            strokeWidth={1.75}
          />
          <circle cx="32" cy="31" r="6.5" fill="none" stroke={accent} strokeWidth={1.75} />
          <circle cx="32" cy="31" r="2.25" fill={accent} />
          <path
            d="M32 15V19M32 43V47M16 31H20M44 31H48"
            stroke={accent}
            strokeWidth={1.75}
            strokeLinecap="round"
          />
        </g>
      );
    case 'RACHA_5_VERDE':
      return (
        <g>
          <rect x="20" y="34" width="3.5" height="8" rx="1" fill={accent} />
          <rect x="25.25" y="31" width="3.5" height="11" rx="1" fill={accent} />
          <rect x="30.5" y="27.5" width="3.5" height="14.5" rx="1" fill={accent} />
          <rect x="35.75" y="24" width="3.5" height="18" rx="1" fill={accent} />
          <rect x="41" y="20" width="3.5" height="22" rx="1" fill={accent} />
          <path
            d="M20 27L29 22L35 24.5L43.5 17"
            fill="none"
            stroke={accent}
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );
    case 'RESPUESTA_RAPIDA':
      return (
        <g>
          <circle
            cx="32"
            cy="32"
            r="12.5"
            fill={detail}
            fillOpacity={0.3}
            stroke={accent}
            strokeWidth={1.75}
          />
          <path d="M29 16.5H35" stroke={accent} strokeWidth={1.75} strokeLinecap="round" />
          <polygon
            points="33.5,22 26.5,33 32,33 30.5,42 37.5,31 32,31"
            fill={accent}
          />
        </g>
      );
    case 'TOP_SEMANAL':
      return (
        <g>
          <polygon
            points="20,38 22.5,24 29,30.5 32,20 35,30.5 41.5,24 44,38"
            fill={detail}
            fillOpacity={0.45}
            stroke={accent}
            strokeWidth={1.75}
            strokeLinejoin="round"
          />
          <line
            x1="21"
            y1="42"
            x2="43"
            y2="42"
            stroke={accent}
            strokeWidth={2}
            strokeLinecap="round"
          />
        </g>
      );
  }
}

/**
 * Escudo vectorial geometrico puro (WCAG 2.2 AA, cero emojis) para el sistema
 * de reconocimientos comerciales del CRM.
 */
export function AchievementCrest({
  code,
  size = 56,
  locked = false,
  ariaLabel,
  className,
}: AchievementCrestProps): ReactElement {
  const definition = ACHIEVEMENT_CATALOG[code];
  const palette = locked ? LOCKED_PALETTE : definition.palette;
  const resolvedLabel =
    ariaLabel ??
    (locked ? `${definition.defaultAriaLabel} (bloqueada)` : definition.defaultAriaLabel);

  return (
    <svg
      role="img"
      aria-label={resolvedLabel}
      data-achievement-code={code}
      data-locked={locked ? 'true' : 'false'}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('shrink-0 select-none', className)}
    >
      {/* Escudo heraldico exterior */}
      <path
        d="M32 5L54 13.5V30.5C54 44.2 44.6 54.6 32 59C19.4 54.6 10 44.2 10 30.5V13.5L32 5Z"
        fill={palette.surface}
        stroke={palette.border}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      {/* Bisel geometrico interior */}
      <path
        d="M32 9.5L49.5 16.3V30.2C49.5 41.4 41.9 50.1 32 54.1C22.1 50.1 14.5 41.4 14.5 30.2V16.3L32 9.5Z"
        fill="none"
        stroke={palette.detail}
        strokeWidth={1.25}
        strokeLinejoin="round"
      />
      {renderInnerEmblem(code, palette.accent, palette.detail)}
    </svg>
  );
}
