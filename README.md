# PlaceM - Placement Management SaaS Dashboard

A modern, scalable, and responsive SaaS platform for college placement management featuring a TPO Admin Dashboard, Student Portal, and Alumni Connect modules. Built with Next.js App Router, Tailwind CSS v4, Framer Motion, Recharts, Shadcn UI, Express.js, and MongoDB.

## Features Built
- 🎨 **Premium UI/UX:** Glassmorphism, tailored Indigo/Blue Gradients (oklch), Dark/Light Modes, and Framer Motion micro-animations.
- 🎯 **3-Role RBAC:** Dedicated dashboards for Student, TPO Admin, and Alumni.
- 🏢 **Criteria Engine:** Create Drives & visually instantly check eligible students with a powerful criteria engine.
- 📅 **Interview Scheduler:** Color-coded mock interview timeline and mock auto-conflicts detection.
- 📄 **Resume Wizard:** Auto-generated, printer-and-ATS-friendly layout directly generated in-browser.
- 📊 **Analytics & Market Intelligence:** Recharts used for Branch-wise charts, monthly drives, and a beautiful Skil Gap Radar Chart.
- 🤖 **PlacementBot:** Floating virtual assistant providing immediate answers regarding cutoffs and interview dates with typing animations.

## Folder Structure
- `/backend`: Node.js Express server with mongoose models, controllers, and JWT auth middleware.
- `/frontend`: Next.js 14+ client application utilizing modern React paradigms, fully componentized.

## Running Locally

### 1. Start Backend Express Server
1. `cd backend`
2. Configure your `.env` (it is already pre-configured to `mongodb://127.0.0.1:27017/placem`)
3. Make sure MongoDB is running locally.
4. `npm start` (or `npm run dev` with nodemon if configured)

**(Optional) Seed the Database**
Run `node seed.js` in `/backend` to populate initial Student, TPO, and Alumni roles for immediate testing.

### 2. Start Frontend Next.js Server
1. `cd frontend`
2. `npm run dev`
3. Head to `http://localhost:3000` to interact with the modern Landing Page and dashboards.

*Created by Antigravity*
