# LifeDrishti AI 🔬

> **"See Your Health Before You Feel It."**

🌍 **Live Demo:** [https://lifedrishti-ai.vercel.app/](https://lifedrishti-ai.vercel.app/)

LifeDrishti AI is a multi-modal AI wellness twin that creates personalized, preventive health insights by combining facial appearance, voice patterns, lifestyle habits, and wearable metrics into one explainable AI engine.

⚠️ **LifeDrishti AI is an educational wellness assistant, NOT a medical diagnostic system.**

---

## ⚡ Performance Updates

- **Lightning Fast AI Processing:** Upgraded to **Llama 3.2 11B Vision** for facial analysis and **Llama 3.1 8B Instruct** for multimodal synthesis and chat. This delivers a 10x speed improvement, eliminating Vercel function timeouts while maintaining high-quality explainable wellness insights.
- **Multilingual Support:** The AI Coach now automatically responds in the exact same language as the user.

---

## ✨ Features

- **🧠 Multi-Modal AI Engine** — Fuses face, voice, lifestyle, and wearable data into unified wellness scores
- **📊 Premium Health Dashboard** — Animated wellness ring, radar chart, stress heatmap, activity rings, mood calendar
- **💬 AI Wellness Coach** — Conversational assistant that answers using YOUR actual data
- **📈 Explainable AI** — Every prediction explains WHY with contributing factors and confidence levels
- **🎯 Future Predictions** — Tomorrow's energy, stress forecasts, and recovery projections
- **🏆 Gamification** — XP, levels, streaks, achievements, daily missions, weekly challenges
- **📋 Weekly Report** — Beautiful PDF-exportable wellness summary
- **👥 Community Insights** — Anonymized comparisons with similar users
- **🔒 Privacy First** — User controls all data, transparent consent
- **⚡ Demo Mode** — One-click access to explore every feature

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Set up environment
cp .env.example .env.local
# Add your NVIDIA_API_KEY

# Run development server
npm run dev

# Open http://localhost:3000
```

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 + React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 + Glassmorphism |
| Animation | Framer Motion |
| UI Components | ShadCN UI (Radix) |
| Charts | Recharts |
| AI Engine | NVIDIA NIM API (Llama 3.2 11B Vision & Llama 3.1 8B Instruct) |
| State | Zustand + localStorage |
| Auth & Backend | Firebase + Firebase Admin SDK |
| Icons | Lucide React |

---

## 📁 Architecture

```
src/
├── app/
│   ├── page.tsx              # Cinematic landing page
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   ├── auth/page.tsx         # Authentication
│   ├── onboarding/page.tsx   # 5-step scan wizard
│   ├── dashboard/
│   │   ├── page.tsx          # Health dashboard
│   │   ├── layout.tsx        # Dashboard layout
│   │   ├── coach/page.tsx    # AI coach
│   │   └── report/page.tsx   # Weekly report
│   └── api/
│       ├── analyze/
│       │   ├── route.ts            # Wellness analysis
│       │   ├── face/route.ts       # Facial analysis
│       │   ├── voice/route.ts      # Voice analysis
│       │   └── multimodal/route.ts # Multi-modal synthesis
│       └── chat/route.ts     # AI coach chat
├── components/
│   ├── ui/                   # ShadCN components
│   └── lifelens/             # Custom components
│       ├── animated-counter.tsx
│       ├── demo-toggle.tsx
│       ├── disclaimer-banner.tsx
│       ├── glass-card.tsx
│       └── particle-background.tsx
└── lib/
    ├── store.ts              # Zustand state
    ├── ai-engine.ts          # Multi-modal AI
    ├── firebase.ts           # Firebase client
    ├── firebase-admin.ts     # Firebase Admin SDK
    ├── mock-data.ts          # Realistic demo data
    ├── types.ts              # TypeScript types
    ├── gamification.ts       # XP/Level system
    └── utils.ts              # Utilities
```

---

## 🎯 For Judges

**Click "Experience Demo" on the landing page** to instantly explore every feature with realistic sample data.

Key things to notice:
1. **Multi-modal AI fusion** — face + voice + lifestyle + wearable = unified wellness
2. **Explainable AI** — every score shows contributing factors + confidence
3. **Premium design** — glassmorphism, animations, dark mode, interactive charts
4. **Gamification** — XP, levels, streaks, achievements keep users engaged
5. **Privacy** — clear disclaimer, no medical claims, user data control

---

## 📜 License

MIT — Built for hackathon demonstration purposes.

**LifeDrishti AI does not diagnose diseases or recommend medications. Always consult a qualified healthcare professional for medical advice.**
