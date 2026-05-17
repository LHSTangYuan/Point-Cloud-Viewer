import * as THREE from 'three'
import { PLYLoader } from 'three/examples/jsm/loaders/PLYLoader.js'
import { PCDLoader } from 'three/examples/jsm/loaders/PCDLoader.js'

export async function loadPointCloud(file) {
  const extension = file.name.split('.').pop().toLowerCase()

  switch (extension) {
    case 'ply':
      return await loadPLY(file)
    case 'pcd':
      return await loadPCD(file)
    case 'xyz':
      return await loadXYZ(file)
    default:
      throw new Error(`不支持的文件格式: .${extension}`)
  }
}

async function loadPLY(file) {
  return new Promise((resolve, reject) => {
    const loader = new PLYLoader()
    const reader = new FileReader()

    reader.onload = (e) => {
      try {
        const geometry = loader.parse(e.target.result)
        const pointCloudData = extractPointCloudData(geometry)
        resolve(pointCloudData)
      } catch (error) {
        reject(new Error(`PLY 文件解析失败: ${error.message}`))
      }
    }

    reader.onerror = () => reject(new Error('文件读取失败'))
    reader.readAsArrayBuffer(file)
  })
}

async function loadPCD(file) {
  return new Promise((resolve, reject) => {
    const loader = new PCDLoader()
    const reader = new FileReader()

    reader.onload = (e) => {
      try {
        const geometry = loader.parse(e.target.result)
        const pointCloudData = extractPointCloudData(geometry)
        resolve(pointCloudData)
      } catch (error) {
        reject(new Error(`PCD 文件解析失败: ${error.message}`))
      }
    }

    reader.onerror = () => reject(new Error('文件读取失败'))
    reader.readAsArrayBuffer(file)
  })
}

async function loadXYZ(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = (e) => {
      try {
        const text = e.target.result
        const lines = text.split('\n').filter(line => line.trim())

        const positions = []
        const colors = []
        let hasColor = false

        for (const line of lines) {
          const parts = line.trim().split(/\s+/).map(Number)

          if (parts.length < 3) continue

          positions.push(parts[0], parts[1], parts[2])

          if (parts.length >= 6) {
            hasColor = true
            colors.push(parts[3] / 255, parts[4] / 255, parts[5] / 255)
          }
        }

        if (positions.length === 0) {
          reject(new Error('XYZ 文件中没有有效的点数据'))
          return
        }

        const geometry = new THREE.BufferGeometry()
        geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))

        if (hasColor && colors.length === positions.length) {
          geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
        }

        const pointCloudData = extractPointCloudData(geometry)
        resolve(pointCloudData)
      } catch (error) {
        reject(new Error(`XYZ 文件解析失败: ${error.message}`))
      }
    }

    reader.onerror = () => reject(new Error('文件读取失败'))
    reader.readAsText(file)
  })
}

function extractPointCloudData(geometry) {
  geometry.computeBoundingBox()

  const positions = geometry.attributes.position.array
  const colors = geometry.attributes.color?.array
  const count = positions.length / 3

  const bbox = geometry.boundingBox
  const center = new THREE.Vector3()
  bbox.getCenter(center)

  const size = new THREE.Vector3()
  bbox.getSize(size)

  return {
    geometry,
    count,
    hasColors: !!colors,
    boundingBox: {
      min: bbox.min.toArray(),
      max: bbox.max.toArray(),
      center: center.toArray(),
      size: size.toArray()
    }
  }
}

export function getFileSizeString(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`
}

export function getPointCountString(count) {
  if (count < 1000) return count.toString()
  if (count < 1000000) return `${(count / 1000).toFixed(1)}K`
  return `${(count / 1000000).toFixed(2)}M`
}
