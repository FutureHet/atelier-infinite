# Asset Drop-In Guide — Replacing Placeholder Paintings

All artwork metadata and image paths are decoupled from the UI in [`src/data/galleryData.ts`](./src/data/galleryData.ts). You can replace any placeholder with a high-resolution photograph of your physical painting—or add new paintings—without modifying any React or Three.js component.

---

## 1. Folder Structure

Drop your real artwork photographs into `public/artworks/`:

```text
public/
└── artworks/
    ├── moonlight-beyond-the-autum.webp
    ├── silent-horizons.webp
    ├── tidal-whisper.webp
    ├── monsoon-courtyard.webp
    ├── amber-solitude.webp
    ├── driftwood-dreams.webp
    ├── abstract-echoes.webp
    └── chromatic-pulse.webp
```

## 2. Recommended Photo Specifications

| Property | Recommendation |
| :--- | :--- |
| **Format** | `.webp` (preferred for fast loading) or high-quality `.jpg` (quality 85–90%) |
| **Resolution** | **2000–3200 px** on the longest edge (crisp in 3D frames & detail loupe without bloating load times) |
| **Color Profile** | `sRGB` |
| **Crop** | Straight-on crop of the painting surface only (no physical wall or frame—the 3D gallery renders architectural frames automatically) |
| **Target File Size** | `350 KB – 1.2 MB` per painting |

## 3. Updating an Existing Painting

1. Place your photo in `public/artworks/` (for example `public/artworks/tidal-whisper.webp`).
2. Open `src/data/galleryData.ts` and update the `imageSrc` field on that artwork:

```ts
imageSrc: './artworks/tidal-whisper.webp',
```

3. Optionally update `dimensions`, `medium`, `year`, `availability`, `priceLabel`, `story`, `inspiration`, `process`, and `palette` (3 hex colors that tint the 3D World & UI accents).

## 4. Adding a New Painting

Append a new entry to the `ARTWORKS` array in `src/data/galleryData.ts` with a unique `id` and one of the four `roomId` values (`'atrium' | 'coastal-nature' | 'nocturne-mood' | 'modernism'`). The Canvas Grid, 3D Room Tour wall spacing, Live Search, and 360° World Engine will pick it up automatically.

## 5. Renaming the Gallery

To rename the gallery later:
1. Update `GALLERY_BRAND.name` in `src/data/galleryData.ts`.
2. Update `<title>` and `<meta name="description">` in `index.html`.
