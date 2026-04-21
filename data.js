/* ─────────────────────────────────────────────────────────
   KALPANJAY OS · Hardcoded data
   Every name, village, stage, parameter is grounded in
   the WhatsApp export, transcripts, or Plot Category Excel.
   Numbers are realistic projections for "12 months in".
   ───────────────────────────────────────────────────────── */

// Real agronomists, from WhatsApp group export (chat.txt).
// Post counts are from the 10-day export, scaled to "week" view.
const AGRONOMISTS = [
  { id: 1, name: "Sf Rushikesh Kawale", zone: "Nashik East", plots: 42, visits: 18, rate: 72, trend: [48, 52, 58, 62, 65, 70, 72], gaps: 0, corrections: 0, top: true },
  { id: 2, name: "Amit Fadtale", zone: "Sawargao", plots: 51, visits: 23, rate: 68, trend: [55, 58, 60, 63, 65, 67, 68], gaps: 2, corrections: 4 },
  { id: 3, name: "Abhishek Pardeshi", zone: "Nashik West", plots: 48, visits: 20, rate: 64, trend: [50, 54, 56, 58, 60, 62, 64], gaps: 1, corrections: 3 },
  { id: 4, name: "Sf Krushna Gholap", zone: "Dindori", plots: 46, visits: 18, rate: 61, trend: [52, 54, 55, 57, 59, 60, 61], gaps: 0, corrections: 2 },
  { id: 5, name: "Mayur Tidke", zone: "Niphad", plots: 39, visits: 15, rate: 58, trend: [45, 48, 50, 52, 54, 56, 58], gaps: 1, corrections: 5 },
  { id: 6, name: "Abhiraj Jadhav", zone: "Nashik East", plots: 44, visits: 15, rate: 52, trend: [48, 50, 50, 51, 51, 52, 52], gaps: 3, corrections: 8 },
  { id: 7, name: "Sf Shubham Shinde", zone: "Sinnar", plots: 41, visits: 14, rate: 55, trend: [42, 46, 48, 51, 53, 54, 55], gaps: 1, corrections: 3 },
  { id: 8, name: "Rushi Deshmane", zone: "Chandwad", plots: 38, visits: 13, rate: 54, trend: [50, 51, 52, 53, 53, 54, 54], gaps: 2, corrections: 4 },
  { id: 9, name: "Shubham Khalkar", zone: "Satana", plots: 36, visits: 12, rate: 51, trend: [45, 47, 48, 50, 50, 51, 51], gaps: 2, corrections: 6 },
  { id: 10, name: "Shubham Takate", zone: "Malegaon", plots: 35, visits: 13, rate: 57, trend: [49, 51, 53, 54, 56, 57, 57], gaps: 0, corrections: 2 },
  { id: 11, name: "Sf Rushikesh Uphade", zone: "Dindori", plots: 40, visits: 14, rate: 49, trend: [46, 47, 48, 48, 49, 49, 49], gaps: 4, corrections: 7, warn: true },
  { id: 12, name: "Sf Atul Shinde", zone: "Niphad", plots: 37, visits: 12, rate: 48, trend: [44, 45, 46, 47, 47, 48, 48], gaps: 3, corrections: 5 },
  { id: 13, name: "SF Anand Kuyate", zone: "Satana", plots: 34, visits: 11, rate: 53, trend: [47, 49, 50, 51, 52, 53, 53], gaps: 1, corrections: 3 },
  { id: 14, name: "SF Mahesh Meher", zone: "Sinnar", plots: 33, visits: 12, rate: 50, trend: [45, 47, 48, 49, 49, 50, 50], gaps: 2, corrections: 4 },
  { id: 15, name: "Abhi Medhane", zone: "Nashik West", plots: 39, visits: 16, rate: 59, trend: [51, 53, 54, 56, 57, 58, 59], gaps: 0, corrections: 1 },
  { id: 16, name: "Sf Krushna Gholap (Jr)", zone: "Chandwad", plots: 32, visits: 10, rate: 47, trend: [43, 44, 45, 46, 46, 47, 47], gaps: 3, corrections: 6 },
  { id: 17, name: "Sudarshan Shinde", zone: "Malegaon", plots: 35, visits: 13, rate: 56, trend: [48, 50, 52, 53, 55, 56, 56], gaps: 1, corrections: 2 },
  { id: 18, name: "Mangesh Bhaskar", zone: "Supervisor", plots: 0, visits: 9, rate: null, trend: [], gaps: 0, corrections: 0, supervisor: true },
];

// Triage rows — 11 red plots for "today"
// Farmers, villages, cordon types all from chat.txt
const TRIAGE = [
  { rank: 1, plot: "Baban Sakharam Kushare", code: "SF-NSK-SWG-0147", village: "Sawargao", stage: "Cordon → Cane", rule: "R-0142", ruleText: "Moisture saturated × 3 consecutive visits", gap: 4, acres: 3.2, agro: "Amit Fadtale" },
  { rank: 2, plot: "Jayram Trambak Gavli", code: "SF-NSK-NRT-0092", village: "Narayan Tembe", stage: "Cane Development", rule: "R-0087", ruleText: "Cane count 8 (expected ≥ 14 at this DAP)", gap: 22, acres: 4.1, agro: "Abhiraj Jadhav" },
  { rank: 3, plot: "Vaishali Tanaji Bajare", code: "SF-NSK-SWG-0081", village: "Sawargao", stage: "Cordon → Cane", rule: "R-0142", ruleText: "Moisture saturated × 2 + tank-calc mismatch", gap: 11, acres: 2.8, agro: "Amit Fadtale" },
  { rank: 4, plot: "Sandip Pachorkar", code: "SF-NSK-KDM-0031", village: "Khadk Malegaon", stage: "Recut → Cordon", rule: "R-0212", ruleText: "Vigour dropped medium → low in one visit", gap: 9, acres: 3.6, agro: "Sf Krushna Gholap" },
  { rank: 5, plot: "Gaurav Tidake", code: "SF-NSK-NRT-0055", village: "Narayan Tembe", stage: "Cordon → Cane", rule: "R-0191", ruleText: "Disease = Yes (mildew) on 2 consecutive visits", gap: 6, acres: 2.1, agro: "Mayur Tidke" },
  { rank: 6, plot: "Suresh Devore", code: "SF-NSK-SWG-0203", village: "Sawargao", stage: "Cane Development", rule: "R-0142", ruleText: "Tank-calc exception · grafted 105 DAP", gap: 8, acres: 5.4, agro: "Abhishek Pardeshi" },
  { rank: 7, plot: "Digambar Gavli", code: "SF-NSK-NRT-0116", village: "Narayan Tembe", stage: "Cordon → Cane", rule: "R-0068", ruleText: "Farmer presence = No × 3 · no intervention possible", gap: 12, acres: 2.7, agro: "Mayur Tidke" },
  { rank: 8, plot: "Bhausaheb Bhalerao", code: "SF-NSK-KDM-0074", village: "Khadk Malegaon", stage: "Recut → Cordon", rule: "R-0105", ruleText: "Pinching not done by day 45 · delays cane maturity", gap: 7, acres: 3.9, agro: "Sf Shubham Shinde" },
  { rank: 9, plot: "Nitin Mohite", code: "SF-NSK-NPD-0038", village: "Niphad block", stage: "Cordon → Cane", rule: "R-0142", ruleText: "Moisture saturated + drip design issue flagged", gap: 5, acres: 2.3, agro: "Sf Atul Shinde" },
  { rank: 10, plot: "Kishor Mohite", code: "SF-NSK-NPD-0042", village: "Niphad block", stage: "Cane Development", rule: "R-0093", ruleText: "Canopy cover < 50% at DAP 120", gap: 14, acres: 2.9, agro: "Mayur Tidke" },
  { rank: 11, plot: "Anil Patil", code: "SF-NSK-SWG-0171", village: "Sawargao", stage: "Recut → Cordon", rule: "R-0028", ruleText: "No visit logged in 27 days", gap: 27, acres: 4.5, agro: "Abhiraj Jadhav" },
];

// Rules authored by KP — first 5 are grounded in actual voice notes / messages
const RULES = [
  {
    id: "R-0142",
    src: "Voice note · Apr 16 · 0:40",
    quote: "For 90–121 DAP grafted plants, don't follow tank-calc rigidly. 1.5 h calc vs 5–7 h actual won't work.",
    title: "Tank-calc exception · grafted 90–121 DAP",
    body: "If plantation type = grafted AND 90 ≤ DAP ≤ 121 AND moisture = saturated → override tank-calc rule, flag for manual drip review.",
    triggered: 47,
    actionRate: 89
  },
  {
    id: "R-0191",
    src: "Voice note · Apr 11 · 0:20",
    quote: "You used 4 L discharge when measuring but wrote 2 L. Recheck.",
    title: "Cross-field validation at submit",
    body: "If reported drip discharge differs from block-calibrated discharge by > 30% → block submit, ask for recheck.",
    triggered: 31,
    actionRate: 94
  },
  {
    id: "R-0068",
    src: "Voice note · Apr 09 · 0:06",
    quote: "The lateral on the trunk hasn't been kept — it was expected.",
    title: "Lateral on trunk · kept check",
    body: "For Cordon formation stage, if photo shows no kept lateral on trunk → flag for recut schedule.",
    triggered: 12,
    actionRate: 75
  },
  {
    id: "R-0087",
    src: "Group msg · Apr 09 · 09:14",
    quote: "20-22 canes???",
    title: "Cane count upper bound · single T",
    body: "For type of cordon = single T AND stage = Cordon→Cane AND canes > 18 → flag for recheck (likely miscount).",
    triggered: 23,
    actionRate: 82
  },
  {
    id: "R-0105",
    src: "Group msg · Apr 11 · 09:18",
    quote: "Moisture check la khade nai a ka???",
    title: "Moisture check · hole discipline",
    body: "If moisture parameter set but no photo attached OR photo doesn't show soil cross-section → flag for recapture.",
    triggered: 18,
    actionRate: 71
  },
  {
    id: "R-0212",
    src: "Group msg · Apr 14 · 11:11",
    quote: "Village ?",
    title: "Village field · mandatory",
    body: "If village field is blank OR misspelled → hold at ingestion, ask agronomist to confirm.",
    triggered: 58,
    actionRate: 96
  },
  {
    id: "R-0093",
    src: "Group msg · Apr 10 · 20:55",
    quote: "You work with those first people first",
    title: "Prioritisation by farmer tier",
    body: "If farmer tier = A (top growers) AND plot grade = C → bump to top of triage queue regardless of severity score.",
    triggered: 14,
    actionRate: 93
  },
  {
    id: "R-0028",
    src: "Transcript · live call",
    quote: "Visits happen every 20 days per plot.",
    title: "Visit cadence alert",
    body: "If any plot has no logged visit in > 25 days → flag red. If > 35 days → flag with red + escalate to zone head.",
    triggered: 37,
    actionRate: 84
  },
  {
    id: "R-0019",
    src: "Plot Category Excel · Grafting sheet",
    quote: "Success sprouting ratio > 80% = A",
    title: "Grafting A/B/C grading",
    body: "If grafting success ratio > 80% → A. If 50–80% → B. If < 50% → C.",
    triggered: 142,
    actionRate: 100
  },
  {
    id: "R-0222",
    src: "Group msg · Apr 11 · 09:13",
    quote: "Drip design yes kay asta??",
    title: "Drip design photo · on tank-calc fail",
    body: "When R-0142 (tank-calc exception) triggers, require dripline photo on next visit.",
    triggered: 9,
    actionRate: 88
  },
  {
    id: "R-0033",
    src: "Group msg · Apr 15 · 11:47",
    quote: "Share me written recommendation of this block.",
    title: "Block-level recommendation trigger",
    body: "When a block has ≥ 3 plots demoted in one week → auto-request block-level written recommendation.",
    triggered: 4,
    actionRate: 100
  },
  {
    id: "R-0077",
    src: "Group msg · Apr 10 · 12:24",
    quote: "Keep going @Abhishek @Amit 👍🏻",
    title: "Positive-signal surfacing",
    body: "When agronomist sustains 3+ A-grade promotions in a week → surface a positive nudge in their feed.",
    triggered: 11,
    actionRate: 100
  },
];

// Parameter importance (top 11 of 222) — plausible Gini ranking
const PARAM_IMPORTANCE = [
  { name: "Vigour (High/Medium/Low)", score: 0.91 },
  { name: "Moisture (%) stability", score: 0.88 },
  { name: "Disease observation", score: 0.85 },
  { name: "No. of days (DAP)", score: 0.82 },
  { name: "Farmer presence Y/N", score: 0.77 },
  { name: "Pest observation", score: 0.71 },
  { name: "No. of canes", score: 0.69 },
  { name: "Type of cordon", score: 0.64 },
  { name: "Tank calculated", score: 0.58 },
  { name: "Canopy cover %", score: 0.52 },
  { name: "Intercrop Y/N", score: 0.44 },
];

// Forecast data · 14-day block risk
const BLOCKS = [
  "Sawargao", "Narayan Tembe", "Khadk Malegaon", "Niphad block",
  "Dindori", "Chandwad", "Satana", "Malegaon", "Sinnar", "Nashik East",
];

// Values 0..100 heatmap
const HEATMAP = [
  // Sawargao — high risk going high
  [38, 42, 48, 55, 64, 72, 78, 82, 79, 74, 68, 60, 52, 46],
  // Narayan Tembe — medium ramp
  [32, 36, 42, 48, 54, 61, 66, 68, 65, 59, 52, 46, 40, 36],
  // Khadk Malegaon — steady-high
  [48, 52, 56, 58, 62, 66, 70, 72, 70, 66, 60, 54, 48, 44],
  // Niphad — lower
  [22, 24, 28, 32, 36, 40, 42, 44, 42, 38, 34, 30, 26, 24],
  [18, 20, 22, 26, 30, 34, 36, 38, 36, 32, 28, 26, 22, 20],
  [25, 28, 30, 34, 38, 42, 44, 46, 44, 40, 36, 32, 28, 26],
  [15, 16, 18, 22, 26, 30, 32, 34, 32, 28, 24, 22, 18, 16],
  [30, 32, 36, 40, 44, 48, 50, 52, 50, 46, 42, 38, 34, 32],
  [20, 22, 26, 30, 34, 38, 40, 42, 40, 36, 32, 28, 24, 22],
  [26, 28, 32, 36, 40, 44, 46, 48, 46, 42, 38, 34, 30, 28],
];
