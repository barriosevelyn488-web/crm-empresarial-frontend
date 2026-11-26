import { adminControlLeadsFeatureManifest } from './admin-control-leads';
import { adminEquipoMetasFeatureManifest } from './admin-equipo-metas';
import { adminReportesGlobalesFeatureManifest } from './admin-reportes-globales';
import { authFeatureManifest } from './auth';
import { leadsFeatureManifest } from './leads';
import { mensajeriaFeatureManifest } from './mensajeria';
import type { FeatureModuleManifest } from './types';
import { vendedorInicioFeatureManifest } from './vendedor-inicio';
import { vendedorReportesFeatureManifest } from './vendedor-reportes';

export const CRM_FEATURE_MODULES: readonly FeatureModuleManifest[] = [
  authFeatureManifest,
  vendedorInicioFeatureManifest,
  leadsFeatureManifest,
  mensajeriaFeatureManifest,
  vendedorReportesFeatureManifest,
  adminControlLeadsFeatureManifest,
  adminEquipoMetasFeatureManifest,
  adminReportesGlobalesFeatureManifest,
] as const;
