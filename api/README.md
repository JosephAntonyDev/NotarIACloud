# NotarIA Cloud · API (placeholder)

Esta carpeta está reservada para el backend futuro de la landing pública. Hoy la landing es 100% estática y no depende de esta API para funcionar.

## Propósito

Cuando se habilite, esta API servirá endpoints públicos ligeros que la landing podrá consumir, por ejemplo:

- `POST /api/contact` — recibir solicitudes de demo desde el formulario de `#contacto`
- `GET  /api/partners` — listar notarías asociadas
- `GET  /api/plans` — listar planes vigentes (hoy vive en `src/data/planes.ts`)

## Cómo activarla desde el frontend

En `src/components/Contacto.astro`, el formulario redacta el mensaje y lo abre en WhatsApp. Para recibirlo por API, sustituya ese paso por un `fetch` al endpoint.

## Stack sugerido

- Go 1.25 + Gin (alineado con el backend principal de NotarIA)
- PostgreSQL compartido o SQLite local para leads de marketing
- Mismo esquema de CORS que el sistema principal

Esto se implementará en una fase posterior del proyecto SaaS.
