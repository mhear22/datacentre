import * as THREE from 'three'

export function createDetailedRack(colorHex: number): THREE.Group {
  const group = new THREE.Group()

  // Dimensions
  const width = 0.72
  const height = 1.4
  const depth = 0.72

  // Frame Material - this is the one that gets colored
  const frameMaterial = new THREE.MeshStandardMaterial({
    color: colorHex,
    metalness: 0.2,
    roughness: 0.55
  })

  // Create outer structure (left/right panels, top, bottom)
  const outerGeom = new THREE.BoxGeometry(width, height, depth)
  const outerMesh = new THREE.Mesh(outerGeom, frameMaterial)

  // We'll tag the material we want to dynamically update
  outerMesh.userData.isColoredDynamic = true

  const innerGeom = new THREE.BoxGeometry(width - 0.08, height - 0.08, depth + 0.02)
  const innerMat = new THREE.MeshStandardMaterial({
    color: 0x050505,
    metalness: 0.3,
    roughness: 0.9
  })
  const innerMesh = new THREE.Mesh(innerGeom, innerMat)

  group.add(outerMesh)
  group.add(innerMesh)

  // Add Servers
  const numServers = 12
  const serverHeight = 0.06
  const serverWidth = width - 0.12
  const serverDepth = depth - 0.05
  const serverYStep = (height - 0.2) / numServers

  const serverMaterial = new THREE.MeshStandardMaterial({
    color: 0x222222,
    metalness: 0.6,
    roughness: 0.4
  })

  // Start from bottom inner area
  const startY = -height / 2 + 0.1 + serverYStep / 2

  for (let i = 0; i < numServers; i++) {
    // Leave some empty slots randomly for realism
    if (Math.random() > 0.8) continue

    const serverMesh = new THREE.Mesh(
      new THREE.BoxGeometry(serverWidth, serverHeight, serverDepth),
      serverMaterial
    )
    serverMesh.position.set(0, startY + i * serverYStep, 0)

    // Add glowing LEDs on the front
    const frontZ = serverDepth / 2 + 0.005
    const numLeds = 2 + Math.floor(Math.random() * 4)
    for (let j = 0; j < numLeds; j++) {
      const isGreen = Math.random() > 0.3
      const ledMat = new THREE.MeshBasicMaterial({ color: isGreen ? 0x22c55e : 0x3b82f6 })
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.01), ledMat)
      led.position.set(-serverWidth / 2 + 0.06 + j * 0.04, 0, frontZ)
      serverMesh.add(led)
    }

    group.add(serverMesh)
  }

  // Front glass door
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x111111,
    metalness: 0.9,
    roughness: 0.1,
    transparent: true,
    opacity: 0.4
  })
  const glassDoor = new THREE.Mesh(
    new THREE.BoxGeometry(width - 0.04, height - 0.04, 0.01),
    glassMat
  )
  glassDoor.position.set(0, 0, depth / 2 + 0.015)
  group.add(glassDoor)

  // Back grated door
  const backDoorMat = new THREE.MeshStandardMaterial({
    color: 0x1a1a1a,
    metalness: 0.2,
    roughness: 0.8
  })
  const backDoor = new THREE.Mesh(
    new THREE.BoxGeometry(width - 0.04, height - 0.04, 0.01),
    backDoorMat
  )
  backDoor.position.set(0, 0, -depth / 2 - 0.015)
  group.add(backDoor)

  return group
}
