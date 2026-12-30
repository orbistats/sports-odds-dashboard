![Sports Odds Dashboard by Orbistats](assets/banner.svg)

# Sports Odds Dashboard

[Features](#features) · [Quickstart](#quickstart) · [Architecture](#architecture) · [Data handling](#data-handling) · [Resources](#resources)

A small Node.js dashboard showing markets, prices and implied probability from the [Orbistats Sports Odds API](https://orbistats.com/api/odds-api.html). Educational example, not an official SDK, and not betting advice.

## Features
- Pre-match and in-play polling with a cursor
- Implied probability for each selection
- Server-side key handling
- Demo mode with synthetic prices

## Quickstart
Requires Node.js 18+ (20.12+ to load `.env`).
```bash
git clone https://github.com/orbistats/sports-odds-dashboard.git
cd sports-odds-dashboard
npm start   # http://localhost:3000, demo mode
npm test
```
For real data, [request access](https://orbistats.com/request-access.html), copy `.env.example` to `.env` and set both values.

## Architecture
```mermaid
flowchart LR
  A[Orbistats feed] -->|X-Customer-Key| B[server.js]
  B --> C[lib/odds.js]
  C --> D[/api/odds]
  D --> E[Browser]
```

## Data handling
| Case | Behaviour |
| --- | --- |
| `selections` or `bets` | Both accepted |
| Price as string or number | Converted |
| Missing or invalid price | Shown as `n/a` |
| Partial market update | Other markets kept |

**Implied probability** = `1 / decimal price`. Totals across a market usually exceed 100% because of the bookmaker margin.

Confirm your price format, market identifiers and settlement statuses before production: markets are keyed here by name, and removed or suspended markets need handling.

## Resources
- [Sports Data API](https://orbistats.com/api/sports-data-api.html)
- [WebSocket Sports Data](https://orbistats.com/api/websocket-api.html)
- [Historical Sports Data](https://orbistats.com/api/historical-sports-data-api.html)
- [Orbistats API Documentation](https://docs.orbistats.com/) · [Pricing](https://orbistats.com/pricing.html)

## License
Code: MIT. Feed data follows [Orbistats data licensing](https://orbistats.com/data-licensing.html).
