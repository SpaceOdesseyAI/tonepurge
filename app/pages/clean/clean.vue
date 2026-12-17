<template>
  <view class="page">
    <view class="head">
      <text class="title">Speaker Cleaner</text>
      <text class="sub">Water, dust or muffled sound? Pick a mode.</text>
    </view>
    <view class="hero">
      <view class="big-btn" :class="{ running }" @click="toggleMain">
        <text class="big-icon">{{ running ? '■' : '▶' }}</text>
        <text class="big-label">{{ running ? 'Stop' : 'Clean' }}</text>
      </view>
      <text class="status">{{ statusText }}</text>
      <text class="muted safety">Turn volume up. Stop if you hear distortion.</text>
    </view>
    <view v-for="m in modes" :key="m.id" class="card mode" :class="{ active: current && current.id === m.id }" @click="selectMode(m)">
      <text class="mode-icon">{{ m.icon }}</text>
      <view class="mode-main">
        <text class="mode-name">{{ m.name }}</text>
        <text class="muted">{{ m.desc }} · {{ m.seconds }}s</text>
      </view>
      <text v-if="m.pro && !pro" class="badge">PRO</text>
      <text v-else-if="m.id === 'water' && !pro && !freeDone" class="badge free">FREE</text>
    </view>
  </view>
</template>
<script>
import { MODES } from '../../common/config.js'
import { playTone, stopTone } from '../../common/audio.js'
import { isPro, freeUsed, markFreeUsed, resetFree, addHistory, getSettings } from '../../common/store.js'
export default {
  data() { return { modes: MODES, current: MODES[0], running: false, remain: 0, timer: null, pro: false, freeDone: false } },
  computed: {
    statusText() {
      if (this.running) return `${this.current.name} · ${this.remain}s left`
      if (!this.pro && this.freeDone && this.current.id === 'water') return 'Free session used — unlock Pro to clean again'
      return `${this.current.name} ready`
    }
  },
  onShow() { this.pro = isPro(); this.freeDone = freeUsed() },
  onHide() { this.stop(false) },
  methods: {
    selectMode(m) {
      if (this.running) return
      if (m.pro && !this.pro) return this.openPaywall(m.name)
      this.current = m
    },
    toggleMain() { this.running ? this.stop(true) : this.start() },
    start() {
      if (this.running) return
      const m = this.current
      if (!this.pro && m.id === 'water' && this.freeDone) return this.openPaywall('Water Eject')
      if (m.pro && !this.pro) return this.openPaywall(m.name)
      const s = getSettings()
      // Consume the free session at start, not on finish: stopping at 59s and
      // restarting must not grant unlimited free cleans.
      const isFreeSession = !this.pro && m.id === 'water' && !this.freeDone
      if (isFreeSession) { markFreeUsed(); this.freeDone = true }
      try {
        playTone(m.file, { ramp: s.ramp, onError: () => { if (isFreeSession) { resetFree(); this.freeDone = false } this.stop(false); uni.showToast({ title: 'Audio failed to start', icon: 'none' }) } })
      } catch (e) {
        console.error('[TonePurge Audio] start threw', e)
        if (isFreeSession) { resetFree(); this.freeDone = false }
        uni.showToast({ title: 'Audio failed to start', icon: 'none' })
        return
      }
      if (s.haptics) uni.vibrateLong()
      this.running = true; this.remain = m.seconds
      this.timer = setInterval(() => {
        this.remain--
        if (this.remain <= 0) this.finish()
      }, 1000)
    },
    finish() {
      const m = this.current
      this.stop(false)
      addHistory(m.name, m.seconds)
      if (!this.pro && m.id === 'water') {
        // Happy-moment trigger: right after the free clean works.
        uni.showModal({
          title: 'Hear the difference?',
          content: 'Your free water-eject session is done. Unlock every mode with a 3-day free trial — no charge today.',
          confirmText: 'Try Free',
          cancelText: 'Later',
          success: (r) => { if (r.confirm) this.openPaywall('after-free') }
        })
      } else {
        uni.showToast({ title: 'Done', icon: 'success' })
      }
    },
    stop(manual) {
      if (this.timer) { clearInterval(this.timer); this.timer = null }
      stopTone(); this.running = false
      if (manual && getSettings().haptics) uni.vibrateShort()
    },
    openPaywall(from) { uni.navigateTo({ url: '/pages/paywall/paywall?from=' + encodeURIComponent(from) }) }
  }
}
</script>
<style scoped>
.page { padding-bottom: 24px; }
.head { padding: 18px 20px 4px; }
.title { font-size: 28px; font-weight: 800; display: block; }
.sub { color: #8a8a93; font-size: 15px; }
.hero { display: flex; flex-direction: column; align-items: center; padding: 26px 0 10px; }
.big-btn { width: 190px; height: 190px; border-radius: 50%; background: linear-gradient(145deg,#e01336,#a30d26); display: flex; flex-direction: column; align-items: center; justify-content: center; box-shadow: 0 14px 34px rgba(200,16,46,.35); }
.big-btn.running { background: linear-gradient(145deg,#3a3a42,#16161a); }
.big-icon { color: #fff; font-size: 40px; }
.big-label { color: #fff; font-size: 22px; font-weight: 800; margin-top: 4px; }
.status { margin-top: 16px; font-size: 16px; font-weight: 600; }
.safety { margin-top: 4px; }
.mode { display: flex; align-items: center; }
.mode.active { border: 2px solid #c8102e; }
.mode-icon { font-size: 26px; margin-right: 14px; }
.mode-main { flex: 1; display: flex; flex-direction: column; }
.mode-name { font-size: 17px; font-weight: 700; }
.badge { background: #c8102e; color: #fff; font-size: 11px; font-weight: 800; padding: 3px 8px; border-radius: 8px; }
.badge.free { background: #1d9d55; }
</style>
