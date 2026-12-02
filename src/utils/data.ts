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

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function discountPercent(current: number, original?: number | null): number | null {
  if (typeof original !== 'number' || !Number.isFinite(original) || !Number.isFinite(current)) return null;
  if (original <= current || original <= 0) return null;
  return Math.round(((original - current) / original) * 100);
}

export const site = {
  name: 'Vitrine Mix',
  tagline: 'Achados e ofertas do Mercado Livre em um só lugar',
  description:
    'A Vitrine Mix é uma vitrine multicategorias que reúne produtos e oportunidades do Mercado Livre. Compare, descubra e acesse ofertas com transparência.',
  url: 'https://vitrine-mix.pages.dev',
  email: 'contato@vitrinemix.com.br',
  instagram: 'https://instagram.com/vitrinemix',
  whatsapp: 'https://wa.me/5500000000000'
};
