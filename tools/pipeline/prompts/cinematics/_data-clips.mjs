import { say } from './_data-lib.mjs';

const OFF = { off: true };
const NIGHT = 'night, cool blue moonlight, deep shadows, thick low fog';

export const CLIPS = [
  // ---------------------------------------------------------------- 01
  {
    n: 1, id: 'cin_angel_intro', pri: 'P1',
    intro: 'Beat 1, P1. Plays when Elena opens the hall drawer and takes the locket (`locket_taken`). The locket wakes the Angel and shows a memory of Rosalind. The Angel is only lights.',
    negExtra: 'winged angel, angel with a body, glowing person in the locket, jump scare',
    parts: [
      {
        title: 'The locket opens', gen: 10, use: 7, refs: ['ELENA', 'LOCKET', 'ANGEL'], locks: ['ELENA', 'ANGEL'],
        t2i: 'Extreme close-up on the hands of {ELENA}, only the sleeve and hands visible, holding a closed small antique oval silver locket with Art Nouveau filigree on a fine chain, a thin gold wedding ring. A dim American house hallway at night, warm orange lamp from the left, cool blue moonlight from a small window. Locket and hands sharp, background soft.',
        shots: [{ text: `an extreme close-up of the hands of Elena in the oversized dark navy knit cardigan sleeve holding the closed antique silver locket exactly as in <Picture 1>, the hallway, lamp light and moonlight unchanged. The camera pushes in with small amplitude at slow speed. The locket clicks open by itself and a cluster of about ten small floating lights, pale violet and silver around a soft bright core with faint light trails, rises out of it and slowly orbits her hand. The lights have no body, no face and no wings. ${say('S1', 'angel', 'vo_angel_b1_01', { ...OFF, style: ' slowly, warm and amused, at normal volume', lips: 'the lights drift without any mouth or face, pulsing gently with the words' })}` }],
        sound: 'A faint wooden hallway ambience and a distant clock tick sit under the scene. The locket latch gives one soft click, followed by a thin shimmering chime as the lights rise.',
      },
      {
        title: 'The memory of Rosalind', gen: 15, use: 11, refs: ['ROSALIND', 'LOCKET', 'ANGEL', 'ELENA'], locks: ['ROSALIND', 'ANGEL'],
        t2i: 'A sepia old-film memory of a candle-lit stone room, {ROSALIND} kneeling and pressing her palm to a carved seal in the stone floor which glows with warm light, a leather journal and a small antique silver locket held to her chest. Warm candlelight, sepia tones, film flicker and grain.',
        shots: [{ text: `a sepia old-film memory of a candle-lit stone room exactly as in <Picture 1>, Rosalind Vane kneeling at the glowing carved seal with the locket held to her chest. Elena (S1) is heard off-screen. ${say('S1', 'elena', 'vo_elena_b1_07', { ...OFF, style: ' in a startled whisper' })} The camera trucks right with small amplitude at slow speed while candle flames flicker and Rosalind closes the leather journal and looks calmly toward the lens. After a pause, ${say('S2', 'angel', 'vo_angel_b1_02', { ...OFF, style: ' slowly, theatrical, amused and a little tender', lips: 'a few small violet and silver lights drift across the frame without any mouth or face' })}` }],
        sound: 'A low candle crackle and the scrape of stone fill the memory, with the soft rustle of wool and paper. A faint old-film projector flutter runs underneath.',
      },
      {
        title: 'Back in the hallway', gen: 5, use: 4, refs: ['ELENA', 'LOCKET', 'ANGEL'], locks: ['ELENA', 'ANGEL'],
        t2i: 'Medium close-up of {ELENA} holding an open small silver oval locket, a calm halo of {ANGEL} settled above it lighting her face softly from below. A dim American hallway at night, a small window behind her showing a dark foggy street.',
        shots: [{ text: `a medium close-up of Elena in the dark navy knit cardigan holding the open locket exactly as in <Picture 1>, the halo of small violet and silver lights above it. The camera pushes in with small amplitude at slow speed as the sepia memory fades from the hallway wall behind her. She looks up from the locket, startled, and her breath catches. The lights have no body, no face and no wings.` }],
        sound: 'The hallway room tone returns after the old-film flutter fades. Elena draws one short, shaky breath while the lights hum with a faint high shimmer.',
        note: 'Silent on purpose: the game plays `vo_angel_b1_03` and `vo_angel_b1_04` interactively right after this clip.',
      },
    ],
  },
  // ---------------------------------------------------------------- 02
  {
    n: 2, id: 'cin_home_door_felix', pri: 'P1',
    intro: 'Beat 1, P1. Plays when Elena opens the front door (`door.home.front`) after taking the locket. She sees Felix\'s spirit at the end of the path.',
    negExtra: 'scary child, hurt child, jump scare',
    parts: [
      {
        title: 'Elena opens the door', gen: 5, use: 3, refs: ['ELENA'], locks: ['ELENA'],
        t2i: 'Over the shoulder of {ELENA} seen from behind inside a dim hallway at night, her hand on the handle of a closed wooden front door, fog light leaking under the door, warm orange lamp from the side, cool moonlight.',
        shots: [{ text: `an over-the-shoulder shot from inside the dim hallway, Elena in the dark navy knit cardigan seen from behind with her hand on the door handle as in <Picture 1>. The camera pushes in with small amplitude at slow speed as she pulls the wooden front door open. Thick low fog drifts in across the threshold, jack-o'-lanterns glow on the porch steps, the porch bulb flickers, and a garden path leads into fog toward an empty dark street. ${say('S1', 'felix', 'vo_felix_b1_01', { ...OFF, style: ' faintly and far away, with a soft echo' })}` }],
        sound: 'The old door creaks open over a quiet night street. Wind moves through dry leaves, and a porch bulb buzzes and flickers.',
      },
      {
        title: 'Felix in the fog', gen: 5, use: 4, refs: ['FELIX', 'ELENA'], locks: ['ELENA', 'FELIX_SPIRIT'],
        chain: 1,
        t2i: 'Over the shoulder of {ELENA} standing in an open front doorway, looking down a foggy garden path. At the end of the path stands {FELIX_SPIRIT}, facing away. Jack-o\'-lantern light on the porch, cool moonlight, thick fog.',
        shots: [{ text: `an over-the-shoulder shot of Elena standing in the open doorway, looking down the foggy garden path toward the translucent boy Felix in the bedsheet ghost costume as in <Picture 1>. The camera pushes in with small amplitude at slow speed. Elena (S1) steps forward. ${say('S1', 'elena', 'vo_elena_b1_08', { again: false, style: ' urgently, loud and breaking' })} Felix turns his head a little toward her, calm and sad, never scary, then dissolves gently into the fog.` }],
        sound: 'Wind moves quietly through the fog. A faint high shimmer follows Felix as he fades.',
      },
    ],
  },
  // ---------------------------------------------------------------- 03
  {
    n: 3, id: 'seq2_felix_streetlight', pri: 'P1',
    intro: 'Beat 3, P1. Plays at the intersection streetlight (`trg.street.streetlight`, after `seq1_done`). Felix\'s first appearance: he points to Mr. Briggs\' yard and vanishes, and Elena\'s magic wakes.',
    negExtra: 'scary child, hurt child, jump scare',
    parts: [
      {
        title: 'The empty street', gen: 5, use: 5, refs: ['ELENA'], locks: ['ELENA'],
        t2i: 'Wide shot of an empty suburban street intersection at night in thick low fog, dark houses with distant jack-o\'-lanterns on porches, one old cast-iron streetlight with a weak flickering bulb, {ELENA} seen from behind running toward the light.',
        shots: [{ text: `a static wide shot of the foggy empty intersection exactly as in <Picture 1>. The camera pushes in with small amplitude at very slow speed. The old streetlight flickers, then steadies to a pale warm glow. Elena runs on into the edge of the light and stops short, breathing hard, her hands at her sides.` }],
        sound: 'Quiet night fog ambience with distant dry leaves. The streetlight buzzes and ticks as it steadies, and Elena\'s trainers slap the road before she stops, breathing hard.',
      },
      {
        title: 'Felix beneath the light', gen: 8, use: 7, refs: ['FELIX', 'ELENA'], locks: ['ELENA', 'FELIX_SPIRIT'], chain: 1,
        t2i: 'Medium two-shot under an old streetlight in thick fog. {FELIX_SPIRIT}, feet not quite touching the ground, stands in the pale light. {ELENA} stands a few steps away facing him, arms half raised.',
        shots: [{ text: `a medium two-shot under the old streetlight in thick fog. The translucent boy Felix stands in the pale light as in <Picture 1>, with Elena in the dark navy knit cardigan facing him. The camera pushes in with small amplitude at slow speed. ${say('S1', 'felix', 'vo_felix_b3_01', { style: ' softly, with a small smile' })} Elena reaches out toward him with both arms. ${say('S2', 'elena', 'vo_elena_b3_01', { style: ' in a trembling whisper, then stops short' })}` }],
        sound: 'Fog hushes the street and the streetlight hums softly. A faint high shimmer follows Felix, and Elena\'s breath shakes.',
      },
      {
        title: 'Felix points the way', gen: 12, use: 11, refs: ['FELIX', 'ELENA'], locks: ['ELENA', 'FELIX_SPIRIT'], chain: 1,
        t2i: 'Medium two-shot under an old streetlight in thick fog, {FELIX_SPIRIT} lifting one small hand to point down the street toward a darkened house, {ELENA} stopped with her arms lowered, watching him.',
        shots: [{ text: `a medium two-shot under the streetlight as in <Picture 1>, the translucent boy Felix looking up gently at Elena. The camera pushes in with small amplitude at slow speed. ${say('S1', 'felix', 'vo_felix_b3_02', { style: ' sadly and softly' , again: false })} He glances behind him. ${say('S1', 'felix', 'vo_felix_b3_03', { again: true, style: ' quietly, pleading' })} While he speaks the last words, he lifts one small hand and points down the street toward a darkened house with a front yard. Elena follows his finger with her eyes, then looks back at him.` }],
        sound: 'Fog hushes the street and the streetlight hums under the voices. A faint high shimmer follows Felix as he lifts his hand, and a dry leaf skitters across the road.',
      },
      {
        title: 'The bulb bursts, the magic wakes', gen: 10, use: 6, refs: ['ELENA'], locks: ['ELENA'], chain: 1,
        t2i: 'Close-up on {ELENA} looking down at her own open hands, soft pale-gold light glowing from her palms and the veins of her wrists and lighting her astonished face from below, an old streetlight that has just gone dark behind her, thick fog.',
        shots: [{ text: `a wide shot under the old streetlight as in <Picture 1>, where the small translucent boy has just faded into the fog. The streetlight bulb bursts into a shower of harmless sparks and the light goes out. The shot changes to a close-up on Elena looking down at her open hands. The camera pushes in with small amplitude at slow speed as soft pale-gold light glows from her palms and the veins of her wrists, lighting her astonished face from below.` }],
        sound: 'The streetlight buzz ends with a sharp pop and a patter of tiny sparks. A soft rising shimmer builds as the gold light glows in Elena\'s hands, with her shallow breath.',
        note: 'Silent on purpose: the game plays `vo_elena_b3_02` right after this clip.',
      },
    ],
  },
  // ---------------------------------------------------------------- 04
  {
    n: 4, id: 'cin_briggs_purified', pri: 'P1',
    intro: 'Beat 4, P1. Plays when Elena purifies the stunned Mr. Briggs (`briggs_purified`), before the walkie-talkie drops. Alternative to cine_05; only one plays per run. Briggs is a victim, not a villain.',
    negExtra: 'monster, villain, snarling, jump scare',
    parts: [
      {
        title: 'The smoke lifts', gen: 5, use: 4, refs: ['BRIGGS-C', 'BRIGGS', 'ELENA'], locks: ['BRIGGS_C'],
        t2i: '{BRIGGS_C} kneeling on the dead-leaf lawn of a suburban front garden at night, wisps of black smoke leaking from his cuffs and collar, pale-gold magic light falling on him from the right edge of the frame, medium shot, cool blue moonlight and fog.',
        shots: [{ text: `a medium shot of the smoke-corrupted Mr. Briggs kneeling on the lawn exactly as in <Picture 1>, pale-gold light from the right edge falling across him. The camera pushes in with small amplitude at slow speed. Thin ribbons of black smoke, faceless and shapeless, lift off his cuffs and collar and dissolve into the fog. His elongated arms and legs slowly shrink back to normal length and his eyes clear. ${say('S1', 'elena', 'vo_elena_b4_02', { ...OFF, style: ' gently and softly, like talking to a frightened animal' })}` }],
        sound: 'A soft warm shimmer rises with the gold light while a quiet hiss of dissolving smoke fades away. Dead leaves rustle, and a long exhale comes from Briggs.',
      },
      {
        title: 'Harold again', gen: 10, use: 7, refs: ['BRIGGS', 'ELENA'], locks: ['BRIGGS', 'ELENA'], chain: 1,
        t2i: 'Close-up of {BRIGGS} sitting dazed on the front step of his porch, his face kind, tired and confused, {ELENA} kneeling beside him with a hand on his shoulder, the last pale-gold glow fading from her fingers, warm porch light against cool blue shadows.',
        shots: [{ text: `a close-up of Mr. Briggs sitting dazed on his porch step as in <Picture 1>, fully human again, with Elena kneeling beside him. The camera pushes in with small amplitude at slow speed. ${say('S1', 'briggs', 'vo_briggs_b4_04', { style: ' haltingly and hoarse, as if waking up, ashamed' })} Elena squeezes his shoulder and the last gold glow fades from her fingers.` }],
        sound: 'Night fog ambience with a soft porch bulb hum and a faint owl hoot. Briggs breathes unsteadily and fabric rustles as Elena settles beside him.',
      },
    ],
  },
  // ---------------------------------------------------------------- 05
  {
    n: 5, id: 'cin_briggs_destroyed', pri: 'P1',
    intro: 'Beat 4, P1. Plays when Elena destroys the stunned Mr. Briggs with a charged Arcane Bolt (`briggs_destroyed`). Alternative to cine_04; only one plays per run. No pain, no injury: he dissolves into smoke.',
    negExtra: 'body on the ground, pain, screaming, explosion, fire, monster',
    parts: [
      {
        title: 'Into smoke', gen: 5, use: 3, refs: ['BRIGGS-C', 'SMOKE'], locks: ['BRIGGS_C', 'SMOKE'],
        t2i: '{BRIGGS_C} standing stunned and still on a dark suburban lawn at night, black smoke around his collar and cuffs, a woman\'s hand glowing pale gold in the foreground, cool blue moonlight and fog.',
        shots: [{ text: `a medium shot of the stunned, smoke-corrupted Mr. Briggs on the lawn exactly as in <Picture 1>. A soft bolt of pale-gold light strikes him. The camera tilts up at slow speed as his whole figure comes apart into thick swirling black smoke with tiny ember sparks, shapeless and faceless, which rolls up and away over the rooftops into the fog. There is no pain, no injury and no blood, only smoke dispersing.` }],
        sound: 'A low rising whoosh of magic ends in a soft airy release. Wind carries the smoke away over dry leaves, with no scream and no impact.',
      },
      {
        title: 'What is left', gen: 5, use: 4, refs: ['ELENA'], locks: ['ELENA'],
        t2i: 'Low angle on a dark foggy lawn at night with fallen leaves, an empty brown cable-knit cardigan with leather elbow patches lying crumpled on the grass, {ELENA} standing over it, a faint pale-gold glow on her hand.',
        shots: [{ text: `a low-angle shot of the empty brown cardigan crumpled on the lawn exactly as in <Picture 1>, no body, with Elena standing over it. The camera pushes in with small amplitude at slow speed as the last thin wisps of black smoke drift away. Elena slowly lowers her hand, which glows faintly pale gold. ${say('S1', 'elena', 'vo_elena_b4_03', { style: ' in a broken whisper' })}` }],
        sound: 'The night is nearly silent, with a thin wind through dry leaves. Elena\'s breath shakes once.',
      },
    ],
  },
  // ---------------------------------------------------------------- 06
  {
    n: 6, id: 'cin_gartner_confession', pri: 'P1',
    intro: 'Beat 5, P1. Plays when Gartner opens the shed door at No. 40, before the Comfort / Press choice. A flashback of what happened, then Gartner now. Gartner is innocent: scared and guilty-feeling, never sinister.',
    negExtra: 'evil child, sinister smile, villain, jump scare',
    warning: 'The Gartner reference images may predate the mixed-race decision. Check they show warm light-brown skin; if not, regenerate them first.',
    parts: [
      {
        title: 'Flashback: down the back lane', gen: 12, use: 11, refs: ['GARTNER', 'FELIX'], locks: ['GARTNER', 'FELIX_SOLID'],
        t2i: 'Flashback look, slightly desaturated with a soft vignette. A narrow foggy back lane behind old suburban houses at night, wooden fences and nettles, {GARTNER} and {FELIX_SOLID} walking side by side away from the camera, Felix carrying a small lantern, a tall dark old house at the far end of the lane. Small warm lantern glow.',
        shots: [{ text: `a flashback look, slightly desaturated, soft vignette and film grain. The two boys walk side by side away from the camera down the foggy back lane exactly as in <Picture 1>, excited like a small adventure. The camera follows behind them in a slow tracking shot. A faint shimmer hangs in the air near the walkie-talkie in Gartner's pocket. ${say('S1', 'gartner', 'vo_gartner_b5_03', { ...OFF, style: ' haltingly, as a sad memory', lips: 'his lips remain completely closed as the two boys keep walking' })}` }],
        sound: 'Soft footsteps on damp ground and the rustle of nettles and a fence. A distant dog barks once, and the lantern chain creaks gently.',
      },
      {
        title: 'Flashback: the door shuts', gen: 12, use: 10, refs: ['GARTNER', 'FELIX'], locks: ['GARTNER', 'FELIX_SOLID'],
        t2i: 'Flashback look, slightly desaturated. The tall dark open front door of an old Gothic house at night in fog, faint light inside, {FELIX_SOLID} stepping toward the doorway with a lantern, {GARTNER} watching from the path.',
        shots: [{ text: `a flashback look, slightly desaturated. The tall open front door of the old Gothic house exactly as in <Picture 1>, the boy in the ghost costume stepping through the doorway and disappearing inside. The camera pushes in with small amplitude at slow speed. The heavy door swings shut by itself. Gartner runs up and bangs on it with both small fists, then backs away, frightened and crying, clutching his cardboard sword. ${say('S1', 'gartner', 'vo_gartner_b5_04', { ...OFF, style: ' in a shaking voice, close to tears', lips: 'his lips remain completely closed as he backs away from the door' })}` }],
        sound: 'The old door groans and shuts with a heavy thud, then small fists knock on wood. A faint low echo of a laugh fades into wind.',
      },
      {
        title: 'Gartner now', gen: 5, use: 3, refs: ['GARTNER'], locks: ['GARTNER'],
        t2i: 'Full color, present day. Close-up of {GARTNER} with red puffy eyes from crying, the hood half up, holding a walkie-talkie to his chest, inside a cramped wooden garden shed lit by one weak hanging bulb, garden tools and cobwebs behind him, cool moonlight through the open door.',
        shots: [{ text: `a close-up of Gartner in the cramped shed exactly as in <Picture 1>, full color, present day. The camera pushes in with small amplitude at slow speed as he looks up toward the lens, guilty, scared and hoping to be forgiven. He sniffs and holds the walkie-talkie tighter. He does not speak.` }],
        sound: 'The weak bulb buzzes in the quiet shed, with a faint wind at the door. Gartner sniffs and a small hiccup of breath follows.',
        note: 'Silent on purpose: the game plays `vo_gartner_b5_05` right after this clip.',
      },
    ],
  },
  // ---------------------------------------------------------------- 07
  {
    n: 7, id: 'cin_watcher_appear', pri: 'P2',
    intro: 'Beat 6, P2. Plays when Elena places the fuse at House 66 and the porch light snaps on (`fuse_placed`), before the Watcher fight. The Watcher is a corrupted lookout, not a monster.',
    negExtra: 'monster, fangs, claws, snarling, glowing red eyes, jump scare',
    parts: [
      {
        title: 'The porch light', gen: 5, use: 4, refs: ['WATCHER', 'ELENA'], locks: ['WATCHER'],
        t2i: 'A neglected front yard of a tall narrow Victorian house with peeling paint, a porch with a rocking chair, a pale yellow porch bulb just switched on, {WATCHER} seen from behind standing perfectly still on the foggy lawn facing the house, a thin curl of black smoke around his shoes, dead leaves. Static wide shot.',
        shots: [{ text: `a static wide shot of the neglected yard exactly as in <Picture 1>. The porch light snaps on with a pale yellow glow and flickers. The tall thin Mr. Corwin stands perfectly still with his back to the camera, facing the house, a thin curl of black smoke wrapped around his shoes. The camera holds a static shot. Elena (S1) is heard off-screen. ${say('S1', 'elena', 'vo_elena_b6_02', { ...OFF, style: ' in a low, tense whisper' })}` }],
        sound: 'A heavy fuse-box clunk and an electric buzz as the porch bulb snaps on. Dry leaves shift in a cold wind, and the rocking chair creaks once.',
      },
      {
        title: 'He turns', gen: 8, use: 6, refs: ['WATCHER'], locks: ['WATCHER'], chain: 1,
        t2i: 'Slow push-in on {WATCHER} standing on a foggy lawn, a pale yellow porch light behind him, faint black smoke curling at his feet, eerie and frail.',
        shots: [{ text: `a medium shot of the tall thin Mr. Corwin on the foggy lawn as in <Picture 1>. The camera pushes in with small amplitude at slow speed. He turns his head first, then his whole body, unnaturally slowly, and looks straight at the lens with pale deep-set eyes, tilting his head. ${say('S1', 'watcher', 'vo_watcher_b6_01', { style: ' dryly and slowly, almost proud' })} Faint black smoke curls at his feet. He is a corrupted lookout, frail and eerie, not a monster.` }],
        sound: 'A cold wind moves dry leaves across the lawn, with the faint buzz of the porch bulb. His long coat rustles and his shoes drag softly on the grass.',
      },
    ],
  },
  // ---------------------------------------------------------------- 08
  {
    n: 8, id: 'cin_watcher_purified', pri: 'P2',
    intro: 'Beat 6, P2. Plays when Elena purifies the stunned Watcher (`watcher_purified`), before the fence key drops. Alternative to cine_09; only one plays per run.',
    negExtra: 'monster, jump scare',
    parts: [
      {
        title: 'Freed', gen: 5, use: 3, refs: ['WATCHER'], locks: ['WATCHER'],
        t2i: '{WATCHER} kneeling on a dark foggy lawn at night, wisps of black smoke rising from his shoulders, pale-gold magic light falling on him from the left, brass binoculars hanging on his chest, medium shot.',
        shots: [{ text: `a medium shot of the kneeling Mr. Corwin exactly as in <Picture 1>, pale-gold light from the left on his face. The camera pushes in with small amplitude at slow speed. Black smoke, faceless and shapeless, lifts off his shoulders in a long soft ribbon and dissolves into the fog. His gaunt face softens into tired relief and the binoculars slip down on their strap.` }],
        sound: 'A warm soft shimmer rises as the smoke thins into a gentle hiss. Dry leaves stir and Corwin lets out a slow shaky exhale.',
      },
      {
        title: 'The key', gen: 10, use: 8, refs: ['WATCHER', 'ELENA'], locks: ['WATCHER', 'ELENA'], chain: 1,
        t2i: '{WATCHER} kneeling on a foggy lawn, freed and exhausted, looking up with gratitude at {ELENA} standing in front of him, a small old brass key glinting in the grass beside his knee, warm pale-gold light on their faces.',
        shots: [{ text: `a medium shot of the freed Mr. Corwin kneeling before Elena as in <Picture 1>, a small old brass key glinting in the grass beside his knee. The camera pushes in with small amplitude at slow speed. ${say('S1', 'watcher', 'vo_watcher_b6_06', { style: ' slowly and quietly, tired and grateful' })} He lifts a trembling hand toward a side gate in the fence, then lowers it.` }],
        sound: 'Soft wind moves through the fog and a distant porch bulb hums. The brass key clinks faintly in the grass.',
      },
    ],
  },
  // ---------------------------------------------------------------- 09
  {
    n: 9, id: 'cin_watcher_destroyed', pri: 'P2',
    intro: 'Beat 6, P2. Plays when Elena destroys the stunned Watcher with a charged Arcane Bolt (`watcher_destroyed`). Alternative to cine_08; only one plays per run. No pain, no injury: he dissolves into smoke and leaves his coat.',
    negExtra: 'body on the ground, pain, screaming, explosion, fire, monster',
    parts: [
      {
        title: 'Into smoke', gen: 5, use: 3, refs: ['WATCHER', 'SMOKE'], locks: ['WATCHER', 'SMOKE'],
        t2i: '{WATCHER} standing stunned and still on a dark foggy lawn at night, black smoke around his shoes, a woman\'s hand glowing pale gold entering the frame from the right.',
        shots: [{ text: `a medium shot of the stunned Mr. Corwin on the lawn exactly as in <Picture 1>. A soft bolt of pale-gold light strikes him. The camera tilts up at slow speed as his figure gives way to thick swirling black smoke with tiny ember sparks, shapeless and faceless, which streams across the yard and up into the night sky. There is no pain, no injury and no blood, only smoke.` }],
        sound: 'A low rising whoosh of magic ends in a soft airy release. Wind carries the smoke away through dry leaves, with no scream.',
      },
      {
        title: 'What is left', gen: 5, use: 3, refs: ['WATCHER'], locks: ['WATCHER'],
        t2i: 'Low angle on a dark foggy lawn at night with dead leaves, an empty long dark charcoal wool overcoat folded on the grass with heavy brass binoculars on a leather strap and a small old brass key resting on top, a woman\'s long shadow beginning to fall across it.',
        shots: [{ text: `a low-angle shot of the empty charcoal overcoat folded on the grass exactly as in <Picture 1>, no body, the binoculars and brass key on top. The camera pushes in with small amplitude at very slow speed as the long shadow of a woman falls across them and the last wisps of black smoke drift away. ${say('S1', 'elena', 'vo_elena_b6_03', { ...OFF, style: ' in a quiet, sorrowful whisper' })}` }],
        sound: 'The yard is nearly silent, with a thin wind through dry leaves. A small clink comes from the key as the shadow passes.',
      },
    ],
  },
  // ---------------------------------------------------------------- 10
  {
    n: 10, id: 'seq5_felix_mirror', clipFile: 'seq5_felix_mirror', pri: 'P2', suffix: ' (now the painting)',
    intro: 'Beat 8, P2. Plays when Elena presses E on Rosalind\'s painting in the outbuilding (`clue.grounds.painting`, after `padlock_open`). Felix\'s second appearance: he warns her about the cracked seal. The clip id stays `seq5_felix_mirror`. Upload the painting file with every T2I prompt so the canvas matches the one in the game.',
    negExtra: 'mirror, reflection, scary child, hurt child, jump scare',
    lineNote: 'The beat 8 lines in the game still say "mirror" (`vo_felix_b8_01`, `vo_elena_b8_01`). The two lines marked PROPOSED are painting rewrites written for this prompt; update the game text and re-voice them if you approve.',
    parts: [
      {
        title: 'Elena walks up to the painting', gen: 10, use: 6, refs: ['PAINTING', 'ELENA', 'ROSALIND'], locks: ['ELENA'],
        t2i: 'Wide shot from the doorway of a dim old stone outbuilding at night, covered furniture, faint carved runes on the walls, cold blue moonlight through a high window with dust floating in it. On the far wall hangs the large ornate gilded painting from the reference image. {ELENA} seen from behind in the foreground, small in the frame.',
        shots: [{ text: `a wide shot from the doorway of the dim stone outbuilding exactly as in <Picture 1>, the large gilded painting on the far wall. The camera pushes in with small amplitude at slow speed as Elena in the dark navy knit cardigan walks slowly up to the painting and stops. Dust drifts in the cold moonlight and the painted colors seem to breathe. ${say('S1', 'elena', 'vo_elena_b8_01', { style: ' under her breath, uneasy' })}` }],
        sound: 'Cold stone-room ambience with a faint wind through the high window. Elena\'s trainers scuff softly on stone and dust settles with a faint hiss.',
        flag: 'PROPOSED line text',
      },
      {
        title: 'Felix steps out beside the frame', gen: 8, use: 6, refs: ['FELIX', 'PAINTING', 'ELENA'], locks: ['ELENA', 'FELIX_SPIRIT'], chain: 1,
        t2i: 'Medium shot over the shoulder of {ELENA} facing the large gilded oil painting of a woman with a silver braid holding a baby. Beside the frame, from the shadow, steps {FELIX_SPIRIT}, looking up at her worried and ashamed. Cold blue moonlight, dust in the air.',
        shots: [{ text: `a medium shot over Elena's shoulder facing the gilded painting as in <Picture 1>, with the translucent boy Felix standing beside the frame. The camera pushes in with small amplitude at slow speed as he looks up at her, worried and ashamed, calm and sad, never scary. ${say('S1', 'felix', 'vo_felix_b8_01', { style: ' in a small, careful whisper' })}` }],
        sound: 'Cold stone-room ambience with a faint high shimmer around Felix. A soft intake of breath comes from Elena.',
        flag: 'PROPOSED line text',
      },
      {
        title: 'Felix explains', gen: 12, use: 10, refs: ['FELIX', 'PAINTING', 'ELENA'], locks: ['ELENA', 'FELIX_SPIRIT'], chain: 1,
        t2i: 'Medium two-shot in a dim old stone outbuilding, {FELIX_SPIRIT} standing beside a large gilded oil painting looking up at {ELENA} who kneels toward him, cold blue moonlight, dust in the air.',
        shots: [{ text: `a medium shot as in <Picture 1>, the translucent boy Felix beside the gilded painting looking up at Elena. The camera pushes in with small amplitude at slow speed. ${say('S1', 'felix', 'vo_felix_b8_02', { style: ' in a small, guilty voice, near tears' })} Elena kneels toward him, listening, one hand half raised.` }],
        sound: 'Cold stone-room ambience with a faint high shimmer around Felix. A soft intake of breath comes from Elena.',
      },
      {
        title: 'The painting cracks, Felix fades', gen: 10, use: 7, refs: ['PAINTING', 'ELENA'], locks: ['ELENA'], chain: 1,
        t2i: 'Close on the large ornate gilded oil painting of a woman with a long silver braid holding a baby, a hairline crack of cold white light across the canvas, a small translucent blue-white boy figure beside it, a woman\'s hand in a dark navy knit cardigan sleeve reaching toward it. Cold blue moonlight.',
        shots: [{ text: `a close shot on the gilded painting as in <Picture 1>, the translucent boy Felix beside it. ${say('S1', 'felix', 'vo_felix_b8_03', { style: ' urgently, his voice fading' })} A hairline crack of cold white light runs across the canvas and faceless, shapeless pale wisps of smoke drift once across the frame. Felix fades away. The camera pushes in with small amplitude at slow speed as Elena's hand in the navy cardigan sleeve reaches toward the painting and stops just short. ${say('S2', 'elena', 'vo_elena_b8_02', { style: ' hoarsely, calling after him, then softly' })}` }],
        sound: 'A thin glassy crack runs through the room as the light splits the canvas, then a faint low wind. A high shimmer fades out with Felix.',
      },
    ],
  },
  // ---------------------------------------------------------------- 11
  {
    n: 11, id: 'cin_last_house_enter', pri: 'P2',
    intro: 'Beat 9, P2. Plays when Elena opens the front door of the Last House (`door.grounds.last_house_front`, after `runes_done`). Leads into the interior scene.',
    negExtra: 'ghost figures, floating lights, jump scare',
    parts: [
      {
        title: 'The door', gen: 5, use: 3, refs: ['ELENA'], locks: ['ELENA'],
        t2i: 'From behind, {ELENA} stands on the decayed porch of a large abandoned Gothic house at night, dead leaves at her feet, the tall old wooden front door slightly ajar with warm gold light spilling through the crack across the porch boards.',
        shots: [{ text: `a shot from behind Elena on the decayed porch exactly as in <Picture 1>. The camera pushes in with small amplitude at slow speed as she pushes the tall wooden door slowly open and warm gold light spills across her and the porch boards.` }],
        sound: 'A long creak of old hinges and a cold wind moving dead leaves on the porch. Elena\'s trainers shift on warped boards.',
      },
      {
        title: 'The hall', gen: 8, use: 7, refs: ['ELENA', 'ROSALIND'], locks: ['ELENA', 'ROSALIND'], chain: 1,
        t2i: 'A grand dusty entrance hall of a house abandoned for many years: sweeping dark wooden staircase, furniture under white dust sheets, cobwebs, old family portraits on the walls including a stern tall woman with a long silver braid in a plum dress, shafts of gold light with floating dust. {ELENA} stepping inside, looking up. No ghosts, no lights.',
        shots: [{ text: `a wide shot of the dusty entrance hall exactly as in <Picture 1>. The camera pushes in with small amplitude at slow speed as Elena steps inside and looks up at the staircase and the family portraits, awestruck and uneasy. ${say('S1', 'elena', 'vo_elena_b9_01', { style: ' quietly, as if afraid to wake the house' })} Only dust floats in the shafts of gold light.` }],
        sound: 'Echoing silence in a large empty house, with the faint settling creak of old wood. Elena\'s footsteps carry softly on dusty boards.',
      },
    ],
  },
  // ---------------------------------------------------------------- 12
  {
    n: 12, id: 'cin_ritual_enter', pri: 'P3, cut first',
    intro: 'Beat 9 to 10, P3. **First clip to cut if time or the forced-control budget runs short.** Plays when Elena opens the cellar door to the ritual chamber (`door.interior.ritual`, after `board_solved`). Silent: no dialogue.',
    negExtra: 'smoke creature, demon, jump scare',
    parts: [
      {
        title: 'The stair', gen: 5, use: 3, refs: ['ELENA'], locks: ['ELENA'],
        t2i: 'Low wide shot of an old cellar door open onto a long narrow stone stair going down into darkness, cold violet light pulsing from below, {ELENA} seen from behind at the top step.',
        shots: [{ text: `a low wide shot exactly as in <Picture 1>. The camera pushes in with small amplitude at slow speed as the cellar door swings fully open and Elena begins to walk down the long stone stair, seen from behind. Cold violet light pulses slowly from below, calm and quiet, awe and dread.` }],
        sound: 'Old hinges groan as the door swings, then slow footsteps echo down stone steps. A low deep hum pulses from below.',
      },
      {
        title: 'The chamber', gen: 5, use: 3, refs: ['ELENA', 'SMOKE'], locks: ['ELENA', 'SMOKE'], chain: 1,
        t2i: 'Wide low angle on a circular stone ritual chamber: a great carved seal in the floor with faint runes glowing violet, three arched stone doorways around the walls, thin swirling black smoke curling above the seal, {ELENA} small on the last step of the stair.',
        shots: [{ text: `a wide low-angle shot of the circular stone chamber exactly as in <Picture 1>. The camera pushes in with small amplitude at slow speed. Thin swirling black smoke with tiny ember sparks, shapeless and faceless, curls slowly in the air above the carved seal. Elena stops on the last step, small in the frame. The scene is calm and not violent.` }],
        sound: 'A deep low hum swells under a hollow stone-room echo. Small stone grit trickles down a wall as the smoke curls.',
      },
    ],
  },
  // ---------------------------------------------------------------- 13
  {
    n: 13, id: 'seq6_two_keys', pri: 'P3',
    intro: 'Beat 10, P3. Plays when Elena presses E on the central seal (`seal.ritual.central`, after `board_solved`). The smoke reveals the two Living Keys and Elena sees Felix asleep inside the seal\'s light. The smoke speaks (voice only, never a mouth).',
    negExtra: 'chains, cage, child in pain, smoke with limbs, demon, jump scare',
    parts: [
      {
        title: 'The runes ignite', gen: 10, use: 8, refs: ['ELENA'], locks: ['ELENA'],
        t2i: 'Wide shot of a circular stone cellar chamber, a great carved seal in the floor with dark runes just beginning to glow cold violet in the cracks, three arched doorways, {ELENA} standing at the edge of the light, frightened but holding her ground.',
        shots: [{ text: `a wide shot of the circular stone chamber exactly as in <Picture 1>. The camera orbits slowly with large amplitude at slow speed around Elena as ancient runes in the floor and walls ignite one by one with cold violet light, spreading in a ring. She holds her ground, frightened. ${say('S1', 'smoke', 'vo_smoke_b10_01', { ...OFF, style: ' slowly, soft but ominous, with a faint echo', lips: 'the chamber holds only light and shadow, with no mouth or face anywhere' })}` }],
        sound: 'A deep stone hum rises as each rune ignites with a soft crackle of light. Cold air whispers through the arches.',
      },
      {
        title: 'The smoke rises from the seal', gen: 10, use: 9, refs: ['SMOKE', 'ELENA'], locks: ['SMOKE', 'ELENA'], chain: 1,
        t2i: 'Wide shot of a circular stone chamber with glowing violet runes in the floor, thick swirling black smoke with ember sparks rising from the carved seal in the center, completely shapeless and faceless, {ELENA} standing at the edge of the light.',
        shots: [{ text: `a wide shot as in <Picture 1>. The camera pushes in with small amplitude at slow speed toward the seal as thick swirling black smoke with tiny ember sparks rises and coils through the air like slow ink in water. The smoke is completely shapeless and faceless, with no eyes, no mouth and no limbs. It leans toward Elena standing at the edge of the light, then draws back. ${say('S1', 'smoke', 'vo_smoke_b10_02', { ...OFF, style: ' slowly, ominous and calm', lips: 'the smoke remains featureless, with no mouth' })}` }],
        sound: 'A low rolling hum fills the chamber, with a dry rustle like paper as the smoke coils. Ember sparks tick faintly.',
      },
      {
        title: 'Felix asleep in the light', gen: 12, use: 11, refs: ['FELIX', 'ELENA', 'SMOKE'], locks: ['FELIX_ASLEEP', 'ELENA', 'SMOKE'],
        t2i: 'Inside a column of soft pale-gold light rising from a carved stone seal, {FELIX_ASLEEP}, surrounded by gentle light. Black smoke swirls slowly around the outside of the light but never touches him. {ELENA} in the foreground, in profile, stepping forward with one hand reaching out.',
        shots: [{ text: `a shot over Elena's shoulder as in <Picture 1>, the sleeping boy in the column of pale-gold light. The camera pushes in with small amplitude at slow speed. Black smoke swirls around the outside of the light but never touches him. ${say('S1', 'elena', 'vo_elena_b10_01', { style: ' breathless, half in relief, half in fear' })} She steps forward with one hand reaching out. ${say('S2', 'smoke', 'vo_smoke_b10_03', { ...OFF, style: ' slowly, calm and almost gentle', lips: 'the smoke remains featureless, with no mouth' })}` }],
        sound: 'A soft warm hum comes from the golden light under a low rolling hum from the smoke. Elena\'s sharp breath and the faint scrape of her trainers carry over the stone.',
      },
      {
        title: 'The smoke gathers', gen: 5, use: 4, refs: ['SMOKE', 'ELENA', 'FELIX'], locks: ['SMOKE', 'ELENA', 'FELIX_ASLEEP'], chain: 1,
        t2i: 'Low wide angle in a circular stone chamber, thick black smoke gathered into a towering dark mass above the glowing carved seal, leaning down over {ELENA} and the small sleeping boy in pale-gold light, violet runes flaring.',
        shots: [{ text: `a low wide shot exactly as in <Picture 1>. The camera holds a static shot as the thick black smoke, shapeless and faceless, towers above the seal and leans down over Elena and the sleeping boy in the pale-gold light while the violet runes flare brighter. ${say('S1', 'smoke', 'vo_smoke_b10_04', { ...OFF, style: ' low and slow, ominous', lips: 'the smoke remains featureless, with no mouth' })}` }],
        sound: 'The deep hum swells to a peak as the runes flare with a rising shimmer. A rush of cold air moves through the chamber.',
      },
    ],
  },
  // ---------------------------------------------------------------- 14
  {
    n: 14, id: 'cin_felix_anchor', pri: 'P3',
    intro: 'Beat 11, P3. Plays when Elena restores the first anchor during the final ritual. Felix\'s third and last spirit appearance: he encourages her and says each anchor loosens the evil\'s hold on him.',
    negExtra: 'scary child, hurt child, jump scare',
    parts: [
      {
        title: 'The first anchor', gen: 5, use: 4, refs: ['SMOKE'], locks: ['SMOKE'],
        t2i: 'Inside a dark arched stone alcove, a tall carved anchor stone covered in runes beginning to glow warm gold, black smoke curling around its base, cold blue shadows.',
        shots: [{ text: `a shot of the tall carved anchor stone in the arched alcove exactly as in <Picture 1>. The camera pushes in with small amplitude at slow speed as the runes light up and settle into a steady warm gold glow. Thick swirling black smoke with tiny ember sparks, shapeless and faceless, thins and pulls back from the stone like a tide going out. The mood is hopeful.` }],
        sound: 'A warm rising chime-like hum builds as the stone glows. The smoke hisses softly as it retreats.',
      },
      {
        title: 'Felix beside the seal', gen: 8, use: 7, refs: ['FELIX', 'ELENA'], locks: ['ELENA', 'FELIX_SPIRIT'],
        t2i: 'Circular stone chamber, warm gold light against cold blue shadows. {FELIX_SPIRIT}, brighter and calmer than before and smiling with tired hope, stands beside a large carved seal in the floor, {ELENA} kneeling in front of him.',
        shots: [{ text: `a medium shot as in <Picture 1>, Elena kneeling in front of the translucent boy Felix beside the seal. The camera moves softly with small amplitude at slow speed. ${say('S1', 'felix', 'vo_felix_b11_01', { style: ' brightly and breathlessly, with tired hope' })} Elena reaches for his face and her hand passes through gentle light.` }],
        sound: 'A warm low hum from the gold light with a faint high shimmer around Felix. Elena draws a trembling breath.',
      },
      {
        title: 'Keep going', gen: 5, use: 4, refs: ['FELIX'], locks: ['FELIX_SPIRIT'], chain: 1,
        t2i: 'Medium close-up of {FELIX_SPIRIT} grinning in a stone chamber, one small thumb raised, warm gold light against cold blue shadows.',
        shots: [{ text: `a medium close-up of the translucent boy Felix exactly as in <Picture 1>. The camera pushes in with small amplitude at slow speed. ${say('S1', 'felix', 'vo_felix_b11_02', { style: ' warmly and proudly' })} He grins and holds up a small thumbs-up, then fades gently into drifting sparks of warm light.` }],
        sound: 'A warm shimmer rises as Felix breaks into drifting sparks, then fades into quiet stone-room ambience.',
      },
    ],
  },
  // ---------------------------------------------------------------- 15
  {
    n: 15, id: 'cin_ending_keeper', pri: 'P3',
    intro: 'Beat 12, ending A (The Bloodline Keeper), P3. Plays after Elena confirms "Restore the seal and take Felix\'s place as its keeper". Alternative to cine_16; only one plays per run. Felix wakes solid and unharmed; the last shot is the only daylight scene.',
    negExtra: 'translucent boy, ghost boy, child in pain, jump scare',
    parts: [
      {
        title: 'The transfer', gen: 10, use: 7, refs: ['ELENA', 'FELIX', 'SMOKE'], locks: ['ELENA', 'FELIX_ASLEEP', 'SMOKE'],
        t2i: 'A circular stone chamber, warm gold light rising against cold violet shadows. {ELENA} kneels with both hands flat on a large glowing carved seal in the floor, gold light in the veins of her hands. Above the seal, {FELIX_ASLEEP} in a column of soft light.',
        shots: [{ text: `a medium shot exactly as in <Picture 1>, Elena kneeling with both hands on the glowing seal. The camera pushes in with small amplitude at slow speed. A river of soft golden light flows from the sleeping boy down into her hands and arms. Thick black smoke, shapeless and faceless, is pressed back down into the seal and the violet runes calm to a steady glow. ${say('S1', 'elena', 'vo_elena_end_k1', { style: ' gently but strained, through tears' })}` }],
        sound: 'A deep warm hum builds as the gold light flows, a soft rushing sound like wind through grass. The smoke hiss is pressed down into silence.',
      },
      {
        title: 'He wakes', gen: 10, use: 8, refs: ['FELIX', 'ELENA'], locks: ['ELENA', 'FELIX_SOLID'], chain: 1,
        t2i: 'Circular stone chamber, calm warm gold light. {FELIX_SOLID} resting sleepily in the arms of {ELENA}, her eyes wet, a faint gold glow lingering in her hands. Medium close-up.',
        shots: [{ text: `a medium close-up as in <Picture 1>. The golden light fades and Felix settles down out of the air, now solid and warm, fully real, unharmed. The camera pushes in with small amplitude at slow speed as he opens his eyes, sleepy and confused. ${say('S1', 'felix', 'vo_felix_end_k1', { style: ' sleepily, small and worried' })} Elena lifts him into her arms and holds him tight. ${say('S2', 'elena', 'vo_elena_end_k2', { style: ' softly, smiling through tears' })}` }],
        sound: 'The golden hum melts into quiet stone-room air. A slow breath and the soft rustle of cloth as she holds him.',
      },
      {
        title: 'Out of the house at dawn', gen: 10, use: 8, refs: ['ELENA', 'FELIX', 'ANGEL'], locks: ['ELENA', 'FELIX_SOLID'],
        dawn: true,
        t2i: 'Early dawn on a quiet American suburban street, pale orange and pink sunrise sky, thin low mist, old jack-o\'-lanterns burnt out on porches. The tall wooden front door of a large old Gothic house stands slightly open.',
        shots: [{ text: `a wide shot at early dawn exactly as in <Picture 1>, pale orange sky and thin mist. The tall front door opens and Elena in the dark navy knit cardigan walks out holding the hand of Felix in the bedsheet ghost costume and striped pyjama trousers, solid and real, not translucent. They walk down the path together and the door closes behind them by itself. The camera cranes up with small amplitude at slow speed to a final wide shot of the old house, its windows dark and quiet. ${say('S1', 'angel', 'vo_angel_end_k1', { ...OFF, style: ' warmly, proud and a little wistful', lips: 'only a few small violet and silver lights glimmer once in an upper window, with no mouth or face' })}` }],
        sound: 'Soft birdsong at dawn and a light breeze. Two sets of footsteps on a stone path, and the old door closing softly.',
      },
    ],
  },
  // ---------------------------------------------------------------- 16
  {
    n: 16, id: 'cin_ending_broken', pri: 'P3',
    intro: 'Beat 12, ending B (The Broken Seal), P3. Plays after Elena confirms "Break the seal and pull Felix free". Felix is saved, but the evil escapes over Maple Street. Alternative to cine_15; only one plays per run. Elena breaks the seal with her glowing hands, not a weapon (the old `clips.ts` prompt used an iron rod; still waiting for your OK).',
    negExtra: 'weapon, rod, hammer, explosion, fire, smoke with limbs, demon, translucent boy, ghost boy, child in pain, jump scare',
    parts: [
      {
        title: 'The seal breaks', gen: 12, use: 10, refs: ['ELENA', 'FELIX', 'SMOKE'], locks: ['ELENA', 'SMOKE'],
        t2i: 'A circular stone chamber, cold desaturated colors with violet and white flashes. {ELENA} with both hands raised and glowing white-gold above a cracked, glowing carved seal in the floor, black smoke beginning to seep from the cracks.',
        shots: [{ text: `a medium shot exactly as in <Picture 1>, urgent and ominous, no violence. ${say('S1', 'elena', 'vo_elena_end_b1', { style: ' fiercely, shaking' })} Elena slams both glowing white-gold hands down onto the seal and it splits with a flash of white light. The camera shakes slightly at fast speed. The boy Felix in the bedsheet ghost costume drops safely out of the light into her arms, awake, solid and unharmed. ${say('S2', 'felix', 'vo_felix_end_b1', { style: ' in a rush, then small and scared' })} Thick swirling black smoke, shapeless and faceless, pours out of the cracks, past them and up the stairs. ${say('S3', 'smoke', 'vo_smoke_end_b1', { ...OFF, style: ' softly, almost sweetly', lips: 'the smoke remains featureless, with no mouth' })}` }],
        sound: 'A sharp crack of stone and a rushing roar as the seal splits. Dry rumbling continues as smoke pours out and up the stairs.',
      },
      {
        title: 'Run', gen: 10, use: 7, refs: ['ELENA', 'FELIX', 'SMOKE'], locks: ['ELENA', 'FELIX_SOLID', 'SMOKE'],
        t2i: 'Night on Maple Street, an empty suburban road with old streetlights, cold desaturated blue colors. {ELENA} and {FELIX_SOLID} running hand in hand toward the camera down the middle of the road, a dark wall of black smoke far behind them.',
        shots: [{ text: `a wide shot exactly as in <Picture 1>. The camera tracks backward at fast speed in front of Elena and Felix as they run hand in hand down the empty road. Behind them a wall of thick black smoke, shapeless and faceless, rolls over the road and the houses, and the streetlights go out one by one as it passes. ${say('S1', 'elena', 'vo_elena_end_b2', { style: ' breathless, fierce, shouting over the wind' })}` }],
        sound: 'Pounding running footsteps and ragged breathing over a rising rolling wind. Streetlights go out with soft electric pops.',
      },
      {
        title: 'Beyond Maple Street', gen: 5, use: 5, refs: ['SMOKE'], locks: ['SMOKE'],
        t2i: 'High wide night view over a foggy suburban neighborhood, a mass of black smoke spreading over the rooftops, streetlights going dark below, the lights of a distant town on the horizon.',
        shots: [{ text: `a high wide shot exactly as in <Picture 1>. The camera cranes up and pulls out with small amplitude at slow speed as thick swirling black smoke with tiny ember sparks, shapeless and faceless, spreads over the rooftops and pours down the streets beyond Maple Street toward the lights of the next town, while the streetlights below go dark one block at a time.` }],
        sound: 'A deep low rolling wind swells over a silent town as electric buzzes snap off one by one. The sound thins to a hollow rumble.',
        note: 'Silent: credits follow.',
      },
    ],
  },
];
