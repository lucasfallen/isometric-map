import { Instances, Instance } from '@react-three/drei'
import { useRef } from 'react'
import { useSelectionStore, type AssetInstance } from '../state/useSelectionStore'

interface Props {
  assets: AssetInstance[]
  colorDefault?: string
  colorHover?: string
  colorSelected?: string
}

export function InstancedAssets({
  assets,
  colorDefault = '#7aa2ff',
  colorHover = '#ffd166',
  colorSelected = '#ef476f',
}: Props) {
  const hoveredId = useSelectionStore((s) => s.hoveredId)
  const selectedIds = useSelectionStore((s) => s.selectedIds)
  const setHovered = useSelectionStore((s) => s.setHovered)
  const toggleSelected = useSelectionStore((s) => s.toggleSelected)

  const hoveredRef = useRef<string | null>(null)

  const colorFor = (id: string): string => {
    const isSelected = selectedIds.has(id)
    const isHovered = hoveredId === id
    return isSelected ? colorSelected : isHovered ? colorHover : colorDefault
  }

  return (
    <Instances limit={assets.length} castShadow={false} receiveShadow={false}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial />

      {assets.map((asset) => (
        <Instance
          key={asset.id}
          position={asset.position}
          color={colorFor(asset.id)}
          onPointerOver={(e) => {
            e.stopPropagation()
            hoveredRef.current = asset.id
            setHovered(asset.id)
          }}
          onPointerOut={(e) => {
            e.stopPropagation()
            if (hoveredRef.current === asset.id) hoveredRef.current = null
            setHovered(null)
          }}
          onClick={(e) => {
            e.stopPropagation()
            toggleSelected(asset.id)
          }}
          onContextMenu={(e) => {
            e.stopPropagation()
            // Context menu hook point for ações
          }}
        />
      ))}
    </Instances>
  )
}

export default InstancedAssets


