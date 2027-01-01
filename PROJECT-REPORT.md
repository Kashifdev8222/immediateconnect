Website: https://immediateconnect.biz
Live preview: https://immediateconnect.vercel.app
GitHub: https://github.com/Kashifdev8222/immediateconnect

Campaign setup
- Lead form → validated international phone + offerName "ImmediateConnect-Site", offerWebsite "immediateconnect.biz" (domain only), custom1 domain, custom2 page URL, custom3 "a".
- "Create Your Free Account" button (Final CTA section) → VectorAI 360 https://vectorai360.com/, new tab. Single 360 link on the home page.

Site built
- Home: 13 sections (hero with animated live trading dashboard, market ticker, trust bar, what is, features, how it works, live markets table, why us, security, reviews carousel, FAQ, signup form, final CTA)
- 5 tool pages: AI market analysis, trading signals, risk management, demo account, global markets
- Contact page + thank you page (noindex) + 3 legal pages (terms, privacy, risk disclosure) + 404
- SEO: correct domain in metadata, canonical URLs, JSON-LD, OG/Twitter cards, sitemap, robots, Google Search Console verification
- Design: all-dark navy fintech theme, blue/cyan gradients, glassmorphism, self-hosted Sora + Inter fonts

Lead form
- Real phone validation via intl-tel-input v19 (searchable country dropdown, 244 countries, country auto-detect)
- Honeypot spam protection, per-lead random password, field-level error mapping from the network API
- UTM/affiliate tracking (utm_*, aff_id, click_id) preserved across navigation via sessionStorage
- Consent checkbox linking to terms, privacy, and risk disclosure

Fixes completed
- Country dropdown: no fullscreen popup on touch devices, anchored under the field, working search, zero console errors (verified by automated click-tests at 375px and 1366px)
- Working mobile menu on all pages
- Responsive to 320px, no overflow (verified 320/360/375/414/768/1024/1440px across all pages)
- All-dark layout restored, light sections removed
- Copy cleanup: no em dashes anywhere, no typos
- Deployment: Node pinned to >=20.9, Google Fonts removed (self-hosted woff2), vercel.json forcing Next.js framework preset

Deployment
- GitHub: Kashifdev8222/immediateconnect (branch main)
- Vercel: https://immediateconnect.vercel.app (live)
- Production domain immediateconnect.biz: linked in Vercel, DNS switch pending (domain still points to old WordPress host 78.128.76.163)
- To go live on the domain: change nameservers to ns1.vercel-dns.com + ns2.vercel-dns.com (or A record 76.76.21.21 + CNAME www cname.vercel-dns.com), then confirm the domain in Vercel Settings → Domains

Quality checks
- 320px pass on all pages ✓ · production build clean ✓ · all 16 routes return 200 ✓ · dropdown click-tests mobile + desktop ✓
