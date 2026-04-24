# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start dev server (Vite, port 5173)
npm run build        # TypeScript check + production build
npx tsc -p tsconfig.app.json --noEmit  # Type-check only
```

## Architecture

**Price-Fight** — gamified crypto token screener that visualizes real-time Solana token buy/sell transactions as a battle between Bulls (green/buy) and Bears (red/sell), with a live price chart integrated into the battle arena background.

### Tech Stack
- **Vite + React + TypeScript** — SPA, no SSR
- **Tailwind CSS v4 + shadcn/ui** — dark-first theme, shadcn components in `src/components/ui/`
- **Zustand** — state management (3 stores)
- **TanStack Query** — API polling with caching
- **HTML5 Canvas** — battle scene rendering at 60fps
- **React Router v7** — `/` (search) and `/token/:pairAddress` (screener)

### Data Flow
```
DexScreener API (poll 5s) → useMarketData hook → tokenStore → MarketDataHUD
GeckoTerminal API (poll 6s) → useTrades hook → tradeStore.addTrades()
  → tradeStore.animationQueue → BattleCanvas (dequeue every 400ms)
  → tradeStore.trades[] → TransactionsTable
```

### Key Directories
- `src/api/` — API clients (DexScreener for search/market data, GeckoTerminal for individual trades)
- `src/stores/` — Zustand stores: `tokenStore` (market data), `tradeStore` (trades + animation queue), `uiStore` (view mode)
- `src/canvas/` — Canvas rendering: `renderer.ts` (game loop), `characters.ts` (silhouettes), `projectiles.ts` (attack circles), `background.ts` (scene)
- `src/hooks/` — React hooks: `useBattleLoop` (RAF loop), `useMarketData`/`useTrades` (TanStack Query polling), `useTokenSearch`
- `src/components/` — UI: `battle/` (canvas), `hud/` (market data display), `transactions/` (trade table), `search/` (token search), `layout/` (tabs, topbar)
- `src/pages/` — Route pages: `TokenSearchPage`, `ScreenerPage`

### Battle Canvas Pipeline
The canvas uses `requestAnimationFrame`. Render order: background → chart line → trail particles → characters → projectiles → spark/ring particles → combo text → VS text. Screen shake applied via ctx.translate wrapper.

Key systems:
- **Chart line** (`renderer.ts` `drawChartLine()`): Draws a smooth bezier price chart from recent trade prices in the arena background. Green if price up, red if down. Gradient fill + glow dot at latest price. Data fed from `useBattleLoop` which reads `tradeStore.trades` every 2s.
- **Characters** (`characters.ts`): 3D armored fighters with helmet/visor, shoulder pads, chest plate with energy core, gauntlets, belt, boots. Gradient shading, breathing animation, easeOutBack attack lunges, body tilt on hit.
- **Projectiles** (`projectiles.ts`): Orbs with multi-stop radial gradients, arc trajectory (sine curve), trail particle spawning, shockwave ring on impact
- **Effects** (`effects.ts`): Particle system (sparks with gravity, expanding rings, fading trails), screen shake proportional to trade size

### Import Alias
`@/` maps to `src/` — configured in both `tsconfig.app.json` (paths) and `vite.config.ts` (resolve.alias).

### Font
**DM Sans** (Google Fonts, loaded via index.html) — used everywhere including HUD (`font-hud` class), body text, and canvas text. Pure black background (#000000). DM Sans is the closest open-source match to Google Sans.

### Color Tokens
Custom Tailwind colors: `buy-green` (#22c55e), `sell-red` (#ef4444), `bg-primary` (#000000), `bg-secondary` (#0a0a0a), `bg-surface` (#111111), `text-primary` (#e4e4e7), `text-secondary` (#71717a), `text-muted` (#52525b), `border-bright` (#1a1a1a). All defined in `src/index.css` under `@theme`.
