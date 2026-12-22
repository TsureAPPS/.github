# Skills estándar de TsureAPPS

Colección oficial de skills de Antigravity para que cualquier proyecto futuro de la organización **TsureAPPS** siga automáticamente el mismo estándar de estructura, catálogo, página web Fluent 2, instaladores y releases.

## Skills incluidas

| Skill | Qué estandariza |
| :--- | :--- |
| **`tsureapps-project-standard`** | Estructura del repositorio, licencia MIT, README estándar, contrato `docs/catalog.json`, creación del repo en `TsureAPPS`, GitHub Pages y sincronización del catálogo. |
| **`tsureapps-fluent-site`** | Página web estática en `docs/` con diseño Microsoft Fluent 2 (claro/oscuro compartido `tsureapps_theme_v1`), barra compartida `org-nav.js`, favicon SVG y pestañas de instalación. |
| **`tsureapps-release-installers`** | Instaladores sin permisos de administrador para Linux (`docs/install.sh`) y Windows (`docs/install.ps1`), workflow `.github/workflows/release.yml` y publicación de binarios + `SHA256SUMS.txt`. |

## Instalación en otra máquina

Copia las carpetas al directorio global de skills de Antigravity (`~/.gemini/config/skills/`):

```bash
mkdir -p ~/.gemini/config/skills
cp -r skills/tsureapps-* ~/.gemini/config/skills/
```

O a nivel de un proyecto específico dentro de `.agents/skills/`:

```bash
mkdir -p .agents/skills
cp -r skills/tsureapps-* .agents/skills/
```
