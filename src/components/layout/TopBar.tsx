import { SearchBar } from '@/components/search/SearchBar'
import { useNavigate } from 'react-router'

export function TopBar() {
  const navigate = useNavigate()

  return (
    <header className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.04]">
      <button
        onClick={() => navigate('/')}
        className="text-[15px] font-semibold text-white/90 hover:text-white transition-colors tracking-tight"
      >
        Price-Fight
      </button>
      <SearchBar
        onSelect={(pairAddress) => navigate(`/token/${pairAddress}`)}
      />
    </header>
  )
}
