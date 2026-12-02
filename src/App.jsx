import { useState } from 'react'

export default function App() {
  const [balance, setBalance] = useState(250000)
  const [page, setPage] = useState('home')
  const [amount, setAmount] = useState('')
  const [recipient, setRecipient] = useState('')

  const sendMoney = () => {
    if (!amount || !recipient) return alert('Fill amount and recipient')
    const amt = Number(amount)
    if (amt > balance) return alert('Not enough balance')
    setBalance(balance - amt)
    alert(`Sent ₦${amt.toLocaleString()} to ${recipient}!`)
    setAmount(''); setRecipient(''); setPage('home')
  }

  return (
    <div style={{maxWidth:420,margin:'0 auto',fontFamily:'sans-serif',padding:16,background:'#f8f9fa',minHeight:'100vh'}}>
      <div style={{background:'#0a2540',color:'white',padding:20,borderRadius:16}}>
        <h2 style={{margin:0}}>Remit Wallet</h2>
        <p style={{opacity:0.8}}>Hello, Oladayo 👋</p>
        <p style={{fontSize:13,opacity:0.7}}>Total Balance</p>
        <h1 style={{margin:'5px 0'}}>₦{balance.toLocaleString()}</h1>
        <p>USD $165.00 • GBP £130.00</p>
      </div>

      {page === 'home' && (
        <div>
          <div style={{display:'flex',gap:10,marginTop:16}}>
            <button onClick={()=>setPage('send')} style={{flex:1,padding:14,background:'#635bff',color:'white',border:'none',borderRadius:12,fontWeight:'bold'}}>Send Money</button>
            <button onClick={()=>setPage('receive')} style={{flex:1,padding:14,background:'white',border:'1px solid #ddd',borderRadius:12,fontWeight:'bold'}}>Receive</button>
          </div>
          <h3>Recent Activity</h3>
          <div style={{background:'white',padding:14,borderRadius:12,marginBottom:8}}>Mum - Lagos • +₦50,000 • Today</div>
          <div style={{background:'white',padding:14,borderRadius:12,marginBottom:8}}>Tunde - London • -₦20,000 • Yesterday</div>
          <div style={{background:'white',padding:14,borderRadius:12}}>Exchange: ₦1,520 / $1 • Live Rate</div>
        </div>
      )}

      {page === 'send' && (
        <div style={{background:'white',padding:16,borderRadius:12,marginTop:16}}>
          <h3>Send Money</h3>
          <input value={recipient} onChange={e=>setRecipient(e.target.value)} placeholder="Recipient name / account" style={{width:'100%',padding:12,marginBottom:10,borderRadius:8,border:'1px solid #ddd'}} />
          <input value={amount} onChange={e=>setAmount(e.target.value)} type="number" placeholder="Amount in Naira" style={{width:'100%',padding:12,marginBottom:10,borderRadius:8,border:'1px solid #ddd'}} />
          <button onClick={sendMoney} style={{width:'100%',padding:14,background:'#635bff',color:'white',border:'none',borderRadius:12,fontWeight:'bold'}}>Send Now</button>
          <button onClick={()=>setPage('home')} style={{width:'100%',padding:10,marginTop:8,background:'none',border:'none'}}>Back</button>
        </div>
      )}

      {page === 'receive' && (
        <div style={{background:'white',padding:16,borderRadius:12,marginTop:16,textAlign:'center'}}>
          <h3>Receive Money</h3>
          <p>Your account: <b>OLADAYO - 803 123 4567</b></p>
          <p>Share this to receive from UK / US</p>
          <button onClick={()=>setPage('home')} style={{padding:10,background:'#635bff',color:'white',border:'none',borderRadius:8}}>Back Home</button>
        </div>
      )}
    </div>
  )
                                                                                                                            }
