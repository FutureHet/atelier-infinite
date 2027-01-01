import {
  BookOpen,
  Lightbulb,
  Brush,
  Globe2,
  Mail,
  Sparkles,
  X,
  Home,
  ZoomIn,
  Bookmark,
} from 'lucide-react';
import { getArtworkById, getRoomById } from '../data/galleryData';
import { useGalleryStore, type SidebarTab } from '../store/useGalleryStore';

const TABS: { id: SidebarTab; label: string; icon: typeof BookOpen }[] = [
  { id: 'story', label: 'Story', icon: BookOpen },
  { id: 'inspiration', label: 'Inspiration', icon: Lightbulb },
  { id: 'process', label: 'Process', icon: Brush },
];

export function ArtworkSidebar({ onMobileClose }: { onMobileClose?: () => void }) {
  const selectedArtworkId = useGalleryStore((s) => s.selectedArtworkId);
  const sidebarTab = useGalleryStore((s) => s.sidebarTab);
  const setSidebarTab = useGalleryStore((s) => s.setSidebarTab);
  const enterWorld3D = useGalleryStore((s) => s.enterWorld3D);
  const openInquiry = useGalleryStore((s) => s.openInquiry);
  const openViewInRoom = useGalleryStore((s) => s.openViewInRoom);
  const openLoupe = useGalleryStore((s) => s.openLoupe);
  const shortlistIds = useGalleryStore((s) => s.shortlistIds);
  const toggleShortlist = useGalleryStore((s) => s.toggleShortlist);

  const artwork = getArtworkById(selectedArtworkId);
  const room = getRoomById(artwork.roomId);
  const isSaved = shortlistIds.includes(artwork.id);

  const activeCopy =
    sidebarTab === 'story'
      ? artwork.story
      : sidebarTab === 'inspiration'
        ? artwork.inspiration
        : artwork.process;

  return (
    <aside
      aria-label="Selected artwork details"
      className="glass-panel flex w-full flex-col rounded-3xl p-5 lg:sticky lg:top-[84px] lg:max-h-[calc(100vh-116px)] lg:w-[380px] lg:shrink-0 lg:overflow-y-auto"
    >
      {onMobileClose && (
        <div className="mb-3 flex items-center justify-between lg:hidden">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gallery-gold">
            Artwork Dossier
          </span>
          <button
            type="button"
            onClick={onMobileClose}
            aria-label="Close artwork details"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-gallery-ink/12 bg-white/80 text-gallery-muted"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
      {/* Preview Thumbnail */}
      <div className="group relative overflow-hidden rounded-2xl border border-gallery-ink/10 bg-gallery-plaster shadow-sm">
        <img
          src={artwork.imageSrc}
          alt={artwork.title}
          className="aspect-[4/3] w-full object-cover"
        />
        <button
          type="button"
          onClick={openLoupe}
          aria-label="Inspect brushwork with optical loupe"
          className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-md transition hover:bg-black/75"
        >
          <ZoomIn className="h-3 w-3 text-gallery-gold" aria-hidden="true" />
          <span>Loupe</span>
        </button>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-gallery-ink/60 via-gallery-ink/15 to-transparent p-3">
          <div className="flex items-center justify-between gap-2 text-[11px] text-gallery-wall">
            <span className="inline-flex items-center gap-1 font-medium">
              <Sparkles className="h-3 w-3 text-gallery-gold" aria-hidden="true" />
              {artwork.worldLabel}
            </span>
            <span className="rounded-full bg-white/20 px-2 py-0.5 backdrop-blur-sm">
              {artwork.year}
            </span>
          </div>
        </div>
      </div>

      {/* Private Collector Quick Tools */}
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={openViewInRoom}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gallery-ink/12 bg-white/75 px-3 py-2 text-[11px] font-medium text-gallery-ink transition hover:border-gallery-gold/50 hover:bg-white"
        >
          <Home className="h-3.5 w-3.5 text-gallery-gold" aria-hidden="true" />
          <span>View in Room</span>
        </button>
        <button
          type="button"
          onClick={() => toggleShortlist(artwork.id)}
          aria-pressed={isSaved}
          className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-[11px] font-medium transition ${
            isSaved
              ? 'border-gallery-gold bg-gallery-gold/15 text-gallery-ink'
              : 'border-gallery-ink/12 bg-white/75 text-gallery-ink hover:border-gallery-gold/50 hover:bg-white'
          }`}
        >
          <Bookmark
            className={`h-3.5 w-3.5 ${isSaved ? 'fill-gallery-gold text-gallery-gold' : 'text-gallery-gold'}`}
            aria-hidden="true"
          />
          <span>{isSaved ? 'In Viewing Room' : 'Save Piece'}</span>
        </button>
      </div>

      {/* Title & Metadata */}
      <div className="mt-4 border-b border-gallery-ink/10 pb-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gallery-gold">
            {room.wingCode} · {room.name}
          </p>
          <div className="flex items-center gap-1.5" aria-label="Painting palette">
            {artwork.palette.map((hex) => (
              <span
                key={hex}
                title={hex}
                className="h-3.5 w-3.5 rounded-full border border-gallery-ink/15 shadow-sm"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
        </div>

        <h2 className="mt-1 font-serif text-2xl font-semibold leading-tight text-gallery-ink sm:text-[26px]">
          {artwork.title}
        </h2>

        <dl className="mt-2.5 grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-xl bg-white/55 px-3 py-2">
            <dt className="text-[10px] uppercase tracking-wider text-gallery-muted">
              Medium
            </dt>
            <dd className="mt-0.5 font-medium text-gallery-ink">{artwork.medium}</dd>
          </div>
          <div className="rounded-xl bg-white/55 px-3 py-2">
            <dt className="text-[10px] uppercase tracking-wider text-gallery-muted">
              Dimensions
            </dt>
            <dd className="mt-0.5 font-medium text-gallery-ink">{artwork.dimensions}</dd>
          </div>
        </dl>
      </div>

      {/* 3-Part Narrative Tabs */}
      <div className="mt-4 flex flex-1 flex-col">
        <div
          role="tablist"
          aria-label="Artwork narrative sections"
          className="grid grid-cols-3 gap-1 rounded-2xl border border-gallery-ink/10 bg-gallery-plaster/65 p-1"
        >
          {TABS.map(({ id, label, icon: Icon }) => {
            const active = sidebarTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSidebarTab(id)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium transition ${
                  active
                    ? 'bg-white text-gallery-ink shadow-sm'
                    : 'text-gallery-muted hover:text-gallery-ink'
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 ${active ? 'text-gallery-gold' : ''}`}
                  aria-hidden="true"
                />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Tab Body */}
        <div
          key={`${artwork.id}-${sidebarTab}`}
          role="tabpanel"
          className="animate-fade-in mt-3.5 min-h-[120px] flex-1 rounded-2xl border border-gallery-ink/8 bg-white/60 p-4"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gallery-gold">
            {sidebarTab === 'story'
              ? 'Background Narrative'
              : sidebarTab === 'inspiration'
                ? 'The Spark & Moment'
                : 'From Memory to Canvas'}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-gallery-ink/90">
            {activeCopy}
          </p>
        </div>

        {/* Mood Tags */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {artwork.moodTags.slice(0, 5).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-gallery-ink/10 bg-white/60 px-2.5 py-0.5 text-[10px] capitalize text-gallery-muted"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Primary & Secondary CTAs */}
      <div className="mt-5 space-y-2.5 border-t border-gallery-ink/10 pt-4">
        <button
          type="button"
          onClick={() => enterWorld3D(artwork.id)}
          className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-gallery-ink px-4 py-3 text-sm font-medium text-gallery-wall shadow-sm transition hover:bg-gallery-accent"
        >
          <Globe2
            className="h-4 w-4 text-gallery-gold transition-transform duration-300 group-hover:rotate-12"
            aria-hidden="true"
          />
          <span>Enter 3D World</span>
        </button>

        <button
          type="button"
          onClick={openInquiry}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-gallery-ink/14 bg-white/75 px-4 py-2.5 text-xs font-medium text-gallery-ink transition hover:border-gallery-gold/50 hover:bg-white"
        >
          <Mail className="h-3.5 w-3.5 text-gallery-gold" aria-hidden="true" />
          <span>{artwork.priceLabel ?? 'Inquire / Acquire Piece'}</span>
        </button>
      </div>
    </aside>
  );
}
