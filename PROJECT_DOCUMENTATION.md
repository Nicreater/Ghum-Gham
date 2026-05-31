# HiddenAtlas (Ghum-gham) Architecture & Documentation

Welcome to the HiddenAtlas codebase! This document outlines the structure and design of the full-stack application, which uses React (Vite) on the frontend and Node.js (Express) with Supabase on the backend.

## 🏗️ Architecture Overview

The application is split into two main directories:
1.  **`/frontend/Ghum-gham`**: The React client application.
2.  **`/backend`**: The Node.js API server.

**Data Flow:**
User (Browser) ↔️ React Frontend (Vite) ↔️ Node.js Backend (Express) ↔️ Supabase (PostgreSQL Database)

---

## 📁 Frontend Structure (`/frontend/Ghum-gham`)

This is a modern React application built with Vite for speed. It uses Tailwind CSS for styling and React Router for navigation.

*   **`src/components/`**: Reusable building blocks of the UI.
    *   **`common/`**: Generic components used everywhere (Buttons, Inputs, Cards).
    *   **`layout/`**: Components that structure the page (Navbar, Footer, Layout wrapper).
    *   **`map/`**: Components specific to Leaflet map rendering.
*   **`src/pages/`**: Top-level route components. Each file here corresponds to a page the user can navigate to (e.g., `Home.jsx`, `Explore.jsx`, `AddLocation.jsx`, `LocationDetail.jsx`).
*   **`src/store/`**: Global state management using `zustand`. This handles things like the currently logged-in user or UI preferences without needing complex context providers.
*   **`src/services/`**: Files that handle communication with our Node.js backend. All `fetch` or `axios` calls go here to keep the components clean.
*   **`src/utils/`**: Helper functions (e.g., date formatting, coordinate distance calculations).
*   **`index.css`**: Global Tailwind CSS styles and custom base styles.

---

## 📁 Backend Structure (`/backend`)

This is a lightweight Node.js Express server that acts as an intermediary between the frontend and our Supabase database. This adds a layer of security and allows us to perform server-side logic if needed.

*   **`server.js`**: The main entry point. Initializes Express, sets up middleware (CORS, JSON parsing), and mounts the routes.
*   **`routes/`**: Defines the API endpoints.
    *   **`locationRoutes.js`**: Endpoints for getting, creating, and searching locations.
    *   **`authRoutes.js`**: (Mocked for now) Endpoints handling login/signup logic.
*   **`controllers/`**: Contains the actual business logic for each route. For example, `locationController.js` will have the functions that actually query Supabase when a request hits the `/api/locations` route.
*   **`config/`**: Configuration files, like `supabase.js`, which sets up the connection to the Supabase client using environment variables.
*   **`.env`**: (Not committed to git) Stores sensitive keys, like the Supabase URL and Service Key.

---

## 🗺️ Key Features Implementation Details

*   **Map Integration:** We are using **Leaflet** (`react-leaflet`). It relies on OpenStreetMap tiles, which natively include excellent coverage of Nepal and the rest of the world.
*   **Translation Mock:** Since real auto-translation APIs are paid, we've built a "Mock Translate" button. It simulates the UI experience of translating a description (e.g., switching from English to Nepali) by toggling pre-defined text, demonstrating how it *would* work in production.
*   **Supabase:** Supabase is acting strictly as our PostgreSQL database provider. The Node backend uses the `@supabase/supabase-js` client to execute SQL queries and fetch data.

## 🚀 Getting Started Locally

1.  **Backend:**
    *   `cd backend`
    *   `npm install`
    *   Create a `.env` file with `SUPABASE_URL` and `SUPABASE_KEY`.
    *   `npm run dev` (starts on port 5000)
2.  **Frontend:**
    *   `cd frontend/Ghum-gham`
    *   `npm install`
    *   `npm run dev` (starts on port 5173)
