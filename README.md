# The Ledger. (Aesthetic Bill Splitter)

![App Screenshot](./screenshot.png)

A distinctively designed, production-grade bill-splitting application built with an editorial/neo-brutalist aesthetic. It avoids generic UI patterns, opting instead for stark typography, high-contrast layouts, and a "physical receipt" interface that feels deeply satisfying to use.

## Features

- 👯 **Diner Management**: Easily add diners to the table. Each person is automatically assigned a distinct tracking color that follows their split throughout the entire calculation.
- 🍔 **Items & Algorithms**: Add specific items (e.g., drinks, mains, appetizers) and their cost, then assign them out using flexible splitting logic on a per-item basis:
  - **EQUAL**: Evenly split between all diners checked for that item.
  - **EXACT**: Enter a precise dollar amount for each person who partook.
  - **PERCENTAGE**: Enter the percentage split for a shared item.
- 💵 **Tax & Tip (Prorated Calculation)**: Add tax and tip as either a flat amount or percentage. The engine correctly prorates extra charges to each person based specifically on their subtotal share of the items they ate, ensuring everyone pays exactly what they owe.
- 🧾 **Interactive Ledger Receipt**: A beautifully designed, live-updating physical receipt interface that gives an itemized breakdown of subtotals, extra charges, and exactly how much each person owes without complex math.
- ✨ **Fluid Interactions**: Clean, un-intrusive layouts enhanced by `framer-motion` so new items pop in cleanly, adding polish without messy micro-interaction clutter.

## Tech Stack

- **React 18** (Vite + TypeScript)
- **Tailwind CSS v4** (Strict, custom design tokens replacing default utility palettes)
- **Framer Motion** (Layout animations, clean reveals)
- **Lucide React** (Typography-matching unified icons)
- **UUID** (Secure entity ID management)

## Getting Started

1. **Clone the repository** (if cloned individually) and navigate into the `frontend` directory:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. Open your browser to `http://localhost:5173`. Play around with the inputs and watch the custom receipt build out in real-time!

## Design Philosophy

This project was styled following rigorous *frontend aesthetics guidelines*, aiming for a striking and memorable user experience:
- **Typography-first**: Uses *Italiana* (editorial display), *JetBrains Mono* (monospaced pricing/metadata), and *Plus Jakarta Sans* (refined UI elements) for maximum character.
- **Physical Skeuomorphism**: Custom CSS gradients and pseudo-elements are used (see `index.css`) to build the tactile, zig-zag receipt edges and dashed lines characteristic of ink registries.
- **Contrast**: Avoids the "AI slop" or generic "purple gradient on white" aesthetic in favor of stark `Ink` (#1C1C1A) and `Paper` (#EAE6DB) tokenized variables.
