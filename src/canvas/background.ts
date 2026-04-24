let cachedBg: OffscreenCanvas | null = null
let cachedWidth = 0
let cachedHeight = 0

export function drawBackground(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
) {
  if (cachedBg && cachedWidth === width && cachedHeight === height) {
    ctx.drawImage(cachedBg, 0, 0)
    return
  }

  cachedBg = new OffscreenCanvas(width, height)
  cachedWidth = width
  cachedHeight = height
  const c = cachedBg.getContext('2d')!

  // Pure black
  c.fillStyle = '#000000'
  c.fillRect(0, 0, width, height)

  // Subtle atmospheric glow from above — very dark blue
  const atmo = c.createRadialGradient(
    width / 2, -height * 0.15, 0,
    width / 2, -height * 0.15, height * 0.9
  )
  atmo.addColorStop(0, 'rgba(15, 15, 40, 0.35)')
  atmo.addColorStop(0.5, 'rgba(8, 8, 20, 0.15)')
  atmo.addColorStop(1, 'transparent')
  c.fillStyle = atmo
  c.fillRect(0, 0, width, height)

  // Ground plane with perspective fade
  const groundY = height * 0.78
  const gnd = c.createLinearGradient(0, groundY - 2, 0, height)
  gnd.addColorStop(0, 'rgba(255, 255, 255, 0.03)')
  gnd.addColorStop(0.01, 'rgba(255, 255, 255, 0.015)')
  gnd.addColorStop(1, 'transparent')
  c.fillStyle = gnd
  c.fillRect(0, groundY - 2, width, height - groundY + 2)

  ctx.drawImage(cachedBg, 0, 0)
}

export function invalidateBackground() {
  cachedBg = null
}
