# JT Property Rentals — V1

Student accommodation platform for Pietermaritzburg. A single JT administrator publishes
property listings (photos, videos, price, address); visitors browse, search and apply —
no visitor account required.

**Stack:** React + TypeScript + Vite + Tailwind CSS + Supabase (PostgreSQL + Storage + Auth)

---

## 1. Create the Supabase project

1. Go to [supabase.com](https://supabase.com) and sign in / sign up.
2. Click **New Project**. Choose a name (e.g. `jt-property-rentals`), a strong database
   password (save it somewhere safe), and a region close to South Africa (e.g. `eu-west-1`
   or `ap-southeast-1` — Supabase has no ZA region yet, pick the closest one).
3. Wait ~2 minutes for the project to finish provisioning.

## 2. Create the database tables

1. In your Supabase project, open **SQL Editor** (left sidebar) → **New query**.
2. Open `supabase/schema.sql` from this repo, copy the entire contents, paste it into the
   SQL editor, and click **Run**.
3. This single script creates:
   - All tables (`properties`, `property_media`, `applications`, `enquiries`,
     `landlord_submissions`)
   - Row Level Security policies (public read of published properties; only the
     authenticated admin can write; visitors can submit applications/enquiries/listings)
   - The `property-media` Storage bucket (public)
   - 3 demo properties (`is_demo = true`) so the site isn't empty on first run

You can verify the tables under **Table Editor** in the Supabase dashboard.

## 3. Configure Storage

The schema script already creates the `property-media` bucket and its policies. Nothing
else to do here — just confirm it under **Storage** in the dashboard. Uploaded photos/videos
will appear under `property-media/admin/...` and `property-media/landlord-submissions/...`.

> If you ever need to re-run just the storage section, see the bottom half of
> `supabase/schema.sql` (from `-- STORAGE BUCKET` onward) — it's safe to re-run, it uses
> `on conflict do nothing` and `drop policy if exists`.

## 4. Configure environment variables

1. In your Supabase project, go to **Project Settings → API**.
2. Copy the **Project URL** and the **anon / public** key (NOT the `service_role` key —
   never use that one in this frontend app).
3. In this repo, copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
4. Fill in the values:
   ```
   VITE_SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   VITE_JT_WHATSAPP_NUMBER=27632135998
   VITE_JT_EMAIL=thembeleafricafoundation@gmail.com
   VITE_JT_TIKTOK_URL=https://tiktok.com/@thembaleafrica
   VITE_JT_PHONE_DISPLAY=+27 63 213 5998
   ```
   `VITE_JT_WHATSAPP_NUMBER` must be digits only, country code first, no `+` or spaces
   (used to build `wa.me` links).

`.env` is already in `.gitignore` — never commit it. When you deploy (Render, Vercel,
etc.) you'll set these same variables in that platform's dashboard instead.

## 5. Create the first admin account

Supabase Auth needs at least one user before you can log in to `/admin`.

1. In Supabase, go to **Authentication → Users → Add user → Create new user**.
2. Enter the admin's email and a password. Tick **Auto Confirm User** so no confirmation
   email is required.
3. Click **Create user**.
4. That's it — this app treats *any* authenticated user as the admin (it's designed for a
   single administrator). Use these credentials to log in at `/admin/login`.

To change the password later, use **Authentication → Users → (select user) → Reset password**,
or add a "forgot password" flow later if needed.

## 6. Run the application locally

Requires [Node.js](https://nodejs.org) 18+.

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`. The homepage should show the 3 demo properties from the
seed data. Log in at `http://localhost:5173/admin/login` with the account you created in
step 5.

## 7. Deploy

### Deploying on Render (static site)

1. Push this project to a GitHub repository.
2. In Render, click **New → Static Site**, connect your repo.
3. Build command: `npm install && npm run build`
4. Publish directory: `dist`
5. Under **Environment**, add the same variables as your `.env` file
   (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_JT_WHATSAPP_NUMBER`,
   `VITE_JT_EMAIL`, `VITE_JT_TIKTOK_URL`, `VITE_JT_PHONE_DISPLAY`).
6. Under **Redirects/Rewrites**, add a rewrite rule so client-side routing works:
   - Source: `/*`
   - Destination: `/index.html`
   - Action: `Rewrite`
   (Without this, refreshing a page like `/admin/properties` will 404.)
7. Deploy. Render will rebuild automatically on every push to your main branch.

### Deploying on Vercel / Netlify (alternative)

Both work the same way: import the GitHub repo, set the same environment variables,
build command `npm run build`, output directory `dist`. Both also need a SPA rewrite
rule (Vercel: add a `vercel.json` with a catch-all rewrite to `/index.html`; Netlify:
add a `_redirects` file with `/* /index.html 200`).

---

## Project structure

```
src/
  lib/           Supabase client, shared types, WhatsApp link builder
  hooks/         useAuth (admin session), useInfiniteProperties (cursor pagination),
                 useInView (infinite scroll trigger)
  components/    Navbar, Footer, PropertyCard, MediaGallery, SearchBar, Filters,
                 WhatsAppButton, LoadingSkeleton, ProtectedRoute
  pages/         Public pages (Home, FindAccommodation, PropertyDetails, ForStudents,
                 ForLandlords, ListProperty, Apply, About, Contact, LegalPage)
  pages/admin/   Admin dashboard (Login, Layout, Dashboard, Properties, PropertyForm,
                 Applications, Enquiries)
supabase/
  schema.sql     Full database schema + RLS policies + storage bucket + demo data
```

## How the core flows work

- **Infinite scroll feed** (`useInfiniteProperties` + `useInView`): loads 6 published
  properties at a time, ordered by `created_at desc, id desc`, using a cursor (last row's
  `created_at`) rather than `OFFSET` — so it stays correct even if new properties are
  published while someone is scrolling.
- **Search & filters**: the homepage search bar navigates to `/find?suburb=...&maxRent=...&type=...`;
  the Find page reads those params into filter state and re-queries Supabase.
- **Admin-only writes**: RLS policies check `auth.role() = 'authenticated'` for all writes
  to `properties`, `property_media`, and for reading `applications`/`enquiries`. Since
  this app has exactly one admin account, any authenticated session is trusted as admin.
- **Landlord submissions**: the public `/list-property` form inserts a `properties` row
  with `status = 'pending_review'` directly (a narrow RLS policy allows this one specific
  case), uploads media, and stores owner contact info in `landlord_submissions`. The
  admin then reviews it under **Admin → Properties** and clicks **Publish**.
- **WhatsApp CTA**: `buildWhatsAppLink()` builds a `wa.me` link with a pre-filled message
  including the property title and suburb when available.

## Testing the full flow before going live

1. Log in at `/admin/login`.
2. **Admin → Add Property** — fill in details, upload a photo and a video, set status to
   `Published`, save.
3. Visit `/` — the new property should appear in the feed (alongside the demo listings).
4. Scroll down — more properties should load automatically; "You've reached the end."
   appears once everything is loaded.
5. Use the homepage search bar or `/find` filters — results should narrow correctly.
6. Click into the property — gallery, price, and details should display.
7. Submit an enquiry and an application from that page.
8. Back in **Admin → Enquiries** / **Admin → Applications**, confirm both appear.
9. Change the application's status, edit the property's price, then **Hide** it — confirm
   it disappears from the public feed. **Publish** it again, then try **Delete** on a test
   property and confirm the removal.

## Before going live

- Replace the 3 demo properties (`is_demo = true`) with real listings, or delete them from
  **Admin → Properties**.
- Fill in real content for the legal pages (`/terms`, `/privacy`, `/rental-info`,
  `/disclaimer`, `/popia`) in `src/pages/LegalPage.tsx` — the current text is placeholder.
- Double-check `VITE_JT_WHATSAPP_NUMBER` has no leading `+` or spaces.
- Consider adding a Storage upload size limit in Supabase (**Storage → property-media →
  Configuration**) so a large video upload from a phone doesn't consume your plan's quota.
#   j t - p r o p e r t y - r e n t a l s 1  
 