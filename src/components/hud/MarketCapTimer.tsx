import { formatUsd, formatPrice } from '@/lib/formatting'

interface MarketCapTimerProps {
  marketCap: number
  priceUsd: number
  priceChange: number
}

export function MarketCapTimer({ marketCap, priceUsd, priceChange }: MarketCapTimerProps) {
  const isPositive = priceChange >= 0

  return (
    <div className="flex items-center gap-2.5 text-right">
      <span className="text-white font-semibold text-[18px] md:text-[22px] tabular-nums tracking-tight">
        {formatPrice(priceUsd)}
      </span>
      <span className={`text-[12px] font-medium tabular-nums ${isPositive ? 'text-buy-green' : 'text-sell-red'}`}>
        {isPositive ? '+' : ''}{priceChange.toFixed(2)}%
      </span>
      <span className="text-text-muted text-[11px] hidden md:inline">
        MCap {formatUsd(marketCap)}
      </span>
    </div>
  )
}
