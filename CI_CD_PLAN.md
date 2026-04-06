# CI/CD Plan

## Overview

The project uses two repositories with independent pipelines:

- `tictactoe-backend`
- `tictactoe-client`

This split allows separate deployment cadence while keeping the contract between the two repos explicit.

## Environments

Use these environments:

- `local`
- `staging`
- `production`

`local` is for development.
`staging` is the first public verification environment.
`production` is the final submission environment.

## Backend Pipeline

### Backend CI

Trigger:

- pull requests
- pushes to `main`

Steps:

- checkout
- set up Go
- download Go modules
- format or lint checks
- run tests
- build Go runtime
- build Docker image

### Backend Staging CD

Trigger:

- push to `main`

Steps:

- build immutable Docker image
- push image to GHCR
- SSH to staging VM
- pull latest image
- restart compose services
- run health check

### Backend Production CD

Trigger:

- git tag matching `v*`

Steps:

- build immutable Docker image
- push production-tagged image
- SSH to production VM
- pull latest image
- restart compose services
- run health check

## Client Pipeline

### Client CI

Trigger:

- pull requests
- pushes to `main`

Steps:

- checkout
- install dependencies
- lint
- typecheck
- test
- build

### Client CD

Recommended approach:

- use Vercel GitHub integration

Behavior:

- preview deploys on PRs
- production deploy on merge to `main`

Optional alternative:

- deploy with Vercel CLI from GitHub Actions

For this assignment, native Vercel GitHub integration is simpler and easier to maintain.

## Backend GitHub Actions Workflow Drafts

### `ci.yml`

```yaml
name: Backend CI

on:
  pull_request:
  push:
    branches:
      - main

jobs:
  ci:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Go
        uses: actions/setup-go@v5
        with:
          go-version: '1.22'

      - name: Download modules
        run: go mod download

      - name: Format check
        run: test -z "$(gofmt -l .)"

      - name: Test
        run: go test ./...

      - name: Build runtime
        run: go build ./...

      - name: Build Docker image
        run: docker build -t tictactoe-backend:${{ github.sha }} .
```

### `deploy-staging.yml`

```yaml
name: Deploy Backend Staging

on:
  push:
    branches:
      - main

permissions:
  contents: read
  packages: write

jobs:
  deploy-staging:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Log in to GHCR
        uses: docker/login-action@v3
        with:
          registry: ghcr.io
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}

      - name: Extract image metadata
        id: meta
        uses: docker/metadata-action@v5
        with:
          images: ghcr.io/${{ github.repository }}/nakama
          tags: |
            type=raw,value=staging
            type=sha

      - name: Build and push image
        uses: docker/build-push-action@v6
        with:
          context: .
          push: true
          tags: ${{ steps.meta.outputs.tags }}
          labels: ${{ steps.meta.outputs.labels }}

      - name: Setup SSH
        uses: webfactory/ssh-agent@v0.9.0
        with:
          ssh-private-key: ${{ secrets.STAGING_SSH_KEY }}

      - name: Deploy on staging server
        run: |
          ssh -p ${{ secrets.STAGING_PORT }} -o StrictHostKeyChecking=no ${{ secrets.STAGING_USER }}@${{ secrets.STAGING_HOST }} "
            cd /opt/tictactoe-backend &&
            docker login ghcr.io -u ${{ github.actor }} -p ${{ secrets.GITHUB_TOKEN }} &&
            docker compose pull &&
            docker compose up -d &&
            docker image prune -f
          "
```

### `deploy-production.yml`

```yaml
name: Deploy Backend Production

on:
  push:
    tags:
      - 'v*'

permissions:
  contents: read
  packages: write

jobs:
  deploy-production:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Log in to GHCR
        uses: docker/login-action@v3
        with:
          registry: ghcr.io
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}

      - name: Extract image metadata
        id: meta
        uses: docker/metadata-action@v5
        with:
          images: ghcr.io/${{ github.repository }}/nakama
          tags: |
            type=raw,value=latest
            type=ref,event=tag

      - name: Build and push image
        uses: docker/build-push-action@v6
        with:
          context: .
          push: true
          tags: ${{ steps.meta.outputs.tags }}
          labels: ${{ steps.meta.outputs.labels }}

      - name: Setup SSH
        uses: webfactory/ssh-agent@v0.9.0
        with:
          ssh-private-key: ${{ secrets.PROD_SSH_KEY }}

      - name: Deploy on production server
        run: |
          ssh -p ${{ secrets.PROD_PORT }} -o StrictHostKeyChecking=no ${{ secrets.PROD_USER }}@${{ secrets.PROD_HOST }} "
            cd /opt/tictactoe-backend &&
            docker login ghcr.io -u ${{ github.actor }} -p ${{ secrets.GITHUB_TOKEN }} &&
            docker compose pull &&
            docker compose up -d &&
            docker image prune -f
          "
```

## Client GitHub Actions Workflow Draft

### `ci.yml`

```yaml
name: Client CI

on:
  pull_request:
  push:
    branches:
      - main

jobs:
  ci:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Lint
        run: npm run lint

      - name: Typecheck
        run: npm run typecheck

      - name: Test
        run: npm test -- --runInBand

      - name: Build
        run: npm run build
        env:
          VITE_NAKAMA_HOST: example.com
          VITE_NAKAMA_PORT: 443
          VITE_NAKAMA_USE_SSL: "true"
```

## Required Secrets

Backend repo:

- `STAGING_HOST`
- `STAGING_USER`
- `STAGING_SSH_KEY`
- `STAGING_PORT`
- `PROD_HOST`
- `PROD_USER`
- `PROD_SSH_KEY`
- `PROD_PORT`

Client repo:

- Vercel-managed secrets if using native Vercel integration
- `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` only if deploying with Vercel CLI from Actions

## Recommended Rollout Order

1. Add CI to both repos immediately after scaffolding.
2. Add backend staging deploy after Docker image build is stable.
3. Add Vercel integration for client after frontend can build and connect to staging.
4. Add production deploy only after staging has been manually verified.
