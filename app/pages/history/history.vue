<template>
  <view class="page">
    <view v-if="!items.length" class="card empty">
      <text class="h">No sessions yet</text>
      <text class="muted">Your cleaning history will appear here.</text>
    </view>
    <view v-for="(it, i) in items" :key="i" class="card row">
      <view class="main"><text class="name">{{ it.mode }}</text><text class="muted">{{ fmt(it.at) }}</text></view>
      <text class="secs">{{ it.seconds }}s</text>
    </view>
  </view>
</template>
<script>
import { getHistory } from '../../common/store.js'
export default {
  data() { return { items: [] } },
  onShow() { this.items = getHistory() },
  methods: { fmt(ts) { const d = new Date(ts); return d.toLocaleDateString() + ' ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) } }
}
</script>
<style scoped>
.h { font-size: 18px; font-weight: 700; display: block; margin-bottom: 4px; }
.row { display: flex; align-items: center; }
.main { flex: 1; display: flex; flex-direction: column; }
.name { font-weight: 700; font-size: 16px; }
.secs { font-weight: 700; color: #c8102e; }
</style>
