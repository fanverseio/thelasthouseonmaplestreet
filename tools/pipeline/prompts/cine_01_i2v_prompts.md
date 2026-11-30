# cine_01 image-to-video prompts (MiniMax H3)
Use the start image from cine_01_t2i_prompts.md as <Picture 1>. Use the FULL generated length; do not trim, so lines are not cut off. 768P, 16:9, sound on. If your web UI has no <Picture N> tags, delete the first line of each prompt and attach the image as the first frame.

## Part 1 (image 1), 10 s
```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, an extreme close-up of the hands of Elena in the oversized dark navy knit cardigan sleeves holding the closed antique silver locket exactly as in <Picture 1>, the hallway, lamp light and moonlight unchanged. The camera pushes in very slightly and slowly. After a beat, the locket clicks open by itself, and about ten tiny soft points of pale violet and silver light, like glowing dust, drift up out of it and slowly orbit her hand. The lights are soft and see-through, not solid, with no body, no face and no wings. The Angel (S1), an androgynous, theatrical, curious American-accented voice, silky and amused, says in an off-screen voiceover, at an unhurried natural pace, warm and amused: <d>[English] Ahh. Air. Moonlight. And a hand that carries her blood. Good evening, Elena.</d> The line finishes before the last second of the clip. The lights pulse gently with the words and stay calm after.

overall_soundscape: A faint wooden hallway ambience and a distant clock tick sit under the scene. The locket latch gives one soft click, followed by a thin shimmering chime as the lights rise.

non_diegetic_music: N/A
```

## Part 2 (image 2), 15 s
```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a sepia old-film memory of a candle-lit stone room exactly as in <Picture 1>, Rosalind Vane kneeling at the glowing carved seal with the locket held to her chest. The camera trucks right very slightly and slowly while candle flames flicker. Rosalind closes the leather journal and looks calmly toward the lens. First, Elena (S1), a warm, tired American adult woman's voice, frightened but determined, says in an off-screen voiceover, in a startled whisper: <d>[English] Who said that?</d> After a pause of about one second, The Angel (S2), an androgynous, theatrical, curious American-accented voice, silky and amused, says in an off-screen voiceover, at an unhurried natural pace, theatrical, amused and a little tender: <d>[English] The locket, child. Or the thing that sleeps in it. Your grandmother called me her Angel. I never corrected her.</d> Both lines finish before the last second of the clip. A few soft violet and silver points of light drift across the frame, see-through, with no mouth, face or body.

overall_soundscape: A low candle crackle and the scrape of stone fill the memory, with the soft rustle of wool and paper. A faint old-film projector flutter runs underneath.

non_diegetic_music: N/A
```

## Part 3 (image 3), 5 s, no speech
```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a medium close-up of Elena in the dark navy knit cardigan holding the open locket exactly as in <Picture 1>, the soft points of violet and silver light hovering above it. The camera pushes in very slightly and slowly as a faint sepia memory fades from the hallway wall behind her. She looks up from the locket, startled, and her breath catches. The lights stay soft and see-through, with no body, no face and no wings. No one speaks.

overall_soundscape: The hallway room tone returns after the old-film flutter fades. Elena draws one short, shaky breath while the lights hum with a faint high shimmer.

non_diegetic_music: N/A
```

## After generating
Check by ear that the lines finish. If a line is cut off, make that part again at a longer length (part 2 up to 15 s is the max), or split part 2 into two clips, one line each. Stitch the parts in order into cin_angel_intro.mp4.
