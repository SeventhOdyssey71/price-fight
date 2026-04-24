import { create } from 'zustand'
import type { TokenInfo, MarketData } from '@/api/types'

interface TokenStore {
  tokenInfo: TokenInfo | null
  marketData: MarketData | null
  setTokenInfo: (info: TokenInfo) => void
  setMarketData: (data: MarketData) => void
  clear: () => void
}

export const useTokenStore = create<TokenStore>((set) => ({
  tokenInfo: null,
  marketData: null,
  setTokenInfo: (info) => set({ tokenInfo: info }),
  setMarketData: (data) => set({ marketData: data }),
  clear: () => set({ tokenInfo: null, marketData: null }),
}))
