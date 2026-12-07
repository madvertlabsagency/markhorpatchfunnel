# Madvert Labs: Patch Funnel Playbook (for Claude)

Read this first. It covers how we build and launch quote funnels for patch clients. Do the work yourself through the APIs. Ask the user only for what is listed under "Ask the client".

## 1. What a funnel is
- A Next.js 15 quote funnel at `quote.<client-domain>`. Flow: landing page → RFQ form with artwork upload → thank-you page with a quote code.
- Each lead goes to:
  1. The funnel's own Supabase.
  2. The Madvert Labs CRM: `crm.madvertlabs.com/api/crm/ingest`.
  3. Email alerts through Resend.
  4. Meta Pixel and CAPI, as Lead + CompleteRegistration with the same `event_id` for dedup.
  5. A PDF quote.
- The template is the American Custom Patch (ACP) funnel. The newest copy is `madvertlabsagency/markhorpatches` → folder `markhor-funnel/`. That repo is a monorepo:
  - `billys-funnel/`
  - `epcf-funnel/`
  - `markhor-funnel/`
  - `patch-gorilla/` (the Markhor main site)
- Push to `main`. Vercel deploys each folder as its own project, using `rootDirectory`.

## 2. Build a new funnel (code)
1. Copy the template with `git archive` from `markhor-funnel/` into a new folder `<client>-funnel/`.
2. Bulk-rename the old brand to the new one:
   - name
   - domains
   - code prefix (for example `MKP`; ACP used `ACP`)
   - slug
   
   Do it in code, docs and tests.
3. Edit these files:
   - `lib/options.ts`: `PATCH_TYPES` (key, label, image `/assets/types/*.webp`) and `BUSINESS`:
     - name, codePrefix, tagline
     - phone (default from env)
     - email (`NEXT_PUBLIC_BUSINESS_EMAIL`)
     - website, hours
   - `lib/env.ts` defaults:
     - `CRM_ACCOUNT_SLUG` = the client slug
     - `ALERT_FROM_EMAIL` = `<Brand> <quotes@domain>`
     - WhatsApp fallback number
   - `app/page.tsx`, `app/globals.css`, `app/layout.tsx`: a NEW design for each client.
     - Use their brand colours, fonts and real photos from their main site.
     - Never copy another client's look.
   - `supabase/schema.sql`: the account insert `(slug, name, color)`. Keep the service_role grants.
   - Logos and OG image go in `public/assets/`. Use 480px webp for type tiles and 640px webp for gallery photos.
   - Copy in `lib/email-templates.ts`, `lib/whatsapp.ts`, `lib/pdf.ts` (brand colours), and the privacy and terms pages.
4. **Claims rule:** use only what the client's real website says. Never invent:
   - reviews or star ratings
   - free shipping
   - a 24h mockup
   - "no minimum"
   - any guarantee
5. Run `npm test` (about 65 tests) and `npm run build`. Both must pass.
6. Check with Playwright screenshots at desktop and 390px phone width, with `reducedMotion`. Look for:
   - stretched images (fix with `height:auto`)
   - empty grid cells
   - captions that wrap
7. Commit and push to `main`.

## 3. Setup (infra), and who does what
| Step | How | Who |
|---|---|---|
| Vercel project | Team `madvert-labs` (`team_XKwEETDK7GK9OR3x07Yp9Kv7`). Create the project with rootDirectory `<client>-funnel`. Add domain `quote.<domain>`. | Claude (Vercel API) |
| Env vars | `POST /v10/projects/{id}/env?teamId=…&upsert=true`. Secrets as type `sensitive`. | Claude |
| Supabase | New project; run `supabase/schema.sql`; copy the URL and service_role key. | Claude, only if the Supabase token can see the project. Otherwise the user runs schema.sql in the SQL Editor and pastes the service key into Vercel. |
| Resend | `POST api.resend.com/domains` with the client domain. Then create a sending-only key for that domain (`POST /api-keys`, `permission: sending_access`, `domain_id`). | Claude |
| CRM account | crm.madvertlabs.com/patches/accounts → new account. The slug is the name lowercased with dashes, for example "Markhor Patches" → `markhor-patches`. It must match `CRM_ACCOUNT_SLUG`. | User (UI login) |
| CRM ingest secret | On CRM Vercel project `prj_sVKC6VZXLT1Ii0hFucnTqHwWczD4`, set `CRM_INGEST_SECRET_<SLUG_UPPER_UNDERSCORE>`, with the same value as the funnel's `CRM_INGEST_SECRET`. Then redeploy the CRM. | Claude |
| DNS | At the client's DNS provider (often Cloudflare), add CNAME `quote` → `cname.vercel-dns.com` with proxy OFF (grey cloud). Also add Resend's DKIM, MX and SPF records. | User (Claude has no DNS access) |
| Redeploy | `POST /v13/deployments?teamId=…&forceNew=1` with `deploymentId` of the latest READY deployment and target `production`. | Claude |

### Env vars for the funnel
Plain env vars:
- `NEXT_PUBLIC_SITE_URL=https://quote.<domain>`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_META_PIXEL_ID`
- `NEXT_PUBLIC_BUSINESS_EMAIL`
- `NEXT_PUBLIC_BUSINESS_PHONE`
- `ALERT_FROM_EMAIL`
- `ADMIN_ALERT_EMAILS` (comma-separated)
- `CRM_ACCOUNT_SLUG`

Sensitive env vars. Generate the random ones with `secrets.token_urlsafe(32)`.
- `SUPABASE_SERVICE_ROLE_KEY`
- `ARTWORK_LINK_SECRET`
- `CRON_SECRET`
- `ADMIN_PASSWORD`
- `CRM_INGEST_SECRET`
- `RESEND_API_KEY`
- `META_CAPI_ACCESS_TOKEN`

Optional:
- `META_TEST_EVENT_CODE`: testing only. Remove it after testing, because it sends server events to Test Events only.
- WhatsApp, Turnstile and GHL vars. See `lib/env.ts`.

## 4. Launch check
1. Wait until the domain shows as configured in Vercel and the site loads over https.
2. Submit a test RFQ, then check each of these:
   - The row is saved in Supabase.
   - The lead shows in the CRM under the client account.
   - The admin alert email arrives.
   - The thank-you page shows a quote code.
   - The PDF opens.
3. Pixel: Lead and CompleteRegistration both fire with the same eventID. Confirm in Events Manager → Test Events (browser and server).
4. Delete test leads. Remove `META_TEST_EVENT_CODE`. Turn off Meta Automatic Events.
5. Give the client their admin password as a FILE, never in chat.

## 5. Ask the client (only these)
- Lead alert email(s) and the contact email to show on the site
- WhatsApp or phone number
- Meta Pixel ID and CAPI access token (or use an agency pixel)
- DNS access, or have them add the records
- Patch types they sell, plus any real guarantees or claims and photos

## 6. Rules and lessons
- Never paste secrets in chat. Write them to a file and send the file. If the user pastes a token, tell them to revoke it afterwards.
- If an action is denied (permission, classifier, 403 from the proxy), do not work around it. Tell the user what is blocked and the exact fix.
- API tokens come from the environment's **Network secrets**, which the proxy injects. A token pasted in chat gets overridden by the saved secret, and in long sessions the credential form fails. So start a **new session** for setup work.
- Facebook domains and `*.vercel.app` are blocked in the sandbox. Test the pixel by stubbing `fbq`, and check live sites on the real domain only.
- The CRM always opens on `crm.madvertlabs.com`. Notification and artwork links use that host for all clients.
- Keep changes to what the user asked for. When the user says "no", revert fully and ask with 2–3 clear options.
- The user writes Roman Urdu. Reply in short Roman Urdu with bullet points.

## 7. Current status: Markhor Patches (Dec 2026)
- Code is done and deployed: Vercel project `markhorpatches-ezt9`, domain `quote.markhorpatches.com` added. Phone +1 365 298 4805.
- Set in Vercel:
  - site URL
  - Supabase URL (`diitgdqyfeswfezaqdvf`)
  - pixel 1965489534813400
  - from and alert email (abdulrahemayub@gmail.com)
  - CRM slug
  - all secrets
  - Resend key
- Resend domain added. The CRM ingest secret is set and the CRM redeployed.
- **Pending:**
  1. User runs `markhor-funnel/supabase/schema.sql` in the Supabase SQL Editor.
  2. User adds `SUPABASE_SERVICE_ROLE_KEY` in Vercel.
  3. User creates the CRM account "Markhor Patches".
  4. User adds the Cloudflare DNS: `quote` CNAME plus 4 Resend records. Get these from Resend → Domains → markhorpatches.com.
  5. Claude redeploys and runs the launch check (section 4).
  6. Claude asks the client whether Markhor has its own pixel and CAPI token.
- ACP leftovers:
  - delete test leads
  - change the client's CRM password
  - remove `META_TEST_EVENT_CODE`
  - turn off Automatic Events
