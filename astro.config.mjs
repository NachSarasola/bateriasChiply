import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import node from '@astrojs/node';

const SITE_URL = process.env.SITE_URL ?? 'https://baterias-chiply.pages.dev';

// Astro solo confia en el Host y en los X-Forwarded-* del proxy si el dominio esta en
// esta lista; si no, cree que el sitio es http://localhost y su chequeo de origen
// rechaza TODO POST (login y guardado del panel). Railway sirve detras de un proxy
// HTTPS, asi que hace falta. SITE_URL tiene que estar definida al hacer el build
// (en Railway las variables del servicio tambien llegan al build).
const dominiosPermitidos = [
  { protocol: 'https', hostname: '**.up.railway.app' },
  { protocol: 'https', hostname: new URL(SITE_URL).hostname },
  { protocol: 'http', hostname: 'localhost' },
  { protocol: 'http', hostname: '127.0.0.1' },
];

export default defineConfig({
  // Dominio definitivo pendiente: lo define Chiply. SITE_URL lo pisa en Railway.
  site: SITE_URL,
  security: { allowedDomains: dominiosPermitidos },
  integrations: [tailwind()],

  // El sitio publico es una sola pagina, asi que no hay nada que prefetchear entre
  // secciones. Queda activo solo para el panel, que si tiene navegacion real.
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  server: { host: true, port: Number(process.env.PORT) || 4321 },

  // El catalogo vive en Postgres y cambia desde /admin en cualquier momento: se
  // renderiza en cada visita, no hay build estatico que quede desactualizado.
  output: 'server',
  // Las fotos ya llegan optimizadas (resize en el navegador antes de subirlas, ver
  // FotoUploader), asi que no hace falta ningun image service.
  image: { service: { entrypoint: 'astro/assets/services/noop' } },
  adapter: node({ mode: 'standalone' }),
});
