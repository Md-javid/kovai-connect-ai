<div align="center">
  <img src="https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"/>
  <img src="https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB" alt="React"/>
  <img src="https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3"/>
</div>

# Kovai Connect AI - GDG Coimbatore Hackathon

**Kovai Connect AI** is a hyper-local talent, gig, and networking platform designed specifically for Coimbatore. Developed in under 15 minutes during the GDG "Build with AI" hackathon, this platform uses an AI Matching Engine to pair specific jobs (ranging from daily gig-workers to high-level tech roles) with the most compatible talents nearby.

## 🚀 Key Features

- **AI-Driven Matchmaker**: Instantly matches user skills with exact local opportunities and explains *why* the match works.
- **Glassy Liquid UI**: Built with a stunning iOS 19 Glassmorphism theme, offering smooth Native-like interactions, floating gradients, and deep blur effects using Syne and Outfit fonts.
- **Hyper-Local Dashboard**: Metrics tracking on profile views, live matching data, and a real-time local activity timeline.
- **Same-Field Networking**: An AI-curated "Local Network" tab to discover and connect with peers (e.g., Developers finding UI Designers, Chefs finding Restaurant Owners) based on geographic proximity in Coimbatore.
- **Direct Messaging**: Connect intimately with local job posters seamlessly inside the app.

## 🛠️ Architecture & Structure
The project is architected for speed and supreme aesthetics.

```text
kovai-connect/
├── README.md               <-- Professional GDG Hackathon writeup
├── LICENSE                 <-- MIT License
├── src/
│   ├── index.css           <-- Upgraded iOS 19 Glassy CSS logic
│   ├── App.jsx             <-- Core Application Container & State Router
│   ├── components/
│   │   └── Navigation.jsx  <-- Floating Glassmorphism Bottom Nav
│   └── pages/
│       ├── Feed.jsx        <-- Main Feed (Job matches & gig assignments)
│       ├── Dashboard.jsx   <-- Metrics Dashboard
│       ├── Network.jsx     <-- AI-curated nearby peers
│       └── Messages.jsx    <-- Direct Local Inbox 
```

## 🏃 Quick Start Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/Md-javid/kovai-connect-ai.git
   cd kovai-connect-ai
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the lightning-fast Vite development server:
   ```bash
   npm run dev
   ```

4. Open `http://localhost:5173/` in your browser.

## 🏆 Hackathon Notes
*This project strictly avoids complex backend setups to guarantee a flawless live presentation demo without crashing, utilizing intelligent mock data alongside front-end simulated AI reasoning delays to demonstrate the concept perfectly on stage.*
