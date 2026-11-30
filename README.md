# CRM Comercial Empresarial · Frontend (`crm-empresarial-frontend`)

Cliente web **Tier 1 (Capa de Presentacion)** dentro de la **Arquitectura Cliente-Servidor en N-Capas** del ecosistema CRM Comercial Empresarial. Construido con React 19, TypeScript en modo estricto, Vite, Tailwind CSS v4 y un Sistema de Diseno propio auditado bajo **WCAG 2.2 Nivel AA**.

---

## 1. Posicion en la Arquitectura Cliente-Servidor en N-Capas

| Capa (Tier) | Responsabilidad | Frontera de Seguridad |
| :--- | :--- | :--- |
| **Tier 1 · Presentacion (este repositorio)** | Interfaz ejecutiva para roles `VENDEDOR` y `ADMIN`, validacion preventiva con Zod, gestion de estado remoto (`@tanstack/react-query`) y recepcion de eventos Socket.IO. | Cero secretos en variables `VITE_*`, cero almacenamiento de JWT en `localStorage`, sesion mediante cookies `HttpOnly` (`credentials: 'include'`) + cabecera `X-CSRF-Token` y `ws-ticket` efimero. |
| **Tier 2 · Aplicacion y Dominio (`crm-empresarial-backend`)** | Reglas de negocio, autorizacion RBAC en servidor, emision de `ws-ticket`, SLA comercial, metas e integracion de mensajeria. | Validacion perimetral CORS, CSRF, rate limiting y auditoria. |
| **Tier 3 · Persistencia** | Almacenamiento relacional transaccional, indices de consulta y trazabilidad historica. | Acceso exclusivo desde Tier 2 con consultas parametrizadas. |

---

## 2. Regla Innegociable · Sistema de Diseno WCAG 2.2 AA y Cero Emojis

1. **Cero Emojis en Todo el Repositorio:** Prohibido el uso de pictogramas Unicode en codigo fuente, textos de interfaz, comentarios, pruebas y documentacion. Toda iconografia emplea exclusivamente `lucide-react` (`strokeWidth={1.75}`) y vectores geometricos puros (`<svg>`).
2. **Contraste Auditado (`src/design-system/tokens.css`):**
   - Superficies: `--bg-canvas: #F8FAFC`, `--bg-surface: #FFFFFF`.
   - Tipografia: `--text-primary: #0F172A` (17.85:1), `--text-secondary: #334155` (10.36:1), `--text-muted: #475569` (7.58:1).
   - Marca primaria: `--brand-primary: #1D4ED8` (6.70:1 sobre blanco).
   - Semaforo Comercial con contraste `>= 7.0:1` (AAA): Optimo (`9.21:1`), En riesgo (`8.82:1`), Critico (`9.22:1`).
3. **Triple Codificacion para Daltonismo (`GoalSemaphoreBadge`):**
   - **Color semantico** de alto contraste + **Icono SVG distinto** (`CheckCircle2` / `AlertTriangle` / `OctagonAlert`) + **Patron de borde diferenciador** (`solid` / `dashed` / `double`) + **Etiqueta textual explicita** (`Óptimo · {pct}%`, `En riesgo · {pct}%`, `Crítico · {pct}%`).
4. **Foco Visible y Tipografia Tabular:**
   - Anillo doble de foco (`:focus-visible`) para navegacion completa por teclado.
   - Clase `.tabular-nums` obligatoria para cifras en Quetzales (`Q 1,250.00` via `es-GT`) y telefonos internacionales (`+502`).
5. **Escudos Geometricos (`AchievementCrests`):**
   - Cinco insignias vectoriales con `role="img"` y `aria-label`: `PRIMER_CIERRE`, `META_DIARIA_100`, `RACHA_5_VERDE`, `RESPUESTA_RAPIDA`, `TOP_SEMANAL`.

---

## 3. Estructura Modular por Features

```text
crm-empresarial-frontend/
├── .agents/
│   ├── README.md
│   └── skills/
├── docs/
│   ├── readme.md
│   ├── AI.content.md
│   ├── architecture.md
│   ├── stack-tech.md
│   ├── security.md
│   ├── desicion.md
│   └── task.md
└── src/
    ├── components/
    │   └── ui/
    │       └── GoalSemaphoreBadge.tsx
    ├── design-system/
    │   ├── tokens.css
    │   └── AchievementCrests.tsx
    ├── features/
    │   ├── auth/
    │   ├── vendedor-inicio/
    │   ├── leads/
    │   ├── mensajeria/
    │   ├── vendedor-reportes/
    │   ├── admin-control-leads/
    │   ├── admin-equipo-metas/
    │   ├── admin-reportes-globales/
    │   ├── registry.ts
    │   └── types.ts
    ├── services/
    │   ├── http-client.ts
    │   └── socket-client.ts
    ├── tests/
    │   ├── setup.ts
    │   └── design-system.test.tsx
    ├── utils/
    │   ├── cn.ts
    │   ├── currency-gtq.ts
    │   └── phone-gt.ts
    ├── App.tsx
    ├── main.tsx
    └── vite-env.d.ts
```

---

## 4. Requisitos y Scripts de Ingenieria

- **Node.js:** `>= 20.11.0` (`engine-strict=true`)
- **npm:** `>= 10.0.0`

### Configuracion inicial

```bash
cp .env.example .env
npm install
```

> **Advertencia de Seguridad:** Toda variable con prefijo `VITE_*` es publica y se empaqueta en el cliente. Nunca almacene claves privadas ni secretos en `.env`.

### Comandos disponibles

| Script | Descripcion |
| :--- | :--- |
| `npm run dev` | Inicia el servidor de desarrollo Vite en `http://localhost:5173` con proxy `/api` hacia `http://localhost:4000`. |
| `npm run lint` | Ejecuta analisis estatico con ESLint (`@typescript-eslint/no-explicit-any: "error"`). |
| `npm run typecheck` | Valida tipos con `tsc --noEmit` (`strict`, `noUncheckedIndexedAccess`, `noFallthroughCasesInSwitch`). |
| `npm run test` | Ejecuta la suite automatizada en Vitest + Testing Library (`jsdom`). |
| `npm run build` | Verifica tipos y genera el bundle optimizado de produccion en `dist/`. |
| `npm run preview` | Sirve localmente la compilacion de produccion. |
