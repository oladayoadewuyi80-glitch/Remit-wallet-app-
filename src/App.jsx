import { useState } from 'react'

export default function App() {
  const [showSend, setShowSend] = useState(false)
  const [showReceive, setShowReceive] = useState(false)
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [balance, setBalance] = useState(249800)
  const [history, setHistory] = useState([
    { n: 'Adewuyi taofeek dayo', s: 'Sent • Just now', a: '-₦200', c: '#DBEAFE', e: '👨' },
    { n: 'Mum', s: 'Received • Today', a: '+₦50,000', c: '#FFE4E6', e: '👩' },
    { n: 'Tunde', s: 'Sent • Yesterday', a: '-₦20,000', c: '#DBEAFE', e: '👨' },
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

  const doReceive = () => {
    const amt = Number(amount)
    if (!name || !amt || amt <= 0) return alert('Enter sender name and valid amount')
    setBalance(balance + amt)
    setHistory([{ n: name, s: 'Received • Just now', a: `+₦${amt.toLocaleString()}`, c: '#FFE4E6', e: '👩' }, ...history])
    setShowReceive(false); setName(''); setAmount('')
    alert(`Received ₦${amt.toLocaleString()} from ${name} ✅`)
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

  if (showReceive) {
    return (
      <div style={{ background: '#F6F8FB', minHeight: '100vh', fontFamily: 'Inter, system-ui, sans-serif', padding: 20 }}>
        <button onClick={() => setShowReceive(false)} style={{ border: 0, background: 'none', fontSize: 16, fontWeight: 700 }}>← Back</button>
        <h2 style={{ marginTop: 20 }}>Receive Money</h2>
        <p style={{ color: '#64748B', fontSize: 13 }}>Balance: ₦{balance.toLocaleString()}</p>
        <label style={{ fontSize: 13, fontWeight: 600 }}>Sender Name</label>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Mum" style={{ width: '100%', padding: 15, borderRadius: 14, border: '1px solid #E2E8F0', margin: '8px 0 16px', boxSizing: 'border-box' }} />
        <label style={{ fontSize: 13, fontWeight: 600 }}>Amount (₦)</label>
        <input value={amount} onChange={e => setAmount(e.target.value)} type="number" placeholder="e.g. 50000" style={{ width: '100%', padding: 15, borderRadius: 14, border: '1px solid #E2E8F0', margin: '8px 0 20px', boxSizing: 'border-box' }} />
        <button onClick={doReceive} style={{ width: '100%', background: '#16A34A', color: '#fff', border: 0, padding: 16, borderRadius: 16, fontWeight: 700, fontSize: 16 }}>Receive ₦{amount ? Number(amount).toLocaleString() : '0'}</button>
      </div>
    )
  }

  return (
    <div style={{ background: '#F6F8FB', minHeight: '100vh', fontFamily: 'Inter, system-ui, sans-serif', paddingBottom: 40 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 20px 10px' }}>
        <div style
