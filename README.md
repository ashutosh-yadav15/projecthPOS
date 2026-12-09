# SWAAD-POS

A MERN restaurant point-of-sale and operations application using React + Vite, Node.js + Express, and MongoDB + Mongoose.

## First implemented product slice
- Restaurant owner registration creates a tenant and first outlet.
- Email/password authentication uses bcrypt password hashing.
- Google Identity Services is verified server-side with the configured OAuth client ID.
- HttpOnly JWT cookie sessions, logout and protected API routes.
- Tenant/outlet scoped menu CRUD.
- POS order creation uses menu prices and tax rates read from MongoDB.
- Every new order receives an order number and KOT reference.
- Manual payment recording supports cash, UPI, card, online and other methods, including partial payments.
- Order status transitions and daily owner metrics from actual database records.

The complete restaurant SaaS scope is not yet implemented. Read IMPLEMENTATION_STATUS.md before treating this as production-ready.

## Stack
Client: React 18, React Router, Vite, Lucide.
Server: Node.js 20+, Express, Mongoose.
Database: MongoDB.
Authentication: bcrypt, JWT HttpOnly cookie, Google Identity Services.

## Local setup
1. Install Node.js 20+ and run MongoDB locally or use MongoDB Atlas.
2. Copy server/.env.example to server/.env. Set MONGODB_URI and a unique random JWT_SECRET of at least 32 characters.
3. Copy client/.env.example to client/.env. Set VITE_GOOGLE_CLIENT_ID.
4. In Google Cloud Console create an OAuth 2.0 Web client and add http://localhost:5173 as an authorised JavaScript origin. Put the same client ID in the server GOOGLE_CLIENT_ID and client VITE_GOOGLE_CLIENT_ID.
5. From the repository root run npm install, then npm run dev.
6. Open http://localhost:5173 and register a restaurant owner.

Email/password works without Google credentials. Google sign-in is available after configuring the OAuth client ID.

## Checks
Run npm test, npm run build or npm run check from the repository root.

Never commit .env files. Use HTTPS in production, restrict CLIENT_ORIGIN, protect MongoDB credentials, configure backups and have tax treatment reviewed before real billing. Current payment recording is manual; no external payment gateway is represented as connected.
