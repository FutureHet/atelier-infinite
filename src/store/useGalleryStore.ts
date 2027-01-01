import { create } from 'zustand';
import {
  ARTWORKS,
  ROOM_ORDER,
  type RoomId,
  getArtworkById,
  getArtworksByRoom,
} from '../data/galleryData';

export type ViewMode = 'room' | 'canvas' | 'world3d';
export type SidebarTab = 'story' | 'inspiration' | 'process';
export type CameraMode = 'walk' | 'orbit';

const SHORTLIST_STORAGE_KEY = 'atelier-infinite-shortlist-v1';

function readInitialShortlist(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SHORTLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

function persistShortlist(ids: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SHORTLIST_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

interface GalleryState {
  activeRoomId: RoomId;
  selectedArtworkId: string;
  viewMode: ViewMode;
  previousViewMode: 'room' | 'canvas';
  sidebarTab: SidebarTab;
  isMinimapCollapsed: boolean;
  cameraMode: CameraMode;
  searchQuery: string;
  isArtistModalOpen: boolean;
  isInquiryOpen: boolean;
  isMobileSidebarOpen: boolean;
  shortlistIds: string[];
  isViewingRoomOpen: boolean;
  isViewInRoomOpen: boolean;
  isLoupeOpen: boolean;

  setActiveRoom: (roomId: RoomId, autoSelectFirst?: boolean) => void;
  nextRoom: () => void;
  prevRoom: () => void;
  selectArtwork: (artworkId: string, syncRoom?: boolean) => void;
  setViewMode: (mode: 'room' | 'canvas') => void;
  enterWorld3D: (artworkId?: string) => void;
  exitWorld3D: () => void;
  setSidebarTab: (tab: SidebarTab) => void;
  toggleMinimap: () => void;
  setCameraMode: (mode: CameraMode) => void;
  setSearchQuery: (query: string) => void;
  openArtistModal: () => void;
  closeArtistModal: () => void;
  openInquiry: () => void;
  closeInquiry: () => void;
  toggleMobileSidebar: () => void;
  closeMobileSidebar: () => void;
  toggleShortlist: (artworkId: string) => void;
  openViewingRoom: () => void;
  closeViewingRoom: () => void;
  openViewInRoom: () => void;
  closeViewInRoom: () => void;
  openLoupe: () => void;
  closeLoupe: () => void;
}

const DEFAULT_ARTWORK_ID = ARTWORKS[0].id;

export const useGalleryStore = create<GalleryState>((set, get) => ({
  activeRoomId: 'atrium',
  selectedArtworkId: DEFAULT_ARTWORK_ID,
  viewMode: 'room',
  previousViewMode: 'room',
  sidebarTab: 'story',
  isMinimapCollapsed: false,
  cameraMode: 'walk',
  searchQuery: '',
  isArtistModalOpen: false,
  isInquiryOpen: false,
  isMobileSidebarOpen: false,
  shortlistIds: readInitialShortlist(),
  isViewingRoomOpen: false,
  isViewInRoomOpen: false,
  isLoupeOpen: false,

  setActiveRoom: (roomId, autoSelectFirst = true) => {
    const state = get();
    const roomArtworks = getArtworksByRoom(roomId);
    const currentStillInRoom = roomArtworks.some((a) => a.id === state.selectedArtworkId);

    set({
      activeRoomId: roomId,
      selectedArtworkId:
        autoSelectFirst && !currentStillInRoom && roomArtworks[0]
          ? roomArtworks[0].id
          : state.selectedArtworkId,
    });
  },

  nextRoom: () => {
    const { activeRoomId, setActiveRoom } = get();
    const currentIndex = ROOM_ORDER.indexOf(activeRoomId);
    const nextIndex = (currentIndex + 1) % ROOM_ORDER.length;
    setActiveRoom(ROOM_ORDER[nextIndex], true);
  },

  prevRoom: () => {
    const { activeRoomId, setActiveRoom } = get();
    const currentIndex = ROOM_ORDER.indexOf(activeRoomId);
    const prevIndex = (currentIndex - 1 + ROOM_ORDER.length) % ROOM_ORDER.length;
    setActiveRoom(ROOM_ORDER[prevIndex], true);
  },

  selectArtwork: (artworkId, syncRoom = true) => {
    const artwork = getArtworkById(artworkId);
    set((state) => ({
      selectedArtworkId: artwork.id,
      activeRoomId: syncRoom ? artwork.roomId : state.activeRoomId,
    }));
  },

  setViewMode: (mode) =>
    set({
      viewMode: mode,
      previousViewMode: mode,
    }),

  enterWorld3D: (artworkId) => {
    const state = get();
    const targetId = artworkId ?? state.selectedArtworkId;
    const artwork = getArtworkById(targetId);
    set({
      selectedArtworkId: artwork.id,
      activeRoomId: artwork.roomId,
      previousViewMode: state.viewMode === 'world3d' ? state.previousViewMode : state.viewMode,
      viewMode: 'world3d',
    });
  },

  exitWorld3D: () =>
    set((state) => ({
      viewMode: state.previousViewMode,
    })),

  setSidebarTab: (tab) => set({ sidebarTab: tab }),

  toggleMinimap: () =>
    set((state) => ({
      isMinimapCollapsed: !state.isMinimapCollapsed,
    })),

  setCameraMode: (mode) => set({ cameraMode: mode }),

  setSearchQuery: (query) => set({ searchQuery: query }),

  openArtistModal: () => set({ isArtistModalOpen: true }),
  closeArtistModal: () => set({ isArtistModalOpen: false }),

  openInquiry: () => set({ isInquiryOpen: true }),
  closeInquiry: () => set({ isInquiryOpen: false }),

  toggleMobileSidebar: () =>
    set((state) => ({ isMobileSidebarOpen: !state.isMobileSidebarOpen })),
  closeMobileSidebar: () => set({ isMobileSidebarOpen: false }),

  toggleShortlist: (artworkId) =>
    set((state) => {
      const exists = state.shortlistIds.includes(artworkId);
      const next = exists
        ? state.shortlistIds.filter((id) => id !== artworkId)
        : [...state.shortlistIds, artworkId];
      persistShortlist(next);
      return { shortlistIds: next };
    }),

  openViewingRoom: () => set({ isViewingRoomOpen: true }),
  closeViewingRoom: () => set({ isViewingRoomOpen: false }),

  openViewInRoom: () => set({ isViewInRoomOpen: true }),
  closeViewInRoom: () => set({ isViewInRoomOpen: false }),

  openLoupe: () => set({ isLoupeOpen: true }),
  closeLoupe: () => set({ isLoupeOpen: false }),
}));
