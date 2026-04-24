import { useQuery } from '@tanstack/react-query'
import { searchTokens } from '@/api/dexscreener'

export function useTokenSearch(query: string) {
  return useQuery({
    queryKey: ['tokenSearch', query],
    queryFn: () => searchTokens(query),
    enabled: query.length >= 2,
    staleTime: 30_000,
    placeholderData: (prev) => prev,
  })
}
