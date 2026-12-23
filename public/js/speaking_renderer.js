// Renders Speaking Chapters 1–4 from the IELTS Speaking Test Student Module (without Preface/References)
window.SpeakingRenderer = {
  renderLessonChapter(chapterId) {
    switch (chapterId) {
      case "sp1": return this.renderSp1();
      case "sp2": return this.renderSp2();
      case "sp3": return this.renderSp3();
      case "sp4": return this.renderSp4();
      default: return "<p>Chapter not found.</p>";
    }
  },

  renderSp1() {
    return `
      <section class="lesson-section">
        <h3>1.1 Face-to-Face, Video Call, and IELTS Online Delivery</h3>
        <p>Unlike most competing English proficiency tests that rely on pre-recorded prompts and automated speech scoring, the IELTS Speaking test is conducted as a <strong>live, interactive interview</strong> with a trained human examiner. In addition to traditional in-person interviews, IELTS also offers <strong>Video call Speaking tests</strong> and <strong>IELTS Online testing</strong>.</p>
        <p>Every single aspect of the Speaking test remains completely identical across all delivery modes—including the three-part structure, question types, timing, and official marking criteria. Both Academic and General Training candidates sit the exact same Speaking test.</p>
      </section>

      <section class="lesson-section">
        <h3>1.2 Speaking Test Format, Timing, and Progression</h3>
        <p>The entire IELTS Speaking test lasts approximately <strong>11 to 14 minutes</strong> and is divided into three structured parts:</p>
        <div class="data-table-wrap">
          <table class="data-table crimson-head">
            <thead>
              <tr><th>Speaking Part</th><th>Duration</th><th>What You Do</th><th>Examiner's Rating Focus</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Part 1<br/>Introduction</strong></td>
                <td>4–5 minutes</td>
                <td>Answer general questions about yourself and familiar everyday topics (home, family, work, studies, interests).</td>
                <td>Forms an initial band estimate for each criterion by comparing features in the bands just above and below.</td>
              </tr>
              <tr>
                <td><strong>Part 2<br/>The Long Turn</strong></td>
                <td>3–4 minutes<br/>(1m prep + 2m talk)</td>
                <td>Prepare for 1 minute using a topic cue card, then speak independently for up to 2 minutes without interruption.</td>
                <td>Listens for positive features that can lift your score to a higher band, as well as limiting features that hold it down.</td>
              </tr>
              <tr>
                <td><strong>Part 3<br/>Extension</strong></td>
                <td>4–5 minutes</td>
                <td>Discuss broader, more abstract issues and ideas connected to your Part 2 topic in a two-way discussion.</td>
                <td>Tests whether you consistently display higher-band features on complex topics before confirming your final band score.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h4>▸ Part 1 — Introduction and Interview</h4>
        <p>Answer straightforward questions about yourself and familiar everyday topics. While you settle into the conversation, the examiner forms an initial rating across all four criteria.</p>

        <h4>▸ Part 2 — The Long Turn</h4>
        <p>You receive a cue card, <strong>1 full minute</strong> to make brief notes, and <strong>up to 2 minutes</strong> to speak independently. This extended solo talk is your best opportunity to organise and sustain ideas fluently at length.</p>

        <h4>▸ Part 3 — Extension (Two-Way Discussion)</h4>
        <p>Deeper, abstract follow-up questions linked to Part 2 push you beyond personal storytelling to analyse trends, compare viewpoints, and speculate.</p>

        <div class="callout">
          <strong>Key Takeaway — How Your Speaking Score Develops Across the Interview:</strong> Part 1 establishes the examiner's first impression of your likely band range. Part 2 reveals the positive features that can lift your rating—or negative features that restrict it—when speaking continuously. Part 3 confirms whether you consistently sustain higher-band features under abstract discussion.
        </div>
      </section>
    `;
  },

  renderSp2() {
    const overall = window.IELTS_SPEAKING_MODULE.overallBands;
    return `
      <section class="lesson-section">
        <h3>2.1 IELTS Speaking Overall Band Score (Bands 0–9)</h3>
        <p>Examiners award a separate band score from 1 to 9 for each of four equally weighted criteria (<strong>25% each</strong>): <strong>Fluency and Coherence</strong>, <strong>Lexical Resource</strong>, <strong>Grammatical Range and Accuracy</strong>, and <strong>Pronunciation</strong>.</p>
        <div class="data-table-wrap">
          <table class="data-table teal-head">
            <thead><tr><th style="width:62px;">Band</th><th style="width:170px;">User Level</th><th>Official Competence Description</th></tr></thead>
            <tbody>
              ${overall.map((b) => `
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
        <h3>2.2 Detailed Breakdown of the Four Assessment Criteria</h3>
        <h4>▸ 1. Fluency and Coherence (25%)</h4>
        <ul>
          <li><strong>Speech rate &amp; continuity:</strong> Steady pacing without excessive false starts, backtracking, functionless repetitions, or frequent pauses searching for words.</li>
          <li><strong>Coherence:</strong> Logical sequencing of spoken sentences, clear marking of stages using spoken discourse markers and natural fillers, relevance, and effective cohesive devices.</li>
        </ul>

        <h4>▸ 2. Lexical Resource (25%)</h4>
        <ul>
          <li>Variety of words across familiar and abstract topics.</li>
          <li>Adequacy and appropriacy in referential meaning, style (formal vs. informal register), collocation/idiomatic expressions, and conveying attitude.</li>
          <li><strong>Ability to paraphrase</strong> smoothly around vocabulary gaps.</li>
        </ul>

        <h4>▸ 3. Grammatical Range and Accuracy (25%)</h4>
        <ul>
          <li><strong>Range:</strong> Length of spoken sentences, subordinate clauses, complex verb phrases (continuous/perfect aspect, modality, passive voice), and varied sentence structures.</li>
          <li><strong>Accuracy:</strong> Low error density and minimal communicative impact on clarity and precision.</li>
        </ul>

        <h4>▸ 4. Pronunciation (25%)</h4>
        <ul>
          <li>Chunking speech into meaningful utterances, rhythm, stress timing, and connected speech features (linking, elision).</li>
          <li>Emphatic/contrastive stress, intonation, accurate word/phoneme sounds, and overall intelligibility (any natural accent is completely acceptable as long as you are easy to understand).</li>
        </ul>

        <div class="callout">
          <strong>At a Glance — Moving From Band 6 to Band 7+:</strong>
          <ul style="margin:6px 0 0 18px;">
            <li><strong>Fluency &amp; Coherence:</strong> Speak at length without noticeable effort using varied, natural spoken signposts.</li>
            <li><strong>Lexical Resource:</strong> Use flexible paraphrasing, natural collocations, and appropriate idiomatic expressions.</li>
            <li><strong>Grammatical Range &amp; Accuracy:</strong> Frequent error-free sentences combining simple and complex structures naturally.</li>
            <li><strong>Pronunciation:</strong> Steady chunking, natural intonation, and effortless intelligibility throughout.</li>
          </ul>
        </div>
      </section>

      <section class="lesson-section">
        <h3>2.3–2.5 Official IELTS Speaking Band Descriptors (Bands 1–9)</h3>
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
          <p style="margin:0;">Study what separates Band 6 from Band 7, 8, and 9 across all four Speaking criteria.</p>
          <button type="button" class="btn btn-outline btn-sm" id="btn-toggle-sp-bands">Show Full Bands 1–9</button>
        </div>
        <div id="sp-band-table-host"></div>
      </section>
    `;
  },

  renderSpBandTable(showAll = false) {
    const rows = window.IELTS_SPEAKING_MODULE.bandDescriptors;
    const filtered = showAll ? rows : rows.filter((r) => r.band >= 7);
    return `
      <div class="data-table-wrap">
        <table class="data-table crimson-head">
          <thead>
            <tr>
              <th style="width:60px;">Band</th>
              <th>Fluency &amp; Coherence</th>
              <th>Lexical Resource</th>
              <th>Grammatical Range &amp; Accuracy</th>
              <th>Pronunciation</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map((r) => `
              <tr>
                <td><span class="band-pill ${r.band >= 7 ? "band-high" : r.band >= 5 ? "band-mid" : "band-low"}">${r.band}</span></td>
                <td>${r.fc}</td>
                <td>${r.lr}</td>
                <td>${r.gra}</td>
                <td>${r.pr}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  },

  renderAudioCard(id, title, subtitle, src) {
    return `
      <div class="audio-sample-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <div>
            <div style="font-size:0.74rem; font-weight:800; color:#5eead4; letter-spacing:0.06em; text-transform:uppercase;">🎧 AUTHENTIC AUDIO RECORDING</div>
            <div style="font-weight:800; font-size:1rem; color:#fff;">${title}</div>
            <div style="font-size:0.82rem; color:#cbd5e1;">${subtitle}</div>
          </div>
          <div style="display:flex; gap:6px;">
            <button type="button" class="btn btn-sm speed-btn" data-audio-id="${id}" data-rate="0.85">0.85x</button>
            <button type="button" class="btn btn-sm speed-btn active" data-audio-id="${id}" data-rate="1">1.0x</button>
            <button type="button" class="btn btn-sm speed-btn" data-audio-id="${id}" data-rate="1.2">1.2x</button>
          </div>
        </div>
        <audio id="${id}" controls preload="metadata" style="width:100%; height:40px;" src="${src}"></audio>
      </div>
    `;
  },

  renderSp3() {
    return `
      <section class="lesson-section">
        <h3>3.1 Part 1 Example: Familiar Topics (Band 6–7 Range)</h3>
        <p>Listen to this Band 6–7 candidate discussing studies, career goals, Rome tourism, and cooking habits while reading the verbatim transcript and real examiner rating notes.</p>
        ${this.renderAudioCard("audio-sp1", "Speaking Part 1 • Band 6–7 Range (Duration 3:31)", "Italian Postgraduate Student — Finance & commerce at Deakin University, Rome tourism & traditions, pizza & cooking habits.", "assets/audio/Speaking_Part_1_Example.wav")}
        <details class="qa-item" open style="margin-top:12px;">
          <summary>Candidate Verbatim Transcript — Part 1 Example</summary>
          <div class="qa-body" style="font-style:italic;">
            "I got a bachelor and a master's degree in my country, which is Italy, in finance and commerce. And actually, I'm doing an intensive course at Deakin University. I chose this course, this field, because it's what I'm passionate about. I like investigating, analyzing, finding solutions for people. In the future, I would like to be a manager in a consulting firm. And I would like to work in an international workplace, so that I can interact with... For me, it would be difficult to work just by myself, because I like being surrounded by other people, and I am a talkative person, and so I would like to work in my country. There are different tourist attractions in many cities, from the north to the south, and especially the capital, which is Rome, where I was born. And in my country, yes, of course, in my country, there are all-time religious traditions. And for example, Rome is full of ancient cathedrals and churches as well. In my country, my country is visited by both tourists and local citizens, and especially tourists from Europe, and from Asian countries as well. So in my country, now, there are a wide range of problems, since every year, the tourism is increasing a lot. My favorite type of food is, of course, pizza, because my boyfriend is a pizza chef. So I love how he is able to make the dough, and I don't like food from other countries. I love Italian food, and in particular, I don't like tomato, even if I am Italian. I don't like going out and eating outside of the door, for example, in a restaurant, or a pub, because I prefer cooking by myself, so that I can know what type of ingredients. Yes, in the long run, I would like to avoid eating so much meat, but I prefer cooking more vegetables."
          </div>
        </details>
        <h4>▸ Examiner Rating Notes — Part 1 Sample</h4>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>Criterion</th><th style="background:#0d7a6f;">Positive Features Observed</th><th style="background:#d71920;">Negative / Limiting Features</th></tr></thead>
            <tbody>
              <tr><td><strong>Fluency &amp; Coherence</strong></td><td>• Willing to speak at length and extend responses<br/>• Range of discourse markers used</td><td>• Relies on hesitation occasionally, pausing to think of what to say<br/>• Some overuse of markers</td></tr>
              <tr><td><strong>Lexical Resource</strong></td><td>• Good examples of collocation<br/>• Wider range used</td><td>• Occasional errors made with word choice</td></tr>
              <tr><td><strong>Grammatical Range &amp; Accuracy</strong></td><td>• Some complex error-free sentences present<br/>• Simple sentences are accurate</td><td>• Errors made with word order, articles, and verb tenses</td></tr>
              <tr><td><strong>Pronunciation</strong></td><td>• Uses appropriate stress and rhythm<br/>• Can generally be understood</td><td>• Phoneme errors made; L1 accent interference; occasional lack of clarity</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="lesson-section">
        <h3>3.2 Part 2 Example: The Long Turn (Band 6–7 Range)</h3>
        <p>Listen to how this candidate sustains a natural 2-minute Long Turn describing a VR laser shooting game.</p>
        ${this.renderAudioCard("audio-sp2", "Speaking Part 2 • Band 6–7 Range (Duration 2:15)", "Long Turn: An Enjoyable Electronic Game — VR laser shooting game played with 18 friends at 65 WV Dandenong.", "assets/audio/Speaking_Part_2_Example.wav")}
        <details class="qa-item" style="margin-top:12px;">
          <summary>Candidate Verbatim Transcript — Part 2 Example</summary>
          <div class="qa-body" style="font-style:italic;">
            "The electronic game that I really enjoyed in is the VR laser shooting game, which is really fun. And I actually did that with a group of friends last night, actually yesterday afternoon, not the night. And it was at 65 WV Dandenong. It was really, really fun. And it was quite easy to play because all we need to do is to put on a VR kind of glass. And we can see whatever inside through that glass. And it's an augmentation of reality, but it's not a reality. So it's kind of a deal. It is an electronic game. It was very easy to play because we don't have any kind of, you know, we don't need to wear any vest or we don't need to hold any gun. All we need to do is put on VR glasses and hold a stick, like a game stick. It was really fun. And we all enjoyed playing this game because it really enhanced our team skill, if you would say. We have like 18 people and we split up into nine, one team, nine, another team. And basically what we do is just shoot the other team's members and get the score. If we shoot the team member of another team, which is our enemy, we'll get 100 points. If they shoot us, we will lose 100 points. And we also have hidden secrets. We also have hidden secrets. If we can find the actual treasures, we can earn 2,000 points."
          </div>
        </details>
        <h4>▸ Examiner Rating Notes — Part 2 Sample</h4>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>Criterion</th><th style="background:#0d7a6f;">Positive Features Observed</th><th style="background:#d71920;">Negative / Limiting Features</th></tr></thead>
            <tbody>
              <tr><td><strong>Fluency &amp; Coherence</strong></td><td>• Range of discourse markers used<br/>• Speaks at length without noticeable effort</td><td>• Occasional hesitations to think of what to say next</td></tr>
              <tr><td><strong>Lexical Resource</strong></td><td>• Resource used flexibly to describe the game<br/>• Low-frequency lexical items, phrasal verbs &amp; colloquial language</td><td><em>None noted in this sample.</em></td></tr>
              <tr><td><strong>Grammatical Range &amp; Accuracy</strong></td><td>• Frequent error-free sentences</td><td>• Occasional errors made (plurals, verb tenses)</td></tr>
              <tr><td><strong>Pronunciation</strong></td><td>• Easy to understand throughout<br/>• Wide range of features used</td><td>• Occasional phoneme errors made</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="lesson-section">
        <h3>3.3 Part 3 Example: Abstract Discussion (Band 7–8 Range)</h3>
        <h4>▸ Eight Speech Functions Commonly Assessed in Part 3</h4>
        <div class="pitfalls-grid" style="margin-bottom:16px;">
          <div class="pitfall-card" style="border-left-color:#5b35b5;"><strong>1. Comparing &amp; Contrasting</strong> — Past vs. present; groups</div>
          <div class="pitfall-card" style="border-left-color:#5b35b5;"><strong>2. Expressing &amp; Justifying Opinions</strong> — Clear view with reasons</div>
          <div class="pitfall-card" style="border-left-color:#5b35b5;"><strong>3. Summarising</strong> — Pulling key points together</div>
          <div class="pitfall-card" style="border-left-color:#5b35b5;"><strong>4. Explaining</strong> — Giving causes or effects</div>
          <div class="pitfall-card" style="border-left-color:#5b35b5;"><strong>5. Suggesting</strong> — Proposing practical ideas</div>
          <div class="pitfall-card" style="border-left-color:#5b35b5;"><strong>6. Clarifying</strong> — Refining exact meaning</div>
          <div class="pitfall-card" style="border-left-color:#5b35b5;"><strong>7. Paraphrasing</strong> — Re-expressing in fresh words</div>
          <div class="pitfall-card" style="border-left-color:#5b35b5;"><strong>8. Speculating</strong> — Predicting future trends</div>
        </div>
        ${this.renderAudioCard("audio-sp3", "Speaking Part 3 • Band 7–8 Range (Duration 4:10)", "Abstract Discussion: Celebrations & Cultural Shifts — Family milestones, wedding costs, Australian New Year & generational changes.", "assets/audio/Speaking_Part_3_Example.wav")}
        <details class="qa-item" style="margin-top:12px;">
          <summary>Candidate Verbatim Transcript — Part 3 Example</summary>
          <div class="qa-body" style="font-style:italic;">
            "The most important celebration, if it is related to the family, it is when it's the anniversary of the weddings of the parents. But mostly it is 21st birthday and 30th and also the graduation, especially university graduation for these students are really important... That's a good question, perhaps it's because of the cost and the amount of expectation of the couples, especially girls, they're looking for luxury stuff and things and they need to make sure they are in the age that have plenty of saving to afford a good and costly wedding... Well I'm hoping so because the main problem of this society is unemployment and many people don't have lots of high amounts of income so I think the girls become more educated in these regards and become more understanding to save money when it comes to celebrating the wedding..."
          </div>
        </details>
        <div class="callout crimson" style="margin-top:14px;">
          <strong>Examiner Rating Notes — Part 3 Sample (Band 7–8 Range):</strong><br/>
          <em>"The speaker speaks fluently with a wider range of discourse markers used. Topics are developed appropriately. Some repetition of words and some content-related hesitation occurs. Some good examples of idiomatic language used, though with some errors made with word form. There are error-free complex structures present though systematic error occurs with articles. Easily understood throughout with only occasional phoneme errors made."</em><br/><br/>
          <strong>Key Takeaway:</strong> Natural discourse markers ('That's a good question', 'Well, I'm hoping so'), strong fluency, and clear intelligibility lift the performance into Band 7–8, while word-form slips and systematic article errors explain why it remains near Band 7 rather than a solid Band 8.
        </div>
      </section>
    `;
  },

  renderSp4() {
    return `
      <section class="lesson-section">
        <h3>4.1 General Tips for All Three Parts</h3>
        <div class="data-table-wrap">
          <table class="data-table purple-head">
            <thead><tr><th style="width:220px;">Core Speaking Habit</th><th>How to Apply It Effectively on Test Day</th></tr></thead>
            <tbody>
              <tr><td><strong>1. Speak clearly and confidently</strong></td><td>Focus on clear articulation, natural rhythm, and steady pacing—do not rush, as rushing hurts pronunciation and increases slips.</td></tr>
              <tr><td><strong>2. Extend your answers</strong></td><td>Add brief explanations, examples, or personal details using the 5 Ws + 1 H (who, what, where, why, when, how).</td></tr>
              <tr><td><strong>3. Show vocabulary range</strong></td><td>Use varied topic vocabulary, accurate synonyms, and natural idiomatic expressions rather than repeating basic adjectives.</td></tr>
              <tr><td><strong>4. Use grammatical variety</strong></td><td>Blend accurate simple sentences with complex structures such as conditionals, relative clauses, and contrasting clauses.</td></tr>
              <tr><td><strong>5. Avoid memorised answers</strong></td><td>Examiners immediately spot rehearsed scripts and mark them down; practise ideas and vocabulary instead.</td></tr>
              <tr><td><strong>6. Self-correct briefly</strong></td><td>If you notice a small slip, fix it smoothly and keep going—never freeze or apologise repeatedly.</td></tr>
              <tr><td><strong>7. Stay calm and natural</strong></td><td>Treat the test as a polite, engaging conversation rather than an interrogation.</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="lesson-section">
        <h3>4.2 Part 1 Strategies: Introduction and General Questions</h3>
        <ul>
          <li><strong>Be natural &amp; expand beyond yes/no:</strong> Aim for 2–4 natural sentences with a quick reason, preference, or short example.</li>
          <li><strong>Paraphrase the question:</strong> Avoid parroting the examiner's exact wording—rephrasing immediately shows Lexical Resource flexibility.</li>
        </ul>
        <div class="callout">
          <strong>Quick Comparison — Weak vs. Strong Part 1 Answer</strong><br/>
          <strong>Question:</strong> "Do you enjoy cooking at home?"<br/>
          <strong>Weak:</strong> "Yes, I enjoy cooking at home. I cook every day."<br/>
          <strong>Strong:</strong> "Actually, I love preparing meals myself whenever I have time. It lets me control the ingredients and eat more vegetables, and I find chopping and simmering really relaxing after a busy day at university."
        </div>
      </section>

      <section class="lesson-section">
        <h3>4.3 Part 2 Strategies: Mastering the 2-Minute Long Turn</h3>
        <div class="callout purple">
          <strong>60-Second Cue Card Note-Taking Blueprint (5 Ws + 1 H)</strong>
          <ol style="margin:6px 0 0 18px;">
            <li><strong>Opening hook (10 sec):</strong> Topic name + 1 strong adjective (e.g., 'VR laser shooting — exhilarating team game').</li>
            <li><strong>Context — Who, When, Where (15 sec):</strong> 2–3 keywords to set the scene accurately in the past tense.</li>
            <li><strong>Core details — What &amp; How (20 sec):</strong> Write 2 concrete details per cue card bullet so you easily speak past 1m 30s.</li>
            <li><strong>Reflection — Why it mattered (15 sec):</strong> 1 personal emotion or takeaway to finish strongly.</li>
          </ol>
        </div>
      </section>

      <section class="lesson-section">
        <h3>4.4 Part 3 Strategies &amp; Speaking Readiness Checklist</h3>
        <ul>
          <li><strong>Give balanced, justified answers:</strong> Explore more than one angle ('In my opinion…', 'The main reason is…', 'One clear example is…').</li>
          <li><strong>Use hypotheticals &amp; contrast:</strong> 'If I had the chance, I would…', 'On the other hand…', 'whereas…'.</li>
          <li><strong>Buy thinking time naturally:</strong> "That's a great question—let me think about that for a moment" or "I haven't considered that before, but I'd say…".</li>
        </ul>

        <h4>▸ Interactive Speaking Readiness Checklist</h4>
        <div class="data-table-wrap">
          <table class="data-table teal-head">
            <thead><tr><th style="width:65px;">Done</th><th>Speaking Self-Review Question (Check After Recording Yourself)</th><th>Related Criterion</th></tr></thead>
            <tbody>
              <tr><td><input type="checkbox" /></td><td>Did I speak smoothly for the full 2 minutes in Part 2 without long pauses?</td><td>Fluency &amp; Coherence</td></tr>
              <tr><td><input type="checkbox" /></td><td>Did I use varied spoken signposts and keep every Part 3 answer relevant?</td><td>Fluency &amp; Coherence</td></tr>
              <tr><td><input type="checkbox" /></td><td>Did I paraphrase the examiner's questions and use natural collocations?</td><td>Lexical Resource</td></tr>
              <tr><td><input type="checkbox" /></td><td>Did I mix accurate simple sentences with complex clauses &amp; hypotheticals?</td><td>Grammatical Range &amp; Accuracy</td></tr>
              <tr><td><input type="checkbox" /></td><td>Were my word stress, chunking, intonation, and key sounds easy to understand?</td><td>Pronunciation</td></tr>
              <tr><td><input type="checkbox" /></td><td>Did I sound natural and conversational rather than memorised or rushed?</td><td>Overall Delivery</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    `;
  }
};
