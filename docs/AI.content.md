# Contexto Maestro para IA · CRM Empresarial ROCAV (`Frontend`)

Este documento concentra las reglas visuales, funcionales y de seguridad que todo asistente de IA debe cumplir al trabajar sobre `crm-empresarial-frontend`.

---

## 1. Identidad y Alcance de la Interfaz (Tier 1)
- **Producto:** Interfaz web operativa del **Sistema Integral de Gestion Comercial ROCAV**, disenada para **una sola empresa** en Guatemala (`America/Guatemala`) con equipos comerciales y asesores.
- **Servidor asociado (Tier 2):** `crm-empresarial-backend` (`/api/v1` REST + `Socket.io`).
- **Roles en interfaz:** `VENDEDOR` (productividad operativa diaria) y `ADMIN` (supervision estrategica, ingesta de contactos, equipos y metas).

## 2. Reglas de Localizacion, Formato y Diseno Accesible
1. **Quetzales (`GTQ / Q`):** Todo monto monetario se formatea con `src/utils/currency-gtq.ts` (`Q 0,000.00`) usando numeros tabulares (`tabular-nums`) y validando decimales exactos antes de enviar al servidor.
2. **Telefonos (`+502`):** Todo campo telefonico se valida y formatea con `src/utils/phone-gt.ts` bajo formato internacional `E.164` (`+502` por defecto para numeros locales de 8 digitos).
3. **Politica Estricta Cero Emojis Unicode:** Queda prohibido incluir cualquier emoji Unicode en componentes `.tsx`, textos, estados vacios, notificaciones o documentacion. Toda iconografia emplea `lucide-react` y los 5 escudos vectoriales puros en `src/design-system/AchievementCrests.tsx`.
4. **Accesibilidad WCAG 2.2 Nivel AA:**
   - Contraste auditado en `src/design-system/tokens.css` (`>= 4.5:1` general y `>= 7.0:1` en badges criticos).
   - Triple codificacion apta para daltonismo en `src/components/ui/GoalSemaphoreBadge.tsx` (color + icono SVG distinto + patron de borde + etiqueta textual: `Optimo >= 80%`, `En riesgo 50-79%`, `Critico < 50%`).
   - Navegacion por teclado visible (`:focus-visible`) y alternativas sin arrastre forzado en Kanban.

## 3. Mapa de Pantallas y Reglas Operativas
- **Estructura Comun:**
  - `Header`: Buscador Global (aislado por rol: el `VENDEDOR` solo ve sus propios prospectos), Campana en tiempo real con las 4 alertas exactas (`LEAD_ASIGNADO`, `META_ACTUALIZADA`, `LOGRO_DESBLOQUEADO`, `MENSAJE_WHATSAPP_RECIBIDO`) y Perfil/Logout.
  - `Sidebar` izquierdo fijo: Navegacion dinamica segun rol e indicadores en vivo de conexion `Socket.io` y estado/modo de WhatsApp (`Cloud` / `Sandbox`).
- **Panel Vendedor:**
  - `2.1 Inicio` (`vendedor-inicio`): Metas diarias (`5` o `6` dias habiles), Semaforo en vivo, cola del dia y alerta de *Leads Enfriandose*.
  - `2.2 Leads` (`leads`): Filtros (`Diario`, `Semanal`, `Mensual`), Kanban de 5 columnas (`Nuevo`, `Contactado`, `En Negociacion / Propuesta`, `Cerrado Ganado` con monto `> 0` y reversion automatica si retrocede, `Cerrado Perdido` con motivo obligatorio), Lista, Tabla estilo Google Sheets con edicion inline validada (`etapa`, `monto_estimado_q`, `telefono`, `nota_rapida`, `proximo_seguimiento`) y Ficha 360 con bitacora inmutable.
  - `2.3 Mensajeria` (`mensajeria`): Historial de WhatsApp, simulador interactivo en modo `sandbox`, aviso de ventana de 24h y selector de Respuestas Rapidas con `{{nombre_lead}}`, `{{vendedor}}`, `{{empresa}}`.
  - `2.4 Logros y Reportes` (`vendedor-reportes`): Graficos de embudo estimado vs. cierres en `Q`, brechas de meta y vitrina de las 5 insignias SVG deterministas.
- **Panel Administrador:**
  - `3.1 Control de Leads` (`admin-control-leads`): Entrada por 4 vias (`Bot/Webhook`, `Google Sheets`, `Excel .xlsx` bloqueando `.xlsm` con macros, `CSV` con plantilla descargable), resolucion previa (`Fusionar` sin pisar asesor/bitacora o `Descartar`) y reparto (`Round-Robin`, `Lote a 1 vendedor` o `Columna del archivo`).
  - `3.2 Gestion de Equipo y Metas` (`admin-equipo-metas`): CRUD de equipos y vendedores con obligacion de reasignar leads antes de desactivar a un asesor, mas metas semanales/mensuales sincronizadas en tiempo real.
  - `3.3 Reportes Globales` (`admin-reportes-globales`): Filtros por equipo/vendedor y panel automatico de bajo rendimiento (`3` dias habiles cerrados consecutivos en Rojo o `< 50%` semanal).
