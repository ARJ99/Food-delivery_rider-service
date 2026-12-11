# Rider Service

The **delivery worker** of the Food Delivery microservices project. It is the final link in the order pipeline: it picks up finished orders and dispatches a rider.

Part of the [food-delivery](https://github.com/ARJ99/food-delivery.git) umbrella repo (attached as a git submodule). See the parent README for the full architecture, setup and event flow.

## What it does

1. Consumes the **`order_ready`** event from the `rider_queue` (RabbitMQ), published by kitchen-service when food is done.
2. Randomly assigns a rider from its rider pool.
3. Records the delivery in its own `dispatches` table (Neon Postgres via Drizzle ORM) with status `Dispatched`.
4. Logs the delivery confirmation for the customer.

It runs as a pure **RabbitMQ microservice** (no HTTP endpoints) — bootstrapped with `NestFactory.createMicroservice` on `Transport.RMQ`. It emits no further events; the pipeline ends here.

## Tech

- NestJS (microservices transport: RabbitMQ / amqplib + amqp-connection-manager)
- Drizzle ORM + Neon Postgres (`@neondatabase/serverless`)
- pnpm, Jest, oxlint

## Data model

`dispatches` table: `id` (uuid), `orderId`, `customerName`, `item`, `riderStatus` (default `dispatched`), `createdAt`.

Schema lives in `src/db/schema.ts`; migrations in `drizzle/`.

## Setup

```bash
pnpm install
```

Create a `.env` file:

```env
DATABASE_URL=postgresql://<user>:<password>@<host>/<dbname>?sslmode=require
```

Requirements: a RabbitMQ broker running at `amqp://localhost:5672` (see the parent repo's `docker-compose.yaml`).

## Migrations

```bash
pnpm run db:gen    # generate migration from schema changes
pnpm run db:mig    # apply migrations
```

## Run

```bash
pnpm run start:dev    # watch mode
pnpm run start:prod   # production
```

The service logs `Rider service is listening on rider_queue` when ready.

## Tests

```bash
pnpm run test
pnpm run test:e2e
pnpm run test:cov
```

## Event contracts

| Direction | Event | Queue | Payload |
|---|---|---|---|
| Consumes | `order_ready` | `rider_queue` | `{ orderId, customerName, item }` |
