# Drinks

A personal cocktail book: answer a few questions about what you're in the mood for, and get a recipe that matches your taste.

This repository contains the **React frontend**. It talks to a separate REST API built with Java and Javalin, which handles users, recipes, favorites and the recommendation logic.

## Vision

Choosing a drink is hard when you don't know the names of hundreds of cocktails. The application turns the choice around: instead of searching for a recipe, you describe what you want — the kind of drink, how sweet, sour, bitter, salty or spicy it should be, and which spirit (if any) — and the app recommends the recipe that fits best.

Users can save the drinks they like to their profile and find them again later. Admins can add new recipes so the collection keeps growing.

The design aims for a warm, calm "evening" feel — ivory and jewel tones, serif headings and simple glass illustrations — rather than a generic web-app look.

## Links

- **Deployed version:** https://drinks.nvisby.com/
- **REST API:** https://drinksapi.nvisby.com/api/v1/cocktails
- **REST API repository:** https://github.com/NicolineNV/SEM_3_Drinks_Application_Portfolio_Project.git

## Setup

### Requirements

- [Node.js](https://nodejs.org/) 24 or newer (npm is included)
- The backend API running and reachable (the deployed API is used by default)

### Run locally

```bash
git clone https://github.com/NicolineNV/SEM_3_Drinks_Application_Frontend.git
cd SEM_3_Drinks_Application_Frontend
npm install
npm run dev
```

Open http://localhost:5173.

The app must run on port **5173**: the backend's CORS configuration only allows `http://localhost:5173` and the deployed frontend domain.

### Environment variables

The API base URL is read from `VITE_API_URL`:

| File | Used by | Value |
|---|---|---|
| `.env.development` | `npm run dev` | `https://drinksapi.nvisby.com/api/v1` |
| `.env.production` | `npm run build` | `https://drinksapi.nvisby.com/api/v1` |

## Technologies

**Frontend**
- **React 19** with functional components and hooks (`useState`, `useEffect`, `useContext`)
- **Vite** as development server and build tool
- **React Router** for client-side routing, nested routes and protected routes
- **JavaScript (ES modules)**
- **CSS Modules** for component styles, and **CSS custom properties** for design tokens and light/dark mode
- **Fetch API** for all communication with the backend
- **JWT** authentication, with the token stored in `localStorage` and sent as a `Bearer` header
- **ESLint** and **Prettier**

**Deployment**
- **GitHub Actions** — builds the app and deploys it on every push to `main`
- **rsync over SSH** — copies the built files to the server
- **Caddy** — serves the static files with HTTPS and SPA fallback
- **DigitalOcean** Droplet

**Backend (separate repository)**
- Java, Javalin, JPA/Hibernate, PostgreSQL — deployed at `https://drinksapi.nvisby.com/api/v1`

## Structure

```
├── .github/workflows/deploy.yml   GitHub Actions deployment pipeline
├── docs/api.md                    API contract: endpoints, roles, requests and responses
├── practice/                      Plain JavaScript exercise against the API (not part of the app)
├── index.html                     The single HTML page React renders into
└── src/
    ├── api/
    │   └── apiFacade.js           All API calls; adds the JWT and handles errors
    │ 
    ├── components/                Reusable building blocks
    │   │
    │   ├── quiz/                  Quiz-only components (ChoiceCard, FamilyStep, TasteStep, SpiritStep)
    │   │ 
    │   ├── Button, TextField, SelectField, Tag, GlassIcon, DrinkCard, IngredientList
    │   ├── Header, Footer, Layout, ThemeToggle, ScrollToTop
    │   └── ProtectedRoute, FavoriteButton
    │
    ├── context/
    │   ├── AuthContext.js         Auth context and the useAuth() hook
    │   └── AuthProvider.jsx       Holds the logged-in user; login and logout
    │
    ├── pages/                     One component per route
    ├── utils/
    │   └── cocktail.js            Pure helper functions (ingredients, instructions, glass per family)
    │
    ├── App.jsx                    Route definitions
    ├── main.jsx                   Entry point: router and auth provider
    └── index.css                  Global styles, design tokens, light and dark theme
```

### Routes

| Path | Page | Access |
|---|---|---|
| `/` | Home | Everyone |
| `/quiz` | Quiz and result | Everyone |
| `/drinks/:id` | Recipe | Everyone |
| `/login`, `/register` | Log in, create account | Everyone |
| `/profile` | Saved drinks | Logged-in users |
| `/admin` | Add a new drink | Admins |
| `*` | 404 page | Everyone |

## Functionality

### User stories (MVP)

| # | User story | Implemented as |
|---|---|---|
| 1 | Create an account and log in | Register and log-in pages with validation; JWT stored in `localStorage` |
| 2 | Save liked recipes to the profile | Save button on the recipe page; profile page with saved drinks |
| 3 | Answer a series of questions to find a recipe | Three-step quiz with progress bar |
| 4 | Choose a drink family | Cards for six drink families, with descriptions and examples |
| 5 | Describe the taste | Five sliders (1–5) for the flavor tags |
| 6 | Choose a spirit | Cards for each spirit, plus "No preference" |
| 7 | See the recommended recipe | Result page and full recipe page with ingredients and numbered steps |
| 8 | Admin-only features | Admin menu item and `/admin` page, only for users with the `ADMIN` role |
| 9 | Admin can add new recipes | Form with validation; alcohol-free drinks can't contain spirit, liqueur or alcoholic mixers |

### Other features

- **Responsive design** with a collapsible menu on small screens
- **Light and dark mode**, following the system setting and remembering the user's choice
- **Protected routes**: users who aren't logged in are sent to log in and back afterwards
- **Accessible** markup: semantic HTML, labelled form fields, keyboard navigation and ARIA attributes
- **Error handling**: loading states, clear messages for failed requests and a 404 page

Route protection in the frontend only controls what is *shown*. All access control is enforced by the backend, which validates the signed JWT on every request.

### Planned after hand-in

- Library page to browse and filter all recipes
- Glass type as an extra quiz question
- Admin overview of existing drinks, and editing of ingredient flavor profiles
- Adding new ingredients with flavor profiles when creating a drink
