import { useRef, useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { getArtworkById } from '../../data/galleryData';
import { useGalleryStore } from '../../store/useGalleryStore';

export function LoupeModal() {
  const isOpen = useGalleryStore((s) => s.isLoupeOpen);
  const closeLoupe = useGalleryStore((s) => s.closeLoupe);
  const selectedArtworkId = useGalleryStore((s) => s.selectedArtworkId);

  const artwork = getArtworkById(selectedArtworkId);
  const frameRef = useRef<HTMLDivElement>(null);

  const [loupe, setLoupe] = useState<{
    active: boolean;
    x: number;
    y: number;
    bgX: number;
    bgY: number;
  }>({ active: false, x: 0, y: 0, bgX: 50, bgY: 50 });

  if (!isOpen) return null;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const bgX = Math.max(0, Math.min(100, (x / rect.width) * 100));
    const bgY = Math.max(0, Math.min(100, (y / rect.height) * 100));
    setLoupe({ active: true, x, y, bgX, bgY });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`High-resolution detail study for ${artwork.title}`}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#12100f]/92 p-4 text-gallery-wall backdrop-blur-xl sm:p-8"
      onClick={closeLoupe}
    >
      {/* Top Bar */}
      <div
        className="mb-4 flex w-full max-w-5xl items-center justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gallery-gold">
            Optical Brushwork Study · 2.6× Magnifier Loupe
          </p>
          <h2 className="font-serif text-2xl font-semibold text-white">
            {artwork.title}{' '}
            <span className="font-sans text-xs font-normal text-white/60">
              ({artwork.medium} · {artwork.dimensions})
            </span>
          </h2>
        </div>

        <button
          type="button"
          onClick={closeLoupe}
          aria-label="Close high-resolution study"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Painting Study Canvas with Optical Magnifier */}
      <div
        ref={frameRef}
        onClick={(e) => e.stopPropagation()}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setLoupe((l) => ({ ...l, active: false }))}
        className="relative max-h-[76vh] max-w-4xl cursor-crosshair overflow-hidden rounded-xl border border-white/15 bg-black shadow-2xl"
      >
        <img
          src={artwork.imageSrc}
          alt={artwork.title}
          className="block max-h-[76vh] w-auto object-contain select-none"
          draggable={false}
        />

        {loupe.active && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gallery-gold/90 shadow-2xl ring-4 ring-black/40"
            style={{
              left: `${loupe.x}px`,
              top: `${loupe.y}px`,
              backgroundImage: `url("${artwork.imageSrc}")`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: '260%',
              backgroundPosition: `${loupe.bgX}% ${loupe.bgY}%`,
            }}
          />
        )}
      </div>

      <p className="mt-4 inline-flex items-center gap-2 text-xs text-white/65">
        <ZoomIn className="h-3.5 w-3.5 text-gallery-gold" aria-hidden="true" />
        <span>Move cursor across the canvas to inspect brushwork &amp; surface detail · Esc to exit</span>
      </p>
    </div>
  );
}
