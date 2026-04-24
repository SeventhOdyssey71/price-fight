import { useQuery } from '@tanstack/react-query'
import { getPoolTrades } from '@/api/geckoterminal'
import { useTradeStore } from '@/stores/tradeStore'
import { useEffect } from 'react'

export function useTrades(poolAddress: string | null) {
  const addTrades = useTradeStore((s) => s.addTrades)

  const query = useQuery({
    queryKey: ['trades', poolAddress],
    queryFn: () => getPoolTrades(poolAddress!),
    enabled: !!poolAddress,
    refetchInterval: 3_000,
    staleTime: 2_000,
  })

  useEffect(() => {
    if (query.data && query.data.length > 0) {
      addTrades(query.data)
    }
  }, [query.data, addTrades])

  return query
}
