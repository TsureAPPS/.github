#!/usr/bin/env bash
# Helper para habilitar GitHub Pages (main -> /docs), validar catalog.json y sincronizar TsureAPPS/.github.
# Uso:
#   ./publish-to-org.sh <RepoName> [catalog_json_path]

set -euo pipefail

ORG="TsureAPPS"
REPO="${1:-}"
CATALOG_PATH="${2:-docs/catalog.json}"

if [[ -z "$REPO" ]]; then
  echo "Uso: $0 <RepoName> [docs/catalog.json]" >&2
  exit 2
fi

if [[ -f "$CATALOG_PATH" ]]; then
  node -e "
    const fs = require('fs');
    const c = JSON.parse(fs.readFileSync(process.argv[1], 'utf8'));
    if (!c.category || !c.categoryLabel) {
      throw new Error('docs/catalog.json requiere category y categoryLabel');
    }
    console.log('✓ catalog.json valido:', c.category, '->', c.categoryLabel);
  " "$CATALOG_PATH"
else
  echo "⚠ No se encontro $CATALOG_PATH en el directorio actual." >&2
fi

PAGES_URL="https://tsureapps.github.io/${REPO}/"

echo "→ Configurando homepage en ${ORG}/${REPO}..."
gh repo edit "${ORG}/${REPO}" --homepage "$PAGES_URL"

echo "→ Verificando/habilitando GitHub Pages (main -> /docs)..."
if gh api "repos/${ORG}/${REPO}/pages" >/dev/null 2>&1; then
  echo "✓ GitHub Pages ya estaba habilitado en ${ORG}/${REPO}"
else
  gh api -X POST "repos/${ORG}/${REPO}/pages" \
    -f build_type=legacy \
    -f "source[branch]=main" \
    -f "source[path]=/docs" >/dev/null
  echo "✓ GitHub Pages habilitado en ${PAGES_URL}"
fi

echo "→ Disparando Sync Organization Catalog en ${ORG}/.github..."
gh workflow run sync-catalog.yml -R "${ORG}/.github"
echo "✓ Sincronizacion disparada. Revisa https://tsureapps.github.io/.github/"
