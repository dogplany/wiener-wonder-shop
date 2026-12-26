import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Check, CheckCheck, Clock3, Download, Heart, ShieldCheck, PawPrint, Sparkles, CalendarDays, CircleCheck, Home, Moon, Volume2, Hand, Footprints, Brain, Printer, Stethoscope, X, LockKeyhole, ChevronDown } from 'lucide-react';
import type { ReactNode } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CHECKOUT_URL, getEyebrow } from '@/lib/offer';
import hero from '@/assets/hero.asset.json';
import product from '@/assets/puppy-plan-product.asset.json';
import { useStickyCheckout } from '@/hooks/use-sticky-checkout';
import { TrainingGallery } from '@/components/training-gallery';
import { handleCheckoutClick, startPageTracking } from '@/lib/meta-pixel';

const purchaseReassurance = '7-day money-back guarantee · Instant download';
const digitalLabel = 'Digital PDF guide + printable kit — instant download, nothing is shipped by mail';
const title = 'The Dachshund Puppy Plan — 21 Days to a Calm, Trained Pup (Spine-Safe)';
const description = 'A 21-day dachshund puppy routine with 10 minutes a day, spine-safe guidance, a 63-page PDF and printable kit. $9.99 once, with a 7-day money-back guarantee.';
export const Route = createFileRoute('/')({
  validateSearch: (search: Record<string, unknown>): { utm_content?: string } => typeof search['utm_content'] === 'string' ? { utm_content: search['utm_content'] } : {},
  head: () => ({ meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: PuppyPlan,
});

function Checkout({ children = 'Get Instant Access — $9.99', compact = false }: { children?: ReactNode; compact?: boolean }) {
  return <a href={CHECKOUT_URL} onClick={handleCheckoutClick} data-cta="checkout" className={`checkout ${compact ? 'checkout-compact' : ''}`}>{children}<ArrowRight size={19} aria-hidden="true" /></a>;
}
function SectionHeading({ children, subtitle }: { children: ReactNode; subtitle?: string }) {
  return <div className="section-heading"><h2>{children}</h2>{subtitle && <p>{subtitle}</p>}</div>;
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
const faqs = [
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
    return () => { reveal.disconnect(); stopTracking(); };
  }, []);
  return <div className="site" data-ready={ready ? 'true' : 'false'}>
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="topbar"><ShieldCheck size={14} aria-hidden="true" />21-Day Plan <span>·</span> 10 Minutes a Day <span>·</span> Spine-Safe</div>
    <header className="header wrap">
      <a href="#" className="brand" aria-label="The Dachshund Puppy Plan home"><span className="brand-icon"><PawPrint size={24}/></span><span>The Dachshund<span>Puppy Plan</span></span></a>
      <nav aria-label="Main navigation"><a href="#inside">The plan</a><a href="#inside">What’s inside</a><a href="#faq">FAQs</a></nav>
      <a href={CHECKOUT_URL} onClick={handleCheckoutClick} data-cta="checkout" className="header-cta">Get the guide <ArrowUpRight size={16}/></a>
    </header>
    <main id="main">
      <section className="hero wrap" ref={heroRef}>
        <div className="hero-copy">
          <div className="hero-eyebrow"><span className="small-dot"/>{getEyebrow(utm_content)}</div>
          <h1>A calmer, trained dachshund puppy <span className="highlight">in 21 days</span> — without yelling, and without risking that long little back.</h1>
          <p className="hero-description">One 10-minute, floor-level lesson a day. Potty, biting, barking, crying, and calm alone time — built specifically for dachshunds, not generic puppy advice.</p>
          <Checkout />
          <div className="micro-trust"><ShieldCheck size={13}/><span>{purchaseReassurance}</span></div>
          <div className="hero-checks"><span><Check size={14}/>63-page PDF</span><span><Check size={14}/>Printable kit included</span><span><Check size={14}/>Standard & miniature</span></div>
        </div>
        <div className="hero-visual">
          <img className="hero-photo" src={hero.url} alt="Happy miniature dachshund puppy on an ivory rug beside a small dog ramp in a sunny living room" fetchPriority="high" width={1152} height={1440}/>
          <div className="floating-note"><span className="note-icon"><ShieldCheck size={24}/></span><div><strong>Made for their long little backs.</strong><span>Gentle training. Floor-level lessons.</span></div></div>
        </div>
      </section>

      <section className="section wrap how-bundle reveal" id="how-it-works">
        <SectionHeading>How it works</SectionHeading>
        <div className="bundle-steps">{['Download instantly', "Follow today's 10-minute floor-level lesson", 'Repeat for 21 days'].map((step, index) => <div className="bundle-step" key={step}><span>{index + 1}</span><h3>{step}</h3></div>)}</div>
      </section>

      <section className="section wrap reveal" id="familiar">
        <SectionHeading subtitle="Big personality. Tiny legs. A few very real challenges.">Sound familiar?</SectionHeading>
        <div className="pain-grid">{pains.map(([Icon, text]) => <div className="pain-card" key={text}><span className="icon-soft"><Icon size={24}/></span><h3>{text}</h3></div>)}</div>
        <div className="reassurance"><PawPrint size={27}/><p><strong>Dachshunds aren’t stubborn. They were bred to think for themselves.</strong> Generic training advice often makes things worse. This plan was built for how a dachshund’s brain, and back, actually work.</p></div>
      </section>

      <section className="section wrap reveal" id="inside">
        <SectionHeading subtitle="One digital bundle. A clear plan for your first weeks together.">What’s in the bundle</SectionHeading>
        <div className="bundle-layout"><figure className="product-figure reveal price-reveal"><img src={product.url} alt="The Dachshund Puppy Plan digital book, tablet and printable cards mockup" width={768} height={960} loading="lazy"/><figcaption>{digitalLabel}</figcaption></figure><div className="contents-grid">{contents.map(([Icon, name, text]) => <div className="content-item" key={name}><Icon size={22}/><div><h3>{name}</h3><p>{text}</p></div></div>)}</div></div>
        <div className="spine-highlight" id="spine-safe"><ShieldCheck className="spine-highlight-icon" size={44} aria-hidden="true"/><p><strong>Built around the back:</strong> every lesson is floor-level, plus ramps, harness setup, and the safe way to lift and carry your puppy. Safer routines, fewer risky habits — not a promise to prevent IVDD or any medical condition.</p></div>

      </section>

      <TrainingGallery />

      <section className="offer-section" id="get-guide" ref={offerRef}><div className="wrap offer-layout reveal"><div className="offer-intro"><figure className="product-figure reveal price-reveal"><img src={product.url} alt="3D mockup of The Dachshund Puppy Plan book, tablet and printable cards" width={768} height={960} loading="lazy"/><figcaption>{digitalLabel}</figcaption></figure></div><div className="offer-card reveal price-reveal"><span className="offer-card-label"><BookOpen size={16}/>YOUR COMPLETE PUPPY PLAN</span><h3>The Dachshund Puppy Plan</h3><p className="offer-sub">21 Days to a Calm, Trained Pup (Spine-Safe)</p><div className="price">$9.99<span>one-time payment<br/>no subscription, ever</span></div><p className="digital-delivery">Digital PDF — nothing is shipped by mail</p><div className="offer-inclusions">{['63-page guide', '21-day plan', 'Spine-Safe Home chapter', 'Printable kit', '15 scent games', 'When-to-call-the-vet checklist'].map(text => <p key={text}><CheckCheck size={18}/>{text}</p>)}</div><Checkout/><p className="secure-line"><ShieldCheck size={13}/>{purchaseReassurance}</p><div className="offer-guarantee"><strong>7-Day Money-Back Guarantee</strong><p>Try the first lessons. If the plan doesn’t feel right for you and your puppy, email us within 7 days for a full refund. No forms, no hard feelings.</p></div><p className="support-pending">For refunds: <a href="mailto:dogplany@gmail.com">dogplany@gmail.com</a>.</p></div></div></section>

      <section className="section wrap faq-section reveal" id="faq"><SectionHeading>Little questions. Honest answers.</SectionHeading><Accordion type="single" collapsible className="faq-list">{faqs.map(([question, answer], index) => <AccordionItem value={`faq-${index}`} key={question}><AccordionTrigger className="faq-trigger">{question}</AccordionTrigger><AccordionContent className="faq-answer">{answer}</AccordionContent></AccordionItem>)}</Accordion></section>

      <section className="final-section product-final" ref={finalRef}><div className="wrap final-layout"><figure className="product-figure reveal price-reveal"><img src={product.url} alt="The Dachshund Puppy Plan digital guide and printable kit product mockup" width={768} height={960} loading="lazy"/><figcaption>{digitalLabel}</figcaption></figure><div className="final-copy reveal"><h2>Your first 21 days, handled.</h2><p>10 minutes a day. No yelling. Spine-safe from day one.</p><div className="final-price">$9.99 <span>one-time</span></div><Checkout>Get Instant Access</Checkout><div className="final-trust">{purchaseReassurance}</div></div></div></section>
    </main>
    <footer className="footer wrap"><div className="footer-top"><div className="brand"><span className="brand-icon"><PawPrint size={22}/></span><span>The Dachshund<span>Puppy Plan</span></span></div><div className="footer-links"><a href="mailto:dogplany@gmail.com">dogplany@gmail.com</a><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms</Link></div></div><p className="footer-disclaimer">This guide is for educational purposes and does not replace veterinary advice. If your puppy shows signs of pain, illness, or injury, contact your veterinarian. Results vary by puppy and consistency.</p><div className="footer-bottom"><span>© 2026 The Dachshund Puppy Plan</span><span>Made for little dogs. And the people who love them.</span></div></footer>
    <div className={`sticky-cta ${stickyVisible ? 'visible' : ''}`} aria-hidden={!stickyVisible}><span>$9.99 · Instant download</span><a href={CHECKOUT_URL} onClick={handleCheckoutClick} data-cta="checkout" className="checkout checkout-compact" tabIndex={stickyVisible ? 0 : -1}>Get Instant Access<ArrowRight size={16} aria-hidden="true"/></a></div>
    {ready && <span className="sr-only" data-testid="page-ready">Page ready</span>}
  </div>;
}
