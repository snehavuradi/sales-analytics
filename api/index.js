const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

// ── Seed data generators ──────────────────────────────────────────────────────

const products = ['Pro Plan', 'Starter Plan', 'Enterprise', 'Add-ons', 'Consulting']
const regions  = ['North America', 'Europe', 'Asia Pacific', 'Latin America']
const reps     = ['Alex Kim', 'Priya Nair', 'Jordan Lee', 'Sofia Reyes', 'Marcus Chen']

function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min }

function genMonthlyRevenue() {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  return months.map((month, i) => ({
    month,
    revenue: rand(180000, 420000),
    target:  300000 + i * 8000,
    deals:   rand(18, 60)
  }))
}

function genTopDeals() {
  return Array.from({ length: 12 }, (_, i) => ({
    id: `DEAL-${1000 + i}`,
    company:  ['Acme Corp','Globex','Initech','Umbrella Ltd','Stark Industries',
               'Wayne Ent.','Pied Piper','Hooli','Dunder Mifflin','Nakatomi Co',
               'Los Pollos','Bluth Co'][i],
    rep:      reps[i % reps.length],
    product:  products[i % products.length],
    value:    rand(12000, 280000),
    stage:    ['Closed Won','Closed Won','Negotiation','Proposal','Prospecting'][i % 5],
    region:   regions[i % regions.length],
    closedAt: new Date(2024, rand(0, 11), rand(1, 28)).toISOString().split('T')[0]
  }))
}

function genRegionBreakdown() {
  return regions.map(region => ({
    region,
    revenue: rand(400000, 1200000),
    deals:   rand(40, 160),
    growth:  parseFloat((Math.random() * 40 - 10).toFixed(1))
  }))
}

function genProductMix() {
  return products.map(product => ({
    product,
    revenue:    rand(200000, 800000),
    units:      rand(50, 500),
    avgDeal:    rand(2000, 25000)
  }))
}

function genSummary() {
  return {
    totalRevenue:   2847500,
    revenueGrowth:  18.4,
    totalDeals:     342,
    dealGrowth:     12.1,
    avgDealSize:    8326,
    dealSizeGrowth: 5.6,
    winRate:        38.2,
    winRateGrowth:  2.3,
    pipeline:       4200000,
    pipelineGrowth: 22.7
  }
}

// ── Routes ────────────────────────────────────────────────────────────────────

app.get('/api/summary',           (_, res) => res.json(genSummary()))
app.get('/api/revenue/monthly',   (_, res) => res.json(genMonthlyRevenue()))
app.get('/api/deals',             (_, res) => res.json(genTopDeals()))
app.get('/api/regions',           (_, res) => res.json(genRegionBreakdown()))
app.get('/api/products',          (_, res) => res.json(genProductMix()))

app.get('/api/health', (_, res) => res.json({ status: 'ok', ts: new Date() }))

const PORT = process.env.PORT || 3001
app.listen(PORT, () => console.log(`API listening on :${PORT}`))

module.exports = app
