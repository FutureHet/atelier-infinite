import { useState, type FormEvent } from 'react';
import { X, CheckCircle2, ShieldCheck, Send, Sparkles } from 'lucide-react';
import {
  ARTIST_PROFILE,
  GALLERY_BRAND,
  getArtworkById,
  getRoomById,
} from '../data/galleryData';
import { useGalleryStore } from '../store/useGalleryStore';

type InquiryType = 'acquisition' | 'private-viewing' | 'commission';

const INQUIRY_TYPES: { id: InquiryType; label: string; description: string }[] = [
  {
    id: 'acquisition',
    label: 'Original Acquisition',
    description: 'Pricing, provenance certificate & white-glove crating',
  },
  {
    id: 'private-viewing',
    label: 'Private Viewing',
    description: 'Live video walkthrough or studio appointment with the artist',
  },
  {
    id: 'commission',
    label: 'Bespoke Commission',
    description: 'Site-specific scale and palette tailored to your space',
  },
];

export function InquiryDrawer() {
  const isOpen = useGalleryStore((s) => s.isInquiryOpen);
  const closeInquiry = useGalleryStore((s) => s.closeInquiry);
  const selectedArtworkId = useGalleryStore((s) => s.selectedArtworkId);

  const artwork = getArtworkById(selectedArtworkId);
  const room = getRoomById(artwork.roomId);

  const [inquiryType, setInquiryType] = useState<InquiryType>('acquisition');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const endpoint = import.meta.env.VITE_INQUIRY_ENDPOINT as string | undefined;
    const referenceCode = `AI-${artwork.year}-${Math.floor(1000 + Math.random() * 9000)}`;

    const payload = {
      referenceCode,
      gallery: GALLERY_BRAND.name,
      artworkId: artwork.id,
      artworkTitle: artwork.title,
      dimensions: artwork.dimensions,
      inquiryType,
      collectorName: name,
      collectorEmail: email,
      location,
      notes,
    };

    try {
      if (endpoint) {
        await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
      }
      setSubmittedRef(referenceCode);
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setSubmittedRef(null);
    closeInquiry();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-gallery-ink/35 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="glass-modal animate-fade-in relative flex h-full w-full max-w-lg flex-col overflow-y-auto p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-gallery-ink/10 pb-5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gallery-gold">
              Private Collector Concierge · {GALLERY_BRAND.name}
            </p>
            <h2
              id="inquiry-drawer-title"
              className="mt-1 font-serif text-3xl font-semibold text-gallery-ink"
            >
              Inquire / Acquire Piece
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close inquiry drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gallery-ink/12 bg-white/75 text-gallery-muted transition hover:bg-white hover:text-gallery-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Selected Artwork Summary */}
        <div className="mt-5 flex items-center gap-4 rounded-2xl border border-gallery-ink/10 bg-white/65 p-3.5">
          <img
            src={artwork.imageSrc}
            alt={artwork.title}
            className="h-16 w-20 shrink-0 rounded-xl border border-gallery-ink/10 object-cover"
          />
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gallery-gold">
              {room.name} · {artwork.year}
            </p>
            <p className="truncate font-serif text-xl font-semibold text-gallery-ink">
              {artwork.title}
            </p>
            <p className="truncate text-xs text-gallery-muted">
              {artwork.medium} · {artwork.dimensions}
            </p>
          </div>
        </div>

        {submittedRef ? (
          <div className="mt-8 flex flex-1 flex-col items-center justify-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-900/10 text-emerald-800">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gallery-gold">
              Dossier Reference · {submittedRef}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-gallery-ink">
              Inquiry Received
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-gallery-muted">
              Thank you, <strong className="text-gallery-ink">{name || 'Collector'}</strong>. Your private inquiry for{' '}
              <strong className="text-gallery-ink">{artwork.title}</strong> has been logged for {ARTIST_PROFILE.name}&apos;s studio with provenance &amp; shipping details prepared.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 rounded-full bg-gallery-ink px-6 py-2.5 text-xs font-medium text-gallery-wall transition hover:bg-gallery-accent"
            >
              Return to Gallery
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 flex flex-1 flex-col gap-4">
            {/* Inquiry Type Selector */}
            <fieldset>
              <legend className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gallery-muted">
                Nature of Inquiry
              </legend>
              <div className="mt-2 grid gap-2">
                {INQUIRY_TYPES.map((item) => {
                  const active = inquiryType === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setInquiryType(item.id)}
                      className={`rounded-2xl border p-3 text-left transition ${
                        active
                          ? 'border-gallery-gold bg-white shadow-sm ring-1 ring-gallery-gold/30'
                          : 'border-gallery-ink/10 bg-white/50 hover:bg-white/80'
                      }`}
                    >
                      <p className="text-xs font-semibold text-gallery-ink">{item.label}</p>
                      <p className="mt-0.5 text-[11px] text-gallery-muted">{item.description}</p>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Collector Fields */}
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-medium text-gallery-ink">Full Name *</span>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Collector or Advisor Name"
                  className="mt-1 w-full rounded-xl border border-gallery-ink/12 bg-white/80 px-3.5 py-2 text-sm text-gallery-ink placeholder:text-gallery-muted/70 focus:border-gallery-gold focus:outline-none focus:ring-2 focus:ring-gallery-gold/20"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-gallery-ink">Email Address *</span>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="mt-1 w-full rounded-xl border border-gallery-ink/12 bg-white/80 px-3.5 py-2 text-sm text-gallery-ink placeholder:text-gallery-muted/70 focus:border-gallery-gold focus:outline-none focus:ring-2 focus:ring-gallery-gold/20"
                />
              </label>
            </div>

            <label className="block">
              <span className="text-xs font-medium text-gallery-ink">
                Destination City / Country (Optional)
              </span>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., New York, London, Geneva, Mumbai"
                className="mt-1 w-full rounded-xl border border-gallery-ink/12 bg-white/80 px-3.5 py-2 text-sm text-gallery-ink placeholder:text-gallery-muted/70 focus:border-gallery-gold focus:outline-none focus:ring-2 focus:ring-gallery-gold/20"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-gallery-ink">
                Private Notes or Framing Preferences
              </span>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share installation timeline, framing requests, or preferred viewing hours..."
                className="mt-1 w-full resize-none rounded-xl border border-gallery-ink/12 bg-white/80 px-3.5 py-2 text-sm text-gallery-ink placeholder:text-gallery-muted/70 focus:border-gallery-gold focus:outline-none focus:ring-2 focus:ring-gallery-gold/20"
              />
            </label>

            <div className="mt-auto space-y-3 pt-3">
              <div className="flex items-center gap-2 rounded-xl bg-gallery-plaster/65 px-3.5 py-2.5 text-[11px] text-gallery-muted">
                <ShieldCheck className="h-4 w-4 shrink-0 text-gallery-gold" aria-hidden="true" />
                <span>
                  Every acquisition includes a signed Certificate of Authenticity &amp; bespoke museum crating.
                </span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gallery-ink px-5 py-3 text-sm font-medium text-gallery-wall shadow-sm transition hover:bg-gallery-accent disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Sparkles className="h-4 w-4 animate-pulse text-gallery-gold" aria-hidden="true" />
                    <span>Preparing Dossier...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 text-gallery-gold" aria-hidden="true" />
                    <span>Submit Private Inquiry</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
