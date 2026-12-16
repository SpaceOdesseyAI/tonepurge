import { PRODUCT_IDS } from './config.js'
import { clearExpiredPro, getProState, isPro, setPro } from './store.js'

// Built-in appleiap channel. Transaction product IDs live at
// transaction.payment.productid in uni-app's documented Transaction shape.
const DAY_MS = 86400000
const AUTO_RESTORE_INTERVAL_MS = 6 * 60 * 60 * 1000
const AUTO_RESTORE_KEY = 'tp_last_auto_restore_at'

let channel = null
let restorePromise = null
let purchasePromise = null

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

function formatPrice(product) {
  if (!product || product.price === undefined || product.price === null || product.price === '') return ''
  if (typeof product.price === 'string' && /[^\d.,\s-]/.test(product.price)) return product.price

  const amount = Number(product.price)
  if (!isFinite(amount)) return String(product.price)

  const local = String(product.pricelocal || '')
  const currencyMatch = local.match(/currency=([A-Z]{3})/i)
  const localeMatch = local.match(/^([a-z]{2,3})[_-]([A-Z]{2})/)
  const currency = currencyMatch ? currencyMatch[1].toUpperCase() : 'USD'
  const locale = localeMatch ? `${localeMatch[1]}-${localeMatch[2]}` : 'en-US'

  try {
    return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount)
  } catch (e) {
    return `${currency} ${amount.toFixed(2)}`
  }
}

export async function loadProducts() {
  const prices = { weekly: '—', yearly: '—', lifetime: '—' }
  const ch = await getChannel()
  if (!ch || !ch.requestProduct) return { prices, ready: false, missing: Object.keys(PRODUCT_IDS) }

  return new Promise((resolve) => {
    let settled = false
    const finish = (result) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      resolve(result)
    }
    const timer = setTimeout(() => {
      finish({ prices, ready: false, missing: Object.keys(PRODUCT_IDS).filter(k => prices[k] === '—') })
    }, 5000)

    ch.requestProduct(Object.values(PRODUCT_IDS), (res) => {
      ;(res || []).forEach(p => {
        const key = Object.keys(PRODUCT_IDS).find(k => PRODUCT_IDS[k] === p.productid)
        const formatted = formatPrice(p)
        if (key && formatted) prices[key] = formatted
      })
      const missing = Object.keys(PRODUCT_IDS).filter(k => prices[k] === '—')
      console.info('[TonePurge IAP] products', (res || []).map(p => ({
        productid: p.productid,
        price: p.price,
        pricelocal: p.pricelocal
      })))
      finish({ prices, ready: missing.length === 0, missing })
    }, () => finish({ prices, ready: false, missing: Object.keys(PRODUCT_IDS) }))
  })
}

// Backwards-compatible helper. The paywall uses loadProducts() so it can
// block checkout until Apple has returned all three localized prices.
export async function loadPrices() {
  const result = await loadProducts()
  return result.prices
}

function productIdOf(transaction) {
  if (!transaction) return ''
  const payment = transaction.payment || {}
  return payment.productid || payment.productId || transaction.productid || transaction.productId || ''
}

function parseTransactionDate(value) {
  if (value instanceof Date) return value.getTime()
  if (typeof value === 'number') return value < 100000000000 ? value * 1000 : value
  if (!value) return NaN

  const text = String(value).trim()
  const match = text.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):(\d{2})/)
  if (match) {
    // uni-app documents dates such as "2022-01-01 08:00:00" with no timezone.
    // Parse the components explicitly instead of relying on engine-specific
    // Date string parsing. Sandbox logs must confirm the timezone convention.
    return new Date(
      Number(match[1]), Number(match[2]) - 1, Number(match[3]),
      Number(match[4]), Number(match[5]), Number(match[6])
    ).getTime()
  }
  return new Date(text).getTime()
}

function expiryFor(plan, transactionTs, now) {
  if (plan === 'lifetime') return Infinity
  if (plan === 'weekly') return transactionTs + 7 * DAY_MS
  // Yearly starts with the configured 3-day trial. After that window, the
  // same transaction is treated as the converted yearly subscription. This
  // also lets a trial-ineligible yearly purchase extend on the first restore
  // after day 3 instead of remaining locked to the trial window.
  return transactionTs + (now - transactionTs <= 3 * DAY_MS ? 3 : 365) * DAY_MS
}

function validateTransaction(transaction, expectedPlan, allowRestoredState) {
  const productId = productIdOf(transaction)
  const plan = Object.keys(PRODUCT_IDS).find(k => PRODUCT_IDS[k] === productId)
  const state = transaction && transaction.transactionState
  const validStates = allowRestoredState ? ['1', '3'] : ['1']
  const ts = parseTransactionDate(transaction && transaction.transactionDate)
  const now = Date.now()

  const parsed = {
    transaction,
    productId,
    plan,
    state,
    ts,
    exp: plan ? expiryFor(plan, ts, now) : NaN,
    valid: false,
    reason: ''
  }

  if (!plan) parsed.reason = 'unknown-product'
  else if (expectedPlan && plan !== expectedPlan) parsed.reason = 'product-mismatch'
  else if (state !== undefined && state !== null && state !== '' && !validStates.includes(String(state))) parsed.reason = 'invalid-state'
  else if (!transaction.transactionIdentifier) parsed.reason = 'missing-transaction-id'
  else if (!transaction.transactionReceipt) parsed.reason = 'missing-receipt'
  else if (plan !== 'lifetime' && !isFinite(ts)) parsed.reason = 'missing-transaction-date'
  else if (plan !== 'lifetime' && ts > now + DAY_MS) parsed.reason = 'future-transaction-date'
  else parsed.valid = true

  console.info('[TonePurge IAP] transaction', {
    productId,
    plan: plan || '',
    transactionState: state,
    transactionDate: transaction && transaction.transactionDate,
    transactionIdentifier: transaction && transaction.transactionIdentifier,
    hasReceipt: !!(transaction && transaction.transactionReceipt),
    valid: parsed.valid,
    reason: parsed.reason
  })
  return parsed
}

function finishTransaction(ch, transaction) {
  if (!ch || !ch.finishTransaction) return Promise.resolve(false)
  return new Promise((resolve) => {
    let settled = false
    const done = (ok) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      resolve(ok)
    }
    const timer = setTimeout(() => done(false), 3000)
    try {
      ch.finishTransaction(transaction, () => done(true), () => done(false))
    } catch (e) {
      done(false)
    }
  })
}

export function purchase(plan) {
  if (purchasePromise) return purchasePromise
  if (!PRODUCT_IDS[plan]) return Promise.reject(new Error('Unknown product.'))

  purchasePromise = (async () => {
    const ch = await getChannel()
    if (!ch) throw new Error('Payments unavailable on this device.')

    return new Promise((resolve, reject) => {
      uni.requestPayment({
        provider: 'appleiap',
        orderInfo: {
          productid: PRODUCT_IDS[plan],
          // Required so the transaction is not auto-finished before the
          // client has validated it and written the entitlement.
          manualFinishTransaction: true
        },
        success: async (res) => {
          const parsed = validateTransaction(res, plan, false)
          if (!parsed.valid) {
            // Fail closed and do not finish: the unfinished transaction can
            // be retried through Restore Purchases after the cause is fixed.
            const err = new Error('Purchase verification failed. Please use Restore Purchases.')
            err.code = parsed.reason
            return reject(err)
          }

          const grantDays = plan === 'yearly' ? 3 : undefined
          setPro(true, plan, parsed.ts, grantDays)
          await finishTransaction(ch, res)
          resolve(res)
        },
        fail: (err) => reject(err)
      })
    })
  })()

  return purchasePromise.finally(() => { purchasePromise = null })
}

async function restoreOnce() {
  const ch = await getChannel()
  if (!ch || !ch.restoreCompletedTransactions) {
    const err = new Error('Restore unavailable on this device.')
    err.code = 'restore-unavailable'
    throw err
  }

  const transactions = await new Promise((resolve, reject) => {
    ch.restoreCompletedTransactions({ manualFinishTransaction: true }, resolve, reject)
  })

  const parsedTransactions = (transactions || []).map(t => validateTransaction(t, null, true))
  const processed = parsedTransactions.filter(t => t.valid)
  const ownedTransactions = processed.filter(t => t.exp > Date.now())
  const best = ownedTransactions.reduce((winner, item) => (!winner || item.exp > winner.exp ? item : winner), null)

  if (best) {
    const grantDays = best.plan === 'yearly' && Date.now() - best.ts <= 3 * DAY_MS ? 3 : undefined
    setPro(true, best.plan, best.ts, grantDays)
  } else {
    // A successful restore with no valid entitlement is not treated as an
    // authoritative account-wide revocation: uni-app describes this API as
    // returning paid, unfinished transactions. Retain an unexpired local
    // entitlement, but clear an already-expired subscription marker so
    // App.vue does not retry on every foreground.
    clearExpiredPro()
  }

  // Only finish known transactions that were successfully processed.
  // Unknown or invalid transactions stay unfinished for diagnosis/retry.
  await Promise.all(processed.map(t => finishTransaction(ch, t.transaction)))

  return {
    status: best ? 'owned' : 'none',
    owned: !!best,
    plan: best ? best.plan : '',
    transactionCount: parsedTransactions.length,
    processedCount: processed.length,
    invalidCount: parsedTransactions.length - processed.length
  }
}

export function restoreDetailed() {
  if (restorePromise) return restorePromise
  restorePromise = restoreOnce().finally(() => { restorePromise = null })
  return restorePromise
}

// Backwards-compatible boolean API. Errors still reject so callers can
// distinguish "restore failed" from "restore succeeded, nothing found".
export async function restore() {
  const result = await restoreDetailed()
  return result.owned
}

export async function restoreAuto() {
  if (purchasePromise || restorePromise) return { status: 'skipped', owned: isPro() }

  const state = getProState()
  if (!state.hasProMarker || isPro()) return { status: 'skipped', owned: isPro() }

  const now = Date.now()
  const lastAttempt = Number(uni.getStorageSync(AUTO_RESTORE_KEY) || 0)
  const expiryCrossedSinceLastAttempt = state.expiry > lastAttempt && state.expiry <= now
  if (lastAttempt && now - lastAttempt < AUTO_RESTORE_INTERVAL_MS && !expiryCrossedSinceLastAttempt) {
    return { status: 'throttled', owned: false }
  }

  uni.setStorageSync(AUTO_RESTORE_KEY, now)
  try {
    return await restoreDetailed()
  } catch (e) {
    // Automatic restore must never clear entitlement or interrupt the user.
    return { status: 'error', owned: false, error: e }
  }
}
