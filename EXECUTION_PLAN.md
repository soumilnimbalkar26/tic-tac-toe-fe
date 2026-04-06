# Execution Plan

## Goal

Deliver a production-ready multiplayer Tic-Tac-Toe game using a server-authoritative Nakama backend and a mobile-first public frontend.

The implementation will use two repositories:

- `tictactoe-backend`
- `tictactoe-client`

This planning pack exists in the current root folder to define execution before repository scaffolding starts.

## Execution Choice

- Frontend: React + TypeScript + Vite + Tailwind
- Backend: Nakama with Go runtime modules
- Database: Postgres used by Nakama
- Frontend hosting: Vercel
- Backend hosting: Dockerized deployment on a VM (DigitalOcean droplet or AWS EC2)
- CI/CD: GitHub Actions

## What Exists Today

The current workspace root is empty. There are no existing drafts, workflows, infrastructure files, or repo scaffolds.

## What Must Be True Before Full Implementation

The following planning artifacts should be in place before building features:

- backend architecture draft
- client architecture draft
- backend-client contract draft
- repository split and folder structure
- CI/CD workflow drafts
- deployment guide draft
- prerequisite checklist

## Correct Build Order

Do not build full production infrastructure first. Build the minimum planning and local infrastructure first, then validate the core authoritative match flow early.

Recommended order:

1. Finalize planning documents
2. Create the two repositories
3. Set up local backend infrastructure with Docker Compose
4. Implement authoritative backend match flow
5. Connect the frontend to a stable backend contract
6. Add leaderboard and timed mode
7. Add CI enforcement
8. Add staging and production deployment automation
9. Finalize README and deployment documentation

## Phase Plan

### Phase 0: Planning

- confirm two-repo architecture
- lock the tech stack
- write backend-client contract
- define environments and secrets
- draft CI/CD workflows

### Phase 1: Repository Scaffolding

- create `tictactoe-backend`
- create `tictactoe-client`
- add base README files
- add env example files
- add workflow files

### Phase 2: Local Infrastructure

- run Nakama locally with Postgres via Docker Compose
- verify backend module build process
- configure client local environment to talk to Nakama

### Phase 3: Core Multiplayer

- implement auth bootstrap
- implement quick match
- implement create room and join room
- implement authoritative Tic-Tac-Toe match logic
- implement real-time match state sync

### Phase 4: Reliability and Persistence

- persist wins, losses, draws, and streaks
- add leaderboard endpoints and UI
- implement disconnect and reconnect policy
- add timed mode

### Phase 5: Delivery

- enable CI in both repos
- deploy staging backend
- deploy production backend
- connect client to Vercel
- complete smoke testing
- finalize documentation

## First Practical Task

The first practical task is not cloud infrastructure. The first practical task is to scaffold both repositories and establish the backend-client contract, while standing up local Nakama infrastructure in parallel.

## Definition of Ready for Feature Work

Feature work should start only after:

- local Nakama + Postgres boot successfully
- backend Go runtime can build locally
- client can read endpoint configuration from env
- the contract for match state and gameplay messages is documented
- both repos have at least CI draft workflows checked in

## Definition of Done for Submission

The assignment is complete when:

- source code for both repos is available
- frontend is publicly accessible
- backend endpoint is publicly accessible
- real-time multiplayer works between two clients
- backend enforces move validation server-side
- leaderboard works
- documentation explains setup, architecture, deployment, and testing
