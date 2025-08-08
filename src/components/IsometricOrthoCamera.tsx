import { OrthographicCamera } from '@react-three/drei'
import * as THREE from 'three'

// Classic isometric: rotate around Y = 45°, then around X ≈ 35.264° (atan(sqrt(2)))
const ISO_ROT_X = THREE.MathUtils.degToRad(35.264)
const ISO_ROT_Y = THREE.MathUtils.degToRad(45)

export function IsometricOrthoCamera() {

  return (
    <OrthographicCamera
      makeDefault
      far={1000}
      near={-1000}
      zoom={10}
      
      position={[100, 100, 100]}
      rotation={[ISO_ROT_X, ISO_ROT_Y, 0]}
      
    />
  )
}

export default IsometricOrthoCamera


