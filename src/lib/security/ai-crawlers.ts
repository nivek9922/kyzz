/**
 * Rastreadores que recorren la tienda para entrenar modelos de IA. No traen compradores, y uno de ellos
 * (`meta-externalagent`) pidió el catálogo de otra demo unas 1.500 veces por hora: cada visita consulta el
 * stock y la base de datos no se dormía, cobrándose por hora despierta.
 *
 * No están los que traen clientes: Google y Bing, `facebookexternalhit` (la vista previa de un enlace en
 * WhatsApp o Facebook) ni los asistentes que abren una página porque una persona lo pidió (`ChatGPT-User`).
 */
export const AI_CRAWLERS = [
  'meta-externalagent',
  'GPTBot',
  'ClaudeBot',
  'anthropic-ai',
  'CCBot',
  'Bytespider',
  'PerplexityBot',
  'Amazonbot',
  'Reflectionbot',
  'cohere-ai',
  'Diffbot',
  'Timpibot',
  'ImagesiftBot',
  'Omgilibot',
] as const;

/**
 * Nombres que solo existen en `robots.txt`: Google y Apple rastrean con su robot de siempre y leen aquí
 * si pueden usar lo rastreado para entrenar IA. No llegan como agente de una petición.
 */
export const AI_TRAINING_OPT_OUTS = ['Google-Extended', 'Applebot-Extended'] as const;

const LOWERCASE_CRAWLERS = AI_CRAWLERS.map((crawler) => crawler.toLowerCase());

/** ¿La petición viene de un rastreador de IA? Sin agente, no se sabe: se atiende. */
export function isAiCrawler(userAgent: string | null): boolean {
  if (!userAgent) return false;
  const agent = userAgent.toLowerCase();
  return LOWERCASE_CRAWLERS.some((crawler) => agent.includes(crawler));
}
