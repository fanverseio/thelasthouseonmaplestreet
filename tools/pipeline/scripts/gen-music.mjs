#!/usr/bin/env node
// ElevenLabs Music: background loops for The Last House (asset generation only; the game never calls ElevenLabs).
// Reads ELEVENLABS_API_KEY from the repo .env (or asset_creation/.env). Never prints or writes the key.
//
//   node asset_creation/audio/gen-music.mjs account          credits used and left
//   node asset_creation/audio/gen-music.mjs one <id> [--force]
//   node asset_creation/audio/gen-music.mjs all [--force]
//
// Output: asset_creation/audio/music/<id>.mp3 (git-ignored). Copy into the game only after the author approves.
import { existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
for (const f of [path.join(root, 'asset_creation/.env'), path.join(root, '.env')]) if (existsSync(f)) process.loadEnvFile(f);
const KEY = process.env.ELEVENLABS_API_KEY ?? '';
const OUT = path.join(here, 'music');

// One shared language per theme so the tracks of a set sound like one score.
const EXPLORE =
  'Instrumental horror film score, slow suspense underscore for walking through a foggy suburban street on Halloween night. ' +
  'Key of D minor, 60 BPM, sparse. Low cello drone, soft felt piano notes, distant music-box motif, airy string harmonics, ' +
  'quiet heartbeat-like low pulse. Restrained, eerie, uneasy, cinematic. No vocals, no drums kit, no sudden loud hits. ' +
  'Even volume from start to end with no intro build and no ending, so it loops seamlessly.';
const FIGHT =
  'Instrumental epic dark orchestral battle music for a supernatural fight in a haunted neighbourhood. ' +
  'Key of D minor, 140 BPM, driving. Pounding taiko and low brass ostinato, aggressive staccato strings, dark choir pads without words, ' +
  'braams, rising tension. Pumped up, heroic but menacing. No vocals with lyrics. ' +
  'Steady intensity from start to end with no intro and no ending, so it loops seamlessly.';

export const TRACKS = [
  { id: 'mus_explore_01', seconds: 120, prompt: `${EXPLORE} Variation: the music-box motif leads, cello drone underneath.` },
  { id: 'mus_explore_02', seconds: 120, prompt: `${EXPLORE} Variation: whispering strings and low piano clusters lead, the music-box motif returns faintly.` },
  { id: 'mus_explore_03', seconds: 120, prompt: `${EXPLORE} Variation: deeper and darker, led by low felt piano and a slow ticking clock texture with bowed metal shimmer. Strings stay very quiet in the far background and never lead; no solo violin, no string melody.` },
  { id: 'mus_fight_01', seconds: 90, prompt: `${FIGHT} Variation: taiko and brass lead, the D minor theme on horns.` },
  { id: 'mus_fight_02', seconds: 90, prompt: `${FIGHT} Variation: fast string ostinato and choir lead, the same D minor theme on high strings.` },
];

function fail(m) {
  console.error(m);
  process.exit(1);
}

async function api(p, init = {}) {
  if (!KEY) fail('ELEVENLABS_API_KEY is not set.');
  const res = await fetch(`https://api.elevenlabs.io${p}`, { ...init, headers: { 'xi-api-key': KEY, ...(init.headers ?? {}) } });
  if (!res.ok) fail(`${p}: HTTP ${res.status} ${(await res.text()).slice(0, 300)}`);
  return res;
}

async function account() {
  const s = await (await api('/v1/user/subscription')).json();
  return { used: s.character_count, limit: s.character_limit, tier: s.tier };
}

async function make(t, force) {
  const file = path.join(OUT, `${t.id}.mp3`);
  if (!force && existsSync(file) && statSync(file).size > 0) return console.log(`${t.id}: exists, skipped`);
  const res = await api('/v1/music?output_format=mp3_44100_128', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ prompt: t.prompt, music_length_ms: t.seconds * 1000, model_id: 'music_v1', force_instrumental: true }),
  });
  mkdirSync(OUT, { recursive: true });
  writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  console.log(`${t.id}: ${file} (${Math.round(statSync(file).size / 1024)} KB)`);
}

const [cmd, id] = process.argv.slice(2);
const force = process.argv.includes('--force');
// A low suspense drone bed (sound-effects model, seamless loop, 30 s max).
const DRONE = {
  id: 'amb_drone_suspense',
  seconds: 30,
  text:
    'Low suspense drone for a horror game, deep sub-bass hum around the note D, slow breathing swells, faint dark metallic resonance, ' +
    'distant wind, no melody, no percussion, no sudden sounds, constant and quiet, seamless loop.',
};
if (cmd === 'drone') {
  const file = path.join(OUT, `${DRONE.id}.mp3`);
  const before = await account();
  const res = await api('/v1/sound-generation?output_format=mp3_44100_128', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ text: DRONE.text, duration_seconds: DRONE.seconds, prompt_influence: 0.5, loop: true, model_id: 'eleven_text_to_sound_v2' }),
  });
  mkdirSync(OUT, { recursive: true });
  writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  console.log(`${DRONE.id}: ${file} (${Math.round(statSync(file).size / 1024)} KB)`);
  await new Promise((r) => setTimeout(r, 20000));
  const after = await account();
  console.log(`credits used by this run: ${after.used - before.used} (left ${after.limit - after.used} of ${after.limit}, ${after.tier})`);
  process.exit(0);
}
if (cmd === 'account') console.log(await account());
else if (cmd === 'one') {
  const t = TRACKS.find((x) => x.id === id) ?? fail(`Unknown id ${id}`);
  const before = await account();
  await make(t, force);
  await new Promise((r) => setTimeout(r, 20000)); // the counter lags
  const after = await account();
  console.log(`credits used by this run: ${after.used - before.used} (left ${after.limit - after.used} of ${after.limit}, ${after.tier})`);
} else if (cmd === 'all') {
  const before = await account();
  for (const t of TRACKS) await make(t, force);
  await new Promise((r) => setTimeout(r, 20000));
  const after = await account();
  console.log(`credits used by this run: ${after.used - before.used} (left ${after.limit - after.used} of ${after.limit}, ${after.tier})`);
} else fail('usage: account | one <id> [--force] | all [--force]');
