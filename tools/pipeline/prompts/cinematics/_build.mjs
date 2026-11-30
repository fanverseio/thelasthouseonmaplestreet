// Generator for the cine_NN files. Run: node _build.mjs  (from this folder). Not game code.
import { writeFileSync, readdirSync, unlinkSync } from 'node:fs';
import { CLIPS } from './_data-clips.mjs';
import { LINES, VOICE, WHO, LOCK, REFS, STYLE_STILL, NEG_BASE } from './_data-lib.mjs';

const pad = (n) => String(n).padStart(2, '0');
const fence = (s) => '```\n' + s + '\n```';
const ROLE = {
  ELENA: 'Elena identity and outfit', FELIX: 'Felix identity and costume', GARTNER: 'Gartner identity (skin tone!)',
  BRIGGS: 'Mr. Briggs, normal', 'BRIGGS-C': 'Mr. Briggs, corrupted', WATCHER: 'Mr. Corwin, the Watcher',
  ROSALIND: 'Rosalind Vane', ANGEL: 'the Angel (lights only)', LOCKET: 'the locket', SMOKE: 'the smoke (faceless)',
  PAINTING: 'the painting canvas (must match the game)',
};
const lineIds = (shots) => [...new Set(shots.flatMap((s) => [...s.text.matchAll(/\u0001(vo_[a-z0-9_]+)\u0001/g)].map((m) => m[1])))];
const charKeyOf = (id) => id.split('_')[1];
const stamp = (s) => `${Math.floor(s / 60)}:${pad(s % 60)}`;

function t2iPrompt(part, dawn) {
  let scene = part.t2i.replace(/\{([A-Z_]+)\}/g, (_, k) => {
    if (!LOCK[k]) throw new Error('bad lock ' + k);
    const [nm, ...r] = LOCK[k].split(', '); return nm + ' (' + r.join(', ') + ')';
  });
  let style = STYLE_STILL;
  if (dawn) style = style.replace('muted teal and amber color grade', 'warm sunrise color grade, bittersweet and hopeful');
  return `${style} ${scene} Single still frame, 16:9, 1280x720, no text.`;
}

function i2vPrompt(part) {
  const shots = part.shots.map((s, i) => {
    if (i === 0) return `[Shot 1] Cinematic 3D CG, stylized realism, ${s.text}`;
    return `[Shot ${i + 1}] At ${s.at}, the camera cuts to ${s.text}`;
  }).join(' ');
  return [
    'For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.',
    '',
    `integrated_multimodal_description: ${shots}`,
    '',
    `overall_soundscape: ${part.sound}`,
    '',
    'non_diegetic_music: N/A',
  ].join('\n').replace(/\u0001[^\u0001]*\u0001/g, '');
}

for (const f of readdirSync('.')) if (/^cine_\d\d_.*\.md$/.test(f)) unlinkSync(f);

const index = [];
for (const c of CLIPS) {
  const fname = `cine_${pad(c.n)}_${c.id}.md`;
  const neg = `${NEG_BASE}, ${c.negExtra}`;
  const negDawn = neg.replace(', bright daylight', '').replace(', coat', '');
  let t = 0;
  const rows = [];
  const body = [];
  c.parts.forEach((p, i) => {
    const pid = `cine_${pad(c.n)}_${pad(i + 1)}`;
    const a = t; t += p.use;
    const ids = lineIds(p.shots);
    const refKeys = p.refs;
    rows.push(`| ${pid} | ${p.title} | I2V (+T2I) | ${p.gen} s | ${p.use} s | ${ids.length ? ids.length : 'none'} | ${p.chain ? 'last frame of ' + `cine_${pad(c.n)}_${pad(i)}` : 'T2I start frame'} |`);
    const refLines = refKeys.flatMap((k) => REFS[k].map((f) => `  - \`${f}\` (${ROLE[k] ?? k})`)).join('\n');
    body.push(`---\n\n## ${pid}: ${p.title} (${stamp(a)}-${stamp(t)})\n`);
    body.push(`- **Gen** ${p.gen} s, **Use** ${p.use} s, 16:9, 720p.${p.flag ? ' **' + p.flag + '.**' : ''}`);
    body.push(`- **Start frame:** ${p.chain ? `use the last frame of \`cine_${pad(c.n)}_${pad(i)}\` (best take) as \`<Picture 1>\`. The [T2I] prompt below is the fallback if you cannot chain.` : 'make it with the [T2I] prompt, then use it as `<Picture 1>`.'}`);
    if (p.note) body.push(`- **Note:** ${p.note}`);
    body.push(`- **Reference images for the T2I** (all paths under \`D:\\Codes\\TheLastHouseonMapleStreet\\asset_creation\\\`):\n${refLines}\n`);
    body.push(`### [T2I] ${pid} start frame\n`);
    body.push(fence(t2iPrompt(p, p.dawn)));
    body.push(`Negative (if the image model has a field; otherwise add \`Avoid:\` and this text):\n`);
    body.push(fence(p.dawn ? negDawn : neg));
    body.push(`### [I2V] ${pid} animate\n`);
    body.push(fence(i2vPrompt(p)));
    if (ids.length) {
      body.push(`### VOICE ${pid} (also in the prompt above; kept for a separate voice pass)\n`);
      body.push('| Speaker | Line id | Voice style | Text |\n|---|---|---|---|');
      for (const id of ids) {
        const k = charKeyOf(id);
        body.push(`| ${WHO[k]} | \`${id}\` | ${VOICE[k]} | "${LINES[id]}" |`);
      }
      body.push('');
    } else {
      body.push(`### VOICE ${pid}\n\nNone. Sound effects and ambience only.\n`);
    }
  });
  const total = t;
  const head = [
    `# cine_${pad(c.n)}: \`${c.id}\`${c.suffix ?? ''}`,
    '',
    `${c.intro} **${c.parts.length} parts, ${total} s total.** Priority ${c.pri}. Stitch the parts, in order, into \`${c.id}.mp4\`.`,
    '',
    'Format: MiniMax H3, see `FORMAT-minimax-h3.md`. Each part is one **[T2I]** start-frame prompt (image model) plus one **[I2V]** prompt (H3, image-to-video with audio). Paste the [I2V] block as is. It has no negative field: the canon limits are written into it as positive statements. Reject takes per `README.md`.',
    '',
    ...(c.warning ? [`**Before you start:** ${c.warning}`, ''] : []),
    ...(c.lineNote ? [`**Line note:** ${c.lineNote}`, ''] : []),
    '| Part | Shot | Mode | Gen | Use | Lines | Start frame |',
    '|---|---|---|---|---|---|---|',
    ...rows,
    '',
  ];
  writeFileSync(fname, head.join('\n') + '\n' + body.join('\n') + '\n');
  index.push({ c, fname, total, parts: c.parts.length });
}
writeFileSync('_index.json', JSON.stringify(index.map((x) => ({ file: x.fname, id: x.c.id, parts: x.parts, total: x.total, pri: x.c.pri })), null, 1));
console.log(index.map((x) => `${x.fname} ${x.parts} parts ${x.total}s`).join('\n'));
console.log('prompts', index.reduce((a, x) => a + x.parts, 0), 'total s', index.reduce((a, x) => a + x.total, 0));
