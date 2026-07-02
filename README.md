# 🌌 Sanidhya Datt — Personal Portfolio

Welcome to the official repository for my personal developer portfolio, built as a high-fidelity interactive experience showcasing my work, projects, and details as an **AI Engineer & Agentic Systems Architect**.

This portfolio utilizes modern web design patterns, subtle physics-based background simulations, and custom-designed micro-animations.

---

## 🚀 Key Features

### 1. Interactive Gravity Sprinkle Background
- A custom, high-performance HTML Canvas particle field representing a starry night.
- **Cursor Gravity**: Particles dynamically respond to mouse coordinates, gently pulling towards the cursor when nearby.
- **Physics Damping**: Once the cursor moves away, particles smoothly spring back to their home coordinates using a damped spring-mass simulation to prevent oscillations and ensure organic motion.
- **Alternating Views**: Alternating sections transition between `#0A0807` (almost black/deep charcoal) and `#000000` (pure black) for premium visual structural separation.

### 2. Custom Bento-Grid Animated Stickers
- The **About** section features borderless, clean bento-grid cards with highly detailed, custom-designed, colorized SVG stickers that trigger unique animations on card hover:
  - **Who Am I?**: Neon cyan terminal with red/yellow/green window controls, a green prompt, and floating binary bits (`0` and `1`).
  - **Always Learning**: Soft rose-pink sakura blossom that rotates and releases floating petals drifting down the grid.
  - **My Mind Works Like...**: Gold glowing bulb with a pink/magenta brain filament and expanding amber thought waves.
  - **Beyond the Screen**: Slate silver studio microphone with active cyan/indigo sound waves pulsing on hover.
  - **Life Update**: White and red space rocket with cyan fins that shakes, thrusts up-right, and emits a glowing jet flame with engine smoke particles.
  - **A Tiny Fun Fact**: Cute tan-and-gold head-tilting dog that wags its ears, sticks out its tongue, and floats a red heart on hover.

### 3. Interactive AI Fortune Cookie Widget
- A floating interactive cookie at the bottom right corner.
- Cracking the cookie displays wisdom quotes and developer-centric fortune updates.
- Employs the animated **Bento Puppy** inside the popup, which jumps happily on new fortune generation and wiggles its tongue and ears when the popup card is hovered.

### 4. Dynamic Timeline Experience
- A visual representation of hackathons, ambassadorships, and leadership experience with an integrated vertical sideline colored in `#d97706`.

---

## 🛠️ Technology Stack

- **Framework**: [Next.js](https://nextjs.org/) (Turbopack)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Scroll Physics**: [Lenis Smooth Scroll](https://lenis.darkroom.engineering/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 📦 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Sanidhyadatt/My-Portfolio.git
   cd My-Portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the local development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Building for Production

Compile the project for production deployment:
```bash
npm run build
```
This runs Next.js build compilation and static site exports.
