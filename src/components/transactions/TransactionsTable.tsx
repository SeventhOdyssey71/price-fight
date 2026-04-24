import { useTradeStore } from '@/stores/tradeStore'
import { formatUsd, formatNumber, formatPrice, truncateAddress, timeAgo } from '@/lib/formatting'

export function TransactionsTable() {
  const trades = useTradeStore((s) => s.trades)

  if (trades.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-text-muted text-[13px]">
        Waiting for trades...
      </div>
    )
  }

  return (
    <div className="overflow-auto h-full">
      <table className="w-full">
        <thead className="sticky top-0 bg-black z-10">
          <tr className="text-text-muted">
            <Th align="left">Time</Th>
            <Th align="left">Type</Th>
            <Th align="right">USD</Th>
            <Th align="right">Tokens</Th>
            <Th align="right">Price</Th>
            <Th align="right">Maker</Th>
          </tr>
        </thead>
        <tbody>
          {trades.map((trade) => {
            const isBuy = trade.kind === 'buy'
            const color = isBuy ? 'text-buy-green' : 'text-sell-red'
            return (
              <tr
                key={trade.id}
                className="border-t border-white/[0.03] hover:bg-white/[0.015] transition-colors"
              >
                <Td className="text-text-muted">{timeAgo(trade.timestamp)}</Td>
                <Td className={color}>{isBuy ? 'Buy' : 'Sell'}</Td>
                <Td align="right" className={`font-medium ${color}`}>
                  {formatUsd(trade.volumeUsd)}
                </Td>
                <Td align="right">{formatNumber(trade.tokenAmount)}</Td>
                <Td align="right">{formatPrice(trade.priceUsd)}</Td>
                <Td align="right" className="text-text-muted font-mono">
                  {truncateAddress(trade.maker)}
                </Td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

function Th({ children, align = 'left' }: { children: React.ReactNode; align?: 'left' | 'right' }) {
  return (
    <th
      className={`text-[10px] font-medium uppercase tracking-wider px-4 py-2 ${
        align === 'right' ? 'text-right' : 'text-left'
      }`}
    >
      {children}
    </th>
  )
}

function Td({
  children,
  align = 'left',
  className = '',
}: {
  children: React.ReactNode
  align?: 'left' | 'right'
  className?: string
}) {
  return (
    <td
      className={`text-[12px] tabular-nums px-4 py-1.5 ${
        align === 'right' ? 'text-right' : 'text-left'
      } ${className}`}
    >
      {children}
    </td>
  )
}
