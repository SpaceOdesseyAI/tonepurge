<template>
  <view class="page">
    <view class="card">
      <text class="h">{{ pro ? 'TonePurge Pro active' : 'Free plan' }}</text>
      <text class="muted">{{ pro ? 'Every mode unlocked. Thank you.' : 'One free water-eject session included.' }}</text>
      <view v-if="!pro" class="btn-primary upgrade" @click="openPaywall">Unlock Pro — 3-day free trial</view>
    </view>
    <view class="card">
      <view class="row"><text>Haptic feedback</text><switch :checked="settings.haptics" color="#c8102e" @change="toggle('haptics', $event)" /></view>
      <view class="row"><text>Guided volume ramp-up</text><switch :checked="settings.ramp" color="#c8102e" @change="toggle('ramp', $event)" /></view>
    </view>
    <view class="card">
      <view class="link" @click="restore"><text>Restore Purchases</text></view>
      <view class="link" @click="open(terms)"><text>Terms of Use</text></view>
      <view class="link" @click="open(privacy)"><text>Privacy Policy</text></view>
      <view class="link" @click="manage"><text>Manage Subscription</text></view>
    </view>
    <text class="muted foot">TonePurge helps eject water and clear dust. It cannot repair damaged hardware.</text>
  </view>
</template>
<script>
import { isPro, getSettings, setSettings } from '../../common/store.js'
import { restoreDetailed } from '../../common/iap.js'
import { TERMS_URL, PRIVACY_URL } from '../../common/config.js'
export default {
  data() { return { pro: false, restoring: false, settings: getSettings(), terms: TERMS_URL, privacy: PRIVACY_URL } },
  onShow() { this.pro = isPro() },
  methods: {
    toggle(key, e) { this.settings[key] = e.detail.value; setSettings(this.settings) },
    openPaywall() { uni.navigateTo({ url: '/pages/paywall/paywall?from=Settings' }) },
    open(url) { if (typeof plus !== 'undefined') plus.runtime.openURL(url); else uni.setClipboardData({ data: url }) },
    manage() { this.open('https://apps.apple.com/account/subscriptions') },
    async restore() {
      if (this.restoring) return
      this.restoring = true
      uni.showLoading({ title: 'Restoring…' })
      try {
        const result = await restoreDetailed(); this.pro = isPro()
        uni.showToast({ title: result.owned ? 'Pro restored' : 'No purchase found for this Apple ID', icon: 'none' })
      } catch (e) { uni.showToast({ title: 'Restore failed', icon: 'none' }) }
      uni.hideLoading()
      this.restoring = false
    }
  }
}
</script>
<style scoped>
.h { font-size: 19px; font-weight: 800; display: block; margin-bottom: 4px; }
.upgrade { margin-top: 16px; }
.row { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; font-size: 16px; }
.link { padding: 13px 0; font-size: 16px; border-bottom: 1px solid #f0f0f3; }
.foot { display: block; text-align: center; margin: 10px 30px; }
</style>
