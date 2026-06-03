import React from 'react'
import { fmt } from '../utils/fmt'

const s = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '1px',
    background: 'var(--border)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    overflow: 'hidden',
  },
  card: {
    background: 'var(--surface)',
    padding: '1.5rem 1.25rem',
  },
  label: {
    fontSize: '11px',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: 'var(--muted)',
    marginBottom: '0.5rem',
  },
  value: {
    fontFamily: 'var(--mono)',
    fontSize: '26px',
    fontWeight: 500,
    color: 'var(--text)',
    lineHeight: 1.1,
  },
  delta: positive => ({
    display: 'inline-block',
    marginTop: '0.4rem',
    fontSize: '12px',
    fontFamily: 'var(--mono)',
    color: positive ? 'var(--green)' : 'var(--red)',
  })
}

const KPIs = [
  { key: 'totalRevenue',  label: 'Total Revenue',   fmt: fmt.currency, deltaKey: 'revenueGrowth' },
  { key: 'totalDeals',    label: 'Deals Closed',    fmt: fmt.num,      deltaKey: 'dealGrowth' },
  { key: 'avgDealSize',   label: 'Avg Deal Size',   fmt: fmt.currency, deltaKey: 'dealSizeGrowth' },
  { key: 'winRate',       label: 'Win Rate',        fmt: v => `${v}%`, deltaKey: 'winRateGrowth' },
  { key: 'pipeline',      label: 'Pipeline Value',  fmt: fmt.currency, deltaKey: 'pipelineGrowth' },
]

export default function SummaryCards({ data }) {
  if (!data) return null
  return (
    <div style={s.grid}>
      {KPIs.map(({ key, label, fmt: f, deltaKey }) => {
        const delta = data[deltaKey]
        return (
          <div key={key} style={s.card}>
            <div style={s.label}>{label}</div>
            <div style={s.value}>{f(data[key])}</div>
            <div style={s.delta(delta >= 0)}>{fmt.pct(delta)} vs last year</div>
          </div>
        )
      })}
    </div>
  )
}
