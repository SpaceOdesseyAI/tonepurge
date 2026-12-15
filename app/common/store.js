const K = { free: 'tp_free_used', pro: 'tp_pro', history: 'tp_history', settings: 'tp_settings', paywallSeen: 'tp_paywall_seen' }
export const isPro = () => !!uni.getStorageSync(K.pro)
export const setPro = (v) => uni.setStorageSync(K.pro, v ? 1 : '')
export const freeUsed = () => !!uni.getStorageSync(K.free)
export const markFreeUsed = () => uni.setStorageSync(K.free, 1)
export const getHistory = () => uni.getStorageSync(K.history) || []
export const addHistory = (mode, seconds) => {
  const h = getHistory(); h.unshift({ mode, seconds, at: Date.now() })
  uni.setStorageSync(K.history, h.slice(0, 100))
}
export const getSettings = () => Object.assign({ haptics: true, ramp: true }, uni.getStorageSync(K.settings) || {})
export const setSettings = (s) => uni.setStorageSync(K.settings, s)
export const paywallSeen = () => !!uni.getStorageSync(K.paywallSeen)
export const markPaywallSeen = () => uni.setStorageSync(K.paywallSeen, 1)
