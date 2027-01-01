import { useRef } from 'react';
import { PanelRightOpen } from 'lucide-react';
import { getArtworkById } from '../data/galleryData';
import { useGalleryStore } from '../store/useGalleryStore';
import { TopBar } from './TopBar';
import { ArtistStoryModal } from './ArtistStoryModal';
import { CanvasGridView } from './CanvasGridView';
import { ArtworkSidebar } from './ArtworkSidebar';
import { FloorPlanMinimap } from './FloorPlanMinimap';
import { BottomNavPill } from './BottomNavPill';
import { RoomTourViewport } from './room3d/RoomTourViewport';
import { World3DOverlay } from './world3d/World3DOverlay';
import { InquiryDrawer } from './InquiryDrawer';
import { ViewInRoomModal } from './collector/ViewInRoomModal';
import { LoupeModal } from './collector/LoupeModal';
import { PrivateViewingDrawer } from './collector/PrivateViewingDrawer';

export function GalleryShell() {
  const viewMode = useGalleryStore((s) => s.viewMode);
  const selectedArtworkId = useGalleryStore((s) => s.selectedArtworkId);
  const nextRoom = useGalleryStore((s) => s.nextRoom);
  const prevRoom = useGalleryStore((s) => s.prevRoom);
  const isMobileSidebarOpen = useGalleryStore((s) => s.isMobileSidebarOpen);
  const toggleMobileSidebar = useGalleryStore((s) => s.toggleMobileSidebar);
  const closeMobileSidebar = useGalleryStore((s) => s.closeMobileSidebar);

  const selectedArtwork = getArtworkById(selectedArtworkId);
  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 1) {
      touchStartX.current = e.touches[0].clientX;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 75) {
      if (dx < 0) nextRoom();
      else prevRoom();
    }
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="museum-atmosphere relative flex min-h-screen flex-col text-gallery-ink"
    >
      <TopBar />

      {/* Main Content Workspace */}
      <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-6 px-4 pb-28 pt-28 sm:px-6 sm:pt-24 lg:flex-row lg:items-start">
        {viewMode === 'canvas' ? <CanvasGridView /> : <RoomTourViewport />}

        {/* Desktop Glassmorphic Artwork Sidebar */}
        <div className="hidden lg:block">
          <ArtworkSidebar />
        </div>
      </main>

      {/* Mobile Floating Artwork Dossier Trigger */}
      <button
        type="button"
        onClick={toggleMobileSidebar}
        aria-label={`Open artwork details for ${selectedArtwork.title}`}
        className="glass-pill fixed bottom-20 right-4 z-20 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium text-gallery-ink shadow-glass lg:hidden"
      >
        <PanelRightOpen className="h-4 w-4 text-gallery-gold" aria-hidden="true" />
        <span className="max-w-[150px] truncate">{selectedArtwork.title}</span>
      </button>

      {/* Mobile Collapsible Sidebar Drawer */}
      {isMobileSidebarOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Artwork details drawer"
          className="fixed inset-0 z-40 flex items-end bg-gallery-ink/35 backdrop-blur-sm lg:hidden"
          onClick={closeMobileSidebar}
        >
          <div
            className="max-h-[86vh] w-full overflow-y-auto p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <ArtworkSidebar onMobileClose={closeMobileSidebar} />
          </div>
        </div>
      )}

      {/* Bottom-Left Floating Interactive SVG Floor Plan Minimap */}
      <FloorPlanMinimap />

      {/* Bottom-Center Navigation Pill */}
      <BottomNavPill />

      {/* Artist Story Modal */}
      <ArtistStoryModal />

      {/* Private Acquisition Inquiry Drawer */}
      <InquiryDrawer />

      {/* UHNW Collector Viewing Suite Modals & Drawers */}
      <ViewInRoomModal />
      <LoupeModal />
      <PrivateViewingDrawer />

      {/* Immersive 360° 3D World Engine */}
      {viewMode === 'world3d' && <World3DOverlay />}
    </div>
  );
}
