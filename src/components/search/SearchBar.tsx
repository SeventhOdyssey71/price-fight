import { useState, useCallback } from 'react'
import { useTokenSearch } from '@/hooks/useTokenSearch'
import { SearchResults } from './SearchResults'

export function SearchBar({
  onSelect,
  large,
}: {
  onSelect: (pairAddress: string) => void
  large?: boolean
}) {
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const { data: results, isLoading } = useTokenSearch(query)

  const handleSelect = useCallback(
    (pairAddress: string) => {
      setQuery('')
      setFocused(false)
      onSelect(pairAddress)
    },
    [onSelect]
  )

  return (
    <div className={`relative ${large ? 'w-full' : 'w-full max-w-xs'}`}>
      <div className="relative">
        <svg
          className={`absolute left-3 top-1/2 -translate-y-1/2 text-text-muted ${large ? 'w-4 h-4' : 'w-3.5 h-3.5'}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="Paste CA or search token..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 200)}
          className={`w-full bg-white/[0.05] border border-white/[0.08] text-text-primary placeholder:text-text-muted rounded-xl outline-none transition-all focus:border-white/15 focus:bg-white/[0.06] ${
            large
              ? 'h-11 text-sm pl-10 pr-4'
              : 'h-8 text-[13px] pl-9 pr-3'
          }`}
        />
      </div>
      {focused && query.length >= 2 && (
        <SearchResults
          results={results || []}
          isLoading={isLoading}
          onSelect={handleSelect}
        />
      )}
    </div>
  )
}
