/*
 * Vice City Completionist Tool — App Logic (v0.1-alpha Restore Point: 2026-12-31)
 */
(function () {
  const STORAGE_KEY = "vc_completionist_state_v1";
  const DATA = window.VC_DATA;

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
  let currentFilter = "all";
  let currentGang = "all";
  let currentGlitchFilter = "all";
  let searchQuery = "";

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
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function applyEdition() {
    const isStd = state.edition === "standard";
    document.body.classList.toggle("edition-standard", isStd);
    document.body.classList.toggle("edition-ultimate", !isStd);
    document.querySelectorAll("#edition-toggle button").forEach((b) => {
      b.classList.toggle("active", b.dataset.ed === state.edition);
    });
    updateProgressPill();
  }

  function updateProgressPill() {
    const visible = DATA.hideouts.filter((h) => !(state.edition === "standard" && h.ultimateOnly));
    const done = visible.filter((h) => !!state.run.completedHideouts[h.id]).length;
    document.getElementById("progress-pill").textContent = `${done} / ${visible.length} Done`;
  }

  function renderHeaderMeta() {
    document.getElementById("version-badge").textContent = DATA.version;
    document.getElementById("footer-version").textContent = DATA.version;
    document.getElementById("author-note-text").textContent = DATA.authorNote;

    document.getElementById("tag-legend-grid").innerHTML = DATA.tagLegend
      .map(
        (t) => `<div class="legend-item"><span class="badge badge-${t.style}">${escapeHtml(t.label)}</span><span>${escapeHtml(t.desc)}</span></div>`
      )
      .join("");

    const gangSelect = document.getElementById("gang-filter");
    gangSelect.innerHTML =
      `<option value="all">All 9 Groups (1:1 Menu)</option>` +
      DATA.gangGroups.map((g) => `<option value="${g.id}">${escapeHtml(g.name)}</option>`).join("");
  }

  function renderHideouts() {
    const container = document.getElementById("hideout-list");
    const q = searchQuery.trim().toLowerCase();

    let html = "";
    DATA.gangGroups.forEach((grp) => {
      if (currentGang !== "all" && currentGang !== grp.id) return;

      const items = DATA.hideouts.filter((h) => {
        if (h.group !== grp.id) return false;
        if (state.edition === "standard" && h.ultimateOnly) return false;
        const isDone = !!state.run.completedHideouts[h.id];
        if (currentFilter === "done" && !isDone) return false;
        if (currentFilter === "todo" && isDone) return false;
        if (q) {
          const hay = [h.name, h.subtitle, h.park, h.entry, h.bodies, ...(h.extras || []), h.safeCode ? h.safeCode.code : ""].join(" ").toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (!items.length) return;
      html += `<div class="group-heading">${escapeHtml(grp.name)}</div>`;

      html += items
        .map((h) => {
          const isDone = !!state.run.completedHideouts[h.id];
          const savedNote = state.permanent.notes[h.id] || "";
          const badgesHtml = (h.tags || [])
            .map((t) => `<span class="badge badge-${t.style}">${escapeHtml(t.label)}${t.detail ? ` &middot; ${escapeHtml(t.detail)}` : ""}</span>`)
            .join("");

          const safeBtnHtml = h.safeCode
            ? `<button type="button" class="spoiler-btn" data-code="${escapeHtml(h.safeCode.code)}">Panic: Reveal Code</button>`
            : "";

          const extrasHtml = (h.extras || []).map((line) => `<li>${escapeHtml(line)}</li>`).join("");
          const safeHintLine = h.safeCode ? `<li><strong>Safe Clue:</strong> ${escapeHtml(h.safeCode.source)}</li>` : "";

          return `
            <article class="hideout-card ${h.authorPreference ? "author-pref" : ""} ${isDone ? "completed" : ""} ${h.ultimateOnly ? "ult-only" : ""}" data-id="${escapeHtml(h.id)}">
              <div class="card-header">
                <div class="card-title-wrap">
                  <button type="button" class="check-btn" data-action="toggle-done" aria-label="Mark ${escapeHtml(h.name)} complete" aria-pressed="${isDone}">&#10003;</button>
                  <div>
                    <h2 class="card-title">${escapeHtml(h.name)}</h2>
                    <div class="card-subtitle">${escapeHtml(h.subtitle)}</div>
                  </div>
                </div>
                ${safeBtnHtml}
              </div>

              <div class="badge-row">${badgesHtml}</div>

              <ul class="core-lines">
                <li><span class="core-label">Park:</span> ${escapeHtml(h.park)}</li>
                <li><span class="core-label">Entry:</span> ${escapeHtml(h.entry)}</li>
                <li><span class="core-label">Bodies:</span> ${escapeHtml(h.bodies)}</li>
              </ul>

              <div class="card-controls">
                <button type="button" class="expand-btn" data-action="toggle-extras" aria-expanded="false">&#9656; Quick Extras (${(h.extras || []).length + (h.safeCode ? 1 : 0)})</button>
                <button type="button" class="expand-btn" data-action="toggle-note" aria-expanded="false">&#9998; Field Notes${savedNote.trim() ? " *" : ""}</button>
              </div>

              <div class="expand-content hidden" data-panel="extras">
                <ul>${safeHintLine}${extrasHtml}</ul>
              </div>

              <div class="expand-content hidden" data-panel="note">
                <textarea class="note-textarea" data-note-id="${escapeHtml(h.id)}" placeholder="Jot down route tweaks or observations...">${escapeHtml(savedNote)}</textarea>
                <div class="note-meta">Saved automatically &bull; Preserved on Run Reset</div>
              </div>
            </article>
          `;
        })
        .join("");
    });

    container.innerHTML = html || `<div class="panel-card"><p class="muted" style="margin:0;">No hideouts match this filter.</p></div>`;
  }

  function renderTips() {
    document.getElementById("tips-list").innerHTML = DATA.tipsAndTricks
      .map((tip) => {
        const content = tip.bullets
          ? `<ul>${tip.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
          : `<p>${escapeHtml(tip.body)}</p>`;
        return `<article class="tip-card"><h3>${escapeHtml(tip.title)}</h3>${content}</article>`;
      })
      .join("");
  }

  function renderGlitches() {
    const items = DATA.glitches.filter((g) => currentGlitchFilter === "all" || g.status === currentGlitchFilter);
    document.getElementById("glitch-list").innerHTML = items
      .map((g) => {
        const stStyle = g.status === "WORKING" ? "green" : g.status === "NEEDS TESTING" ? "amber" : "red";
        const stepsHtml = g.steps
          ? `<div class="card-controls"><button type="button" class="expand-btn" data-action="toggle-gsteps" aria-expanded="false">&#9656; Steps / Notes</button></div>
             <div class="expand-content hidden" data-panel="gsteps"><ul>${g.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul></div>`
          : "";
        return `
          <article class="glitch-card ${g.status === "PATCHED" ? "patched" : ""}">
            <div class="card-header">
              <div>
                <h2 class="card-title">${escapeHtml(g.name)}</h2>
                <div class="card-subtitle">${escapeHtml(g.verified)}</div>
              </div>
              <span class="badge badge-${stStyle}">${escapeHtml(g.status)}</span>
            </div>
            <p style="margin:0;font-size:0.88rem;">${escapeHtml(g.summary)}</p>
            ${stepsHtml}
          </article>
        `;
      })
      .join("");
  }

  function bindEvents() {
    const legendBtn = document.getElementById("legend-toggle");
    const legendPanel = document.getElementById("legend-panel");
    legendBtn.addEventListener("click", () => {
      const open = legendPanel.classList.toggle("hidden") === false;
      legendBtn.setAttribute("aria-expanded", String(open));
    });

    document.getElementById("edition-toggle").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-ed]");
      if (!btn) return;
      state.edition = btn.dataset.ed;
      saveState();
      applyEdition();
      renderHideouts();
    });

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        document.querySelectorAll(".tab-btn").forEach((b) => {
          const active = b.dataset.tab === target;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        document.querySelectorAll(".tab-panel").forEach((panel) => {
          panel.classList.toggle("hidden", panel.id !== `tab-${target}`);
        });
      });
    });

    document.querySelectorAll("#tab-hideouts .filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        document.querySelectorAll("#tab-hideouts .filter-btn").forEach((b) => b.classList.toggle("active", b.dataset.filter === currentFilter));
        renderHideouts();
      });
    });

    document.getElementById("gang-filter").addEventListener("change", (e) => {
      currentGang = e.target.value;
      renderHideouts();
    });

    document.getElementById("search-input").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderHideouts();
    });

    document.getElementById("glitch-filters").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-gfilter]");
      if (!btn) return;
      currentGlitchFilter = btn.dataset.gfilter;
      document.querySelectorAll("#glitch-filters .filter-btn").forEach((b) => b.classList.toggle("active", b.dataset.gfilter === currentGlitchFilter));
      renderGlitches();
    });

    document.getElementById("glitch-list").addEventListener("click", (e) => {
      const btn = e.target.closest('[data-action="toggle-gsteps"]');
      if (!btn) return;
      const card = btn.closest(".glitch-card");
      const panel = card.querySelector('[data-panel="gsteps"]');
      const open = panel.classList.toggle("hidden") === false;
      btn.setAttribute("aria-expanded", String(open));
    });

    document.getElementById("btn-copy-patch-prompt").addEventListener("click", async () => {
      const activeNames = DATA.glitches.filter((g) => g.status !== "PATCHED").map((g) => `- ${g.name} (${g.status})`).join("\n");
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

      const card = e.target.closest(".hideout-card");
      if (!card) return;
      const id = card.dataset.id;

      if (e.target.closest('[data-action="toggle-done"]')) {
        state.run.completedHideouts[id] = !state.run.completedHideouts[id];
        saveState();
        renderHideouts();
        return;
      }
      const extrasBtn = e.target.closest('[data-action="toggle-extras"]');
      if (extrasBtn) {
        const panel = card.querySelector('[data-panel="extras"]');
        extrasBtn.setAttribute("aria-expanded", String(panel.classList.toggle("hidden") === false));
        return;
      }
      const noteBtn = e.target.closest('[data-action="toggle-note"]');
      if (noteBtn) {
        const panel = card.querySelector('[data-panel="note"]');
        noteBtn.setAttribute("aria-expanded", String(panel.classList.toggle("hidden") === false));
      }
    });

    hideoutList.addEventListener("input", (e) => {
      const textarea = e.target.closest(".note-textarea");
      if (!textarea) return;
      state.permanent.notes[textarea.dataset.noteId] = textarea.value;
      saveState();
    });

    // Export / Import / Reset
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
        if (!parsed || typeof parsed !== "object" || (!parsed.run && !parsed.permanent)) throw new Error("Invalid");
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
