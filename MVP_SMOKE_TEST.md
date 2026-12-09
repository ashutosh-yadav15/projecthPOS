# SWAAD-POS MVP smoke test

Use a disposable development MongoDB database.

## Start the application
1. Configure server/.env from server/.env.example.
2. Configure client/.env from client/.env.example when testing Google login.
3. Run npm install and npm run dev from the repository root.
4. Open http://localhost:5173.

## Owner onboarding and authentication
- Register an owner with a unique email, restaurant name, outlet name and password of at least eight characters.
- Confirm the first outlet appears in the outlet selector.
- Sign out, then sign back in with the same email and password.
- Refresh a protected page and confirm the session remains active.
- Configure a Google OAuth web client and verify a new Google account can create a workspace and a returning account can sign in.

## Menu
- Add a menu item with name, category, price, tax rate and kitchen station.
- Edit its price and description.
- Mark it unavailable, then show unavailable items and re-enable it.
- Confirm unavailable menu items do not appear in the POS catalogue.

## POS and order operations
- Add multiple menu items and adjust quantities.
- Place a dine-in and a takeaway order.
- Confirm the server-created order and KOT references appear under Orders.
- Record a partial payment, then collect the remaining balance.
- Advance an order through accepted, preparing, ready and served.
- Check the dashboard totals against the saved orders and payments.

## Important scope limitations
- The current payment actions record payments manually; they do not contact a payment gateway.
- A KOT reference is created on the order, but kitchen printer routing and a live multi-station KDS are not implemented.
- The current slice does not deduct inventory or calculate recipe consumption.
- Use only test data until tax, invoice, payment, database backup and production security settings have been reviewed.
