<template>
  <view class="page">
    <view class="close" @click="close">✕</view>
    <text class="eyebrow">TONEPURGE PRO</text>
    <text class="h">{{ headline }}</text>
    <text class="sub">You get what you pay for. Built like a tool, not a toy.</text>

    <view class="compare card">
      <view class="cmp-head"><text></text><text class="cmp-col">Free</text><text class="cmp-col pro-col">Pro</text></view>
      <view v-for="r in rows" :key="r.label" class="cmp-row">
        <text class="cmp-label">{{ r.label }}</text>
        <text class="cmp-col">{{ r.free ? '✓' : '—' }}</text>
        <text class="cmp-col pro-col">✓</text>
      </view>
    </view>

    <view class="timeline" v-if="plan === 'yearly'">
      <view class="tl"><text class="tl-dot">●</text><text class="tl-t">Today</text><text class="muted">Full access, $0</text></view>
      <view class="tl"><text class="tl-dot">●</text><text class="tl-t">Day 2</text><text class="muted">Trial still active, full access</text></view>
      <view class="tl"><text class="tl-dot">●</text><text class="tl-t">Day 3</text><text class="muted">Billing starts, cancel anytime before</text></view>
    </view>

    <view class="plan yearly" :class="{ sel: plan === 'yearly' }" @click="plan = 'yearly'">
      <text class="badge">BEST VALUE</text>
      <view class="plan-main">
        <text class="plan-name">Yearly</text>
        <text class="plan-price">{{ prices.yearly }}<text class="per">/year</text></text>
      </view>
      <text class="plan-note">3-day free trial · unlimited use</text>
    </view>
    <view class="plan" :class="{ sel: plan === 'lifetime' }" @click="plan = 'lifetime'">
      <view class="plan-main">
        <text class="plan-name">Lifetime</text>
        <text class="plan-price">{{ prices.lifetime }}<text class="per"> once</text></text>
      </view>
      <text class="plan-note">One-time purchase. No subscription, ever.</text>
    </view>
    <view class="plan" :class="{ sel: plan === 'weekly' }" @click="plan = 'weekly'">
      <view class="plan-main">
        <text class="plan-name">Weekly</text>
        <text class="plan-price">{{ prices.weekly }}<text class="per">/week</text></text>
      </view>
      <text class="plan-note">Flexible, billed weekly.</text>
    </view>

    <view class="btn-primary cta" @click="buy">{{ ctaText }}</view>
    <text class="muted cta-note">{{ ctaNote }}</text>

    <view class="legal">
      <text class="legal-t" v-if="productsReady">
        Yearly plan includes a 3-day free trial, then {{ prices.yearly }}/year. Weekly plan is {{ prices.weekly }}/week with no trial.
        Subscriptions auto-renew unless cancelled at least 24 hours before the trial or current period ends.
        Manage or cancel anytime in iPhone Settings &gt; your name &gt; Subscriptions. Payment is charged to your Apple ID.
        Lifetime is a one-time purchase, not a subscription.
      </text>
      <text class="legal-t" v-else>
        Prices are loaded from the App Store before purchase. Yearly includes a 3-day free trial.
        Subscriptions auto-renew unless cancelled at least 24 hours before the trial or current period ends.
        Manage or cancel anytime in iPhone Settings &gt; your name &gt; Subscriptions. Payment is charged to your Apple ID.
        Lifetime is a one-time purchase, not a subscription.
      </text>
      <view class="legal-links">
        <text class="link" @click="restore">Restore Purchases</text>
        <text class="link" @click="open(terms)">Terms of Use</text>
        <text class="link" @click="open(privacy)">Privacy Policy</text>
      </view>
    </view>
  </view>
</template>
<script>
import { loadProducts, purchase, restoreDetailed } from '../../common/iap.js'
import { TERMS_URL, PRIVACY_URL } from '../../common/config.js'
import { paywallSeen, markPaywallSeen } from '../../common/store.js'
export default {
  data() {
    return {
      plan: 'yearly', busy: false, productsReady: false, productsLoading: true, prices: { weekly: '—', yearly: '—', lifetime: '—' }, from: '', terms: TERMS_URL, privacy: PRIVACY_URL,
      rows: [
        { label: 'Water Eject (165 Hz)', free: true },
        { label: 'Dust Clean mode', free: false },
        { label: 'Deep Clean mode', free: false },
        { label: 'Frequency Sweep 20 Hz–20 kHz', free: false },
        { label: 'Stereo channel test', free: false },
        { label: 'Unlimited sessions', free: false }
      ]
    }
  },
  computed: {
    headline() {
      if (this.from === 'after-free') return 'That worked. Unlock every mode.'
      if (this.from && this.from !== 'onboarding' && this.from !== 'Settings') return `Unlock ${this.from} and every mode.`
      return 'Clean like a pro, every time.'
    },
    ctaText() {
      if (this.productsLoading) return 'Loading App Store prices…'
      if (!this.productsReady) return 'Prices unavailable — tap to retry'
      if (this.plan === 'yearly') return 'Start 3-Day Free Trial'
      if (this.plan === 'lifetime') return `Get Lifetime — ${this.prices.lifetime}`
      return `Subscribe — ${this.prices.weekly}/week`
    },
    ctaNote() {
      if (!this.productsReady) return 'Checkout opens only after Apple returns all three prices.'
      if (this.plan === 'yearly') return 'No charge today. Cancel anytime before day 3.'
      if (this.plan === 'lifetime') return 'Pay once, yours forever. No auto-renewal.'
      return 'Auto-renews weekly. Cancel anytime in Settings.'
    }
  },
  async onLoad(q) {
    this.from = decodeURIComponent(q.from || '')
    await this.refreshProducts()
  },
  methods: {
    async refreshProducts() {
      this.productsLoading = true
      try {
        const result = await loadProducts()
        this.prices = result.prices
        this.productsReady = result.ready
        return result.ready
      } finally {
        this.productsLoading = false
      }
    },
    async buy() {
      if (this.busy) return
      this.busy = true
      try {
        if (!this.productsReady && !(await this.refreshProducts())) {
          uni.showToast({ title: 'App Store prices unavailable', icon: 'none' })
          return
        }
        uni.showLoading({ title: 'Processing…' })
        await purchase(this.plan)
        uni.hideLoading()
        uni.showToast({ title: 'Welcome to Pro', icon: 'success' })
        setTimeout(() => this.exit(), 600)
      } catch (e) {
        uni.hideLoading()
        if (e && e.code) uni.showToast({ title: 'Verification failed — use Restore', icon: 'none' })
        else if (!(e && e.errMsg && /cancel/i.test(e.errMsg))) uni.showToast({ title: 'Purchase failed', icon: 'none' })
      } finally { this.busy = false }
    },
    async restore() {
      if (this.busy) return
      this.busy = true
      uni.showLoading({ title: 'Restoring…' })
      try {
        const result = await restoreDetailed()
        uni.hideLoading()
        if (result.owned) { uni.showToast({ title: 'Pro restored', icon: 'success' }); setTimeout(() => this.exit(), 600) }
        else uni.showToast({ title: 'No purchase found for this Apple ID', icon: 'none' })
      } catch (e) { uni.hideLoading(); uni.showToast({ title: 'Restore failed', icon: 'none' }) } finally { this.busy = false }
    },
    open(url) { if (typeof plus !== 'undefined') plus.runtime.openURL(url); else uni.setClipboardData({ data: url }) },
    close() {
      // First-close retention. NOTE: an extended 7-day trial offer must be configured
      // in App Store Connect (introductory/promotional offer) before copy may promise it.
      // Until ASO confirms that configuration, this sheet only re-states the real 3-day trial.
      if (!paywallSeen()) {
        markPaywallSeen()
        uni.showModal({
          title: 'Before you go',
          content: 'Your 3-day free trial gives full, unlimited access to every mode. No charge today, cancel anytime before day 3.',
          confirmText: 'Start Free Trial',
          cancelText: 'No thanks',
          success: (r) => { if (r.confirm) { this.plan = 'yearly'; this.buy() } else this.exit() }
        })
      } else this.exit()
    },
    exit() {
      const pages = getCurrentPages()
      if (pages.length > 1) uni.navigateBack()
      else uni.switchTab({ url: '/pages/clean/clean' })
    }
  }
}
</script>
<style scoped>
.page { padding: 54px 18px 30px; position: relative; }
.close { position: absolute; top: 48px; right: 18px; width: 32px; height: 32px; border-radius: 50%; background: #ececf0; text-align: center; line-height: 32px; color: #55555e; font-size: 15px; }
.eyebrow { color: #c8102e; font-weight: 800; letter-spacing: 2px; font-size: 12px; }
.h { font-size: 29px; font-weight: 800; display: block; margin: 8px 40px 6px 0; line-height: 1.2; }
.sub { color: #8a8a93; font-size: 15px; }
.compare { margin: 20px 0 6px; }
.cmp-head, .cmp-row { display: flex; align-items: center; padding: 7px 0; }
.cmp-label { flex: 1; font-size: 15px; }
.cmp-col { width: 52px; text-align: center; color: #b9b9c2; font-weight: 700; }
.pro-col { color: #c8102e; }
.timeline { display: flex; margin: 16px 4px 20px; }
.tl { flex: 1; display: flex; flex-direction: column; }
.tl-dot { color: #c8102e; font-size: 12px; }
.tl-t { font-weight: 800; font-size: 14px; margin: 3px 0; }
.plan { background: #fff; border: 2px solid #ececf0; border-radius: 18px; padding: 16px 18px; margin-bottom: 12px; position: relative; }
.plan.sel { border-color: #c8102e; }
.plan.yearly { padding: 22px 18px; }
.badge { position: absolute; top: -11px; right: 16px; background: #c8102e; color: #fff; font-size: 11px; font-weight: 800; padding: 4px 10px; border-radius: 9px; }
.plan-main { display: flex; justify-content: space-between; align-items: baseline; }
.plan-name { font-size: 18px; font-weight: 800; }
.plan-price { font-size: 22px; font-weight: 800; }
.per { font-size: 13px; color: #8a8a93; font-weight: 600; }
.plan-note { color: #8a8a93; font-size: 13px; display: block; margin-top: 4px; }
.cta { margin-top: 8px; font-size: 18px; padding: 17px 0; }
.cta-note { display: block; text-align: center; margin-top: 9px; }
.legal { margin-top: 22px; }
.legal-t { color: #a3a3ad; font-size: 11px; line-height: 1.55; }
.legal-links { display: flex; justify-content: center; gap: 22px; margin-top: 14px; }
.link { color: #8a8a93; font-size: 13px; text-decoration: underline; }
</style>
