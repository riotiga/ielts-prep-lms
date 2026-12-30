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
    lastReadingResult: null,
    lastListeningResult: null,
    bdTask: "task1",
    bdShowAll: false,
    spShowAllBands: false,
    selectedListeningSetId: "ls-s1",
    selectedReadingSetId: "rd-s1",
    selectedSpeakingSetId: "sp-set1",
    selectedSpeakingPart: 1,
    recapFilter: "all",
    lang: localStorage.getItem("ielts_lms_lang") || "id",
    fontSize: localStorage.getItem("ielts_lms_font_size") || "md",
    theme: localStorage.getItem("ielts_lms_theme") || "light",
    sidebarCollapsed: localStorage.getItem("ielts_lms_sidebar_collapsed") === "1",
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
    const intro = state.progress.modules.intro || { completed_chapters: [], unlocked_chapters: ["intro1"], total_chapters: 1, completion_percent: 0 };
    const introBadge = $("#sidebar-intro-badge");
    if (introBadge) introBadge.textContent = intro.completed_chapters.includes("intro1") ? "✓" : "Video";
    const ls = state.progress.modules.listening || { completed_chapters: [], unlocked_chapters: ["ls1", "ls2", "ls3", "ls4"], total_chapters: 4, completion_percent: 0 };
    const rd = state.progress.modules.reading || { completed_chapters: [], unlocked_chapters: ["rd1", "rd2", "rd3", "rd4"], total_chapters: 4, completion_percent: 0 };
    const w = state.progress.modules.writing;
    const sp = state.progress.modules.speaking || { completed_chapters: [], unlocked_chapters: ["sp1", "sp2", "sp3", "sp4", "sp5"], total_chapters: 5, completion_percent: 0 };
    const vc = state.progress.modules.vocabulary || { completed_chapters: [], unlocked_chapters: ["vc1", "vc2", "vc3", "vc4"], total_chapters: 4, completion_percent: 0 };
    const lsPctEl = $("#sidebar-listening-pct");
    if (lsPctEl) lsPctEl.textContent = `${ls.completion_percent}%`;
    const rdPctEl = $("#sidebar-reading-pct");
    if (rdPctEl) rdPctEl.textContent = `${rd.completion_percent}%`;
    $("#sidebar-writing-pct").textContent = `${w.completion_percent}%`;
    const spPctEl = $("#sidebar-speaking-pct");
    if (spPctEl) spPctEl.textContent = `${sp.completion_percent}%`;
    const vcPctEl = $("#sidebar-vocabulary-pct");
    if (vcPctEl) vcPctEl.textContent = `${vc.completion_percent}%`;

    const buildSubnav = (hostEl, moduleKey, chapters, modProgress) => {
      if (!hostEl) return;
      hostEl.innerHTML = chapters.map((ch) => {
        const isDone = modProgress.completed_chapters.includes(ch.id);
        const isActive = state.currentView === `${moduleKey}:${ch.id}`;
        const icon = isDone ? "✅" : (moduleKey === "listening" ? "🎧" : moduleKey === "speaking" ? "🎙️" : moduleKey === "reading" ? "📖" : moduleKey === "vocabulary" ? "📚" : "✍️");
        return `
          <button class="subnav-item ${isActive ? "active" : ""} ${isDone ? "completed" : ""}"
            data-mod-nav="${moduleKey}:${ch.id}">
            <span class="subnav-status">${icon}</span>
            <span>Ch ${ch.number}: ${escapeHtml(ch.title.split(" (")[0])}</span>
          </button>
        `;
      }).join("");

      hostEl.querySelectorAll("[data-mod-nav]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const [mKey, chId] = btn.dataset.modNav.split(":");
          navigate(`${mKey}:${chId}`);
        });
      });
    };

    buildSubnav($("#sidebar-listening-chapters"), "listening", window.IELTS_LISTENING_MODULE.chapters, ls);
    buildSubnav($("#sidebar-reading-chapters"), "reading", window.IELTS_READING_MODULE.chapters, rd);
    buildSubnav($("#sidebar-writing-chapters"), "writing", window.IELTS_WRITING_MODULE.chapters, w);
    buildSubnav($("#sidebar-speaking-chapters"), "speaking", window.IELTS_SPEAKING_MODULE.chapters, sp);
    if (window.IELTS_VOCABULARY_MODULE) {
      buildSubnav($("#sidebar-vocabulary-chapters"), "vocabulary", window.IELTS_VOCABULARY_MODULE.chapters, vc);
    }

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
    } else if (view === "intro-ielts") {
      $("#topbar-breadcrumb").textContent = state.lang === "en" ? "Introduction to IELTS — Video & Summary" : "Introduction to IELTS — Video & Rangkuman";
      const introProg = state.progress.modules.intro || { completed_chapters: [] };
      const isDone = introProg.completed_chapters.includes("intro1");
      $("#view-container").innerHTML = window.IntroIeltsRenderer.render(state.lang, isDone);
      window.IntroIeltsRenderer.bindInteractive({
        onBackDash: () => navigate("dashboard"),
        onComplete: async () => {
          try {
            if (!isDone) {
              state.progress = await api("/api/progress/complete", {
                method: "POST",
                body: JSON.stringify({ module_id: "intro", chapter_id: "intro1" })
              });
              renderSidebar();
              showToast(state.lang === "en" ? "Introduction to IELTS marked complete!" : "Introduction to IELTS selesai!");
            }
            navigate("listening-overview");
          } catch (err) {
            showToast(err.message || "Error");
          }
        }
      });
    } else if (view === "listening-overview") {
      $("#topbar-breadcrumb").textContent = "Listening Module — Daftar Bab";
      renderModuleOverview("listening");
    } else if (view === "reading-overview") {
      $("#topbar-breadcrumb").textContent = "Reading Module — Daftar Bab";
      renderModuleOverview("reading");
    } else if (view === "writing-overview") {
      $("#topbar-breadcrumb").textContent = "Writing Module — Daftar Bab";
      renderModuleOverview("writing");
    } else if (view === "speaking-overview") {
      $("#topbar-breadcrumb").textContent = "Speaking Module — Daftar Bab";
      renderModuleOverview("speaking");
    } else if (view === "vocabulary-overview") {
      $("#topbar-breadcrumb").textContent = "Vocabulary & Lexical Supplement — Daftar Bab";
      renderModuleOverview("vocabulary");
    } else if (view.startsWith("listening:")) {
      const chId = view.split(":")[1];
      const ch = window.IELTS_LISTENING_MODULE.chapters.find((c) => c.id === chId);
      $("#topbar-breadcrumb").textContent = `Listening Module / Chapter ${ch.number}: ${ch.title}`;
      if (chId === "ls4") renderListeningChapter4Studio();
      else renderLessonView("listening", ch);
    } else if (view.startsWith("reading:")) {
      const chId = view.split(":")[1];
      const ch = window.IELTS_READING_MODULE.chapters.find((c) => c.id === chId);
      $("#topbar-breadcrumb").textContent = `Reading Module / Chapter ${ch.number}: ${ch.title}`;
      if (chId === "rd4") renderReadingChapter4Studio();
      else renderLessonView("reading", ch);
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
    } else if (view.startsWith("vocabulary:")) {
      const chId = view.split(":")[1];
      const ch = window.IELTS_VOCABULARY_MODULE.chapters.find((c) => c.id === chId);
      $("#topbar-breadcrumb").textContent = `Vocabulary Supplement / Chapter ${ch.number}: ${ch.title}`;
      if (chId === "vc5" && window.VocabularyPracticeStudio) {
        window.VocabularyPracticeStudio.render({
          container: $("#view-container"),
          apiFetch: api,
          lang: state.lang,
          onProgressUpdated: (prog) => {
            state.progress = prog;
            renderSidebar();
          },
          showToast
        });
      } else {
        renderLessonView("vocabulary", ch);
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // --- View 1: Dashboard ---
  function renderDashboard() {
    const ls = state.progress.modules.listening || { completed_chapters: [], unlocked_chapters: ["ls1"], total_chapters: 4, completion_percent: 0 };
    const rd = state.progress.modules.reading || { completed_chapters: [], unlocked_chapters: ["rd1"], total_chapters: 4, completion_percent: 0 };
    const w = state.progress.modules.writing;
    const sp = state.progress.modules.speaking || { completed_chapters: [], unlocked_chapters: ["sp1", "sp2", "sp3", "sp4", "sp5"], total_chapters: 5, completion_percent: 0 };
    const vc = state.progress.modules.vocabulary || { completed_chapters: [], unlocked_chapters: ["vc1", "vc2", "vc3", "vc4"], total_chapters: 4, completion_percent: 0 };
    const st = state.progress.stats;
    const allSubs = state.progress.submissions || [];
    const filteredSubs = state.recapFilter === "all"
      ? allSubs
      : allSubs.filter((s) => (s.module_id || "writing") === state.recapFilter);

    const totalDone = ls.completed_chapters.length + rd.completed_chapters.length + w.completed_chapters.length + sp.completed_chapters.length + vc.completed_chapters.length;
    const totalCh = ls.total_chapters + rd.total_chapters + w.total_chapters + sp.total_chapters + vc.total_chapters;
    const totalPct = Math.round((totalDone / Math.max(1, totalCh)) * 100);

    const nextLs = window.IELTS_LISTENING_MODULE.chapters.find(
      (c) => ls.unlocked_chapters.includes(c.id) && !ls.completed_chapters.includes(c.id)
    ) || window.IELTS_LISTENING_MODULE.chapters[window.IELTS_LISTENING_MODULE.chapters.length - 1];

    $("#view-container").innerHTML = `
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:14px; margin-bottom:20px;">
        <div>
          <h1 style="font-size:1.55rem; font-weight:800; color:var(--navy);">Selamat datang, ${escapeHtml(state.user.full_name)} 👋</h1>
          <p class="muted-text">Pantau progres keempat modul IELTS (Listening, Reading, Writing &amp; Speaking), perkembangan Band, dan rekap latihan.</p>
        </div>
        <button class="btn btn-primary" id="btn-continue-learning">
          Lanjut Listening: Ch ${nextLs.number} →
        </button>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card crimson">
          <div class="kpi-label">Progress Keseluruhan</div>
          <div class="kpi-value">${totalPct}%</div>
          <div class="kpi-sub">${totalDone} dari ${totalCh} bab (4 Modul + Suplemen)</div>
        </div>
        <div class="kpi-card teal">
          <div class="kpi-label">Rata-Rata Band</div>
          <div class="kpi-value">${st.avg_overall_band ? st.avg_overall_band.toFixed(1) : "—"}</div>
          <div class="kpi-sub">Target Anda: Band ${Number(state.user.target_band).toFixed(1)}</div>
        </div>
        <div class="kpi-card purple">
          <div class="kpi-label">Band Tertinggi</div>
          <div class="kpi-value">${st.best_overall_band ? st.best_overall_band.toFixed(1) : "—"}</div>
          <div class="kpi-sub">${st.total_submissions} total latihan selesai</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Bank Soal Dikerjakan</div>
          <div class="kpi-value">${st.unique_tasks_completed}/${st.total_practice_tasks}</div>
          <div class="kpi-sub">L (9) • R (12) • W (10) • S (15)</div>
        </div>
      </div>

      <div class="charts-grid" style="grid-template-columns: 0.85fr 1.65fr;">
        <div class="card">
          <div class="card-title">Progress Modul</div>
          ${window.LMSCharts.renderProgressDonut(totalPct, totalDone, totalCh)}
        </div>
        <div class="card">
          <div class="card-title">Grafik Perkembangan Band Score</div>
          <div class="muted-text" style="font-size:0.78rem; margin-bottom:6px;">Skor Overall Band latihan Listening, Reading, Writing &amp; Speaking vs Target</div>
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
        <div class="card module-banner" style="grid-column: 1 / -1; border-left: 5px solid var(--crimson);">
          <div>
            <span class="module-tag">ORIENTATION • VIDEO &amp; SUMMARY • START HERE</span>
            <h3 style="font-size:1.12rem; color:var(--navy); font-weight:800;">🎓 Introduction to IELTS — Understand the Test Format</h3>
            <p class="muted-text" style="margin-top:4px;">Video panduan resmi British Council (12:12) lengkap dengan tombol lompat timestamp &amp; rangkuman format tes Academic/General Training, Band Scores 0–9, dan 4 keterampilan IELTS.</p>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:6px;">
            <button class="btn btn-primary btn-sm" id="dash-open-intro">🎬 Tonton Video &amp; Baca Rangkuman</button>
          </div>
        </div>

        <div class="card module-banner">
          <div>
            <span class="module-tag" style="background:var(--amber-soft); color:var(--amber);">ACTIVE MODULE • 4 CHAPTERS</span>
            <h3 style="font-size:1.12rem; color:var(--navy); font-weight:800;">🎧 IELTS Listening Preparation</h3>
            <p class="muted-text" style="margin-top:4px;">4 bab (akses terbuka): Format Part 1–4, 6 Tipe Soal, 10 Teknik &amp; Distractor, serta <strong>9 Audio Track Autentik (52 Soal &amp; Timestamp)</strong>.</p>
            <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${ls.completion_percent}%; background:linear-gradient(90deg, #b45309, #f59e0b);"></div></div>
            <div style="font-size:0.8rem; color:var(--muted);">${ls.completed_chapters.length}/${ls.total_chapters} bab selesai (${ls.completion_percent}%)</div>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:6px;">
            <button class="btn btn-navy btn-sm" id="dash-open-listening">Buka Daftar Bab</button>
            <button class="btn btn-outline btn-sm" id="dash-open-ls4">🎧 Buka Listening Practice</button>
          </div>
        </div>

        <div class="card module-banner">
          <div>
            <span class="module-tag" style="background:var(--purple-soft); color:var(--purple);">ACTIVE MODULE • 4 CHAPTERS</span>
            <h3 style="font-size:1.12rem; color:var(--navy); font-weight:800;">📖 IELTS Reading Preparation</h3>
            <p class="muted-text" style="margin-top:4px;">4 bab (akses terbuka): Format &amp; Skor, 11 Tipe Soal Resmi, 9 Strategi &amp; Aturan Teknis, serta <strong>12 Teks Autentik (64 Soal &amp; Pembahasan)</strong>.</p>
            <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${rd.completion_percent}%; background:linear-gradient(90deg, var(--purple), #8b5cf6);"></div></div>
            <div style="font-size:0.8rem; color:var(--muted);">${rd.completed_chapters.length}/${rd.total_chapters} bab selesai (${rd.completion_percent}%)</div>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:6px;">
            <button class="btn btn-navy btn-sm" id="dash-open-reading">Buka Daftar Bab</button>
            <button class="btn btn-outline btn-sm" id="dash-open-rd4">📖 Buka Reading Practice</button>
          </div>
        </div>

        <div class="card module-banner">
          <div>
            <span class="module-tag">ACTIVE MODULE • 9 CHAPTERS</span>
            <h3 style="font-size:1.12rem; color:var(--navy); font-weight:800;">✍️ IELTS Writing Preparation</h3>
            <p class="muted-text" style="margin-top:4px;">9 bab (akses terbuka — termasuk Task 1 &amp; Task 2 Toolkits dan General Academic Mastery) hingga Bab 9 Practice Bank (10 soal &amp; AI Band Examiner).</p>
            <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${w.completion_percent}%"></div></div>
            <div style="font-size:0.8rem; color:var(--muted);">${w.completed_chapters.length}/${w.total_chapters} bab selesai (${w.completion_percent}%)</div>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:6px;">
            <button class="btn btn-navy btn-sm" id="dash-open-writing">Buka Daftar Bab</button>
            <button class="btn btn-outline btn-sm" id="dash-open-ch6">✍️ Buka Writing Practice</button>
          </div>
        </div>

        <div class="card module-banner">
          <div>
            <span class="module-tag" style="background:var(--teal-soft); color:var(--teal);">ACTIVE MODULE • 5 CHAPTERS</span>
            <h3 style="font-size:1.12rem; color:var(--navy); font-weight:800;">🎙️ IELTS Speaking Preparation</h3>
            <p class="muted-text" style="margin-top:4px;">5 bab (akses terbuka): Format Part 1–3, Band Descriptors 0–9, 3 rekaman audio autentik + transkrip, strategi, dan <strong>Voice Recorder AI Examiner</strong>.</p>
            <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${sp.completion_percent}%; background:linear-gradient(90deg, var(--teal), #14b8a6);"></div></div>
            <div style="font-size:0.8rem; color:var(--muted);">${sp.completed_chapters.length}/${sp.total_chapters} bab selesai (${sp.completion_percent}%)</div>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:6px;">
            <button class="btn btn-teal btn-sm" id="dash-open-speaking">Buka Daftar Bab</button>
            <button class="btn btn-outline btn-sm" id="dash-open-sp5">🎙️ Buka Speaking Practice</button>
          </div>
        </div>

        <div class="card module-banner" style="grid-column: 1 / -1;">
          <div>
            <span class="module-tag" style="background:#e0f2fe; color:#0369a1;">SUPPLEMENTARY MODULE • 5 CHAPTERS • OPEN ACCESS</span>
            <h3 style="font-size:1.12rem; color:var(--navy); font-weight:800;">📚 Vocabulary &amp; Lexical Supplement</h3>
            <p class="muted-text" style="margin-top:4px;">Suplemen Lexical Resource untuk Speaking &amp; Writing: <strong>6-Step Method</strong>, <strong>18 Idioms</strong>, <strong>25 Phrasal Verbs</strong>, <strong>30 Collocations</strong>, dan <strong>Bab 5 Practice Lab (Bank 90 Soal Acak Ber-Timer)</strong>.</p>
            <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${vc.completion_percent}%; background:linear-gradient(90deg, #0369a1, #38bdf8);"></div></div>
            <div style="font-size:0.8rem; color:var(--muted);">${vc.completed_chapters.length}/${vc.total_chapters} bab selesai (${vc.completion_percent}%)</div>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:6px;">
            <button class="btn btn-navy btn-sm" id="dash-open-vocab">📚 Buka Daftar Bab</button>
            <button class="btn btn-outline btn-sm" id="dash-open-vc5">🎯 Buka Latihan Vocabulary (90 Soal)</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
          <div>
            <div class="card-title">📋 Rekap Nilai Latihan (Semua 4 Modul)</div>
            <div class="muted-text" style="font-size:0.84rem;">Riwayat seluruh latihan yang telah disubmit beserta skor Band dan detail pembahasan/feedback.</div>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="step-tab ${state.recapFilter === "all" ? "active" : ""}" data-recap-filter="all">Semua (${allSubs.length})</button>
            <button type="button" class="step-tab ${state.recapFilter === "listening" ? "active" : ""}" data-recap-filter="listening">🎧 Listening</button>
            <button type="button" class="step-tab ${state.recapFilter === "reading" ? "active" : ""}" data-recap-filter="reading">📖 Reading</button>
            <button type="button" class="step-tab ${state.recapFilter === "writing" ? "active" : ""}" data-recap-filter="writing">✍️ Writing</button>
            <button type="button" class="step-tab ${state.recapFilter === "speaking" ? "active" : ""}" data-recap-filter="speaking">🎙️ Speaking</button>
            <button type="button" class="step-tab ${state.recapFilter === "vocabulary" ? "active" : ""}" data-recap-filter="vocabulary">📚 Vocabulary</button>
          </div>
        </div>
        ${filteredSubs.length === 0 ? `
          <div style="padding:26px; text-align:center; color:var(--muted); border:1px dashed var(--border); border-radius:10px;">
            Belum ada latihan yang disubmit pada kategori ini. Selesaikan materi bab terlebih dahulu lalu kerjakan latihan di <strong>Listening Ch 4</strong>, <strong>Reading Ch 4</strong>, <strong>Writing Ch 6</strong>, atau <strong>Speaking Ch 5</strong>.
          </div>
        ` : `
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Modul</th>
                  <th>Latihan</th>
                  <th>Band</th>
                  <th>Rincian Skor</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${filteredSubs.map((s) => {
                  const mod = s.module_id || "writing";
                  const badgeTxt = mod === "listening" ? "🎧 Listening" : mod === "reading" ? "📖 Reading" : mod === "speaking" ? "🎙️ Speaking" : mod === "vocabulary" ? "📚 Vocabulary" : "✍️ Writing";
                  const detailLine = (mod === "reading" || mod === "listening" || mod === "vocabulary")
                    ? `${s.c1_band}/${s.cc_band} benar (${s.lr_band}%)`
                    : mod === "speaking"
                      ? `FC ${s.c1_band} • LR ${s.cc_band} • GRA ${s.lr_band} • PR ${s.gra_band}`
                      : `${s.c1_code || "TA"} ${s.c1_band} • CC ${s.cc_band} • LR ${s.lr_band} • GRA ${s.gra_band}`;
                  return `
                    <tr>
                      <td style="white-space:nowrap; font-size:0.82rem; color:var(--muted);">${formatDate(s.created_at)}</td>
                      <td><span class="band-pill ${mod === "speaking" ? "band-high" : "band-mid"}" style="font-family:inherit;">${badgeTxt}</span></td>
                      <td>
                        <div style="font-weight:700; color:var(--navy);">${escapeHtml(s.task_title)}</div>
                        <div style="font-size:0.75rem; color:var(--muted);">${(mod === "reading" || mod === "listening" || mod === "vocabulary") ? `${s.cc_band} soal` : `${s.word_count} kata`}${s.duration_seconds ? ` • ${s.duration_seconds}s` : ""}</div>
                      </td>
                      <td><span class="band-pill ${bandClass(s.overall_band)}">${s.overall_band.toFixed(1)}</span></td>
                      <td style="font-size:0.8rem; font-family:'JetBrains Mono',monospace;">${detailLine}</td>
                      <td><button class="btn btn-outline btn-sm" data-view-sub="${s.id}">Lihat Detail</button></td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;

    $("#btn-continue-learning").addEventListener("click", () => navigate(`listening:${nextLs.id}`));
    const introDashBtn = $("#dash-open-intro");
    if (introDashBtn) introDashBtn.addEventListener("click", () => navigate("intro-ielts"));
    $("#dash-open-listening").addEventListener("click", () => navigate("listening-overview"));
    const ls4Btn = $("#dash-open-ls4");
    if (ls4Btn && !ls4Btn.disabled) ls4Btn.addEventListener("click", () => navigate("listening:ls4"));
    $("#dash-open-reading").addEventListener("click", () => navigate("reading-overview"));
    const rd4Btn = $("#dash-open-rd4");
    if (rd4Btn && !rd4Btn.disabled) rd4Btn.addEventListener("click", () => navigate("reading:rd4"));
    $("#dash-open-writing").addEventListener("click", () => navigate("writing-overview"));
    const ch6Btn = $("#dash-open-ch6");
    if (ch6Btn && !ch6Btn.disabled) ch6Btn.addEventListener("click", () => navigate("writing:ch6"));
    $("#dash-open-speaking").addEventListener("click", () => navigate("speaking-overview"));
    const sp5Btn = $("#dash-open-sp5");
    if (sp5Btn) sp5Btn.addEventListener("click", () => navigate("speaking:sp5"));
    const vcBtn = $("#dash-open-vocab");
    if (vcBtn) vcBtn.addEventListener("click", () => navigate("vocabulary-overview"));
    const vc5Btn = $("#dash-open-vc5");
    if (vc5Btn) vc5Btn.addEventListener("click", () => navigate("vocabulary:vc5"));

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

  // --- View 2: Unified Module Overview (Listening, Reading, Writing, Speaking, or Vocabulary) ---
  function renderModuleOverview(moduleKey) {
    const isLs = moduleKey === "listening";
    const isRd = moduleKey === "reading";
    const isSp = moduleKey === "speaking";
    const isVc = moduleKey === "vocabulary";
    const modDef = isLs ? window.IELTS_LISTENING_MODULE : isRd ? window.IELTS_READING_MODULE : isSp ? window.IELTS_SPEAKING_MODULE : isVc ? window.IELTS_VOCABULARY_MODULE : window.IELTS_WRITING_MODULE;
    const mp = state.progress.modules[moduleKey] || { completed_chapters: [], unlocked_chapters: modDef.chapters.map((c) => c.id), total_chapters: modDef.chapters.length, completion_percent: 0 };
    const bannerStyle = isLs
      ? "background:linear-gradient(120deg, #92400e 0%, #13294b 100%);"
      : isRd
        ? "background:linear-gradient(120deg, #3b1d7a 0%, #13294b 100%);"
        : isSp
          ? "background:linear-gradient(120deg, #0d4a44 0%, #13294b 100%);"
          : isVc
            ? "background:linear-gradient(120deg, #0369a1 0%, #13294b 100%);"
            : "";
    const kicker = isLs
      ? "IELTS LISTENING PREPARATION MODULE"
      : isRd
        ? "IELTS ACADEMIC READING PREPARATION MODULE"
        : isSp
          ? "IELTS SPEAKING PREPARATION MODULE"
          : isVc
            ? "SUPPLEMENTARY MODULE • LEXICAL RESOURCE"
            : "IELTS WRITING PREPARATION MODULE";
    const desc = isLs
      ? "Seluruh bab dapat langsung diakses sejak awal. Bab 4 berisi 9 rekaman audio autentik Cambridge IELTS (52 soal) dengan pemutar tersinkronisasi dan pembahasan timestamp."
      : isRd
        ? "Seluruh bab dapat langsung diakses sejak awal. Bab 4 berisi 12 teks bacaan autentik (64 soal) dengan auto-grading dan pembahasan berbasis bukti paragraf."
        : isSp
          ? "Seluruh bab dapat langsung diakses sejak awal. Bab 5 berisi 5 set latihan mock interview lengkap dengan tombol rekam suara & AI Speaking Examiner."
          : isVc
            ? "Modul suplemen mandiri untuk memperkuat Lexical Resource (25% skor Writing & Speaking): 6-Step Vocabulary Method, 18 Idioms Speaking, 25 Phrasal Verbs, dan 30 Collocations bertema."
            : "Seluruh bab dapat langsung diakses sejak awal. Mencakup Writing Task 1 & Task 2 Toolkits, General Academic Mastery, hingga Bab 9 (10 latihan autentik dengan timer, word counter, dan AI Writing Examiner).";

    $("#view-container").innerHTML = `
      <div class="chapter-header-banner" style="${bannerStyle}">
        <div class="chapter-kicker">${kicker}</div>
        <h2>${escapeHtml(modDef.title)} — ${modDef.chapters.length} Chapters (Open Access)</h2>
        <p>${desc}</p>
      </div>

      <div style="display:flex; flex-direction:column; gap:12px;">
        ${modDef.chapters.map((ch) => {
          const isDone = mp.completed_chapters.includes(ch.id);
          return `
            <div class="card" style="display:flex; justify-content:space-between; align-items:center; gap:16px; flex-wrap:wrap;">
              <div style="flex:1; min-width:240px;">
                <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
                  <span class="band-pill ${isDone ? "band-high" : "band-mid"}">
                    ${isDone ? "✓ Selesai" : "Terbuka"}
                  </span>
                  <span style="font-size:0.78rem; color:var(--muted); font-weight:700;">CHAPTER ${ch.number} • ~${ch.estimatedMinutes} min</span>
                </div>
                <h3 style="font-size:1.08rem; color:var(--navy); font-weight:800;">${escapeHtml(ch.title)}</h3>
                <p class="muted-text" style="font-size:0.87rem; margin-top:3px;">${escapeHtml(ch.tagline)}</p>
              </div>
              <button class="btn ${isDone ? "btn-outline" : "btn-primary"}" data-open-mod-ch="${moduleKey}:${ch.id}">
                ${isDone ? "Ulas Kembali" : "Buka Bab →"}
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

  // --- View 3: Unified Lesson Chapter (Listening, Reading, Writing, Speaking, Vocabulary) ---
  function renderLessonView(moduleKey, ch) {
    const isLs = moduleKey === "listening";
    const isRd = moduleKey === "reading";
    const isSp = moduleKey === "speaking";
    const isVc = moduleKey === "vocabulary";
    const modDef = isLs ? window.IELTS_LISTENING_MODULE : isRd ? window.IELTS_READING_MODULE : isSp ? window.IELTS_SPEAKING_MODULE : isVc ? window.IELTS_VOCABULARY_MODULE : window.IELTS_WRITING_MODULE;
    const mp = state.progress.modules[moduleKey] || { completed_chapters: [] };
    const isDone = mp.completed_chapters.includes(ch.id);
    const nextCh = modDef.chapters.find((c) => c.number === ch.number + 1);
    const prevCh = modDef.chapters.find((c) => c.number === ch.number - 1);
    const bodyHtml = (() => {
      if (isLs) return window.ListeningRenderer.renderLessonChapter(ch.id, state.lang);
      if (isRd) return window.ReadingRenderer.renderLessonChapter(ch.id, state.lang);
      if (isVc) return window.VocabularyRenderer.renderLessonChapter(ch.id, state.lang);
      if ((ch.id === "wt1" || ch.id === "wt2" || ch.id === "wt3") && window.WritingToolkitRenderer) {
        return window.WritingToolkitRenderer.renderChapter(ch.id, state.lang);
      }
      if (state.lang === "id" && window.IELTS_ID_RENDERER) {
        return isSp
          ? window.IELTS_ID_RENDERER.renderSpeakingChapter(ch.id)
          : window.IELTS_ID_RENDERER.renderWritingChapter(ch.id);
      }
      return isSp
        ? window.SpeakingRenderer.renderLessonChapter(ch.id)
        : window.ChaptersRenderer.renderLessonChapter(ch.id);
    })();
    const bannerStyle = isLs
      ? "background:linear-gradient(120deg, #92400e 0%, #13294b 100%);"
      : isRd
        ? "background:linear-gradient(120deg, #3b1d7a 0%, #13294b 100%);"
        : isSp
          ? "background:linear-gradient(120deg, #0d4a44 0%, #13294b 100%);"
          : isVc
            ? "background:linear-gradient(120deg, #0369a1 0%, #13294b 100%);"
            : "";

    $("#view-container").innerHTML = `
      <div class="chapter-header-banner" style="${bannerStyle}">
        <div class="chapter-kicker">${isLs ? "LISTENING" : isRd ? "READING" : isSp ? "SPEAKING" : isVc ? "VOCABULARY SUPPLEMENT" : "WRITING"} MODULE • CHAPTER ${ch.number} OF ${modDef.chapters.length}</div>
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
              : (nextCh ? `✓ Tandai Bab ${ch.number} Selesai & Lanjut Ch ${nextCh.number} →` : "✓ Tandai Bab Selesai")}
          </button>
        </div>
      </div>
    `;

    if (isVc && window.VocabularyRenderer) {
      window.VocabularyRenderer.bindInteractive(ch.id);
    }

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
    if (window.VocabularyPracticeStudio) window.VocabularyPracticeStudio.stopTimer();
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
        <div class="chapter-kicker">CHAPTER 9 • IELTS WRITING PRACTICE BANK &amp; AI EXAMINER</div>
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

  // --- View: Reading Chapter 4 Interactive Practice Studio (12 Passages & 64 Explanations) ---
  function renderReadingResultHtml(res, title) {
    return `
      <div class="feedback-panel">
        <div class="feedback-top">
          <div style="flex:1;">
            <div style="font-size:0.75rem; font-weight:800; color:var(--purple); letter-spacing:0.06em; text-transform:uppercase;">📖 OFFICIAL READING ANSWER KEY &amp; EVIDENCE</div>
            <h3 style="font-size:1.2rem; color:var(--navy); font-weight:800; margin:4px 0;">${escapeHtml(title)}</h3>
            <p style="font-size:0.92rem; color:#334155;">Skor Anda: <strong>${res.correct_count} dari ${res.total_questions} benar (${res.accuracy_percent}%)</strong>. Pelajari bukti paragraf di tabel bawah untuk setiap soal.</p>
          </div>
          <div class="overall-band-box" style="background:linear-gradient(135deg, #3b1d7a 0%, #13294b 100%);">
            <div class="overall-band-label">EST. READING BAND</div>
            <div class="overall-band-num">${Number(res.overall_band).toFixed(1)}</div>
            <div style="font-size:0.74rem; color:#cbd5e1; margin-top:3px;">${res.correct_count}/${res.total_questions} correct</div>
          </div>
        </div>
        <div class="data-table-wrap">
          <table class="data-table teal-head">
            <thead>
              <tr>
                <th style="width:52px;">Q#</th>
                <th style="width:120px;">Jawaban Anda</th>
                <th style="width:140px;">Kunci Resmi</th>
                <th>Bukti Paragraf &amp; Penjelasan Detail</th>
              </tr>
            </thead>
            <tbody>
              ${(res.items || []).map((it) => `
                <tr>
                  <td><strong>${escapeHtml(it.qNum)}</strong></td>
                  <td><span class="band-pill ${it.isCorrect ? "band-high" : "band-low"}" style="font-family:inherit;">${it.isCorrect ? "✓" : "✕"} ${escapeHtml(it.userAnswer)}</span></td>
                  <td><strong>${escapeHtml(it.officialAnswer)}</strong></td>
                  <td style="font-size:0.84rem;">${escapeHtml(it.explanation)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function emphasizeIeltsKeywords(html) {
    return html
      .replace(/\b(NO MORE THAN [A-Z]+ WORDS(?: AND\/OR A NUMBER)?|ONE WORD ONLY)\b/g, "<strong>$1</strong>")
      .replace(/\b(TRUE|FALSE|NOT GIVEN|YES|NO)\b/g, "<strong>$1</strong>")
      .replace(/\b(Choose the correct letter, [A-Z, ]+ or [A-Z]\.|Write the correct (?:letter|number), [^.]+\.)/g, "<strong>$1</strong>")
      .replace(/\b(\d+)\s+(\.{4,})/g, "<strong>$1</strong> <span style='color:#64748b;'>______</span>");
  }

  function formatReadingQuestionBlock(active) {
    const lines = active.questionBlockLines || [];

    // Structured Multiple Choice cards (Ex 1 & Ex 2)
    if (active.qType === "mcq") {
      const parts = [];
      let currentQ = null;
      const flushQ = () => {
        if (!currentQ) return;
        parts.push(`
          <div class="rd-q-card">
            <div class="rd-q-stem">
              <span class="rd-q-num">${escapeHtml(currentQ.num)}</span>
              <span>${escapeHtml(currentQ.stem)}</span>
            </div>
            <div class="rd-opt-list">
              ${currentQ.opts.map((o) => `
                <div class="rd-opt-row">
                  <span class="rd-opt-key">${escapeHtml(o.key)}</span>
                  <span>${escapeHtml(o.text)}</span>
                </div>
              `).join("")}
            </div>
          </div>
        `);
        currentQ = null;
      };

      for (const rawLine of lines) {
        const line = rawLine.trim();
        const mQ = line.match(/^(\d+)\s+(.*)$/);
        const mOpt = line.match(/^([A-D])\s{2,}(.*)$/);
        if (mQ) {
          flushQ();
          currentQ = { num: mQ[1], stem: mQ[2], opts: [] };
        } else if (mOpt && currentQ) {
          currentQ.opts.push({ key: mOpt[1], text: mOpt[2] });
        } else {
          flushQ();
          parts.push(`<div class="rd-inst">${emphasizeIeltsKeywords(escapeHtml(line))}</div>`);
        }
      }
      flushQ();
      return parts.join("");
    }

    // All other question types (Types 2–11): clean bold numbering, NB badges, boxed lists, bold keywords
    const parts = [];
    let refBuffer = [];
    const flushRef = () => {
      if (!refBuffer.length) return;
      parts.push(`<div class="rd-ref-box">${refBuffer.join("")}</div>`);
      refBuffer = [];
    };

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (/^NB\b/i.test(line)) {
        flushRef();
        parts.push(`<div class="rd-nb">${escapeHtml(line)}</div>`);
        continue;
      }
      if (line.startsWith("▸") || line === "Position in family" || line === "Urban farming in Paris" || line === "The story behind the hunt for Charles II" || line === "Bankside Recruitment Agency" || line === "The Eucalyptus Tree in Australia" || line === "RIVERSIDE INDUSTRIAL VILLAGE") {
        flushRef();
        parts.push(`<div class="rd-subhead">${escapeHtml(line)}</div>`);
        continue;
      }
      const mLegend = line.match(/^(TRUE|FALSE|NOT GIVEN|YES|NO)\s{2,}(.+)$/);
      if (mLegend) {
        flushRef();
        parts.push(`<div class="rd-legend-row"><span class="rd-legend-key">${escapeHtml(mLegend[1])}</span><span>${escapeHtml(mLegend[2])}</span></div>`);
        continue;
      }
      // Two-column Phrase Bank line in Set 10: "A  military innovation   B  large reward"
      const mTwoCol = line.match(/^([A-J])\s{2,}(.+?)\s{3,}([A-J])\s{2,}(.+)$/);
      if (mTwoCol) {
        refBuffer.push(`
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
            <div class="rd-opt-row"><span class="rd-opt-key">${escapeHtml(mTwoCol[1])}</span><span>${escapeHtml(mTwoCol[2])}</span></div>
            <div class="rd-opt-row"><span class="rd-opt-key">${escapeHtml(mTwoCol[3])}</span><span>${escapeHtml(mTwoCol[4])}</span></div>
          </div>
        `);
        continue;
      }
      // Roman numeral or lettered list item (Matching Headings / Features / Endings)
      const mRefItem = line.match(/^([ivx]+|[A-J])\s{2,}(.+)$/);
      if (mRefItem) {
        refBuffer.push(`<div class="rd-opt-row"><span class="rd-opt-key">${escapeHtml(mRefItem[1])}</span><span>${escapeHtml(mRefItem[2])}</span></div>`);
        continue;
      }
      // Numbered question item "1   Polar bears..."
      const mQ = line.match(/^(\d+)\s+(.+)$/);
      if (mQ) {
        flushRef();
        parts.push(`
          <div class="rd-q-row">
            <span class="rd-q-num">${escapeHtml(mQ[1])}</span>
            <span>${emphasizeIeltsKeywords(escapeHtml(mQ[2]))}</span>
          </div>
        `);
        continue;
      }
      flushRef();
      parts.push(`<div class="rd-inst">${emphasizeIeltsKeywords(escapeHtml(line))}</div>`);
    }
    flushRef();
    return parts.join("");
  }

  function renderReadingChapter4Studio() {
    const passages = window.IELTS_READING_PASSAGES || [];
    const active = passages.find((p) => p.id === state.selectedReadingSetId) || passages[0];
    const doneIds = new Set(state.progress.submissions.map((s) => s.task_id));

    resetTimer(10);

    const inputsHtml = active.questions.map((q) => {
      if (active.options && active.options.length) {
        return `
          <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:8px 10px; border:1px solid var(--border); border-radius:8px; background:#fff;">
            <label for="rd-ans-${q.qNum}" style="font-weight:800; color:var(--navy); min-width:56px;">Q${escapeHtml(q.qNum)}</label>
            <select id="rd-ans-${q.qNum}" data-rd-q="${escapeHtml(q.qNum)}" style="flex:1; padding:7px 10px; border:1px solid #cbd5e1; border-radius:7px; font-family:inherit; font-size:0.88rem;">
              <option value="">-- Pilih jawaban --</option>
              ${active.options.map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`).join("")}
            </select>
          </div>
        `;
      }
      return `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:8px 10px; border:1px solid var(--border); border-radius:8px; background:#fff;">
          <label for="rd-ans-${q.qNum}" style="font-weight:800; color:var(--navy); min-width:56px;">Q${escapeHtml(q.qNum)}</label>
          <input id="rd-ans-${q.qNum}" data-rd-q="${escapeHtml(q.qNum)}" type="text" placeholder="Ketik kata persis dari teks..." style="flex:1; padding:7px 10px; border:1px solid #cbd5e1; border-radius:7px; font-family:inherit; font-size:0.88rem;" />
        </div>
      `;
    }).join("");

    $("#view-container").innerHTML = `
      <div class="chapter-header-banner" style="background:linear-gradient(120deg, #3b1d7a 0%, #13294b 100%);">
        <div class="chapter-kicker">READING CHAPTER 4 • GUIDED PRACTICE BANK (12 PASSAGES &amp; 64 EXPLANATIONS)</div>
        <h2>📖 Interactive Academic Reading Practice Studio</h2>
        <p>Pilih salah satu dari 12 teks bacaan autentik Cambridge IELTS (mencakup semua 11 tipe soal resmi), kerjakan dengan timer 10 menit, lalu klik <strong>Submit</strong> untuk penilaian otomatis &amp; pembahasan bukti paragraf.</p>
      </div>

      <div class="card" style="margin-bottom:18px;">
        <div class="card-title">Pilih Paket Latihan Reading (1–12)</div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:8px; margin-top:10px;">
          ${passages.map((p) => `
            <button type="button" class="practice-task-btn ${p.id === active.id ? "active" : ""}" data-rd-set="${p.id}">
              <div>
                <div style="font-size:0.68rem; font-weight:800; color:var(--purple);">${escapeHtml(p.typeLabel)}</div>
                <div style="font-size:0.83rem; font-weight:700; color:var(--navy);">${p.num}. ${escapeHtml(p.title)}</div>
              </div>
              <span style="font-size:0.8rem;">${doneIds.has(p.id) ? "✅" : `${p.questions.length}Q`}</span>
            </button>
          `).join("")}
        </div>
      </div>

      <div class="studio-split">
        <div class="card rd-passage-pane">
          <div class="prompt-badge" style="color:var(--purple);">${escapeHtml(active.headerBanner)}</div>
          <h3 style="font-size:1.22rem; color:var(--navy); font-weight:800; margin-bottom:12px;">${escapeHtml(active.title)}</h3>
          ${active.paragraphs.map((para) => `<p style="font-size:0.92rem; line-height:1.72; margin-bottom:11px; color:#1e293b;">${escapeHtml(para)}</p>`).join("")}
        </div>

        <div>
          <div class="studio-toolbar" style="background:#3b1d7a;">
            <div class="timer-group">
              <span id="studio-timer-display" class="timer-display">10:00</span>
              <button type="button" id="btn-timer-toggle" class="btn btn-teal btn-sm">▶ Start Timer</button>
              <button type="button" id="btn-timer-reset" class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.12); color:#fff; border-color:rgba(255,255,255,0.25);">↺ Reset</button>
            </div>
            <span class="word-counter-pill" style="color:#fff;">${active.questions.length} Questions</span>
          </div>

          <div class="card rd-qa-pane">
            ${active.diagram ? `<div class="figure-box" style="margin-top:0;"><img src="${active.diagram}" alt="Diagram for Question Type 10" /></div>` : ""}
            <div class="rd-q-box">
              ${formatReadingQuestionBlock(active)}
            </div>
            <div style="font-size:0.84rem; font-weight:800; color:var(--navy); margin-bottom:8px;">Isi Jawaban Anda:</div>
            <div style="display:flex; flex-direction:column; gap:7px; margin-bottom:14px;">
              ${inputsHtml}
            </div>
            <div style="display:flex; justify-content:flex-end; gap:10px;">
              <button type="button" id="btn-submit-reading" class="btn btn-primary">✅ Submit &amp; Periksa Jawaban</button>
            </div>
          </div>
        </div>
      </div>

      <div id="rd-result-host"></div>
    `;

    $$("[data-rd-set]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedReadingSetId = btn.dataset.rdSet;
        state.lastReadingResult = null;
        renderReadingChapter4Studio();
      });
    });

    $("#btn-timer-toggle").addEventListener("click", toggleTimer);
    $("#btn-timer-reset").addEventListener("click", () => resetTimer(10));

    $("#btn-submit-reading").addEventListener("click", async () => {
      stopTimer();
      const answers = {};
      $$("[data-rd-q]").forEach((el) => {
        answers[el.dataset.rdQ] = el.value;
      });
      try {
        const res = await api("/api/reading/submit", {
          method: "POST",
          body: JSON.stringify({
            set_id: active.id,
            answers,
            duration_seconds: state.timer.elapsedSec
          })
        });
        state.progress = res.progress;
        state.lastReadingResult = res.feedback;
        renderSidebar();
        $("#rd-result-host").innerHTML = renderReadingResultHtml(res.feedback, `Set ${active.num}: ${active.title}`);
        $("#rd-result-host").scrollIntoView({ behavior: "smooth", block: "start" });
        showToast(`Skor Reading: ${res.feedback.correct_count}/${res.feedback.total_questions} (Est. Band ${res.feedback.overall_band.toFixed(1)})`);
      } catch (err) {
        showToast(err.message);
      }
    });

    if (state.lastReadingResult) {
      $("#rd-result-host").innerHTML = renderReadingResultHtml(state.lastReadingResult, `Set ${active.num}: ${active.title}`);
    }
  }

  // --- View: Listening Chapter 4 Synced Audio Practice Studio (9 Tracks & 52 Timestamped Keys) ---
  function renderListeningResultHtml(res, title, enableJump = false) {
    return `
      <div class="feedback-panel">
        <div class="feedback-top">
          <div style="flex:1;">
            <div style="font-size:0.75rem; font-weight:800; color:var(--amber); letter-spacing:0.06em; text-transform:uppercase;">🎧 VERIFIED LISTENING ANSWER KEY &amp; TIMESTAMPED EVIDENCE</div>
            <h3 style="font-size:1.2rem; color:var(--navy); font-weight:800; margin:4px 0;">${escapeHtml(title)}</h3>
            <p style="font-size:0.92rem; color:#334155;">Skor Anda: <strong>${res.correct_count} dari ${res.total_questions} benar (${res.accuracy_percent}%)</strong>. ${enableJump ? "Klik tombol timestamp ▶ pada tabel untuk langsung memutar ulang bagian audio buktinya." : ""}</p>
          </div>
          <div class="overall-band-box" style="background:linear-gradient(135deg, #92400e 0%, #13294b 100%);">
            <div class="overall-band-label">EST. LISTENING BAND</div>
            <div class="overall-band-num">${Number(res.overall_band).toFixed(1)}</div>
            <div style="font-size:0.74rem; color:#cbd5e1; margin-top:3px;">${res.correct_count}/${res.total_questions} correct</div>
          </div>
        </div>
        <div class="data-table-wrap">
          <table class="data-table teal-head">
            <thead>
              <tr>
                <th style="width:52px;">Q#</th>
                <th style="width:125px;">Jawaban Anda</th>
                <th style="width:145px;">Kunci Resmi</th>
                <th>Timestamp, Bukti Audio &amp; Analisis Distractor</th>
              </tr>
            </thead>
            <tbody>
              ${(res.items || []).map((it) => `
                <tr>
                  <td><strong>${escapeHtml(it.qNum)}</strong></td>
                  <td><span class="band-pill ${it.isCorrect ? "band-high" : "band-low"}" style="font-family:inherit;">${it.isCorrect ? "✓" : "✕"} ${escapeHtml(it.userAnswer)}</span></td>
                  <td><strong>${escapeHtml(it.officialAnswer)}</strong></td>
                  <td style="font-size:0.84rem;">
                    ${enableJump && it.timestampSec !== null && it.timestampSec !== undefined
                      ? `<button type="button" class="btn btn-outline btn-sm" data-jump-sec="${it.timestampSec}" style="margin-right:6px; padding:2px 8px; font-size:0.74rem;">▶ ${formatTime(it.timestampSec)}</button>`
                      : ""}
                    ${escapeHtml(it.explanation)}
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderListeningChapter4Studio() {
    const sets = window.IELTS_LISTENING_SETS || [];
    const active = sets.find((s) => s.id === state.selectedListeningSetId) || sets[0];
    const doneIds = new Set(state.progress.submissions.map((s) => s.task_id));

    const mapQTextByNum = {};
    if (active.mapImage && Array.isArray(active.questionBlockLines)) {
      active.questionBlockLines.forEach((ln) => {
        const m = String(ln || "").trim().match(/^(\d+)\s+(.+)$/);
        if (m) mapQTextByNum[m[1]] = m[2].trim();
      });
    }

    const inputsHtml = active.questions.map((q) => {
      if (active.mapImage && active.options && active.options.length) {
        const qText = mapQTextByNum[String(q.qNum)] || `Question ${q.qNum}`;
        return `
          <div class="ls-map-q-row">
            <label for="ls-ans-${q.qNum}" class="ls-map-q-label">
              <span class="rd-q-num">${escapeHtml(q.qNum)}</span>
              <span>${escapeHtml(qText)}</span>
            </label>
            <select id="ls-ans-${q.qNum}" data-ls-q="${escapeHtml(q.qNum)}" class="ls-map-q-select">
              <option value="">-- A–I --</option>
              ${active.options.map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`).join("")}
            </select>
          </div>
        `;
      }
      if (active.options && active.options.length) {
        return `
          <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:8px 10px; border:1px solid var(--border); border-radius:8px; background:#fff;">
            <label for="ls-ans-${q.qNum}" style="font-weight:800; color:var(--navy); min-width:56px;">Q${escapeHtml(q.qNum)}</label>
            <select id="ls-ans-${q.qNum}" data-ls-q="${escapeHtml(q.qNum)}" style="flex:1; padding:7px 10px; border:1px solid #cbd5e1; border-radius:7px; font-family:inherit; font-size:0.88rem;">
              <option value="">-- Pilih huruf --</option>
              ${active.options.map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`).join("")}
            </select>
          </div>
        `;
      }
      return `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:8px 10px; border:1px solid var(--border); border-radius:8px; background:#fff;">
          <label for="ls-ans-${q.qNum}" style="font-weight:800; color:var(--navy); min-width:56px;">Q${escapeHtml(q.qNum)}</label>
          <input id="ls-ans-${q.qNum}" data-ls-q="${escapeHtml(q.qNum)}" type="text" placeholder="Ketik kata/angka persis dari audio..." style="flex:1; padding:7px 10px; border:1px solid #cbd5e1; border-radius:7px; font-family:inherit; font-size:0.88rem;" />
        </div>
      `;
    }).join("");

    $("#view-container").innerHTML = `
      <div class="chapter-header-banner" style="background:linear-gradient(120deg, #92400e 0%, #13294b 100%);">
        <div class="chapter-kicker">LISTENING CHAPTER 4 • GUIDED PRACTICE BANK WITH SYNCED AUDIO (9 TRACKS &amp; 52 KEYS)</div>
        <h2>🎧 Interactive IELTS Listening Audio Studio</h2>
        <p>Pilih salah satu dari 9 track Cambridge IELTS autentik, putar audio langsung di pemutar tersinkronisasi (gunakan tombol <strong>Quick-Jump</strong> pada Track 03 &amp; Track 06), isi jawaban, lalu klik <strong>Submit</strong> untuk penilaian otomatis &amp; bukti timestamp.</p>
      </div>

      <div class="card" style="margin-bottom:18px;">
        <div class="card-title">Pilih Audio Track Latihan (Track 01–09)</div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(230px, 1fr)); gap:8px; margin-top:10px;">
          ${sets.map((s) => `
            <button type="button" class="practice-task-btn ${s.id === active.id ? "active" : ""}" data-ls-set="${s.id}">
              <div>
                <div style="font-size:0.68rem; font-weight:800; color:var(--amber);">TRACK 0${s.num} • ${escapeHtml(s.typeLabel)}</div>
                <div style="font-size:0.83rem; font-weight:700; color:var(--navy);">${escapeHtml(s.title)}</div>
                <div style="font-size:0.72rem; color:var(--muted);">${escapeHtml(s.partLabel)} • ${escapeHtml(s.duration)}</div>
              </div>
              <span style="font-size:0.8rem;">${doneIds.has(s.id) ? "✅" : `${s.questions.length}Q`}</span>
            </button>
          `).join("")}
        </div>
      </div>

      <div class="audio-sample-card" style="margin-bottom:18px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
          <div>
            <div style="font-size:0.74rem; font-weight:800; color:#fde68a; letter-spacing:0.06em; text-transform:uppercase;">🎧 AUDIO TRACK 0${active.num} • ${escapeHtml(active.partLabel)} • DURATION ${escapeHtml(active.duration)}</div>
            <div style="font-weight:800; font-size:1.08rem; color:#fff;">${escapeHtml(active.title)}</div>
            <div style="font-size:0.82rem; color:#cbd5e1; margin-top:2px;">${escapeHtml(active.stopNote)}</div>
          </div>
          <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
            ${active.startOffsetSec > 0 ? `<button type="button" id="btn-ls-quick-jump" class="btn btn-primary btn-sm">⚡ Jump to ${escapeHtml(active.startOffsetLabel)}</button>` : ""}
            <button type="button" class="btn btn-sm speed-btn" data-ls-rate="0.85">0.85x</button>
            <button type="button" class="btn btn-sm speed-btn active" data-ls-rate="1">1.0x</button>
            <button type="button" class="btn btn-sm speed-btn" data-ls-rate="1.2">1.2x</button>
          </div>
        </div>
        <audio id="ls-audio-player" controls preload="metadata" style="width:100%; height:42px;" src="${active.audio}"></audio>
      </div>

      ${active.mapImage ? `
      <div class="studio-split ls-map-split">
        <div class="card rd-passage-pane ls-map-pane">
          <div class="prompt-badge" style="color:var(--amber);">${escapeHtml(active.typeLabel)} • ${escapeHtml(active.partLabel)}</div>
          ${active.questionBlockLines && active.questionBlockLines[0] ? `<div class="ls-map-instruction">${escapeHtml(active.questionBlockLines[0])}</div>` : ""}
          <div class="figure-box ls-map-figure"><img src="${active.mapImage}" alt="Minster Park Map" /></div>
        </div>

        <div>
          <div class="studio-toolbar" style="background:#92400e;">
            <span style="font-weight:800; font-size:0.9rem;">📝 Soal &amp; Lembar Jawaban (${escapeHtml(active.partLabel)})</span>
            <span class="word-counter-pill" style="color:#fff;">${active.questions.length} Questions</span>
          </div>
          <div class="card rd-qa-pane">
            <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:16px;">
              ${inputsHtml}
            </div>
            <div style="display:flex; justify-content:flex-end;">
              <button type="button" id="btn-submit-listening" class="btn btn-primary">✅ Submit &amp; Periksa Jawaban</button>
            </div>
          </div>
        </div>
      </div>
      ` : `
      <div class="studio-split">
        <div class="card rd-passage-pane">
          <div class="prompt-badge" style="color:var(--amber);">${escapeHtml(active.typeLabel)} • ${escapeHtml(active.partLabel)}</div>
          <div class="rd-q-box" style="margin-bottom:0;">
            ${formatReadingQuestionBlock(active)}
          </div>
        </div>

        <div>
          <div class="studio-toolbar" style="background:#92400e;">
            <span style="font-weight:800; font-size:0.9rem;">📝 Lembar Jawaban (${escapeHtml(active.partLabel)})</span>
            <span class="word-counter-pill" style="color:#fff;">${active.questions.length} Questions</span>
          </div>
          <div class="card rd-qa-pane">
            <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:16px;">
              ${inputsHtml}
            </div>
            <div style="display:flex; justify-content:flex-end;">
              <button type="button" id="btn-submit-listening" class="btn btn-primary">✅ Submit &amp; Periksa Jawaban</button>
            </div>
          </div>
        </div>
      </div>
      `}

      <div id="ls-result-host"></div>
    `;

    const audioEl = $("#ls-audio-player");
    const bindJumpButtons = () => {
      $$("[data-jump-sec]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const sec = Number(btn.dataset.jumpSec);
          if (audioEl) {
            audioEl.currentTime = sec;
            audioEl.play().catch(() => {});
            audioEl.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        });
      });
    };

    const qjBtn = $("#btn-ls-quick-jump");
    if (qjBtn && audioEl) {
      qjBtn.addEventListener("click", () => {
        audioEl.currentTime = active.startOffsetSec;
        audioEl.play().catch(() => {});
        showToast(`Melompat ke ${active.startOffsetLabel} — selamat mendengarkan!`);
      });
    }

    $$("[data-ls-rate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (audioEl) audioEl.playbackRate = Number(btn.dataset.lsRate);
        $$("[data-ls-rate]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    $$("[data-ls-set]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedListeningSetId = btn.dataset.lsSet;
        state.lastListeningResult = null;
        renderListeningChapter4Studio();
      });
    });

    $("#btn-submit-listening").addEventListener("click", async () => {
      const answers = {};
      $$("[data-ls-q]").forEach((el) => {
        answers[el.dataset.lsQ] = el.value;
      });
      try {
        const res = await api("/api/listening/submit", {
          method: "POST",
          body: JSON.stringify({
            set_id: active.id,
            answers,
            duration_seconds: audioEl ? Math.round(audioEl.currentTime || 0) : 0
          })
        });
        state.progress = res.progress;
        state.lastListeningResult = res.feedback;
        renderSidebar();
        $("#ls-result-host").innerHTML = renderListeningResultHtml(res.feedback, `Track 0${active.num}: ${active.title}`, true);
        bindJumpButtons();
        $("#ls-result-host").scrollIntoView({ behavior: "smooth", block: "start" });
        showToast(`Skor Listening: ${res.feedback.correct_count}/${res.feedback.total_questions} (Est. Band ${res.feedback.overall_band.toFixed(1)})`);
      } catch (err) {
        showToast(err.message);
      }
    });

    if (state.lastListeningResult) {
      $("#ls-result-host").innerHTML = renderListeningResultHtml(state.lastListeningResult, `Track 0${active.num}: ${active.title}`, true);
      bindJumpButtons();
    }
  }

  function openFeedbackModal(sub) {
    $("#feedback-modal-title").textContent = `Rekap Latihan — ${sub.task_title}`;
    if ((sub.module_id || "") === "listening") {
      $("#feedback-modal-body").innerHTML = renderListeningResultHtml(sub.feedback, sub.task_title, false);
    } else if ((sub.module_id || "") === "reading") {
      $("#feedback-modal-body").innerHTML = renderReadingResultHtml(sub.feedback, sub.task_title);
    } else if ((sub.module_id || "") === "vocabulary" && window.VocabularyPracticeStudio) {
      $("#feedback-modal-body").innerHTML = window.VocabularyPracticeStudio.renderFeedbackHtml(sub.feedback);
    } else {
      $("#feedback-modal-body").innerHTML = `
        ${renderFeedbackReportHtml(sub.feedback, sub.task_title)}
        <div class="card" style="margin-top:16px; background:#f8fafc;">
          <div class="card-title" style="font-size:0.95rem;">📄 Jawaban Peserta (${sub.word_count} kata • ${formatDate(sub.created_at)})</div>
          <div style="white-space:pre-wrap; font-size:0.88rem; color:#334155; margin-top:8px;">${escapeHtml(sub.essay_text)}</div>
        </div>
      `;
    }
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

    const applyTheme = (mode) => {
      const valid = mode === "dark" ? "dark" : "light";
      state.theme = valid;
      document.documentElement.setAttribute("data-theme", valid);
      localStorage.setItem("ielts_lms_theme", valid);
      const tBtn = $("#btn-toggle-theme");
      if (tBtn) tBtn.textContent = valid === "dark" ? "☀️ Light" : "🌙 Dark";
    };
    applyTheme(state.theme);
    const themeBtn = $("#btn-toggle-theme");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const next = state.theme === "dark" ? "light" : "dark";
        applyTheme(next);
        showToast(next === "dark" ? "Mode Gelap aktif 🌙" : "Mode Terang aktif ☀️");
      });
    }

    const applyFontSize = (size) => {
      const valid = ["xs", "sm", "md", "lg"].includes(size) ? size : "md";
      state.fontSize = valid;
      document.documentElement.setAttribute("data-font-size", valid);
      localStorage.setItem("ielts_lms_font_size", valid);
      $$(".font-btn[data-font]").forEach((b) => b.classList.toggle("active", b.dataset.font === valid));
    };
    applyFontSize(state.fontSize);
    $$(".font-btn[data-font]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const labels = { xs: "Extra Small", sm: "Small", md: "Medium (Default)", lg: "Large" };
        applyFontSize(btn.dataset.font);
        showToast(`Ukuran font: ${labels[btn.dataset.font]}`);
      });
    });

    const applySidebarState = () => {
      const shell = $("#app-shell");
      if (shell) shell.classList.toggle("sidebar-collapsed", state.sidebarCollapsed);
    };
    applySidebarState();

    const toggleSidebarBtn = $("#btn-toggle-sidebar");
    if (toggleSidebarBtn) {
      toggleSidebarBtn.addEventListener("click", () => {
        if (window.innerWidth <= 820) {
          $(".sidebar").classList.toggle("open");
        } else {
          state.sidebarCollapsed = !state.sidebarCollapsed;
          localStorage.setItem("ielts_lms_sidebar_collapsed", state.sidebarCollapsed ? "1" : "0");
          applySidebarState();
        }
      });
    }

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
