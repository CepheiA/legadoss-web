// legadoss.com: sitio estático servido desde Workers Static Assets.
// - www y http redirigen (301) a https://legadoss.com
// - /pagina.html y /index.html redirigen (301) a la URL limpia (/pagina, /)
// - Agrega cabeceras de seguridad, caché y tipos de contenido.
const HOST = 'legadoss.com';

const TYPES = {
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === `www.${HOST}` || url.protocol === 'http:') {
      url.hostname = HOST;
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    if (!url.pathname.startsWith('/marca/')) {
      const clean = url.pathname.replace(/(^|\/)index(\.html)?$/, '$1').replace(/\.html$/, '');
      if (clean !== url.pathname && url.pathname !== '/404.html') {
        url.pathname = clean || '/';
        return Response.redirect(url.toString(), 301);
      }
    }

    const res = await env.ASSETS.fetch(request);
    const out = new Response(res.body, res);
    const h = out.headers;
    const path = url.pathname;
    const ext = path.match(/\.[a-z0-9]+$/i)?.[0]?.toLowerCase() ?? '';

    h.set('X-Content-Type-Options', 'nosniff');
    h.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    h.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    h.set('Strict-Transport-Security', 'max-age=31536000');
    if (TYPES[ext]) h.set('Content-Type', TYPES[ext]);

    if (res.status === 200) {
      if (/^\/(css|js)\//.test(path) && url.searchParams.has('v')) {
        h.set('Cache-Control', 'public, max-age=31536000, immutable');
      } else if (path.startsWith('/marca/')) {
        h.set('Cache-Control', 'public, max-age=604800');
      } else if (ext === '.txt' || ext === '.xml' || ext === '.webmanifest') {
        h.set('Cache-Control', 'public, max-age=3600');
      }
    }
    if (path.startsWith('/llms')) h.set('X-Robots-Tag', 'noindex');
    return out;
  },
};
