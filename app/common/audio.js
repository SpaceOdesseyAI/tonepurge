// Local tone playback. No native plugin in v1.
// Day-1 real-device gate: speaker routing, audible under mute switch, clickless loop.
let ctx = null
let rampTimer = null

function hasPlusAudio() {
  return typeof plus !== 'undefined' && plus.audio && typeof plus.audio.createPlayer === 'function' && plus.io
}

function resolveLocalSrc(file) {
  if (!file || /^(https?:|file:|blob:|data:|\/\/)/i.test(file)) return file
  // uni.createInnerAudioContext in the App runtime creates its native player
  // with an empty src and assigns src later, which fails on iOS with
  // MediaError -5 (IO错误). plus.audio works when the src is passed to
  // createPlayer() directly, so resolve local static paths ourselves.
  const root = plus.io.convertLocalFileSystemURL('_www').replace(/\/$/, '')
  const path = file.charAt(0) === '/' ? file : '/' + file
  return 'file://' + root + path
}

function startRamp(setVolume, handle, targetVolume) {
  if (handle.rampStarted) return
  handle.rampStarted = true
  let v = 0.15
  rampTimer = setInterval(() => {
    if (handle.stopped || ctx !== handle) return
    v = Math.min(targetVolume, v + 0.085)
    try {
      setVolume(v)
    } catch (e) {
      clearInterval(rampTimer)
      rampTimer = null
      return
    }
    if (v >= targetVolume) { clearInterval(rampTimer); rampTimer = null }
  }, 300)
}

export function playTone(file, { ramp = true, targetVolume = 1, onError = null } = {}) {
  stopTone()
  const handle = { stopped: false, stop: null }
  ctx = handle
  const startVolume = ramp ? 0.15 : targetVolume

  if (hasPlusAudio()) {
    const src = resolveLocalSrc(file)
    let player
    try {
      player = plus.audio.createPlayer({ src, loop: true, volume: startVolume, autoplay: false })
    } catch (e) {
      ctx = null
      throw e
    }
    handle.stop = () => {
      try { player.stop() } catch (e) {}
      try { if (player.close) player.close() } catch (e) {}
    }
    player.addEventListener('error', (ev) => {
      if (handle.stopped || ctx !== handle) return
      const payload = { errMsg: ev && ev.message ? String(ev.message) : 'MediaError', errCode: ev && ev.code }
      console.error('[TonePurge Audio] error', file, payload)
      if (onError) onError(payload)
    })
    player.addEventListener('play', () => {
      if (handle.stopped || ctx !== handle) return
      console.log('[TonePurge Audio] playing', file)
      if (ramp) startRamp((v) => player.setStyles({ volume: v }), handle, targetVolume)
    })
    try {
      if (typeof player.setSessionCategory === 'function') player.setSessionCategory('playback')
      player.play()
    } catch (e) {
      handle.stopped = true
      ctx = null
      try { if (player.close) player.close() } catch (e2) {}
      throw e
    }
    return handle
  }

  const player = uni.createInnerAudioContext()
  let started = false
  handle.stop = () => {
    try { player.stop(); player.destroy() } catch (e) {}
  }
  const startPlayback = () => {
    if (started || handle.stopped || ctx !== handle) return
    started = true
    player.play()
    player.volume = startVolume
    if (ramp) startRamp((v) => { player.volume = v }, handle, targetVolume)
  }
  // Register handlers before setting src: on iOS assigning src starts loading
  // immediately, and an early MediaError must not be missed.
  player.onError((err) => {
    if (handle.stopped || ctx !== handle) return
    console.error('[TonePurge Audio] error', file, err)
    if (onError) onError(err)
  })
  player.onPlay(() => console.log('[TonePurge Audio] playing', file))
  player.onCanplay(startPlayback)
  player.loop = true
  // Do NOT assign obeyMuteSwitch here. In uni-app's App runtime that property
  // is read-only (getter only); assigning it in a strict-mode module throws
  // before play() is reached. The App runtime defaults the audio session to
  // 'playback', which keeps the tone audible with the mute switch on.
  try { player.sessionCategory = 'playback' } catch (e) {}
  player.volume = startVolume
  player.src = file
  return handle
}

export function stopTone() {
  if (rampTimer) { clearInterval(rampTimer); rampTimer = null }
  if (ctx) {
    ctx.stopped = true
    try { if (ctx.stop) ctx.stop() } catch (e) {}
    ctx = null
  }
}

export const isPlaying = () => !!ctx
