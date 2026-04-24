import { useQuery } from '@tanstack/react-query'
import { getPairData, pairToMarketData, pairToTokenInfo } from '@/api/dexscreener'
import { useTokenStore } from '@/stores/tokenStore'
import { useEffect } from 'react'

export function useMarketData(pairAddress: string | null) {
  const setMarketData = useTokenStore((s) => s.setMarketData)
  const setTokenInfo = useTokenStore((s) => s.setTokenInfo)

  const query = useQuery({
    queryKey: ['pairData', pairAddress],
    queryFn: () => getPairData(pairAddress!),
    enabled: !!pairAddress,
    refetchInterval: 5_000,
    staleTime: 4_000,
  })

  useEffect(() => {
    if (query.data) {
      setMarketData(pairToMarketData(query.data))
      setTokenInfo(pairToTokenInfo(query.data))
    }
  }, [query.data, setMarketData, setTokenInfo])

  return query
}
