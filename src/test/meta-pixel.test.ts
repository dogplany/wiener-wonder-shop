import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { MouseEvent } from 'react';
vi.mock('@/lib/consent', () => ({ canTrack: vi.fn(), readChoice: vi.fn(), onConsentChange: vi.fn(() => () => {}) }));
import { canTrack, readChoice } from '@/lib/consent';

describe('Meta offer tracking', () => {
  beforeEach(() => { vi.resetModules(); vi.clearAllMocks(); window.fbq = vi.fn<(...args: unknown[]) => void>(); window.startPuppyPixel = vi.fn(); });
  it('sends the requested load events exactly once with USD 9.99, never Purchase', async () => {
    vi.mocked(canTrack).mockResolvedValue(true); vi.mocked(readChoice).mockReturnValue(null);
    const { startPageTracking } = await import('@/lib/meta-pixel');
    startPageTracking(); await Promise.resolve(); startPageTracking(); await Promise.resolve();
    const calls = vi.mocked(window.fbq!).mock.calls.filter(call => call[0] === 'track');
    expect(calls).toEqual([['track', 'PageView'], ['track', 'ViewContent', { content_name: 'The Dachshund Puppy Plan', value: 9.99, currency: 'USD' }]]);
  });
  it('sends InitiateCheckout before navigation without touching the checkout link', async () => {
    vi.mocked(canTrack).mockResolvedValue(true); vi.mocked(readChoice).mockReturnValue(null);
    const { startPageTracking, handleCheckoutClick } = await import('@/lib/meta-pixel');
    startPageTracking(); await Promise.resolve();
    const event = { preventDefault: vi.fn() } as unknown as MouseEvent<HTMLAnchorElement>;
    handleCheckoutClick(event);
    expect(window.fbq).toHaveBeenLastCalledWith('track', 'InitiateCheckout', { value: 9.99, currency: 'USD' });
    expect(event.preventDefault).not.toHaveBeenCalled();
  });
  it('does not load or send when advertising is blocked, including refusal after a grant', async () => {
    vi.mocked(canTrack).mockResolvedValue(false); vi.mocked(readChoice).mockReturnValue('denied');
    const { startPageTracking, handleCheckoutClick } = await import('@/lib/meta-pixel');
    startPageTracking(); await Promise.resolve(); handleCheckoutClick({} as MouseEvent<HTMLAnchorElement>);
    expect(window.fbq).not.toHaveBeenCalled(); expect(window.startPuppyPixel).not.toHaveBeenCalled();
    vi.mocked(canTrack).mockResolvedValue(true); vi.mocked(readChoice).mockReturnValue(null);
    startPageTracking(); await Promise.resolve(); vi.mocked(window.fbq!).mockClear();
    vi.mocked(readChoice).mockReturnValue('denied'); handleCheckoutClick({} as MouseEvent<HTMLAnchorElement>);
    expect(window.fbq).not.toHaveBeenCalled();
  });
});