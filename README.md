# Social Conclave 2027

The official Social Conclave 2027 website for MPSTME, NMIMS. It presents the five agendas, four-day programme, past speakers, delegate experience, registration information, FAQs, and venue directions as one responsive editorial story.

The site is built with React 19 and Vite 8 and produces a static production build. Interactive venue maps use Leaflet with OpenStreetMap tiles; directions open in Google Maps. Node.js 24 or newer is required, and local development and CI use `.nvmrc`.

## Current experience

- Cobalt floral landing page with responsive, reduced-motion-aware animation
- Section-aware glass navigation and smooth page transitions
- Five agenda stories arranged for desktop, tablet, and mobile screens
- Accessible four-day programme tabs with keyboard navigation
- Day-aware venue maps: JDSoLA for Day 1 and MPSTME for Days 2–4
- Google Maps directions, expandable venue addresses, and themed OpenStreetMap controls
- Past-speaker carousel, participation details, FAQs, and organiser contact links

## Start locally

```sh
nvm use
npm ci
npm run dev
```

Open <http://localhost:3000>. `nvm use` is optional if Node.js 24 is already installed.

## Validate the production website

```sh
npm run check
```

This runs strict linting, builds `dist/`, then starts an isolated preview on port 4173 and verifies the homepage and every generated asset. It stops that preview automatically. Set `SMOKE_PORT` if 4173 is already in use.

To review the finished build yourself, run `npm run preview` and open <http://localhost:3000>. Stop the development server first if it is using that port.

## Repository layout

```text
src/
  app/                  Application composition
  components/
    layout/             Navigation and footer
    ui/                 Shared label and social icons
  features/landing/
    data/               Event content, navigation, FAQs
    sections/           Page sections, floral treatments, programme and map
    LandingPage.jsx     Page composition
    page-motion.css     Scroll reveals and transition behavior
    reading-rhythm.css  Shared responsive typography
    story-page.css      Page-wide colour and motion treatment
  styles/               Shared site styling
  main.jsx              Browser entry point
public/images/
  agendas/              Responsive agenda artwork
  events/               Responsive event photography
  guests/               Responsive guest portraits
  logos/                Logos and favicon used by the site
assets/source-images/   Original and retired artwork; excluded from dist
infra/ci/               CI implementation and production smoke test
.github/workflows/      GitHub-required workflow entry point
docs/                   Architecture and deployment documentation
  design/               Artwork provenance, prompts, enhancement reports
```

## Continuous integration

Every push, pull request, and manual run starts `.github/workflows/ci.yml`. It checks out the repository and calls the local composite action in `infra/ci/action.yml`. That action installs locked dependencies, lints, builds, tests the production output, and retains the `website-dist` artifact for 14 days. It needs no deployment credentials and does not publish the website.

After the workflow has run on GitHub, require **Lint and production build** in your branch protection rules. See [CI documentation](infra/ci/README.md).

## Editing and deployment

Change event content and venue addresses in `src/features/landing/data/content.js`, FAQs in `data/faqs.js`, and section composition in `src/features/landing/LandingPage.jsx`. The exact map pins and directions behavior live in `src/features/landing/sections/VenueMap.jsx`.

The programme controls the venue shown below it: Day 1 points to NMIMS Jyoti Dalal School of Liberal Arts, while Days 2–4 point to the MPSTME new building. Keep the visible venue copy, coordinates, expanded addresses, and external directions destination synchronized when changing locations.

Registration currently opens an organiser email enquiry; no payment gateway or QR code is included. OpenStreetMap attribution must remain visible wherever the map is shown.

See [architecture](docs/architecture.md), [deployment](docs/deployment.md), and [image provenance](docs/design/image-enhancement.md).

## Navigation

The rounded translucent masthead centres its desktop links and uses a larger, section-tinted SVG ribbon to track the active section. Desktop links scroll within the landing page; mobile uses a disclosure menu with Escape/outside-click closing. Ribbon motion follows the system reduced-motion preference.
