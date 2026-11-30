# Seguridad en la Capa Cliente · CRM Empresarial ROCAV (`Frontend`)

`crm-empresarial-frontend` aplica defensa en profundidad en el navegador coordinada con los controles del servidor para cumplir **OWASP Top 10** sin confiar nunca solo en el cliente.

---

## 1. Controles Activos en el Navegador

1. **Cero Almacenamiento Web Inseguro (`localStorage` / `sessionStorage` prohibidos):**
   - Ningun JWT de sesion, refresh token ni llave de integracion se guarda en `localStorage` ni `sessionStorage`.
   - `src/services/http-client.ts` opera con `credentials: 'include'` sobre cookies `HttpOnly; Secure; SameSite=Strict` y mantiene el token `X-CSRF-Token` exclusivamente en memoria volatil (`inMemoryCsrfToken`) o lectura puntual de cookie double-submit.
2. **Conexion en Tiempo Real en Memoria (`ws-ticket`):**
   - `src/services/socket-client.ts` mantiene `autoConnect: false`, inyecta un ticket efimero de 30 segundos en memoria (`client.auth = { ticket }`) y limpia `socketInstance.auth = {}` inmediatamente al cerrar sesion o desconectar.
3. **Prevencion de XSS:**
   - Escapado automatico de React 19 y prohibicion total de `dangerouslySetInnerHTML`, `innerHTML`, `eval()` y `new Function`.
4. **Validacion Previa en Pantalla (Espejo del Servidor):**
   - Validacion de telefonos `+502` (`phone-gt.ts`), montos en Quetzales no negativos/positivos (`currency-gtq.ts`), bloqueo en selector de archivos para rechazar extensiones con macros (`.xlsm`, `.xlsb`) antes de subir y validacion `Zod` en formularios y celdas *inline*.
5. **Control Visual por Rol (Respaldado por el Servidor):**
   - Las rutas y el `Sidebar` muestran solo los apartados correspondientes a `VENDEDOR` o `ADMIN`, sabiendo que la autoridad real reside siempre en los middlewares RBAC y filtros Anti-IDOR del Backend.

---

## 2. Cabeceras Perimetrales en `vercel.json`

Todas las rutas servidas por Vercel incluyen por defecto:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()`
