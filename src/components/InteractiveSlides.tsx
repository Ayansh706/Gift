import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  clampDragProgress,
  evaluateSwayCompletion,
  getFinaleCopy,
  getSlideCopy,
  type WishConfig,
} from '../lib/storyLogic';
import { soundEngine } from '../lib/soundEngine';
import { OrnateGoldenKey } from './ArtProps';
import { FireworksCanvas } from './FireworksCanvas';

interface SlideProps {
  config: WishConfig;
  onComplete?: () => void;
  onNext: () => void;
}

const KITCHEN_PHOTO = '/src/assets/images/kitchen_photo_v3_1798638009406.jpg';

function SlideHeader({
  title,
  sub,
  isDone,
}: {
  title: string;
  sub: string;
  isDone: boolean;
}) {
  return (
    <div
      key={`${isDone ? 'done' : 'prompt'}-${title}`}
      className="relative z-20 pt-16 px-6 text-center pointer-events-none animate-scene-fade-up"
    >
      <h1 className="font-display text-[28px] sm:text-[31px] leading-[1.16] font-semibold tracking-[-0.01em] text-[#fff9ef] story-title-shadow [text-wrap:balance]">
        {title}
      </h1>
      {sub && (
        <p className="mt-2 text-[14.5px] leading-snug text-[#f9ebd4]/92 font-medium story-sub-shadow">
          {sub}
        </p>
      )}
    </div>
  );
}

function NextButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <div className="relative z-30 flex justify-center mt-auto mb-10 animate-cta-pop">
      <button
        type="button"
        onClick={() => {
          soundEngine.playStepClick();
          onClick();
        }}
        className="min-h-[48px] px-8 py-2.5 rounded-full bg-gradient-to-b from-[#fae1a4] to-[#eab860] text-[#2a170a] font-semibold text-[15px] shadow-[0_10px_30px_rgba(0,0,0,0.45),0_0_24px_rgba(243,198,108,0.35),inset_0_1px_0_rgba(255,255,255,0.65)] hover:brightness-105 active:scale-95 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fff2cc] whitespace-nowrap"
      >
        {label}
      </button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 1: Drag antique brass key up to the snowy chalet arched front door   */
/* -------------------------------------------------------------------------- */
export function SlideKeyUnlock({ config, onNext }: SlideProps) {
  const copy = getSlideCopy(0, config);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [unlocked, setUnlocked] = useState(false);
  const [keyPos, setKeyPos] = useState<{ x: number; y: number } | null>(null);
  const draggingRef = useRef(false);

  const completeUnlock = () => {
    if (unlocked) return;
    setUnlocked(true);
    setKeyPos(null);
    soundEngine.playUnlockChime();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (unlocked) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore synthetic events
    }
    draggingRef.current = true;
    soundEngine.unlockAndStart();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!draggingRef.current || !stageRef.current || unlocked) return;
    const rect = stageRef.current.getBoundingClientRect();
    const xPct = clampDragProgress((e.clientX - rect.left) / rect.width) * 100;
    const yPct = clampDragProgress((e.clientY - rect.top) / rect.height) * 100;
    setKeyPos({ x: xPct, y: yPct });

    const dist = Math.hypot(xPct - 50, yPct - 63.5);
    if (dist < 14) {
      draggingRef.current = false;
      completeUnlock();
    }
  };

  const handlePointerUp = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (!unlocked) {
      setKeyPos(null);
    }
  };

  return (
    <div ref={stageRef} className="relative flex flex-col w-full h-full select-none touch-none">
      <SlideHeader
        title={unlocked ? copy.doneTitle : copy.promptTitle}
        sub={unlocked ? copy.doneSub : copy.promptSub}
        isDone={unlocked}
      />

      {!unlocked && (
        <button
          type="button"
          onClick={completeUnlock}
          aria-label={copy.hintAction}
          className="absolute left-1/2 top-[63.5%] -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border-2 border-[#ffe6a3]/85 bg-[#ffcf6d]/16 shadow-[0_0_26px_rgba(255,212,115,0.65)] animate-target-pulse cursor-pointer z-20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        />
      )}

      {unlocked && (
        <div
          className="absolute left-1/2 top-[63.5%] -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full pointer-events-none z-10 transition-opacity duration-700"
          style={{
            background:
              'radial-gradient(circle, rgba(255,222,140,0.68) 0%, rgba(255,165,60,0.22) 45%, transparent 72%)',
          }}
        />
      )}

      {!unlocked && (
        <button
          type="button"
          aria-label={`${copy.hintAction} — drag key to door or tap`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onClick={completeUnlock}
          className="absolute z-30 -translate-x-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffe599] rounded-full"
          style={{
            left: `${keyPos ? keyPos.x : 50}%`,
            top: `${keyPos ? keyPos.y : 80}%`,
            transition: draggingRef.current ? 'none' : 'left 320ms cubic-bezier(0.22,1,0.36,1), top 320ms cubic-bezier(0.22,1,0.36,1)',
          }}
        >
          <div className={keyPos ? '' : 'animate-gentle-float'}>
            <OrnateGoldenKey className="w-16 h-32" />
          </div>
        </button>
      )}

      {unlocked && <NextButton label={copy.nextButtonLabel} onClick={onNext} />}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 2: Peel golden packing ribbon to unveil the real open box & slippers */
/* -------------------------------------------------------------------------- */
export function SlideBoxUnpack({ config, onNext }: SlideProps) {
  const copy = getSlideCopy(1, config);
  const [opened, setOpened] = useState(false);
  const [pullProgress, setPullProgress] = useState(0);
  const startYRef = useRef<number | null>(null);

  const openBox = () => {
    if (opened) return;
    setPullProgress(1);
    setOpened(true);
    soundEngine.playTapeRip();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (opened) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore synthetic events
    }
    startYRef.current = e.clientY;
    soundEngine.unlockAndStart();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (startYRef.current === null || opened) return;
    const delta = e.clientY - startYRef.current;
    const p = clampDragProgress(delta / 95);
    setPullProgress(p);
    if (p >= 0.65) {
      startYRef.current = null;
      openBox();
    }
  };

  const handlePointerUp = () => {
    if (startYRef.current === null) return;
    startYRef.current = null;
    if (!opened) {
      setPullProgress(0);
    }
  };

  return (
    <div className="relative flex flex-col w-full h-full select-none">
      <SlideHeader
        title={opened ? copy.doneTitle : copy.promptTitle}
        sub={opened ? copy.doneSub : copy.promptSub}
        isDone={opened}
      />

      {/* Soft cinematic kraft-warm blur veil gently hiding the opened box & real slippers until peeled */}
      <div
        onClick={() => {
          if (!opened) openBox();
        }}
        className={`absolute inset-x-0 bottom-0 h-[44%] z-20 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          opened ? 'opacity-0 translate-y-8 pointer-events-none' : 'opacity-100 cursor-pointer'
        }`}
        style={{
          backdropFilter: `blur(${Math.max(0, (1 - pullProgress) * 14)}px)`,
          WebkitBackdropFilter: `blur(${Math.max(0, (1 - pullProgress) * 14)}px)`,
          background:
            'linear-gradient(180deg, transparent 0%, rgba(28, 16, 8, 0.42) 28%, rgba(20, 10, 4, 0.72) 100%)',
        }}
      />

      {/* Interactive brass-amber tape pull seal seated over the real moving box */}
      {!opened && (
        <div className="absolute left-1/2 top-[67%] -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center">
          {/* Vertical translucent tape strip that peels downward smoothly */}
          <div
            className="w-[3px] rounded-full bg-gradient-to-b from-[#fae1a4]/90 via-[#d99d42]/75 to-transparent mb-1 transition-all duration-200"
            style={{ height: `${Math.max(10, (1 - pullProgress) * 58)}px` }}
          />
          <button
            type="button"
            aria-label={copy.hintAction}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onClick={(e) => {
              e.stopPropagation();
              openBox();
            }}
            className="min-h-[48px] px-6 py-2.5 rounded-full bg-[#1f1209]/78 border border-[#fae0a2]/75 text-[#fff6e5] text-[14px] font-medium backdrop-blur-md shadow-[0_10px_28px_rgba(0,0,0,0.5),0_0_24px_rgba(255,212,115,0.32)] cursor-grab active:cursor-grabbing touch-none hover:bg-[#341d0d]/90 transition-all animate-gentle-float focus-visible:outline-2 focus-visible:outline-white"
            style={{
              transform: `translateY(${pullProgress * 58}px)`,
            }}
          >
            {copy.hintAction} ↓
          </button>
        </div>
      )}

      {/* Subtle warm spotlight glint after reveal on the two real pairs of red knit slippers */}
      {opened && (
        <div
          className="absolute left-1/2 top-[80%] -translate-x-1/2 -translate-y-1/2 w-[82%] h-28 rounded-full pointer-events-none z-10 transition-opacity duration-1000"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,220,145,0.2) 0%, transparent 70%)',
          }}
        />
      )}

      {opened && <NextButton label={copy.nextButtonLabel} onClick={onNext} />}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 3: Flip the real sizzling paratha on the cast-iron tawa              */
/* -------------------------------------------------------------------------- */
export function SlideParathaFlip({ config, onNext }: SlideProps) {
  const copy = getSlideCopy(2, config);
  const [flipping, setFlipping] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const tossParatha = () => {
    if (flipping) return;
    setFlipping(true);
    soundEngine.playParathaFlip();
    timerRef.current = window.setTimeout(() => {
      setFlipping(false);
      setFlipped(true);
    }, 1150);
  };

  return (
    <div className="relative flex flex-col w-full h-full select-none">
      <SlideHeader
        title={flipped ? copy.doneTitle : copy.promptTitle}
        sub={flipped ? copy.doneSub : copy.promptSub}
        isDone={flipped}
      />

      {/* Ambient real steam rising softly above the sizzling tawa */}
      <div className="absolute left-[48%] top-[61%] -translate-x-1/2 -translate-y-1/2 w-36 h-24 flex justify-around pointer-events-none z-10">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="w-5 h-12 rounded-full bg-white/22 blur-md"
            style={{
              opacity: flipped ? 0.85 : 0.45,
              animation: `steam-rise ${2.1 + i * 0.4}s ease-out infinite`,
              animationDelay: `${i * 0.45}s`,
            }}
          />
        ))}
      </div>

      {/* Photographic toss disc cropped directly from the real sizzling paratha photo! */}
      {flipping && (
        <div
          className="absolute left-[48.5%] top-[72.5%] -translate-x-1/2 -translate-y-1/2 w-[156px] h-[64px] z-30 pointer-events-none animate-paratha-photo-toss"
          style={{
            borderRadius: '50%',
            backgroundImage: `url(${KITCHEN_PHOTO})`,
            backgroundSize: '270% auto',
            backgroundPosition: '48.5% 74%',
            boxShadow: '0 16px 32px rgba(0,0,0,0.55), inset 0 0 18px rgba(255,212,125,0.28)',
          }}
        />
      )}

      {/* Subtle golden interactive halo directly framing the real paratha on the cast-iron tawa */}
      {!flipping && (
        <button
          type="button"
          aria-label={copy.hintAction}
          onClick={tossParatha}
          className={`absolute left-[48.5%] top-[72.5%] -translate-x-1/2 -translate-y-1/2 w-[170px] h-[64px] rounded-full z-30 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ffe599] transition-all duration-300 ${
            flipped
              ? 'border border-transparent bg-transparent'
              : 'border-2 border-[#ffe6a3]/85 bg-[#ffcf6d]/10 shadow-[0_0_26px_rgba(255,212,115,0.45)] animate-target-pulse'
          }`}
        />
      )}

      {/* Subtle toasted ghee shimmer ring after flipping */}
      {flipped && (
        <div
          className="absolute left-[48.5%] top-[72.5%] -translate-x-1/2 -translate-y-1/2 w-[180px] h-[72px] rounded-full pointer-events-none z-10 transition-opacity duration-700"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,208,110,0.26) 0%, transparent 72%)',
          }}
        />
      )}

      {flipped && <NextButton label={copy.nextButtonLabel} onClick={onNext} />}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 4: Sway firelight & slow-dance with the real couple & shadow         */
/* -------------------------------------------------------------------------- */
export function SlideShadowDance({ config, onNext }: SlideProps) {
  const copy = getSlideCopy(3, config);
  const [swayOffset, setSwayOffset] = useState(0);
  const [danced, setDanced] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const lastXRef = useRef<number | null>(null);
  const accumRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const nudgeDance = (dir = 1) => {
    soundEngine.playWarmChime();
    setSwayOffset(dir * 0.9);
    accumRef.current += 95;
    timersRef.current.push(window.setTimeout(() => setSwayOffset(-dir * 0.8), 260));
    timersRef.current.push(window.setTimeout(() => setSwayOffset(0), 620));
    if (evaluateSwayCompletion(accumRef.current, 90)) {
      setDanced(true);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore synthetic events
    }
    lastXRef.current = e.clientX;
    setIsDragging(true);
    soundEngine.unlockAndStart();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (lastXRef.current === null) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    accumRef.current += Math.abs(dx);
    setSwayOffset((prev) => Math.max(-1, Math.min(1, prev + dx / 55)));

    if (!danced && evaluateSwayCompletion(accumRef.current, 95)) {
      setDanced(true);
      soundEngine.playWarmChime();
    }
  };

  const handlePointerUp = () => {
    lastXRef.current = null;
    setIsDragging(false);
    setSwayOffset(0);
  };

  return (
    <div
      className="relative flex flex-col w-full h-full select-none touch-none"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <SlideHeader
        title={danced ? copy.doneTitle : copy.promptTitle}
        sub={danced ? copy.doneSub : copy.promptSub}
        isDone={danced}
      />

      {/* Living firelight warmth that sways naturally across the real couple & shadow on the limewash wall */}
      <div
        className="absolute inset-0 pointer-events-none z-10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transform: `translate3d(${swayOffset * 28}px, 0, 0)`,
          background:
            'radial-gradient(ellipse 46% 42% at 54% 48%, rgba(255,196,105,0.22) 0%, rgba(255,148,52,0.06) 45%, transparent 72%)',
        }}
      />

      {/* Delicate warm firefly embers drifting up from the fireplace when swaying */}
      {(isDragging || danced || Math.abs(swayOffset) > 0.1) && (
        <div className="absolute left-[18%] right-[12%] top-[34%] h-48 pointer-events-none z-20">
          {[12, 28, 46, 63, 78, 88].map((leftPct, i) => (
            <span
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full bg-[#ffdf94]/90 blur-[0.5px] animate-ember-drift"
              style={{
                left: `${leftPct}%`,
                top: `${25 + (i % 3) * 24}%`,
                animationDelay: `${i * 0.45}s`,
              }}
            />
          ))}
        </div>
      )}

      {!danced && (
        <div className="mt-auto mb-10 flex justify-center z-30">
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              nudgeDance(swayOffset >= 0 ? -1 : 1);
            }}
            aria-label={copy.hintAction}
            className="min-h-[48px] px-7 py-2.5 rounded-full bg-[#241309]/82 border border-[#f5d28d]/60 text-[#fff4dd] text-[14.5px] font-medium backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.45)] hover:bg-[#3a1f10]/90 active:scale-95 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ffe599]"
          >
            {`← ${copy.hintAction} →`}
          </button>
        </div>
      )}

      {danced && <NextButton label={copy.nextButtonLabel} onClick={onNext} />}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 5: Gently tuck the adorable real socked foot under the quilt         */
/* -------------------------------------------------------------------------- */
export function SlideTuckQuilt({ config, onNext }: SlideProps) {
  const copy = getSlideCopy(4, config);
  const [tucked, setTucked] = useState(false);

  const handleTuck = () => {
    if (tucked) return;
    setTucked(true);
    soundEngine.playSoftCloth();
  };

  return (
    <div
      onClick={() => {
        if (!tucked) handleTuck();
      }}
      className={`relative flex flex-col w-full h-full select-none ${!tucked ? 'cursor-pointer' : ''}`}
    >
      <SlideHeader
        title={tucked ? copy.doneTitle : copy.promptTitle}
        sub={tucked ? copy.doneSub : copy.promptSub}
        isDone={tucked}
      />

      {/* Soft quilted warmth fold that gently sweeps downward to tuck the real tiny socked foot in */}
      <div
        className="absolute left-[63%] top-[71.5%] w-[26%] h-[16%] rounded-2xl pointer-events-none z-20 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          opacity: tucked ? 0.96 : 0,
          transform: tucked ? 'translate3d(0, 6px, 0) scale(1.06)' : 'translate3d(-12px, -24px, 0) scale(0.82)',
          background:
            'radial-gradient(ellipse at 45% 40%, #4b1d1d 0%, #2a1012 58%, rgba(20, 8, 9, 0.92) 100%)',
          filter: 'blur(4px)',
          boxShadow: 'inset 0 6px 14px rgba(255, 200, 150, 0.14), 0 8px 20px rgba(0, 0, 0, 0.65)',
        }}
        aria-hidden="true"
      />

      {/* Delicate glowing tap cue right over the real tiny foot in cream knit sock */}
      {!tucked && (
        <button
          type="button"
          aria-label={copy.hintAction}
          onClick={(e) => {
            e.stopPropagation();
            handleTuck();
          }}
          className="absolute left-[74%] top-[77%] -translate-x-1/2 -translate-y-1/2 w-18 h-18 rounded-full border-2 border-[#ffe6a3]/88 bg-[#ffcf6d]/16 shadow-[0_0_26px_rgba(255,212,115,0.68)] animate-target-pulse cursor-pointer z-30 focus-visible:outline-2 focus-visible:outline-white"
        />
      )}

      {tucked && <NextButton label={copy.nextButtonLabel} onClick={onNext} />}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 6: Pick your side of the bed (real ivory pillows)                    */
/* -------------------------------------------------------------------------- */
export function SlidePickPillow({ config, onNext }: SlideProps) {
  const copy = getSlideCopy(5, config);
  const [chosenSide, setChosenSide] = useState<'left' | 'right' | null>(null);

  const pick = (side: 'left' | 'right') => {
    setChosenSide(side);
    soundEngine.playWarmChime();
  };

  return (
    <div className="relative flex flex-col w-full h-full select-none">
      <SlideHeader
        title={chosenSide ? copy.doneTitle : copy.promptTitle}
        sub={chosenSide ? copy.doneSub : copy.promptSub}
        isDone={chosenSide !== null}
      />

      <div className="absolute left-1/2 top-[59.4%] -translate-x-1/2 -translate-y-1/2 w-[41%] flex items-center justify-between gap-1.5 z-20">
        {(['left', 'right'] as const).map((side) => {
          const isSelected = chosenSide === side;
          return (
            <button
              key={side}
              type="button"
              aria-label={side === 'left' ? 'Choose left pillow' : 'Choose right pillow'}
              onClick={() => pick(side)}
              className={`relative flex-1 min-h-[48px] rounded-xl border-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffe599] ${
                isSelected
                  ? 'bg-[#ffdb96]/26 border-[#ffdf85] shadow-[0_0_28px_rgba(255,212,135,0.8),inset_0_0_16px_rgba(255,235,190,0.4)] scale-105'
                  : 'bg-[#fff2d4]/8 border-[#ffe7a8]/62 hover:bg-[#ffdf99]/20 hover:border-[#ffe599]'
              }`}
            >
              {isSelected && (
                <span className="absolute -top-7 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#241208]/92 border border-[#ffdf85]/85 text-[#ffe8ad] text-[10.5px] font-semibold tracking-wide whitespace-nowrap shadow-lg animate-cta-pop">
                  {`${config.receiverName}'s`}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {chosenSide && <NextButton label={copy.nextButtonLabel} onClick={onNext} />}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 7: Pull warmth across the real couple sharing the Kashmiri shawl     */
/* -------------------------------------------------------------------------- */
export function SlideShareShawl({ config, onNext }: SlideProps) {
  const copy = getSlideCopy(6, config);
  const [shared, setShared] = useState(false);
  const [progress, setProgress] = useState(0);
  const startXRef = useRef<number | null>(null);

  const shareShawl = () => {
    if (shared) return;
    setProgress(1);
    setShared(true);
    soundEngine.playSoftCloth();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (shared) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore synthetic events
    }
    startXRef.current = e.clientX;
    soundEngine.unlockAndStart();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (startXRef.current === null || shared) return;
    const dx = e.clientX - startXRef.current;
    const p = clampDragProgress(dx / 110);
    setProgress(p);
    if (p >= 0.6) {
      startXRef.current = null;
      shareShawl();
    }
  };

  const handlePointerUp = () => {
    if (startXRef.current === null) return;
    startXRef.current = null;
    if (!shared) {
      setProgress(0);
    }
  };

  return (
    <div
      onClick={() => {
        if (!shared) shareShawl();
      }}
      className={`relative flex flex-col w-full h-full select-none ${!shared ? 'cursor-pointer' : ''}`}
    >
      <SlideHeader
        title={shared ? copy.doneTitle : copy.promptTitle}
        sub={shared ? copy.doneSub : copy.promptSub}
        isDone={shared}
      />

      {/* Cool blue night mist that gently lifts into golden crimson warmth as the shawl wraps closer */}
      <div
        className="absolute inset-0 pointer-events-none z-10 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          background: shared
            ? 'radial-gradient(ellipse 64% 48% at 50% 58%, rgba(255,180,95,0.2) 0%, transparent 72%)'
            : `linear-gradient(90deg, transparent ${20 + progress * 50}%, rgba(16, 36, 78, ${0.42 * (1 - progress)}) 100%)`,
        }}
      />

      {/* Interactive drag/tap cue seated softly across the crimson embroidered Kashmiri shawl */}
      {!shared && (
        <button
          type="button"
          aria-label={copy.hintAction}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onClick={(e) => {
            e.stopPropagation();
            shareShawl();
          }}
          className="absolute top-[60%] -translate-x-1/2 -translate-y-1/2 z-30 min-h-[48px] px-6 py-2.5 rounded-full bg-[#3d1112]/80 border border-[#ffdf99]/80 text-[#fff5e2] text-[14px] font-medium backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.48),0_0_24px_rgba(255,196,105,0.38)] cursor-grab active:cursor-grabbing touch-none whitespace-nowrap transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-white"
          style={{
            left: `${44 + progress * 16}%`,
          }}
        >
          {`${copy.hintAction} →`}
        </button>
      )}

      {shared && <NextButton label={copy.nextButtonLabel} onClick={onNext} />}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 8: Hang the second antique brass key onto the real right brass knob  */
/* -------------------------------------------------------------------------- */
export function SlideHangKey({ config, onNext }: SlideProps) {
  const copy = getSlideCopy(7, config);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [hung, setHung] = useState(false);
  const [keyPos, setKeyPos] = useState<{ x: number; y: number } | null>(null);
  const draggingRef = useRef(false);
  const nextTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (nextTimerRef.current !== null) {
        window.clearTimeout(nextTimerRef.current);
      }
    };
  }, []);

  const hangKey = () => {
    if (hung) return;
    setHung(true);
    setKeyPos(null);
    soundEngine.playKeyHookClink();
    nextTimerRef.current = window.setTimeout(() => {
      onNext();
    }, 2600);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (hung) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore synthetic events
    }
    draggingRef.current = true;
    soundEngine.unlockAndStart();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!draggingRef.current || !stageRef.current || hung) return;
    const rect = stageRef.current.getBoundingClientRect();
    const xPct = clampDragProgress((e.clientX - rect.left) / rect.width) * 100;
    const yPct = clampDragProgress((e.clientY - rect.top) / rect.height) * 100;
    setKeyPos({ x: xPct, y: yPct });

    // Real empty right brass knob sits around (60%, 45%) on keyrack_photo_v3
    if (Math.hypot(xPct - 60, yPct - 45) < 18) {
      draggingRef.current = false;
      hangKey();
    }
  };

  const handlePointerUp = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (!hung) {
      setKeyPos(null);
    }
  };

  return (
    <div ref={stageRef} className="relative flex flex-col w-full h-full select-none touch-none">
      <SlideHeader
        title={hung ? copy.doneTitle : copy.promptTitle}
        sub={hung ? copy.doneSub : copy.promptSub}
        isDone={hung}
      />

      {/* Right empty real brass knob target halo */}
      {!hung && (
        <button
          type="button"
          onClick={hangKey}
          aria-label={copy.hintAction}
          className="absolute left-[60%] top-[45%] -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border-2 border-[#ffe6a3]/90 bg-[#ffcf6d]/18 shadow-[0_0_26px_rgba(255,212,115,0.72)] animate-target-pulse cursor-pointer z-20 focus-visible:outline-2 focus-visible:outline-white"
        />
      )}

      {/* Draggable second key OR hung swinging key aligned right below the real right brass knob */}
      {hung ? (
        <>
          <div
            className="absolute left-[61.5%] top-[44.6%] -translate-x-1/2 pointer-events-none z-20 animate-key-pendulum"
            style={{ transformOrigin: '50% 10px' }}
          >
            <OrnateGoldenKey className="w-[66px] h-[134px]" />
          </div>
          <NextButton
            label={copy.nextButtonLabel}
            onClick={() => {
              if (nextTimerRef.current !== null) {
                window.clearTimeout(nextTimerRef.current);
              }
              onNext();
            }}
          />
        </>
      ) : (
        <button
          type="button"
          aria-label={`${copy.hintAction} — drag second key onto knob or tap`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onClick={hangKey}
          className="absolute z-30 -translate-x-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing rounded-full focus-visible:outline-2 focus-visible:outline-[#ffe599]"
          style={{
            left: `${keyPos ? keyPos.x : 56}%`,
            top: `${keyPos ? keyPos.y : 78}%`,
            transition: draggingRef.current ? 'none' : 'left 320ms cubic-bezier(0.22,1,0.36,1), top 320ms cubic-bezier(0.22,1,0.36,1)',
          }}
        >
          <div className={keyPos ? '' : 'animate-gentle-float'}>
            <OrnateGoldenKey className="w-[76px] h-[152px]" />
          </div>
        </button>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Finale: Snowy Fireworks + Wish + 4-Option Quiz + Restart Button            */
/* -------------------------------------------------------------------------- */
interface FinaleProps {
  config: WishConfig;
  onSelectQuiz: (index: number) => void;
  onReplay: () => void;
}

export function SlideFinale({ config, onSelectQuiz, onReplay }: FinaleProps) {
  const copy = getSlideCopy(8, config);
  const finale = getFinaleCopy(config);
  const [phase, setPhase] = useState<'greeting' | 'note' | 'quiz' | 'restart'>('greeting');

  useEffect(() => {
    if (phase === 'greeting') {
      const t = window.setTimeout(() => setPhase('note'), 4000);
      return () => window.clearTimeout(t);
    }
    if (phase === 'note') {
      const t = window.setTimeout(() => setPhase('quiz'), 4200);
      return () => window.clearTimeout(t);
    }
  }, [phase]);

  const handleOptionPick = (index: number) => {
    soundEngine.playWarmChime();
    onSelectQuiz(index);
    setPhase('restart');
  };

  return (
    <div className="relative flex flex-col w-full h-full select-none">
      {/* Live starry sky heart fireworks */}
      <FireworksCanvas active className="absolute inset-0 w-full h-full z-10" />

      {phase === 'greeting' && (
        <div
          key="greeting"
          className="relative z-20 pt-20 px-6 text-center animate-scene-fade-up"
        >
          <h1 className="font-display text-[36px] sm:text-[40px] leading-[1.1] font-semibold text-[#fff9ee] story-title-shadow">
            {finale.greetingTitle}
          </h1>
          <p className="mt-2.5 font-display text-[28px] font-medium text-[#ffe3a3] story-sub-shadow">
            {config.receiverName}
          </p>
          <p className="mt-1 text-[13.5px] text-[#f9ebd4]/90 story-sub-shadow">
            {config.lang === 'english'
              ? `With all my love, ${config.senderName}`
              : `Hamesha tumhara, ${config.senderName}`}
          </p>
        </div>
      )}

      {phase === 'note' && (
        <div
          key="note"
          className="relative z-20 pt-20 px-6 text-center animate-scene-fade-up"
        >
          <h1 className="font-display text-[28px] sm:text-[31px] leading-[1.18] font-semibold text-[#fff9ee] story-title-shadow [text-wrap:balance]">
            {finale.noteTitle}
          </h1>
          <p className="mt-2.5 text-[15px] text-[#fae9ce]/95 font-medium story-sub-shadow">
            {finale.noteSub}
          </p>
        </div>
      )}

      {phase === 'quiz' && (
        <div
          key="quiz"
          className="relative z-30 flex flex-col items-center justify-end flex-1 pb-10 px-5 animate-scene-fade-up"
        >
          <h2 className="font-display text-[24px] sm:text-[26px] leading-[1.2] font-semibold text-center text-[#fff9ee] story-title-shadow mb-4 [text-wrap:balance]">
            {finale.quizQuestion}
          </h2>
          <div className="w-full max-w-[320px] flex flex-col gap-2.5">
            {finale.quizOptions.map((option, idx) => (
              <button
                key={option}
                type="button"
                onClick={() => handleOptionPick(idx)}
                className="w-full min-h-[48px] px-5 py-2.5 rounded-full bg-[#0d1529]/80 border border-[#f5dfa9]/60 text-[#fff7e8] text-[15px] font-medium backdrop-blur-md hover:bg-[#f2ca80] hover:text-[#2a170a] hover:border-[#fff0c4] transition-all duration-200 active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffe599]"
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      )}

      {phase === 'restart' && (
        <div
          key="restart"
          className="relative z-30 flex flex-col items-center justify-end flex-1 pb-12 px-6 text-center animate-scene-fade-up"
        >
          <h2 className="font-display text-[25px] sm:text-[27px] leading-[1.22] font-semibold text-[#fff9ee] story-title-shadow mb-5 [text-wrap:balance]">
            {finale.closingTitle}
          </h2>
          <button
            type="button"
            onClick={() => {
              soundEngine.playStepClick();
              onReplay();
            }}
            className="min-h-[50px] px-8 py-2.5 rounded-full bg-gradient-to-b from-[#fae1a4] to-[#eab860] text-[#2a170a] font-semibold text-[15.5px] inline-flex items-center gap-2 shadow-[0_10px_30px_rgba(243,198,108,0.42),inset_0_1px_0_rgba(255,255,255,0.65)] hover:brightness-105 active:scale-95 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <RotateCcw className="w-4 h-4" />
            {finale.replayButton}
          </button>
        </div>
      )}

      {/* Quiet quick skip link during greeting/note phases */}
      {(phase === 'greeting' || phase === 'note') && (
        <div className="relative z-30 mt-auto mb-10 flex justify-center">
          <button
            type="button"
            onClick={() => {
              soundEngine.playStepClick();
              setPhase('quiz');
            }}
            className="min-h-[44px] px-7 rounded-full bg-[#0d1528]/82 border border-[#fae0a2]/58 text-[#fff6e5] text-[14.5px] font-medium backdrop-blur-md shadow-[0_8px_22px_rgba(0,0,0,0.45)] hover:bg-[#192748]/92 transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ffe599]"
          >
            {copy.nextButtonLabel}
          </button>
        </div>
      )}
    </div>
  );
}
