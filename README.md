# 404 Society — Official Cybersecurity Club Portal

> **404 Society** is the premier cybersecurity and ethical hacking club at GLA University. This portal acts as the digital operations center ("Ops-Console") for society members, aspiring hackers, and security researchers.

---

## 🖥️ Core Platforms & Features

### 1. Ops-Console (`/`)
- A premium, dark-mode terminal terminal interface reflecting real-time security dashboard aesthetics.
- Embedded system status counters, quick telemetry diagnostic controls, and structural guidelines.

### 2. Attack Surface Map (`/roadmap`)
- **Organic Constellation Orbits**: All 34 learning nodes are organized in curved star-system orbits surrounding their respective security domains to prevent overlap and ensure optimal readability.
- **Interactive Filtration**: Focus on specific disciplines (`RECON`, `WEB EXPLOITATION`, `BINARY / RE`, `FORENSICS`, `BLUE TEAM / DEFENSE`) by clicking the background titles or using the search console.
- **Node Side Panel**: Selecting any concept opens a detailed info panel with complete descriptions, integrated Wikipedia links, and curated third-party resources (articles, courses, wargames, tools).
- **Precision Controls**: Smooth, lag-free zoom panning powered by custom wheel adjustments and boundaries (0.65x to 1.5x) with zero rebound elastic drift.

### 3. Cyber Lab (`/playground`)
Interactive sandboxes designed to demonstrate and test vulnerability mechanics:
- **SQL Injection Sandbox**: Query a simulated SQL database to extract table configurations or bypass authentication.
- **Cross-Site Scripting (XSS) Sandbox**: Inject payloads into comment fields and witness real-time browser session cookie compromise.
- **JWT Forge Console**: Inspect token headers/payloads, modify user privileges, and sign custom JWTs.

### 4. Announcements & Timelines (`/announcements`)
- Centralized scheduler detailing upcoming events, CTF competitions, workshops, and student recruitment timelines.

### 5. The Collective (`/team`)
- Interactive directory displaying club boards, core operational structures, and divisions.

---

## 🛠️ Technology Stack
- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS + Custom Dark Ops CSS Variables
- **Animations**: Framer Motion
- **Interactions**: React Zoom Pan Pinch + Lucide Icons

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm (v10+)

### Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/AgriimRastogi/Cybersecurity-Club-GLA.git
   cd Cybersecurity-Club-GLA
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run local development server:
   ```bash
   npm run dev
   ```

4. Build production distribution:
   ```bash
   npm run build
   ```
