# AI video-editing skills

The 10 skills listed in the miul_tech reel <https://www.instagram.com/reel/DhLejMGBfQH/>.
The reel shows names only, not download links, so each was matched by name and description.
They are saved here as files and are not installed or active in any AI tool.

| Skill | Source | Commit | Match |
|---|---|---|---|
| remotion-best-practices + 13 remotion-* sub-skills | remotion-dev/skills | 2d814248 | Official; "+13 sub-skills" matches |
| earshot, real-sound | Leonxlnx/earshot | 613c8674 | Names match |
| motion-educator | zeative/motion-educator | 7ff07ee7 | Name matches |
| captions-overlay, changelog-video | heygen-com/hyperframes | 0d0f2647 | Names match |
| openai-whisper | openclaw/openclaw | f34e8b3a | Name matches; other copies exist |
| openverse-sfx | Varnan-Tech/opendirectory | caac7cda | Name matches; also "beat-matched" |
| ffmpeg | digitalsamba/agent-video-toolkit | b8e01af0 | Best guess, many skills share this name |
| yt-dlp | TerminalSkills/skills | 7e763704 | Best guess, many skills share this name |

## Left out on purpose
- `changelog-video/assets/`: HeyGen's brand fonts, music and background. Supply our own.
- `motion-educator`: demo videos and most examples (about 260 MB). Text sources of two examples are kept.

## Tools the skills call (not stored here)
- ffmpeg
- `pip install -U "yt-dlp[default]" openai-whisper librosa matplotlib numpy scipy`
- `pip install "earshot @ git+https://github.com/Leonxlnx/earshot"` (the PyPI package named `earshot` is a different project)
- `npm install` inside `motion-educator/`

`captions-overlay` and `changelog-video` are written for HeyGen's HyperFrames and its other skills.

For Business Insights episodes, `CLAUDE.md` and `SERIES_GUIDE.md` win over any advice in these skills.
