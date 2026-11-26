import type { FeatureModuleManifest } from '../types';

export interface SellerPeriodKpi {
  readonly periodLabel: string;
  readonly closedAmountGTQ: number;
  readonly conversionRatePct: number;
  readonly medianFirstResponseMinutes: number;
}

export const vendedorReportesFeatureManifest: FeatureModuleManifest = {
  id: 'vendedor-reportes',
  title: 'Reportes Individuales del Vendedor',
  routeBase: '/vendedor/reportes',
  roleScope: 'VENDEDOR',
  summary: 'Analitica personal de conversion, velocidad de respuesta e historico en Quetzales.',
};
