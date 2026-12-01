// ---------------------------------------------------------------------------
// Source: "Relighting Images with Three.js" by Dominik Fojcik (Codrops)
// https://github.com/DGFX/codrops-relightning-images  (MIT)
// Article: https://tympanus.net/codrops/?p=119000
// ---------------------------------------------------------------------------
import { depthSmoothing } from './effect/depth-map.js'
import { ambientLight, pointLight } from './effect/light.js'
import {
  uDetailScale,
  uDisplacementScale,
  uNormalScale,
} from './effect/nodes/normal.js'
import { uShadowIntensity, uShadowSoftness } from './effect/nodes/shadow.js'

const STORAGE_KEY = 'bg'
 
function configuredDefault() {
  try {
    const key = window.SITE && window.SITE.bgDefault
    if (key && key in DEMOS) return key
  } catch {
    /* fall through to the default */
  }
  return 'mother'
}

const DEMOS = {
  vase: {
    map: 'public/textures/vase.jpg',
    depth: 'public/textures/vase-depth.jpg',
    setUniforms() {
      depthSmoothing.percent = 0.9
      uDisplacementScale.value = 1.2
      uNormalScale.value = 1.1
      uDetailScale.value = 0.9
      uShadowIntensity.value = 0.65
      uShadowSoftness.value = 0.14
      pointLight.color.set('#ffd2a1')
      pointLight.intensity = 3.2
      pointLight.decay = 3.0
      pointLight.position.z = 0.9
      ambientLight.intensity = 0.05
    },
  },
  cat: {
    map: 'public/textures/cat.jpg',
    depth: 'public/textures/cat-depth.jpg',
    setUniforms() {
      depthSmoothing.percent = 0.7
      uDisplacementScale.value = 1.4
      uNormalScale.value = 1.1
      uDetailScale.value = 0.7
      uShadowIntensity.value = 0.5
      uShadowSoftness.value = 0.16
      pointLight.color.set('#fff0dd')
      pointLight.intensity = 3.6
      pointLight.decay = 3.1
      pointLight.position.z = 1.0
      ambientLight.intensity = 0.05
    },
  },
  mother: {
    map: 'public/textures/mother.jpg',
    depth: 'public/textures/mother-depth.jpg',
    setUniforms() {
      depthSmoothing.percent = 0.5
      uDisplacementScale.value = 1.9
      uNormalScale.value = 2.16
      uDetailScale.value = 0.7
      uShadowIntensity.value = 0.86
      uShadowSoftness.value = 0.152
      pointLight.color.set('#e7dcd0')
      pointLight.intensity = 5.2
      pointLight.decay = 3.8
      pointLight.position.z = 1.97
      ambientLight.intensity = 0.03
    },
  },
}

export function demoKeys() {
  return Object.keys(DEMOS)
}

export function currentDemoKey() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && saved in DEMOS) return saved
  } catch {
    /* storage blocked, fall through to the default */
  }
  return configuredDefault()
}

export function applyDemo(key) {
  const demo = DEMOS[key] ?? DEMOS[configuredDefault()]
  demo.setUniforms?.()
  try {
    localStorage.setItem(STORAGE_KEY, key)
  } catch {
    /* storage blocked, the choice just will not persist */
  }
  return demo
}

export function setupDemo() {
  return applyDemo(currentDemoKey())
}