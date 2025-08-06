# 🌍 TravelMind AI – AI-Powered Travel Planning Platform ✈️

An intelligent AI-based travel planning assistant built with **React**, **Wouter**, **TailwindCSS**, and integrated with **Google Gemini API** and **OpenAI GPT-4o API**. This platform helps users plan trips by chatting in natural language and creating personalized itineraries with real-time weather, carbon footprint estimates, and future support for bookings.

![Demo Screenshot](https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=1920&h=1080)

---

## 🚀 Features

- 💬 Conversational AI interface with real-time chat
- 🧠 Gemini AI and ChatGPT for intelligent travel planning
- 📹 Demo video modal and hero interface
- 📍 Location-based weather and travel suggestions
- 🛫 Flight + activity planning
- 🌱 Carbon footprint calculator (planned)
- 📦 Export full itinerary as PDF (planned)
- 🌐 Minimal routing with Wouter
- 🎨 Stylish UI using Tailwind CSS and Lucide Icons

---

## 🧠 AI Models Used

| Model | Purpose |
|-------|---------|
| Google Gemini | Contextual understanding and reasoning |
| OpenAI GPT-4o | Conversational response generation |

---

## 🧱 System Architecture

### 🎨 Frontend Architecture

| Tool | Purpose |
|------|---------|
| **React (TS)** | Core frontend framework |
| **Wouter** | Lightweight routing |
| **TailwindCSS** | Utility-first CSS styling |
| **shadcn/ui + Radix UI** | Accessible, reusable UI components |
| **TanStack Query (React Query)** | Server state management |
| **React Hook Form + Zod** | Form validation & user inputs |
| **Lucide Icons** | Consistent visual elements |
| **Vite** | Development tooling & HMR |

### ⚙️ Backend Architecture

| Tool | Purpose |
|------|---------|
| **Node.js + Express** | API and static serving |
| **Zod** | Type-safe schema validation |
| **Vite** | Bundling and development tooling |
| **In-memory storage (dev)** | Temporary development storage |
| **Planned** | Session-based user authentication |

### 🛢️ Database Layer

| Tool | Purpose |
|------|---------|
| **PostgreSQL (Neon DB)** | Serverless relational DB |
| **Drizzle ORM** | Type-safe SQL and migrations |
| **Drizzle Kit** | Schema migrations |
| **Schema in TS** | Shared validation across stack |

---

## 🔐 Authentication and Authorization

- ❌ No auth implemented (userId is nullable)
- ✅ Planned: session-based login and trip ownership

---

## 🔌 External APIs & Services

| Service | Use |
|---------|-----|
| **OpenAI GPT-4o** | AI trip planning and response generation |
| **Google Gemini** | Reasoning and multi-modal understanding |
| **OpenWeatherMap API** | Real-time weather forecasts |
| **Lucide Icons** | Icon set |
| **Geocoding** | City → coordinates for weather lookup |

---

## 📁 Folder Structure

```bash
src/
├── components/
│   └── HeroSection.tsx      # Hero + chat UI
├── pages/
│   └── PlanPage.tsx         # Trip generation UI
├── App.tsx
├── main.tsx
public/
├── demo.mp4                 # Demo video
.env                         # Environment variables

⚙️ Setup Instructions
1. Clone the repo
```
    git clone https://github.com/your-username/ai-travel-companion.git
    cd ai-travel-companion
```

2. Install dependencies
```
npm install```

3. Add API keys
Create a .env file:
```
VITE_GEMINI_API_KEY=your_gemini_api_key
VITE_OPENAI_API_KEY=your_openai_api_key
VITE_OPENWEATHER_API_KEY=your_openweather_api_key```

🔐 Never commit or expose your API keys publicly.

4. Run the app

```npm run dev
Open http://localhost:5173 in your browser.```

📦 Deployment Options
 Replit

 Vercel

 Netlify

📌 Future Enhancements
✅ Multi-language support

✅ Real-time weather integration

✅ Demo video player

🛠️ PDF itinerary export

🛠️ Authentication system

🛠️ Real-time booking integrations (flights, stays)

🛠️ User dashboards and saved trips

🙏 Credits
✨ AI APIs: Google Gemini, OpenAI GPT-4o

🌅 Background image: Unsplash

💡 UI: Lucide Icons, Tailwind CSS, Radix UI

📦 Build tool: Vite

📜 License
MIT License – Free to use and modify with credit.

"# Agentic_AI-Automation-For-tourism" 
