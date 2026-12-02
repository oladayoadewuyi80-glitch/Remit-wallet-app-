import { useState, useEffect } from "react";

const COUNTRIES = [
  { code: "NG", name: "Nigeria", currency: "NGN", symbol: "₦", flag: "🇳🇬", rate: 1 },
  { code: "US", name: "USA", currency: "USD", symbol: "$", flag: "🇺🇸", rate: 1500 },
  { code: "GB", name: "UK", currency: "GBP", symbol: "£", flag: "🇬🇧", rate: 1900 },
  { code: "GH", name: "Ghana", currency: "GHS", symbol: "₵", flag: "🇬🇭", rate: 100 },
  { code: "KE", name: "Kenya", currency: "KES", symbol: "KSh", flag: "🇰🇪", rate: 11 },
  { code: "CA", name: "Canada", currency: "CAD", symbol: "$", flag: "🇨🇦", rate: 1100 },
  { code: "EU", name: "Europe", currency: "EUR", symbol: "€", flag: "🇪🇺", rate: 1650 },
];

const BTC_PRICE_NGN = 150000000; // 1 BTC ~ ₦150M - live price later from API

export default function App() {
  const [pin, setPin] = useState(localStorage.getItem("remit_pin") || "");
  const [enteredPin, setEnteredPin] = useState("");
  const [isLocked, setIsLocked] = useState(!!localStorage.getItem("remit_pin"));
  const [showSetPin, setShowSetPin] = useState(false);

  const [country, setCountry] = useState(COUNTRIES[0]);
  const [balances, setBalances] = useState(() => {
    const saved = localStorage.getItem("remit_balances");
    return saved ? JSON.parse(saved) : { NGN: 205100, USD: 165, GBP: 130, GHS: 0, KES: 0, CAD: 0, EUR: 0 };
  });
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("remit_tx");
    return saved ? JSON.parse(saved) : [
      { id: 1, title: "Fund Wallet", amount: 5000, type: "in", curr: "NGN", date: "Today" },
      { id: 2, title: "Send to Adewuyi", amount: 50000, type: "out", curr: "NGN", date: "Today" },
    ];
  });

  const [screen, setScreen] = useState("home");
  const [amount, setAmount] = useState("");
  const [recipient, setRecipient] = useState("");
  const [fromCountry, setFromCountry] = useState(COUNTRIES[1]);
  const [toCountry, setToCountry] = useState(COUNTRIES[0]);
  const [btcAmount, setBtcAmount] = useState("");

  useEffect(() => {
    localStorage.setItem("remit_balances", JSON.stringify(balances));
    localStorage.setItem("remit_tx", JSON.stringify(transactions));
  }, [balances, transactions]);

  const balance = balances[country.currency] || 0;

  function addTx(title, amt, type, curr) {
    setTransactions([{ id: Date.now(), title, amount: amt, type, curr, date: "Today" }, ...transactions]);
  }

  function handleFund() {
    const amt = Number(amount);
    if (!amt) return alert("Enter amount");
    setBalances({ ...balances, [country.currency]: balance + amt });
    addTx(`Fund Wallet - ${country.flag} ${country.currency}`, amt, "in", country.currency);
    setAmount(""); setScreen("home");
  }

  function handleSend() {
    const amt = Number(amount);
    if (!amt || !recipient) return alert("Enter amount + recipient");
    if (amt > balance) return alert("Insufficient balance");
    setBalances({ ...balances, [country.currency]: balance - amt });
    addTx(`Send to ${recipient} - ${country.flag}`, amt, "out", country.currency);
    setAmount(""); setRecipient(""); setScreen("home");
    // --- SANDWAVE SEND ---
  function handleSandwave() {
    const amt = Number(amount);
    if (!amt || !recipient) return alert("Enter amount + recipient");
    if (amt > (balances[fromCountry.currency] || 0)) return alert("Insufficient " + fromCountry.currency);
    const converted = Math.round((amt * fromCountry.rate) / toCountry.rate);
    setBalances({
      ...balances,
      [fromCountry.currency]: balances[fromCountry.currency] - amt,
      [toCountry.currency]: (balances[toCountry.currency] || 0) + converted,
    });
    addTx(`Sandwave ${fromCountry.flag}→${toCountry.flag} to ${recipient}`, amt, "out", fromCountry.currency);
    setAmount(""); setRecipient(""); setScreen("home");
  }  // --- BTC CONVERT ---
  function handleBtc() {
    const btc = Number(btcAmount);
    if (!btc) return alert("Enter BTC amount");
    const nairaValue = Math.round(btc * BTC_PRICE_NGN);
    setBalances({ ...balances, NGN: balances.NGN + nairaValue });
    addTx(`BTC Convert ${btc} BTC`, nairaValue, "in", "NGN");
    setBtcAmount(""); setScreen("home");
  }

  // --- VTU ---
  function handleVtu(title) {
    const amt = Number(amount);
    if (!amt) return alert("Enter amount");
    if (amt > balance) return alert("Insufficient balance");
    setBalances({ ...balances, [country.currency]: balance - amt });
    addTx(`${title} - ${country.flag}`, amt, "out", country.currency);
    setAmount(""); setScreen("home");
  }  // --- PIN LOCK SCREEN ---
  if (isLocked) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
        <h1 className="text-3xl font-bold mb-2">🔒 Remit Wallet</h1>
        <p className="text-gray-400 mb-6">Enter PIN to unlock</p>
        <input type="password" value={enteredPin} onChange={(e) => setEnteredPin(e.target.value)} placeholder="Enter PIN" className="bg-zinc-800 p-4 rounded-xl text-center text-2xl w-full max-w-xs mb-4" />
        <button onClick={() => { if (enteredPin === pin) setIsLocked(false); else alert("Wrong PIN"); }} className="bg-white text-black px-8 py-3 rounded-xl font-bold w-full max-w-xs">Unlock</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-4 max-w-md mx-auto">
      <div className="flex gap-2 overflow-x-auto pb-2">
        {COUNTRIES.map((c) => (
          <button key={c.code} onClick={() => setCountry(c)} className={`px-3 py-2 rounded-full text-sm ${country.code === c.code ? "bg-white text-black font-bold" : "bg-zinc-800"}`}>
            {c.flag} {c.name}
          </button>
        ))}
      </div>

      <div className="bg-zinc-900 rounded-2xl p-5 mt-3">
        <p className="text-gray-400 text-sm">Total Balance - {country.flag} {country.name}</p>
        <h1 className="text-4xl font-bold mt-1">{country.symbol}{balance.toLocaleString()}</h1>
        <p className="text-gray-400 text-sm mt-1">{country.currency} Wallet</p>
        <div className="flex gap-2 mt-4">
          <button onClick={() => setScreen("fund")} className="flex-1 bg-white text-black py-3 rounded-xl font-bold">Fund Wallet</button>
          <button onClick={() => setScreen("send")} className="flex-1 bg-zinc-800 py-3 rounded-xl font-bold">Send Money</button>
        </div>
        <div className="flex gap-2 mt-2">
          <button onClick={() => setScreen("sandwave")} className="flex-1 bg-orange-500 py-3 rounded-xl font-bold">🌊 Sandwave Send</button>
          <button onClick={() => setScreen("btc")} className="flex-1 bg-yellow-500 text-black py-3 rounded-xl font-bold">₿ BTC Convert</button>
        </div>
        <div className="flex gap-2 mt-2">
          <button onClick={() => setScreen("vtu")} className="flex-1 bg-zinc-800 py-3 rounded-xl">📱 Airtime / Data / Bills</button>
          <button onClick={() => { const p = prompt("Set new 4-digit PIN"); if (p) { setPin(p); localStorage.setItem("remit_pin", p); setIsLocked(true); alert("PIN set!"); } }} className="flex-1 bg-zinc-800 py-3 rounded-xl">🔒 Set PIN</button>
        </div>
      </div>
      {screen !== "home" && (
        <div className="bg-zinc-900 rounded-2xl p-5 mt-3">
          {screen === "fund" && (<><h2 className="font-bold text-lg">Fund {country.flag} Wallet</h2><input value={amount} onChange={(e) => setAmount(e.target.value)} type="number" placeholder="Amount" className="w-full bg-zinc-800 p-3 rounded-xl mt-3" /><button onClick={handleFund} className="w-full bg-white text-black py-3 rounded-xl font-bold mt-3">Fund Now</button></>)}
          {screen === "send" && (<><h2 className="font-bold text-lg">Send Money</h2><input value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="Recipient name" className="w-full bg-zinc-800 p-3 rounded-xl mt-3" /><input value={amount} onChange={(e) => setAmount(e.target.value)} type="number" placeholder="Amount" className="w-full bg-zinc-800 p-3 rounded-xl mt-3" /><button onClick={handleSend} className="w-full bg-white text-black py-3 rounded-xl font-bold mt-3">Send</button></>)}
          {screen === "sandwave" && (<><h2 className="font-bold text-lg">🌊 Sandwave Send</h2><select value={fromCountry.code} onChange={(e) => setFromCountry(COUNTRIES.find((c) => c.code === e.target.value))} className="w-full bg-zinc-800 p-3 rounded-xl mt-3">{COUNTRIES.map((c) => (<option key={c.code} value={c.code}>{c.flag} {c.name}</option>))}</select><select value={toCountry.code} onChange={(e) => setToCountry(COUNTRIES.find((c) => c.code === e.target.value))} className="w-full bg-zinc-800 p-3 rounded-xl mt-3">{COUNTRIES.map((c) => (<option key={c.code} value={c.code}>{c.flag} {c.name}</option>))}</select><input value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="Recipient" className="w-full bg-zinc-800 p-3 rounded-xl mt-3" /><input value={amount} onChange={(e) => setAmount(e.target.value)} type="number" placeholder="Amount" className="w-full bg-zinc-800 p-3 rounded-xl mt-3" /><button onClick={handleSandwave} className="w-full bg-orange-500 py-3 rounded-xl font-bold mt-3">Send via Sandwave</button></>)}
          {screen === "btc" && (<><h2 className="font-bold text-lg">₿ BTC to Naira</h2><p className="text-sm text-gray-400 mt-1">1 BTC = ₦{BTC_PRICE_NGN.toLocaleString()}</p><input value={btcAmount} onChange={(e) => setBtcAmount(e.target.value)} type="number" placeholder="0.001 BTC" className="w-full bg-zinc-800 p-3 rounded-xl mt-3" /><button onClick={handleBtc} className="w-full bg-yellow-500 text-black py-3 rounded-xl font-bold mt-3">Convert Now</button></>)}
          {screen === "vtu" && (<><h2 className="font-bold text-lg">VTU - {country.flag}</h2><input value={amount} onChange={(e) => setAmount(e.target.value)} type="number" placeholder="Amount" className="w-full bg-zinc-800 p-3 rounded-xl mt-3" /><div className="grid grid-cols-2 gap-2 mt-3"><button onClick={() => handleVtu("MTN Airtime")} className="bg-zinc-800 py-3 rounded-xl">MTN Airtime</button><button onClick={() => handleVtu("MTN Data")} className="bg-zinc-800 py-3 rounded-xl">MTN Data</button><button onClick={() => handleVtu("Airtel Airtime")} className="bg-zinc-800 py-3 rounded-xl">Airtel Airtime</button><button onClick={() => handleVtu("NEPA Bill")} className="bg-zinc-800 py-3 rounded-xl">NEPA Bill</button></div></>)}
          <button onClick={() => setScreen("home")} className="w-full text-gray-400 py-2 mt-3 text-sm">← Back</button>
        </div>
      )}

      <h2 className="font-bold mt-5 mb-2">Recent Activity</h2>
      {transactions.map((t) => (
        <div key={t.id} className="bg-zinc-900 p-3 rounded-xl flex justify-between mb-2">
          <span>{t.title}</span>
          <span className={t.type === "in" ? "text-green-400" : "text-red-400"}>{t.type === "in" ? "+" : "-"}{t.amount.toLocaleString()} {t.curr}</span>
        </div>
      ))}
    </div>
  );
  }
  );
}
