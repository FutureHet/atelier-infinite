import { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  ArrowLeft,
  BookOpen,
  Pause,
  Play,
  Volume2,
  VolumeX,
  RotateCcw,
  Move,
} from 'lucide-react';
import { getArtworkById, getRoomById } from '../../data/galleryData';
import { useGalleryStore, type SidebarTab } from '../../store/useGalleryStore';
import { detectWebGLSupport, prefersReducedMotion } from '../../utils/webgl';
import { World3DScene } from './World3DScene';
import { AmbientSoundscape } from './ambientAudio';

const STORY_TABS: { id: SidebarTab; label: string }[] = [
  { id: 'story', label: 'Story' },
  { id: 'inspiration', label: 'Inspiration' },
  { id: 'process', label: 'Process' },
];

export function World3DOverlay() {
  const selectedArtworkId = useGalleryStore((s) => s.selectedArtworkId);
  const exitWorld3D = useGalleryStore((s) => s.exitWorld3D);
  const sidebarTab = useGalleryStore((s) => s.sidebarTab);
  const setSidebarTab = useGalleryStore((s) => s.setSidebarTab);

  const artwork = getArtworkById(selectedArtworkId);
  const room = getRoomById(artwork.roomId);

  const [webglReady] = useState<boolean>(() => detectWebGLSupport());
  const [isMotionPaused, setIsMotionPaused] = useState<boolean>(() =>
    prefersReducedMotion(),
  );
  const [isAudioOn, setIsAudioOn] = useState(false);
  const [showStoryCard, setShowStoryCard] = useState(true);
  const [zoomPercent, setZoomPercent] = useState(100);
  const [entered, setEntered] = useState(false);

  const lookRef = useRef({ yaw: 0, pitch: 0.04, fov: 60 });
  const dragRef = useRef<{ active: boolean; x: number; y: number }>({
    active: false,
    x: 0,
    y: 0,
  });
  const pinchDistRef = useRef<number | null>(null);
  const soundscapeRef = useRef<AmbientSoundscape | null>(null);

  // Smooth zoom-in transition when entering 3D world
  useEffect(() => {
    const raf = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  // Clean up ambient soundscape on exit or theme change
  useEffect(() => {
    const engine = new AmbientSoundscape();
    soundscapeRef.current = engine;
    return () => {
      engine.stop();
    };
  }, [artwork.worldTheme]);

  const toggleAudio = () => {
    if (!soundscapeRef.current) return;
    if (isAudioOn) {
      soundscapeRef.current.stop();
      setIsAudioOn(false);
    } else {
      soundscapeRef.current.start(artwork.worldTheme);
      setIsAudioOn(true);
    }
  };

  const resetView = () => {
    lookRef.current = { yaw: 0, pitch: 0.04, fov: 60 };
    setZoomPercent(100);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = { active: true, x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    dragRef.current.x = e.clientX;
    dragRef.current.y = e.clientY;

    lookRef.current.yaw += dx * 0.0045;
    lookRef.current.pitch = Math.max(
      -Math.PI / 3,
      Math.min(Math.PI / 3, lookRef.current.pitch + dy * 0.0038),
    );
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const nextFov = Math.max(
      36,
      Math.min(78, lookRef.current.fov + e.deltaY * 0.03),
    );
    lookRef.current.fov = nextFov;
    setZoomPercent(Math.round((60 / nextFov) * 100));
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      if (pinchDistRef.current !== null) {
        const delta = pinchDistRef.current - dist;
        const nextFov = Math.max(
          36,
          Math.min(78, lookRef.current.fov + delta * 0.08),
        );
        lookRef.current.fov = nextFov;
        setZoomPercent(Math.round((60 / nextFov) * 100));
      }
      pinchDistRef.current = dist;
    }
  };

  const handleTouchEnd = () => {
    pinchDistRef.current = null;
  };

  const activeCopy =
    sidebarTab === 'story'
      ? artwork.story
      : sidebarTab === 'inspiration'
        ? artwork.inspiration
        : artwork.process;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Interactive 360 degree world for ${artwork.title}`}
      className={`fixed inset-0 z-50 overflow-hidden bg-[#0e0c0b] text-gallery-wall transition-all duration-500 ${
        entered ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
      }`}
    >
      {/* Interactive 360° Viewport Surface */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="h-full w-full cursor-grab active:cursor-grabbing"
      >
        {webglReady ? (
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0, 0.01], fov: 60, near: 0.1, far: 100 }}
            gl={{ antialias: true, powerPreference: 'high-performance' }}
          >
            <World3DScene
              artwork={artwork}
              lookRef={lookRef}
              isMotionPaused={isMotionPaused}
            />
          </Canvas>
        ) : (
          /* Graceful Non-WebGL Panoramic Fallback */
          <div
            className="flex h-full w-full items-center justify-center"
            style={{
              background: `radial-gradient(circle at 50% 42%, ${artwork.palette[1]}88, ${artwork.palette[0]} 65%, #0c0b0a 100%)`,
            }}
          >
            <img
              src={artwork.imageSrc}
              alt={artwork.title}
              className="max-h-[70vh] max-w-[85vw] rounded-2xl border border-white/15 shadow-2xl"
            />
          </div>
        )}
      </div>

      {/* Top-Left HUD: Back + Artwork Title */}
      <div className="pointer-events-none fixed left-4 right-4 top-4 z-10 flex flex-wrap items-start justify-between gap-3 sm:left-6 sm:right-6 sm:top-6">
        <div className="pointer-events-auto flex items-center gap-3">
          <button
            type="button"
            onClick={exitWorld3D}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/45 px-4 py-2 text-xs font-medium text-gallery-wall backdrop-blur-xl transition hover:bg-black/65"
          >
            <ArrowLeft className="h-4 w-4 text-gallery-gold" aria-hidden="true" />
            <span>Return to {room.name}</span>
          </button>

          <div className="hidden rounded-full border border-white/15 bg-black/35 px-4 py-2 backdrop-blur-xl sm:block">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gallery-gold">
              360° World · {artwork.worldLabel}
            </span>
            <span className="mx-2 text-white/25">|</span>
            <span className="font-serif text-sm font-semibold text-gallery-wall">
              {artwork.title}
            </span>
          </div>
        </div>

        {/* Top-Right HUD Controls */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowStoryCard((v) => !v)}
            aria-pressed={showStoryCard}
            aria-label="Toggle story overlay"
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium backdrop-blur-xl transition ${
              showStoryCard
                ? 'border-gallery-gold/60 bg-gallery-gold/25 text-white'
                : 'border-white/20 bg-black/45 text-white/85 hover:bg-black/65'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Story</span>
          </button>

          <button
            type="button"
            onClick={() => setIsMotionPaused((v) => !v)}
            aria-pressed={isMotionPaused}
            aria-label={isMotionPaused ? 'Resume ambient motion' : 'Pause ambient motion'}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-3.5 py-2 text-xs font-medium text-white/90 backdrop-blur-xl transition hover:bg-black/65"
          >
            {isMotionPaused ? (
              <Play className="h-3.5 w-3.5 text-gallery-gold" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5 text-gallery-gold" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {isMotionPaused ? 'Resume' : 'Motion'}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleAudio}
            aria-pressed={isAudioOn}
            aria-label={isAudioOn ? 'Mute ambient soundscape' : 'Enable ambient soundscape'}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium backdrop-blur-xl transition ${
              isAudioOn
                ? 'border-gallery-gold/60 bg-gallery-gold/25 text-white'
                : 'border-white/20 bg-black/45 text-white/85 hover:bg-black/65'
            }`}
          >
            {isAudioOn ? (
              <Volume2 className="h-3.5 w-3.5 text-gallery-gold" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {isAudioOn ? 'Sound On' : 'Ambient Audio'}
            </span>
          </button>

          <button
            type="button"
            onClick={resetView}
            aria-label="Reset 360 camera orientation"
            title="Reset View"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white/85 backdrop-blur-xl transition hover:bg-black/65"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Collapsible Floating Narrative Overlay */}
      {showStoryCard && (
        <aside className="animate-fade-in fixed bottom-16 left-4 right-4 z-10 max-w-md rounded-3xl border border-white/15 bg-black/50 p-5 backdrop-blur-2xl sm:bottom-6 sm:left-6 sm:right-auto">
          <div className="flex items-center gap-3">
            <img
              src={artwork.imageSrc}
              alt={artwork.title}
              className="h-12 w-16 shrink-0 rounded-xl border border-white/20 object-cover"
            />
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gallery-gold">
                {artwork.worldLabel} · {artwork.year}
              </p>
              <h2 className="truncate font-serif text-xl font-semibold text-white">
                {artwork.title}
              </h2>
            </div>
          </div>

          <div className="mt-3.5 grid grid-cols-3 gap-1 rounded-xl bg-white/10 p-1">
            {STORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSidebarTab(tab.id)}
                className={`rounded-lg py-1.5 text-[11px] font-medium transition ${
                  sidebarTab === tab.id
                    ? 'bg-white text-gallery-ink'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p className="mt-3 text-xs leading-relaxed text-white/85 sm:text-sm">
            {activeCopy}
          </p>
        </aside>
      )}

      {/* Bottom-Center Interaction Hint */}
      <div className="pointer-events-none fixed bottom-4 left-1/2 z-10 -translate-x-1/2 sm:bottom-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-4 py-1.5 text-[11px] text-white/80 backdrop-blur-xl">
          <Move className="h-3.5 w-3.5 text-gallery-gold" aria-hidden="true" />
          <span>Drag to look 360° · Scroll to zoom ({zoomPercent}%) · Esc to exit</span>
        </div>
      </div>
    </div>
  );
}
