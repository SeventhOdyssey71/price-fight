import { useParams } from 'react-router'
import { useMarketData } from '@/hooks/useMarketData'
import { useTrades } from '@/hooks/useTrades'
import { useTokenStore } from '@/stores/tokenStore'
import { useTradeStore } from '@/stores/tradeStore'
import { useEffect } from 'react'
import { TopBar } from '@/components/layout/TopBar'
import { MarketDataHUD } from '@/components/hud/MarketDataHUD'
import { ViewTabs } from '@/components/layout/ViewTabs'

export function ScreenerPage() {
  const { pairAddress } = useParams<{ pairAddress: string }>()

  const clearToken = useTokenStore((s) => s.clear)
  const clearTrades = useTradeStore((s) => s.clear)

  useEffect(() => {
    clearToken()
    clearTrades()
  }, [pairAddress, clearToken, clearTrades])

  const { isLoading: marketLoading, error: marketError } = useMarketData(pairAddress || null)
  useTrades(pairAddress || null)

  if (marketLoading && !useTokenStore.getState().marketData) {
    return (
      <div className="h-dvh flex flex-col bg-black">
        <TopBar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-text-muted text-[13px] animate-pulse">Loading...</div>
        </div>
      </div>
    )
  }

  if (marketError) {
    return (
      <div className="h-dvh flex flex-col bg-black">
        <TopBar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-sell-red text-[13px]">Failed to load token data.</div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-dvh flex flex-col bg-black overflow-hidden">
      <TopBar />
      <div className="flex-shrink-0">
        <MarketDataHUD />
      </div>
      <ViewTabs />
    </div>
  )
}
