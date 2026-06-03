import React, { useState } from 'react'
import { fmt, stageColor } from '../utils/fmt'

const th = {
  fontSize: '11px', letterSpacing: '0.06em', textTransform: 'uppercase',
  color: 'var(--muted)', padding: '0 12px 10px', textAlign: 'left', whiteSpace: 'nowrap'
}
const td = {
  padding: '10px 12px', borderTop: '1px solid var(--border)', fontSize: '13px'
}

export default function DealsTable({ data }) {
  const [sort, setSort]   = useState('value')
  const [asc,  setAsc]    = useState(false)
  const [filter, setFilter] = useState('')

  if (!data) return null

  const sorted = [...data]
    .filter(d =>
      !filter ||
      d.company.toLowerCase().includes(filter.toLowerCase()) ||
      d.rep.toLowerCase().includes(filter.toLowerCase()) ||
      d.stage.toLowerCase().includes(filter.toLowerCase())
    )
    .sort((a, b) => {
      const av = a[sort], bv = b[sort]
      if (typeof av === 'number') return asc ? av - bv : bv - av
      return asc ? String(av).localeCompare(bv) : String(bv).localeCompare(av)
    })

  const col = key => ({
    ...th,
    cursor: 'pointer',
    color: sort === key ? 'var(--accent)' : 'var(--muted)',
    userSelect: 'none',
  })

  const toggle = key => { if (sort === key) setAsc(a => !a); else { setSort(key); setAsc(false) } }

  return (
    <div>
      <input
        value={filter}
        onChange={e => setFilter(e.target.value)}
        placeholder="Filter by company, rep, stage…"
        style={{
          width: '100%', marginBottom: '1rem',
          background: 'var(--surface2)', border: '1px solid var(--border)',
          borderRadius: 'var(--radius)', padding: '8px 12px',
          color: 'var(--text)', fontSize: '13px', outline: 'none',
          fontFamily: 'var(--sans)'
        }}
      />
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', whiteSpace: 'nowrap' }}>
          <thead>
            <tr>
              {[['company','Company'],['rep','Rep'],['product','Product'],
                ['value','Value'],['stage','Stage'],['region','Region'],['closedAt','Date']
               ].map(([key, label]) => (
                <th key={key} style={col(key)} onClick={() => toggle(key)}>
                  {label} {sort === key ? (asc ? '↑' : '↓') : ''}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map(d => (
              <tr key={d.id} style={{ transition: 'background 0.1s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--surface2)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <td style={{ ...td, fontWeight: 500 }}>{d.company}</td>
                <td style={{ ...td, color: 'var(--muted2)' }}>{d.rep}</td>
                <td style={{ ...td, color: 'var(--muted2)' }}>{d.product}</td>
                <td style={{ ...td, fontFamily: 'var(--mono)', color: 'var(--accent)' }}>
                  {fmt.currency(d.value)}
                </td>
                <td style={td}>
                  <span style={{
                    display: 'inline-block', padding: '2px 8px',
                    borderRadius: '4px', fontSize: '11px', fontWeight: 500,
                    background: stageColor(d.stage) + '22',
                    color: stageColor(d.stage),
                    border: `1px solid ${stageColor(d.stage)}44`
                  }}>
                    {d.stage}
                  </span>
                </td>
                <td style={{ ...td, color: 'var(--muted2)' }}>{d.region}</td>
                <td style={{ ...td, fontFamily: 'var(--mono)', fontSize: '12px', color: 'var(--muted)' }}>
                  {fmt.date(d.closedAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
