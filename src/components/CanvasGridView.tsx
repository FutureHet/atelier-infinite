import { useMemo } from 'react';
import { Sparkles, CheckCircle2, Clock, Lock, Globe2, ArrowUpRight } from 'lucide-react';
import {
  ROOMS,
  filterArtworks,
  type Artwork,
  type AvailabilityStatus,
} from '../data/galleryData';
import { useGalleryStore } from '../store/useGalleryStore';

const AVAILABILITY_META: Record<
  AvailabilityStatus,
  { label: string; className: string; icon: typeof CheckCircle2 }
> = {
  available: {
    label: 'Available',
    className: 'bg-emerald-900/10 text-emerald-900 border-emerald-900/15',
    icon: CheckCircle2,
  },
  reserved: {
    label: 'Reserved',
    className: 'bg-amber-900/10 text-amber-900 border-amber-900/15',
    icon: Clock,
  },
  'private-collection': {
    label: 'Private Collection',
    className: 'bg-gallery-ink/8 text-gallery-muted border-gallery-ink/12',
    icon: Lock,
  },
};

export function CanvasGridView() {
  const activeRoomId = useGalleryStore((s) => s.activeRoomId);
  const selectedArtworkId = useGalleryStore((s) => s.selectedArtworkId);
  const searchQuery = useGalleryStore((s) => s.searchQuery);
  const setSearchQuery = useGalleryStore((s) => s.setSearchQuery);
  const selectArtwork = useGalleryStore((s) => s.selectArtwork);
  const setActiveRoom = useGalleryStore((s) => s.setActiveRoom);
  const enterWorld3D = useGalleryStore((s) => s.enterWorld3D);

  const filteredArtworks = useMemo(() => filterArtworks(searchQuery), [searchQuery]);

  const groupedRooms = useMemo(() => {
    return ROOMS.map((room) => ({
      room,
      artworks: filteredArtworks.filter((art) => art.roomId === room.id),
    })).filter((group) => group.artworks.length > 0);
  }, [filteredArtworks]);

  if (groupedRooms.length === 0) {
    return (
      <div className="glass-panel flex min-h-[420px] flex-1 flex-col items-center justify-center rounded-3xl p-10 text-center">
        <p className="font-serif text-2xl font-semibold text-gallery-ink">
          No artworks match “{searchQuery}”
        </p>
        <p className="mt-2 max-w-md text-sm text-gallery-muted">
          Try searching by wing name (Atrium, Coastal, Nocturne, Modernism), theme (autumn, beach, monsoon), or mood.
        </p>
        <button
          type="button"
          onClick={() => setSearchQuery('')}
          className="mt-5 rounded-full bg-gallery-ink px-5 py-2 text-xs font-medium text-gallery-wall transition hover:bg-gallery-accent"
        >
          Clear search filter
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-8 pb-6">
      {/* Header banner */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-gallery-ink/10 pb-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gallery-gold">
            Complete Archive · Flat Canvas View
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-gallery-ink sm:text-4xl">
            Curated Collection by Wing
          </h1>
        </div>
        <p className="text-xs text-gallery-muted">
          Showing {filteredArtworks.length} {filteredArtworks.length === 1 ? 'work' : 'works'} across{' '}
          {groupedRooms.length} {groupedRooms.length === 1 ? 'wing' : 'wings'}
        </p>
      </div>

      {/* Grouped room sections */}
      {groupedRooms.map(({ room, artworks }) => {
        const isCurrentWing = room.id === activeRoomId;
        return (
          <section
            key={room.id}
            aria-labelledby={`wing-heading-${room.id}`}
            className={`rounded-3xl border p-5 transition sm:p-6 ${
              isCurrentWing
                ? 'border-gallery-gold/40 bg-white/65 shadow-glass'
                : 'border-gallery-ink/8 bg-white/40 hover:bg-white/55'
            }`}
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gallery-gold">
                    {room.wingCode}
                  </span>
                  {isCurrentWing && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-gallery-gold/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gallery-gold">
                      Active Wing
                    </span>
                  )}
                </div>
                <h2
                  id={`wing-heading-${room.id}`}
                  className="mt-0.5 font-serif text-2xl font-semibold text-gallery-ink"
                >
                  {room.name}
                </h2>
                <p className="text-xs text-gallery-muted">{room.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={() => setActiveRoom(room.id, true)}
                className="inline-flex items-center gap-1 rounded-full border border-gallery-ink/12 bg-white/75 px-3 py-1.5 text-xs font-medium text-gallery-ink transition hover:border-gallery-gold/50 hover:bg-white"
              >
                <span>Focus Wing</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-gallery-gold" aria-hidden="true" />
              </button>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {artworks.map((artwork) => (
                <ArtworkCanvasCard
                  key={artwork.id}
                  artwork={artwork}
                  isSelected={artwork.id === selectedArtworkId}
                  onSelect={() => selectArtwork(artwork.id, true)}
                  onEnterWorld={() => enterWorld3D(artwork.id)}
                />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

interface ArtworkCanvasCardProps {
  artwork: Artwork;
  isSelected: boolean;
  onSelect: () => void;
  onEnterWorld: () => void;
}

function ArtworkCanvasCard({
  artwork,
  isSelected,
  onSelect,
  onEnterWorld,
}: ArtworkCanvasCardProps) {
  const availability = AVAILABILITY_META[artwork.availability];
  const AvailabilityIcon = availability.icon;

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-gallery-wall/95 transition duration-300 ${
        isSelected
          ? 'border-gallery-gold shadow-frame ring-2 ring-gallery-gold/25'
          : 'border-gallery-ink/10 hover:-translate-y-0.5 hover:border-gallery-ink/25 hover:shadow-glass'
      }`}
    >
      {/* Clickable artwork body */}
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={isSelected}
        className="flex flex-1 flex-col p-3.5 text-left focus:outline-none"
      >
        {/* Framed image preview */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-gallery-ink/10 bg-gallery-plaster">
          <img
            src={artwork.imageSrc}
            alt={artwork.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
          />

          {/* Top overlay badges */}
          <div className="pointer-events-none absolute left-2.5 right-2.5 top-2.5 flex items-center justify-between gap-2">
            {artwork.featured ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-gallery-ink/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gallery-wall backdrop-blur-md">
                <Sparkles className="h-2.5 w-2.5 text-gallery-gold" aria-hidden="true" />
                Featured
              </span>
            ) : (
              <span />
            )}

            <span className="rounded-full bg-white/85 px-2.5 py-0.5 text-[10px] font-medium text-gallery-ink backdrop-blur-md">
              {artwork.year}
            </span>
          </div>
        </div>

        {/* Metadata */}
        <div className="mt-3.5 flex flex-1 flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-serif text-xl font-semibold leading-snug text-gallery-ink">
                {artwork.title}
              </h3>
              <div className="mt-1 flex shrink-0 items-center gap-1" aria-label="Color palette">
                {artwork.palette.map((hex) => (
                  <span
                    key={hex}
                    className="h-2.5 w-2.5 rounded-full border border-gallery-ink/15"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>
            <p className="mt-1 text-xs text-gallery-muted">{artwork.medium}</p>
            <p className="mt-0.5 text-[11px] text-gallery-muted/85">{artwork.dimensions}</p>
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-gallery-ink/8 pt-3">
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${availability.className}`}
            >
              <AvailabilityIcon className="h-3 w-3" aria-hidden="true" />
              {availability.label}
            </span>

            <span className="text-[11px] font-medium text-gallery-muted">
              {artwork.worldLabel}
            </span>
          </div>
        </div>
      </button>

      {/* Quick Enter 3D World hover button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onEnterWorld();
        }}
        title={`Enter 3D World: ${artwork.worldLabel}`}
        className="absolute right-6 top-6 inline-flex items-center gap-1.5 rounded-full bg-gallery-ink/85 px-3 py-1.5 text-[11px] font-medium text-gallery-wall opacity-0 shadow-md backdrop-blur-md transition duration-200 hover:bg-gallery-ink group-hover:opacity-100 focus:opacity-100"
      >
        <Globe2 className="h-3.5 w-3.5 text-gallery-gold" aria-hidden="true" />
        <span>3D World</span>
      </button>
    </article>
  );
}
