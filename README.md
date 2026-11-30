# Dev Stack — Developer Stack Builder

A responsive React application that helps developers explore modern web technologies and build a personal technology stack. Browse 15 curated tools, filter by category, search by name, and add or remove technologies from your stack with instant feedback.

## Live Demo
Add your deployed URL here: `https://your-live-site-url.netlify.app`

## GitHub Repository
Add your repository URL here: `https://github.com/your-username/dev-stack-builder`

## Technologies Used
- React 18
- Vite
- JavaScript (ES6+)
- Tailwind CSS
- Custom CSS
- Lucide React
- React-Toastify
- JSON

## Features
1. **Responsive navigation and hero:** Sticky navbar, mobile hamburger menu, responsive hero section, and shared orange-to-pink-to-violet gradient theme.
2. **Technology explorer:** Loads 15 technologies from a separate JSON file, displays responsive cards, and supports search and category filtering.
3. **Interactive stack builder:** Add and remove technologies, prevent duplicates, disable already-added buttons, show selected count, and clear the entire stack.
4. **Toast notifications:** React-Toastify notifications for successful add, duplicate add attempts, individual removal, and remove all.
5. **Loading and fallback states:** Displays a loading spinner while fetching local JSON and uses bundled data as a fallback if the request fails.

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/your-username/dev-stack-builder.git
cd dev-stack-builder
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

### 4. Create a production build
```bash
npm run build
```

The production files are generated in the `dist` folder.

## Deployment

Deploy to Netlify, Vercel, or another static hosting provider.

For Netlify:
- Build command: `npm run build`
- Publish directory: `dist`

If you later add client-side routing, configure a fallback rewrite to `/index.html`.

## Project Structure
```text
dev-stack-builder/
├── public/
│   └── data/
│       └── technologies.json
├── src/
│   ├── components/
│   │   ├── Brand.jsx
│   │   ├── Hero.jsx
│   │   ├── InfoSections.jsx
│   │   ├── Navbar.jsx
│   │   ├── StackPanel.jsx
│   │   ├── TechnologyCard.jsx
│   │   └── TechnologySection.jsx
│   ├── data/
│   │   └── technologies.json  # bundled fallback dataset
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## React Questions & Answers

### 1. What is JSX, and why is it used in React?
JSX is a syntax that lets us write HTML-like UI markup inside JavaScript. It makes React components easier to read and build.

### 2. What is the difference between props and state?
Props are values passed from a parent component to a child. State is data managed inside a component that can change over time and trigger a re-render.

### 3. What does the useState hook do, and where did you use it in this project?
`useState` stores component data and provides a function to update it. I used it for the technology list, selected stack, loading status, search text, category filter, and mobile menu.

### 4. What does the useEffect hook do, and why did you need it to load the JSON data?
`useEffect` runs side effects after a component renders. I used it to fetch the local technology JSON when the app first loads and to manage the loading state.

### 5. Why does every item in a .map() list need a unique key prop?
A unique key helps React identify each item when a list changes. It helps React update the correct elements efficiently.

### 6. What is conditional rendering? Show one place you used it.
Conditional rendering means showing different UI depending on a condition. I used it to show an empty-stack message when no technology has been selected, and to show the selected items when the stack contains technologies.

### 7. How do you pass data from a parent component to a child component, and how does a child send something back to the parent?
A parent passes data through props. To send information back, the parent passes a callback function as a prop, and the child calls that function when an action happens.

## Git Commit Checklist
Use at least eight meaningful commits while developing. Suggested commit messages:

1. `chore: initialize Vite React project`
2. `style: configure Tailwind and global design tokens`
3. `feat: build responsive navbar and hero section`
4. `data: add curated technology JSON dataset`
5. `feat: create reusable technology cards`
6. `feat: implement search and category filters`
7. `feat: add stack selection and removal`
8. `feat: integrate React Toastify notifications`
9. `feat: add loading state and responsive footer`
10. `docs: add project README and React answers`

## Notes
- Replace the demo social profile links with your own profiles before submission.
- Update the GitHub and live demo URLs above after publishing.
- Technology icons are loaded from public CDN URLs; an initial internet connection is required to display them.
