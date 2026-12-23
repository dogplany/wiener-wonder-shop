import { describe, expect, it } from 'vitest';
import { CHECKOUT_URL, getEyebrow, DEFAULT_EYEBROW } from '@/lib/offer';
describe('Ad message matching', () => {
 it('uses the default for absent, video-a and unknown content', () => { expect(getEyebrow()).toBe(DEFAULT_EYEBROW); expect(getEyebrow('video-a')).toBe(DEFAULT_EYEBROW); expect(getEyebrow('other')).toBe(DEFAULT_EYEBROW); });
 it('matches video-d lifting concerns', () => expect(getEyebrow('video-d')).toBe('Picking your dachshund up wrong? Start here.'));
 it('matches video-e stairs concerns', () => expect(getEyebrow('video-e')).toBe('Bought the stairs. He jumps right over them.'));
 it('matches video-f punishment concerns', () => expect(getEyebrow('video-f')).toBe('Punishing accidents teaches hiding, not holding it.'));
 it('uses the supplied checkout destination', () => expect(CHECKOUT_URL).toBe('https://pay.cakto.com.br/pzep8oh_1526349'));
});
