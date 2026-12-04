import { allProducts, categories } from '@/utils/data';

// Índice leve para a busca instantânea do cabeçalho.
export function GET() {
  const catName = Object.fromEntries(categories.map((c) => [c.slug, c.name]));
  const data = allProducts.map((p) => ({
    n: p.name,
    u: `/produto/${p.slug}/`,
    i: p.image,
    p: p.priceCurrent,
    c: catName[p.category] ?? '',
    s: p.sold ?? 0,
    l: p.affiliateLink
  }));
  return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
