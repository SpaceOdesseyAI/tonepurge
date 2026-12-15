// Local tone playback. No native plugin in v1.
// Day-1 real-device gate: speaker routing, audible under mute switch, clickless loop.
let ctx = null
let rampTimer = null
export function playTone(file, { ramp = true, targetVolume = 1, onError = null } = {}) {
  stopTone()
  ctx = uni.createInnerAudioContext()
  ctx.src = file
  ctx.loop = true
  ctx.obeyMuteSwitch = false
  // iOS playback session category (verify on real device)
  if (ctx.sessionCategory !== undefined) ctx.sessionCategory = 'playback'
  ctx.volume = ramp ? 0.15 : targetVolume
  if (onError) ctx.onError(onError)
  ctx.play()
  ctx.volume = ramp ? 0.15 : targetVolume // some runtimes reset volume on play()
  if (ramp) {
    let v = 0.15
    rampTimer = setInterval(() => {
      v = Math.min(targetVolume, v + 0.085)
      if (ctx) ctx.volume = v
      if (v >= targetVolume) { clearInterval(rampTimer); rampTimer = null }
    }, 300)
  }
  return ctx
}
export function stopTone() {
  if (rampTimer) { clearInterval(rampTimer); rampTimer = null }
  if (ctx) { try { ctx.stop(); ctx.destroy() } catch (e) {} ctx = null }
}
export const isPlaying = () => !!ctx
