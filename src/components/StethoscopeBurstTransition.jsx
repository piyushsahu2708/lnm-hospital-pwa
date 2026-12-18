import { useEffect, useState } from 'react';
import { Stethoscope } from 'lucide-react';

const LOGO_SRC = '/logo300.png';

export function StethoscopeBurstTransition({ active, onComplete }) {
  const [phase, setPhase] = useState('idle'); // 'idle' | 'ready' | 'blast'
  const [logoFailed, setLogoFailed] = useState(false);

  useEffect(() => {
    if (!active) {
      setPhase('idle');
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const immediateTimer = setTimeout(() => {
        onComplete?.();
      }, 150);
      return () => clearTimeout(immediateTimer);
    }

    setPhase('ready');
  }, [active, onComplete]);

  const handleTapTrigger = () => {
    if (phase !== 'ready') return;
    setPhase('blast');
    setTimeout(() => {
      onComplete?.();
    }, 1350);
  };

  if (!active || phase === 'idle') return null;

  return (
    <>
      <style>{`
        @keyframes lnmLogoIdleFloat {
          0%, 100% {
            transform: scale(1) rotate(0deg);
          }
          50% {
            transform: scale(1.08) rotate(-6deg);
          }
        }

        @keyframes lnmIdlePulseRing {
          0% {
            transform: scale(0.95);
            opacity: 0.7;
          }
          100% {
            transform: scale(1.65);
            opacity: 0;
          }
        }

        @keyframes lnmLogoSpinBlast {
          0% {
            transform: scale(1) rotate(0deg);
            opacity: 1;
            filter: brightness(1);
          }
          28% {
            transform: scale(1.35) rotate(220deg);
            opacity: 1;
            filter: brightness(1.15);
          }
          62% {
            transform: scale(2.35) rotate(600deg);
            opacity: 0.92;
            filter: brightness(1.4);
          }
          100% {
            transform: scale(4.6) rotate(980deg);
            opacity: 0;
            filter: brightness(1.85);
          }
        }

        @keyframes lnmWaveExpand {
          0% {
            transform: scale(0.25);
            opacity: 0.95;
          }
          100% {
            transform: scale(5.4);
            opacity: 0;
          }
        }

        @keyframes lnmOverlayFadeOut {
          0% {
            opacity: 0.98;
          }
          68% {
            opacity: 0.94;
          }
          100% {
            opacity: 0;
          }
        }

        .lnm-logo-ready {
          animation: lnmLogoIdleFloat 2s ease-in-out infinite;
        }

        .lnm-idle-ring {
          animation: lnmIdlePulseRing 2s cubic-bezier(0.16, 1, 0.3, 1) infinite;
        }

        .lnm-logo-spin-blast {
          animation: lnmLogoSpinBlast 1.32s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .lnm-wave-ring-1 {
          animation: lnmWaveExpand 1.25s cubic-bezier(0.16, 1, 0.3, 1) 0.08s forwards;
        }

        .lnm-wave-ring-2 {
          animation: lnmWaveExpand 1.25s cubic-bezier(0.16, 1, 0.3, 1) 0.28s forwards;
        }

        .lnm-wave-ring-3 {
          animation: lnmWaveExpand 1.25s cubic-bezier(0.16, 1, 0.3, 1) 0.48s forwards;
        }

        .lnm-backdrop-blast {
          animation: lnmOverlayFadeOut 1.32s ease-out forwards;
        }
      `}</style>

      <div
        onClick={handleTapTrigger}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleTapTrigger();
          }
        }}
        aria-label="Tap LNM Hospital logo to enter"
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#06182b]/95 backdrop-blur-md select-none ${
          phase === 'ready' ? 'cursor-pointer' : 'pointer-events-none lnm-backdrop-blast'
        }`}
      >
        {/* Expanding Shockwave Rings on Tap */}
        {phase === 'blast' && (
          <div className="relative flex items-center justify-center">
            <span className="lnm-wave-ring-1 absolute h-28 w-28 rounded-full border-2 border-teal-400/90 bg-teal-500/15" />
            <span className="lnm-wave-ring-2 absolute h-28 w-28 rounded-full border-2 border-cyan-300/80" />
            <span className="lnm-wave-ring-3 absolute h-28 w-28 rounded-full border border-teal-200/70" />
          </div>
        )}

        {/* Idle Ripple Ring before Tap */}
        {phase === 'ready' && (
          <span className="lnm-idle-ring absolute h-28 w-28 rounded-full border border-teal-400/50 pointer-events-none" />
        )}

        {/* Center Interactive Hospital Logo */}
        <div
          className={`relative flex h-28 w-28 items-center justify-center rounded-3xl border border-teal-300/60 bg-white p-3 text-teal-700 shadow-[0_0_50px_rgba(45,212,191,0.45)] transition-transform active:scale-95 ${
            phase === 'ready' ? 'lnm-logo-ready' : 'lnm-logo-spin-blast'
          }`}
        >
          {!logoFailed ? (
            <img
              src={LOGO_SRC}
              alt="LNM Hospital Logo"
              onError={() => setLogoFailed(true)}
              className="h-full w-full object-contain"
            />
          ) : (
            <Stethoscope className="h-14 w-14" />
          )}
        </div>

        {/* Prompt Text (fades out on tap) */}
        <div
          className={`mt-6 text-center transition-opacity duration-300 ${
            phase === 'ready' ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <p className="text-sm font-semibold tracking-wide text-teal-300">
            Tap Logo to Enter
          </p>
          <p className="mt-1 text-xs text-slate-300">
            LNM Hospital workspace mein jaane ke liye tap karein
          </p>
        </div>
      </div>
    </>
  );
}

export default StethoscopeBurstTransition;