---
name: tsureapps-project-standard
description: >-
  Standard workflow for creating, structuring, publishing, and cataloging any
  repository under the TsureAPPS GitHub organization (https://github.com/TsureAPPS).
  Use whenever creating a new TsureAPPS project, preparing a local app to be
  uploaded to TsureAPPS, configuring docs/catalog.json, enabling GitHub Pages,
  or syncing an app into the TsureAPPS organization catalog and README.
---

# TsureAPPS Project & Organization Standard

Applies the official structure, metadata, GitHub Pages configuration, and
automatic catalog integration shared across all projects in `TsureAPPS`.

## Required Repository Structure

Every public repository in `TsureAPPS` should include:

```text
<AppName>/
├── .github/
│   └── workflows/
│       └── release.yml        # Automated cross-platform build + GitHub Release (when distributing binaries)
├── docs/
│   ├── .nojekyll              # Required for GitHub Pages static serving
│   ├── catalog.json           # Category & type metadata read by TsureAPPS/.github
│   ├── favicon.svg            # 64x64 minimalist Fluent 2 SVG icon
│   ├── index.html             # Fluent 2 landing/docs page with org-nav.js
│   ├── styles.css             # Fluent 2 Light + Neutral Dark tokens
│   ├── ui.js                  # Theme toggle (tsureapps_theme_v1), tabs, copy, release badge
│   ├── install.sh             # Linux user-level installer (when distributing Linux binary)
│   └── install.ps1            # Windows user-level installer (when distributing Windows binary)
├── .gitignore                 # Keep dist/ and build artifacts out of Git
├── LICENSE                    # MIT License (Copyright TsureAPPS)
└── README.md                  # Standard TsureAPPS README with links & quick install
```

## Related Skills

- For building `docs/index.html`, `styles.css`, `ui.js`, and `favicon.svg`,
  load the **`tsureapps-fluent-site`** skill.
- For generating `docs/install.sh`, `docs/install.ps1`, and
  `.github/workflows/release.yml`, load the **`tsureapps-release-installers`** skill.

## Workflow

1. **Prepare core repository hygiene:**
   - Ensure `.gitignore` excludes compiled binaries (`dist/`, `build/`, `*.o`, etc.).
   - Add MIT `LICENSE` (`Copyright (c) <YEAR> TsureAPPS`).
   - Update `README.md` following [README-template.md](./resources/README-template.md)
     with links to:
     - Web page: `https://tsureapps.github.io/<Repo>/`
     - Latest release: `https://github.com/TsureAPPS/<Repo>/releases/latest`
     - Org catalog: `https://tsureapps.github.io/.github/`

2. **Declare catalog metadata in `docs/catalog.json`:**
   - Read [catalog-schema.md](./references/catalog-schema.md) to pick the right
     `category`, `categoryLabel`, `categoryDescription`, `categoryOrder`, and
     `types` values so the app groups cleanly alongside existing TsureAPPS apps.
   - Validate JSON syntax before committing.

3. **Create and configure the GitHub repository:**
   - Initialize `main` branch if needed, commit, and publish under `TsureAPPS/<Repo>`:
     ```bash
     gh repo create TsureAPPS/<Repo> \
       --public \
       --source=. \
       --remote=origin \
       --push \
       --description "<Concise Spanish description>" \
       --homepage "https://tsureapps.github.io/<Repo>/"
     ```
   - Add relevant topics (always include `tsureapps`, platform tags like `linux`/`windows`/`web`, and language/domain tags).

4. **Enable GitHub Pages and sync the org catalog:**
   - Run [publish-to-org.sh](./scripts/publish-to-org.sh) or execute manually:
     - Enable legacy GitHub Pages from `main` -> `/docs`:
       ```bash
       gh api -X POST repos/TsureAPPS/<Repo>/pages \
         -f build_type=legacy \
         -f "source[branch]=main" \
         -f "source[path]=/docs"
       ```
     - Trigger the organization catalog sync workflow:
       ```bash
       gh workflow run sync-catalog.yml -R TsureAPPS/.github
       ```

5. **Verify end-to-end:**
   - Confirm `https://tsureapps.github.io/<Repo>/` and
     `https://tsureapps.github.io/<Repo>/catalog.json` return `HTTP 200`.
   - Confirm `Sync Organization Catalog` in `TsureAPPS/.github` completes with
     `success` and that `<Repo>` appears in
     `https://tsureapps.github.io/.github/repos.json` and the org profile README.
