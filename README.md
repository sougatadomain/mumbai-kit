# 🏏 Mumbai Indians Interactive Sports Kit Builder

An interactive, high-performance T20 cricket jersey builder styled for the **Mumbai Indians (MI)** franchise. This application serves as a senior-level front-end portfolio showcase, demonstrating complex live coordinate-based graphics rendering using the **HTML5 2D Canvas API**, wrapped inside a sleek dark-mode glassmorphic React controller interface.

---

## 🎨 Design Concept: "Cosmic Blue & Gold Glory"
The user interface is crafted to evoke the electric energy of local T20 matches under the stadium lights:
*   **Aesthetic Pairing**: Deep cosmic slate colors (`#020813`) balanced against glowing neon borders, paired with premium Gold accent panels (`#ffd700` and `#d4af37`).
*   **Glassmorphism Controls**: Sidebar configuration dashboard using high-blur, semitransparent control blocks (`glass-panel`) overlaying ambient gradient spotlights.
*   **Dynamic Locker Room Collectible**: Users can customize their overall rating, match specialty (e.g., *All-Rounder*, *Batsman*), or batting hands and render an immediate high-impact athletic trading card.

---

## ⚡ Main Core Features

1.  **Live mathematical 2D Canvas Rendering**:
    *   No static PNG shapes or images are used for the main jersey body, avoiding CORS contamination so exports can happen immediately.
    *   The jersey geometry, athletic side panel curves, V-neck collar ribbing, stitching, and sleeves are calculated mathematically.
2.  **Dual Perspective view**:
    *   **Jersey Front**: Displays official programmatic sponsor plates (e.g., *SLICE*, *TRI-SPORTS*), the team crest/shield, and a small right-aligned sports chest number.
    *   **Jersey Back**: Displays custom player names and large sports letters.
3.  **Circular Athletic Name Arching**:
    *   Supports live, adjustable circular path lettering with inward and outward radius settings (`curveStrength`) so nameplates elegantly bend over the player shoulders.
4.  **Realistic Apparel fabric folds**:
    *   Applies translucency linear gradients and multi-layered ellipses to overlay realistic fabric folds and athletic wear wrinkles.
5.  **Offline-safe PNG Downloads**:
    *   Converts the internal high-DPI (800x900) canvas buffer into an immediate local image download with custom formatting: `MI_Jersey_PLAYERNAME_NUMBER_VIEW.png`.

---

## 📂 Project Architecture

The workspace strictly adheres to modular separation guidelines. Here is the recommended organizational tree:

```text
mumbai-indians-sports-builder/
├── public/                 # Base visual assets or fallback vectors
├── src/
│   ├── components/
│   │   ├── JerseyCanvas.tsx    # Core HTML5 Canvas engine and vector render paths
│   │   ├── ControlPanel.tsx    # Glassmorphism tabs, color controls, text and offset sliders
│   │   └── StadiumPreview.tsx  # Dynamic cricketer attributes & trading card generator
│   ├── types/
│   │   └── index.ts            # Application types and state interfaces
│   ├── App.tsx                 # Primary layout coordinator & ambient container
│   ├── index.css               # Tailwind CSS imports & custom typography configurations
│   └── main.tsx                # Applet entry point
├── package.json            # Project dependencies and script runner
├── tsconfig.json           # Compiler rules
└── vite.config.ts          # Modern high-speed build piping configuration
```

---

## 🛠️ Getting Started Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone or download the source code:
   ```bash
   git clone https://github.com/your-username/mumbai-indians-sports-builder.git
   cd mumbai-indians-sports-builder
   ```

2. Install the target packages:
   ```bash
   npm install
   ```

3. Launch the hot-reloading local development server:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:3000` to start customizing kits!

4. Build for deployment:
   ```bash
   npm run build
   ```

---

## ⚙️ Technical Highlights
*   **Separation of Concerns**: State is shared from the root `App` context to ensure color variables sync seamlessly between the live Canvas and the dynamic SVG trading card widget.
*   **Resolution Scaling**: The canvas drawing operations execute on an internal coordinate domain of `800x900` pixels to yield sharp, clear physical prints, while CSS-styles dynamically adapt the canvas viewport responsively down to mobile viewports.
*   **No bitmap contamination**: The programmatic implementation of sponsorships (DHL/SLICE) and the custom Cricket shield logo avoids standard `Image.onload` sync lag.

---
*Created as an interactive front-end portfolio playground showcasing React 19, Tailwind CSS v4, and modern HTML5 canvas path modeling.*
