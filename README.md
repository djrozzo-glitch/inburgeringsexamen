# Dutch Route

Dutch Route is an English-language practice game for the Dutch civic integration exam at A2. Exercise texts, answer choices, audio and model answers are in Dutch.

## Play

Open [Dutch Route on GitHub Pages](https://djrozzo-glitch.github.io/inburgeringsexamen/), or open `index.html` from a downloaded copy. The site is static and has no build step, backend, account or API keys. For microphone recording, serve the site over HTTPS or localhost. To test locally, run `python3 -m http.server 8000` in this directory and open `http://localhost:8000/`.

- 10 levels with 88 original tasks across reading, listening, writing, speaking and Knowledge of Dutch Society (KNM).
- 20 different mock exam tasks with a 25-minute timer or untimed practice.
- 20 prerecorded synthetic Dutch audio clips. Practice clips have slow playback and transcripts.
- Optional speaking recording and playback, plus model answers and self-checks for writing and speaking.
- XP for improving your level best, a daily study streak, progress, resumable drafts and a review queue.
- An exam guide with formats, the eight official KNM themes, booking, fees, waiting times, route-specific modules and links to IND and DUO.

Browser storage holds game progress and draft written answers. Speaking recordings stay in memory for playback during the current task. Clear the site's browser data to reset your progress.

## Exam sources

- [IND · Civic integration for naturalisation](https://ind.nl/en/dutch-citizenship/civic-integration-for-naturalisation)
- [IND · Becoming a Dutch national through naturalisation](https://ind.nl/en/dutch-citizenship/becoming-a-dutch-national-through-naturalisation)
- [DUO · Official A2 practice exams](https://www.inburgeren.nl/en/taking-the-integration-exam/practicing.jsp)
- [DUO · Which exams to take](https://www.inburgeren.nl/en/taking-the-integration-exam/)
- [Dutch Government Gazette · KNM syllabus](https://zoek.officielebekendmakingen.nl/stcrt-2024-15802.html)

The exercises are independently authored. The mock is a shorter mixed practice round and its score uses the game's criteria. Use DUO's official practice exams for the actual formats and IND or DUO for individual requirements. The guide's official sources were checked on 30 November 2026.

## GitHub Pages

The repository root is ready to publish with **Settings → Pages → Deploy from a branch → main → / (root)**. The `.nojekyll` file allows GitHub Pages to serve the files directly.

## Artwork and audio

`assets/canal.jpg` was made with the built-in ImageGen tool. The listening clips were synthesised with [Piper](https://github.com/OHF-Voice/piper1-gpl) using the [Dutch MLS medium voice model](https://huggingface.co/rhasspy/piper-voices/blob/main/nl/nl_NL/mls/medium/MODEL_CARD). The [Multilingual LibriSpeech dataset](https://www.openslr.org/94/) by Vineel Pratap and colleagues is licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Dutch Route uses newly synthesised speech from original scripts, encoded as MP3.

<details>
<summary>Canal illustration prompt</summary>

Use case: illustration-story. Asset type: an illustration for the right half of a website hero for Dutch civic integration learning game. Draw a recognizable Amsterdam canal, two ranks of narrow Dutch stepped-gable and bell-gable row houses with cream window trims, a little arched brick bicycle bridge, one bicycle, muted rust-orange tulips, a small canal boat and calm reflections. Warm and inviting Dutch travel art, contemporary editorial gouache with subtle fine risograph paper grain, intentional graphic shapes, restrained geometry, simple readable silhouettes, no marker-like outlines, crisp artistic craftsmanship. Dark pine green/teal (#163e35) dusk backdrop and foreground, muted sage, buttery cream and ochre, muted terracotta and deep burnt orange. Compose panoramic landscape 3:2, visual emphasis concentrated in middle and right side, leftmost 12% fades naturally into solid dark pine with no important detail so it can blend into dark background. Bridge near center-right. Little pale cream moon or sun toward upper right. Full bleed. No typography, no text, no labels, no border, no watermark, no UI. Final art should look authored for a modern editorial learning game.

</details>
