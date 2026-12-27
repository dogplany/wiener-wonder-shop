import type { MouseEvent } from 'react';
import { canTrack, onConsentChange, readChoice } from './consent';
import type { OfferProduct } from './offer';

export const PIXEL_ID = '3428170890725951';
export const META_BASE_CODE = `/* Meta Pixel 3428170890725951 — loaded only when advertising is permitted. */
window.startPuppyPixel = function () {
 if (window.fbq) return;
 !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
 n.callMethod.apply(n,arguments):n.queue.push(arguments)};
 if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];
 t=b.createElement(e);t.defer=!0;t.src=v;s=b.getElementsByTagName(e)[0];
 s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
 fbq('set','autoConfig',false,'3428170890725951');
 fbq('init','3428170890725951',{}, {agent:'lovable'});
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
    if (!pageTracked) {
      pageTracked = true;
      window.fbq?.('track', 'PageView');
    }
  });
  const unsubscribe = onConsentChange(() => {
    // A withdrawal stops new hits immediately; acceptance does not replay blocked events.
    allowed = false;
    if (readChoice('advertising') === 'denied') window.fbq?.('consent', 'revoke');
    void canTrack('advertising').then(permission => {
      if (!active) return;
      allowed = permission && readChoice('advertising') !== 'denied';
      if (allowed) initialize();
    });
  });
  return () => { active = false; allowed = false; unsubscribe(); };
}

export function trackPricingView() {
  if (pricingTracked || !allowed || readChoice('advertising') === 'denied') return;
  initialize();
  pricingTracked = true;
  window.fbq?.('track', 'ViewContent', { content_name: 'Dachshund Guide Choices' });
}

export function handleCheckoutClick(_event: MouseEvent<HTMLAnchorElement>, product: OfferProduct) {
  // Synchronous call precedes the anchor's native navigation. Never rewrite its href.
  if (!allowed || readChoice('advertising') === 'denied') return;
  initialize();
  window.fbq?.('track', 'InitiateCheckout', { content_name: product.name, value: product.price, currency: 'USD' });
}
