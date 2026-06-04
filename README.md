# FoodLoom

Micro-frontend food delivery platform with .NET backends, Kafka, and SignalR.

## Ports

| Service | URL |
|---------|-----|
| Host app | http://localhost:3000 |
| Food module | http://localhost:3001 |
| Recipe module | http://localhost:3002 |
| Admin module | http://localhost:3003 |
| AuthService | http://localhost:5126 |
| OrderService | http://localhost:5229 |
| DeliveryTrackingService (SignalR) | http://localhost:5004 |
| PostgreSQL | localhost:5432 |
| Kafka | localhost:9092 |

## Run locally

```bash
# 1. Infrastructure
docker compose up -d

# 2. Backends (three terminals)
dotnet run --project backend/AuthService
dotnet run --project backend/OrderService
dotnet run --project backend/DeliveryTrackingService

# 3. Frontends (four terminals)
# Remotes must use `npm run dev` below (build + preview). Plain `vite` will NOT serve remoteEntry.js.
cd frontend/food-module && npm install && npm run dev
cd frontend/recipe-module && npm install && npm run dev
cd frontend/admin-module && npm install && npm run dev
# Start host only after remotes show "preview" ready (remoteEntry.js is available)
cd frontend/host-app && npm install && npm run dev
```

Open http://localhost:3000 — register, log in, then use **Track Order** to place a test order and see live updates.
