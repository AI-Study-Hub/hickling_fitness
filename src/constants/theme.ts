/**
 * Design tokens for Intense: matte black and greys, minimal and modern, with a cool steel-grey accent. Dark-only.
 * Keep new UI on these tokens rather than hard-coding hex values. Sport colours live in `src/data/sports.ts`.
 */

export const Colors = {
  // Surfaces — matte, near-neutral blacks
  background: '#0A0A0B',
  backgroundAlt: '#0F1011',
  header: '#161719',
  surface: '#161719',
  surfacePressed: '#1E1F22',
  surfaceBorder: '#2A2B2F',
  separator: '#232427',
  tabBar: '#08090A',
  /** Rows of weeks that have already finished. */
  pastWeek: '#121315',

  // Text — off-white and greys
  text: '#ECEDEF',
  textMuted: '#9C9FA6',
  textSubtle: '#686B73',
  textOnLight: '#0A0A0B',

  // Accents
  light: '#E6E7EA',
  /** Steel grey: labels, checks, links, the wordmark dot. */
  accent: '#B8C2CE',
  /** Brand surface: the avatar, the coach badge. */
  brand: '#202124',
  /** Progress chart line — Strava-style orange. */
  chart: '#FC5A1E',
  danger: '#F2555A',
  marker: '#7E8189',
  handle: '#3C3E43',
  tabActive: '#ECEDEF',
  tabInactive: '#5E6168',
} as const;

/** The Intense mark: concentric octagons from matte black through greys to a silver core (outer → inner). */
export const BrandRings = ['#151517', '#202124', '#303136', '#C9CCD2'] as const;

/** Background gradient behind the Today screen body (top → bottom): a soft grey haze fading to black. */
export const TodayGradient = ['#232427', '#18191B', '#0F1011', '#0A0A0B'] as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 20,
  pill: 999,
} as const;

export const Type = {
  hero: { fontSize: 28, fontWeight: '700', letterSpacing: -0.4 },
  title: { fontSize: 20, fontWeight: '700', letterSpacing: -0.2 },
  heading: { fontSize: 18, fontWeight: '700' },
  body: { fontSize: 15, fontWeight: '400' },
  bodyBold: { fontSize: 15, fontWeight: '700' },
  label: { fontSize: 13, fontWeight: '500' },
  caps: { fontSize: 12, fontWeight: '600', letterSpacing: 0.6, textTransform: 'uppercase' },
} as const;
