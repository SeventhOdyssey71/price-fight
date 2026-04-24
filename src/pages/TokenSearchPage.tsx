import { useNavigate } from 'react-router'
import { SearchBar } from '@/components/search/SearchBar'

export function TokenSearchPage() {
  const navigate = useNavigate()

  return (
    <div className="h-dvh flex flex-col items-center justify-center px-6 bg-black">
      <div className="flex flex-col items-center gap-10 w-full max-w-md">
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-buy-green animate-pulse" />
            <h1 className="text-3xl font-semibold tracking-tight text-white">Price-Fight</h1>
            <div className="w-2 h-2 rounded-full bg-sell-red animate-pulse" />
          </div>
          <p className="text-text-secondary text-[13px] text-center leading-relaxed">
            Paste a Solana token contract address to watch bulls and bears battle it out.
          </p>
        </div>

        <div className="w-full">
          <SearchBar onSelect={(addr) => navigate(`/token/${addr}`)} large />
        </div>

        <div className="flex items-center gap-5">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-buy-green" />
            <span className="text-text-muted text-[11px] uppercase tracking-wider">Buys</span>
          </div>
          <span className="text-white/10 text-[10px]">|</span>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-sell-red" />
            <span className="text-text-muted text-[11px] uppercase tracking-wider">Sells</span>
          </div>
        </div>
      </div>
    </div>
  )
}
