# SyncSpace

SyncSpace is a React/Vite health-monitoring dashboard with an Express, MongoDB, and JWT backend.

## Verify locally

```bash
npm.cmd run lint
npm.cmd run build
```

Copy `server/.env.example` to `server/.env`, then set a secure `JWT_SECRET` and a reachable MongoDB connection string. For local development, the Vite proxy routes `/api` to `http://localhost:5000`.

```bash
npm.cmd run dev
```

## Deploy with Render, Vercel, and MongoDB Atlas

1. Create a MongoDB Atlas cluster, then create a dedicated database user with access only to this application's database. Atlas requires both a database user and an IP access-list entry before the service can connect. For a Render service with dynamic outbound IP addresses, allow `0.0.0.0/0` only if you cannot use a more restrictive network option; protect it with a long, unique database password.

2. Copy the Atlas Node.js connection string and replace the username, password, and database name. It should resemble:

```text
mongodb+srv://<user>:<password>@<cluster>.mongodb.net/syncspace?retryWrites=true&w=majority
```

3. Push this project to GitHub, GitLab, or Bitbucket. In Render, create a new **Blueprint** from that repository. Render detects `render.yaml` and creates the backend service using the correct build, start, and liveness commands.

4. In Render, enter these secret environment variables when prompted:

```text
JWT_SECRET=<a unique random secret of at least 32 characters>
MONGO_URI=<your Atlas connection string>
CORS_ORIGIN=<set after Vercel deploys, e.g. https://syncspace.vercel.app>
```

5. In Vercel, import the same repository and set the **Root Directory** to `client`. Before deploying, set:

```text
VITE_API_BASE_URL=https://<your-render-service>.onrender.com/api/v1
VITE_APP_TITLE=SyncSpace Architecture
```

Vercel uses `client/vercel.json` to build and publish `client/dist`, including the single-page-app route fallback.

6. Copy the resulting Vercel URL into Render's `CORS_ORIGIN` setting and redeploy the Render service. Then verify:

```text
https://<your-render-service>.onrender.com/api/v1/health/liveness
https://<your-vercel-project>.vercel.app
```

### Manual backend deployment

If you prefer not to use the Render Blueprint, deploy the backend as a Node service using:

```bash
cd server
npm.cmd run build
npm.cmd start
```

Set every value listed in `server/.env.example` in the hosting provider's environment settings. Configure its health check to use `/api/v1/health/liveness`.

Deploy the frontend as a static Vite site. Before building it, set `VITE_API_BASE_URL` to the public backend URL ending in `/api/v1`, then run:

```bash
cd client
npm.cmd run build
```

Publish `client/dist`. Set `CORS_ORIGIN` on the backend to the exact deployed frontend origin. Never commit `.env` files or production secrets.
