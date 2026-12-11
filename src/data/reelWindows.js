// Measured from public/img/reel.png (736x734): 14 window centres, polar to the hub at (364,364).
export const REEL_CENTER = { x: 364, y: 364, w: 736, h: 734 }
export const REEL_WINDOWS = Array.from({ length: 14 }, (_, k) => ({
  angle: 14.3 + 25.714 * k, // deg clockwise from top
  radius: 266,
  size: 90
}))
export const STEP = 360 / 14
