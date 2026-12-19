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

## Ver el sitio

Es un sitio estático sin dependencias. Abre `index.html` en el navegador.

## Publicación

Se publica en **https://legadoss.com** (y `www`, que redirige) con un Worker de Cloudflare llamado `legadoss-web` que sirve estos archivos como assets estáticos. El DNS de `legadoss.com` está en Cloudflare; el correo sigue en Google Workspace (MX, SPF y DKIM). Solo se publican los archivos que usan las páginas (HTML, `css/`, `js/`, el favicon y la tipografía); el kit de marca completo queda en el repo.

Juegos y apps enlazados: [Acertijo](https://acertijo.legadoss.com).

## Marca

- Verde quillay `#1E4D3B` · Claro `#F4F6F2` · Tinta `#1B2A23`
- Tipografía: [Outfit](https://fonts.google.com/specimen/Outfit), grosor 600 para el nombre.
- El símbolo es una hoja de quillay, árbol nativo de Chile.

Los logos con nombre tienen el texto convertido a trazos, así que se ven igual en cualquier programa sin instalar la tipografía. La carpeta `marca/tipografia/` incluye Outfit con su licencia OFL.

Contacto: hola@legadoss.com
