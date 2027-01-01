import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { needsAnswer, onConsentChange, readChoice, saveChoices } from '@/lib/consent';

export function CookieSettings() {
  const [open, setOpen] = useState(false);
  const [banner, setBanner] = useState(false);
  const [customize, setCustomize] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const [privacySignal, setPrivacySignal] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const path = useLocation({ select: location => location.pathname });
  const policy = path === '/privacy';
  const showing = open || banner;
  useEffect(() => {
    let active = true;
    const sync = () => {
      setAnalytics(readChoice('analytics') === 'granted');
      setAdvertising(readChoice('advertising') === 'granted');
      setPrivacySignal((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
      void needsAnswer(['analytics', 'advertising']).then(answer => { if (active) setBanner(answer); });
    };
    sync(); const unsubscribe = onConsentChange(sync);
    return () => { active = false; unsubscribe(); };
  }, []);
  useEffect(() => {
    if (!showing) return;
    const content = document.getElementById('application-content');
    const prior = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    const padding = document.body.style.paddingBottom;
    if (policy || !open) {
      const observer = new ResizeObserver(() => { document.body.style.paddingBottom = `${panel.current?.offsetHeight ?? 0}px`; });
      if (panel.current) observer.observe(panel.current);
      return () => { observer.disconnect(); document.body.style.paddingBottom = padding; };
    }
    content?.setAttribute('inert', ''); document.body.style.overflow = 'hidden';
    panel.current?.querySelector<HTMLButtonElement>('button')?.focus();
    const trap = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); return; }
      if (event.key !== 'Tab') return;
      const controls = panel.current?.querySelectorAll<HTMLElement>('a[href],button:not(:disabled),input:not(:disabled)');
      if (!controls?.length) return;
      const first = controls[0]; const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener('keydown', trap);
    return () => { content?.removeAttribute('inert'); document.body.style.overflow = overflow; document.removeEventListener('keydown', trap); prior?.focus(); };
  }, [showing, policy, customize]);
  const choose = (a: boolean, ads: boolean) => {
    saveChoices({ analytics: a ? 'granted' : 'denied', advertising: ads ? 'granted' : 'denied' });
    setOpen(false); setBanner(false); setCustomize(false);
  };
  return <div className="cookie-settings">
    <button type="button" aria-expanded={showing} onClick={() => { setOpen(true); setCustomize(true); }}>Cookie settings</button>
    {showing && <div ref={panel} className={policy || !open ? 'cookie-policy-panel' : 'cookie-backdrop'}>
      <section aria-label="Your privacy choices" role={policy || !open ? undefined : 'dialog'} aria-modal={policy || !open ? undefined : true} className="cookie-preferences">
        <h2>Your privacy choices</h2>
        <p>We count visits without identifying you. If you accept, we also measure clicks. Advertising cookies help measure visits and buy-button clicks. This helps us improve the site and measure our advertising. <Link to="/privacy">Privacy Policy</Link></p>
        {privacySignal && <p>Your browser’s privacy signal applies. Optional tracking stays off.</p>}
        {customize && <><p>Necessary: always on</p>
          <label><input type="checkbox" checked={analytics} disabled={privacySignal} onChange={e => setAnalytics(e.target.checked)}/> Analytics, provided by Lovable</label>
          <label><input type="checkbox" checked={advertising} disabled={privacySignal} onChange={e => setAdvertising(e.target.checked)}/> Advertising, provided by Meta</label>
          <p>Your choices and their timestamps are saved on this device.</p>
        </>}
        <div className="cookie-actions"><button type="button" onClick={() => choose(false, false)}>Reject all</button><button type="button" disabled={privacySignal} onClick={() => choose(true, true)}>Accept all</button></div>
        {customize ? <button type="button" onClick={() => choose(analytics, advertising)}>Save choices</button> : <button type="button" onClick={() => setCustomize(true)}>Cookie settings</button>}
      </section>
    </div>}
  </div>;
}
