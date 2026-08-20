# Shine Ark Dental

Marketing and patient-acquisition site for Shine Ark Dental — a dental practice in
RT Nagar, Bengaluru. Server-rendered with TanStack Start, styled with Tailwind v4,
with Supabase for form storage and Resend for transactional email.

## Stack

| Concern | Choice |
| --- | --- |
| Framework | TanStack Start + TanStack Router (file-based routes) |
| Build | Vite 7 |
| UI | React 19, Tailwind CSS v4, shadcn/ui (Radix), lucide-react |
| Data | Supabase (Postgres + RLS) |
| Email | Resend |
| CMS (optional) | Sanity |
| Deploy | Vercel (`scripts/build-vercel.js`) or Cloudflare (`wrangler.jsonc`) |

## Getting started

```sh
npm install
cp .env.example .env    # then fill in the values
npm run dev
```

| Script | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Production build + Vercel output adapter |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint |

## Environment

See `.env.example` for the full list. The two that gate functionality:

- **`SUPABASE_SERVICE_ROLE_KEY`** — required. Server functions use it to write
  booking, insurance and newsletter rows. Server-side only; never expose it to
  the browser bundle.
- **`RESEND_API_KEY`** — optional but strongly recommended. Without it,
  submissions are still saved to the database, but nobody is notified by email.
  Set `RESEND_FROM` to a verified domain before launch: the default sandbox
  sender only delivers to the Resend account owner.

## Database

Migrations live in `supabase/migrations/` and apply in filename order.

| Table | Written by | Notes |
| --- | --- | --- |
| `booking_requests` | `/contact` | No anon INSERT policy — writes go through the server function with the service role |
| `insurance_verifications` | `/insurance` | Same; the anon INSERT policy is retained for backwards compatibility |
| `newsletter_subscribers` | Footer subscribe form | Unique on `lower(email)`, so re-subscribing is idempotent |
| `profiles` | `handle_new_user()` trigger | Mirrors `auth.users` |
| `user_roles` | Manual | `admin` / `staff` / `user`; gates staff read access to submissions |

Staff read access is granted by inserting an `admin` or `staff` row into
`user_roles` for that user. There is currently **no admin UI** — submissions are
read directly in the Supabase dashboard.

## Forms

All three public forms follow the same shape: validate with zod in a server
function, persist first, then send email best-effort. Email failure is logged
but never fails the request, so a missing API key or a Resend outage cannot
lose an enquiry.

- `src/server/submit-booking.ts` — appointment requests; notifies the clinic and
  sends the patient a confirmation copy
- `src/server/submit-insurance.ts` — benefits checks; notifies the clinic
- `src/server/subscribe-newsletter.ts` — footer signups
- `src/server/email.server.ts` — shared Resend wrapper, HTML escaping, layout

## SEO

- Per-route `head()` with title/description/OG tags and canonical links
- `LocalBusiness` / `Dentist` JSON-LD in `src/routes/__root.tsx`, built from
  `src/lib/site-config.ts` so structured data cannot drift from displayed content
- `/sitemap.xml` generated at request time from the route list and blog posts
- `public/robots.txt`, `public/llms.txt`

## Before launch

`src/lib/site-config.ts` is the single source of truth for business details.
Search it for `TODO_` — the following are still unset or unverified:

- `SITE.url` — no domain configured, so canonical/OG URLs are emitted as
  relative paths and `/sitemap.xml` has no absolute `<loc>` values
- `TODO_HOURS` — confirm the real opening hours (see the note in the file)
- `NAP.googleCalendarBookingUrl` — empty, so the "Book instantly" CTA on
  `/contact` is hidden
- `SOCIAL.*` — all empty; the footer hides the Instagram link accordingly
- `DOCTORS` — still placeholder names, not the practice's actual team
- `TODO_FEES` in `src/routes/pricing.tsx` — the rupee figures are realistic
  Bengaluru market rates, **not** the practice's quoted fees. Confirm every one
- `TODO_INSURERS` — trim the insurer list to panels actually empanelled with
- `TODO_TEAM` / `TODO_DCI_REG_NO` — hygienist, coordinator and registration numbers
- `TODO_LEGAL` in `src/routes/data-protection.tsx` — needs Indian legal review

### Placeholder images

Six source images were committed corrupt (every high byte replaced with U+FFFD,
so they no longer decode) and are unrecoverable from git history. They were
replaced with generated SVG placeholders, each labelled "PLACEHOLDER IMAGE"
on the page:

| Placeholder | Replaces | Used by |
| --- | --- | --- |
| `logo.svg` | `logo.png` | header + footer, sitewide |
| `hero-clinic.svg` | `dr-allan.png` (as `heroImg`) | homepage hero |
| `dr-allan.svg` | `dr-allan.png` | homepage doctor card + bio |
| `dentist-surgery.svg` | `dentist-surgery.jpg` | homepage |
| `clinic-interior.svg` | `clinic-interior.jpg` | homepage |
| `clinic-treatment-room.svg` | `clinic-treatment-room.jpg` | homepage |

To restore real artwork, drop the files into `src/assets/` and update the
imports in `SiteHeader.tsx`, `SiteFooter.tsx` and `routes/index.tsx` to the new
extensions. `.gitattributes` now marks binary types explicitly so the
corruption cannot recur.

Note: the homepage hero previously used `dr-allan.png` (a portrait) while its
alt text described a clinic interior. The hero now points at
`hero-clinic.svg`, matching the alt text — revisit this when the real photo
lands. `dentist-portrait.jpg` was imported but never rendered; that dead import
was removed.

## Lovable

This project syncs with [Lovable](https://lovable.dev/projects/46978be3-e98b-4778-bbad-fa8afd8d6bf1).
Pushes to `main` sync back into the Lovable editor. Note that
`src/integrations/supabase/client.ts`, `client.server.ts` and `types.ts` are
generated — regenerate rather than hand-editing where possible.
