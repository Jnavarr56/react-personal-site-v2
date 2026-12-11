import { useEffect, useRef } from 'react'

const ink = '#1a1d1d'
const steel = '#929590'
const coral = '#ff7057'
const dim = '#515754'

function path(ctx, points, { fill, stroke, width = 1, closed = false } = {}) {
  ctx.beginPath()
  points.forEach(([x, y], index) => {
    if (index === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  })
  if (closed) ctx.closePath()
  if (fill) {
    ctx.fillStyle = fill
    ctx.fill()
  }
  if (stroke) {
    ctx.strokeStyle = stroke
    ctx.lineWidth = width
    ctx.stroke()
  }
}

function line(ctx, points, stroke = dim, width = 1) {
  path(ctx, points, { stroke, width })
}

function face(ctx, points, fill, stroke, width = 1) {
  path(ctx, points, { fill, stroke, width, closed: true })
}

function dot(ctx, [x, y], radius, fill) {
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, 2 * Math.PI)
  ctx.fillStyle = fill
  ctx.fill()
}

function dotField(ctx, width, height, step) {
  for (let x = step / 2; x < width; x += step) {
    for (let y = step / 2; y < height; y += step) {
      const distance = Math.hypot((x / width - 0.5) * 1.55, (y / height - 0.5) * 1.55)
      const opacity = Math.max(0, 0.4 * (1 - distance))
      dot(ctx, [x, y], 0.85, `rgba(157, 164, 154, ${opacity})`)
    }
  }
}

function projection(originX, originY, scale = 1) {
  return (u, v, z = 0) => [
    originX + (u - v) * scale,
    originY + ((u + v) * 0.45 - z) * scale,
  ]
}

// A box consists of its top face and the two faces visible from the front.
function box(ctx, project, u, v, length, depth, z, height, colors) {
  const corners = (level) => [
    project(u, v, level),
    project(u + length, v, level),
    project(u + length, v + depth, level),
    project(u, v + depth, level),
  ]
  const base = corners(z)
  const top = corners(z + height)
  face(ctx, [top[3], top[2], base[2], base[3]], colors.left, colors.edge)
  face(ctx, [top[1], top[2], base[2], base[1]], colors.right, colors.edge)
  face(ctx, top, colors.top, colors.edge)
}

const boardColors = { top: '#232726', left: '#353a38', right: '#262a29', edge: '#858a83' }
const coldCube = { top: '#4a504b', left: '#333834', right: '#272b29', edge: '#a3a59a' }
const hotCube = { top: '#fd8065', left: '#c9513e', right: '#933e32', edge: '#ffa58b' }

function square(ctx, project, u, v, size, z, color, width) {
  path(ctx, [
    project(u, v, z), project(u + size, v, z),
    project(u + size, v + size, z), project(u, v + size, z),
  ], { closed: true, stroke: color, width })
}

function platform(ctx, project, level, size, grating) {
  const half = size / 2
  const top = level + 7
  box(ctx, project, -half, -half, size, size, level, 7, boardColors)
  square(ctx, project, -half + 5, -half + 5, size - 10, top, '#626963', 0.8)

  for (let n = -half + 14; n < half - 5; n += 13) {
    line(ctx, [project(n, -half + 6, top), project(n, half - 6, top)], '#414842', 0.7)
    line(ctx, [project(-half + 6, n, top), project(half - 6, n, top)], '#414842', 0.7)
    if (grating) {
      line(ctx, [project(n, half, level + 2), project(n, half, top - 1)], steel, 1.2)
      line(ctx, [project(half, n, level + 2), project(half, n, top - 1)], '#747b73', 1.1)
    }
  }
  for (const u of [-half + 8, half - 8]) {
    for (const v of [-half + 8, half - 8]) dot(ctx, project(u, v, top), 1.8, steel)
  }
}

function circuit(ctx, project, coords, z, color) {
  const projected = coords.map(([u, v]) => project(u, v, z))
  line(ctx, projected, color, 1.35)
  dot(ctx, projected[0], 1.9, color)
  dot(ctx, projected[projected.length - 1], 1.9, color)
}

function ventedCube(ctx, project, u, v, size, level, height, colors) {
  box(ctx, project, u, v, size, size, level, height, colors)
  square(ctx, project, u + 4, v + 4, size - 8, level + height, colors.edge, 0.75)
  for (let n = 4; n < size - 2; n += 4.5) {
    line(ctx, [project(u + n, v + size, level + 3), project(u + n, v + size, level + height - 4)], colors.edge, 0.65)
  }
}

function callout(ctx, start, elbow, endX, label, highlight, small) {
  const color = highlight ? coral : '#b1b3a9'
  line(ctx, [start, elbow, [endX, elbow[1]]], highlight ? '#b56854' : '#767d73', 0.85)
  dot(ctx, start, 2.05, color)
  ctx.fillStyle = color
  ctx.font = `${small ? 15 : 12}px ui-monospace, "SFMono-Regular", Consolas, monospace`
  ctx.textBaseline = 'middle'
  ctx.fillText(label, endX + 6, elbow[1])
}

function drawStack(ctx, lang, small) {
  const project = projection(261, 331, 1.02)
  dotField(ctx, 620, 475, 15)

  ctx.setLineDash([2, 5])
  square(ctx, project, -92, -92, 184, -18, '#606960', 0.9)
  ctx.setLineDash([])

  platform(ctx, project, 0, 170, true)
  for (const [u, v] of [[-53, -48], [28, -42], [-41, 28], [27, 22]]) {
    ventedCube(ctx, project, u, v, 24, 7, 12, coldCube)
  }
  circuit(ctx, project, [[-69, 42], [-69, 55], [-22, 55], [-22, 69], [12, 69]], 7, '#a98b78')

  ctx.setLineDash([3, 5])
  for (const [u, v] of [[-65, 65], [65, 65], [65, -65]]) {
    line(ctx, [project(u, v, 9), project(u, v, 71)], '#72786d', 0.85)
  }
  ctx.setLineDash([])

  platform(ctx, project, 71, 154, true)
  for (const v of [-51, -18, 15]) {
    box(ctx, project, -48, v, 88, 18, 78, 9, coldCube)
    for (let u = -40; u < 32; u += 8) {
      line(ctx, [project(u, v + 3, 87), project(u, v + 14, 87)], '#a2a59b', 0.9)
    }
  }
  for (let i = 0; i < 4; i++) {
    const coord = -56 + i * 10
    line(ctx, [project(coord, 77, 74), project(coord + 5, 77, 74)], coral, 2)
  }

  ctx.setLineDash([3, 5])
  for (const [u, v] of [[-62, 62], [62, 62], [62, -62]]) {
    line(ctx, [project(u, v, 89), project(u, v, 148)], '#72786d', 0.85)
  }
  ctx.setLineDash([])

  platform(ctx, project, 148, 146, false)
  circuit(ctx, project, [[-49, -44], [-49, 38], [-26, 38], [-26, 59], [16, 59]], 155, '#ba6a53')
  circuit(ctx, project, [[57, -41], [57, 19], [33, 19], [33, 48], [56, 48]], 155, '#c87961')
  ventedCube(ctx, project, -59, -48, 19, 155, 17, coldCube)
  ventedCube(ctx, project, 26, -52, 23, 155, 23, coldCube)
  box(ctx, project, -33, -30, 55, 55, 155, 5, coldCube)
  ventedCube(ctx, project, -29, -26, 47, 160, 50, hotCube)
  square(ctx, project, -20, -17, 29, 210, '#ffb49c', 0.85)
  ventedCube(ctx, project, -30, 42, 15, 155, 12, coldCube)
  ventedCube(ctx, project, 33, 30, 16, 155, 11, coldCube)

  const labels = lang === 'es'
    ? ['Aplicaciones', 'Kubernetes', 'Infraestructura']
    : ['Applications', 'Kubernetes', 'Infrastructure']
  callout(ctx, project(18, -26, 202), [398, 84], 437, labels[0], true, small)
  callout(ctx, project(77, -44, 77), [430, 229], 461, labels[1], false, small)
  callout(ctx, project(85, -35, 4), [416, 367], 435, labels[2], false, small)
}

function drawPipeline(ctx) {
  const project = projection(204, 113)
  // Two queued runs converge at a single state lock.
  const route = (coords, color) => {
    path(ctx, coords, { stroke: color, width: 1.6 })
    dot(ctx, coords.at(-1), 2.4, color)
  }
  route([[53, 87], [87, 87], [113, 111], [157, 111]], '#939a90')
  route([[66, 143], [94, 143], [117, 120], [157, 120]], '#727971')
  route([[254, 116], [287, 116], [310, 92], [352, 92]], coral)
  for (const [x, y] of [[44, 87], [57, 143], [361, 92]]) {
    const terminal = projection(x, y, 0.85)
    box(ctx, terminal, -7, -7, 14, 14, 0, 7, x > 300 ? hotCube : coldCube)
  }
  platform(ctx, project, -14, 63, true)
  box(ctx, project, -21, -20, 42, 40, -7, 24, hotCube)
  // The lock shackle rises from the top of the centered block.
  ctx.beginPath()
  ctx.moveTo(190, 96)
  ctx.lineTo(190, 78)
  ctx.bezierCurveTo(190, 54, 217, 54, 217, 78)
  ctx.lineTo(217, 95)
  ctx.strokeStyle = '#ffc3af'
  ctx.lineWidth = 4
  ctx.stroke()
  line(ctx, [project(0, 20, 1), project(0, 20, 8)], ink, 2)
  dot(ctx, project(0, 20, 9), 2, ink)
}

function drawCloud(ctx) {
  const ice = { top: '#a9cbd0', left: '#627e87', right: '#425d67', edge: '#c1d7d6' }
  const blueSteel = { top: '#53666b', left: '#39494e', right: '#2b383d', edge: '#8caaa9' }
  for (const x of [112, 309]) {
    const project = projection(x, 98, 0.92)
    platform(ctx, project, -7, 72, true)
    for (const [u, v, h] of [[-22, -21, 29], [6, -21, 34], [-22, 8, 19]]) {
      ventedCube(ctx, project, u, v, 18, 0, h, blueSteel)
    }
    ventedCube(ctx, project, 6, 8, 18, 0, 23, ice)
    const inbound = x < 210 ? 187 : 234
    line(ctx, [[x, 128], [x, 139], [inbound, 168]], '#9fbfc1', 1.5)
    dot(ctx, [x, 129], 2, '#b7d5d4')
  }
  const gateway = projection(210, 169)
  box(ctx, gateway, -13, -13, 26, 26, -2, 7, blueSteel)
  ventedCube(ctx, gateway, -8, -8, 16, 5, 10, ice)
}

function drawObservability(ctx) {
  const sage = { top: '#b4c69d', left: '#879775', right: '#65795f', edge: '#d7dfc1' }
  const origins = [[79, 76], [210, 76], [341, 76]]
  line(ctx, [[79, 73], [341, 73]], '#a1b291', 1.2)
  for (const [index, [x, y]] of origins.entries()) {
    const project = projection(x, y)
    box(ctx, project, -17, -17, 34, 34, 0, 6, boardColors)
    ventedCube(ctx, project, -9, -9, 18, 6, 14, index === 1 ? sage : coldCube)
    ctx.setLineDash([2, 4])
    line(ctx, [[x, 93], [x, 121 + index * 16]], '#93a787', 0.9)
    ctx.setLineDash([])
  }
  const spans = [
    [56, 361, 121, '#8fa285'], [87, 232, 137, '#657c66'],
    [126, 185, 153, '#a2b18c'], [210, 306, 153, '#9ba98b'],
    [239, 280, 169, '#71896e'],
  ]
  for (const [start, end, y, color] of spans) {
    ctx.fillStyle = color
    ctx.fillRect(start, y - 3, end - start, 6)
    line(ctx, [[start, y - 3], [start, y + 3]], '#d9dfc4', 1.3)
  }
}

const projects = {
  pipeline: { draw: drawPipeline, background: '#302522' },
  cloud: { draw: drawCloud, background: '#202b30' },
  observability: { draw: drawObservability, background: '#252d27' },
}

function Diagram({ width, height, draw, lang, className, background }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    function paint() {
      const bounds = canvas.getBoundingClientRect()
      if (!bounds.width || !bounds.height) return
      const density = Math.min(window.devicePixelRatio || 1, 3)
      canvas.width = Math.round(bounds.width * density)
      canvas.height = Math.round(bounds.height * density)
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      const scale = Math.min(canvas.width / width, canvas.height / height)
      ctx.setTransform(scale, 0, 0, scale, (canvas.width - width * scale) / 2, (canvas.height - height * scale) / 2)
      ctx.lineJoin = 'round'
      ctx.lineCap = 'round'
      if (background) {
        ctx.fillStyle = background
        ctx.fillRect(0, 0, width, height)
        dotField(ctx, width, height, 13)
      }
      draw(ctx, lang, bounds.width < 400)
    }
    paint()
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', paint)
      return () => window.removeEventListener('resize', paint)
    }
    const observer = new ResizeObserver(paint)
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [draw, width, height, lang, background])

  return <canvas ref={canvasRef} width={width} height={height} className={className} aria-hidden="true"
    style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: `${width} / ${height}` }} />
}

export function PlatformDrawing({ lang = 'en', className }) {
  return <Diagram width={620} height={475} draw={drawStack} lang={lang} className={className} />
}

export function ProjectDrawing({ kind, lang = 'en', className }) {
  return <Diagram width={420} height={210} {...(projects[kind] ?? projects.cloud)} lang={lang} className={className} />
}
