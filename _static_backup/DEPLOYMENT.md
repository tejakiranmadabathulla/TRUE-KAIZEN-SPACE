# TRUE KAIZEN Ecosystem — Deployment Plan

**Status: AWAITING YOUR APPROVAL — do not deploy or change DNS yet.**

## What was built (local only)

| Site | Folder | Target domain | Status |
|------|--------|---------------|--------|
| Parent organization | `truekaizen-org/` | `truekaizen.org` | Ready for local review |
| TRUE KAIZEN SPACE | `truekaizen-space/` | `space.truekaizen.org` | Ready for local review |
| TRUE KAIZEN STUDIOS | `FINAL-WEB-SITE/` | currently `truekaizen.org` | **PROTECTED — not touched** |

## Critical constraint

TRUE KAIZEN STUDIOS is live today at **https://truekaizen.org**.

This plan does **not**:

- Modify Studios source, assets, content, DB, hosting, or DNS
- Deploy anything over the current Studios production site
- Migrate Studios to `studios.truekaizen.org` (separate project; needs your explicit approval)

## Recommended sequence (after you approve)

### Phase A — Review locally (now)

1. Parent: `cd truekaizen-org && python3 -m http.server 8100` → http://localhost:8100
2. Space: `cd truekaizen-space && python3 -m http.server 8200` → http://localhost:8200
3. Confirm copy, forms (WhatsApp hand-off), mobile layout, and cross-links

### Phase B — Form inboxes (before public launch)

1. Create **two separate** Web3Forms access keys (parent inbox + Space inbox)
2. Set keys in:
   - `truekaizen-org/js/config.js` → `WEB3FORMS_KEY`
   - `truekaizen-space/js/config.js` → `WEB3FORMS_KEY`
3. Do **not** reuse any Studios form key

### Phase C — Host Space first (safest)

Studios is already on **GitHub Pages** (`FINAL-WEB-SITE` → `truekaizen.org`).
DNS registrar: **GoDaddy** (`ns39/ns40.domaincontrol.com`).

Recommended Space path (mirrors Studios, does not touch apex):

1. Push `truekaizen-space/` to a **new** GitHub repo (e.g. `tejakiranmadabathulla/truekaizen-space`)
2. Repo includes `CNAME` → `space.truekaizen.org`
3. Enable GitHub Pages from `main` / root
4. In GoDaddy DNS for `truekaizen.org`, add **only**:
   - Type: `CNAME`
   - Name: `space`
   - Value: `tejakiranmadabathulla.github.io.`
   - TTL: 600 (or default)
5. Do **not** edit the apex `A`/`ALIAS` records that serve Studios
6. Wait for HTTPS on https://space.truekaizen.org and verify forms
7. **Studios at truekaizen.org remains unchanged**

### Phase D — Parent site (requires domain cutover plan)

`truekaizen.org` currently serves Studios. Options (pick one when you approve):

**Option 1 (recommended):** Keep Studios on apex until migration is approved; host the parent temporarily on a subdomain such as `www.truekaizen.org` or `org.truekaizen.org`, then cut over later.

**Option 2:** Migrate Studios to `studios.truekaizen.org` first (separate approved project), then point `truekaizen.org` at the new parent site.

**Option 3:** Put parent behind a temporary path/host and switch apex after a planned maintenance window.

No option above should overwrite Studios without your sign-off.

### Phase E — Future Studios migration (NOT part of this project)

Only after explicit approval:

1. Deploy current Studios build to `studios.truekaizen.org`
2. Verify portfolio, forms, media, SEO redirects
3. Point parent CTAs from live Studios URL → `https://studios.truekaizen.org`
4. Point apex `truekaizen.org` at the parent site
5. Add 301 redirects from old Studios URLs as needed

## DNS sketch (for approval — not applied)

```
# AFTER approval only
space.truekaizen.org     CNAME   <space-host>
# later, after Studios migration approval:
studios.truekaizen.org   CNAME   <studios-host>
truekaizen.org           A/AAAA  <parent-host>
www.truekaizen.org       CNAME   truekaizen.org
```

## Local link behaviour today

Until Studios migrates, parent + Space “Studios” links point to the **live** site `https://truekaizen.org` so visitors still reach production Studios. After you approve migration, flip those links to `https://studios.truekaizen.org`.

## Approval checklist

Reply with which items you approve:

- [ ] Deploy Space to `space.truekaizen.org`
- [ ] Hosting provider preference (GitHub Pages / Netlify / Cloudflare / Vercel / other)
- [ ] Parent temporary host strategy (Option 1 / 2 / 3)
- [ ] Web3Forms keys ready
- [ ] Studios migration project (separate — not now)

**Nothing will be deployed or DNS-changed until you approve.**
