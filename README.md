# Legadoss

Tecnología que deja algo bueno. Sitio web de Legadoss: apps gratuitas que cuidan la atención en vez de capturarla.

Diseño minimalista: tipografía Outfit, mucho espacio en blanco y una hoja de quillay que se dibuja sola en la portada. Las animaciones se desactivan si el sistema pide reducir el movimiento.

## Contenido

| Ruta | Qué es |
| --- | --- |
| `index.html` | Página principal (FarmeaTuCasa, Murmullo y Acertijo) |
| `manifiesto.html` | Manifiesto Legadoss |
| `privacidad-farmeatucasa.html` | Política de privacidad de FarmeaTuCasa |
| `borrar-cuenta-farmeatucasa.html` | Cómo borrar la cuenta y los datos de FarmeaTuCasa (enlace para Google Play) |
| `css/estilos.css` | Estilos compartidos |
| `js/animaciones.js` | Aparición suave de los bloques al bajar |
| `marca/` | Logos, ícono de app, favicon y tipografía, en SVG, PNG, PDF, WebP, JPG e ICO |
| `marca/legadoss-logo.zip` | Todos los recursos de marca en un solo archivo |
| `marca/compartir/legadoss-og.png` | Imagen para compartir en redes (Open Graph, 1200×630) |
| `404.html` | Página de error 404 |
| `robots.txt`, `sitemap.xml` | Indexación para buscadores |
| `llms.txt`, `llms-full.txt` | Resumen y texto completo del sitio para asistentes de IA |
| `site.webmanifest` | Nombre, colores e íconos del sitio |
| `worker/index.js`, `wrangler.jsonc` | Worker que sirve el sitio en Cloudflare |

## Ver el sitio

Es un sitio estático sin dependencias. Los enlaces usan URLs limpias (`/manifiesto`), así que conviene verlo con un servidor local: `npx serve .`

## Publicación

Se publica en **https://legadoss.com** (y `www`, que redirige) con un Worker de Cloudflare llamado `legadoss-web` que sirve estos archivos como assets estáticos. El DNS de `legadoss.com` está en Cloudflare; el correo sigue en Google Workspace (MX, SPF y DKIM). Solo se publican los archivos que usan las páginas (ver `.assetsignore`); el kit de marca completo queda en el repo. Para publicar: `npx wrangler deploy`.

Juegos y apps enlazados: [Acertijo](https://acertijo.legadoss.com).

## SEO y GEO

- Cada página tiene título y descripción propios, URL canónica, Open Graph, tarjeta de X y datos estructurados JSON-LD (Organization, WebSite, apps como `MobileApplication`/`WebApplication`, `FAQPage` y migas de pan).
- La portada tiene preguntas frecuentes visibles, con respuestas cortas y directas que los asistentes de IA pueden citar.
- `robots.txt` permite a buscadores y asistentes de IA (Google, Bing, ChatGPT, Claude, Perplexity, Apple…) y declara las señales de contenido.
- `llms.txt` resume Legadoss para modelos de lenguaje; `llms-full.txt` tiene el texto de todas las páginas.
- El Worker redirige con 301 `www`, `http` y `*.html` a la URL limpia en `https://legadoss.com`, y agrega cabeceras de seguridad y caché.
- Al cambiar una página: actualiza su `dateModified` en el JSON-LD, su `lastmod` en `sitemap.xml` y, si cambia el texto, `llms-full.txt`.

## Marca

- Verde quillay `#1E4D3B` · Claro `#F4F6F2` · Tinta `#1B2A23`
- Tipografía: [Outfit](https://fonts.google.com/specimen/Outfit), grosor 600 para el nombre.
- El símbolo es una hoja de quillay, árbol nativo de Chile.

Los logos con nombre tienen el texto convertido a trazos, así que se ven igual en cualquier programa sin instalar la tipografía. La carpeta `marca/tipografia/` incluye Outfit con su licencia OFL.

Contacto: hola@legadoss.com
