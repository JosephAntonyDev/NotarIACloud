# NotarIA Cloud · Landing

Página comercial de **NotarIA Cloud**. Sitio estático hecho con [Astro 7](https://astro.build), sin framework de cliente: el JavaScript que llega al navegador es solo el de las partes interactivas.

## Desarrollo

Requiere Node 22.23 o superior.

```bash
npm install
npm run dev       # http://localhost:4330
npm run check     # revisión de tipos
npm run build     # genera dist/
npm run preview   # sirve dist/ en http://localhost:4331/NotarIACloud/
```

## Estructura

La página responde cuatro preguntas, una por sección: qué es (`Portada`), qué hace (`Hace`), dónde se instala (`Donde`) y cuánto cuesta (`Precios`). Al final, `Contacto`.

```
src/
├── pages/index.astro      # Orden de las secciones
├── components/            # Una sección por archivo, con sus estilos y su script
├── data/                  # Lo que cambia seguido: precios, contacto y menú
├── lib/sello.ts           # Dibujo del sello de la carpeta
├── assets/app/            # Pantallas de la app web, con datos ficticios
├── assets/marca/          # Logotipo de la Notaría 178
└── styles/global.css      # Colores, tipografías y botones
```

Antes de agregar texto o secciones: la página se redujo a propósito a unas 250 palabras. Lo que no responda una de esas preguntas va dentro de un desplegable, como la comparación de planes.

## Marca

| Color | Uso |
| --- | --- |
| `#740A03` guinda | Color principal |
| `#FFD541` dorado | La línea de la ruta, la nota y el botón principal |
| `#F5E1DC` rosa | Fondo de apoyo |

Títulos en EB Garamond y textos en Rubik, por ser las más cercanas al logotipo de la Notaría 178. Las dos se sirven desde el propio sitio.

## Formulario

El sitio no tiene backend. El formulario redacta el mensaje y lo abre en el WhatsApp de la persona, que es quien lo envía. El número y el correo están en `src/data/sitio.ts`.

## Publicación

`.github/workflows/publicar.yml` compila y publica en GitHub Pages con cada push a `main`. Antes del primer push hay que elegir **Settings → Pages → Source: GitHub Actions**; con la opción anterior (rama `main`, carpeta raíz) el sitio deja de verse, porque ya no hay un `index.html` en la raíz.

Con un dominio propio, cambie `site` y deje `base` en `/` dentro de `astro.config.mjs`.
