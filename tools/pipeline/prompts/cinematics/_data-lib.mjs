// Shared constants for the cinematic prompt generator (asset_creation only, not game code).
export const LINES = {
  vo_angel_b1_01: 'Ahh. Air. Moonlight. And a hand that carries her blood. Good evening, Elena.',
  vo_elena_b1_07: 'Who said that?',
  vo_angel_b1_02: 'The locket, child. Or the thing that sleeps in it. Your grandmother called me her Angel. I never corrected her.',
  vo_felix_b1_01: 'Mom?',
  vo_elena_b1_08: "Felix! Stay there, I'm coming!",
  vo_felix_b3_01: 'Mom. You came.',
  vo_elena_b3_01: 'Felix! Baby, come here, come here...',
  vo_felix_b3_02: "I can't. I'm not really here. It's counting, Mom. Don't let it count to two.",
  vo_felix_b3_03: "Mr. Briggs' yard. It's inside him now. Please be careful.",
  vo_elena_b4_02: 'Come back, Harold. Come back.',
  vo_briggs_b4_04: "The boy... Gartner's boy came running past. Crying. I think I frightened him.",
  vo_elena_b4_03: "I'm sorry. I'm so sorry.",
  vo_gartner_b5_03: "It said I could help, 'cause I know the way. We go down the back lane behind sixty-six. Nobody sees you there.",
  vo_gartner_b5_04: "The door of the old house was open, and Felix went in, and it shut. And the voice laughed. It wasn't nice anymore.",
  vo_elena_b6_02: "Let's see you, then.",
  vo_watcher_b6_01: 'Felix. Felix went by. Little feet, little lantern. I watched.',
  vo_watcher_b6_06: 'I was meant to watch the house. Somewhere along the way I started watching for it. The key. Go.',
  vo_elena_b6_03: 'Rest now.',
  // Beat 8 lines were written for the old mirror. These two are PROPOSED painting rewrites (game text not yet changed).
  vo_elena_b8_01: "That's not right. The painting... it's moving.",
  vo_felix_b8_01: "Mom. Don't be scared. I'm only in here with them.",
  vo_felix_b8_02: "It's cracked. Great-grandma's lock. I made it crack. I didn't mean to, I was only playing with the light.",
  vo_felix_b8_03: "It wants you too. It needs you too. Don't let it...",
  vo_elena_b8_02: 'Felix! ...Felix.',
  vo_elena_b9_01: "Grandma's house. I was here once, when I was little. I don't remember this hall.",
  vo_smoke_b10_01: 'Daughter of her daughter.',
  vo_smoke_b10_02: 'Two keys of her blood. The boy opened the door a crack.',
  vo_elena_b10_01: "Felix! He's asleep. He's inside the light.",
  vo_smoke_b10_03: 'I called him with her voice. I called you with his. Every road on this street led here.',
  vo_smoke_b10_04: 'You will open it wide.',
  vo_felix_b11_01: "Mom! It's letting go a bit. Every time you fix one, it holds me less.",
  vo_felix_b11_02: "You're doing it. You're really doing it. Keep going.",
  vo_elena_end_k1: "Felix. Let go of it, baby. I've got it now.",
  vo_felix_end_k1: "Mom? It's gone heavy. Are you okay?",
  vo_elena_end_k2: "I'm okay. It's mine to hold now. Let's go home.",
  vo_angel_end_k1: 'The keeper walks out of her own house. Rosalind never managed that. Well done, Elena.',
  vo_elena_end_b1: "I don't care what it costs. Give me my son.",
  vo_felix_end_b1: "Mom! I'm out! ...Mom? What's that noise?",
  vo_smoke_end_b1: 'Thank you.',
  vo_elena_end_b2: "Run, Felix. Don't look back.",
};

export const VOICE = {
  elena: 'a warm, tired American adult woman\'s voice, frightened but determined',
  angel: 'an androgynous, theatrical, curious American-accented voice, silky and amused',
  felix: 'a soft, bright American boy\'s voice, about 8 years old',
  gartner: 'a thin, scared American boy\'s voice, about 9 years old',
  briggs: 'a gruff, hoarse old American man\'s voice',
  watcher: 'a thin, dry old American man\'s voice',
  smoke: 'a low, faceless, resonant voice with no visible source',
};

export const WHO = {
  elena: 'Elena', angel: 'The Angel', felix: 'Felix', gartner: 'Gartner',
  briggs: 'Mr. Briggs', watcher: 'Mr. Corwin', smoke: 'The smoke',
};

// say(): builds the H3 speaker sentence. sid = (S1).. ; key = voice key; id = line id.
// opts: style (e.g. ' in a hushed whisper'), off (off-screen voiceover), lips (text after "while"), again (omit voice description)
export function say(sid, key, id, opts = {}) {
  const t = LINES[id];
  if (!t) throw new Error('missing line ' + id);
  const who = WHO[key];
  const v = opts.again ? '' : `, ${VOICE[key]},`;
  const style = opts.style ? (opts.off ? ',' + opts.style : opts.style) : '';
  const verb = opts.off ? 'says in an off-screen voiceover' : 'says';
  const lips = opts.lips ? ` while ${opts.lips}.` : '';
  return `\u0001${id}\u0001${who} (${sid})${v} ${verb}${style}: <d>[English] ${t}</d>${lips}`;
}

export const STYLE_STILL =
  'Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore.';

export const LOCK = {
  ELENA: 'Elena, a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain',
  FELIX_SPIRIT: 'Felix, an 8-year-old boy with messy light brown hair and a gentle face, in a half-finished homemade bedsheet ghost costume with the hood pushed back, safety pins, striped pyjama trousers and sneakers, softly translucent with a cool blue-white glow, calm and sad, never scary',
  FELIX_SOLID: 'Felix, an 8-year-old boy with messy light brown hair and a gentle face, in a half-finished homemade bedsheet ghost costume, striped pyjama trousers and sneakers, solid, warm and real, not translucent, unharmed',
  FELIX_ASLEEP: 'Felix, an 8-year-old boy with messy light brown hair in a half-finished bedsheet ghost costume and striped pyjama trousers, floating asleep, eyes closed, peaceful and unharmed',
  GARTNER: 'Gartner, a 9-year-old mixed-race boy with warm light-brown skin and short curly dark hair, in an oversized faded red hoodie, cargo shorts and muddy sneakers, a homemade cardboard sword wrapped in silver tape, a walkie-talkie in his pocket',
  BRIGGS: 'Mr. Briggs, a soft broad man in his late 60s with thinning grey hair and grey stubble, in a brown cable-knit cardigan with leather elbow patches and a checked flannel shirt, reading glasses on a cord, fully human',
  BRIGGS_C: 'Mr. Briggs corrupted by smoke, a man in his late 60s in a brown cable-knit cardigan with leather elbow patches, elongated arms and legs, pale grey skin, eyes of swirling black smoke, recognisably human and pitiable',
  WATCHER: 'Mr. Corwin, a very tall thin man in his 80s with a gaunt face and long white hair combed back, in a long dark charcoal wool overcoat buttoned to the neck, heavy brass binoculars on a leather strap',
  ROSALIND: 'Rosalind Vane, a tall straight-backed woman with a long silver braid and sharp kind grey eyes, in a deep plum wool dress with a high collar and a dark green knitted shawl',
  SMOKE: 'the evil, thick swirling black smoke with tiny ember sparks deep inside, completely shapeless and faceless, no eyes, no mouth, no limbs, no human shape',
  ANGEL: 'the Angel, only a cluster of about ten small floating lights, pale violet and silver around a soft bright core, with bloom and faint light trails, no body, no face, no wings',
};

export const REFS = {
  ELENA: ['i2i\\output\\tpose_elena.png', 'img\\Elena Hart_ Cinematic Character Study.png'],
  FELIX: ['i2i\\output\\tpose_felix.png', 'img\\Felix Hart_ Ethereal Ghost Boy Character Sheet.png'],
  GARTNER: ['i2i\\output\\tpose_gartner.png', 'img\\Gartner_ The Courageous Cardboard Knight.png'],
  BRIGGS: ['i2i\\output\\tpose_briggs.png'],
  'BRIGGS-C': ['i2i\\output\\tpose_briggs_corrupted.png', 'img\\Mr Briggs_ Haunted Creature Turnaround.png'],
  WATCHER: ['i2i\\output\\tpose_corwin_v2.png', 'img\\Mr. Corwin Character Concept Board.png'],
  ROSALIND: ['i2i\\output\\tpose_rosalind.png', 'img\\Rosalind Vane Character Concept Board.png'],
  ANGEL: ['img\\The Angel_ Spirit Locket Design Sheet.png'],
  LOCKET: ['img\\Whispering Locket Prop Sheet.png'],
  SMOKE: ['img\\The Evil Beneath_ Smoke Entity Reference Board.png'],
  PAINTING: ['..\\apps\\client\\public\\assets\\textures\\painting_rosalind_family.jpg'],
};

export const NEG_BASE =
  'gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes';
