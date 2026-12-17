# Perfect Tech Solutions (PTS) — Enterprise Web Platform

[![Live Demo](https://img.shields.io/badge/Production%20Deployment-Live%20on%20Vercel-000000.svg?logo=vercel&logoColor=white)](https://perfect-tech-solutions-private-limi.vercel.app/)
[![React](https://img.shields.io/badge/React-18.2.0-blue.svg?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.4-purple.svg?logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.1-38B2AC.svg?logo=tailwind-css)](https://tailwindcss.com/)
[![React Router](https://img.shields.io/badge/React_Router-6.22-CA4245.svg?logo=react-router)](https://reactrouter.com/)
[![ASTM E1710 / EN 1436](https://img.shields.io/badge/Retroreflectometer-ASTM_E1710_%2F_EN_1436-0284c7.svg)](#standards--compliance)
[![IPC-A-610](https://img.shields.io/badge/PCB_Repair-IPC--A--610_Class_3-orange.svg)](#standards--compliance)

> 🌐 **Live Production URL:** [https://perfect-tech-solutions-private-limi.vercel.app/](https://perfect-tech-solutions-private-limi.vercel.app/)

Modern, high-performance web platform for **Perfect Tech Solutions (PTS)** — specialized technical service, diagnostics, maintenance, custom cabling, spare parts, and software support partner for Network Survey Vehicles (NSV), Falling Weight Deflectometers (FWD/HWD), Mobile Bridge Inspection Units (MBIU), and Retroreflectometers.

---

## 📑 Table of Contents

- [🚀 Quick Start](#-quick-start)
- [📜 Available NPM Scripts](#-available-npm-scripts)
- [🌟 Core Divisions, Products & Capabilities](#-core-divisions-products--capabilities)
- [🛠️ Platform Features & Interactive Utilities](#️-platform-features--interactive-utilities)
- [🗺️ Application Routing & Views](#️-application-routing--views)
- [📁 Project Architecture](#-project-architecture)
- [🎨 Design System & Typography Tokens](#-design-system--typography-tokens)
- [⚡ Tech Stack & Libraries](#-tech-stack--libraries)
- [📜 Standards & Compliance](#-standards--compliance)
- [🚨 Field Support & Technical Dispatch](#-field-support--technical-dispatch)
- [🔒 Legal, Privacy & Terms](#-legal-privacy--terms)
- [🚢 Deployment & CI/CD](#-deployment--cicd)
- [👤 Author & Copyright](#-author--copyright)

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) (`v18.0.0` or higher recommended)
- `npm` or `pnpm`

### Installation & Development
```bash
# Clone the repository
git clone https://github.com/sahilyadav-01/PTS-Website.git
cd PTS-Website

# Install dependencies
npm install

# Start local development server
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser. Instant Hot Module Replacement (HMR) is active.

### Production Build & Preview
```bash
# Generate optimized static bundle in /dist
npm run build

# Preview production build locally on http://localhost:3000
npm run preview
```

---

## 📜 Available NPM Scripts

| Script | Command | Purpose |
| :--- | :--- | :--- |
| `dev` | `vite` | Starts the Vite development server at `http://localhost:3000` with HMR |
| `build` | `vite build` | Compiles and tree-shakes production assets into `/dist` |
| `preview` | `vite preview` | Serves the production build locally for verification |

---

## 🌟 Core Divisions, Products & Capabilities

| System / Division | Primary Standards | Core Technical Scope |
| :--- | :--- | :--- |
| **Network Survey Vehicles (NSV)** | AASHTO M328 / ASTM E950 Class 1 | Repair and servicing for all NSV brands, 100Hz laser profilometer alignment, 3D crack mapping, DGPS/IMU & DMI camera sync, DAQ trunk cabling. |
| **Falling Weight Deflectometer (FWD/HWD)** | AASHTO R32 / ASTM D4694 | Complete FWD/HWD repair, geophone & load cell testing, custom cable assembly, hydraulic catch servicing, software support, and moduli back-calculation. |
| **Mobile Bridge Inspection Units (MBIU)** | SIL-3 Safety Integrity Level | Electro-hydraulic proportional valve servicing (Danfoss/Rexroth), 2.4 GHz wireless remote rebuilds, safety limit & tilt interlocks. |
| **Software & Survey Data Processing** | ASTM E1926 / BELLS3 | Developed by [S'KOne Tech Support](https://skonetechsupport.com/) — Quarter-car IRI calculation, rut depth filtering, FWD moduli inversion (ELMOD/BAKFAA), GIS shapefile export. |
| **Retroreflectometer Calibration & Service** | ASTM E1710 / ASTM E1709 / EN 1436 | 30m optical geometry verification, $R_L$, $Q_d$, and $R_A$ reference standard calibration, dry/wet testing support, and optical/encoder servicing. |
| **Products & Spare Parts Supply** | OEM & Tested Replacement | Retroreflectometers, FWD Data Processing Software (by [S'KOne Tech Support](https://skonetechsupport.com/)), and spare parts for NSV, FWD/HWD, MBIU, and Retroreflectometers. |

---

## 🛠️ Platform Features & Interactive Utilities

1. **Interactive 6-Stage Diagnostic & Field Protocol Workflow:**
   - Step-by-step inspection breakdown (`Physical Audit`, `Sensor Baseline`, `Dynamic Check`, `Software Sync`, `Harness Lab`, `Field Sign-off`) with tooling and turnaround estimates.
2. **Filterable Products & Spare Parts Catalog (`/products`):**
   - Category tabs for `Retroreflectometer`, `FWD Data Processing Software` (linked to [S'KOne Tech Support](https://skonetechsupport.com/)), and `Machine Spare Parts` across NSV, FWD/HWD, MBIU, and Retroreflectometers.
3. **Command Palette (`Ctrl+K` / `Cmd+K`):**
   - Global keyboard-driven search modal across fleet divisions, products, spare parts, and dispatch portals, with direct external links to [S'KOne Tech Support](https://skonetechsupport.com/).
4. **Technical Specification Modal (`SpecModal`):**
   - Structured specification viewer for `NSV`, `FWD/HWD`, `MBIU`, `Software`, `Retroreflectometer`, and `FWD Data Processing Software`.
5. **24/7 Field Support Dispatch & WhatsApp Integration:**
   - Support ticket submission forms on Home and Contact pages generating printable dispatch tickets (`TicketModal`) and one-click pre-filled WhatsApp support messages (`WhatsAppButton` & `src/utils/whatsapp.js`).

---

## 🗺️ Application Routing & Views

The application utilizes **React Router v6** supporting both canonical clean routes and legacy `.html` paths for backwards compatibility:

| Route Path | Associated Component | Description |
| :--- | :--- | :--- |
| `/` or `/index.html` | `src/pages/Home.jsx` | Hero overview, fleet divisions, 6-stage protocol, spare parts, and dispatch form |
| `/about` or `/about.html` | `src/pages/About.jsx` | About PTS, Meet Our Director (Mr. Bhagwan Singh), NSV & road inspection capabilities, 12 key services, mission & advantages |
| `/services` or `/services.html` | `src/pages/Services.jsx` | Directory of NSV, FWD, MBIU, Software & Data, Retroreflectometer Calibration, and Spare Parts |
| `/nsv` or `/nsv.html` | `src/pages/NSV.jsx` | Network Survey Vehicles (lasers, rutting beams, DGPS/IMU, camera sync, DAQ cabling) |
| `/fwd` or `/fwd.html` | `src/pages/FWD.jsx` | Falling Weight Deflectometers (repair, spare parts, sensors, cables, software & reporting) |
| `/mbiu` or `/mbiu.html` | `src/pages/MBIU.jsx` | Mobile Bridge Inspection Units (proportional valves, wireless remotes, safety interlocks) |
| `/software-and-data` or `.html` | `src/pages/SoftwareAndData.jsx` | Civil survey data workflows developed by [S'KOne Tech Support](https://skonetechsupport.com/) |
| `/retroreflectometer` or `.html` | `src/pages/Retroreflectometer.jsx` | Retroreflectometer calibration (`ASTM E1710` / `EN 1436`), optical alignment & spare parts |
| `/products` or `/products.html` | `src/pages/Products.jsx` | Retroreflectometer, FWD Data Processing Software, and Machine Spare Parts catalog |
| `/contact` or `/contact.html` | `src/pages/Contact.jsx` | 24/7 technical dispatch portal, hotline, email, WhatsApp, and ticket console |
| `/privacy` or `/privacy.html` | `src/pages/Privacy.jsx` | Telemetry data governance, privacy policy, and client confidentiality |
| `/terms` or `/terms.html` | `src/pages/Terms.jsx` | Engineering SLAs, retroreflectometer calibration & service standards, and warranty terms |

---

## 📁 Project Architecture

```text
PTS-Website/
├── public/                       # Static public assets
│   ├── favicon.ico               # Multi-resolution browser icon
│   ├── logo.png                  # Primary PTS transparent branding
│   ├── logo-white.png            # White-backed PTS branding
│   ├── logo-icon.png             # Square badge icon
│   ├── nsv-vehicle.jpg           # Network Survey Vehicle fleet photo
│   ├── fwd-trailer.jpg           # FWD deflectometer trailer photo
│   ├── mbiu-unit.jpg             # MBIU bridge access unit photo
│   ├── retroreflectometer.jpg    # Road marking retroreflectometer photo
│   ├── fwd-software.png          # FWD Data Processing Software preview
│   ├── software-dashboard.jpg    # Civil survey software & telemetry dashboard
│   ├── field-support.jpg         # 24/7 field technical support team photo
│   ├── pcb-lab.jpg               # Electronics repair laboratory photo
│   ├── director-bhagwan-singh.jpg# Director Mr. Bhagwan Singh portrait photo
│   ├── airport-runway.jpg        # Airport runway HWD testing
│   ├── suspension-bridge.jpg     # Suspension bridge MBIU triage
│   └── lab-facility.jpg          # Engineering & diagnostic facility photo
├── src/
│   ├── components/               # Global shared UI components
│   │   ├── Navbar.jsx            # Sticky navigation, Services dropdown, search trigger & mobile drawer
│   │   ├── Footer.jsx            # Directory, compliance badges, dispatch hotline & legal links
│   │   ├── CommandPalette.jsx    # Global Ctrl+K specification & service search modal
│   │   ├── SpecModal.jsx         # Technical specifications modal dialog
│   │   ├── TicketModal.jsx       # Dispatch ticket confirmation & print/WhatsApp dialog
│   │   └── WhatsAppButton.jsx    # Floating WhatsApp quick-support action button
│   ├── pages/                    # Routed application views
│   │   ├── Home.jsx              # Hero, fleet divisions, 6-stage protocol, spare parts, ticket form
│   │   ├── About.jsx             # PTS overview, Meet Our Director, NSV/inspection services, mission & why choose PTS
│   │   ├── Services.jsx          # 5 service divisions + OEM/replacement spare parts supply
│   │   ├── NSV.jsx               # Network Survey Vehicles engineering page
│   │   ├── FWD.jsx               # Falling Weight Deflectometer repair, parts & software page
│   │   ├── MBIU.jsx              # Mobile Bridge Inspection Units engineering page
│   │   ├── SoftwareAndData.jsx   # Civil survey data processing workflows page
│   │   ├── Retroreflectometer.jsx# Retroreflectometer calibration & service page
│   │   ├── Products.jsx          # Retroreflectometer, FWD software & spare parts catalog
│   │   ├── Contact.jsx           # 24/7 technical dispatch portal & ticket submission
│   │   ├── Privacy.jsx           # Telemetry data governance & privacy policy
│   │   └── Terms.jsx             # Engineering SLAs & terms of service
│   ├── utils/
│   │   └── whatsapp.js           # WhatsApp click-to-chat & formatted ticket URL builders
│   ├── App.jsx                   # React Router v6 setup (supports clean and .html URLs)
│   ├── index.css                 # Tailwind directives, Material Symbols & custom scrollbars
│   └── main.jsx                  # React DOM mount point
├── legacy-html/                  # Preserved archive of original HTML files
├── index.html                    # HTML entry point & Google Fonts / Material Symbols
├── package.json                  # Dependencies & scripts
├── postcss.config.js             # PostCSS & Tailwind configuration
├── tailwind.config.js            # PTS design tokens, typography scale, spacing & color palette
└── vite.config.js                # Vite build & dev server config (port 3000)
```

---

## 🎨 Design System & Typography Tokens

The user interface uses a clean, light industrial instrumentation aesthetic configured in `tailwind.config.js`:

| Token | Value | Usage |
| :--- | :--- | :--- |
| `surface` | `#ffffff` | Primary background surface |
| `primary` | `#0f172a` | Deep slate for dominant headings and typography |
| `primary-container` | `#0284c7` | Sky blue technical accent and primary action buttons |
| `secondary` | `#0284c7` | Technical highlights and FWD/software accents |
| `tertiary` | `#d97706` | Emergency dispatch alerts and MBIU/spare parts highlights |
| `surface-container-high` | `#e2e8f0` | Card borders, dividers, and secondary button surfaces |
| `fontFamily.headline-*` | `Inter` | UI prose, headings (`headline-xl`: `2.75rem`, `headline-lg`: `1.875rem`), and body (`body-lg`: `1.125rem`, `body-md`: `0.9375rem`) |
| `fontFamily.label-*` | `JetBrains Mono` | Monospace telemetry labels (`label-lg`: `0.8125rem`, `label-md`: `0.75rem`, `label-sm`: `0.6875rem`) |

---

## ⚡ Tech Stack & Libraries

- **Framework:** [React 18.2](https://react.dev/)
- **Routing:** [React Router v6.22](https://reactrouter.com/)
- **Build Tool:** [Vite 5.4](https://vitejs.dev/) with Fast HMR
- **Styling:** [Tailwind CSS 3.4](https://tailwindcss.com/) with PostCSS & Autoprefixer
- **Icons & Typography:** Google Material Symbols Outlined, Inter, and JetBrains Mono
- **Software Partner:** [S'KOne Tech Support](https://skonetechsupport.com/)
- **Deployment Platform:** [Vercel](https://vercel.com/) with automated Git CI/CD

---

## 📜 Standards & Compliance

- **ASTM E1710 / ASTM E1709 / EN 1436:** Retroreflectometer 30m optical geometry verification and reference calibration ($R_L$, $Q_d$, $R_A$).
- **AASHTO R32 / ASTM D4694:** Falling Weight Deflectometer impulse load cell and geophone array diagnostics.
- **ASTM E950 Class 1 / ASTM E1926:** Inertial profilometer elevation accuracy and quarter-car International Roughness Index (IRI) calculations.
- **IPC-A-610 Class 3 / IPC-7711/7721:** High-reliability electronics and PCB micro-soldering rework, custom MIL-DTL sensor harnesses.
- **SIL-3 Compliance:** Mobile bridge inspection proportional valve safety interlocks.

---

## 🚨 Field Support & Technical Dispatch

PTS operates a 24/7 technical support and field dispatch desk:

| Triage Level | Priority | SLA Response Time | Mobilization |
| :--- | :--- | :--- | :--- |
| **Priority 1 (Urgent Field Dispatch)** | High / Critical | < 2 Hours Engineering Callback | Rapid On-Site Deployment |
| **Priority 2 (Standard Service Queue)** | Standard | < 24 Hours Diagnostic Review | Scheduled Field Visit / Lab Intake |

- **Mobile / Technical Support Hotline:** `+91 77330 00834`
- **Service & Support Email:** `services@perfecttechsolutions.in`
- **WhatsApp Technical Support:** Direct ticket & chat integration via `+91 77330 00834`

---

## 🔒 Legal, Privacy & Terms

- **Privacy Policy:** Telemetry and client data governance available at [`src/pages/Privacy.jsx`](src/pages/Privacy.jsx) or `/privacy`.
- **Terms of Service:** Engineering SLAs, retroreflectometer calibration & service scope, and repair warranty terms available at [`src/pages/Terms.jsx`](src/pages/Terms.jsx) or `/terms`.

---

## 🚢 Deployment & CI/CD

The production application is continuously deployed on **Vercel**:
- **Live URL:** [https://perfect-tech-solutions-private-limi.vercel.app/](https://perfect-tech-solutions-private-limi.vercel.app/)

The project compiles standard static assets in `/dist` and can be deployed directly to any static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages):

### Build Command
```bash
# Generate production bundle in /dist
npm run build
```

---

## 👤 Author & Copyright

- **Author:** [Sahil Yadav](https://sahilyadav-portfolio.vercel.app/)
- **Developed by:** [Sahil Yadav](https://skonetechsupport.com/)
- **Copyright:** Copyright © 2026 Perfect Tech Solutions (PTS). All rights reserved.
- **Organization:** Perfect Tech Solutions (PTS)

---

Copyright © 2026 **Perfect Tech Solutions (PTS)**. All rights reserved.
