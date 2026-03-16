# Doxy.me Technical Task - Call Control Bar

This project implements a visually rich, accessible, and animated call control bar as per the technical task requirements for **Doxy.me**.

## 🚀 Getting Started

First, install the dependencies and run the development server:

```bash
pnpm install
pnpm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## ✨ Features & Highlights

- **Fluid Animations**: Physics-based animations using `Framer Motion` for state changes and the context menu.
- **Accessibility (WCAG 2.2 AA)**:
  - Proper ARIA labels and roles for buttons and menus.
  - Keyboard navigation support (Escape to close menu, Enter/Space for actions).
  - Focus management and semantic HTML elements.
- **Responsive Design**: Adapts to different screen sizes, with secondary controls hidden on mobile to prioritise essential actions.
- **Context Menu**: A smooth-animating context menu for additional settings.
- **Modern Tech Stack**:
  - **Next.js 16** (App Router)
  - **React 19**
  - **Framer Motion** for animations
  - **Lucide React** for consistent iconography
  - **CSS Modules** for scoped, maintainable styling

## 🛠 Project Structure

- `components/ControlBar`: The main container for the control buttons and context menu logic.
- `components/ControlButton`: Reusable button component that handles toggles, icons, and variants.
- `app/page.tsx`: Entry point showcasing the control bar in a simulated call environment.
- `app/globals.css`: Global styles and CSS variables used throughout the project.

## 📋 Task Requirements Fulfilled

- [x] Camera & Mic buttons toggle state correctly.
- [x] Options button reveals a context menu.
- [x] Visual "wow factor" with animations.
- [x] WCAG 2.2 AA standards compliant.
- [x] Fluid, physics-based animation.
- [x] Modern, CSS-first approach where appropriate.
