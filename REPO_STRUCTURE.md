# Repo Structure

## Chosen Strategy

Use two repositories:

- `tictactoe-backend`
- `tictactoe-client`

The split is intentional and should be explained as independent deployment boundaries between product UI and multiplayer backend infrastructure.

## Backend Repository Layout

```text
tictactoe-backend/
  cmd/
    nakama/
      main.go
  internal/
    match/
      handler.go
      state.go
      rules.go
    rpc/
      create_room.go
      join_room.go
      get_leaderboard.go
    hooks/
      auth.go
      match_events.go
    leaderboard/
      stats.go
  config/
    local.yml
    production.yml
  infra/
    docker-compose.local.yml
    docker-compose.prod.yml
    deploy.ps1
  tests/
    match-handler.test.ts
    leaderboard.test.ts
  .github/
    workflows/
      ci.yml
      deploy-staging.yml
      deploy-production.yml
  .env.example
  Dockerfile
  go.mod
  go.sum
  README.md
  CONTRACT.md
  ARCHITECTURE.md
```

## Client Repository Layout

```text
tictactoe-client/
  src/
    app/
    components/
      Board.tsx
      Lobby.tsx
      MatchStatus.tsx
      Leaderboard.tsx
    screens/
      HomeScreen.tsx
      MatchScreen.tsx
      LeaderboardScreen.tsx
    lib/
      nakama.ts
      game-contract.ts
    state/
      session.ts
      match.ts
  public/
  .github/
    workflows/
      ci.yml
  .env.example
  package.json
  tsconfig.json
  vite.config.ts
  README.md
  ARCHITECTURE.md
```

## Root-Level Planning Pack Purpose

The current root folder is not the final product repo. It is the planning workspace used to define:

- architecture
- repo split
- execution sequence
- CI/CD
- deployment

## First Files To Create Inside Each Repo

Backend:

- `README.md`
- `ARCHITECTURE.md`
- `CONTRACT.md`
- `.env.example`
- `.github/workflows/ci.yml`
- `.github/workflows/deploy-staging.yml`
- `.github/workflows/deploy-production.yml`

Client:

- `README.md`
- `ARCHITECTURE.md`
- `.env.example`
- `.github/workflows/ci.yml`
