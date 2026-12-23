// Indonesian (ID) Lesson Explanations for Writing (Ch 1–5) & Speaking (Ch 1–4)
// NOTE: All prompts, model essays, transcripts, Band Descriptors tables, quoted examples,
// and standard IELTS technical terms are intentionally preserved in English.
window.IELTS_ID_RENDERER = {
  renderWritingChapter(chapterId) {
    switch (chapterId) {
      case "ch1": return this.wCh1();
      case "ch2": return this.wCh3(); // Ditukar: Assessment Criteria menjadi Chapter 2
      case "ch3": return this.wCh2(); // Ditukar: Understanding Prompts menjadi Chapter 3
      case "ch4": return this.wCh4();
      case "ch5": return this.wCh5();
      default: return window.ChaptersRenderer.renderLessonChapter(chapterId);
    }
  },

  renderSpeakingChapter(chapterId) {
    switch (chapterId) {
      case "sp1": return this.spCh1();
      case "sp2": return this.spCh2();
      case "sp3": return this.spCh3();
      case "sp4": return this.spCh4();
      default: return window.SpeakingRenderer.renderLessonChapter(chapterId);
    }
  },

  wCh1() {
    return `
      <section class="lesson-section">
        <h3>1.1 IELTS Academic vs. General Training</h3>
        <p>Tes IELTS memiliki dua versi: <strong>Academic</strong> dan <strong>General Training</strong>. Keduanya terdiri dari empat bagian terpisah—Listening, Reading, Writing, dan Speaking—serta menggunakan skala penilaian 9-band yang sama.</p>
        <ul>
          <li><strong>IELTS Academic:</strong> Mengukur kemampuan bahasa Inggris yang dibutuhkan di lingkungan akademik/perguruan tinggi. Topik tulisan bersifat umum dan cocok bagi peserta yang akan menempuh studi sarjana/pascasarjana atau registrasi profesi.</li>
          <li><strong>IELTS General Training:</strong> Mengukur kemampuan bahasa Inggris dalam konteks sosial dan tempat kerja sehari-hari. Cocok bagi peserta yang bersiap bekerja atau bermigrasi ke negara berbahasa Inggris.</li>
        </ul>
      </section>

      <section class="lesson-section">
        <h3>1.2 Format Tes, Alokasi Waktu, dan Bobot Skor</h3>
        <p>Baik tes Academic maupun General Training terdiri dari dua tugas wajib—<strong>Task 1</strong> dan <strong>Task 2</strong>—yang harus diselesaikan dalam total waktu <strong>60 menit</strong>. Pada tes berbasis kertas Anda menulis tangan, sedangkan pada <em>computer-delivered test</em> Anda mengetik langsung di layar.</p>
        <p>Examiner memberikan <em>Band Score</em> untuk empat kriteria dengan bobot setara (25% masing-masing): <em>Task Achievement</em> (Task 1) atau <em>Task Response</em> (Task 2), <em>Coherence and Cohesion</em>, <em>Lexical Resource</em>, serta <em>Grammatical Range and Accuracy</em>. Karena <strong>Task 2 berbobot dua kali lipat dari Task 1</strong>, manajemen waktu sangat menentukan.</p>
        <div class="data-table-wrap">
          <table class="data-table crimson-head">
            <thead>
              <tr><th>Tugas</th><th>Saran Waktu</th><th>Panjang Minimum</th><th>Bobot Skor</th><th>Bentuk Output Utama</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Task 1</strong></td>
                <td>20 menit</td>
                <td>150 kata</td>
                <td>1/3 dari skor Writing</td>
                <td>Ringkasan visual / <em>Visual Report</em> (Academic) atau Surat / <em>Letter</em> (General Training)</td>
              </tr>
              <tr>
                <td><strong>Task 2</strong></td>
                <td>40 menit</td>
                <td>250 kata</td>
                <td>2/3 dari skor Writing</td>
                <td>Esai terstruktur yang menanggapi sudut pandang, argumen, atau permasalahan</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="callout">
          <strong>Tips Belajar — Berlatih dengan Timer Realistis:</strong> Menyelesaikan kedua tugas dalam 60 menit adalah salah satu tantangan terbesar di IELTS Writing. Pada tes berbasis komputer tersedia <em>on-screen timer</em> dan <em>automatic word count</em> di bawah area mengetik—sama seperti <em>Practice Studio</em> di Chapter 6 LMS ini.
        </div>
      </section>

      <section class="lesson-section">
        <h3>1.3 Contoh Tampilan Computer-Delivered IELTS Writing</h3>
        <p>Berikut tangkapan layar asli antarmuka tes IELTS Writing berbasis komputer, menampilkan halaman instruksi, ruang kerja <em>split-screen</em> Task 1, dan layar esai Task 2.</p>
        <div class="figure-box">
          <img src="assets/image1.png" alt="Computer-delivered IELTS Academic Writing Instruction Page" />
          <div class="figure-caption">Figure 1.1: Computer-delivered IELTS Academic Writing Instruction Page</div>
        </div>
        <div class="figure-box">
          <img src="assets/image2.png" alt="Computer-delivered IELTS Academic Writing Task 1 Interface" />
          <div class="figure-caption">Figure 1.2: Computer-delivered IELTS Academic Writing — Task 1 Interface</div>
        </div>
        <div class="figure-box">
          <img src="assets/image3.png" alt="Computer-delivered IELTS Academic Writing Task 2 Interface" />
          <div class="figure-caption">Figure 1.3: Computer-delivered IELTS Academic Writing — Task 2 Interface</div>
        </div>
      </section>

      <section class="lesson-section">
        <h3>1.4 Tipe Tugas Academic vs. General Training</h3>
        <h4>▸ Academic Writing — Tipe Tugas</h4>
        <div class="data-table-wrap">
          <table class="data-table crimson-head">
            <thead><tr><th>Task 1 (Visual Report)</th><th>Task 2 (Academic Essay)</th></tr></thead>
            <tbody>
              <tr>
                <td>
                  Anda diminta mendeskripsikan informasi visual (grafik, tabel, diagram, atau peta) dengan kata-kata sendiri. Kemampuan yang dinilai meliputi:
                  <ul>
                    <li>mengorganisasi, menyajikan, dan membandingkan data;</li>
                    <li>mendeskripsikan tahapan suatu proses atau prosedur;</li>
                    <li>mendeskripsikan objek, peristiwa, atau urutan kejadian;</li>
                    <li>menjelaskan cara kerja sesuatu.</li>
                  </ul>
                  <em>Register: Gaya bahasa akademik atau semi-formal/netral.</em>
                </td>
                <td>
                  Anda diberikan sebuah sudut pandang, argumen, atau masalah untuk ditulis menjadi esai. Kemampuan yang dinilai meliputi:
                  <ul>
                    <li>mengajukan solusi terhadap suatu masalah;</li>
                    <li>menyampaikan dan menjustifikasi opini;</li>
                    <li>membandingkan serta mengontraskan bukti, opini, dan implikasi;</li>
                    <li>mengevaluasi dan mengkritisi ide, bukti, atau argumen.</li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h4>▸ General Training Writing — Tipe Tugas</h4>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>Task 1 (Letter Writing)</th><th>Task 2 (Discursive Essay)</th></tr></thead>
            <tbody>
              <tr>
                <td>
                  Anda diberikan situasi nyata dan diminta menulis surat (personal, semi-formal, atau formal tergantung penerima). Kemampuan yang dinilai:
                  <ul>
                    <li>meminta atau memberikan informasi faktual umum;</li>
                    <li>menyampaikan kebutuhan, keinginan, kesukaan, atau ketidaksukaan;</li>
                    <li>menyampaikan opini (seperti pandangan atau keluhan/komplain).</li>
                  </ul>
                </td>
                <td>
                  Menulis esai atas sudut pandang, argumen, atau masalah (boleh sedikit lebih personal dibanding Academic Task 2). Kemampuan yang dinilai:
                  <ul>
                    <li>memberikan informasi faktual umum;</li>
                    <li>memaparkan masalah dan mengajukan solusi;</li>
                    <li>menyampaikan dan menjustifikasi opini;</li>
                    <li>mengevaluasi ide, bukti, atau argumen.</li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    `;
  },

  wCh2() {
    return `
      <section class="lesson-section">
        <h3>3.1 Memahami Prompt Task 1</h3>
        <p>Pada Academic Writing Task 1, analisis <em>prompt</em> yang cermat adalah fondasi skor <em>Task Achievement</em> yang tinggi. Sebelum mulai menulis, amati visual untuk mengidentifikasi kategori, satuan, rentang waktu/tahapan, dan <em>key features</em> utamanya. Pikirkan jawaban tiap pertanyaan panduan sebelum membuka analisisnya.</p>

        <div class="prompt-box">
          <div class="prompt-badge">Academic Writing Task 1 • Sample Prompt 1 (Bar Chart)</div>
          <p><strong>The chart below shows the number of men and women in further education in Britain in three periods and whether they were studying full-time or part-time.</strong></p>
          <p>Summarise the information by selecting and reporting the main features, and make comparisons where relevant. <strong style="color:#d71920;">Write at least 150 words.</strong></p>
        </div>

        <div class="figure-box">
          <img src="assets/image4.png" alt="Men and women in further education in Britain" />
          <div class="figure-caption">Figure 2.1: Men and women in further education in Britain (1970/71, 1980/81, and 1990/91)</div>
        </div>

        <div class="qa-accordion">
          <details class="qa-item">
            <summary>Q1: Berapa banyak—dan apa saja—kategori informasi pada grafik ini?</summary>
            <div class="qa-body">Grafik menampilkan empat kategori utama: (1) pria dan (2) wanita yang menempuh pendidikan lanjutan secara (3) <em>full-time</em> dan (4) <em>part-time</em>, dibandingkan pada tiga periode akademik (1970/71, 1980/81, dan 1990/91). Ingat bahwa <em>bar chart</em> hanyalah satu jenis visual; Anda juga bisa menemui <em>line graph</em>, <em>pie chart</em>, tabel, <em>process diagram</em>, atau peta.</div>
          </details>
          <details class="qa-item">
            <summary>Q2: Bagaimana cara merangkum tren utama grafik ini dalam Overview?</summary>
            <div class="qa-body">Setiap tulisan Academic Task 1 wajib memuat <em>Overview</em> yang jelas. Untuk grafik ini, soroti bahwa jauh lebih banyak orang belajar <em>part-time</em> dibanding <em>full-time</em> di semua periode. Jumlah <em>full-time</em> meningkat pada pria maupun wanita, sedangkan jumlah <em>part-time</em> menurun secara keseluruhan pada pria namun terus naik pada wanita.</div>
          </details>
          <details class="qa-item">
            <summary>Q3: Seberapa penting mencantumkan angka dan data spesifik dari grafik?</summary>
            <div class="qa-body">Sangat penting. Anda harus mendukung deskripsi tren dan perbandingan dengan angka akurat dari grafik. Menghilangkan data angka membuat pembaca tidak mendapat gambaran jelas dan membatasi skor <em>Task Achievement</em> Anda.</div>
          </details>
          <details class="qa-item">
            <summary>Q4: Bagaimana struktur paragraf yang efektif untuk prompt ini?</summary>
            <div class="qa-body">Struktur yang efektif: (1) <em>Introduction</em> yang memparafrasekan isi grafik, (2) <em>Overview</em> yang merangkum tren utama, (3) paragraf isi yang membandingkan tren <em>full-time</em> pria dan wanita, serta (4) paragraf isi yang membandingkan tren <em>part-time</em> pria dan wanita.</div>
          </details>
        </div>

        <div class="prompt-box teal" style="margin-top:24px;">
          <div class="prompt-badge" style="color:#0d7a6f;">Academic Writing Task 1 • Sample Prompt 2 (Process Diagrams)</div>
          <p><strong>The diagrams show the stages and equipment used in the cement-making process, and how cement is used to produce concrete for building purposes.</strong></p>
          <p>Summarise the information by selecting and reporting the main features, and make comparisons where relevant. <strong style="color:#d71920;">Write at least 150 words.</strong></p>
        </div>

        <div class="figure-box">
          <img src="assets/image5.png" alt="Cement and concrete production process diagrams" />
          <div class="figure-caption">Figure 2.2: Stages and equipment in cement production and concrete production</div>
        </div>

        <div class="qa-accordion">
          <details class="qa-item">
            <summary>Q1: Jenis diagram apa yang ditampilkan dan apa yang diminta?</summary>
            <div class="qa-body">Visual menampilkan dua proses industri yang saling terhubung: cara pembuatan semen dan bagaimana semen digunakan untuk memproduksi beton. Anda wajib mendeskripsikan kedua diagram secara runtut dari bahan awal hingga hasil akhir.</div>
          </details>
          <details class="qa-item">
            <summary>Q2: Berapa tahapan dalam pembuatan semen dan beton?</summary>
            <div class="qa-body">Pembuatan semen memiliki empat tahap utama: penghancuran <em>limestone</em> dan <em>clay</em>, pencampuran bubuk di <em>mixer</em>, pemanasan di <em>rotating heater</em>, lalu penggilingan sebelum dikemas dalam karung. Produksi beton lebih sederhana (dua tahap): menggabungkan empat bahan baku dalam proporsi tetap lalu mencampurnya dalam <em>concrete mixer</em>.</div>
          </details>
          <details class="qa-item">
            <summary>Q3: Apakah semua tahapan pada diagram harus disebutkan?</summary>
            <div class="qa-body">Ya—cakup seluruh proses dari awal sampai akhir. Tahapan yang berdekatan bisa digabungkan secara alami ke dalam kalimat kompleks, asalkan tidak ada tahap vital (seperti pemanasan di <em>rotating heater</em>) yang terlewat.</div>
          </details>
          <details class="qa-item">
            <summary>Q4: Apakah persentase bahan beton wajib dicantumkan?</summary>
            <div class="qa-body">Ya. Mencantumkan proporsi tepat (15% <em>cement</em>, 10% <em>water</em>, 25% <em>sand</em>, dan 50% <em>gravel</em>) merupakan data pendukung penting yang menunjukkan pelaporan diagram secara akurat.</div>
          </details>
        </div>
      </section>

      <section class="lesson-section">
        <h3>3.2 Memahami Prompt Task 2</h3>
        <p>Pada Writing Task 2, melewatkan salah satu bagian pertanyaan adalah cara tercepat kehilangan poin di <em>Task Response</em>. Selalu pisahkan <em>prompt</em> menjadi dua unsur: <strong>premise</strong> (pernyataan latar belakang) dan <strong>pertanyaan instruksi spesifik</strong>.</p>

        <div class="prompt-box purple">
          <div class="prompt-badge" style="color:#5b35b5;">Writing Task 2 • Sample Prompt 1 (Advantages / Disadvantages)</div>
          <p><strong>International tourism has brought enormous benefit to many places. At the same time, there is concern about its impact on local inhabitants and the environment.</strong></p>
          <p><strong>Do the disadvantages of international tourism outweigh the advantages?</strong></p>
          <p style="font-size:0.84rem; color:#d71920;">Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.</p>
        </div>
        <div class="qa-accordion">
          <details class="qa-item">
            <summary>Q1: Berapa bagian gagasan yang ada pada premise paragraf pertama?</summary>
            <div class="qa-body">Ada dua gagasan utama: (1) manfaat pariwisata internasional bagi berbagai destinasi, dan (2) kekhawatiran atas dampaknya terhadap (A) penduduk lokal dan (B) lingkungan. Pastikan Anda membahas semuanya—jangan hanya lingkungan atau penduduk lokal saja.</div>
          </details>
          <details class="qa-item">
            <summary>Q2: Apakah esai skor tinggi harus membahas keuntungan dan kerugian sekaligus?</summary>
            <div class="qa-body">Ya. Karena pertanyaan menanyakan apakah kerugiannya lebih besar daripada keuntungannya (<em>outweigh</em>), jawaban yang kuat harus mengulas sisi positif maupun negatif sebelum mengambil keputusan yang tegas.</div>
          </details>
        </div>

        <div class="prompt-box" style="margin-top:20px;">
          <div class="prompt-badge">Writing Task 2 • Sample Prompt 2 (Two-Part Question)</div>
          <p><strong>Increasing the price of petrol is the best way to solve growing traffic and pollution problems.</strong></p>
          <p><strong>To what extent do you agree or disagree? What other measures do you think might be effective?</strong></p>
          <p style="font-size:0.84rem; color:#d71920;">Write at least 250 words.</p>
        </div>
        <div class="qa-accordion">
          <details class="qa-item">
            <summary>Q1: Berapa masalah yang disebut pada premise?</summary>
            <div class="qa-body">Dua masalah terpisah: (1) kemacetan lalu lintas (<em>traffic</em>) dan (2) polusi (<em>pollution</em>). Pastikan esai Anda menjawab keduanya.</div>
          </details>
          <details class="qa-item">
            <summary>Q2: Prompt ini memiliki dua pertanyaan. Apa yang harus dilakukan pada masing-masingnya?</summary>
            <div class="qa-body">Pertama, nyatakan secara jelas seberapa jauh Anda setuju atau tidak setuju bahwa menaikkan harga BBM menyelesaikan kemacetan dan polusi. Kedua, usulkan langkah alternatif yang efektif untuk mengatasi kedua masalah tersebut.</div>
          </details>
          <details class="qa-item">
            <summary>Q3: Pertanyaan kedua meminta 'measures' (jamak). Berapa langkah yang harus diberikan?</summary>
            <div class="qa-body">Perhatikan kata benda jamak (<em>plural nouns</em>) pada <em>prompt</em> IELTS. Karena 'measures' berbentuk jamak, sajikan <strong>minimal dua langkah berbeda</strong> (misalnya investasi transportasi publik dan subsidi kendaraan listrik). Aturan sama berlaku untuk 'solutions', 'reasons', 'causes', atau 'effects'.</div>
          </details>
        </div>
      </section>
    `;
  },

  wCh3() {
    return `
      <section class="lesson-section">
        <h3>2.1 Gambaran Umum Empat Kriteria Penilaian</h3>
        <p>IELTS Writing dinilai menggunakan deskriptor performa resmi Band 0 hingga 9 pada empat kriteria dengan bobot sama rata (<strong>25% masing-masing</strong>):</p>
        <div class="data-table-wrap">
          <table class="data-table teal-head">
            <thead><tr><th>Bobot</th><th>Kriteria Task 1</th><th>Kriteria Task 2</th></tr></thead>
            <tbody>
              <tr><td><strong>25%</strong></td><td><strong>Task Achievement (TA)</strong></td><td><strong>Task Response (TR)</strong></td></tr>
              <tr><td><strong>25%</strong></td><td>Coherence and Cohesion (CC)</td><td>Coherence and Cohesion (CC)</td></tr>
              <tr><td><strong>25%</strong></td><td>Lexical Resource (LR)</td><td>Lexical Resource (LR)</td></tr>
              <tr><td><strong>25%</strong></td><td>Grammatical Range and Accuracy (GRA)</td><td>Grammatical Range and Accuracy (GRA)</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="lesson-section">
        <h3>2.2 Rincian Empat Kriteria Penilaian</h3>
        <h4>▸ Task Achievement (TA) — Task 1</h4>
        <p>Mengukur seberapa tepat, akurat, dan relevan tulisan Anda memenuhi syarat tugas dalam minimal 150 kata. Academic Task 1 bersifat murni faktual (jangan berspekulasi soal penyebab di luar visual).</p>
        <ul>
          <li>Memilih <em>key features</em> yang tepat dan menyertakan data cukup untuk mengilustrasikannya;</li>
          <li>Melaporkan informasi, angka, dan tren secara akurat;</li>
          <li>Membandingkan dan mengontraskan data (bukan sekadar mendaftar angka secara mekanis);</li>
          <li>Menyajikan tulisan dalam format laporan (atau surat) yang sesuai.</li>
        </ul>

        <h4>▸ Task Response (TR) — Task 2 (Bagian 2.3)</h4>
        <p>Pada Task 2 (minimal 250 kata), Anda harus merumuskan dan mengembangkan posisi (<em>position</em>) yang jelas dengan penjelasan logis dan contoh relevan:</p>
        <ul>
          <li>Seberapa tuntas Anda menjawab seluruh bagian <em>prompt</em>;</li>
          <li>Seberapa dalam gagasan utama dikembangkan dan didukung bukti/contoh;</li>
          <li>Seberapa relevan gagasan dan contoh Anda terhadap pertanyaan;</li>
          <li>Seberapa jelas pengantar topik, posisi Anda, serta kesimpulan yang ditarik.</li>
        </ul>

        <h4>▸ Coherence and Cohesion (CC) — Tasks 1 &amp; 2</h4>
        <ul>
          <li>Organisasi informasi yang logis dan alur progres argumen yang jelas;</li>
          <li>Pembagian paragraf (<em>paragraphing</em>) yang tepat untuk tiap topik;</li>
          <li>Penggunaan <em>referencing</em>, <em>substitution</em> (kata ganti, artikel), dan <em>discourse markers</em> secara luwes dan alami.</li>
        </ul>

        <h4>▸ Lexical Resource (LR) — Tasks 1 &amp; 2</h4>
        <ul>
          <li>Variasi kosakata umum (termasuk sinonim efektif) dan kosakata spesifik topik sesuai <em>tone</em>;</li>
          <li>Ketepatan pilihan kata, kontrol <em>collocation</em>, serta ungkapan alami;</li>
          <li>Frekuensi dan dampak kesalahan ejaan (<em>spelling</em>) serta pembentukan kata (<em>word formation</em>).</li>
        </ul>

        <h4>▸ Grammatical Range and Accuracy (GRA) — Tasks 1 &amp; 2</h4>
        <ul>
          <li>Variasi dan ketepatan struktur kalimat sederhana, majemuk, dan kompleks;</li>
          <li>Akurasi tata bahasa, frekuensi kesalahan, serta ketepatan tanda baca (<em>punctuation</em>).</li>
        </ul>
      </section>

      <section class="lesson-section">
        <h3>2.4 Official IELTS Writing Band Descriptors (Updated May 2023)</h3>
        <p>Pelajari tabel rubrik resmi (tetap dalam bahasa Inggris asli agar akurat sesuai standar examiner). <strong>Teks tebal (bold)</strong> menandakan fitur negatif yang membatasi skor.</p>
        <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
          <button type="button" class="step-tab active" data-bd-task="task1">Writing Task 1</button>
          <button type="button" class="step-tab" data-bd-task="task2">Writing Task 2</button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-toggle-all-bands" style="margin-left:auto;">Tampilkan Semua Band 1–9</button>
        </div>
        <div id="band-descriptors-table-host"></div>
      </section>
    `;
  },

  wCh4() {
    const pitfalls = [
      { n: "4.1", title: "Under-Length Responses (Kurang dari Jumlah Kata Minimum)", cap: "Membatasi Band 3–6", desc: "Batas minimum adalah 150 kata (Task 1) dan 250 kata (Task 2). Tulisan terlalu pendek mengurangi pengembangan ide dan bukti kemampuan bahasa. Sebaliknya, hindari menulis terlalu panjang karena meningkatkan risiko typo dan menyita waktu proofreading." },
      { n: "4.2", title: "Missing Key Features / Bullet Points", cap: "TA Maks. Band 4", desc: "Pada Academic Task 1, memilih terlalu sedikit key features membatasi TA di Band 4. Pada General Training Task 1, melewatkan satu bullet point surat langsung menurunkan skor TA." },
      { n: "4.3", title: "Inappropriate Format (Format Tidak Sesuai)", cap: "Batas Band 4 / 5", desc: "Tulis dalam bentuk prosa paragraf utuh (laporan/surat atau esai). Jangan memakai bullet points, daftar bernomor, atau sub-judul: jika dilakukan sepanjang tulisan dibatasi Band 4; jika di sebagian tempat dibatasi Band 5." },
      { n: "4.4", title: "Insufficient Overview (Academic Task 1)", cap: "TA Maks. Band 5", desc: "Wajib menyertakan Overview yang merangkum tren, perubahan, atau tahapan utama tanpa merinci angka detail. Letakkan tepat setelah Introduction agar struktur langsung terbaca." },
      { n: "4.5", title: "Insufficient Data (Data Pendukung Kurang)", cap: "TA Maks. Band 5", desc: "Selalu dukung key features dengan angka, persentase, tahun, atau ukuran akurat dari visual. Mendeskripsikan tren tanpa angka tidak dapat melampaui Band 5." },
      { n: "4.6", title: "Irrelevance (Tidak Relevan / Berspekulasi)", cap: "Membatasi TA / TR", desc: "Setiap ide dan contoh di Task 2 harus langsung menjawab prompt. Di Academic Task 1, jangan pernah mengarang alasan penyebab naik-turunnya data di luar gambar." },
      { n: "4.7", title: "Mechanical Recounting of Details", cap: "TA Tertahan Band 5", desc: "Hindari mendaftar angka secara robotik tahun demi tahun ('In 1980... In 1981... In 1982...'). Kelompokkan periode serupa, soroti puncak/titik terendah, dan bandingkan antarkategori." },
      { n: "4.8", title: "Tangential, Off-Topic, atau Salah Paham Prompt", cap: "Batas Band 1–4", desc: "Menulis topik umum tanpa menjawab pertanyaan (tangential) membatasi TR Band 4; benar-benar di luar topik/hafalan mendapat Band 1; salah memahami visual Task 1 membatasi TA Band 3." },
      { n: "4.9", title: "Incompletely Addressed Prompt (Task 2)", cap: "TR Maks. Band 5", desc: "Hitung setiap bagian pertanyaan. Pada 'Discuss both views and give your own opinion', ketiga bagian (View 1, View 2, opini sendiri) wajib ada—melewatkan satu bagian saja membatasi TR di Band 5." },
      { n: "4.10", title: "Inadequate or Missing Paragraphing", cap: "CC Maks. Band 5 (T2)", desc: "Tanpa paragraf yang jelas, CC Task 2 tertahan di Band 5 (dan Task 1 dibatasi Band 7). Selalu tekan 'Enter' dua kali antarparagraf agar struktur terlihat tegas." },
      { n: "4.11", title: "Spelling Errors & Typos", cap: "Menurunkan LR", desc: "Pada tes komputer, salah ketik (typo) dihitung sebagai kesalahan spelling. Kesalahan mencolok menurunkan LR ke Band 5; jika mengganggu pemahaman turun ke Band 4." }
    ];

    return `
      <section class="lesson-section">
        <h3>11 Kesalahan Umum (Atypical Scripts) yang Membatasi Band</h3>
        <p>Dalam penilaian IELTS, <em>atypical scripts</em> adalah tulisan yang mengandung fitur negatif sehingga membatasi skor Anda meskipun aspek lainnya baik. Kenali seluruh 11 jebakan berikut untuk menjaga skor Anda:</p>
        <div class="pitfalls-grid">
          ${pitfalls.map((p) => `
            <div class="pitfall-card">
              <div class="pitfall-head">
                <div class="pitfall-title">${p.n} ${p.title}</div>
                <span class="cap-badge">${p.cap}</span>
              </div>
              <p style="font-size:0.86rem; color:#334155; margin:0;">${p.desc}</p>
            </div>
          `).join("")}
        </div>
      </section>

      <section class="lesson-section">
        <h3>Bedah Contoh (4.4): Menulis Overview Band 7 untuk Process Diagram</h3>
        <div class="prompt-box">
          <div class="prompt-badge">Example Prompt • Process Diagram</div>
          <p><strong>The diagram below shows the process by which bricks are manufactured in the building industry.</strong> Summarise the information by selecting and reporting the main features and make comparisons where relevant.</p>
        </div>
        <div class="figure-box">
          <img src="assets/image6.png" alt="The brick manufacturing process" />
          <div class="figure-caption">Figure 4.1: The brick manufacturing process</div>
        </div>
        <div class="callout">
          <strong>Sample Overview (Band 7 — tetap dalam bahasa Inggris asli):</strong><br/>
          <em>"Overall, brick manufacturing is a linear process that involves several main stages, starting with digging clay from the ground and ending with packaging and delivering the finished bricks. In between, the raw material is mixed and shaped into bricks, which then go through drying, heating, and cooling before being packed for transport."</em><br/><br/>
          <strong>Mengapa contoh ini efektif:</strong> Langsung mengidentifikasi sifat proses (<em>linear</em>), menyebut titik awal dan titik akhir dengan tepat, serta mengelompokkan tahapan tengah secara logis tanpa terlalu cepat mencantumkan suhu atau durasi detail.
        </div>
      </section>
    `;
  },

  wCh5() {
    return `
      <section class="lesson-section">
        <h3>Kerangka Kerja Interaktif 7 Langkah Menulis IELTS</h3>
        <p>Menulis jawaban IELTS Writing Task dengan skor tinggi di bawah tekanan waktu akan jauh lebih terarah jika Anda mengikuti <strong>7 langkah sistematis</strong> berikut: <strong>(1) Menjawab seluruh bagian pertanyaan (Answer All Parts)</strong> agar tidak ada tuntutan <em>prompt</em> yang terlewat, <strong>(2) Menyampaikan posisi/pendapat yang jelas dan konsisten (Present a Clear Position)</strong> dari awal hingga akhir, <strong>(3) Menyusun struktur paragraf yang logis (Structure Your Essay)</strong> dengan satu ide pokok per paragraf, <strong>(4) Menggunakan <em>linking devices</em> dan <em>referencing</em> secara alami</strong> untuk menghubungkan antaride, <strong>(5) Menggunakan variasi kosakata dan <em>collocation</em> yang akurat (Range of Vocabulary)</strong>, <strong>(6) Memadukan beragam struktur kalimat dan <em>grammar</em> secara tepat (Grammatical Range &amp; Accuracy)</strong>, serta <strong>(7) Memeriksa ulang tulisan (<em>Proofreading</em>)</strong> pada 3–5 menit terakhir untuk menghilangkan kesalahan sepele. Pelajari penerapan ketujuh langkah tersebut pada contoh esai model Task 2 bertema <em>Zoos</em> di bawah ini (teks esai dipertahankan dalam Bahasa Inggris asli).</p>
        <div class="step-tabs" id="ch5-step-tabs">
          <button type="button" class="step-tab active" data-step="1">5.1 Jawab Semua Bagian</button>
          <button type="button" class="step-tab" data-step="2">5.2 Posisi Jelas</button>
          <button type="button" class="step-tab" data-step="3">5.3 Struktur Esai</button>
          <button type="button" class="step-tab" data-step="4">5.4 Linking Devices</button>
          <button type="button" class="step-tab" data-step="5">5.5 Variasi Kosakata</button>
          <button type="button" class="step-tab" data-step="6">5.6 Variasi Grammar</button>
          <button type="button" class="step-tab" data-step="7">5.7 Checklist Proofreading</button>
        </div>
        <div id="ch5-step-host"></div>
      </section>
    `;
  },

  renderWCh5Step(stepNum) {
    const promptLine = `<p style="font-style:italic; color:#475569; margin-bottom:12px;"><strong>Prompt:</strong> Some people think that wild animals should not be kept in zoos. Others believe that there are good reasons for having zoos. Discuss both these views and give your own opinion.</p>`;

    if (stepNum === 1) {
      return `
        <p><strong>Langkah 1 — Jawab Semua Bagian Pertanyaan:</strong> Sebelum mulai menulis, identifikasi setiap tuntutan pada <em>prompt</em> dan petakan masing-masing ke paragraf khusus agar tidak ada yang terlewat (melewatkan satu bagian membatasi <em>Task Response</em> di Band 5). Perhatikan kode warna pada contoh esai berikut: <span class="hl-purple">Pandangan Pertama (Pro-Zoo)</span>, <span class="hl-green">Pandangan Kedua (Anti-Zoo)</span>, dan <span class="hl-rose">Opini Pribadi Penulis</span>.</p>
        <div class="essay-annotated">
          ${promptLine}
          <p><strong>[Intro]</strong> Wild animals are kept in zoos all over the world. At present, zoos are a tourist attraction in many countries and need wild animals to attract visitors. I believe that wild creatures should not be kept in zoos and there should be alternative ways to see them.</p>
          <p><strong>[One View]</strong> <span class="hl-purple">There are many good reasons for having zoos in our cities. Most importantly, they attract tourists and make money for the city. Visitors get the chance to see wild animals that they would not see unless they travelled far away. Rare species, like the Chinese panda, the Indian tiger, or the African rhino for example, are endangered and if we had no zoos they would die. Zoos care for these animals and give us the chance to see them. Therefore, we cannot underestimate the educational importance of zoos.</span></p>
          <p><strong>[Second View]</strong> <span class="hl-green">However, many people feel that wild animals should be free. They should not be kept in cages and small areas in a zoo. This is cruel for animals and they often die because they are not in their natural habitat. We frequently see news stories about rare animals dying in zoos or getting sick because the area is not big enough or suitable for wild animals like lions or polar bears. Also, these animals are unhappy and sometimes attack humans. Caging wild animals is unhealthy for the animals and is cruel.</span></p>
          <p><strong>[Your Opinion]</strong> <span class="hl-rose">Both views put forward valid points; however, I strongly believe that zoos are no place for wild animals. If animals need to be cared for, they should be looked after in their natural habitat in game parks or wildlife reserves. Governments should look after the precious wild animals in their country and should close down zoos that profit from them.</span></p>
          <p><strong>[Conclusion]</strong> In conclusion, although people believe that zoos are good places to keep wild animals because they can earn money and educate people, I feel that we do not need zoos anymore. As far as I am concerned, wild animals should be set free.</p>
        </div>
      `;
    }
    if (stepNum === 2) {
      return `
        <p><strong>Langkah 2 — Sampaikan Posisi yang Jelas &amp; Konsisten:</strong> Nyatakan posisi Anda secara singkat di <em>Introduction</em>, kembangkan dan dukung di paragraf isi, lalu tegaskan kembali di <em>Conclusion</em> agar examiner tidak ragu melihat pendirian Anda (<span class="hl-position">Pernyataan Posisi Jelas</span>).</p>
        <div class="essay-annotated">
          ${promptLine}
          <p><strong>[Intro]</strong> Wild animals are kept in zoos all over the world. At present, zoos are a tourist attraction in many countries and need wild animals to attract visitors. <span class="hl-position">I believe that wild creatures should not be kept in zoos</span> and there should be alternative ways to see them.</p>
          <p><strong>[Body 1]</strong> There are many good reasons for having zoos in our cities. Most importantly, they attract tourists and make money for the city. Visitors get the chance to see wild animals that they would not see unless they travelled far away. Rare species, like the Chinese panda, the Indian tiger, or the African rhino for example, are endangered and if we had no zoos they would die. Zoos care for these animals and give us the chance to see them. Therefore, we cannot underestimate the educational importance of zoos.</p>
          <p><strong>[Body 2]</strong> However, many people feel that wild animals should be free. They should not be kept in cages and small areas in a zoo. This is cruel for animals and they often die because they are not in their natural habitat. We frequently see news stories about rare animals dying in zoos or getting sick because the area is not big enough or suitable for wild animals like lions or polar bears. Also, these animals are unhappy and sometimes attack humans. Caging wild animals is unhealthy for the animals and is cruel.</p>
          <p><strong>[Body 3]</strong> Both views put forward valid points; <span class="hl-position">however, I strongly believe that zoos are no place for wild animals.</span> If animals need to be cared for, they should be looked after in their natural habitat in game parks or wildlife reserves. Governments should look after the precious wild animals in their country and should close down zoos that profit from them.</p>
          <p><strong>[Conclusion]</strong> In conclusion, although people believe that zoos are good places to keep wild animals because they can earn money and educate people, I feel that we do not need zoos anymore. <span class="hl-position">As far as I am concerned, wild animals should be set free.</span></p>
        </div>
      `;
    }
    if (stepNum === 3) {
      return `
        <p><strong>Langkah 3 — Susun Struktur Esai dengan Rapi:</strong> Bagi esai menjadi paragraf-paragraf yang proporsional—satu ide pokok per paragraf—dan selalu beri satu baris kosong antarparagraf untuk mendongkrak skor <em>Coherence &amp; Cohesion</em>.</p>
        <div class="data-table-wrap">
          <table class="data-table purple-head">
            <thead><tr><th style="width:190px;">Peran Paragraf</th><th>Contoh Paragraf Model (Satu Ide Pokok per Paragraf)</th></tr></thead>
            <tbody>
              <tr><td><strong>Introduction</strong><br/><span style="font-size:0.78rem; color:#64748b;">Parafrase topik &amp; posisi awal</span></td><td>Wild animals are kept in zoos all over the world. At present, zoos are a tourist attraction in many countries and need wild animals to attract visitors. I believe that wild creatures should not be kept in zoos and there should be alternative ways to see them.</td></tr>
              <tr><td><strong>Body Paragraph 1</strong><br/><span style="font-size:0.78rem; color:#64748b;">Pandangan Pertama</span></td><td>There are many good reasons for having zoos in our cities. Most importantly, they attract tourists and make money for the city. Visitors get the chance to see wild animals that they would not see unless they travelled far away. Rare species, like the Chinese panda, the Indian tiger, or the African rhino for example, are endangered and if we had no zoos they would die. Zoos care for these animals and give us the chance to see them. Therefore, we cannot underestimate the educational importance of zoos.</td></tr>
              <tr><td><strong>Body Paragraph 2</strong><br/><span style="font-size:0.78rem; color:#64748b;">Pandangan Kedua</span></td><td>However, many people feel that wild animals should be free. They should not be kept in cages and small areas in a zoo. This is cruel for animals and they often die because they are not in their natural habitat. We frequently see news stories about rare animals dying in zoos or getting sick because the area is not big enough or suitable for wild animals like lions or polar bears. Also, these animals are unhappy and sometimes attack humans. Caging wild animals is unhealthy for the animals and is cruel.</td></tr>
              <tr><td><strong>Body Paragraph 3</strong><br/><span style="font-size:0.78rem; color:#64748b;">Opini Pribadi</span></td><td>Both views put forward valid points; however, I strongly believe that zoos are no place for wild animals. If animals need to be cared for, they should be looked after in their natural habitat in game parks or wildlife reserves. Governments should look after the precious wild animals in their country and should close down zoos that profit from them.</td></tr>
              <tr><td><strong>Conclusion</strong><br/><span style="font-size:0.78rem; color:#64748b;">Ringkasan &amp; penegasan akhir</span></td><td>In conclusion, although people believe that zoos are good places to keep wild animals because they can earn money and educate people, I feel that we do not need zoos anymore. As far as I am concerned, wild animals should be set free.</td></tr>
            </tbody>
          </table>
        </div>
      `;
    }
    if (stepNum === 4) {
      return `
        <p><strong>Langkah 4 — Gunakan Linking Devices &amp; Referencing Secara Alami:</strong> Padukan kata transisi, konjungsi subordinatif, dan kata ganti rujukan (<span class="hl-linker">Linking Devices &amp; Referencing</span>) secara bervariasi—hindari memaksakan konektor berat di setiap awal kalimat agar alur tidak terasa mekanis.</p>
        <div class="essay-annotated">
          ${promptLine}
          <p><strong>[Intro]</strong> Wild animals are kept in zoos all over the world. <span class="hl-linker">At present,</span> zoos are a tourist attraction in many countries and need wild animals to attract visitors. I believe that wild creatures should not be kept in zoos <span class="hl-linker">and</span> there should be alternative ways to see <span class="hl-linker">them</span>.</p>
          <p><strong>[Body 1]</strong> There are many good reasons for having zoos in our cities. <span class="hl-linker">Most importantly, they</span> attract tourists and make money for the city. Visitors get the chance to see wild animals that <span class="hl-linker">they</span> would not see <span class="hl-linker">unless</span> they travelled far away. Rare species, like the Chinese panda, the Indian tiger, or the African rhino <span class="hl-linker">for example,</span> are endangered and if we had no zoos they would die. Zoos care for <span class="hl-linker">these animals</span> and give us the chance to see them. <span class="hl-linker">Therefore,</span> we cannot underestimate the educational importance of zoos.</p>
          <p><strong>[Body 2]</strong> <span class="hl-linker">However,</span> many people feel that wild animals should be free. <span class="hl-linker">They</span> should not be kept in cages and small areas in a zoo. This is cruel for animals and they often die <span class="hl-linker">because</span> they are not in their natural habitat. We frequently see news stories about rare animals dying in zoos or getting sick because the area is not big enough or suitable for wild animals like lions or polar bears. <span class="hl-linker">Also, these animals</span> are unhappy and sometimes attack humans. Caging wild animals is unhealthy for the animals <span class="hl-linker">and</span> is cruel.</p>
          <p><strong>[Body 3]</strong> <span class="hl-linker">Both views put forward valid points; however,</span> I strongly believe that zoos are no place for wild animals. If animals need to be cared for, they should be looked after in their natural habitat in game parks or wildlife reserves. Governments should look after the precious wild animals in their country <span class="hl-linker">and</span> should close down zoos that profit from them.</p>
          <p><strong>[Conclusion]</strong> <span class="hl-linker">In conclusion, although</span> people believe that zoos are good places to keep wild animals <span class="hl-linker">because</span> they can earn money and educate people, I feel that we do not need zoos anymore. <span class="hl-linker">As far as I am concerned,</span> wild animals should be set free.</p>
        </div>
      `;
    }
    if (stepNum === 5) {
      return `
        <p><strong>Langkah 5 — Gunakan Variasi Kosakata &amp; Collocation yang Tepat:</strong> Untuk meraih skor <em>Lexical Resource</em> tinggi, gunakan kosakata spesifik topik, <em>collocation</em> alami, <em>phrasal verbs</em>, dan ungkapan idiomatik (<span class="hl-vocab">Collocations &amp; Idiomatic Language</span>). Selalu utamakan kata yang Anda yakini ejaannya agar terhindar dari <em>spelling errors</em>/<em>typos</em>.</p>
        <div class="essay-annotated">
          ${promptLine}
          <p><strong>[Intro]</strong> Wild animals are kept in zoos all over the world. At present, zoos are a tourist attraction in many countries and need wild animals to attract visitors. I believe that wild creatures should not be kept in zoos and there should be alternative ways to see them.</p>
          <p><strong>[Body 1]</strong> There are many good reasons for having zoos in our cities. Most importantly, they attract tourists and <span class="hl-vocab">make money</span> for the city. Visitors get the <span class="hl-vocab">chance to see</span> wild animals that they would not see unless they travelled far away. Rare species, like the Chinese panda, the Indian tiger, or the African rhino for example, are endangered and if we had no zoos they would die. Zoos care for these animals and give us the chance to see them. Therefore, we cannot <span class="hl-vocab">underestimate the educational importance</span> of zoos.</p>
          <p><strong>[Body 2]</strong> However, many people feel that wild animals should be free. They should not be kept in cages and small areas in a zoo. This is cruel for animals and they often die because they are not in their natural habitat. We frequently see news stories about rare animals dying in zoos or getting sick because the area is not big enough or suitable for wild animals like lions or polar bears. Also, these animals are unhappy and sometimes attack humans. Caging wild animals is unhealthy for the animals and is cruel.</p>
          <p><strong>[Body 3]</strong> Both views <span class="hl-vocab">put forward valid points</span>; however, I strongly believe that zoos are no place for wild animals. If animals need <span class="hl-vocab">to be cared for</span>, they should be <span class="hl-vocab">looked after</span> in their natural habitat in game parks or wildlife reserves. Governments should look after the precious wild animals in their country and should <span class="hl-vocab">close down</span> zoos that profit from them.</p>
          <p><strong>[Conclusion]</strong> In conclusion, although people believe that zoos are good places to keep wild animals because they can earn money and educate people, I feel that we do not need zoos anymore. As far as I am concerned, wild animals should be <span class="hl-vocab">set free</span>.</p>
        </div>
      `;
    }
    if (stepNum === 6) {
      return `
        <p><strong>Langkah 6 — Gunakan Variasi Struktur Grammar Secara Akurat:</strong> Skor tinggi di <em>Grammatical Range &amp; Accuracy</em> membutuhkan keseimbangan kalimat sederhana, majemuk, dan kompleks (<span class="hl-grammar">Passive, Conditionals, Relative &amp; Subordinate Clauses</span>) disertai kontrol ketat pada <em>subject–verb agreement</em>, <em>tenses</em>, artikel, dan tanda baca.</p>
        <div class="essay-annotated">
          ${promptLine}
          <p><strong>[Intro]</strong> Wild animals <span class="hl-grammar">are kept</span> in zoos all over the world. At present, zoos are a tourist attraction in many countries and need wild animals to attract visitors. I believe <span class="hl-grammar">that wild creatures should not be kept in zoos</span> and there should be alternative ways to see them.</p>
          <p><strong>[Body 1]</strong> There are many good reasons for having zoos in our cities. Most importantly, they attract tourists and make money for the city. Visitors get the chance to see wild animals <span class="hl-grammar">that they would not see unless they travelled far away</span>. Rare species, like the Chinese panda, the Indian tiger, or the African rhino for example, are endangered and <span class="hl-grammar">if we had no zoos they would die</span>. Zoos care for these animals and give us the chance to see them. Therefore, we cannot underestimate the educational importance of zoos.</p>
          <p><strong>[Body 2]</strong> However, many people feel that wild animals should be free. They <span class="hl-grammar">should not be kept</span> in cages and small areas in a zoo. This is cruel for animals and they often die <span class="hl-grammar">because they are not in their natural habitat</span>. We frequently see news stories about rare animals dying in zoos or getting sick because the area is not big enough or suitable for wild animals like lions or polar bears. Also, these animals are unhappy and sometimes attack humans. Caging wild animals is unhealthy for the animals and is cruel.</p>
          <p><strong>[Body 3]</strong> Both views put forward valid points; however, I strongly believe that zoos are no place for wild animals. <span class="hl-grammar">If animals need to be cared for, they should be looked after</span> in their natural habitat in game parks or wildlife reserves. Governments should look after the precious wild animals in their country and should close down zoos <span class="hl-grammar">that profit from them</span>.</p>
          <p><strong>[Conclusion]</strong> In conclusion, <span class="hl-grammar">although people believe that zoos are good places to keep wild animals because they can earn money and educate people</span>, I feel that we do not need zoos anymore. As far as I am concerned, wild animals <span class="hl-grammar">should be set free</span>.</p>
        </div>
      `;
    }
    return `
      <p><strong>Langkah 7 — Periksa Ulang Esai Anda (Proofreading):</strong> Selalu sisakan <strong>3 hingga 5 menit terakhir</strong> untuk memeriksa tulisan Anda secara sistematis menggunakan daftar periksa interaktif di bawah ini:</p>
      <div class="data-table-wrap">
        <table class="data-table teal-head">
          <thead><tr><th style="width:70px;">Selesai</th><th>Pertanyaan Proofreading Akhir</th><th>Kriteria Terkait</th></tr></thead>
          <tbody>
            <tr><td><input type="checkbox" /></td><td><strong>Apakah saya sudah menjawab seluruh bagian pertanyaan?</strong></td><td>Task Response</td></tr>
            <tr><td><input type="checkbox" /></td><td><strong>Apakah pembagian paragraf sudah jelas dan logis?</strong></td><td>Coherence &amp; Cohesion</td></tr>
            <tr><td><input type="checkbox" /></td><td><strong>Apakah saya sudah memakai <em>linking devices</em> secara tepat dan alami?</strong></td><td>Coherence &amp; Cohesion</td></tr>
            <tr><td><input type="checkbox" /></td><td><strong>Apakah ejaan (<em>spelling</em>) sudah benar dan kosakata cukup bervariasi?</strong></td><td>Lexical Resource</td></tr>
            <tr><td><input type="checkbox" /></td><td><strong>Apakah struktur kalimat kompleks sudah digunakan secara akurat?</strong></td><td>Grammatical Range &amp; Accuracy</td></tr>
            <tr><td><input type="checkbox" /></td><td><strong>Apakah tanda baca (<em>punctuation</em>) sudah tepat di seluruh tulisan?</strong></td><td>Grammatical Range &amp; Accuracy</td></tr>
            <tr><td><input type="checkbox" /></td><td><strong>Apakah saya sudah mengecek <em>word count</em> dan meninjau seluruh esai?</strong></td><td>Overall Quality Control</td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout purple">
        <strong>Siap menuju Chapter 6!</strong> Setelah Anda menandai Chapter 5 selesai di bawah, Anda akan membuka <strong>Chapter 6 Practice Bank &amp; AI Examiner Studio</strong> berisi 10 soal latihan IELTS Writing autentik.
      </div>
    `;
  },

  spCh1() {
    return `
      <section class="lesson-section">
        <h3>1.1 Tes Tatap Muka, Video Call, dan IELTS Online</h3>
        <p>Berbeda dari tes bahasa Inggris lain yang hanya merekam jawaban ke komputer, IELTS Speaking dilaksanakan sebagai <strong>wawancara interaktif langsung</strong> bersama examiner terlatih—baik secara tatap muka, <strong>Video Call Speaking</strong> di pusat tes, maupun <strong>IELTS Online</strong>.</p>
        <p>Seluruh aspek penilaian tetap 100% sama di semua mode: struktur tiga bagian, tipe pertanyaan, durasi, serta rubrik <em>Band Descriptors</em>. Peserta Academic maupun General Training mengikuti tes Speaking yang persis sama.</p>
      </section>

      <section class="lesson-section">
        <h3>1.2 Format Tes Speaking, Durasi, dan Alur Penilaian</h3>
        <p>Total durasi IELTS Speaking sekitar <strong>11 hingga 14 menit</strong> yang terbagi menjadi tiga tahap berurutan:</p>
        <div class="data-table-wrap">
          <table class="data-table crimson-head">
            <thead>
              <tr><th>Bagian</th><th>Durasi</th><th>Yang Anda Lakukan</th><th>Fokus Penilaian Examiner</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Part 1<br/>Introduction</strong></td>
                <td>4–5 menit</td>
                <td>Menjawab pertanyaan umum tentang diri sendiri dan topik sehari-hari yang akrab (rumah, keluarga, pekerjaan, studi, hobi).</td>
                <td>Membentuk estimasi band awal pada tiap kriteria dengan membandingkan fitur di band atas dan bawahnya.</td>
              </tr>
              <tr>
                <td><strong>Part 2<br/>The Long Turn</strong></td>
                <td>3–4 menit<br/>(1m prep + 2m talk)</td>
                <td>Persiapan 1 menit menggunakan <em>Cue Card</em>, lalu berbicara mandiri hingga 2 menit tanpa interupsi.</td>
                <td>Mencermati <em>positive features</em> yang dapat menaikkan skor maupun <em>limiting features</em> yang menahannya.</td>
              </tr>
              <tr>
                <td><strong>Part 3<br/>Extension</strong></td>
                <td>4–5 menit</td>
                <td>Diskusi dua arah mengenai isu yang lebih luas dan abstrak terkait topik Part 2.</td>
                <td>Menguji apakah Anda mampu mempertahankan fitur band tinggi secara konsisten pada topik kompleks sebelum mengunci skor akhir.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="callout">
          <strong>Poin Penting — Bagaimana Skor Anda Dibangun:</strong> Part 1 membentuk kesan awal rentang band Anda. Part 2 mengungkap apakah Anda mampu berbicara panjang secara runtut. Part 3 menjadi tahap konfirmasi apakah fitur band tinggi tetap konsisten saat menjawab pertanyaan abstrak.
        </div>
      </section>
    `;
  },

  spCh2() {
    return `
      <section class="lesson-section">
        <h3>2.1 Skor Keseluruhan IELTS Speaking (Band 0–9)</h3>
        <p>Examiner menilai empat kriteria dengan bobot sama (<strong>25% masing-masing</strong>): <strong>Fluency and Coherence</strong>, <strong>Lexical Resource</strong>, <strong>Grammatical Range and Accuracy</strong>, dan <strong>Pronunciation</strong>. Rata-rata keempatnya membentuk skor global Speaking Anda.</p>
        <div class="data-table-wrap">
          <table class="data-table teal-head">
            <thead><tr><th style="width:62px;">Band</th><th style="width:170px;">Level Pengguna</th><th>Deskripsi Kompetensi Resmi (English Original)</th></tr></thead>
            <tbody>
              ${window.IELTS_SPEAKING_MODULE.overallBands.map((b) => `
                <tr>
                  <td><span class="band-pill ${b.band >= 7 ? "band-high" : b.band >= 5 ? "band-mid" : "band-low"}">${b.band}</span></td>
                  <td><strong>${b.level}</strong></td>
                  <td>${b.desc}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section class="lesson-section">
        <h3>2.2 Rincian Empat Kriteria Penilaian Speaking</h3>
        <h4>▸ 1. Fluency and Coherence (25%)</h4>
        <ul>
          <li><strong>Speech rate &amp; continuity:</strong> Kecepatan bicara alami dan lancar—tidak terlalu lambat dan tidak sering terputus oleh <em>false starts</em>, pengulangan tanpa fungsi, atau jeda panjang mencari kata.</li>
          <li><strong>Coherence:</strong> Alur ide logis, penandaan tahapan pembicaraan menggunakan <em>spoken discourse markers</em> alami, relevan dengan pertanyaan, serta kohesif.</li>
        </ul>

        <h4>▸ 2. Lexical Resource (25%)</h4>
        <ul>
          <li>Variasi kosakata pada topik akrab maupun abstrak.</li>
          <li>Ketepatan makna, gaya bahasa (<em>register</em>), <em>collocation</em>, ungkapan idiomatik alami, serta kemampuan menunjukkan sikap/opini.</li>
          <li><strong>Kemampuan Paraphrasing:</strong> Mampu menjelaskan ulang secara mulus ketika lupa satu kata tertentu.</li>
        </ul>

        <h4>▸ 3. Grammatical Range and Accuracy (25%)</h4>
        <ul>
          <li><strong>Range:</strong> Panjang kalimat lisan, penggunaan <em>subordinate clauses</em>, frasa kata kerja kompleks (<em>continuous/perfect aspect</em>, <em>modality</em>, <em>passive voice</em>), dan variasi struktur kalimat.</li>
          <li><strong>Accuracy:</strong> Rendahnya frekuensi kesalahan tata bahasa dan dampaknya terhadap kejelasan makna.</li>
        </ul>

        <h4>▸ 4. Pronunciation (25%)</h4>
        <ul>
          <li><em>Chunking</em> (pengelompokan ujaran bermakna), ritme, <em>stress-timing</em>, dan <em>connected speech</em>.</li>
          <li>Penekanan kata/kalimat (<em>stress</em>), <em>intonation</em>, kejelasan bunyi fonem, serta keterpahaman (<em>intelligibility</em>). Aksen alami apa pun diterima sepenuhnya selama mudah dipahami.</li>
        </ul>

        <div class="callout">
          <strong>Ringkasan — Naik dari Band 6 ke Band 7+:</strong>
          <ul style="margin:6px 0 0 18px;">
            <li><strong>Fluency &amp; Coherence:</strong> Berbicara panjang tanpa usaha berlebih dengan <em>spoken signposts</em> alami.</li>
            <li><strong>Lexical Resource:</strong> Fleksibel melakukan <em>paraphrasing</em>, memakai <em>collocation</em> dan ungkapan idiomatik tepat.</li>
            <li><strong>Grammatical Range &amp; Accuracy:</strong> Banyak kalimat bebas kesalahan yang memadukan struktur sederhana dan kompleks secara alami.</li>
            <li><strong>Pronunciation:</strong> <em>Chunking</em> stabil, intonasi alami, dan mudah dipahami sepanjang wawancara.</li>
          </ul>
        </div>
      </section>

      <section class="lesson-section">
        <h3>2.3–2.5 Official IELTS Speaking Band Descriptors (Band 1–9)</h3>
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
          <p style="margin:0;">Rubrik resmi dipertahankan dalam bahasa Inggris asli agar sesuai standar examiner IELTS.</p>
          <button type="button" class="btn btn-outline btn-sm" id="btn-toggle-sp-bands">Tampilkan Semua Band 1–9</button>
        </div>
        <div id="sp-band-table-host"></div>
      </section>
    `;
  },

  spCh3() {
    // Chapter 3 consists primarily of authentic audio recordings, verbatim transcripts, and official rating notes.
    // We translate the introductory guidance while keeping all transcripts, audio titles, and rating notes authentic.
    return `
      <div class="callout" style="margin-top:0;">
        <strong>Panduan Bab 3:</strong> Dengarkan ketiga rekaman asli peserta IELTS (Part 1, Part 2, dan Part 3) sembari membaca transkrip verbatim bahasa Inggrisnya, lalu bandingkan dengan catatan penilaian examiner (<em>Positive Features</em> vs. <em>Negative / Limiting Features</em>).
      </div>
      ${window.SpeakingRenderer.renderSp3()}
    `;
  },

  spCh4() {
    return `
      <section class="lesson-section">
        <h3>4.1 Tujuh Kebiasaan Inti untuk Semua Bagian Speaking</h3>
        <div class="data-table-wrap">
          <table class="data-table purple-head">
            <thead><tr><th style="width:220px;">Kebiasaan Inti</th><th>Cara Menerapkannya Saat Ujian</th></tr></thead>
            <tbody>
              <tr><td><strong>1. Bicara jelas dan percaya diri</strong></td><td>Fokus pada artikulasi jelas, ritme alami, dan tempo stabil—jangan terburu-buru karena justru merusak <em>pronunciation</em> dan memicu kesalahan.</td></tr>
              <tr><td><strong>2. Kembangkan jawaban (Extend)</strong></td><td>Selalu tambahkan penjelasan singkat, contoh, atau detail pribadi memakai rumus 5 Ws + 1 H (<em>who, what, where, why, when, how</em>).</td></tr>
              <tr><td><strong>3. Tunjukkan variasi kosakata</strong></td><td>Gunakan kosakata spesifik topik, sinonim akurat, dan ungkapan idiomatik alami daripada mengulang kata sifat dasar.</td></tr>
              <tr><td><strong>4. Variasikan grammar</strong></td><td>Padukan kalimat sederhana yang akurat dengan struktur kompleks seperti <em>conditionals</em>, <em>relative clauses</em>, dan kalimat kontras.</td></tr>
              <tr><td><strong>5. Hindari jawaban hafalan</strong></td><td>Examiner langsung mengenali skrip hafalan dan menurunkan nilai; latih gagasan dan kosakata, bukan menghafal paragraf.</td></tr>
              <tr><td><strong>6. Self-correct secara singkat</strong></td><td>Jika sadar melakukan kesalahan kecil, perbaiki dengan mulus lalu lanjutkan—jangan diam kaku atau terus meminta maaf.</td></tr>
              <tr><td><strong>7. Tetap tenang dan alami</strong></td><td>Anggap tes sebagai percakapan sopan yang menyenangkan, bukan interogasi.</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="lesson-section">
        <h3>4.2 Strategi Part 1: Pertanyaan Pengantar &amp; Umum</h3>
        <ul>
          <li><strong>Bersikap alami &amp; jangan berhenti di 'Yes/No':</strong> Targetkan 2–4 kalimat alami berisi alasan singkat, preferensi, atau contoh dari pengalaman nyata Anda.</li>
          <li><strong>Paraphrase pertanyaan:</strong> Hindari meniru persis kata-kata examiner—memparafrasekan pertanyaan langsung menunjukkan fleksibilitas <em>Lexical Resource</em>.</li>
        </ul>
        <div class="callout">
          <strong>Perbandingan Cepat — Jawaban Part 1 Lemah vs. Kuat (Contoh asli dalam bahasa Inggris):</strong><br/>
          <strong>Question:</strong> "Do you enjoy cooking at home?"<br/>
          <strong>Weak:</strong> "Yes, I enjoy cooking at home. I cook every day."<br/>
          <strong>Strong:</strong> "Actually, I love preparing meals myself whenever I have time. It lets me control the ingredients and eat more vegetables, and I find chopping and simmering really relaxing after a busy day at university."
        </div>
      </section>

      <section class="lesson-section">
        <h3>4.3 Strategi Part 2: Menguasai 2-Minute Long Turn</h3>
        <div class="callout purple">
          <strong>Panduan Catatan 60 Detik Cue Card (5 Ws + 1 H)</strong>
          <ol style="margin:6px 0 0 18px;">
            <li><strong>Opening hook (10 detik):</strong> Catat nama topik + 1 kata sifat kuat (mis. <em>'VR laser shooting — exhilarating team game'</em>).</li>
            <li><strong>Konteks — Who, When, Where (15 detik):</strong> Tulis 2–3 kata kunci untuk membangun latar dengan <em>past tense</em> yang tepat.</li>
            <li><strong>Detail inti — What &amp; How (20 detik):</strong> Tulis 2 detail konkret per <em>bullet point</em> agar cerita mengalir melewati 1 menit 30 detik.</li>
            <li><strong>Refleksi — Why it mattered (15 detik):</strong> Catat 1 perasaan atau pelajaran pribadi sebagai penutup yang kuat.</li>
          </ol>
        </div>
      </section>

      <section class="lesson-section">
        <h3>4.4 Strategi Part 3 &amp; Checklist Kesiapan Speaking</h3>
        <ul>
          <li><strong>Berikan jawaban seimbang &amp; beralasan:</strong> Ulas lebih dari satu sudut pandang memakai frasa alami (<em>'In my opinion…'</em>, <em>'The main reason is…'</em>, <em>'One clear example is…'</em>).</li>
          <li><strong>Gunakan hypotheticals &amp; bahasa kontras:</strong> Tunjukkan <em>Grammatical Range</em> Band 7+ lewat <em>'If I had the chance, I would…'</em> dan <em>'On the other hand…'</em>, <em>'whereas…'</em>.</li>
          <li><strong>Beli waktu berpikir secara alami:</strong> Jangan panik diam—gunakan frasa seperti <em>"That's a great question—let me think about that for a moment"</em>.</li>
        </ul>

        <h4>▸ Checklist Evaluasi Diri (Setelah Merekam Suara)</h4>
        <div class="data-table-wrap">
          <table class="data-table teal-head">
            <thead><tr><th style="width:65px;">Selesai</th><th>Pertanyaan Evaluasi Diri</th><th>Kriteria Terkait</th></tr></thead>
            <tbody>
              <tr><td><input type="checkbox" /></td><td>Apakah saya berbicara lancar penuh 2 menit di Part 2 tanpa jeda panjang?</td><td>Fluency &amp; Coherence</td></tr>
              <tr><td><input type="checkbox" /></td><td>Apakah saya memakai variasi <em>spoken signposts</em> dan menjaga semua jawaban Part 3 tetap relevan?</td><td>Fluency &amp; Coherence</td></tr>
              <tr><td><input type="checkbox" /></td><td>Apakah saya memparafrasekan pertanyaan examiner dan memakai <em>collocation</em> alami?</td><td>Lexical Resource</td></tr>
              <tr><td><input type="checkbox" /></td><td>Apakah saya memadukan kalimat sederhana akurat dengan klausa kompleks &amp; <em>hypotheticals</em>?</td><td>Grammatical Range &amp; Accuracy</td></tr>
              <tr><td><input type="checkbox" /></td><td>Apakah <em>word stress</em>, <em>chunking</em>, <em>intonation</em>, dan pelafalan kata mudah dipahami?</td><td>Pronunciation</td></tr>
              <tr><td><input type="checkbox" /></td><td>Apakah penyampaian saya terdengar alami dan komunikatif (bukan hafalan atau terburu-buru)?</td><td>Overall Delivery</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    `;
  }
};
