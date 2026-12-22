---
name: tsureapps-fluent-site
description: >-
  Generates official Microsoft Fluent 2 / Microsoft Learn static documentation
  and landing pages inside docs/ for applications in the TsureAPPS GitHub
  organization. Includes TsureAPPS org navigation bar integration (org-nav.js),
  shared Light/Dark theme persistence (tsureapps_theme_v1), OS-aware install
  tabs, zero-dependency CSS/JS assets, and minimalist SVG favicon guidelines.
  Use when creating or restyling a TsureAPPS project's GitHub Pages site.
---

# TsureAPPS Fluent 2 Web Page Standard

Builds sober, high-contrast, zero-dependency static web pages (`docs/`) that
match the `TsureAPPS` catalog (`https://tsureapps.github.io/.github/`) and
sibling apps like `Pochy`.

## Required Files in `docs/`

```text
docs/
├── .nojekyll      # Empty file so GitHub Pages serves static assets directly
├── catalog.json   # Org catalog metadata (see tsureapps-project-standard)
├── favicon.svg    # 64x64 rounded SVG icon matching TsureAPPS visual DNA
├── index.html     # Semantic Fluent 2 landing/documentation page
├── styles.css     # Copy from ./resources/styles.css
└── ui.js          # Copy from ./resources/ui.js
```

## Non-Negotiable Integration Contracts

1. **Shared Organization Top Bar (`org-nav.js`):**
   - Place the fallback mount `<nav>` as the first element inside `<body class="layout-editorial">`:
     ```html
     <nav
       id="ta-org-nav"
       data-tsureapps-repo="<RepoName>"
       aria-label="Navegación de organización TsureAPPS"
       style="min-height:38px;border-bottom:1px solid rgba(128,128,128,0.18);display:flex;align-items:center;padding:0 24px;font-size:12.5px;"
     >
       <a href="https://tsureapps.github.io/.github/" style="color:inherit;text-decoration:none;font-weight:600;">
         ← TsureAPPS · Catálogo
       </a>
     </nav>
     ```
   - Load the shared script right before `</body>`:
     ```html
     <script src="https://tsureapps.github.io/.github/org-nav.js" defer></script>
     <script src="./ui.js"></script>
     ```

2. **Shared Light / Dark Theme (`tsureapps_theme_v1`):**
   - Always include the tiny anti-FOUC inline script in `<head>` reading
     `localStorage.getItem('tsureapps_theme_v1')` so switching themes in the
     catalog persists seamlessly across every TsureAPPS app page.
   - Never hardcode light/dark page colors outside `.code-box` / `.ide-frame`;
     use the CSS custom properties from [styles.css](./resources/styles.css).

3. **Live Release Badge:**
   - Include `data-github-repo="TsureAPPS/<RepoName>"` in the topbar release
     link so [ui.js](./resources/ui.js) automatically hydrates `Release vX.Y.Z`.

4. **Minimalist SVG Favicon (`docs/favicon.svg`):**
   - `viewBox="0 0 64 64"`, outer rounded background `<rect width="64" height="64" rx="14" fill="#141619"/>`.
   - Crisp geometric glyph using `#ffffff`, `#0f6cbd` / `#2899f5`, and `#3d424a`
     that stays legible at `18×18` and `24×24`.

## Workflow

1. Copy [styles.css](./resources/styles.css) and [ui.js](./resources/ui.js)
   directly into `<project>/docs/` and create an empty `docs/.nojekyll`.
2. Create `docs/favicon.svg` tailored to the application.
3. Start from [app-page-starter.html](./examples/app-page-starter.html) and
   replace all `<AppName>`, `<RepoName>`, `<app>`, install commands, features,
   controls/reference tables, and build instructions.
   - If the app is a web-only app (no native binary), replace the `#instalacion`
     Pivot tabs with a `#uso` or `#acceso` section (URL live demo, local run,
     Docker/self-host) while keeping the same `.surface-card` & `.section`
     alternation.
4. Verify before pushing:
   - Run `node --check docs/ui.js`.
   - Confirm all relative paths (`./styles.css`, `./ui.js`, `./favicon.svg`)
     and all `TsureAPPS/<RepoName>` URLs match the exact repo casing.
   - Confirm Light and Dark themes have clean contrast and zero external CDN
     dependencies.
