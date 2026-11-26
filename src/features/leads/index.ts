import type { FeatureModuleManifest } from '../types';

export type LeadPipelineStage =
  | 'NUEVO'
  | 'CONTACTADO'
  | 'CALIFICADO'
  | 'PROPUESTA'
  | 'CIERRE_GANADO'
  | 'DESCARTADO';

export interface LeadSummaryItem {
  readonly id: string;
  readonly fullName: string;
  readonly phoneE164: string;
  readonly estimatedValueGTQ: number;
  readonly stage: LeadPipelineStage;
  readonly updatedAtISO: string;
}

export const leadsFeatureManifest: FeatureModuleManifest = {
  id: 'leads',
  title: 'Embudo y Gestion de Leads',
  routeBase: '/vendedor/leads',
  roleScope: 'VENDEDOR',
  summary: 'Tablero Kanban accesible (@dnd-kit), ficha de prospecto y montos tabulares en GTQ.',
};
