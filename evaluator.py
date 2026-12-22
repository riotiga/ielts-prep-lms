"""AI IELTS Writing Examiner Agent.

Supports:
1. Gemini AI Examiner (when GEMINI_API_KEY is configured in environment or passed via settings),
   evaluating strictly against the official May 2023 IELTS Writing Band Descriptors.
2. Built-in IELTS Rubric AI Engine (zero-dependency fallback) that performs structural, lexical,
   grammatical, and task-specific analysis and maps directly to the May 2023 Band Descriptors
   with explicit Positive Features and Negative (Band-Limiting) Features for each of the 4 criteria.
"""

import json
import os
import re
import urllib.error
import urllib.request

from band_rubric import BAND_DESCRIPTORS_SUMMARY, PRACTICE_TASKS


def _round_ielts_overall(scores):
    avg = sum(scores) / len(scores)
    return round(avg * 2) / 2.0


def _call_gemini_examiner(task_meta, essay_text, word_count, api_key):
    is_task1 = task_meta["task_number"] == 1
    c1_code = "TA" if is_task1 else "TR"
    c1_name = "Task Achievement" if is_task1 else "Task Response"
    rubric_key = "task1" if is_task1 else "task2"
    rubric_json = json.dumps(BAND_DESCRIPTORS_SUMMARY[rubric_key]["bands"], indent=2)

    system_prompt = f"""You are a certified senior IELTS Writing Examiner assessing a candidate's response strictly according to the official IELTS Writing Band Descriptors (Updated May 2023).

TASK METADATA:
- Task: {task_meta["title"]}
- Type: {task_meta["subtype"]}
- Minimum word count: {task_meta["min_words"]} words
- Candidate word count: {word_count} words
- Prompt: {task_meta["prompt"]}

OFFICIAL MAY 2023 BAND DESCRIPTORS REFERENCE ({rubric_key.upper()}):
{rubric_json}

IMPORTANT ASSESSMENT RULES:
1. Score each of the 4 criteria as an integer Band (1 to 9):
   - {c1_code} ({c1_name})
   - CC (Coherence & Cohesion)
   - LR (Lexical Resource)
   - GRA (Grammatical Range & Accuracy)
2. Enforce official May 2023 band-limiting negative features:
   - Responses of 20 words or fewer MUST receive Band 1 across all four criteria.
   - Under-length scripts (< {task_meta["min_words"]} words) limit development and cap {c1_code}.
   - Missing overview or missing data in Academic Task 1 caps TA at Band 5.
   - Missing a bullet point in General Training Task 1 caps TA at Band 4/5.
   - Missing or inadequate paragraphing in Task 2 caps CC at Band 5 (and limits Task 1 to Band 7).
   - Incompletely addressed prompt in Task 2 caps TR at Band 5.
3. For EACH of the 4 criteria, provide:
   - "band": integer 1-9
   - "comment": 2-3 sentences referencing specific evidence from the candidate's script
   - "positive_features": array of 2-3 specific strengths observed in the script aligned with the May 2023 descriptors
   - "negative_features": array of 2-3 specific weaknesses or band-limiting features observed in the script aligned with the May 2023 descriptors
   - "descriptor_anchor": brief reference to the matching May 2023 descriptor level
4. Return ONLY valid JSON matching this exact schema (no markdown fences):
{{
  "examiner_summary": "2-3 sentence holistic assessment",
  "criteria": [
    {{
      "key": "{c1_code}",
      "name": "{c1_name}",
      "band": 7,
      "comment": "...",
      "positive_features": ["...", "..."],
      "negative_features": ["...", "..."],
      "descriptor_anchor": "Band 7: ..."
    }},
    {{
      "key": "CC",
      "name": "Coherence & Cohesion",
      "band": 7,
      "comment": "...",
      "positive_features": ["...", "..."],
      "negative_features": ["...", "..."],
      "descriptor_anchor": "Band 7: ..."
    }},
    {{
      "key": "LR",
      "name": "Lexical Resource",
      "band": 7,
      "comment": "...",
      "positive_features": ["...", "..."],
      "negative_features": ["...", "..."],
      "descriptor_anchor": "Band 7: ..."
    }},
    {{
      "key": "GRA",
      "name": "Grammatical Range & Accuracy",
      "band": 7,
      "comment": "...",
      "positive_features": ["...", "..."],
      "negative_features": ["...", "..."],
      "descriptor_anchor": "Band 7: ..."
    }}
  ],
  "actionable_tips": ["Tip 1", "Tip 2", "Tip 3"]
}}"""

    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={api_key}"
    payload = {
        "contents": [
            {
                "role": "user",
                "parts": [
                    {
                        "text": f"{system_prompt}\n\nCANDIDATE SCRIPT:\n\"\"\"\n{essay_text}\n\"\"\""
                    }
                ],
            }
        ],
        "generationConfig": {
            "temperature": 0.2,
            "responseMimeType": "application/json",
        },
    }
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=25) as resp:
        raw = json.loads(resp.read().decode("utf-8"))

    text = raw["candidates"][0]["content"]["parts"][0]["text"].strip()
    if text.startswith("```"):
        text = re.sub(r"^```(?:json)?\s*", "", text)
        text = re.sub(r"\s*```$", "", text)
    parsed = json.loads(text)

    bands = []
    for c in parsed["criteria"]:
        c["band"] = max(1, min(9, int(round(float(c["band"])))))
        bands.append(c["band"])

    parsed["overall_band"] = _round_ielts_overall(bands)
    parsed["evaluator_mode"] = "gemini-ai"
    return parsed


# --- Built-in IELTS Rubric Examiner Engine ---

COHESIVE_CATEGORIES = {
    "contrast": [
        "however", "although", "whereas", "while", "nevertheless", "nonetheless",
        "on the other hand", "in contrast", "conversely", "despite", "even though", "yet",
    ],
    "addition": [
        "furthermore", "moreover", "in addition", "additionally", "besides", "similarly",
        "likewise", "not only", "also",
    ],
    "cause_effect": [
        "therefore", "consequently", "as a result", "thus", "hence", "because",
        "due to", "owing to", "leads to", "results in", "since",
    ],
    "example": [
        "for example", "for instance", "such as", "specifically", "in particular", "namely",
    ],
    "sequence_summary": [
        "overall", "in summary", "in conclusion", "to conclude", "to summarise", "to summarize",
        "firstly", "secondly", "finally", "initially", "subsequently", "meanwhile",
    ],
}

ACADEMIC_VOCAB = {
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
    "network", "attendance", "comparable", "marginal", "sharp", "gradual", "steady",
}

COMMON_TYPOS = {
    "goverment": "government",
    "goverments": "governments",
    "enviroment": "environment",
    "enviromental": "environmental",
    "recieve": "receive",
    "seperate": "separate",
    "definately": "definitely",
    "occured": "occurred",
    "becuase": "because",
    "alot": "a lot",
    "untill": "until",
    "wich": "which",
    "teh": "the",
    "peopel": "people",
    "childrens": "children",
    "informations": "information",
    "advices": "advice",
    "equipments": "equipment",
    "thier": "their",
    "freind": "friend",
    "beleive": "believe",
    "accomodation": "accommodation",
    "managment": "management",
    "compulsary": "compulsory",
    "unfortunatly": "unfortunately",
    "immediatly": "immediately",
}

COMPLEX_PATTERNS = [
    ("subordinating_clauses", r"\b(although|though|even though|whereas|while|unless|provided that|whenever|since|because)\b"),
    ("relative_clauses", r"\b(which|who|whom|whose|where|that)\s+[a-z]+"),
    ("conditionals", r"\bif\s+[^.,;]{3,60}\b(would|could|might|will|should)\b"),
    ("passive_voice", r"\b(is|are|was|were|be|been|being)\s+[a-z]+(ed|en|wn|pt|lt)\b"),
    ("participle_or_gerund", r"(?:^|[.;])\s*[A-Z][a-z]+ing\s+[a-z]+"),
    ("modals", r"\b(should|must|could|would|might|may|ought to)\s+[a-z]+\b"),
]


def _clamp_band(val):
    return max(1, min(9, int(round(val))))


def _rubric_evaluate(task_meta, essay_text, word_count):
    is_task1 = task_meta["task_number"] == 1
    subtype = task_meta["subtype"]
    min_words = task_meta["min_words"]
    c1_code = "TA" if is_task1 else "TR"
    c1_name = "Task Achievement" if is_task1 else "Task Response"
    rubric_key = "task1" if is_task1 else "task2"

    text_clean = essay_text.strip()
    lower = text_clean.lower()
    words = re.findall(r"[A-Za-z]+(?:['-][A-Za-z]+)?", text_clean)
    words_lower = [w.lower() for w in words]
    paragraphs = [p.strip() for p in re.split(r"\n\s*\n", text_clean) if p.strip()]
    if len(paragraphs) == 1 and "\n" in text_clean:
        # Check single newline paragraph breaks
        alt_paras = [p.strip() for p in text_clean.split("\n") if p.strip()]
        if len(alt_paras) >= 2:
            paragraphs = alt_paras

    sentences = [s.strip() for s in re.split(r"[.!?]+", text_clean) if len(s.strip().split()) >= 2]
    num_sentences = max(1, len(sentences))

    # Official May 2023 rule: 20 words or fewer -> Band 1 across all 4 criteria
    if word_count <= 20:
        criteria = []
        for key, name in [
            (c1_code, c1_name),
            ("CC", "Coherence & Cohesion"),
            ("LR", "Lexical Resource"),
            ("GRA", "Grammatical Range & Accuracy"),
        ]:
            criteria.append({
                "key": key,
                "name": name,
                "band": 1,
                "comment": f"Your script contains only {word_count} words. Under the official May 2023 IELTS Writing Band Descriptors, responses of 20 words or fewer are automatically rated at Band 1.",
                "positive_features": [
                    "Attempted to begin a response within the practice editor."
                ],
                "negative_features": [
                    "Responses of 20 words or fewer are rated at Band 1 (official May 2023 band-limiting rule).",
                    f"Significantly below the minimum length requirement of {min_words} words, providing no rateable development.",
                ],
                "descriptor_anchor": f"Band 1: {BAND_DESCRIPTORS_SUMMARY[rubric_key]['bands'][1][key]}",
            })
        return {
            "overall_band": 1.0,
            "evaluator_mode": "rubric-engine",
            "examiner_summary": f"Your response has only {word_count} words, which triggers the official IELTS May 2023 Band 1 limit (20 words or fewer). Aim for at least {min_words} words organised into clear paragraphs to receive a full band assessment.",
            "criteria": criteria,
            "actionable_tips": [
                f"Write at least {min_words} words ({'150–190' if is_task1 else '260–310'} words is ideal).",
                "Plan 4–5 clear paragraphs before drafting so every part of the prompt is developed.",
                "Review Chapter 4 (Under-Length Responses) and Chapter 5 (7-Step Writing Framework) before retrying.",
            ],
        }

    # --- 1. TASK ACHIEVEMENT / TASK RESPONSE ---
    c1_pos = []
    c1_neg = []
    c1_score = 6.5

    # Format check (bullet points / numbered lists)
    has_bullets = bool(re.search(r"(?m)^\s*([-*•]|\d+[.)])\s+", text_clean))
    if has_bullets:
        c1_score = min(c1_score, 5.0)
        c1_neg.append("Uses bullet points or list formatting instead of continuous prose, which limits Task Achievement/Response to Band 5 (Chapter 4.3).")
    else:
        c1_pos.append("Written in continuous prose using an appropriate report/essay format.")

    # Word count check
    if word_count >= min_words:
        c1_pos.append(f"Meets the minimum word count requirement ({word_count} words vs. {min_words}+ required).")
        if word_count >= min_words + 25:
            c1_score += 0.3
    elif word_count >= int(min_words * 0.75):
        c1_score -= 1.0
        c1_neg.append(f"Under-length response ({word_count}/{min_words} words): ideas and supporting details are insufficiently developed (Chapter 4.1).")
    else:
        c1_score = min(c1_score, 4.5)
        c1_neg.append(f"Significantly under-length ({word_count}/{min_words} words), limiting idea development to a minimal attempt.")

    # Topic relevance check
    kw_hits = [kw for kw in task_meta["keywords"] if kw in lower]
    kw_ratio = len(kw_hits) / max(1, min(8, len(task_meta["keywords"])))
    if kw_ratio >= 0.45:
        c1_pos.append(f"Content is directly relevant to the prompt, addressing key topic concepts ({', '.join(kw_hits[:5])}).")
        c1_score += 0.4
    elif kw_ratio >= 0.2:
        c1_neg.append("Covers only part of the prompt's key concepts; expand focus on all required elements.")
        c1_score -= 0.7
    else:
        c1_score = min(c1_score, 4.0)
        c1_neg.append("Response appears tangential or off-topic relative to the specific prompt requirements (Chapter 4.8).")

    if subtype == "task1_academic":
        # Overview check
        has_overview = bool(re.search(r"\b(overall|in summary|in general|generally|to summarise|to summarize|broadly speaking|it is clear that|the main trend|at a glance)\b", lower))
        if has_overview:
            c1_pos.append("Includes an identifiable overview summarising the main trends or patterns.")
            c1_score += 0.5
        else:
            c1_score = min(c1_score, 5.0)
            c1_neg.append("No clear overview statement detected (e.g., 'Overall, ...'); omitting an overview caps Academic Task 1 TA at Band 5 (Chapter 4.4).")

        # Data/figures check
        nums = re.findall(r"\b\d+(?:[.,]\d+)?%?", text_clean)
        expected_hits = [d for d in task_meta.get("expected_data", []) if d.lower() in lower]
        if len(nums) >= 4 or len(expected_hits) >= 3:
            c1_pos.append(f"Supports key features with specific numerical data from the visual ({len(nums)} figures cited).")
            c1_score += 0.4
        elif len(nums) >= 1:
            c1_neg.append("Includes only limited numerical figures; key features need fuller data illustration.")
            c1_score -= 0.4
        else:
            c1_score = min(c1_score, 5.0)
            c1_neg.append("No supporting figures or data from the visual are cited; lacking data caps TA at Band 5 (Chapter 4.5).")

        # Comparison language check
        comp_hits = re.findall(r"\b(higher|lower|more than|less than|compared to|in contrast|whereas|while|highest|lowest|largest|smallest|double|triple|twice|outnumber|exceed)\b", lower)
        if len(comp_hits) >= 3:
            c1_pos.append("Makes clear comparisons and contrasts across categories rather than listing data mechanically.")
            c1_score += 0.3
        else:
            c1_neg.append("Limited comparative language; group related categories and make explicit comparisons to avoid mechanical recounting (Chapter 4.7).")
            c1_score -= 0.4

    elif subtype == "task1_gt":
        # Formal letter checks
        has_salutation = "dear sir" in lower or "dear madam" in lower
        has_signoff = "yours faithfully" in lower or "yours sincerely" in lower
        if has_salutation and has_signoff:
            c1_pos.append("Uses appropriate formal letter conventions ('Dear Sir or Madam,' and 'Yours faithfully,').")
            c1_score += 0.4
        else:
            c1_neg.append("Missing standard formal letter opening ('Dear Sir or Madam,') or matching closing ('Yours faithfully,').")
            c1_score -= 0.5

        # Bullet point coverage
        missing_bullets = []
        for b_name, b_kws in task_meta["required_parts"]:
            if not any(k in lower for k in b_kws):
                missing_bullets.append(b_name)
        if not missing_bullets:
            c1_pos.append("Addresses all three required bullet points (room service problems, staff reaction, and expected compensation/action).")
            c1_score += 0.5
        else:
            c1_score = min(c1_score, 5.0)
            c1_neg.append(f"One or more letter bullet points appear inadequately covered ({len(missing_bullets)} missing), which limits TA to Band 5 or below.")

        # Formal tone check
        informal_hits = re.findall(r"\b(can't|won't|don't|didn't|wasn't|isn't|i'm|it's|gonna|wanna|hey|hi|cheers|thanks a lot)\b", lower)
        if informal_hits:
            c1_neg.append(f"Minor tone inconsistencies for a formal letter (contractions/informal phrasing detected: {', '.join(set(informal_hits))}).")
            c1_score -= 0.3
        else:
            c1_pos.append("Maintains a consistent, polite yet firm formal tone appropriate to a hotel manager.")

    else:  # Task 2
        # Clear position check
        has_position = bool(re.search(r"\b(i believe|i strongly believe|in my opinion|in my view|i agree|i disagree|to a large extent|as far as i am concerned|from my perspective|this essay argues|i contend|i firmly believe|i think that|positive development|negative development)\b", lower))
        if has_position:
            c1_pos.append("Presents a clear, identifiable position directly responding to the prompt.")
            c1_score += 0.4
        else:
            c1_neg.append("Writer's position is not explicitly signposted; state your stance clearly in the introduction, body, and conclusion (Chapter 5.2).")
            c1_score -= 0.7

        # Examples / support check
        has_examples = bool(re.search(r"\b(for example|for instance|such as|specifically|in many countries|research shows|studies show|evidence suggests)\b", lower))
        if has_examples:
            c1_pos.append("Extends and supports main ideas with explanations and relevant examples.")
            c1_score += 0.3
        else:
            c1_neg.append("Supporting examples are limited; add concrete examples from knowledge or experience to strengthen main arguments.")
            c1_score -= 0.4

        # Conclusion check
        has_conclusion = bool(re.search(r"\b(in conclusion|to conclude|to summarise|to summarize|in summary|all in all)\b", lower))
        if has_conclusion and len(paragraphs) >= 3:
            c1_pos.append("Draws a clear conclusion that reinforces the overall argument.")
        else:
            c1_neg.append("Conclusion is missing or not clearly signposted, which can weaken overall Task Response clarity.")
            c1_score -= 0.3

    c1_band = _clamp_band(c1_score)

    # --- 2. COHERENCE & COHESION ---
    cc_pos = []
    cc_neg = []
    cc_score = 6.5

    # Paragraphing check
    if len(paragraphs) >= 4:
        cc_pos.append(f"Clear, logical paragraphing ({len(paragraphs)} distinct paragraphs) supporting overall progression.")
        cc_score += 0.5
    elif len(paragraphs) == 3:
        cc_pos.append("Uses 3 paragraphs to organise ideas across the response.")
        cc_neg.append("Consider separating distinct main ideas into 4 well-proportioned paragraphs for stronger progression.")
    elif len(paragraphs) == 2:
        cc_score -= 0.8
        cc_neg.append("Limited paragraphing (only 2 paragraphs); separate introduction, overview/body paragraphs, and conclusion clearly.")
    else:
        if is_task1:
            cc_score = min(cc_score, 6.0)
            cc_neg.append("Written as a single block without paragraph breaks; clear paragraphing is required for Band 8+ in Task 1 (Chapter 4.10).")
        else:
            cc_score = min(cc_score, 5.0)
            cc_neg.append("Missing paragraphing in Task 2 caps Coherence & Cohesion at Band 5 (official May 2023 bold descriptor; Chapter 4.10).")

    # Cohesive devices variety
    cat_hits = {}
    total_linkers = 0
    for cat, markers in COHESIVE_CATEGORIES.items():
        found = [m for m in markers if re.search(r"\b" + re.escape(m) + r"\b", lower)]
        if found:
            cat_hits[cat] = found
            total_linkers += len(found)

    if len(cat_hits) >= 4:
        sample_l = [v[0] for v in list(cat_hits.values())[:4]]
        cc_pos.append(f"Uses a varied range of cohesive devices across {len(cat_hits)} logical functions (e.g., {', '.join(sample_l)}).")
        cc_score += 0.6
    elif len(cat_hits) >= 2:
        cc_pos.append("Uses basic cohesive devices to link ideas across sentences.")
        cc_neg.append("Expand variety of linking devices (contrast, cause/effect, exemplification) to improve flow.")
    else:
        cc_score -= 1.0
        cc_neg.append("Very limited use of cohesive devices; relationships between ideas are not clearly marked.")

    # Mechanical overuse check
    sent_starts_with_linker = sum(
        1 for s in sentences
        if re.match(r"^(however|moreover|furthermore|therefore|firstly|secondly|thirdly|additionally|besides|also|in addition)\b", s.lower())
    )
    if num_sentences >= 5 and (sent_starts_with_linker / num_sentences) > 0.45:
        cc_score -= 0.6
        cc_neg.append("Frequent sentence-initial linkers can feel mechanical; balance connectors with natural pronoun referencing (Chapter 5.4).")

    # Referencing & substitution check
    ref_hits = re.findall(r"\b(this|these|those|they|them|their|its|such|former|latter|it)\b", lower)
    if len(ref_hits) >= 5:
        cc_pos.append("Demonstrates natural referencing and substitution (pronouns/demonstratives) to avoid awkward repetition.")
        cc_score += 0.3
    else:
        cc_neg.append("Limited use of referencing and substitution (e.g., 'this trend', 'these measures', 'they') to connect sentences smoothly.")
        cc_score -= 0.4

    cc_band = _clamp_band(cc_score)

    # --- 3. LEXICAL RESOURCE ---
    lr_pos = []
    lr_neg = []
    lr_score = 6.5

    unique_words = set(words_lower)
    ttr = len(unique_words) / max(1, len(words_lower))
    avg_word_len = sum(len(w) for w in words_lower) / max(1, len(words_lower))
    acad_hits = sorted(unique_words.intersection(ACADEMIC_VOCAB))

    if ttr >= 0.52 and len(words_lower) >= 120:
        lr_pos.append(f"Strong lexical variety (type-token ratio {ttr:.0%}), avoiding noticeable repetition.")
        lr_score += 0.5
    elif ttr >= 0.42:
        lr_pos.append(f"Adequate vocabulary range for the task (lexical diversity {ttr:.0%}).")
    else:
        lr_score -= 0.8
        lr_neg.append(f"Vocabulary is somewhat repetitive (lexical diversity {ttr:.0%}); use more synonyms and paraphrasing.")

    if len(acad_hits) >= 7:
        lr_pos.append(f"Effective use of less common and topic-appropriate vocabulary (e.g., {', '.join(acad_hits[:6])}).")
        lr_score += 0.7
    elif len(acad_hits) >= 3:
        lr_pos.append(f"Some ability to use topic-specific and precise lexical items (e.g., {', '.join(acad_hits[:4])}).")
        lr_neg.append("Incorporate more precise collocations and less common academic lexical items to reach Band 8+.")
        lr_score += 0.2
    else:
        lr_score -= 0.6
        lr_neg.append("Relies mainly on simple, everyday vocabulary; build stronger topic-specific collocations and precise phrasing.")

    if avg_word_len >= 5.0:
        lr_score += 0.2

    # Spelling / typo check
    found_typos = [(w, COMMON_TYPOS[w]) for w in unique_words if w in COMMON_TYPOS]
    if found_typos:
        typo_str = ", ".join(f"'{a}' → '{b}'" for a, b in found_typos[:4])
        lr_neg.append(f"Spelling/word-formation slips detected ({typo_str}); proofread carefully as typos count as spelling errors (Chapter 4.11).")
        lr_score -= min(1.5, 0.5 * len(found_typos))
    else:
        lr_pos.append("No common spelling or word-formation errors detected, maintaining overall clarity.")

    if word_count < int(min_words * 0.7):
        lr_score = min(lr_score, 5.0)
        lr_neg.append("Short script length restricts the evidence of lexical flexibility available to the examiner.")

    lr_band = _clamp_band(lr_score)

    # --- 4. GRAMMATICAL RANGE & ACCURACY ---
    gra_pos = []
    gra_neg = []
    gra_score = 6.5

    sent_lengths = [len(s.split()) for s in sentences]
    avg_sent_len = sum(sent_lengths) / max(1, len(sent_lengths))

    struct_found = []
    for s_name, pat in COMPLEX_PATTERNS:
        if re.search(pat, text_clean, flags=re.IGNORECASE):
            struct_found.append(s_name.replace("_", " "))

    if len(struct_found) >= 4:
        gra_pos.append(f"Uses a wide variety of complex grammatical structures ({', '.join(struct_found[:4])}).")
        gra_score += 0.8
    elif len(struct_found) >= 2:
        gra_pos.append(f"Combines simple and complex sentence forms ({', '.join(struct_found)}).")
        gra_neg.append("Increase variety of complex structures (e.g., conditionals, passive voice, non-defining relative clauses) for Band 8+.")
        gra_score += 0.2
    else:
        gra_score -= 1.0
        gra_neg.append("Limited range of grammatical structures; simple sentences predominate with few subordinate clauses.")

    # Sentence length & punctuation variety
    if 14 <= avg_sent_len <= 26:
        gra_pos.append(f"Well-controlled sentence length (average {avg_sent_len:.1f} words/sentence) aiding readability.")
        gra_score += 0.3
    elif avg_sent_len < 11:
        gra_neg.append(f"Sentences are short on average ({avg_sent_len:.1f} words); combine related ideas into complex sentences.")
        gra_score -= 0.5
    elif avg_sent_len > 30:
        gra_neg.append(f"Overly long sentences (average {avg_sent_len:.1f} words) increase risk of run-on clauses and punctuation errors.")
        gra_score -= 0.5

    has_commas = "," in text_clean
    has_advanced_punct = (";" in text_clean) or (":" in text_clean) or ("—" in text_clean)
    if has_commas and has_advanced_punct:
        gra_pos.append("Demonstrates controlled punctuation including commas and semicolons/colons.")
        gra_score += 0.2
    elif not has_commas:
        gra_neg.append("Lack of comma usage indicates faulty or inadequate punctuation.")
        gra_score -= 0.7

    # Basic grammar slip checks
    grammar_slips = []
    if re.search(r"\bi\b", text_clean):
        grammar_slips.append("lowercase pronoun 'i'")
    if re.search(r"\b(people|children|students|governments)\s+is\b", lower):
        grammar_slips.append("subject-verb agreement with plural noun + 'is'")
    if re.search(r"\bthere\s+is\s+(many|several|numerous|a lot of)\b", lower):
        grammar_slips.append("'there is' used with plural noun phrase")
    if re.search(r"[.!?]\s+[a-z]", text_clean):
        grammar_slips.append("missing capital letter after sentence-ending punctuation")

    if grammar_slips:
        gra_neg.append(f"Grammatical/punctuation errors detected ({'; '.join(grammar_slips[:3])}); reserve 3–5 minutes for Step 7 proofreading.")
        gra_score -= min(1.5, 0.5 * len(grammar_slips))
    else:
        gra_pos.append("Grammar and punctuation are generally well controlled with frequent error-free sentences.")

    gra_band = _clamp_band(gra_score)

    # Ensure every criterion always has at least 1 positive and 1 negative/growth point
    if not c1_pos:
        c1_pos.append("Attempts to respond to the given IELTS Writing prompt.")
    if not c1_neg:
        c1_neg.append("To push even higher, deepen precision when extending and illustrating key points.")
    if not cc_pos:
        cc_pos.append("Underlying coherence is discernible across the response.")
    if not cc_neg:
        cc_neg.append("Ensure every paragraph maintains one clear central topic with seamless transitions.")
    if not lr_pos:
        lr_pos.append("Meaning remains generally understandable for the reader.")
    if not lr_neg:
        lr_neg.append("Continue expanding natural collocations and idiomatic academic phrasing.")
    if not gra_pos:
        gra_pos.append("Produces accurate simple structures that convey basic meaning.")
    if not gra_neg:
        gra_neg.append("Double-check articles, prepositions, and clause punctuation under timed conditions.")

    overall = _round_ielts_overall([c1_band, cc_band, lr_band, gra_band])

    criteria = [
        {
            "key": c1_code,
            "name": c1_name,
            "band": c1_band,
            "comment": f"Scored Band {c1_band} in {c1_name} ({word_count} words). {'Covers key requirements with supporting detail.' if c1_band >= 7 else 'Addresses the task with areas to strengthen in coverage, overview/position, or supporting detail.'}",
            "positive_features": c1_pos[:3],
            "negative_features": c1_neg[:3],
            "descriptor_anchor": f"Band {c1_band}: {BAND_DESCRIPTORS_SUMMARY[rubric_key]['bands'][c1_band][c1_code]}",
        },
        {
            "key": "CC",
            "name": "Coherence & Cohesion",
            "band": cc_band,
            "comment": f"Scored Band {cc_band} across {len(paragraphs)} paragraph(s) and {len(cat_hits)} cohesive device categories. {'Progression is clear and logically organised.' if cc_band >= 7 else 'Organisation can be strengthened through clearer paragraphing and smoother linking.'}",
            "positive_features": cc_pos[:3],
            "negative_features": cc_neg[:3],
            "descriptor_anchor": f"Band {cc_band}: {BAND_DESCRIPTORS_SUMMARY[rubric_key]['bands'][cc_band]['CC']}",
        },
        {
            "key": "LR",
            "name": "Lexical Resource",
            "band": lr_band,
            "comment": f"Scored Band {lr_band} with {len(unique_words)} unique words ({ttr:.0%} diversity) and {len(acad_hits)} academic/topic-specific lexical hits.",
            "positive_features": lr_pos[:3],
            "negative_features": lr_neg[:3],
            "descriptor_anchor": f"Band {lr_band}: {BAND_DESCRIPTORS_SUMMARY[rubric_key]['bands'][lr_band]['LR']}",
        },
        {
            "key": "GRA",
            "name": "Grammatical Range & Accuracy",
            "band": gra_band,
            "comment": f"Scored Band {gra_band} across {num_sentences} sentence(s) (avg {avg_sent_len:.1f} words) featuring {len(struct_found)} complex grammatical structure types.",
            "positive_features": gra_pos[:3],
            "negative_features": gra_neg[:3],
            "descriptor_anchor": f"Band {gra_band}: {BAND_DESCRIPTORS_SUMMARY[rubric_key]['bands'][gra_band]['GRA']}",
        },
    ]

    # Build targeted actionable tips from the lowest-scoring criteria
    sorted_crit = sorted(criteria, key=lambda x: x["band"])
    tips = [
        f"Priority focus — {sorted_crit[0]['name']} (Band {sorted_crit[0]['band']}): {sorted_crit[0]['negative_features'][0]}",
        f"Secondary focus — {sorted_crit[1]['name']} (Band {sorted_crit[1]['band']}): {sorted_crit[1]['negative_features'][0]}",
        "Apply the Chapter 5 Step 7 Proofreading Checklist during the final 3–5 minutes of every timed practice.",
    ]

    return {
        "overall_band": overall,
        "evaluator_mode": "rubric-engine",
        "examiner_summary": (
            f"Estimated Overall Band {overall:.1f} for {task_meta['title']} ({word_count} words). "
            f"Your strongest area is {sorted_crit[-1]['name']} (Band {sorted_crit[-1]['band']}), while "
            f"{sorted_crit[0]['name']} (Band {sorted_crit[0]['band']}) offers the biggest opportunity to raise your overall score."
        ),
        "criteria": criteria,
        "actionable_tips": tips,
    }


def evaluate_writing(task_id, essay_text, api_key=None):
    task_meta = PRACTICE_TASKS.get(task_id)
    if not task_meta:
        raise ValueError(f"Unknown practice task_id: {task_id}")

    words = re.findall(r"[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*", essay_text.strip())
    word_count = len(words)

    effective_key = (api_key or "").strip() or os.environ.get("GEMINI_API_KEY", "").strip()
    if effective_key:
        try:
            result = _call_gemini_examiner(task_meta, essay_text, word_count, effective_key)
            result["word_count"] = word_count
            return result
        except Exception as exc:
            # Graceful fallback to rubric engine if API key is invalid or network unavailable
            fallback = _rubric_evaluate(task_meta, essay_text, word_count)
            fallback["word_count"] = word_count
            fallback["ai_fallback_note"] = f"Gemini API unavailable ({type(exc).__name__}); evaluated with built-in IELTS May 2023 Rubric Engine."
            return fallback

    result = _rubric_evaluate(task_meta, essay_text, word_count)
    result["word_count"] = word_count
    return result
