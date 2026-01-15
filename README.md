# Typer

Typer is a web application for practicing fast typing. It allows users to train in different modes, with various texts and settings, helping to improve typing speed and accuracy in a natural environment.

[Demo](https://modek4.github.io/typer/)

## Features

- **Dynamic text selection** – texts are available in Polish and English with different lengths (Demo only in Polish).
- **Progress tracking** – real-time words-per-minute counter, letter and word preview, and session statistics.
- **Customizable settings** – session duration, measurement units, cursor display style, and typing modes.
- **Responsive and performant** – runs in the browser without installation, with a smooth user interface.
- **Modular architecture** – organized into functional modules (`features`) for easy development and maintenance.

## Technologies

- **React 19 + TypeScript** – for building the interface and application logic.
- **Vite** – fast build and development server.
- **TailwindCSS** – modern CSS framework for styling components.
- **Zod** – for data and schema validation.
- **React Icons & Motion** – icons and UI animations.
- **ESLint** – for maintaining code consistency.

## Project Structure

```
src/
├─ app/        # Main App component and general hooks
├─ classes/    # Classes modeling domain objects (Word, Letter, Typing)
├─ features/   # Individual functional modules
│ ├─ caret/    # Cursor and related logic
│ ├─ dock/     # Sidebar / dock
│ ├─ footer/   # Footer
│ ├─ settings/ # Settings and related logic
│ ├─ summary/  # Session summary
│ ├─ timer/    # Timer and counters
│ └─ typing/   # Typing engine and text management
├─ types/      # TypeScript types and interfaces
├─ index.css   # Global styles
├─ main.tsx    # Application entry point
└─ vite-env.d.ts # Vite environment definitions
```
