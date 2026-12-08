import fs from "node:fs";
import path from "node:path";

function parseQuestions(tsFile) {
  const src = fs.readFileSync(tsFile, "utf8");
  // Convert TS module syntax slightly to evaluate cleanly in Node without tsx
  const clean = src
    .replace(/import\s+type\s+\{[^}]+\}\s+from\s+["'][^"']+["'];?/g, "")
    .replace(/export\s+const\s+\w+\s*:\s*Question\[\]\s*=/g, "return ");
  const fn = new Function(clean);
  return fn();
}

const root = process.cwd();
const umum = parseQuestions(path.join(root, "src/data/questionsUmum.ts"));
const khusus = parseQuestions(path.join(root, "src/data/questionsKhusus.ts"));
const all = [...umum, ...khusus];

const esc = (s) => `'${String(s).replace(/'/g, "''")}'`;

const lines = [
  `-- Seed otomatis ${all.length} soal SKB Statistisi Ahli Pertama BPS`,
  "-- Jalankan setelah supabase/schema.sql di Supabase SQL Editor",
  "",
  "insert into public.bps_skb_questions (id, category, subtopic, difficulty, question, options, correct_index, explanation, reference)",
  "values",
];

all.forEach((q, idx) => {
  if (!Array.isArray(q.options) || q.options.length !== 5) {
    throw new Error(`Soal ${q.id} tidak memiliki tepat 5 opsi!`);
  }
  if (q.correctIndex < 0 || q.correctIndex > 4) {
    throw new Error(`Soal ${q.id} correctIndex invalid!`);
  }
  const optJson = JSON.stringify(q.options);
  const comma = idx === all.length - 1 ? "" : ",";
  lines.push(
    `  (${esc(q.id)}, ${esc(q.category)}, ${esc(q.subtopic)}, ${esc(q.difficulty)}, ${esc(q.question)}, ${esc(optJson)}::jsonb, ${q.correctIndex}, ${esc(q.explanation)}, ${q.reference ? esc(q.reference) : "null"})${comma}`
  );
});

lines.push("on conflict (id) do update set");
lines.push("  category = excluded.category,");
lines.push("  subtopic = excluded.subtopic,");
lines.push("  difficulty = excluded.difficulty,");
lines.push("  question = excluded.question,");
lines.push("  options = excluded.options,");
lines.push("  correct_index = excluded.correct_index,");
lines.push("  explanation = excluded.explanation,");
lines.push("  reference = excluded.reference;");

fs.writeFileSync(path.join(root, "supabase/seed.sql"), lines.join("\n") + "\n", "utf8");
console.log(`Generated supabase/seed.sql with ${all.length} verified questions.`);
