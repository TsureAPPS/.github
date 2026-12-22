# Contrato `docs/catalog.json` de TsureAPPS

El workflow `Sync Organization Catalog` en `TsureAPPS/.github` (`scripts/sync-catalog.mjs`)
lee automáticamente `docs/catalog.json` de cada repositorio público (no archivado, no fork,
excluyendo `.github`) para construir `docs/repos.json`, las pestañas de categoría en
`https://tsureapps.github.io/.github/` y las tablas de `profile/README.md`.

---

## Esquema estándar (`schemaVersion: 1`)

```json
{
  "schemaVersion": 1,
  "category": "desktop-apps",
  "categoryLabel": "Aplicaciones de escritorio",
  "categoryDescription": "Aplicaciones nativas, ligeras y multiplataforma para tu escritorio en Linux y Windows.",
  "categoryOrder": 1,
  "types": [
    "desktop",
    "linux",
    "windows",
    "cross-platform"
  ]
}
```

### Campos

| Campo | Tipo | Obligatorio | Descripción |
| :--- | :--- | :---: | :--- |
| `schemaVersion` | `number` | Sí | Usar siempre `1`. |
| `category` | `string` | Sí | Slug estable en minúsculas (kebab-case). Agrupa repos en la misma sección. |
| `categoryLabel` | `string` | Sí | Título visible de la categoría en español (ej. `Aplicaciones de escritorio`). |
| `categoryDescription` | `string` | Recomendado | Subtítulo corto que explica el grupo en el catálogo y en el README. |
| `categoryOrder` | `number` | Recomendado | Orden de aparición ascendente (`1`, `2`, `3`...). Por defecto `99`. |
| `types` | `string[]` | Recomendado | Etiquetas de tipo/plataforma mostradas como badges en tarjetas y README. |

---

## Categorías recomendadas en TsureAPPS

Reutiliza exactamente el mismo `category`, `categoryLabel` y `categoryOrder` cuando una nueva app pertenezca a una categoría ya existente:

| `categoryOrder` | `category` | `categoryLabel` | `categoryDescription` sugerida |
| :---: | :--- | :--- | :--- |
| `1` | `desktop-apps` | `Aplicaciones de escritorio` | `Aplicaciones nativas, ligeras y multiplataforma para tu escritorio en Linux y Windows.` |
| `2` | `web-apps` | `Aplicaciones web` | `Aplicaciones web modernas y herramientas interactivas accesibles desde el navegador.` |
| `3` | `mobile-apps` | `Aplicaciones móviles` | `Aplicaciones diseñadas para dispositivos móviles Android e iOS.` |
| `4` | `utilities` | `Utilidades y automatización` | `Herramientas prácticas, scripts y utilidades ligeras para tareas del día a día.` |
| `5` | `extensions` | `Extensiones y plugins` | `Complementos ligeros para navegadores, editores y entornos de trabajo.` |

*(Si creas una categoría nueva, asigna un `categoryOrder` coherente y un slug descriptivo en kebab-case.)*

---

## Valores soportados en `types`

Los siguientes identificadores se traducen automáticamente a badges con estilo semántico en `TsureAPPS/.github`:

| Clave en `types` | Etiqueta mostrada | Estilo visual |
| :--- | :--- | :--- |
| `desktop` | `Escritorio` | Azul (info) |
| `cross-platform` | `Multiplataforma` | Azul (info) |
| `cli` | `CLI` | Azul (info) |
| `web` | `Web` | Verde (success) |
| `linux` | `Linux` | Verde (success) |
| `utility` | `Utilidad` | Verde (success) |
| `windows` | `Windows` | Ámbar (warn) |
| `macos` | `macOS` | Ámbar (warn) |
| `mobile` | `Móvil` | Ámbar (warn) |
| `extension` | `Extensión` | Ámbar (warn) |
| `plugin` | `Plugin` | Ámbar (warn) |

*(Cualquier otro valor se muestra tal cual con estilo neutro.)*
