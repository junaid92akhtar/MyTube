# MyTube

MyTube is an independent, responsive YouTube-powered video discovery interface built with Next.js App Router and JavaScript.

## Requirements

- Node.js 20 or newer
- A YouTube Data API v3 key

## Setup

1. Install dependencies:

```bash
npm install
```

2. Add a YouTube Data API v3 key to `.env.local`:

```env
YOUTUBE_API_KEY=your_api_key_here
```

3. Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Features

- Popular video discovery and category browsing
- YouTube search with filters and pagination
- Channel and playlist data
- Official YouTube IFrame Player playback
- Search and watch history in LocalStorage
- Watch later and liked-video lists
- Local custom playlists
- Responsive navigation and dark interface
- Server-side API routes that keep the API key private

## Account Features

Google OAuth is not configured by default. Account-dependent subscriptions and authorized interactions require a secure OAuth implementation and the corresponding Google Cloud configuration. Local MyTube lists are separate from a user's YouTube account.

## API Routes

- `GET /api/youtube/search`
- `GET /api/youtube/popular`
- `GET /api/youtube/videos`
- `GET /api/youtube/channels`
- `GET /api/youtube/playlists`

MyTube is not affiliated with YouTube or Google. YouTube is a trademark of Google LLC.
