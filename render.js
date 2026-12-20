(function () {
  const catalog = window.TUTORING_CATALOG;
  if (!catalog) return;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function countStats(page) {
    let topics = 0;
    let apps = 0;
    for (const group of page.groups) {
      topics += group.topics.length;
      for (const topic of group.topics) {
        apps += topic.apps.length;
      }
    }
    return { topics, apps };
  }

  function badgeClass(theme) {
    if (theme === "exam") return "badge-exam";
    if (theme === "english") return "badge-english";
    return "badge-math";
  }

  function formatAppsCount(count) {
    if (count === 0) return "בקרוב";
    if (count === 1) return "אפליקציה אחת פעילה";
    return `${count} אפליקציות פעילות`;
  }

  function formatTopicsCount(count) {
    if (count === 1) return "נושא אחד";
    return `${count} נושאים`;
  }

  function renderIndex() {
    const root = document.getElementById("catalog-root");
    if (!root) return;

    const html = catalog.sections
      .map((section) => {
        const cards = section.items
          .map((id) => catalog.pages[id])
          .filter(Boolean)
          .map((page) => {
            const { topics, apps } = countStats(page);
            const statusBadge =
              apps > 0
                ? `<span class="badge badge-active">${formatAppsCount(apps)}</span>`
                : `<span class="badge badge-muted">בקרוב</span>`;

            return `
              <a class="grade-card" href="${escapeHtml(page.href)}" data-theme="${escapeHtml(page.theme)}">
                <div class="card-top">
                  <span class="badge ${badgeClass(page.theme)}">${escapeHtml(page.badge)}</span>
                  ${statusBadge}
                </div>
                <div class="card-title">${escapeHtml(page.title)}</div>
                <p class="card-desc">${escapeHtml(page.shortDesc)}</p>
                <div class="card-footer">
                  <span class="card-stats">${formatTopicsCount(topics)}</span>
                  <span class="card-cta">לנושאים &larr;</span>
                </div>
              </a>
            `;
          })
          .join("");

        return `
          <section class="catalog-section">
            <div class="section-header">
              <h2 class="section-title">${escapeHtml(section.title)}</h2>
              <span class="section-count">${section.items.length}</span>
            </div>
            <div class="cards-grid">${cards}</div>
          </section>
        `;
      })
      .join("");

    root.innerHTML = html;
  }

  function renderPage(pageId) {
    const page = catalog.pages[pageId];
    const headerEl = document.getElementById("page-header");
    const contentEl = document.getElementById("page-content");
    if (!page || !headerEl || !contentEl) return;

    const { topics, apps } = countStats(page);
    document.title = `${page.title} — אפליקציות לימודיות אינטראקטיביות`;

    headerEl.innerHTML = `
      <div class="header-inner">
        <a class="back-link" href="index.html">&rarr; חזרה לדף הראשי</a>
        <div class="header-meta">
          <span class="badge ${badgeClass(page.theme)}">${escapeHtml(page.badge)}</span>
          <span class="badge ${apps > 0 ? "badge-active" : "badge-muted"}">
            ${formatTopicsCount(topics)} &middot; ${formatAppsCount(apps)}
          </span>
        </div>
        <h1>${escapeHtml(page.title)}</h1>
        <p class="subtitle">${escapeHtml(page.intro)}</p>
      </div>
    `;

    const noticeHtml = page.notice
      ? `<div class="info-banner">${escapeHtml(page.notice)}</div>`
      : "";

    const groupsHtml = page.groups
      .map((group) => {
        const headingHtml = group.heading
          ? `<h2 class="chapter-heading">${escapeHtml(group.heading)}</h2>`
          : "";
        const subtitleHtml = group.subtitle
          ? `<p class="chapter-subtitle">${escapeHtml(group.subtitle)}</p>`
          : "";

        const topicsHtml = group.topics
          .map((topic) => {
            const subtopicsHtml =
              topic.subtopics && topic.subtopics.length > 0
                ? `<ul class="subtopics-list">${topic.subtopics
                    .map((s) => `<li>${escapeHtml(s)}</li>`)
                    .join("")}</ul>`
                : "";

            const appsHtml =
              topic.apps && topic.apps.length > 0
                ? `<div class="apps-grid">${topic.apps
                    .map(
                      (app) => `
                        <a class="app-item" href="${escapeHtml(app.url)}">
                          <div class="app-item-title">${escapeHtml(app.title)}</div>
                          <p class="app-item-desc">${escapeHtml(app.desc)}</p>
                          <span class="app-item-cta">פתיחת האפליקציה &larr;</span>
                        </a>
                      `
                    )
                    .join("")}</div>`
                : `<div class="empty-apps">אפליקציות אינטראקטיביות בנושא זה יתווספו בקרוב.</div>`;

            const appCountBadge =
              topic.apps && topic.apps.length > 0
                ? `<span class="badge badge-active">${formatAppsCount(topic.apps.length)}</span>`
                : "";

            return `
              <article class="topic-card">
                <div class="topic-header">
                  <h3 class="topic-title">${escapeHtml(topic.title)}</h3>
                  ${appCountBadge}
                </div>
                ${subtopicsHtml}
                ${appsHtml}
              </article>
            `;
          })
          .join("");

        return `
          <section class="chapter-group">
            ${headingHtml}
            ${subtitleHtml}
            <div class="topics-list">${topicsHtml}</div>
          </section>
        `;
      })
      .join("");

    contentEl.innerHTML = noticeHtml + groupsHtml;
  }

  const pageId = document.body.getAttribute("data-page-id");
  if (pageId === "index") {
    renderIndex();
  } else if (pageId) {
    renderPage(pageId);
  }
})();
