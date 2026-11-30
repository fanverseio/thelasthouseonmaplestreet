/**
 * The talkative Angel's authored remarks (docs/angel-triggers.md, docs/angel-character.md).
 * One row = one RemarkDef plus two variants per mood. Line ids are `vo_angel_rm_<row>_<p|m><n>`.
 * Text only for now: audio is generated after the author approves the cost, so these lines are NOT in ALL_LINES
 * (the audio-file test in dialogue/vo-files.test.ts must not demand mp3s yet). getLine() still resolves them.
 */
import type { AngelMood, RemarkDef } from '../../game/angel-remark-types.ts';
import type { DialogueLine } from '../dialogue/types.ts';

type Row = Omit<RemarkDef, 'lines'> & { playful: readonly [string, string]; mischievous: readonly [string, string] };

const ROWS: readonly Row[] = [
  // ---- Beat 1 ----
  {
    id: 'b1_journal1', beat: 1, when: { kind: 'flag', flag: 'journal_1' }, requires: { flags: ['angel_awake'] }, minK: 0, once: true, priority: 'normal',
    playful: ['"Clever and lonely." Rude, but accurate. She did love an audience.', 'Rosalind left you a warning. How thoughtful. I only wish she had let me read it first.'],
    mischievous: ['She says never to let me choose for you. Good advice. Do keep it handy.', 'Lonely, she wrote. Clever, too. Only half of that was kind of her.'],
  },
  {
    id: 'b1_idle', beat: 1, when: { kind: 'idle', seconds: 75 }, requires: { flags: ['angel_awake'], notFlags: ['home_done'] }, minK: 0, priority: 'low',
    playful: ['Standing still is a fine plan, dear. Slightly less fine when a small boy is calling from the street.', 'I can hear the street from here, you know. It is not saying anything encouraging.'],
    mischievous: ['A house full of doors, and you stand in the one place that has none. Interesting.', 'Do you hear it? Neither do I. That is what worries me.'],
  },
  // ---- Beat 2 ----
  {
    id: 'b2_veil', beat: 2, when: { kind: 'place', trigger: 'trg.street.seq1_end' }, requires: { flags: ['home_done'] }, minK: 0, once: true, priority: 'normal',
    playful: ['The fog backed away from you. Rude of it to be so shy, and rather flattering for you.', 'Ah, it parted. I would take a bow, but I am a locket.'],
    mischievous: ['It moved aside for you. Smoke does not do that out of politeness.', 'It stepped back. Ask yourself who taught it to be so obliging.'],
  },
  {
    id: 'b2_idle', beat: 2, when: { kind: 'idle', seconds: 60 }, requires: { flags: ['home_done'], notFlags: ['seq1_done'] }, minK: 0, priority: 'low',
    playful: ['No one is coming to carry you, Elena. Lovely street, though. Very quiet. Terribly quiet.', 'You have been admiring the scenery. Splendid. Now the lights, perhaps?'],
    mischievous: ['The lamps go one way tonight. Follow them, or sit here and wonder why they do.', 'Something wants you at the corner. I am curious what, so do hurry.'],
  },
  // ---- Beat 3 ----
  {
    id: 'b3_fox', beat: 3, when: { kind: 'place', trigger: 'trg.street.fox' }, requires: { flags: ['seq2_done'] }, minK: 1, once: true, priority: 'normal',
    playful: ['A fox with smoke for eyes. Poor thing. Go around it, or give it a good fright. Your choice.', 'There, on the green. It is not choosing to be like that, dear. Neither would I.'],
    mischievous: ['Something is wearing a fox. Wearing it, mind. Not born in it.', 'Do you hear it breathing? That is not the fox breathing. Careful, my curious one.'],
  },
  // ---- Beat 4 ----
  {
    id: 'b4_garden', beat: 4, when: { kind: 'place', trigger: 'trg.garden.enter' }, requires: { flags: ['seq2_done'] }, minK: 1, once: true, priority: 'normal',
    playful: ['Mr. Briggs and his rake. Such a tidy man. Shall we see what the night has done to him?', 'Number thirty-one. All those lights, and not one of them looking at you. Hm.'],
    mischievous: ['That garden is far too tidy for a night like this. Tidy things hide the most.', 'He has his back to you. People who do that usually want you to come closer.'],
  },
  {
    id: 'b4_purified', beat: 4, when: { kind: 'flag', flag: 'briggs_purified' }, minK: 2, once: true, priority: 'high',
    playful: ['You gave him his own face back. Charming work, dear. Rosalind would have tipped her hat.', 'He is sitting down and breathing. That is a very good evening for Mr. Briggs.'],
    mischievous: ['Mercy, then. Interesting. I wonder how long you keep that habit when the night gets long.', 'You let him go whole. I noticed. Others will notice too, I think.'],
  },
  {
    id: 'b4_destroyed', beat: 4, when: { kind: 'flag', flag: 'briggs_destroyed' }, minK: 2, once: true, priority: 'high',
    playful: ['Well. Done is done. Do remember, he was a neighbor before he was a problem.', 'Fast, at least. I suppose that counts for something. Not much. Something.'],
    mischievous: ['Quick hands. I am not scolding. I am only keeping a tally, as one does.', 'He left his coat behind. People always leave something. What will you leave?'],
  },
  // ---- Beat 5 ----
  {
    id: 'b5_gartner', beat: 5, when: { kind: 'flag', flag: 'seq4_done' }, minK: 3, once: true, priority: 'normal',
    playful: ['That boy was tricked by a kind-sounding voice. Frightened, yes. At fault, never. Remember that.', 'Poor Gartner. Brave enough to tell you all of it. Do not ever let him think otherwise.'],
    mischievous: ['A voice that sounds like a friend. That is the cleverest costume there is. I should know.', 'He was lied to by something very patient. Be kind to him. Be careful of that voice.'],
  },
  // ---- Beat 6 ----
  {
    id: 'b6_stuck_fuse', beat: 6, when: { kind: 'stuck', puzzle: 'p2_fuse', seconds: 90 }, requires: { flags: ['seq4_done'], notFlags: ['fuse_taken'] }, minK: 3, priority: 'low',
    playful: ['Dark porch, and someone with a great many spare lights. Whom do we know like that?', 'A fuse is a small thing. A man with a lit-up garage has plenty of small things.'],
    mischievous: ['Who on this street keeps spare fuses for lights nobody asked for? Think. Garishly.', 'The one place that glows tonight without the smoke. Look there for what you need.'],
  },
  {
    id: 'b6_fuse_placed', beat: 6, when: { kind: 'flag', flag: 'fuse_placed' }, minK: 3, once: true, priority: 'normal',
    playful: ['Lovely. A light. Now we can both see what is standing in the yard. Isn\'t that nice.', 'Click, and there is the porch. And someone watching it. Lovely evening.'],
    mischievous: ['Light. Now the thing in the yard can see you just as well. A fair trade, I suppose.', 'You switched it on. Whoever he is, he was waiting for that. Mind your feet.'],
  },
  {
    id: 'b6_key', beat: 6, when: { kind: 'flag', flag: 'fence_key_taken' }, minK: 3, once: true, priority: 'normal',
    playful: ['A little iron key. Fetching. Whoever kept it did not mean you harm, I think. Not truly.', 'The lane is yours now. Do wipe your feet. The ground there is old and fussy.'],
    mischievous: ['Keys, keys. This one opens a fence. The next will open something less polite.', 'He kept it for you, in a way. Something wanted you on that lane. I wonder who.'],
  },
  // ---- Beat 7 ----
  {
    id: 'b7_lane', beat: 7, when: { kind: 'place', zone: 'lane' }, requires: { flags: ['lane_open'] }, minK: 3, once: true, priority: 'normal',
    playful: ['A back lane. Where boys go when they should not. Walk softly. I do enjoy a good sneak.', 'Narrow, dark, and leaning in. Half the best stories start in a place just like this.'],
    mischievous: ['Every step here, someone small took before you. Count the fences. They count you.', 'Do you feel it? The lane is listening. Be dull and quiet, and it may let you by.'],
  },
  {
    id: 'b7_grounds', beat: 7, when: { kind: 'place', trigger: 'trg.grounds.enter' }, requires: { flags: ['lane_open'] }, minK: 3, once: true, priority: 'normal',
    playful: ['Grand old gate, grand old gloom. I am not sure why, but I am a little shy of it.', 'Ah, the grounds. Hounds, I hear. Lovely. They must have been such good dogs once.'],
    mischievous: ['You made it to the front lawn. Whatever lives here has been waiting rather impolitely long.', 'The house does not look at you. Houses that do not look are always listening.'],
  },
  {
    id: 'b7_stuck_padlock', beat: 7, when: { kind: 'stuck', puzzle: 'p3_padlock', seconds: 90 }, requires: { flags: ['enc_approach_resolved'], notFlags: ['padlock_open'] }, minK: 3, priority: 'low',
    playful: ['Four dials and no idea? Your grandmother was fond of dates, dear. Her pages remember them.', 'A page was pinned to a fence in the lane. Paper loves to be useful. Just once, read it.'],
    mischievous: ['Numbers are only years that forgot to grow up. Look at what was pinned along the lane.', 'The lock wants a year. Not your year. Hers. She wrote it down, bless her.'],
  },
  // ---- Beat 8 ----
  {
    id: 'b8_painting', beat: 8, when: { kind: 'flag', flag: 'seq5_done' }, minK: 4, once: true, priority: 'normal',
    playful: ['A family painting, and a frame that cracks. Dramatic. I almost admire it. Almost.', 'Felix looked out of it as if he had been waiting. Hold on to that. Now, the runes.'],
    mischievous: ['Frames crack when the thing behind them leans. Do not stare at that one too long.', 'He spoke from a painting. The house is learning how to use faces. Be careful whose.'],
  },
  {
    id: 'b8_stuck_runes', beat: 8, when: { kind: 'stuck', puzzle: 'p4_runes', seconds: 90 }, requires: { flags: ['seq5_done'], notFlags: ['runes_done'] }, minK: 4, priority: 'low',
    playful: ['Painted marks, shy by nature. Cast Purify near the walls and they will wake up and take a bow.', 'Three marks, one too modest. Hold your Purify near the walls, dear. Wake them politely.'],
    mischievous: ['Some things only show when cleansed. The walls have secrets, and manners.', 'What hides on a wall until it is purified? Hold the spell near the stone and see.'],
  },
  // ---- Beat 9 ----
  {
    id: 'b9_interior', beat: 9, when: { kind: 'place', zone: 'interior' }, requires: { flags: ['runes_done'] }, minK: 4, once: true, priority: 'normal',
    playful: ['Inside at last. Mind the dust. It is older than both of us put together, and quite proud.', 'The Last House, up close. It has seen better years, and worse. Do not touch the wallpaper.'],
    mischievous: ['Smell that? Old wood, old wax, and something that has been awake for years.', 'It let you in. A house like this does not do that without a reason. Keep yours handy.'],
  },
  {
    id: 'b9_board_wrong', beat: 9, when: { kind: 'event', event: 'board_wrong_letter' }, requires: { notFlags: ['board_solved'] }, minK: 4, priority: 'low',
    playful: ['Not that one, dear. The board is rather smug about it. Try another, with feeling.', 'Wrong, and loudly. The board enjoyed that. Do not let it have the satisfaction twice.'],
    mischievous: ['The board is shy of that letter. What does a house like this long for most?', 'Letters are only wishes in a row. Wish more carefully.'],
  },
  {
    id: 'b9_stuck_board', beat: 9, when: { kind: 'stuck', puzzle: 'p5_board', seconds: 120 }, requires: { flags: ['enc_interior_resolved'], notFlags: ['board_solved'] }, minK: 4, priority: 'low',
    playful: ['What does a house that holds something need? Think of someone who stays up nights.', 'A small hint, free of charge: it wants someone who minds the house. Someone who stays.'],
    mischievous: ['A house that holds a secret wants a person. Not a prisoner. Not a thief. The other kind.', 'Think of a word for one who stays. A rather unglamorous job, and it pays in years.'],
  },
  // ---- Beat 10 ----
  {
    id: 'b10_ritual', beat: 10, when: { kind: 'place', trigger: 'trg.ritual.enter' }, requires: { flags: ['board_solved'] }, minK: 4, once: true, priority: 'normal',
    playful: ['Down here, the air is different. Heavier. I would not want to be a candle in this room.', 'A round room, old chalk, and a great many marks. Walk softly and say nothing clever.'],
    mischievous: ['A circle of old marks, and a room that holds its breath. I am not sure which of us it likes less.', 'It is quiet because it is listening. Which means it has also heard me. Oops.'],
  },
  {
    id: 'b10_two_keys', beat: 10, when: { kind: 'flag', flag: 'seq6_done' }, minK: 5, once: true, priority: 'high',
    playful: ['It sounded very sure of itself. I find that tiresome in anything with no face. Take a breath.', 'Two keys, it says. Funny how often the smoke counts for you. Let us do our own counting.'],
    mischievous: ['It flatters, you know. It is rather good at it. I am better, and I am on your side. Mostly.', 'It wants you frightened and hurried. So be slow, dear. Be annoyingly slow.'],
  },
  // ---- Beat 11 ----
  {
    id: 'b11_active', beat: 11, when: { kind: 'flag', flag: 'ritual_active' }, minK: 6, once: true, priority: 'normal',
    playful: ['Three anchors, three rooms, and a great deal of smoke. A fine night for it. Off you go.', 'The seal is awake and so is everything else. Walk, do not stroll. I will be right here, dimly.'],
    mischievous: ['Three doors, three small jobs, one big choice later. I like how you walk toward trouble.', 'The room is alive now. Remember: every anchor wants its own sort of courage.'],
  },
  {
    id: 'b11_stuck_anchors', beat: 11, when: { kind: 'stuck', puzzle: 'p6_anchors', seconds: 75 }, requires: { flags: ['ritual_active'], notFlags: ['anchors_all'] }, minK: 6, priority: 'low',
    playful: ['Each anchor wants its own spell, dear. Break the shell, hold the line, or cleanse. Pick one at a time.', 'Look at the little rune on the anchor. It is telling you which spell, and rather loudly.'],
    mischievous: ['Which spell does the anchor ask for? It is drawn on it. They never lie about that.', 'One breaks, one holds, one cleanses. Which are you standing in front of?'],
  },
  {
    id: 'b11_anchors_all', beat: 11, when: { kind: 'flag', flag: 'anchors_all' }, minK: 6, once: true, priority: 'high',
    playful: ['It is quiet. Really quiet. For once I have nothing clever to say. Take a breath, Elena.', 'You did it. The anchors hold. I would applaud, but, well. Locket. Take your time, now.'],
    mischievous: ['All three, and the smoke is licking its wounds. Pause a moment. The next choice is yours alone.', 'Done. Now you are standing where Rosalind stood. I wonder if she felt as small as you do.'],
  },
  // ---- Any beat ----
  {
    id: 'any_death', beat: 0, when: { kind: 'event', event: 'player_died' }, requires: { flags: ['angel_awake'] }, minK: 0, priority: 'high',
    playful: ['Back so soon? Dust yourself off, dear. The night is long, and I am enjoying it more than I should.', 'Ouch. Do try the other way next time. I am only a locket, but even I winced.'],
    mischievous: ['Hm. That did not go to plan. Think about what came just before. It usually tells you.', 'You are back. The night does not mind. It has all the time in the world. You do not.'],
  },
  {
    id: 'any_low_health', beat: 0, when: { kind: 'event', event: 'low_health' }, requires: { flags: ['angel_awake'] }, minK: 0, priority: 'high',
    playful: ['You are looking rather pale, dear heart. Pale is lovely on a ghost. Less so on you.', 'Breathe. Step back. Fight when you are not wobbling, please. I am fond of your knees.'],
    mischievous: ['Almost out of luck. Interesting. Do you stand your ground, or do you run?', 'Dwindling, are we? Step back and think. Heroes are boring when they are unconscious.'],
  },
  {
    id: 'any_idle', beat: 0, when: { kind: 'idle', seconds: 120 }, requires: { flags: ['angel_awake'] }, minK: 0, priority: 'low',
    playful: ['Still here? I do not mind, dear. Only, the night does not wait, and I have nothing to knit.', 'Taking in the scenery? Pretty, in a haunted way. Whenever you are ready.'],
    mischievous: ['Two minutes of nothing. The smoke must be delighted. Shall we disappoint it?', 'Stillness is a choice, too. I am only wondering what you are choosing.'],
  },
  {
    id: 'any_first_spell', beat: 0, when: { kind: 'event', event: 'first_spell_cast' }, requires: { flags: ['angel_awake'] }, minK: 0, once: true, priority: 'normal',
    playful: ['There it is, your very own magic. Do try not to set anything fond of you on fire.', 'Lovely. Light in your hands, like Rosalind. She did the same thing, with a little more flourish.'],
    mischievous: ['The spell is yours. Not mine. Not the locket\'s. Remember who was holding it.', 'Magic, and no one taught you. Imagine what you will do once someone does.'],
  },
  {
    id: 'any_purified', beat: 0, when: { kind: 'event', event: 'enemy_purified' }, requires: { flags: ['angel_awake'] }, minK: 0, priority: 'low',
    playful: ['A cleansing, and no harm done. You have a gentle hand, dear heart. Mind it does not go to your head.', 'Another one set free. I am keeping a tally. It is not a short list.'],
    mischievous: ['You gave it back what it lost. Clever, kind, or both? I am watching.', 'Cleansed. The smoke will notice that, you know. It does like to be noticed.'],
  },
];

function toDef(row: Row): RemarkDef {
  const { playful, mischievous, ...rest } = row;
  void playful;
  void mischievous;
  const ids = (mood: AngelMood) => (row[mood] as readonly string[]).map((_, i) => `vo_angel_rm_${row.id}_${mood === 'playful' ? 'p' : 'm'}${i + 1}`);
  return { ...rest, lines: { playful: ids('playful'), mischievous: ids('mischievous') } };
}

/** Every authored remark, in script order. */
export const ANGEL_REMARKS: readonly RemarkDef[] = ROWS.map(toDef);

/** The lines of every remark, as dialogue entries. Registered with getLine(); not part of ALL_LINES (no audio yet). */
export const ANGEL_REMARK_LINES: readonly DialogueLine[] = ROWS.flatMap((row) =>
  (['playful', 'mischievous'] as const).flatMap((mood) =>
    row[mood].map((text, i): DialogueLine => ({ id: `vo_angel_rm_${row.id}_${mood === 'playful' ? 'p' : 'm'}${i + 1}`, speaker: 'Angel', text })),
  ),
);
