// IELTS Speaking AI Examiner (Multimodal Gemini Audio + Built-in Speaking Band Descriptor Engine)
window.SpeakingEvaluator = (() => {
  const DISCOURSE_MARKERS = [
    "actually", "well", "to be honest", "first of all", "firstly", "secondly", "moreover",
    "on top of that", "on the other hand", "however", "whereas", "for example", "for instance",
    "in my opinion", "i would say", "that's a good question", "that's a great question",
    "in the long run", "as a result", "consequently", "personally", "in particular",
    "overall", "to sum up", "basically", "generally speaking", "it seems likely"
  ];

  const SPOKEN_COLLOCATIONS = [
    "passionate about", "in the long run", "lasting impression", "role model", "work-life balance",
    "job satisfaction", "cultural heritage", "local community", "daily routine", "quality time",
    "hands-on experience", "wide range", "significant impact", "take into account", "make a difference",
    "broaden my horizons", "cutting-edge", "sedentary lifestyle", "public health", "balanced diet",
    "social media", "artificial intelligence", "remote working", "career path", "personal growth",
    "vivid memory", "close-knit", "afford", "preserve", "sustainable", "enthusiastic", "rewarding",
    "challenging", "fascinating", "memorable", "unforgettable", "beneficial", "drawback"
  ];

  const FILLERS_RE = /\b(um+|uh+|er+|erm+|hmm+)\b/gi;

  const COMPLEX_PATTERNS = [
    ["conditionals / hypotheticals", /\b(if\s+[^.,;]{3,60}\b(would|could|might|will)|i would love to|i'd say)\b/i],
    ["relative clauses", /\b(which|who|where|whose|that)\s+[a-z]+/i],
    ["contrast / concession", /\b(although|even though|whereas|while|despite|on the other hand|however)\b/i],
    ["cause & reason clauses", /\b(because|since|so that|in order to|due to)\b/i],
    ["perfect / continuous aspect", /\b(have|has|had)\s+(been\s+)?[a-z]+(ed|en|wn|ng)\b/i],
    ["modals & hedging", /\b(might|could|should|would|tend to|seems? likely|probably)\b/i]
  ];

  const clampBand = (v) => Math.max(1, Math.min(9, Math.round(v)));
  const roundHalf = (arr) => Math.round((arr.reduce((a, b) => a + b, 0) / arr.length) * 2) / 2;

  function descriptorAnchor(band, critKey) {
    const rows = window.IELTS_SPEAKING_MODULE?.bandDescriptors || [];
    const row = rows.find((r) => r.band === band);
    if (!row) return `Band ${band}`;
    const map = { FC: "fc", LR: "lr", GRA: "gra", PR: "pr" };
    return `Band ${band}: ${row[map[critKey]] || ""}`;
  }

  async function callGeminiAudioExaminer({ set, partNumber, transcript, durationSec, audioBase64, audioMime, apiKey }) {
    const partLabel = partNumber === 1 ? "Part 1 (Introduction & Interview)" : partNumber === 2 ? "Part 2 (2-Minute Long Turn)" : "Part 3 (Abstract Discussion)";
    const promptText = `You are a certified senior IELTS Speaking Examiner evaluating a candidate's spoken response strictly according to the official IELTS Speaking Band Descriptors (Bands 0–9).

TASK:
- Practice Set: ${set.title}
- Section: ${partLabel}
- Recording duration: ${durationSec} seconds
- Speaking Focus: ${set.speakingFocus}
- Auto-transcript (reference): """${transcript || "(Audio only — listen directly to the attached audio)"}"""

ASSESS ALL 4 OFFICIAL IELTS SPEAKING CRITERIA (integer Band 1–9 each):
1. FC — Fluency & Coherence (speech rate, continuity, hesitation, discourse markers, topic development)
2. LR — Lexical Resource (range, collocations, idiomaticity, paraphrasing, appropriacy)
3. GRA — Grammatical Range & Accuracy (simple vs complex structures, conditionals/clauses, error density)
4. PR — Pronunciation (chunking, rhythm, word/sentence stress, intonation, phoneme clarity, intelligibility)

Return ONLY valid JSON:
{
  "examiner_summary": "2-3 sentence holistic assessment",
  "criteria": [
    {"key": "FC", "name": "Fluency & Coherence", "band": 7, "comment": "...", "positive_features": ["...", "..."], "negative_features": ["...", "..."], "descriptor_anchor": "Band 7: ..."},
    {"key": "LR", "name": "Lexical Resource", "band": 7, "comment": "...", "positive_features": ["...", "..."], "negative_features": ["...", "..."], "descriptor_anchor": "Band 7: ..."},
    {"key": "GRA", "name": "Grammatical Range & Accuracy", "band": 7, "comment": "...", "positive_features": ["...", "..."], "negative_features": ["...", "..."], "descriptor_anchor": "Band 7: ..."},
    {"key": "PR", "name": "Pronunciation", "band": 7, "comment": "...", "positive_features": ["...", "..."], "negative_features": ["...", "..."], "descriptor_anchor": "Band 7: ..."}
  ],
  "actionable_tips": ["Tip 1", "Tip 2", "Tip 3"]
}`;

    const parts = [{ text: promptText }];
    if (audioBase64 && audioMime) {
      parts.push({ inlineData: { mimeType: audioMime, data: audioBase64 } });
    }

    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts }],
        generationConfig: { temperature: 0.2, responseMimeType: "application/json" }
      })
    });
    if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`);
    const data = await res.json();
    let txt = data.candidates[0].content.parts[0].text.trim();
    txt = txt.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
    const parsed = JSON.parse(txt);
    const bands = parsed.criteria.map((c) => {
      c.band = clampBand(Number(c.band) || 6);
      if (!c.descriptor_anchor) c.descriptor_anchor = descriptorAnchor(c.band, c.key);
      return c.band;
    });
    parsed.overall_band = roundHalf(bands);
    parsed.evaluator_mode = audioBase64 ? "gemini-audio-ai" : "gemini-ai";
    return parsed;
  }

  function rubricEvaluate({ set, partNumber, transcript, durationSec, avgConfidence }) {
    const text = (transcript || "").trim();
    const lower = text.toLowerCase();
    const words = text.match(/[A-Za-z]+(?:['’-][A-Za-z]+)?/g) || [];
    const wordsLower = words.map((w) => w.toLowerCase());
    const wordCount = words.length;
    const mins = Math.max(durationSec / 60, 0.15);
    const wpm = Math.round(wordCount / mins);

    // Target length by Part
    const targetSec = partNumber === 2 ? 95 : 45;
    const targetWords = partNumber === 2 ? 170 : 75;

    if (wordCount < 8) {
      const criteria = [
        ["FC", "Fluency & Coherence"],
        ["LR", "Lexical Resource"],
        ["GRA", "Grammatical Range & Accuracy"],
        ["PR", "Pronunciation"]
      ].map(([key, name]) => ({
        key, name, band: 2,
        comment: `Only ${wordCount} recognisable word(s) were captured (${durationSec}s). Record a fuller spoken response so the examiner can assess your fluency, vocabulary, grammar, and pronunciation.`,
        positive_features: ["Started a voice recording session in the Speaking Practice Studio."],
        negative_features: [
          "Sample is far too short to evaluate connected speech, lexical flexibility, or grammatical control.",
          "Check microphone permissions and speak clearly in English (or verify the transcript before submitting)."
        ],
        descriptor_anchor: descriptorAnchor(2, key)
      }));
      return {
        overall_band: 2.0,
        word_count: wordCount,
        wpm,
        duration_seconds: durationSec,
        evaluator_mode: "rubric-engine",
        examiner_summary: `Only ${wordCount} word(s) were captured over ${durationSec}s. Aim to speak for ${partNumber === 2 ? "1.5–2 full minutes" : "at least 45–90 seconds"} with clear, extended ideas.`,
        criteria,
        actionable_tips: [
          "Ensure your microphone is unmuted and speak clearly at a steady pace.",
          partNumber === 2 ? "Use the 60-Second Cue Card Blueprint (5 Ws + 1 H) so your talk reaches the full 2 minutes." : "Extend every answer to 3–4 sentences with reasons and examples.",
          "Optionally add a Gemini API Key in AI Examiner Settings for direct raw-audio pronunciation evaluation."
        ]
      };
    }

    // 1. FLUENCY & COHERENCE (FC)
    let fcScore = 6.3;
    const fcPos = [];
    const fcNeg = [];

    if (durationSec >= targetSec && wordCount >= targetWords) {
      fcPos.push(`Demonstrates willingness and ability to speak at length (${durationSec}s, ${wordCount} words).`);
      fcScore += 0.6;
    } else if (wordCount >= Math.floor(targetWords * 0.6)) {
      fcPos.push(`Produces a moderately extended response (${durationSec}s, ${wordCount} words).`);
      fcNeg.push(`Try extending your turn further (aim for ${partNumber === 2 ? "110–120s" : "60–90s"}) with concrete examples and reflections.`);
    } else {
      fcScore -= 1.0;
      fcNeg.push(`Response is too brief (${durationSec}s, ${wordCount} words) for Part ${partNumber}, limiting Fluency & Coherence.`);
    }

    if (wpm >= 110 && wpm <= 165) {
      fcPos.push(`Natural, steady speech rate (~${wpm} WPM), making ideas easy for the listener to follow.`);
      fcScore += 0.4;
    } else if (wpm < 90) {
      fcScore -= 0.7;
      fcNeg.push(`Slow speech rate (~${wpm} WPM) suggests noticeable pausing while searching for words or grammar.`);
    } else if (wpm > 185) {
      fcScore -= 0.4;
      fcNeg.push(`Very rapid speech rate (~${wpm} WPM); rushing can reduce clarity and increase pronunciation/grammar slips.`);
    }

    const dmHits = DISCOURSE_MARKERS.filter((m) => new RegExp(`\\b${m.replace(/\s+/g, "\\s+")}\\b`, "i").test(lower));
    if (dmHits.length >= 4) {
      fcPos.push(`Flexible use of spoken discourse markers and signposts (e.g., '${dmHits.slice(0, 4).join("', '")}').`);
      fcScore += 0.5;
    } else if (dmHits.length >= 2) {
      fcPos.push(`Uses basic spoken discourse markers ('${dmHits.join("', '")}') to link ideas.`);
      fcNeg.push("Incorporate a wider variety of natural signposts ('On top of that', 'That's a great question', 'Whereas').");
    } else {
      fcScore -= 0.7;
      fcNeg.push("Limited use of spoken discourse markers; add clear signposts to guide the examiner through your ideas.");
    }

    const fillerHits = (text.match(FILLERS_RE) || []).length;
    if (fillerHits >= 4) {
      fcScore -= 0.6;
      fcNeg.push(`Frequent hesitation fillers detected (${fillerHits} instances of 'um/uh/er'); use natural thinking phrases instead.`);
    }
    const fcBand = clampBand(fcScore);

    // 2. LEXICAL RESOURCE (LR)
    let lrScore = 6.3;
    const lrPos = [];
    const lrNeg = [];
    const unique = new Set(wordsLower);
    const ttr = unique.size / Math.max(1, wordCount);
    const kwHits = (set.keywords || []).filter((k) => lower.includes(k));
    const collHits = SPOKEN_COLLOCATIONS.filter((c) => lower.includes(c));

    if (ttr >= 0.52 && wordCount >= 70) {
      lrPos.push(`Good lexical variety (${Math.round(ttr * 100)}% unique words), avoiding repetitive phrasing.`);
      lrScore += 0.5;
    } else if (ttr < 0.42) {
      lrScore -= 0.7;
      lrNeg.push(`Noticeable repetition in vocabulary (${Math.round(ttr * 100)}% diversity); practise paraphrasing key terms.`);
    } else {
      lrPos.push(`Sufficient vocabulary range (${Math.round(ttr * 100)}% lexical diversity) to discuss the topic clearly.`);
    }

    if (kwHits.length >= 4) {
      lrPos.push(`Relevant topic-specific vocabulary used naturally (${kwHits.slice(0, 5).join(", ")}).`);
      lrScore += 0.4;
    } else {
      lrNeg.push("Expand topic-specific vocabulary directly tied to the prompt theme rather than relying on general words.");
      lrScore -= 0.4;
    }

    if (collHits.length >= 3) {
      lrPos.push(`Effective use of natural collocations and idiomatic expressions ('${collHits.slice(0, 3).join("', '")}').`);
      lrScore += 0.6;
    } else {
      lrNeg.push("Add more natural collocations and less common idiomatic phrases (e.g., 'in the long run', 'lasting impression') to reach Band 7–8.");
    }
    const lrBand = clampBand(lrScore);

    // 3. GRAMMATICAL RANGE & ACCURACY (GRA)
    let graScore = 6.3;
    const graPos = [];
    const graNeg = [];
    const structs = COMPLEX_PATTERNS.filter(([, re]) => re.test(text)).map(([name]) => name);

    if (structs.length >= 4) {
      graPos.push(`Flexible mix of simple and complex structures (${structs.slice(0, 4).join(", ")}).`);
      graScore += 0.8;
    } else if (structs.length >= 2) {
      graPos.push(`Uses some complex structures (${structs.join(", ")}).`);
      graNeg.push("Weave in more conditionals ('If I had the chance, I would...') and contrasting clauses ('whereas', 'although') for Band 7–8.");
      graScore += 0.2;
    } else {
      graScore -= 0.9;
      graNeg.push("Relies mostly on simple sentence forms; subordinate clauses and complex structures are rare.");
    }

    const slips = [];
    if (/\b(i am not agree|i am agree)\b/i.test(lower)) slips.push("'I am agree' instead of 'I agree'");
    if (/\b(people|children|students)\s+is\b/i.test(lower)) slips.push("subject-verb agreement with plural subject");
    if (/\bmore\s+(better|easier|harder|bigger)\b/i.test(lower)) slips.push("double comparative ('more better')");
    if (slips.length) {
      graNeg.push(`Spoken grammar slips noticed (${slips.join("; ")}); self-correct briefly and keep going.`);
      graScore -= Math.min(1.2, 0.5 * slips.length);
    } else {
      graPos.push("Frequent error-free utterances that maintain clear meaning throughout.");
    }
    const graBand = clampBand(graScore);

    // 4. PRONUNCIATION (PR)
    let prScore = 6.4;
    const prPos = [];
    const prNeg = [];
    const conf = typeof avgConfidence === "number" && avgConfidence > 0 ? avgConfidence : 0.86;

    if (conf >= 0.88) {
      prPos.push(`High speech-recognition intelligibility (${Math.round(conf * 100)}% clarity score), indicating clear word/phoneme articulation.`);
      prScore += 0.6;
    } else if (conf >= 0.78) {
      prPos.push(`Generally easy to understand (${Math.round(conf * 100)}% clarity score) with steady articulation.`);
      prNeg.push("Occasional words were less clearly articulated; focus on clear final consonants and word stress.");
    } else {
      prScore -= 0.8;
      prNeg.push(`Lower articulation clarity (${Math.round(conf * 100)}% recognition confidence); slow down slightly and stress key syllables clearly.`);
    }

    if (wpm >= 110 && wpm <= 165) {
      prPos.push("Steady pacing supports natural chunking and stress-timed rhythm.");
      prScore += 0.3;
    } else {
      prNeg.push("Rhythm and chunking can be strengthened by maintaining a calm, steady pace with natural pauses between thought groups.");
    }
    prNeg.push("Tip: Replay your recording above to self-check intonation, or add a Gemini API Key in Settings for full acoustic phoneme/intonation evaluation.");
    const prBand = clampBand(prScore);

    const ensure = (arr, msg) => (arr.length ? arr.slice(0, 3) : [msg]);
    const overall = roundHalf([fcBand, lrBand, graBand, prBand]);
    const criteria = [
      {
        key: "FC", name: "Fluency & Coherence", band: fcBand,
        comment: `Scored Band ${fcBand} (${durationSec}s, ${wordCount} words, ~${wpm} WPM, ${dmHits.length} discourse marker(s)).`,
        positive_features: ensure(fcPos, "Maintains communicative flow."),
        negative_features: ensure(fcNeg, "Continue extending ideas with varied spoken signposts."),
        descriptor_anchor: descriptorAnchor(fcBand, "FC")
      },
      {
        key: "LR", name: "Lexical Resource", band: lrBand,
        comment: `Scored Band ${lrBand} (${unique.size} unique words, ${Math.round(ttr * 100)}% lexical diversity, ${collHits.length} natural collocation(s)).`,
        positive_features: ensure(lrPos, "Conveys meaning clearly on familiar topics."),
        negative_features: ensure(lrNeg, "Broaden topic-specific collocations and natural paraphrasing."),
        descriptor_anchor: descriptorAnchor(lrBand, "LR")
      },
      {
        key: "GRA", name: "Grammatical Range & Accuracy", band: graBand,
        comment: `Scored Band ${graBand} with ${structs.length} complex grammatical structure category(ies) detected.`,
        positive_features: ensure(graPos, "Produces accurate basic sentence forms."),
        negative_features: ensure(graNeg, "Practise accurate articles, verb tenses, and hypotheticals."),
        descriptor_anchor: descriptorAnchor(graBand, "GRA")
      },
      {
        key: "PR", name: "Pronunciation", band: prBand,
        comment: `Scored Band ${prBand} based on pacing (~${wpm} WPM) and speech clarity (${Math.round(conf * 100)}%).`,
        positive_features: ensure(prPos, "Generally intelligible throughout the turn."),
        negative_features: ensure(prNeg, "Focus on sentence stress, chunking, and rising/falling intonation."),
        descriptor_anchor: descriptorAnchor(prBand, "PR")
      }
    ];

    const sorted = [...criteria].sort((a, b) => a.band - b.band);
    return {
      overall_band: overall,
      word_count: wordCount,
      wpm,
      duration_seconds: durationSec,
      evaluator_mode: "rubric-engine",
      examiner_summary: `Estimated Speaking Band ${overall.toFixed(1)} for ${set.title} — Part ${partNumber} (${durationSec}s, ${wordCount} words, ~${wpm} WPM). Strongest area: ${sorted[3].name} (Band ${sorted[3].band}); top priority to raise your band: ${sorted[0].name} (Band ${sorted[0].band}).`,
      criteria,
      actionable_tips: [
        `Priority — ${sorted[0].name} (Band ${sorted[0].band}): ${sorted[0].negative_features[0]}`,
        `Secondary — ${sorted[1].name} (Band ${sorted[1].band}): ${sorted[1].negative_features[0]}`,
        "Replay your own audio recording and re-answer the toughest question immediately with stronger signposts."
      ]
    };
  }

  async function evaluate(params) {
    const apiKey = (params.apiKey || "").trim();
    if (apiKey) {
      try {
        const res = await callGeminiAudioExaminer(params);
        const wc = ((params.transcript || "").match(/[A-Za-z]+(?:['’-][A-Za-z]+)?/g) || []).length;
        res.word_count = wc;
        res.duration_seconds = params.durationSec;
        return res;
      } catch (err) {
        const fb = rubricEvaluate(params);
        fb.ai_fallback_note = `Gemini Audio API unavailable (${err.message}); evaluated with built-in IELTS Speaking Rubric Engine.`;
        return fb;
      }
    }
    return rubricEvaluate(params);
  }

  return { evaluate };
})();
