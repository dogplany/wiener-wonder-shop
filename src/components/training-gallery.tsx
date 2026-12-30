import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel';
import ramp from '@/assets/ramp-use.asset.json';
import hold from '@/assets/safe-hold.asset.json';
import potty from '@/assets/potty-praise.asset.json';
import toy from '@/assets/rope-toy.asset.json';
import kit from '@/assets/guide-kit.asset.json';

export const GALLERY_INTERVAL = 4000;
const slides = [
  { image: ramp.url, caption: 'Ramps, taught the calm way', alt: 'Dachshund puppy walking up a carpeted ramp toward a sofa' },
  { image: hold.url, caption: 'The spine-safe way to pick her up', alt: 'Hands supporting a dachshund puppy under the chest and rear, keeping the back level' },
  { image: potty.url, caption: 'Praise the right spot', alt: 'Dachshund puppy on a potty pad receiving praise and a treat' },
  { image: toy.url, caption: 'Redirect the biting', alt: 'Dachshund puppy chewing a rope toy on an ivory rug' },
  { image: kit.url, caption: 'Printable kit mockup', alt: 'Green and cream flat-lay mockup of The Dachshund Puppy Plan, calendar and checklists' },
];

export function TrainingGallery() {
  const [api, setApi] = useState<CarouselApi>();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const region = useRef<HTMLElement>(null);
  const pause = useCallback(() => setPlaying(false), []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPlaying(!media.matches);
    const preference = () => { if (media.matches) setPlaying(false); };
    media.addEventListener('change', preference);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false), { threshold: .2 });
    if (region.current) observer.observe(region.current);
    return () => { media.removeEventListener('change', preference); observer.disconnect(); };
  }, []);

  useEffect(() => {
    if (!api) return;
    const select = () => setIndex(api.selectedScrollSnap());
    select(); api.on('select', select); api.on('pointerDown', pause);
    return () => { api.off('select', select); api.off('pointerDown', pause); };
  }, [api, pause]);

  useEffect(() => {
    if (!api || !playing || !visible) return;
    const timer = window.setInterval(() => { if (!document.hidden) api.scrollNext(); }, GALLERY_INTERVAL);
    return () => window.clearInterval(timer);
  }, [api, playing, visible]);

  const go = (n: number) => { pause(); api?.scrollTo(n); };
  return <section ref={region} className="wrap gallery-section reveal" aria-label="Training and product gallery">
    <Carousel opts={{ loop: true }} setApi={setApi} aria-label="Training photos and product mockup" onTouchStart={pause} onKeyDownCapture={(event) => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); go(index + (event.key === 'ArrowRight' ? 1 : -1)); } }}>
      <CarouselContent>{slides.map((slide, i) => <CarouselItem key={slide.caption} aria-label={`${i + 1} of ${slides.length}`} aria-hidden={i !== index}><figure className="gallery-slide"><img src={slide.image} alt={slide.alt} width={1100} height={825} loading="lazy" decoding="async"/><figcaption>{slide.caption}</figcaption></figure></CarouselItem>)}</CarouselContent>
    </Carousel>
    <div className="gallery-controls"><button type="button" aria-label="Previous photo" onClick={() => { pause(); api?.scrollPrev(); }}><ArrowLeft size={18}/></button><div className="gallery-dots">{slides.map((slide, i) => <button type="button" key={slide.caption} aria-label={`Show photo ${i + 1}`} aria-current={i === index ? 'true' : undefined} onClick={() => go(i)}><span/></button>)}</div><button type="button" aria-label="Next photo" onClick={() => { pause(); api?.scrollNext(); }}><ArrowRight size={18}/></button><button type="button" className="gallery-play" onClick={() => setPlaying(p => !p)}>{playing ? <Pause size={14}/> : <Play size={14}/>} {playing ? 'Pause slideshow' : 'Play slideshow'}</button></div>
    <p className="gallery-note">Illustrative training photos and a printable-kit mockup. Digital files only — nothing is shipped. Swipe to explore.</p>
  </section>;
}
