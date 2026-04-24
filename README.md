# Price-Fight

Gamified Solana token screener that visualizes real-time buy/sell transactions as a battle between Bulls and Bears.

Paste any token contract address and watch trades come alive — buys attack from the left, sells from the right, with projectile sizes scaled by USD volume.

## Features

- **Visuals** — 2D fighters battle in real-time driven by actual on-chain trades
- **Chart** — Embedded TradingView candlestick chart via DexScreener
- **Display** — Live transaction table with buy/sell color coding
- **Market HUD** — Price, market cap, volume, liquidity, buy/sell pressure health bar

## Setup

```bash
npm install
npm run dev
```

## Tech Stack

- React + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- HTML5 Canvas (battle rendering)
- Zustand (state management)
- TanStack Query (API polling)
- DexScreener API (market data)
- GeckoTerminal API (trade history)

## License

MIT
