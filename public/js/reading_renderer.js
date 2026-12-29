// Bilingual (EN / ID) Renderer for IELTS Academic Reading Chapters 1–3
window.ReadingRenderer = {
  renderLessonChapter(chapterId, lang = "en") {
    const isId = lang === "id";
    switch (chapterId) {
      case "rd1": return this.renderRd1(isId);
      case "rd2": return this.renderRd2(isId);
      case "rd3": return this.renderRd3(isId);
      default: return "<p>Chapter not found.</p>";
    }
  },

  renderRd1(isId) {
    if (isId) {
      return `
        <section class="lesson-section">
          <h3>1.1 Format Tes, Waktu, dan Sistem Penilaian</h3>
          <p>Teks IELTS Academic Reading diambil dari buku, jurnal, majalah, surat kabar, dan sumber online tepercaya untuk pembaca umum. Anda tidak memerlukan pengetahuan latar belakang spesialis; jika ada istilah teknis khusus, definisi singkat selalu disediakan dalam teks.</p>
          <div class="data-table-wrap">
            <table class="data-table crimson-head">
              <thead><tr><th>Komponen Tes</th><th>Spesifikasi Resmi IELTS Academic Reading</th></tr></thead>
              <tbody>
                <tr><td><strong>Batas Waktu</strong></td><td>60 menit total (tidak ada waktu tambahan untuk memindahkan jawaban; kelola waktu secara terus-menerus).</td></tr>
                <tr><td><strong>Jumlah Bagian</strong></td><td>3 teks bacaan panjang (total 2.150–2.750 kata), tingkat kesulitan umumnya meningkat dari Passage 1 ke Passage 3.</td></tr>
                <tr><td><strong>Jumlah Soal</strong></td><td>40 soal total (biasanya 13–14 soal per teks) yang diambil dari 11 tipe soal resmi.</td></tr>
                <tr><td><strong>Sumber &amp; Gaya Teks</strong></td><td>Buku, jurnal, majalah, koran, dan artikel online bergaya <em>narrative</em>, <em>descriptive</em>, <em>analytical</em>, atau <em>discursive/argumentative</em>.</td></tr>
                <tr><td><strong>Penilaian &amp; Band Score</strong></td><td>1 poin per jawaban benar (tidak ada pengurangan nilai untuk jawaban salah). Skor mentah /40 dikonversi menjadi Band 1–9.</td></tr>
              </tbody>
            </table>
          </div>

          <h4>▸ Panduan Konversi Skor Mentah ke Band Score Academic Reading</h4>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead><tr><th>Target Band</th><th>9.0</th><th>8.5</th><th>8.0</th><th>7.5</th><th>7.0</th><th>6.5</th><th>6.0</th><th>5.5</th><th>5.0</th></tr></thead>
              <tbody>
                <tr><td><strong>Jawaban Benar (/40)</strong></td><td>39–40</td><td>37–38</td><td>35–36</td><td>33–34</td><td>30–32</td><td>27–29</td><td>23–26</td><td>19–22</td><td>15–18</td></tr>
                <tr><td><strong>Maks. Kesalahan</strong></td><td>0–1</td><td>2–3</td><td>4–5</td><td>6–7</td><td>8–10</td><td>11–13</td><td>14–17</td><td>18–21</td><td>22–25</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="lesson-section">
          <h3>1.2 Enam Kemampuan Reading yang Dinilai &amp; Empat Gaya Teks</h3>
          <ul>
            <li><strong>Mengidentifikasi tujuan penulis (<em>writer's overall purpose</em>):</strong> Mengenali apakah teks bertujuan memberi informasi, mengevaluasi teori, mengulas buku, atau meyakinkan pembaca.</li>
            <li><strong>Mengikuti argumen utama:</strong> Melacak klaim logis, sanggahan (<em>counter-arguments</em>), hubungan sebab-akibat, dan bukti pendukung lintas paragraf.</li>
            <li><strong>Mengidentifikasi opini &amp; sikap:</strong> Membedakan fakta netral dari pendapat pribadi penulis atau kutipan peneliti/pakar.</li>
            <li><strong>Menemukan informasi spesifik:</strong> Melakukan <em>scanning</em> cepat untuk tanggal, angka statistik, nama, lokasi, definisi, dan detail yang diparafrasekan.</li>
            <li><strong>Membedakan ide pokok dari detail pendukung:</strong> Sangat penting untuk soal <em>Matching Headings</em>.</li>
            <li><strong>Mengekstrak informasi ke format terstruktur:</strong> Memindahkan kata tepat dari teks ke diagram, ringkasan, tabel, atau catatan sesuai batas kata (<em>word limit</em>).</li>
          </ul>
          <div class="callout">
            <strong>Empat Gaya Teks Akademik Utama:</strong>
            <ol style="margin:6px 0 0 18px;">
              <li><strong>Analytical:</strong> Menjelaskan konsep, mekanisme, atau sebab-akibat (mis. gen beruang kutub).</li>
              <li><strong>Descriptive:</strong> Menyajikan detail faktual tentang tempat, objek, situs sejarah, atau proses teknis (mis. <em>urban rooftop farming</em>).</li>
              <li><strong>Discursive / Argumentative:</strong> Menimbang berbagai sudut pandang atau perdebatan (mis. <em>de-extinction</em> atau dampak AI).</li>
              <li><strong>Narrative / Biographical:</strong> Menelusuri peristiwa atau penemuan secara kronologis (mis. William Henry Perkin atau pelarian Raja Charles II).</li>
            </ol>
          </div>
        </section>
      `;
    }
    return `
      <section class="lesson-section">
        <h3>1.1 Test Format, Timing, and Scoring</h3>
        <p>IELTS Academic Reading texts are drawn from authentic books, journals, magazines, newspapers, and reputable online resources written for a non-specialist audience. No specialist background knowledge is ever required; whenever specialist vocabulary appears, a brief glossary definition is supplied.</p>
        <div class="data-table-wrap">
          <table class="data-table crimson-head">
            <thead><tr><th>Test Component</th><th>Official IELTS Academic Reading Specification</th></tr></thead>
            <tbody>
              <tr><td><strong>Time Allowed</strong></td><td>60 minutes in total (no extra time is given to transfer answers; manage your clock continuously).</td></tr>
              <tr><td><strong>Number of Sections</strong></td><td>3 long reading passages with a combined length of 2,150–2,750 words, generally increasing in difficulty.</td></tr>
              <tr><td><strong>Number of Questions</strong></td><td>40 questions in total (typically 13–14 questions per passage) drawn from 11 official task types.</td></tr>
              <tr><td><strong>Text Sources &amp; Styles</strong></td><td>Books, journals, magazines, newspapers, and online articles in narrative, descriptive, analytical, or discursive/argumentative styles.</td></tr>
              <tr><td><strong>Marking &amp; Band Score</strong></td><td>1 mark per correct answer (no penalty for wrong answers). Raw scores out of 40 convert to Band 1–9 in whole or half bands.</td></tr>
            </tbody>
          </table>
        </div>

        <h4>▸ Indicative Academic Reading Raw Score to Band Score Guide</h4>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>Target Band</th><th>9.0</th><th>8.5</th><th>8.0</th><th>7.5</th><th>7.0</th><th>6.5</th><th>6.0</th><th>5.5</th><th>5.0</th></tr></thead>
            <tbody>
              <tr><td><strong>Correct Answers (/40)</strong></td><td>39–40</td><td>37–38</td><td>35–36</td><td>33–34</td><td>30–32</td><td>27–29</td><td>23–26</td><td>19–22</td><td>15–18</td></tr>
              <tr><td><strong>Max Errors Allowed</strong></td><td>0–1</td><td>2–3</td><td>4–5</td><td>6–7</td><td>8–10</td><td>11–13</td><td>14–17</td><td>18–21</td><td>22–25</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="lesson-section">
        <h3>1.2 Assessed Reading Skills and Academic Text Styles</h3>
        <ul>
          <li><strong>Identify the writer's overall purpose:</strong> Recognise why the passage was written (to inform, evaluate a theory, review a book, or persuade).</li>
          <li><strong>Follow key arguments in a text:</strong> Track logical claims, counter-arguments, cause-and-effect chains, and supporting evidence across paragraphs.</li>
          <li><strong>Identify opinions and attitudes:</strong> Distinguish factual reporting from the writer's personal stance or quoted expert viewpoints.</li>
          <li><strong>Locate specific information:</strong> Scan rapidly for dates, statistics, names, locations, definitions, and paraphrased factual details.</li>
          <li><strong>Distinguish main ideas from supporting details:</strong> Crucial for Matching Headings.</li>
          <li><strong>Extract information to complete structured formats:</strong> Transfer precise wording into a diagram, summary, table, flow chart, or notes within strict word limits.</li>
        </ul>
        <div class="callout">
          <strong>Four Core Academic Text Styles:</strong>
          <ol style="margin:6px 0 0 18px;">
            <li><strong>Analytical:</strong> Explains concepts, mechanisms, or causes and effects (e.g. polar bear genes).</li>
            <li><strong>Descriptive:</strong> Provides factual detail about places, objects, historical sites, or technical processes (e.g. urban rooftop farming).</li>
            <li><strong>Discursive / Argumentative:</strong> Weighs competing viewpoints, theories, or debates (e.g. de-extinction or AI at work).</li>
            <li><strong>Narrative / Biographical:</strong> Traces events or discoveries in chronological order (e.g. William Henry Perkin or King Charles II).</li>
          </ol>
        </div>
      </section>
    `;
  },

  renderRd2(isId) {
    const matrixRows = [
      ["1. Multiple Choice", isId ? "Ya" : "Yes", "Letter (A–D)", isId ? "Ide pokok/detail; hindari distractor cakupan & tense." : "Detailed/main ideas; avoid scope/tense distractors."],
      ["2. True / False / Not Given", isId ? "Biasanya ya" : "Usually yes", "TRUE / FALSE / NG", isId ? "Khusus fakta; FALSE bertentangan, NG tidak ada bukti." : "Facts only; FALSE contradicts, NG lacks evidence."],
      ["3. Yes / No / Not Given", isId ? "Biasanya ya" : "Usually yes", "YES / NO / NG", isId ? "Opini/klaim penulis; cermati kata pembatas (may, only)." : "Writer's opinions/claims; watch qualifying words."],
      ["4. Matching Information", isId ? "Tidak" : "No", "Paragraph letter (A–H)", isId ? "Detail spesifik (bukan ide pokok); huruf bisa berulang." : "Specific details (not main ideas); letters may repeat."],
      ["5. Matching Headings", isId ? "Tidak" : "No", "Roman numeral (i–ix)", isId ? "Ide pokok keseluruhan paragraf; selalu ada heading sisa." : "Whole-paragraph main idea; extra headings unused."],
      ["6. Matching Features", isId ? "Tidak" : "No", "Option letter (A–C+)", isId ? "Scan semua kemunculan nama/fitur terlebih dahulu." : "Scan all mentions of each name/feature first."],
      ["7. Matching Sentence Endings", isId ? "Ya" : "Yes", "Ending letter (A–F+)", isId ? "Cek kesesuaian makna logis sekaligus grammar kalimat." : "Check both logical meaning and sentence grammar."],
      ["8. Sentence Completion", isId ? "Ya" : "Yes", "Exact passage words", isId ? "Patuhi word limit, bentuk jamak '-s', dan kecocokan grammar." : "Respect word limit, plural '-s', and grammar fit."],
      ["9. Summary / Note / Table / Flow", isId ? "Biasanya mengelompok" : "Usually clustered", "Words OR bank letters", isId ? "Umumnya satu bagian teks; waspadai pergeseran sudut pandang." : "Usually one section; check perspective & synonyms."],
      ["10. Diagram Label Completion", isId ? "Mengelompok" : "Clustered", "Exact passage words", isId ? "Gunakan panah & label diagram untuk menemukan paragraf." : "Use diagram arrows & printed text to locate section."],
      ["11. Short-Answer Questions", isId ? "Ya" : "Yes", "Exact words/numbers", isId ? "Cocokkan kata tanya (What/Which/Who) & penanda waktu." : "Match exact Wh-question focus & tense markers."]
    ];

    return `
      <section class="lesson-section">
        <h3>${isId ? "2.1 Kelompok Soal Seleksi & Penilaian (Types 1–3)" : "2.1 Selection and Judgement Tasks (Types 1–3)"}</h3>
        <div class="pitfalls-grid">
          <div class="pitfall-card" style="border-left-color:#13294b;">
            <div class="pitfall-title">Type 1 • Multiple Choice</div>
            <p style="font-size:0.86rem; margin-top:4px;">${isId
              ? "Pilih 1 huruf benar (A–D) mengikuti urutan teks. <strong>Tips:</strong> Baca pokok soal dulu, temukan paragraf relevan, prediksi jawaban dengan kata sendiri, lalu eliminasi <em>distractors</em>."
              : "Choose one correct letter (A–D) in passage order. <strong>Tip:</strong> Read the stem first, locate the paragraph, predict in your own words, and eliminate distractors."}</p>
          </div>
          <div class="pitfall-card" style="border-left-color:#d71920;">
            <div class="pitfall-title">Type 2 • True / False / Not Given</div>
            <p style="font-size:0.86rem; margin-top:4px;">${isId
              ? "Menguji <strong>fakta</strong> dalam teks. <strong>FALSE</strong> = bertentangan langsung dengan teks; <strong>NOT GIVEN</strong> = tidak ada bukti yang membenarkan maupun menyangkal. Jangan pakai pengetahuan luar!"
              : "Tests <strong>facts</strong> only. <strong>FALSE</strong> directly contradicts the text; <strong>NOT GIVEN</strong> means no evidence confirms or denies it. Never rely on outside knowledge."}</p>
          </div>
          <div class="pitfall-card" style="border-left-color:#0d7a6f;">
            <div class="pitfall-title">Type 3 • Yes / No / Not Given</div>
            <p style="font-size:0.86rem; margin-top:4px;">${isId
              ? "Logika sama dengan Type 2, tetapi fokus pada <strong>opini/klaim penulis</strong>. Perhatikan kata pembatas (<em>may, currently, unlikely, only</em>) dan bedakan opini penulis vs. kutipan kritikus."
              : "Same logic as Type 2, focused on the <strong>writer's views/claims</strong>. Watch qualifying words (may, currently, unlikely, only) and check whose opinion is quoted."}</p>
          </div>
        </div>
      </section>

      <section class="lesson-section">
        <h3>${isId ? "2.2 Kelompok Soal Pencocokan (Types 4–7)" : "2.2 Matching Tasks (Types 4–7)"}</h3>
        <div class="pitfalls-grid">
          <div class="pitfall-card" style="border-left-color:#5b35b5;">
            <div class="pitfall-title">Type 4 • Matching Information</div>
            <p style="font-size:0.86rem; margin-top:4px;">${isId
              ? "Temukan paragraf (A–H) yang memuat detail spesifik. <strong>Tidak berurutan!</strong> Jika ada catatan <em>NB You may use any letter more than once</em>, hampir pasti ada huruf yang dipakai lebih dari sekali."
              : "Locate which paragraph (A–H) holds a specific detail. <strong>NOT in text order.</strong> If 'NB You may use any letter more than once' appears, at least one letter repeats."}</p>
          </div>
          <div class="pitfall-card" style="border-left-color:#13294b;">
            <div class="pitfall-title">Type 5 • Matching Headings</div>
            <p style="font-size:0.86rem; margin-top:4px;">${isId
              ? "Cocokkan angka Romawi (i–ix) dengan ide pokok seluruh paragraf. <strong>Tips:</strong> Rangkum ide utama paragraf dalam 5 kata SEBELUM melihat daftar heading untuk menghindari jebakan kata sama."
              : "Match Roman numerals (i–ix) to each paragraph's central idea. <strong>Tip:</strong> Summarise each paragraph's main idea in 5 words BEFORE looking at the headings list."}</p>
          </div>
          <div class="pitfall-card" style="border-left-color:#0d7a6f;">
            <div class="pitfall-title">Type 6 • Matching Features</div>
            <p style="font-size:0.86rem; margin-top:4px;">${isId
              ? "Cocokkan pernyataan dengan daftar tokoh/peneliti/teori. <strong>Tips:</strong> <em>Scan</em> seluruh teks dan tandai semua kemunculan setiap nama (satu tokoh sering muncul di lebih dari satu paragraf)."
              : "Match statements to boxed names/researchers/theories. <strong>Tip:</strong> Scan the passage first and underline every appearance of each name across all paragraphs."}</p>
          </div>
          <div class="pitfall-card" style="border-left-color:#5b35b5;">
            <div class="pitfall-title">Type 7 • Matching Sentence Endings</div>
            <p style="font-size:0.86rem; margin-top:4px;">${isId
              ? "Lengkapi awal kalimat dengan akhiran (A–F/G). Mengikuti urutan teks. Pastikan pilihan cocok secara <strong>makna</strong> sekaligus <strong>grammar</strong>."
              : "Complete sentence beginnings using endings (A–F/G). Follows passage order. Verify both logical meaning and grammatical fit."}</p>
          </div>
        </div>
      </section>

      <section class="lesson-section">
        <h3>${isId ? "2.3 Kelompok Soal Melengkapi & Jawaban Singkat (Types 8–11)" : "2.3 Completion and Short-Answer Tasks (Types 8–11)"}</h3>
        <ul>
          <li><strong>Type 8 — Sentence Completion:</strong> ${isId ? "Ambil kata persis dari teks sesuai <em>word limit</em> (mengikuti urutan teks). Kata berhubung tanda hubung (<em>check-in</em>) dihitung 1 kata." : "Use exact words from the passage within the strict word limit (in passage order). Hyphenated words count as one word."}</li>
          <li><strong>Type 9 — Summary / Note / Table / Flow-Chart Completion:</strong> ${isId ? "Dua variasi: mengambil kata tepat dari teks, atau memilih huruf dari <em>word/phrase bank</em>. Baca judul ringkasan untuk menemukan bagian teks dengan cepat." : "Either exact passage words within a word limit, or letters from a provided phrase bank. Read the summary title to locate the section quickly."}</li>
          <li><strong>Type 10 — Diagram Label Completion:</strong> ${isId ? "Pelajari semua label, panah, dan kurung pada diagram—semuanya menjadi jangkar <em>scanning</em> untuk menemukan paragraf deskriptifnya." : "Study every printed label, arrow, and bracket on the diagram—they act as scan anchors to pinpoint the descriptive paragraph."}</li>
          <li><strong>Type 11 — Short-Answer Questions:</strong> ${isId ? "Jawab pertanyaan faktual (<em>What, Which, Who, Where</em>) dalam batas kata (mengikuti urutan teks). Cermati penanda waktu seperti <em>first, finally, now</em>." : "Answer factual Wh-questions within the word limit (in passage order). Watch tense cues like 'first', 'finally', or 'now'."}</li>
        </ul>

        <h4>▸ ${isId ? "2.4 Matriks Ringkas: 11 Tipe Soal IELTS Reading" : "2.4 Quick-Reference Matrix: All 11 Question Types"}</h4>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>${isId ? "Tipe Soal" : "Question Type"}</th><th>${isId ? "Urut Teks?" : "In Text Order?"}</th><th>${isId ? "Format Jawaban" : "Answer Format"}</th><th>${isId ? "Keterampilan & Jebakan Utama" : "Primary Skill & Common Trap"}</th></tr></thead>
            <tbody>
              ${matrixRows.map((r) => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  },

  renderRd3(isId) {
    const strategies = isId ? [
      ["1. Kuasai Skimming & Scanning", "Skim cepat (~100 kata per 30 detik) lewat judul, subjudul, dan kalimat topik. Scan cepat untuk jangkar spesifik: nama, tanggal, angka, lokasi, dan istilah teknis."],
      ["2. Bangun Kosakata & Kenali Paraphrasing", "Soal IELTS jarang menyalin kata teks secara persis; mereka memakai sinonim dan parafrase (mis. 'skiing is enjoyable' → 'I like to ski')."],
      ["3. Tandai Anchor Keywords", "Saat skimming, tandai tanggal (mis. 1978), nama tokoh, tempat, angka, dan frasa kapital sebagai penunjuk lokasi jawaban."],
      ["4. Kenali Tipe Teks & Struktur Paragraf", "Identifikasi apakah teks bersifat analytical, descriptive, discursive, atau narrative. Ide utama paragraf biasanya ada di awal atau akhir."],
      ["5. Buat Peta Mental (Overview) 60–90 Detik", "Sebelum menjawab soal, luangkan 60–90 detik memindai judul dan kalimat pembuka/penutup paragraf agar tahu persis ke mana harus mencari."],
      ["6. Tetap Tenang Menghadapi Kosakata Asing", "Anda tidak perlu tahu semua kata untuk meraih Band 8–9. Lewati istilah langka yang tidak memengaruhi soal, atau tebak maknanya dari konteks."],
      ["7. Kelola 60 Menit Secara Ketat", "Targetkan ~20 menit per teks (atau 17–20–23 jika Passage 3 lebih padat). Jangan terjebak lama di satu soal sulit; tandai, lanjut, dan pastikan semua kotak terisi."],
      ["8. Patuhi Semua Aturan Teknis", "Pemahaman benar tetap bernilai 0 jika melanggar word limit, salah eja (typo), atau menghilangkan akhiran jamak '-s'."],
      ["9. Latihan Ber-Timer & Evaluasi Kesalahan", "Setelah tiap latihan, analisis setiap jawaban salah—cek kalimat bukti di teks dan pelajari mengapa distractor mengecoh Anda."]
    ] : [
      ["1. Master Skimming and Scanning", "Skim quickly (~100 words per 30 seconds) via titles, headings, and topic sentences. Scan rapidly for anchors: names, dates, statistics, locations, and technical terms."],
      ["2. Build Vocabulary & Recognise Paraphrasing", "IELTS questions rarely copy passage wording verbatim; they rely on synonyms and paraphrasing (e.g. 'skiing is enjoyable' → 'I like to ski')."],
      ["3. Highlight Anchor Keywords", "Underline or highlight dates (e.g. 1978), proper names, places, figures, and capitalised phrases as visual signposts."],
      ["4. Recognise Text Types & Paragraph Structure", "Identify analytical, descriptive, discursive, or narrative structure. Paragraph main ideas typically sit near the start or end."],
      ["5. Build a Quick Overview First (60–90s)", "Survey title, subtitle, and opening/closing lines before tackling questions so you have a fast mental map."],
      ["6. Stay Calm with Unfamiliar Vocabulary", "You never need to know every word to score Band 8 or 9. Skip non-essential specialist terms or infer meaning from context."],
      ["7. Manage Your 60 Minutes Strictly", "Aim for ~20 minutes per passage (or 17–20–23). Never stall on one tricky item: flag it, collect easier marks, and fill every blank (zero penalty for guessing)."],
      ["8. Follow Every Technical Rule Strictly", "Accurate comprehension still scores zero if you break a word limit, misspell a copied word, or omit a plural '-s'."],
      ["9. Practise Timed & Review Mistakes", "Train under 60-minute pressure and diagnose every wrong answer against the exact passage evidence."]
    ];

    const rules = isId ? [
      ["Spelling (100% Ketat)", "Tidak ada toleransi untuk typo—huruf ganda (accommodation, necessary, committee) sering menghilangkan poin. Pada tes komputer, gunakan Ctrl+C / Ctrl+V bila diizinkan."],
      ["UK vs. US Spelling", "Ejaan British maupun American (colour/color, centre/center, analyse/analyze) keduanya diterima penuh."],
      ["Plurals & Grammar Fit", "Menghilangkan '-s' jamak (lettuce vs. lettuces) atau memilih bentuk kata yang merusak grammar kalimat di sekitar kotak jawaban membuat jawaban salah."],
      ["Strict Word Limits", "NO MORE THAN TWO WORDS berarti 3 kata = 0 poin. Artikel (a, an, the) dihitung sebagai kata terpisah!"],
      ["Hyphenated Words", "Kata bertanda hubung (part-time, check-in, long-term) dihitung sebagai SATU kata. Pertahankan tanda hubungnya."],
      ["Numbers & Units", "Tulis angka dalam digit (1,000, 45, 25%, 1670) agar lebih cepat dan bebas salah eja. Sertakan satuan bila diminta (mis. '1,000 kg')."],
      ["Capitalisation", "Huruf besar/kecil diabaikan dalam penilaian IELTS Reading ('ANCHOR', 'Anchor', 'anchor' sama-sama benar)."]
    ] : [
      ["Spelling (100% Strict)", "Zero leniency for typos—double letters (accommodation, necessary, committee) frequently cost marks. On computer-delivered IELTS, copy/paste exact words where permitted."],
      ["UK vs. US Spelling", "Both British and American spellings (colour/color, centre/center, analyse/analyze) are fully accepted."],
      ["Plurals & Grammar Fit", "Omitting a required plural '-s' (lettuce vs. lettuces) or breaking sentence grammar around a blank results in an incorrect answer."],
      ["Strict Word Limits", "NO MORE THAN TWO WORDS means 3 words = 0 marks. Articles (a, an, the) count as separate words!"],
      ["Hyphenated Words", "Standard hyphenated words (part-time, check-in, long-term) count as ONE word. Keep the hyphen intact."],
      ["Numbers & Units", "Write numbers in figures (1,000, 45, 25%, 1670) to save time and avoid spelling slips. Include units if required (e.g. '1,000 kg')."],
      ["Capitalisation", "Capitalisation is ignored in IELTS Reading ('ANCHOR', 'Anchor', or 'anchor' all score equally)."]
    ];

    return `
      <section class="lesson-section">
        <h3>${isId ? "3.1 Sembilan Strategi Terbukti IELTS Academic Reading" : "3.1 Nine Proven Academic Reading Strategies"}</h3>
        <div class="data-table-wrap">
          <table class="data-table purple-head">
            <thead><tr><th style="width:230px;">${isId ? "Strategi" : "Strategy"}</th><th>${isId ? "Cara Menerapkannya Saat Ujian" : "How to Apply It in Exam Conditions"}</th></tr></thead>
            <tbody>
              ${strategies.map((s) => `<tr><td><strong>${s[0]}</strong></td><td>${s[1]}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section class="lesson-section">
        <h3>${isId ? "3.2 Aturan Teknis 'Zero Silly Mistake' & Checklist Pra-Submit" : "3.2 'Zero Silly Mistake' Technical Rules & Pre-Submission Checklist"}</h3>
        <div class="data-table-wrap">
          <table class="data-table crimson-head">
            <thead><tr><th style="width:200px;">${isId ? "Aturan Teknis" : "Technical Rule"}</th><th>${isId ? "Ketentuan Resmi IELTS Reading & Kebiasaan Ujian" : "Official IELTS Reading Requirement & Exam Habit"}</th></tr></thead>
            <tbody>
              ${rules.map((r) => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>

        <h4>▸ ${isId ? "Checklist 60 Detik Sebelum Waktu Habis" : "60-Second Pre-Submission Self-Check"}</h4>
        <div class="data-table-wrap">
          <table class="data-table teal-head">
            <thead><tr><th style="width:65px;">${isId ? "Cek" : "Done"}</th><th>${isId ? "Item Pemeriksaan" : "Self-Check Item"}</th></tr></thead>
            <tbody>
              <tr><td><input type="checkbox" /></td><td><strong>${isId ? "Batas Kata Terverifikasi:" : "Word Limits Verified:"}</strong> ${isId ? "Semua jawaban isian mematuhi 'ONE WORD ONLY' atau 'NO MORE THAN TWO WORDS AND/OR A NUMBER'." : "Every completion and short-answer obeys the exact word limit."}</td></tr>
              <tr><td><input type="checkbox" /></td><td><strong>${isId ? "Ejaan & Jamak Dicek:" : "Exact Spelling & Plurals Checked:"}</strong> ${isId ? "Kata dari teks disalin huruf per huruf dan bentuk tunggal/jamak cocok secara grammar." : "Copied passage words match letter-for-letter and singular/plural nouns fit grammar."}</td></tr>
              <tr><td><input type="checkbox" /></td><td><strong>${isId ? "Format Tepat:" : "Correct Format Used:"}</strong> TRUE/FALSE/NOT GIVEN (fakta), YES/NO/NOT GIVEN (klaim penulis), angka Romawi (i–ix) untuk Matching Headings.</td></tr>
              <tr><td><input type="checkbox" /></td><td><strong>${isId ? "Nol Kotak Kosong:" : "Zero Blank Boxes:"}</strong> ${isId ? "Semua 40 soal terisi—tebakan terdidik tidak dikenai penalti." : "All 40 questions have an answer—educated guesses carry zero penalty."}</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    `;
  }
};
