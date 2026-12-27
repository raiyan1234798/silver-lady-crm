# Silver Lady — Boutique Retail CRM (Demo)

Live demo: https://silver-lady-crm.vercel.app

## Demo logins
Tap a role on the login screen — no password, straight to dashboard
- Owner — all stores, reports, automations, integrations, add/edit stores
- Store Manager — customers, inbox, leads, loyalty, reports, integrations (view/sync)
- Sales Staff — dashboard, customers, inbox, leads, alterations

## What's inside
1. Customer list + purchase history (size, colour/style preferences, occasion, birthday, wishlist, trial/visit history)
2. WhatsApp + Instagram enquiries inbox (reply, convert to lead/customer)
3. Lead tracking + follow-ups (stage, assigned staff, due dates)
4. Customers store-by-store
5. Loyalty / repeat customers (tiers, points, redeem)
6. Sales + customer reports (product/channel/staff, top customers, lead funnel, CSV export)
7. Automatic messages (templates, triggers, on/off, simulated sends + log)
8. Website orders (silverlady.in) — New → Packed → Shipped → Delivered, sync auto-creates/links customer, bill + return linked (simulated sync)
9. Integrations page (Shopify website silverlady.in, POS/billing, WhatsApp Business, Instagram — simulated status + sync log)
10. Multi-store management (add/edit stores)
Plus: alterations tracking with auto WhatsApp on "Ready".

All names/numbers/sales are fictional sample data, interconnected across modules.
Product names/prices match silverlady.in (NIKA ₹2,299 · LEHENGA ₹3,999 · Mom & Daughter Combo ₹5,999).
Logo and light green / white / light brown theme taken from silverlady.in for this client demo.
Data saves in the browser (localStorage); "Reset demo data" restores the sample.
Integrations and message sends are simulated in the demo — live connection needs the
store's Shopify, POS/billing, WhatsApp Business and Instagram access.

## Forward note (copy-paste)
Hi! Silver Lady boutique CRM demo ready 💐
Link: https://silver-lady-crm.vercel.app
Login: tap Owner / Manager / Sales Staff — no password
Inside: customers with purchase history, WhatsApp + Instagram enquiries in one inbox,
leads & follow-ups, loyalty points, alterations, multi-store view, sales reports and
automatic WhatsApp messages. Sample data is fictional — try adding a customer, recording
a purchase, or marking an alteration Ready to see everything update together.
Note: Shopify/POS/WhatsApp/Instagram connections are shown as a simulated preview;
live connection will be done with your store access in the full version.

## Run locally
Open index.html in a browser, or: python3 -m http.server

## Update (guided tour + invoices + finance)
- Guided tour (auto on first login, restart from sidebar/More), 10 steps, mobile-clamped.
- Login password prefilled (demo1234) — one-tap role login, no wrong-password error.
- Owner shop selector: each shop separately or all combined (dashboard + finance).
- Profit and Expenses are separate views/cards (Owner only), shop-by-shop tables, add/delete expenses.
- Invoices & Bills: GST-split tax invoice per purchase, real PDF download, share PDF via device share sheet (WhatsApp), or send as text message (demo — no automatic real send).
- Offer campaign builder: segment (all/repeat/Gold-Platinum/birthday/per-store) + offer + WhatsApp/Instagram, simulated + logged. WhatsApp/Instagram automation is enquiry-demo only.
- Multi-branch create/edit/delete (delete blocked when branch has data), multi-user create/edit with role, branch and permissions.
- Repeat-last-purchase one tap; loyalty auto-points.

## Update (one-tap login + permission board + orders/returns)
- Login: tap Owner / Store Manager / Sales Staff — goes straight to that dashboard, NO password.
- Theme: light green + white + light brown (per silverlady.in direction), logo from website.
- Owner dashboard hero + separate Profit / Expenses cards + Orders (WhatsApp/Instagram) + Bills + Returns cards and lists.
- New Orders module: store / WhatsApp / Instagram / website orders, channel filters, bill shortcut.
- New Returns & Exchanges module: record, approve/complete, WhatsApp update (simulated).
- Permission control board (Owner, Team & Users): tick/untick any of 15 modules per worker — applies immediately, unticked options disappear from that user's nav/dashboard/tour. Tick all / untick all / Preview as user.
- Guided tour retained, filtered by each user's permissions.
