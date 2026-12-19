# Business Insights: Facebook Series House Style

**Reference episode:** `episodes/01-same-product-two-prices/BusinessInsights_EP01_SameProductTwoPrices_FINAL.mp4`
Every new episode must look, sound and flow like this video. Change only the topic, the 3D story and the script.

---

## 0. Opening style (MANDATORY for every new episode, from the user's feedback)
The user's watalappan "Brand ஆக மாற்ற முடியுமா?" reel gets the most reach, so every episode opens the same way:
- The first 5–8 s: the presenter photo (`assets/presenter.jpg`, scaled and cropped only, face never altered) fills the screen in the navy podcast studio, with the microphone in the foreground.
- A bold two-line Tamil headline at the top (inside the safe zone) with the key English word in a **yellow pill** (e.g. "Brand").
- A small round inset beside the presenter showing the topic's product or example.
- Large bold Tamil captions, 2–4 words at a time, in the lower-middle of the screen, with English words in a white highlight box.
- The narration starts immediately: no logo animation or title slide.
- Then the presenter moves into the small round podcast-host frame top-right (with the waveform ring) and the 3D story begins.
- Return to the full-screen presenter for the closing message / CTA. Reference implementation: `episodes/05-personal-branding/source` (`#pv`, `presView`, `TL.chunks`).

## 1. Format
| Item | Spec |
|---|---|
| Resolution / ratio | 1080 × 1920, 9:16, 30 fps |
| Length | 60–75 s (target about 68 s) |
| File | MP4, H.264 (CRF 18) + AAC 192 kbps, `+faststart`, loudness −14 LUFS, true peak −1.5 dB |
| Platforms | Facebook Reels first; also Instagram Reels, TikTok, YouTube Shorts |
| Deliverables | `…_FINAL.mp4` + `…_FINAL.ta.srt` (Tamil subtitles) |

## 2. Brand
- **Colours:** Deep Navy `#0B192C` (primary) and White. Gold `#FFC94A` is an accent only, for highlights, underlines, keyword numbers and price tags.
- **Fonts:** Poppins (Latin) and Noto Sans Tamil (Tamil).
- **Watermark:** a small "BI" tile + "Business Insights" in the top-left corner on every story scene.
- **Transitions:** a diagonal navy wipe with gold edges and a "BI" tile in the middle, plus a whoosh sound, at every scene change.

## 3. Episode structure (8 scenes, one narration segment each)
1. **Hook / problem**: a relatable Sri Lankan everyday scene, for example a small shop, a street or a home kitchen. The hook question sits at the top in a navy card, with the last word in gold.
2. **Contrast / question**: the same item in a bigger setting, then animated comparison cards and a bouncing "?".
3. **Point 01**, 4. **Point 02**, 5. **Point 03**, 6. **Point 04**: each scene opens with a big keyword title (gold number, e.g. "01", over a white English keyword, e.g. "PACKAGING") and an animated 3D transformation that *shows* the idea.
7. **Reveal**: before vs after, the 4 points as steps, then the core concept as a big two-line title (white + gold) with light rays and confetti.
8. **CTA / final screen**: see section 6.

Keep the content to **four numbered points**. Use the same characters throughout an episode (for example, the shopkeeper from scene 1 comes back in later scenes).

## 4. Visual style
- Premium stylised **low-poly 3D** (flat shading), built with Three.js, always moving: camera dollies, orbits, pans. No static slides.
- **Sri Lankan authenticity:** three-wheelers, coconut palms, laterite (red-earth) roadsides, colourful boutiques with tin roofs, sarongs and sarees, Tamil and English shop signs.
- **Original brands and characters only.** Never show a real company's logo or brand.
- Motion graphics highlight the English business terms: keyword titles, pills, call-outs and price tags.
- Little text: one keyword title per scene, plus a few short badges or pills.

## 4b. Facebook Reels safe zone (MANDATORY, from the user's feedback on EP03)
Facebook covers parts of a reel with its own interface and crops the sides on tall phones.
In the 1080×1920 frame these areas are **covered or cut off**:

| Area | Covered by |
|---|---|
| Top 0–230px | status bar, back arrow, search and ⋯ buttons |
| Left 0–90px and right 990–1080px | side crop on tall phones |
| Right column x ≥ 900, y ≥ 1280 | Like / Comment / Share / Save buttons |
| Bottom y ≥ 1590 | page name, caption, search bar |

- All text, subtitles, the presenter, badges, pills and important 3D action must stay inside **x 90–990, y 230–1590**, and out of the bottom-right block.
- Subtitles: `left 80px, width 820px, bottom 350px` (the box ends at y ≈ 1570 and x ≈ 900).
- The presenter is never in a corner. Its top edge is at y ≥ 230 and it stays inside x 90–990.
- **Check:** `template/assets/reel_safe_zone.png` is a red mask of these areas. Overlay it on every test frame (`ffmpeg -i frame.jpg -i reel_safe_zone.png -filter_complex overlay`). Nothing important may sit in red.

## 5. Presenter card (bottom-right corner, scenes 1–7)
- Position (safe zone, used since the Reels fix): `left 720px, top 905px, 260 × 352px`, rounded 22px, 4px white border, soft shadow. It slides in at 0.4 s. (The old `left 660, top 1106, 394 × 534` was covered by the Reels buttons.)
- Photo: `template/assets/presenter.jpg`, a plain crop of the original portrait. **Never alter the face** (cropping and scaling only).
- Top-left of the card: a podcast chip (🎙 + 6 sound bars that move with the narration's loudness).
- Name band at the bottom: **Mohamed Thilshan Uwais** / Business Consultant / [BI] BUSINESS INSIGHTS.
- Subtitles: `left 90px, width 800px, bottom 345px`, 42px font, below the card and clear of the Reels buttons and caption.

## 6. Final screen (scene 8)
- Round portrait (`template/assets/portrait.jpg`) with a white ring and a gold outer ring, on navy with floating 3D products.
- Text: **BUSINESS INSIGHTS** / gold line / **Mohamed Thilshan Uwais** / Business Consultant / *Follow for More Business Insights*.
- A "+ Follow" button. A hand cursor taps it on the spoken word "Follow", and it turns into "✓ Following".
- **The closing narration is always:**
  > இது போன்ற வணிக வாய்ப்புகள், Marketing Strategies மற்றும் புதிய Business Ideas பற்றிய பயனுள்ள தகவல்களைத் தொடர்ந்து அறிந்துகொள்ள, எனது முகநூல் பக்கத்தை Follow செய்யுங்கள்.

## 7. Voice-over (approved voice)
- **Voice: Speechify "Murugan"** (Tamil male), through the Speko connector:
  `audio.synthesize` with `voice: "murugan"`, `intent.language: "ta"`, `constraints.allowedProviders.tts: ["speechify:simba-3.5"]`.
- Generate **one call per scene** (8 segments), at normal speed (tempo 1.0, no speed-up).
- Write the script in Sri Lankan Tamil, keeping business terms in English (Packaging, Branding, Marketing…). Use commas to create natural pauses.
- **Check every segment** with `audio.transcribe` (`language: "ta"`, `word_timestamps: true`) and use the word times to place the subtitle cuts and the animation cues.
- Gaps: 0.6 s lead-in, 0.9 s between segments, 1.4 s before the CTA, 3.0 s tail.

## 8. Subtitles
- Tamil, burned in, 44px bold, navy box with a gold underline. English words and numbers are highlighted in gold automatically.
- At most about 3 lines per cue. Split long sentences at natural pauses, using the word timestamps.
- Export the same cues as a `.ta.srt` file.

## 9. Sound
- Original synthesized music: 104 BPM, C–G–Am–F, marimba arpeggio, soft pad, light drums. The drums drop out before the reveal, and the music fades out over the last 2 s.
- Music is ducked under the narration (the voice sits about 18 dB above the music).
- Synced effects: whoosh on transitions, pop and cash-register sounds on price tags, shimmer on transformations, a ding when a logo completes, beeps and ticks for quality checks, notifications for orders, a riser and impact on the reveal, and a click on Follow.

---

## How to make a new episode (for Claude)
1. Copy `template/` → `episodes/NN-topic/source/`. Run `npm i` there.
2. Write the 8-segment Tamil script (hook → contrast → 4 points → reveal → fixed CTA). Show it to the user before rendering.
3. Generate the 8 narration segments with Murugan into `source/vo/seg1..8.wav`, then transcribe them with word timestamps.
4. Edit `build/timeline.py` (`subs_raw` cue splits, from the word times).
5. Edit `video.html`:
   - Keep the shared parts unchanged: the presenter card, subtitle layout, wipe, CTA, brand CSS, helpers, `makePerson`, `makeTuk`, `makePalm` and `makeKade`.
   - Rebuild the story sets and `scenesFn[0..6]` for the new topic.
   - Set every animation and SFX cue to the spoken word it illustrates: `L = 0.35 + word_time`, or `0.6 + word_time` in scene 1.
6. Check every test frame against the safe-zone mask (section 4b).
7. `python3 build/timeline.py`, then serve the folder (`python3 -m http.server 8765`), then `node render.js test <times…>` to check frames.
8. `node render.js full`, then `python3 build/audio.py`, then normalize with loudnorm I=−14, then mux. Check the frames again, then deliver `…_FINAL.mp4` + `.ta.srt`.
