# Deployment

The site is a static Vite application. This repository's CI validates and packages the site but does not deploy it.

## Current public deployment

The public site is available at [social-conclave-2027.vercel.app](https://social-conclave-2027.vercel.app/). It is deployed from a fork through a separate Vercel project, so deployments and their availability are managed there rather than by this repository's CI.

Vercel does not add a deployment URL to GitHub's **Releases** automatically. To show the URL on a release page, create a GitHub Release from a tag and include the deployment URL in the release notes. A release records a version of the source; it does not trigger or verify a Vercel deployment. For a continuously visible project link, add the URL to the repository's website field instead.

| Setting               | Value                 |
| --------------------- | --------------------- |
| Runtime for builds    | Node.js 24 (`.nvmrc`) |
| Install               | `npm ci`              |
| Validate locally / CI | `npm run check`       |
| Build                 | `npm run build`       |
| Publish directory     | `dist/`               |

Deploy only a successful build, or download the `website-dist` artifact from a successful CI run. Keep `assets/source-images/`, source files, and dependencies out of the published directory. Vite copies only `public/` assets into the static output.

For a host mounted under a subdirectory, set Vite's `base` and update root-relative image URLs to the same base before building. The current site is configured for the domain root.

Before launch, confirm event content, organiser contact details, final guest announcements, study guides, submission links, and registration handling. The website currently directs registration enquiries to the organiser by email. There is no checkout or QR-code flow.

For another deployment, configure the target host's project, domains, caching, security headers, and credentials separately. Do not put secrets in `VITE_*` variables: these are public browser build inputs.
