# Dev Stack — Build Your Developer Stack

A responsive React single-page application for exploring modern development technologies and building a personal technology stack. Browse a curated JSON dataset, search and filter technologies, add tools to a stack, remove individual selections, or clear the stack.

## Project owner

- **Author:** Md. Emdadul Haque
- **GitHub:** https://github.com/emdadgithub2021
- **LinkedIn:** https://www.linkedin.com/in/emdad2018/
- **Email:** emdad.wordpress2021@gmail.com

## Project links

- **GitHub repository:** https://github.com/emdadgithub2021/dev-stack-builder
- **Live demo:** Add the Netlify URL after deployment.

## Features

1. Sticky responsive navigation with a mobile menu.
2. Hero section with a developer-stack illustration and clear calls to action.
3. Technology catalogue loaded asynchronously from `public/data/technologies.json`.
4. Search by technology name, description, or category.
5. Category filters for Frontend, Backend, Database, Language, Styling, DevOps, and Tools.
6. Reusable technology cards with rating, difficulty, badge, and add action.
7. Personal stack panel with selected count, empty state, individual removal, and Remove All.
8. Duplicate prevention and React-Toastify notifications.
9. Loading state and bundled JSON fallback if the fetch request fails.
10. Responsive project, about, and footer sections.

## Technology stack

- React 18 and JavaScript (ES Modules)
- Vite 6
- Tailwind CSS 3 configuration and custom responsive CSS
- Lucide React icons
- React-Toastify
- JSON data

## Run locally

Requirements: Node.js 20.19+ or 22.12+ recommended.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Netlify deployment

- Build command: `npm run build`
- Publish directory: `dist`

Connect the GitHub repository to Netlify and deploy. After deployment, update the Live demo link above.

## Project structure

```text
dev-stack-builder/
├── public/
│   └── data/technologies.json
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
│   ├── data/technologies.json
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
JSX is a JavaScript syntax extension that lets developers describe UI with HTML-like markup inside JavaScript. It makes component structure easier to read.

### 2. What is the difference between props and state?
Props are read-only values passed from a parent component to a child. State is data managed by a component and updated over time; changing state causes React to render the updated UI.

### 3. What does `useState` do, and where is it used here?
`useState` adds state to a function component. This project uses it for selected technologies, loading state, search text, category selection, and the mobile navigation menu.

### 4. What does `useEffect` do, and why is it used to load JSON?
`useEffect` synchronizes a component with external systems. Here it starts the JSON fetch when the app mounts and updates the loading state when the request finishes.

### 5. Why does each item in a `.map()` list need a unique `key`?
A key gives each rendered list item a stable identity so React can match items between renders and update the correct elements efficiently.

### 6. What is conditional rendering? Give an example from this project.
Conditional rendering displays UI based on a condition. The stack panel shows an empty-state message when no technologies are selected and a selected-item list when the stack contains items.

### 7. How does a parent send data to a child, and how can a child notify the parent?
A parent passes data and callback functions through props. A child calls a callback prop when an event occurs, allowing the parent to update its state.

## Git commit history

This repository includes milestone commits for the project setup, design foundation, data, navigation and hero, reusable cards, search and filtering, stack interactions, and documentation. All commits are authored with the project owner's configured Git identity.
