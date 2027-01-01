import { useEffect } from 'react';
import { useGalleryStore } from '../store/useGalleryStore';

export function useKeyboardShortcuts(): void {
  const nextRoom = useGalleryStore((s) => s.nextRoom);
  const prevRoom = useGalleryStore((s) => s.prevRoom);
  const viewMode = useGalleryStore((s) => s.viewMode);
  const exitWorld3D = useGalleryStore((s) => s.exitWorld3D);
  const isArtistModalOpen = useGalleryStore((s) => s.isArtistModalOpen);
  const closeArtistModal = useGalleryStore((s) => s.closeArtistModal);
  const isInquiryOpen = useGalleryStore((s) => s.isInquiryOpen);
  const closeInquiry = useGalleryStore((s) => s.closeInquiry);
  const isMobileSidebarOpen = useGalleryStore((s) => s.isMobileSidebarOpen);
  const closeMobileSidebar = useGalleryStore((s) => s.closeMobileSidebar);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target?.isContentEditable;

      if (event.key === 'Escape') {
        if (isInquiryOpen) {
          event.preventDefault();
          closeInquiry();
          return;
        }
        if (isArtistModalOpen) {
          event.preventDefault();
          closeArtistModal();
          return;
        }
        if (isMobileSidebarOpen) {
          event.preventDefault();
          closeMobileSidebar();
          return;
        }
        if (viewMode === 'world3d') {
          event.preventDefault();
          exitWorld3D();
          return;
        }
      }

      if (isTyping || isArtistModalOpen || isInquiryOpen || viewMode === 'world3d') {
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        nextRoom();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        prevRoom();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    nextRoom,
    prevRoom,
    viewMode,
    exitWorld3D,
    isArtistModalOpen,
    closeArtistModal,
    isInquiryOpen,
    closeInquiry,
    isMobileSidebarOpen,
    closeMobileSidebar,
  ]);
}
