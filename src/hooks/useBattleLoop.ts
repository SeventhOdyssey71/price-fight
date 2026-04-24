import { useRef, useEffect, useCallback } from 'react'
import {
  type BattleState,
  createBattleState,
  resizeBattleState,
  updateBattle,
  renderBattle,
} from '@/canvas/renderer'
import { useTradeStore } from '@/stores/tradeStore'

export function useBattleLoop(
  canvasRef: React.RefObject<HTMLCanvasElement | null>
) {
  const stateRef = useRef<BattleState | null>(null)
  const rafRef = useRef<number>(0)
  const lastTimeRef = useRef<number>(0)

  const dequeueTrade = useCallback(() => {
    return useTradeStore.getState().dequeueAnimation()
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const dpr = window.devicePixelRatio || 1
      const rect = parent.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      canvas.style.width = `${rect.width}px`
      canvas.style.height = `${rect.height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      if (stateRef.current) {
        stateRef.current = resizeBattleState(stateRef.current, rect.width, rect.height)
      } else {
        stateRef.current = createBattleState(rect.width, rect.height)
      }
    }

    resize()
    window.addEventListener('resize', resize)

    const loop = (time: number) => {
      const dt = lastTimeRef.current ? Math.min(time - lastTimeRef.current, 50) : 16
      lastTimeRef.current = time

      if (stateRef.current) {
        const parent = canvas.parentElement
        const w = parent?.getBoundingClientRect().width || canvas.width
        const h = parent?.getBoundingClientRect().height || canvas.height

        stateRef.current = updateBattle(stateRef.current, dt, time, dequeueTrade)
        renderBattle(ctx, stateRef.current, w, h)
      }

      rafRef.current = requestAnimationFrame(loop)
    }

    rafRef.current = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [canvasRef, dequeueTrade])
}
