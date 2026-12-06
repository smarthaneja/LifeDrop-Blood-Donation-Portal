# LifeDrop

LifeDrop is a React blood donation and emergency support portal. Users can register as donors, search sample blood requests, pledge to help, join donation drives, and view a personal dashboard. It is a **frontend-only demonstration**: all data is fictional sample data, and there is no backend, database or real authentication.

## Features

- **7 pages:** Home, Login, Register, Find Blood, Dashboard, Contact, Logout
- **Donor registration** with form validation (required fields, email, 10-digit phone)
- **Find Blood search** by blood group, city, hospital and minimum units (40 sample requests)
- **Pledge to help** on a request, with undo; pledges appear in the Dashboard history
- **Dashboard** with donor stats, 90-day eligibility countdown and donation history (redirects to Login if logged out)
- **Donation campaigns** you can join or leave, with progress bars
- **Blood compatibility chart** and eligibility guidelines (educational only)
- **Image gallery** rendered from an array
- **Light and dark theme**, saved between visits
- **Responsive layout** for mobile and desktop

## Tech Stack

- React 18
- React Router 6
- Vite 5
- Plain CSS with CSS variables

## React Concepts Used

| Concept | Where | Purpose |
|---|---|---|
| `useState` | Login, Register, FindBlood, Home, Navbar, AppContext | Stores form values, results, loading/error state, menu open state |
| `useEffect` | AppContext, FindBlood, Logout, ScrollToTop | Applies the theme, loads blood requests on page open, clears login on logout |
| `useContext` | `src/context/AppContext.jsx` (via `useApp()`) | Shares theme and login state without passing props |
| Images through an array | `galleryImages` in `mockData.js`, rendered in `Home.jsx` | Renders gallery pictures with `.map()` |
| localStorage | Theme, login, donor profile, pledges, joined drives, remembered email | Keeps data in the browser after refresh |
| Promise | `src/services/api.js` and `FindBlood.jsx` | Simulates an API call with `.then()`, `.catch()` and `.finally()` |

## Getting Started

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal (usually http://localhost:5173).

Other commands:

```bash
npm run build     # create a production build in dist/
npm run preview   # preview the production build
```

## Project Structure

```
lifedrop/
├── index.html
├── public/images/          # gallery images (SVG)
└── src/
    ├── main.jsx            # starts React, wraps App in BrowserRouter and AppProvider
    ├── App.jsx             # route list
    ├── context/
    │   └── AppContext.jsx  # theme + login state (useContext)
    ├── services/
    │   └── api.js          # Promise-based fetchBloodRequests()
    ├── data/
    │   └── mockData.js     # sample data and the galleryImages array
    ├── pages/              # Home, Login, Register, FindBlood, Dashboard, Contact, Logout
    ├── components/         # Navbar, Footer, Button, cards, spinner, etc.
    └── styles/             # variables, global and responsive CSS
```

## How the Data Works

1. You type or click, and React remembers it with state.
2. The code checks it (validation, filters).
3. It is saved in the browser with localStorage.
4. The screen updates.

localStorage keys used: `theme`, `isLoggedIn`, `donor`, `pledges`, `joinedDrives`, `rememberedEmail`.

## Limitations

- No server or database; data stays in one browser.
- Login is a demo only (any valid-looking email and a password of 4+ characters works). Passwords are never stored.
- All blood requests, campaigns and testimonials are made up.
- Pressing "Contact / Help" only saves a note locally; nobody is contacted.
- Age and weight are only checked for being filled in, not for eligibility.

## Disclaimer

This is a frontend demonstration. Blood availability, donor eligibility, compatibility and medical decisions must always be verified by qualified healthcare professionals and authorized blood centers.

## Team

Smarth, Manik, Bhuvin, Atul. Class 3G1, Chitkara University.
