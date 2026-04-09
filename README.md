# Frontend - Dashboard App

This is the frontend portion of the project, built with [React](https://react.dev/), [Vite](https://vitejs.dev/), and [Tailwind CSS v4](https://tailwindcss.com/). It provides a modern, responsive user interface with automated dark mode handling and authentication flows.

## Features

- **Component-based Architecture**: using React 19.
- **Fast Development Server**: powered by Vite.
- **Stylish UI**: Built tightly with Tailwind CSS v4 and `@headlessui/react` for accessible, unstyled interactive components like Dialogs.
- **Dark Mode Context**: Integrates directly with Tailwind CSS dark variants through an elegant floating toggle (Sun/Moon).
- **Client-Side Routing**: utilizing `react-router-dom` for fluid transitions.
- **State & Data Management**: `@tanstack/react-query` to handle network state effortlessly.
- **Form Interactivity**: Interactive hover transitions, disabled loading states with spinners, and smooth UX handling.

## Tech Stack

- React 19
- Vite
- TypeScript
- Tailwind CSS v4
- Headless UI
- Heroicons (for SVGs/Icons)
- TanStack React Query
- React Router DOM
- Axios

## Dependencies Breakdown

See `package.json` for full list of dependencies, but core functionality relies on:
* `@headlessui/react` & `@heroicons/react`: Used across Login, Register, and Dashboard.
* `axios`: Configured instance logic located typically in `src/services/api.ts` for intercepting cookies and generic API setups.
* `@tanstack/react-query`: To abstract mutations like `useLogin()` and `useRegister()`.

## Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed along with `npm`.

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install the necessary packages:
   ```bash
   npm install
   ```

### Running the App Locally

To start the Vite development server:
```bash
npm run dev
```
The application will usually be running at `http://localhost:5173`. Make sure the backend server is also running concurrently to be able to submit login or register requests!

### Scripts available

- `npm run dev`: Starts the local dev server.
- `npm run build`: Compiles TypeScript and builds the production bundled app via Vite.
- `npm run lint`: Runs ESLint to catch formatting and semantic issues.
- `npm run preview`: Previews the built application.

## Directory Structure Strategy
- `src/pages`: Contains major routing boundaries including `Login.tsx`, `Register.tsx` and `Dashboard.tsx`.
- `src/components`: UI generic components like the `ProtectedRoute` wrapper.
- `src/hooks`: Contains custom React hooks handling React Query logic (`useLogin`, `useRegister`, etc.).
- `src/services`: Networking configurations (`api.ts`).
- `src/utils`: Helper functions (`auth.ts`).
