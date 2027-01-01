import { ChevronLeft, ChevronRight, Footprints, Orbit } from 'lucide-react';
import { getRoomById } from '../data/galleryData';
import { useGalleryStore } from '../store/useGalleryStore';

export function BottomNavPill() {
  const activeRoomId = useGalleryStore((s) => s.activeRoomId);
  const cameraMode = useGalleryStore((s) => s.cameraMode);
  const setCameraMode = useGalleryStore((s) => s.setCameraMode);
  const nextRoom = useGalleryStore((s) => s.nextRoom);
  const prevRoom = useGalleryStore((s) => s.prevRoom);

  const activeRoom = getRoomById(activeRoomId);

  return (
    <nav
      aria-label="Gallery room and camera controls"
      className="fixed bottom-4 left-1/2 z-20 -translate-x-1/2 sm:bottom-5"
    >
      <div className="glass-pill flex items-center gap-1.5 rounded-full px-2 py-1.5 sm:gap-2 sm:px-2.5 sm:py-2">
        <button
          type="button"
          onClick={prevRoom}
          aria-label="Previous Room"
          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-medium text-gallery-ink transition hover:bg-gallery-ink/6 sm:px-3"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Previous Room</span>
        </button>

        <span className="h-4 w-px bg-gallery-ink/12" aria-hidden="true" />

        {/* Walk / Orbit Camera Mode Toggles */}
        <div
          role="group"
          aria-label="3D camera navigation mode"
          className="inline-flex items-center rounded-full border border-gallery-ink/10 bg-gallery-plaster/70 p-0.5"
        >
          <button
            type="button"
            onClick={() => setCameraMode('walk')}
            aria-pressed={cameraMode === 'walk'}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
              cameraMode === 'walk'
                ? 'bg-gallery-ink text-gallery-wall shadow-sm'
                : 'text-gallery-muted hover:text-gallery-ink'
            }`}
          >
            <Footprints className="h-3 w-3" aria-hidden="true" />
            <span>Walk</span>
          </button>
          <button
            type="button"
            onClick={() => setCameraMode('orbit')}
            aria-pressed={cameraMode === 'orbit'}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
              cameraMode === 'orbit'
                ? 'bg-gallery-ink text-gallery-wall shadow-sm'
                : 'text-gallery-muted hover:text-gallery-ink'
            }`}
          >
            <Orbit className="h-3 w-3" aria-hidden="true" />
            <span>Orbit</span>
          </button>
        </div>

        <span className="hidden h-4 w-px bg-gallery-ink/12 lg:block" aria-hidden="true" />

        <span className="hidden px-2 font-serif text-sm font-semibold text-gallery-ink lg:inline">
          {activeRoom.name}
        </span>

        <span className="h-4 w-px bg-gallery-ink/12" aria-hidden="true" />

        <button
          type="button"
          onClick={nextRoom}
          aria-label="Next Room"
          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-medium text-gallery-ink transition hover:bg-gallery-ink/6 sm:px-3"
        >
          <span className="hidden sm:inline">Next Room</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
