import { PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

// Usamos os mesmos ângulos clássicos do isométrico
const ISO_ROT_X = THREE.MathUtils.degToRad(35.264)
const ISO_ROT_Y = THREE.MathUtils.degToRad(45)

interface Props {
  fov?: number
  near?: number
  far?: number
  lockRotation?: boolean
}

export function IsometricPerspectiveCamera({
  fov = 25,
  near = 0.1,
  far = 2000,
  lockRotation = true,
}: Props) {
  return (
    <PerspectiveCamera
      makeDefault
      fov={fov}
      near={near}
      far={far}
      position={[100, 100, 100]}
      rotation={[ISO_ROT_X, ISO_ROT_Y, 0]}
      onUpdate={(cam) => {
        if (lockRotation) cam.rotation.set(ISO_ROT_X, ISO_ROT_Y, 0)
        cam.updateProjectionMatrix()
      }}
    />
  )
}

export default IsometricPerspectiveCamera


