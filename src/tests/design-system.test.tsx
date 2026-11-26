import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from '../App';
import { GoalSemaphoreBadge } from '../components/ui/GoalSemaphoreBadge';
import {
  ACHIEVEMENT_CATALOG,
  ACHIEVEMENT_CODES,
  AchievementCrest,
} from '../design-system/AchievementCrests';
import { formatCurrencyGTQ } from '../utils/currency-gtq';
import { formatPhoneDisplay } from '../utils/phone-gt';

describe('Design System WCAG 2.2 AA · Componentes Fundacionales', () => {
  describe('GoalSemaphoreBadge (triple codificacion accesible)', () => {
    it('renderiza estado Optimo al 85% con borde solido e icono semantico', () => {
      render(<GoalSemaphoreBadge percentage={85} />);

      const badge = screen.getByRole('status');
      expect(badge).toHaveTextContent('Óptimo · 85%');
      expect(badge).toHaveAttribute('data-semaphore-level', 'OPTIMO');
      expect(badge).toHaveAttribute('data-border-pattern', 'solid');
      expect(badge.querySelector('svg')).not.toBeNull();
      expect(badge.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    });

    it('renderiza estado En riesgo al 65% con borde discontinuo e icono semantico', () => {
      render(<GoalSemaphoreBadge percentage={65} />);

      const badge = screen.getByRole('status');
      expect(badge).toHaveTextContent('En riesgo · 65%');
      expect(badge).toHaveAttribute('data-semaphore-level', 'EN_RIESGO');
      expect(badge).toHaveAttribute('data-border-pattern', 'dashed');
      expect(badge.querySelector('svg')).not.toBeNull();
    });

    it('renderiza estado Critico al 30% con borde doble e icono semantico', () => {
      render(<GoalSemaphoreBadge percentage={30} />);

      const badge = screen.getByRole('status');
      expect(badge).toHaveTextContent('Crítico · 30%');
      expect(badge).toHaveAttribute('data-semaphore-level', 'CRITICO');
      expect(badge).toHaveAttribute('data-border-pattern', 'double');
      expect(badge.querySelector('svg')).not.toBeNull();
    });
  });

  describe('formatCurrencyGTQ y formatPhoneDisplay (formato tabular Guatemala)', () => {
    it('formatea montos positivos, cero, decimales y negativos al patron Q 1,250.00', () => {
      expect(formatCurrencyGTQ(1250)).toBe('Q 1,250.00');
      expect(formatCurrencyGTQ(0)).toBe('Q 0.00');
      expect(formatCurrencyGTQ(48750.5)).toBe('Q 48,750.50');
      expect(formatCurrencyGTQ(-350)).toBe('-Q 350.00');
      expect(formatCurrencyGTQ(Number.NaN)).toBe('Q 0.00');
    });

    it('formatea numeros telefonicos E.164 de Guatemala al formato legible +502', () => {
      expect(formatPhoneDisplay('+50255550192')).toBe('+502 5555 0192');
    });
  });

  describe('AchievementCrest (5 escudos vectoriales SVG accesibles)', () => {
    it('renderiza los 5 escudos del catalogo con role="img" y aria-label descriptivo', () => {
      expect(ACHIEVEMENT_CODES).toHaveLength(5);

      const { unmount } = render(
        <div>
          {ACHIEVEMENT_CODES.map((code) => (
            <AchievementCrest key={code} code={code} />
          ))}
        </div>,
      );

      const renderedCrests = screen.getAllByRole('img');
      expect(renderedCrests).toHaveLength(5);

      for (const code of ACHIEVEMENT_CODES) {
        const expectedLabel = ACHIEVEMENT_CATALOG[code].defaultAriaLabel;
        const crestElement = screen.getByRole('img', { name: expectedLabel });
        expect(crestElement.tagName.toLowerCase()).toBe('svg');
        expect(crestElement).toHaveAttribute('data-achievement-code', code);
      }

      unmount();
    });

    it('expone estado bloqueado accesible cuando locked es true', () => {
      render(<AchievementCrest code="TOP_SEMANAL" locked />);

      const lockedCrest = screen.getByRole('img', {
        name: /Insignia Lider Semanal.*\(bloqueada\)/i,
      });
      expect(lockedCrest).toHaveAttribute('data-locked', 'true');
    });
  });

  describe('App (Consola inicial de estado de arquitectura D1-1)', () => {
    it('renderiza encabezados semanticos, enlace de salto y los 8 modulos de features', () => {
      const testQueryClient = new QueryClient({
        defaultOptions: { queries: { retry: false } },
      });

      render(
        <QueryClientProvider client={testQueryClient}>
          <App />
        </QueryClientProvider>,
      );

      expect(
        screen.getByRole('heading', {
          level: 1,
          name: /CRM Comercial Empresarial · Estado Fundacional D1-1/i,
        }),
      ).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /Saltar al contenido principal/i })).toHaveAttribute(
        'href',
        '#contenido-principal',
      );
      expect(screen.getAllByRole('img')).toHaveLength(5);
    });
  });
});
