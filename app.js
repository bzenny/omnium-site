const state = {
  data: null,
  view: "explore",
  archiveTab: "suites",
  heroIdx: 0,
  questionIds: [],
  search: "",
  dispatchSearch: "",
  dispatchYear: "all",
  dispatchTheme: "all",
  mode: "all",
  discipline: "all",
  stage: "all",
  format: "all",
  includePrivate: false,
  edgeType: "all",
  mapMode: "all",
  selectedNodeId: null,
  activeDigestId: null,
  activeReader: null,
  readerFontSize: 17
};

const MEDIA_TYPE_LABELS = {
  audio: "Audio Overview",
  video: "Video Explainer",
  slide_deck: "Slide Deck",
  infographic: "Infographic",
  site: "Interactive Site",
  report: "Briefing Report",
  mind_map: "Mind Map",
  data_table: "Data Table",
  quiz: "Study Quiz",
  flashcards: "Flashcards",
  notebook: "Study Notebook"
};

const el = (id) => document.getElementById(id);

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getVisibleEntries() {
  if (!state.data) return [];
  const allowPrivate = Boolean(state.data._localDev && state.includePrivate);
  return state.data.entries.filter((e) => allowPrivate || e.visibility === "public");
}

function getVisibleConnections(visibleIds) {
  if (!state.data) return [];
  return state.data.connections.filter(
    (c) => visibleIds.has(c.from) && visibleIds.has(c.to)
  );
}

function getConnectionsForEntry(entryId) {
  const visible = getVisibleEntries();
  const visibleMap = new Map(visible.map((e) => [e.id, e]));
  return state.data.connections
    .filter((c) => c.from === entryId || c.to === entryId)
    .map((c) => {
      const otherId = c.from === entryId ? c.to : c.from;
      return { ...c, other: visibleMap.get(otherId) };
    })
    .filter((c) => Boolean(c.other));
}

function getVettedMediaSummary(entry) {
  const notebooks = entry.notebookMedia || [];
  let vettedCount = 0;
  let pendingCount = 0;
  const vettedItems = [];

  for (const nb of notebooks) {
    if (nb.vetted && nb.isPublicShare && nb.notebookUrl) {
      vettedCount++;
      vettedItems.push({
        type: "notebook",
        title: nb.notebookTitle,
        url: nb.notebookUrl,
        note: "Interactive Google NotebookLM study companion"
      });
    } else if (!nb.vetted) {
      pendingCount++;
    }
    for (const art of nb.artifacts || []) {
      if (art.vetted && (art.publicPath || art.publicUrl)) {
        vettedCount++;
        vettedItems.push({
          type: art.type,
          title: art.title,
          path: art.publicPath || null,
          url: art.publicUrl || null,
          note: art.vettedNote || `${MEDIA_TYPE_LABELS[art.type] || art.type} · ${nb.notebookTitle}`
        });
      } else if (!art.vetted) {
        pendingCount++;
      }
    }
  }
  return { vettedCount, pendingCount, vettedItems, notebooks };
}

function updateLocalVettingPill(statusSuffix = "") {
  const pill = el("vettingStatusPill");
  if (!pill || !state.data?._localDev) return;
  let vetted = 0;
  let pending = 0;
  let pubCount = 0;
  for (const e of state.data.entries) {
    if (e.visibility === "public") pubCount++;
    const s = getVettedMediaSummary(e);
    vetted += s.vettedCount;
    pending += s.pendingCount;
  }
  const privLabel = el("privateToggleLabel");
  if (privLabel) privLabel.textContent = `Include Private (${state.data.entries.length - pubCount})`;
  pill.textContent = `Public: ${pubCount}/${state.data.entries.length} · Media: ${vetted} vetted / ${pending} pending${statusSuffix ? " · " + statusSuffix : ""}`;
}

async function persistCommonsLocal() {
  if (!state.data?._localDev) return;
  try {
    const res = await fetch("/api/save-commons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state.data)
    });
    if (res.ok) {
      updateLocalVettingPill("Saved ✓");
      setTimeout(() => updateLocalVettingPill(""), 1800);
    }
  } catch {
    // Graceful fallback when opened statically without serve.mjs
  }
}

function formatEditorialTitle(title) {
  // Subtle editorial italic contrast on parenthetical or trailing phrase
  const clean = escapeHtml(title);
  const colonIdx = clean.indexOf(":");
  if (colonIdx > 0 && colonIdx < clean.length - 2) {
    return `${clean.slice(0, colonIdx + 1)} <em>${clean.slice(colonIdx + 1).trim()}</em>`;
  }
  const ampIdx = clean.indexOf("&amp;");
  if (ampIdx > 0) {
    return `${clean.slice(0, ampIdx)}<em>${clean.slice(ampIdx)}</em>`;
  }
  const words = clean.split(" ");
  if (words.length >= 3) {
    const tail = words.pop();
    return `${words.join(" ")} <em>${tail}</em>`;
  }
  return clean;
}

function buildPlateMediaBadges(entry) {
  const badges = [];
  const hasInteractive = (entry.publicFiles || []).some((f) => f.kind === "html");
  const platesCount = (entry.plates || []).length;
  const media = getVettedMediaSummary(entry);

  if (hasInteractive) {
    badges.push(`<span class="plate-media-badge" title="Interactive Explorer">▶ Interactive</span>`);
  }
  if (media.vettedItems.some((m) => m.type === "audio")) {
    badges.push(`<span class="plate-media-badge" title="Vetted Audio Overview">ılıl Audio</span>`);
  }
  if (media.vettedItems.some((m) => m.type === "video")) {
    badges.push(`<span class="plate-media-badge" title="Vetted Video Explainer">▶ Video</span>`);
  }
  if (platesCount > 1 && badges.length < 2) {
    badges.push(`<span class="plate-media-badge" title="${platesCount} Visual Concept Plates">◫ ${platesCount} Plates</span>`);
  }
  if (!badges.length) {
    const count = (entry.publicFiles || []).length;
    if (count) {
      badges.push(`<span class="plate-media-badge">${count} ${count === 1 ? "Paper" : "Papers"}</span>`);
    }
  }
  return badges.length ? `<div class="plate-media-badges">${badges.join("")}</div>` : "";
}

function renderPlateOrSpecimen(entry) {
  const mode = state.data.inquiryModes[entry.inquiryMode];
  if (entry.coverPlate) {
    return `
      <div class="strip-plate-box">
        <img src="${escapeHtml(entry.coverPlate)}" alt="${escapeHtml(entry.title)}" loading="lazy" />
        ${buildPlateMediaBadges(entry)}
      </div>
    `;
  }
  const motif = entry.motifs?.[0] || entry.subtitle || entry.title;
  return `
    <div class="strip-plate-box">
      <div class="specimen-plate" style="--specimen-color:${mode.color}; --specimen-bg:${mode.bg};">
        <div class="specimen-top">
          <span>${escapeHtml(entry.id)} · ${escapeHtml(entry.year)}</span>
          <span>${escapeHtml((entry.publicFiles || []).length)} TEXTS</span>
        </div>
        <div class="specimen-motif">“${escapeHtml(motif)}”</div>
        <div class="specimen-foot">${escapeHtml(mode.shortLabel)}</div>
      </div>
      ${buildPlateMediaBadges(entry)}
    </div>
  `;
}

/* ================================================================
   VIEW 1: EXPLORE (EDITORIAL FRONT PAGE)
   ================================================================ */
function renderEditorialHero() {
  const container = el("editorialHero");
  if (!container) return;

  const visible = getVisibleEntries();
  const heroPool = visible
    .filter((e) => e.featuredHero && e.coverPlate)
    .sort((a, b) => (a.heroOrder || 99) - (b.heroOrder || 99));

  const pool = heroPool.length ? heroPool : visible.slice(0, 4);
  if (!pool.length) return;
  if (state.heroIdx >= pool.length) state.heroIdx = 0;

  const entry = pool[state.heroIdx];
  const platesCount = (entry.plates || []).length;
  const kicker = entry.kicker || `${(entry.format || "WORK").toUpperCase()} / ${(entry.disciplines?.[0] || "COMMONS").toUpperCase()}`;
  const leadQ = entry.shortQuestion || entry.question;
  const readMins = entry.readMins || 14;
  const papersCount = (entry.publicFiles || []).length;

  container.innerHTML = `
    <div class="hero-folio-grid">
      <div class="hero-copy-col">
        <div class="kicker-vermilion">${escapeHtml(kicker)}</div>
        <h1 class="hero-display-title">${formatEditorialTitle(entry.title)}</h1>
        <p class="hero-question-lead">${escapeHtml(leadQ)}</p>
        <p class="hero-byline">by ${escapeHtml(state.data.meta.steward)} · ~${readMins} min read · ${papersCount} open ${papersCount === 1 ? "paper" : "papers"}</p>
        <div class="hero-cta-row">
          <button type="button" class="btn btn-ink" id="heroReadBtn">Read essay <span aria-hidden="true">&#8599;</span></button>
          ${
            platesCount > 0
              ? `<button type="button" class="btn-link" id="heroPlatesBtn">View plates (${platesCount})</button>`
              : ""
          }
          <button type="button" class="btn-link" id="heroDigestBtn">2-min digest</button>
        </div>

        <div class="hero-pager">
          <span class="hero-pager-label">Featured Folio · ${String(state.heroIdx + 1).padStart(2, "0")} / ${String(pool.length).padStart(2, "0")}</span>
          <div class="hero-pager-dots">
            ${pool
              .map(
                (item, i) => `
              <button type="button" class="hero-pager-btn ${i === state.heroIdx ? "is-active" : ""}" data-hero-idx="${i}" title="${escapeHtml(item.title)}">
                ${String(i + 1).padStart(2, "0")}
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      </div>

      <div class="hero-plate-col">
        <div class="hero-plate-frame" id="heroPlateClick" title="Inspect visual plates">
          <img src="${escapeHtml(entry.coverPlate)}" alt="${escapeHtml(entry.title)}" />
        </div>
        <div class="hero-plate-caption">
          <span>${escapeHtml(entry.plateFig || `Fig. 01 / ${entry.title}`)}</span>
          <button type="button" class="hero-plate-zoom" id="heroZoomBtn" aria-label="Zoom visual plate">
            <span>Inspect</span>
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `;

  el("heroReadBtn").addEventListener("click", () => {
    if (entry.publicFiles?.length) {
      openReader(entry, entry.publicFiles[0], 0);
    } else {
      openDigest(entry.id);
    }
  });
  el("heroDigestBtn").addEventListener("click", () => openDigest(entry.id));

  const openPlatesAction = () => {
    if (platesCount > 0) openPlatesGallery(entry);
    else openDigest(entry.id);
  };
  el("heroPlateClick").addEventListener("click", openPlatesAction);
  el("heroZoomBtn").addEventListener("click", openPlatesAction);
  if (el("heroPlatesBtn")) {
    el("heroPlatesBtn").addEventListener("click", openPlatesAction);
  }

  container.querySelectorAll("[data-hero-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.heroIdx = Number(btn.dataset.heroIdx);
      renderEditorialHero();
    });
  });
}

function renderBlueprintStage() {
  const container = el("blueprintStage");
  if (!container) return;

  const visible = getVisibleEntries();
  const spotlight =
    visible.find((e) => e.interactiveSpotlight) ||
    visible.find((e) => (e.publicFiles || []).some((f) => f.kind === "html"));
  if (!spotlight) {
    container.hidden = true;
    return;
  }
  container.hidden = false;

  const htmlIdx = (spotlight.publicFiles || []).findIndex((f) => f.kind === "html");
  const essayIdx = (spotlight.publicFiles || []).findIndex((f) => f.kind === "md");
  const platesCount = (spotlight.plates || []).length;

  container.innerHTML = `
    <div class="blueprint-inner">
      <div>
        <div class="blueprint-kicker">
          <span class="blueprint-dot" aria-hidden="true"></span>
          <span>${escapeHtml(spotlight.kicker || "INTERACTIVE ESSAY / 01 — 05")}</span>
        </div>
        <h2 class="blueprint-title">How do bounded systems <em>adapt without collapsing?</em></h2>
        <p class="blueprint-sub">${escapeHtml(spotlight.title)} · ${escapeHtml(state.data.meta.steward)}</p>
        <div class="blueprint-actions">
          <button type="button" class="btn btn-vermilion" id="bpRunBtn">&#9654; Run the experiment</button>
          <button type="button" class="blueprint-link" id="bpReadBtn">Read essay &#8599;</button>
          <button type="button" class="blueprint-link" id="bpDigestBtn">2-min digest</button>
        </div>
      </div>

      <div class="blueprint-visual-wrap">
        <div class="blueprint-plate-frame" id="bpPlateClick" title="Launch interactive 4-Regime Explorer">
          <img src="${escapeHtml(spotlight.coverPlate || "./assets/null-nox-plate-2-four-regimes.jpg")}" alt="${escapeHtml(spotlight.title)}" />
        </div>
        <div class="blueprint-controls-bar">
          <span>${escapeHtml(spotlight.plateFig || "Fig. 02 / Four regimes of bounded adaptation")}</span>
          <div class="blueprint-quick-links">
            <button type="button" class="blueprint-chip-btn" id="bpChipExplorer">4-Regime Simulator</button>
            <button type="button" class="blueprint-chip-btn" id="bpChipSummation">5s Summation</button>
            ${platesCount ? `<button type="button" class="blueprint-chip-btn" id="bpChipPlates">Plates (${platesCount})</button>` : ""}
          </div>
        </div>
      </div>
    </div>
  `;

  const launchExplorer = () => {
    const idx = htmlIdx >= 0 ? htmlIdx : 0;
    if (spotlight.publicFiles?.[idx]) openReader(spotlight, spotlight.publicFiles[idx], idx);
  };
  const launchEssay = () => {
    const idx = essayIdx >= 0 ? essayIdx : 0;
    if (spotlight.publicFiles?.[idx]) openReader(spotlight, spotlight.publicFiles[idx], idx);
  };

  el("bpRunBtn").addEventListener("click", launchExplorer);
  el("bpPlateClick").addEventListener("click", launchExplorer);
  el("bpChipExplorer").addEventListener("click", launchExplorer);
  el("bpReadBtn").addEventListener("click", launchEssay);
  el("bpDigestBtn").addEventListener("click", () => openDigest(spotlight.id));

  const sumIdx = (spotlight.publicFiles || []).findIndex((f) => f.label.includes("Summation"));
  el("bpChipSummation").addEventListener("click", () => {
    const idx = sumIdx >= 0 ? sumIdx : Math.max(0, essayIdx);
    if (spotlight.publicFiles?.[idx]) openReader(spotlight, spotlight.publicFiles[idx], idx);
  });

  if (el("bpChipPlates")) {
    el("bpChipPlates").addEventListener("click", () => openPlatesGallery(spotlight));
  }
}

function pickInitialQuestions(visible) {
  const preferred = ["OG-023", "OG-022", "OG-005"];
  const picked = preferred.filter((id) => visible.some((e) => e.id === id));
  if (picked.length === 3) return picked;
  return visible.slice(0, 3).map((e) => e.id);
}

function renderQuestionStrip() {
  const container = el("questionStrip");
  if (!container) return;
  const visible = getVisibleEntries();
  if (!state.questionIds.length) {
    state.questionIds = pickInitialQuestions(visible);
  }
  const items = state.questionIds
    .map((id) => visible.find((e) => e.id === id))
    .filter(Boolean);

  container.innerHTML = items
    .map(
      (entry) => `
      <button type="button" class="strip-card" data-open-digest="${escapeHtml(entry.id)}">
        ${renderPlateOrSpecimen(entry)}
        <h3 class="strip-question-title">${escapeHtml(entry.shortQuestion || entry.question)}</h3>
        <p class="strip-question-sub">${escapeHtml(entry.title)}</p>
      </button>
    `
    )
    .join("");

  container.querySelectorAll("[data-open-digest]").forEach((btn) => {
    btn.addEventListener("click", () => openDigest(btn.dataset.openDigest));
  });
}

function shuffleQuestions() {
  const visible = getVisibleEntries();
  if (visible.length <= 3) return;
  const prev = new Set(state.questionIds);
  const candidates = visible.filter((e) => !prev.has(e.id));
  const pool = candidates.length >= 3 ? [...candidates] : [...visible];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  // Prefer illustrated entries when shuffling for visual punch
  pool.sort((a, b) => (b.coverPlate ? 1 : 0) - (a.coverPlate ? 1 : 0) + (Math.random() - 0.5));
  state.questionIds = pool.slice(0, 3).map((e) => e.id);
  renderQuestionStrip();
}

function renderArchiveStrip() {
  const container = el("archiveStrip");
  if (!container) return;
  const visible = getVisibleEntries();
  const preferred = ["OG-002", "OG-016", "OG-007"];
  const items = preferred
    .map((id) => visible.find((e) => e.id === id))
    .filter(Boolean);
  const list = items.length === 3 ? items : visible.slice(0, 3);

  container.innerHTML = list
    .map((entry) => {
      const papers = (entry.publicFiles || []).length;
      const kicker = (entry.format || "RESEARCH PAPER").toUpperCase();
      return `
        <button type="button" class="strip-card" data-open-digest="${escapeHtml(entry.id)}">
          ${renderPlateOrSpecimen(entry)}
          <div class="kicker-vermilion">${escapeHtml(kicker)}</div>
          <h3 class="strip-archive-title">${escapeHtml(entry.title)}</h3>
          <div class="strip-archive-meta">${escapeHtml(entry.id)} · ${papers} open ${papers === 1 ? "paper" : "papers"} · ${escapeHtml(entry.year)}</div>
        </button>
      `;
    })
    .join("");

  container.querySelectorAll("[data-open-digest]").forEach((btn) => {
    btn.addEventListener("click", () => openDigest(btn.dataset.openDigest));
  });
}

function renderHeroStats() {
  const statsEl = el("heroStats");
  if (!statsEl) return;
  const visible = getVisibleEntries();
  const visibleIds = new Set(visible.map((e) => e.id));
  const conns = getVisibleConnections(visibleIds);
  const openFiles = visible.reduce((sum, e) => sum + (e.publicFiles || []).length, 0);
  const platesTotal = visible.reduce((sum, e) => sum + (e.plates || []).length, 0);
  const streamsCount = (state.data.researchStreams || []).length;
  const dispatchesCount = (state.data.dispatches || []).length;

  statsEl.innerHTML = `
    <span><strong>${visible.length}</strong> ${state.includePrivate ? "suites in view" : "open research suites"}</span>
    <span>·</span>
    <span><strong>${openFiles}</strong> readable papers &amp; texts</span>
    ${dispatchesCount ? `<span>·</span><span><strong>${dispatchesCount}</strong> published dispatches (2023–2026)</span>` : ""}
    <span>·</span>
    <span><strong>${streamsCount}</strong> research streams</span>
    <span>·</span>
    <span><strong>${platesTotal}</strong> archival plates</span>
    <span>·</span>
    <span><strong>${conns.length}</strong> atlas arcs</span>
  `;
}

function renderExplore() {
  renderEditorialHero();
  renderBlueprintStage();
  renderQuestionStrip();
  renderArchiveStrip();
  renderHeroStats();
}

/* ================================================================
   VIEW 2: ARCHIVE (COMPLETE RESEARCH LAYOUT & ASSOCIATED PAPERS)
   ================================================================ */
function matchesFilters(entry) {
  if (state.mode !== "all" && entry.inquiryMode !== state.mode) return false;
  if (state.stage !== "all" && entry.stage !== state.stage) return false;
  if (state.format !== "all" && (entry.format || "Paper") !== state.format) return false;
  if (state.discipline !== "all" && !entry.disciplines.includes(state.discipline)) return false;

  const q = state.search.trim().toLowerCase();
  if (!q) return true;

  const modeMeta = state.data.inquiryModes[entry.inquiryMode];
  const haystack = [
    entry.id,
    entry.title,
    entry.subtitle,
    entry.format,
    entry.question,
    entry.shortQuestion || "",
    entry.summary,
    entry.grounding,
    entry.standing,
    ...(entry.motifs || []),
    ...(entry.disciplines || []),
    ...(entry.tags || []),
    ...(entry.furtherStudy || []),
    ...((entry.publicFiles || []).map((f) => `${f.label} ${f.note || ""}`)),
    modeMeta?.label || ""
  ]
    .join(" ")
    .toLowerCase();

  return q.split(/\s+/).every((term) => haystack.includes(term));
}

function renderFilters() {
  const { inquiryModes, disciplines, stages } = state.data;

  const pillsContainer = el("modeFilterPills");
  if (pillsContainer) {
    const allActive = state.mode === "all" ? "is-active" : "";
    pillsContainer.innerHTML = [
      `<button class="mode-pill ${allActive}" data-mode="all" type="button">All Inquiry Modes</button>`,
      ...Object.values(inquiryModes).map((m) => {
        const active = state.mode === m.id ? "is-active" : "";
        return `
          <button class="mode-pill ${active}" data-mode="${m.id}" type="button">
            <span class="mode-dot" style="background:${m.color}"></span>
            ${escapeHtml(m.shortLabel)}
          </button>
        `;
      })
    ].join("");

    pillsContainer.querySelectorAll(".mode-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.mode;
        renderFilters();
        renderArchive();
      });
    });
  }

  const discSelect = el("disciplineSelect");
  if (discSelect && discSelect.options.length <= 1) {
    disciplines.forEach((d) => {
      const opt = document.createElement("option");
      opt.value = d;
      opt.textContent = d;
      discSelect.appendChild(opt);
    });
  }
  if (discSelect) discSelect.value = state.discipline;

  const stageSelect = el("stageSelect");
  if (stageSelect && stageSelect.options.length <= 1) {
    Object.values(stages).forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.id;
      opt.textContent = s.label;
      stageSelect.appendChild(opt);
    });
  }
  if (stageSelect) stageSelect.value = state.stage;

  const formatSelect = el("formatSelect");
  if (formatSelect && formatSelect.options.length <= 1) {
    const formats = Array.from(
      new Set(state.data.entries.map((e) => e.format).filter(Boolean))
    ).sort();
    formats.forEach((f) => {
      const opt = document.createElement("option");
      opt.value = f;
      opt.textContent = f;
      formatSelect.appendChild(opt);
    });
  }
  if (formatSelect) formatSelect.value = state.format;
}

function renderArchive() {
  const container = el("researchStreamsContainer");
  const jumpBar = el("streamJumpBar");
  const empty = el("emptyState");
  if (!container || !jumpBar) return;

  const visible = getVisibleEntries();
  const filtered = visible.filter(matchesFilters);

  const hasActiveFilters =
    state.search.trim() !== "" ||
    state.mode !== "all" ||
    state.discipline !== "all" ||
    state.stage !== "all" ||
    state.format !== "all";

  const filteredPapers = filtered.reduce((s, e) => s + (e.publicFiles || []).length, 0);
  el("resetFiltersBtn").hidden = !hasActiveFilters;
  el("resultsCount").textContent =
    filtered.length === visible.length
      ? `${visible.length} suites · ${filteredPapers} associated papers`
      : `Showing ${filtered.length} of ${visible.length} suites (${filteredPapers} papers)`;

  const streams = [...(state.data.researchStreams || [])].sort(
    (a, b) => (a.order || 99) - (b.order || 99)
  );
  const byStream = new Map(streams.map((s) => [s.id, []]));
  const ungrouped = [];

  filtered.forEach((entry) => {
    if (entry.stream && byStream.has(entry.stream)) {
      byStream.get(entry.stream).push(entry);
    } else {
      ungrouped.push(entry);
    }
  });

  if (ungrouped.length) {
    streams.push({
      id: "other",
      title: "Additional Works",
      subtitle: "Other open research works in the commons.",
      order: 99
    });
    byStream.set("other", ungrouped);
  }

  const activeStreams = streams.filter((s) => (byStream.get(s.id) || []).length > 0);

  jumpBar.innerHTML = activeStreams
    .map((s) => {
      const list = byStream.get(s.id) || [];
      const paperTotal = list.reduce((sum, e) => sum + (e.publicFiles || []).length, 0);
      return `
        <button type="button" class="stream-jump-pill" data-stream-target="stream-${escapeHtml(s.id)}">
          <span>${escapeHtml(s.title)}</span>
          <span class="stream-jump-count">${list.length} · ${paperTotal}</span>
        </button>
      `;
    })
    .join("");

  jumpBar.querySelectorAll("[data-stream-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.streamTarget);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  if (!activeStreams.length) {
    container.innerHTML = "";
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  container.innerHTML = activeStreams
    .map((stream) => {
      const entries = byStream.get(stream.id) || [];
      const totalPapers = entries.reduce((sum, e) => sum + (e.publicFiles || []).length, 0);
      return `
        <section class="stream-block" id="stream-${escapeHtml(stream.id)}">
          <div class="stream-block-head">
            <div>
              <h2 class="stream-title">${escapeHtml(stream.title)}</h2>
              <p class="stream-subtitle">${escapeHtml(stream.subtitle || "")}</p>
            </div>
            <div class="stream-stats-pill">${entries.length} ${entries.length === 1 ? "suite" : "suites"} · ${totalPapers} ${totalPapers === 1 ? "paper" : "papers"}</div>
          </div>

          <div class="stream-entries">
            ${entries
              .map((entry) => {
                const mode = state.data.inquiryModes[entry.inquiryMode];
                const stage = state.data.stages[entry.stage];
                const files = entry.publicFiles || [];
                const platesCount = (entry.plates || []).length;
                const mediaInfo = getVettedMediaSummary(entry);
                const mediaBadge =
                  mediaInfo.vettedCount > 0
                    ? `<span class="media-vetted-badge">${mediaInfo.vettedCount} vetted study media</span>`
                    : state.data._localDev && mediaInfo.pendingCount > 0
                    ? `<span class="media-pending-badge">${mediaInfo.pendingCount} NotebookLM pending vet</span>`
                    : "";

                const headContent = `
                  <div>
                    <div class="card-badges">
                      <span class="id-tag">${escapeHtml(entry.id)} · ${escapeHtml(entry.year)}</span>
                      ${entry.format ? `<span class="format-badge">${escapeHtml(entry.format)}</span>` : ""}
                      <span class="mode-badge">
                        <span class="mode-dot" style="background:${mode.color}"></span>
                        ${escapeHtml(mode.shortLabel)}
                      </span>
                      <span class="stage-badge">${escapeHtml(stage.label)}</span>
                      ${entry.visibility === "private" ? `<span class="private-badge">Private Draft</span>` : ""}
                      ${mediaBadge}
                    </div>
                    <h3 class="layout-suite-title">${escapeHtml(entry.title)}</h3>
                    <p class="layout-suite-subtitle">${escapeHtml(entry.subtitle || "")}</p>
                    <p class="layout-suite-question">“${escapeHtml(entry.shortQuestion || entry.question)}”</p>
                  </div>
                `;

                return `
                  <article class="layout-suite-card" style="--mode-color:${mode.color};">
                    <div class="layout-suite-top">
                      ${
                        entry.coverPlate
                          ? `<div class="layout-suite-with-thumb">
                               <img class="layout-suite-thumb" src="${escapeHtml(entry.coverPlate)}" alt="${escapeHtml(entry.title)}" data-layout-plates="${escapeHtml(entry.id)}" loading="lazy" />
                               ${headContent}
                             </div>`
                          : headContent
                      }
                      <div class="layout-suite-actions">
                        <button type="button" class="btn btn-outline btn-sm" data-layout-digest="${escapeHtml(entry.id)}">2-Min Digest</button>
                        ${
                          platesCount > 0
                            ? `<button type="button" class="btn-link" style="font-size:13px;" data-layout-plates="${escapeHtml(entry.id)}">Plates (${platesCount})</button>`
                            : ""
                        }
                      </div>
                    </div>

                    ${
                      files.length
                        ? `
                      <div class="layout-papers-table">
                        ${files
                          .map(
                            (f, idx) => `
                          <div class="layout-paper-row">
                            <div class="layout-paper-main">
                              <span class="paper-kind-tag">${escapeHtml((f.kind || "md").toUpperCase())}</span>
                              <div>
                                <div class="layout-paper-title">${escapeHtml(f.label)}</div>
                                ${f.note ? `<div class="layout-paper-note">${escapeHtml(f.note)}</div>` : ""}
                              </div>
                            </div>
                            <div class="layout-paper-actions">
                              <button type="button" class="btn btn-ink btn-sm" data-layout-read="${escapeHtml(entry.id)}" data-file-idx="${idx}">Read</button>
                              <a class="btn btn-outline btn-sm" href="${escapeHtml(f.path)}" download>Download</a>
                            </div>
                          </div>
                        `
                          )
                          .join("")}
                      </div>
                    `
                        : `<p class="layout-empty-note">No public manuscript files attached yet (${escapeHtml(stage.label)}).</p>`
                    }
                  </article>
                `;
              })
              .join("")}
          </div>
        </section>
      `;
    })
    .join("");

  container.querySelectorAll("[data-layout-digest]").forEach((btn) => {
    btn.addEventListener("click", () => openDigest(btn.dataset.layoutDigest));
  });
  container.querySelectorAll("[data-layout-plates]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const entry = visible.find((e) => e.id === btn.dataset.layoutPlates);
      if (entry && entry.plates?.length) openPlatesGallery(entry);
    });
  });
  container.querySelectorAll("[data-layout-read]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const entry = visible.find((e) => e.id === btn.dataset.layoutRead);
      const idx = Number(btn.dataset.fileIdx || 0);
      if (entry && entry.publicFiles?.[idx]) {
        openReader(entry, entry.publicFiles[idx], idx);
      }
    });
  });
}

function setArchiveTab(tabName) {
  state.archiveTab = tabName === "dispatches" ? "dispatches" : "suites";
  const suitesPanel = el("archiveSuitesPanel");
  const dispPanel = el("archiveDispatchesPanel");
  if (suitesPanel) suitesPanel.hidden = state.archiveTab !== "suites";
  if (dispPanel) dispPanel.hidden = state.archiveTab !== "dispatches";

  document.querySelectorAll("[data-archive-tab]").forEach((btn) => {
    const active = btn.dataset.archiveTab === state.archiveTab;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });

  if (state.archiveTab === "dispatches") {
    renderDispatchesArchive();
  } else {
    renderFilters();
    renderArchive();
  }
}

function formatDispatchDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const mon = months[Number(m) - 1] || m;
  return `${mon} ${Number(d)}, ${y}`;
}

function renderDispatchesArchive() {
  const container = el("dispatchesContainer");
  const yearPills = el("dispatchYearPills");
  const themeSelect = el("dispatchThemeSelect");
  const countEl = el("dispatchResultsCount");
  const resetBtn = el("resetDispatchFiltersBtn");
  if (!container) return;

  const all = state.data.dispatches || [];
  const visibleMap = new Map(getVisibleEntries().map((e) => [e.id, e]));

  // Populate themes once
  if (themeSelect && themeSelect.options.length <= 1) {
    const themes = Array.from(new Set(all.map((d) => d.theme).filter(Boolean))).sort();
    themes.forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t;
      opt.textContent = t;
      themeSelect.appendChild(opt);
    });
  }
  if (themeSelect) themeSelect.value = state.dispatchTheme;

  // Render year pills
  if (yearPills) {
    const years = Array.from(new Set(all.map((d) => d.year).filter(Boolean))).sort().reverse();
    yearPills.innerHTML = [
      `<button type="button" class="mode-pill ${state.dispatchYear === "all" ? "is-active" : ""}" data-dispatch-year="all">All Years (${all.length})</button>`,
      ...years.map((yr) => {
        const n = all.filter((d) => d.year === yr).length;
        return `<button type="button" class="mode-pill ${state.dispatchYear === yr ? "is-active" : ""}" data-dispatch-year="${yr}">${yr} (${n})</button>`;
      })
    ].join("");
    yearPills.querySelectorAll("[data-dispatch-year]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.dispatchYear = btn.dataset.dispatchYear;
        renderDispatchesArchive();
      });
    });
  }

  const q = state.dispatchSearch.trim().toLowerCase();
  const filtered = all.filter((d) => {
    if (state.dispatchYear !== "all" && d.year !== state.dispatchYear) return false;
    if (state.dispatchTheme !== "all" && d.theme !== state.dispatchTheme) return false;
    if (!q) return true;
    const relTitles = (d.relatedEntries || [])
      .map((id) => visibleMap.get(id)?.title || id)
      .join(" ");
    const hay = `${d.title} ${d.subtitle || ""} ${d.theme || ""} ${d.date} ${relTitles}`.toLowerCase();
    return q.split(/\s+/).every((t) => hay.includes(t));
  });

  const hasFilters = q !== "" || state.dispatchYear !== "all" || state.dispatchTheme !== "all";
  if (resetBtn) resetBtn.hidden = !hasFilters;
  if (countEl) {
    countEl.textContent =
      filtered.length === all.length
        ? `${all.length} published essays on Medium`
        : `Showing ${filtered.length} of ${all.length} dispatches`;
  }

  if (!filtered.length) {
    container.innerHTML = `<div class="empty-state"><h3>No matching dispatches</h3><p>Try broadening your search or clearing a year/theme filter.</p></div>`;
    return;
  }

  const byYear = new Map();
  filtered.forEach((d) => {
    const list = byYear.get(d.year) || [];
    list.push(d);
    byYear.set(d.year, list);
  });
  const yearsSorted = Array.from(byYear.keys()).sort().reverse();

  container.innerHTML = yearsSorted
    .map((yr) => {
      const items = byYear.get(yr);
      return `
        <section class="dispatch-year-group">
          <div class="dispatch-year-head">
            <h2 class="dispatch-year-title">${escapeHtml(yr)}</h2>
            <span class="dispatch-year-count">${items.length} ${items.length === 1 ? "essay" : "essays"}</span>
          </div>
          <div class="dispatch-rows">
            ${items
              .map((d) => {
                const relBadges = (d.relatedEntries || [])
                  .map((id) => visibleMap.get(id))
                  .filter(Boolean)
                  .map(
                    (e) =>
                      `<button type="button" class="dispatch-suite-pill" data-dispatch-suite="${escapeHtml(e.id)}" title="Open ${escapeHtml(e.title)} digest">${escapeHtml(e.id)} · ${escapeHtml(e.title.split("(")[0].trim())}</button>`
                  )
                  .join("");
                return `
                  <article class="dispatch-row">
                    <span class="dispatch-date">${escapeHtml(formatDispatchDate(d.date))}</span>
                    <div>
                      <a class="dispatch-title" href="${escapeHtml(d.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(d.title)}</a>
                      ${d.subtitle ? `<p class="dispatch-sub">${escapeHtml(d.subtitle)}</p>` : ""}
                      <div class="dispatch-meta-row">
                        <span class="dispatch-theme-tag">${escapeHtml(d.theme)}</span>
                        ${relBadges}
                      </div>
                    </div>
                    <div>
                      <a class="btn btn-outline btn-sm" href="${escapeHtml(d.url)}" target="_blank" rel="noopener noreferrer">Read &#8599;</a>
                    </div>
                  </article>
                `;
              })
              .join("")}
          </div>
        </section>
      `;
    })
    .join("");

  container.querySelectorAll("[data-dispatch-suite]").forEach((btn) => {
    btn.addEventListener("click", () => openDigest(btn.dataset.dispatchSuite));
  });
}

/* ================================================================
   VIEW 3: IDEA ATLAS (DARK CELESTIAL BLUEPRINT CONNECTION MAP)
   ================================================================ */
function computeConstellationPositions(entries) {
  const groups = {
    "philosophical-ontological": { cx: 255, cy: 175, rx: 145, ry: 90 },
    "theological-formational": { cx: 665, cy: 175, rx: 130, ry: 85 },
    "systems-conceptual": { cx: 260, cy: 425, rx: 155, ry: 100 },
    "empirical-applied": { cx: 660, cy: 425, rx: 135, ry: 92 }
  };

  const buckets = new Map();
  entries.forEach((e) => {
    const list = buckets.get(e.inquiryMode) || [];
    list.push(e);
    buckets.set(e.inquiryMode, list);
  });

  const positions = new Map();
  for (const [modeId, list] of buckets.entries()) {
    const g = groups[modeId] || { cx: 460, cy: 300, rx: 180, ry: 120 };
    const n = list.length;
    list.forEach((entry, idx) => {
      if (n === 1) {
        positions.set(entry.id, { x: g.cx, y: g.cy });
      } else {
        const angle = (Math.PI * 2 * idx) / n - Math.PI / 2;
        positions.set(entry.id, {
          x: Math.round(g.cx + Math.cos(angle) * g.rx),
          y: Math.round(g.cy + Math.sin(angle) * g.ry)
        });
      }
    });
  }
  return positions;
}

function truncateLabel(title, max = 23) {
  return title.length > max ? title.slice(0, max - 1).trimEnd() + "…" : title;
}

function renderMapModePills() {
  const container = el("mapModeFilterPills");
  if (!container) return;
  const allActive = state.mapMode === "all" ? "is-active" : "";
  container.innerHTML = [
    `<button class="mode-pill ${allActive}" data-map-mode="all" type="button">All Inquiry Modes</button>`,
    ...Object.values(state.data.inquiryModes).map((m) => {
      const active = state.mapMode === m.id ? "is-active" : "";
      return `
        <button class="mode-pill ${active}" data-map-mode="${m.id}" type="button">
          <span class="mode-dot" style="background:${m.color}"></span>
          ${escapeHtml(m.shortLabel)}
        </button>
      `;
    })
  ].join("");
  container.querySelectorAll("[data-map-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mapMode = btn.dataset.mapMode;
      renderConnectionMap();
    });
  });
}

function renderConnectionMap() {
  renderMapModePills();
  const entries = getVisibleEntries();
  const visibleIds = new Set(entries.map((e) => e.id));
  const allConns = getVisibleConnections(visibleIds);
  const conns =
    state.edgeType === "all"
      ? allConns
      : allConns.filter((c) => c.type === state.edgeType);

  const modeMatches = new Set(
    entries
      .filter((e) => state.mapMode === "all" || e.inquiryMode === state.mapMode)
      .map((e) => e.id)
  );

  if (state.selectedNodeId && !visibleIds.has(state.selectedNodeId)) {
    state.selectedNodeId = null;
  }

  el("clearMapSelectionBtn").hidden = !state.selectedNodeId;

  const positions = computeConstellationPositions(entries);
  const entryMap = new Map(entries.map((e) => [e.id, e]));

  const neighborSet = new Set();
  if (state.selectedNodeId) {
    neighborSet.add(state.selectedNodeId);
    conns.forEach((c) => {
      if (c.from === state.selectedNodeId) neighborSet.add(c.to);
      if (c.to === state.selectedNodeId) neighborSet.add(c.from);
    });
  }

  const quadrantLabels = [
    { x: 255, y: 36, text: "PHILOSOPHICAL & ONTOLOGICAL", color: "#9db0dc" },
    { x: 665, y: 36, text: "THEOLOGICAL & FORMATIONAL", color: "#df9b9b" },
    { x: 260, y: 580, text: "SYSTEMS & CONCEPTUAL", color: "#e0c27d" },
    { x: 660, y: 580, text: "EMPIRICAL & APPLIED", color: "#7cc8b8" }
  ];

  const atlasColors = {
    "philosophical-ontological": "#8fa5dc",
    "theological-formational": "#d98b8b",
    "systems-conceptual": "#dfba6d",
    "empirical-applied": "#6fc2b1"
  };

  const svgParts = [];

  // Celestial blueprint coordinate rings & crosshairs
  svgParts.push(`
    <g opacity="0.32">
      <line x1="460" y1="22" x2="460" y2="578" stroke="#6aa0b0" stroke-dasharray="2 6" />
      <line x1="30" y1="300" x2="890" y2="300" stroke="#6aa0b0" stroke-dasharray="2 6" />
      <circle cx="460" cy="300" r="120" fill="none" stroke="#d9b466" stroke-width="0.7" stroke-dasharray="2 4" />
      <circle cx="460" cy="300" r="215" fill="none" stroke="#6aa0b0" stroke-width="0.8" />
    </g>
  `);

  quadrantLabels.forEach((q) => {
    svgParts.push(
      `<text x="${q.x}" y="${q.y}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="500" letter-spacing="2" fill="${q.color}" opacity="0.82">${q.text}</text>`
    );
  });

  // Edges
  conns.forEach((c, idx) => {
    const p1 = positions.get(c.from);
    const p2 = positions.get(c.to);
    if (!p1 || !p2) return;

    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2;
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const cx = mx - dy * 0.08;
    const cy = my + dx * 0.08;

    const isFocused =
      (!state.selectedNodeId ||
        c.from === state.selectedNodeId ||
        c.to === state.selectedNodeId) &&
      (state.mapMode === "all" || modeMatches.has(c.from) || modeMatches.has(c.to));

    const stroke = c.type === "interdisciplinary" ? "#d9b466" : "#7eb7ca";
    const dash = c.type === "intradisciplinary" ? 'stroke-dasharray="5 4"' : "";
    const opacity = isFocused ? (state.selectedNodeId ? 0.95 : 0.48) : 0.1;
    const width = isFocused && state.selectedNodeId ? 2.2 : 1.35;

    svgParts.push(`
      <path
        class="map-edge"
        data-edge-idx="${idx}"
        d="M ${p1.x} ${p1.y} Q ${cx} ${cy} ${p2.x} ${p2.y}"
        fill="none"
        stroke="${stroke}"
        stroke-width="${width}"
        ${dash}
        opacity="${opacity}"
        style="cursor:pointer; transition: opacity 0.16s ease;"
      />
    `);
  });

  // Constellation Nodes
  entries.forEach((entry) => {
    const p = positions.get(entry.id);
    if (!p) return;
    const nodeColor = atlasColors[entry.inquiryMode] || "#dfba6d";
    const isSelected = state.selectedNodeId === entry.id;
    const isDimmed =
      (state.selectedNodeId && !neighborSet.has(entry.id)) ||
      (state.mapMode !== "all" && !modeMatches.has(entry.id) && !neighborSet.has(entry.id));
    const r = isSelected ? 12 : 8.5;

    svgParts.push(`
      <g
        class="map-node"
        data-node-id="${escapeHtml(entry.id)}"
        transform="translate(${p.x}, ${p.y})"
        opacity="${isDimmed ? 0.2 : 1}"
        style="cursor:pointer; transition: opacity 0.16s ease;"
      >
        <circle r="${isSelected ? 22 : 15}" fill="${nodeColor}" opacity="${isSelected ? 0.22 : 0.09}"></circle>
        ${
          isSelected
            ? `<circle r="19" fill="none" stroke="#f5e6c0" stroke-width="1.2" stroke-dasharray="2 3"></circle>`
            : ""
        }
        <circle
          r="${r}"
          fill="${entry.visibility === "private" ? "#0a181d" : nodeColor}"
          stroke="#f5efe2"
          stroke-width="${entry.visibility === "private" ? 2 : 1.4}"
          ${entry.visibility === "private" ? 'stroke-dasharray="3 2"' : ""}
        ></circle>
        <text
          y="${r + 16}"
          text-anchor="middle"
          font-family="Newsreader, Georgia, serif"
          font-size="11.5"
          font-weight="${isSelected ? 600 : 400}"
          fill="#f3ede0"
          stroke="#0a181d"
          stroke-width="3.5"
          paint-order="stroke"
        >${escapeHtml(truncateLabel(entry.title, 22))}</text>
      </g>
    `);
  });

  const svg = el("constellationSvg");
  svg.innerHTML = svgParts.join("");

  el("mapLegend").innerHTML = [
    ...Object.values(state.data.inquiryModes).map(
      (m) => `
      <span class="legend-item">
        <span class="mode-dot" style="background:${atlasColors[m.id] || m.color}"></span>
        ${escapeHtml(m.shortLabel)}
      </span>
    `
    ),
    `<span class="legend-item"><span class="line-sample line-inter"></span>Interdisciplinary Bridge</span>`,
    `<span class="legend-item"><span class="line-sample line-intra"></span>Intradisciplinary Thread</span>`
  ].join("");

  svg.querySelectorAll(".map-node").forEach((node) => {
    node.addEventListener("click", () => {
      const id = node.dataset.nodeId;
      state.selectedNodeId = state.selectedNodeId === id ? null : id;
      renderConnectionMap();
    });
    node.addEventListener("dblclick", () => openDigest(node.dataset.nodeId));
  });

  const tooltip = el("edgeTooltip");
  svg.querySelectorAll(".map-edge").forEach((edgeEl) => {
    const conn = conns[Number(edgeEl.dataset.edgeIdx)];
    const fromEntry = entryMap.get(conn.from);
    const toEntry = entryMap.get(conn.to);
    edgeEl.addEventListener("mouseenter", () => {
      const kindLabel =
        conn.type === "interdisciplinary" ? "Interdisciplinary Bridge" : "Intradisciplinary Thread";
      tooltip.innerHTML = `<strong>${kindLabel}:</strong> ${escapeHtml(fromEntry.title)} ↔ ${escapeHtml(toEntry.title)}<br/>${escapeHtml(conn.note)}`;
      tooltip.hidden = false;
    });
    edgeEl.addEventListener("mouseleave", () => {
      tooltip.hidden = true;
    });
  });

  renderMapInspector(entries, allConns);
}

function renderMapInspector(entries, allConns) {
  const panel = el("mapInspector");
  if (!state.selectedNodeId) {
    const interCount = allConns.filter((c) => c.type === "interdisciplinary").length;
    const intraCount = allConns.filter((c) => c.type === "intradisciplinary").length;
    panel.innerHTML = `
      <div class="inspector-placeholder">
        <div class="kicker-vermilion">ATLAS INSPECTOR</div>
        <h3>Select a constellation node</h3>
        <p class="inspector-summary">Click any node in the celestial chart to trace its <strong>interdisciplinary bridges</strong> (solid gold) and <strong>intradisciplinary threads</strong> (dashed steel-teal).</p>
        <div class="inspector-stats">
          <div class="stat-tile"><div class="stat-value">${entries.length}</div><div class="stat-label">Works in Atlas</div></div>
          <div class="stat-tile"><div class="stat-value">${allConns.length}</div><div class="stat-label">Mapped Arcs</div></div>
          <div class="stat-tile"><div class="stat-value">${interCount}</div><div class="stat-label">Cross-Field Bridges</div></div>
          <div class="stat-tile"><div class="stat-value">${intraCount}</div><div class="stat-label">Intra-Field Threads</div></div>
        </div>
      </div>
    `;
    return;
  }

  const entry = entries.find((e) => e.id === state.selectedNodeId);
  if (!entry) return;
  const mode = state.data.inquiryModes[entry.inquiryMode];
  const stage = state.data.stages[entry.stage];
  const conns = getConnectionsForEntry(entry.id).filter(
    (c) => state.edgeType === "all" || c.type === state.edgeType
  );

  panel.innerHTML = `
    <div class="card-badges">
      <span class="id-tag">${escapeHtml(entry.id)}</span>
      <span class="mode-badge"><span class="mode-dot" style="background:${mode.color}"></span>${escapeHtml(mode.shortLabel)}</span>
      <span class="stage-badge">${escapeHtml(stage.label)}</span>
    </div>
    <h3 class="inspector-title">${escapeHtml(entry.title)}</h3>
    <p class="inspector-summary">${escapeHtml(entry.summary)}</p>
    <button class="btn btn-ink btn-sm" id="inspectorOpenDigest" type="button">Open 2-Minute Digest &amp; Papers</button>
    <div class="inspector-connections">
      ${
        conns.length
          ? conns
              .map(
                (c) => `
          <button type="button" class="conn-card" data-focus-node="${escapeHtml(c.other.id)}">
            <div class="conn-card-head">
              <span class="conn-target">${escapeHtml(c.other.title)}</span>
              <span class="conn-kind ${c.type === "interdisciplinary" ? "inter" : "intra"}">
                ${c.type === "interdisciplinary" ? "Inter" : "Intra"}
              </span>
            </div>
            <p class="conn-note">${escapeHtml(c.note)}</p>
          </button>
        `
              )
              .join("")
          : `<p class="inspector-summary">No connections in this filter view.</p>`
      }
    </div>
  `;

  el("inspectorOpenDigest").addEventListener("click", () => openDigest(entry.id));
  panel.querySelectorAll("[data-focus-node]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedNodeId = btn.dataset.focusNode;
      renderConnectionMap();
    });
  });
}

/* ================================================================
   VIEW 4: READING PATHS
   ================================================================ */
function renderReadingPaths() {
  const container = el("readingPathsContainer");
  if (!container) return;
  const visible = getVisibleEntries();
  const byId = new Map(visible.map((e) => [e.id, e]));
  const paths = state.data.readingPaths || [];

  container.innerHTML = paths
    .map(
      (p) => `
      <article class="path-card">
        <div class="path-card-head">
          <span class="path-num">PATH ${escapeHtml(p.number)}</span>
          <span class="path-time">${escapeHtml(p.readTime || "")}</span>
        </div>
        <h2 class="path-title">${escapeHtml(p.title)}</h2>
        <p class="path-subtitle">${escapeHtml(p.subtitle)}</p>
        <ol class="path-steps-list">
          ${(p.steps || [])
            .map((step, i) => {
              const entry = byId.get(step.entryId);
              if (!entry) return "";
              const fileObj = entry.publicFiles?.[step.fileIndex || 0];
              return `
                <li class="path-step-item">
                  <span class="path-step-idx">${String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <div class="path-step-title">${escapeHtml(entry.title)}</div>
                    <div class="path-step-why">${escapeHtml(step.why)}</div>
                  </div>
                  <button type="button" class="btn btn-outline btn-sm" data-path-read="${escapeHtml(entry.id)}" data-file-idx="${step.fileIndex || 0}">
                    ${fileObj ? "Read &#8599;" : "Digest"}
                  </button>
                </li>
              `;
            })
            .join("")}
        </ol>
      </article>
    `
    )
    .join("");

  container.querySelectorAll("[data-path-read]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const entry = byId.get(btn.dataset.pathRead);
      const idx = Number(btn.dataset.fileIdx || 0);
      if (entry?.publicFiles?.[idx]) openReader(entry, entry.publicFiles[idx], idx);
      else if (entry) openDigest(entry.id);
    });
  });
}

/* ================================================================
   VIEW 5: ABOUT (ETHOS & GROUNDING)
   ================================================================ */
function renderEthos() {
  const { ethos, meta, inquiryModes } = state.data;
  el("ethosContainer").innerHTML = `
    <div class="ethos-hero">
      <div class="kicker-vermilion">PHILOSOPHICAL &amp; ETHICAL GROUNDING</div>
      <h2 id="ethos-heading">${escapeHtml(ethos.headline)}</h2>
      <p>${escapeHtml(ethos.lead)}</p>
      <blockquote class="north-star-quote">
        <span>Overarching Question</span>
        “${escapeHtml(meta.northStarQuestion)}”
      </blockquote>
    </div>

    <div class="pillars-grid">
      ${ethos.pillars
        .map(
          (p) => `
        <article class="pillar-card">
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.body)}</p>
        </article>
      `
        )
        .join("")}
    </div>

    <div class="modes-guide">
      <h3>Four Native Modes of Inquiry</h3>
      <p>Philosophical, theological, ontological, conceptual, and empirical works each carry their own rigor and structure — none is forced into another's template.</p>
      <div class="modes-cards">
        ${Object.values(inquiryModes)
          .map(
            (m) => `
          <div class="mode-guide-card" style="--mode-color:${m.color};">
            <h4>${escapeHtml(m.label)}</h4>
            <p>${escapeHtml(m.description)}</p>
          </div>
        `
          )
          .join("")}
      </div>
    </div>

    <div class="invitation-band">
      <div>
        <h3>${escapeHtml(ethos.invitation.title)}</h3>
        <p>${escapeHtml(ethos.invitation.body)}</p>
      </div>
      <button class="btn btn-vermilion" id="ethosArchiveBtn" type="button">Browse the Open Archive &rarr;</button>
    </div>
  `;

  el("ethosArchiveBtn").addEventListener("click", () => switchView("archive"));
}

/* ================================================================
   SEARCH OVERLAY & PLATES GALLERY LIGHTBOX
   ================================================================ */
function openSearchOverlay() {
  el("searchBackdrop").hidden = false;
  document.body.style.overflow = "hidden";
  const input = el("overlaySearchInput");
  input.value = "";
  renderOverlaySearchResults("");
  setTimeout(() => input.focus(), 20);
}

function closeSearchOverlay() {
  el("searchBackdrop").hidden = true;
  if (el("digestBackdrop").hidden && el("readerBackdrop").hidden && el("platesBackdrop").hidden) {
    document.body.style.overflow = "";
  }
}

function renderOverlaySearchResults(query) {
  const out = el("overlaySearchResults");
  const q = query.trim().toLowerCase();
  const visible = getVisibleEntries();

  const matches = !q
    ? visible.slice(0, 8)
    : visible.filter((e) => {
        const hay = [
          e.id,
          e.title,
          e.subtitle,
          e.question,
          e.shortQuestion || "",
          e.summary,
          ...(e.motifs || []),
          ...(e.tags || []),
          ...((e.publicFiles || []).map((f) => `${f.label} ${f.note || ""}`))
        ]
          .join(" ")
          .toLowerCase();
        return q.split(/\s+/).every((t) => hay.includes(t));
      });

  const dispMatches = !q
    ? []
    : (state.data.dispatches || []).filter((d) => {
        const hay = `${d.title} ${d.subtitle || ""} ${d.theme || ""} ${d.year}`.toLowerCase();
        return q.split(/\s+/).every((t) => hay.includes(t));
      });

  if (!matches.length && !dispMatches.length) {
    out.innerHTML = `<p style="padding:18px 4px; color:var(--ink-soft);">No entries or dispatches match “${escapeHtml(query)}”.</p>`;
    return;
  }

  const suiteHtml = matches
    .slice(0, 10)
    .map(
      (e) => `
      <button type="button" class="search-hit-row" data-search-open="${escapeHtml(e.id)}">
        <div>
          <div class="search-hit-title">${escapeHtml(e.title)}</div>
          <div class="search-hit-sub">${escapeHtml(e.shortQuestion || e.subtitle || "")}</div>
        </div>
        <span class="id-tag">${escapeHtml(e.id)} · ${(e.publicFiles || []).length} texts</span>
      </button>
    `
    )
    .join("");

  const dispHtml = dispMatches.length
    ? `
      <div class="kicker-vermilion" style="padding:14px 4px 6px;">PUBLISHED DISPATCHES · MEDIUM (${dispMatches.length})</div>
      ${dispMatches
        .slice(0, 8)
        .map(
          (d) => `
        <a class="search-hit-row" href="${escapeHtml(d.url)}" target="_blank" rel="noopener noreferrer">
          <div>
            <div class="search-hit-title" style="font-size:19px;">${escapeHtml(d.title)}</div>
            <div class="search-hit-sub">${escapeHtml(d.subtitle || d.theme)}</div>
          </div>
          <span class="id-tag">${escapeHtml(d.year)} · Medium &#8599;</span>
        </a>
      `
        )
        .join("")}
    `
    : "";

  out.innerHTML = suiteHtml + dispHtml;

  out.querySelectorAll("[data-search-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeSearchOverlay();
      openDigest(btn.dataset.searchOpen);
    });
  });
}

function openPlatesGallery(entry) {
  const plates = entry.plates || [];
  if (!plates.length) return;
  el("platesModalTitle").textContent = `${entry.title} — ${plates.length} ${plates.length === 1 ? "Plate" : "Plates"}`;
  el("platesModalBody").innerHTML = plates
    .map(
      (pl) => `
      <figure class="plate-gallery-figure">
        <img src="${escapeHtml(pl.src)}" alt="${escapeHtml(pl.caption || entry.title)}" loading="lazy" />
        <figcaption><strong>${escapeHtml(pl.fig || "Plate")}</strong>${escapeHtml(pl.caption || "")}</figcaption>
      </figure>
    `
    )
    .join("");
  el("platesBackdrop").hidden = false;
  document.body.style.overflow = "hidden";
}

function closePlatesGallery() {
  el("platesBackdrop").hidden = true;
  if (el("digestBackdrop").hidden && el("readerBackdrop").hidden && el("searchBackdrop").hidden) {
    document.body.style.overflow = "";
  }
}

/* ================================================================
   DIGEST DRAWER & NOTEBOOKLM VETTING QUEUE
   ================================================================ */
function openDigest(entryId) {
  const visible = getVisibleEntries();
  const entry = visible.find((e) => e.id === entryId);
  if (!entry) return;

  state.activeDigestId = entry.id;
  const mode = state.data.inquiryModes[entry.inquiryMode];
  const stage = state.data.stages[entry.stage];
  const conns = getConnectionsForEntry(entry.id);
  const inter = conns.filter((c) => c.type === "interdisciplinary");
  const intra = conns.filter((c) => c.type === "intradisciplinary");
  const mediaInfo = getVettedMediaSummary(entry);
  const platesCount = (entry.plates || []).length;

  el("digestTopMeta").innerHTML = `
    <span class="id-tag">${escapeHtml(entry.id)} · ${escapeHtml(entry.year)}</span>
    ${entry.branch ? `<span class="format-badge">${escapeHtml(entry.branch)}</span>` : ""}
    ${entry.format ? `<span class="format-badge">${escapeHtml(entry.format)}</span>` : ""}
    <span class="mode-badge"><span class="mode-dot" style="background:${mode.color}"></span>${escapeHtml(mode.shortLabel)}</span>
    <span class="stage-badge">${escapeHtml(stage.label)}</span>
    ${
      state.data._localDev
        ? `<button type="button" class="btn btn-xs ${entry.visibility === "public" ? "btn-ink" : "btn-outline"}" id="digestToggleVisibilityBtn" title="Click to toggle whether this work ships in public builds (auto-saves to data/commons.json)">${entry.visibility === "public" ? "Public ✓ (Click to Privatize)" : "Private Draft (Click to Publish)"}</button>`
        : (entry.visibility === "private" ? `<span class="private-badge">Private Draft</span>` : "")
    }
  `;

  const renderConnGroup = (title, items, kindClass, kindLabel) => {
    if (!items.length) return "";
    return `
      <div class="digest-section">
        <h3>${title}</h3>
        <div class="inspector-connections" style="margin-top:8px;">
          ${items
            .map(
              (c) => `
            <button type="button" class="conn-card" data-jump-entry="${escapeHtml(c.other.id)}">
              <div class="conn-card-head">
                <span class="conn-target">${escapeHtml(c.other.id)} · ${escapeHtml(c.other.title)}</span>
                <span class="conn-kind ${kindClass}">${kindLabel}</span>
              </div>
              <p class="conn-note">${escapeHtml(c.note)}</p>
            </button>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  };

  const vettedMediaHtml = mediaInfo.vettedItems.length
    ? `
      <div class="digest-section">
        <h3>Vetted Further Study Media &amp; Notebook Companions</h3>
        <div class="open-files-list">
          ${mediaInfo.vettedItems
            .map((item, idx) => {
              const typeLabel = MEDIA_TYPE_LABELS[item.type] || item.type;
              const actionBtn = item.path
                ? `<button type="button" class="btn btn-ink btn-sm" data-open-media="${idx}">Open</button>
                   <a class="btn btn-outline btn-sm" href="${escapeHtml(item.path)}" download>Download</a>`
                : `<a class="btn btn-ink btn-sm" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">Open in NotebookLM &#8599;</a>`;
              return `
                <div class="open-file-card">
                  <div class="open-file-info">
                    <span class="open-file-title">${escapeHtml(item.title)}</span>
                    <span class="open-file-meta"><span class="media-type-chip">${escapeHtml(typeLabel)}</span>${item.note ? ` · ${escapeHtml(item.note)}` : ""}</span>
                  </div>
                  <div class="open-file-actions">${actionBtn}</div>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    `
    : "";

  const localVettingHtml =
    state.data._localDev && mediaInfo.notebooks.length
      ? `
      <div class="digest-section vetting-panel">
        <div class="vetting-panel-head">
          <div>
            <h3 style="border:0; padding:0; margin-bottom:4px;">NotebookLM Study Media — Local Vetting Queue</h3>
            <p class="private-sources-note">Local personal mode only. Unvetted notebooks &amp; Studio artifacts are stripped automatically from public builds until marked vetted.</p>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="digestDownloadCommonsBtn">Save commons.json</button>
        </div>
        <div class="vetting-notebooks">
          ${mediaInfo.notebooks
            .map(
              (nb, nbIdx) => `
            <div class="vetting-notebook-card">
              <div class="vetting-notebook-head">
                <div>
                  <a class="vetting-nb-title" href="${escapeHtml(nb.notebookUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(nb.notebookTitle)} &#8599;</a>
                  <div class="open-file-meta">
                    Share: <strong>${nb.isPublicShare ? "Public link ON" : "Restricted"}</strong> · Status: <strong>${nb.vetted ? "Vetted" : "Pending vetting"}</strong>
                  </div>
                </div>
                <div class="vetting-actions">
                  <button type="button" class="btn btn-xs ${nb.isPublicShare ? "btn-ink" : "btn-outline"}" data-toggle-nb-share="${nbIdx}">${nb.isPublicShare ? "Public Share: ON" : "Public Share: OFF"}</button>
                  <button type="button" class="btn btn-xs ${nb.vetted ? "btn-ink" : "btn-outline"}" data-toggle-nb-vet="${nbIdx}">${nb.vetted ? "Vetted ✓" : "Mark Vetted"}</button>
                </div>
              </div>
              ${
                nb.artifacts?.length
                  ? `
                <div class="vetting-artifacts-list">
                  ${nb.artifacts
                    .map(
                      (art, artIdx) => `
                    <div class="vetting-artifact-row">
                      <div>
                        <span class="media-type-chip">${escapeHtml(MEDIA_TYPE_LABELS[art.type] || art.type)}</span>
                        <span class="vetting-art-title">${escapeHtml(art.title)}</span>
                        ${art.sizeBytes ? `<span class="open-file-meta"> · ${(art.sizeBytes / 1048576).toFixed(1)} MB${art.needsR2 ? " · R2" : ""}</span>` : ""}
                      </div>
                      <div style="display:flex; gap:6px; align-items:center; flex-shrink:0;">
                        ${art.publicPath ? `<button type="button" class="btn btn-xs btn-outline" data-preview-art="${nbIdx}:${artIdx}">Preview</button>` : ""}
                        <button type="button" class="btn btn-xs ${art.vetted ? "btn-ink" : "btn-outline"}" data-toggle-art-vet="${nbIdx}:${artIdx}">
                          ${art.vetted ? "Vetted ✓" : "Pending Vet"}
                        </button>
                      </div>
                    </div>
                  `
                    )
                    .join("")}
                </div>
              `
                  : `<p class="private-sources-note" style="margin-top:8px;">No Studio artifacts generated yet.</p>`
              }
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `
      : "";

  const relatedDispatches = (state.data.dispatches || []).filter((d) =>
    (d.relatedEntries || []).includes(entry.id)
  );
  const dispatchesHtml = relatedDispatches.length
    ? `
      <div class="digest-section">
        <h3>Published Dispatches &amp; Lineage on Medium (${relatedDispatches.length})</h3>
        <div class="open-files-list">
          ${relatedDispatches
            .map(
              (d) => `
            <div class="open-file-card">
              <div class="open-file-info">
                <span class="open-file-title">${escapeHtml(d.title)}</span>
                <span class="open-file-meta">${escapeHtml(formatDispatchDate(d.date))} · ${escapeHtml(d.theme)}</span>
              </div>
              <div class="open-file-actions">
                <a class="btn btn-outline btn-sm" href="${escapeHtml(d.url)}" target="_blank" rel="noopener noreferrer">Read &#8599;</a>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `
    : "";

  el("digestBody").innerHTML = `
    ${
      entry.coverPlate
        ? `<figure class="digest-cover-plate">
             <img src="${escapeHtml(entry.coverPlate)}" alt="${escapeHtml(entry.title)}" />
           </figure>`
        : ""
    }

    <h2 id="digestTitle" class="digest-title">${escapeHtml(entry.title)}</h2>
    <p class="digest-subtitle">${escapeHtml(entry.subtitle || "")}</p>

    <div class="digest-question-box">
      <div class="digest-kicker">Central Question</div>
      <p class="digest-question-text">${escapeHtml(entry.question)}</p>
    </div>

    ${
      platesCount > 0
        ? `<div style="margin-bottom:20px;"><button type="button" class="btn btn-outline btn-sm" id="digestPlatesBtn">Inspect Visual Concept Plates (${platesCount})</button></div>`
        : ""
    }

    <div class="digest-section">
      <h3>${escapeHtml(mode.headings.thesis)}</h3>
      <p>${escapeHtml(entry.summary)}</p>
    </div>

    ${
      entry.publicFiles?.length
        ? `
      <div class="digest-section">
        <h3>Open-Access Texts &amp; Papers (Read Directly — Free of Paywalls)</h3>
        <div class="open-files-list">
          ${entry.publicFiles
            .map(
              (f, idx) => `
            <div class="open-file-card">
              <div class="open-file-info">
                <span class="open-file-title">${escapeHtml(f.label)}</span>
                <span class="open-file-meta">${escapeHtml((f.kind || "file").toUpperCase())}${f.note ? ` · ${escapeHtml(f.note)}` : ""}</span>
              </div>
              <div class="open-file-actions">
                <button type="button" class="btn btn-ink btn-sm" data-open-reader="${idx}">Read Now</button>
                <a class="btn btn-outline btn-sm" href="${escapeHtml(f.path)}" download>Download</a>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `
        : ""
    }

    ${
      entry.grounding
        ? `<div class="digest-section"><h3>${escapeHtml(mode.headings.grounding)}</h3><p>${escapeHtml(entry.grounding)}</p></div>`
        : ""
    }

    ${
      entry.motifs?.length
        ? `<div class="digest-section"><h3>${escapeHtml(mode.headings.motifs)}</h3><ul class="motif-list">${entry.motifs.map((m) => `<li class="motif-pill">${escapeHtml(m)}</li>`).join("")}</ul></div>`
        : ""
    }

    <div class="digest-section">
      <h3>${escapeHtml(mode.headings.standing)}</h3>
      <p>${escapeHtml(entry.standing)}</p>
    </div>

    <div class="digest-section">
      <h3>Disciplines</h3>
      <div class="card-disciplines">
        ${entry.disciplines.map((d) => `<button type="button" class="chip" data-digest-discipline="${escapeHtml(d)}">${escapeHtml(d)}</button>`).join("")}
      </div>
    </div>

    ${renderConnGroup("Interdisciplinary Bridges", inter, "inter", "Interdisciplinary")}
    ${renderConnGroup("Intradisciplinary Threads", intra, "intra", "Intradisciplinary")}

    ${
      entry.furtherStudy?.length
        ? `<div class="digest-section"><h3>Further Study &amp; Exploration</h3><ul class="study-list">${entry.furtherStudy.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul></div>`
        : ""
    }

    ${dispatchesHtml}
    ${vettedMediaHtml}
    ${localVettingHtml}

    ${
      state.data._localDev && entry.sourceLinks?.length
        ? `
      <div class="digest-section">
        <h3>Working Drive Sources (Local Mode Only)</h3>
        <p class="private-sources-note">Stripped automatically from public GitHub builds.</p>
        <div class="links-row">
          ${entry.sourceLinks.map((l) => `<a class="ext-link-pill" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} &#8599;</a>`).join("")}
        </div>
      </div>
    `
        : ""
    }
  `;

  if (el("digestPlatesBtn")) {
    el("digestPlatesBtn").addEventListener("click", () => openPlatesGallery(entry));
  }

  el("digestBody").querySelectorAll("[data-jump-entry]").forEach((btn) => {
    btn.addEventListener("click", () => openDigest(btn.dataset.jumpEntry));
  });

  el("digestBody").querySelectorAll("[data-open-reader]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.openReader);
      const fileObj = entry.publicFiles[idx];
      if (fileObj) openReader(entry, fileObj, idx);
    });
  });

  el("digestBody").querySelectorAll("[data-open-media]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.openMedia);
      const item = mediaInfo.vettedItems[idx];
      if (item && item.path) {
        openReader(entry, { label: item.title, path: item.path, kind: item.type, note: item.note }, `media-${idx}`);
      }
    });
  });

  if (el("digestToggleVisibilityBtn")) {
    el("digestToggleVisibilityBtn").addEventListener("click", () => {
      entry.visibility = entry.visibility === "public" ? "private" : "public";
      updateLocalVettingPill();
      persistCommonsLocal();
      renderExplore();
      if (state.view === "archive") renderArchive();
      if (state.view === "atlas") renderConnectionMap();
      openDigest(entry.id);
    });
  }

  el("digestBody").querySelectorAll("[data-preview-art]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const [nbIdx, artIdx] = btn.dataset.previewArt.split(":").map(Number);
      const nb = entry.notebookMedia?.[nbIdx];
      const art = nb?.artifacts?.[artIdx];
      if (art && art.publicPath) {
        openReader(entry, {
          label: art.title,
          path: art.publicPath,
          kind: art.type,
          note: `${MEDIA_TYPE_LABELS[art.type] || art.type} · ${nb.notebookTitle} (${art.vetted ? "Vetted" : "Local Preview — Private"})`
        }, `preview-${nbIdx}-${artIdx}`);
      }
    });
  });

  el("digestBody").querySelectorAll("[data-toggle-nb-vet]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nb = entry.notebookMedia[Number(btn.dataset.toggleNbVet)];
      if (!nb) return;
      nb.vetted = !nb.vetted;
      updateLocalVettingPill();
      persistCommonsLocal();
      renderExplore();
      if (state.view === "archive") renderArchive();
      openDigest(entry.id);
    });
  });

  el("digestBody").querySelectorAll("[data-toggle-nb-share]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nb = entry.notebookMedia[Number(btn.dataset.toggleNbShare)];
      if (!nb) return;
      nb.isPublicShare = !nb.isPublicShare;
      updateLocalVettingPill();
      persistCommonsLocal();
      openDigest(entry.id);
    });
  });

  el("digestBody").querySelectorAll("[data-toggle-art-vet]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const [nbIdx, artIdx] = btn.dataset.toggleArtVet.split(":").map(Number);
      const art = entry.notebookMedia?.[nbIdx]?.artifacts?.[artIdx];
      if (!art) return;
      art.vetted = !art.vetted;
      updateLocalVettingPill();
      persistCommonsLocal();
      renderExplore();
      if (state.view === "archive") renderArchive();
      openDigest(entry.id);
    });
  });

  if (el("digestDownloadCommonsBtn")) {
    el("digestDownloadCommonsBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state.data, null, 2) + "\n"], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "commons.json";
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  el("digestBody").querySelectorAll("[data-digest-discipline]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.discipline = btn.dataset.digestDiscipline;
      closeDigest();
      switchView("archive");
      renderFilters();
      renderArchive();
    });
  });

  el("digestBackdrop").hidden = false;
  document.body.style.overflow = "hidden";
  history.replaceState(null, "", `#entry/${entry.id}`);
}

function closeDigest() {
  el("digestBackdrop").hidden = true;
  if (el("readerBackdrop").hidden && el("platesBackdrop").hidden && el("searchBackdrop").hidden) {
    document.body.style.overflow = "";
  }
  state.activeDigestId = null;
  if (location.hash.startsWith("#entry/")) {
    history.replaceState(null, "", `#${state.view}`);
  }
}

/* ================================================================
   BUILT-IN OPEN READER (MARKDOWN + INTERACTIVE HTML + PDF + MEDIA)
   ================================================================ */
function formatInlineMd(text) {
  const mathSlots = [];
  const stashMath = (m) => {
    const idx = mathSlots.push(escapeHtml(m)) - 1;
    return `@@MATH_${idx}@@`;
  };
  // Protect display ($$...$$) and inline ($...$) math from markdown unescaping and *italic* parsing
  let protectedText = String(text)
    .replace(/\$\$[\s\S]+?\$\$/g, stashMath)
    .replace(/(^|[^\\$])\$([^\s$][^$\n]*?[^\s$\\]|[^\s$\\])\$/g, (m, pre, inner) => {
      // Avoid treating currency ranges like "$150 ... $300" as math
      if (/^\d/.test(inner)) return m;
      return `${pre}${stashMath(`$${inner}$`)}`;
    });

  const cleaned = protectedText.replace(/\\([\\`*_{}[\]()#+\-.!|:=])/g, "$1");
  let out = escapeHtml(cleaned);
  out = out.replace(
    /!\[([^\]]*)\]\((\.\/(?:assets|public-works)\/[^)\s]+)\)/g,
    '<figure class="reader-plate"><img src="$2" alt="$1" loading="lazy" /></figure>'
  );
  out = out.replace(
    /\[([^\]]+)\]\(((?:https?:\/\/|mailto:)[^)\s]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
  );
  out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  out = out.replace(/@@MATH_(\d+)@@/g, (_, i) => mathSlots[Number(i)]);
  return out;
}

function renderMarkdownToHtml(md) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  const headings = [];
  let inUl = false;
  let inOl = false;
  let inQuote = false;
  let inCode = false;
  let codeLang = "";
  let codeLines = [];
  let tableRows = [];
  let para = [];

  const flushPara = () => {
    if (para.length) {
      out.push(`<p>${formatInlineMd(para.join(" "))}</p>`);
      para = [];
    }
  };
  const flushTable = () => {
    if (!tableRows.length) return;
    const parsed = tableRows
      .filter((r) => !/^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?$/.test(r))
      .map((r) => r.replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim()));
    if (parsed.length) {
      const [head, ...body] = parsed;
      const headHtml = `<thead><tr>${head.map((c) => `<th>${formatInlineMd(c)}</th>`).join("")}</tr></thead>`;
      const bodyHtml = body.length
        ? `<tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${formatInlineMd(c)}</td>`).join("")}</tr>`).join("")}</tbody>`
        : "";
      out.push(`<table>${headHtml}${bodyHtml}</table>`);
    }
    tableRows = [];
  };
  const closeBlocks = () => {
    if (inUl) { out.push("</ul>"); inUl = false; }
    if (inOl) { out.push("</ol>"); inOl = false; }
    if (inQuote) { out.push("</blockquote>"); inQuote = false; }
    flushTable();
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();

    // Fenced code blocks (``` or ```lang / ```mermaid)
    const fenceMatch = trimmed.match(/^```(\w*)$/);
    if (fenceMatch) {
      if (!inCode) {
        flushPara();
        closeBlocks();
        inCode = true;
        codeLang = (fenceMatch[1] || "").toLowerCase();
        codeLines = [];
      } else {
        const block = codeLines.join("\n");
        if (codeLang === "mermaid") {
          out.push(`<div class="reader-mermaid"><div class="mermaid">${escapeHtml(block)}</div></div>`);
        } else {
          out.push(`<pre class="reader-code"><code>${escapeHtml(block)}</code></pre>`);
        }
        inCode = false;
        codeLang = "";
        codeLines = [];
      }
      continue;
    }
    if (inCode) {
      codeLines.push(rawLine);
      continue;
    }

    const line = trimmed;
    if (!line) { flushPara(); closeBlocks(); continue; }
    if (/^#{1,6}\s*$/.test(line)) { flushPara(); closeBlocks(); continue; }
    if (line.startsWith("|") && line.endsWith("|")) {
      flushPara();
      if (inUl) { out.push("</ul>"); inUl = false; }
      if (inOl) { out.push("</ol>"); inOl = false; }
      if (inQuote) { out.push("</blockquote>"); inQuote = false; }
      tableRows.push(line);
      continue;
    }
    if (tableRows.length) flushTable();
    if (/^---+$/.test(line)) { flushPara(); closeBlocks(); out.push("<hr />"); continue; }
    const hMatch = line.match(/^(#{1,4})\s+(.*)$/);
    if (hMatch) {
      flushPara(); closeBlocks();
      const level = Math.min(hMatch[1].length, 4);
      const rawTitle = hMatch[2].replace(/\*\*/g, "").replace(/\\([\\`*_{}[\]()#+\-.!|:])/g, "$1").trim();
      const hid = `sec-${headings.length + 1}`;
      if (level <= 3 && rawTitle.length > 0 && rawTitle.length < 110) {
        headings.push({ id: hid, level, text: rawTitle });
      }
      out.push(`<h${level} id="${hid}">${formatInlineMd(hMatch[2])}</h${level}>`);
      continue;
    }
    if (line.startsWith("> ")) {
      flushPara();
      if (inUl) { out.push("</ul>"); inUl = false; }
      if (inOl) { out.push("</ol>"); inOl = false; }
      if (!inQuote) { out.push("<blockquote>"); inQuote = true; }
      out.push(`<p>${formatInlineMd(line.slice(2))}</p>`);
      continue;
    }
    const ulMatch = line.match(/^[-*•]\s+(.*)$/);
    if (ulMatch) {
      flushPara();
      if (inOl) { out.push("</ol>"); inOl = false; }
      if (inQuote) { out.push("</blockquote>"); inQuote = false; }
      if (!inUl) { out.push("<ul>"); inUl = true; }
      out.push(`<li>${formatInlineMd(ulMatch[1])}</li>`);
      continue;
    }
    const olMatch = line.match(/^\d+\.\s+(.*)$/);
    if (olMatch) {
      flushPara();
      if (inUl) { out.push("</ul>"); inUl = false; }
      if (inQuote) { out.push("</blockquote>"); inQuote = false; }
      if (!inOl) { out.push("<ol>"); inOl = true; }
      out.push(`<li>${formatInlineMd(olMatch[1])}</li>`);
      continue;
    }
    if (inUl || inOl || inQuote) closeBlocks();
    para.push(line);
  }
  if (inCode && codeLines.length) {
    out.push(`<pre class="reader-code"><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
  }
  flushPara();
  closeBlocks();
  return { html: out.join("\n"), headings };
}

let mermaidLoaderPromise = null;
let katexLoaderPromise = null;

function loadScriptOnce(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.crossOrigin = "anonymous";
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

async function enhanceReaderContent(proseEl, rawText) {
  // 1. Render Mermaid diagrams if present
  const mermaidNodes = proseEl.querySelectorAll(".mermaid");
  if (mermaidNodes.length) {
    try {
      if (!mermaidLoaderPromise) {
        mermaidLoaderPromise = import("https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs").then((mod) => {
          const m = mod.default;
          m.initialize({
            startOnLoad: false,
            theme: "base",
            themeVariables: {
              primaryColor: "#ede5d4",
              primaryTextColor: "#151412",
              primaryBorderColor: "#23201b",
              lineColor: "#71695c",
              secondaryColor: "#f5f0e4",
              tertiaryColor: "#faf7ef",
              fontFamily: "Newsreader, Georgia, serif"
            }
          });
          return m;
        });
      }
      const mermaid = await mermaidLoaderPromise;
      await mermaid.run({ nodes: mermaidNodes });
    } catch {
      // Graceful fallback: leave readable diagram source intact
    }
  }

  // 2. Render LaTeX math ($$...$$ and $...$) if present
  if (/\$\$[\s\S]+?\$\$|\$[^\s$][^$\n]*?\$/.test(rawText)) {
    try {
      if (!katexLoaderPromise) {
        katexLoaderPromise = loadScriptOnce("https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js").then(() =>
          loadScriptOnce("https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js")
        );
      }
      await katexLoaderPromise;
      if (typeof window.renderMathInElement === "function") {
        window.renderMathInElement(proseEl, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false,
          ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"]
        });
      }
    } catch {
      // Graceful fallback if offline
    }
  }
}

async function openReader(entry, fileObj, fileIndex = 0) {
  state.activeReader = { entryId: entry.id, fileIndex };
  el("readerTitle").textContent = fileObj.label || entry.title;
  el("readerSubtitle").textContent = `${entry.id} · ${entry.title}${fileObj.note ? ` · ${fileObj.note}` : ""}`;
  el("readerOpenTabBtn").href = fileObj.path;
  el("readerDownloadBtn").href = fileObj.path;

  const body = el("readerBody");
  const toc = el("readerToc");
  const fontCtrls = el("readerFontControls");
  toc.hidden = true;
  toc.innerHTML = "";
  el("readerBackdrop").hidden = false;
  document.body.style.overflow = "hidden";
  history.replaceState(null, "", `#read/${entry.id}/${fileIndex}`);

  const kind = (fileObj.kind || "").toLowerCase();
  const pathLower = (fileObj.path || "").toLowerCase();

  if (kind === "pdf" || kind === "html" || kind === "site" || kind === "slide_deck" || pathLower.endsWith(".pdf") || pathLower.endsWith(".html")) {
    fontCtrls.hidden = true;
    body.innerHTML = `<iframe class="reader-frame" src="${escapeHtml(fileObj.path)}" title="${escapeHtml(fileObj.label)}"></iframe>`;
    return;
  }

  if (kind === "audio" || /\.(mp3|m4a|wav|ogg)$/.test(pathLower)) {
    fontCtrls.hidden = true;
    body.innerHTML = `
      <div class="reader-media-stage">
        <div class="kicker-vermilion">VETTED AUDIO OVERVIEW</div>
        <h3>${escapeHtml(fileObj.label)}</h3>
        <audio controls preload="metadata" class="reader-audio-player" src="${escapeHtml(fileObj.path)}"></audio>
      </div>
    `;
    return;
  }

  if (kind === "video" || /\.(mp4|webm|mov)$/.test(pathLower)) {
    fontCtrls.hidden = true;
    body.innerHTML = `
      <div class="reader-media-stage">
        <div class="kicker-vermilion">VETTED VIDEO EXPLAINER</div>
        <h3>${escapeHtml(fileObj.label)}</h3>
        <video controls preload="metadata" class="reader-video-player" src="${escapeHtml(fileObj.path)}"></video>
      </div>
    `;
    return;
  }

  if (kind === "infographic" || /\.(png|jpg|jpeg|webp|svg)$/.test(pathLower)) {
    fontCtrls.hidden = true;
    body.innerHTML = `
      <div class="reader-media-stage">
        <img class="reader-infographic-img" src="${escapeHtml(fileObj.path)}" alt="${escapeHtml(fileObj.label)}" />
      </div>
    `;
    return;
  }

  if (/\.(xlsx|pptx)$/.test(pathLower)) {
    fontCtrls.hidden = true;
    body.innerHTML = `
      <div class="reader-media-stage">
        <div class="kicker-vermilion">DOWNLOADABLE COMPANION FILE</div>
        <h3>${escapeHtml(fileObj.label)}</h3>
        <p>${escapeHtml(fileObj.note || "Download this structured file to open locally.")}</p>
        <a class="btn btn-ink" href="${escapeHtml(fileObj.path)}" download>Download File</a>
      </div>
    `;
    return;
  }

  if (kind === "mind_map" || kind === "quiz" || pathLower.endsWith(".json")) {
    fontCtrls.hidden = true;
    try {
      const res = await fetch(fileObj.path);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const obj = await res.json();
      if (Array.isArray(obj.questions) && obj.questions.length) {
        const qHtml = obj.questions.map((q, qi) => {
          const opts = Array.isArray(q.answerOptions) ? q.answerOptions : [];
          const optsHtml = opts.map((opt, oi) => `
            <button type="button" class="btn btn-outline" data-quiz-q="${qi}" data-quiz-o="${oi}" style="display:block;width:100%;text-align:left;padding:10px 14px;margin:6px 0;white-space:normal;line-height:1.45;">
              <strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt.text || "")}
            </button>
          `).join("");
          return `
            <div class="quiz-card" data-quiz-card="${qi}" style="border:1px solid var(--rule-strong);padding:16px 18px;margin:16px 0;background:var(--paper);">
              <div style="font-size:12px;text-transform:uppercase;letter-spacing:0.06em;opacity:0.7;margin-bottom:6px;">Question ${qi + 1} of ${obj.questions.length}</div>
              <p style="margin:0 0 12px;font-weight:600;line-height:1.5;">${escapeHtml(q.question || "")}</p>
              <div>${optsHtml}</div>
              ${q.hint ? `<details style="margin-top:8px;font-size:13px;opacity:0.85;"><summary style="cursor:pointer;">Show hint</summary><p style="margin:6px 0 0;">${escapeHtml(q.hint)}</p></details>` : ""}
              <div data-quiz-feedback="${qi}" style="margin-top:10px;font-size:13.5px;line-height:1.5;"></div>
            </div>
          `;
        }).join("");
        body.innerHTML = `
          <div class="reader-prose">
            <h2>${escapeHtml(obj.title || fileObj.label)}</h2>
            <p id="quizScoreBar" style="font-size:13.5px;opacity:0.8;">Select an answer for each question to check your understanding and reveal the rationale (0 / ${obj.questions.length} answered).</p>
            ${qHtml}
          </div>
        `;
        const answered = new Map();
        body.querySelectorAll("[data-quiz-q]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const qi = Number(btn.dataset.quizQ);
            const oi = Number(btn.dataset.quizO);
            const q = obj.questions[qi];
            const opt = q?.answerOptions?.[oi];
            if (!opt) return;
            const card = body.querySelector(`[data-quiz-card="${qi}"]`);
            card.querySelectorAll("[data-quiz-q]").forEach((b) => {
              b.style.borderColor = "";
              b.style.background = "";
            });
            btn.style.borderColor = opt.isCorrect ? "#2E6F6D" : "#B85D43";
            btn.style.background = opt.isCorrect ? "rgba(46,111,109,0.12)" : "rgba(184,93,67,0.12)";
            answered.set(qi, Boolean(opt.isCorrect));
            const fb = card.querySelector(`[data-quiz-feedback="${qi}"]`);
            fb.innerHTML = `<strong style="color:${opt.isCorrect ? "#2E6F6D" : "#B85D43"};">${opt.isCorrect ? "Correct ✓" : "Not quite"}</strong> — ${escapeHtml(opt.rationale || "")}`;
            const correctCount = [...answered.values()].filter(Boolean).length;
            const bar = body.querySelector("#quizScoreBar");
            if (bar) bar.textContent = `Score: ${correctCount} / ${answered.size} correct (${answered.size} / ${obj.questions.length} answered).`;
          });
        });
        return;
      }
      const renderTree = (node) => {
        if (!node || typeof node !== "object") return `<li>${escapeHtml(String(node))}</li>`;
        const title = node.name || node.title || node.label || node.question || "";
        const kids = Array.isArray(node.children) ? node.children : [];
        if (kids.length) {
          return `<li><strong>${escapeHtml(title)}</strong><ul>${kids.map(renderTree).join("")}</ul></li>`;
        }
        return `<li>${escapeHtml(title || JSON.stringify(node))}</li>`;
      };
      const htmlTree = obj.name || obj.children
        ? `<ul>${renderTree(obj)}</ul>`
        : `<pre style="white-space:pre-wrap;font-size:13px;">${escapeHtml(JSON.stringify(obj, null, 2))}</pre>`;
      body.innerHTML = `<div class="reader-prose"><h2>${escapeHtml(fileObj.label)}</h2>${htmlTree}</div>`;
    } catch (err) {
      body.innerHTML = `<div class="reader-prose"><h3>Could not render JSON</h3><p>${escapeHtml(err.message)}</p></div>`;
    }
    return;
  }

  if (kind === "data_table" || pathLower.endsWith(".csv")) {
    fontCtrls.hidden = true;
    try {
      const res = await fetch(fileObj.path);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const csv = await res.text();
      const parseCsv = (str) => {
        const rows = []; let row = []; let cell = ""; let inQ = false;
        for (let i = 0; i < str.length; i++) {
          const ch = str[i];
          if (inQ) {
            if (ch === '"' && str[i + 1] === '"') { cell += '"'; i++; }
            else if (ch === '"') inQ = false;
            else cell += ch;
          } else {
            if (ch === '"') inQ = true;
            else if (ch === ",") { row.push(cell); cell = ""; }
            else if (ch === "\n" || ch === "\r") {
              if (ch === "\r" && str[i + 1] === "\n") i++;
              row.push(cell); if (row.some((c) => c.trim())) rows.push(row);
              row = []; cell = "";
            } else cell += ch;
          }
        }
        if (cell || row.length) { row.push(cell); rows.push(row); }
        return rows;
      };
      const rows = parseCsv(csv);
      const [head, ...rest] = rows;
      const tbl = head
        ? `<table><thead><tr>${head.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}</tr></thead><tbody>${rest.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`
        : "<p>Empty table.</p>";
      body.innerHTML = `<div class="reader-prose"><h2>${escapeHtml(fileObj.label)}</h2>${tbl}</div>`;
    } catch (err) {
      body.innerHTML = `<div class="reader-prose"><h3>Could not load table</h3><p>${escapeHtml(err.message)}</p></div>`;
    }
    return;
  }

  fontCtrls.hidden = false;
  body.innerHTML = `<div class="reader-prose"><p>Loading open-access text…</p></div>`;
  try {
    const res = await fetch(fileObj.path);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
    const readMins = Math.max(1, Math.round(wordCount / 220));
    el("readerSubtitle").textContent = `${entry.id} · ~${readMins} min read (${wordCount.toLocaleString()} words)${fileObj.note ? ` · ${fileObj.note}` : ""}`;

    const { html, headings } = renderMarkdownToHtml(text);
    body.innerHTML = `<div class="reader-prose" style="--reader-font-size:${state.readerFontSize}px">${html}</div>`;
    body.scrollTop = 0;
    const proseNode = body.querySelector(".reader-prose");
    if (proseNode) enhanceReaderContent(proseNode, text);

    if (headings.length >= 2) {
      toc.innerHTML = `
        <div class="reader-toc-title">Contents</div>
        <ul class="reader-toc-list">
          ${headings
            .slice(0, 60)
            .map(
              (h) => `
            <li>
              <button type="button" class="reader-toc-link depth-${h.level}" data-toc-target="${h.id}">
                ${escapeHtml(h.text)}
              </button>
            </li>
          `
            )
            .join("")}
        </ul>
      `;
      toc.hidden = false;
      toc.querySelectorAll("[data-toc-target]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = body.querySelector(`#${btn.dataset.tocTarget}`);
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
    }
  } catch (err) {
    body.innerHTML = `<div class="reader-prose"><h3>Could not load file</h3><p>${escapeHtml(err.message)}</p></div>`;
  }
}

function closeReader() {
  el("readerBackdrop").hidden = true;
  el("readerBody").innerHTML = "";
  el("readerToc").hidden = true;
  el("readerToc").innerHTML = "";
  state.activeReader = null;
  if (state.activeDigestId && !el("digestBackdrop").hidden) {
    history.replaceState(null, "", `#entry/${state.activeDigestId}`);
  } else {
    document.body.style.overflow = "";
    history.replaceState(null, "", `#${state.view}`);
  }
}

/* ================================================================
   VIEW ROUTER, LOCAL TOOLS & GLOBAL EVENTS
   ================================================================ */
function switchView(viewName) {
  const aliasMap = { layout: "archive", map: "atlas", ethos: "about" };
  const resolved = aliasMap[viewName] || viewName;
  state.view = resolved;

  document.querySelectorAll(".nav-tab").forEach((t) => {
    t.classList.toggle("is-active", t.dataset.view === resolved);
  });
  document.querySelectorAll(".view").forEach((section) => {
    section.hidden = section.id !== `view-${resolved}`;
  });

  if (resolved === "explore") renderExplore();
  else if (resolved === "archive") { setArchiveTab(state.archiveTab); }
  else if (resolved === "atlas") renderConnectionMap();
  else if (resolved === "paths") renderReadingPaths();
  else if (resolved === "about") renderEthos();

  window.scrollTo({ top: 0, behavior: "instant" });
  if (!state.activeDigestId) {
    history.replaceState(null, "", `#${resolved}`);
  }
}

const queueState = {
  tab: "works",
  worksFilter: "private",
  mediaFilter: "pending",
  search: ""
};

function openPublishingQueue(initialTab = null) {
  if (!state.data?._localDev) return;
  if (initialTab) queueState.tab = initialTab;
  renderPublishingQueue();
  el("queueBackdrop").hidden = false;
  document.body.style.overflow = "hidden";
}

function closePublishingQueue() {
  el("queueBackdrop").hidden = true;
  if (el("digestBackdrop").hidden && el("readerBackdrop").hidden && el("platesBackdrop").hidden && el("searchBackdrop").hidden) {
    document.body.style.overflow = "";
  }
}

function renderPublishingQueue() {
  if (!state.data?._localDev) return;
  const q = queueState.search.trim().toLowerCase();

  document.querySelectorAll("[data-queue-tab]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.queueTab === queueState.tab);
  });

  const filtersEl = el("queueFilters");
  const bodyEl = el("queueBody");

  if (queueState.tab === "works") {
    const privCount = state.data.entries.filter((e) => e.visibility === "private").length;
    const pubCount = state.data.entries.length - privCount;
    const filterDefs = [
      { id: "private", label: `Private Only (${privCount})` },
      { id: "public", label: `Public Only (${pubCount})` },
      { id: "all", label: `All Works (${state.data.entries.length})` }
    ];
    filtersEl.innerHTML = filterDefs
      .map((f) => `<button type="button" class="queue-filter-pill ${queueState.worksFilter === f.id ? "is-active" : ""}" data-wf="${f.id}">${f.label}</button>`)
      .join("");
    filtersEl.querySelectorAll("[data-wf]").forEach((btn) => {
      btn.addEventListener("click", () => {
        queueState.worksFilter = btn.dataset.wf;
        renderPublishingQueue();
      });
    });

    const streamLookup = new Map((state.data.researchStreams || []).map((s) => [s.id, s]));
    const streams = [...(state.data.researchStreams || [])].sort((a, b) => (a.order || 99) - (b.order || 99));
    const filtered = state.data.entries.filter((e) => {
      if (queueState.worksFilter === "private" && e.visibility !== "private") return false;
      if (queueState.worksFilter === "public" && e.visibility !== "public") return false;
      if (!q) return true;
      const st = streamLookup.get(e.stream)?.title || "";
      return `${e.id} ${e.title} ${e.subtitle || ""} ${e.branch || ""} ${st}`.toLowerCase().includes(q);
    });

    if (!filtered.length) {
      bodyEl.innerHTML = `<div class="empty-state"><h3>No matching works</h3><p>Try switching the filter pill above or clearing the search box.</p></div>`;
      return;
    }

    const groups = new Map();
    for (const s of streams) groups.set(s.id, { title: s.title, items: [] });
    groups.set("other", { title: "Other Works", items: [] });
    for (const e of filtered) {
      const key = e.stream && groups.has(e.stream) ? e.stream : "other";
      groups.get(key).items.push(e);
    }

    bodyEl.innerHTML = [...groups.values()]
      .filter((g) => g.items.length > 0)
      .map((g) => {
        const rows = g.items
          .map((e) => {
            const filesCount = (e.publicFiles || []).length;
            const m = getVettedMediaSummary(e);
            const totalMedia = (e.notebookMedia || []).reduce((acc, nb) => acc + (nb.artifacts || []).length, 0);
            const isPub = e.visibility === "public";
            return `
              <div class="queue-row">
                <div class="queue-row-main">
                  <div class="queue-row-title">
                    <span class="id-tag">${escapeHtml(e.id)}</span>
                    <span>${escapeHtml(e.title)}</span>
                    ${isPub ? `<span class="stage-badge">Public</span>` : `<span class="private-badge">Private</span>`}
                  </div>
                  <div class="queue-row-sub">
                    ${filesCount} readable text(s) · ${totalMedia} NotebookLM artifact(s) (${m.vettedCount} vetted) · ${escapeHtml(e.stage || "")}
                  </div>
                </div>
                <div class="queue-row-actions">
                  <button type="button" class="btn btn-outline btn-xs" data-q-open-digest="${escapeHtml(e.id)}">Inspect</button>
                  <button type="button" class="btn btn-xs ${isPub ? "btn-ink" : "btn-outline"}" data-q-toggle-vis="${escapeHtml(e.id)}">
                    ${isPub ? "Public ✓" : "Make Public"}
                  </button>
                </div>
              </div>
            `;
          })
          .join("");
        return `
          <section class="queue-group">
            <div class="queue-group-head">
              <h3 class="queue-group-title">${escapeHtml(g.title)}</h3>
              <span class="queue-group-meta">${g.items.length} work(s)</span>
            </div>
            ${rows}
          </section>
        `;
      })
      .join("");

    bodyEl.querySelectorAll("[data-q-open-digest]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closePublishingQueue();
        openDigest(btn.dataset.qOpenDigest);
      });
    });

    bodyEl.querySelectorAll("[data-q-toggle-vis]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const entry = state.data.entries.find((x) => x.id === btn.dataset.qToggleVis);
        if (!entry) return;
        entry.visibility = entry.visibility === "public" ? "private" : "public";
        updateLocalVettingPill();
        persistCommonsLocal();
        renderExplore();
        if (state.view === "archive") renderArchive();
        if (state.view === "atlas") renderConnectionMap();
        renderPublishingQueue();
      });
    });
    return;
  }

  // Tab 2: Self-hosted NotebookLM Media Vetting Queue
  const allArtifacts = [];
  for (const e of state.data.entries) {
    (e.notebookMedia || []).forEach((nb, nbIdx) => {
      (nb.artifacts || []).forEach((art, artIdx) => {
        allArtifacts.push({ entry: e, nb, nbIdx, art, artIdx });
      });
    });
  }
  const pendingCount = allArtifacts.filter((x) => !x.art.vetted).length;
  const vettedCount = allArtifacts.length - pendingCount;
  const pagesCount = allArtifacts.filter((x) => !x.art.needsR2).length;
  const r2Count = allArtifacts.filter((x) => x.art.needsR2).length;

  const mediaDefs = [
    { id: "pending", label: `Pending Vet (${pendingCount})` },
    { id: "vetted", label: `Vetted (${vettedCount})` },
    { id: "pages", label: `Pages <5 MB (${pagesCount})` },
    { id: "r2", label: `R2 >5 MB (${r2Count})` },
    { id: "all", label: `All (${allArtifacts.length})` }
  ];
  filtersEl.innerHTML = mediaDefs
    .map((f) => `<button type="button" class="queue-filter-pill ${queueState.mediaFilter === f.id ? "is-active" : ""}" data-mf="${f.id}">${f.label}</button>`)
    .join("");
  filtersEl.querySelectorAll("[data-mf]").forEach((btn) => {
    btn.addEventListener("click", () => {
      queueState.mediaFilter = btn.dataset.mf;
      renderPublishingQueue();
    });
  });

  const filteredArt = allArtifacts.filter((x) => {
    if (queueState.mediaFilter === "pending" && x.art.vetted) return false;
    if (queueState.mediaFilter === "vetted" && !x.art.vetted) return false;
    if (queueState.mediaFilter === "pages" && x.art.needsR2) return false;
    if (queueState.mediaFilter === "r2" && !x.art.needsR2) return false;
    if (!q) return true;
    return `${x.entry.id} ${x.entry.title} ${x.nb.notebookTitle} ${x.art.title} ${x.art.type}`.toLowerCase().includes(q);
  });

  if (!filteredArt.length) {
    bodyEl.innerHTML = `<div class="empty-state"><h3>No matching NotebookLM artifacts</h3><p>Try another filter pill or clear the search box.</p></div>`;
    return;
  }

  const byEntry = new Map();
  for (const x of filteredArt) {
    if (!byEntry.has(x.entry.id)) byEntry.set(x.entry.id, { entry: x.entry, items: [] });
    byEntry.get(x.entry.id).items.push(x);
  }

  bodyEl.innerHTML = [...byEntry.values()]
    .map(({ entry, items }) => {
      const rows = items
        .map(({ nb, nbIdx, art, artIdx }) => `
          <div class="queue-row">
            <div class="queue-row-main">
              <div class="queue-row-title">
                <span class="media-type-chip">${escapeHtml(MEDIA_TYPE_LABELS[art.type] || art.type)}</span>
                <span>${escapeHtml(art.title)}</span>
              </div>
              <div class="queue-row-sub">
                ${escapeHtml(nb.notebookTitle)}${art.sizeBytes ? ` · ${(art.sizeBytes / 1048576).toFixed(1)} MB` : ""}${art.needsR2 ? " · Cloudflare R2" : " · Fits Pages"}
              </div>
            </div>
            <div class="queue-row-actions">
              ${art.publicPath ? `<button type="button" class="btn btn-outline btn-xs" data-q-preview="${escapeHtml(entry.id)}:${nbIdx}:${artIdx}">Preview</button>` : ""}
              <button type="button" class="btn btn-xs ${art.vetted ? "btn-ink" : "btn-outline"}" data-q-vet="${escapeHtml(entry.id)}:${nbIdx}:${artIdx}">
                ${art.vetted ? "Vetted ✓" : "Vet ✓"}
              </button>
            </div>
          </div>
        `)
        .join("");
      return `
        <section class="queue-group">
          <div class="queue-group-head">
            <h3 class="queue-group-title">${escapeHtml(entry.id)} · ${escapeHtml(entry.title)}</h3>
            <span class="queue-group-meta">${entry.visibility === "public" ? "Public work" : "Private work"} · ${items.length} artifact(s)</span>
          </div>
          ${rows}
        </section>
      `;
    })
    .join("");

  bodyEl.querySelectorAll("[data-q-preview]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const [id, nbI, artI] = btn.dataset.qPreview.split(":");
      const entry = state.data.entries.find((e) => e.id === id);
      const nb = entry?.notebookMedia?.[Number(nbI)];
      const art = nb?.artifacts?.[Number(artI)];
      if (entry && art?.publicPath) {
        openReader(entry, {
          label: art.title,
          path: art.publicPath,
          kind: art.type,
          note: `${MEDIA_TYPE_LABELS[art.type] || art.type} · ${nb.notebookTitle}`
        }, `q-preview-${nbI}-${artI}`);
      }
    });
  });

  bodyEl.querySelectorAll("[data-q-vet]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const [id, nbI, artI] = btn.dataset.qVet.split(":");
      const entry = state.data.entries.find((e) => e.id === id);
      const art = entry?.notebookMedia?.[Number(nbI)]?.artifacts?.[Number(artI)];
      if (!art) return;
      art.vetted = !art.vetted;
      updateLocalVettingPill();
      persistCommonsLocal();
      renderExplore();
      if (state.view === "archive") renderArchive();
      renderPublishingQueue();
    });
  });
}

function setupLocalTools() {
  if (!state.data._localDev) return;

  // Private-first default in local dev mode so all private entries are immediately reviewable
  state.includePrivate = true;
  if (el("togglePrivate")) el("togglePrivate").checked = true;

  const privateCount = state.data.entries.filter((e) => e.visibility === "private").length;
  el("localTools").hidden = false;
  el("privateToggleLabel").textContent = `Include Private (${privateCount})`;
  updateLocalVettingPill();

  el("togglePrivate").addEventListener("change", (e) => {
    state.includePrivate = e.target.checked;
    renderExplore();
    if (state.view === "archive") renderArchive();
    if (state.view === "atlas") renderConnectionMap();
  });

  const modeSelect = el("composerModeSelect");
  Object.values(state.data.inquiryModes).forEach((m) => {
    const opt = document.createElement("option");
    opt.value = m.id;
    opt.textContent = m.label;
    modeSelect.appendChild(opt);
  });

  const stageSelect = el("composerStageSelect");
  Object.values(state.data.stages).forEach((s) => {
    const opt = document.createElement("option");
    opt.value = s.id;
    opt.textContent = s.label;
    stageSelect.appendChild(opt);
  });

  el("openComposerBtn").addEventListener("click", () => { el("composerBackdrop").hidden = false; });
  if (el("openQueueBtn")) el("openQueueBtn").addEventListener("click", () => openPublishingQueue("works"));
  if (el("vettingStatusPill")) el("vettingStatusPill").addEventListener("click", () => openPublishingQueue("media"));
  if (el("closeQueueBtn")) el("closeQueueBtn").addEventListener("click", closePublishingQueue);
  if (el("queueBackdrop")) {
    el("queueBackdrop").addEventListener("click", (e) => {
      if (e.target === el("queueBackdrop")) closePublishingQueue();
    });
  }
  document.querySelectorAll("[data-queue-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      queueState.tab = btn.dataset.queueTab;
      renderPublishingQueue();
    });
  });
  if (el("queueSearchInput")) {
    el("queueSearchInput").addEventListener("input", (e) => {
      queueState.search = e.target.value;
      renderPublishingQueue();
    });
  }
  if (el("queueBuildPublicBtn")) {
    el("queueBuildPublicBtn").addEventListener("click", async () => {
      const banner = el("queueBuildBanner");
      banner.hidden = false;
      banner.classList.remove("is-error");
      banner.textContent = "Building sanitized dist/…";
      try {
        const res = await fetch("/api/build-public", { method: "POST" });
        const out = await res.json();
        if (!out.ok) throw new Error(out.error || "Build failed");
        banner.textContent = out.output;
      } catch (err) {
        banner.classList.add("is-error");
        banner.textContent = `Build error: ${err.message}`;
      }
    });
  }
  el("closeComposerBtn").addEventListener("click", () => { el("composerBackdrop").hidden = true; });
  el("composerBackdrop").addEventListener("click", (e) => {
    if (e.target === el("composerBackdrop")) el("composerBackdrop").hidden = true;
  });

  el("composerForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const newEntry = {
      id: fd.get("id").trim(),
      title: fd.get("title").trim(),
      subtitle: fd.get("subtitle").trim(),
      year: fd.get("year").trim() || "2026",
      visibility: fd.get("visibility"),
      inquiryMode: fd.get("inquiryMode"),
      stage: fd.get("stage"),
      disciplines: fd.get("disciplines").split(",").map((s) => s.trim()).filter(Boolean),
      question: fd.get("question").trim(),
      summary: fd.get("summary").trim(),
      grounding: fd.get("grounding").trim(),
      motifs: fd.get("motifs").split("\n").map((s) => s.trim()).filter(Boolean),
      standing: fd.get("standing").trim() || "Newly drafted entry.",
      furtherStudy: fd.get("furtherStudy").split("\n").map((s) => s.trim()).filter(Boolean),
      publicFiles: [],
      tags: []
    };
    if (!newEntry.disciplines.length) newEntry.disciplines = ["Philosophy & Ontology"];
    state.data.entries.unshift(newEntry);
    persistCommonsLocal();
    if (newEntry.visibility === "private" && !state.includePrivate) {
      state.includePrivate = true;
      el("togglePrivate").checked = true;
    }
    el("composerBackdrop").hidden = true;
    e.target.reset();
    renderExplore();
    if (state.view === "archive") renderArchive();
    openDigest(newEntry.id);
  });

  el("downloadJsonBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state.data, null, 2) + "\n"], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "commons.json";
    a.click();
    URL.revokeObjectURL(url);
  });
}

function bindGlobalEvents() {
  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.addEventListener("click", () => switchView(tab.dataset.view));
  });

  el("brandHome").addEventListener("click", (e) => {
    e.preventDefault();
    switchView("explore");
  });

  el("openSearchBtn").addEventListener("click", openSearchOverlay);
  el("closeSearchBtn").addEventListener("click", closeSearchOverlay);
  el("searchBackdrop").addEventListener("click", (e) => {
    if (e.target === el("searchBackdrop")) closeSearchOverlay();
  });
  el("overlaySearchInput").addEventListener("input", (e) => renderOverlaySearchResults(e.target.value));

  el("closePlatesBtn").addEventListener("click", closePlatesGallery);
  el("platesBackdrop").addEventListener("click", (e) => {
    if (e.target === el("platesBackdrop")) closePlatesGallery();
  });

  el("surpriseQuestionsBtn").addEventListener("click", shuffleQuestions);
  el("browseAllArchiveBtn").addEventListener("click", () => switchView("archive"));

  document.querySelectorAll("[data-archive-tab]").forEach((btn) => {
    btn.addEventListener("click", () => setArchiveTab(btn.dataset.archiveTab));
  });

  if (el("dispatchSearchInput")) {
    el("dispatchSearchInput").addEventListener("input", (e) => {
      state.dispatchSearch = e.target.value;
      renderDispatchesArchive();
    });
  }
  if (el("dispatchThemeSelect")) {
    el("dispatchThemeSelect").addEventListener("change", (e) => {
      state.dispatchTheme = e.target.value;
      renderDispatchesArchive();
    });
  }
  if (el("resetDispatchFiltersBtn")) {
    el("resetDispatchFiltersBtn").addEventListener("click", () => {
      state.dispatchSearch = "";
      state.dispatchYear = "all";
      state.dispatchTheme = "all";
      if (el("dispatchSearchInput")) el("dispatchSearchInput").value = "";
      renderDispatchesArchive();
    });
  }

  el("searchInput").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderArchive();
  });

  el("disciplineSelect").addEventListener("change", (e) => {
    state.discipline = e.target.value;
    renderArchive();
  });

  el("stageSelect").addEventListener("change", (e) => {
    state.stage = e.target.value;
    renderArchive();
  });

  el("formatSelect").addEventListener("change", (e) => {
    state.format = e.target.value;
    renderArchive();
  });

  const resetAll = () => {
    state.search = "";
    state.mode = "all";
    state.discipline = "all";
    state.stage = "all";
    state.format = "all";
    el("searchInput").value = "";
    renderFilters();
    renderArchive();
  };

  el("resetFiltersBtn").addEventListener("click", resetAll);
  el("emptyResetBtn").addEventListener("click", resetAll);

  // Atlas controls
  el("edgeTypeFilter").querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.edgeType = btn.dataset.edge;
      el("edgeTypeFilter").querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderConnectionMap();
    });
  });

  el("clearMapSelectionBtn").addEventListener("click", () => {
    state.selectedNodeId = null;
    renderConnectionMap();
  });

  // Digest controls
  el("closeDigestBtn").addEventListener("click", closeDigest);
  el("digestBackdrop").addEventListener("click", (e) => {
    if (e.target === el("digestBackdrop")) closeDigest();
  });

  el("digestViewMapBtn").addEventListener("click", () => {
    const id = state.activeDigestId;
    closeDigest();
    state.selectedNodeId = id;
    switchView("atlas");
  });

  el("digestCopyLinkBtn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      el("digestCopyLinkBtn").textContent = "Copied!";
      setTimeout(() => { el("digestCopyLinkBtn").textContent = "Copy Link"; }, 1400);
    } catch {
      el("digestCopyLinkBtn").textContent = "Link in URL";
    }
  });

  // Open Reader controls
  el("closeReaderBtn").addEventListener("click", closeReader);
  el("readerBackBtn").addEventListener("click", closeReader);
  el("readerBackdrop").addEventListener("click", (e) => {
    if (e.target === el("readerBackdrop")) closeReader();
  });

  const applyReaderFont = () => {
    const prose = el("readerBody").querySelector(".reader-prose");
    if (prose) prose.style.setProperty("--reader-font-size", `${state.readerFontSize}px`);
  };
  el("readerFontDownBtn").addEventListener("click", () => {
    state.readerFontSize = Math.max(14, state.readerFontSize - 1);
    applyReaderFont();
  });
  el("readerFontUpBtn").addEventListener("click", () => {
    state.readerFontSize = Math.min(23, state.readerFontSize + 1);
    applyReaderFont();
  });
  el("readerPrintBtn").addEventListener("click", () => window.print());
  el("readerCopyLinkBtn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      el("readerCopyLinkBtn").textContent = "Copied!";
      setTimeout(() => { el("readerCopyLinkBtn").textContent = "Copy Link"; }, 1400);
    } catch {
      el("readerCopyLinkBtn").textContent = "Link in URL";
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!el("readerBackdrop").hidden) closeReader();
      else if (!el("queueBackdrop").hidden) closePublishingQueue();
      else if (!el("platesBackdrop").hidden) closePlatesGallery();
      else if (!el("searchBackdrop").hidden) closeSearchOverlay();
      else if (!el("digestBackdrop").hidden) closeDigest();
      else if (!el("composerBackdrop").hidden) el("composerBackdrop").hidden = true;
    } else if (
      e.key === "/" &&
      document.activeElement.tagName !== "INPUT" &&
      document.activeElement.tagName !== "TEXTAREA"
    ) {
      e.preventDefault();
      openSearchOverlay();
    }
  });
}

function handleInitialHash() {
  const hash = location.hash || "#explore";
  if (hash.startsWith("#read/")) {
    const [, id, idxStr] = hash.split("/");
    const idx = Number(idxStr || 0);
    const entry = getVisibleEntries().find((e) => e.id === id);
    if (entry && entry.publicFiles?.[idx]) {
      openDigest(entry.id);
      openReader(entry, entry.publicFiles[idx], idx);
    }
  } else if (hash.startsWith("#entry/")) {
    openDigest(hash.replace("#entry/", ""));
  } else if (hash === "#dispatches") {
    state.archiveTab = "dispatches";
    switchView("archive");
  } else if (hash === "#archive" || hash === "#layout") {
    switchView("archive");
  } else if (hash === "#atlas" || hash === "#map") {
    switchView("atlas");
  } else if (hash === "#paths") {
    switchView("paths");
  } else if (hash === "#about" || hash === "#ethos") {
    switchView("about");
  }
}

async function init() {
  const res = await fetch("./data/commons.json");
  state.data = await res.json();

  el("footerSteward").textContent = state.data.meta.steward;

  setupLocalTools();
  bindGlobalEvents();
  renderFilters();
  renderExplore();
  renderReadingPaths();
  renderEthos();
  handleInitialHash();
}

init().catch((err) => {
  console.error("Failed to initialize Omnium Gatherum:", err);
  const hero = el("editorialHero");
  if (hero) {
    hero.innerHTML = `<div class="empty-state"><h3>Could not load commons data</h3><p>${escapeHtml(err.message)}</p></div>`;
  }
});
