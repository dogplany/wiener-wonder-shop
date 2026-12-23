import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Check, CheckCheck, Clock3, Download, Heart, ShieldCheck, PawPrint, Sparkles, CalendarDays, CircleCheck, Home, Moon, Volume2, Hand, Footprints, Brain, Printer, Stethoscope, X, LockKeyhole, ChevronDown } from 'lucide-react';
import type { ReactNode } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CHECKOUT_URL, getEyebrow } from '@/lib/offer';
import hero from '@/assets/hero.asset.json';
import ramp from '@/assets/ramp.asset.json';

const title = 'The Dachshund Puppy Plan — 21 Days to a Calm, Trained Pup (Spine-Safe)';
const description = 'A 21-day dachshund puppy routine with 10 minutes a day, spine-safe guidance, a 63-page PDF and printable kit. $9.99 once, with a 7-day money-back guarantee.';
export const Route = createFileRoute('/')({
  validateSearch: (search: Record<string, unknown>): { utm_content?: string } => typeof search['utm_content'] === 'string' ? { utm_content: search['utm_content'] } : {},
  head: () => ({ meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: PuppyPlan,
});

function Checkout({ children = 'Get Instant Access — $9.99', compact = false }: { children?: ReactNode; compact?: boolean }) {
  return <a href={CHECKOUT_URL} data-cta="checkout" className={`checkout ${compact ? 'checkout-compact' : ''}`}>{children}<ArrowRight size={19} aria-hidden="true" /></a>;
}
function SectionHeading({ eyebrow, children, subtitle }: { eyebrow: string; children: ReactNode; subtitle?: string }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{children}</h2>{subtitle && <p>{subtitle}</p>}</div>;
}
const pains = [
  [Home, 'Puppy pads everywhere… and the pee everywhere else'],
  [Hand, 'Nipping hands, shoes, and furniture'],
  [Volume2, 'Barking at every sound, crying at night'],
  [ShieldCheck, 'Jumping off the couch while you hold your breath'],
  [Moon, "Googling at 2 a.m.: 'am I doing this wrong?'"],
] as const;
const contents = [
  [Home, 'Potty training routine', 'Pads to outdoors, and accident recovery without punishment.'],
  [Hand, 'Biting & nipping', 'Redirect those little teeth. Don’t punish them.'],
  [Volume2, 'Barking & crying', 'Calm responses that don’t reward the noise.'],
  [Moon, 'Home alone, calmly', 'Gradual alone-time training, one small step at a time.'],
  [PawPrint, '7 basic commands', 'Name, sit, down, come, leave it, drop it, and settle.'],
  [Footprints, 'Leash walking without pulling', 'Harness-friendly routines for happier walks.'],
  [ShieldCheck, 'Spine-Safe Home', 'Ramps, harness vs. collar, and safe lifting and carrying.'],
  [Stethoscope, 'When to call the vet', 'A red-flag checklist, with your vet always coming first.'],
  [Printer, 'Your printable kit', '21-day calendar, potty diary, command cards, and checklists.'],
  [Brain, '15 scent games', 'Tire the brain, not the back. Little games for a curious nose.'],
] as const;
const faqs = [
  ['My puppy is 8 weeks old. Is it too early?', 'No. Start with the gentle first-week lessons; the plan notes what’s age-appropriate. Keep sessions gentle and follow your veterinarian’s guidance.'],
  ['Standard or miniature dachshund?', 'Both. The routines and spine-safe guidance apply to standard and miniature dachshunds.'],
  ['What if my puppy is older, like 5–6 months?', 'Yes, start at Day 1. Older puppies often progress faster on commands and slower on habits; the plan covers both.'],
  ['Do I need to print anything?', 'No. The printable kit is optional; everything works on your phone. You can also read the guide on a tablet or print it.'],
  ['How do I get the guide after paying?', 'You’ll get an instant download link right after checkout, plus a copy by email.'],
  ['Is this a substitute for a vet or trainer?', 'No. It’s an educational guide. The “when to call the vet” chapter helps you spot red flags early, and your vet always comes first for health concerns.'],
  ['What if it doesn’t work for us?', 'You have a 7-day money-back guarantee. Email us within 7 days for a full refund. Support contact: dogplany@gmail.com.'],
];

function PuppyPlan() {
  const { utm_content } = Route.useSearch();
  const heroRef = useRef<HTMLElement>(null);
  const [pastHero, setPastHero] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
    // ViewContent placeholder: enable only after a Meta Pixel and consent setup are supplied.
    const observer = new IntersectionObserver(([entry]) => { if (entry) setPastHero(!entry.isIntersecting && entry.boundingClientRect.top < 0); }, { threshold: 0 });
    if (heroRef.current) observer.observe(heroRef.current);
    const reveal = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('revealed'); reveal.unobserve(entry.target); } }), { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach((el) => reveal.observe(el));
    return () => { observer.disconnect(); reveal.disconnect(); };
  }, []);
  return <div className="site" data-ready={ready ? 'true' : 'false'}>
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="topbar"><ShieldCheck size={14} aria-hidden="true" />21-Day Plan <span>·</span> 10 Minutes a Day <span>·</span> Spine-Safe</div>
    <header className="header wrap">
      <a href="#" className="brand" aria-label="The Dachshund Puppy Plan home"><span className="brand-icon"><PawPrint size={24}/></span><span>The Dachshund<span>Puppy Plan</span></span></a>
      <nav aria-label="Main navigation"><a href="#how-it-works">The plan</a><a href="#inside">What’s inside</a><a href="#faq">FAQs</a></nav>
      <a href={CHECKOUT_URL} data-cta="checkout" className="header-cta">Get the guide <ArrowUpRight size={16}/></a>
    </header>
    <main id="main">
      <section className="hero wrap" ref={heroRef}>
        <div className="hero-copy">
          <div className="hero-eyebrow"><span className="small-dot"/>{getEyebrow(utm_content)}</div>
          <h1>A calmer, trained dachshund puppy <span className="highlight">in 21 days.</span></h1>
          <p className="hero-promise">Without yelling. Without risking<br className="desktop-break"/> that long little back.</p>
          <p className="hero-description">One 10-minute, floor-level lesson a day. Potty, biting, barking, crying, and calm alone time — built specifically for dachshunds, not generic puppy advice.</p>
          <Checkout />
          <div className="micro-trust"><LockKeyhole size={13}/><span>Instant download · One-time payment<br/>7-day money-back guarantee</span></div>
          <div className="hero-checks"><span><Check size={14}/>63-page PDF</span><span><Check size={14}/>Printable kit included</span><span><Check size={14}/>Standard & miniature</span></div>
        </div>
        <div className="hero-visual">
          <img className="hero-photo" src={hero.url} alt="Happy miniature dachshund puppy on an ivory rug beside a small dog ramp in a sunny living room" fetchPriority="high" width={1152} height={1440}/>
          <div className="photo-tag"><Heart size={15}/>Little lessons. A happier little life.</div>
          <div className="floating-note"><span className="note-icon"><ShieldCheck size={24}/></span><div><strong>Made for their long little backs.</strong><span>Gentle training. Floor-level lessons.</span></div></div>
          <div className="photo-caption">A LITTLE PATIENCE. A WHOLE LOT OF LOVE.</div>
        </div>
      </section>
      <div className="benefit-strip"><div className="wrap benefit-inner"><span><Clock3/>Just 10 minutes a day</span><span><Heart/>Positive reinforcement only</span><span><ShieldCheck/>Spine-safe routines</span><span><Download/>Yours instantly, for $9.99</span></div></div>

      <section className="section wrap reveal" id="familiar">
        <SectionHeading eyebrow="YOU’RE NOT DOING THIS ALONE" subtitle="Big personality. Tiny legs. A few very real challenges.">Sound familiar?</SectionHeading>
        <div className="pain-grid">{pains.map(([Icon, text]) => <div className="pain-card" key={text}><span className="icon-soft"><Icon size={24}/></span><h3>{text}</h3></div>)}</div>
        <div className="reassurance"><PawPrint size={27}/><p><strong>Dachshunds aren’t stubborn. They were bred to think for themselves.</strong> Generic training advice often makes things worse. This plan was built for how a dachshund’s brain, and back, actually work.</p></div>
      </section>

      <section className="how-section" id="how-it-works"><div className="wrap section reveal">
        <SectionHeading eyebrow="SMALL STEPS. A STEADIER ROUTINE." subtitle="No overwhelm. No hours of training. Just one little win at a time.">How the 21 days work</SectionHeading>
        <div className="steps">{([
          [BookOpen, '01', 'Open today’s lesson', '10 minutes, at floor level — no bending, no chasing.'],
          [Heart, '02', 'Practice one simple exercise', 'A few treats, plenty of praise, and a little patience.'],
          [CalendarDays, '03', 'Tick it off. Keep going.', 'Mark your printable calendar and watch the routine click.'],
        ] as const).map(([Icon, n, name, text]) => <div className="step" key={String(n)}><div className="step-top"><span className="step-number">{String(n)}</span>{typeof Icon !== 'string' && <Icon size={27}/>}</div><h3>{String(name)}</h3><p>{String(text)}</p></div>)}</div>
        <p className="gentle-note"><Sparkles size={16}/>Missed a day? Just pick up where you left off. The plan is a routine, not a race.</p>
      </div></section>

      <section className="section wrap reveal" id="inside">
        <SectionHeading eyebrow="ONE GUIDE. ALL THE LITTLE THINGS." subtitle="Practical, breed-specific guidance you can actually use tonight.">Everything inside the guide</SectionHeading>
        <div className="inside-layout"><div className="book-scene"><div className="book"><div className="book-top">THE LITTLE LESSONS COLLECTION</div><PawPrint className="book-paw" size={30}/><h3>The Dachshund<br/>Puppy Plan</h3><p>21 Days to a Calm,<br/>Trained Pup</p><span className="book-label">SPINE-SAFE · POSITIVE TRAINING</span><img src={hero.url} alt="Dachshund puppy on an illustrative cover of the guide" loading="lazy" width={240} height={220}/><div className="book-footer">10 MINUTES A DAY. A HAPPIER LITTLE LIFE.</div></div><div className="kit-note"><Printer size={21}/><span><strong>Plus your printable kit</strong>Little tools for everyday progress.</span></div><p className="cover-note">Illustrative cover · 63-page digital PDF</p></div>
        <div className="contents-grid">{contents.map(([Icon, name, text]) => <div className="content-item" key={name}><Icon size={22}/><div><h3>{name}</h3><p>{text}</p></div></div>)}</div></div>
      </section>

      <section className="spine-section" id="spine-safe"><div className="wrap spine-layout reveal"><div className="spine-image"><img src={ramp.url} alt="Dachshund puppy standing at floor level beside a carpeted ramp leading to a sofa" loading="lazy" width={1472} height={1104}/><span><ShieldCheck size={17}/>Their little back comes first.</span></div><div className="spine-copy"><span className="eyebrow">NOT AN AFTERTHOUGHT. THE STARTING POINT.</span><h2>Built around<br/>the back.</h2><p>Most puppy guides ignore the one thing dachshund owners worry about most.</p><p>Every lesson in this plan is done at floor level. The Spine-Safe Home chapter shows you ramps, harness setup, and the safe way to lift and carry your puppy — supporting chest and rear so the back stays level.</p><div className="spine-checks"><span><Check/>Floor-level lessons</span><span><Check/>Harness, not collar guidance</span><span><Check/>Safer lifting & home routines</span></div><div className="spine-disclaimer">Safer routines. Fewer risky habits. Not a promise to prevent IVDD or any medical condition.</div></div></div></section>

      <section className="section wrap reveal for-section"><SectionHeading eyebrow="LET’S MAKE SURE IT’S A GOOD FIT">For you and your little shadow?</SectionHeading><div className="fit-grid"><div className="fit-card"><h3><CircleCheck size={23}/>This plan is for you if…</h3>{['You just brought home a dachshund puppy (or you’re about to)', 'You want calm, positive methods — no yelling, no punishment', 'You have 10 minutes a day and a phone or printer'].map(text => <p key={text}><Check size={18}/>{text}</p>)}</div><div className="fit-card not-for"><h3><Heart size={23}/>Probably not your fit if…</h3>{['You’re looking for guard-dog or off-leash sport training', 'You want someone to train your puppy for you — this is a do-it-with-your-puppy guide'].map(text => <p key={text}><X size={17}/>{text}</p>)}</div></div></section>

      <section className="offer-section" id="get-guide"><div className="wrap offer-layout reveal"><div className="offer-intro"><span className="eyebrow">A LITTLE PLAN. A FRESH START.</span><h2>Start Day 1<br/><span>tonight.</span></h2><p>A 21-day routine designed to help you build calmer habits — together, at your puppy’s pace.</p><div className="guarantee-inline"><ShieldCheck size={38}/><div><strong>7-Day Money-Back Guarantee</strong><p>Try the first lessons. If the plan doesn’t feel right for you and your puppy, email us within 7 days for a full refund. No forms, no hard feelings.</p></div></div></div><div className="offer-card"><span className="offer-card-label"><BookOpen size={16}/>YOUR COMPLETE PUPPY PLAN</span><h3>The Dachshund Puppy Plan</h3><p className="offer-sub">21 Days to a Calm, Trained Pup (Spine-Safe)</p><div className="price">$9.99<span>one-time payment<br/>no subscription, ever</span></div><div className="offer-inclusions">{['63-page digital PDF guide', 'Complete printable kit', '15 scent games', 'Spine-Safe Home chapter'].map(text => <p key={text}><CheckCheck size={18}/>{text}</p>)}</div><Checkout/><p className="secure-line"><LockKeyhole size={13}/>Secure checkout · Instant digital access</p><div className="offer-details"><span><Download size={15}/>Instant download after checkout</span><span><BookOpen size={15}/>Read on phone, tablet, or print it</span><span><ShieldCheck size={15}/>7-day money-back guarantee</span></div><p className="support-pending">For refunds: <a href="mailto:dogplany@gmail.com">dogplany@gmail.com</a>.</p></div></div></section>

      <section className="section wrap faq-section reveal" id="faq"><SectionHeading eyebrow="A FEW THINGS YOU MIGHT BE WONDERING">Little questions. Honest answers.</SectionHeading><Accordion type="single" collapsible className="faq-list">{faqs.map(([question, answer], index) => <AccordionItem value={`faq-${index}`} key={question}><AccordionTrigger className="faq-trigger">{question}</AccordionTrigger><AccordionContent className="faq-answer">{answer}</AccordionContent></AccordionItem>)}</Accordion></section>

      <section className="final-section"><div className="wrap reveal"><PawPrint size={35}/><h2>Tonight’s accident doesn’t have <br/>to be tomorrow’s routine.</h2><p>21 days. 10 minutes a day. No yelling.</p><Checkout/><div className="final-trust">Instant download · One-time payment · 7-day money-back guarantee</div></div></section>
    </main>
    <footer className="footer wrap"><div className="footer-top"><div className="brand"><span className="brand-icon"><PawPrint size={22}/></span><span>The Dachshund<span>Puppy Plan</span></span></div><div className="footer-links"><a href="mailto:dogplany@gmail.com">dogplany@gmail.com</a><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms</Link></div></div><p className="footer-disclaimer">This guide is for educational purposes and does not replace veterinary advice. If your puppy shows signs of pain, illness, or injury, contact your veterinarian. Results vary by puppy and consistency.</p><div className="footer-bottom"><span>© {new Date().getFullYear()} The Dachshund Puppy Plan</span><span>Made for little dogs. And the people who love them.</span></div></footer>
    <div className={`sticky-cta ${pastHero ? 'visible' : ''}`} aria-hidden={!pastHero}><Checkout compact/><span>One-time payment · 7-day guarantee</span></div>
    {ready && <span className="sr-only" data-testid="page-ready">Page ready</span>}
  </div>;
}
