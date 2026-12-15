import { PRODUCT_IDS, FALLBACK_PRICES } from './config.js'
import { setPro } from './store.js'
// Built-in appleiap channel. Verify API surface against HBuilderX version on Day-1 gate.
let channel = null
export function getChannel() {
  return new Promise((resolve) => {
    if (channel) return resolve(channel)
    uni.getProvider({
      service: 'payment',
      success: (res) => {
        channel = (res.providers || []).find(p => p.id === 'appleiap') || null
        resolve(channel)
      },
      fail: () => resolve(null)
    })
  })
}
export async function loadPrices() {
  const prices = { ...FALLBACK_PRICES }
  const ch = await getChannel()
  if (!ch || !ch.requestProduct) return prices
  return new Promise((resolve) => {
    ch.requestProduct(Object.values(PRODUCT_IDS), (res) => {
      ;(res || []).forEach(p => {
        const key = Object.keys(PRODUCT_IDS).find(k => PRODUCT_IDS[k] === p.productid)
        if (key && p.price) prices[key] = p.price
      })
      resolve(prices)
    }, () => resolve(prices))
  })
}
export async function purchase(plan) {
  const ch = await getChannel()
  if (!ch) throw new Error('Payments unavailable on this device.')
  return new Promise((resolve, reject) => {
    uni.requestPayment({
      provider: 'appleiap',
      orderInfo: { productid: PRODUCT_IDS[plan] },
      success: (res) => {
        setPro(true)
        // Manual finish so the transaction does not redeliver forever.
        if (ch.finishTransaction) ch.finishTransaction(res, () => {}, () => {})
        resolve(res)
      },
      fail: (err) => reject(err)
    })
  })
}
export async function restore() {
  const ch = await getChannel()
  if (!ch || !ch.restoreCompletedTransactions) throw new Error('Restore unavailable on this device.')
  return new Promise((resolve, reject) => {
    ch.restoreCompletedTransactions({ manualFinishTransaction: true }, (res) => {
      const owned = (res || []).some(t => Object.values(PRODUCT_IDS).includes(t.productid))
      if (owned) setPro(true)
      ;(res || []).forEach(t => { if (ch.finishTransaction) ch.finishTransaction(t, () => {}, () => {}) })
      resolve(owned)
    }, (err) => reject(err))
  })
}
