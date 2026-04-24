export interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  size: number
  color: string
  type: 'spark' | 'ring' | 'trail'
}

export function createImpactParticles(
  x: number, y: number, color: string, count: number
): Particle[] {
  const particles: Particle[] = []
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5
    const speed = 1.5 + Math.random() * 3.5
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.5,
      life: 400 + Math.random() * 300,
      maxLife: 700,
      size: 1.5 + Math.random() * 3,
      color,
      type: 'spark',
    })
  }
  return particles
}

export function createImpactRing(x: number, y: number, color: string): Particle {
  return {
    x, y, vx: 0, vy: 0,
    life: 400, maxLife: 400,
    size: 5, color, type: 'ring',
  }
}

export function createTrailParticle(x: number, y: number, color: string): Particle {
  return {
    x: x + (Math.random() - 0.5) * 6,
    y: y + (Math.random() - 0.5) * 6,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    life: 200 + Math.random() * 100,
    maxLife: 300,
    size: 1 + Math.random() * 2,
    color, type: 'trail',
  }
}

export function updateParticle(p: Particle, dt: number): Particle {
  const factor = dt / 16
  return {
    ...p,
    x: p.x + p.vx * factor,
    y: p.y + p.vy * factor,
    vy: p.type === 'spark' ? p.vy + 0.05 * factor : p.vy,
    life: p.life - dt,
  }
}

export function isParticleDead(p: Particle): boolean {
  return p.life <= 0
}

export function drawParticle(ctx: CanvasRenderingContext2D, p: Particle) {
  const alpha = Math.max(0, p.life / p.maxLife)
  ctx.save()
  ctx.globalAlpha = alpha

  if (p.type === 'ring') {
    const progress = 1 - p.life / p.maxLife
    const radius = p.size + progress * 50
    ctx.strokeStyle = p.color
    ctx.lineWidth = Math.max(0.5, 2.5 * (1 - progress))
    ctx.shadowColor = p.color
    ctx.shadowBlur = 8
    ctx.beginPath()
    ctx.arc(p.x, p.y, radius, 0, Math.PI * 2)
    ctx.stroke()
  } else {
    ctx.fillStyle = p.type === 'trail' ? p.color + '88' : p.color
    ctx.shadowColor = p.color
    ctx.shadowBlur = p.type === 'spark' ? 5 : 3
    ctx.beginPath()
    ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2)
    ctx.fill()
  }

  ctx.restore()
}

// Screen shake
export interface ScreenShake {
  intensity: number
  duration: number
  timer: number
}

export function createScreenShake(intensity: number, duration = 200): ScreenShake {
  return { intensity, duration, timer: duration }
}

export function updateScreenShake(shake: ScreenShake, dt: number): ScreenShake {
  return { ...shake, timer: Math.max(0, shake.timer - dt) }
}

export function getShakeOffset(shake: ScreenShake): { x: number; y: number } {
  if (shake.timer <= 0) return { x: 0, y: 0 }
  const t = shake.timer / shake.duration
  const i = shake.intensity * t
  return {
    x: (Math.random() - 0.5) * i * 2,
    y: (Math.random() - 0.5) * i * 2,
  }
}
