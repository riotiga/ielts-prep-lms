// Standalone Browser Backend & IELTS May 2023 Rubric Examiner (for GitHub Pages / static hosting)
// Mirrors the Python server.py API so the LMS works 100% online with zero server or credit card.
window.LocalLMSBackend = (() => {
  const STORE_USERS = "ielts_lms_gh_users_v1";
  const STORE_SESSIONS = "ielts_lms_gh_sessions_v1";
  const STORE_PROGRESS = "ielts_lms_gh_progress_v1";
  const STORE_SUBS = "ielts_lms_gh_subs_v1";
  const CHAPTER_ORDERS = {
    intro: ["intro1"],
    listening: ["ls1", "ls2", "ls3", "ls4"],
    reading: ["rd1", "rd2", "rd3", "rd4"],
    writing: ["ch1", "ch2", "wt1", "wt2", "ch3", "ch4", "ch5", "wt3", "ch6"],
    speaking: ["sp1", "sp2", "sp3", "sp4", "sp5"],
    vocabulary: ["vc1", "vc2", "vc3", "vc4", "vc5"]
  };

  const load = (k, fallback) => {
    try { return JSON.parse(localStorage.getItem(k) || "null") ?? fallback; } catch { return fallback; }
  };
  const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));

  async function sha256Hex(str) {
    if (window.crypto && window.crypto.subtle) {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16);
  }

  function randomToken() {
    const arr = new Uint8Array(24);
    if (window.crypto && window.crypto.getRandomValues) crypto.getRandomValues(arr);
    else for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
    return Array.from(arr).map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  const TASK_KEYWORDS = {
    "t1-p1": { subtype: "task1_academic", keywords: ["appointment", "gp", "sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "attended", "missed", "january", "2020", "weekday", "weekend", "uk"] },
    "t1-p2": { subtype: "task1_academic", keywords: ["london", "paris", "tokyo", "washington", "kyoto", "los angeles", "underground", "railway", "route", "kilometre", "kilometer", "passenger", "opened", "million"] },
    "t1-p3": { subtype: "task1_academic", keywords: ["ireland", "italy", "spain", "sweden", "turkey", "food", "drink", "tobacco", "clothing", "footwear", "leisure", "education", "spending", "expenditure", "2002"] },
    "t1-p4": { subtype: "task1_academic", keywords: ["poverty", "australia", "1999", "sole parent", "single", "couple", "children", "aged", "household", "proportion", "percentage", "total", "family", "families"] },
    "t1-p5": {
      subtype: "task1_gt",
      keywords: ["hotel", "room service", "stay", "problem", "staff", "complain", "compensation", "refund", "apology", "action", "management", "manager"],
      bullets: [
        ["problem", "issue", "cold", "late", "delay", "wrong", "order", "food", "dirty", "service", "room service"],
        ["staff", "reception", "waiter", "rude", "ignored", "dismissive", "reacted", "response", "complain", "unhelpful", "apolog"],
        ["compensat", "refund", "voucher", "discount", "action", "expect", "request", "reimburse", "improve", "apology"]
      ]
    },
    "t2-p1": { subtype: "task2", keywords: ["community service", "unpaid", "compulsory", "mandatory", "high school", "student", "charity", "neighbourhood", "neighborhood", "volunteer", "young", "education"] },
    "t2-p2": { subtype: "task2", keywords: ["international news", "secondary school", "student", "children", "subject", "curriculum", "waste of time", "global", "current affairs", "media", "world"] },
    "t2-p3": { subtype: "task2", keywords: ["city", "cities", "urban", "living", "advantage", "disadvantage", "benefit", "drawback", "cost of living", "traffic", "pollution", "job", "career", "education", "healthcare", "stress"] },
    "t2-p4": { subtype: "task2", keywords: ["children", "overweight", "obese", "obesity", "unhealthy", "diet", "fast food", "sugar", "exercise", "sedentary", "screen", "parent", "school", "government", "cause", "measure", "solution"] },
    "t2-p5": { subtype: "task2", keywords: ["technology", "interact", "interaction", "relationship", "friendship", "family", "social media", "online", "communication", "positive", "negative", "development", "digital", "connect"] }
  };

  const COHESIVE_CATS = {
    contrast: ["however", "although", "whereas", "while", "nevertheless", "nonetheless", "on the other hand", "in contrast", "conversely", "despite", "even though", "yet"],
    addition: ["furthermore", "moreover", "in addition", "additionally", "besides", "similarly", "likewise", "not only", "also"],
    cause_effect: ["therefore", "consequently", "as a result", "thus", "hence", "because", "due to", "owing to", "leads to", "results in", "since"],
    example: ["for example", "for instance", "such as", "specifically", "in particular", "namely"],
    sequence_summary: ["overall", "in summary", "in conclusion", "to conclude", "to summarise", "to summarize", "firstly", "secondly", "finally", "initially", "subsequently", "meanwhile"]
  };

  const ACADEMIC_VOCAB = new Set([
    "significant", "substantially", "considerably", "proportion", "percentage", "fluctuate",
    "decline", "surge", "remain", "stable", "contrast", "predominant", "dominant", "notable",
    "whereas", "respectively", "approximately", "roughly", "demonstrate", "illustrate",
    "consequently", "mitigate", "implement", "initiative", "compulsory", "mandatory",
    "curriculum", "perspective", "detrimental", "beneficial", "infrastructure", "congestion",
    "affordability", "sedentary", "consumption", "obesity", "intervention", "superficial",
    "interpersonal", "connectivity", "fundamental", "sustainable", "accountability",
    "compensation", "inconvenience", "unacceptable", "promptly", "reimburse", "negligence",
    "enhance", "foster", "cultivate", "allocate", "prioritise", "prioritize", "exacerbate",
    "prevalent", "ubiquitous", "disparity", "demographic", "expenditure", "ridership",
    "network", "attendance", "comparable", "marginal", "sharp", "gradual", "steady"
  ]);

  const COMMON_TYPOS = {
    goverment: "government", goverments: "governments", enviroment: "environment",
    recieve: "receive", seperate: "separate", definately: "definitely", occured: "occurred",
    becuase: "because", alot: "a lot", untill: "until", wich: "which", teh: "the",
    peopel: "people", childrens: "children", informations: "information", advices: "advice",
    thier: "their", freind: "friend", beleive: "believe", accomodation: "accommodation",
    managment: "management", compulsary: "compulsory", unfortunatly: "unfortunately"
  };

  const COMPLEX_PATTERNS = [
    ["subordinating clauses", /\b(although|though|even though|whereas|while|unless|provided that|whenever|since|because)\b/i],
    ["relative clauses", /\b(which|who|whom|whose|where|that)\s+[a-z]+/i],
    ["conditionals", /\bif\s+[^.,;]{3,60}\b(would|could|might|will|should)\b/i],
    ["passive voice", /\b(is|are|was|were|be|been|being)\s+[a-z]+(ed|en|wn|pt|lt)\b/i],
    ["participle / gerund clauses", /(?:^|[.;])\s*[A-Z][a-z]+ing\s+[a-z]+/],
    ["modal structures", /\b(should|must|could|would|might|may|ought to)\s+[a-z]+\b/i]
  ];

  const clampBand = (v) => Math.max(1, Math.min(9, Math.round(v)));
  const roundHalf = (arr) => Math.round((arr.reduce((a, b) => a + b, 0) / arr.length) * 2) / 2;

  function descriptorAnchor(taskKey, band, critKey) {
    const rows = (window.IELTS_BAND_DESCRIPTORS && window.IELTS_BAND_DESCRIPTORS[taskKey]) || [];
    const row = rows.find((r) => r.band === band);
    if (!row) return `Band ${band}`;
    const field = critKey === "TA" || critKey === "TR" ? "c1" : critKey.toLowerCase();
    return `Band ${band}: ${(row[field] || "").replace(/\*\*/g, "")}`;
  }

  async function callGeminiDirect(task, essayText, wordCount, apiKey) {
    const isTask1 = task.taskNumber === 1;
    const c1Code = isTask1 ? "TA" : "TR";
    const c1Name = isTask1 ? "Task Achievement" : "Task Response";
    const rubricKey = isTask1 ? "task1" : "task2";
    const prompt = `You are a certified senior IELTS Writing Examiner assessing a candidate script strictly according to the official IELTS Writing Band Descriptors (Updated May 2023).
Task: ${task.title} (${task.badge})
Minimum word count: ${task.minWords} words. Candidate word count: ${wordCount} words.
Prompt: ${task.prompt}

Return ONLY valid JSON with this schema:
{
  "examiner_summary": "2-3 sentence holistic assessment",
  "criteria": [
    {"key": "${c1Code}", "name": "${c1Name}", "band": 7, "comment": "...", "positive_features": ["...", "..."], "negative_features": ["...", "..."], "descriptor_anchor": "Band 7: ..."},
    {"key": "CC", "name": "Coherence & Cohesion", "band": 7, "comment": "...", "positive_features": ["...", "..."], "negative_features": ["...", "..."], "descriptor_anchor": "Band 7: ..."},
    {"key": "LR", "name": "Lexical Resource", "band": 7, "comment": "...", "positive_features": ["...", "..."], "negative_features": ["...", "..."], "descriptor_anchor": "Band 7: ..."},
    {"key": "GRA", "name": "Grammatical Range & Accuracy", "band": 7, "comment": "...", "positive_features": ["...", "..."], "negative_features": ["...", "..."], "descriptor_anchor": "Band 7: ..."}
  ],
  "actionable_tips": ["Tip 1", "Tip 2", "Tip 3"]
}

CANDIDATE SCRIPT:
"""
${essayText}
"""`;

    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.2, responseMimeType: "application/json" }
      })
    });
    if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`);
    const data = await res.json();
    let txt = data.candidates[0].content.parts[0].text.trim();
    txt = txt.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
    const parsed = JSON.parse(txt);
    const bands = parsed.criteria.map((c) => {
      c.band = clampBand(Number(c.band) || 5);
      if (!c.descriptor_anchor) c.descriptor_anchor = descriptorAnchor(rubricKey, c.band, c.key);
      return c.band;
    });
    parsed.overall_band = roundHalf(bands);
    parsed.evaluator_mode = "gemini-ai";
    parsed.word_count = wordCount;
    return parsed;
  }

  function rubricEvaluate(task, essayText, wordCount) {
    const isTask1 = task.taskNumber === 1;
    const rubricKey = isTask1 ? "task1" : "task2";
    const c1Code = isTask1 ? "TA" : "TR";
    const c1Name = isTask1 ? "Task Achievement" : "Task Response";
    const meta = TASK_KEYWORDS[task.id] || { subtype: isTask1 ? "task1_academic" : "task2", keywords: [] };
    const textClean = essayText.trim();
    const lower = textClean.toLowerCase();

    if (wordCount <= 20) {
      const criteria = [
        [c1Code, c1Name], ["CC", "Coherence & Cohesion"],
        ["LR", "Lexical Resource"], ["GRA", "Grammatical Range & Accuracy"]
      ].map(([key, name]) => ({
        key, name, band: 1,
        comment: `Your script contains only ${wordCount} words. Under the official May 2023 IELTS Band Descriptors, responses of 20 words or fewer are rated at Band 1.`,
        positive_features: ["Attempted to start a response in the practice studio."],
        negative_features: [
          "Responses of 20 words or fewer are rated at Band 1 (official May 2023 band-limiting rule).",
          `Far below the minimum requirement of ${task.minWords} words.`
        ],
        descriptor_anchor: descriptorAnchor(rubricKey, 1, key)
      }));
      return {
        overall_band: 1.0,
        word_count: wordCount,
        evaluator_mode: "rubric-engine",
        examiner_summary: `Your response has only ${wordCount} words, triggering the official May 2023 Band 1 limit (20 words or fewer). Aim for at least ${task.minWords} words across clear paragraphs.`,
        criteria,
        actionable_tips: [
          `Write at least ${task.minWords} words to allow full assessment.`,
          "Organise your response into 4 clear paragraphs.",
          "Review Chapter 4 (Under-Length Responses) and Chapter 5 (7-Step Framework)."
        ]
      };
    }

    const words = textClean.match(/[A-Za-z]+(?:['-][A-Za-z]+)?/g) || [];
    const wordsLower = words.map((w) => w.toLowerCase());
    let paragraphs = textClean.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
    if (paragraphs.length === 1 && textClean.includes("\n")) {
      const alt = textClean.split("\n").map((p) => p.trim()).filter(Boolean);
      if (alt.length >= 2) paragraphs = alt;
    }
    const sentences = textClean.split(/[.!?]+/).map((s) => s.trim()).filter((s) => s.split(/\s+/).length >= 2);
    const numSentences = Math.max(1, sentences.length);

    // 1. TA / TR
    let c1Score = 6.5;
    const c1Pos = [];
    const c1Neg = [];

    if (/^\s*([-*•]|\d+[.)])\s+/m.test(textClean)) {
      c1Score = Math.min(c1Score, 5.0);
      c1Neg.push("Uses bullet points or list formatting instead of continuous prose, capping TA/TR at Band 5 (Chapter 4.3).");
    } else {
      c1Pos.push("Written in continuous prose using an appropriate report/essay format.");
    }

    if (wordCount >= task.minWords) {
      c1Pos.push(`Meets the minimum word count (${wordCount} vs. ${task.minWords}+ required).`);
      if (wordCount >= task.minWords + 25) c1Score += 0.3;
    } else if (wordCount >= Math.floor(task.minWords * 0.75)) {
      c1Score -= 1.0;
      c1Neg.push(`Under-length response (${wordCount}/${task.minWords} words): ideas are insufficiently developed (Chapter 4.1).`);
    } else {
      c1Score = Math.min(c1Score, 4.5);
      c1Neg.push(`Significantly under-length (${wordCount}/${task.minWords} words), limiting development.`);
    }

    const kwHits = meta.keywords.filter((k) => lower.includes(k));
    const kwRatio = kwHits.length / Math.max(1, Math.min(8, meta.keywords.length));
    if (kwRatio >= 0.45) {
      c1Pos.push(`Directly relevant to the prompt, covering key concepts (${kwHits.slice(0, 5).join(", ")}).`);
      c1Score += 0.4;
    } else if (kwRatio >= 0.2) {
      c1Neg.push("Covers only part of the prompt's key concepts; expand focus on all required elements.");
      c1Score -= 0.7;
    } else {
      c1Score = Math.min(c1Score, 4.0);
      c1Neg.push("Response appears tangential or off-topic relative to the prompt (Chapter 4.8).");
    }

    if (meta.subtype === "task1_academic") {
      if (/\b(overall|in summary|in general|generally|to summarise|to summarize|broadly speaking|it is clear that|the main trend)\b/i.test(lower)) {
        c1Pos.push("Includes a clear overview summarising the main trends or patterns.");
        c1Score += 0.5;
      } else {
        c1Score = Math.min(c1Score, 5.0);
        c1Neg.push("No clear overview detected (e.g., 'Overall, ...'); omitting an overview caps Academic Task 1 TA at Band 5 (Chapter 4.4).");
      }
      const nums = textClean.match(/\b\d+(?:[.,]\d+)?%?/g) || [];
      if (nums.length >= 4) {
        c1Pos.push(`Supports key features with accurate numerical figures from the visual (${nums.length} figures cited).`);
        c1Score += 0.4;
      } else if (nums.length >= 1) {
        c1Neg.push("Only limited numerical data cited; illustrate key features more fully.");
        c1Score -= 0.4;
      } else {
        c1Score = Math.min(c1Score, 5.0);
        c1Neg.push("No supporting figures cited; lacking data caps TA at Band 5 (Chapter 4.5).");
      }
      const comps = lower.match(/\b(higher|lower|more than|less than|compared to|in contrast|whereas|while|highest|lowest|largest|smallest|double|triple|twice)\b/g) || [];
      if (comps.length >= 3) {
        c1Pos.push("Makes explicit comparisons and contrasts rather than listing figures mechanically.");
        c1Score += 0.3;
      } else {
        c1Neg.push("Limited comparative language; group related categories to avoid mechanical recounting (Chapter 4.7).");
        c1Score -= 0.4;
      }
    } else if (meta.subtype === "task1_gt") {
      if ((lower.includes("dear sir") || lower.includes("dear madam")) && (lower.includes("yours faithfully") || lower.includes("yours sincerely"))) {
        c1Pos.push("Uses appropriate formal letter conventions ('Dear Sir or Madam,' and 'Yours faithfully,').");
        c1Score += 0.4;
      } else {
        c1Neg.push("Missing formal letter opening ('Dear Sir or Madam,') or matching closing ('Yours faithfully,').");
        c1Score -= 0.5;
      }
      const missingB = (meta.bullets || []).filter((bKws) => !bKws.some((k) => lower.includes(k)));
      if (missingB.length === 0) {
        c1Pos.push("Covers all three required bullet points (problems, staff reaction, expected compensation/action).");
        c1Score += 0.5;
      } else {
        c1Score = Math.min(c1Score, 5.0);
        c1Neg.push(`${missingB.length} letter bullet point(s) appear inadequately covered, capping TA at Band 5 or below.`);
      }
    } else {
      if (/\b(i believe|i strongly believe|in my opinion|in my view|i agree|i disagree|to a large extent|as far as i am concerned|from my perspective|i firmly|positive development|negative development)\b/i.test(lower)) {
        c1Pos.push("Presents a clear, identifiable position directly answering the prompt.");
        c1Score += 0.4;
      } else {
        c1Neg.push("Position is not explicitly signposted; state your stance clearly in intro, body, and conclusion (Chapter 5.2).");
        c1Score -= 0.7;
      }
      if (/\b(for example|for instance|such as|specifically|in many countries|studies show|research shows)\b/i.test(lower)) {
        c1Pos.push("Extends and supports main ideas with logical explanations and examples.");
        c1Score += 0.3;
      } else {
        c1Neg.push("Supporting examples are limited; add concrete examples to strengthen arguments.");
        c1Score -= 0.4;
      }
      if (/\b(in conclusion|to conclude|to summarise|to summarize|in summary)\b/i.test(lower) && paragraphs.length >= 3) {
        c1Pos.push("Draws a clear conclusion reinforcing the central position.");
      } else {
        c1Neg.push("Conclusion is missing or not clearly signposted.");
        c1Score -= 0.3;
      }
    }
    const c1Band = clampBand(c1Score);

    // 2. CC
    let ccScore = 6.5;
    const ccPos = [];
    const ccNeg = [];
    if (paragraphs.length >= 4) {
      ccPos.push(`Clear, logical paragraphing (${paragraphs.length} paragraphs) supporting overall progression.`);
      ccScore += 0.5;
    } else if (paragraphs.length === 3) {
      ccPos.push("Uses 3 paragraphs to organise ideas.");
      ccNeg.push("Separate distinct main ideas into 4 well-proportioned paragraphs for stronger progression.");
    } else if (paragraphs.length === 2) {
      ccScore -= 0.8;
      ccNeg.push("Limited paragraphing (only 2 paragraphs).");
    } else {
      ccScore = Math.min(ccScore, isTask1 ? 6.0 : 5.0);
      ccNeg.push(isTask1
        ? "Single block without paragraph breaks limits Task 1 CC to Band 7 or below (Chapter 4.10)."
        : "Missing paragraphing caps Task 2 Coherence & Cohesion at Band 5 (May 2023 bold descriptor; Chapter 4.10).");
    }

    const catHits = [];
    for (const [cat, markers] of Object.entries(COHESIVE_CATS)) {
      const found = markers.filter((m) => new RegExp(`\\b${m.replace(/\s+/g, "\\s+")}\\b`, "i").test(lower));
      if (found.length) catHits.push([cat, found[0]]);
    }
    if (catHits.length >= 4) {
      ccPos.push(`Varied cohesive devices across ${catHits.length} logical functions (e.g., ${catHits.slice(0, 4).map((x) => x[1]).join(", ")}).`);
      ccScore += 0.6;
    } else if (catHits.length >= 2) {
      ccPos.push("Uses basic cohesive devices to link sentences.");
      ccNeg.push("Expand variety of linking devices (contrast, cause/effect, exemplification).");
    } else {
      ccScore -= 1.0;
      ccNeg.push("Very limited use of cohesive devices; relationships between ideas are unclear.");
    }

    const refHits = lower.match(/\b(this|these|those|they|them|their|its|such|former|latter|it)\b/g) || [];
    if (refHits.length >= 5) {
      ccPos.push("Natural referencing and substitution (pronouns/demonstratives) to avoid repetition.");
      ccScore += 0.3;
    } else {
      ccNeg.push("Limited pronoun/demonstrative referencing ('this trend', 'these measures', 'they').");
      ccScore -= 0.4;
    }
    const ccBand = clampBand(ccScore);

    // 3. LR
    let lrScore = 6.5;
    const lrPos = [];
    const lrNeg = [];
    const uniqueWords = new Set(wordsLower);
    const ttr = uniqueWords.size / Math.max(1, wordsLower.length);
    const acadHits = [...uniqueWords].filter((w) => ACADEMIC_VOCAB.has(w)).sort();

    if (ttr >= 0.52 && wordsLower.length >= 120) {
      lrPos.push(`Strong lexical diversity (${Math.round(ttr * 100)}% unique words), avoiding repetition.`);
      lrScore += 0.5;
    } else if (ttr >= 0.42) {
      lrPos.push(`Adequate vocabulary range for the task (${Math.round(ttr * 100)}% lexical diversity).`);
    } else {
      lrScore -= 0.8;
      lrNeg.push(`Vocabulary is somewhat repetitive (${Math.round(ttr * 100)}% diversity); use more synonyms.`);
    }

    if (acadHits.length >= 7) {
      lrPos.push(`Effective use of less common, topic-appropriate vocabulary (e.g., ${acadHits.slice(0, 6).join(", ")}).`);
      lrScore += 0.7;
    } else if (acadHits.length >= 3) {
      lrPos.push(`Some ability to use precise topic-specific vocabulary (e.g., ${acadHits.slice(0, 4).join(", ")}).`);
      lrNeg.push("Incorporate more natural collocations and less common lexical items for Band 8+.");
      lrScore += 0.2;
    } else {
      lrScore -= 0.6;
      lrNeg.push("Relies mainly on simple vocabulary; build stronger topic-specific collocations.");
    }

    const typos = [...uniqueWords].filter((w) => COMMON_TYPOS[w]).map((w) => `'${w}' → '${COMMON_TYPOS[w]}'`);
    if (typos.length) {
      lrNeg.push(`Spelling/typo slips detected (${typos.slice(0, 4).join(", ")}); typos count as spelling errors (Chapter 4.11).`);
      lrScore -= Math.min(1.5, 0.5 * typos.length);
    } else {
      lrPos.push("No common spelling or word-formation errors detected.");
    }
    const lrBand = clampBand(lrScore);

    // 4. GRA
    let graScore = 6.5;
    const graPos = [];
    const graNeg = [];
    const avgSentLen = sentences.reduce((acc, s) => acc + s.split(/\s+/).length, 0) / numSentences;
    const structs = COMPLEX_PATTERNS.filter(([, re]) => re.test(textClean)).map(([name]) => name);

    if (structs.length >= 4) {
      graPos.push(`Wide variety of complex structures (${structs.slice(0, 4).join(", ")}).`);
      graScore += 0.8;
    } else if (structs.length >= 2) {
      graPos.push(`Mix of simple and complex structures (${structs.join(", ")}).`);
      graNeg.push("Increase variety of complex structures (conditionals, passive, relative clauses) for Band 8+.");
      graScore += 0.2;
    } else {
      graScore -= 1.0;
      graNeg.push("Limited range of grammatical structures; simple sentences predominate.");
    }

    if (avgSentLen >= 14 && avgSentLen <= 26) {
      graPos.push(`Well-controlled sentence length (avg ${avgSentLen.toFixed(1)} words/sentence).`);
      graScore += 0.3;
    } else if (avgSentLen < 11) {
      graNeg.push(`Short average sentence length (${avgSentLen.toFixed(1)} words); combine clauses into complex sentences.`);
      graScore -= 0.5;
    } else if (avgSentLen > 30) {
      graNeg.push(`Overly long sentences (avg ${avgSentLen.toFixed(1)} words) increase punctuation/run-on risk.`);
      graScore -= 0.5;
    }

    const slips = [];
    if (/\bi\b/.test(textClean)) slips.push("lowercase 'i'");
    if (/\b(people|children|students|governments)\s+is\b/i.test(lower)) slips.push("plural noun + 'is'");
    if (/\bthere\s+is\s+(many|several|numerous|a lot of)\b/i.test(lower)) slips.push("'there is' + plural");
    if (/[.!?]\s+[a-z]/.test(textClean)) slips.push("missing capital after full stop");
    if (slips.length) {
      graNeg.push(`Grammar/punctuation slips detected (${slips.join("; ")}); proofread with Step 7 checklist.`);
      graScore -= Math.min(1.5, 0.5 * slips.length);
    } else {
      graPos.push("Grammar and punctuation are generally well controlled with frequent error-free sentences.");
    }
    const graBand = clampBand(graScore);

    const ensure = (arr, msg) => (arr.length ? arr.slice(0, 3) : [msg]);
    const overall = roundHalf([c1Band, ccBand, lrBand, graBand]);

    const criteria = [
      {
        key: c1Code, name: c1Name, band: c1Band,
        comment: `Scored Band ${c1Band} in ${c1Name} (${wordCount} words).`,
        positive_features: ensure(c1Pos, "Attempts to address the given prompt."),
        negative_features: ensure(c1Neg, "Deepen precision when extending and illustrating key points."),
        descriptor_anchor: descriptorAnchor(rubricKey, c1Band, c1Code)
      },
      {
        key: "CC", name: "Coherence & Cohesion", band: ccBand,
        comment: `Scored Band ${ccBand} across ${paragraphs.length} paragraph(s) and ${catHits.length} cohesive categories.`,
        positive_features: ensure(ccPos, "Underlying coherence is discernible."),
        negative_features: ensure(ccNeg, "Maintain one clear central topic per paragraph with smooth transitions."),
        descriptor_anchor: descriptorAnchor(rubricKey, ccBand, "CC")
      },
      {
        key: "LR", name: "Lexical Resource", band: lrBand,
        comment: `Scored Band ${lrBand} with ${uniqueWords.size} unique words (${Math.round(ttr * 100)}% diversity).`,
        positive_features: ensure(lrPos, "Meaning remains generally clear."),
        negative_features: ensure(lrNeg, "Continue expanding natural academic collocations."),
        descriptor_anchor: descriptorAnchor(rubricKey, lrBand, "LR")
      },
      {
        key: "GRA", name: "Grammatical Range & Accuracy", band: graBand,
        comment: `Scored Band ${graBand} across ${numSentences} sentence(s) featuring ${structs.length} complex structure types.`,
        positive_features: ensure(graPos, "Produces accurate simple structures."),
        negative_features: ensure(graNeg, "Double-check articles, prepositions, and punctuation under timed conditions."),
        descriptor_anchor: descriptorAnchor(rubricKey, graBand, "GRA")
      }
    ];

    const sorted = [...criteria].sort((a, b) => a.band - b.band);
    return {
      overall_band: overall,
      word_count: wordCount,
      evaluator_mode: "rubric-engine",
      examiner_summary: `Estimated Overall Band ${overall.toFixed(1)} for ${task.title} (${wordCount} words). Strongest area: ${sorted[3].name} (Band ${sorted[3].band}); top priority to improve: ${sorted[0].name} (Band ${sorted[0].band}).`,
      criteria,
      actionable_tips: [
        `Priority — ${sorted[0].name} (Band ${sorted[0].band}): ${sorted[0].negative_features[0]}`,
        `Secondary — ${sorted[1].name} (Band ${sorted[1].band}): ${sorted[1].negative_features[0]}`,
        "Reserve the final 3–5 minutes for the Chapter 5 Step 7 Proofreading Checklist."
      ]
    };
  }

  function buildProgressPayload(user) {
    const allProg = load(STORE_PROGRESS, {});
    const userProg = allProg[user.username] || {};

    const buildMod = (modKey) => {
      const order = CHAPTER_ORDERS[modKey];
      const completed = order.filter((id) => Boolean(userProg[id]));
      const unlocked = [...order];
      return {
        status: "active",
        completed_chapters: completed,
        unlocked_chapters: unlocked,
        total_chapters: order.length,
        completion_percent: Math.round((completed.length / order.length) * 100)
      };
    };

    const introMod = buildMod("intro");
    const listeningMod = buildMod("listening");
    const readingMod = buildMod("reading");
    const writingMod = buildMod("writing");
    const speakingMod = buildMod("speaking");
    const vocabMod = buildMod("vocabulary");

    const allSubs = load(STORE_SUBS, {});
    const subs = (allSubs[user.username] || []).slice().sort((a, b) => b.id - a.id);

    let avgOverall = 0, bestOverall = 0, uniqueDone = 0;
    const writingAvg = { TA_TR: 0, CC: 0, LR: 0, GRA: 0 };
    const speakingAvg = { FC: 0, LR: 0, GRA: 0, PR: 0 };

    if (subs.length) {
      avgOverall = Math.round((subs.reduce((a, s) => a + s.overall_band, 0) / subs.length) * 100) / 100;
      bestOverall = Math.max(...subs.map((s) => s.overall_band));
      uniqueDone = new Set(subs.map((s) => s.task_id)).size;

      const wSubs = subs.filter((s) => (s.module_id || "writing") === "writing");
      if (wSubs.length) {
        writingAvg.TA_TR = Math.round((wSubs.reduce((a, s) => a + s.c1_band, 0) / wSubs.length) * 10) / 10;
        writingAvg.CC = Math.round((wSubs.reduce((a, s) => a + s.cc_band, 0) / wSubs.length) * 10) / 10;
        writingAvg.LR = Math.round((wSubs.reduce((a, s) => a + s.lr_band, 0) / wSubs.length) * 10) / 10;
        writingAvg.GRA = Math.round((wSubs.reduce((a, s) => a + s.gra_band, 0) / wSubs.length) * 10) / 10;
      }

      const spSubs = subs.filter((s) => s.module_id === "speaking");
      if (spSubs.length) {
        speakingAvg.FC = Math.round((spSubs.reduce((a, s) => a + s.c1_band, 0) / spSubs.length) * 10) / 10;
        speakingAvg.LR = Math.round((spSubs.reduce((a, s) => a + s.cc_band, 0) / spSubs.length) * 10) / 10;
        speakingAvg.GRA = Math.round((spSubs.reduce((a, s) => a + s.lr_band, 0) / spSubs.length) * 10) / 10;
        speakingAvg.PR = Math.round((spSubs.reduce((a, s) => a + s.gra_band, 0) / spSubs.length) * 10) / 10;
      }
    }

    const totalPractice = (window.IELTS_LISTENING_SETS || []).length +
      (window.IELTS_READING_PASSAGES || []).length +
      (window.IELTS_WRITING_MODULE?.practiceTasks || []).length +
      ((window.IELTS_SPEAKING_MODULE?.practiceSets || []).length * 3);

    return {
      user: { username: user.username, full_name: user.full_name, target_band: user.target_band },
      modules: {
        intro: introMod,
        listening: listeningMod,
        reading: readingMod,
        writing: writingMod,
        speaking: speakingMod,
        vocabulary: vocabMod
      },
      stats: {
        total_submissions: subs.length,
        unique_tasks_completed: uniqueDone,
        total_practice_tasks: totalPractice,
        avg_overall_band: avgOverall,
        best_overall_band: bestOverall,
        criteria_averages: writingAvg,
        writing_criteria_averages: writingAvg,
        speaking_criteria_averages: speakingAvg
      },
      submissions: subs,
      server_gemini_configured: false
    };
  }

  function getAuthUser(token) {
    if (!token) return null;
    const sessions = load(STORE_SESSIONS, {});
    const username = sessions[token];
    if (!username) return null;
    const users = load(STORE_USERS, {});
    return users[username] || null;
  }

  async function handle(path, options = {}, token = null) {
    const body = options.body ? JSON.parse(options.body) : {};

    if (path === "/api/auth/register") {
      const username = String(body.username || "").trim().toLowerCase();
      const full_name = String(body.full_name || "").trim();
      const password = String(body.password || "");
      const target_band = Number(body.target_band || 7.5);
      if (username.length < 3 || !/^[a-z0-9_.]+$/.test(username)) throw new Error("Username minimal 3 karakter (huruf, angka, titik, atau underscore).");
      if (full_name.length < 2) throw new Error("Nama lengkap minimal 2 karakter.");
      if (password.length < 4) throw new Error("Password minimal 4 karakter.");

      const users = load(STORE_USERS, {});
      if (users[username]) throw new Error("Username sudah terdaftar. Silakan login atau pilih username lain.");
      const salt = randomToken().slice(0, 16);
      const pwHash = await sha256Hex(salt + ":" + password);
      users[username] = { username, full_name, target_band, salt, pwHash, created_at: new Date().toISOString() };
      save(STORE_USERS, users);

      const newToken = randomToken();
      const sessions = load(STORE_SESSIONS, {});
      sessions[newToken] = username;
      save(STORE_SESSIONS, sessions);
      return { token: newToken, user: { username, full_name, target_band } };
    }

    if (path === "/api/auth/login") {
      const username = String(body.username || "").trim().toLowerCase();
      const password = String(body.password || "");
      const users = load(STORE_USERS, {});
      const u = users[username];
      if (!u) throw new Error("Username atau password salah.");
      const pwHash = await sha256Hex(u.salt + ":" + password);
      if (pwHash !== u.pwHash) throw new Error("Username atau password salah.");

      const newToken = randomToken();
      const sessions = load(STORE_SESSIONS, {});
      sessions[newToken] = username;
      save(STORE_SESSIONS, sessions);
      return { token: newToken, user: { username: u.username, full_name: u.full_name, target_band: u.target_band } };
    }

    if (path === "/api/auth/logout") {
      if (token) {
        const sessions = load(STORE_SESSIONS, {});
        delete sessions[token];
        save(STORE_SESSIONS, sessions);
      }
      return { ok: true };
    }

    const user = getAuthUser(token);
    if (!user) throw new Error("Sesi habis. Silakan login kembali.");

    if (path === "/api/progress") {
      return buildProgressPayload(user);
    }

    if (path === "/api/progress/complete") {
      const modId = String(body.module_id || "writing");
      const order = CHAPTER_ORDERS[modId];
      if (!order) throw new Error("Modul tidak valid.");
      const chId = String(body.chapter_id || "");
      const idx = order.indexOf(chId);
      if (idx === -1) throw new Error("Bab tidak valid.");
      const allProg = load(STORE_PROGRESS, {});
      const userProg = allProg[user.username] || {};
      userProg[chId] = userProg[chId] || new Date().toISOString();
      allProg[user.username] = userProg;
      save(STORE_PROGRESS, allProg);
      return buildProgressPayload(user);
    }

    if (path === "/api/listening/submit") {
      const setId = String(body.set_id || "");
      const answers = body.answers || {};
      const durationSec = Number(body.duration_seconds || 0);
      const set = (window.IELTS_LISTENING_SETS || []).find((s) => s.id === setId);
      if (!set) throw new Error("Paket Listening tidak ditemukan.");

      const allProg = load(STORE_PROGRESS, {});
      const userProg = allProg[user.username] || {};

      const norm = (s) => String(s || "").trim().toLowerCase().replace(/\s+/g, " ");
      let correctCount = 0;

      // Support multi-item "in any order" groups (e.g. Set 9 Q16-18 and Q19-20)
      const matchedInGroup = {};
      if (set.anyOrderGroups) {
        for (const grp of set.anyOrderGroups) {
          const grpQs = set.questions.filter((q) => grp.includes(q.qNum));
          const usedPool = new Set();
          for (const qNum of grp) {
            const uNorm = norm(answers[qNum]);
            let ok = false;
            if (uNorm) {
              for (const cand of grpQs) {
                if (usedPool.has(cand.qNum)) continue;
                if (cand.accepted.some((a) => norm(a) === uNorm)) {
                  usedPool.add(cand.qNum);
                  ok = true;
                  break;
                }
              }
            }
            matchedInGroup[qNum] = ok;
          }
        }
      }

      const items = set.questions.map((q) => {
        const userAns = String(answers[q.qNum] || "").trim();
        const uNorm = norm(userAns);
        const isCorrect = (q.qNum in matchedInGroup)
          ? matchedInGroup[q.qNum]
          : (Boolean(uNorm) && q.accepted.some((a) => norm(a) === uNorm));
        if (isCorrect) correctCount += 1;
        return {
          qNum: q.qNum,
          userAnswer: userAns || "(kosong)",
          officialAnswer: q.officialAnswer,
          isCorrect,
          explanation: q.explanation,
          timestampSec: q.timestampSec
        };
      });

      const total = set.questions.length;
      const pct = total ? correctCount / total : 0;
      const equiv40 = Math.round(pct * 40);
      const bandFrom40 = (n) => {
        if (n >= 39) return 9.0;
        if (n >= 37) return 8.5;
        if (n >= 35) return 8.0;
        if (n >= 32) return 7.5;
        if (n >= 30) return 7.0;
        if (n >= 26) return 6.5;
        if (n >= 23) return 6.0;
        if (n >= 18) return 5.5;
        if (n >= 16) return 5.0;
        if (n >= 13) return 4.5;
        if (n >= 10) return 4.0;
        return 3.5;
      };
      const overallBand = bandFrom40(equiv40);

      const feedback = {
        overall_band: overallBand,
        correct_count: correctCount,
        total_questions: total,
        accuracy_percent: Math.round(pct * 100),
        duration_seconds: durationSec,
        evaluator_mode: "listening-key",
        items
      };

      const allSubs = load(STORE_SUBS, {});
      const userSubs = allSubs[user.username] || [];
      const subId = Date.now();
      userSubs.push({
        id: subId,
        module_id: "listening",
        task_id: set.id,
        task_number: set.num,
        task_title: `Listening Track 0${set.num}: ${set.title} (${set.partLabel})`,
        essay_text: `${correctCount}/${total} correct (${Math.round(pct * 100)}%)`,
        word_count: total,
        duration_seconds: durationSec,
        overall_band: overallBand,
        c1_code: "LS",
        c1_band: correctCount,
        cc_band: total,
        lr_band: Math.round(pct * 100),
        gra_band: 0,
        evaluator_mode: "listening-key",
        feedback,
        created_at: new Date().toISOString()
      });
      allSubs[user.username] = userSubs;
      save(STORE_SUBS, allSubs);

      userProg.ls4 = userProg.ls4 || new Date().toISOString();
      allProg[user.username] = userProg;
      save(STORE_PROGRESS, allProg);

      return { submission_id: subId, feedback, progress: buildProgressPayload(user) };
    }

    if (path === "/api/vocabulary/submit") {
      const mode = String(body.mode || "full");
      const fb = body.feedback || {};
      const durationSec = Number(body.duration_seconds || fb.duration_seconds || 0);
      const correctCount = Number(fb.correct_count || 0);
      const total = Number(fb.total_questions || 10);
      const percent = Number(fb.percent || 0);
      const overallBand = Number(fb.overall_band || 5.0);

      const allSubs = load(STORE_SUBS, {});
      const userSubs = allSubs[user.username] || [];
      const subId = Date.now();
      userSubs.push({
        id: subId,
        module_id: "vocabulary",
        task_id: `vc5-${mode}`,
        task_number: 5,
        task_title: fb.mode_label || "Vocabulary Practice Lab",
        essay_text: `${correctCount}/${total} correct (${percent}%)`,
        word_count: total,
        duration_seconds: durationSec,
        overall_band: overallBand,
        c1_code: "VC",
        c1_band: correctCount,
        cc_band: total,
        lr_band: percent,
        gra_band: 0,
        evaluator_mode: "vocabulary-quiz",
        feedback: fb,
        created_at: new Date().toISOString()
      });
      allSubs[user.username] = userSubs;
      save(STORE_SUBS, allSubs);

      const allProg = load(STORE_PROGRESS, {});
      const userProg = allProg[user.username] || {};
      userProg.vc5 = userProg.vc5 || new Date().toISOString();
      allProg[user.username] = userProg;
      save(STORE_PROGRESS, allProg);

      return { submission_id: subId, feedback: fb, progress: buildProgressPayload(user) };
    }

    if (path === "/api/reading/submit") {
      const setId = String(body.set_id || "");
      const answers = body.answers || {};
      const durationSec = Number(body.duration_seconds || 0);
      const passage = (window.IELTS_READING_PASSAGES || []).find((p) => p.id === setId);
      if (!passage) throw new Error("Paket Reading tidak ditemukan.");

      const allProg = load(STORE_PROGRESS, {});
      const userProg = allProg[user.username] || {};

      const norm = (s) => String(s || "").trim().toLowerCase().replace(/\s+/g, " ");
      let correctCount = 0;
      const items = passage.questions.map((q) => {
        const userAns = String(answers[q.qNum] || "").trim();
        const uNorm = norm(userAns);
        const isCorrect = Boolean(uNorm) && q.accepted.some((a) => norm(a) === uNorm);
        if (isCorrect) correctCount += 1;
        return {
          qNum: q.qNum,
          userAnswer: userAns || "(kosong)",
          officialAnswer: q.officialAnswer,
          isCorrect,
          explanation: q.explanation
        };
      });

      const total = passage.questions.length;
      const pct = total ? correctCount / total : 0;
      const equiv40 = Math.round(pct * 40);
      const bandFrom40 = (n) => {
        if (n >= 39) return 9.0;
        if (n >= 37) return 8.5;
        if (n >= 35) return 8.0;
        if (n >= 33) return 7.5;
        if (n >= 30) return 7.0;
        if (n >= 27) return 6.5;
        if (n >= 23) return 6.0;
        if (n >= 19) return 5.5;
        if (n >= 15) return 5.0;
        if (n >= 11) return 4.5;
        if (n >= 8) return 4.0;
        return 3.5;
      };
      const overallBand = bandFrom40(equiv40);

      const feedback = {
        overall_band: overallBand,
        correct_count: correctCount,
        total_questions: total,
        accuracy_percent: Math.round(pct * 100),
        duration_seconds: durationSec,
        evaluator_mode: "reading-key",
        items
      };

      const allSubs = load(STORE_SUBS, {});
      const userSubs = allSubs[user.username] || [];
      const subId = Date.now();
      userSubs.push({
        id: subId,
        module_id: "reading",
        task_id: passage.id,
        task_number: passage.num,
        task_title: `Reading Set ${passage.num}: ${passage.title} (${passage.typeLabel})`,
        essay_text: `${correctCount}/${total} correct (${Math.round(pct * 100)}%)`,
        word_count: total,
        duration_seconds: durationSec,
        overall_band: overallBand,
        c1_code: "RD",
        c1_band: correctCount,
        cc_band: total,
        lr_band: Math.round(pct * 100),
        gra_band: 0,
        evaluator_mode: "reading-key",
        feedback,
        created_at: new Date().toISOString()
      });
      allSubs[user.username] = userSubs;
      save(STORE_SUBS, allSubs);

      userProg.rd4 = userProg.rd4 || new Date().toISOString();
      allProg[user.username] = userProg;
      save(STORE_PROGRESS, allProg);

      return { submission_id: subId, feedback, progress: buildProgressPayload(user) };
    }

    if (path === "/api/speaking/submit") {
      const setId = String(body.set_id || "");
      const partNumber = Number(body.part_number || 1);
      const transcript = String(body.transcript || "").trim();
      const durationSec = Number(body.duration_seconds || 0);
      const audioBase64 = body.audio_base64 || null;
      const audioMime = body.audio_mime || null;
      const avgConfidence = Number(body.avg_confidence || 0);
      const apiKey = String(body.gemini_api_key || "").trim();

      const set = (window.IELTS_SPEAKING_MODULE?.practiceSets || []).find((s) => s.id === setId);
      if (!set) throw new Error("Practice Set Speaking tidak ditemukan.");
      if (!transcript && !audioBase64) throw new Error("Rekam suara atau isi transkrip terlebih dahulu sebelum submit.");

      const allProg = load(STORE_PROGRESS, {});
      const userProg = allProg[user.username] || {};

      const feedback = await window.SpeakingEvaluator.evaluate({
        set, partNumber, transcript, durationSec, audioBase64, audioMime, avgConfidence, apiKey
      });

      const cMap = Object.fromEntries(feedback.criteria.map((c) => [c.key, c.band]));
      const allSubs = load(STORE_SUBS, {});
      const userSubs = allSubs[user.username] || [];
      const subId = Date.now();
      userSubs.push({
        id: subId,
        module_id: "speaking",
        task_id: `${set.id}-p${partNumber}`,
        task_number: partNumber,
        task_title: `Speaking Set ${set.number} (Part ${partNumber}) — ${set.title}`,
        essay_text: transcript || "(Audio-only submission evaluated via Gemini Audio)",
        word_count: feedback.word_count || 0,
        duration_seconds: durationSec,
        overall_band: feedback.overall_band,
        c1_code: "FC",
        c1_band: cMap.FC || 5,
        cc_band: cMap.LR || 5,
        lr_band: cMap.GRA || 5,
        gra_band: cMap.PR || 5,
        evaluator_mode: feedback.evaluator_mode,
        feedback,
        created_at: new Date().toISOString()
      });
      allSubs[user.username] = userSubs;
      save(STORE_SUBS, allSubs);

      userProg.sp5 = userProg.sp5 || new Date().toISOString();
      allProg[user.username] = userProg;
      save(STORE_PROGRESS, allProg);

      return { submission_id: subId, feedback, progress: buildProgressPayload(user) };
    }

    if (path === "/api/practice/submit") {
      const taskId = String(body.task_id || "");
      const essayText = String(body.essay_text || "").trim();
      const durationSec = Number(body.duration_seconds || 0);
      const apiKey = String(body.gemini_api_key || "").trim();
      const task = (window.IELTS_WRITING_MODULE?.practiceTasks || []).find((t) => t.id === taskId);
      if (!task) throw new Error("Soal latihan tidak ditemukan.");
      if (!essayText) throw new Error("Tuliskan jawaban Anda terlebih dahulu sebelum submit.");

      const allProg = load(STORE_PROGRESS, {});
      const userProg = allProg[user.username] || {};

      const wc = (essayText.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || []).length;
      let feedback;
      if (apiKey) {
        try {
          feedback = await callGeminiDirect(task, essayText, wc, apiKey);
        } catch (err) {
          feedback = rubricEvaluate(task, essayText, wc);
          feedback.ai_fallback_note = `Gemini API unavailable (${err.message}); evaluated with built-in IELTS May 2023 Rubric Engine.`;
        }
      } else {
        feedback = rubricEvaluate(task, essayText, wc);
      }

      const cMap = Object.fromEntries(feedback.criteria.map((c) => [c.key, c.band]));
      const c1Code = task.taskNumber === 1 ? "TA" : "TR";
      const allSubs = load(STORE_SUBS, {});
      const userSubs = allSubs[user.username] || [];
      const subId = Date.now();
      userSubs.push({
        id: subId,
        task_id: task.id,
        task_number: task.taskNumber,
        task_title: task.title,
        essay_text: essayText,
        word_count: wc,
        duration_seconds: durationSec,
        overall_band: feedback.overall_band,
        c1_code: c1Code,
        c1_band: cMap[c1Code] || 5,
        cc_band: cMap.CC || 5,
        lr_band: cMap.LR || 5,
        gra_band: cMap.GRA || 5,
        evaluator_mode: feedback.evaluator_mode,
        feedback,
        created_at: new Date().toISOString()
      });
      allSubs[user.username] = userSubs;
      save(STORE_SUBS, allSubs);

      userProg.ch6 = userProg.ch6 || new Date().toISOString();
      allProg[user.username] = userProg;
      save(STORE_PROGRESS, allProg);

      return { submission_id: subId, feedback, progress: buildProgressPayload(user) };
    }

    throw new Error("Endpoint tidak ditemukan.");
  }

  return { handle };
})();
