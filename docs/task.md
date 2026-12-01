# Control de Avance, Pruebas, Sincronizacion y Automatizacion · ROCAV (`Frontend`)

Este archivo registra el estado del modulo actual en `crm-empresarial-frontend`, las pruebas superadas, la sincronizacion con Git/Obsidian y las observaciones para el PDF final.

---

## 1. Estado Actual por Modulo / Paso

| Paso | Modulo / Rama | Estado | Resumen de Alcance |
| :---: | :--- | :--- | :--- |
| **Base** | `main` / `develop` (`D1-1`) | **Completado** | Base React 19 + TS estricto + Vite 8 + Tailwind v4, `tokens.css` WCAG 2.2 AA, `GoalSemaphoreBadge`, 5 escudos SVG `AchievementCrests`, `http-client.ts`, `socket-client.ts`, utilidades `+502`/`GTQ`, `vercel.json` y los 8 directorios en `src/features/`. |
| **Paso 1** | `docs/rocav-living-docs-and-agents` | **Completado** | Creacion de la carpeta `docs/` completa (`readme.md`, `AI.content.md`, `architecture.md`, `stack-tech.md`, `security.md`, `desicion.md`, `task.md`) y los 3 agentes especializados en `.agents/`. |
| **Paso 2** | `feat/domain-contracts-d1-2` | **Completado** | Alineacion de DTOs y enums estrictos en `src/features/types.ts` (`UserRole`, `LeadOrigin`, `LeadStage`, `SemaforoEstado`, `NotificationType`, `AuthenticatedUserDto`, `LeadSummaryDto`) con el esquema PostgreSQL 16 de Guatemala (`+502` y `GTQ`). |
| **Paso 3** | `feat/auth-and-app-shell` | **Siguiente** | Pantalla de Login validada con `Zod`, guardas por rol (`ADMIN` / `VENDEDOR`), `Header` (Buscador Global RBAC + Campana en tiempo real de 4 eventos + Logout) y `Sidebar` fijo con estado de conexion y WhatsApp. |
| **Paso 4** | `feat/leads-omnichannel-and-home` | **Pendiente** | Vistas `2.1 Inicio` (Semaforo vivo + *Leads Enfriandose*), `2.2 Leads` (Kanban 5 etapas con reversion en `Q`, Lista, Tabla estilo Google Sheets inline y Ficha 360) y `3.1 Control de Leads` (4 vias, duplicados y reparto). |
| **Paso 5** | `feat/whatsapp-crests-and-reports` | **Pendiente** | Vistas `2.3 Mensajeria` (`sandbox | cloud` + plantillas `{{variables}}`), `2.4 Logros y Reportes` (graficos `Q` + 5 insignias SVG), `3.2 Equipos y Metas` y `3.3 Reportes Globales`. |
| **Paso 6** | `chore/ci-cd-and-final-audit` | **Pendiente** | Workflow `.github/workflows/ci.yml`, pruebas finales de accesibilidad/responsividad y emision del PDF ejecutivo de observaciones. |

---

## 2. Evidencia de Pruebas y Seguridad (Ultima Corrida Verificada)

- `npm run lint`: **PASS** (`0` errores, `0` warnings, prohibido `any`).
- `npm run typecheck`: **PASS** (`tsc -b --noEmit` limpio).
- `npm run test`: **PASS** (`8/8` pruebas en `src/tests/design-system.test.tsx`: Semaforo en 3 estados, 5 escudos SVG accesibles, formato `GTQ`, normalizacion `+502` y verificacion automatica de cero emojis).
- `npm run build`: **PASS** (bundle productivo generado sin errores en `dist/`).
- `npm audit --omit=dev --audit-level=high`: **PASS** (`0` vulnerabilidades).

---

## 3. Sincronizacion con Git y Obsidian

- **GitHub (`barriosevelyn488-web/crm-empresarial-frontend`):**
  - `main` y `develop` publicados y sincronizados (`3d36907`).
- **Vercel (`evelyn-barrios-projects/crm-empresarial-frontend`):**
  - **Desplegado y en linea (READY):** `https://crm-empresarial-frontend-navy.vercel.app` (region `iad1`, conectado a GitHub y respondiendo `HTTP 200 OK` con cabeceras `HSTS`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy` y `Permissions-Policy`).
- **Obsidian Vault:**
  - Estado: **Pendiente de solicitud expresa de la usuaria** (respetando la regla de preguntar siempre antes de escribir en un vault y jamas guardar tokens/claves).

---

## 4. Observaciones del Cliente Web para el PDF Final (Fuera de Git)

1. **Rewrite Same-Origin en Vercel:** Configuracion del destino real del backend productivo en `vercel.json` (`/api/:path* -> https://<backend-prod>/api/:path*`) para habilitar cookies First-Party `__Host-` en Safari/Brave sin bloqueo de terceros.
2. **Variables de Entorno en Panel de Vercel:** Definicion de `VITE_API_BASE_URL=/api/v1`, `VITE_WS_URL=wss://<backend-prod>` y `VITE_DEFAULT_PHONE_COUNTRY=GT` por entorno (`Preview` y `Production`).
3. **Content-Security-Policy Productiva:** Activacion del dominio exacto `wss://` del servidor en `connect-src` una vez aprovisionada la URL publica del Backend.
