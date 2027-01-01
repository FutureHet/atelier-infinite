import { X, Trash2, Printer, Mail, Bookmark, Sparkles } from 'lucide-react';
import {
  ARTIST_PROFILE,
  GALLERY_BRAND,
  getArtworkById,
  getRoomById,
} from '../../data/galleryData';
import { useGalleryStore } from '../../store/useGalleryStore';

export function PrivateViewingDrawer() {
  const isOpen = useGalleryStore((s) => s.isViewingRoomOpen);
  const closeViewingRoom = useGalleryStore((s) => s.closeViewingRoom);
  const shortlistIds = useGalleryStore((s) => s.shortlistIds);
  const toggleShortlist = useGalleryStore((s) => s.toggleShortlist);
  const selectArtwork = useGalleryStore((s) => s.selectArtwork);
  const openInquiry = useGalleryStore((s) => s.openInquiry);

  if (!isOpen) return null;

  const shortlistedWorks = shortlistIds.map((id) => getArtworkById(id));

  const handlePrintDossier = () => {
    const worksHtml = shortlistedWorks
      .map((art) => {
        const room = getRoomById(art.roomId);
        return `
          <div style="border-bottom:1px solid #e2dbd0;padding:18px 0;display:flex;gap:20px;align-items:flex-start;">
            <img src="${art.imageSrc}" alt="${art.title}" style="width:140px;height:105px;object-fit:cover;border:1px solid #d6cfc4;" />
            <div>
              <div style="font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#9b7341;">${room.name} · ${art.year}</div>
              <h3 style="margin:4px 0;font-family:Georgia,serif;font-size:22px;">${art.title}</h3>
              <div style="font-size:12px;color:#5f5850;margin-bottom:8px;">${art.medium} — ${art.dimensions}</div>
              <p style="font-size:13px;line-height:1.55;margin:0;color:#2b2724;">${art.story}</p>
            </div>
          </div>
        `;
      })
      .join('');

    const win = window.open('', '_blank', 'width=900,height=780');
    if (!win) return;
    win.document.write(`
      <!doctype html>
      <html>
        <head>
          <title>${GALLERY_BRAND.name} — Private Collector Dossier</title>
        </head>
        <body style="font-family:system-ui,sans-serif;color:#1c1917;padding:40px;max-width:820px;margin:0 auto;">
          <div style="border-bottom:2px solid #1c1917;padding-bottom:16px;margin-bottom:24px;">
            <div style="font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:#9b7341;">Private Viewing Room Dossier</div>
            <h1 style="font-family:Georgia,serif;font-size:34px;margin:6px 0 4px;">${GALLERY_BRAND.name}</h1>
            <div style="font-size:13px;color:#6c655c;">Original Works by ${ARTIST_PROFILE.name} · Prepared ${new Date().toLocaleDateString()}</div>
          </div>
          ${worksHtml || '<p>No artworks currently shortlisted.</p>'}
          <div style="margin-top:28px;font-size:11px;color:#6c655c;">
            Provenance & Certificate of Authenticity issued directly by ${ARTIST_PROFILE.name} Studio upon acquisition.
          </div>
        </body>
      </html>
    `);
    win.document.close();
    win.focus();
    win.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="viewing-room-title"
      className="fixed inset-0 z-50 flex justify-end bg-gallery-ink/35 backdrop-blur-sm"
      onClick={closeViewingRoom}
    >
      <div
        className="glass-modal animate-fade-in flex h-full w-full max-w-md flex-col p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-gallery-ink/10 pb-5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gallery-gold">
              Private Collector Suite
            </p>
            <h2
              id="viewing-room-title"
              className="mt-1 font-serif text-3xl font-semibold text-gallery-ink"
            >
              Viewing Room
            </h2>
            <p className="mt-0.5 text-xs text-gallery-muted">
              Your private shortlist saved locally for curation &amp; acquisition.
            </p>
          </div>
          <button
            type="button"
            onClick={closeViewingRoom}
            aria-label="Close Private Viewing Room"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gallery-ink/12 bg-white/80 text-gallery-muted transition hover:bg-white hover:text-gallery-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Shortlisted Works */}
        <div className="mt-5 flex-1 space-y-3 overflow-y-auto pr-1">
          {shortlistedWorks.length === 0 ? (
            <div className="flex h-full min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-gallery-ink/15 bg-white/45 p-6 text-center">
              <Bookmark className="h-7 w-7 text-gallery-gold/70" aria-hidden="true" />
              <p className="mt-3 font-serif text-xl font-semibold text-gallery-ink">
                Your Viewing Room is Empty
              </p>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-gallery-muted">
                Bookmark paintings as you walk the gallery to compare works, export a printable collector dossier, or schedule a private viewing.
              </p>
            </div>
          ) : (
            shortlistedWorks.map((artwork) => {
              const room = getRoomById(artwork.roomId);
              return (
                <div
                  key={artwork.id}
                  className="flex items-center gap-3 rounded-2xl border border-gallery-ink/10 bg-white/75 p-3 transition hover:border-gallery-gold/40"
                >
                  <button
                    type="button"
                    onClick={() => {
                      selectArtwork(artwork.id, true);
                      closeViewingRoom();
                    }}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left"
                  >
                    <img
                      src={artwork.imageSrc}
                      alt={artwork.title}
                      className="h-14 w-16 shrink-0 rounded-xl border border-gallery-ink/10 object-cover"
                    />
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-gallery-gold">
                        {room.name} · {artwork.year}
                      </p>
                      <p className="truncate font-serif text-lg font-semibold text-gallery-ink">
                        {artwork.title}
                      </p>
                      <p className="truncate text-[11px] text-gallery-muted">
                        {artwork.dimensions}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleShortlist(artwork.id)}
                    aria-label={`Remove ${artwork.title} from viewing room`}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-gallery-muted transition hover:bg-gallery-ink/6 hover:text-gallery-ink"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Collector Actions */}
        <div className="mt-5 space-y-2.5 border-t border-gallery-ink/10 pt-4">
          <button
            type="button"
            disabled={shortlistedWorks.length === 0}
            onClick={handlePrintDossier}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-gallery-ink/14 bg-white/80 px-4 py-2.5 text-xs font-medium text-gallery-ink transition hover:border-gallery-gold/50 hover:bg-white disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Printer className="h-3.5 w-3.5 text-gallery-gold" aria-hidden="true" />
            <span>Export / Print Collector Dossier</span>
          </button>

          <button
            type="button"
            disabled={shortlistedWorks.length === 0}
            onClick={() => {
              if (shortlistedWorks[0]) {
                selectArtwork(shortlistedWorks[0].id, true);
              }
              closeViewingRoom();
              openInquiry();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gallery-ink px-4 py-3 text-xs font-medium text-gallery-wall shadow-sm transition hover:bg-gallery-accent disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Mail className="h-3.5 w-3.5 text-gallery-gold" aria-hidden="true" />
            <span>Request Private Concierge Viewing</span>
            <Sparkles className="h-3 w-3 text-gallery-gold" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
