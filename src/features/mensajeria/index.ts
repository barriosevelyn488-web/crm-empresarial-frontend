import type { FeatureModuleManifest } from '../types';

export interface ConversationThreadSummary {
  readonly id: string;
  readonly leadId: string;
  readonly contactName: string;
  readonly contactPhoneE164: string;
  readonly unreadCount: number;
  readonly lastMessageAtISO: string;
}

export const mensajeriaFeatureManifest: FeatureModuleManifest = {
  id: 'mensajeria',
  title: 'Bandeja de Mensajeria en Tiempo Real',
  routeBase: '/vendedor/mensajeria',
  roleScope: 'VENDEDOR',
  summary: 'Conversaciones omnicanal conectadas via Socket.IO con ws-ticket y SLA de respuesta.',
};
