# Deployment notes

## Requirements
- Node.js 20.19+ (CI uses Node 24)
- MongoDB 7+ or a supported MongoDB Atlas cluster
- Hosting for Express API and React static build

## Environment
Server environment: NODE_ENV, PORT, MONGODB_URI, JWT_SECRET (32+ random characters), JWT_EXPIRES_IN, GOOGLE_CLIENT_ID and CLIENT_ORIGIN.
Client environment: VITE_GOOGLE_CLIENT_ID.

## Build and start
npm install
npm run build
npm start

Deploy client/dist to a static host. Forward /api/* to Express and configure an SPA fallback for React routes. A same-origin deployment is simplest for the HttpOnly session cookie.

## Production checklist
- Use HTTPS and NODE_ENV=production.
- Restrict CLIENT_ORIGIN to exact web origins.
- Configure Google OAuth authorised JavaScript origins and matching client IDs.
- Restrict MongoDB network access and credentials.
- Enable backups and test recovery.
- Add structured logging, error monitoring and uptime alerts.
- Review GST and invoice settings with the restaurant's accountant.
- Run npm run check before release.
- Review npm audit output before release.
- Never store secrets in Git or frontend build variables other than the public Google OAuth client ID.

The current auth cookie is HttpOnly and SameSite=Lax. For split-site deployments, use a deliberate CSRF and cookie architecture rather than casually changing cookie flags.
