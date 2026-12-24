# SecurePay

A web app that takes test payments through Stripe, built with security in mind.

**Status: in progress.** The skeleton runs: the API answers a status check and the web app shows the result. Payments, the database, sign in and full Docker support come next.

## Stack

| Part | Technology | State |
| --- | --- | --- |
| API | Java 25, Spring Boot 4 | Skeleton running |
| Web app | React, TypeScript, Vite | Skeleton running |
| Payments | Stripe, test mode only | Planned |
| Database | PostgreSQL | Container ready, not connected yet |
| Sign in | OAuth2 with GitHub, then Google | Planned |
| Containers | Docker Compose | Database only |
| Checks | GitHub Actions | Builds the API and web app, and runs the API tests |

## Run it

You need JDK 25 and Node 24.

**API**, from the `api` folder:

```bash
./gradlew bootRun        # macOS and Linux
.\gradlew.bat bootRun    # Windows
```

Then open http://localhost:8080/api/status.

**Web app**, in a second terminal, from the `web` folder:

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

**Database**, only needed from step 2 of the plan. Copy `.env.example` to `.env`, set a password, then run this from the main folder:

```bash
docker compose up -d db
```

## Layout

```
api/                 Spring Boot API
web/                 React and TypeScript web app
docs/BUILD_PLAN.md   What gets built next, step by step
compose.yaml         Local PostgreSQL
.env.example         The settings the app needs, without values
```

## Security rules for this project

- Stripe test keys only. No real cards and no real money.
- Card details never touch this server, because Stripe's own checkout page collects them.
- Secrets live in environment variables. `.env` is ignored by Git.
- The server decides the price. The browser never does.

## Plan

See [docs/BUILD_PLAN.md](docs/BUILD_PLAN.md).

## Licence

Apache 2.0. See [LICENSE](LICENSE).
