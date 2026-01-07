// Basic interactivity to simulate grading flow without backend.
const el = (id) => document.getElementById(id);
const dropZone = el("dropZone");
const fileInput = el("fileInput");
const preview = el("preview");
const uploadStatus = el("uploadStatus");
const analyzeBtn = el("analyzeBtn");
const progressFill = el("progressFill");
const progressHint = el("progressHint");
const gradeValue = el("gradeValue");
const exportName = el("exportName");
const grainCount = el("grainCount");
const obsList = el("obsList");
const keyIndicatorsEl = el("keyIndicators");
const exportEligibilityEl = el("exportEligibility");
const sizeVal = el("sizeVal");
const colorVal = el("colorVal");
const brokenVal = el("brokenVal");
const immatureVal = el("immatureVal");
const fmVal = el("fmVal");
const sizeStatus = el("sizeStatus");
const colorStatus = el("colorStatus");
const brokenStatus = el("brokenStatus");
const immatureStatus = el("immatureStatus");
const fmStatus = el("fmStatus");
const lotId = el("lotId");
const analysisDate = el("analysisDate");
const totalSamples = el("totalSamples");
const finalLotGrade = el("finalLotGrade");
const exportGradeName = el("exportGradeName");
const confidenceScore = el("confidenceScore");
const riskProfile = el("riskProfile");
const worstCaseRule = el("worstCaseRule");
const confidenceNote = el("confidenceNote");
const exportSuitability = el("exportSuitability");
const printBtn = el("printBtn");
const downloadBtn = el("downloadBtn");
const analysisStatus = el("analysisStatus");
const goReportBtn = el("goReport");
const progressSection = el("progressSection");
const resultsSection = el("resultsSection");
const lotSection = el("lotSection");
const reportSection = el("reportSection");
const topGradeSel = el("topGrade");
const midGradeSel = el("midGrade");
const botGradeSel = el("botGrade");
const topWeightInput = el("topWeight");
const midWeightInput = el("midWeight");
const botWeightInput = el("botWeight");
const riskProfileSelect = el("riskProfileSelect");
const recalcLotBtn = el("recalcLot");
const weightedGradeEl = el("weightedGrade");
const weightedNameEl = el("weightedName");
const worstGradeEl = el("worstGrade");
const worstNameEl = el("worstName");
const finalLotEl = el("finalLot");
const finalLotNameEl = el("finalLotName");

const API_BASE = window.location.origin;

let currentFile = null;
let timer = null;

const gradeMap = {
  G1: "Export Prime",
  G2: "Export Select",
  G3: "Market Standard",
  G4: "Processing Grade"
};

const riskByGrade = {
  G1: "Low",
  G2: "Medium",
  G3: "Medium",
  G4: "High"
};

const suitabilityByGrade = {
  G1: "Export Eligible • Recommended Use: Direct Export.",
  G2: "Export Eligible • Recommended Use: Direct Export.",
  G3: "Domestic Sale • Recommended Use: Local retail or blended lots.",
  G4: "Further Processing • Recommended Use: Cleaning, sorting, or feed." 
};

const worstCaseNote = "Lowest grade across samples enforced";

const fmt = (n) => `${n.toFixed(1)}%`;

const validateFile = (file) => {
  if (!file) return { ok: false, message: "No file selected." };
  const isImage = file.type.startsWith("image/");
  if (!isImage) return { ok: false, message: "Please upload an image file (JPG, PNG, JPEG)." };
  const maxBytes = 10 * 1024 * 1024; // 10MB
  if (file.size > maxBytes) return { ok: false, message: "File too large. Max 10MB." };
  return { ok: true };
};

const apiAnalyze = async (file) => {
  const formData = new FormData();
  formData.append("image", file);
  const res = await fetch(`${API_BASE}/api/analyze`, {
    method: "POST",
    body: formData
  });
  if (!res.ok) throw new Error(`Analyze failed: ${res.status}`);
  return res.json();
};

const apiLotGrade = async (payload) => {
  const res = await fetch(`${API_BASE}/api/lot-grade`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error(`Lot grade failed: ${res.status}`);
  return res.json();
};

const hash = (text) => {
  // Simple deterministic hash to create repeatable pseudo-randomness per file name.
  let h = 0;
  for (let i = 0; i < text.length; i++) {
    h = Math.imul(31, h) + text.charCodeAt(i) | 0; // keep 32-bit
  }
  return Math.abs(h);
};

const gradeIndex = { G1: 1, G2: 2, G3: 3, G4: 4 };
const indexToGrade = (val) => {
  if (val < 1.5) return "G1";
  if (val < 2.5) return "G2";
  if (val < 3.5) return "G3";
  return "G4";
};

const pickMetrics = (seed) => {
  const rand = (min, max, s) => {
    const x = Math.sin(s) * 10000;
    return min + (x - Math.floor(x)) * (max - min);
  };
  const s1 = seed + 13;
  const s2 = seed + 29;
  const s3 = seed + 47;
  const sizeUniformity = 78 + rand(0, 20, s1);
  const colorUniformity = 80 + rand(0, 18, s2);
  const broken = 1 + rand(0, 4, s3);
  const immature = 2 + rand(0, 6, s1 + s2);
  const foreignMatter = 0.3 + rand(0, 1.7, s2 + s3);
  const grains = Math.floor(210 + rand(0, 120, s1 + s3));
  return { sizeUniformity, colorUniformity, broken, immature, foreignMatter, grains };
};

const decideGrade = ({ sizeUniformity, colorUniformity, broken, immature, foreignMatter }) => {
  // Higher thresholds first, downgrade on borderline
  if (
    sizeUniformity >= 92 &&
    colorUniformity >= 92 &&
    broken <= 1.5 &&
    immature <= 3 &&
    foreignMatter <= 0.6
  ) return "G1";

  if (
    sizeUniformity >= 85 &&
    colorUniformity >= 85 &&
    broken <= 3 &&
    immature <= 5 &&
    foreignMatter <= 1
  ) return "G2";

  if (
    sizeUniformity >= 75 &&
    colorUniformity >= 75 &&
    broken <= 5 &&
    immature <= 8 &&
    foreignMatter <= 2
  ) return "G3";

  return "G4";
};

const setStatus = (elNode, pass) => {
  elNode.textContent = pass ? "✓ Pass" : "⚠ Below Standard";
  elNode.className = pass ? "status pass" : "status warn";
};

const updateUI = (metrics, grade, opts = {}) => {
  const { confidence: confidenceOverride, keyIndicators, exportEligibility } = opts;
  sizeVal.textContent = fmt(metrics.sizeUniformity);
  colorVal.textContent = fmt(metrics.colorUniformity);
  brokenVal.textContent = fmt(metrics.broken);
  immatureVal.textContent = fmt(metrics.immature);
  fmVal.textContent = fmt(metrics.foreignMatter);

  setStatus(sizeStatus, metrics.sizeUniformity >= 80);
  setStatus(colorStatus, metrics.colorUniformity >= 85);
  setStatus(brokenStatus, metrics.broken <= 3);
  setStatus(immatureStatus, metrics.immature <= 6);
  setStatus(fmStatus, metrics.foreignMatter <= 1);

  gradeValue.textContent = grade;
  exportName.textContent = `Export Classification: ${gradeMap[grade]}`;
  grainCount.textContent = metrics.grains.toString();

  const confidence = confidenceOverride ?? (grade === "G1" ? 96 : grade === "G2" ? 94 : grade === "G3" ? 86 : 78);
  confidenceScore.textContent = `${confidence}%`;
  // Report meta will be updated by lot calc; initialize with sample context.
  finalLotGrade.textContent = grade;
  exportGradeName.textContent = gradeMap[grade];
  riskProfile.textContent = `${riskByGrade[grade]} Risk`;
  worstCaseRule.textContent = worstCaseNote;
  totalSamples.textContent = "3 (Top / Middle / Bottom)";

  const today = new Date();
  analysisDate.textContent = today.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "2-digit" });
  lotId.textContent = `LOT-${today.getFullYear()}-${(today.getMonth() + 1).toString().padStart(2, "0")}${today.getDate().toString().padStart(2, "0")}`;

  const obs = [];
  if (metrics.colorUniformity >= 90) obs.push(`High color uniformity at ${fmt(metrics.colorUniformity)}`);
  if (metrics.foreignMatter <= 1) obs.push(`Foreign matter controlled at ${fmt(metrics.foreignMatter)}`);
  if (metrics.broken <= 2) obs.push(`Broken grains well within tolerance (${fmt(metrics.broken)})`);
  if (!obs.length) obs.push("Balanced quality with moderate variation.");

  obsList.innerHTML = obs.map((o) => `<li>${o}</li>`).join("");

  const indicators = keyIndicators && keyIndicators.length ? keyIndicators : [];
  if (!indicators.length) {
    if (metrics.sizeUniformity >= 88) indicators.push("Large, well-filled grains");
    if (metrics.colorUniformity >= 88) indicators.push("Bright, uniform green");
    if (metrics.broken <= 2.5) indicators.push("Minimal broken grains");
    if (metrics.foreignMatter <= 1) indicators.push("Very low foreign matter");
  }
  keyIndicatorsEl.textContent = indicators.join(" • ") || "Mixed grain sizes and colors with visible defects";
  exportEligibilityEl.textContent = exportEligibility
    || (grade === "G1" || grade === "G2"
      ? "Export Eligible • Direct Export."
      : grade === "G3"
        ? "Domestic Sale • Suitable for local retail."
        : "Further Processing • Not export-ready.");

  const suitability = suitabilityByGrade[grade];
  exportSuitability.textContent = suitability;
  confidenceNote.textContent = grade === "G4" ? "Downgraded due to defect levels. Further processing recommended." : "No significant downgrade factors identified.";
};

const simulateProgress = (onComplete) => {
  if (timer) window.clearInterval(timer);
  let pct = 0;
  progressFill.style.width = "0%";
  progressHint.textContent = "Processing single sample with AI-powered analysis...";
  progressSection?.classList.remove("hidden");
  resultsSection?.classList.add("hidden");
  lotSection?.classList.add("hidden");
  reportSection?.classList.add("hidden");
  timer = window.setInterval(() => {
    pct = Math.min(100, pct + Math.random() * 18);
    progressFill.style.width = `${pct}%`;
    if (pct >= 100) {
      clearInterval(timer);
      progressHint.textContent = "Analysis complete. Generating results...";
      onComplete();
    }
  }, 320);
};

const applyResult = (result) => {
  const metrics = result.metrics || result;
  const grade = result.grade || result.finalGrade || result.gradeValue || "G3";
  updateUI(metrics, grade, {
    confidence: result.confidence,
    keyIndicators: result.keyIndicators,
    exportEligibility: result.exportEligibility
  });
};

const runSimulation = (fileName) => {
  const name = fileName || currentFile?.name || "sample";
  const seed = hash(name);
  const metrics = pickMetrics(seed);
  const grade = decideGrade(metrics);
  updateUI(metrics, grade);
  resultsSection?.classList.remove("hidden");
  lotSection?.classList.remove("hidden");
  reportSection?.classList.remove("hidden");
  progressSection?.classList.add("hidden");
  recalcLot();
};

const normalizeWeights = (tw, mw, bw) => {
  const total = Math.max(0.01, tw + mw + bw);
  return { tw: tw / total, mw: mw / total, bw: bw / total };
};

const applyRiskProfile = (profile) => {
  if (profile === "low") return { tw: 1 / 3, mw: 1 / 3, bw: 1 / 3 };
  if (profile === "high") return { tw: 0.2, mw: 0.25, bw: 0.55 };
  return { tw: 0.25, mw: 0.35, bw: 0.4 }; // medium default
};

const recalcLot = async () => {
  const weights = normalizeWeights(
    parseFloat(topWeightInput.value || "0.25"),
    parseFloat(midWeightInput.value || "0.35"),
    parseFloat(botWeightInput.value || "0.4")
  );

  const payload = {
    topGrade: topGradeSel.value,
    midGrade: midGradeSel.value,
    botGrade: botGradeSel.value,
    weights
  };

  try {
    const res = await apiLotGrade(payload);
    const weightedGrade = res.weightedGrade;
    const worstGrade = res.worstCaseGrade;
    const finalLotGradeCalc = res.finalLotGrade;

    weightedGradeEl.textContent = weightedGrade;
    weightedNameEl.textContent = gradeMap[weightedGrade];
    worstGradeEl.textContent = worstGrade;
    worstNameEl.textContent = gradeMap[worstGrade];
    finalLotEl.textContent = finalLotGradeCalc;
    finalLotNameEl.textContent = `${gradeMap[finalLotGradeCalc]} (lower of weighted vs worst-case)`;

    finalLotGrade.textContent = finalLotGradeCalc;
    exportGradeName.textContent = gradeMap[finalLotGradeCalc];
    riskProfile.textContent = `${riskByGrade[finalLotGradeCalc]} Risk`;
  } catch (err) {
    // Fallback to client-side calc if backend unavailable
    const tg = payload.topGrade;
    const mg = payload.midGrade;
    const bg = payload.botGrade;
    const weightedVal = (
      weights.tw * gradeIndex[tg] +
      weights.mw * gradeIndex[mg] +
      weights.bw * gradeIndex[bg]
    );
    const weightedGrade = indexToGrade(weightedVal);
    const worstGrade = indexToGrade(Math.max(gradeIndex[tg], gradeIndex[mg], gradeIndex[bg]));
    const finalLotGradeCalc = indexToGrade(Math.max(gradeIndex[weightedGrade], gradeIndex[worstGrade]));

    weightedGradeEl.textContent = weightedGrade;
    weightedNameEl.textContent = gradeMap[weightedGrade];
    worstGradeEl.textContent = worstGrade;
    worstNameEl.textContent = gradeMap[worstGrade];
    finalLotEl.textContent = finalLotGradeCalc;
    finalLotNameEl.textContent = `${gradeMap[finalLotGradeCalc]} (lower of weighted vs worst-case)`;

    finalLotGrade.textContent = finalLotGradeCalc;
    exportGradeName.textContent = gradeMap[finalLotGradeCalc];
    riskProfile.textContent = `${riskByGrade[finalLotGradeCalc]} Risk`;
  }
};

const handleAnalyze = () => {
  if (!currentFile) {
    analysisStatus.textContent = "Please upload an image to analyze.";
    return;
  }
  analysisStatus.textContent = `Analyzing ${currentFile.name}...`;
  analyzeBtn.disabled = true;
  analyzeBtn.textContent = "Analyzing...";
  simulateProgress(async () => {
    try {
      const result = await apiAnalyze(currentFile);
      applyResult(result);
      resultsSection?.classList.remove("hidden");
      lotSection?.classList.remove("hidden");
      reportSection?.classList.remove("hidden");
      progressSection?.classList.add("hidden");
      analysisStatus.textContent = "Analysis complete. Results ready.";
      if (topGradeSel) topGradeSel.value = result.grade;
      recalcLot();
    } catch (err) {
      console.error(err);
      analysisStatus.textContent = "Backend unavailable. Showing simulated result.";
      runSimulation(currentFile.name);
    } finally {
      analyzeBtn.disabled = false;
      analyzeBtn.textContent = "Analyze Image";
    }
  });
};

const handleFile = (file) => {
  const validation = validateFile(file);
  if (!validation.ok) {
    uploadStatus.textContent = validation.message;
    analysisStatus.textContent = "Please upload a valid image.";
    currentFile = null;
    preview.classList.add("hidden");
    preview.removeAttribute("src");
    return;
  }
  currentFile = file;
  uploadStatus.textContent = `Loaded: ${file.name}`;
  analysisStatus.textContent = "Ready to analyze.";
  const reader = new FileReader();
  reader.onload = (e) => {
    preview.src = e.target?.result || "";
    preview.classList.remove("hidden");
  };
  reader.readAsDataURL(file);
};

if (dropZone && fileInput) {
  dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropZone.classList.add("dragging");
  });
  dropZone.addEventListener("dragleave", () => dropZone.classList.remove("dragging"));
  dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropZone.classList.remove("dragging");
    const file = e.dataTransfer?.files?.[0];
    if (file) handleFile(file);
  });
  dropZone.addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  });
}

if (analyzeBtn) analyzeBtn.addEventListener("click", handleAnalyze);

if (printBtn) printBtn.addEventListener("click", () => window.print());
if (downloadBtn) downloadBtn.addEventListener("click", () => window.print());
if (goReportBtn) goReportBtn.addEventListener("click", () => reportSection?.scrollIntoView({ behavior: "smooth" }));

if (riskProfileSelect) {
  riskProfileSelect.addEventListener("change", () => {
    const { tw, mw, bw } = applyRiskProfile(riskProfileSelect.value);
    topWeightInput.value = tw.toFixed(2);
    midWeightInput.value = mw.toFixed(2);
    botWeightInput.value = bw.toFixed(2);
    recalcLot();
  });
}

if (recalcLotBtn) recalcLotBtn.addEventListener("click", recalcLot);
if (topGradeSel) topGradeSel.addEventListener("change", recalcLot);
if (midGradeSel) midGradeSel.addEventListener("change", recalcLot);
if (botGradeSel) botGradeSel.addEventListener("change", recalcLot);
if (topWeightInput) topWeightInput.addEventListener("input", recalcLot);
if (midWeightInput) midWeightInput.addEventListener("input", recalcLot);
if (botWeightInput) botWeightInput.addEventListener("input", recalcLot);

// Initialize with a seeded example so the page is not empty on load.
runSimulation("sample");
recalcLot();
