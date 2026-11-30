# Registro de Decisiones Tecnicas · CRM Empresarial ROCAV (`Frontend`)

Este archivo explica por que tomamos cada decision tecnica en `crm-empresarial-frontend` y que opciones fueron descartadas.

---

## 1. SPA Independiente Organizada por *Features* frente a Monolito Acoplado
- **Decision:** Construir `crm-empresarial-frontend` como un repositorio independiente organizado en 8 modulos verticales dentro de `src/features/` (`auth`, `vendedor-inicio`, `leads`, `mensajeria`, `vendedor-reportes`, `admin-control-leads`, `admin-equipo-metas`, `admin-reportes-globales`).
- **Por que:** Para tableros operativos intensivos (Kanban *Drag & Drop*, Tabla editable celda por celda estilo Google Sheets y notificaciones en vivo por `Socket.io`), una SPA React 19 con Vite ofrece transiciones inmediatas sin recargas completas y mantiene separada la presentacion de las colas y transacciones del Backend.

## 2. Triple Codificacion WCAG 2.2 AA en el Semaforo de Metas
- **Decision:** Implementar `GoalSemaphoreBadge.tsx` combinando paleta de contraste `>= 7.0:1`, icono vectorial distinto por umbral, estilo de borde diferenciado y texto explicito (`Optimo`, `En riesgo`, `Critico`).
- **Por que:** Depender solo de verde/amarillo/rojo incumple accesibilidad para usuarios con daltonismo (`WCAG 1.4.1`) y pierde legibilidad en monitores de oficina con brillo alto.

## 3. Cinco Escudos 100% SVG Puros (`AchievementCrests.tsx`) y Cero Emojis
- **Decision:** Disenar en SVG vectorial propio las 5 insignias de gamificacion (`Primer Cierre`, `Meta Diaria al 100%`, `Racha de 5 dias en Verde`, `Respuesta Rapida`, `Top Vendedor Semanal`) y prohibir emojis Unicode en todo el repositorio.
- **Por que:** Los emojis cambian de aspecto segun el sistema operativo (Windows vs. macOS vs. Android), restan seriedad corporativa a un CRM empresarial y generan inconsistencias en lectores de pantalla. Los SVGs con `role="img"` y `<title>` garantizan nitidez y accesibilidad uniforme.

## 4. Sesion por Cookies `HttpOnly` + Tokens Efimeros en Memoria RAM
- **Decision:** Descartar `localStorage` para autenticacion HTTP y WebSocket, usando `credentials: 'include'` + `X-CSRF-Token` en memoria y `ws-ticket` efimero.
- **Por que:** Protege las sesiones de asesores y administradores ante cualquier vector XSS en el navegador y asegura limpieza instantanea al cerrar sesion.
