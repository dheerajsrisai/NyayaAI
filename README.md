# 🏛️ Nyaya AI – Intelligent Legal Rights Assistant

> AI-powered legal analysis platform that understands your legal situation, identifies applicable laws, explains your rights, and connects you with the best lawyers.

---

## 📐 Architecture

```
┌──────────────┐     ┌──────────────────────┐     ┌───────────────┐
│   React UI   │────▶│   Express.js API      │────▶│   MongoDB     │
│  (Vite +     │     │                      │     │               │
│  TailwindCSS)│     │  • Auth (JWT+bcrypt)  │     │  • Users      │
│              │◀────│  • Case Analysis      │◀────│  • Cases      │
│  Components: │     │  • Lawyer Matching    │     │  • Lawyers    │
│  • Dashboard │     │  • RAG Pipeline       │     │  • LegalKB    │
│  • Analyze   │     │                      │     │               │
│  • Cases     │     └────────┬─────────────┘     └───────────────┘
│  • Lawyers   │              │
└──────────────┘              ▼
                     ┌──────────────────┐
                     │  Google Gemini   │
                     │  (LLM Analysis)  │
                     └──────────────────┘
```

### RAG Pipeline

```
User Input → Search Legal Knowledge Base (MongoDB Text Search)
           → Retrieve Top 5 Relevant Documents
           → Build Structured Prompt with Context
           → Send to Gemini 2.0 Flash
           → Parse & Validate JSON Response
           → Return Structured Analysis
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** v18+
- **MongoDB** running locally or Atlas URI
- **Google Gemini API Key** → [Get one free](https://aistudio.google.com/apikey)

### 1. Clone & Setup

```bash
git clone <repo-url>
cd gec-hackathon
```

### 2. Backend Setup

```bash
cd server
cp .env.example .env
# Edit .env with your MONGO_URI and GEMINI_API_KEY
npm install
npm run seed    # Seed database with legal knowledge + lawyers
npm run dev     # Start server on port 5000
```

### 3. Frontend Setup

```bash
cd client
npm install
npm run dev     # Start React dev server on port 5173
```

### 4. Open the App

Visit **http://localhost:5173** in your browser.

---

## 🔐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `MONGO_URI` | MongoDB connection string | ✅ |
| `JWT_SECRET` | Secret key for JWT signing | ✅ |
| `GEMINI_API_KEY` | Google Generative AI API key | ✅ |
| `PORT` | Server port (default: 5000) | ❌ |

---

## 📡 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | ❌ | Register new user |
| POST | `/api/auth/login` | ❌ | Login & get JWT |
| GET | `/api/auth/me` | ✅ | Get current user |
| POST | `/api/cases/analyze` | ✅ | Submit case for AI analysis |
| GET | `/api/cases/user` | ✅ | Get user's cases |
| GET | `/api/cases/:id` | ✅ | Get single case |
| GET | `/api/lawyers/recommend/:caseId` | ✅ | Get lawyer recommendations |
| GET | `/api/lawyers` | ❌ | List all lawyers |
| POST | `/api/lawyers/:id/save` | ✅ | Bookmark lawyer |

---

## 🗂️ Project Structure

```
gec-hackathon/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── context/        # Auth context provider
│   │   ├── pages/          # Page components
│   │   ├── services/       # API service (Axios)
│   │   ├── App.jsx         # Root w/ routing
│   │   └── main.jsx        # Entry point
│   ├── tailwind.config.js
│   └── vite.config.js
├── server/                 # Node.js Backend
│   ├── controllers/        # Route handlers
│   ├── middleware/          # JWT auth middleware
│   ├── models/             # Mongoose schemas
│   ├── routes/             # Express routes
│   ├── services/           # AI/RAG service
│   ├── utils/              # Seed script
│   ├── server.js           # Express app entry
│   └── .env.example
└── README.md
```

---

## ✨ Key Features

- **AI-Powered Legal Analysis** – RAG pipeline with Gemini for structured legal assessment
- **Case Classification** – Automatic case type detection (Criminal, Cybercrime, Traffic, etc.)
- **Rights Identification** – Specific rights under Indian law applicable to the situation
- **Risk Assessment** – Low/Medium/High risk level with visual meter
- **Lawyer Matching** – Score-based recommendation by specialization, location, and rating
- **JWT Authentication** – Secure register/login with bcrypt password hashing
- **Premium UI** – Dark navy + gold theme with glassmorphism and Framer Motion animations
- **Responsive Design** – Works on desktop and mobile
- **Legal Disclaimer** – Built-in compliance disclaimer banner

---

## 🔮 Future Roadmap

- [ ] Document upload & OCR analysis
- [ ] Multi-language support (Hindi, regional languages)
- [ ] Real-time lawyer chat integration
- [ ] Case history timeline view
- [ ] Court date reminders
- [ ] Legal document templates
- [ ] Mobile app (React Native)
- [ ] Vector embeddings with MongoDB Atlas Vector Search
- [ ] Lawyer verification portal and video consultation

---

## ⚖️ Disclaimer

This platform provides informational assistance and is **not a substitute for professional legal advice**. Always consult a qualified lawyer for legal matters.
