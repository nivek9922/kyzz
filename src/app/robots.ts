import type { MetadataRoute } from 'next';
import { AI_CRAWLERS, AI_TRAINING_OPT_OUTS } from '@/lib/security/ai-crawlers';
import { onVercelHost, siteUrl } from '@/lib/site-url';

export default function robots(): MetadataRoute.Robots {
  // La demo en *.vercel.app no se rastrea: no es la tienda abierta, y un rastreador que pide el catálogo
  // cada pocos segundos mantiene despierta la base de datos todo el día.
  if (onVercelHost()) return { rules: { userAgent: '*', disallow: '/' } };

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // Rutas privadas / transaccionales — no deben indexarse
        disallow: [
          '/admin',
          '/checkout',
          '/orders',
          '/profile',
          '/cart',
          '/wishlist',
          '/devoluciones',
          '/api',
          '/auth',
        ],
      },
      // Los rastreadores de IA, fuera de toda la tienda. El proxy además les cierra la puerta a los que no lo respetan.
      { userAgent: [...AI_CRAWLERS, ...AI_TRAINING_OPT_OUTS], disallow: '/' },
    ],
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
