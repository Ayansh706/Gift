import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';
import {
  buildShareSearch,
  getNextSlideIndex,
  getPrevSlideIndex,
  getSlideCopy,
  parseConfigFromSearch,
  parseInitialSlideFromSearch,
  SLIDE_META,
  TOTAL_SLIDES,
  type WishConfig,
} from './lib/storyLogic';
import { soundEngine } from './lib/soundEngine';
import { SnowCanvas } from './components/SnowCanvas';
import { CustomizeModal } from './components/CustomizeModal';
import {
  SlideBoxUnpack,
  SlideFinale,
  SlideHangKey,
  SlideKeyUnlock,
  SlideParathaFlip,
  SlidePickPillow,
  SlideShadowDance,
  SlideShareShawl,
  SlideTuckQuilt,
} from './components/InteractiveSlides';

const SCENE_IMAGES: Record<string, string> = {
  cottage: '/src/assets/images/villa_exterior_real_1798636823898.jpg',
  entryway: '/src/assets/images/entryway_photo_v3_1798638008410.jpg',
  kitchen: '/src/assets/images/kitchen_photo_v3_1798638009406.jpg',
  living: '/src/assets/images/living_photo_v3_1798638010619.jpg',
  bedroomQuilt: '/src/assets/images/bedroom_photo_v3_1798638009748.jpg',
  bedroom: '/src/assets/images/bedroom_real_1798636827998.jpg',
  window: '/src/assets/images/window_photo_v3_1798638011360.jpg',
  keyrack: '/src/assets/images/keyrack_photo_v3_1798638012992.jpg',
};

type ZoomPhase = 'idle' | 'pullout' | 'hold' | 'zoomin';

interface CameraTransition {
  phase: ZoomPhase;
  origin: string;
  scale: number;
  overlayOpacity: number;
  glowOpacity: number;
  durationMs: number;
  easing: string;
}

const IDLE_CAMERA: CameraTransition = {
  phase: 'idle',
  origin: '50% 54%',
  scale: 1,
  overlayOpacity: 0,
  glowOpacity: 0,
  durationMs: 0,
  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
};

export default function App() {
  const [config, setConfig] = useState<WishConfig>(() =>
    typeof window !== 'undefined' ? parseConfigFromSearch(window.location.search) : parseConfigFromSearch('')
  );
  const [slideIndex, setSlideIndex] = useState<number>(() =>
    typeof window !== 'undefined' ? parseInitialSlideFromSearch(window.location.search) : 0
  );
  const [camera, setCamera] = useState<CameraTransition>(IDLE_CAMERA);
  const [muted, setMuted] = useState(false);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [imageError, setImageError] = useState<Record<string, boolean>>({});
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => {
      soundEngine.stopMusic();
      clearTimers();
    };
  }, []);

  const meta = SLIDE_META[slideIndex];
  const copy = getSlideCopy(slideIndex, config);

  /**
   * Authentic 3-phase per-window camera zoom transition matching the video:
   * 1. Pull camera out from the previous room's exact window on the snowy chalet
   * 2. Hold briefly on the full glowing snowy exterior so the viewer feels the whole house
   * 3. Zoom smoothly straight into the next room's specific glowing window, crossfading in!
   */
  const navigateToSlide = useCallback(
    (targetIndex: number, useWindowZoom = true) => {
      const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, targetIndex));
      if (clamped === slideIndex) return;

      clearTimers();

      if (!useWindowZoom) {
        setCamera(IDLE_CAMERA);
        setSlideIndex(clamped);
        return;
      }

      const fromMeta = SLIDE_META[slideIndex];
      const toMeta = SLIDE_META[clamped];
      const isLeavingExterior = slideIndex === 0 || slideIndex === 8;
      const isEnteringExterior = clamped === 0 || clamped === 8;

      // Exterior <-> Exterior (e.g. Finale Restart -> Slide 1): smooth quick dissolve
      if (isLeavingExterior && isEnteringExterior) {
        setCamera({
          phase: 'hold',
          origin: '50% 54%',
          scale: 1,
          overlayOpacity: 1,
          glowOpacity: 0.14,
          durationMs: 280,
          easing: 'ease-out',
        });
        timersRef.current.push(
          window.setTimeout(() => {
            setSlideIndex(clamped);
            setCamera({
              phase: 'hold',
              origin: '50% 54%',
              scale: 1,
              overlayOpacity: 0,
              glowOpacity: 0,
              durationMs: 420,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            });
          }, 260)
        );
        timersRef.current.push(
          window.setTimeout(() => {
            setCamera(IDLE_CAMERA);
          }, 700)
        );
        return;
      }

      // Case A: Starting outside at Slide 1 (or Finale) and zooming straight into target room's window
      if (isLeavingExterior && !isEnteringExterior) {
        setCamera({
          phase: 'hold',
          origin: toMeta.windowOrigin,
          scale: 1,
          overlayOpacity: 1,
          glowOpacity: 0,
          durationMs: 0,
          easing: 'cubic-bezier(0.32, 0.04, 0.2, 1)',
        });

        timersRef.current.push(
          window.setTimeout(() => {
            setCamera({
              phase: 'zoomin',
              origin: toMeta.windowOrigin,
              scale: 3.3,
              overlayOpacity: 1,
              glowOpacity: 0.42,
              durationMs: 740,
              easing: 'cubic-bezier(0.36, 0.04, 0.2, 1)',
            });
          }, 40)
        );

        timersRef.current.push(
          window.setTimeout(() => {
            setSlideIndex(clamped);
            setCamera((prev) => ({
              ...prev,
              overlayOpacity: 0,
              glowOpacity: 0,
              durationMs: 420,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }));
          }, 680)
        );

        timersRef.current.push(
          window.setTimeout(() => {
            setCamera(IDLE_CAMERA);
          }, 1120)
        );
        return;
      }

      // Case B: Pulling out from a room back to the full snowy exterior (e.g. Slide 8 -> Slide 9 Finale)
      if (!isLeavingExterior && isEnteringExterior) {
        setCamera({
          phase: 'pullout',
          origin: fromMeta.windowOrigin,
          scale: 3.3,
          overlayOpacity: 0,
          glowOpacity: 0.32,
          durationMs: 0,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        });

        timersRef.current.push(
          window.setTimeout(() => {
            setCamera({
              phase: 'pullout',
              origin: fromMeta.windowOrigin,
              scale: 3.3,
              overlayOpacity: 1,
              glowOpacity: 0.28,
              durationMs: 260,
              easing: 'ease-out',
            });
          }, 25)
        );

        timersRef.current.push(
          window.setTimeout(() => {
            setSlideIndex(clamped);
            setCamera({
              phase: 'pullout',
              origin: fromMeta.windowOrigin,
              scale: 1,
              overlayOpacity: 1,
              glowOpacity: 0,
              durationMs: 780,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            });
          }, 280)
        );

        timersRef.current.push(
          window.setTimeout(() => {
            setCamera(IDLE_CAMERA);
          }, 1100)
        );
        return;
      }

      // Case C: Room A -> Pull out from Window A -> Pause on full house -> Zoom straight into Window B -> Room B!
      setCamera({
        phase: 'pullout',
        origin: fromMeta.windowOrigin,
        scale: 3.25,
        overlayOpacity: 0,
        glowOpacity: 0.3,
        durationMs: 0,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      });

      // Fade exterior window view in smoothly over Room A
      timersRef.current.push(
        window.setTimeout(() => {
          setCamera({
            phase: 'pullout',
            origin: fromMeta.windowOrigin,
            scale: 3.25,
            overlayOpacity: 1,
            glowOpacity: 0.25,
            durationMs: 240,
            easing: 'ease-out',
          });
        }, 25)
      );

      // Pull back gracefully to show the full snowy Himalayan chalet
      timersRef.current.push(
        window.setTimeout(() => {
          setCamera({
            phase: 'pullout',
            origin: fromMeta.windowOrigin,
            scale: 1,
            overlayOpacity: 1,
            glowOpacity: 0,
            durationMs: 560,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          });
        }, 270)
      );

      // Hold gently on full exterior, shift origin silently to Window B (safe at scale 1!)
      timersRef.current.push(
        window.setTimeout(() => {
          setCamera({
            phase: 'hold',
            origin: toMeta.windowOrigin,
            scale: 1,
            overlayOpacity: 1,
            glowOpacity: 0,
            durationMs: 0,
            easing: 'cubic-bezier(0.36, 0.04, 0.2, 1)',
          });
        }, 860)
      );

      // Zoom straight INTO Window B!
      timersRef.current.push(
        window.setTimeout(() => {
          setCamera({
            phase: 'zoomin',
            origin: toMeta.windowOrigin,
            scale: 3.35,
            overlayOpacity: 1,
            glowOpacity: 0.44,
            durationMs: 680,
            easing: 'cubic-bezier(0.36, 0.04, 0.2, 1)',
          });
        }, 1020)
      );

      // Swap Room B in underneath and smoothly dissolve the zoomed window pane
      timersRef.current.push(
        window.setTimeout(() => {
          setSlideIndex(clamped);
          setCamera((prev) => ({
            ...prev,
            overlayOpacity: 0,
            glowOpacity: 0,
            durationMs: 420,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }));
        }, 1620)
      );

      timersRef.current.push(
        window.setTimeout(() => {
          setCamera(IDLE_CAMERA);
        }, 2060)
      );
    },
    [slideIndex]
  );

  const handleToggleMute = () => {
    const nextMuted = soundEngine.toggleMute();
    setMuted(nextMuted);
  };

  const handleApplyConfig = (next: WishConfig) => {
    setConfig(next);
    if (typeof window !== 'undefined') {
      const nextUrl = `${window.location.pathname}${buildShareSearch(next)}`;
      window.history.replaceState({}, '', nextUrl);
    }
    clearTimers();
    setCamera(IDLE_CAMERA);
    setSlideIndex(0);
  };

  const handleReplay = () => {
    setConfig((prev) => ({ ...prev, selectedQuizIndex: null }));
    navigateToSlide(0, true);
  };

  const handleSelectQuiz = (idx: number) => {
    setConfig((prev) => ({ ...prev, selectedQuizIndex: idx }));
  };

  const activeImageSrc = SCENE_IMAGES[meta.imageKey];
  const isTransitioning = camera.phase !== 'idle';

  return (
    <div
      data-slide={slideIndex + 1}
      data-camera-phase={camera.phase}
      className="relative min-h-[100dvh] w-full bg-[#070d1c] text-[#fff8ee] flex items-center justify-center overflow-hidden"
    >
      {/* Ambient blurred full-bleed Himalayan night backdrop for wide desktop viewports */}
      <div className="hidden lg:block fixed inset-0 pointer-events-none" aria-hidden="true">
        <img
          src={SCENE_IMAGES.cottage}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover scale-110 blur-3xl opacity-26"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#060b18]/92 via-[#091224]/82 to-[#100d18]/92" />
        <SnowCanvas intensity="light" className="absolute inset-0 w-full h-full opacity-55" />
      </div>

      {/* Balanced Desktop + Mobile layout container */}
      <div className="relative z-10 w-full lg:max-w-[1180px] flex items-center justify-center lg:justify-between gap-10 lg:px-10 min-h-[100dvh]">
        {/* Quiet Desktop Editorial Chapter Rail */}
        <aside className="hidden lg:flex flex-col w-[290px] shrink-0 py-8">
          <div className="mb-7">
            <h2 className="font-display text-[30px] leading-[1.1] font-semibold text-[#fff9ee] tracking-[-0.015em]">
              Dream Ghar
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-[#e8d7be]/75">
              {config.lang === 'english'
                ? `An interactive New Year ${config.year} story made for ${config.receiverName}.`
                : `${config.receiverName} ke liye ek chhota sa New Year ${config.year} ghar.`}
            </p>
          </div>

          <nav aria-label="Story chapters" className="space-y-1 border-l border-white/12 pl-4">
            {SLIDE_META.map((item) => {
              const isCurrent = item.index === slideIndex;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    soundEngine.playStepClick();
                    navigateToSlide(item.index, true);
                  }}
                  className={`w-full text-left py-2 flex items-baseline justify-between gap-3 transition cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-[#ffe599] ${
                    isCurrent
                      ? 'text-[#ffe4a6] font-semibold'
                      : 'text-[#e9d9c0]/62 hover:text-[#fff6e6]'
                  }`}
                >
                  <span className="text-[14px] truncate">
                    {config.lang === 'english' ? item.chapterEnglish : item.chapterHinglish}
                  </span>
                  <span className="text-[11.5px] tabular-nums opacity-70 whitespace-nowrap shrink-0">
                    {String(item.index + 1).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigateToSlide(getPrevSlideIndex(slideIndex), true)}
              disabled={slideIndex === 0}
              aria-label="Previous slide"
              className="min-w-[40px] min-h-[40px] rounded-full border border-white/15 flex items-center justify-center text-[#fff5e4] hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigateToSlide(getNextSlideIndex(slideIndex), true)}
              disabled={slideIndex === TOTAL_SLIDES - 1}
              aria-label="Next slide"
              className="min-w-[40px] min-h-[40px] rounded-full border border-white/15 flex items-center justify-center text-[#fff5e4] hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <span className="ml-auto text-[12px] tabular-nums text-[#e8d7be]/60">
              {slideIndex + 1} / {TOTAL_SLIDES}
            </span>
          </div>
        </aside>

        {/* PRIMARY FOCAL ANCHOR: Clean full-bleed Vertical 9:16 Photorealistic Story Stage */}
        <main className="relative w-full h-[100dvh] lg:w-[405px] lg:h-[min(92dvh,800px)] lg:aspect-[9/16] lg:rounded-[28px] overflow-hidden bg-[#0a1326] lg:border lg:border-[#f4d799]/24 lg:shadow-[0_28px_90px_rgba(0,0,0,0.78)] shrink-0">
          {/* Active Photorealistic Room / Exterior Backdrop with subtle living breathing motion */}
          {activeImageSrc && !imageError[meta.imageKey] && (
            <img
              key={`${meta.imageKey}-${slideIndex}`}
              src={activeImageSrc}
              alt={config.lang === 'english' ? meta.chapterEnglish : meta.chapterHinglish}
              referrerPolicy="no-referrer"
              onError={() =>
                setImageError((prev) => ({
                  ...prev,
                  [meta.imageKey]: true,
                }))
              }
              className="absolute inset-0 w-full h-full object-cover animate-room-reveal"
            />
          )}

          {/* Measured Top & Subtle Bottom Scrims for effortless serif headline readability */}
          <div
            className="absolute inset-x-0 top-0 h-[42%] bg-gradient-to-b from-[#060b18]/82 via-[#060b18]/40 to-transparent pointer-events-none z-10"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-t from-[#060b18]/58 via-[#060b18]/18 to-transparent pointer-events-none z-10"
            aria-hidden="true"
          />

          {/* Soft falling snow over exterior & finale slides */}
          {(slideIndex === 0 || slideIndex === 8) && (
            <SnowCanvas intensity="medium" className="absolute inset-0 w-full h-full z-10" />
          )}

          {/* PER-WINDOW CINEMATIC EXTERIOR ZOOM BRIDGE (matches reference video) */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 z-40 overflow-hidden bg-[#080f20] ${
              isTransitioning ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
            style={{
              opacity: camera.overlayOpacity,
              transition: `opacity ${camera.durationMs > 0 ? Math.min(420, camera.durationMs) : 0}ms ${camera.easing}`,
            }}
          >
            <img
              src={SCENE_IMAGES.cottage}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover will-change-transform"
              style={{
                transformOrigin: camera.origin,
                transform: `scale(${camera.scale})`,
                transition:
                  camera.durationMs > 0
                    ? `transform ${camera.durationMs}ms ${camera.easing}`
                    : 'none',
              }}
            />
            <SnowCanvas intensity="light" className="absolute inset-0 w-full h-full opacity-75" />
            {/* Warm golden window glass light bloom as camera dives into or exits a window */}
            <div
              className="absolute inset-0"
              style={{
                opacity: camera.glowOpacity,
                background:
                  'radial-gradient(circle at 50% 50%, rgba(255,220,145,0.65) 0%, rgba(255,172,72,0.18) 46%, rgba(8,15,32,0.38) 100%)',
                transition: `opacity ${camera.durationMs > 0 ? camera.durationMs : 220}ms ease`,
              }}
            />
          </div>

          {/* Top Floating Story Chrome: Timestamp + Mute Toggle */}
          <div className="absolute top-0 inset-x-0 z-40 flex items-center justify-between px-4 pt-4 pointer-events-none">
            <span className="px-3.5 py-1.5 rounded-full bg-[#091124]/60 border border-white/15 backdrop-blur-md text-[13px] font-medium text-[#fff6e8] tabular-nums pointer-events-auto">
              {copy.timestamp}
            </span>

            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={muted ? 'Unmute sound' : 'Mute sound'}
              className="min-w-[40px] min-h-[40px] rounded-full bg-[#091124]/60 border border-white/15 backdrop-blur-md flex items-center justify-center text-[#fff6e8] hover:bg-[#162344]/85 transition pointer-events-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ffe599]"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>

          {/* Active Interactive Slide Content */}
          <div className="relative z-20 w-full h-full">
            {slideIndex === 0 && <SlideKeyUnlock config={config} onNext={() => navigateToSlide(1)} />}
            {slideIndex === 1 && <SlideBoxUnpack config={config} onNext={() => navigateToSlide(2)} />}
            {slideIndex === 2 && <SlideParathaFlip config={config} onNext={() => navigateToSlide(3)} />}
            {slideIndex === 3 && <SlideShadowDance config={config} onNext={() => navigateToSlide(4)} />}
            {slideIndex === 4 && <SlideTuckQuilt config={config} onNext={() => navigateToSlide(5)} />}
            {slideIndex === 5 && <SlidePickPillow config={config} onNext={() => navigateToSlide(6)} />}
            {slideIndex === 6 && <SlideShareShawl config={config} onNext={() => navigateToSlide(7)} />}
            {slideIndex === 7 && <SlideHangKey config={config} onNext={() => navigateToSlide(8)} />}
            {slideIndex === 8 && (
              <SlideFinale
                config={config}
                onSelectQuiz={handleSelectQuiz}
                onReplay={handleReplay}
              />
            )}
          </div>
        </main>

        {/* Quiet Desktop Personalization Summary */}
        <aside className="hidden lg:flex flex-col w-[260px] shrink-0 text-[#e9d9c0]/80">
          <div className="space-y-4">
            <div>
              <p className="text-[12px] text-[#e9d9c0]/55">Currently playing for</p>
              <p className="font-display text-[22px] text-[#fff8ee] mt-0.5">{config.receiverName}</p>
            </div>
            <div className="h-px bg-white/10" />
            <div>
              <p className="text-[12px] text-[#e9d9c0]/55">From</p>
              <p className="text-[15px] text-[#fff8ee] font-medium mt-0.5">{config.senderName}</p>
            </div>
            <div className="h-px bg-white/10" />
            <p className="text-[13px] leading-relaxed text-[#e9d9c0]/65">
              {config.lang === 'english'
                ? 'Tap or drag directly inside each room to unlock the next window and watch the story unfold.'
                : 'Har scene mein drag ya tap karke next khidki kholo aur poori kahani dekho.'}
            </p>
            <button
              type="button"
              onClick={() => setCustomizeOpen(true)}
              className="mt-2 min-h-[42px] px-5 rounded-full border border-[#f5d28d]/45 text-[#ffe6aa] text-[13.5px] font-medium hover:bg-[#f5d28d]/14 transition cursor-pointer w-fit"
            >
              {config.lang === 'english' ? 'Personalize names' : 'Naam badlo'}
            </button>
          </div>
        </aside>
      </div>

      {/* Personalize Modal (desktop rail trigger only — bottom strip removed as requested) */}
      <CustomizeModal
        open={customizeOpen}
        config={config}
        onClose={() => setCustomizeOpen(false)}
        onApply={handleApplyConfig}
      />
    </div>
  );
}
