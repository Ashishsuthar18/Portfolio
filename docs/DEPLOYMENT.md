# Deployment — Additional Options

The main `README.md` covers the recommended path (Render + Vercel + MongoDB
Atlas). This document covers two alternatives.

## Option A: Docker Compose (single VPS, all-in-one)

Good for a quick deploy to any VPS (DigitalOcean, Linode, EC2, etc.) that has
Docker installed.

```bash
git clone <your-repo-url>
cd honey-portfolio
cp backend/.env.example backend/.env   # fill in real secrets
docker compose up -d --build
```

This starts three containers: MongoDB, the Express API (port 5000), and the
built React app served by nginx (port 5173). Put a reverse proxy (nginx or
Caddy) in front of both with a real domain and TLS certificate (Let's Encrypt
via Certbot or Caddy's automatic HTTPS), forwarding:

- `your-domain.com` → frontend container (port 5173)
- `api.your-domain.com` → backend container (port 5000)

Run the seed script once inside the running backend container:

```bash
docker compose exec backend npm run seed
```

## Option B: Traditional VPS with PM2 + Nginx (no Docker)

1. **Provision a VPS** (Ubuntu 22.04+), install Node.js 18+, and a system
   Nginx. Either install MongoDB locally or use Atlas (recommended).

2. **Clone and configure:**
   ```bash
   git clone <your-repo-url>
   cd honey-portfolio/backend
   npm install --omit=dev
   cp .env.example .env   # fill in real secrets, NODE_ENV=production
   npm run seed
   ```

3. **Run the API with PM2** so it survives reboots and restarts on crash:
   ```bash
   npm install -g pm2
   pm2 start server.js --name honey-api
   pm2 save
   pm2 startup   # follow the printed instructions to enable on boot
   ```

4. **Build the frontend** and let Nginx serve the static files:
   ```bash
   cd ../frontend
   npm install
   echo "VITE_API_URL=https://api.your-domain.com/api" > .env
   npm run build
   sudo cp -r dist/* /var/www/honey-portfolio/
   ```

5. **Nginx server blocks** — one for the static frontend, one proxying to the
   API:
   ```nginx
   # /etc/nginx/sites-available/honey-frontend
   server {
       listen 80;
       server_name your-domain.com;
       root /var/www/honey-portfolio;
       index index.html;
       location / { try_files $uri $uri/ /index.html; }
   }

   # /etc/nginx/sites-available/honey-api
   server {
       listen 80;
       server_name api.your-domain.com;
       location / {
           proxy_pass http://localhost:5000;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
           proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
           proxy_set_header X-Forwarded-Proto $scheme;
       }
   }
   ```
   Enable both sites, then run `sudo certbot --nginx` to issue free TLS
   certificates for both domains.

## Post-deploy checklist (either option)

- [ ] `CLIENT_URL` in the backend `.env` matches the exact frontend origin
      (including `https://`, no trailing slash).
- [ ] `VITE_API_URL` in the frontend points at the deployed API's `/api` path.
- [ ] Both services are served over HTTPS — required for the `secure` +
      `sameSite=none` admin cookie to work across origins.
- [ ] Logged into `/admin/login` with the seeded credentials and changed the
      password.
- [ ] Uploaded a real profile photo, resume PDF, and at least one project
      and certificate through the admin dashboard.
- [ ] Updated `robots.txt`, `sitemap.xml`, and the canonical/OG URLs in
      `index.html` to the real production domain.
