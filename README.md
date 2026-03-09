# xPayWall

x402-powered paywall for AI agent APIs — let autonomous agents pay per call with USDC on Base.

## Current status (MVP)

- Hono (Node.js) backend
- Manual 402 Payment Required response on unpaid requests
- Quote in JSON: amount, currency, network, payTo wallet, description
- Accepts proof via header `X-402-Proof: paid:mock123` (dummy check for now)
- Protected endpoint: `/api/research` ($0.05 per call)
- Gasless/intent-based ready for real x402 agent wallets

## Quick start

1. Clone & install

```bash
git clone https://github.com/triggerhappytales/xPayWall.git
cd xPayWall/backend
npm install
