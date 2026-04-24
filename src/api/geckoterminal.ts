import type { GeckoTerminalTradesResponse, Trade } from './types'

const BASE_URL = 'https://api.geckoterminal.com/api/v2'

export async function getPoolTrades(poolAddress: string): Promise<Trade[]> {
  const res = await fetch(
    `${BASE_URL}/networks/solana/pools/${poolAddress}/trades`,
    { headers: { Accept: 'application/json' } }
  )
  if (!res.ok)
    throw new Error(`GeckoTerminal trades fetch failed: ${res.status}`)
  const data: GeckoTerminalTradesResponse = await res.json()

  return (data.data || []).map((t) => ({
    id: t.id || t.attributes.tx_hash,
    txHash: t.attributes.tx_hash,
    kind: t.attributes.kind,
    volumeUsd: parseFloat(t.attributes.volume_in_usd) || 0,
    tokenAmount: parseFloat(t.attributes.from_token_amount) || 0,
    priceUsd: parseFloat(t.attributes.price_to_in_usd) || 0,
    maker: t.attributes.tx_from_address,
    timestamp: new Date(t.attributes.block_timestamp),
  }))
}
