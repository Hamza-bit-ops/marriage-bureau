/** Shared MUI `sx` for marketing/static pages — responsive spacing and matching surfaces. */

export const staticHeroPaperSx = {
  borderRadius: { xs: 2, md: 3 },
  overflow: 'hidden',
  background: 'linear-gradient(120deg, rgba(124,58,237,0.22), rgba(14,165,233,0.15))',
  border: '1px solid rgba(255,255,255,0.08)',
};

export const staticHeroPaddingSx = {
  p: { xs: 2.5, sm: 3, md: 4 },
};

export const staticHeroTitleSx = {
  fontWeight: 700,
  fontSize: { xs: '1.75rem', sm: '2.125rem', md: '2.75rem' },
  lineHeight: { xs: 1.2, md: 1.15 },
};

export const staticHeroSubtitleSx = {
  color: 'rgba(226, 232, 240, 0.92)',
  fontSize: { xs: '0.9375rem', sm: '1rem' },
  lineHeight: 1.65,
  maxWidth: '48rem',
  mt: { xs: 1, md: 1.5 },
};

export const staticSurfacePaperSx = {
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 3,
};

export const staticInteractiveCardSx = {
  ...staticSurfacePaperSx,
  height: '100%',
  transition: 'border-color 0.2s ease, transform 0.2s ease',
  '&:hover': {
    borderColor: 'rgba(192,132,252,0.35)',
    transform: 'translateY(-2px)',
  },
};

export const staticLegalPaperSx = {
  ...staticSurfacePaperSx,
  borderRadius: { xs: 2, md: 3 },
};
