import { create } from 'zustand'

export type ViewMode = 'visuals' | 'chart' | 'display'
export type Timeframe = 'm5' | 'h1' | 'h6' | 'h24'

interface UIStore {
  activeView: ViewMode
  timeframe: Timeframe
  setActiveView: (view: ViewMode) => void
  setTimeframe: (tf: Timeframe) => void
}

export const useUIStore = create<UIStore>((set) => ({
  activeView: 'visuals',
  timeframe: 'h24',
  setActiveView: (view) => set({ activeView: view }),
  setTimeframe: (tf) => set({ timeframe: tf }),
}))
