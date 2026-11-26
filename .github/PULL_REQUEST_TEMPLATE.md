## Resumen del Cambio

Describa que problema de negocio o requerimiento tecnico resuelve este Pull Request y por que se eligio este enfoque dentro del Tier 1 (Presentacion).

## Alcance y Modulos Afectados

- [ ] `src/design-system/` (Tokens CSS, escudos vectoriales, primitivas visuales)
- [ ] `src/components/ui/` (Componentes reutilizables accesibles)
- [ ] `src/services/` (Cliente HTTP `credentials: 'include'` + CSRF o Socket.IO)
- [ ] `src/features/` (Modulos verticales de dominio comercial)
- [ ] Configuracion / Build / Pruebas

## Como Probar Paso a Paso

1. Ejecutar `npm ci`
2. Ejecutar `npm run lint && npm run typecheck`
3. Ejecutar `npm run test`
4. Ejecutar `npm run build`

## Checklist Definition of Done (DoD) · 9 Pilares de Ingenieria

- [ ] **1. Alcance (PO / DoR):** Cumple criterios Given-When-Then aprobados sin introducir alcance no autorizado.
- [ ] **2. Arquitectura N-Capas (Tier 1):** Respeta aislamiento por `features/`, sin logica de negocio de servidor ni acceso directo a datos.
- [ ] **3. Dependencias Reales y Supply Chain:** Cero paquetes no aprobados; `package-lock.json` integro y `npm audit --omit=dev --audit-level=high` en cero.
- [ ] **4. Calidad y Tipado Estricto:** Compila con `strict: true`, `noUncheckedIndexedAccess: true` y cero usos de `any`.
- [ ] **5. Ciberseguridad (OWASP Top 10):** Cero secretos en variables `VITE_*`, cookies `HttpOnly` via `credentials: 'include'`, proteccion `X-CSRF-Token` y sanitizacion con Zod.
- [ ] **6. UX/UI y Design System:** Emplea exclusivamente Design Tokens auditados (`tokens.css`), tipografia tabular para Quetzales (`Q`) y telefonos (`+502`), y estados completos (`loading`, `empty`, `error`, `focus`).
- [ ] **7. Regla Cero Emojis:** Verificado estaticamente cero emojis en codigo, comentarios, textos de interfaz, pruebas y documentacion; iconografia exclusiva con `lucide-react` (`strokeWidth={1.75}`) y SVGs vectoriales limpios.
- [ ] **8. Pruebas y Verificacion Real:** Pruebas unitarias/integracion en Vitest + Testing Library en verde y build de produccion verificado.
- [ ] **9. Documentacion y Git Limpio:** Commits atomicos bajo Conventional Commits y `README.md` / contratos sincronizados con el codigo real.

## Checklist de Accesibilidad WCAG 2.2 AA

- [ ] Contraste minimo verificado: >= 4.5:1 en texto normal y >= 7.0:1 en estados semanticos del Semaforo Comercial (Optimo, En riesgo, Critico).
- [ ] Triple codificacion para daltonismo en indicadores de estado (color + icono SVG semantico + borde diferenciador + etiqueta textual explicita).
- [ ] Navegacion completa por teclado (`Tab`, `Shift+Tab`, `Enter`, `Escape`) con anillo de foco doble visible (`:focus-visible`).
- [ ] Roles ARIA, `aria-label` descriptivos en SVGs informativos (`role="img"`) y `aria-hidden="true"` en iconos decorativos acompanados de texto.
- [ ] Responsividad verificada desde 360px movil hasta escritorio sin desbordamiento horizontal.
