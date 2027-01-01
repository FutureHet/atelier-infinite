import { useMemo, useRef, useState, useEffect } from 'react';
import { Search, X, User, LayoutGrid, Compass, Bookmark } from 'lucide-react';
import {
  GALLERY_BRAND,
  filterArtworks,
  getRoomById,
} from '../data/galleryData';
import { useGalleryStore } from '../store/useGalleryStore';

export function TopBar() {
  const searchQuery = useGalleryStore((s) => s.searchQuery);
  const setSearchQuery = useGalleryStore((s) => s.setSearchQuery);
  const selectArtwork = useGalleryStore((s) => s.selectArtwork);
  const viewMode = useGalleryStore((s) => s.viewMode);
  const setViewMode = useGalleryStore((s) => s.setViewMode);
  const openArtistModal = useGalleryStore((s) => s.openArtistModal);
  const shortlistIds = useGalleryStore((s) => s.shortlistIds);
  const openViewingRoom = useGalleryStore((s) => s.openViewingRoom);

  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const searchResults = useMemo(() => filterArtworks(searchQuery), [searchQuery]);
  const showDropdown = isSearchFocused && searchQuery.trim().length > 0;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-30 px-4 pt-3 sm:px-6">
      <div className="glass-panel mx-auto flex h-[60px] max-w-[1600px] items-center justify-between gap-3 rounded-2xl px-4 sm:px-5">
        {/* Left: Wordmark */}
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gallery-ink/15 bg-gallery-wall font-serif text-sm font-semibold tracking-wider text-gallery-ink">
            AI
          </div>
          <div className="min-w-0">
            <p className="truncate font-serif text-base font-semibold tracking-[0.22em] text-gallery-ink sm:text-lg">
              {GALLERY_BRAND.name}
            </p>
            <p className="hidden text-[10px] uppercase tracking-[0.18em] text-gallery-muted md:block">
              Curated Works · Het Patel
            </p>
          </div>
        </div>

        {/* Center: Live Search */}
        <div
          ref={searchContainerRef}
          className="relative hidden max-w-md flex-1 sm:block"
        >
          <div className="relative flex items-center">
            <Search
              className="pointer-events-none absolute left-3.5 h-4 w-4 text-gallery-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              placeholder="Search paintings, wings, themes, or mood..."
              aria-label="Search artworks by title, room, theme, or mood"
              className="w-full rounded-full border border-gallery-ink/10 bg-white/65 py-2 pl-10 pr-9 text-sm text-gallery-ink placeholder:text-gallery-muted/80 transition focus:border-gallery-gold/60 focus:bg-white/90 focus:outline-none focus:ring-2 focus:ring-gallery-gold/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute right-2.5 rounded-full p-1 text-gallery-muted transition hover:bg-gallery-ink/5 hover:text-gallery-ink"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Search Results Popover */}
          {showDropdown && (
            <div
              role="listbox"
              aria-label="Matching artworks"
              className="glass-modal animate-fade-in absolute left-0 right-0 top-[calc(100%+10px)] max-h-80 overflow-y-auto rounded-2xl p-2"
            >
              {searchResults.length === 0 ? (
                <div className="px-4 py-6 text-center text-sm text-gallery-muted">
                  No artworks match “{searchQuery}”. Try “moonlight”, “beach”, “monsoon”, or “modernism”.
                </div>
              ) : (
                <ul className="space-y-1">
                  {searchResults.map((artwork) => {
                    const room = getRoomById(artwork.roomId);
                    return (
                      <li key={artwork.id}>
                        <button
                          type="button"
                          onClick={() => {
                            selectArtwork(artwork.id, true);
                            setIsSearchFocused(false);
                          }}
                          className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition hover:bg-gallery-ink/[0.06]"
                        >
                          <img
                            src={artwork.imageSrc}
                            alt={artwork.title}
                            className="h-10 w-12 shrink-0 rounded-lg border border-gallery-ink/10 object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-serif text-base font-semibold text-gallery-ink">
                              {artwork.title}
                            </p>
                            <p className="truncate text-xs text-gallery-muted">
                              {room.name} · {artwork.worldLabel} · {artwork.year}
                            </p>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Right: Viewing Room + Artist Story + View Toggle Pill */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={openViewingRoom}
            aria-label={`Open Private Viewing Room (${shortlistIds.length} saved)`}
            className="inline-flex items-center gap-1.5 rounded-full border border-gallery-ink/12 bg-white/70 px-3 py-1.5 text-xs font-medium text-gallery-ink transition hover:border-gallery-gold/50 hover:bg-white sm:text-sm"
          >
            <Bookmark className="h-3.5 w-3.5 text-gallery-gold" aria-hidden="true" />
            <span className="hidden lg:inline">Viewing Room</span>
            {shortlistIds.length > 0 && (
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-gallery-ink px-1 text-[10px] font-semibold text-gallery-wall">
                {shortlistIds.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={openArtistModal}
            className="inline-flex items-center gap-1.5 rounded-full border border-gallery-ink/12 bg-white/70 px-3.5 py-1.5 text-xs font-medium text-gallery-ink transition hover:border-gallery-gold/50 hover:bg-white sm:text-sm"
          >
            <User className="h-3.5 w-3.5 text-gallery-gold" aria-hidden="true" />
            <span>Artist Story</span>
          </button>

          <div
            role="tablist"
            aria-label="Gallery view mode"
            className="inline-flex items-center rounded-full border border-gallery-ink/10 bg-gallery-plaster/70 p-0.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'canvas'}
              onClick={() => setViewMode('canvas')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                viewMode === 'canvas'
                  ? 'bg-gallery-ink text-gallery-wall shadow-sm'
                  : 'text-gallery-muted hover:text-gallery-ink'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Canvas</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'room'}
              onClick={() => setViewMode('room')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                viewMode === 'room'
                  ? 'bg-gallery-ink text-gallery-wall shadow-sm'
                  : 'text-gallery-muted hover:text-gallery-ink'
              }`}
            >
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Room Tour</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="mx-auto mt-2 max-w-[1600px] sm:hidden">
        <div className="glass-pill relative flex items-center rounded-full px-3 py-1.5">
          <Search className="h-3.5 w-3.5 text-gallery-muted" aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search artworks, rooms, moods..."
            aria-label="Search artworks"
            className="w-full bg-transparent pl-2.5 pr-6 text-xs text-gallery-ink placeholder:text-gallery-muted focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="text-gallery-muted"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
