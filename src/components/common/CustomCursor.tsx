import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="switch"], input[type="submit"], input[type="button"], input[type="checkbox"], input[type="radio"], select, label, summary, [data-cursor="glow"]';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const starRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let visible = false;
    let hovering = false;
    let pressed = false;
    let rafId = 0;

    const applyStates = () => {
      const star = starRef.current;
      const ring = ringRef.current;
      if (!star || !ring) return;

      star.style.opacity = visible ? '1' : '0';
      ring.style.opacity = visible ? '1' : '0';

      if (hovering) {
        star.classList.add('cursor-star--hover');
        ring.classList.add('cursor-ring--hover');
      } else {
        star.classList.remove('cursor-star--hover');
        ring.classList.remove('cursor-ring--hover');
      }

      if (pressed) {
        star.classList.add('cursor-star--pressed');
        ring.classList.add('cursor-ring--pressed');
      } else {
        star.classList.remove('cursor-star--pressed');
        ring.classList.remove('cursor-ring--pressed');
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      visible = true;

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      if (isInteractive !== hovering) {
        hovering = isInteractive;
        applyStates();
      } else {
        if (starRef.current && starRef.current.style.opacity !== '1') {
          applyStates();
        }
      }

      if (starRef.current) {
        starRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    const onDown = () => {
      pressed = true;
      applyStates();
    };

    const onUp = () => {
      pressed = false;
      applyStates();
    };

    const onLeave = () => {
      visible = false;
      applyStates();
    };

    const onEnter = () => {
      visible = true;
      applyStates();
    };

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ease = reduceMotion ? 1 : 0.2;

    const animateRing = () => {
      ringX += (mouseX - ringX) * ease;
      ringY += (mouseY - ringY) * ease;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(animateRing);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    rafId = requestAnimationFrame(animateRing);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Trailing Ring */}
      <div
        ref={ringRef}
        className="cursor-ring fixed left-0 top-0 -ml-[18px] -mt-[18px] h-[36px] w-[36px] rounded-full opacity-0 will-change-transform"
      />
      {/* Sober Minimal Glowing Arrow Cursor (tip aligned exactly at pointer x,y) */}
      <div
        ref={starRef}
        className="cursor-star fixed left-0 top-0 opacity-0 will-change-transform"
      >
        <svg viewBox="0 0 24 24" className="cursor-arrow-svg h-[22px] w-[22px] -ml-[3px] -mt-[2px]" fill="none">
          <path
            d="M4 2.5L4 19.5L8.6 15.2L11.7 21.4L14.2 20.1L11.2 14L17.4 13.6L4 2.5Z"
            fill="#0b0c12"
            stroke="#f5f5f7"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
