# MERN Authentication

A small MERN application demonstrating registration, login, protected navigation and sign-out.

[Live site](https://abdurrah0006.github.io/mern-authentication/) · [Render API health](https://mern-authentication-api-6smv.onrender.com/api/health) · [Case study](https://abdurrah0006.github.io/#/projects/mern-authentication)

![MERN Authentication preview](screenshots/cover.webp)

## What it does

The sign-in and registration forms use one authentication API. A successful login gives the client access to a personalised home view.

- Registration
- Login
- Protected home view
- Logout

## Technology

`React` · `Express` · `Node.js` · `MongoDB` · `JWT` · `bcrypt`

The server verifies credentials and signs a time-limited token. The frontend uses a project-specific storage key and clears its session on logout.

## Run locally

Use Node.js 24 and npm. From the repository root, run

```sh
cd "authentication-frontend"
npm ci --legacy-peer-deps
npm run dev
```

Open the address printed by Vite. Run `npm run build` to produce a production build.

## API setup

In a separate terminal, install the server with Node.js 24 and create a local configuration file.

```sh
cd "authentication-backend"
npm ci --legacy-peer-deps
cp .env.example .env
# Configure the values before starting the API
npm start
```

Set MONGO_URI to a development database. Use a unique JWT_SECRET and set CLIENT_URL to your frontend origin. The local frontend expects the API on port 5000.

## Hosting

GitHub Actions builds the frontend with the public `API_ORIGIN` repository variable set to [https://mern-authentication-api-6smv.onrender.com](https://mern-authentication-api-6smv.onrender.com/api/health). Render serves the API from `authentication-backend`. The allowed Pages origin is `https://abdurrah0006.github.io`. Server credentials belong in Render environment settings.

Render’s free service sleeps after 15 minutes without traffic. Allow about a minute for the first request. The frontend shows a connection message with a retry option.

## Database storage

The API reports its storage mode at [the health endpoint](https://mern-authentication-api-6smv.onrender.com/api/health). A 503 means the database connection is unavailable. Use fictional data only. Local file uploads can be lost when Render restarts.

For the hosted Atlas setup, save these backend environment variables in Render. Keep credentials out of Git and the Pages build.

- Set `DEMO_DATABASE` to `atlas`.
- Set `MONGO_URI` to the Atlas SRV connection string with `/portfolio_mern_authentication` before the query string. Grant the service user `readWrite` on that database only.
- Set `JWT_SECRET` to a unique, stable random secret.

The existing Render command `npm run demo` connects directly to the configured database. With Atlas selected, missing or mismatched settings stop startup. In `persistent` mode, records survive service sleep and redeploys. Temporary mode requires `DEMO_DATABASE=temporary` with no URI and discards its records on restart. Switching modes starts with the contents of the destination database. It does not copy the temporary demo records.

## Implementation notes

Multiple demos share the same GitHub Pages origin. A generic token name could accidentally carry one demo’s session into another.

I learned to isolate each app’s browser storage and enforce access checks on the server.

## More screenshots

![MERN Authentication view 2](screenshots/view-1.webp)

![MERN Authentication view 3](screenshots/view-2.webp)

## Deployment

The Pages workflow publishes from `main`. [View the workflow](.github/workflows/pages.yml).
