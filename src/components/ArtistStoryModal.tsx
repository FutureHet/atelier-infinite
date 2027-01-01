import { X, Sparkles, Palette, Compass } from 'lucide-react';
import { ARTIST_PROFILE, GALLERY_BRAND } from '../data/galleryData';
import { useGalleryStore } from '../store/useGalleryStore';

export function ArtistStoryModal() {
  const isOpen = useGalleryStore((s) => s.isArtistModalOpen);
  const closeArtistModal = useGalleryStore((s) => s.closeArtistModal);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="artist-story-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-gallery-ink/35 p-4 backdrop-blur-sm sm:p-6"
      onClick={closeArtistModal}
    >
      <div
        className="glass-modal animate-fade-in relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={closeArtistModal}
          aria-label="Close Artist Story"
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-gallery-ink/10 bg-white/75 text-gallery-muted transition hover:bg-white hover:text-gallery-ink"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="flex flex-col gap-4 border-b border-gallery-ink/10 pb-6 sm:flex-row sm:items-center">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-gallery-gold/30 bg-gradient-to-br from-gallery-wall to-gallery-plaster font-serif text-2xl font-semibold tracking-wider text-gallery-ink shadow-sm">
            {ARTIST_PROFILE.monogram}
          </div>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gallery-gold">
              Artist Monograph · {GALLERY_BRAND.name}
            </p>
            <h2
              id="artist-story-title"
              className="mt-1 font-serif text-3xl font-semibold tracking-tight text-gallery-ink sm:text-4xl"
            >
              {ARTIST_PROFILE.name}
            </h2>
            <p className="mt-1 text-sm text-gallery-muted">
              {ARTIST_PROFILE.tagline}
            </p>
          </div>
        </div>

        {/* Statement & Philosophy */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <section className="rounded-2xl border border-gallery-ink/8 bg-white/55 p-5">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gallery-gold">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Artist Statement</span>
            </div>
            <p className="text-sm leading-relaxed text-gallery-ink/90">
              {ARTIST_PROFILE.statement}
            </p>
          </section>

          <section className="rounded-2xl border border-gallery-ink/8 bg-white/55 p-5">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gallery-gold">
              <Palette className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Creative Philosophy</span>
            </div>
            <p className="text-sm leading-relaxed text-gallery-ink/90">
              {ARTIST_PROFILE.philosophy}
            </p>
          </section>
        </div>

        {/* Medium Focus */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-gallery-muted">
            Primary Mediums:
          </span>
          {ARTIST_PROFILE.mediumFocus.map((medium) => (
            <span
              key={medium}
              className="rounded-full border border-gallery-ink/10 bg-gallery-wall/90 px-3 py-1 text-xs text-gallery-ink"
            >
              {medium}
            </span>
          ))}
        </div>

        {/* Origin Timeline */}
        <div className="mt-8">
          <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gallery-muted">
            <Compass className="h-3.5 w-3.5 text-gallery-gold" aria-hidden="true" />
            <span>Origin & Creative Journey</span>
          </div>

          <ol className="relative space-y-5 border-l border-gallery-ink/15 pl-6">
            {ARTIST_PROFILE.timeline.map((item) => (
              <li key={item.era} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-gallery-wall bg-gallery-gold"
                />
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gallery-gold">
                  {item.era}
                </p>
                <h3 className="mt-0.5 font-serif text-xl font-semibold text-gallery-ink">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-gallery-muted">
                  {item.summary}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Footer Hint */}
        <div className="mt-8 flex items-center justify-between border-t border-gallery-ink/10 pt-4 text-xs text-gallery-muted">
          <span>{ARTIST_PROFILE.location}</span>
          <span>Press Esc to return to gallery</span>
        </div>
      </div>
    </div>
  );
}
