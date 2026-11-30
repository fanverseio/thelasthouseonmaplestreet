// Usage: node run-video.mjs <cinematic numbers, comma separated | all>
// Image-to-video with the local MiniMax H3 ref2va workflow (video_pika_h3_flex_ref2va), dialogue and sound effects, no music.
// Env: ONLY=<shot ids, comma separated>, FORCE=1 to redo clips that already exist, SEED_OFFSET=<n> for a retake (default 5000).
// Per shot it writes <shot folder>/video/<id>_seed<N>.mp4 and <shot folder>/video/prompt.txt
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const MD_DIR = path.join(ROOT, 'prompts', 'cinematics');
const BASE = path.join(ROOT, 'comfy', 'workflows', 'video_pika_h3_flex_ref2va.json');
const API = 'http://127.0.0.1:8000';
const TIMEOUT_MS = 50 * 60 * 1000;

const arg = process.argv[2] || 'all';
const wanted = arg === 'all' ? null : arg.split(',').map(Number);
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, ''));
const shots = readJson(path.join(HERE, 'shots.json'));
const accepted = fs.existsSync(path.join(HERE, 'accepted.json')) ? readJson(path.join(HERE, 'accepted.json')) : {};
const overrides = fs.existsSync(path.join(HERE, 'video-prompts.json')) ? readJson(path.join(HERE, 'video-prompts.json')) : {};
const base = readJson(BASE);

function styleFrame(shot) {
  const dir = path.join(HERE, shot.id, 'output');
  if (!fs.existsSync(dir)) return null;
  if (accepted[shot.id] && fs.existsSync(path.join(dir, accepted[shot.id]))) return path.join(dir, accepted[shot.id]);
  const files = fs.readdirSync(dir, { withFileTypes: true }).filter((d) => d.isFile() && /\.png$/.test(d.name)).map((d) => d.name);
  const ver = (n) => Number((n.match(/_v(\d+)_/) || [0, 0])[1]);
  files.sort((a, b) => ver(b) - ver(a));
  return files[0] ? path.join(dir, files[0]) : null;
}

// Parse the I2V prompt and Gen seconds for a source part (cine_NN_PP) from the md files.
function fromMd(part) {
  const cine = part.slice(5, 7);
  const f = fs.readdirSync(MD_DIR).find((x) => x.startsWith(`cine_${cine}_`) && x.endsWith('.md'));
  const text = fs.readFileSync(path.join(MD_DIR, f), 'utf8');
  const sec = text.split(/^## (?=cine_\d\d_\d\d:)/m).find((s) => s.startsWith(part + ':'));
  if (!sec) return null;
  const gen = Number((sec.match(/\*\*Gen\*\*\s*(\d+)\s*s/) || [])[1]);
  const m = sec.match(/### \[I2V\][^\n]*\n+```\n([\s\S]*?)\n```/);
  return m ? { prompt: m[1].trim(), seconds: gen || 5 } : null;
}

function noMusic(p) {
  const i = p.indexOf('non_diegetic_music:');
  return (i < 0 ? p + '\n\n' : p.slice(0, i)) + 'non_diegetic_music: N/A';
}

async function upload(file, name) {
  const form = new FormData();
  form.append('image', new Blob([fs.readFileSync(file)]), name);
  form.append('overwrite', 'true');
  const r = await fetch(`${API}/upload/image`, { method: 'POST', body: form });
  if (!r.ok) throw new Error(`upload ${name}: ${r.status}`);
}

const queue = shots.filter((s) => (!wanted || wanted.includes(s.cinematic)) && (!only || only.includes(s.id)));
queue.sort((a, b) => a.cinematic - b.cinematic || a.order - b.order);
const results = [];
// Cool-down gaps are read from gaps.json after every clip, so they can be changed while the batch runs.
const gaps = () => { try { return readJson(path.join(HERE, 'gaps.json')); } catch { return { gap_min: 3, big_gap_min: 7 }; } };
let generated = 0;

for (const shot of queue) {
  const dir = path.join(HERE, shot.id, 'video');
  try {
    fs.mkdirSync(dir, { recursive: true });
    if (!process.env.FORCE && fs.readdirSync(dir).some((x) => x.endsWith('.mp4'))) { console.log(`SKIP ${shot.id} (clip exists)`); continue; }
    const frame = styleFrame(shot);
    if (!frame) throw new Error('no style frame');
    const o = overrides[shot.id];
    const src = o || (shot.source_part ? fromMd(shot.source_part) : null);
    if (!src) throw new Error('no video prompt');
    const prompt = noMusic(src.prompt);
    const seconds = src.seconds || 5;
    const seed = shot.seed + Number(process.env.SEED_OFFSET || 5000); // SEED_OFFSET: retake with a new seed (new file name, the old clip is kept)

    const up = `${shot.id}_frame.png`;
    await upload(frame, up);
    const wf = JSON.parse(JSON.stringify(base));
    wf['149'].inputs.image = up;
    delete wf['136'].inputs['ref_images.ref_image_1'];
    delete wf['136'].inputs['ref_audios.ref_audio_0'];
    wf['138'].inputs.value = prompt;
    wf['132'].inputs.value = seconds;
    wf['129'].inputs.noise_seed = seed;
    wf['92'].inputs.filename_prefix = `video/${shot.id}`;
    fs.writeFileSync(path.join(dir, 'prompt.txt'), `frame: ${path.relative(HERE, frame)}\nseconds: ${seconds}\nseed: ${seed}\n\n${prompt}\n`);

    const t0 = Date.now();
    const sub = await fetch(`${API}/prompt`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ prompt: wf }) });
    const subJson = await sub.json();
    if (!sub.ok) throw new Error(JSON.stringify(subJson).slice(0, 500));
    const id = subJson.prompt_id;
    let entry;
    while (!entry) {
      await sleep(5000);
      entry = (await (await fetch(`${API}/history/${id}`)).json())[id];
      if (Date.now() - t0 > TIMEOUT_MS) { await fetch(`${API}/interrupt`, { method: 'POST' }); throw new Error('timeout'); }
    }
    if (entry.status.status_str !== 'success') {
      const msg = (entry.status.messages || []).filter((m) => m[0] === 'execution_error').map((m) => m[1].exception_message).join(' ');
      throw new Error(`failed: ${msg.slice(0, 400)}`);
    }
    const out = entry.outputs['92'];
    const item = (out.images || out.videos || out.gifs || [])[0];
    if (!item) throw new Error('no video output');
    const buf = Buffer.from(await (await fetch(`${API}/view?filename=${encodeURIComponent(item.filename)}&type=${item.type}&subfolder=${encodeURIComponent(item.subfolder || '')}`)).arrayBuffer());
    const file = path.join(dir, `${shot.id}_seed${seed}.mp4`);
    fs.writeFileSync(file, buf);
    console.log(`OK ${shot.id} ${seconds}s clip, ${Math.round((Date.now() - t0) / 1000)}s render, ${Math.round(buf.length / 1024)} KB`);
    results.push({ id: shot.id, ok: true });
  } catch (e) {
    console.log(`FAIL ${shot.id}: ${e.message}`);
    results.push({ id: shot.id, ok: false, error: e.message });
  }
  generated++;
  if (shot !== queue[queue.length - 1]) {
    const g = gaps();
    const mins = generated % 5 === 0 ? g.big_gap_min : g.gap_min;
    console.log(`COOLDOWN ${mins} min after clip ${generated}`);
    await sleep(mins * 60 * 1000);
  }
}
fs.writeFileSync(path.join(HERE, 'video-run-report.json'), JSON.stringify(results, null, 2));
console.log('DONE');



