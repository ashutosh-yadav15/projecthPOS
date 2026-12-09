# SWAAD-POS API

Base path: /api. Authenticated endpoints use the HttpOnly swaad_session cookie.

- GET /health — process health.
- POST /auth/register — body: { name, email, password, restaurantName, outletName }.
- POST /auth/login — body: { email, password }.
- POST /auth/google — body: { credential, restaurantName?, outletName? }. Server verifies the Google ID token.
- GET /auth/me — current user and tenant.
- POST /auth/logout — clear session.
- GET /restaurant/me — current tenant and assigned outlets.
- POST /restaurant/outlets — body: { name, address?, phone? }.
- GET /menu?outletId=...&all=true — list outlet menu.
- POST /menu — body: { outletId, name, category, price, taxRate?, description?, station?, sku? }.
- PATCH /menu/:id — update item.
- DELETE /menu/:id — mark item unavailable.
- GET /orders?outletId=... — latest 100 outlet orders.
- POST /orders — body: { outletId, items: [{ menuItemId, quantity, notes? }], orderType?, tableLabel?, discount?, notes? }.
- POST /orders/:id/payments — body: { amount, method, reference? }. Methods: CASH, UPI, CARD, ONLINE, OTHER.
- PATCH /orders/:id/status — body: { status }.
- GET /reports/summary?outletId=... — daily sales and payment summary.

Currency values in API requests/responses are INR rupees; MongoDB stores money as integer paise.
