# Documentacion Oficial del Cliente Web · CRM Empresarial ROCAV (`crm-empresarial-frontend`)

Bienvenido al centro documental de `crm-empresarial-frontend` (**Tier 1 · Capa de Presentacion SPA bajo estandar WCAG 2.2 AA**). Todos los documentos de gobierno viven dentro de esta carpeta `docs/` para mantener despejada la raiz del proyecto.

---

## Indice de Documentos Obligatorios

| Archivo | Proposito Principal |
| :--- | :--- |
| [`readme.md`](./readme.md) | Indice central y guia rapida de la carpeta `docs/` del Frontend. |
| [`AI.content.md`](./AI.content.md) | Contexto maestro para IA: roles `ADMIN` y `VENDEDOR`, vistas `2.1-2.4` y `3.1-3.3`, reglas de Guatemala (`GTQ`, `+502`) y regla estricta Cero Emojis. |
| [`architecture.md`](./architecture.md) | Arquitectura modular por dominios (*feature-based*), sistema de diseno, transporte HTTP/WebSocket en memoria y separacion respecto al Backend. |
| [`stack-tech.md`](./stack-tech.md) | Lenguajes, versiones exactas (`React 19`, `Vite 8`, `TypeScript`, `Tailwind CSS v4`) y librerias verificadas. |
| [`security.md`](./security.md) | Seguridad en navegador: cero tokens en `localStorage`, `HttpOnly` + `X-CSRF-Token` en RAM, `ws-ticket` efimero, prevencion XSS y cabeceras `vercel.json`. |
| [`desicion.md`](./desicion.md) | Razonamiento detras de cada decision de UI, accesibilidad, transporte y descartes tecnicos. |
| [`task.md`](./task.md) | Estado del modulo actual, resultados de pruebas/build/auditoria, sincronizacion Git/Obsidian y puntos para el PDF ejecutivo. |
