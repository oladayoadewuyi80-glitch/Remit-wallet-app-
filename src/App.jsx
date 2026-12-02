import { useState, useEffect } from 'react'
export default function App(){
const rates={NGN:1,USD:1515,GBP:1930,EUR:1630,CAD:1050,AUD:980,GHS:100}
const symbols={NGN:'₦',USD:'$',GBP:'£',EUR:'€',CAD:'C$',AUD:'A$',GHS:'₵'}
const [user,setUser]=useState(()=>{ const s=localStorage.getItem('remit_user'); return s?JSON.parse(s):null })
const [signupName,setSignupName]=useState('')
const [signupPin,setSignupPin]=useState('')
const [signupPin2,setSignupPin2]=useState('')
const [logged,setLogged]=useState(false)
const [pin,setPin]=useState('')
const [page,setPage]=useState('home')
const [currency,setCurrency]=useState('NGN')
const [sendCurr,setSendCurr]=useState('USD')
const [name,setName]=useState('')
const [amount,setAmount]=useState('')
const [phone,setPhone]=useState('')
const [network,setNetwork]=useState('MTN')
const [plan,setPlan]=useState('1GB - ₦500')
const [billType,setBillType]=useState('NEPA')
const [billNo,setBillNo]=useState('')
const [fundMethod,setFundMethod]=useState('Bank Transfer')
const [balance,setBalance]=useState(()=>{ const s=localStorage.getItem('remit_balance'); return s?Number(s):250000 })
const [history,setHistory]=useState(()=>{ const s=localStorage.getItem('remit_history'); return s?JSON.parse(s):[{n:'Mum',s:'Received • Today',a:'+₦50,000',c:'#FFE4E6',e:'👩'},{n:'Tunde',s:'Sent • Yesterday',a:'-₦20,000',c:'#DBEAFE',e:'👨'}] })
useEffect(()=>{ localStorage.setItem('remit_balance',String(balance)) },[balance])
useEffect(()=>{ localStorage.setItem('remit_history',JSON.stringify(history)) },[history])
const fmt=(ngn,cur=currency)=>symbols[cur]+(ngn/rates[cur]).toLocaleString(undefined,{maximumFractionDigits:2})
const addHist=(n,s,a,c,e)=>setHistory([{n,s,a,c,e},...history])
const createAccount=()=>{
if(!signupName||signupPin.length!==4) return alert('Enter name + 4-digit PIN')
if(signupPin!==signupPin2) return alert('PIN no match, type am again')
const u={name:signupName,pin:signupPin}; localStorage.setItem('remit_user',JSON.stringify(u)); setUser(u); setLogged(true); alert('Welcome '+signupName+' ✅ Your PIN don save')
}
const login=()=>{ if(pin===user.pin){ setLogged(true); setPin('') } else alert('Wrong PIN ❌ Na your own PIN, no be 1234') }
const go=(amt,isSend)=>{
const v=Number(amt); if(!name||!v||v<=0) return alert('Enter name and amount')
const inNaira=v*rates[sendCurr]
if(isSend&&inNaira>balance) return alert('Insufficient balance')
setBalance(isSend?balance-inNaira:balance+inNaira); addHist(name+' • '+sendCurr,isSend?'Sent • Just now':'Received • Just now',(isSend?'-':'+')+symbols[sendCurr]+v.toLocaleString()+' (≈₦'+inNaira.toLocaleString()+')',isSend?'#DBEAFE':'#FFE4E6',isSend?'👨':'👩')
setPage('home'); setName(''); setAmount(''); alert('Success ✅')}
const pay=(title,detail,v,emoji,color)=>{
if(!v||v<=0) return alert('Enter amount')
if(v>balance) return alert('Insufficient balance')
setBalance(balance-v); addHist(title,detail,'-₦'+v.toLocaleString(),color,emoji)
setPage('home'); setPhone(''); setAmount(''); setBillNo(''); alert
