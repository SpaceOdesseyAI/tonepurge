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
    setTimeout(() => resolve(prices), 5000)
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
        if (res && res.productid && res.productid !== PRODUCT_IDS[plan]) return reject(new Error('Product mismatch'))
        // Yearly starts with 3-day trial: grant trial window only, restore extends after conversion.
        setPro(true, plan, null, plan === 'yearly' ? 3 : undefined)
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
      // No backend receipt validation in v1: entitlement expiry is derived from the
      // latest transactionDate + plan period, so an expired subscription does not
      // restore Pro forever. 猫哥: verify transactionDate field name in sandbox.
      let best = null
      ;(res || []).forEach(t => {
        const plan = Object.keys(PRODUCT_IDS).find(k => PRODUCT_IDS[k] === t.productid)
        if (!plan) return
        const ts = t.transactionDate ? new Date(t.transactionDate).getTime() : NaN
        // Missing/invalid date: never treat an old subscription as new. Lifetime needs no date.
        if (plan !== 'lifetime' && !isFinite(ts)) return
        const exp = plan === 'lifetime' ? Infinity : ts + (plan === 'yearly' ? (Date.now() - ts <= 3 * 86400000 ? 3 : 365) : 7) * 86400000
        if (!best || exp > best.exp) best = { plan, ts, exp }
      })
      const owned = !!best && best.exp > Date.now()
      if (owned) setPro(true, best.plan, best.ts, best.plan === 'yearly' && Date.now() - best.ts <= 3 * 86400000 ? 3 : undefined)
      ;(res || []).forEach(t => { if (ch.finishTransaction) ch.finishTransaction(t, () => {}, () => {}) })
      resolve(owned)
    }, (err) => reject(err))
  })
}
