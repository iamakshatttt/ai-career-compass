import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { playClickSound, playNavigateSound } from '@/lib/sound';

const CLICKABLE_SELECTOR =
  'button, a, [role="button"], [role="switch"], input[type="submit"], input[type="button"], input[type="checkbox"], input[type="radio"], select, summary';

export function SoundEffects() {
  const location = useLocation();
  const prevPathRef = useRef<string>(location.pathname);

  // Global soft click sound on any interactive button/link/control
  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const el = target.closest(CLICKABLE_SELECTOR) as HTMLElement | null;
      if (!el) return;
      if (el.hasAttribute('disabled') || el.getAttribute('aria-disabled') === 'true') return;
      if (el.hasAttribute('data-no-sound')) return;
      playClickSound();
    };

    window.addEventListener('pointerdown', handlePointerDown, { capture: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown, { capture: true });
    };
  }, []);

  // Soft cosmic transition chime whenever opening another page/tab route
  useEffect(() => {
    if (prevPathRef.current !== location.pathname) {
      prevPathRef.current = location.pathname;
      playNavigateSound();
    }
  }, [location.pathname]);

  return null;
}
