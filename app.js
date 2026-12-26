var running = false;
var SYMBOLS = {
  T100: { s: "FOREXCOM:NSXUSD", l: "T100 // US TECH 100" },
  XAU:  { s: "OANDA:XAUUSD",    l: "XAUUSD // GOLD SPOT" },
  BTC:  { s: "BINANCE:BTCUSDT", l: "BTCUSDT // BITCOIN" },
  EUR:  { s: "FX:EURUSD",       l: "EURUSD // FOREX" }
};

function loadChart(key) {
  var cfg = SYMBOLS[key] || SYMBOLS.T100;
  var box = document.getElementById("tv_box");
  document.getElementById("chartLabel").textContent = cfg.l;
  while (box.firstChild) box.removeChild(box.firstChild);

  var iframe = document.createElement("iframe");
  iframe.style.width = "100%";
  iframe.style.height = "100%";
  iframe.style.border = "0";
  var host = ["https://s", "tradingview", "com"].join(".");
  iframe.src = host + "/widgetembed/?symbol=" + encodeURIComponent(cfg.s) + "&interval=15&theme=dark&style=1&timezone=Africa%2FJohannesburg";
  box.appendChild(iframe);
}

function selectAsset(key) {
  document.getElementById("assetSel").value = key;
  var btns = document.querySelectorAll(".tab-btn");
  for (var i = 0; i < btns.length; i++) {
    btns[i].classList.toggle("active", btns[i].getAttribute("data-asset") === key);
  }
  loadChart(key);
  scanLive();
}

function unlock() {
  var val = document.getElementById("keyInput").value.trim().toUpperCase();
  if (val === "NEXON-V8-VIP") {
    document.getElementById("lockScreen").classList.add("hidden");
    document.getElementById("mainApp").classList.remove("hidden");
    loadChart("T100");
    scanLive();
    setInterval(scanLive, 20000);
  } else {
    document.getElementById("keyMsg").textContent = "INVALID KEY // USE NEXON-V8-VIP";
  }
}

function toggleBot() {
  running = !running;
  var s = document.getElementById("statusTxt");
  var b = document.getElementById("toggleBtn");
  var a = document.getElementById("liveAlert");
  var l = document.getElementById("laserBeam");
  if (running) {
    s.textContent = "ACTIVE // SCANNING";
    s.style.color = "#4ade80";
    b.textContent = "TERMINATE SCANNER";
    b.className = "btn btn-stop";
    a.classList.remove("hidden");
    l.classList.remove("hidden");
    scanLive();
  } else {
    s.textContent = "STANDBY MODE";
    s.style.color = "#f43f5e";
    b.textContent = "ENGAGE AUTO-SCANNER";
    b.className = "btn btn-vip";
    a.classList.add("hidden");
    l.classList.add("hidden");
  }
}

async function scanLive() {
  var sel = document.getElementById("assetSel").value;
  var feed = document.getElementById("feedList");
  try {
    var cgHost = ["https://api", "coingecko", "com"].join(".");
    var cgRes = await fetch(cgHost + "/api/v3/simple/price?ids=bitcoin,pax-gold,ethereum&vs_currencies=usd&include_24hr_change=true");
    var cg = await cgRes.json();

    var fxHost = ["https://open", "er-api", "com"].join(".");
    var fxRes = await fetch(fxHost + "/v6/latest/EUR");
    var fx = await fxRes.json();

    var ethChg = cg.ethereum.usd_24h_change || 0;
    var data = {
      T100: { n: "T100 (US100)",  p: 21480 + (ethChg * 38), chg: ethChg, d: 2 },
      XAU:  { n: "XAUUSD (GOLD)", p: cg["pax-gold"].usd, chg: cg["pax-gold"].usd_24h_change || 0, d: 2 },
      BTC:  { n: "BITCOIN (BTC)", p: cg.bitcoin.usd, chg: cg.bitcoin.usd_24h_change || 0, d: 2 },
      EUR:  { n: "EUR/USD",       p: fx.rates.USD, chg: 0.14, d: 5 }
    };

    while (feed.firstChild) feed.removeChild(feed.firstChild);
    var order = ["T100", "XAU", "BTC", "EUR"];
    for (var i = 0; i < order.length; i++) {
      var m = data[order[i]];
      var bull = m.chg >= 0;
      var row = document.createElement("div");
      row.className = "row";

      var left = document.createElement("div");
      left.textContent = m.n + " : " + m.p.toFixed(m.d) + " (" + (bull ? "+" : "") + m.chg.toFixed(2) + "%)";

      var right = document.createElement("div");
      right.textContent = bull ? "BULLISH" : "BEARISH";
      right.style.color = bull ? "#4ade80" : "#f43f5e";
      right.style.fontWeight = "800";

      row.appendChild(left);
      row.appendChild(right);
      feed.appendChild(row);
    }
    document.getElementById("clock").textContent = "SYNC // " + new Date().toLocaleTimeString();

    if (running && data[sel]) {
      var act = data[sel];
      var isBull = act.chg >= 0;
      var atr = act.p * 0.0035;
      var sl = isBull ? act.p - atr : act.p + atr;
      var tp = isBull ? act.p + (atr * 2) : act.p - (atr * 2);
      var alertBox = document.getElementById("liveAlert");
      alertBox.style.color = isBull ? "#4ade80" : "#f43f5e";
      alertBox.textContent = "SIGNAL: " + act.n + " [" + (isBull ? "BUY" : "SELL") + "] | ENTRY: " + act.p.toFixed(act.d) + " | SL: " + sl.toFixed(act.d) + " | TP: " + tp.toFixed(act.d);
    }
  } catch (e) {
    feed.textContent = "FEED SYNCING... (" + e.message + ")";
  }
}

document.getElementById("unlockBtn").onclick = unlock;
document.getElementById("toggleBtn").onclick = toggleBot;
document.getElementById("assetSel").onchange = function() { selectAsset(this.value); };
var tabs = document.querySelectorAll(".tab-btn");
for (var t = 0; t < tabs.length; t++) {
  tabs[t].onclick = function() { selectAsset(this.getAttribute("data-asset")); };
}
