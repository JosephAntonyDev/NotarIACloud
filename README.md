<p align="center">
  <a href="https://notariacloud.alitzelkokoro.workers.dev/">
    <img src=".github/readme/portada.png" alt="NotarIA Cloud. Sepa en qué va cada escritura: una carpeta de la Notaría 178 avanza de Pendiente a Aprobado y queda sellada." width="100%">
  </a>
</p>

<p align="center">
  Página de <b>NotarIA Cloud</b>, el sistema donde una notaría lleva sus expedientes:<br>
  qué falta, quién lo tiene y en qué paso va.
</p>

<p align="center">
  <a href="https://notariacloud.alitzelkokoro.workers.dev/"><b>Ver el sitio</b></a> · <a href="https://notaria-mockup.alitzelkokoro.workers.dev"><b>Probar la demo</b></a>
</p>

## Desarrollo

Sitio estático hecho con [Astro 7](https://astro.build), sin framework de cliente. Requiere Node 22.23 o superior.

```bash
npm install
npm run dev       # http://localhost:4330
npm run check     # revisión de tipos
npm run build     # genera dist/
npm run preview   # sirve dist/ en http://localhost:4331
```

## Estructura

```
├── public/logo.svg        # Icono del sitio
├── src/
│   ├── pages/index.astro  # Orden de las secciones
│   ├── components/        # Una sección por archivo, con sus estilos y su script
│   ├── data/              # Lo que cambia seguido: precios, contacto, demo y menú
│   ├── lib/               # Trazo del logo y dibujo del sello
│   ├── assets/app/        # Pantallas de la app web, con datos ficticios
│   ├── assets/marca/      # Logotipo y portada de la carpeta de la Notaría 178
│   └── styles/global.css  # Colores, tipografías y botones
├── .github/readme/        # Imágenes de este README
├── wrangler.jsonc         # Publicación en Cloudflare
└── .github/workflows/     # Copia en GitHub Pages
```

Cada sección responde una sola pregunta:

| Pregunta | Componente |
| --- | --- |
| Qué es y para qué sirve | `Portada`, con la carpeta 3D de `Carpeta` |
| Qué hace | `Hace` |
| Dónde se instala | `Donde` |
| Cuánto cuesta | `Precios` |
| Cómo probarlo | Botón de `Portada` y de `Barra`, que abren la demo web |
| Cómo pedir una demostración | `Contacto` |

La página es corta a propósito. Lo que no responda una de estas preguntas va dentro de un desplegable, como la comparación de planes.

## Marca

| Logotipo | Icono | Sello |
| :---: | :---: | :---: |
| <img src=".github/readme/logotipo.png" alt="Logotipo de NotarIA Cloud" width="260"> | <img src=".github/readme/icono.png" alt="Icono de NotarIA Cloud: una N con trazo de pluma" width="260"> | <img src=".github/readme/sello.png" alt="Sello de aprobado con líneas entrelazadas" width="260"> |
| `src/components/Marca.astro` | `public/logo.svg` | `src/lib/sello.ts` |

El sello imita el tejido de líneas de los folios notariales. Se dibuja a partir de un número de expediente: el mismo número da siempre el mismo sello.

| Color | Uso |
| --- | --- |
| `#740A03` guinda | Color principal |
| `#FFD541` dorado | La línea de la ruta, la nota y el botón principal |
| `#C07D30` bronce | Icono |
| `#F5E1DC` rosa | Fondo de apoyo |

Los títulos van en EB Garamond y los textos en Rubik, por ser las más cercanas al logotipo de la Notaría 178. Las dos se sirven desde el propio sitio.

## Formulario

El sitio no tiene servidor. El formulario redacta el mensaje y lo abre en el WhatsApp de la persona, que es quien lo envía. El número, el correo, el horario y las oficinas están en `src/data/sitio.ts`.

## Demo web

Los botones «Pruébelo ahora mismo» y «Probar la demo» abren la demo, que vive en otro repositorio. Su dirección está en `src/data/sitio.ts`.

## Publicación

Cada push a `main` publica el sitio en Cloudflare. El proyecto usa:

| Ajuste | Valor |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

El `name` de `wrangler.jsonc` debe ser igual al nombre del proyecto en Cloudflare. Con un dominio propio, cambie `site` en `astro.config.mjs`.

`.github/workflows/publicar.yml` mantiene además una copia en GitHub Pages, dentro de `/NotarIACloud/`.
