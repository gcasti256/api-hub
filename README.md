# API Hub

A unified API aggregator with built-in interactive playground, rate limiting, caching, and auto-generated OpenAPI documentation.

![Node.js](https://img.shields.io/badge/Node.js-20+-green?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?style=flat-square)
![Express](https://img.shields.io/badge/Express-5-black?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## Features

- **Unified API Gateway** — Aggregate multiple data sources through a single REST interface
- **Interactive Playground** — Built-in web UI to test all endpoints with live results
- **Response Caching** — In-memory caching with configurable TTL to reduce API calls
- **Rate Limiting** — 100 requests/minute per IP with standard rate limit headers
- **OpenAPI Spec** — Auto-generated OpenAPI 3.0 documentation at `/openapi.json`
- **Security** — Helmet.js security headers and CORS support

## Tech Stack

| Layer | Tech |
|-------|------|
| Runtime | Node.js 20+ |
| Framework | Express 5 |
| Language | TypeScript (strict) |
| Caching | node-cache |
| Rate Limit | express-rate-limit |
| Security | Helmet.js, CORS |
| Docs | OpenAPI 3.0 |

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/weather?city=London` | Weather data for a city |
| GET | `/api/crypto?symbol=BTC` | Cryptocurrency price data |
| GET | `/api/news?query=tech` | News article search |
| GET | `/api/github/user/:username` | GitHub user profile |
| GET | `/api/cache/stats` | Cache hit/miss statistics |
| GET | `/playground` | Interactive API explorer |
| GET | `/openapi.json` | OpenAPI specification |
| GET | `/health` | Server health check |

## Getting Started

```bash
git clone https://github.com/georgecastillo/api-hub.git
cd api-hub
npm install
npm run dev
```

Open [http://localhost:4000/playground](http://localhost:4000/playground) to explore the API.

## Architecture

```
src/
├── index.ts              # Express app setup, middleware, routes
├── routes/
│   ├── api.ts            # All API endpoints with caching
│   └── playground.ts     # Interactive HTML playground
└── lib/
    ├── cache.ts          # In-memory cache wrapper
    └── openapi.ts        # OpenAPI 3.0 spec definition
```

## License

MIT
