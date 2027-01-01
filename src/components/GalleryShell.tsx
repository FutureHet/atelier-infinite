import { useMemo } from 'react';
import { ArrowLeft, Globe2, Sparkles } from 'lucide-react';
import {
  getArtworkById,
  getArtworksByRoom,
  getRoomById,
} from '../data/galleryData';
import { useGalleryStore } from '../store/useGalleryStore';
import { TopBar } from './TopBar';
import { ArtistStoryModal } from './ArtistStoryModal';
import { CanvasGridView } from './CanvasGridView';
import { ArtworkSidebar } from './ArtworkSidebar';
import { FloorPlanMinimap } from './FloorPlanMinimap';
import { BottomNavPill } from './BottomNavPill';

export function GalleryShell() {
  const activeRoomId = useGalleryStore((s) => s.activeRoomId);
  const selectedArtworkId = useGalleryStore((s) => s.selectedArtworkId);
  const viewMode = useGalleryStore((s) => s.viewMode);
  const cameraMode = useGalleryStore((s) => s.cameraMode);
  const selectArtwork = useGalleryStore((s) => s.selectArtwork);
  const exitWorld3D = useGalleryStore((s) => s.exitWorld3D);

  const activeRoom = getRoomById(activeRoomId);
  const selectedArtwork = getArtworkById(selectedArtworkId);
  const roomArtworks = useMemo(
    () => getArtworksByRoom(activeRoomId),
    [activeRoomId],
  );

  return (
    <div className="museum-atmosphere relative flex min-h-screen flex-col text-gallery-ink">
      <TopBar />

      {/* Main Content Workspace */}
      <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-6 px-4 pb-28 pt-28 sm:px-6 sm:pt-24 lg:flex-row lg:items-start">
        {viewMode === 'canvas' ? (
          <CanvasGridView />
        ) : (
          /* Room Tour Architectural Stage (Upgraded to Full 3D WebGL in Milestone 3) */
          <section
            aria-label={`${activeRoom.name} Room Tour`}
            className="relative flex min-h-[540px] flex-1 flex-col justify-between overflow-hidden rounded-3xl border border-gallery-ink/10 bg-white/50 p-6 shadow-glass backdrop-blur-md sm:p-8"
          >
            {/* Skylight Ambient Wash */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-44"
              style={{
                background: `radial-gradient(ellipse 80% 90% at 50% 0%, ${activeRoom.ambientTint}, transparent 75%)`,
              }}
            />

            <div className="relative z-10">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-gallery-ink/10 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gallery-gold">
                    {activeRoom.wingCode} · Room Tour ({cameraMode === 'walk' ? 'Walk' : 'Orbit'} Mode)
                  </p>
                  <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-gallery-ink sm:text-4xl">
                    {activeRoom.name}
                  </h1>
                  <p className="mt-1 max-w-xl text-sm text-gallery-muted">
                    {activeRoom.description}
                  </p>
                </div>
                <span className="rounded-full border border-gallery-ink/10 bg-white/75 px-3 py-1 text-[11px] font-medium text-gallery-muted">
                  {roomArtworks.length} hung works · 3D Room Engine in M3
                </span>
              </div>

              {/* Architectural Gallery Wall Preview */}
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {roomArtworks.map((artwork) => {
                  const isSelected = artwork.id === selectedArtwork.id;
                  return (
                    <button
                      key={artwork.id}
                      type="button"
                      onClick={() => selectArtwork(artwork.id, true)}
                      aria-pressed={isSelected}
                      className={`group flex flex-col items-center rounded-2xl border p-5 text-center transition duration-300 ${
                        isSelected
                          ? 'border-gallery-gold bg-gallery-wall shadow-frame ring-2 ring-gallery-gold/25'
                          : 'border-gallery-ink/10 bg-gallery-wall/80 hover:-translate-y-0.5 hover:border-gallery-ink/25 hover:shadow-glass'
                      }`}
                    >
                      {/* Museum Frame */}
                      <div className="w-full rounded-sm border-[6px] border-[#2e2925] bg-white p-2.5 shadow-frame transition duration-500 group-hover:scale-[1.015]">
                        <div className="aspect-[4/3] overflow-hidden bg-gallery-plaster">
                          <img
                            src={artwork.imageSrc}
                            alt={artwork.title}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </div>

                      {/* Museum Wall Plaque */}
                      <div className="mt-4 flex flex-col items-center">
                        <div className="flex items-center gap-1.5">
                          <h2 className="font-serif text-xl font-semibold text-gallery-ink">
                            {artwork.title}
                          </h2>
                          {artwork.featured && (
                            <Sparkles
                              className="h-3.5 w-3.5 text-gallery-gold"
                              aria-label="Featured work"
                            />
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-gallery-muted">
                          {artwork.year} · {artwork.medium}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Warm Oak Floor Band */}
            <div
              aria-hidden="true"
              className="pointer-events-none -mx-6 -mb-6 mt-8 h-12 border-t border-gallery-oak-dark/25 sm:-mx-8 sm:-mb-8"
              style={{
                background: `linear-gradient(180deg, ${activeRoom.floorTone}88 0%, ${activeRoom.floorTone}cc 100%)`,
              }}
            />
          </section>
        )}

        {/* Right Glassmorphic Artwork Sidebar */}
        <ArtworkSidebar />
      </main>

      {/* Bottom-Left Floating Interactive SVG Floor Plan Minimap */}
      <FloorPlanMinimap />

      {/* Bottom-Center Navigation Pill */}
      <BottomNavPill />

      {/* Artist Story Modal */}
      <ArtistStoryModal />

      {/* 3D World Transition Bridge (Full 360° Interactive Engine built in Milestone 4) */}
      {viewMode === 'world3d' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`3D World preview for ${selectedArtwork.title}`}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6 text-gallery-wall"
          style={{
            background: `radial-gradient(circle at 50% 35%, ${selectedArtwork.palette[1]}44, #141211 75%)`,
          }}
        >
          <div className="glass-modal animate-fade-in max-w-lg rounded-3xl p-7 text-center text-gallery-ink">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gallery-ink text-gallery-gold">
              <Globe2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-gallery-gold">
              360° Environment · {selectedArtwork.worldLabel}
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-gallery-ink">
              {selectedArtwork.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gallery-muted">
              The interactive 360° surround world for the <strong className="text-gallery-ink">{selectedArtwork.worldTheme}</strong> atmosphere will launch here in Milestone 4.
            </p>
            <button
              type="button"
              onClick={exitWorld3D}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gallery-ink px-5 py-2.5 text-xs font-medium text-gallery-wall transition hover:bg-gallery-accent"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Return to Gallery (Esc)</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
