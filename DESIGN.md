# Design Brief

## Direction

**Monochrome Urban Streetwear** — Pure black background with white text and neon cyan accents, delivering the bold, high-contrast aesthetic of Rocher SNB's streetwear brand.

## Tone

Brutalist edge, no-nonsense energy, unapologetic contrast — the visual language of street culture and urban fashion.

## Differentiation

Neon cyan underlines on product names and price tags create an unforgettable streetwear marking that signals exclusivity and energy.

## Color Palette

| Token      | OKLCH       | Role                                        |
| ---------- | ----------- | ------------------------------------------- |
| background | 0.12 0 0    | Pure black, dark streetwear aesthetic       |
| foreground | 0.9 0 0     | Clean white text for maximum contrast       |
| card       | 0.16 0 0    | Slightly elevated from background for depth |
| primary    | 0.9 0 0     | White for interactive elements              |
| accent     | 0.7 0.2 190 | Neon cyan—bold, urban, energy-focused       |
| muted      | 0.2 0 0     | Dark grey for secondary hierarchy           |

## Typography

- Display: Space Grotesk — bold urban geometry, headlines and featured text
- Body: DM Sans — clean legibility, product descriptions and UI
- Scale: hero `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-4xl font-bold`, label `text-sm font-semibold uppercase tracking-widest`, body `text-base`

## Elevation & Depth

Sharp corners with minimal shadows; black card backgrounds lifted slightly from black background via subtle border and spacing for visual breathing room.

## Structural Zones

| Zone    | Background  | Border      | Notes                                    |
| ------- | ----------- | ----------- | ---------------------------------------- |
| Header  | bg-card     | border-b    | Neon underline on logo/nav links         |
| Content | bg-background | —          | Product cards in grid, black on black    |
| Footer  | bg-card     | border-t    | Alternates with header for symmetry      |

## Spacing & Rhythm

Compact density with breathing room between sections; 16px gaps between products, 32px section padding, micro-spacing 4–8px for internal card layout.

## Component Patterns

- Buttons: white (primary-foreground) with black text, neon cyan accent on hover
- Cards: `rounded-sm` (sharp), black background with subtle `border` separator, no shadow
- Badges: neon cyan with black text, reserved for "New", "Sale", trending markers

## Motion

- Entrance: minimal fade-in on product cards (150ms ease-out)
- Hover: `text-accent` underline appears on product names, smooth 200ms transition
- Decorative: none—let content and typography drive energy

## Constraints

- No gradients or blur effects—pure solids only
- Neon cyan appears only on accents, hover states, and price tags (max 15% of interface)
- Border-radius: 0–2px everywhere (sharp brutalist edges)
- No box-shadows; depth via borders and layering only

## Signature Detail

Neon cyan price tags with underline borders on product cards—an unmistakable streetwear mark that signals brand exclusivity.

