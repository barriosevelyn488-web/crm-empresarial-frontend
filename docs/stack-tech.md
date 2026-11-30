# Stack Tecnologico y Herramientas · CRM Empresarial ROCAV (`Frontend`)

El cliente web utiliza paquetes modernos verificados en `npm`, con tipado estricto de extremo a extremo y `0` vulnerabilidades altas o criticas en dependencias productivas.

---

## 1. Nucleo de Lenguaje y Construccion

| Tecnologia | Version | Rol en `crm-empresarial-frontend` |
| :--- | :--- | :--- |
| **React** + **React DOM** | `^19.1.0` | Renderizado declarativo de vistas operativas de alta densidad (Kanban, Tabla inline, Chat y Reportes). |
| **TypeScript** | `~5.8.3` (`strict: true`) | Verificacion estatica estricta (`noUncheckedIndexedAccess: true`, cero `any`). |
| **Vite** | `^8.0.0` | Empaquetador de desarrollo instantaneo y *build* optimizado para despliegue en Vercel. |
| **Tailwind CSS** | `^4.1.x` (`@tailwindcss/vite`) | Motor CSS-first integrado con las variables semanticas WCAG 2.2 AA en `src/design-system/tokens.css`. |

---

## 2. Librerias de Dominio, Formularios, Interaccion y Tiempo Real

| Paquete | Proposito en el CRM |
| :--- | :--- |
| `zod` + `libphonenumber-js` | Validacion en pantalla espejo del servidor (montos positivos en `Q`, etapas permitidas, fechas y telefonos `+502`). |
| `socket.io-client` | Recepcion en tiempo real de cambios de metas (`3.2 -> 2.1`), asignaciones de prospectos, logros y mensajes de WhatsApp. |
| `lucide-react` | Iconografia vectorial limpia y consistente (`strokeWidth` uniforme) que reemplaza por completo el uso de emojis. |
| `clsx` + `tailwind-merge` | Composicion segura y predecible de estados visuales (editando, guardando, error, foco de teclado y semaforo). |
| *(Modulos siguientes D1-3..D2)*: `react-router`, `@tanstack/react-query`, `@dnd-kit/*`, `@tanstack/react-table`, `recharts` | Enrutamiento protegido por rol, cache reactiva, *Drag & Drop* accesible en Kanban, Tabla estilo Google Sheets y graficos ejecutivos. |

---

## 3. Calidad, Accesibilidad y Despliegue

- **Calidad Estatica:** `eslint` (`^9.x`) con `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` y regla `@typescript-eslint/no-explicit-any: "error"`.
- **Pruebas Automatizadas:** `vitest` + `jsdom` + `@testing-library/react` + `@testing-library/jest-dom`.
- **Despliegue:** Configuracion declarativa en `vercel.json` con cabeceras de seguridad OWASP y soporte SPA / proxy `/api/*`.
