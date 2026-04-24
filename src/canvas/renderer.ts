import { drawBackground, invalidateBackground } from './background'
import {
  type CharacterState,
  createCharacter,
  updateCharacter,
  drawCharacter,
  triggerAttack,
  triggerHit,
} from './characters'
import {
  type Projectile,
  createProjectile,
  updateProjectile,
  isProjectileDone,
  drawProjectile,
} from './projectiles'
import {
  type Particle,
  type ScreenShake,
  createImpactParticles,
  createImpactRing,
  createScreenShake,
  updateParticle,
  isParticleDead,
  drawParticle,
  updateScreenShake,
  getShakeOffset,
} from './effects'
import { ANIMATION, COLORS } from './constants'
import type { Trade } from '@/api/types'

export interface BattleState {
  bull: CharacterState
  bear: CharacterState
  projectiles: Projectile[]
  particles: Particle[]
  shake: ScreenShake
  lastDequeueTime: number
  comboCount: number
  comboSide: 'buy' | 'sell' | null
  comboTimer: number
  width: number
  height: number
}

export function createBattleState(width: number, height: number): BattleState {
  return {
    bull: createCharacter('buy', width, height),
    bear: createCharacter('sell', width, height),
    projectiles: [],
    particles: [],
    shake: { intensity: 0, duration: 0, timer: 0 },
    lastDequeueTime: 0,
    comboCount: 0,
    comboSide: null,
    comboTimer: 0,
    width,
    height,
  }
}

export function resizeBattleState(state: BattleState, width: number, height: number): BattleState {
  invalidateBackground()
  return {
    ...state,
    bull: createCharacter('buy', width, height),
    bear: createCharacter('sell', width, height),
    width,
    height,
  }
}

export function updateBattle(
  state: BattleState,
  dt: number,
  now: number,
  dequeueTrade: () => Trade | undefined
): BattleState {
  let s = { ...state }

  s.bull = updateCharacter(s.bull, dt)
  s.bear = updateCharacter(s.bear, dt)

  s.particles = s.particles
    .map((p) => updateParticle(p, dt))
    .filter((p) => !isParticleDead(p))

  s.shake = updateScreenShake(s.shake, dt)

  const newParticles: Particle[] = []
  s.projectiles = s.projectiles
    .map((p) => {
      const prev = p.state
      const updated = updateProjectile(p, dt, newParticles)

      if (prev === 'flying' && updated.state === 'impact') {
        const isBuy = updated.kind === 'buy'
        if (isBuy) s.bear = triggerHit(s.bear)
        else s.bull = triggerHit(s.bull)

        const count = Math.min(Math.ceil(updated.radius / 3), 18)
        newParticles.push(...createImpactParticles(updated.x, updated.y, updated.color, count))
        newParticles.push(createImpactRing(updated.x, updated.y, updated.color))
        const shakeI = Math.min(updated.radius / 7, 6)
        if (shakeI > s.shake.intensity * (s.shake.timer / s.shake.duration || 0)) {
          s.shake = createScreenShake(shakeI)
        }
      }
      return updated
    })
    .filter((p) => !isProjectileDone(p))

  s.particles = [...s.particles, ...newParticles]
  if (s.particles.length > 250) {
    s.particles = s.particles.slice(s.particles.length - 250)
  }

  if (s.comboTimer > 0) {
    s.comboTimer -= dt
    if (s.comboTimer <= 0) {
      s.comboCount = 0
      s.comboSide = null
    }
  }

  const interval = s.projectiles.length > ANIMATION.queueThreshold
    ? ANIMATION.fastDequeueIntervalMs
    : ANIMATION.dequeueIntervalMs

  if (now - s.lastDequeueTime >= interval) {
    const trade = dequeueTrade()
    if (trade) {
      s.lastDequeueTime = now
      const isBuy = trade.kind === 'buy'
      const from = isBuy ? s.bull : s.bear
      const to = isBuy ? s.bear : s.bull

      if (isBuy) s.bull = triggerAttack(s.bull)
      else s.bear = triggerAttack(s.bear)

      s.projectiles.push(
        createProjectile(from.x, from.y, to.x, to.y, trade.kind, trade.volumeUsd)
      )

      if (s.comboSide === trade.kind) s.comboCount++
      else { s.comboSide = trade.kind; s.comboCount = 1 }
      s.comboTimer = 3000
    }
  }

  return s
}

export function renderBattle(
  ctx: CanvasRenderingContext2D,
  state: BattleState,
  width: number,
  height: number
) {
  ctx.clearRect(0, 0, width, height)

  const shakeOff = getShakeOffset(state.shake)
  ctx.save()
  ctx.translate(shakeOff.x, shakeOff.y)

  drawBackground(ctx, width, height)

  // Trail particles
  for (const p of state.particles) {
    if (p.type === 'trail') drawParticle(ctx, p)
  }

  drawCharacter(ctx, state.bull)
  drawCharacter(ctx, state.bear)

  for (const p of state.projectiles) {
    drawProjectile(ctx, p)
  }

  // Front particles
  for (const p of state.particles) {
    if (p.type === 'spark' || p.type === 'ring') drawParticle(ctx, p)
  }

  // Combo counter
  if (state.comboCount >= 3 && state.comboSide) {
    const isBuy = state.comboSide === 'buy'
    const color = isBuy ? COLORS.buyGreen : COLORS.sellRed
    const comboAlpha = Math.min(1, state.comboTimer / 500)
    ctx.save()
    ctx.globalAlpha = comboAlpha
    ctx.font = "600 14px 'DM Sans', system-ui, sans-serif"
    ctx.textAlign = 'center'
    ctx.fillStyle = color
    ctx.shadowColor = color
    ctx.shadowBlur = 12
    ctx.fillText(
      `${state.comboCount}x ${isBuy ? 'BUY' : 'SELL'} STREAK`,
      isBuy ? width * 0.22 : width * 0.78,
      height * 0.22
    )
    ctx.restore()
  }

  ctx.restore()
}
