export type OfferProduct = {
  id: 'puppy' | 'spine' | 'complete';
  name: string;
  price: number;
  checkoutUrl: string;
};

export const PUPPY_PLAN: OfferProduct = {
  id: 'puppy',
  name: 'The Dachshund Puppy Plan',
  price: 9.99,
  checkoutUrl: 'https://pay.cakto.com.br/pzep8oh_1526349',
};

export const SPINE_SAFE: OfferProduct = {
  id: 'spine',
  name: 'The Spine-Safe Dachshund',
  price: 9.99,
  checkoutUrl: 'https://pay.cakto.com.br/pnb7u3c_1561575',
};

export const COMPLETE_KIT: OfferProduct = {
  id: 'complete',
  name: 'The Complete Dachshund Kit',
  price: 19.99,
  checkoutUrl: 'https://pay.cakto.com.br/w5ugg8j_1562147',
};

export const PRODUCTS = [PUPPY_PLAN, SPINE_SAFE, COMPLETE_KIT] as const;
export const CHECKOUT_URL = PUPPY_PLAN.checkoutUrl;
export const COMPLETE_KIT_GUIDES = [
  { name: 'The Dachshund Puppy Plan', detail: '63 pages' },
  { name: 'The Spine-Safe Dachshund', detail: '24 pages, for adults' },
  { name: 'The First 14 Nights', detail: '' },
  { name: 'The Dachshund Training Toolkit', detail: '26 pages' },
] as const;

export const DEFAULT_EYEBROW = 'For new dachshund puppy owners';
export function getEyebrow(content?: string): string {
  switch (content) {
    case 'video-d': return 'Picking your dachshund up wrong? Start here.';
    case 'video-e': return 'Bought the stairs. He jumps right over them.';
    case 'video-f': return 'Punishing accidents teaches hiding, not holding it.';
    default: return DEFAULT_EYEBROW;
  }
}
