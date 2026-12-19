# Project: Business Insights video series (Mohamed Thilshan Uwais)

This repository produces a Tamil business-education reel series for the **Business Insights** Facebook page.

**Every new video must match the approved reference episode and follow the house style:**
- Reference: `business-insights-video/episodes/01-same-product-two-prices/BusinessInsights_EP01_SameProductTwoPrices_FINAL.mp4`
- House style and production steps: `business-insights-video/SERIES_GUIDE.md` (read it in full before starting a new episode)
- Reusable production template: `business-insights-video/template/` (Three.js + Playwright renderer, timeline, audio mixer, presenter assets)

Non-negotiables:
- **Opening style:** every video opens like the user's watalappan "Brand" reel: full-screen presenter in the podcast studio, a bold headline with a yellow keyword pill and big 2–4-word Tamil captions, then the presenter shrinks to the top-right circle (SERIES_GUIDE §0).
- **Facebook Reels safe zone:** keep all text, subtitles, the presenter and key action inside x 90–990, y 230–1590 and out of the bottom-right button column (x ≥ 900, y ≥ 1280). Check every test frame with `template/assets/reel_safe_zone.png` (see SERIES_GUIDE §4b).
- Format: 1080×1920, 60–75 s, MP4.
- Layout: presenter with the name band and subtitles placed inside the Reels safe zone (no longer in the bottom-right corner, which the Reels buttons cover); final screen with the round portrait and the fixed Facebook CTA line.
- Voice: Speechify **"Murugan"** through Speko (`speechify:simba-3.5`).
- Brand: Deep Navy `#0B192C` and white, with a gold accent.
- Never alter the presenter's face (crop and scale only).
- Use original characters and brands only.
- Show the user the script before rendering, and deliver each episode in `business-insights-video/episodes/NN-topic/`.
