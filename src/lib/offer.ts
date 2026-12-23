export const CHECKOUT_URL = 'https://pay.cakto.com.br/pzep8oh_1526349';
export const DEFAULT_EYEBROW = 'For new dachshund puppy owners';
export function getEyebrow(content?: string): string {
  switch (content) {
    case 'video-d': return 'Picking your dachshund up wrong? Start here.';
    case 'video-e': return 'Bought the stairs. He jumps right over them.';
    case 'video-f': return 'Punishing accidents teaches hiding, not holding it.';
    default: return DEFAULT_EYEBROW;
  }
}
