import { useEffect, useState, type RefObject } from 'react';

export function useStickyCheckout(hero: RefObject<HTMLElement | null>, offer: RefObject<HTMLDivElement | null>, final: RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let pastHero = false;
    let offerVisible = false;
    let finalVisible = false;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero.current) pastHero = !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
        if (entry.target === offer.current) offerVisible = entry.isIntersecting;
        if (entry.target === final.current) finalVisible = entry.isIntersecting;
      }
      setVisible(pastHero && !offerVisible && !finalVisible);
    }, { threshold: 0 });
    for (const target of [hero.current, offer.current, final.current]) if (target) observer.observe(target);
    return () => observer.disconnect();
  }, [hero, offer, final]);
  return visible;
}
