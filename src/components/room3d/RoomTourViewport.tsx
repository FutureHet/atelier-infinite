import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { Move, Sparkles } from 'lucide-react';
import { getArtworksByRoom, getRoomById } from '../../data/galleryData';
import { useGalleryStore } from '../../store/useGalleryStore';
import { detectWebGLSupport, prefersReducedMotion } from '../../utils/webgl';
import { GalleryRoomScene } from './GalleryRoomScene';
import { RoomTourFallback } from './RoomTourFallback';

interface WebGLErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface WebGLErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  WebGLErrorBoundaryProps,
  WebGLErrorBoundaryState
> {
  state: WebGLErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): WebGLErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function RoomTourViewport() {
  const activeRoomId = useGalleryStore((s) => s.activeRoomId);
  const selectedArtworkId = useGalleryStore((s) => s.selectedArtworkId);
  const cameraMode = useGalleryStore((s) => s.cameraMode);
  const selectArtwork = useGalleryStore((s) => s.selectArtwork);

  const room = getRoomById(activeRoomId);
  const artworks = useMemo(() => getArtworksByRoom(activeRoomId), [activeRoomId]);

  const [webglReady] = useState<boolean>(() => detectWebGLSupport());
  const [reducedMotion] = useState<boolean>(() => prefersReducedMotion());
  const [isTransitioning, setIsTransitioning] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const touchAnchorRef = useRef<{ x: number; y: number } | null>(null);

  // Brief architectural crossfade veil on room-to-room transition
  useEffect(() => {
    setIsTransitioning(true);
    const timer = window.setTimeout(() => setIsTransitioning(false), 260);
    return () => window.clearTimeout(timer);
  }, [activeRoomId]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (cameraMode !== 'walk' || !containerRef.current) return;
    if (e.pointerType === 'touch') {
      if (!touchAnchorRef.current) return;
      const dx = (e.clientX - touchAnchorRef.current.x) / 180;
      const dy = (e.clientY - touchAnchorRef.current.y) / 180;
      pointerRef.current.x = Math.max(-1, Math.min(1, dx));
      pointerRef.current.y = Math.max(-1, Math.min(1, dy));
      return;
    }
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerRef.current.x = Math.max(-1, Math.min(1, nx));
    pointerRef.current.y = Math.max(-1, Math.min(1, ny));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') {
      touchAnchorRef.current = { x: e.clientX, y: e.clientY };
    }
  };

  const handlePointerUpOrLeave = () => {
    touchAnchorRef.current = null;
    if (cameraMode === 'walk') {
      pointerRef.current = { x: 0, y: 0 };
    }
  };

  const fallbackView = (
    <RoomTourFallback
      room={room}
      artworks={artworks}
      selectedArtworkId={selectedArtworkId}
      cameraMode={cameraMode}
      onSelectArtwork={(id) => selectArtwork(id, true)}
    />
  );

  return (
    <section
      ref={containerRef}
      aria-label={`${room.name} 3D Room Tour`}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUpOrLeave}
      onPointerLeave={handlePointerUpOrLeave}
      className="relative h-[62vh] min-h-[520px] w-full flex-1 overflow-hidden rounded-3xl border border-gallery-ink/10 bg-gallery-wall shadow-glass lg:h-[calc(100vh-116px)]"
    >
      {/* Floating Translucent Wing Header */}
      <div className="pointer-events-none absolute left-4 right-4 top-4 z-10 flex flex-wrap items-start justify-between gap-3 sm:left-5 sm:right-5 sm:top-5">
        <div className="glass-pill pointer-events-auto rounded-2xl px-4 py-2.5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gallery-gold">
            {room.wingCode} · {cameraMode === 'walk' ? 'Walk Parallax' : 'Auto Orbit'}
          </p>
          <h1 className="font-serif text-2xl font-semibold leading-tight text-gallery-ink">
            {room.name}
          </h1>
          <p className="mt-0.5 hidden max-w-sm text-xs text-gallery-muted sm:block">
            {room.subtitle}
          </p>
        </div>

        {/* Quick Accessible Artwork Focus Pills */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5">
          {artworks.map((art) => {
            const active = art.id === selectedArtworkId;
            return (
              <button
                key={art.id}
                type="button"
                onClick={() => selectArtwork(art.id, true)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium backdrop-blur-md transition ${
                  active
                    ? 'bg-gallery-ink text-gallery-wall shadow-sm'
                    : 'border border-gallery-ink/12 bg-white/78 text-gallery-ink hover:bg-white'
                }`}
              >
                {art.featured && (
                  <Sparkles className="h-3 w-3 text-gallery-gold" aria-hidden="true" />
                )}
                <span>{art.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Subtle Walk Hint Pill */}
      <div className="pointer-events-none absolute bottom-4 right-4 z-10 hidden sm:block">
        <div className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] text-gallery-muted">
          <Move className="h-3 w-3 text-gallery-gold" aria-hidden="true" />
          <span>
            {cameraMode === 'walk'
              ? 'Move cursor to look around · Click any painting to focus'
              : 'Orbiting wing · Click any painting to focus'}
          </span>
        </div>
      </div>

      {/* WebGL 3D Room Canvas with Graceful Fallback */}
      {webglReady ? (
        <WebGLErrorBoundary fallback={fallbackView}>
          <Canvas
            shadows
            dpr={[1, 2]}
            camera={{ position: [0, 1.88, 5.35], fov: 44, near: 0.1, far: 45 }}
            gl={{ antialias: true, powerPreference: 'high-performance' }}
          >
            <GalleryRoomScene
              room={room}
              artworks={artworks}
              selectedArtworkId={selectedArtworkId}
              cameraMode={cameraMode}
              pointerRef={pointerRef}
              reducedMotion={reducedMotion}
              onSelectArtwork={(id) => selectArtwork(id, true)}
            />
          </Canvas>
        </WebGLErrorBoundary>
      ) : (
        fallbackView
      )}

      {/* Smooth Room-to-Room Transition Crossfade Veil */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-20 bg-gallery-wall transition-opacity duration-300 ${
          isTransitioning ? 'opacity-55' : 'opacity-0'
        }`}
      />
    </section>
  );
}
