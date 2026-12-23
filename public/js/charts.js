// Pure-SVG Dashboard Charts (Offline-Ready, Crisp Vector Rendering)
window.LMSCharts = {
  renderProgressDonut(percent, completed, total) {
    const r = 56;
    const c = 2 * Math.PI * r;
    const offset = c - (Math.max(0, Math.min(100, percent)) / 100) * c;
    return `
      <div style="display:flex; flex-direction:column; align-items:center; padding:8px 0;">
        <svg viewBox="0 0 150 150" width="146" height="146" role="img" aria-label="Course progress ${percent}%">
          <circle cx="75" cy="75" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="14"></circle>
          <circle cx="75" cy="75" r="${r}" fill="none" stroke="#d71920" stroke-width="14"
            stroke-linecap="round"
            stroke-dasharray="${c.toFixed(1)}"
            stroke-dashoffset="${offset.toFixed(1)}"
            transform="rotate(-90 75 75)"></circle>
          <text x="75" y="72" text-anchor="middle" font-size="26" font-weight="800" fill="#13294b">${percent}%</text>
          <text x="75" y="92" text-anchor="middle" font-size="11" font-weight="600" fill="#64748b">${completed}/${total} Chapters</text>
        </svg>
        <div style="font-size:0.82rem; color:#64748b; margin-top:4px; text-align:center;">
          Writing &amp; Speaking Completion
        </div>
      </div>
    `;
  },

  renderBandTrendChart(submissions, targetBand = 7.5) {
    if (!submissions || submissions.length === 0) {
      return `
        <div style="height:175px; display:flex; flex-direction:column; align-items:center; justify-content:center; color:#64748b; text-align:center; padding:12px;">
          <div style="font-size:1.7rem; margin-bottom:6px;">📈</div>
          <div style="font-weight:700; color:#13294b; font-size:0.9rem;">Belum ada data skor latihan</div>
          <div style="font-size:0.82rem;">Selesaikan Chapter 1–5 lalu submit latihan di Chapter 6 untuk melihat grafik perkembangan Band Anda.</div>
        </div>
      `;
    }

    const ordered = [...submissions].reverse().slice(-10);
    const W = 420;
    const H = 175;
    const padL = 34;
    const padR = 18;
    const padT = 18;
    const padB = 28;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const yFor = (band) => padT + plotH - ((Math.max(1, Math.min(9, band)) - 1) / 8) * plotH;
    const xFor = (i) => ordered.length === 1 ? padL + plotW / 2 : padL + (i / (ordered.length - 1)) * plotW;

    const pts = ordered.map((s, i) => ({ x: xFor(i), y: yFor(s.overall_band), band: s.overall_band, label: `#${i + 1}` }));
    const poly = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    const area = `${pts[0].x.toFixed(1)},${(padT + plotH).toFixed(1)} ${poly} ${pts[pts.length - 1].x.toFixed(1)},${(padT + plotH).toFixed(1)}`;
    const targetY = yFor(targetBand);

    const gridLines = [3, 5, 7, 9].map((b) => {
      const y = yFor(b);
      return `
        <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e2e8f0" stroke-width="1"></line>
        <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="10" fill="#64748b">${b}</text>
      `;
    }).join("");

    const dots = pts.map((p) => `
      <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="#0d7a6f" stroke="#fff" stroke-width="2"></circle>
      <text x="${p.x.toFixed(1)}" y="${(p.y - 9).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="#13294b">${p.band.toFixed(1)}</text>
      <text x="${p.x.toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="10" fill="#64748b">${p.label}</text>
    `).join("");

    return `
      <svg viewBox="0 0 ${W} ${H}" width="100%" height="175" role="img" aria-label="Band score trend chart">
        ${gridLines}
        <line x1="${padL}" y1="${targetY}" x2="${W - padR}" y2="${targetY}" stroke="#d71920" stroke-width="1.4" stroke-dasharray="4 4"></line>
        <text x="${W - padR}" y="${targetY - 4}" text-anchor="end" font-size="9.5" font-weight="700" fill="#d71920">Target ${targetBand}</text>
        ${pts.length > 1 ? `<polygon points="${area}" fill="rgba(13, 122, 111, 0.12)"></polygon>` : ""}
        ${pts.length > 1 ? `<polyline points="${poly}" fill="none" stroke="#0d7a6f" stroke-width="2.6" stroke-linejoin="round"></polyline>` : ""}
        ${dots}
      </svg>
    `;
  },

  _renderBars(items) {
    return `
      <div style="display:flex; flex-direction:column; gap:11px; padding-top:6px;">
        ${items.map((it) => {
          const pct = Math.min(100, Math.round((it.val / 9) * 100));
          return `
            <div>
              <div style="display:flex; justify-content:space-between; font-size:0.8rem; margin-bottom:4px;">
                <span style="font-weight:700; color:#13294b;">${it.key} <span style="font-weight:500; color:#64748b;">(${it.label})</span></span>
                <span style="font-family:'JetBrains Mono',monospace; font-weight:700; color:${it.color};">${it.val ? it.val.toFixed(1) : "—"} / 9</span>
              </div>
              <div style="height:9px; background:#e2e8f0; border-radius:999px; overflow:hidden;">
                <div style="height:100%; width:${pct}%; background:${it.color}; border-radius:999px; transition:width 0.35s ease;"></div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  },

  renderCriteriaBarsChart(criteriaAvg) {
    return this.renderWritingCriteriaChart(criteriaAvg);
  },

  renderWritingCriteriaChart(criteriaAvg) {
    return this._renderBars([
      { key: "TA/TR", label: "Task Achievement / Response", val: criteriaAvg?.TA_TR || 0, color: "#13294b" },
      { key: "CC", label: "Coherence & Cohesion", val: criteriaAvg?.CC || 0, color: "#0d7a6f" },
      { key: "LR", label: "Lexical Resource", val: criteriaAvg?.LR || 0, color: "#5b35b5" },
      { key: "GRA", label: "Grammatical Range & Accuracy", val: criteriaAvg?.GRA || 0, color: "#d71920" }
    ]);
  },

  renderSpeakingCriteriaChart(criteriaAvg) {
    return this._renderBars([
      { key: "FC", label: "Fluency & Coherence", val: criteriaAvg?.FC || 0, color: "#0d7a6f" },
      { key: "LR", label: "Lexical Resource", val: criteriaAvg?.LR || 0, color: "#5b35b5" },
      { key: "GRA", label: "Grammatical Range & Accuracy", val: criteriaAvg?.GRA || 0, color: "#13294b" },
      { key: "PR", label: "Pronunciation", val: criteriaAvg?.PR || 0, color: "#d71920" }
    ]);
  }
};
