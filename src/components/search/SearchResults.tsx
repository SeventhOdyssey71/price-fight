import type { DexScreenerPair } from '@/api/types'
import { formatUsd } from '@/lib/formatting'

interface SearchResultsProps {
  results: DexScreenerPair[]
  isLoading: boolean
  onSelect: (pairAddress: string) => void
}

export function SearchResults({ results, isLoading, onSelect }: SearchResultsProps) {
  if (isLoading) {
    return (
      <Dropdown>
        <div className="text-text-muted text-[13px] animate-pulse px-3 py-2.5">
          Searching...
        </div>
      </Dropdown>
    )
  }

  if (results.length === 0) {
    return (
      <Dropdown>
        <div className="text-text-muted text-[13px] px-3 py-2.5">No tokens found</div>
      </Dropdown>
    )
  }

  return (
    <Dropdown>
      {results.slice(0, 12).map((pair) => (
        <button
          key={pair.pairAddress}
          onClick={() => onSelect(pair.pairAddress)}
          className="w-full flex items-center gap-2.5 px-3 py-2 hover:bg-white/[0.05] transition-colors text-left group"
        >
          {pair.info?.imageUrl ? (
            <img
              src={pair.info.imageUrl}
              alt=""
              className="w-6 h-6 rounded-full flex-shrink-0"
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
            />
          ) : (
            <div className="w-6 h-6 rounded-full bg-white/[0.06] flex-shrink-0" />
          )}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-white text-[13px] font-medium truncate group-hover:text-white">
                {pair.baseToken.symbol}
              </span>
              <span className="text-text-muted text-[11px] truncate">
                {pair.baseToken.name}
              </span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-text-muted mt-0.5">
              <span>{formatUsd(parseFloat(pair.priceUsd))}</span>
              <span className="text-white/10">|</span>
              <span>Vol {formatUsd(pair.volume?.h24 || 0)}</span>
            </div>
          </div>
          <span
            className={`text-[12px] font-medium tabular-nums flex-shrink-0 ${
              (pair.priceChange?.h24 || 0) >= 0 ? 'text-buy-green' : 'text-sell-red'
            }`}
          >
            {(pair.priceChange?.h24 || 0) >= 0 ? '+' : ''}
            {(pair.priceChange?.h24 || 0).toFixed(1)}%
          </span>
        </button>
      ))}
    </Dropdown>
  )
}

function Dropdown({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute z-50 mt-1.5 w-full rounded-xl border border-white/[0.08] bg-[#0a0a0a] shadow-2xl shadow-black/50 max-h-[380px] overflow-y-auto backdrop-blur-sm">
      {children}
    </div>
  )
}
