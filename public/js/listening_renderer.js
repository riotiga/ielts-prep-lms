// Bilingual (EN / ID) Renderer for IELTS Listening Chapters 1–3
window.ListeningRenderer = {
  renderLessonChapter(chapterId, lang = "en") {
    const isId = lang === "id";
    switch (chapterId) {
      case "ls1": return this.renderLs1(isId);
      case "ls2": return this.renderLs2(isId);
      case "ls3": return this.renderLs3(isId);
      default: return "<p>Chapter not found.</p>";
    }
  },

  renderLs1(isId) {
    return `
      <section class="lesson-section">
        <h3>${isId ? "1.1 Format Tes dan Progresi Empat Bagian (Parts 1–4)" : "1.1 Test Format and the Four-Part Progression"}</h3>
        <p>${isId
          ? "Peserta IELTS Academic maupun General Training mengikuti tes Listening yang <strong>persis sama</strong>. Tes terdiri dari empat bagian dengan masing-masing 10 soal (total <strong>40 soal</strong>), disusun makin menantang dari Part 1 hingga Part 4. Pertanyaan selalu mengikuti urutan kronologis rekaman, dan setiap rekaman <strong>hanya diputar satu kali</strong> dengan variasi aksen British, Australian, New Zealand, dan North American."
          : "Both IELTS Academic and General Training candidates take the exact same Listening paper: four parts × 10 questions (<strong>40 questions total</strong>) arranged in increasing difficulty. Questions always follow the exact chronological order of the recording, and each recording is played <strong>once only</strong> across British, Australian, New Zealand, and North American accents."}</p>
        <div class="data-table-wrap">
          <table class="data-table crimson-head">
            <thead>
              <tr>
                <th>Part</th>
                <th>${isId ? "Konteks & Domain" : "Context & Domain"}</th>
                <th>${isId ? "Pembicara & Format" : "Speakers & Format"}</th>
                <th>${isId ? "Topik & Fokus Utama" : "Typical Topics & Focus"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Part 1</strong></td>
                <td>${isId ? "Sosial sehari-hari" : "Everyday social context"}</td>
                <td>${isId ? "Dialog dua pembicara" : "Dialogue between two speakers"}</td>
                <td>${isId ? "Percakapan transaksional: pemesanan akomodasi, agen kerja, perjalanan, keanggotaan. Fokus nama, ejaan, angka, tanggal, dan harga." : "Transactional exchanges: booking accommodation, job agency, travel enquiries. Heavy focus on names, spelling, numbers, dates, and prices."}</td>
              </tr>
              <tr>
                <td><strong>Part 2</strong></td>
                <td>${isId ? "Sosial sehari-hari" : "Everyday social context"}</td>
                <td>${isId ? "Monolog (1 pembicara utama)" : "Monologue (one main speaker)"}</td>
                <td>${isId ? "Tur taman/fasilitas, pengarahan liburan, instruksi keselamatan, tata letak museum. Sering muncul Map Labelling & Multiple Choice." : "Public talks and orientations: park/facility tours, holiday briefings, safety instructions, museum layouts. Frequent map labelling & MCQ."}</td>
              </tr>
              <tr>
                <td><strong>Part 3</strong></td>
                <td>${isId ? "Konteks pendidikan & pelatihan" : "Educational & training context"}</td>
                <td>${isId ? "Diskusi 2–4 pembicara (mahasiswa & tutor)" : "Conversation (2–4 speakers, students & tutor)"}</td>
                <td>${isId ? "Diskusi akademik: proyek riset, tugas kuliah, strategi belajar. Menguji kesepakatan, sikap pembicara, dan distractor halus." : "Academic discussions: planning research, reviewing assignments. Tests speaker agreement, attitudes, and subtle distractors."}</td>
              </tr>
              <tr>
                <td><strong>Part 4</strong></td>
                <td>${isId ? "Subjek akademik" : "Academic subject"}</td>
                <td>${isId ? "Monolog akademik (kuliah universitas)" : "Academic monologue (university lecture)"}</td>
                <td>${isId ? "Kuliah mini topik spesialis (ekologi, sejarah, psikologi) tanpa jeda di tengah. Menguji Note Completion, signposting, dan kosakata akademik." : "Mini-lecture on a specialist topic with no mid-section break. Tests note completion, signposting, and academic vocabulary."}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="lesson-section">
        <h3>${isId ? "1.2 Ringkasan Waktu, Penilaian & Konversi Band Score" : "1.2 Test Summary, Timing, and Band Conversion"}</h3>
        <ul>
          <li><strong>${isId ? "Durasi Audio:" : "Audio Duration:"}</strong> ${isId ? "±30 menit untuk 4 rekaman (sudah termasuk jeda singkat preview & review)." : "Approximately 30 minutes across all four recordings (including brief preview/review pauses)."}</li>
          <li><strong>${isId ? "Waktu Cek / Transfer Jawaban:" : "Transfer / Check Time:"}</strong> ${isId ? "Tes kertas: <strong>+10 menit</strong> memindahkan jawaban ke lembar jawaban. Tes komputer: <strong>+2 menit</strong> memeriksa jawaban ketikan." : "Paper-based: <strong>+10 minutes</strong> transfer time. Computer-delivered: <strong>+2 minutes</strong> review time."}</li>
          <li><strong>${isId ? "Sistem Skor:" : "Marking:"}</strong> ${isId ? "1 poin per jawaban benar (tanpa penalti jawaban salah). Skor mentah /40 dikonversi ke Band 1–9." : "1 mark per correct answer (no penalty for wrong answers), converted out of 40 to Band 1–9."}</li>
        </ul>
        <div class="data-table-wrap">
          <table class="data-table teal-head">
            <thead><tr><th>Band Score</th><th>9.0</th><th>8.5</th><th>8.0</th><th>7.5</th><th>7.0</th><th>6.5</th><th>6.0</th><th>5.5</th><th>5.0</th></tr></thead>
            <tbody>
              <tr><td><strong>${isId ? "Skor Mentah (/40)" : "Raw Score (/40)"}</strong></td><td>39–40</td><td>37–38</td><td>35–36</td><td>32–34</td><td>30–31</td><td>26–29</td><td>23–25</td><td>18–22</td><td>16–17</td></tr>
              <tr><td><strong>${isId ? "Target Akurasi" : "Accuracy Target"}</strong></td><td>98%</td><td>93%</td><td>88%</td><td>80%</td><td>75%</td><td>65%</td><td>58%</td><td>45%</td><td>40%</td></tr>
            </tbody>
          </table>
        </div>

        <h4>▸ ${isId ? "1.3 Lima Keterampilan Inti yang Dinilai" : "1.3 Core Listening Skills Assessed"}</h4>
        <ul>
          <li><strong>Listening for Specific Information:</strong> ${isId ? "Menangkap detail faktual cepat seperti ejaan nama, kode pos, nomor telepon, harga, jam buka, dan tanggal." : "Catching spelt names, postcodes, telephone numbers, prices, opening hours, and dates."}</li>
          <li><strong>Understanding Main Ideas &amp; Gist:</strong> ${isId ? "Memahami topik utama dan tujuan pembicara meskipun detail bergerak cepat." : "Grasping overall topic, purpose, and central takeaway."}</li>
          <li><strong>Recognising Opinions, Attitudes &amp; Agreement:</strong> ${isId ? "Membedakan opini/kesepakatan asli dari usulan yang ditolak (sangat penting di Part 3)." : "Distinguishing genuine agreement or attitude from rejected suggestions (crucial in Part 3)."}</li>
          <li><strong>Following Argument Development:</strong> ${isId ? "Mengikuti <em>signpost phrases</em> ('Turning now to...', 'However, recent research shows...') pada kuliah Part 4." : "Using structural signpost phrases to follow complex lecture stages in Part 4."}</li>
          <li><strong>Paraphrase Recognition &amp; Spatial Tracking:</strong> ${isId ? "Mencocokkan sinonim lisan dengan soal tertulis serta melacak arah pada peta/diagram." : "Matching spoken synonyms to printed prompts while extracting exact verbatim gap-fill words."}</li>
        </ul>
      </section>
    `;
  },

  renderLs2(isId) {
    const types = [
      { n: "1", color: "#d71920", title: "Multiple Choice", desc: isId ? "Pilih 1 huruf benar (A, B, atau C) atau multi-huruf bila diminta. <strong>Tips:</strong> Hampir semua opsi akan disebut di audio! Dengarkan kata kontras (<em>actually, although, used to</em>) yang menggugurkan <em>distractor</em>." : "Choose one letter (A–C) or multiple letters if instructed. <strong>Tip:</strong> Expect all options to be mentioned! Listen for contrast markers ('actually', 'although', 'used to') ruling out distractors." },
      { n: "2", color: "#13294b", title: "Matching", desc: isId ? "Cocokkan daftar bernomor (selalu berurutan sesuai audio!) dengan kotak opsi berhuruf (A–H). <strong>Tips:</strong> Parafrasekan kata pendek di kotak opsi sebelum audio mulai agar langsung peka terhadap sinonim lisan." : "Match numbered items (always in audio order) to a lettered box (A–H). <strong>Tip:</strong> Mentally paraphrase box words before listening so you catch spoken synonyms instantly." },
      { n: "3", color: "#0d7a6f", title: "Plan / Map / Diagram Labelling", desc: isId ? "Lengkapi label pada peta taman/kota atau denah (pilih huruf A–I atau tulis kata). <strong>Tips:</strong> Cek kompas (N/S/E/W) dan titik awal (mis. <em>South gate</em>) SEBELUM audio dimulai, lalu telusuri rute secara fisik dengan kursor." : "Label a map, floor plan, or diagram (A–I or short words). <strong>Tip:</strong> Check the compass (N/S/E/W) and starting point BEFORE audio starts, and trace the route physically." },
      { n: "4", color: "#5b35b5", title: "Form / Note / Table / Flow-Chart Completion", desc: isId ? "Isi bagian kosong dengan kata tepat dari audio sesuai <em>word limit</em>. <strong>Tips:</strong> Jangan pernah ubah bentuk kata yang terdengar (jangan hilangkan '-s' jamak) dan perhatikan satuan tercetak seperti '£' atau '%'." : "Fill gaps with exact spoken words within the word limit. <strong>Tip:</strong> Never alter tense or drop plural '-s', and notice pre-printed units like '£' or '%'." },
      { n: "5", color: "#d71920", title: "Sentence Completion", desc: isId ? "Lengkapi kalimat ringkasan menggunakan kata persis dari rekaman. <strong>Tips:</strong> Baca ulang kalimat utuh setelah mengisi untuk memastikan kecocokan grammar (tunggal/jamak, kata benda/kerja)." : "Complete summary sentences using exact audio words within the limit. <strong>Tip:</strong> Re-read the completed sentence silently to verify grammatical fit." },
      { n: "6", color: "#0d7a6f", title: "Short-Answer Questions", desc: isId ? "Jawab pertanyaan <em>What, Where, Which, How</em> dalam batas kata. Untuk daftar multi-item (mis. <em>What THREE items...?</em>), urutan boleh bebas. Waspadai item yang dilarang/ditolak pembicara tepat di sebelah item yang benar." : "Answer Wh-questions concisely within the word limit. Multi-item lists may be written in any order. Watch for rejected items ('don't bring shorts') next to valid ones." }
    ];

    const matrix = [
      ["1. Multiple Choice", "Letter (A–C / multi)", isId ? "Soal: Ya | Opsi: Tidak selalu" : "Qs: Yes | Options: Not always", isId ? "Distractor yang mengulang kata audio dengan makna berbeda / koreksi diri." : "Distractors using audio words with altered meaning or self-correction."],
      ["2. Matching", "Letter (e.g. A–H)", isId ? "Item bernomor: Ya" : "Numbered items: Yes", isId ? "Parafrase berat pada kotak opsi; pembicara berdebat sebelum sepakat." : "Heavy paraphrasing of box traits; speakers debating before agreeing."],
      ["3. Map / Diagram", "Letter (A–I) / words", isId ? "Ya" : "Yes", isId ? "Tertukar kiri/kanan vs Utara/Selatan/Timur/Barat; lupa titik awal." : "Confusing left/right vs N/S/E/W; missing the starting landmark."],
      ["4. Form / Note / Table", "Exact words/numbers", isId ? "Ya (baris demi baris)" : "Yes (top down)", isId ? "Melebihi word limit, salah eja nama yang dieja, atau hilang '-s' jamak." : "Exceeding word limit, misspelling dictated names, dropping plural '-s'."],
      ["5. Sentence Completion", "Exact words/numbers", isId ? "Ya" : "Yes", isId ? "Grammar tidak cocok (menulis 'road' padahal audio berkata 'roads')." : "Grammatical mismatch (singular 'road' when audio says 'roads')."],
      ["6. Short-Answer", "Exact words/numbers", isId ? "Ya (daftar multi-item bebas)" : "Yes (multi-item: any order)", isId ? "Tertukar detail Pembicara A vs Pembicara B, atau melebihi batas kata." : "Confusing Speaker A's detail with Speaker B's, or exceeding word limit."]
    ];

    return `
      <section class="lesson-section">
        <h3>${isId ? "2.1 Panduan Lengkap 6 Tipe Soal IELTS Listening" : "2.1 Detailed Guide to All 6 Question Types"}</h3>
        <div class="pitfalls-grid">
          ${types.map((t) => `
            <div class="pitfall-card" style="border-left-color:${t.color};">
              <div class="pitfall-title">Type ${t.n} • ${t.title}</div>
              <p style="font-size:0.86rem; margin-top:4px;">${t.desc}</p>
            </div>
          `).join("")}
        </div>
      </section>

      <section class="lesson-section">
        <h3>${isId ? "2.2 Matriks Strategi Ringkas (6 Tipe Soal)" : "2.2 Quick-Reference Question Strategy Matrix"}</h3>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>${isId ? "Tipe Soal" : "Question Type"}</th><th>${isId ? "Format Jawaban" : "Answer Format"}</th><th>${isId ? "Urut Audio?" : "Follows Audio?"}</th><th>${isId ? "Risiko & Jebakan Utama" : "Primary Risk / Watch-Out"}</th></tr></thead>
            <tbody>
              ${matrix.map((r) => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  },

  renderLs3(isId) {
    const tips = isId ? [
      ["1. Ejaan wajib 100% akurat", "Salah satu huruf saja ('bilding' bukan 'building') = 0 poin. Ejaan British & American keduanya diterima."],
      ["2. Gunakan kata persis dari rekaman", "Untuk soal isian & jawaban singkat, jawaban selalu diucapkan verbatim di audio—jangan diparafrasekan atau diubah tenses-nya."],
      ["3. Patuhi word & number limit secara ketat", "Menulis 1 kata lebih dari batas otomatis bernilai 0. Kata ber-hyphen ('co-operative', 'check-in') dihitung 1 kata."],
      ["4. Word limit berarti 'maksimal hingga batas tersebut'", "Jika batasnya NO MORE THAN THREE WORDS, jawaban 1, 2, atau 3 kata semuanya sah—jangan menambah kata tidak perlu."],
      ["5. Antisipasi paraphrasing di sekitar kotak kosong", "Kata di sekitar blank biasanya diparafrasekan ('construction of' → 'making'), sementara kata jawabannya persis seperti yang diucapkan."],
      ["6. Percayai urutan kronologis soal", "Jawaban muncul berurutan dari Q1 hingga Q40 (meski dalam 1 soal MCQ, opsi C bisa dibahas sebelum opsi A)."],
      ["7. Lacak posisi memakai guide words & headings", "Gunakan subjudul, tanggal, dan nama diri sebagai penunjuk lokasi; arahkan mata satu baris di depan soal aktif."],
      ["8. Segera lanjut jika tertinggal satu soal", "Panik memikirkan satu soal terlewat bisa membuat Anda kehilangan 3 soal berikutnya. Lewati, kunci guide word berikutnya, lalu isi saat review."],
      ["9. Jangan pernah kosongkan satu kotak pun", "Tidak ada pengurangan nilai untuk jawaban salah—tebakan logis berbasis grammar selalu lebih baik daripada kosong."],
      ["10. Prediksi jenis kata saat jeda 30 detik", "'a/an/the' menandakan kata benda, '£ ___' menandakan angka, dan blank sebelum kata benda ('___ skills') menandakan modifier."]
    ] : [
      ["1. Spell every answer accurately", "Even one typo ('bilding' instead of 'building') scores zero. Both UK and US spellings are accepted."],
      ["2. Use exact words/numbers from the recording", "For completion and short-answer tasks, answers are spoken verbatim—never paraphrase or alter word form."],
      ["3. Stick strictly to the word & number limit", "Even one extra word scores zero. Hyphenated words ('co-operative', 'check-in') count as one word."],
      ["4. Word limit means 'up to and including'", "NO MORE THAN THREE WORDS allows 1, 2, or 3 words—do not pad a crisp 1-word answer."],
      ["5. Expect paraphrasing around the blank", "Surrounding text paraphrases the audio ('construction of' → 'making'), while the target word itself is spoken verbatim."],
      ["6. Trust chronological question order", "Questions follow audio order from Q1 to Q40 (though MCQ options inside one item may be discussed out of A–B–C order)."],
      ["7. Track position with guide words & headings", "Keep your eye one line ahead; if you lose track, listen for the next printed heading or proper noun to re-sync."],
      ["8. Move on immediately if you miss an answer", "Never freeze over a missed blank—lock onto the next guide word and revisit blanks during review time."],
      ["9. Never leave a blank at the end", "Zero negative marking—make an informed grammatical guess for any empty slot."],
      ["10. Predict missing word type during 30s preview", "Use grammar clues ('a/an/the' → noun, '£ ___' → number, '___ skills' → modifier) before audio begins."]
    ];

    return `
      <section class="lesson-section">
        <h3>${isId ? "3.1 Sepuluh Teknik Terbukti IELTS Listening" : "3.1 Ten Proven IELTS Listening Techniques"}</h3>
        <div class="data-table-wrap">
          <table class="data-table purple-head">
            <thead><tr><th style="width:240px;">${isId ? "Teknik" : "Technique"}</th><th>${isId ? "Penerapan Saat Ujian" : "Exam Application"}</th></tr></thead>
            <tbody>
              ${tips.map((t) => `<tr><td><strong>${t[0]}</strong></td><td>${t[1]}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section class="lesson-section">
        <h3>${isId ? "3.2 Jebakan Distractor & Aturan 'Zero Silly Mistake'" : "3.2 'Zero Silly Mistake' Rules & Distractor Traps"}</h3>
        <div class="callout crimson">
          <strong>${isId ? "Waspadai Sinyal Distractor Klasik:" : "Classic Distractor Signals:"}</strong>
          ${isId
            ? "Pembicara sering menyebut opsi yang salah lebih dulu lalu mengoreksinya memakai kata kunci seperti: <strong>'actually', 'wait—no', 'used to be', 'rather than', 'except', 'instead of', 'however'</strong>. Jangan langsung mengunci jawaban sebelum pembicara menyelesaikan kalimatnya!"
            : "Speakers frequently mention a wrong option first and then correct themselves using pivot words: <strong>'actually', 'wait—no', 'used to be', 'rather than', 'except', 'instead of', 'however'</strong>."}
        </div>

        <h4>▸ ${isId ? "3.3 Checklist 60 Detik Sebelum Submit" : "3.3 60-Second Pre-Submission & Transfer Checklist"}</h4>
        <div class="data-table-wrap">
          <table class="data-table teal-head">
            <thead><tr><th style="width:65px;">${isId ? "Cek" : "Done"}</th><th>${isId ? "Item Pemeriksaan Akhir" : "Final Quality Check Item"}</th></tr></thead>
            <tbody>
              <tr><td><input type="checkbox" /></td><td><strong>${isId ? "Cek kesesuaian nomor soal:" : "Check alignment of every question number:"}</strong> ${isId ? "Pastikan jawaban Q15 benar-benar masuk ke kotak Q15." : "Confirm every answer sits in its exact numbered box."}</td></tr>
              <tr><td><input type="checkbox" /></td><td><strong>${isId ? "Audit semua batas kata (Word Limit):" : "Audit every word limit:"}</strong> ${isId ? "Pastikan tidak ada jawaban melebihi ONE/TWO/THREE WORDS." : "Guarantee zero answers exceed the stated word limit."}</td></tr>
              <tr><td><input type="checkbox" /></td><td><strong>${isId ? "Periksa akhiran jamak '-s' & nama yang dieja:" : "Inspect plurals, double letters, and dictated names:"}</strong> ${isId ? "Cek ulang kata seperti roads, insects, nests, snakes, dan Jamieson." : "Re-check tricky plurals (roads, insects, nests, snakes) and spelt surnames (Jamieson)."}</td></tr>
              <tr><td><input type="checkbox" /></td><td><strong>${isId ? "Cek huruf vs. kata:" : "Verify letters vs words:"}</strong> ${isId ? "Untuk MCQ, Matching, dan Map, tulis hurufnya saja (mis. 'E')." : "For MCQ, Matching, and Map tasks, write ONLY the letter (e.g. 'E')."}</td></tr>
              <tr><td><input type="checkbox" /></td><td><strong>${isId ? "Pastikan nol kotak kosong:" : "Fill every blank:"}</strong> ${isId ? "Tidak ada penalti untuk tebakan yang salah." : "No penalty applies for incorrect guesses."}</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    `;
  }
};
