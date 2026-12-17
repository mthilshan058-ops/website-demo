# Business Insights – ஒரே பொருள், இரண்டு விலைகள். ஏன்?

**Latest: `BusinessInsights_SamePackTwoPrices_v2.mp4`** (73.5 s). It adds the podcast-style narration, the presenter card in the bottom-right corner and the new Facebook-page call to action. Version 1 is kept for comparison.

- `BusinessInsights_SamePackTwoPrices.mp4`: 1080×1920, 9:16, 30 fps, 70.6 s, H.264 + AAC, loudness −14 LUFS (made for Reels, TikTok and Shorts)
- `BusinessInsights_SamePackTwoPrices.ta.srt`: the Tamil subtitles as a separate file, for platforms that accept caption files

## Re-rendering (for example, with the presenter photo)
1. Put the photo at `source/assets/portrait.jpg`. A square crop with the face centred works best.
2. In `source/`, run `npm i three @fontsource/noto-sans-tamil @fontsource/poppins`, then start `python3 -m http.server 8765`.
3. Run `python3 build/timeline.py`, then `node render.js full`, then `python3 build/audio.py`. Finally, mux `build/video_noaudio.mp4` with `build/mix.wav` using ffmpeg.

(The paths in `audio.py` and `timeline.py` point to the original working folder. Change the `S=` line first.)
