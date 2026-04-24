import { PROJECTILE, COLORS } from './constants'
import { formatUsd } from '@/lib/formatting'
import { createTrailParticle, type Particle } from './effects'

export interface Projectile {
  x: number
  y: number
  targetX: number
  targetY: number
  startX: number
  startY: number
  speed: number
  radius: number
  color: string
  brightColor: string
  usdAmount: number
  opacity: number
  state: 'flying' | 'impact'
  impactTimer: number
  trailTimer: number
  kind: 'buy' | 'sell'
}

export function createProjectile(
  fromX: number,
  fromY: number,
  toX: number,
  toY: number,
  kind: 'buy' | 'sell',
  volumeUsd: number
): Projectile {
  const isBuy = kind === 'buy'
  const radius = Math.min(
    PROJECTILE.minRadius + Math.log10(volumeUsd + 1) * 10,
    PROJECTILE.maxRadius
  )

  return {
    x: fromX + (isBuy ? 35 : -35),
    y: fromY - 70,
    targetX: toX + (isBuy ? -20 : 20),
    targetY: toY - 70,
    startX: fromX + (isBuy ? 35 : -35),
    startY: fromY - 70,
    speed: PROJECTILE.speed,
    radius,
    color: isBuy ? COLORS.buyGreen : COLORS.sellRed,
    brightColor: isBuy ? COLORS.buyGreenBright : COLORS.sellRedBright,
    usdAmount: volumeUsd,
    opacity: 1,
    state: 'flying',
    impactTimer: 350,
    trailTimer: 0,
    kind,
  }
}

export function updateProjectile(
  p: Projectile,
  dt: number,
  particles: Particle[]
): Projectile {
  if (p.state === 'impact') {
    const impactTimer = p.impactTimer - dt
    return {
      ...p,
      impactTimer,
      opacity: Math.max(0, impactTimer / 350),
    }
  }

  // Move toward target with slight arc
  const dx = p.targetX - p.x
  const dy = p.targetY - p.y
  const dist = Math.sqrt(dx * dx + dy * dy)

  if (dist < p.speed * (dt / 16) + 5) {
    return { ...p, x: p.targetX, y: p.targetY, state: 'impact' }
  }

  const totalDist = Math.sqrt(
    (p.targetX - p.startX) ** 2 + (p.targetY - p.startY) ** 2
  )
  const traveled = totalDist - dist
  const progress = totalDist > 0 ? traveled / totalDist : 0

  // Arc upward in the middle of flight
  const arcHeight = -30 * Math.sin(progress * Math.PI)

  const vx = (dx / dist) * p.speed * (dt / 16)
  const vy = (dy / dist) * p.speed * (dt / 16)

  // Spawn trail particles
  let trailTimer = p.trailTimer - dt
  if (trailTimer <= 0) {
    particles.push(createTrailParticle(p.x, p.y + arcHeight, p.color))
    trailTimer = 30 + Math.random() * 20
  }

  return {
    ...p,
    x: p.x + vx,
    y: p.y + vy,
    trailTimer,
  }
}

export function isProjectileDone(p: Projectile): boolean {
  return p.state === 'impact' && p.impactTimer <= 0
}

export function drawProjectile(ctx: CanvasRenderingContext2D, p: Projectile) {
  // Calculate arc offset for rendering
  let arcY = 0
  if (p.state === 'flying') {
    const totalDist = Math.sqrt(
      (p.targetX - p.startX) ** 2 + (p.targetY - p.startY) ** 2
    )
    const currDist = Math.sqrt(
      (p.targetX - p.x) ** 2 + (p.targetY - p.y) ** 2
    )
    const progress = totalDist > 0 ? (totalDist - currDist) / totalDist : 0
    arcY = -30 * Math.sin(progress * Math.PI)
  }

  const drawX = p.x
  const drawY = p.y + arcY

  ctx.save()
  ctx.globalAlpha = p.opacity

  if (p.state === 'impact') {
    // Shockwave ring
    const progress = 1 - p.impactTimer / 350
    const ringRadius = p.radius + progress * 35
    ctx.strokeStyle = p.color + '66'
    ctx.lineWidth = 2 * (1 - progress)
    ctx.beginPath()
    ctx.arc(drawX, drawY, ringRadius, 0, Math.PI * 2)
    ctx.stroke()

    // Impact flash
    const flashR = p.radius * (1 + progress * 0.8)
    const flash = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, flashR)
    flash.addColorStop(0, p.brightColor + 'cc')
    flash.addColorStop(0.3, p.color + '66')
    flash.addColorStop(1, 'transparent')
    ctx.fillStyle = flash
    ctx.beginPath()
    ctx.arc(drawX, drawY, flashR, 0, Math.PI * 2)
    ctx.fill()
  } else {
    // Outer glow
    ctx.shadowColor = p.color
    ctx.shadowBlur = 25

    // Core orb with multi-stop gradient
    const grad = ctx.createRadialGradient(
      drawX, drawY, 0,
      drawX, drawY, p.radius
    )
    grad.addColorStop(0, '#ffffff')
    grad.addColorStop(0.15, p.brightColor)
    grad.addColorStop(0.4, p.color)
    grad.addColorStop(0.75, p.color + '88')
    grad.addColorStop(1, p.color + '00')
    ctx.fillStyle = grad
    ctx.beginPath()
    ctx.arc(drawX, drawY, p.radius, 0, Math.PI * 2)
    ctx.fill()

    // Inner bright core
    ctx.shadowBlur = 0
    const core = ctx.createRadialGradient(
      drawX - p.radius * 0.15,
      drawY - p.radius * 0.15,
      0,
      drawX,
      drawY,
      p.radius * 0.4
    )
    core.addColorStop(0, 'rgba(255,255,255,0.8)')
    core.addColorStop(0.5, 'rgba(255,255,255,0.2)')
    core.addColorStop(1, 'transparent')
    ctx.fillStyle = core
    ctx.beginPath()
    ctx.arc(drawX, drawY, p.radius * 0.4, 0, Math.PI * 2)
    ctx.fill()

    // USD text
    if (p.radius > 16) {
      ctx.fillStyle = '#ffffff'
      ctx.font = `600 ${Math.max(8, Math.min(p.radius * 0.45, 13))}px 'DM Sans', system-ui, sans-serif`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(formatUsd(p.usdAmount), drawX, drawY)
    }
  }

  ctx.restore()
}
