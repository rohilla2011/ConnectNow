# ConnectNow 🎥

> A full-stack real-time video conferencing platform enabling group calls, screen sharing, and instant room creation — built with React, Firebase, and WebRTC.

**Developed by Vaibhav Rohilla** | Nov 2024 – Dec 2024

---

## 🚀 Live Demo

<!-- Add your deployment link here after deploying to Vercel/Netlify -->
**[connectnow.vercel.app](#)** ← replace with your live URL

---

## ✨ Features

- 🔐 **Google Authentication** — Secure sign-in via Firebase Auth
- 🎥 **HD Video & Audio Calls** — Powered by ZegoCloud WebRTC SDK
- 👥 **Group Rooms** — Create or join multi-participant video rooms
- 🖥️ **Screen Sharing** — Share your screen during any call
- 🔗 **Room Code System** — Generate shareable room codes instantly
- 📋 **One-click Copy** — Copy room codes to clipboard
- 📱 **Fully Responsive** — Works on desktop, tablet, and mobile
- ⚡ **Real-time Synchronization** — Firebase backend for live data sync

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Tailwind CSS |
| Authentication | Firebase Auth (Google OAuth) |
| Video/WebRTC | ZegoCloud UIKit Prebuilt |
| Routing | React Router DOM v6 |
| Styling | Tailwind CSS |
| Deployment | Vercel / Netlify |

---

## 📦 Getting Started

### Prerequisites
- Node.js v16+
- npm or yarn
- A Firebase project
- A ZegoCloud account

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/connectnow.git
cd connectnow
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables

Copy the example env file and fill in your credentials:
```bash
cp .env.example .env
```

Edit `.env`:
```env
# Firebase
REACT_APP_PUBLIC_API_KEY=your_firebase_api_key
REACT_APP_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_PROJECT_ID=your_project_id
REACT_APP_STORAGE_BUCKET=your_project.appspot.com
REACT_APP_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_APP_ID=your_app_id
REACT_APP_MEASUREMENT_ID=your_measurement_id

# ZegoCloud
REACT_APP_ZEGO_APP_ID=your_zego_app_id
REACT_APP_ZEGO_SERVER_SECRET=your_zego_server_secret
```

### 4. Run locally
```bash
npm start
```
Open [http://localhost:3000](http://localhost:3000)

---

## 🔧 Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Authentication → Google** sign-in provider
4. Add your domain to **Authorized Domains** (for production)
5. Copy your config values to `.env`

## 🔧 ZegoCloud Setup

1. Sign up at [ZegoCloud](https://www.zegocloud.com/)
2. Create a new project → get **AppID** and **Server Secret**
3. Add them to `.env` as `REACT_APP_ZEGO_APP_ID` and `REACT_APP_ZEGO_SERVER_SECRET`

---

## 🚀 Deployment (Vercel — Recommended)

1. Push your code to GitHub
2. Import repo at [vercel.com/new](https://vercel.com/new)
3. Add all environment variables in the Vercel dashboard
4. Deploy — done!

> **Important:** Add your Vercel domain to Firebase → Authentication → Authorized Domains

---

## 📁 Project Structure

```
connectnow/
├── public/
│   ├── index.html
│   └── logo.png
├── src/
│   ├── assets/          # Images and static assets
│   ├── components/
│   │   └── Navbar.js    # Top navigation bar
│   ├── pages/
│   │   ├── SignIn.js    # Google Auth page
│   │   ├── Home.js      # Create/Join room dashboard
│   │   ├── Room.js      # Live video call room
│   │   └── NotFound.js  # 404 page
│   ├── utils/
│   │   └── firebase.js  # Firebase initialization
│   ├── App.js           # Route definitions
│   ├── index.js         # React entry point
│   └── index.css        # Tailwind imports
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## 🔒 Security Notes

- API keys are stored in `.env` (never committed to Git)
- `.env` is listed in `.gitignore`
- Firebase Authorized Domains restrict OAuth to your domain only
- For production, use ZegoCloud's server-side token generation instead of `generateKitTokenForTest`

---

## 👤 Author

**Vaibhav Rohilla**  
Full Stack Developer  
[GitHub](https://github.com/YOUR_USERNAME) · [LinkedIn](https://linkedin.com/in/YOUR_LINKEDIN)

---

## 📄 License

MIT License — feel free to use and modify.
