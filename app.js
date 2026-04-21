/* ─────────────────────────────────────────────────────────
   KALPANJAY OS · app.js
   Tab switching + dynamic row injection + Chart.js charts
   ───────────────────────────────────────────────────────── */

(function () {
  "use strict";

  // ─── Token helpers ─────────────────────────────────────
  const css = (name) =>
    getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const T = {
    accent: css("--accent") || "#7ac28a",
    accentSoft: css("--accent-soft") || "#a8d9b4",
    accentDim: css("--accent-dim") || "#3e6b4c",
    good: css("--good") || "#5ebf7e",
    warn: css("--warn") || "#d9a54e",
    danger: css("--danger") || "#e07270",
    text: css("--text") || "#e6e8e3",
    textMuted: css("--text-muted") || "#9aa39c",
    textFaint: css("--text-faint") || "#6a7169",
    border: css("--border") || "#243029",
    borderSoft: css("--border-soft") || "#1c2620",
    surface: css("--surface") || "#161f1a",
    surfaceAlt: css("--surface-alt") || "#1b2620",
    fontBody: '"Inter", system-ui, sans-serif',
  };

  // ─── Tab switching ─────────────────────────────────────
  function switchTab(key) {
    document.querySelectorAll(".nav-item").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === key);
    });
    document.querySelectorAll(".tab").forEach((s) => {
      s.classList.toggle("active", s.id === `tab-${key}`);
    });
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  document.querySelectorAll(".nav-item[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });
  document.querySelectorAll("[data-tab-link]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      switchTab(a.getAttribute("data-tab-link"));
    });
  });

  // ─── Triage rows ───────────────────────────────────────
  function renderTriage() {
    const root = document.getElementById("triage-rows");
    if (!root || typeof TRIAGE === "undefined") return;
    root.innerHTML = TRIAGE.map((t) => `
      <div class="trow">
        <div class="trow-rank">${t.rank}</div>
        <div class="trow-plot">
          <strong>${t.plot}</strong>
          <span>${t.code} · ${t.village}</span>
        </div>
        <div class="trow-stage">${t.stage}</div>
        <div class="trow-rule">
          <span class="rule-tag">${t.rule}</span>
          <span>${t.ruleText}</span>
        </div>
        <div class="trow-gap${t.gap > 25 ? " over" : ""}">${t.gap}d</div>
        <div class="trow-acres">${t.acres.toFixed(1)}</div>
        <div class="trow-agro">${t.agro}</div>
      </div>
    `).join("");
  }

  // ─── Agronomist rows ───────────────────────────────────
  function sparkline(values) {
    if (!values || values.length === 0) return "";
    const w = 80, h = 24, pad = 2;
    const min = Math.min(...values), max = Math.max(...values);
    const range = Math.max(1, max - min);
    const step = (w - pad * 2) / (values.length - 1);
    const pts = values
      .map((v, i) => {
        const x = pad + i * step;
        const y = h - pad - ((v - min) / range) * (h - pad * 2);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
    const last = values[values.length - 1];
    const first = values[0];
    const color = last >= first ? T.accent : T.warn;
    return `
      <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
        <polyline fill="none" stroke="${color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" points="${pts}"/>
      </svg>
    `;
  }

  function renderAgros() {
    const root = document.getElementById("agro-rows");
    if (!root || typeof AGRONOMISTS === "undefined") return;

    // Filter out supervisor (no rate); rank by rate desc.
    const list = AGRONOMISTS.filter((a) => !a.supervisor && a.rate != null)
      .slice()
      .sort((a, b) => b.rate - a.rate);

    root.innerHTML = list
      .map((a, idx) => {
        const rank = idx + 1;
        const isTop = idx === 0;
        const gapsClass =
          a.gaps >= 4 ? "danger" : a.gaps >= 3 ? "warn" : "";
        return `
          <div class="arow">
            <div class="arow-rank${isTop ? " top" : ""}">${rank}</div>
            <div class="arow-name">
              <strong>${a.name}</strong>
              <small>AG-${String(a.id).padStart(3, "0")}</small>
            </div>
            <div class="arow-zone">${a.zone}</div>
            <div class="arow-plots">${a.plots}</div>
            <div class="arow-visits">${a.visits}</div>
            <div class="arow-rate">
              <div class="rate-bar"><span style="width:${a.rate}%"></span></div>
              <div class="rate-pct">${a.rate}%</div>
            </div>
            <div class="arow-trend">${sparkline(a.trend)}</div>
            <div class="arow-gaps ${gapsClass}">${a.gaps}</div>
            <div class="arow-corrections">${a.corrections}</div>
          </div>
        `;
      })
      .join("");
  }

  // ─── Rules list ────────────────────────────────────────
  function renderRules() {
    const root = document.getElementById("rules-list");
    if (!root || typeof RULES === "undefined") return;
    root.innerHTML = RULES.map((r) => `
      <div class="rule">
        <div class="rule-head">
          <span class="rule-id">${r.id}</span>
          <span class="rule-src">${r.src}</span>
        </div>
        <div class="rule-body">
          <strong>${r.title}.</strong> ${r.body}
        </div>
        <div class="rule-quote">"${r.quote}"</div>
        <div class="rule-foot">
          <span>Triggered ${r.triggered}× (30d)</span>
          <span>·</span>
          <span>Action rate ${r.actionRate}%</span>
        </div>
      </div>
    `).join("");
  }

  // ─── Heatmap ───────────────────────────────────────────
  function heatColor(v) {
    // v in 0..100. Interpolate surface-alt → warn → danger.
    const t = Math.max(0, Math.min(100, v)) / 100;
    // Three stops: 0 -> surfaceAlt, 0.55 -> warn, 1 -> danger
    function hex(c) {
      return [
        parseInt(c.slice(1, 3), 16),
        parseInt(c.slice(3, 5), 16),
        parseInt(c.slice(5, 7), 16),
      ];
    }
    const a = hex("#1b2620");
    const b = hex(T.warn);
    const c = hex(T.danger);
    let r, g, bl;
    if (t < 0.55) {
      const k = t / 0.55;
      r = a[0] + (b[0] - a[0]) * k;
      g = a[1] + (b[1] - a[1]) * k;
      bl = a[2] + (b[2] - a[2]) * k;
    } else {
      const k = (t - 0.55) / 0.45;
      r = b[0] + (c[0] - b[0]) * k;
      g = b[1] + (c[1] - b[1]) * k;
      bl = b[2] + (c[2] - b[2]) * k;
    }
    return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(bl)})`;
  }

  function renderHeatmap() {
    const root = document.getElementById("heatmap");
    if (!root || typeof HEATMAP === "undefined") return;

    // Header row with day labels (D+1, D+2...)
    const daysHeader = `
      <div class="heatmap-row">
        <div class="heatmap-label"></div>
        ${Array.from({ length: 14 }, (_, i) => `<div class="heatmap-day-head">D+${i + 1}</div>`).join("")}
      </div>
    `;

    const rows = HEATMAP.map((row, i) => {
      const label = (typeof BLOCKS !== "undefined" && BLOCKS[i]) || `Block ${i + 1}`;
      const cells = row
        .map(
          (v) =>
            `<div class="heatmap-cell" style="background:${heatColor(
              v
            )}" title="${label} · D+${row.indexOf(v) + 1}: risk ${v}"></div>`
        )
        .join("");
      return `
        <div class="heatmap-row">
          <div class="heatmap-label">${label}</div>
          ${cells}
        </div>
      `;
    }).join("");

    root.innerHTML = daysHeader + rows;
  }

  // ─── Chart.js defaults ─────────────────────────────────
  function setChartDefaults() {
    if (typeof Chart === "undefined") return;
    Chart.defaults.font.family = T.fontBody;
    Chart.defaults.font.size = 11;
    Chart.defaults.color = T.textFaint;
    Chart.defaults.borderColor = T.borderSoft;
    Chart.defaults.plugins.legend.labels.color = T.textMuted;
    Chart.defaults.plugins.tooltip.backgroundColor = "#0b120e";
    Chart.defaults.plugins.tooltip.borderColor = T.border;
    Chart.defaults.plugins.tooltip.borderWidth = 1;
    Chart.defaults.plugins.tooltip.titleColor = T.text;
    Chart.defaults.plugins.tooltip.bodyColor = T.textMuted;
    Chart.defaults.plugins.tooltip.padding = 10;
    Chart.defaults.plugins.tooltip.cornerRadius = 4;
    Chart.defaults.plugins.tooltip.displayColors = false;
  }

  const gridOpts = {
    color: T.borderSoft,
    drawBorder: false,
    drawTicks: false,
  };
  const tickOpts = {
    color: T.textFaint,
    font: { size: 10 },
    padding: 6,
  };

  // ─── Chart: A-grade share YoY ─────────────────────────
  function chartAYoY() {
    const el = document.getElementById("chart-ayoy");
    if (!el || typeof Chart === "undefined") return;
    const months = ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr"];
    const lastYear = [28.5, 30.1, 31.4, 30.8, 31.9, 32.4, 32.1];
    const thisYear = [29.8, 32.0, 33.5, 34.9, 37.2, 39.6, 41.3];

    new Chart(el.getContext("2d"), {
      type: "line",
      data: {
        labels: months,
        datasets: [
          {
            label: "Last season (22-23)",
            data: lastYear,
            borderColor: T.textFaint,
            backgroundColor: "transparent",
            borderWidth: 1.5,
            borderDash: [4, 4],
            tension: 0.35,
            pointRadius: 0,
            pointHoverRadius: 4,
          },
          {
            label: "This season (23-24)",
            data: thisYear,
            borderColor: T.accent,
            backgroundColor: "rgba(122,194,138,0.1)",
            borderWidth: 2,
            fill: true,
            tension: 0.35,
            pointRadius: 3,
            pointBackgroundColor: T.accent,
            pointBorderColor: T.accent,
            pointHoverRadius: 5,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: "bottom",
            align: "start",
            labels: {
              boxWidth: 10,
              boxHeight: 10,
              usePointStyle: true,
              color: T.textMuted,
              font: { size: 11 },
              padding: 14,
            },
          },
        },
        scales: {
          x: { grid: { display: false }, ticks: tickOpts },
          y: {
            grid: gridOpts,
            ticks: {
              ...tickOpts,
              callback: (v) => `${v}%`,
            },
            suggestedMin: 25,
            suggestedMax: 45,
          },
        },
      },
    });
  }

  // ─── Chart: KP coaching distribution ──────────────────
  function chartCoaching() {
    const el = document.getElementById("chart-coaching");
    if (!el || typeof Chart === "undefined") return;
    const top = [
      { n: "Amit Fadtale", v: 18 },
      { n: "Abhiraj Jadhav", v: 16 },
      { n: "Abhishek Pardeshi", v: 12 },
      { n: "Sf Rushikesh Uphade", v: 11 },
      { n: "Mayur Tidke", v: 9 },
      { n: "Shubham Khalkar", v: 8 },
      { n: "Sf Atul Shinde", v: 7 },
      { n: "Sf Krushna Gholap", v: 6 },
    ];
    new Chart(el.getContext("2d"), {
      type: "bar",
      data: {
        labels: top.map((t) => t.n),
        datasets: [
          {
            label: "KP messages",
            data: top.map((t) => t.v),
            backgroundColor: T.accentDim,
            hoverBackgroundColor: T.accent,
            borderRadius: 3,
            barThickness: 14,
          },
        ],
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: {
            grid: gridOpts,
            ticks: tickOpts,
            beginAtZero: true,
          },
          y: { grid: { display: false }, ticks: { ...tickOpts, color: T.textMuted } },
        },
      },
    });
  }

  // ─── Chart: Forecast with confidence band ─────────────
  function chartForecast() {
    const el = document.getElementById("chart-forecast");
    if (!el || typeof Chart === "undefined") return;
    const days = Array.from({ length: 14 }, (_, i) => `D+${i + 1}`);
    // Use Sawargao row from HEATMAP as central line
    const central = (typeof HEATMAP !== "undefined" && HEATMAP[0]) ||
      [38, 42, 48, 55, 64, 72, 78, 82, 79, 74, 68, 60, 52, 46];
    const upper = central.map((v) => Math.min(100, v + 8));
    const lower = central.map((v) => Math.max(0, v - 8));

    new Chart(el.getContext("2d"), {
      type: "line",
      data: {
        labels: days,
        datasets: [
          {
            label: "Upper 95%",
            data: upper,
            borderColor: "transparent",
            backgroundColor: "rgba(224,114,112,0.12)",
            pointRadius: 0,
            fill: "+1",
            tension: 0.35,
          },
          {
            label: "Lower 95%",
            data: lower,
            borderColor: "transparent",
            backgroundColor: "transparent",
            pointRadius: 0,
            fill: false,
            tension: 0.35,
          },
          {
            label: "Sawargao · disease risk index",
            data: central,
            borderColor: T.danger,
            backgroundColor: T.danger,
            borderWidth: 2,
            pointRadius: 3,
            pointHoverRadius: 5,
            tension: 0.35,
            fill: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: "bottom",
            align: "start",
            labels: {
              filter: (it) => !it.text.includes("95%"),
              usePointStyle: true,
              color: T.textMuted,
              boxWidth: 10,
              padding: 14,
            },
          },
        },
        scales: {
          x: { grid: { display: false }, ticks: tickOpts },
          y: {
            grid: gridOpts,
            ticks: { ...tickOpts, callback: (v) => v },
            suggestedMin: 0,
            suggestedMax: 100,
          },
        },
      },
    });
  }

  // ─── Chart: Parameter importance ──────────────────────
  function chartParams() {
    const el = document.getElementById("chart-params");
    if (!el || typeof Chart === "undefined" || typeof PARAM_IMPORTANCE === "undefined") return;

    const data = PARAM_IMPORTANCE.slice().sort((a, b) => a.score - b.score);
    const max = Math.max(...data.map((d) => d.score));
    const colors = data.map((d) => {
      const t = d.score / max;
      // darker dim for low, accent for high
      return t > 0.85 ? T.accent : t > 0.7 ? T.accentSoft : T.accentDim;
    });

    new Chart(el.getContext("2d"), {
      type: "bar",
      data: {
        labels: data.map((d) => d.name),
        datasets: [
          {
            label: "Gini importance",
            data: data.map((d) => d.score),
            backgroundColor: colors,
            borderRadius: 3,
            barThickness: 14,
          },
        ],
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => `Importance: ${ctx.parsed.x.toFixed(2)}`,
            },
          },
        },
        scales: {
          x: {
            grid: gridOpts,
            ticks: {
              ...tickOpts,
              callback: (v) => v.toFixed(1),
            },
            beginAtZero: true,
            max: 1,
          },
          y: {
            grid: { display: false },
            ticks: { ...tickOpts, color: T.textMuted, font: { size: 11 } },
          },
        },
      },
    });
  }

  // ─── Init ──────────────────────────────────────────────
  function init() {
    renderTriage();
    renderAgros();
    renderRules();
    renderHeatmap();
    setChartDefaults();
    try { chartAYoY(); } catch (e) { console.warn("chartAYoY failed", e); }
    try { chartCoaching(); } catch (e) { console.warn("chartCoaching failed", e); }
    try { chartForecast(); } catch (e) { console.warn("chartForecast failed", e); }
    try { chartParams(); } catch (e) { console.warn("chartParams failed", e); }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
