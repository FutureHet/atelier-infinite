import { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import type { Artwork, Room } from '../../data/galleryData';
import type { CameraMode } from '../../store/useGalleryStore';

interface RoomTourFallbackProps {
  room: Room;
  artworks: Artwork[];
  selectedArtworkId: string;
  cameraMode: CameraMode;
  onSelectArtwork: (artworkId: string) => void;
}

/**
 * Graceful CSS 3D architectural room fallback for low-power or non-WebGL devices.
 */
export function RoomTourFallback({
  room,
  artworks,
  selectedArtworkId,
  cameraMode,
  onSelectArtwork,
}: RoomTourFallbackProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (cameraMode !== 'orbit') return;
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - start) / 1000;
      setTilt({
        x: Math.sin(elapsed * 0.45) * 6.5,
        y: Math.cos(elapsed * 0.3) * 1.8,
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [cameraMode]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (cameraMode !== 'walk' || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: nx * 7, y: -ny * 3.5 });
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        if (cameraMode === 'walk') setTilt({ x: 0, y: 0 });
      }}
      className="relative flex h-full min-h-[540px] w-full flex-col justify-between overflow-hidden rounded-3xl"
      style={{
        perspective: '1200px',
        background: `linear-gradient(180deg, ${room.wallColor} 0%, #efe9df 72%, ${room.floorTone} 100%)`,
      }}
    >
      {/* Skylight radial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-52"
        style={{
          background: `radial-gradient(ellipse 75% 85% at 50% 0%, rgba(255,253,246,0.95), ${room.ambientTint} 45%, transparent 78%)`,
        }}
      />

      {/* 3D-transformed gallery wall */}
      <div
        className="relative z-10 flex flex-1 items-center justify-center px-6 py-12 transition-transform duration-300 ease-out"
        style={{
          transform: `rotateY(${-tilt.x}deg) rotateX(${tilt.y}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="grid w-full max-w-4xl gap-8 sm:grid-cols-2">
          {artworks.map((artwork) => {
            const isSelected = artwork.id === selectedArtworkId;
            return (
              <button
                key={artwork.id}
                type="button"
                onClick={() => onSelectArtwork(artwork.id)}
                aria-pressed={isSelected}
                className="group relative flex flex-col items-center text-center focus:outline-none"
              >
                {/* Overhead spotlight cone */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-10 h-28 w-44 rounded-full blur-2xl transition-opacity duration-500 ${
                    isSelected ? 'opacity-80' : 'opacity-25 group-hover:opacity-55'
                  }`}
                  style={{
                    background:
                      'radial-gradient(circle, rgba(255,244,214,0.95) 0%, transparent 70%)',
                  }}
                />

                {/* Museum Frame */}
                <div
                  className={`relative w-full max-w-[340px] rounded-sm border-[8px] border-[#292420] bg-[#fcfbf8] p-3 transition duration-500 ${
                    isSelected
                      ? 'scale-[1.03] shadow-2xl ring-2 ring-gallery-gold/60'
                      : 'shadow-frame group-hover:scale-[1.015]'
                  }`}
                >
                  <div className="aspect-[4/3] overflow-hidden bg-gallery-plaster">
                    <img
                      src={artwork.imageSrc}
                      alt={artwork.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                {/* Wall Plaque */}
                <div className="mt-4 rounded-xl bg-white/75 px-3.5 py-2 backdrop-blur-sm">
                  <div className="flex items-center justify-center gap-1.5">
                    <p className="font-serif text-lg font-semibold text-gallery-ink">
                      {artwork.title}
                    </p>
                    {artwork.featured && (
                      <Sparkles className="h-3.5 w-3.5 text-gallery-gold" aria-hidden="true" />
                    )}
                  </div>
                  <p className="text-[11px] text-gallery-muted">
                    {artwork.year} · {artwork.medium}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Perspective Oak Floor Band */}
      <div
        aria-hidden="true"
        className="h-16 w-full border-t border-gallery-oak-dark/30"
        style={{
          background: `linear-gradient(180deg, ${room.floorTone}bb 0%, ${room.floorTone} 100%)`,
        }}
      />
    </div>
  );
}
