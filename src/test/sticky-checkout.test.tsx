import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useStickyCheckout } from '@/hooks/use-sticky-checkout';

describe('Mobile buy bar visibility', () => {
  let notify: (entries: Partial<IntersectionObserverEntry>[]) => void;
  const hero = { current: document.createElement('section') };
  const offer = { current: document.createElement('section') };
  const final = { current: document.createElement('section') };
  beforeEach(() => {
    vi.stubGlobal('IntersectionObserver', class {
      constructor(callback: typeof notify) { notify = callback; }
      observe() {} disconnect() {}
    });
  });
  afterEach(() => vi.unstubAllGlobals());
  const entry = (target: HTMLElement, isIntersecting: boolean, bottom = -1) => ({ target, isIntersecting, boundingClientRect: { bottom } as DOMRectReadOnly });
  it('appears only after scrolling past the hero', () => {
    const { result } = renderHook(() => useStickyCheckout(hero, offer, final));
    expect(result.current).toBe(false);
    act(() => notify([entry(hero.current, false, 100)])); expect(result.current).toBe(false);
    act(() => notify([entry(hero.current, false)])); expect(result.current).toBe(true);
    act(() => notify([entry(hero.current, true)])); expect(result.current).toBe(false);
  });
  it('hides while any part of the pricing section is visible', () => {
    const { result } = renderHook(() => useStickyCheckout(hero, offer, final));
    act(() => notify([entry(hero.current, false), entry(offer.current, true)])); expect(result.current).toBe(false);
    act(() => notify([entry(offer.current, false)])); expect(result.current).toBe(true);
  });
  it('hides for the final CTA and returns when it leaves', () => {
    const { result } = renderHook(() => useStickyCheckout(hero, offer, final));
    act(() => notify([entry(hero.current, false), entry(final.current, true)])); expect(result.current).toBe(false);
    act(() => notify([entry(final.current, false)])); expect(result.current).toBe(true);
  });
});
