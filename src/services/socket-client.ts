import { io, type Socket } from 'socket.io-client';

export interface LeadRealtimePayload {
  readonly leadId: string;
  readonly assignedUserId: string | null;
  readonly stage: string;
  readonly updatedAt: string;
}

export interface MessageRealtimePayload {
  readonly conversationId: string;
  readonly messageId: string;
  readonly senderType: 'CLIENT' | 'AGENT' | 'SYSTEM';
  readonly preview: string;
  readonly createdAt: string;
}

export interface GoalProgressRealtimePayload {
  readonly userId: string;
  readonly percentage: number;
  readonly currentAmountGTQ: number;
  readonly targetAmountGTQ: number;
}

export interface ServerToClientEvents {
  'lead:updated': (payload: LeadRealtimePayload) => void;
  'message:received': (payload: MessageRealtimePayload) => void;
  'goal:progress': (payload: GoalProgressRealtimePayload) => void;
}

export interface ClientToServerEvents {
  'conversation:join': (conversationId: string) => void;
  'conversation:leave': (conversationId: string) => void;
}

export type CrmSocket = Socket<ServerToClientEvents, ClientToServerEvents>;

const DEFAULT_WS_URL = 'http://localhost:4000';

let socketInstance: CrmSocket | null = null;

export function getWsBaseUrl(): string {
  const configured = import.meta.env.VITE_WS_URL?.trim();
  return configured && configured.length > 0 ? configured : DEFAULT_WS_URL;
}

/**
 * Obtiene la instancia base de Socket.IO desconectada por defecto (autoConnect: false).
 * Nunca abre una conexion anonima ni persiste tokens en almacenamiento local;
 * requiere un ws-ticket efimero emitido por el backend tras autenticar sesion HttpOnly.
 */
export function getSocketClient(): CrmSocket {
  if (!socketInstance) {
    socketInstance = io(getWsBaseUrl(), {
      autoConnect: false,
      withCredentials: true,
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 5,
      reconnectionDelay: 1500,
    });
  }

  return socketInstance;
}

/**
 * Inyecta el ws-ticket de un solo uso y establece la conexion en tiempo real.
 */
export function connectWithWsTicket(wsTicket: string): CrmSocket {
  const trimmedTicket = wsTicket.trim();
  if (!trimmedTicket) {
    throw new Error('Se requiere un ws-ticket valido para iniciar la conexion Socket.IO.');
  }

  const client = getSocketClient();
  client.auth = { ticket: trimmedTicket };

  if (!client.connected) {
    client.connect();
  }

  return client;
}

/**
 * Cierra la conexion activa y limpia las credenciales efimeras en memoria.
 */
export function disconnectSocket(): void {
  if (!socketInstance) {
    return;
  }

  socketInstance.auth = {};
  if (socketInstance.connected) {
    socketInstance.disconnect();
  }
}
