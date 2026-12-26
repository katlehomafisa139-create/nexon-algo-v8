// NEXON FUTURE - app.js - All Bot Logic

// 1. LOAD SAVED PLAN
let plan = localStorage.getItem('nexon_plan') || 'FREE';

// 2. SHOW PLAN ON SCREEN
function renderPlan() {
  const currentPlan = document.getElementById('currentPlan');
  const planMsg = document.getElementById('planMsg');
  if (!currentPlan) return;

  currentPlan.textContent = plan + ' PLAN - ' + (plan === 'FREE' ? 'Basic Login' : plan === 'PRO' ? 'Pro Unlocked' : 'VIP Unlocked 👑');
  planMsg.textContent = plan === 'FREE' ? 'Upgrade to unlock Pro features' : 'Unlocked! Enjoy ' + plan + ' features';

  // Highlight active plan card
  document.querySelectorAll('.plan').forEach(p => p.classList.remove('active'));
  const el = document.getElementById('plan' + plan.charAt(0) + plan.slice(1).toLowerCase());
  if (el) el.classList.add('active');

  // Unlock features
  const f1 = document.getElementById('f1');
  const f2 = document.getElementById('f2');
  const f3 = document.getElementById('f3');
  if (f1) f1.textContent = (plan !== 'FREE') ? '✅ Unlocked' : '🔒 Locked';
  if (f2) f2.textContent = (plan !== 'FREE') ? '✅ Unlocked' : '🔒 Locked';
  if (f3) f3.textContent = (plan === 'VIP') ? '✅ Unlocked' : '🔒 Locked';
}

// 3. CHOOSE PLAN WHEN USER TAPS SUBSCRIBE
function choosePlan(p) {
  plan = p;
  localStorage.setItem('nexon_plan', p);
  renderPlan();
  const msg = document.getElementById('msg');
  if (msg) msg.textContent = 'You chose ' + p + ' plan. Send proof to admin to activate fully.';
  if (p !== 'FREE') {
    alert('You chose ' + p + '! 🔥\nSend payment proof to admin to activate fully.');
  }
}

// 4. MT5 LOGIN - OPEN TERMINAL
function openMT5() {
  const login = document.getElementById('mt5Login').value.trim();
  const pass = document.getElementById('mt5Pass').value.trim();
  const server = document.getElementById('mt5Server').value;
  const msg = document.getElementById('msg');

  if (!login || !pass) {
    if (msg) msg.textContent = 'Enter Login + Password first';
    return;
  }

  if (msg) msg.textContent = 'Opening MT5... Login ' + login + ' on ' + server;

  // Open MT5 Web Terminal with login filled
  const url = 'https://trade.mql5.com/trade?servers=' + encodeURIComponent(server) + '&trade_server=' + encodeURIComponent(server) + '&login=' + encodeURIComponent(login);
  window.open(url, '_blank');

  // Clear password for safety
  document.getElementById('mt5Pass').value = '';
}

// 5. CLEAR BUTTON
function clearForm() {
  document.getElementById('mt5Login').value = '';
  document.getElementById('mt5Pass').value = '';
  const msg = document.getElementById('msg');
  if (msg) msg.textContent = '';
}

// 6. CONNECT BUTTONS WHEN PAGE LOADS
document.addEventListener('DOMContentLoaded', () => {
  renderPlan();

  const openBtn = document.getElementById('openMt5Btn');
  if (openBtn) openBtn.addEventListener('click', openMT5);

  const clearBtn = document.getElementById('clearBtn');
  if (clearBtn) clearBtn.addEventListener('click', clearForm);
});

// 7. REGISTER SERVICE WORKER (SW)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then((reg) => console.log('NEXON SW Registered!', reg.scope))
      .catch((err) => console.log('SW Failed', err));
  });
}
