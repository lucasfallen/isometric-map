import { useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import { StatsGl, GizmoHelper, GizmoViewport, Grid } from '@react-three/drei'
import { Leva, useControls } from 'leva'
import IsometricOrthoCamera from './IsometricOrthoCamera'
import IsometricPerspectiveCamera from './IsometricPerspectiveCamera'
import ControlsOrtho from './ControlsOrtho'
import InstancedAssets from './InstancedAssets'
import type { AssetInstance } from '../state/useSelectionStore'

function Lights() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[50, 100, 50]} intensity={0.8} castShadow={false} />
    </>
  )
}

export function SceneRoot() {
  // Controles de visão gerais
  const { bg, showStats, showGizmo, cameraType } = useControls('Visão', {
    bg: { value: '#101418' },
    showStats: { value: true },
    showGizmo: { value: true },
    cameraType: { options: ['orthographic', 'perspective'], value: 'orthographic' as const },
  })

  // Parâmetros do Grid
  const {
    gridSize,
    cellSize,
    cellThickness,
    cellColor,
    sectionSize,
    sectionThickness,
    sectionColor,
    fadeDistance,
    fadeStrength,
    followCamera,
    infiniteGrid,
  } = useControls('Grid', {
    gridSize: { value: [100, 100] },
    cellSize: { value: 1, min: 0.1, max: 10, step: 0.1 },
    cellThickness: { value: 0.8, min: 0, max: 5, step: 0.1 },
    cellColor: '#454545',
    sectionSize: { value: 5, min: 1, max: 20, step: 0.5 },
    sectionThickness: { value: 1.25, min: 0, max: 5, step: 0.1 },
    sectionColor: '#666666',
    fadeDistance: { value: 200, min: 0, max: 500, step: 1 },
    fadeStrength: { value: 0.9, min: 0, max: 1, step: 0.05 },
    followCamera: false,
    infiniteGrid: true,
  })

  // Dados de exemplo (instancing)
  const demoAssets: AssetInstance[] = useMemo(() => {
    const items: AssetInstance[] = []
    const size = 30
    let id = 0
    for (let x = -size; x <= size; x += 2) {
      for (let z = -size; z <= size; z += 2) {
        items.push({ id: `asset-${id++}`, position: [x, 0.5, z] })
      }
    }
    return items
  }, [])

  return (
    <>
      {/* O painel do Leva deve ficar FORA do Canvas */}
      <Leva collapsed oneLineLabels hideCopyButton />

      <Canvas shadows={false} dpr={[1, 2]} gl={{ antialias: true }}>
        <color attach="background" args={[bg]} />
        {cameraType === 'orthographic' ? (
          <IsometricOrthoCamera />
        ) : (
          <IsometricPerspectiveCamera lockRotation={false} />
        )}
        <ControlsOrtho enableRotate={cameraType === 'perspective'} />
        <Lights />

        <group position={[0, -0.01, 0]}>
          <Grid
            args={gridSize as [number, number]}
            cellSize={cellSize}
            cellThickness={cellThickness}
            cellColor={cellColor as string}
            sectionSize={sectionSize}
            sectionThickness={sectionThickness}
            sectionColor={sectionColor as string}
            fadeDistance={fadeDistance}
            fadeStrength={fadeStrength}
            followCamera={followCamera}
            infiniteGrid={infiniteGrid}
          />
        </group>

        <InstancedAssets assets={demoAssets} />

        {showGizmo && (
          <GizmoHelper alignment="bottom-right" margin={[80, 80]}>
            <GizmoViewport axisColors={["#ff3653", "#8adb00", "#2c8fff"]} labelColor="white" />
          </GizmoHelper>
        )}

        {showStats && <StatsGl showPanel={0} className="stats" />}
      </Canvas>
    </>
  )
}

export default SceneRoot


