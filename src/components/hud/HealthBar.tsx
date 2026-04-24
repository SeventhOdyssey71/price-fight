interface HealthBarProps {
  buyPercent: number
  sellPercent: number
}

export function HealthBar({ buyPercent, sellPercent }: HealthBarProps) {
  return (
    <div className="space-y-1.5">
      {/* Single unified bar */}
      <div className="flex h-2 w-full rounded-full overflow-hidden bg-white/[0.04]">
        <div
          className="h-full transition-all duration-700 ease-out rounded-l-full"
          style={{
            width: `${buyPercent}%`,
            background: 'linear-gradient(90deg, #15803d, #22c55e)',
          }}
        />
        <div
          className="h-full transition-all duration-700 ease-out rounded-r-full"
          style={{
            width: `${sellPercent}%`,
            background: 'linear-gradient(90deg, #ef4444, #991b1b)',
          }}
        />
      </div>
      {/* Labels below */}
      <div className="flex items-center justify-between text-[11px] tabular-nums">
        <span className="text-buy-green font-medium">
          Bulls {buyPercent.toFixed(0)}%
        </span>
        <span className="text-sell-red font-medium">
          Bears {sellPercent.toFixed(0)}%
        </span>
      </div>
    </div>
  )
}
