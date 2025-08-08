import { create } from 'zustand'

export type AssetId = string

export interface AssetInstance {
  id: AssetId
  position: [number, number, number]
  color?: string
}

interface SelectionState {
  hoveredId: AssetId | null
  selectedIds: Set<AssetId>
  setHovered: (id: AssetId | null) => void
  toggleSelected: (id: AssetId) => void
  clearSelection: () => void
}

export const useSelectionStore = create<SelectionState>((set) => ({
  hoveredId: null,
  selectedIds: new Set<AssetId>(),
  setHovered: (id) => set({ hoveredId: id }),
  toggleSelected: (id) =>
    set((state) => {
      const next = new Set(state.selectedIds)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return { selectedIds: next }
    }),
  clearSelection: () => set({ selectedIds: new Set(), hoveredId: null }),
}))


