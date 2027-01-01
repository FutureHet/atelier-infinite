import { useMemo, useState } from 'react';
import { X, Ruler, Sun, Frame, Sparkles } from 'lucide-react';
import { getArtworkById } from '../../data/galleryData';
import { useGalleryStore } from '../../store/useGalleryStore';

type InteriorPresetId = 'penthouse' | 'oak-study' | 'concrete-loft' | 'evening-salon';
type FrameStyleId = 'charcoal' | 'brass' | 'walnut' | 'frameless';

const INTERIORS: {
  id: InteriorPresetId;
  label: string;
  wallBg: string;
  floorBg: string;
  sofaColor: string;
  textDark: boolean;
}[] = [
  {
    id: 'penthouse',
    label: 'Penthouse Limestone',
    wallBg: 'linear-gradient(180deg, #f6f1e9 0%, #ebe3d6 100%)',
    floorBg: 'linear-gradient(180deg, #d7bfa2 0%, #bfa17e 100%)',
    sofaColor: '#e9e2d7',
    textDark: true,
  },
  {
    id: 'oak-study',
    label: 'Warm Oak Study',
    wallBg: 'linear-gradient(180deg, #e5dacb 0%, #d3c1aa 100%)',
    floorBg: 'linear-gradient(180deg, #9d7d59 0%, #7d5f3f 100%)',
    sofaColor: '#4c3e35',
    textDark: true,
  },
  {
    id: 'concrete-loft',
    label: 'Concrete Loft',
    wallBg: 'linear-gradient(180deg, #dcdad6 0%, #c8c6c2 100%)',
    floorBg: 'linear-gradient(180deg, #a6a39e 0%, #8c8984 100%)',
    sofaColor: '#353535',
    textDark: true,
  },
  {
    id: 'evening-salon',
    label: 'Evening Salon',
    wallBg: 'linear-gradient(180deg, #252220 0%, #191716 100%)',
    floorBg: 'linear-gradient(180deg, #4b3a2b 0%, #34271c 100%)',
    sofaColor: '#6b5e53',
    textDark: false,
  },
];

const FRAMES: {
  id: FrameStyleId;
  label: string;
  borderClass: string;
  matClass: string;
}[] = [
  {
    id: 'charcoal',
    label: 'Gallery Charcoal',
    borderClass: 'border-[10px] border-[#26221f]',
    matClass: 'p-2.5 bg-[#faf8f4]',
  },
  {
    id: 'brass',
    label: 'Brushed Brass',
    borderClass: 'border-[8px] border-[#b79056]',
    matClass: 'p-2.5 bg-[#fcfaf5]',
  },
  {
    id: 'walnut',
    label: 'Museum Walnut',
    borderClass: 'border-[11px] border-[#5d4029]',
    matClass: 'p-2 bg-[#f8f5ef]',
  },
  {
    id: 'frameless',
    label: 'Frameless Linen',
    borderClass: 'border border-black/15',
    matClass: 'p-0 bg-transparent',
  },
];

function parseInches(dimensions: string): { heightIn: number; widthIn: number } {
  const match = dimensions.match(/(\d+(?:\.\d+)?)\s*[×x]\s*(\d+(?:\.\d+)?)\s*in/i);
  if (!match) return { heightIn: 32, widthIn: 42 };
  const a = Number(match[1]);
  const b = Number(match[2]);
  return { heightIn: a, widthIn: b };
}

export function ViewInRoomModal() {
  const isOpen = useGalleryStore((s) => s.isViewInRoomOpen);
  const closeViewInRoom = useGalleryStore((s) => s.closeViewInRoom);
  const selectedArtworkId = useGalleryStore((s) => s.selectedArtworkId);
  const openInquiry = useGalleryStore((s) => s.openInquiry);

  const artwork = getArtworkById(selectedArtworkId);

  const [interiorId, setInteriorId] = useState<InteriorPresetId>('penthouse');
  const [frameId, setFrameId] = useState<FrameStyleId>('charcoal');
  const [showDimensions, setShowDimensions] = useState(true);
  const [lightingLevel, setLightingLevel] = useState(88);

  const { widthPx, heightPx, widthIn, heightIn } = useMemo(() => {
    const parsed = parseInches(artwork.dimensions);
    // Scale relative to an 84-inch designer sofa rendered at 420px wide (5px per inch)
    const pxPerInch = 4.8;
    const isLandscape = artwork.aspectRatio === 'landscape';
    const isPortrait = artwork.aspectRatio === 'portrait';
    const wIn = isLandscape
      ? Math.max(parsed.widthIn, parsed.heightIn)
      : isPortrait
        ? Math.min(parsed.widthIn, parsed.heightIn)
        : parsed.widthIn;
    const hIn = isLandscape
      ? Math.min(parsed.widthIn, parsed.heightIn)
      : isPortrait
        ? Math.max(parsed.widthIn, parsed.heightIn)
        : parsed.heightIn;

    return {
      widthIn: wIn,
      heightIn: hIn,
      widthPx: Math.round(wIn * pxPerInch),
      heightPx: Math.round(hIn * pxPerInch),
    };
  }, [artwork.dimensions, artwork.aspectRatio]);

  if (!isOpen) return null;

  const interior = INTERIORS.find((i) => i.id === interiorId) ?? INTERIORS[0];
  const frame = FRAMES.find((f) => f.id === frameId) ?? FRAMES[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="view-in-room-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-gallery-ink/55 p-3 backdrop-blur-md sm:p-6"
      onClick={closeViewInRoom}
    >
      <div
        className="glass-modal animate-fade-in flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-gallery-ink/10 px-6 py-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gallery-gold">
              True-Scale Architectural Preview · 1:1 Reference (84&quot; Sofa)
            </p>
            <h2
              id="view-in-room-title"
              className="font-serif text-2xl font-semibold text-gallery-ink"
            >
              View “{artwork.title}” in a Private Residence
            </h2>
          </div>

          <button
            type="button"
            onClick={closeViewInRoom}
            aria-label="Close View in Room visualizer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gallery-ink/12 bg-white/80 text-gallery-muted transition hover:bg-white hover:text-gallery-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Architectural Room Stage */}
        <div
          className="relative flex min-h-[380px] flex-1 flex-col items-center justify-end overflow-hidden px-6 pt-10"
          style={{ background: interior.wallBg }}
        >
          {/* Dimmer / Overhead Museum Spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              background: `radial-gradient(ellipse 46% 58% at 50% 34%, rgba(255,248,232,${
                lightingLevel / 240
              }) 0%, rgba(16,14,12,${(100 - lightingLevel) / 145}) 100%)`,
            }}
          />

          {/* Framed Painting Hung to True Scale */}
          <div className="relative z-10 mb-10 flex flex-col items-center">
            {showDimensions && (
              <div
                className={`mb-2 flex items-center gap-2 text-[11px] font-medium ${
                  interior.textDark ? 'text-gallery-ink/75' : 'text-white/80'
                }`}
              >
                <span className="h-px w-8 bg-current opacity-40" />
                <span>{widthIn}&quot; wide</span>
                <span className="h-px w-8 bg-current opacity-40" />
              </div>
            )}

            <div className="relative flex items-center">
              <div
                className={`rounded-sm shadow-2xl transition-all duration-300 ${frame.borderClass} ${frame.matClass}`}
                style={{
                  width: `min(${widthPx}px, 68vw)`,
                  height: `min(${heightPx}px, 34vh)`,
                }}
              >
                <img
                  src={artwork.imageSrc}
                  alt={artwork.title}
                  className="h-full w-full object-cover"
                />
              </div>

              {showDimensions && (
                <div
                  className={`ml-3 hidden flex-col items-center gap-1.5 text-[11px] font-medium sm:flex ${
                    interior.textDark ? 'text-gallery-ink/75' : 'text-white/80'
                  }`}
                >
                  <span className="h-8 w-px bg-current opacity-40" />
                  <span>{heightIn}&quot;</span>
                  <span className="h-8 w-px bg-current opacity-40" />
                </div>
              )}
            </div>
          </div>

          {/* Minimalist Architectural Designer Sofa (84" Reference Scale) */}
          <div className="relative z-10 flex flex-col items-center">
            <div
              className="h-16 w-[300px] rounded-t-2xl border border-black/10 shadow-xl sm:w-[420px]"
              style={{ backgroundColor: interior.sofaColor }}
            >
              <div className="grid h-full grid-cols-3 gap-1 p-2">
                <div className="rounded-xl bg-black/[0.04]" />
                <div className="rounded-xl bg-black/[0.04]" />
                <div className="rounded-xl bg-black/[0.04]" />
              </div>
            </div>
            <div className="flex w-[270px] justify-between sm:w-[380px]">
              <div className="h-3 w-2 bg-[#231f1d]" />
              <div className="h-3 w-2 bg-[#231f1d]" />
            </div>
          </div>

          {/* Hardwood / Stone Floor */}
          <div
            className="h-12 w-full border-t border-black/10"
            style={{ background: interior.floorBg }}
          />
        </div>

        {/* Customization Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gallery-ink/10 bg-gallery-wall/95 px-6 py-4">
          {/* Interior Setting */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gallery-muted">
              Interior:
            </span>
            {INTERIORS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => setInteriorId(preset.id)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  interiorId === preset.id
                    ? 'bg-gallery-ink text-gallery-wall'
                    : 'border border-gallery-ink/12 bg-white text-gallery-muted hover:text-gallery-ink'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Bespoke Framing */}
          <div className="flex flex-wrap items-center gap-2">
            <Frame className="h-3.5 w-3.5 text-gallery-gold" aria-hidden="true" />
            {FRAMES.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFrameId(f.id)}
                className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
                  frameId === f.id
                    ? 'bg-gallery-gold text-white'
                    : 'border border-gallery-ink/12 bg-white text-gallery-muted hover:text-gallery-ink'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Lighting Dimmer, Scale Ruler & Acquire CTA */}
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 text-xs text-gallery-muted">
              <Sun className="h-3.5 w-3.5 text-gallery-gold" aria-hidden="true" />
              <input
                type="range"
                min={35}
                max={100}
                value={lightingLevel}
                onChange={(e) => setLightingLevel(Number(e.target.value))}
                aria-label="Room lighting level"
                className="w-20 accent-[#b08852]"
              />
            </label>

            <button
              type="button"
              onClick={() => setShowDimensions((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium transition ${
                showDimensions
                  ? 'border-gallery-gold bg-gallery-gold/15 text-gallery-ink'
                  : 'border-gallery-ink/12 bg-white text-gallery-muted'
              }`}
            >
              <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Scale</span>
            </button>

            <button
              type="button"
              onClick={() => {
                closeViewInRoom();
                openInquiry();
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-gallery-ink px-4 py-1.5 text-xs font-medium text-gallery-wall transition hover:bg-gallery-accent"
            >
              <Sparkles className="h-3.5 w-3.5 text-gallery-gold" aria-hidden="true" />
              <span>Acquire with This Frame</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
