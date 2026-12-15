import type { APIRoute } from 'astro';
import { business } from '../data/business';
// O sitemap real é /sitemap.xml. A regra geral inclui crawlers de pesquisa e
// acesso por usuários; preserva também a política aberta de treinamento existente.
export const GET: APIRoute = () => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${business.url}/sitemap.xml\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
