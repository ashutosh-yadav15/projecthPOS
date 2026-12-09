# SWAAD-POS implementation status

Updated: 2026-12-09

## Implemented in this branch
| Module | Status | Scope |
|---|---|---|
| MERN foundation | Implemented | React/Vite, Express, Mongoose |
| Owner onboarding | Implemented | Tenant, first outlet and owner creation |
| Email/password auth | Implemented | bcrypt, session cookie |
| Google auth | Implemented, configuration required | Google ID-token verification on server |
| Protected sessions | Implemented | Login, current session and logout |
| Outlet selector | Implemented | Current user assigned outlet scope |
| Menu management | Implemented | Create, edit, soft-disable, availability |
| POS | Implemented | Add menu items, calculate preview, create order |
| KOT reference | Implemented | Unique KOT reference attached to each order |
| Payment recording | Implemented | Manual methods, partial payments |
| Order workflow | Implemented | New, accepted, preparing, ready, served |
| Owner dashboard | Implemented | Aggregated actual order totals |

## Not yet implemented
- Email verification, password reset, staff invitations and configurable permissions
- Table floor plans, reservations, bill splitting and refunds
- Full kitchen display stations, print routing and realtime events
- Inventory ledger, recipes, stock deduction, purchasing and suppliers
- CRM, loyalty, QR ordering, online storefront, delivery assignments and feedback
- Complete GST invoice treatment, PDF/thermal printing
- Actual external gateway, aggregator, WhatsApp or SMS connections
- SaaS super-admin, subscriptions, plan feature enforcement and add-ons
- Offline POS, conflict-safe sync, hardware bridge and full audit logs
- Full end-to-end tests and production deployment validation

## Guardrails
Dashboard metrics come from order documents rather than hardcoded numbers. Prices and tax rates are re-read from MongoDB. Tenant identity is derived from the signed-in user. Monetary values are stored as integer paise. No provider integration is represented as connected without verification.
