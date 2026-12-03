/**
 * Dirección pública de la tienda, sin la barra final. Sin `NEXT_PUBLIC_SITE_URL`, la que Vercel le da al
 * despliegue; fuera de Vercel, la local.
 */
export const siteUrl = () =>
  (
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')
  ).replace(/\/$/, '');

/** Las direcciones que Vercel da a cada proyecto: la demo y sus vistas previas, nunca la tienda abierta. */
const VERCEL_HOST_SUFFIX = '.vercel.app';

/**
 * La tienda todavía corre en la dirección de Vercel, sin su dominio. Es la demo: no debe indexarse, y cada
 * rastreador que la recorre despierta la base de datos, que se cobra por hora despierta.
 */
export const onVercelHost = () => new URL(siteUrl()).hostname.endsWith(VERCEL_HOST_SUFFIX);
