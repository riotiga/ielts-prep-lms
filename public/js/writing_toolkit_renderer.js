// IELTS Writing Toolkit Student Module Renderer (Bilingual EN / ID)
// Chapters: wt1 (Ch 3: Writing Task 1), wt2 (Ch 4: Writing Task 2), wt3 (Ch 8: General Academic Writing Mastery)
window.WritingToolkitRenderer = {
  renderChapter(chId, lang) {
    const isId = lang === "id";
    if (chId === "wt1") return this.renderWT1(isId);
    if (chId === "wt2") return this.renderWT2(isId);
    if (chId === "wt3") return this.renderWT3(isId);
    return "<p>Chapter not found.</p>";
  },

  renderWT1(isId) {
    const visualTypes = [
      [1, "Line Graph", isId ? "Grafik garis kontinu sepanjang waktu" : "Continuous line chart over time", isId ? "Perubahan, pergerakan, dan tren jangka panjang dari waktu ke waktu." : "Changes, movements, and long-term trends over time."],
      [2, "Bar Chart", isId ? "Diagram batang vertikal atau horizontal" : "Vertical or horizontal bar chart", isId ? "Perbandingan antarkategori (dan kadang antarwaktu)." : "Comparisons across categories (and sometimes across time)."],
      [3, "Pie Chart", isId ? "Diagram lingkaran yang terbagi menjadi irisan" : "Circular chart divided into slices", isId ? "Proporsi, pangsa, dan pembagian persentase." : "Proportions, shares, and percentage breakdowns."],
      [4, "Table", isId ? "Baris dan kolom data terstruktur" : "Structured rows and columns of data", isId ? "Membandingkan angka, mengidentifikasi pola, nilai tertinggi/terendah, dan pergeseran." : "Comparing figures, identifying patterns, highs/lows, and shifts."],
      [5, "Process Diagram", isId ? "Diagram alir tahapan linear atau siklus" : "Linear stages or cyclical flow chart", isId ? "Tahapan berurutan, mekanisme, input, dan output dari suatu proses." : "Sequential stages, mechanisms, inputs, and outputs of a process."],
      [6, "Map", isId ? "Peta lokasi, tata kota, atau denah bangunan" : "Site map, town plan, or floor plan", isId ? "Lokasi spasial dan perubahan fisik tata letak dari waktu ke waktu." : "Spatial locations and physical changes to layout over time."],
      [7, "Mixed Charts", isId ? "Kombinasi dua atau lebih visual" : "Combination of two or more visuals", isId ? "Hubungan antar-visual, keterkaitan, dan perbandingan utama." : "Cross-chart relationships, links, and key comparisons between visuals."]
    ];

    const t1Dos = [
      [1, "Read the question carefully.", isId ? "Identifikasi secara tepat apa yang ditampilkan visual, termasuk topik, periode waktu, kategori, dan satuan ukuran." : "Identify exactly what the visual shows, including the topic, time period, categories, and units of measurement."],
      [2, "Paraphrase the question in your introduction.", isId ? "Perkenalkan visual menggunakan kata-kata Anda sendiri tanpa mengubah makna faktualnya." : "Introduce the visual using your own words without altering its factual meaning."],
      [3, "Always include a clear overview.", isId ? "Rangkum tren, perbedaan, atau fitur terpenting. Overview yang jelas wajib untuk Band 7+ pada Task Achievement." : "Summarise the most important trends, differences, or features. A clear overview is essential for Band 7+ in Task Achievement."],
      [4, "Select the most significant information.", isId ? "Fokus pada tren utama, angka tertinggi dan terendah, perubahan mencolok, serta pengecualian penting." : "Focus on major trends, highest and lowest figures, noticeable changes, and important exceptions."],
      [5, "Make meaningful comparisons.", isId ? "Bandingkan kategori, angka, atau tren yang relevan daripada mendeskripsikan tiap item secara terpisah." : "Compare categories, figures, or trends where relevant instead of describing every item in isolation."],
      [6, "Group similar information together.", isId ? "Kelompokkan data terkait ke dalam paragraf yang logis daripada mendaftar tiap kategori satu per satu." : "Organise related data into logical paragraphs rather than listing every category one by one."],
      [7, "Support your descriptions with accurate data.", isId ? "Sertakan angka, persentase, atau ukuran yang relevan untuk mengilustrasikan fitur penting." : "Include relevant figures, percentages, or measurements to illustrate important features."],
      [8, "Use a variety of appropriate vocabulary.", isId ? "Tunjukkan keluasan kosakata melalui ekspresi akurat untuk tren, perbandingan, proporsi, dan proses." : "Demonstrate lexical range through accurate expressions for trends, comparisons, proportions, and processes."],
      [9, "Use varied grammatical structures.", isId ? "Padukan kalimat sederhana dan kompleks secara alami sambil menjaga ketepatan grammar." : "Combine simple and complex sentences naturally while maintaining grammatical accuracy."],
      [10, "Use the correct verb tenses.", isId ? "Gunakan past tense untuk periode lampau, present tense untuk fakta/proses saat ini, dan future forms untuk proyeksi." : "Use past tense for completed periods, present tense for current facts or timeless processes, and future forms for projections."],
      [11, "Maintain a formal and objective tone.", isId ? "Deskripsikan informasi secara faktual tanpa memasukkan opini pribadi atau bahasa emosional." : "Describe the information factually without introducing personal opinions or emotional language."],
      [12, "Manage your time effectively.", isId ? "Alokasikan sekitar 20 menit untuk Task 1: perencanaan (3 mnt), menulis (15 mnt), dan proofreading (2 mnt)." : "Spend approximately 20 minutes on Task 1, including planning (3 min), writing (15 min), and proofreading (2 min)."],
      [13, "Write at least 150 words.", isId ? "Targetkan sekitar 160–180 kata agar detail cukup tanpa menyita waktu Task 2." : "Aim for approximately 160–180 words to provide sufficient detail without taking time away from Task 2."],
      [14, "Proofread your response.", isId ? "Periksa ejaan, grammar, tanda baca, angka, satuan, dan jumlah kata sebelum pindah ke Task 2." : "Check spelling, grammar, punctuation, figures, units, and word count before moving on."]
    ];

    const t1Donts = [
      [1, "Don't copy the question word for word.", isId ? "Parafrasekan bagian introduction secara alami. Menyalin langsung dari prompt tidak menunjukkan kemampuan bahasa Anda." : "Paraphrase the introduction naturally. Words copied directly from the prompt do not demonstrate your own language ability."],
      [2, "Don't forget the overview.", isId ? "Jawaban yang hanya memuat detail tanpa merangkum gambaran besar sulit meraih skor Task Achievement tinggi." : "A response that only describes individual details without summarising the overall picture is unlikely to achieve a high Task Achievement score."],
      [3, "Don't describe every single figure.", isId ? "Task 1 menilai kemampuan Anda memilih dan merangkum informasi kunci, bukan menyalin semua angka secara mekanis." : "Task 1 assesses your ability to select and summarise key information, not mechanically reproduce all data."],
      [4, "Don't list numbers without explaining their significance.", isId ? "Soroti pola, tren, dan hubungan antar-data, bukan sekadar daftar angka kering." : "Highlight patterns, trends, and relationships instead of writing a dry list of statistics."],
      [5, "Don't make unsupported assumptions.", isId ? "Hindari menjelaskan alasan terjadinya perubahan kecuali penyebabnya tertulis jelas pada visual." : "Avoid explaining why changes occurred unless that cause is explicitly stated in the visual."],
      [6, "Don't include personal opinions.", isId ? "Hindari ungkapan subjektif seperti 'I think', 'I believe', atau 'In my opinion'." : "Avoid subjective expressions such as 'I think', 'I believe', or 'In my opinion'."],
      [7, "Don't use overly complicated vocabulary.", isId ? "Utamakan pilihan kata yang akurat dan alami dibanding istilah rumit yang terdengar janggal." : "Prioritise accurate, natural word choices over sophisticated expressions that sound unnatural or inaccurate."],
      [8, "Don't repeat the same words unnecessarily.", isId ? "Gunakan sinonim dan variasi struktur yang tepat, namun jangan korbankan ketepatan makna." : "Use appropriate synonyms and grammatical variations, but never sacrifice accuracy for variety."],
      [9, "Don't overuse linking words.", isId ? "Hindari memulai setiap kalimat secara mekanis dengan 'Furthermore', 'Moreover', 'However', atau 'In addition'." : "Avoid starting every sentence mechanically with 'Furthermore', 'Moreover', 'However', or 'In addition'."],
      [10, "Don't use bullet points in your answer.", isId ? "Tulis laporan yang koheren menggunakan kalimat lengkap dalam paragraf utuh." : "Write a coherent report using complete sentences and well-connected paragraphs."],
      [11, "Don't add an unnecessary conclusion.", isId ? "Berbeda dengan Task 2, Task 1 tidak memerlukan kesimpulan terpisah—overview yang jelas sudah cukup." : "Unlike Task 2, Task 1 does not require a separate conclusion. A clear overview is sufficient."],
      [12, "Don't write excessively long responses.", isId ? "Menulis jauh melebihi kebutuhan tidak otomatis menaikkan skor dan justru mengurangi waktu Task 2." : "Writing far more than needed does not automatically boost your score and cuts into your Task 2 time."],
      [13, "Don't ignore units of measurement.", isId ? "Bedakan dengan teliti antara persen (%), percentage points, angka absolut, dolar, ton, atau satuan lainnya." : "Distinguish carefully between percentages (%), percentage points, absolute numbers, dollars, tonnes, or other units."],
      [14, "Don't leave proofreading until it is too late.", isId ? "Sisihkan sekitar 2 menit terakhir untuk memperbaiki kesalahan sepele pada angka, plural, dan tenses." : "Reserve approximately 2 minutes at the end to fix avoidable errors in figures, plurals, and tenses."]
    ];

    return `
      <section class="lesson-section">
        <h3>${isId ? "3.1 Jenis Soal Writing Task 1 & Struktur 4 Paragraf yang Disarankan" : "3.1 Task 1 Question Types & Recommended Structure"}</h3>
        <p>${isId
          ? "Dalam IELTS Academic Writing Task 1, Anda harus merangkum, mendeskripsikan, atau membandingkan informasi visual minimal <strong>150 kata</strong> dalam sekitar <strong>20 menit</strong>. Mengenali ketujuh tipe visual berikut langsung membantu Anda menentukan fitur bahasa (tren, perbandingan, tahapan, atau perubahan spasial) yang harus diprioritaskan:"
          : "In IELTS Academic Writing Task 1, you must summarise, describe, or compare visual information in at least <strong>150 words</strong> within approximately <strong>20 minutes</strong>. Recognising which of the seven visual types you are facing immediately tells you which language features—trends, comparisons, stages, or spatial changes—to prioritise:"
        }</p>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width:52px; text-align:center;">No.</th>
                <th style="width:18%;">Question Type</th>
                <th style="width:28%;">${isId ? "Format Visual" : "Visual Format"}</th>
                <th>${isId ? "Fokus Analisis Utama" : "Primary Analytical Focus"}</th>
              </tr>
            </thead>
            <tbody>
              ${visualTypes.map(([n, t, f, a]) => `
                <tr>
                  <td style="text-align:center; font-weight:700;">${n}</td>
                  <td><strong>${t}</strong></td>
                  <td>${f}</td>
                  <td>${a}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>

        <div class="callout" style="margin-top:16px;">
          <strong>${isId ? "Rekomendasi Struktur 4 Paragraf (Blueprint Task 1)" : "Recommended 4-Paragraph Blueprint (Guiding Prompts for Task 1)"}</strong>
          <ul style="margin:8px 0 0 18px; display:flex; flex-direction:column; gap:6px;">
            <li><strong>Paragraph 1 — Introduction:</strong> ${isId ? "Apa yang ditampilkan visual? (Parafrasekan prompt secara rapi: topik, kategori, lokasi, dan periode waktu.)" : "What does the visual show? (Paraphrase the task prompt cleanly: topic, categories, place, and time period.)"}</li>
            <li><strong>Paragraph 2 — Overview:</strong> ${isId ? "Apa fitur terpentingnya? (Rangkum tren utama, kategori tertinggi/terendah, atau tahapan besar—tanpa mencantumkan angka detail.)" : "What are the most important features? (Summarise the main trends, highest/lowest categories, or overall stages—without listing detailed numbers.)"}</li>
            <li><strong>Paragraph 3 — Body Paragraph 1:</strong> ${isId ? "Apa detail kunci pertama? (Kelompokkan angka besar terkait, perbandingan utama, atau tahapan awal secara logis dengan data akurat.)" : "What are the first key details? (Group related major figures, comparisons, or early stages logically with accurate data.)"}</li>
            <li><strong>Paragraph 4 — Body Paragraph 2:</strong> ${isId ? "Apa detail kunci berikutnya? (Ulas kategori pembanding, pola sekunder, atau tahapan akhir untuk melengkapi laporan.)" : "What are the remaining key details? (Cover contrasting categories, secondary patterns, or final stages to complete the report.)"}</li>
          </ul>
        </div>
      </section>

      <section class="lesson-section">
        <h3>${isId ? "3.2 General Do's & Don'ts untuk Writing Task 1" : "3.2 General Do's and Don'ts for Writing Task 1"}</h3>
        <h4 style="color:#0d9488; margin:10px 0 8px;">✓ DO's: ${isId ? "Yang Harus Dilakukan di Task 1 (14 Poin)" : "What You Should Do in Task 1 (14 Points)"}</h4>
        <div class="data-table-wrap">
          <table class="data-table teal-head">
            <thead>
              <tr>
                <th style="width:48px; text-align:center;">No.</th>
                <th style="width:34%;">Do's (What You Should Do)</th>
                <th>${isId ? "Penjelasan & Alasan Penilaian" : "Explanation & Exam Rationale"}</th>
              </tr>
            </thead>
            <tbody>
              ${t1Dos.map(([n, d, r]) => `<tr><td style="text-align:center; font-weight:700;">${n}</td><td><strong>${d}</strong></td><td>${r}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>

        <h4 style="color:#b91c1c; margin:18px 0 8px;">✗ DON'Ts: ${isId ? "Yang Harus Dihindari di Task 1 (14 Poin)" : "What You Should Avoid in Task 1 (14 Points)"}</h4>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width:48px; text-align:center;">No.</th>
                <th style="width:34%;">Don'ts (What You Should Avoid)</th>
                <th>${isId ? "Penjelasan & Alasan Penilaian" : "Explanation & Exam Rationale"}</th>
              </tr>
            </thead>
            <tbody>
              ${t1Donts.map(([n, d, r]) => `<tr><td style="text-align:center; font-weight:700;">${n}</td><td><strong>${d}</strong></td><td>${r}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section class="lesson-section">
        <h3>${isId ? "3.3 Kosakata Task 1: Bahasa Perbandingan & Proporsi (Comparison & Proportion)" : "3.3 Task 1 Vocabulary: Comparison & Proportion Language"}</h3>
        <h4 style="margin:8px 0;">▸ Introducing Differences &amp; Comparative Structures</h4>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th style="width:26%;">Pattern / Structure</th><th>Usage Frame &amp; Key Options</th></tr></thead>
            <tbody>
              <tr><td><strong>Introducing Differences</strong></td><td>Generally, there is [a significant difference between A and B] / [a wide disparity in + noun].</td></tr>
              <tr><td><strong>Contrasting with Margin</strong></td><td>In contrast (to A) / In comparison (with A), B is larger/smaller [by x / by a narrow margin / by a margin of x / by a staggering x].</td></tr>
              <tr><td><strong>Exact / Approximate Margin</strong></td><td>A is [just + under/over] / [approximately] x larger/smaller than B.</td></tr>
              <tr><td><strong>Multipliers</strong></td><td>A is [under/over] [twice / two/three times] as large/great/high as B.</td></tr>
              <tr><td><strong>Degree Modifiers</strong></td><td>A is [considerably / substantially / marginally / slightly] greater/higher/smaller than B.</td></tr>
              <tr><td><strong>Near Equality</strong></td><td>A is [almost / roughly / nearly] as large/high as B.</td></tr>
              <tr><td><strong>Quantity &amp; Amount</strong></td><td>A produces/consumes/... [more/less + uncountable n.] / [more/fewer + countable n.] than B; OR: A produces/consumes/... [the same amount/number/quantity of + n.] as B.</td></tr>
            </tbody>
          </table>
        </div>

        <h4 style="margin:14px 0 8px;">▸ Superlative Structures</h4>
        <div class="data-table-wrap">
          <table class="data-table teal-head">
            <thead><tr><th>Superlative Sentence Frame</th></tr></thead>
            <tbody>
              <tr><td>A ranks / stands first / second / third / last.</td></tr>
              <tr><td>A is the [second/third] largest / smallest / most significant / most productive / ... + noun.</td></tr>
              <tr><td>A has the [second/third] greatest / widest / most significant / most productive / ... + noun.</td></tr>
              <tr><td>A uses / produces / consumes the largest / highest / smallest / lowest [proportion of + n. / quantity of + n. / amount of + uncountable n. / number of + countable n.].</td></tr>
            </tbody>
          </table>
        </div>

        <h4 style="margin:14px 0 8px;">▸ Comparison &amp; Contrast Linkers</h4>
        <div class="data-table-wrap">
          <table class="data-table purple-head">
            <thead><tr><th style="width:18%;">Category</th><th style="width:22%;">Linker</th><th>Model Academic Example</th></tr></thead>
            <tbody>
              <tr><td><strong>Transitions</strong></td><td><code>however</code></td><td>Over 90% of exports were fruits; however, industrial exports contributed none.</td></tr>
              <tr><td><strong>Transitions</strong></td><td><code>In contrast</code></td><td>Almost all female students were interested in art activities. In contrast, the figure for male students was a mere 15%.</td></tr>
              <tr><td><strong>Transitions</strong></td><td><code>On the other hand</code></td><td>Most of the farmland in Europe was damaged by overgrazing. On the other hand, the most significant cause of damage in Asia was wind erosion.</td></tr>
              <tr><td><strong>Subordinating</strong></td><td><code>whereas / while (mid)</code></td><td>Over 90% of exports were fruits, whereas / while industrial exports contributed none.</td></tr>
              <tr><td><strong>Subordinating</strong></td><td><code>Whereas / While (front)</code></td><td>Whereas / While over 90% of exports were fruits, industrial exports contributed none.</td></tr>
              <tr><td><strong>Subordinating</strong></td><td><code>Although</code></td><td>Although almost all girls were interested in art activities, only 15% of boys took part in them.</td></tr>
            </tbody>
          </table>
        </div>

        <h4 style="margin:14px 0 8px;">▸ Approximation, Reporting Proportions &amp; Share Structures</h4>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th style="width:16%;">Exact Figure</th><th>Natural Approximation Expressions</th></tr></thead>
            <tbody>
              <tr><td><strong>12.1%</strong></td><td>just over 12 per cent | approximately / around / about 12% | a little more than 12%</td></tr>
              <tr><td><strong>11.9%</strong></td><td>almost / nearly 12% | approximately / around / about 12% | a little less than 12% | just below 12%</td></tr>
              <tr><td><strong>146 kg</strong></td><td>almost / nearly 150 kg | approximately / around / about 150 kg | less than 150 kg</td></tr>
            </tbody>
          </table>
        </div>

        <div class="callout teal" style="margin:12px 0;">
          <strong>Reporting Common Proportions (Fractions &amp; Ratios):</strong><br/>
          75% → <em>three-quarters</em> → <em>three out of every 4 people / respondents / households</em> (similarly: 50% = half; 33% = a third; 25% = a quarter; 20% = a fifth).<br/>
          <strong>Model Example:</strong> <em>"Out of every $100 spent by Turkish consumers, just over $30 was spent on food, beverages, and tobacco products, which ranked first among the nations compared in the survey."</em>
        </div>

        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th style="width:36%;">Proportion / Share Frame</th><th>Model Academic Example</th></tr></thead>
            <tbody>
              <tr><td><strong>the share / contribution / proportion / percentage of ...</strong></td><td>The contribution of consumer expenditure in this category was almost identical in three countries, namely Turkey, Spain, and Ireland.</td></tr>
              <tr><td><strong>X formed / accounted for / was responsible for / comprised y% of ... / X contributed y% to ...</strong></td><td>Money spent on leisure and education in Turkey accounted for just below 4.5% of spending there, which was the largest proportion among the five countries.</td></tr>
              <tr><td><strong>The remaining x%</strong></td><td>The remaining 40% was allocated to a variety of other items.</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="lesson-section">
        <h3>${isId ? "3.4 Kosakata & Grammar untuk Mendeskripsikan Tren (Describing Trends)" : "3.4 Vocabulary & Grammar for Describing Trends"}</h3>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th style="width:18%;">Trend</th><th style="width:42%;">Verbs (with Irregular Forms)</th><th>Noun Phrases</th></tr></thead>
            <tbody>
              <tr><td><strong>↗ Upward</strong></td><td>rise (rose–risen), increase, grow, double, triple, soar, jump</td><td>a rise, an increase, a growth, a doubling in + n., a trebling in + n.</td></tr>
              <tr><td><strong>↘ Downward</strong></td><td>fall (fell–fallen), decline, decrease, drop (dropped), halve, dive</td><td>a fall, a decline, a decrease, a drop</td></tr>
              <tr><td><strong>→ Stable</strong></td><td>maintain the same level, remain stable / unchanged</td><td>no change</td></tr>
              <tr><td><strong>〰 Fluctuating</strong></td><td>fluctuate [around x] / [between x and y]</td><td>a fluctuation</td></tr>
              <tr><td><strong>● Position</strong></td><td>stand at (stood at), level off (levelled off), plateau (plateaued), peak [at x], reach, hit</td><td>a levelling off, a plateau, hit/reach a high [of x], hit/reach a peak [of x], hit/reach a low [of x]</td></tr>
            </tbody>
          </table>
        </div>

        <h4 style="margin:14px 0 8px;">▸ Adjectives &amp; Adverbs for Degree and Speed of Change</h4>
        <div class="data-table-wrap">
          <table class="data-table teal-head">
            <thead><tr><th style="width:20%;">Dimension</th><th style="width:18%;">Category</th><th style="width:31%;">Adjectives</th><th>Adverbs</th></tr></thead>
            <tbody>
              <tr><td>Degree of Change</td><td><strong>Very extensive</strong></td><td>dramatic</td><td>dramatically</td></tr>
              <tr><td>Degree of Change</td><td><strong>Extensive</strong></td><td>substantial, significant, considerable, remarkable</td><td>substantially, considerably, significantly, remarkably</td></tr>
              <tr><td>Degree of Change</td><td><strong>Average</strong></td><td>noticeable, moderate, marked</td><td>noticeably, markedly, moderately</td></tr>
              <tr><td>Degree of Change</td><td><strong>Small</strong></td><td>slight, minimal</td><td>slightly, minimally</td></tr>
              <tr><td>Speed of Change</td><td><strong>Quick</strong></td><td>sharp, rapid, steep</td><td>sharply, rapidly, steeply</td></tr>
              <tr><td>Speed of Change</td><td><strong>Slow</strong></td><td>steady, gradual</td><td>steadily, gradually</td></tr>
              <tr><td>Speed of Change</td><td><strong>Unexpected</strong></td><td>sudden, abrupt</td><td>suddenly, abruptly</td></tr>
            </tbody>
          </table>
        </div>

        <h4 style="margin:14px 0 8px;">▸ Grammar for Describing Trends: Choosing the Right Tense</h4>
        <div class="data-table-wrap">
          <table class="data-table purple-head">
            <thead><tr><th style="width:18%;">Tense / Form</th><th style="width:30%;">${isId ? "Kapan Digunakan" : "When to Use It"}</th><th>Model IELTS Examples</th></tr></thead>
            <tbody>
              <tr><td><strong>Past Simple</strong></td><td>${isId ? "Tren dan peristiwa berurutan yang sudah selesai di masa lampau." : "Consecutive completed trends and events in the past."}</td><td>There was a significant rise in 1964. Then, the figure dipped sharply in 1980.</td></tr>
              <tr><td><strong>Past Perfect</strong></td><td>${isId ? "Apa yang telah tercapai MENJELANG (by) titik waktu tertentu di masa lalu." : "What had happened BY a specific point in the past."}</td><td>There was a significant rise in 1964. Then, the figure dipped sharply and had reached 5 by 1980.</td></tr>
              <tr><td><strong>Present Simple</strong></td><td>${isId ? "Tren rutin/berulang (mis. setiap hari) atau nilai saat ini." : "Timeless/regular trends (e.g. every day) or present values."}</td><td>There is a significant rise at 6 am every morning. Then the figure increases sharply at 8 am. / The number of people suffering from diarrhoea now stands at 158.</td></tr>
              <tr><td><strong>Present Perfect</strong></td><td>${isId ? "Tren yang dimulai di masa lalu dan berlanjut hingga sekarang." : "Trends that started in the past and continue up to the present."}</td><td>There has been a significant rise since 2013, and the figure now stands at 15,000.</td></tr>
              <tr><td><strong>Future Projections</strong></td><td>${isId ? "Angka prediksi/proyeksi (gunakan bahasa estimasi, jangan kepastian mutlak!)." : "Predicted/projected figures (express polite uncertainty—never absolute certainty!)."}</td><td>The figure will / should reach 15,000 in 2030. / It is predicted / expected / anticipated / forecast / estimated that the figure will increase and reach 800 in 2050.</td></tr>
            </tbody>
          </table>
        </div>

        <div class="callout crimson" style="margin-top:12px;">
          <strong>Linking Time &amp; Sequential Events in Trend Reports:</strong><br/>
          <strong>First Event:</strong> At first, ... | Initially, ... | In the first year, ... | In 1999, ...<br/>
          <strong>Connecting Middle Events:</strong> ... and / but ... | However, ... / Nevertheless, ... | Then, / Next, / After this, / Following this, / Afterwards, ...<br/>
          <strong>Complex Sequence Structures:</strong> This is followed by + &lt;noun/n.p.&gt; | ... following/after which ... | ... which is followed by + &lt;n./n.p.&gt; | ... until ... after/following which ...<br/>
          <strong>Time-Span Connectors:</strong> ... before + &lt;sentence or n.p.&gt; | After + &lt;sentence or n.p.&gt;, ... | during / over the next ... years | ... years later,
        </div>
      </section>

      <section class="lesson-section">
        <h3>${isId ? "3.5 Bahasa Diagram Proses & Siklus (Process & Cycle Language)" : "3.5 Process & Cycle Language"}</h3>
        <p>${isId
          ? "Diagram proses terbagi menjadi dua pola utama: <strong>Linear Processes</strong> (Stage 1 → Stage 2 → Stage 3 dengan produk akhir jelas) dan <strong>Natural/Closed Cycles</strong> (Stage 1 → Stage 2 → Stage 3 → Stage 1, sering ditutup dengan <em>'...and the process/procedure/cycle starts over again'</em>)."
          : "Process diagrams fall into two core patterns: <strong>Linear Processes</strong> (Stage 1 → Stage 2 → Stage 3, with a clear start and finished product) and <strong>Natural/Closed Cycles</strong> (Stage 1 → Stage 2 → Stage 3 → Stage 1, often closed with <em>'...and the process/procedure/cycle starts over again'</em>)."
        }</p>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th style="width:22%;">Grammar / Feature</th><th style="width:38%;">${isId ? "Aturan & Panduan Ujian" : "Rule & Exam Guidance"}</th><th>Model Academic Example</th></tr></thead>
            <tbody>
              <tr><td><strong>Present Simple</strong></td><td>${isId ? "Tense utama untuk aksi yang berlangsung rutin dalam suatu proses." : "Default tense for actions that happen regularly in a process."}</td><td>The larvae feed on mulberry leaves for up to 6 weeks.</td></tr>
              <tr><td><strong>Present Perfect</strong></td><td>${isId ? "Dipakai setelah 'Once' / 'After' untuk menandai selesainya tahap sebelum tahap berikutnya." : "Used after 'Once' / 'After' to mark completion of a stage before the next begins."}</td><td>Once the electricity has been generated, it is transmitted to the station.</td></tr>
              <tr><td><strong>Active Voice (Natural)</strong></td><td>${isId ? "Untuk proses alamiah otonom (hujan, pertumbuhan larva), gunakan kalimat aktif kecuali memindahkan fokus ke objek." : "For autonomous natural processes (rain, cloud formation, larval growth), generally use active voice unless shifting focus to the object."}</td><td>The larvae begin forming cocoons around themselves using silk threads.</td></tr>
              <tr><td><strong>Passive Voice (Artificial)</strong></td><td>${isId ? "Pada proses manufaktur/buatan manusia, pelaku dihilangkan—gunakan pasif agar fokus ke material." : "In manufacturing/man-made steps, human workers are omitted—use passive voice to focus on the material. Add 'by + agent' only if shown."}</td><td>Energy is sent to the substations by means of transmission lines.</td></tr>
              <tr><td><strong>Describing Tools &amp; Means</strong></td><td>${isId ? "Hindari 'by + tool'. Gunakan 'using / through the use of / by means of' (alat) dan 'through / via / by means of' (cara/metode)." : "When stating a tool or method, avoid 'by + tool'. Use 'using / through the use of / by means of' (tools) and 'through / via / by means of' (ways/methods)."}</td><td>Tools: The mixture is cut into individual bricks using a wire cutter.<br/>Methods: The oil is transferred to the refinery through a pipeline.</td></tr>
            </tbody>
          </table>
        </div>

        <h4 style="margin:14px 0 8px;">▸ Stage-by-Stage Linking Expressions for Processes</h4>
        <div class="data-table-wrap">
          <table class="data-table teal-head">
            <thead><tr><th style="width:24%;">Process Stage</th><th>Ready-to-Use Linking Expressions &amp; Clause Frames</th></tr></thead>
            <tbody>
              <tr><td><strong>The First Stage</strong></td><td>First, / Firstly, / First off, / First of all, / In the first stage, / At/In the beginning, | The first stage is when ... | The process begins / starts / commences when ... | The process begins with + &lt;n./n.p.&gt;</td></tr>
              <tr><td><strong>Middle Stages (Adverbs)</strong></td><td>Next, / Then / After this/that, / Following this/that, / Afterwards, | In the following stage, / In the stage that follows, / During the next/second/third stage,</td></tr>
              <tr><td><strong>Middle Stages (Complex)</strong></td><td>This is followed by + &lt;n./n.p.&gt; | When / After / Once &lt;stage A&gt;, &lt;stage B&gt; | &lt;stage A&gt;, after/following which &lt;stage B&gt; | &lt;stage A&gt;, which is followed by &lt;stage B as n./n.p.&gt;</td></tr>
              <tr><td><strong>The Last Stage</strong></td><td>Finally, / Ultimately, / Eventually, | The last/final stage is when ... | The process ends when ... | The process ends with + &lt;n./n.p.&gt;</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="lesson-section">
        <h3>${isId ? "3.6 Bahasa Peta & Denah (Map & Floor-Plan Language)" : "3.6 Map & Floor-Plan Language"}</h3>
        <div class="callout" style="margin-bottom:12px;">
          <strong>Core Sentence Frames for Map Locations:</strong><br/>
          <strong>Standard Position:</strong> ... lies / is situated / is located / is sited + to the right of / to the north of / around / below / inside / near ...<br/>
          <strong>Compass &amp; Distance:</strong> north, south, east, west, northeast, northwest, southeast, southwest | 10 miles from ... | 10 miles north of ...<br/>
          <strong>Coverage &amp; Connection:</strong> ... is covered with ... | ... is connected to ... via / through / by means of ...
        </div>

        <div class="data-table-wrap">
          <table class="data-table teal-head">
            <thead><tr><th style="width:50%;">Location &amp; Position Expressions</th><th>Direction &amp; Movement Expressions</th></tr></thead>
            <tbody>
              <tr><td>On the left/right (side) • At the top/bottom</td><td>Leads to (a road/path leading to a destination)</td></tr>
              <tr><td>In the centre / middle • On the corner of</td><td>Runs parallel to • Extends from ... to ...</td></tr>
              <tr><td>In the north/south/east/west • To the north/south/east/west of</td><td>Stretches along • Across from</td></tr>
              <tr><td>In the northeast / northwest / southeast / southwest</td><td>Around • Runs through</td></tr>
              <tr><td>Adjacent to (next to) • Beside (by, near) • Close to / in the vicinity of</td><td>Connected by • Intersecting with</td></tr>
              <tr><td>Opposite (facing) • Between • In front of • Behind • Along / off</td><td>At the edge of • At the end of • Surrounding • Alongside</td></tr>
            </tbody>
          </table>
        </div>

        <h4 style="margin:14px 0 8px;">▸ Essential Spatial &amp; Floor-Plan Prepositions Glossary</h4>
        <div class="data-table-wrap">
          <table class="data-table purple-head">
            <thead><tr><th style="width:24%;">Spatial Term</th><th>${isId ? "Makna Tepat untuk Peta & Denah" : "Precise Meaning for Maps & Floor Plans"}</th></tr></thead>
            <tbody>
              <tr><td><strong>Runs parallel to</strong></td><td>Two rooms, hallways, roads, or features situated side by side, extending in the same direction without intersecting.</td></tr>
              <tr><td><strong>Extends from ... to ...</strong></td><td>A space, road, or feature that spans continuously from one point in a building or town to another.</td></tr>
              <tr><td><strong>Stretches along</strong></td><td>Something that follows a particular line, boundary, or area, covering a length of space.</td></tr>
              <tr><td><strong>Intersecting with</strong></td><td>Two or more paths, corridors, streets, or spaces that cross each other.</td></tr>
              <tr><td><strong>Runs through</strong></td><td>A feature (e.g. river, corridor, railway) that passes across or continues through a space or building.</td></tr>
              <tr><td><strong>Connected by</strong></td><td>Two rooms, areas, or zones linked together by a hallway, bridge, doorway, or path.</td></tr>
              <tr><td><strong>Surrounding</strong></td><td>Areas, gardens, or rooms positioned all around a central space or landmark.</td></tr>
              <tr><td><strong>Alongside</strong></td><td>Positioned directly next to or beside another room, hallway, road, or feature.</td></tr>
              <tr><td><strong>At the edge of</strong></td><td>Located on the outer boundary or perimeter of an area, park, or building.</td></tr>
              <tr><td><strong>At the end of</strong></td><td>Located at the farthest point of a hallway, road, path, or open space.</td></tr>
            </tbody>
          </table>
        </div>

        <h4 style="margin:14px 0 8px;">▸ Useful Vocabulary for Describing Maps &amp; Physical Changes</h4>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th style="width:20%;">Category</th><th style="width:28%;">Key Term</th><th>Definition / Usage</th></tr></thead>
            <tbody>
              <tr><td>Zones &amp; Land Use</td><td><strong>Residential / Industrial / Commercial area</strong></td><td>Residential: houses &amp; schools; Industrial: factories &amp; plants; Commercial: shops, offices &amp; businesses.</td></tr>
              <tr><td>Zones &amp; Land Use</td><td><strong>Woodland / Park / Recreation</strong></td><td>Woodland: area with many trees; Park: green space; Recreation: relaxing/sporting activities.</td></tr>
              <tr><td>Buildings &amp; Facilities</td><td><strong>Hospital / Zoo / Museum / Post office / Fire station</strong></td><td>Essential civic landmarks frequently labelled in town-change maps.</td></tr>
              <tr><td>Buildings &amp; Facilities</td><td><strong>Airport / Skyscraper / Warehouse / Factory / Supermarket</strong></td><td>Large-scale infrastructure and commercial facilities.</td></tr>
              <tr><td>Transport &amp; Layout</td><td><strong>Parking lot (Car park) / Street / Intersection / River</strong></td><td>Core transport &amp; geographical reference points on maps.</td></tr>
              <tr><td>Change Verbs</td><td><strong>Construct / Develop / Expand</strong></td><td>Construct: build; Develop: create or build up; Expand: make or become larger.</td></tr>
              <tr><td>Change Verbs</td><td><strong>Convert / Change / Replace</strong></td><td>Convert: transform into something else; Change: modify; Replace: substitute one feature for another.</td></tr>
              <tr><td>Change Verbs</td><td><strong>Relocate / Remove / Demolish</strong></td><td>Relocate: move to a new site; Remove: take away; Demolish: destroy a building completely.</td></tr>
              <tr><td>Change Nouns</td><td><strong>Proximity (noun)</strong></td><td>Closeness or nearness in distance (e.g. <em>'in close proximity to the station'</em>).</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    `;
  },

  renderWT2(isId) {
    const essayTypes = [
      ["Opinion Essay", isId ? "Menyatakan dan mempertahankan opini yang jelas ('To what extent do you agree or disagree?')." : "Express and defend a clear opinion (e.g. 'To what extent do you agree or disagree?').", isId ? "Ambil posisi yang jelas dan konsisten sejak introduction hingga conclusion." : "Take a clear, consistent position from introduction to conclusion."],
      ["Discussion Essay", isId ? "Membahas dua pandangan yang berlawanan ('Discuss both views...')." : "Discuss two contrasting perspectives ('Discuss both views...').", isId ? "Kembangkan kedua sisi secara adil dan nyatakan opini Anda dengan jelas bila diminta." : "Develop both sides fairly and state your own opinion clearly when required."],
      ["Advantages & Disadvantages", isId ? "Mengevaluasi manfaat positif dan kekurangan negatif." : "Evaluate positive benefits alongside negative drawbacks.", isId ? "Berikan penilaian akhir yang eksplisit jika soal menanyakan apakah salah satu lebih besar." : "Make an explicit overall judgement if the question asks whether one outweighs the other."],
      ["Problem & Solution", isId ? "Menganalisis penyebab/masalah utama lalu mengusulkan solusi." : "Analyse underlying problems or causes and propose solutions.", isId ? "Hubungkan setiap masalah/penyebab langsung dengan solusi yang realistis dan relevan." : "Link each specific cause or problem directly to a realistic, matching solution."],
      ["Two-Part Question", isId ? "Menjawab dua pertanyaan langsung yang berbeda namun saling terkait." : "Answer two distinct but related direct questions.", isId ? "Alokasikan paragraf seimbang untuk kedua pertanyaan—jangan pernah mengabaikan pertanyaan kedua." : "Dedicate balanced, well-developed paragraphs to both questions—never neglect the second one."]
    ];

    const perspectives = [
      ["Individuals", isId ? "Bagaimana dampaknya terhadap kehidupan sehari-hari, peluang, kesehatan, atau kesejahteraan individu?" : "How does this affect people's daily lives, opportunities, health, or well-being?"],
      ["Society", isId ? "Apa dampak sosial yang lebih luas, kohesi sosial, atau ketimpangan yang muncul?" : "What are the broader social consequences, cohesion impacts, or inequalities?"],
      ["Economy", isId ? "Bagaimana pengaruhnya terhadap lapangan kerja, produktivitas, biaya rumah tangga, atau belanja pemerintah?" : "How does this affect employment, productivity, household costs, or government spending?"],
      ["Environment", isId ? "Apa konsekuensi lingkungan, emisi, atau dampak keberlanjutannya?" : "What are the environmental consequences, emissions, or sustainability effects?"],
      ["Government", isId ? "Tanggung jawab kebijakan, biaya pendanaan, atau tantangan implementasi apa yang terlibat?" : "What policy responsibilities, funding costs, or implementation challenges are involved?"],
      ["Future Generations", isId ? "Apa potensi dampak jangka panjang bagi generasi muda atau dekade mendatang?" : "What are the potential long-term effects on young people or future decades?"]
    ];

    const dos = [
      "1. Analyse the topic and exact question type carefully.",
      "2. Respond to ALL parts of the prompt fully.",
      "3. Spend the first 5 minutes planning your essay.",
      "4. In the introduction, paraphrase the task and state the aim of your essay in a clear thesis statement.",
      "5. Divide your essay into clear paragraphs (minimum 4: introduction, two body paragraphs, conclusion).",
      "6. Start each body paragraph with a focused topic sentence.",
      "7. Provide a clear reason and a relevant example for each main argument.",
      "8. Summarise the main points made in your essay in the conclusion.",
      "9. Where appropriate, state your opinion in formal style (e.g. 'It is my firm belief that...').",
      "10. Use formal vocabulary (e.g. keep → maintain; make sure → ensure).",
      "11. Use passive voice selectively to sound formal and objective (e.g. 'New policies should be implemented...').",
      "12. Avoid repetition through accurate synonyms (e.g. important = vital = essential = crucial).",
      "13. Use formal linking words naturally (e.g. despite, nevertheless, furthermore).",
      "14. Combine simple, compound, and complex sentences accurately.",
      "15. Proofread your work to catch avoidable grammar and spelling slips.",
      "16. Make sure you have written at least 250 words."
    ];

    const donts = [
      "1. DON'T use contractions (write 'I do not' instead of 'I don't').",
      "2. Avoid overly personal or chatty pronouns ('I', 'me', 'my') except when giving a required opinion.",
      "3. DON'T use emotive or exaggerated language (e.g. 'disgusting', 'fabulous').",
      "4. DON'T rely solely on personal anecdotes as examples.",
      "5. DON'T use colloquial or slang expressions (e.g. 'I had a great time', 'kids', 'stuff').",
      "6. Avoid overly basic, repetitive words (e.g. 'say', 'think', 'bad') and relying only on basic linkers ('and', 'but', 'also').",
      "7. DON'T repeat the exact same vocabulary throughout your essay.",
      "8. DON'T write only short, choppy simple sentences (e.g. 'Everyone thinks it is true. I disagree.').",
      "9. DON'T make sweeping overgeneralisations (e.g. 'everyone', 'always', 'never', 'all').",
      "10. DON'T copy the task prompt word for word in your introduction.",
      "11. DON'T forget to answer ALL parts of the task.",
      "12. DON'T write fewer than 250 words.",
      "13. DON'T forget to summarise and conclude your essay in the final paragraph.",
      "14. DON'T include examples or arguments unrelated to the topic.",
      "15. DON'T introduce brand-new arguments in the conclusion."
    ];

    return `
      <section class="lesson-section">
        <h3>${isId ? "4.1 Lima Tipe Esai Writing Task 2 & Strategi Inti" : "4.1 Task 2 Essay Types & Core Strategies"}</h3>
        <p>${isId
          ? "Writing Task 2 memiliki bobot <strong>dua kali lipat</strong> dari Task 1 dan menuntut esai akademik formal minimal <strong>250 kata</strong> dalam sekitar <strong>40 menit</strong>. Mengenali tipe esai memastikan Anda menjawab setiap bagian prompt secara tepat:"
          : "Writing Task 2 carries <strong>twice the weight</strong> of Task 1 and requires a formal academic essay of at least <strong>250 words</strong> in roughly <strong>40 minutes</strong>. Identifying the exact essay type ensures you answer every part of the prompt directly:"
        }</p>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width:22%;">Essay Type</th>
                <th style="width:38%;">${isId ? "Tujuan Utama" : "Main Objective"}</th>
                <th>${isId ? "Strategi Terpenting untuk Band 7+" : "Most Important Band 7+ Strategy"}</th>
              </tr>
            </thead>
            <tbody>
              ${essayTypes.map(([t, o, s]) => `<tr><td><strong>${t}</strong></td><td>${o}</td><td>${s}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section class="lesson-section">
        <h3>${isId ? "4.2 Mengembangkan Ide Kuat untuk Writing Task 2 (3 Kerangka Kerja)" : "4.2 Developing Strong Ideas for Writing Task 2 (3 Frameworks)"}</h3>
        <p>${isId
          ? "Untuk mencapai Band 7+, Anda tidak cukup hanya mendaftar banyak ide—rahasianya adalah mengembangkan <strong>dua ide utama yang kuat secara mendalam</strong> dengan penjelasan logis dan contoh konkret."
          : "To achieve Band 7 or higher, you must do more than list ideas—the secret is NOT to generate as many ideas as possible, but to develop <strong>two strong, clear ideas thoroughly</strong> with logical explanation and concrete examples."
        }</p>

        <h4 style="margin:12px 0 8px;">▸ Framework 1: The PEEL Paragraph Method</h4>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th style="width:20%;">Element</th><th style="width:45%;">${isId ? "Fungsi dalam Paragraf" : "Purpose in the Paragraph"}</th><th>${isId ? "Pertanyaan Pemandu" : "Guiding Question"}</th></tr></thead>
            <tbody>
              <tr><td><strong>P — Point</strong></td><td>${isId ? "Perkenalkan argumen utama secara jelas dalam topic sentence." : "Introduce your main argument clearly in a topic sentence."}</td><td>What is my main idea?</td></tr>
              <tr><td><strong>E — Explain</strong></td><td>${isId ? "Uraikan logika dan alasan di balik argumen Anda." : "Unpack the logic and reasoning behind your argument."}</td><td>Why is this true? How does it work?</td></tr>
              <tr><td><strong>E — Example</strong></td><td>${isId ? "Dukung penjelasan dengan contoh spesifik dan relevan." : "Support your explanation with a specific, relevant example."}</td><td>Can I illustrate this idea concretely?</td></tr>
              <tr><td><strong>L — Link</strong></td><td>${isId ? "Hubungkan kembali paragraf ke prompt atau tesis utama Anda." : "Connect the paragraph back to the prompt or your overall thesis."}</td><td>How does this support my position?</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout crimson" style="margin:12px 0 18px;">
          <strong>Worked PEEL Example — Prompt: "Some people believe that university education should be free for everyone. To what extent do you agree or disagree?"</strong><br/>
          <strong>Point:</strong> Free university education can improve access to higher education for students from disadvantaged backgrounds.<br/>
          <strong>Explain:</strong> Tuition fees can prevent academically capable students from attending university, particularly when their families cannot afford the costs. Removing these fees would reduce financial barriers and allow more students to pursue higher education based on their academic abilities rather than their financial circumstances.<br/>
          <strong>Example:</strong> For example, a student from a low-income family who cannot afford university tuition may be able to enrol in a degree programme if tuition fees are covered by the government.<br/>
          <strong>Link:</strong> Therefore, providing free university education could promote greater equality of educational opportunities.
        </div>

        <h4 style="margin:12px 0 8px;">▸ Framework 2: The "Why, How, and So What?" Technique</h4>
        <p>${isId
          ? "Jika Anda buntu memperluas ide utama menjadi paragraf utuh, ajukan tiga pertanyaan berurutan: <strong>Why?</strong> (Mengapa ini terjadi/valid?), <strong>How?</strong> (Bagaimana mekanismenya di praktik?), dan <strong>So what?</strong> (Apa dampak atau manfaat lebih luasnya?)."
          : "If you ever get stuck extending a main idea into a full paragraph, interrogate your own point with three sequential questions: <strong>Why?</strong> (Why is this valid?), <strong>How?</strong> (What is the mechanism?), and <strong>So what?</strong> (What are the broader consequences or benefits?)."
        }</p>
        <div class="callout teal" style="margin:10px 0 18px;">
          <strong>Worked 'Why, How, So What?' Example — Prompt: "Some people believe that working from home is more beneficial than working in an office. To what extent do you agree or disagree?"</strong><br/>
          <strong>Main Idea:</strong> Working from home can improve employee productivity.<br/>
          <strong>Why?</strong> Employees may experience fewer interruptions than in a busy office.<br/>
          <strong>How?</strong> They can organise their working environment according to their personal preferences and concentrate on tasks that require sustained attention.<br/>
          <strong>So what?</strong> This may improve overall work efficiency and enable employees to complete complex tasks more effectively.
        </div>

        <h4 style="margin:12px 0 8px;">▸ Framework 3: Brainstorming Ideas Using Different Perspectives</h4>
        <div class="data-table-wrap">
          <table class="data-table purple-head">
            <thead><tr><th style="width:24%;">Perspective</th><th>${isId ? "Pertanyaan Brainstorming" : "Brainstorming Questions to Consider"}</th></tr></thead>
            <tbody>
              ${perspectives.map(([p, q]) => `<tr><td><strong>${p}</strong></td><td>${q}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
        <div class="callout" style="margin-top:12px;">
          <strong>Worked Multi-Perspective Example — Prompt: "Some people believe that governments should invest more money in public transportation than in building new roads. To what extent do you agree or disagree?"</strong><br/>
          <strong>Economic Perspective:</strong> Better public transportation can reduce commuting costs and improve workforce mobility.<br/>
          <strong>Environmental Perspective:</strong> Efficient public transport may reduce private vehicle use and transport-related carbon emissions.<br/>
          <strong>Social Perspective:</strong> Affordable public transportation improves everyday mobility for people who cannot afford private vehicles.<br/>
          <strong>Government Perspective:</strong> Expanding public transport networks may require substantial initial investment and ongoing maintenance.<br/>
          <strong>${isId ? "Aturan Kunci:" : "Key Rule:"}</strong> ${isId ? "Anda TIDAK perlu memasukkan semua perspektif—pilih dua argumen terkuat yang langsung menjawab pertanyaan." : "You do NOT need to include every perspective. Select only the two strongest arguments that directly answer the question."}
        </div>
      </section>

      <section class="lesson-section">
        <h3>${isId ? "4.3 Do's (16) & Don'ts (15) dalam Writing Task 2" : "4.3 Do's and Don'ts in Writing Task 2"}</h3>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width:50%; background:#0d9488;">✓ TASK 2 DO's (16 Essential Habits)</th>
                <th style="width:50%; background:#b91c1c;">✗ TASK 2 DON'Ts (15 Traps to Avoid)</th>
              </tr>
            </thead>
            <tbody>
              ${dos.map((d, i) => `<tr><td>${d}</td><td>${donts[i] || ""}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  },

  renderWT3(isId) {
    return `
      <section class="lesson-section">
        <h3>${isId ? "8.1 Enam Prinsip Inti Penulisan Akademik (Six Core Principles)" : "8.1 Six Core Principles of Academic Writing"}</h3>

        <h4 style="margin:10px 0 6px;">▸ 1. Use an Appropriate Academic Writing Style</h4>
        <p>${isId
          ? "IELTS Academic Writing menuntut nada formal atau netral. Hindari bahasa gaul/informal (<em>kids, stuff, gonna, a lot of</em>), tulis kalimat utuh (bukan fragmen), hindari kontraksi (<em>don't, can't, won't</em>), dan jaga Task 1 tetap objektif."
          : "IELTS Academic Writing requires a formal or neutral tone. Avoid slang and informal expressions (<em>kids, stuff, gonna, a lot of</em>), write complete sentences rather than fragments, avoid contractions (<em>don't, can't, won't</em>), and keep Task 1 strictly objective."
        }</p>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th style="width:50%; background:#b91c1c;">✗ Weak / Informal / Wordy</th><th style="width:50%; background:#0d9488;">✓ Strong Academic IELTS Style</th></tr></thead>
            <tbody>
              <tr><td><em>A lot of kids don't like studying online.</em></td><td>Many students prefer traditional classroom learning to online education.</td></tr>
              <tr><td><em>This graph is really interesting because sales went up a lot.</em></td><td>The graph illustrates a substantial increase in sales over the period.</td></tr>
            </tbody>
          </table>
        </div>

        <h4 style="margin:16px 0 6px;">▸ 2. Organise Your Writing into Clear Paragraphs</h4>
        <div class="data-table-wrap">
          <table class="data-table teal-head">
            <thead><tr><th style="width:16%;">Paragraph</th><th style="width:42%;">Task 1 Recommended Structure</th><th>Task 2 Recommended Structure</th></tr></thead>
            <tbody>
              <tr><td><strong>Paragraph 1</strong></td><td>Introduction: Paraphrase what the visual shows.</td><td>Introduction: Introduce the topic and establish your position where required.</td></tr>
              <tr><td><strong>Paragraph 2</strong></td><td>Overview: Summarise the main trends or overall features.</td><td>Body Paragraph 1: Develop your first main idea (reason + explanation + example).</td></tr>
              <tr><td><strong>Paragraph 3</strong></td><td>Body Paragraph 1: Present important details and comparisons.</td><td>Body Paragraph 2: Develop your second main idea (or opposing view + evaluation).</td></tr>
              <tr><td><strong>Paragraph 4</strong></td><td>Body Paragraph 2: Present remaining significant information.</td><td>Conclusion: Summarise your key arguments and restate your position cleanly.</td></tr>
            </tbody>
          </table>
        </div>

        <h4 style="margin:16px 0 6px;">▸ 3. Use Linking Words Naturally</h4>
        <div class="data-table-wrap">
          <table class="data-table purple-head">
            <thead><tr><th style="width:28%;">Logical Purpose</th><th>Useful Academic Expressions</th></tr></thead>
            <tbody>
              <tr><td><strong>Addition</strong></td><td>Furthermore, Moreover, In addition</td></tr>
              <tr><td><strong>Contrast</strong></td><td>However, Nevertheless, In contrast</td></tr>
              <tr><td><strong>Comparison</strong></td><td>Similarly, Likewise, Whereas</td></tr>
              <tr><td><strong>Cause and Effect</strong></td><td>Therefore, Consequently, As a result</td></tr>
              <tr><td><strong>Examples</strong></td><td>For example, For instance</td></tr>
              <tr><td><strong>Concession</strong></td><td>Although, Even though, Despite</td></tr>
              <tr><td><strong>Conclusion / Summary</strong></td><td>Overall, In conclusion</td></tr>
            </tbody>
          </table>
        </div>
        <div class="data-table-wrap" style="margin-top:10px;">
          <table class="data-table">
            <thead><tr><th style="width:50%; background:#b91c1c;">✗ Weak / Overused Linkers</th><th style="width:50%; background:#0d9488;">✓ Natural Academic Cohesion</th></tr></thead>
            <tbody>
              <tr><td><em>Furthermore, online education is flexible. Moreover, it is affordable. In addition, students can study anywhere.</em></td><td>Online education offers greater flexibility and affordability, allowing students to study from different locations.</td></tr>
            </tbody>
          </table>
        </div>

        <h4 style="margin:16px 0 6px;">▸ 4. Demonstrate Grammatical Range and Accuracy</h4>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th style="width:24%;">Sentence Type</th><th>Model Example</th></tr></thead>
            <tbody>
              <tr><td><strong>Simple Sentence</strong></td><td>The number of international students increased.</td></tr>
              <tr><td><strong>Compound Sentence</strong></td><td>The number of international students increased, but domestic enrolment remained stable.</td></tr>
              <tr><td><strong>Complex Sentence</strong></td><td>Although international student enrolment increased significantly, the number of domestic students remained relatively stable.</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout" style="margin-top:10px;">
          <strong>Six High-Value Grammatical Structures to Practise:</strong><br/>
          • <strong>Relative clauses:</strong> which, that, who &nbsp;|&nbsp; • <strong>Conditional sentences:</strong> if, unless &nbsp;|&nbsp; • <strong>Concession clauses:</strong> although, even though, whereas<br/>
          • <strong>Passive voice:</strong> was constructed, has been implemented &nbsp;|&nbsp; • <strong>Comparative structures:</strong> higher than, twice as many as &nbsp;|&nbsp; • <strong>Appropriate tense variations</strong>
        </div>

        <h4 style="margin:16px 0 6px;">▸ 5. Use Vocabulary Precisely</h4>
        <ul style="margin:4px 0 10px 18px; display:flex; flex-direction:column; gap:5px;">
          <li>${isId ? "Hindari pengulangan kata yang tidak perlu, dan pilih sinonim hanya jika benar-benar mempertahankan makna aslinya." : "Avoid unnecessary repetition, and choose synonyms only when they truly preserve the original meaning."}</li>
          <li>${isId ? "Hindari kata langka jika tidak yakin register atau grammar-nya; selalu cek bentuk kata, ejaan, dan preposisinya." : "Avoid uncommon words if you are unsure of their register or grammar, and always check word forms, spelling, and prepositions."}</li>
          <li><strong>High-Utility Academic Collocations:</strong> <em>play a significant role • have a considerable impact • pose a serious challenge • address an important issue • experience substantial growth • contribute to economic development</em>.</li>
        </ul>

        <h4 style="margin:16px 0 6px;">▸ 6. Avoid Unsupported Information</h4>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th style="width:22%;">Task</th><th>${isId ? "Disiplin Bukti & Informasi" : "Evidence & Information Discipline"}</th></tr></thead>
            <tbody>
              <tr><td><strong>Writing Task 1</strong></td><td>${isId ? "Laporkan HANYA informasi yang didukung langsung oleh visual. Jangan pernah mengarang angka, penyebab tersembunyi, atau penjelasan luar." : "Report ONLY information directly supported by the visual. Never invent figures, hidden causes, or outside explanations for changes."}</td></tr>
              <tr><td><strong>Writing Task 2</strong></td><td>${isId ? "Kembangkan argumen dengan penalaran logis dan contoh realistis. Contoh hipotetis boleh, namun jangan pernah mengarang statistik atau hasil riset palsu." : "Develop arguments using logical reasoning and realistic, relevant examples. Hypothetical examples are acceptable, but never fabricate fake statistics or research findings as established facts."}</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="lesson-section">
        <h3>${isId ? "8.2 Lima Aturan Emas IELTS Writing (The Five Golden Rules)" : "8.2 The Five Golden Rules of IELTS Writing"}</h3>
        <div class="callout" style="border-left-color:#7c3aed;">
          <strong style="color:#7c3aed;">FIVE GOLDEN RULES TO CARRY INTO THE EXAM ROOM</strong>
          <ol style="margin:8px 0 0 18px; display:flex; flex-direction:column; gap:6px;">
            <li><strong>Clarity over complexity:</strong> ${isId ? "Menulislah dengan jelas dan langsung daripada memaksakan gaya yang terdengar rumit secara artifisial." : "Write clearly and directly rather than trying to sound artificially sophisticated."}</li>
            <li><strong>Accuracy over variety:</strong> ${isId ? "Gunakan kosakata dan struktur grammar yang benar-benar Anda kuasai dengan akurat." : "Use vocabulary and grammatical structures you can control reliably."}</li>
            <li><strong>Relevance over length:</strong> ${isId ? "Fokus menjawab seluruh bagian pertanyaan daripada menulis terlalu panjang tanpa fokus." : "Focus on answering every part of the question rather than writing unnecessarily long responses."}</li>
            <li><strong>Logical organisation over excessive linking words:</strong> ${isId ? "Biarkan ide mengalir alami antar-kalimat tanpa menjejali kata penghubung secara berlebihan." : "Let your ideas flow naturally from sentence to sentence."}</li>
            <li><strong>Quality over quantity:</strong> ${isId ? "Jawaban yang terstruktur rapi dan akurat selalu meraih skor lebih tinggi dibanding tulisan panjang yang berantakan." : "A well-developed, accurate response always outscores a lengthy but poorly organised one."}</li>
          </ol>
        </div>
      </section>
    `;
  }
};
