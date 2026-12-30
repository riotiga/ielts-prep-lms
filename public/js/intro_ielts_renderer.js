// Introduction to IELTS — Orientation Video & Structured Summary (Bilingual EN / ID)
window.IntroIeltsRenderer = {
  VIDEO_ID: "tOFm-zoI6-w",

  TIMESTAMPS: [
    { sec: 0, label: "0:00 Intro" },
    { sec: 37, label: "0:37 Overview" },
    { sec: 59, label: "0:59 Band Scores" },
    { sec: 88, label: "1:28 Test Types" },
    { sec: 164, label: "2:44 Academic vs GT" },
    { sec: 200, label: "3:20 Listening" },
    { sec: 361, label: "6:01 Reading" },
    { sec: 522, label: "8:42 Writing" },
    { sec: 612, label: "10:12 Speaking" }
  ],

  render(lang, isDone) {
    const isId = lang === "id";
    return `
      <div class="chapter-header-banner" style="background:linear-gradient(120deg, #b91c1c 0%, #13294b 100%);">
        <div class="chapter-kicker">${isId ? "ORIENTASI AWAL • INTRODUCTION TO IELTS" : "ORIENTATION • INTRODUCTION TO IELTS"}</div>
        <h2>🎓 ${isId ? "Pengenalan Format Tes IELTS (Video Resmi & Rangkuman)" : "Introduction to IELTS: Understand the Test Format"}</h2>
        <p>${isId
          ? "Tonton video panduan resmi dari British Council (TakeIELTS Official, 12:12) tentang format tes IELTS Academic & General Training, sistem Band Score 0–9, serta gambaran 4 keterampilan (Listening, Reading, Writing, Speaking), lalu pelajari rangkumannya di bawah ini."
          : "Watch the official British Council (TakeIELTS Official, 12:12) ultimate guide to the IELTS Academic & General Training test format, the 0–9 Band Score scale, and all four skills (Listening, Reading, Writing, Speaking), followed by a structured summary below."
        }</p>
      </div>

      <section class="lesson-section">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <h3 style="margin:0;">🎬 ${isId ? "Video: Understand the IELTS Test Format (The Ultimate Guide)" : "Video: Understand the IELTS Test Format (The Ultimate Guide)"}</h3>
          <a href="https://www.youtube.com/watch?v=${this.VIDEO_ID}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">↗ ${isId ? "Buka di YouTube" : "Watch on YouTube"}</a>
        </div>

        <div class="yt-embed-wrap">
          <iframe
            id="intro-yt-iframe"
            src="https://www.youtube.com/embed/${this.VIDEO_ID}?rel=0"
            title="Understand the IELTS test format: The ultimate guide | TakeIELTS Preparation"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen>
          </iframe>
        </div>

        <div style="margin-top:12px;">
          <div style="font-size:0.78rem; font-weight:800; color:var(--muted); text-transform:uppercase; letter-spacing:0.04em; margin-bottom:6px;">
            ⏱️ ${isId ? "Lompat Cepat ke Bagian Video (Klik Timestamp):" : "Quick-Jump Video Timestamps (Click to Jump):"}
          </div>
          <div class="yt-ts-pills">
            ${this.TIMESTAMPS.map((ts) => `
              <button type="button" class="step-tab" data-yt-jump="${ts.sec}">${ts.label}</button>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="lesson-section">
        <h3>📝 ${isId ? "Rangkuman Isi Video" : "Video Summary & Key Takeaways"}</h3>

        <h4 style="margin:10px 0 6px;">1. ${isId ? "Gambaran Umum & Sistem Penilaian IELTS Band Scores (0:37 – 1:27)" : "Quick Overview & IELTS Band Scores (0:37 – 1:27)"}</h4>
        <ul style="margin:4px 0 12px 18px; display:flex; flex-direction:column; gap:5px;">
          ${isId ? `
            <li><strong>Empat Keterampilan Utama:</strong> IELTS menilai <em>Listening</em>, <em>Reading</em>, <em>Writing</em>, dan <em>Speaking</em> dengan total durasi ujian sekitar <strong>2 jam 45 menit</strong>.</li>
            <li><strong>Skala Band 0–9:</strong> Tidak ada istilah "lulus" atau "gagal" di IELTS. Setiap keterampilan dinilai pada skala <strong>0 sampai 9</strong> (dalam kelipatan penuh atau setengah, mis. 6.5, 7.0, 7.5), lalu dirata-ratakan dan dibulatkan ke setengah band terdekat untuk menghasilkan <strong>Overall Band Score</strong>.</li>
          ` : `
            <li><strong>Four Core Skills:</strong> IELTS assesses <em>Listening</em>, <em>Reading</em>, <em>Writing</em>, and <em>Speaking</em> across a total test time of approximately <strong>2 hours 45 minutes</strong>.</li>
            <li><strong>0–9 Band Score Scale:</strong> There is no pass or fail in IELTS. Each skill is graded from <strong>0 to 9</strong> (in whole or half bands, e.g. 6.5, 7.0, 7.5), and the four scores are averaged and rounded to the nearest 0.5 to produce your <strong>Overall Band Score</strong>.</li>
          `}
        </ul>

        <h4 style="margin:14px 0 6px;">2. ${isId ? "Jenis Tes & Mode Pelaksanaan: Academic vs General Training (1:28 – 3:19)" : "Test Types & Delivery Modes: Academic vs General Training (1:28 – 3:19)"}</h4>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width:24%;">${isId ? "Jenis Tes" : "Test Type"}</th>
                <th style="width:38%;">${isId ? "Diperuntukkan Bagi" : "Best Suited For"}</th>
                <th>${isId ? "Perbedaan Utama" : "Key Differences"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>IELTS Academic</strong></td>
                <td>${isId ? "Studi sarjana/pascasarjana di universitas berbahasa Inggris atau registrasi profesi (dokter, perawat, insinyur)." : "Undergraduate/postgraduate university admission or professional registration (medicine, nursing, engineering)."}</td>
                <td>${isId ? "Teks Reading bersifat akademis panjang; Writing Task 1 meminta deskripsi grafik, tabel, proses, atau peta." : "Long academic Reading passages; Writing Task 1 requires summarising charts, tables, processes, or maps."}</td>
              </tr>
              <tr>
                <td><strong>IELTS General Training</strong></td>
                <td>${isId ? "Migrasi/imigrasi (Australia, Kanada, Selandia Baru, Inggris), pekerjaan non-akademik, atau pendidikan menengah." : "Migration (Australia, Canada, New Zealand, UK), work experience, or secondary education."}</td>
                <td>${isId ? "Teks Reading mencakup kehidupan sehari-hari & tempat kerja; Writing Task 1 berupa penulisan surat (formal/semi-formal/informal)." : "Reading focuses on everyday and workplace texts; Writing Task 1 requires writing a letter (formal, semi-formal, or informal)."}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style="margin-top:8px; font-size:0.9rem;">
          <strong>${isId ? "Mode Ujian:" : "Test Delivery Options:"}</strong>
          ${isId
            ? "Tersedia dalam format <strong>Paper-based</strong> (di pusat tes), <strong>Computer-delivered</strong> (di pusat tes dengan hasil lebih cepat), dan <strong>IELTS Online</strong> (khusus Academic dari rumah). <em>Listening</em> dan <em>Speaking</em> identik untuk Academic maupun General Training."
            : "Available as <strong>Paper-based</strong> (at a test centre), <strong>Computer-delivered</strong> (at a test centre with faster results), and <strong>IELTS Online</strong> (Academic from home). <em>Listening</em> and <em>Speaking</em> are identical for both Academic and General Training."
          }
        </p>

        <h4 style="margin:16px 0 8px;">3. ${isId ? "Ringkasan 4 Bagian Tes & Tips Utama dari Video (3:20 – 11:24)" : "Summary of All 4 Test Sections & Top Tips (3:20 – 11:24)"}</h4>
        <div class="data-table-wrap">
          <table class="data-table teal-head">
            <thead>
              <tr>
                <th style="width:16%;">${isId ? "Bagian" : "Section"}</th>
                <th style="width:20%;">${isId ? "Durasi & Struktur" : "Timing & Structure"}</th>
                <th style="width:32%;">${isId ? "Tipe Soal / Format" : "Question Types / Format"}</th>
                <th>${isId ? "Tips Kunci dari Video" : "Top Tips from the Video"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>🎧 Listening</strong><br/><span class="muted-text" style="font-size:0.76rem;">(3:20 – 6:00)</span></td>
                <td>${isId ? "~30 menit • 4 bagian (Parts 1–4) • 40 soal (+10 mnt pindah jawaban di kertas / 2 mnt cek di komputer)." : "~30 min • 4 parts • 40 questions (+10 min transfer on paper / 2 min review on computer)."}</td>
                <td>${isId ? "Multiple choice, matching, map/plan/diagram labelling, form/note/table/summary completion, short-answer." : "Multiple choice, matching, map/plan/diagram labelling, form/note/table/summary completion, short-answer."}</td>
                <td>${isId ? "Audio hanya diputar <strong>satu kali</strong>. Manfaatkan waktu jeda untuk membaca soal lebih dulu, perhatikan <em>distractors</em> (koreksi pembicara), ejaan, dan batas kata." : "Recordings play <strong>once only</strong>. Read questions ahead during pauses, watch out for speaker distractors, spelling, and word limits."}</td>
              </tr>
              <tr>
                <td><strong>📖 Reading</strong><br/><span class="muted-text" style="font-size:0.76rem;">(6:01 – 8:41)</span></td>
                <td>${isId ? "60 menit • 3 bagian • 40 soal (tidak ada waktu tambahan pindah jawaban)." : "60 min • 3 sections • 40 questions (no extra transfer time)."}</td>
                <td>${isId ? "True/False/Not Given, Yes/No/Not Given, matching headings/info, multiple choice, sentence/summary completion, diagram labelling." : "True/False/Not Given, Yes/No/Not Given, matching headings/information, multiple choice, completion, diagram labelling."}</td>
                <td>${isId ? "Gunakan teknik <em>skimming</em> (ide pokok) & <em>scanning</em> (detail spesifik). Kelola waktu (~20 menit per teks) dan jangan terpaku terlalu lama pada 1 soal sulit." : "Use <em>skimming</em> (gist) and <em>scanning</em> (specific details). Manage your time (~20 min per passage) and never get stuck too long on one item."}</td>
              </tr>
              <tr>
                <td><strong>✍️ Writing</strong><br/><span class="muted-text" style="font-size:0.76rem;">(8:42 – 10:11)</span></td>
                <td>${isId ? "60 menit • 2 tugas:<br/>Task 1 (≥150 kata, ~20 mnt)<br/>Task 2 (≥250 kata, ~40 mnt, bobot 2×)." : "60 min • 2 tasks:<br/>Task 1 (≥150 words, ~20 min)<br/>Task 2 (≥250 words, ~40 min, 2× weight)."}</td>
                <td>${isId ? "<strong>Task 1:</strong> laporan data visual (Academic) atau surat (General Training).<br/><strong>Task 2:</strong> esai argumen/diskusi formal (sama untuk keduanya)." : "<strong>Task 1:</strong> visual data report (Academic) or letter (General Training).<br/><strong>Task 2:</strong> formal discursive essay (both Academic & GT)."}</td>
                <td>${isId ? "Luangkan waktu perencanaan sebelum menulis, penuhi batas kata minimum, gunakan paragraf jelas, dan sisihkan waktu untuk <em>proofreading</em>." : "Plan before writing, meet minimum word counts, organise ideas into clear paragraphs, and reserve time for proofreading."}</td>
              </tr>
              <tr>
                <td><strong>🎙️ Speaking</strong><br/><span class="muted-text" style="font-size:0.76rem;">(10:12 – 11:24)</span></td>
                <td>${isId ? "11–14 menit • Wawancara langsung (tatap muka atau video-call) dengan penguji resmi." : "11–14 min • Live face-to-face or video-call interview with a certified examiner."}</td>
                <td>${isId ? "<strong>Part 1 (4–5 mnt):</strong> topik sehari-hari.<br/><strong>Part 2 (3–4 mnt):</strong> <em>cue card</em> (1 mnt persiapan + 1–2 mnt bicara).<br/><strong>Part 3 (4–5 mnt):</strong> diskusi analitis dua arah." : "<strong>Part 1 (4–5 min):</strong> familiar everyday topics.<br/><strong>Part 2 (3–4 min):</strong> cue card (1 min prep + 1–2 min talk).<br/><strong>Part 3 (4–5 min):</strong> abstract two-way discussion."}</td>
                <td>${isId ? "Berbicaralah secara alami dan percaya diri—hindari menghafal jawaban. Kembangkan jawaban dengan alasan serta contoh konkret." : "Speak naturally and confidently—avoid memorised scripts. Extend your answers with clear reasons and real examples."}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="callout" style="margin-top:16px;">
          <strong>🎯 ${isId ? "Langkah Berikutnya di LMS Ini:" : "Your Next Step in This LMS:"}</strong><br/>
          ${isId
            ? "Setelah memahami gambaran besar tes IELTS dari video ini, Anda dapat langsung menjelajahi keempat modul utama (<strong>Listening, Reading, Writing, Speaking</strong>) serta <strong>Vocabulary Supplement</strong> di panel kiri secara bebas sesuai kebutuhan belajar Anda."
            : "Now that you understand the full IELTS test format, feel free to jump straight into any of the four core modules (<strong>Listening, Reading, Writing, Speaking</strong>) or the <strong>Vocabulary Supplement</strong> in the sidebar at your own pace."
          }
        </div>
      </section>

      <div class="chapter-footer-bar">
        <button class="btn btn-outline" id="btn-intro-to-dash">← ${isId ? "Kembali ke Dashboard" : "Back to Dashboard"}</button>
        <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
          ${isDone ? `<span class="band-pill band-high">✓ ${isId ? "Selesai" : "Completed"}</span>` : ""}
          <button class="btn btn-teal" id="btn-complete-intro">
            ${isDone
              ? (isId ? "Lanjut ke Listening Module →" : "Continue to Listening Module →")
              : (isId ? "✓ Tandai Selesai & Lanjut ke Listening →" : "✓ Mark Complete & Go to Listening →")
            }
          </button>
        </div>
      </div>
    `;
  },

  bindInteractive({ onComplete, onBackDash }) {
    const iframe = document.getElementById("intro-yt-iframe");
    document.querySelectorAll("[data-yt-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sec = Number(btn.dataset.ytJump || 0);
        document.querySelectorAll("[data-yt-jump]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        if (iframe) {
          iframe.src = `https://www.youtube.com/embed/${this.VIDEO_ID}?start=${sec}&autoplay=1&rel=0`;
          iframe.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });

    const dashBtn = document.getElementById("btn-intro-to-dash");
    if (dashBtn && onBackDash) dashBtn.addEventListener("click", onBackDash);

    const doneBtn = document.getElementById("btn-complete-intro");
    if (doneBtn && onComplete) doneBtn.addEventListener("click", onComplete);
  }
};
