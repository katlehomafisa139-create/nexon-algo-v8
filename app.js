// NEXON FUTURE - app.js
let plan = localStorage.getItem('nexon_plan') || 'FREE';
const pairs = ["EUR/USD","GBP/USD","USD/JPY","XAU/USD","BTC/USDT","ETH/USDT","US100","US500"];

if (location.search.includes('reset=1')) {
  localStorage.setItem('nexon_plan', 'FREE');
  location.href = './index.html';
}

function renderPlan() {
  const cp = document.getElementById('currentPlan');
  if (!cp) return;
  cp.textContent = plan + ' PLAN - ' + (plan === 'FREE' ? 'Basic' : plan === 'PRO' ? 'Pro Unlocked' : 'VIP Unlocked 👑');
  const pm = document.getElementById('planMsg');
  if (pm) pm.textContent = plan === 'FREE' ? 'Upgrade to unlock VIP signals' : 'Unlocked! Enjoy ' + plan;
  document.querySelectorAll('.plan').forEach(p => p.classList.remove('active'));
  const el = document.getElementById('plan' + plan.charAt(0) + plan.slice(1).toLowerCase());
  if (el) el.classList.add('active');
}

function choosePlan(p) {
  plan = p;
  localStorage.setItem('nexon_plan', p);
  renderPlan();
  if (p !== 'FREE') alert('You chose ' + p + '! 🔥\nSend payment proof to admin to activate.');
}

function loadChart(symbol) {
  const frame = document.getElementById('tvFrame');
  if (!frame) return;
  const map = {
    "FX:EURUSD": "FX%3AEURUSD",
    "FX:GBPUSD": "FX%3AGBPUSD",
    "FX:USDJPY": "FX%3AUSDJPY",
    "OANDA:XAUUSD": "OANDA%3AXAUUSD",
    "BINANCE:BTCUSDT": "BINANCE%3ABTCUSDT",
    "BINANCE:ETHUSDT": "BINANCE%3AETHUSDT",
    "CAPITALCOM:US100": "CAPITALCOM%3AUS100",
    "CAPITALCOM:US500": "CAPITALCOM%3AUS500"
  };
  const s = map[symbol] || "FX%3AEURUSD";
  frame.src = "https://s.tradingview.com/widgetembed/?frameElementId=tradingview_chart&symbol=" + s + "&interval=15&theme=dark&style=1&timezone=Africa%2FJohannesburg&locale=en&allow_symbol_change=1";
}

function randomSignal() {
  const pair = pairs[Math.floor(Math.random() * pairs.length)];
  const dir = Math.random() > 0.5 ? 'BUY' : 'SELL';
  const price = (Math.random() * 2000 + 100).toFixed(2);
  const tp = (parseFloat(price) + (dir === 'BUY' ? 45 : -45)).toFixed(2);
  const sl = (parseFloat(price) + (dir === 'BUY' ? -25 : 25)).toFixed(2);
  const conf = Math.floor(Math.random() * 25 + 70);
  return { pair, dir, price, tp, sl, conf };
}

function showSignals() {
  const box = document.getElementById('signalsBox');
  if (!box) return;
  let html = '';
  const count = plan === 'FREE' ? 1 : 3;
  for (let i = 0; i < count; i++) {
    const s = randomSignal();
    html += `<div class="signal"><div><b>${s.pair}</b><div style="font-size:12px;color:#555">Entry ${s.price} • TP ${s.tp} • SL ${s.sl} • ${s.conf}%</div></div><span class="pill ${s.dir === 'BUY' ? 'pill-buy' : 'pill-sell'}">${s.dir}</span></div>`;
  }
  if (plan === 'FREE') html += `<p style="font-size:12px;text-align:center;color:#555">Upgrade to PRO for 3 signals + VIP Quantum</p>`;
  box.innerHTML = html;
}

function calcLot() {
  const bal = parseFloat(document.getElementById('balance').value) || 0;
  const riskPct = parseFloat(document.getElementById('riskPct').value) || 0;
  const sl = parseFloat(document.getElementById('slPips').value) || 1;
  const pipVal = parseFloat(document.getElementById('pipVal').value) || 10;
  const riskAmt = bal * (riskPct / 100);
  const lot = riskAmt / (sl * pipVal);
  const res = document.getElementById('calcResult');
  const det = document.getElementById('calcDetail');
  if (res) res.textContent = 'Lot: ' + lot.toFixed(2);
  if (det) det.textContent = 'Risk Amount: R' + riskAmt.toFixed(2) + ' • If SL hits you lose R' + riskAmt.toFixed(2);
}

document.addEventListener('DOMContentLoaded', () => {
  renderPlan();
  showSignals();
  const pairSelect = document.getElementById('pairSelect');
  if (pairSelect) {
    loadChart(pairSelect.value);
    pairSelect.addEventListener('change', (e) => loadChart(e.target.value));
  }
  const newBtn = document.getElementById('newSignalBtn');
  if (newBtn) newBtn.addEventListener('click', showSignals);
  const calcBtn = document.getElementById('calcBtn');
  if (calcBtn) calcBtn.addEventListener('click', calcLot);
  setInterval(showSignals, 30000);
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
