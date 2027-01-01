/*
 * Vice City Completionist Tool — Option 3 Dossier Controller (v0.1-alpha)
 * Reads directly from window.VC_DATA (data.js) and preserves vc_completionist_state_v1.
 */
(function () {
  const STORAGE_KEY = "vc_completionist_state_v1";
  const DATA = window.VC_DATA;

  if (!DATA) {
    console.error("VC_DATA missing. Make sure data.js is loaded before app.js.");
    return;
  }

  const defaultState = () => ({
    schemaVersion: 1,
    edition: "ultimate",
    run: {
      completedHideouts: {},
      completedEvents: {}
    },
    permanent: {
      notes: {},
      favorites: {}
    }
  });

  let state = loadState();
  let currentTab = "hideouts";
  let currentFilter = "all";
  let currentGang = "all";
  let currentGlitchFilter = "all";
  let searchQuery = "";
  const collapsedCards = {};

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        schemaVersion: 1,
        edition: parsed.edition || "ultimate",
        run: {
          completedHideouts: (parsed.run && parsed.run.completedHideouts) || {},
          completedEvents: (parsed.run && parsed.run.completedEvents) || {}
        },
        permanent: {
          notes: (parsed.permanent && parsed.permanent.notes) || {},
          favorites: (parsed.permanent && parsed.permanent.favorites) || {}
        }
      };
    } catch (err) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.error("Failed to save state:", err);
    }
    updateProgressPill();
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Pick industrial vs coastal urban radar map based on location keywords
  function pickMapAsset(h) {
    const text = (h.name + " " + h.subtitle + " " + h.group).toLowerCase();
    const industrialTerms = [
      "yard", "warehouse", "facility", "junkyard", "towing", "storage",
      "weed", "farm", "radar", "mining", "boathouse", "garage", "supply",
      "meth", "boatworks", "shipping", "industrial", "lummox", "ambrosia", "balsero", "salton", "mariana"
    ];
    const isIndustrial = industrialTerms.some((term) => text.includes(term));
    return {
      src: isIndustrial ? "assets/map-industrial-yard.jpg" : "assets/map-urban-district.jpg",
      label: isIndustrial ? "Industrial / Compound Radar" : "Urban / Coastal Radar"
    };
  }

  // Detect whether extras mention notable weapons or getaway vehicles for preview tiles
  function getLootPreviews(h) {
    const blob = ((h.extras || []).join(" ") + " " + h.name).toLowerCase();
    const hasWeapon = /(rifle|smg|pistol|shotgun|revolver|sniper|launcher|kz-59|vatra|556|vf5c|es9|es18|m306|super400|gorse|kvga|vf-g1)/.test(blob);
    const hasVehicle = /(kamacho|emerus|phoenix|tulip|windsor|schafter|chino|manchez|caracara|dominator|mañana|buccaneer|avarus|gauntlet|toros|sandking|bobber|vehicle|motorcycle|truck|van)/.test(blob);
    return { hasWeapon, hasVehicle };
  }

  function setDrawerOpen(open) {
    const drawer = document.getElementById("drawer");
    const backdrop = document.getElementById("drawer-backdrop");
    const menuBtn = document.getElementById("menu-btn");
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    backdrop.classList.toggle("hidden", !open);
    menuBtn.setAttribute("aria-expanded", String(open));
  }

  function applyEdition() {
    const isStd = state.edition === "standard";
    document.body.classList.toggle("edition-standard", isStd);
    document.body.classList.toggle("edition-ultimate", !isStd);
    document.querySelectorAll("#edition-toggle button").forEach((b) => {
      b.classList.toggle("active", b.dataset.ed === state.edition);
    });
    updateProgressPill();
    updateNavCounts();
  }

  function getVisibleHideouts() {
    return DATA.hideouts.filter((h) => !(state.edition === "standard" && h.ultimateOnly));
  }

  function updateProgressPill() {
    const visible = getVisibleHideouts();
    const done = visible.filter((h) => !!state.run.completedHideouts[h.id]).length;
    document.getElementById("progress-pill").textContent = `${done} / ${visible.length} Done`;
  }

  function updateNavCounts() {
    document.getElementById("nav-count-hideouts").textContent = String(getVisibleHideouts().length);
    document.getElementById("nav-count-tips").textContent = String((DATA.tipsAndTricks || []).length);
    document.getElementById("nav-count-glitches").textContent = String((DATA.glitches || []).length);
  }

  function renderHeaderMeta() {
    document.getElementById("version-badge").textContent = DATA.version;
    document.getElementById("footer-version").textContent = DATA.version;
    document.getElementById("author-note-text").textContent = DATA.authorNote;
    document.getElementById("drawer-patch-baseline").textContent = `Baseline: ${DATA.patchBaseline}`;
    document.getElementById("glitch-baseline-text").textContent = `Patch Baseline: ${DATA.patchBaseline}`;

    document.getElementById("tag-legend-grid").innerHTML = (DATA.tagLegend || [])
      .map(
        (t) =>
          `<div class="legend-item"><span class="badge badge-${escapeHtml(t.style)}">${escapeHtml(t.label)}</span><span>${escapeHtml(t.desc)}</span></div>`
      )
      .join("");

    const gangSelect = document.getElementById("gang-filter");
    gangSelect.innerHTML =
      `<option value="all">All 9 Groups (1:1 Menu)</option>` +
      DATA.gangGroups
        .map((g) => {
          const cnt = DATA.hideouts.filter((h) => h.group === g.id).length;
          return `<option value="${escapeHtml(g.id)}">${escapeHtml(g.name)} (${cnt})</option>`;
        })
        .join("");
  }

  function renderHideouts() {
    const container = document.getElementById("hideout-list");
    const q = searchQuery.trim().toLowerCase();

    let totalShown = 0;
    let confirmedShown = 0;
    let html = "";

    DATA.gangGroups.forEach((grp) => {
      if (currentGang !== "all" && currentGang !== grp.id) return;

      const items = DATA.hideouts.filter((h) => {
        if (h.group !== grp.id) return false;
        if (state.edition === "standard" && h.ultimateOnly) return false;
        const isDone = !!state.run.completedHideouts[h.id];
        if (currentFilter === "done" && !isDone) return false;
        if (currentFilter === "todo" && isDone) return false;
        if (currentFilter === "confirmed" && !h.authorPreference) return false;
        if (q) {
          const noteText = state.permanent.notes[h.id] || "";
          const hay = [
            h.name,
            h.subtitle,
            h.park,
            h.entry,
            h.bodies,
            noteText,
            ...(h.extras || []),
            h.safeCode ? `${h.safeCode.code} ${h.safeCode.source}` : ""
          ]
            .join(" ")
            .toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (!items.length) return;
      totalShown += items.length;
      confirmedShown += items.filter((h) => h.authorPreference).length;

      const grpDone = items.filter((h) => !!state.run.completedHideouts[h.id]).length;
      html += `<div class="group-heading"><span>${escapeHtml(grp.name)}</span><span class="group-count">${grpDone} / ${items.length} Done</span></div>`;

      html += items
        .map((h) => {
          const isDone = !!state.run.completedHideouts[h.id];
          const isCollapsed = !!collapsedCards[h.id];
          const savedNote = state.permanent.notes[h.id] || "";
          const badgesHtml = (h.tags || [])
            .map(
              (t) =>
                `<span class="badge badge-${escapeHtml(t.style)}">${escapeHtml(t.label)}${t.detail ? ` &middot; ${escapeHtml(t.detail)}` : ""}</span>`
            )
            .join("");

          const mapInfo = pickMapAsset(h);
          const previews = getLootPreviews(h);

          const safeBlockHtml = h.safeCode
            ? `<div class="safe-box">
                 <div class="safe-clue"><strong>Safe Clue:</strong> ${escapeHtml(h.safeCode.source)}</div>
                 <button type="button" class="spoiler-btn" data-code="${escapeHtml(h.safeCode.code)}">Panic: Reveal Code</button>
               </div>`
            : "";

          const lootThumbsHtml =
            h.authorPreference && (previews.hasWeapon || previews.hasVehicle)
              ? `<div class="loot-thumbs">
                   ${
                     previews.hasWeapon
                       ? `<div class="loot-thumb-card weapon">
                            <img src="assets/loot-weapon-cache.jpg" alt="Weapon cache preview" loading="lazy" onerror="this.parentElement.style.display='none'" />
                            <span class="loot-thumb-label">Weapon Loot</span>
                          </div>`
                       : ""
                   }
                   ${
                     previews.hasVehicle
                       ? `<div class="loot-thumb-card vehicle">
                            <img src="assets/loot-vehicle-bay.jpg" alt="Getaway vehicle preview" loading="lazy" onerror="this.parentElement.style.display='none'" />
                            <span class="loot-thumb-label">Vehicle Target</span>
                          </div>`
                       : ""
                   }
                 </div>`
              : "";

          const extrasListHtml =
            h.extras && h.extras.length
              ? `<div class="extras-box"><ul>${h.extras.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}</ul></div>`
              : `<div class="extras-box"><p class="muted">No extra intel logged yet.</p></div>`;

          const mapPreviewHtml = h.authorPreference
            ? `<div class="map-preview">
                 <img src="${mapInfo.src}" alt="${escapeHtml(mapInfo.label)}" loading="lazy" onerror="this.parentElement.style.display='none'" />
                 <span class="map-tag">${escapeHtml(h.subtitle)} &middot; ${escapeHtml(mapInfo.label)}</span>
               </div>`
            : "";

          return `
            <article class="dossier-card ${h.authorPreference ? "author-pref" : ""} ${isDone ? "completed" : ""} ${h.ultimateOnly ? "ult-only" : ""} ${isCollapsed ? "collapsed" : ""}" data-id="${escapeHtml(h.id)}">
              <div class="dossier-head">
                <div class="dossier-head-left">
                  <div class="dossier-eyebrow">${escapeHtml(h.subtitle)}</div>
                  <h2 class="dossier-title">${escapeHtml(h.name)}</h2>
                  <div class="badge-row">${badgesHtml}</div>
                </div>
                <div class="dossier-head-actions">
                  <button type="button" class="done-btn ${isDone ? "is-done" : ""}" data-action="toggle-done" aria-pressed="${isDone}">
                    ${isDone ? "&#10003; Done" : "Mark Done"}
                  </button>
                  <button type="button" class="collapse-btn" data-action="toggle-collapse" aria-expanded="${!isCollapsed}" title="${isCollapsed ? "Expand card" : "Collapse card"}">
                    ${isCollapsed ? "&#9656;" : "&#9662;"}
                  </button>
                </div>
              </div>

              <div class="dossier-body">
                <div class="dossier-grid">
                  <div class="dossier-col">
                    <div class="col-kicker">Tactical Approach</div>
                    <div class="route-box">
                      <div class="route-row"><span class="route-label">Park:</span> ${escapeHtml(h.park)}</div>
                      <div class="route-row"><span class="route-label">Entry:</span> ${escapeHtml(h.entry)}</div>
                      <div class="route-row"><span class="route-label">Bodies:</span> ${escapeHtml(h.bodies)}</div>
                    </div>
                    ${mapPreviewHtml}
                  </div>

                  <div class="dossier-col">
                    <div class="col-kicker">Intel, Loot &amp; Field Notes</div>
                    ${safeBlockHtml}
                    ${lootThumbsHtml}
                    ${extrasListHtml}
                    <div class="notes-wrap">
                      <textarea class="note-textarea" data-note-id="${escapeHtml(h.id)}" placeholder="Personal field notes for ${escapeHtml(h.name)}...">${escapeHtml(savedNote)}</textarea>
                      <div class="note-meta">Auto-saved locally &bull; Preserved on Run Reset</div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    });

    container.innerHTML =
      html || `<div class="panel-card"><p class="muted">No hideouts match your current search or filter.</p></div>`;

    document.getElementById("hideout-summary").textContent = `Showing ${totalShown} hideout${totalShown === 1 ? "" : "s"} (${confirmedShown} confirmed routes)`;
    document.getElementById("quick-confirmed-btn").classList.toggle("active", currentFilter === "confirmed");
  }

  function renderTips() {
    document.getElementById("tips-list").innerHTML = (DATA.tipsAndTricks || [])
      .map((tip) => {
        const content = tip.bullets
          ? `<ul>${tip.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
          : `<p>${escapeHtml(tip.body)}</p>`;
        return `<article class="tip-card"><h3>${escapeHtml(tip.title)}</h3>${content}</article>`;
      })
      .join("");
  }

  function renderGlitches() {
    const items = (DATA.glitches || []).filter((g) => currentGlitchFilter === "all" || g.status === currentGlitchFilter);
    document.getElementById("glitch-list").innerHTML = items
      .map((g) => {
        const stStyle = g.status === "WORKING" ? "green" : g.status === "NEEDS TESTING" ? "amber" : "red";
        const stepsHtml =
          g.steps && g.steps.length
            ? `<ul class="glitch-steps">${g.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>`
            : "";
        return `
          <article class="glitch-card ${g.status === "PATCHED" ? "patched" : ""}">
            <div class="glitch-head">
              <div>
                <h3 class="glitch-title">${escapeHtml(g.name)}</h3>
                <div class="glitch-sub">${escapeHtml(g.verified)}</div>
              </div>
              <span class="badge badge-${stStyle}">${escapeHtml(g.status)}</span>
            </div>
            <p class="muted" style="color: var(--text);">${escapeHtml(g.summary)}</p>
            ${stepsHtml}
          </article>
        `;
      })
      .join("");
  }

  function switchTab(target) {
    currentTab = target;
    const labels = {
      hideouts: "Hideouts",
      tips: "Tips & Tricks",
      glitches: "Glitch Tracker",
      legend: "Legend & Note",
      backup: "Backup & Reset"
    };
    document.getElementById("view-indicator").textContent = labels[target] || "VCCT";

    document.querySelectorAll(".nav-btn").forEach((b) => {
      const active = b.dataset.tab === target;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("hidden", panel.id !== `tab-${target}`);
    });
    document.getElementById("drawer-hideout-filters").classList.toggle("hidden", target !== "hideouts");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setStatusFilter(filterVal) {
    currentFilter = filterVal;
    document.querySelectorAll("#status-filter-group .pill-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.filter === currentFilter);
    });
    renderHideouts();
  }

  function bindEvents() {
    document.getElementById("menu-btn").addEventListener("click", () => {
      const isOpen = document.getElementById("drawer").classList.contains("open");
      setDrawerOpen(!isOpen);
    });
    document.getElementById("drawer-close").addEventListener("click", () => setDrawerOpen(false));
    document.getElementById("drawer-backdrop").addEventListener("click", () => setDrawerOpen(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    });

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchTab(btn.dataset.tab);
        setDrawerOpen(false);
      });
    });

    document.getElementById("edition-toggle").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-ed]");
      if (!btn) return;
      state.edition = btn.dataset.ed;
      saveState();
      applyEdition();
      renderHideouts();
    });

    document.getElementById("status-filter-group").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      setStatusFilter(btn.dataset.filter);
    });

    document.getElementById("quick-confirmed-btn").addEventListener("click", () => {
      setStatusFilter(currentFilter === "confirmed" ? "all" : "confirmed");
    });

    document.getElementById("quick-clear-filters").addEventListener("click", () => {
      searchQuery = "";
      currentGang = "all";
      document.getElementById("search-input").value = "";
      document.getElementById("gang-filter").value = "all";
      setStatusFilter("all");
    });

    document.getElementById("gang-filter").addEventListener("change", (e) => {
      currentGang = e.target.value;
      renderHideouts();
    });

    document.getElementById("search-input").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderHideouts();
    });

    document.getElementById("btn-expand-all").addEventListener("click", () => {
      DATA.hideouts.forEach((h) => { collapsedCards[h.id] = false; });
      renderHideouts();
    });

    document.getElementById("btn-collapse-all").addEventListener("click", () => {
      DATA.hideouts.forEach((h) => { collapsedCards[h.id] = true; });
      renderHideouts();
    });

    document.getElementById("glitch-filters").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-gfilter]");
      if (!btn) return;
      currentGlitchFilter = btn.dataset.gfilter;
      document.querySelectorAll("#glitch-filters .pill-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.gfilter === currentGlitchFilter);
      });
      renderGlitches();
    });

    document.getElementById("btn-copy-patch-prompt").addEventListener("click", async () => {
      const activeNames = DATA.glitches
        .filter((g) => g.status !== "PATCHED")
        .map((g) => `- ${g.name} (${g.status})`)
        .join("\n");
      const promptText = `Check latest GTA 6 patch notes past ${DATA.patchBaseline} and verify which of these VCCT glitches are still WORKING or PATCHED, plus any new ones:\n${activeNames}`;
      const msg = document.getElementById("glitch-status-msg");
      try {
        await navigator.clipboard.writeText(promptText);
        msg.classList.remove("error");
        msg.textContent = "Patch-check prompt copied! Paste it into Gemini.";
      } catch (err) {
        msg.classList.add("error");
        msg.textContent = "Clipboard blocked on local file.";
      }
    });

    const hideoutList = document.getElementById("hideout-list");
    hideoutList.addEventListener("click", (e) => {
      const spoilerBtn = e.target.closest(".spoiler-btn");
      if (spoilerBtn) {
        const revealed = spoilerBtn.classList.toggle("revealed");
        spoilerBtn.textContent = revealed ? `Safe: ${spoilerBtn.dataset.code}` : "Panic: Reveal Code";
        return;
      }

      const card = e.target.closest(".dossier-card");
      if (!card) return;
      const id = card.dataset.id;

      if (e.target.closest('[data-action="toggle-done"]')) {
        state.run.completedHideouts[id] = !state.run.completedHideouts[id];
        saveState();
        renderHideouts();
        return;
      }

      if (e.target.closest('[data-action="toggle-collapse"]')) {
        collapsedCards[id] = !collapsedCards[id];
        renderHideouts();
      }
    });

    hideoutList.addEventListener("input", (e) => {
      const textarea = e.target.closest(".note-textarea");
      if (!textarea) return;
      state.permanent.notes[textarea.dataset.noteId] = textarea.value;
      saveState();
    });

    // Export / Import / Split Reset
    const exportStatus = document.getElementById("export-status");
    document.getElementById("btn-export-file").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `vcct-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      exportStatus.classList.remove("error");
      exportStatus.textContent = "Backup downloaded.";
    });

    document.getElementById("btn-copy-json").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(JSON.stringify(state, null, 2));
        exportStatus.classList.remove("error");
        exportStatus.textContent = "JSON copied to clipboard.";
      } catch (err) {
        exportStatus.classList.add("error");
        exportStatus.textContent = "Clipboard blocked on local file—use Download Backup.";
      }
    });

    const importStatus = document.getElementById("import-status");
    function applyImportedJson(rawText) {
      try {
        const parsed = JSON.parse(rawText);
        if (!parsed || typeof parsed !== "object" || (!parsed.run && !parsed.permanent)) {
          throw new Error("Invalid backup format");
        }
        state = Object.assign(defaultState(), parsed);
        saveState();
        applyEdition();
        renderHideouts();
        importStatus.classList.remove("error");
        importStatus.textContent = "Backup imported successfully.";
      } catch (err) {
        importStatus.classList.add("error");
        importStatus.textContent = "Import failed: invalid JSON.";
      }
    }

    document.getElementById("input-import-file").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => applyImportedJson(reader.result);
      reader.readAsText(file);
      e.target.value = "";
    });

    document.getElementById("btn-import-text").addEventListener("click", () => {
      const raw = document.getElementById("import-textarea").value.trim();
      if (!raw) {
        importStatus.classList.add("error");
        importStatus.textContent = "Paste JSON backup text first.";
        return;
      }
      applyImportedJson(raw);
    });

    const resetStatus = document.getElementById("reset-status");
    document.getElementById("btn-reset-run").addEventListener("click", () => {
      if (!confirm("Reset all hideout/event checkmarks for a new run? Field notes stay intact.")) return;
      state.run.completedHideouts = {};
      state.run.completedEvents = {};
      saveState();
      renderHideouts();
      resetStatus.classList.remove("error");
      resetStatus.textContent = "Run checklists cleared. Field notes preserved.";
    });

    document.getElementById("btn-reset-all").addEventListener("click", () => {
      if (!confirm("Factory reset EVERYTHING, including all custom field notes?")) return;
      state = defaultState();
      saveState();
      applyEdition();
      renderHideouts();
      resetStatus.classList.remove("error");
      resetStatus.textContent = "All local data wiped.";
    });
  }

  renderHeaderMeta();
  applyEdition();
  renderHideouts();
  renderTips();
  renderGlitches();
  bindEvents();
})();
