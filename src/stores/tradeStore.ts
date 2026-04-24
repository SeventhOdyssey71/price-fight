import { create } from 'zustand'
import type { Trade } from '@/api/types'

interface TradeStore {
  trades: Trade[]
  animationQueue: Trade[]
  lastSeenTxHash: string | null
  buyVolume: number
  sellVolume: number
  addTrades: (newTrades: Trade[]) => void
  dequeueAnimation: () => Trade | undefined
  clear: () => void
}

export const useTradeStore = create<TradeStore>((set, get) => ({
  trades: [],
  animationQueue: [],
  lastSeenTxHash: null,
  buyVolume: 0,
  sellVolume: 0,

  addTrades: (newTrades) => {
    const { lastSeenTxHash, trades: existing } = get()

    // Find new trades we haven't seen
    let unseen: Trade[]
    if (!lastSeenTxHash) {
      unseen = newTrades
    } else {
      const idx = newTrades.findIndex((t) => t.txHash === lastSeenTxHash)
      unseen = idx === -1 ? newTrades : newTrades.slice(0, idx)
    }

    if (unseen.length === 0 && existing.length > 0) return

    // Calculate rolling volumes from all trades
    const allTrades = unseen.length > 0 ? [...unseen, ...existing] : newTrades
    const buyVol = allTrades
      .filter((t) => t.kind === 'buy')
      .reduce((sum, t) => sum + t.volumeUsd, 0)
    const sellVol = allTrades
      .filter((t) => t.kind === 'sell')
      .reduce((sum, t) => sum + t.volumeUsd, 0)

    set({
      trades: allTrades.slice(0, 200),
      animationQueue:
        existing.length === 0
          ? // First load: only queue last few trades for initial animation
            [...unseen.slice(0, 5).reverse()]
          : [...get().animationQueue, ...unseen.reverse()],
      lastSeenTxHash: newTrades[0]?.txHash ?? lastSeenTxHash,
      buyVolume: buyVol,
      sellVolume: sellVol,
    })
  },

  dequeueAnimation: () => {
    const queue = get().animationQueue
    if (queue.length === 0) return undefined
    const [next, ...rest] = queue
    set({ animationQueue: rest })
    return next
  },

  clear: () =>
    set({
      trades: [],
      animationQueue: [],
      lastSeenTxHash: null,
      buyVolume: 0,
      sellVolume: 0,
    }),
}))
