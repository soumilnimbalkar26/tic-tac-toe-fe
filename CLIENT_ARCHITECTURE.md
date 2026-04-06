# Client Architecture

## Repository

Repository name:

- `tictactoe-client`

## Technology Choice

- React
- TypeScript
- Vite
- Tailwind CSS
- Vercel for hosting

## Responsibilities

The client is responsible for presentation, interaction, and connection to Nakama. It must not own trusted gameplay decisions.

Client responsibilities:

- bootstrap authentication
- connect to Nakama
- show lobby and matchmaking flows
- create room and join room flows
- render board state
- render player identity and match state
- render leaderboard
- show disconnect and reconnect state
- show timed mode countdown

## Screens

- landing or bootstrap screen
- lobby
- quick match state
- create room
- join room
- game screen
- result state
- leaderboard screen

## UX Priorities

- mobile-first layout
- clear current-turn indicator
- obvious match status
- room code visibility
- low-friction reconnect experience
- clear invalid-move feedback
- responsive behavior on desktop and mobile

## Data Rules

The client should only render backend-provided state and submit intent messages.

The client should not:

- decide winner
- enforce turn order
- finalize timeouts
- accept local-only board state as truth

The backend remains the trusted source of gameplay state and match outcomes.

## Suggested Repository Structure

```text
tictactoe-client/
  src/
    app/
    components/
    screens/
    lib/
      nakama.ts
      game-contract.ts
    state/
  public/
  .github/
    workflows/
      ci.yml
  .env.example
  README.md
  vite.config.ts
```

## Environment Variables

Minimum frontend variables:

- `VITE_NAKAMA_HOST`
- `VITE_NAKAMA_PORT`
- `VITE_NAKAMA_USE_SSL`

## Minimum Testing Scope

- session bootstrap sanity check
- lobby flow tests
- board rendering tests
- reconnect banner/state tests
- leaderboard rendering tests
- build validation in CI
