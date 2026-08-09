# FoodRescue — Hackathon MVP

**Turn surplus food into meals, not waste.**

FoodRescue connects restaurants, hostels, cafeterias, and event organizers with NGOs and volunteers to rescue surplus food before it goes to waste.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Screens

| # | Screen | Route |
|---|--------|-------|
| 1 | Landing Page | `/` |
| 2 | Choose Role | `/role` |
| 3 | Donor Dashboard | `/donor` |
| 4 | Create Donation | `/donor/create` |
| 5 | AI Food Analysis | `/donor/analyze` |
| 6 | Receiver Feed | `/receiver` |
| 7 | Impact Dashboard | `/impact` |

## Demo Flow

1. **Landing** → Click "Donate Food" or "Find Food"
2. **Choose Role** → Pick Donor or Receiver
3. **Donor** → Create a donation, upload a food photo, click "Analyze with AI"
4. **AI Analysis** → Watch the scanning animation, review results, confirm
5. **Receiver** → Browse nearby donations, click "Rescue Food"
6. **Impact** → View platform-wide stats and recent activity

## Tech Stack

- **Frontend:** React 19 + Vite
- **Styling:** Tailwind CSS 4
- **Icons:** Lucide React
- **Routing:** React Router
- **Backend:** Firebase (optional — falls back to localStorage)
- **AI:** Google Gemini (server-side) (optional — falls back to smart mock)

## Configuration

Copy `.env.example` to `.env` and fill in your keys for local development. IMPORTANT: Gemini API keys must not be embedded into client-side builds. For production (Vercel), set the GEMINI_API_KEY in the project environment variables (GEMINI_API_KEY) and deploy a serverless function to forward analysis requests. See notes below.

```bash
cp .env.example .env
```

### Firebase (optional)

Set up a Firebase project with Firestore and add credentials to `.env`. Without Firebase, the app uses localStorage for persistence.

### Gemini (optional — server-side)

This project uses a serverless endpoint to keep the Gemini key secret. For production on Vercel, create an `api` directory and place a serverless handler at `/api/gemini-analyze.js` (copy the helper at `gemini-analyze.js`) and set GEMINI_API_KEY in the project environment variables (GEMINI_API_KEY). The client calls `/api/gemini-analyze` which invokes Gemini using the server-side key.

Local development: you can run a small server that exposes the POST `/api/gemini-analyze` endpoint and reads GEMINI_API_KEY from your local environment (do NOT commit that secret to GitHub).

If the serverless endpoint is not present or the key is not configured, the app falls back to the built-in mock analysis based on the donation inputs.

Deploy checklist — GitHub & Vercel

1. Create a repository on GitHub and push the project files (do not include .env or any secrets). Example:

   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin git@github.com:your-username/your-repo.git
   git push -u origin main

2. Ensure api/gemini-analyze.js is present at project root under api/ (it is in this repo at api/gemini-analyze.js). This file keeps the GEMINI_API_KEY server-side.

3. In Vercel:
   - Import the GitHub repository (Vercel → New Project → Import Git Repository).
   - During import, set the Environment Variable: GEMINI_API_KEY with your Gemini API key (do NOT prefix with VITE_). Use the Production scope for production use.
   - Vercel will auto-detect the project as a static site with serverless functions because vercel.json is present. The default build command (npm run build) and output directory (dist) will be used.

4. After deployment, verify:
   - The static site is served at your Vercel URL.
   - The serverless endpoint is available at https://<your-deploy>/api/gemini-analyze and returns JSON when POSTed the expected body.

5. Local testing tips:
   - For local dev of the front-end, run npm install and npm run dev (Vite). The front-end expects /api/gemini-analyze to be available; Vite dev server does not run Vercel serverless functions by default.
   - To test the serverless function locally, either:
     a) Start a tiny Node server that mounts the handler, or
     b) Use the Vercel CLI (vercel dev) which emulates /api functions locally.

Cleaning up


Security reminder

- Never commit secrets to GitHub. Use Vercel Environment Variables to store GEMINI_API_KEY.


## Build

```bash
npm run build
npm run preview
```

## License

MIT — Built for hackathon demo purposes.
