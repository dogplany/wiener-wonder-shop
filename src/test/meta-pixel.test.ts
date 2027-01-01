import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { MouseEvent } from 'react';
import { COMPLETE_KIT, PUPPY_PLAN, SPINE_SAFE } from '@/lib/offer';
vi.mock('@/lib/consent', () => ({ canTrack: vi.fn(), readChoice: vi.fn(), onConsentChange: vi.fn(() => () => {}) }));
import { canTrack, readChoice } from '@/lib/consent';

describe('Meta offer tracking', () => {
  beforeEach(() => { vi.resetModules(); vi.clearAllMocks(); window.fbq = vi.fn<(...args: unknown[]) => void>(); window.startPuppyPixel = vi.fn(); });

  it('sends PageView once, then ViewContent only when the choice section is viewed', async () => {
    vi.mocked(canTrack).mockResolvedValue(true); vi.mocked(readChoice).mockReturnValue(null);
    const { startPageTracking, trackPricingView } = await import('@/lib/meta-pixel');
    startPageTracking(); await Promise.resolve(); startPageTracking(); await Promise.resolve();
    const calls = () => vi.mocked(window.fbq!).mock.calls.filter(call => call[0] === 'track');
    expect(calls()).toEqual([['track', 'PageView']]);
    trackPricingView(); trackPricingView();
    expect(calls()).toEqual([['track', 'PageView'], ['track', 'ViewContent', { content_name: 'Dachshund Guide Choices' }]]);
    expect(calls().some(call => call[1] === 'Purchase')).toBe(false);
  });

  it('sends each product name and value before navigation without touching the link', async () => {
    vi.mocked(canTrack).mockResolvedValue(true); vi.mocked(readChoice).mockReturnValue(null);
    const { startPageTracking, handleCheckoutClick } = await import('@/lib/meta-pixel');
    startPageTracking(); await Promise.resolve();
    const event = { preventDefault: vi.fn() } as unknown as MouseEvent<HTMLAnchorElement>;
    for (const product of [PUPPY_PLAN, SPINE_SAFE, COMPLETE_KIT]) {
      handleCheckoutClick(event, product);
      expect(window.fbq).toHaveBeenLastCalledWith('track', 'InitiateCheckout', { content_name: product.name, value: product.price, currency: 'USD' }, { eventID: expect.stringMatching(/^ic-/) });
    }
    expect(event.preventDefault).not.toHaveBeenCalled();
  });

  it('does not load or send when advertising is blocked, including refusal after a grant', async () => {
    vi.mocked(canTrack).mockResolvedValue(false); vi.mocked(readChoice).mockReturnValue('denied');
    const { startPageTracking, handleCheckoutClick, trackPricingView } = await import('@/lib/meta-pixel');
    startPageTracking(); await Promise.resolve(); trackPricingView(); handleCheckoutClick({} as MouseEvent<HTMLAnchorElement>, PUPPY_PLAN);
    expect(window.fbq).not.toHaveBeenCalled(); expect(window.startPuppyPixel).not.toHaveBeenCalled();
    vi.mocked(canTrack).mockResolvedValue(true); vi.mocked(readChoice).mockReturnValue(null);
    startPageTracking(); await Promise.resolve(); vi.mocked(window.fbq!).mockClear();
    vi.mocked(readChoice).mockReturnValue('denied'); handleCheckoutClick({} as MouseEvent<HTMLAnchorElement>, PUPPY_PLAN);
    expect(window.fbq).not.toHaveBeenCalled();
  });
});
