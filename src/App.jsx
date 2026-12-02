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
  }
