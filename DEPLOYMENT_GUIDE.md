# Deployment Guide

## Goal

Deploy a public frontend and a public Nakama backend with a simple, reliable setup suitable for an assignment submission.

## Deployment Choice

Frontend:

- Vercel

Backend:

- DigitalOcean droplet or AWS EC2
- Docker Compose
- Nakama container
- Postgres container

This keeps the platform easy to explain and quick to operate.

## Backend Deployment Model

The backend server should host:

- `nakama`
- `postgres`

Optional:

- `nginx` for reverse proxy and TLS termination

## Backend VM Prerequisites

Before CI/CD can deploy successfully, the VM must already have:

- Docker installed
- Docker Compose plugin installed
- deployment directory created, for example `/opt/tictactoe-backend`
- `docker-compose.yml` present
- `.env` file present
- firewall rules configured
- domain or public IP ready

## Backend Runtime Ports

Common Nakama ports:

- `7349`
- `7350`
- `7351`

If a reverse proxy is used, expose only the required public ports and keep internal service wiring private.

## Frontend Deployment Model

The frontend should be deployed from the `tictactoe-client` repo to Vercel.

Recommended Vercel behavior:

- PR previews enabled
- production deploy on merge to `main`

## TLS and Public Access

Recommended public setup:

- frontend: `https://game.example.com`
- backend: `https://api.example.com` or `wss://api.example.com`

If using a custom domain:

- configure DNS before final production validation

## Deployment Steps

### Backend Staging

1. Provision VM
2. Install Docker and Compose
3. Create `/opt/tictactoe-backend`
4. Add compose file and env file
5. Configure GitHub Actions secrets
6. Push to `main`
7. Verify container pull and startup
8. Run smoke test against staging endpoint

### Backend Production

1. Reuse the same model with production values
2. Push a release tag like `v1.0.0`
3. Verify health and runtime logs

### Frontend

1. Import repo into Vercel
2. Configure production environment variables
3. Configure preview environment variables
4. Trigger first preview build
5. Merge to `main`
6. Validate frontend against staging or production backend

## Smoke Test Checklist

- backend endpoint reachable
- client can authenticate
- quick match works with two clients
- room creation and room join work
- invalid move is rejected
- leaderboard updates after a completed game
- timed mode works if implemented

## Documentation Requirements

Each repo README should include:

- setup instructions
- environment variables
- local run instructions
- deployment steps
- testing instructions
- architecture summary

## Recommendation

Do not attempt advanced infrastructure like Kubernetes for this assignment unless all core gameplay and documentation are already complete.

