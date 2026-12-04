import categoriesData from '@/data/categories.json';
import productsData from '@/data/products.json';
import type { Category, Product } from './types';

export const categories = categoriesData as Category[];
export const allProducts = (productsData as Product[]).filter((p) => p.active);

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getProductsByCategory(slug: string): Product[] {
  return allProducts.filter((p) => p.category === slug);
}

export function getFeaturedProducts(): Product[] {
  return allProducts.filter((p) => p.featured);
}

export function getOfferProducts(): Product[] {
  return allProducts.filter(
    (p) =>
      typeof p.priceOriginal === 'number' &&
      p.priceOriginal > p.priceCurrent
  );
}

export function getProductBySlug(slug: string): Product | undefined {
  return allProducts.find((p) => p.slug === slug);
}

export function getTopSold(category?: string, n = 12): Product[] {
  return allProducts
    .filter((p) => !category || p.category === category)
    .slice()
    .sort((a, b) => (b.sold ?? 0) - (a.sold ?? 0) || (b.rating ?? 0) - (a.rating ?? 0))
    .slice(0, n);
}

export function getByMaxPrice(max: number, min = 0, n = 12): Product[] {
  return allProducts
    .filter((p) => p.priceCurrent <= max && p.priceCurrent > min)
    .slice()
    .sort((a, b) => (b.sold ?? 0) - (a.sold ?? 0))
    .slice(0, n);
}

export function getBiggestDiscounts(n = 12): Product[] {
  return getOfferProducts()
    .slice()
    .sort((a, b) => (discountPercent(b.priceCurrent, b.priceOriginal) ?? 0) - (discountPercent(a.priceCurrent, a.priceOriginal) ?? 0))
    .slice(0, n);
}

export function formatSold(n?: number): string | null {
  if (!n) return null;
  if (n >= 1000) return `+${Math.round(n / 1000)} mil vendidos`;
  return `+${n} vendidos`;
}

export function formatCheckedAt(iso?: string): string | null {
  if (!iso) return null;
  const [, m, d] = iso.split('-');
  return `${d}/${m}`;
}

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function discountPercent(current: number, original?: number | null): number | null {
  if (typeof original !== 'number' || !Number.isFinite(original) || !Number.isFinite(current)) return null;
  if (original <= current || original <= 0) return null;
  return Math.round(((original - current) / original) * 100);
}

export const site = {
  name: 'Vitrini Mix',
  // Tema de Natal (luzes, gorro, neve, brilhos e fogos). Troque para false depois das festas.
  christmas: true,
  slogan: 'Achados que facilitam sua vida!',
  tagline: 'Achados que facilitam sua vida!',
  description:
    'A Vitrini Mix é uma vitrine de achadinhos e oportunidades. Encontre produtos de diversas categorias e compre com segurança no Mercado Livre.',
  url: 'https://vitrine-mixx.otnatec.workers.dev',
  email: 'contato@vitrinimix.com.br',
  instagram: 'https://instagram.com/vitrinimix',
  facebook: 'https://facebook.com/vitrinimix',
  youtube: 'https://youtube.com/@vitrinimix',
  pinterest: 'https://pinterest.com/vitrinimix',
  whatsapp: 'https://wa.me/5500000000000'
};
