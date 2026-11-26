import type { FeatureModuleManifest } from '../types';

export interface GlobalRevenueSnapshot {
  readonly periodISO: string;
  readonly totalClosedGTQ: number;
  readonly totalPipelineGTQ: number;
  readonly teamGoalAttainmentPct: number;
}

export const adminReportesGlobalesFeatureManifest: FeatureModuleManifest = {
  id: 'admin-reportes-globales',
  title: 'Reportes Ejecutivos Globales',
  routeBase: '/admin/reportes-globales',
  roleScope: 'ADMIN',
  summary: 'Visualizacion consolidada (Recharts) de ingresos, embudo global y comparativa de asesores.',
};
