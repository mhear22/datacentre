<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as THREE from 'three'
import { createDetailedServer } from '../composables/createDetailedServer'

const container = ref<HTMLElement | null>(null)

let scene: THREE.Scene
let camera: THREE.PerspectiveCamera
let renderer: THREE.WebGLRenderer
let frameId: number
let rack: THREE.Group

onMounted(() => {
  if (!container.value) return

  const width = container.value.clientWidth || 300
  const height = container.value.clientHeight || 300

  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100)
  camera.position.set(0, 0, 3.5)

  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
  renderer.setSize(width, height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  container.value.appendChild(renderer.domElement)

  // Generate server
  rack = createDetailedServer(0x22c55e)
  // Center the server vertically based on its 0.2 height
  // In the original scene, the pivot is at the bottom, but here we can just center it for rotation
  const box = new THREE.Box3().setFromObject(rack)
  const center = box.getCenter(new THREE.Vector3())
  rack.position.y = -center.y
  
  // Create a pivot group
  const pivot = new THREE.Group()
  pivot.add(rack)
  pivot.rotation.x = 0.5 // Tilt forward more to see the glass top and components inside
  scene.add(pivot)

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
  scene.add(ambientLight)

  const directionalLight = new THREE.DirectionalLight(0xffffff, 1)
  directionalLight.position.set(5, 5, 5)
  scene.add(directionalLight)

  const directionalLight2 = new THREE.DirectionalLight(0xffffff, 0.8)
  directionalLight2.position.set(-5, 5, -5)
  scene.add(directionalLight2)

  const animate = () => {
    frameId = requestAnimationFrame(animate)
    pivot.rotation.y += 0.005
    renderer.render(scene, camera)
  }
  animate()

  const handleResize = () => {
    if (!container.value) return
    const w = container.value.clientWidth
    const h = container.value.clientHeight
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setSize(w, h)
  }
  window.addEventListener('resize', handleResize)

  onUnmounted(() => {
    window.removeEventListener('resize', handleResize)
    cancelAnimationFrame(frameId)
    if (renderer) {
      renderer.dispose()
      if (renderer.domElement.parentNode === container.value) {
        container.value.removeChild(renderer.domElement)
      }
    }
  })
})
</script>

<template>
  <div class="spinning-rack-container" ref="container"></div>
</template>

<style scoped>
.spinning-rack-container {
  width: 100%;
  height: 100%;
  min-height: 200px;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
