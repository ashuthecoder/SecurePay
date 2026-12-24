# Build plan

Each step ends with something that runs. Commit after every small change and tick the box once it works.

## Step 0: Run the skeleton

- [ ] Install JDK 25, Node 24 and Git. Docker can wait until step 2
- [ ] Start the API and open http://localhost:8080/api/status
- [ ] Start the web app and see "API is running"
- [ ] Commit the `package-lock.json` file that `npm install` creates, then change `npm install` to `npm ci` in `.github/workflows/ci.yml`

## Step 1: Payments API (Spring Boot and Stripe)

- [ ] Create a Stripe account and copy the test secret key into an environment variable called `STRIPE_SECRET_KEY`
- [ ] Add the [stripe-java](https://github.com/stripe/stripe-java) library to `api/build.gradle`
- [ ] Add a `payment` package with a controller and a service
- [ ] `POST /api/payments` creates a Stripe Checkout Session and returns its URL. The server sets the price, never the browser
- [ ] `GET /api/payments` lists payments, kept in memory for now
- [ ] Reject bad input with a clear 400 response
- [ ] Pay with Stripe's test card 4242 4242 4242 4242

## Step 2: Database (PostgreSQL)

- [ ] Start PostgreSQL with `docker compose up -d db`
- [ ] Add Spring Data JPA, the PostgreSQL driver and Flyway
- [ ] Write the first migration: a `payments` table with the amount in cents as a whole number, currency, status, Stripe session ID and created time
- [ ] Replace the in memory list with a repository
- [ ] Add a Stripe webhook that verifies the signature before it marks a payment as paid
- [ ] Handle the same webhook arriving twice without changing the result
- [ ] Write tests for the service, the controller and the webhook

## Step 3: Web app (React and TypeScript)

- [ ] Add types for a payment and its status
- [ ] Add a pay button that sends the user to Stripe Checkout
- [ ] Add a payment list with loading, empty and error states
- [ ] Add success and cancelled pages

## Step 4: Sign in (OAuth2)

- [ ] Follow Spring's [OAuth2 tutorial](https://spring.io/guides/tutorials/spring-boot-oauth2) and add GitHub sign in
- [ ] Link each payment to the signed in user
- [ ] Make sure users can only see their own payments, and prove it with a test
- [ ] Keep CSRF protection on, with an exception for the Stripe webhook only
- [ ] Add Google as a second provider

## Step 5: Docker

- [ ] Write a Dockerfile for the API that runs as a non root user
- [ ] Write a Dockerfile for the web app
- [ ] Add both to `compose.yaml` so `docker compose up` starts everything
- [ ] Build the images in CI

## Step 6: Finish

- [ ] Write a short threat model: what could go wrong and what stops it
- [ ] Add screenshots and an architecture diagram to the README
- [ ] Remove "in progress" from the README
