import type { CSSProperties, ReactElement } from 'react';
import { AlertTriangle, CheckCircle2, OctagonAlert } from 'lucide-react';
import { cn } from '../../utils/cn';

export type GoalSemaphoreLevel = 'OPTIMO' | 'EN_RIESGO' | 'CRITICO';

export interface GoalSemaphoreBadgeProps {
  /** Porcentaje de cumplimiento de meta comercial (ej. 85 para 85%). */
  readonly percentage: number;
  readonly size?: 'sm' | 'md';
  readonly className?: string;
}

interface SemaphorePresentation {
  readonly level: GoalSemaphoreLevel;
  readonly statusLabel: 'Óptimo' | 'En riesgo' | 'Crítico';
  readonly borderPattern: 'solid' | 'dashed' | 'double';
  readonly borderClasses: string;
  readonly style: CSSProperties;
}

/**
 * Clasifica el porcentaje de cumplimiento segun las reglas de negocio del CRM:
 * - >= 80%: OPTIMO
 * - 50% a 79.99%: EN_RIESGO
 * - < 50%: CRITICO
 */
export function resolveGoalSemaphoreLevel(percentage: number): GoalSemaphoreLevel {
  const safePct = Number.isFinite(percentage) ? percentage : 0;
  if (safePct >= 80) {
    return 'OPTIMO';
  }
  if (safePct >= 50) {
    return 'EN_RIESGO';
  }
  return 'CRITICO';
}

function getSemaphorePresentation(level: GoalSemaphoreLevel): SemaphorePresentation {
  switch (level) {
    case 'OPTIMO':
      return {
        level: 'OPTIMO',
        statusLabel: 'Óptimo',
        borderPattern: 'solid',
        borderClasses: 'border border-solid',
        style: {
          backgroundColor: 'var(--semaphore-optimo-bg)',
          color: 'var(--semaphore-optimo-fg)',
          borderColor: 'var(--semaphore-optimo-border)',
        },
      };
    case 'EN_RIESGO':
      return {
        level: 'EN_RIESGO',
        statusLabel: 'En riesgo',
        borderPattern: 'dashed',
        borderClasses: 'border border-dashed',
        style: {
          backgroundColor: 'var(--semaphore-riesgo-bg)',
          color: 'var(--semaphore-riesgo-fg)',
          borderColor: 'var(--semaphore-riesgo-border)',
        },
      };
    case 'CRITICO':
      return {
        level: 'CRITICO',
        statusLabel: 'Crítico',
        borderPattern: 'double',
        borderClasses: 'border-2 border-double',
        style: {
          backgroundColor: 'var(--semaphore-critico-bg)',
          color: 'var(--semaphore-critico-fg)',
          borderColor: 'var(--semaphore-critico-border)',
        },
      };
  }
}

function SemaphoreIcon({
  level,
  iconSize,
}: {
  readonly level: GoalSemaphoreLevel;
  readonly iconSize: number;
}): ReactElement {
  switch (level) {
    case 'OPTIMO':
      return <CheckCircle2 size={iconSize} strokeWidth={1.75} aria-hidden="true" />;
    case 'EN_RIESGO':
      return <AlertTriangle size={iconSize} strokeWidth={1.75} aria-hidden="true" />;
    case 'CRITICO':
      return <OctagonAlert size={iconSize} strokeWidth={1.75} aria-hidden="true" />;
  }
}

/**
 * Insignia accesible del Semaforo de Metas Comerciales (WCAG 2.2 AA / AAA).
 * Implementa triple codificacion obligatoria para usuarios con daltonismo:
 * 1. Color de alto contraste (>= 7.0:1).
 * 2. Icono vectorial diferenciador (CheckCircle2 / AlertTriangle / OctagonAlert).
 * 3. Patron de borde distinto (solido / discontinuo / doble) + texto explicito.
 */
export function GoalSemaphoreBadge({
  percentage,
  size = 'md',
  className,
}: GoalSemaphoreBadgeProps): ReactElement {
  const safePercentage = Number.isFinite(percentage) ? Math.max(0, Math.round(percentage)) : 0;
  const level = resolveGoalSemaphoreLevel(safePercentage);
  const presentation = getSemaphorePresentation(level);
  const explicitText = `${presentation.statusLabel} · ${safePercentage}%`;

  return (
    <span
      role="status"
      data-semaphore-level={presentation.level}
      data-border-pattern={presentation.borderPattern}
      style={presentation.style}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md font-semibold tracking-tight tabular-nums select-none',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-sm',
        presentation.borderClasses,
        className,
      )}
    >
      <SemaphoreIcon level={level} iconSize={size === 'sm' ? 14 : 16} />
      <span>{explicitText}</span>
    </span>
  );
}
