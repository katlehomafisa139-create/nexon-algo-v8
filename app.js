// NEXON FUTURE - app.js - FULL CODE
// Chart + Signals + Calculator + Plans + Service Worker

let plan = localStorage.getItem('nexon_plan') || 'FREE';
const pairs = ["EUR/USD","GBP/USD","USD/JPY","XAU/USD","BTC/USDT","ETH/USDT","US100","US500"];

// Reset plan if ?reset=1 in URL - use this if VIP is stuck
if (location.search.includes('reset=1')) {
  localStorage.setItem('nexon_plan', 'FREE');
  location.href = './index.html';
}

// 1. SHOW PLAN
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

// 2. CHOOSE PLAN
function choosePlan(p) {
  plan = p;
  localStorage.setItem('nexon_plan', p);
  renderPlan();
  if (p !== 'FREE') {
    alert('You chose ' + p + '! 🔥\nSend payment proof to admin to activate.');
  }
}

// 3. LOAD CHART - IFRAME VERSION (always works)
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
  frame.src = "https://s.tradingview.com/widgetembed/?frameElementId=tradingview_chart&symbol=" + s + "&interval=15&hidesidetoolbar=0&hidetoptoolbar=0&symboledit=1&saveimage=1&toolbarbg=f1f3f6&studies=%5B%5D&theme=dark&style=1&timezone=Africa%2FJohannesburg&withdateranges=1&hidevolume=0&allow_symbol_change=1&calendar=1&locale=en";
}

// 4. SIGNALS
function randomSignal() {
  const pair = pairs[Math.floor(Math.random() * pairs.length)];
  const dir = Math.random() > 0.5 ? 'BUY' : 'SELL';
  const price = (Math.random() * 2000
