export type UserRoleScope = 'SHARED' | 'VENDEDOR' | 'ADMIN';

export type CrmFeatureId =
  | 'auth'
  | 'vendedor-inicio'
  | 'leads'
  | 'mensajeria'
  | 'vendedor-reportes'
  | 'admin-control-leads'
  | 'admin-equipo-metas'
  | 'admin-reportes-globales';

export interface FeatureModuleManifest {
  readonly id: CrmFeatureId;
  readonly title: string;
  readonly routeBase: string;
  readonly roleScope: UserRoleScope;
  readonly summary: string;
}
