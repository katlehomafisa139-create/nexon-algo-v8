function loadChart(symbol){
  const map = {
    "FX:EURUSD":"FX%3AEURUSD",
    "FX:GBPUSD":"FX%3AGBPUSD",
    "FX:USDJPY":"FX%3AUSDJPY",
    "OANDA:XAUUSD":"OANDA%3AXAUUSD",
    "BINANCE:BTCUSDT":"BINANCE%3ABTCUSDT",
    "BINANCE:ETHUSDT":"BINANCE%3AETHUSDT",
    "CAPITALCOM:US100":"CAPITALCOM%3AUS100",
    "CAPITALCOM:US500":"CAPITALCOM%3AUS500"
  };
  const s = map[symbol] || "FX%3AEURUSD";
  document.getElementById('tvFrame').src = "https://s.tradingview.com/widgetembed/?frameElementId=tradingview_chart&symbol="+s+"&interval=15&theme=dark&style=1&timezone=Africa%2FJohannesburg&locale=en&allow_symbol_change=1";
}
