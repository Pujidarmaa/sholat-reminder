let audioCtx = null
let customBuffer = null
let activeSource = null

function getCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)()
  return audioCtx
}

const MELODIES = {
  gentle: [
    [523, 0, 0.4], [659, 0.5, 0.4], [784, 1.0, 0.45],
    [880, 1.55, 0.5], [784, 2.15, 0.3], [659, 2.55, 0.3], [523, 2.95, 0.7]
  ],
  cheerful: [
    [784, 0, 0.2], [880, 0.25, 0.2], [988, 0.5, 0.25],
    [1047, 0.8, 0.4], [988, 1.3, 0.2], [880, 1.55, 0.2],
    [784, 1.8, 0.2], [659, 2.1, 0.4], [784, 2.6, 0.5]
  ],
  soft: [
    [440, 0, 0.6], [440, 0.8, 0.4], [523, 1.4, 0.5],
    [587, 2.0, 0.5], [523, 2.65, 0.7]
  ],
  bell: [
    [830, 0, 0.8], [1108, 0.05, 0.6], [1661, 0.1, 0.4],
    [830, 1.2, 0.8], [1108, 1.25, 0.6], [1661, 1.3, 0.4],
    [830, 2.4, 1.0], [1108, 2.45, 0.8], [1661, 2.5, 0.6],
  ]
}

export function playMelody(key = 'gentle', vol = 0.8) {
  try {
    const ctx = getCtx()
    const notes = MELODIES[key] || MELODIES.gentle
    notes.forEach(([freq, start, dur]) => {
      const osc = ctx.createOscillator()
      const gainNode = ctx.createGain()
      osc.connect(gainNode)
      gainNode.connect(ctx.destination)
      osc.type = key === 'bell' ? 'sine' : 'triangle'
      osc.frequency.value = freq
      const t = ctx.currentTime + start
      gainNode.gain.setValueAtTime(0, t)
      gainNode.gain.linearRampToValueAtTime(vol * 0.35, t + 0.03)
      gainNode.gain.exponentialRampToValueAtTime(0.001, t + dur)
      osc.start(t)
      osc.stop(t + dur + 0.05)
    })
  } catch (e) {
    console.error('Audio error:', e)
  }
}

export async function loadCustomAudio(file) {
  const ctx = getCtx()
  const arrayBuffer = await file.arrayBuffer()
  customBuffer = await ctx.decodeAudioData(arrayBuffer)
  return true
}

export function playCustomAudio(vol = 0.8) {
  if (!customBuffer) return false
  try {
    const ctx = getCtx()
    if (activeSource) { try { activeSource.stop() } catch {} }
    const source = ctx.createBufferSource()
    const gainNode = ctx.createGain()
    source.buffer = customBuffer
    source.connect(gainNode)
    gainNode.connect(ctx.destination)
    gainNode.gain.value = vol
    source.start()
    activeSource = source
    return true
  } catch (e) {
    return false
  }
}

export function stopAudio() {
  try {
    if (activeSource) { activeSource.stop(); activeSource = null }
  } catch {}
}

export function hasCustomAudio() {
  return customBuffer !== null
}

export const MELODY_LABELS = {
  gentle:  'Gentle Bell',
  cheerful:'Cheerful Chime',
  soft:    'Soft Ping',
  bell:    'Deep Bell'
}
