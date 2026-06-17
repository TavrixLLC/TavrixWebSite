# Tavrix LLC Website

Production-ready corporate website for Tavrix LLC, built with Next.js App Router, TypeScript, Tailwind CSS, Zod, React Hook Form, Docker, Nginx, and Certbot-ready deployment documentation.

Sample project records are included to demonstrate the design. Replace them with verified Tavrix LLC project information before making public claims.

## Features

- Locale routes for English and Arabic: `/en`, `/ar`
- Sticky responsive navigation with language switching
- Home, About, Services, Projects, Project Details, Contact, Privacy, Terms, and custom 404 pages
- Typed service and project data in `src/data`
- Contact API with Zod validation, honeypot protection, basic rate limiting, and SMTP support
- SEO metadata, sitemap, robots, manifest, Open Graph, and JSON-LD
- Dockerfile, Docker Compose, Nginx reverse proxy config, deployment scripts, and GitHub Actions CI
- Tests for contact validation, project lookup/filtering, and locale handling

## Local Development

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:3000/en`.

## Environment Variables

```env
SMTP_HOST=
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=
SMTP_PASSWORD=
SMTP_FROM_EMAIL=
CONTACT_RECEIVER_EMAIL=info@tavrixllc.com
```

Do not commit a real `.env` file.

## Commands

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Content Structure

- Company config: `src/config/company.ts`
- Navigation: `src/data/navigation.ts`
- Services: `src/data/services.ts`
- Projects: `src/data/projects.ts`
- Translations: `src/messages/en.ts`, `src/messages/ar.ts`

## Add or Edit Services

Edit `src/data/services.ts`. Add one object with a unique `slug`, icon, descriptions, capabilities, use cases, and technologies. Service cards and service page sections are generated from this file.

## Add a New Project

Edit `src/data/projects.ts` and add one typed project object:

```ts
{
  id: "verified-project-id",
  slug: "verified-project-slug",
  title: "Verified Project Title",
  shortDescription: "...",
  fullDescription: "...",
  category: "Web Platforms",
  status: "Completed",
  technologies: ["Next.js"],
  features: ["..."],
  challenges: ["..."],
  solutions: ["..."],
  results: ["..."],
  coverImage: "/images/your-image.png",
  gallery: ["/images/your-image.png"],
  featured: true,
  confidential: true
}
```

Set `featured: true` to show it on the home page. Add replacement project images under `public/images`.

## Docker

```bash
docker compose build
docker compose up -d
curl http://127.0.0.1:3000/api/health
```

The app binds only to `127.0.0.1:3000` for host Nginx proxying and is not exposed publicly.

## DNS Records

Create these records with the domain provider:

```text
A  @    80.241.212.114
A  www  80.241.212.114
TTL Auto or 3600
```

Verify before SSL:

```bash
dig tavrixllc.com
dig www.tavrixllc.com
nslookup tavrixllc.com
nslookup www.tavrixllc.com
```

Both names must resolve to `80.241.212.114` before requesting certificates.

## Ubuntu Server Setup

```bash
sudo apt update && sudo apt upgrade -y
sudo adduser deploy
sudo usermod -aG sudo deploy
sudo apt install -y ca-certificates curl gnupg git nginx certbot python3-certbot-nginx
sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo $VERSION_CODENAME) stable" | sudo tee /etc/apt/sources.list.d/docker.list
sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
sudo usermod -aG docker deploy
sudo ufw allow OpenSSH
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

Do not enable UFW before allowing OpenSSH.

## Deployment

```bash
git clone <repository-url> tavrix-website
cd tavrix-website
cp .env.example .env
nano .env
chmod +x scripts/deploy.sh scripts/update.sh
./scripts/deploy.sh
sudo cp nginx/tavrixllc.conf /etc/nginx/sites-available/tavrixllc.conf
sudo ln -s /etc/nginx/sites-available/tavrixllc.conf /etc/nginx/sites-enabled/tavrixllc.conf
sudo nginx -t
sudo systemctl reload nginx
curl http://127.0.0.1:3000/api/health
```

## SSL

Only after DNS resolves correctly:

```bash
sudo certbot --nginx -d tavrixllc.com -d www.tavrixllc.com
sudo certbot renew --dry-run
```

Do not claim HTTPS is active until the certificate is issued and tested.

## Health Checks

```bash
curl http://127.0.0.1:3000/api/health
curl https://tavrixllc.com/api/health
docker compose ps
```

## Backups and Updates

Back up `.env`, Nginx config, and any future uploaded assets or database volumes before updates. Use:

```bash
./scripts/update.sh
```

## Troubleshooting

- Contact form returns configuration error: fill SMTP values in `.env`.
- Nginx fails: run `sudo nginx -t` and inspect `/var/log/nginx/error.log`.
- Docker health check fails: run `docker compose logs --tail=100 web`.
- SSL fails: verify DNS for both `tavrixllc.com` and `www.tavrixllc.com` first.
