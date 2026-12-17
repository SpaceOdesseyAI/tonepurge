<template>
  <view class="page">
    <view class="card">
      <text class="h">Stereo Channel Test</text>
      <text class="muted">After cleaning, check each speaker. Sound should come from one side only.</text>
      <view class="row">
        <view class="chan" :class="{ on: playing === 'left' }" @click="play('left')"><text class="chan-l">L</text><text>Left</text></view>
        <view class="chan" :class="{ on: playing === 'right' }" @click="play('right')"><text class="chan-l">R</text><text>Right</text></view>
      </view>
      <view v-if="playing" class="btn-primary" @click="stop">Stop</view>
      <text v-if="!pro" class="muted lock-note">Stereo Test is a Pro feature.</text>
    </view>
  </view>
</template>
<script>
import { playTone, stopTone } from '../../common/audio.js'
import { isPro } from '../../common/store.js'
export default {
  data() { return { playing: '', pro: false } },
  onShow() { this.pro = isPro() },
  onHide() { this.stop() },
  methods: {
    play(side) {
      if (!this.pro) return uni.navigateTo({ url: '/pages/paywall/paywall?from=Stereo%20Test' })
      this.playing = side
      try {
        playTone('/static/audio/' + side + '.wav', { ramp: false, targetVolume: 0.8, onError: () => { this.playing = ''; uni.showToast({ title: 'Audio failed to start', icon: 'none' }) } })
      } catch (e) {
        console.error('[TonePurge Audio] start threw', e)
        this.playing = ''
        uni.showToast({ title: 'Audio failed to start', icon: 'none' })
      }
    },
    stop() { stopTone(); this.playing = '' }
  }
}
</script>
<style scoped>
.h { font-size: 20px; font-weight: 800; display: block; margin-bottom: 6px; }
.row { display: flex; gap: 14px; margin: 20px 0; }
.chan { flex: 1; background: #f6f6f8; border-radius: 18px; padding: 26px 0; display: flex; flex-direction: column; align-items: center; }
.chan.on { background: #c8102e; color: #fff; }
.chan-l { font-size: 34px; font-weight: 800; }
.lock-note { display: block; text-align: center; margin-top: 14px; }
</style>
