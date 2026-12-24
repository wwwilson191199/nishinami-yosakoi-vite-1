import { ASSETS } from '../data/assets';

/**
 * Guaranteed in-memory SVG placeholder (deep navy + subtle gold wave).
 * Never triggers a network request, preventing infinite React onError loops.
 */
export const FALLBACK_DATA_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500'%3E%3Crect width='800' height='500' fill='%23091536'/%3E%3Cpath d='M260 262c38-28 78-28 116 0s78 28 116 0 78-28 116 0' fill='none' stroke='%23f5c451' stroke-opacity='0.45' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E";

export function handleImageFallback(
  e,
  primaryFallback = ASSETS.aboutBg2,
  secondaryFallback = ASSETS.aboutBg2
) {
  const el = e?.currentTarget;
  if (!el) return;

  const step = parseInt(el.dataset.fbStep || '0', 10);
  const currentSrc = el.getAttribute('src') || '';

  if (step === 0) {
    el.dataset.fbStep = '1';
    if (primaryFallback && currentSrc !== primaryFallback) {
      el.src = primaryFallback;
      return;
    }
  }

  if (step <= 1) {
    el.dataset.fbStep = '2';
    if (
      secondaryFallback &&
      currentSrc !== secondaryFallback &&
      secondaryFallback !== primaryFallback
    ) {
      el.src = secondaryFallback;
      return;
    }
  }

  if (step < 3) {
    el.dataset.fbStep = '3';
    el.src = FALLBACK_DATA_URI;
  }
}
