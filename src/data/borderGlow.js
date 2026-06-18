const GLOW_COLORS = ['#F59E0B', '#FB923C', '#F43F5E']

export const borderGlowCard = {
  edgeSensitivity: 30,
  glowColor: '45 85 72',
  backgroundColor: 'rgba(255, 255, 255, 0.84)',
  borderRadius: 12,
  glowRadius: 36,
  glowIntensity: 0.9,
  coneSpread: 25,
  animated: false,
  colors: GLOW_COLORS,
  fillOpacity: 0.32,
}

export const borderGlowPill = {
  ...borderGlowCard,
  borderRadius: 100,
  glowRadius: 28,
  glowIntensity: 0.75,
  fillOpacity: 0.28,
}

export const borderGlowCompact = {
  ...borderGlowCard,
  borderRadius: 6,
  glowRadius: 22,
  glowIntensity: 0.7,
  fillOpacity: 0.25,
}

export const borderGlowSidebar = {
  ...borderGlowCard,
  borderRadius: 0,
  glowRadius: 32,
  backgroundColor: 'rgba(255, 255, 255, 0.86)',
  fillOpacity: 0.3,
}

export const borderGlowModal = {
  ...borderGlowCard,
  borderRadius: 12,
  glowRadius: 44,
  glowIntensity: 1,
  backgroundColor: 'rgba(255, 255, 255, 0.94)',
  fillOpacity: 0.38,
}
