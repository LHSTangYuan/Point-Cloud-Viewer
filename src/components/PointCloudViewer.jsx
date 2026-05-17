import { useRef, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

function PointCloud({ data, pointSize = 0.05, colorScheme }) {
  const pointsRef = useRef()

  useEffect(() => {
    if (pointsRef.current && data) {
      const geometry = data.geometry

      if (!geometry.attributes.color && colorScheme !== 'rgb') {
        const positions = geometry.attributes.position.array
        const colors = new Float32Array(positions.length)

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

          const colorIndex = i
          colors[colorIndex] = Math.max(0, Math.min(1, 2 * t))
          colors[colorIndex + 1] = Math.max(0, Math.min(1, 2 * (1 - Math.abs(t - 0.5))))
          colors[colorIndex + 2] = Math.max(0, Math.min(1, 2 * (1 - t)))
        }

        geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
      }

      const center = data.boundingBox.center
      geometry.translate(-center[0], -center[1], -center[2])

      const maxSize = Math.max(...data.boundingBox.size)
      const scale = 2 / maxSize
      geometry.scale(scale, scale, scale)
    }
  }, [data, colorScheme])

  if (!data) return null

  return (
    <points ref={pointsRef}>
      <bufferGeometry attach="geometry" {...data.geometry} />
      <pointsMaterial
        attach="material"
        size={pointSize}
        vertexColors
        sizeAttenuation
      />
    </points>
  )
}

export default function PointCloudViewer({ pointCloudData, pointSize, colorScheme, backgroundColor }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 3], fov: 50 }}
      style={{ background: backgroundColor || '#1a1a1a' }}
    >
      <ambientLight intensity={0.5} />
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.5}
        zoomSpeed={0.8}
        panSpeed={0.5}
        minDistance={0.5}
        maxDistance={10}
      />
      <PointCloud
        data={pointCloudData}
        pointSize={pointSize}
        colorScheme={colorScheme}
      />
    </Canvas>
  )
}
