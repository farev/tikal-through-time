import { state, clamp } from './time'
import { camera } from './world'
import * as T from 'three'
const loops = ['forest', 'plaza'].map((url) => new Audio('./' + url + '.mp3'))
loops.forEach((a) => {
  a.loop = true
  a.volume = 0
})
let ctx: AudioContext | undefined, pan: StereoPannerNode
export const sound = { on: false, nature: 0.65, people: 0.7, effects: 0.55 }
export function toggle() {
  if (!ctx) {
    ctx = new AudioContext()
    pan = ctx.createStereoPanner()
    pan.connect(ctx.destination)
    ctx.createMediaElementSource(loops[1]).connect(pan)
  }
  sound.on = !sound.on
  if (sound.on) {
    ctx.resume()
    loops.forEach((a) => a.play().catch(() => {}))
  } else loops.forEach((a) => a.pause())
}
let step = 0,
  effect = 0
function strike(freq: number, duration: number, volume: number, x = 0) {
  if (!ctx) return
  const time = ctx.currentTime,
    source = ctx.createBufferSource(),
    gain = ctx.createGain(),
    p = ctx.createStereoPanner()
  const buffer = ctx.createBuffer(
      1,
      Math.ceil(ctx.sampleRate * duration),
      ctx.sampleRate,
    ),
    data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = freq
  source.buffer = buffer
  p.pan.value = x
  source.connect(filter).connect(gain).connect(p).connect(ctx.destination)
  gain.gain.setValueAtTime(volume * sound.effects, time)
  gain.gain.exponentialRampToValueAtTime(0.0001, time + duration)
  source.start()
}
export function audio(s: ReturnType<typeof state>, t: number, moving: boolean) {
  if (!sound.on) return
  const dist = camera.position.length(),
    near = clamp(1 - dist / 95)
  const v = camera.getWorldDirection(new T.Vector3())
  pan.pan.value = clamp(
    (v.z * camera.position.x - v.x * camera.position.z) / 50,
    -1,
    1,
  )
  loops[0].volume = sound.nature * (0.77 - 0.4 * near * s.urban)
  loops[1].volume =
    sound.people * near * (s.people + s.park * 0.43 + s.workers * 0.24)
  if (t > step && moving) {
    strike(s.urban > 0.5 ? 860 : 290, 0.24, 0.44)
    step = t + 0.47
  }
  if (t > effect) {
    if (s.building + s.workers > 0.25) strike(2100, 0.22, 0.54 * near, 0.45)
    else if (s.park > 0.65) strike(3660, 0.09, 0.24 * near, -0.64)
    else if (s.people > 0.86) strike(107, 0.47, 0.89 * near, 0.3)
    effect = t + (s.park > 0.5 ? 6 : 0.68 + Math.random() * 0.7)
  }
}
