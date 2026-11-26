import { z } from 'zod';
import type { FeatureModuleManifest } from '../types';

export const loginCredentialsSchema = z.object({
  email: z.string().trim().email('Ingrese un correo corporativo valido.'),
  password: z.string().min(8, 'La contrasena requiere al menos 8 caracteres.'),
});

export type LoginCredentialsInput = z.infer<typeof loginCredentialsSchema>;

export interface AuthenticatedSession {
  readonly userId: string;
  readonly fullName: string;
  readonly email: string;
  readonly role: 'VENDEDOR' | 'ADMIN';
}

export const authFeatureManifest: FeatureModuleManifest = {
  id: 'auth',
  title: 'Autenticacion y Sesion Segura',
  routeBase: '/acceso',
  roleScope: 'SHARED',
  summary: 'Inicio de sesion por cookie HttpOnly, rotacion CSRF y obtencion de ws-ticket.',
};
