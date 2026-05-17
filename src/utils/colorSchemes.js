export const COLOR_SCHEMES = {
  HEIGHT: 'height',
  RGB: 'rgb',
  SINGLE: 'single',
  INTENSITY: 'intensity'
}

export const COLOR_SCHEME_NAMES = {
  [COLOR_SCHEMES.HEIGHT]: '按高度着色',
  [COLOR_SCHEMES.RGB]: 'RGB 真彩色',
  [COLOR_SCHEMES.SINGLE]: '单色',
  [COLOR_SCHEMES.INTENSITY]: '按强度着色'
}

export function applyColorScheme(geometry, scheme, singleColor = '#ffffff') {
  const positions = geometry.attributes.position.array
  const count = positions.length / 3
  const colors = new Float32Array(count * 3)

  switch (scheme) {
    case COLOR_SCHEMES.HEIGHT:
      applyHeightColors(positions, colors)
      break

    case COLOR_SCHEMES.RGB:
      if (geometry.attributes.color) {
        return
      }
      applyDefaultColors(colors, singleColor)
      break

    case COLOR_SCHEMES.SINGLE:
      applyDefaultColors(colors, singleColor)
      break

    case COLOR_SCHEMES.INTENSITY:
      if (geometry.attributes.intensity) {
        applyIntensityColors(geometry.attributes.intensity.array, colors)
      } else {
        applyHeightColors(positions, colors)
      }
      break

    default:
      applyHeightColors(positions, colors)
  }

  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
}

function applyHeightColors(positions, colors) {
  let minZ = Infinity
  let maxZ = -Infinity

  for (let i = 0; i < positions.length; i += 3) {
    const z = positions[i + 2]
    minZ = Math.min(minZ, z)
    maxZ = Math.max(maxZ, z)
  }

  const range = maxZ - minZ || 1

  for (let i = 0; i < positions.length; i += 3) {
    const z = positions[i + 2]
    const t = (z - minZ) / range

    const r = Math.max(0, Math.min(1, 2 * t))
    const g = Math.max(0, Math.min(1, 2 * (1 - Math.abs(t - 0.5))))
    const b = Math.max(0, Math.min(1, 2 * (1 - t)))

    const colorIndex = (i / 3) * 3
    colors[colorIndex] = r
    colors[colorIndex + 1] = g
    colors[colorIndex + 2] = b
  }
}

function applyDefaultColors(colors, hexColor) {
  const color = new THREE.Color(hexColor)

  for (let i = 0; i < colors.length; i += 3) {
    colors[i] = color.r
    colors[i + 1] = color.g
    colors[i + 2] = color.b
  }
}

function applyIntensityColors(intensities, colors) {
  let minIntensity = Infinity
  let maxIntensity = -Infinity

  for (let i = 0; i < intensities.length; i++) {
    minIntensity = Math.min(minIntensity, intensities[i])
    maxIntensity = Math.max(maxIntensity, intensities[i])
  }

  const range = maxIntensity - minIntensity || 1

  for (let i = 0; i < intensities.length; i++) {
    const t = (intensities[i] - minIntensity) / range
    colors[i * 3] = t
    colors[i * 3 + 1] = t
    colors[i * 3 + 2] = t
  }
}

import * as THREE from 'three'
