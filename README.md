# Decentralized Multi-Hazard Disaster Intelligence Grid

Production-ready prototype for real-time disaster intelligence from decentralized citizen signals.

## Stack

- Next.js (App Router, TypeScript)
- Tailwind CSS
- Leaflet + react-leaflet
- Firebase Firestore + Authentication
- Firebase Cloud Functions (AI validation + clustering)
- OpenRouter (`deepseek/deepseek-chat`)

## Features

- Landing page and command-center dashboard
- Full-screen Spline loading screen while Firebase initializes
- Live map centered on India with:
  - confidence-colored markers (low yellow, medium orange, high red)
  - cyan glow for AI validated reports
  - heat layer weighted by `severity × confidence`
  - pulsing red overlay for emerging zones
- Report submission flow from map click
- Real-time Firestore feed + filters
- Email/password authentication (viewing is open, submission requires auth)
- Firestore trigger that:
  - clusters nearby same-type reports within 1km
  - calculates confidence score from cluster count
  - sends exactly one OpenRouter request per report
  - updates `severity`, `credibilityScore`, `panicFlag`, `aiValidated`, `clusterCount`, `emergingZone`

## Environment

Create `.env.local` in project root:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=YOUR_FIREBASE_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=YOUR_FIREBASE_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_PROJECT_ID=YOUR_FIREBASE_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=YOUR_FIREBASE_STORAGE_BUCKET
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=YOUR_FIREBASE_MESSAGING_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID=YOUR_FIREBASE_APP_ID
OPENROUTER_API_KEY=YOUR_OPENROUTER_API_KEY
```

`OPENROUTER_API_KEY` is not used in frontend code. Keep it server-side only.

## Local run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Firebase Functions setup

1. Install function deps:

```bash
npm --prefix functions install
```

2. Set secret for OpenRouter key:

```bash
firebase functions:secrets:set OPENROUTER_API_KEY
```

3. Deploy function:

```bash
npm run functions:deploy
```

## Firestore Rules

Rules are in `firestore.rules`:

- Read: public
- Create: authenticated users only
- Update/Delete: denied for clients (server admin SDK can update)

Deploy rules:

```bash
firebase deploy --only firestore:rules
```

## Deployment

### Vercel (frontend)

- Connect GitHub repo
- Add `NEXT_PUBLIC_FIREBASE_*` env vars in Vercel dashboard
- Deploy

### Firebase (backend)

- Deploy Cloud Functions from `functions/`
- Keep OpenRouter key in Firebase Secrets only

## Data schema (`reports` collection)

- `disasterType` (string)
- `severity` (number 1-5)
- `description` (string)
- `latitude` (number)
- `longitude` (number)
- `timestamp` (server timestamp)
- `confidenceScore` (number)
- `credibilityScore` (number)
- `panicFlag` (boolean)
- `aiValidated` (boolean)
- `clusterCount` (number)
- `emergingZone` (boolean)
