# TokenProof Frontend

React + Vite + Tailwind SPA for the TokenProof compliance platform.

## Quick Start

```bash
npm install
npm run dev
```

## Environment Variables

| Variable | Required | Default | Description |
|---|---|---|---|
| `VITE_API_BASE_URL` | No | `https://tokenproof-production.up.railway.app` | Backend API base URL |
| `VITE_API_KEY` | No | — | API key for write endpoints (POST /v1/proofs, POST /v1/attestations/mint) |

### Local development

Create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:8000
VITE_API_KEY=your_api_key_here
```

### Deploying to Vercel

1. Import the repo to Vercel.
2. In **Settings → Environment Variables**, add:
   - `VITE_API_BASE_URL` = `https://tokenproof-production.up.railway.app`
   - `VITE_API_KEY` = your API key (if using write endpoints)
3. Deploy. Vite injects these at build time.

## Routes

| Path | Description |
|---|---|
| `/protocol` | Protocol monitoring dashboard (default) |
| `/passport` | Token compliance passport |
| `/explorer` | Public compliance verification |
| `/timeline` | Proof & evaluation history |
| `/network` | Network-wide compliance monitoring |
| `/proofs` | Proof viewer |
| `/decision` | Decision lookup |

## Modes

- **Protocol Mode** — Production monitoring (compliance status, proofs, sources, graph)
- **Developer Mode** — Manual proof submission, evaluation, and testing

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS + shadcn/ui
- React Router v6
- Recharts (charts)
- TanStack React Query
