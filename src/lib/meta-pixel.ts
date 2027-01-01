import type { MouseEvent } from 'react';
import { canTrack, onConsentChange, readChoice } from './consent';
import type { OfferProduct } from './offer';

export const PIXEL_ID = '1697078762154029';
export const META_BASE_CODE = `/* Meta Pixel 1697078762154029 — loaded only when advertising is permitted. */
window.startPuppyPixel = function () {
 if (window.fbq) return;
 !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
 n.callMethod.apply(n,arguments):n.queue.push(arguments)};
 if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];
 t=b.createElement(e);t.defer=!0;t.src=v;s=b.getElementsByTagName(e)[0];
 s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
 fbq('set','autoConfig',false,'1697078762154029');
 fbq('init','1697078762154029',{}, {agent:'lovable'});
};`;

type Pixel = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[][];
  push?: Pixel;
  loaded?: boolean;
  version?: string;
};
declare global {
  interface Window { fbq?: Pixel; _fbq?: Pixel; startPuppyPixel?: () => void }
}
let allowed = false;
let pageTracked = false;
let pricingTracked = false;
let pricingSeen = false;

function initialize() {
  window.startPuppyPixel?.();
  window.fbq?.('consent', 'grant');
}

export function startPageTracking() {
  let active = true;
  void canTrack('advertising').then(permission => {
    if (!active) return;
    allowed = permission && readChoice('advertising') !== 'denied';
    if (!allowed) return;
    initialize();
    firePageView();
    if (pricingSeen) firePricingView();
  });
  const unsubscribe = onConsentChange(() => {
    // A withdrawal stops new hits immediately.
    allowed = false;
    if (readChoice('advertising') === 'denied') window.fbq?.('consent', 'revoke');
    void canTrack('advertising').then(permission => {
      if (!active) return;
      allowed = permission && readChoice('advertising') !== 'denied';
      if (allowed) {
        initialize();
        // Acceptance after browsing still counts the visit and pricing view once.
        firePageView();
        if (pricingSeen) firePricingView();
      }
    });
  });
  return () => { active = false; allowed = false; unsubscribe(); };
}

function firePageView() {
  if (pageTracked) return;
  pageTracked = true;
  window.fbq?.('track', 'PageView');
}

function firePricingView() {
  if (pricingTracked) return;
  pricingTracked = true;
  window.fbq?.('track', 'ViewContent', { content_name: 'Dachshund Guide Choices' });
}

export function trackPricingView() {
  pricingSeen = true;
  if (pricingTracked || !allowed || readChoice('advertising') === 'denied') return;
  initialize();
  firePricingView();
}

export function handleCheckoutClick(_event: MouseEvent<HTMLAnchorElement>, product: OfferProduct) {
  // Synchronous call precedes the anchor's native navigation. Never rewrite its href.
  if (!allowed || readChoice('advertising') === 'denied') return;
  initialize();
  const eventID = `ic-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  window.fbq?.('track', 'InitiateCheckout', { content_name: product.name, value: product.price, currency: 'USD' }, { eventID });
}
