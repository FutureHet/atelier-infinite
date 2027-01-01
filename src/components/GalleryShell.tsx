import { useGalleryStore } from '../store/useGalleryStore';
import { TopBar } from './TopBar';
import { ArtistStoryModal } from './ArtistStoryModal';
import { CanvasGridView } from './CanvasGridView';
import { ArtworkSidebar } from './ArtworkSidebar';
import { FloorPlanMinimap } from './FloorPlanMinimap';
import { BottomNavPill } from './BottomNavPill';
import { RoomTourViewport } from './room3d/RoomTourViewport';
import { World3DOverlay } from './world3d/World3DOverlay';

export function GalleryShell() {
  const viewMode = useGalleryStore((s) => s.viewMode);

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

      {/* Immersive 360° 3D World Engine */}
      {viewMode === 'world3d' && <World3DOverlay />}
    </div>
  );
}
