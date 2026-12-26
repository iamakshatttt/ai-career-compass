import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

export function FloatingRobo() {
  const location = useLocation();
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);

  const buttonRef = useRef<HTMLButtonElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const eyesRef = useRef<SVGGElement>(null);
  const antennaRef = useRef<SVGGElement>(null);

  // Hide on the chatbot page itself and auth screens so it never crowds forms
  const hidden =
    location.pathname === '/chat' ||
    location.pathname === '/login' ||
    location.pathname === '/register';

  // Pages without the left desktop sidebar can sit right at the viewport bottom-left
  const hasSidebar = location.pathname !== '/';

  useEffect(() => {
    if (hidden || typeof window === 'undefined') return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const btn = buttonRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const strength = Math.min(1, dist / 240);

      targetX = (dx / dist) * strength;
      targetY = (dy / dist) * strength;
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const ease = reduceMotion ? 1 : 0.14;
    const tick = () => {
      curX += (targetX - curX) * ease;
      curY += (targetY - curY) * ease;

      // Smooth head shift + gentle tilt toward cursor
      if (headRef.current) {
        const hx = curX * 3.2;
        const hy = curY * 2.4;
        const rot = curX * 10;
        headRef.current.style.transform = `translate3d(${hx}px, ${hy}px, 0) rotate(${rot}deg)`;
        headRef.current.style.transformOrigin = '32px 34px';
      }

      // Luminous eyes track more noticeably inside the visor
      if (eyesRef.current) {
        const ex = curX * 5.2;
        const ey = curY * 3.6;
        eyesRef.current.style.transform = `translate3d(${ex}px, ${ey}px, 0)`;
      }

      // Antenna orb gently leans toward cursor direction
      if (antennaRef.current) {
        const ax = curX * 4.5;
        const ay = curY * 1.4;
        antennaRef.current.style.transform = `translate3d(${ax}px, ${ay}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      cancelAnimationFrame(rafId);
    };
  }, [hidden]);

  if (hidden) return null;

  return (
    <div
      className={cn(
        'no-print fixed bottom-3 left-3 sm:bottom-4 sm:left-4 z-40 flex flex-col items-start gap-2 transition-all duration-300',
        hasSidebar && 'lg:left-[17rem]'
      )}
    >
      {/* Clean floating label pill ABOVE the Robo on hover so it never overlaps cards to the right */}
      <button
        type="button"
        onClick={() => navigate('/chat')}
        className={cn(
          'hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] bg-[#0b0c14]/90 px-3 py-1 text-[11px] font-medium text-[#e4e4e7] backdrop-blur-xl shadow-soft transition-all duration-200 whitespace-nowrap',
          hovered
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-1.5 opacity-0 pointer-events-none'
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#818cf8]" />
        Ask AI Mentor
      </button>

      <button
        ref={buttonRef}
        type="button"
        onClick={() => navigate('/chat')}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-label="Open AI Career Chatbot"
        title="Ask AI Career Mentor"
        className={cn(
          'group relative flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.14] bg-[#0b0c14]/85 backdrop-blur-xl transition-all duration-200 animate-float-slow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#818cf8]',
          'shadow-[0_14px_36px_-10px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.16)]',
          'hover:border-[#818cf8]/60 hover:bg-[#111220]/90 hover:shadow-[0_0_28px_-4px_rgba(99,102,241,0.58),inset_0_1px_0_rgba(255,255,255,0.25)]'
        )}
      >
        {/* Subtle ambient indigo halo behind the robo */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 -z-10 rounded-[18px] bg-gradient-to-br from-[#6366f1]/25 via-transparent to-[#38bdf8]/20 opacity-70 blur-md transition-opacity group-hover:opacity-100"
        />

        {/* Custom Sleek Minimal AI Robo SVG */}
        <svg viewBox="0 0 64 64" className="h-10 w-10 overflow-visible" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="roboShell" x1="14" y1="16" x2="50" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f5f5f7" />
              <stop offset="55%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
            <linearGradient id="roboVisor" x1="16" y1="24" x2="48" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#09090f" />
              <stop offset="100%" stopColor="#141422" />
            </linearGradient>
            <radialGradient id="eyeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="55%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle collar / shoulder base */}
          <rect x="22" y="48" width="20" height="7" rx="3.5" fill="#1b1c29" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
          <circle cx="32" cy="51.5" r="1.5" fill="#34d399" />

          {/* Moving Head Group */}
          <g ref={headRef} style={{ willChange: 'transform' }}>
            {/* Antenna */}
            <g ref={antennaRef} style={{ willChange: 'transform' }}>
              <line x1="32" y1="19" x2="32" y2="11" stroke="rgba(199,210,254,0.65)" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="32" cy="9" r="3.4" fill="#818cf8" />
              <circle cx="32" cy="9" r="5.5" fill="rgba(129,140,248,0.28)" className="animate-pulse-soft" />
            </g>

            {/* Side ear pods */}
            <rect x="10.5" y="29" width="4.5" height="10" rx="2.2" fill="#27273a" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
            <rect x="49" y="29" width="4.5" height="10" rx="2.2" fill="#27273a" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />

            {/* Outer Head Shell */}
            <rect x="14" y="19" width="36" height="28" rx="11" fill="url(#roboShell)" />

            {/* Dark Glass Visor */}
            <rect x="18" y="24" width="28" height="17" rx="7" fill="url(#roboVisor)" stroke="rgba(255,255,255,0.12)" strokeWidth="0.9" />

            {/* Subtle top glass sheen */}
            <path d="M22 26.8H42" stroke="rgba(255,255,255,0.18)" strokeWidth="1.2" strokeLinecap="round" />

            {/* Tracking Luminous Eyes */}
            <g ref={eyesRef} style={{ willChange: 'transform' }}>
              <circle cx="26" cy="32.5" r="5.2" fill="url(#eyeGlow)" opacity="0.65" />
              <circle cx="38" cy="32.5" r="5.2" fill="url(#eyeGlow)" opacity="0.65" />
              <rect x="23.5" y="29.8" width="5" height="5.4" rx="2.5" fill={hovered ? '#ffffff' : '#7dd3fc'} />
              <rect x="35.5" y="29.8" width="5" height="5.4" rx="2.5" fill={hovered ? '#ffffff' : '#7dd3fc'} />
              <circle cx="25" cy="31.2" r="0.9" fill="#ffffff" />
              <circle cx="37" cy="31.2" r="0.9" fill="#ffffff" />
            </g>
          </g>
        </svg>

        {/* Online status pulse dot */}
        <span
          aria-hidden="true"
          className="absolute -right-1 -top-1 flex h-3 w-3 items-center justify-center"
        >
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-[#0b0c14]" />
        </span>
      </button>
    </div>
  );
}
