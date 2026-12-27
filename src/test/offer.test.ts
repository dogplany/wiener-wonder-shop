import { describe, expect, it } from 'vitest';
import { CHECKOUT_URL, COMPLETE_KIT, COMPLETE_KIT_GUIDES, DEFAULT_EYEBROW, PRODUCTS, PUPPY_PLAN, SPINE_SAFE, getEyebrow } from '@/lib/offer';

describe('Ad message matching', () => {
  it('uses the default for absent, video-a and unknown content', () => { expect(getEyebrow()).toBe(DEFAULT_EYEBROW); expect(getEyebrow('video-a')).toBe(DEFAULT_EYEBROW); expect(getEyebrow('other')).toBe(DEFAULT_EYEBROW); });
  it('matches video-d lifting concerns', () => expect(getEyebrow('video-d')).toBe('Picking your dachshund up wrong? Start here.'));
  it('matches video-e stairs concerns', () => expect(getEyebrow('video-e')).toBe('Bought the stairs. He jumps right over them.'));
  it('matches video-f punishment concerns', () => expect(getEyebrow('video-f')).toBe('Punishing accidents teaches hiding, not holding it.'));
});

describe('Offer choices', () => {
  it('keeps all three exact Cakto destinations', () => {
    expect(PRODUCTS.map(item => item.checkoutUrl)).toEqual([
      'https://pay.cakto.com.br/pzep8oh_1526349',
      'https://pay.cakto.com.br/pnb7u3c_1561575',
      'https://pay.cakto.com.br/w5ugg8j_1562147',
    ]);
    expect(CHECKOUT_URL).toBe(PUPPY_PLAN.checkoutUrl);
  });
  it('uses the supplied product names and prices', () => {
    expect(PUPPY_PLAN).toMatchObject({ name: 'The Dachshund Puppy Plan', price: 9.99 });
    expect(SPINE_SAFE).toMatchObject({ name: 'The Spine-Safe Dachshund', price: 9.99 });
    expect(COMPLETE_KIT).toMatchObject({ name: 'The Complete Dachshund Kit', price: 19.99 });
  });
  it('lists exactly the four confirmed kit guides', () => {
    expect(COMPLETE_KIT_GUIDES.map(guide => guide.name)).toEqual([
      'The Dachshund Puppy Plan',
      'The Spine-Safe Dachshund',
      'The First 14 Nights',
      'The Dachshund Training Toolkit',
    ]);
  });
});
