# Chandu M — Developer Portfolio

Personal portfolio website for **Chandu M**, B.E. Computer Science and Engineering student (Jul 2023 – May 2027) at Atria Institute of Technology (VTU), Bengaluru, focused on full-stack engineering, backend systems, and AI/ML applications.

## Tech Stack

- **Frontend:** React 18, Vite 5, Tailwind CSS 3
- **Animations & UI:** Framer Motion, AOS, Lucide React
- **Contact Form:** Web3Forms (`VITE_FORM_KEY`)
- **Deployment:** Vercel (`vercel.json`) and Docker / Nginx (`Dockerfile`, `docker-compose.yml`, `nginx.conf`)

## Local Development

```bash
# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
# Set VITE_FORM_KEY in .env with your Web3Forms access key

# Start development server
npm run dev
```

## Available Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run ESLint across JS/JSX files

## Docker Deployment

```bash
docker-compose up --build
```

The production Nginx container serves the app on `http://localhost` with a `/health` check endpoint.

## Contact

- **Email:** chanduu046@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/chandu-m-001127291/
- **GitHub:** https://github.com/CHANDU-M05
