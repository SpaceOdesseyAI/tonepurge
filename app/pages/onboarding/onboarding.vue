<template>
  <view class="page">
    <view class="step" v-if="step === 0">
      <text class="h">What's wrong with your speaker?</text>
      <view v-for="o in problems" :key="o.id" class="opt" :class="{ sel: problem === o.id }" @click="problem = o.id">
        <text class="opt-icon">{{ o.icon }}</text><text class="opt-t">{{ o.label }}</text>
      </view>
      <view class="btn-primary next" @click="step = 1">Continue</view>
    </view>
    <view class="step" v-else>
      <text class="h">{{ planTitle }}</text>
      <text class="muted body">{{ planBody }}</text>
      <view class="card plan">
        <text class="plan-row">1 · Free water-eject session now</text>
        <text class="plan-row">2 · Dust &amp; deep-clean modes for what's left</text>
        <text class="plan-row">3 · Stereo test to confirm both speakers</text>
      </view>
      <view class="btn-primary next" @click="finish">Build my cleaning plan</view>
    </view>
  </view>
</template>
<script>
export default {
  data() {
    return {
      step: 0, problem: 'water',
      problems: [
        { id: 'water', icon: '💧', label: 'Water got in — sound is muffled' },
        { id: 'dust', icon: '✨', label: 'Dust and lint buildup' },
        { id: 'quiet', icon: '🔉', label: 'Volume dropped / one side quieter' },
        { id: 'check', icon: '🎧', label: 'Just checking my speakers' }
      ]
    }
  },
  computed: {
    planTitle() { return { water: 'We will eject the water first.', dust: 'We will clear the grille step by step.', quiet: 'We will clean, then test each side.', check: 'We will run a full speaker check.' }[this.problem] },
    planBody() { return 'Precision-tuned frequencies for each job — not one generic tone. Your first water-eject session is free.' }
  },
  methods: {
    finish() {
      uni.setStorageSync('onboarded', 1)
      uni.setStorageSync('tp_problem', this.problem)
      uni.redirectTo({ url: '/pages/paywall/paywall?from=onboarding' })
    }
  }
}
</script>
<style scoped>
.page { padding: 70px 20px 30px; }
.h { font-size: 27px; font-weight: 800; display: block; margin-bottom: 22px; line-height: 1.25; }
.opt { background: #fff; border-radius: 16px; padding: 18px; margin-bottom: 12px; display: flex; align-items: center; border: 2px solid transparent; }
.opt.sel { border-color: #c8102e; }
.opt-icon { font-size: 24px; margin-right: 14px; }
.opt-t { font-size: 16px; font-weight: 600; }
.next { margin-top: 22px; }
.body { font-size: 15px; line-height: 1.5; }
.plan { margin: 20px 0 0; }
.plan-row { display: block; padding: 7px 0; font-size: 16px; font-weight: 600; }
</style>
