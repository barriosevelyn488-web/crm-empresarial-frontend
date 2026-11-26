import type { FeatureModuleManifest } from '../types';

export interface LeadAssignmentAuditRow {
  readonly leadId: string;
  readonly assignedSellerName: string | null;
  readonly stage: string;
  readonly minutesWithoutReply: number;
}

export const adminControlLeadsFeatureManifest: FeatureModuleManifest = {
  id: 'admin-control-leads',
  title: 'Control Maestro y Reasignacion de Leads',
  routeBase: '/admin/control-leads',
  roleScope: 'ADMIN',
  summary: 'Tabla ejecutiva (@tanstack/react-table) para asignacion, auditoria de SLA y balanceo.',
};
