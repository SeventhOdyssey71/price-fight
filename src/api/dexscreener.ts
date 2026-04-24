import type {
  DexScreenerSearchResponse,
  DexScreenerPair,
  MarketData,
  TokenInfo,
} from './types'

const BASE_URL = 'https://api.dexscreener.com'

export async function searchTokens(query: string): Promise<DexScreenerPair[]> {
  const res = await fetch(
    `${BASE_URL}/latest/dex/search?q=${encodeURIComponent(query)}`
  )
  if (!res.ok) throw new Error(`DexScreener search failed: ${res.status}`)
  const data: DexScreenerSearchResponse = await res.json()
  // Filter to Solana pairs only, sort by volume
  return (data.pairs || [])
    .filter((p) => p.chainId === 'solana')
    .sort((a, b) => (b.volume?.h24 || 0) - (a.volume?.h24 || 0))
}

export async function getPairData(
  pairAddress: string
): Promise<DexScreenerPair | null> {
  const res = await fetch(
    `${BASE_URL}/latest/dex/pairs/solana/${pairAddress}`
  )
  if (!res.ok) throw new Error(`DexScreener pair fetch failed: ${res.status}`)
  const data = await res.json()
  return data.pairs?.[0] ?? data.pair ?? null
}

export function pairToMarketData(pair: DexScreenerPair): MarketData {
  return {
    priceUsd: parseFloat(pair.priceUsd) || 0,
    marketCap: pair.marketCap || pair.fdv || 0,
    volume24h: pair.volume?.h24 || 0,
    liquidity: pair.liquidity?.usd || 0,
    priceChange24h: pair.priceChange?.h24 || 0,
    txns: pair.txns,
    volume: pair.volume,
  }
}

export function pairToTokenInfo(pair: DexScreenerPair): TokenInfo {
  return {
    address: pair.baseToken.address,
    name: pair.baseToken.name,
    symbol: pair.baseToken.symbol,
    imageUrl: pair.info?.imageUrl,
    pairAddress: pair.pairAddress,
  }
}
