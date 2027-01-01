import { ArrowLeft, Globe2 } from 'lucide-react';
import { getArtworkById } from '../data/galleryData';
import { useGalleryStore } from '../store/useGalleryStore';
import { TopBar } from './TopBar';
import { ArtistStoryModal } from './ArtistStoryModal';
import { CanvasGridView } from './CanvasGridView';
import { ArtworkSidebar } from './ArtworkSidebar';
import { FloorPlanMinimap } from './FloorPlanMinimap';
import { BottomNavPill } from './BottomNavPill';
import { RoomTourViewport } from './room3d/RoomTourViewport';

export function GalleryShell() {
  const selectedArtworkId = useGalleryStore((s) => s.selectedArtworkId);
  const viewMode = useGalleryStore((s) => s.viewMode);
  const exitWorld3D = useGalleryStore((s) => s.exitWorld3D);

  const selectedArtwork = getArtworkById(selectedArtworkId);

  return (
    <div className="museum-atmosphere relative flex min-h-screen flex-col text-gallery-ink">
      <TopBar />

      {/* Main Content Workspace */}
      <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-6 px-4 pb-28 pt-28 sm:px-6 sm:pt-24 lg:flex-row lg:items-start">
        {viewMode === 'canvas' ? <CanvasGridView /> : <RoomTourViewport />}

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
              The interactive 360° surround world for the{' '}
              <strong className="text-gallery-ink">{selectedArtwork.worldTheme}</strong>{' '}
              atmosphere will launch here in Milestone 4.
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
