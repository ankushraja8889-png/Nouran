# Our Little World ♡

A personal, responsive New Year 2027 digital gift website made especially for **Nouran**.

## Project Structure

- `index.html` — Page metadata, heart icon, and Google Fonts (`Cormorant Garamond` & `DM Sans`).
- `src/index.css` — Design tokens, cotton stationery paper styling, polaroid shadows, and subtle compositor-only animations.
- `src/data/memories.ts` — All personal photographs, captions, video slots, and exact messages (`Little Things I Love`, `A Letter For You`, `Our Dreams`).
- `src/components/` — Modular sections (`WelcomeScreen`, `Navbar`, `HeroSection`, `MemoriesSection`, `Lightbox`, `LittleThingsSection`, `LetterSection`, `DreamsSection`, `FinalSurpriseSection`, `MusicPlayerDrawer`).
- `public/assets/aistudio/` — All 14 personal photographs referenced with local paths.
- `public/assets/videos/` — Optional folder where you can drop your personal H.264 MP4 videos.
- `public/assets/audio/` — Optional folder where you can drop your personal MP3 song.

## Adding Your Own Videos & Music

### Videos (Android & iOS Friendly)
1. Export your clips as **MP4 (H.264 video + AAC audio)**.
2. Place them in `public/assets/videos/` as:
   - `our-memory-01.mp4`
   - `our-memory-02.mp4`
3. You can also click **Preview Local MP4** directly inside either Video Keepsake card to test a video from your phone or computer immediately. Videos never autoplay and use native HTML5 `controls` + `playsInline`.

### Background Music
1. Click **Music** in the top navigation bar to play the gentle built-in music-box melody anytime (music never autoplays).
2. To play your own song, click **Choose MP3 / Audio File** inside the music player, or store your song at `public/assets/audio/our-song.mp3`.

## Publishing to GitHub Pages

1. Push this repository to GitHub.
2. In your GitHub repository settings, go to **Pages** and select **GitHub Actions** as the source.
3. Build the static bundle locally anytime with:

```bash
npm install
npm run build
```

The production-ready static files are generated inside the `dist/` folder and can be hosted directly on GitHub Pages, Netlify, or Vercel without any backend or database.
