# MyTube

MyTube is an independent, responsive YouTube-powered video discovery interface built with Next.js App Router and JavaScript.

## Requirements

- Node.js 20 or newer
- A YouTube Data API v3 key

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Add a YouTube Data API v3 key to `.env.local`:

```env
YOUTUBE_API_KEY=your_api_key_here
NEXT_PUBLIC_YOUTUBE_API_KEY=your_api_key_here
```

3. Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## GitHub Pages deployment

The public Pages build is a static export published at:

`https://junaid92akhtar.github.io/MyTube/`

The repository workflow `.github/workflows/deploy-pages.yml` builds the `out` directory and deploys it with GitHub Pages.

Before the first deployment:

1. Open the GitHub repository **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.
3. Open **Settings → Secrets and variables → Actions**.
4. Create the `YOUTUBE_API_KEY` repository secret.
5. Push to `main` or run **Deploy MyTube to GitHub Pages** from the Actions tab.

GitHub Pages is static hosting. Browser API requests use `NEXT_PUBLIC_YOUTUBE_API_KEY`, so a public API key restriction in Google Cloud is strongly recommended. Restrict it to the YouTube Data API v3 and the GitHub Pages HTTP referrer `https://junaid92akhtar.github.io/*`. Never enable billing-sensitive or unrestricted credentials in a browser key.

## Features

- Popular video discovery and category browsing
- YouTube search with filters and pagination
- Channel and video data
- Official YouTube IFrame Player playback
- Search and watch history in LocalStorage
- Watch later and liked-video lists
- Local custom playlists
- Responsive navigation and dark interface
- Static-compatible browser YouTube API integration

## Account Features

Google OAuth is not configured by default. Account-dependent subscriptions and authorized interactions require a secure OAuth implementation and server backend. Local MyTube lists are separate from a user's YouTube account.

MyTube is not affiliated with YouTube or Google. YouTube is a trademark of Google LLC.
