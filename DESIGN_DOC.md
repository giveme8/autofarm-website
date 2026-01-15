# Auto Farm Website Design Doc

## 1. Product Prototype
**Concept:** A modern, dark-themed landing page for "Auto Farm", a coding-based farming game.
**Structure:**
- **Header:** Logo (Text), Navigation (Home, Features, Gallery), CTA (Steam/GitHub).
- **Hero Section:**
  - Headline: "Code Your Harvest"
  - Subhead: "Master JavaScript in this unique programmable farming simulator."
  - Background: Gameplay visuals.
  - CTA Buttons: "Wishlist on Steam", "View Source".
- **About/Intro:** Brief explanation of writing code to control the farm.
- **Features Grid:**
  - *Learn to Code:* Educational JS integration.
  - *Tech Tree:* Progression system.
  - *Modes:* Snake, Maze, Pumpkin Merge, Multi-threaded.
- **Gallery:** Showcase of the 4 key screenshots.
- **Footer:** Links and Copyright.

## 2. UI Design Draft
**Theme:** "IDE meets Farm" - Dark, sleek, with code syntax highlighting colors.
**Palette:**
- **Bg:** `#0d1117` (GitHub Dark Dim)
- **Primary:** `#2ea043` (Green - Success/Farm)
- **Secondary:** `#f0883e` (Orange - Warning/Pumpkin)
- **Text:** `#c9d1d9` (Light Grey)
- **Code Bg:** `#161b22`
**Typography:**
- Headers: `Inter`, sans-serif (Clean, modern).
- Code elements: `JetBrains Mono` or `Consolas`.

## 3. Assets
**Images to Retrieve:**
1. `public/images/merge_plumpkin.png`
2. `public/images/snake.png`
3. `public/images/maze.png`
4. `public/images/threads.png`

**Icons:** Use `lucide-react` for UI icons.

## 4. Implementation Plan (Modular)
- **Init:** Setup Next.js + Tailwind CSS. Config `next.config.js` for export.
- **Assets:** Download images.
- **Module 1: Layout & Hero:** Navbar, Hero Component. -> Lint/Build.
- **Module 2: Features:** Feature Grid Component. -> Lint/Build.
- **Module 3: Gallery:** Image Grid Component. -> Lint/Build.
- **Module 4: Final Polish:** Footer, SEO meta, full responsiveness. -> Lint/Build.
