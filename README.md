# Dev Stack — Build Your Developer Stack

A responsive React single-page application for exploring modern development technologies and building a personal technology stack. Browse a curated technology catalogue, search and filter tools, add selections to your stack, remove individual items, or clear the stack.

## Project owner

- **Author:** Md. Emdadul Haque
- **GitHub:** [emdadgithub2021](https://github.com/emdadgithub2021)
- **LinkedIn:** [emdad2018](https://www.linkedin.com/in/emdad2018/)
- **Email:** [emdad.wordpress2021@gmail.com](mailto:emdad.wordpress2021@gmail.com)

## Project links

- **GitHub repository:** https://github.com/emdadgithub2021/dev-stack-builder
- **Live demo:** Add the deployed Netlify URL here after deployment.

## Features

1. Responsive sticky navigation with a mobile menu.
2. Hero section with developer-stack illustration and calls to action.
3. Technology catalogue loaded from `public/data/technologies.json`.
4. Search technologies by name, description, or category.
5. Category filters: Frontend, Backend, Database, Language, Styling, DevOps, and Tools.
6. Reusable technology cards showing category, rating, difficulty, and badge.
7. Personal stack panel with selected-item count and an empty state.
8. Add technologies to the stack with duplicate prevention.
9. Remove individual technologies or clear the entire stack.
10. React-Toastify feedback for stack actions.
11. Loading state and bundled JSON fallback if the fetch request fails.
12. Responsive Project, About, and Footer sections.

## Technology stack

- React 18
- JavaScript (ES Modules)
- Vite 6
- Tailwind CSS 3 configuration and custom CSS
- Lucide React
- React-Toastify
- JSON

## Requirements

- Node.js 20.19+ or 22.12+ recommended
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Production build

```bash
npm run build
npm run preview
```

Vite generates the production files in the `dist/` directory.

## Netlify deployment

- **Build command:** `npm run build`
- **Publish directory:** `dist`

Connect the GitHub repository to Netlify and deploy. Once the site is live, replace the Live demo placeholder in the Project links section with the actual Netlify URL.

## Project structure

```text
dev-stack-builder/
├── public/
│   └── data/
│       └── technologies.json
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Brand.jsx
│   │   ├── Hero.jsx
│   │   ├── InfoSections.jsx
│   │   ├── Navbar.jsx
│   │   ├── StackPanel.jsx
│   │   ├── TechnologyCard.jsx
│   │   └── TechnologySection.jsx
│   ├── data/
│   │   └── technologies.json
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## React questions and answers

### 1. What is JSX, and why is it used in React?
JSX is a JavaScript syntax extension that lets developers describe user interfaces with HTML-like markup inside JavaScript. It makes component structure easier to read.

### 2. What is the difference between props and state?
Props are read-only values passed from a parent component to a child. State is data managed by a component and updated over time; changing state causes React to render the updated UI.

### 3. What does `useState` do, and where is it used in this project?
`useState` adds state to a function component. This project uses state for selected technologies, loading status, search text, category selection, and mobile navigation.

### 4. What does `useEffect` do, and why is it used to load JSON?
`useEffect` synchronizes a component with external systems. In this project, it starts the technology-data request when the app mounts and updates the loading state when the request finishes.

### 5. Why does each item in a `.map()` list need a unique `key`?
A key gives each rendered list item a stable identity so React can match items between renders and update the correct elements efficiently.

### 6. What is conditional rendering? Give an example from this project.
Conditional rendering displays UI based on a condition. The stack panel shows an empty-state message when no technologies are selected and a selected-item list when the stack contains items.

### 7. How does a parent send data to a child, and how can a child notify the parent?
A parent passes data and callback functions through props. A child calls a callback prop when an event occurs, allowing the parent to update its state.

## Git commit history

The project history contains eight milestone commits covering the initial Vite setup, responsive design foundation, technology data, navigation and hero, reusable cards, search and filtering, stack interactions, and project documentation. The commits are configured with the project owner's Git identity.
