(() => {
  const ORG_NAME = 'TsureAPPS';
  const CATALOG_URL = 'https://tsureapps.github.io/.github/';
  const REPOS_JSON_URL = 'https://tsureapps.github.io/.github/repos.json';
  const ORG_GITHUB_URL = 'https://github.com/TsureAPPS';

  const DEFAULT_CATEGORY = {
    id: 'other',
    label: 'Otras aplicaciones',
    order: 99,
  };

  const FALLBACK_APPS = [];

  const LOGO_SVG = `
    <svg width="18" height="18" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#141619"/>
      <rect x="13" y="13" width="38" height="14" rx="3" fill="#ffffff"/>
      <rect x="13" y="31" width="10" height="20" rx="3" fill="#3d424a"/>
      <rect x="27" y="31" width="10" height="20" rx="3" fill="#ffffff"/>
      <rect x="41" y="31" width="10" height="20" rx="3" fill="#2899f5"/>
    </svg>
  `.trim();

  const CHEVRON_SVG = `
    <svg class="ta-org__caret" width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `.trim();

  const GRID_SVG = `
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="12" height="4.5" rx="1.2" fill="currentColor"/>
      <rect x="2" y="8" width="3.3" height="6" rx="1" fill="currentColor" opacity="0.45"/>
      <rect x="6.35" y="8" width="3.3" height="6" rx="1" fill="currentColor"/>
      <rect x="10.7" y="8" width="3.3" height="6" rx="1" fill="currentColor" opacity="0.8"/>
    </svg>
  `.trim();

  const STYLES = `
    .ta-org-bar {
      --ta-bg: #f5f5f5;
      --ta-border: #e1e4e8;
      --ta-fg: #242424;
      --ta-muted: #605e5c;
      --ta-accent: #0f6cbd;
      --ta-hover-bg: rgba(0, 0, 0, 0.05);
      --ta-panel-bg: #ffffff;
      --ta-panel-border: #d8dee4;
      --ta-panel-shadow: 0 12px 32px rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.06);
      --ta-active-bg: rgba(15, 108, 189, 0.09);
      position: relative;
      z-index: 90;
      width: 100%;
      background: var(--ta-bg);
      border-bottom: 1px solid var(--ta-border);
      color: var(--ta-fg);
      font-family: "Segoe UI Variable", "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, sans-serif;
      font-size: 12.5px;
      line-height: 1.4;
    }

    :root[data-theme="dark"] .ta-org-bar {
      --ta-bg: #141619;
      --ta-border: #262b33;
      --ta-fg: #e6edf3;
      --ta-muted: #9aa3b0;
      --ta-accent: #479ef5;
      --ta-hover-bg: rgba(255, 255, 255, 0.07);
      --ta-panel-bg: #1c2026;
      --ta-panel-border: #2f3640;
      --ta-panel-shadow: 0 14px 36px rgba(0, 0, 0, 0.55), 0 2px 8px rgba(0, 0, 0, 0.35);
      --ta-active-bg: rgba(71, 158, 245, 0.14);
    }

    .ta-org__inner {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 24px;
      min-height: 38px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .ta-org__left {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }

    .ta-org__home {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--ta-fg);
      text-decoration: none;
      font-weight: 600;
      padding: 4px 7px 4px 4px;
      border-radius: 5px;
      transition: background 0.14s ease, color 0.14s ease;
      white-space: nowrap;
    }

    .ta-org__home:hover {
      background: var(--ta-hover-bg);
      text-decoration: none;
      color: var(--ta-fg);
    }

    .ta-org__home svg {
      display: block;
      flex-shrink: 0;
    }

    .ta-org__sep {
      color: var(--ta-muted);
      opacity: 0.55;
      user-select: none;
    }

    .ta-org__current {
      font-family: "Cascadia Code", "Cascadia Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 12px;
      color: var(--ta-muted);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .ta-org__right {
      display: flex;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
    }

    .ta-org__link,
    .ta-org__trigger {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 28px;
      padding: 0 9px;
      border: 1px solid transparent;
      border-radius: 5px;
      background: transparent;
      color: var(--ta-muted);
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 500;
      text-decoration: none;
      cursor: pointer;
      transition: background 0.14s ease, color 0.14s ease, border-color 0.14s ease;
      white-space: nowrap;
    }

    .ta-org__link:hover,
    .ta-org__trigger:hover,
    .ta-org__trigger[aria-expanded="true"] {
      background: var(--ta-hover-bg);
      color: var(--ta-fg);
      text-decoration: none;
    }

    .ta-org__trigger[aria-expanded="true"] .ta-org__caret {
      transform: rotate(180deg);
    }

    .ta-org__caret {
      transition: transform 0.16s ease;
    }

    .ta-org__menu-wrap {
      position: relative;
    }

    .ta-org__menu {
      position: absolute;
      top: calc(100% + 6px);
      right: 0;
      width: 330px;
      max-width: calc(100vw - 24px);
      background: var(--ta-panel-bg);
      border: 1px solid var(--ta-panel-border);
      border-radius: 8px;
      box-shadow: var(--ta-panel-shadow);
      padding: 6px;
      z-index: 120;
    }

    .ta-org__menu[hidden] {
      display: none;
    }

    .ta-org__menu-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 6px 8px 6px;
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--ta-muted);
    }

    .ta-org__list {
      list-style: none;
      margin: 0;
      padding: 0;
      max-height: 360px;
      overflow-y: auto;
    }

    .ta-org__empty {
      padding: 12px 9px;
      font-size: 12px;
      color: var(--ta-muted);
      text-align: center;
    }

    .ta-org__group-label {
      padding: 8px 9px 3px;
      font-size: 10.5px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--ta-muted);
      border-top: 1px solid var(--ta-border);
      margin-top: 4px;
    }

    .ta-org__group-label:first-child {
      border-top: 0;
      margin-top: 0;
      padding-top: 4px;
    }

    .ta-org__item-link {
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding: 7px 9px;
      border-radius: 6px;
      text-decoration: none;
      color: var(--ta-fg);
      transition: background 0.12s ease;
    }

    .ta-org__item-link:hover {
      background: var(--ta-hover-bg);
      text-decoration: none;
      color: var(--ta-fg);
    }

    .ta-org__item-link[aria-current="page"] {
      background: var(--ta-active-bg);
    }

    .ta-org__item-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .ta-org__item-name {
      font-family: "Cascadia Code", "Cascadia Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 12.5px;
      font-weight: 600;
      color: var(--ta-fg);
    }

    .ta-org__item-link[aria-current="page"] .ta-org__item-name {
      color: var(--ta-accent);
    }

    .ta-org__badge {
      font-size: 10.5px;
      font-weight: 600;
      color: var(--ta-accent);
    }

    .ta-org__item-desc {
      font-size: 11.5px;
      color: var(--ta-muted);
      display: -webkit-box;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .ta-org__menu-foot {
      margin-top: 6px;
      padding-top: 6px;
      border-top: 1px solid var(--ta-border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
    }

    .ta-org__foot-link {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 5px 8px;
      border-radius: 5px;
      font-size: 12px;
      font-weight: 600;
      color: var(--ta-accent);
      text-decoration: none;
    }

    .ta-org__foot-link:hover {
      background: var(--ta-hover-bg);
      text-decoration: none;
    }

    .ta-org__foot-link--muted {
      font-weight: 500;
      color: var(--ta-muted);
    }

    @media (max-width: 680px) {
      .ta-org__inner {
        padding: 0 14px;
      }
      .ta-org__hide-sm {
        display: none;
      }
    }
  `.trim();

  function injectStyles() {
    if (document.getElementById('tsureapps-org-nav-style')) return;
    const style = document.createElement('style');
    style.id = 'tsureapps-org-nav-style';
    style.textContent = STYLES;
    document.head.appendChild(style);
  }

  function detectCurrentRepo(mountEl) {
    const explicit = mountEl?.dataset?.tsureappsRepo || document.body?.dataset?.tsureappsRepo;
    if (explicit) return explicit.trim();

    const segments = window.location.pathname.split('/').filter(Boolean);
    if (segments.length > 0 && segments[0] !== '.github') {
      return segments[0];
    }
    return '';
  }

  function resolveAppUrl(app) {
    return app.pagesUrl || app.homepage || app.htmlUrl;
  }

  function groupAppsByCategory(apps) {
    const groups = new Map();

    for (const app of apps) {
      const cat = app.category && typeof app.category === 'object'
        ? {
            id: String(app.category.id || DEFAULT_CATEGORY.id),
            label: String(app.category.label || DEFAULT_CATEGORY.label),
            order: Number.isFinite(Number(app.category.order))
              ? Number(app.category.order)
              : DEFAULT_CATEGORY.order,
          }
        : { ...DEFAULT_CATEGORY };

      const existing = groups.get(cat.id);
      if (!existing) {
        groups.set(cat.id, { ...cat, apps: [app] });
      } else {
        existing.apps.push(app);
        if (cat.order < existing.order) existing.order = cat.order;
      }
    }

    return Array.from(groups.values()).sort(
      (a, b) => a.order - b.order || a.label.localeCompare(b.label, 'es')
    );
  }

  function renderAppItems(listEl, apps, currentRepo) {
    listEl.innerHTML = '';

    if (!Array.isArray(apps) || apps.length === 0) {
      const empty = document.createElement('li');
      empty.className = 'ta-org__empty';
      empty.textContent = 'Sin aplicaciones listadas todavía.';
      listEl.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();
    const groups = groupAppsByCategory(apps);

    for (const group of groups) {
      const groupHeading = document.createElement('li');
      groupHeading.className = 'ta-org__group-label';
      groupHeading.setAttribute('role', 'presentation');
      groupHeading.textContent = group.label;
      fragment.appendChild(groupHeading);

      for (const app of group.apps) {
        const url = resolveAppUrl(app);
        if (!url) continue;

        const li = document.createElement('li');
        const link = document.createElement('a');
        link.className = 'ta-org__item-link';
        link.href = url;

        const isCurrent =
          Boolean(currentRepo) &&
          String(app.name).toLowerCase() === currentRepo.toLowerCase();

        if (isCurrent) {
          link.setAttribute('aria-current', 'page');
        }

        const top = document.createElement('div');
        top.className = 'ta-org__item-top';

        const name = document.createElement('span');
        name.className = 'ta-org__item-name';
        name.textContent = app.name;
        top.appendChild(name);

        if (isCurrent) {
          const badge = document.createElement('span');
          badge.className = 'ta-org__badge';
          badge.textContent = 'Actual';
          top.appendChild(badge);
        }

        const desc = document.createElement('span');
        desc.className = 'ta-org__item-desc';
        desc.textContent = app.description || 'Aplicación de TsureAPPS.';

        link.append(top, desc);
        li.appendChild(link);
        fragment.appendChild(li);
      }
    }

    listEl.appendChild(fragment);
  }

  async function hydrateFromCatalog(listEl, countEl, currentRepo) {
    try {
      const response = await fetch(REPOS_JSON_URL, {
        cache: 'no-cache',
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) return;

      const data = await response.json();
      const repos = Array.isArray(data) ? data : data?.repos;
      if (!Array.isArray(repos)) return;

      renderAppItems(listEl, repos, currentRepo);
      if (countEl) {
        countEl.textContent =
          repos.length === 1 ? '1 aplicación' : `${repos.length} aplicaciones`;
      }
    } catch {
      // Mantiene el estado local sin mostrar errores
    }
  }

  function mountOrgBar() {
    injectStyles();

    let nav = document.getElementById('ta-org-nav');
    if (!nav) {
      nav = document.createElement('nav');
      nav.id = 'ta-org-nav';
      document.body.prepend(nav);
    }

    const currentRepo = detectCurrentRepo(nav);
    nav.removeAttribute('style');
    nav.className = 'ta-org-bar';
    nav.setAttribute('aria-label', `Navegación de organización ${ORG_NAME}`);

    nav.innerHTML = `
      <div class="ta-org__inner">
        <div class="ta-org__left">
          <a class="ta-org__home" href="${CATALOG_URL}" title="Volver al catálogo principal de ${ORG_NAME}">
            ${LOGO_SVG}
            <span>${ORG_NAME}</span>
          </a>
          ${
            currentRepo
              ? `<span class="ta-org__sep" aria-hidden="true">/</span><span class="ta-org__current">${currentRepo}</span>`
              : ''
          }
        </div>
        <div class="ta-org__right">
          <a class="ta-org__link ta-org__hide-sm" href="${CATALOG_URL}">Catálogo</a>
          <div class="ta-org__menu-wrap">
            <button
              type="button"
              class="ta-org__trigger"
              id="ta-org-menu-btn"
              aria-haspopup="true"
              aria-expanded="false"
              aria-controls="ta-org-menu-panel"
            >
              ${GRID_SVG}
              <span>Aplicaciones</span>
              ${CHEVRON_SVG}
            </button>
            <div class="ta-org__menu" id="ta-org-menu-panel" role="region" aria-label="Aplicaciones de ${ORG_NAME}" hidden>
              <div class="ta-org__menu-head">
                <span>Ecosistema ${ORG_NAME}</span>
                <span id="ta-org-count">${FALLBACK_APPS.length} aplicaciones</span>
              </div>
              <ul class="ta-org__list" id="ta-org-list"></ul>
              <div class="ta-org__menu-foot">
                <a class="ta-org__foot-link" href="${CATALOG_URL}">Ver catálogo completo →</a>
                <a class="ta-org__foot-link ta-org__foot-link--muted" href="${ORG_GITHUB_URL}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    const trigger = nav.querySelector('#ta-org-menu-btn');
    const panel = nav.querySelector('#ta-org-menu-panel');
    const listEl = nav.querySelector('#ta-org-list');
    const countEl = nav.querySelector('#ta-org-count');

    renderAppItems(listEl, FALLBACK_APPS, currentRepo);

    let hydrated = false;
    const setOpen = (open) => {
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.hidden = !open;
      if (open && !hydrated) {
        hydrated = true;
        hydrateFromCatalog(listEl, countEl, currentRepo);
      }
    };

    trigger.addEventListener('click', (event) => {
      event.stopPropagation();
      setOpen(panel.hidden);
    });

    document.addEventListener('click', (event) => {
      if (!panel.hidden && !nav.contains(event.target)) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !panel.hidden) {
        setOpen(false);
        trigger.focus();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountOrgBar, { once: true });
  } else {
    mountOrgBar();
  }
})();
