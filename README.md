# SWAAD-POS

SWAAD-POS is a MERN restaurant point-of-sale and operations application. It uses React + Vite, Node.js + Express, and MongoDB + Mongoose. The current development branch contains the first working product slice.

## Implemented
- Owner registration with restaurant tenant and first outlet creation.
- Email/password authentication using bcrypt password hashing.
- Google Identity Services sign-in with server-side ID-token verification.
- HttpOnly JWT session cookie, logout, protected API routes.
- Tenant/outlet scoped menu CRUD.
- POS order creation using database menu prices and server-side totals.
- KOT reference generation with each order.
- Manual cash, UPI, card, online and other payment recording, including partial payments.
- Order status workflow and daily owner dashboard metrics aggregated from MongoDB.

This is a functional first phase, not the full restaurant SaaS scope. Read IMPLEMENTATION_STATUS.md for boundaries.

## Stack
- Client: React 18, React Router 7, Vite, Lucide
- Server: Node.js 20.19+, Express, Mongoose 9
- Database: MongoDB
- Authentication: bcrypt, JWT HttpOnly cookie, Google Identity Services

## Local setup
1. Install Node.js 20.19+ (Node 24 is used by CI) and run MongoDB locally or use MongoDB Atlas.
2. Copy server/.env.example to server/.env. Set MONGODB_URI and a unique random JWT_SECRET of at least 32 characters.
3. Copy client/.env.example to client/.env. Set VITE_GOOGLE_CLIENT_ID.
4. In Google Cloud Console create an OAuth 2.0 Web client and add http://localhost:5173 as an authorised JavaScript origin. Put the same client ID in the server GOOGLE_CLIENT_ID and client VITE_GOOGLE_CLIENT_ID.
5. From the repository root run npm install, then npm run dev. The API uses Node's built-in watch mode in development.
6. Open http://localhost:5173 and register a restaurant owner.

Email/password works without Google credentials. Google sign-in is available after configuring the OAuth client ID.

## Checks
Run npm test, npm run build or npm run check from the repository root. CI also runs npm audit and fails on moderate or higher advisories.

Never commit .env files. Use HTTPS in production, restrict CLIENT_ORIGIN, protect MongoDB credentials, configure backups and review tax setup before real billing. Current payment recording is manual; no external payment gateway is represented as connected.
