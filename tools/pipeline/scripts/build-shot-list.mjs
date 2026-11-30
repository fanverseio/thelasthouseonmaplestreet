// Builds shots.json + SHOT-LIST.md from asset_creation/prompts/cinematics/cine_*.md
// One source part (cine_NN_PP) = one shot (one take, one subject). Scenes are grouped by place/time below.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));

const root = path.resolve(HERE, '..');
const srcDir = path.join(root, 'prompts', 'cinematics');
const outJson = path.join(HERE, 'shots.json');
const outMd = path.join(HERE, 'SHOT-LIST.md');

// Scene grouping: arrays of source part numbers per scene. Draft: edit freely.
const SCENES = {
  1: [[1, 2], [3], [4]],
  2: [[1, 2]],
  3: [[1, 2, 3, 4]],
  4: [[1, 2]],
  5: [[1, 2]],
  6: [[1, 2], [3]],
  7: [[1, 2]],
  8: [[1, 2]],
  9: [[1, 2]],
  10: [[1, 2, 3, 4]],
  11: [[1, 2]],
  12: [[1, 2]],
  13: [[1, 2, 3, 4]],
  14: [[1, 2, 3]],
  15: [[1, 2], [3]],
  16: [[1, 2], [3]],
};

const pad = (n) => String(n).padStart(2, '0');
const files = fs.readdirSync(srcDir).filter((f) => /^cine_\d\d_.*\.md$/.test(f)).sort();
const shots = [];
const problems = [];

for (const f of files) {
  const cine = Number(f.slice(5, 7));
  const text = fs.readFileSync(path.join(srcDir, f), 'utf8');
  const cineName = (text.match(/^# cine_\d\d: `([^`]+)`/m) || [])[1] || '';
  const sections = text.split(/^## (?=cine_\d\d_\d\d:)/m).slice(1);
  const sceneOf = {};
  const shotNo = {};
  (SCENES[cine] || []).forEach((parts, si) => {
    parts.forEach((p, k) => {
      sceneOf[p] = si + 1;
      shotNo[p] = k + 1;
    });
  });
  for (const sec of sections) {
    const m = sec.match(/^cine_(\d\d)_(\d\d): ([^\n]*)/);
    const part = Number(m[2]);
    const title = m[3].trim();
    if (!sceneOf[part]) problems.push(`${f} part ${part} has no scene`);
    const head = sec.split('```')[0];
    const refs = [];
    const dependsOn = [];
    for (const line of head.split('\n')) {
      const r = line.match(/`([^`]+\.png)`\s*(?:\(([^\n]*)\))?/);
      if (!r) continue;
      let p = r[1].replace(/\\/g, '/').replace(/^asset_creation\//, '');
      const note = (r[2] || '').replace(/\)\s*$/, '').trim();
      if (p.startsWith('video/frames/')) {
        const dep = p.match(/cine_(\d\d)_(\d\d)_start/);
        dependsOn.push({ part: `cine_${dep[1]}_${dep[2]}`, note });
        continue;
      }
      if (!fs.existsSync(path.join(root, p))) problems.push(`${f} part ${part}: missing ref ${p}`);
      refs.push({ path: p, note });
    }
    // Author rule: never use Elena's T-pose as a ref (she ends up T-posing in the frames). Use her character sheet.
    // Same rule for every character: no T-pose or pose-sheet refs. Use the character sheets only.
    const SHEET_OF = { briggs: 'Briggs', briggs_corrupted: 'Briggs', gartner: 'Gartner', felix: 'Felix', corwin: 'Corwin', corwin_v2: 'Corwin', rosalind: 'Rosalind', elena: 'Elena', cat: 'Cat', fox: 'Fox', hound: 'Hound' };
    for (let i = refs.length - 1; i >= 0; i--) {
      const mm = refs[i].path.match(/(?:^|\/)t?pose_(\w+)\.png$/) || refs[i].path.match(/(?:^|\/)moss_(\w+)\.png$/);
      if (!mm) continue;
      const who = SHEET_OF[mm[1]] || mm[1];
      refs.splice(i, 1);
      if (!refs.some((r) => r.path.startsWith('img/') && r.path.includes(who))) problems.push(`${f} part ${part}: no character sheet left for ${who}`);
    }
    const block = sec.match(/```\n([\s\S]*?)\n```/);
    let prompt = block ? block[1].trim() : '';
    if (cine === 1 && part === 1) prompt = prompt.replace('Image 1 and Image 2: Elena', 'Image 1: Elena').replace('Image 3: the locket', 'Image 2: the locket').replace('locket from Image 3', 'locket from Image 2');
    if (cine === 1 && part === 2) prompt = prompt.replace(' Image 3: only the sleeve colour.', '');
    if (!prompt) problems.push(`${f} part ${part}: no prompt`);
    if (refs.length + dependsOn.length > 4) problems.push(`${f} part ${part}: ${refs.length + dependsOn.length} refs (>4 slots)`);
    shots.push({
      id: `cine_${pad(cine)}_${pad(sceneOf[part])}_shot_${pad(shotNo[part])}`,
      cinematic: cine,
      cinematic_name: cineName,
      scene: sceneOf[part],
      shot: shotNo[part],
      order: part,
      source_part: `cine_${pad(cine)}_${pad(part)}`,
      title,
      refs,
      depends_on: dependsOn,
      prompt,
      seed: 1000 + cine * 100 + part,
      status: 'planned',
    });
  }
}

// Extra shot requested by the author (POV on the locket). Added after the batch rule: appended number, own order.
const s = shots.find((x) => x.id === 'cine_01_01_shot_01');
if (s) {
  shots.push({
    id: 'cine_01_01_shot_03',
    cinematic: 1,
    cinematic_name: s.cinematic_name,
    scene: 1,
    shot: 3,
    order: 1.5,
    source_part: null,
    title: "Elena's POV: the closed locket in her hands (added)",
    refs: [{ path: 'img/Whispering Locket Prop Sheet.png', note: 'locket design' }, { path: 'img/Elena Hart_ Cinematic Character Study.png', note: 'sleeve colour and wedding ring only' }],
    depends_on: [],
    prompt: 'Image 1: the locket, use its exact design. Image 2: only the dark navy knit cardigan sleeves and the thin gold wedding ring. 16:9 cinematic still, Unreal Engine 5 real-time render, stylized realism. First-person point of view: Elena looks down at her own two hands in dark navy blue knit cardigan sleeves, a thin gold wedding ring, holding the small antique oval silver locket from Image 1, closed, resting in her open palms with her thumb near the clasp. Below the hands, the edge of a wooden hall table and an open drawer, a dim American hallway at night softly out of focus beyond. Warm orange lamp light from the left, cool blue moonlight from a window, volumetric haze, shallow depth of field, muted teal and amber grade. No face, no glow from the locket, no text, no logo.',
    seed: 1150,
    status: 'planned',
  });
}
// Exception: no human-Briggs character sheet exists, so keep his T-pose ref for this shot only, face and clothes only.
const hb = shots.find((x) => x.id === 'cine_04_01_shot_02');
if (hb) hb.refs.unshift({ path: 'i2i/output/tpose_briggs.png', note: 'Mr Briggs as a normal man, use his face and clothes only and do not copy the T-pose' });
// Added by the author: close-up of the Angel speaking (lights only), after the locket-opening insert.
if (s) {
  shots.push({
    id: 'cine_01_01_shot_04',
    cinematic: 1,
    cinematic_name: s.cinematic_name,
    scene: 1,
    shot: 4,
    order: 2.5,
    source_part: null,
    title: 'The Angel speaking: close-up of the lights in mid-air (added)',
    refs: [{ path: 'img/The Angel_ Spirit Locket Design Sheet.png', note: 'the Angel light style' }],
    depends_on: [],
    prompt: 'Image 1: the Angel\'s light, use its style, colours and glow. 16:9 cinematic still, Unreal Engine 5 real-time render, stylized realism. Close-up of the Angel, a loose cluster of about twelve small floating lights hanging in mid-air, pale violet and silver around one soft bright core, with faint light trails, gentle bloom and tiny drifting sparks. The lights have no body, no face, no wings and no human shape. Behind them a dim American hallway at night, far out of focus, warm orange lamp glow on the left and cool blue moonlight from a window on the right, volumetric haze, very shallow depth of field, muted teal and amber grade. No person, no hands, no locket, no text, no logo.',
    seed: 1250,
    status: 'planned',
  });
}// Mark the finished test
if (s) s.status = 'test_done_v1';

shots.sort((a, b) => a.cinematic - b.cinematic || a.order - b.order);
fs.writeFileSync(outJson, JSON.stringify(shots, null, 2));

let md = '# Shot list (draft)\n\nOne shot = one take, no cuts. ID = `cine_<cinematic>_<scene>_shot_<n>`. Scenes are grouped by place and time.\n\n';
let cur = '';
for (const sh of shots) {
  const head = `cine_${pad(sh.cinematic)} ${sh.cinematic_name}`;
  if (head !== cur) {
    cur = head;
    md += `\n## ${head}\n\n| Shot ID | Title | Refs | Status |\n|---|---|---|---|\n`;
  }
  const refs = sh.refs.length + sh.depends_on.length;
  md += `| ${sh.id} | ${sh.title} | ${refs} | ${sh.status} |\n`;
}
fs.writeFileSync(outMd, md);
console.log(`shots: ${shots.length}`);
console.log(problems.length ? 'PROBLEMS:\n' + problems.join('\n') : 'no problems');






