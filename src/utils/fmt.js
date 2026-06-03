export const fmt = {
  currency: v => {
    if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(1)}M`
    if (v >= 1_000)     return `$${(v / 1_000).toFixed(0)}K`
    return `$${v}`
  },
  pct:    v => `${v > 0 ? '+' : ''}${v.toFixed(1)}%`,
  num:    v => v.toLocaleString(),
  date:   s => new Date(s).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  short:  v => v >= 1_000 ? `${(v/1_000).toFixed(0)}k` : String(v)
}

export const stageColor = stage => ({
  'Closed Won':   '#4caf84',
  'Negotiation':  '#d4a853',
  'Proposal':     '#5b9bd5',
  'Prospecting':  '#a09e99',
}[stage] ?? '#7a7870')
