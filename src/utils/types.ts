export interface Category {
  slug: string;
  name: string;
  description: string;
  image: string;
  icon: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  image: string;
  priceCurrent: number;
  priceOriginal?: number | null;
  affiliateLink: string;
  active: boolean;
  featured: boolean;
  rating?: number;
  sold?: number;
  checkedAt?: string;
  /** Preço em outros meios de pagamento, quando o preço principal é no Pix */
  priceOther?: number | null;
  /** Condição do preço principal: 'no Pix' ou 'com cupom' */
  priceNote?: string | null;
}
