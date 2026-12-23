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
    bdTask: "task1",
    bdShowAll: false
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
    $("#sidebar-writing-pct").textContent = `${w.completion_percent}%`;

    const host = $("#sidebar-writing-chapters");
    host.innerHTML = window.IELTS_WRITING_MODULE.chapters.map((ch) => {
      const isDone = w.completed_chapters.includes(ch.id);
      const isUnlocked = w.unlocked_chapters.includes(ch.id);
      const isActive = state.currentView === `chapter:${ch.id}`;
      const icon = isDone ? "✅" : isUnlocked ? "📖" : "🔒";
      return `
        <button class="subnav-item ${isActive ? "active" : ""} ${isDone ? "completed" : ""} ${!isUnlocked ? "locked" : ""}"
          data-chapter-nav="${ch.id}" ${!isUnlocked ? 'title="Selesaikan bab sebelumnya terlebih dahulu"' : ""}>
          <span class="subnav-status">${icon}</span>
          <span>Ch ${ch.number}: ${escapeHtml(ch.title.split(" (")[0])}</span>
        </button>
      `;
    }).join("");

    host.querySelectorAll("[data-chapter-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chId = btn.dataset.chapterNav;
        if (!state.progress.modules.writing.unlocked_chapters.includes(chId)) {
          showToast("Selesaikan bab sebelumnya terlebih dahulu untuk membuka bab ini.");
          return;
        }
        navigate(`chapter:${chId}`);
      });
    });

    $$(".nav-item[data-nav]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.nav === state.currentView);
    });
  }

  function navigate(view) {
    stopTimer();
    state.currentView = view;
    $(".sidebar").classList.remove("open");
    renderSidebar();

    if (view === "dashboard") {
      $("#topbar-breadcrumb").textContent = "Dashboard & Progress Peserta";
      renderDashboard();
    } else if (view === "writing-overview") {
      $("#topbar-breadcrumb").textContent = "Writing Module — Daftar Bab";
      renderWritingOverview();
    } else if (view === "speaking-overview") {
      $("#topbar-breadcrumb").textContent = "Speaking Module (Coming Soon)";
      renderSpeakingOverview();
    } else if (view.startsWith("chapter:")) {
      const chId = view.split(":")[1];
      const ch = window.IELTS_WRITING_MODULE.chapters.find((c) => c.id === chId);
      $("#topbar-breadcrumb").textContent = `Writing Module / Chapter ${ch.number}: ${ch.title}`;
      if (chId === "ch6") {
        renderChapter6Studio();
      } else {
        renderLessonView(ch);
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // --- View 1: Dashboard ---
  function renderDashboard() {
    const w = state.progress.modules.writing;
    const st = state.progress.stats;
    const subs = state.progress.submissions;
    const nextChapter = window.IELTS_WRITING_MODULE.chapters.find(
      (c) => w.unlocked_chapters.includes(c.id) && !w.completed_chapters.includes(c.id)
    ) || window.IELTS_WRITING_MODULE.chapters[window.IELTS_WRITING_MODULE.chapters.length - 1];

    $("#view-container").innerHTML = `
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:14px; margin-bottom:20px;">
        <div>
          <h1 style="font-size:1.55rem; font-weight:800; color:var(--navy);">Selamat datang, ${escapeHtml(state.user.full_name)} 👋</h1>
          <p class="muted-text">Pantau progres modul IELTS Anda, perkembangan skor Band, dan rekap hasil latihan AI Examiner.</p>
        </div>
        <button class="btn btn-primary" id="btn-continue-learning">
          Lanjut Belajar: Ch ${nextChapter.number} →
        </button>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card crimson">
          <div class="kpi-label">Progress Writing</div>
          <div class="kpi-value">${w.completion_percent}%</div>
          <div class="kpi-sub">${w.completed_chapters.length} dari ${w.total_chapters} bab selesai</div>
        </div>
        <div class="kpi-card teal">
          <div class="kpi-label">Rata-Rata Band</div>
          <div class="kpi-value">${st.avg_overall_band ? st.avg_overall_band.toFixed(1) : "—"}</div>
          <div class="kpi-sub">Target Anda: Band ${Number(state.user.target_band).toFixed(1)}</div>
        </div>
        <div class="kpi-card purple">
          <div class="kpi-label">Band Tertinggi</div>
          <div class="kpi-value">${st.best_overall_band ? st.best_overall_band.toFixed(1) : "—"}</div>
          <div class="kpi-sub">${st.total_submissions} total percobaan submit</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Bank Soal Dikerjakan</div>
          <div class="kpi-value">${st.unique_tasks_completed}/${st.total_practice_tasks}</div>
          <div class="kpi-sub">5 Task 1 &amp; 5 Task 2 autentik</div>
        </div>
      </div>

      <div class="charts-grid">
        <div class="card">
          <div class="card-title">Progress Modul</div>
          ${window.LMSCharts.renderProgressDonut(w.completion_percent, w.completed_chapters.length, w.total_chapters)}
        </div>
        <div class="card">
          <div class="card-title">Grafik Perkembangan Band Score</div>
          <div class="muted-text" style="font-size:0.78rem; margin-bottom:6px;">Skor Overall Band pada latihan Chapter 6 dibanding Target Band</div>
          ${window.LMSCharts.renderBandTrendChart(subs, state.user.target_band)}
        </div>
        <div class="card">
          <div class="card-title">Rata-Rata 4 Kriteria IELTS</div>
          <div class="muted-text" style="font-size:0.78rem; margin-bottom:6px;">TA/TR, Coherence, Lexical, Grammar</div>
          ${window.LMSCharts.renderCriteriaBarsChart(st.criteria_averages)}
        </div>
      </div>

      <div class="modules-grid">
        <div class="card module-banner">
          <div>
            <span class="module-tag">ACTIVE MODULE</span>
            <h3 style="font-size:1.15rem; color:var(--navy); font-weight:800;">✍️ IELTS Writing Preparation</h3>
            <p class="muted-text" style="margin-top:4px;">6 bab berurutan (Academic &amp; General Training) dari pengantar tes, analisis prompt, kriteria Band 0–9, 11 pitfalls, 7-step framework, hingga 10 soal Practice Bank dengan AI Examiner.</p>
            <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${w.completion_percent}%"></div></div>
            <div style="font-size:0.8rem; color:var(--muted);">${w.completed_chapters.length}/${w.total_chapters} bab selesai (${w.completion_percent}%)</div>
          </div>
          <div style="display:flex; gap:10px; margin-top:6px;">
            <button class="btn btn-navy btn-sm" id="dash-open-writing">Buka Daftar Bab</button>
            <button class="btn btn-outline btn-sm" id="dash-open-ch6" ${w.unlocked_chapters.includes("ch6") ? "" : "disabled"}>
              ${w.unlocked_chapters.includes("ch6") ? "Buka Chapter 6 Practice" : "🔒 Selesaikan Ch 1–5 untuk Practice"}
            </button>
          </div>
        </div>

        <div class="card module-banner" style="background:#f8fafc;">
          <div>
            <span class="module-tag soon">COMING SOON • MODULAR SLOT</span>
            <h3 style="font-size:1.15rem; color:var(--navy); font-weight:800;">🎙️ IELTS Speaking Preparation</h3>
            <p class="muted-text" style="margin-top:4px;">Modul Speaking (Part 1 Interview, Part 2 Cue Card, Part 3 Discussion, &amp; Speaking Assessment Criteria) sudah disiapkan arsitekturnya dan akan segera ditambahkan.</p>
          </div>
          <div>
            <button class="btn btn-outline btn-sm" id="dash-open-speaking">Lihat Rencana Materi Speaking →</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
          <div>
            <div class="card-title">📋 Rekap Nilai Latihan Writing</div>
            <div class="muted-text" style="font-size:0.84rem;">Riwayat seluruh latihan yang telah disubmit beserta skor 4 kriteria IELTS dan detail feedback AI.</div>
          </div>
        </div>
        ${subs.length === 0 ? `
          <div style="padding:26px; text-align:center; color:var(--muted); border:1px dashed var(--border); border-radius:10px;">
            Belum ada latihan yang disubmit. Selesaikan <strong>Chapter 1 hingga Chapter 5</strong> terlebih dahulu, lalu kerjakan latihan di <strong>Chapter 6</strong> untuk melihat rekap nilai Anda di sini.
          </div>
        ` : `
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Latihan</th>
                  <th>Kata</th>
                  <th>Overall</th>
                  <th>TA / TR</th>
                  <th>CC</th>
                  <th>LR</th>
                  <th>GRA</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${subs.map((s) => `
                  <tr>
                    <td style="white-space:nowrap; font-size:0.82rem; color:var(--muted);">${formatDate(s.created_at)}</td>
                    <td>
                      <div style="font-weight:700; color:var(--navy);">${escapeHtml(s.task_title)}</div>
                      <div style="font-size:0.75rem; color:var(--muted);">Task ${s.task_number} • ${s.evaluator_mode === "gemini-ai" ? "Gemini AI" : "IELTS Rubric AI"}</div>
                    </td>
                    <td><strong>${s.word_count}</strong></td>
                    <td><span class="band-pill ${bandClass(s.overall_band)}">${s.overall_band.toFixed(1)}</span></td>
                    <td>${s.c1_band}</td>
                    <td>${s.cc_band}</td>
                    <td>${s.lr_band}</td>
                    <td>${s.gra_band}</td>
                    <td><button class="btn btn-outline btn-sm" data-view-sub="${s.id}">Lihat Feedback</button></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;

    $("#btn-continue-learning").addEventListener("click", () => navigate(`chapter:${nextChapter.id}`));
    $("#dash-open-writing").addEventListener("click", () => navigate("writing-overview"));
    const ch6Btn = $("#dash-open-ch6");
    if (ch6Btn && !ch6Btn.disabled) ch6Btn.addEventListener("click", () => navigate("chapter:ch6"));
    $("#dash-open-speaking").addEventListener("click", () => navigate("speaking-overview"));

    $$("[data-view-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.viewSub);
        const sub = state.progress.submissions.find((x) => x.id === id);
        if (sub) openFeedbackModal(sub);
      });
    });
  }

  // --- View 2: Writing Module Overview ---
  function renderWritingOverview() {
    const w = state.progress.modules.writing;
    $("#view-container").innerHTML = `
      <div class="chapter-header-banner">
        <div class="chapter-kicker">IELTS WRITING PREPARATION MODULE</div>
        <h2>Academic &amp; General Training — 6 Sequential Chapters</h2>
        <p>Setiap bab harus diselesaikan secara berurutan sebelum melanjutkan ke bab berikutnya. Bab 6 berisi 10 latihan autentik dengan AI Examiner.</p>
      </div>

      <div style="display:flex; flex-direction:column; gap:12px;">
        ${window.IELTS_WRITING_MODULE.chapters.map((ch) => {
          const isDone = w.completed_chapters.includes(ch.id);
          const isUnlocked = w.unlocked_chapters.includes(ch.id);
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
              <button class="btn ${isDone ? "btn-outline" : "btn-primary"}" data-open-ch="${ch.id}" ${isUnlocked ? "" : "disabled"}>
                ${isDone ? "Ulas Kembali" : isUnlocked ? "Mulai Bab →" : "🔒 Selesaikan Bab " + (ch.number - 1)}
              </button>
            </div>
          `;
        }).join("")}
      </div>
    `;

    $$("[data-open-ch]").forEach((btn) => {
      btn.addEventListener("click", () => navigate(`chapter:${btn.dataset.openCh}`));
    });
  }

  // --- View 3: Speaking Module Placeholder ---
  function renderSpeakingOverview() {
    const sp = window.IELTS_SPEAKING_MODULE;
    $("#view-container").innerHTML = `
      <div class="chapter-header-banner" style="background:linear-gradient(120deg, #1e293b 0%, #334155 100%);">
        <div class="chapter-kicker">COMING SOON • MODULAR COURSE SLOT</div>
        <h2>🎙️ ${escapeHtml(sp.title)}</h2>
        <p>${escapeHtml(sp.subtitle)}</p>
      </div>
      <div class="card">
        <div class="card-title">Rencana Struktur Modul Speaking</div>
        <p class="muted-text" style="margin-bottom:16px;">
          Modul Speaking telah dirancang secara modular (<code>public/js/data/speaking_module.js</code>) sehingga dapat langsung ditambahkan kapan saja tanpa mengubah struktur akun maupun dashboard Anda.
        </p>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:12px;">
          ${sp.planned_chapters.map((c) => `
            <div style="border:1px dashed #cbd5e1; border-radius:10px; padding:14px; background:#f8fafc;">
              <div style="font-size:0.74rem; font-weight:800; color:#64748b;">PLANNED CHAPTER ${c.number}</div>
              <div style="font-weight:800; color:var(--navy); margin:4px 0;">${escapeHtml(c.title)}</div>
              <div style="font-size:0.84rem; color:var(--muted);">${escapeHtml(c.summary)}</div>
            </div>
          `).join("")}
        </div>
        <div style="margin-top:18px;">
          <button class="btn btn-navy" id="btn-back-to-writing">← Kembali ke Modul Writing</button>
        </div>
      </div>
    `;
    $("#btn-back-to-writing").addEventListener("click", () => navigate("writing-overview"));
  }

  // --- View 4: Lesson Chapter (Ch 1–5) ---
  function renderLessonView(ch) {
    const w = state.progress.modules.writing;
    const isDone = w.completed_chapters.includes(ch.id);
    const nextCh = window.IELTS_WRITING_MODULE.chapters.find((c) => c.number === ch.number + 1);
    const prevCh = window.IELTS_WRITING_MODULE.chapters.find((c) => c.number === ch.number - 1);

    $("#view-container").innerHTML = `
      <div class="chapter-header-banner">
        <div class="chapter-kicker">WRITING MODULE • CHAPTER ${ch.number} OF 6</div>
        <h2>${escapeHtml(ch.title)}</h2>
        <p>${escapeHtml(ch.tagline)}</p>
      </div>

      ${window.ChaptersRenderer.renderLessonChapter(ch.id)}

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

    // Wire Chapter 3 interactive band descriptors table
    if (ch.id === "ch3") {
      const host = $("#band-descriptors-table-host");
      const refreshTable = () => {
        host.innerHTML = window.ChaptersRenderer.renderBandTable(state.bdTask, state.bdShowAll);
        $("#btn-toggle-all-bands").textContent = state.bdShowAll ? "Show Bands 7–9 Only" : "Show Full Bands 1–9";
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

    // Wire Chapter 5 interactive 7-step tabs
    if (ch.id === "ch5") {
      const host = $("#ch5-step-host");
      host.innerHTML = window.ChaptersRenderer.renderCh5Step(1);
      $$("#ch5-step-tabs .step-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          $$("#ch5-step-tabs .step-tab").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          host.innerHTML = window.ChaptersRenderer.renderCh5Step(Number(btn.dataset.step));
        });
      });
    }

    if (prevCh) $("#btn-prev-ch").addEventListener("click", () => navigate(`chapter:${prevCh.id}`));
    else $("#btn-back-list").addEventListener("click", () => navigate("writing-overview"));

    $("#btn-complete-ch").addEventListener("click", async () => {
      if (isDone && nextCh) {
        navigate(`chapter:${nextCh.id}`);
        return;
      }
      try {
        const updated = await api("/api/progress/complete", {
          method: "POST",
          body: JSON.stringify({ module_id: "writing", chapter_id: ch.id })
        });
        state.progress = updated;
        showToast(`Chapter ${ch.number} selesai! ${nextCh ? `Chapter ${nextCh.number} kini terbuka.` : ""}`);
        if (nextCh) navigate(`chapter:${nextCh.id}`);
        else renderLessonView(ch);
      } catch (err) {
        showToast(err.message);
      }
    });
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
    const modeLabel = fb.evaluator_mode === "gemini-ai"
      ? "✨ Evaluated by Gemini AI Examiner (May 2023 Rubric)"
      : "🤖 Evaluated by Built-in IELTS May 2023 Rubric Examiner";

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
