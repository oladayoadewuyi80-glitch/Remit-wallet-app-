import { useState } from 'react'

export default function App() {
  return (
    <div style={{ background: '#F6F8FB', minHeight: '100vh', fontFamily: 'Inter, system-ui, sans-serif', paddingBottom: 40 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 20px 10px' }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <div style={{ width: 38, height: 38, borderRadius: 12, background: '#0F2A5A', color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 800 }}>R</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 17, color: '#0F172A' }}>Remit Wallet</div>
            <div style={{ fontSize: 12, color: '#64748B' }}>Hello, Oladayo 👋</div>
          </div>
        </div>
        <div style={{ width: 38, height: 38, borderRadius: '50%', background: '#E0E7FF', display: 'grid', placeItems: 'center', fontSize: 18 }}>🔔</div>
      </div>

      {/* Balance Card */}
      <div style={{ margin: '14px 20px', background: 'linear-gradient(135deg, #0F2A5A, #1E4ED8)', borderRadius: 24, padding: 22, color: '#fff', boxShadow: '0 12px 30px rgba(15,42,90,0.25)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', opacity: 0.85, fontSize: 13 }}>
          <span>Total Balance</span><span>••• 👁️</span>
        </div>
        <div style={{ fontSize: 38, fontWeight: 800, margin: '10px 0 16px' }}>₦250,000</div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ flex: 1, background: 'rgba(255,255,255,0.15)', borderRadius: 14, padding: '10px 12px' }}>
            <div style={{ fontSize: 11, opacity: 0.8 }}>USD</div><div style={{ fontWeight: 700 }}>$165.00</div>
          </div>
          <div style={{ flex: 1, background: 'rgba(255,255,255,0.15)', borderRadius: 14, padding: '10px 12px' }}>
            <div style={{ fontSize: 11, opacity: 0.8 }}>GBP</div><div style={{ fontWeight: 700 }}>£130.00</div>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: 12, padding: '0 20px' }}>
        <button style={{ flex: 1, background: '#2563EB', color: '#fff', border: 0, padding: 15, borderRadius: 16, fontWeight: 700, fontSize: 15 }}>↗ Send Money</button>
        <button style={{ flex: 1, background: '#fff', color: '#0F172A', border: '1px solid #E2E8F0', padding: 15, borderRadius: 16, fontWeight: 700, fontSize: 15 }}>↓ Receive</button>
      </div>

      {/* Recent Activity */}
      <div style={{ padding: '22px 20px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
          <b style={{ fontSize: 16 }}>Recent Activity</b><span style={{ color: '#2563EB', fontSize: 13, fontWeight: 600 }}>See all</span>
        </div>
        {[
          { n: 'Mum', s: 'Received • Today', a: '+₦50,000', c: '#FFE4E6', e: '👩' },
          { n: 'Tunde', s: 'Sent • Yesterday', a: '-₦20,000', c: '#DBEAFE', e: '👨' },
          { n: 'Exchange rate', s: '₦1,500 / $1', a: 'Live', c: '#DCFCE7', e: '💱' },
        ].map(x => (
          <div key={x.n} style={{ background: '#fff', borderRadius: 16, padding: 14, display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10, boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: x.c, display: 'grid', placeItems: 'center', fontSize: 20 }}>{x.e}</div>
            <div style={{ flex: 1 }}><div style={{ fontWeight: 700 }}>{x.n}</div><div style={{ fontSize: 12, color: '#64748B' }}>{x.s}</div></div>
            <b>{x.a}</b>
          </div>
        ))}
      </div>
    </div>
  )
            }
