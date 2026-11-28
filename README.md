# link-shortener

A curated, non-commercial, read-only static link directory and redirect hub hosted on GitHub Pages.

## Curated Static Links

All redirects are maintained as static HTML pages in dedicated directories:

- `/web/` — Personal website
- `/voices/` — Voices project
- `/apps/` — Applications directory
- `/gh/` — GitHub profile
- `/in/` — LinkedIn profile

The root `index.html` provides a searchable directory with a **Copy link** action for each entry.

## Security & Abuse-Prevention Model

This repository is intentionally designed as a static, read-only directory to prevent link-shortener abuse (phishing, open redirects, and spam):

- **Read-only static HTML redirects:** Every short path maps to a static `index.html` committed to this repository. There is no backend, database, or dynamic routing.
- **No public link creation:** Only repository maintainers can add or modify links via commits. There is no public form, API, or user-submitted URL shortening.
- **No open query redirects:** Query parameters (e.g., `?url=...` or `?to=...`) are never parsed or used for redirection.
- **Strict Content Security Policy (CSP):** `index.html` enforces a strict CSP (`default-src 'self'`, `script-src 'self'`, `style-src 'self'`, with no inline scripts/styles or third-party script execution).

## Custom Domain Setup (Post-Approval)

While `is-a.dev` PR #63164 is pending approval and merge, the site is served over HTTPS at:

- `https://indrajithbandara.github.io/link-shortener/`

Once `is-a.dev` PR #63164 is merged and DNS records propagate:

1. Open **Repository Settings -> Pages**.
2. Set **Custom domain** to `go.indrajithbandara.is-a.dev` and click **Save**.
3. Wait for the DNS check and TLS certificate provisioning to complete, then enable **Enforce HTTPS**.
