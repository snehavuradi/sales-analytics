import React, { useEffect, useRef } from 'react'
import { fmt } from '../utils/fmt'

const ACCENT = '#d4a853'
const MUTED  = '#7a7870'
const GREEN  = '#4caf84'
const TEXT   = '#f0ede8'

export default function RevenueChart({ data }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!data || !canvasRef.current) return
    const canvas = canvasRef.current
    const ctx    = canvas.getContext('2d')
    const dpr    = window.devicePixelRatio || 1
    const W      = canvas.offsetWidth
    const H      = canvas.offsetHeight
    canvas.width  = W * dpr
    canvas.height = H * dpr
    ctx.scale(dpr, dpr)

    const PAD  = { top: 20, right: 20, bottom: 40, left: 60 }
    const cW   = W - PAD.left - PAD.right
    const cH   = H - PAD.top  - PAD.bottom
    const maxV = Math.max(...data.map(d => Math.max(d.revenue, d.target))) * 1.1
    const barW = (cW / data.length) * 0.5
    const step = cW / data.length

    ctx.clearRect(0, 0, W, H)

    // Grid lines
    ctx.strokeStyle = 'rgba(255,255,255,0.05)'
    ctx.lineWidth   = 1
    for (let i = 0; i <= 4; i++) {
      const y = PAD.top + cH - (i / 4) * cH
      ctx.beginPath(); ctx.moveTo(PAD.left, y); ctx.lineTo(PAD.left + cW, y); ctx.stroke()
      ctx.fillStyle = MUTED
      ctx.font = '11px DM Mono, monospace'
      ctx.textAlign = 'right'
      ctx.fillText(fmt.currency((i / 4) * maxV), PAD.left - 8, y + 4)
    }

    // Target line
    ctx.setLineDash([4, 4])
    ctx.strokeStyle = 'rgba(255,255,255,0.2)'
    ctx.lineWidth   = 1
    ctx.beginPath()
    data.forEach((d, i) => {
      const x = PAD.left + i * step + step / 2
      const y = PAD.top  + cH - (d.target / maxV) * cH
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
    })
    ctx.stroke()
    ctx.setLineDash([])

    // Bars
    data.forEach((d, i) => {
      const x = PAD.left + i * step + (step - barW) / 2
      const h = (d.revenue / maxV) * cH
      const y = PAD.top + cH - h
      const hit = d.revenue >= d.target

      const grad = ctx.createLinearGradient(0, y, 0, y + h)
      grad.addColorStop(0, hit ? GREEN : ACCENT)
      grad.addColorStop(1, hit ? 'rgba(76,175,132,0.3)' : 'rgba(212,168,83,0.3)')
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.roundRect(x, y, barW, h, [3, 3, 0, 0])
      ctx.fill()

      // X label
      ctx.fillStyle = MUTED
      ctx.font = '11px DM Sans, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(d.month, x + barW / 2, PAD.top + cH + 16)
    })

    // Legend
    const lx = PAD.left + cW - 220
    const ly = PAD.top - 4
    ;[
      [ACCENT, 'Revenue'],
      [GREEN,  'Hit target'],
      ['rgba(255,255,255,0.2)', 'Target line']
    ].forEach(([color, label], i) => {
      const x = lx + i * 76
      ctx.fillStyle = color
      ctx.fillRect(x, ly, 10, 10)
      ctx.fillStyle = MUTED
      ctx.font = '11px DM Sans, sans-serif'
      ctx.textAlign = 'left'
      ctx.fillText(label, x + 14, ly + 9)
    })
  }, [data])

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: '280px', display: 'block' }}
      aria-label="Monthly revenue vs target bar chart"
    />
  )
}
