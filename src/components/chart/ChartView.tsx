import { useTokenStore } from '@/stores/tokenStore'

export function ChartView() {
  const tokenInfo = useTokenStore((s) => s.tokenInfo)

  if (!tokenInfo) {
    return (
      <div className="flex-1 flex items-center justify-center bg-black">
        <span className="text-text-muted text-[13px]">Waiting for token data...</span>
      </div>
    )
  }

  const embedUrl = `https://dexscreener.com/solana/${tokenInfo.pairAddress}?embed=1&loadChartSettings=0&trades=0&tabs=0&info=0&chartLeftToolbar=0&chartTheme=dark&theme=dark&chartStyle=1&chartType=usd&interval=15`

  return (
    <div className="flex-1 bg-black relative">
      <iframe
        src={embedUrl}
        title={`${tokenInfo.symbol} chart`}
        className="absolute inset-0 w-full h-full border-0"
        style={{ colorScheme: 'dark', background: '#000' }}
        allow="clipboard-write"
        sandbox="allow-scripts allow-same-origin allow-popups"
      />
    </div>
  )
}
