# Dapa HQ

Website for **Dapa Holdings, Inc.** — websites, AI automation, software and data services for small businesses in South Florida.

Live at [dapahq.com](https://dapahq.com) once deployed.

## What's here

| Path | What it is |
| --- | --- |
| `index.html` | Home: services, website packages, how it works, about Kebson, contact |
| `work.html` | Portfolio: BridalTeam plus three sample client sites |
| `work/ironline-builders.html` | Sample site for a general contractor |
| `work/velvet-and-vine.html` | Sample site for a hair salon |
| `work/conch-and-coal.html` | Sample site for a Bahamian restaurant |
| `clients/deluxe-2-restaurant/` | Deluxe #2 Restaurant & Grill preview (North Lauderdale). Green version (`index.html`, `order.html`) and white version (`index-light.html`, `order-light.html`) for the owner to compare. Unlisted, `noindex`, blocked in robots.txt; the order flow is a demo and sends nothing. |
| `clients/pearl-of-the-island/` | Pearl of the Island client site (first customer): Home, Menu with order bag, Catering & Fritay, Locations; Day/Night theme. Edit content in `app.js`. Shows a "Design preview" banner (`pitch` in `app.js`; set it to `null` to hide). Not linked from the portfolio yet; hidden from search until the owner approves. |
| `preview/` | Short redirect links sent to owners (e.g. `/preview/deluxe-2-2dti9h/` → Deluxe, `/preview/pearl-of-the-island-aq9kei/` → Pearl). |
| `brand/business-cards.html` | Dapa Holdings business cards, front and back (open in a browser; print-ready at 3.5 × 2 in) |
| `css/site.css` | Shared fixes (focus rings, phone headings). Page styles are inline in each file. |
| `images/` | Icons, logo mark, share image, portfolio screenshots, sample photos |
| `CNAME`, `.nojekyll` | GitHub Pages setup for dapahq.com |

Plain HTML and CSS. No build step, no dependencies.

## Preview locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy

**GitHub Pages (simplest, free):**
1. Repo → Settings → Pages → Source: *Deploy from a branch* → `main` / root.
2. At your domain registrar, point `dapahq.com` to GitHub Pages:
   - `A` records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - `CNAME` record for `www`: `kebson01.github.io`
3. Back in Settings → Pages, tick *Enforce HTTPS* once the certificate is ready.

Netlify, Vercel or Cloudflare Pages also work: import the repo, no build command, publish directory is the root. Delete `CNAME` if you don't use GitHub Pages.

## Still to do

- [ ] Replace the "KS" initials block in the About section with a headshot
- [ ] Set up the `info@dapahq.com` inbox (Google Workspace or Microsoft 365)
- [ ] Pearl of the Island: get the Margate/Hollywood Uber Eats and DoorDash store links, confirm social links and hours, get owner sign-off and the original logo file
- [ ] Then move Pearl to its own domain, remove its `noindex` tag, and add it to the portfolio
- [ ] Business cards: add 0.125 in bleed before printing
- [ ] Deluxe #2: confirm hours (four different versions online), Espageti Ayisyen price, current owner's preferred reviews; once claimed, connect real online ordering, move to its own domain, remove `noindex` and the preview banner

## Photo credits

Sample-site photos are from [Unsplash](https://unsplash.com) (Unsplash License). BridalTeam screenshot is of bridalteam.com.
