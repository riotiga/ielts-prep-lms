// Renders Chapters 1–5 from the IELTS Writing Student Module (without Preface/References)
window.ChaptersRenderer = {
  renderLessonChapter(chapterId) {
    switch (chapterId) {
      case "ch1": return this.renderCh1();
      case "ch2": return this.renderCh3(); // Swapped: Assessment Criteria is now Chapter 2
      case "ch3": return this.renderCh2(); // Swapped: Understanding Prompts is now Chapter 3
      case "ch4": return this.renderCh4();
      case "ch5": return this.renderCh5();
      default: return "<p>Chapter not found.</p>";
    }
  },

  renderCh1() {
    return `
      <section class="lesson-section">
        <h3>1.1 Academic vs. General Training IELTS</h3>
        <p>There are two versions of the IELTS test: <strong>Academic</strong> and <strong>General Training</strong>. Both versions consist of four separate sections that assess the four core English language skills—Listening, Reading, Writing, and Speaking—and both use the same 9-band scoring scale.</p>
        <ul>
          <li><strong>IELTS Academic:</strong> Measures the English language proficiency required for an academic, higher-learning environment. Writing topics are of general interest and are suitable for learners entering undergraduate or postgraduate study, or seeking professional registration.</li>
          <li><strong>IELTS General Training:</strong> Measures English language proficiency in practical, everyday social and workplace contexts. Writing topics are of general interest and are suitable for learners preparing to migrate to or work in English-speaking countries.</li>
        </ul>
      </section>

      <section class="lesson-section">
        <h3>1.2 Test Format, Timing, and Scoring</h3>
        <p>Both Academic and General Training Writing tests consist of two mandatory tasks—<strong>Task 1</strong> and <strong>Task 2</strong>—which you must complete within a total time limit of <strong>60 minutes</strong>. In the paper-based IELTS test, you write your responses by hand; in the computer-delivered IELTS test, you type your responses on screen.</p>
        <p>Examiners award a band score for each of four equally weighted assessment criteria: Task Achievement (Task 1) or Task Response (Task 2), Coherence and Cohesion, Lexical Resource, and Grammatical Range and Accuracy. Because <strong>Task 2 carries twice the weight of Task 1</strong> in your final Writing band score, effective time management is essential.</p>
        <div class="data-table-wrap">
          <table class="data-table crimson-head">
            <thead>
              <tr><th>Task</th><th>Suggested Time</th><th>Minimum Length</th><th>Score Weight</th><th>Primary Output</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Task 1</strong></td>
                <td>20 minutes</td>
                <td>150 words</td>
                <td>1/3 of Writing score</td>
                <td>Visual summary (Academic) or Letter (General Training)</td>
              </tr>
              <tr>
                <td><strong>Task 2</strong></td>
                <td>40 minutes</td>
                <td>250 words</td>
                <td>2/3 of Writing score</td>
                <td>Structured essay responding to a point of view, argument, or problem</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="callout">
          <strong>Study Tip — Practise Under Realistic Timed Conditions:</strong> Completing both tasks within 60 minutes is one of the biggest challenges in IELTS Writing. If you take the computer-delivered IELTS test, you will have an on-screen timer and an automatic word count tool beneath your writing area—just like the Practice Studio in Chapter 6 of this LMS.
        </div>
      </section>

      <section class="lesson-section">
        <h3>1.3 Sample Computer-Delivered IELTS Writing Screens</h3>
        <p>Below are authentic screenshots of the computer-delivered IELTS Writing test interface, showing the candidate instruction screen, the split-screen Task 1 workspace, and the Task 2 essay screen.</p>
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
        <h3>1.4 Academic vs. General Training Task Types</h3>
        <h4>▸ Academic Writing — Task Types</h4>
        <div class="data-table-wrap">
          <table class="data-table crimson-head">
            <thead><tr><th>Task 1 (Visual Report)</th><th>Task 2 (Academic Essay)</th></tr></thead>
            <tbody>
              <tr>
                <td>
                  You are asked to describe visual information (a graph, table, chart, or diagram) in your own words. You are assessed on your ability to:
                  <ul>
                    <li>organise, present, and compare data;</li>
                    <li>describe the stages of a process or procedure;</li>
                    <li>describe an object, event, or sequence of events;</li>
                    <li>explain how something works.</li>
                  </ul>
                  <em>Register: Academic or semi-formal/neutral style.</em>
                </td>
                <td>
                  You are presented with a point of view, argument, or problem and asked to write an essay. You are assessed on your ability to:
                  <ul>
                    <li>present a solution to a problem;</li>
                    <li>present and justify an opinion;</li>
                    <li>compare and contrast evidence, opinions, and implications;</li>
                    <li>evaluate and challenge ideas, evidence, or an argument.</li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h4>▸ General Training Writing — Task Types</h4>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>Task 1 (Letter Writing)</th><th>Task 2 (Discursive Essay)</th></tr></thead>
            <tbody>
              <tr>
                <td>
                  You are presented with a real-life situation and asked to write a letter requesting information or explaining the situation (personal, semi-formal, or formal depending on recipient). Assessed on ability to:
                  <ul>
                    <li>elicit and provide general factual information;</li>
                    <li>express needs, wants, likes, and dislikes;</li>
                    <li>express opinions (such as views or complaints).</li>
                  </ul>
                </td>
                <td>
                  You are asked to write an essay in response to a point of view, argument, or problem (may be slightly more personal than Academic Task 2). Assessed on ability to:
                  <ul>
                    <li>provide general factual information;</li>
                    <li>outline a problem and present a solution;</li>
                    <li>present and justify an opinion;</li>
                    <li>evaluate and challenge ideas, evidence, or an argument.</li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    `;
  },

  renderCh2() {
    return `
      <section class="lesson-section">
        <h3>3.1 Understanding Task 1 Prompts</h3>
        <p>In Academic Writing Task 1, careful prompt analysis is the foundation of a high Task Achievement score. Before writing a single sentence, examine the visual to identify its categories, units, timeframes or stages, and overall main features. Think about each guided question before clicking <em>Show Analysis</em>.</p>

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
            <summary>Q1: How many—and which—categories of information are presented in the chart?</summary>
            <div class="qa-body">The chart presents four main categories: (1) men and (2) women enrolled in (3) full-time and (4) part-time further education, compared across three academic periods (1970/71, 1980/81, and 1990/91). Remember that bar charts are only one type of Academic Task 1 prompt—you may also encounter line graphs, pie charts, tables, process diagrams, or maps.</div>
          </details>
          <details class="qa-item">
            <summary>Q2: In your own words, how would you summarise the main trends shown in the chart?</summary>
            <div class="qa-body">Every Academic Task 1 response must include a clear overview. For this chart, far more people studied part-time than full-time across all periods. While full-time numbers increased for both men and women, part-time numbers declined overall for men but rose steadily for women.</div>
          </details>
          <details class="qa-item">
            <summary>Q3: How important is it to refer to the specific data and figures in the chart?</summary>
            <div class="qa-body">Very important. You must support your descriptions of trends and comparisons with accurate figures from the chart. Leaving out numerical data prevents the reader from seeing a clear picture and limits your Task Achievement score (as covered in Chapter 2).</div>
          </details>
          <details class="qa-item">
            <summary>Q4: How could you structure your response effectively for this prompt?</summary>
            <div class="qa-body">An effective structure is: (1) an introduction paraphrasing what the chart shows, (2) an overview summarising the key trends, (3) a body paragraph comparing full-time education trends for men and women, and (4) a body paragraph comparing part-time education trends for men and women.</div>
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
            <summary>Q1: What type of diagram is presented, and what are you expected to do?</summary>
            <div class="qa-body">The visual shows two linked industrial processes: how cement is manufactured and how cement is subsequently used to produce concrete. You must describe both diagrams, following each process logically from its starting point to its final output.</div>
          </details>
          <details class="qa-item">
            <summary>Q2: How many steps are involved in making cement and concrete?</summary>
            <div class="qa-body">Cement production involves four main stages: crushing limestone and clay, mixing the resulting powder, heating it in a rotating heater, and grinding the mixture before bagging it as cement. Concrete production consists of two main steps: combining four raw materials in fixed proportions and mixing them inside a concrete mixer.</div>
          </details>
          <details class="qa-item">
            <summary>Q3: Do you need to include every stage shown in the diagrams?</summary>
            <div class="qa-body">Yes—cover the full process from start to finish. Related steps can be combined naturally into complex sentences, as long as no vital stage (such as heat applied in the rotating heater) is omitted.</div>
          </details>
          <details class="qa-item">
            <summary>Q4: Should you include the percentages when describing concrete production?</summary>
            <div class="qa-body">Yes. Including the exact proportions (15% cement, 10% water, 25% sand, and 50% gravel) provides essential supporting data and demonstrates accurate reporting of the diagram.</div>
          </details>
        </div>
      </section>

      <section class="lesson-section">
        <h3>3.2 Understanding Task 2 Prompts</h3>
        <p>In Writing Task 2, failing to answer every part of the prompt is one of the fastest ways to lose marks in Task Response. Always separate the prompt into two elements: the <strong>premise</strong> (background statement) and the <strong>specific instruction question(s)</strong>.</p>

        <div class="prompt-box purple">
          <div class="prompt-badge" style="color:#5b35b5;">Writing Task 2 • Sample Prompt 1 (Advantages / Disadvantages)</div>
          <p><strong>International tourism has brought enormous benefit to many places. At the same time, there is concern about its impact on local inhabitants and the environment.</strong></p>
          <p><strong>Do the disadvantages of international tourism outweigh the advantages?</strong></p>
          <p style="font-size:0.84rem; color:#d71920;">Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.</p>
        </div>
        <div class="qa-accordion">
          <details class="qa-item">
            <summary>Q1: The first paragraph introduces the premise. How many parts can you identify in it?</summary>
            <div class="qa-body">The premise contains two main ideas: (1) the benefits of international tourism to many destinations, and (2) concerns about its impact on both (A) local inhabitants and (B) the environment. You must address all parts—not just the environment or just local people.</div>
          </details>
          <details class="qa-item">
            <summary>Q2: Does a high-scoring response need to discuss both advantages and disadvantages?</summary>
            <div class="qa-body">Yes. Because the question asks whether the disadvantages outweigh the advantages, a thorough response must examine both positive and negative impacts before reaching a clear judgement.</div>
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
            <summary>Q1: How many problems are mentioned in the premise?</summary>
            <div class="qa-body">Two distinct growing problems: (1) traffic congestion and (2) pollution. Make sure your essay addresses both rather than focusing on only one.</div>
          </details>
          <details class="qa-item">
            <summary>Q2: This prompt asks two questions. What does each question require you to do?</summary>
            <div class="qa-body">First, state clearly how strongly you agree or disagree that higher petrol prices solve traffic and pollution. Second, propose alternative measures that could effectively tackle these problems.</div>
          </details>
          <details class="qa-item">
            <summary>Q3: The second question asks for 'measures'. How many measures should you present?</summary>
            <div class="qa-body">Pay close attention to plural nouns in IELTS prompts. Because 'measures' is plural, present <strong>at least two distinct measures</strong> (such as investing in public transport and subsidising electric vehicles). The same rule applies to 'solutions', 'reasons', 'causes', or 'effects'.</div>
          </details>
        </div>
      </section>
    `;
  },

  renderCh3() {
    return `
      <section class="lesson-section">
        <h3>2.1 Overview of the Four Assessment Criteria</h3>
        <p>IELTS Writing is assessed using detailed performance descriptors covering Bands 0 to 9 across four equally weighted criteria (<strong>25% each</strong>):</p>
        <div class="data-table-wrap">
          <table class="data-table teal-head">
            <thead><tr><th>Weight</th><th>Task 1 Assessment Criteria</th><th>Task 2 Assessment Criteria</th></tr></thead>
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
        <h3>2.2 Detailed Breakdown of the Four Criteria</h3>
        <h4>▸ Task Achievement (TA) — Task 1</h4>
        <p>Measures how appropriately, accurately, and relevantly your response fulfils the task requirements in at least 150 words. Academic Task 1 is strictly factual (never speculate about causes outside the visual).</p>
        <ul>
          <li>Selecting the key features of the information and providing sufficient data to illustrate them;</li>
          <li>Reporting information, figures, and trends accurately;</li>
          <li>Comparing and contrasting data rather than mechanically listing every figure;</li>
          <li>Presenting the response in an appropriate report (or letter) format.</li>
        </ul>

        <h4>▸ Task Response (TR) — Task 2 (Section 2.3)</h4>
        <p>In Task 2 (at least 250 words), you must formulate and develop a clear position supported with logical explanations and relevant examples:</p>
        <ul>
          <li>How fully you address all parts of the prompt;</li>
          <li>How thoroughly your main ideas are extended and supported;</li>
          <li>How relevant your ideas and examples are to the task;</li>
          <li>How clearly you introduce the topic, establish your position, and draw conclusions.</li>
        </ul>

        <h4>▸ Coherence and Cohesion (CC) — Tasks 1 &amp; 2</h4>
        <ul>
          <li>Logical organisation of information and clear progression of your argument;</li>
          <li>Appropriate paragraphing for topic organisation and visual presentation;</li>
          <li>Flexible use of referencing and substitution (definite articles, pronouns) and natural discourse markers.</li>
        </ul>

        <h4>▸ Lexical Resource (LR) — Tasks 1 &amp; 2</h4>
        <ul>
          <li>Range of general vocabulary (effective synonyms) and topic-specific vocabulary/tone;</li>
          <li>Precision in word choice, accurate control of collocations, and natural phrasing;</li>
          <li>Frequency and communicative impact of errors in spelling and word formation.</li>
        </ul>

        <h4>▸ Grammatical Range and Accuracy (GRA) — Tasks 1 &amp; 2</h4>
        <ul>
          <li>Range and appropriateness of simple, compound, and complex sentence structures;</li>
          <li>Accuracy of those structures, frequency/impact of errors, and accurate punctuation.</li>
        </ul>
      </section>

      <section class="lesson-section">
        <h3>2.4 Official IELTS Writing Band Descriptors (Updated May 2023)</h3>
        <p>Explore the official scoring criteria below. <strong>Bolded text</strong> indicates negative features that will limit a rating.</p>
        <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
          <button type="button" class="step-tab active" data-bd-task="task1">Writing Task 1</button>
          <button type="button" class="step-tab" data-bd-task="task2">Writing Task 2</button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-toggle-all-bands" style="margin-left:auto;">Show Full Bands 1–9</button>
        </div>
        <div id="band-descriptors-table-host"></div>
      </section>
    `;
  },

  renderBandTable(taskKey = "task1", showAll = false) {
    const rows = window.IELTS_BAND_DESCRIPTORS[taskKey] || [];
    const filtered = showAll ? rows : rows.filter((r) => r.band >= 7);
    const c1Title = taskKey === "task1" ? "Task Achievement" : "Task Response";
    const fmt = (txt) => txt.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    return `
      <div class="data-table-wrap">
        <table class="data-table crimson-head">
          <thead>
            <tr>
              <th style="width:62px;">Band</th>
              <th>${c1Title}</th>
              <th>Coherence &amp; Cohesion</th>
              <th>Lexical Resource</th>
              <th>Grammatical Range &amp; Accuracy</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map((r) => `
              <tr>
                <td><span class="band-pill ${r.band >= 7 ? "band-high" : r.band >= 5 ? "band-mid" : "band-low"}">${r.band}</span></td>
                <td>${fmt(r.c1)}</td>
                <td>${fmt(r.cc)}</td>
                <td>${fmt(r.lr)}</td>
                <td>${fmt(r.gra)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  },

  renderCh4() {
    const pitfalls = [
      { n: "4.1", title: "Under-Length Responses", cap: "Limits Dev (Bands 3–6)", desc: "Minimum 150 words (Task 1) and 250 words (Task 2). Short scripts contain fewer developed ideas and less language for examiners to assess. Conversely, avoid typing excessively long essays that increase error risk and reduce proofreading time." },
      { n: "4.2", title: "Missing Key Features / Bullet Points", cap: "TA Capped at Band 4", desc: "In Academic Task 1, selecting too few key features limits TA to Band 4. In General Training Task 1, missing any letter bullet point directly penalises your TA score." },
      { n: "4.3", title: "Inappropriate Format", cap: "Band 4 / Band 5 Cap", desc: "Write in continuous prose (structured report/letter or full essay). Do NOT use bullet points, numbered lists, or sub-headings: inappropriate throughout caps at Band 4; in places caps at Band 5." },
      { n: "4.4", title: "Insufficient Overview (Academic Task 1)", cap: "TA Capped at Band 5", desc: "You must include an overview summarising the most important overall trends, changes, or stages without listing detailed figures. Place it right after your introduction for maximum clarity." },
      { n: "4.5", title: "Insufficient Data (Task 1)", cap: "TA Capped at Band 5", desc: "Always support key features with accurate figures, percentages, dates, or measurements from the visual. Describing trends without supporting data cannot exceed Band 5." },
      { n: "4.6", title: "Irrelevance", cap: "Limits TA / TR", desc: "Every idea and example in Task 2 must directly answer the prompt. In Academic Task 1, never speculate about real-world reasons why a figure rose or fell—stick strictly to the visual." },
      { n: "4.7", title: "Mechanical Recounting of Details", cap: "TA Penalised at Band 5", desc: "Avoid listing figures robotically year by year ('In 1980... In 1981... In 1982...'). Group similar periods, highlight peaks and lows, and compare key categories." },
      { n: "4.8", title: "Tangential, Off-Topic, or Misunderstood", cap: "Band 1–4 Cap", desc: "Tangential Task 2 caps TR at Band 4; completely off-topic or pre-memorised responses get Band 1; misunderstanding a Task 1 visual caps TA at Band 3." },
      { n: "4.9", title: "Incompletely Addressed Prompt (Task 2)", cap: "TR Capped at Band 5", desc: "Count every part of the prompt. For 'Discuss both views and give your own opinion', all three parts (View 1, View 2, your opinion) are mandatory—omitting one caps TR at Band 5." },
      { n: "4.10", title: "Inadequate or Missing Paragraphing", cap: "CC Capped at Band 5 (T2)", desc: "Missing/inadequate paragraphing caps Task 2 CC at Band 5 (and limits Task 1 to Band 7). Always press 'Enter' twice between paragraphs so your structure is unmistakably clear." },
      { n: "4.11", title: "Spelling Errors and Typos", cap: "Pulls Down LR", desc: "In the computer-delivered test, typing mistakes count as spelling errors. Noticeable errors drop LR to Band 5; errors impeding meaning drop LR to Band 4." }
    ];

    return `
      <section class="lesson-section">
        <h3>The 11 Band-Limiting Pitfalls (Atypical Scripts)</h3>
        <p>In IELTS assessment, <em>atypical scripts</em> contain negative features that cap your band score even if other parts of your writing are strong. Master all 11 pitfalls below to protect your score on test day.</p>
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
        <h3>Deep Dive (4.4): Writing a Band 7 Overview for a Process Diagram</h3>
        <div class="prompt-box">
          <div class="prompt-badge">Example Prompt • Process Diagram</div>
          <p><strong>The diagram below shows the process by which bricks are manufactured in the building industry.</strong> Summarise the information by selecting and reporting the main features and make comparisons where relevant.</p>
        </div>
        <div class="figure-box">
          <img src="assets/image6.png" alt="The brick manufacturing process" />
          <div class="figure-caption">Figure 4.1: The brick manufacturing process</div>
        </div>
        <div class="callout">
          <strong>Sample Overview (Band 7):</strong><br/>
          <em>"Overall, brick manufacturing is a linear process that involves several main stages, starting with digging clay from the ground and ending with packaging and delivering the finished bricks. In between, the raw material is mixed and shaped into bricks, which then go through drying, heating, and cooling before being packed for transport."</em><br/><br/>
          <strong>Why it works:</strong> It clearly identifies the nature of the process (linear), states exact starting and ending points, and groups the middle stages logically without prematurely listing temperatures or durations.
        </div>
      </section>
    `;
  },

  renderCh5() {
    return `
      <section class="lesson-section">
        <h3>Interactive 7-Step IELTS Writing Framework</h3>
        <p>Writing a high-scoring IELTS Writing Task under exam time pressure becomes far more manageable when you follow a structured, repeatable <strong>seven-step workflow</strong>: <strong>(1) Answer all parts of the question</strong> thoroughly so no requirement is missed, <strong>(2) Present a clear, consistent position</strong> from introduction to conclusion, <strong>(3) Structure your essay</strong> into well-proportioned paragraphs with one central idea each, <strong>(4) Use natural linking devices and referencing</strong> to connect ideas smoothly, <strong>(5) Use a varied and accurate range of vocabulary</strong> with natural collocations, <strong>(6) Use a balanced range of grammatical structures accurately</strong>, and finally <strong>(7) Check and proofread your essay</strong> systematically during the last 3–5 minutes to eliminate avoidable slips. Explore each step below using the same colour-coded Task 2 model essay (<em>Zoos</em> prompt) to see how all seven elements work together.</p>
        <div class="step-tabs" id="ch5-step-tabs">
          <button type="button" class="step-tab active" data-step="1">5.1 Answer All Parts</button>
          <button type="button" class="step-tab" data-step="2">5.2 Clear Position</button>
          <button type="button" class="step-tab" data-step="3">5.3 Essay Structure</button>
          <button type="button" class="step-tab" data-step="4">5.4 Linking Devices</button>
          <button type="button" class="step-tab" data-step="5">5.5 Vocabulary</button>
          <button type="button" class="step-tab" data-step="6">5.6 Grammar Range</button>
          <button type="button" class="step-tab" data-step="7">5.7 Proofreading Checklist</button>
        </div>
        <div id="ch5-step-host"></div>
      </section>
    `;
  },

  renderCh5Step(stepNum) {
    const promptLine = `<p style="font-style:italic; color:#475569; margin-bottom:12px;"><strong>Prompt:</strong> Some people think that wild animals should not be kept in zoos. Others believe that there are good reasons for having zoos. Discuss both these views and give your own opinion.</p>`;

    if (stepNum === 1) {
      return `
        <p>Map every requirement in the prompt to a dedicated paragraph so nothing is overlooked: <span class="hl-purple">One View (Pro-Zoo)</span>, <span class="hl-green">Second View (Anti-Zoo)</span>, and <span class="hl-rose">Your Opinion</span>.</p>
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
        <p>State your opinion briefly in the introduction, develop it clearly in the body, and restate it cleanly in the conclusion (<span class="hl-position">Clear Position Statements</span>).</p>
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
        <p>Organise your essay into clear, well-proportioned paragraphs—one clear central idea per paragraph—with a blank line between paragraphs.</p>
        <div class="data-table-wrap">
          <table class="data-table purple-head">
            <thead><tr><th style="width:180px;">Paragraph Role</th><th>Model Essay Paragraph (One Clear Central Idea per Paragraph)</th></tr></thead>
            <tbody>
              <tr><td><strong>Introduction</strong></td><td>Wild animals are kept in zoos all over the world. At present, zoos are a tourist attraction in many countries and need wild animals to attract visitors. I believe that wild creatures should not be kept in zoos and there should be alternative ways to see them.</td></tr>
              <tr><td><strong>Body Paragraph 1 (First View)</strong></td><td>There are many good reasons for having zoos in our cities. Most importantly, they attract tourists and make money for the city. Visitors get the chance to see wild animals that they would not see unless they travelled far away. Rare species, like the Chinese panda, the Indian tiger, or the African rhino for example, are endangered and if we had no zoos they would die. Zoos care for these animals and give us the chance to see them. Therefore, we cannot underestimate the educational importance of zoos.</td></tr>
              <tr><td><strong>Body Paragraph 2 (Second View)</strong></td><td>However, many people feel that wild animals should be free. They should not be kept in cages and small areas in a zoo. This is cruel for animals and they often die because they are not in their natural habitat. We frequently see news stories about rare animals dying in zoos or getting sick because the area is not big enough or suitable for wild animals like lions or polar bears. Also, these animals are unhappy and sometimes attack humans. Caging wild animals is unhealthy for the animals and is cruel.</td></tr>
              <tr><td><strong>Body Paragraph 3 (My Opinion)</strong></td><td>Both views put forward valid points; however, I strongly believe that zoos are no place for wild animals. If animals need to be cared for, they should be looked after in their natural habitat in game parks or wildlife reserves. Governments should look after the precious wild animals in their country and should close down zoos that profit from them.</td></tr>
              <tr><td><strong>Conclusion</strong></td><td>In conclusion, although people believe that zoos are good places to keep wild animals because they can earn money and educate people, I feel that we do not need zoos anymore. As far as I am concerned, wild animals should be set free.</td></tr>
            </tbody>
          </table>
        </div>
      `;
    }
    if (stepNum === 4) {
      return `
        <p>Combine natural transition words, subordinating conjunctions, and pronoun referencing (<span class="hl-linker">Linking Devices &amp; Referencing</span>) rather than forcing heavy connectors at the start of every sentence.</p>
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
        <p>Use natural collocations, phrasal verbs, and idiomatic phrases (<span class="hl-vocab">Collocations &amp; Idiomatic Language</span>) and prioritise words you can spell accurately.</p>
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
        <p>Balance simple, compound, and complex structures accurately (<span class="hl-grammar">Passive, Conditionals, Relative &amp; Subordinate Clauses</span>).</p>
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
      <p>Always reserve the final <strong>3 to 5 minutes</strong> of your Task 2 time to proofread systematically using this interactive self-check table:</p>
      <div class="data-table-wrap">
        <table class="data-table teal-head">
          <thead><tr><th style="width:70px;">Done</th><th>Final Proofreading Question</th><th>Related Criterion</th></tr></thead>
          <tbody>
            <tr><td><input type="checkbox" /></td><td><strong>Did I answer all parts of the question?</strong></td><td>Task Response</td></tr>
            <tr><td><input type="checkbox" /></td><td><strong>Did I use clear paragraphs?</strong></td><td>Coherence &amp; Cohesion</td></tr>
            <tr><td><input type="checkbox" /></td><td><strong>Did I use appropriate linking devices?</strong></td><td>Coherence &amp; Cohesion</td></tr>
            <tr><td><input type="checkbox" /></td><td><strong>Is my spelling correct, and did I use a range of vocabulary?</strong></td><td>Lexical Resource</td></tr>
            <tr><td><input type="checkbox" /></td><td><strong>Did I use complex sentence structures accurately?</strong></td><td>Grammatical Range &amp; Accuracy</td></tr>
            <tr><td><input type="checkbox" /></td><td><strong>Did I use accurate punctuation throughout?</strong></td><td>Grammatical Range &amp; Accuracy</td></tr>
            <tr><td><input type="checkbox" /></td><td><strong>Did I check my word count and review my entire essay?</strong></td><td>Overall Quality Control</td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout purple">
        <strong>Ready for Chapter 6!</strong> Once you mark Chapter 5 complete below, you will unlock the <strong>Chapter 6 Practice Bank &amp; AI Examiner Studio</strong> with all 10 authentic IELTS Writing prompts.
      </div>
    `;
  }
};
