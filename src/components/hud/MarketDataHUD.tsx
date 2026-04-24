import { useTokenStore } from '@/stores/tokenStore'
import { useTradeStore } from '@/stores/tradeStore'
import { useUIStore } from '@/stores/uiStore'
import { HealthBar } from './HealthBar'
import { MarketCapTimer } from './MarketCapTimer'
import { StatsRow } from './StatsRow'

export function MarketDataHUD() {
  const marketData = useTokenStore((s) => s.marketData)
  const tokenInfo = useTokenStore((s) => s.tokenInfo)
  const buyVolume = useTradeStore((s) => s.buyVolume)
  const sellVolume = useTradeStore((s) => s.sellVolume)
  const timeframe = useUIStore((s) => s.timeframe)

  if (!marketData || !tokenInfo) return null

  const total = buyVolume + sellVolume
  const buyPercent = total > 0 ? (buyVolume / total) * 100 : 50
  const sellPercent = 100 - buyPercent

  return (
    <div className="px-4 pt-3 pb-1 space-y-2.5">
      {/* Token + Price row — compact single line */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {tokenInfo.imageUrl && (
            <img src={tokenInfo.imageUrl} alt="" className="w-5 h-5 rounded-full" />
          )}
          <span className="text-white font-semibold text-[14px]">{tokenInfo.symbol}</span>
          <span className="text-text-muted text-[12px] hidden sm:inline">{tokenInfo.name}</span>
        </div>
        <MarketCapTimer
          marketCap={marketData.marketCap}
          priceUsd={marketData.priceUsd}
          priceChange={marketData.priceChange24h}
        />
      </div>

      {/* Health bar */}
      <HealthBar buyPercent={buyPercent} sellPercent={sellPercent} />

      {/* Stats */}
      <StatsRow marketData={marketData} timeframe={timeframe} />
    </div>
  )
}
