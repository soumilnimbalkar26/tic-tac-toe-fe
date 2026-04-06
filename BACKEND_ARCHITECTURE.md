# Backend Architecture

## Repository

Repository name:

- `tictactoe-backend`

## Technology Choice

- Nakama
- Go runtime modules
- Postgres
- Docker
- GitHub Actions

## Responsibilities

The backend owns all authoritative game logic and all trusted state transitions.

Backend responsibilities:

- authenticate players
- create and join matches
- support automatic matchmaking
- host authoritative Tic-Tac-Toe game state
- validate all player moves
- reject invalid actions
- broadcast validated state updates
- handle disconnections and reconnects
- persist game results
- maintain leaderboard data
- support timed mode

## Core Authoritative State

Each match should contain:

- `matchId`
- `players`
- `board`
- `currentTurn`
- `status`
- `winner`
- `winningLine`
- `moveNumber`
- `mode`
- `turnDeadline`
- `disconnectGrace`

## Match Flow

1. Player authenticates.
2. Player selects quick match or room-based join.
3. Backend matchmaker or room flow places the player into a Nakama match.
4. Match handler initializes state.
5. Backend sends initial snapshot to both players.
6. A player submits a move.
7. Backend validates:
   - player belongs to match
   - match is active
   - it is the player's turn
   - requested cell is empty
8. Backend applies the move.
9. Backend computes winner or draw.
10. Backend broadcasts new state.
11. Backend persists result and updates leaderboard.

## Disconnect Policy

Recommended policy:

- if a player disconnects, start a `30s` grace timer
- if the player reconnects in time, restore them to the match
- if the player does not reconnect, forfeit the match

This policy is simple, fair, and easy to explain.

## Timed Mode

Timed mode should be designed in from the start even if delivered later.

- `classic`: no turn timer
- `timed`: `30s` turn timer

Timed mode rules:

- timer starts when a player's turn begins
- if the player does not move before deadline, they forfeit
- timeout resolution is server-driven

## Persistence

Persist at least:

- wins
- losses
- draws
- win streak

Leaderboard should support:

- top players query
- player rank lookup
- statistics display

## Suggested Repository Structure

```text
tictactoe-backend/
  cmd/
    nakama/
  internal/
    match/
    rpc/
    hooks/
    leaderboard/
  config/
    local.yml
    production.yml
  infra/
    docker-compose.local.yml
    docker-compose.prod.yml
    deploy.ps1
  tests/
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
```

## Minimum Testing Scope

- move validation tests
- winner detection tests
- draw detection tests
- turn-order tests
- disconnect timeout tests
- timed mode timeout tests
- leaderboard update tests
