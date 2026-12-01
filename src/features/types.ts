export type UserRole = 'ADMIN' | 'VENDEDOR';

export type UserRoleScope = 'SHARED' | UserRole;

export type LeadOrigin =
  | 'CSV'
  | 'EXCEL'
  | 'GOOGLE_SHEETS'
  | 'BOT'
  | 'MANUAL'
  | 'WHATSAPP';

export type LeadStage =
  | 'NUEVO'
  | 'CONTACTADO'
  | 'NEGOCIACION'
  | 'CERRADO_GANADO'
  | 'CERRADO_PERDIDO';

export type SemaforoEstado = 'VERDE' | 'AMARILLO' | 'ROJO';

export type NotificationType =
  | 'LEAD_ASIGNADO'
  | 'META_ACTUALIZADA'
  | 'LOGRO_DESBLOQUEADO'
  | 'MENSAJE_WHATSAPP_RECIBIDO';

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

export interface AuthenticatedUserDto {
  readonly id: string;
  readonly nombre: string;
  readonly correo: string;
  readonly rol: UserRole;
  readonly teamId: string | null;
  readonly teamNombre: string | null;
  readonly isActive: boolean;
}

export interface LeadSummaryDto {
  readonly id: string;
  readonly nombre: string;
  readonly empresa: string | null;
  readonly telefonoE164: string;
  readonly correo: string | null;
  readonly origen: LeadOrigin;
  readonly etapa: LeadStage;
  readonly montoEstimadoQ: string;
  readonly montoFinalQ: string | null;
  readonly motivoPerdida: string | null;
  readonly notaRapida: string | null;
  readonly proximoSeguimiento: string | null;
  readonly vendedorId: string | null;
  readonly version: number;
  readonly updatedAt: string;
}
