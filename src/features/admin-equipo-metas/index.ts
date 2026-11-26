import type { FeatureModuleManifest } from '../types';

export interface SellerTeamQuotaRow {
  readonly sellerId: string;
  readonly sellerName: string;
  readonly monthlyQuotaGTQ: number;
  readonly currentProgressPct: number;
  readonly active: boolean;
}

export const adminEquipoMetasFeatureManifest: FeatureModuleManifest = {
  id: 'admin-equipo-metas',
  title: 'Gobierno de Equipo y Metas Comerciales',
  routeBase: '/admin/equipo-metas',
  roleScope: 'ADMIN',
  summary: 'Configuracion de cuotas diarias y mensuales en GTQ, roles y semaforos por asesor.',
};
