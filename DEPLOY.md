# 🚀 Complete Setup & Deployment Guide

Follow these steps in order. Takes ~20 minutes total.

---

## STEP 1 — Get Your Firebase Credentials

1. Go to https://console.firebase.google.com/
2. Click **"Add project"** → name it `connectnow` → Continue
3. Disable Google Analytics (optional) → Create Project
4. Click **"Web"** icon (`</>`) to add a web app → Register it
5. Copy the `firebaseConfig` values — you'll need these
6. In left sidebar → **Authentication** → **Get Started**
7. Click **Google** → Enable it → Save
8. Go to **Authentication → Settings → Authorized Domains**
   - Add `localhost` (for development)
   - Add your Vercel domain later (e.g. `connectnow.vercel.app`)

---

## STEP 2 — Get Your ZegoCloud Credentials

1. Go to https://www.zegocloud.com/ → Sign Up (free)
2. Create a new project → choose **Video Call**
3. Copy the **AppID** (a number) and **Server Secret** (a string)

---

## STEP 3 — Configure Your .env

Rename `.env.example` to `.env` and fill in all values:

```
REACT_APP_PUBLIC_API_KEY=         ← Firebase apiKey
REACT_APP_AUTH_DOMAIN=            ← Firebase authDomain
REACT_APP_PROJECT_ID=             ← Firebase projectId
REACT_APP_STORAGE_BUCKET=         ← Firebase storageBucket
REACT_APP_MESSAGING_SENDER_ID=    ← Firebase messagingSenderId
REACT_APP_APP_ID=                 ← Firebase appId
REACT_APP_MEASUREMENT_ID=         ← Firebase measurementId

REACT_APP_ZEGO_APP_ID=            ← ZegoCloud AppID (the NUMBER)
REACT_APP_ZEGO_SERVER_SECRET=     ← ZegoCloud Server Secret
```

---

## STEP 4 — Run Locally to Test

```bash
npm install
npm start
```

Open http://localhost:3000 — sign in with Google, create/join a room.

---

## STEP 5 — Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: ConnectNow video conferencing app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/connectnow.git
git push -u origin main
```

> Create the repo at https://github.com/new first (name: `connectnow`, Public, NO README)

---

## STEP 6 — Deploy to Vercel

1. Go to https://vercel.com/new
2. Import your `connectnow` GitHub repo
3. In **Environment Variables**, add ALL the values from your `.env` file
4. Click **Deploy**
5. Copy your live URL (e.g. `connectnow.vercel.app`)
6. Go back to Firebase → Authentication → Authorized Domains → Add this URL

---

## ✅ You're Live!

Your app is now:
- Running on Vercel (HTTPS, free)
- Authenticated via Firebase
- Video powered by ZegoCloud WebRTC

Add the live URL to your resume and README.
