import { createFileRoute, Link } from '@tanstack/react-router';
import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Brain, CalendarDays, Check, Hand, Home, Moon, PawPrint, Printer, ShieldCheck, Stethoscope, Volume2, Play } from 'lucide-react';
import type { ReactNode } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { COMPLETE_KIT, COMPLETE_KIT_GUIDES, PUPPY_PLAN, SPINE_SAFE, type OfferProduct, getEyebrow } from '@/lib/offer';
import hero from '@/assets/hero.asset.json';
import product from '@/assets/puppy-plan-product.asset.json';
import videoPoster from '@/assets/puppy-final-home.asset.json';
import { useStickyCheckout } from '@/hooks/use-sticky-checkout';
const TrainingGallery = lazy(() =>  import('@/components/training-gallery').then((m) => ({ default: m.TrainingGallery })),);
import { handleCheckoutClick, startPageTracking, trackPricingView } from '@/lib/meta-pixel';

const purchaseReassurance = '7-day money-back guarantee · Instant download';
const digitalLabel = 'Digital PDF guide + printable kit — instant download, nothing is shipped by mail';
const title = 'The Dachshund Puppy Plan — 21 Days to a Calm, Trained Pup (Spine-Safe)';
const description = 'Choose a digital dachshund guide: the 21-day Puppy Plan, the adult Spine-Safe guide, or all four guides in The Complete Dachshund Kit. Instant download and a 7-day money-back guarantee.';

export const Route = createFileRoute('/')({
  validateSearch: (search: Record<string, unknown>): { utm_content?: string } => typeof search['utm_content'] === 'string' ? { utm_content: search['utm_content'] } : {},
  head: () => ({ meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: PuppyPlan,
});

function Checkout({ product: item, children }: { product: OfferProduct; children: ReactNode }) {
  return <a href={item.checkoutUrl} onClick={(event) => handleCheckoutClick(event, item)} data-cta="checkout" data-product={item.id} className="checkout">{children}<ArrowRight size={19} aria-hidden="true" /></a>;
}

function SectionHeading({ children, subtitle }: { children: ReactNode; subtitle?: string }) {
  return <div className="section-heading"><h2>{children}</h2>{subtitle && <p>{subtitle}</p>}</div>;
}

function ProductFigure({ className = '' }: { className?: string }) {
  return <figure className={`product-figure reveal price-reveal ${className}`}><img src={product.url} alt="3D product mockup of The Dachshund Puppy Plan book, tablet and printable cards" width={1408} height={1760} loading="lazy"/><figcaption>{digitalLabel}</figcaption></figure>;
}

function ChoiceCard({ product: item, label, description: copy, items, buttonLabel, featured = false, separateValue }: { product: OfferProduct; label: string; description: string; items: readonly string[]; buttonLabel: string; featured?: boolean; separateValue?: string }) {
  return <article className={`choice-card ${featured ? 'featured' : ''}`}>
    {featured && <span className="choice-badge">Best Value</span>}
    <span className="choice-label">{label}</span>
    <h3>{item.name}</h3>
    <p className="choice-description">{copy}</p>
    <ul className="choice-list">{items.map(text => <li key={text}><Check size={16} aria-hidden="true"/>{text}</li>)}</ul>
    {separateValue && <p className="choice-separate">Separate value: <s>US$ 29.96</s></p>}
    <div className="choice-price">US$ {item.price.toFixed(2)}<span>one-time payment</span></div>
    <Checkout product={item}>{buttonLabel}</Checkout>
  </article>;
}

const pains = [
  [Home, 'Puppy pads everywhere… and the pee everywhere else'],
  [Hand, 'Nipping hands, shoes, and furniture'],
  [Volume2, 'Barking at every sound, crying at night'],
  [ShieldCheck, 'Jumping off the couch while you hold your breath'],
  [Moon, "Googling at 2 a.m.: 'am I doing this wrong?'"],
] as const;

const contents = [
  [BookOpen, '63-page guide', 'Breed-specific guidance for potty training, biting, barking, calm alone time, and more.'],
  [CalendarDays, '21-day plan', 'One focused, 10-minute floor-level lesson each day.'],
  [ShieldCheck, 'Spine-Safe Home chapter', 'Ramps, harness setup, and safe lifting and carrying.'],
  [Printer, 'Printable kit', '21-day calendar, potty diary, command cards, and checklists.'],
  [Brain, '15 scent games', 'Little games for a curious nose — tire the brain, not the back.'],
  [Stethoscope, 'When-to-call-the-vet checklist', 'Know the red flags. Your veterinarian always comes first.'],
] as const;

const kitItems = COMPLETE_KIT_GUIDES.map(guide => guide.detail ? `${guide.name} — ${guide.detail}` : guide.name);
const faqs = [
  ['I only have a few minutes a day. Will this work?', 'That is exactly why each lesson is 10 minutes, at floor level, once a day. Short and consistent beats long and occasional with a dachshund.'],
  ['My puppy arrives in a few weeks. Should I wait?', 'Read Day 1 before arrival instead: pen, potty spot and first-night routine ready means a calm first night, not improvising at 2 a.m.'],
  ['I already watch free videos. Why a guide?', 'Videos are scattered tips. This is the day-by-day order, made only for dachshunds — what to do today, tomorrow, and when to move on.'],
  ['My puppy is 8 weeks old. Is it too early?', 'No. Start with the gentle first-week lessons; the plan notes what’s age-appropriate. Keep sessions gentle and follow your veterinarian’s guidance.'],
  ['Standard or miniature dachshund?', 'Both. The routines and spine-safe guidance apply to standard and miniature dachshunds.'],
  ['How do I get the guide after paying?', 'You’ll get an instant download link right after checkout, plus a copy by email.'],
  ['Is this a substitute for a vet or trainer?', 'No. It’s an educational guide. The “when to call the vet” chapter helps you spot red flags early, and your vet always comes first for health concerns.'],
  ['What if it doesn’t work for us?', 'You have a 7-day money-back guarantee. Email us within 7 days for a full refund. Support contact: dogplany@gmail.com.'],
];

function PuppyPlan() {
  const { utm_content } = Route.useSearch();
  const heroRef = useRef<HTMLElement>(null);
  const offerRef = useRef<HTMLElement>(null);
  const finalRef = useRef<HTMLElement>(null);
  const stickyVisible = useStickyCheckout(heroRef, offerRef, finalRef);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    const stopTracking = startPageTracking();
    const reveal = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('revealed'); reveal.unobserve(entry.target); } }), { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach((el) => reveal.observe(el));
    const pricingObserver = new IntersectionObserver((entries) => {
      if (entries.some(entry => entry.isIntersecting)) {
        trackPricingView();
        pricingObserver.disconnect();
      }
    }, { threshold: 0.2 });
    if (offerRef.current) pricingObserver.observe(offerRef.current);
    return () => { reveal.disconnect(); pricingObserver.disconnect(); stopTracking(); };
  }, []);

  return <div className="site" data-ready={ready ? 'true' : 'false'}>
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="topbar"><ShieldCheck size={14} aria-hidden="true" />Digital Guides <span>·</span> Instant Download <span>·</span> 7-Day Guarantee</div>
    <header className="header wrap">
      <a href="#" className="brand" aria-label="The Dachshund Puppy Plan home"><span className="brand-icon"><PawPrint size={24}/></span><span>The Dachshund<span>Puppy Plan</span></span></a>
      <nav aria-label="Main navigation"><a href="#how-it-works">How it works</a><a href="#inside">What’s inside</a><a href="#faq">FAQs</a></nav>
      <a href="#choose-plan" className="header-cta">Choose your plan <ArrowUpRight size={16}/></a>
    </header>
    <main id="main">
      <section className="hero wrap" ref={heroRef}>
        <div className="hero-copy">
          <div className="hero-eyebrow"><span className="small-dot"/>{getEyebrow(utm_content)}</div>
          <h1>A calmer, trained dachshund puppy <span className="highlight">in 21 days</span> — without yelling, and without risking that long little back.</h1>
          <p className="hero-description">One 10-minute, floor-level lesson a day. Potty, biting, barking, crying, and calm alone time — built specifically for dachshunds, not generic puppy advice.</p>
          <Checkout product={PUPPY_PLAN}>Get Instant Access — $9.99</Checkout>
          <div className="micro-trust"><ShieldCheck size={13}/><span>{purchaseReassurance}</span></div>
          <div className="hero-checks"><span><Check size={14}/>63-page PDF</span><span><Check size={14}/>Printable kit included</span><span><Check size={14}/>Standard & miniature</span></div>
        </div>
        <div className="hero-visual">
          <div className="editorial-seal" aria-label="21 days, spine-safe, no yelling"><svg viewBox="0 0 120 120" aria-hidden="true"><defs><path id="seal-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"/></defs><text><textPath href="#seal-circle" textLength="276">21 DAYS • SPINE-SAFE • NO YELLING • </textPath></text></svg><PawPrint size={30} aria-hidden="true"/></div>
          <img className="hero-photo" src={hero.url} alt="Happy miniature dachshund puppy on an ivory rug beside a small dog ramp in a sunny living room" fetchPriority="high" width={1152} height={1440}/>
          <div className="floating-note"><span className="note-icon"><ShieldCheck size={24}/></span><div><strong>Made for their long little backs.</strong><span>Gentle training. Floor-level lessons.</span></div></div>
        </div>
      </section>

      <section className="vsl-section section wrap reveal" id="watch">
        <SectionHeading subtitle="85 seconds — puppy plan, adult guide and the complete kit, explained">Watch: the first 21 days, handled</SectionHeading>
        <div className="vsl-player"><video controls playsInline preload="none" poster={`${import.meta.env.BASE_URL}vsl-poster.jpg`} aria-label="Video: the Dachshund Puppy Plan, Spine-Safe adult guide and Complete Kit explained"><source src={`${import.meta.env.BASE_URL}vsl.mp4`} type="video/mp4"/></video><span className="vsl-sticker">A little plan. A lot of love.</span></div>
        <p className="vsl-note">No time to watch? Everything is explained below — benefits, what's inside, and which guide fits your dog.</p>
        <div className="benefit-strip" aria-label="What you get">{['Know exactly what to do each day — no 2 a.m. Googling','Fewer accidents, less biting, calmer nights','Spine-safe from day one: ramps, harness, safe lifting','10 minutes a day, positive only — no yelling','Printable kit + 15 sniff games included'].map(item => <span key={item}><Check size={15} aria-hidden="true"/>{item}</span>)}</div>
        <Checkout product={PUPPY_PLAN}>Get Instant Access — $9.99</Checkout>
      </section>

      <section className="section wrap reveal" id="familiar">
        <SectionHeading subtitle="New puppy worries are normal. You're not behind.">Sound familiar?</SectionHeading>
        <div className="pain-grid">{pains.map(([Icon, text]) => <div className="pain-card" key={text}><span className="icon-soft"><Icon size={24}/></span><h3>{text}</h3></div>)}</div>
        <div className="reassurance"><PawPrint size={27}/><p><strong>Dachshunds aren’t stubborn. They were bred to think for themselves.</strong> Generic training advice often makes things worse. This plan was built for how a dachshund’s brain, and back, actually work.</p></div>
      </section>

      <section className="section wrap how-bundle reveal" id="how-it-works">
        <SectionHeading>How it works</SectionHeading>
        <div className="bundle-steps">{['Download instantly', "Follow today's 10-minute floor-level lesson", 'Repeat for 21 days'].map((step, index) => <div className="bundle-step" key={step}><span>{index + 1}</span><h3>{step}</h3></div>)}</div>
        <div className="day-timeline" aria-label="Your 21-day timeline">{[1, 7, 14, 21].map(day => <div key={day}><span className="timeline-dot"/><strong>Day {day}</strong></div>)}</div>
      </section>

      <section className="section wrap reveal" id="inside">
        <SectionHeading subtitle="One digital bundle. A clear plan for your first weeks together.">What’s in the bundle</SectionHeading>
        <div className="bundle-layout"><ProductFigure/><div className="contents-grid">{contents.map(([Icon, name, text], index) => <article className="content-item" key={name}><div className="content-item-top"><span className="content-number">{String(index + 1).padStart(2, '0')}</span><Icon size={19} aria-hidden="true"/></div><div><h3>{name}</h3><p>{text}</p></div></article>)}</div></div>
        <div className="spine-highlight" id="spine-safe"><ShieldCheck className="spine-highlight-icon" size={44} aria-hidden="true"/><p><strong>Why spine-safe habits matter:</strong> Dachshunds can be at risk of intervertebral disc disease (IVDD), a condition affecting the spine. This plan teaches floor-level lessons, ramps, harness setup, and safe lifting and carrying. These habits do not guarantee prevention or treatment of IVDD or any medical condition, and this guide does not replace veterinary advice. Contact your veterinarian about pain, weakness, or mobility changes.</p></div>
      </section>

      <Suspense fallback={<div className="gallery-loading wrap">Training photos and printable-kit mockup</div>}><TrainingGallery /></Suspense>

      <section className="choice-section" id="choose-plan" ref={offerRef} aria-label="Choose your dachshund guide">
        <div className="wrap reveal">
          <SectionHeading subtitle="Choose the guide that fits your dog, or get all four together.">Choose your dachshund guide</SectionHeading>
          <div className="pricing-mockup"><ProductFigure/></div>
          <div className="choice-grid">
            <ChoiceCard product={PUPPY_PLAN} label="For puppies" description="A gentle 21-day routine for your new puppy, with 10-minute floor-level lessons." items={['63-page digital guide', '21-day plan + printable kit', '15 scent games']} buttonLabel="Get the Puppy Plan"/>
            <ChoiceCard product={SPINE_SAFE} label="For adult dachshunds" description="Practical home and habits guidance for everyday life with an adult dachshund." items={['24-page digital guide', 'Home and habits guidance', 'Instant download']} buttonLabel="Get Spine-Safe"/>
            <ChoiceCard product={COMPLETE_KIT} label="Four guides together" description="The complete digital library for puppyhood, training, and adult spine-safe care." items={kitItems} buttonLabel="Get the Complete Kit" featured separateValue="Separate value: US$ 29.96"/>
          </div>
          <p className="choice-note">Digital PDF downloads · Nothing is shipped by mail · {purchaseReassurance}</p>
        </div>
      </section>

      <section className="section wrap guarantee-section reveal" id="guarantee">
        <div className="guarantee-card"><ShieldCheck size={36} aria-hidden="true"/><div><h2>7-day money-back guarantee</h2><p>Try your digital guide. If it isn’t right for you, email us within 7 days for a full refund. No forms, no hard feelings.</p><p>Support: <a href="mailto:dogplany@gmail.com">dogplany@gmail.com</a></p></div></div>
      </section>

      <section className="section wrap faq-section reveal" id="faq"><SectionHeading>Little questions. Honest answers.</SectionHeading><Accordion type="single" collapsible className="faq-list">{faqs.map(([question, answer], index) => <AccordionItem value={`faq-${index}`} key={question}><AccordionTrigger className="faq-trigger">{question}</AccordionTrigger><AccordionContent className="faq-answer">{answer}</AccordionContent></AccordionItem>)}</Accordion></section>

      <section className="final-section product-final" ref={finalRef}><div className="wrap final-layout"><ProductFigure/><div className="final-copy reveal"><h2>Your first 21 days, handled.</h2><p>10 minutes a day. No yelling. Spine-safe from day one.</p><div className="final-price">$9.99 <span>one-time</span></div><Checkout product={PUPPY_PLAN}>Get Instant Access</Checkout><div className="final-trust">{purchaseReassurance}</div></div></div></section>
    </main>
    <footer className="footer wrap"><div className="footer-top"><div className="brand"><span className="brand-icon"><PawPrint size={22}/></span><span>The Dachshund<span>Puppy Plan</span></span></div><div className="footer-links"><a href="mailto:dogplany@gmail.com">dogplany@gmail.com</a><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms</Link></div></div><p className="footer-disclaimer">This guide is for educational purposes and does not replace veterinary advice. If your puppy shows signs of pain, illness, or injury, contact your veterinarian. Results vary by puppy and consistency.</p><div className="footer-bottom"><span>© 2026 The Dachshund Puppy Plan</span><span>Made for little dogs. And the people who love them.</span></div></footer>
    <div className={`sticky-cta ${stickyVisible ? 'visible' : ''}`} aria-hidden={!stickyVisible}><span>$9.99 · Instant download</span><a href="#choose-plan" className="checkout checkout-compact" tabIndex={stickyVisible ? 0 : -1}>Choose your plan<ArrowRight size={16} aria-hidden="true"/></a></div>
    {ready && <span className="sr-only" data-testid="page-ready">Page ready</span>}
  </div>;
}
