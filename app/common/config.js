// Product IDs final (2026-12-16). Terms/privacy URLs still placeholders until web pages deploy.
export const BUNDLE_ID = 'com.yuchetech.tonepurge' // TODO: replace in manifest.json too
export const PRODUCT_IDS = {
  weekly: 'tonepurge.pro.weekly2',
  yearly: 'tonepurge.pro.yearly2',
  lifetime: 'tonepurge.pro.lifetime'
}
// Fallback display prices (store prices from requestProduct override these).
export const FALLBACK_PRICES = { weekly: '$4.99', yearly: '$19.99', lifetime: '$34.99' }
// TODO: replace with deployed public URLs (repo web-pages/).
export const TERMS_URL = 'https://example.com/tonepurge/terms'
export const PRIVACY_URL = 'https://example.com/tonepurge/privacy'
export const MODES = [
  { id: 'water', name: 'Water Eject', desc: '165 Hz guided eject', file: '/static/audio/water-165.wav', seconds: 60, pro: false, icon: '💧' },
  { id: 'dust', name: 'Dust Clean', desc: '240–400 Hz dust sweep', file: '/static/audio/dust.wav', seconds: 45, pro: true, icon: '✨' },
  { id: 'deep', name: 'Deep Clean', desc: '120–1200 Hz deep sweep', file: '/static/audio/deep.wav', seconds: 90, pro: true, icon: '🔊' },
  { id: 'sweep', name: 'Frequency Sweep', desc: '20 Hz – 20 kHz full range', file: '/static/audio/sweep.wav', seconds: 60, pro: true, icon: '〰️' }
]
