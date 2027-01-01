Website: https://immediateconnect.biz
Live preview: https://immediateconnect.vercel.app
GitHub: https://github.com/Kashifdev8222/immediateconnect (branch main)
Stack: Next.js 16.5 (App Router, Turbopack) + React 19 + Tailwind CSS 4 + TypeScript strict

Campaign setup
- Lead form → validated international phone + offerName "ImmediateConnect-Site", offerWebsite "immediateconnect.biz" (domain only), custom1 domain, custom2 page URL, custom3 "a".
- Form endpoint: https://meridianc-au.com/webactive-gb.php (same network API as previous campaigns).
- "Create Your Free Account" button (Final CTA section) → VectorAI 360 https://vectorai360.com/, new tab. Single 360 link on the home page, all other CTAs go to the in-page signup form.
- GTM container GTM-ND78X9MV loaded in the head of every page.

Site built
- Home page, 13 sections:
  1. Hero: headline with gradient text, animated live trading dashboard (SVG candlesticks drawing in, ticking BTC price, AI sentiment chips, floating glass badges)
  2. Market ticker: scrolling marquee with 12 instruments (BTC, ETH, SOL, gold, forex, indices, stocks)
  3. Trust bar: encrypted, global markets, free demo, 24/7 support
  4. What Is: brand story + 4 animated count-up stats (24/7 coverage, 150+ markets, free start, 5 core tools)
  5. Features: 6 cards linking to the tool pages
  6. How It Works: 3 steps + signup CTA
  7. Live Markets: preview table with 9 instruments, live price ticks and sparklines (labeled sample data)
  8. Why Us: 6 reason cards
  9. Security: encryption claims + security status board visual
  10. Reviews: auto-rotating testimonial carousel (6 reviews, pause on hover, dots + arrows)
  11. FAQ: 8 question accordion
  12. Signup: lead form in glass card
  13. Final CTA: gradient-bordered panel, trust chips, single VectorAI 360 button, risk note
- 5 tool pages, each with unique copy + themed visual: /ai-market-analysis, /trading-signals, /risk-management, /demo-account, /markets (with next-tool chain links)
- /contact (lead form page), /thank-you (noindex post-submit page), 404 page
- 3 legal pages: /terms-and-conditions, /privacy-policy, /risk-disclosure (11 + 10 + 11 sections, "Last Updated: 1 January 2027")
- SEO: correct domain in metadata + canonical URLs on every page, unique titles/descriptions/keywords per page, JSON-LD Organization, OpenGraph + Twitter cards, sitemap.xml (11 routes with priorities), robots.txt, Google Search Console verification code
- Design system: all-dark navy theme (#04070e / #080e1c), electric blue to cyan gradients, glassmorphism cards with gradient borders, glow orbs, blueprint grid backgrounds, shimmer hover on CTA buttons, Sora display + Inter body fonts (self-hosted variable woff2, 73 KB total)
- Accessibility: aria labels on nav and controls, aria-live review carousel, focus-visible outlines, prefers-reduced-motion support (all animations disabled)

Lead form
- Real phone validation via intl-tel-input v19.2.16: searchable country dropdown, 244 countries, auto-detects visitor country (ipapi.co → geojs.io → ipwho.is fallback chain, cached in localStorage)
- Dropdown configured with useFullscreenPopup disabled and anchored inside the form, so it opens under the field on all devices (no fullscreen popup)
- Widget lazy-loads (CSS + JS + country lookup) only when the form approaches the viewport
- Honeypot field, per-lead random password, field-level error mapping from the network API error codes (10001 to 10008)
- UTM/affiliate tracking (utm_source, utm_medium, utm_campaign, utm_term, utm_content, aff_id, click_id) saved to sessionStorage and merged into the payload
- Consent checkbox linking to terms, privacy, and risk disclosure; submit disabled until checked
- Success → redirect to /thank-you

Fixes completed
- Country dropdown: removed the touch-device fullscreen popup, anchored the list under the field with correct z-index, added search box (required ITI upgrade 17.0.8 → 19.2.16, v17 has no search feature), added light and dark theme styling. Verified by automated click-tests at 375px and 1366px: list opens under the field, 244 countries, white/dark themed list, no overflow, zero console errors.
- Working mobile menu on all pages (hamburger opens full-height scrollable menu with all links and tools)
- Responsive to 320px, no horizontal overflow: verified with a headless-browser CDP audit at 320/360/375/414/768/1024/1440px across all 10 content pages. Fixed 404 giant text, market table squeeze, dashboard header wrap, and stat card overflow found during the audit.
- All-dark layout restored (light section experiment removed per feedback)
- Copy cleanup: no em dashes anywhere, typo sweep across all 17k words, no leftover brand references
- Final CTA redesigned: gradient-bordered glass panel, corner circuit accents, trust chips, single VectorAI 360 button
- Deployment fixes: Node pinned to >=20.9 via engines + .nvmrc (Next 16.5 requirement), Google Fonts build-time fetch removed by self-hosting Inter/Sora woff2 files, vercel.json forcing the Next.js framework preset (fixed STATIC_BUILD_NO_OUT_DIR error)

Deployment
- GitHub repository: Kashifdev8222/immediateconnect, branch main, 8 commits, author Kashifdev8222 <kashif.a@zeetech.pro>
- Vercel: https://immediateconnect.vercel.app (live, all 16 routes deployed)
- Production domain immediateconnect.biz: added in Vercel, DNS switch pending. Domain still points to the old WordPress host (78.128.76.163, Apache), so visitors currently see the old site.
- To go live on the domain: at the registrar change nameservers to ns1.vercel-dns.com + ns2.vercel-dns.com, or set A record @ → 76.76.21.21 and CNAME www → cname.vercel-dns.com, then confirm both apex and www in Vercel → Settings → Domains.

Quality checks
- 320px pass on all pages ✓ · production build clean ✓ · all 16 routes return 200 ✓ · 404 page works ✓ · dropdown click-tests mobile + desktop ✓ · fresh npm ci + build reproduced locally ✓ · zero console errors ✓ · no horizontal overflow 320 to 1440px ✓
