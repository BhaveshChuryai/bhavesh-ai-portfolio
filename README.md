# BHAVESH CHURYAI — JARVIS AI Portfolio v2.0

> "Good evening, sir. I am JARVIS — Just A Rather Very Intelligent System."

---

## ⚡ QUICK START (3 commands)

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm start

# 3. Open browser → http://localhost:3000
```

**Production build:**
```bash
npm run build
# Deploy the /build folder to Netlify, Vercel, or GitHub Pages
```

---

## 📁 PROJECT STRUCTURE

```
bhavesh-jarvis-portfolio/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── BootScreen.jsx       Arc reactor + system boot sequence
│   │   ├── StockTicker.jsx      Scrolling market data strip
│   │   ├── Navbar.jsx           Fixed HUD navigation bar
│   │   ├── Hero.jsx             Three.js torus + typewriter headline
│   │   ├── Stats.jsx            Count-up stats row
│   │   ├── About.jsx            Terminal diagnostic + bio + timeline
│   │   ├── Skills.jsx           Bar chart + radar chart toggle
│   │   ├── Projects.jsx         Project cards + classified card
│   │   ├── Contact.jsx          Glowing transmission form
│   │   ├── Footer.jsx           Pulsing arc reactor footer
│   │   ├── JARVIS.jsx           AI orchestrator (voice + commands)
│   │   ├── ArcReactorOrb.jsx    Animated floating orb button
│   │   ├── JARVISPanel.jsx      Chat UI with waveform + quick cmds
│   │   ├── HoloScan.jsx         Full-screen holographic scan beam
│   │   ├── TargetReticle.jsx    Section targeting crosshair
│   │   ├── ParticleField.jsx    Three.js floating particle system
│   │   ├── CustomCursor.jsx     Glowing dot + lagging ring cursor
│   │   ├── DataStream.jsx       Hex data sidebar strip
│   │   └── ScrollProgress.jsx  Left-edge HUD progress bar
│   ├── hooks/
│   │   ├── useJARVIS.js         Central JARVIS AI logic
│   │   ├── useSpeechRecognition.js  Web Speech API listener
│   │   ├── useTextToSpeech.js   SpeechSynthesis voice output
│   │   ├── useCountUp.js        Scroll-triggered number animation
│   │   └── useScrollReveal.js   Intersection Observer reveals
│   ├── data/
│   │   ├── jarvisResponses.js   All JARVIS dialogue scripts
│   │   ├── skills.js            Skill names + percentages
│   │   └── projects.js          Project info
│   ├── styles/
│   │   ├── globals.css          CSS variables + base styles
│   │   ├── animations.css       All @keyframe animations
│   │   └── hud.css              HUD component styles
│   ├── App.jsx
│   └── index.js
└── package.json
```

---

## 🤖 JARVIS COMMANDS

| Say or type            | Action                          |
|------------------------|---------------------------------|
| `hey JARVIS`           | Wake + open panel               |
| `show skills`          | Navigate to Skills              |
| `open projects`        | Navigate to Projects            |
| `tell me about Bhavesh`| Navigate to About               |
| `go home`              | Scroll to top                   |
| `contact Bhavesh`      | Navigate to Contact             |
| `show achievements`    | Navigate to Stats               |
| `what can I explore`   | List all sections               |
| `JARVIS recruiter mode`| Highlight key sections only     |
| **`I am Iron Man`**    | 🔴 Easter egg — white flash     |
| **`Namaste JARVIS`**   | 🟡 Hindi easter egg             |
| **↑↑↓↓←→←→BA**        | 🟢 Konami code → Matrix rain    |

---

## 🎨 CUSTOMIZATION

### Update your projects
Edit `src/data/projects.js` — replace titles, descriptions, tech stacks, and links.

### Update your skills
Edit `src/data/skills.js` — adjust names and percentages.

### Update your contact info
Edit `src/components/Contact.jsx` — update email and social links.

### Link your CV
In `src/components/Hero.jsx`, find the `DOWNLOAD CV` button and replace `href="#"` with your CV URL.

### Change your name / info
Edit `src/data/jarvisResponses.js` and `src/components/About.jsx`.

---

## 🌐 DEPLOYMENT

**Netlify (easiest):**
```bash
npm run build
# drag /build folder to netlify.com/drop
```

**Vercel:**
```bash
npx vercel
```

**GitHub Pages:**
```bash
# Add to package.json: "homepage": "https://yourusername.github.io/portfolio"
npm install -D gh-pages
# Add scripts: "predeploy": "npm run build", "deploy": "gh-pages -d build"
npm run deploy
```

---

## ⚠️ BROWSER NOTES

| Feature             | Requirement                        |
|---------------------|------------------------------------|
| Voice recognition   | Chrome or Edge (HTTPS required in production) |
| JARVIS voice output | Any modern browser                 |
| 3D effects          | WebGL (all modern browsers)        |
| Custom cursor       | Desktop only — auto-disabled mobile |

---

## 🔧 TECH STACK

- **React 18** — Component architecture
- **Three.js** — 3D torus knot + particle field
- **Chart.js + react-chartjs-2** — Radar skill chart
- **Web Speech API** — Voice recognition + synthesis
- **Framer Motion** — Listed as dependency, available for extensions
- **CSS Custom Properties** — Full design token system
- **Intersection Observer** — Scroll animations + count-ups

---

*"I am JARVIS — Just A Rather Very Intelligent System."*
*Bhavesh Churyai · IT Student · Developer · Builder · India · 2025*
