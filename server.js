const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const Database = require('better-sqlite3');

const app = express();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);
const dbPath = path.join(dataDir, 'moongrade.db');
const db = new Database(dbPath);

db.prepare(`
  CREATE TABLE IF NOT EXISTS samples (
    id TEXT PRIMARY KEY,
    filename TEXT,
    grade TEXT,
    export_grade TEXT,
    confidence INTEGER,
    metrics_json TEXT,
    key_indicators TEXT,
    export_eligibility TEXT,
    created_at TEXT
  )
`).run();

db.pragma('journal_mode = WAL');

const gradeMap = {
  G1: 'Export Prime',
  G2: 'Export Select',
  G3: 'Market Standard',
  G4: 'Processing Grade'
};

const gradeIndex = { G1: 1, G2: 2, G3: 3, G4: 4 };
const indexToGrade = (val) => {
  if (val < 1.5) return 'G1';
  if (val < 2.5) return 'G2';
  if (val < 3.5) return 'G3';
  return 'G4';
};

const hashBuffer = (buffer) => {
  return parseInt(crypto.createHash('sha1').update(buffer).digest('hex').slice(0, 12), 16);
};

const randRange = (min, max, seed) => {
  const x = Math.sin(seed) * 10000;
  return min + (x - Math.floor(x)) * (max - min);
};

const pickMetricsFromSeed = (seed) => {
  const s1 = seed + 13;
  const s2 = seed + 29;
  const s3 = seed + 47;
  const sizeUniformity = 78 + randRange(0, 20, s1);
  const colorUniformity = 80 + randRange(0, 18, s2);
  const broken = 1 + randRange(0, 4, s3);
  const immature = 2 + randRange(0, 6, s1 + s2);
  const foreignMatter = 0.3 + randRange(0, 1.7, s2 + s3);
  const grains = Math.floor(210 + randRange(0, 120, s1 + s3));
  return { sizeUniformity, colorUniformity, broken, immature, foreignMatter, grains };
};

const decideGrade = ({ sizeUniformity, colorUniformity, broken, immature, foreignMatter }) => {
  if (
    sizeUniformity >= 92 &&
    colorUniformity >= 92 &&
    broken <= 1.5 &&
    immature <= 3 &&
    foreignMatter <= 0.6
  ) return 'G1';

  if (
    sizeUniformity >= 85 &&
    colorUniformity >= 85 &&
    broken <= 3 &&
    immature <= 5 &&
    foreignMatter <= 1
  ) return 'G2';

  if (
    sizeUniformity >= 75 &&
    colorUniformity >= 75 &&
    broken <= 5 &&
    immature <= 8 &&
    foreignMatter <= 2
  ) return 'G3';

  return 'G4';
};

const buildIndicators = (metrics) => {
  const indicators = [];
  if (metrics.sizeUniformity >= 88) indicators.push('Large, well-filled grains');
  if (metrics.colorUniformity >= 88) indicators.push('Bright, uniform green');
  if (metrics.broken <= 2.5) indicators.push('Minimal broken grains');
  if (metrics.foreignMatter <= 1) indicators.push('Very low foreign matter');
  return indicators;
};

const buildExportEligibility = (grade) => {
  if (grade === 'G1' || grade === 'G2') return 'Export Eligible • Direct Export.';
  if (grade === 'G3') return 'Domestic Sale • Suitable for local retail.';
  return 'Further Processing • Not export-ready.';
};

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.post('/api/analyze', upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Image file is required' });
  const seed = hashBuffer(req.file.buffer);
  const metrics = pickMetricsFromSeed(seed);
  const grade = decideGrade(metrics);
  const confidence = grade === 'G1' ? 96 : grade === 'G2' ? 94 : grade === 'G3' ? 86 : 78;
  const keyIndicators = buildIndicators(metrics);
  const exportEligibility = buildExportEligibility(grade);
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  db.prepare(`INSERT INTO samples (id, filename, grade, export_grade, confidence, metrics_json, key_indicators, export_eligibility, created_at)
    VALUES (@id, @filename, @grade, @export_grade, @confidence, @metrics_json, @key_indicators, @export_eligibility, @created_at)`)
    .run({
      id,
      filename: req.file.originalname,
      grade,
      export_grade: gradeMap[grade],
      confidence,
      metrics_json: JSON.stringify(metrics),
      key_indicators: JSON.stringify(keyIndicators),
      export_eligibility: exportEligibility,
      created_at: createdAt
    });

  res.json({
    id,
    filename: req.file.originalname,
    grade,
    exportGradeName: gradeMap[grade],
    confidence,
    metrics,
    keyIndicators,
    exportEligibility,
    createdAt
  });
});

app.post('/api/lot-grade', (req, res) => {
  const { topGrade = 'G2', midGrade = 'G3', botGrade = 'G4', weights = { tw: 0.25, mw: 0.35, bw: 0.4 } } = req.body || {};
  const normalize = (tw, mw, bw) => {
    const total = Math.max(0.01, tw + mw + bw);
    return { tw: tw / total, mw: mw / total, bw: bw / total };
  };
  const w = normalize(Number(weights.tw || 0.25), Number(weights.mw || 0.35), Number(weights.bw || 0.4));

  const weightedVal = w.tw * gradeIndex[topGrade] + w.mw * gradeIndex[midGrade] + w.bw * gradeIndex[botGrade];
  const weightedGrade = indexToGrade(weightedVal);
  const worstCaseGrade = indexToGrade(Math.max(gradeIndex[topGrade], gradeIndex[midGrade], gradeIndex[botGrade]));
  const finalLotGrade = indexToGrade(Math.max(gradeIndex[weightedGrade], gradeIndex[worstCaseGrade]));

  res.json({ weightedGrade, worstCaseGrade, finalLotGrade });
});

app.get('/api/report/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM samples WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Not found' });
  res.json({
    id: row.id,
    filename: row.filename,
    grade: row.grade,
    exportGradeName: row.export_grade,
    confidence: row.confidence,
    metrics: JSON.parse(row.metrics_json),
    keyIndicators: JSON.parse(row.key_indicators),
    exportEligibility: row.export_eligibility,
    createdAt: row.created_at
  });
});

const staticDir = path.join(__dirname);
app.use(express.static(staticDir));

app.get('*', (req, res) => {
  res.sendFile(path.join(staticDir, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`MoongGrade server running on http://localhost:${PORT}`);
});
