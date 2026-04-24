// DexScreener types
export interface DexScreenerToken {
  address: string
  name: string
  symbol: string
}

export interface DexScreenerPair {
  chainId: string
  dexId: string
  url: string
  pairAddress: string
  baseToken: DexScreenerToken
  quoteToken: DexScreenerToken
  priceNative: string
  priceUsd: string
  txns: {
    m5: { buys: number; sells: number }
    h1: { buys: number; sells: number }
    h6: { buys: number; sells: number }
    h24: { buys: number; sells: number }
  }
  volume: {
    m5: number
    h1: number
    h6: number
    h24: number
  }
  priceChange: {
    m5: number
    h1: number
    h6: number
    h24: number
  }
  liquidity?: {
    usd: number
    base: number
    quote: number
  }
  fdv?: number
  marketCap?: number
  info?: {
    imageUrl?: string
    websites?: { url: string }[]
    socials?: { type: string; url: string }[]
  }
}

export interface DexScreenerSearchResponse {
  pairs: DexScreenerPair[]
}

// GeckoTerminal types
export interface GeckoTerminalTrade {
  id: string
  type: string
  attributes: {
    block_number: number
    tx_hash: string
    tx_from_address: string
    from_token_amount: string
    to_token_amount: string
    price_from_in_currency_token: string
    price_to_in_currency_token: string
    price_from_in_usd: string
    price_to_in_usd: string
    block_timestamp: string
    kind: 'buy' | 'sell'
    volume_in_usd: string
  }
}

export interface GeckoTerminalTradesResponse {
  data: GeckoTerminalTrade[]
}

// App types
export interface Trade {
  id: string
  txHash: string
  kind: 'buy' | 'sell'
  volumeUsd: number
  tokenAmount: number
  priceUsd: number
  maker: string
  timestamp: Date
}

export interface MarketData {
  priceUsd: number
  marketCap: number
  volume24h: number
  liquidity: number
  priceChange24h: number
  txns: {
    m5: { buys: number; sells: number }
    h1: { buys: number; sells: number }
    h6: { buys: number; sells: number }
    h24: { buys: number; sells: number }
  }
  volume: {
    m5: number
    h1: number
    h6: number
    h24: number
  }
}

export interface TokenInfo {
  address: string
  name: string
  symbol: string
  imageUrl?: string
  pairAddress: string
}
