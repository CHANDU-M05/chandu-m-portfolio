# Chandu M — Engineering Portfolio

**Software Engineer | AI Engineering | Backend & Full-Stack Development**

Personal engineering portfolio for **Chandu M** (B.E. Computer Science & Engineering, Atria Institute of Technology, Bengaluru — graduating May 2027), built with React, Vite, Tailwind CSS, and Framer Motion.

- **Live Portfolio:** https://chandu-m-portfolio.vercel.app/
- **GitHub:** https://github.com/CHANDU-M05
- **LinkedIn:** https://www.linkedin.com/in/chandu-m-001127291/
- **Email:** chanduu046@gmail.com

---

## Highlights & Engineering Coverage

- **7 Role-Oriented Skill Tracks:** AI/ML Engineering, Backend Engineering, Frontend/Full-Stack, Database Engineering, Automation Engineering, QA/Testing (`pytest`, `Playwright`), and Cloud/DevOps/Operations.
- **Featured Projects & Verified Metrics:**
  - **[KisanMitra](https://github.com/CHANDU-M05/kisanmitra)** ([Live App](https://kisanmitra.pages.dev/farmer)) — Agricultural price forecasting & advisory platform (React + Cloudflare Pages, FastAPI + Render, Neon PostgreSQL). Benchmarked 7 models (`MAPE 19.19% → 13.90%`, `MAE ₹371 → ₹268/qtl`, `R² 0.4029 → 0.6853`), `25/25` live E2E checks.
  - **[EquityLens AI](https://github.com/springboardmentor23232a-eng/AI-Powered-Multi-Agent-System-for-Market-Analysis-and-Research)** — LangGraph 5-agent financial research & claim verification system (Infosys Springboard, in progress).
  - **[Agentic Sidecar](https://github.com/CHANDU-M05/agentic-sidecar)** ([Docs](https://github.com/CHANDU-M05/agentic-sidecar-blog)) — Runtime policy, risk, intent, and budget guardrails for tool-calling agents (`18/18` automated tests across observe and govern modes).
  - **[Supply Chain Control Tower](https://github.com/CHANDU-M05/Supply-Chain-Control-Tower-Agent)** — Delayed-shipment triage & costed recovery engine across CLI, FastAPI REST API, and Streamlit UI (`369` passing `pytest` tests).
- **Engineering Case Studies (`#engineering`):**
  - **Cloud Deployment & CI/CD:** KisanMitra multi-service topology (Cloudflare Pages, Render, Neon PostgreSQL, 4 GitHub Actions workflows).
  - **QA & Test Engineering:** Direct links to verified `tests/` suites across Control Tower, KisanMitra, and Agentic Sidecar.
  - **Automation Engineering:** Rotaract operations workflow (`n8n`, Google Workspace, Telegram Bot API) across `10+` teams and `200+` members.
  - **Root-Cause Analysis (RCA):** Structured 7-step incident breakdowns for temporal leakage and fail-closed CORS/webhook deduplication.
- **Experience, Leadership & Credentials:** Internships at DeepAgentLabs and FlyRank AI, Rotaract leadership, and 9 verified certifications.

---

## Tech Stack

- **Frontend:** React 18, Vite 5, Tailwind CSS 3, Framer Motion, AOS, Lucide React
- **Contact Form:** Web3Forms (`VITE_FORM_KEY`) with client-side validation & honeypot protection
- **Quality & CI:** ESLint 9 (`npm run lint`), Vite production build (`npm run build`), GitHub Actions (`.github/workflows/ci.yml`)
- **Deployment:** Vercel (`vercel.json` with security & immutable asset cache headers) and Docker / Nginx (`Dockerfile`, `docker-compose.yml`, `nginx.conf`)

---

## Local Development

```bash
# 1. Install dependencies
npm ci

# 2. Configure Web3Forms key for the contact form
cp .env.example .env
# Edit .env and set VITE_FORM_KEY=<your_web3forms_access_key>

# 3. Start the development server
npm run dev
```

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local Vite development server |
| `npm run lint` | Run ESLint across JS/JSX files (`--max-warnings 0`) |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Deployment

### Vercel
- SPA rewrites and security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, immutable `/assets/*` caching) are configured in `vercel.json`.
- Set `VITE_FORM_KEY` in **Vercel → Project Settings → Environment Variables** for both **Preview** and **Production**.

### Docker / Nginx
```bash
docker-compose up --build
```
Serves the production build on `http://localhost` with a `/health` endpoint.
