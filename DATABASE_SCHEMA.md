# SWAAD-POS database schema

The current Mongoose schema supports the implemented product slice.

- Tenant: restaurant boundary, unique slug, owner, status and plan.
- Outlet: tenant reference, name, code, address, phone, GSTIN, currency and timezone. Outlet code is unique within tenant.
- User: tenant reference, assigned outlet IDs, email, password hash or verified Google subject, role and active state.
- MenuItem: tenant and outlet references, name, category, description, price in paise, tax rate, kitchen station and availability.
- Order: tenant and outlet references, order and KOT identifiers, order type, item snapshots, totals in paise, payment records and order status.

## Isolation
Authenticated requests derive tenant identity from the user record. Restaurant data queries constrain tenantId. Outlet operations also constrain outletId to the user's assigned outlets. Never trust a client-supplied tenant ID.

## Future models
The full product scope still requires permission records, tables/areas, kitchen stations, stock transactions, recipes, vendors, purchase orders, customers, loyalty, reservations, expenses, subscriptions, integrations, audit logs and notifications. These are intentionally not added as empty placeholder collections.
