export const GALLERY_BRAND = {
  name: 'ATELIER INFINITE',
  shortTagline: 'Virtual 3D Art Gallery',
} as const;

export type RoomId = 'atrium' | 'coastal-nature' | 'nocturne-mood' | 'modernism';

export type WorldTheme =
  | 'autumn-moon'
  | 'dawn'
  | 'beach'
  | 'monsoon'
  | 'lantern'
  | 'driftwood'
  | 'abstract'
  | 'modernism';

export type AvailabilityStatus = 'available' | 'reserved' | 'private-collection';

export interface ArtistTimelineEntry {
  era: string;
  title: string;
  location?: string;
  summary: string;
}

export interface ArtistProfile {
  name: string;
  monogram: string;
  tagline: string;
  location: string;
  statement: string;
  philosophy: string;
  mediumFocus: string[];
  timeline: ArtistTimelineEntry[];
}

export interface Room {
  id: RoomId;
  name: string;
  wingCode: string;
  subtitle: string;
  description: string;
  wallColor: string;
  floorTone: string;
  ambientTint: string;
  /** Normalized coordinates (0-100) for the interactive SVG floor plan */
  mapPosition: {
    x: number;
    y: number;
    width: number;
    height: number;
    labelX: number;
    labelY: number;
  };
}

export interface Artwork {
  id: string;
  roomId: RoomId;
  title: string;
  year: number;
  medium: string;
  dimensions: string;
  imageSrc: string;
  aspectRatio: 'landscape' | 'portrait' | 'square';
  worldTheme: WorldTheme;
  worldLabel: string;
  palette: [string, string, string];
  moodTags: string[];
  featured?: boolean;
  availability: AvailabilityStatus;
  priceLabel?: string;
  story: string;
  inspiration: string;
  process: string;
}

export const ARTIST_PROFILE: ArtistProfile = {
  name: 'Het Patel',
  monogram: 'HP',
  tagline: 'Painter of quiet atmospheres, remembered horizons, and luminous stillness.',
  location: 'Studio Archive · Original Works on Canvas & Paper',
  statement:
    'ATELIER INFINITE is a living sanctuary for paintings born from fleeting light and unspoken memory. Each work begins as an emotional weather pattern—a late-autumn moon, salt air after dusk, rain echoing in a warm courtyard—and resolves slowly through layered pigment, patient brushwork, and deliberate silence.',
  philosophy:
    'I paint to hold onto the few seconds before a moment dissolves. Before a brush ever touches linen or cotton rag paper, the piece lives as a sensory memory: the temperature of evening air, the weight of shadow on stone, or the hush of water pulling back from shore. Structure gives the painting its architecture; restraint gives the viewer room to step inside.',
  mediumFocus: ['Oil on Linen', 'Acrylic & Pigment Glaze', 'Mixed Media on Cotton Paper', 'Palette Knife Impasto'],
  timeline: [
    {
      era: 'Early Beginnings',
      title: 'First Sketchbooks & Observation of Light',
      summary:
        'Drawing began in the margins of everyday notebooks—capturing shifting afternoon shadows, monsoon clouds, and quiet architectural corners with graphite and ink.',
    },
    {
      era: 'Formative Years',
      title: 'Color as Emotional Memory',
      summary:
        'Moved beyond strict realism into atmospheric color studies. Discovered how muted ochres, deep indigos, and warm burnt umber could carry nostalgia far more truthfully than literal detail.',
    },
    {
      era: 'Material Exploration',
      title: 'From Paper Studies to Layered Canvas',
      summary:
        'Developed a deliberate multi-pass technique: raw charcoal underdrawings, thin translucent washes to establish mood, followed by tactile knife strokes that catch raking gallery light.',
    },
    {
      era: 'Present · Atelier Infinite',
      title: 'Spatial Storytelling & Immersive Worlds',
      summary:
        'Curated original series into four architectural wings—inviting visitors not merely to view a painting on a wall, but to step inside the atmosphere that created it.',
    },
  ],
};

export const ROOMS: Room[] = [
  {
    id: 'atrium',
    name: 'Atrium',
    wingCode: 'Wing I',
    subtitle: 'Threshold of Light & Stillness',
    description:
      'The sunlit central hall opening onto signature atmospheric works where twilight, autumn air, and distant horizons converge.',
    wallColor: '#faf8f4',
    floorTone: '#d6bc9c',
    ambientTint: 'rgba(244, 232, 212, 0.35)',
    mapPosition: { x: 8, y: 12, width: 38, height: 34, labelX: 27, labelY: 29 },
  },
  {
    id: 'coastal-nature',
    name: 'Coastal & Nature',
    wingCode: 'Wing II',
    subtitle: 'Water, Wind & Monsoon Rhythm',
    description:
      'Organic studies of tide lines, sea mist, and rain-washed courtyards painted with fluid glazes and mineral earth tones.',
    wallColor: '#f7f8f6',
    floorTone: '#d2baa0',
    ambientTint: 'rgba(208, 226, 228, 0.32)',
    mapPosition: { x: 54, y: 12, width: 38, height: 34, labelX: 73, labelY: 29 },
  },
  {
    id: 'nocturne-mood',
    name: 'Nocturne & Mood',
    wingCode: 'Wing III',
    subtitle: 'Ember, Shadow & Quiet Solitude',
    description:
      'Intimate low-light canvases exploring warm lantern glow, weathered timber, and the contemplative calm of late hours.',
    wallColor: '#f4f0ea',
    floorTone: '#c3a482',
    ambientTint: 'rgba(220, 196, 166, 0.32)',
    mapPosition: { x: 8, y: 56, width: 38, height: 34, labelX: 27, labelY: 73 },
  },
  {
    id: 'modernism',
    name: 'Modernism',
    wingCode: 'Wing IV',
    subtitle: 'Form, Rhythm & Chromatic Tension',
    description:
      'Bold architectural abstractions balancing raw geometric poise with expressive bursts of contemporary pigment.',
    wallColor: '#f9f8f6',
    floorTone: '#d8c3a8',
    ambientTint: 'rgba(225, 218, 210, 0.3)',
    mapPosition: { x: 54, y: 56, width: 38, height: 34, labelX: 73, labelY: 73 },
  },
];

export const ARTWORKS: Artwork[] = [
  {
    id: 'moonlight-beyond-the-autum',
    roomId: 'atrium',
    title: 'Moonlight beyond the autum',
    year: 2025,
    medium: 'Oil & Glaze on Stretched Linen',
    dimensions: '36 × 48 in (91 × 122 cm)',
    imageSrc: './artworks/moonlight-beyond-the-autum.svg',
    aspectRatio: 'landscape',
    worldTheme: 'autumn-moon',
    worldLabel: 'Autumn Moonlit Canopy',
    palette: ['#1e2738', '#c87f47', '#f0dfc4'],
    moodTags: ['autumn', 'moonlight', 'featured', 'serene', 'nocturnal', 'centerpiece'],
    featured: true,
    availability: 'available',
    priceLabel: 'Inquiry for Acquisition',
    story:
      'Conceived as the centerpiece of the Atrium, this painting captures the hushed threshold between late autumn and the first silver chill of winter. Beneath a luminous full moon, russet foliage dissolves into misty silhouettes, inviting the viewer to linger in the quiet space beyond the treeline.',
    inspiration:
      'Born from a midnight walk along a leaf-strewn ridge where the moonlight felt brighter than dusk. The contrast between warm, embers-like autumn leaves and cool lunar silver stayed vivid for weeks until it demanded a large-scale canvas.',
    process:
      'Built over seven patient sessions: an indigo-charcoal underpainting established the nocturnal depth, followed by translucent burnt-sienna washes and dry-brushed silver mist. The moon itself was left almost unpainted, letting the warm gesso ground radiate through delicate titanium-white glazes.',
  },
  {
    id: 'silent-horizons',
    roomId: 'atrium',
    title: 'Silent Horizons',
    year: 2024,
    medium: 'Acrylic & Cold Wax on Canvas',
    dimensions: '30 × 40 in (76 × 102 cm)',
    imageSrc: './artworks/silent-horizons.svg',
    aspectRatio: 'landscape',
    worldTheme: 'dawn',
    worldLabel: 'First Light Horizon',
    palette: ['#dce4e8', '#d7b89c', '#5b6b78'],
    moodTags: ['dawn', 'minimalist', 'calm', 'horizon', 'mist'],
    availability: 'available',
    priceLabel: 'Inquiry for Acquisition',
    story:
      'A meditation on stillness before the world wakes. Pale bands of slate, warm parchment, and rose mist meet along a barely whispered horizon line, leaving space for breath and reflection.',
    inspiration:
      'Inspired by the five minutes before sunrise over an open plain, when sky and earth share the same soft temperature and every distant edge loses its sharpness.',
    process:
      'Applied with wide architectural squeegees and palette knives in thin cold-wax layers, then softly sanded between coats to reveal ghostly undertones of warm ochre beneath cool morning grey.',
  },
  {
    id: 'tidal-whisper',
    roomId: 'coastal-nature',
    title: 'Tidal Whisper',
    year: 2025,
    medium: 'Oil on Belgian Linen',
    dimensions: '32 × 44 in (81 × 112 cm)',
    imageSrc: './artworks/tidal-whisper.svg',
    aspectRatio: 'landscape',
    worldTheme: 'beach',
    worldLabel: 'Sunset Coastal Shore',
    palette: ['#2c5968', '#e2a374', '#f3e5d0'],
    moodTags: ['beach', 'coastal', 'ocean', 'sunset', 'waves', 'nature'],
    featured: true,
    availability: 'available',
    priceLabel: 'Inquiry for Acquisition',
    story:
      'Gentle foam threads across wet sand as the tide exhales into a golden-apricot dusk. The painting balances the vastness of the open sea with the intimate, rhythmic hush of shallow water.',
    inspiration:
      'Sketched in charcoal right after an evening storm cleared along the coast. The low sun caught the sea spray in a brief copper haze that turned the shoreline into liquid glass.',
    process:
      'Started with fluid turpentine washes to mimic the natural pull of receding surf, then layered creamy impasto along the breaking wave crests using a flexible steel knife.',
  },
  {
    id: 'monsoon-courtyard',
    roomId: 'coastal-nature',
    title: 'Monsoon Courtyard',
    year: 2024,
    medium: 'Watercolor, Ink & Gouache on Cotton Paper',
    dimensions: '24 × 32 in (61 × 81 cm)',
    imageSrc: './artworks/monsoon-courtyard.svg',
    aspectRatio: 'portrait',
    worldTheme: 'monsoon',
    worldLabel: 'Rain-Washed Courtyard',
    palette: ['#2f4448', '#8ea39a', '#d89b5a'],
    moodTags: ['monsoon', 'rain', 'courtyard', 'nostalgia', 'water', 'nature'],
    availability: 'reserved',
    priceLabel: 'Reserved · Collector Hold',
    story:
      'Rain streaks down stone verandas while a single warm interior light spills across wet slate tiles. The piece evokes the scent of petrichor and the sheltering comfort of watching a downpour from indoors.',
    inspiration:
      'Drawn from childhood memories of monsoon afternoons—listening to steady rainfall drumming against courtyard stone while golden tungsten warmth glowed from inside the house.',
    process:
      'Painted wet-on-wet on heavyweight 600gsm cotton paper, letting mineral indigo and sage pigments bleed organically before anchoring the architecture with crisp gouache highlights and vertical rain incisions.',
  },
  {
    id: 'amber-solitude',
    roomId: 'nocturne-mood',
    title: 'Amber Solitude',
    year: 2025,
    medium: 'Oil on Wood Panel',
    dimensions: '24 × 30 in (61 × 76 cm)',
    imageSrc: './artworks/amber-solitude.svg',
    aspectRatio: 'portrait',
    worldTheme: 'lantern',
    worldLabel: 'Warm Lantern Nocturne',
    palette: ['#1a1615', '#c97b36', '#f2cf96'],
    moodTags: ['amber', 'nocturne', 'warmth', 'solitude', 'lantern', 'intimate'],
    availability: 'available',
    priceLabel: 'Inquiry for Acquisition',
    story:
      'In the deep quiet of night, a single amber glow carves softness out of velvet darkness. Rather than loneliness, the composition celebrates solitude as a place of warmth and creative renewal.',
    inspiration:
      'Sparked by a late-night studio session when the overhead lights failed and only a small warm desk lamp remained, turning familiar objects into chiaroscuro sculpture.',
    process:
      'Prepared on a smooth birch panel toned with raw umber. Multiple transparent quinacridone gold and Venetian red glazes were layered over charcoal shadows to achieve an inner, candlelit luminosity.',
  },
  {
    id: 'driftwood-dreams',
    roomId: 'nocturne-mood',
    title: 'Driftwood Dreams',
    year: 2024,
    medium: 'Mixed Media & Raw Pigment on Canvas',
    dimensions: '28 × 36 in (71 × 91 cm)',
    imageSrc: './artworks/driftwood-dreams.svg',
    aspectRatio: 'landscape',
    worldTheme: 'driftwood',
    worldLabel: 'Misty Driftwood Shore',
    palette: ['#3d3834', '#9c8a79', '#d9cfc3'],
    moodTags: ['driftwood', 'earthy', 'memory', 'texture', 'mood', 'quiet'],
    availability: 'private-collection',
    priceLabel: 'Private Collection',
    story:
      'Weathered timber grain and silver fog entwine in a tactile study of passage and endurance. Every ridge of pigment echoes salt-bleached wood shaped patiently by time and tide.',
    inspiration:
      'Inspired by collecting sun-silvered driftwood along an empty autumn cove—each piece felt like a sculpture carved by years of unseen ocean journeys.',
    process:
      'Mixed fine marble dust and raw umber pigment directly into acrylic medium, carving fine grain lines with wooden styluses before wiping back pale ash washes.',
  },
  {
    id: 'abstract-echoes',
    roomId: 'modernism',
    title: 'Abstract Echoes',
    year: 2025,
    medium: 'Acrylic, Charcoal & Linen Collage',
    dimensions: '36 × 36 in (91 × 91 cm)',
    imageSrc: './artworks/abstract-echoes.svg',
    aspectRatio: 'square',
    worldTheme: 'abstract',
    worldLabel: 'Architectural Echo Chamber',
    palette: ['#282523', '#c8a986', '#ece6dc'],
    moodTags: ['abstract', 'modernism', 'geometric', 'architectural', 'monochrome'],
    availability: 'available',
    priceLabel: 'Inquiry for Acquisition',
    story:
      'Interlocking architectural planes and gestural charcoal arcs reverberate across raw plaster tones. The canvas explores how silence and resonance coexist inside minimalist geometry.',
    inspiration:
      'Influenced by Brutalist concrete galleries where afternoon sun slices sharp diagonal triangles across quiet walls, turning shadow itself into a living sculpture.',
    process:
      'Constructed with hand-torn raw linen fragments adhered to primed canvas, unified with matte mineral washes and decisive vine-charcoal arcs sealed in archival varnish.',
  },
  {
    id: 'chromatic-pulse',
    roomId: 'modernism',
    title: 'Chromatic Pulse',
    year: 2025,
    medium: 'Oil & Impasto on Stretched Canvas',
    dimensions: '40 × 30 in (102 × 76 cm)',
    imageSrc: './artworks/chromatic-pulse.svg',
    aspectRatio: 'portrait',
    worldTheme: 'modernism',
    worldLabel: 'Kinetic Color Field',
    palette: ['#b94e36', '#284b63', '#e5be76'],
    moodTags: ['chromatic', 'modernism', 'vibrant', 'energy', 'color-field', 'impasto'],
    availability: 'available',
    priceLabel: 'Inquiry for Acquisition',
    story:
      'A kinetic dialogue of terracotta, cobalt, and sunlit ochre pulsing against a serene limestone field. It captures the exhilarating moment when a quiet idea accelerates into bold expression.',
    inspiration:
      'Sparked by listening to live percussive jazz in a sunlit loft—translating rhythm, syncopation, and brass warmth directly into high-contrast painterly blocks.',
    process:
      'Executed rapidly with broad hog-bristle brushes and heavy impasto knives to preserve raw kinetic energy, allowing deliberate margins of raw canvas to breathe between color planes.',
  },
];

export const ROOM_ORDER: RoomId[] = ROOMS.map((r) => r.id);

export function getRoomById(roomId: RoomId): Room {
  return ROOMS.find((room) => room.id === roomId) ?? ROOMS[0];
}

export function getArtworkById(artworkId: string): Artwork {
  return ARTWORKS.find((art) => art.id === artworkId) ?? ARTWORKS[0];
}

export function getArtworksByRoom(roomId: RoomId): Artwork[] {
  return ARTWORKS.filter((art) => art.roomId === roomId);
}

export function filterArtworks(query: string): Artwork[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return ARTWORKS;

  return ARTWORKS.filter((art) => {
    const room = getRoomById(art.roomId);
    return (
      art.title.toLowerCase().includes(normalized) ||
      room.name.toLowerCase().includes(normalized) ||
      art.worldTheme.toLowerCase().includes(normalized) ||
      art.worldLabel.toLowerCase().includes(normalized) ||
      art.medium.toLowerCase().includes(normalized) ||
      art.moodTags.some((tag) => tag.toLowerCase().includes(normalized))
    );
  });
}
