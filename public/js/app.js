// Main IELTS Preparation LMS Controller
(() => {
  const state = {
    token: localStorage.getItem("ielts_lms_token") || null,
    user: null,
    progress: null,
    currentView: "dashboard", // dashboard | writing-overview | speaking-overview | chapter:ch1..ch6
    selectedTaskId: "t1-p1",
    drafts: JSON.parse(localStorage.getItem("ielts_lms_drafts") || "{}"),
    timer: {
      intervalId: null,
      remainingSec: 20 * 60,
      initialSec: 20 * 60,
      running: false,
      elapsedSec: 0
    },
    lastFeedback: null,
    lastSpeakingFeedback: null,
    bdTask: "task1",
    bdShowAll: false,
    spShowAllBands: false,
    selectedSpeakingSetId: "sp-set1",
    selectedSpeakingPart: 1,
    recapFilter: "all",
    lang: localStorage.getItem("ielts_lms_lang") || "id",
    recorder: {
      mediaRecorder: null,
      stream: null,
      chunks: [],
      audioUrl: null,
      audioBase64: null,
      audioMime: null,
      recognition: null,
      isRecording: false,
      seconds: 0,
      intervalId: null,
      prepSeconds: 60,
      prepIntervalId: null,
      finalTranscript: "",
      interimTranscript: "",
      confidences: []
    }
  };

  // --- Helpers ---
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  function showToast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(showToast._tid);
    showToast._tid = setTimeout(() => t.classList.add("hidden"), 3200);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function countWords(text) {
    const matches = (text || "").trim().match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g);
    return matches ? matches.length : 0;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function formatDate(iso) {
    try {
      const d = new Date(iso);
      return d.toLocaleString("id-ID", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
    } catch {
      return iso;
    }
  }

  function bandClass(band) {
    if (band >= 7) return "band-high";
    if (band >= 5.5) return "band-mid";
    return "band-low";
  }

  let useLocalBackend = window.location.hostname.endsWith("github.io") || window.location.protocol === "file:";

  async function api(path, options = {}) {
    if (useLocalBackend && window.LocalLMSBackend) {
      return window.LocalLMSBackend.handle(path, options, state.token);
    }
    const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
    if (state.token) headers["Authorization"] = `Bearer ${state.token}`;
    try {
      const res = await fetch(path, { ...options, headers });
      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json") && res.status === 404 && window.LocalLMSBackend) {
        useLocalBackend = true;
        return window.LocalLMSBackend.handle(path, options, state.token);
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (res.status === 401 && state.token) {
          logoutLocal();
        }
        throw new Error(data.error || `Request failed (${res.status})`);
      }
      return data;
    } catch (err) {
      if (err instanceof TypeError && window.LocalLMSBackend) {
        useLocalBackend = true;
        return window.LocalLMSBackend.handle(path, options, state.token);
      }
      throw err;
    }
  }

  function logoutLocal() {
    stopTimer();
    state.token = null;
    state.user = null;
    state.progress = null;
    localStorage.removeItem("ielts_lms_token");
    $("#app-shell").classList.add("hidden");
    $("#auth-screen").classList.remove("hidden");
  }

  function updateAiStatusPill() {
    const customKey = localStorage.getItem("ielts_gemini_api_key") || "";
    const serverConfigured = state.progress?.server_gemini_configured;
    const pill = $("#ai-mode-pill");
    if (customKey || serverConfigured) {
      pill.textContent = "✨ Gemini AI Examiner Active";
      pill.style.background = "#ede9fe";
      pill.style.color = "#5b35b5";
      pill.style.borderColor = "#ddd6fe";
    } else {
      pill.textContent = "🤖 AI Rubric Examiner Ready";
      pill.style.background = "";
      pill.style.color = "";
      pill.style.borderColor = "";
    }
  }

  // --- Auth UI ---
  function initAuthHandlers() {
    $$(".auth-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$(".auth-tab").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const tab = btn.dataset.authTab;
        $("#login-form").classList.toggle("hidden", tab !== "login");
        $("#register-form").classList.toggle("hidden", tab !== "register");
        $("#login-error").classList.add("hidden");
        $("#reg-error").classList.add("hidden");
      });
    });

    $("#login-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const errBox = $("#login-error");
      errBox.classList.add("hidden");
      try {
        const res = await api("/api/auth/login", {
          method: "POST",
          body: JSON.stringify({
            username: $("#login-username").value.trim(),
            password: $("#login-password").value
          })
        });
        state.token = res.token;
        localStorage.setItem("ielts_lms_token", res.token);
        await bootAuthenticatedApp();
      } catch (err) {
        errBox.textContent = err.message;
        errBox.classList.remove("hidden");
      }
    });

    $("#register-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const errBox = $("#reg-error");
      errBox.classList.add("hidden");
      try {
        const res = await api("/api/auth/register", {
          method: "POST",
          body: JSON.stringify({
            full_name: $("#reg-fullname").value.trim(),
            username: $("#reg-username").value.trim(),
            target_band: parseFloat($("#reg-target").value),
            password: $("#reg-password").value
          })
        });
        state.token = res.token;
        localStorage.setItem("ielts_lms_token", res.token);
        showToast("Akun berhasil dibuat! Selamat belajar.");
        await bootAuthenticatedApp();
      } catch (err) {
        errBox.textContent = err.message;
        errBox.classList.remove("hidden");
      }
    });
  }

  async function bootAuthenticatedApp() {
    try {
      const data = await api("/api/progress");
      state.progress = data;
      state.user = data.user;
      $("#auth-screen").classList.add("hidden");
      $("#app-shell").classList.remove("hidden");

      $("#user-fullname").textContent = state.user.full_name;
      $("#user-target-label").textContent = `Target Band ${Number(state.user.target_band).toFixed(1)}`;
      $("#user-avatar").textContent = (state.user.full_name || "U").charAt(0).toUpperCase();

      updateAiStatusPill();
      renderSidebar();
      navigate("dashboard");
    } catch {
      logoutLocal();
    }
  }

  // --- Sidebar & Navigation ---
  function renderSidebar() {
    const w = state.progress.modules.writing;
    const sp = state.progress.modules.speaking || { completed_chapters: [], unlocked_chapters: ["sp1"], completion_percent: 0 };
    $("#sidebar-writing-pct").textContent = `${w.completion_percent}%`;
    const spPctEl = $("#sidebar-speaking-pct");
    if (spPctEl) spPctEl.textContent = `${sp.completion_percent}%`;

    const buildSubnav = (hostEl, moduleKey, chapters, modProgress) => {
      if (!hostEl) return;
      hostEl.innerHTML = chapters.map((ch) => {
        const isDone = modProgress.completed_chapters.includes(ch.id);
        const isUnlocked = modProgress.unlocked_chapters.includes(ch.id);
        const isActive = state.currentView === `${moduleKey}:${ch.id}`;
        const icon = isDone ? "✅" : isUnlocked ? (moduleKey === "speaking" ? "🎙️" : "📖") : "🔒";
        return `
          <button class="subnav-item ${isActive ? "active" : ""} ${isDone ? "completed" : ""} ${!isUnlocked ? "locked" : ""}"
            data-mod-nav="${moduleKey}:${ch.id}" ${!isUnlocked ? 'title="Selesaikan bab sebelumnya terlebih dahulu"' : ""}>
            <span class="subnav-status">${icon}</span>
            <span>Ch ${ch.number}: ${escapeHtml(ch.title.split(" (")[0])}</span>
          </button>
        `;
      }).join("");

      hostEl.querySelectorAll("[data-mod-nav]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const [mKey, chId] = btn.dataset.modNav.split(":");
          const mp = state.progress.modules[mKey];
          if (!mp.unlocked_chapters.includes(chId)) {
            showToast("Selesaikan bab sebelumnya terlebih dahulu untuk membuka bab ini.");
            return;
          }
          navigate(`${mKey}:${chId}`);
        });
      });
    };

    buildSubnav($("#sidebar-writing-chapters"), "writing", window.IELTS_WRITING_MODULE.chapters, w);
    buildSubnav($("#sidebar-speaking-chapters"), "speaking", window.IELTS_SPEAKING_MODULE.chapters, sp);

    $$(".nav-item[data-nav]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.nav === state.currentView);
    });
  }

  function navigate(view) {
    stopTimer();
    stopVoiceRecording(true);
    stopPrepTimer();
    state.currentView = view;
    $(".sidebar").classList.remove("open");
    renderSidebar();

    if (view === "dashboard") {
      $("#topbar-breadcrumb").textContent = "Dashboard & Progress Peserta";
      renderDashboard();
    } else if (view === "writing-overview") {
      $("#topbar-breadcrumb").textContent = "Writing Module — Daftar Bab";
      renderModuleOverview("writing");
    } else if (view === "speaking-overview") {
      $("#topbar-breadcrumb").textContent = "Speaking Module — Daftar Bab";
      renderModuleOverview("speaking");
    } else if (view.startsWith("writing:")) {
      const chId = view.split(":")[1];
      const ch = window.IELTS_WRITING_MODULE.chapters.find((c) => c.id === chId);
      $("#topbar-breadcrumb").textContent = `Writing Module / Chapter ${ch.number}: ${ch.title}`;
      if (chId === "ch6") renderChapter6Studio();
      else renderLessonView("writing", ch);
    } else if (view.startsWith("speaking:")) {
      const chId = view.split(":")[1];
      const ch = window.IELTS_SPEAKING_MODULE.chapters.find((c) => c.id === chId);
      $("#topbar-breadcrumb").textContent = `Speaking Module / Chapter ${ch.number}: ${ch.title}`;
      if (chId === "sp5") renderSpeakingChapter5Studio();
      else renderLessonView("speaking", ch);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // --- View 1: Dashboard ---
  function renderDashboard() {
    const w = state.progress.modules.writing;
    const sp = state.progress.modules.speaking || { completed_chapters: [], unlocked_chapters: ["sp1"], total_chapters: 5, completion_percent: 0 };
    const st = state.progress.stats;
    const allSubs = state.progress.submissions || [];
    const filteredSubs = state.recapFilter === "all"
      ? allSubs
      : allSubs.filter((s) => (s.module_id || "writing") === state.recapFilter);

    const totalDone = w.completed_chapters.length + sp.completed_chapters.length;
    const totalCh = w.total_chapters + sp.total_chapters;
    const totalPct = Math.round((totalDone / Math.max(1, totalCh)) * 100);

    const nextW = window.IELTS_WRITING_MODULE.chapters.find(
      (c) => w.unlocked_chapters.includes(c.id) && !w.completed_chapters.includes(c.id)
    ) || window.IELTS_WRITING_MODULE.chapters[window.IELTS_WRITING_MODULE.chapters.length - 1];

    $("#view-container").innerHTML = `
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:14px; margin-bottom:20px;">
        <div>
          <h1 style="font-size:1.55rem; font-weight:800; color:var(--navy);">Selamat datang, ${escapeHtml(state.user.full_name)} 👋</h1>
          <p class="muted-text">Pantau progres modul Writing &amp; Speaking, perkembangan skor Band, dan rekap hasil evaluasi AI Examiner.</p>
        </div>
        <button class="btn btn-primary" id="btn-continue-learning">
          Lanjut Writing: Ch ${nextW.number} →
        </button>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card crimson">
          <div class="kpi-label">Progress Keseluruhan</div>
          <div class="kpi-value">${totalPct}%</div>
          <div class="kpi-sub">${totalDone} dari ${totalCh} bab (Writing + Speaking)</div>
        </div>
        <div class="kpi-card teal">
          <div class="kpi-label">Rata-Rata Band</div>
          <div class="kpi-value">${st.avg_overall_band ? st.avg_overall_band.toFixed(1) : "—"}</div>
          <div class="kpi-sub">Target Anda: Band ${Number(state.user.target_band).toFixed(1)}</div>
        </div>
        <div class="kpi-card purple">
          <div class="kpi-label">Band Tertinggi</div>
          <div class="kpi-value">${st.best_overall_band ? st.best_overall_band.toFixed(1) : "—"}</div>
          <div class="kpi-sub">${st.total_submissions} total latihan dinilai AI</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Latihan Dikerjakan</div>
          <div class="kpi-value">${st.unique_tasks_completed}/${st.total_practice_tasks}</div>
          <div class="kpi-sub">Writing (10) &amp; Speaking (15 parts)</div>
        </div>
      </div>

      <div class="charts-grid" style="grid-template-columns: 0.85fr 1.65fr;">
        <div class="card">
          <div class="card-title">Progress Modul</div>
          ${window.LMSCharts.renderProgressDonut(totalPct, totalDone, totalCh)}
        </div>
        <div class="card">
          <div class="card-title">Grafik Perkembangan Band Score</div>
          <div class="muted-text" style="font-size:0.78rem; margin-bottom:6px;">Skor Overall Band latihan Writing &amp; Speaking vs Target</div>
          ${window.LMSCharts.renderBandTrendChart(allSubs, state.user.target_band)}
        </div>
      </div>

      <div class="modules-grid">
        <div class="card">
          <div class="card-title">✍️ Rata-Rata 4 Kriteria Writing</div>
          <div class="muted-text" style="font-size:0.78rem; margin-bottom:6px;">Task Achievement/Response, Coherence &amp; Cohesion, Lexical Resource, Grammar</div>
          ${window.LMSCharts.renderWritingCriteriaChart(st.writing_criteria_averages || st.criteria_averages)}
        </div>
        <div class="card">
          <div class="card-title">🎙️ Rata-Rata 4 Kriteria Speaking</div>
          <div class="muted-text" style="font-size:0.78rem; margin-bottom:6px;">Fluency &amp; Coherence, Lexical Resource, Grammar, Pronunciation</div>
          ${window.LMSCharts.renderSpeakingCriteriaChart(st.speaking_criteria_averages)}
        </div>
      </div>

      <div class="modules-grid">
        <div class="card module-banner">
          <div>
            <span class="module-tag">ACTIVE MODULE • 6 CHAPTERS</span>
            <h3 style="font-size:1.15rem; color:var(--navy); font-weight:800;">✍️ IELTS Writing Preparation</h3>
            <p class="muted-text" style="margin-top:4px;">6 bab berurutan (Academic &amp; General Training) hingga 10 soal Practice Bank dengan timer, word counter, dan AI Band Examiner.</p>
            <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${w.completion_percent}%"></div></div>
            <div style="font-size:0.8rem; color:var(--muted);">${w.completed_chapters.length}/${w.total_chapters} bab selesai (${w.completion_percent}%)</div>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:6px;">
            <button class="btn btn-navy btn-sm" id="dash-open-writing">Buka Daftar Bab</button>
            <button class="btn btn-outline btn-sm" id="dash-open-ch6" ${w.unlocked_chapters.includes("ch6") ? "" : "disabled"}>
              ${w.unlocked_chapters.includes("ch6") ? "Buka Chapter 6 Practice" : "🔒 Selesaikan Ch 1–5"}
            </button>
          </div>
        </div>

        <div class="card module-banner">
          <div>
            <span class="module-tag" style="background:var(--teal-soft); color:var(--teal);">ACTIVE MODULE • 5 CHAPTERS</span>
            <h3 style="font-size:1.15rem; color:var(--navy); font-weight:800;">🎙️ IELTS Speaking Preparation</h3>
            <p class="muted-text" style="margin-top:4px;">5 bab berurutan: Format Part 1–3, Speaking Band Descriptors 0–9, 3 rekaman audio autentik + transkrip, strategi, dan <strong>Voice Recorder AI Examiner</strong>.</p>
            <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${sp.completion_percent}%; background:linear-gradient(90deg, var(--teal), #14b8a6);"></div></div>
            <div style="font-size:0.8rem; color:var(--muted);">${sp.completed_chapters.length}/${sp.total_chapters} bab selesai (${sp.completion_percent}%)</div>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:6px;">
            <button class="btn btn-teal btn-sm" id="dash-open-speaking">Buka Daftar Bab</button>
            <button class="btn btn-outline btn-sm" id="dash-open-sp5" ${sp.unlocked_chapters.includes("sp5") ? "" : "disabled"}>
              ${sp.unlocked_chapters.includes("sp5") ? "🎙️ Buka Speaking Practice" : "🔒 Selesaikan Ch 1–4"}
            </button>
          </div>
        </div>
      </div>

      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
          <div>
            <div class="card-title">📋 Rekap Nilai Latihan (Writing &amp; Speaking)</div>
            <div class="muted-text" style="font-size:0.84rem;">Riwayat seluruh latihan yang telah dinilai AI beserta skor 4 kriteria dan detail feedback.</div>
          </div>
          <div style="display:flex; gap:6px;">
            <button type="button" class="step-tab ${state.recapFilter === "all" ? "active" : ""}" data-recap-filter="all">Semua (${allSubs.length})</button>
            <button type="button" class="step-tab ${state.recapFilter === "writing" ? "active" : ""}" data-recap-filter="writing">✍️ Writing</button>
            <button type="button" class="step-tab ${state.recapFilter === "speaking" ? "active" : ""}" data-recap-filter="speaking">🎙️ Speaking</button>
          </div>
        </div>
        ${filteredSubs.length === 0 ? `
          <div style="padding:26px; text-align:center; color:var(--muted); border:1px dashed var(--border); border-radius:10px;">
            Belum ada latihan yang disubmit pada kategori ini. Selesaikan materi bab terlebih dahulu lalu kerjakan latihan di <strong>Writing Ch 6</strong> atau <strong>Speaking Ch 5</strong>.
          </div>
        ` : `
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Modul</th>
                  <th>Latihan</th>
                  <th>Overall</th>
                  <th>4 Kriteria</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${filteredSubs.map((s) => {
                  const isSp = (s.module_id || "writing") === "speaking";
                  const critLine = isSp
                    ? `FC ${s.c1_band} • LR ${s.cc_band} • GRA ${s.lr_band} • PR ${s.gra_band}`
                    : `${s.c1_code || "TA"} ${s.c1_band} • CC ${s.cc_band} • LR ${s.lr_band} • GRA ${s.gra_band}`;
                  return `
                    <tr>
                      <td style="white-space:nowrap; font-size:0.82rem; color:var(--muted);">${formatDate(s.created_at)}</td>
                      <td><span class="band-pill ${isSp ? "band-high" : "band-mid"}" style="font-family:inherit;">${isSp ? "🎙️ Speaking" : "✍️ Writing"}</span></td>
                      <td>
                        <div style="font-weight:700; color:var(--navy);">${escapeHtml(s.task_title)}</div>
                        <div style="font-size:0.75rem; color:var(--muted);">${s.word_count} kata${isSp && s.duration_seconds ? ` • ${s.duration_seconds}s` : ""}</div>
                      </td>
                      <td><span class="band-pill ${bandClass(s.overall_band)}">${s.overall_band.toFixed(1)}</span></td>
                      <td style="font-size:0.8rem; font-family:'JetBrains Mono',monospace;">${critLine}</td>
                      <td><button class="btn btn-outline btn-sm" data-view-sub="${s.id}">Lihat Feedback</button></td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;

    $("#btn-continue-learning").addEventListener("click", () => navigate(`writing:${nextW.id}`));
    $("#dash-open-writing").addEventListener("click", () => navigate("writing-overview"));
    const ch6Btn = $("#dash-open-ch6");
    if (ch6Btn && !ch6Btn.disabled) ch6Btn.addEventListener("click", () => navigate("writing:ch6"));
    $("#dash-open-speaking").addEventListener("click", () => navigate("speaking-overview"));
    const sp5Btn = $("#dash-open-sp5");
    if (sp5Btn && !sp5Btn.disabled) sp5Btn.addEventListener("click", () => navigate("speaking:sp5"));

    $$("[data-recap-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.recapFilter = btn.dataset.recapFilter;
        renderDashboard();
      });
    });

    $$("[data-view-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.viewSub);
        const sub = state.progress.submissions.find((x) => x.id === id);
        if (sub) openFeedbackModal(sub);
      });
    });
  }

  // --- View 2: Unified Module Overview (Writing or Speaking) ---
  function renderModuleOverview(moduleKey) {
    const isSp = moduleKey === "speaking";
    const modDef = isSp ? window.IELTS_SPEAKING_MODULE : window.IELTS_WRITING_MODULE;
    const mp = state.progress.modules[moduleKey];

    $("#view-container").innerHTML = `
      <div class="chapter-header-banner" style="${isSp ? "background:linear-gradient(120deg, #0d4a44 0%, #13294b 100%);" : ""}">
        <div class="chapter-kicker">${isSp ? "IELTS SPEAKING PREPARATION MODULE" : "IELTS WRITING PREPARATION MODULE"}</div>
        <h2>${escapeHtml(modDef.title)} — ${modDef.chapters.length} Sequential Chapters</h2>
        <p>Setiap bab harus diselesaikan secara berurutan sebelum melanjutkan ke bab berikutnya. ${isSp ? "Bab 5 berisi 5 set latihan mock interview lengkap dengan tombol rekam suara & AI Speaking Examiner." : "Bab 6 berisi 10 latihan autentik dengan AI Writing Examiner."}</p>
      </div>

      <div style="display:flex; flex-direction:column; gap:12px;">
        ${modDef.chapters.map((ch) => {
          const isDone = mp.completed_chapters.includes(ch.id);
          const isUnlocked = mp.unlocked_chapters.includes(ch.id);
          return `
            <div class="card" style="display:flex; justify-content:space-between; align-items:center; gap:16px; flex-wrap:wrap; opacity:${isUnlocked ? 1 : 0.65};">
              <div style="flex:1; min-width:240px;">
                <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
                  <span class="band-pill ${isDone ? "band-high" : isUnlocked ? "band-mid" : "band-low"}">
                    ${isDone ? "✓ Selesai" : isUnlocked ? "Terbuka" : "🔒 Terkunci"}
                  </span>
                  <span style="font-size:0.78rem; color:var(--muted); font-weight:700;">CHAPTER ${ch.number} • ~${ch.estimatedMinutes} min</span>
                </div>
                <h3 style="font-size:1.08rem; color:var(--navy); font-weight:800;">${escapeHtml(ch.title)}</h3>
                <p class="muted-text" style="font-size:0.87rem; margin-top:3px;">${escapeHtml(ch.tagline)}</p>
              </div>
              <button class="btn ${isDone ? "btn-outline" : "btn-primary"}" data-open-mod-ch="${moduleKey}:${ch.id}" ${isUnlocked ? "" : "disabled"}>
                ${isDone ? "Ulas Kembali" : isUnlocked ? "Mulai Bab →" : "🔒 Selesaikan Bab " + (ch.number - 1)}
              </button>
            </div>
          `;
        }).join("")}
      </div>
    `;

    $$("[data-open-mod-ch]").forEach((btn) => {
      btn.addEventListener("click", () => navigate(btn.dataset.openModCh));
    });
  }

  // --- View 3: Unified Lesson Chapter (Writing Ch 1–5 & Speaking Ch 1–4) ---
  function renderLessonView(moduleKey, ch) {
    const isSp = moduleKey === "speaking";
    const modDef = isSp ? window.IELTS_SPEAKING_MODULE : window.IELTS_WRITING_MODULE;
    const mp = state.progress.modules[moduleKey];
    const isDone = mp.completed_chapters.includes(ch.id);
    const nextCh = modDef.chapters.find((c) => c.number === ch.number + 1);
    const prevCh = modDef.chapters.find((c) => c.number === ch.number - 1);
    const bodyHtml = (() => {
      if (state.lang === "id" && window.IELTS_ID_RENDERER) {
        return isSp
          ? window.IELTS_ID_RENDERER.renderSpeakingChapter(ch.id)
          : window.IELTS_ID_RENDERER.renderWritingChapter(ch.id);
      }
      return isSp
        ? window.SpeakingRenderer.renderLessonChapter(ch.id)
        : window.ChaptersRenderer.renderLessonChapter(ch.id);
    })();

    $("#view-container").innerHTML = `
      <div class="chapter-header-banner" style="${isSp ? "background:linear-gradient(120deg, #0d4a44 0%, #13294b 100%);" : ""}">
        <div class="chapter-kicker">${isSp ? "SPEAKING" : "WRITING"} MODULE • CHAPTER ${ch.number} OF ${modDef.chapters.length}</div>
        <h2>${escapeHtml(ch.title)}</h2>
        <p>${escapeHtml(ch.tagline)}</p>
      </div>

      ${bodyHtml}

      <div class="chapter-footer-bar">
        <div>
          ${prevCh ? `<button class="btn btn-outline" id="btn-prev-ch">← Ch ${prevCh.number}</button>` : `<button class="btn btn-outline" id="btn-back-list">← Daftar Bab</button>`}
        </div>
        <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
          ${isDone ? `<span class="band-pill band-high">✓ Bab Selesai</span>` : ""}
          <button class="btn btn-teal" id="btn-complete-ch">
            ${isDone
              ? (nextCh ? `Lanjut ke Chapter ${nextCh.number} →` : "Selesai")
              : (nextCh ? `✓ Tandai Bab ${ch.number} Selesai & Buka Ch ${nextCh.number} →` : "✓ Tandai Bab Selesai")}
          </button>
        </div>
      </div>
    `;

    // Writing Chapter 2 (Assessment Criteria — swapped with Ch 3) interactive band descriptors table
    if (!isSp && ch.id === "ch2") {
      const host = $("#band-descriptors-table-host");
      const refreshTable = () => {
        host.innerHTML = window.ChaptersRenderer.renderBandTable(state.bdTask, state.bdShowAll);
        $("#btn-toggle-all-bands").textContent = state.bdShowAll
          ? (state.lang === "id" ? "Tampilkan Band 7–9 Saja" : "Show Bands 7–9 Only")
          : (state.lang === "id" ? "Tampilkan Semua Band 1–9" : "Show Full Bands 1–9");
      };
      refreshTable();
      $$("[data-bd-task]").forEach((btn) => {
        btn.addEventListener("click", () => {
          $$("[data-bd-task]").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          state.bdTask = btn.dataset.bdTask;
          refreshTable();
        });
      });
      $("#btn-toggle-all-bands").addEventListener("click", () => {
        state.bdShowAll = !state.bdShowAll;
        refreshTable();
      });
    }

    // Writing Chapter 5 interactive 7-step tabs (bilingual EN / ID)
    if (!isSp && ch.id === "ch5") {
      const host = $("#ch5-step-host");
      const renderStep = (n) => (state.lang === "id" && window.IELTS_ID_RENDERER?.renderWCh5Step)
        ? window.IELTS_ID_RENDERER.renderWCh5Step(n)
        : window.ChaptersRenderer.renderCh5Step(n);
      host.innerHTML = renderStep(1);
      $$("#ch5-step-tabs .step-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          $$("#ch5-step-tabs .step-tab").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          host.innerHTML = renderStep(Number(btn.dataset.step));
        });
      });
    }

    // Speaking Chapter 2 interactive Band Descriptors toggle
    if (isSp && ch.id === "sp2") {
      const host = $("#sp-band-table-host");
      const refreshSpBands = () => {
        host.innerHTML = window.SpeakingRenderer.renderSpBandTable(state.spShowAllBands);
        $("#btn-toggle-sp-bands").textContent = state.spShowAllBands ? "Show Bands 7–9 Only" : "Show Full Bands 1–9";
      };
      refreshSpBands();
      $("#btn-toggle-sp-bands").addEventListener("click", () => {
        state.spShowAllBands = !state.spShowAllBands;
        refreshSpBands();
      });
    }

    // Speaking Chapter 3 audio speed buttons
    if (isSp && ch.id === "sp3") {
      $$(".speed-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const audioEl = document.getElementById(btn.dataset.audioId);
          if (!audioEl) return;
          audioEl.playbackRate = Number(btn.dataset.rate);
          btn.parentElement.querySelectorAll(".speed-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
        });
      });
    }

    if (prevCh) $("#btn-prev-ch").addEventListener("click", () => navigate(`${moduleKey}:${prevCh.id}`));
    else $("#btn-back-list").addEventListener("click", () => navigate(`${moduleKey}-overview`));

    $("#btn-complete-ch").addEventListener("click", async () => {
      if (isDone && nextCh) {
        navigate(`${moduleKey}:${nextCh.id}`);
        return;
      }
      try {
        const updated = await api("/api/progress/complete", {
          method: "POST",
          body: JSON.stringify({ module_id: moduleKey, chapter_id: ch.id })
        });
        state.progress = updated;
        showToast(`Chapter ${ch.number} selesai! ${nextCh ? `Chapter ${nextCh.number} kini terbuka.` : ""}`);
        if (nextCh) navigate(`${moduleKey}:${nextCh.id}`);
        else renderLessonView(moduleKey, ch);
      } catch (err) {
        showToast(err.message);
      }
    });
  }

  // --- Voice Recording & Prep Timer Engine for Speaking Chapter 5 ---
  function stopPrepTimer() {
    if (state.recorder.prepIntervalId) {
      clearInterval(state.recorder.prepIntervalId);
      state.recorder.prepIntervalId = null;
    }
  }

  function startPrepTimer() {
    stopPrepTimer();
    state.recorder.prepSeconds = 60;
    const disp = $("#prep-timer-display");
    if (disp) disp.textContent = "01:00";
    state.recorder.prepIntervalId = setInterval(() => {
      state.recorder.prepSeconds -= 1;
      const d = $("#prep-timer-display");
      if (d) d.textContent = formatTime(state.recorder.prepSeconds);
      if (state.recorder.prepSeconds <= 0) {
        stopPrepTimer();
        showToast("⏰ 1 menit persiapan selesai! Silakan klik Mulai Rekam Suara untuk berbicara 2 menit.");
      }
    }, 1000);
  }

  async function startVoiceRecording() {
    const rec = state.recorder;
    if (rec.isRecording) return;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      rec.stream = stream;
      rec.chunks = [];
      rec.audioBase64 = null;
      rec.audioMime = null;
      if (rec.audioUrl) {
        URL.revokeObjectURL(rec.audioUrl);
        rec.audioUrl = null;
      }
      rec.seconds = 0;
      rec.finalTranscript = ($("#speaking-transcript")?.value || "").trim();
      if (rec.finalTranscript) rec.finalTranscript += " ";
      rec.interimTranscript = "";
      rec.confidences = [];

      const mimeType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
        ? "audio/webm;codecs=opus"
        : MediaRecorder.isTypeSupported("audio/webm")
          ? "audio/webm"
          : "";
      const mr = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      rec.mediaRecorder = mr;

      mr.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) rec.chunks.push(e.data);
      };
      mr.onstop = () => {
        const blobType = mr.mimeType || "audio/webm";
        const blob = new Blob(rec.chunks, { type: blobType });
        rec.audioUrl = URL.createObjectURL(blob);
        rec.audioMime = blobType.split(";")[0];
        const player = $("#recorded-audio-player");
        const wrap = $("#recorded-audio-wrap");
        if (player && wrap) {
          player.src = rec.audioUrl;
          wrap.classList.remove("hidden");
        }
        const reader = new FileReader();
        reader.onloadend = () => {
          const dataUrl = String(reader.result || "");
          rec.audioBase64 = dataUrl.includes(",") ? dataUrl.split(",")[1] : null;
        };
        reader.readAsDataURL(blob);
      };

      mr.start(500);
      rec.isRecording = true;

      // Start Web Speech API live transcription if supported
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRec) {
        const sr = new SpeechRec();
        sr.lang = "en-US";
        sr.continuous = true;
        sr.interimResults = true;
        sr.onresult = (event) => {
          let interim = "";
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const res = event.results[i];
            if (res.isFinal) {
              rec.finalTranscript += res[0].transcript.trim() + " ";
              if (res[0].confidence) rec.confidences.push(res[0].confidence);
            } else {
              interim += res[0].transcript;
            }
          }
          rec.interimTranscript = interim;
          const ta = $("#speaking-transcript");
          if (ta) ta.value = (rec.finalTranscript + interim).trim();
          updateSpeakingMetrics();
        };
        sr.onerror = () => {};
        sr.onend = () => {
          if (rec.isRecording) {
            try { sr.start(); } catch {}
          }
        };
        rec.recognition = sr;
        try { sr.start(); } catch {}
      }

      rec.intervalId = setInterval(() => {
        rec.seconds += 1;
        updateSpeakingMetrics();
      }, 1000);

      updateRecordingUI();
      showToast("🎙️ Perekaman dimulai! Silakan berbicara dalam bahasa Inggris.");
    } catch (err) {
      showToast("Gagal mengakses mikrofon: pastikan izin mikrofon diaktifkan di browser Anda.");
    }
  }

  function stopVoiceRecording(silent = false) {
    const rec = state.recorder;
    if (!rec.isRecording) return;
    rec.isRecording = false;
    if (rec.intervalId) {
      clearInterval(rec.intervalId);
      rec.intervalId = null;
    }
    if (rec.recognition) {
      try { rec.recognition.stop(); } catch {}
      rec.recognition = null;
    }
    if (rec.mediaRecorder && rec.mediaRecorder.state !== "inactive") {
      try { rec.mediaRecorder.stop(); } catch {}
    }
    if (rec.stream) {
      rec.stream.getTracks().forEach((t) => t.stop());
      rec.stream = null;
    }
    if (!silent) {
      updateRecordingUI();
      updateSpeakingMetrics();
      showToast("⏹ Rekaman selesai! Anda dapat memutar ulang audio lalu klik Submit untuk evaluasi AI.");
    }
  }

  function updateRecordingUI() {
    const btn = $("#btn-toggle-record");
    if (!btn) return;
    const isRec = state.recorder.isRecording;
    btn.classList.toggle("recording", isRec);
    btn.innerHTML = isRec
      ? `<span class="rec-dot"></span> ⏹ Berhenti Rekam`
      : `<span class="rec-dot"></span> 🎙️ Mulai Rekam Suara`;
  }

  function updateSpeakingMetrics() {
    const ta = $("#speaking-transcript");
    const durEl = $("#rec-dur-pill");
    const wcEl = $("#rec-wc-pill");
    const wpmEl = $("#rec-wpm-pill");
    if (!durEl || !wcEl || !wpmEl) return;
    const sec = state.recorder.seconds;
    const wc = countWords(ta ? ta.value : "");
    const wpm = sec > 3 ? Math.round((wc / sec) * 60) : 0;
    durEl.textContent = `⏱ ${formatTime(sec)}`;
    wcEl.textContent = `📝 ${wc} words`;
    wpmEl.textContent = `⚡ ${wpm} WPM`;
  }

  // --- View 4: Speaking Chapter 5 Voice Practice Studio ---
  function renderSpeakingChapter5Studio() {
    const sets = window.IELTS_SPEAKING_MODULE.practiceSets;
    const activeSet = sets.find((s) => s.id === state.selectedSpeakingSetId) || sets[0];
    const part = state.selectedSpeakingPart;
    const doneIds = new Set(state.progress.submissions.map((s) => s.task_id));

    const partPromptHtml = (() => {
      if (part === 1) {
        return `
          <div class="prompt-badge" style="color:var(--teal);">PART 1 • INTRODUCTION &amp; INTERVIEW (4–5 MINUTES) | Topic: ${escapeHtml(activeSet.part1Topic)}</div>
          <ol style="margin:10px 0 0 20px; line-height:1.85; font-size:0.94rem;">
            ${activeSet.part1Questions.map((q) => `<li><strong>${escapeHtml(q)}</strong></li>`).join("")}
          </ol>
        `;
      }
      if (part === 2) {
        return `
          <div class="prompt-badge" style="color:var(--crimson);">PART 2 • INDIVIDUAL LONG TURN (1 MIN PREP + 2 MIN SPEAKING)</div>
          <div class="cue-card-box">
            <p style="font-weight:800; font-size:1rem; color:var(--navy); margin-bottom:8px;">${escapeHtml(activeSet.part2Cue.prompt)}</p>
            <p style="font-size:0.88rem; margin-bottom:4px;">You should say:</p>
            <ul style="margin:0 0 8px 20px; font-size:0.92rem;">
              ${activeSet.part2Cue.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>
            <p style="font-weight:700; font-size:0.92rem; margin:0;">${escapeHtml(activeSet.part2Cue.closing)}</p>
          </div>
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin:10px 0;">
            <span id="prep-timer-display" class="rec-metric-pill">01:00</span>
            <button type="button" id="btn-start-prep" class="btn btn-outline btn-sm">⏱ Mulai 1 Menit Persiapan</button>
          </div>
          <textarea class="transcript-area" style="min-height:76px; font-size:0.85rem;" placeholder="Catatan singkat 1 menit (5 Ws + 1 H keywords — bukan kalimat penuh)..."></textarea>
        `;
      }
      return `
        <div class="prompt-badge" style="color:var(--purple);">PART 3 • TWO-WAY ABSTRACT DISCUSSION (4–5 MINUTES)</div>
        <ol style="margin:10px 0 0 20px; line-height:1.85; font-size:0.94rem;">
          ${activeSet.part3Questions.map((q) => `<li><strong>${escapeHtml(q)}</strong></li>`).join("")}
        </ol>
      `;
    })();

    $("#view-container").innerHTML = `
      <div class="chapter-header-banner" style="background:linear-gradient(120deg, #0d4a44 0%, #13294b 100%);">
        <div class="chapter-kicker">SPEAKING CHAPTER 5 • VOICE PRACTICE BANK &amp; AI EXAMINER</div>
        <h2>🎙️ Interactive Speaking Practice Studio (5 Complete Exam Sets)</h2>
        <p>Pilih Set Latihan &amp; Part 1/2/3, klik <strong>Mulai Rekam Suara</strong>, dengarkan kembali rekaman Anda, lalu klik <strong>Submit</strong> untuk penilaian AI berbasis <strong>IELTS Speaking Band Descriptors</strong>.</p>
      </div>

      <div class="card" style="margin-bottom:18px;">
        <div class="card-title">Pilih Practice Set (1–5)</div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:8px; margin-top:10px;">
          ${sets.map((s) => {
            const countDone = [1, 2, 3].filter((p) => doneIds.has(`${s.id}-p${p}`)).length;
            return `
              <button type="button" class="practice-task-btn ${s.id === activeSet.id ? "active" : ""}" data-sp-set="${s.id}">
                <div>
                  <div style="font-size:0.68rem; font-weight:800; color:var(--teal);">${escapeHtml(s.badge)}</div>
                  <div style="font-size:0.84rem; font-weight:700; color:var(--navy);">${escapeHtml(s.title)}</div>
                </div>
                <span style="font-size:0.75rem; font-weight:700; color:var(--muted);">${countDone}/3</span>
              </button>
            `;
          }).join("")}
        </div>
      </div>

      <div class="step-tabs">
        <button type="button" class="step-tab ${part === 1 ? "active" : ""}" data-sp-part="1">Part 1: Interview ${doneIds.has(`${activeSet.id}-p1`) ? "✅" : ""}</button>
        <button type="button" class="step-tab ${part === 2 ? "active" : ""}" data-sp-part="2">Part 2: 2-Min Long Turn ${doneIds.has(`${activeSet.id}-p2`) ? "✅" : ""}</button>
        <button type="button" class="step-tab ${part === 3 ? "active" : ""}" data-sp-part="3">Part 3: Abstract Discussion ${doneIds.has(`${activeSet.id}-p3`) ? "✅" : ""}</button>
      </div>

      <div class="studio-split">
        <div class="card">
          <h3 style="font-size:1.1rem; color:var(--navy); font-weight:800; margin-bottom:10px;">Set ${activeSet.number}: ${escapeHtml(activeSet.title)}</h3>
          ${partPromptHtml}
          <div class="callout" style="margin-top:14px; margin-bottom:0;">
            <strong>Speaking Focus:</strong> ${escapeHtml(activeSet.speakingFocus)}
          </div>
        </div>

        <div class="recorder-box">
          <div class="recorder-stage">
            <button type="button" id="btn-toggle-record" class="btn-record">
              <span class="rec-dot"></span> 🎙️ Mulai Rekam Suara
            </button>
            <div class="rec-metrics">
              <span id="rec-dur-pill" class="rec-metric-pill">⏱ 00:00</span>
              <span id="rec-wc-pill" class="rec-metric-pill">📝 0 words</span>
              <span id="rec-wpm-pill" class="rec-metric-pill">⚡ 0 WPM</span>
            </div>
            <div id="recorded-audio-wrap" class="hidden" style="margin-top:14px;">
              <div style="font-size:0.78rem; font-weight:700; color:var(--teal); margin-bottom:6px;">🔊 Putar Ulang Rekaman Suara Anda:</div>
              <audio id="recorded-audio-player" controls style="width:100%; height:38px;"></audio>
            </div>
          </div>

          <div style="padding:16px 18px;">
            <label for="speaking-transcript" style="display:block; font-size:0.82rem; font-weight:700; color:var(--navy); margin-bottom:6px;">
              Transkrip Otomatis (Live Speech-to-Text — dapat diedit jika perlu):
            </label>
            <textarea id="speaking-transcript" class="transcript-area" placeholder="Saat Anda menekan 'Mulai Rekam Suara' dan berbicara dalam bahasa Inggris, transkrip otomatis akan muncul di sini secara real-time..."></textarea>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-top:12px;">
              <button type="button" id="btn-reset-recording" class="btn btn-outline btn-sm">↺ Reset Rekaman</button>
              <button type="button" id="btn-submit-speaking" class="btn btn-primary">
                🤖 Submit &amp; Evaluasi AI Speaking Examiner
              </button>
            </div>
          </div>
        </div>
      </div>

      <div id="sp-ai-feedback-host"></div>
    `;

    $$("[data-sp-set]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopVoiceRecording(true);
        stopPrepTimer();
        state.selectedSpeakingSetId = btn.dataset.spSet;
        state.lastSpeakingFeedback = null;
        renderSpeakingChapter5Studio();
      });
    });

    $$("[data-sp-part]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopVoiceRecording(true);
        stopPrepTimer();
        state.selectedSpeakingPart = Number(btn.dataset.spPart);
        state.lastSpeakingFeedback = null;
        renderSpeakingChapter5Studio();
      });
    });

    const prepBtn = $("#btn-start-prep");
    if (prepBtn) prepBtn.addEventListener("click", startPrepTimer);

    $("#btn-toggle-record").addEventListener("click", () => {
      if (state.recorder.isRecording) stopVoiceRecording(false);
      else startVoiceRecording();
    });

    $("#speaking-transcript").addEventListener("input", updateSpeakingMetrics);

    $("#btn-reset-recording").addEventListener("click", () => {
      stopVoiceRecording(true);
      state.recorder.seconds = 0;
      state.recorder.finalTranscript = "";
      state.recorder.audioBase64 = null;
      state.recorder.audioMime = null;
      state.recorder.confidences = [];
      $("#speaking-transcript").value = "";
      $("#recorded-audio-wrap").classList.add("hidden");
      updateRecordingUI();
      updateSpeakingMetrics();
    });

    $("#btn-submit-speaking").addEventListener("click", async () => {
      if (state.recorder.isRecording) stopVoiceRecording(true);
      const transcript = $("#speaking-transcript").value.trim();
      if (!transcript && !state.recorder.audioBase64) {
        showToast("Rekam suara Anda terlebih dahulu sebelum menekan Submit.");
        return;
      }

      const btn = $("#btn-submit-speaking");
      btn.disabled = true;
      btn.textContent = "⏳ AI Speaking Examiner sedang menilai...";

      try {
        const confs = state.recorder.confidences;
        const avgConf = confs.length ? confs.reduce((a, b) => a + b, 0) / confs.length : 0;
        const res = await api("/api/speaking/submit", {
          method: "POST",
          body: JSON.stringify({
            set_id: activeSet.id,
            part_number: part,
            transcript,
            duration_seconds: state.recorder.seconds || Math.max(15, Math.round(countWords(transcript) / 2.2)),
            audio_base64: state.recorder.audioBase64,
            audio_mime: state.recorder.audioMime,
            avg_confidence: avgConf,
            gemini_api_key: localStorage.getItem("ielts_gemini_api_key") || ""
          })
        });
        state.progress = res.progress;
        state.lastSpeakingFeedback = res.feedback;
        renderSidebar();
        $("#sp-ai-feedback-host").innerHTML = renderFeedbackReportHtml(res.feedback, `Speaking Set ${activeSet.number} (Part ${part}) — ${activeSet.title}`);
        $("#sp-ai-feedback-host").scrollIntoView({ behavior: "smooth", block: "start" });
        showToast(`Evaluasi Speaking selesai! Overall Band: ${res.feedback.overall_band.toFixed(1)}`);
      } catch (err) {
        showToast(err.message);
      } finally {
        btn.disabled = false;
        btn.textContent = "🤖 Submit & Evaluasi AI Speaking Examiner";
      }
    });

    if (state.lastSpeakingFeedback) {
      $("#sp-ai-feedback-host").innerHTML = renderFeedbackReportHtml(
        state.lastSpeakingFeedback,
        `Speaking Set ${activeSet.number} (Part ${part}) — ${activeSet.title}`
      );
    }
  }

  // --- Timer Engine for Chapter 6 ---
  function stopTimer() {
    if (state.timer.intervalId) {
      clearInterval(state.timer.intervalId);
      state.timer.intervalId = null;
    }
    state.timer.running = false;
  }

  function resetTimer(minutes) {
    stopTimer();
    state.timer.initialSec = minutes * 60;
    state.timer.remainingSec = minutes * 60;
    state.timer.elapsedSec = 0;
    updateTimerDisplay();
  }

  function toggleTimer() {
    if (state.timer.running) {
      stopTimer();
    } else {
      state.timer.running = true;
      state.timer.intervalId = setInterval(() => {
        if (state.timer.remainingSec > 0) {
          state.timer.remainingSec -= 1;
          state.timer.elapsedSec += 1;
          updateTimerDisplay();
        } else {
          stopTimer();
          showToast("⏰ Waktu latihan habis! Anda dapat langsung menekan Submit untuk evaluasi AI.");
        }
      }, 1000);
    }
    updateTimerDisplay();
  }

  function updateTimerDisplay() {
    const disp = $("#studio-timer-display");
    const btn = $("#btn-timer-toggle");
    if (!disp || !btn) return;
    disp.textContent = formatTime(state.timer.remainingSec);
    disp.classList.toggle("warning", state.timer.remainingSec <= 300);
    btn.textContent = state.timer.running ? "⏸ Pause" : "▶ Start Timer";
  }

  // --- View 5: Chapter 6 Practice Bank & AI Examiner Studio ---
  function renderChapter6Studio() {
    const tasks = window.IELTS_WRITING_MODULE.practiceTasks;
    const t1Tasks = tasks.filter((t) => t.taskNumber === 1);
    const t2Tasks = tasks.filter((t) => t.taskNumber === 2);
    const activeTask = tasks.find((t) => t.id === state.selectedTaskId) || t1Tasks[0];
    const doneIds = new Set(state.progress.submissions.map((s) => s.task_id));

    resetTimer(activeTask.timeMinutes);

    const visualHtml = (() => {
      if (activeTask.visualType === "table" && activeTask.table) {
        return `
          <div class="data-table-wrap">
            <table class="data-table">
              <thead><tr>${activeTask.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead>
              <tbody>
                ${activeTask.table.rows.map((r) => `<tr>${r.map((c, idx) => `<td>${idx === 0 ? `<strong>${escapeHtml(c)}</strong>` : escapeHtml(c)}</td>`).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
          <div class="figure-caption" style="text-align:center; margin-bottom:10px;">${escapeHtml(activeTask.caption)}</div>
        `;
      }
      if (activeTask.visualType === "image" && activeTask.image) {
        return `
          <div class="figure-box">
            <img src="${activeTask.image}" alt="${escapeHtml(activeTask.title)}" />
            <div class="figure-caption">${escapeHtml(activeTask.caption)}</div>
          </div>
        `;
      }
      return "";
    })();

    const savedDraft = state.drafts[activeTask.id] || "";
    const initialWords = countWords(savedDraft);

    $("#view-container").innerHTML = `
      <div class="chapter-header-banner">
        <div class="chapter-kicker">CHAPTER 6 • IELTS WRITING PRACTICE BANK &amp; AI EXAMINER</div>
        <h2>Timed Practice Studio (10 Authentic Exam Tasks)</h2>
        <p>Pilih salah satu soal Task 1 (20 menit, 150+ kata) atau Task 2 (40 menit, 250+ kata), tulis jawaban Anda, lalu klik <strong>Submit</strong> untuk mendapatkan penilaian Band &amp; 4 Key Features dari AI Examiner.</p>
      </div>

      <div class="practice-selector">
        <div class="practice-group-box">
          <div class="card-title">📊 Writing Task 1 (5 Tasks • 20 min • 150+ words)</div>
          <div class="practice-task-list">
            ${t1Tasks.map((t, i) => `
              <button type="button" class="practice-task-btn ${t.id === activeTask.id ? "active" : ""}" data-select-task="${t.id}">
                <div>
                  <div style="font-size:0.7rem; font-weight:800; color:var(--teal);">${escapeHtml(t.badge)}</div>
                  <div style="font-size:0.86rem; font-weight:700; color:var(--navy);">${i + 1}. ${escapeHtml(t.title)}</div>
                </div>
                <span style="font-size:0.8rem;">${doneIds.has(t.id) ? "✅" : "○"}</span>
              </button>
            `).join("")}
          </div>
        </div>

        <div class="practice-group-box">
          <div class="card-title">📝 Writing Task 2 (5 Essays • 40 min • 250+ words)</div>
          <div class="practice-task-list">
            ${t2Tasks.map((t, i) => `
              <button type="button" class="practice-task-btn ${t.id === activeTask.id ? "active" : ""}" data-select-task="${t.id}">
                <div>
                  <div style="font-size:0.7rem; font-weight:800; color:var(--purple);">${escapeHtml(t.badge)}</div>
                  <div style="font-size:0.86rem; font-weight:700; color:var(--navy);">${i + 1}. ${escapeHtml(t.title)}</div>
                </div>
                <span style="font-size:0.8rem;">${doneIds.has(t.id) ? "✅" : "○"}</span>
              </button>
            `).join("")}
          </div>
        </div>
      </div>

      <div class="studio-split">
        <div class="card">
          <div class="prompt-badge" style="color:var(--crimson);">${escapeHtml(activeTask.badge)}</div>
          <h3 style="font-size:1.12rem; color:var(--navy); font-weight:800; margin-bottom:10px;">${escapeHtml(activeTask.title)}</h3>
          <div style="white-space:pre-line; font-size:0.93rem; background:#f8fafc; padding:14px 16px; border-radius:9px; border:1px solid var(--border); margin-bottom:12px;">
            ${escapeHtml(activeTask.prompt)}
          </div>
          <div style="font-size:0.84rem; color:var(--crimson); font-weight:700; margin-bottom:10px;">
            ⏱ Suggested time: ${activeTask.timeMinutes} minutes • Write at least ${activeTask.minWords} words.
          </div>
          ${visualHtml}
          <div class="callout" style="margin-bottom:0;">
            <strong>Planning Focus:</strong> ${escapeHtml(activeTask.planningFocus)}
          </div>
        </div>

        <div>
          <div class="studio-toolbar">
            <div class="timer-group">
              <span id="studio-timer-display" class="timer-display">${formatTime(activeTask.timeMinutes * 60)}</span>
              <button type="button" id="btn-timer-toggle" class="btn btn-teal btn-sm">▶ Start Timer</button>
              <button type="button" id="btn-timer-reset" class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.1); color:#fff; border-color:rgba(255,255,255,0.25);">↺ Reset</button>
            </div>
            <div id="studio-word-count" class="word-counter-pill ${initialWords >= activeTask.minWords ? "met" : ""}">
              ${initialWords} / ${activeTask.minWords}+ words
            </div>
          </div>
          <textarea id="studio-textarea" class="writing-textarea" placeholder="Ketik jawaban IELTS Writing Anda di sini... Tekan Enter dua kali untuk membuat paragraf yang jelas.">${escapeHtml(savedDraft)}</textarea>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; margin-top:12px; flex-wrap:wrap;">
            <span class="muted-text" style="font-size:0.8rem;">Draft otomatis tersimpan di browser Anda.</span>
            <div style="display:flex; gap:10px;">
              <button type="button" id="btn-clear-draft" class="btn btn-outline btn-sm">Bersihkan</button>
              <button type="button" id="btn-submit-essay" class="btn btn-primary">
                🤖 Submit &amp; Evaluasi AI Examiner
              </button>
            </div>
          </div>
        </div>
      </div>

      <div id="ai-feedback-host"></div>
    `;

    // Bind task selection
    $$("[data-select-task]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedTaskId = btn.dataset.selectTask;
        state.lastFeedback = null;
        renderChapter6Studio();
      });
    });

    // Bind timer
    $("#btn-timer-toggle").addEventListener("click", toggleTimer);
    $("#btn-timer-reset").addEventListener("click", () => resetTimer(activeTask.timeMinutes));

    // Bind live word counter & draft auto-save
    const ta = $("#studio-textarea");
    const wcPill = $("#studio-word-count");
    ta.addEventListener("input", () => {
      const text = ta.value;
      const wc = countWords(text);
      wcPill.textContent = `${wc} / ${activeTask.minWords}+ words`;
      wcPill.classList.toggle("met", wc >= activeTask.minWords);
      state.drafts[activeTask.id] = text;
      localStorage.setItem("ielts_lms_drafts", JSON.stringify(state.drafts));
      if (!state.timer.running && wc >= 1 && state.timer.elapsedSec === 0) {
        toggleTimer();
      }
    });

    $("#btn-clear-draft").addEventListener("click", () => {
      ta.value = "";
      state.drafts[activeTask.id] = "";
      localStorage.setItem("ielts_lms_drafts", JSON.stringify(state.drafts));
      wcPill.textContent = `0 / ${activeTask.minWords}+ words`;
      wcPill.classList.remove("met");
    });

    // Bind Submit to AI Examiner
    $("#btn-submit-essay").addEventListener("click", async () => {
      const essayText = ta.value.trim();
      if (!essayText) {
        showToast("Tuliskan jawaban Anda terlebih dahulu sebelum submit.");
        return;
      }
      const btn = $("#btn-submit-essay");
      btn.disabled = true;
      btn.textContent = "⏳ AI Examiner sedang menilai...";
      stopTimer();

      try {
        const res = await api("/api/practice/submit", {
          method: "POST",
          body: JSON.stringify({
            task_id: activeTask.id,
            essay_text: essayText,
            duration_seconds: state.timer.elapsedSec,
            gemini_api_key: localStorage.getItem("ielts_gemini_api_key") || ""
          })
        });
        state.progress = res.progress;
        state.lastFeedback = res.feedback;
        renderSidebar();
        $("#ai-feedback-host").innerHTML = renderFeedbackReportHtml(res.feedback, activeTask.title);
        $("#ai-feedback-host").scrollIntoView({ behavior: "smooth", block: "start" });
        showToast(`Evaluasi selesai! Overall Band: ${res.feedback.overall_band.toFixed(1)}`);
      } catch (err) {
        showToast(err.message);
      } finally {
        btn.disabled = false;
        btn.textContent = "🤖 Submit & Evaluasi AI Examiner";
      }
    });

    if (state.lastFeedback) {
      $("#ai-feedback-host").innerHTML = renderFeedbackReportHtml(state.lastFeedback, activeTask.title);
    }
  }

  // --- Shared AI Feedback Renderer (Used in Chapter 6 & Dashboard Modal) ---
  function renderFeedbackReportHtml(fb, taskTitle) {
    const modeLabel = fb.evaluator_mode === "gemini-audio-ai"
      ? "✨ Evaluated by Gemini Multimodal Audio Examiner (Official Band Descriptors)"
      : fb.evaluator_mode === "gemini-ai"
        ? "✨ Evaluated by Gemini AI Examiner (Official Band Descriptors)"
        : "🤖 Evaluated by Built-in IELTS Band Descriptor Examiner";

    return `
      <div class="feedback-panel">
        <div class="feedback-top">
          <div style="flex:1;">
            <div style="font-size:0.75rem; font-weight:800; color:var(--teal); letter-spacing:0.06em; text-transform:uppercase;">${modeLabel}</div>
            <h3 style="font-size:1.25rem; color:var(--navy); font-weight:800; margin:4px 0;">AI Examiner Feedback — ${escapeHtml(taskTitle)}</h3>
            <p style="font-size:0.92rem; color:#334155;">${escapeHtml(fb.examiner_summary)}</p>
            ${fb.ai_fallback_note ? `<p style="font-size:0.78rem; color:var(--amber); margin-top:4px;">ℹ ${escapeHtml(fb.ai_fallback_note)}</p>` : ""}
          </div>
          <div class="overall-band-box">
            <div class="overall-band-label">OVERALL BAND</div>
            <div class="overall-band-num">${Number(fb.overall_band).toFixed(1)}</div>
            <div style="font-size:0.74rem; color:#cbd5e1; margin-top:3px;">${fb.word_count || 0} words</div>
          </div>
        </div>

        <div class="criteria-feedback-grid">
          ${(fb.criteria || []).map((c) => `
            <div class="criterion-card">
              <div class="criterion-head">
                <div class="criterion-name">${escapeHtml(c.key)} — ${escapeHtml(c.name)}</div>
                <span class="band-pill ${bandClass(c.band)}">Band ${c.band}</span>
              </div>
              <p style="font-size:0.86rem; color:#334155; margin-bottom:10px;">${escapeHtml(c.comment)}</p>

              <div style="font-size:0.76rem; font-weight:800; color:#065f46; text-transform:uppercase; letter-spacing:0.04em;">✓ Positive Features</div>
              <ul class="feat-list pos">
                ${(c.positive_features || []).map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
              </ul>

              <div style="font-size:0.76rem; font-weight:800; color:#9a3412; text-transform:uppercase; letter-spacing:0.04em; margin-top:8px;">⚠ Negative / Band-Limiting Features</div>
              <ul class="feat-list neg">
                ${(c.negative_features || []).map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
              </ul>

              ${c.descriptor_anchor ? `<div class="descriptor-anchor"><strong>May 2023 Descriptor:</strong> ${escapeHtml(c.descriptor_anchor)}</div>` : ""}
            </div>
          `).join("")}
        </div>

        ${fb.actionable_tips && fb.actionable_tips.length ? `
          <div class="callout purple" style="margin-bottom:0;">
            <strong>🎯 Actionable Next Steps to Improve Your Band:</strong>
            <ul style="margin:6px 0 0 18px;">
              ${fb.actionable_tips.map((tip) => `<li>${escapeHtml(tip)}</li>`).join("")}
            </ul>
          </div>
        ` : ""}
      </div>
    `;
  }

  function openFeedbackModal(sub) {
    $("#feedback-modal-title").textContent = `Rekap Latihan — ${sub.task_title}`;
    $("#feedback-modal-body").innerHTML = `
      ${renderFeedbackReportHtml(sub.feedback, sub.task_title)}
      <div class="card" style="margin-top:16px; background:#f8fafc;">
        <div class="card-title" style="font-size:0.95rem;">📄 Jawaban Peserta (${sub.word_count} kata • ${formatDate(sub.created_at)})</div>
        <div style="white-space:pre-wrap; font-size:0.88rem; color:#334155; margin-top:8px;">${escapeHtml(sub.essay_text)}</div>
      </div>
    `;
    $("#feedback-modal").classList.remove("hidden");
  }

  // --- Global UI Wiring ---
  function initGlobalHandlers() {
    $$(".nav-item[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => navigate(btn.dataset.nav));
    });

    const syncLangButtons = () => {
      $$(".lang-btn[data-lang]").forEach((b) => b.classList.toggle("active", b.dataset.lang === state.lang));
    };
    syncLangButtons();
    $$(".lang-btn[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.lang;
        if (nextLang === state.lang) return;
        state.lang = nextLang;
        localStorage.setItem("ielts_lms_lang", nextLang);
        syncLangButtons();
        showToast(nextLang === "id" ? "Bahasa penjelasan: Bahasa Indonesia (contoh tetap English)" : "Explanation language: English");
        if (state.user) navigate(state.currentView);
      });
    });

    $("#btn-logout").addEventListener("click", async () => {
      try { await api("/api/auth/logout", { method: "POST" }); } catch {}
      logoutLocal();
      showToast("Anda telah keluar dari akun.");
    });

    $("#btn-mobile-menu").addEventListener("click", () => {
      $(".sidebar").classList.toggle("open");
    });

    $("#close-feedback-modal").addEventListener("click", () => {
      $("#feedback-modal").classList.add("hidden");
    });
    $("#feedback-modal").addEventListener("click", (e) => {
      if (e.target.id === "feedback-modal") $("#feedback-modal").classList.add("hidden");
    });

    // AI Settings modal
    $("#btn-ai-settings").addEventListener("click", () => {
      $("#input-gemini-key").value = localStorage.getItem("ielts_gemini_api_key") || "";
      $("#settings-modal").classList.remove("hidden");
    });
    $("#close-settings-modal").addEventListener("click", () => {
      $("#settings-modal").classList.add("hidden");
    });
    $("#btn-save-gemini-key").addEventListener("click", () => {
      const val = $("#input-gemini-key").value.trim();
      if (val) localStorage.setItem("ielts_gemini_api_key", val);
      else localStorage.removeItem("ielts_gemini_api_key");
      updateAiStatusPill();
      $("#settings-modal").classList.add("hidden");
      showToast(val ? "Gemini API Key disimpan." : "Menggunakan Built-in IELTS Rubric Examiner.");
    });
    $("#btn-clear-gemini-key").addEventListener("click", () => {
      localStorage.removeItem("ielts_gemini_api_key");
      $("#input-gemini-key").value = "";
      updateAiStatusPill();
      showToast("Gemini API Key dihapus.");
    });
  }

  // --- Boot ---
  document.addEventListener("DOMContentLoaded", () => {
    initAuthHandlers();
    initGlobalHandlers();
    if (state.token) {
      bootAuthenticatedApp();
    } else {
      $("#auth-screen").classList.remove("hidden");
    }
  });
})();
