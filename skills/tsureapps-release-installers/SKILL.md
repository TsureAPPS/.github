---
name: tsureapps-release-installers
description: >-
  Creates zero-admin user-level auto-installers and updaters for Linux
  (docs/install.sh) and Windows (docs/install.ps1), plus GitHub Actions
  cross-platform release automation (.github/workflows/release.yml) and
  SHA256SUMS publishing for TsureAPPS applications. Use when adding installers,
  setting up GitHub Releases, or automating builds for a TsureAPPS project.
---

# TsureAPPS Cross-Platform Releases & Installers

Standardizes how `TsureAPPS` desktop and CLI applications are built, packaged
into GitHub Releases, and installed/updated on Linux and Windows without
requiring `sudo` or administrator privileges.

## Release Asset Naming Convention

Every `vX.Y.Z` GitHub Release should attach:

- `<bin>-linux-x86_64` — Linux ELF binary (stripped)
- `<bin>-windows-x86_64.exe` — Windows PE64 binary
- `install.sh` — copy of `docs/install.sh`
- `install.ps1` — copy of `docs/install.ps1`
- `SHA256SUMS.txt` — SHA-256 checksums for all assets above

Because `install.sh` and `install.ps1` also live in `docs/`, users install via
stable GitHub Pages URLs:

- **Linux:** `curl -fsSL https://tsureapps.github.io/<Repo>/install.sh | bash`
- **Windows:** `irm https://tsureapps.github.io/<Repo>/install.ps1 | iex`

## Installer Requirements

### Linux (`docs/install.sh`)
Start from [install.sh.tmpl](./resources/install.sh.tmpl) and replace all `{{...}}` placeholders:
- Resolves the latest release tag via HTTP redirect on `/releases/latest` (avoids GitHub API rate limits) with API fallback.
- Validates non-empty download and ELF header (`\x7fELF`) before replacing the installed binary.
- Installs to `~/.local/bin/<bin>` (`chmod 755`) and tracks the installed tag in `~/.local/share/<bin>/version` (or via `<bin> --version` for CLIs).
- Ensures `~/.local/bin` is added to `~/.bashrc` / `~/.zshrc` (unless `--no-path`).
- For **GUI / desktop apps**, creates `~/.local/share/applications/<bin>.desktop` and downloads `docs/favicon.svg` to `~/.local/share/icons/hicolor/scalable/apps/<bin>.svg` (unless `--no-desktop`). For CLI-only apps, set `ADD_DESKTOP=0` by default or omit the desktop entry helper.
- Supports `-f/--force`, `-d/--dir`, `--no-path`, `--no-desktop`, `--uninstall`, and `-h/--help`. Never deletes user config in `~/.config/<bin>/` on uninstall.

### Windows (`docs/install.ps1`)
Start from [install.ps1.tmpl](./resources/install.ps1.tmpl) and replace all `{{...}}` placeholders:
- Enforces TLS 1.2/1.3, resolves latest tag via redirect + API fallback.
- Validates non-empty download and PE header (`MZ`, bytes `0x4D 0x5A`).
- Performs a lock-safe swap (`Move-Item` to `.old` backup then move new binary) into `%LOCALAPPDATA%\<AppName>\<bin>.exe`.
- Updates the **User** `PATH` environment variable (no UAC/admin prompt) and current session `$env:Path`.
- For **GUI / desktop apps**, creates a Start Menu shortcut (`%APPDATA%\Microsoft\Windows\Start Menu\Programs\<AppName>.lnk`) and supports `-DesktopShortcut` / `-NoShortcut`.
- Supports both parameters (`-Force`, `-Uninstall`, `-InstallDir`, `-NoShortcut`, `-DesktopShortcut`) and `<ENV_PREFIX>_*` environment variables so `irm ... | iex` stays ergonomic.

## Automated Release Workflow (`.github/workflows/release.yml`)

Start from [release.yml.tmpl](./resources/release.yml.tmpl):
- Triggers on `push: tags: ['v*']` and `workflow_dispatch` (with `tag` input).
- Uses `permissions: contents: write`.
- Adapt the build step to the project's toolchain:
  - **C / Makefile + Zig:** `mlugg/setup-zig@v2` + `make all`
  - **Go:** `actions/setup-go@v5` + `GOOS=linux GOARCH=amd64 go build` & `GOOS=windows GOARCH=amd64 go build`
  - **Rust:** `cross` or `mingw-w64` + `cargo build --release --target ...`
  - **Bun / TypeScript:** `oven-sh/setup-bun@v2` + `bun build --compile --target=bun-linux-x64` & `--target=bun-windows-x64`
- Generates `SHA256SUMS.txt` and creates or updates (`--clobber`) the GitHub Release via `gh release`.

## Verification Checklist

1. `bash -n docs/install.sh` passes with zero errors and `docs/install.sh` has executable bit (`chmod +x`).
2. Every `{{...}}` placeholder is replaced in `docs/install.sh`, `docs/install.ps1`, and `.github/workflows/release.yml`.
3. Push tag `v1.0.0` (or create the release with `gh release create`), verify the Actions workflow completes with `success`, and confirm:
   - `gh release view v1.0.0 -R TsureAPPS/<Repo>` lists all 5 expected assets.
   - `curl -sI https://tsureapps.github.io/<Repo>/install.sh` and `install.ps1` both return `HTTP 200`.
