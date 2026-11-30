// Usage: node run-shots.mjs <cinematic number> <versions> [startVersion]
// Runs every shot of one cinematic through the local ComfyUI (Qwen Image 2.1 Turbo edit, 1344x768).
// Each shot gets its own folder: prompt.md, refs/, workflow_api.json, output/<id>_v<N>_seed<S>.png
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const BASE = path.join(ROOT, 'comfy', 'workflows', 'image_qwen_image_2_1_turbo_image_edit.json');
const API = 'http://127.0.0.1:8000';
const MAX_REFS = 6;

const cine = Number(process.argv[2]);
const versions = Number(process.argv[3] || 3);
const startV = Number(process.argv[4] || 1);
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
const shots = JSON.parse(fs.readFileSync(path.join(HERE, 'shots.json'), 'utf8')).filter((s) => s.cinematic === cine && (!only || only.includes(s.id)));
const base = JSON.parse(fs.readFileSync(BASE, 'utf8'));
const LOAD_NODES = ['470', '508', '509', '510', '511', '512'];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function upload(file, name) {
  const form = new FormData();
  form.append('image', new Blob([fs.readFileSync(file)]), name);
  form.append('overwrite', 'true');
  const r = await fetch(`${API}/upload/image`, { method: 'POST', body: form });
  if (!r.ok) throw new Error(`upload ${name}: ${r.status}`);
}

function findAccepted(shotId) {
  const dir = path.join(HERE, shotId, 'output');
  if (!fs.existsSync(dir)) return null;
  const f = fs.readdirSync(dir).filter((x) => /_v1_/.test(x)).sort()[0];
  return f ? path.join(dir, f) : null;
}

const byPart = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(HERE, 'shots.json'), 'utf8')).map((s) => [s.source_part, s]));

for (const shot of shots) {
  const dir = path.join(HERE, shot.id);
  fs.mkdirSync(path.join(dir, 'refs'), { recursive: true });
  fs.mkdirSync(path.join(dir, 'output'), { recursive: true });

  // refs: dependencies first (earlier accepted frame), then listed refs
  const refFiles = [];
  for (const d of shot.depends_on) {
    const dep = byPart[d.part];
    const f = dep && findAccepted(dep.id);
    if (!f) throw new Error(`${shot.id}: dependency ${d.part} has no v1 output`);
    refFiles.push(f);
  }
  for (const r of shot.refs) refFiles.push(path.join(ROOT, r.path));
  if (refFiles.length > MAX_REFS) throw new Error(`${shot.id}: too many refs`);
  const refNames = [];
  refFiles.forEach((f, i) => {
    const local = `${i + 1}_${path.basename(f).replace(/[^A-Za-z0-9._-]+/g, '_')}`;
    fs.copyFileSync(f, path.join(dir, 'refs', local));
    refNames.push({ file: f, up: `${shot.id}_ref${i + 1}.png`, local });
  });
  for (const r of refNames) await upload(r.file, r.up);

  // Role lines: tell the edit model what each image is (skipped if the prompt already has them)
  const roleNotes = [...shot.depends_on.map((d) => d.note || 'the previous frame, keep it the same'), ...shot.refs.map((r) => r.note || path.basename(r.path, '.png'))];
  const prompt = /^Image 1\b/.test(shot.prompt)
    ? shot.prompt
    : `${roleNotes.map((n, i) => `Image ${i + 1}: ${n}.`).join(' ')} Match each subject exactly to its reference image, but never copy a reference pose: pose and place everyone as the scene describes. ${shot.prompt}`;
  shot.prompt = prompt + (process.env.EXTRA ? ' ' + process.env.EXTRA : '');

  fs.writeFileSync(
    path.join(dir, 'prompt.md'),
    `# ${shot.id}\n\n${shot.title}\n\nSource: prompts/cinematics (${shot.source_part || 'added shot'})\n\nRefs, in order:\n${refNames.map((r, i) => `${i + 1}. refs/${r.local}`).join('\n')}\n\n\`\`\`\n${shot.prompt}\n\`\`\`\n`,
  );

  for (let v = startV; v < startV + versions; v++) {
    if (fs.readdirSync(path.join(dir, 'output')).some((x) => x.includes(`_v${v}_`))) continue; // already made
    const seed = shot.seed + (v === 1 ? 0 : v * 7);
    const wf = JSON.parse(JSON.stringify(base));
    LOAD_NODES.forEach((n, i) => {
      wf[n].inputs.image = (refNames[i] || refNames[0]).up;
    });
    const enc = wf['459:474'].inputs;
    for (let i = refNames.length + 1; i <= MAX_REFS; i++) delete enc[`images.image_${i}`];
    wf['459:484'].inputs.on_false = shot.prompt;
    wf['459:468'].inputs.switch = true;
    wf['459:456'].inputs.width = 1344;
    wf['459:456'].inputs.height = 768;
    wf['459:504'].inputs.noise_seed = seed;
    const prefix = `${shot.id}_v${v}`;
    wf['461'].inputs.filename_prefix = prefix;
    if (v === startV) fs.writeFileSync(path.join(dir, 'workflow_api.json'), JSON.stringify(wf, null, 2));

    const t0 = Date.now();
    const sub = await fetch(`${API}/prompt`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ prompt: wf }) });
    const subJson = await sub.json();
    if (!sub.ok) throw new Error(`${shot.id} v${v}: ${JSON.stringify(subJson).slice(0, 400)}`);
    const id = subJson.prompt_id;
    let entry;
    while (!entry) {
      await sleep(3000);
      const h = await (await fetch(`${API}/history/${id}`)).json();
      entry = h[id];
      if (Date.now() - t0 > 600000) throw new Error(`${shot.id} v${v}: timeout`);
    }
    if (entry.status.status_str !== 'success') throw new Error(`${shot.id} v${v}: ${JSON.stringify(entry.status).slice(0, 400)}`);
    const img = entry.outputs['461'].images[0];
    const buf = Buffer.from(await (await fetch(`${API}/view?filename=${encodeURIComponent(img.filename)}&type=${img.type}&subfolder=${img.subfolder}`)).arrayBuffer());
    const out = path.join(dir, 'output', `${shot.id}_v${v}_seed${seed}.png`);
    fs.writeFileSync(out, buf);
    console.log(`OK ${shot.id} v${v} seed ${seed} ${Math.round((Date.now() - t0) / 1000)}s`);
  }
}
console.log('DONE');



