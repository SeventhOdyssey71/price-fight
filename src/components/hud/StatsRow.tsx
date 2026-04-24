import { formatUsd, formatPrice } from '@/lib/formatting'
import type { MarketData } from '@/api/types'
import type { Timeframe } from '@/stores/uiStore'

interface StatsRowProps {
  marketData: MarketData
  timeframe: Timeframe
}

const tfLabels: Record<Timeframe, string> = {
  m5: '5m',
  h1: '1h',
  h6: '6h',
  h24: '24h',
}

export function StatsRow({ marketData, timeframe }: StatsRowProps) {
  const txns = marketData.txns[timeframe]
  const volume = marketData.volume[timeframe]

  return (
    <div className="grid grid-cols-5 gap-1">
      <StatCell label="Price" value={formatPrice(marketData.priceUsd)} />
      <StatCell label={`Vol (${tfLabels[timeframe]})`} value={formatUsd(volume)} />
      <StatCell label="Liquidity" value={formatUsd(marketData.liquidity)} />
      <StatCell label="Buys" value={txns.buys.toLocaleString()} color="green" />
      <StatCell label="Sells" value={txns.sells.toLocaleString()} color="red" />
    </div>
  )
}

function StatCell({
  label,
  value,
  color,
}: {
  label: string
  value: string
  color?: 'green' | 'red'
}) {
  const valueClass =
    color === 'green'
      ? 'text-buy-green'
      : color === 'red'
        ? 'text-sell-red'
        : 'text-white'

  return (
    <div className="flex flex-col items-center gap-0.5 py-2 rounded-lg bg-white/[0.02]">
      <span className="text-[10px] text-text-muted uppercase tracking-wider">
        {label}
      </span>
      <span className={`text-[13px] font-medium tabular-nums ${valueClass}`}>
        {value}
      </span>
    </div>
  )
}
