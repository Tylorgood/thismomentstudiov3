# This Moment Studio — V3 Immersive PRD

## Original Problem Statement
Turn thismoment.studio into a V3 immersive 3D cinematic landing page that feels like entering a luxury live-event venue: dark, cinematic, glowing, memorable.

## Architecture
- Frontend: React 19 + CRA + Tailwind + Framer Motion + @react-three/fiber@9 + @react-three/drei@10 + three@0.169
- Backend: FastAPI + Motor (Mongo) + Resend SDK (best-effort email)
- MongoDB collections: `bookings`, `analytics_events`, `status_checks`
- Deploy: supervisor-managed, /api ingress prefix

## User personas
- Event planners looking to book a cinematic private event
- Musicians / performers booking live show production
- Creators / brands needing landing pages + campaigns
- Custom-experience seekers

## Static Core Requirements
- Cinematic hero (WebGL): fog, gold light beams, disco sphere, floating logo rings, gold + violet orbs, silhouettes, particles, cursor parallax, reduced-motion fallback image
- 5 tilting glass service cards revealing image on hover
- Portfolio "3D-ish" wall: featured moment + 6 rotated tiles
- Segmented booking funnel: 4 paths → form → POST /api/bookings (Mongo + best-effort Resend email)
- Sticky glass nav with mobile hamburger
- Analytics event hooks (PostHog + our own /api/analytics/event log)
- SEO/OG tags, JS-off fallback content
- Footer w/ Admin@thismoment.studio

## What's been implemented (Dec 2025)
- V3 hero 3D scene (@react-three/fiber v9, React 19 compatible)
- Scene-based scrolling narrative with SceneDivider components
- Service cards w/ Framer Motion tilt + image reveal
- Portfolio wall with featured moment + tiles
- Booking funnel (4 paths → form) — MongoDB + optional Resend email
- Analytics hooks (`/app/frontend/src/lib/analytics.js`)
- Mobile nav
- SEO + OG tags, JS-off fallback in index.html
- Sonner toasts for booking feedback

## P0 Backlog
- Add RESEND_API_KEY env value + verify SENDER_EMAIL/domain on Resend to enable actual admin email delivery
- Admin dashboard to view submitted bookings (currently GET /api/bookings is open — add auth)

## P1 Backlog
- Replace stylized YouTube placeholders with real embed tiles + hover video preview
- Case-study pages (concept / production / result) per portfolio item
- Ambient audio track wired to hero volume toggle
- Sitemap.xml + robots.txt for portfolio SEO
- GA4 or Plausible tracking ID wired into `lib/analytics.js`

## P2 Backlog
- 3D scroll-driven camera choreography (ScrollControls-based scene changes)
- Fully custom 3D "THIS MOMENT" extruded text (currently CSS overlay)
- Reduced-quality asset variants for mobile via responsive image tags
