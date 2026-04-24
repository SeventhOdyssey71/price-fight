import { useRef } from 'react'
import { useBattleLoop } from '@/hooks/useBattleLoop'

export function BattleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useBattleLoop(canvasRef)

  return (
    <div className="relative w-full h-full bg-black overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />
      <div className="absolute top-2.5 left-4 text-[10px] text-buy-green/30 font-medium uppercase tracking-widest select-none">
        Bulls
      </div>
      <div className="absolute top-2.5 right-4 text-[10px] text-sell-red/30 font-medium uppercase tracking-widest select-none">
        Bears
      </div>
    </div>
  )
}
