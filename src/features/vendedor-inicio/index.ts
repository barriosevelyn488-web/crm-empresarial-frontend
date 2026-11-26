import type { AchievementCode } from '../../design-system/AchievementCrests';
import type { FeatureModuleManifest } from '../types';

export interface SellerDailyGoalSummary {
  readonly dateISO: string;
  readonly currentAmountGTQ: number;
  readonly targetAmountGTQ: number;
  readonly percentage: number;
  readonly unlockedAchievements: readonly AchievementCode[];
}

export const vendedorInicioFeatureManifest: FeatureModuleManifest = {
  id: 'vendedor-inicio',
  title: 'Inicio del Vendedor',
  routeBase: '/vendedor/inicio',
  roleScope: 'VENDEDOR',
  summary: 'Resumen diario de meta en Quetzales, semaforo comercial, agenda e insignias.',
};
