<script>
import { stopTone } from './common/audio.js'
import { isPro } from './common/store.js'
import { restore } from './common/iap.js'
export default {
  onHide() { stopTone() },
  onShow() { if (!isPro() && uni.getStorageSync('tp_pro')) restore().catch(() => {}) },
  onLaunch() {
    if (!uni.getStorageSync('onboarded')) {
      setTimeout(() => uni.navigateTo({ url: '/pages/onboarding/onboarding' }), 50)
    }
  }
}
</script>
<style>
page { background: #f6f6f8; color: #16161a; font-family: -apple-system, 'SF Pro Text', Helvetica, Arial, sans-serif; }
.card { background: #fff; border-radius: 20px; padding: 20px; margin: 14px 16px; box-shadow: 0 2px 14px rgba(0,0,0,.05); }
.btn-primary { background: #c8102e; color: #fff; border-radius: 16px; font-size: 17px; font-weight: 700; padding: 15px 0; text-align: center; }
.muted { color: #8a8a93; font-size: 13px; }
</style>
