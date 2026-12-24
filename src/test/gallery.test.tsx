import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { useEffect } from 'react';
const { next, api } = vi.hoisted(() => {
 const next = vi.fn();
 return { next, api: { selectedScrollSnap: () => 0, on: vi.fn(), off: vi.fn(), scrollNext: next, scrollPrev: vi.fn(), scrollTo: vi.fn() } };
});
vi.mock('@/components/ui/carousel', () => ({
 Carousel: ({ setApi, children }: any) => { useEffect(() => { setApi(api); }, [setApi]); return <div>{children}</div>; },
 CarouselContent: ({ children }: any) => <div>{children}</div>,
 CarouselItem: ({ children }: any) => <div>{children}</div>,
}));
import { TrainingGallery } from '@/components/training-gallery';
describe('Gallery playback', () => {
 beforeEach(() => {
  vi.useFakeTimers(); next.mockClear();
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() }));
  vi.stubGlobal('IntersectionObserver', class { constructor(callback: any) { callback([{ isIntersecting: true }]); } observe() {} disconnect() {} });
 });
 afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });
 it('advances every four seconds, not sooner', () => {
  render(<TrainingGallery/>);
  act(() => vi.advanceTimersByTime(3999)); expect(next).not.toHaveBeenCalled();
  act(() => vi.advanceTimersByTime(1)); expect(next).toHaveBeenCalledTimes(1);
 });
 it('stops when the pause button is used', () => {
  render(<TrainingGallery/>); fireEvent.click(screen.getByRole('button', { name: 'Pause slideshow' }));
  act(() => vi.advanceTimersByTime(8000)); expect(next).not.toHaveBeenCalled();
 });
 it('does not start for reduced motion', () => {
  vi.stubGlobal('matchMedia', () => ({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() }));
  render(<TrainingGallery/>); act(() => vi.advanceTimersByTime(8000)); expect(next).not.toHaveBeenCalled();
 });
});
