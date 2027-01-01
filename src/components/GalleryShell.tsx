import { useMemo } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import {
  ROOMS,
  filterArtworks,
  getArtworkById,
  getArtworksByRoom,
  getRoomById,
} from '../data/galleryData';
import { useGalleryStore } from '../store/useGalleryStore';
import { TopBar } from './TopBar';
import { ArtistStoryModal } from './ArtistStoryModal';

export function GalleryShell() {
  const activeRoomId = useGalleryStore((s) => s.activeRoomId);
  const selectedArtworkId = useGalleryStore((s) => s.selectedArtworkId);
  const viewMode = useGalleryStore((s) => s.viewMode);
  const searchQuery = useGalleryStore((s) => s.searchQuery);
  const selectArtwork = useGalleryStore((s) => s.selectArtwork);
  const nextRoom = useGalleryStore((s) => s.nextRoom);
  const prevRoom = useGalleryStore((s) => s.prevRoom);
  const setActiveRoom = useGalleryStore((s) => s.setActiveRoom);

  const activeRoom = getRoomById(activeRoomId);
  const selectedArtwork = getArtworkById(selectedArtworkId);

  const displayedArtworks = useMemo(() => {
    if (searchQuery.trim()) {
      return filterArtworks(searchQuery);
    }
    return getArtworksByRoom(activeRoomId);
  }, [activeRoomId, searchQuery]);

  return (
    <div className="museum-atmosphere relative flex min-h-screen flex-col text-gallery-ink">
      <TopBar />

      {/* Main Architectural Stage (Milestone 1 Foundation Shell) */}
      <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-6 px-4 pb-28 pt-28 sm:px-6 sm:pt-24 lg:flex-row">
        {/* Left/Center Stage */}
        <section className="flex flex-1 flex-col justify-between rounded-3xl border border-gallery-ink/8 bg-white/45 p-6 shadow-glass backdrop-blur-md sm:p-8">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gallery-ink/10 pb-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gallery-gold">
                  {activeRoom.wingCode} · {viewMode === 'room' ? '3D Room Tour Stage' : 'Flat Canvas Stage'}
                </p>
                <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-gallery-ink sm:text-4xl">
                  {activeRoom.name}
                </h1>
                <p className="mt-1 max-w-xl text-sm text-gallery-muted">
                  {activeRoom.description}
                </p>
              </div>

              {/* Wing Quick Pills */}
              <div className="flex flex-wrap gap-1.5">
                {ROOMS.map((room) => (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => setActiveRoom(room.id)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                      room.id === activeRoomId
                        ? 'bg-gallery-ink text-gallery-wall'
                        : 'border border-gallery-ink/10 bg-white/70 text-gallery-muted hover:text-gallery-ink'
                    }`}
                  >
                    {room.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Wing / Search Preview Strip */}
            <div className="mt-6">
              <div className="mb-3 flex items-center justify-between text-xs text-gallery-muted">
                <span>
                  {searchQuery.trim()
                    ? `Search results for “${searchQuery}” (${displayedArtworks.length})`
                    : `${displayedArtworks.length} curated works in ${activeRoom.name}`}
                </span>
                <span className="hidden sm:inline">
                  Tip: Use ← / → arrow keys to move between wings
                </span>
              </div>

              {displayedArtworks.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-gallery-ink/15 bg-white/50 p-10 text-center text-sm text-gallery-muted">
                  No paintings match your current search filter.
                </div>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2">
                  {displayedArtworks.map((art) => {
                    const isSelected = art.id === selectedArtwork.id;
                    return (
                      <button
                        key={art.id}
                        type="button"
                        onClick={() => selectArtwork(art.id, true)}
                        className={`group overflow-hidden rounded-2xl border bg-gallery-wall/90 p-3 text-left transition ${
                          isSelected
                            ? 'border-gallery-gold shadow-frame ring-2 ring-gallery-gold/25'
                            : 'border-gallery-ink/10 hover:border-gallery-ink/25 hover:shadow-glass'
                        }`}
                      >
                        <div className="aspect-[4/3] overflow-hidden rounded-xl bg-gallery-plaster">
                          <img
                            src={art.imageSrc}
                            alt={art.title}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="mt-3 flex items-start justify-between gap-2">
                          <div>
                            <h2 className="font-serif text-xl font-semibold text-gallery-ink">
                              {art.title}
                            </h2>
                            <p className="text-xs text-gallery-muted">
                              {art.year} · {art.medium}
                            </p>
                          </div>
                          {art.featured && (
                            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gallery-gold/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gallery-gold">
                              <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                              Featured
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <p className="mt-6 text-xs text-gallery-muted">
            Milestone 1 Foundation active — Interactive SVG Floor Plan, Tabbed Sidebar, 3D Room Tour, and 360° World Engine will layer directly into this shell in Milestones 2–4.
          </p>
        </section>

        {/* Right Selected Artwork Summary Card (Foundation Preview for Milestone 2 Sidebar) */}
        <aside className="glass-panel flex w-full flex-col rounded-3xl p-5 lg:w-[360px] lg:shrink-0">
          <div className="overflow-hidden rounded-2xl border border-gallery-ink/10 bg-gallery-plaster">
            <img
              src={selectedArtwork.imageSrc}
              alt={selectedArtwork.title}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="mt-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gallery-gold">
              {getRoomById(selectedArtwork.roomId).name} · {selectedArtwork.year}
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-gallery-ink">
              {selectedArtwork.title}
            </h2>
            <p className="mt-1 text-xs text-gallery-muted">
              {selectedArtwork.medium} · {selectedArtwork.dimensions}
            </p>

            {/* Palette Swatches */}
            <div className="mt-3 flex items-center gap-2">
              {selectedArtwork.palette.map((hex) => (
                <span
                  key={hex}
                  title={hex}
                  className="h-4 w-4 rounded-full border border-gallery-ink/15"
                  style={{ backgroundColor: hex }}
                />
              ))}
              <span className="ml-1 text-[11px] text-gallery-muted">
                3D Theme: {selectedArtwork.worldLabel}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-gallery-ink/85">
              {selectedArtwork.story}
            </p>
          </div>
        </aside>
      </main>

      {/* Bottom-Center Room Navigation Pill */}
      <nav
        aria-label="Gallery wing navigation"
        className="fixed bottom-5 left-1/2 z-20 -translate-x-1/2"
      >
        <div className="glass-pill flex items-center gap-2 rounded-full px-2.5 py-2">
          <button
            type="button"
            onClick={prevRoom}
            className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-gallery-ink transition hover:bg-gallery-ink/6"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Previous Room</span>
          </button>

          <span className="h-4 w-px bg-gallery-ink/12" aria-hidden="true" />

          <span className="px-2 font-serif text-sm font-semibold text-gallery-ink">
            {activeRoom.name}
          </span>

          <span className="h-4 w-px bg-gallery-ink/12" aria-hidden="true" />

          <button
            type="button"
            onClick={nextRoom}
            className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-gallery-ink transition hover:bg-gallery-ink/6"
          >
            <span>Next Room</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </nav>

      <ArtistStoryModal />
    </div>
  );
}
