// Local tone playback. No native plugin in v1.
// Day-1 real-device gate: speaker routing, audible under mute switch, clickless loop.
let ctx = null
let rampTimer = null
export function playTone(file, { ramp = true, targetVolume = 1, onError = null } = {}) {
  stopTone()
  ctx = uni.createInnerAudioContext()
  // Register the error handler before setting src: on iOS, assigning src can
  // start loading immediately and an early MediaError must not be missed.
  ctx.onError((err) => {
    console.error('[TonePurge Audio] error', file, err)
    if (onError) onError(err)
  })
  ctx.onPlay(() => console.log('[TonePurge Audio] playing', file))
  ctx.loop = true
  // Do NOT assign obeyMuteSwitch here. In uni-app's App runtime that property
  // is read-only (getter only); assigning it in a strict-mode module throws
  // before play() is reached, which made the Clean button appear dead on
  // device. The App runtime defaults the audio session to 'playback', which
  // is what makes the tone audible with the mute switch on.
  try { ctx.sessionCategory = 'playback' } catch (e) {}
  ctx.volume = ramp ? 0.15 : targetVolume
  ctx.src = file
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
