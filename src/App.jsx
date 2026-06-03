import React, { useState } from 'react'
import { useApi } from './hooks/useApi'
import SummaryCards from './components/SummaryCards'
import RevenueChart from './components/RevenueChart'
import DealsTable from './components/DealsTable'

const s = {
  app: {
    minHeight: '100vh',
    background: 'var(--bg)',
    color: 'var(--text)',
    fontFamily: 'var(--sans)',
  },
  header: {
    borderBottom: '1px solid var(--border)',
    padding: '1.25rem 2rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    fontFamily: 'var(--serif)',
    fontSize: '22px',
    fontWeight: 300,
    letterSpacing: '-0.02em',
    color: 'var(--text)',
  },
  dot: {
    display: 'inline-block',
    width: '7px',
    height: '7px',
    borderRadius: '50%',
    background: 'var(--accent)',
    marginRight: '10px',
    verticalAlign: 'middle',
  },
  badge: {
    fontSize: '11px',
    fontFamily: 'var(--mono)',
    color: 'var(--green)',
    background: 'rgba(76,175,132,0.1)',
    border: '1px solid rgba(76,175,132,0.2)',
    borderRadius: '4px',
    padding: '3px 10px',
  },
  main: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },
  section: {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    padding: '1.5rem',
  },
  sectionTitle: {
    fontFamily: 'var(--serif)',
    fontSize: '16px',
    fontWeight: 300,
    color: 'var(--muted2)',
    marginBottom: '1.25rem',
    letterSpacing: '0.01em',
  },
  tabs: {
    display: 'flex',
    gap: '4px',
    marginBottom: '1.5rem',
    borderBottom: '1px solid var(--border)',
    paddingBottom: '0',
  },
  tab: active => ({
    padding: '8px 16px',
    fontSize: '13px',
    fontFamily: 'var(--sans)',
    cursor: 'pointer',
    background: 'none',
    border: 'none',
    borderBottom: active ? '2px solid var(--accent)' : '2px solid transparent',
    color: active ? 'var(--accent)' : 'var(--muted)',
    marginBottom: '-1px',
    transition: 'color 0.15s',
  }),
  loading: {
    color: 'var(--muted)',
    fontFamily: 'var(--mono)',
    fontSize: '13px',
    padding: '2rem',
    textAlign: 'center',
  }
}

function Loader() {
  return <div style={s.loading}>loading…</div>
}

export default function App() {
  const [tab, setTab] = useState('overview')
  const summary = useApi('/summary')
  const revenue = useApi('/revenue/monthly')
  const deals   = useApi('/deals')

  return (
    <div style={s.app}>
      <header style={s.header}>
        <div style={s.logo}>
          <span style={s.dot} />
          Pulse Analytics
        </div>
        <span style={s.badge}>● Live</span>
      </header>

      <main style={s.main}>
        {/* KPI Cards */}
        {summary.loading ? <Loader /> : <SummaryCards data={summary.data} />}

        {/* Tabs */}
        <div style={s.section}>
          <div style={s.tabs}>
            {['overview', 'deals'].map(t => (
              <button key={t} style={s.tab(tab === t)} onClick={() => setTab(t)}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          {tab === 'overview' && (
            <>
              <div style={s.sectionTitle}>Monthly Revenue vs Target — FY 2024</div>
              {revenue.loading ? <Loader /> : <RevenueChart data={revenue.data} />}
            </>
          )}

          {tab === 'deals' && (
            <>
              <div style={s.sectionTitle}>All Deals</div>
              {deals.loading ? <Loader /> : <DealsTable data={deals.data} />}
            </>
          )}
        </div>
      </main>
    </div>
  )
}