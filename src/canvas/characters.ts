import { CHARACTER, COLORS } from './constants'

export interface CharacterState {
  side: 'buy' | 'sell'
  x: number
  y: number
  state: 'idle' | 'attack' | 'hit'
  stateTimer: number
  bobPhase: number
}

export function createCharacter(
  side: 'buy' | 'sell',
  canvasWidth: number,
  canvasHeight: number
): CharacterState {
  return {
    side,
    x: side === 'buy' ? canvasWidth * CHARACTER.leftX : canvasWidth * CHARACTER.rightX,
    y: canvasHeight * CHARACTER.groundY,
    state: 'idle',
    stateTimer: 0,
    bobPhase: side === 'buy' ? 0 : Math.PI,
  }
}

export function updateCharacter(char: CharacterState, dt: number): CharacterState {
  const bobPhase = char.bobPhase + CHARACTER.bobSpeed * dt
  let { state, stateTimer } = char

  if (state !== 'idle') {
    stateTimer -= dt
    if (stateTimer <= 0) {
      state = 'idle'
      stateTimer = 0
    }
  }

  return { ...char, bobPhase, state, stateTimer }
}

export function triggerAttack(char: CharacterState): CharacterState {
  return { ...char, state: 'attack', stateTimer: CHARACTER.lungeDuration }
}

export function triggerHit(char: CharacterState): CharacterState {
  return { ...char, state: 'hit', stateTimer: CHARACTER.hitDuration }
}

function easeOutBack(t: number): number {
  const c1 = 1.70158
  const c3 = c1 + 1
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)
}

export function drawCharacter(ctx: CanvasRenderingContext2D, char: CharacterState) {
  const isBuy = char.side === 'buy'
  const color = isBuy ? COLORS.buyGreen : COLORS.sellRed
  const bobY = Math.sin(char.bobPhase) * CHARACTER.bobAmplitude
  const isAtk = char.state === 'attack'

  let xOff = 0
  let tilt = 0
  if (isAtk) {
    const raw = 1 - char.stateTimer / CHARACTER.lungeDuration
    const arc = easeOutBack(Math.min(raw * 2, 1)) * Math.sin(raw * Math.PI)
    xOff = arc * CHARACTER.lungeDistance * (isBuy ? 1 : -1)
    tilt = arc * 0.1 * (isBuy ? 1 : -1)
  } else if (char.state === 'hit') {
    const t = char.stateTimer / CHARACTER.hitDuration
    xOff = (isBuy ? -18 : 18) * t
    tilt = -0.08 * t * (isBuy ? 1 : -1)
  }

  const x = char.x + xOff
  const y = char.y + bobY
  const h = CHARACTER.height

  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(tilt)
  if (!isBuy) ctx.scale(-1, 1)

  const white = 'rgba(255,255,255,0.9)'
  const whiteDim = 'rgba(255,255,255,0.7)'

  // Glow
  ctx.shadowColor = color
  ctx.shadowBlur = 15

  // === Head ===
  const headY = -h + 28
  const headR = 20
  const faceGrad = ctx.createRadialGradient(0, headY - 4, 0, 0, headY, headR)
  faceGrad.addColorStop(0, color)
  faceGrad.addColorStop(0.55, color + 'aa')
  faceGrad.addColorStop(1, white)
  ctx.fillStyle = faceGrad
  ctx.beginPath()
  ctx.arc(0, headY, headR, 0, Math.PI * 2)
  ctx.fill()

  // Eyes
  ctx.shadowBlur = 0
  ctx.fillStyle = '#000'
  ctx.beginPath()
  ctx.arc(-6, headY - 3, 2.5, 0, Math.PI * 2)
  ctx.arc(6, headY - 3, 2.5, 0, Math.PI * 2)
  ctx.fill()

  ctx.shadowColor = color
  ctx.shadowBlur = 10

  // === Neck ===
  ctx.fillStyle = white
  ctx.fillRect(-5, headY + headR - 3, 10, 12)

  // === Torso ===
  ctx.fillStyle = white
  ctx.beginPath()
  ctx.moveTo(-24, -h + 68)
  ctx.lineTo(24, -h + 68)
  ctx.lineTo(20, -h + 126)
  ctx.lineTo(-20, -h + 126)
  ctx.closePath()
  ctx.fill()

  // === Arms ===
  ctx.lineWidth = 10
  ctx.lineCap = 'round'
  ctx.strokeStyle = whiteDim

  // Front arm
  ctx.beginPath()
  ctx.moveTo(22, -h + 74)
  if (isAtk) {
    ctx.lineTo(55, -h + 70)
    ctx.lineTo(78, -h + 66)
  } else {
    ctx.lineTo(36, -h + 88)
    ctx.lineTo(30, -h + 104)
  }
  ctx.stroke()

  // Back arm
  ctx.beginPath()
  ctx.moveTo(-22, -h + 74)
  ctx.lineTo(-30, -h + 92)
  ctx.lineTo(-26, -h + 108)
  ctx.stroke()

  // === Legs ===
  ctx.lineWidth = 11
  ctx.strokeStyle = whiteDim

  // Front leg
  ctx.beginPath()
  ctx.moveTo(8, -h + 126)
  if (isAtk) {
    ctx.lineTo(24, -h + 156)
    ctx.lineTo(30, -h + 186)
  } else {
    ctx.lineTo(16, -h + 156)
    ctx.lineTo(18, -h + 186)
  }
  ctx.stroke()

  // Back leg
  ctx.beginPath()
  ctx.moveTo(-8, -h + 126)
  if (isAtk) {
    ctx.lineTo(-20, -h + 158)
    ctx.lineTo(-26, -h + 186)
  } else {
    ctx.lineTo(-16, -h + 156)
    ctx.lineTo(-18, -h + 186)
  }
  ctx.stroke()

  ctx.restore()

  // Ground shadow
  ctx.save()
  ctx.fillStyle = 'rgba(0,0,0,0.15)'
  ctx.beginPath()
  ctx.ellipse(char.x, char.y + 4, 30, 7, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}
