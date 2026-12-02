import { useState } from 'react'

export default function App() {
  const [showSend, setShowSend] = useState(false)
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [balance, setBalance] = useState(250000)
  const [history, setHistory] = useState([
    { n: 'Mum', s: 'Received • Today', a: '+₦50,000', c: '#FFE4E6', e: '👩' },
    { n: 'Tunde', s: 'Sent • Yesterday', a: '-₦20,000', c: '#DBEAFE', e: '👨' },
    { n: 'Exchange rate', s: '₦1,500 / $1', a: 'Live', c: '#DCFCE7', e: '💱' },
  ])

  const doSend = () => {
    const amt = Number(amount)
    if (!name || !amt || amt <= 0) return alert('Enter name and valid amount')
    if (amt > balance) return alert('Insufficient balance')
    setBalance(balance - amt)
    setHistory([{ n: name, s: 'Sent • Just now', a: `-₦${amt.toLocaleString()}`, c: '#DBEAFE', e: '👨' }, ...history])
    setShowSend(false); setName(''); setAmount('')
    alert(`Sent ₦${amt.toLocaleString()} to ${name} ✅`)
  }

  if (showSend) {
    return (
      <div style={{ background: '#F6F8FB', minHeight: '100vh', fontFamily: 'Inter, system-ui, sans-serif', padding: 20 }}>
        <button onClick={() => setShowSend(false)} style={{ border: 0, background: 'none', fontSize: 16, fontWeight: 700 }}>← Back</button>
        <h2 style={{ marginTop: 20 }}>Send Money</h2>
        <p style={{ color: '#64748B', fontSize: 13 }}>Balance: ₦{balance.toLocaleString()}</p>
        <label style={{ fontSize: 13, fontWeight: 600 }}>Receiver Name</label>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Tunde" style={{ width: '100%', padding: 15, borderRadius: 14, border: '1px solid #E2E8F0', margin: '8px 0 16px', boxSizing: 'border-box' }} />
        <label style={{ fontSize: 13, fontWeight: 600 }}>Amount (₦)</label>
        <input value={amount} onChange={e => setAmount(e.target.value)} type="number" placeholder="e.g. 20000" style={{ width: '100%', padding: 15, borderRadius: 14, border: '1px solid #E2E8F0', margin: '8px 0 20px', boxSizing: 'border-box' }} />
        <button onClick={doSend} style={{ width: '100%', background: '#2563EB', color: '#fff', border: 0, padding: 16, borderRadius: 16, fontWeight: 700, fontSize: 16 }}>Send ₦{amount ? Number(amount).toLocaleString() : '0'}</button>
      </div>
    )
  }

  return (
    <div style={{ background: '#F6F8FB', minHeight: '100vh', fontFamily: 'Inter, system-ui, sans-serif', paddingBottom: 40 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 20px 10px' }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <div style={{ width: 38, height: 38, borderRadius: 12, background: '#0F2A5A', color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 800 }}>R</div>
          <div><div style={{ fontWeight: 800, fontSize: 17 }}>Remit Wallet</div><div style={{ fontSize: 12, color: '#64748B' }}>Hello, Oladayo 👋</div></div>
        </div>
        <div style={{ width: 38, height: 38, borderRadius: '50%', background: '#E0E7FF', display: 'grid', placeItems: 'center' }}>🔔</div>
      </div>
      <div style={{ margin: '14px 20px', background: 'linear-gradient(135deg, #0F2A5A, #1E4ED8)', borderRadius: 24, padding: 22, color: '#fff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, opacity: 0.85 }}><span>Total Balance</span><span>••• 👁️</span></div>
        <div style={{ fontSize: 38, fontWeight: 800, margin: '10px 0 16px' }}>₦{balance.toLocaleString()}</div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ flex: 1, background: 'rgba(255,255,255,0.15)', borderRadius: 14, padding: '10px 12px' }}><div style={{ fontSize: 11 }}>USD</div><b>$165.00</b></div>
          <div style={{ flex: 1, background: 'rgba(255,255,255,0.15)', borderRadius: 14, padding: '10px 12px' }}><div style={{ fontSize: 11 }}>GBP</div><b>£130.00</b></div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 12, padding: '0 20px' }}>
        <button onClick={() => setShowSend(true)} style={{ flex: 1, background: '#2563EB', color: '#fff', border: 0, padding: 15, borderRadius: 16, fontWeight: 700 }}>↗ Send Money</button>
        <button style={{ flex: 1, background: '#fff', border: '1px solid #E2E8F0', padding: 15, borderRadius: 16, fontWeight: 700 }}>↓ Receive</button>
      </div>
      <div style={{ padding: '22px 20px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}><b>Recent Activity</b><span style={{ color: '#2563EB', fontSize: 13, fontWeight: 600 }}>See all</span></div>
        {history.map((x, i) => (
          <div key={i} style={{ background: '#fff', borderRadius: 16, padding: 14, display: 'flex', gap: 12, marginBottom: 10, alignItems: 'center' }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: x.c, display: 'grid', placeItems: 'center', fontSize: 20 }}>{x.e}</div>
            <div style={{ flex: 1 }}><div style={{ fontWeight: 700 }}>{x.n}</div><div style={{ fontSize: 12, color: '#64748B' }}>{x.s}</div></div><b>{x.a}</b>
          </div>
        ))}
      </div>
    </div>
  )
}
