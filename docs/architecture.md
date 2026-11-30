# Arquitectura del Cliente Web · CRM Empresarial ROCAV (`crm-empresarial-frontend`)

`crm-empresarial-frontend` constituye el **Nivel 1 (Tier 1 · Presentacion)** de la arquitectura Cliente-Servidor en N-Capas de ROCAV. Se comunica exclusivamente por contratos tipados HTTP (`/api/v1`) y eventos `Socket.io` con `crm-empresarial-backend`.

---

## 1. Diagrama de Organizacion Interna

```mermaid
flowchart TD
    App["AppShell (Header: Buscador RBAC + Campana 4 Alertas | Sidebar Dinamico por Rol)"] --> Features["Modulos de Dominio (src/features/*)"]
    Features --> Seller["Panel Vendedor: 2.1 vendedor-inicio | 2.2 leads | 2.3 mensajeria | 2.4 vendedor-reportes"]
    Features --> Admin["Panel Admin: 3.1 admin-control-leads | 3.2 admin-equipo-metas | 3.3 admin-reportes-globales"]
    Features --> Auth["Modulo Transversal: auth (Login, Sesion Activa y Guardas de Rol)"]
    Seller --> Transport["Capa de Servicios Cliente (src/services/)"]
    Admin --> Transport
    Auth --> Transport
    Transport --> HTTP["http-client.ts (Cookies HttpOnly + X-CSRF-Token en RAM)"]
    Transport --> WS["socket-client.ts (Handshake con ws-ticket efimero en RAM)"]
    Seller --> DS["Design System WCAG 2.2 AA (tokens.css + GoalSemaphoreBadge + AchievementCrests SVG)"]
    Admin --> DS
```

---

## 2. Estructura Modular por Responsabilidad (`src/`)

| Ruta | Responsabilidad | Regla de Frontera |
| :--- | :--- | :--- |
| `src/design-system/` | Tokens semanticos CSS (`tokens.css`) auditados WCAG 2.2 AA y componentes vectoriales puros (`AchievementCrests.tsx`). | Cero emojis Unicode y cero llamadas de red. |
| `src/components/` | Componentes transversales reutilizables (`ui/GoalSemaphoreBadge.tsx`, `AppShell`, `Header`, `Sidebar`, modales accesibles). | Sin logica especifica de un unico apartado si no es compartida. |
| `src/features/<modulo>/` | Cada uno de los 8 dominios aisla sus propios `api/`, `components/`, `hooks/` e `index.ts` publico registrado en `src/features/registry.ts`. | Prohibido importar archivos privados internos entre *features* saltandose su `index.ts`. |
| `src/services/` | Transporte centralizado HTTP (`http-client.ts`) y WebSocket (`socket-client.ts`). | Prohibido usar `fetch` crudo disperso en vistas o guardar tokens en `localStorage`/`sessionStorage`. |
| `src/utils/` | Formateo monetario en Quetzales (`currency-gtq.ts`), normalizacion/validacion telefonica `+502` (`phone-gt.ts`) y composicion de clases (`cn.ts`). | Funciones puras deterministas cubiertas por pruebas unitarias. |
| `src/tests/` | Configuracion de entorno DOM y suites `Vitest + Testing Library`. | Toda regla visual critica (semaforo, escudos SVG, utilidades GT) debe tener asercion automatica. |
