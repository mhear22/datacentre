import * as THREE from 'three'

export function createDetailedServer(colorHex: number): THREE.Group {
    const group = new THREE.Group()

    // Server Dimensions (a large flat blade/node)
    const width = 0.72
    const height = 0.2
    const depth = 0.72

    // Chassis Material - dynamically colored
    const chassisMaterial = new THREE.MeshStandardMaterial({
        color: colorHex,
        metalness: 0.3,
        roughness: 0.5
    })

    // Build a hollow chassis from 5 planes
    const bottomGeom = new THREE.BoxGeometry(width, 0.02, depth)
    const bottomMesh = new THREE.Mesh(bottomGeom, chassisMaterial)
    bottomMesh.position.y = -height / 2 + 0.01
    bottomMesh.userData.isColoredDynamic = true
    group.add(bottomMesh)

    const sideGeom = new THREE.BoxGeometry(0.02, height, depth)
    const leftMesh = new THREE.Mesh(sideGeom, chassisMaterial)
    leftMesh.position.set(-width / 2 + 0.01, 0, 0)
    leftMesh.userData.isColoredDynamic = true
    group.add(leftMesh)

    const rightMesh = new THREE.Mesh(sideGeom, chassisMaterial)
    rightMesh.position.set(width / 2 - 0.01, 0, 0)
    rightMesh.userData.isColoredDynamic = true
    group.add(rightMesh)

    const frontBackGeom = new THREE.BoxGeometry(width - 0.04, height, 0.02)
    const frontMesh = new THREE.Mesh(frontBackGeom, chassisMaterial)
    frontMesh.position.set(0, 0, depth / 2 - 0.01)
    frontMesh.userData.isColoredDynamic = true
    group.add(frontMesh)

    const backMesh = new THREE.Mesh(frontBackGeom, chassisMaterial)
    backMesh.position.set(0, 0, -depth / 2 + 0.01)
    backMesh.userData.isColoredDynamic = true
    group.add(backMesh)

    // Add a dark floor inside above the bottom so things pop
    const floorGeom = new THREE.BoxGeometry(width - 0.04, 0.01, depth - 0.04)
    const floorMat = new THREE.MeshStandardMaterial({
        color: 0x111111,
        metalness: 0.8,
        roughness: 0.4
    })
    const floorMesh = new THREE.Mesh(floorGeom, floorMat)
    floorMesh.position.y = -height / 2 + 0.025
    group.add(floorMesh)

    // -- Simplified Components inside the server --
    // All components sit on the inner bottom

    // 1. Motherboard PCB
    const pcbGeom = new THREE.BoxGeometry(width - 0.1, 0.01, depth - 0.1)
    const pcbMat = new THREE.MeshStandardMaterial({ color: 0x052211, metalness: 0.1, roughness: 0.9 })
    const pcb = new THREE.Mesh(pcbGeom, pcbMat)
    pcb.position.y = floorMesh.position.y + 0.01 // Adjust to rest right on the inner floor
    group.add(pcb)

    // 2. CPU / Heatsink (Center)
    const cpuGeom = new THREE.BoxGeometry(0.15, 0.04, 0.15)
    const cpuMat = new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.7, roughness: 0.3 })
    const cpu = new THREE.Mesh(cpuGeom, cpuMat)
    cpu.position.set(0, pcb.position.y + 0.02, 0)
    group.add(cpu)

    // Add heatsink fins using a simple ribbed texture or just small boxes
    for (let i = 0; i < 5; i++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.01, 0.01), cpuMat)
        fin.position.set(0, cpu.position.y + 0.025, -0.06 + i * 0.03)
        group.add(fin)
    }

    // 3. RAM Sticks (Next to CPU)
    const ramGeom = new THREE.BoxGeometry(0.015, 0.03, 0.12)
    const ramMat = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.5, roughness: 0.5 })
    const ramAccentMat = new THREE.MeshBasicMaterial({ color: colorHex }) // Use brand color
    ramAccentMat.name = 'ramAccent'

    for (let i = 0; i < 4; i++) {
        const ram = new THREE.Mesh(ramGeom, ramMat)
        ram.position.set(0.12 + i * 0.025, pcb.position.y + 0.02, 0)

        // Tiny colored accent on top of RAM
        const accent = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.005, 0.12), ramAccentMat)
        accent.userData.isColoredDynamic = true // Color this too!
        accent.position.y = 0.015
        ram.add(accent)

        group.add(ram)
    }

    // 4. Power Supply (PSU) Unit at the back
    const psuGeom = new THREE.BoxGeometry(0.2, 0.06, 0.15)
    const psuMat = new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 0.6, roughness: 0.7 })
    const psu = new THREE.Mesh(psuGeom, psuMat)
    psu.position.set(-0.2, pcb.position.y + 0.03, -0.25)
    group.add(psu)

    // 5. Fans at the front
    const fanGeom = new THREE.CylinderGeometry(0.04, 0.04, 0.02, 16)
    const fanMat = new THREE.MeshStandardMaterial({ color: 0x050505, metalness: 0.8, roughness: 0.2 })
    for (let i = 0; i < 4; i++) {
        const fan = new THREE.Mesh(fanGeom, fanMat)
        fan.rotation.x = Math.PI / 2
        fan.position.set(-0.24 + i * 0.16, pcb.position.y + 0.02, 0.3)
        group.add(fan)
    }

    // 6. Glass cover (Top)
    const glassMat = new THREE.MeshStandardMaterial({
        color: 0xaaaaaa,
        metalness: 0.9,
        roughness: 0.1,
        transparent: true,
        opacity: 0.2
    })
    const glass = new THREE.Mesh(new THREE.BoxGeometry(width - 0.04, 0.01, depth - 0.04), glassMat)
    glass.position.set(0, height / 2 + 0.005, 0)
    group.add(glass)

    return group
}
