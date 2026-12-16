const K = { free: 'tp_free_used', pro: 'tp_pro', proExpiry: 'tp_pro_expiry', proPlan: 'tp_pro_plan', history: 'tp_history', settings: 'tp_settings', paywallSeen: 'tp_paywall_seen' }
const PERIOD_DAYS = { weekly: 7, yearly: 365 }
export const isPro = () => {
  if (!uni.getStorageSync(K.pro)) return false
  if (uni.getStorageSync(K.proPlan) === 'lifetime') return true // only lifetime has no expiry
  const exp = Number(uni.getStorageSync(K.proExpiry) || 0)
  return exp > Date.now() // subscription with missing/invalid expiry = not entitled
}
// plan: 'weekly' | 'yearly' | 'lifetime'; fromTs: transaction time (ms) when known (restore).
export const setPro = (v, plan, fromTs, grantDays) => {
  if (!v) { uni.setStorageSync(K.pro, ''); uni.setStorageSync(K.proExpiry, ''); uni.setStorageSync(K.proPlan, ''); return }
  uni.setStorageSync(K.pro, 1)
  if (plan) uni.setStorageSync(K.proPlan, plan)
  if (plan === 'lifetime') uni.setStorageSync(K.proExpiry, '')
  else if (PERIOD_DAYS[plan]) { const cur = Number(uni.getStorageSync(K.proExpiry) || 0); const next = (fromTs || Date.now()) + (grantDays || PERIOD_DAYS[plan]) * 86400000; uni.setStorageSync(K.proExpiry, Math.max(cur, next)) }
}
export const getProState = () => ({
  hasProMarker: !!uni.getStorageSync(K.pro),
  plan: uni.getStorageSync(K.proPlan) || '',
  expiry: Number(uni.getStorageSync(K.proExpiry) || 0)
})
export const clearExpiredPro = () => {
  const state = getProState()
  if (!state.hasProMarker || state.plan === 'lifetime') return false
  if (state.expiry > Date.now()) return false
  setPro(false)
  return true
}
export const freeUsed = () => !!uni.getStorageSync(K.free)
export const markFreeUsed = () => uni.setStorageSync(K.free, 1)
export const resetFree = () => uni.setStorageSync(K.free, '')
export const getHistory = () => uni.getStorageSync(K.history) || []
export const addHistory = (mode, seconds) => {
  const h = getHistory(); h.unshift({ mode, seconds, at: Date.now() })
  uni.setStorageSync(K.history, h.slice(0, 100))
}
export const getSettings = () => Object.assign({ haptics: true, ramp: true }, uni.getStorageSync(K.settings) || {})
export const setSettings = (s) => uni.setStorageSync(K.settings, s)
export const paywallSeen = () => !!uni.getStorageSync(K.paywallSeen)
export const markPaywallSeen = () => uni.setStorageSync(K.paywallSeen, 1)
