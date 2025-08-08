import { MapControls } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'

interface Props {
  minZoom?: number
  maxZoom?: number
  enableRotate?: boolean
}

export function ControlsOrtho({ minZoom = 0.5, maxZoom = 30, enableRotate = false }: Props) {
  const { camera } = useThree()

  useEffect(() => {
    // Ensure it's an OrthographicCamera zoom bounds
    if ('isOrthographicCamera' in camera) {
      // no-op  
    }
  }, [camera])

  return (
    <MapControls
      makeDefault
      enableRotate={enableRotate}
      minZoom={minZoom}
      maxZoom={maxZoom}
      zoomSpeed={1.0}
      panSpeed={1.0}
      enableDamping={false}
    />
  )
}

export default ControlsOrtho


